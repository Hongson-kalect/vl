"""Vẽ TÓC SAU nữ bằng prompt "tóc rời trên giấy trắng" (không đầu, không mặt): 5 kiểu x 3 ảnh -> hair_lib/back/<kiểu>_<seed>.png + bảng ghép hair_lib/back/sheet.jpg
Dùng: python t41_hair_back.py [kiểu ...]   (tên kiểu: bun, xoa, nuaduoi, haibui, song)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/back'; os.makedirs(OUT, exist_ok=True)
HEAD = 'floating traditional wuxia back hair only, the hair mass that sits behind the head, unadorned hair, '
TAIL = (', straight-on front view, facing straight forward, symmetrical, upper frame, medium shot, detached hair floating on blank paper, '
        'empty white space in center where the face and head should be, the hair wraps around an empty oval, no head, no face, no ears, no body\n\n'
        'style: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, no text, no calligraphy, no seal')
STYLES = {
 'bun': 'high neat hair bun tied with a plain cloth ribbon, long flowing side locks',
 'xoa': 'long straight loose hair with a centre parting falling smoothly past the shoulders',
 'nuaduoi': 'half-up half-down hair, a small top knot with the rest of the hair flowing long down both sides',
 'haibui': 'two neat hair buns on both sides of the head tied with plain cloth ribbons, long trailing locks below',
 'song': 'long wavy flowing hair with loose wispy strands drifting on both sides',
}
if __name__ == '__main__':
    keys = sys.argv[1:] or list(STYLES)
    for k in keys:
        for sd in (1, 2, 3):
            p = f'{OUT}/{k}_{sd}.png'
            if os.path.exists(p): continue
            gen(HEAD + STYLES[k] + TAIL, 768, 768, 100 + sd).save(p); print('OK', p, flush=True)
    names = list(STYLES); w = 400; sh = Image.new('RGB', (3 * w, len(names) * w), 'white')
    for r, k in enumerate(names):
        for c in (1, 2, 3):
            p = f'{OUT}/{k}_{c}.png'
            if os.path.exists(p): sh.paste(Image.open(p).resize((w, w)), ((c - 1) * w, r * w))
        ImageDraw.Draw(sh).text((6, r * w + 4), f'{k}: {STYLES[k][:60]}', fill=(255, 0, 0))
    sh.save(OUT + '/sheet.jpg', quality=88); print('bảng', OUT + '/sheet.jpg')
