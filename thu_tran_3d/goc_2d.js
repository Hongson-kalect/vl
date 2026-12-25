/* Chuyển động tác 2D (nhìn ngang, xuong2n/dong_tac.json) sang người 3D. khung2(id, nv, t) -> khung cho nv.giai.
   2D cho: góc khớp trong mặt phẳng dọc, hai cổ chân, hông, độ vặn thân (xoay), góc kiếm. Chiều sâu dựng thêm: vặn hông / ngực thật theo xoay, chân rộng ngang, khuỷu mở.
   Tay kiếm + chân trước (cx, vẽ gần người xem) = bên PHẢI. Độ dài chân 2D = 539 px.
   Lớp phát lực (2D cho mọi khớp chạy cùng lúc nên đứng riêng sẽ rời rạc): LUC[id] = nén sâu lúc lấy đà, dừng nén một nhịp, rút ngắn đoạn ra đòn; TRE = hông đi trước, rồi ngực, bắp tay, cẳng tay, kiếm. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x)), PX = 539;
const eul = (a, b, c) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ'));
const J = await (await fetch('dong_that/don_2d.json')).json(), { DUNG, THE } = J; export const HAI = J.DONG;
const TRE = { hong: .034, nguc: .018, bap: 0, cang: -.008, kiem: -.016, tudo: -.030 };   // giây 2D, sớm + / trễ -
// phat: [bắt đầu bung, hết bung] giây 2D; nhanh: rút đoạn đó còn mấy phần; nen: thời gian ghì lại trước khi bung; ghi: chỗ ghì thêm [giây, bao lâu, nửa rộng]
// da: [giữa lúc chỉnh, nửa rộng, { khoá 2D: cộng thêm }]; day: nhân độ trễ nối đuôi giữa các khớp; nghieng: vai nghiêng theo độ vặn; tudo: tay trái giữ mấy phần biên độ quanh [bắp, cẳng]; lang: lún rồi lắng sau khi chạm [giây, độ lún px]
// vong: kiếm quét sát đất lúc thu thì lượn ra ngoài hông
// nghiengTay: [độ, bắt đầu vào, vào hẳn, bắt đầu ra, ra hẳn]: ngả mặt phẳng vung của tay kiếm sang phải (0 = bổ dọc, 90 = quét ngang), vì 2D ép mọi đường kiếm vào một mặt phẳng
const TUDO = [.40, .34, 96, 50];   // tay trái: mặc định cho mọi đòn (góp ý 2 lần: tay sau đừng vung quá)
// Lướt chém đặt khung riêng cho 3D (bản 2D chỉ trượt tới): cúi, dồn trọng tâm lên chân trước, đạp chân trước phi thân, chém trên không, chân sau tiếp đất rồi chân kiếm bước dài hãm lại.
// [giây, hông tới (px), cao hông, chân phải [tới, cao, nhấc gót], chân trái [..], thân, lưng, đầu, xoay, bắp, cẳng, kiếm]; gx = gy = 0 nên bàn chân đang đạp không trượt
function phiThan() { return [
  [0, 0, 506, [170, 0, 0], [-160, 0, 0], 5, 6, -8, 0, 102, 30, -72],
  [.13, 62, 400, [170, 0, 0], [-160, 0, 16], 16, 20, -24, -.5, 135, 110, -30],
  [.25, 135, 312, [170, 0, 0], [-160, 0, 36], 24, 30, -36, -.95, 166, 154, -10],
  [.31, 150, 306, [170, 0, 4], [-150, 6, 42], 25, 30, -36, -1, 168, 158, -10],
  [.40, 400, 405, [170, 0, 56], [260, 150, 30], 34, 16, -34, -1, 170, 160, -10],
  [.50, 730, 545, [380, 270, 72], [930, 235, 20], 28, 4, -22, -1, 168, 160, -10],
  [.555, 905, 520, [580, 265, 66], [1090, 110, 8], 24, 10, -22, -.55, 140, 128, -12],
  [.61, 1070, 440, [840, 200, 48], [1110, 0, 0], 18, 22, -26, .6, 10, -14, -14],
  [.65, 1170, 380, [1130, 110, 24], [1110, 0, 12], 14, 28, -26, .92, -14, -40, -16],
  [.73, 1300, 300, [1500, 0, 0], [1110, 0, 40], 10, 32, -26, 1, -18, -46, -16],
  [.85, 1322, 288, [1500, 0, 0], [1110, 0, 42], 9, 30, -26, .95, -14, -40, -16],
  [1.0, 1325, 370, [1500, 0, 0], [1150, 20, 30], 7, 18, -16, .5, 60, 10, -40],
  [1.24, 1330, 506, [1500, 0, 0], [1170, 0, 0], 5, 6, -8, 0, 102, 30, -72],
].map(([t, h, cao, R, T, than, sp, hd, xoay, au, af, sw]) => [t, { dx: h, dy: 493 - cao, gx: 0, gy: 0, xx: 640 + R[0], xy: 1148 - R[1], xa: R[2], nx: 640 + T[0], ny: 1148 - T[1], na: T[2], than, sp, hd, xoay, au, af, sw, vet: 0 }, 'tron']); }
const LUC = {
  kd_dam_giua: { phat: [.24, .37], nhanh: .62, nen: .07, day: 1.3, nghieng: 5, tudo: [.36, .32, 98, 48], da: [[.24, .13, { dx: -34, dy: 26, xoay: -.45 }]] },
  kd_nhay_bo: { phat: [.49, .63], nhanh: .72, nen: .06, ghi: [[.15, .11, .03]], day: 2, nghieng: 10, lang: [.655, 20], da: [
    [.15, .13, { dx: -40, dy: 104, sp: 30, hd: -20, au: 92, af: 98, sw: -40, bu: 88, bf: 122, xoay: -.5, na: 24 }],   // nén: gập hông gối, hai tay đánh ra sau
    [.285, .09, { sp: -8, bu: -44, bf: -34 }],                                                              // bật: hai tay kéo người lên
    [.46, .14, { sp: -13, hd: 8, xoay: -.55, af: -16, ny: -62, na: 26, nx: -22, xy: -44, xx: -14 }],          // trên không: ưỡn cánh cung, co chân
    [.68, .10, { sp: 9, dy: 14 }]] },                                                                        // gập người theo kiếm
  kd_nhay_hat: { vong: true, phat: [.25, .42], nhanh: .72, nen: .10, day: 1.7, nghieng: 9, lang: [.80, 12], nghiengTay: [26, .08, .2, .6, .85], da: [
    [.20, .13, { dx: -26, dy: 58, sp: 12, hd: -10, xoay: -.45, na: 20 }],                                    // nén, kiếm giấu sau hông
    [.50, .15, { sp: -13, hd: 6, xoay: .3, ny: -58, na: 22, nx: -34, au: -10, af: -14 }]] },                 // bật hết người theo kiếm, chân sau đá ra
  kd_luot_chem: { vong: true, phat: [.53, .63], nhanh: .72, nen: .02, ghi: [[.27, .08, .03]], day: 1.6, nghieng: 8, nghiengTay: [66, .06, .22, .98, 1.16], moc: [.27, .84], k: phiThan() },
};
for (const id in LUC) if (LUC[id].k && HAI[id]) HAI[id] = { ...HAI[id], k: LUC[id].k, moc: LUC[id].moc };   // đòn đặt khung riêng
const EM = { thang: t => t, muot: em, vao: t => t ** 3, ra: t => 1 - (1 - t) ** 3 };
const day = o => ({ ...(Object.keys(o).every(k => k === 'gx') ? DUNG : THE), ...o });
function tai(k, t) {   // như tai() + cong() trong xuong2_dong.js
  const n = k.length; if (t <= 0) return day(k[0][1]); let i = 1; while (i < n && t > k[i][0]) i++; if (i >= n) return day(k[n - 1][1]);
  const P = j => day(k[kep(j, 0, n - 1)][1]), a = P(i - 1), b = P(i), h = k[i][0] - k[i - 1][0], u = (t - k[i - 1][0]) / h, r = {};
  if (k[i][2] !== 'tron') { const e = EM[k[i][2] || 'thang'](u); for (const q in THE) r[q] = a[q] + (b[q] - a[q]) * e; return r; }
  const a0 = P(i - 2), b1 = P(i + 1), h0 = i > 1 ? k[i - 1][0] - k[i - 2][0] : 0, h1 = i < n - 1 ? k[i + 1][0] - k[i][0] : 0, doc = (x, y, z, p, q) => { if (!p || !q) return 0; const s = (y - x) / p, w = (z - y) / q; return s * w <= 0 ? 0 : Math.sign(s) * Math.min(Math.abs(s + w) / 2, 3 * Math.abs(s), 3 * Math.abs(w)); };
  for (const q in THE) { const m0 = doc(a0[q], a[q], b[q], h0, h), m1 = doc(a[q], b[q], b1[q], h, h1); r[q] = (2 * u ** 3 - 3 * u * u + 1) * a[q] + (u ** 3 - 2 * u * u + u) * h * m0 + (3 * u * u - 2 * u ** 3) * b[q] + (u ** 3 - u * u) * h * m1; }
  return r;
}
// bảng giây 3D -> giây 2D
const BANG = {}; function bang(id) { if (BANG[id]) return BANG[id]; const D = HAI[id], L = LUC[id] || {}, T = D.k[D.k.length - 1][0], [p0, p1] = L.phat || [0, 0], het = (D.moc || [0, T])[1], r = [0], N = 400, h = T / N;
  for (let i = 1; i <= N; i++) { const s = (i - .5) * h, bung = em((s - p0 + .012) / .024) * (1 - em((s - p1) / .05)); let c = 1 + ((L.nhanh || 1) - 1) * bung - .12 * em((s - het) / .1); c += (L.nen || 0) * Math.exp(-(((s - p0 + .018) / .014) ** 2)) / (.014 * Math.sqrt(Math.PI)); for (const [g, l, w] of L.ghi || []) c += l * Math.exp(-(((s - g) / w) ** 2)) / (w * Math.sqrt(Math.PI)); r.push(r[i - 1] + c * h); } return BANG[id] = { r, h, dai: r[N] }; }
const KIEU = { nam: { nhip: 1, buoc: 1 }, nu: { nhip: .95, buoc: .95 } };
export const dai2 = (id, ai) => (bang(id).dai + .45) * KIEU[ai].nhip;
export function giay2(id, ai, t) { const { r, h } = bang(id); t /= KIEU[ai].nhip; if (t >= r[r.length - 1]) return (r.length - 1) * h; let a = 0, b = r.length - 1; while (b - a > 1) { const m = (a + b) >> 1; r[m] <= t ? a = m : b = m; } return (a + (t - r[a]) / (r[b] - r[a])) * h; }
export function khung2(id, nv, t) {
  const D = HAI[id], L = LUC[id] || {}, K = KIEU[nv.ai], g = giay2(id, nv.ai, t), k = D.k;
  // lấy mẫu quanh giây cần để hết góc gãy ở mốc 'thang', cộng phần nén thêm
  const lay = tre => { const r = {}, s0 = g + tre, W = [[-.012, .25], [0, .5], [.012, .25]]; for (const [d, w] of W) { const p = tai(k, s0 + d); for (const q in p) r[q] = (r[q] || 0) + p[q] * w; } for (const [c, w, o] of L.da || []) { const m = Math.max(0, 1 - ((s0 - c) / w) ** 2) ** 2; for (const q in o) r[q] += o[q] * m; }
    if (L.lang && s0 > L.lang[0]) { const x = s0 - L.lang[0], m = Math.exp(-x * 9) * Math.sin(x * 26); r.dy += L.lang[1] * m; r.sp += L.lang[1] * .22 * m; r.af += L.lang[1] * .3 * m; } { const [a, b, ga, gb] = L.tudo || TUDO; r.bu = ga + (r.bu - ga) * a; r.bf = gb + (r.bf - gb) * b; } return r; };
  const z = L.day || 1, p = lay(0), h = lay(TRE.hong * z), n = lay(TRE.nguc * z), c = lay(TRE.cang * z), s = lay(TRE.kiem * z), l = lay(TRE.tudo * z), lb = lay(TRE.tudo * z - .014 * z), dau = lay(-.012 * z), ng = L.nghieng || 3, B = K.buoc;
  const yh = 12 + 30 * h.xoay, yn = 8 + 50 * n.xoay, qh = eul(h.than + h.sp * .25, yh, ng * .45 * h.xoay), qn = eul(n.than + n.sp, yn, -ng * n.xoay), qd = eul(kep(dau.than + dau.sp + dau.hd, -14, 22), kep(yn * .15, -10, 10), 0);
  const hong = V3(.02 * h.xoay, (1148 - 655 - p.dy - p.gy) / PX, (p.dx + p.gx) / PX * B), dat = -p.gy / PX;
  const chan = (x, y, na, sg, yaw, nt) => { const got = na * RAD, z = V3(sg * .13, 0, (x + p.gx - 640) / PX * B); z.y = Math.max((1148 - y) / PX + dat, Math.sin(Math.max(0, got)) * .16); const w = yaw * RAD; return { p: z, yaw: w, chuc: got, goi: V3(Math.sin(w), 0, Math.cos(w)).lerp(V3(0, 0, 1).applyQuaternion(qh), .35).add(V3(sg * .12, 0, 0)) }; };
  const tia = (a, ngang) => V3(ngang, -Math.sin(a * RAD) * Math.sqrt(1 - ngang * ngang), Math.cos(a * RAD) * Math.sqrt(1 - ngang * ngang)), lui = a => -Math.cos(a * RAD);   // góc 2D (0 trước, 90 xuống) -> hướng 3D, ngang = thành phần trái (+)
  const vuon = Math.max(0, Math.cos(p.au * RAD) * Math.cos(c.af * RAD)) * (Math.cos(p.au * RAD) > 0 ? 1 : 0);   // tay kiếm vươn ra trước tới đâu: càng vươn càng về đường giữa
  const tay = { Right: { u: tia(p.au, -.26 + .34 * vuon), v: tia(c.af, .06 + .06 * vuon), l: V3(0, 0, 1), song: tia(c.af - 90, 0), goc: kep(-s.sw, 8, 120), vong: L.vong },
    Left: { u: tia(l.bu, .34 + .10 * lui(l.bu)), v: tia(lb.bf, .42 * lui(lb.bf)), l: V3(-.8, -.4, .2) } };
  if (L.nghiengTay) { const [d, a, b, x, y] = L.nghiengTay, w = d * RAD * em((g - a) / (b - a)) * (1 - em((g - x) / (y - x))), Z = V3(0, 0, 1); for (const i of ['u', 'v', 'song']) tay.Right[i].applyAxisAngle(Z, -w); }
  return { hong, qh, qn, qd, tay, vay: 1, bat: p.vet > .02 || (g > (L.phat || [9])[0] && g < (D.moc || [0, 0])[1]) ? 1 : 0, na: { Right: .85, Left: .3 },
    chan: { Left: chan(p.nx, p.ny, p.na, 1, 48 - 26 * em(p.na / 30) + 10 * h.xoay * (1 - em(p.na / 10)) * 0, p.nt), Right: chan(p.xx, p.xy, p.xa, -1, -8, p.xt) } };
}
