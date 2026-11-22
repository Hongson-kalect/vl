"""Vẽ TÓC TRƯỚC nữ (mái + tóc mai) bằng prompt "tóc rời trên giấy trắng": 5 kiểu x 3 ảnh -> hair_lib/front/<kiểu>_<seed>.png + bảng hair_lib/front/sheet.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/front'; os.makedirs(OUT, exist_ok=True)
HEAD = 'floating traditional wuxia front hair only, the bangs and face-framing side locks that lie in front of the face, unadorned hair, '
TAIL = (', straight-on front view, facing straight forward, symmetrical, upper frame, medium shot, detached hair floating on blank paper, '
        'completely empty white space in center where the face should be, only hair strands and nothing else, no head, no face, no eyebrows, no eyes, no eyelashes, no ears, no body\n\n'
        'style: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, no text, no calligraphy, no seal')
STYLES = {
 'chang': 'straight blunt bangs cut across the forehead with two long straight side locks framing the cheeks',
 'rem': 'curtain bangs: hair parted exactly in the centre of the forehead, the two halves curve outward in smooth arcs to the sides and merge into long side locks, the middle of the forehead is open',
 'thua': 'thin wispy see-through bangs with two long thin side locks falling at the temples',
 'toc_mai': 'NO bangs at all, the forehead is completely bare and open, hair swept back with a centre parting, only two long thin locks hang in front of the ears down both sides of the face',
 'ngan': 'short choppy bangs ending above the eyebrows with short sideburn locks at the temples',
}
if __name__ == '__main__':
    for k in (sys.argv[1:] or list(STYLES)):
        for sd in (1, 2, 3):
            p = f'{OUT}/{k}_{sd}.png'
            if not os.path.exists(p): gen(HEAD + STYLES[k] + TAIL, 768, 768, 200 + sd).save(p); print('OK', p, flush=True)
    names = list(STYLES); w = 400; sh = Image.new('RGB', (3 * w, len(names) * w), 'white')
    for r, k in enumerate(names):
        for c in (1, 2, 3):
            p = f'{OUT}/{k}_{c}.png'
            if os.path.exists(p): sh.paste(Image.open(p).resize((w, w)), ((c - 1) * w, r * w))
        ImageDraw.Draw(sh).text((6, r * w + 4), f'{k}: {STYLES[k][:62]}', fill=(255, 0, 0))
    sh.save(OUT + '/sheet.jpg', quality=88); print('bảng', OUT + '/sheet.jpg')
