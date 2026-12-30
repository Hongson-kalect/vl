/* Đi, chạy, lùi, bước ngang khi cầm kiếm (3D). Chân, hông, thân lấy từ người thật (dong_that/di_kiem.json, làm bằng tools/thu/goc3d/di_doc.py); tay cầm kiếm đặt ở đây.
   DI[id]: ten; tay: kiểu cầm (duoi = kiếm chúc trước, keo = kéo kiếm sau lưng, thu = giữ thế thủ); neo: bàn chân đứng yên lúc bắt đầu; dua: bàn chân nhấc về thế thủ lúc dừng; vao / ra: giây trộn từ thế thủ / về thế thủ; lap [từ, tới] giây, buoc [x, z]: đoạn lặp khi giữ */
import * as THREE from 'three';
import { DUNG } from './goc_nga.js';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x)), SS = ['Left', 'Right'];
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ')), tia = (a, n) => { const m = Math.sqrt(Math.max(0, 1 - n * n)); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); };
const { fps, dt: KHO } = await (await fetch('dong_that/di_kiem.json')).json();
// tay phải: u bắp, v cẳng (góc 2D: 0 trước, 90 xuống, 180 sau), ux vx phần ngang, goc kiếm so với cẳng; vung: đung đưa theo chân trái
const TAY = { duoi: { u: 108, v: 74, ux: -.38, vx: .02, goc: 72, vu: 9, vv: 13 }, keo: { u: 112, v: 48, ux: -.40, vx: -.24, goc: 58, vu: 17, vv: 12 }, hung: { u: 84, v: -74, ux: -.30, vx: -.02, goc: 94, vu: 4, vv: 4 }, thu: { u: DUNG.u, v: DUNG.v, ux: DUNG.ux, vx: DUNG.vx, goc: DUNG.goc, vu: 4, vv: 5 } };
const KEY = {
  di_kiem: { ten: 'Đi', doan: 'di', tay: 'duoi', neo: 'Right', dua: 'Left', vao: .30, ra: .34, trai: 1 },
  chay_kiem: { ten: 'Chạy', doan: 'chay', tay: 'keo', neo: 'Left', dua: 'Left', vao: .16, ra: .40, trai: 1 },
  tien_kiem: { ten: 'Tiến thủ thế', doan: 'tien', tay: 'thu', neo: 'Left', dua: 'Left', vao: .18, ra: .30, trai: 0, giu: 1 },
  lui_kiem: { ten: 'Lùi thủ thế', doan: 'lui', tay: 'thu', neo: 'Right', dua: 'Left', vao: .18, ra: .30, trai: 0, giu: 1 },
  lui_nhanh: { ten: 'Đi lùi', doan: 'lui_nhanh', tay: 'thu', neo: 'Left', dua: 'Right', vao: .22, ra: .32, trai: .8 },
  chay_lui: { ten: 'Chạy lùi', doan: 'lui_nhanh', tay: 'thu', neo: 'Left', dua: 'Right', vao: .22, ra: .36, trai: .8, mau: 1.7, cui: 9, ha: .06 },
  sang_trai: { ten: 'Bước sang trái', doan: 'trai', tay: 'thu', neo: 'Right', dua: 'Left', vao: .14, ra: .28, trai: .25 },
  di_hung: { ten: 'Đi hùng hổ', doan: 'di', tay: 'hung', neo: 'Right', dua: 'Left', vao: .30, ra: .34, trai: 1, mau: .84, cui: -9, ha: 0, lac: 17, rong: .04 },
  sang_phai: { ten: 'Bước sang phải', doan: 'phai', tay: 'thu', neo: 'Left', dua: 'Left', vao: .14, ra: .28, trai: .25 },
};
// Dữ liệu gốc tính cổ chân từ mũi chân + hướng + độ dốc bàn chân; lúc co chân về sau bàn chân dốc quá 90 độ thì phép tính bị gập ngược (hướng quay loạn, cổ chân nhảy cóc, chân khựng).
// Sửa: lấy lại mũi chân, mở độ dốc bị gập, chỉ tin hướng lúc bàn chân phẳng, làm mượt đoạn đưa chân (đoạn chạm đất giữ nguyên chỗ), rồi tính lại cổ chân
const MUI = .16, DUNG_CHAN = 58 * RAD, chuan = a => Math.atan2(Math.sin(a), Math.cos(a));
const muot = (o, r) => o.map((_, i) => { let t = 0, w = 0; for (let d = -2 * r; d <= 2 * r; d++) { const j = kep(i + d, 0, o.length - 1), e = Math.exp(-.5 * (d / r) ** 2 * 2); t += o[j] * e; w += e; } return t / w; });
// đoạn đưa chân: đường cong trơn bậc hai qua các mốc cách nhau ~5 khung, hai đầu đứng yên (chân rời đất và chạm đất không giật)
function duaChan(M, T, cham, n) { let i = 0; while (i < n) { if (cham[i]) { let j = i; while (j + 1 < n && cham[j + 1]) j++; for (let a = 0; a < 3; a++) { const o = T[a].slice(i, j + 1).sort((x, y) => x - y)[(j - i) >> 1]; for (let k = i; k <= j; k++) M[a][k] = o; } i = j + 1; continue; }
    let j = i; while (j + 1 < n && !cham[j + 1]) j++; const p = i - 1, q = j + 1; i = j + 1; if (p < 0 || q >= n || q - p < 6) continue; const so = Math.max(2, Math.round((q - p) / 5)), X = Array.from({ length: so + 1 }, (_, k) => Math.round(p + (q - p) * k / so));
    for (let a = 0; a < 3; a++) { const Y = X.map((x, k) => k === 0 ? M[a][p] : k === so ? (cham[q] ? T[a][q] : M[a][q]) : M[a][x]), D = Array(so + 1).fill(0); for (let v = 0; v < 60; v++) for (let k = 1; k < so; k++) { const h0 = X[k] - X[k - 1], h1 = X[k + 1] - X[k]; D[k] = (3 * ((Y[k] - Y[k - 1]) / h0 ** 2 + (Y[k + 1] - Y[k]) / h1 ** 2) - D[k - 1] / h0 - D[k + 1] / h1) / (2 / h0 + 2 / h1); }
      for (let k = 0; k < so; k++) for (let x = X[k] + (k ? 0 : 1); x < X[k + 1]; x++) { const h = X[k + 1] - X[k], u = (x - X[k]) / h; M[a][x] = (2 * u ** 3 - 3 * u * u + 1) * Y[k] + (u ** 3 - 2 * u * u + u) * h * D[k] + (3 * u * u - 2 * u ** 3) * Y[k + 1] + (u ** 3 - u * u) * h * D[k + 1]; } } } }
