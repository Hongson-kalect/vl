import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from comfy import gen
from PIL import Image, ImageDraw
D = os.path.dirname(__file__); out = os.path.join(D, 'faces', 'cand6'); os.makedirs(out, exist_ok=True)
S = ', ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, plain pale paper background, no text, no calligraphy, no seal'
SHAPES = {
 'xoan': 'a perfect oval egg-shaped face with a softly tapered chin',
 'tron': 'a very round, wide, full moon face with chubby cheeks and a short rounded chin',
 'nhon': 'a heart-shaped face with a wide forehead and a sharply pointed narrow V-shaped chin',
 'vuong': 'a square face with a wide strong angular jaw and a flat broad chin',
 'dai': 'a very long narrow face with a high tall forehead and a long chin',
 'kim': 'a diamond-shaped face with very high prominent cheekbones, narrow forehead and narrow pointed chin',
}
TPL = 'front view portrait of a young chinese woman about 17 years old with {d}, completely bald smooth head with no hair, neutral calm expression, looking straight at viewer, symmetrical, bare shoulders and collarbone, plain white cloth wrapped around chest, waist up' + S
json.dump({'model': 'flux-2-klein-4b-fp8, 4 steps, euler, 768x1024, cùng seed cho mọi dáng', 'template': TPL, 'shapes': SHAPES}, open(f'{out}/prompts.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
SEEDS = (101, 202)
ims = []
for k, d in SHAPES.items():
    for s in SEEDS:
        im = gen(TPL.format(d=d), 768, 1024, s); im.save(f'{out}/{k}_{s}.png'); ims.append((k, s, im))
sh = Image.new('RGB', (256 * 6, 341 * 2)); dr = ImageDraw.Draw(sh)
for i, (k, s, im) in enumerate(ims):
    sh.paste(im.resize((256, 341)), ((i // 2) * 256, (i % 2) * 341)); dr.text(((i // 2) * 256 + 4, (i % 2) * 341 + 4), f'{k}_{s}', fill=(200, 0, 0))
sh.save(f'{out}/sheet.jpg', quality=88)
