/* Chuyển động tác 2D (nhìn ngang, xuong2n/dong_tac.json) sang người 3D. khung2(id, nv, t) -> khung cho nv.giai.
   2D cho: góc khớp trong mặt phẳng dọc, hai cổ chân, hông, độ vặn thân (xoay), góc kiếm. Chiều sâu dựng thêm: vặn hông / ngực thật theo xoay, chân rộng ngang, khuỷu mở.
   Tay kiếm + chân trước (cx, vẽ gần người xem) = bên PHẢI. Độ dài chân 2D = 539 px.
   Lớp phát lực (2D cho mọi khớp chạy cùng lúc nên đứng riêng sẽ rời rạc): LUC[id] = nén sâu lúc lấy đà, dừng nén một nhịp, rút ngắn đoạn ra đòn; TRE = hông đi trước, rồi ngực, bắp tay, cẳng tay, kiếm. */
import * as THREE from 'three'; import { NGA, tronKhung as tronNga, DAY, DOI_DAY, NGA_RA, khungNga, banF, banFt, khungBoChay, BO_CHAY } from './goc_nga.js';
import { TRAI, TRO, laoQuet, thanXoay, vongXoay } from './goc_trai.js'; import { CHIEU } from './goc_chieu.js'; import { DAM_KIEM } from './goc_kiem_c.js'; import { DAO, lucDao } from './goc_dao.js'; import { RIENG, khungRieng } from './goc_dao_rieng.js'; import { CANDAI, khungCanDai, theCan, tronCan, tronRoi } from './goc_can_dai.js'; import { VK } from './goc_vukhi.js'; import { tranh } from './goc_tranh.js'; import { nang, theVac, thoVac } from './goc_nang.js'; import { DI, khungDi } from './goc_di.js'; import { QUYEN, khungQuyen, thuQuyen, boKiem } from './goc_quyen.js';
const V3 = (...a) => new THREE.Vector3(...a), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x)), PX = 539;
const eul = (a, b, c) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ'));
import { NGAN, khungNgan } from './goc_ngan.js'; import { NAM_BI } from './goc_vat.js';
const J = await (await fetch('dong_that/don_2d.json')).json(), { THE } = J; export const HAI = J.DONG;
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
// Né lùi đặt khung riêng (bản 2D bắt đầu từ thế khác): nhún, đạp chân trước, bật lùi sát đất, chân sau chạm trước
const neLui = () => [
  [0, {}], [.10, { dx: 24, dy: 74, sp: 15, hd: -13, na: 8 }], [.16, { dx: -34, dy: 8, gx: -34, sp: 2, hd: -4, nx: 470, ny: 1104, na: 16, xx: 866, xa: 30 }],
  [.24, { dx: -30, dy: -22, gx: -210, gy: -66, sp: -7, hd: 2, nx: 462, ny: 1106, na: 24, xx: 792, xy: 1098, xa: 30 }], [.32, { dx: -34, dy: 4, gx: -372, gy: -40, sp: 0, hd: -3, nx: 446, ny: 1116, na: 26, xx: 770, xy: 1076, xa: 12 }],
  [.38, { dx: -50, dy: 62, gx: -420, sp: 10, hd: -10, na: 12, xx: 806, xy: 1122, xa: 4 }], [.46, { dx: -52, dy: 96, gx: -420, sp: 15, hd: -14, na: 8 }], [.62, { dx: -14, dy: 14, gx: -420, sp: 8, hd: -9 }], [.78, { gx: -420 }],
].map(([t, o]) => [t, { ...HAI.kd_dam_giua.k[0][1], ...o }, 'tron']);   // thế đứng gốc + phần đổi
// Lùi chém đặt khung riêng (bản 2D hông giật tới giật lui): nhún nhẹ, giơ kiếm lên vai phải, đạp chân trước bật lùi, chém chéo xuống lúc đang lùi, chân sau chạm rồi lắng
const luiChem = () => [
  [0, 0, 506, [170, 0, 0], [-160, 0, 0], 5, 6, -8, 0, 102, 30, -72], [0.045, 22, 440, [170, 0, 0], [-160, 0, 10], 7, 10, -10, -.45, 102, 30, -72], [0.09, 26, 402, [170, 0, 2], [-160, 0, 14], 8, 10, -10, -.75, 102, 30, -72],
  [0.145, -70, 462, [166, 0, 26], [-215, 55, 12], 4, 2, -4, -.55, 102, 30, -72], [0.205, -215, 482, [95, 46, 24], [-400, 52, 6], 6, 8, -8, .3, 102, 30, -72], [0.265, -300, 432, [-40, 30, 10], [-480, 0, 2], 8, 18, -12, .75, 102, 30, -72],
  [0.325, -330, 402, [-150, 0, 0], [-480, 0, 0], 9, 22, -14, .8, 102, 30, -72], [0.42, -334, 400, [-150, 0, 0], [-480, 0, 0], 8, 20, -14, .75, 102, 30, -72], [0.55, -326, 466, [-150, 0, 0], [-480, 0, 0], 6, 11, -10, .3, 102, 30, -72], [0.7, -320, 506, [-150, 0, 0], [-480, 0, 0], 5, 6, -8, 0, 102, 30, -72],
].map(([t, h, cao, R, T, than, sp, hd, xoay, au, af, sw]) => [t, { dx: h, dy: 493 - cao, gx: 0, gy: 0, xx: 640 + R[0], xy: 1148 - R[1], xa: R[2], nx: 640 + T[0], ny: 1148 - T[1], na: T[2], than, sp, hd, xoay, au, af, sw, vet: 0 }, 'tron']);
// tay3: tay kiếm đặt thẳng trong không gian, dùng khi góc nhìn ngang không tả được: w = [vào, vào hẳn, ra, ra hẳn], k = [giây, bắp [ngang, cao], cẳng [..], lưỡi [..]] độ; ngang: 0 trước, 90 phải, 180 sau, -90 trái
// đỡ: chân trước đứng nguyên, chân sau lùi nửa bước rồi về (bản 2D đi từ một thế đứng khác nên hai chân bị trượt)
const chanDo = k => { const C = { .05: [0, 440, 1118], .1: [22, 395, 1140], .63: [20, 425, 1122], .69: [-4, 462, 1124] }; return k.map(([t, v, ...e]) => [t, v.xx ? { ...v, xx: 810, xy: 1148, xoay: C[t] ? .08 : 0, dy: C[t] ? C[t][0] : v.dy, nx: C[t] ? C[t][1] : 395, ny: C[t] ? C[t][2] : 1148 } : v, ...e]); };
const LUC = {
  kd_dam_giua: { phat: [.24, .37], nhanh: .62, nen: .07, day: 1.3, nghieng: 5, tudo: [.36, .32, 98, 48], da: [[.24, .13, { dx: -34, dy: 26, xoay: -.45 }]] },
  kd_nhay_bo: { phat: [.49, .63], nhanh: .72, nen: .06, ghi: [[.15, .11, .03]], day: 2, nghieng: 10, lang: [.655, 20], da: [
    [.15, .13, { dx: -40, dy: 104, sp: 30, hd: -20, au: 92, af: 98, sw: -40, bu: 88, bf: 122, xoay: -.5, na: 24 }],   // nén: gập hông gối, hai tay đánh ra sau
    [.285, .09, { sp: -8, bu: -44, bf: -34 }],                                                              // bật: hai tay kéo người lên
    [.46, .14, { sp: -13, hd: 8, xoay: -.55, af: -16, ny: -62, na: 26, nx: -22, xy: -44, xx: -14 }],          // trên không: ưỡn cánh cung, co chân
    [.68, .10, { sp: 9, dy: 14 }]] },                                                                        // gập người theo kiếm
  kd_nhay_hat: {
    tay3: { w: [0.04, 0.14, 0.26, 0.37], k: [[0.1, 122, -58, 76, -42, 88, -10], [0.19, 156, -50, 96, -44, 134, -18], [0.26, 162, -46, 102, -42, 146, -24]] },   // co khuỷu lấy đà, duỗi dần khi vung
    vong: true, phat: [.25, .42], nhanh: .72, nen: .10, day: 1.7, nghieng: 9, lang: [.80, 12], nghiengTay: [26, .08, .2, .6, .85], da: [
    [.20, .13, { dx: -26, dy: 58, sp: 12, hd: -10, xoay: -.45, na: 20 }],                                    // nén, kiếm giấu sau hông
    [.50, .15, { sp: -13, hd: 6, xoay: .3, ny: -58, na: 22, nx: -34, au: -10, af: -14 }]] },                 // bật hết người theo kiếm, chân sau đá ra
  kd_luot_chem: {
    tay3: { w: [0.05, 0.2, 0.51, 0.6], k: [[0.11, 122, -58, 76, -42, 88, -10], [0.25, 156, -50, 96, -44, 134, -18], [0.51, 162, -46, 102, -42, 146, -24]] },   // co khuỷu lấy đà, duỗi dần khi vung
    vong: true, phat: [.53, .63], nhanh: .72, nen: .02, ghi: [[.27, .08, .03]], day: 1.6, nghieng: 8, nghiengTay: [66, .06, .22, .96, 1.18], moc: [.27, .84], quayTrai: [12, .42, .56, .98, 1.22], k: phiThan() },
  kd_cheo_xuong: { vong: true, k: suaTay('kd_cheo_xuong', { .075: [40, -50, -80], .15: [-50, -125, -50], .24: [-88, -158, -22], .3: [-88, -158, -24], .345: [-62, -124, -40], .39: [16, -12, -22], .45: [74, 66, -10], .52: [92, 92, -14], .58: [100, 100, -14] }),   // 2D kẹp khuỷu nên cung chém hẹp: giơ cao quá vai rồi mới bổ
    phat: [.29, .46], lay: .62, nhanh: .60, nen: .05, day: 1.6, nghieng: 9, nghiengTay: [-38, .06, .22, .66, .86], da: [   // số âm: từ vai phải chéo xuống hông trái
    [.21, .13, { dx: -14, dy: 36, sp: -9, hd: 5, xoay: -.3 }],                                               // ưỡn, kiếm sau vai phải
    [.50, .13, { dx: 18, dy: 48, sp: 14, xoay: .25 }]] },                                                     // gập người đè theo kiếm
  kd_quet_giua: { vong: true, k: laoQuet(-1), moc: [.25, .56], phat: [.27, .44], nhanh: .64, nen: .07, day: 1.5, nghieng: 7,   // co kiếm ra sau hông, phóng dài quét ngang, kiếm theo đà vòng ra sau vai trái
    tay3: { w: [.03, .13, .74, .96], k: [[.10, 115, -46, 74, -18, 84, 40], [.17, 140, -42, 84, -8, 124, 40], [.25, 154, -38, 92, -6, 162, 30], [.29, 148, -32, 92, -6, 162, 26], [.33, 118, -22, 80, -4, 132, 14], [.365, 72, -14, 50, -4, 80, 8], [.40, 26, -8, 14, -4, 22, 6], [.435, -10, -6, -22, 0, -36, 8], [.475, -32, -4, -50, 4, -84, 14], [.53, -45, -4, -70, 7, -120, 22], [.60, -50, -4, -78, 8, -132, 26], [.66, -46, -10, -70, 4, -114, 24], [.80, -14, -45, -32, -14, -32, 20]] } },
  // ---- đợt 10 đòn (2026-12-25)
  kd_bo: { vong: true, k: HAI.kd_bo.k.map(([t, v, ...e]) => [t, { ...v, ...({ .67: { au: 83, af: 52, sw: -28, dx: 84, dy: 52, xoay: .3 }, .74: { au: 87, af: 46, sw: -40, dx: 72, dy: 30, xoay: .2 }, .82: { au: 93, af: 39, sw: -54, dx: 46, dy: 8, xoay: .1 } })[t] }, ...e]), phat: [.27, .45], nhanh: .60, nen: .08, day: 1.7, nghieng: 5, lang: [.50, 9], nghiengTay: [-9, .06, .22, .66, .86], da: [
    [.21, .13, { dx: -12, dy: 34, sp: -11, hd: 6, au: -8, af: -12, xoay: -.2 }],                             // ưỡn ngực, kiếm sau gáy
    [.49, .13, { dx: 20, dy: 58, sp: 15, xoay: .15 }]] },                                                     // cả thân đổ theo kiếm
  kd_hat: {
    tay3: { w: [0.03, 0.14, 0.29, 0.4], k: [[0.09, 122, -58, 76, -42, 88, -10], [0.19, 156, -50, 96, -44, 134, -18], [0.29, 162, -46, 102, -42, 146, -24]] },   // co khuỷu lấy đà, duỗi dần khi vung
    vong: true, phat: [.28, .43], nhanh: .62, nen: .08, day: 1.7, nghieng: 6, nghiengTay: [14, .06, .22, .64, .86], da: [
    [.20, .13, { dx: -20, dy: 34, sp: 8, xoay: -.35, au: 42, af: 64, sw: 18 }],                              // hạ thấp, kiếm giấu sau hông
    [.50, .14, { dy: -14, sp: -9, hd: 5, xoay: .3, au: -46, af: -32, sw: 18, na: 10 }]] },                   // vươn hết người theo kiếm
  kd_cheo_len: {
    tay3: { w: [0.03, 0.14, 0.27, 0.385], k: [[0.09, 122, -58, 76, -42, 88, -10], [0.19, 156, -50, 96, -44, 134, -18], [0.27, 162, -46, 102, -42, 146, -24]] },   // co khuỷu lấy đà, duỗi dần khi vung
    vong: true, k: suaTay('kd_cheo_len', { .075: [130, 90, -40], .15: [158, 136, -12], .23: [172, 158, -12], .29: [150, 130, -12], .335: [88, 52, -14], .38: [16, -10, -14], .45: [-40, -64, -18], .52: [-56, -84, -22], .58: [-54, -82, -30] }),
    phat: [.26, .43], nhanh: .60, nen: .08, day: 1.6, nghieng: 9, nghiengTay: [44, .06, .22, .64, .88], da: [
    [.21, .13, { dx: -20, dy: 42, sp: 8, hd: -4 }],                                                          // vặn, hạ hông bên phải
    [.50, .14, { dy: -18, sp: -8, hd: 4, na: 8 }]] },                                                         // mở ngực, kiếm lên quá vai trái
  kd_dam_cao: { phat: [.22, .32], nhanh: .62, nen: .08, day: 1.3, nghieng: 5, tudo: [.36, .32, 98, 48], da: [
    [.20, .12, { dx: -26, dy: 34, xoay: -.25 }], [.36, .11, { dy: -8, au: -13, af: -13, xoay: .2 }]] },      // đâm chếch lên ngang mặt
  kd_dam_thap: { phat: [.25, .38], nhanh: .42, nen: .08, day: 1.3, nghieng: 5, tudo: [.36, .32, 98, 48], da: [[.22, .13, { dx: -26, dy: 10, xoay: -.2 }]] },
  // 2D cầm ngược kiếm; 3D giữ cầm xuôi: khuỷu giơ cao, mũi chúc xuống sẵn, rồi cả người dồn xuống
  kd_dam_cam: { phat: [.38, .49], nhanh: .44, nen: .09, day: 1.2, nghieng: 5, tudo: [.36, .32, 98, 48], lang: [.52, 9], da: [
    [.30, .14, { dx: -22, dy: -6, sp: -8, hd: 4, na: 14, xoay: .35 }], [.55, .16, { dy: -78, sp: -8 }]],     // vai dang ngang, khuỷu ngang vai, mũi kiếm chúc sẵn, rồi cả người dồn cắm xuống
    tay3: { w: [.03, .20, .74, .98], k: [[.10, 80, -30, 20, 5, 14, 20], [.20, 86, 2, -4, 22, 2, -22], [.30, 88, 16, -14, 30, 0, -48], [.38, 86, 16, -12, 30, 0, -52], [.43, 66, 2, -8, 8, 0, -52], [.48, 40, -8, -4, -14, 0, -50], [.54, 36, -12, -4, -18, 0, -49], [.64, 36, -12, -4, -18, 4, -47], [.73, 52, -30, -4, -16, 34, -30], [.82, 72, -48, -4, -8, 26, 6]] } },
  kd_quet_cao: { vong: true, phat: [.27, .45], nhanh: .66, nen: .08, day: 1.5, nghieng: 6, da: [[.22, .15, { dx: -12, dy: 58, sp: 12, xoay: -.25 }], [.50, .16, { dy: -14, sp: -6, xoay: .25 }]],   // lấy đà thấp dưới hông, quét chéo lên ngang đầu
    tay3: { w: [.03, .14, .70, .92], k: [[.08, 115, -56, 74, -38, 80, -4], [.16, 145, -52, 88, -42, 116, -10], [.24, 162, -46, 98, -40, 142, -20], [.30, 154, -44, 98, -38, 144, -20], [.345, 108, -34, 76, -24, 108, -4], [.39, 50, -12, 36, 0, 54, 14], [.42, 16, 0, 6, 8, 6, 24], [.46, -14, 10, -28, 18, -44, 30], [.53, -40, 16, -62, 25, -88, 30], [.62, -40, 15, -62, 23, -88, 28], [.75, -12, -35, -28, -2, -28, 24]] } },
  kd_quet_thap: { vong: true, phat: [.34, .53], nhanh: .66, nen: .09, day: 1.5, nghieng: 4, da: [[.25, .17, { dx: -10, dy: -62, sp: -8 }]],   // lấy đà ngang hông rồi mới hạ xuống quét sát đất
    tay3: { w: [.05, .18, .84, 1.08], k: [[.12, 112, -44, 72, -16, 82, 32], [.20, 142, -34, 76, -6, 116, 34], [.31, 160, -28, 82, -4, 150, 22], [.36, 150, -32, 84, -14, 148, 12], [.41, 104, -46, 70, -36, 104, -8], [.46, 46, -46, 32, -42, 48, -12], [.49, 16, -44, 6, -40, 6, -12], [.53, -14, -40, -28, -36, -44, -11], [.60, -38, -36, -60, -28, -86, -8], [.74, -38, -34, -60, -26, -86, -7], [.90, -8, -52, -18, -26, -18, 10]] } },
  // xoay trọn vòng ngược chiều kim đồng hồ (nhìn từ trên): trụ chân phải, chân trái bước vòng ra trước; trụ chân trái, chân phải bước vòng ra trước; tay kiếm kéo sau tới cuối vòng mới quét
  kd_xoay: { vong: true, k: thanXoay(-1), moc: [.26, .88], phat: [.62, .78], nhanh: .72, nen: .03, day: 1.5, nghieng: 7,
    tay3: { w: [.03, .14, 1.04, 1.28], k: [[.10, 115, -46, 72, -14, 80, 42], [.20, 140, -36, 78, -4, 124, 44], [.32, 124, -44, 66, 22, 128, 66], [.45, 116, -48, 56, 30, 120, 74], [.56, 128, -40, 70, 20, 136, 58], [.625, 146, -26, 88, 4, 154, 30], [.665, 112, -18, 76, 0, 124, 16], [.695, 62, -12, 44, -4, 66, 8], [.725, 20, -8, 8, -4, 0, 4], [.765, -14, -6, -30, -2, -58, 6], [.83, -44, -4, -68, 4, -112, 14], [.94, -52, -4, -80, 6, -132, 20], [1.04, -46, -10, -70, 2, -112, 20], [1.18, -10, -42, -26, -10, -26, 24]] },
    vongNguoi: vongXoay(-1) },
  kd_dam_khong: { phat: [.46, .56], nhanh: .54, nen: .08, day: 1.5, nghieng: 6, lang: [.66, 14], tudo: [.42, .36, 96, 46], da: [
    [.17, .14, { dx: -26, dy: 44, sp: 12, hd: -8, na: 18 }], [.40, .14, { sp: -10, hd: 6, xoay: -.1 }]] },     // nén sâu rồi bật; ưỡn, rút kiếm trên không
  // ---- đợt 3 (2026-12-25): bốn đòn kiếm cuối, đỡ, né, di chuyển
  kd_bo_dat: { vong: true, k: suaTay('kd_bo_dat', { .52: [64, 56, -14], .57: [70, 62, -12], .8: [70, 61, -12], 1.02: [84, 42, -36] }), phat: [.42, .56], nhanh: .56, nen: .11, day: 1.7, nghieng: 4, lang: [.58, 16], nghiengTay: [-6, .08, .28, .9, 1.1], da: [
    [.33, .18, { dx: -8, sp: -7, hd: 4, na: 16 }], [.62, .2, { dx: 26, sp: 8 }]] },                            // ưỡn hết cỡ, rồi cả thân gập theo nhát bổ
  // thúc chuôi: gập cổ tay cho lưỡi ngả ra sau vai, chuôi hướng tới địch; người lao theo
  kd_thuc_chuoi: { k: suaTay('kd_thuc_chuoi', { .06: [112, -8, -92], .061: [112, -8, -92], .14: [136, -40, -112], .2: [144, -44, -116], .222: [142, -43, -116], .255: [84, -34, -118], .295: [14, -24, -120], .31: [2, -20, -120], .35: [-2, -18, -120], .43: [6, -20, -118], .55: [70, 4, -96], .595: [84, 14, -86], .596: [84, 14, -86] }),
    phat: [.21, .32], nhanh: .60, nen: .08, day: 1.2, nghieng: 5, nghiengTay: [16, .04, .14, .46, .62], da: [[.18, .12, { dx: -14, dy: 14 }]] },
  kd_lui_chem: { vong: true, k: luiChem(), moc: [.09, .37], phat: [.145, .265], nhanh: .85, nen: .015, day: 1.4, nghieng: 7, lang: [.31, 8],
    tay3: { w: [.0, .06, .42, .60], k: [[0.03, 95, -40, 25, 25, 35, 55], [0.06, 82, -4, 55, 50, 95, 58], [0.098, 80, 10, 82, 52, 145, 44], [0.145, 78, 10, 84, 50, 148, 40], [0.184, 48, 16, 44, 34, 66, 56], [0.214, 20, -2, 8, 0, -4, 18], [0.248, 2, -30, -12, -30, -24, -20], [0.299, -10, -42, -28, -42, -46, -36], [0.405, -10, -42, -28, -42, -46, -34], [0.507, 20, -58, -8, -32, -8, 5]] } },
  kd_gat: { vong: true, phat: [.19, .30], nhanh: .48, nen: .04, day: 1.4, nghieng: 5, nghiengTay: [34, .04, .15, .44, .62] },
  do_: { vong: true, k: chanDo(suaTay('do_', { .1: [66, 0, -84], .14: [58, -14, -84], .18: [66, -16, -86], .29: [66, -16, -86], .47: [66, -16, -86], .56: [62, -10, -84], .63: [80, 20, -80] })), phat: [.05, .15], nhanh: .52, day: 1, nghieng: 4, nghiengTay: [44, .03, .14, .54, .72], da: [[.21, .06, { dx: -14, dy: 10, sp: -4 }]] },   // da: giật lùi vì sức nặng của đòn
  ne: { vong: true, k: neLui(), moc: [.16, .46], day: 1.2, nghieng: 4 },
  kn_luot: { vong: true, k: suaTay('kn_luot', { .1: [132, 74, -50], .15: [152, 124, -20], .18: [162, 152, -12], .27: [162, 154, -12], .34: [142, 92, -40], .45: [114, 46, -66] }), day: 1.3, nghieng: 4, lang: [.36, 10], nghiengTay: [72, .03, .12, .36, .56], da: [[.09, .08, { dy: 24 }]] },   // lướt, kiếm kéo sau
  kn_hup: { vong: true, day: 1.2, nghieng: 4, lang: [.16, 8] },
  kn_nga: { vong: true, day: 1.2, nghieng: 4 },
  kn_nhay: { vong: true, day: 1.6, nghieng: 4, lang: [.72, 14], tudo: [.6, .5, 96, 40], da: [[.14, .1, { sp: 6, au: 26, af: 30 }], [.36, .14, { sp: -8, hd: 4 }]] },   // vung hai tay kéo người lên
};
const latXoay = k => k.map(([t, v, ...e]) => [t, { ...v, xoay: -.85 * (v.xoay || 0) }, ...e]), MOI = { ...TRAI, ...CHIEU };   // latXoay: thân vặn ngược lại bản gốc
for (const id in MOI) { const D = MOI[id], g = HAI[D.tu]; LUC[id] = D; HAI[id] = { ten: D.ten, k: D.k || latXoay(g.k), moc: D.moc || g.moc }; }   // đòn lấy đà từ bên trái: goc_trai.js
const Y_ = new THREE.Vector3(0, 1, 0);
const TEN = { kd_luot_chem: 'Bước lên chém' }; for (const id in TEN) HAI[id].ten = TEN[id];
for (const id in LUC) if (LUC[id].k && HAI[id]) HAI[id] = { ...HAI[id], k: LUC[id].k, moc: LUC[id].moc || HAI[id].moc };   // đòn đặt khung riêng
for (const id in DAO) { const g = DAO[id].goc; HAI[id] = { ten: DAO[id].ten, k: HAI[g].k, moc: HAI[g].moc }; LUC[id] = lucDao(DAO[id], LUC[g]); if (TRAI[g]) TRAI[id] = TRAI[g]; }   // đao: goc_dao.js
for (const [g, t] of Object.entries(TRO)) { const d = i => Object.keys(DAO).find(k => DAO[k].goc === i); if (d(g) && d(t)) TRO[d(g)] = d(t); }
for (const D of [RIENG, CANDAI, NGAN]) for (const id in D) HAI[id] = { ten: D[id].ten, k: [[0, {}], [D[id].T, {}]] };
for (const id of DAM_KIEM) { const D = Object.keys(DAO).some(k => DAO[k].goc === id); if (D) { HAI['_' + id] = HAI[id]; LUC['_' + id] = LUC[id]; } delete LUC[id]; }   // dựng lại ở goc_kiem_c.js; bản 2D cũ (_kd_...) chỉ còn làm gốc cho đao
for (const id in NGA) HAI[id] = { ten: NGA[id].ten, k: [[0, {}], [NGA[id].T, {}]] };   // trúng đòn, ngã, dậy: khung ở goc_nga.js
for (const id in DI) HAI[id] = { ten: DI[id].ten, k: [[0, {}], [DI[id].T, {}]] };   // đi, chạy, lùi cầm kiếm: khung ở goc_di.js
for (const id in QUYEN) HAI[id] = { ten: QUYEN[id].ten, quyen: 1, k: [[0, {}], [QUYEN[id].T, {}]] };   // quyền cước tay không: khung ở goc_quyen.js
const laQuyen = (T, k) => !NGA[k]?.kiem && !!(QUYEN[k] || NGAN[k]?.tk || (NGA[k]?.da && !T) || ((DI[k] || NGA[k]) && T?.q && T.id !== 'rut_kiem') || ((DI[k] || NGA[k]) && T?.id === 'thang_thu'));   // rút kiếm xong là đang cầm kiếm; đi, ngã giữ nguyên đang cầm kiếm hay tay không
const EM = { thang: t => t, muot: em, vao: t => t ** 3, ra: t => 1 - (1 - t) ** 3 };
// Hạ thế thủ (2026-12-30, theo mẫu): bản 2D đứng gần thẳng chân, nên mọi khung hạ hông (đứng cao hạ nhiều, đang thấp hạ ít, đang bay thì không) và hai chân rộng thêm một khoảng cố định, chân trụ vẫn không trượt
const RONG = { R: 38, T: -31 }, haThu = k => { const m = k.dy < -13 ? 91 * em((k.dy + 90) / 77) : 91 - 71 * em((k.dy + 13) / 190); k.dy += m * (1 - em(-k.gy / 80)); k.xx += RONG.R; k.nx += RONG.T; return k; };
const day = o => haThu({ ...THE, ...o });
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
  for (let i = 1; i <= N; i++) { const s = (i - .5) * h, bung = em((s - p0 + .012) / .024) * (1 - em((s - p1) / .05)); let c = (1 + ((L.lay || 1) - 1) * (1 - em((s - p0 + .07) / .05))) * 1 + ((L.nhanh || 1) - 1) * bung - .12 * em((s - het) / .1); c += (L.nen || 0) * Math.exp(-(((s - p0 + .018) / .014) ** 2)) / (.014 * Math.sqrt(Math.PI)); if (L.nangNhip) { const [a, b, v] = L.nangNhip, x = kep((s - p0) / (p1 - p0), 0, 1); c *= s < p0 || s > p1 ? 1 : a + (b - a) * x; c *= (1 - .42 * em((s - p1 - .03) / .05)) * (1 + (v / .58 - 1) * em((s - het + .04) / .08)); } for (const [g, l, w] of L.ghi || []) c += l * Math.exp(-(((s - g) / w) ** 2)) / (w * Math.sqrt(Math.PI)); r.push(r[i - 1] + c * h); } return BANG[id] = { r, h, dai: r[N] }; }