for (const k in KHO) for (const s of SS) { const C = KHO[k][s]; if (C.sach) continue; C.sach = 1; const n = C.y.length, R = [...Array(n).keys()], y0 = C.y.map(chuan), c0 = [...C.c];
  const T = [0, 1, 2].map(a => R.map(i => C.p[i * 3 + a] + MUI * (a === 1 ? -Math.sin(c0[i]) : Math.cos(c0[i]) * (a ? Math.cos(y0[i]) : Math.sin(y0[i])))));
  const tin = R.filter(i => Math.abs(c0[i]) < .30 && C.p[i * 3 + 1] < .055 && Math.abs(y0[i]) < 1.2); let y = y0;
  if (tin.length > 2) { let q = 0; y = R.map(i => { while (q < tin.length - 1 && tin[q + 1] <= i) q++; const a = tin[q], b = tin[Math.min(q + 1, tin.length - 1)]; return i <= a || b <= a ? y0[a] : y0[a] + (y0[b] - y0[a]) * em((i - a) / (b - a)); }); }
  const c = muot(c0.map((v, i) => Math.cos(y0[i] - y[i]) < 0 && v > .5 ? 2 * DUNG_CHAN - v : v), 2.5), cham = R.map(i => i > 0 && i < n - 1 && T[1][i] < .02 && Math.hypot(T[0][i + 1] - T[0][i - 1], T[2][i + 1] - T[2][i - 1]) < .012 ? 1 : 0); cham[0] = cham[1]; cham[n - 1] = cham[n - 2];
  y = muot(y, 3); 
  const M = T.map(o => muot(o, 2)); duaChan(M, T, cham, n); for (const i of R) { const m = M.map(o => o[i]); C.y[i] = y[i]; C.c[i] = c[i]; C.p[i * 3] = m[0] - MUI * Math.cos(c[i]) * Math.sin(y[i]); C.p[i * 3 + 1] = Math.max(0, m[1] + MUI * Math.sin(c[i])); C.p[i * 3 + 2] = m[2] - MUI * Math.cos(c[i]) * Math.cos(y[i]); }
  for (let a = 0; a < 3; a++) muot(R.map(i => C.g[i * 3 + a] + .12 * (a === 1 ? 0 : a ? Math.cos(y[i]) : Math.sin(y[i]))), 3).forEach((v, i) => { C.g[i * 3 + a] = v; }); }
