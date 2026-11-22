"""Đổi màu tóc (cùng công thức với web/index.html -> tintRamp): ảnh tóc RGBA gốc là mực xám/đen; độ sáng L đi qua dải màu
(tối -> 12% màu chính, giữa -> màu chính, bóng -> sáng hơn). Alpha giữ nguyên.
Dùng: from hair_color import recolor; recolor(Image.open('core.png'), '#d9a441').save('out.png')"""
import numpy as np
from PIL import Image
def _ramp(hexc):
    c = np.array([int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5)]); t = np.linspace(0, 1, 9) ** 0.55
    lo = c[None, :] * (0.12 + 0.88 * (t[:, None] / 0.5)); hi = c[None, :] + (1 - c[None, :]) * ((t[:, None] - 0.5) / 0.5) * 0.75
    return np.where(t[:, None] < 0.5, lo, hi)          # 9 x 3
def recolor(im, hexc):
    a = np.asarray(im.convert('RGBA')).astype(float); L = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]) / 255
    r = _ramp(hexc); x = np.clip(L, 0, 1) * 8; i = np.minimum(x.astype(int), 7); f = (x - i)[..., None]
    rgb = (r[i] * (1 - f) + r[i + 1] * f) * 255
    return Image.fromarray(np.dstack([rgb, a[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA')
