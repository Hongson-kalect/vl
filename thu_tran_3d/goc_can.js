/* Quyền cước cận thân, đặt khung bằng tay (3D): chỏ, gối, chưởng, nhảy đấm, đấm đất, lướt đấm. Bộ người thật (goc_quyen.js) không có mấy đòn này.
   Mỗi đòn = mốc thưa [giây, { kênh: giá trị }], kênh nào không ghi thì đi tiếp theo đường cong của nó. Mọi hướng tính theo hướng nhìn địch (+z), không theo thân.
   Kênh: x y z hông (đơn vị chiều dài chân) | hp np dp cúi hông, ngực, đầu (độ, + = cúi) | hy ny dw xoay (+ = sang trái) | hr nr dr nghiêng
   chân R / L: Rt [x, z] mũi bàn chân, Ra hướng mũi, Rp nhấc gót (- = nhấc mũi), Ry cao; Rw 0..1 = theo góc đùi Rd + gập gối Rg (0 trước, 90 xuống)
   tay R / L: Ru, Rv [ngang, cao] bắp, cẳng (ngang: 0 trước, + ra phía ngoài của tay đó; cao: + lên, quá 90 = lật ra sau); Rl hướng lòng bàn tay; Rn nắm 0..1; Rc 0..1 dựng cổ tay thành chưởng, Rb hướng ngón khi đó */
import * as THREE from 'three';
import { docCong as doc } from './goc_nga.js';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x)), SS = ['Left', 'Right'];
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ')), tia = (a, n) => { const m = Math.sqrt(Math.max(0, 1 - n * n)); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); }, huong = (ng, cao, sg) => V3(sg * Math.sin(ng * RAD) * Math.cos(cao * RAD), Math.sin(cao * RAD), Math.cos(ng * RAD) * Math.cos(cao * RAD));
// thế thủ tay không, trùng thuQuyen()
const THU = { x: 0, y: .925, z: 0, hp: -4.5, hy: 43.8, hr: -1, np: .7, ny: 42.7, nr: -4.3, dp: 17, dw: 3, dr: -2, Rt: [-.068, .482], Ra: 31, Rp: 0, Ry: 0, Rw: 0, Rd: 90, Rg: 20, Lt: [.224, -.189], La: 51, Lp: 0, Ly: 0, Lw: 0, Ld: 90, Lg: 20,
  Ru: [29, -52], Rv: [-25.5, 23.4], Rl: [.91, .033, -.412], Rn: 1, Rc: 0, Rb: [0, .97, .25], Lu: [46, -54.6], Lv: [-11, 33.3], Ll: [-.975, .035, -.218], Ln: 1, Lc: 0, Lb: [0, .97, .25] };
