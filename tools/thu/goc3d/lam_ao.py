"""blender -b tai/tnam.blend -P lam_ao.py -- nam luoi.glb truoc.png sau.png ra.glb
Lưới người mặc võ phục (Hunyuan3D, từ ảnh sửa trên chính ảnh thân gốc) -> chỉ còn bộ đồ, bám cùng bộ xương.
1 căn vào thân gốc theo đầu + bàn tay; 2 bỏ da và tóc; 3 giảm mặt; 4 chiếu màu hai ảnh; 5 trọng số chép từ thân, bốn vạt áo theo xương riêng (Vat*); 6 ghi danh sách điểm thân bị áo che."""
import bpy, bmesh, sys, os, json, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
AI, LUOI, TR, SA, RA = sys.argv[sys.argv.index('--') + 1:]; TS = 1536; MAT = 10000
than = bpy.data.objects['than_' + AI]; ao = bpy.data.objects['Armature']; B = {b.name[9:]: (np.array(b.head_local), np.array(b.tail_local)) for b in ao.data.bones}   # chép ra: sửa khung xương xong thì con trỏ cũ hỏng

J = lambda n, d=0: B[n][1 if d else 0].copy()
tc = np.array([v.co for v in than.data.vertices]); cu = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=LUOI); ob = [o for o in bpy.data.objects if o not in cu and o.type == 'MESH'][0]
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob; ob.parent = None; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in list(bpy.data.objects):
    if o not in cu and o != ob: bpy.data.objects.remove(o)
ob.name = 'ao_' + AI; ob.data.materials.clear(); ob.data.remesh_voxel_size = .0042; ob.data.remesh_voxel_adaptivity = 0; bpy.ops.object.voxel_remesh()   # lưới gốc chồng cạnh -> làm liền khối
me = ob.data; n = len(me.vertices); co = np.zeros(n * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)

# ---- ảnh
def anh(p):   # nền = vùng gần màu nền loang từ mép ảnh vào (cổ áo trắng ở giữa không bị coi là nền)
    im = bpy.data.images.load(os.path.abspath(p)); w, h = im.size; px = np.array(im.pixels[:], np.float32).reshape(h, w, 4)[::-1, :, :3].copy(); nen = np.stack([px[:, :20].mean(1), px[:, -20:].mean(1)]).mean(0)[:, None]
    gan = np.abs(px - nen).max(2) < .07; N = np.zeros_like(gan); N[0] = N[-1] = N[:, 0] = N[:, -1] = True; N &= gan
    for _ in range(12):
        c = N.sum()
        for M, G in ((N, gan), (N[::-1], gan[::-1]), (N.T, gan.T), (N.T[::-1], gan.T[::-1])):
            for y in range(1, len(M)): M[y] |= M[y - 1] & G[y]
        if N.sum() == c: break
    m = ~N
    for _ in range(2): m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    ys, xs = np.where(m); q = (xs.min() - 2, xs.max() + 2, ys.min() - 2, ys.max() + 2)
    for _ in range(3): m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    def lan(px, m, l):
        px = px.copy()
        for _ in range(l):
            for ax, s in ((1, 1), (1, -1), (0, 1), (0, -1)):
                r = np.roll(m, s, ax); t = ~m & r; px[t] = np.roll(px, s, ax)[t]; m = m | t
        return px
    r, g, b = px[..., 0], px[..., 1], px[..., 2]; d = (r > .5) & (r - b > .12) & (r > g + .04) & (g > .58 * r) & (b < .78 * r)
    for _ in range(3): d = d | np.roll(d, 1, 0) | np.roll(d, -1, 0) | np.roll(d, 1, 1) | np.roll(d, -1, 1)
    return lan(px, m, 60), q, lan(px, m & ~d, 40)   # ảnh thứ ba: da đã bị màu vải lấn vào, dùng để tô áo
