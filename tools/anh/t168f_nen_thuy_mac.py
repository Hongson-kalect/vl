"""t168f: bản đồ nền thủy mặc PHẲNG, một phong cách duy nhất, vẽ bằng thủ tục từ mặt nạ t168
(không phụ thuộc mô hình AI nên không lệch nét giữa các mảng).
Ra: the_gioi/ban_do/ban_do_nen.png (2048) + _xem.png.  Dùng: python t168f_nen_thuy_mac.py [seed]"""
import sys, os, json, math, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, distance_transform_edt, binary_dilation, binary_erosion

OUT = r'D:\Code\Game\the_gioi\ban_do'
seed = int(sys.argv[1]) if len(sys.argv) > 1 else 5
rng = np.random.default_rng(seed)
BIO = [b['id'] for b in json.load(open(r'D:\Code\Game\the_gioi\du_lieu\dia_hinh.json', encoding='utf8'))['sinh_thai']]
ids = np.asarray(Image.open(OUT + r'\dia_hinh_id.png'))
S = ids.shape[0]
Q = 2  # siêu mẫu khi vẽ nét
WASH = {'hai': (104, 128, 150), 'ven_bien': (176, 200, 208), 'dong_bang': (216, 224, 186), 'thao_nguyen': (224, 214, 164),
        'rung': (184, 200, 156), 'rung_ram': (156, 178, 136), 'nui': (204, 198, 184), 'nui_tuyet': (240, 242, 243),
        'bang_nguyen': (228, 233, 236), 'sa_mac': (234, 216, 172), 'hoang_mac': (208, 184, 152), 'oc_dao': (176, 208, 172),
        'nui_lua': (196, 176, 166), 'dam_lay': (172, 178, 144), 'ho': (156, 188, 208), 'dao': (228, 216, 182),
        'san_ho': (190, 216, 214)}
pal = np.array([WASH[b] for b in BIO], np.float32)


def fbm(sh, scales, amps):
    t = np.zeros(sh)
    for sc, a in zip(scales, amps):
        t += gaussian_filter(rng.standard_normal(sh), sc) * a * sc ** 0.5
    return t


# 1. nền phẳng: màu theo vùng, mép mềm, loang nhẹ
base = pal[ids]
base = np.stack([gaussian_filter(base[..., c], 3) for c in range(3)], -1)
mott = fbm(ids.shape, (30, 10), (1.0, 0.5))
mott = mott / np.abs(mott).max()
base = base * (1 + mott[..., None] * 0.04)
edge = np.hypot(*np.gradient(gaussian_filter(base.mean(-1), 2)))
edge = gaussian_filter(edge, 3)
edge = (edge / np.percentile(edge, 99.5)).clip(0, 1)
base = base * (1 - 0.10 * edge[..., None])
paper = gaussian_filter(rng.standard_normal(ids.shape), 1.2) * 3 + fbm(ids.shape, (80,), (0.5,)) * 0.8
base = base + paper[..., None]
base[..., 2] -= 3
img = Image.fromarray(base.clip(0, 255).astype(np.uint8)).convert('RGB')

# 2. nét mực ở siêu mẫu
big = img.resize((S * Q, S * Q), Image.BICUBIC)
ov = Image.new('RGBA', big.size, (0, 0, 0, 0))
d = ImageDraw.Draw(ov, 'RGBA')
INK = (38, 40, 44)
W = 3.0 * Q  # độ dày nét chuẩn dùng chung


def L(pts, w=W, a=200, col=INK):
    d.line([(x * Q, y * Q) for x, y in pts], fill=col + (a,), width=max(1, int(w)), joint='curve')


def ell(cx, cy, rx, ry, col, a):
    d.ellipse([(cx - rx) * Q, (cy - ry) * Q, (cx + rx) * Q, (cy + ry) * Q], fill=col + (a,))


