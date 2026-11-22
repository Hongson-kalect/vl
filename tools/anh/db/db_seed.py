"""Nạp dữ liệu ban đầu vào Postgres (chạy lại được nhiều lần):
 - quét ảnh trong thư mục -> image_assets
 - 3 khuôn mặt trống mặc định -> faces + face_slots (3 điểm chính + các chấm biểu cảm ước lượng)
 - 24 chi tiết đã cắt hôm 2026-11-16 (8 mặt nguồn x mắt/mũi/miệng) -> details, đánh dấu 'rejected' (chưa đạt)
Chạy: python db_seed.py     Cần: docker compose đang chạy (db/docker-compose.yml), pip install "psycopg[binary]"
"""
import os, sys, json, hashlib, glob
import numpy as np
import psycopg
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)        # tools/anh
ADULT = os.path.join(ROOT, 'adult')
env = dict(l.strip().split('=', 1) for l in open(os.path.join(HERE, '.env')) if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
def rel(p): return os.path.relpath(p, ROOT).replace('\\', '/')
def kind_of(r):
    if '/tool/assets/' in r and r.endswith('_core.png'): return 'detail_core'
    if '/tool/assets/' in r and r.endswith('_shade.png'): return 'detail_shade'
    if r.startswith('adult/faceless'): return 'face'
    if '/tool/assets/face' in r: return 'face'
    return 'other'
with psycopg.connect(DSN) as con, con.cursor() as cur:
    # ---- 1. ảnh ----
    files = sorted(glob.glob(os.path.join(ADULT, 'tool', 'assets', '*.png')) + glob.glob(os.path.join(ADULT, 'faceless*.png')))
    aid = {}
    for f in files:
        r = rel(f); im = Image.open(f); sha = hashlib.sha256(open(f, 'rb').read()).hexdigest()
        cur.execute("""INSERT INTO image_assets (path, kind, width, height, bytes, sha256) VALUES (%s,%s,%s,%s,%s,%s)
                       ON CONFLICT (path) DO UPDATE SET width=EXCLUDED.width, height=EXCLUDED.height, bytes=EXCLUDED.bytes, sha256=EXCLUDED.sha256, seen_at=now() RETURNING id""",
                    (r, kind_of(r), im.width, im.height, os.path.getsize(f), sha)); aid[r] = cur.fetchone()[0]
    print('ảnh:', len(aid))
    # ---- 2. khuôn mặt trống mặc định ----
    def measure(path, top, chin):
        a = np.asarray(Image.open(path).convert('L')).astype(float); d = a < 90; H = chin - top; y = int(top + 0.50 * H - 45)
        r = np.where(d[y, 230:560])[0] + 230; return float(r.max() - r.min()), float((r.max() + r.min()) / 2)
    FACES = [('f1', 'Khuôn mặt trống 1 (da trắng xám)', 'adult/faceless.png', 65, 435), ('f2', 'Khuôn mặt trống 2', 'adult/faceless2.png', 64, 424), ('f3', 'Khuôn mặt trống 3 (màu phẳng)', 'adult/faceless3.png', 61, 420)]
    # tỉ lệ vị trí mặc định (lấy từ khuôn mặt 3 đã hiệu chỉnh): mắt y=240.5, mũi tip y=316.1, miệng y=357.8 trên đầu top=61, chin=420
    R = dict(eyes=(240.5 - 61) / 359, nose=(316.1 - 61) / 359, mouth=(357.8 - 61) / 359)
    fid = {}
    for code, name, path, top, chin in FACES:
        W, cx = measure(os.path.join(ROOT, path), top, chin); H = chin - top
        cur.execute("""INSERT INTO faces (code, name, asset_id, age_group, gender, shape, style, head_top, chin, cx, head_w, status, notes)
                       VALUES (%s,%s,%s,'truong_thanh','nu',NULL,'thuy_mac',%s,%s,%s,%s,'draft','Mặc định hôm 2026-11-16; số đo đỉnh đầu/cằm đo tay trên ảnh')
                       ON CONFLICT (code) DO UPDATE SET asset_id=EXCLUDED.asset_id, head_top=EXCLUDED.head_top, chin=EXCLUDED.chin, cx=EXCLUDED.cx, head_w=EXCLUDED.head_w RETURNING id""",
                    (code, name, aid[path], top, chin, cx, W)); fid[code] = cur.fetchone()[0]
        slots = dict(eyes=(cx, top + R['eyes'] * H, False), nose=(cx, top + R['nose'] * H, False), mouth=(cx, top + R['mouth'] * H, False),
                     forehead_wrinkle=(cx, top + 0.30 * H, True), brow_furrow=(cx, top + 0.46 * H, True), anger_vein_forehead=(cx + 0.20 * W, top + 0.24 * H, True),
                     anger_vein_chin=(cx, chin - 0.10 * H, True), cheek_blush=(cx, top + 0.66 * H, True), eye_bag=(cx, top + 0.56 * H, True),
                     nasolabial=(cx, top + 0.74 * H, True), sweat=(cx + 0.30 * W, top + 0.22 * H, True))
        for st, (x, y, est) in slots.items():
            props = {'estimated': True} if est else {}
            if st in ('cheek_blush', 'eye_bag', 'nasolabial'): props['half_gap'] = round(0.26 * W, 1)      # khoảng nửa cặp trái/phải quanh tâm
            cur.execute("""INSERT INTO face_slots (face_id, face_location_type, x, y, props) VALUES (%s,%s,%s,%s,%s)
                           ON CONFLICT (face_id, face_location_type) DO NOTHING""", (fid[code], st, round(x, 1), round(y, 1), json.dumps(props)))
    print('khuôn mặt:', list(fid))
    # ---- 3. chi tiết đã cắt hôm nay (đánh dấu không đạt) ----
    mp = os.path.join(ADULT, 'tool', 'manifest.json'); lp = os.path.join(ADULT, 'out', 'landmarks.json')
    if os.path.exists(mp) and os.path.exists(lp): man = json.load(open(mp)); LM = json.load(open(lp))
    else: man = dict(sources=[], items={}); LM = {}; print('(không có manifest/landmarks: bỏ qua phần chi tiết; chi tiết đã xoá 2026-11-16, tạo lại bằng t7_adult.py)')
    LAB = dict(eyes='cặp mắt + mày', nose='mũi', mouth='miệng'); n_new = 0
    NOTE = 'Lọc ngày 2026-11-16: chưa đạt. Mũi mất sống mũi; vệt lẻ ở mày/miệng (nhất là base+1, base+2, base3); trọng tâm chưa chuẩn. Cần chọn ảnh và lọc lại.'
    for n in man['sources']:
        it = man['items'][n]
        for p, pt in it['parts'].items():
            core = aid.get(f'adult/tool/assets/{n}_{p}_core.png'); shade = aid.get(f'adult/tool/assets/{n}_{p}_shade.png')
            name = f'{n} · {LAB[p]}'
            cur.execute("SELECT id FROM details WHERE face_location_type=%s AND source_face=%s", (p, n))
            if cur.fetchone(): continue
            props = dict(source_head_w=LM[n]['head_w'], origin=pt['origin'], f_to_faceless3=it['f'], tool_manifest='adult/tool/manifest.json', source_image=r'C:\Users\mouse\Downloads\face\girl-adult\concept\%s.png' % n)
            if p == 'eyes': props['axis'] = it['axis']
            cur.execute("""INSERT INTO details (face_location_type, name, core_asset_id, shade_asset_id, w, h, anchor_x, anchor_y, expression, source_face, status, review_note, reviewed_at, tags, props)
                           VALUES (%s,%s,%s,%s,%s,%s,%s,%s,'neutral',%s,'rejected',%s, now(), %s, %s)""",
                        (p, name, core, shade, pt['w'], pt['h'], pt['anchor'][0], pt['anchor'][1], n, NOTE, json.dumps({'batch': '2026-11-16'}), json.dumps(props))); n_new += 1
    print('chi tiết mới:', n_new)
    cur.execute("INSERT INTO history (entity, entity_id, action, data) VALUES ('seed','2026-11-16','seed', %s)", (json.dumps({'images': len(aid), 'faces': len(fid), 'details_new': n_new}),))
    con.commit()
    cur.execute("SELECT face_location_type, status, count(*) FROM details GROUP BY 1,2 ORDER BY 1,2"); print(cur.fetchall())
    cur.execute("SELECT code, head_top, chin, round(cx::numeric,1), round(head_w::numeric,1) FROM faces ORDER BY id"); print(cur.fetchall())
    cur.execute("SELECT count(*) FROM face_slots"); print('face_slots:', cur.fetchone()[0])