const KIEU = { nam: { nhip: 1, buoc: 1 }, nu: { nhip: .95, buoc: .95 } };
export const dai2 = (id, ai) => NOI[id] ? lichNoi(id, ai).dai : (bang(id).dai + .45) * KIEU[ai].nhip;
export function giay2(id, ai, t) { const { r, h } = bang(id); t /= KIEU[ai].nhip; if (t >= r[r.length - 1]) return (r.length - 1) * h; let a = 0, b = r.length - 1; while (b - a > 1) { const m = (a + b) >> 1; r[m] <= t ? a = m : b = m; } return (a + (t - r[a]) / (r[b] - r[a])) * h; }
const themGio = (r, id, ai, t) => { if (r.cap) r.cap.t += Math.max(0, t - giay3(id, ai, NGAN[id].T)); return r; };   // vật: người đánh đứng yên rồi thì giờ của người bị vẫn chạy
export const khung2 = (id, nv, t, q = NGA[id]?.da ? true : undefined) => CANDAI[id] ? khungCanDai(id, nv.ai, giay2(id, nv.ai, t)) : RIENG[id] ? khungRieng(id, nv.ai, giay2(id, nv.ai, t)) : NGAN[id] ? themGio(khungNgan(id, nv.ai, giay2(id, nv.ai, t)), id, nv.ai, t) : q || QUYEN[id] ? khungGoc(id, nv, t, q) : DAO[id] ? khungDao(id, nv, t, q) : NGA[id]?.cham || NGA[id]?.thuc ? khungGoc(id, nv, t, q) : tranh(id, t / KIEU[nv.ai].nhip, khungGoc(id, nv, t, q));   // q: tay không; tranh: kiếm né thân
const rongTan = r => { for (const [c, z, x] of [['Left', 0, .02], ['Right', 0, -.02]]) { const C = r.chan[c] = { ...r.chan[c], p: r.chan[c].p.clone() }; C.p.z += z; C.p.x += x; } };   // đao đứng tấn rộng hơn kiếm
function khungDao(id, nv, t, q) {   // đòn kiếm gốc + né thân + sức nặng + thế vác đao ở hai đầu
  const L = LUC[id], D = DAO[id], n = KIEU[nv.ai].nhip, goc = x => tranh(id, x / n, tranh(D.goc, giay3(HAI['_' + D.goc] ? '_' + D.goc : D.goc, 'nam', giay2(id, nv.ai, x)), khungGoc(id, nv, x, q))), r = goc(t); r.vk = 'dao'; if (!(L.bay || D.bay || L.vongNguoi)) rongTan(r); if (D.yen) { r.hong.y -= id === 'dao_thu' ? .06 : 0; const d = dai2(id, nv.ai); return thoVac(theVac(r, 1, id === 'dao_tho'), t / d * 2, 6); }
  const dai = dai2(id, nv.ai), g = giay2(id, nv.ai, t), p0 = (L.phat || [.2])[0], T = HAI[id].k.at(-1)[0], het = Math.min((HAI[id].moc || [0, T * .7])[1], T - .15);
  const k = nang(id + nv.ai, dai, goc, t, r, D.nang); return theVac(k, Math.max(1 - em(g / Math.max(p0 * .62, .14)), em((g - het) / (T - .03 - het)))); }
