"""blender -b tai/tnam.blend -P lam_c_dau.py -- nam ra_than.glb ra_toc_bui.glb ra_toc_dai.glb
Hướng C: đầu nặn theo hàng điểm (nửa mặt rồi soi gương), cổ, bàn tay giản lược từ thân gốc; tóc là lớp riêng."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_chung import *
RT, RB, RD = sys.argv[sys.argv.index('--') + 2:][:3]; DAU = {'Head': 1}; TOC = X('#322c2a'); RAU = X('#4b423c'); tc = np.array([v.co for v in than.data.vertices])
DA = MAU['da']; cz = 1.548 if not nu else None
if nu:   # cằm nữ: chỗ mặt trước nhô ra so với cổ
    for z in np.arange(1.36, 1.56, .004):
        g = tc[(abs(tc[:, 2] - z) < .005) & (abs(tc[:, 0]) < .02)]
        if len(g) and g[:, 1].min() < P['Neck'][1] - .075: cz = z; break
dinh_ = tc[:, 2].max(); K = (dinh_ - cz) / .240 * 1.07 if nu else 1.04; y0 = P['Head'][1] + (.004 if not nu else 0); print('cằm', round(float(cz), 3), 'đỉnh', round(float(dinh_), 3), 'tỉ lệ', round(float(K), 3))
# hàng: cao so với cằm, rồi các điểm (x, y) từ giữa mặt vòng ra trước tai; y âm = trước
H = [(-.004, (0, -.076), (.016, -.075), (.030, -.060), (.044, -.034), (.054, .004)),
     (.002, (0, -.091), (.016, -.089), (.031, -.072), (.047, -.040), (.057, .002)),
     (.018, (0, -.100), (.019, -.095), (.038, -.074), (.056, -.042), (.065, .000)),
     (.034, (0, -.095), (.020, -.090), (.044, -.074), (.063, -.043), (.069, .000)),
     (.052, (0, -.098), (.013, -.093), (.043, -.072), (.066, -.045), (.072, .000)),
     (.058, (0, -.124), (.014, -.100), (.047, -.079), (.069, -.046), (.072, .000)),
     (.076, (0, -.114), (.010, -.097), (.045, -.083), (.070, -.049), (.073, .000)),
     (.097, (0, -.103), (.012, -.088), (.036, -.083), (.064, -.056), (.074, -.002)),
     (.114, (0, -.101), (.015, -.100), (.042, -.094), (.066, -.062), (.075, -.004)),
     (.145, (0, -.099), (.018, -.097), (.044, -.086), (.066, -.056), (.075, -.004)),
     (.178, (0, -.090), (.020, -.088), (.044, -.076), (.063, -.048), (.073, -.002))]
if nu: H = [(z, *[(x * (.90 if i < 3 else .95) * (.86 if q == 2 else 1), y * (.96 if q else .97) + (.006 if i in (5, 6) and q == 0 else 0)) for q, (x, y) in enumerate(r)]) for i, (z, *r) in enumerate(H)]
diem = lambda x, y, z: np.array([x * K, y0 + y * K, cz + z * K])
T = Luoi()
def guong(M, ham):   # M[i][j]: nửa trái (x ≥ 0) -> hai nửa; ham(i, j) -> (màu, hệ số)
    for sg in (1, -1):
        I = [[T_.dinh(p * np.array([sg, 1, 1]), DAU) for p in r] for r in M]
        for i in range(len(M) - 1):
            for j in range(len(M[0]) - 1): f = (I[i][j], I[i][j + 1], I[i + 1][j + 1], I[i + 1][j]); c, k = ham(i, j); T_.mat(f if sg > 0 else f[::-1], c, k)
T_ = T; M = [[diem(x, y, z) for x, y in r] + [diem(.066 * (.9 if nu else 1), .045, max(z, .03)), diem(0, .085, max(z, .03))] for z, *r in H]
bong_ = lambda i, j: (DA, (.76 if i == 0 else .80 if i == 4 and j == 0 else .88 if i == 7 and j == 1 else 1.04 if i >= 8 else 1.0) * [1.03, 1.0, .95, .85, .8, .8][j])
rau = lambda i, j: (tuple(a * .22 + b * .78 for a, b in zip(DA, RAU)), [1.0, .95, 1.1, .85, .8, .8][j]) if not nu and (i <= 1 or (i == 2 and j in (2, 3)) or (i in (3, 4, 5) and j == 3)) and j <= 3 else bong_(i, j)
guong(M, rau); I = [T.dinh(diem(0, .0, .20), DAU)]
bm_ = BVHTree.FromPolygons(T.v, T.f)
def dan(ps, mau, cao=.0016, k=1.0):   # mảng dán trên mặt: mắt, mày, miệng (x, z so với cằm), soi hai bên
    for sg in (1, -1):
        q = []
        for x, z in ps:
            h = bm_.ray_cast(Vector((sg * x * K, -1, cz + z * K)), Vector((0, 1, 0)))[0]; q.append(np.array(h) + np.array([0, -cao, 0]))
        i = [T.dinh(p, DAU) for p in q]; T.mat(i if sg < 0 else i[::-1], mau, k)
if nu: MAT_ = [(.0165, .0975), (.027, .1045), (.039, .1045), (.0475, .1005), (.040, .0945), (.027, .093)]; MAY = [(.013, .1165), (.030, .1245), (.050, .1205), (.030, .1205)]
else: MAT_ = [(.0165, .0945), (.026, .1005), (.040, .1015), (.0485, .0985), (.040, .0925), (.027, .0915)]; MAY = [(.007, .1045), (.009, .1150), (.036, .1250), (.057, .1190), (.036, .1140)]
dan(MAT_, X('#efe6d8')); dan([(.0275, .1035 if nu else .1012), (.0385, .1035 if nu else .1012), (.0375, .0935), (.0285, .0935)], X('#1c1613'), .0024)
dan([(MAT_[0][0] - .001, MAT_[0][1]), (MAT_[1][0], MAT_[1][1] + .0025), (MAT_[2][0], MAT_[2][1] + .003), (MAT_[3][0] + (.004 if nu else .002), MAT_[3][1] + .0015), (MAT_[2][0], MAT_[2][1] - .0005), (MAT_[1][0], MAT_[1][1] - .0005)], X('#1c1613'), .0028); dan(MAY, X('#231c18'), .0050)
dan([(0, .0385), (.012, .0395), (.022, .0365), (.012, .0355), (0, .035)], X('#8f4a3c' if not nu else '#a8473f'), .0016)
if nu: dan([(0, .0355), (.011, .036), (.017, .036), (.010, .030), (0, .0295)], X('#bb6055'), .0014)
for sg in (1, -1):   # tai
    q = [diem(.071 * sg, -.004, .066), diem(.073 * sg, -.006, .112), diem(.084 * sg, .012, .120), diem(.086 * sg, .018, .096), diem(.075 * sg, .006, .062), diem(.070 * sg, .016, .092)]; i = [T.dinh(p, DAU) for p in q]
    for f, k in (((0, 1, 3, 4), .95), ((1, 2, 3), 1.0), ((1, 5, 2), .7), ((2, 5, 3), .7), ((3, 5, 4), .7)): T.mat([i[a] for a in (f if sg < 0 else f[::-1])], DA, k)
# cổ + phần ngực trong áo
zn = P['Neck'][2]; r = .058 if not nu else .046; wc = lambda p: (lambda f: {'Head': kep(f - 1), 'Neck': 1 - abs(f - 1) if f > 0 else 0, 'Spine2': kep(1 - f)})(min(2, max(0, 1 + (p[2] - zn - .03) / .05)))
vc = [tron((0, y, z), *NG, a, b, 8, wc, 2.2) for z, y, a, b in ((zn - .06, .030, r * 1.45, r * 1.15), (zn - .005, .024, r * 1.12, r * 1.02), (zn + .03, .016, r, r), (cz + .035 * K, y0 + .012, r * .98, r * 1.05))]; T.ong(vc, lambda i, j: (DA, [.95, .86, .70][i]))
# bàn tay: cắt từ thân gốc, giảm mặt, giữ trọng số ngón
tay = than.copy(); tay.data = than.data.copy(); bpy.context.scene.collection.objects.link(tay); bpy.ops.object.select_all(action='DESELECT'); tay.select_set(True); bpy.context.view_layer.objects.active = tay
for m in list(tay.modifiers): tay.modifiers.remove(m)
bm = bmesh.new(); bm.from_mesh(tay.data); bo = []
for v in bm.verts:
    s = 'Left' if v.co.x > 0 else 'Right'; u = E[s + 'Hand'] - P[s + 'Hand']; u /= np.linalg.norm(u)
    if abs(v.co.x) < .4 or (np.array(v.co) - P[s + 'Hand']).dot(u) < -.055: bo.append(v)
bmesh.ops.delete(bm, geom=bo, context='VERTS'); bmesh.ops.triangulate(bm, faces=bm.faces); bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary]); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(tay.data); bm.free()
md = tay.modifiers.new('g', 'DECIMATE'); md.ratio = min(1, 620 / len(tay.data.polygons)); bpy.ops.object.modifier_apply(modifier='g'); gn = {g.index: g.name.replace('mixamorig:', '').replace('mixamorig', '') for g in tay.vertex_groups}
b0 = len(T.v)
for v in tay.data.vertices: T.dinh(v.co, {gn[g.group]: g.weight for g in v.groups if g.weight > .02 and gn[g.group] in P} or {'LeftHand' if v.co.x > 0 else 'RightHand': 1})
for p in tay.data.polygons: T.mat([b0 + i for i in p.vertices], DA, .95 if p.normal[1] < .2 else .85)
bpy.data.objects.remove(tay); xuat(T.ra('goc_c_' + AI), RT)

# ---- tóc: chỏm ôm đầu
def chom():
    global T_
    G = Luoi(); T_ = G; e = .006; ch = [r for r in H]
    tr = [diem(0, -.094, .172), diem(.020, -.092, .176), diem(.045, -.079, .172), diem(.066, -.052, .150), diem(.0765, -.028, .118), diem(.0775, -.012, .072), diem(.079, .022, .066), diem(.070, .058, .035), diem(.040, .085, .012), diem(0, .092, .010)]   # chân tóc: trán, thái dương, mai, sau tai, gáy
    g1 = [diem(0, -.098, .190), diem(.021, -.096, .192), diem(.046, -.083, .188), diem(.069, -.055, .170), diem(.081, -.024, .142), diem(.083, .000, .112), diem(.085, .034, .104), diem(.076, .072, .080), diem(.045, .101, .064), diem(0, .108, .060)]
    g2 = [diem(0, -.080, .222), diem(.020, -.078, .223), diem(.040, -.066, .220), diem(.060, -.042, .208), diem(.073, -.014, .192), diem(.077, .012, .178), diem(.077, .042, .168), diem(.068, .076, .150), diem(.042, .100, .138), diem(0, .108, .134)]
    g3 = [diem(0, -.040, .243), diem(.012, -.038, .243), diem(.024, -.030, .242), diem(.036, -.016, .238), diem(.044, .000, .234), diem(.048, .018, .230), diem(.047, .038, .224), diem(.041, .060, .216), diem(.026, .078, .208), diem(0, .084, .205)]
    g4 = [diem(0, .016, .246)] * 10
    if nu: tr, g1, g2, g3, g4 = [[np.array([p[0] * .95, p[1], p[2]]) for p in g] for g in (tr, g1, g2, g3, g4)]
    trong = [p * np.array([.93, 1, 1]) + np.array([0, .012 if p[1] < 0 else -.012, .004]) for p in tr]
    guong([trong, tr, g1, g2, g3, g4], lambda i, j: (TOC, [.6, .95, 1.15, 1.35, 1.5][i] * (1.12 if j % 2 else .88))); return G
def bui(G, c, r, cao):   # dây buộc + chùm tóc góc cạnh, ngả nhẹ ra sau
    v = [tron(np.array(c) + np.array([0, z * cao * .25, z * cao]), *NG, r * a, r * a * .9, 6, DAU, 2, .5 * (q % 2)) for q, (z, a) in enumerate(((-.25, .55), (.05, .48), (.40, 1.05), (.80, .80), (1.0, .25)))]
    for q, dz in enumerate((.10, -.12, .16, -.05, .12, -.14)): v[2][0][q][2] += dz * cao; v[3][0][q][2] -= dz * cao * 1.3
    G.ong(v, lambda i, j: (MAU['dai'] if not nu else X('#8c3230'), .8) if i == 0 else (TOC, [0, .8, 1.25, 1.5][i] * (1.25 if j % 2 else .8)))
G = chom(); cb = diem(0, .030, .252); bui(G, cb, .042 * K, .066 * K); xuat(G.ra('toc_bui_c_' + AI), RB)
bpy.data.objects.remove(bpy.data.objects['toc_bui_c_' + AI])
G = chom(); vai = P['LeftArm'][2]; lung = lambda z: tc[(abs(tc[:, 2] - z) < .02) & (abs(tc[:, 0]) < .06)][:, 1].max()
if nu: D = [diem(0, .040, .238), diem(0, .100, .262), diem(0, .150, .215), diem(0, .160, .110), np.array([0, lung(vai) + .045, vai + .02]), np.array([0, lung(vai - .15) + .04, vai - .16])]; R1 = [.016, .026, .040, .044, .038, .006]; R2 = [.016, .024, .030, .028, .022, .005]
else: bui(G, cb, .042 * K, .066 * K); D = [diem(0, .080, .215), diem(0, .112, .150), diem(0, .112, .060), np.array([0, lung(vai + .04) + .024, vai + .05]), np.array([0, lung(vai - .05) + .026, vai - .06]), np.array([0, lung(vai - .16) + .024, vai - .17])]; R1 = [.026, .044, .046, .044, .034, .006]; R2 = [.006, .018, .022, .020, .016, .004]
D = np.array(D); t = np.linspace(0, 5, 9); C = np.stack([np.interp(t, range(6), D[:, a]) for a in range(3)], 1); C[1:-1] = C[1:-1] * .6 + (C[:-2] + C[2:]) * .2; R1, R2 = np.interp(t, range(6), R1), np.interp(t, range(6), R2); mo = [2, 3, 5, 7, 8]
def wt(i): w = {n: float(np.interp(i, [1] + [(mo[a] + mo[a + 1]) / 2 for a in range(4)], np.eye(5)[b])) for b, n in enumerate(['Head', 'Toc1', 'Toc2', 'Toc3', 'Toc4'])}; return w
vg = []
for i in range(9): d = C[min(i + 1, 8)] - C[max(i - 1, 0)]; d /= np.linalg.norm(d); x = np.array([1., 0, 0]); vg.append(tron(C[i], x, np.cross(d, x), R1[i], R2[i], 6, wt(i), 2, .0))
G.ong(vg, lambda i, j: (MAU['dai'] if not nu else X('#8c3230'), .9) if i == 0 and nu else (TOC, (1.25 if j % 2 else .85)))
xuat(G.ra('toc_dai_c_' + AI), RD, [(f'Toc{i + 1}', C[mo[i]], C[mo[i + 1]], 'mixamorigHead' if i == 0 else f'Toc{i}') for i in range(4)])