(F, qf, Fv), (K, qb, Kv) = anh(TR), anh(SA); lo, hi = co.min(0), co.max(0)
for t_, a_ in (('truoc', Fv), ('sau', Kv)): i_ = bpy.data.images.new(t_, a_.shape[1], a_.shape[0]); i_.pixels.foreach_set(np.concatenate([a_[::-1], np.ones(a_.shape[:2] + (1,), np.float32)], 2).ravel()); i_.filepath_raw = os.path.splitext(os.path.abspath(RA))[0] + f'_{t_}.png'; i_.file_format = 'PNG'; i_.save()   # ảnh vải đã bỏ da, để soi
print('KHUNG', qf, qb)
def lay(img, q, x, z, lat):   # x, z ở hệ lưới gốc (trước khi căn)
    u = (x - lo[0]) / (hi[0] - lo[0]); u = 1 - u if lat else u; a = q[0] + u * (q[1] - q[0]); b = q[3] - (z - lo[2]) / (hi[2] - lo[2]) * (q[3] - q[2]); H, W = img.shape[:2]
    a = np.clip(a, 0, W - 1.001); b = np.clip(b, 0, H - 1.001); i, j = a.astype(int), b.astype(int); fa, fb = (a - i)[..., None], (b - j)[..., None]
    return (img[j, i] * (1 - fa) + img[j, i + 1] * fa) * (1 - fb) + (img[j + 1, i] * (1 - fa) + img[j + 1, i + 1] * fa) * fb

# ---- 1. căn: ảnh mặc áo sửa trên chính ảnh thân gốc nên điểm ảnh trùng nhau -> x, z lấy theo khung ảnh gốc; y theo mặt và gáy
tay = J('LeftHand')[0]; tl, th = tc.min(0), tc.max(0); goc = co.copy(); _, q0, _ = anh(os.path.join(os.path.dirname(TR), AI + '_2.png')); q0 = np.array(q0) + (32, 32, 64, 64); print('khung gốc', q0)
sx, sz = (th[0] - tl[0]) / (q0[1] - q0[0]), (th[2] - tl[2]) / (q0[3] - q0[2]); S = np.array([sx * (qf[1] - qf[0]) / (hi[0] - lo[0]), 0, sz * (qf[3] - qf[2]) / (hi[2] - lo[2])]); S[1] = (S[0] + S[2]) / 2
T = np.array([tl[0] + (qf[0] - q0[0]) * sx - lo[0] * S[0], 0, tl[2] + (q0[3] - qf[3]) * sz - lo[2] * S[2]]); mb = than.data.copy(); bvh = BVHTree.FromPolygons([v.co for v in mb.vertices], [p.vertices[:] for p in mb.polygons])
for l in range(15):
    p = goc * S + T; k = np.where((p[:, 2] > J('Head')[2] - .02) & (p[:, 2] < J('Head')[2] + .12))[0][::7]; c = np.array([bvh.find_nearest(Vector(p[i]))[0] for i in k]); T[1] += np.median(c[:, 1] - p[k][:, 1])
co = goc * S + T; day = co[:, 2].min(); print('CAN ti le', S.round(3), 'dời', T.round(3), 'đáy', day.round(3))
PL = co.copy()   # còn cả đầu, tay: dùng đo lệch từng khúc
me.vertices.foreach_set('co', co.ravel()); me.update()

# ---- 2. bỏ da
nm = np.zeros(n * 3); me.vertices.foreach_get('normal', nm); nm = nm.reshape(-1, 3); truoc = nm[:, 1] < 0
mau = np.where(truoc[:, None], lay(F, qf, goc[:, 0], goc[:, 2], False), lay(K, qb, goc[:, 0], goc[:, 2], True)); r, g, b = mau.T
da = (r > .55) & (r - b > .13) & (r > g + .05); trang = (mau.min(1) > .55) & (r - b < .14); x_, z_ = np.abs(co[:, 0]), co[:, 2]
vai = J('LeftArm')[2]; co_ao = np.quantile(z_[trang & (x_ < .12) & (z_ > vai - .1) & ~truoc], .97); print('cổ áo sau cao', round(co_ao, 3), 'vai', round(vai, 3))
bo = (z_ > co_ao + .012) | (da & (x_ < .14) & (z_ > vai - .22) & truoc) | ((x_ < .075) & (co[:, 1] < J('Neck')[1] + .035) & (z_ > co_ao - .005))
for s in ('Left', 'Right'):
    a, e = J(s + 'ForeArm'), J(s + 'Hand'); u = (e - a) / np.linalg.norm(e - a); t = (co - a) @ u / np.linalg.norm(e - a); m = (np.sign(co[:, 0]) == np.sign(e[0])) & (x_ > abs(a[0])); k = m & da & (t > .55)
    bien = min(max(np.quantile(t[k], .03) if k.any() else 1, .84), .99); print(s, 'mép tay', round(bien, 2)); bo |= m & (t > bien)
bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.where(bo)[0]], context='VERTS')
con = []; seen = set()   # bỏ mảnh vụn
for v in bm.verts:
    if v in seen: continue
    q = [v]; seen.add(v); h = []
    while q:
        w = q.pop(); h.append(w)
        for ed in w.link_edges:
            y = ed.other_vert(w)
            if y not in seen: seen.add(y); q.append(y)
    con.append(h)
con.sort(key=len); print('mảnh', [len(c) for c in con[-6:]]); [bmesh.ops.delete(bm, geom=c, context='VERTS') for c in con if len(c) < 1500]
for _ in range(6):   # làm mượt mép cắt
    M = {v: sum((e.other_vert(v).co for e in v.link_edges if e.is_boundary), Vector()) / max(1, sum(e.is_boundary for e in v.link_edges)) for v in bm.verts if v.is_boundary}
    for v, c in M.items(): v.co = v.co.lerp(c, .6)
bm.to_mesh(me); bm.free()

# ---- 3. giảm mặt + gấp mép vào trong
bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
md = ob.modifiers.new('giam', 'DECIMATE'); md.ratio = MAT / len(me.polygons); md.use_symmetry = False; bpy.ops.object.modifier_apply(modifier='giam')
co = np.array([v.co for v in me.vertices]); C0 = co.copy()   # C0 = chỗ khớp điểm ảnh; từ đây mới nắn
def nan(c):   # tay và chân của ảnh 3D lệch trước-sau so với thân gốc: dời theo từng khúc; kéo đế giày chạm đất
    o = c.copy(); vx = J('LeftArm')[0]; G = np.linspace(vx + .04, tc[:, 0].max() - .03, 9)
    for sg in (1, -1):
        dy = []
        for g in G:
            k = lambda P: P[(np.abs(P[:, 0] * sg - g) < .02) & (P[:, 2] > J('LeftHand')[2] - .2) & (P[:, 2] > J('LeftArm')[2] - (g - vx) * 1.5 - .1)][:, 1]
            a_, b_ = k(tc), k(PL); dy.append((a_.min() + a_.max()) / 2 - (b_.min() + b_.max()) / 2)
        print('lệch tay', np.round(dy, 3)); m = c[:, 0] * sg > vx - .06; o[m, 1] += (np.interp(c[m, 0] * sg, G, dy) * np.clip((c[m, 0] * sg - vx + .06) / .1, 0, 1))
    zh = J('Hips')[2]; Z = np.linspace(.1, zh - .15, 8); dy = []
    for z in Z: a_, b_ = tc[np.abs(tc[:, 2] - z) < .015][:, 1], PL[(np.abs(PL[:, 2] - z) < .015)][:, 1]; dy.append((a_.min() + a_.max()) / 2 - (b_.min() + b_.max()) / 2)
    dy = np.array(dy); dy[Z > .62] = 0; print('lệch chân', np.round(dy, 3)); m = c[:, 2] < zh - .1; m &= np.abs(c[:, 0]) < J('LeftForeArm')[0]; o[m, 1] += np.interp(c[m, 2], Z, dy); m = c[:, 2] < zh; o[m, 2] = zh - (zh - c[m, 2]) * (zh + .006) / (zh - day); return o
co = nan(co); day_ = np.zeros_like(co); HO = .009   # đẩy vải ra ngoài thân, lan êm sang vùng quanh (kể cả vạt phủ ngoài quần)
bn = lambda c: bvh.find_nearest(Vector(c))
for i, c in enumerate(co):
    q, no, _, d = bn(c); h = (Vector(c) - q).dot(no)
    if h < HO and d < .09: day_[i] = np.array(no) * (HO - h)
print('phải đẩy', (np.linalg.norm(day_, axis=1) > 0).sum(), '/', len(co), 'xa nhất', np.linalg.norm(day_, axis=1).max().round(3)); kv = KDTree(len(co)); [kv.insert(c, i) for i, c in enumerate(co)]; kv.balance(); dl = np.linalg.norm(day_, axis=1); D2 = day_.copy()
for i, c in enumerate(co):
    q = [(j, d) for _, j, d in kv.find_range(Vector(c), .05)]; w = np.array([(1 - d / .05) ** 2 for _, d in q]); m = (w[:, None] * day_[[j for j, _ in q]]).sum(0) / w.sum(); l = np.linalg.norm(m)
    if l > dl[i] or dl[i] == 0: D2[i] = m
    else: D2[i] = day_[i] * .8 + m * .2 * (dl[i] / max(l, 1e-6) if l > 1e-6 else 0)
