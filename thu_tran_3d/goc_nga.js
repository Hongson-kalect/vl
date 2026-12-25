/* Trúng đòn, choáng, ngã, đứng dậy (3D). Khác goc_2d.js: cả người nghiêng, nằm, lộn nên không suy từ góc nhìn ngang mà đặt khung thẳng trong 3D.
   Mỗi động tác = các đường cong thưa: [giây, { kênh: giá trị }], kênh nào không ghi thì đi tiếp theo đường cong của nó.
   Kênh: x y z hông (đơn vị chiều dài chân) | hp np dp cúi hông, ngực, đầu (độ, + = cúi, -90 = nằm ngửa) | hy ny dw xoay | hr nr dr nghiêng | dq đầu xoay quanh cổ
   chân R / L: rz ry rx cổ chân, rp nhấc gót, ra hướng mũi; rw 0..1 = theo góc đùi rd + gập gối rg (góc 2D: 0 trước, 90 xuống, -90 lên, 180 sau)
   tay phải: u v góc bắp, cẳng; ux vx phần ngang; goc kiếm so với cẳng tay; ph 1 = kiếm nằm ngang | tay trái: b f bx fx | nam 0..1: thân tự nằm lên mặt đất (goc_nv.js) */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x));
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ')), tia = (a, n) => { const m = Math.sqrt(Math.max(0, 1 - n * n)); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); };
const SS = ['Left', 'Right'], CLIP = {}; await Promise.all(['ual_van', 'ual_day'].map(async k => { CLIP[k] = await (await fetch(`dong_that/${k}.json`)).json(); }));
// thế đứng thủ, trùng khung đầu của mọi đòn trong goc_2d.js
export const DUNG = { x: 0, y: .939, z: 0, hp: 6.5, np: 11, dp: 3, hy: 12, ny: 8, dw: 1, hr: 0, nr: 0, dr: 0, dq: 0, rz: .315, ry: 0, rx: -.13, rp: 0, ra: -8, rw: 0, rd: 90, rg: 20, lz: -.297, ly: 0, lx: .13, lp: 0, la: 48, lw: 0, ld: 90, lg: 20,
  u: 102, v: 30, ux: -.26, vx: .06, goc: 72, ph: 0, b: 100.5, f: 28.7, bx: .358, fx: -.37, nam: 0 };
const dungO = (z, o = {}) => ({ ...DUNG, z, rz: z + .315, lz: z - .297, ...o });   // thế thủ ở chỗ khác
// nằm sấp, hông ở z
const SAP = z => ({ x: 0, z, y: -.05, hp: 90, np: 90, dp: 78, hy: 0, ny: 0, dw: 0, hr: 0, nr: 0, dr: 0, dq: 50, rz: z - .97, ry: .05, rx: -.15, rp: 122, ra: -10, lz: z - .93, ly: .05, lx: .17, lp: 122, la: 14, rw: 0, lw: 0, u: 5, ux: -.80, v: -4, vx: .1, goc: 50, ph: 1, b: 8, bx: .82, f: -4, fx: -.25, nam: 1 });
const NGUA_ = z => ({ x: 0, z, y: -.05, hp: -90, np: -88, dp: -84, hy: 0, ny: 0, dw: 0, rz: z + .97, ry: 0, rx: -.18, rp: -60, ra: -20, lz: z + .97, ly: 0, lx: .13, lp: -60, la: 20, rw: 0, lw: 0, u: 6, ux: -.45, v: 4, vx: -.15, goc: 50, ph: 1, b: 6, bx: .5, f: 4, fx: .1, nam: 1 });
const L360 = z => dungO(z, { hp: -353.5, np: -349, dp: -357 });

// Lộn ngửa: bật lùi một bước thấp, chạm đất, rồi mới ngả lưng lộn (đẩy các mốc cũ lùi lại LON giây, dZ)
const LON = .20, dZ = -.36, LON_K = L => [[0, DUNG], [.07, { y: .80, np: 20, dp: 6, u: 100, v: 40, b: 100, f: 40, rp: 0, lp: 14 }], [.14, { z: -.16, y: .88, np: 4, hp: 2, dp: -6, rp: 22, rz: .30, ry: 0, lz: -.40, ly: .07, lp: 14 }], [.22, { z: -.32, y: .84, np: -4, dp: -10, rz: .06, ry: .08, rp: 16, lz: -.62, ly: .02, lp: 10, u: 84, v: 12, b: 78, f: 4 }], [.28, { z: -.38, y: .74, rz: -.03, ry: 0, rp: 2, lz: -.62, ly: 0, lp: 6 }],
  ...L.filter(([t]) => t >= .2).map(([t, o]) => { const p = { ...o }; for (const q of ['z', 'rz', 'lz']) if (q in p) p[q] += dZ; return [t + LON, p]; })];