// chân với quá tầm thì gối khoá thẳng đột ngột (khựng): hạ hông vừa đủ để gối còn chùng, trải êm quanh đó
for (const k in KHO) { const F = KHO[k], n = F.Left.y.length; if (F.ha) continue; const can = Array(n).fill(0); for (let i = 0; i < n; i++) for (const [s, sg] of [['Left', 1], ['Right', -1]]) { const h = V3(sg * .11, 0, 0).applyQuaternion(Q().fromArray(F.qh, i * 4).normalize()), x = F.h[i * 3] + h.x - F[s].p[i * 3], z = F.h[i * 3 + 2] + h.z - F[s].p[i * 3 + 2], y = F.h[i * 3 + 1] + h.y - F[s].p[i * 3 + 1], cao = Math.sqrt(Math.max(.2, (k === 'chay' ? .989 : .975) ** 2 - x * x - z * z)); can[i] = Math.max(can[i], kep(y - cao, 0, .13)); }
  const bao = can.map((_, i) => Math.max(...can.slice(Math.max(0, i - 2), i + 3))); F.ha = muot(bao, k === 'chay' ? 3 : 4); F.ha.forEach((v, i) => { F.h[i * 3 + 1] -= v; }); }
const THAP = { di: .05, chay: .03, tien: .09, lui: .09, lui_nhanh: .06, trai: .09, phai: .09 };   // thế thủ thấp nên đi, lùi cũng thấp theo
export const DI = {}; for (const id in KEY) { const D = KEY[id], F = KHO[D.doan]; D.F = F; D.mau ||= 1; D.Tc = (F.n - 1) / fps / D.mau; D.T = D.Tc + .06; DI[id] = { ten: D.ten, T: D.T, ra: D.Tc - D.ra * .45, lap: F.lap && F.lap.map(i => i / fps / D.mau), buoc: F.buoc }; }
const thuB = B => { const o = { hong: V3(0, DUNG.y, 0), qh: eul(DUNG.hp, DUNG.hy, 0), qn: eul(DUNG.np, DUNG.ny, 0), qd: eul(DUNG.dp, DUNG.dw, 0), chan: {} }; for (const [s, c] of [['Right', 'r'], ['Left', 'l']]) o.chan[s] = { p: V3(DUNG[c + 'x'], 0, DUNG[c + 'z'] * B), yaw: DUNG[c + 'a'] * RAD, chuc: 0, goi: V3(0, 0, 1).applyQuaternion(eul(DUNG.hp, DUNG[c + 'a'] * .8, 0)).add(V3(c === 'r' ? -.1 : .1, 0, 0)) }; return o; };
function doc(F, t, B) { const f = kep(t * fps, 0, F.n - 1.001), i = Math.floor(f), e = f - i, l3 = a => { const j = i * 3; return V3(a[j] + (a[j + 3] - a[j]) * e, a[j + 1] + (a[j + 4] - a[j + 1]) * e, a[j + 2] + (a[j + 5] - a[j + 2]) * e); }, l4 = a => Q().fromArray(a, i * 4).normalize().slerp(Q().fromArray(a, i * 4 + 4).normalize(), e), l1 = a => a[i] + (a[i + 1] - a[i]) * e;
  const r = { hong: l3(F.h), qh: l4(F.qh), qn: l4(F.qn), qd: l4(F.qd), chan: {}, tay: {} }; r.hong.x *= B; r.hong.z *= B; for (const s of SS) { const C = F[s], p = l3(C.p); p.x *= B; p.z *= B; r.chan[s] = { p, yaw: l1(C.y), chuc: l1(C.c), goi: l3(C.g) }; r.tay[s] = { u: l3(C.u).normalize(), v: l3(C.v).normalize() }; } return r; }
