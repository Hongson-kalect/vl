import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import gen
from PIL import Image, ImageDraw
out = os.path.join(os.path.dirname(__file__), 'faces', 'cand'); os.makedirs(out, exist_ok=True)
S = ', ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, plain pale paper background, no text, no calligraphy, no seal'
SHAPES = {
 'xoan': 'classic oval egg-shaped face with a softly tapered chin',
 'tron': 'round soft full face with chubby cheeks and a short rounded chin',
 'nhon': 'heart-shaped face with a wide forehead and a pointed narrow chin',
 'vuong': 'square strong face with a defined angular jaw',
 'dai': 'long narrow face with a high forehead and long chin',
 'kim': 'diamond-shaped face with high prominent cheekbones and a narrow forehead and chin',
}
ims = []
for k, d in SHAPES.items():
    for s in (1, 2):
        p = f'front view portrait of a young chinese woman about 17 years old with a {d}, completely bald head with no hair, neutral calm expression, looking straight at viewer, symmetrical, bare shoulders, plain white cloth wrapped around chest, waist up' + S
        im = gen(p, 768, 1024, s * 7 + len(ims)); im.save(f'{out}/{k}_{s}.png'); ims.append((k, s, im))
sh = Image.new('RGB', (256 * 6, 341 * 2)); dr = ImageDraw.Draw(sh)
for i, (k, s, im) in enumerate(ims):
    sh.paste(im.resize((256, 341)), ((i // 2) * 256, (i % 2) * 341)); dr.text(((i // 2) * 256 + 4, (i % 2) * 341 + 4), f'{k}_{s}', fill=(200, 0, 0))
sh.save(f'{out}/sheet.jpg', quality=88)
