/* M6 «Vẽ lại nét» — VẼ tạm. Chỉ đọc p.de, p.tt; luật ở he/tro/m6.js. */
(function () {
  'use strict'; if (!window.TROUI) return; const M = TROUI.MAU;
  TROUI.dangKy('M6', (g, W, H, p) => {
    const { de, tt } = p, net = (ds, day, mau) => { if (!ds.length) return; g.beginPath(); ds.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0] * W, q[1] * W)); g.lineWidth = day; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = mau; g.stroke(); };
    if (tt.t < de.xem) { g.globalAlpha = Math.min(1, (de.xem - tt.t) / 400); net(de.net, 9, M.muc); g.globalAlpha = 1; g.fillStyle = M.nhat; g.fillRect(0, H - 6, W * (1 - tt.t / de.xem), 6); }   // nét mẫu, mờ dần ở cuối
    else if (p.xong) { g.globalAlpha = 0.35; net(de.net, 9, M.son); g.globalAlpha = 1; }         // chấm xong thì hiện lại để so
    else if (!tt.p.length) { g.fillStyle = M.nhat; g.beginPath(); g.arc(W / 2, H / 2, 6, 0, 7); g.fill(); }
    net(tt.p, 7, M.dung);
  });
})();
