"""Cắt 5 mặt đã chọn từ vai trở lên, đo đầu, đề xuất điểm neo (chữ thập đỏ), vẽ ảnh xem."""
import os, json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
D = os.path.dirname(__file__); SRC = D + '/base10'; OUT = D + '/base_pick'; os.makedirs(OUT, exist_ok=True)
PICK = ['f01_tron', 'f02_vuong', 'f03_tim', 'f04_dai', 'f08_day']
CROP_H = 560
# tỉ lệ so với chiều cao đầu (đỉnh -> cằm) cho điểm đề xuất; lệch ngang so với trục theo bề rộng đầu
SLOTS = {'eyes': (0.50, 0), 'nose': (0.66, 0), 'mouth': (0.79, 0),
         'forehead_wrinkle': (0.22, 0), 'brow_furrow': (0.42, 0), 'anger_vein_forehead': (0.18, -0.25),
         'anger_vein_chin': (0.93, 0.18), 'cheek_blush': (0.62, -0.28), 'eye_bag': (0.55, -0.20),
         'nasolabial': (0.72, -0.16), 'sweat': (0.30, 0.38)}
res = {}
for k in PICK:
    im = Image.open(f'{SRC}/{k}.png').convert('RGB').crop((0, 0, 768, CROP_H)); im.save(f'{OUT}/{k}.png')
    a = np.asarray(im).astype(float)
    ref = np.median(a[150:260, 340:430].reshape(-1, 3), 0)           # màu da phẳng ở giữa mặt
    m = (np.abs(a - ref).sum(2) < 40)
    m = ndi.binary_opening(m, iterations=2)
    lab, n = ndi.label(m); m = lab == lab[200, 384]
    m = ndi.binary_fill_holes(m)
    ys, xs = np.where(m[:480])                                          # chỉ vùng đầu (trên cổ)
    top, chin = ys.min(), ys.max()
    row = np.where(m[int(top + 0.5 * (chin - top))])[0]
    cx = (row.min() + row.max()) / 2; hw = row.max() - row.min()
    res[k] = {'head_top': int(top), 'chin': int(chin), 'cx': float(cx), 'head_w': int(hw), 'slots': {}}
    for s, (fy, fx) in SLOTS.items():
        res[k]['slots'][s] = [round(float(cx + fx * hw), 1), round(float(top + fy * (chin - top)), 1)]
json.dump(res, open(f'{OUT}/slots.json', 'w'), indent=1)
S = 2
sheet = Image.new('RGB', (768 * 3, CROP_H * 2), 'white')
for i, k in enumerate(PICK):
    im = Image.open(f'{OUT}/{k}.png'); d = ImageDraw.Draw(im)
    r = res[k]
    d.line([(r['cx'], r['head_top']), (r['cx'], r['chin'])], fill=(0, 160, 255), width=1)
    for s, (x, y) in r['slots'].items():
        main = s in ('eyes', 'nose', 'mouth'); c = (230, 0, 0) if main else (255, 140, 0); L = 14 if main else 8
        d.line([(x - L, y), (x + L, y)], fill=c, width=2); d.line([(x, y - L), (x, y + L)], fill=c, width=2)
        if main: d.text((x + 16, y - 6), s, fill=c)
    d.text((6, 6), k, fill='red'); im.save(f'{OUT}/{k}_marked.png')
    sheet.paste(im, ((i % 3) * 768, (i // 3) * CROP_H))
sheet.save(f'{OUT}/sheet_marked.jpg', quality=90)
print({k: (v['head_top'], v['chin'], v['cx'], v['head_w']) for k, v in res.items()})
