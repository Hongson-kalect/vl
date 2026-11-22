import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import gen
from PIL import Image
out = os.path.join(os.path.dirname(__file__), 'out4'); os.makedirs(out, exist_ok=True)
S = ', ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, plain pale paper background, no text, no calligraphy, no seal'
P = {'a': 'a wuxia young female swordswoman, completely bald head with no hair, bare shoulders, determined calm look, front view, looking straight at viewer, symmetrical, waist up portrait, wearing only a plain white cloth wrapped around chest' + S,
     'b': 'wuxia style portrait of a young woman with a shaved bald head, no hair, serious expression, front view facing the viewer, bare shoulders and neck, upper body, ink brush painting' + S}
ims = []
for k, p in P.items():
    for s in (1, 2, 3, 4):
        im = gen(p, 768, 1024, s); im.save(f'{out}/{k}_{s}.png'); ims.append(im)
sh = Image.new('RGB', (256 * 4, 341 * 2))
for i, im in enumerate(ims): sh.paste(im.resize((256, 341)), ((i % 4) * 256, (i // 4) * 341))
sh.save(f'{out}/sheet.jpg', quality=88)
