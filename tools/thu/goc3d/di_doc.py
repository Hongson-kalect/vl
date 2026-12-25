"""Ghép bước chân người thật (Ohio State ACCAD, CC BY 3.0) thành động tác di chuyển cầm kiếm: python -P di_doc.py ra.json   (cần tai/mocap/osu)
   Mỗi mục = đoạn vào + vòng lặp + đoạn ra, chỗ ghép tự tìm hai khung giống nhau nhất rồi trộn; mũi chân chạm đất thì ghim một chỗ. Khung nằm ở goc_di.js."""
import json, os, subprocess, sys, tempfile
import numpy as np
D = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(D, 'tai', 'mocap', 'osu', 'Male2_'); FPS = 60; MUI = .16   # MUI: cổ chân -> gốc ngón, khớp goc_nv.js
# quay: xoay đường đi về +z (độ; None = tự tính); xoay_nguoi: hướng người có xoay theo không
MUC = {
  'di':        dict(lap=('B3_Walk', 1.15, 1.02), so=2, ram=(.34, .40)),
  'chay':      dict(vao=('D6_ReadyToRun', .30, 1.05), lap=('C3_Run', .13, .40), ra=('D3_RunToReady', .27, .98), so=2, toc=2.6),
  'lui':       dict(vao=('E5_Retreat', .60, 1.12), lap=('E5_Retreat', 1.12, .47), ra=('E5_Retreat', 2.55, 3.20), so=1, quay=17.5, thu=1),
  'lui_nhanh': dict(lap=('B5_WalkBackwards', 1.20, .52), so=3, ram=(.26, .34)),
  'tien':      dict(vao=('E3_Advance', .10, .62), lap=('E3_Advance', .62, .46), ra=('E3_Advance', 2.03, 2.85), so=1, quay=18.5, thu=1),
  'bat_tien':  dict(vao=('E4_QuickAdvance', .26, .80), ra=('E4_QuickAdvance', 1.27, 1.66), so=0, quay=16, thu=1, toc=1.6),
  'bat_lui':   dict(vao=('E6_QuickRetreat', .98, 1.53), ra=('E6_QuickRetreat', 1.93, 2.46), so=0, quay=14, thu=1, toc=1.6),
  'trai':      dict(vao=('E9_SideStepLeft', .26, .95), so=0, quay=18, thu=1),
  'phai':      dict(vao=('E10_SideStepRight', .20, .88), so=0, quay=18, thu=1),
}
tam = tempfile.mkdtemp(); KHO = {}
def lay(f, quay=None, thu=0):
    if (f, quay, thu) in KHO: return KHO[f, quay, thu]
    ra = os.path.join(tam, f + '.json')
    if not os.path.exists(ra): subprocess.run([sys.executable, '-P', os.path.join(D, 'bvh_doc.py'), 'xuat', O + f + '.bvh', ra, '0', '99', O + 'A1_Stand.bvh'], check=True, env={**os.environ, 'FPS': str(FPS), 'PYTHONIOENCODING': 'utf-8'}, stdout=subprocess.DEVNULL)
    J = json.load(open(ra)); v = {k: np.array(x).reshape(-1, 3) for k, x in J['v'].items()}; q = {k: np.array(x).reshape(-1, 4) for k, x in J['q'].items()}; h = (v['LeftUpLeg'] + v['RightUpLeg']) / 2; d = h[-1] - h[0]
    if quay is None: quay = -np.degrees(np.arctan2(d[0], d[2]) if d[2] > 0 else np.arctan2(-d[0], -d[2]))
    a = np.radians(quay); Y = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); v = {k: x @ Y.T for k, x in v.items()}; h = h @ Y.T; N = Y.T if thu else np.eye(3)   # thu: giữ hướng người như gốc
    qy = np.array([0, np.sin(a / 2), 0, np.cos(a / 2)]) if not thu else np.array([0, 0, 0, 1.])
    def nh(b): x, y, z, w = b.T; s, c = qy[1], qy[3]; return np.stack([c * x + s * z, c * y + s * w, c * z - s * x, c * w - s * y], 1)
    R = {'vh': np.gradient(h[:, [0, 2]], axis=0), 'hy': h[:, 1:2]}; R.update({k: nh(q[k]) for k in ('hong', 'nguc', 'dau')})
    for s in ('Left', 'Right'):
        f_, t_, k_, u_ = v[s + 'Foot'], v[s + 'ToeBase'], v[s + 'Leg'], v[s + 'UpLeg']; w = J['mui'][s]; w0 = np.arcsin(w[1] / np.linalg.norm(w)); e = (t_ - f_) @ N.T; e /= np.linalg.norm(e, axis=1)[:, None]
        yaw = np.unwrap(np.arctan2(e[:, 0], e[:, 2])); R[s + 'huong'] = np.stack([yaw, w0 - np.arcsin(e[:, 1])], 1); R[s + 'mui'] = t_ - h * [1, 0, 1]; g = (k_ - (u_ + f_) / 2) @ N.T
        lg = np.linalg.norm(g, axis=1)[:, None]; tr = np.stack([np.sin(yaw), 0 * yaw, np.cos(yaw)], 1) * .06; R[s + 'goi'] = np.where(lg < .06, g * .4 + tr * .6, g)
        for n, (i, j) in {'bap': ('Arm', 'ForeArm'), 'cang': ('ForeArm', 'Hand')}.items(): x = (v[s + j] - v[s + i]) @ N.T; R[s + n] = x / np.linalg.norm(x, axis=1)[:, None]
    KHO[f, quay, thu] = R; return R
