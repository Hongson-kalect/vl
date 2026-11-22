"""t212: các MỨC LOANG của kiểu B (doc 71 §9.2): L0 phẳng, L1 nhẹ, L2 vừa, L3 đậm (bản B cũ). Đo: độ phủ mặt nạ áo chính, độ lệch sáng trong áo (mức loang), lỗ mặt nạ.
Ra figure_lib/thu_hanh_dong/muc_loang.jpg. Chạy: python t212_muc_loang.py"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import binary_fill_holes
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t203_thu_mau_khoa as K, t206_ve_hinh_hanh_dong as V, t211_so_sanh_phang_loang as C

OUT = K.OUT; KEY = C.KEY
MUC = [('L0 phẳng', "ink wash and brush line illustration, flat solid colors with subtle ink shading, "),
       ('L1 nhẹ', "ink wash illustration, mostly flat colors with a faint soft ink wash gradient inside the cloth, thin clean outlines, "),
       ('L2 vừa', "ink wash painting, soft ink bleeding gradients across the cloth, light pigment pooling in the fabric folds, visible brush strokes, "),
       ('L3 đậm', C.PB.replace(KEY, ''))]
NV = C.NV[:2]


def do(im):
    a = np.asarray(im).astype(float) / 255; main, acc, (h, s, v) = K.masks(im); al = a[..., 3] > 0.3
    ao = binary_fill_holes(main); lo = (ao & ~main & al).sum() / max(1, ao.sum())     # điểm nằm trong vùng áo nhưng rơi khỏi mặt nạ (lỗ)
    return dict(phu=round(float(main.sum() / max(1, al.sum())), 3), loang=round(float(v[main].std()), 3), lo=round(float(lo), 3))


if __name__ == '__main__':
    rows = []
    for nm, desc in NV:
        row = []
        for lv, fr in MUC:
            fn = f'{OUT}/ml_{nm}_{lv[:2]}.png'
            raw = Image.open(fn).convert('RGB') if os.path.exists(fn) else comfy.gen(f'{desc}, {fr}{KEY}', 768, 1152, 41); raw.save(fn)
            im = V.tach_nen(raw); m = do(im); print(nm, lv, m, flush=True)
            row.append((f'{nm} {lv} phủ{m["phu"]:.0%} loang{m["loang"]:.2f} lỗ{m["lo"]:.1%}', [C.cell(K.recolor(im, '#8c2f2f', '#1f3b6e'), 400), C.cell(K.recolor(im, '#3b5b8c', '#e8e4d8'), 400)]))
        rows.append(row)
    cw = max(c.width for r in rows for _, cs in r for c in cs) + 2
    sh = Image.new('RGB', (len(rows) * len(MUC) * 2 * cw // 1, 420), (232, 224, 206)); d = ImageDraw.Draw(sh); x = 0
    for r in rows:
        for lb, cs in r:
            d.text((x + 3, 2), lb, fill=(120, 40, 40))
            for c in cs: sh.paste(c, (x, 16)); x += c.width + 2
    sh = sh.crop((0, 0, x, 420)); sh.save(OUT + '/muc_loang.jpg', quality=88); print('->', OUT + '/muc_loang.jpg', sh.size)
