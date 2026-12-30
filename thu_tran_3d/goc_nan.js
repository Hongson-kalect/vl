/* Bộ giải của bàn nắn dáng: kéo một điểm, các khớp phía trên theo dần (khớp nào mềm theo trước, duỗi hết mới kéo tới khớp cứng hơn), điểm ghim đứng yên, không khớp nào vượt tầm.
   Làm thẳng trên kênh của goc_nga.js nên dáng nắn ra là dáng trong trận. */
import * as THREE from 'three';
import { lapKenh, khungKenh, docCong, DUNG } from './goc_nga.js'; import { doKhop } from './goc_day.js';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x));
export const DIEM = { dau: ['Đầu', 'Head'], co: ['Cổ', 'Neck'], hong: ['Hông', 'Hips'], vaiR: ['Vai phải', 'RightArm'], vaiL: ['Vai trái', 'LeftArm'], khuyuR: ['Khuỷu phải', 'RightForeArm'], khuyuL: ['Khuỷu trái', 'LeftForeArm'], tayR: ['Tay phải', 'RightHand'], tayL: ['Tay trái', 'LeftHand'], goiR: ['Gối phải', 'RightLeg'], goiL: ['Gối trái', 'LeftLeg'], chanR: ['Bàn chân phải', 'RightFoot'], chanL: ['Bàn chân trái', 'LeftFoot'], mui: ['Mũi kiếm', null] };
export const XOAN = { hong: 'eo', co: 'eo', dau: 'co', vaiR: 'vaiR', vaiL: 'vaiL', khuyuR: 'vaiR', khuyuL: 'vaiL', tayR: 'cangR', tayL: 'cangL', mui: 'cangR', goiR: 'hangR', goiL: 'hangL', chanR: 'cochanR', chanL: 'cochanL' };   // khớp mà thanh xoắn của điểm đang chọn chỉnh
const BX = { eo: ['ny'], co: ['dw'], vaiR: ['R1a', 'R1b', 'R2a', 'R2b'], vaiL: ['L1a', 'L1b', 'L2a', 'L2b'], cangR: ['xr'], cangL: ['xl'], hangR: ['ra'], hangL: ['la'], cochanR: ['ra'], cochanL: ['la'] };
const TIA = { R1: ['u', 'ux'], R2: ['v', 'vx'], L1: ['b', 'bx'], L2: ['f', 'fx'] };
const tia = (a, n) => { n = kep(n, -.999, .999); const m = Math.sqrt(1 - n * n); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); };
const gan = (a, goc) => goc + ((((a - goc + 180) % 360) + 360) % 360 - 180), veKenh = (o, k, d) => { const [a, n] = TIA[k]; o[a] = gan(Math.atan2(-d.y, d.z) / RAD, o[a]); o[n] = kep(d.x, -.999, .999); };
const qNguc = o => Q().setFromEuler(new THREE.Euler(o.np * RAD, o.ny * RAD, o.nr * RAD, 'YXZ'));
// độ cứng: càng lớn càng khó kéo. Góc tính theo radian, chỗ đứng theo chiều dài chân
const CUNG = { tay: .004, than: .05, hongQ: .09, hongV: .5, dau: .02, chan: 1.2, banChan: .25, kiem: .02 };
export function lamNan(n, B = 1) {
  const s = n.daiChan ?? 1, P = id => id === 'mui' ? mui() : V3().setFromMatrixPosition(n.B[DIEM[id][1]].matrixWorld); let muiL = null;
  function mui() { if (!muiL) { let xa = 0; const h = P('tayR'); n.kiem.traverse(m => { if (!m.isMesh || !m.geometry) return; const g = m.geometry.attributes.position; for (let i = 0; i < g.count; i++) { const p = V3().fromBufferAttribute(g, i).applyMatrix4(m.matrixWorld), d = p.distanceTo(h); if (d > xa) { xa = d; muiL = n.kiem.worldToLocal(p); } } }); } return muiL.clone().applyMatrix4(n.kiem.matrixWorld); }
  const dat = (o, nhe) => { const r = khungKenh(lapKenh([[0, o]]), 0, B); r.guong = false; n.nhe = nhe; n.giai(r); n.nhe = false; n.g.updateMatrixWorld(true); n.kiem?.updateMatrixWorld(true); };
  // biến: [tên, độ cứng, kiểu]
  const BIEN = { x: 'hongV', y: 'hongV', z: 'hongV', hp: 'hongQ', hy: 'hongQ', hr: 'hongQ', np: 'than', ny: 'than', nr: 'than', dp: 'dau', dw: 'dau', dr: 'dau', goc: 'kiem', ph: 'kiem', rx: 'chan', ry: 'chan', rz: 'chan', rp: 'banChan', ra: 'banChan', lx: 'chan', ly: 'chan', lz: 'chan', lp: 'banChan', la: 'banChan' }, VT = new Set(['x', 'y', 'z', 'rx', 'ry', 'rz', 'lx', 'ly', 'lz', 'ph', 'nu', 'nt']);
  function chon(keo, ghim) { const T = ['np', 'ny', 'nr'], H = ['x', 'y', 'z', 'hp', 'hy', 'hr'], ds = new Set([...T, ...H]); if (/^(tay|khuyu)|mui/.test(keo)) ds.add(keo === 'mui' ? 'aR' : 'a' + keo.at(-1)); if (keo === 'mui') { ds.add('goc'); ds.add('ph'); } if (keo === 'dau') ['dp', 'dr'].forEach(k => ds.add(k));
    for (const g of ghim) if (/^(tay|khuyu)/.test(g)) ds.add('a' + g.at(-1)); if (ghim.has('mui')) { ds.add('aR'); ds.add('goc'); ds.add('ph'); }
    for (const [c, S] of [['r', 'R'], ['l', 'L']]) { const cam = ghim.has('chan' + S) && keo !== 'chan' + S; if (!cam) ['x', 'y', 'z'].forEach(k => ds.add(c + k)); if (keo === 'goi' + S || keo === 'chan' + S || keo === 'go') ds.add(c + 'a'); }
    if (keo === 'go') ['aR', 'aL', 'dw', 'xr', 'xl'].forEach(k => ds.add(k));
    return [...ds].flatMap(k => k === 'aR' ? ['R1a', 'R1b', 'R2a', 'R2b'] : k === 'aL' ? ['L1a', 'L1b', 'L2a', 'L2b'] : [k]); }
  function lap(o0, bien, x) { const o = { ...o0 }, t = {}; bien.forEach((b, i) => { if (/^[RL][12]/.test(b)) (t[b.slice(0, 2)] ||= [0, 0])[b[2] === 'a' ? 0 : 1] = x[i]; else o[b] += VT.has(b) ? x[i] : x[i] / RAD; });
    const xoay = qNguc(o).multiply(qNguc(o0).invert()); if (!bien.includes('dw')) o.dw += o.ny - o0.ny; if (!bien.includes('dp')) o.dp += (o.np - o0.np) * .5; o.goc = kep(o.goc, 2, 115); o.ph = kep(o.ph, -1, 1); for (const k of ['ry', 'ly']) o[k] = Math.max(0, o[k]);
    for (const k in TIA) { const d = tia(o0[TIA[k][0]], o0[TIA[k][1]]), e = t[k]; if (e && (e[0] || e[1])) { const a = Math.abs(d.y) < .8 ? V3(0, 1, 0).cross(d).normalize() : V3(1, 0, 0).cross(d).normalize(), b = V3().crossVectors(d, a), w = a.multiplyScalar(e[0]).addScaledVector(b, e[1]), l = w.length(); d.applyQuaternion(Q().setFromAxisAngle(w.divideScalar(l), l)); } veKenh(o, k, d.applyQuaternion(xoay)); } return o; }
  // o0: dáng lúc bắt đầu kéo; keo: điểm; dich: chỗ muốn tới (mét); sau: hướng nhìn (chiều sâu chỉ giữ nhẹ); ghim: Set; xoan: { khớp: độ } của thanh xoắn
  function giai(o0, { keo = null, dich = null, sau = null, ghim = new Set(), xoan = null, cung = 1, vong = 4, x0 = null } = {}) {
    dat(o0, true); const K0 = doKhop(n), G0 = Object.fromEntries([...ghim].filter(g => g !== keo).map(g => [g, P(g)])), C0 = Object.fromEntries(['chanR', 'chanL', 'tayR', 'tayL'].map(g => [g, P(g)])), tam = {}; for (const k in K0) tam[k] = keo === 'go' ? [K0[k].lo, K0[k].hi] : [Math.min(K0[k].lo, K0[k].x), Math.max(K0[k].hi, K0[k].x)];
    let bien = chon(keo || '', ghim); if (xoan) for (const k in xoan) { for (const b of BX[k]) if (!bien.includes(b)) bien.push(b); if (/^vai/.test(k)) G0['khuyu' + k.at(-1)] = P('khuyu' + k.at(-1)); }
    const m = bien.length, k_ = bien.map(b => { const c = /^[RL][12]/.test(b) ? CUNG.tay : CUNG[BIEN[b]] ?? .02; return keo?.startsWith('chan') && b[0] === (keo.at(-1) === 'R' ? 'r' : 'l') ? .1 : Math.sqrt(c * (c > .01 ? cung : 1)); });
    const dien = x => { const o = lap(o0, bien, x); dat(o, true); const r = []; for (let i = 0; i < m; i++) r.push(k_[i] * x[i]);
      if (keo && dich) { const e = P(keo).sub(dich).divideScalar(s); if (sau) { const d = e.dot(sau); e.addScaledVector(sau, -.75 * d); } r.push(e.x, e.y, e.z); }
      for (const g in G0) { const e = P(g).sub(G0[g]).divideScalar(s).multiplyScalar(4); r.push(e.x, e.y, e.z); }
      if (keo === 'go') for (const g in C0) { const e = P(g).sub(C0[g]).divideScalar(s).multiplyScalar(.6); r.push(e.x, e.y, e.z); }
      const K = doKhop(n); if (xoan) for (const k in xoan) r.push((((K[k].x - xoan[k] + 540) % 360 + 360) % 360 - 180) * RAD * 2);
      for (const k in K) { const [a, b] = tam[k], v = K[k].x < a ? K[k].x - a : K[k].x > b ? K[k].x - b : 0; r.push(kep(v, -60, 60) * RAD * 3); }
      return { o, r, e: r.reduce((t, v) => t + v * v, 0) }; };
    let x = x0?.length === m ? [...x0] : bien.map(() => 0), nay = dien(x);
    for (let v = 0; v < vong; v++) { const J = [], h = .004; for (let i = 0; i < m; i++) { const y = [...x]; y[i] += h; let c = dien(y).r.map((a, j) => (a - nay.r[j]) / h); if (/^x[rl]$/.test(bien[i]) && c.every((v, j) => j === i || Math.abs(v) < 1e-6)) { y[i] -= 2 * h; c = dien(y).r.map((a, j) => (nay.r[j] - a) / h); } J.push(c); }   /* xr xl đang kịch tầm một phía: dò phía kia */
      const A = J.map((a, i) => J.map((b, j) => a.reduce((t, q, k) => t + q * b[k], 0) + (i === j ? 1e-5 : 0))), g = J.map(a => -a.reduce((t, q, k) => t + q * nay.r[k], 0)), d = giaiHe(A, g), dai = Math.max(...d.map(Math.abs)); let f = dai > .6 ? .6 / dai : 1, moi = null; for (let l = 0; l < 4; l++) { const c = dien(x.map((a, i) => a + d[i] * f)); if (c.e < nay.e) { moi = c; x = x.map((a, i) => a + d[i] * f); break; } f *= .4; } if (!moi) break; const bot = nay.e - moi.e; nay = moi; if (bot < 1e-6) break; }
    const o = lap(o0, bien, x); dat(o); return { o, x, K: doKhop(n) }; }
  return { dat, giai, P, s, mui };
}
function giaiHe(A, b) { const n = b.length, M = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; for (let j = i + 1; j < n; j++) { const f = M[j][i] / M[i][i]; if (f) for (let k = i; k <= n; k++) M[j][k] -= f * M[i][k]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) x[i] = (M[i][n] - M[i].slice(i + 1, n).reduce((t, v, k) => t + v * x[i + 1 + k], 0)) / M[i][i]; return x; }
/* Các chỗ đã sửa của một đòn. C: đường cong kênh gốc; sua: [{ i: khung 1/60 giây, r: bán kính ảnh hưởng (khung), k: { kênh: chênh }, h: { R1..L2: quaternion } }] */
export const CO_DINH = Object.keys(TIA).flatMap(k => TIA[k]);
export const gocKhung = (C, i) => { const o = {}; for (const k in DUNG) o[k] = docCong(C[k] || [[0, DUNG[k]]], i / 60); return o; };
export function lapSua(o, moi, i, r) { const k = {}, h = {}; for (const c in moi) if (!CO_DINH.includes(c) && Math.abs(moi[c] - o[c]) > 1e-4) k[c] = +(moi[c] - o[c]).toFixed(4); for (const t in TIA) { const q = Q().setFromUnitVectors(tia(o[TIA[t][0]], o[TIA[t][1]]), tia(moi[TIA[t][0]], moi[TIA[t][1]])); if (q.w < .999999) h[t] = q.toArray().map(v => +v.toFixed(5)); } return { i, r, k, h }; }
const em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x));
export function khungSua(C, sua, i) { const o = gocKhung(C, i); if (!sua?.length) return o; const S = [...sua].sort((a, b) => a.i - b.i), w = S.map(() => 0); let j = S.findIndex(e => e.i >= i); const a = j < 0 ? S.length - 1 : j - 1, b = j < 0 ? -1 : j;
  if (a >= 0 && b >= 0 && S[b].i - S[a].i <= S[a].r + S[b].r) { const u = em((i - S[a].i) / (S[b].i - S[a].i)); w[a] = 1 - u; w[b] = u; } else { if (a >= 0) w[a] = 1 - em((i - S[a].i) / S[a].r); if (b >= 0) w[b] = 1 - em((S[b].i - i) / S[b].r); }
  const q = {}; S.forEach((e, n) => { if (w[n] <= 0) return; for (const c in e.k) o[c] += e.k[c] * w[n]; for (const t in e.h) { const x = Q().slerp(Q().fromArray(e.h[t]), w[n]); q[t] = q[t] ? q[t].multiply(x) : x; } }); for (const t in q) veKenh(o, t, tia(o[TIA[t][0]], o[TIA[t][1]]).applyQuaternion(q[t])); return o; }
