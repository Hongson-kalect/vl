# Giải hai tay + kiếm bằng mink (D:/AI/mink/env). python mink_tay.py giai <xuat.json> <nom.json> <ra.json> | do <xuat.json> <nom.json>
# xuat.json: nam_sq*.json của so_que.js (mục xuat: ngực, vai, hông, gối, đầu từng khung; dáng nghỉ). Mọi thứ tính trong khung ngực (ngực đứng yên, chi dưới và đầu là vật cản di chuyển).
# Tư thế 0: tay buông thõng, lòng bàn tay hướng vào người. Khớp vai: gập (x), dang (z), xoay (trục bắp tay); khuỷu; sấp ngửa; cổ tay 2 trục.
import sys, json, numpy as np
from scipy.spatial.transform import Rotation as Ro
D2 = np.pi / 180
A = lambda x: np.array(x, float)
nv = lambda x: A(x) / np.linalg.norm(x)
def khung(x, y):
    x = nv(x); y = A(y); y = nv(y - x * (y @ x)); return np.stack([x, y, np.cross(x, y)], 1)
XT = json.load(open(sys.argv[2]))['xuat']; NOM = json.load(open(sys.argv[3])); K = NOM['k']; N = len(K); P0 = {k: A(v) for k, v in XT['P0'].items()}
R = lambda q: Ro.from_quat(q).as_matrix()   # x y z w
R0 = {k: R(v) for k, v in XT['R0'].items()}
NG = [R(q) @ R0['Spine2'].T for q in XT['ng']]; CP = [A(p) for p in XT['ngucP']]
vao = lambda i, p: NG[i].T @ (A(p) - CP[i])   # thế giới -> khung ngực
S = {}
for s, c, sg in (('Right', 'p', -1), ('Left', 't', 1)):
    p = {b: P0[s + b] for b in ('Arm', 'ForeArm', 'Hand', 'HandMiddle1', 'HandIndex1', 'HandPinky1')}
    u0 = p['ForeArm'] - p['Arm']; v0 = p['Hand'] - p['ForeArm']; h0 = np.cross(u0, v0); d = A([0, -1, 0]); h = A([-1, 0, 0])
    CU = khung(d, h) @ khung(u0, h0).T; CV = khung(d, h) @ khung(v0, h0).T   # dáng nghỉ -> tư thế 0
    nam = A(XT['nam'][s]); kiem = nv(XT['kiem'] if s == 'Right' else A(XT['kiem']) * [-1, 1, 1])
    cai = p['HandIndex1'] - p['HandPinky1']
    S[s] = dict(c=c, sg=sg, l1=np.linalg.norm(u0), l2=np.linalg.norm(v0), CU=CU, CV=CV, nam=CV @ nam, kiem=nv(CV @ kiem), cai=nv(CV @ cai), t=nv(CV @ (p['HandMiddle1'] - p['Hand'])))
LUI = (NOM.get('traiTheo') or {}).get('lui', .085); DK = XT['daiKiem']
CAN = [('nguc_t', .10), ('nguc_p', .10), ('bung_t', .092), ('bung_p', .092), ('hong_t', .095), ('hong_p', .095), ('dau', .10),   # đo từ lưới nhân vật nam, nhỏ hơn da khoảng 1 cm
       ('dui_t', .075), ('dui_p', .075)]
def canh(i):   # đoạn thẳng của từng vật cản trong khung ngực
    f = lambda b: vao(i, XT['vt'][b][i]); hg, n = f('Hips'), A([0, 0, 0]); m = (hg + n) / 2; co = f('Head')
    up = nv(co - hg)
    x = lambda a, z: A([a, 0, z])
    return dict(nguc_t=(n + [.045, -.06, 0], n + [.045, .08, 0]), nguc_p=(n + [-.045, -.06, 0], n + [-.045, .08, 0]), bung_t=(m + x(.05, .03), n + x(.05, .02)), bung_p=(m + x(-.05, .03), n + x(-.05, .02)), hong_t=(hg + x(.055, .01), m + x(.055, .03)), hong_p=(hg + x(-.055, .01), m + x(-.055, .03)), dau=(co + up * .06, co + up * .13), dui_t=(f('LeftUpLeg'), f('LeftLeg')), dui_p=(f('RightUpLeg'), f('RightLeg')))
