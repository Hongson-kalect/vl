/* Đòn kiếm tấn công: thế chính đặt tay theo cung chém + 12 nguyên tắc hoạt hình. donKhung(D, nv, t) -> khung cho nv.giai.
   Trục: +x trái, +y trên, +z về phía địch. Bảy thế: 0 thủ, 1 lấy đà, 2 kéo tay (kiếm còn trễ sau), 3 chạm, 4 qua người, 5 hết đà, 6 thủ.
   Nhịp: 0..t1 lấy đà, t1..t2 căng thêm, t2..t4 vung một mạch (vọt tốc trong 1/5 đầu rồi giảm đều), t4..t5 thu về. Hông sớm nhất, ngực, tay, cổ tay, tay trái trễ nhất (TRE).
   tay: [hướng vai -> bàn tay, độ duỗi 0..1, hướng khuỷu, sống (phía ngón cái = ngược chiều chém), góc kiếm với cẳng tay]. Góc lớn = cổ tay gập giữ kiếm phía sau, góc nhỏ = kiếm thẳng theo tay.
   than: [hông cúi, xoay, nghiêng, ngực cúi, xoay, nghiêng]; qua: điểm tay đi vòng qua lúc lấy đà; trai: tay trái [hướng, duỗi, khuỷu] theo khung ngực. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x));
const TRE = { hong: .050, nguc: .028, tay: 0, co: -.022, tudo: -.045 };
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ'));
const T0 = [[-.16, -.72, .66], .70, [-.55, -.75, -.35], [.05, 1, -.25], 52], N0 = [2, -26, 0, 4, -20, 0], G0 = [[.42, -.62, .60], .66, [.7, -.6, -.35]];
const CT = [.15, .30, 10], CP = [-.15, -.30, -50], C0 = [[0, .915, 0], CT, CP, 0, 8];
export const DON = {
  bo: { ten: 'Chém chéo xuống', qua: [-.75, .15, .75], t: [.26, .32, .70, 1.20],
    tay: [T0, [[-.62, .62, -.42], .74, [-1, .15, -.1], [.30, -.35, -1], 100], [[-.50, .72, .62], .90, [-.9, -.1, .3], [-.35, .55, -.85], 92], [[-.02, .10, 1], .99, [-.7, -.6, 0], [-.62, .80, .05], 34], [[.62, -.62, .58], .95, [-.3, -.6, .6], [-.62, .62, .45], 24], [[.72, -.70, -.02], .80, [-.2, -.3, 1], [-.35, .60, .80], 30], T0],
    than: [N0, [-3, -58, -4, -10, -74, -8], [6, -30, 0, 4, -40, -4], [10, 12, 4, 18, 26, 6], [12, 34, 4, 27, 56, 8], [12, 38, 4, 30, 64, 8], N0],
    trai: [G0, [[.55, .10, .85], .86, [.6, -.7, 0]], [[.70, -.15, .65], .80, [.6, -.7, -.2]], [[.80, -.50, .05], .74, [.5, -.4, -.9]], [[.72, -.45, -.55], .78, [.7, .1, -.9]], [[.70, -.45, -.60], .80, [.7, .1, -.9]], G0],
    chan: [[0, ...C0], [.26, [-.04, .93, -.16], CT, CP, 18, 0], [.32, [-.03, .90, -.10], [.15, .32, 10], CP, 0, 6], [.45, [.03, .76, .34], [.16, .84, 6], [-.15, -.30, -34], 0, 30], [.72, [.04, .74, .39], [.16, .84, 6], [-.15, -.30, -30], 0, 36], [1.2, ...C0]] },
  hat: { ten: 'Hất chéo lên', t: [.26, .32, .70, 1.20],
    tay: [T0, [[-.60, -.62, -.62], .93, [-.5, .3, -.9], [-1, .10, -.20], 40], [[-.62, -.72, .30], .98, [-.6, -.3, -.8], [-.95, 0, -.45], 56], [[-.10, -.02, 1], 1, [-.5, -.85, 0], [-.90, -.45, 0], 32], [[.55, .72, .52], .97, [-.4, -.7, .4], [-.85, -.45, .40], 22], [[.66, .80, .10], .92, [-.5, -.4, .7], [-.85, -.20, .50], 28], T0],
    than: [N0, [10, -62, 6, 24, -82, 12], [8, -36, 4, 16, -48, 8], [2, 8, 0, 2, 20, -2], [-4, 28, -3, -10, 46, -8], [-5, 32, -3, -13, 54, -8], N0],
    trai: [G0, [[.35, -.35, .9], .80, [.7, -.6, 0]], [[.60, -.35, .75], .80, [.7, -.6, -.2]], [[.85, -.40, .15], .80, [.5, -.4, -.9]], [[.85, -.50, -.40], .86, [.6, 0, -.9]], [[.85, -.50, -.45], .88, [.6, 0, -.9]], G0],
    chan: [[0, ...C0], [.26, [-.07, .74, -.17], CT, CP, 0, 0], [.32, [-.05, .75, -.09], [.15, .32, 10], CP, 0, 6], [.46, [.04, .88, .30], [.16, .66, 10], [-.15, -.30, -14], 0, 38], [.72, [.06, .93, .35], [.16, .66, 10], [-.15, -.30, -6], 0, 48], [1.2, ...C0]] },
  quet: { ten: 'Chém ngang', t: [.27, .33, .72, 1.25],
    tay: [T0, [[.86, .12, .28], .74, [-.1, -.35, 1], [.45, .25, -1], 96], [[.62, 0, .78], .86, [-.3, -.5, .8], [.90, .15, -.60], 82], [[-.12, -.06, 1], 1, [-.3, -.95, 0], [1, .10, .05], 30], [[-.88, .06, .48], 1, [-.2, -.95, -.2], [.50, .10, .88], 22], [[-.98, .10, -.24], .96, [0, -.95, -.4], [-.05, .15, 1], 26], T0],
    than: [N0, [4, 34, 2, 10, 58, 5], [5, 14, 2, 9, 28, 3], [6, -30, -2, 8, -30, 0], [6, -52, -3, 5, -66, -4], [6, -56, -3, 4, -76, -4], N0],
    trai: [G0, [[.30, -.30, .85], .62, [.8, -.5, .1]], [[.55, -.25, .80], .74, [.7, -.6, .1]], [[.90, -.20, .35], .86, [.4, -.8, -.4]], [[.95, -.10, -.25], .92, [.3, -.8, -.5]], [[.95, -.10, -.32], .93, [.3, -.8, -.5]], G0],
    chan: [[0, ...C0], [.27, [.06, .84, -.02], [.15, .30, 26], [-.15, -.30, -32], 0, 24], [.33, [.05, .83, .06], [.15, .30, 32], [-.15, -.30, -22], 0, 34], [.47, [-.02, .77, .56], [.15, .30, 52], [-.17, 1.00, 0], 26, 0], [.74, [-.04, .75, .61], [.15, .30, 52], [-.17, 1.00, 0], 32, 0], [1.25, ...C0]] } };
const KIEU = { nam: { nhip: 1, cao: 0, buoc: 1.04, van: 1 }, nu: { nhip: .92, cao: .02, buoc: .95, van: 1.08 } };   // nam nặng, trụ thấp; nữ nhanh, vặn người nhiều hơn
export const donDai = (D, ai) => (D.t[3] + .45) * KIEU[ai].nhip;
// vung: vận tốc lên nhanh trong 1/5 đầu rồi giảm đều -> quãng đường 0..1
const VUNG = (() => { const a = [0]; for (let i = 1; i <= 200; i++) { const u = (i - .5) / 200; a.push(a[i - 1] + .15 + (u < .22 ? em(u / .22) : ((1 - u) / .78) ** 1.4)); } return a.map(x => x / a[200]); })();
const nhip = (D, t) => { const [t1, t2, t4, t5] = D.t; if (t < t1) return em(t / t1); if (t < t2) return 1 + .06 * em((t - t1) / (t2 - t1)); if (t < t4) { const u = (t - t2) / (t4 - t2) * 200, i = Math.min(199, Math.floor(u)); return 1.06 + 3.94 * (VUNG[i] + (VUNG[i + 1] - VUNG[i]) * (u - i)); } return 5 + em((t - t4 - .03) / (t5 - t4 - .03)); };
// nội suy cong qua các thế (Catmull-Rom), để tay đi thành cung chứ không gấp khúc
const cong = (K, s, doc) => { const i = Math.min(5, Math.floor(s)), e = s - i, g = j => [].concat(doc(K[kep(j, 0, 6)])), [a, b, c, d] = [i ? g(i - 1) : g(0), g(i), g(i + 1), i < 5 ? g(i + 2) : g(6)]; return b.map((_, n) => { const m = i === 0 || i === 5 ? (c[n] - b[n]) * (i === 0 ? 0 : 1) : (c[n] - a[n]) / 2, m2 = i === 5 ? 0 : i === 0 ? (d[n] - b[n]) * .15 : (d[n] - b[n]) / 2, m1 = i === 5 ? (c[n] - a[n]) * .15 : m; return (2 * e ** 3 - 3 * e * e + 1) * b[n] + (e ** 3 - 2 * e * e + e) * m1 + (3 * e * e - 2 * e ** 3) * c[n] + (e ** 3 - e * e) * m2; }); };
// độ xoay cẳng tay ở bảy thế, tính một lần cho mỗi người: nội suy theo góc xoay thì kiếm không lật khi sống đi ngang trục cẳng tay
function vanThe(D, nv) { const m = nv.vanDon ||= new Map(); if (m.has(D)) return m.get(D); const r = []; m.set(D, null); for (let s = 0; s < 7; s++) { nv.giai(donKhung(D, nv, 0, s)); let v = nv.do.van; if (s) while (v - r[s - 1] > 180) v -= 360; if (s) while (v - r[s - 1] < -180) v += 360; r.push(v); } m.set(D, r); return r; }
export function donKhung(D, nv, t, the) {
  const K = KIEU[nv.ai]; t /= K.nhip; const VT = the === undefined ? vanThe(D, nv) : null, luc = d => the ?? nhip(D, Math.max(0, t + d)), vec = (B, s, j) => j === 0 && B === D.tay && D.qua && s < 1 ? V3(...B[0][0]).normalize().multiplyScalar((1 - s) ** 2).addScaledVector(V3(...D.qua).normalize(), 2 * s * (1 - s)).addScaledVector(V3(...B[1][0]).normalize(), s * s).normalize() : V3(...cong(B, s, k => k[j])).normalize(), so = (B, s, j) => cong(B, s, k => k[j])[0];
  const th = cong(D.than, luc(TRE.hong), k => k.slice(0, 3)), tn = cong(D.than, luc(TRE.nguc), k => k.slice(3)), nghi = Math.sin(t * 2.6) * (t > D.t[3] || t < .02 ? .8 : 0), qh = eul(th[0], th[1] * K.van, th[2]), qn = eul(tn[0] + nghi, tn[1] * K.van, tn[2]);
  const yn = tn[1] * K.van, qd = eul(3, kep(yn * .12, -10, 10), 0);   // mắt giữ mục tiêu
  const s = luc(TRE.tay), c = luc(TRE.co), l = luc(TRE.tudo), tay = {
    Right: { dich: vec(D.tay, s, 0), l: kep(so(D.tay, s, 1), .3, 1), k: vec(D.tay, s, 2), song: vec(D.tay, c, 3), goc: so(D.tay, c, 4), van: VT ? cong(VT, c, v => v)[0] * RAD : undefined },
    Left: { dich: vec(D.trai, l, 0).applyQuaternion(qn), l: kep(so(D.trai, l, 1), .3, 1), k: vec(D.trai, l, 2).applyQuaternion(qn) } };
  // ---- chân + trọng tâm: chân đổi chỗ thì tự nhấc, chân tại chỗ mà đổi mũi thì xoay quanh mũi bàn chân
  const C = D.chan; let i = 1; while (i < C.length - 1 && C[i][0] <= t) i++; const A = C[i - 1], B = C[i], e0 = kep((t - A[0]) / (B[0] - A[0]), 0, 1), danh = Math.abs(A[0] - D.t[1]) < .01, e = danh ? 1 - (1 - e0) ** 1.8 : em(e0), L = (a, b, k = e) => a + (b - a) * k, bz = K.buoc;
  const hong = V3(L(A[1][0], B[1][0]), L(A[1][1], B[1][1]) + K.cao + nghi * .004, L(A[1][2], B[1][2]) * bz), chan = {};
  for (const [s, j, m] of [['Left', 2, 4], ['Right', 3, 5]]) { const a = A[j], b = B[j], xa = Math.hypot(a[0] - b[0], a[1] - b[1]), k = xa > .015 ? kep(e0 * 1.12, 0, 1) : e0, kk = danh ? 1 - (1 - k) ** 1.6 : em(k), g = C0[j], tam = q => { const c = V3(q[0], 0, q[1] * bz); if (q[0] === g[0] && q[1] === g[1]) c.add(V3(Math.sin(g[2] * RAD) - Math.sin(q[2] * RAD), 0, Math.cos(g[2] * RAD) - Math.cos(q[2] * RAD)).multiplyScalar(.16)); return c; }, c = tam(a).lerp(tam(b), kk), yaw = L(a[2], b[2], kk) * RAD, got = L(A[m], B[m]) * RAD;
    c.y = Math.sin(kk * Math.PI) * Math.min(.14, xa * .22) + Math.sin(got) * .16; c.z += (1 - Math.cos(got)) * .16; chan[s] = { p: c, yaw, chuc: got + Math.sin(kk * Math.PI) * (xa > .015 ? -.15 : 0), goi: V3(Math.sin(yaw), 0, Math.cos(yaw)).lerp(V3(0, 0, 1).applyQuaternion(qh), .35).add(V3(s === 'Left' ? .10 : -.10, 0, 0)) }; }
  return { hong, qh, qn, qd, chan, tay, vay: 1, na: { Right: .85, Left: .3 } };
}
