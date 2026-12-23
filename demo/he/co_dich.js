/* CO (phần từ vựng + bộ dịch) — bước 1.1 (the_gioi/165 §3.1–3.2). Không đụng S: dùng chung cho game (co.js) và cho công cụ xuất dữ liệu (tools/he/x03, qua require).
   Biểu thức cờ: && || ! ( ) · so sánh > >= < <= == != · nhân chia đơn giản. Ví dụ: "het_cho && !hon_loan", "bac >= gia_phong / 4", "su_kien:DH-03 == ghi_danh".
   Tên phải có trong CO.TU (hoặc thuộc một họ «ten:<mã>»), sai tên là lỗi ngay lúc dịch. Vế phải của == / != nếu là chữ thì hiểu là giá trị, không phải cờ.
   CO.TU[tên] = [nguồn, nghĩa, bước làm] — có «bước làm» nghĩa là hệ sinh ra cờ này chưa có: cờ luôn tắt cho tới khi hệ đó đăng ký bằng CO.nguon (co.js). */
(function (goc) {
  'use strict';
  const CO = goc.CO = goc.CO || {};
  const TU = CO.TU = {
    // nút
    yen: ['nut', 'an ninh trên 65'], bat_on: ['nut', 'an ninh 25 tới dưới 45'], hon_loan: ['nut', 'an ninh dưới 25'],
    giau: ['nut', 'đời sống khấm khá'], ngheo: ['nut', 'đời sống tiêu điều'], doi_kem: ['nut', 'kho lương trong vùng cạn'],
    thu_hoan: ['nut', 'thú tràn vào'], gom_phu: ['nut', 'quan sắp bắt phu, có tên bạn'], thu_dong: ['nut', 'thú quanh đây đông'], thu_vang: ['nut', 'thú quanh đây vắng'], thien_tai: ['nut', 'đang có thiên tai'], lu: ['nut', 'lũ lụt'], han: ['nut', 'hạn hán'], dich: ['nut', 'dịch bệnh'], chien_gan: ['nut', 'đánh nhau ở gần', '154 E3'], phi_hoanh: ['nut', 'đường quanh đây có cướp'],
    phien_cho: ['nut', 'đang phiên chợ'], le_hoi: ['nut', 'đang lễ hội'],
    // chính sách (the_gioi/164)
    thue_nang: ['chinh_sach', 'thuế nặng'], tri_an_nghiem: ['chinh_sach', 'trị an nghiêm'], cua_gat: ['chinh_sach', 'cửa khám gắt'], vo_cam: ['chinh_sach', 'cấm đánh nhau'], vo_tha: ['chinh_sach', 'mặc kệ đánh nhau'],
    phe_oan: ['chinh_sach', 'có phe đang bất mãn'],
    chuyen_quyen: ['chinh_sach', 'người đứng đầu chuyên quyền', '164 P3'], 'hang_cam:': ['chinh_sach', 'món bị cấm', '164 P3'], 'doc_quyen:': ['chinh_sach', 'nhà được độc quyền', '164 P3'], 'ghet:': ['chinh_sach', 'ghét một bên', '164 P3'], 'than:': ['chinh_sach', 'thân một bên', '164 P3'],
    thue_nhe: ['chinh_sach', 'thuế nhẹ'],
    // thế lực đang xét (chỉ có khi tra kèm tl, tl2)
    tl_khung_hoang: ['the_luc', 'thế lực thiếu tiền hoặc rời rạc'], tl_thieu_tien: ['the_luc', 'thế lực thiếu tiền'], tl_vung: ['the_luc', 'thế lực đủ tiền, đoàn kết'], tl_noi_loan: ['the_luc', 'thế lực đang nội loạn'], tl_co_tang: ['the_luc', 'thế lực đang có tang'], tl_tranh_ghe: ['the_luc', 'ghế đầu thế lực đang trống'],
    tl_thu: ['the_luc', 'hai thế lực thù nhau'], tl_than: ['the_luc', 'hai thế lực thân nhau'],
    // địa lý
    do_thi: ['dia_ly', 'đô thị'], lang: ['dia_ly', 'làng xóm'], dong_bang: ['dia_ly', 'đồng bằng'], thao_nguyen: ['dia_ly', 'thảo nguyên'], rung: ['dia_ly', 'rừng'], nui: ['dia_ly', 'núi'], nui_lua: ['dia_ly', 'núi lửa'], hang: ['dia_ly', 'hang động'],
    hoang_mac: ['dia_ly', 'hoang mạc, sa mạc'], oc_dao: ['dia_ly', 'ốc đảo'], tuyet: ['dia_ly', 'tuyết, băng'], song: ['dia_ly', 'có sông'], ho: ['dia_ly', 'có hồ'], dam: ['dia_ly', 'đầm lầy'], bien: ['dia_ly', 'bờ biển, đảo'], duong_lon: ['dia_ly', 'trên đường lớn'], chien_truong: ['dia_ly', 'chiến trường cũ'],
    mo: ['dia_ly', 'gần mỏ'], suoi_nong: ['dia_ly', 'gần suối nóng'], han_dam: ['dia_ly', 'gần hàn đàm'], thac: ['dia_ly', 'gần thác'], dia_hoa: ['dia_ly', 'gần địa hoả'], linh_moc: ['dia_ly', 'gần cổ thụ'],
    // mùa
    xuan: ['mua', 'mùa xuân'], ha: ['mua', 'mùa hạ'], thu: ['mua', 'mùa thu'], dong: ['mua', 'mùa đông'], mua_vu: ['mua', 'đang mùa gặt'], bao: ['mua', 'đường thuỷ quanh đây tắc vì bão'], tac: ['mua', 'có đường quanh đây bị tắc'],
    // sự kiện
    'su_kien:': ['su_kien', 'sự kiện đang ở pha nào'], dai_hoi: ['su_kien', 'đang có đại hội', '154 E2'], bi_canh_mo: ['su_kien', 'bí cảnh đang mở'], 'tranh_doat:': ['su_kien', 'đang tranh đoạt vật', '154 E3'], tang_le: ['su_kien', 'đang có tang'], thu_vuong_bi_ha: ['su_kien', 'thú vương vừa bị hạ', '3.3'],
    // nơi
    het_cho: ['noi', 'quán hết chỗ'], can_hang: ['noi', 'chợ, kho trống món'], dong_cua: ['noi', 'nơi đóng cửa: loạn, không ai trông, bỏ hoang'], danh_tieng: ['noi', 'nơi có tiếng (cấp 3)'], so_sai: ['noi', 'nơi sơ sài (cấp 1)'], bi_chiem: ['noi', 'nơi vừa đổi chủ'], co_tu: ['noi', 'nhà lao có người'], co_bang_thuong: ['noi', 'có bảng treo thưởng', '3.9'],
    // người đang xét (người chơi hoặc NPC)
    bac: ['nguoi', 'số bạc đang có'], nac: ['nguoi', 'nấc cảnh giới'], bi_thuong: ['nguoi', 'đang bị thương'], tung_tung: ['nguoi', 'gần hết tiền ăn'], truy_na: ['nguoi', 'bị quan phủ truy nã'], 'than_phan:': ['nguoi', 'là người của thế lực'], gia_phong: ['nguoi', 'giá phòng một tháng ở quán'],
    co_danh: ['nguoi', 'có danh tiếng'], 'biet_noi:': ['nguoi', 'biết nơi này'], 'quen:': ['nguoi', 'quen người phụ trách', '3.9'], 'manh_moi:': ['nguoi', 'nắm manh mối', '3.9'], hang_dat: ['nguoi', 'hàng đặt trước đã tới']
  };
  const SO = new Set(['bac', 'nac', 'gia_phong']);   // cờ mang số; còn lại là đúng / sai
  CO.laSo = t => SO.has(t);
  // tên cờ → khoá trong TU ('' nếu lạ). Cờ thuộc họ phải kèm mã: ghet:C3-01
  CO.khoa = t => { if (Object.prototype.hasOwnProperty.call(TU, t)) return t.endsWith(':') ? '' : t; const i = t.indexOf(':'); return i > 0 && i < t.length - 1 && Object.prototype.hasOwnProperty.call(TU, t.slice(0, i + 1)) ? t.slice(0, i + 1) : ''; };

  const TOK = /\s*(?:(\d+(?:\.\d+)?)|(&&|\|\||[><=!]=|[><!()*\/])|([\p{L}_][\p{L}\p{N}_]*(?::[\p{L}\p{N}_-]+)?))/uy;
  const cat = s => { const r = []; TOK.lastIndex = 0; let i = 0; while (i < s.length) { if (!s.slice(i).trim()) break; TOK.lastIndex = i; const m = TOK.exec(s); if (!m) throw new Error(`biểu thức cờ «${s}»: không hiểu «${s.slice(i).trim().slice(0, 12)}»`); r.push(m[1] != null ? { so: +m[1] } : m[2] ? { d: m[2] } : { ten: m[3] }); i = TOK.lastIndex; } return r; };
  const NHO = new Map();
  // dịch một lần, nhớ lại: { f(lay) → giá trị, co: [tên cờ dùng] }; lay(tên) trả giá trị cờ
  CO.dich = s => {
    s = String(s); let k = NHO.get(s); if (k) return k;
    const T = cat(s), co = new Set(); let i = 0; const loi = m => { throw new Error(`biểu thức cờ «${s}»: ${m}`); }, la = d => T[i] && T[i].d === d && ++i;
    const hoac = () => { let a = va(); while (la('||')) { const x = a, y = va(); a = l => !!(x(l) || y(l)); } return a; };
    const va = () => { let a = khong(); while (la('&&')) { const x = a, y = khong(); a = l => !!(x(l) && y(l)); } return a; };
    const khong = () => { if (la('!')) { const x = khong(); return l => !x(l); } return ss(); };
    const ss = () => {
      const x = nhan(), d = T[i] && T[i].d; if (!/^([><]=?|[!=]=)$/.test(d || '')) return x; i++;
      if (d === '==' || d === '!=') { const t = T[i]; if (t && t.ten && !SO.has(t.ten)) { i++; return l => (String(x(l)) === t.ten) === (d === '=='); } const y = nhan(); return l => (x(l) === y(l)) === (d === '=='); }
      const y = nhan(); return d === '>' ? l => x(l) > y(l) : d === '>=' ? l => x(l) >= y(l) : d === '<' ? l => x(l) < y(l) : l => x(l) <= y(l);
    };
    const nhan = () => { let a = goc1(); for (;;) { if (la('*')) { const x = a, y = goc1(); a = l => x(l) * y(l); } else if (la('/')) { const x = a, y = goc1(); a = l => x(l) / y(l); } else return a; } };
    const goc1 = () => {
      const t = T[i++]; if (!t) loi('thiếu vế');
      if (t.so != null) return () => t.so;
      if (t.d === '(') { const x = hoac(); if (!la(')')) loi('thiếu dấu )'); return x; }
      if (!t.ten) loi(`dấu «${t.d}» đặt sai chỗ`);
      if (!CO.khoa(t.ten)) loi(`cờ lạ «${t.ten}»`);
      co.add(t.ten); return l => l(t.ten);
    };
    if (!T.length) loi('trống');
    const f = hoac(); if (i < T.length) loi(`thừa «${T[i].ten || T[i].d || T[i].so}»`);
    k = { f, co: [...co] }; NHO.set(s, k); return k;
  };
  // lỗi của một biểu thức ('' nếu đúng) — cho công cụ xuất
  CO.loi = s => { try { CO.dich(s); return ''; } catch (e) { return e.message; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = CO;
})(typeof window !== 'undefined' ? window : {});
