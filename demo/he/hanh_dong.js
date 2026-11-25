/* P3 — hành động địa điểm cho kĩ năng (vá DD_ACT của demo.js; tạm).
   - Công Pháp Các / Tàng Kinh Các: xem và mua bí tịch (mở ngăn "cpc"). Võ quán / võ đường: chỉ bán võ học phổ biến (hạ, trung phẩm).
   - "Tu luyện" (nơi tu luyện): tu kĩ năng đang chú tâm theo cách tĩnh toạ; nơi hợp nguyên tố nhanh ×1,5.
   - "Luyện tập" (võ quán/võ đường): tu kĩ năng theo cách luyện tập, tốn thể lực.
   - "Nghe giảng" (nơi giảng dạy): thầy chỉ điểm ×1,5 cho kĩ năng đang chú tâm; chưa có kĩ năng thì giữ hiệu ứng cũ (+0,3% chỉ số). */
(function () {
  if (typeof DD_ACT === 'undefined' || !window.KN) return;
  const tim = k => DD_ACT.find(a => a.k === k);
  const chuTam = () => { NV.dam(); return S.kn_tu && S.kn[S.kn_tu] ? S.kn_tu : (S.kn_van[0] || Object.keys(S.kn)[0] || null); };
  const luyen = tim('luyen');
  if (luyen) {
    const cu = luyen.run; luyen.tip = 'Tu kĩ năng đang chú tâm (tĩnh toạ); nơi hợp nguyên tố nhanh hơn; hồi nội công/tâm lực';
    luyen.run = d => { cu(d); if (rnd() < 0.3) NV.themTc('vo', 1, 'tĩnh toạ dưỡng khí'); const id = chuTam(); if (id) KN.tu(id, 3, 'tinh_toa', ddK(d)); else log('Chưa có kĩ năng để tu luyện. Ở làng hỏi nhà trưởng thôn; lên trấn có võ quán; hoặc xin thầy chỉ giáo.', 'm'); };
  }
  const hoc = tim('hoc');
  if (hoc) {
    const cu = hoc.run; hoc.label = 'Nghe giảng (2 giờ)'; hoc.tip = 'Thầy chỉ điểm kĩ năng đang chú tâm (nhanh ×1,5); chưa có kĩ năng thì cộng nhẹ một chỉ số';
    hoc.run = d => { const id = chuTam(); if (id) KN.tu(id, 2, 'thay_chi_diem', ddK(d)); else cu(d); };
  }
  DD_ACT.push(
    { k: 'cpc_tt', ok: d => ddRe(d, /nha_truong_thon/), label: 'Xin bí kíp nhập môn (trưởng thôn)', tip: 'Trưởng thôn giữ vài bí kíp cấp thấp cho người mới, bán nửa giá', gio: 0, run: d => { if (window.UI && UI.st) { UI.st.cpc = { chi: 'tan_thu', dd: d.id }; UI.mo('cpc'); } } },
    { k: 'cpc', ok: d => ddRe(d, /(cong_phap_cac|tang_kinh|truyen_cong|bat_nha|mac_mon_truong|truong_lao_truong)/), label: 'Xem bí tịch (Công Pháp Các)', tip: 'Mua bí tịch kĩ năng công khai của vùng; giá theo cảnh giới và phẩm', gio: 0, run: d => { if (window.UI && UI.st) { UI.st.cpc = { chi: null, dd: d.id }; UI.mo('cpc'); } } },
    { k: 'cpc_vq', ok: d => ddRe(d, /^(vo_quan|vo_duong)/), label: 'Võ học phổ thông (võ quán)', tip: 'Võ quán bán vài bí tịch phổ biến hạ/trung phẩm', gio: 0, run: d => { if (window.UI && UI.st) { UI.st.cpc = { chi: 'pho_bien', dd: d.id }; UI.mo('cpc'); } } },
    { k: 'tap', ok: d => ddRe(d, /^(vo_quan|vo_duong)/), label: 'Luyện tập (3 giờ)', tip: 'Đánh bao cát, tập đòn: tu kĩ năng đang chú tâm, tốn thể lực', gio: 3, cd: true,
      run: d => { const id = chuTam(); if (!id) { log('Bạn tập đòn tay không cho quen gân cốt.', 'm'); NV.themTc('quyen', 1); return; } if (S.tl < mx('the_luc') * 0.25) { log('Thể lực cạn, không tập nổi.', 'b'); return; } S.tl -= Math.round(mx('the_luc') * 0.25); clampS(); KN.tu(id, 3, 'luyen_tap', ddK(d)); } }
  );
})();