function khungGoc(id, nv, t, q) {
  if (QUYEN[id]) return khungQuyen(id, nv.ai, t); if (q && NGA[id]) { const x = t / KIEU[nv.ai].nhip; return boKiem(khungNga(id, nv.ai, t), NGA[id].nam ? 0 : Math.max(NGA[id].da ? 1 - em(x / .12) : 0, em((x - NGA[id].ra) / (NGA[id].da ? Math.max(.12, NGA[id].T - NGA[id].ra - .02) : .35)))); } if (q && DI[id]) return khungDi(id, nv.ai, t, thuQuyen);
  if (NOI[id]) return khungNoi(id, nv, t); if (id === 'bo_chay') return khungBoChay(nv.ai, t, u => khungDi('chay_kiem', nv.ai, u), DI.chay_kiem.T * KIEU[nv.ai].nhip); if (NGA[id]) return khungNga(id, nv.ai, t); if (DI[id]) return khungDi(id, nv.ai, t);
  const D = HAI[id], L = LUC[id] || {}, K = KIEU[nv.ai], g = giay2(id, nv.ai, t), k = D.k;
  // lấy mẫu quanh giây cần để hết góc gãy ở mốc 'thang', cộng phần nén thêm
  const lay = tre => { const r = {}, s0 = g + tre, W = [[-.012, .25], [0, .5], [.012, .25]]; for (const [d, w] of W) { const p = tai(k, s0 + d); for (const q in p) r[q] = (r[q] || 0) + p[q] * w; } for (const [c, w, o] of L.da || []) { const m = Math.max(0, 1 - ((s0 - c) / w) ** 2) ** 2; for (const q in o) r[q] += o[q] * m; }
    if (L.lang && s0 > L.lang[0]) { const x = s0 - L.lang[0], m = Math.exp(-x * 9) * Math.sin(x * 26); r.dy += L.lang[1] * m; r.sp += L.lang[1] * .22 * m; r.af += L.lang[1] * .3 * m; } { const [a, b, ga, gb] = L.tudo || TUDO; r.bu = ga + (r.bu - ga) * a; r.bf = gb + (r.bf - gb) * b; } return r; };
  const z = L.day || 1, p = lay(0), h = lay(TRE.hong * z), n = lay(TRE.nguc * z), c = lay(TRE.cang * z), s = lay(TRE.kiem * z), l = lay(TRE.tudo * z), lb = lay(TRE.tudo * z - .014 * z), dau = lay(-.012 * z), ng = L.nghieng || 3, B = K.buoc;
  const yh = 12 + 30 * h.xoay, yn = 8 + 50 * n.xoay, qh = eul(h.than + h.sp * .25, yh, ng * .45 * h.xoay), qn = eul(n.than + n.sp, yn, -ng * n.xoay), qd = eul(kep(dau.than + dau.sp + dau.hd, -14, 22), kep(yn * .15, -10, 10), 0);
  const hong = V3(.02 * h.xoay, (1148 - 655 - p.dy - p.gy) / PX, (p.dx + p.gx) / PX * B), dat = -p.gy / PX;
  const chan = (x, y, na, sg, yaw, nt) => { const got = na * RAD, z = V3(sg * .14, 0, (x + p.gx - 640) / PX * B); z.y = Math.max((1148 - y) / PX + dat, Math.sin(Math.max(0, got)) * .16); const w = yaw * RAD; return { p: z, yaw: w, chuc: got, goi: V3(Math.sin(w), 0, Math.cos(w)).lerp(V3(0, 0, 1).applyQuaternion(qh), .35).add(V3(sg * .12, 0, 0)) }; };
  const tia = (a, ngang) => V3(ngang, -Math.sin(a * RAD) * Math.sqrt(1 - ngang * ngang), Math.cos(a * RAD) * Math.sqrt(1 - ngang * ngang)), lui = a => -Math.cos(a * RAD);   // góc 2D (0 trước, 90 xuống) -> hướng 3D, ngang = thành phần trái (+)
  const vuon = Math.max(0, Math.cos(p.au * RAD) * Math.cos(c.af * RAD)) * (Math.cos(p.au * RAD) > 0 ? 1 : 0);   // tay kiếm vươn ra trước tới đâu: càng vươn càng về đường giữa
  const tay = { Right: { u: tia(p.au, -.26 + .34 * vuon), v: tia(c.af, .06 + .06 * vuon), l: V3(0, 0, 1), song: tia(c.af - 90, 0), goc: kep(-s.sw, 8, 120), vong: L.vong },
    Left: { u: tia(l.bu, .34 + .10 * lui(l.bu)), v: tia(lb.bf, .42 * lui(lb.bf)), l: V3(-.8, -.4, .2) } };
  if (L.nghiengTay) { const [d, a, b, x, y] = L.nghiengTay, w = d * RAD * em((g - a) / (b - a)) * (1 - em((g - x) / (y - x))), Z = V3(0, 0, 1); for (const i of ['u', 'v', 'song']) tay.Right[i].applyAxisAngle(Z, -w); }
  if (L.tay3) { const [a, b, x, y] = L.tay3.w, w = em((g - a) / (b - a)) * (1 - em((g - x) / (y - x))); if (w > 0) { const o = d => khoa(L.tay3.k, g + d * z), h = (a, e) => V3(-Math.sin(a * RAD) * Math.cos(e * RAD), Math.sin(e * RAD), Math.cos(a * RAD) * Math.cos(e * RAD)), A = o(0), C = o(TRE.cang), K = o(TRE.kiem), v = h(C[2], C[3]), k = h(K[4], K[5]), T = tay.Right, m = k.clone().addScaledVector(v, -k.dot(v)).normalize(), gc = v.angleTo(k) / RAD; T.u = quay(T.u, h(A[0], A[1]), w); T.v = quay(T.v, v, w); T.song = quay(T.song, m, w); T.goc += (gc - T.goc) * w; } }
  if (L.cao) { const [d, a, b, x, y] = L.cao, w = d * em((g - a) / (b - a)) * (1 - em((g - x) / (y - x))); for (const i of ['u', 'v']) { tay.Right[i].y += w; tay.Right[i].normalize(); } }   // cao: nâng (+) / hạ (-) cả đường quét
  let trai = 48 - 26 * em(p.na / 30); if (L.quayTrai) { const [d, a, b, x, y] = L.quayTrai; trai += (d - trai) * em((g - a) / (b - a)) * (1 - em((g - x) / (y - x))); }   // quayTrai: chân trái đứng trước thì mũi chân hướng tới
  const ra = { hong, qh, qn, qd, tay, vay: 1, bat: p.vet > .02 || (g > (L.phat || [9])[0] && g < (D.moc || [0, 0])[1]) ? 1 : 0, na: { Right: .85, Left: .3 },
    chan: { Left: chan(p.nx, p.ny, p.na, 1, trai, p.nt), Right: chan(p.xx, p.xy, p.xa, -1, -8, p.xt) } };
  if (L.hai) ra.hai = em((g - L.hai[0]) / (L.hai[1] - L.hai[0])) * (1 - em((g - L.hai[2]) / (L.hai[3] - L.hai[2])));
  if (L.lat) ra.lat = em((g - L.lat[0]) / (L.lat[1] - L.lat[0])) * (1 - em((g - L.lat[2]) / (L.lat[3] - L.lat[2])));
  if (L.vongNguoi) xoayNguoi(L.vongNguoi, g, ra, B); if (L.bay) bayNguoi(L.bay, g, ra); return ra;
}
// xoay cả người quanh trục đứng: Q = góc theo giây 2D; hong [x, z], hai chân [x, cao, z của MŨI bàn chân, hướng mũi chân, nhấc gót] đặt trong khung mặt đất (không xoay theo Q nên chân trụ đứng yên)
const khoa = (K, t) => { const n = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1); let i = 1; while (t > K[i][0]) i++; const h = K[i][0] - K[i - 1][0], u = (t - K[i - 1][0]) / h, d = (a, b, q) => (K[b][q] - K[a][q]) / (K[b][0] - K[a][0]), m = (j, q) => { if (j < 1 || j > n - 2) return 0; const x = d(j - 1, j, q), y = d(j, j + 1, q); return x * y <= 0 ? 0 : Math.sign(x) * Math.min(Math.abs(x + y) / 2, 3 * Math.abs(x), 3 * Math.abs(y)); };
  return K[i].slice(1).map((v, j) => { const q = j + 1, a = K[i - 1][q]; return (2 * u ** 3 - 3 * u * u + 1) * a + (u ** 3 - 2 * u * u + u) * h * m(i - 1, q) + (3 * u * u - 2 * u ** 3) * v + (u ** 3 - u * u) * h * m(i, q); }); };
