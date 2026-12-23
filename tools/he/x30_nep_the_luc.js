// x30: nếp, mục tiêu, chủ tu cho mọi thế lực; cặp truyền đời, phụ thuộc (the_gioi/156 F1, 176 §15.2). Chạy ở gốc repo: node tools/he/x30_nep_the_luc.js
// Ghi du_lieu/the_luc_nep.json + the_gioi/187. ĐỪNG sửa hai file đó: sửa bảng LUAT / RIENG / CAP ở đây, chạy lại, rồi node tools/he/x01_xuat_data_he.js.
const fs = require('fs'), D = 'the_gioi/du_lieu/', r = f => JSON.parse(fs.readFileSync(D + f + '.json', 'utf8'));
const T = r('the_luc'), CT = r('chinh_ta_the_luc').the_luc, DD = r('dai_duc_khu'), NC = r('khu_cac_nuoc'), PB = r('phan_bo_the_luc'), QH = r('quan_he'), TCG = r('tinh_cach'), DK = r('dai_cuc_phe').phan_phe_dai_duc;
let KN = r('ky_nang_the_luc'); if (!Array.isArray(KN)) KN = Object.values(KN).find(Array.isArray);
const bam = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 15; h = Math.imul(h, 2246822507) >>> 0; h ^= h >>> 13; return (h >>> 0) / 4294967296; };

// ---------- mọi thế lực: 99 gốc + 139 nhỏ ----------
const X = {};
for (const t of T) { const n = PB.find(p => p.the_luc === t.id); X[t.id] = { id: t.id, ten: t.ten, lv: t.linh_vuc, tang: t.tang, nuoc: t.quoc_gia, cha: t.cha, phe: t.phe, nut: n ? n.nut_chinh : null, nho: false, qs: t.quan_so || 0 }; }
const nho = (L, q) => L.forEach(t => { X[t.id] = { id: t.id, ten: t.ten, lv: t.linh_vuc, tang: 'C4', nuoc: q, cha: null, nut: t.khu, nho: true, pt: t.phu_thuoc, qs: t.quan_so || 0 }; });
nho(DD.the_luc_dia_phuong, 'dai_duc'); for (const q in NC.quoc_gia) nho(NC.quoc_gia[q].the_luc_dia_phuong || [], q);
for (const k in CT) { if (!X[k]) throw new Error('thiếu thế lực ' + k); X[k].ct = CT[k].chinh_ta; }

