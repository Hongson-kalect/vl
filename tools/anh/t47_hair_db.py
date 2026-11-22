"""Nạp tóc vào DB cho trang chỉnh: 2 loại chi tiết (hair_back, hair_front) + 8 điểm gán trên mặt (mỗi loại 4: top/left/right/bottom) + chi tiết tóc (mỗi cái 4 toạ độ trong props.pts)
+ ảnh mặt đã tách nền (base_pick/<mặt>_cut.png) để vẽ tóc sau nằm DƯỚI thân.  Chạy lại được (xoá tóc cũ rồi nạp lại)."""
import os, sys, json, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, psycopg
from PIL import Image
import t45_hair_combo as T
import t40_hair as H
D = T.D; HL = T.HL
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
PTS = ['top', 'left', 'right', 'bottom']; PL = {'top': 'đỉnh', 'left': 'trái', 'right': 'phải', 'bottom': 'dưới'}
BACK = [('xoa_1', 'Tóc xõa 1'), ('xoa_2', 'Tóc xõa 2'), ('song_2', 'Tóc sóng 2'), ('bun_2', 'Tóc búi 2'), ('haibui_2', 'Tóc hai búi 2'), ('nuaduoi_2', 'Tóc nửa búi 2')]
FRONT = [('front_c/chia_1', 'Mái rẽ 1 (dày)'), ('front_c/bang_3', 'Mái ngang 3 (dày)'), ('front_c/rem_3', 'Mái rèm 3 (dày)'), ('front_c/ngan_3', 'Mái ngắn 3 (dày)'), ('front_c/thua_2', 'Mái thưa 2 (dày)'),
         ('front_c/ho_1', 'Hở trán 1 (dày)'), ('front_b/rem_3', 'Mái rèm 3'), ('front_b/ho_2', 'Hở trán 2'), ('front_b/chia_3', 'Mái rẽ 3'), ('front_b/bang_3', 'Mái ngang 3')]
def est_pts(im, kind):
    """4 điểm ước lượng trong ảnh tóc đã cắt sát. top = chỗ tóc ứng với đỉnh đầu; left/right = chỗ ứng với hai tai; bottom = cằm (tóc sau) hoặc giữa hai mày (tóc trước)."""
    wv, xc, ytop = T.void_info(im, 0.5 if kind == 'back' else 0.62)
    if kind == 'back':
        yb = ytop + 1.55 * wv; top_y = ytop - 0.172 * wv; yl = top_y + 0.5 * (yb - top_y); hx = wv / 2 * 1.07      # tai nằm ngoài mép đầu ~7%
        return {'top': [xc, top_y], 'left': [xc - hx, yl], 'right': [xc + hx, yl], 'bottom': [xc, yb]}
    hx = wv / 2 * 1.18; yb = ytop * 1.15
    return {'top': [xc, 3.0], 'left': [xc - hx, yb], 'right': [xc + hx, yb], 'bottom': [xc, yb]}
def face_defaults(f, ear_l, ear_r):
    """5 điểm gán trên mặt cho tóc: đỉnh đầu + tai trái + tai phải (dùng chung hai loại tóc), cằm (tóc sau). Tóc trước dùng điểm có sẵn brow_furrow (giữa hai mày)."""
    hh = f['chin'] - f['top']
    return {'hair_top': (f['cx'], f['top']), 'hair_left': (ear_l[0], ear_l[1] - 0.07 * hh), 'hair_right': (ear_r[0], ear_r[1] - 0.07 * hh), 'hair_back_bottom': (f['cx'], f['chin'])}
def asset(cur, rel, kind):
    p = os.path.join(D, rel); im = Image.open(p)
    cur.execute("""INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,%s,%s,%s,%s,%s)
                   ON CONFLICT (path) DO UPDATE SET seen_at=now(), width=EXCLUDED.width, height=EXCLUDED.height, sha256=EXCLUDED.sha256 RETURNING id""",
                (rel, kind, im.width, im.height, os.path.getsize(p), hashlib.sha256(open(p, 'rb').read()).hexdigest())); return cur.fetchone()[0]
