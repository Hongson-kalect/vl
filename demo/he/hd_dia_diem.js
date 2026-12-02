/* Hành động MỚI tại địa điểm (the_gioi/85, du_lieu/hanh_dong_dia_diem.json; tt = re | kiem): hiện trong popup "Hành động ở đây" đúng nơi và nhóm,
   nhưng BẤM CHƯA CÓ TÁC DỤNG (người dùng 2026-12-02: tiêu hao / kết quả cập nhật sau khi chốt thời gian theo tháng). Khoá DD_ACT = 'x_<id>'.
   Dữ liệu sinh bởi tools/he/x03_kiem_hanh_dong_dia_diem.js -> data_hd_dd.js (HD_DD.hd). */
(function () {
  if (!window.HD_DD || !HD_DD.hd || typeof DD_ACT === 'undefined') return;
  const khop = (d, t) => t[0] === '~' ? String(d.id).indexOf(t.slice(1)) >= 0 : (d.id === t || (t === 'van_phong_the_luc' && String(d.id).indexOf('vp:') === 0));
  HD_DD.hd.forEach(a => {
    const dk = [].concat(a.mo.length ? 'mở khoá: ' + a.mo.join('; ') : [], a.lam.length ? 'làm: ' + a.lam.join('; ') : []).join(' · ');
    DD_ACT.push({ k: 'x_' + a.id, ok: d => a.noi.some(t => khop(d, t)), label: a.ten, gio: 0, tip: 'Chưa có tác dụng (đang thiết kế).' + (dk ? ' Dự kiến ' + dk + '.' : ''),
      run: () => { if (typeof log === 'function') log(`«${a.ten}»: chưa có tác dụng (đang thiết kế).`, 'm'); } });
  });
})();
