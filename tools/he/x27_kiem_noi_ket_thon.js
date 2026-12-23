// Kiểm P5 (the_gioi/120 §22): lý trưởng có / chưa có tâm pháp, thuyết phục ở đêm công, bằng chứng từ xem dấu xe. Chạy ở gốc repo: node tools/he/x27_kiem_noi_ket_thon.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.resolve('demo');
const c = { console, Math, JSON, Object, Array, Set }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
for (const f of ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/data_truc.js', 'thon/thon.js', 'thon/song.js', 'thon/truc.js', 'thon/npc_truc.js', 'thon/data_tin.js', 'thon/tin.js', 'thon/dot_nhap.js', 'thon/do_trai.js']) vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f });
const TL = c.TL, nb = TL.nb; const out = {};
// 1) lý trưởng: có / chưa có tâm pháp
for (const co of [false, true]) {
  TL.moiVan(5); const t = TL.T; t.ngay = 20; t.buoi = 1; t.cho = 'C4'; t.bac = 10; t.co.bt_so = 1; ['g_con', 'g_bac'].forEach(f => t.co[f] = 1); t.tp = co ? 'tp_vo_the_chat_1' : null;
  const ci = TL.D.sk.C4.chon.findIndex(x => /Gặp riêng/.test(x.ten)); const r = TL.chonSK('C4', ci);
  out['ly_' + (co ? 'da_co' : 'chua_co')] = { ok: !!r, bac: t.bac, tp: !!t.tp, minh_oan: !!t.co.minh_oan, loi: r && r.lines.map(l => l[1]).filter(s => /khẩu quyết|đường tu/.test(s)).map(s => s.slice(0, 40)) };
  const v = TL.dsViec('lytruong').find(x => x.id === 'ho_phap'); t.buoi = 3; out['ly_' + (co ? 'da_co' : 'chua_co')].ho_phap = v ? TL.khongLam('lytruong', v) || 'mo' : 'an';
}
// 2) đêm công: thuyết phục mở khi đủ điều kiện
for (const [nq, bx] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
  TL.moiVan(6); const t = TL.T; t.ngay = 35; t.cho = 'cong'; if (nq) t.co.nhi_quay = 1; if (bx) t.co.bang_xe = 1;
  const th = TL.canhCong().chon.find(x => x.vi === 'thuyet'); const k = 'nq' + nq + 'bx' + bx; out[k] = { mo: th.mo };
  if (th.mo) { const r = TL.chonCong('thuyet'); out[k].ket = t.het && t.het.ket; out[k].chet = !!t.chet; out[k].tk = TL.tongKet()[0].slice(0, 60); }
}
// 3) bang_xe từ xem dấu xe
TL.moiVan(7); { const t = TL.T; t.bac = 50; t.ngay = 14; t.buoi = 1; t.cho = null; c.TIN.nhan('N0', 'cuu_chi'); t.cs.PER = 3 * nb.F(t.nac); let n = 0; for (let i = 0; i < 6 && !t.co.bang_xe; i++) { t.buoi = 1; t.ngay = 14 + i; t.cho = null; TL.lamViec('duong', 'doc_dau'); n++; } out.bang_xe = { co: !!t.co.bang_xe, lan: n }; }
console.log(JSON.stringify(out, null, 0).replace(/},"/g, '},\n"'));
