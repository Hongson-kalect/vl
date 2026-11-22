"""Tóc TRƯỚC theo prompt dạng mới của người dùng (chỉ mái + tóc mai, nền trống không tóc sau/tai) + biến thể kiểu mái -> hair_lib/front_b/<kiểu>_<seed>.png, bảng sheet.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/front_b'; os.makedirs(OUT, exist_ok=True)
T = ('An isolated front-view illustration of only the front bangs and delicate side-framing hair locks of a traditional wuxia hairstyle, floating suspended on empty pale paper. '
     'Only the front hairline, {BANGS}, and two thin symmetrical side strands framing an empty central white space are drawn. '
     'The background behind the bangs is completely blank, empty, and devoid of any back hair, long flowing rear hair, or hair volume behind the head. '
     'There is no head, no face, no facial features, and completely empty blank paper where the ears would be, showing zero ears, no neck, and no body. '
     'Unadorned plain black hair with no hairpins or jewelry, strictly symmetrical and facing straight forward.\n\n'
     'Rendered in a traditional Chinese ink wash painting style with bold black ink brush strokes, dry brush textures, muted ink tones with soft grey wash shading on textured pale rice paper, '
     'plain pale paper background, without any text, calligraphy, or red seals.')
STYLES = {
 'chia': 'parted bangs',
 'bang': 'straight blunt bangs cut evenly across the forehead',
 'rem': 'curtain bangs parted in the centre and curving outward to both sides, leaving the middle of the forehead open',
 'thua': 'thin sparse see-through bangs of a few fine strands',
 'ho': 'no bangs, an open bare forehead with only a centre parting hairline',
 'ngan': 'short choppy bangs ending above the eyebrow line',
}
if __name__ == '__main__':
    for k in (sys.argv[1:] or list(STYLES)):
        for sd in (1, 2, 3):
            p = f'{OUT}/{k}_{sd}.png'
            if not os.path.exists(p): gen(T.replace('{BANGS}', STYLES[k]), 768, 768, 300 + sd).save(p); print('OK', p, flush=True)
    names = list(STYLES); w = 360; sh = Image.new('RGB', (3 * w, len(names) * w), 'white')
    for r, k in enumerate(names):
        for c in (1, 2, 3):
            p = f'{OUT}/{k}_{c}.png'
            if os.path.exists(p): sh.paste(Image.open(p).resize((w, w)), ((c - 1) * w, r * w))
        ImageDraw.Draw(sh).text((6, r * w + 4), f'{k}: {STYLES[k][:60]}', fill=(255, 0, 0))
    sh.save(OUT + '/sheet.jpg', quality=88); print('bảng', OUT + '/sheet.jpg')