em = lambda x: x * x * (3 - 2 * x)
def dang(R, i): return np.concatenate([R[s + 'mui'][i] for s in ('Left', 'Right')] + [R['hy'][i], R['vh'][i] * 4] + [(R[s + 'mui'][i] - R[s + 'mui'][i - 1]) * 5 for s in ('Left', 'Right')] + [R['hong'][i] * .4 * np.sign(R['hong'][i][3])])
def khop(A, i, B, j, w=6):   # khung nào của B quanh j giống A[i] nhất
    c = [k for k in range(max(1, j - w), min(len(B['hy']) - 1, j + w) + 1)]; e = [np.linalg.norm(dang(A, i) - dang(B, k)) for k in c]; return c[int(np.argmin(e))], min(e)
def tron(a, b, w):
    r = {}
    for k in a: y = b[k]; y = -y if k in ('hong', 'nguc', 'dau') and a[k] @ y < 0 else y; r[k] = a[k] * (1 - w) + y * w; r[k] = r[k] / np.linalg.norm(r[k]) if k in ('hong', 'nguc', 'dau') or k.endswith(('bap', 'cang')) else r[k]
    return r
kh = lambda R, i: {k: R[k][min(i, len(R[k]) - 1)] for k in R}
def noi(S, A, i, B, j, k):   # S đang tới A[i]; đi tiếp bằng B từ j, trộn k khung
    for m in range(1, k + 1): S.append(tron(kh(A, i + m), kh(B, j + m), em(m / k)))
    return j + k
