"""blender -b tai/tnam.blend -P lam_toc.py -- nam|nu luoi.glb truoc.png sau.png ra_bui.glb ra_dai.glb
Lưới cận đầu (Hunyuan3D) -> chỉ còn mái + búi, bám xương Head. ra_dai: cùng mái, thêm đuôi tóc tự dựng theo chuỗi xương Toc1..4 (nam: nửa búi xoã lưng; nữ: đuôi ngựa thay búi)."""
import bpy, bmesh, sys, os, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
AI, LUOI, TR, SA, RB, RD = sys.argv[sys.argv.index('--') + 1:]; TS = 512; MAT = 1700
than = bpy.data.objects['than_' + AI]; ao = bpy.data.objects['Armature']; B = {b.name[9:]: (np.array(b.head_local), np.array(b.tail_local)) for b in ao.data.bones}   # chép ra: sửa khung xương xong thì con trỏ cũ hỏng
J = lambda n, d=0: B[n][1 if d else 0].copy()
tc = np.array([v.co for v in than.data.vertices]); cu = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=LUOI); ob = [o for o in bpy.data.objects if o not in cu and o.type == 'MESH'][0]
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob; ob.parent = None; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in list(bpy.data.objects):
    if o not in cu and o != ob: bpy.data.objects.remove(o)
ob.name = 'toc_' + AI; ob.data.materials.clear(); ob.data.remesh_voxel_size = .009; bpy.ops.object.voxel_remesh(); me = ob.data; co = np.array([v.co for v in me.vertices]); nm = np.array([v.normal[:] for v in me.vertices]); lo, hi = co.min(0), co.max(0)
def anh(p):
    im = bpy.data.images.load(os.path.abspath(p)); w, h = im.size; px = np.array(im.pixels[:], np.float32).reshape(h, w, 4)[::-1, :, :3].copy(); nen = px[:60, :60].reshape(-1, 3).mean(0); m = np.abs(px - nen).max(2) > .16
    for _ in range(3): m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
    return px, np.where(m)[0].min() - 3, m
(F, tf, mf), (K, tb, mb) = anh(TR), anh(SA)
def lay(img, top, x, z, lat):
    u = (x - lo[0]) / (hi[0] - lo[0]); u = 1 - u if lat else u; i = np.clip((u * 1023).astype(int), 0, 1023); j = np.clip((1023 - (z - lo[2]) / (hi[2] - lo[2]) * (1023 - top)).astype(int), 0, 1023); return img[j, i]
# căn: khung ảnh cắt từ ảnh thân gốc (cửa sổ 460 điểm, đẩy lên 110) -> cỡ ban đầu; rồi khớp mặt + cổ
pm = {'nam': 1.76 / 1213, 'nu': 1.66 / 1197}[AI]; y0 = {'nam': 0, 'nu': 10}[AI]; s0 = 460 * pm / (hi[0] - lo[0]); T = np.array([-(lo[0] + hi[0]) / 2 * s0, 0, 0]); z_dinh = tc[:, 2].max() - (tf * 460 / 1024 - 110 - y0) * pm   # đỉnh búi theo ảnh
bvh = BVHTree.FromPolygons([v.co for v in than.data.vertices], [p.vertices[:] for p in than.data.polygons]); rng = np.random.default_rng(1); mau = np.where((nm[:, 1] < 0)[:, None], lay(F, tf, co[:, 0], co[:, 2], False), lay(K, tb, co[:, 0], co[:, 2], True)); sang = mau.max(1)
T[1] = J('Head')[1] - np.median(co[(np.abs(co[:, 0]) < .25) & (co[:, 2] > 0)][:, 1]) * s0
tot = None
for f in np.linspace(.92, 1.08, 17):   # ảnh cận trùng khung ảnh gốc: chỉ dò cỡ quanh s0 và dời trước-sau
    s_ = s0 * f; T_ = np.array([-(lo[0] + hi[0]) / 2 * s_, T[1], z_dinh - hi[2] * s_])
    for l in range(12):
        p = co * s_ + T_; k = np.where((nm[:, 1] < .1) & (sang > .45) & (p[:, 2] > J('Head')[2] - .03) & (p[:, 2] < tc[:, 2].max() - .07) & (np.abs(p[:, 0]) < .1))[0][::3]; c = np.array([bvh.find_nearest(Vector(p[i]))[0] for i in k]); d = np.linalg.norm(c - p[k], axis=1); T_[1] += np.median(c[:, 1] - p[k][:, 1])
    e_ = np.sort(d)[:int(len(d) * .8)].mean()
    if tot is None or e_ < tot[0]: tot = (e_, f, s_, T_.copy())