// bay ngang: xoay cả khung quanh hông (chúi tới rồi lăn quanh trục bay), chân đi theo thân
function bayNguoi(K, g, r) { const [chui, lan, cao] = khoa(K, g); if (Math.abs(chui) < .05) return; const q = new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), lan * RAD).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), chui * RAD)), h = r.hong.clone();
  for (const i of ['qh', 'qn']) r[i].premultiply(q); r.qd.premultiply(q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), -chui * .7 * RAD))); r.hong.y += cao;   // ngửa cổ nhìn tới trước
  for (const s of ['Left', 'Right']) { for (const i of ['u', 'v', 'l', 'song']) r.tay[s][i]?.applyQuaternion(q); const c = r.chan[s], E = (a, b) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a, b, 0, 'YXZ')); c.p = c.p.clone().sub(h).applyQuaternion(q).add(r.hong); c.F = q.clone().multiply(E(c.chuc, c.yaw)); c.Ft = c.F.clone().multiply(E(-Math.max(0, Math.min(.9, c.chuc)), 0)); c.goi = c.goi.clone().applyQuaternion(q); } }
// đầu khi xoay trọn vòng: giữ mắt nhìn địch tới khi cổ hết tầm (62 độ so với ngực), rồi quay vượt lên bắt lại địch trước khi ngực về tới nơi
const CO_XOAY = [[0, 0], [62, -58], [95, -60], [222, 60], [298, 58], [360, 0]];
function dauXoay(r, w) { if (!w) return; const huong = q => { const v = V3(0, 0, 1).applyQuaternion(q); return Math.atan2(v.x, v.z); }; let b = huong(r.qn); b += Math.round((w - b) / (2 * Math.PI)) * 2 * Math.PI; b /= RAD; const nguoc = w < -.35 ? -1 : 1, bb = b * nguoc, lech = nguoc * (bb <= 0 ? -bb : bb >= 360 ? 360 - bb : khoa(CO_XOAY, bb)[0]); r.qd.premultiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), (b + lech) * RAD)); }
function xoayNguoi(X, g, r, B) { const w = khoa(X.Q, g)[0] * RAD, doc_ = d => new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), khoa(X.Q, g + d)[0] * RAD), q = doc_(-.012), [x, z] = khoa(X.hong, g); r.hong.x += x; r.hong.z = z * B; r.qh.premultiply(doc_(0)); r.qn.premultiply(doc_(.022));   // vai dẫn, hông theo, tay kiếm kéo sau
  dauXoay(r, w);
  for (const s of ['Left', 'Right']) { for (const i of ['u', 'v', 'l', 'song']) r.tay[s][i]?.applyQuaternion(q); const [a_, b, c_, y, n] = khoa(X[s], g), sg = s === 'Left' ? 1 : -1, a = a_ + sg * .01, c = c_ + (sg > 0 ? RONG.T : RONG.R) / PX, h = y * RAD, e = n * RAD; r.chan[s] = { p: V3(a - .16 * Math.sin(h), Math.max(b, Math.sin(e) * .16), (c - .16 * Math.cos(h)) * B), yaw: Math.atan2(Math.sin(h), Math.cos(h)), chuc: e, goi: V3(Math.sin(h), 0, Math.cos(h)).lerp(V3(0, 0, 1).applyQuaternion(r.qh), .5) }; } }