def dich(i):   # đích từ que
    J = {k: A(v) for k, v in K[i]['J'].items() if v is not None}; o = {}
    for s, x in S.items():
        c = x['c']; vai = vao(i, XT['vai'][s][i]); w = NG[i].T @ (J['c' + c] - J['v' + c]); e = NG[i].T @ (J['k' + c] - J['v' + c])
        l = np.linalg.norm(J['k' + c] - J['v' + c]) + np.linalg.norm(J['c' + c] - J['k' + c]); r = (x['l1'] + x['l2']) / l; w = w * r; n = np.linalg.norm(w); w *= min(1, .985 * (x['l1'] + x['l2']) / n)
        o[s] = dict(vai=vai, co=vai + w, khuyu=vai + nv(e) * x['l1'])
    o['m'] = nv(NG[i].T @ (J.get('mg', J['mui']) - J['tp'])); return o
def muot(X, sg):
    X = np.array(X); g = np.exp(-np.arange(-6, 7) ** 2 / (2 * sg * sg)); g /= g.sum(); P = np.pad(X, ((6, 6), (0, 0)), mode='edge'); return np.stack([(P[i:i + 13] * g[:, None]).sum(0) for i in range(len(X))])
def ram(i, ab):
    t = np.clip((i - ab[0]) / (ab[1] - ab[0]), 0, 1); return t * t * (3 - 2 * t)
W2 = [0.] * N
if NOM.get('traiTheo'): W2 = [ram(i, NOM['traiTheo']['vao']) * (1 - ram(i, NOM['traiTheo']['ra'])) for i in range(N)]

def doan(a, b, c, d):   # khoảng cách hai đoạn thẳng
    t = np.linspace(0, 1, 25); p = a + (b - a) * t[:, None]; q = c + (d - c) * t[:, None]; return np.linalg.norm(p[:, None] - q[None], axis=2).min()

