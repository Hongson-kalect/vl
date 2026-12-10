"""blender -b -P lam_nv.py -- vào.glb ra.glb : làm mượt lưới, chiếu màu từ front.png/back.png (atlas 2 nửa), gán xương kiểu Mixamo, xuất GLB.
Quy ước ảnh Hunyuan: mặt trước nhìn về -y, trái của nhân vật = +x, cao = z."""
import bpy, sys, os, time, numpy as np, bmesh
T0=time.time()
def lg(*x): print('LOG %.0fs'%(time.time()-T0), *x, flush=True)
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]; VAO, RA = a[0], a[1]
D = os.path.dirname(os.path.abspath(__file__)); TAO = os.environ.get('TAO', D)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=VAO)
ob = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
bpy.context.view_layer.objects.active = ob; ob.select_set(True)
for o in list(bpy.context.scene.objects):
    if o != ob: bpy.data.objects.remove(o)
ob.parent = None; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
ob.data.materials.clear()
lg('nap xong', len(ob.data.vertices))
# chuẩn hoá: cao 1.75 m, chân chạm z=0, giữa x,y = 0
def bbox():
    p = [Vector(c) for c in ob.bound_box]; return Vector((min(v.x for v in p), min(v.y for v in p), min(v.z for v in p))), Vector((max(v.x for v in p), max(v.y for v in p), max(v.z for v in p)))
lo, hi = bbox(); k = 1.75 / (hi.z - lo.z)
for v in ob.data.vertices: v.co = (v.co - Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))) * k
lg('remesh')
m = ob.modifiers.new('d0', 'DECIMATE'); m.ratio = min(1, 150000 / max(1, len(ob.data.polygons))); bpy.ops.object.modifier_apply(modifier='d0')
# remesh + làm mượt
ob.data.remesh_voxel_size = float(os.environ.get('VOXEL', '0.012')); bpy.ops.object.voxel_remesh()
bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=.5, use_axis_x=True, use_axis_y=True, use_axis_z=True) if False else None; bm.free()
lg('bo manh vun')
bm = bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table(); seen = set(); comps = []
for v in bm.verts:
    if v.index in seen: continue
    st = [v]; seen.add(v.index); cm = [v]
    while st:
        x = st.pop()
        for e in x.link_edges:
            w = e.other_vert(x)
            if w.index not in seen: seen.add(w.index); st.append(w); cm.append(w)
    comps.append(cm)
comps.sort(key=len, reverse=True); bmesh.ops.delete(bm, geom=[v for cm in comps[1:] for v in cm], context='VERTS'); bm.to_mesh(ob.data); bm.free(); lg('con', len(ob.data.vertices))
lg('smooth')
m = ob.modifiers.new('sm', 'SMOOTH'); m.factor = .6; m.iterations = int(os.environ.get('SMOOTH', '10'))
bpy.ops.object.modifier_apply(modifier='sm')
lg('decimate')
m = ob.modifiers.new('dc', 'DECIMATE'); m.ratio = min(1, float(os.environ.get('FACES', '40000')) / max(1, len(ob.data.polygons)))
bpy.ops.object.modifier_apply(modifier='dc')
bpy.ops.object.shade_smooth()
lo, hi = bbox(); print('MESH', len(ob.data.vertices), 'v', len(ob.data.polygons), 'f', tuple(round(x, 3) for x in lo), tuple(round(x, 3) for x in hi))
lg('anh')
# ---- ảnh: bbox chủ thể
def tai(p):
    im = bpy.data.images.load(p); w, h = im.size; px = np.array(im.pixels[:], dtype=np.float32).reshape(h, w, 4)[::-1]   # hàng 0 = trên
    return px
F, B = tai(D + '/front.png'), tai(D + '/back.png')
def keo(px, n=int(os.environ.get('DILATE', '70'))):   # nền trắng quanh người → kéo màu mép ra, để mặt hông không dính vệt trắng
    px = px.copy(); ok = px[..., :3].min(axis=2) < .93
    for _ in range(n):
        for ax, sh in ((0, 1), (0, -1), (1, 1), (1, -1)):
            r = np.roll(px, sh, axis=ax); rok = np.roll(ok, sh, axis=ax); m = (~ok) & rok; px[m] = r[m]; ok = ok | m
    return px
def khung(px):
    m = (px[..., :3].min(axis=2) < .93); ys, xs = np.where(m); return xs.min(), xs.max(), ys.min(), ys.max()
