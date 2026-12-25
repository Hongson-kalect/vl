"""blender -b --factory-startup -P lam_goc.py -- nam|nu vào.fbx ra.glb [màu.jpg]
Có màu.jpg (Tripo tô, UV sẵn trong FBX) thì dùng thẳng; không có thì tự trải UV và chiếu màu từ hai ảnh.
Lưới trơn của Tripo -> thân gốc dùng được: chuẩn cỡ (mét), trải UV, chiếu màu từ ảnh trước + ảnh lưng, đặt xương tên Mixamo, gán trọng số, xuất GLB.
Mặt trước nhìn về -y, trái của nhân vật = +x, cao = z. Thế gốc giữ dáng chữ A (vai không méo); trang xem tự đổi sang chữ T khi chép động tác."""
import bpy, sys, os, numpy as np
from mathutils import Vector
AI, VAO, RA, *MAU = sys.argv[sys.argv.index('--') + 1:]
ANH = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'anh', 'figure_lib', 'goc_3d')
CAO = {'nam': 1.76, 'nu': 1.66}[AI]; TS = 1024
# mốc khớp trên ảnh trước (896x1216), nửa trái ảnh = bên phải nhân vật; đối xứng qua x giữa
K = 896 / 500
MOC = {'nam': dict(Hips=(250, 318), Spine=(250, 285), Spine1=(250, 240), Spine2=(250, 190), Neck=(250, 112), Head=(250, 88), Top=(250, 2), Sh0=(238, 128), Arm=(172, 146), ForeArm=(110, 222), Hand=(48, 292), Fi1=(27, 322), Fi2=(15, 337), Fi3=(5, 350), Th1=(45, 304), Th2=(43, 326), UpLeg=(212, 332), Leg=(200, 480), Foot=(181, 636)),
       'nu': dict(Hips=(250, 318), Spine=(250, 285), Spine1=(250, 240), Spine2=(250, 192), Neck=(250, 114), Head=(250, 92), Top=(250, 6), Sh0=(240, 130), Arm=(193, 146), ForeArm=(128, 222), Hand=(66, 290), Fi1=(44, 320), Fi2=(32, 334), Fi3=(20, 346), Th1=(62, 302), Th2=(60, 324), UpLeg=(219, 332), Leg=(207, 472), Foot=(194, 632))}[AI]

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=VAO)
ob = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
for o in list(bpy.context.scene.objects):
    if o != ob: bpy.data.objects.remove(o)
bpy.context.view_layer.objects.active = ob; ob.select_set(True); ob.parent = None
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); ob.name = 'than_' + AI; me = ob.data; me.materials.clear()
co = np.array([v.co[:] for v in me.vertices]); lo, hi = co.min(0), co.max(0); k = CAO / (hi[2] - lo[2])
co = (co - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]) * k; me.vertices.foreach_set('co', co.ravel()); me.update(); lo, hi = co.min(0), co.max(0)
bpy.ops.object.shade_smooth()

# ---- ảnh: bỏ vài điểm mép (nét viền, nền lẫn vào) rồi kéo màu mép ra ngoài -> mặt hông lấy đúng màu theo độ cao
def tai(p):
    im = bpy.data.images.load(p); im.colorspace_settings.name = 'sRGB'; w, h = im.size
    px = np.array(im.pixels[:], np.float32).reshape(h, w, 4)[::-1, :, :3].copy(); nen = np.median(px[:40, :40].reshape(-1, 3), 0)
    m = np.abs(px - nen).max(2) > .10
    for _ in range(2): m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)   # bỏ đốm lẻ
    ys, xs = np.where(m); q = (xs.min() - 2, xs.max() + 2, ys.min() - 2, ys.max() + 2)
    for _ in range(4): m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    for _ in range(90):
        for ax, s in ((1, 1), (1, -1), (0, 1), (0, -1)):
            r = np.roll(m, s, ax); t = ~m & r; px[t] = np.roll(px, s, ax)[t]; m = m | t
    return px, q
(F, qf), (B, qb) = tai(f'{ANH}/{AI}_2.png'), tai(f'{ANH}/{AI}_sau.png'); print('KHUNG ANH', qf, qb)
def lay(img, q, x, z, lat):
    u = (x - lo[0]) / (hi[0] - lo[0]); u = 1 - u if lat else u
    a = q[0] + u * (q[1] - q[0]); b = q[3] - (z - lo[2]) / (hi[2] - lo[2]) * (q[3] - q[2]); H, W = img.shape[:2]
    a = np.clip(a, 0, W - 1.001); b = np.clip(b, 0, H - 1.001); i, j = a.astype(int), b.astype(int); fa, fb = (a - i)[..., None], (b - j)[..., None]
    return (img[j, i] * (1 - fa) + img[j, i + 1] * fa) * (1 - fb) + (img[j + 1, i] * (1 - fa) + img[j + 1, i + 1] * fa) * fb

