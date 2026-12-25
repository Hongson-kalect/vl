"""Đổi động tác trong gói Universal Animation Library (Quaternius, CC0) sang dong_that/*.json, cùng khuôn với bvh_doc.py.
   python -P ual_doc.py vào.glb ra.json TênĐộngTác [fps=60]
   Thêm so với bvh_doc: tay.{Left,Right}.{d,cai} = hướng bàn tay (cổ tay -> gốc ngón giữa) và phía ngón cái, để giữ nguyên cổ tay gốc."""
import json, struct, sys
import numpy as np
b = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); bin_ = b[28 + n:]
KT = {5126: 'f4', 5123: '<u2', 5122: '<i2', 5121: 'u1', 5120: 'i1'}; SO = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}
def doc(i):
    a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; k = SO[a['type']]; r = np.frombuffer(bin_, KT[a['componentType']], a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k).astype(float)
    return r / {5122: 32767, 5120: 127, 5123: 65535, 5121: 255}[a['componentType']] if a.get('normalized') else r
N = J['nodes']; cha = {c: i for i, x in enumerate(N) for c in x.get('children', [])}; ten = {x.get('name'): i for i, x in enumerate(N)}
def nhan(a, b): w, v = a[3], a[:3]; W, V = b[3], b[:3]; return np.r_[w * V + W * v + np.cross(v, V), w * W - v @ V]
def xoay(q, v): u = q[:3]; t = 2 * np.cross(u, v); return v + q[3] * t + np.cross(u, t)
nguoc = lambda q: q * [-1, -1, -1, 1]
def dong(t_):
    A = next(a for a in J['animations'] if a['name'] == t_); K = {}
    for c in A['channels']: s = A['samplers'][c['sampler']]; K[c['target']['node'], c['target']['path']] = (doc(s['input'])[:, 0], doc(s['output']), s.get('interpolation', 'LINEAR'))
    return K, max(k[0][-1] for k in K.values())
def lay(K, i, p, t, md):
    if (i, p) not in K: return np.array(N[i].get(p, md), float)
    T, V, kieu = K[i, p]
    if kieu == 'CUBICSPLINE': V = V.reshape(len(T), 3, -1)[:, 1]
    k = int(np.clip(np.searchsorted(T, t, 'right') - 1, 0, max(0, len(T) - 2))); 
    if len(T) == 1: return V[0]
    e = 0 if kieu == 'STEP' else np.clip((t - T[k]) / (T[k + 1] - T[k]), 0, 1); a, c = V[k], V[k + 1]
    if p == 'rotation':
        if a @ c < 0: c = -c
        r = a * (1 - e) + c * e; return r / np.linalg.norm(r)
    return a * (1 - e) + c * e
def the(K, t):
    M = {}
    def g(i):
        if i in M: return M[i]
        p, q, s = lay(K, i, 'translation', t, [0, 0, 0]), lay(K, i, 'rotation', t, [0, 0, 0, 1]), lay(K, i, 'scale', t, [1, 1, 1])
        if i in cha: P, Q_, S = g(cha[i]); M[i] = (P + xoay(Q_, p * S), nhan(Q_, q), S * s)
        else: M[i] = (p, q, s)
        return M[i]
    return lambda x: g(ten[x])
KH = {}
for s, h in (('Left', '_l'), ('Right', '_r')):
    for a, c in (('UpLeg', 'thigh'), ('Leg', 'calf'), ('Foot', 'foot'), ('ToeBase', 'ball'), ('Arm', 'upperarm'), ('ForeArm', 'lowerarm'), ('Hand', 'hand')): KH[s + a] = c + h
T0 = the(dong('A_TPose')[0], 0); mui = T0('ball_l')[0] - T0('foot_l')[0] + T0('ball_r')[0] - T0('foot_r')[0]; goc = -np.arctan2(mui[0], mui[2]); R = np.array([0, np.sin(goc / 2), 0, np.cos(goc / 2)])
trai = xoay(R, T0('thigh_l')[0] - T0('thigh_r')[0]); assert trai[0] > 0, 'trái phải bị lật'
dai = sum(np.linalg.norm(T0(a)[0] - T0(c)[0]) for a, c in (('thigh_l', 'calf_l'), ('calf_l', 'foot_l'))); y0 = T0('foot_l')[0][1]
K, het = dong(sys.argv[3]); fps = int(sys.argv[4]) if len(sys.argv) > 4 else 60; n = int(het * fps + 1e-6) + 1; f0 = the(K, 0); go = (f0('thigh_l')[0] + f0('thigh_r')[0]) / 2; go[1] = y0
v = {k: [] for k in KH}; q = {k: [] for k in ('hong', 'nguc', 'dau', 'LeftHand', 'RightHand', 'LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase')}; tay = {s: {'d': [], 'cai': []} for s in ('Left', 'Right')}
tron = lambda a, k=4: [round(float(x), k) for x in a]
for i in range(n):
    f = the(K, i / fps)
    for k, c in KH.items(): v[k] += tron(xoay(R, f(c)[0] - go) / dai)
    for k, c in (('hong', 'pelvis'), ('nguc', 'spine_03'), ('dau', 'Head'), ('LeftHand', 'hand_l'), ('RightHand', 'hand_r'), ('LeftFoot', 'foot_l'), ('RightFoot', 'foot_r'), ('LeftToeBase', 'ball_l'), ('RightToeBase', 'ball_r')): q[k] += tron(nhan(nhan(R, nhan(f(c)[1], nguoc(T0(c)[1]))), nguoc(R)), 5)
    for s, h in (('Left', '_l'), ('Right', '_r')):
        d = f('middle_01' + h)[0] - f('hand' + h)[0]; d /= np.linalg.norm(d); c = f('index_01' + h)[0] - f('pinky_01' + h)[0]; c -= d * (c @ d); c /= np.linalg.norm(c); tay[s]['d'] += tron(xoay(R, d)); tay[s]['cai'] += tron(xoay(R, c))
json.dump({'n': n, 'fps': fps, 'v': v, 'q': q, 'tay': tay, 'mui': {s: tron(xoay(R, T0('ball' + h)[0] - T0('foot' + h)[0])) for s, h in (('Left', '_l'), ('Right', '_r'))}}, open(sys.argv[2], 'w'), separators=(',', ':'))
h = np.array(v['RightHand']).reshape(-1, 3); g = np.array(v['LeftUpLeg']).reshape(-1, 3); w = np.linalg.norm(np.diff(h, axis=0), axis=1) * fps * .85; print(sys.argv[3], n, 'khung; hông đi z', g[0, 2].round(2), '->', g[-1, 2].round(2), '| tay nhanh (m/s, giây):', [(round(w[i], 1), round(i / fps, 2)) for i in range(2, len(w) - 2) if w[i] > 4 and w[i] == max(w[max(0, i - 8):i + 9])])
