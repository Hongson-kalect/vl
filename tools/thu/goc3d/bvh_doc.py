"""python bvh_doc.py xem a.bvh [...]                 in tư thế gốc + tốc độ tay chân theo thời gian
python bvh_doc.py xuat vào.bvh ra.json [từ_giây đến_giây [đứng_yên.bvh]]   vị trí khớp (đơn vị = chiều dài chân) + hướng hông / ngực / đầu / bàn tay, 30 khung/giây (đổi bằng biến môi trường FPS), quay mặt về +z, chân chạm đất y = 0
Dữ liệu chuyển động người thật (Ohio State ACCAD, CC BY 3.0; CMU mocap.cs.cmu.edu) -> goc_nv.js chep()."""
import sys, json, numpy as np
def rot(ax, d):
    d = np.radians(d); c, s = np.cos(d), np.sin(d); o, z = np.ones_like(c), np.zeros_like(c)
    M = {'X': [[o, z, z], [z, c, -s], [z, s, c]], 'Y': [[c, z, s], [z, o, z], [-s, z, c]], 'Z': [[c, -s, z], [s, c, z], [z, z, o]]}[ax]; return np.moveaxis(np.array(M), 2, 0)
def doc(p):
    T = open(p, encoding='latin1').read().split(); i = T.index('ROOT'); J = []; ngan = []; cuoi = False; kenh = 0
    while T[i] != 'MOTION':
        w = T[i]
        if w in ('ROOT', 'JOINT'): J.append(dict(n=T[i + 1], cha=ngan[-1] if ngan else -1, c=[])); i += 2; cho = len(J) - 1
        elif w == 'End': cho = -2; i += 2
        elif w == '{': ngan.append(cho); i += 1
        elif w == '}': ngan.pop(); i += 1
        elif w == 'OFFSET':
            if ngan[-1] >= 0: J[ngan[-1]]['o'] = np.array(T[i + 1:i + 4], float)
            i += 4
        elif w == 'CHANNELS': n = int(T[i + 1]); J[ngan[-1]]['c'] = [(c, kenh + k) for k, c in enumerate(T[i + 2:i + 2 + n])]; kenh += n; i += 2 + n
        else: i += 1
    F = int(T[i + 2]); dt = float(T[i + 5]); D = np.array(T[i + 6:i + 6 + F * kenh], float).reshape(F, kenh); P, R, G = {}, {}, {}
    for j in J:
        r = np.tile(np.eye(3), (F, 1, 1)); o = np.tile(j['o'], (F, 1)); c = J[j['cha']]['n'] if j['cha'] >= 0 else None
        for k, x in j['c']:
            if k.endswith('position'): o[:, 'XYZ'.index(k[0])] = D[:, x]   # gốc: vị trí thay cho offset
            else: r = r @ rot(k[0], D[:, x])
        if c is None: P[j['n']], R[j['n']], G[j['n']] = o, r, np.zeros(3)
        else: P[j['n']] = P[c] + np.einsum('fij,fj->fi', R[c], o); R[j['n']] = R[c] @ r; G[j['n']] = G[c] + j['o']
    return dt, P, R, G
def quat(M):
    q = np.zeros((len(M), 4))
    for i, m in enumerate(M):
        w, v = np.linalg.eigh(np.array([[m[0, 0] - m[1, 1] - m[2, 2], 0, 0, 0], [m[0, 1] + m[1, 0], m[1, 1] - m[0, 0] - m[2, 2], 0, 0], [m[0, 2] + m[2, 0], m[1, 2] + m[2, 1], m[2, 2] - m[0, 0] - m[1, 1], 0], [m[2, 1] - m[1, 2], m[0, 2] - m[2, 0], m[1, 0] - m[0, 1], np.trace(m)]]) / 3, 'L'); q[i] = v[:, 3]
        if i and q[i] @ q[i - 1] < 0: q[i] *= -1
    return q
