"""Nướng màu + bóng + pháp tuyến từ lưới mịn xuống lưới gọn, chép trọng số xương, xuất GLB.
blender -b tai/m4.blend -P nuong.py -- nam ra.glb [màu áo r,g,b] [cỡ ảnh 1536]
GLB: 1 lưới có xương (áo, quần, giày, bao tay, đai, nẹp) + 4 lưới vải (vạt trước, sau, hai đầu đai; thuộc tính _GU _GV = ô lưới vải) + extras.che (điểm thân bị áo che)."""
import bpy, bmesh, sys, os, math, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
A_ = sys.argv[sys.argv.index('--') + 1:]; AI, RA = A_[:2]; AOM = tuple(map(float, A_[2].split(','))) if len(A_) > 2 else (.105, .150, .215); TS = int(A_[3]) if len(A_) > 3 else 1536
S = bpy.context.scene; AR = bpy.data.objects['Armature']; TH = next(o for o in bpy.data.objects if o.name.startswith('than')); X = {b.name[9:]: np.array(b.head_local) for b in AR.data.bones}
TEN = ['giay', 'quan', 'ao', 'bao', 'dai', 'nut', 'lot0', 'lot1', 'nep0', 'nep1', 'vtruoc', 'vsau', 'duoi0', 'duoi1']; VAI = ['vtruoc', 'vsau', 'duoi0', 'duoi1']; O = {t: bpy.data.objects[t] for t in TEN}; H = {t: bpy.data.objects[t + '_min'] for t in TEN}
lay = lambda o: np.array([v.co[:] for v in o.data.vertices])
def dat(o, c): o.data.vertices.foreach_set('co', np.asarray(c, np.float32).ravel()); o.data.update()
def chon(*os_): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active = os_[0]
for o in list(O.values()) + list(H.values()): o.hide_render = False; o.hide_set(False); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; o.modifiers.clear()
LAT = []   # lưới nào mặt đang quay vào trong; lật SAU khi dựng lại lưới mịn (lật trước thì thứ tự điểm đổi)
for t in TEN:
    c = lay(O[t]); f = np.array([[*p.center, *p.normal, p.area] for p in O[t].data.polygons])
    if t in VAI or t in ('dai', 'nut', 'lot0', 'lot1', 'nep0', 'nep1'):
        ra = f[:, :3] - [0, .02, 0]; ra[:, 2] = 0; d = ((ra * f[:, 3:6]).sum(1) * f[:, 6]).sum()
        if d < 0: LAT.append(t)
# UV chung một ảnh: áo, vạt được nhiều chỗ hơn
chon(*O.values()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=True, margin=.004, scale=True); bpy.ops.object.mode_set(mode='OBJECT')
CAP = dict(giay=1, bao=1, lot0=1, lot1=1, nep0=1, nep1=1)
for t in TEN:   # lưới mịn dựng lại từ lưới gọn (đã có UV mới), chép toạ độ đã rũ
    c = lay(H[t]); g = lay(O[t]); h = O[t].copy(); h.data = O[t].data.copy(); S.collection.objects.link(h); chon(h); m = h.modifiers.new('s', 'SUBSURF'); m.levels = CAP.get(t, 2); m.boundary_smooth = 'PRESERVE_CORNERS'; m.uv_smooth = 'NONE'; bpy.ops.object.modifier_apply(modifier='s'); assert len(h.data.vertices) == len(c), t; dat(h, c); bpy.data.objects.remove(H[t]); H[t] = h; h.name = t + '_min'
