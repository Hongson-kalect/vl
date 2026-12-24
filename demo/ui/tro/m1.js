/* M1 «Vòng sáng» — VẼ tạm. Chỉ đọc p.de, p.tt; luật ở he/tro/m1.js. */
(function () {
  'use strict'; if (!window.TROUI) return; const M = TROUI.MAU;
  TROUI.dangKy('M1', (g, W, H, p) => {
    const { de, tt } = p, cx = W / 2, cy = H * 0.52, R = W * 0.46, n = de.nhip[tt.i], vong = (r, day, mau) => { g.beginPath(); g.arc(cx, cy, Math.max(0, r * R), 0, 7); g.lineWidth = day; g.strokeStyle = mau; g.stroke(); };
    // chấm kết quả từng nhịp
    de.nhip.forEach((x, i) => { const d = tt.d[i]; g.beginPath(); g.arc(cx + (i - (de.nhip.length - 1) / 2) * 24, H - 22, 7, 0, 7); g.fillStyle = d == null ? '#0002' : d ? M.dung : M.son; g.globalAlpha = d ? 0.4 + d / 170 : 1; g.fill(); g.globalAlpha = 1; });
    if (!n) return;
    vong(n.dich, 2 * n.w * R, '#e0a45899'); vong(n.dich, 1.5, M.vang);                      // dải đích và giữa dải
    if (tt.t >= n.t0) vong(TRO.DS.M1.banKinh(n, tt.t), 4, M.son);
  });
})();