const KEY = {
  tr_nhe: { ten: 'Trúng đòn nhẹ', k: [[0, DUNG],
    [.05, { z: -.05, y: .925, hp: 0, np: -15, dp: 2, ny: 20, u: 80, v: 12, b: 72, f: 2, lz: -.31, ly: .01, lp: 14 }],
    [.12, { z: -.15, y: .89, hp: -6, np: -25, dp: -30, hy: 20, ny: 28, u: 58, v: -18, goc: 62, b: 48, f: -28, ly: .07, lp: 24, lz: -.45 }],
    [.19, { lz: -.547, ly: 0, lp: 10 }], [.27, { z: -.24, y: .80, hp: 11, np: 27, dp: 24, hy: 12, ny: 2, u: 104, v: 52, b: 112, f: 62, lp: 4, rz: .315 }],
    [.42, { z: -.25, y: .83, np: 22, dp: 12, rz: .30, ry: .02, rp: 14 }], [.50, { rz: .17, ry: .06, rp: 18 }], [.58, { rz: .065, ry: 0, rp: 0 }], [.84, dungO(-.25)]], ra: .42 },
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
  tr_lon: { ten: 'Lộn ngửa bật dậy', k: [[0, DUNG],
    [.06, { z: -.04, np: -14, dp: -18, hp: 0, u: 84, v: 10, b: 76, f: 0 }], [.20, { z: -.24, y: .50, hp: -20, np: 10, dp: 22, hy: 0, ny: 0, rz: .315, rp: -6, lz: -.20, ly: .03, lp: 20, la: 20, u: 40, v: 10, b: 40, f: 10, nam: .3, rw: 0, lw: 0, rd: 20, rg: 90, ld: 30, lg: 100 }],
    [.26, { rw: 0, lw: 0 }], [.32, { z: -.45, y: .06, hp: -66, np: -26, dp: 8, nam: 1, rw: .5, lw: .7, rd: -58, rg: 88, ld: -50, lg: 96, rp: -10, rz: .315, lz: -.10, u: 20, v: -10, ph: .6, goc: 60 }],
    [.44, { z: -.74, y: .34, hp: -146, np: -92, dp: -46, rz: .315, lz: -.10, rw: 1, lw: 1, rd: -122, rg: 74, ld: -112, lg: 82, u: -20, v: -60, ux: -.6, b: -20, f: -60, bx: .6 }],
    [.55, { z: -1.06, y: .60, hp: -212, np: -168, dp: -112, rd: -196, rg: 92, ld: -206, lg: 96, u: -110, v: -150, b: -110, f: -150 }],
    [.66, { z: -1.32, y: .60, hp: -290, np: -270, dp: -262, rz: -1.085, lz: -1.697, rw: 1, lw: 1, rd: -282, rg: 104, ld: -268, lg: 100, u: -230, v: -260, b: -230, f: -260, nam: .5 }],
    [.74, { z: -1.40, y: .44, hp: -330, np: -318, dp: -330, rw: 0, lw: 0, rz: -1.085, ry: 0, rp: 6, lz: -1.697, ly: 0, lp: 30, la: 48, ra: -8, u: -262, v: -320, ux: -.3, b: -262, f: -318, bx: .36, ph: 0, nam: 0 }],
    [.86, { y: .52, z: -1.40, hp: -336, np: -326, dp: -350 }], [1.2, { ...L360(-1.40), u: -258, v: -330, b: -259.5, f: -331.3 }]], ra: 1.0 },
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

KEY.tr_lon.k = LON_K(KEY.tr_lon.k);
// ---- đường cong từng kênh (không vọt quá mốc)
const DC = {}; for (const id in KEY) if (KEY[id].k) { const C = DC[id] = {}; for (const [t, o] of KEY[id].k) for (const q in o) (C[q] ||= []).push([t, o[q]]); KEY[id].T = KEY[id].k.at(-1)[0]; for (const q in DUNG) if (!C[q]) C[q] = [[0, DUNG[q]]]; }
function doc(K, t) { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 1; while (t > K[i][0]) i++; const h = K[i][0] - K[i - 1][0], u = (t - K[i - 1][0]) / h, d = j => (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]), m = j => { if (j < 1 || j > n - 2) return 0; const a = d(j - 1), b = d(j); return a * b <= 0 ? 0 : Math.sign(a) * Math.min(Math.abs(a + b) / 2, 3 * Math.abs(a), 3 * Math.abs(b)); };
  return (2 * u ** 3 - 3 * u * u + 1) * K[i - 1][1] + (u ** 3 - 2 * u * u + u) * h * m(i - 1) + (3 * u * u - 2 * u ** 3) * K[i][1] + (u ** 3 - u * u) * h * m(i); }