const thu = (z, o = {}) => ({ ...THU, z, Rt: [THU.Rt[0], THU.Rt[1] + z], Lt: [THU.Lt[0], THU.Lt[1] + z], ...o });
export const CAN = {
  q_cho_ngang: { ten: 'Chỏ ngang', vao: .14, cham: .235, ra: .40, k: [[0, THU],
    [.14, { y: .85, z: -.05, hy: 60, ny: 72, np: 4, Lu: [104, -4], Lv: [-34, 12], Ru: [22, -40], Rv: [-20, 40], Lp: 6, Rt: [-.068, .49], Ry: 0 }],
    [.18, { hy: 34, Lu: [86, 0], Lv: [-56, 8], Ry: .05 }], [.21, { Rt: [-.068, .62] }],
    [.235, { y: .85, z: .20, hy: -2, ny: -26, np: 9, nr: 4, La: 8, Lp: 36, Lu: [4, 4], Lv: [-136, 4], Ll: [0, -1, 0], Ru: [44, -52], Rv: [-10, 42], Ry: 0 }],
    [.31, { z: .22, hy: -18, ny: -62, Lu: [-48, -4], Lv: [-178, -4], La: -4, Lp: 42 }], [.42, { Lu: [20, -58], Lv: [-84, 14], ny: -14 }], [.72, thu(.14)]] },
  q_cho_len: { ten: 'Chỏ hất lên', vao: .15, cham: .235, ra: .38, k: [[0, THU],
    [.15, { y: .78, z: -.02, hy: 32, ny: 20, np: 20, dp: 10, Ru: [38, -92], Rv: [0, 40], Lu: [40, -44], Lv: [-12, 48], Rt: [-.068, .49], Ry: 0 }],
    [.18, { Ry: .04 }], [.21, { Rt: [-.068, .58], Ru: [30, -50], Rv: [-10, 100] }],
    [.235, { y: .92, z: .24, hy: 52, ny: 44, np: 4, dp: 8, Ru: [12, 4], Rv: [-20, 146], Rl: [1, 0, 0], Ry: 0, Lp: 38, La: 40 }],
    [.28, { y: .95, z: .26, ny: 46, np: 0, Ru: [12, 20], Rv: [-20, 152] }], [.38, { Ru: [24, -34], Rv: [-24, 74], ny: 44 }], [.70, thu(.10)]] },
  q_cho_xuong: { ten: 'Chỏ bổ xuống', vao: .18, cham: .30, ra: .42, k: [[0, THU],
    [.18, { y: 1.0, z: .06, hy: 52, ny: 58, np: -12, dp: 12, Lu: [34, 74], Lv: [-14, 196], Rt: [-.068, .52], Ry: .06, Rp: 6, Lp: 30, Ru: [20, -30], Rv: [-20, 30] }],
    [.25, { y: .93, z: .16, ny: 32, np: 2, Lu: [12, 42], Lv: [-2, 184], Ry: .085 }], [.268, { Rt: [-.068, .80] }],
    [.30, { y: .74, z: .37, hp: 10, hy: -8, ny: -48, np: 24, dp: 6, Lu: [-2, -6], Lv: [36, 172], Ry: 0, Rp: 0, Lp: 50, La: 20, Ru: [84, -60], Rv: [10, 0] }],
    [.345, { y: .62, z: .41, np: 36, ny: -56, dp: 14, Lu: [-4, -38], Lv: [46, 148] }], [.39, { Lu: [12, -52], Lv: [8, 88] }], [.45, { y: .74, z: .36, np: 20, ny: 0, Lu: [30, -60], Lv: [-6, 62], Ru: [44, -56], Rv: [-16, 18] }], [.74, thu(.29)]] },
  q_goi: { ten: 'Thúc gối', vao: .15, cham: .26, ra: .44, k: [[0, THU],
    [.15, { y: .86, z: .04, hy: 42, ny: 34, np: 12, Ru: [24, -14], Rv: [-16, 30], Lu: [24, -14], Lv: [-16, 30], Rn: .6, Ln: .6, Rl: [0, -.6, -.8], Ll: [0, -.6, -.8], Lp: 40, Lw: 0 }],
    [.26, { y: .98, z: .27, hp: -32, hy: 6, ny: 12, np: -8, dp: 16, Lw: 1, Ld: -18, Lg: 122, Rp: 22, Ru: [44, -88], Rv: [-14, 2], Lu: [44, -88], Lv: [-14, 2], Rn: 1, Ln: 1 }],
    [.33, { y: .98, z: .29, np: -10, Lw: 1, Ld: -20, Lg: 124 }], [.54, { y: .90, z: .10, Lw: 0, Lp: 20 }], [.76, THU]] },
  q_goi_bay: { ten: 'Gối bay', vao: .20, cham: .42, ra: .74, k: [[0, THU],
    [.20, { y: .66, z: .06, hp: 14, np: 36, dp: 10, hy: 34, ny: 32, Ru: [150, -48], Rv: [120, -46], Lu: [150, -48], Lv: [120, -46], Lp: 40 }],
    [.31, { y: .98, z: .40, hp: -8, np: 8, Rp: 45, Ry: 0, Rt: [-.068, .482], Rw: 0, Lw: .8, Ld: 30, Lg: 90, Ru: [18, 6], Rv: [-12, 44], Lu: [18, 6], Lv: [-12, 44] }],
    [.42, { y: 1.26, z: .78, hp: -34, hy: 6, ny: 12, np: -4, dp: 16, Lw: 1, Ld: -24, Lg: 124, Rw: 1, Rd: 104, Rg: 50, Ru: [46, -90], Rv: [-14, -4], Lu: [46, -90], Lv: [-14, -4] }],
    [.50, { y: 1.18, z: .98, hp: -20, Lw: 1, Ld: -4, Lg: 104, Rw: 1, Rd: 78, Rg: 26 }],
    [.58, { Rw: 0, Rt: [-.068, 1.60], Rp: 0, Ry: .10, Ru: [36, -60], Rv: [-22, 20], Lu: [46, -60], Lv: [-14, 26] }],
    [.64, { y: .84, z: 1.10, hp: 6, np: 20, Ry: 0, Lw: .4, Lt: [.224, .92], Ly: .06, Lp: 30 }],
    [.70, { y: .75, z: 1.12, np: 24, Lw: 0, Ly: 0 }], [.94, thu(1.12)]] },
  q_chuong: { ten: 'Đơn chưởng', vao: .19, cham: .275, ra: .46, k: [[0, THU],
    [.19, { y: .80, z: -.06, hy: 58, ny: 72, np: 4, Lu: [140, -44], Lv: [4, 6], Ll: [0, 1, .1], Ln: .1, Rt: [-.068, .49], Ry: 0, Lc: .2 }],
    [.215, { Ry: .05, Lu: [124, -52] }], [.236, { Lu: [80, -78], Lv: [0, 10] }], [.255, { Rt: [-.068, .66], Lu: [14, -42] }],
    [.275, { y: .80, z: .20, hy: 4, ny: -22, np: 10, Lu: [2, -2], Lv: [-2, 4], Lc: 1, Ll: [0, 0, 1], Ln: 0, Ry: 0, La: 26, Lp: 26, Ru: [50, -70], Rv: [-20, 10] }],
    [.39, { y: .79, z: .22, ny: -28 }], [.82, thu(.18)]] },
  q_song_chuong: { ten: 'Song chưởng', vao: .22, cham: .315, ra: .50, k: [[0, THU],
    [.12, { Lu: [80, -84], Ru: [80, -84], Lv: [-4, 22], Rv: [-4, 22] }],
    [.22, { y: .72, z: -.07, hy: 20, ny: 12, np: 10, Lu: [166, -54], Lv: [2, 14], Ru: [166, -54], Rv: [2, 14], Ll: [0, 0, 1], Rl: [0, 0, 1], Ln: .1, Rn: .1, Lc: .9, Rc: .9, Rt: [-.068, .49], Ry: 0 }],
    [.25, { Ry: .05 }], [.268, { Lu: [84, -80], Ru: [84, -80], Lv: [-2, 10], Rv: [-2, 10] }], [.29, { Rt: [-.068, .72], Lu: [14, -44], Ru: [14, -44] }],
    [.315, { y: .82, z: .25, hy: 10, ny: 4, np: 12, Lu: [6, -4], Lv: [-6, 4], Ru: [6, -4], Rv: [-6, 4], Lc: 1, Rc: 1, Ln: 0, Rn: 0, Ry: 0, La: 30, Lp: 28 }],
    [.44, { y: .80, z: .27, np: 15 }], [.90, thu(.24)]] },
  q_nhay_dam: { ten: 'Nhảy đấm bổ', vao: .20, cham: .53, ra: .68, k: [[0, THU],
    [.20, { y: .66, z: .05, hp: 14, np: 36, dp: 8, Lu: [120, -60], Lv: [40, -40], Ru: [40, -80], Rv: [0, 0], Lp: 40, Ry: 0, Rt: [-.068, .482] }],
    [.31, { y: 1.0, z: .28, np: 4, Rp: 45, Lp: 60, Ru: [14, -34], Rv: [-14, 30], Lu: [116, -24], Lv: [6, 70], Rw: 0 }],
    [.42, { y: 1.26, z: .54, hp: -6, hy: 60, ny: 80, np: -14, dp: 24, Lu: [98, 18], Lv: [34, 143], Ru: [12, -28], Rv: [-14, 24], Rw: 1, Rd: 46, Rg: 70, Lw: 1, Ld: 100, Lg: 80 }],
    [.48, { y: 1.08, ny: 46, Lu: [44, 34], Lv: [2, 118], Rw: 0, Rt: [-.068, 1.32], Rp: 0, Ry: .13 }],
    [.53, { y: .80, z: .80, hp: 14, hy: 2, ny: -28, np: 36, dp: 28, Lu: [8, -20], Lv: [-6, -10], Ll: [0, -1, 0], Ru: [56, -66], Rv: [-24, 30], Ry: 0, Lw: 0, Lt: [.224, .62], Lp: 34, La: 30 }],
    [.575, { y: .66, z: .83, np: 48, ny: -36, Lu: [2, -46], Lv: [-12, -34] }], [.67, { y: .76, np: 24, ny: -2, Lu: [32, -58], Lv: [-14, 12] }], [.94, thu(.80)]] },
  q_dam_dat: { ten: 'Đấm đất', vao: .20, cham: .34, ra: .50, k: [[0, THU],
    [.20, { y: .97, z: .04, hy: 60, ny: 68, np: -12, dp: 16, Lu: [62, 40], Lv: [-10, 150], Rt: [-.068, .54], Ry: .04, Lp: 24 }],
    [.27, { y: .80, Lu: [36, 36], Lv: [-6, 112], np: 16, Rt: [-.10, .68] }], [.30, { Ry: 0 }],
    [.34, { y: .37, z: .22, hp: 40, hy: 20, ny: -6, np: 72, nr: -14, dp: 42, Lu: [10, -80], Lv: [-6, -68], Ll: [-.6, 0, -.8], Ru: [100, -30], Rv: [40, 10], Lp: 68, La: 20 }],
    [.375, { y: .30, np: 84, dp: 56, Lu: [30, -66], Lv: [-10, -62] }], [.44, { y: .39, np: 68, dp: 34, Lu: [14, -76], Lv: [-6, -62] }], [.60, { y: .68, np: 32, Lu: [32, -62], Lv: [-8, -6], Ru: [44, -54], Rv: [-16, 20], nr: -6 }], [.84, thu(.16)]] },
  q_luot_dam: { ten: 'Lướt đấm', vao: .16, cham: .36, ra: .56, k: [[0, THU],
    [.16, { y: .72, z: .10, hp: 10, np: 28, ny: 58, hy: 50, Lu: [130, -46], Lv: [0, 0], Lp: 34, Rt: [-.068, .482], Ry: 0 }],
    [.21, { Ry: .09 }], [.28, { y: .80, z: .54, np: 22, ny: 60, Lu: [122, -44], Lv: [0, 0], Rp: -10, Lp: 62 }], [.315, { Lu: [84, -76], Lv: [0, 6] }], [.335, { Rt: [-.068, 1.32], Lu: [14, -40] }],
    [.36, { y: .73, z: .82, hy: 0, ny: -28, np: 16, Lu: [0, 0], Lv: [-2, 2], Ll: [0, -1, 0], Ry: 0, Rp: 0, Lt: [.20, .10], Lp: 66, La: 20, Ru: [50, -60], Rv: [-15, 25] }],
    [.44, { y: .72, z: .85, ny: -34 }], [.60, { z: .84, Lt: [.21, .40], Ly: .08, Lp: 40 }], [.90, thu(.84)]] },
};
const TRE = { nguc: 0, dau: .01, bap: -.008, cang: -.020 }, TACH = new Set(['Rt', 'Lt', 'Ru', 'Rv', 'Rl', 'Rb', 'Lu', 'Lv', 'Ll', 'Lb']), DC = {};
for (const id in CAN) { const C = DC[id] = {}, D = CAN[id]; for (const [t, o] of D.k) for (const q in o) if (TACH.has(q)) o[q].forEach((v, i) => (C[q + i] ||= []).push([t, v])); else (C[q] ||= []).push([t, o[q]]); D.T = D.k.at(-1)[0]; }
// Tay gần thẳng thì hướng khuỷu không xác định, lòng bàn tay song song cẳng tay cũng vậy: tính thẳng từng khung sẽ LẬT 180 độ trong một khung.
// Nướng sẵn hai hướng đó theo khung mang dọc đường tay (không tự xoắn), rồi làm mượt có trọng số: chỗ nào rõ hướng thì theo, chỗ mơ hồ thì nối êm.
const BUOC = 1 / 240, SIG = .022, NUONG = {}, ngang_ = (x, e) => x.clone().addScaledVector(e, -x.dot(e));
function muot(truc, tho) {
  const n = truc.length, moc = [], g = [], w = []; let m = ngang_(tho[0], truc[0]); if (m.length() < .01) m = ngang_(V3(.3, 1, .2), truc[0]); moc[0] = m.normalize();
  for (let i = 1; i < n; i++) moc[i] = ngang_(moc[i - 1].clone().applyQuaternion(Q().setFromUnitVectors(truc[i - 1], truc[i])), truc[i]).normalize();
  let cu = 0; for (let i = 0; i < n; i++) { const p = ngang_(tho[i], truc[i]), d = p.length(); w[i] = em((d - .08) / .3) + 1e-5; let a = d > 1e-4 ? Math.atan2(V3().crossVectors(moc[i], p).dot(truc[i]), moc[i].dot(p)) : cu; a += Math.round((cu - a) / (2 * Math.PI)) * 2 * Math.PI; g[i] = a; if (w[i] > .02) cu = a; }
  const R = Math.ceil(SIG * 3 / BUOC), ra = []; for (let i = 0; i < n; i++) { let s = 0, t = 0; for (let j = Math.max(0, i - R); j <= Math.min(n - 1, i + R); j++) { const k = w[j] * Math.exp(-.5 * ((i - j) * BUOC / SIG) ** 2); s += k; t += k * g[j]; } ra[i] = moc[i].clone().applyQuaternion(Q().setFromAxisAngle(truc[i], t / s)); }
  return ra;
}
const layTay = (C, c, sg, t) => { const g = (q, d) => doc(C[q], t + d); return { u: huong(g(c + 'u0', TRE.bap), g(c + 'u1', TRE.bap), sg), v: huong(g(c + 'v0', TRE.cang), g(c + 'v1', TRE.cang), sg), l: V3(g(c + 'l0', 0), g(c + 'l1', 0), g(c + 'l2', 0)).normalize(), b: V3(g(c + 'b0', 0), g(c + 'b1', 0), g(c + 'b2', 0)).normalize(), ch: em(doc(C[c + 'c'], t)) }; };
function nuong(id) { if (NUONG[id]) return NUONG[id]; const C = DC[id], n = Math.ceil(CAN[id].T / BUOC) + 2, r = NUONG[id] = {}; for (const s of SS) { const c = s[0], K = Array.from({ length: n }, (_, i) => layTay(C, c, c === 'L' ? 1 : -1, i * BUOC)), e = K.map(k => k.u.clone().add(k.v).normalize()); r[s] = { cuc: muot(e, K.map(k => k.u)), l: muot(K.map(k => k.v.clone().lerp(k.b, k.ch).normalize()), K.map(k => k.l)) }; } return r; }
const docNuong = (a, t) => { const x = kep(t / BUOC, 0, a.length - 1.001), i = Math.floor(x); return a[i].clone().lerp(a[i + 1], x - i).normalize(); };
export function khungCan(id, B, t) {
  const C = DC[id], g = (q, d = 0) => doc(C[q], t + d), v3 = (q, d) => V3(g(q + 0, d), g(q + 1, d), g(q + 2, d)), r = { chan: {}, tay: {}, na: {}, vay: 1, bat: 0, dat: 1, nam: 0, tk: 1 };
  r.hong = V3(g('x') * B, g('y'), g('z') * B); r.qh = eul(g('hp'), g('hy'), g('hr')); r.qn = eul(g('np', TRE.nguc), g('ny', TRE.nguc), g('nr', TRE.nguc)); r.qd = eul(g('dp', TRE.dau), g('dw', TRE.dau), g('dr', TRE.dau));
  for (const s of SS) { const c = s[0], sg = c === 'L' ? 1 : -1, w = em(g(c + 'w')), pit = g(c + 'p'), a = g(c + 'a'), m = .16 * Math.cos(pit * RAD); let F = eul(pit, a, 0); const p = V3(g(c + 't0') - m * Math.sin(a * RAD), Math.max(0, g(c + 'y') + .15 * Math.sin(pit * RAD)), g(c + 't1') - m * Math.cos(a * RAD)); p.x *= B; p.z *= B;
    const goi = V3(0, 0, 1).applyQuaternion(eul(g('hp'), a * .85, 0)); if (w > 0) { const d = g(c + 'd'), k = d + g(c + 'g'); p.lerp(V3(sg * .11, 0, 0).add(r.hong).addScaledVector(tia(d, sg * .05), .5).addScaledVector(tia(k, sg * .02), .5), w); goi.lerp(tia((d + k) / 2 - 90, sg * .05), w); F = F.clone().slerp(eul(k - 90 + 28, 0, 0), w); }
    r.chan[s] = { p, goi, yaw: a * RAD, chuc: pit * RAD, F, Ft: F.clone().multiply(eul(-kep(pit, 0, 55) * (1 - w), 0, 0)), theo: w };
    const u = huong(g(c + 'u0', TRE.bap), g(c + 'u1', TRE.bap), sg), v = huong(g(c + 'v0', TRE.cang), g(c + 'v1', TRE.cang), sg), N = nuong(id)[s], l = docNuong(N.l, t), T = r.tay[s] = { u, v, l, cuc: docNuong(N.cuc, t) }, ch = em(g(c + 'c')); r.na[s] = g(c + 'n');
    if (ch > 0) { const d = v.clone().lerp(v3(c + 'b').normalize(), ch).normalize(); T.bd = d; T.bcai = V3().crossVectors(d, l).multiplyScalar(-sg); } }
  return r;
}
