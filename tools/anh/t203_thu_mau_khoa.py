"""t203: THỬ "màu khoá" cho hình nhân vật (doc 71): vẽ hình gốc bằng 2 màu khoá (xanh lam-lục = áo chính, cam = viền/đai), nền hồng sẫm để tách; phân vùng theo hue;
đổi màu theo bảng màu thế lực (main/accent) giữ nguyên bóng và nét mực. Ra figure_lib/thu_hanh_dong/mau_khoa.jpg. Chạy: python t203_thu_mau_khoa.py [seed...]"""
import os, sys, colorsys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/figure_lib/thu_hanh_dong'; os.makedirs(OUT, exist_ok=True)
PROMPT = ("full body standing figure of an ancient Chinese wuxia swordsman, faceless smooth blank face, black hair tied up, holding a straight sword at his side with the scabbard, ink wash and brush line illustration, "
          "the long robe is entirely one flat solid medium teal color, the sash belt, cuffs and collar trim are one flat solid saturated orange color, black boots, subtle ink shading only, "
          "solid flat magenta background #ff00ff, no shadow on the ground, no text")
PAL = [('gốc', None, None), ('Môn phái', '#3b5b8c', '#e8e4d8'), ('Quan phủ', '#8c2f2f', '#1f3b6e'), ('Tà phái', '#242424', '#9c1f1f'), ('Tôn giáo', '#8a8a8a', '#d19b2a'), ('Lục lâm', '#4a3626', '#7a2a2a'), ('Y dược', '#e8e4d8', '#3a6b4a')]


def hsv(a):
    mx = a.max(-1); mn = a.min(-1); d = mx - mn; h = np.zeros_like(mx)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = d > 1e-6
    h[m & (mx == r)] = (((g - b)[m & (mx == r)] / d[m & (mx == r)]) % 6) / 6
    h[m & (mx == g)] = (((b - r)[m & (mx == g)] / d[m & (mx == g)]) + 2) / 6
    h[m & (mx == b)] = (((r - g)[m & (mx == b)] / d[m & (mx == b)]) + 4) / 6
    return h, np.where(mx > 0, d / np.maximum(mx, 1e-6), 0), mx


def tach_nen(im):
    a = np.asarray(im.convert('RGB')).astype(float) / 255; h, s, v = hsv(a)
    bg = ((h > 0.78) & (h < 0.92) & (s > 0.35) & (v > 0.45)); al = (~bg).astype(float)
    from scipy.ndimage import binary_opening, gaussian_filter
    al = gaussian_filter(binary_opening(al > 0.5, iterations=1).astype(float), 0.8)
    return Image.fromarray(np.dstack([(a * 255).astype(np.uint8), (al * 255).astype(np.uint8)]), 'RGBA')


def masks(im):
    a = np.asarray(im).astype(float) / 255; rgb = a[..., :3]; al = a[..., 3]; h, s, v = hsv(rgb)
    main = (al > 0.3) & (h > 0.36) & (h < 0.72) & (s > 0.05) & (v > 0.25)   # xanh lam-lục (áo chính); nới ngưỡng vì loang L2 và sửa ảnh làm áo ngả xám-lam
    acc = (al > 0.3) & (h > 0.04) & (h < 0.13) & (s > 0.55) & (v > 0.5)   # cam đậm (viền/đai): bão hoà cao nên khác da
    return main, acc, (h, s, v)


def recolor(im, main_hex, acc_hex):
    a = np.asarray(im).astype(float) / 255; rgb = a[..., :3].copy(); main, acc, (h, s, v) = masks(im)
    def tgt(hx): return np.array([int(hx[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    for m, hx, ref in ((main, main_hex, 0.62), (acc, acc_hex, 0.8)):
        t = tgt(hx); lum = np.clip(v / ref, 0, 1.25)[..., None]      # giữ bóng: sáng tối của điểm ảnh gốc so với mức tham chiếu của màu khoá
        rgb[m] = np.clip(t[None, :] * lum[m], 0, 1)
    return Image.fromarray((np.dstack([rgb, a[..., 3]]) * 255).astype(np.uint8), 'RGBA')


if __name__ == '__main__':
    seeds = [int(x) for x in sys.argv[1:]] or [11, 12]
    best = None
    for sd in seeds:
        raw = comfy.gen(PROMPT, 768, 1152, sd); raw.save(OUT + f'/mk_goc_{sd}.png'); im = tach_nen(raw); main, acc, _ = masks(im)
        tl = main.sum() / max(1, (np.asarray(im)[..., 3] > 76).sum()); print('seed', sd, 'áo chính %.1f%% thân, cam %.2f%%' % (100 * tl, 100 * acc.sum() / max(1, (np.asarray(im)[..., 3] > 76).sum())))
        if best is None or tl > best[0]: best = (tl, sd, im)
    _, sd, im = best; bb = im.getbbox(); im = im.crop(bb); H = 520; k = H / im.height; im = im.resize((int(im.width * k), H), Image.LANCZOS)
    cells = []
    for lb, m, a2 in PAL:
        r = im if m is None else recolor(im, m, a2); bg = Image.new('RGBA', (im.width + 10, H), (232, 224, 206, 255)); bg.alpha_composite(r, (5, 0)); cells.append((lb, bg.convert('RGB')))
    sh = Image.new('RGB', (sum(c.width for _, c in cells), H + 22), (232, 224, 206)); d = ImageDraw.Draw(sh); x = 0
    for lb, c in cells: sh.paste(c, (x, 22)); d.text((x + 6, 4), lb, fill=(60, 50, 40)); x += c.width
    sh.save(OUT + '/mau_khoa.jpg', quality=90); print('seed chọn', sd, '->', OUT + '/mau_khoa.jpg')
