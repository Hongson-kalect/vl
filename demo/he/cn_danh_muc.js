/* CN danh mục — các YẾU TỐ lợi/hại của bot gom từ code hiện có (nguoi_quen.js, nha_den.js B7h, the_gioi/139) + HÀNH ĐỘNG khai báo bằng dữ liệu. Thử nghiệm 2026-12-19: chưa nối vào nguoi_quen.js.
   Thêm tính năng mới = đăng ký thêm 1 yếu tố rồi chèn tên vào loi / hai của các hành động bị ảnh hưởng (CN.hd.xxx.hai.push(['ta_tu_ngoai', 1])). Độ lớn quy ra BẠC; G = phí trọ, L = thước tài lực (SK.luong).
   ctx dùng chung: a (người quyết định), aff (hảo cảm với người kia; mặc định hcEff(a)), so (số tiền), g (số lấy được), phan (phần cơm), nhuCau 0–1 (độ thiếu thốn của người kia). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.CN) return;
  const NHA_HS = c => (c.dl ? 0.15 : c.than ? 0.6 : 1);   // ở nhà đối phương: đạo lữ gần như không tốn; người nhà tốn chậm hơn
  const CN = window.CN, G = () => CN.G(), L = a => CN.L(a), kep = CN.kep;
  const CFD = { haoNgoai: 0.1, tromNgoai: 0.075, xau: 0.6, on: 0.3, hauAn: 0.5, hauXau: 0.3, vayLoi: 0.6, vayHai: 0.3, vayXau: 0.2, pLo: 0.6, daoDuc: 1.5, loChu: 2, rongKho: 0.5, tienDu: 0.4 };
  CN.CFD = CFD;
  const aff = c => c.aff != null ? c.aff : (typeof hcEff === 'function' ? hcEff(c.a) : c.a.hc || 0);
  const pn = c => kep(0.35 + aff(c) / 80, 0.05, 0.95);                     // khả năng được người kia nhận lời
  const tuc = a => kep(1 - (a.bac || 0) / (3 * L(a)), 0, 1);                // độ túng 0–1
  const thieu = a => Math.max(0, 2 * L(a) - (a.bac || 0));
  const soVay = a => Math.max(5, Math.round(thieu(a) * 0.4));
  const Y = CN.dangKyYT;

  // ---- đời sống / chỗ ngủ ----
  Y('phi_tro', { tinh: c => G(), ghi: 'tiền thuê chỗ ngủ an toàn một tháng' });
  Y('hao_ngoai', { tinh: c => CFD.haoNgoai * L(c.a), quy: [{ fn: a => -0.7 * Math.max(0, CN.manh(a, 2)) }], ghi: 'hao tinh lực khi ngủ ngoài (người tu vi cao chịu được)' });
  Y('trom_ngoai', { tinh: c => CFD.tromNgoai * (c.a.bac || 0), quy: [{ fn: a => -0.6 * Math.max(0, CN.manh(a, 3)) - 0.2 * CN.co(a, 'bua') }], ghi: 'rủi ro bị trộm khi ngủ ngoài (mạnh / có bùa thì khó bị)' });
  // ---- quan hệ / thể diện ----
  Y('xau_ho', { tinh: c => (1 - pn(c)) * G() * CFD.xau, nhay: { tang: ['hu_vinh', 'tu_trong'], giam: ['tham', 'nhat_gan'] }, ghi: 'mất mặt khi xin mà bị từ chối' });
  Y('mang_on', { tinh: c => G() * CFD.on * (c.chu != null && NPCS[c.chu] && (NPCS[c.chu].dl === c.a.id) ? 0.1 : 1), nhay: { tang: ['trong_nghia', 'chinh_truc'], giam: ['tham'] }, ghi: 'mang ơn người ta' });
  Y('quy_nguoi', { tinh: c => (window.DEN ? DEN.CF.giaAn : 20) * (aff(c) / 100) * (c.than ? 1.5 : 1), quy: [{ tag: ['trong_nghia', 'nhan_tu'], k: 2 }], ghi: 'quý người kia theo hảo cảm (người trọng nghĩa / nhân từ quý gấp ba)' });
  Y('thuong_nguoi', { tinh: c => G() * 0.8 * (c.nhuCau == null ? 1 : c.nhuCau) * CN.tg(c.a, 'nhan_tu', 'trong_nghia'), ghi: 'thương người đang thiếu thốn (chỉ người nhân từ / trọng nghĩa)' });
  Y('hau_chia', { tinh: c => c.hauChia || 0, ghi: 'phần việc hầu của nhà chủ chia cho khách ở nhờ' });
  Y('hau_loang', { tinh: c => NHA_HS(c) * (c.hauMat || 0), nhay: { tang: ['tham'] }, ghi: 'phần hầu bị loãng đi vì có khách ở nhờ' });
  Y('rui_ro_trom_khach', { tinh: c => NHA_HS(c) * ((c.pTrom || 0) * (1 - kep(aff(c) / 200, 0, 1)) * L(c.a) * 3), nhay: { tang: ['tham'] }, ghi: 'chủ ước khách có thể trộm nhà (theo tính cách + độ túng của khách)' });
  // ---- gây chuyện giữa NPC (xa_hoi.js nhóm 4): động cơ ↔ lương tâm ----
  Y('ha_gian', { tinh: c => (c.h || 0) * (c.h || 0) / 100, nhay: { tang: ['hay_ghet', 'ai_ky'] }, ghi: 'hả giận: thù càng sâu càng muốn trả (bình phương)' });
  Y('thu_gay', { tinh: c => (c.vui || 0) * CN.tg(c.a, ...(c.vuiTag || [])) * CN.kep((c.h || 0) / 100, 0, 1), ghi: 'thú vui / danh dự khi gây chuyện với người mình có hiềm (hiếu thắng thích đấu, khinh người thích chế giễu); không hiềm thì không có hứng' });
  Y('luong_tam_gay', { tinh: c => c.mucTam || 0, quy: [{ fn: (a, c) => -1 * CN.tg(a, ...((c.hd && c.hd.giamTag) || c.giamTag || ['ta_ac', 'am_hiem'])) }, { tag: ['chinh_truc', 'trong_nghia', 'nhan_tu'], k: 0.5 }], gioiHan: [0.05, 3], ghi: 'giá lương tâm khi làm việc xấu (giamTag của việc đó làm nhẹ: tà ác / âm hiểm với giết người; hay ghét / khinh người với chế giễu…; chính trực nặng)' });
  Y('ham_vat', { tinh: c => c.cov || 0, nhay: { tang: ['tham', 'co_hoi'], giam: ['chinh_truc', 'trong_nghia'] }, ghi: 'thèm của cải / bảo vật của đối thủ (0–100)' });
  Y('phi_thue', { tinh: c => c.thue || 0, ghi: 'tiền thuê người ra tay (quy bạc bản cũ)' });
  // ---- NPC chủ động tìm người chơi (tim_den.js / nho_toi.js, nhóm 6): quý mến, nhu cầu, ngại ----
  Y('men_nguoi', { tinh: c => Math.max(0, c.aff || 0) * (c.hs || 0) * (1 + (c.tin || 0)), quy: [{ fn: (a, c) => 0.8 * CN.tg(a, ...(c.tagMen || [])) - 0.6 * CN.tg(a, ...(c.tagNgai || [])) }], gioiHan: [0.2, 2.5], ghi: 'quý mến người chơi → muốn gần gũi (tính cách mở lòng tăng, ngại / hờ hững giảm; tin = điều NPC đã nghe về người chơi)' });
  Y('ngung_mo', { tinh: c => (c.nd || 0) * 0.2, quy: [{ fn: (a, c) => 0.8 * CN.tg(a, ...(c.tagMen || [])) }], gioiHan: [0.3, 2.5], ghi: 'ngưỡng mộ danh tiếng người chơi (kẻ hư vinh / tò mò / hào phóng / hiếu thắng dễ ngưỡng mộ)' });
  Y('can_nho', { tinh: c => (c.can || 0) * (1 + (c.tin || 0)), ghi: 'cần người chơi giúp (túng, thương)' });
  Y('ngai_mo_loi', { tinh: c => c.ngai || 0, nhay: { giam: ['tham', 'co_hoi'] }, ghi: 'ngại mở lời nhờ vả (hảo cảm thấp thì ngại hơn; kẻ tham mặt dày)' });
  Y('muon_thu', { tinh: c => (c.vui || 0) * CN.tg(c.a, ...(c.vuiTag || [])) * (1 + (c.tin || 0)), ghi: 'muốn thử sức / đi săn theo tính cách' });
  Y('tam_su', { tinh: c => c.su || 0, quy: [{ fn: (a, c) => 0.8 * CN.tg(a, ...(c.tagMen || [])) }], gioiHan: [0.3, 2.5], ghi: 'muốn chỉ dạy / báo tin / dắt mối' });
  Y('phi_qua', { tinh: c => c.qua || 0, ghi: 'tốn kém khi tặng / mời' });
  Y('mat_long', { tinh: c => Math.max(0, c.aff || 0) * (c.hs || 0), ghi: 'mất lòng người chơi khi nói xấu sau lưng' });
  Y('nguy_hoi_lo', { tinh: c => c.nguy || 0, ghi: 'nguy bị cấp trên / đồng liêu phát hiện khi nhận hối lộ (truy nã thì nặng)' });
  Y('ngai_danh', { tinh: c => c.ngai || 0, nhay: { giam: ['dung_cam', 'hieu_thang'] }, ghi: 'ngại bị thương khi giao đấu' });
  Y('rui_ro_khach', { tinh: c => G() * 0.1 * (1 - kep(aff(c) / 100, 0, 1)), ghi: 'khách xa lạ có thể gây chuyện' });
  Y('on_nghia', { tinh: c => (c.a.an || 0) / 100 * G() * 8, nhay: { tang: ['trong_nghia', 'nhan_tu', 'hao_phong'], giam: ['tham', 'nhat_gan'] }, ghi: 'muốn đền ơn (theo mức ơn đang mang)' });
  Y('giu_tien', { tinh: c => c.so || 0, nhay: { giam: [], tang: [] }, quy: [{ tag: ['tham', 'co_hoi'], k: 0.8 }], ghi: 'tiếc tiền nợ (kẻ tham tiếc hơn)' });
  Y('mat_tin', { tinh: c => (c.so || 0) * 0.9 + Math.max(0, aff(c)) * 0.5, quy: [{ tag: ['chinh_truc', 'trong_nghia'], k: 1 }, { tag: ['hu_vinh', 'tu_trong'], k: 0.4 }], ghi: 'giá phải trả khi quỵt: tiếng, hận, hảo cảm' });
  // ---- tiền / việc ----
  // theo bảng tuyển (c.cong): công đã ghi rõ nên không nhân khả năng được nhận (được nhận mới phải bỏ công), người dư vẫn quý tiền một phần; xin miệng thì như cũ
  Y('cong_viec', { tinh: c => (c.cong != null ? (c.cong + G() * CFD.hauAn) * (CFD.tienDu + (1 - CFD.tienDu) * tuc(c.a)) : pn(c) * (NHA.luong(c.a, 'hau', 1) + G() * CFD.hauAn) * tuc(c.a)), ghi: 'công + ăn ở (người túng quý hơn)' });
  Y('tu_ai_lam_hau', { tinh: c => pn(c) * CFD.hauXau * NHA.luong(c.a, 'hau', 1), nhay: { tang: ['hu_vinh', 'tu_trong', 'khinh_nguoi'], giam: ['tham'] }, ghi: 'hạ mình đi ở' });
  Y('vay_do_tung', { tinh: c => pn(c) * soVay(c.a) * CFD.vayLoi, ghi: 'đỡ túng nhờ vay' });
  Y('ngai_no', { tinh: c => soVay(c.a) * CFD.vayHai, nhay: { tang: ['trong_nghia', 'chinh_truc', 'hu_vinh'], giam: ['tham', 'co_hoi'] }, ghi: 'ngại mang nợ' });
  Y('xau_xin_vay', { tinh: c => (1 - pn(c)) * G() * CFD.vayXau, ghi: 'ngượng khi mở lời vay' });
  Y('com_ton', { tinh: c => NHA_HS(c) * ((c.phan || 0.5) * (window.DEN ? DEN.CF.giaPhan : 20) * (1 + 0.5 * 0 + CN.tg(c.a, 'tham')) * (1 + CFD.rongKho / Math.max(0.5, c.kho == null ? 3 : c.kho))), ghi: 'cơm nhà quý dần khi kho cạn' });
  // ---- trộm / lương tâm ----
  // mạnh lên khi giao đấu (182 §3.7), dùng chung cho cải mệnh, pháp bảo, nhánh võ đạo: suc = % sức thêm, kieu 'cong' | 'giu'. Một % quy ra bằng giá 1 % tu tiến
  const KIEU = { cong: { tang: ['hieu_thang', 'tham_vo', 'tan_bao', 'nong_nay', 'mo_cuong'], giam: ['nhan_tu'] }, giu: { tang: ['nhat_gan', 'da_nghi', 'thuong_gia_dinh', 'nhan_nai'], giam: ['dung_cam'] } };
  Y('suc_tran', { tinh: c => (c.suc || 0) * Math.max(1, window.GC ? GC.T(GC.dai(c.a.nac)) : L(c.a)) * TUH.CF.giaTri, gioiHan: [0.25, 3], ghi: 'mạnh thêm khi giao đấu (món công hợp người hiếu thắng, món giữ mình hợp người nhút nhát)',
    quy: [{ fn: (a, c) => { const k = KIEU[c.kieu]; return k ? 0.8 * CN.tg(a, ...k.tang) - 0.6 * CN.tg(a, ...k.giam) + (c.kieu === 'cong' && window.CHH && (CHH.co(a, 'bao_thu') || CHH.co(a, 'hanh_hiep')) ? 0.3 : 0) : 0; } }] });
  const nhSuc = c => 0.4 * Math.max(1, window.GC ? GC.T(GC.dai(c.a.nac)) : L(c.a)) * TUH.CF.giaTri;   // nhiễu nhỏ, cỡ 0,4 % sức
  CN.dangKyHD('cm_chon', { loi: ['suc_tran', 'th_tien_do', 'lay_duoc'], hai: [], nhieu: nhSuc });      // NPC chọn thẻ cải mệnh (cai_menh_npc.js)
  CN.dangKyHD('mua_pb', { loi: ['suc_tran', 'th_tien_do'], hai: ['giu_tien'], nhieu: nhSuc });          // NPC mua, đổi, đặt rèn pháp bảo (phap_bao_npc.js)
  Y('lay_duoc', { tinh: c => (c.g || 0) * (1 + Math.max(tuc(c.a), c.can || 0)),   // can: mức độ cần tiền (kiem_bac.js), việc kiếm bạc mới truyền
    ghi: 'số bạc lấy được (người túng quý hơn)' });
  Y('nguy_co_lo', { tinh: c => CFD.pLo * (G() * CFD.loChu + Math.max(0, aff(c)) * 0.3 + (c.g || 0) * 0.5), ghi: 'bị lộ: mất chỗ ở, mất hảo cảm, mất lòng tin' });
  Y('luong_tam', { tinh: c => (c.g || 0) * CFD.daoDuc, nhay: { tang: ['chinh_truc', 'trong_nghia', 'hu_vinh', 'nhan_tu'], giam: ['tham', 'co_hoi'] }, ghi: 'giá lương tâm' });

  const H = CN.dangKyHD, g2 = () => G() * 0.2;
  // nhu cầu «chỗ ngủ»
  H('ngu_ngoai', { nhu: 'cho_ngu', hai: ['hao_ngoai', 'trom_ngoai'] });
  H('thue_tro', { nhu: 'cho_ngu', khaThi: c => (c.a.bac || 0) >= 2 * G(), hai: ['phi_tro'] });
  H('xin_o_nho', { nhu: 'cho_ngu', hai: ['xau_ho', 'mang_on'], nhieu: g2 });
  // nhu cầu «thiếu tiền»
  H('vay_bac', { nhu: 'thieu_tien', khaThi: c => thieu(c.a) > 0 && (c.bacCho == null || c.bacCho >= soVay(c.a) * 1.2), loi: ['vay_do_tung'], hai: ['ngai_no', 'xau_xin_vay'], nhieu: g2 });
  H('xin_lam_hau', { nhu: 'thieu_tien', khaThi: c => !!(c.h && window.NHA && NHA.hauTrong && NHA.hauTrong(c.h)) && (!c.a.k || (c.a.nac || 1) <= 8), loi: ['cong_viec'], hai: ['tu_ai_lam_hau'], nhieu: g2 });
  H('chiu_tuc', { nhu: 'thieu_tien' });
  // khách ở nhờ: thò tay hay ở yên
  H('tho_tay', { nhu: 'khach_o_nho', khaThi: c => (c.g || 0) > 0, loi: ['lay_duoc'], hai: ['nguy_co_lo', 'luong_tam'], nhieu: c => (c.g || 0) * 0.1 });
  H('o_yen', { nhu: 'khach_o_nho' });
  // chủ nhà mời người chơi
  H('moi_com', { nhu: 'chu_nha', loi: ['quy_nguoi', ['thuong_nguoi', 0.75]], hai: ['com_ton'], nhieu: g2 });
  H('moi_o', { nhu: 'chu_nha', loi: ['quy_nguoi', 'thuong_nguoi'], hai: ['com_ton', 'rui_ro_khach'], nhieu: g2 });
  H('chu_cho_o', { nhu: 'chu_cho_o', loi: ['quy_nguoi'], hai: ['com_ton', 'hau_loang', 'rui_ro_trom_khach'] });
  H('o_nho_npc', { nhu: 'cho_ngu', khaThi: c => !!c.chu, loi: ['hau_chia'], hai: ['mang_on'], nhieu: c => 0 });
  // gây chuyện giữa NPC: ứng viên của một lần gặp (nhu 'gay_chuyen'); điểm > 0 mới ra tay, rồi còn qua HQ.can (hậu quả)
  H('trom_ng', { nhu: 'gay_chuyen', loi: ['lay_duoc', ['ha_gian', 0.3]], hai: ['nguy_co_lo', 'luong_tam'], nhieu: c => (c.g || 0) * 0.05 });
  H('muu_sat', { nhu: 'gay_chuyen', loi: ['ha_gian'], hai: ['luong_tam_gay'], nhieu: c => 3 });
  H('thach_dau', { nhu: 'gay_chuyen', loi: [['ha_gian', 0.6], 'thu_gay'], hai: ['ngai_danh'], nhieu: c => 2 });
  H('ham_loi', { nhu: 'gay_chuyen', loi: [['ha_gian', 0.7]], hai: ['luong_tam_gay'], nhieu: c => 2 });
  H('che_gieu', { nhu: 'gay_chuyen', loi: [['ha_gian', 0.5], 'thu_gay'], hai: ['luong_tam_gay'], nhieu: c => 1 });
  // kẻ đứng sau chọn kiểu truy sát người chơi (truy_sat.js nhóm 5): ứng viên của một đợt
  // truy sát người chơi (truy_sat.js): mỗi kiểu có giamTag riêng = tính cách làm nhẹ lương tâm VỚI CHÍNH CÁCH ĐÓ (2026-12-22, người dùng: «bỏ độc trùng thích khách»).
  // Trước đây cả nhóm dùng chung một giamTag nên bỏ độc = thích khách thu nhỏ, cướp thì người tham cũng thấy giết dễ như cướp → chỉ thích khách thắng.
  // Giết người (thích khách, bỏ độc) nặng lương tâm hơn cướp (×1,5 / ×1,2 so với ×0,6). Số đều tạm.
  H('ts_sat_thu', { nhu: 'truy_sat', loi: [['ha_gian', 1.8], ['ham_vat', 0.2]], hai: [['luong_tam_gay', 1.5], 'phi_thue'], giamTag: ['ta_ac', 'tan_bao'], nhieu: c => 2 });   // tàn ác, thẳng tay
  H('ts_doc', { nhu: 'truy_sat', loi: [['ha_gian', 1.5], ['ham_vat', 0.1]], hai: [['luong_tam_gay', 1.2], 'phi_thue'], giamTag: ['am_hiem', 'da_nghi'], nhieu: c => 2 });   // âm hiểm: giết mà không cần giáp mặt
  H('ts_vu_oan', { nhu: 'truy_sat', loi: [['ha_gian', 0.7]], hai: [['luong_tam_gay', 0.5]], giamTag: ['am_hiem', 'co_hoi', 'ta_ac'], nhieu: c => 2 });
  H('ts_cuop', { nhu: 'truy_sat', loi: [['ham_vat', 1.2], ['ha_gian', 0.6]], hai: [['luong_tam_gay', 0.6], 'phi_thue'], giamTag: ['tham', 'co_hoi', 'ta_ac'], nhieu: c => 2 });   // tham: hả giận bằng của
  H('ts_chan_duong', { nhu: 'truy_sat', loi: [['ha_gian', 0.7], 'thu_gay'], hai: ['ngai_danh'], nhieu: c => 2 });
  H('ts_do_xet', { nhu: 'truy_sat', loi: [['ham_vat', 0.7]], hai: [['luong_tam_gay', 0.3]], nhieu: c => 2 });
  H('ts_bao_ke', { nhu: 'truy_sat', loi: [['ham_vat', 0.7], ['ha_gian', 0.2]], hai: ['ngai_danh', ['luong_tam_gay', 0.4]], nhieu: c => 2 });
  H('ts_uy_hiep', { nhu: 'truy_sat', loi: [['ha_gian', 0.5], 'thu_gay'], hai: ['ngai_danh'], nhieu: c => 2 });
  // NPC tìm người chơi (nhu 'tim_nguoi_choi'): ứng viên của một ngày; điểm → trọng số (CN.w) cho hàng đợi lời tìm
  const MEN = ['hao_phong', 'nhan_tu', 'trong_nghia', 'co_hoi', 'hu_vinh'], NGAI = ['da_nghi', 'nhat_gan'];
  H('tf_tro_chuyen', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi'] });
  H('tf_bieu_qua', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi'], hai: ['phi_qua'] });
  H('tf_nho_va', { nhu: 'tim_nguoi_choi', loi: ['can_nho'], hai: ['ngai_mo_loi'] });
  H('tf_ti_thi', { nhu: 'tim_nguoi_choi', loi: ['muon_thu'], hai: ['ngai_danh'] });
  H('tf_ru_ruou', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi'], hai: ['phi_qua'] });
  H('tf_chi_diem', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi', 'tam_su'] });
  H('tf_canh_bao', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi'] });
  H('tf_gioi_thieu', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi'] });
  H('tf_hen', { nhu: 'tim_nguoi_choi', loi: ['men_nguoi'] });
  H('tf_ngung_mo', { nhu: 'tim_nguoi_choi', loi: ['ngung_mo'] });
  H('tf_noi_xau', { nhu: 'tim_nguoi_choi', loi: ['ha_gian'], hai: ['mat_long'] });
  H('tf_danh_ho', { nhu: 'tim_nguoi_choi', loi: ['ha_gian'], hai: ['phi_thue'] });
  H('tf_kiem_do', { nhu: 'tim_nguoi_choi', loi: ['can_nho'], hai: ['phi_thue'] });
  H('tf_ru_san', { nhu: 'tim_nguoi_choi', loi: ['muon_thu', ['can_nho', 0.4]], hai: ['ngai_danh'] });
  CN.TF = { MEN, NGAI };   // nhóm tag dùng chung cho các tf_*
  // lính gác có nhận hối lộ của người chơi không (cong_chan.js, nhóm 7): lợi = bạc (người túng quý hơn), hại = lương tâm (chính trực nặng, tham nhẹ) + nguy bị phát hiện
  H('nhan_hoi_lo', { nhu: 'gac_cong', loi: ['lay_duoc'], hai: ['luong_tam', 'nguy_hoi_lo'], nhieu: c => 0.9 * (c.g || 0) });
  H('dap_on', { nhu: 'on_nghia', loi: ['on_nghia'], nhieu: c => G() * 0.2 });
  H('tra_no', { nhu: 'no', loi: ['mat_tin'], hai: ['giu_tien'], nhieu: c => (c.so || 0) * 0.05 });
  H('khong_moi', { nhu: 'chu_nha' });
  // chí hướng đã thiếu xa (chi_huong.js B3, 2026-12-19): tiếp tục / đổi cách (bái sư, vào thế lực) / bỏ chí. val = giá trị chí với người đó, cuc = nỗi khổ thiếu xa cộng dồn theo tháng, hv = khả năng với tới (0..1)
  const KT = [{ tag: ['nhan_nai', 'trung_thanh', 'hieu_thang', 'chinh_truc'], k: 0.6 }, { tag: ['da_nghi', 'nhat_gan'], k: -0.4 }];
  Y('hy_vong', { tinh: c => (c.val || 0) * kep(c.hv || 0, 0, 1), quy: KT, gioiHan: [0.3, 2.5], ghi: 'còn hy vọng đạt chí (giá trị chí × khả năng với tới; kiên nhẫn, bền chí tin hơn)' });
  Y('het_hy_vong', { tinh: c => c.cuc || 0, nhay: { giam: ['nhan_nai', 'trung_thanh'] }, ghi: 'nỗi khổ theo đuổi điều quá xa tầm (tăng theo số tháng)' });
  Y('nhe_nhom', { tinh: c => c.cuc || 0, nhay: { tang: ['da_nghi', 'nhat_gan'] }, ghi: 'nhẹ người khi buông chí quá xa tầm' });
  Y('ngai_bo', { tinh: c => 0.7 * (c.val || 0), quy: KT, gioiHan: [0.3, 2.5], ghi: 'tiếc / bứt rứt khi bỏ chí (giá trị chí; bền chí tiếc hơn)' });
  H('ch_tiep', { nhu: 'chi_xa', loi: ['hy_vong'], hai: ['het_hy_vong'], nhieu: c => 1 });
  H('ch_buoc', { nhu: 'chi_xa', khaThi: c => !!c.coBuoc, loi: [['hy_vong', 1.8]], hai: [['het_hy_vong', 0.8]], nhieu: c => 1 });
  H('ch_bo', { nhu: 'chi_xa', loi: ['nhe_nhom'], hai: ['ngai_bo'], nhieu: c => 1 });
  // thấy người thân / bạn bị hại: ra tay / lên tiếng / mặc kệ (gd_xau.js ra mặt; sau này dùng chung cho hộ vệ, đạo lữ). c.aff quý nạn nhân, c.nv nghĩa vụ (người nhà / đạo lữ), c.ngai = giá ngại sức kẻ kia
  Y('nghia_vu', { tinh: c => (c.nv ? G() * 2 : 0), quy: [{ tag: ['trong_nghia', 'thuong_gia_dinh', 'chinh_truc'], k: 0.7 }], gioiHan: [0.3, 2.5], ghi: 'nghĩa vụ che chở người nhà / đạo lữ' });
  H('bv_ra_tay', { nhu: 'bao_ve', loi: ['quy_nguoi', 'nghia_vu'], hai: ['ngai_danh'], nhieu: c => 2 });
  H('bv_len_tieng', { nhu: 'bao_ve', loi: [['quy_nguoi', 0.5], ['nghia_vu', 0.4]], hai: [['ngai_danh', 0.1]], nhieu: c => 1 });
  H('bv_binh_yen', { nhu: 'bao_ve' });
  // kẻ mang sát khí có uống Tán Sát Đan không (ta_dao.js): lợi = bớt nguy bị rò la / trừ, hại = tiếc bạc (kẻ tham tiếc hơn)
  Y('tru_sat', { tinh: c => c.nguy || 0, nhay: { tang: ['am_hiem', 'so_hai', 'da_nghi'] }, ghi: 'nguy bị người nhà nạn nhân / quan phủ lần ra' });
  H('dung_tan_sat', { nhu: 'sat_khi', loi: ['tru_sat'], hai: ['giu_tien'], nhieu: c => 1 });
  CN.nhu = nhu => Object.keys(CN.hd).filter(k => CN.hd[k].nhu === nhu);
})();
