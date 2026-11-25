// x03_bo_sung_ky_nang_dai.js: bổ sung kĩ năng phổ biến cho dải Ngoại Luyện / Nội Tức / Thông Mạch vào ky_nang_pho_bien.json
// Chạy: node tools/he/x03_bo_sung_ky_nang_dai.js   (chạy lại được: bỏ qua id đã có)
// Nội suy theo nấc từ mục _1 (nấc 1, hạ) và _2 (nấc 5, trung): ha(n) tuyến tính, ha(5)=trung(5)/1.2; trung = 1.2*ha; thượng = 1.2*trung.
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, '..', '..', 'the_gioi', 'du_lieu', 'ky_nang_pho_bien.json');
const doc = JSON.parse(fs.readFileSync(F, 'utf8'));
const arr = doc.kinh_nang;
const byId = Object.fromEntries(arr.map(k => [k.id, k]));
const r2 = x => Math.round(x * 100) / 100;
const clone = o => JSON.parse(JSON.stringify(o));

// giai đoạn: [hậu tố id, phẩm, nấc, nhãn dải]
const ST = {
  NL_ha: ['ha', 2], NL_trung: ['trung', 3], NT_ha: ['ha', 5], TM_ha: ['ha', 8], TM_trung: ['trung', 9], TM_thuong: ['thuong', null],
};
const PH = { ha: 1, trung: 1.2, thuong: 1.44 };
const DAI = n => n <= 1 ? 'Phàm Phu' : n <= 4 ? 'Ngoại Luyện' : n <= 7 ? 'Nội Tức' : n <= 11 ? 'Thông Mạch' : 'khác';

// ---- tên ----
// cong phap: [NL_ha, NL_trung, NT_ha, TM_ha, TM_trung, TM_thuong|null] (+ nấc thượng)
const CP = {
  hoa:   ['Viêm Hỏa Chưởng', 'Xích Viêm Ấn', 'Hỏa Xà Chưởng', 'Phần Tâm Chưởng', 'Liệu Nguyên Ấn', 'Chu Tước Phần Thiên Ấn', 10],
  thuy:  ['Thanh Ba Chưởng', 'Hàn Đàm Ấn', 'Lưu Vân Chưởng', 'Huyền Thủy Chưởng', 'Đào Lãng Ấn', 'Thương Hải Triều Sinh Ấn', 10],
  loi:   ['Phích Lịch Chỉ', 'Tiên Lôi Ấn', 'Lôi Hỏa Chỉ', 'Tử Điện Chỉ', 'Chấn Thiên Lôi Ấn', 'Cửu Tiêu Thần Lôi Ấn', 11],
  am:    ['U Ảnh Chỉ', 'Mặc Ám Ấn', 'Dạ Sát Chỉ', 'Hắc Phong Chỉ', 'Minh Hồn Ấn', null],
  quang: ['Kim Quang Chỉ', 'Hạo Nhật Ấn', 'Xá Lợi Chỉ', 'Phật Quang Chỉ', 'Chiếu Thế Ấn', null],
  phong: ['Tật Phong Chưởng', 'Cuồng Phong Ấn', 'Phong Ba Chưởng', 'Liệt Phong Chưởng', 'Hồi Toàn Ấn', null],
  bang:  ['Hàn Băng Chưởng', 'Ngưng Sương Ấn', 'Huyền Băng Chỉ', 'Cực Hàn Chưởng', 'Tuyết Phong Ấn', null],
  tho:   ['Thạch Cốt Chưởng', 'Sơn Hà Ấn', 'Khai Sơn Chưởng', 'Trấn Nhạc Chưởng', 'Kim Cương Ấn', 'Đại Địa Trấn Nhạc Ấn', 11],
  moc:   ['Tật Lê Chỉ', 'Thanh Đằng Ấn', 'Ất Mộc Chỉ', 'Trúc Hải Chưởng', 'Vạn Mộc Ấn', null],
  vo:    ['Phá Nguyên Chưởng', 'Toái Khí Ấn', 'Hư Không Chỉ', 'Phá Không Chỉ', 'Hư Vô Ấn', null],
};
const VK = {
  quyen:  ['Hồng Quyền', 'Kim Cương Quyền', 'La Hán Quyền', 'Phục Hổ Quyền', 'Bát Cực Quyền', null],
  gay:    ['Tề Mi Côn', 'Phục Ma Côn', 'Hổ Vĩ Côn', 'Long Tượng Côn', 'Đại Khai Sơn Côn', null],
  kiem:   ['Thanh Phong Kiếm', 'Linh Xà Kiếm', 'Lạc Nhạn Kiếm', 'Phi Hồng Kiếm', 'Cửu Cung Kiếm', 'Thiên Cơ Kiếm Quyết', 10],
  dao:    ['Liễu Diệp Đao', 'Hổ Hình Đao', 'Phá Quân Đao', 'Cuồng Phong Đao', 'Hoành Đao Lập Mã', 'Trảm Nhạc Đao', 11],
  thuong: ['Tam Tiêm Thương', 'Hắc Long Thương', 'Ngân Xà Thương', 'Lôi Phong Thương', 'Bá Vương Thương', 'Nhất Điểm Hàn Tinh Thương', 10],
};
// tâm pháp: [NL_ha, TM_ha, TM_thuong|null, nấc thượng]; trung = ha + ' · Tinh Thông'
const TP = {
  vo_the_chat:     ['Cường Thân Quyết', 'Bồi Nguyên Quyết', null],
  vo_phong_ngu:    ['Kim Chung Tráo', 'Bách Luyện Kim Thân', 'Bất Hoại Thể Quyết', 10],
  vo_hoi_tam:      ['Tĩnh Tâm Quyết', 'Minh Cảnh Quyết', null],
  vo_phuc_hoi:     ['Nạp Khí Quyết', 'Quy Nguyên Quyết', null],
  vo_tang_toc:     ['Yến Tử Bộ', 'Lăng Ba Vi Bộ', null],
  thuy_phuc_hoi:   ['Dẫn Thủy Tâm Quyết', 'Trường Giang Tâm Quyết', 'Bách Xuyên Quy Hải Quyết', 10],
  tho_phong_ngu:   ['Bàn Thạch Tâm Pháp', 'Huyền Vũ Tâm Pháp', 'Bất Động Sơn Tâm Pháp', 11],
};

