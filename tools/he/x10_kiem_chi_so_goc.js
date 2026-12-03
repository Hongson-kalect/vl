/* Kiểm số cho đề xuất the_gioi/105 (chỉ số gốc). Không sửa game. Chạy: node tools/he/x10_kiem_chi_so_goc.js */
global.window = {}; require('../../demo/data_he.js');
const H = window.DATA_HE, KN = H.ky_nang;
const E = n => 12 + 3.2 * (n - 1), cap = n => 1.6 * E(n), tranTc = n => 30 + 4 * n;
const BASE = ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'];
// ---- công pháp: yêu cầu sinh theo công thức ----
const D = { ha: -3, trung: 0, thuong: 3, cuc: 6, than: 9 }, TC = { ha: 0, trung: 15, thuong: 30, cuc: 45, than: 60 };
const MAP = { tan_cong: 'STR', xuyen_giap: 'STR', phong_ngu: 'VIT', khi_huyet: 'VIT', toc_do: 'AGI', ne_tranh: 'AGI', chinh_xac: 'PER', hoi_tam: 'PER', noi_cong: 'SPR', thuc_hai: 'SPR', hut_mau: 'END' };
const VK = { quyen: ['STR', 'VIT'], gay: ['END', 'STR'], kiem: ['AGI', 'PER'], dao: ['STR', 'AGI'], thuong: ['PER', 'AGI'], cung: ['PER', 'AGI'], am_khi: ['AGI', 'SPR'] };
const NT = { hoa: ['STR', 'SPR'], tho: ['VIT', 'STR'], phong: ['AGI', 'PER'], loi: ['AGI', 'STR'], thuy: ['SPR', 'AGI'], bang: ['PER', 'SPR'], moc: ['END', 'VIT'], quang: ['PER', 'VIT'], am: ['PER', 'AGI'], vo: ['VIT', 'END'] };
const yc = k => {
  let b;
  if (k.loai === 'tam_phap') b = ['tho', 'moc', 'vo'].includes(k.nguyen_to) ? ['END', 'SPR'] : ['SPR', 'END'];
  else if (VK[k.binh_khi]) b = VK[k.binh_khi];
  else if (NT[k.nguyen_to]) b = NT[k.nguyen_to];
  else { const s = Object.entries(k.chi_so_bi_dong || {}).sort((a, c) => c[1] - a[1]).map(x => MAP[x[0]]).filter(Boolean); b = [...new Set(s)].slice(0, 2); if (!b.length) b = ['SPR']; }
  const n = k.nac_bat_dau || 1;
  return { n, base: b, muc: Math.round(E(n) + (D[k.pham] || 0)), muc2: Math.round(E(n) + (D[k.pham] || 0) - 4), tc: VK[k.binh_khi] ? Math.min(TC[k.pham], tranTc(n) - 5) : 0 };
};
let loiBase = 0, loiTc = []; const dem = {};
KN.forEach(k => { const y = yc(k); if (y.muc > cap(y.n)) loiBase++; if (y.tc > tranTc(y.n)) loiTc.push(k.ten + ' n' + y.n + ' ' + k.pham); dem[y.base[0]] = (dem[y.base[0]] || 0) + 1; });
console.log('cong phap', KN.length, 'vuot tran base:', loiBase, 'vuot tran tu chat:', loiTc.length, loiTc.slice(0, 5));
console.log('chi so yeu cau chinh:', dem);
// ---- bảng E / trần / chỉ số dẫn xuất ở bản trung bình ----
console.log('nac  E  tran  tongCong(6E-18)');
for (const n of [1, 2, 5, 8, 12, 16, 18]) console.log(n, Math.round(E(n)), Math.round(cap(n)), Math.round(6 * (E(n) - 3)));
// ---- mô phỏng luyện: mỗi tháng dùng k buổi luyện (xoay 4 việc), đếm số tháng để đạt cổng nấc kế ----
const G = { tap: ['STR', 'VIT'], vac: ['END', 'STR'], than_phap: ['AGI', 'PER'], thien: ['SPR', 'END'] };
const tang = (x, n) => Math.min(1.5, Math.max(0, (cap(n) - x) / (cap(n) - E(n))));
for (const k of [3, 5]) {
  const v = {}; BASE.forEach(b => v[b] = 12); let n = 1; const ra = [];
  while (n < 12) {
    const t = n + 1, can = E(t); let m = 0;
    const ok = () => { const s = [...BASE].sort((a, b) => v[b] - v[a]); return v.STR >= can - 0.5 && v.VIT >= can - 4 && BASE.reduce((a, b) => a + v[b], 0) >= 6 * (can - 3); };
    while (!ok() && m < 60) { const lap = {}; for (let i = 0; i < k; i++) { const a = Object.keys(G)[(i + m) % 4]; const r = Math.pow(0.6, lap[a] || 0); lap[a] = (lap[a] || 0) + 1; G[a].forEach((b, j) => v[b] = Math.min(cap(n), v[b] + (j ? 0.5 : 1) * r * tang(v[b], n))); } m++; }
    ra.push(`${n}->${t}:${m}th`); n = t; BASE.forEach(b => v[b] += 1); v.STR += 1; v.VIT += 1;
  }
  console.log(k + ' buoi/thang', ra.join(' '));
}
// ---- binh khí: DPS và Thế/giây ----
const W = { quyen: [0.82, 0.82, 13], gay: [1.0, 1.08, 15], kiem: [0.92, 0.92, 10], dao: [1.3, 1.25, 17], thuong: [1.08, 1.1, 13], cung: [1.0, 1.1, 9], am_khi: [0.66, 0.72, 6] };
for (const [w, [d, i, t]] of Object.entries(W)) console.log(w, 'dps', (d / i).toFixed(2), 'the/s', (t / i).toFixed(1));
