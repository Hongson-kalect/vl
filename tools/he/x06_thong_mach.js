// x06 — Thông Mạch (M3): tỉ lệ thắng nấc 9 vs địch nấc 9/10, có/không Chu Thiên + Linh Giác. Chạy: N=300 node tools/he/x06_thong_mach.js (từ D:\Code\Game)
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
  return r.filter(Boolean).map(k => [k, t]);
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

const CT = CHIEN.CF.tm, goc = Object.assign({}, CT);
const bien = {
  'M3 đủ (ta + địch có Chu Thiên + LG)': () => { S.tac_nghen = null; },
  'ta bị tắc nghẽn (mất Chu Thiên, còn LG)': () => { S.tac_nghen = { ngay: 3 }; },
  'trước M3 (không ai có Chu Thiên/LG)': () => { S.tac_nghen = null; CT.khHoi = 0; CT.ncHoi = 0; CT.lgGoc = 0; CT.lgNac = 0; }
};
console.log(`x06: ${N} trận/ô, độ khó 'vua', ta nấc 9 hệ Thủy. LG nấc 9 = ${CHIEN.lgNac(9)}, nấc 10 = ${CHIEN.lgNac(10)}`);
for (const kieu of ['b', 'c']) {
  console.log(`
Bộ kĩ năng '${kieu}'   | địch nấc 9 (thắng, giây) | địch nấc 10`);
  for (const [ten, f] of Object.entries(bien)) {
    Object.assign(CT, goc); let o = ten.padEnd(44);
    for (const lv of [9, 10]) { let w = 0, lu = 0, ct = 0; for (let i = 0; i < N; i++) { datTa(9, kieu, 'thuy'); f(); const kq = CHIEN.danh({ lv, kho: 'vua', ten: 'Địch', theLuc: null, loai: 'nguoi', seed: 1000 + i }); if (kq.win) w++; lu += kq.giay; ct += kq.chuThien || 0; } o += `| ${(100 * w / N).toFixed(0).padStart(3)}% ${(lu / N).toFixed(0).padStart(2)}s (CT hồi ${(ct / N).toFixed(0)} KH) `; }
    console.log(o);
  }
}
Object.assign(CT, goc);
