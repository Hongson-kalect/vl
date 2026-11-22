"""Tách bộ phận từ concept mặt (girl-adult): khung mặt + cổ (đã xoá mày/mắt/mũi/miệng), lớp mắt+mày, mũi, miệng (trong suốt),
rồi chỉnh sáng/màu da theo ảnh 'base'. Chạy: python t7_adult.py"""
import os, glob, json
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
SRC = r'C:\Users\mouse\Downloads\face\girl-adult\concept'
D = os.path.dirname(__file__); OUT = os.path.join(D, 'adult', 'out')
for s in ('frame', 'frame_match', 'eyes', 'nose', 'mouth'): os.makedirs(os.path.join(OUT, s), exist_ok=True)
CUT = 492          # cắt cổ ở đây (trên đường vai)
REF = 'base'       # ảnh chuẩn để khớp sáng/màu
# hộp (x0, y0, x1, y1) đo trên lưới toạ độ của từng ảnh
BOX = {
 'base+1': dict(eyes=(270, 208, 497, 292), nose=(338, 292, 430, 360), mouth=(332, 358, 440, 418)),
 'base+2': dict(eyes=(270, 208, 497, 292), nose=(338, 295, 432, 360), mouth=(330, 362, 442, 428)),
 'base':   dict(eyes=(276, 206, 492, 292), nose=(346, 292, 432, 356), mouth=(338, 350, 440, 404)),
 'base3':  dict(eyes=(272, 206, 497, 294), nose=(344, 292, 426, 358), mouth=(334, 352, 436, 410)),
 'base4':  dict(eyes=(268, 198, 494, 294), nose=(340, 292, 426, 360), mouth=(332, 356, 436, 416)),
 'base5':  dict(eyes=(272, 206, 496, 292), nose=(344, 292, 426, 358), mouth=(334, 352, 436, 410)),
 'base6':  dict(eyes=(268, 206, 494, 294), nose=(338, 290, 432, 362), mouth=(326, 362, 436, 432)),
 'base7':  dict(eyes=(272, 206, 496, 292), nose=(344, 294, 426, 356), mouth=(334, 352, 436, 410)),
}
def rgb2lab(a):
    a = a / 255.0; a = np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92)
    M = np.array([[.4124564, .3575761, .1804375], [.2126729, .7151522, .0721750], [.0193339, .1191920, .9503041]])
    xyz = a @ M.T / np.array([.95047, 1, 1.08883]); f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
def lab2rgb(l):
    fy = (l[..., 0] + 16) / 116; fx = fy + l[..., 1] / 500; fz = fy - l[..., 2] / 200; f = np.stack([fx, fy, fz], -1)
    xyz = np.where(f ** 3 > 0.008856, f ** 3, (f - 16 / 116) / 7.787) * np.array([.95047, 1, 1.08883])
    Mi = np.linalg.inv(np.array([[.4124564, .3575761, .1804375], [.2126729, .7151522, .0721750], [.0193339, .1191920, .9503041]]))
    a = xyz @ Mi.T; a = np.where(a > 0.0031308, 1.055 * np.clip(a, 0, None) ** (1 / 2.4) - 0.055, 12.92 * a)
    return np.clip(a * 255, 0, 255)

def silhouette(a):
    """Đầu + cổ (đến CUT): lấy cụm nét viền tối lớn nhất rồi tô đầy từng hàng giữa hai nét viền ngoài cùng (đầu, tai, cổ đều lồi theo hàng)."""
    sub = a[:CUT + 1]; lum = sub[..., 0] * .3 + sub[..., 1] * .59 + sub[..., 2] * .11
    d = lum < 150; d[:, :200] = False; d[:, 580:] = False
    d = ndi.binary_closing(d, structure=np.ones((3, 3)), iterations=2)
    lab, n = ndi.label(d)
    if n > 1: sz = ndi.sum(d, lab, range(1, n + 1)); d = lab == (1 + int(np.argmax(sz)))
    m = np.zeros_like(d)
    for y in range(d.shape[0]):
        xs = np.where(d[y])[0]
        if len(xs) >= 2 and xs.max() - xs.min() > 20: m[y, xs.min():xs.max() + 1] = True
    m = ndi.binary_opening(m, iterations=2); m[CUT] = False
    full = np.zeros(a.shape[:2], bool); full[:CUT + 1] = m; return full

def diffuse_fill(img, mask, iters=450):
    """Điền vùng mask bằng da mịn nội suy từ viền xung quanh (khuếch tán Laplace)."""
    out = img.copy(); ys, xs = np.where(mask); y0, y1, x0, x1 = ys.min() - 6, ys.max() + 7, xs.min() - 6, xs.max() + 7
    sub = out[y0:y1, x0:x1].copy(); m = mask[y0:y1, x0:x1]
    ring = ndi.binary_dilation(m, iterations=4) & ~m
    sub[m] = sub[ring].mean(0)
    for _ in range(iters):
        bl = np.stack([ndi.uniform_filter(sub[..., c], 5, mode='nearest') for c in range(3)], -1); sub[m] = bl[m]
    # thêm hạt giấy cho khỏi bệt: độ lệch chuẩn của phần tần số cao quanh viền
    hp = img[y0:y1, x0:x1] - np.stack([ndi.gaussian_filter(img[y0:y1, x0:x1][..., c], 3) for c in range(3)], -1)
    sd = hp[ring].std(); rng = np.random.default_rng(0)
    sub[m] += ndi.gaussian_filter(rng.normal(0, sd, sub.shape), (0.8, 0.8, 0))[m]
    out[y0:y1, x0:x1] = sub; return out

