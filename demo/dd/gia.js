/* GIA — giá đầu game của bản Đại Dực (the_gioi/106 §4): việc vặt trả ít hơn, nguyên liệu yêu thú dải thấp đáng tiền hơn.
   Không đổi bảng giá gốc; chỉ bọc lúc chạy. Số ở DD.CF (tạm). Nạp sau dd/san.js. */
(function () {
  'use strict';
  if (!window.DD || !DD.on || !window.KTE || typeof DD_ACT === 'undefined') return;
  const CF = DD.CF;
  const gia0 = KTE.gia;                       // mua và bán cùng nhân, không sinh chênh lệch mua rẻ bán đắt
  KTE.gia = function (loai, d, mau) { const g = gia0.apply(this, arguments); return loai === KTE.CF.nlLoai.yeu_thu ? Math.round(g * (CF.heYeuThu[d] || 1)) : g; };
  const viec = DD_ACT.find(a => a.k === 'viec');
  if (!viec || !window.CY) return;
  const run0 = viec.run;
  viec.run = function () { const l = CY.luong; CY.luong = function () { return l.apply(this, arguments) * CF.viecHe; }; try { return run0.apply(this, arguments); } finally { CY.luong = l; } };
})();
