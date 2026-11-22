"""Bảng ảnh các chi tiết đang có trong DB (không tính đã loại) của một loại, nhãn đỏ = mặt nguồn + số kiểu. Dùng: python t37_sheet.py <loại> [tên_file]"""
import os, sys, json, numpy as np, psycopg
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); P = D + '/part_lib'; part = sys.argv[1]
env = dict(l.strip().split('=', 1) for l in open(D + '/db/.env', encoding='utf8') if '=' in l)
CW = {'brows': (330, 150, 4), 'eyes': (330, 150, 4), 'nose': (200, 170, 6), 'mouth': (260, 130, 5)}
cw, ch, cols = CW[part]
with psycopg.connect(f"host=127.0.0.1 port={env['PG_PORT']} dbname={env['POSTGRES_DB']} user={env['POSTGRES_USER']} password={env['POSTGRES_PASSWORD']}") as c, c.cursor() as cur:
    cur.execute("SELECT props->>'lib_name' FROM details WHERE face_location_type=%s AND status<>'rejected' AND props->>'lib_name' IS NOT NULL ORDER BY id", (part,)); names = [r[0] for r in cur.fetchall()]
rows = (len(names) + cols - 1) // cols; sh = Image.new('RGB', (cols * (cw + 4), rows * (ch + 4)), 'white')
for i, n in enumerate(names):
    info = json.load(open(f'{P}/{n}/info.json', encoding='utf8')); o = np.asarray(Image.open(f"{D}/base_pick/{info['face']}.png").convert('RGB'))
    sk = tuple(int(x) for x in np.median(o[150:260, 340:430].reshape(-1, 3), 0)); t = Image.new('RGB', (cw, ch), sk)
    for L in ('core', 'shade'):
        im = Image.open(f'{P}/{n}/{L}.png'); s = min(1, (cw - 4) / im.width, (ch - 4) / im.height)
        if s < 1: im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
        t.paste(im, ((cw - im.width) // 2, (ch - im.height) // 2), im)
    ImageDraw.Draw(t).text((4, 2), f"{info['face'][:3]} #{info['style_idx'] + 1}", fill=(255, 0, 0)); sh.paste(t, ((i % cols) * (cw + 4), (i // cols) * (ch + 4)))
out = sys.argv[2] if len(sys.argv) > 2 else f'{P}/sheet_db_{part}.jpg'; sh.save(out, quality=88); print(out, len(names))
