/* Đòn kiếm = khung quay người thật (dong_that/don_*.json) + lớp chỉnh theo 12 nguyên tắc hoạt hình.
   donKhung(D, F, nv, t) -> khung người ở giây t, đưa cho nv.giai(khung). Đơn vị vị trí: chiều dài chân; góc: độ; + = trái / lên / trước.
   Lấy đà: 0..t1 co ngược hướng đánh, t1..t2 giữ mà vẫn nhích. Phát lực: t2..t4 chạy một mạch, đỉnh tốc tới sớm rồi giảm đều (không khựng). Thu: t4..t5 về thế thủ.
   Theo đà / chồng nhịp: hông đi trước, ngực, bắp tay, cẳng tay, cổ tay, tay tự do đi sau cùng (TRE). Cung: tay nội suy theo góc quanh vai. Phóng đại: ngực vặn hơn hông (van), bước và hạ trọng tâm (chan).
   chan: [giây, hông[x,y,z], trái[x,z,mũi], phải[x,z,mũi], nhón gót trái, phải]; chân đổi chỗ thì tự nhấc, chân tại chỗ mà đổi mũi thì xoay quanh mũi bàn chân. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x));
const TRE = { hong: .035, nguc: .018, bap: 0, cang: -.010, co: -.022, tudo: -.055 };   // giây sớm (+) / trễ (-)
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ'));
const C0 = [[0, .90, 0], [.12, .24, 8], [-.13, -.22, -45], 0, 6];
export const THUK = { qh: eul(4, -28, 0), qn: eul(7, -24, 0), qd: eul(0, 0, 0), tay: { Right: { u: [-.28, -.86, .12], v: [.22, .10, 1], l: [1, 0, .1] }, Left: { u: [.38, -.80, .42], v: [-.30, .42, .85], l: [-.9, -.3, 0] } } };
export const DON = {
  bo: { ten: 'Bổ kiếm', that: 'don_bo', s: [.26, 1.06], t: [.21, .27, .56, .95], van: 1.15, cui: [-8, -4], lech: [0, -8], co: [-14, 40], vung: { u: [-.42, .62, .42], v: [.10, .62, -.78], l: [.9, .2, .1] }, tudo: [[.68, -.62, -.15], [.60, -.30, .35]],
    chan: [[0, ...C0], [.21, [-.03, .925, -.09], [.12, .24, 8], [-.13, -.22, -45], 14, 0], [.27, [-.02, .90, -.05], [.12, .26, 8], [-.13, -.22, -45], 0, 0], [.38, [.03, .74, .27], [.14, .64, 6], [-.13, -.22, -38], 0, 22], [.58, [.03, .725, .30], [.14, .64, 6], [-.13, -.22, -38], 0, 26], [.95, ...C0]] },
  hat: { ten: 'Hất chéo', that: 'don_hat', s: [.34, 1.26], t: [.23, .29, .60, 1.0], van: 1.1, cui: [10, -8], co: [-22, 28], tudo: [[.75, -.45, -.25], [.55, .1, .6]],
    chan: [[0, ...C0], [.23, [-.06, .775, -.10], [.12, .24, 8], [-.13, -.22, -55], 0, 0], [.29, [-.05, .77, -.06], [.12, .26, 8], [-.13, -.22, -55], 0, 0], [.42, [.04, .90, .22], [.13, .46, 14], [-.13, -.22, -10], 0, 34], [.62, [.05, .915, .25], [.13, .46, 14], [-.13, -.22, 0], 0, 42], [1.0, ...C0]] },
  quet: { ten: 'Quét trả', that: 'don_quet', s: [.20, 1.06], t: [.21, .27, .55, 1.0], van: 1.15, cui: [8, 6], co: [-20, 28], tudo: [[.60, -.72, -.30], [.62, -.15, .35]],
    chan: [[0, ...C0], [.21, [.04, .83, -.04], [.12, .24, 20], [-.13, -.22, -35], 0, 16], [.27, [.03, .82, .03], [.12, .24, 24], [-.13, -.22, -20], 0, 24], [.39, [-.02, .77, .43], [.12, .24, 42], [-.14, .80, 4], 22, 0], [.58, [-.03, .75, .47], [.12, .24, 42], [-.14, .80, 4], 26, 0], [1.0, ...C0]] } };
const KIEU = { nam: { nhip: 1, cao: 0, buoc: 1.06, van: 1 }, nu: { nhip: .90, cao: .025, buoc: .93, van: 1.12 } };   // nam nặng, trụ thấp; nữ nhanh, vặn người nhiều hơn
export const donDai = (D, ai) => (D.t[3] + .45) * KIEU[ai].nhip;
export function donKhung(D, F, nv, t) {
  const K = KIEU[nv.ai], [t1, t2, t4, t5] = D.t; t = t / K.nhip;
  const nguon = x => x < t2 ? D.s[0] + .05 * kep((x - t1) / (t2 - t1), 0, 1) : D.s[0] + .05 + (D.s[1] - D.s[0] - .05) * (1 - (1 - kep((x - t2) / (t4 - t2), 0, 1)) ** 2.1), nang = x => x < t2 ? em(x / t1) : 1 - em((x - t4) / (t5 - t4));
  const lay = d => [nv.khung(F, nguon(t + d)), nang(t + d)], tron = (a, b, k) => a.clone().slerp(b, k), huong = (a, b, k) => { const p = V3(...a).normalize(), q = b.clone().normalize(), r = Q().setFromUnitVectors(p, q); return p.applyQuaternion(Q().slerp(r, k)); };
  const da = em(t / t1) * (1 - em((t - t2) / .09)), ra = em((t - t2 - .02) / .12) * (1 - em((t - t4) / (t5 - t4)));   // mức lấy đà / mức đánh ra
  const [h, wh] = lay(TRE.hong), [n, wn] = lay(TRE.nguc), qh = tron(THUK.qh, h.qh, wh), qn0 = tron(THUK.qn, n.qn, wn), rel = qh.clone().invert().multiply(qn0), goc = 2 * Math.acos(kep(Math.abs(rel.w), 0, 1)), v = D.van * K.van;
  if (goc > .01) { const s = rel.w < 0 ? -1 : 1, ax = V3(rel.x * s, rel.y * s, rel.z * s).normalize(); rel.setFromAxisAngle(ax, goc * (1 + (v - 1) * wn)); }
  const tho = Math.sin(t * 2.6) * (1 - wn), qn = qh.clone().multiply(rel); qn.premultiply(eul(0, 0, 0)).multiply(eul(D.cui[0] * da + D.cui[1] * ra + tho * .8, 0, 0));
  const [d, wd] = lay(0), qd = tron(THUK.qd, tron(d.qd, Q(), .72), wd);   // mắt giữ mục tiêu
  const tay = {}; { const [a, wa] = lay(TRE.bap), [c, wc] = lay(TRE.cang), T = THUK.tay.Right; if (D.vung) for (const [r, tre] of [[a, .02], [c, 0]]) { const k = 1 - em((t - t2 + tre) / .13); for (const i of ['u', 'v', 'l']) r.tay.Right[i] = huong(r.tay.Right[i].toArray(), V3(...D.vung[i]), k); }   // vung: thế vung phóng đại (kiếm ngả sau vai); bắp tay rời trước, cẳng tay quất theo
    if (D.lech) for (const [r, w] of [[a, wa], [c, wc]]) { const k = eul(0, D.lech[0] + (D.lech[1] - D.lech[0]) * em((t - t2) / .14), 0); for (const i of ['u', 'v', 'l']) r.tay.Right[i].applyQuaternion(k); }   // lech: xoay cả tay kiếm sang phải (độ) lúc lấy đà / lúc đánh, cho khỏi che mặt
    tay.Right = { u: huong(T.u, a.tay.Right.u, wa), v: huong(T.v, c.tay.Right.v, wc), l: huong(T.l, c.tay.Right.l, wc) }; }
  { const T = THUK.tay.Left, x = t + TRE.tudo, k = em((x - t2) / .16) * (1 - em((x - t4) / (t5 - t4))), l = em(x / t1) * (1 - k) * .35 * (x < t4 ? 1 : 0), g = nv.khung(F, nguon(x)).tay.Left, u = huong(T.u, g.u, l), w = huong(T.v, g.v, l); tay.Left = { u: huong(u.toArray(), V3(...D.tudo[0]), k), v: huong(w.toArray(), V3(...D.tudo[1]), k), l: V3(...T.l) }; }   // tay tự do: đối trọng nhẹ, ngược tay kiếm, đi sau một nhịp
  const x = t + TRE.co, vay = D.co[0] * em(x / t1) * (1 - em((x - t2) / .10)) + (D.co[1] + 10 * Math.sin(kep((x - t2) / (t4 - t2), 0, 1) * Math.PI)) * em((x - t2 - .03) / .10) * (1 - em((x - t4) / (t5 - t4)));   // cổ tay: vểnh lại lúc lấy đà, bật sau cùng
  // ---- chân + trọng tâm
  const C = D.chan; let i = 1; while (i < C.length - 1 && C[i][0] <= t) i++; const A = C[i - 1], B = C[i], e0 = kep((t - A[0]) / (B[0] - A[0]), 0, 1), danh = A[0] >= t2 - .001 && A[0] < t2 + .01, e = danh ? 1 - (1 - e0) ** 1.8 : em(e0), L = (a, b, k = e) => a + (b - a) * k;
  const bz = K.buoc, hong = V3(L(A[1][0], B[1][0]), L(A[1][1], B[1][1]) + K.cao + tho * .004, L(A[1][2], B[1][2]) * bz), chan = {};
  for (const [s, j, m] of [['Left', 2, 4], ['Right', 3, 5]]) { const a = A[j], b = B[j], xa = Math.hypot(a[0] - b[0], a[1] - b[1]), k = xa > .015 ? kep(e0 * 1.12, 0, 1) : e0, kk = danh ? 1 - (1 - k) ** 1.6 : em(k), tam = q => { const g = C0[j - 1], c = V3(q[0], 0, q[1] * bz); if (q[0] === g[0] && q[1] === g[1]) c.add(V3(Math.sin(g[2] * RAD) - Math.sin(q[2] * RAD), 0, Math.cos(g[2] * RAD) - Math.cos(q[2] * RAD)).multiplyScalar(.16)); return c; }, c = tam(a).lerp(tam(b), kk), yaw = L(a[2], b[2], kk) * RAD, got = L(A[m], B[m]) * RAD; c.y = Math.sin(kk * Math.PI) * Math.min(.13, xa * .24) + Math.sin(got) * .16; c.z += (1 - Math.cos(got)) * .16; chan[s] = { p: c, yaw, chuc: got + Math.sin(kk * Math.PI) * (xa > .015 ? -.15 : 0), goi: V3(Math.sin(yaw), 0, Math.cos(yaw)).lerp(V3(0, 0, 1).applyQuaternion(qh), .35).add(V3(s === 'Left' ? .10 : -.10, 0, 0)) }; }
  return { hong, qh, qn, qd, chan, tay, vay: { Right: vay, Left: 0 }, na: { Right: .85, Left: .25 } };
}
