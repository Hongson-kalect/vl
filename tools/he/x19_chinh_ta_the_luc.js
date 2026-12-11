// Chính–tà cho thế lực (người dùng duyệt 2026-12-11) (the_gioi/118 §16). Chạy ở gốc repo: node tools/he/x19_chinh_ta_the_luc.js
// Ghi du_lieu/chinh_ta_the_luc.json + the_gioi/119. Sửa điểm ở MAC / RIENG rồi chạy lại. Chưa nạp vào game.
const fs = require('fs'); global.window = global;
eval(fs.readFileSync('demo/data.js', 'utf8').replace(/^\s*(const|let|var)\s+DATA\s*=/m, 'global.DATA='));
const TL = DATA.thu_the_luc;

// điểm mặc định theo lĩnh vực: [điểm, tên lĩnh vực, lý do]
const MAC = {
  dao_mon: [1, 'Đạo môn', 'đạo thống chính đạo'], phat_mon: [.5, 'Phật môn', 'tu hành, cứu độ'], tu_hanh: [.5, 'Tu hành', 'khổ tu'],
  khat_cai_bang: [.5, 'Cái bang', 'bang hội hiệp nghĩa'], tieu_cuc: [.5, 'Tiêu cục', 'hộ tống, trọng chữ tín'], dan_duoc: [.5, 'Y dược', 'chữa người'],
  quan_phu: [0, 'Quan phủ', 'thể chế, không thuộc chính hay tà'], kiem_dao_phai: [0, 'Kiếm đao phái, võ quán', 'võ phái thường'],
  ren_binh_khi: [0, 'Lò rèn', 'nghề'], thuong_tai_chinh: [0, 'Thương, tiền trang', 'vì lợi, không ác'], hao_toc_khai_mo: [0, 'Hào tộc', 'giữ gia nghiệp'],
  lang_nhan: [0, 'Lãng hội', 'ô hợp'], ngu_thu: [0, 'Săn thú, ngự thú', 'nghề'], co_quan: [0, 'Cơ quan', 'kĩ thuật'], man_toc: [0, 'Bộ tộc du mục', 'tập tục riêng'],
  tinh_bao: [0, 'Tình báo', 'bán tin cho mọi phía'], linh_danh_thue: [0, 'Lính đánh thuê', 'theo tiền'], det_may_am_khi: [0, 'Dệt, ám khí', 'nghề'],
  van_tai_lac_da: [0, 'Vận tải', 'nghề'], ngoc_trai_hai_san: [0, 'Ngọc trai, hải sản', 'nghề'],
  tho_phi: [-.5, 'Thổ phỉ', 'cướp bóc'], hai_tac_thuy_phi: [-.5, 'Hải tặc, thuỷ phỉ', 'cướp đường thuỷ'], doc_co_vu: [-.5, 'Độc, cổ, vu', 'độc thuật'],
  ma_giao_sat_thu: [-1, 'Ma giáo, sát thủ', 'ma đạo, giết thuê'], sat_thu_mat_dao: [-1, 'Sát thủ', 'giết thuê']
};
// riêng từng thế lực: [điểm, lý do, cần xem?]
const RIENG = {
  'C2-01': [1, 'thuộc Càn Khôn Đạo Minh'], 'C2-02': [1, 'thuộc Càn Khôn Đạo Minh'], 'C2-04': [1, 'thuộc Càn Khôn Đạo Minh'],
  'C2-05': [1, 'thuộc Càn Khôn Đạo Minh'], 'C3-09': [1, 'thuộc Càn Khôn Đạo Minh'], 'C3-38': [-1, 'phân đà Hắc Thiên Ma Giáo'],
  'C0-01': [-.5, 'thanh trừng giang hồ — hay chỉ là công cụ triều đình (0)?', 1],
  'C3-06': [-.5, 'đang nhắm thôn tính phái láng giềng', 1],
  'C3-24': [-.5, 'chỉ đoán theo tên "Huyết Kiếm"', 1],
  'C3-12': [0, '"Ám Vũ": ám khí, chưa thấy mô tả thiện ác', 1],
  'C3-02': [-1, 'đang xếp ma giáo / sát thủ; chỉ nghiêng tà (−0,5)?', 1],
  'C1-03': [-1, 'đang xếp ma giáo / sát thủ, chưa thấy mô tả', 1],
  'C3-22': [-1, 'chỉ đoán theo tên "Hỏa Ma"', 1],
  'C1-09': [0, 'liên minh giữ độc đạo, nền văn hoá bản địa', 1],
  'C3-34': [-.5, 'giáo phái độc đạo — hay tà hẳn (−1)?', 1],
  'C2-14': [-.5, 'cướp biển; có sự kiện huyết tế gắn tên', 1],
  'C3-13': [0, 'xếp hải tặc nhưng chỉ là đảo tạo từ bản đồ', 1],
  'C2-15': [0, 'tình báo, tên "U Minh" dễ hiểu là tà', 1],
  'C2-09': [0, 'ẩn thế, chưa rõ', 1],
  'C3-11': [.5, 'Mặc môn (kiêm ái, thủ thành)', 1],
  'C2-07': [.5, 'phật môn Tuyết Sơn; muốn trung lập (0)?', 1]
};
const NHAN = { '1': 'Chính', '0.5': 'Nghiêng chính', '0': 'Trung lập', '-0.5': 'Nghiêng tà', '-1': 'Tà' };

