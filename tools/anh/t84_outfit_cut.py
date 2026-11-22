"""Cắt trang phục: tách nền giấy, bỏ phần CỔ TRỞ LÊN (đầu, tóc, cổ), giữ từ vai tới ĐÙI (~2 bề rộng vai dưới đường vai), lưu RGBA + điểm cổ.
 -> outfit_lib/cut/<tên>.png, outfit_lib/cut/<tên>.json {neck:[x,y], shoulder_w, shoulder_y_src}. Chạy: python t84_outfit_cut.py [thư mục con ...]  (mặc định styles và pose)"""
import os, sys, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
D = os.path.dirname(os.path.abspath(__file__)); OUT = D + '/outfit_lib/cut'; os.makedirs(OUT, exist_ok=True)
THIGH = 2.0       # từ đường vai xuống đùi, tính theo bề rộng vai
def alpha_of(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(float); b = np.concatenate([a[:16, :16].reshape(-1, 3), a[:16, -16:].reshape(-1, 3), a[-16:, :16].reshape(-1, 3), a[-16:, -16:].reshape(-1, 3)])
    paper = np.median(b, 0); dist = np.abs(a - paper).max(2); al = np.clip((dist - 16) / 38, 0, 1)
    m = al > 0.3; lab, n = ndi.label(ndi.binary_dilation(m, iterations=4)); sz = ndi.sum(m, lab, range(1, n + 1)); keep = np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 0.05 * max(sz)])
    body = ndi.binary_fill_holes(ndi.binary_closing(m & keep, structure=np.ones((5, 5)), iterations=2))       # áo sáng màu gần giấy: lấp kín thân để không bị trong suốt
    al2 = np.where(body, 1.0, al * keep)
    return a, ndi.gaussian_filter(al2, 0.7), m & keep
def process(path):
    a, al, m = alpha_of(path); H, W = m.shape; wid = m.sum(1).astype(float); ys_any = np.where(m.any(1))[0]; y0, y1 = ys_any.min(), ys_any.max()
    # bề rộng vai = bề rộng lớn nhất trong 30% đầu thân (tính từ đỉnh)
    top = int(y0 + 0.30 * (y1 - y0)); wsh = np.percentile(wid[y0:top + 1], 95); sm = ndi.uniform_filter1d(wid, 5)
    ys = next((y for y in range(y0, y1) if sm[y] >= 0.62 * wsh), y0)           # hàng vai bắt đầu rộng ra
    cut_top = ys
    cut_bot = int(min(y1, ys + THIGH * wsh))
    cols = np.where(m[ys:ys + max(4, int(0.05 * wsh)) + 1].any(0))[0]; cx = float((cols.min() + cols.max()) / 2) if len(cols) else W / 2
    alpha = al.copy(); alpha[:cut_top] = 0; alpha[cut_bot:] = 0
    fade = max(4, int(0.04 * (cut_bot - cut_top))); r = np.clip((cut_bot - np.arange(H)) / fade, 0, 1)[:, None]; alpha = alpha * r
    out = np.dstack([a, alpha * 255]).astype(np.uint8); xs = np.where((alpha > 0.04).any(0))[0]; yy = np.where((alpha > 0.04).any(1))[0]
    box = (xs.min(), yy.min(), xs.max() + 1, yy.max() + 1); im = Image.fromarray(out, 'RGBA').crop(box)
    return im, {'neck': [round(cx - box[0], 1), 0.0], 'shoulder_w': round(float(wsh), 1), 'src_shoulder_y': int(ys), 'src_thigh_y': int(cut_bot), 'src_size': [W, H]}
if __name__ == '__main__':
    dirs = sys.argv[1:] or ['styles', 'pose']
    for dn in dirs:
        for f in sorted(glob.glob(f'{D}/outfit_lib/{dn}/*.png')):
            name = dn + '__' + os.path.basename(f)[:-4]; im, info = process(f); im.save(f'{OUT}/{name}.png'); json.dump(info, open(f'{OUT}/{name}.json', 'w'), indent=1); print(name, im.size, info['shoulder_w'])
