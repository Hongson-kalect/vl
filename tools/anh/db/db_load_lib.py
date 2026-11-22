"""Nạp chi tiết của part_lib/ (sau lọc trùng, part_lib/dedup.json) vào DB: details (pending, neutral) + ảnh lõi/bóng + prompt. Chạy lại được: xoá lô pending cũ, giữ chi tiết đã duyệt/chốt."""
import os, json, hashlib, psycopg
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
env = dict(l.strip().split('=', 1) for l in open(os.path.join(HERE, '.env'), encoding='utf8') if '=' in l)
DSN = f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}"
P = ROOT + '/part_lib'; DD = json.load(open(P + '/dedup.json'))
LAB = {'eyes': 'Mắt', 'brows': 'Mày', 'nose': 'Mũi', 'mouth': 'Miệng'}
def asset(cur, rel, kind):
    p = os.path.join(ROOT, rel); im = Image.open(p)
    cur.execute("""INSERT INTO image_assets (path,kind,width,height,bytes,sha256) VALUES (%s,%s,%s,%s,%s,%s)
                   ON CONFLICT (path) DO UPDATE SET seen_at=now(), width=EXCLUDED.width, height=EXCLUDED.height, sha256=EXCLUDED.sha256 RETURNING id""",
                (rel, kind, im.width, im.height, os.path.getsize(p), hashlib.sha256(open(p, 'rb').read()).hexdigest())); return cur.fetchone()[0]
with psycopg.connect(DSN) as con, con.cursor() as cur:
    cur.execute("DELETE FROM details WHERE status='pending' AND NOT confirmed")
    n = 0
    for kind, d in DD.items():
        for name in d['keep']:
            cur.execute("SELECT 1 FROM details WHERE props->>'lib_name'=%s", (name,))
            if cur.fetchone(): continue
            info = json.load(open(f'{P}/{name}/info.json', encoding='utf8'))
            ca = asset(cur, f'part_lib/{name}/core.png', 'detail_core'); sa = asset(cur, f'part_lib/{name}/shade.png', 'detail_shade')
            props = {'lib_name': name, 'prompt': info['prompt'], 'seed': info['seed'], 'steps': info['steps'], 'inpaint_box': info['inpaint_box'], 'style': info['style'], 'style_idx': info['style_idx'],
                     'source_head_w': info['head_w'], 'source_cx': info['cx'], 'rect_in_source': info['rect'], 'anchor_abs': info['anchor_abs'], 'anchor_method': info['anchor_method'], 'single_part_inpaint': True}
            if 'sides' in info: props['sides'] = info['sides']
            cur.execute("""INSERT INTO details (face_location_type,name,core_asset_id,shade_asset_id,w,h,anchor_x,anchor_y,expression,source_face,status,props)
                           VALUES (%s,%s,%s,%s,%s,%s,%s,%s,'neutral',%s,'pending',%s)""",
                        (kind, f"{LAB[kind]} {info['face']} / {info['style_idx'] + 1:02d}", ca, sa, info['size'][0], info['size'][1], round(info['anchor'][0], 1), round(info['anchor'][1], 1), info['face'], json.dumps(props)))
            n += 1
    cur.execute("SELECT face_location_type,count(*) FROM details GROUP BY 1 ORDER BY 1"); print('thêm', n, cur.fetchall())
