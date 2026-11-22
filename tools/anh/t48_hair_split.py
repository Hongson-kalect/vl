"""Chia lại tóc theo hướng mới: TÓC TRƯỚC = mũ tóc phủ từ đỉnh đầu + mái + tóc mai; TÓC SAU = chỉ phần nhô ra ngoài đầu (búi, phần xuôi dài, phần xòa bồng).
Ra hair_lib/front2/<kiểu>_<n>.png và hair_lib/back2/<kiểu>_<n>.png + sheet.jpg mỗi thư mục.   Dùng: python t48_hair_split.py [front|back]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__))
STYLE = ('\n\nstyle: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, no text, no calligraphy, no seal')
FRONT_T = ('floating traditional wuxia front hair only: natural smooth hair that covers the whole top of the head, flowing from the crown with a centre parting down over the temples, plus the front hair and face-framing side locks, soft natural hair not a hat, {S}, '
           'unadorned plain black hair, straight-on front view, facing straight forward, symmetrical, upper frame, medium shot, detached hair floating on blank paper, '
           'completely empty white space in the lower center where the face should be, no hair behind the head, no back hair, no bun, no head, no face, no eyebrows, no eyes, no ears, no neck, no body' + STYLE)
BACK_T = ('floating traditional wuxia back hair only: only the part of the hair that lies behind and outside the head, {S}, '
          'the whole center of the picture where the head and the hair on the head would be is a large empty white oval, nothing is drawn inside that oval, '
          'unadorned plain black hair, straight-on front view, facing straight forward, symmetrical, upper frame, medium shot, detached hair floating on blank paper, '
          'no head, no face, no ears, no neck, no body' + STYLE)
FRONT = {
 'hotran': 'open bare forehead with a neat centre parting, the hair swept smoothly to both sides over the temples, thin long locks hanging in front of the ears',
 'bang': 'straight blunt bangs across the forehead, smooth hair above them, and long straight side locks',
 'rem': 'curtain bangs parted in the centre curving outward to both sides, long smooth side locks',
 'thua': 'thin sparse see-through bangs, smooth hair above them, and two thin side locks',
 'ngan': 'short choppy bangs above the eyebrow line, smooth hair above them, and short sideburn locks',
 'toc_mai': 'centre parting with an open hairline, smooth tight hair on top, two long loose side locks falling forward on both sides of the face',
}
BACK = {
 'bui': 'a single high neat hair bun tied with a plain cloth ribbon sitting on top, and the loose tails of the ribbon hanging down',
 'xuoi': 'long straight hair hanging down behind the shoulders on both sides, falling well below the shoulders and wider than the head',
 'bong': 'voluminous long wavy hair flaring out and spreading wide on both sides behind the head, loose wispy strands drifting outward',
 'haibui': 'two neat hair buns high on both sides of the head tied with plain cloth ribbons, long trailing locks falling behind the shoulders',
 'nuabui': 'a small top knot on the crown with the rest of the long hair flowing down behind the shoulders on both sides',
}
def run(name, T, ST, seed0):
    out = D + f'/hair_lib/{name}'; os.makedirs(out, exist_ok=True)
    for k in ST:
        for n in (1, 2, 3):
            p = f'{out}/{k}_{n}.png'
            if not os.path.exists(p): gen(T.replace('{S}', ST[k]), 768, 768, seed0 + n).save(p); print('OK', p, flush=True)
    names = list(ST); w = 340; sh = Image.new('RGB', (3 * w, len(names) * w), 'white')
    for r, k in enumerate(names):
        for c in (1, 2, 3):
            q = f'{out}/{k}_{c}.png'
            if os.path.exists(q): sh.paste(Image.open(q).resize((w, w)), ((c - 1) * w, r * w))
        ImageDraw.Draw(sh).text((6, r * w + 4), k + ': ' + ST[k][:55], fill=(255, 0, 0))
    sh.save(out + '/sheet.jpg', quality=88); print('bảng', out + '/sheet.jpg')
if __name__ == '__main__':
    w_ = sys.argv[1:] or ['front', 'back']
    if 'front' in w_: run('front2', FRONT_T, FRONT, 500)
    if 'back' in w_: run('back2', BACK_T, BACK, 600)
