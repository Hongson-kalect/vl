"""Tách lớp bóng THUỘC VỀ từng chi tiết từ ảnh gốc: bóng/bọng dưới mắt, sống mũi + bóng sống mũi + bóng dưới mũi, bóng dưới môi.
Phần loang ngoài vùng sở hữu bị bỏ. Chạy: python t10_shade.py [faceless.png]"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(__file__))
import t8_apply as T8
import t9_layers2 as T9
D = os.path.dirname(__file__); A = os.path.join(D, 'adult'); OUT = os.path.join(A, 'out')
SRC = r'C:\Users\mouse\Downloads\face\girl-adult\concept'
NAMES = T9.NAMES
for s in ('eyes_shade2', 'nose_shade2', 'mouth_shade2'): os.makedirs(os.path.join(OUT, s), exist_ok=True)
INK = (78, 74, 80)
def lum(a): return a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11
def baseline(l, sil):
    """Nền da mịn: phân vị sáng trên ảnh thu nhỏ (bỏ qua nét mực và bóng), rồi làm mượt."""
    sm = np.asarray(Image.fromarray(l.astype(np.uint8)).resize((l.shape[1] // 4, l.shape[0] // 4), Image.BOX)).astype(float)
    p = ndi.percentile_filter(sm, 80, size=15); p = ndi.gaussian_filter(p, 4.5)      # mượt hơn để bóng không bị bậc thang
    return np.asarray(Image.fromarray(p.astype(np.float32), 'F').resize((l.shape[1], l.shape[0]), Image.BICUBIC))
def find_irises(l, cx=384, y0=246, y1=286):
    """Tâm lòng đen hai mắt = cụm tối lớn nhất mỗi nửa trong dải mắt."""
    res = []
    for side in (0, 1):
        xs = (slice(285, cx - 4) if side == 0 else slice(cx + 4, 495))
        reg = l[y0:y1, xs] < 72; lab, n = ndi.label(reg)
        best = None
        for i in range(1, n + 1):
            ys, xx = np.where(lab == i)
            if 20 <= len(ys) <= 700 and (best is None or len(ys) > best[0]): best = (len(ys), xx.mean() + xs.start, ys.mean() + y0)
        res.append(best[1:] if best else ((340 if side == 0 else 430), 264))
    return res
def feather_rect(shape, x0, y0, x1, y1, f=5):
    yy, xx = np.mgrid[0:shape[0], 0:shape[1]]
    m = ((xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1)).astype(float); return ndi.gaussian_filter(m, f)
def build(n):
    src = np.asarray(Image.open(f'{SRC}\\{n}.png').convert('RGB')).astype(float); H, W = lum(src).shape; l = lum(src)
    S = baseline(l, None)
    wash = np.clip((S - l - 3.0) / np.maximum(S - 70, 40), 0, 0.5)         # độ tối so với nền da, tối đa 0.5 (nét mực đen do lớp lõi đảm nhiệm)
    sil = T9.__dict__.get('sil_cache')
    a_sil = ndi.binary_erosion(np.asarray(Image.open(os.path.join(OUT, 'frame', n + '.png')).convert('RGBA'))[..., 3] > 200, iterations=12)
    wash *= a_sil
    (lx, ly), (rx, ry) = find_irises(l)
    ey = (ly + ry) / 2
    # --- mắt: mỗi mắt một vùng từ nếp mí (trên) đến hết bọng (dưới) ---
    ez = np.zeros((H, W))
    for (cx_, cy_) in ((lx, ly), (rx, ry)):
        ez = np.maximum(ez, feather_rect((H, W), cx_ - 38, cy_ - 20, cx_ + 38, cy_ + 34, 5))
    # --- mũi: dải thon từ giữa hai mắt xuống đến dưới mũi ---
    box = T8.BOX[n]['nose']; ncx = (lx + rx) / 2
    core = np.asarray(Image.open(os.path.join(OUT, 'nose_core', n + '.png')).convert('RGBA'))[..., 3] > 40
    ys, xs = np.where(core); ys = ys + box[1]; xs = xs + box[0]      # lớp lõi lưu theo hộp cắt: đổi về toạ độ ảnh gốc
    if len(ys): ncx = 0.5 * ncx + 0.5 * xs.mean(); ybot = ys.max()
    else: ybot = box[3] - 8
    ytop = ey + 4; yy, xx = np.mgrid[0:H, 0:W]
    hw = 15 + (yy - ytop) / max(ybot - ytop, 1) * 20
    nz = ((yy >= ytop) & (yy <= ybot + 16) & (np.abs(xx - ncx) <= hw)).astype(float); nz = ndi.gaussian_filter(nz, 4)
    # --- miệng: bóng ngay quanh môi (dưới môi dưới + khoé) ---
    mc = np.asarray(Image.open(os.path.join(OUT, 'mouth_core', n + '.png')).convert('RGBA'))[..., 3] > 40
    mb = T8.BOX[n]['mouth']; ys, xs = np.where(mc); ys = ys + mb[1]; xs = xs + mb[0]
    mz = np.zeros((H, W))
    if len(ys): mz = feather_rect((H, W), xs.min() - 6, ys.min() - 6, xs.max() + 6, ys.max() + 22, 4)
    def lay(zone):
        al = wash * zone; im = np.zeros((H, W, 4), np.uint8); im[..., :3] = INK; im[..., 3] = (np.clip(al, 0, 1) * 255).astype(np.uint8)
        return Image.fromarray(im, 'RGBA')
    L = dict(eyes=lay(ez), nose=lay(nz), mouth=lay(mz))
    # hộp cắt cho từng lớp (toạ độ nguồn)
    boxes = dict(eyes=(int(min(lx, rx) - 44), int(min(ly, ry) - 24), int(max(lx, rx) + 44), int(max(ly, ry) + 38)),
                 nose=(int(ncx - 50), int(ytop - 2), int(ncx + 50), int(ybot + 20)),
                 mouth=((int(xs.min() - 18), int(ys.min() - 12), int(xs.max() + 18), int(ys.max() + 30)) if len(ys) else T8.BOX[n]['mouth']))
    return L, boxes
def compose2(n, shade=True, blush=False, cheek=False):
    top_s, chin_s, cx_s = T8.S[n]; Hs = chin_s - top_s; Ht = T9.TG['chin'] - T9.TG['top']; im = T9.face.copy()
    pink, grey = T9.make_extras(n); parts = T9.get_parts(n)
    if cheek: T9.place_overlay(im, grey, n)
    if blush: T9.place_overlay(im, pink, n)
    if shade:
        L, boxes = BUILD[n]
        for k in ('eyes', 'nose', 'mouth'):
            b = boxes[k]; T9._put(im, L[k].crop(b), b, n, top_s, Hs, Ht, cx_s)
    for k in ('eyes', 'nose', 'mouth'):
        c, s, b = parts[k]; T9._put(im, c, b, n, top_s, Hs, Ht, cx_s)
    return im
BUILD = {}
if __name__ == '__main__':
    CR = (225, 45, 545, 450); w = 250; h = int((CR[3] - CR[1]) * w / (CR[2] - CR[0]))
    rows = [('core', dict(shade=False)), ('core + bóng riêng', dict(shade=True)), ('+ ửng đỏ', dict(shade=True, blush=True))]
    sh = Image.new('RGB', (w * 8, 18 + h * len(rows)), (252, 250, 245)); d = ImageDraw.Draw(sh)
    for i, n in enumerate(NAMES):
        L, boxes = build(n); BUILD[n] = (L, boxes)
        for k in L: L[k].save(os.path.join(OUT, k + '_shade2', n + '.png'))
        json.dump(boxes, open(os.path.join(OUT, 'shade2_boxes_' + n + '.json'), 'w'))
        d.text((i * w + 4, 3), n, fill=(180, 0, 0))
        for r, (_, kw) in enumerate(rows):
            im = compose2(n, **kw); im.convert('RGB').save(os.path.join(A, f'f3_{r}_{n}.png'))
            sh.paste(im.convert('RGB').crop(CR).resize((w, h), Image.LANCZOS), (i * w, 18 + r * h))
    sh.save(os.path.join(A, 'f3_sheet.jpg'), quality=90)