d, f, S, T = tot; S = np.full(3, S); print('CAN', s0.round(4), 'x', f.round(3), T.round(3), 'lệch', d.round(4)); goc = co.copy(); co = co * S + T; MT = mau[co[:, 2] > tc[:, 2].max() - .05]
# mái + búi: màu tối (hoặc cao hơn đỉnh trán), trên cổ
dinh = tc[:, 2].max(); z = co[:, 2]; toi = sang < .33; gay = J('Head')[2] + .01; giu = (toi & (z > gay) & ((co[:, 1] > J('Head')[1] - .035) | (z > dinh - .085))) | (z > dinh - .035)
ed = np.array([e.vertices[:] for e in me.edges]); dem = np.bincount(ed.ravel(), minlength=len(co)); g = giu.astype(float)
for _ in range(14): s_ = np.bincount(ed[:, 0], g[ed[:, 1]], len(co)) + np.bincount(ed[:, 1], g[ed[:, 0]], len(co)); g = g * .4 + s_ / np.maximum(dem, 1) * .6
me.vertices.foreach_set('co', co.ravel()); me.update(); bm = bmesh.new(); bm.from_mesh(me); L0 = bm.verts.layers.float_vector.new('c0'); bm.verts.ensure_lookup_table()
for v, c in zip(bm.verts, goc): v[L0] = c
bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.where(g < .5)[0]], context='VERTS'); con = []; seen = set()
for v in bm.verts:
    if v in seen: continue
    q = [v]; seen.add(v); h = []
    while q:
        w = q.pop(); h.append(w)
        for e in w.link_edges:
            y = e.other_vert(w)
            if y not in seen: seen.add(y); q.append(y)
    con.append(h)
con.sort(key=len); [bmesh.ops.delete(bm, geom=c, context='VERTS') for c in con[:-1]]
for _ in range(8):
    M = {v: sum((e.other_vert(v).co for e in v.link_edges if e.is_boundary), Vector()) / max(1, sum(e.is_boundary for e in v.link_edges)) for v in bm.verts if v.is_boundary}
    for v, c in M.items(): v.co = v.co.lerp(c, .6)
bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); md = ob.modifiers.new('g', 'DECIMATE'); md.ratio = MAT / len(me.polygons); bpy.ops.object.modifier_apply(modifier='g')
co = np.array([v.co for v in me.vertices]); w = 0
for i, c in enumerate(co):   # không để da đầu đâm qua mái
    q, no, _, d = bvh.find_nearest(Vector(c)); h = (Vector(c) - q).dot(no)
    if h < .007 and d < .05: co[i] += np.array(no) * (.007 - h); w += 1