def do(tho, ten, thatK=False):   # thatK: lấy hướng lưỡi đo trên nhân vật
    pass   # đo cùng một thước cho mọi cách ghép; tho[i][xương] = quat thế giới
    G = {k: [] for k in ('xoayP', 'xoayT', 'gapP', 'gapT', 'sapP', 'sapT', 'coP', 'coT', 'kiem', 'chuoi', 'truc')}; cham = {}; Q = {}
    for i in range(N):
        o = {}; dc = dich(i)
        for s, x in S.items():
            h = s[0] == 'R' and 'P' or 'T'; q = {b: NG[i].T @ R(tho[i][s + b]) @ R0[s + b].T for b in ('Arm', 'ForeArm', 'Hand')}
            U = q['Arm'] @ x['CU'].T; F = q['ForeArm'] @ x['CV'].T; H = q['Hand'] @ x['CV'].T; d = A([0, -1, 0]); u = U @ d; v = F @ d; hU = U @ A([-1, 0, 0])
            a = np.cross(d, u); c = d @ u; ch = A([-1, 0, 0]) + np.cross(a, A([-1, 0, 0])) + np.cross(a, np.cross(a, A([-1, 0, 0]))) / (1 + c + 1e-9)
            G['xoay' + h].append(np.degrees(np.arctan2(np.cross(ch, hU) @ u, ch @ hU)) * -x['sg']); G['gap' + h].append(np.degrees(np.arccos(np.clip(u @ v, -1, 1))))
            hV = np.cross(u, v); hV = nv(hV) if np.linalg.norm(hV) > .05 else hU; g = F @ A([-1, 0, 0]); xd = Ro.from_matrix(F.T @ H).as_quat(); G['sap' + h].append(np.degrees(np.arctan2(np.cross(hV, g) @ v, hV @ g) - 2 * np.arctan2(xd @ [0, -1, 0, 0], abs(xd[3])) * np.sign(xd[3]) * -1)); G['co' + h].append(np.degrees(np.arccos(np.clip((H @ x['t']) @ v, -1, 1))))
            e = dc[s]['vai'] + u * x['l1']; w = e + v * x['l2']; o[s] = (e, w, w + H @ x['nam'], H @ (nv(x['CV'] @ A(XT['luoiKiem'][i])) if thatK and s == 'Right' else x['kiem']))
            for b in q: Q.setdefault(s + b, []).append(R(tho[i][s + b]))
        r, l = o['Right'], o['Left']; G['kiem'].append(np.degrees(np.arccos(np.clip(r[3] @ dc['m'], -1, 1))))
        if W2[i] > .99: G['chuoi'].append(100 * np.linalg.norm(r[2] - r[3] * LUI - l[2])); G['truc'].append(np.degrees(np.arccos(np.clip(r[3] @ l[3], -1, 1))))
        C = canh(i)
        z = (.053 - doan(r[2] + r[3] * .12, r[2] + r[3] * DK, dc['Left']['vai'], l[0])) * 100
        if z > 1: cham.setdefault('kiếm vào bắp tay trái', []).append((round(z, 1), i))
        for tn, a, b, rr, bo in (('cẳng tay phải', r[0], r[1], .038, ()), ('cẳng tay trái', l[0], l[1], .038, ()), ('kiếm', r[2] + r[3] * .12, r[2] + r[3] * DK, .008, ())):
            for cn, cr in CAN:
                z = (rr + cr - doan(a, b, *C[cn])) * 100
                if z > 1: cham.setdefault(tn + ' vào ' + cn, []).append((round(z, 1), i))
    print('==', ten); f = lambda k: f"{min(G[k]):.0f}..{max(G[k]):.0f}"
    print(' tầm góc: xoay vai P', f('xoayP'), 'T', f('xoayT'), '| khuỷu P', f('gapP'), 'T', f('gapT'), '| sấp ngửa P', f('sapP'), 'T', f('sapT'), '| cổ tay P', f('coP'), 'T', f('coT'))
    print(' kiếm lệch que: giữa %.0f, 90%% %.0f, nhất %.0f @%d' % (np.median(G['kiem']), np.percentile(G['kiem'], 90), max(G['kiem']), int(np.argmax(G['kiem']))))
    if G['chuoi']: print(' tay trái: cách chuôi nhất %.1f cm | trục nắm lệch chuôi giữa %.0f, nhất %.0f độ' % (max(G['chuoi']), np.median(G['truc']), max(G['truc'])))
    ne = {b: [np.degrees(np.linalg.norm(Ro.from_matrix(q[i].T @ q[i + 1]).as_rotvec())) for i in range(N - 1)] for b, q in Q.items()}; print(' đổi góc mỗi khung, nhất:', ' '.join(f"{b} {max(x):.0f}@{int(np.argmax(x)) + 1}" for b, x in ne.items()))
    gia = {b: max(abs(np.diff(x))) for b, x in ne.items()}; print(' giật (đổi tốc giữa hai khung):', ' '.join(f"{b} {x:.0f}" for b, x in gia.items()))
    print(' lún:', '; '.join(f"{k} {len(v)} khung, nhất {max(v)[0]} cm @{max(v)[1]}" for k, v in cham.items()) or 'không')
    return G

if sys.argv[1] == 'do':
    do(XT['tho'], sys.argv[4] if len(sys.argv) > 4 else '', 'luoiKiem' in XT); sys.exit()

