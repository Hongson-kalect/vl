// Kiểm mô phỏng Dò trại (the_gioi/120 §21): 300 hạt; không đổi cảnh giác, đúng loại tin, tầm nhìn tin lịch, mỗi ngày một lần. Chạy ở gốc repo: node tools/he/x26_kiem_do_trai_thon.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.resolve('demo');
const c = { console, Math, JSON, Object, Array, Set }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
for (const f of ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/data_truc.js', 'thon/thon.js', 'thon/song.js', 'thon/truc.js', 'thon/npc_truc.js', 'thon/data_tin.js', 'thon/tin.js', 'thon/dot_nhap.js', 'thon/do_trai.js']) vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f });
const TL = c.TL, TIN = c.TIN, nb = TL.nb; const loi = []; const ok = (x, m) => { if (!x && loi.length < 8) loi.push(m); };
let thayN5 = 0, khongN5 = 0, suaSai = 0, tong = 0;
for (let hat = 1; hat <= 300; hat++) {
  TL.moiVan(hat); const t = TL.T; t.bac = 100; t.ngay = 10 + (hat % 12);
  ok(TIN.doTrai(['loi']) === null, 'chưa biết N0 mà dò được'); ok(t.bac === 100, 'trừ bạc khi bị từ chối');
  TIN.nhan('N0', 'cuu_chi'); const canh0 = t.canh_gac, ver0 = t.trai.ver;
  // một tin cũ sai để thử thay
  const d = c.THON_TIN.tin.N3; t.tin.N3 = { do: 1, gt: d.gia_tri.find(v => v !== t.trai.gt.N3), nguon: ['ruou'], ngay: t.ngay, ver: t.trai.ver };
  const r = TIN.doTrai(['loi', 'chu', 'kho']);
  ok(r && r.lines.length > 3, 'không ra lời'); ok(t.bac === 100 - TL.giaMP(), 'sai tiền'); ok(t.canh_gac === canh0 && t.trai.ver === ver0, 'đổi cảnh giác');
  ok(t.tin.N3.gt === t.trai.gt.N3 && t.tin.N3.do === 2 && !t.tin.N3.xung, 'không thay tin sai bằng tin đúng');
  ['N7', 'N8', 'N2'].forEach(i => ok(!t.tin[i], 'lộ ' + i));
  ['N1', 'N3', 'N4', 'N6'].forEach(i => ok(t.tin[i] && t.tin[i].gt === t.trai.gt[i] && t.tin[i].do === 2, i + ' không đúng'));
  const sau = TL.CF.mp_sau[t.nac] || TL.CF.mp_sau[4];
  const trong = g => g >= t.ngay && g <= t.ngay + sau;
  ok(!!t.tin.N5 === trong(t.trai.gt.N5), 'N5 sai tầm nhìn'); ok(!!t.tin.N9 === trong(t.trai.gt.N9), 'N9 sai tầm nhìn');
  if (t.tin.N5) thayN5++; else khongN5++;
  ok(TIN.doTrai(['loi']) === null, 'dò hai lần một ngày');
  // sau khi cảnh giác đổi: tin lịch N4 cũ
  TIN.canh(1); ok(TIN.cu('N4'), 'N4 không thành cũ');
  // mô phỏng thường vẫn chạy
  TL.moiVan(hat); TL.T.bac = 100; TL.T.ngay = 10; ok(TL.moMP(['nghe_ngong']), 'mô phỏng thường hỏng');
}
console.log(JSON.stringify({ loi, thayN5, khongN5 }));