USED = ('nui', 'nui_tuyet', 'nui_lua', 'rung', 'rung_ram', 'sa_mac', 'thao_nguyen', 'dong_bang', 'dam_lay', 'hoang_mac',
        'oc_dao', 'dao', 'bang_nguyen', 'hai', 'ven_bien')
dist = {b: distance_transform_edt(ids == BIO.index(b)) for b in USED}


def mountain(x, y, s, kind):
    j = lambda: rng.uniform(-0.12, 0.12) * s
    pk = (x + j(), y - 1.15 * s)
    l = (x - s, y)
    r = (x + 1.1 * s, y + j() * 0.5)
    fill = (250, 250, 250) if kind == 'snow' else (176, 168, 156)
    d.polygon([(l[0] * Q, l[1] * Q), (pk[0] * Q, pk[1] * Q), (r[0] * Q, r[1] * Q)], fill=fill + (150 if kind == 'snow' else 120,))
    L([l, (x - 0.4 * s, y - 0.55 * s), pk, (x + 0.35 * s, y - 0.5 * s), r])
    if kind == 'snow':
        L([(pk[0] - 0.25 * s, pk[1] + 0.3 * s), (pk[0], pk[1] + 0.18 * s), (pk[0] + 0.25 * s, pk[1] + 0.32 * s)], a=150)
    else:
        for k in range(4):
            t = 0.2 + 0.18 * k
            L([(pk[0] + 0.05 * s, pk[1] + 0.2 * s + t * s * 0.9), (pk[0] + (0.2 + t) * s, pk[1] + 0.2 * s + t * s * 1.1)], w=W * 0.6, a=120)
    return pk


def volcano(x, y, s):
    pk = mountain(x, y, s, 'rock')
    ell(pk[0], pk[1] + 0.05 * s, 0.3 * s, 0.14 * s, (200, 60, 40), 230)
    L([(pk[0], pk[1] - 4), (pk[0] + 3, pk[1] - 10), (pk[0] - 2, pk[1] - 16)], w=W * 0.7, a=110)


def tree(x, y, s, dark=0):
    c = (74, 92, 70) if dark else (96, 118, 88)
    for dx, dy in ((0, 0), (-0.6, 0.4), (0.6, 0.4)):
        ell(x + dx * s, y + dy * s, 0.8 * s, 0.7 * s, c, 150)
    L([(x, y + 0.6 * s), (x, y + 1.3 * s)], w=W * 0.8, a=150)


def dune(x, y, s):
    L([(x - s, y), (x - 0.3 * s, y - 0.5 * s), (x + 0.4 * s, y - 0.1 * s), (x + s, y - 0.4 * s)], w=W * 0.8, a=120, col=(120, 100, 70))


def grass(x, y, s):
    for k in (-1, 0, 1):
        L([(x + k * 0.6 * s, y), (x + k * 0.9 * s, y - s)], w=W * 0.7, a=120, col=(100, 100, 60))


def reed(x, y, s):
    for k in (-1, 0, 1):
        L([(x + k * 0.5 * s, y), (x + k * 0.6 * s, y - 1.4 * s)], w=W * 0.7, a=140, col=(70, 76, 54))
    L([(x - s, y + 0.2 * s), (x + s, y + 0.2 * s)], w=W * 0.7, a=110, col=(90, 110, 100))


def rocks(x, y, s):
    ell(x, y, 0.7 * s, 0.45 * s, (120, 100, 80), 130)
    L([(x - 0.7 * s, y), (x, y - 0.5 * s), (x + 0.7 * s, y)], w=W * 0.7, a=130)


def wave(x, y, s):
    L([(x - s, y), (x - 0.5 * s, y - 0.4 * s), (x, y), (x + 0.5 * s, y - 0.4 * s), (x + s, y)], w=W * 0.7, a=110, col=(210, 225, 235))