co += D2; me.vertices.foreach_set('co', co.ravel()); me.update()
bm = bmesh.new(); bm.from_mesh(me); bm.normal_update(); L0 = bm.verts.layers.float_vector.new('c0')
for v, c in zip(bm.verts, C0): v[L0] = c
bd = [e for e in bm.edges if e.is_boundary]; q = bmesh.ops.extrude_edge_only(bm, edges=bd)['geom']; vs = [v for v in q if isinstance(v, bmesh.types.BMVert)]
for v in vs:
    c, no, i, d = bvh.find_nearest(v.co); v.co = v.co.lerp(c, min(1, max(0, (d - .001)) / max(d, 1e-4)) * .85) if d < .06 else v.co
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); me.update(); C0 = np.array([a.vector[:] for a in me.attributes['c0'].data]); me.attributes.remove(me.attributes['c0']); print('LUOI AO', len(me.vertices), 'điểm', len(me.polygons), 'mặt')
for p in me.polygons: p.use_smooth = True

# ---- 4. màu
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(66), island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
co = np.array([v.co for v in me.vertices]); nm = np.array([v.normal[:] for v in me.vertices]); me.calc_loop_triangles(); uv = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2) * TS
lv = np.array([l.vertex_index for l in me.loops]); tam = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices[:] for p in me.polygons]); che = np.zeros((len(co), 2), bool)
for i in range(len(co)):
    for j, dy in enumerate((-1, 1)): che[i, j] = tam.ray_cast(Vector(co[i] + nm[i] * .004 + np.array([0, dy * .004, 0])), Vector((0, dy, 0)), 2)[0] is not None
eo = J('Spine')[2]; hong = J('Hips')[2]; got = J('LeftLeg')[2]
px = lambda c, q, x, z, l: lay(c, q, (x - T[0]) / S[0], (z - T[2]) / S[2], l)
s_ = np.clip((nm[:, 1] + .2) / .4, 0, 1); s_ = s_ * s_ * (3 - 2 * s_); cf, cb = px(Fv, qf, C0[:, 0], C0[:, 2], False), px(Kv, qb, C0[:, 0], C0[:, 2], True)
kf = (1 - s_) * np.where(che[:, 0], .02, 1); kb = s_ * np.where(che[:, 1], .02, 1); thay = np.maximum(kf, kb) > .25   # thấy rõ từ ít nhất một phía
sat = lambda c: c.max(-1) - c.min(-1)
vm = (cf * kf[:, None] + cb * kb[:, None]) / (kf + kb + 1e-6)[:, None]
print('điểm khuất', (~thay).sum())
MANG = lambda k: np.median(vm[k], 0)
gau = None   # gấu vạt áo: thấp nhất của màu áo ở mặt trước giữa
tren = thay & (np.abs(co[:, 0]) < .08) & (co[:, 2] > eo + .12) & (co[:, 2] < vai - .1); MAO = MANG(tren & (sat(vm) > .12)); quan = thay & (co[:, 2] > got + .02) & (co[:, 2] < got + .16) & (co[:, 2] < hong); MQ = MANG(quan); print('màu áo', MAO.round(2), 'quần', MQ.round(2))
la_ao = thay & (np.linalg.norm(vm / (vm.sum(1)[:, None] + .05) - MAO / (MAO.sum() + .05), axis=1) < np.linalg.norm(vm / (vm.sum(1)[:, None] + .05) - MQ / (MQ.sum() + .05), axis=1)) & (co[:, 2] < eo + .02) & (co[:, 2] > got) & (np.abs(co[:, 0]) < .3)   # trong tầm vạt, không lẫn tay áo
gau = np.quantile(co[la_ao][:, 2], .01); kd = KDTree(int(la_ao.sum())); [kd.insert(co[i], i) for i in np.where(la_ao)[0]]; kd.balance(); kc = np.array([kd.find(c)[2] for c in co])
vung = (co[:, 2] < eo) & (co[:, 2] > gau - .01); yc = J('LeftUpLeg')[1]; trong = ~thay & (np.sign(co[:, 1] - yc) * nm[:, 1] < -.3) & (kc < .035); bu = np.clip(np.median(vm[ thay & la_ao & (nm[:, 1] < -.5)], 0) / np.maximum(np.median(vm[ thay & la_ao & (nm[:, 1] > .5)], 0), .02), .6, 1.6)
ks = np.clip((sat(cb) - .06) / .08, 0, 1)[:, None]; cb = cb * (1 + (bu - 1) * ks); vm = (cf * kf[:, None] + cb * kb[:, None]) / (kf + kb + 1e-6)[:, None]
ngoai = ~thay & (np.sign(co[:, 1] - yc) * nm[:, 1] > .3); quan_ro = (thay & ~la_ao & (kc > .008)) | ngoai; vat = vung & (np.abs(co[:, 0]) < .3) & (la_ao | trong | ((kc < .022) & ~quan_ro))
ed_ = np.array([e.vertices[:] for e in me.edges]); d_ = np.maximum(np.bincount(ed_.ravel(), minlength=len(co)), 1)
for _ in range(3): p_ = (np.bincount(ed_[:, 0], vat[ed_[:, 1]].astype(float), len(co)) + np.bincount(ed_[:, 1], vat[ed_[:, 0]].astype(float), len(co))) / d_; vat = vung & np.where(p_ > .62, True, np.where(p_ < .3, False, vat))
kv_ = KDTree(int(thay.sum())); [kv_.insert(co[i], i) for i in np.where(thay)[0]]; kv_.balance(); vk = vm.copy()   # chỗ khuất (nách, trong tay áo): lấy màu vải thấy rõ gần nhất
KHv = (~thay).astype(float)
for i in np.where(~thay)[0]:
    q = kv_.find_n(co[i], 7); vk[i] = np.median([vm[j] for _, j, _ in q], 0)
    if co[i, 2] > eo and q[0][2] < .016: KHv[i] = 0   # gờ cổ áo, nếp nhỏ: vẫn lấy thẳng từ ảnh
