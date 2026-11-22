"""Thử đổi style tóc sang võ hiệp: nét cọ đậm + vệt khô + phai xám (không phẳng, không hiện đại). Ra hair_lib/style_test/<biến thể>_<kiểu>_<n>.png + sheet.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/style_test'; os.makedirs(OUT, exist_ok=True)
NOFACE = 'no face, no head, no face outline, no ears, no eyebrows, no eyelashes, no eyes, no neck, no body, no skin'
V = {
 'A': ('floating traditional wuxia hairstyle piece, the front hair only: black hair covering the top of the head, with {S}, only short hair around the face, no long hair hanging down, blank empty paper below the bangs, '
       + NOFACE + ', detached hair floating on blank paper, symmetrical, front view'
       '\n\nstyle: traditional Chinese ink painting mixed with thick oil painting, hand-painted, thick bold black brush strokes with visible bristle texture and dry-brush streaks, '
       'translucent grey ink wash fading at the tips, painterly and textured, not flat, not digital, not anime, not modern, aged rice paper texture, no text, no calligraphy, no seal'),
 'B': ('floating traditional wuxia hairstyle piece, the front hair only, made of many individual long brush-stroke strands of hair, black hair covering the top of the head, with {S}, '
       'only short hair around the face, no long hair hanging down, blank empty paper below the bangs, ' + NOFACE + ', detached hair floating on blank paper, symmetrical, front view'
       '\n\nstyle: bold black ink brush strokes, dry brush, many visible hair strands drawn with single sweeping brush strokes, grey ink wash shading between the strands, some strands faded to light grey, '
       'muted colors, paper texture, ancient Chinese ink painting, no text, no calligraphy, no seal'),
}
FS = {
 'hotran': 'NO bangs at all, the forehead completely bare, a centre parting, the hair swept smoothly over the temples and tucked back at the sides',
 'chia73': 'a side parting, the hair swept to one side across the forehead in one smooth curve, short side locks ending at the jaw',
 'mai_bong': 'voluminous puffy rounded bangs lifting up at the forehead, short side locks',
 'rem': 'curtain bangs parted in the centre curving outward to both sides, short side locks ending at the jaw',
}
if __name__ == '__main__':
    names = []
    for v, t in V.items():
        for k, d in FS.items():
            for i in (1, 2):
                f = f'{OUT}/{v}_{k}_{i}.png'
                if not os.path.exists(f): gen(t.replace('{S}', d), 768, 768, 1500 + i).save(f); print('OK', f, flush=True)
    w = 300; cols = len(FS) * 2; sh = Image.new('RGB', (cols * w, len(V) * w), 'white')
    for r, v in enumerate(V):
        c = 0
        for k in FS:
            for i in (1, 2):
                sh.paste(Image.open(f'{OUT}/{v}_{k}_{i}.png').resize((w, w)), (c * w, r * w)); ImageDraw.Draw(sh).text((c * w + 4, r * w + 4), f'{v} {k} {i}', fill=(255, 0, 0)); c += 1
    sh.save(OUT + '/sheet.jpg', quality=88); print('bảng')
