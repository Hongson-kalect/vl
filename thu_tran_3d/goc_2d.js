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
// Lướt chém đặt khung riêng cho 3D (bản 2D chỉ trượt tới): cúi, dồn trọng tâm lên chân trước, đạp chân trước phi thân, chân trái tiếp đất đúng lúc chém và giữ một nhịp, rồi chân phải mới bước lên về thế đứng.
// [giây, hông tới (px), cao hông, chân phải [tới, cao, nhấc gót], chân trái [..], thân, lưng, đầu, xoay, bắp, cẳng, kiếm]; gx = gy = 0 nên bàn chân đang đạp không trượt
function phiThan() { return [
  [0, 0, 506, [170, 0, 0], [-160, 0, 0], 5, 6, -8, 0, 102, 30, -72],
  [.13, 62, 400, [170, 0, 0], [-160, 0, 16], 16, 20, -24, -.5, 135, 110, -30],
  [.25, 135, 312, [170, 0, 0], [-160, 0, 36], 24, 30, -36, -.95, 166, 154, -10],
  [.31, 150, 306, [170, 0, 4], [-150, 6, 42], 25, 30, -36, -1, 168, 158, -10],
  [.40, 400, 405, [170, 0, 56], [260, 150, 30], 34, 16, -34, -1, 170, 160, -10],
  [.50, 730, 545, [380, 270, 72], [930, 235, 20], 28, 4, -22, -1, 168, 160, -10],
  [.555, 905, 520, [580, 265, 66], [1090, 110, 8], 24, 10, -22, -.55, 140, 128, -12],
  [.61, 1015, 425, [700, 215, 60], [1110, 0, 0], 20, 22, -26, .6, 10, -14, -14],
  [.67, 1050, 345, [735, 70, 52], [1110, 0, 0], 16, 30, -26, .92, -14, -40, -16],
  [.74, 1062, 312, [745, 0, 46], [1110, 0, 0], 13, 33, -26, 1, -18, -46, -16],
  [.90, 1068, 306, [745, 0, 48], [1110, 0, 0], 12, 31, -26, .95, -14, -40, -16],
  [1.03, 1140, 415, [960, 80, 34], [1110, 0, 6], 9, 18, -16, .5, 50, 0, -36],
  [1.17, 1245, 490, [1400, 40, -6], [1110, 0, 14], 6, 9, -10, .1, 95, 26, -66],
  [1.27, 1270, 506, [1440, 0, 0], [1110, 0, 0], 5, 6, -8, 0, 102, 30, -72],
].map(([t, h, cao, R, T, than, sp, hd, xoay, au, af, sw]) => [t, { dx: h, dy: 493 - cao, gx: 0, gy: 0, xx: 640 + R[0], xy: 1148 - R[1], xa: R[2], nx: 640 + T[0], ny: 1148 - T[1], na: T[2], than, sp, hd, xoay, au, af, sw, vet: 0 }, 'tron']); }
// giữ chân, hông, thân của bản 2D, chỉ đặt lại tay kiếm: { giây: [bắp, cẳng, kiếm] }
const suaTay = (id, o) => HAI[id].k.map(([t, v, ...e]) => o[t] ? [t, { ...v, au: o[t][0], af: o[t][1], sw: o[t][2] }, ...e] : [t, v, ...e]);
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
  kd_luot_chem: { vong: true, phat: [.53, .63], nhanh: .72, nen: .02, ghi: [[.27, .08, .03]], day: 1.6, nghieng: 8, nghiengTay: [66, .06, .22, .96, 1.18], moc: [.27, .84], quayTrai: [12, .42, .56, .98, 1.22], k: phiThan() },
  kd_cheo_xuong: { vong: true, k: suaTay('kd_cheo_xuong', { .075: [40, -50, -80], .15: [-50, -125, -50], .24: [-88, -158, -22], .3: [-88, -158, -24], .345: [-62, -124, -40], .39: [16, -12, -22], .45: [74, 66, -10], .52: [92, 92, -14], .58: [100, 100, -14] }),   // 2D kẹp khuỷu nên cung chém hẹp: giơ cao quá vai rồi mới bổ
    phat: [.29, .46], nhanh: .60, nen: .08, day: 1.6, nghieng: 9, nghiengTay: [-38, .06, .22, .66, .86], da: [   // số âm: từ vai phải chéo xuống hông trái
    [.21, .13, { dx: -14, dy: 36, sp: -9, hd: 5, xoay: -.3 }],                                               // ưỡn, kiếm sau vai phải
    [.50, .13, { dx: 18, dy: 48, sp: 14, xoay: .25 }]] },                                                     // gập người đè theo kiếm
  kd_quet_giua: { vong: true, phat: [.27, .42], nhanh: .72, nen: .08, day: 1.5, nghieng: 6, nghiengTay: [74, .06, .22, .66, .92], da: [
    [.22, .14, { dx: -14, dy: 26, sp: 8, hd: -5, xoay: -.3 }],                                               // vặn hẳn người ra sau, hạ hông
    [.47, .15, { dy: 16, au: -24, af: -32, xoay: .3 }]] },                                                   // quét hết sang trái
};
for (const id in LUC) if (LUC[id].k && HAI[id]) HAI[id] = { ...HAI[id], k: LUC[id].k, moc: LUC[id].moc || HAI[id].moc };   // đòn đặt khung riêng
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
export const dai2 = (id, ai) => NOI[id] ? lichNoi(id, ai).dai : (bang(id).dai + .45) * KIEU[ai].nhip;
export function giay2(id, ai, t) { const { r, h } = bang(id); t /= KIEU[ai].nhip; if (t >= r[r.length - 1]) return (r.length - 1) * h; let a = 0, b = r.length - 1; while (b - a > 1) { const m = (a + b) >> 1; r[m] <= t ? a = m : b = m; } return (a + (t - r[a]) / (r[b] - r[a])) * h; }
export function khung2(id, nv, t) {
  if (NOI[id]) return khungNoi(id, nv, t);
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
  let trai = 48 - 26 * em(p.na / 30); if (L.quayTrai) { const [d, a, b, x, y] = L.quayTrai; trai += (d - trai) * em((g - a) / (b - a)) * (1 - em((g - x) / (y - x))); }   // quayTrai: chân trái đứng trước thì mũi chân hướng tới
  return { hong, qh, qn, qd, tay, vay: 1, bat: p.vet > .02 || (g > (L.phat || [9])[0] && g < (D.moc || [0, 0])[1]) ? 1 : 0, na: { Right: .85, Left: .3 },
    chan: { Left: chan(p.nx, p.ny, p.na, 1, trai, p.nt), Right: chan(p.xx, p.xy, p.xa, -1, -8, p.xt) } };
}
// ---- nối đòn: từ cuối đòn trước đi thẳng vào thế lấy đà của đòn sau, không về thế thủ
// CUA[id] = [vào: giây 2D lúc đã vào thế nén, ra: giây 2D lúc đánh xong (hai chân đã chạm đất), chân nào giữ nguyên chỗ khi nối tiếp]
const CUA = { kd_dam_giua: [.19, .47, 'Right'], kd_nhay_bo: [.12, .75, 'Right'], kd_nhay_hat: [.18, .90, 'Right'], kd_luot_chem: [.22, .86, 'Left'], kd_cheo_xuong: [.235, .56, 'Right'], kd_quet_giua: [.245, .54, 'Right'] };
// ngắt trên không: đòn nhảy RỜI được trong khoảng [từ, tới] giây 2D (đã đánh xong, còn ở cao); đòn VÀO được trên không thì cắt đoạn đầu, bắt đầu từ [giây 2D vào, giây 2D chân chạm đất]
const KHONG_RA = { kd_nhay_hat: [.50, .70] }, KHONG_VAO = { kd_nhay_bo: [.44, .60], kd_cheo_xuong: [.25, .43], kd_quet_giua: [.18, .38], kd_dam_giua: [.15, .34] };
export const NOI = {
  noi_1: { ten: 'Nối: nhảy bổ, nhảy chém lên, lướt chém', chuoi: ['kd_nhay_bo', 'kd_nhay_hat', 'kd_luot_chem'] },
  noi_2: { ten: 'Nối: đâm giữa, nhảy bổ, lướt chém', chuoi: ['kd_dam_giua', 'kd_nhay_bo', 'kd_luot_chem'] },
  noi_3: { ten: 'Nối: lướt chém, đâm giữa, nhảy chém lên', chuoi: ['kd_luot_chem', 'kd_dam_giua', 'kd_nhay_hat'] },
  noi_4: { ten: 'Nối: chéo xuống, quét ngang, lướt chém', chuoi: ['kd_cheo_xuong', 'kd_quet_giua', 'kd_luot_chem'] },
  noi_6: { ten: 'Trên không: nhảy chém lên, bổ xuống luôn', chuoi: ['kd_nhay_hat', 'kd_nhay_bo'] },
  noi_7: { ten: 'Trên không: nhảy chém lên, chém chéo luôn', chuoi: ['kd_nhay_hat', 'kd_cheo_xuong'] },
  noi_8: { ten: 'Trên không: nhảy chém lên, quét ngang luôn', chuoi: ['kd_nhay_hat', 'kd_quet_giua'] },
  noi_9: { ten: 'Trên không: nhảy chém lên, đâm luôn', chuoi: ['kd_nhay_hat', 'kd_dam_giua'] },
  noi_5: { ten: 'Nối: quét ngang, chéo xuống, nhảy chém lên, nhảy bổ', chuoi: ['kd_quet_giua', 'kd_cheo_xuong', 'kd_nhay_hat', 'kd_nhay_bo'] },
};
const giay3 = (id, ai, g) => { const { r, h } = bang(id), x = kep(g / h, 0, r.length - 1.001), i = Math.floor(x); return (r[i] + (r[i + 1] - r[i]) * (x - i)) * KIEU[ai].nhip; };   // ngược của giay2
const huongKiem = k => { const { v, song, goc } = k.tay.Right, d = v.clone().normalize(), c = song.clone().addScaledVector(d, -song.dot(d)).normalize(); return d.multiplyScalar(Math.cos(goc * RAD)).addScaledVector(c, Math.sin(goc * RAD)); };
export const lich = (id, ai) => NOI[id] ? lichNoi(id, ai).map(s => [s.id, +s.bd.toFixed(2), +s.tron.toFixed(2), Math.round(s.xa || 0), +s.z.toFixed(2)]) : 0;
const LICH = {};
// một chỗ nối: rời đòn T ở giây 3D u (tính trong đòn T) để vào đòn k
// { id, t0: giây 3D của đòn lúc bắt đầu, bd: lúc bắt đầu trên trục chung, tron: thời gian trộn vào, z: dời tới, xa: góc kiếm phải đi, a, b: khung hai đầu }
function moiNoi(T, k, ai, u) { const nv = { ai }, vao = giay3(k, ai, CUA[k][0]), a = khung2(T.id, nv, u), b = khung2(k, nv, vao), ch = CUA[T.id][2], xa = huongKiem(a).angleTo(huongKiem(b)) / RAD, U = a.tay.Right.u, N = b.tay.Right.u, nang = N.y / N.length() > .4 && U.angleTo(N) > 100 * RAD, tron = .13 + .13 * kep(xa / 180, 0, 1) + (nang ? .05 : 0);   // kiếm càng xa chỗ cần tới thì nhịp đưa kiếm càng dài
  return { id: k, t0: vao - tron, bd: T.bd + u - T.t0, tron, z: T.z + a.chan[ch].p.z - b.chan[ch].p.z, xa, a, b, nang }; }