print('gấu vạt', gau.round(3), 'điểm vạt', vat.sum(), 'eo', eo.round(3))
POS = np.zeros((TS, TS, 3)); NOR = np.zeros((TS, TS, 3)); KH = np.zeros((TS, TS)); VA = np.zeros((TS, TS)); VK = np.zeros((TS, TS, 3)); COV = np.zeros((TS, TS), bool)
for t in me.loop_triangles:
    l = list(t.loops); q = uv[l]; x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 2, TS); gx, gy = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); d = (q[1, 1] - q[2, 1]) * (q[0, 0] - q[2, 0]) + (q[2, 0] - q[1, 0]) * (q[0, 1] - q[2, 1])
    if abs(d) < 1e-9: continue
    a = ((q[1, 1] - q[2, 1]) * (gx - q[2, 0]) + (q[2, 0] - q[1, 0]) * (gy - q[2, 1])) / d; b = ((q[2, 1] - q[0, 1]) * (gx - q[2, 0]) + (q[0, 0] - q[2, 0]) * (gy - q[2, 1])) / d; c = 1 - a - b; yy, xx = np.where((a >= -.03) & (b >= -.03) & (c >= -.03))
    if not len(yy): continue
    w = np.stack([a[yy, xx], b[yy, xx], c[yy, xx]], 1); vi = lv[l]; Y, X = y0 + yy, x0 + xx; POS[Y, X] = w @ C0[vi]; NOR[Y, X] = w @ nm[vi]; KH[Y, X] = w @ KHv[vi]; VA[Y, X] = w @ vat[vi].astype(float); VK[Y, X] = w @ vk[vi]; COV[Y, X] = True
