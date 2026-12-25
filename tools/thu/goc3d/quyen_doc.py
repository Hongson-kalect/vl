"""Đòn quyền cước từ người thật (Ohio State ACCAD, CC BY 3.0) -> dong_that/quyen.json: python -P quyen_doc.py ra.json   (cần tai/mocap/osu)
   Mỗi đòn: cắt từ lúc động tới lúc về thủ, lật trái phải nếu người thật đứng chân trái trước, chỉnh nhịp (lấy đà, bung nhanh, ghì lúc chạm, thu), chân chạm đất thì ghim mũi chân (vẫn xoay được trên mũi). Khung nằm ở goc_quyen.js."""
import json, os, sys, importlib.util
import numpy as np
D = os.path.dirname(os.path.abspath(__file__)); s_ = importlib.util.spec_from_file_location('bvh', os.path.join(D, 'bvh_doc.py')); ar = sys.argv; sys.argv = ['x', 'nap']; bvh = importlib.util.module_from_spec(s_); s_.loader.exec_module(bvh); sys.argv = ar
O = os.path.join(D, 'tai', 'mocap', 'osu', 'Male2_'); FPS = 60; MUI = .16; SS = ('Left', 'Right')
# chi: tay / chân ra đòn (sau khi lật); lat: lật trái phải; thang: đòn thẳng, xoay cho đúng hướng địch; nhip: [lấy đà, bung, thu] nhân tốc độ; ghi: giây ghì lúc chạm
MUC = {
  'dam_truoc':  dict(f='E2_JabRight', chi='RightHand', thang=1),
  'dam_sau':    dict(f='E3_CrossLeft', chi='LeftHand', thang=1),
  'moc_truoc':  dict(f='E6_HookRight', chi='RightHand'),
  'moc_sau':    dict(f='E5_HookLeft', chi='LeftHand'),
  'moc_len':    dict(f='E8_UppercutRight', chi='RightHand', dinh=1),
  'dam_bung':   dict(f='E13_BodyCrossLeft', chi='LeftHand', thang=1),
  'da_truoc':   dict(f='G2_FrontKick', chi='RightFoot', thang=1),
  'dap':        dict(f='G18_PushKickRight', chi='RightFoot', thang=1),
  'da_vong':    dict(f='G9_RoundhouseRightT2', chi='LeftFoot', lat=1),
  'da_vong_than': dict(f='G15_RoundhouseBodyRight', chi='LeftFoot', lat=1),
  'da_ngang':   dict(f='G3_SidekickLeadingRight', chi='RightFoot', thang=1),
  'da_che':     dict(f='G6_AxeKick', chi='RightFoot', cat=(.94, 2.36)),
  'da_liem':    dict(f='G12_CrescentLeft', chi='LeftFoot'),
  'xoay_liem':  dict(f='G20_ReverseSpinCrescentRight', chi='LeftFoot', lat=1),
  'xoay_dap':   dict(f='G4_SpinningBackKick', chi='LeftFoot', thang=1),
  'da_kep':     dict(f='G16_DoubleKick', chi='RightFoot'),
  'da_no':      dict(f='G7_Capoeira', chi='LeftFoot'),
  'do_cao':     dict(f='E17_BlockMiddleHigh', chi='RightHand', do=1),
  'ne_trai':    dict(f='E19_DodgeLeft', chi='Head', do=1),
  'ne_phai':    dict(f='E20_DodgeRight', chi='Head', do=1),
}
em = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1)); chuan = lambda x: x / np.linalg.norm(x, axis=-1, keepdims=True)
_, p1, r1, _ = bvh.doc(O + 'A1_Stand.bvh'); i1 = len(p1['Hips']) // 2; e = chuan((p1['LeftUpLeg'][i1] - p1['RightUpLeg'][i1]) * [1, 0, 1]); DUNG = np.stack([e, [0, 1, 0], np.cross(e, [0, 1, 0])], 1)
N = {k: r1[k][i1].T @ DUNG for k in ('Hips', 'Spine1', 'Head')}
for k, d in (('LeftHand', -90), ('RightHand', 90)): N[k] = r1[k][i1].T @ DUNG @ bvh.rot('Z', np.array([d]))[0]
for s in SS: d = DUNG.T @ (p1[s + 'ToeBase'][i1] - p1[s + 'Foot'][i1]); N[s + 'Foot'] = r1[s + 'Foot'][i1].T @ DUNG @ bvh.rot('Y', np.degrees(np.array([np.arctan2(d[0], d[2])])))[0]   # bàn chân phẳng, mũi về +z = không xoay
def lay(M):
    dt, P, R, G = bvh.doc(O + M['f'] + '.bvh'); fr = 1 / dt; L = np.linalg.norm(G['LeftLeg'] - G['LeftUpLeg']) + np.linalg.norm(G['LeftFoot'] - G['LeftLeg']); n0 = len(P['Hips'])
    t = np.arange(0, n0 / fr - dt, 1 / 120); ix = t * fr; i = np.minimum(ix.astype(int), n0 - 2); w = (ix - i)[:, None]; V = {k: (P[k][i] * (1 - w) + P[k][i + 1] * w) / L for k in P}
    Q = {}
    for k in N: m = R[k] @ N[k]; m = m[i] * (1 - w[..., None]) + m[i + 1] * w[..., None]; u, _, v = np.linalg.svd(m); Q[k] = u @ v
    z = Q['Head'][:18, :, 2].mean(0); Y = bvh.rot('Y', np.degrees(np.array([-np.arctan2(z[0], z[2]) - np.radians(M.get('quay', 0))])))[0]; V = {k: x @ Y.T for k, x in V.items()}; Q = {k: Y @ x for k, x in Q.items()}
    if M.get('lat'):
        X = np.diag([-1., 1, 1]); dk = lambda k: k.replace('Left', '#').replace('Right', 'Left').replace('#', 'Right'); V = {dk(k): x * [-1, 1, 1] for k, x in V.items()}; Q = {dk(k): X @ x @ X for k, x in Q.items()}
    k = np.ones(5) / 5; muot = lambda x: np.stack([np.convolve(np.r_[[x[0, c]] * 2, x[:, c], [x[-1, c]] * 2], k, 'valid') for c in range(3)], 1); return {k_: muot(x) for k_, x in V.items()}, Q
