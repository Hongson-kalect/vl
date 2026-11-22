"""Áp bộ phận lên khuôn mặt phẳng màu: hàng 1 = chi tiết chính (lõi mực), hàng 2 = + tiểu tiết (bóng riêng + đỏ mặt)."""
import os, sys, json
from PIL import Image, ImageDraw
sys.argv = [sys.argv[0]]                      # để t9 không đọc đối số
import t9_layers2 as T9
import t10_shade as T10
D = os.path.dirname(__file__); A = os.path.join(D, 'adult')
T9.face = Image.open(os.path.join(A, 'faceless3.png')).convert('RGBA')
T9.TG.update(top=61, chin=420, cx=386)
CR = (225, 45, 545, 450); w = 250; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
rows = [dict(shade=False), dict(shade=True, blush=True)]
sh = Image.new('RGB', (w * 8, 18 + h * 2), (252, 250, 245)); d = ImageDraw.Draw(sh)
for i, n in enumerate(T9.NAMES):
    T10.BUILD[n] = T10.build(n); d.text((i * w + 4, 3), n, fill=(180, 0, 0))
    for r, kw in enumerate(rows):
        im = T10.compose2(n, **kw); im.convert('RGB').save(os.path.join(A, f'f4_{r}_{n}.png'))
        sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), (i * w, 18 + r * h))
sh.save(os.path.join(A, 'f4_sheet.jpg'), quality=90)