const doi = (k, x, z) => { for (const p of [k.hong, k.chan.Left.p, k.chan.Right.p]) { p.x += x; p.z += z; } return k; };
// thu: hàm dựng thế thủ khác (tay không), không có thì thế thủ cầm kiếm
export function khungDi(id, ai, t, thu) {
  const D = KEY[id], F = D.F, B = ai === 'nu' ? .95 : 1, m = (a, b, w) => a + (b - a) * w; t = kep(t / B, 0, D.T);
  const k = doc(F, t * D.mau, B), dau = doc(F, 0, B), cuoi = doc(F, D.Tc * D.mau, B), g0 = (thu || thuB)(B), g1 = (thu || thuB)(B), n = D.neo, c = SS.find(s => s !== D.dua);
  const x0 = g0.chan[n].p.x - dau.chan[n].p.x, z0 = g0.chan[n].p.z - dau.chan[n].p.z; for (const q of [k, cuoi]) doi(q, x0, z0); doi(g1, cuoi.chan[c].p.x - g1.chan[c].p.x, cuoi.chan[c].p.z - g1.chan[c].p.z);
  const w0 = 1 - em(t / D.vao), w1 = em((t - (D.T - D.ra)) / D.ra), w = Math.max(w0, w1), G = w1 > 0 ? g1 : g0;   // w: phần thế thủ
  const r = { hong: k.hong.clone().lerp(G.hong, w), chan: {}, tay: {}, na: { Right: .85, Left: .28 }, vay: 1, bat: 0, dat: 1, nam: 0 }; for (const q of ['qh', 'qn', 'qd']) r[q] = k[q].clone().slerp(G[q], q === 'qd' && D.tay === 'thu' ? Math.max(w, .65) : w);
  if (D.giu && !thu) { r.qn = G.qn.clone(); r.qd = G.qd.clone(); r.qh = k.qh.clone().slerp(G.qh, Math.max(w, .7)); }   // giu: nửa trên giữ nguyên thế thủ, chỉ chân đi
  if (D.cui) { const e = 1 - w; for (const [q, m] of [['qh', .4], ['qn', 1]]) r[q].premultiply(eul(D.cui * m * e, 0, 0)); r.hong.y -= D.ha * e; } r.hong.y -= THAP[D.doan] * (1 - w);
  for (const s of SS) { const a = k.chan[s], b = G.chan[s], xa = w1 > 0 ? Math.hypot(cuoi.chan[s].p.x - b.p.x, cuoi.chan[s].p.z - b.p.z) : 0, p = a.p.clone().lerp(b.p, w); if (!w1 && s !== n) p.y += Math.sin(Math.PI * em(t / D.vao)) * .04; if (w1 > 0) p.y += Math.sin(Math.PI * w1) * kep((xa - .02) * .5, 0, .10); r.chan[s] = { p, yaw: b.yaw + Math.atan2(Math.sin(a.yaw - b.yaw), Math.cos(a.yaw - b.yaw)) * (1 - w), chuc: m(a.chuc, b.chuc, w) + (w1 > 0 ? Math.sin(Math.PI * w1) * kep(xa, 0, .35) : 0), goi: a.goi.clone().normalize().lerp(b.goi.clone().normalize(), w) }; }
  if (D.lac) { const e = 1 - w, P = tr => { const c = doc(F, Math.max(0, t - tr) * D.mau, 1).chan; return kep((c.Left.p.z - c.Right.p.z) / .9, -1, 1); }; r.qn.premultiply(eul(0, D.lac * P(.02) * e, D.lac * .35 * P(.05) * e)); r.qh.premultiply(eul(0, 0, -D.lac * .25 * P(0) * e)); }   // lac: vai đánh theo bước, người lắc sang chân trụ
  if (D.rong) for (const s of SS) { const C = r.chan[s], e = (1 - w) * (s === 'Left' ? 1 : -1); C.p.x += D.rong * e; C.yaw += .20 * e; C.goi = C.goi.clone().normalize().add(V3(.28 * e, 0, 0)); }   // rong: bước bạnh, mũi chân chĩa ra
  // tay cầm kiếm: đưa trước khi chân trái đưa trước, cẳng trễ hơn bắp
  const pha = tr => { const e = doc(F, Math.max(0, t - tr) * D.mau, 1).chan; return kep((e.Left.p.z - e.Right.p.z) / .9, -1, 1); }, T = TAY[D.tay], S = TAY.thu, wt0 = 1 - em(t / (D.vao + .12)), wt = Math.max(wt0, em((t - (D.T - D.ra - .06)) / (D.ra + .06))), g = q => m(T[q], S[q], wt), dd = D.giu ? 0 : 1 - wt, u = g('u') - T.vu * pha(.03) * dd, v = g('v') - T.vv * pha(.07) * dd;
  if (thu) { const lac = D.tay === 'keo' ? .75 : D.tay === 'duoi' ? .55 : .2, e = lac * (1 - wt), qq = (a, b, x) => a.clone().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a, b), x)); for (const s of SS) { const A = G.tay[s], M = k.tay[s]; r.tay[s] = { u: qq(A.u, M.u, e), v: qq(A.v, M.v, e), l: A.l.clone() }; } r.na = { Right: 1, Left: 1 }; r.tk = 1; return r; }   // tay không: hai tay đung đưa quanh thế thủ
  r.tay.Right = { u: tia(u, g('ux')), v: tia(v, g('vx')), l: V3(0, 0, 1), song: tia(v - 90, 0), goc: g('goc'), vong: true };
  const tr = D.trai * (1 - w), M = k.tay.Left, U = tia(DUNG.b, DUNG.bx), V = tia(DUNG.f, DUNG.fx), q = (a, b, e) => a.clone().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a, b), e)); r.tay.Left = { u: q(U.normalize(), M.u, tr), v: q(V.normalize(), M.v, tr), l: V3(-.8, -.4, .2) }; return r;
}
