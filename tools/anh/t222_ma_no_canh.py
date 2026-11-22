"""t222: đưa 7 pose vũ khí chốt về MA NƠ CANH trơn (tượng gỗ vẽ phác, không quần áo/tóc/chi tiết cơ thể, giữ tư thế), rồi vẽ trang phục lên (t221 chế độ 'mnc').
Chạy: python t222_ma_no_canh.py thu            (kiem_nu, thuong_nam, quat_nu -> figure_lib/ma_no_canh/thu.jpg)
      python t222_ma_no_canh.py all            (14 ảnh -> figure_lib/ma_no_canh/<loại>_<giới>.png)
      python t222_ma_no_canh.py ao <kiểu> <loại> <giới>   (vẽ 1 kiểu trang phục lên ma nơ canh) """
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import comfy

HERE = os.path.dirname(os.path.abspath(__file__))
CHOT = HERE + '/figure_lib/pose_vu_khi/chot'
OUT = HERE + '/figure_lib/nen_tran'; os.makedirs(OUT, exist_ok=True)
VK = ['kiem', 'dao', 'tay_khong', 'thuong', 'bua', 'quat']   # đã bỏ dao găm
P_MNC = ("Remove the robe, belt and boots from this character and put on a plain seamless skin-colored full-body undergarment: a smooth tight pale-ivory one-piece suit covering the neck, torso, arms to the wrists and legs to the ankles, completely smooth and featureless with no seams, no folds and no anatomical detail, plus bare simple feet. "
         "Keep everything else exactly the same: the same head, same blank faceless face, same hair, same body proportions, same pose, same hands, same position and size in the frame. "
         "Same ink wash style with thin black outlines, perfectly uniform solid flat magenta background #ff00ff, no floor, no text.")


def mnc(vk, g, seed=3, force=False):
    fn = f'{OUT}/{vk}_{g}.png'
    if os.path.exists(fn) and not force: return fn
    comfy.edit(Image.open(f'{CHOT}/{vk}_{g}.png').convert('RGB'), P_MNC, seed=seed, steps=8).save(fn); print('ok', fn, flush=True); return fn


import numpy as np
from PIL import ImageFilter
import t221_inpaint_trang_phuc as X


def mask_than(im):
    a = np.asarray(im.convert('RGB')).astype(float) / 255; h, sat, v = X.hsv(a)
    bg = (h > 0.8) & (h < 0.95) & (sat > 0.4); fg = ~bg
    ys = np.where(fg.any(1))[0]; top, bot = ys.min(), ys.max(); H = bot - top
    M = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(15)).point(lambda x: 255 if x > 100 else 0)
    ImageDraw.Draw(M).rectangle([0, 0, M.width, int(top + 0.15 * H)], fill=0)      # khoá đầu (giữ mặt)...
    dark = ((v < 0.28) & fg).astype(np.uint8) * 255                                   # ...nhưng mở tóc (điểm tối) + chỗ trống trên đầu cho mũ/khăn
    D = Image.fromarray(dark).filter(ImageFilter.MaxFilter(9)); D = np.array(D); D[int(top + 0.22 * H):] = 0
    M = Image.fromarray(np.maximum(np.asarray(M), D))
    cols = np.where(fg[top:top + max(6, int(0.06 * H))].any(0))[0]; cx = int(cols.mean()); hw = int(0.11 * H)
    ImageDraw.Draw(M).ellipse([cx - hw, max(0, top - int(0.07 * H)), cx + hw, top + int(0.09 * H)], fill=255)
    return M


def P_AO(ma, g):
    return (f"Dress this bare figure: replace the bare body below the neck with a real {'man' if g == 'nam' else 'woman'} wearing {X.MOTA[ma]}. The person has very pale ivory skin (#f7e8dc) on hands and neck, all legs fully covered by long trousers or robe, no shorts, no bare thighs, a blank featureless faceless face with no eyes no nose no mouth. "
            "Keep exactly the same body pose and position. Main cloth color flat solid medium teal, trim and belt cloth flat solid saturated orange, other materials natural colors, boots black, ink wash painting style with thin black outlines, "
            "perfectly uniform solid flat magenta background #ff00ff, no weapon, no props, no text.")


def ao(ma, vk, g, seed=7, d=None):
    d = d or f'{OUT}/ao/{ma}'; os.makedirs(d, exist_ok=True); fn = f'{d}/{vk}_{g}.png'
    im = Image.open(mnc(vk, g)).convert('RGB'); comfy.inpaint(im, mask_than(im), P_AO(ma, g), seed=seed).save(fn); return fn


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['thu']:
        ps = [('kiem', 'nu'), ('thuong', 'nam'), ('quat', 'nu'), ('bua', 'nam')]; sh = Image.new('RGB', (len(ps) * 256, 2 * 384), (255, 255, 255))
        for c, (v, g) in enumerate(ps):
            sh.paste(Image.open(f'{CHOT}/{v}_{g}.png').resize((256, 384)), (c * 256, 0)); sh.paste(Image.open(mnc(v, g, force=True)).resize((256, 384)), (c * 256, 384))
        sh.save(OUT + '/thu.jpg', quality=88)
    elif a[:1] == ['thu2']:
        ks = ['tho_ren', 'cung_nu', 'tang_nhan', 'khat_cai', 'quan_lai', 'hai_dao', 'binh_si']; sh = Image.new('RGB', (len(ks) * 256, 384 + 16), (255, 255, 255)); dd = ImageDraw.Draw(sh)
        for c, ma in enumerate(ks): sh.paste(Image.open(ao(ma, 'kiem', 'nu', d=OUT + '/thu2')).resize((256, 384)), (c * 256, 16)); dd.text((c * 256 + 3, 2), ma, fill=(0, 0, 0))
        sh.save(OUT + '/thu2.jpg', quality=88)
    elif a[:1] == ['pose']:     # python t222 pose kiem -> 14 kiểu x 2 giới, bảng nen_tran/ao/pose_<loại>.jpg
        for v in a[1].split(','):
            ks = list(X.STYLE); CW, CH = 192, 288; sh = Image.new('RGB', (len(ks) * CW, 2 * (CH + 16)), (255, 255, 255)); dd = ImageDraw.Draw(sh)
            for r, g in enumerate(('nu', 'nam')):
                for c, ma in enumerate(ks):
                    fn = f'{OUT}/ao/{ma}/{v}_{g}.png'
                    if not os.path.exists(fn): ao(ma, v, g); print('ok', fn, flush=True)
                    sh.paste(Image.open(fn).resize((CW, CH)), (c * CW, r * (CH + 16) + 16)); dd.text((c * CW + 3, r * (CH + 16) + 2), f'{c + 1:02d} {ma} {g}', fill=(0, 0, 0))
            sh.save(f'{OUT}/ao/pose_{v}.jpg', quality=86); print('->', f'{OUT}/ao/pose_{v}.jpg')
    elif a[:1] == ['all']:
        for v in VK:
            for g in ('nu', 'nam'): mnc(v, g)
        CW, CH = 224, 336; sh = Image.new('RGB', (len(VK) * CW, 2 * CH), (255, 255, 255))
        for r, g in enumerate(('nu', 'nam')):
            for c, v in enumerate(VK): sh.paste(Image.open(f'{OUT}/{v}_{g}.png').resize((CW, CH)), (c * CW, r * CH))
        sh.save(OUT + '/tong.jpg', quality=86)