// ---- nối đòn: từ cuối đòn trước đi thẳng vào thế lấy đà của đòn sau, không về thế thủ
// CUA[id] = [vào: giây 2D lúc đã vào thế nén, ra: giây 2D lúc đánh xong (hai chân đã chạm đất), chân nào giữ nguyên chỗ khi nối tiếp]
const CUA = { kd_dam_giua: [.19, .47, 'Right'], kd_nhay_bo: [.12, .75, 'Right'], kd_nhay_hat: [.18, .90, 'Right'], kd_luot_chem: [.22, .86, 'Left'], kd_cheo_xuong: [.235, .56, 'Right'], kd_quet_giua: [.235, .62, 'Right'],
  kd_bo: [.225, .56, 'Right'], kd_hat: [.23, .58, 'Right'], kd_cheo_len: [.225, .60, 'Right'], kd_dam_cao: [.20, .46, 'Right'], kd_dam_thap: [.22, .54, 'Right'], kd_dam_cam: [.30, .66, 'Right'], kd_quet_cao: [.235, .62, 'Right'], kd_quet_thap: [.30, .76, 'Right'], kd_xoay: [.22, 1.0, 'Right'], kd_dam_khong: [.16, .74, 'Right'],
  kd_bo_dat: [.34, .84, 'Right'], kd_thuc_chuoi: [.18, .44, 'Right'], kd_lui_chem: [.08, .41, 'Right'], kd_gat: [.15, .42, 'Right'], do_: [.09, .50, 'Right'], ne: [.09, .48, 'Left'], kn_luot: [.08, .40, 'Right'], kn_hup: [.08, .34, 'Right'], kn_nga: [.08, .34, 'Right'], kn_nhay: [.12, .76, 'Right'] };
const CUA_CU = Object.fromEntries(DAM_KIEM.map(id => [id, CUA[id] || MOI[id]?.cua || [.20, .52, 'Right']]));   // đao vẫn theo mốc cũ
const LO_2 = ['thu_quyen', 'tho_quyen', 'van_khi', 'q_xoay_lung', 'q_chuong_mot', 'di_hung', 'rut_kiem', 'cat_kiem', 'q_chuong_hai', 'ket_an', 'diem_chi', 'chao', 'quy_tho', 'uong_dan', 'toa_cong', 'tr_trai', 'tr_phai', 'tr_sau', 'tr_bung', 'tr_dau', 'tr_chan', 'tr_khong', 'tr_pha', 'tr_truot', 'tr_yeu', 'quay_nguoi', 'thang_thu', 'phong_am', 'tum_ao', 'dau_hang', 'bo_chay', 'lon_toi', 'lon_ngang', 'gat_phan', 'quat_vai', 'bi_quat', 'thang_kiem'], GHEP = ['gat_phan', 'thang_thu', 'bo_chay', 'dao_cuon', 'dao_keo']; for (const id in NGA) if (!LO_2.includes(id)) CUA[id] = [NGA[id].vao || 0, NGA[id].ra, 'Right']; for (const id in DI) if (!LO_2.includes(id)) CUA[id] = [0, DI[id].ra, 'Right']; const cuaQ = id => CUA[id] = DI[id] || NGA[id] ? [0, (DI[id] || NGA[id]).ra, 'Right'] : [QUYEN[id].vao, QUYEN[id].ra, QUYEN[id].tru]; for (const id in QUYEN) if (!LO_2.includes(id)) cuaQ(id); for (const id in MOI) if (!NGA[id]) CUA[id] = MOI[id].cua || [.20, .52, 'Right']; LO_2.forEach(id => GHEP.includes(id) ? CUA[id] = [0, 1, 'Right'] : cuaQ(id));   // để cuối cho số thứ tự trên trang xem không đổi
for (const id in DAO) CUA[id] = [...(CUA_CU[DAO[id].goc] || CUA[DAO[id].goc])]; CUA.dao_cuon = CUA.dao_keo = [0, 1, 'Right']; for (const D of [RIENG, CANDAI, NGAN]) for (const id in D) CUA[id] = [D[id].vao, D[id].ra, 'Right'];
// ngắt trên không: đòn nhảy RỜI được trong khoảng [từ, tới] giây 2D (đã đánh xong, còn ở cao); đòn VÀO được trên không thì cắt đoạn đầu, bắt đầu từ [giây 2D vào, giây 2D chân chạm đất]
const KHONG_RA = { kd_nhay_hat: [.50, .70], kd_nhay_hat_t: [.50, .70], kn_nhay: [.30, .56] }, KHONG_VAO = { kd_nhay_bo: [.44, .60], kd_cheo_xuong: [.25, .43], kd_quet_giua: [.18, .38], kd_dam_giua: [.15, .34], kd_bo: [.24, .40], kd_dam_khong: [.42, .63] };
for (const id in DAO) for (const K of [KHONG_RA, KHONG_VAO]) if (K[DAO[id].goc]) K[id] = K[DAO[id].goc]; for (const id of DAM_KIEM) if (NGA[id]?.kv) KHONG_VAO[id] = NGA[id].kv;
// vũ khí của từng động tác; null = động tác chung, giữ vũ khí đang cầm
export const vuKhi = id => NGAN[id]?.tk ? null : (CANDAI[id] || NGAN[id])?.vk ? (CANDAI[id] || NGAN[id]).vk : DAO[id] || RIENG[id] || id === 'dao_cuon' || id === 'dao_keo' ? 'dao' : (NGA[id] && !NGA[id].an && !NGA[id].kiem && id !== 'dau_hang') || DI[id] || id === 'bo_chay' || (QUYEN[id] && !/kiem/.test(id)) ? null : 'kiem';
export const NOI = {
  dao_cuon: { ten: 'Đao: quét rồi xoay chém cuốn theo đà', chuoi: ['dao_quet_giua', 'dao_xoay_t'], ghep: 1 }, dao_keo: { ten: 'Đao: bổ rồi kéo lưỡi hất lên', chuoi: ['dao_bo', 'dao_hat'], ghep: 1 },
  gat_phan: { ten: 'Gạt rồi đâm trả', chuoi: ['kd_gat', 'kd_dam_giua'], ghep: 1 }, thang_thu: { ten: 'Thắng, thu kiếm vào vỏ', chuoi: ['thang_kiem', 'cat_kiem'], ghep: 1 },   // ghép từ động tác đã có, dùng như một động tác
  noi_1: { ten: 'Nối: nhảy bổ, nhảy chém lên, bước lên chém', chuoi: ['kd_nhay_bo', 'kd_nhay_hat', 'kd_luot_chem'] },
  noi_2: { ten: 'Nối: đâm giữa, nhảy bổ, bước lên chém', chuoi: ['kd_dam_giua', 'kd_nhay_bo', 'kd_luot_chem'] },
  noi_3: { ten: 'Nối: bước lên chém, đâm giữa, nhảy chém lên', chuoi: ['kd_luot_chem', 'kd_dam_giua', 'kd_nhay_hat'] },
  noi_4: { ten: 'Nối: chéo xuống, quét ngang, bước lên chém', chuoi: ['kd_cheo_xuong', 'kd_quet_giua', 'kd_luot_chem'] },
  noi_6: { ten: 'Trên không: nhảy chém lên, bổ xuống luôn', chuoi: ['kd_nhay_hat', 'kd_nhay_bo'] },
  noi_7: { ten: 'Trên không: nhảy chém lên, chém chéo luôn', chuoi: ['kd_nhay_hat', 'kd_cheo_xuong'] },
  noi_8: { ten: 'Trên không: nhảy chém lên, quét ngang luôn', chuoi: ['kd_nhay_hat', 'kd_quet_giua'] },
  noi_9: { ten: 'Trên không: nhảy chém lên, đâm luôn', chuoi: ['kd_nhay_hat', 'kd_dam_giua'] },
  noi_10: { ten: 'Chạy tới, bước lên chém', chuoi: ['chay_kiem', 'kd_luot_chem'] },
  noi_11: { ten: 'Chạy tới, nhảy bổ xuống', chuoi: ['chay_kiem', 'kd_nhay_bo'] },
  noi_12: { ten: 'Tiến, đâm giữa, né lùi', chuoi: ['tien_kiem', 'kd_dam_giua', 'ne'] },
  noi_13: { ten: 'Nối: quét ngang, chém lên', chuoi: ['kd_quet_giua', 'kd_hat'] },
  noi_14: { ten: 'Nối: chéo xuống, chém lên, quét ngang, quét ngược', chuoi: ['kd_cheo_xuong', 'kd_cheo_len', 'kd_quet_giua', 'kd_quet_giua'] },
  noi_15: { ten: 'Nối: quét ngang, chéo xuống, bổ dọc', chuoi: ['kd_quet_giua', 'kd_cheo_xuong', 'kd_bo'] },
  noi_q1: { ten: 'Quyền: đấm trước, đấm sau, đá vòng cao', chuoi: ['q_dam_truoc', 'q_dam_sau', 'q_da_vong'] },
  noi_q2: { ten: 'Quyền: đấm bụng, móc hất lên, xoay lưng đạp', chuoi: ['q_dam_bung', 'q_moc_len', 'q_xoay_dap'] },
  noi_q3: { ten: 'Quyền: nghiêng né, móc tay sau, đá chẻ', chuoi: ['q_ne_trai', 'q_moc_sau', 'q_da_che'] },
  noi_5: { ten: 'Nối: quét ngang, chéo xuống, nhảy chém lên, nhảy bổ', chuoi: ['kd_quet_giua', 'kd_cheo_xuong', 'kd_nhay_hat', 'kd_nhay_bo'] },
};
const giay3 = (id, ai, g) => { const { r, h } = bang(id), x = kep(g / h, 0, r.length - 1.001), i = Math.floor(x); return (r[i] + (r[i + 1] - r[i]) * (x - i)) * KIEU[ai].nhip; };   // ngược của giay2
const huongKiem = k => { if (!k.tay.Right.song) return V3(0, 0, 1); const { v, song, goc } = k.tay.Right, d = v.clone().normalize(), c = song.clone().addScaledVector(d, -song.dot(d)).normalize(); return d.multiplyScalar(Math.cos(goc * RAD)).addScaledVector(c, Math.sin(goc * RAD)); };
export const lich = (id, ai) => NOI[id] ? lichNoi(id, ai).map(s => [s.id, +s.bd.toFixed(2), +s.tron.toFixed(2), Math.round(s.xa || 0), +s.z.toFixed(2)]) : 0;
// kiếm đang ở bên trái thì đổi sang bản lấy đà từ trái (goc_trai.js) nếu đường đưa kiếm ngắn hơn
function ben(T, k, ai, u) { const t = TRO[k]; if (!t || T.q || DI[T.id] || (NGA[T.id] && !NGA[T.id].kiem)) return k; const nv = { ai }, a = khung2(T.id, nv, u, T.q), xa = i => { const b = khung2(i, nv, giay3(i, ai, CUA[i][0])); return huongKiem(a).angleTo(huongKiem(b)) + a.tay.Right.u.angleTo(b.tay.Right.u) + a.tay.Right.v.angleTo(b.tay.Right.v); }; return xa(t) < xa(k) * .8 ? t : k; }   // .8: chỉ đổi khi gần hơn rõ
const LICH = {};
// một chỗ nối: rời đòn T ở giây 3D u (tính trong đòn T) để vào đòn k
// { id, t0: giây 3D của đòn lúc bắt đầu, bd: lúc bắt đầu trên trục chung, tron: thời gian trộn vào, z: dời tới, xa: góc kiếm phải đi, a, b: khung hai đầu }
function moiNoi(T, k0, ai, u) { const nv = { ai }, k = ben(T, k0, ai, u), vao = giay3(k, ai, CUA[k][0]), q = laQuyen(T, k), a = khung2(T.id, nv, u, T.q), b = khung2(k, nv, vao, q), ch = CUA[QUYEN[k] ? k : T.id][2], xa = huongKiem(a).angleTo(huongKiem(b)) / RAD, tr = .13 + .13 * kep(xa / 180, 0, 1), qua = q || T.q ? null : duongTay(T, u, k, vao, nv, DI[T.id] ? .24 : tr), tron = tr + (qua ? .05 : 0);   // kiếm càng xa chỗ cần tới thì nhịp đưa kiếm càng dài
  if (DI[T.id]) { const a1 = khung2(T.id, nv, u + .02, T.q), v = q => (a1.hong[q] - a.hong[q]) / .02, tr2 = Math.max(tron, .17, kep(Math.hypot(v('x'), v('z')) * .05, 0, .26)), d = q => a.hong[q] - b.hong[q] + v(q) * tr2 * .5; return { id: k, q: laQuyen(T, k), t0: vao - tr2, bd: T.bd + u - T.t0, tron: tr2, san: vao - .07, z: T.z + d('z'), x: (T.x || 0) + d('x'), xa, a, b, qua }; }   // đang đi, chạy: nối theo hông, còn trớn thì trượt thêm một đoạn rồi mới đứng lại
  return { id: k, q, t0: vao - tron, san: TRAI[k] ? vao - .02 : 0,   /* đòn từ trái: trộn thẳng vào thế lấy đà, không phát đoạn đưa kiếm từ thế thủ (mũi kiếm nảy lên) */ bd: T.bd + u - T.t0, tron, z: T.z + a.chan[ch].p.z - b.chan[ch].p.z, x: T.x || 0, xa, a, b, qua }; }
