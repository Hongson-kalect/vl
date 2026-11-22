"""Tóc SAU style C (thủy mặc kiếm hiệp, nhìn từ TRƯỚC người, khối đặc phía sau đầu) + vài kiểu búi cho tóc TRƯỚC; mỗi kiểu 2 ảnh -> hair_lib/back_c/<kiểu>_<n>.png + sheet_*.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/back_c'; os.makedirs(OUT, exist_ok=True)
NO = ('no face, no head, no face outline, no ears, no eyebrows, no eyes, no neck, no body, no skin, no clothes, no text, no calligraphy, no seal, no ink splatters')
BACK = ('a single solid back hair layer for a 2D character seen from the FRONT of the person (the hair visible behind the head and shoulders, NOT seen from behind), one big filled symmetrical mass of black hair '
        'with a smooth rounded dome top, NO parting line, NO hair whorl or swirl at the crown, {S}, floating on blank paper, detached hair, ' + NO + ', front view')
FRONT = ('a single floating hairstyle piece on blank paper: hair covering the top of the head seen from the front, with {S}, no long hair hanging down, empty paper below the hairline, absolutely no ears, absolutely no eyebrows, ' + NO + ', detached hair, symmetrical, front view')
STYLE = ('\n\nstyle: traditional Chinese shuimo ink wash painting of a wuxia swordsman novel illustration, 2D hand-painted on aged rice paper, '
         'confident fine black ink brush lines drawing individual hair strands with glossy highlights, soft grey ink wash shading, dry-brush streaks, warm off-white paper, muted tones, '
         'not 3D, not digital, not anime, not flat, perfectly clean plain background, absolutely no ink splatters, no ink blots, no stains, nothing on the paper except the hair')
S = {
 'thang_dai': ('b', 'very long straight hair falling to the waist with tapered pointed ends'),
 'thang_vai': ('b', 'shoulder-length straight hair with a blunt even cut across the bottom'),
 'uon_nhe': ('b', 'long hair with gentle soft S-shaped waves flowing down past the shoulders'),
 'xoan': ('b', 'long voluminous curly hair with bouncy spiral curls at the ends'),
 'song_bong': ('b', 'big fluffy wavy hair flaring out wide on both sides, full volume'),
 'tang': ('b', 'long layered hair with feathered stepped layers and wispy ends'),
 'bay': ('b', 'long hair flowing and drifting outward at the ends as if in a light breeze, wispy strands'),
 'xoe_ngan': ('b', 'short messy hair just below the chin, flared outward at the ends'),
 'duoi_ngua_cao': ('b', 'a high ponytail: a smooth dome of hair with the long ponytail tail rising from the crown and swaying down behind to one side, tie hidden'),
 'duoi_ngua_thap': ('b', 'a low ponytail tied at the nape: smooth hair swept back, the tail hanging down the back with a cord around it'),
 'bim_mot': ('b', 'one thick braid hanging forward over one shoulder, the rest of the hair smoothed back, ribbon at the tip'),
 'hai_bim': ('b', 'two thick braids hanging down on both sides in front of the shoulders, ribbons at the tips'),
 'buoc_thap': ('b', 'hair loosely tied low at the back with a cloth band, the lower half falling free to the waist'),
 'nua_buoc': ('b', 'half-up half-down style: the top hair gathered, the lower hair falling long and straight'),
 'bui_cao': ('f', 'a high topknot bun on the crown with a wooden hairpin, a few loose strands at the temples'),
 'bui_lech': ('f', 'a bun tied to one side of the crown, a few loose strands at the temples'),
 'hai_bui': ('f', 'two small buns, one on each side of the top of the head, a few loose strands at the temples'),
}
if __name__ == '__main__':
    names = [k for k in S if len(sys.argv) < 2 or k in sys.argv[1:]]
    for k in names:
        t, d = S[k]
        for i in (1, 2):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f): gen((BACK if t == 'b' else FRONT).replace('{S}', d) + STYLE, 768, 768, 2300 + i * 11 + len(k)).save(f); print('OK', f, flush=True)
    items = [(k, i) for k in S for i in (1, 2) if os.path.exists(f'{OUT}/{k}_{i}.png')]; w = 256
    for s in range(0, len(items), 12):
        sh = Image.new('RGB', (6 * w, 2 * w), 'white')
        for n, (k, i) in enumerate(items[s:s + 12]):
            x, y = (n % 6) * w, (n // 6) * w; sh.paste(Image.open(f'{OUT}/{k}_{i}.png').resize((w, w)), (x, y)); ImageDraw.Draw(sh).text((x + 4, y + 4), f'{k} {i}', fill=(255, 0, 0))
        sh.save(f'{OUT}/sheet_{s // 12 + 1}.jpg', quality=88)
    print('done')
