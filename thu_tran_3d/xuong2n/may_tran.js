// MÁY ĐIỀU KHIỂN của trận 3D (the_gioi/181 Đ1 «Máy chung»): điều khiển được bất kì đấu thủ nào (p.dk 'may'), nhắm bất kì ai khác phe.
// Chỉ bấm những thứ người chơi cũng bấm được (LTR.ra, ne, luot, datDo, hướng đi p.mv); mức máy (LTR.CF.cap) chỉ đổi hành vi. Trí nhớ ở p.ai, là dữ liệu thuần:
// nhớ đòn đã xét bằng số của đòn (don.so), không giữ tham chiếu.
(() => {
  const L_ = (typeof window !== 'undefined' && window.LTR) || require('./luat_tran.js');
  const { CF, DT, rd, dai, huong, song, ke_, trongCung, trongKinh, quay, ranh, catDuoc, cauDon, ky, ra, ne, gat, luot, datDo, batGong, thaGong } = L_;
  const O = ['c1', 'c2', 'c3'];
  const benNgau = T => (rd(T) < .65 ? 'nhanh' : 'nang');
  const sanSang = (p, o) => { const C = ky(p, o).C; return p.hoi[o] <= 0 && p.nl >= C.nl; };
  const voiToi = (p, o, d) => { const C = ky(p, o).C; return d < (C.lao ? CF.luotXa : C.tam - .2); };

  // chọn mục tiêu: gần, chưa bị đồng đội vây; đang nhắm ai thì ưu tiên giữ. p.ai.ep = số thứ tự người bị chỉ định (lệnh từ ngoài)
  function chonMuc(T, p) {
    const S = p.ai, cu = T.P[p.muc], ep = S.ep !== undefined && T.P[S.ep];
    if (ep && song(ep) && ke_(p, ep)) { p.muc = S.ep; return ep; }
    if (cu && song(cu) && ke_(p, cu) && T.gio < (S.mucHan || 0)) return cu;
    let r = null, d = 1e9;
    for (const o of T.P) if (ke_(p, o) && song(o)) {
      const v = dai(p, o) + T.P.filter(b => b !== p && b.phe === p.phe && song(b) && b.muc === o.i).length * 1.2 - (o === cu && S.mucHan ? 1 : 0) - (o.muc === p.i ? .6 : 0) + .3 * rd(T);       // chút ngẫu nhiên: cách đều thì không luôn chọn người đứng trước trong danh sách
      if (v < d) { d = v; r = o; }
    }
    S.mucHan = T.gio + CF.may.doi; if (r) p.muc = r.i; return r;
  }
  const nhamToi = (o, p, them, goc) => o.don.C.khi ? trongKinh(o, p, o.don.C) : trongCung(o, p, o.don.C.tam + (o.don.C.lao ? CF.luotXa : them), o.don.C.cung + goc);
  // đòn đang ra nhắm vào mình, chạm sớm nhất, và máy đã kịp thấy
  function donToi(T, p, L) {
    let r = null;
    for (const o of T.P) if (ke_(p, o) && song(o) && o.don && !o.don.da && nhamToi(o, p, .4, 30) && (!r || o.don.luc < r.don.luc)) r = o;
    if (!r) return null;
    const S = p.ai; if (S.thaySo !== r.don.so) { S.thaySo = r.don.so; S.thayTu = r.don.bd + L.phanXa * (.8 + .4 * rd(T)); }
    return T.gio >= S.thayTu ? r : null;
  }
  const bat_ = (T, p, k) => ra(T, p, k, huong(p, T.P[p.muc]));

  const manh = (p, ds) => ds.sort((a, b) => sucChieu(p, b) - sucChieu(p, a))[0];
  const sucChieu = (p, k) => { const C = ky(p, k).C; return C.mau * (C.chuoi ? C.chuoi.length : C.nhieu ? 3 : 1); };
  // địch còn bận (loạng choạng, khựng, tê, đang thu đòn) thêm bao lâu; chiêu k có kịp chạm trong lúc đó không
  const ho_ = (T, o) => Math.max(o.khoa, o.ke - T.gio, o.don && o.don.da ? o.don.het - T.gio : 0);
  const kipHo = (T, p, o, k) => { const C = ky(p, k).C; return (C.ra || CF.ra[ky(p, k).vo] || .5) + (C.lao ? CF.chieuLao.gong : 0) < ho_(T, o) + CF.may.som; };
  // đối thủ cứ lùi đỡ (đã đỡ được của mình nhiều đòn): chiêu vàng (không đỡ được) thì tung ngay; chiêu xanh thôi ném vào thế đỡ, để dành lúc nó hở
  // (loạng choạng, khựng, đang thu đòn) hoặc Thế nó sắp cạn. Đánh thường vẫn dồn để Thế nó không hồi. Trả 1: chưa tới lúc · 2: đã ra chiêu
  function phaDo(T, p, o, d) {
    const co = O.filter(k => sanSang(p, k) && voiToi(p, k, d)), vang = co.find(k => ky(p, k).C.vang);
    if (vang) return bat_(T, p, vang) ? 2 : 1;
    const x = manh(p, co.filter(k => kipHo(T, p, o, k))) || (o.the <= CF.giao.theChieu * CF.doThe && manh(p, co));
    if (x) return bat_(T, p, x) ? 2 : 1;
    return 1;
  }

  function may(T, p) {
    let L = CF.cap[p.cap];
    const S = p.ai, gio = T.gio, nghi = () => L.nghi[0] + rd(T) * L.nghi[1]; S.nghi -= DT;
    const o = chonMuc(T, p); if (!o) return;
    if (o.do_ && p.don && o.doTu !== S.thayDo) { S.thayDo = o.doTu; S.biDo = Math.min(4, S.biDo + CF.may.thayDo); }                      // mình vung tay là nó giơ đỡ
    if (S.biDo < CF.may.biDo) S.pha = false; else if (!S.pha && gio > (S.phaHan || 0)) { S.phaHan = gio + CF.may.nhanDo; S.pha = rd(T) < L.phaDo; }     // nhận ra đối thủ cứ lùi đỡ
    if (S.pha) L = L.phaDoL;
    const de = donToi(T, p, L);                                            // người đang đánh tới (có thể không phải mục tiêu)
    const biDanh = !!de || (o.don && dai(p, o) < 3.6);
    const neRa = a => { const u = huong(a, p), b = S.ben; p.mv = [u[0] * .5 - u[1] * b, u[1] * .5 + u[0] * b]; const ok = ne(T, p); if (ok) S.nghi = .15; return ok; };   // bật chéo ra khỏi hướng đòn
    const giuDo = (a, giay) => { quay(p, huong(p, a)); datDo(T, p, true); S.nha = gio + giay; };
    if (gio < p.thuSau) {                                                  // vừa hết choáng: giữ đỡ ít nhất .6 s, lâu hơn nếu đang bị đánh
      if (p.thuSau - gio > .4 || biDanh) { giuDo(de || o, .1); return; }
      p.thuSau = 0;
    }
    if (p.do_ && (!biDanh || gio > S.nha)) datDo(T, p, false);
    // chiêu xanh nhắm vào mình: né (bỏ cả đòn đang đánh nếu đủ khôn) hoặc đỡ
    const q = de && de.don;
    if (q && q.tu && !q.vang && q.so !== S.thayChieu) {
      S.thayChieu = q.so; const r = rd(T), M = L.xanh;
      S.puC = CF.gat.bat && rd(T) < L.gat ? { a: de.i, luc: q.luc - .1, kieu: 'gat' } : r < M.ne ? { a: de.i, luc: q.luc - .14, kieu: 'ne' } : r < M.ne + M.do ? { a: de.i, luc: q.luc - .2, kieu: 'do' } : null;
    }
    if (S.puC) {
      const k = S.puC, a = T.P[k.a], con = a.don && a.don.tu && !a.don.da;  // chiêu đã hụt, bị ngắt thì thôi
      if (!con) S.puC = null;
      else {
        p.noi = p.tra = false;                                             // đang chờ đỡ / né chiêu: không ra thêm đòn
        if (gio >= k.luc) {
          if (k.kieu === 'gat') { S.puC = null; quay(p, huong(p, a)); if (gat(T, p)) return; }
          if (k.kieu === 'ne') { if ((!p.don || rd(T) < L.huyNe) && neRa(a)) { S.puC = null; return; } k.kieu = 'do'; }
          if (ranh(T, p) || catDuoc(T, p)) { S.puC = null; giuDo(a, .45); return; }
        }
        if (ranh(T, p)) { quay(p, huong(p, a)); return; }
      }
    }
    // đòn thường vừa chạm: nối luôn chiêu (địch đang đỡ thì ưu tiên chiêu vàng)
    const V = CF.may, n = p.don, d = dai(p, o), u = huong(p, o), tam = cauDon(p, 'nhanh').tam, tamNang = cauDon(p, 'nang').tam;
    if (n && !n.tu && n.da && n.so !== S.boiDon && !p.do_ && gio >= p.ke && p.khoa <= 0) {
      S.boiDon = n.so;
      if (gio >= (S.boiSau || 0) && rd(T) < L.boi) {
        const co = O.filter(k => sanSang(p, k) && voiToi(p, k, d)), k = ((o.do_ || S.biDo) && co.find(k => ky(p, k).C.vang)) || co[Math.floor(rd(T) * co.length)];
        if (k && bat_(T, p, k)) { S.nghi = nghi(); S.boiSau = gio + L.boiNghi; return; }
      }
    }
    if (p.gong) {                                                          // đang gồng: áp sát, đủ lâu thì thả
      const lau = gio - p.gong.tu; quay(p, u); if (d > 1.4) p.mv = u;
      if ((lau >= p.gong.du && d < 2.2) || lau > 1.8) { thaGong(T, p, u); S.nghi = nghi(); }
      return;
    }
    // địch loạng choạng: xông vào đánh dồn, chiêu nào kịp thì tung
    if (o.choangThe && !p.do_ && (ranh(T, p) || catDuoc(T, p))) {
      if (S.choang !== o.choangThe) { S.choang = o.choangThe; S.don = rd(T) < L.phat; }
      if (S.don) {
        const c = manh(p, O.filter(k => sanSang(p, k) && voiToi(p, k, d) && kipHo(T, p, o, k)));
        if (c && bat_(T, p, c)) return;
        if (d < tam + .1) { ra(T, p, benNgau(T), u); return; }
        if (ranh(T, p)) { quay(p, u); if (d > 3.2 && luot(T, p, u)) return; p.mv = u; return; }
      }
    }
    // sắp cạn Thế mà địch còn hơn: thôi đánh dồn, thôi giao thủ
    const yeu = p.the < V.sapCan && p.the < o.the;
    if (yeu && (p.noi || p.tra)) { if (S.giuSo !== T.soDon) { S.giuSo = T.soDon; S.giu = rd(T) < L.giuThe; } if (S.giu) p.noi = p.tra = false; }
    if (p.noi && catDuoc(T, p) && !p.do_) { if (d < tamNang + .1) ra(T, p, benNgau(T), u); else p.noi = false; return; }     // đang đà: nối nhát tiếp (ra() tự xoá `noi`)
    if (p.tra && ranh(T, p) && !p.do_) { p.tra = false; if (d < tamNang + .1) { ra(T, p, benNgau(T), u); return; } }
    if (p.don) S.vuaDanh = true;
    if (!ranh(T, p) || p.do_ || gio < p.luotDen) return;
    quay(p, u);
    if (o.don && o.don.da && o.don.so !== S.chop && d < tam + .5) { S.chop = o.don.so; if (rd(T) < L.phat) S.nghi = 0; }      // chộp lúc địch đang thu đòn
    // đòn thường, đòn vàng nhắm vào mình: chọn cách đáp một lần cho mỗi đòn
    if (q && (!q.tu || q.vang) && q.so !== S.thay) {
      S.thay = q.so; const r = rd(T), c = q.luc, M = q.gong ? { do: 0, dap: 0, ne: .6 } : q.vang ? { do: 0, dap: 0, ne: L.vang } : yeu && rd(T) < L.giuThe ? { do: L.do + L.dap, dap: 0, ne: L.ne } : L;
      S.pu = r < M.do ? { a: de.i, luc: c - .2, kieu: 'do' } : r < M.do + M.dap ? { a: de.i, luc: gio, kieu: 'dap' } : r < M.do + M.dap + M.ne ? { a: de.i, luc: c - .12, kieu: 'ne' } : null;
    }
    if (S.pu && gio >= S.pu.luc) {
      const k = S.pu, a = T.P[k.a]; S.pu = null;
      if (k.kieu === 'dap') { if (dai(p, a) < tam + .2 && ra(T, p, benNgau(T), huong(p, a))) S.nghi = .2; }      // đánh đáp: hai đòn gặp nhau thành giao thủ
      else if (k.kieu === 'do' || !neRa(a)) giuDo(a, .45);
      return;
    }
    if (o.gong && o.gong.tu !== S.thayGong && d < 2.8) {                   // địch gồng: phá bằng chiêu, không có thì né ra
      S.thayGong = o.gong.tu;
      if (rd(T) < L.pha) { const c = O.find(k => sanSang(p, k) && voiToi(p, k, d)); if (c) { bat_(T, p, c); S.nghi = nghi(); } else neRa(o); return; }
    }
    if ((S.doi -= DT) <= 0) { S.doi = .8 + rd(T) * 1.6; S.ben = rd(T) < .5 ? -1 : 1; }
    const ng = [-u[1] * S.ben, u[0] * S.ben];
    if (S.vuaDanh) { S.vuaDanh = false; if (d < 2.6 && rd(T) < L.luot && luot(T, p, [-u[0] + ng[0] * .5, -u[1] + ng[1] * .5])) { S.nghi = .45; return; } }   // đánh xong rút ra
    if (p.the < V.rut && d < 2.5 && rd(T) < DT * L.luot * 3 && luot(T, p, [-u[0], -u[1]])) return;
    if (d > 4 && rd(T) < DT * L.luot * 4) { luot(T, p, u); return; }       // xa quá: lướt áp vào
    const ban = T.P.filter(b => b.phe === p.phe && song(b)), dangDanh = ban.filter(b => b !== p && b.muc === p.muc && (b.don || b.gong)).length;
    const duocDanh = S.nghi <= 0 && dangDanh < (ban.length > 3 ? 2 : 1);   // cùng lúc chỉ một người ra đòn vào một mục tiêu (phe đông hơn 3: hai)
    if (p.the < V.thu) { if (d < V.cho) p.mv = [-u[0], -u[1]]; return; }
    if (!duocDanh) {                                                       // chờ lượt: đứng vòng ngoài, lượn quanh
      const lech = d - V.cho;
      p.mv = lech > .4 ? u : lech < -.4 ? [-u[0] + ng[0] * .4, -u[1] + ng[1] * .4] : [ng[0] * V.luon, ng[1] * V.luon];
      return;
    }
    // địch hở (loạng choạng, đang khựng, tê): không đỡ được, tung chiêu mạnh nhất với tới
    if (ho_(T, o) > 0 && rd(T) < L.phat) { const c = manh(p, O.filter(k => sanSang(p, k) && voiToi(p, k, d) && kipHo(T, p, o, k))); if (c) { bat_(T, p, c); S.nghi = nghi(); return; } }
    const pd = S.pha ? phaDo(T, p, o, d) : 0; if (pd > 1) { S.nghi = nghi(); return; }
    const co = O.filter(k => { const C = ky(p, k).C; return sanSang(p, k) && (C.lao ? d > 2.2 && d < CF.luotXa : d < C.tam - .4); });
    if (co.length && !pd && rd(T) < (d > tam - .3 ? DT * L.chieu * 4 : L.chieu)) { ra(T, p, (S.biDo && co.find(k => ky(p, k).C.vang)) || co[Math.floor(rd(T) * co.length)], u); S.nghi = nghi(); return; }
    if (d > tam - .3) { p.mv = [u[0] + ng[0] * .2, u[1] + ng[1] * .2]; return; }
    if (CF.gong.bat && rd(T) < L.gong && gio >= p.nghiTrang) { batGong(T, p, benNgau(T), CF.gong.day + rd(T) * .4); S.nghi = nghi(); return; }
    ra(T, p, benNgau(T), u); S.nghi = nghi();
  }
  L_.may = may;
  if (typeof module !== 'undefined') module.exports = L_;
})();
