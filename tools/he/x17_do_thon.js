// Đo lát cắt thôn Thanh Hà bằng bot trong node. Chạy: node tools/he/x17_do_thon.js [số ván] [khon|bua]
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.join(__dirname, '..', '..', 'demo');
const c = { console, Math, JSON, Object, Array }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
for (const f of ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/thon.js', 'thon/song.js', 'thon/data_truc.js', 'thon/truc.js', 'thon/npc_truc.js', 'thon/data_tin.js', 'thon/tin.js', 'thon/dot_nhap.js', 'thon/do_trai.js', 'thon/bot.js']) vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f });
const n = +process.argv[2] || 60;
for (const kieu of process.argv[3] ? [process.argv[3]] : ['bua', 'khon', 'mp']) {
  const d = c.THON_BOT.chay(n, kieu, 1);
  console.log(`== ${kieu}, ${n} ván: lỗi ${d.loi.length}${d.loi.length ? '\n' + d.loi.join('\n') : ''}`);
  const ng = {}; d.chet.forEach(([x]) => ng[x] = (ng[x] || 0) + 1); const vi = {}; d.chet.forEach(([, s]) => vi[s.slice(-40)] = (vi[s.slice(-40)] || 0) + 1);
  console.log('CHẾT', d.chet.length, '· kết', JSON.stringify(d.ket), '· chọn đêm công', JSON.stringify(d.cong), '· sức thôn tb', (d.diem.reduce((a, b) => a + b, 0) / (d.diem.length || 1)).toFixed(1));
  console.log('nấc cuối', JSON.stringify(d.nac), '· ngày tb', d.ngay.toFixed(1), '· bạc tb', d.bac.toFixed(0), '· lần mô phỏng', d.mp, 'chết trong đó', d.mp_chet);
  console.log('ngày chết', JSON.stringify(ng)); console.log('lý do', Object.entries(vi).sort((a, b) => b[1] - a[1]).slice(0, 6));
  console.log('chuỗi tâm pháp', JSON.stringify(d.chuoi));
  console.log('gây sự', JSON.stringify(d.gay), '· can chuyện', d.can || 0);
  console.log('khách', JSON.stringify(d.khach));
  if (process.argv[4]) { console.log('trận', Object.entries(d.tran).map(([k, v]) => `${k} ${v[0]}/${v[1]}`).join(' | ')); console.log('sự kiện', Object.entries(d.sk).sort().map(([k, v]) => `${k} ${JSON.stringify(v).replace(/"/g, '')}`).join(' ')); }
}
