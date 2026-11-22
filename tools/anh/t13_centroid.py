"""Gán bộ phận theo TRỌNG TÂM: mỗi bộ phận (mắt trái, mắt phải, mũi, miệng) có trọng tâm khối mực của chính nó;
trọng tâm đó được đặt vào điểm đích của khuôn mặt nhận. Điểm đích lấy từ trung bình tỉ lệ trọng tâm trên 8 mặt nguồn
(cùng một cách đo), ghi ở adult/faceless3.centroids.json (sửa tay được). Chạy: python t13_centroid.py"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
sys.argv = [sys.argv[0]]
import t12_anchor as T12
import t9_layers2 as T9
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
NAMES = T12.NAMES; LM = T12.LM; LAY = T12.LAY; face = T12.face; TL0 = T12.TL
CJ = os.path.join(A, 'faceless3.centroids.json')

def centroid(layer, box=None):
    a = np.asarray(layer)[..., 3].astype(float) / 255.0
    if box is not None:
        m = np.zeros_like(a); x0, y0, x1, y1 = box; m[max(y0, 0):y1, max(x0, 0):x1] = 1; a = a * m
    a = np.where(a > 0.08, a, 0); s = a.sum()
    if s <= 0: return None
    ys, xs = np.mgrid[0:a.shape[0], 0:a.shape[1]]; return float((a * xs).sum() / s), float((a * ys).sum() / s)
def windows(n):
    m = LM[n]; ey = (m['eye_L'][1] + m['eye_R'][1]) / 2; cxs = m['cx']
    wl = (int(m['eye_L'][0] - 62), int(ey - 58), int(cxs), int(ey + 44)); wr = (int(cxs), int(ey - 58), int(m['eye_R'][0] + 62), int(ey + 44))
    return wl, wr
# ---------- 1. trọng tâm từng bộ phận của từng mặt nguồn ----------
CEN = {}
for n in NAMES:
    wl, wr = windows(n); Ls = LAY[n]
    CEN[n] = dict(eye_L=centroid(Ls['eyes_core'], wl), eye_R=centroid(Ls['eyes_core'], wr), nose=centroid(Ls['nose_core']), mouth=centroid(Ls['mouth_core']))
json.dump({n: {k: [round(x, 1) for x in v] for k, v in d.items()} for n, d in CEN.items()}, open(OUT + '/centroids.json', 'w'), indent=1)
# ---------- 2. điểm đích = trung bình tỉ lệ trọng tâm (so với đầu) trên các mặt nguồn ----------
def rel(n, k):
    m = LM[n]; H = m['chin'] - m['head_top']; x, y = CEN[n][k]; return (x - m['cx']) / m['head_w'], (y - m['head_top']) / H
if not os.path.exists(CJ):
    R = {k: np.mean([rel(n, k) for n in NAMES], 0) for k in ('eye_L', 'eye_R', 'nose', 'mouth')}
    ex = (abs(R['eye_L'][0]) + abs(R['eye_R'][0])) / 2; ey_ = (R['eye_L'][1] + R['eye_R'][1]) / 2
    top, chin, cx, W = TL0['head_top'], TL0['chin'], TL0['cx'], TL0['head_w']; H = chin - top
    TC = dict(head_top=top, chin=chin, cx=cx, head_w=W,
              eye_L=[round(cx - ex * W, 1), round(top + ey_ * H, 1)], eye_R=[round(cx + ex * W, 1), round(top + ey_ * H, 1)],
              nose=[round(cx, 1), round(top + R['nose'][1] * H, 1)], mouth=[round(cx, 1), round(top + R['mouth'][1] * H, 1)],
              ghi_chu='Toa do dich la TRONG TAM khoi muc cua tung bo phan (mat gom ca may). Sua tay duoc.')
    json.dump(TC, open(CJ, 'w'), indent=1)
TC = json.load(open(CJ))
# ---------- 3. đặt theo trọng tâm ----------
def put(im, layer, box, c_src, c_tgt, f):
    c = layer.crop(box); w, h = max(1, int(round(c.width * f))), max(1, int(round(c.height * f))); c = c.resize((w, h), Image.LANCZOS)
    im.alpha_composite(c, (int(round(c_tgt[0] - (c_src[0] - box[0]) * f)), int(round(c_tgt[1] - (c_src[1] - box[1]) * f))))
def compose(n, detail=False, blush=False):
    m = LM[n]; c = CEN[n]; f = TC['head_w'] / m['head_w']; im = face.copy(); Ls = LAY[n]; wl, wr = windows(n)
    if blush:
        pink, grey = T9.make_extras(n)
        sx = (c['eye_L'][0] + c['eye_R'][0]) / 2; sy = ((c['eye_L'][1] + c['eye_R'][1]) / 2 + c['mouth'][1]) / 2
        tx = (TC['eye_L'][0] + TC['eye_R'][0]) / 2; ty = (TC['eye_L'][1] + TC['mouth'][1]) / 2
        box = (int(sx - 170), int(sy - 90), int(sx + 170), int(sy + 110)); cr = pink.crop(box); cr = cr.resize((int(cr.width * f), int(cr.height * f)), Image.LANCZOS)
        im.alpha_composite(cr, (int(round(tx - (sx - box[0]) * f)), int(round(ty - (sy - box[1]) * f))))
    for side, w_ in (('L', wl), ('R', wr)):
        if detail: put(im, Ls['eyes_shade'], w_, c['eye_' + side], TC['eye_' + side], f)
        put(im, Ls['eyes_core'], w_, c['eye_' + side], TC['eye_' + side], f)
    nx, ny = c['nose']; eyy = (m['eye_L'][1] + m['eye_R'][1]) / 2; nbox = (int(nx - 56), int(eyy - 8), int(nx + 56), int(ny + 40))   # từ hàng mắt xuống để giữ trọn sống mũi
    if detail: put(im, Ls['nose_shade'], nbox, c['nose'], TC['nose'], f)
    put(im, Ls['nose_core'], nbox, c['nose'], TC['nose'], f)
    mx, my = c['mouth']; mbox = (int(mx - 62), int(my - 32), int(mx + 62), int(my + 36))
    if detail: put(im, Ls['mouth_shade'], mbox, c['mouth'], TC['mouth'], f)
    put(im, Ls['mouth_core'], mbox, c['mouth'], TC['mouth'], f)
    return im
if __name__ == '__main__':
    CR = (225, 45, 545, 450); w = 230; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    sh = Image.new('RGB', (w * 9, 18 + h * 2), (252, 250, 245)); d = ImageDraw.Draw(sh)
    t = face.convert('RGB'); dd = ImageDraw.Draw(t)
    for k in ('eye_L', 'eye_R', 'nose', 'mouth'):
        x, y = TC[k]; dd.ellipse([x - 5, y - 5, x + 5, y + 5], outline=(220, 0, 0), width=2); dd.line([x - 12, y, x + 12, y], fill=(220, 0, 0)); dd.line([x, y - 12, x, y + 12], fill=(220, 0, 0))
    sh.paste(t.crop(CR).resize((w, h), Image.LANCZOS), (0, 18)); d.text((4, 3), 'mat nhan + trong tam dich', fill=(0, 0, 200))
    for i, n in enumerate(NAMES):
        d.text(((i + 1) * w + 4, 3), n, fill=(180, 0, 0))
        for r, kw in enumerate((dict(), dict(detail=True, blush=True))):
            im = compose(n, **kw); im.convert('RGB').save(os.path.join(A, 'f6_%d_%s.png' % (r, n)))
            sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), ((i + 1) * w, 18 + r * h))
    sh.save(os.path.join(A, 'f6_sheet.jpg'), quality=90); print(json.dumps(TC))
