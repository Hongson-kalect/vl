"""Bảng xem trang trí mặt: mỗi loại 5 mẫu x 3 hàng: (1) kết quả inpaint, (2) lớp đã tách (nền xám), (3) lớp dán sang mặt khác (f01_tron) để thấy tách riêng được."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
import t75_marks as M
D = M.D; OUT = M.OUT
B3 = M.BASE; B1 = Image.open(D + '/base_pick/f01_tron.png').convert('RGB'); SH = (-6, 5)        # f01 so với f03: lệch tâm đầu
C = 150
def cellbox(cx, cy, rx, ry):
    h = int(min(240, max(2 * rx, 2 * ry) + 30)); h = max(h, 90); return (cx - h // 2, cy - h // 2, cx + h // 2, cy + h // 2)
def checker(size):
    im = Image.new('RGB', size, (150, 150, 150)); d = ImageDraw.Draw(im)
    for y in range(0, size[1], 10):
        for x in range(0, size[0], 10):
            if (x // 10 + y // 10) % 2: d.rectangle([x, y, x + 9, y + 9], fill=(120, 120, 120))
    return im
def cells(k, off=1):
    rows = [[], [], []]
    for i, (desc, cx, cy, rx, ry, *opt) in list(enumerate(M.K[k], 1))[off - 1:off + 4]:
        bx = cellbox(cx + (opt[0][1] if opt else 0) * 0, cy, rx + (opt[0][1] if opt else 0), ry); f = f'{OUT}/{k}_{i}_res.png'
        if not os.path.exists(f) or not os.path.exists(f'{OUT}/{k}_{i}_layer.png'): [r.append(Image.new('RGB', (C, C), (60, 0, 0))) for r in rows]; continue
        rows[0].append(Image.open(f).crop(bx).resize((C, C), Image.LANCZOS))
        lay = Image.open(f'{OUT}/{k}_{i}_layer.png'); x, y = map(int, open(f'{OUT}/{k}_{i}_pos.txt').read().split())
        c = checker(B3.size).convert('RGBA'); c.alpha_composite(lay, (x, y)); rows[1].append(c.convert('RGB').crop(bx).resize((C, C), Image.LANCZOS))
        t = B1.convert('RGBA'); t.alpha_composite(lay, (x + SH[0], y + SH[1])); b2 = (bx[0] + SH[0], bx[1] + SH[1], bx[2] + SH[0], bx[3] + SH[1]); rows[2].append(t.convert('RGB').crop(b2).resize((C, C), Image.LANCZOS))
    while len(rows[0]) < 5: [r.append(Image.new('RGB', (C, C), (240, 236, 228))) for r in rows]
    return rows
if __name__ == '__main__':
    OFF = int(sys.argv[1]) if len(sys.argv) > 1 else 1; kinds = [k for k in M.K if len(M.K[k]) >= OFF]; band = 3 * C + 20; W = 5 * C + 10
    per = 4; n = 0
    for s in range(0, len(kinds), per * 2):
        grp = kinds[s:s + per * 2]; sh = Image.new('RGB', (2 * W, ((len(grp) + 1) // 2) * band), (240, 236, 228))
        for j, k in enumerate(grp):
            ox, oy = (j % 2) * W, (j // 2) * band; rows = cells(k, OFF)
            ImageDraw.Draw(sh).text((ox + 4, oy + 3), k, fill=(180, 0, 0))
            for r, row in enumerate(rows):
                for c, im in enumerate(row): sh.paste(im, (ox + c * C, oy + 16 + r * C))
        n += 1; sh.save(f'{OUT}/sheet_off{OFF}_{n}.jpg', quality=88)
    print('sheets', n)
