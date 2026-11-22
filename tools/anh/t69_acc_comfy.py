"""Thử vẽ trang sức bằng ComfyUI (FLUX), style C. 6 món x 2 ảnh -> accessory_lib/comfy/<món>_<n>.png"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/accessory_lib/comfy'; os.makedirs(OUT, exist_ok=True)
T = ('a single {S} floating alone on blank paper, centered, front view, nothing else in the picture, no hair, no head, no face, no person, no hand, no text, no calligraphy, no seal, no ink splatters')
STYLE = ('\n\nstyle: traditional Chinese shuimo ink wash painting of a wuxia swordsman novel illustration, 2D hand-painted on aged rice paper, confident fine black ink brush outlines with soft muted watercolor colour washes, '
         'not 3D, not digital, not anime, perfectly clean plain cream paper background, absolutely no ink splatters, nothing on the paper except the object')
S = {
 'tram_ngoc': 'jade hairpin (wuxia hair stick) with a carved green jade end and two short dangling pearl strings',
 'bo_dieu': 'golden bu yao hair ornament with a phoenix head and a few swaying beaded tassels',
 'hoa_mau_don': 'a pink peony flower hair ornament with two green leaves',
 'no_ruy_bang': 'a red silk ribbon bow with two loops and two hanging tails',
 'hoa_tai_ngoc': 'a pair of pearl drop earrings, two earrings side by side, each a gold hook with a hanging pearl',
 'dai_vai': 'a plain indigo cloth hair band tied in a small knot with two short ends',
}
if __name__ == '__main__':
    for k, d in S.items():
        for i in (1, 2):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f): gen(T.replace('{S}', d) + STYLE, 768, 768, 4100 + i * 17 + len(k)).save(f); print('OK', f, flush=True)