import mujoco, mink
GH = dict(gap=(-60, 175), dang=(-60, 110), xoay=(-80, 50), khuyu=(4, 140), sap=(-80, 80), be=(-60, 60), lech=(-45, 45))   # tạm; dang: âm là khép qua trước ngực
v = lambda x: ' '.join(f'{a:.5f}' for a in x)
def tay(s):
    x = S[s]; g = x['sg']; r = lambda a, b: f'{a} {b}'
    lat = lambda k: r(-GH[k][1], -GH[k][0])
    J = f'<joint name="{s}gap" axis="-1 0 0" range="{r(*GH["gap"])}"/><joint name="{s}dang" axis="0 0 {g}" range="{r(*GH["dang"])}"/><joint name="{s}xoay" axis="0 {g} 0" range="{r(*GH["xoay"])}"/>'
    f = nv(x['cai'] - A([0, 1, 0]) * x['cai'][1]); n = np.cross(f, A([0, -1, 0])); q = Ro.from_matrix(khung(x['kiem'], x['t'])).as_quat()[[3, 0, 1, 2]]
    ki = f'<geom name="kiem" type="capsule" size=".008" fromto="{v(x["nam"] + x["kiem"] * .12)} {v(x["nam"] + x["kiem"] * DK)}"/>' if s == 'Right' else ''
    return f'''<body name="{s}vai" mocap="false" pos="0 0 0"><joint name="{s}tx" type="slide" axis="1 0 0"/><joint name="{s}ty" type="slide" axis="0 1 0"/><joint name="{s}tz" type="slide" axis="0 0 1"/><geom size=".01" contype="0" conaffinity="0"/>
<body name="{s}Arm">{J}<geom name="{s}bap" type="capsule" size=".045" fromto="0 -.05 0 0 {-x['l1'] + .03} 0"/>
<body name="{s}ForeArm" pos="0 {-x['l1']} 0"><joint name="{s}khuyu" axis="-1 0 0" range="{r(*GH['khuyu'])}"/><joint name="{s}sap" axis="0 1 0" range="{r(*GH['sap'])}"/><geom name="{s}cang" type="capsule" size=".038" fromto="0 -.03 0 0 {-x['l2']} 0"/>
<body name="{s}Hand" pos="0 {-x['l2']} 0"><joint name="{s}be" axis="{v(f)}" range="{r(*GH['be'])}"/><joint name="{s}lech" axis="{v(n)}" range="{r(*GH['lech'])}"/><geom size=".03" contype="0" conaffinity="0"/>{ki}<site name="{s}nam" pos="{v(x['nam'])}" quat="{v(q)}"/>{f'<site name="chuoi" pos="{v(x["nam"] - x["kiem"] * LUI)}" quat="{v(q)}"/>' if s == 'Right' else ''}</body></body></body></body>'''.replace(' mocap="false"', '')
C0 = canh(0); vc = ''
for t, r_ in CAN:
    a, b = C0[t]; vc += f'<body name="{t}" mocap="true"><geom name="{t}" type="capsule" size="{r_} {max(.01, np.linalg.norm(b - a) / 2):.4f}"/></body>'
