/* M3 «Giữ / nhả» — VẼ tạm. Chỉ đọc p.de, p.tt; luật ở he/tro/m3.js. */
(function () {
  'use strict'; if (!window.TROUI) return; const M = TROUI.MAU;
  TROUI.dangKy('M3', (g, W, H, p) => {
    const { de, tt } = p, x = W * 0.34, r = W * 0.32, y0 = H * 0.94, h = H * 0.84, Y = v => y0 - v * h, c = TRO.DS.M3.tam(de, tt.t), trong = Math.abs(tt.y - c) <= de.w;
    g.fillStyle = '#0001'; g.fillRect(x, y0 - h, r, h);
    g.fillStyle = trong ? '#4d7a4a88' : '#e0a45888'; g.fillRect(x, Y(c + de.w), r, 2 * de.w * h);                       // vùng đang trôi
    const giat = de.xung.some(z => tt.t >= z.t && tt.t < z.t + 250);
    g.fillStyle = giat ? M.vang : M.son; g.fillRect(x - 12, Y(tt.y) - 3, r + 24, 6);                                    // kim; loé vàng khi bị xung giật
    g.strokeStyle = M.muc; g.lineWidth = giat ? 4 : 1.5; g.strokeRect(x, y0 - h, r, h);
    if (tt.t < de.dau) { g.fillStyle = M.nhat; g.fillRect(x, y0 + 6, r * (1 - tt.t / de.dau), 4); }                        // quãng làm quen chưa tính điểm
  });
})();
