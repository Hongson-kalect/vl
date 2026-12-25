"""blender -b --factory-startup -P va_tay_nu.py -- nu_mau.jpg nu_mau_sua.png
Xoá đường đen dọc mặt ngoài hai tay nữ trong ảnh màu Tripo: mỗi điểm ảnh được đưa về vị trí thật trên tay, điểm xám / tối hơn da quanh nó thì lấy màu da lành gần nhất. Không đụng lưới, không ghi đè ảnh gốc."""
import bpy, sys, os, numpy as np
from mathutils.kdtree import KDTree
VAO, RA = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath='nu.fbx'); o = [x for x in bpy.data.objects if x.type == 'MESH'][0]; me = o.data
co = np.array([o.matrix_world @ v.co for v in me.vertices]); H = np.ptp(co[:, 2]); co[:, 2] -= co[:, 2].min(); co /= H; co[:, 0] -= (co[:, 0].max() + co[:, 0].min()) / 2
im = bpy.data.images.load(os.path.abspath(VAO)); W, T = im.size; a = np.array(im.pixels[:], np.float32).reshape(T, W, -1); goc = a.copy()
me.calc_loop_triangles(); uv = np.array([d.uv[:] for d in me.uv_layers.active.data]) * (W, T); X, Y, Q, N = [], [], [], []; nv_ = np.array([v.normal[:] for v in me.vertices]) @ np.linalg.inv(np.array(o.matrix_world.to_3x3())); nv_ /= np.linalg.norm(nv_, axis=1)[:, None]
for t in me.loop_triangles:
    p = co[list(t.vertices)]; c = p.mean(0)
    if not (abs(c[0]) > .165 and c[2] > .40 or abs(c[0]) > .115 and c[2] > .62 or abs(c[0]) > .066 and c[2] > .74): continue   # chỉ hai tay
    q = uv[list(t.loops)]; x0, y0 = np.floor(q.min(0)).astype(int) - 2; x1, y1 = np.ceil(q.max(0)).astype(int) + 3; gx, gy = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); d = (q[1, 1] - q[2, 1]) * (q[0, 0] - q[2, 0]) + (q[2, 0] - q[1, 0]) * (q[0, 1] - q[2, 1])
    if abs(d) < 1e-9: continue
    u = ((q[1, 1] - q[2, 1]) * (gx - q[2, 0]) + (q[2, 0] - q[1, 0]) * (gy - q[2, 1])) / d; v = ((q[2, 1] - q[0, 1]) * (gx - q[2, 0]) + (q[0, 0] - q[2, 0]) * (gy - q[2, 1])) / d; w = 1 - u - v; e = -.25; yy, xx = np.where((u >= e) & (v >= e) & (w >= e))   # thừa ra mép mảnh để không lộ đường nối
    X.append(xx + x0); Y.append(yy + y0); b_ = np.stack([u[yy, xx], v[yy, xx], w[yy, xx]], 1); Q.append(b_ @ p); n_ = b_ @ nv_[list(t.vertices)]; N.append((n_[:, 0] * np.sign(c[0]) + n_[:, 2]) * .7071)   # N: mức quay ra mặt ngoài tay
X, Y, Q = np.concatenate(X) % W, np.concatenate(Y) % T, np.concatenate(Q); N = np.concatenate(N); _, i = np.unique(Y.astype(np.int64) * W + X, return_index=True); X, Y, Q, N = X[i], Y[i], Q[i], N[i]; C = a[Y, X, :3]
am = C[:, 0] - C[:, 2]; sang = C.mean(1); ao = C[:, 2] > C[:, 0] + .09   # am = độ ấm của da; ao = vải xanh
r = np.random.default_rng(1); def_ = np.where(~ao)[0]; mau = r.choice(def_, min(9000, len(def_)), replace=False); kd = KDTree(len(mau))
for k, j in enumerate(mau): kd.insert(Q[j], k)
kd.balance(); L = 420; o_ = np.round(Q * L).astype(int); khoa, nguoc = np.unique(o_, axis=0, return_inverse=True); nguoc = nguoc.ravel(); nen = np.zeros((len(khoa), 2), np.float32)   # nền da quanh mỗi ô 2 mm: phân vị cao trong 3 cm, đường đen hẹp nên không kéo xuống được
for k, c in enumerate(khoa):
    j = mau[[n for _, n, _ in kd.find_range(c / L, .032)] or [kd.find(c / L)[1]]]; nen[k] = np.percentile(am[j], 70), np.percentile(sang[j], 70)
tren = (np.abs(Q[:, 0]) > .112) | (N > .80)   # sát dây áo chỉ nhận đỉnh vai, chừa mép vải
hong = ~ao & tren & (N > .25) & ((am < nen[nguoc, 0] * .70) & (sang < nen[nguoc, 1] * .97)); print('TT điểm tay', len(X), 'hỏng', int(hong.sum()))
bk = KDTree(int(hong.sum())); [bk.insert(Q[j], k) for k, j in enumerate(np.where(hong)[0])]; bk.balance()
gan = np.array([bk.find(q)[2] < .0055 for q in khoa / L])[nguoc]; va = (hong | gan) & ~ao & tren & (N > .10); tot = np.where(~va & ~ao)[0]; tot = r.choice(tot, min(26000, len(tot)), replace=False); kt = KDTree(len(tot)); [kt.insert(Q[j], k) for k, j in enumerate(tot)]; kt.balance()
F = np.zeros((len(khoa), 3), np.float32); can = np.zeros(len(khoa), bool); can[nguoc[va]] = True
for k in np.where(can)[0]:
    n = kt.find_n(khoa[k] / L, 40); d = np.array([x[2] for x in n]); w = 1 / (d + .003) ** 2; F[k] = (C[tot[[x[1] for x in n]]] * w[:, None]).sum(0) / w.sum()
a[Y[va], X[va], :3] = F[nguoc[va]]; ng = a.copy()   # làm mềm chỗ vá
M = np.zeros((T, W), bool); M[Y[va], X[va]] = True; K = np.zeros((T, W), bool); K[Y[~ao], X[~ao]] = True
for _ in range(4):
    s = sum(np.roll(ng * K[..., None], d, x) for d in (1, -1) for x in (0, 1)); n = sum(np.roll(K, d, x).astype(np.float32) for d in (1, -1) for x in (0, 1)); g = M & (n > 0); ng[g] = ng[g] * .4 + .6 * s[g] / n[g][:, None]
ng[..., 3:] = 1; im2 = bpy.data.images.new('sua', W, T, alpha=False); im2.pixels.foreach_set(ng.ravel()); im2.filepath_raw = os.path.abspath(RA); im2.file_format = 'PNG'; im2.save()
print('TT vá', int(va.sum()), 'điểm; ngoài tay đổi', int((np.abs(ng - goc)[..., :3].max(2) > .004)[~M].sum()))
