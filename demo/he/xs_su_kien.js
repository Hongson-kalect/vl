/* Sự kiện: KHÔNG tính lại xác suất khi thoát ra rồi vào lại cùng một địa điểm / nút trong cùng kì (người dùng 2026-12-02).
   Kì hiện = ngày (S.ngay); khi chuyển sang thời gian THEO THÁNG (the_gioi/91) đổi thành tháng: S.thang. Mỗi (kích hoạt, nút, địa điểm) chỉ được tung một lần mỗi kì.
   Mặc định tần suất demo S.mult = 1 (trước là 6; thanh trượt Mô phỏng vẫn chỉnh được). Bọc thuTrigger của demo.js. */
(function () {
  'use strict';
  if (typeof thuTrigger !== 'function') return;
  const t0 = thuTrigger;
  window.thuTrigger = thuTrigger = function (kich) {
    if ((kich === 'vao_dia_diem' || kich === 'vao_khu') && !(window.TG && TG.ngam)) {
      const ki = S.thang != null ? 't' + S.thang : 'n' + S.ngay;
      if (!S.dd_roll || S.dd_roll._ !== ki) S.dd_roll = { _: ki };
      const k = kich + '|' + S.node + '|' + (S.dd || '');
      if (S.dd_roll[k]) return false; S.dd_roll[k] = 1;
    }
    return t0.apply(this, arguments);
  };
})();