// ---------- luật theo lĩnh vực: [nếp 2 tag, mục tiêu chính, mục tiêu phụ có thể có, hệ chủ tu khi chưa có công pháp riêng] ----------
const LUAT = {
  dao_mon: [['nhan_nai', 'chinh_truc'], 'giu_dao_thong', ['truyen_dao', 'bao_ho_dan'], ['kiem', 'phong', 'quang']],
  phat_mon: [['nhan_tu', 'nhan_nai'], 'truyen_dao', ['bao_ho_dan', 'giu_dao_thong'], ['quyen', 'gay', 'quang']],
  tu_hanh: [['nhan_nai', 'cau_dao'], 'giu_dao_thong', ['truyen_dao'], ['tho', 'quyen']],
  khat_cai_bang: [['trong_nghia', 'dung_cam'], 'bao_ho_dan', ['mo_rong'], ['gay', 'quyen']],
  tieu_cuc: [['trong_nghia', 'tinh_mat'], 'lam_giau', ['mo_rong'], ['dao', 'thuong']],
  dan_duoc: [['nhan_tu', 'can_cu'], 'doc_chiem', ['lam_giau', 'bao_ho_dan'], ['moc', 'hoa']],
  quan_phu: [['chinh_truc', 'mo_cuong'], 'bao_ho_dan', ['mo_rong', 'lam_giau'], ['thuong', 'dao', 'kiem', 'vo']],
  kiem_dao_phai: [['hieu_thang', 'trong_nghia'], 'giu_dao_thong', ['mo_rong', 'lam_giau'], ['kiem', 'dao', 'phong']],
  ren_binh_khi: [['can_cu', 'tham'], 'doc_chiem', ['lam_giau'], ['hoa', 'dao']],
  thuong_tai_chinh: [['tham', 'nhat_gan'], 'lam_giau', ['mo_rong'], ['kiem', 'phong']],
  hao_toc_khai_mo: [['tham', 'mo_cuong'], 'doc_chiem', ['lam_giau', 'mo_rong'], ['tho', 'dao']],
  lang_nhan: [['dung_cam', 'co_doc'], 'lam_giau', ['mo_rong'], ['dao', 'kiem']],
  ngu_thu: [['dung_cam', 'nhan_nai'], 'doc_chiem', ['lam_giau'], ['moc', 'thuong']],
  co_quan: [['nhan_nai', 'tinh_mat'], 'doc_chiem', ['giu_dao_thong'], ['tho', 'phong']],
  man_toc: [['dung_cam', 'mo_cuong'], 'mo_rong', ['giu_dao_thong'], ['dao', 'thuong', 'tho']],
  tinh_bao: [['co_hoi', 'da_nghi'], 'lam_giau', ['mo_rong'], ['phong', 'am']],
  linh_danh_thue: [['dung_cam', 'tham'], 'lam_giau', ['mo_rong'], ['thuong', 'dao', 'vo']],
  det_may_am_khi: [['can_cu', 'nhan_nai'], 'lam_giau', ['doc_chiem'], ['phong', 'moc']],
  van_tai_lac_da: [['nhan_nai', 'trong_nghia'], 'lam_giau', ['mo_rong'], ['dao', 'tho']],
  ngoc_trai_hai_san: [['can_cu', 'tham'], 'doc_chiem', ['lam_giau'], ['thuy', 'moc']],
  tho_phi: [['tan_bao', 'tham'], 'mo_rong', ['lam_giau'], ['dao', 'tho']],
  hai_tac_thuy_phi: [['tan_bao', 'dung_cam'], 'mo_rong', ['lam_giau'], ['thuy', 'dao']],
  doc_co_vu: [['am_hiem', 'nhan_nai'], 'giu_dao_thong', ['doc_chiem', 'truyen_dao'], ['am', 'moc']],
  ma_giao_sat_thu: [['tan_bao', 'tham'], 'lat_do', ['mo_rong', 'truyen_dao'], ['am', 'dao', 'phong']],
  sat_thu_mat_dao: [['am_hiem', 'tham'], 'lam_giau', ['mo_rong'], ['am', 'phong']]
};
const DANH_MUC = {
  giu_dao_thong: ['Giữ đạo thống', 'giữ môn phái đoàn kết, đủ đệ tử, không mất công pháp'], mo_rong: ['Mở rộng địa bàn', 'chi phối thêm nơi'], doc_chiem: ['Độc chiếm tài nguyên', 'giữ nhiều điểm tài nguyên của dải mình cần nhất'],
  lam_giau: ['Làm giàu', 'ngân khố dày so với chi'], bao_thu: ['Báo thù', 'kẻ thù suy yếu hoặc mất nơi'], vo_lam: ['Đứng đầu võ lâm', 'danh hiệu ở đại hội'], bao_ho_dan: ['Bảo hộ dân', 'an ninh và dân ở các nơi của mình'],
  lat_do: ['Lật đổ', 'chi phối nơi của bên bị nhắm'], truyen_dao: ['Truyền đạo', 'có cơ sở ở nhiều nơi'], dai_kiep: ['Chuẩn bị đại kiếp', 'kho, người, đồng minh; chỉ chế độ cốt truyện'], giu_lang: ['Giữ làng', 'an ninh và dân ở nơi mình ở']
};
const SO_HE = { C0: 4, C1: 3, C2: 2, C3: 2, C4: 1 }, DAI = { C4: 2, C3: 3 }, DAI_MAC = 4;   // số hệ chủ tu theo tầng (176 §15.2); dải tài nguyên muốn độc chiếm (trần kho theo tầng, tl_quyet.js)
const CT_NEP = { '1': 'chinh_truc', '0.5': 'nhan_tu', '-0.5': 'tham', '-1': 'tan_bao' };       // nếp thứ ba theo chính tà
const TRIEU = Object.fromEntries(T.filter(t => t.tang === 'C0').map(t => [t.quoc_gia, t.id])); TRIEU.dai_duc = 'C0-02';

