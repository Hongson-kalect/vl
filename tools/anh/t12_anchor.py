"""Gán bộ phận theo TOẠ ĐỘ ĐÍCH của khuôn mặt nhận (bộ phận là cá thể độc lập, có điểm neo riêng).
- Mỗi mặt nguồn: ghi toạ độ (mắt trái/phải, đáy mũi, tâm miệng, đỉnh đầu, cằm, bề rộng đầu) -> adult/out/landmarks.json
- Khuôn mặt nhận: faceless3.landmarks.json (sửa tay được)
- Bộ phận: mắt trái, mắt phải (kèm mày + bóng dưới mắt), mũi, miệng; co theo bề rộng đầu, đặt vào điểm neo đích.
Chạy: python t12_anchor.py"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
sys.argv = [sys.argv[0]]
import t10_shade as T10
import t9_layers2 as T9
import t8_apply as T8
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
NAMES = T9.NAMES; SRC = T10.SRC
TARGET = os.path.join(A, 'faceless3.png'); TLM = os.path.join(A, 'faceless3.landmarks.json')

def full(path, box=None):
    """Đưa lớp (lưu theo hộp cắt hoặc cả khung) về khung 768x1024."""
    im = Image.open(path).convert('RGBA')
    if box is None: return im
    c = Image.new('RGBA', (768, 1024), (0, 0, 0, 0)); c.paste(im, (box[0], box[1])); return c
def head_width(n, y):
    al = np.asarray(Image.open(os.path.join(OUT, 'frame', n + '.png')).convert('RGBA'))[..., 3] > 128
    xs = np.where(al[int(y)])[0]; return int(xs.max() - xs.min())
# ---------- 1. ghi toạ độ từng mặt nguồn ----------
LM = {}; LAY = {}
for n in NAMES:
    l = T10.lum(np.asarray(Image.open(SRC + '\\' + n + '.png').convert('RGB')).astype(float))
    (lx, ly), (rx, ry) = T10.find_irises(l); ey = (ly + ry) / 2
    top, chin, cx = T8.S[n]; B = T8.BOX[n]
    nose_core = full(OUT + '/nose_core/' + n + '.png', B['nose']); mouth_core = full(OUT + '/mouth_core/' + n + '.png', B['mouth']); eyes_core = full(OUT + '/eyes_core/' + n + '.png', B['eyes'])
    na = np.asarray(nose_core)[..., 3] > 40; ys, xs = np.where(na); ncx, nbot = (xs.mean(), ys.max()) if len(ys) else ((lx + rx) / 2, B['nose'][3] - 8)
    ma = np.asarray(mouth_core)[..., 3] > 40; ys, xs = np.where(ma); mcx, my = ((xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2) if len(ys) else ((lx + rx) / 2, (B['mouth'][1] + B['mouth'][3]) / 2)
    W = head_width(n, ey - 45)
    LM[n] = dict(head_top=top, chin=chin, cx=cx, head_w=W, eye_L=[round(lx, 1), round(ly, 1)], eye_R=[round(rx, 1), round(ry, 1)], nose_bottom=[round(float(ncx), 1), int(nbot)], mouth=[round(float(mcx), 1), round(float(my), 1)])
    sh = T10.build(n); L, boxes = sh
    LAY[n] = dict(eyes_core=eyes_core, nose_core=nose_core, mouth_core=mouth_core, eyes_shade=L['eyes'], nose_shade=L['nose'], mouth_shade=L['mouth'])
json.dump(LM, open(OUT + '/landmarks.json', 'w'), indent=1)

# ---------- 2. toạ độ đích trên khuôn mặt nhận ----------
if not os.path.exists(TLM):
    a = np.asarray(Image.open(TARGET).convert('L')).astype(float); d = a < 90
    top = int(np.where(d[:470, 200:580].any(1))[0].min()); chin = 420
    H = chin - top; ey = top + 0.50 * H; y = int(ey - 45); r = np.where(d[y, 230:560])[0] + 230; W = int(r.max() - r.min()); cx = float((r.max() + r.min()) / 2)
    TL = dict(head_top=top, chin=chin, cx=cx, head_w=W, eye_L=[round(cx - 0.44 * W / 2, 1), round(ey, 1)], eye_R=[round(cx + 0.44 * W / 2, 1), round(ey, 1)],
              nose_bottom=[round(cx, 1), round(top + 0.74 * H, 1)], mouth=[round(cx, 1), round(top + 0.835 * H, 1)],
              ghi_chu='Sua tay duoc: eye_L/eye_R (tam long den), nose_bottom (day mui), mouth (tam moi). head_w dung de co bo phan.')
    json.dump(TL, open(TLM, 'w'), indent=1)
TL = json.load(open(TLM)); face = Image.open(TARGET).convert('RGBA')

# ---------- 3. đặt bộ phận ----------
def put(im, layer, box, anchor_src, anchor_tgt, f):
    c = layer.crop(box); w, h = max(1, int(round(c.width * f))), max(1, int(round(c.height * f))); c = c.resize((w, h), Image.LANCZOS)
    ax, ay = (anchor_src[0] - box[0]) * f, (anchor_src[1] - box[1]) * f
    im.alpha_composite(c, (int(round(anchor_tgt[0] - ax)), int(round(anchor_tgt[1] - ay))))
def compose(n, detail=False, blush=False):
    m = LM[n]; f = TL['head_w'] / m['head_w']; im = face.copy(); Ls = LAY[n]
    ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; cxs = m['cx']
    if blush:
        # lớp ửng đỏ: đồng dạng, neo theo trung điểm giữa hàng mắt và miệng
        pink, grey = T9.make_extras(n)
        sx, sy = (m['eye_L'][0] + m['eye_R'][0]) / 2, (ey + m['mouth'][1]) / 2; tx, ty = (TL['eye_L'][0] + TL['eye_R'][0]) / 2, (TL['eye_L'][1] + TL['mouth'][1]) / 2
        box = (int(sx - 170), int(sy - 90), int(sx + 170), int(sy + 110)); c = pink.crop(box); c = c.resize((int(c.width * f), int(c.height * f)), Image.LANCZOS)
        im.alpha_composite(c, (int(round(tx - (sx - box[0]) * f)), int(round(ty - (sy - box[1]) * f))))
    for side in ('L', 'R'):
        ix, iy = m['eye_' + side]; x0, x1 = (ix - 62, cxs) if side == 'L' else (cxs, ix + 62); box = (int(x0), int(ey - 58), int(x1), int(ey + 44))
        if detail: put(im, Ls['eyes_shade'], box, (ix, iy), TL['eye_' + side], f)
        put(im, Ls['eyes_core'], box, (ix, iy), TL['eye_' + side], f)
    nx, nb = m['nose_bottom']; nbox = (int(nx - 56), int(ey - 6), int(nx + 56), int(nb + 26))
    if detail: put(im, Ls['nose_shade'], nbox, (nx, nb), TL['nose_bottom'], f)
    put(im, Ls['nose_core'], nbox, (nx, nb), TL['nose_bottom'], f)
    mx, my = m['mouth']; mbox = (int(mx - 62), int(my - 32), int(mx + 62), int(my + 42))
    if detail: put(im, Ls['mouth_shade'], mbox, (mx, my), TL['mouth'], f)
    put(im, Ls['mouth_core'], mbox, (mx, my), TL['mouth'], f)
    return im
if __name__ == '__main__':
    CR = (225, 45, 545, 450); w = 230; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    sh = Image.new('RGB', (w * 9, 18 + h * 2), (252, 250, 245)); d = ImageDraw.Draw(sh)
    # cột 0: khuôn mặt nhận + điểm neo đích
    t = face.convert('RGB'); dd = ImageDraw.Draw(t)
    for k in ('eye_L', 'eye_R', 'nose_bottom', 'mouth'):
        x, y = TL[k]; dd.ellipse([x - 5, y - 5, x + 5, y + 5], outline=(220, 0, 0), width=2); dd.line([x - 10, y, x + 10, y], fill=(220, 0, 0)); dd.line([x, y - 10, x, y + 10], fill=(220, 0, 0))
    dd.line([TL['cx'] - TL['head_w'] / 2, TL['eye_L'][1] - 45, TL['cx'] + TL['head_w'] / 2, TL['eye_L'][1] - 45], fill=(0, 120, 220), width=2)
    sh.paste(t.crop(CR).resize((w, h), Image.LANCZOS), (0, 18)); d.text((4, 3), 'mat nhan + neo', fill=(0, 0, 200))
    for i, n in enumerate(NAMES):
        d.text(((i + 1) * w + 4, 3), n + '  f=%.2f' % (TL['head_w'] / LM[n]['head_w']), fill=(180, 0, 0))
        for r, kw in enumerate((dict(), dict(detail=True, blush=True))):
            im = compose(n, **kw); im.convert('RGB').save(os.path.join(A, 'f5_%d_%s.png' % (r, n)))
            sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), ((i + 1) * w, 18 + r * h))
    sh.save(os.path.join(A, 'f5_sheet.jpg'), quality=90); print(json.dumps(TL)[:400])