# ---- UV + nướng màu
if MAU:
    im = bpy.data.images.load(os.path.abspath(MAU[0])); im.scale(TS, TS); im.pack()
else:
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(66), island_margin=.006); bpy.ops.object.mode_set(mode='OBJECT')
    me.calc_loop_triangles(); uv = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2) * TS
    nm = np.array([v.normal[:] for v in me.vertices]); lv = np.array([l.vertex_index for l in me.loops]); POS = np.zeros((TS, TS, 3)); NOR = np.zeros((TS, TS, 3)); COV = np.zeros((TS, TS), bool)
    for t in me.loop_triangles:
        l = list(t.loops); q = uv[l]; x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 2, TS)
        gx, gy = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); d = (q[1, 1] - q[2, 1]) * (q[0, 0] - q[2, 0]) + (q[2, 0] - q[1, 0]) * (q[0, 1] - q[2, 1])
        if abs(d) < 1e-9: continue
        a = ((q[1, 1] - q[2, 1]) * (gx - q[2, 0]) + (q[2, 0] - q[1, 0]) * (gy - q[2, 1])) / d; b = ((q[2, 1] - q[0, 1]) * (gx - q[2, 0]) + (q[0, 0] - q[2, 0]) * (gy - q[2, 1])) / d; c = 1 - a - b
        yy, xx = np.where((a >= -.03) & (b >= -.03) & (c >= -.03))
        if not len(yy): continue
        w = np.stack([a[yy, xx], b[yy, xx], c[yy, xx]], 1); vi = lv[l]; POS[y0 + yy, x0 + xx] = w @ co[vi]; NOR[y0 + yy, x0 + xx] = w @ nm[vi]; COV[y0 + yy, x0 + xx] = True
    NOR /= np.maximum(np.linalg.norm(NOR, axis=2, keepdims=True), 1e-6)
    s = np.clip((NOR[..., 1] + .22) / .44, 0, 1); s = (s * s * (3 - 2 * s))[..., None]
    col = lay(F, qf, POS[..., 0], POS[..., 2], False) * (1 - s) + lay(B, qb, POS[..., 0], POS[..., 2], True) * s
    dau = lo[2] + (qf[3] - MOC['Head'][1] * K) / (qf[3] - qf[2]) * (hi[2] - lo[2]); hd = co[co[:, 2] > dau + .05]; ym = (hd[:, 1].min() + hd[:, 1].max()) / 2
    gay = COV & (POS[..., 2] > dau + .035) & (POS[..., 1] > ym + .035); col[gay] = lay(B, qb, POS[..., 0] * .45, np.maximum(POS[..., 2], dau + .07), True)[gay]   # nửa sau đầu luôn là tóc
    ok = COV.copy(); col[~ok] = 0
    for _ in range(10):
        for ax, sh in ((0, 1), (0, -1), (1, 1), (1, -1)):
            r = np.roll(ok, sh, ax); t = ~ok & r; col[t] = np.roll(col, sh, ax)[t]; ok = ok | t
    out = np.ones((TS, TS, 4), np.float32); out[..., :3] = col
    im = bpy.data.images.new('da_' + AI, TS, TS, alpha=False); im.pixels.foreach_set(out.ravel()); im.filepath_raw = os.path.splitext(RA)[0] + '_mau.png'; im.file_format = 'PNG'; im.save(); im.pack()
