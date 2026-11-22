"""Cắt trang phục LẦN 2: chỉ bỏ đầu + cằm (cắt ở cổ, giữ vai, cổ áo và một đoạn cổ), cắt đáy ở giữa đùi; tách nền; tạo MẶT NẠ DA (cổ, tay) để sau này chỉnh màu da/cổ cho khớp mặt.
 -> outfit_lib/cut2/<tên>.png (RGBA), <tên>_skin.png (mặt nạ L: 255 = da), <tên>.json {neck:[x,y], shoulder_w, ...}
Nguồn: 5 ảnh toàn thân chấp nhận được (styles) + 11 ảnh vẽ lại (styles2). Chạy: python t86_outfit_cut2.py"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import t84_outfit_cut as C
D = C.D; OUT = D + '/outfit_lib/cut2'; os.makedirs(OUT, exist_ok=True)
NECK = 0.22     # đoạn cổ giữ lại phía trên đường vai (theo bề rộng vai)
THIGH = 2.7     # từ đường vai xuống giữa đùi (theo bề rộng vai)
SRC = [('styles', n) for n in ('ds1a__tay_chong_eo', 'ds1a__khoanh_tay', 'ds1b__hai_tay_chong_eo', 'ds2a__tay_sau_lung', 'ds2a__chap_tay')] + [('styles2', n) for n in
       ('ds1b__khoanh_tay', 'ds2b__tay_sau_lung', 'ds2b__cam_quan', 'ds3a__cam_quan', 'ds3a__chap_tay', 'ds3b__chap_tay', 'ds3b__tay_sau_lung', 'ds4a__tay_sau_lung', 'ds4a__cam_quan', 'ds4b__tay_chong_eo', 'ds4b__cam_quan')]
def skin_mask(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx, mn = a.max(2), a.min(2)
    m = (r > 185) & (r >= g) & (g >= b - 4) & ((r - b) > 18) & ((r - b) < 95) & ((r - g) > 6) & ((mx - mn) / (mx + 1e-6) < 0.45)
    m = ndi.binary_opening(m, iterations=1); lab, n = ndi.label(m); sz = ndi.sum(m, lab, range(1, n + 1)); keep = np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 40])
    return ndi.gaussian_filter(ndi.binary_closing(keep, iterations=1).astype(float), 0.8)
def process(path):
    a, al, m = C.alpha_of(path); H, W = m.shape; wid = m.sum(1).astype(float); yy = np.where(m.any(1))[0]; y0, y1 = yy.min(), yy.max()
    top = int(y0 + 0.30 * (y1 - y0)); wsh = np.percentile(wid[y0:top + 1], 95); sm = ndi.uniform_filter1d(wid, 5)
    ys = next((y for y in range(y0, y1) if sm[y] >= 0.62 * wsh), y0)
    cut_top = int(max(y0, ys - NECK * wsh)); cut_bot = int(min(y1, ys + THIGH * wsh))
    alpha = al.copy(); alpha[:cut_top] = 0; alpha[cut_bot:] = 0
    fade = max(4, int(0.03 * (cut_bot - cut_top))); alpha = alpha * np.clip((cut_bot - np.arange(H)) / fade, 0, 1)[:, None]
    zone = np.zeros((H, W)); xc = (np.where(m[ys:ys + 6].any(0))[0].min() + np.where(m[ys:ys + 6].any(0))[0].max()) / 2; zone[cut_top:int(ys + 0.6 * wsh), max(0, int(xc - 0.3 * wsh)):int(xc + 0.3 * wsh)] = 1     # chỉ vùng cổ + ngực trên (da lộ ở cổ áo)
    sk0 = skin_mask(a) * (alpha > 0.5) * zone; lab, nl = ndi.label(sk0 > 0.5); top_labels = set(np.unique(lab[cut_top:cut_top + 6][lab[cut_top:cut_top + 6] > 0])); sk = sk0 * np.isin(lab, list(top_labels))      # giữ phần da nối với mép trên (cổ + ngực lộ ở cổ áo), bỏ mảng nhầm trên áo
    xs = np.where((alpha > 0.04).any(0))[0]; yv = np.where((alpha > 0.04).any(1))[0]; box = (int(xs.min()), int(yv.min()), int(xs.max()) + 1, int(yv.max()) + 1)
    im = Image.fromarray(np.dstack([a, alpha * 255]).astype(np.uint8), 'RGBA').crop(box); skm = Image.fromarray((sk * 255).astype(np.uint8), 'L').crop(box)
    row = np.where(np.asarray(im)[:int(0.06 * im.height) + 3, :, 3] > 60)[1]; cx = float((row.min() + row.max()) / 2) if len(row) else im.width / 2
    return im, skm, {'neck': [round(cx, 1), 0.0], 'shoulder_w': round(float(wsh), 1), 'size': list(im.size), 'src_shoulder_y': int(ys) - box[1]}
if __name__ == '__main__':
    for d, n in SRC:
        im, skm, info = process(f'{D}/outfit_lib/{d}/{n}__nu.png'); name = n + '__nu'; im.save(f'{OUT}/{name}.png'); skm.save(f'{OUT}/{name}_skin.png'); json.dump(info, open(f'{OUT}/{name}.json', 'w'), indent=1); print(name, im.size)
