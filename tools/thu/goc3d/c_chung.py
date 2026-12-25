"""Phần chung cho lam_c.py (áo quần) và lam_c_dau.py (đầu, tay, tóc).
Hướng C (ít mặt, mảng phẳng): quần áo dựng thẳng bằng ống nhiều cạnh quanh xương, không quét từ ảnh. Màu ghi vào từng mặt (COLOR_0), không ảnh.
Trục Blender: x = trái nhân vật, -y = trước mặt, z = lên."""
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
AI = sys.argv[sys.argv.index('--') + 1]
ao = bpy.data.objects['Armature']; than = bpy.data.objects['than_' + AI]; P = {b.name[9:]: np.array(b.head_local) for b in ao.data.bones}; E = {b.name[9:]: np.array(b.tail_local) for b in ao.data.bones}
X = lambda h: tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (1, 3, 5))
MAU = {'nam': dict(ao='#476491', quan='#3c557d', toi='#232c40', co='#e6e2cf', dai='#d8cfae', bang='#737a4e', giay='#6d7049', de='#2f2a20', da='#e8b394'),
       'nu': dict(ao='#8c3230', quan='#6d2a2b', toi='#3a1819', co='#e2d8c4', dai='#6f2526', bang='#75704f', giay='#6a6245', de='#2f2a20', da='#e2b492')}[AI]
MAU = {k: X(v) for k, v in MAU.items()}; nu = AI == 'nu'; VT = {'Trai': 1, 'Phai': -1}
rng = np.random.default_rng(5)

class Luoi:   # gom đỉnh, mặt, màu, trọng số
    def __init__(s): s.v, s.f, s.c, s.w = [], [], [], []
    def dinh(s, p, w): s.v.append(tuple(p)); s.w.append(w); return len(s.v) - 1
    def mat(s, f, c, k=1.0): s.f.append(tuple(f)); s.c.append(tuple(min(1, x * k * (1 + rng.uniform(-.025, .025))) for x in c))
    def ong(s, vong, mau, kin=(True, True)):   # vong = [(tâm, trục a, trục b, ra, rb, hàm trọng số)], mau(i, j) -> (màu, hệ số)
        N = len(vong[0][0]); I = [[s.dinh(p, w) for p, w in zip(ps, ws)] for ps, ws in vong]
        for i in range(len(I) - 1):
            t0, t1 = np.mean(vong[i][0], 0), np.mean(vong[i + 1][0], 0)
            for j in range(N):
                c, k = mau(i, j); f = (I[i][j], I[i][(j + 1) % N], I[i + 1][(j + 1) % N], I[i + 1][j]); s.mat(f if s.ngoai(f, (t0 + t1) / 2) else f[::-1], c, k)
        for i, q, k_ in ((0, 1, kin[0]), (-1, -2, kin[1])):   # nắp hai đầu
            if k_: a, b, c = (np.array(s.v[I[i][x]]) for x in (0, N // 3, 2 * N // 3)); r = np.cross(b - a, c - a).dot(np.mean(vong[i][0], 0) - np.mean(vong[q][0], 0)) > 0; s.mat(I[i] if r else I[i][::-1], *mau(0 if i == 0 else len(I) - 2, 0))
        return I
    def ngoai(s, f, tam):   # mặt đã quay ra ngoài chưa
        a, b, c, d = (np.array(s.v[i]) for i in f); n = np.cross(c - a, d - b); return n.dot((a + b + c + d) / 4 - tam) > 0
    def ra(s, ten):
        me = bpy.data.meshes.new(ten); me.from_pydata(s.v, [], s.f); me.update(); o = bpy.data.objects.new(ten, me); bpy.context.scene.collection.objects.link(o)
        a = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER')
        for p, c in zip(me.polygons, s.c):
            p.use_smooth = False
            for l in p.loop_indices: a.data[l].color = (*c, 1)
        G = {}
        for i, w in enumerate(s.w):
            t = sum(w.values())
            for b, x in w.items():
                if x > .005: n = b if b.startswith(('Vat', 'Toc')) else 'mixamorig' + b; G.setdefault(b, o.vertex_groups.new(name=n) if n not in o.vertex_groups else o.vertex_groups[n]).add([i], x / t, 'REPLACE')
        mt = bpy.data.materials.new(ten); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']; bs.inputs['Roughness'].default_value = .9; ca = nt.nodes.new('ShaderNodeVertexColor'); ca.layer_name = 'Color'; nt.links.new(ca.outputs['Color'], bs.inputs['Base Color']); me.materials.append(mt)
        return o

def tron(tam, ax, ay, ra, rb, N, w, vuong=2.4, lech=.5, gon=None):   # vòng siêu elip; vuong > 2 = vuông vai hơn
    ps, ws = [], []
    for j in range(N):
        a = (j + lech) / N * 2 * math.pi; c, s_ = math.cos(a), math.sin(a); k = (abs(c) ** vuong + abs(s_) ** vuong) ** (-1 / vuong) * (gon(j) if gon else 1)
        p = np.array(tam) + np.array(ax) * c * k * ra + np.array(ay) * s_ * k * rb; ps.append(p); ws.append(w(p) if callable(w) else dict(w))
    return ps, ws
def khung(d):   # hai trục ngang của ống theo hướng d; ay luôn chỉ ra trước (-y)
    d = d / np.linalg.norm(d); f = np.array([0, -1., 0]); f -= d * f.dot(d); f /= np.linalg.norm(f); return np.cross(f, d), f
kep = lambda x: float(min(1, max(0, x)))
NG = np.array([1., 0, 0]), np.array([0, -1., 0])


def xuat(o, RA, them=()):   # tam giác hoá, gắn xương, lưu .blend + .glb
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o['che'] = '[]'
    bpy.context.view_layer.objects.active = ao; ao.hide_set(False); bpy.ops.object.mode_set(mode='EDIT'); eb = ao.data.edit_bones
    for n, a, b, cha in them: e = eb.get(n) or eb.new(n); e.head, e.tail, e.parent = a, b, eb[cha]
    bpy.ops.object.mode_set(mode='OBJECT'); o.parent = ao; o.modifiers.new('Armature', 'ARMATURE').object = ao
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); ao.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(os.path.abspath(RA))[0] + '.blend')
    bpy.ops.export_scene.gltf(filepath=os.path.abspath(RA), export_format='GLB', use_selection=True, export_animations=False, export_yup=True, export_extras=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False)
    print('XONG', RA, len(o.data.polygons), 'mặt', os.path.getsize(RA) // 1024, 'KB')