ra = {}
for ten, M in MUC.items():
    V, Q = lay(M); F = 120; n = len(V['Hips']); H = (V['LeftUpLeg'] + V['RightUpLeg']) / 2; c = M['chi']; goc = V[{'LeftHand': 'LeftArm', 'RightHand': 'RightArm', 'LeftFoot': 'LeftUpLeg', 'RightFoot': 'RightUpLeg', 'Head': 'Hips'}[c]]
    X = V[c] - H; v = np.r_[0, np.linalg.norm(np.diff(X, axis=0), axis=1) * F]; dau = np.mean([V[k] - H for k in ()] or [X[:12]], axis=1)[0]
    tat = np.max([np.r_[0, np.linalg.norm(np.diff(V[k], axis=0), axis=1) * F] for k in ('LeftHand', 'RightHand', 'LeftFoot', 'RightFoot', 'Head')], 0); tat = np.convolve(tat, np.ones(9) / 9, 'same')
    ip = int(v[:int(n * .75)].argmax()); xa = np.linalg.norm(V[c] - goc, axis=1); a, b = max(0, ip - 8), min(n, ip + 26); ih = a + int(xa[a:b].argmax())   # chạm: tay / chân duỗi hết
    if M.get('dinh'): ih = ip + int(V[c][ip:ip + 30, 1].argmax())
    if M.get('do'): ih = int(np.linalg.norm(X - dau, axis=1).argmax()); ip = max(1, int(v[:ih + 1].argmax()))
    if 'cham' in M: ih = round(M['cham'] * F)
    ib = ip
    while ib > 0 and v[ib] > .22 * v[ip]: ib -= 1
    KH = ('LeftHand', 'RightHand', 'LeftFoot', 'RightFoot', 'Head'); lech = lambda i: max(np.linalg.norm((V[k][i] - H[i]) - (V[k][0] - H[0])) for k in KH); i0 = ib   # lùi về lúc còn đứng thủ
    while i0 > max(0, ib - 72) and (lech(i0) > .09 or ib - i0 < 24): i0 -= 1
    ie = min(n - 1, ih + 20)
    while ie < n - 1 and not (np.linalg.norm(X[ie] - dau) < .16 and tat[ie:ie + 8].max() < 1.2 and abs(H[ie] - H[min(n - 1, ie + 24)]).max() < .05 or tat[ie:ie + 14].max() < .6): ie += 1
    if 'cat' in M: i0, ie = (round(x * F) for x in M['cat'])
    huong = np.degrees(np.arctan2(*(V[c][ih] - H[i0])[[0, 2]]))
    if M.get('thang'):   # đòn thẳng: đánh đúng về phía địch
        V, Q = lay({**M, 'quay': huong * .85 * (-1 if M.get('lat') else 1)}); H = (V['LeftUpLeg'] + V['RightUpLeg']) / 2
    # nhịp: tốc độ theo thời gian gốc
    r = M.get('nhip', [1.3, 1.75, 1.35] if not M.get('do') else [1.4, 1.5, 1.35]); g = np.arange(i0, ie + 1) / F; tb, th = ib / F, ih / F; tl = max(tb, th - .30)
    toc = r[0] + (r[1] - r[0]) * em((g - tl + .06) / .10) + (r[2] - r[1]) * em((g - th - .02) / .10); toc = toc * (1 - .62 * np.exp(-((g - th - .025) / .022) ** 2)); gt = np.r_[0, np.cumsum(2 / (toc[1:] + toc[:-1]) / F)]; T = gt[-1]; m = int(np.floor(T * FPS)) + 1; to = np.interp(np.arange(m) / FPS, gt, np.arange(i0, ie + 1)); mo = lambda x: float(np.interp(x * F, np.arange(i0, ie + 1), gt))
    j = np.minimum(to.astype(int), n - 2); w = (to - j)[:, None]; mau = lambda x: x[j] * (1 - w) + x[j + 1] * w
    def mauQ(k): q = bvh.quat(Q[k][i0:min(n, ie + 2)]); jj = np.minimum(j - i0, len(q) - 2); return chuan(q[jj] * (1 - w) + q[jj + 1] * w)
    san = np.percentile(np.r_[V['LeftFoot'][:, 1], V['RightFoot'][:, 1]], 8); g0 = H[i0] * [1, 0, 1]; h = mau(H) - g0 - [0, san, 0]; o = {}; ghi = []
    for s in SS:
        A = mau(V[s + 'Foot']) - g0 - [0, san, 0]; q = mauQ(s + 'Foot'); x, y, z, ww = q.T; mt = np.stack([2 * (x * z + ww * y), 2 * (y * z - ww * x), 1 - 2 * (x * x + y * y)], 1); yaw = np.arctan2(mt[:, 0], mt[:, 2]); cao = np.arcsin(np.clip(mt[:, 1], -1, 1))
        TO = A + mt * MUI; bs = np.percentile(TO[:, 1], 15); vt = np.r_[0, np.linalg.norm(np.diff(TO, axis=0), axis=1) * FPS]; vt = np.convolve(np.r_[vt[0], vt, vt[-1]], np.ones(3) / 3, 'valid'); cc = (vt < 1.15) & (TO[:, 1] - bs < .09); Lk = []; i = 0
        while i < m:
            if cc[i]:
                k = i
                while k + 1 < m and (cc[k + 1] or (k + 2 < m and cc[k + 2])): k += 1
                if k - i >= 3 or i == 0 or k == m - 1: Lk.append((i, k))
                i = k
            i += 1
        L2 = []
        for i, k in Lk:   # cùng một lần chạm mà mũi chân dời xa: tách thành đứng, bước, đứng
            if np.linalg.norm((TO[k] - TO[i])[[0, 2]]) < .10 or k - i < 14: L2.append((i, k)); continue
            c1 = i + 1; c2 = k - 1
            while c1 < k - 7 and np.linalg.norm((TO[c1] - TO[i])[[0, 2]]) < .045: c1 += 1
            while c2 > c1 + 6 and np.linalg.norm((TO[c2] - TO[k])[[0, 2]]) < .045: c2 -= 1
            L2 += [(i, c1), (max(c2, c1 + 6), k)]
        Lk = L2
        # chạm đất: mũi chân một chỗ (dời chậm nếu người thật có xê dịch), bàn chân nằm phẳng hoặc nhấc gót
        qd = q.copy(); dl = np.zeros((m, 3)); w_ = np.zeros(m); kx = []
        for i, k in Lk:
            chuc = np.clip(-cao[i:k + 1], 0, 1.2); yw = np.unwrap(yaw[i:k + 1]); P0 = np.median(TO[i:k + 1], axis=0) if np.linalg.norm(TO[k] - TO[i]) < .12 else None; u = np.linspace(0, 1, k - i + 1)[:, None]; P_ = np.tile(P0, (k - i + 1, 1)) if P0 is not None else TO[i] * (1 - em(u)) + TO[k] * em(u)
            d = np.stack([np.sin(yw) * np.cos(chuc), -np.sin(chuc), np.cos(yw) * np.cos(chuc)], 1); C = P_ * [1, 0, 1] - d * MUI; C[:, 1] = np.maximum(MUI * np.sin(chuc), 0); dl[i:k + 1] = C - A[i:k + 1]; ha = yw / 2; hc = chuc / 2; qk = np.stack([np.cos(ha) * np.sin(hc), np.sin(ha) * np.cos(hc), -np.sin(ha) * np.sin(hc), np.cos(ha) * np.cos(hc)], 1)
            sg = np.sign((qk * q[i:k + 1]).sum(1, keepdims=True)); qd[i:k + 1] = qk * sg; w_[i:k + 1] = 1; kx += [i, k]
        for i, k in zip(kx[1::2], kx[2::2]):
            for t in range(i + 1, k): f = em((t - i) / (k - i)); dl[t] = dl[i] * (1 - f) + dl[k] * f
            x = np.arange(i, k + 1); xa = np.linalg.norm((A[k] + dl[k] - A[i] - dl[i])[[0, 2]]); nang = min(.07, .30 * max(0, xa - .015)) * np.sin(np.pi * (x - i) / (k - i)); dl[i:k + 1, 1] = np.maximum(dl[i:k + 1, 1], nang - A[i:k + 1, 1])   # dời chân thì nhấc lên, không lê
        if kx: dl[:kx[0]] = dl[kx[0]]; dl[kx[-1] + 1:] = dl[kx[-1]]
        A = A + dl; A[:, 1] = np.maximum(A[:, 1], 0); qd = np.array([chuan(sum(qd[min(max(t + d, 0), m - 1)] * np.sign(qd[min(max(t + d, 0), m - 1)] @ qd[t]) * e_ for d, e_ in ((-2, .1), (-1, .2), (0, .4), (1, .2), (2, .1)))) for t in range(m)])
        kn = mau(V[s + 'Leg']); up = mau(V[s + 'UpLeg']); gg = kn - (up + mau(V[s + 'Foot'])) / 2; qh = mauQ('Hips'); lg = np.linalg.norm(gg, axis=1)[:, None]; tr = np.stack([mt[:, 0], 0 * yaw, mt[:, 2]], 1) * .06; gg = np.where(lg < .06, gg + tr * .5, gg)
        x, y, z, ww = qd.T; mt = np.stack([2 * (x * z + ww * y), 2 * (y * z - ww * x), 1 - 2 * (x * x + y * y)], 1); w_ = np.convolve(np.r_[[w_[0]] * 2, w_, [w_[-1]] * 2], np.ones(5) / 5, 'valid')
        o[s] = dict(p=A, F=qd, dat=w_, g=gg, y=np.arctan2(mt[:, 0], mt[:, 2]), c=np.arcsin(np.clip(-mt[:, 1], -1, 1)), u=chuan(mau(V[s + 'ForeArm']) - mau(V[s + 'Arm'])), v=chuan(mau(V[s + 'Hand']) - mau(V[s + 'ForeArm'])), l=chuan(np.stack([mau(-Q[s + 'Hand'][:, :, 1])], 0)[0])); ghi.append(s[0] + ' ' + ' '.join(f'{i / FPS:.2f}-{k / FPS:.2f}' for i, k in Lk))
    tv, tc = mo(tl), mo(ih / F); J = dict(n=m, h=h, qh=mauQ('Hips'), qn=mauQ('Spine1'), qd=mauQ('Head'))
    dg = lambda x: [float(z) for z in np.round(np.asarray(x), 4).ravel()]; ra[ten] = {k: (x if k == 'n' else dg(x)) for k, x in J.items()}
    for s in SS: ra[ten][s] = {k: dg(x) for k, x in o[s].items()}
    ra[ten].update(moc=[round(tv, 3), round(tc, 3)], chi=c); dc = o[c[:-4]]['p'] if c.endswith('Foot') else None
    print(f"{ten:13} gốc {i0 / F:.2f}-{ie / F:.2f} đà {tb:.2f} chạm {th:.2f} -> dài {T:.2f} vào {tv:.2f} chạm {tc:.2f} | hướng {huong:+.0f} mạnh {v[ip] * .87 * r[1]:.0f} m/s hông {np.degrees(2 * np.arctan2(J['qh'][0][1], J['qh'][0][3])):+.0f} đi {h[-1, 0] - h[0, 0]:+.2f},{h[-1, 2] - h[0, 2]:+.2f} | " + '; '.join(ghi))
