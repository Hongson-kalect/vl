/* GIA — giá đầu game của bản Đại Dực (the_gioi/106 §4): nguyên liệu yêu thú dải thấp đáng tiền hơn (việc vặt đã thay bằng he/viec_thue.js).
   Không đổi bảng giá gốc; chỉ bọc lúc chạy. Số ở DD.CF (tạm). Nạp sau dd/san.js. */
(function () {
  'use strict';
  if (!window.DD || !DD.on || !window.KTE || typeof DD_ACT === 'undefined') return;
  const CF = DD.CF;
  const gia0 = KTE.gia;                       // mua và bán cùng nhân, không sinh chênh lệch mua rẻ bán đắt
  KTE.gia = function (loai, d, mau) { const g = gia0.apply(this, arguments); return loai === KTE.CF.nlLoai.yeu_thu ? Math.round(g * (CF.heYeuThu[d] || 1)) : g; };
})();