const ra = {};
for (const [id, t] of Object.entries(TL)) {
  const m = MAC[t.linh_vuc]; if (!m) throw new Error('thiếu lĩnh vực ' + t.linh_vuc);
  const r = RIENG[id];
  ra[id] = { ten: t.ten, linh_vuc: t.linh_vuc, chinh_ta: r ? r[0] : m[0], ly_do: r ? r[1] : m[2] };
  if (r && r[2]) ra[id].can_xem = true;
}
Object.keys(RIENG).forEach(id => { if (!TL[id]) throw new Error('id lạ ' + id); });
fs.writeFileSync('the_gioi/du_lieu/chinh_ta_the_luc.json', JSON.stringify({ trang_thai: 'đã duyệt 2026-12-11', thang: NHAN, the_luc: ra }, null, 1));

const ds = Object.entries(ra), dem = {}; ds.forEach(([, v]) => dem[v.chinh_ta] = (dem[v.chinh_ta] || 0) + 1);
const so = v => String(v).replace('.', ',').replace('-', '−');
const md = ['# Chính–tà của thế lực — ĐÃ DUYỆT 2026-12-11', '',
  '> Dùng cho the_gioi/118 §16. Sinh bằng `node tools/he/x19_chinh_ta_the_luc.js` (sửa trong script, đừng sửa file này); dữ liệu `du_lieu/chinh_ta_the_luc.json`. Chưa nạp vào game.', '',
  'Thang: +1 chính · +0,5 nghiêng chính · 0 trung lập · −0,5 nghiêng tà · −1 tà.', '',
  'Phân bố ' + ds.length + ' thế lực: ' + ['1', '0.5', '0', '-0.5', '-1'].map(k => NHAN[k].toLowerCase() + ' ' + (dem[k] || 0)).join(' · ') + '.', '',
  '## 1. Chỗ từng còn ngờ (duyệt giữ theo nháp)', '', '| Mã | Thế lực | Nháp | Ghi chú |', '|---|---|---|---|',
  ...ds.filter(([, v]) => v.can_xem).map(([id, v]) => `| ${id} | ${v.ten} | ${so(v.chinh_ta)} | ${v.ly_do} |`), '',
  '## 2. Mặc định theo lĩnh vực', '', '| Lĩnh vực | Số thế lực | Điểm | Lý do |', '|---|---|---|---|',
  ...Object.entries(MAC).sort((a, b) => b[1][0] - a[1][0]).map(([k, m]) => `| ${m[1]} | ${ds.filter(([, v]) => v.linh_vuc === k).length} | ${so(m[0])} | ${m[2]} |`), '',
  '## 3. Thế lực lớn và vừa (C0–C3) theo mức', ''];
for (const k of ['1', '0.5', '0', '-0.5', '-1']) md.push(`**${NHAN[k]} (${so(k)}):** ` + ds.filter(([id, v]) => /^C[0-3]-/.test(id) && String(v.chinh_ta) === k).map(([, v]) => v.ten + (v.can_xem ? ' (?)' : '')).join(' · '), '');
md.push('Thế lực nhỏ (C4, DP-*) theo đúng mặc định lĩnh vực ở §2.', '');
fs.writeFileSync('the_gioi/119-chinh-ta-the-luc-nhap.md', md.join('\n'));
console.log(ds.length, JSON.stringify(dem), 'cần xem', ds.filter(([, v]) => v.can_xem).length);