mt = bpy.data.materials.new('da_' + AI); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im
nt.links.new(tx.outputs['Color'], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .9; me.materials.append(mt)

# ---- xương
def P(n, s=0, r=.05):   # mốc ảnh -> toạ độ; độ sâu = giữa thân ở chỗ đó
    x, y = MOC[n]; X = lo[0] + (x * K - qf[0]) / (qf[1] - qf[0]) * (hi[0] - lo[0]); Z = lo[2] + (qf[3] - y * K) / (qf[3] - qf[2]) * (hi[2] - lo[2]); X = 0 if s == 0 else abs(X) * s
    d = np.hypot(co[:, 0] - X, co[:, 2] - Z); g = co[d < max(r, np.sort(d)[12])][:, 1]; return Vector((X, (g.min() + g.max()) / 2, Z))
ar = bpy.data.armatures.new('Armature'); ao = bpy.data.objects.new('Armature', ar); bpy.context.scene.collection.objects.link(ao); bpy.context.view_layer.objects.active = ao; bpy.ops.object.mode_set(mode='EDIT')
def xg(n, a, b, cha=None):
    e = ar.edit_bones.new('mixamorig' + n); e.head = a; e.tail = b
    if cha: e.parent = ar.edit_bones['mixamorig' + cha]
truc = [('Hips', 'Spine'), ('Spine', 'Spine1'), ('Spine1', 'Spine2'), ('Spine2', 'Neck'), ('Neck', 'Head'), ('Head', 'Top')]; cha = None
for a, b in truc: xg(a, P(a), P(b), cha); cha = a
for s, S in ((1, 'Left'), (-1, 'Right')):
    p = {n: P(n, s, .02 if n[:2] in ('Fi', 'Th') else .05) for n in ('Sh0', 'Arm', 'ForeArm', 'Hand', 'Fi1', 'Fi2', 'Fi3', 'Th1', 'Th2', 'UpLeg', 'Leg', 'Foot')}
    xg(S + 'Shoulder', p['Sh0'], p['Arm'], 'Spine2'); xg(S + 'Arm', p['Arm'], p['ForeArm'], S + 'Shoulder'); xg(S + 'ForeArm', p['ForeArm'], p['Hand'], S + 'Arm'); xg(S + 'Hand', p['Hand'], p['Fi1'], S + 'ForeArm')
    xg(S + 'HandMiddle1', p['Fi1'], p['Fi2'], S + 'Hand'); xg(S + 'HandMiddle2', p['Fi2'], p['Fi3'], S + 'HandMiddle1'); xg(S + 'HandThumb1', p['Th1'], p['Th2'], S + 'Hand')   # bốn ngón chung một chuỗi, đủ để nắm chuôi kiếm
    f = p['Foot']; ban = co[(co[:, 2] < .05 * CAO) & (np.sign(co[:, 0]) == s)]; mui = ban[:, 1].min(); gan = f.y + (mui - f.y) * .62; tx_ = ban[ban[:, 1] < mui + .06][:, 0].mean()
    xg(S + 'UpLeg', p['UpLeg'], p['Leg'], 'Hips'); xg(S + 'Leg', p['Leg'], f, S + 'UpLeg'); b1 = Vector((f.x + (tx_ - f.x) * .62, gan, .022)); xg(S + 'Foot', f, b1, S + 'Leg'); xg(S + 'ToeBase', b1, Vector((tx_, mui, .018)), S + 'Foot')
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); ao.select_set(True); bpy.context.view_layer.objects.active = ao
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
if sum(1 for v in me.vertices if not v.groups) > 20:   # lưới có chỗ chồng nhau -> gán trên bản sao liền khối rồi chép sang
    ob.vertex_groups.clear(); bpy.ops.object.select_all(action='DESELECT'); sao = ob.copy(); sao.data = me.copy(); sao.modifiers.clear(); sao.parent = None; bpy.context.scene.collection.objects.link(sao)
    sao.select_set(True); bpy.context.view_layer.objects.active = sao; sao.data.remesh_voxel_size = .008; bpy.ops.object.voxel_remesh()
    ao.select_set(True); bpy.context.view_layer.objects.active = ao; bpy.ops.object.parent_set(type='ARMATURE_AUTO'); print('bản sao trống:', sum(1 for v in sao.data.vertices if not v.groups), '/', len(sao.data.vertices))
    for g in sao.vertex_groups: ob.vertex_groups.new(name=g.name)
    from mathutils.kdtree import KDTree
    kd = KDTree(len(sao.data.vertices)); [kd.insert(v.co, v.index) for v in sao.data.vertices]; kd.balance()
    for v in me.vertices:
        T = {}; tong = 0
        for _, i, d in kd.find_n(v.co, 4):
            w = 1 / (d + .001); tong += w
            for g in sao.data.vertices[i].groups: T[g.group] = T.get(g.group, 0) + g.weight * w
        for g, w in T.items(): ob.vertex_groups[g].add([v.index], w / tong, 'REPLACE')
    bpy.data.objects.remove(sao); ob.select_set(True)
bpy.context.view_layer.objects.active = ob; bpy.ops.object.vertex_group_limit_total(limit=4); bpy.ops.object.vertex_group_normalize_all(lock_active=False)
print('TRONG SO', len(ob.vertex_groups), 'nhóm; điểm không có xương:', sum(1 for v in me.vertices if not v.groups), '/', len(me.vertices))
ao.select_set(True); bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(RA)[0] + '.blend')
bpy.ops.export_scene.gltf(filepath=RA, export_format='GLB', use_selection=True, export_animations=False, export_yup=True, export_image_format='JPEG'); print('XONG', RA, os.path.getsize(RA) // 1024, 'KB')
