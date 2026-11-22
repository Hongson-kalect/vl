import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
from comfy import inpaint
D = os.path.dirname(__file__); out = os.path.join(D, 'out7'); os.makedirs(out, exist_ok=True)
base = Image.open(os.path.join(D, 'out5', 'raw', 'base2.png')).convert('RGB'); W, H = base.size
m = np.zeros((H, W), np.uint8); m[196:402, 286:496] = 255
m = ndi.gaussian_filter(ndi.binary_erosion(m > 0, iterations=4).astype(float), 5) * 255
mask = Image.fromarray(m.astype(np.uint8))
KEEP = 'Front view face of a bald young woman, black eyes, bold black ink brush outlines, grey ink wash shading, ink wash painting on pale paper. Her face has: '
P = {
 '1_phuong': 'long narrow upturned phoenix eyes, thin arched eyebrows, high straight slender nose, thin lips with a faint smile',
 '2_tron': 'large round wide-open eyes, soft thick eyebrows, small button nose, full plump lips',
 '3_buon': 'sleepy drooping downturned eyes with heavy eyelids, flat straight eyebrows, broad wide nose, small tight mouth',
 '4_sac': 'sharp almond eyes with strong black eyeliner, thick angular eyebrows, prominent aquiline nose with a hooked bridge, wide lips pressed firmly',
}
res = [base]
for k, p in P.items():
    r = inpaint(base, mask, KEEP + p, 11, refmode=False)
    r.save(os.path.join(out, 'raw_' + k + '.png'))
    a = (np.asarray(mask).astype(float) / 255)[..., None]
    comp = (np.asarray(r.convert('RGB')).astype(float) * a + np.asarray(base).astype(float) * (1 - a)).astype(np.uint8)   # ngoài vùng mask giữ nguyên điểm ảnh
    Image.fromarray(comp).save(os.path.join(out, k + '.png')); res.append(Image.fromarray(comp)); print(k, flush=True)
s = Image.new('RGB', (5 * 340, 400))
for i, im in enumerate(res): s.paste(im.crop((220, 120, 560, 520)), (i * 340, 0))
s.save(os.path.join(out, 'sheet.jpg'), quality=90)