// như moiNoi nhưng đang trên không: nối theo hông, độ cao còn dư rơi dần về 0 đúng lúc đòn mới chạm đất (giữ vận tốc rơi sẵn có)
function moiNoiKhong(T, k, ai, u) { const nv = { ai }, [k0, k1] = KHONG_VAO[k] || [0, .30], t0 = giay3(k, ai, k0), q = laQuyen(T, k), a = khung2(T.id, nv, u, T.q), a1 = khung2(T.id, nv, u + .02, T.q), b = khung2(k, nv, t0, q), xa = huongKiem(a).angleTo(huongKiem(b)) / RAD, h0 = Math.max(0, a.hong.y - b.hong.y), v0 = (a1.hong.y - a.hong.y) / .02;
  const roi = Math.max(giay3(k, ai, k1) - t0, .17), tron = Math.min(.15, .09 + .07 * kep(xa / 180, 0, 1));
  return { id: k, q, t0, bd: T.bd + u - T.t0, tron, z: T.z + a.hong.z - b.hong.z, x: (T.x || 0) + (NGA[k] || DI[T.id] ? a.hong.x - b.hong.x : 0), xa, a, b, khong: true, roi, lun: kep((2 * h0 / roi + v0) * .85 / 13, .04, .24), cao: x => x >= roi ? 0 : kep(h0 + v0 * x - (h0 + v0 * roi) * (x / roi) ** 2, 0, 9) }; }
