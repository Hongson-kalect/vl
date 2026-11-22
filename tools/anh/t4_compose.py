"""Ghép lớp thành chân dung; chạy: python t4_compose.py sheet | combos"""
import os, sys, random, glob
from PIL import Image
D = os.path.dirname(__file__); OUT = os.environ.get('OUT', 'out'); lay = os.path.join(D, OUT, 'layers')
BG = (226, 220, 206)
def ld(n):
    p = os.path.join(lay, n + '.png'); return Image.open(p).convert('RGBA') if os.path.exists(p) else None
def compose(c, bg=BG):
    im = Image.new('RGBA', (768, 1024), bg + (255,))
    order = [c.get('hair') and c['hair'] + '_back', 'head_base', c.get('hair') and c['hair'] + '_low', c.get('cloth'), c.get('brows'), c.get('eyes'), c.get('mouth'), c.get('hair') and c['hair'] + '_front', c.get('head')]
    for n in order:
        if n:
            l = ld(n)
            if l: im.alpha_composite(l)
    return im.convert('RGB')
def sheet(items, cols, w=256):
    h = int(w * 4 / 3); rows = (len(items) + cols - 1) // cols
    s = Image.new('RGB', (w * cols, h * rows), (40, 40, 40))
    for i, im in enumerate(items): s.paste(im.resize((w, h)), ((i % cols) * w, (i // cols) * h))
    return s
if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'sheet':    # từng lớp riêng trên nền ca-rô
        names = sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(lay, '*.png')))
        ck = Image.new('RGBA', (768, 1024)); px = ck.load()
        for y in range(1024):
            for x in range(768): px[x, y] = (200, 200, 200, 255) if ((x // 24) + (y // 24)) % 2 else (150, 150, 150, 255)
        items = []
        for n in names:
            t = ck.copy(); t.alpha_composite(ld(n)); items.append(t.convert('RGB'))
        sheet(items, 8, 192).save(os.path.join(D, OUT, 'sheet_layers.jpg'), quality=85); print('\n'.join(names))
    else:                  # tổ hợp ngẫu nhiên
        r = random.Random(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
        pick = lambda p: r.choice(sorted(os.path.basename(x)[:-4] for x in glob.glob(os.path.join(lay, p + '*.png')) if '_front' not in x and '_back' not in x))
        hairs = sorted({os.path.basename(x)[:-10] for x in glob.glob(os.path.join(lay, 'hair_*_front.png'))})
        items = []
        for i in range(12):
            c = {'hair': r.choice(hairs), 'cloth': pick('cloth_'), 'brows': pick('brows_'), 'eyes': pick('eyes_'), 'mouth': pick('mouth_')}
            if r.random() < .25: c['head'] = 'head_bitran'
            print(i, c); items.append(compose(c))
        sheet(items, 4, 300).save(os.path.join(D, OUT, 'sheet_combo.jpg'), quality=88)
