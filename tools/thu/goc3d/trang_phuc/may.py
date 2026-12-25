"""May áo trong Blender: dựng vỏ rộng từ chính thân gốc -> vải mô phỏng rũ thật -> lưới gọn (điểm con của lưới mịn, chung UV).
blender -b ../tai/tnam.blend -P may.py -- nam tai/truong_bao_nam.blend
Trước mặt = -y, trái nhân vật = +x, cao = z, đơn vị mét. Bước sau: nuong.py (nướng màu + bóng + pháp tuyến, chép trọng số, xuất GLB)."""
import bpy, bmesh, sys, math, numpy as np, time
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree
AI, RA = sys.argv[sys.argv.index('--') + 1:][:2]
KH = float(sys.argv[sys.argv.index('--') + 3]) if len(sys.argv) > sys.argv.index('--') + 3 else 1   # 0 = bỏ mô phỏng, xem dáng cho nhanh
SC = bpy.context.scene; T0 = time.time()
AR = bpy.data.objects['Armature']; TH = [o for o in bpy.data.objects if o.type == 'MESH'][0]; X = {b.name[9:]: (np.array(b.head_local), np.array(b.tail_local)) for b in AR.data.bones}
CAO = 1.76 if AI == 'nam' else 1.66; k_ = CAO / 1.76
GOI, HONG, CO_ = X['LeftLeg'][0][2], X['LeftUpLeg'][0][2], X['Neck'][0][2]
lay = lambda o: np.array([v.co[:] for v in o.data.vertices])
def dat(o, c): o.data.vertices.foreach_set('co', np.asarray(c, np.float32).ravel()); o.data.update()
def cay(o): bm = bmesh.new(); bm.from_mesh(o.data); t = BVHTree.FromBMesh(bm); bm.free(); return t
def chon(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
def moi(ten, vs, fs, uv=None):
    me = bpy.data.meshes.new(ten); me.from_pydata([tuple(v) for v in vs], [], fs); o = bpy.data.objects.new(ten, me); SC.collection.objects.link(o); me.update()
    if uv is not None: l = me.uv_layers.new(name='UVMap'); [setattr(l.data[i], 'uv', uv[lp.vertex_index]) for i, lp in enumerate(me.loops)]
    return o
THAN = cay(TH)
def day_ra(co, cay_, d, lan=1):   # điểm nào lọt vào trong (hoặc sát hơn d) thì đẩy ra
    d = np.broadcast_to(d, len(co))
    for i, p in enumerate(co):
        h, n, _, _ = cay_.find_nearest(Vector(p))
        if h is None: continue
        s = (Vector(p) - h).dot(n)
        if s < d[i]: co[i] = np.array(h + n * d[i])
    return co
def keo_vao(co, cay_, d):   # điểm nào xa thân quá d thì kéo sát lại: giữ hõm nách, thắt lưng, không để vải bắc cầu giữa tay và sườn
    for i, p in enumerate(co):
        h, n, _, _ = cay_.find_nearest(Vector(p)); v = Vector(p) - h; l = v.length
        if v.dot(n) > 0 and l > d[i]: co[i] = np.array(h + v * (d[i] / l))
    return co
def muot(o, co, lan, he=.5):
    E = np.array([e.vertices[:] for e in o.data.edges]); n = len(co); dem = np.bincount(E.ravel(), minlength=n)[:, None]
    for _ in range(lan):
        s = np.zeros_like(co); np.add.at(s, E[:, 0], co[E[:, 1]]); np.add.at(s, E[:, 1], co[E[:, 0]]); co = co + he * (s / np.maximum(dem, 1) - co)
    return co
def xoa(bm, fs): bmesh.ops.delete(bm, geom=fs, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
def cat_mep(bm, cat):   # bỏ các ô nằm quá mặt cắt, kéo mép còn lại về đúng mặt cắt: mép thẳng, không sinh ô vụn
    for p, h, loc in cat:
        p, h = Vector(p), Vector(h).normalized(); bo = [f for f in bm.faces if loc(f.calc_center_median()) and (f.calc_center_median() - p).dot(h) > 0]; mep = {v for f in bo for v in f.verts}; xoa(bm, bo); mep = [v for v in mep if v.is_valid]
        for v in mep: v.co -= h * (v.co - p).dot(h)
        for _ in range(4):   # dàn đều dọc mép
            m2 = [(v, sum((e.other_vert(v).co for e in v.link_edges if e.is_boundary), Vector()) / max(1, sum(e.is_boundary for e in v.link_edges))) for v in mep if sum(e.is_boundary for e in v.link_edges) == 2]
            for v, c in m2: v.co = v.co.lerp(c, .5); v.co -= h * (v.co - p).dot(h)
        for v in {e.other_vert(v) for v in mep for e in v.link_edges} - set(mep): v.co = v.co.lerp(sum((e.other_vert(v).co for e in v.link_edges), Vector()) / len(v.link_edges), .5)
def vo(ten, off, cat, giu, canh, voxel=.008, lan=14, sat=.006, om=0):
    """vỏ rộng quanh thân: off(co) = độ rộng tại từng điểm; cat = [(điểm, hướng bỏ đi, lọc mặt)], giu = lọc mặt giữ lại sau khi cắt"""
    o = TH.copy(); o.data = TH.data.copy(); o.modifiers.clear(); o.parent = None; o.name = ten; o.vertex_groups.clear(); SC.collection.objects.link(o); o.data.materials.clear()
    co = lay(o); n = np.array([v.normal[:] for v in o.data.vertices]); dat(o, co + n * off(co)[:, None]); chon(o)
    o.data.remesh_voxel_size = voxel; bpy.ops.object.voxel_remesh(); co = lay(o)
    for _ in range(3): co = muot(o, co, lan); co = day_ra(co, THAN, sat + .55 * np.maximum(off(co) - sat, 0))
    if om:
        for _ in range(3): co = day_ra(muot(o, keo_vao(co, THAN, om * off(co) + .002), 3), THAN, sat + .4 * np.maximum(off(co) - sat, 0))
    dat(o, muot(o, co, 2)); chon(o); dt = sum(p.area for p in o.data.polygons)   # chia lại ô vuông đều khi còn kín, rồi mới cắt
    bpy.ops.object.quadriflow_remesh(use_mesh_symmetry=False, use_preserve_sharp=False, use_preserve_boundary=False, mode='FACES', target_faces=int(dt / (canh * canh)))
    if len(o.data.polygons) > 1.6 * dt / canh ** 2: raise SystemExit('LỖI: QuadriFlow không chạy được cho ' + ten + ', đổi cỡ voxel')
    bm = bmesh.new(); bm.from_mesh(o.data); cat_mep(bm, cat); xoa(bm, [f for f in bm.faces if not giu(f.calc_center_median())])
    con = set(bm.verts); manh = []   # bỏ mảnh vụn
    while con:
        q = [con.pop()]; m = [q[0]]
        while q:
            for e in q.pop().link_edges:
                for v in e.verts:
                    if v in con: con.remove(v); q.append(v); m.append(v)
        manh.append(m)
    lon = max(map(len, manh)); bmesh.ops.delete(bm, geom=[v for m in manh if len(m) < lon * .3 for v in m], context='VERTS')
    bm.to_mesh(o.data); bm.free(); o.data.update(); print('VO', ten, len(o.data.vertices), 'điểm', len(o.data.polygons), 'mặt', round(time.time() - T0), 's'); return o
def trai_uv(o): chon(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(72), island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
def chia(o, cap=2):   # lưới mịn để mô phỏng; điểm gốc giữ nguyên thứ tự ở đầu
    h = o.copy(); h.data = o.data.copy(); h.name = o.name + '_min'; SC.collection.objects.link(h); chon(h); m = h.modifiers.new('s', 'SUBSURF'); m.levels = cap; m.boundary_smooth = 'PRESERVE_CORNERS'; bpy.ops.object.modifier_apply(modifier='s'); return h
def vach(o, day=.004, sau=.003): m = o.modifiers.new('va', 'COLLISION'); o.collision.thickness_outer = day; o.collision.thickness_inner = sau; o.collision.cloth_friction = 12
def rup(h, ghim, frames=45, no=0., uon=2., cang=15, nang=.3, tu=False, ap=0., luc=1., mem=None):
    """thả vải; ghim[i] = 0..1; no > 0: vải dư ra (nếp chùng)"""
    if KH == 0: return
    g = h.vertex_groups.new(name='ghim'); [g.add([i], float(w), 'REPLACE') for i, w in enumerate(ghim) if w > .001]
    m = h.modifiers.new('v', 'CLOTH'); s = m.settings; s.quality = 7; s.mass = nang; s.air_damping = 2; s.tension_stiffness = s.compression_stiffness = cang; s.shear_stiffness = cang / 2; s.bending_stiffness = uon; s.tension_damping = s.compression_damping = 8; s.bending_damping = 1
    s.vertex_group_mass = 'ghim'; s.pin_stiffness = 1; s.shrink_min = -no; s.shrink_max = -no; s.effector_weights.gravity = luc
    if mem is not None: g2 = h.vertex_groups.new(name='du'); [g2.add([i], float(w), 'REPLACE') for i, w in enumerate(mem)]; s.shrink_min = 0; s.shrink_max = -no; s.vertex_group_shrink = 'du'
    c = m.collision_settings; c.distance_min = .003; c.collision_quality = 3; c.use_self_collision = tu; c.self_distance_min = .003
    if ap: s.use_pressure = True; s.uniform_pressure_force = ap
    m.point_cache.frame_start = 1; m.point_cache.frame_end = frames; SC.frame_end = frames
    for f in range(1, frames + 1): SC.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); e = h.evaluated_get(dg); co = np.array([v.co[:] for v in e.data.vertices]); h.modifiers.clear(); SC.frame_set(1); co = np.where(np.asarray(ghim)[:, None] > .5, co, muot(h, co, 2, .4)); dat(h, co); print('RUP', h.name, len(co), round(time.time() - T0), 's')
def gon(o, h): dat(o, lay(h)[:len(o.data.vertices)])
sm = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
def tay(co):   # vị trí dọc tay: 0 vai, 1 khuỷu, 2 cổ tay
    a, b, c = X['LeftArm'][0], X['LeftForeArm'][0], X['LeftHand'][0]; p = co * [1, 1, 1]; p[:, 0] = np.abs(p[:, 0]); u = (b - a) / np.linalg.norm(b - a); v = (c - b) / np.linalg.norm(c - b)
    t1 = (p - a) @ u / np.linalg.norm(b - a); t2 = 1 + (p - b) @ v / np.linalg.norm(c - b); return np.where(t2 > 1, t2, np.minimum(t1, 1)) * (p[:, 0] > a[0] - .06)
def bao_loi(pts, C=None):   # -> hàm bán kính theo góc của bao lồi quanh tâm
    P = pts[:, :2]; C = C if C is not None else np.array([0, (P[:, 1].min() + P[:, 1].max()) / 2]); T = np.linspace(-np.pi, np.pi, 181)[:-1]; D = np.stack([np.cos(T), np.sin(T)], 1); H = ((P - C) @ D.T).max(0); R = np.array([min(H[k] / max(1e-6, D[k] @ d) for k in range(180) if D[k] @ d > .15) for d in D])
    return C, lambda g: np.interp((g + np.pi) % (2 * np.pi) - np.pi, np.append(T, np.pi), np.append(R, R[0]))
COT = lay(TH); COT = COT[(np.abs(COT[:, 0]) < .24 * k_)]; lat_ = lambda z, d=.02, c=None: bao_loi((COT if c is None else c)[np.abs((COT if c is None else c)[:, 2] - z) < d])
BO = {}
vach(TH, .004)
# ==== giày cao cổ
zb = GOI - .075
def og(co): return .009 + .004 * sm((co[:, 2] - zb + .10) / .10) + .005 * sm((.10 - co[:, 2]) / .05)
g = vo('giay', og, [((0, 0, zb), (0, .10, 1), lambda c: True)], lambda c: c.z < zb + .06, .019, .007, 9, .010)
c = lay(g); z = c[:, 2]; tb = np.array([X['LeftFoot'][0] * [1, 0, 0] + [.012, -.035, 0]]) * np.where(c[:, :1] > 0, 1, -1); r = (c - tb) * [1, 1, 0]; c += r / np.linalg.norm(r, axis=1, keepdims=True) * (.005 * sm((.034 - z) / .008))[:, None]; c[:, 2] = np.where(z < .016, .0, z)   # đế phẳng, nhô ra 5 mm
dat(g, c); trai_uv(g); BO['giay'] = (g, chia(g, 1))
zd = X['Spine'][0][2] + (.040 if AI == 'nam' else .062)   # mép dưới thân áo; đai nằm ở eo thật (chỗ thắt nhất), không ở hông
# ==== quần: ống rộng, chùng trên miệng giày
zq = zb - .045
def oq(co): z = co[:, 2]; return .007 + .011 * sm((HONG + .03 - z) / .12) + .012 * sm((GOI + .10 - z) / .16)
q = vo('quan', oq, [((0, 0, zq), (0, 0, -1), lambda c: True), ((0, 0, zd + .045), (0, 0, 1), lambda c: abs(c.x) < .24)], lambda c: zq - .01 < c.z < zd + .05 and abs(c.x) < .24, .024, .008, 10, .005, 1.7)
c = lay(q); z = c[:, 2]; tam = np.array([X['LeftLeg'][0] + (X['LeftFoot'][0] - X['LeftLeg'][0]) * ((GOI - a) / (GOI - X['LeftFoot'][0][2])) for a in z]); tam[:, 0] *= np.sign(c[:, 0]); s = sm((zq + .055 - z) / .055)[:, None]   # gấu túm vào giày
r = c - tam; r[:, 2] = 0; L = np.linalg.norm(r, axis=1, keepdims=True); c = c * (1 - s) + (tam + r / L * np.minimum(L, .058) + [0, 0, 0]) * s; c[:, 2] = z; c = np.where(s > .02, day_ra(c.copy(), THAN, .021), c); dat(q, c); trai_uv(q); h = chia(q); c = lay(h); z = c[:, 2]
rup(h, np.maximum(sm((z - HONG - .06) / .05), sm((zq + .035 - z) / .02)), 40, .05, 9., 22, mem=sm((z - zq - .035) / .05) * sm((HONG + .07 - z) / .05)); gon(q, h); BO['quan'] = (q, h)
# ==== thân áo + tay
tx = X['LeftForeArm'][0]; tu = X['LeftHand'][0] - tx; ta = tx + tu * .46; tu /= np.linalg.norm(tu)
def oa(co): t = tay(co); return .0085 + .007 * sm((t - .20) / .5) + .005 * sm((t - .9) / .3)
zc = CO_ + .010; cx = .064 * k_; V0 = np.array([cx, zc]); V1 = np.array([0, CO_ - (.118 if AI == 'nam' else .070) * k_]); V2 = np.array([-.128 * k_, zd + .03])   # mép giao lĩnh: cổ -> giữa ngực -> eo phải
cg = [((0, 0, zd), (0, 0, -1), lambda c: abs(c.x) < .30), ((0, X['Neck'][0][1], zc), (0, -.36, 1), lambda c: abs(c.x) < .14 and c.z > CO_ - .06)]
for sg in (1, -1):
    cg.append((tuple(ta * [sg, 1, 1]), tuple(tu * [sg, 1, 1]), lambda c, sg=sg: c.x * sg > .30))
a = vo('ao', oa, cg, lambda c: zd - .02 < c.z < CO_ + .09 and (abs(c.x) > .30 or c.z > zd), .018, .007, 7, .006, 1.6)
bm = bmesh.new(); bm.from_mesh(a.data); yc = X['Neck'][0][1] - .005; dg_ = V0 - V1   # khoét chữ V: ô nào nằm trên cả hai mép thì bỏ, mép còn lại kéo về đúng đường
bo = [f for f in bm.faces if (lambda p: p.y < yc and abs(p.x) < .09 and p.z > V1[1] + abs(p.x) * dg_[1] / dg_[0])(f.calc_center_median())]; mep = {v for f in bo for v in f.verts}; xoa(bm, bo)
for v in mep:
    if v.is_valid and v.co.y < yc and v.co.z < zc - .012:
        sg = 1 if v.co.x > 0 else -1; q_ = np.array([abs(v.co.x), v.co.z]); u = dg_ / np.linalg.norm(dg_); w = V1 + u * max(0, (q_ - V1) @ u); v.co.x, v.co.z = sg * w[0], w[1]
bm.to_mesh(a.data); bm.free(); c = lay(a); z = c[:, 2]; s = sm((zd + .075 - z) / .06) * (np.abs(c[:, 0]) < .212 * k_); C, R = lat_(zd + .03, .04)   # eo bó vào đai
p = c[:, :2] - C; L = np.linalg.norm(p, axis=1); dich = np.minimum(L, R(np.arctan2(p[:, 1], p[:, 0])) + .007); c[:, :2] = C + p * (1 + (dich / L - 1) * s)[:, None]
b_ = (np.abs(c[:, :1]) * [1, 0, 0] + c * [0, 1, 1]) - ta; d_ = b_ @ tu; ng = b_ - d_[:, None] * tu; L = np.linalg.norm(ng, axis=1); s = sm((d_ + .05) / .045) * (np.abs(c[:, 0]) > .30); ng *= (1 + (np.minimum(L, .047 * k_) / np.maximum(L, 1e-6) - 1) * s)[:, None]; b_ = ta + d_[:, None] * tu + ng; m_ = np.abs(c[:, 0]) > .30; c[m_] = (b_ * np.stack([np.sign(c[:, 0]), np.ones(len(c)), np.ones(len(c))], 1))[m_]; c = np.where((s > .02)[:, None], day_ra(c.copy(), THAN, .0065), c); dat(a, c)   # cửa tay túm vào bao tay
trai_uv(a); h = chia(a); c = lay(h); t = tay(c); d2_ = np.where(np.abs(c[:, 0]) > .30, (np.abs(c[:, :1]) * [1, 0, 0] + c * [0, 1, 1] - ta) @ tu, -1)
kt = np.abs((np.abs(c[:, :1]) * [1, 0, 0] + c * [0, 1, 1] - ta) @ tu); goc_tay = sm(1.5 - kt / .012) * (np.abs(c[:, 0]) > .30)
bm = bmesh.new(); bm.from_mesh(h.data); vien = np.zeros(len(c)); [vien.__setitem__(v.index, 1) for e in bm.edges if e.is_boundary for v in e.verts]; bm.free()
gh = np.maximum(sm((zd + .070 - c[:, 2]) / .015) * (np.abs(c[:, 0]) < .3), vien * (c[:, 2] > V1[1] - .02) * (np.abs(c[:, 0]) < .12)); gh = np.maximum(gh, goc_tay * .9)
# nẹp cổ cứng: vùng dưới nẹp giữ nguyên dáng, nếp vải toả ra từ đó
def bz(t): return (1 - t) ** 2 * V1 + 2 * t * (1 - t) * (V1 + (V1 - V0) * .55) + t * t * V2
DN = [np.array([[sg * q_[0], q_[1]] for q_ in ([V0 + (V1 - V0) * t for t in np.linspace(0, 1, 12)] + ([bz(t) for t in np.linspace(0, 1, 20)] if sg > 0 else []))]) for sg in (1, -1)]
kc = np.min([np.linalg.norm(c[:, None, [0, 2]] - D_[None], axis=2).min(1) for D_ in DN], 0); kc = np.where(c[:, 1] < yc, kc, np.maximum(0, zc + .02 - c[:, 2])); gh = np.maximum(gh, sm((.066 - kc) / .018) * (np.abs(c[:, 0]) < .2))
rup(h, gh, 45, .045, 9., 22, mem=(1 - sm(np.maximum(gh, sm((d2_ + .055) / .03)) * 1.5)) * (.35 + .65 * sm((t - .2) / .3))); gon(a, h); 
c = lay(h); z = c[:, 2]; m_ = (np.abs(c[:, 0]) < .212 * k_) & (z < zd + .075); C, R = lat_(zd + .03, .04); p = c[:, :2] - C; L = np.linalg.norm(p, axis=1); k = np.minimum(1, (R(np.arctan2(p[:, 1], p[:, 0])) + .008 + .02 * sm((z - zd - .045) / .03)) / L); c[m_, :2] = (C + p * k[:, None])[m_]
for i in np.where(d2_ > -.034)[0]:   # đầu tay áo nằm gọn trong bao tay
    H, n_, _, _ = THAN.find_nearest(Vector(c[i])); s_ = (Vector(c[i]) - H).dot(n_); c[i] = np.array(H + n_ * min(s_, .0065 + .010 * float(sm((-.022 - d2_[i]) / .012))))
dat(h, c); gon(a, h); BO['ao'] = (a, h)   # phần dưới đai ép sát
vach(BO['quan'][1], .005); vach(h, .005)
def dam(ten, G, uvm=None):   # lưới ô G[hàng][cột] -> vật thể; giữ (cột, hàng) để vải chạy lúc đánh
    G = np.asarray(G); n, m = G.shape[:2]; fs = [(i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j) for i in range(n - 1) for j in range(m - 1)]; du = np.linalg.norm(np.diff(G, axis=1), axis=2).mean(); dv = np.linalg.norm(np.diff(G, axis=0), axis=2).mean()
    o = moi(ten, G.reshape(-1, 3), fs, [(j * du, i * dv) for i in range(n) for j in range(m)]); 
    for t, f in (('_GU', lambda k: k % m), ('_GV', lambda k: k // m)): at = o.data.attributes.new(t, 'FLOAT', 'POINT'); at.data.foreach_set('value', np.array([f(k) for k in range(n * m)], np.float32))
    return o
def phang(o, h):   # hướng mặt: tâm vật thể ở trong
    pass
# ==== bao tay da
L_ = np.linalg.norm(X['LeftHand'][0] - tx); bt = vo('bao', lambda c: .010 + .009 * sm((1.45 - tay(c)) / .1), [x for sg in (1, -1) for x in ((tuple((tx + tu * L_ * .37) * [sg, 1, 1]), tuple(-tu * [sg, 1, 1]), lambda c, sg=sg: c.x * sg > .30), (tuple((tx + tu * L_ * .95) * [sg, 1, 1]), tuple(tu * [sg, 1, 1]), lambda c, sg=sg: c.x * sg > .30))], lambda c: abs(c.x) > .36, .016, .007, 6, .007)
trai_uv(bt); BO['bao'] = (bt, chia(bt, 1))
# ==== đai: ba vòng quấn, hơi trễ phía trước
z0, z1 = zd - .026, zd + .070; pts = np.concatenate([lay(h), lay(BO['quan'][1])]); pts = pts[(np.abs(pts[:, 0]) < .205 * k_) & (pts[:, 2] > z0 - .02) & (pts[:, 2] < z1 + .005)]; C, R = bao_loi(pts); zm = (z0 + z1) / 2; _, Rd = bao_loi(pts[pts[:, 2] < zm], C); _, Rt = bao_loi(pts[pts[:, 2] > zm - .005], C); N = 56; hang = [(0, -.004), (.02, .006), (.17, .0085), (.31, .007), (.335, .004), (.36, .009), (.52, .011), (.66, .009), (.685, .005), (.71, .009), (.85, .0085), (.98, .006), (1, -.004)]
def dai_diem(g, u, r): R = lambda a: Rd(a) * (1 - u) + Rt(a) * u; return np.array([C[0] + math.cos(g) * (R(g) + r), C[1] + math.sin(g) * (R(g) + r), z0 + (z1 - z0) * u - .012 * max(0, -math.sin(g)) + (.0035 * math.sin(g * 2 + u * 5) if 0 < u < 1 else 0)])
G = [[dai_diem(j / N * 2 * math.pi, u, r) for j in range(N + 1)] for u, r in hang]; d = dam('dai', G); BO['dai'] = (d, chia(d, 2)); vach(BO['dai'][1], .004)
# nút buộc + hai đầu đai
gx = -1.20; nut = dai_diem(gx, .5, .020); e1 = np.array([-math.sin(gx), math.cos(gx), 0]); e3 = np.array([math.cos(gx), math.sin(gx), 0])
G = []   # dải vải vắt đứng qua đai, thắt ở giữa
for a_ in np.linspace(-.12, 1.12, 13) * math.pi:
    w = .017 + .006 * math.cos(a_) ** 2; hang_ = [nut + np.array([0, 0, .052 * math.cos(a_)]) + e3 * (-.020 + .030 * math.sin(a_) + (.004 * math.cos(b_ * math.pi / 2) if abs(b_) < 1 else -.004) + .0018 * math.cos(b_ * 9)) + e1 * w * b_ for b_ in (-1, -.92, -.6, -.2, .2, .6, .92, 1)]; G.append(hang_)
nu_ = dam('nut', G); BO['nut'] = (nu_, chia(nu_, 2))
# ==== vạt trước, vạt sau: xẻ hai bên hông, trước chồng lên sau
zt = zd + .015; zg = GOI - .035; NC, NH = 36, 16; qm = lay(BO['quan'][1]); rng = np.random.default_rng(3)
Zs = np.linspace(zt, zg, NH + 1); BL = [bao_loi(np.concatenate([pts] if z > zd - .02 else [qm[np.abs(qm[:, 2] - z) < .03]])) for z in Zs]; T_ = np.linspace(-np.pi, np.pi, 361); RR = np.zeros((NH + 1, 361)); CC = np.array([b[0][1] for b in BL]); CC = np.linspace(CC[:4].mean(), CC[-4:].mean(), NH + 1)
for i, (C_, f) in enumerate(BL):   # rủ thẳng xuống từ hông, xoè dần
    r = f(T_) + .009; x = np.maximum(r * np.cos(T_), -9); RR[i] = r if i == 0 else np.maximum(r, RR[i - 1] + (Zs[i - 1] - Zs[i]) * (.06 + .04 * np.abs(np.sin(T_))))
def vat(ten, g0, g1, them, hat):
    G = np.zeros((NH + 1, NC + 1, 3)); ph = rng.uniform(0, 6.28, 3)
    for i in range(NH + 1):
        v = i / NH
        for j in range(NC + 1):
            u = j / NC; g = g0 + (g1 - g0) * u; r = np.interp((g + np.pi) % (2 * np.pi) - np.pi, T_, RR[i]) + them * min(1, v * 6) + 0; nep = (.55 * math.sin(u * 2 * math.pi * 3.3 + ph[0]) + .45 * math.sin(u * 2 * math.pi * 5.2 + ph[1])); r += nep * .015 * sm((v - .06) / .7); G[i, j] = [math.cos(g) * r, CC[i] + math.sin(g) * r, Zs[i]]
    o = dam(ten, G); h = chia(o, 2); z = lay(h)[:, 2]; gv = np.zeros(len(z)); a = h.data.attributes['_GV'].data; gv = np.array([q.value for q in a])
    rup(h, sm((1.05 - gv) / .5), 45, .02, 20., 25, luc=.3)
    if ten == 'vtruoc':   # chỗ hai vạt chồng nhau bên hông: vạt trước nằm ngoài
        c = lay(h); B_ = lay(BO['vsau'][1]); gb = np.arctan2(B_[:, 1] - CC.mean(), B_[:, 0]); rb = np.hypot(B_[:, 0], B_[:, 1] - CC.mean()); g_ = np.arctan2(c[:, 1] - CC.mean(), c[:, 0]); r = np.hypot(c[:, 0], c[:, 1] - CC.mean())
        for i in np.where(np.abs(np.cos(g_)) > .93)[0]:
            m_ = (np.abs(B_[:, 2] - c[i, 2]) < .02) & (np.abs(np.angle(np.exp(1j * (gb - g_[i])))) < .06)
            if m_.any(): k = max(r[i], rb[m_].max() + .005) / r[i]; c[i, 0] *= k; c[i, 1] = CC.mean() + (c[i, 1] - CC.mean()) * k
        dat(h, muot(h, c, 2))
    gon(o, h); BO[ten] = (o, h); return h
c0 = math.radians(7); hs = vat('vsau', -c0, math.pi + c0, .0, 1); ht = vat('vtruoc', math.pi - c0, 2 * math.pi + c0, .007, 2)
# hai đầu đai buông trên vạt trước
TT = cay(ht)
for k, (dx, dai_, xien) in enumerate(((.010, .40, .10), (-.012, .33, -.16))):
    G = []; n = 12
    for i in range(n + 1):
        s_ = i / n * dai_ * k_; hang_ = []
        for j in range(4):
            w = (j / 3 - .5) * (.036 + .012 * i / n); p = nut + e1 * (dx + w + xien * s_) + np.array([0, 0, -.012 - s_]); H = TT.ray_cast(Vector(p + e3 * .3), Vector(-e3)); y = (np.array(H[0]) + e3 * (.009 + .006 * k)) if H[0] is not None else p; hang_.append(y if i > 1 else (y + p) / 2 if i else p)
        G.append(hang_)
    G = np.array(G); G[1:-1] = (G[:-2] + G[1:-1] * 2 + G[2:]) / 4; o = dam(f'duoi{k}', G); BO[f'duoi{k}'] = (o, chia(o, 2))
# ==== nẹp cổ giao lĩnh: dải vải chạy theo mép, bám mặt áo đã rũ
AO_ = cay(BO['ao'][1]); yn = X['Neck'][0][1]
def duong(sg, vao, het):   # điểm dọc mép: sau gáy -> cạnh cổ -> ngực (-> eo bên kia)
    e_ = {}; o_ = BO['ao'][0]; c_ = lay(BO['ao'][1])   # mép lỗ cổ thật của áo, đi từ gáy vòng ra trước
    for p_ in o_.data.polygons:
        for k in p_.edge_keys: e_[k] = e_.get(k, 0) + 1
    m_ = sorted({i for k, n in e_.items() if n == 1 for i in k if abs(c_[i][0]) < .10 and c_[i][2] > V1[1] + .02 and c_[i][0] * sg > -.004}, key=lambda i: -math.atan2(c_[i][1] - yn - .01, abs(c_[i][0]))); q0 = c_[m_]; q0 = q0[(q0[:, 1] > yn - .02) | (q0[:, 2] > V0[1] - .02)]
    P = [np.array([0, q0[0][1], q0[0][2]])] + [p for p in q0 if abs(p[0]) > .012]
    for t in np.linspace(.25, 1, 7): q_ = V0 + (V1 - V0) * t; P.append(np.array([sg * q_[0], None, q_[1]], object))
    if het:
        for t in np.linspace(.12, 1, 9): b = (1 - t) ** 2 * V1 + 2 * t * (1 - t) * (V1 + (V1 - V0) * .55) + t * t * V2; P.append(np.array([sg * b[0], None, b[1]], object))
    if het is None:
        for t in (.12, .24, .36, .48): q_ = V1 + (V1 - V0) * t; P.append(np.array([sg * q_[0], None, q_[1]], object))   # chạy tiếp xuống dưới nẹp chính
    ra = []
    for p in P:
        if p[1] is None: H = AO_.ray_cast(Vector((p[0], -1, p[2])), Vector((0, 1, 0))); H = H if H[0] is not None and H[0].y < yn - .01 else AO_.find_nearest(Vector((p[0], yn - .10, p[2]))); ra.append(np.array(H[0]))
        else: ra.append(np.array(AO_.find_nearest(Vector(p))[0]))
    ra = np.array(ra); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ra, axis=0), axis=1))]; t = np.linspace(0, L[-1], int(L[-1] / .016) + 1); q_ = np.stack([np.interp(t, L, ra[:, i]) for i in range(3)], 1)
    for _ in range(10): q_[1:-1] = (q_[:-2] + 2 * q_[1:-1] + q_[2:]) / 4
    return q_
