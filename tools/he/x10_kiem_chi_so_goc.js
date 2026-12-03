/* Kiểm số cho đề xuất the_gioi/105 bản 2 (chỉ số gốc × hệ số cảnh giới). Không sửa game. Chạy: node tools/he/x10_kiem_chi_so_goc.js */
global.window = {}; require('../../demo/data_he.js');
const H = window.DATA_HE, KN = H.ky_nang;
const BASE = ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'];
const DAI = [2, 5, 8, 12, 16, 19];                       // nấc đầu mỗi đại cảnh giới mới
const E = n => { let e = 12; for (let i = 2; i <= n; i++) e *= DAI.includes(i) ? 1.2 : 1.08; return e; };
const boi = n => { let b = 1; for (let i = 2; i <= n; i++) b *= DAI.includes(i) ? 1.6 : 1.2; return b; };
const S = n => boi(n) * 12 / E(n), cap = n => 1.6 * E(n), tranTc = n => 30 + 4 * n;
console.log('nac    E   tran  S(n)   KH@TB (=290·boi)');
for (const n of [1, 2, 4, 5, 8, 12, 16, 19]) console.log(n, E(n).toFixed(1), cap(n).toFixed(0), S(n).toFixed(2), Math.round(290 / 12 * E(n) * S(n)), Math.round(290 * boi(n)));
// ---- cổng đột phá (ngưỡng = hệ số × E(nấc hiện tại)) ----
const CONG = { 1: { STR: 1.10 }, 2: { END: 1.10 }, 3: { VIT: 1.10, STR: 1.0 }, 4: { SPR: 1.10, END: 1.05 }, 5: { END: 1.10, AGI: 1.0 }, 6: { SPR: 1.12 }, 7: { SPR: 1.10, VIT: 1.05, END: 1.0 },
  8: { END: 1.12, SPR: 1.05 }, 9: { END: 1.12, SPR: 1.05 }, 10: { VIT: 1.12, SPR: 1.08 }, 11: { STR: 1.15, AGI: 1.05 }, 12: { STR: 1.15, SPR: 1.08 }, 13: { STR: 1.15, SPR: 1.08 }, 14: { STR: 1.15, SPR: 1.08 },
  15: { SPR: 1.15, PER: 1.10 }, 16: { SPR: 1.15, PER: 1.10 }, 17: { SPR: 1.15, PER: 1.10 }, 18: { STR: 1.20, AGI: 1.05, VIT: 1.05, END: 1.05, PER: 1.05, SPR: 1.05 } };
const QUA = +(process.env.QUA || 0.7);                                          // đột phá: mỗi chỉ số + QUA × (E mới − E cũ)
const DON = n => E(n) / 20;                               // một "đơn vị" luyện ở nấc n
const heTang = (x, n) => Math.min(1.5, Math.max(0, (cap(n) - x) / (cap(n) - E(n))));
// mỗi buổi tổng 1,5 đơn vị
const VIEC = { STR: { STR: 1.0, VIT: 0.3, END: 0.2 }, AGI: { AGI: 1.0, PER: 0.3, END: 0.2 }, VIT: { VIT: 1.0, END: 0.3, STR: 0.2 }, END: { END: 1.0, VIT: 0.3, STR: 0.2 }, PER: { PER: 1.0, AGI: 0.3, SPR: 0.2 }, SPR: { SPR: 1.0, PER: 0.3, END: 0.2 } };
for (const k of [3, 5]) {
  const v = {}; BASE.forEach(b => v[b] = 12); const ra = []; let tong = 0, tbMin = 9;
  for (let n = 1; n < 19; n++) {
    const c = CONG[n], dat = () => Object.entries(c).every(([b, h]) => v[b] >= h * E(n) - 0.05);
    let m = 0;
    while (!dat() && m < 40) {
      const lap = {};
      for (let i = 0; i < k; i++) {   // chọn việc cho chỉ số cổng còn thiếu nhất, tính cả giảm lặp
        const diem = b => Math.max(0, (c[b] || 0) * E(n) - v[b]) / E(n) * Math.pow(0.6, lap[b] || 0) + (c[b] ? 0 : (1 - v[b] / E(n)) * 0.05);
        const a = BASE.slice().sort((x, y) => diem(y) - diem(x))[0], r = Math.pow(0.6, lap[a] || 0); lap[a] = (lap[a] || 0) + 1;
        for (const [b, w] of Object.entries(VIEC[a])) v[b] = Math.min(cap(n), v[b] + w * DON(n) * r * heTang(v[b], n));
      }
      m++;
    }
    ra.push(`${n}>${n + 1}:${m}`); tong += m; const d = E(n + 1) - E(n); BASE.forEach(b => v[b] += QUA * d);
    tbMin = Math.min(tbMin, ...BASE.map(b => v[b] / E(n + 1)));
  }
  console.log(`${k} buổi/tháng (tháng mỗi nấc):`, ra.join(' '), '| tổng', tong, '| chỉ số yếu nhất so E:', tbMin.toFixed(2), '| cuối:', BASE.map(b => b + ' ' + (v[b] / E(19)).toFixed(2)).join(' '));
}
// ---- công pháp: yêu cầu theo tầng, kình tính thay nguyên tố ----
const D = { ha: -0.10, trung: 0, thuong: 0.08, cuc: 0.15, than: 0.22 }, TC = { ha: 0, trung: 15, thuong: 28, cuc: 40, than: 52 };
const KINH = { tho: 'cương', loi: 'cương', thuy: 'nhu', moc: 'nhu', am: 'âm', bang: 'âm', phong: 'âm', hoa: 'dương', quang: 'dương', vo: 'trung' };
const nacTang = (k, t) => (k.nac_bat_dau || 1) + (k.so_tang > 1 ? (t - 1) / (k.so_tang - 1) : 0) * ((k.nac_toi_da || k.nac_bat_dau || 1) - (k.nac_bat_dau || 1));
let loi = 0, loiTc = 0, tong = 0; const kinh = {};
KN.forEach(k => {
  const kk = k.nguyen_to ? KINH[k.nguyen_to] : (k.loai === 'vo_ki' ? '(võ kĩ: không)' : 'trung'); kinh[kk] = (kinh[kk] || 0) + 1;
  for (let t = 1; t <= k.so_tang; t++) { const x = nacTang(k, t), n = Math.max(1, Math.floor(x)); tong++; if (E(n) * (1 + (D[k.pham] || 0)) > cap(n)) loi++;
    if (k.binh_khi && Math.min((TC[k.pham] || 0) + 3 * (t - 1), tranTc(n) - 5) > tranTc(n)) loiTc++; }
});
console.log('tầng kĩ năng', tong, 'đòi vượt trần chỉ số:', loi, 'vượt trần tư chất:', loiTc); console.log('kình tính:', kinh);
// ---- binh khí ----
const W = { chuy: [1.2, 1.35, 23], gang: [0.82, 0.82, 12], gay: [1.0, 1.08, 15], kiem: [0.92, 0.92, 10], dao: [1.3, 1.25, 17], thuong: [1.08, 1.1, 13], doan_binh: [0.70, 0.74, 7] };
console.log(Object.entries(W).map(([w, [d, i, t]]) => `${w} st/s ${(d / i).toFixed(2)} thế/s ${(t / i).toFixed(1)}`).join(' | '));
