"""Nạp 5 mặt trống đã chọn (base_pick/) + điểm gán đề xuất vào DB. Chạy lại được. Thêm loại điểm gán 'brows'."""
import os, json, hashlib, psycopg
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
env = dict(l.strip().split('=', 1) for l in open(os.path.join(HERE, '.env')) if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
SH = {'f01_tron': 'tron', 'f02_vuong': 'vuong', 'f03_tim': 'tim', 'f04_dai': 'dai', 'f08_day': 'day'}
S = json.load(open(os.path.join(ROOT, 'base_pick', 'slots.json')))
with psycopg.connect(DSN) as con, con.cursor() as cur:
    cur.execute("UPDATE face_location_types SET label='Cặp mắt', description='Hai mắt đi song song, neo giữa hai lòng đen, có thể giãn / kéo lên xuống' WHERE code='eyes'")
    cur.execute("""INSERT INTO face_location_types (code,label,category,paired,sort,description) VALUES ('brows','Cặp lông mày','feature',TRUE,15,'Hai lông mày đi song song, neo giữa hai mày')
                   ON CONFLICT (code) DO NOTHING""")
    for k, v in S.items():
        r = f'base_pick/{k}.png'; p = os.path.join(ROOT, r); im = Image.open(p)
        cur.execute("""INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,'face',%s,%s,%s,%s)
                       ON CONFLICT (path) DO UPDATE SET seen_at=now() RETURNING id""", (r, im.width, im.height, os.path.getsize(p), hashlib.sha256(open(p, 'rb').read()).hexdigest()))
        aid = cur.fetchone()[0]
        cur.execute("""INSERT INTO faces (code,name,asset_id,age_group,gender,shape,style,head_top,chin,cx,head_w,status,notes)
                       VALUES (%s,%s,%s,'truong_thanh','nu',%s,'thuy_mac',%s,%s,%s,%s,'draft','Sinh 2026-11-17 (FLUX.2 klein 4B, seed 2, 768x1024), cắt từ vai; điểm gán là ước lượng, chờ chỉnh bằng web')
                       ON CONFLICT (code) DO UPDATE SET asset_id=EXCLUDED.asset_id RETURNING id""",
                    (k, 'Mặt ' + k.split('_', 1)[1], aid, SH[k], v['head_top'], v['chin'], v['cx'], v['head_w']))
        fid = cur.fetchone()[0]
        H = v['chin'] - v['head_top']; sl = dict(v['slots']); sl['brows'] = [v['slots']['eyes'][0], round(v['head_top'] + 0.44 * H - 0.0, 1)]
        sl['brow_furrow'] = [v['slots']['eyes'][0], round(v['head_top'] + 0.42 * H, 1)]
        for st, (x, y) in sl.items():
            props = {} if st in ('eyes', 'nose', 'mouth', 'brows') else {'estimated': True}
            if st in ('cheek_blush', 'eye_bag', 'nasolabial'): props['half_gap'] = round(0.26 * v['head_w'], 1)
            cur.execute("""INSERT INTO face_slots (face_id,face_location_type,x,y,props) VALUES (%s,%s,%s,%s,%s)
                           ON CONFLICT (face_id,face_location_type) DO UPDATE SET x=EXCLUDED.x,y=EXCLUDED.y,props=EXCLUDED.props""", (fid, st, x, y, json.dumps(props)))
    cur.execute("SELECT (SELECT count(*) FROM faces),(SELECT count(*) FROM face_slots),(SELECT count(*) FROM image_assets)"); print(cur.fetchone())
