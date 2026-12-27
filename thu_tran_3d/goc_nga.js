/* Trúng đòn, choáng, ngã, đứng dậy (3D). Khác goc_2d.js: cả người nghiêng, nằm, lộn nên không suy từ góc nhìn ngang mà đặt khung thẳng trong 3D.
   Mỗi động tác = các đường cong thưa: [giây, { kênh: giá trị }], kênh nào không ghi thì đi tiếp theo đường cong của nó.
   Kênh: x y z hông (đơn vị chiều dài chân) | hp np dp cúi hông, ngực, đầu (độ, + = cúi, -90 = nằm ngửa) | hy ny dw xoay | hr nr dr nghiêng | dq đầu xoay quanh cổ
   chân R / L: rz ry rx cổ chân, rp nhấc gót, ra hướng mũi; rw 0..1 = theo góc đùi rd + gập gối rg (góc 2D: 0 trước, 90 xuống, -90 lên, 180 sau)
   tay phải: u v góc bắp, cẳng; ux vx phần ngang; goc kiếm so với cẳng tay; ph 1 = kiếm nằm ngang chĩa phải, -1 = ngang trước người chĩa trái | tay trái: b f bx fx | om 0..1 tay trái ôm bụng | nt nắm tay trái, nu 0..1 ngửa bàn tay trái | pn độ chếch lưỡi khi ph = -1 | qg xoay cả người trừ chỗ đặt bàn chân (độ, + = sang trái) | nam 0..1: thân tự nằm lên mặt đất (goc_nv.js) */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x));
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ')), tia = (a, n) => { const m = Math.sqrt(Math.max(0, 1 - n * n)); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); };
const SS = ['Left', 'Right'], CLIP = {}; await Promise.all(['ual_van', 'ual_day'].map(async k => { CLIP[k] = await (await fetch(`dong_that/${k}.json`)).json(); }));
// thế đứng thủ, trùng khung đầu của mọi đòn trong goc_2d.js
export const DUNG = { x: 0, y: .939, z: 0, hp: 6.5, np: 11, dp: 3, hy: 12, ny: 8, dw: 1, hr: 0, nr: 0, dr: 0, dq: 0, rz: .315, ry: 0, rx: -.13, rp: 0, ra: -8, rw: 0, rd: 90, rg: 20, lz: -.297, ly: 0, lx: .13, lp: 0, la: 48, lw: 0, ld: 90, lg: 20,
  u: 102, v: 30, ux: -.26, vx: .06, goc: 72, ph: 0, b: 100.5, f: 28.7, bx: .358, fx: -.37, nam: 0, om: 0, qg: 0, nt: .25, pn: .3, nu: 0 };
const dungO = (z, o = {}) => ({ ...DUNG, z, rz: z + .315, lz: z - .297, ...o });   // thế thủ ở chỗ khác
// nằm sấp, hông ở z
const SAP = z => ({ x: 0, z, y: -.05, hp: 90, np: 90, dp: 78, hy: 0, ny: 0, dw: 0, hr: 0, nr: 0, dr: 0, dq: 50, rz: z - .97, ry: .05, rx: -.15, rp: 122, ra: -10, lz: z - .93, ly: .05, lx: .17, lp: 122, la: 14, rw: 0, lw: 0, u: 5, ux: -.80, v: -4, vx: .1, goc: 50, ph: 1, b: 8, bx: .82, f: -4, fx: -.25, nam: 1 });
const NGUA_ = z => ({ x: 0, z, y: -.05, hp: -90, np: -88, dp: -84, hy: 0, ny: 0, dw: 0, rz: z + .97, ry: 0, rx: -.18, rp: -60, ra: -20, lz: z + .97, ly: 0, lx: .13, lp: -60, la: 20, rw: 0, lw: 0, u: 6, ux: -.45, v: 4, vx: -.15, goc: 50, ph: 1, b: 6, bx: .5, f: 4, fx: .1, nam: 1 });
const L360 = z => dungO(z, { hp: -353.5, np: -349, dp: -357 });

// Bay ngửa bật dậy: nhún, bật người ra sau bay ngang, áp cả lưng xuống đất, rồi co chân bật dậy bằng nửa sau của tr_bat (dời LON giây, dZ)
const LON = .34, dZ = -1.0, LON_K = L => [[0, DUNG], [.09, { z: -.03, y: .77, hp: 6, np: 22, dp: 2, hy: 6, ny: 4, u: 112, v: 62, b: 112, f: 62, rp: 4, lp: 16, lz: -.297, nam: 0 }],
  [.18, { z: -.24, y: .88, hp: -34, np: -30, dp: -10, hy: 0, ny: 0, u: 40, v: 0, ux: -.4, b: 36, f: -6, bx: .42, rz: .33, ry: .04, rp: 24, ra: -8, lz: -.20, ly: .06, lp: 34, la: 30 }],
  [.29, { z: -.66, y: .60, hp: -72, np: -68, dp: -40, u: 0, v: -20, ux: -.6, vx: -.1, ph: .7, goc: 58, b: 0, f: -20, bx: .62, fx: .1, rz: .26, ry: .66, rp: -24, lz: .16, ly: .54, lp: -16, la: 20, nam: .3 }],
  [.38, { z: -.94, y: .06, hp: -86, np: -82, dp: -52, u: 12, v: 6, ux: -.7, vx: -.2, ph: 1, goc: 54, b: 12, f: 6, bx: .72, fx: .2, rz: -.08, ry: .50, lz: -.14, ly: .44, nam: 1, rw: 0, lw: 0, rd: -100, rg: 70, ld: -96, lg: 76 }], [.44, { y: .03, z: -.98, rw: .45, lw: .45, dp: -60 }],
  ...L.filter(([t]) => t >= .2).map(([t, o]) => { const p = { ...o }; for (const q of ['z', 'rz', 'lz']) if (q in p) p[q] += dZ; return [t + LON, p]; })];
// Quay 180 độ sang trái, chân trái làm trụ, chân phải vòng qua rồi chân trái bước chỉnh. CQ = chỗ đứng sau khi quay
const CQ = [.10, -.25], QUAY_T = .66, quay180 = (o, [cx, cz]) => { const r = { ...o }; for (const [q, c] of [['x', cx], ['rx', cx], ['lx', cx], ['z', cz], ['rz', cz], ['lz', cz]]) if (q in o) r[q] = c - o[q]; for (const q of ['qg', 'ra', 'la']) if (q in o) r[q] = o[q] + 180; return r; };
const QUAY = [[0, DUNG], [.06, { y: .90, dw: 26, np: 15, rp: 24, qg: 5, rx: -.13, rz: .315, ry: 0, ra: -8, la: 48, lp: 6 }], [.15, { qg: 58, dw: 36, ny: 16, y: .90, x: .05, z: -.07, rx: .17, rz: .25, ry: .08, rp: 22, ra: 50, la: 74, lp: 14, u: 96, v: 34, b: 92, f: 22 }],
  [.25, { qg: 128, dw: 24, ny: 16, x: .11, z: -.20, rx: .41, rz: -.18, ry: .08, rp: 14, ra: 122, la: 134, lp: 20 }], [.33, { qg: 170, dw: 6, ny: 10, y: .865, x: .10, z: -.25, rx: .23, rz: -.565, ry: 0, rp: 0, ra: 172, la: 164, lp: 22, lx: .13, lz: -.297, ly: 0, np: 18, u: 106, v: 40 }],
  [.41, { lx: .05, lz: -.12, ly: .06, lp: 20, la: 200, qg: 182 }], [.48, { lx: -.03, lz: .047, ly: 0, lp: 0, la: 228 }], [QUAY_T, quay180(DUNG, CQ)]];