if __name__ == '__main__':
    with psycopg.connect(DSN) as con, con.cursor() as cur:
        cur.execute("ALTER TABLE face_location_types DROP CONSTRAINT IF EXISTS slot_types_category_check")
        cur.execute("ALTER TABLE face_location_types DROP CONSTRAINT IF EXISTS face_location_types_category_check")
        cur.execute("ALTER TABLE face_location_types ADD CONSTRAINT face_location_types_category_check CHECK (category IN ('feature','expression','accessory','hair','hairpt'))")
        cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description) VALUES ('hair_back','Tóc sau','hair',false,40,'Tóc nằm sau đầu (dưới thân), co theo 4 điểm hair_back_*') ON CONFLICT (code) DO NOTHING")
        cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description) VALUES ('hair_front','Tóc trước','hair',false,41,'Mái + tóc mai (trên mặt), co theo 4 điểm hair_front_*') ON CONFLICT (code) DO NOTHING")
        for code, lab, srt in (('hair_top', 'Tóc: đỉnh đầu (chung)', 50), ('hair_left', 'Tóc: tai trái (chung)', 51), ('hair_right', 'Tóc: tai phải (chung)', 52), ('hair_back_bottom', 'Tóc sau: cằm', 53)):
            cur.execute("INSERT INTO face_location_types (code,label,category,paired,sort,description) VALUES (%s,%s,'hairpt',false,%s,%s) ON CONFLICT (code) DO UPDATE SET label=EXCLUDED.label, sort=EXCLUDED.sort", (code, lab, srt, lab))
        old = ('hair_back_top', 'hair_back_left', 'hair_back_right', 'hair_front_top', 'hair_front_left', 'hair_front_right', 'hair_front_bottom')
        cur.execute("DELETE FROM face_slots WHERE face_location_type = ANY(%s)", (list(old),)); cur.execute("DELETE FROM face_location_types WHERE code = ANY(%s)", (list(old),))
        cur.execute("DELETE FROM combo_items WHERE face_location_type IN ('hair_back','hair_front')")
        cur.execute("SELECT name FROM details WHERE face_location_type IN ('hair_back','hair_front') AND props->>'anchor_method'='user'"); keep_user = {r[0] for r in cur.fetchall()}
        cur.execute("DELETE FROM details WHERE face_location_type IN ('hair_back','hair_front') AND COALESCE(props->>'anchor_method','') <> 'user'")
        cur.execute("SELECT id, code, asset_id, head_top, chin, cx, head_w FROM faces ORDER BY id"); faces = [dict(zip(('id', 'code', 'asset', 'top', 'chin', 'cx', 'hw'), r)) for r in cur.fetchall()]
        for f in faces:     # mặt tách nền + 8 điểm gán mặc định
            cur.execute("SELECT path FROM image_assets WHERE id=%s", (f['asset'],)); path = cur.fetchone()[0]
            base = Image.open(os.path.join(D, path)).convert('RGB'); ba = Image.fromarray((H.body_alpha(base) * 255).astype(np.uint8)); out = base.convert('RGBA'); out.putalpha(ba); out.save(os.path.join(D, path.replace('.png', '_cut.png')))
            cur.execute("SELECT face_location_type, x, y FROM face_slots WHERE face_id=%s AND face_location_type IN ('earring_left','earring_right')", (f['id'],)); ear = {a: (float(b), float(c)) for a, b, c in cur.fetchall()}
            for code, (x, y) in face_defaults(f, ear['earring_left'], ear['earring_right']).items():
                cur.execute("""INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s)
                               ON CONFLICT (face_id, face_location_type) DO UPDATE SET x=EXCLUDED.x, y=EXCLUDED.y, props=EXCLUDED.props""", (f['id'], code, round(x, 1), round(y, 1), json.dumps({'estimated': True})))
        n = 0
        for kind, lst in (('back', BACK), ('front', FRONT)):
            for src, lab in lst:
                srcp = f'{HL}/back/{src}.png' if kind == 'back' else f'{HL}/{src}.png'
                if not os.path.exists(srcp): print('thiếu', srcp); continue
                if lab in keep_user: print('giữ bản người dùng đã chỉnh:', lab); continue
                name = ('b_' if kind == 'back' else 'f_') + src.replace('/', '_'); rel = f'hair_lib/detail/{name}/core.png'; os.makedirs(os.path.join(D, os.path.dirname(rel)), exist_ok=True)
                im = T.cut_hair(srcp, 'back'); im.save(os.path.join(D, rel)); pts = {k: [round(v[0], 1), round(v[1], 1)] for k, v in est_pts(im, kind).items()}
                ca = asset(cur, rel, 'detail_core'); typ = 'hair_' + kind
                cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props) VALUES (%s,%s,%s,%s,%s,%s,%s,'neutral',NULL,'pending',%s)""",
                            (typ, lab, ca, im.width, im.height, pts['top'][0], pts['top'][1], json.dumps({'pts': pts, 'source': srcp.replace(D + '/', ''), 'hair_kind': kind}))); n += 1
        cur.execute("SELECT face_location_type, count(*) FROM details WHERE face_location_type LIKE 'hair%' GROUP BY 1"); print('đã nạp', n, cur.fetchall())
