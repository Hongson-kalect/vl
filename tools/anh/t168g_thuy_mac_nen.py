"""t168g: bản đồ nền thủy mặc (bút lông, mực loãng, sương) vẽ bằng thủ tục từ mặt nạ t168.
Chuyển màu mềm theo vùng (không giật cục), biển đổi tông theo độ sâu + gợn sóng theo đường bờ.
Ra: the_gioi/ban_do/ban_do_nen.png (2048) + _xem.png.  Dùng: python t168g_thuy_mac_nen.py [seed]"""
import sys, json, math, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, distance_transform_edt, binary_dilation, binary_erosion

OUT = r'D:\Code\Game\the_gioi\ban_do'
seed = int(sys.argv[1]) if len(sys.argv) > 1 else 8
rng = np.random.default_rng(seed)
BIO = [b['id'] for b in json.load(open(r'D:\Code\Game\the_gioi\du_lieu\dia_hinh.json', encoding='utf8'))['sinh_thai']]
ids = np.asarray(Image.open(OUT + r'\dia_hinh_id.png'))
S = ids.shape[0]
Q = 2
B = S * Q
bid = lambda n: BIO.index(n)

# ---------------- 1. nền màu mềm ----------------
LAND_C = {'dong_bang': (214, 222, 182), 'thao_nguyen': (226, 214, 160), 'rung': (186, 202, 156), 'rung_ram': (160, 180, 138),
          'nui': (208, 200, 184), 'nui_tuyet': (238, 240, 241), 'bang_nguyen': (226, 232, 236), 'sa_mac': (236, 216, 168),
          'hoang_mac': (208, 184, 150), 'oc_dao': (178, 208, 170), 'nui_lua': (198, 176, 164), 'dam_lay': (172, 178, 142),
          'ho': (214, 222, 182), 'dao': (230, 218, 184)}
water_ids = [bid('hai'), bid('ven_bien'), bid('san_ho')]
water = np.isin(ids, water_ids)
land = ~water
lakes = ids == bid('ho')
cols = np.zeros(ids.shape + (3,), np.float32)
for k, c in LAND_C.items():
    cols[ids == bid(k)] = c
lm = land.astype(np.float32)
SIG = 30
num = np.stack([gaussian_filter(cols[..., c] * lm, SIG) for c in range(3)], -1)
den = gaussian_filter(lm, SIG)[..., None] + 1e-4
landcol = num / den
# nhấn nhẹ lại tông gốc để biên giới vùng vẫn đọc được (mềm, không cứng)
sharp = np.stack([gaussian_filter(cols[..., c] * lm, 9) for c in range(3)], -1) / (gaussian_filter(lm, 9)[..., None] + 1e-4)
landcol = 0.4 * landcol + 0.6 * sharp
# hồ / sông: nước trên đất
lk = gaussian_filter(lakes.astype(np.float32), 2.5)[..., None]
landcol = landcol * (1 - lk * 0.85) + np.array([160, 192, 210], np.float32) * lk * 0.85
# biển: đổi tông theo khoảng cách bờ
dcoast = distance_transform_edt(~(land & ~lakes))
t = np.clip(dcoast / 260.0, 0, 1)
t = t * t * (3 - 2 * t)
shallow = np.array([186, 208, 212], np.float32)
deep = np.array([100, 124, 148], np.float32)
seacol = shallow * (1 - t[..., None]) + deep * t[..., None]
# bãi san hô: sáng hơn
reef = gaussian_filter((ids == bid('san_ho')).astype(np.float32), 6)[..., None]
seacol = seacol * (1 - reef * 0.5) + np.array([200, 222, 216], np.float32) * reef * 0.5
wm = gaussian_filter((water & ~lakes).astype(np.float32), 1.6)[..., None]
base = landcol * (1 - wm) + seacol * wm


def fbm(sh, scales, amps):
    out = np.zeros(sh)
    for sc, a in zip(scales, amps):
        n = gaussian_filter(rng.standard_normal(sh), sc)
        out += n / n.std() * a
    return out