// Lộn tới: chúi, tay chống, vai lưng hông lần lượt chạm đất (nam: thân tự kê lên đất), chân co rồi đặt xuống đứng dậy
export const LT = 1.35; const vong360 = o => { const r = { ...o }; for (const q of ['hp', 'np', 'dp', 'u', 'v', 'b', 'f']) r[q] = o[q] + 360; return r; };
export const LON_TOI = [[0, DUNG], [.10, { y: .64, z: .08, hp: 30, np: 58, dp: 44, hy: 4, ny: 2, dw: 0, u: 84, v: 60, ux: -.4, b: 80, f: 62, rp: 8, lp: 40, ph: .4, goc: 60, rw: 0, lw: 0, nam: 0 }], [.19, { y: .52, z: .36, hp: 74, np: 112, dp: 164, hy: 0, ny: 0, u: 108, v: 84, b: 110, f: 90, rp: 46, lp: 64, ph: 1, rz: .315, ry: 0, lz: -.297, ly: 0, rw: 0, lw: 0, nam: .3 }],
  [.27, { y: .44, z: .66, hp: 136, np: 172, dp: 236, u: 176, v: 150, ux: -.5, b: 170, f: 146, bx: .45, rw: 1, lw: 1, rd: 146, rg: 84, ld: 158, lg: 80, nam: 1 }], [.37, { y: .16, z: .94, hp: 216, np: 250, dp: 304, u: 262, v: 236, b: 256, f: 230, rd: 200, rg: 118, ld: 206, lg: 122, nam: 1 }],
  [.46, { y: .02, z: 1.12, hp: 288, np: 316, dp: 350, u: 344, v: 314, b: 338, f: 308, rd: 278, rg: 122, ld: 290, lg: 128, rw: 1, lw: 1, nam: 1, rz: LT + .315, ry: .04, rp: 0, lz: LT + .10, ly: .08, lp: 6 }], [.55, { y: .30, z: 1.22, hp: 352, np: 384, dp: 384, u: 410, v: 368, b: 404, f: 364, rw: .15, lw: .15, ry: 0, ly: .02, nam: .2, ph: .7 }],
  [.60, { rw: 0, lw: 0, nam: 0, lp: 10, ly: 0 }], [.68, { y: .60, z: 1.30, lz: LT + .10, ly: 0, hp: 378, np: 396, dp: 376, u: 452, v: 396, ph: .1, goc: 66, b: 450, f: 400, lp: 30 }], [.76, { lz: LT - .12, ly: .07, lp: 26 }], [.84, { y: .82, z: LT, np: 382, lz: LT - .297, ly: 0, lp: 6 }], [1.08, vong360(dungO(LT))]];
