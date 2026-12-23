// THANG: bảng tài nguyên dải × công dụng (the_gioi/155 §3.1, R1, bước 2.1). Sinh the_gioi/du_lieu/thang_tai_nguyen.json; chạy trước x01. Lỗi thì in LỖI và thoát mã 1.
// ô = [tên món, …]; nguon[tên] = loại điểm trên bản đồ có món đó (đan: của nguyên liệu gốc); vai[mã nguyên liệu] = công dụng; dc[mã] = 1 nếu chưa có công thức chế tác
const fs = require('fs'), path = require('path'), DL = path.join(__dirname, '..', '..', 'the_gioi', 'du_lieu');
const r = f => JSON.parse(fs.readFileSync(path.join(DL, f + '.json'), 'utf8'));
const NL = r('nguyen_lieu').nguyen_lieu, TN = r('tai_nguyen_phan_bo'), CT = r('cong_thuc').cong_thuc.concat(r('cong_thuc_them_yeu_thu').cong_thuc || []), VT = r('vat_tu_hanh'), IT = r('vat_pham_tien_trinh').vat_pham;
const BY = {}, TEN = {}, loi = []; NL.forEach(n => { BY[n.id] = n; TEN[n.ten] = n; });
const diem = {}; TN.diem.forEach(p => p.tai_nguyen.forEach(t => { const o = diem[t.id] || (diem[t.id] = {}); o[p.loai] = (o[p.loai] || 0) + 1; }));
const dung = {}; CT.forEach(c => [c.nguyen_lieu_chinh].concat(c.nguyen_lieu_phu || []).forEach(id => { (dung[id] = dung[id] || new Set()).add(c.nghe === 'dan' ? 'dan' : 'ren'); }));
const loaiCua = ids => [...new Set(ids.flatMap(id => Object.keys(diem[id] || {})))].sort();
const nguonTen = (ten, nl) => { if (nl) return loaiCua(nl); if (TEN[ten]) return loaiCua([TEN[ten].id]); const c = CT.find(x => x.ten === ten); return c ? loaiCua([c.nguyen_lieu_chinh].concat(c.nguyen_lieu_phu || [])) : []; };
const CD = ['sinh_hoat', 'tang_tu', 'binh_canh', 'dot_pha', 'can_cot', 'che_tac'], thang = {}, nguon = {}, vai = {};
const them = (d, cd, ten, nl) => { const o = thang[d][cd]; if (o.includes(ten)) return; o.push(ten); nguon[ten] = nguonTen(ten, nl); if (!nguon[ten].length) loi.push(`${ten} (dải ${d}, ${cd}) không có nguồn trên bản đồ`); if (TEN[ten]) { const v = vai[TEN[ten].id] || (vai[TEN[ten].id] = []); if (!v.includes(cd)) v.push(cd); } };
for (let d = 1; d <= 5; d++) { thang[d] = {}; CD.forEach(c => { thang[d][c] = []; }); }
// 1. sinh hoạt: phụ liệu, dược phổ thông dải 1 (dải trên dùng chung)
NL.filter(n => n.dai === 1 && n.do_hiem === 'pho_thong' && /^(duoc_lieu|phu_lieu)$/.test(n.nhom)).forEach(n => them(1, 'sinh_hoat', n.ten));
// 2. vật theo thanh: bậc hiếm luôn lấp đầy được thanh nên tính là vật phá bình cảnh, bậc dưới là vật tăng tu
for (const t in VT.vat) for (const [ten, bac] of VT.vat[t]) { if (!TEN[ten] && !IT.some(x => x.ten === ten)) loi.push(`vật «${ten}» không có trong dữ liệu`); them(VT.dai[t], bac === 'hiem' ? 'binh_canh' : 'tang_tu', ten); }
// 3. thiên tài địa bảo phá bình cảnh; đan đột phá; vật ngộ tính
NL.filter(n => n.nhom === 'tai_dia_bao').forEach(n => them(n.dai, 'binh_canh', n.ten));
VT.can_cot.forEach(x => them(x.dai, 'dot_pha', x.ten, x.nl)); VT.ngo.forEach(x => them(x.dai, 'can_cot', x.ten, x.nl));
VT.can_cot.concat(VT.ngo).forEach(x => x.nl.forEach(id => { if (!BY[id]) loi.push(`${x.ten}: mã lạ ${id}`); else (dung[id] = dung[id] || new Set()).add('dan'); }));
// 4. chế tác: nguyên liệu có trong công thức rèn
NL.filter(n => dung[n.id] && dung[n.id].has('ren')).forEach(n => them(n.dai, 'che_tac', n.ten));
// vai của phần còn lại: làm thuốc; quý thì phá bình cảnh (binh_canh.js nhận mọi món từ ít gặp trở lên); còn nữa thì bán chợ, ăn, ngâm (102, câu 41 nguyên liệu)
NL.forEach(n => { const v = vai[n.id] || (vai[n.id] = []); if (dung[n.id] && dung[n.id].has('dan')) v.push('lam_thuoc'); if (n.do_hiem !== 'pho_thong' && !v.includes('binh_canh')) v.push('binh_canh'); if (!v.length) v.push('sinh_hoat'); });
// 5. ngộ công pháp (177 §3.2): món qua bình cảnh công pháp, dải theo phẩm (hạ 1 … thần 5), theo hệ; 'khoang' cho võ kĩ dùng binh khí. Hệ không có món ở dải đó thì lấy món cùng kình, rồi vô hệ.
const KC = { tho: 'cuong', loi: 'cuong', thuy: 'nhu', moc: 'nhu', am: 'am', bang: 'am', phong: 'am', hoa: 'duong', quang: 'duong', vo: 'trung' } /* như x01 */, HE = Object.keys(r('ky_nang_khung').nguyen_to), ngo_cp = {};
for (let d = 1; d <= 5; d++) {
  const co = NL.filter(n => n.dai === d && loaiCua([n.id]).length), o = ngo_cp[d] = {};
  for (const h of HE) { const thu = [co.filter(n => n.nguyen_to === h), co.filter(n => KC[h] && KC[n.nguyen_to] === KC[h]), co.filter(n => n.nguyen_to === 'vo')], i = thu.findIndex(x => x.length); if (i < 0) loi.push(`ngộ công pháp: hệ ${h} dải ${d} không có món`); else o[h] = thu[i].map(n => n.id); }
  o.khoang = co.filter(n => n.nhom === 'khoang').map(n => n.id); if (!o.khoang.length) loi.push(`ngộ công pháp: binh khí dải ${d} không có món`);
  thang[d].ngo_cp = [...new Set(Object.values(o).flat())].map(id => BY[id].ten); thang[d].ngo_cp.forEach(t => { if (!nguon[t]) nguon[t] = nguonTen(t); });
}
const TRONG = { 1: ['binh_canh', 'can_cot'], 2: ['can_cot', 'sinh_hoat'], 3: ['sinh_hoat'], 4: ['sinh_hoat'], 5: ['sinh_hoat'] };   // ô để trống theo bảng §3.1 (sinh hoạt dải 2 trở lên dùng chung dải 1)
for (let d = 1; d <= 5; d++) for (const c of CD) if (!thang[d][c].length && !TRONG[d].includes(c)) loi.push(`ô trống: dải ${d} × ${c}`);
const ctChe = new Set(CT.flatMap(c => [c.nguyen_lieu_chinh].concat(c.nguyen_lieu_phu || []))), chua = NL.filter(n => !ctChe.has(n.id)).map(n => n.id);
const out = { ghi_chu: 'Sinh bởi tools/he/x29_thang_tai_nguyen.js (the_gioi/155 §3.1), đừng sửa tay.', thang, ngo_cp, nguon, vai, chua_cong_thuc: chua };
fs.writeFileSync(path.join(DL, 'thang_tai_nguyen.json'), JSON.stringify(out, null, 1) + '\n');
for (let d = 1; d <= 5; d++) console.log('dải ' + d, CD.concat('ngo_cp').map(c => c + ' ' + thang[d][c].length).join(' · '));
console.log('nguyên liệu', NL.length, 'chưa có công thức', chua.length, '| LỖI', loi.length); loi.forEach(x => console.log(' - ' + x)); if (loi.length) process.exit(1);
