/* M4 «Nối điểm màu» — VẼ tạm. Chỉ đọc p.de, p.tt; luật ở he/tro/m4.js. Mỗi hành một màu, một hình và một chữ. */
(function () {
  'use strict'; if (!window.TROUI) return; const M = TROUI.MAU;
  const MAU = ['#b8860b', '#3f7a3a', '#2c5f9e', '#b83222', '#7a5230'];
  // hình theo hành: kim vuông, mộc tam giác, thuỷ tròn, hoả thoi, thổ lục giác
  const hinhVe = (g, i, x, y, r) => {
    g.beginPath();
    if (i === 2) g.arc(x, y, r, 0, 7);
    else { const [so, quay] = [[4, Math.PI / 4], [3, -Math.PI / 2], null, [4, 0], [6, 0]][i]; for (let k = 0; k < so; k++) { const a = quay + k * 2 * Math.PI / so, px = x + r * Math.cos(a), py = y + r * Math.sin(a); if (k) g.lineTo(px, py); else g.moveTo(px, py); } g.closePath(); }
    g.fill();
  };
  TROUI.dangKy('M4', (g, W, H, p) => {
    const { de, tt } = p, L = TRO.DS.M4, c = L.hinh(de).o * W, tam = o => { const t = L.tamO(de, o); return [t.x * W, t.y * H]; };
    g.lineWidth = 1; g.strokeStyle = M.nhat;
    for (let o = 0; o < de.n * de.n; o++) { const [x, y] = tam(o); g.strokeRect(x - c / 2, y - c / 2, c, c); }
    g.lineCap = 'round'; g.lineJoin = 'round';
    tt.d.forEach((d, i) => {
      if (d.length < 2) return;
      g.beginPath(); d.forEach((o, k) => { const [x, y] = tam(o); if (k) g.lineTo(x, y); else g.moveTo(x, y); });
      g.lineWidth = c * 0.3; g.strokeStyle = MAU[i]; g.globalAlpha = de.goi.includes(i) ? 0.35 : 0.7; g.stroke(); g.globalAlpha = 1;
    });
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold ' + Math.round(c * 0.22) + 'px Cambria,serif';
    de.duong.forEach((d, i) => [d[0], d[d.length - 1]].forEach(o => {
      const [x, y] = tam(o); g.fillStyle = MAU[i]; hinhVe(g, i, x, y, c * 0.4);
      g.fillStyle = M.giay; g.fillText(window.LOI.t('tht.hanh.' + L.HANH[i]), x, y);
    }));
  });
})();
