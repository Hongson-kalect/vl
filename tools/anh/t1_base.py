import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import gen
out = os.path.join(os.path.dirname(__file__), 'out'); os.makedirs(out, exist_ok=True)
STYLE = 'ink wash painting style, chinese ink painting, muted colors, clean line art, no text, no calligraphy, no seal'
P = {
 'A_bald': 'front view portrait of a young chinese woman, around 18 years old, completely bald smooth head with no hair, no eyebrows, neutral calm expression, bare shoulders, plain white undergarment, waist up, plain flat light grey background, ' + STYLE,
 'B_hair': 'front view portrait of a young chinese woman, around 18 years old, black hair tied in a simple bun, neutral calm expression, pale green hanfu robe, waist up, plain flat light grey background, ' + STYLE,
}
for k, p in P.items():
    for s in (1, 2, 3):
        gen(p, 768, 1024, s).save(os.path.join(out, f'{k}_{s}.png'))
print('ok')
