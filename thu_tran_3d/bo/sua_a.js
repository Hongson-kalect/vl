// Vá sau khi sinh (chạy trong trang xem_bo: await suaA(w) → { DONG, bao }):
//  1. đòn đâm kiếm / đao / đoản / găng: mốc hết theo đà giật tay về 40% (chạm và theo đà không còn y hệt)
//  2. mũi vũ khí không được lọt dưới sàn: xoay cổ tay nâng mũi ở các khung gần đó
window.suaA = async w => {
  const goc = (await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json())).DONG;
  const DAT = w.eval('DAT'), DONG = {}, bao = { dam: [], san: [], conLot: [] };
  const mui = w.eval(`((id, p) => { const vk = DONG[id].vk; NV.vuKhi = vk; const S = NV.tinh(p, 0), nam = KHOP.gan.cam, V = vk && VU_KHI[vk];
    const L = V ? V.mui - V.tam[0] : KIEM.mui - KIEM.tam[0];       // xương 'kiem' đã gồm cỡ vẽ và độ co hình
    return ap(S.G, ap(S.B.kiem, [nam[0] + L, nam[1]]))[1]; })`);
  const nap = (id, M) => { w.M_ = JSON.stringify(M); w.eval(`DONG['${id}'] = JSON.parse(window.M_)`); };
  for (const id of ['kd_dam_giua', 'kd_dam_cao', 'kd_dam_thap', 'dao_dam_giua', 'doan_dam_cao', 'doan_dam_giua', 'doan_dam_thap', 'gd_dam_truoc', 'gd_dam_sau', 'gd_dam_thap']) {
    const M = JSON.parse(JSON.stringify(goc[id] || null)); if (!M || M.chinh_tay || M.da_giat) continue;
    const i = M.k.findIndex(m => Math.abs(m[0] - M.moc[1]) < .02); if (i < 2) continue;
    const p = M.k[i][1], d = M.k[0][1];
    for (const c of ['au', 'af', 'bu', 'bf']) if (typeof p[c] === 'number' && typeof d[c] === 'number') p[c] = Math.round(p[c] + (d[c] - p[c]) * .4);
    M.da_giat = true; DONG[id] = M; bao.dam.push(id);
  }
  { const M = JSON.parse(JSON.stringify(goc.gd_dam_truoc));      // đấm tay trước: thu nắm đấm rõ hơn
    const i = M.k.findIndex(m => Math.abs(m[0] - M.moc[1]) < .02);
    if (!M.chinh_tay && !M.da_giat2 && i > 1) { const p = M.k[i][1], d = M.k[0][1]; for (const c of ['au', 'af', 'bu', 'bf']) p[c] = Math.round(p[c] + (d[c] - p[c]) * .6); p.dx = (p.dx || 0) - 30; M.da_giat2 = true; DONG.gd_dam_truoc = M; } }
  const ids = Object.keys(goc).filter(k => /^(kd|dao|doan|gay|thuong|chuy)_/.test(k) && goc[k].moc && !goc[k].nen && !goc[k].chinh_tay);
  for (const id of ids) {
    const M = JSON.parse(JSON.stringify(DONG[id] || goc[id])), T = M.k.at(-1)[0]; nap(id, M);
    const lot = () => { const ra = []; for (let t = 0; t <= T; t += 1 / 60) if (mui(id, w.eval(`tuThe('${id}', ${t})`)) > DAT + 4) ra.push(t); return ra; };
    let xau = lot(); if (!xau.length) continue;
    for (let vong = 0; vong < 24 && xau.length; vong++) {
      const sua = new Set();
      for (const t of xau) { let i = M.k.findIndex(m => m[0] >= t); if (i < 0) i = M.k.length - 1; sua.add(i); sua.add(Math.max(0, i - 1)); }
      for (const i of sua) if (i > 0 && i < M.k.length - 1) { const p = M.k[i][1]; if (mui(id, p) > DAT - 45) { const s = p.sw ?? -72; p.sw = [Math.max(-120, s - 4), Math.min(-10, s + 4), s].sort((a, b) => mui(id, { ...p, sw: a }) - mui(id, { ...p, sw: b }))[0]; if (vong > 5 && mui(id, p) > DAT - 6) p.ngan = Math.max(.3, (p.ngan ?? 1) - .06); } }     // xoay cổ tay chiều nâng mũi; chưa đủ thì co hình (cán chĩa chéo vào trong)
      nap(id, M); xau = lot();
    }
    DONG[id] = M; (xau.length ? bao.conLot : bao.san).push(id);
  }
  return { DONG, bao };
};
