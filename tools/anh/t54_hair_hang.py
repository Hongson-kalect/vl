"""Loạt tóc sau thả xuống (khối đặc, không mặt) nhiều style, mỗi style 3 ảnh -> hair_lib/hang/<style>_<n>.png + sheet_1/2.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/hang'; os.makedirs(OUT, exist_ok=True)
HEAD = 'a single solid back hair layer for a 2D character, one big filled symmetrical mass of black hair with a rounded dome top, {S}, flat design piece, no hole, no face, no head, no ears, no body, floating on blank pale paper, front view'
STYLE = '\n\nstyle: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, no text, no calligraphy, no seal'
ST = {
 'thang_dai': 'very long straight hair falling to the waist with tapered pointed ends',
 'thang_vai': 'shoulder-length straight hair with a blunt even cut across the bottom',
 'uon_nhe': 'long hair with gentle soft S-shaped waves flowing down',
 'xoan': 'long voluminous curly hair with bouncy spiral curls at the ends',
 'song_bong': 'big fluffy wavy hair flaring out wide on both sides, full volume',
 'tang': 'long layered hair with feathered stepped layers and uneven wispy ends',
 'tho_mong': 'thin fine silky hair falling smoothly with glossy light grey streaks and thin tapered tips',
 'xoe_ngan': 'short messy hair just below the chin, flared outward at the ends',
 'bay': 'long hair flowing and drifting outward at the ends as if in a light breeze, wispy strands',
 'day_cat_ngang': 'thick heavy straight hair falling past the shoulders, cut straight across the bottom, very dense',
 'nhon_v': 'long straight hair with the ends cut into a V shape pointing down at the center',
 'cong_cuoi': 'long straight hair whose ends curl gently inward at the shoulders',
}
if __name__ == '__main__':
    for k, d in ST.items():
        for i in (1, 2, 3):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f): gen(HEAD.replace('{S}', d) + STYLE, 768, 768, 1000 + i).save(f); print('OK', f, flush=True)
    names = list(ST); w = 330
    for part in range(0, len(names), 6):
        sub = names[part:part + 6]; sh = Image.new('RGB', (3 * w, len(sub) * w), 'white')
        for r, k in enumerate(sub):
            for c in (1, 2, 3): sh.paste(Image.open(f'{OUT}/{k}_{c}.png').resize((w, w)), ((c - 1) * w, r * w))
            ImageDraw.Draw(sh).text((6, r * w + 4), f'{k}: {ST[k][:58]}', fill=(255, 0, 0))
        sh.save(f'{OUT}/sheet_{part // 6 + 1}.jpg', quality=88); print('bảng', part // 6 + 1)
