// Vá nhóm B, C (chạy một lần trong trang xem_bo / combo: await suaBC() → { DONG }):
//  B. kiếm / đao / đoản: bổ dọc, chéo xuống, lùi chém, hất lên, chéo lên mỗi đòn một góc lưỡi riêng
//  C. găng: móc ngang, chỏ ngang vươn nắm đấm / khuỷu ra trước cho thấy lực
window.suaBC = async () => {
  const goc = (await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json())).DONG, DONG = {};
  // [au, af, hướng lưỡi] ở: hết lấy đà (null = giữ), lúc chạm, hết theo đà; them: chỉnh thân lúc chạm → theo đà
  const B = {
    bo:         [null,            [62, 40, 30],   [80, 60, 50]],
    cheo_xuong: [null,            [24, -8, -22],  [128, 98, 84]],
    hat:        [[112, 84, 62],   [40, 0, -62],   [-8, -48, -94]],
    cheo_len:   [[166, 138, 120], [28, 2, -16],   [-48, -98, -146]],
    lui_chem:   [null,            [40, 10, 0],    [66, 40, 24], { dx: -55, sp: -14 }],
  };
  const C = {                                       // mốc → số đè
    gd_moc_ngang: { .17: { au: 188, af: 150 }, .26: { au: 100, af: 20, ku: .8, kf: 1.15 }, .3: { au: 20, af: -22, ku: 1, kf: 1.35 }, .38: { au: 28, af: -70, ku: .85, kf: 1.1 } },
    gd_cho_ngang: { .18: { au: 194, af: 42 }, .3: { au: -2, af: -150, ku: 1.58 }, .4: { au: -6, af: -154, ku: 1.58 }, .5: { au: 2, af: -148, ku: 1.45 } },
  };
  const lay = id => { const M = goc[id] && JSON.parse(JSON.stringify(goc[id])); return M && !M.chinh_tay && !M.da_bc ? (M.da_bc = true, M) : null; };
  for (const tien of ['kd_', 'dao_', 'doan_']) for (const [ten, [A, K, F, them]] of Object.entries(B)) {
    const M = lay(tien + ten); if (!M) continue;
    const [m0, m1] = M.moc, cham = M.cham[0], dat = (p, [au, af, can]) => Object.assign(p, { au, af, sw: Math.max(-120, Math.min(-10, can - af)) });
    const sau = M.k.filter(m => m[0] > cham + .004 && m[0] <= m1 + .004);
    for (const [t, p] of M.k.slice(1, -1)) {
      if (A && Math.abs(t - m0) < .012) dat(p, A);
      if (Math.abs(t - cham) < .004) dat(p, K);
      const i = sau.findIndex(m => m[0] === t);
      if (i >= 0) { const u = sau.length === 1 ? 1 : .6 + .4 * i / (sau.length - 1); dat(p, K.map((v, j) => Math.round(v + (F[j] - v) * u))); }
      if (them && t >= cham - .004 && t <= m1 + .004) for (const c in them) p[c] = (p[c] || 0) + them[c];
    }
    DONG[tien + ten] = M;
  }
  for (const [id, bang] of Object.entries(C)) {
    const M = lay(id); if (!M) continue;
    for (const [t, p] of M.k) for (const [moc, de] of Object.entries(bang)) if (Math.abs(t - moc) < .006) Object.assign(p, de);
    DONG[id] = M;
  }
  // Lượt 2 (sau khi Opus kiểm): lùi chém lấy đà ngắn + ngả sau, chỏ ngang vặn người rõ, chéo xuống / chéo lên tách thêm
  const lay2 = id => { const M = DONG[id] || (goc[id] && JSON.parse(JSON.stringify(goc[id]))); return M && !M.chinh_tay && !M.da_bc2 ? (M.da_bc2 = true, DONG[id] = M) : null; };
  const o = (t, a) => Math.abs(t - a) < .006;
  for (const tien of ['kd_', 'dao_', 'doan_']) {
    let M = lay2(tien + 'lui_chem');
    if (M) { const [m0, m1] = M.moc, cham = M.cham[0];
      for (const [t, p] of M.k) {
        if (t > 0 && t < m0 - .012) Object.assign(p, { au: 232, af: 196 });
        if (o(t, m0)) Object.assign(p, { au: 272, af: 248 });
        if (t > m0 + .012 && t < cham - .012) Object.assign(p, { au: 322, af: 308 });
        if (t > m0 + .012 && t <= m1 + .004) { p.sp -= t >= cham - .004 ? 24 : 12; p.nx -= 70; }
      } }
    M = lay2(tien + 'cheo_xuong'); if (M) for (const [t, p] of M.k) if (o(t, M.cham[0])) Object.assign(p, { au: 30, af: 14, sw: -10 });
    M = lay2(tien + 'cheo_len'); if (M) for (const [t, p] of M.k) if (o(t, M.moc[1])) Object.assign(p, { au: -52, af: -108, sw: -118 });
  }
  const cho = lay2('gd_cho_ngang');
  if (cho) for (const [t, p] of cho.k) {
    if (o(t, .18) || o(t, .21)) { p.sp -= 15; p.dx -= 25; p.au += 8; }
    if (t > .29 && t < .51) { p.sp += 20; p.au -= 10; p.xx += 35; }
  }
  // Lùi chém: góc lúc chạm phải cộng 360 để tay đi vòng qua đầu ra trước, không quay ngược cả vòng
  for (const tien of ['kd_', 'dao_', 'doan_']) {
    const id = tien + 'lui_chem', M = DONG[id] || (goc[id] && JSON.parse(JSON.stringify(goc[id])));
    if (!M || M.chinh_tay) continue;
    for (const [t, p] of M.k) if (t >= M.cham[0] - .004 && t <= M.moc[1] + .004) { if (p.au < 180) p.au += 360; if (p.af < 180) p.af += 360; }
    DONG[id] = M;
  }
  return { DONG };
};
