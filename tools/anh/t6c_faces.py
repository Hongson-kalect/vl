import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from comfy import inpaint
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
D = os.path.dirname(__file__); out = os.path.join(D, 'faces', 'cand3'); os.makedirs(out, exist_ok=True)
base = Image.open(os.path.join(D, 'out4', 'a_2.png')).convert('RGB'); W, H = base.size
m = np.zeros((H, W), np.uint8); m[20:455, 200:575] = 255      # toàn bộ đầu, tai, cằm; giữ cổ trở xuống
m = ndi.gaussian_filter(ndi.binary_erosion(m > 0, iterations=4).astype(float), 6) * 255
mask = Image.fromarray(m.astype(np.uint8)); a = (m / 255)[..., None]
P0 = 'Front view portrait head of a bald young chinese woman about 17 years old, completely bald smooth scalp with no hair, black eyes, neutral calm expression, bold black ink brush outlines, grey ink wash shading, ink wash painting on pale paper. Her face is '
SHAPES = {
 'xoan': 'a classic oval egg-shaped face with a softly tapered chin',
 'tron': 'a round soft full face with chubby cheeks and a short rounded chin, small features',
 'nhon': 'a heart-shaped face with a wide forehead and a very pointed narrow V-shaped chin',
 'vuong': 'a square strong face with a wide defined angular jaw and flat chin',
 'dai': 'a long narrow horse-like face with a very high forehead and a long chin',
 'kim': 'a diamond-shaped face with very high prominent wide cheekbones, narrow forehead and narrow pointed chin',
}
ims = []
for k, d in SHAPES.items():
    for s in (1, 2):
        r = inpaint(base, mask, P0 + d, s * 3 + len(ims), refmode=False)
        comp = (np.asarray(r).astype(float) * a + np.asarray(base).astype(float) * (1 - a)).astype(np.uint8)
        im = Image.fromarray(comp); im.save(f'{out}/{k}_{s}.png'); ims.append((k, s, im))
sh = Image.new('RGB', (256 * 6, 341 * 2)); dr = ImageDraw.Draw(sh)
for i, (k, s, im) in enumerate(ims):
    sh.paste(im.resize((256, 341)), ((i // 2) * 256, (i % 2) * 341)); dr.text(((i // 2) * 256 + 4, (i % 2) * 341 + 4), f'{k}_{s}', fill=(200, 0, 0))
sh.save(f'{out}/sheet.jpg', quality=88)
