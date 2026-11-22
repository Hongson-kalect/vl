"""Gán mắt+mày, mũi, miệng (từ adult/out) lên khuôn mặt trống. Vị trí theo tỉ lệ giữa đỉnh đầu và cằm."""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
face = Image.open(os.path.join(A, 'faceless.png')).convert('RGBA')
# đỉnh đầu / cằm / tâm x của khuôn mặt trống (đo trên ảnh)
T = dict(top=65, chin=435, cx=385)
# đỉnh đầu / cằm / tâm x của từng nguồn (đo trên lưới toạ độ)
S = {'base': (60, 425, 384), 'base+1': (60, 451, 384), 'base+2': (66, 474, 384), 'base3': (66, 450, 384),
     'base4': (60, 451, 384), 'base5': (80, 450, 384), 'base6': (62, 465, 384), 'base7': (62, 451, 384)}
BOX = {  # hộp của từng bộ phận trên ảnh nguồn (trùng t7_adult.py)
 'base+1': dict(eyes=(270, 208, 497, 292), nose=(338, 292, 430, 360), mouth=(332, 358, 440, 418)),
 'base+2': dict(eyes=(270, 208, 497, 292), nose=(338, 295, 432, 360), mouth=(330, 362, 442, 428)),
 'base':   dict(eyes=(276, 206, 492, 292), nose=(346, 292, 432, 356), mouth=(338, 350, 440, 404)),
 'base3':  dict(eyes=(272, 206, 497, 294), nose=(344, 292, 426, 358), mouth=(334, 352, 436, 410)),
 'base4':  dict(eyes=(268, 198, 494, 294), nose=(340, 292, 426, 360), mouth=(332, 356, 436, 416)),
 'base5':  dict(eyes=(272, 206, 496, 292), nose=(344, 292, 426, 358), mouth=(334, 352, 436, 410)),
 'base6':  dict(eyes=(268, 206, 494, 294), nose=(338, 290, 432, 362), mouth=(326, 362, 436, 432)),
 'base7':  dict(eyes=(272, 206, 496, 292), nose=(344, 294, 426, 356), mouth=(334, 352, 436, 410)),
}
from scipy import ndimage as ndi
def clean_part(p, k):
    """Bỏ vệt mực lẻ: cụm nhỏ chạm mép hộp cắt (bóng thái dương, nét hàm, bóng mũi lọt vào hộp miệng) và hạt li ti."""
    a = np.asarray(p).copy(); al = a[..., 3] / 255.0; lab, n = ndi.label(al > 0.18); H, W = al.shape; keep = np.zeros(n + 1, bool)
    lim = dict(eyes=900, nose=1500, mouth=600)[k]
    for i in range(1, n + 1):
        ys, xs = np.where(lab == i); area = len(ys)
        if area < 25: continue
        edge = xs.min() <= 5 or xs.max() >= W - 6 or ys.min() <= 5 or ys.max() >= H - 6
        wide = (xs.max() - xs.min()) > 0.35 * W
        if k == 'mouth' and ys.min() <= 6 and (xs.max() - xs.min()) < 0.6 * W: continue   # phần bóng mũi lọt vào trên hộp miệng
        if edge and area < lim and not wide: continue
        keep[i] = True
    al2 = al * ndi.gaussian_filter(keep[lab].astype(float), 0.8)
    if k == 'eyes':      # cắt bóng thái dương ở hai đầu và bỏ lớp nền xám nhạt
        xs_ = np.arange(W)[None, :]; ramp = np.clip((xs_ - 14) / 8.0, 0, 1) * np.clip((W - 14 - xs_) / 8.0, 0, 1)
        al2 = np.clip((al2 - 0.22) / 0.6, 0, 1) * ramp
    a[..., 3] = (al2 * 255).astype(np.uint8)
    return Image.fromarray(a, 'RGBA')
def apply(n, sx=1.0, sy=1.0, extra=None):
    top_s, chin_s, cx_s = S[n]; Hs = chin_s - top_s; Ht = T['chin'] - T['top']
    im = face.copy()
    for k in ('eyes', 'nose', 'mouth'):
        b = BOX[n][k]; p = clean_part(Image.open(os.path.join(OUT, k, n + '.png')).convert('RGBA').crop(b), k)
        cx_src = (b[0] + b[2]) / 2; cy_src = (b[1] + b[3]) / 2
        w, h = int(p.width * sx), int(p.height * sy); p = p.resize((w, h), Image.LANCZOS)
        cx = T['cx'] + (cx_src - cx_s) * sx
        cy = T['top'] + (cy_src - top_s) * Ht / Hs
        im.alpha_composite(p, (int(round(cx - w / 2)), int(round(cy - h / 2))))
    return im
if __name__ == '__main__':
    names = ['base', 'base+1', 'base+2', 'base3', 'base4', 'base5', 'base6', 'base7']
    CR = (200, 40, 580, 500); w = 330; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    sh = Image.new('RGB', (w * 4, h * 2 + 0), (255, 255, 255)); d = ImageDraw.Draw(sh)
    for i, n in enumerate(names):
        im = apply(n); im.convert('RGB').save(os.path.join(A, 'on_faceless_' + n + '.png'))
        sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), ((i % 4) * w, (i // 4) * h)); d.text(((i % 4) * w + 4, (i // 4) * h + 4), n, fill=(200, 0, 0))
    sh.save(os.path.join(A, 'on_faceless_sheet.jpg'), quality=90)
