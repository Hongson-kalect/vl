// Bot đo trận tự điều khiển (the_gioi/122). Dán vào console trang tran_vo_hiep.html?dau, rồi gọi B5(số địch, kiểu, số trận) → % thắng.
// kiểu: bua (chỉ bấm đánh) · do (lùi đỡ khi địch ra đòn) · gioi (đỡ sát nhịp, né đòn vàng, dùng chiêu, gồng khi địch đỡ) · gong (chỉ gồng)
window.B5 = (n, kieu, tran) => {
  let thang = 0, buoc = 0; DAU.dung = true;
  for (let g = 0; g < tran; g++) {
    DAU.moi(n); let k = 0, gtu = -1; const giu = {}, CF = DAU.CF;
    const nhan = (p, co) => { if (!!giu[p] !== co) { giu[p] = co; DAU.bam(p, co); } };
    const tap = p => { DAU.bam(p, true); DAU.bam(p, false); };
    while (!DAU.xong && k < 7200) {
      const t = DAU.ta, P = DAU.P.filter(o => o.phe && !o.het), xa = o => Math.hypot(o.x - t.x, o.z - t.z);
      if (P.length) {
        const m = P.slice().sort((a, b) => xa(a) - xa(b))[0], d = xa(m);
        const toi = P.find(o => o.don && !o.don.da && xa(o) < o.don.C.tam + .3);
        let lui = null, neRa = false;
        if (toi && (kieu === 'do' || kieu === 'gioi')) {
          const con = toi.don.luc - DAU.gio;
          if (toi.don.vang) { if (kieu === 'gioi' && con < .15) neRa = true; } else if (kieu === 'do' || con < .16) lui = toi;
        }
        const h = { w: false, a: false, s: false, d: false };
        if (lui) { h.w = lui.z > t.z + .2; h.s = lui.z < t.z - .2; h.a = lui.x > t.x + .2; h.d = lui.x < t.x - .2; }
        else if (d > 1.7) { h.w = m.z < t.z - .3; h.s = m.z > t.z + .3; h.a = m.x < t.x - .3; h.d = m.x > t.x + .3; }
        for (const p in h) nhan(p, h[p]);
        if (kieu === 'gioi' && toi && toi.don.tu && !toi.don.vang && toi.don.luc - DAU.gio < .12 && Math.random() < .08) tap('gat');
        if (neRa && t.neHoi <= DAU.gio) tap('ne');
        if (gtu >= 0) { if ((k - gtu > 40 && d < 1.9) || k - gtu > 100 || (!t.gong && k - gtu > 3)) { DAU.bam('nhanh', false); gtu = -1; } }
        else if (!lui && k % 6 === 0) {
          let lam = false;
          if (kieu === 'gioi') {
            for (const [i, o] of ['c1', 'c2', 'c3'].entries()) { const K = CF.ky[t.chieu[i]]; if (t.hoi[o] <= 0 && d < (K.vo ? 2 : K.tam - .5) && Math.random() < (m.gong ? .9 : .25)) { tap(o); lam = true; break; } }
            if (!lam && m.do_ && d < 2 && Math.random() < .5) { DAU.bam('nhanh', true); gtu = k; lam = true; }
          }
          if (kieu === 'gong') { if (d < 2.5) { DAU.bam('nhanh', true); gtu = k; } lam = true; }
          if (!lam && d < 2.4) tap(Math.random() < .65 ? 'nhanh' : 'nang');
        }
      }
      DAU.buoc(1 / 60); k++;
    }
    if (DAU.xong && DAU.xong.thang) thang++;
    buoc += k;
    for (const p of ['w', 'a', 's', 'd', 'nhanh', 'nang']) DAU.bam(p, false);
  }
  B5.giay = +(buoc / tran / 60).toFixed(1);                                   // giây trung bình một trận
  return Math.round(100 * thang / tran);
};