for t in LAT: O[t].data.flip_normals(); H[t].data.flip_normals()
# ---- chất liệu: màu nền + sợi vải + viền theo thuộc tính mét
toi = tuple(v * .42 for v in AOM); DA = (.060, .030, .016); DEN = (.022, .019, .018); QU = (.085, .082, .084); LOT = (.60, .55, .46)
def thuoc(o, ten, v): a = o.data.attributes.get(ten) or o.data.attributes.new(ten, 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(v, np.float32))
def gia(o, ten): return np.array([q.value for q in o.data.attributes[ten].data])
for t, h in H.items():
    c = lay(h); v = np.full(len(c), 9.); w = np.zeros(len(c))
    if t in ('vtruoc', 'vsau'):
        gu, gv = gia(h, '_GU'), gia(h, '_GV'); n, m = gu.max(), gv.max(); dc = lay(O[t]).reshape(int(m) + 1, int(n) + 1, 3); du = np.linalg.norm(np.diff(dc, axis=1), axis=2).mean(1); dv = np.linalg.norm(np.diff(dc, axis=0), axis=2).mean()
        v = np.minimum(np.minimum(gu, n - gu) * np.interp(gv, np.arange(int(m) + 1), du), (m - gv) * dv)
        if t == 'vtruoc': w = c[:, 0] + .105   # mép áo chồng chạy thẳng xuống
    if t == 'giay': v = c[:, 2]
    if t == 'bao':
        a, b = X['LeftForeArm'], X['LeftHand']; u = (b - a) / np.linalg.norm(b - a); v = ((np.abs(c[:, :1]) * [1, 0, 0] + c * [0, 1, 1]) - a) @ u / np.linalg.norm(b - a); w = np.arctan2(c[:, 1] - (a[1] + (b[1] - a[1]) * v), 1)
    thuoc(h, 'vien', v); thuoc(h, 'phu', w)