// rời đòn T sang k được chưa: trả đoạn nối, hoặc null nếu phải chờ
function thuNoi(T, k, ai, u, gap) { const R = KHONG_RA[T.id], ra = giay3(T.id, ai, CUA[T.id][1]); if (R && KHONG_VAO[k]) { const r0 = giay3(T.id, ai, R[0]), r1 = giay3(T.id, ai, R[1]); if (gap) return moiNoiKhong(T, k, ai, r0); if (u < r0) return null; if (u <= r1) return moiNoiKhong(T, k, ai, u); } if (gap) return moiNoi(T, k, ai, DI[T.id]?.lap ? giay3(T.id, ai, DI[T.id].lap[1]) : ra); return u < (DI[T.id] ? .10 : ra) ? null : moiNoi(T, k, ai, u); }
function lichNoi(id, ai) {
  if (LICH[id + ai]) return LICH[id + ai]; const C = NOI[id].chuoi, r = [{ id: C[0], q: !!QUYEN[C[0]], t0: 0, bd: 0, tron: 0, z: 0 }];
  for (const k of C.slice(1)) { const T = r[r.length - 1]; r.push(thuNoi(T, k, ai, 0, true)); }
  const c = r[r.length - 1]; r.dai = c.bd + dai2(c.id, ai) - c.t0; return LICH[id + ai] = r;
}
// ---- nối theo nút bấm: bam(đòn) lúc nào cũng được. Đang đánh thì xếp chờ tới lúc đánh xong; đang thu về thì rời ngay; đứng thủ thì đánh từ đầu
export const DON_NOI = Object.keys(CUA).filter(k => !NGA[k]?.an && !CANDAI[k]?.an && !NGAN[k]?.an);
// đang nằm mà bấm đi, chạy: lăn theo hướng đó; bấm đòn khác: bật dậy rồi ra đòn
const HUONG_DI = { tien_kiem: 'toi', chay_kiem: 'toi', lui_kiem: 'lui', lui_nhanh: 'lui', chay_lui: 'lui' };
export function dienDon(ai, toiDa = 2) {
  const S = [], cho = []; let t = 0, vk = 'kiem'; const cuoi = () => S[S.length - 1], u = () => cuoi().t0 + t - cuoi().bd, het = () => !S.length || u() >= bang(cuoi().id).dai * KIEU[ai].nhip;
  // trúng đòn, ngã cắt ngang mọi thứ (kể cả trên không). Đang nằm thì phải dậy đã, bấm kiểu dậy lúc đang đứng thì ngã trước
  const nam = () => S.length ? NGA[cuoi().id]?.nam : null;
  function vao() { if (!cho.length) return; const k = cho[0], N = NGA[k], L = nam(), T = S.length && cuoi();
    if (L ? N?.tu !== L : N?.tu) { if (L && HUONG_DI[k]) cho[0] = DAY[L][HUONG_DI[k]]; else cho.unshift(L ? DAY[L].bam : NGA_RA[N.tu]); return vao(); }
    if (L) { if (u() < giay3(T.id, ai, NGA[T.id].T) - .02) return; const q = laQuyen(T, k), a = khung2(T.id, { ai }, 1e3, T.q), b = khung2(k, { ai }, 0, q); S.push({ id: cho.shift(), q, t0: 0, bd: t, tron: .10, z: T.z + a.hong.z - b.hong.z, x: (T.x || 0) + a.hong.x - b.hong.x, a, b }); }
    else if (N?.phan && T && !het()) { const m = moiNoiKhong(T, k, ai, u()); m.tron = .06; m.lun = 0; cho.shift(); S.push(m); }
    else if (het()) { let z = 0, x = 0; if (T) { const a = khung2(T.id, { ai }, 1e3, T.q), b = khung2(k, { ai }, 0, laQuyen(T, k)); z = T.z + a.chan.Right.p.z - b.chan.Right.p.z; x = (T.x || 0) + a.chan.Right.p.x - b.chan.Right.p.x; } S.push({ id: cho.shift(), q: laQuyen(T, k), t0: 0, bd: t, tron: 0, z, x }); }
    else { const m = thuNoi(T, k, ai, u()); if (!m) return; cho.shift(); S.push(m); } for (const s of S) s.cam ??= vuKhi(s.id) ? '' : (T0 => T0 ? vuKhi(T0.id) || T0.cam : vk)(S[S.indexOf(s) - 1]); vk = vuKhi(cuoi().id) || cuoi().cam || vk; if (S.length > 4) S.shift(); }
  return { get cuoi() { return S.length ? cuoi() : null; }, get u() { return S.length ? u() : 0; },   // động tác đang diễn và giây thứ mấy của nó (máy trận: goc_dau.js)
    dungYen(q) { const id = q ? 'q_do_cao' : 'do_', a = khung2(id, { ai }, 1e3, q || undefined); S.length = cho.length = 0; S.push({ id, q: q || undefined, t0: 1e3, bd: t, tron: 0, z: -a.hong.z, x: -a.hong.x, yen: 1 }); },   // đứng thủ sẵn, tay không hoặc cầm kiếm, hông ở gốc
    dat(k, cho_ = 0) { S.length = cho.length = 0; S.push({ id: k, q: laQuyen(null, k), t0: -cho_, bd: t, tron: 0, z: 0, x: 0 }); },   // vào thẳng một động tác, giữ khung đầu cho_ giây (trang xem dùng cho nhóm ngã, đứng dậy)
    bam(k) { const c = S.length && !het() && cuoi(), L = c && c.id === k && DI[k]?.lap; if (L && !cho.length && u() < giay3(k, ai, L[1])) { c.giu = Math.min(3, (c.giu || 0) + 1); return; } if (NGA[k]?.phan) cho.length = 0; else if (cho.length >= toiDa) cho.pop(); cho.push(k); }, buoc(d) { t += d; const c = S.length && cuoi(), L = c && c.giu && DI[c.id]?.lap; if (L && !cho.length && u() >= giay3(c.id, ai, L[1]) && t - c.bd > c.tron) { const B = KIEU[ai].buoc; c.giu--; c.t0 -= giay3(c.id, ai, L[1]) - giay3(c.id, ai, L[0]); c.x = (c.x || 0) + DI[c.id].buoc[0] * B; c.z += DI[c.id].buoc[1] * B; } const n = nam(); if (n && !cho.length && c.id !== 'tr_guc' && u() >= giay3(c.id, ai, NGA[c.id].T) + DOI_DAY) cho.push(DAY[n].tu); vao(); }, day(h) { const n = nam(); if (n) { cho.length = 0; cho.push(DAY[n][h]); } }, xoaCho() { cho.length = 0; }, cho, get nam() { return nam(); }, get tay() { return S.length ? !!cuoi().q : false; }, get dang() { return het() ? null : cuoi().id; }, get noi() { return S.length && cuoi().tron && t - cuoi().bd < cuoi().tron ? cuoi() : null; }, get t() { return t; },
    cat(k) { if (!S.length || het()) { this.bam(k); this.buoc(0); return; } cho.length = 0; const m = moiNoiKhong(cuoi(), k, ai, u()); m.tron = .08; m.lun = 0; S.push(m); const T0 = S[S.length - 2]; m.cam = vuKhi(k) ? '' : vuKhi(T0.id) || T0.cam || vk; vk = vuKhi(k) || m.cam || vk; if (S.length > 4) S.shift(); },   // cắt ngang sang động tác khác ngay lúc này (khinh công: đang trên không thì bổ xuống)
    khung: (nv, lui = 0) => { if (S.length) vk = vuKhi(cuoi().id) || vk; if (S.length && t - lui >= S[0].bd) { const k = khungChuoi(S, nv, t - lui); k.vk = vk; k.guong = !!cuoi().q; return k; } const k = khung2(DON_NOI[0], nv, 0); if (S.length) doi(k, S[0].z, S[0].x || 0); k.tay.Right.vong = true; k.bat = 0; k.vk = vk; return k; } };
}
const doi = (k, z, x = 0) => { k.hong.z += z; k.hong.x += x; if (k.roi) { k.roi.P.z += z; k.roi.P.x += x; } for (const s in k.chan) { k.chan[s].p.z += z; k.chan[s].p.x += x; } return k; };
const gocNgan = (a, b, w) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * w;
// trucNho: như quay, nhưng nhớ trục xoay của cả đoạn nối (K[ten]). Hai hướng trôi qua thế đối nhau (180 độ) thì vẫn đi tiếp bên đã chọn, không lật sang bên kia
const trucNho = (K, ten, a, b) => { const A = a.clone().normalize(), B = b.clone().normalize(), c = new THREE.Vector3().crossVectors(A, B), k = K[ten], dau = k && c.dot(k) < 0 && A.dot(B) < .3 ? -1 : 1; if (!k || A.dot(B) > 0 && dau > 0) { if (c.length() > .02) K[ten] = c.normalize(); return null; } k.addScaledVector(c, .3 * dau).normalize(); const M = new THREE.Vector3().crossVectors(k, A.sub(B)); return M.length() > .2 ? M.normalize() : null; };
const quay = (a, b, w) => { const A = a.clone().normalize(), B = b.clone().normalize(); return A.applyQuaternion(new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(A, B), w)); };
// chọn đường đưa tay kiếm A -> B: thẳng, vòng qua trước mặt (QUA) hay hạ qua bên hông (QUA_HA); lấy đường mà nhịp xoay mạnh nhất của kiếm là nhỏ nhất, vì hai hướng gần đối nhau thì đi thẳng làm kiếm lật
function duongTay(T, u, k, vao, nv, tr) { const N = 32, L = []; for (let i = 0; i <= N; i++) { const x = tr * i / N; const a = khung2(T.id, nv, u + x, !!T.q), b = khung2(k, nv, Math.max(0, DI[T.id] ? vao - .07 : 0, vao - tr + x), false); L.push([a.tay.Right, b.tay.Right, em(i / N * 1.08 - .08), a.hong.y + (b.hong.y - a.hong.y) * em(i / N)]); }
  let tot = null, nho = 1e9; for (const [m, he] of [[null, 1], [QUA, 1.2], [QUA_HA, 1.2], [QUA_NGANG, 1.2], ...(DI[T.id] ? QUA_SAU.map(m => [m, 1]) : [])]) { let mx = 0, thap = 0, t0; for (const [A, B, w, yh] of L) { const d = q => m ? quayQua(A[q], m[q], B[q], w) : quay(A[q], B[q], w), v = d('v'), g = (A.goc + (B.goc - A.goc) * w + (m?.goc || 0) * Math.sin(Math.PI * w)) * RAD, n = d('song'); n.addScaledVector(v, -n.dot(v)).normalize(); const vy = v.y, h = v.multiplyScalar(Math.cos(g)).addScaledVector(n, Math.sin(g)); if (DI[T.id]) { const tay = yh * .87 + .50 + .27 * d('u').y + .25 * vy, day = kep((.07 - tay) / .98, -1, .9), thieu = day - h.y; if (thieu > 0) { const c = Math.sqrt(1 - day * day); h.x -= thieu * 1.6; h.y = 0; h.setLength(c); h.y = day; } }   // tính cả lúc kiếm bị đất đẩy ra ngoài (vongDat)
    if (t0) mx = Math.max(mx, h.angleTo(t0)); thap += Math.max(0, -.70 - h.y) / 3; t0 = h; } mx += thap; if (mx * he < nho) { nho = mx * he; tot = m; } } return tot; }
