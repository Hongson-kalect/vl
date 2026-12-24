"""t302: bộ nét mực, giấy, mặt đường dùng chung cho giao diện và cảnh (the_gioi/190 §4.0 bản 8).
Chạy: PYTHONUTF8=1 python t302_net_muc_giao_dien.py [--ve]   (--ve gọi FLUX klein vẽ gốc, cần ComfyUI 8188; không có thì chỉ xử lý lại gốc). Ra: demo/xem/net/*.webp, gốc ở figure_lib/mau_2d/net_*.png."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); W = H + '/figure_lib/mau_2d'; O = os.path.normpath(H + '/../../demo/xem/net'); os.makedirs(O, exist_ok=True)
TR = ", black sumi ink on pure white background, isolated, high contrast, nothing else, no text, no seal"
V = {
 'net': ("one single wide horizontal chinese calligraphy brush stroke, thick solid black ink band with dry brush streaks and ragged bristle marks at the right end, straight, filling the width of the frame" + TR, 1280, 400),
 'gach': ("one single long thin horizontal ink brush line, slightly uneven thickness, dry brush texture, tapered at both ends" + TR, 1280, 256),
 'vong': ("one single enso zen circle, black ink brush ring drawn in one stroke with dry brush texture, centered, empty inside" + TR, 768, 768),
 'khung': ("an empty rectangular frame hand painted with a thin rough ink brush line, four sides close to the edges of the image, slightly crossing corners, empty inside" + TR, 1024, 768),
 'duong_dat': ("seamless flat top-down ground texture, pale beige packed dirt path painted with soft ink wash on rice paper, faint grey dry brush strokes and a few tiny pebbles, very low contrast, even tone, no objects, fills the entire frame", 1024, 1024),
 'giay': ("seamless flat texture of old handmade xuan rice paper, warm cream, subtle long fibres and faint uneven stains, very low contrast, evenly lit, no objects, fills the entire frame", 1024, 1024),
}
def muc(k, w):      # nền trắng -> trong suốt, mực giữ độ đậm nhạt
    m = Image.open(f'{W}/net_{k}.png').convert('L'); a = np.asarray(m).astype(np.float32); al = np.clip((232 - a) / 190, 0, 1) * (.8 if k in ('khung', 'vong') else .94); ys, xs = np.where(al > .15); b = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    im = Image.fromarray(np.dstack([np.full(a.shape + (3,), (34, 28, 23), np.uint8), (al * 255).astype(np.uint8)]), 'RGBA').crop(b); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); im.save(f'{O}/{k}.webp', quality=88); print(k, im.size)
def lat(k, mau, tron, s):      # mặt phẳng ghép không lộ mép và không đối xứng: khử loang lớn, rồi hoà mép với chính nó dời nửa khổ
    m = Image.open(f'{W}/net_{k}.png').convert('RGB').resize((s, s), Image.LANCZOS); a = np.asarray(m).astype(np.float32); lo = np.asarray(m.filter(ImageFilter.GaussianBlur(s // 16))).astype(np.float32); a = (a - lo) + (lo - lo.mean((0, 1))) * .2
    d = np.minimum(np.arange(s), np.arange(s)[::-1]) / s; d = np.clip(np.minimum(d[:, None], d[None]) / .22, 0, 1)[..., None]; d = d * d * (3 - 2 * d); r = np.roll(a, (s // 2, s // 2), (0, 1)); a = (a * d + r * (1 - d)) / np.sqrt(d * d + (1 - d) ** 2)
    Image.fromarray(np.clip(np.array(mau) + a * tron, 0, 255).astype(np.uint8)).save(f'{O}/{k}.webp', quality=84)
if __name__ == '__main__':
    if '--ve' in sys.argv:
        import comfy
        for i, (k, (p, w, h)) in enumerate(V.items()): comfy.gen(p, w, h, seed=30200 + i, steps=6).save(f'{W}/net_{k}.png')
    for k, w in (('net', 900), ('gach', 900), ('vong', 128), ('khung', 700)): muc(k, w)
    a = np.array(Image.open(O + '/net.webp')); a[..., :3] = (158, 44, 30); Image.fromarray(a).save(O + '/net_do.webp', quality=88)      # nét son
    lat('duong_dat', (219, 208, 182), .75, 768); lat('giay', (243, 236, 218), .34, 512)
    B = Image.new('RGB', (1500, 900), (240, 232, 212)); x = y = 0
    for k in V: m = Image.open(f'{O}/{k}.webp').convert('RGBA'); m.thumbnail((480, 290)); B.paste(m, (x, y), m); x += 500; y, x = (y + 300, 0) if x >= 1500 else (y, x)
    B.save(W + '/bang_net.jpg', quality=88)
