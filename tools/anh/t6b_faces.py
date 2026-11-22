import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import edit
from PIL import Image, ImageDraw
D = os.path.dirname(__file__); out = os.path.join(D, 'faces', 'cand2'); os.makedirs(out, exist_ok=True)
anchor = Image.open(os.path.join(D, 'out4', 'a_2.png')).convert('RGB')
KEEP = 'Keep EXACTLY the same art style, same bold black ink line weight, same grey ink wash shading, same paper, same bald head, same neck, shoulders, pose and white chest wrap, same framing. Only change the face: make it a different young woman about 17 years old with '
SHAPES = {
 'xoan': 'a classic oval egg-shaped face with a softly tapered chin',
 'tron': 'a round soft full face with chubby cheeks and a short rounded chin',
 'nhon': 'a heart-shaped face with a wide forehead and a pointed narrow chin',
 'vuong': 'a square strong face with a defined angular jaw',
 'dai': 'a long narrow face with a high forehead and a long chin',
 'kim': 'a diamond-shaped face with high prominent cheekbones, narrow forehead and narrow chin',
}
ims = []
for k, d in SHAPES.items():
    for s in (1, 2):
        im = edit(anchor, KEEP + d + ', and different eyes, nose and mouth from the original', s * 5 + len(ims)); im.save(f'{out}/{k}_{s}.png'); ims.append((k, s, im))
sh = Image.new('RGB', (256 * 6, 341 * 2)); dr = ImageDraw.Draw(sh)
for i, (k, s, im) in enumerate(ims):
    sh.paste(im.resize((256, 341)), ((i // 2) * 256, (i % 2) * 341)); dr.text(((i // 2) * 256 + 4, (i % 2) * 341 + 4), f'{k}_{s}', fill=(200, 0, 0))
sh.save(f'{out}/sheet.jpg', quality=88)
