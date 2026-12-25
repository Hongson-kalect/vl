/* Động tác cho goc_nv.js. Có `clip` = chép Mixamo; có `the(t, ai)` = tự dựng bằng khoá thế (tay chân đặt IK). `toc` = tốc độ đi (m/s, để nền trôi khớp chân).
   Khoá: [giây, thế, kiểu]; kiểu tới khoá đó: 'nhanh' = vọt sớm rồi giảm đều (phát lực), 'em' = êm hai đầu, 'da' = chậm rồi nhanh dần (lấy đà). */
import { DON } from './goc_don.js';
import { HAI, NOI } from './goc_2d.js';
const EM = { em: x => x * x * (3 - 2 * x), nhanh: x => 1 - (1 - x) ** 2.4, da: x => x ** 1.6, deu: x => x };
const tron = (a, b, k) => { if (typeof a === 'number') return a + (b - a) * k; if (Array.isArray(a)) return a.map((v, i) => tron(v, b[i], k)); const o = {}; for (const i in a) o[i] = i in b ? (i === 'd' ? cung(a[i], b[i], k) : tron(a[i], b[i], k)) : a[i]; for (const i in b) if (!(i in o)) o[i] = b[i]; return o; };
function cung(a, b, k) { const la = Math.hypot(...a), lb = Math.hypot(...b), u = a.map(v => v / la), v = b.map(x => x / lb), c = Math.min(1, Math.max(-1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2])), g = Math.acos(c); if (g < .01) return v; const s = Math.sin(g), p = Math.sin((1 - k) * g) / s, r = Math.sin(k * g) / s; return u.map((x, i) => x * p + v[i] * r); }   // hướng tay đi theo cung tròn quanh vai
export const pha = (goc, sua) => { const o = structuredClone(goc); for (const k in sua) o[k] = sua[k] && !Array.isArray(sua[k]) && typeof sua[k] === 'object' ? { ...o[k], ...sua[k] } : sua[k]; return o; };
export function chuoi(K, t, lap) { const T = K[K.length - 1][0]; t = lap ? t % T : Math.min(t, T); let i = 1; while (i < K.length - 1 && K[i][0] <= t) i++; const [a, A] = K[i - 1], [b, B, e] = K[i]; return tron(A, B, EM[e || 'em'](Math.min(1, Math.max(0, (t - a) / (b - a))))); }
const tho = (P, t, k = 1) => { const s = Math.sin(t * 2.1) * k, r = structuredClone(P); r.h[1] += s * .004; r.th[0] += s * 1.1; r.da[0] -= s * .5; r.tt.l += s * .004; r.tp.l -= s * .004; return r; };
// x dương = trái nhân vật. Thế thường: hai chân bằng vai, tay buông
export const DUNG = { h: [0, -.012, 0], hr: [0, 0, 0], th: [1, 0, 0], da: [0, 0, 0], ct: { p: [.115, 0, .02], y: 12, g: [.1, 1] }, cp: { p: [-.115, 0, -.02], y: 12, g: [-.1, 1] }, tt: { d: [.20, -1, .05], l: .965, k: [.45, 0, -1], v: -35, g: 4, n: 0, na: .12 }, tp: { d: [-.20, -1, .05], l: .965, k: [-.45, 0, -1], v: 35, g: 4, n: 0, na: .12 } };
// thủ thế tay không: chân trái trước, người nghiêng, tay trái đưa trước, tay phải che ngực
export const THU = { h: [0, -.075, 0], hr: [2, -32, 0], th: [4, -6, 0], da: [0, 0, 0], ct: { p: [.10, 0, .24], y: 4, g: [.12, 1] }, cp: { p: [-.13, 0, -.24], y: 48, g: [-.75, .8] }, tt: { d: [.05, -.12, 1], l: .74, k: [.35, -1, -.2], v: 0, g: 0, n: 0, na: .35 }, tp: { d: [.35, -.42, .75], l: .55, k: [-.5, -1, -.2], v: 0, g: 0, n: 0, na: 1 } };
// xuống tấn: bật nhẹ mở hai chân, hạ hông; nắm tay thu ngang hông ngửa lên, đấm thì xoay úp
const NAMT = { d: [.04, -1, .22], l: .56, k: [.12, .1, -1], v: -95, g: 0, n: 0, na: 1 }, NAMP = { d: [-.04, -1, .22], l: .56, k: [-.12, .1, -1], v: 95, g: 0, n: 0, na: 1 };
const TAN = { h: [0, -.31, -.03], hr: [6, 0, 0], th: [-2, 0, 0], da: [0, 0, 0], ct: { p: [.38, 0, .0], y: 30, g: [.72, 1] }, cp: { p: [-.38, 0, .0], y: 30, g: [-.72, 1] }, tt: NAMT, tp: NAMP };
const NHUN = pha(DUNG, { h: [0, -.10, -.01], hr: [8, 0, 0], ct: { g: [.35, 1] }, cp: { g: [-.35, 1] }, tt: NAMT, tp: NAMP });
const BAT = pha(NHUN, { h: [0, -.02, 0], hr: [2, 0, 0], ct: { p: [.27, .07, .0], y: 24, c: 18, g: [.6, 1] }, cp: { p: [-.27, .07, .0], y: 24, c: 18, g: [-.6, 1] } }), LUN = pha(TAN, { h: [0, -.36, -.035], hr: [9, 0, 0] });
const TANT = pha(TAN, { h: [.02, -.325, .0], hr: [5, 14, 0], th: [2, 22, 0], tp: { d: [-.52, -.03, .86], l: .97, k: [-.5, -1, 0], v: -75 }, tt: { d: [.06, -1, .08], l: .54 } }), TANP = pha(TAN, { h: [-.02, -.325, .0], hr: [5, -14, 0], th: [2, -22, 0], tt: { d: [.52, -.03, .86], l: .97, k: [.5, -1, 0], v: 75 }, tp: { d: [-.06, -1, .08], l: .54 } });
// đá cao: co gối sát ngực -> bật cẳng chân -> thu gối -> hạ. Chân đá đi theo góc khớp; tay trái giữ thế che, tay phải kéo xuống lấy thăng bằng
const TD = pha(THU, { cp: { w: 0 } }), DAY = pha(TD, { h: [.04, -.07, .10], hr: [4, -18, 0], cp: { p: [-.12, .05, -.22], c: 40, y: 20 } });
const CO = pha(THU, { h: [.09, -.035, .20], hr: [-6, 4, 0], th: [8, -2, 0], da: [2, 0, 0], ct: { p: [.10, 0, .24], y: 28, g: [.35, 1] }, cp: { p: [-.10, .40, .2], y: 0, c: 10, g: [-.1, 1], w: 1, k: { n: 104, x: 6, g: 118, b: 25 } }, tt: { d: [-.05, -.25, 1], l: .62, k: [.4, -1, -.2], na: 1 }, tp: { d: [-.30, -.75, .55], l: .62, k: [-.5, -.3, -1], na: 1 } });
const DA = pha(CO, { h: [.09, -.015, .25], hr: [-22, 12, 0], th: [4, 4, 0], da: [4, 0, 0], ct: { y: 45, g: [.5, 1] }, cp: { k: { n: 122, x: 2, g: 6, b: 45 } }, tt: { d: [.10, -.30, 1], l: .58 }, tp: { d: [-.35, -1, -.15], l: .80, k: [-.4, 0, -1] } });
const THUC = pha(CO, { h: [.09, -.035, .22], hr: [-10, 4, 0], cp: { k: { n: 104, x: 5, g: 105, b: 25 } } }), HA = pha(TD, { h: [.05, -.07, .12], hr: [2, -14, 0], cp: { p: [-.12, .07, -.12], c: 25, y: 25, w: 0 } });
export const DONG = {
  dung: { ten: 'Đứng', the: t => tho(DUNG, t) },
  thu: { ten: 'Thủ thế', the: t => tho(THU, t * 1.25, 1.4) },
  di: { ten: 'Đi', clip: 'walk', toc: 1.36, mocap: ai => ai === 'nam' ? { lac: .45, rong: 1.0, hop: .035 } : { lac: .75, rong: 1, hop: .018 } },
  chay: { ten: 'Chạy', clip: 'run', toc: 3.1, mocap: ai => ai === 'nam' ? { lac: .55, hop: .03 } : { lac: .75, hop: .015 } },
  da: { ten: 'Đá cao', the: t => chuoi([[0, TD], [.40, TD], [.50, DAY, 'em'], [.63, CO, 'deu'], [.72, DA, 'nhanh'], [.78, DA], [.90, THUC, 'em'], [1.06, HA, 'deu'], [1.18, TD, 'nhanh'], [1.8, TD]], t, 1) },
  tan: { ten: 'Xuống tấn', the: t => t < .62 ? chuoi([[0, DUNG], [.14, NHUN, 'em'], [.24, BAT, 'nhanh'], [.36, LUN, 'da'], [.62, TAN, 'em']], t) : tho(chuoi([[0, TAN], [.50, TAN], [.60, TANT, 'nhanh'], [1.05, TANT], [1.15, TANP, 'nhanh'], [1.6, TANP], [1.85, TAN, 'em']], t - .62, 1), t, .6) },
  // `that` = quay từ người thật (dong_that/*.json, nguồn + giấy phép: dong_that/NGUON.md); `mau` = nhân tốc độ
  da_truoc: { ten: 'Đá trước (thật)', that: 'da_truoc', na: .8 },
  da_vong: { ten: 'Đá vòng (thật)', that: 'da_vong', na: .8 },
  da_ngang: { ten: 'Đá ngang (thật)', that: 'da_ngang', na: .8 },
  dam_thang: { ten: 'Đấm thẳng (thật)', that: 'dam_thang', na: 1 },
  kiem_1: { ten: 'Kiếm 1 (thật)', that: 'kiem_1', na: .85, kiem: 1, mau: 1.5 },
  kiem_2: { ten: 'Kiếm 2 (thật)', that: 'kiem_2', na: .85, kiem: 1, mau: 1.5 },
  // gói Universal Animation Library 2 của Quaternius (CC0), đổi bằng tools/thu/goc3d/ual_doc.py
  ual_combo: { ten: 'Chuỗi 3 đòn (gói)', that: 'ual_combo', na: .85, kiem: 1, vet: 1 },
  ual_a: { ten: 'Đòn A (gói)', that: 'ual_a', na: .85, kiem: 1, vet: 1 },
  ual_b: { ten: 'Đòn B (gói)', that: 'ual_b', na: .85, kiem: 1, vet: 1 },
  ual_c: { ten: 'Đòn C (gói)', that: 'ual_c', na: .85, kiem: 1, vet: 1 },
  ual_lao: { ten: 'Lao chém (gói)', that: 'ual_lao', na: .85, kiem: 1, vet: 1 },
  // chuyển từ kho đòn 2D (goc_2d.js; thêm đòn: tools/thu/goc3d/lay_2d.py)
  ...Object.fromEntries(Object.entries(NOI).map(([k, d]) => ['h_' + k, { ten: d.ten, hai: k, kiem: /_q/.test(k) ? 0 : 1 }])),
  ...Object.fromEntries(Object.entries(HAI).map(([k, d]) => ['h_' + k, { ten: d.ten + (d.quyen ? '' : ' (2D)'), hai: k, kiem: d.quyen ? 0 : 1 }])),
  // đòn kiếm tự đặt thế, chỉ giữ để so (goc_don.js)
  ...Object.fromEntries(Object.entries(DON).map(([k, d]) => ['don_' + k, { ten: d.ten, don: d, kiem: 1 }])),
};
