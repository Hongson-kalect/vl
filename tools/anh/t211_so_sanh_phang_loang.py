"""t211: so sánh màu khoá PHẲNG (A) với LOANG thuỷ mặc (B) và phẳng + kết cấu giấy/loang chạy lúc vẽ (C), đổi sang 3 bảng màu thế lực (doc 71 §9.2).
Ra figure_lib/thu_hanh_dong/so_sanh_phang_loang.jpg. Chạy: python t211_so_sanh_phang_loang.py"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t203_thu_mau_khoa as K, t206_ve_hinh_hanh_dong as V

OUT = K.OUT
NV = [('kiem_nam', 'full body figure of an adult man in his thirties, ancient Chinese wuxia swordsman, standing, holding a slim straight Chinese jian sword at his side, facing three quarters to the right'),
      ('quyen_nu', 'full body figure of an adult woman in her thirties, ancient Chinese wuxia martial artist, bare-handed fighting stance, facing three quarters to the right'),
      ('thuong_nam', 'full body figure of an adult man in his forties, ancient Chinese wuxia spearman, standing holding a long wooden staff spear, facing three quarters to the right')]
KEY = "the long robe is entirely one solid medium teal color, the sash belt, cuffs and collar trim are one solid saturated orange color, black boots, the face has two small eyes with pure saturated red irises, no mouth, short cropped black hair like a cap, solid flat magenta background #ff00ff, no shadow on the ground, no text, full body"
PA = "ink wash and brush line illustration, flat solid colors with subtle ink shading, " + KEY
PB = "traditional Chinese ink wash painting, wet brush strokes, soft ink bleeding and watercolor wash gradients, visible brush texture and pigment pooling on the fabric folds, dry-brush edges, the same hue in lighter and darker washes, " + KEY
PAL = [('gốc', None, None), ('Môn phái', '#3b5b8c', '#e8e4d8'), ('Quan phủ', '#8c2f2f', '#1f3b6e'), ('Tà phái', '#242424', '#9c1f1f')]


def kết_cấu(im, seed=7):
    """C: phẳng + kết cấu giấy + loang viền chạy lúc vẽ (không tốn thêm hình)."""
    a = np.asarray(im).astype(float) / 255; rng = np.random.default_rng(seed); h, w = a.shape[:2]
    n1 = gaussian_filter(rng.standard_normal((h, w)), 18); n1 /= abs(n1).max(); n2 = gaussian_filter(rng.standard_normal((h, w)), 2.2); n2 /= abs(n2).max()
    m = a[..., 3] > 0.3; mod = 1 + 0.10 * n1 + 0.05 * n2                      # loang vùng lớn + hạt giấy
    rgb = a[..., :3] * mod[..., None]
    # viền: tối hơn ở rìa (mực đọng), sáng hơn ở lõi
    from scipy.ndimage import distance_transform_edt
    d = distance_transform_edt(m); edge = np.clip(1 - d / 7, 0, 1); rgb = rgb * (1 - 0.18 * edge)[..., None]
    return Image.fromarray((np.dstack([np.clip(rgb, 0, 1), a[..., 3]]) * 255 + .5).astype(np.uint8), 'RGBA')


def cell(r, H=430):
    r = r.crop(r.getbbox()); k = H / r.height; r = r.resize((max(1, int(r.width * k)), H), Image.LANCZOS); bg = Image.new('RGBA', (r.width + 8, H), (232, 224, 206, 255)); bg.alpha_composite(r, (4, 0)); return bg.convert('RGB')


if __name__ == '__main__':
    rows = []
    for nm, desc in NV:
        for tag, pr in (('A phẳng', PA), ('B loang', PB)):
            fn = f'{OUT}/pl_{nm}_{tag[0]}.png'
            raw = Image.open(fn).convert('RGB') if os.path.exists(fn) else comfy.gen(f'{desc}, {pr}', 768, 1152, 41)
            raw.save(fn); im = V.tach_nen(raw); main, acc, _ = K.masks(im); tl = main.sum() / max(1, (np.asarray(im)[..., 3] > 76).sum()); print(nm, tag, 'áo chính %.0f%%' % (100 * tl), flush=True)
            rows.append((f'{nm} {tag}', im))
            if tag[0] == 'A': rows.append((f'{nm} C phẳng+kết cấu', kết_cấu(im)))
    out = []
    for lb, im in rows:
        row = []
        for pl, m, a2 in PAL:
            row.append(cell(im if m is None else K.recolor(im, m, a2)))
        out.append((lb, row))
    W = max(sum(c.width for c in r) for _, r in out); H = 430
    sh = Image.new('RGB', (W, (H + 18) * len(out)), (232, 224, 206)); d = ImageDraw.Draw(sh)
    for j, (lb, r) in enumerate(out):
        x = 0; d.text((4, j * (H + 18) + 2), lb, fill=(120, 40, 40))
        for c in r: sh.paste(c, (x, j * (H + 18) + 16)); x += c.width
    sh.save(OUT + '/so_sanh_phang_loang.jpg', quality=88); print('->', OUT + '/so_sanh_phang_loang.jpg')
