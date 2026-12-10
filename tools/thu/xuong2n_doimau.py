"""Đổi màu áo, đai của nhân vật ngang cho đối thủ (thu_tran_3d/xuong2n_b/). Chạy sau xuong2n_lop.py."""
import os
import numpy as np, cv2
from PIL import Image
G = os.path.join(os.path.dirname(__file__), '..', '..', 'thu_tran_3d')
os.makedirs(f'{G}/xuong2n_b', exist_ok=True)
for ten in ['duoi_toc', 'tay_xa', 'chan_xa', 'chan_gan', 'co', 'than', 'co_tren', 'vat', 'dau', 'tay_gan']:
    a = np.array(Image.open(f'{G}/xuong2n/{ten}.png').convert('RGBA'))
    hsv = cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2HSV).astype(np.int32)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    if ten in ('than', 'vat', 'tay_xa', 'tay_gan'):
        ao = (h > 95) & (h < 150) & (v > 35)                       # áo chàm → nâu đất
        h[ao], s[ao], v[ao] = 17, np.minimum(s[ao] * 2.1 + 40, 190), np.minimum(v[ao] * 1.12, 255)
    if ten in ('than', 'vat'):
        dai = ((h < 9) | (h > 170)) & (s > 110) & (v > 40)         # đai đỏ → xanh chàm
        h[dai] = 112
    a[..., :3] = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB)
    Image.fromarray(a).save(f'{G}/xuong2n_b/{ten}.png', optimize=True)
print('xong')
