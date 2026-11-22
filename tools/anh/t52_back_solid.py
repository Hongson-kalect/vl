"""Thử vẽ TÓC SAU dạng KHỐI ĐẶC (như tầng 後髮 trong bảng Live2D): nhìn từ phía sau / khối tóc phẳng không lỗ -> hair_lib/back_solid/<kiểu>_<n>.png"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/hair_lib/back_solid'; os.makedirs(OUT, exist_ok=True)
STYLE = '\n\nstyle: ink wash painting style, chinese ink painting, bold black ink brush strokes, dry brush, muted colors with grey ink wash shading, paper texture, no text, no calligraphy, no seal'
P = {
 'rear': 'rear view of a woman\'s long straight black hair seen from directly behind, only the hair, the back of the hair hanging down in one solid mass, no head visible, no neck, no body, no shoulders, no face, hair floating on blank paper, symmetrical, upper frame' + STYLE,
 'layer': 'a single solid back hair layer for a 2D character, one big filled symmetrical mass of long straight black hair with a rounded dome top and long tapered ends, flat design piece, no hole, no face, no head, no ears, no body, floating on blank pale paper, front view' + STYLE,
 'sheet': 'hair design piece, the back hair only, drawn as one solid filled silhouette of long black hair with a few streaks of lighter grey strands and a small hair whorl at the top, the shape that sits behind a character\'s head and falls past the shoulders, no character, no face, no head, floating on blank pale paper, symmetrical' + STYLE,
}
if __name__ == '__main__':
    for k, t in P.items():
        for i in (1, 2, 3):
            f = f'{OUT}/{k}_{i}.png'
            if not os.path.exists(f): gen(t, 768, 768, 900 + i).save(f); print('OK', f, flush=True)
    w = 340; sh = Image.new('RGB', (3 * w, len(P) * w), 'white')
    for r, k in enumerate(P):
        for c in (1, 2, 3): sh.paste(Image.open(f'{OUT}/{k}_{c}.png').resize((w, w)), ((c - 1) * w, r * w))
        ImageDraw.Draw(sh).text((6, r * w + 4), k, fill=(255, 0, 0))
    sh.save(OUT + '/sheet.jpg', quality=88); print('bảng')