XML = f'<mujoco><compiler angle="degree"/><option gravity="0 0 0"/><worldbody>{vc}{tay("Right")}{tay("Left")}</worldbody></mujoco>'
m = mujoco.MjModel.from_xml_string(XML); cf = mink.Configuration(m); jn = [m.joint(i).name for i in range(m.njnt)]; qa = {n: m.jnt_qposadr[i] for i, n in enumerate(jn)}
CON = 12; vmax = {n: [np.radians(float(__import__("os").environ.get("VM", 30)) if n[-3:] in ('gap', 'ang', 'oay', 'uyu') else 38) * CON * 60 / CON] for n in jn if n[-2:] not in ('tx', 'ty', 'tz')}   # tối đa 25 độ/khung (vai, khuỷu), 32 (cẳng, cổ tay)
CAP = [(['Rightcang'], [c for c, _ in CAN]), (['Leftcang'], [c for c, _ in CAN]), (['kiem'], ['dau', 'bung_t', 'bung_p', 'hong_t', 'hong_p', 'dui_t', 'dui_p', 'nguc_t', 'nguc_p', 'Leftcang', 'Leftbap'])]
lim = [mink.ConfigurationLimit(m), mink.CollisionAvoidanceLimit(m, CAP, gain=.5, minimum_distance_from_collisions=.004, collision_detection_distance=.12, bound_relaxation=-.002)]; vl = mink.VelocityLimit(m, vmax)
FT = lambda f, ty, p, o=0.: mink.FrameTask(f, ty, position_cost=p, orientation_cost=o, lm_damping=1e-4)
tc = {s: FT(s + 'Hand', 'body', 1.) for s in S}; tk = {s: FT(s + 'ForeArm', 'body', 1.) for s in S}; al = mink.AxisAlignTask('Rightnam', 'site', axis=(1, 0, 0), cost=1.); rel = mink.RelativeFrameTask('Leftnam', 'site', 'chuoi', 'site', position_cost=8., orientation_cost=[0., .35, .35], lm_damping=1e-4)
rel.set_target(mink.SE3.identity()); nghi = mink.PostureTask(m, cost=[0.] * 3 + [.012, .012, .03, .004, .03, .03, .06] + [0.] * 3 + [.012, .012, .03, .004, .03, .03, .06]); q0 = np.zeros(m.nq)
for s in S:
    for k, a in (('gap', 40), ('dang', 10), ('khuyu', 80)): q0[qa[s + k]] = a * D2
nghi.set_target(q0); D = [dich(i) for i in range(N)]; CC = [canh(i) for i in range(N)]
for s, sg in (('Right', 1.0), ('Left', 1.6)):   # làm mượt đích, không làm mượt kết quả
    for k in ('co', 'khuyu'):
        X = muot([D[i][s][k] - D[i][s]['vai'] for i in range(N)], sg)
        for i in range(N): D[i][s][k] = D[i][s]['vai'] + X[i]
M = muot([d['m'] for d in D], .6); hold = {}
def buoc(t, tdo, dt, co_than=True):   # t: khung lẻ
    i = int(min(N - 1, np.floor(t))); j = min(N - 1, i + 1); a = t - i; L = lambda x, y: x * (1 - a) + y * a; w = L(W2[i], W2[j]); q = cf.q.copy()
    for s in S:
        for k, x in zip(('tx', 'ty', 'tz'), L(D[i][s]['vai'], D[j][s]['vai'])): q[qa[s + k]] = x
        tc[s].set_target(mink.SE3.from_translation(L(D[i][s]['co'], D[j][s]['co']))); tk[s].set_target(mink.SE3.from_translation(L(D[i][s]['khuyu'], D[j][s]['khuyu'])))
    tc['Right'].set_position_cost([2.2]*3); tk['Right'].set_position_cost([.35]*3); tc['Left'].set_position_cost([2. * (1 - w) + .02]*3); tk['Left'].set_position_cost([.3 * (1 - w) + .06]*3); rel.set_position_cost([8. * w]*3); rel.set_orientation_cost([0, NAMT * w, NAMT * w]); al.set_target(nv(L(M[i], M[j])))
    for k, (c, _) in enumerate(CAN):
        p, r_ = [L(CC[i][c][e], CC[j][c][e]) for e in (0, 1)]; z = nv(r_ - p); b = m.body(c).mocapid[0]; cf.data.mocap_pos[b] = (p + r_) / 2; y = A([1, 0, 0]) if abs(z[0]) < .9 else A([0, 1, 0]); F = khung(z, y); cf.data.mocap_quat[b] = Ro.from_matrix(np.stack([F[:, 1], F[:, 2], F[:, 0]], 1)).as_quat()[[3, 0, 1, 2]]
    cf.update(q); T = [tc['Right'], tc['Left'], tk['Right'], tk['Left'], al, nghi] + ([rel] if w > .01 else [])
    try: V = mink.solve_ik(cf, T, dt, 'daqp', damping=1e-3, limits=(lim if co_than else lim[:1]) + ([vl] if tdo else []), constraints=[khoa])
    except mink.NoSolutionFound: hong.append(round(t, 1)); V = mink.solve_ik(cf, T, dt, 'daqp', damping=1e-3, limits=lim[:1])
    cf.integrate_inplace(V, dt)
