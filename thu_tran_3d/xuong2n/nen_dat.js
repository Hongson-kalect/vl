// Hiệu ứng NỆN ĐẤT: vết nứt, bụi, rung màn. Dùng cho động tác có .nenDs = [{kieu: 'ca' | 'dau', luc}] (combo.js ghi).
// w: cửa sổ khung dựng nhân vật; ox, s: đổi toạ độ xương → màn hình; san: y mặt đất trên màn.
function viTriNen(w, id, luc) {
  return w.eval(`((id, t) => { const D = DONG[id], p = tuThe(id, t); NV.vuKhi = D.vk; const S = NV.tinh(p, 0), M = S.B.gan3, nam = KHOP.gan.cam, V = D.vk && VU_KHI[D.vk];
    const L = V ? V.mui - V.tam[0] : 400, a = goc(KHOP.gan.khuyu, KHOP.gan.co_tay) - 90;
    return [ap(S.G, ap(M, nam))[0], ap(S.G, ap(M, [nam[0] + L * Math.cos(rad(a)), nam[1] + L * Math.sin(rad(a))]))[0]]; })`)(id, luc);
}
function rungNen(M, tt) {                                    // độ rung màn [dx, dy] lúc t
  for (const n of M.nenDs || []) { const u = tt - n.luc; if (u >= 0 && u < .22) { const k = (1 - u / .22) * (n.kieu === 'ca' ? 11 : 7); return [Math.sin(u * 190) * k * .5, Math.cos(u * 160) * k]; } }
  return [0, 0];
}
function veNenDat(g, w, id, M, tt, ox, s, san) {
  const ng = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };     // số giả ngẫu nhiên cố định
  for (const n of M.nenDs || []) {
    const u = tt - n.luc; if (u < 0 || u > 1.1) continue;
    const [tay, mui] = viTriNen(w, id, n.luc).map(x => ox + x * s), tu = n.kieu === 'ca' ? tay : mui - 26, den = n.kieu === 'ca' ? mui : mui + 26;
    g.save();
    g.strokeStyle = '#5d5140'; g.lineWidth = 2.5; g.globalAlpha = Math.min(1, (1.1 - u) * 2.5);        // vết nứt
    for (let i = 0; i < 7; i++) {
      let x = tu + (den - tu) * i / 6, y = san + 1; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 3; k++) { x += (ng(i * 9 + k) - .5) * 30; y += 5 + ng(i * 5 + k) * 8; g.lineTo(x, y); }
      g.stroke();
    }
    if (u < .6) for (let i = 0; i < 26; i++) {                                                       // bụi tung
      const x0 = tu + (den - tu) * ng(i), huong = (ng(i + 40) - .5) * 2, x = x0 + huong * 120 * u, y = san - (20 + 130 * ng(i + 80)) * u + 90 * u * u;
      g.globalAlpha = .5 * (1 - u / .6); g.fillStyle = '#a8987a'; g.beginPath(); g.arc(x, Math.min(y, san), 5 + 22 * u * ng(i + 120) + 4 * ng(i + 7), 0, 7); g.fill();
    }
    if (u < .12) { g.globalAlpha = 1 - u / .12; g.fillStyle = '#fff'; g.beginPath(); g.ellipse((tu + den) / 2, san, (den - tu) / 2 + 30 + u * 500, 7, 0, 0, 7); g.fill(); }
    g.restore();
  }
}
