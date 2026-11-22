"""t226: thử vẽ HÌNH DÁNG trang phục khác nhau (áo dài chấm gót, váy, giáp...) trên nền trần pose đứng im; so sánh mặt nạ lớn + prompt hình dáng vs bản cũ."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy, t221_inpaint_trang_phuc as X, t222_ma_no_canh as N

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/figure_lib/hinh_dang'; os.makedirs(OUT, exist_ok=True)
SIL = {
 'van_nhan': "a single very long loose scholar ROBE reaching down to the ankles with a straight hem, extremely wide hanging sleeves, a high collar and a belt; NO trousers visible at all, the legs are completely hidden under the long robe, only the black shoe tips show at the hem",
 'quan_lai': "a single long formal official ROBE with broad padded shoulders reaching the ankles with a straight hem, a stiff wide belt and a chest badge; NO trousers visible, the legs are completely hidden under the long robe, only the shoe tips show at the hem",
 'dao_si': "a single long layered taoist ROBE reaching the ankles with wide flowing sleeves and a long cloth belt with hanging tassels; NO trousers visible, the legs are hidden under the long robe, only shoe tips show",
 'cung_nu': "a long full pleated SKIRT reaching the floor with a high chest-line waist, very long trailing sleeves and long hanging ribbons; NO trousers at all, the legs and feet are completely hidden under the long skirt hem",
 'thuong_gia': "a thick long ankle-length ROBE with fat sleeves, a wide ornate belt and broad embroidered hem bands; NO trousers visible, the legs hidden under the long robe, only shoe tips show",
 'tang_nhan': "a long monk ROBE reaching the ankles with a kasaya cloth wrapped diagonally across the chest and one shoulder bare; NO trousers visible, the legs hidden under the long robe, only bare feet show",
}


def mask_lon(im):
    a = np.asarray(im.convert('RGB')).astype(float) / 255; h, s, v = X.hsv(a); bg = (h > 0.8) & (h < 0.95) & (s > 0.4)
    M = N.mask_than(im); fg = Image.fromarray(((~bg) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(31)).point(lambda x: 255 if x > 100 else 0)
    ys = np.where((~bg).any(1))[0]; top, bot = ys.min(), ys.max(); H = bot - top
    cut = Image.new('L', im.size, 0); ImageDraw.Draw(cut).rectangle([0, int(top + 0.15 * H), im.width, im.height], fill=255)
    big = Image.fromarray(np.minimum(np.asarray(fg), np.asarray(cut)))      # vùng từ cổ xuống, nở 31px (cho phép gấu áo dài/rộng ra ngoài chân)
    return Image.fromarray(np.maximum(np.asarray(M), np.asarray(big)))


def P(ma, g):
    return (f"Dress this bare figure as a real {'man' if g == 'nam' else 'woman'} wearing {SIL[ma]}. The silhouette must be clearly different from trousers and a short tunic. Very pale ivory skin on hands and neck, blank featureless faceless face with no eyes no nose no mouth, same pose and position. "
            "Main cloth color flat solid medium teal, trim and belt flat solid saturated orange, ink wash painting style with thin black outlines, perfectly uniform solid flat magenta background #ff00ff, no weapon, no text.")


if __name__ == '__main__':
    ks = list(SIL); W, H = 256, 384; sh = Image.new('RGB', (len(ks) * W, 2 * (H + 16)), (255, 255, 255)); d = ImageDraw.Draw(sh)
    base = Image.open(N.mnc('dung_im', 'nu')).convert('RGB')
    for c, ma in enumerate(ks):
        a1 = comfy.inpaint(base, mask_lon(base), P(ma, 'nu'), seed=11); a2 = comfy.edit(base, P(ma, 'nu'), seed=11, steps=8)
        a1.save(f'{OUT}/{ma}_inpaint.png'); a2.save(f'{OUT}/{ma}_edit.png')
        sh.paste(a1.resize((W, H)), (c * W, 16)); sh.paste(a2.resize((W, H)), (c * W, H + 32)); d.text((c * W + 3, 2), f'{ma} inpaint', fill=(0, 0, 0)); d.text((c * W + 3, H + 18), f'{ma} edit', fill=(0, 0, 0))
    sh.save(OUT + '/thu.jpg', quality=88)