// ---------- sửa tay: [nếp, [mục tiêu chính, đích], [mục tiêu phụ, đích], lý do] (bỏ trống = theo luật) ----------
const RIENG = {
  'C0-01': [['chinh_truc', 'da_nghi', 'tan_bao'], ['bao_ho_dan'], ['bao_thu', 'C3-10'], 'chấp pháp cả nước, truy nã Thanh Long Trại; làm theo lệnh, tay nặng'],
  'C0-02': [['mo_cuong', 'chinh_truc', 'da_nghi'], ['bao_ho_dan'], ['lam_giau'], 'giữ ngôi, giữ dân, thu thuế nuôi quân'],
  'C0-03': [['tham', 'nhan_nai'], ['lam_giau'], ['bao_ho_dan'], 'thành bang sống bằng buôn bán'],
  'C0-04': [['dung_cam', 'mo_cuong', 'hieu_thang'], ['mo_rong'], ['bao_thu', 'C0-02'], 'chiến sự Khuyết Môn với Đại Dực liên miên'],
  'C1-01': [['chinh_truc', 'trong_nghia', 'nhan_nai'], ['bao_thu', 'C1-07'], ['giu_dao_thong'], 'dẫn đầu chính đạo, trừ ma giáo'],
  'C1-02': [['nhan_nai', 'tinh_mat', 'khinh_nguoi'], ['doc_chiem', 4], ['giu_dao_thong'], 'cơ quan cần khoáng quý'],
  'C1-03': [['am_hiem', 'tham', 'nhan_nai'], ['lam_giau'], ['mo_rong'], 'sát thủ nhận tiền làm việc, không cần thiên hạ'],
  'C1-04': [['co_hoi', 'da_nghi', 'nhan_nai'], ['lam_giau'], ['mo_rong'], 'bán tin, cần tai mắt ở mọi nơi'],
  'C1-05': [['tham', 'nhat_gan', 'tinh_mat'], ['lam_giau'], ['mo_rong'], 'thương minh lớn nhất'],
  'C1-07': [['ta_ac', 'tan_bao', 'mo_cuong'], ['lat_do', 'C0-05'], ['truyen_dao'], 'tổng đàn ở Sa Đà, muốn thay chủ'],
  'C1-08': [['nhan_tu', 'tham', 'nhan_nai'], ['doc_chiem', 4], ['lam_giau'], 'liên minh đan dược cần linh dược'],
  'C1-12': [['dung_cam', 'tham', 'trong_nghia'], ['lam_giau'], ['bao_thu', 'C1-07'], 'đánh thuê; đổ máu với Hắc Thiên Ma Giáo'],
  'C2-01': [['nhan_nai', 'chinh_truc'], ['giu_dao_thong'], ['vo_lam'], 'đạo gia nội gia, coi trọng công pháp'],
  'C2-02': [['hieu_thang', 'chinh_truc', 'dung_cam'], ['vo_lam'], ['giu_dao_thong'], 'kiếm cương mãnh, ganh với Huyền Cực Tông cùng núi'],
  'C2-03': [['trong_nghia', 'dung_cam', 'nhan_tu'], ['bao_ho_dan'], ['bao_thu', 'C3-02'], 'trừ gian; tử thù Huyết Đao Môn'],
  'C2-04': [['nhan_tu', 'nhan_nai', 'chinh_truc'], ['truyen_dao'], ['bao_ho_dan'], 'tổng viện Phật môn'],
  'C3-01': [['tham', 'da_nghi', 'thuong_gia_dinh'], ['doc_chiem', 3], ['lam_giau'], 'ngự dược cho hoàng cung, giành thị phần đan'],
  'C3-02': [['tan_bao', 'dung_cam', 'tham'], ['bao_thu', 'C2-03'], ['mo_rong'], 'thù truyền kiếp Khất Hành Bang và Long Môn Tiêu Cục'],
  'C3-03': [['can_cu', 'tham', 'trong_nghia'], ['doc_chiem', 3], ['lam_giau'], 'giữ mỏ, giữ bí quyết đúc bảo đao'],
  'C3-04': [['tham', 'nhat_gan', 'tinh_mat'], ['lam_giau'], ['mo_rong'], 'ngân phiếu lưu thông nhiều nước'],
  'C3-05': [['trong_nghia', 'dung_cam', 'tinh_mat'], ['lam_giau'], ['bao_thu', 'C3-02'], 'giữ tuyến tiêu, bị Huyết Đao Môn săn'],
  'C3-06': [['hieu_thang', 'tham', 'mo_cuong'], ['mo_rong'], ['lam_giau'], 'nhắm phái láng giềng, nhận tiền bảo kê'],
  'C3-07': [['hu_vinh', 'hieu_thang', 'trong_nghia'], ['lam_giau'], ['giu_dao_thong'], 'bảo vệ thương gia giàu, trọng thể diện'],
  'C3-10': [['tan_bao', 'dung_cam', 'tham'], ['mo_rong'], ['lam_giau'], 'chặn hẻm núi thu mãi lộ'],
  'C3-11': [['nhan_nai', 'chinh_truc', 'tinh_mat'], ['giu_dao_thong'], ['bao_ho_dan'], 'Mặc môn, giữ thành cho người yếu'],
  'C3-12': [['nhan_nai', 'da_nghi', 'hieu_thang'], ['giu_dao_thong'], ['mo_rong'], 'giữ bí thuật ám khí'],
  'C4-02': [['trong_nghia', 'hieu_thang', 'nhan_nai'], ['giu_lang'], ['bao_thu', 'C4-05'], 'võ quán giữ trấn, bị Hắc Hổ Phái và Xích Phong ép'],
  'C4-03': [['tham', 'dung_cam'], ['mo_rong'], ['lam_giau'], 'độc quyền bốc dỡ bến sông']
};