khoa = mink.DofFreezingTask(m, dof_indices=[m.joint(n).dofadr[0] for n in jn if n[-2:] in ('tx', 'ty', 'tz')]); hong = []
KH_ = [n for n in jn if n[-2:] not in ('tx', 'ty', 'tz')]; IQ = [qa[n] for n in KH_]; import os; NAMT = float(os.environ.get('NT') or (NOM.get('traiTheo') or {}).get('chat', .06)); rng = np.random.default_rng(1); import time
def cham():
    e = 0; ft = np.zeros(6)
    for a, b in CAP:
        for x in a:
            for y in b: e += min(0, mujoco.mj_geomDistance(m, cf.data, m.geom(x).id, m.geom(y).id, .05, ft) - .002) ** 2
    return e
def gia(i):   # dáng ở khung i lệch đích bao nhiêu
    d = cf.data; P = lambda n: d.body(n).xpos; w = W2[i]; k = d.site('Rightnam').xmat.reshape(3, 3)[:, 0]; g = lambda a, b: np.degrees(np.arccos(np.clip(a @ b, -1, 1)))
    e = (np.linalg.norm(P('RightHand') - D[i]['Right']['co']) / .04) ** 2 + (g(k, M[i]) / 10) ** 2 + (np.linalg.norm(P('RightForeArm') - D[i]['Right']['khuyu']) / .15) ** 2 + cham() / .02 ** 2
    e += w * ((np.linalg.norm(d.site('Leftnam').xpos - d.site('chuoi').xpos) / .012) ** 2 + (g(d.site('Leftnam').xmat.reshape(3, 3)[:, 0], k) / (25 if NAMT > .2 else 45)) ** 2) + (1 - w) * ((np.linalg.norm(P('LeftHand') - D[i]['Left']['co']) / .06) ** 2 + (np.linalg.norm(P('LeftForeArm') - D[i]['Left']['khuyu']) / .12) ** 2)
    return e + .15 * sum(((cf.q[q] - (lo + hi) / 2) / ((hi - lo) / 2)) ** 4 for q, (lo, hi) in zip(IQ, TAM))
TAM = [m.jnt_range[jn.index(n)] for n in KH_]; MOC = list(range(0, N, 3)) + ([N - 1] if (N - 1) % 3 else [])
def chon():   # mỗi mốc thử nhiều dáng khởi đầu, rồi quy hoạch động chọn một chuỗi liền mạch cho cả đòn
    U = []
    for i in MOC:
        L = []; them = [u[1] for u in sorted(U[-1], key=lambda u: u[0])[:12]] if U else []
        for h in range(44):
            q = np.zeros(m.nq)
            if h < len(them): q[:] = them[h]
            else: q[IQ] = [rng.uniform(lo, hi) for lo, hi in TAM]
            cf.update(q); nghi.set_target(q0)
            for b in range(34): buoc(i, False, 1., b > 10)
            L.append((gia(i), cf.q.copy()))
        U.append(L)
    F = [u[0] for u in U[0]]; lui = []
    for a in range(1, len(U)):
        g_ = MOC[a] - MOC[a - 1]; Y = np.array([u[1][IQ] for u in U[a - 1]]); G = []; B = []
        for c, q in U[a]:
            z = np.array(F) + (((Y - q[IQ]) / np.radians(float(os.environ.get('CD', 6)) * g_)) ** 2).sum(1); k = int(np.argmin(z)); G.append(z[k] + c); B.append(k)
        F = G; lui.append(B)
    k = int(np.argmin(F)); o = [k]
    for B in lui[::-1]: k = B[k]; o.append(k)
    o = o[::-1]; print('giá từng mốc:', ' '.join(f'{MOC[a]}:{U[a][k][0]:.1f}' for a, k in enumerate(o))); return np.array([U[a][k][1] for a, k in enumerate(o)])
