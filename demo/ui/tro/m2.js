/* M2 «Kéo theo đường» — VẼ tạm. Chỉ đọc p.de, p.tt; luật ở he/tro/m2.js. */
(function () {
  'use strict'; if (!window.TROUI) return; const M = TROUI.MAU;
  TROUI.dangKy('M2', (g, W, H, p) => {
    const { de, tt } = p, L = TRO.DS.M2, tron = (q, r, mau) => { g.beginPath(); g.arc(q.x * W, q.y * W, r, 0, 7); g.fillStyle = mau; g.fill(); };
    const duong = (den, day, mau) => { g.beginPath(); g.moveTo(de.p[0][0] * W, de.p[0][1] * W); for (let i = 1; i < de.p.length && de.c[i - 1] < den; i++) { const q = L.diemTai(de, Math.min(den, de.c[i])); g.lineTo(q.x * W, q.y * W); } g.lineWidth = day; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = mau; g.stroke(); };
    // bóng người: vòng khí ở giữa (hình tạm)
    g.fillStyle = '#00000010'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.47, 0, 7); g.fill();
    duong(de.dai, 2 * de.nua * W, '#e0a45855'); duong(de.dai, 2, M.vang);                       // hành lang và đường mạch
    if (tt.s > 0) duong(tt.s, 6, M.dung);                                                       // phần đã đi
    tron(L.diemTai(de, 0), 9, M.son); tron(L.diemTai(de, de.dai), 9, M.muc);                    // huyệt đầu, huyệt cuối
    tron(L.diemTai(de, Math.min(de.dai, tt.s + de.dan)), 7, M.son);                             // chấm dẫn đi trước ngón
    if (tt.giu && tt.q) { g.beginPath(); g.arc(tt.q.x * W, tt.q.y * W, 14, 0, 7); g.lineWidth = 3; g.strokeStyle = tt.trong ? M.dung : M.son; g.stroke(); }
    if (tt.ngoai > 0) { g.fillStyle = M.son; g.fillRect(0, H - 6, W * Math.max(0, 1 - tt.ngoai / de.dut), 6); }   // còn bao lâu thì đứt
  });
})();