json.dump({'fps': FPS, 'dt': ra}, open(sys.argv[1], 'w'), allow_nan=False, separators=(',', ':')); print(os.path.getsize(sys.argv[1]) // 1024, 'KB')
# thế thủ chung: trung bình khung đầu
for s in SS: print(s, 'u', np.round(chuan(np.mean([np.array(ra[k][s]['u'][:3]) for k in ra], 0)), 3), 'v', np.round(chuan(np.mean([np.array(ra[k][s]['v'][:3]) for k in ra], 0)), 3), 'l', np.round(chuan(np.mean([np.array(ra[k][s]['l'][:3]) for k in ra], 0)), 3), 'p', np.round(np.mean([np.array(ra[k][s]['p'][:3]) - np.array(ra[k]['h'][:3]) * [1, 0, 1] for k in ra], 0), 3), 'yaw', np.round(np.degrees(np.mean([ra[k][s]['y'][0] for k in ra]))), 'chuc', np.round(np.degrees(np.mean([ra[k][s]['c'][0] for k in ra]))))
for k_ in ('qh', 'qn', 'qd'): print(k_, np.round(chuan(np.mean([np.array(ra[k][k_][:4]) * np.sign(ra[k][k_][3]) for k in ra], 0)), 3))
print('cao hông', np.round(np.mean([ra[k]['h'][1] for k in ra]), 3))