// ---------- cặp truyền đời có người Đại Dực: [a, b, loại, cộng thêm vào điểm gốc nếu cặp chưa có ngoại lệ đã chốt, lý do, cần xem?] ----------
// loại: kinh_dich · dong_minh · no_cu · canh_tranh. Nguồn: bảng thế lực gốc (tools/anh/xlsx_dump), the_gioi/42, 47
const CAP = [
  ['C2-03', 'C3-02', 'kinh_dich', 0, 'Huyết Đao Môn chém giết bang chúng ăn mày; Khất Hành Bang thề trừ'],
  ['C3-02', 'C3-05', 'kinh_dich', 0, 'Huyết Đao Môn cướp tiêu nhiều đời'],
  ['C0-01', 'C3-10', 'kinh_dich', -1, 'Ngân Hình Môn truy nã cả trại trên toàn cõi'],
  ['C3-05', 'C3-10', 'kinh_dich', -2, 'xe tiêu qua ải bị trại đòi mãi lộ'],
  ['C3-05', 'C4-04', 'kinh_dich', -2, 'sơn tặc hẻm núi trấn lột đoàn buôn'],
  ['C3-07', 'C3-10', 'kinh_dich', -.5, 'Kim Đao Môn bảo vệ thương gia, trại chặn đường cướp hàng'],
  ['C3-06', 'C4-02', 'kinh_dich', 0, 'giành địa bàn, giành người học võ'],
  ['C3-06', 'C3-07', 'canh_tranh', -.5, 'Hắc Hổ Phái nhắm thôn tính, cùng sống bằng tiền phú thương'],
  ['C4-02', 'C4-05', 'kinh_dich', 0, 'thảo khấu quấy trấn, võ quán ra mặt'],
  ['C4-01', 'C4-05', 'kinh_dich', 0, 'thuốc của dược hiệu bị cướp dọc đường'],
  ['C3-03', 'C4-02', 'dong_minh', 0, 'Thẩm Gia rèn binh khí cho võ quán, võ quán giữ lò'],
  ['C3-03', 'C3-04', 'kinh_dich', 0, 'nợ vốn lâu năm giữa lò đúc và tiền trang', 'bản gốc nói Khang Lạc ganh với Thẩm Thị Giang Nam'],
  ['C3-01', 'C4-01', 'dong_minh', 0, 'cùng Vạn Thảo Đan Minh, chia nhau nguồn thuốc'],
  ['C1-01', 'C1-03', 'kinh_dich', 0, 'chính đạo phá sào huyệt, sát thủ thề trả'],
  ['C1-01', 'C1-07', 'kinh_dich', 0, 'chính đạo và ma giáo đời nào cũng đánh'],
  ['C1-01', 'C1-08', 'dong_minh', 0, 'đan minh cấp thuốc cho chính đạo'],
  ['C1-02', 'C3-11', 'kinh_dich', 0, 'hai dòng cơ quan tranh danh ở Thạch Hành'],
  ['C1-02', 'C3-03', 'dong_minh', 0, 'lò đúc cấp thép làm khôi lỗi'],
  ['C1-03', 'C1-04', 'kinh_dich', 0, 'người bán tin làm lộ sát thủ'],
  ['C1-03', 'C1-07', 'kinh_dich', 0, 'giành mối giết thuê trong hắc đạo'],
  ['C1-03', 'C1-11', 'kinh_dich', 0, 'sát thủ ra tay trên đường tiêu'],
  ['C3-03', 'C3-27', 'kinh_dich', 0, 'giành đơn binh khí quý'],
  ['C3-03', 'C4-10', 'kinh_dich', 0, 'giành đơn vũ khí với lò Thiết Lân'],
  ['C3-03', 'C1-12', 'dong_minh', 1, 'rèn binh khí cho binh đoàn đánh thuê'],
  ['C3-04', 'C3-15', 'kinh_dich', 0, 'hai nhà tiền trang giành khách nhiều nước'],
  ['C3-11', 'C3-34', 'kinh_dich', 0, 'Mặc môn kỵ độc và cổ thuật'],
  ['C3-12', 'C3-34', 'kinh_dich', 0, 'đệ tử hai bên từng hạ độc nhau'],
  ['C1-03', 'C1-05', 'dong_minh', 0, 'thương minh thuê sát thủ săn kẻ quỵt nợ'],
  ['C1-03', 'C1-10', 'dong_minh', 0, 'cùng bán trân bảo cướp được ngoài chợ đen'],
  ['C3-03', 'C3-37', 'dong_minh', 0, 'ngân hào vận bạc và đơn hàng cho lò đúc', 'bản gốc nói về Thẩm Thị Giang Nam'],
  ['C3-03', 'C4-09', 'dong_minh', 0, 'dệt phường đặt khung sắt, bán lại vải bọc giáp', 'có thể là Thẩm Thị Giang Nam'],
  ['C4-04', 'C4-21', 'dong_minh', 0, 'chia địa bàn vùng đệm với nhau'],
  ['C3-04', 'C0-02', 'dong_minh', 1, 'giữ tiền cho triều đình'],
  ['C3-11', 'C0-02', 'dong_minh', 1, 'cấp khí tài giữ quan ải'],
  ['C3-01', 'C0-02', 'dong_minh', .5, 'cấp ngự dược cho hoàng cung'],
  ['C2-03', 'C3-05', 'dong_minh', .5, 'ăn mày báo tin đường sá cho đoàn tiêu'],
  ['C3-01', 'C1-03', 'no_cu', .5, 'từng thuê sát thủ, còn nợ một món'],
  ['C4-03', 'C0-02', 'no_cu', .5, 'nộp tô thuyền bè để được giữ bến'],
  ['C0-01', 'C2-03', 'no_cu', -.5, 'mật thám trà trộn theo dõi bang chúng'],
  ['C0-01', 'C1-01', 'no_cu', -.5, 'mật thám trà trộn theo dõi chính đạo']
];
const PHU_THUOC = { 'DP-DR-005': 'C2-02', 'DP-DR-014': 'C2-02' };   // dữ liệu sinh thử ghi chủ ở Vạn Thủy (C2-05): chuyển về kiếm phái lớn cùng nước

