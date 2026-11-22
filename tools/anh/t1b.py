import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import gen
from PIL import Image
out = os.path.join(os.path.dirname(__file__), 'out2'); os.makedirs(out, exist_ok=True)
ST = ', ink wash painting style, chinese ink painting, brush strokes, ink bleeding, watercolor wash, muted colors, paper texture, plain pale paper background, no text, no calligraphy, no seal'
P = {'a': 'front view upper body portrait of a young chinese woman about 18 years old, completely bald smooth head with no hair, neutral calm expression, bare shoulders and collarbone, wearing only a simple plain white undergarment, waist up, symmetrical, looking straight at viewer' + ST,
     'b': 'front view upper body portrait of a young chinese woman about 18 years old, completely bald head, no hair at all, serious calm expression, plain white cloth wrapped around chest, bare shoulders, symmetrical, ink wash painting' + ST}
ims = []
for k, p in P.items():
    for s in (1, 2, 3, 4):
        im = gen(p, 768, 1024, s); im.save(f'{out}/{k}_{s}.png'); ims.append(im)
sh = Image.new('RGB', (256 * 4, 341 * 2))
for i, im in enumerate(ims): sh.paste(im.resize((256, 341)), ((i % 4) * 256, (i // 4) * 341))
sh.save(f'{out}/sheet.jpg', quality=88)
