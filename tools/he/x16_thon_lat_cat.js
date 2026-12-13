// Kiểm dữ liệu LÁT CẮT thôn Thanh Hà và sinh demo/thon/data_thon.js (the_gioi/113 §12).
// Chạy: node tools/he/x16_thon_lat_cat.js   (ảnh: python tools/anh/t256_thon_anh.py)
const fs = require('fs'), path = require('path');
const goc = path.join(__dirname, '..', '..'), doc = f => JSON.parse(fs.readFileSync(path.join(goc, 'the_gioi/du_lieu', f), 'utf8'));
const D = doc('thon_thanh_ha.json'), L = doc('thon_lat_cat.json');
const W = require(path.join(goc, 'game/data.js'));
const HANH = new Set(doc('hanh_dong.json').hanh_dong.map(h => h.id));
global.window = {}; require(path.join(goc, 'game/figure-data.js'));
const loi = [], nguoi = new Map(D.nguoi.map(p => [p.id, p])), noi = new Map(D.dia_diem.map(d => [d[0], d]));
const canN = (id, o) => { if (!nguoi.has(id)) loi.push(`${o}: người lạ ${id}`); };
const noiN = (id, o) => { if (!noi.has(id)) loi.push(`${o}: nơi lạ ${id}`); };
for (const p of D.nguoi.filter(p => p.noi !== 'trai')) { if (!L.lich_nguoi[p.id]) loi.push(`${p.id}: thiếu lịch`); else { if (L.lich_nguoi[p.id].length !== 5) loi.push(`${p.id}: lịch phải đủ 5 khung`); L.lich_nguoi[p.id].forEach(x => noiN(x, 'lịch ' + p.id)); } if (!L.noi_chuyen[p.id] || L.noi_chuyen[p.id].length !== 2) loi.push(`${p.id}: thiếu lời nói chuyện hai giai đoạn`); }
for (const [id] of D.dia_diem) { if (id !== 'trai' && (!L.anh[id] || !L.o_ban_do[id])) loi.push(`${id}: thiếu ảnh hoặc chỗ trên bản đồ`); }
const flags = new Set(); const sk = {};
const dong = (ds, o) => (ds || []).forEach(d => { if (d[0] && d[0] !== '_su_that') canN(d[0], o); if (!d[1]) loi.push(`${o}: dòng thoại rỗng`); });
function dieuKien(c, o) { for (const [k, v] of Object.entries(c || {})) { if (k === 'tq') Object.keys(v).forEach(i => canN(i, o)); else if (k === 'hoac') v.forEach(x => dieuKien(x, o)); else if (k === 'co') v.forEach(f => canCo.push([f, o])); else if (k === 'du') canCo.push([v[1][0], o]); else if (!['bac', 'gao', 'cs', 'nac', 'biet', 'tp', 'hc', 'ngay', 'tin', 'canh'].includes(k)) loi.push(`${o}: điều kiện lạ ${k}`); } }
const canCo = [];
function heQua(h, o) { for (const [k, v] of Object.entries(h || {})) { if (k === 'hc' || k === 'an' || k === 'mat') Object.keys(v).forEach(i => canN(i, o)); else if (k === 'cs') Object.keys(v).forEach(s => { if (!['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'].includes(s)) loi.push(`${o}: chỉ số lạ ${s}`); }); else if (!['bac', 'gao', 'hp', 'vat', 'tran', 'bac_ti_le', 'co', 'nac', 'hoc', 'manh', 'tp', 'moc', 'duong', 'vu_khi', 'lai', 'tin', 'canh'].includes(k)) loi.push(`${o}: hệ quả lạ ${k}`); } }
function tenZ(id, i) {
  if (id.startsWith('Z_thu')) return ['Nộp tiền', 'Chặn cửa đánh', 'Chui đường sau'][i];
  if (id.startsWith('Z_dem')) return ['Chồm dậy đánh', 'Phá vách bỏ chạy'][i];
  return { Z_dich: ['Chạy sang nhà thuốc mua thang', 'Gắng gượng cho qua'], Z_luong: ['Nộp gạo', 'Nộp bạc', 'Đuổi chúng đi'], Z_chay: ['Cứu chum gạo', 'Cứu hòm bạc'] }[id][i];
}
function tenBiet(id, y) {
  if (y.can.tq) return '(Đã biết trước) Sang lò rèn ngủ nhờ';
  return '(Đã biết trước) ' + (id.startsWith('Z_thu') ? 'Gửi của đi, lánh mặt' : id.startsWith('Z_dem') ? 'Giăng bẫy ngồi đợi' : { Z_dich: 'Dùng thuốc phòng đã trữ', Z_luong: 'Gạo đã giấu sẵn', Z_chay: 'Nước đã múc sẵn' }[id]);
}
for (const [id, x] of Object.entries(L.su_kien)) {
  const e = D.su_kien.find(e => e.id === id); if (!e) { loi.push(`${id}: không có trong bản nháp`); continue; }
  if (x.chon.length !== e.chon.length) loi.push(`${id}: số lựa chọn lệch (${x.chon.length} / ${e.chon.length})`);
  noiN(e.noi, id); dong(x.mo, id);
  const chon = e.chon.map((c, i) => { const y = x.chon[i] || {}; dieuKien(y.can, id); heQua(y.hq, id); dong(y.sau, id); if (y.thua) { dong(y.thua.sau, id); (y.thua.co || []).forEach(f => flags.add(f)); } c[3].forEach(f => flags.add(f)); (y.hq && y.hq.co || []).forEach(f => flags.add(f)); Object.values(y.st || {}).forEach(v => { heQua(v.hq, id); dong(v.sau, id); (v.co || []).forEach(f => flags.add(f)); }); if (Array.isArray(y.ban)) canN(y.ban[0], id); return { ten: c[0], req: c[1], kq: c[2], co: c[3], ban: y.ban, can: y.can, hq: y.hq || {}, sau: y.sau, thua: y.thua, st: y.st }; });
  if (x.bo) { (x.bo.co || []).forEach(f => flags.add(f)); if (x.bo.chon != null && !chon[x.bo.chon]) loi.push(`${id}: bo.chon sai`); }
  sk[id] = { ten: e.ten, noi: e.noi, gd: e.gd, can: e.can, the: e.the, ng: e.ng, ngay: x.ngay, kieu: x.kieu, buoi: x.buoi, mo: x.mo, chon, bo: x.bo, bo_neu: x.bo_neu, sau_viec: x.sau_viec, dk: x.dk, vang: x.vang, chinh: x.chinh };
}
for (const [id, z] of Object.entries(L.tai_hoa)) {
  canN(z.ai, id); dong(z.mo, id);
  z.chon.forEach(y => { dieuKien(y.can, id); heQua(y.hq, id); dong(y.sau, id); if (y.thua) { heQua(y.thua.hq, id); dong(y.thua.sau, id); } });
  if (z.chon.every(y => y.can)) loi.push(`${id}: không có lối thoát không điều kiện`);
  sk[id] = { ten: z.ten, noi: z.noi, kieu: 'den', haz: 1, can: [], the: '', khoang: z.khoang, buoi: z.buoi, mo: z.mo, diem: z.diem, don: z.don, ai: z.ai, chon: z.chon.map((y, i) => ({ ten: y.can && y.can.biet ? tenBiet(id, y) : tenZ(id, i), kq: '', co: [], ban: y.ban, can: y.can, hq: y.hq, sau: y.sau, thua: y.thua })) };
}
for (const [id, x] of Object.entries(L.xich_mich.nguoi)) { canN(id, 'xích mích'); x.dot.forEach(k => { if (!L.xich_mich.kieu[k]) loi.push(`${id}: kiểu đợt lạ ${k}`); }); if (x.dot[x.dot.length - 1] !== 'chan_duong') loi.push(`${id}: đợt cuối phải là hắn ra mặt`); }
const TAGS = new Set(doc('tinh_cach.json').tags.map(x => x.khoa).concat(Object.keys(L.npc.tag_moi)));
for (const p of D.nguoi.filter(p => p.noi !== 'trai')) { const x = L.npc.nguoi[p.id]; if (!x) loi.push(`${p.id}: thiếu tag NPC`); else x.tag.forEach(k => { if (!TAGS.has(k)) loi.push(`${p.id}: tag lạ ${k}`); }); }
for (const p of D.nguoi.filter(p => p.noi !== 'trai')) { const x = L.an[p.id]; if (!x || !x.loi) loi.push(`${p.id}: thiếu án`); else if (x.tang == null && L.cf.an_tang[x.loai] == null) loi.push(`${p.id}: loại án lạ ${x.loai}`); }
Object.keys(L.an).forEach(i => canN(i, 'án'));
canCo.push([L.trai.co, 'đánh trại'], [L.trai.lytruong.co, 'đánh trại'], [L.trai.nhi.tru, 'đánh trại']);
[L.trai.lytruong.ai, L.trai.nhi.ai, L.trai.quan_su.ai].forEach(i => canN(i, 'đánh trại'));
Object.keys(L.npc.sap).forEach(i => canN(i, 'sạp'));
for (const p of D.nguoi) if (p.dem && p.id !== 'boss' && !flags.has(p.dem[0])) loi.push(`${p.id}: cờ đêm công ${p.dem[0]} không chỗ nào đặt`);
for (const [g, v] of Object.entries(L.viec)) { noiN(g, 'việc'); for (const a of v) { if (!a.khong_gio && !HANH.has(a.hd)) loi.push(`${a.id}: việc tốn buổi phải gắn hành động (hd)`); if (a.can_nguoi) canN(a.can_nguoi, a.id); dieuKien(a.can, a.id); dieuKien(a.mien, a.id); if (a.hc) Object.keys(a.hc).forEach(i => canN(i, a.id)); if (a.gia && L.cf[a.gia] == null) loi.push(`${a.id}: thiếu giá ${a.gia}`); } }
for (const [vi, c] of Object.entries(L.dem_do.cho)) for (const h of c.nguoi.concat(c.phan || [])) { canN(h.id, 'đêm ' + vi); dieuKien(h.can, 'đêm ' + vi); }
for (const c of Object.values(L.dem_do.cho)) heQua(c.hq, 'đêm');
dieuKien({ co: L.dem_do.bao_truoc.co }, 'đêm'); dieuKien({ co: L.dem_do.biet_gio.co }, 'đêm'); dong(L.dem_do.mo, 'đêm'); dong(L.mo_dau, 'mở đầu');
for (const m of L.manh_nguoi) { canN(m.ai, 'manh mối'); flags.add(m.co); }
flags.add('bang_xe'); // cờ do code đặt khi xem dấu xe (demo/thon/tin.js)
dieuKien(L.ket_manh.can, 'kết luận'); flags.add(L.ket_manh.co);
for (const v of Object.values(L.viec).flat()) dieuKien(v.can, v.id);
Object.keys(L.cong.doi_ngay).forEach(f => canCo.push([f, 'ngày đánh']));
for (const [f, o] of canCo) if (!flags.has(f)) loi.push(`${o}: cần cờ ${f} mà lát cắt không chỗ nào đặt`);
const ten = Object.fromEntries(D.nguoi.map(p => { const n = W.npcs.find(n => n.id === p.id); return [p.id, { ten: p.ten, ho: p.ho, noi: p.noi, nac: p.nac, dem: p.dem, ta: (L.ta || {})[p.id] || n.desc, hinh: window.FIGURES[p.id] ? 1 : 0, sc: (window.FIGURES[p.id] || {}).sc || 1 }]; }));
const out = { cf: L.cf, an: L.an, nguoi: ten, noi: Object.fromEntries(D.dia_diem.map(d => [d[0], { ten: d[1], loai: d[2] }])), anh: L.anh, o: L.o_ban_do, lich: L.lich_nguoi, noi_chuyen: L.noi_chuyen, su_that: L.loi_su_that, mo_dau: L.mo_dau, sk, dem: L.dem_do, lung: L.lung, phuc: L.phuc, xm: L.xich_mich, npc: L.npc, hop: doc('tinh_cach.json').hop_khac.cap, ten_tag: Object.assign(Object.fromEntries(doc('tinh_cach.json').tags.map(x => [x.khoa, x.ten.toLowerCase()])), Object.fromEntries(Object.entries(L.npc.tag_moi).map(([k, v]) => [k, v.toLowerCase()]))), cong: L.cong, trai: L.trai, manh_nguoi: L.manh_nguoi, ket_manh: L.ket_manh, chuoi_nguoi: L.chuoi_nguoi, song: L.song, ti_thi: L.ti_thi, tin_cong: L.tin_cong, viec: L.viec, tin: L.tin };
if (!loi.length) { fs.mkdirSync(path.join(goc, 'demo/thon'), { recursive: true }); fs.writeFileSync(path.join(goc, 'demo/thon/data_thon.js'), '// SINH TỰ ĐỘNG từ the_gioi/du_lieu/thon_{thanh_ha,lat_cat}.json — node tools/he/x16_thon_lat_cat.js\nwindow.THON = ' + JSON.stringify(out) + ';\n'); }
console.log(`sự kiện lát cắt ${Object.keys(sk).length} · lựa chọn ${Object.values(sk).reduce((a, e) => a + e.chon.length, 0)} · việc ${Object.values(L.viec).reduce((a, v) => a + v.length, 0)} · người ${D.nguoi.length}`);
console.log(loi.length ? `LỖI ${loi.length}:\n` + loi.join('\n') : 'không lỗi; đã ghi demo/thon/data_thon.js');
process.exitCode = loi.length ? 1 : 0;
