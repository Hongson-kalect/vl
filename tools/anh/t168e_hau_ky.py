"""t168e: hậu kỳ thủy mặc: ép tông biển theo mặt nạ (biển sâu mực đậm, ven bờ nhạt), viền bờ mực, hạt giấy."""
import sys, os, json, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, sobel
OUT = r'D:\Code\Game\the_gioi\ban_do'; seed = sys.argv[1] if len(sys.argv) > 1 else '31'
im = np.asarray(Image.open(OUT + rf'\ban_do_thuy_mac_{seed}.png'), float)
BIO = [b['id'] for b in json.load(open(r'D:\Code\Game\the_gioi\du_lieu\dia_hinh.json', encoding='utf8'))['sinh_thai']]
ids = np.asarray(Image.open(OUT + r'\dia_hinh_id.png'))
def m(*names, s=6): return gaussian_filter(np.isin(ids, [BIO.index(n) for n in names]).astype(float), s)[..., None]
deep, shal, reef = m('hai'), m('ven_bien', s=8), m('san_ho', s=8)
rng = np.random.default_rng(3)
wave = gaussian_filter(rng.standard_normal(ids.shape), 5)[..., None] * 18
lum = im.mean(-1, keepdims=True)
deep_c = np.array([62, 78, 96.]) + wave - (255 - lum) * 0.15
shal_c = np.array([176, 196, 204.]) + wave * 0.5
reef_c = np.array([196, 214, 210.]) + wave * 0.4
out = im * (1 - deep) + deep_c * deep
out = out * (1 - shal) + (0.55 * shal_c + 0.45 * np.minimum(out, shal_c + 30)) * shal
out = out * (1 - reef * 0.7) + reef_c * reef * 0.7
# băng/tuyết bị mô hình vẽ nhầm thành biển: kéo về tông giấy lạnh, giữ 40% tương phản
cold = m('bang_nguyen', 'nui_tuyet', s=5)
out = out * (1 - cold) + (np.array([232, 236, 238.]) - (np.array([232, 236, 238.]) - out) * 0.4) * cold
# viền bờ mực
land = 1 - m('hai', 'ven_bien', s=3)[..., 0]
g = np.hypot(sobel(land, 0), sobel(land, 1)); g = gaussian_filter(g, 1.2); g = (g / g.max()).clip(0, 1)[..., None]
out = out * (1 - 0.55 * g) + np.array([30, 30, 34.]) * 0.55 * g
# hạt giấy ấm
paper = gaussian_filter(rng.standard_normal(ids.shape), 1.5)[..., None] * 6
out = out + paper; out[..., 2] -= 4
Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(OUT + r'\ban_do_thuy_mac.png')
Image.fromarray(out.clip(0, 255).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS).save(OUT + r'\ban_do_thuy_mac_xem.png')