# loang thuỷ mặc: mảng sáng tối lớn + thớ giấy
blot = fbm(ids.shape, (90, 35, 12), (1.0, 0.7, 0.4))
fiber = gaussian_filter(rng.standard_normal(ids.shape), (0.6, 5)) * 2.0 + gaussian_filter(rng.standard_normal(ids.shape), (5, 0.6)) * 2.0
base = base * (1 + blot[..., None] * 0.022) + fiber[..., None] * 1.5
base[..., 2] -= 2
# bờ nhoè mực: tối nhẹ sát bờ phía biển
halo = np.exp(-dcoast / 14.0)[..., None] * wm
base = base * (1 - 0.10 * halo)
# gợn sóng: đường đồng mức theo khoảng cách bờ, mờ dần ra khơi
ph = (dcoast + fbm(ids.shape, (40, 14), (14, 5))) % 62
ripple = np.exp(-((ph - 31) ** 2) / 3.0) * np.exp(-dcoast / 220.0) * (water & ~lakes)
ripple = gaussian_filter(ripple, 0.7) * (0.5 + 0.5 * (fbm(ids.shape, (20,), (1.0,)) > 0))
base = base + ripple[..., None] * 26
img = Image.fromarray(base.clip(0, 255).astype(np.uint8)).convert('RGB').resize((B, B), Image.BICUBIC)

# ---------------- 2. lớp bút ----------------
wash = Image.new('L', (B, B), 0)    # mực loãng (bóng núi, tán cây)
ink = Image.new('L', (B, B), 0)     # nét mực đậm
soft = Image.new('L', (B, B), 0)    # nét khô / cun pháp
mist = Image.new('L', (B, B), 0)    # sương
foli = Image.new('L', (B, B), 0)    # chấm lá (mễ điểm)
red = Image.new('L', (B, B), 0)     # chu sa
dw, di, ds, dm, df, dr = (ImageDraw.Draw(x) for x in (wash, ink, soft, mist, foli, red))
fine = lambda v: v * Q


def brush(draw, pts, w, val=255, taper=0.6):
    """Nét bút: nội suy dọc đường, bề rộng thon hai đầu và dao động."""
    pts = np.array(pts, float) * Q
    seg = np.hypot(*np.diff(pts, axis=0).T)
    tot = seg.sum()
    n = max(4, int(tot / 1.2))
    cs = np.concatenate([[0], np.cumsum(seg)])
    tt = np.linspace(0, tot, n)
    xs = np.interp(tt, cs, pts[:, 0])
    ys = np.interp(tt, cs, pts[:, 1])
    u = tt / max(tot, 1e-6)
    prof = (np.sin(np.pi * u) ** taper) * (0.75 + 0.25 * np.sin(u * 17 + rng.uniform(0, 6)))
    for x, y, p in zip(xs, ys, prof):
        r = max(0.6, w * 1.5 * Q * p * 0.5)
        draw.ellipse([x - r, y - r, x + r, y + r], fill=val)


def poly(draw, pts, val):
    draw.polygon([(x * Q, y * Q) for x, y in pts], fill=val)


def blob(draw, x, y, rx, ry, val):
    draw.ellipse([(x - rx) * Q, (y - ry) * Q, (x + rx) * Q, (y + ry) * Q], fill=val)


def jit(p, a):
    return (p[0] + rng.uniform(-a, a), p[1] + rng.uniform(-a, a))


def ridge(a, b, s, n=4):
    """Đường sống núi gồ ghề từ a tới b."""
    pts = [a]
    for k in range(1, n):
        f = k / n
        pts.append((a[0] + (b[0] - a[0]) * f + rng.uniform(-0.12, 0.12) * s, a[1] + (b[1] - a[1]) * f + rng.uniform(-0.1, 0.1) * s))
    pts.append(b)
    return pts


def peak(x, y, s, snow=False, notch=False):
    pk = (x + rng.uniform(-0.1, 0.1) * s, y - rng.uniform(1.1, 1.5) * s)
    l = (x - s * rng.uniform(0.9, 1.2), y)
    r = (x + s * rng.uniform(0.9, 1.3), y + rng.uniform(-0.1, 0.1) * s)
    if notch:
        pk = (pk[0], pk[1] + 0.25 * s)
    lr, rr = ridge(l, pk, s), ridge(pk, r, s)
    # mực loãng: nửa phải đậm, nửa trái nhạt (nguồn sáng từ trái)
    poly(dw, [l, pk, r], 40 if snow else 90)
    poly(dw, [pk, r, (x + 0.15 * s, y)], 70 if snow else 190)
    brush(di, lr, 2.6, 235)
    brush(di, rr, 3.4, 245)
    if notch:
        brush(di, [(pk[0] - 0.35 * s, pk[1] - 0.05 * s), (pk[0], pk[1] + 0.12 * s), (pk[0] + 0.35 * s, pk[1] - 0.05 * s)], 2.4, 235)
    # cun pháp: nét khô chạy dọc sườn
    for _ in range(3 if snow else 5):
        f = rng.uniform(0.15, 0.85)
        sx = pk[0] + (r[0] - pk[0]) * f * 0.8 + rng.uniform(-0.1, 0.05) * s
        sy = pk[1] + (r[1] - pk[1]) * f * 0.8 + 0.2 * s
        brush(ds, [(sx, sy), (sx + rng.uniform(-0.1, 0.1) * s, sy + rng.uniform(0.18, 0.4) * s)], 2.2, 150 if snow else 210, taper=0.8)
    if snow:
        brush(di, [(pk[0] - 0.3 * s, pk[1] + 0.35 * s), (pk[0] - 0.1 * s, pk[1] + 0.22 * s), (pk[0] + 0.15 * s, pk[1] + 0.36 * s), (pk[0] + 0.35 * s, pk[1] + 0.25 * s)], 1.8, 170)
    blob(dm, x + 0.1 * s, y + 0.05 * s, 1.5 * s, 0.35 * s, 200)
    return pk


