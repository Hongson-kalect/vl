"""Tỉa kho mũi/miệng trong DB: mũi trùng (so alpha lõi+bóng, ngưỡng TRUNG), mũi quá đậm (khối mực), môi quá đậm (tối/bão hoà).
Dùng: python t39_trim.py plan   -> in số liệu + ghi part_lib/trim_plan.json và bảng ảnh các mẫu sẽ xoá
      python t39_trim.py apply  -> xoá các mẫu trong trim_plan.json khỏi DB"""
import os, sys, json, numpy as np, psycopg
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); P = D + '/part_lib'
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
DUP = float(os.environ.get('DUP', 0.80)); NOSE_INK = float(os.environ.get('NOSE_INK', 0.0)); LIP_LUM = float(os.environ.get('LIP_LUM', 0.0))
def sig(d, info):
    hw = info['head_w']; cs = []
    for L in ('core', 'shade'):
        im = Image.open(f'{d}/{L}.png'); s = 200 / hw
        im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.BILINEAR)
        al = np.asarray(im)[..., 3].astype(float) / 255; ax, ay = info['anchor'][0] * s, info['anchor'][1] * s
        can = np.zeros((120, 200)); ox, oy = int(round(100 - ax)), int(round(60 - ay))
        for y in range(al.shape[0]):
            yy = y + oy
            if 0 <= yy < 120:
                x0 = max(0, ox); x1 = min(200, ox + al.shape[1])
                if x1 > x0: can[yy, x0:x1] = np.maximum(can[yy, x0:x1], al[y, x0 - ox:x1 - ox])
        cs.append(can.reshape(60, 2, 100, 2).mean((1, 3)).ravel())
    v = np.concatenate([cs[0], 0.5 * cs[1]]); return v / (np.linalg.norm(v) + 1e-9)
def metrics(d, info):
    cr = Image.open(f'{d}/core.png'); sr = Image.open(f'{d}/shade.png')
    o = np.asarray(Image.open(f"{D}/base_pick/{info['face']}.png").convert('RGB')); sk = tuple(int(x) for x in np.median(o[150:260, 340:430].reshape(-1, 3), 0))
    cv = Image.new('RGBA', cr.size, sk + (255,)); cv.alpha_composite(sr); cv.alpha_composite(cr); cmp_ = np.asarray(cv.convert('RGB')).astype(float)
    a = np.maximum(np.asarray(cr)[..., 3], np.asarray(sr)[..., 3]).astype(float) / 255
    ink = (np.asarray(cr)[..., 3] / 255.0).sum() / (info['head_w'] ** 2) * 1000          # khối mực chuẩn theo bề rộng đầu
    L_ = 0.3 * cmp_[..., 0] + 0.59 * cmp_[..., 1] + 0.11 * cmp_[..., 2]; m = (a > 0.3) & (L_ > 55)   # bỏ nét đen của đường môi, lấy màu thân môi như hiện trên da
    lum = L_[m].mean() if m.any() else 255; sat = (cmp_.max(2) - cmp_.min(2))[m].mean() if m.any() else 0
    return ink, lum, sat
def load(part):
    with psycopg.connect(DSN) as c, c.cursor() as cur:
        cur.execute("SELECT id, name, props->>'lib_name', status, confirmed FROM details WHERE face_location_type=%s AND status<>'rejected' AND props->>'lib_name' IS NOT NULL ORDER BY id", (part,)); rows = cur.fetchall()
    out = []
    for did, name, lib, st, cf in rows:
        d = f'{P}/{lib}'; info = json.load(open(d + '/info.json', encoding='utf8')); out.append(dict(id=did, name=name, lib=lib, st=st, cf=cf, d=d, info=info))
    return out
