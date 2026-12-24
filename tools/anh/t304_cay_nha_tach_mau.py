"""t304: cây mảng xanh ít nét + nhà bớt nét, mái xanh chàm, cho phố bản 10 (the_gioi/190 §4.0a6).
--ve: vẽ cây bằng FLUX klein (ComfyUI 8188). Sau đó chạy bằng D:/AI/thu-see-through/venv/Scripts/python (cần cv2) để tách nền cây và xử lý nhà x_* → n_*."""
import os, sys, glob
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
import numpy as np
from PIL import Image
W = H + '/figure_lib/mau_2d'; O = os.path.normpath(H + '/../../demo/xem/hinh2d')
K = ", soft flat green watercolor wash, very few ink lines, loose simple shapes, chinese painting style, isolated on pure white background, full tree visible with trunk base at the bottom, no ground, no shadow, no text, no seal"
CAY = {'tung': "one old pine tree with layered cloud-like clumps of deep green needles", 'lieu': "one weeping willow tree with soft light green hanging branches", 'tre': "one small clump of green bamboo", 'tron': "one round leafy broad tree with fresh green foliage", 'dao': "one peach tree covered with soft pink blossoms", 'bui': "two low round green bushes"}
if '--ve' in sys.argv:
    import comfy
    for i, (k, p) in enumerate(CAY.items()): comfy.gen(p + K, 768, 768, seed=30400 + i, steps=6).convert('RGB').save(f'{W}/cay_{k}.png')
    sys.exit()
import cv2
B = Image.new('RGB', (1600, 1000), (221, 211, 184)); x = y = 0
def dan(m, c=190):
    global x, y
    m = m.copy(); m.thumbnail((c, c)); B.paste(m, (x, y), m); x += 200
    if x >= 1600: x = 0; y += 200
for k in CAY:
    a = np.asarray(Image.open(f'{W}/cay_{k}.png').convert('RGB')).astype(np.float32); al = np.clip((250 - a.min(2)) / 46, 0, 1); c = np.clip((a - 255 * (1 - al[..., None])) / np.maximum(al[..., None], .05), 0, 255); h = cv2.cvtColor(c.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32); h[..., 1] = np.clip(h[..., 1] * 1.05, 0, 255); c = cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2RGB)
    ys, xs = np.where(al > .3); m = Image.fromarray(np.dstack([c, (al * 255).astype(np.uint8)])).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); m.thumbnail((360, 360), Image.LANCZOS); m.save(f'{O}/c_{k}.webp', quality=88); dan(m)
for f in sorted(glob.glob(O + '/x_*.webp')):
    m = np.asarray(Image.open(f).convert('RGBA')); rgb = m[..., :3].copy(); al = m[..., 3]; bg = rgb.copy(); bg[al < 8] = 235
    s = bg
    for _ in range(3): s = cv2.bilateralFilter(s, 9, 60, 5)                       # gộp nét nhỏ
    g = cv2.cvtColor(bg, cv2.COLOR_RGB2GRAY).astype(np.float32); lo = cv2.GaussianBlur(g, (0, 0), 7); hsv = cv2.cvtColor(s, cv2.COLOR_RGB2HSV).astype(np.float32); sat = cv2.GaussianBlur(hsv[..., 1], (0, 0), 3)
    mai = np.clip((205 - lo) / 50, 0, 1) * np.clip((62 - sat) / 28, 0, 1)      # mảng xám tối = mái ngói
    l = cv2.GaussianBlur(cv2.cvtColor(s, cv2.COLOR_RGB2GRAY), (0, 0), 1.2).astype(np.float32); t = np.clip((l - 40) / 170, 0, 1)[..., None]; cham = np.array([52, 70, 88]) * (1 - t) + np.array([146, 166, 178]) * t
    r = s.astype(np.float32); r = r * (1 - mai[..., None]) + cham * mai[..., None]; net = np.clip((95 - g) / 70, 0, 1)[..., None] * (.55 - .3 * mai[..., None]); r = r * (1 - net) + np.array([38, 32, 28]) * net
    n = Image.fromarray(np.dstack([np.clip(r, 0, 255).astype(np.uint8), al])); n.save(f.replace(os.sep, '/').replace('/x_', '/n_'), quality=88); dan(n)
B.save(W + '/bang_nha_moi.jpg', quality=88)