def palm(x, y, s):
    L([(x, y + s), (x + 0.2 * s, y)], w=W * 0.8, a=170)
    for a in (-0.9, -0.3, 0.3, 0.9):
        L([(x + 0.2 * s, y), (x + 0.2 * s + math.sin(a) * s, y - 0.3 * s + abs(a) * 0.5 * s)], w=W * 0.7, a=170, col=(60, 100, 70))


def scatter(biome, step, fn, margin, jit=0.9, prob=1.0):
    pts = []
    bi = BIO.index(biome)
    for gy in np.arange(margin, S - margin, step):
        for gx in np.arange(margin, S - margin, step):
            x = gx + rng.uniform(-jit, jit) * step
            y = gy + rng.uniform(-jit, jit) * step
            xi, yi = int(x), int(y)
            if 0 <= xi < S and 0 <= yi < S and ids[yi, xi] == bi and dist[biome][yi, xi] > margin and rng.random() < prob:
                pts.append((x, y))
    for x, y in sorted(pts, key=lambda p: p[1]):
        fn(x, y)


sz = lambda lo, hi: rng.uniform(lo, hi) * 1.7
scatter('hai', 92, lambda x, y: wave(x, y, sz(14, 20)), 20, prob=1.0)
scatter('ven_bien', 94, lambda x, y: wave(x, y, sz(10, 14)), 8, prob=0.6)
scatter('sa_mac', 54, lambda x, y: dune(x, y, sz(16, 24)), 14, prob=0.8)
scatter('hoang_mac', 48, lambda x, y: rocks(x, y, sz(10, 14)), 10, prob=0.8)
scatter('thao_nguyen', 48, lambda x, y: grass(x, y, sz(8, 11)), 10, prob=0.75)
scatter('dong_bang', 73, lambda x, y: grass(x, y, sz(7, 9)), 10, prob=0.45)
scatter('dam_lay', 42, lambda x, y: reed(x, y, sz(8, 11)), 8, prob=1.0)
scatter('rung', 35, lambda x, y: tree(x, y, sz(7, 10)), 8, prob=1.0)
scatter('rung_ram', 27, lambda x, y: tree(x, y, sz(7, 10), 1), 8, prob=0.95)
scatter('oc_dao', 33, lambda x, y: palm(x, y, sz(10, 13)), 6, prob=1.0)
scatter('dao', 58, lambda x, y: tree(x, y, sz(7, 9)), 8, prob=0.5)
scatter('bang_nguyen', 126, lambda x, y: mountain(x, y, sz(16, 22), 'snow'), 14, prob=0.8)
scatter('nui_tuyet', 126, lambda x, y: mountain(x, y, sz(20, 28), 'snow'), 18, prob=1.0)
scatter('nui', 58, lambda x, y: mountain(x, y, sz(20, 30), 'rock'), 16, prob=1.0)
scatter('nui_lua', 50, lambda x, y: volcano(x, y, sz(20, 28)), 14, prob=1.0)

# bờ biển bằng nét mực
water = np.isin(ids, [BIO.index('hai'), BIO.index('ven_bien'), BIO.index('san_ho')])
land = ~water | (ids == BIO.index('dao'))
land = gaussian_filter(land.astype(float), 1.5) > 0.5
ring = binary_dilation(land, iterations=2) & ~binary_erosion(land, iterations=1)
rim = Image.fromarray((ring * 255).astype(np.uint8)).resize(big.size, Image.BILINEAR)
rim_a = np.asarray(rim, float) / 255 * 0.75
res = Image.alpha_composite(big.convert('RGBA'), ov).convert('RGB')
arr = np.asarray(res, float)
arr = arr * (1 - rim_a[..., None]) + np.array(INK, float) * rim_a[..., None]
out = Image.fromarray(arr.clip(0, 255).astype(np.uint8)).resize((S, S), Image.LANCZOS)
out.save(OUT + r'\ban_do_nen.png')
out.resize((1024, 1024), Image.LANCZOS).save(OUT + r'\ban_do_nen_xem.png')
print('xong')
