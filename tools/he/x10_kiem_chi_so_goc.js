/* Kiểm số cho đề xuất the_gioi/105 bản 5 (đột phá KHÔNG cộng điểm, chỉ tăng hệ số cảnh giới). Không sửa game. Chạy: node tools/he/x10_kiem_chi_so_goc.js */
global.window = {}; require('../../demo/data_he.js');
const H = window.DATA_HE, KN = H.ky_nang;
const BASE = ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'];
const DAI = [2, 5, 8, 12, 16, 19];                       // nấc đầu mỗi đại cảnh giới mới
const mu = (n, t, d) => { let e = 1; for (let i = 2; i <= n; i++) e *= DAI.includes(i) ? d : t; return e; };
const boi = n => mu(n, 1.2, 1.6);
const F = n => 10 * mu(n, 1.10, 1.25);                  // ngưỡng đầy của nấc
const S = n => boi(n) * 10 / F(n);
const tran = n => n < 19 ? F(n) + 0.3 * (F(n + 1) - F(n)) : F(n) * 1.05;
const heTang = (x, n) => x < 0.8 * F(n) ? 1.5 : x < F(n) ? 1 : Math.pow(Math.max(0, (tran(n) - x) / (tran(n) - F(n))), 2);
console.log('nac  F(day)  tran  S   nhay_ngay_khi_dot_pha');
for (const n of [1, 2, 4, 5, 8, 12, 16, 19]) console.log(n, F(n).toFixed(1), tran(n).toFixed(1), S(n).toFixed(2), n > 1 ? '×' + (S(n) / S(n - 1)).toFixed(2) : '-');
const CONG = { 1: ['STR'], 2: ['END'], 3: ['VIT', 'STR'], 4: ['SPR', 'END'], 5: ['END', 'AGI'], 6: ['SPR'], 7: ['SPR', 'VIT', 'END'], 8: ['END', 'SPR'], 9: ['END', 'SPR'], 10: ['VIT', 'SPR'], 11: ['STR', 'AGI'], 12: ['STR', 'SPR'], 13: ['STR', 'SPR'], 14: ['STR', 'SPR'], 15: ['SPR', 'PER'], 16: ['SPR', 'PER'], 17: ['SPR', 'PER'], 18: BASE };
const VIEC = { STR: { STR: 1.0, VIT: 0.3, END: 0.2 }, AGI: { AGI: 1.0, PER: 0.3, END: 0.2 }, VIT: { VIT: 1.0, END: 0.3, STR: 0.2 }, END: { END: 1.0, VIT: 0.3, STR: 0.2 }, PER: { PER: 1.0, AGI: 0.3, SPR: 0.2 }, SPR: { SPR: 1.0, PER: 0.3, END: 0.2 } };
function chay(k, san) {
  const v = {}; BASE.forEach(b => v[b] = 8); const ra = []; let tong = 0;
  for (let n = 1; n < 19; n++) {
    const muc = b => CONG[n].includes(b) ? F(n) : san * F(n);
    let m = 0;
    while (!BASE.every(b => v[b] >= muc(b) - 0.05) && m < 60) {
      const lap = {};
      for (let i = 0; i < k; i++) {
        const diem = b => Math.max(0, muc(b) - v[b]) / F(n) * Math.pow(0.6, lap[b] || 0);
        const a = BASE.slice().sort((x, y) => diem(y) - diem(x))[0], r = Math.pow(0.6, lap[a] || 0); lap[a] = (lap[a] || 0) + 1;
        for (const [b, w] of Object.entries(VIEC[a])) v[b] = Math.min(tran(n), v[b] + w * F(n) / 20 * r * heTang(v[b], n));
      }
      m++;
    }
    ra.push(m); tong += m;
  }
  console.log(`san ${san} · ${k} buổi/tháng: ${ra.join(' ')} | tổng ${tong} | cuối so F(18): ` + BASE.map(b => b + ' ' + (v[b] / F(18)).toFixed(2)).join(' '));
}
for (const san of [0, 0.7, 0.85]) for (const k of [3, 5]) chay(k, san);
// ---- công pháp: sức mạnh theo cảnh giới của tầng đang vận, chiếm thức hải tăng chậm hơn ----
const ALPHA = 0.9, GOC = 0.40, SAN = 0.08;
const manh = (nk, n) => boi(nk) / boi(n);                       // so với bộ cùng nấc người vận
const chiem = (nk, n, w) => Math.max(SAN, (w || 1) * GOC * Math.pow(manh(nk, n), ALPHA));
console.log('ví dụ một bộ (nấc 1/2/3 so nấc 1): sức mạnh', [1, 2, 3].map(k => (100 * boi(k)).toFixed(0)).join('/'), '· chiếm', [1, 2, 3].map(k => (100 * Math.pow(boi(k), ALPHA)).toFixed(0)).join('/'));
console.log('người nấc 8 | một bộ chiếm | mạnh | mạnh/% | chỉ nhồi loại đó');
for (const nk of [8, 7, 5, 4, 1]) { const c = chiem(nk, 8), p = manh(nk, 8), so = Math.floor(1 / c + 1e-9); console.log(nk, '|', (c * 100).toFixed(1) + '%', '|', (p * 100).toFixed(0) + '%', '|', (p / c).toFixed(2), '|', so, 'bộ =', (so * p).toFixed(2), '(' + (so * c * 100).toFixed(0) + '%)'); }
// xếp theo ô: ô sau không đủ chỗ thì tự hạ xuống tầng cao nhất còn vừa; không tầng nào vừa thì tắt
function xep(n, ds) { let con = 1, tong = 0; const ra = ds.map(([nk, thap, w]) => { for (let k = nk; k >= thap; k--) { const c = chiem(k, n, w); if (c <= con + 1e-9) { con -= c; tong += manh(k, n); return 'nấc ' + k + ' (' + (c * 100).toFixed(0) + '%)'; } } return 'tắt'; }); console.log('người nấc', n, '| ô:', ra.join(' · '), '| tổng mạnh', tong.toFixed(2), '| còn trống', (con * 100).toFixed(0) + '%'); }
xep(8, [[8, 1], [8, 1], [8, 1]]);
xep(8, [[5, 1], [5, 1], [5, 1], [5, 1], [5, 1], [5, 1]]);
// ---- kĩ năng theo tầng ----
const D = { ha: -0.15, trung: -0.10, thuong: -0.05, cuc: 0, than: 0.02 };
let loi = 0, tong = 0;
KN.forEach(k => { for (let t = 1; t <= k.so_tang; t++) { const x = (k.nac_bat_dau || 1) + (k.so_tang > 1 ? (t - 1) / (k.so_tang - 1) : 0) * ((k.nac_toi_da || k.nac_bat_dau || 1) - (k.nac_bat_dau || 1)); const n = Math.max(1, Math.floor(x)); tong++; if (F(n) * (1 + (D[k.pham] || 0)) > tran(n)) loi++; } });
console.log('tầng kĩ năng', tong, 'đòi vượt trần của nấc:', loi);
