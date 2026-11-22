import os, json, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(__file__); OUT = os.path.join(D, 'adult', 'out'); SRC = r'C:\Users\mouse\Downloads\face\girl-adult\concept'
names = ['base', 'base+1', 'base+2', 'base3', 'base4', 'base5', 'base6', 'base7']
rep = json.load(open(os.path.join(OUT, 'match_report.json')))
GREY = (176, 176, 176)
def over(path, box, w, bg=GREY):
    im = Image.open(path).convert('RGBA'); b = Image.new('RGBA', im.size, bg + (255,)); b.alpha_composite(im)
    return b.convert('RGB').crop(box).resize((w, int((box[3] - box[1]) * w / (box[2] - box[0]))), Image.LANCZOS)
HEAD = (210, 30, 570, 500); FACE = (255, 190, 515, 445)
rows = [('Gốc', lambda n: Image.open(f'{SRC}\{n}.png').convert('RGB').crop(HEAD).resize((190, int(470 * 190 / 360)))),
        ('Khung mặt + cổ (đã xoá mày/mắt/mũi/miệng)', lambda n: over(f'{OUT}/frame/{n}.png', HEAD, 190)),
        ('Khung mặt + cổ, đã khớp sáng/màu theo base', lambda n: over(f'{OUT}/frame_match/{n}.png', HEAD, 190)),
        ('Mắt + mày', lambda n: over(f'{OUT}/eyes/{n}.png', (255, 195, 515, 300), 190, (236, 230, 218))),
        ('Mũi', lambda n: over(f'{OUT}/nose/{n}.png', (320, 285, 450, 370), 190, (236, 230, 218))),
        ('Miệng', lambda n: over(f'{OUT}/mouth/{n}.png', (315, 340, 455, 440), 190, (236, 230, 218)))]
cw = 190; pad = 6; lab_w = 0; top = 22
hs = [fn(names[0]).height for _, fn in rows]; tot = top + sum(hs) + pad * len(rows) + 66
sh = Image.new('RGB', (cw * 8 + pad * 9, tot), (250, 248, 243)); d = ImageDraw.Draw(sh)
for i, n in enumerate(names): d.text((pad + i * (cw + pad) + 4, 4), n + ('  (chuẩn)' if n == 'base' else ''), fill=(180, 0, 0))
y = top
for (title, fn), h in zip(rows, hs):
    for i, n in enumerate(names): sh.paste(fn(n), (pad + i * (cw + pad), y))
    y += h + pad
# thanh màu da trước/sau
for i, n in enumerate(names):
    r = rep['images'][n]; x = pad + i * (cw + pad)
    d.text((x, y), f"Lab da: L{r['skin_Lab_before'][0]} a{r['skin_Lab_before'][1]} b{r['skin_Lab_before'][2]}", fill=(0, 0, 0))
    d.text((x, y + 14), f"chỉnh: sáng x{r['gainL']}  a{r['shift_ab'][0]:+} b{r['shift_ab'][1]:+}", fill=(0, 0, 0))
    d.text((x, y + 28), f"chuẩn base: L{rep['ref_skin_Lab'][0]} a{rep['ref_skin_Lab'][1]} b{rep['ref_skin_Lab'][2]}", fill=(90, 90, 90))
sh.save(os.path.join(OUT, 'bang_tong_hop.png'))
# bảng chú thích hàng (ảnh riêng, tránh lỗi font tiếng Việt khi vẽ)
print(sh.size)