// ---------- sinh ----------
const khac = new Set(TCG.loai_tru.flatMap(([a, b]) => [a + '|' + b, b + '|' + a])), TAG = new Set(TCG.tags.map(t => t.khoa));
const HE_CO = new Set(['kiem', 'dao', 'thuong', 'quyen', 'gay', 'vo', 'quang', 'am', 'loi', 'hoa', 'phong', 'tho', 'moc', 'thuy']);
const themTag = (L, t) => { if (t && !L.includes(t) && L.length < 3 && !L.some(x => khac.has(x + '|' + t))) L.push(t); };
const chuTu = x => {
  const so = SO_HE[x.tang], L = []; const cong = h => { if (h && HE_CO.has(h) && !L.includes(h) && L.length < so) L.push(h); };
  const ten = x.ten.toLowerCase(); if (/kiếm/.test(ten)) cong('kiem'); if (/đao/.test(ten)) cong('dao'); if (/quyền/.test(ten)) cong('quyen');
  const ds = KN.filter(k => k.the_luc === x.id && k.tu_chat_can), dem = {}; ds.forEach(k => { dem[k.tu_chat_can.khoa] = (dem[k.tu_chat_can.khoa] || 0) + 1; });
  Object.keys(dem).sort((a, b) => dem[b] - dem[a] || ds.findIndex(k => k.tu_chat_can.khoa === a) - ds.findIndex(k => k.tu_chat_can.khoa === b)).forEach(cong);
  if (L.length < (x.tang === 'C3' ? 1 : so)) LUAT[x.lv][3].forEach(cong);   // C3: 1–2 hệ, không ép đủ hai
  return L;
};
const ke = {}; QH.ngoai_le_chot.forEach(q => { if (q.diem <= -2) { (ke[q.a] = ke[q.a] || []).push(q.b); (ke[q.b] = ke[q.b] || []).push(q.a); } });
const TL = {};
for (const x of Object.values(X)) {
  const L = LUAT[x.lv]; if (!L) throw new Error('thiếu lĩnh vực ' + x.lv); const R = RIENG[x.id] || [], nep = []; L[0].forEach(t => themTag(nep, t)); themTag(nep, CT_NEP[x.ct]);
  let mt;
  if (x.nho) { mt = L[1] === 'mo_rong' ? 'mo_rong' : ['lam_giau', 'doc_chiem'].includes(L[1]) && bam('mt|' + x.id) < .6 ? 'lam_giau' : 'giu_lang'; mt = [[mt]]; }
  else {
    const voLam = ['C1', 'C2'].includes(x.tang) && ['kiem_dao_phai', 'dao_mon'].includes(x.lv), chinh = voLam && bam('vl|' + x.id) < .5 ? 'vo_lam' : L[1];
    const phu = ke[x.id] && bam('pt|' + x.id) < .6 ? 'bao_thu' : L[2].filter(m => m !== chinh)[Math.floor(bam('mp|' + x.id) * L[2].filter(m => m !== chinh).length)]; mt = [[chinh], [phu]];
  }
  if (R[1]) mt = [R[1], R[2]].filter(Boolean);
  mt = mt.map(([id, dich]) => { const o = { id }; if (id === 'doc_chiem') o.dai = dich || DAI[x.tang] || DAI_MAC; if (id === 'bao_thu') o.dich = dich || ke[x.id][Math.floor(bam('kt|' + x.id) * ke[x.id].length)]; if (id === 'lat_do') o.dich = dich || TRIEU[x.nuoc] || 'C0-02'; return o; });
  const o = TL[x.id] = { nep: R[0] || nep, mt, chu_tu: chuTu(x) }; if (R[3]) o.ly_do = R[3];
  const dk = DK[x.id]; if (dk && dk.phe && dk.phe !== 'trung_lap') o.mt_cot_truyen = { id: 'dai_kiep', phe: dk.phe };
}
// cặp truyền đời: viết tay → ngoại lệ còn lại có người Đại Dực phải có lý do → luật cho thế lực nhỏ
const cap = [], da = new Set(), kh = (a, b) => [a, b].sort().join('|'), nl = new Map(QH.ngoai_le_chot.map(q => [kh(q.a, q.b), q.diem]));
const themCap = (a, b, loai, cong, ly_do, xem, nguon) => { const k = kh(a, b); if (!X[a] || !X[b] || a === b || da.has(k)) throw new Error('cặp sai hoặc trùng ' + a + ' ' + b); da.add(k); const o = { a, b, loai, ly_do, nguon }; if (nl.has(k)) o.da_chot = nl.get(k); else o.cong = cong; if (xem) o.can_xem = xem; cap.push(o); };
CAP.forEach(c => themCap(c[0], c[1], c[2], c[3], c[4], c[5], 'viet_tay'));
const thieu = QH.ngoai_le_chot.filter(q => Math.abs(q.diem) >= 2 && !da.has(kh(q.a, q.b)) && (X[q.a].nuoc === 'dai_duc' || X[q.b].nuoc === 'dai_duc')); if (thieu.length) throw new Error('ngoại lệ chưa có lý do: ' + thieu.map(q => q.ten_a + ' ~ ' + q.ten_b + ' ' + q.diem).join('; '));
for (const x of Object.values(X)) if (x.cha && x.nuoc === 'dai_duc' && !da.has(kh(x.id, x.cha))) themCap(x.cha, x.id, 'dong_minh', 0, `${x.ten} dưới trướng ${X[x.cha].ten}`, 0, 'cha');
const vt = Object.fromEntries(DD.khu.map(k => [k.id, k])), xa = (a, b) => { const p = vt[a.nut], q = vt[b.nut]; return p && q ? Math.hypot(p.x - q.x, p.y - q.y) : Infinity; };
const GAN = 14, ddn = Object.values(X).filter(x => x.nuoc === 'dai_duc' && x.tang !== 'C0' && x.tang !== 'C1');   // GAN: xa nhau quá ngần này thì không coi là cùng vùng (toạ độ bản đồ)
const ganNhat = (x, f) => ddn.filter(y => y !== x && !da.has(kh(x.id, y.id)) && f(y)).map(y => [xa(x, y), y]).filter(z => z[0] <= GAN).sort((a, b) => a[0] - b[0] || (a[1].id < b[1].id ? -1 : 1))[0];
const CUOP = ['tho_phi', 'hai_tac_thuy_phi'], VIEC = { tho_phi: 'chỗ thu tiền đường', kiem_dao_phai: 'người học võ', hao_toc_khai_mo: 'đất và mỏ', ren_binh_khi: 'đơn hàng rèn', ngu_thu: 'bãi săn', dan_duoc: 'người bệnh và thuốc', lang_nhan: 'việc thuê' };
for (const x of ddn.filter(x => x.nho)) {
  if (!cap.some(c => c.nguon === 'luat' && c.loai === 'canh_tranh' && (c.a === x.id || c.b === x.id))) { const g = ganNhat(x, y => y.lv === x.lv && (y.nho || y.tang === 'C4')); if (g) themCap(x.id, g[1].id, 'canh_tranh', -.5, `gần nhau, giành ${VIEC[x.lv] || 'mối làm ăn'}`, 0, 'luat'); }
  if (CUOP.includes(x.lv)) { const g = ganNhat(x, y => (y.ct || 0) >= 0 && !CUOP.includes(y.lv) && ['hao_toc_khai_mo', 'kiem_dao_phai', 'tieu_cuc', 'dan_duoc'].includes(y.lv)); if (g) themCap(x.id, g[1].id, 'kinh_dich', -1, `${x.ten} cướp bóc quanh vùng, ${g[1].ten} nhiều lần bị đụng tới`, 0, 'luat'); }
}
// phụ thuộc: chủ ở trên, một dòng lý do
const pt = Object.values(X).filter(x => x.pt).map(x => { const chu = PHU_THUOC[x.id] || x.pt; if (!X[chu]) throw new Error('chủ lạ ' + chu); return { id: x.id, chu, cong: .1, ly_do: `${x.ten} nhỏ yếu, dựa ${X[chu].ten} để được che chở` }; });