const KEY = {
  tr_nhe: { ten: 'Trúng đòn nhẹ', k: [[0, DUNG],
    [.05, { z: -.05, y: .925, hp: 0, np: -15, dp: 2, ny: 20, u: 80, v: 12, b: 72, f: 2, lz: -.31, ly: .01, lp: 14 }],
    [.12, { z: -.15, y: .89, hp: -6, np: -25, dp: -30, hy: 20, ny: 28, u: 58, v: -18, goc: 62, b: 48, f: -28, ly: .07, lp: 24, lz: -.45 }],
    [.19, { lz: -.547, ly: 0, lp: 10 }], [.27, { z: -.24, y: .80, hp: 11, np: 27, dp: 24, hy: 12, ny: 2, u: 104, v: 52, b: 112, f: 62, lp: 4, rz: .315 }],
    [.42, { z: -.25, y: .83, np: 22, dp: 12, rz: .30, ry: .02, rp: 14 }], [.50, { rz: .17, ry: .06, rp: 18 }], [.58, { rz: .065, ry: 0, rp: 0 }], [.84, dungO(-.25)]], ra: .42 },
  // ---- lô 4: trúng đòn theo hướng, phá thủ, đỡ trượt, rơi, máu thấp. nr + = nghiêng sang phải
  tr_trai: { ten: 'Trúng đòn từ trái', k: [[0, DUNG], [.035, { x: -.04, y: .925, nr: 14, hr: 4, dr: -14, dw: 10, ny: -6, u: 90, v: 20, b: 82, f: 10, bx: .5 }],
    [.095, { x: -.13, y: .89, nr: 25, hr: 9, dr: 12, dw: -18, hy: 0, ny: -24, np: 14, rx: -.24, ry: .07, rp: 14, u: 112, v: 44, ux: -.5, b: 70, f: 0, bx: .72 }], [.17, { rx: -.33, ry: 0, rp: 0 }],
    [.26, { x: -.23, y: .79, nr: 17, hr: 3, dr: 10, np: 26, dp: 20, ny: -14, u: 98, v: 50, b: 96, f: 44, bx: .5 }], [.42, { x: -.23, y: .84, nr: 5, np: 20 }], [.44, { lx: .13, ly: 0 }], [.54, { lx: .02, ly: .06, lp: 16 }], [.64, { lx: -.07, ly: 0, lp: 0 }], [.88, dungO(0, { x: -.20, rx: -.33, lx: -.07 })]], ra: .48 },
  tr_phai: { ten: 'Trúng đòn từ phải', k: [[0, DUNG], [.035, { x: .04, y: .925, nr: -14, hr: -4, dr: 14, dw: -10, ny: 22, u: 84, v: 12, ux: -.45, b: 104, f: 34 }],
    [.095, { x: .13, y: .89, nr: -25, hr: -9, dr: -12, dw: 16, hy: 24, ny: 38, np: 14, lx: .24, ly: .07, lp: 14, u: 70, v: -6, ux: -.62, b: 110, f: 52, bx: .5, fx: -.2 }], [.17, { lx: .33, ly: 0, lp: 0 }],
    [.26, { x: .23, y: .79, nr: -17, hr: -3, dr: -10, np: 26, dp: 20, ny: 26, u: 98, v: 48, ux: -.4, b: 100, f: 50 }], [.42, { x: .23, y: .84, nr: -5, np: 20 }], [.44, { rx: -.13, ry: 0 }], [.54, { rx: -.02, ry: .06, rp: 16 }], [.64, { rx: .07, ry: 0, rp: 0 }], [.88, dungO(0, { x: .20, rx: .07, lx: .33 })]], ra: .48 },
  tr_sau: { ten: 'Trúng đòn từ sau', k: [[0, DUNG], [.045, { z: .05, y: .93, hp: 12, np: -18, dp: -30, u: 122, v: 54, vx: -.1, b: 124, f: 70, lp: 20 }], [.13, { z: .22, y: .90, hp: 24, np: 14, dp: -28, u: 62, v: 14, ux: -.45, b: 52, f: 6, bx: .55, lz: .10, ly: .13, lp: 34 }],
    [.19, { lz: .46, ly: .08, lp: 6 }], [.24, { z: .46, y: .82, hp: 28, np: 44, dp: 2, u: 52, v: 20, b: 54, f: 16, lz: .62, ly: 0, lp: 0, la: 24, rz: .315, ry: 0, rp: 30 }], [.36, { z: .70, y: .86, np: 46, dp: 10, hp: 24, rz: .80, ry: .13, rp: 26 }], [.43, { rz: 1.12, ry: .07, rp: 4 }], [.48, { z: .92, rz: 1.232, ry: 0, rp: -2, lp: 20 }],
    [.58, { z: 1.0, y: .73, hp: 20, np: 42, dp: 30, rp: 0, lp: 34, la: 40, u: 86, v: 40, b: 90, f: 44 }], [.78, { z: .95, y: .86, np: 22, dp: 12, lp: 10 }], [1.05, dungO(.917)]], ra: .66 },
  tr_bung: { ten: 'Trúng đòn vào bụng', k: [[0, DUNG], [.05, { z: -.06, y: .95, hp: 14, np: 22, dp: -12, u: 76, v: 4, b: 68, f: -4, bx: .3, fx: -.2, lp: 10 }],
    [.12, { z: -.17, y: .93, hp: 28, np: 56, dp: 30, u: 58, v: 8, b: 54, f: 0, lz: -.42, ly: .06, lp: 20 }], [.20, { lz: -.547, ly: 0, lp: 6 }],
    [.28, { z: -.23, y: .77, hp: 24, np: 62, dp: 44, u: 92, v: 66, b: 92, f: 38, bx: .5, fx: -.72, om: 1 }], [.40, { y: .72, np: 68, dp: 50 }], [.52, { y: .78, np: 54, dp: 34, nr: 5 }], [.62, { y: .75, np: 58, dp: 42, om: 1 }], [.72, { y: .78, np: 48, rz: .315, ry: 0 }], [.82, { np: 36, dp: 22, rz: .17, ry: .06, rp: 16, b: 96, f: 38, bx: .5, fx: -.72, om: .9 }], [.92, { rz: .065, ry: 0, rp: 0 }], [1.22, dungO(-.25)]], ra: .80 },
  tr_dau: { ten: 'Trúng đòn vào đầu', k: [[0, DUNG], [.04, { z: -.02, np: 2, dp: -30, dw: 8 }], [.10, { z: -.11, y: .93, hp: -8, np: -28, dp: -50, dw: 16, u: 70, v: 4, b: 60, f: -16, lz: -.42, ly: .06, lp: 20 }], [.18, { z: -.19, np: -26, dp: -40, lz: -.547, ly: 0, lp: 8 }],
    [.34, { z: -.24, y: .81, hp: 8, np: 22, dp: 30, dr: 10, dw: -8, u: 100, v: 56, b: 34, f: -104, bx: .30, fx: -.52 }], [.48, { dr: -9, dp: 24, dw: 10, b: 32, f: -108, bx: .30, fx: -.52 }], [.50, { rz: .315, ry: 0 }], [.58, { rz: .19, ry: .06, rp: 16 }], [.66, { rz: .065, ry: 0, rp: 0, dr: 6, dw: -4, np: 20 }], [.74, { b: 40, f: -90 }], [1.02, dungO(-.25)]], ra: .62 },
  tr_chan: { ten: 'Trúng đòn vào chân', k: [[0, DUNG], [.045, { rz: .10, ry: .07, rp: 30, y: .92, np: 4, dp: -8, u: 108, v: 40, b: 104, f: 34 }], [.12, { rz: -.62, ry: .34, rx: -.26, rp: 74, y: .85, z: .10, hp: 30, hr: 10, np: 40, dp: -28, nr: 14, dr: -8, u: 58, v: -8, ux: -.55, b: 40, f: -30, bx: .70 }],
    [.20, { rz: -.70, ry: .44, rp: 84, z: .20, y: .76, hp: 38, np: 54, dp: -22, u: 50, v: 6, b: 50, f: -8, lp: 26 }], [.29, { rz: -.02, ry: .20, rp: 30, z: .24, y: .72, hp: 30, np: 50, hr: 5, u: 62, v: 26, b: 62, f: 16, lp: 34 }], [.345, { rz: .37, ry: .10, rp: -8 }], [.385, { rz: .44, ry: 0, rx: -.16, rp: 0, z: .20, y: .69, hp: 22, np: 48, dp: 6, nr: 8 }],
    [.45, { y: .63, z: .20, np: 52, dp: 26, hr: 0, u: 88, v: 48, b: 88, f: 44, bx: .5 }], [.62, { y: .74, z: .13, np: 38, dp: 14, nr: 3, lp: 24 }], [.70, { rz: .44, ry: 0 }], [.80, { rz: .37, ry: .06, y: .82, z: .06 }], [.90, { rz: .315, ry: 0, rx: -.13, np: 20 }], [1.12, DUNG]], ra: .92 },
  tr_khong: { ten: 'Hất tung rồi rơi', nam: 'ngua', k: [[0, DUNG], [.05, { y: 1.0, z: -.03, hp: -6, np: -20, dp: -38, u: 112, v: 56, b: 112, f: 58, rp: 40, lp: 40, rw: 0, lw: 0 }], [.14, { y: 1.19, z: -.14, hp: -26, np: -38, dp: -46, rw: 1, lw: 1, rd: 84, rg: 34, ld: 100, lg: 40, u: 78, v: 36, ux: -.45, b: 74, f: 30, bx: .5, nam: 0 }],
    [.32, { y: 1.36, z: -.40, hp: -56, np: -50, dp: -36, rd: 34, rg: 48, ld: 52, lg: 60, u: 6, v: -22, ux: -.6, b: 0, f: -30, bx: .64, nam: .3 }], [.56, { y: 1.0, z: -.68, hp: -76, np: -70, dp: -52, rd: -18, rg: 40, ld: -4, lg: 54, u: -34, v: -58, b: -38, f: -62, nam: .9, ph: .6 }],
    [.77, { y: .03, z: -.92, hp: -86, np: -84, dp: -58, rd: -40, rg: 50, ld: -28, lg: 58, u: 6, v: 4, ux: -.72, vx: -.3, ph: 1, goc: 54, b: 4, f: 4, bx: .74, fx: .3, nam: 1, rz: -.10, ry: .30, lz: -.10, ly: .30, rw: 1, lw: 1 }], [.88, { y: .20, z: -1.0, hp: -80, np: -78, dp: -88, rd: -10, rg: 30, ld: 0, lg: 34, u: -8, v: -14, b: -10, f: -16, rw: 1, lw: 1 }],
    [.99, { y: -.02, z: -1.05, hp: -90, np: -88, dp: -70, u: 5, v: 3, b: 5, f: 3, rw: .5, lw: .5, rz: -.09, ry: .16, lz: -.09, ly: .13 }], [1.06, { ...NGUA_(-1.06), y: .015, ry: .06, ly: .04, rw: .1, lw: .1 }], [1.14, { y: -.05, ry: 0, ly: 0, rw: 0, lw: 0 }], [1.6, NGUA_(-1.06)]], den: 1.1 },
  tr_pha: { ten: 'Bị phá thủ', k: [[0, DUNG], [.05, { y: .93, np: -2, u: 66, v: -30, b: 62, f: -36, z: -.02 }], [.12, { z: -.12, y: .92, hp: -8, np: -28, dp: 6, u: -14, v: -66, ux: -.55, vx: -.3, b: -18, f: -70, bx: .62, fx: .35, lz: -.42, ly: .06, lp: 20 }], [.20, { lz: -.56, ly: 0, lp: 6 }],
    [.28, { z: -.29, y: .85, np: -22, dp: 12, u: 8, v: -40, ux: -.78, b: 14, f: -36, bx: .82, rz: .315, ry: 0, rp: -6 }], [.38, { rz: .08, ry: .07, rp: 14 }], [.47, { z: -.42, y: .83, np: -6, rz: -.188, ry: 0, rp: 0, u: 46, v: 6, ux: -.75, b: 50, f: 4, bx: .78 }], [.52, { lz: -.56, ly: 0, lp: 10 }], [.61, { lz: -.70, ly: .06, lp: 22 }],
    [.70, { z: -.52, y: .77, np: 26, dp: 22, lz: -.80, ly: 0, lp: 4, u: 92, v: 66, ux: -.45, vx: 0, b: 98, f: 70, bx: .45, fx: 0 }], [.84, { y: .74, np: 36, dp: 30, hp: 14 }], [1.02, { y: .78, np: 30, dp: 22 }], [1.36, dungO(-.503)]], ra: 1.02 },
  tr_truot: { ten: 'Đỡ nặng, trượt lùi', k: [[0, DUNG], [.08, { y: .85, np: 20, hp: 10, dp: 12, u: 62, v: -22, ux: -.14, vx: .02, goc: 86, ph: -.9, b: 60, f: -26, bx: .16, fx: .14, rz: .33, lz: -.34 }],
    [.13, { z: -.09, y: .79, hp: 4, np: 6, dp: 18, u: 74, v: -40, ph: -1, b: 72, f: -44, rz: .25, lz: -.45, rp: -4, lp: 4 }], [.22, { z: -.31, y: .75, hp: 16, np: 24, dp: 14, rz: .03, lz: -.70 }], [.33, { z: -.47, y: .73, hp: 20, np: 32, dp: 10, rz: -.13, lz: -.87 }], [.45, { z: -.555, rz: -.215, lz: -.955 }], [.58, { z: -.59, y: .74, hp: 20, np: 34, rz: -.245, lz: -.985, rp: 0, u: 70, v: -34, ph: -1, b: 68, f: -38 }],
    [.72, { y: .80, np: 26, dp: 10, u: 98, v: -4, goc: 78, ph: -.3, b: 98, f: -4, lz: -.985, ly: 0 }], [.80, { lz: -.93, ly: .04, lp: 12 }], [.88, { lz: -.857, ly: 0, lp: 0 }], [1.10, dungO(-.56)]], ra: .74 },
  tr_yeu: { ten: 'Đứng khi máu thấp', k: [[0, DUNG], [.36, { y: .82, x: -.02, hp: 18, np: 46, dp: 34, nr: 7, dr: 5, ny: 2, u: 94, v: 76, ux: -.46, vx: -.34, goc: 42, b: 90, f: 26, bx: .52, fx: -.80, om: 1 }],
    ...[.8, 1.7, 2.6].flatMap((t, i) => [[t, { x: i % 2 ? .03 : -.03, y: .865, np: 32, dp: 10, nr: i % 2 ? -1 : 8 }], [t + .42, { y: .80, np: 52, dp: 42, dr: i % 2 ? -5 : 6 }]]), [3.2, { u: 94, v: 75, ux: -.46, vx: -.34, goc: 42, b: 90, f: 26, bx: .52, fx: -.80, om: 1 }], [3.65, DUNG]], ra: .30 },
  // ---- hết lô 4
  // ---- lô 5: động tác chủ động (chu: xếp hàng chờ như đòn, không cắt ngang)
  quay_nguoi: { ten: 'Quay người đổi hướng', chu: 1, k: [], ra: 1.52 },   // khung dựng ở dưới từ QUAY: quay ra sau, nhìn, quay lại
  thang_kiem: { ten: 'Giơ kiếm mừng thắng', chu: 1, an: 1, k: [[0, DUNG], [.14, { y: .86, np: 18, dp: 12, u: 116, v: 46, b: 112, f: 40 }], [.32, { y: .95, z: .02, hp: 0, np: -9, dp: -16, ny: 14, u: -52, v: -84, ux: -.30, vx: -.06, goc: 16, b: 118, f: 34, bx: .66, fx: -.72, nt: .8 }],
    [.40, { y: .93, np: -6, u: -46, v: -80 }], [.60, { y: .895, np: 4, dp: -6, u: -14, v: -52, ny: 6 }], [.74, { y: .955, np: -13, dp: -20, u: -56, v: -86, ny: 16 }], [.87, { y: .895, np: 2, dp: -8, u: -18, v: -54, ny: 6 }], [1.0, { y: .935, np: -7, dp: -10, u: -48, v: -81, b: 118, f: 34, bx: .66, fx: -.72, goc: 16, nt: .8 }], [1.36, DUNG]], ra: 1.30 },
  phong_am: { ten: 'Phóng ám khí', chu: 1, k: [[0, DUNG], [.09, { y: .90, hy: 8, ny: 0, dw: 2, b: 84, f: 40, bx: .10, fx: -.72, nt: .7 }],
    [.21, { y: .81, z: -.11, hy: -18, ny: -42, np: 2, dp: 6, nr: 4, b: 30, f: -118, bx: -.34, fx: -.50, nt: .85, u: 112, v: 44, ux: -.5, rp: 8 }], [.25, { ny: -22, b: 18, f: -84, bx: -.12, fx: -.34 }],
    [.29, { y: .84, z: .13, hy: 28, ny: 32, np: 20, nr: 0, b: 6, f: -4, bx: .30, fx: .16, nt: .5, lp: 26, rp: 0 }], [.31, { nt: 0 }], [.38, { y: .82, z: .17, hy: 32, ny: 44, np: 28, b: 22, f: 14, bx: .56, fx: .40, nt: 0, u: 118, v: 52 }], [.54, { y: .885, z: .07, b: 62, f: 24, nt: .1, lp: 14, np: 18 }], [.88, DUNG]], ra: .46 },
  tum_ao: { ten: 'Túm áo kéo lại', chu: 1, k: [[0, DUNG], [.11, { y: .85, z: .02, hy: 24, ny: 26, np: 8, b: 122, f: 14, bx: .36, fx: -.20, nt: 0, u: 116, v: 50, ux: -.5, rz: .315, ry: 0 }], [.16, { rz: .42, ry: .06 }],
    [.21, { y: .84, z: .24, hy: -4, ny: -24, np: 16, b: 4, f: -6, bx: .10, fx: -.12, nt: 0, rz: .56, ry: 0, lp: 28 }], [.26, { z: .27, np: 18, nt: 1, b: 2, f: -8 }], [.31, { b: 14, f: -8, nt: 1, z: .25 }],
    [.44, { y: .73, z: -.05, hp: -4, hy: 34, ny: 46, np: -12, dp: 14, b: 128, f: -6, bx: .40, fx: -.52, lp: 4, u: 108, v: 54 }], [.54, { y: .76, z: -.02, np: -4, b: 122, f: -2 }], [.66, { y: .79, z: .05, np: 4, b: 116, f: 8, nt: 1, lz: -.297, ly: 0 }], [.76, { lz: -.16, ly: .06, lp: 20 }], [.86, { lz: -.052, ly: 0, lp: 0, nt: .5 }], [1.10, dungO(.245)]], ra: .66 },
  dau_hang: { ten: 'Quỳ dâng kiếm xin hàng', chu: 1, k: [[0, DUNG], [.14, { y: .89, np: 18, dp: 22, u: 104, v: 40, rp: 16, rz: .315, ry: 0 }], [.26, { rz: .02, ry: .09, rp: 28 }], [.38, { rz: -.32, ry: 0, rp: 22, y: .78, z: -.06, np: 16, dp: 26, lz: -.28, ly: 0, lp: 26, u: 88, v: 20, b: 92, f: 24 }],
    [.60, { y: .46, z: .22, hp: 0, np: 10, dp: 20, rz: -.25, ry: .13, rp: 62, ra: -4, lz: -.20, ly: .13, lp: 62, la: 8, hy: 2, ny: 0 }], [.68, { y: .42, np: 20, dp: 30, u: 56, v: 12, ux: -.16, vx: .02, goc: 72, ph: 0, pn: .02, b: 66, f: 20, bx: .12, fx: -.04, nt: .1, nu: 0 }], [.92, { y: .435, u: 12, v: -8, ux: -.10, vx: .04, goc: 90, ph: -1, b: 16, f: -1, bx: .12, fx: -.04, nt: .12, nu: 1, np: 12, dp: 20 }],
    [1.15, { y: .43, u: 4, v: -14, b: 9, f: -8, np: 30, dp: 48 }], [1.5, { y: .44, np: 26, dp: 45, u: 2 }], [1.85, { y: .428, np: 32, dp: 50, u: 5 }], [2.15, { y: .435, z: .22, hp: 0, u: 8, v: -12, ux: -.10, vx: .04, goc: 90, ph: -1, pn: .02, b: 13, f: -6, bx: .12, fx: -.04, nt: .12, nu: 1, np: 24, dp: 36, rz: -.25, ry: .13, rp: 62, ra: -4, hy: 2, ny: 0, lz: -.20, ly: .13, lp: 62, la: 8 }],
    [2.32, { rz: .10, ry: .15, rp: 16, y: .47, z: .16, np: 22, u: 60, v: 14, ph: -.1, goc: 74, b: 66, f: 24, nu: .3 }], [2.44, { rz: .315, ry: 0, rp: 0, ra: -8, y: .50, z: .12, np: 32, dp: 12, ph: 0, goc: 66, u: 98, v: 46, b: 100, f: 50, nu: 0 }], [2.62, { y: .68, z: .10, hp: 18, np: 34, lz: -.26, ly: .06, lp: 48, la: 30 }], [2.78, { y: .82, z: .04, lz: -.297, ly: 0, lp: 12, la: 48, np: 22 }], [3.05, DUNG]], ra: 2.80 },
  lon_toi: { ten: 'Lộn vòng tới', chu: 1, k: LON_TOI, ra: .84 },
  lon_ngang: { ten: 'Lộn vòng sang bên', chu: 1, k: [], ra: 1.0 },   // dựng ở dưới từ LON_TOI, xoay người sang phải rồi lộn
  bi_quat: { ten: 'Bị quật qua vai', nam: 'ngua', k: [[0, DUNG], [.10, { z: .12, y: .93, hp: 16, np: 26, dp: -12, u: 34, v: 6, b: 24, f: 0, rp: 36, lp: 44, rw: 0, lw: 0 }], [.17, { y: .97, z: .24, hp: 40, np: 54, dp: 20, rw: .5, lw: .5 }],
    [.24, { y: 1.02, z: .38, hp: 72, np: 84, dp: 60, rw: 1, lw: 1, rd: 150, rg: 26, ld: 168, lg: 34, u: 66, v: 30, ux: -.4, b: 56, f: 18, bx: .4, nam: 0, qg: 0 }], [.38, { y: 1.22, z: .66, hp: 152, np: 146, dp: 118, rd: 226, rg: 34, ld: 248, lg: 44, u: 104, v: 58, b: 96, f: 48, ph: .7 }],
    [.51, { y: .80, z: 1.02, hp: 226, np: 222, dp: 200, rd: 292, rg: 34, ld: 312, lg: 40, u: 58, v: 24, ux: -.6, b: 52, f: 18, bx: .6, nam: .7, ph: 1 }],
    [.60, { y: .03, z: 1.22, hp: 272, np: 270, dp: 306, rd: 322, rg: 26, ld: 336, lg: 34, u: 4, v: 4, ux: -.72, vx: -.3, goc: 54, b: 4, f: 4, bx: .74, fx: .3, nam: 1, ph: 1, rz: 2.16, ry: .30, lz: 2.16, ly: .30, rw: 1, lw: 1 }], [.70, { y: .23, z: 1.29, hp: 280, np: 282, dp: 266, rd: 336, rg: 30, ld: 346, lg: 34, u: -8, v: -14, b: -10, f: -16, rw: 1, lw: 1 }],
    [.81, { y: -.02, z: 1.34, hp: 270, np: 272, dp: 290, u: 5, v: 3, b: 5, f: 3, rw: .5, lw: .5, rz: 2.30, ry: .16, lz: 2.30, ly: .13 }], [.88, { ...NGUA_(1.35), hp: 270, np: 272, dp: 276, y: .015, ry: .06, ly: .04, rw: .1, lw: .1 }], [.96, { y: -.05, ry: 0, ly: 0, rw: 0, lw: 0 }], [1.45, { ...NGUA_(1.35), hp: 270, np: 272, dp: 276 }]], den: .95 },
  // ---- hết lô 5
  tr_choang: { ten: 'Choáng', k: [[0, DUNG],
    [.06, { z: -.05, np: -14, dp: -30, dr: 12, dw: 24, u: 84, v: 30, b: 80, f: 20, lp: 16 }], [.16, { z: -.16, x: .02, y: .88, np: -18, hp: -4, dp: -18, nr: -8, lz: -.50, ly: .06, lp: 22 }], [.26, { lz: -.66, ly: 0, lp: 6, lx: .2, z: -.26 }],
    [.40, { z: -.32, x: .10, y: .84, hp: 8, np: 18, dp: 26, nr: -12, hr: -5, dr: -16, dw: -10, u: 98, v: 84, ux: -.36, goc: 34, b: 80, f: 40, rz: .315, rp: 12 }],
    [.52, { rz: .10, ry: .06, rx: -.18, rp: 24 }], [.64, { rz: -.10, ry: 0, rx: -.22, rp: 0, z: -.36, x: .04 }],
    [.86, { x: -.10, z: -.38, y: .85, np: 24, dp: 34, nr: 12, hr: 5, dr: 16, dw: 14, u: 94, v: 86, goc: 32, b: 38, f: -112, bx: .42, fx: -.42 }], [.88, { lz: -.66, ly: 0, lx: .2, lp: 8 }], [.98, { ly: .09, lp: 20, lx: .1, lz: -.66 }], [1.10, { lz: -.64, ly: 0, lx: .06, lp: 6 }],
    [1.28, { x: .05, z: -.34, y: .82, np: 28, dp: 36, nr: -9, hr: -3, dr: -12, dw: -8, b: 34, f: -118 }], [1.34, { rx: -.22, rz: -.10, ry: 0 }], [1.44, { ry: .08, rx: -.17, rz: -.06, rp: 14 }], [1.54, { ry: 0, rx: -.13, rz: -.035, rp: 0, lx: .06, lz: -.64, ly: 0 }],
    [1.62, { x: 0, nr: 3, dr: 4, dw: 16, dp: 22, np: 22, b: 36, f: -112 }], [1.72, { dw: -18, dr: -4 }], [1.82, { dw: 12, dp: 12, np: 18, z: -.35, lx: .10, ly: .07, b: 60, f: -40, v: 70, goc: 50 }], [1.92, { lx: .13, lz: -.647, ly: 0, dw: -4 }], [2.2, dungO(-.35)]], ra: 1.75 },
  tr_guc: { ten: 'Gục ngã', nam: 'sap', k: [[0, DUNG],
    [.06, { z: -.05, np: -16, dp: -8, hp: 0, y: .92, u: 84, v: 20, b: 74, f: 6, rp: 14 }], [.14, { z: -.11, np: -20, dp: -28, y: .88, rz: .10, ry: .11, rp: 26 }], [.25, { rz: -.34, ry: 0, rp: 6, np: 4, dp: 8, y: .85, z: -.12, hp: 4, u: 96, v: 60, b: 98, f: 60 }],
    [.42, { y: .80, np: 14, dp: 24, hp: 2, lz: -.28, lp: 26, rz: -.325, rp: 26, u: 96, v: 84, goc: 46, b: 98, f: 86, bx: .24, fx: .02, z: -.08 }],
    [.62, { y: .44, z: .24, hp: -2, np: 6, dp: 12, rz: -.25, ry: .13, rp: 62, ra: -4, lz: -.20, ly: .13, lp: 62, la: 8, nam: 0 }], [.70, { y: .405, z: .22, np: 20, dp: 34 }], [.82, { y: .425, z: .20, np: 18, dp: 38, u: 94, v: 88, goc: 40, b: 94, f: 90 }],
    [1.02, { y: .43, z: .22, hp: 4, np: 22, dp: 40, rp: 66, lp: 66, ph: 0, dq: 0 }], [1.20, { y: .36, z: .43, hp: 36, np: 48, dp: 52, u: 70, v: 50, b: 74, f: 60, nam: .2 }], [1.34, { y: .14, z: .65, hp: 74, np: 76, dp: 58, u: 34, v: 10, ux: -.6, b: 40, f: 20, bx: .6, nam: 1, rp: 96, lp: 96, ph: .6 }],
    [1.42, { ...SAP(.74), y: -.02, np: 86, dp: 70, dq: 20 }], [1.50, { y: .035, dp: 80 }], [1.60, { y: -.05, dq: 50 }], [2.0, SAP(.74)]] },
  tr_van: { ten: 'Văng ngã', nam: 'ngua', clip: 'ual_van', T: 1.25, den: .82, xa: .62 },
  tr_ngua: { ten: 'Ngã ngửa', nam: 'ngua', k: [[0, DUNG],
    [.07, { z: -.03, y: .94, hp: -10, np: -20, dp: -8, u: 70, v: 0, b: 64, f: -10, rz: .36, ry: .06, rp: -14, lz: -.24, ly: .04, lp: 10, nam: 0 }],
    [.24, { z: -.24, y: .72, hp: -50, np: -56, dp: -34, hy: 0, ny: 0, u: -18, v: -46, ux: -.4, b: -26, f: -58, bx: .45, rz: .40, ry: .80, rp: -30, lz: .30, ly: .56, lp: -24, la: 20, nam: .4 }],
    [.40, { z: -.46, y: .10, hp: -76, np: -68, dp: -40, u: 30, v: 20, ux: -.72, vx: -.4, ph: 1, goc: 56, b: 30, f: 20, bx: .74, fx: .4, rz: .36, ry: .72, lz: .34, ly: .50, nam: 1 }],
    [.47, { y: .02, np: -84, dp: -80, u: 8, v: 6, b: 8, f: 6 }], [.54, { y: .10, z: -.52, hp: -82, dp: -92 }], [.62, { ...NGUA_(-.55), rz: .38, ry: .12, lz: .41, ly: .02, rx: -.16 }], [.68, { ry: 0, ly: .06, rz: .42 }], [.75, { ry: .05, ly: 0 }], [.82, { ry: 0 }], [1.25, NGUA_(-.55)]], den: .9 },
  tr_sap: { ten: 'Ngã sấp', nam: 'sap', k: [[0, DUNG],
    [.07, { z: .08, y: .93, hp: 12, np: -8, dp: -24, u: 118, v: 60, b: 120, f: 60, lp: 24 }],
    [.24, { z: .34, y: .74, hp: 40, np: 42, dp: 8, u: 40, v: 14, b: 34, f: 6, goc: 60, rz: .315, rp: 40, lz: -.14, ly: .18, lp: 66, hy: 4, ny: 0, nam: 0 }],
    [.40, { z: .60, y: .42, hp: 66, np: 60, dp: 24, u: 62, v: 48, ux: -.4, b: 58, f: 44, bx: .42, rz: .20, ry: .06, rp: 84, lz: -.18, ly: .34, lp: 100, ph: .5, nam: .6 }],
    [.50, { z: .72, y: .12, hp: 84, np: 74, dp: 44, u: 36, v: 20, ux: -.7, b: 32, f: 16, bx: .7, rz: -.02, ry: .34, rp: 110, lz: -.10, ly: .46, nam: 1, ph: 1 }],
    [.58, { ...SAP(.78), y: -.02, dp: 66, dq: 20, rz: -.12, ry: .40, lz: -.10, ly: .34 }], [.66, { y: .04 }], [.74, { y: -.05, dp: 80, ry: .16, rz: -.18, ly: .05, lz: -.15 }], [.82, { ry: .05 }], [.88, { ry: .10 }], [.95, { ry: .05 }], [1.3, SAP(.78)]] },
  tr_lon: { ten: 'Bay ngửa bật dậy', k: null, ra: 1.10 },
  tr_bat: { ten: 'Bật dậy', tu: 'ngua', k: [[0, NGUA_(0)],
    [.20, { y: .16, z: -.04, hp: -124, np: -84, dp: -58, rw: 1, lw: 1, rd: -122, rg: 58, ld: -116, lg: 64, rp: -30, lp: -30, u: -30, v: -80, ux: -.5, b: -30, f: -80, bx: .5, nam: 1 }],
    [.30, { y: .22, z: -.05, hp: -132, np: -86, dp: -56, rd: -134, ld: -128, rg: 62, lg: 68, u: -60, v: -100, b: -60, f: -100 }],
    [.42, { y: .52, z: .20, hp: -72, np: -78, dp: -66, rd: -24, rg: 26, ld: -18, lg: 30, u: -80, v: -96, b: -80, f: -96, nam: .6, ph: .4 }],
    [.54, { y: .74, z: .50, hp: -30, np: -40, dp: -30, rd: 42, rg: 76, ld: 62, lg: 80, rw: 1, lw: 1, rz: .915, ry: .05, lz: .303, ly: .05, u: -50, v: -40, b: -50, f: -50, nam: 0 }],
    [.62, { y: .54, z: .60, hp: 2, np: 14, dp: 6, rw: 0, lw: 0, rz: .915, ry: 0, rp: 0, ra: -8, lz: .303, ly: 0, lp: 24, la: 48, u: 30, v: 10, b: 34, f: 14 }],
    [.70, { y: .46, z: .62, hp: 18, np: 36, dp: 12, u: 84, v: 30, ph: 0, goc: 60, b: 92, f: 40 }], [.80, { y: .60, np: 32 }], [1.08, dungO(.60)]], ra: .76 },
  tr_chong: { ten: 'Chống tay dậy', tu: 'sap', k: [[0, SAP(0)],
    [.18, { np: 70, dp: 44, dq: 0, y: .0, hp: 86, u: 46, ux: -.5, v: 62, vx: .1, b: 46, bx: .5, f: 64, fx: -.05, ry: .05, rz: -.97, lz: -.93, rp: 100, lp: 96, nam: 1 }],
    [.34, { np: 46, dp: 22, y: .34, z: -.02, hp: 66, u: 78, v: 88, b: 76, f: 92, ux: -.3, bx: .34, rz: -.62, ry: .12, rp: 70, lz: -.86, ly: .10, lp: 62, nam: .4, ph: .6 }],
    [.48, { np: 48, dp: 14, y: .48, z: .02, hp: 46, rz: .20, ry: .06, rp: 20, ra: -8, rx: -.13, lz: -.70, lp: 60, la: 30, lx: .13, u: 84, v: 70, b: 80, f: 92, nam: 0, ph: 0 }],
    [.56, { rz: .315, ry: 0, rp: 0, lz: -.62 }], [.68, { y: .66, z: .06, hp: 26, np: 40, dp: 6, u: 96, v: 40, goc: 60, b: 98, f: 50, lz: -.50, ly: .07, lp: 34 }], [.80, { lz: -.297, ly: 0, lp: 8, y: .80, z: .03, np: 26 }], [1.05, dungO(0)]], ra: .72 },
  tr_day: { ten: 'Đứng dậy', tu: 'ngua', clip: 'ual_day', T: 1.70, ve: 1.0, ra: 1.22 },
};

