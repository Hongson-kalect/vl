/* NTL — nếp, mục tiêu, chủ tu, cặp truyền đời, phụ thuộc của thế lực (the_gioi/156 F1, 176 §15.2; bước 3.5). Nạp sau the_luc_qh.js. Chỉ TRA (dữ liệu gốc, hoặc mục tiêu đã đổi trong sổ), không đổi thế giới.
   Dữ liệu: the_luc_nep.json (sinh bằng tools/he/x30_nep_the_luc.js, bảng xem ở the_gioi/187). Phần cộng của cặp truyền đời đã nằm trong điểm gốc DATA_HE.quan_he_tl.m (x01).
   Ai dùng: bước 3.6 (thế lực cân nhắc theo mục tiêu, cống nạp), 3.8 (kho theo chủ tu). */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.the_luc_nep; if (!D) return;
  const NTL = window.NTL = { D }, RONG = [], CAP = new Map(), CUA = {}, PT = new Map(D.phu_thuoc.map(p => [p.id, p])), key = (a, b) => a < b ? a + '|' + b : b + '|' + a;
  D.truyen_doi.forEach(c => { CAP.set(key(c.a, c.b), c); [c.a, c.b].forEach(k => (CUA[k] = CUA[k] || []).push(c)); });
  const x = k => D.the_luc[k] || null;
  NTL.nep = k => (x(k) || {}).nep || RONG;                                  // 2–3 tag tính cách cố định
  NTL.mucTieu = k => { const s = typeof S !== 'undefined' && S.tgx && S.tgx.tl && S.tgx.tl[k]; return (s && s.mt) || (x(k) || {}).mt || RONG; };   // [{ id, dich?, dai? }]: chính, phụ (thế lực nhỏ chỉ có chính); đã đổi trong ván (so_tay.js) thì đọc sổ thế lực
  NTL.mucTieuKiep = k => (x(k) || {}).mt_cot_truyen || null;                // chỉ chế độ cốt truyện
  NTL.chuTu = k => (x(k) || {}).chu_tu || RONG;                             // binh khí hoặc nguyên tố
  NTL.cap = (a, b) => CAP.get(key(a, b)) || null;                           // { a, b, loai: kinh_dich|dong_minh|no_cu|canh_tranh, ly_do }
  NTL.capCua = k => CUA[k] || RONG;
  NTL.chu = k => PT.get(k) || null;                                         // { id, chu, cong, ly_do }
  NTL.phuThuoc = k => D.phu_thuoc.filter(p => p.chu === k);
})();
