"""Bảng xem nhanh các trang phục đáng ngờ (kiểu gốc trẻ em / không có trong registry / lệch giới).
Chạy: python tools/anh/t174_outfit_suspect_sheet.py -> tools/anh/out/outfit_suspect.jpg
"""
import os, sys, json, subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.abspath(__file__))
ENV = dict(l.strip().split('=', 1) for l in open(os.path.join(ROOT, 'db', '.env'), encoding='utf-8') if '=' in l)

SQL = r"""
select json_agg(t) from (
 select d.id, d.props->>'style' st, d.props->'tags'->>'base_style' bs, d.props->'tags'->>'gioi' g,
   (select path from image_assets a where a.id=d.core_asset_id) p,
   case when s.code is null then 'khong_registry' when not (d.props->'tags'->>'gioi' = any(s.gioi)) then 'lech_gioi' else 'tre_em' end ly_do
 from details d left join outfit_style s on s.code=d.props->'tags'->>'base_style'
 where d.face_location_type='outfit' and (s.code is null or not (d.props->'tags'->>'gioi' = any(s.gioi)) or d.props->'tags'->>'base_style' like 'dn_te%')
 order by d.id) t
"""


def q(sql):
    r = subprocess.run(['docker', 'exec', '-e', 'PGPASSWORD=' + ENV['POSTGRES_PASSWORD'], 'thanhha-pg', 'psql', '-U', ENV['POSTGRES_USER'],
                        '-d', ENV['POSTGRES_DB'], '-At', '-c', sql], capture_output=True, text=True, encoding='utf-8')
    return r.stdout.strip()


rows = json.loads(q(SQL) or '[]')
W, H = 260, 340
cols = 5
sheet = Image.new('RGB', (cols * W, ((len(rows) + cols - 1) // cols) * H), 'white')
dr = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype('arial.ttf', 13)
except Exception:
    font = ImageFont.load_default()
for i, r in enumerate(rows):
    x, y = (i % cols) * W, (i // cols) * H
    p = os.path.join(ROOT, r['p'])
    if os.path.exists(p):
        im = Image.open(p).convert('RGBA')
        im.thumbnail((W - 10, H - 50))
        bg = Image.new('RGBA', im.size, (235, 235, 235, 255))
        bg.alpha_composite(im)
        sheet.paste(bg.convert('RGB'), (x + 5, y + 5))
    dr.text((x + 5, y + H - 44), f"#{r['id']} {r['st']}", fill='black', font=font)
    dr.text((x + 5, y + H - 26), f"goc {r['bs']} | {r['ly_do']}", fill='red', font=font)
os.makedirs(os.path.join(ROOT, 'out'), exist_ok=True)
out = os.path.join(ROOT, 'out', 'outfit_suspect.jpg')
sheet.save(out, quality=88)
print(len(rows), out)
