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
else: T = [(1.050, .140, .104, .0), (1.088, .162, .126, .0), (1.150, .154, .118, .004), (1.260, .170, .126, .010), (1.355, .204, .114, .024), (1.432, .176, .078, .036), (1.492, .080, .064, .034)]
TN = Luoi(); NT = 12
vt = [tron((0, y, z), *NG, a, b, NT, wthan, 2.5) for z, a, b, y in T]
TN.ong(vt, lambda i, j: (MAU['ao'], .92 + .02 * i), (False, False)); bvh = BVHTree.FromPolygons(TN.v, TN.f)
L.ong(vt[:-1] + [vt[-1]], lambda i, j: (MAU['da'], .85) if i == 5 and j == 2 else (MAU['ao'], .90 + .025 * i), (False, False))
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
cr = .062 if nu else .074; zt = zc + .012; zd = hz + .10; giua = zv - .13; rg = .056 if nu else .072   # cổ áo: từ hai bên cổ xuống giữa bụng, bên trái đè bên phải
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
    M = [(A - u1 * .05 + np.array([-sg * .03, 0, -.03]), u1, .052, .066), (A + u1 * .03 + np.array([0, 0, -.012]), u1, .074, .080), (A + d1 * .55, u1, .076, .082), (B_ - u1 * .015, (u1 + u2) / 2, .076, .084), (B_ + d2 * .17, u2, .084, .092), (B_ + d2 * .30, u2, .064, .070)]
    vg = []
    for i, (c, u, a, b) in enumerate(M): ax, ay = khung(u); vg.append(tron(c, ax, ay, a * k, b * k, 8, wtay, 2.2, .5, None))
    ax, ay = khung(u2); vg.append(tron(B_ + d2 * .345, ax, ay, .056 * k, .060 * k, 8, wtay, 2.2))   # gấp mép vào trong
    L.ong(vg, lambda i, j: (MAU['ao'], [1.0, 1.0, .96, .92, .80, .5][i] * (1.05 if j in (1, 2, 5, 6) else .93)))
    wc = {s + 'ForeArm': 1}; vb = [tron(B_ + d2 * t, ax, ay, r * k, r * k * 1.06, 7, wc, 2.0, .5 + (i // 2) * .3) for i, (t, r) in enumerate([(.20, .050), (.235, .068), (.36, .066), (.375, .056), (.52, .055), (.535, .048), (.68, .049), (.695, .042), (.84, .043), (.855, .037), (.97, .040)])]
    L.ong(vb, lambda i, j: (MAU['bang'], (.7 if i == 0 else 1.0 if i % 2 else .62) * (1.06 if (j + i // 2) % 3 else .88)))

# ---- quần + giày
for s, sg in (('Left', 1), ('Right', -1)):
    A, B_, C, T_ = P[s + 'UpLeg'], P[s + 'Leg'], P[s + 'Foot'], P[s + 'ToeBase']; d1, d2 = B_ - A, C - B_; u1, u2 = d1 / np.linalg.norm(d1), d2 / np.linalg.norm(d2); k = .92 if nu else 1
    def wchan(p, A=A, B_=B_, u=(u1 + u2) / 2, s=s, sg=sg):
        f = kep(.5 + (p - B_).dot(u) / .14); h = kep(.5 + (p[2] - A[2] + .03) / .14) * kep(1.15 - (p[0] * sg) / .2); return {s + 'Leg': f, s + 'UpLeg': (1 - f) * (1 - h), 'Hips': (1 - f) * h}
    M = [(A + np.array([-sg * .016, 0, .03]), .058, .076), (A - np.array([0, 0, .07]), .082, .092), (A + d1 * .5, .094, .104), (B_ + d2 * .06, .108, .114), (B_ + d2 * .22, .120, .126), (B_ + d2 * .35, .100, .108), (B_ + d2 * .43, .060, .066)]
    ax, ay = khung(u2); f_ = np.array([0, -1., 0]); vg = [tron(c, np.array([1., 0, 0]), f_, a * k, b * k, 8, wchan, 2.2, .5, None) for i, (c, a, b) in enumerate(M)]
    L.ong(vg, lambda i, j: (MAU['quan'], [.8, .85, .95, 1, .78, .6][i]))
    wl = {s + 'Leg': 1}; vb = [tron(B_ + d2 * t, np.array([1., 0, 0]), f_, r * k, r2 * k, 8, wl, 2.2) for t, r, r2 in [(.40, .062, .070), (.52, .060, .069), (.72, .049, .057), (.86, .043, .050), (.90, .052, .060)]]
    vb.append(tron(C + np.array([0, .004, .0]), np.array([1., 0, 0]), f_, .047 * k, .056 * k, 8, lambda p, s=s: {s + 'Leg': .5, s + 'Foot': .5}, 2.2)); vb.append(tron(C + np.array([0, .0, -.05]), np.array([1., 0, 0]), f_, .042 * k, .056 * k, 8, {s + 'Foot': 1}, 2.4))
    L.ong(vb, lambda i, j: (MAU['giay'], [1.05, 1.0, .92, .72, 1.05, .9][i] * (1.05 if j % 3 else .9)))
    h = np.array([T_[0] - C[0], T_[1] - C[1], 0]); h /= np.linalg.norm(h); n = np.array([-h[1], h[0], 0]); go = np.array([C[0], C[1], 0]) - h * .075; dai = ((E[s + 'ToeBase'] - go) * np.array([1, 1, 0])).dot(h) + .012; tb = ((T_ - go) * np.array([1, 1, 0])).dot(h)
    wf = lambda p, s=s: (lambda f: {s + 'ToeBase': f, s + 'Foot': 1 - f})(kep(.5 + ((p - go).dot(h) - tb) / .05)); dai += .012; R = [(-.004, .030, .066), (.02, .042, .092), (.085, .045, .112), (.15, .047, .086), (.74 * dai, .054, .060), (.90 * dai, .046, .047), (dai, .026, .034)]; IV = []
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
tl = hz / .933; rx, ry = (1, 1) if not nu else (.86, .88)
# (cao cạnh ngoài, nửa rộng, nửa dày) đo từ đường viền ảnh mẫu; gấu trước thấp hơn gấu bên, rồi gập vào trong thành mép dày
DO = [(z * tl, a * rx, b * ry) for z, a, b in ((1.015, .158, .116), (.910, .211, .160), (.760, .246, .188), (.500, .298, .228), (.462, .262, .196))]
GO = [0, .80, 1.22, 1.92, 2.52, math.pi]; HA = [.085, .070, .0, .0, .045, .055]   # cạnh gấp của nửa vạt; HA: gấu hạ thêm ở cạnh đó
KHE = {'Trai': (-.03, -.012, .004, .012, .020), 'Phai': (-.03, -.012, .012, .066, .066)}   # mép trước của hai nửa: bên phải người mặc mở rộng hơn
for t, sg in VT.items():
    I = []
    for i, (z, a, b) in enumerate(DO):
        r = []
        for j, an in enumerate(GO):
            c, s_ = math.sin(an), math.cos(an); e = (abs(c) ** 2.8 + abs(s_) ** 2.8) ** (-1 / 2.8); x = c * e * a if j else KHE[t][i]; h = HA[j] * tl * (0, 0, .12, 1, 1)[i]
            r.append(L.dinh(np.array([sg * x, -s_ * e * b + .004 - (.008 if sg > 0 and j == 0 and i < 3 else 0), z - h]), wvat(max(an, .4) * sg, z)))
        I.append(r)
    for i in range(4):
        for j in range(5):
            f = (I[i][j], I[i][j + 1], I[i + 1][j + 1], I[i + 1][j]); tam = np.array([0, 0, (DO[i][0] + DO[i + 1][0]) / 2])
            if i == 3: L.mat(f, MAU['toi'], .9)
            else: L.mat(f if L.ngoai(f, tam) else f[::-1], MAU['ao'], [1.02, .78, .90, .80, .97][j])
# ---- đai lưng, nút, hai dải buông
wd = lambda p: (lambda f: {'Hips': 1 - f, 'Spine': f})(kep((p[2] - hz + .01) / .12)); dx, dy = .170 * rx, .130 * ry
vd = [tron((0, .002, z * tl), *NG, dx + e, dy + e, 10, wd, 2.5, .5) for z, e in ((.996, -.014), (1.000, .006), (1.040, .004), (1.043, -.004), (1.078, -.006), (1.082, -.026))]
for (ps, _), ng in zip(vd, (.006, .008, .016, .016, -.006, -.006)):
    for q, p in enumerate(ps): p[2] += ng * math.sin((q + .5) / 10 * 2 * math.pi + 1.2)   # hai lớp đai quấn chéo nhau
L.ong(vd, lambda i, j: (MAU['dai'], [.6, 1, .55, .92, .7][i] * (1.04 if j % 2 else .95)), (False, False))
ny = -dy - .010; wn = wd(np.array([0, 0, 1.04 * tl]))
def hop(c, r, mau, k=1): I = [L.dinh(np.array(c) + np.array(r) * np.array(q), wn) for q in ((-1, 0, -.6), (.2, 0, -1), (1, 0, -.3), (.8, 0, .8), (-.5, 0, 1), (0, -1, .1))]; [L.mat((I[a], I[(a + 1) % 5], I[5]), mau, k * z) for a, z in enumerate((.70, .82, 1.0, 1.1, .95))]
hop((-.004, ny, 1.040 * tl), (.036, .030, .036), MAU['dai'])
def mat_vay(x, z):   # chỗ vạt trước tại (x, z): dải buông nằm sát vải
    Z = [d[0] for d in DO[:4]][::-1]; a, b = (np.interp(z, Z, [d[q] for d in DO[:4]][::-1]) for q in (1, 2)); u = min(.98, abs(x) / a); return -b * (1 - u ** 2.8) ** (1 / 2.8) - .010
for sg, D in ((-1, [(-.012, 1.030, .020), (-.050, .960, .040), (-.098, .800, .056), (-.128, .690, .066)]), (1, [(.010, 1.030, .020), (.036, .950, .040), (.070, .800, .054), (.086, .700, .062)])):
    r = []
    for i, (x, z, g) in enumerate(D):
        x *= rx; z *= tl; w = wvat(.4 * sg, z) if z < zg - .02 else wn; y = min(mat_vay(x, z), ny if i == 0 else 0); cheo = .042 * (i == 3); r.append([L.dinh(np.array([x + a * g / 2, y - n, z + dz]), w) for a, n, dz in ((-1, .002, -cheo * (sg < 0) * .0 + (0 if sg < 0 else -cheo) ), (.25 * sg, .010, 0 if i < 3 else -cheo * .5), (1, .002, (-cheo if sg < 0 else 0)))])
    for a, b in zip(r, r[1:]): L.mat((a[0], a[1], b[1], b[0]), MAU['dai'], 1.05); L.mat((a[1], a[2], b[2], b[1]), MAU['dai'], .80)

xuat(L.ra('ao_c_' + AI), RA, [(n, a, b, 'mixamorigHips') for n, (a, b) in XV.items()])
