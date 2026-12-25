/* Đi, chạy, lùi, bước ngang khi cầm kiếm (3D). Chân, hông, thân lấy từ người thật (dong_that/di_kiem.json, làm bằng tools/thu/goc3d/di_doc.py); tay cầm kiếm đặt ở đây.
   DI[id]: ten; tay: kiểu cầm (duoi = kiếm chúc trước, keo = kéo kiếm sau lưng, thu = giữ thế thủ); neo: bàn chân đứng yên lúc bắt đầu; dua: bàn chân nhấc về thế thủ lúc dừng; vao / ra: giây trộn từ thế thủ / về thế thủ; lap [từ, tới] giây, buoc [x, z]: đoạn lặp khi giữ */
import * as THREE from 'three';
import { DUNG } from './goc_nga.js';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x)), SS = ['Left', 'Right'];
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ')), tia = (a, n) => { const m = Math.sqrt(Math.max(0, 1 - n * n)); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); };
const { fps, dt: KHO } = await (await fetch('dong_that/di_kiem.json')).json();
// tay phải: u bắp, v cẳng (góc 2D: 0 trước, 90 xuống, 180 sau), ux vx phần ngang, goc kiếm so với cẳng; vung: đung đưa theo chân trái
const TAY = { duoi: { u: 108, v: 74, ux: -.38, vx: .02, goc: 72, vu: 9, vv: 13 }, keo: { u: 112, v: 48, ux: -.40, vx: -.24, goc: 58, vu: 17, vv: 12 }, thu: { u: DUNG.u, v: DUNG.v, ux: DUNG.ux, vx: DUNG.vx, goc: DUNG.goc, vu: 4, vv: 5 } };
const KEY = {
  di_kiem: { ten: 'Đi', doan: 'di', tay: 'duoi', neo: 'Right', dua: 'Left', vao: .30, ra: .34, trai: 1 },
  chay_kiem: { ten: 'Chạy', doan: 'chay', tay: 'keo', neo: 'Left', dua: 'Left', vao: .16, ra: .40, trai: 1 },
  tien_kiem: { ten: 'Tiến thủ thế', doan: 'tien', tay: 'thu', neo: 'Left', dua: 'Left', vao: .18, ra: .30, trai: 0, giu: 1 },
  lui_kiem: { ten: 'Lùi thủ thế', doan: 'lui', tay: 'thu', neo: 'Right', dua: 'Left', vao: .18, ra: .30, trai: 0, giu: 1 },
  lui_nhanh: { ten: 'Đi lùi', doan: 'lui_nhanh', tay: 'thu', neo: 'Left', dua: 'Right', vao: .22, ra: .32, trai: .8 },
  chay_lui: { ten: 'Chạy lùi', doan: 'lui_nhanh', tay: 'thu', neo: 'Left', dua: 'Right', vao: .22, ra: .36, trai: .8, mau: 1.7, cui: 9, ha: .06 },
  sang_trai: { ten: 'Bước sang trái', doan: 'trai', tay: 'thu', neo: 'Right', dua: 'Left', vao: .14, ra: .28, trai: .25 },
  sang_phai: { ten: 'Bước sang phải', doan: 'phai', tay: 'thu', neo: 'Left', dua: 'Left', vao: .14, ra: .28, trai: .25 },
};
// dữ liệu gốc: lúc bàn chân nhấc dốc, hướng mũi chân tính ra bị quay loạn cả vòng (gót rung lắc). Chỉ tin hướng lúc bàn chân nằm gần phẳng, đoạn nhấc chân thì nối êm giữa hai lần chạm; độ nhấc gót làm mượt
for (const k in KHO) for (const s of SS) { const C = KHO[k][s]; if (C.sach) continue; C.sach = 1; const n = C.y.length, tin = []; for (let i = 0; i < n; i++) if (Math.abs(C.c[i]) < .30 && C.p[i * 3 + 1] < .055 && Math.abs(Math.atan2(Math.sin(C.y[i]), Math.cos(C.y[i]))) < 1.2) tin.push(i);
  if (tin.length > 2) { const g = i => Math.atan2(Math.sin(C.y[i]), Math.cos(C.y[i])), T = tin.map(g); let q = 0; for (let i = 0; i < n; i++) { while (q < tin.length - 1 && tin[q + 1] <= i) q++; const a = tin[q], b = tin[Math.min(q + 1, tin.length - 1)]; C.y[i] = i <= a ? T[q] : b > a ? T[q] + (T[Math.min(q + 1, T.length - 1)] - T[q]) * em((i - a) / (b - a)) : T[q]; } }
  for (const [q, r] of [['y', 4], ['c', 3]]) { const o = [...C[q]]; for (let i = 0; i < n; i++) { let t = 0, w = 0; for (let d = -r; d <= r; d++) { const j = i + d; if (j < 0 || j >= n) continue; const e = Math.exp(-2 * (d / r) ** 2); t += o[j] * e; w += e; } C[q][i] = t / w; } } }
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
  if (D.cui) { const e = 1 - w; for (const [q, m] of [['qh', .4], ['qn', 1]]) r[q].premultiply(eul(D.cui * m * e, 0, 0)); r.hong.y -= D.ha * e; }
  for (const s of SS) { const a = k.chan[s], b = G.chan[s], xa = w1 > 0 ? Math.hypot(cuoi.chan[s].p.x - b.p.x, cuoi.chan[s].p.z - b.p.z) : 0, p = a.p.clone().lerp(b.p, w); if (!w1 && s !== n) p.y += Math.sin(Math.PI * em(t / D.vao)) * .04; if (w1 > 0) p.y += Math.sin(Math.PI * w1) * kep((xa - .02) * .5, 0, .10); r.chan[s] = { p, yaw: b.yaw + Math.atan2(Math.sin(a.yaw - b.yaw), Math.cos(a.yaw - b.yaw)) * (1 - w), chuc: m(a.chuc, b.chuc, w) + (w1 > 0 ? Math.sin(Math.PI * w1) * kep(xa, 0, .35) : 0), goi: a.goi.clone().normalize().lerp(b.goi.clone().normalize(), w) }; }
  // tay cầm kiếm: đưa trước khi chân trái đưa trước, cẳng trễ hơn bắp
  const pha = tr => { const e = doc(F, Math.max(0, t - tr) * D.mau, 1).chan; return kep((e.Left.p.z - e.Right.p.z) / .9, -1, 1); }, T = TAY[D.tay], S = TAY.thu, wt0 = 1 - em(t / (D.vao + .12)), wt = Math.max(wt0, em((t - (D.T - D.ra - .06)) / (D.ra + .06))), g = q => m(T[q], S[q], wt), dd = D.giu ? 0 : 1 - wt, u = g('u') - T.vu * pha(.03) * dd, v = g('v') - T.vv * pha(.07) * dd;
  if (thu) { const lac = D.tay === 'keo' ? .75 : D.tay === 'duoi' ? .55 : .2, e = lac * (1 - wt), qq = (a, b, x) => a.clone().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a, b), x)); for (const s of SS) { const A = G.tay[s], M = k.tay[s]; r.tay[s] = { u: qq(A.u, M.u, e), v: qq(A.v, M.v, e), l: A.l.clone() }; } r.na = { Right: 1, Left: 1 }; r.tk = 1; return r; }   // tay không: hai tay đung đưa quanh thế thủ
  r.tay.Right = { u: tia(u, g('ux')), v: tia(v, g('vx')), l: V3(0, 0, 1), song: tia(v - 90, 0), goc: g('goc'), vong: true };
  const tr = D.trai * (1 - w), M = k.tay.Left, U = tia(DUNG.b, DUNG.bx), V = tia(DUNG.f, DUNG.fx), q = (a, b, e) => a.clone().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a, b), e)); r.tay.Left = { u: q(U.normalize(), M.u, tr), v: q(V.normalize(), M.v, tr), l: V3(-.8, -.4, .2) }; return r;
}
