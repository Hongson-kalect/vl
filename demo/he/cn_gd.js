/* CN — nhóm tình cảm / gia đạo (rà hành động 139 G.12, bước 2a). Thay chọn «CHON trọng số tay» của gd_xau.js + yeu_doi.js bằng cân nhắc lợi − hại qua CN.
   Mỗi quyết định (di tình, cãi / làm lành / chia tay / từ mặt, tỏ tình / đáp, ở bên, hẹn cùng luyện / ngộ / đi, giận lỡ hẹn, chia công, cha mẹ áp đặt, giới thiệu) khai báo MỘT yếu tố lợi mang tính cách (nhay) + hại chung `yen_on` (phá yên ổn đang có).
   Người gọi chỉ đưa ĐẠI LƯỢNG (quý, hợp, dịp, mức bất hoà…) vào boi như trước; CNG.chon(p, khoa, boi) là chỗ thay chonGd / ch / muon: boi.gd_binh_yen = độ quý yên ổn (hại), boi.gd_X = độ muốn làm X (lợi). Trả id hành động tốt nhất, hoặc 'gd_binh_yen' nếu không có gì hơn yên ổn. Nạp sau cn_danh_muc.js. Số tạm. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.CN) return;
  const CN = window.CN, G = () => CN.G(), Y = CN.dangKyYT, H = CN.dangKyHD, K = () => G() * 3;
  const lg = c => K() * (c.x || 0);
  // tính cách tác động rộng như CHON cũ (cộng nhiều tag, nhân phần âm): hệ số = 1 + KT·tag tăng − KG·tag giảm, giữ trong [0,1 ; 4]
  const KT = 1.5, KG = 0.9, Y0 = Y, Yg = (id, d) => { const n = d.nhay; if (n) { d.quy = [{ tag: n.tang || [], k: KT }, { tag: n.giam || [], k: -KG }]; delete d.nhay; d.gioiHan = [0.1, 4]; } return Y0(id, d); };
  // ---- yếu tố lợi (mỗi cái kèm tính cách làm tăng / giảm; số lớn = đại lượng người gọi truyền vào c.x) ----
  Yg('yen_on', { tinh: c => K() * (c.yen == null ? 1.2 : c.yen), nhay: { tang: ['thuong_gia_dinh', 'nhan_nai', 'trung_thanh', 'can_cu', 'chung_tinh'], giam: ['nong_nay'] }, ghi: 'quý yên ổn đang có (nhà, đôi, hoà khí); kẻ nóng nảy ít tiếc' });
  Yg('gan_bo', { tinh: lg, nhay: { tang: ['chung_tinh', 'hao_phong', 'nhan_tu', 'thuong_gia_dinh'], giam: ['co_doc', 'nhat_gan', 'ai_ky'] }, ghi: 'muốn ở gần / làm việc cùng người mình quý' });
  Yg('hung_luyen', { tinh: lg, nhay: { tang: ['tham_vo', 'cau_dao', 'hieu_thang', 'hao_phong'], giam: ['co_doc', 'ai_ky', 'khinh_nguoi'] }, ghi: 'hứng cùng luyện võ / công' });
  Yg('hung_ngo', { tinh: lg, nhay: { tang: ['cau_dao', 'tham_vo', 'to_mo', 'nhan_tu'], giam: ['ai_ky', 'co_doc', 'giu_mon'] }, ghi: 'hứng cùng tham ngộ' });
  Yg('hung_di', { tinh: lg, nhay: { tang: ['to_mo', 'dung_cam', 'hao_phong', 'phong_tung'], giam: ['nhat_gan', 'co_doc'] }, ghi: 'hứng rủ nhau đi tìm cơ duyên / mạo hiểm' });
  Yg('moi_la', { tinh: lg, nhay: { tang: ['phong_tung', 'co_hoi', 'ai_ky', 'tham'], giam: ['chung_tinh', 'trung_thanh', 'trong_nghia', 'chinh_truc'] }, ghi: 'người khác lạ, dịp xa cách / nguội lạnh với đạo lữ' });
  Yg('tinh_ngo', { tinh: lg, nhay: { tang: ['dung_cam', 'chung_tinh', 'phong_tung', 'hao_phong'], giam: ['nhat_gan', 'co_doc', 'da_nghi'] }, ghi: 'muốn tỏ tình / nhận lời khi đủ quý và hợp' });
  Yg('thuan_tu', { tinh: lg, nhay: { tang: ['co_doc', 'nhat_gan', 'da_nghi'], giam: ['chung_tinh', 'hao_phong'] }, ghi: 'muốn từ chối, giữ mình' });
  Yg('bat_hoa', { tinh: lg, nhay: { tang: ['nong_nay', 'hieu_thang', 'hay_ghet', 'ai_ky'], giam: ['nhan_nai', 'nhan_tu'] }, ghi: 'bất hoà muốn cãi: quý thấp, hợp thấp, ghen' });
  Yg('hoa_khi', { tinh: lg, nhay: { tang: ['nhan_nai', 'nhan_tu', 'hao_phong', 'thuong_gia_dinh'], giam: ['hieu_thang', 'hay_ghet', 'ai_ky'] }, ghi: 'muốn làm lành, hàn gắn' });
  Yg('chan_nan', { tinh: lg, nhay: { tang: ['co_doc', 'hay_ghet', 'khinh_nguoi', 'nong_nay'], giam: ['thuong_gia_dinh', 'trung_thanh', 'nhan_nai', 'nhan_tu'] }, ghi: 'chán, muốn dứt (chia tay / từ mặt) sau khi đã cãi' });
  Yg('ap_y', { tinh: lg, nhay: { tang: ['khinh_nguoi', 'hu_vinh', 'giu_mon', 'da_nghi', 'thuong_gia_dinh'], giam: ['nhan_tu'] }, ghi: 'cha mẹ ép con theo ý mình' });
  Yg('hieu_than', { tinh: lg, nhay: { tang: ['thuong_gia_dinh', 'trung_thanh', 'nhan_nai', 'nhat_gan'], giam: ['phong_tung', 'dung_cam', 'nong_nay'] }, ghi: 'con nghe lời cha mẹ' });
  Yg('cung_cai', { tinh: lg, nhay: { tang: ['nong_nay', 'dung_cam', 'hieu_thang', 'phong_tung', 'ai_ky'], giam: ['nhan_nai', 'thuong_gia_dinh'] }, ghi: 'con cãi lại cha mẹ' });
  Yg('lam_mai', { tinh: lg, nhay: { tang: ['hao_phong', 'nhan_tu', 'thuong_gia_dinh', 'trong_nghia'], giam: ['co_doc', 'ai_ky', 'da_nghi'] }, ghi: 'muốn se duyên, giới thiệu người quen với nhau' });
  Yg('gian', { tinh: lg, nhay: { tang: ['nong_nay', 'hu_vinh', 'hay_ghet', 'tinh_mat'], giam: ['nhan_nai', 'trong_nghia', 'chung_tinh'] }, ghi: 'giận khi bị cho leo cây' });
  Yg('nghia_chia', { tinh: lg, nhay: { tang: ['nhan_tu', 'trong_nghia', 'hao_phong', 'thuong_de_tu'], giam: ['tham', 'ai_ky', 'co_doc', 'khinh_nguoi'] }, ghi: 'sẵn lòng chia phần công tu cho người yếu hơn' });
  // ---- cùng cụm (giúp đỡ trong nhà, phản ứng khi bị phụ, gây hại trong nghề / nhà) ----
  const T = (id, tang, giam, ghi) => Yg(id, { tinh: lg, nhay: { tang, giam }, ghi });
  T('ghen_cai', ['ai_ky', 'hay_ghet', 'chung_tinh', 'nong_nay'], ['nhan_nai', 'hao_phong'], 'bị phụ: cãi vã, ghen');
  T('ghen_danh', ['nong_nay', 'hieu_thang', 'dung_cam'], ['nhat_gan', 'nhan_nai', 'nhan_tu'], 'bị phụ: ra tay đánh');
  T('chap_nhan_y', ['nhan_nai', 'hao_phong', 'phong_tung', 'nhan_tu'], ['ai_ky', 'hay_ghet'], 'bị phụ: bỏ qua, chấp nhận');
  T('dut_tinh_y', ['co_doc', 'hay_ghet', 'chinh_truc', 'trung_thanh', 'chung_tinh'], ['nhan_nai'], 'bị phụ: dứt tình');
  T('giu_cua', ['tham', 'co_doc', 'ai_ky', 'phong_tung'], ['thuong_gia_dinh', 'trung_thanh'], 'giữ bạc riêng, không góp vào quỹ nhà');
  T('gop_quy', ['thuong_gia_dinh', 'trung_thanh', 'trong_nghia', 'hao_phong', 'nhan_tu'], ['tham', 'co_doc', 'ai_ky'], 'góp phần dư vào quỹ nhà');
  T('de_xuat_y', ['hao_phong', 'tham', 'hieu_thang', 'thuong_gia_dinh'], ['nhat_gan', 'nhan_nai', 'co_doc'], 'đề xuất việc nhà (nâng nhà, xây, thuê người)');
  T('tu_choi_y', ['tham', 'khinh_nguoi', 'da_nghi', 'hay_ghet'], ['thuong_gia_dinh', 'hao_phong'], 'gia chủ từ chối đề xuất của người nhà');
  T('dong_y_y', ['hao_phong', 'thuong_gia_dinh', 'nhan_tu'], ['tham', 'hay_ghet'], 'gia chủ đồng ý đề xuất của người nhà');
  T('chi_diem_y', ['nhan_tu', 'thuong_de_tu', 'thuong_gia_dinh', 'trong_nghia', 'hao_phong'], ['ai_ky', 'tham', 'co_doc', 'khinh_nguoi'], 'muốn chỉ điểm cho người khác');
  T('pha_nha_y', ['tan_bao', 'ta_ac', 'nong_nay', 'hay_ghet'], ['nhan_tu', 'chinh_truc', 'nhan_nai'], 'phá nhà người có hiềm');
  T('cho_do_y', ['nhan_tu', 'trong_nghia', 'hao_phong', 'thuong_gia_dinh'], ['tham', 'ai_ky', 'co_doc'], 'cho đồ người thiếu');
  T('an_ui_y', ['trong_nghia', 'nhan_nai', 'thuong_gia_dinh', 'hao_phong'], ['tham', 'tinh_mat'], 'an ủi người hầu bị thương, vẫn trả công');
  T('cho_nghi_y', ['tham', 'nhan_nai', 'co_doc'], [], 'cho người hầu nghỉ không công');
  T('quat_hau_y', ['nong_nay', 'khinh_nguoi', 'tinh_mat', 'hay_ghet'], ['nhan_nai', 'trong_nghia'], 'quát mắng / đuổi người hầu bị thương');
  T('che_y', ['hay_ghet', 'hieu_thang', 'tham', 'ai_ky'], ['nhan_tu', 'chinh_truc', 'nhan_nai'], 'nói xấu hàng của đối thủ cùng nghề');
  T('ham_y', ['am_hiem', 'tham', 'hay_ghet', 'ta_ac'], ['nhan_tu', 'chinh_truc', 'nhan_nai'], 'hãm hại đối thủ cùng nghề');
  // ---- hành động ----
  const LA = { gd_di_tinh: ['moi_la'], gd_cai: ['bat_hoa'], gd_lam_lanh: ['hoa_khi'], gd_chia_tay: ['chan_nan'], gd_tu_mat: ['chan_nan'], gd_ap_dat: ['ap_y'], gd_nghe_loi: ['hieu_than'], gd_cai_loi: ['cung_cai'],
    gd_gioi_thieu: ['lam_mai'], gd_to_tinh: ['tinh_ngo'], gd_dap_nhan: ['tinh_ngo'], gd_dap_tu: ['thuan_tu'], gd_gian_hen: ['gian'], gd_chia_cong: ['nghia_chia'], gd_o_ben: ['gan_bo'],
    gd_ghen_cai: ['ghen_cai'], gd_ghen_danh: ['ghen_danh'], gd_chap_nhan: ['chap_nhan_y'], gd_dut_tinh: ['dut_tinh_y'], gd_giu: ['giu_cua'], gd_gop: ['gop_quy'], gd_de_xuat: ['de_xuat_y'], gd_tu_choi: ['tu_choi_y'], gd_dong_y: ['dong_y_y'],
    gd_chi_diem: ['chi_diem_y'], gd_pha_nha: ['pha_nha_y'], gd_cho_do: ['cho_do_y'], gd_an_ui_hau: ['an_ui_y'], gd_cho_hau_nghi: ['cho_nghi_y'], gd_quat_hau: ['quat_hau_y'], gd_ct_che: ['che_y'], gd_ct_ham: ['ham_y'],
    gd_ra_mat: [['lam_mai', 0.5], ['gan_bo', 0.5]], gd_cung_luyen: [['gan_bo', 0.5], ['hung_luyen', 0.5]], gd_song_tu: [['gan_bo', 0.5], ['hung_luyen', 0.5]], gd_cung_ngo: [['gan_bo', 0.5], ['hung_ngo', 0.5]], gd_ru_di: [['gan_bo', 0.5], ['hung_di', 0.5]] };
  const KHONG_YEN = { gd_nghe_loi: 1, gd_cai_loi: 1, gd_dap_tu: 1 };   // chọn một trong hai, không có «yên ổn» để so
  for (const id in LA) H(id, { nhu: 'gia_dao', loi: LA[id], hai: KHONG_YEN[id] ? [] : ['yen_on'], nhieu: c => K() * 0.25 });
  // ---- chính nghĩa: người trọng nghĩa / dũng cảm lên tiếng, ngăn cản dù không quen nạn nhân (thay luật hoThan 0,7 của nho.js) ----
  Y0('chinh_nghia', { tinh: c => (c.cn ? K() * 0.8 : 0), quy: [{ fn: a => -1 + 1.8 * CN.tg(a, 'chinh_truc', 'hao_hiep', 'dung_cam') }], gioiHan: [0, 3], ghi: 'chính nghĩa: thấy người bị hại thì muốn ra tay / hô hoán dù không quen' });
  CN.hd.bv_ra_tay.loi.push(['chinh_nghia', 0.5]); CN.hd.bv_len_tieng.loi.push(['chinh_nghia', 0.9]);
  // ---- tranh chức: thủ đoạn thắng ghế (tranh_chuc.js thuDoan): lợi = khả năng thành × giá ghế (kẻ ham quyền quý hơn); hại = hạ mình / tốn bạc / lương tâm ----
  Yg('chuc_thang', { tinh: c => K() * 2 * (c.p || 0), nhay: { tang: ['hieu_thang', 'tham', 'mo_cuong'], giam: ['nhat_gan', 'co_doc'] }, ghi: 'thắng được ghế (ham quyền, hiếu thắng)' });
  Yg('ha_minh', { tinh: c => K() * (c.hm || 0), nhay: { tang: ['hu_vinh', 'tu_trong', 'khinh_nguoi'], giam: ['nhan_nai', 'tham'] }, ghi: 'hạ mình đi xin xỏ' });
  Y0('ton_bac', { tinh: c => K() * 0.5 * (c.gia || 0), quy: [{ tag: ['tham'], k: 0.8 }], ghi: 'tốn bạc mua chuộc (so với lương người ra tay)' });
  H('tc_xin', { nhu: 'tranh_chuc', loi: ['chuc_thang'], hai: ['ha_minh'], nhieu: c => K() * 0.1 });
  H('tc_mua', { nhu: 'tranh_chuc', loi: ['chuc_thang'], hai: ['ton_bac', ['luong_tam_gay', 1]], nhieu: c => K() * 0.1 });
  H('tc_de', { nhu: 'tranh_chuc', loi: ['chuc_thang'], hai: [['luong_tam_gay', 1]], nhieu: c => K() * 0.1 });
  H('tc_ham', { nhu: 'tranh_chuc', loi: [['chuc_thang', 1]], hai: [['luong_tam_gay', 1]], nhieu: c => K() * 0.1 });
  // ---- NPC giàu thuê hộ vệ (ho_ve.js): an toàn ↔ tiền công (kẻ sợ chết / lo giữ của thuê, kẻ gan dạ hiếu thắng thì không) ----
  Yg('an_toan', { tinh: c => 0.9 * (c.gia || 0), nhay: { tang: ['so_hai', 'da_nghi', 'tham'], giam: ['dung_cam', 'hieu_thang'] }, ghi: 'được hộ vệ che chở: bớt nguy bị ám hại / cướp (quy theo tiền công)' });
  Y0('phi_hv', { tinh: c => c.gia || 0, quy: [{ tag: ['tham'], k: 0.5 }], ghi: 'tiền công hộ vệ mỗi tháng' });
  H('thue_hv', { nhu: 'an_toan', loi: ['an_toan'], hai: ['phi_hv'], nhieu: c => (c.gia || 0) * 0.1 });
  // ---- nhà cửa (nha_h2.js): bán nhà bỏ không / nâng nhà ----
  Yg('tien_ban', { tinh: c => K() * 0.6 * CN.kep((c.von || 0) / (4 * CN.L(c.a)), 0.2, 2), nhay: { tang: ['tham', 'co_hoi', 'phong_tung'], giam: [] }, ghi: 'có tiền bán nhà bỏ không (kẻ tham / phóng khoáng bán sớm)' });
  Yg('giu_nha', { tinh: c => K() * 0.5, nhay: { tang: ['thuong_gia_dinh', 'trung_thanh', 'can_cu', 'nhat_gan'], giam: ['phong_tung'] }, ghi: 'tiếc nhà cũ, nơi chôn rau cắt rốn (người nặng tình nhà, cẩn trọng tiếc)' });
  Yg('nha_tot', { tinh: c => K() * 0.85 * CN.kep((c.co || 0) / Math.max(1, 2 * (c.gia || 1)), 0, 1.5), nhay: { tang: ['hu_vinh', 'thuong_gia_dinh', 'hao_phong'], giam: ['tham'] }, ghi: 'muốn nhà khang trang hơn khi dư bạc (hư vinh, thương nhà)' });
  Yg('phi_nang', { tinh: c => K() * 0.3, nhay: { tang: ['tham', 'can_cu'], giam: ['hao_phong'] }, ghi: 'tiếc tiền nâng nhà' });
  H('ban_nha', { nhu: 'nha_cua', loi: ['tien_ban'], hai: ['giu_nha'], nhieu: c => K() * 0.1 });
  H('nang_nha', { nhu: 'nha_cua', loi: ['nha_tot'], hai: ['phi_nang'], nhieu: c => K() * 0.1 });
  // ---- tà tu săn người / cướp (ta_dao.js): chí hướng theo đuổi (muc) × thế mạnh hơn con mồi ↔ nguy bị lần ra + lương tâm ----
  Yg('moi_ta', { tinh: c => K() * 1.6 * (c.muc || 0) * (0.4 + (c.r || 0)), nhay: { tang: ['ta_ac', 'tan_bao', 'tham', 'mo_cuong'], giam: ['chinh_truc', 'nhan_tu'] }, ghi: 'săn / cướp con mồi yếu hơn theo chí hướng tà đạo' });
  H('ta_san', { nhu: 'ta_dao', loi: ['moi_ta'], hai: ['tru_sat', 'luong_tam_gay'], nhieu: c => K() * 0.1 });
  H('ta_cuop', { nhu: 'ta_dao', loi: [['moi_ta', 0.8]], hai: ['tru_sat', ['luong_tam_gay', 0.8]], nhieu: c => K() * 0.1 });
  // ---- báo thù (bao_thu.js): công khai / ám sát / chờ ----
  Yg('rua_han', { tinh: c => K() * (c.p || 0), nhay: { tang: [], giam: [] }, ghi: 'rửa hận: mức hận × khả năng thành (+ cơ hội)' });
  Y0('khi_phach', { tinh: c => K() * (c.khi || 0), ghi: 'khí phách: kẻ dũng cảm / tàn bạo / hiếu thắng muốn đối mặt' });
  Yg('phep_nuoc', { tinh: c => K() * (c.luat || 0), nhay: { tang: ['nhat_gan', 'da_nghi', 'chinh_truc'], giam: ['ta_ac', 'tan_bao'] }, ghi: 'sợ phép nước (nơi có quan nặng hơn)' });
  Y0('nhan_cho', { tinh: c => K() * (c.nhan || 0), quy: [{ tag: ['nhan_nai', 'nhat_gan'], k: 0.5 }], ghi: 'nhẫn chờ thời khi hận chưa đủ lớn' });
  H('bt_cong', { nhu: 'bao_thu', loi: ['rua_han', 'khi_phach'], hai: ['phep_nuoc'], nhieu: c => K() * 0.08 });
  H('bt_ams', { nhu: 'bao_thu', loi: ['rua_han'], hai: ['phep_nuoc'], nhieu: c => K() * 0.08 });
  H('bt_cho', { nhu: 'bao_thu', loi: ['nhan_cho'], nhieu: c => K() * 0.08 });
  // ---- NPC qua cổng bị chặn (cong_chan.js): hối lộ / lẻn / quay lại (điểm ≤ 0) ----
  Y0('can_qua', { tinh: c => K() * (c.can || 0), ghi: 'cần đi qua (đã định đi)' });
  Yg('nguy_cong', { tinh: c => K() * (c.nguy || 0), nhay: { tang: ['nhat_gan', 'da_nghi'], giam: ['dung_cam', 'mo_cuong'] }, ghi: 'nguy bị giữ lại / bắt ở cổng' });
  H('cg_hoi_lo', { nhu: 'qua_cong', loi: ['can_qua'], hai: [['giu_tien', 0.5], ['nguy_cong', 0.6]], nhieu: c => K() * 0.2 });
  H('cg_lan', { nhu: 'qua_cong', loi: ['can_qua'], hai: ['nguy_cong'], nhieu: c => K() * 0.2 });
  const CNG = window.CNG = {};
  // thay chonGd / ch(p, khoa, boi) / muon: boi = { gd_binh_yen: yên ổn, gd_X: độ muốn X, … }; trả id tốt nhất (điểm > 0) hoặc 'gd_binh_yen'
  CNG.chon = (p, khoa, boi) => {
    const yen = boi.gd_binh_yen, ids = Object.keys(boi).filter(k => k !== 'gd_binh_yen'), kt = khoa + '|' + (window.TH ? TH.idx() : 0);
    if (ids.some(k => !CN.hd[k])) return undefined;   // có hành động chưa khai báo → người gọi dùng đường cũ
    let best = null, bd = -Infinity;
    for (const id of ids) { const r = CN.xet(p, id, { x: boi[id], yen: yen == null ? 0 : yen, khoa: kt }); if (r.diem != null && r.diem > bd) { bd = r.diem; best = id; } }
    if (best == null) return yen != null ? 'gd_binh_yen' : null;
    return yen != null && bd <= 0 ? 'gd_binh_yen' : best;
  };
})();
