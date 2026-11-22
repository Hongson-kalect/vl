"""Chỉnh màu cổ/da của thân trang phục cho khớp màu da mặt: dịch màu các điểm da (mặt nạ <tên>_skin.png) về màu đích, giữ độ sáng tối (nét mực, bóng).
recolor_skin(im, mask, target_hex, strength=1.0, light=0.0): strength 0..1 = mức kéo về màu đích; light -0.3..0.3 = sáng/tối thêm."""
import numpy as np
from PIL import Image
def recolor_skin(im, mask, target_hex, strength=1.0, light=0.0):
    a = np.asarray(im.convert('RGBA')).astype(float); m = np.asarray(mask.convert('L')).astype(float)[..., None] / 255 * strength
    tgt = np.array([int(target_hex[i:i + 2], 16) for i in (1, 3, 5)], float); sel = m[..., 0] > 0.3
    mean = a[..., :3][sel].mean(0) if sel.any() else tgt
    rgb = a[..., :3] + (tgt - mean) * m; rgb = rgb * (1 + light * m)
    out = a.copy(); out[..., :3] = np.clip(rgb, 0, 255); return Image.fromarray(out.astype(np.uint8), 'RGBA')
