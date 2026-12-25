"""blender -b tai/tnam.blend -P lam_c.py -- nam ra_ao.glb
Hướng C (ít mặt, mảng phẳng): quần áo dựng thẳng bằng ống nhiều cạnh quanh xương, không quét từ ảnh. Màu ghi vào từng mặt (COLOR_0), không ảnh."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_chung import *
RA = sys.argv[sys.argv.index('--') + 2]; L = Luoi()

# ---- thân áo
def wthan(p):   # trọng số thân theo độ cao; vai kéo thêm xương vai
    z = p[2]; m = [('Hips', P['Hips'][2]), ('Spine', (P['Spine'][2] + P['Spine1'][2]) / 2), ('Spine1', (P['Spine1'][2] + P['Spine2'][2]) / 2), ('Spine2', P['Spine2'][2] + .07)]; w = {}
    zs = [b for _, b in m]
    for i, (n, _) in enumerate(m): w[n] = float(np.interp(z, zs, np.eye(4)[i]))
    k = kep((abs(p[0]) - .10) / .12) * kep((z - 1.28) / .08) * .6 * w['Spine2']
    if k > 0: w['Spine2'] -= k; w[('Left' if p[0] > 0 else 'Right') + 'Shoulder'] = k
    return w
zc = P['Neck'][2]; hz = P['Hips'][2]; vr = P['LeftArm'][0]; zv = P['LeftArm'][2]
if nu: T = [(hz + .04, .124, .092, .0), (hz + .13, .128, .098, .0), (hz + .21, .134, .104, -.002), (zv - .10, .152, .122, -.004), (zv - .02, .166, .104, .012), (zv + .03, .150, .068, .026), (zc - .005, .070, .058, .026)]
else: T = [(hz + .04, .150, .108, .0), (hz + .12, .160, .116, .002), (hz + .22, .168, .120, .006), (zv - .10, .188, .128, .012), (zv - .01, .205, .114, .026), (zv + .040, .186, .080, .036), (zc + .005, .082, .066, .034)]
TN = Luoi(); NT = 12
vt = [tron((0, y, z), *NG, a, b, NT, wthan, 2.5) for z, a, b, y in T]
TN.ong(vt, lambda i, j: (MAU['ao'], .92 + .02 * i), (False, False)); bvh = BVHTree.FromPolygons(TN.v, TN.f)
L.ong(vt, lambda i, j: (MAU['da'], .85) if i == 5 and j == 2 else (MAU['ao'], .90 + .025 * i), (False, False))
def len_mat(x, z, cao):   # điểm trên mặt áo nhìn từ trước, nhô ra `cao`
    h = bvh.ray_cast(Vector((x, -1, z)), Vector((0, 1, 0)))
    if h[0] is None: q, n, *_ = bvh.find_nearest(Vector((x, -.05, z))); return np.array(q) + np.array(n) * cao
    n = np.array(h[1]); n = n if n[1] < 0 else -n; return np.array(h[0]) + n * cao
def dai_ao(D, rong, cao, mau, k=1.0):   # nẹp cổ: dải dày chạy theo đường D (x, z) hoặc điểm 3D, ôm mặt áo
    D = np.array(D, float); R = np.array(rong if isinstance(rong, (list, tuple)) else [rong] * len(D), float); q_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(D, axis=0), axis=1))]; t_ = np.linspace(0, q_[-1], max(3, round(q_[-1] / .028)))   # chia dày cho khỏi chìm dưới ngực
    D = [np.array([np.interp(x, q_, D[:, 0]), np.interp(x, q_, D[:, 1])]) for x in t_]; rong = list(np.interp(t_, q_, R)); I = []
    for i, d in enumerate(D):
        t = D[min(i + 1, len(D) - 1)] - D[max(i - 1, 0)]; t = t / np.linalg.norm(t); n = np.array([-t[1], t[0]]); r = rong[i] if isinstance(rong, (list, tuple)) else rong
        a, b = d + n * r / 2, d - n * r / 2; a0, b0, a1, b1 = len_mat(*a, -.004), len_mat(*b, -.004), len_mat(*a, cao), len_mat(*b, cao); I.append([L.dinh(q, wthan(q)) for q in (a0, a1, b1, b0)])
    for p, q in zip(I, I[1:]):
        for j in range(3): L.mat((p[j], q[j], q[j + 1], p[j + 1]), mau, k * (1 if j == 1 else .8))
cr = .062 if nu else .076; zt = zc - .004; zd = hz + .10; giua = zv - .15; rg = .050 if nu else .062   # cổ áo: từ hai bên cổ xuống giữa bụng, bên trái đè bên phải
HV = [[(lambda q: L.dinh(q, wthan(q)))(len_mat(x * (cr * .95 * (1 - t) + .004), zt - .02 - (zt - .02 - giua) * t, .004)) for x in (-1, -.33, .33, 1)] for t in np.linspace(0, 1, 7)]   # khoảng da chữ V
for a, b in zip(HV, HV[1:]): [L.mat((a[c], b[c], b[c + 1], a[c + 1]), MAU['da'], [.9, 1, .9][c]) for c in range(3)]
dai_ao([(-cr, zt), (-cr * .86, zt - .06), (-.012, giua - .01), (.022, giua - .055)], [rg * .8, rg, rg, rg], .009, MAU['co'], .84)
dai_ao([(cr, zt), (cr * .86, zt - .06), (.004, giua - .01), (-.050, zd)], [rg * .8, rg, rg * 1.05, rg * 1.1], .016, MAU['co'])
# gáy: vành cổ đứng
vg = [tron((0, .030, zc - .035), *NG, cr + .022, cr + .012, 12, wthan, 2.2), tron((0, .026, zc + .030), *NG, cr + .004, cr - .002, 12, wthan, 2.2), tron((0, .026, zc + .026), *NG, cr - .008, cr - .014, 12, wthan, 2.2), tron((0, .030, zc - .03), *NG, cr - .01, cr - .016, 12, wthan, 2.2)]
I = [[L.dinh(p, w) for p, w in zip(ps, ws)] for ps, ws in vg]
for i in range(3):
    for j in range(12):
        if vg[1][0][j][1] < -.012 and vg[1][0][(j + 1) % 12][1] < -.012: continue   # chừa trước cổ
        L.mat((I[i][j], I[i][(j + 1) % 12], I[i + 1][(j + 1) % 12], I[i + 1][j]), MAU['co'], .95)

# ---- tay áo + băng tay
for s, sg in (('Left', 1), ('Right', -1)):
    A, B_, C = P[s + 'Arm'], P[s + 'ForeArm'], P[s + 'Hand']; d1, d2 = B_ - A, C - B_; l1, l2 = np.linalg.norm(d1), np.linalg.norm(d2); u1, u2 = d1 / l1, d2 / l2; k = .84 if nu else 1
    def wtay(p, A=A, B_=B_, u1=u1, u2=u2, s=s):
        t = (p - B_).dot((u1 + u2) / 2); f = kep(.5 + t / .09); v = kep(.5 - (p - A).dot(u1) / .10); w = {s + 'ForeArm': f, s + 'Arm': (1 - f) * (1 - v), s + 'Shoulder': (1 - f) * v * .75, 'Spine2': (1 - f) * v * .25}; return w
    M = [(A - u1 * .05 + np.array([-sg * .03, 0, -.03]), u1, .052, .066), (A + u1 * .03 + np.array([0, 0, -.012]), u1, .074, .080), (A + d1 * .55, u1, .076, .082), (B_ - u1 * .01, (u1 + u2) / 2, .088, .094), (B_ + d2 * .24, u2, .094, .102), (B_ + d2 * .36, u2, .078, .084)]
    vg = []
    for i, (c, u, a, b) in enumerate(M): ax, ay = khung(u); vg.append(tron(c, ax, ay, a * k, b * k, 8, wtay, 2.2, .5, None))
    ax, ay = khung(u2); vg.append(tron(B_ + d2 * .345, ax, ay, .056 * k, .060 * k, 8, wtay, 2.2))   # gấp mép vào trong
    L.ong(vg, lambda i, j: (MAU['ao'], [1.0, 1.0, .96, .92, .80, .5][i] * (1.05 if j in (1, 2, 5, 6) else .93)))
    wc = {s + 'ForeArm': 1}; vb = [tron(B_ + d2 * t, ax, ay, r * k, r * k * 1.06, 8, wc, 2.2, .5 + i * .18) for i, (t, r) in enumerate([(.30, .070), (.37, .074), (.44, .064), (.445, .056), (.58, .0535), (.585, .050), (.72, .048), (.725, .0455), (.86, .043), (.865, .041), (.98, .0395)])]
    L.ong(vb, lambda i, j: (MAU['co'], .92) if i < 3 else (MAU['bang'], 1.0 if i % 2 == 0 else .75))

# ---- quần + giày
for s, sg in (('Left', 1), ('Right', -1)):
    A, B_, C, T_ = P[s + 'UpLeg'], P[s + 'Leg'], P[s + 'Foot'], P[s + 'ToeBase']; d1, d2 = B_ - A, C - B_; u1, u2 = d1 / np.linalg.norm(d1), d2 / np.linalg.norm(d2); k = .92 if nu else 1
    def wchan(p, A=A, B_=B_, u=(u1 + u2) / 2, s=s, sg=sg):
        f = kep(.5 + (p - B_).dot(u) / .14); h = kep(.5 + (p[2] - A[2] + .03) / .14) * kep(1.15 - (p[0] * sg) / .2); return {s + 'Leg': f, s + 'UpLeg': (1 - f) * (1 - h), 'Hips': (1 - f) * h}
    M = [(A + np.array([-sg * .016, 0, .03]), .058, .076), (A - np.array([0, 0, .07]), .082, .092), (A + d1 * .5, .094, .104), (B_ + d2 * .02, .098, .104), (B_ + d2 * .36, .112, .118), (B_ + d2 * .50, .104, .112), (B_ + d2 * .57, .064, .070)]
    ax, ay = khung(u2); f_ = np.array([0, -1., 0]); vg = [tron(c, np.array([1., 0, 0]), f_, a * k, b * k, 8, wchan, 2.2, .5, None) for i, (c, a, b) in enumerate(M)]
    L.ong(vg, lambda i, j: (MAU['quan'], [.8, .85, .95, 1, .78, .6][i]))
    wl = {s + 'Leg': 1}; vb = [tron(B_ + d2 * t, np.array([1., 0, 0]), f_, r * k, r2 * k, 8, wl, 2.2) for t, r, r2 in [(.52, .058, .066), (.60, .066, .073), (.66, .064, .070), (.67, .058, .064), (.86, .050, .056)]]
    vb.append(tron(C + np.array([0, .004, .0]), np.array([1., 0, 0]), f_, .047 * k, .056 * k, 8, lambda p, s=s: {s + 'Leg': .5, s + 'Foot': .5}, 2.2)); vb.append(tron(C + np.array([0, .0, -.05]), np.array([1., 0, 0]), f_, .042 * k, .056 * k, 8, {s + 'Foot': 1}, 2.4))
    L.ong(vb, lambda i, j: (MAU['bang'], .92) if i < 2 else (MAU['giay'], [0, 0, .7, .95, 1, .9][i]))
    h = np.array([T_[0] - C[0], T_[1] - C[1], 0]); h /= np.linalg.norm(h); n = np.array([-h[1], h[0], 0]); go = np.array([C[0], C[1], 0]) - h * .075; dai = ((E[s + 'ToeBase'] - go) * np.array([1, 1, 0])).dot(h) + .012; tb = ((T_ - go) * np.array([1, 1, 0])).dot(h)
    wf = lambda p, s=s: (lambda f: {s + 'ToeBase': f, s + 'Foot': 1 - f})(kep(.5 + ((p - go).dot(h) - tb) / .05)); R = [(0, .026, .060), (.02, .037, .085), (.085, .040, .105), (.15, .043, .085), (.75 * dai, .049, .058), (.90 * dai, .042, .045), (dai, .022, .034)]; IV = []
    for x, r, cao in R:   # mặt cắt giày: đế 2, thân 2, mu 1 -> 7 điểm
        ps = [go + h * x + n * a + np.array([0, 0, z]) for a, z in ((-r, .004), (r, .004), (r * 1.06, .020), (r * .95, .020 + (cao - .02) * .55), (r * .35, cao), (-r * .35, cao), (-r * .95, .020 + (cao - .02) * .55), (-r * 1.06, .020))]; IV.append((ps, [wf(p) for p in ps]))
    L.ong(IV, lambda i, j: (MAU['de'], 1) if j in (0, 1, 7) else (MAU['giay'], 1.0 if j in (3, 4, 5) else .88))
# hông (nối hai ống quần)
vh = [tron((0, .006, z), *NG, a, b, 12, {'Hips': 1}, 2.4) for z, a, b in ((hz - .115, .06, .07), (hz - .06, .140 if not nu else .125, .098), (hz + .03, .130 if not nu else .105, .085))]; L.ong(vh, lambda i, j: (MAU['quan'], .85))

# ---- vạt áo dài tới gối: một váy liền, mở ở giữa trước; bốn xương Vat*
zg = hz + .015; zl = P['LeftLeg'][2] + (.035 if not nu else .05); hx = .150 if not nu else .124; hy = .108 if not nu else .092
XV = {}
for t, sg in VT.items():
    for f, yy in (('Truoc', -1), ('Sau', 1)): a = np.array([sg * P['LeftUpLeg'][0] * .95, yy * hy * .85, zg - .01]); XV[f'Vat{f}{t}'] = (a, np.array([sg * .13, yy * (hy + .075), zg - .33]))
def wvat(ang, z):   # ang: 0 = trước, tăng dần sang trái (người mặc) tới pi = sau
    k = kep((zg - z) / .10); tr = kep(.5 + math.cos(ang) * .75); tv = math.sin(ang); a = kep(.5 + tv * 1.6)
    if math.cos(ang) > .3: a = 1. if tv > 0 else 0.   # trước có đường mở nên hai bên tách hẳn
    w = {'Hips': 1 - k}
    for n, u in (('Trai', a), ('Phai', 1 - a)): w['VatTruoc' + n] = k * tr * u; w['VatSau' + n] = k * (1 - tr) * u
    return w
DO = [(zg + .012, 1.0, 1.0, .012), (zg - .09, 1.34, 1.40, .016), (zl, 1.88, 1.98, .050)]; DO = [DO[0], DO[1], tuple((np.array(DO[1]) + np.array(DO[2])) / 2), DO[2]]   # (cao, nở ngang, nở dọc, nửa khe trước)
GO = [.0, .62, 1.12, 1.62, 2.15, 2.65]   # các cạnh gấp của nửa vạt, từ khe trước vòng ra sau; mảng to, phẳng
for t, sg in VT.items():
    I = []
    for i, (z, a, b, kh) in enumerate(DO):
        r = []
        for j, an in enumerate(GO + [math.pi]):
            c, s_ = math.sin(an), math.cos(an); e = (abs(c) ** 2.5 + abs(s_) ** 2.5) ** (-1 / 2.5); x = max(c * e * hx * a, kh if j == 0 else 0); y = -s_ * e * hy * b + .004; an_ = an if sg > 0 else -an
            if j == 0: x = kh * (1 if i else 0) - (.02 if i == 0 else 0)
            w = wvat(max(an, .4) * sg, z); r.append(L.dinh(np.array([sg * x, y - (.006 if sg > 0 and j == 0 else 0), z + (.03 if j in (1, 2) and i == 3 else 0) * 0 + (.028 * (j == 0) if i == 3 else 0)]), w))
        I.append(r)
    for i in range(3):
        for j in range(6): f = (I[i][j], I[i][j + 1], I[i + 1][j + 1], I[i + 1][j]); L.mat(f if L.ngoai(f, np.array([0, 0, (DO[i][0] + DO[i + 1][0]) / 2])) else f[::-1], MAU['ao'], [1.0, .82, .92, .84, .95, 1.0][j] * (1 - .02 * i))
# ---- đai lưng, nút, hai dải buông
wd = lambda p: (lambda f: {'Hips': 1 - f, 'Spine': f})(kep((p[2] - hz + .01) / .12)); dx, dy = hx + .014, hy + .014
vd = [tron((0, .002, hz + z), *NG, dx + e, dy + e, 14, wd, 2.4, .5) for z, e in ((-.005, -.012), (.000, .002), (.034, .006), (.037, .001), (.072, .003), (.075, -.001), (.104, -.004), (.108, -.02))]; L.ong(vd, lambda i, j: (MAU['dai'], [.7, 1, .72, .96, .72, .92, .7][i]), (False, False))
nx = -.012; ny = -dy - .008
def hop(c, r, w, mau, k=1): I = [L.dinh(np.array(c) + np.array(r) * np.array(q), w) for q in ((-1, -.4, -.7), (1, -.4, -.7), (.8, -1, 0), (-.8, -1, 0), (1, -.4, .7), (-1, -.4, .7), (-1, .6, 0), (1, .6, 0))]; [L.mat([I[q] for q in f], mau, k * z) for f, z in (((0, 1, 2, 3), .85), ((3, 2, 4, 5), 1.1), ((1, 7, 2), .9), ((2, 7, 4), .95), ((6, 0, 3), .9), ((6, 3, 5), .95))]
hop((nx, ny, hz + .052), (.032, .026, .042), wd(np.array([0, 0, hz + .05])), MAU['dai'])
for q, (dx_, dai, rong) in enumerate(((-.030, .36, .046), (.030, .30, .042))):   # dải buông, theo vạt trước bên phải người mặc
    r = []
    for i, t in enumerate((0, .25, .5, .75, 1)):
        z = hz + .03 - dai * t; ngh = np.interp(z, [d[0] for d in DO][::-1], [d[2] * hy for d in DO][::-1]) + .004; c = np.array([nx + dx_ * (1 + t * 1.6), -ngh - .020 - .012 * (i % 2), z]); w = wvat(-.4 if q == 0 else .4, z); a = rong / 2 * (.7 + .5 * t)
        r.append([L.dinh(c + np.array(v), w) for v in ((-a, .004, 0), (0, -.008, -.018 * (i == 4)), (a, .004, 0))])
    for a, b in zip(r, r[1:]): L.mat((a[0], a[1], b[1], b[0]), MAU['dai'], 1.03); L.mat((a[1], a[2], b[2], b[1]), MAU['dai'], .86)

xuat(L.ra('ao_c_' + AI), RA, [(n, a, b, 'mixamorigHips') for n, (a, b) in XV.items()])