KEY.tr_lon.k = LON_K(KEY.tr_bat.k);
KEY.quay_nguoi.k = [...QUAY, [.76, { dw: 44, ny: 14, y: .92, np: 10 }], [.90, { dw: -34, ny: -10, y: .905, np: 16 }], [1.0, quay180(DUNG, CQ)], ...QUAY.slice(1).map(([t, o]) => [t + 1.0, quay180(o, CQ)])];
{ const A = -82 * RAD, c = Math.cos(A), sn = Math.sin(A), S1 = 1.38, LX = S1 * sn, LZ = S1 * c, cham = sg => ({ x: (S1 + .04) * sn + sg * .11 * c, z: (S1 + .04) * c - sg * .11 * sn }), R = cham(-1), L = cham(1), K = KEY.lon_ngang.k = [];   // đi về bên phải (x âm): xoay hông sang, lộn, hai chân đáp theo hướng lộn rồi lần lượt bước về thế thủ
  for (const [t, o] of LON_TOI) { if (t > .70) break; const r = { ...o }, z = (o.z || 0) * .92; for (const q of ['rz', 'lz', 'ly', 'ry', 'lp', 'rp']) if (t > .4) delete r[q]; if (t && 'z' in o) { r.x = z * sn; r.z = z * c; } if (t === .10) r.qg = -46; if (t === .19) r.qg = -80;
    if (t === .46) Object.assign(r, { qg: -82, rx: R.x, rz: R.z, lx: L.x, lz: L.z, ra: -90, la: -68, ry: .04, ly: .08, rp: 0, lp: 0 }); if (t === .55) Object.assign(r, { qg: -82, ry: 0, ly: 0 }); if (t === .68) Object.assign(r, { qg: -66, x: 1.32 * sn, z: 1.32 * c }); K.push([t, r]); }
  K.push([.70, { rx: R.x, rz: R.z, ra: -90, ry: 0 }], [.77, { ry: .07, rp: 14, ra: -50 }], [.80, { qg: -34, y: .76, x: LX, z: LZ, np: 386 }], [.84, { rx: LX + DUNG.rx, rz: LZ + DUNG.rz, ra: -8, ry: 0, rp: 0, lx: L.x, lz: L.z, la: -68, ly: 0, lp: 10 }], [.92, { qg: -8, y: .85, ly: .06, lp: 22, la: 10 }], [1.0, { lx: LX + DUNG.lx, lz: LZ + DUNG.lz, la: 48, ly: 0, lp: 0 }], [1.20, { ...vong360(dungO(LZ)), x: LX, rx: LX + DUNG.rx, lx: LX + DUNG.lx }]); }
