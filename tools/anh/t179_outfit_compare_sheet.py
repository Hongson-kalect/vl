"""Bảng so sánh cỡ thân trang phục theo cùng tỉ lệ đầu như web 8765 (s = head_w * 1.45 / (pts.right - pts.left) * props.scale),
canh theo điểm cổ, có vẽ một hình đầu tròn rộng 1 bề rộng đầu để nhìn tỉ lệ.
  python tools/anh/t179_outfit_compare_sheet.py [nhom ...]   (mặc định: nam_gay nam_truong_thanh nu_gay nu_truong_thanh)
-> tools/anh/out/outfit_compare_<nhom...>.jpg ; mỗi nhóm 1 hàng, nhóm thường lấy 6 mẫu cùng thân phận nghèo nếu có.
"""
import os, sys, json, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import psycopg
from PIL import Image, ImageDraw, ImageFont
import t47_hair_db as DB

D = os.path.dirname(os.path.abspath(__file__)); HW = 70; WK = 1.45
groups = sys.argv[1:] or ['nam_gay', 'nam_truong_thanh', 'nu_gay', 'nu_truong_thanh']
POOR = ('khat_cai', 'nguoi_benh', 'tu_nhan', 'thu_sinh', 'y_su', 'luu_dan', 'dan_thuong', 'nong_dan')
with psycopg.connect(DB.DSN) as con, con.cursor() as cur:
    cur.execute("select d.id, d.tags, d.props, a.path from details d join image_assets a on a.id=d.core_asset_id where face_location_type='outfit' order by d.id")
    rows = cur.fetchall()
random.seed(1)
try: font = ImageFont.truetype('arial.ttf', 12)
except Exception: font = ImageFont.load_default()
lines = []
for g in groups:
    L = [r for r in rows if r[1].get('nhom') == g]
    if not g.endswith('_gay'):
        P = [r for r in L if r[1].get('role') in POOR]; L = (P + [r for r in L if r not in P])[:10]
    lines.append((g, L[:14]))
cells = []
for g, L in lines:
    row = []
    for i, t, p, path in L:
        im = Image.open(os.path.join(D, path)).convert('RGBA'); pts = p['pts']
        s = HW * WK / max(1, pts['right'][0] - pts['left'][0]) * (p.get('scale') or 1)
        im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))))
        row.append((im, pts['top'][0] * s, pts['top'][1] * s, f"#{i} {t.get('role','')} x{p.get('scale') or 1:.2f}"))
    cells.append((g, row))
CW, TOP, H = 190, 90, 520
sheet = Image.new('RGB', (CW * max(len(r) for _, r in cells) + 10, H * len(cells)), (236, 233, 226)); dr = ImageDraw.Draw(sheet)
for ri, (g, row) in enumerate(cells):
    y0 = ri * H; dr.text((6, y0 + 4), g, fill='black', font=font)
    for ci, (im, nx, ny, lab) in enumerate(row):
        cx = ci * CW + CW // 2; sheet.paste(im, (int(cx - nx), int(y0 + TOP - ny)), im)
        dr.ellipse((cx - HW / 2, y0 + TOP - 1.25 * HW, cx + HW / 2, y0 + TOP), outline=(200, 60, 60), width=2)
        dr.text((ci * CW + 4, y0 + H - 18), lab, fill='black', font=font)
out = os.path.join(D, 'out', 'outfit_compare_' + '_'.join(groups) + '.jpg'); sheet.save(out, quality=85); print(out)