def nep(ten, sg, rong, cao_, vao, het):
    Q_ = duong(sg, vao, het); G = []; dg = np.gradient(Q_, axis=0); dg /= np.linalg.norm(dg, axis=1, keepdims=True); M = [(0, -.004), (0, 1), (.10, 1.35), (.5, 1.2), (.90, 1.3), (1, .9), (1, -.004)]
    NN = np.array([AO_.find_nearest(Vector(p))[1][:] for p in Q_]); NN[NN @ np.array([0, 0, 1.]) < -.5] *= -1
    for _ in range(14): NN[1:-1] = (NN[:-2] + 2 * NN[1:-1] + NN[2:]) / 4
    NN[0] *= [0, 1, 1]
    for q_, d_, n in zip(Q_, dg, NN):
        n = n / np.linalg.norm(n); w = np.cross(n, d_) * sg; w /= np.linalg.norm(w); hang_ = []
        for a_, b_ in M:
            p = q_ + w * (a_ * rong - vao)
            if ten == 'nep1' and p[1] < yn: u_ = V0 - V1; nn_ = np.array([u_[1], -u_[0]]) / np.linalg.norm(u_); p[[0, 2]] -= nn_ * max(0, (p[[0, 2]] - V1) @ nn_ - .020)   # luồn xuống dưới nẹp chính, dừng ở giữa nẹp
            H = AO_.find_nearest(Vector(p)); m_ = np.array(H[0]); xa_ = np.linalg.norm(m_ - p) if p[1] >= yn else 0; p = m_ + n * (cao_ * b_ if b_ > 0 else b_) if xa_ < .012 or b_ < 0 else p + n * cao_ * b_; hang_.append(p)
        G.append(hang_)
    G = np.array(G).transpose(1, 0, 2); G = G if sg > 0 else G[::-1]; o = dam(ten, G); BO[ten] = (o, chia(o, 1))
nep('lot0', 1, .036, .0042, .015, False); nep('lot1', -1, .036, .0042, .015, False); nep('nep1', -1, .042, .0055, 0, None); nep('nep0', 1, .042, .0095, 0, True)
for t, (o, h_) in BO.items():
    for m_ in list(h_.modifiers): h_.modifiers.remove(m_)
for m_ in list(TH.modifiers):
    if m_.type == 'COLLISION': TH.modifiers.remove(m_)
import os; bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(RA)); print('LUU', RA, round(time.time() - T0), 's')