// ---------- kiểm ----------
for (const k in TL) { const o = TL[k]; if (o.nep.length < 2 || o.nep.length > 3 || o.nep.some(t => !TAG.has(t)) || o.nep.some(a => o.nep.some(b => khac.has(a + '|' + b)))) throw new Error('nếp sai ' + k + ' ' + o.nep); if (o.mt.length !== (X[k].nho ? 1 : 2) || o.mt.some(m => !DANH_MUC[m.id] || (m.dich && !X[m.dich]) || m.dich === k) || o.mt[1] && o.mt[0].id === o.mt[1].id) throw new Error('mục tiêu sai ' + k + JSON.stringify(o.mt)); if (!o.chu_tu.length || o.chu_tu.length > SO_HE[X[k].tang]) throw new Error('chủ tu sai ' + k); }
if (Object.keys(TL).length !== 238) throw new Error('phải đủ 238 thế lực');
const ra = { ghi_chu: 'Sinh bằng node tools/he/x30_nep_the_luc.js (the_gioi/156 F1); đừng sửa tay. nep: tag tính cách cố định. mt: [chính, phụ], dich = thế lực bị nhắm, dai = dải tài nguyên. chu_tu: binh khí hoặc nguyên tố. truyen_doi.cong: cộng vào điểm gốc quan hệ; da_chot: cặp đã có điểm chốt 2026-11-19, không cộng. phu_thuoc.cong: phần thu nộp chủ mỗi tháng (dùng ở 3.6). Số TẠM.',
  danh_muc: Object.fromEntries(Object.entries(DANH_MUC).map(([k, [ten, do_bang]]) => [k, { ten, do_bang }])), the_luc: TL, truyen_doi: cap, phu_thuoc: pt };
