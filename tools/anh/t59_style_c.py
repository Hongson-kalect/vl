"""Thử style thủy mặc 2D kiếm hiệp Trung Quốc (như ảnh mẫu người dùng gửi 2026-11-18). Ra hair_lib/style_c/<tên>.png + sheet.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/style_c2'; os.makedirs(OUT, exist_ok=True)
NOFACE = 'no face, no head, no ears, no eyebrows, no eyes, no neck, no body, no skin, no clothes, no ear shapes, no earlobes, no text, no calligraphy, no seal, no sword'
STYLE = ('\n\nstyle: traditional Chinese shuimo ink wash painting of a wuxia swordsman novel illustration, 2D hand-painted on aged rice paper, '
         'confident fine black ink brush lines drawing individual hair strands with glossy highlights, soft grey ink wash shading, dry-brush streaks, '
         'warm off-white paper, muted tones, not 3D, not digital, not anime, not flat, perfectly clean plain background, absolutely no ink splatters, no ink blots, no ink drops, no smudges, no stains, nothing on the paper except the hair')
T = {
 'front': 'a single floating hairstyle piece on blank paper: the FRONT hair only, black hair covering the top of the head, with {S}, short hair around the face only, nothing hanging long, empty paper below, absolutely no ears, absolutely no eyebrows, no eyelashes, no face outline, no chin line, hair strands only, ' + NOFACE + ', detached hair, symmetrical, front view',
 'back': 'a single solid back hair layer for a 2D character seen from the FRONT of the person (the hair visible behind the head and shoulders, NOT seen from behind), one big filled symmetrical mass of black hair with a smooth rounded dome top and NO parting line, NO hair whorl at the crown, {S}, floating on blank paper, ' + NOFACE + ', detached hair, front view',
}
S = {
 'front_hotran': ('front', 'NO bangs, the forehead completely bare, a centre parting, hair swept smoothly over the temples'),
 'front_chia73': ('front', 'a side parting, hair swept across the forehead in one smooth curve, short side locks to the jaw'),
 'front_rem': ('front', 'curtain bangs parted in the centre curving outward, short side locks to the jaw'),
 'front_mai_xeo': ('front', 'long slanted diagonal bangs sweeping across one eyebrow, short side locks'),
 'back_duoingua': ('back', 'a high ponytail seen from the front: a smooth dome of hair on top with the ponytail rising up behind it and the long tail flowing out to one side, tie hidden behind'),
 'back_thang_dai': ('back', 'very long straight hair falling to the waist with tapered ends'),
 'back_bui_cao': ('back', 'a smooth dome of hair with a high topknot bun and a hairpin on top, a few loose strands falling at both sides'),
 'back_bim': ('back', 'a smooth dome of hair on top with one thick braid hanging forward on one side, ribbon at the end'),
}
if __name__ == '__main__':
    names = list(S)
    for k in names:
        for i in (1, 2):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f):
                t, d = S[k]; gen((T[t].replace('{S}', d) + STYLE), 768, 768, 1700 + i).save(f); print('OK', f, flush=True)
    w = 300; sh = Image.new('RGB', (4 * w, 4 * w), 'white')
    for n, (k, i) in enumerate([(k, i) for k in names for i in (1, 2)]):
        x, y = (n % 4) * w, (n // 4) * w
        sh.paste(Image.open(f'{OUT}/{k}_{i}.png').resize((w, w)), (x, y)); ImageDraw.Draw(sh).text((x + 4, y + 4), f'{k} {i}', fill=(255, 0, 0))
    sh.save(OUT + '/sheet.jpg', quality=88); print('bang')