fx0, fx1, fy0, fy1 = khung(F); bx0, bx1, by0, by1 = khung(B); print('KHUNG', (fx0, fx1, fy0, fy1), (bx0, bx1, by0, by1))
F, B = keo(F), keo(B)
# ---- UV thật (smart project) + nướng màu: mỗi texel lấy từ ảnh trước (pháp tuyến quay -y) hoặc ảnh sau (+y); mặt hông (pháp tuyến gần ngang) bị loại rồi lan màu từ chỗ hợp lệ
lg('uv')
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=np.radians(float(os.environ.get('GOC', '60'))), island_margin=0.004); bpy.ops.object.mode_set(mode='OBJECT')
me = ob.data; me.calc_loop_triangles(); TS = int(os.environ.get('TEX', '2048'))
nv = len(me.vertices); co = np.zeros(nv * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
nm = np.zeros(nv * 3, np.float32); me.vertices.foreach_get('normal', nm); nm = nm.reshape(-1, 3)
nl = len(me.loops); lv = np.zeros(nl, np.int32); me.loops.foreach_get('vertex_index', lv)
uvl = me.uv_layers.active; uv = np.zeros(nl * 2, np.float32); uvl.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
nt = len(me.loop_triangles); tl = np.zeros(nt * 3, np.int32); me.loop_triangles.foreach_get('loops', tl); tl = tl.reshape(-1, 3)
POS = np.zeros((TS, TS, 3), np.float32); NOR = np.zeros((TS, TS, 3), np.float32); COV = np.zeros((TS, TS), bool)
lg('raster', nt)
for t in range(nt):
    l = tl[t]; q = uv[l] * TS; x0, y0 = np.floor(q.min(0)).astype(int); x1, y1 = np.ceil(q.max(0)).astype(int)
    x0 = max(x0, 0); y0 = max(y0, 0); x1 = min(x1 + 1, TS); y1 = min(y1 + 1, TS)
    if x1 <= x0 or y1 <= y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5)
    d = (q[1, 1] - q[2, 1]) * (q[0, 0] - q[2, 0]) + (q[2, 0] - q[1, 0]) * (q[0, 1] - q[2, 1])
    if abs(d) < 1e-9: continue
    w0 = ((q[1, 1] - q[2, 1]) * (gx - q[2, 0]) + (q[2, 0] - q[1, 0]) * (gy - q[2, 1])) / d
    w1 = ((q[2, 1] - q[0, 1]) * (gx - q[2, 0]) + (q[0, 0] - q[2, 0]) * (gy - q[2, 1])) / d; w2 = 1 - w0 - w1
    m = (w0 >= -.02) & (w1 >= -.02) & (w2 >= -.02)
    if not m.any(): continue
    vi = lv[l]; P = w0[..., None] * co[vi[0]] + w1[..., None] * co[vi[1]] + w2[..., None] * co[vi[2]]; N = w0[..., None] * nm[vi[0]] + w1[..., None] * nm[vi[1]] + w2[..., None] * nm[vi[2]]
    yy, xx = np.where(m); POS[y0 + yy, x0 + xx] = P[yy, xx]; NOR[y0 + yy, x0 + xx] = N[yy, xx]; COV[y0 + yy, x0 + xx] = True
lg('mau')
NOR /= np.maximum(np.linalg.norm(NOR, axis=2, keepdims=True), 1e-6)
def lay(img, x0_, x1_, y0_, y1_, X, Z, lat):
    u = (x0_ + ((X - lo.x) / (hi.x - lo.x) if not lat else 1 - (X - lo.x) / (hi.x - lo.x)) * (x1_ - x0_)); v = (y1_ - (Z - lo.z) / (hi.z - lo.z) * (y1_ - y0_))
    return img[np.clip(v.round().astype(int), 0, 1023), np.clip(u.round().astype(int), 0, 1023), :3]
cf = lay(F, fx0, fx1, fy0, fy1, POS[..., 0], POS[..., 2], False); cb = lay(B, bx0, bx1, by0, by1, POS[..., 0], POS[..., 2], True)
ny = NOR[..., 1]; THR = float(os.environ.get('NGUONG', '0.7'))
col = np.where((ny < 0)[..., None], cf, cb); ok = COV & (np.abs(ny) > THR)
col[~ok] = 0
def hop(x, r):    # trung bình hộp (tích luỹ), bán kính r
    c = np.cumsum(np.pad(x, [(r + 1, r)] + [(0, 0)] * (x.ndim - 1)), axis=0); x = c[2 * r + 1:] - c[:-2 * r - 1]
    c = np.cumsum(np.pad(x, [(0, 0), (r + 1, r)] + [(0, 0)] * (x.ndim - 2)), axis=1); return c[:, 2 * r + 1:] - c[:, :-2 * r - 1]
RB = int(os.environ.get('LAN_R', '10')); ok0 = ok.copy()
for _ in range(int(os.environ.get('LAN', '30'))):      # lan màu NHÒA vào chỗ chưa có (hông): trung bình có trọng số → không còn đốm trắng/đen từ nét viền
    miss = COV & ~ok
    if not miss.any(): break
    acc = hop(col * ok[..., None], RB); cnt = hop(ok.astype(np.float32), RB); m = miss & (cnt > 1e-3)
    col[m] = acc[m] / cnt[m][..., None]; ok = ok | m