def mountain(x, y, s, snow=False):
    for dx, dy, k in ((-0.9, -0.35, 0.7), (1.0, -0.3, 0.65)):
        if rng.random() < 0.7:
            peak(x + dx * s, y + dy * s, s * k, snow)
    return peak(x, y, s, snow)


def volcano(x, y, s):
    pk = peak(x, y, s, notch=True)
    blob(dr, pk[0], pk[1] + 0.12 * s, 0.32 * s, 0.14 * s, 255)
    brush(dm, [(pk[0], pk[1] - 4), (pk[0] + 14, pk[1] - 28), (pk[0] - 6, pk[1] - 54), (pk[0] + 10, pk[1] - 80)], 14, 230, taper=0.5)
    for k in range(3):
        brush(dr, [(pk[0] + (k - 1) * 0.15 * s, pk[1] + 0.2 * s), (pk[0] + (k - 1) * 0.2 * s, pk[1] + 0.5 * s)], 2.4, 200, taper=0.9)


def tree(x, y, s, dark=False):
    brush(di, [(x, y + 0.5 * s), (x + rng.uniform(-0.1, 0.1) * s, y + 1.5 * s)], 2.0, 200, taper=0.5)
    for _ in range(7 if dark else 5):
        blob(df, x + rng.uniform(-1.1, 1.1) * s, y + rng.uniform(-0.8, 0.5) * s, rng.uniform(0.5, 0.9) * s, rng.uniform(0.28, 0.45) * s, 255 if dark else 190)
    blob(dw, x + 0.2 * s, y + 1.3 * s, 1.0 * s, 0.25 * s, 70)


def dune(x, y, s):
    brush(di, [(x - s, y), (x - 0.4 * s, y - 0.5 * s), (x + 0.3 * s, y - 0.2 * s), (x + s, y - 0.55 * s)], 2.0, 120, taper=0.8)
    poly(dw, [(x - s, y), (x - 0.4 * s, y - 0.5 * s), (x + 0.3 * s, y - 0.2 * s), (x + s, y - 0.55 * s), (x + s, y + 0.3 * s), (x - s, y + 0.3 * s)], 40)


def grass(x, y, s):
    for k in (-1, 0, 1):
        brush(ds, [(x + k * 0.5 * s, y), (x + k * 0.9 * s + rng.uniform(-2, 2), y - s)], 1.8, 200, taper=0.5)


def reed(x, y, s):
    for k in (-1, 0, 1):
        brush(di, [(x + k * 0.5 * s, y), (x + k * 0.6 * s + rng.uniform(-2, 2), y - 1.5 * s)], 1.8, 190, taper=0.5)
    brush(ds, [(x - 1.4 * s, y + 0.3 * s), (x + 1.4 * s, y + 0.3 * s)], 1.6, 190, taper=0.9)


def rocks(x, y, s):
    for dx, dy, k in ((0, 0, 1), (0.9, 0.2, 0.7), (-0.8, 0.25, 0.6)):
        poly(dw, [(x + dx * s - 0.8 * s * k, y + dy * s), (x + dx * s, y + dy * s - 0.8 * s * k), (x + dx * s + 0.8 * s * k, y + dy * s)], 150)
        brush(di, [(x + dx * s - 0.8 * s * k, y + dy * s), (x + dx * s, y + dy * s - 0.8 * s * k), (x + dx * s + 0.8 * s * k, y + dy * s)], 2.0, 210)


def palm(x, y, s):
    brush(di, [(x, y + s), (x + 0.2 * s, y)], 2.0, 220, taper=0.6)
    for a in (-1.0, -0.4, 0.4, 1.0):
        brush(df, [(x + 0.2 * s, y), (x + 0.2 * s + math.sin(a) * 1.1 * s, y - 0.2 * s + abs(a) * 0.5 * s)], 3.2, 255, taper=0.5)


def swirl(x, y, s):
    t = np.linspace(0, 1, 9)
    pts = [(x + s * (u * 2 - 1), y - 0.35 * s * math.sin(u * 2 * math.pi)) for u in t]
    brush(dm, pts, 2.4, 255, taper=0.8)