ra = {}
for ten, M in MUC.items():
    g = lambda x: lay(x[0], M.get('quay'), M.get('thu', 0)); S = []; ghi = []; K = 6; lap = None
    if 'lap' in M:
        C = g(M['lap']); a = round(M['lap'][1] * FPS); P = round(M['lap'][2] * FPS); b, e = khop(C, a, C, a + P, 3); P = b - a; ghi.append(f'vòng {P / FPS:.2f}s lệch {e:.2f}')
        ck = [tron(kh(C, a + m), kh(C, a - P + m), em((m - P + K) / K)) if m > P - K and a - P + m >= 0 else kh(C, a + m) for m in range(P)]; V = {k: np.array([f[k] for f in ck * (M['so'] + 4)]) for k in ck[0]}
    if 'vao' in M:
        A = g(M['vao']); i0, i1 = (round(x * FPS) for x in M['vao'][1:]); 
        if 'lap' in M: j, e = khop(V, P, A, i1, 9); i1 = j; ghi.append(f'vào lệch {e:.2f}')
        S = [kh(A, i) for i in range(i0, i1 + 1)]
        if 'lap' in M: j = noi(S, A, i1, V, P, K); lap = [len(S) - 1, len(S) - 1 + P]; dai = P + M['so'] * P + (K if M['so'] == 1 else 0); S += [kh(V, m) for m in range(j + 1, dai + 1)]; cu, ic = V, dai
        else: cu, ic = A, i1
        if 'ra' in M: B = g(M['ra']); r0, r1 = (round(x * FPS) for x in M['ra'][1:]); r0 += K if M['so'] == 1 else 0; j, e = khop(cu, ic, B, r0, 9); ghi.append(f'ra lệch {e:.2f}'); j = noi(S, cu, ic, B, j, K); S += [kh(B, m) for m in range(j + 1, r1 + 1)]
    else: S = [kh(V, m) for m in range(M['so'] * P + 1)]; lap = [round(M['ram'][0] * FPS), round(M['ram'][0] * FPS) + P]
    n = len(S); F = {k: np.array([f[k] for f in S]) for k in S[0]}
    if ten not in ('trai', 'phai'):   # đi đúng một đường thẳng
        d = F['vh'].sum(0); a = np.arctan2(d[0], d[1]) if d[1] > 0 else np.arctan2(-d[0], -d[1]); c, s_ = np.cos(a), np.sin(a); xoay = lambda x, z: (c * x - s_ * z, s_ * x + c * z); F['vh'] = np.stack(xoay(*F['vh'].T), 1)
        for s in ('LeftmuiX', 'RightmuiX'): k = s[:-1]; x, z = xoay(F[k][:, 0], F[k][:, 2]); F[k] = np.stack([x, F[k][:, 1], z], 1)
    hz = np.vstack([[0, 0], np.cumsum((F['vh'][1:] + F['vh'][:-1]) / 2, axis=0)]); H = np.stack([hz[:, 0], F['hy'][:, 0], hz[:, 1]], 1); chan = {}; truot = []
    for s in ('Left', 'Right'):
        T = F[s + 'mui'] + H * [1, 0, 1]; san = np.percentile(T[:, 1], 12); w = np.r_[0, np.linalg.norm(np.diff(T[:, [0, 2]], axis=0), axis=1) * FPS]; w = np.convolve(np.r_[w[0], w, w[-1]], np.ones(3) / 3, 'valid'); c = (w < M.get('toc', 1.0)) & (T[:, 1] - san < .06); L = []; i = 0
        while i < n:
            if c[i]:
                j = i
                while j + 1 < n and (c[j + 1] or (j + 2 < n and c[j + 2])): j += 1
                if j - i >= 2 or i == 0 or j == n - 1: L.append((i, j, np.median(T[i:j + 1], axis=0)))
                i = j
            i += 1
        dl = np.zeros((n, 3)); kx = []
        for i, j, t in L: t = t * [1, 0, 1]; dl[i:j + 1] = t - T[i:j + 1] * [1, 0, 1]; dl[i:j + 1, 1] = san - T[i:j + 1, 1]; kx += [i, j]; truot.append(np.abs(dl[i:j + 1, [0, 2]]).max())
        for (i, j) in zip(kx[1::2], kx[2::2]):
            for m in range(i + 1, j): e = em((m - i) / (j - i)); dl[m] = dl[i] * (1 - e) + dl[j] * e
        if kx: dl[:kx[0]] = dl[kx[0]]; dl[kx[-1] + 1:] = dl[kx[-1]]
        T = T + dl; T[:, 1] = np.maximum(T[:, 1] - san, 0)
        for (i, j) in zip(kx[1::2], kx[2::2]):   # chân đưa: mũi chân cách đất, không lê
            if j - i > 3: x = np.arange(i, j + 1); xa = np.linalg.norm((T[j] - T[i])[[0, 2]]); T[i:j + 1, 1] = np.maximum(T[i:j + 1, 1], min(.075, .03 + .05 * xa) * np.maximum(np.sin(np.pi * (x - i) / (j - i)), 0) ** .6)
        y, p = F[s + 'huong'].T; p = np.clip(p, -.5, 1.35)
        for i, j, t in L: p[i:j + 1] = np.maximum(p[i:j + 1], 0)
        p = np.convolve(np.r_[p[0], p, p[-1]], [.25, .5, .25], 'valid'); C_ = np.stack([T[:, 0] - MUI * np.cos(p) * np.sin(y), T[:, 1] + MUI * np.sin(p), T[:, 2] - MUI * np.cos(p) * np.cos(y)], 1); C_[:, 1] = np.maximum(C_[:, 1], 0)
        chan[s] = [C_, F[s + 'huong'][:, 0], p, F[s + 'goi']]; ghi.append(s[0] + ' ' + ' '.join(f'{i / FPS:.2f}-{j / FPS:.2f}' for i, j, _ in L))
    def warp(X):
        if 'ram' not in M: return X
        r0, r1 = M['ram']; T = (n - 1) / FPS; tt = np.arange(0, T + r0 / 2 + r1 / 2 + 1e-9, 1 / FPS); Te = tt[-1]; to = np.where(tt < r0, tt ** 2 / (2 * r0), tt - r0 / 2); con = Te - tt; to = np.where(con < r1, T - con ** 2 / (2 * r1), to); x = np.clip(to * FPS, 0, n - 1); i = np.minimum(x.astype(int), n - 2); e = (x - i).reshape(-1, *[1] * (X.ndim - 1)); return X[i] * (1 - e) + X[i + 1] * e
    dung = lambda X, k=4: [float(z) for z in np.round(warp(np.asarray(X)), k).ravel()]
    for k in ('hong', 'nguc', 'dau'):
        for i in range(1, n):
            if F[k][i] @ F[k][i - 1] < 0: F[k][i] *= -1
    o = {'h': dung(H), 'qh': dung(F['hong']), 'qn': dung(F['nguc']), 'qd': dung(F['dau'])}
    for s in ('Left', 'Right'): o[s] = {'p': dung(chan[s][0]), 'y': dung(chan[s][1], 3), 'c': dung(chan[s][2], 3), 'g': dung(chan[s][3], 3), 'u': dung(F[s + 'bap'], 3), 'v': dung(F[s + 'cang'], 3)}
    o['n'] = len(o['h']) // 3; h = np.array(o['h']).reshape(-1, 3)
    if lap and 'ram' in M: lap = [lap[0], lap[0] + P]
    if lap: o['lap'] = lap; dz = h[lap[1]] - h[lap[0]]; o['buoc'] = [round(float(dz[0]), 4), round(float(dz[2]), 4)]; ghi.append('hở vòng ' + str(round(max(np.abs(np.array(o[s]['p']).reshape(-1, 3)[lap[1]] - np.array(o[s]['p']).reshape(-1, 3)[lap[0]] - dz * [1, 0, 1]).max() for s in ('Left', 'Right')), 3)))
    ra[ten] = o; print(ten, f"{(o['n'] - 1) / FPS:.2f}s đi x {h[-1, 0]:.2f} z {h[-1, 2]:.2f} chân ghim dời {max(truot):.2f} |", '; '.join(ghi))
json.dump({'fps': FPS, 'dt': ra}, open(sys.argv[1], 'w'), allow_nan=False, separators=(',', ':')); print(os.path.getsize(sys.argv[1]) // 1024, 'KB')