zHead = lo.z + (fy1 - 200) / (fy1 - fy0) * (hi.z - lo.z)      # từ cằm lên: mặt hông của đầu = tóc (tóc dài che thái dương) → tô màu tóc thay vì trung bình trắng-đen
hm = COV & ~ok0 & (POS[..., 2] > zHead); col[hm] = np.array([.09, .075, .07], np.float32)
bgm = ~COV
for _ in range(8):
    acc = np.zeros_like(col); cnt = np.zeros(ok.shape, np.float32)
    for ax, sh in ((0, 1), (0, -1), (1, 1), (1, -1)):
        r = np.roll(col, sh, axis=ax); rk = np.roll(ok, sh, axis=ax); acc += r * rk[..., None]; cnt += rk
    m = bgm & ~ok & (cnt > 0); col[m] = acc[m] / cnt[m][..., None]; ok = ok | m
out = np.ones((TS, TS, 4), np.float32); out[..., :3] = col
ai = bpy.data.images.new('atlas', TS, TS, alpha=False); ai.pixels = out.ravel().tolist(); ai.filepath_raw = os.path.join(TAO, 'atlas.png'); ai.file_format = 'PNG'; ai.save(); ai.pack()
mat = bpy.data.materials.new('nv'); mat.use_nodes = True; ntr = mat.node_tree; bs = ntr.nodes['Principled BSDF']
tx = ntr.nodes.new('ShaderNodeTexImage'); tx.image = ai; ntr.links.new(tx.outputs['Color'], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .9
me.materials.append(mat)
# ---- xương (toạ độ lấy từ ảnh trước)
def P(px, py, y=0.0): return Vector((lo.x + (px - fx0) / (fx1 - fx0) * (hi.x - lo.x), y, lo.z + (fy1 - py) / (fy1 - fy0) * (hi.z - lo.z)))
L = {  # (px,py) trên ảnh trước 1024; 'Left' = nhân vật trái = ảnh phải
 'Hips': (512, 560), 'Spine': (512, 470), 'Spine1': (512, 380), 'Spine2': (512, 290), 'Neck': (512, 215), 'Head': (512, 185), 'HeadTop_End': (512, 52),
 'Sh': (448, 240), 'Arm': (420, 268), 'ForeArm': (285, 314), 'Hand': (175, 316), 'HandEnd': (112, 312),
 'UpLeg': (463, 585), 'Leg': (458, 770), 'Foot': (455, 925), 'ToeBase': (455, 950), 'ToeEnd': (455, 968)}
def X(n, s):  # s=+1 trái(+x phải ảnh), -1 phải
    px, py = L[n]; return P(512 + s * (px - 512) if s > 0 else 512 - (512 - px) * -1 * -1 if False else 512 + s * (512 - px) * -1 if False else (1024 - px if s > 0 else px), py)
def XX(n, s): px, py = L[n]; return P(1024 - px if s > 0 else px, py)
arm = bpy.data.armatures.new('arm'); ao = bpy.data.objects.new('Armature', arm); bpy.context.scene.collection.objects.link(ao)
bpy.context.view_layer.objects.active = ao; bpy.ops.object.mode_set(mode='EDIT'); eb = arm.edit_bones
def bone(n, h, t, par=None):
    b = eb.new('mixamorig' + n); b.head = h; b.tail = t if (t - h).length > .02 else h + Vector((0, 0, .05))
    if par: b.parent = eb['mixamorig' + par]
    return b
pz = lambda n: P(*L[n])
bone('Hips', pz('Hips'), pz('Spine')); bone('Spine', pz('Spine'), pz('Spine1'), 'Hips'); bone('Spine1', pz('Spine1'), pz('Spine2'), 'Spine'); bone('Spine2', pz('Spine2'), pz('Neck'), 'Spine1')
bone('Neck', pz('Neck'), pz('Head'), 'Spine2'); bone('Head', pz('Head'), pz('HeadTop_End'), 'Neck')
for s, S in ((1, 'Left'), (-1, 'Right')):
    g = lambda n: XX(n, s)
    bone(S + 'Shoulder', pz('Spine2') * 0 + P(512, 255), g('Sh'), 'Spine2'); bone(S + 'Arm', g('Arm'), g('ForeArm'), S + 'Shoulder'); bone(S + 'ForeArm', g('ForeArm'), g('Hand'), S + 'Arm'); bone(S + 'Hand', g('Hand'), g('HandEnd'), S + 'ForeArm')
    bone(S + 'UpLeg', g('UpLeg'), g('Leg'), 'Hips'); bone(S + 'Leg', g('Leg'), g('Foot'), S + 'UpLeg'); bone(S + 'Foot', g('Foot'), g('ToeBase') + Vector((0, -.12, 0)), S + 'Leg'); bone(S + 'ToeBase', g('ToeBase') + Vector((0, -.12, 0)), g('ToeEnd') + Vector((0, -.2, 0)), S + 'Foot')
bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); ao.select_set(True); bpy.context.view_layer.objects.active = ao
lg('autoweight')
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
vg = {g.name: g.index for g in ob.vertex_groups}; print('NHOM', len(vg), 'xương', len(arm.bones))
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); ao.select_set(True)
lg('xuat')
bpy.ops.export_scene.gltf(filepath=RA, export_format='GLB', use_selection=True, export_apply=False, export_animations=False, export_yup=True)
print('XONG', RA)
