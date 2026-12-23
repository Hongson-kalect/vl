// x02 — mô phỏng chiến đấu theo công pháp (demo/he/chien.js, mô hình E thời gian thực: đánh thường + công pháp hồi chiêu). Chạy: node tools/he/x02_mo_phong_chien.js (từ D:\Code\Game)
// Số trận mỗi ô: N. Người chơi không có thuốc (S.tui rỗng), không thu liễm.
const vm = require('vm'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), N = +process.env.N || 500;
const sb = { console, Math }; sb.window = sb; vm.createContext(sb);
let seed = 12345; sb.rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
sb.mod = () => 1; sb.log = () => {}; sb.mx = k => sb.NV.max(k); sb.ddTroiGio = () => {}; sb.DATA = { gia_base: [] };
sb.S = { nac: 3, kn: {}, kn_van: [], tc: {}, pv: {}, tl: 0, tam: 0, hp: 0, nc: 0, khi_van: 50, thuong: [], buff: [], tag: [], tui: {}, ngay: 1, vai: '' };
['data_he.js', 'he/xuat_than.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/thuong.js', 'he/chien.js', 'he/mo_khoa.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', f), 'utf8'), sb, { filename: f }));
const { NV, KN, CHIEN } = sb, S = sb.S, L = sb.DATA_HE.ky_nang, RK = { ha: 1, trung: 2, thuong: 3, cuc: 4 };

// chọn kĩ năng theo nấc n: loại, phẩm cho phép, lọc thêm; ưu tiên phẩm cao rồi nấc bắt đầu cao
const chon = (n, loai, phams, f) => L.filter(k => k.kich_hoat !== false && k.loai === loai && phams.includes(k.pham) && (k.nac_bat_dau || 1) <= n && (!f || f(k)) && k.hieu_ung_chu_dong && k.hieu_ung_chu_dong.length)
  .sort((a, b) => RK[b.pham] - RK[a.pham] || b.nac_bat_dau - a.nac_bat_dau)[0];
function bo(n, kieu, he) {   // he: nguyên tố công pháp/tâm pháp của người chơi
  if (kieu === 'a') return [];
  const ph = kieu === 'b' ? ['ha'] : ['trung', 'thuong'], t = kieu === 'b' ? 2 : 3;
  const r = [chon(n, 'cong_phap', ph, k => k.nguyen_to === he), chon(n, 'vo_ki', ph, k => k.binh_khi === 'kiem')];
  if (kieu === 'c') { r.push(chon(n, 'tam_phap', ph, k => k.nguyen_to === he)); r.push(chon(n, 'cong_phap', ph, k => k.nguyen_to === 'moc')); }
  return r.filter(Boolean).filter(k => KN.daiNac(n) >= 2 || k.loai === 'vo_ki').map(k => [k, t]);   // trước Nội Tức (đại < 2): chỉ có võ kĩ (đánh thường)
}
function datTa(n, kieu, he) {
  S.nac = n; S.kn = {}; S.kn_van = []; S.buff = []; S.tag = []; S.tui = {}; S.thuong = []; S.pv = {};
  bo(n, kieu, he).forEach(([k, t]) => { S.kn[k.id] = { tang: Math.min(t, k.so_tang), td: 0 }; S.kn_van.push(k.id); });
  S.hp = NV.max('khi_huyet'); S.nc = NV.max('noi_cong'); S.tl = NV.max('the_luc'); S.tam = NV.max('tam_luc');
}
function chay(n, kieu, lv, kho, he, kyDich) {
  let w = 0, lu = 0;
  for (let i = 0; i < N; i++) { datTa(n, kieu, he); const kq = CHIEN.danh(Object.assign({ lv, kho, ten: 'Địch', theLuc: null, loai: 'nguoi', seed: 1000 + i }, kyDich ? { ky: kyDich(lv) } : {})); if (kq.win) w++; lu += kq.giay; }
  return `${(100 * w / N).toFixed(0).padStart(3)}% ${(lu / N).toFixed(0).padStart(2)}s`;
}
const p = s => console.log(s);
const ten = id => (L.find(k => k.id === id) || {}).ten;
p(`Mô phỏng ${N} trận/ô. Ô: tỉ lệ thắng + số giây TB (s). Bộ a = tay không, b = võ kĩ + công pháp hạ, c = võ kĩ + công pháp + tâm pháp. Người chơi hệ Thủy, kĩ năng ở nấc n.`);
p('Bộ kĩ năng người chơi:');
[1, 3, 5, 9].forEach(n => ['b', 'c'].forEach(k => p(`  nấc ${n} (${k}): ` + (bo(n, k, 'thuy').map(([x, t]) => `${x.id}[${x.pham} T${Math.min(t, x.so_tang)}/${x.so_tang}]`).join(', ') || '-'))));
for (const kho of ['vua', 'kho']) {
  p(`\n== Độ khó '${kho}' (địch bộ kĩ năng ngẫu nhiên theo seed) ==`);
  p('nấc | bộ |  địch −1   | cùng nấc  |  +1       |  +2');
  for (const n of (process.env.NS || '1,3,5,9').split(',').map(Number)) for (const kieu of ['a', 'b', 'c']) p(`${String(n).padStart(3)} |  ${kieu}  | ` + [-1, 0, 1, 2].map(d => chay(n, kieu, Math.max(1, n + d), kho, 'thuy').padEnd(10)).join('| '));
}
p('\n== Khắc hệ, cùng nấc, độ khó vua; địch bộ cố định = công pháp hệ X (trung, T2) + Kiếm hạ T2 ==');
p('nấc | bộ | Thủy vs Hỏa (ta khắc) | vs Quang (trung tính) | vs Thổ (bị khắc)');
const kitDich = he => lv => [chon(lv, 'cong_phap', ['trung'], k => k.nguyen_to === he) || chon(lv, 'cong_phap', ['ha'], k => k.nguyen_to === he), chon(lv, 'vo_ki', ['ha'], k => k.binh_khi === 'kiem')].filter(Boolean).map(k => k.id);
for (const n of [5, 9]) for (const kieu of ['b', 'c']) p(`${String(n).padStart(3)} |  ${kieu} | ` + ['hoa', 'quang', 'tho'].map(h => chay(n, kieu, n, 'vua', 'thuy', kitDich(h)).padEnd(21)).join('| '));