// ---- nội suy ----
function sinh(base1, base2, stage, ten, thuongNac) {
  const [pham, nacFix] = ST[stage] ? ST[stage] : [null, null];
  const nac = stage === 'TM_thuong' ? thuongNac : nacFix;
  const phamCap = pham;
  const f = PH[phamCap];
  const ha = (v1, v5, n) => v1 + (n - 1) / 4 * (v5 / 1.2 - v1);   // giá trị hạ ở nấc n
  const v = (v1, v5, n) => ha(v1, v5, n) * f;
  const o = clone(base1);
  o.ten = ten; o.pham_cap = phamCap; o.nac_bat_dau = nac;
  o.nac_toi_da = nac + (phamCap === 'ha' ? 5 : phamCap === 'trung' ? 6 : 7);
  o.so_tang = phamCap === 'ha' ? 4 : 5;
  o.tu_chat_can.muc = (phamCap === 'ha' || (phamCap === 'trung' && nac < 5)) ? 'thap' : 'vua';
  // chỉ số bị động
  const gen = !base2;
  for (const k of Object.keys(base1.chi_so_bi_dong)) {
    const v1 = base1.chi_so_bi_dong[k], v5 = gen ? v1 * 1.8 : base2.chi_so_bi_dong[k];
    o.chi_so_bi_dong[k] = r2(v(v1, v5, nac));
  }
  const e1 = base1.hieu_ung_chu_dong[0], e5 = base2 ? base2.hieu_ung_chu_dong[0] : null, e = o.hieu_ung_chu_dong[0];
  if (e1.he_so_sat_thuong != null) e.he_so_sat_thuong = r2(v(e1.he_so_sat_thuong, e5.he_so_sat_thuong, nac));
  // tiêu hao: một đường cho mọi phẩm (trung(5) = mẫu _2)
  for (const k of Object.keys(e1.tieu_hao)) {
    const a = e1.tieu_hao[k], b = e5 ? e5.tieu_hao[k] : Math.round(a * 1.75);
    e.tieu_hao[k] = Math.round(a + (nac - 1) / 4 * (b - a));
  }
  if (e.thoi_gian_nhip != null) e.thoi_gian_nhip = phamCap === 'ha' ? e1.thoi_gian_nhip : phamCap === 'trung' ? 8 : 9;
  if (!e.ten || o.loai !== 'tam_phap') e.ten = ten;
  o.ghi_chu = `bổ sung dải ${DAI(nac)} (duyet_2026-11-25), nội suy theo nấc từ ${base1.id}${base2 ? ' / ' + base2.id : ''}; khung mẫu, hệ số tham khảo`;
  return o;
}

const moi = [];
function them(o, id) {
  if (byId[id]) return;
  const ordered = { id, ...o };
  delete ordered.id; // giữ id đứng đầu
  const out = { id, ...ordered };
  arr.push(out); byId[id] = out; moi.push(out);
}
const SUF = ['NL_ha', 'NL_trung', 'NT_ha', 'TM_ha', 'TM_trung', 'TM_thuong'];

for (const [he, t] of Object.entries(CP)) {
  const b1 = byId[`cp_${he}_1`], b2 = byId[`cp_${he}_2`];
  SUF.forEach((s, i) => {
    if (!t[i]) return;
    them(sinh(b1, b2, s, t[i], t[6]), `cp_${he}_${i + 3}`);
  });
}
for (const [bk, t] of Object.entries(VK)) {
  const b1 = byId[`vk_${bk}_1`], b2 = byId[`vk_${bk}_2`];
  SUF.forEach((s, i) => {
    if (!t[i]) return;
    them(sinh(b1, b2, s, t[i], t[6]), `vk_${bk}_${i + 3}`);
  });
}
// tâm pháp: NL_ha=3, NL_trung=4, TM_ha=5, TM_trung=6, TM_thuong=7
for (const [role, t] of Object.entries(TP)) {
  const b1 = byId[Object.keys(byId).find(i => i.startsWith('tp_' + role + '_1'))] || byId[`tp_${role}_1`];
  const b2 = byId[`tp_${role}_2`] || null;
  const seq = [['NL_ha', t[0]], ['NL_trung', t[0] + ' · Tinh Thông'], ['TM_ha', t[1]], ['TM_trung', t[1] + ' · Tinh Thông'], ['TM_thuong', t[2]]];
  seq.forEach(([s, ten], i) => {
    if (!ten) return;
    them(sinh(b1, b2, s, ten, t[3]), `tp_${role}_${i + 3}`);
  });
}

fs.writeFileSync(F, JSON.stringify(doc, null, 1) + '\n', 'utf8');
const cnt = {};
for (const k of moi) { const key = `${DAI(k.nac_bat_dau)}|${k.pham_cap}|${k.loai}`; cnt[key] = (cnt[key] || 0) + 1; }
console.log('thêm', moi.length); console.log(cnt);