// như moiNoi nhưng đang trên không: nối theo hông, độ cao còn dư rơi dần về 0 đúng lúc đòn mới chạm đất (giữ vận tốc rơi sẵn có)
function moiNoiKhong(T, k, ai, u) { const nv = { ai }, t0 = giay3(k, ai, KHONG_VAO[k][0]), a = khung2(T.id, nv, u), a1 = khung2(T.id, nv, u + .02), b = khung2(k, nv, t0), xa = huongKiem(a).angleTo(huongKiem(b)) / RAD, h0 = Math.max(0, a.hong.y - b.hong.y), v0 = (a1.hong.y - a.hong.y) / .02;
  const roi = Math.max(giay3(k, ai, KHONG_VAO[k][1]) - t0, .17), tron = Math.min(.15, .09 + .07 * kep(xa / 180, 0, 1));
  return { id: k, t0, bd: T.bd + u - T.t0, tron, z: T.z + a.hong.z - b.hong.z, xa, a, b, khong: true, roi, lun: kep((2 * h0 / roi + v0) * .85 / 13, .04, .24), cao: x => x >= roi ? 0 : kep(h0 + v0 * x - (h0 + v0 * roi) * (x / roi) ** 2, 0, 9) }; }
// rời đòn T sang k được chưa: trả đoạn nối, hoặc null nếu phải chờ
function thuNoi(T, k, ai, u, gap) { const R = KHONG_RA[T.id], ra = giay3(T.id, ai, CUA[T.id][1]); if (R && KHONG_VAO[k]) { const r0 = giay3(T.id, ai, R[0]), r1 = giay3(T.id, ai, R[1]); if (gap) return moiNoiKhong(T, k, ai, r0); if (u < r0) return null; if (u <= r1) return moiNoiKhong(T, k, ai, u); } if (gap) return moiNoi(T, k, ai, ra); return u < ra ? null : moiNoi(T, k, ai, u); }
function lichNoi(id, ai) {
  if (LICH[id + ai]) return LICH[id + ai]; const C = NOI[id].chuoi, r = [{ id: C[0], t0: 0, bd: 0, tron: 0, z: 0 }];
  for (const k of C.slice(1)) { const T = r[r.length - 1]; r.push(thuNoi(T, k, ai, 0, true)); }
  const c = r[r.length - 1]; r.dai = c.bd + dai2(c.id, ai) - c.t0; return LICH[id + ai] = r;
}
// ---- nối theo nút bấm: bam(đòn) lúc nào cũng được. Đang đánh thì xếp chờ tới lúc đánh xong; đang thu về thì rời ngay; đứng thủ thì đánh từ đầu
export const DON_NOI = Object.keys(CUA);
export function dienDon(ai, toiDa = 2) {
  const S = [], cho = []; let t = 0; const cuoi = () => S[S.length - 1], u = () => cuoi().t0 + t - cuoi().bd, het = () => !S.length || u() >= bang(cuoi().id).dai * KIEU[ai].nhip;
  function vao() { if (!cho.length) return; if (het()) { let z = 0; if (S.length) { const T = cuoi(), a = khung2(T.id, { ai }, 1e3), b = khung2(cho[0], { ai }, 0); z = T.z + a.chan.Right.p.z - b.chan.Right.p.z; } S.push({ id: cho.shift(), t0: 0, bd: t, tron: 0, z }); }
    else { const m = thuNoi(cuoi(), cho[0], ai, u()); if (!m) return; cho.shift(); S.push(m); } if (S.length > 4) S.shift(); }
  return { bam(k) { if (cho.length >= toiDa) cho.pop(); cho.push(k); }, buoc(d) { t += d; vao(); }, xoaCho() { cho.length = 0; }, cho, get dang() { return het() ? null : cuoi().id; }, get noi() { return S.length && cuoi().tron && t - cuoi().bd < cuoi().tron ? cuoi() : null; }, get t() { return t; },
    khung: (nv, lui = 0) => { if (S.length && t - lui >= S[0].bd) return khungChuoi(S, nv, t - lui); const k = khung2(DON_NOI[0], nv, 0); if (S.length) doi(k, S[0].z); k.tay.Right.vong = true; k.bat = 0; return k; } };
}
const doi = (k, z) => { k.hong.z += z; for (const s in k.chan) k.chan[s].p.z += z; return k; };
const quay = (a, b, w) => { const A = a.clone().normalize(), B = b.clone().normalize(); return A.applyQuaternion(new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(A, B), w)); };
const khungNoi = (id, nv, t) => khungChuoi(lichNoi(id, nv.ai), nv, t);
// tay phải đi từ dưới lên quá đầu (gần nửa vòng): nâng qua phía trước mặt, nếu không thì hướng vòng nhập nhằng và kiếm lật
const QUA = { u: V3(0, -.1, 1).normalize(), v: V3(0, .57, .82), song: V3(0, .82, -.57) }, quayQua = (a, m, b, w) => quay(quay(a, m, w), quay(m, b, w), w);
// đòn dưới đất mà đánh từ trên không (khong) thì đáp xuống phải lún
function khungChuoi(S, nv, t) {
  let i = S.length - 1; while (i && t < S[i].bd) i--; const s = S[i], x = t - s.bd, kh = (o, u) => { const k = doi(khung2(o.id, nv, Math.max(0, u)), o.z); k.tay.Right.vong = true; const c = o.khong ? o.cao(t - o.bd) : 0; if (c) { k.hong.y += c; for (const q in k.chan) { k.chan[q].p.y += c; k.chan[q].chuc += kep(c * 1.4, 0, .5); } } else if (o.khong && o.id !== 'kd_nhay_bo') { const y = t - o.bd - o.roi; if (y < .5) k.hong.y -= o.lun * Math.exp(-y * 9) * Math.sin(Math.min(y * 13, Math.PI)); } return k; }, b = kh(s, s.t0 + x); if (x >= s.tron) return b;
  const T = S[i - 1], a = kh(T, T.t0 + t - T.bd), w = em(x / s.tron), wt = em(x / s.tron * 1.08 - .08), r = { ...b, chan: {}, tay: {} };   // thân đi trước, tay theo sau
  r.hong = a.hong.clone().lerp(b.hong, w); for (const q of ['qh', 'qn', 'qd']) r[q] = a[q].clone().slerp(b[q], w);
  for (const c of ['Left', 'Right']) { const A = a.tay[c], B = b.tay[c], di = q => s.nang && c === 'Right' ? quayQua(A[q], QUA[q], B[q], wt) : quay(A[q], B[q], wt), o = r.tay[c] = { u: di('u'), v: di('v'), l: A.l.clone().lerp(B.l, wt) }; if (A.song) { o.song = di('song'); o.goc = A.goc + (B.goc - A.goc) * wt; o.vong = true; }
    // chân: đi từ chỗ đứng cuối đòn trước tới chỗ đứng đầu đòn sau; xa hơn 3 cm thì nhấc lên bước, không kéo lê
    if (s.khong) { const P = a.chan[c], N = b.chan[c], e = em(x / s.tron); r.chan[c] = { p: P.p.clone().lerp(N.p, e), yaw: P.yaw + (N.yaw - P.yaw) * e, chuc: P.chuc + (N.chuc - P.chuc) * e, goi: P.goi.clone().lerp(N.goi, e) }; continue; }
    const P = s.a.chan[c], N = s.b.chan[c], p0 = P.p.clone(); p0.z += T.z; const p1 = N.p.clone(); p1.z += s.z; const cach = Math.hypot(p1.x - p0.x, p1.z - p0.z), e = em(x / s.tron), tr = (m, n) => m + (n - m) * e; const p = p0.clone().lerp(p1, e); p.y += Math.sin(Math.PI * e) * kep((cach - .03) * .35, 0, .13);
    r.chan[c] = { p, yaw: tr(P.yaw, N.yaw), chuc: tr(P.chuc, N.chuc) + Math.sin(Math.PI * e) * kep(cach, 0, .4), goi: a.chan[c].goi.clone().lerp(b.chan[c].goi, e) }; }
  r.bat = s.khong ? b.bat : 0; return r;
}