me.vertices.foreach_set('co', co.ravel()); me.update(); print('đẩy khỏi da đầu', w, '/', len(co), 'z', co[:, 2].min().round(3), co[:, 2].max().round(3))
bm = bmesh.new(); bm.from_mesh(me); vs = [v for v in bmesh.ops.extrude_edge_only(bm, edges=[e for e in bm.edges if e.is_boundary])['geom'] if isinstance(v, bmesh.types.BMVert)]
for v in vs: q, no, _, d = bvh.find_nearest(v.co); v.co = q - no * .004
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); me.update(); C0 = np.array([a.vector[:] for a in me.attributes['c0'].data]); me.attributes.remove(me.attributes['c0'])
for p in me.polygons: p.use_smooth = True
# màu: chiếu hai ảnh; chỗ dính da lấy màu tóc
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(66), island_margin=.008); bpy.ops.object.mode_set(mode='OBJECT')
TOC = np.median(MT[(MT.max(1) < .3)], 0); co = np.array([v.co for v in me.vertices]); nm = np.array([v.normal[:] for v in me.vertices]); me.calc_loop_triangles(); uv = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2) * TS; lv = np.array([l.vertex_index for l in me.loops]); out = np.ones((TS, TS, 4), np.float32); out[..., :3] = TOC; dai = np.median(C0[:, 1])
for t in me.loop_triangles:
    l = list(t.loops); q = uv[l]; x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 2, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 3, TS); gx, gy = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); d = (q[1, 1] - q[2, 1]) * (q[0, 0] - q[2, 0]) + (q[2, 0] - q[1, 0]) * (q[0, 1] - q[2, 1])
    if abs(d) < 1e-9: continue
    a = ((q[1, 1] - q[2, 1]) * (gx - q[2, 0]) + (q[2, 0] - q[1, 0]) * (gy - q[2, 1])) / d; b = ((q[2, 1] - q[0, 1]) * (gx - q[2, 0]) + (q[0, 0] - q[2, 0]) * (gy - q[2, 1])) / d; c = 1 - a - b; yy, xx = np.where((a >= -.15) & (b >= -.15) & (c >= -.15))
    if not len(yy): continue
    w = np.stack([a[yy, xx], b[yy, xx], c[yy, xx]], 1); vi = lv[l]; P = w @ C0[vi]; n_ = (w @ nm[vi])[:, 1]; m = lay(F, tf, P[:, 0], P[:, 2], False) if n_.mean() < 0 else lay(K, tb, P[:, 0], P[:, 2], True); z_ = (w @ co[vi])[:, 2]; da = (m.max(1) > .42) & ((z_ < dinh + .02) | (m.max(1) - m.min(1) < .12)); m = np.where(da[:, None], TOC, m); out[y0 + yy, x0 + xx, :3] = m
im = bpy.data.images.new('toc_' + AI, TS, TS, alpha=False); im.pixels.foreach_set(out.ravel()); im.pack()
def vl(ten, im):
    mt = bpy.data.materials.new(ten); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexImage'); tx.image = im; nt.links.new(tx.outputs['Color'], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .9; return mt
me.materials.append(vl('toc_' + AI, im)); g = ob.vertex_groups.new(name='mixamorigHead'); g.add(list(range(len(me.vertices))), 1, 'REPLACE')
def xuat(obj, ra):
    for o in obj: o.parent = ao; m = o.modifiers.get('Armature') or o.modifiers.new('Armature', 'ARMATURE'); m.object = ao
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obj]; ao.select_set(True); bpy.context.view_layer.objects.active = obj[0]; bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(os.path.abspath(ra))[0] + '.blend'); bpy.ops.export_scene.gltf(filepath=os.path.abspath(ra), export_format='GLB', use_selection=True, export_animations=False, export_yup=True, export_image_format='JPEG', export_extras=True); print('XONG', ra, sum(len(o.data.polygons) for o in obj), 'mặt', os.path.getsize(ra) // 1024, 'KB')
# thân: giấu mẩu đuôi tóc sẵn của nữ (nhô sau gáy)
sau = tc[(tc[:, 2] > J('Head')[2] + .02)]; che = np.where((tc[:, 2] > J('Head')[2] + .0) & (tc[:, 1] > .10))[0].tolist() if AI == 'nu' else []; print('giấu tóc sẵn', len(che)); ob['che'] = json.dumps(che, separators=(',', ':')); xuat([ob], RB)
# ---- đuôi tóc dài
bun = co[co[:, 2] > dinh + .015]; tam = bun.mean(0) if len(bun) else np.array([0, .05, dinh]); print('búi', tam.round(3)); nu = AI == 'nu'
if nu:   # bỏ búi, đuôi ngựa mọc từ chân búi
    cat = np.quantile(bun[:, 2], .02) + .012; bm = bmesh.new(); bm.from_mesh(me); r_ = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, cat), plane_no=(0, 0, 1), clear_outer=True); bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary]); ng = bm.to_mesh(me); bm.free(); g0 = np.array([0, tam[1] + .01, cat - .004])
