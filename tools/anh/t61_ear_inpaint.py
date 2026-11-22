"""Bỏ tai bằng inpaint FLUX (tự nhiên hơn tô phẳng t60): mặt nạ = ô tai (t60) nở ra, vẽ lại thành sợi tóc, chỉ dán lại trong mặt nạ.
Dùng: python t61_ear_inpaint.py in.png out.png"""
import sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from scipy import ndimage as ndi
from comfy import inpaint
import t60_ear_filter as t60
P = ('traditional Chinese ink painting of glossy black hair: long smooth continuous strands of black hair with thin bright highlight lines and dry brush streaks, '
     'the hair flows downward and completely covers this area, solid black hair only, no ear, no skin, no face, no paper showing through')
def fix(im, seed=3):
    im = im.convert('RGB'); mk = os.path.join(os.environ.get('TEMP', '.'), 'ear_mask.png')
    t60.remove_ears(im, dbg=mk)
    m = np.array(Image.open(mk)) > 0
    if not m.any(): return im
    m = ndi.binary_dilation(m, iterations=6)
    mi = Image.fromarray((m * 255).astype('uint8'))
    res = inpaint(im, mi, P, seed=seed, refmode=False).convert('RGB').resize(im.size)
    soft = ndi.gaussian_filter(m.astype(float), 2.0)[..., None]
    return Image.fromarray((np.array(res) * soft + np.array(im) * (1 - soft)).astype('uint8'))
if __name__ == '__main__':
    fix(Image.open(sys.argv[1])).save(sys.argv[2]); print('ok')