fs.writeFileSync(D + 'the_luc_nep.json', JSON.stringify(ra, null, 1));

// ---------- bảng cho người dùng xem ----------
const tenTag = Object.fromEntries(TCG.tags.map(t => [t.khoa, t.ten])), tenHe = { kiem: 'kiếm', dao: 'đao', thuong: 'thương', quyen: 'quyền', gay: 'gậy', vo: 'vô hệ', quang: 'quang', am: 'âm', loi: 'lôi', hoa: 'hoả', phong: 'phong', tho: 'thổ', moc: 'mộc', thuy: 'thuỷ' };
const mtChu = m => m ? DANH_MUC[m.id][0] + (m.dich ? ` (${X[m.dich].ten})` : m.dai ? ` dải ${m.dai}` : '') : '', dong = k => `| ${X[k].ten} (${k}) | ${TL[k].nep.map(t => tenTag[t]).join(', ')} | ${mtChu(TL[k].mt[0])} | ${mtChu(TL[k].mt[1])} | ${TL[k].chu_tu.map(h => tenHe[h]).join(', ')} | ${TL[k].ly_do || ''} |`;
const goc = Object.keys(TL).filter(k => !X[k].nho), a = goc.filter(k => X[k].nuoc === 'dai_duc' || /^C[01]/.test(X[k].tang)), LOAI = { kinh_dich: 'Kình địch', dong_minh: 'Đồng minh', no_cu: 'Nợ cũ', canh_tranh: 'Cạnh tranh' };
fs.writeFileSync('the_gioi/187-nep-muc-tieu-the-luc-bang.md', [
  '# 187 — Bảng nếp, mục tiêu, chủ tu, cặp truyền đời của thế lực (bước 3.5, `156` F1)', '', '> Sinh bằng `node tools/he/x30_nep_the_luc.js`: **đừng sửa file này**, sửa bảng `RIENG` / `CAP` trong script rồi chạy lại. Mọi thứ **tạm**, chờ người dùng xem. Có cột «Lý do» là dòng sửa tay, còn lại theo luật.', '',
  '## 1. Thế lực Đại Dực và các thế lực lớn', '| Thế lực | Nếp | Mục tiêu chính | Mục tiêu phụ | Chủ tu | Lý do |', '|---|---|---|---|---|---|', ...a.map(dong), '',
  '## 2. Thế lực gốc còn lại ở sáu nước (chỉ theo luật)', '| Thế lực | Nếp | Mục tiêu chính | Mục tiêu phụ | Chủ tu | Lý do |', '|---|---|---|---|---|---|', ...goc.filter(k => !a.includes(k)).map(dong), '',
  '## 3. Cặp truyền đời có thế lực Đại Dực', 'Cột điểm: «đã chốt» là điểm chốt 2026-11-19, giữ nguyên; số khác là phần cộng thêm vào điểm theo luật.', '', '| Hai bên | Loại | Điểm | Lý do |', '|---|---|---|---|',
  ...cap.filter(c => c.nguon !== 'luat').map(c => `| ${X[c.a].ten} – ${X[c.b].ten} | ${LOAI[c.loai]} | ${c.da_chot != null ? 'đã chốt ' + c.da_chot : c.cong > 0 ? '+' + c.cong : c.cong} | ${c.ly_do}${c.can_xem ? ` **(cần xem: ${c.can_xem})**` : ''} |`), '',
  `Thêm ${cap.filter(c => c.nguon === 'luat').length} cặp giữa các thế lực nhỏ Đại Dực sinh bằng luật (cùng nghề gần nhau thì cạnh tranh −0,5; băng cướp với nhà gần nhất −1), xem trong \`du_lieu/the_luc_nep.json\`.`, '',
  '## 4. Phụ thuộc (nộp cống từ bước 3.6)', '| Thế lực nhỏ | Dựa vào |', '|---|---|', ...pt.map(p => `| ${X[p.id].ten} | ${X[p.chu].ten} |`), ''].join('\n'));
const dem = f => JSON.stringify(Object.values(TL).reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {}));
console.log('mục tiêu chính', dem(x => x.mt[0].id), '\nphụ', dem(x => (x.mt[1] || {}).id), '\ncặp', cap.length, JSON.stringify(cap.reduce((o, c) => { const k = c.nguon + ':' + c.loai; o[k] = (o[k] || 0) + 1; return o; }, {})), '\nphụ thuộc', pt.length);
