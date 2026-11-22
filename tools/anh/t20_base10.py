"""Sinh 10 mặt trống với face prompt khác nhau (768x1024, 4 bước, seed 2)."""
import os, json, sys
sys.path.insert(0, os.path.dirname(__file__))
from comfy import gen
OUT = os.path.join(os.path.dirname(__file__), 'base10'); os.makedirs(OUT, exist_ok=True)
HEAD = ("a wuxia young female swordswoman, completely bald head with no hair, realistic body proportions, small head, proportionate head-to-body ratio, slender neck, bare shoulders, broad shoulders, medium shot, upper body, front view, looking straight at viewer, symmetrical, wearing only a plain white cloth wrapped around chest\n\n"
        "style: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, plain pale paper background, no text, no calligraphy, no seal\n\n"
        "face: faceless, face flat color, no facial features, ")
FACES = {
 'f01_tron': 'round face shape, soft full cheeks, short rounded chin',
 'f02_vuong': 'square jawline, broad jaw, prominent cheekbones',
 'f03_tim': 'heart-shaped face, high cheekbones, pointed chin',
 'f04_dai': 'long narrow face, hollow cheeks, slender chin',
 'f05_xoan': 'oval face shape, smooth gentle cheeks, softly tapered chin',
 'f06_trai_xoan': 'egg-shaped face, wide forehead, narrow delicate chin',
 'f07_kim_cuong': 'diamond-shaped face, wide cheekbones, narrow forehead, pointed chin',
 'f08_day': 'plump chubby face, very full round cheeks, double soft chin',
 'f09_chu_nhat': 'rectangular face, high forehead, strong straight jaw, flat chin',
 'f10_gay': 'gaunt angular face, sharp cheekbones, sunken cheeks, firm narrow jaw',
}
meta = {}
for k, v in FACES.items():
    p = os.path.join(OUT, k + '.png')
    meta[k] = v
    if os.path.exists(p): continue
    gen(HEAD + v, 768, 1024, 2).save(p); print('ok', k, flush=True)
json.dump(meta, open(os.path.join(OUT, 'prompts.json'), 'w'), ensure_ascii=False, indent=1)