def sheet(items, path, part):
    cw, ch, cols = (200, 170, 6) if part == 'nose' else (260, 130, 5); rows = max(1, (len(items) + cols - 1) // cols); sh = Image.new('RGB', (cols * (cw + 4), rows * (ch + 4)), 'white')
    for i, it in enumerate(items):
        o = np.asarray(Image.open(f"{D}/base_pick/{it['info']['face']}.png").convert('RGB')); sk = tuple(int(x) for x in np.median(o[150:260, 340:430].reshape(-1, 3), 0)); t = Image.new('RGB', (cw, ch), sk)
        for L in ('core', 'shade'):
            im = Image.open(f"{it['d']}/{L}.png"); s = min(1, (cw - 4) / im.width, (ch - 4) / im.height)
            if s < 1: im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
            t.paste(im, ((cw - im.width) // 2, (ch - im.height) // 2), im)
        ImageDraw.Draw(t).text((4, 2), f"{it['info']['face'][:3]} #{it['info']['style_idx'] + 1} {it.get('why', '')}", fill=(255, 0, 0)); sh.paste(t, ((i % cols) * (cw + 4), (i // cols) * (ch + 4)))
    sh.save(path, quality=88)
if sys.argv[1] == 'plan':
    plan = {}
    nose = load('nose'); mt = [metrics(i['d'], i['info']) for i in nose]; ink = np.array([m[0] for m in mt])
    print('mũi: số', len(nose), 'khối mực chuẩn: trung vị', round(float(np.median(ink)), 2), 'p75', round(float(np.percentile(ink, 75)), 2), 'p85', round(float(np.percentile(ink, 85)), 2), 'p90', round(float(np.percentile(ink, 90)), 2))
    thr = NOSE_INK or float(np.percentile(ink, 85))
    for it, m in zip(nose, mt): it['ink'] = m[0]
    heavy = [it for it in nose if it['ink'] >= thr]
    for it in heavy: it['why'] = f"đậm {it['ink']:.1f}"
    hv = {it['id'] for it in heavy}; rest = [it for it in nose if it['id'] not in hv]
    sg = [sig(i['d'], i['info']) for i in rest]; keep = []; dup = []
    # ưu tiên giữ mẫu đã duyệt/chốt khi trùng: xếp chúng lên trước
    order = sorted(range(len(rest)), key=lambda k: (rest[k]['st'] != 'approved' and not rest[k]['cf'], k))
    kept_v = []
    for k in order:
        b = max(((float(sg[k] @ kv), kn) for kn, kv in kept_v), default=(0, None))
        if b[0] >= DUP: rest[k]['why'] = f"trùng {b[0]:.2f}"; dup.append(rest[k])
        else: kept_v.append((k, sg[k])); keep.append(rest[k])
    print('mũi: ngưỡng đậm', round(thr, 2), '-> xoá đậm', len(heavy), '| xoá trùng', len(dup), '| còn', len(keep))
    plan['nose'] = [i['id'] for i in heavy + dup]; sheet(heavy + dup, P + '/trim_nose.jpg', 'nose')
    mouth = load('mouth'); mm = [metrics(i['d'], i['info']) for i in mouth]; lum = np.array([m[1] for m in mm])
    print('môi: số', len(mouth), 'độ sáng lõi: p10', round(float(np.percentile(lum, 10)), 0), 'p25', round(float(np.percentile(lum, 25)), 0), 'trung vị', round(float(np.median(lum)), 0))
    for it, m in zip(mouth, mm): it['lum'] = m[1]
    print('môi (sáng→tối):', ' '.join(f"{it['info']['face'][:3]}#{it['info']['style_idx']+1}={it['lum']:.0f}" for it in sorted(mouth, key=lambda x: -x['lum'])))
    lt = LIP_LUM or float(np.percentile(lum, 30))
    dark = []
    for it, m in zip(mouth, mm):
        if m[1] <= lt: it['why'] = f"tối {m[1]:.0f}"; dark.append(it)
    print('môi: ngưỡng sáng <=', round(lt, 0), '-> xoá', len(dark), '| còn', len(mouth) - len(dark))
    plan['mouth'] = [i['id'] for i in dark]; sheet(dark, P + '/trim_mouth.jpg', 'mouth')
    json.dump(plan, open(P + '/trim_plan.json', 'w'))
else:
    plan = json.load(open(P + '/trim_plan.json')); n = 0
    with psycopg.connect(DSN) as c, c.cursor() as cur:
        for part, ids in plan.items():
            for did in ids:
                cur.execute("SELECT name, core_asset_id, shade_asset_id FROM details WHERE id=%s", (did,)); r = cur.fetchone()
                if not r: continue
                cur.execute("DELETE FROM combo_items WHERE detail_id=%s", (did,)); cur.execute("DELETE FROM placements WHERE detail_id=%s", (did,))
                cur.execute("UPDATE details SET variant_of=NULL WHERE variant_of=%s", (did,)); cur.execute("DELETE FROM details WHERE id=%s", (did,))
                cur.execute("DELETE FROM image_assets WHERE id IN (%s,%s) AND NOT EXISTS (SELECT 1 FROM details WHERE core_asset_id=image_assets.id OR shade_asset_id=image_assets.id)", (r[1], r[2]))
                cur.execute("INSERT INTO history (entity, entity_id, action, data) VALUES ('detail', %s, 'delete', %s)", (str(did), json.dumps({'name': r[0], 'by': 'trim'}))); n += 1
    print('đã xoá', n)
