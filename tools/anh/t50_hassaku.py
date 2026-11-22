"""Vẽ tóc rời bằng Hassaku XL Illustrious (SDXL). Dùng: python t50_hassaku.py test | front | back   -> hair_lib/hk_*/<kiểu>_<n>.png + sheet.jpg"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
from comfy import gen_sdxl
D = os.path.dirname(os.path.abspath(__file__))
BASE = 'masterpiece, best quality, newest, absurdres, no humans, wig, hairpiece, floating black hair wig, hair focus, front view, symmetrical, simple background, white background, '
INK = ', greyscale, monochrome, ink drawing, detailed black hair strands, grey shading, clean lineart, illustration'
NEG = ('lowres, worst quality, bad quality, human, 1girl, 1boy, solo, face, head, eyes, eyebrows, nose, mouth, lips, ears, neck, shoulders, body, skin, hands, clothes, hat, hair ornament, jewelry, '
       'text, watermark, signature, artist name, seal, stamp, calligraphy, kanji, abstract, swirl, brush stroke, splatter, cat, colorful, color, border, frame, blurry, jpeg artifacts')
FRONT = {
 'hotran': 'hair parted in the middle, forehead exposed, smooth hair covering the top of the head, long sidelocks hanging down both sides, empty center where the face would be',
 'bang': 'blunt bangs, straight bangs, hair covering the top of the head, long straight sidelocks, empty center where the face would be',
 'rem': 'curtain bangs, parted bangs swept to both sides, hair covering the top of the head, long sidelocks, empty center where the face would be',
 'thua': 'wispy see-through bangs, thin bangs, hair covering the top of the head, thin sidelocks, empty center where the face would be',
 'ngan': 'short choppy bangs above the eyebrows, hair covering the top of the head, short sidelocks, empty center where the face would be',
}
BACK = {
 'bui': 'high hair bun with a plain cloth ribbon, hair only outside the head, the center is a large empty oval, ribbon tails hanging down',
 'xuoi': 'very long straight hair hanging down on both sides, hair only outside the head, the center is a large empty oval',
 'bong': 'voluminous long wavy hair flaring out wide on both sides, loose strands, hair only outside the head, the center is a large empty oval',
 'haibui': 'twin buns with cloth ribbons on both sides, long hair hanging down, hair only outside the head, the center is a large empty oval',
 'nuabui': 'half up top knot with the long hair flowing down on both sides, hair only outside the head, the center is a large empty oval',
}
def run(name, ST, seed0, n=3):
    out = D + f'/hair_lib/{name}'; os.makedirs(out, exist_ok=True)
    for k in ST:
        for i in range(1, n + 1):
            p = f'{out}/{k}_{i}.png'
            if not os.path.exists(p): gen_sdxl(BASE + ST[k] + INK, NEG, 1024, 1024, seed0 + i).save(p); print('OK', p, flush=True)
    names = list(ST); w = 340; sh = Image.new('RGB', (n * w, len(names) * w), 'white')
    for r, k in enumerate(names):
        for c in range(1, n + 1):
            q = f'{out}/{k}_{c}.png'
            if os.path.exists(q): sh.paste(Image.open(q).resize((w, w)), ((c - 1) * w, r * w))
        ImageDraw.Draw(sh).text((6, r * w + 4), k + ': ' + ST[k][:55], fill=(255, 0, 0))
    sh.save(out + '/sheet.jpg', quality=88); print('bảng', out + '/sheet.jpg')
if __name__ == '__main__':
    m = sys.argv[1] if len(sys.argv) > 1 else 'test'
    if m == 'test': run('hk_test', {'hotran': FRONT['hotran'], 'bang': FRONT['bang'], 'xuoi': BACK['xuoi'], 'bui': BACK['bui']}, 700, 2)
    if m == 'front': run('hk_front', FRONT, 710)
    if m == 'back': run('hk_back', BACK, 720)
