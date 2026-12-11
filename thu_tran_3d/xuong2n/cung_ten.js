// Dây cung kéo + mũi tên bay. Động tác cung ghi .muiTen = [[lắp, buông]] (đòn đơn) / .tenDs (combo);
// đâm bằng tên: .muiTay = [[từ, đến]] / .tayDs. w: khung dựng nhân vật; ox, oy, s: đổi toạ độ xương → màn.
function diemCung(w, id, t) {
  return w.eval(`((id, t) => { const p = tuThe(id, t); NV.vuKhi = 'cung'; const S = NV.tinh(p, 0), M = S.B.gan3, nam = KHOP.gan.cam, V = VU_KHI.cung;
    const o = (x, y) => ap(S.G, ap(S.B.kiem, [nam[0] + x - V.tam[0], nam[1] + y - V.tam[1]]));
    return { a: o(14, 22), b: o(506, 22), cam: ap(S.G, ap(M, nam)), keo: ap(S.G, ap(S.B.xa3, KHOP.xa.nam)), khuyu: ap(S.G, ap(S.B.xa2, KHOP.xa.khuyu)) }; })`)(id, t);
}
function veMuiTen(g, x, y, ux, uy, dai) {                        // đuôi tại (x, y), mũi theo hướng (ux, uy)
  const dx = x + ux * dai, dy = y + uy * dai, px = -uy, py = ux;
  g.lineCap = 'round';
  g.strokeStyle = '#4a3420'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(dx, dy); g.stroke();
  g.fillStyle = '#55585c'; g.beginPath(); g.moveTo(dx + ux * 14, dy + uy * 14); g.lineTo(dx + px * 5, dy + py * 5); g.lineTo(dx - px * 5, dy - py * 5); g.fill();
  g.strokeStyle = '#a02000'; g.lineWidth = 2;
  for (const k of [1, -1]) { g.beginPath(); g.moveTo(x + ux * 16, y + uy * 16); g.lineTo(x - ux * 2 + px * 7 * k, y - uy * 2 + py * 7 * k); g.stroke(); }
}
function veCung(g, w, id, M, tt, ox, oy, s) {
  const man = q => [ox + q[0] * s, oy + q[1] * s], huong = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  g.save();
  for (const [lap, buong] of M.tenDs || M.muiTen || []) {
    if (tt >= lap && tt < buong) {                               // đang kéo: dây gập về tay, tên đặt trên dây
      const d = diemCung(w, id, tt), a = man(d.a), b = man(d.b), k = man(d.keo), u = huong(k, man(d.cam));
      g.strokeStyle = '#7d735c'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(...a); g.lineTo(...k); g.lineTo(...b); g.stroke();
      veMuiTen(g, k[0], k[1], u[0], u[1], Math.max(115, Math.hypot(...[0, 1].map(i => man(d.cam)[i] - k[i])) + 28));
    } else if (tt >= buong && tt < buong + .28) {                // tên bay thẳng theo hướng lúc buông
      const d = diemCung(w, id, buong - .004), k = man(d.keo), u = huong(k, man(d.cam)), di = (tt - buong) * 2600;
      const x = k[0] + u[0] * di, y = k[1] + u[1] * di;
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - u[0] * Math.min(di, 170), y - u[1] * Math.min(di, 170)); g.lineTo(x + u[0] * 40, y + u[1] * 40); g.stroke();
      veMuiTen(g, x, y, u[0], u[1], 120);
    }
  }
  for (const [tu, den] of M.tayDs || M.muiTay || []) if (tt >= tu && tt <= den) {     // mũi tên cầm trong tay sau, theo cẳng tay
    const d = diemCung(w, id, tt), k = man(d.keo), u = huong(man(d.khuyu), k);
    veMuiTen(g, k[0] - u[0] * 30, k[1] - u[1] * 30, u[0], u[1], 100);
  }
  g.restore();
}
