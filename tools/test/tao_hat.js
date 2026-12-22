// Tạo hạt lưu test (2026-12-22): mỗi hạt dựng sẵn một tình huống, ghi demo/hat/<tên>.json. Mở trong game: index.html?dd=1&hat=<tên>.
// Dùng: node tools/test/tao_hat.js            → tạo mọi hạt (mỗi hạt một tiến trình) rồi kiểm nạp lại từng hạt
//       node tools/test/tao_hat.js <tên>      → tạo một hạt;   node tools/test/tao_hat.js --kiem <tên> → nạp lại, chạy 10 ngày, in kết quả
// Thêm hạt: thêm một mục vào HAT (search, mo_ta, dung: hàm dựng tình huống sau khi vào ván, kiem: hàm kiểm sau khi nạp lại).
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm'), { spawnSync } = require('child_process');
const THU = path.join(__dirname, '../../demo/hat');
const G = t => vm.runInThisContext(t);
const vongThang = n => { for (let m = 0; m < n; m++) { S.bac = Math.max(S.bac, 500); TH.thangQua(true); } };
const keTL = (nut, coPhi) => {   // một nút kề có thế lực đóng phí
  for (const b of Object.keys(ADJ[nut] || {})) { const k = SHU.chi(b) || SHU.hc(b); if (k && !S.thanh_vien[k]) return { b, k }; }
  return null;
};
const HAT = {
  dau_van: { search: '?dd=1', mo_ta: 'Vừa vào ván ở làng đầu tiên của bản thử.', dung() {}, kiem: () => S.ngay < 30 },
  tram_phi: { search: '?dd=1', mo_ta: 'Đứng ở làng, nút kề có trạm thu phí mức ×3 (W3a #4): bấm đi sang nút kề để thấy bảng «Trạm thu phí».', dung() {
      const x = keTL(S.node); if (!x) throw new Error('không có nút kề có chủ'); SHU.tgx().tl[x.k] = SHU.tgx().tl[x.k] || STL.so(x.k); SHU.tgx().tl[x.k].phi = 2; S.bac = 800; this.mo_ta += ` Nút kề: ${NODE[x.b].ten}, chủ ${(DATA.thu_the_luc[x.k] || {}).ten || x.k}.`;
    }, kiem: () => Object.values(SHU.tgx().tl).some(t => t.phi === 2) },
  xuong_thien_co: { search: '?dd=1', mo_ta: 'Ở Thạch Hành Sơn Mặc Lũy, trước văn phòng Thiên Cơ Khôi Lỗi Các (khuôn xưởng, 151 §10): vào để xem cảnh bên trong.', dung() { S.node = 'NODE_42'; S.dd = 'vp:C1-02'; }, kiem: () => S.node === 'NODE_42' },
  tieu_cuc_van_luc: { search: '?dd=1', mo_ta: 'Ở Hà Bình, trước văn phòng Vạn Lực Dung Binh Binh Đoàn (khuôn tiêu cục): vào để xem cảnh bên trong.', dung() { S.node = 'NODE_41'; S.dd = 'vp:C1-12'; }, kiem: () => S.node === 'NODE_41' },
  de_tu_tang_kinh: { search: '?dd=1', mo_ta: 'Đệ tử Hạo Nhạc Kiếm Phái, đứng ở tàng kinh các của môn, có 2.000 cống hiến và 300 bạc (K3b #1–2): mở «Xem bí tịch» để thấy sách bản môn, nút «Đổi N cống hiến».', dung() {
      S.node = 'NODE_04'; S.dd = 'tang_kinh_cac'; S.thanh_vien = S.thanh_vien || {}; S.thanh_vien['C2-02'] = true; S.ch = S.ch || {}; S.ch['C2-02'] = 2000; S.bac = 300; if (window.TLC) TLC.st('C2-02');
    }, kiem: () => S.thanh_vien['C2-02'] && S.ch['C2-02'] >= 1000 },
  thay_than: { search: '?dd=1', mo_ta: 'Đứng cạnh một thầy đã rất thân (K3 #5): nói chuyện, chọn «chỉ giáo» để thấy thanh lĩnh hội 30 %, xin lại cùng tháng bị từ chối.', dung() {
      const KN_ = G('KN'), ok = p => p && !p.chet && !p.vo && KN_.laThay(p) && p.kn && Object.keys(p.kn).some(id => KN_.BY[id] && !S.kn[id] && !KN_.lyDoKhongHoc(KN_.BY[id]).length);
      NPCS.forEach(q => { if (q && !q.vo) NHQ.dam(q); }); const p = NPCS.find(ok); if (!p) throw new Error('không có thầy'); S.node = p.node; S.dd = 'hub'; p.hc = 100; p.th = 0; this.mo_ta += ` Thầy: ${p.ten} (${p.cv}) ở ${NODE[p.node].ten}.`;
    }, kiem: () => NPCS.some(p => p && p.hc >= 100 && p.node === S.node) },
  duc_kinh: { search: '?dd=1', mo_ta: 'Ở Dực Kinh (bản đồ 7a): mở bản đồ, xem bảng nút có môi trường mới và đường thuỷ sang Lạc Nhạn.', dung() { S.node = 'NODE_01'; S.dd = 'hub'; }, kiem: () => S.node === 'NODE_01' },
  nam_1: { search: '?dd=1', mo_ta: 'Thế giới bản thử sau 1 năm chạy ngầm.', dung() { vongThang(12); }, kiem: () => S.ngay > 300 },
  nam_10: { search: '?dd=1', mo_ta: 'Thế giới bản thử sau 10 năm chạy ngầm (thế lực đổi phí, NPC đã học, chết, sinh).', dung() { vongThang(120); }, kiem: () => S.ngay > 3500 },
  giau_manh: { search: '?dd=1', mo_ta: 'Người chơi nấc 8 (Thông Mạch), 50.000 bạc, ở Dực Kinh: thử mua sách đắt, đi xa, trả phí.', dung() { S.node = 'NODE_01'; S.dd = 'hub'; S.nac = 8; if (window.CS && S.cs) CS.BASE.forEach(b => { S.cs[b] = CS.F(8); }); S.bac = 50000; }, kiem: () => S.nac === 8 },
};
const M = () => require('./moi_truong');
function tao(ten) {
  const h = HAT[ten]; if (!h) throw new Error('không có hạt ' + ten);
  const loi = []; console.error = (...a) => loi.push(a.map(String).join(' ').slice(0, 200));
  const r = M().nap({ search: h.search }); r.loi.forEach(e => loi.push(e.f + ': ' + e.e)); M().batDau(0); r.xa(2000);
  h.dung.call(h); r.xa(2000);
  const save = LUU.snap();
  fs.mkdirSync(THU, { recursive: true });
  const meta = { ten, mo_ta: h.mo_ta, search: h.search, ngay: S.ngay, node: S.node, tao_luc: new Date().toISOString(), loi_khi_tao: loi.slice(0, 5) };
  fs.writeFileSync(path.join(THU, ten + '.json'), JSON.stringify({ meta, save }));
  return meta;
}
function kiem(ten) {
  const h = HAT[ten], f = JSON.parse(fs.readFileSync(path.join(THU, ten + '.json'), 'utf8')), loi = [];
  console.error = (...a) => loi.push(a.map(String).join(' ').slice(0, 200));
  const r = M().nap({ search: h.search + '&hat=' + ten }); r.loi.forEach(e => loi.push(e.f + ': ' + e.e));
  localStorage.setItem(LUU.key('hat'), JSON.stringify(f.save)); const ok = LUU.load('hat'); r.xa(2000);
  const dk = ok && h.kiem();
  const n0 = S.ngay; ngayQua(10); r.xa(2000);
  return { ten, nap: ok, dung_tinh_huong: !!dk, chay_tiep: S.ngay === n0 + 10, loi, kb: Math.round(fs.statSync(path.join(THU, ten + '.json')).size / 1024) };
}
const a = process.argv.slice(2);
if (a[0] === '--kiem') { process.stdout.write(JSON.stringify(kiem(a[1])) + '\n'); process.exit(0); }
if (a[0]) { process.stdout.write(JSON.stringify(tao(a[0])) + '\n'); process.exit(0); }
// tất cả: tạo, kiểm, ghi danh sách
const ds = [], self = __filename;
for (const ten of Object.keys(HAT)) {
  const t = spawnSync(process.execPath, [self, ten], { encoding: 'utf8', timeout: 900000 }), mt = (t.stdout.split('\n').find(l => l.startsWith('{')));
  const k = spawnSync(process.execPath, [self, '--kiem', ten], { encoding: 'utf8', timeout: 300000 }), kq = (k.stdout.split('\n').find(l => l.startsWith('{')));
  const meta = mt ? JSON.parse(mt) : { ten, loi: t.stderr.slice(0, 300) }, kk = kq ? JSON.parse(kq) : { ten, loi: [k.stderr.slice(0, 300)] };
  const dat = kk.nap && kk.dung_tinh_huong && kk.chay_tiep && !(kk.loi || []).length && !(meta.loi_khi_tao || []).length;
  ds.push({ ten, mo_ta: meta.mo_ta, search: meta.search, url: 'index.html' + meta.search + '&hat=' + ten, ngay: meta.ngay, kb: kk.kb, dat });
  console.log(`${dat ? 'ĐẠT ' : 'LỖI '} ${ten} (${kk.kb} KB)${dat ? '' : ' ' + JSON.stringify({ tao: meta.loi_khi_tao || meta.loi, kiem: kk }).slice(0, 400)}`);
}
fs.writeFileSync(path.join(THU, 'danh_sach.json'), JSON.stringify(ds, null, 1));
process.exit(ds.every(x => x.dat) ? 0 : 1);
