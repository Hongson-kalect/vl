// Đo hành vi NPC thôn (số việc rảnh mỗi ván, tin xóm): node tools/he/x21_do_hanh_thon.js [số ván] [khon|bua|mp] [cu]   — "cu" = cách chọn cũ theo tag
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.resolve('demo');
const c = { console, Math, JSON, Object, Array, Set }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
const ds = ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/data_truc.js', 'thon/thon.js', 'thon/song.js', 'thon/npc_truc.js', 'thon/bot.js'];
for (const f of ds) { if (!fs.existsSync(path.join(demo, f))) continue; vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f }); }
if (process.argv[4] === 'cu' && c.NPC_TRUC) c.NPC_TRUC.bat = false;
const TL = c.TL, SONG = c.SONG, dem = { hanh: {}, tin: {}, doi: 0, slot: 0, tung: 0, tay: {} };
const khung0 = SONG.khung; let Tcu = null, seen = new Set();
SONG.khung = function () {
  const T = TL.T; if (T !== Tcu) { Tcu = T; seen = new Set(); }
  for (const id in T.hanh) { dem.hanh[T.hanh[id]] = (dem.hanh[T.hanh[id]] || 0) + 1; dem.slot++; }
  for (const t of (T.tin_npc || [])) { const k = T.ngay + '|' + t[1]; if (seen.has(k)) continue; seen.add(k); const m = /vòi tiền|đứng ra can|đánh|lật|bắt gặp|mất gạo|khuân|trộm|móc/.exec(t[1]); const kk = m ? m[0] : 'khác'; dem.tin[kk] = (dem.tin[kk] || 0) + 1; }
  return khung0.apply(this, arguments);
};
const n = +process.argv[2] || 40, kieu = process.argv[3] || 'khon';
const d = c.THON_BOT.chay(n, kieu, 1);
const out = { van: n, loi: d.loi.length, chet: d.chet.length, ngay: +d.ngay.toFixed(1), bac: Math.round(d.bac), nac: d.nac,
  slot: dem.slot, hanh: Object.fromEntries(Object.entries(dem.hanh).map(([k, v]) => [k, +(v / n).toFixed(1)])), tin: Object.fromEntries(Object.entries(dem.tin).map(([k, v]) => [k, +(v / n).toFixed(2)])), gay: d.gay, can: d.can || 0 };
console.log(JSON.stringify(out));