// ---- đường cong từng kênh (không vọt quá mốc)
export const lapKenh = (k, goc = DUNG) => { const C = {}; for (const [t, o] of k) for (const q in o) (C[q] ||= []).push([t, o[q]]); for (const q in goc) if (!C[q]) C[q] = [[0, goc[q]]]; return C; };
const DC = {}; for (const id in KEY) if (KEY[id].k) { DC[id] = lapKenh(KEY[id].k); KEY[id].T = KEY[id].k.at(-1)[0]; }
function doc(K, t) { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 1; while (t > K[i][0]) i++; const h = K[i][0] - K[i - 1][0], u = (t - K[i - 1][0]) / h, d = j => (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]), m = j => { if (j < 1 || j > n - 2) return 0; const a = d(j - 1), b = d(j); return a * b <= 0 ? 0 : Math.sign(a) * Math.min(Math.abs(a + b) / 2, 3 * Math.abs(a), 3 * Math.abs(b)); };
  return (2 * u ** 3 - 3 * u * u + 1) * K[i - 1][1] + (u ** 3 - 2 * u * u + u) * h * m(i - 1) + (3 * u * u - 2 * u ** 3) * K[i][1] + (u ** 3 - u * u) * h * m(i); }
export const docCong = doc;
const TRE = { nguc: .008, dau: -.022, bap: -.014, cang: -.032, kiem: -.045 };   // thân bị đánh đi trước, đầu, tay, kiếm văng theo sau
const LAN = new Set(['lon_toi', 'lon_ngang', 'bi_quat']);   // lộn nhào: lòng bàn tay trái xoay theo thân
const xoayBan = (p, a) => eul(p, a, 0);
const khungKey = (id, t, B) => khungKenh(DC[id], t, B, LAN.has(id));
export function khungKenh(C, t, B, lan) {   // C: đường cong từng kênh (lapKenh); lan: đang lộn nhào
  const g = (q, d = 0) => doc(C[q], t + d), y = g('y'), r = { chan: {}, tay: {}, na: { Right: .85, Left: g('nt') }, vay: 0, bat: 0, dat: 1, nam: g('nam') }, qg = g('qg'), Y = Q().setFromAxisAngle(V3(0, 1, 0), qg * RAD);
  r.hong = V3(g('x'), y, g('z') * B); r.qh = eul(g('hp'), g('hy'), g('hr')); r.qn = eul(g('np', TRE.nguc), g('ny', TRE.nguc), g('nr', TRE.nguc)); r.qd = eul(g('dp', TRE.dau), g('dw', TRE.dau), g('dr', TRE.dau)).multiply(eul(0, g('dq'), 0));
  for (const [s, c, sg] of [['Right', 'r', -1], ['Left', 'l', 1]]) { const w = em(g(c + 'w')), pit = g(c + 'p'), a = g(c + 'a'), p = V3(g(c + 'x'), Math.max(g(c + 'y'), Math.sin(kep(pit, 0, 90) * RAD) * .15), g(c + 'z') * B); let F = xoayBan(pit, a); const goi = V3(0, 0, 1).applyQuaternion(eul(g('hp'), (a - qg) * .8, 0)).add(V3(sg * .10, 0, 0)).applyQuaternion(Y);
    if (w > 0) { const d = g(c + 'd'), k = d + g(c + 'g'), f = V3(sg * .11, 0, 0).addScaledVector(tia(d, sg * .10), .5).addScaledVector(tia(k, sg * .02), .5).applyQuaternion(Y).add(r.hong); p.lerp(f, w); goi.lerp(tia((d + k) / 2 - 90, sg * .1).applyQuaternion(Y), w); F = F.clone().slerp(Y.clone().multiply(xoayBan(k - 90 + 24, 0)), w); }   // bàn chân nối theo cẳng, hơi duỗi mũi
    r.chan[s] = { p, goi, yaw: a * RAD, chuc: pit * RAD, F, Ft: F.clone().multiply(eul(-kep(pit, 0, 55) * (1 - w) * (pit < 75 ? 1 : .4), 0, 0)), theo: w }; }
  const v = g('v', TRE.cang), ph0 = g('ph', TRE.kiem), ph = em(Math.abs(ph0)); r.tay.Right = { u: tia(g('u', TRE.bap), g('ux')), v: tia(v, g('vx')), l: V3(0, 0, 1), song: tia(v - 90, 0).lerp(ph0 < 0 ? V3(1, g('pn'), 0) : V3(-1, .15, 0), ph).normalize(), goc: g('goc', TRE.kiem), vong: true };
  r.tay.Left = { u: tia(g('b', TRE.bap), g('bx')), v: tia(g('f', TRE.cang), g('fx')), l: lan ? V3(-.8, -.4, .2).applyAxisAngle(V3(1, 0, 0), (g('np', TRE.cang) - 11) * RAD) : V3(-.8, -.4, .2).lerp(V3(0, -1, 0), g('nam')) };
  { const w = em(g('nu')); if (w > 0) r.tay.Left.l = quay(r.tay.Left.l, V3(0, 1, 0), w); }
  if (qg) { for (const q of ['qh', 'qn', 'qd']) r[q].premultiply(Y); for (const s of SS) for (const q of ['u', 'v', 'l', 'song']) r.tay[s][q]?.applyQuaternion(Y); }
  { const o = em(g('om')); if (o > 0) { const S = V3(.2, 0, 0), d = V3(-.015, -.315, .165).sub(S), e = d.clone().normalize(), k = V3(.8, -.2, .3); k.addScaledVector(e, -k.dot(e)).normalize(); const E = d.clone().multiplyScalar(.5).addScaledVector(k, Math.sqrt(Math.max(0, .257 ** 2 - d.lengthSq() / 4))), L = r.tay.Left; L.u = quay(L.u, E.clone().applyQuaternion(r.qn), o); L.v = quay(L.v, d.clone().sub(E).applyQuaternion(r.qn), o); L.l.normalize().lerp(V3(-.1, .1, -1).applyQuaternion(r.qn), o); } }   // om: tay trái ôm bụng, tính trong hệ ngực nên cúi mấy tay cũng dính
  return r;
}
// ---- đoạn dựng sẵn (Quaternius, CC0): đọc khung, soi gương nếu cần, tay phải giữ kiếm
function khungClip(D, t, B) {
  const F = CLIP[D.clip], f = kep(t * F.fps, 0, F.n - 1.001), i = Math.floor(f), e = f - i, so = D.soi ? -1 : 1, doi = s => D.soi ? (s === 'Left' ? 'Right' : 'Left') : s, l3 = a => { const j = i * 3; return V3(so * (a[j] + (a[j + 3] - a[j]) * e), a[j + 1] + (a[j + 4] - a[j + 1]) * e, a[j + 2] + (a[j + 5] - a[j + 2]) * e); }, p = (s, k) => l3(F.v[doi(s) + k]);
  const h = k => { const a = F.q[k], j = i * 4, q = Q().fromArray(a, j).normalize().slerp(Q().fromArray(a, j + 4).normalize(), e); if (D.soi) { q.y *= -1; q.z *= -1; } return q; };
  const r = { hong: p('Left', 'UpLeg').add(p('Right', 'UpLeg')).multiplyScalar(.5), qh: h('hong'), qn: h('nguc'), qd: h('dau'), chan: {}, tay: {}, na: { Right: .85, Left: .2 }, vay: 0, bat: 0, dat: 1, nam: 0 };
  for (const s of SS) { const c = p(s, 'Foot'), goi = p(s, 'Leg').sub(p(s, 'UpLeg').add(c).multiplyScalar(.5)), m = F.mui[doi(s)], y0 = Q().setFromAxisAngle(V3(0, 1, 0), Math.atan2(so * m[0], m[2])); if (goi.length() < .06) goi.lerp(V3(0, 0, .06).applyQuaternion(r.qh), .6);
    const Fc = h(doi(s) + 'Foot').multiply(y0), Ft = h(doi(s) + 'ToeBase').multiply(y0), w = V3(0, 0, 1).applyQuaternion(Fc); r.chan[s] = { p: c, goi, yaw: Math.atan2(w.x, w.z), chuc: -Math.asin(kep(w.y, -1, 1)), F: Fc, Ft }; const a = p(s, 'Arm'), b = p(s, 'ForeArm'), v = p(s, 'Hand').sub(b).normalize(); r.tay[s] = { v, u: b.sub(a).normalize(), l: V3(0, -1, 0).applyQuaternion(h(doi(s) + 'Hand')) }; }
  const T = r.tay.Right, nga = Math.abs(V3(0, 1, 0).applyQuaternion(r.qn).y); T.song = V3(-1, .1, 0).lerp(tia(Math.atan2(-T.v.y, T.v.z) / RAD - 90, 0), em((nga - .35) / .5)).normalize(); T.goc = 60; T.vong = true; r.nam = 1 - em((nga - .3) / .5);
  const xa = (D.xa || 1) - 1; if (xa) { const d = r.hong.z * xa; r.hong.z += d; for (const s of SS) r.chan[s].p.z += d; } r.hong.z *= B; for (const s of SS) r.chan[s].p.z *= B; return r;
}
const doiZ = (k, z) => { k.hong.z += z; for (const s of SS) k.chan[s].p.z += z; return k; };
const quay = (a, b, w) => a.clone().normalize().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()), w));
export const banF = c => c.F || eul(c.chuc / RAD, c.yaw / RAD, 0);   // hướng bàn chân của mọi loại khung
export const banFt = c => c.Ft || banF(c).multiply(eul(-Math.max(0, Math.min(.9, c.chuc)) / RAD, 0, 0));
export function tronKhung(a, b, w) {
  if (w <= 0) return a; if (w >= 1) return b; const r = { ...b, hong: a.hong.clone().lerp(b.hong, w), chan: {}, tay: {}, dat: 1, nam: (a.nam || 0) + ((b.nam || 0) - (a.nam || 0)) * w }; for (const q of ['qh', 'qn', 'qd']) r[q] = a[q].clone().slerp(b[q], w);
  for (const s of SS) { const A = a.chan[s], C = b.chan[s], m = (x, y) => x + (y - x) * w; r.chan[s] = { p: A.p.clone().lerp(C.p, w), goi: A.goi.clone().normalize().lerp(C.goi.clone().normalize(), w), yaw: m(A.yaw, C.yaw), chuc: m(A.chuc, C.chuc), F: banF(A).slerp(banF(C), w), Ft: banFt(A).slerp(banFt(C), w), theo: m(A.theo || 0, C.theo || 0) };
    const S = a.tay[s], T = b.tay[s], o = r.tay[s] = { u: quay(S.u, T.u, w), v: quay(S.v, T.v, w), l: S.l.clone().lerp(T.l, w) }; if (S.song && T.song) { o.song = quay(S.song, T.song, w); o.goc = m(S.goc, T.goc); o.vong = true; } } return r;
}
const DAU = { ngua: B => khungClip(KEY.tr_day, 0, B) };   // thế nằm ngửa chung: khung đầu của đoạn đứng dậy
export const NGA = {}; for (const id in KEY) { const D = KEY[id]; NGA[id] = { ten: D.ten, T: D.T, nam: D.nam, tu: D.tu, ra: D.ra ?? D.ve ?? D.T, phan: !D.tu && !D.chu, an: D.an }; }
export const DAY_TU = { ngua: 'tr_day', sap: 'tr_chong' }, NGA_RA = { ngua: 'tr_ngua', sap: 'tr_sap' };   // nằm rồi mà bấm đòn khác: tự đứng dậy trước; bấm kiểu dậy lúc đang đứng: tự ngã trước
export function khungNga(id, ai, t) {
  const D = KEY[id], B = ai === 'nu' ? .95 : 1; t = kep(t / (ai === 'nu' ? .95 : 1), 0, D.T);
  // cuc: hướng khuỷu quay đều; không có nó thì lúc tay gần thẳng khuỷu lật phắt 60 độ
  if (D.k) { const k = khungKey(id, t, B); if (D.den && t > D.den) { const n = doiZ(DAU.ngua(B), 0), r = tronKhung(k, doiZ(n, k.hong.z - n.hong.z), em((t - D.den) / .25)), kk = khungKey(id, t, B), w = em((t - D.den) / .5); r.tay = { ...r.tay }; for (const s of ['Left', 'Right']) { const kh = (T, them) => { const g = T.u.clone().add(T.v), e = T.u.clone().addScaledVector(g, -T.u.dot(g) / g.lengthSq()).multiplyScalar(.28); if (them) e.add(V3(0, -.03, -.02).applyQuaternion(n.qn)); return e; }; r.tay[s] = { ...r.tay[s], l: quay(kk.tay[s].l, n.tay[s].l, w), cuc: quay(kh(kk.tay[s]), kh(n.tay[s], 1), w) }; } return r; } if (D.tu === 'ngua' && t < .14) return tronKhung(DAU.ngua(B), k, em(t / .14)); return k; }
  const k = khungClip(D, D.clip === 'ual_van' ? t + .05 : t, B);
  if (D.clip === 'ual_van') { if (t < .13) return tronKhung(khungKey('tr_nhe', 0, B), k, em(t / .13)); if (t > D.den) { const n = DAU.ngua(B); return tronKhung(k, doiZ(n, k.hong.z - n.hong.z), em((t - D.den) / .3)); } return k; }
  k.chan.Right.p.y += .07 * Math.sin(Math.PI * kep((t - .98) / .38, 0, 1));   // chân phải thu về: nhấc lên chứ không lê
  if (t > D.ve) { const d = khungKey('tr_nhe', 0, B), z = k.chan.Left.p.z - d.chan.Left.p.z, w = em((t - D.ve) / (D.T - D.ve)), r = tronKhung(k, doiZ(d, z), w); r.chan.Right.p.y += .11 * Math.sin(Math.PI * w); return r; }   // chân trái đang ở trước: bước chân phải lên về thế thủ
  return k;
}
// Quay lưng bỏ chạy: nửa đầu quay người, chạy quay lưng (khungDi xoay 180 độ), đứng lại rồi quay về. di(t): khung chạy; TC: giây chạy
export function khungBoChay(ai, t, di, TC) {
  const N = ai === 'nu' ? .95 : 1, Y = Q().setFromAxisAngle(V3(0, 1, 0), Math.PI), t1 = .40 * N, cx = CQ[0], cz = CQ[1] * N, doi = (k, x, z) => { for (const p of [k.hong, k.chan.Left.p, k.chan.Right.p]) { p.x += x; p.z += z; } return k; };
  const chay = u => { const k = di(u); for (const q of ['qh', 'qn', 'qd']) k[q].premultiply(Y); k.hong.applyQuaternion(Y); for (const s of SS) { const c = k.chan[s], F = Y.clone().multiply(banF(c)), Ft = Y.clone().multiply(banFt(c)); c.p.applyQuaternion(Y); c.goi.applyQuaternion(Y); c.yaw += Math.PI; c.F = F; c.Ft = Ft; for (const q of ['u', 'v', 'l', 'song']) k.tay[s][q]?.applyQuaternion(Y); } const m = Math.sin(Math.PI * kep((u - .30) / .75, 0, 1)) ** 2; k.qn.premultiply(Q().setFromAxisAngle(V3(0, 1, 0), -24 * RAD * m)); k.qd.premultiply(Q().setFromAxisAngle(V3(0, 1, 0), -98 * RAD * m)); return doi(k, cx, cz); };
  if (t < t1) return khungNga('quay_nguoi', ai, t); if (t < t1 + .22) return tronKhung(khungNga('quay_nguoi', ai, t), chay(t - t1), em((t - t1) / .22)); if (t < t1 + TC) return chay(t - t1);
  const c = chay(TC), d = khungNga('quay_nguoi', ai, 1.0 * N), k = khungNga('quay_nguoi', ai, 1.0 * N + t - t1 - TC); return doi(k, c.chan.Right.p.x - d.chan.Right.p.x, c.chan.Right.p.z - d.chan.Right.p.z);
}
export const BO_CHAY = TC => .40 + TC + QUAY_T;