NOR /= np.maximum(np.linalg.norm(NOR, axis=2, keepdims=True), 1e-6); s = np.clip((NOR[..., 1] + .2) / .4, 0, 1); s = (s * s * (3 - 2 * s))[..., None]
tb = lambda c, m: np.median(c[m], 0)
print('bù màu lưng', bu.round(2))   # hai ảnh lệch tông: kéo màu áo ở lưng về màu áo ở trước
cb_ = px(Kv, qb, POS[..., 0], POS[..., 2], True); ks = np.clip((sat(cb_) - .06) / .08, 0, 1)[..., None]; cb_ = cb_ * (1 + (bu - 1) * ks)
col = px(Fv, qf, POS[..., 0], POS[..., 2], False) * (1 - s) + cb_ * s; khuat = np.clip((KH - .35) / .3, 0, 1)[..., None]; vz = ((POS[..., 2] < eo - .03) & (POS[..., 2] > got - .1))[..., None]
col = np.where(vz, col, col * (1 - khuat) + VK * khuat); col = np.where(vz, col * (1 - khuat) + np.where(VA[..., None] > .5, MAO * .7, MQ * .8) * khuat, col)
lon = col.max(-1, keepdims=True); hue = lambda c: c / (c.sum(-1, keepdims=True) + 1e-3); giong = (np.abs(hue(col) - hue(MAO)).max(-1) < .13) & (lon[..., 0] > .10); sg_ = col.sum(-1) / MAO.sum()   # vải áo: bỏ vệt tối do bóng in sẵn trong ảnh
col = np.where((giong & (sg_ < .82))[..., None], MAO * np.maximum(.82 - (.82 - sg_) * .25, .7)[..., None], col); trg = (col.min(-1) > .5) & (POS[..., 2] > eo) & (POS[..., 2] < vai - .10) & (np.abs(POS[..., 0]) > .095) & (np.abs(POS[..., 0]) < .2); col[trg] = MAO * .9
VAT = VA > .5; vz2 = vz[..., 0] & (POS[..., 2] < eo - .075); col = np.where((vz2 & VAT & ~giong)[..., None], MAO * .8, col); lech = (np.abs(hue(col) - hue(MAO)).max(-1) < np.abs(hue(col) - hue(MQ)).max(-1)) & (lon[..., 0] > .03); col = np.where((vz2 & ~VAT & (giong | lech))[..., None], MQ * .85, col)   # vạt chỉ mang màu áo, quần chỉ mang màu quần
ok = COV.copy(); col[~ok] = 0
for _ in range(10):
    for ax, sh in ((0, 1), (0, -1), (1, 1), (1, -1)):
        r_ = np.roll(ok, sh, ax); t = ~ok & r_; col[t] = np.roll(col, sh, ax)[t]; ok = ok | t
