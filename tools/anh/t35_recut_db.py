"""Cắt lại mày/mắt đang có trong DB bằng pcut mới (nhận nét sát mép đầu), cập nhật tại chỗ: ảnh lõi/bóng, kích thước, trọng tâm, sides.
Chi tiết có trọng tâm do người dùng chỉnh (anchor_method='user') được dịch trọng tâm theo phần ảnh mở rộng để giữ nguyên vị trí.
Mẫu cắt lại hỏng thì đặt status='rejected' (không xoá). Dùng: python t35_recut_db.py [--dry]"""
import sys, os, json, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import pcut
D = os.path.dirname(os.path.abspath(__file__)); P = D + '/part_lib'; S = json.load(open(D + '/base_pick/slots.json')); DRY = '--dry' in sys.argv
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
with psycopg.connect(DSN) as con, con.cursor() as cur:
    cur.execute("SELECT id, face_location_type, props, anchor_x, anchor_y, core_asset_id, shade_asset_id, w, h FROM details WHERE face_location_type IN ('eyes','brows') AND props->>'lib_name' IS NOT NULL ORDER BY id")
    stat = {}
    for did, part, props, ax, ay, ca, sa, w0, h0 in cur.fetchall():
        name = props['lib_name']; d = f'{P}/{name}'; st = stat.setdefault(part, {'ok': 0, 'fail': 0, 'user': 0, 'grow': []})
        if not os.path.exists(d + '/raw.png'): st['fail'] += 1; continue
        info = json.load(open(d + '/info.json', encoding='utf8')); face = info['face']
        orig = np.asarray(Image.open(f'{D}/base_pick/{face}.png').convert('RGB')).astype(float); inp = np.asarray(Image.open(d + '/raw.png').convert('RGB')).astype(float)
        res, why = pcut.cut(part, orig, inp, info['inpaint_box'], S[face])
        if res is None:
            st['fail'] += 1
            if not DRY: cur.execute("UPDATE details SET status='rejected', props = props || jsonb_build_object('recut_fail', %s::text) WHERE id=%s", (why, did))
            continue
        old = props.get('rect_in_source') or info['rect']; user = props.get('anchor_method') == 'user'
        st['ok'] += 1; st['user'] += user; st['grow'].append(res['size'][0] - w0)
        if DRY: continue
        Image.fromarray(res['core'], 'RGBA').save(d + '/core.png'); Image.fromarray(res['shade'], 'RGBA').save(d + '/shade.png')
        info.update({k: res[k] for k in ('rect', 'anchor_abs', 'anchor', 'size', 'ink')}); info['anchor_method'] = 'auto-v3'
        if 'sides' in res: info['sides'] = res['sides']
        json.dump(info, open(d + '/info.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        nx, ny = (ax + (old[0] - res['rect'][0]), ay + (old[1] - res['rect'][1])) if user else tuple(res['anchor'])
        np_ = {'rect_in_source': res['rect'], 'anchor_abs': res['anchor_abs'], 'anchor_method': 'user' if user else 'auto-v3', 'recut': 'v3'}
        if 'sides' in res: np_['sides'] = res['sides']
        if 'recut_fail' in props: cur.execute("UPDATE details SET status='pending', props = props - 'recut_fail' WHERE id=%s", (did,))   # lần cắt trước hỏng nay cứu được
        cur.execute("UPDATE details SET w=%s, h=%s, anchor_x=%s, anchor_y=%s, props = props || %s::jsonb WHERE id=%s", (res['size'][0], res['size'][1], round(nx, 1), round(ny, 1), json.dumps(np_), did))
        for aid, f in ((ca, 'core.png'), (sa, 'shade.png')):
            p = f'{d}/{f}'; im = Image.open(p)
            cur.execute("UPDATE image_assets SET width=%s, height=%s, bytes=%s, sha256=%s, seen_at=now() WHERE id=%s", (im.width, im.height, os.path.getsize(p), hashlib.sha256(open(p, 'rb').read()).hexdigest(), aid))
    for k, v in stat.items(): print(k, 'cắt lại được', v['ok'], '(trọng tâm người dùng', v['user'], ') hỏng', v['fail'], '| rộng thêm TB', round(float(np.mean(v['grow'])), 1) if v['grow'] else 0)
    if DRY: con.rollback()