lung = lambda z: tc[(np.abs(tc[:, 2] - z) < .02) & (np.abs(tc[:, 0]) < .06)][:, 1].max()
zz = J('Head')[2]; vai = J('LeftArm')[2]
if nu: D = [g0, g0 + (0, .055, .022), g0 + (0, .098, -.03), np.array([0, g0[1] + .118, zz + .0]), np.array([0, max(lung(vai - .04) + .03, .115), vai - .04]), np.array([0, max(lung(vai - .16) + .03, .115), vai - .2])]; R1 = [.017, .03, .045, .052, .05, .024]; R2 = [.017, .024, .03, .028, .023, .007]
else: D = [np.array([0, tc[tc[:, 2] > zz + .1][:, 1].max() - .02, zz + .135]), np.array([0, tc[tc[:, 2] > zz + .05][:, 1].max() + .004, zz + .075]), np.array([0, .105, zz + .0]), np.array([0, lung(vai + .04) + .02, vai + .05]), np.array([0, lung(vai - .08) + .024, vai - .08]), np.array([0, lung(vai - .2) + .026, vai - .22])]; R1 = [.045, .072, .07, .07, .068, .042]; R2 = [.008, .017, .021, .019, .015, .006]
D = np.array(D); t = np.linspace(0, len(D) - 1, 22); P = np.stack([np.interp(t, range(len(D)), D[:, a]) for a in range(3)], 1)
for _ in range(3): P[1:-1] = P[1:-1] * .5 + (P[:-2] + P[2:]) * .25
R1, R2 = np.interp(t, range(len(D)), R1), np.interp(t, range(len(D)), R2); N = 14; V, Fa, UV = [], [], []
for i, p in enumerate(P):
    d = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; d /= np.linalg.norm(d); x = np.array([1., 0, 0]); y = np.cross(d, x)
    for j in range(N): a = j / N * 2 * np.pi; k = 1 + .07 * np.cos(a * 5 + i * .15); V.append(p + x * np.cos(a) * R1[i] * k + y * np.sin(a) * R2[i] * k)
for i in range(len(P) - 1):
    for j in range(N): Fa.append((i * N + j, i * N + (j + 1) % N, (i + 1) * N + (j + 1) % N, (i + 1) * N + j))
Fa += [tuple(range(N))[::-1], tuple(range((len(P) - 1) * N, len(P) * N))]; m2 = bpy.data.meshes.new('duoi'); m2.from_pydata([tuple(v) for v in V], [], Fa); m2.update(); o2 = bpy.data.objects.new('duoi_' + AI, m2); bpy.context.scene.collection.objects.link(o2); bm = bmesh.new(); bm.from_mesh(m2); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(m2); bm.free()
for p in m2.polygons: p.use_smooth = True
ul = m2.uv_layers.new(name='UVMap')
for p in m2.polygons:
    js = [m2.loops[l].vertex_index % N for l in p.loop_indices]; vong = max(js) - min(js) > N // 2
    for l, j in zip(p.loop_indices, js): i = m2.loops[l].vertex_index // N; ul.data[l].uv = ((j + (N if vong and j < N // 2 else 0)) / N, 1 - i / (len(P) - 1))
r = np.random.default_rng(3); H, Wd = 256, 128; soi = r.normal(0, 1, Wd); soi = (soi + np.roll(soi, 1)) / 2; k = 1 + soi[None, :] * .22 + np.sin(np.linspace(0, 7, H))[:, None] * .08; a = np.ones((H, Wd, 4), np.float32); a[..., :3] = np.clip(TOC * k[..., None], 0, 1)
if nu: a[int(H * .93):, :, :3] = (.30, .05, .06)   # dây buộc đỏ ở gốc đuôi
im2 = bpy.data.images.new('duoi_' + AI, Wd, H, alpha=False); im2.pixels.foreach_set(a.ravel()); im2.pack(); m2.materials.append(vl('duoi_' + AI, im2))
bpy.context.view_layer.objects.active = ao; bpy.ops.object.mode_set(mode='EDIT'); eb = ao.data.edit_bones; ch = eb['mixamorigHead']; mo = [3, 8, 12, 16, 21] if not nu else [2, 7, 12, 16, 21]
for i in range(4): e = eb.new(f'Toc{i + 1}'); e.head = P[mo[i]]; e.tail = P[mo[i + 1]]; e.parent = ch; ch = e
bpy.ops.object.mode_set(mode='OBJECT'); G = [o2.vertex_groups.new(name='mixamorigHead')] + [o2.vertex_groups.new(name=f'Toc{i + 1}') for i in range(4)]; tamx = [mo[0] - 1.5] + [(mo[i] + mo[i + 1]) / 2 for i in range(4)]
for i in range(len(P)):
    w = np.array([np.interp(i, tamx, np.eye(5)[b]) for b in range(5)])
    for b in range(5):
        if w[b] > .01: G[b].add([i * N + j for j in range(N)], float(w[b]), 'REPLACE')
xuat([ob, o2], RD)