import os; TT = float(os.environ.get('TT', .3)); t0 = time.time(); fz = sys.argv[4] + '.npy'; Z = np.load(fz) if os.environ.get('LAI') else chon(); np.save(fz, Z); print('chọn dáng', round(time.time() - t0), 'giây'); REF = np.stack([np.interp(range(N), MOC, Z[:, k]) for k in range(m.nq)], 1); REF = muot(REF, 1.5)
nghi.set_cost([0.] * 3 + [TT] * 7 + [0.] * 3 + [TT] * 7)
def chay(thu):
    r = [None] * N; cf.update(REF[thu[0]].copy()); nghi.set_target(REF[thu[0]])
    for _ in range(60): buoc(thu[0], False, 1.)
    r[thu[0]] = cf.q.copy()
    for a, b in zip(thu, thu[1:]):
        for c in range(1, CON + 1): nghi.set_target(REF[a] + (REF[b] - REF[a]) * c / CON); buoc(a + (b - a) * c / CON, True, 1 / 60 / CON)
        r[b] = cf.q.copy()
    return np.array(r)
hong.clear(); X1 = chay(list(range(N))); X2 = chay(list(range(N - 1, -1, -1)))   # đi xuôi rồi đi ngược, lấy giữa: hết trễ một phía. Tầm góc là khoảng nên trung bình vẫn trong tầm
print('xuôi ngược lệch nhất (độ):', {n: round(float(np.degrees(np.abs(X1 - X2)[:, qa[n]]).max())) for n in KH_}, '| khung không giải được:', hong[:10], len(hong), '|', round(time.time() - t0), 'giây')
X = muot((X1 + X2) / 2, float(os.environ.get('MU', 1.4))); d = cf.data; tho = []; CHIA = .5
nghi.set_cost([0.] * 3 + [30.] * 7 + [0.] * 3 + [.4] * 7)   # làm mượt xong tay trái rời chuôi một chút: giữ tay phải, đưa tay trái về lại chuôi, chỉ cộng phần sửa đã làm mượt
for lan in range(4):
    Y = X.copy()
    for i in range(N):
        if W2[i] < .01: continue
        cf.update(X[i].copy()); nghi.set_target(X[i])
        for _ in range(4): buoc(i, False, 1.)
        Y[i][IQ[7:]] = cf.q[IQ[7:]]
    X = X + muot(np.clip(Y - X, -.35, .35), 1.2)
for i in range(N):
    d.qpos[:] = X[i]; mujoco.mj_kinematics(m, d); o = {}
    for s, x in S.items():
        for b, C in (('Arm', x['CU']), ('ForeArm', x['CV']), ('Hand', x['CV'])):
            lui_ = Ro.from_euler('y', -CHIA * X[i][qa[s + 'sap']]).as_matrix() if b == 'ForeArm' else np.eye(3)   # sấp ngửa chia dọc cẳng tay: xương cẳng chịu một nửa, nửa kia ở cổ tay, da khuỷu không thắt
            o[s + b] = [float(a) for a in Ro.from_matrix(NG[i] @ d.body(s + b).xmat.reshape(3, 3) @ lui_ @ C @ R0[s + b]).as_quat()]
    tho.append(o)
json.dump(tho, open(sys.argv[4], 'w')); do(tho, 'mink')