def chat(t):
    m = bpy.data.materials.new('m_' + t); m.use_nodes = True; T = m.node_tree; N, Lk = T.nodes, T.links; bs = N['Principled BSDF']; bs.inputs['Roughness'].default_value = 1
    def nut(k, **kw): n = N.new(k); [setattr(n, a, b) for a, b in kw.items()]; return n
    def mau(c): n = nut('ShaderNodeRGB'); n.outputs[0].default_value = (*c, 1); return n.outputs[0]
    def tron(f, a, b, kieu='MIX'): n = nut('ShaderNodeMix', data_type='RGBA', blend_type=kieu); (Lk.new(f, n.inputs[0]) if not isinstance(f, float) else setattr(n.inputs[0], 'default_value', f)); Lk.new(a, n.inputs[6]); Lk.new(b, n.inputs[7]); return n.outputs[2]
    def tinh(op, a, b=0.): n = nut('ShaderNodeMath', operation=op); [Lk.new(x, n.inputs[i]) if not isinstance(x, (int, float)) else setattr(n.inputs[i], 'default_value', x) for i, x in enumerate((a, b))]; return n.outputs[0]
    def nhieu(sc, ct=3, tl=(1, 1, 1)): c = nut('ShaderNodeTexCoord'); p = nut('ShaderNodeMapping'); p.inputs['Scale'].default_value = tl; Lk.new(c.outputs['Object'], p.inputs[0]); n = nut('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = ct; Lk.new(p.outputs[0], n.inputs[0]); return n.outputs[0]
    def dai_(x, a, b): n = nut('ShaderNodeMapRange'); Lk.new(x, n.inputs[0]); n.inputs[1].default_value = a; n.inputs[2].default_value = b; return n.outputs[0]
    at = lambda ten: nut('ShaderNodeAttribute', attribute_name=ten).outputs['Fac']; b = t.rstrip('01'); k = {'ao': AOM, 'vtruoc': AOM, 'vsau': AOM, 'quan': QU, 'giay': DEN, 'bao': DA, 'dai': DEN, 'nut': DEN, 'duoi': DEN, 'lot': LOT, 'nep': toi}[b]
    if b in ('dai', 'nut', 'duoi'): k = (.050, .033, .026)
    col = mau(k); v = at('vien')
    if b in ('vtruoc', 'vsau'):
        col = tron(tinh('LESS_THAN', v, .020), col, mau(toi)); kh = tinh('LESS_THAN', tinh('ABSOLUTE', tinh('SUBTRACT', v, .0208)), .0016); col = tron(kh, col, mau(tuple(x * .3 for x in AOM)))
        if t == 'vtruoc': w = at('phu'); col = tron(tinh('LESS_THAN', tinh('ABSOLUTE', w), .018), col, mau(toi)); kh = tinh('LESS_THAN', tinh('ABSOLUTE', tinh('SUBTRACT', w, -.0195)), .0025); col = tron(kh, col, mau(tuple(x * .2 for x in AOM)))
    if b == 'giay': col = tron(tinh('LESS_THAN', v, .021), col, mau((.20, .165, .12))); 
    if b == 'bao':
        for lo, hi in ((.37, .435), (.885, .96)): col = tron(tinh('MULTIPLY', tinh('GREATER_THAN', v, lo), tinh('LESS_THAN', v, hi)), col, mau(tuple(x * .45 for x in DA)))
        for q in (.53, .64, .75): col = tron(tinh('LESS_THAN', tinh('ABSOLUTE', tinh('SUBTRACT', v, q)), .012), col, mau((.016, .010, .008)))
    n1 = tinh('ADD', tinh('MULTIPLY', nhieu(9., 4), .34), .83); soi = tinh('ADD', tinh('MULTIPLY', tinh('ADD', nhieu(260., 1, (1, 1, .12)), nhieu(260., 1, (.12, .12, 1))), .26), .74)   # loang nhẹ + sợi dọc ngang
    he = tinh('MULTIPLY', n1, soi if b not in ('giay', 'bao') else tinh('ADD', tinh('MULTIPLY', nhieu(60., 4), .5), .75)); z = nut('ShaderNodeSeparateXYZ'); g = nut('ShaderNodeNewGeometry'); Lk.new(g.outputs['Position'], z.inputs[0])
    bui = tron(tinh('MULTIPLY', tinh('SUBTRACT', 1., dai_(z.outputs[2], .0, .30)), .35), col, mau((.22, .18, .13))) if b == 'giay' else col   # bụi đường ở chân
    hs = nut('ShaderNodeVectorMath', operation='SCALE'); Lk.new(bui, hs.inputs[0]); Lk.new(he, hs.inputs[3]); em = nut('ShaderNodeEmission'); Lk.new(hs.outputs[0], em.inputs[0]); em.name = 'EM'; bs.inputs['Base Color'].default_value = (.8, .8, .8, 1); im = nut('ShaderNodeTexImage'); im.name = 'ANH'; return m
for t, h in H.items(): h.data.materials.clear(); h.data.materials.append(chat(t))
S.render.engine = 'CYCLES'; S.cycles.use_denoising = False; S.render.bake.margin = 10
try: p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices(); [setattr(d, 'use', True) for d in p.devices]; S.cycles.device = 'GPU'
except Exception as e: print(e)
W = bpy.data.worlds.new('troi'); S.world = W; W.use_nodes = True; T = W.node_tree; bg = T.nodes['Background']; tc = T.nodes.new('ShaderNodeTexCoord'); sx = T.nodes.new('ShaderNodeSeparateXYZ'); mr = T.nodes.new('ShaderNodeMapRange'); T.links.new(tc.outputs['Generated'], sx.inputs[0]); T.links.new(sx.outputs[2], mr.inputs[0]); mr.inputs[1].default_value = -1; mr.inputs[2].default_value = 1; mr.inputs[3].default_value = .45; mr.inputs[4].default_value = 1.15; T.links.new(mr.outputs[0], bg.inputs[1])   # trời sáng dần từ dưới lên
for o in O.values(): o.hide_render = True
def anh(ten, phi=False): i = bpy.data.images.new(ten, TS, TS, float_buffer=True); i.colorspace_settings.name = 'Non-Color'; return i
def gan(im):
    for h in H.values(): N = h.data.materials[0].node_tree.nodes; N['ANH'].image = im; N.active = N['ANH']
px = lambda i: np.array(i.pixels[:], np.float32).reshape(TS, TS, 4)
ms = list(H.values()); chon(*ms)
MAU = anh('mau'); gan(MAU)
for t in ('duoi0', 'duoi1'): H[t].visible_diffuse = H[t].visible_shadow = False   # đai đung đưa: không in bóng chết lên vạt
for h in ms: N = h.data.materials[0].node_tree; N.links.new(N.nodes['EM'].outputs[0], N.nodes['Material Output'].inputs[0])
S.cycles.samples = 6; bpy.ops.object.bake(type='EMIT', use_clear=True, margin=10)
for h in ms: N = h.data.materials[0].node_tree; N.links.new(N.nodes['Principled BSDF'].outputs[0], N.nodes['Material Output'].inputs[0])
SANG = anh('sang'); gan(SANG); S.cycles.samples = 96; S.render.bake.use_pass_color = False; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, use_clear=True, margin=10)
mau, sang = px(MAU)[..., :3], px(SANG)[..., :3].mean(2); co = sang > .01; r = np.percentile(sang[co], 92); L = np.clip(sang / r, 0, 1.15); print('SANG', r, np.percentile(L[co], [5, 25, 50, 75]))
KQ = mau * (.30 + .78 * L ** 1.15)[..., None]; KQ = np.clip(KQ, 0, 1); sr = np.where(KQ <= .0031308, KQ * 12.92, 1.055 * np.maximum(KQ, 1e-6) ** (1 / 2.4) - .055)
def luu(ten, a, cs): i = bpy.data.images.new(ten, TS, TS, alpha=False); i.colorspace_settings.name = cs; q = np.ones((TS, TS, 4), np.float32); q[..., :3] = a; i.pixels.foreach_set(q.ravel()); i.update(); f = os.path.abspath(os.path.splitext(RA)[0].replace(os.path.dirname(RA), os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tai')) + '_' + ten + '.png'); i.filepath_raw = f; i.file_format = 'PNG'; i.save(); i.pack(); return i
IM = luu('mau_ao', sr, 'sRGB')
# pháp tuyến: bắn từ lưới gọn sang lưới mịn
PT = anh('phap'); PT.generated_color = (.5, .5, 1, 1); S.cycles.samples = 4; first = True
mt = bpy.data.materials.new('vai_ao'); mt.use_nodes = True; N = mt.node_tree; ti = N.nodes.new('ShaderNodeTexImage'); ti.image = PT; N.nodes.active = ti
for o in ms: o.hide_render = True
TH.hide_render = True
for t in TEN: O[t].data.materials.clear(); O[t].data.materials.append(mt); O[t].hide_render = False; H[t].hide_render = False; chon(O[t], H[t]); bpy.ops.object.bake(type='NORMAL', use_selected_to_active=True, cage_extrusion=.012, max_ray_distance=.03, use_clear=first, margin=8); first = False; O[t].hide_render = True; H[t].hide_render = True
q = px(PT)[..., :3]; q[(np.abs(q).sum(2) < .05)] = (.5, .5, 1); IN = luu('phap', q, 'Non-Color')
bs = N.nodes['Principled BSDF']; ti.image = IM; N.links.new(ti.outputs[0], bs.inputs['Base Color']); tn = N.nodes.new('ShaderNodeTexImage'); tn.image = IN; nm = N.nodes.new('ShaderNodeNormalMap'); N.links.new(tn.outputs[0], nm.inputs['Color']); N.links.new(nm.outputs[0], bs.inputs['Normal']); bs.inputs['Roughness'].default_value = .9; mt.use_backface_culling = False
# ---- điểm thân bị che: bắn ra ngoài gặp áo; chừa mép hai vòng
bm = bmesh.new()
for t in ('giay', 'quan', 'ao', 'bao', 'nep0', 'nep1'): bm.from_mesh(O[t].data)
cay = BVHTree.FromBMesh(bm); bm.free(); c = lay(TH); nn = np.array([v.normal[:] for v in TH.data.vertices]); che = np.array([cay.ray_cast(Vector(p - n * .002), Vector(n), .10)[0] is not None for p, n in zip(c, nn)])
E = np.array([e.vertices[:] for e in TH.data.edges])
CO = X['Neck'][2]; CAO = 1 if AI == 'nam' else 1.66 / 1.76
def lan(m, k):
    for _ in range(k): m = m.copy(); a = m[E[:, 0]] & m[E[:, 1]]; bad = np.zeros(len(m), bool); bad[E[~m[E[:, 1]], 0]] = 1; bad[E[~m[E[:, 0]], 1]] = 1; m &= ~bad
    return m
q_ = np.abs(c[:, :1]) * [1, 0, 0] + c * [0, 1, 1]; a_, b_, d_ = X['LeftArm'], X['LeftForeArm'], X['LeftHand']; tay = (np.abs(c[:, 0]) > a_[0] - .01) & (((q_ - b_) @ (d_ - b_)) / ((d_ - b_) @ (d_ - b_)) < .82)   # cả cánh tay trong ống tay áo
vb = CO - (.118 if AI == 'nam' else .070) * CAO; than_ = (c[:, 2] < vb - .05) & (np.abs(c[:, 0]) < a_[0])
than_ |= (c[:, 2] < CO - .02) & (c[:, 2] > 1) & ((np.abs(c[:, 0]) > .105 * CAO) | (c[:, 1] > X['Neck'][1] + .02))   # nách, lưng
che = lan(che, 2) | tay | than_ | ((c[:, 2] < X['LeftLeg'][2] - .12)) | ((c[:, 2] < X['LeftUpLeg'][2] + .08) & (np.abs(c[:, 0]) < .30) & (c[:, 2] > X['LeftLeg'][2] - .2)); ID = [int(round(v.value)) for v in TH.data.attributes['_ID'].data]; che = [ID[i] for i in np.where(che)[0]]; print('CHE', len(che), '/', len(c))
# ---- trọng số: lấy ở điểm gần nhất trên thân, làm mượt theo lưới áo
TN = [g.name for g in TH.vertex_groups]; WT = np.zeros((len(c), len(TN)))
for v in TH.data.vertices:
    for g in v.groups: WT[v.index, g.group] = g.weight
TRI = np.array([t.vertices[:] for t in (TH.data.calc_loop_triangles() or TH.data.loop_triangles)]); bt = BVHTree.FromPolygons([Vector(p) for p in c], TRI.tolist()); ix = {n[9:]: i for i, n in enumerate(TN)}
# ống tay chỉ lấy trọng số của cánh tay (tay buông sát hông, lấy điểm gần nhất thì mép tay áo dính vào eo)
laTay = WT[:, [i for n, i in ix.items() if 'Arm' in n or 'Hand' in n]].sum(1) > .5; TT_ = TRI[laTay[TRI].all(1)]; btT = BVHTree.FromPolygons([Vector(p) for p in c], TT_.tolist())
def quanh_tay(p):
    q = np.array([abs(p[0]), p[1], p[2]]); d = 9; t0 = 0
    for k, (a, b) in enumerate(((X['LeftArm'], X['LeftForeArm']), (X['LeftForeArm'], X['LeftHand']))):
        t = min(1, max(0, (q - a) @ (b - a) / ((b - a) @ (b - a)))); e = np.linalg.norm(q - a - (b - a) * t)
        if e < d: d = e; t0 = k + t
    return d < .105 and t0 > .30 and d / .055 < q[0] / (.150 * CAO)   # gần trục tay hơn gần sườn
def ts(o, m):
    p = lay(o); w = np.zeros((len(p), len(TN)))
    for i, q in enumerate(p):
        tay_ = quanh_tay(q); h, _, k, _ = (btT if tay_ else bt).find_nearest(Vector(q)); tg = (TT_ if tay_ else TRI)[k]; a, b, d = c[tg]; M = np.stack([a, b, d], 1); l = np.clip(np.linalg.lstsq(np.vstack([M, np.ones(3) * 10]), np.r_[np.array(h), 10], rcond=None)[0], 0, 1); w[i] = l / l.sum() @ WT[tg]
    E = np.array([e.vertices[:] for e in o.data.edges]); dm = np.bincount(E.ravel(), minlength=len(p))[:, None]
    for _ in range(m): s = np.zeros_like(w); np.add.at(s, E[:, 0], w[E[:, 1]]); np.add.at(s, E[:, 1], w[E[:, 0]]); w = .5 * w + .5 * s / np.maximum(dm, 1)
    return w
ngon = [i for n, i in ix.items() if 'Hand' in n]
for t in TEN:
    o = O[t]; o.vertex_groups.clear(); o.parent = None
    if t in VAI: continue
    if t in ('dai', 'nut'):   # đai cứng theo từng vòng: mỗi vòng dùng trọng số trung bình của eo ở độ cao đó nên cúi người không hở lưng
        w = ts(o, 0); gv = gia(o, '_GV').astype(int); zv = lay(o)[:, 2]
        if t == 'dai': WD = []; [WD.append((zv[gv == j].mean(), w[gv == j].mean(0))) for j in range(gv.max() + 1)]; WD.sort(key=lambda e: e[0]); [w.__setitem__(gv == j, w[gv == j].mean(0)) for j in range(gv.max() + 1)]
        else: zz = np.array([e[0] for e in WD]); ww = np.array([e[1] for e in WD]); w = np.stack([np.interp(np.full(len(zv), zv.mean()), zz, ww[:, k]) for k in range(ww.shape[1])], 1)
    elif t in ('lot0', 'lot1', 'nep0', 'nep1'):   # cả bề ngang dải dùng chung trọng số nên nẹp không vặn
        w = ts(o, 1); gu, gv = gia(o, '_GU').astype(int), gia(o, '_GV').astype(int); w = w * 1.
        for j in range(gu.max() + 1): w[gu == j] = w[gu == j].mean(0)
    else: w = ts(o, {'giay': 3, 'quan': 6, 'ao': 11, 'bao': 1}[t])
    if t in ('ao', 'bao'):   # áo không theo bàn tay
        for S_ in ('Left', 'Right'): q = [i for n, i in ix.items() if n.startswith(S_ + 'Hand')]; w[:, ix[S_ + 'ForeArm']] += w[:, q].sum(1); w[:, q] = 0
    th = np.sort(w, 1)[:, -4][:, None]; w = np.where(w >= th, w, 0); w /= w.sum(1, keepdims=True)
    for j, n in enumerate(TN):
        g = o.vertex_groups.new(name=n)
        for i in np.where(w[:, j] > .002)[0]: g.add([int(i)], float(w[i, j]), 'REPLACE')
for h in ms: bpy.data.objects.remove(h)
for t in VAI: O[t].name = 'Vai_' + t; O[t].hide_render = False
than = [O[t] for t in TEN if t not in VAI]; chon(*than); bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; o.name = 'tp_ao'; o.hide_render = False
for a in list(o.data.attributes):
    if a.name in ('_GU', '_GV', 'vien', 'phu'): o.data.attributes.remove(a)
o.parent = AR; m = o.modifiers.new('x', 'ARMATURE'); m.object = AR; o['che'] = json.dumps(che, separators=(',', ':'))
print('MAT', sum(len(p.vertices) - 2 for p in o.data.polygons), [sum(len(p.vertices) - 2 for p in O[t].data.polygons) for t in VAI])
chon(o, AR, *[O[t] for t in VAI]); bpy.ops.export_scene.gltf(filepath=os.path.abspath(RA), export_format='GLB', use_selection=True, export_animations=False, export_yup=True, export_attributes=True, export_extras=True, export_image_format='JPEG', export_jpeg_quality=88); print('XONG', RA, os.path.getsize(RA) // 1024, 'KB')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tai', 'nuong_' + AI + '.blend'))