const khungNoi = (id, nv, t) => khungChuoi(lichNoi(id, nv.ai), nv, t);
// QUA_NGANG: như QUA_HA nhưng kiếm chĩa ngang sang phải cho mũi khỏi chạm đất
// QUA_HA: vào thế kiếm giấu thấp phía sau thì hạ tay vòng qua bên hông phải (gần nửa vòng cũng nhập nhằng như trên)
// tay phải đi từ dưới lên quá đầu (gần nửa vòng): nâng qua phía trước mặt, nếu không thì hướng vòng nhập nhằng và kiếm lật
// QUA_SAU: đang chạy kéo kiếm sau lưng mà đòn sau giơ kiếm lên cao: khuỷu mở ra bên phải, kiếm vòng lên từ sau vai
const QUA_SAU = [[-.75, .05, -.4, -.45, .45, -.75, -.6, -.5, -.6, 0], [-.85, -.2, -.2, -.7, .2, -.65, -.3, .5, -.8, 10], [-.8, .2, .1, -.6, .7, -.4, -.5, .1, -.85, 0], [-.9, -.3, .1, -.95, .1, -.1, .1, .6, -.8, 20]].map(a => ({ u: V3(...a.slice(0, 3)).normalize(), v: V3(...a.slice(3, 6)).normalize(), song: V3(...a.slice(6, 9)).normalize(), goc: a[9] }));
const QUA = { u: V3(0, -.1, 1).normalize(), v: V3(0, .57, .82), song: V3(0, .82, -.57) }, QUA_HA = { u: V3(-.35, -.93, .1).normalize(), v: V3(-.3, -.95, .1).normalize(), song: V3(0, .1, .99) }, QUA_NGANG = { u: QUA_HA.u, v: V3(-.45, -.85, .25).normalize(), song: V3(-.8, .35, .5).normalize(), goc: 48 }, quayQua = (a, m, b, w) => quay(quay(a, m, w), quay(m, b, w), w);
// đòn dưới đất mà đánh từ trên không (khong) thì đáp xuống phải lún
function khungChuoi(S, nv, t) {
  let i = S.length - 1; while (i && t < S[i].bd) i--; const s = S[i], x = t - s.bd, kh = (o, u) => { const k = doi(khung2(o.id, nv, Math.max(0, u), o.q), o.z, o.x || 0); k.tay.Right.vong = true; if (o.cam === 'dao' || VK[o.cam]?.can) { const w = DI[o.id] ? 1 : Math.max(1 - em(u / .22), NGA[o.id]?.nam ? 0 : em((u - giay3(o.id, nv.ai, NGA[o.id]?.T ?? 9) + .35) / .35)); if (o.cam === 'dao') theVac(k, w); else theCan(k, w, o.cam); }   /* cam: vũ khí đang cầm khi làm động tác chung */ const c = o.khong ? o.cao(t - o.bd) : 0; if (c) { k.hong.y += c; for (const q in k.chan) { k.chan[q].p.y += c; k.chan[q].chuc += kep(c * 1.4, 0, .5); } } else if (o.khong && o.id !== 'kd_nhay_bo' && o.id !== 'dao_nhay_bo') { const y = t - o.bd - o.roi; if (y < .5) k.hong.y -= o.lun * Math.exp(-y * 9) * Math.sin(Math.min(y * 13, Math.PI)); } return k; }, b = kh(s, Math.max(s.t0 + x, s.san || 0)); if (x >= s.tron) return b;
  const T = S[i - 1], a = kh(T, T.t0 + (TRAI[s.id] ? s.bd - T.bd + x * .3 : t - T.bd)), w = em(x / s.tron), wt = em(x / s.tron * 1.08 - .08), r = { ...b, chan: {}, tay: {} };   // thân đi trước, tay theo sau
  r.hong = a.hong.clone().lerp(b.hong, w); for (const q of ['qh', 'qn', 'qd']) r[q] = a[q].clone().slerp(b[q], w);
  for (const c of ['Left', 'Right']) { const A = a.tay[c], B = b.tay[c], kho = !A.song && !B.song && A.v && B.v, giua_ = kho ? { u: trucNho(s.truc ||= {}, c + 'u', A.u, B.u), v: trucNho(s.truc, c + 'v', A.v, B.v) } : {}, duongTay = (q, e) => { const M = s.qua && c === 'Right' ? s.qua[q] : giua_[q]; return M ? quayQua(A[q], M, B[q], e) : quay(A[q], B[q], e); }, di = q => duongTay(q, wt), o = r.tay[c] = { u: di('u'), v: di('v'), l: A.l.clone().lerp(B.l, wt) }; if (!A.song !== !B.song) { const Z = A.song ? A : B; o.song = Z.song.clone(); o.goc = Z.goc; o.vong = true; if (r.tk) delete o.song; } else if (A.song) { o.song = di('song'); o.goc = A.goc + (B.goc - A.goc) * wt + (c === 'Right' && s.qua?.goc || 0) * Math.sin(Math.PI * wt); o.vong = true; }
    if (kho) { const duong = e => duongTay('v', e).clone().normalize(), sach = (x, v) => x.addScaledVector(v, -x.dot(v)), mang = (x, tu, den) => { let p = duong(tu); for (let k = 1; k <= 12; k++) { const q = duong(tu + (den - tu) * k / 12); x.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(p, q)); p = q; } return x; }, m = sach(A.l.clone(), duong(0)), n = sach(B.l.clone(), duong(1)); if (m.length() > .05 && n.length() > .05) { const G = s.lat ||= {}, giua = mang(m.normalize(), 0, wt), me = mang(giua.clone(), wt, 1); let g = Math.atan2(V3().crossVectors(me, n).dot(duong(1)), me.dot(n)); G[c] ??= g; g += Math.round((G[c] - g) / (2 * Math.PI)) * 2 * Math.PI; G[c] = g; o.l = giua.applyAxisAngle(duong(wt), g * wt); } }   // tay không: lòng bàn tay xoay dần quanh cẳng, trộn thẳng hai hướng thì có khung lật
    if (TRAI[s.id] && c === 'Left') { const m = .7 * em((-.35 - a.tay.Right.v.y) / .3) * em(x / s.tron / .25) * (1 - em((x / s.tron - .4) / .6)); o.u = o.u.clone().normalize().add(V3(.5 * m, 0, -.35 * m)).normalize(); o.v = o.v.clone().normalize().add(V3(.9 * m, 0, -.1 * m)).normalize(); }   // tay kiếm đang ở thấp trước bụng thì tay trái dạt ra ngoài nhường đường
    if (TRAI[s.id] && c === 'Right' && !s.qua && A.song && B.song) { const ben_ = k => { const { v, song } = k.tay.Right, d = v.clone().normalize(); return song.clone().addScaledVector(d, -song.dot(d)).normalize(); }, h = quay(huongKiem(a), huongKiem(b), wt).add(V3(0, .36 * em((.3 - ben_(a).dot(ben_(b))) / .8) * Math.sin(Math.PI * Math.min(1, wt * 1.5) ** .8), 0)).normalize(), v = o.v.clone().normalize(); { const d = h.dot(v) + .15; if (d < 0) h.addScaledVector(v, -d); const p = h.clone().addScaledVector(v, -h.dot(v)), m = .8 * Math.sin(Math.PI * wt) ** .5 - p.length(); if (m > 0) { const len = Y_.clone().addScaledVector(v, -v.y).normalize(); h.addScaledVector(len, m).normalize(); } }   // lưỡi không đi xuyên trục cẳng tay (bàn tay lật): vòng phía trên
      const g = v.angleTo(h); if (s.nguoc ??= huongKiem(s.a).dot(huongKiem(s.b)) < -.4) { const xu = em((-v.y - .5) / .3), M = V3(-.5 * xu, 1, .4 * xu), c = A.song.clone().normalize().multiplyScalar((1 - wt) ** 2).addScaledVector(M.addScaledVector(v, -M.dot(v)).normalize(), 2 * wt * (1 - wt)).addScaledVector(B.song.clone().normalize(), wt * wt); o.song = c.addScaledVector(v, -c.dot(v)).normalize(); o.goc = A.goc + (B.goc - A.goc) * wt + 30 * Math.sin(Math.PI * wt); }   // hai lưỡi gần ngược hướng: đổi bên dần qua phía trên và ngoài bên phải, trải cả đoạn nối
      else if (g > .05) { o.goc = g / RAD; o.song = h.addScaledVector(v, -h.dot(v)).normalize(); } }   // lưỡi kiếm đi đường ngắn nhất, phải đổi bên so với cẳng tay thì vòng nhẹ phía trên (đi xuyên trục cẳng thì bàn tay lật)
    const banC = (P, N, e) => P.F || N.F ? { F: banF(P).slerp(banF(N), e), Ft: banFt(P).slerp(banFt(N), e), theo: (P.theo || 0) + ((N.theo || 0) - (P.theo || 0)) * e } : {};
    // chân: đi từ chỗ đứng cuối đòn trước tới chỗ đứng đầu đòn sau; xa hơn 3 cm thì nhấc lên bước, không kéo lê
    if (s.khong) { const P = a.chan[c], N = b.chan[c], e = em(x / s.tron); r.chan[c] = { p: P.p.clone().lerp(N.p, e), yaw: gocNgan(P.yaw, N.yaw, e), chuc: P.chuc + (N.chuc - P.chuc) * e, goi: P.goi.clone().lerp(N.goi, e), ...banC(P, N, e) }; continue; }
    const P = s.a.chan[c], N = s.b.chan[c], p0 = P.p.clone(); p0.z += T.z; p0.x += T.x || 0; const p1 = N.p.clone(); p1.z += s.z; p1.x += s.x || 0; let cach = Math.hypot(p1.x - p0.x, p1.z - p0.z); if (s.q) { const m = (c, q, i) => q[i] + .16 * (i === 'x' ? Math.sin(c.yaw) : Math.cos(c.yaw)); cach = Math.max(cach, .8 * Math.hypot(m(N, p1, 'x') - m(P, p0, 'x'), m(N, p1, 'z') - m(P, p0, 'z'))); }   // tay không: xoay bàn chân cũng phải nhấc
    const e = em(x / s.tron), tr = (m, n) => m + (n - m) * e; const p = p0.clone().lerp(p1, e); p.y += Math.sin(Math.PI * e) * kep((cach - .03) * .35, 0, .13);
    r.chan[c] = { p, yaw: gocNgan(P.yaw, N.yaw, e), chuc: tr(P.chuc, N.chuc) + Math.sin(Math.PI * e) * kep(cach, 0, .4), goi: a.chan[c].goi.clone().lerp(b.chan[c].goi, e), ...banC(P, N, e) }; }
  { const nk = q => (a.nk?.[q] || 0) + ((b.nk?.[q] || 0) - (a.nk?.[q] || 0)) * wt; r.nk = { Left: nk('Left'), Right: nk('Right') }; } if (b.vo) r.vo = { ...b.vo, noi: 1 }; r.can = tronCan(a.can, b.can, wt); if (b.cap) r.cap = { ...b.cap, goc: b.hong.clone().sub(b.cap.h0), gr: b.cap.gr * wt, gl: b.cap.gl * wt }; else delete r.cap; if (a.kn || b.kn) { const o = { w: 0, ru: .42, wl: 0 }, A = a.kn || o, B_ = b.kn || o; r.kn = { w: A.w + (B_.w - A.w) * wt, ru: A.ru + (B_.ru - A.ru) * wt, wl: A.wl + (B_.wl - A.wl) * wt }; } for (const q of ['xoe', 'xoe2']) r[q] = (a[q] ?? 1) + ((b[q] ?? 1) - (a[q] ?? 1)) * wt; r.roi = tronRoi(a.roi, b.roi, wt); r.hai = (a.hai || 0) + ((b.hai || 0) - (a.hai || 0)) * w; r.lat = (a.lat || 0) + ((b.lat || 0) - (a.lat || 0)) * w; r.dat = a.dat || b.dat; r.nam = (a.nam || 0) + ((b.nam || 0) - (a.nam || 0)) * w; r.bat = s.khong ? b.bat : 0; return r;
}
// động tác ghép: độ dài, lúc rời được lấy từ chuỗi đã xếp
for (const id of ['gat_phan', 'thang_thu', 'dao_cuon', 'dao_keo']) { const L = lichNoi(id, 'nam'), c = L.at(-1); HAI[id] = { ten: NOI[id].ten, k: [[0, {}], [L.dai - .45, {}]] }; CUA[id][1] = c.bd + giay3(c.id, 'nam', CUA[c.id][1]) - c.t0; CUA[id][2] = CUA[c.id][2]; }
{ const T = BO_CHAY(DI.chay_kiem.T); HAI.bo_chay = { ten: 'Quay lưng bỏ chạy', k: [[0, {}], [T, {}]] }; CUA.bo_chay[1] = T - .12; }
// Người bị quật ở giây t: diễn phần bị quật rồi nằm im; có day = { id, t } thì từ giây day.t đứng dậy bằng động tác day.id
export function khungBi(bi, ai, t, day) {
  const a = khungNgan(bi, ai, t), u = day ? t - day.t : 0; if (u <= 0) return a; const o = khung2(day.id, { ai }, 0, true), k = khung2(day.id, { ai }, u, true), x = a.hong.x - o.hong.x, z = a.hong.z - o.hong.z;
  for (const p of [k.hong, k.chan.Left.p, k.chan.Right.p]) { p.x += x; p.z += z; } return u < .18 ? tronNga(a, k, em(u / .18)) : k;
}
// Theo dõi một người bị quật: buoc(t) mỗi khung, chon('lui' | 'toi' | 'bam') khi người chơi thao tác (bấm sớm lúc còn đang rơi thì chờ chạm đất), để yên DOI_DAY giây thì tự dậy
export function theoBi(bi) {
  const nam = NGAN[bi].T, KD = DAY[NAM_BI[bi] || 'ngua']; let cho = null;
  return { bi, t: 0, day: null, get nam() { return !this.day && this.t >= nam - .2; }, get con() { return Math.max(0, nam + DOI_DAY - this.t); }, get xong() { return !!this.day && this.t > this.day.t + NGA[this.day.id].T + .3; },
    chon(h) { if (!this.day) cho = KD[h]; }, buoc(t) { this.t = t; if (!this.day && t >= nam - .1) { const id = cho || (t >= nam + DOI_DAY ? KD.tu : null); if (id) this.day = { id, t }; } } };
}
