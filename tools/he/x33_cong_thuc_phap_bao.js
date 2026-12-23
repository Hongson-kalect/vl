// x33_cong_thuc_phap_bao.js: sinh 52 công thức món pháp bảo bị động (13 loại × dải 2–5) từ the_gioi/du_lieu/phap_bao.json (the_gioi/184 §3.3, §3.8, đợt P1).
// Chạy: node tools/he/x33_cong_thuc_phap_bao.js → the_gioi/du_lieu/cong_thuc_phap_bao.json (đừng sửa tay); x01 gộp vào DATA_HE.cong_thuc. Không sửa cong_thuc.json (đã duyệt).
// Kế hoạch nguyên liệu: chính là khoáng đúng dải (dải 3 tinh thạch, dải 5 tinh phách theo nguyên tố của món; dải 2, 4 chia đều ba khoáng thường);
// phụ 1 là dược liệu / thiên tài địa bảo, phụ 2 là bộ phận thú; ưu tiên món chưa công thức đã duyệt nào dùng, rồi hợp nguyên tố, rồi đang ít dùng. Không có số ngẫu nhiên.
'use strict';
const fs = require('fs'), path = require('path'), DL = path.join(__dirname, '..', '..', 'the_gioi', 'du_lieu');
const r = t => JSON.parse(fs.readFileSync(path.join(DL, t + '.json'), 'utf8'));
const NL = r('nguyen_lieu').nguyen_lieu, CU = r('cong_thuc').cong_thuc, PB = r('phap_bao');
const coNguon = new Set(r('tai_nguyen_phan_bo').diem.flatMap(p => p.tai_nguyen.map(t => t.id)));
const daDung = new Set(CU.flatMap(c => [c.nguyen_lieu_chinh].concat(c.nguyen_lieu_phu || [])));
const DAI = { 2: ['Sơ', 5, 1, 25, 4], 3: ['Trung', 8, 2, 45, 8], 4: ['Cao', 12, 2, 65, 16], 5: ['Chân', 16, 3, 85, 24] };   // tên, nấc dùng, lò, tư chất rèn, giờ: như 24 pháp bảo đã có
const luot = {};   // số lần 52 công thức mới đã dùng mỗi nguyên liệu
const chon = (ds, el, tru) => {
  const diem = n => [daDung.has(n.id) ? 1 : 0, n.nguyen_to === el ? 0 : 1, luot[n.id] || 0, n.id];
  const L = ds.filter(n => coNguon.has(n.id) && !tru.includes(n.id)).sort((a, b) => { const x = diem(a), y = diem(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; });
  // chia đều: không món nào gánh quá nửa số loại, nên món đã dùng 3 lần thì nhường món kế
  const n = L.find(n => (luot[n.id] || 0) < 3) || L[0];
  if (!n) throw new Error('không còn nguyên liệu hợp lệ'); luot[n.id] = (luot[n.id] || 0) + 1; return n.id;
};
const BD = PB.loai.filter(x => x.kieu === 'bi_dong'), out = [];
let so = 101;
BD.forEach(x => [2, 3, 4, 5].forEach(d => {
  const [ten, nac, lo, tc, gio] = DAI[d], dai = NL.filter(n => n.dai === d);
  const khoang = dai.filter(n => n.nhom === 'khoang'), tinh = khoang.filter(n => /Tinh (Thạch|Phách)$/.test(n.ten) && n.nguyen_to === x.nguyen_to);
  const chinh = (d === 3 || d === 5) && tinh.length ? (luot[tinh[0].id] = (luot[tinh[0].id] || 0) + 1, tinh[0].id) : chon(khoang.filter(n => n.nguyen_to === 'vo'), 'vo', []);
  const p1 = chon(dai.filter(n => n.nhom === 'duoc_lieu' || n.nhom === 'tai_dia_bao'), x.nguyen_to, [chinh]), p2 = chon(dai.filter(n => n.nhom === 'yeu_thu'), x.nguyen_to, [chinh, p1]);
  out.push({ id: 'CT-R' + so++, ten: `${x.ten} (${ten})`, nghe: 'ren', loai: 'phap_bao', dai: d, nac_tu: nac, nguyen_lieu_chinh: chinh, nguyen_lieu_phu: [p1, p2], co_so_cap: lo, tu_chat_nghe_toi_thieu: tc, thoi_gian_gio: gio,
    tac_dung_base: x.mo_ta, cong_them_vang: 'thêm công dụng phụ (một nửa)', cong_them_do: 'thêm công dụng phụ (đủ)', pb: x.ma, an_toi_p2: true, vao_o_ngoai_vat: false });
}));
const ids = new Set(CU.map(c => c.id)), tens = new Set(CU.map(c => c.ten).concat(NL.map(n => n.ten)));
out.forEach(c => { if (ids.has(c.id) || tens.has(c.ten)) throw new Error('trùng ' + c.id + ' ' + c.ten); ids.add(c.id); tens.add(c.ten); });
fs.writeFileSync(path.join(DL, 'cong_thuc_phap_bao.json'), JSON.stringify({ ghi_chu: 'Sinh bởi tools/he/x33_cong_thuc_phap_bao.js (the_gioi/184, đợt P1), đừng sửa tay. Số TẠM.', cong_thuc: out }, null, 1) + '\n');
const moi = [...new Set(out.flatMap(c => [c.nguyen_lieu_chinh, ...c.nguyen_lieu_phu]))];
console.log(`${out.length} công thức · ${moi.length} nguyên liệu (${moi.filter(i => !daDung.has(i)).length} món công thức đã duyệt chưa dùng) · dùng nhiều nhất ${Math.max(...Object.values(luot))} lần`);
