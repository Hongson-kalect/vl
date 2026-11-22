"""Tách nền ảnh tóc trước người dùng đặt ở front_user/ (hair1..8), GIỮ phần trắng bóng trên đỉnh đầu (không bị tách thành lỗ trong suốt):
alpha theo độ tối như cut_hair (kiểu bạc), rồi khối tóc = vùng alpha đã đóng khe ở nửa trên + lấp lỗ kín -> alpha=1 trong khối, màu giữ nguyên ảnh gốc."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import t45_hair_combo as T
def cut_keep_highlights(path):
    im = np.asarray(Image.open(path).convert('RGB')).astype(float); L = 0.3 * im[..., 0] + 0.59 * im[..., 1] + 0.11 * im[..., 2]
    b = np.concatenate([L[:10].ravel(), L[:, :10].ravel(), L[:, -10:].ravel()]); paper = np.median(b)
    a = np.clip((paper - L - 40) / (paper - 40 - 25), 0, 1)
    lab, n = ndi.label(a > 0.3); sz = ndi.sum(a > 0.3, lab, range(1, n + 1)); keep = np.isin(lab, [i + 1 for i, q in enumerate(sz) if q >= 0.01 * max(sz)]); a = a * keep
    core = (a > 0.3) & keep; ys = np.where(core.any(1))[0]; y0, y1 = ys.min(), ys.max(); top = core.copy(); top[int(y0 + 0.45 * (y1 - y0)):] = False
    r = 9; st = np.ones((2 * r + 1, 2 * r + 1), bool); cut = int(y0 + 0.28 * (y1 - y0))
    cl = ndi.binary_closing(np.pad(core, r), structure=st)[r:-r, r:-r]; cl[cut:] = False; xs_ = np.where(core.any(0))[0]; w_ = xs_.max() - xs_.min(); cl[:, :int(xs_.min() + 0.22 * w_)] = False; cl[:, int(xs_.max() - 0.22 * w_):] = False                       # chỉ đóng khe ở vùng đỉnh đầu (bóng/ngôi chạm mép)
    body = ndi.binary_fill_holes(core | cl)                                                                    # + lấp mọi lỗ kín còn lại (bóng giữa tóc)
    dist = ndi.distance_transform_edt(body); holes = body & ~core & (dist > 26)     # bóng nằm sâu trong khối tóc; khe sát mép ngoài (giấy lọt giữa sợi lòa xòa) thì bỏ
    holes_ = body & ~core                                                                                      # phần sáng nằm trong khối tóc (bóng/ngôi/khe)
    holes = ndi.binary_opening(holes, iterations=1) | (holes & ndi.binary_dilation(core, iterations=2) & False)
    sat = im.max(2) - im.min(2); colored = ndi.binary_dilation((sat > 55) & (L < 215), iterations=1) & ndi.binary_dilation(core, iterations=40)      # trâm/dải màu nâu: giữ đặc (alpha 1)
    alpha = np.where(holes | colored, 1.0, a); alpha = ndi.gaussian_filter(alpha, 0.6)
    rgb = np.clip(im, 0, 255); ys, xs = np.where(alpha > 0.05)
    out = np.dstack([rgb, alpha * 255]).astype(np.uint8)[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    return Image.fromarray(out, 'RGBA')
if __name__ == '__main__':
    out = 'C:/Users/mouse/AppData/Local/Temp/'
    for k in range(1, 9):
        im = cut_keep_highlights(f'{T.HL}/front_user/hair{k}.png'); im.save(f'{out}u_hair{k}.png')
    sh = Image.new('RGB', (4 * 330, 2 * 330), (190, 120, 90))
    for k in range(1, 9):
        im = Image.open(f'{out}u_hair{k}.png'); im.thumbnail((320, 320)); sh.paste(im, (((k - 1) % 4) * 330 + 5, ((k - 1) // 4) * 330 + 5), im)
    sh.save(out + 'u_sheet.png')
