"""Dọn ảnh game/art: cắt viền giấy ảnh nền (-> 1296x720), xoá vạch ghép giấy bản đồ lớn và con dấu đỏ bản đồ trong thành,
cắt ảnh bên trong địa điểm về 16:9 bỏ chữ ký/dấu ở rìa. Giữ bản gốc ở *_full.png / in_<id>_<n>.png. Chạy lại được."""
import os, shutil, numpy as np
from PIL import Image
from scipy import ndimage as ndi
ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'art')
def P(n): return os.path.join(ART, n)
# ---- nền
for k in ('world', 'town'):
    full = P(f'bg_{k}_full.png')
    if not os.path.exists(full): shutil.copy(P(f'bg_{k}.png'), full)
    a = np.asarray(Image.open(full).convert('RGB')).astype(float)
    if k == 'world':    # vạch ghép giấy dọc quanh x=678: nội suy ngang qua vùng 672..686
        x0, x1 = 672, 686
        for i, x in enumerate(range(x0 + 1, x1)): t = (x - x0) / (x1 - x0); a[:, x] = a[:, x0] * (1 - t) + a[:, x1] * t
    if k == 'town':     # con dấu đỏ còn sót: tìm điểm đỏ ở góc dưới phải rồi vá bằng mảnh nền kề bên trái
        red = (a[..., 0] > 140) & (a[..., 1] < 120) & (a[..., 2] < 120); red[:500] = False; red[:, :1100] = False
        if red.sum() > 30:
            ys, xs = np.where(red); y0, y1, xa, xb = ys.min() - 14, ys.max() + 14, xs.min() - 14, xs.max() + 14; sh = (xb - xa) + 6
            patch = a[y0:y1, xa - sh:xb - sh].copy(); w = np.ones((y1 - y0, xb - xa)); w[:, :8] = np.linspace(0, 1, 8); w[:, -8:] = np.minimum(w[:, -8:], np.linspace(1, 0, 8)); w[:8] = np.minimum(w[:8], np.linspace(0, 1, 8)[:, None]); w[-8:] = np.minimum(w[-8:], np.linspace(1, 0, 8)[:, None])
            a[y0:y1, xa:xb] = a[y0:y1, xa:xb] * (1 - w[..., None]) + patch * w[..., None]; print('vá dấu đỏ', red.sum(), 'điểm')
    out = np.clip(a, 0, 255).astype(np.uint8)[24:744, 24:1320].astype(float)
    Image.fromarray(out.astype(np.uint8)).save(P(f'bg_{k}.png')); print('nền', k, '1296x720')
# ---- ảnh bên trong (bản đã chọn)
PICK = {'nha': 2, 'cho': 2, 'tuu_lau': 2, 'y_quan': 2, 'vo_quan': 2, 'lo_ren': 2, 'nha_mon': 2, 'trieu_phu': 1, 'mieu': 2, 'cong_thanh': 2, 'rung': 12, 'mo': 1, 'trai': 2}
for k, i in PICK.items():
    im = Image.open(P(f'in_{k}_{i}.png')).convert('RGB'); W, H = im.size; mx = int(W * 0.07); w2 = W - 2 * mx; h2 = round(w2 * 9 / 16); my = (H - h2) // 2
    im.crop((mx, my, mx + w2, my + h2)).save(P(f'in_{k}.png'))
print('xong ảnh bên trong', len(PICK))  # LƯU Ý: chạy lại art_fix.py thì phải chạy tiếp art_inpaint_seal.py để xoá dấu ở bg_town
