// x02 — mô phỏng chiến đấu theo công pháp (demo/he/chien.js). Chạy: node tools/he/x02_mo_phong_chien.js (từ D:\Code\Game)
// Số trận mỗi ô: N. Người chơi không có thuốc (S.tui rỗng), không thu liễm.
const vm = require('vm'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), N = +process.env.N || 500;
const sb = { console, Math }; sb.window = sb; vm.createContext(sb);
let seed = 12345; sb.rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
sb.mod = () => 1; sb.log = () => {}; sb.mx = k => sb.NV.max(k); sb.ddTroiGio = () => {}; sb.DATA = { gia_base: [] };
sb.S = { nac: 3, kn: {}, kn_van: [], tc: {}, pv: {}, tl: 0, tam: 0, hp: 0, nc: 0, khi_van: 50, thuong: [], buff: [], tag: [], tui: {}, ngay: 1, vai: '' };
['data_he.js', 'he/xuat_than.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/thuong.js', 'he/chien.js', 'he/mo_khoa.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', f), 'utf8'), sb, { filename: f }));
const { NV, KN, CHIEN } = sb, S = sb.S, L = sb.DATA_HE.ky_nang, RK = { ha: 1, trung: 2, thuong: 3, cuc: 4 };

// x04 — thử thần công và vượt đại cảnh giới. Chạy: node tools/he/x04_thu_than_cong.js (từ D:\Code\Game)
const BO = {
  'tím viên mãn': n => L.filter(k => k.pham === 'thuong' && k.nac_bat_dau <= n && KN.dai(k) === KN.daiNac(n) && k.hieu_ung_chu_dong && k.hieu_ung_chu_dong.length).sort((a, b) => b.nac_bat_dau - a.nac_bat_dau).filter((k, i, a) => a.findIndex(x => x.loai === k.loai) === i || i < 4).slice(0, 4).map(k => [k.id, k.so_tang]),
  'thần công T3': () => ['TC-02', 'TC-16', 'TC-07', 'TC-10'].map(id => [id, 3]),
  'thần công T7': () => ['TC-02', 'TC-16', 'TC-07', 'TC-10'].map(id => [id, 7]),
  'thần công T12': () => ['TC-02', 'TC-16', 'TC-07', 'TC-10'].map(id => [id, 12]),
};
function dat(n, ds) { S.nac = n; S.kn = {}; S.kn_van = []; S.buff = []; S.tag = []; S.tui = {}; S.thuong = []; S.pv = {};
  ds.forEach(([id, t]) => { const k = KN.get(id); if (!k || k.nac_bat_dau > n) return; S.kn[id] = { tang: Math.min(t, k.so_tang), td: 0 }; S.kn_van.push(id); });
  S.hp = NV.max('khi_huyet'); S.nc = NV.max('noi_cong'); S.tl = NV.max('the_luc'); S.tam = NV.max('tam_luc'); }
function chay(n, ds, lv, kho) { let w = 0; for (let i = 0; i < N; i++) { dat(n, ds); if (CHIEN.danh({ lv, kho, ten: 'Địch', loai: 'nguoi', seed: 2000 + i }).win) w++; } return (100 * w / N).toFixed(0).padStart(3) + '%'; }
const CG = n => `${n} ${sb.DATA_HE.canh_gioi[n - 1].dai_canh_gioi.split(' ')[0]}`;
for (const [n, ds] of [[7, [8, 9, 11]], [11, [12, 13, 15]], [6, [7, 8, 9]]]) {
  console.log(`\n== Người chơi nấc ${CG(n)} — địch: ${ds.map(CG).join(' / ')} ==`);
  for (const [ten, f] of Object.entries(BO)) { dat(n, f(n)); const th = KN.thucHai(); console.log(ten.padEnd(14), `[thức hải ${th.dung}/${th.max}${th.loang < 1 ? ' loãng ' + Math.round(th.loang * 100) + '%' : ''}]`, ['vua', 'kho', 'rat_kho'].map(kho => kho + ': ' + ds.map(lv => chay(n, f(n), lv, kho)).join(' ')).join(' | ')); }
}
