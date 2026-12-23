// Kiểm cơ chế tin về trại (the_gioi/120 §16, P1): 300 hạt hợp lệ + tất định, độ đúng theo nguồn, điều kiện, cảnh giác, mô phỏng không mang cảnh giác ra ngoài. Chạy ở gốc repo: node tools/he/x23_kiem_tin_thon.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.resolve('demo');
const c = { console, Math, JSON, Object, Array, Set }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
for (const f of ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/data_truc.js', 'thon/thon.js', 'thon/song.js', 'thon/truc.js', 'thon/npc_truc.js', 'thon/data_tin.js', 'thon/tin.js']) vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f });
const TL = c.TL, TIN = c.TIN, K = c.THON_TIN, loi = [];
const ok = (cond, m) => { if (!cond) loi.push(m); };
let tongDung = {}, tongSo = {};
for (let hat = 1; hat <= 300; hat++) {
  TL.moiVan(hat); const t = TL.T;
  ok(t.trai && t.tin && t.canh_gac === 0, `hạt ${hat}: thiếu T.trai / T.tin`);
  for (const [id, d] of Object.entries(K.tin)) {
    const v = t.trai.gt[id];
    if (Array.isArray(d.gia_tri)) ok(d.gia_tri.includes(v), `hạt ${hat}: ${id} giá trị lạ ${v}`);
    else if (d.gia_tri === 'ngay') ok(v >= K.cf.cua_so[0] && v <= K.cf.cua_so[1], `hạt ${hat}: ${id} ngày ngoài cửa sổ ${v}`);
    else ok(t.trai.lau_la[v], `hạt ${hat}: ${id} lâu la lạ ${v}`);
  }
  ok(t.trai.gt.N5 !== t.trai.gt.N9, `hạt ${hat}: N5 trùng N9`);
  for (const l of Object.values(t.trai.lau_la)) for (const x of Object.values(l.truc)) ok(x >= -90 && x <= 90, `hạt ${hat}: trục lâu la ngoài khoảng`);
  // tất định: cùng hạt ra cùng sự thật
  const s1 = JSON.stringify(t.trai); TL.moiVan(hat); ok(JSON.stringify(TL.T.trai) === s1, `hạt ${hat}: không tất định`);
  // độ đúng theo nguồn, đo trên nhiều ngày
  for (const ng of Object.keys(K.cf.do_dung)) for (const id of ['N1', 'N3', 'N4', 'N6']) for (let d = 1; d <= 3; d++) {
    TL.T.ngay = d; delete TL.T.tin[id]; const e = TIN.nhan(id, ng);
    tongSo[ng] = (tongSo[ng] || 0) + 1; if (e.gt === TL.T.trai.gt[id]) tongDung[ng] = (tongDung[ng] || 0) + 1;
    ok(e.do === K.cf.do_tin[ng], `độ tin sai ở ${ng}`);
  }
  TL.moiVan(hat);
}
const dd = Object.fromEntries(Object.keys(tongSo).map(k => [k, +(tongDung[k] / tongSo[k]).toFixed(2)]));
// điều kiện / hệ quả / cảnh giác / hạn
TL.moiVan(7); TL.T.ngay = 5;
ok(!TIN.dk({ N4: 1 }), 'chưa biết mà dk đúng'); ok(TIN.dk({ '!N4': 1 }), '!N4 phải đúng khi chưa biết');
const doi = []; TIN.ap({ tin: { N4: 'tan_mat' } }, doi); ok(TIN.dk({ N4: 2 }) && !TIN.dk({ '!N4': 1 }), 'sau khi biết dk sai'); ok(doi.length === 1, 'thiếu dòng báo');
const truoc = TL.T.trai.gt.N4, ver0 = TL.T.trai.ver; TIN.ap({ canh: 1 }, doi);
ok(TL.T.canh_gac === 1 && TL.T.trai.ver === ver0 + 1, 'cảnh giác +1 không đổi ver'); ok(TIN.cu('N4') && !TIN.dk({ N4: 1 }), 'tin lịch không thành cũ sau khi đổi giờ gác');
ok(TIN.dkCanh([1, 3]) && !TIN.dkCanh([2, 3]), 'dkCanh sai');
TIN.canh(9); ok(TL.T.canh_gac === K.cf.canh_tran, 'cảnh giác không bị kẹp trần');
TL.moiVan(9); TL.T.ngay = 3; TIN.nhan('N1', 'ruou'); const a = TL.T.tin.N1; TIN.nhan('N1', 'tan_mat'); const b = TL.T.tin.N1;
ok(b.do === 2 && b.nguon.includes('tan_mat'), 'tin nhận sau từ nguồn chắc không thành chắc'); ok(typeof TIN.html() === 'string' && TIN.html().includes('Hắc Phong'), 'html rỗng');
// mô phỏng không mang cảnh giác ra ngoài đời
TL.moiVan(11); TL.T.bac = 500; TL.T.ngay = 6; const dem0 = TL.T.canh_gac; ok(TL.moMP(['nghe_ngong']), 'không mở được mô phỏng'); TIN.canh(2); ok(TL.T.canh_gac === 2, 'trong mô phỏng cảnh giác không tăng'); TL.chayMP(); const kq = TL.ketMP(); ok(TL.nhanMP(kq.thuong.length ? kq.thuong[0].k : undefined) !== false, 'nhận mô phỏng thất bại'); ok(TL.T.canh_gac === dem0, `sau mô phỏng cảnh giác còn ${TL.T.canh_gac} (phải ${dem0})`);
console.log(JSON.stringify({ loi: loi.slice(0, 8), soLoi: loi.length, doDungTheoNguon: dd }));
