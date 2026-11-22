"""Thử vẽ trang trí trên mặt (sẹo, tàn nhang, nốt ruồi, mồ hôi, gân giận, nếp nhăn, má hồng...) bằng inpaint lên mặt trống f03_tim,
rồi TÁCH lớp: alpha từ khác biệt giữa ảnh gốc và ảnh sau inpaint. Mỗi loại 2 mẫu -> mark_lib/<loại>_<n>_{res,layer}.png + sheet.
Chạy: python t75_marks.py [loại ...]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from comfy import inpaint
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/mark_lib'; os.makedirs(OUT, exist_ok=True)
BASE = Image.open(D + '/base_pick/f03_tim.png').convert('RGB')
STY = ('Keep the blank skin and everything else exactly unchanged; the face stays blank with no eyes, no nose, no mouth and no other marks. Traditional Chinese ink wash painting style, fine brush line or soft watercolor wash, muted colours.')
# loại: [(mô tả, tâm x, tâm y, rx, ry)]   toạ độ trên ảnh 768x560 của f03_tim (đầu rộng ~218 px)
K = {
 'scar': [('Add a thin pale-red scar line, a straight diagonal cut about 70 pixels long, slightly raised, healed, across the left cheek.', 336, 292, 55, 55),
          ('Add a vertical scar line running through the left eyebrow area down to the cheekbone, thin dark-red healed cut.', 345, 238, 30, 60)],
 'freckles': [('Add many tiny light-brown freckle dots scattered across both cheeks and the bridge of the nose, small and sparse.', 393, 292, 110, 30),
              ('Add a dense dusting of tiny brown freckle specks across both cheeks and the nose, like sun freckles.', 393, 292, 110, 30)],
 'mole': [('Add one small round dark mole dot below the corner of the mouth on the left, about 7 pixels wide.', 420, 392, 22, 20),
          ('Add one small round dark beauty mark dot on the cheekbone beside the eye, about 6 pixels wide.', 447, 268, 24, 24)],
 'sweat': [('Add one teardrop-shaped sweat drop, pale blue-grey with a highlight, on the right temple.', 470, 175, 28, 38),
           ('Add two small sweat drops, pale blue-grey with highlights, on the forehead.', 425, 132, 60, 40)],
 'anger_vein_forehead': [('Add a throbbing anger vein mark on the left forehead: a cross-shaped cluster of curved angry veins drawn in dark red ink, like a manga anger mark.', 331, 130, 40, 32),
                         ('Add a throbbing anger vein mark on the right forehead: a cross-shaped cluster of curved angry veins drawn in dark red ink.', 452, 128, 40, 32)],
 'anger_vein_cheek': [('Add a throbbing vein bulging on the jaw near the chin, dark red thin curved lines, anger mark.', 424, 396, 38, 32),
                      ('Add a small cross-shaped anger vein mark on the right cheek in dark red ink.', 458, 300, 36, 30)],
 'forehead_wrinkle': [('Add three thin horizontal wrinkle lines across the forehead, faint grey-brown ink lines, slightly wavy.', 385, 145, 75, 42),
                      ('Add two faint curved wrinkle lines on the forehead, thin brown ink.', 385, 150, 70, 36)],
 'nasolabial': [('Add a faint curved smile line (nasolabial fold) from beside the left nostril curving down, thin brown ink line.', 352, 330, 36, 55),
                ('Add a faint curved smile line (nasolabial fold) from beside the right nostril curving down, thin brown ink line.', 436, 330, 36, 55)],
 'eye_bag': [('Add soft grey-purple shadow under the left eye as a tired eye bag, with a faint fold line below it.', 343, 264, 42, 24),
             ('Add soft grey-purple shadow under the right eye as a tired eye bag, with a faint fold line below it.', 445, 264, 42, 24)],
 'cheek_blush': [('Add a soft round pink blush on the left cheek, gentle watercolor wash fading at the edges.', 324, 288, 50, 36),
                 ('Add a soft round pink blush on the right cheek, gentle watercolor wash fading at the edges.', 462, 288, 50, 36)],
 'brow_furrow': [('Add two short vertical frown lines between the eyebrows, thin dark-brown ink.', 385, 214, 24, 40),
                 ('Add a single deep vertical frown crease between the eyebrows, brown ink.', 385, 214, 22, 40)],
}

# ---- bổ sung: mỗi loại đủ 5 mẫu + râu trên / râu dưới ----
EXTRA = {
 'scar': [('Add a short thick pale scar across the bridge of the nose and the right cheek, slightly raised, healed.', 420, 285, 55, 40),
          ('Add a thin scar line on the chin and jaw, a small pale cut.', 405, 390, 40, 40),
          ('Add three parallel claw scratch scars on the left cheek, thin red lines.', 335, 285, 45, 50)],
 'freckles': [('Add a few large light-brown freckle spots on the nose and upper cheeks only, sparse and big.', 393, 285, 95, 28),
              ('Add faint pale-brown freckles under both eyes and over the nose bridge, very light.', 393, 275, 105, 30),
              ('Add scattered orange-brown freckle dots over both cheeks, medium size, evenly spread.', 393, 295, 112, 34)],
 'mole': [('Add one small dark mole on the upper lip area on the right side, about 6 pixels wide.', 425, 345, 22, 20),
          ('Add a tiny dark mole at the outer corner of the left eye, about 5 pixels wide.', 330, 255, 22, 20),
          ('Add a slightly larger raised brown mole on the left cheek, about 10 pixels wide.', 340, 305, 24, 24)],
 'sweat': [('Add a single large sweat drop sliding down the left cheek, pale blue-grey with a highlight.', 335, 270, 28, 38),
           ('Add three small sweat drops on the right temple, pale blue-grey with highlights.', 468, 180, 36, 48),
           ('Add a trail of sweat beads along the forehead hairline, tiny pale blue-grey dots.', 385, 110, 90, 26)],
 'anger_vein_forehead': [('Add two overlapping cross-shaped anger veins on the forehead, dark red ink, strong manga anger mark.', 385, 128, 55, 34),
                         ('Add a small pale-red anger mark on the left forehead, single curved vein lines.', 335, 125, 36, 28),
                         ('Add a large thick throbbing vein bulging across the forehead temple, dark red.', 440, 140, 45, 38)],
 'anger_vein_cheek': [('Add a small anger vein cross mark on the left cheek in dark red ink.', 335, 300, 34, 30),
                      ('Add a bulging neck-and-jaw vein, dark red thin lines along the jaw on the left.', 340, 395, 45, 35),
                      ('Add two small anger cross marks, one on each cheek, dark red ink.', 393, 300, 100, 32)],
 'forehead_wrinkle': [('Add one deep long horizontal wrinkle line across the forehead, brown ink.', 385, 140, 80, 30),
                      ('Add four fine parallel horizontal wrinkle lines across the forehead, grey ink, old age.', 385, 140, 80, 46),
                      ('Add three wavy wrinkle lines with a slight arch across the forehead, light brown ink.', 385, 138, 78, 42)],
 'nasolabial': [('Add deep smile lines on both sides of the nose curving down to the mouth corners, brown ink, elderly.', 393, 335, 70, 55),
                ('Add a short faint curve beside the left nostril only, very light.', 352, 322, 32, 40),
                ('Add long deep curved lines on both cheeks around the mouth, grey-brown ink.', 393, 340, 80, 60)],
 'eye_bag': [('Add pronounced dark grey-purple eye bags under both eyes, tired look.', 393, 264, 90, 26),
             ('Add a thin faint fold line only under the left eye, no shadow.', 343, 266, 42, 22),
             ('Add puffy soft eye bag shadows with two fold lines under each eye, brown-grey ink.', 393, 266, 92, 28)],
 'cheek_blush': [('Add a pink blush covering both cheeks softly, large and faded.', 393, 290, 105, 38),
                 ('Add two small round rosy blush circles on both cheeks, sharper edge, pink.', 393, 290, 100, 32),
                 ('Add a deep red flushed cheeks wash on both sides, embarrassed.', 393, 290, 105, 40)],
 'brow_furrow': [('Add three vertical frown lines between the eyebrows, brown ink.', 385, 212, 28, 42),
                 ('Add a pair of short diagonal frown creases between the eyebrows, thin grey ink.', 385, 214, 26, 38),
                 ('Add a deep V-shaped frown crease between the eyebrows with two short lines, brown-red ink.', 385, 214, 28, 42)],
 'mustache': [('Add a thin pencil mustache above the mouth, black ink, two thin curved lines on the upper lip area under the nose.', 393, 340, 55, 24),
              ('Add a thick walrus mustache covering the upper lip area under the nose, black ink strokes of hair.', 393, 342, 65, 28),
              ('Add a handlebar mustache with curled ends above the mouth, black ink.', 393, 342, 70, 30),
              ('Add a light grey stubble of short hairs on the upper lip area under the nose.', 393, 340, 55, 24),
              ('Add a small neat toothbrush mustache under the nose, black ink.', 393, 338, 38, 22)],
 'beard': [('Add a small goatee, a short pointed black beard on the chin only, ink strokes of hair.', 393, 398, 40, 38),
           ('Add a full thick beard covering the jaw and chin, black ink hair strokes.', 393, 395, 82, 55),
           ('Add a long wispy beard hanging from the chin, thin black and grey hair strokes, a sage elder.', 393, 400, 55, 60),
           ('Add dark stubble shadow of short hairs along the jaw and chin.', 393, 395, 82, 50),
           ('Add a thin chin strip of hair with a small tuft under the lower lip, black ink.', 393, 395, 35, 42)],
}
for k, v in EXTRA.items(): K[k] = K.get(k, []) + v


# ---- vẽ lại / thêm (đợt 2): các mẫu thiếu hoặc sai ở đợt 1 + nhiều má hồng; shape 'cheeks' = hai elip cách trục giữa dx (tránh vẽ mũi) ----
NOFEAT = ' Draw ONLY this mark: do not draw a nose, mouth, eyes or any outline.'
REDO = {
 'scar': [('Add a thin pale healed scar line crossing the right eyebrow area down to the cheekbone.' + NOFEAT, 440, 238, 32, 60),
          ('Add a thick raised pale scar crossing diagonally over the left side of the forehead.' + NOFEAT, 340, 130, 45, 45),
          ('Add two crossed thin scars forming an X on the right cheek, pale red.' + NOFEAT, 455, 295, 40, 40)],
 'freckles': [('Add dense tiny brown freckle specks on both cheeks.' + NOFEAT, 393, 292, 45, 26, ('cheeks', 78)),
              ('Add sparse large light-brown freckle spots on both cheeks.' + NOFEAT, 393, 290, 45, 26, ('cheeks', 78)),
              ('Add faint pale freckles on both cheeks just under the eyes.' + NOFEAT, 393, 275, 45, 22, ('cheeks', 70))],
 'mole': [('Add a tiny dark mole dot above the lip on the right side.' + NOFEAT, 428, 348, 20, 18),
          ('Add a small dark mole on the forehead centre.' + NOFEAT, 385, 160, 20, 20),
          ('Add two tiny dark moles close together on the left cheek.' + NOFEAT, 340, 302, 24, 22)],
 'sweat': [('Add two sweat drops sliding down the right cheek, pale blue-grey with highlights.' + NOFEAT, 470, 285, 28, 40),
           ('Add one large sweat drop at the left temple, pale blue-grey with a highlight.' + NOFEAT, 308, 175, 26, 38),
           ('Add one sweat drop on the middle of the forehead, pale blue-grey with a highlight.' + NOFEAT, 385, 125, 24, 34)],
 'anger_vein_forehead': [('Add a bright red cross-shaped anger mark made of four curved lines on the right forehead.' + NOFEAT, 450, 128, 40, 32),
                         ('Add two thin overlapping red anger veins on the left forehead.' + NOFEAT, 330, 130, 40, 32),
                         ('Add pulsing red vein lines radiating on the centre of the forehead.' + NOFEAT, 385, 122, 50, 35)],
 'nasolabial': [('Add a faint curved smile line from beside the left nostril, thin brown line.' + NOFEAT, 350, 335, 28, 48),
                ('Add a faint curved smile line from beside the right nostril, thin brown line.' + NOFEAT, 438, 335, 28, 48),
                ('Add faint curved smile lines on both cheeks, thin brown lines.' + NOFEAT, 393, 338, 30, 48, ('cheeks', 46))],
 'eye_bag': [('Add soft grey-purple shadow under the left eye, nothing else.' + NOFEAT, 343, 268, 40, 20),
             ('Add soft grey-purple shadow under the right eye, nothing else.' + NOFEAT, 445, 268, 40, 20),
             ('Add soft grey shadows under both eyes as tired eye bags, nothing else.' + NOFEAT, 393, 268, 38, 20, ('cheeks', 52))],
 'brow_furrow': [('Add two short thin vertical frown lines between the eyebrows, grey-brown ink.' + NOFEAT, 385, 214, 24, 40),
                 ('Add a single faint vertical frown line between the eyebrows.' + NOFEAT, 385, 214, 18, 38),
                 ('Add two diagonal frown creases between the eyebrows forming a narrow V.' + NOFEAT, 385, 214, 24, 40)],
 'beard': [('Add a thin short chin beard of black hair strokes on the chin.' + NOFEAT, 393, 392, 38, 22),
           ('Add sparse long wispy black hairs hanging from the chin.' + NOFEAT, 393, 392, 30, 26),
           ('Add a small soul patch of black hair below where the lower lip would be.' + NOFEAT, 393, 378, 22, 16)],
 'cheek_blush': [('Add soft peach-coloured blush on both cheeks, big and gentle watercolor wash.' + NOFEAT, 393, 292, 48, 36, ('cheeks', 70)),
                 ('Add round rose-red blush on both cheeks, soft edge.' + NOFEAT, 393, 292, 44, 34, ('cheeks', 70)),
                 ('Add apricot orange blush on both cheeks, warm, healthy glow.' + NOFEAT, 393, 292, 48, 36, ('cheeks', 70)),
                 ('Add pink blush on the high cheekbones as a diagonal soft streak on both sides.' + NOFEAT, 393, 275, 52, 24, ('cheeks', 72)),
                 ('Add a wide pale pink blush across both cheeks and the bridge of the nose, but no nose lines.' + NOFEAT, 393, 282, 108, 22),
                 ('Add uneven red blotchy flush on both cheeks, embarrassed.' + NOFEAT, 393, 292, 46, 36, ('cheeks', 70)),
                 ('Add very light lavender-pink blush on both cheeks, delicate.' + NOFEAT, 393, 292, 46, 34, ('cheeks', 70)),
                 ('Add small coral-pink round blush dots on both cheeks, cute.' + NOFEAT, 393, 296, 30, 24, ('cheeks', 72)),
                 ('Add deep rosy flushed cheeks with a soft gradient, drunk look.' + NOFEAT, 393, 290, 52, 38, ('cheeks', 70))],
}
for k, v in REDO.items(): K[k] = K.get(k, []) + v

def mask_of(cx, cy, rx, ry, shape=None):
    m = Image.new('L', BASE.size, 0); dr = ImageDraw.Draw(m)
    if shape and shape[0] == 'cheeks':
        for sg in (-1, 1): dr.ellipse([cx + sg * shape[1] - rx, cy - ry, cx + sg * shape[1] + rx, cy + ry], fill=255)
    else: dr.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
    return m
def extract(orig, res, mk, soft):
    a = np.asarray(orig).astype(float); b = np.asarray(res).astype(float); d = np.abs(a - b).max(2); d = ndi.gaussian_filter(d, 0.8) * (mk > 0)
    inside = d[mk > 0]; hi = np.percentile(inside, 98) if inside.size else 1; lo = max(6.0, 0.12 * hi)
    al = np.clip((d - lo) / max(hi * 0.6 - lo, 1), 0, 1) * soft
    al = ndi.gaussian_filter(al, 0.6)
    ys, xs = np.where(al > 0.04)
    if len(xs) == 0: return None
    lay = np.dstack([b, al * 255]).astype(np.uint8); return Image.fromarray(lay[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 'RGBA'), (xs.min(), ys.min())
if __name__ == '__main__':
    kinds = [k for k in K if len(sys.argv) < 2 or k in sys.argv[1:]]
    for k in kinds:
        for i, (desc, cx, cy, rx, ry, *opt) in enumerate(K[k], 1):
            f = f'{OUT}/{k}_{i}_res.png'
            m = mask_of(cx, cy, rx, ry, opt[0] if opt else None); soft = np.asarray(m.filter(__import__('PIL.ImageFilter', fromlist=['x']).GaussianBlur(4))).astype(float) / 255
            if not os.path.exists(f):
                res = inpaint(BASE, m, desc + ' ' + STY, seed=300 + i * 7 + len(k), refmode=True).convert('RGB').resize(BASE.size)
                comp = (np.asarray(res) * soft[..., None] + np.asarray(BASE) * (1 - soft[..., None])).astype(np.uint8); Image.fromarray(comp).save(f); print('OK', f, flush=True)
            res = Image.open(f); ex = extract(BASE, res, np.asarray(m), soft)
            if ex is None: print('khong tach duoc', k, i); continue
            ex[0].save(f'{OUT}/{k}_{i}_layer.png'); open(f'{OUT}/{k}_{i}_pos.txt', 'w').write(f'{ex[1][0]} {ex[1][1]}')
    print('done')
