"""Tóc TRƯỚC (phủ đỉnh đầu + mái + tóc mai ngắn, KHÔNG tóc dài thả xuống), cùng style ảnh với tóc thả (khối đặc nét mực) -> hair_lib/front_solid/<kiểu>_<n>.png + sheet_*.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/' + (sys.argv[1] if len(sys.argv) > 1 and sys.argv[1].startswith('front_solid') else 'front_solid'); os.makedirs(OUT, exist_ok=True)
HEAD = ('a single solid front hair layer for a 2D female character, a feminine hairstyle for a woman: only the black hair that covers the whole top of the head from the crown, with {S}, '
        'only short hair around the face, absolutely no long hair hanging down, the picture contains only black hair and nothing else, below the bangs there is just blank empty paper, '
        'no face outline, no chin line, no jaw line, no face, no head outline, no ears, no eyebrows, no eyelashes, no eyes, no neck, no body, no skin, '
        'flat design piece floating on blank pale paper, symmetrical, front view')
STYLE = '\n\nstyle: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, no text, no calligraphy, no seal'
ST_A = {
 'hotran': 'a neat centre parting, the forehead open, the hair swept smoothly to both sides over the temples, short side locks ending at the cheekbones',
 'bang_ngang': 'straight blunt bangs cut evenly across the forehead, short side locks ending at the jaw',
}
ST_B = {
 'hotran': 'NO bangs at all, the forehead is completely bare and open, a centre parting, the hair swept smoothly over the temples and tucked back at the sides, no hair on the forehead',
 'vuot_sau': 'hair combed straight back from a clean curved hairline, the forehead completely bare, absolutely no bangs, sleek and tight, tiny neat sideburns',
 'chia73': 'a side parting, the hair swept to one side across the forehead in one smooth curve leaving part of the forehead visible, short side locks ending at the jaw',
 'mai_bay': 'long wispy see-through bangs reaching down to the cheekbones, the middle of the forehead open, framing both sides of the face',
 'mai_bong': 'voluminous puffy rounded bangs lifting up at the forehead like a soft cloud of hair, short side locks',
 'xoan_nhe': 'soft wavy curls framing the forehead and temples, short side locks curling gently outward at the jaw',
 'buoc_cao': 'hair gathered tightly upward off the face, a smooth clean hairline, the forehead bare, neat sideburns at the temples, nothing hanging down, no bangs',
 'mai_xeo_dai': 'long diagonal bangs sweeping from the crown across the forehead down to one cheek, the other side tucked back',
 'xoe_ngan': 'short layered feathered hair tousled around the face with light choppy bangs, short flared side locks',
}
ST = ST_B if OUT.endswith('front_solid2') else ST_A
if __name__ == '__main__':
    for k, d in ST.items():
        for i in (1, 2, 3):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f): gen(HEAD.replace('{S}', d) + STYLE, 768, 768, (1300 if OUT.endswith('front_solid2') else 1100) + i).save(f); print('OK', f, flush=True)
    names = list(ST); w = 330
    for part in range(0, len(names), 5):
        sub = names[part:part + 5]; sh = Image.new('RGB', (3 * w, len(sub) * w), 'white')
        for r, k in enumerate(sub):
            for c in (1, 2, 3): sh.paste(Image.open(f'{OUT}/{k}_{c}.png').resize((w, w)), ((c - 1) * w, r * w))
            ImageDraw.Draw(sh).text((6, r * w + 4), f'{k}: {ST[k][:58]}', fill=(255, 0, 0))
        sh.save(f'{OUT}/sheet_{part // 5 + 1}.jpg', quality=88); print('bảng', part // 5 + 1)