def rgba(rgb, alpha): return Image.fromarray(np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), np.clip(alpha, 0, 255).astype(np.uint8)]), 'RGBA')

res = {}
for f in sorted(glob.glob(SRC + '\\*.png')):
    n = os.path.basename(f)[:-4]; a = np.asarray(Image.open(f).convert('RGB')).astype(float); H, W = a.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W]; B = BOX[n]
    box = lambda b: (xx >= b[0]) & (xx < b[2]) & (yy >= b[1]) & (yy < b[3])
    mouth = list(B['mouth']); mouth[1] = max(mouth[1], B['nose'][3]); B['mouth'] = tuple(mouth)
    sil = silhouette(a); inner = ndi.binary_erosion(sil, iterations=14)
    allbox = box(B['eyes']) | box(B['nose']) | box(B['mouth'])
    lumA = a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11
    skin_est = ndi.percentile_filter(lumA, 85, size=33)             # độ sáng da quanh đó
    feat = (skin_est - lumA > 15) & allbox & inner                          # tối hơn da xung quanh = nét mực / môi / mắt / bóng mũi
    mask_all = ndi.binary_dilation(feat, iterations=6) & allbox
    mask_all = ndi.binary_closing(mask_all, iterations=5) & allbox
    filled = diffuse_fill(a, mask_all)
    # trộn mềm biên để không lộ ô chữ nhật
    soft = np.clip(ndi.gaussian_filter(mask_all.astype(float), 2.0) * 1.3, 0, 1)[..., None]
    clean = a * (1 - soft) + filled * soft
    alpha = ndi.gaussian_filter(sil.astype(float), 1.0) * 255
    # khung mặt + cổ: mờ dần 8px ở chỗ cắt cổ
    alpha *= np.clip((CUT - yy) / 8.0, 0, 1)
    # bộ phận: alpha theo độ khác giữa ảnh gốc và ảnh đã xoá; màu = mực thật (bỏ phần da trộn)
    dif = np.abs(a - filled).max(2)
    parts = {}
    for k in ('eyes', 'nose', 'mouth'):
        al = np.clip((ndi.gaussian_filter(dif * box(B[k]), 0.6) - 9) / 30.0, 0, 1) * box(B[k]) * ndi.gaussian_filter(ndi.binary_dilation(mask_all, iterations=2).astype(float), 1.5) * np.clip(ndi.gaussian_filter(sil.astype(float), 1.0) * 1.0, 0, 1)
        col = filled + (a - filled) / np.maximum(al, 0.12)[..., None]
        parts[k] = (col, al * 255)
    # --- khớp sáng/màu với base: so Lab trung vị trên vùng da (trán + cằm) ---
    lab = rgb2lab(clean)
    skin = sil & (((xx > 335) & (xx < 435) & (yy > 105) & (yy < 190)) | ((xx > 355) & (xx < 415) & (yy > 418) & (yy < 440)))
    res[n] = dict(a=a, clean=clean, alpha=alpha, parts=parts, lab=lab, skin_med=np.median(lab[skin], 0), mask=sil, B=B)
ref = res[REF]['skin_med']; report = {}
for n, r in res.items():
    m = r['skin_med']; gL = float(np.clip(ref[0] / m[0], 0.85, 1.2)); dab = ref[1:] - m[1:]
    def tr(rgb):
        l = rgb2lab(rgb); l[..., 0] = np.clip(l[..., 0] * gL, 0, 100); l[..., 1:] += dab; return lab2rgb(l)
    r['matched'] = tr(r['clean']); r['tr'] = tr
    report[n] = dict(skin_Lab_before=[round(float(x), 1) for x in m], gainL=round(gL, 3), shift_ab=[round(float(x), 1) for x in dab])
    Image.fromarray(np.clip(r['clean'], 0, 255).astype(np.uint8)).save(os.path.join(OUT, 'frame', n + '_noalpha.png'))
    rgba(r['clean'], r['alpha']).save(os.path.join(OUT, 'frame', n + '.png'))
    rgba(r['matched'], r['alpha']).save(os.path.join(OUT, 'frame_match', n + '.png'))
    for k, (col, al) in r['parts'].items():
        rgba(r['tr'](col), al).save(os.path.join(OUT, k, n + '.png'))
json.dump(dict(reference=REF, ref_skin_Lab=[round(float(x), 1) for x in ref], images=report), open(os.path.join(OUT, 'match_report.json'), 'w'), indent=1)
print(json.dumps(report, indent=0)[:1500])