KH = ['UpLeg', 'Leg', 'Foot', 'ToeBase', 'Arm', 'ForeArm', 'Hand']
if __name__ == '__main__' and sys.argv[1] == 'xem':
    for p in sys.argv[2:]:
        dt, P, R, G = doc(p); g = lambda a, b: (G[b] - G[a]) / np.linalg.norm(G[b] - G[a]); chan = np.linalg.norm(G['LeftLeg'] - G['LeftUpLeg']) + np.linalg.norm(G['LeftFoot'] - G['LeftLeg'])
        print('==', p.split('/')[-1], 'giây', round(len(P['Hips']) * dt, 2), 'chân', round(chan, 2), 'gốc: hông T-P', g('RightUpLeg', 'LeftUpLeg').round(2), 'bàn chân', g('LeftFoot', 'LeftToeBase').round(2), 'tay trái', g('LeftArm', 'LeftForeArm').round(2), 'khớp bàn tay', [k for k in P if 'Hand' in k][:4])
        n = max(1, round(.1 / dt))
        for k in ('LeftHand', 'RightHand', 'LeftFoot', 'RightFoot'): v = np.linalg.norm(np.diff((P[k] - P['Hips'])[::n], axis=0), axis=1) / chan / (n * dt); print(' ', k.ljust(10), ' '.join('%2.0f' % (x * 10) for x in v[:130]))
elif __name__ == '__main__':
    dt, P, R, G = doc(sys.argv[2]); a, b = (float(x) for x in sys.argv[4:6]) if len(sys.argv) > 5 else (0, 1e9); n = max(1, round(1 / float(__import__("os").environ.get("FPS", 30)) / dt)); ix = np.arange(round(a / dt), min(len(P['Hips']), round(b / dt) + 1), n)
    chan = np.linalg.norm(G['LeftLeg'] - G['LeftUpLeg']) + np.linalg.norm(G['LeftFoot'] - G['LeftLeg']); co = np.percentile(np.concatenate([P['LeftFoot'][ix, 1], P['RightFoot'][ix, 1]]), 8)
    def nen(a, b): x = (G[a] - G[b]) * [1, 0, 1]; x = x / np.linalg.norm(x); return np.stack([x, [0, 1, 0], np.cross(x, [0, 1, 0])], 1)   # trục người trong tư thế gốc (Ohio State: khung hông lệch 90 độ so với ngực)
    N = dict(Hips=nen('LeftUpLeg', 'RightUpLeg'), Spine1=nen('LeftArm', 'RightArm'))
    if len(sys.argv) > 6:   # bộ có tư thế gốc lạ (Ohio State): lấy đoạn đứng yên làm mốc thẳng người, lòng bàn tay úp vào đùi
        _, p, r, _ = doc(sys.argv[6]); i = len(p['Hips']) // 2; x = (p['LeftUpLeg'][i] - p['RightUpLeg'][i]) * [1, 0, 1]; x /= np.linalg.norm(x); b = np.stack([x, [0, 1, 0], np.cross(x, [0, 1, 0])], 1); N = {k: r[k][i].T @ b for k in ('Hips', 'Spine1', 'Head')}
        for k, d in (('LeftHand', -90), ('RightHand', 90)): N[k] = r[k][i].T @ b @ rot('Z', np.array([d]))[0]
    z = (R['Head'][ix] @ N.get('Head', np.eye(3))[:, 2]).mean(0);   # mặt trước = hướng mắt nhìn (đối thủ), vì thủ thế thường đứng nghiêng
    y = np.arctan2(z[0], z[2]); Y = rot('Y', np.array([-np.degrees(y)]))[0]; g = P['Hips'][ix[0]] * [1, 0, 1] + [0, co, 0]
    v = {}
    for s in ('Left', 'Right'):
        for k in KH: v[s + k] = ((P[s + k][ix] - g) @ Y.T / chan).round(4).ravel().tolist()
    q = {k: quat(Y @ R[t][ix] @ N.get(t, np.eye(3))).round(4).ravel().tolist() for k, t in (('hong', 'Hips'), ('nguc', 'Spine1'), ('dau', 'Head'), ('LeftHand', 'LeftHand'), ('RightHand', 'RightHand'))}
    mui = {s: ((G[s + 'ToeBase'] - G[s + 'Foot']) / chan).round(4).tolist() for s in ('Left', 'Right')}; json.dump(dict(n=len(ix), fps=round(1 / (dt * n)), v=v, q=q, mui=mui), open(sys.argv[3], 'w'), separators=(',', ':')); print(sys.argv[3], len(ix), 'khung')