def scatter(biome, step, fn, margin, prob=1.0):
    bi = bid(biome)
    dist = distance_transform_edt(ids == bi)
    pts = []
    for gy in np.arange(margin, S - margin, step):
        for gx in np.arange(margin, S - margin, step):
            x = gx + rng.uniform(-0.9, 0.9) * step
            y = gy + rng.uniform(-0.9, 0.9) * step
            xi, yi = int(x), int(y)
            if 0 <= xi < S and 0 <= yi < S and ids[yi, xi] == bi and dist[yi, xi] > margin and rng.random() < prob:
                pts.append((x, y))
    for x, y in sorted(pts, key=lambda p: p[1]):
        fn(x, y)


u = lambda lo, hi: rng.uniform(lo, hi)
scatter('hai', 150, lambda x, y: swirl(x, y, u(22, 34)), 40, 0.5)
scatter('sa_mac', 52, lambda x, y: dune(x, y, u(24, 36)), 14, 0.85)
scatter('hoang_mac', 52, lambda x, y: rocks(x, y, u(14, 20)), 12)
scatter('thao_nguyen', 44, lambda x, y: grass(x, y, u(11, 16)), 10, 0.8)
scatter('dong_bang', 64, lambda x, y: grass(x, y, u(9, 12)), 10, 0.5)
scatter('dam_lay', 40, lambda x, y: reed(x, y, u(12, 16)), 8)
scatter('rung', 36, lambda x, y: tree(x, y, u(12, 17)), 10)
scatter('rung_ram', 30, lambda x, y: tree(x, y, u(12, 17), True), 8)
scatter('oc_dao', 36, lambda x, y: palm(x, y, u(14, 18)), 6)
scatter('dao', 70, lambda x, y: tree(x, y, u(10, 13)), 8, 0.6)
scatter('bang_nguyen', 140, lambda x, y: mountain(x, y, u(36, 46), True), 16, 0.9)
scatter('nui_tuyet', 128, lambda x, y: mountain(x, y, u(42, 56), True), 20)
scatter('nui', 84, lambda x, y: mountain(x, y, u(46, 62)), 18)
scatter('nui_lua', 80, lambda x, y: volcano(x, y, u(40, 52)), 14)

# ---------------- 3. hợp lớp ----------------
def soften(l, s):
    return np.asarray(l.filter(__import__('PIL.ImageFilter', fromlist=['x']).GaussianBlur(s)), np.float32) / 255


arr = np.asarray(img, np.float32)
w_l = soften(wash, 5.0)[..., None]
arr = arr * (1 - 0.55 * w_l) + np.array([66, 70, 78], np.float32) * 0.55 * w_l
f_l = soften(foli, 1.6)[..., None]
arr = arr * (1 - 0.72 * f_l) + np.array([66, 88, 66], np.float32) * 0.72 * f_l
m_l = soften(mist, 22.0)[..., None]
arr = arr * (1 - 0.55 * m_l) + 246 * 0.55 * m_l
ds_l = soften(soft, 1.0)[..., None]
arr = arr * (1 - 0.50 * ds_l) + np.array([50, 52, 56], np.float32) * 0.50 * ds_l
i_l = soften(ink, 0.9)[..., None]
arr = arr * (1 - 0.88 * i_l) + np.array([28, 30, 34], np.float32) * 0.88 * i_l
r_l = soften(red, 1.2)[..., None]
arr = arr * (1 - 0.9 * r_l) + np.array([196, 52, 36], np.float32) * 0.9 * r_l
# bờ bằng nét mực biến thiên đậm nhạt
landm = gaussian_filter((land & ~lakes).astype(np.float32), 1.5) > 0.5
ring = binary_dilation(landm, iterations=2) & ~binary_erosion(landm, iterations=1)
ringa = np.asarray(Image.fromarray((ring * 255).astype(np.uint8)).resize((B, B), Image.BILINEAR), np.float32) / 255
vary = (0.55 + 0.45 * np.asarray(Image.fromarray(((fbm(ids.shape, (30,), (1.0,)) > -0.2) * 255).astype(np.uint8)).resize((B, B)), np.float32) / 255)
ringa = gaussian_filter(ringa, 0.8) * vary * 0.8
arr = arr * (1 - ringa[..., None]) + np.array([34, 36, 40], np.float32) * ringa[..., None]
out = Image.fromarray(arr.clip(0, 255).astype(np.uint8)).resize((S, S), Image.LANCZOS)
out.save(OUT + r'\ban_do_nen.png')
out.resize((1024, 1024), Image.LANCZOS).save(OUT + r'\ban_do_nen_xem.png')
print('xong')
