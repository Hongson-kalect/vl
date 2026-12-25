/* Động tác cho goc_nv.js. Có `clip` = chép Mixamo; có `the(t, ai)` = tự dựng bằng khoá thế (tay chân đặt IK). `toc` = tốc độ đi (m/s, để nền trôi khớp chân).
   Khoá: [giây, thế, kiểu]; kiểu tới khoá đó: 'nhanh' = vọt sớm rồi giảm đều (phát lực), 'em' = êm hai đầu, 'da' = chậm rồi nhanh dần (lấy đà). */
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
const TAN = { h: [0, -.30, 0], hr: [0, 0, 0], th: [2, 0, 0], da: [0, 0, 0], ct: { p: [.37, 0, .02], y: 32, g: [.62, 1] }, cp: { p: [-.37, 0, .02], y: 32, g: [-.62, 1] }, tt: { d: [.05, -.45, .5], l: .42, k: [.6, -.5, -1], v: 0, g: 0, n: 0, na: 1 }, tp: { d: [-.05, -.45, .5], l: .42, k: [-.6, -.5, -1], v: 0, g: 0, n: 0, na: 1 } };
const TANT = pha(TAN, { h: [0, -.305, .02], th: [3, 22, 0], tp: { d: [.12, -.02, 1], l: .985, k: [-.6, -1, 0], v: -75 } }), TANP = pha(TAN, { h: [0, -.305, .02], th: [3, -22, 0], tt: { d: [-.12, -.02, 1], l: .985, k: [.6, -1, 0], v: 75 } });
const DUNG_THU = pha(THU, {}), CO = pha(THU, { h: [.05, -.05, .10], hr: [-4, 8, 0], th: [2, 6, 0], ct: { p: [.08, 0, .20], y: 30, g: [.25, 1] }, cp: { p: [-.10, .62, .30], y: 0, g: [-.1, 1], c: 50 }, tt: { d: [.25, -.35, .8], l: .6 }, tp: { d: [-.25, -.7, .3], l: .62, na: 1 } });
const DA = pha(CO, { h: [.05, -.02, .13], hr: [-16, 20, 0], th: [-6, 8, 0], da: [2, 0, 0], ct: { p: [.08, 0, .19], y: 48, g: [.4, 1] }, cp: { p: [-.03, 1.28, .86], y: 0, g: [0, .3, 1], c: -55 }, tt: { d: [.5, -.3, .5], l: .62 }, tp: { d: [-.55, -.75, -.25], l: .8, na: .8 } });
export const DONG = {
  dung: { ten: 'Đứng', the: t => tho(DUNG, t) },
  thu: { ten: 'Thủ thế', the: t => tho(THU, t * 1.25, 1.4) },
  di: { ten: 'Đi', clip: 'walk', toc: 1.36, mocap: ai => ai === 'nam' ? { lac: .45, rong: 1.0, hop: .035 } : { lac: .75, rong: 1, hop: .018 } },
  chay: { ten: 'Chạy', clip: 'run', toc: 3.1, mocap: ai => ai === 'nam' ? { lac: .55, hop: .03 } : { lac: .75, hop: .015 } },
  da: { ten: 'Đá cao', the: t => chuoi([[0, THU], [.35, THU], [.50, CO, 'da'], [.60, DA, 'nhanh'], [.72, DA], [.90, CO, 'em'], [1.15, THU, 'em'], [1.6, THU]], t, 1) },
  tan: { ten: 'Xuống tấn', the: t => t < .35 ? chuoi([[0, DUNG], [.35, TAN, 'nhanh']], t) : chuoi([[0, TAN], [.55, TAN], [.65, TANT, 'nhanh'], [1.0, TANT], [1.1, TANP, 'nhanh'], [1.5, TANP], [1.75, TAN, 'em']], t - .35, 1) },
};