out = np.ones((TS, TS, 4), np.float32); out[..., :3] = np.clip(col, 0, 1); im = bpy.data.images.new('ao_' + AI, TS, TS, alpha=False); im.pixels.foreach_set(out.ravel()); im.filepath_raw = os.path.splitext(os.path.abspath(RA))[0] + '_mau.png'; im.file_format = 'PNG'; im.save(); im.pack()
mt = bpy.data.materials.new('ao_' + AI); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im; nt.links.new(tx.outputs['Color'], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .9; me.materials.append(mt)

# vạt quét từ ảnh mỏng, dính quần, mép rách -> bỏ, dựng hai tấm mới (trước, sau) từ dưới đai tới gấu
bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); xoa = [f for f in bm.faces if any(vat[v.index] for v in f.verts) and max(v.co.z for v in f.verts) < eo - .045]; bmesh.ops.delete(bm, geom=xoa, context='FACES_ONLY'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
seen = set()
for v0 in list(bm.verts):   # mảnh vụn còn sót
    if v0 in seen: continue
    q = [v0]; seen.add(v0); h = []
    while q:
        w = q.pop(); h.append(w)
        for e in w.link_edges:
            y = e.other_vert(w)
            if y not in seen: seen.add(y); q.append(y)
    if len(h) < 60: [bm.verts.remove(v) for v in h]
bm.to_mesh(me); bm.free(); me.update(); co = np.array([v.co for v in me.vertices]); cu_n = len(co)
tq = np.concatenate([tc, co]); tq = tq[(np.abs(tq[:, 0]) < .3)]; NT, NZ = 17, 12; zt, zd = eo - .035, gau; Zs = np.linspace(zt, zd, NZ); G = np.radians(np.linspace(-1, 1, NT) * 72); cy = J('Hips')[1]; PV, PF, PU = [], [], []
for f_ in (-1, 1):   # -1 trước, 1 sau
    bk = np.zeros((NZ, NT)); hs_ = np.stack([np.sin(G), np.cos(G) * f_], 1)
    for i, z in enumerate(Zs): l = tq[np.abs(tq[:, 2] - z) < .02]; xy = np.stack([l[:, 0], l[:, 1] - cy], 1); bk[i] = (xy @ hs_.T).max(0)   # bao lồi của hông + quần
    P_ = np.zeros((NZ, NT, 2))
    for i in range(NZ):
        for j in range(NT):   # giao của bao lồi theo tia
            c_ = hs_ @ hs_[j]; m_ = c_ > .2; P_[i, j] = hs_[j] * (bk[i][m_] / c_[m_]).min()
    rr = np.linalg.norm(P_, axis=2); rr = np.maximum.accumulate(rr, 0); rr[1:-1] = (rr[:-2] + rr[1:-1] * 2 + rr[2:]) / 4; rr += np.linspace(.004, .024, NZ)[:, None] + np.cos(G * 9)[None] * np.linspace(0, .004, NZ)[:, None]; n0 = len(PV)
    for i in range(NZ):
        for j in range(NT): g_ = G[j] * (1 - .10 * i / NZ); PV.append((np.sin(g_) * rr[i, j], cy + f_ * np.cos(g_) * rr[i, j], Zs[i])); PU.append((j / (NT - 1), 1 - i / (NZ - 1)))
    for i in range(NZ - 1):
        for j in range(NT - 1): q = [n0 + i * NT + j, n0 + i * NT + j + 1, n0 + (i + 1) * NT + j + 1, n0 + (i + 1) * NT + j]; PF.append(q[::-1] if f_ < 0 else q)
mv = bpy.data.meshes.new('vat'); mv.from_pydata([tuple(map(float, p)) for p in PV], [], PF); mv.update(); ul = mv.uv_layers.new(name=me.uv_layers.active.name)
for l in mv.loops: ul.data[l.index].uv = PU[l.vertex_index]
ap = np.ones((256, 256, 4), np.float32); yy_, xx_ = np.mgrid[0:256, 0:256]; b_ = np.minimum(np.minimum(xx_, 255 - xx_) * 1.0, yy_ * 1.3); k_ = 1 + .05 * np.sin(xx_ / 255 * 23) + .04 * (yy_ / 255 - .5); k_ = np.where((b_ > 7) & (b_ < 9.5), k_ * .72, k_); ap[..., :3] = MAO * k_[..., None]; iv = bpy.data.images.new('vat_' + AI, 256, 256, alpha=False); iv.pixels.foreach_set(ap.ravel()); iv.pack()
m2 = bpy.data.materials.new('vat_' + AI); m2.use_nodes = True; nt = m2.node_tree; bs = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = iv; nt.links.new(tx.outputs['Color'], bs.inputs['Base Color']); mv.materials.append(m2)
for p in mv.polygons: p.use_smooth = True
ov = bpy.data.objects.new('vat', mv); bpy.context.scene.collection.objects.link(ov); bpy.ops.object.select_all(action='DESELECT'); ov.select_set(True); ob.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.object.join(); me = ob.data
co = np.array([v.co for v in me.vertices]); vat = np.arange(len(co)) >= cu_n; print('vạt mới', vat.sum(), 'điểm; lưới áo', len(me.polygons), 'mặt')

# ---- 5. xương vạt + trọng số
bpy.context.view_layer.objects.active = ao; bpy.ops.object.mode_set(mode='EDIT'); eb = ao.data.edit_bones; VT = {}
for ten, sx, sy in (('VatTruocTrai', 1, -1), ('VatTruocPhai', -1, -1), ('VatSauTrai', 1, 1), ('VatSauPhai', -1, 1)):
    k = vat & (np.sign(co[:, 0]) == sx) & (np.sign(co[:, 1]) == sy); tr = co[k & (co[:, 2] > eo - .1)]; du = co[k & (co[:, 2] < gau + .05)]; a = np.array([sx * .07, np.median(tr[:, 1]) if len(tr) else sy * .1, eo - .04]); e_ = np.array([sx * .09, np.median(du[:, 1]) if len(du) else sy * .13, gau]); VT[ten] = (a, e_, sx, sy)
    e = eb.new(ten); e.head = a; e.tail = e_; e.parent = eb['mixamorigHips']
bpy.ops.object.mode_set(mode='OBJECT'); ob.parent = ao; [ob.vertex_groups.new(name=g.name) for g in than.vertex_groups]; [ob.vertex_groups.new(name=t) for t in VT]
gi = {g.name: g.index for g in ob.vertex_groups}; ng = len(gi); TW = np.zeros((len(tc), ng))
for v in than.data.vertices:
    for q in v.groups: TW[v.index, gi[than.vertex_groups[q.group].name]] = q.weight
kt = KDTree(len(tc)); [kt.insert(c, i) for i, c in enumerate(tc)]; kt.balance(); W = np.zeros((len(co), ng))
for i, c in enumerate(co):
    for _, j, d in kt.find_n(c, 8): W[i] += TW[j] / (d + .004) ** 2
W /= W.sum(1)[:, None]
ed = np.array([e.vertices[:] for e in me.edges]); dem = np.bincount(ed.ravel(), minlength=len(co))[:, None]
def muot(W, l, k=None):
    for _ in range(l):
        s = np.zeros_like(W); np.add.at(s, ed[:, 0], W[ed[:, 1]]); np.add.at(s, ed[:, 1], W[ed[:, 0]]); N = W * .5 + s / np.maximum(dem, 1) * .5; W = N if k is None else np.where(k[:, None], N, W)
    return W
W = muot(W, 3)
f = np.clip((eo - .05 - co[:, 2]) / .07, 0, 1); f = np.where(vat, f * f * (3 - 2 * f), 0); f = muot(f[:, None], 1, vat)[:, 0]*vat; V = np.zeros_like(W); l_ = np.clip(co[:, 0] / .07 * .5 + .5, 0, 1); l_ = l_ * l_ * (3 - 2 * l_); s1 = np.clip(co[:, 1] / .08 * .5 + .5, 0, 1)
for t, (a, e_, sx, sy) in VT.items(): V[:, gi[t]] = (l_ if sx > 0 else 1 - l_) * (s1 if sy > 0 else 1 - s1)
Hh = np.zeros(ng); Hh[gi['mixamorigHips']] = 1; nen_v = np.where(vat[:, None], Hh, W); g_ = np.clip((eo + .03 - co[:, 2]) / .05, 0, 1)[:, None]; W = np.where(vat[:, None], W * (1 - g_) + nen_v * g_, W); W = W * (1 - f[:, None]) + V * f[:, None]
thu = np.sort(W, 1)[:, -4][:, None]; W = np.where(W >= thu, W, 0); W /= W.sum(1)[:, None]
for i, j in zip(*np.where(W > .004)): ob.vertex_groups[int(j)].add([int(i)], float(W[i, j]), 'REPLACE')
m = ob.modifiers.new('Armature', 'ARMATURE'); m.object = ao

# ---- 6. điểm thân bị che: tia ra ngoài gặp áo, lùi 2 cm khỏi mép hở
kin = np.ones(len(tc), bool); ax_ = np.abs(tc[:, 0]); kin &= ~((tc[:, 2] > co_ao - .07) & (ax_ < .13)) & ~((tc[:, 2] > vai - .13) & (ax_ < .085) & (tc[:, 1] < J('Neck')[1])) & (tc[:, 2] < co_ao)
for s in ('Left', 'Right'): a, e = J(s + 'ForeArm'), J(s + 'Hand'); u = (e - a) / np.linalg.norm(e - a); kin &= ~((np.sign(tc[:, 0]) == np.sign(e[0])) & (ax_ > abs(a[0])) & ((tc - a) @ u / np.linalg.norm(e - a) > .86))
kin &= ~((tc[:, 2] < hong + .02) & (tc[:, 2] > got + .1) & (ax_ < J('LeftForeArm')[0]))   # đùi có quần soóc sẫm: để lại làm lớp lót dưới quần
print('thân bị che', kin.sum(), '/', len(tc)); ob['che'] = json.dumps(np.where(kin)[0].tolist(), separators=(',', ':'))
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); ao.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(os.path.abspath(RA))[0] + '.blend')
bpy.ops.export_scene.gltf(filepath=os.path.abspath(RA), export_format='GLB', use_selection=True, export_animations=False, export_yup=True, export_image_format='JPEG', export_extras=True); print('XONG', RA, os.path.getsize(RA) // 1024, 'KB')
