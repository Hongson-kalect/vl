/* M5 «Đánh tan hạt» — VẼ tạm. Chỉ đọc p.de, p.tt; luật ở he/tro/m5.js. Hạt lành: tròn xanh; hạt tạp: thoi đỏ; mỗi hạt ghi hành. */
(function () {
  'use strict'; if (!window.TROUI) return; const M = TROUI.MAU, HANH = ['kim', 'moc', 'thuy', 'hoa', 'tho'];
  TROUI.dangKy('M5', (g, W, H, p) => {
    const { de, tt } = p, cx = W / 2, r = W * 0.045, chu = h => window.LOI.t('tht.hanh.' + HANH[h]);
    if (tt.cham.length && tt.t - tt.cham[0] < 180) { g.fillStyle = tt.cham[2] ? '#4d7a4a33' : '#a8321f33'; g.fillRect(tt.cham[1] ? cx : 0, 0, cx, H); }   // nửa vừa chạm
    g.strokeStyle = M.nhat; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, H); g.stroke();
    g.beginPath(); g.arc(cx, H / 2, W * 0.07, 0, 7); g.lineWidth = 3; g.strokeStyle = M.vang; g.stroke();                          // đan điền
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold ' + Math.round(W * 0.033) + 'px Cambria,serif';
    de.hat.forEach((h, i) => {
      const u = (tt.t - h.t0) / de.bay; if (u < 0 || u >= 1 || tt.a[i]) return;
      const x = h.ben ? W - cx * u : cx * u, y = H * (h.y + (0.5 - h.y) * u * u);
      g.fillStyle = h.tap ? M.son : M.dung; g.beginPath();
      if (h.tap) { g.moveTo(x, y - r * 1.3); g.lineTo(x + r * 1.3, y); g.lineTo(x, y + r * 1.3); g.lineTo(x - r * 1.3, y); g.closePath(); }
      else g.arc(x, y, r, 0, 7);
      g.fill(); g.fillStyle = M.giay; g.fillText(chu(h.h), x, y);
    });
    g.fillStyle = M.muc; g.font = Math.round(W * 0.045) + 'px Cambria,serif'; g.fillText(window.LOI.t('tht.m5.minh', { hanh: chu(de.hanh) }), cx, H - 18);
  });
})();