const TRE = { nguc: .008, dau: -.022, bap: -.014, cang: -.032, kiem: -.045 };   // thân bị đánh đi trước, đầu, tay, kiếm văng theo sau
const xoayBan = (p, a) => eul(p, a, 0);
function khungKey(id, t, B) {
  const C = DC[id], g = (q, d = 0) => doc(C[q], t + d), y = g('y'), r = { chan: {}, tay: {}, na: { Right: .85, Left: .25 }, vay: 0, bat: 0, dat: 1, nam: g('nam') };
  r.hong = V3(g('x'), y, g('z') * B); r.qh = eul(g('hp'), g('hy'), g('hr')); r.qn = eul(g('np', TRE.nguc), g('ny', TRE.nguc), g('nr', TRE.nguc)); r.qd = eul(g('dp', TRE.dau), g('dw', TRE.dau), g('dr', TRE.dau)).multiply(eul(0, g('dq'), 0));
  for (const [s, c, sg] of [['Right', 'r', -1], ['Left', 'l', 1]]) { const w = em(g(c + 'w')), pit = g(c + 'p'), a = g(c + 'a'), p = V3(g(c + 'x'), Math.max(g(c + 'y'), Math.sin(kep(pit, 0, 90) * RAD) * .15), g(c + 'z') * B); let F = xoayBan(pit, a); const goi = V3(0, 0, 1).applyQuaternion(eul(g('hp'), a * .8, 0)).add(V3(sg * .10, 0, 0));
    if (w > 0) { const d = g(c + 'd'), k = d + g(c + 'g'), f = V3(sg * .11, 0, 0).add(r.hong).addScaledVector(tia(d, sg * .10), .5).addScaledVector(tia(k, sg * .02), .5); p.lerp(f, w); goi.lerp(tia((d + k) / 2 - 90, sg * .1), w); F = F.clone().slerp(xoayBan(k - 90 + 24, 0), w); }   // bàn chân nối theo cẳng, hơi duỗi mũi
    r.chan[s] = { p, goi, yaw: a * RAD, chuc: pit * RAD, F, Ft: F.clone().multiply(eul(-kep(pit, 0, 55) * (1 - w) * (pit < 75 ? 1 : .4), 0, 0)), theo: w }; }
  const v = g('v', TRE.cang), ph = em(g('ph', TRE.kiem)); r.tay.Right = { u: tia(g('u', TRE.bap), g('ux')), v: tia(v, g('vx')), l: V3(0, 0, 1), song: tia(v - 90, 0).lerp(V3(-1, .15, 0), ph).normalize(), goc: g('goc', TRE.kiem), vong: true };
  r.tay.Left = { u: tia(g('b', TRE.bap), g('bx')), v: tia(g('f', TRE.cang), g('fx')), l: V3(-.8, -.4, .2).lerp(V3(0, -1, 0), g('nam')) }; return r;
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
export const NGA = {}; for (const id in KEY) { const D = KEY[id]; NGA[id] = { ten: D.ten, T: D.T, nam: D.nam, tu: D.tu, ra: D.ra ?? D.ve ?? D.T, phan: !D.tu }; }
export const DAY_TU = { ngua: 'tr_day', sap: 'tr_chong' }, NGA_RA = { ngua: 'tr_ngua', sap: 'tr_sap' };   // nằm rồi mà bấm đòn khác: tự đứng dậy trước; bấm kiểu dậy lúc đang đứng: tự ngã trước
export function khungNga(id, ai, t) {
  const D = KEY[id], B = ai === 'nu' ? .95 : 1; t = kep(t / (ai === 'nu' ? .95 : 1), 0, D.T);
  if (D.k) { const k = khungKey(id, t, B); if (D.den && t > D.den) { const n = doiZ(DAU.ngua(B), 0); return tronKhung(k, doiZ(n, k.hong.z - n.hong.z), em((t - D.den) / .25)); } if (D.tu === 'ngua' && t < .14) return tronKhung(DAU.ngua(B), k, em(t / .14)); return k; }
  const k = khungClip(D, D.clip === 'ual_van' ? t + .05 : t, B);
  if (D.clip === 'ual_van') { if (t < .13) return tronKhung(khungKey('tr_nhe', 0, B), k, em(t / .13)); if (t > D.den) { const n = DAU.ngua(B); return tronKhung(k, doiZ(n, k.hong.z - n.hong.z), em((t - D.den) / .3)); } return k; }
  k.chan.Right.p.y += .07 * Math.sin(Math.PI * kep((t - .98) / .38, 0, 1));   // chân phải thu về: nhấc lên chứ không lê
  if (t > D.ve) { const d = khungKey('tr_nhe', 0, B), z = k.chan.Left.p.z - d.chan.Left.p.z, w = em((t - D.ve) / (D.T - D.ve)), r = tronKhung(k, doiZ(d, z), w); r.chan.Right.p.y += .11 * Math.sin(Math.PI * w); return r; }   // chân trái đang ở trước: bước chân phải lên về thế thủ
  return k;
}
