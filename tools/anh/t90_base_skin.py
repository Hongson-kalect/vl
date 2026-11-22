"""Đổi màu da các mặt base về MỘT màu da đồng nhất, ấm tự nhiên hơn (giữ nét mực, bóng, loang): vùng da = trong hình bóng thân (_cut.png), sáng, ít bão hòa; kéo màu về TARGET nhân theo độ sáng.
-> base_pick_v2/<mã>.png và <mã>_cut.png (bản gốc base_pick/ giữ nguyên). Dùng: python t90_base_skin.py [#hex]"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
D = os.path.dirname(os.path.abspath(__file__)); SRC = D + '/base_pick'; OUT = D + '/base_pick_v2'; os.makedirs(OUT, exist_ok=True)
CODES = ['f01_tron', 'f02_vuong', 'f03_tim', 'f04_dai', 'f08_day']; TARGET = '#f7e8dc'
def skin_weight(rgb, alpha):
    mx, mn = rgb.max(2), rgb.min(2); sat = (mx - mn) / (mx + 1e-6); lum = rgb.mean(2)
    w = np.clip((lum - 150) / 40, 0, 1) * np.clip((0.22 - sat) / 0.12, 0, 1) * (alpha > 0.4)       # da: sáng, ít bão hòa; nét mực tối và giấy ngoài hình bóng thì bỏ
    return ndi.gaussian_filter(w, 0.7)
def recolor(path_img, path_cut, target):
    a = np.asarray(Image.open(path_img).convert('RGB')).astype(float); cut = np.asarray(Image.open(path_cut).convert('RGBA')).astype(float); w = skin_weight(a, cut[..., 3] / 255)
    sel = w > 0.5; mean = a[sel].mean(0); tgt = np.array([int(target[i:i + 2], 16) for i in (1, 3, 5)], float); k = tgt / mean            # nhân để giữ bóng
    out = a * (1 - w[..., None]) + np.clip(a * k, 0, 255) * w[..., None]
    c = cut[..., :3]; cw = skin_weight(c, cut[..., 3] / 255); cout = c * (1 - cw[..., None]) + np.clip(c * k, 0, 255) * cw[..., None]; cut2 = np.dstack([cout, cut[..., 3]])
    return Image.fromarray(out.astype(np.uint8), 'RGB'), Image.fromarray(cut2.astype(np.uint8), 'RGBA'), mean
if __name__ == '__main__':
    t = sys.argv[1] if len(sys.argv) > 1 else TARGET
    for c in CODES:
        im, cut, mean = recolor(f'{SRC}/{c}.png', f'{SRC}/{c}_cut.png', t); im.save(f'{OUT}/{c}.png'); cut.save(f'{OUT}/{c}_cut.png'); print(c, 'da cu', '#%02x%02x%02x' % tuple(int(v) for v in mean), '->', t)
