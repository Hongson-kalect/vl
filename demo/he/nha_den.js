/* DEN — B7 «đến nhà nhau» (the_gioi/138 §B7). Nạp sau hen_nc.js. Tắt: ?den=0. Số tạm (DEN.CF).
   B7a: hàm nền, CHƯA đổi hành vi: nhà của một người, điều kiện chủ mời khách, liệt kê / đếm cặp đủ điều kiện.
   Chốt 2026-12-19: NPC↔NPC trước; tác dụng = ăn cơm khách + ở nhờ; cho khách trộm nhà chủ (B7f).
   Không giữ bảng nhớ trong biến module (khôi phục / nạp dựng NPC mới): mọi hàm tính lại từ S / NPCS. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.NHA || !window.GD || !window.QH || /[?&]den=0(&|$)/.test(location.search)) return;
  const CF = { aMoi: 50, hMax: 30, khoMin: 1, comKho: 0.5, anCom: 4, hanNho: 3, nhoKho: 0.5, anNho: 2, bucNho: 1.5, nghiNho: 2, pXin: 0.5, gapMax: 3, pGap: 0.6, gioGap: 1, anGap: 2, hopXau: -0.3, hGap: 2, pTrom: 0.1, tagXau: 0.35, tagTot: 0.35, tungLuong: 8, hPhanBoi: 20, aPhanBoi: 30 };   // tạm: ân chủ→khách ≥ aMoi và hận ≤ hMax thì được mời; quan hệ gần (REL) chỉ cần hận thấp
  const DEN = window.DEN = { CF };
  const GAN = { dao_lu: 1, gia_dinh: 1, thay_tro: 1, ket_nghia: 1 };
  const song = q => q && !q.chet && !q.vo;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const bond = (a, b) => (S.bond || {})[a + '>' + b] || null;   // chỉ đọc (QH.cap sẽ tạo bond mới)
  const quan = (a, b) => REL[relKey(a, b)] || null;

  // nhà của p (hồ sơ nhà trong S.gd.nha); null nếu chưa có / nhà trống
  DEN.nhaCua = p => { const h = p && p.nhaO != null ? NHA.cua(p) : null; return h && h.ds.includes(p.id) ? h : null; };
  // nhà mà chủ có thể mở cửa: chủ sống ở đó, còn ở nút nhà (không vắng)
  DEN.nhaMo = chu => { const h = song(chu) ? DEN.nhaCua(chu) : null; return h && chu.node === h.nut && !(chu.di) ? h : null; };

  // chủ có mời khách vào nhà không (chỉ đọc, không tốn số ngẫu nhiên)
  DEN.moi = (chu, khach) => {
    if (!song(chu) || !song(khach) || chu === khach) return false;
    const h = DEN.nhaMo(chu); if (!h || h.ds.includes(khach.id)) return false;
    if ((khach.giam || 0) > S.ngay) return false;   // đang bị giam
    const x = bond(chu.id, khach.id), a = x ? x.a || 0 : 0, hn = x ? x.h || 0 : 0, r = quan(chu.id, khach.id);
    if (r === 'thu' || hn > CF.hMax) return false;
    return !!GAN[r] || a >= CF.aMoi;
  };
  // B7c: nhà còn lương đãi khách một bữa (kho.an: 1 phần = 1 tháng cơm nhà; bữa khách = comKho phần)
  DEN.coCom = chu => { const h = DEN.nhaCua(chu); return !!h && h.kho.an >= CF.comKho - 1e-9; };
  DEN.moiCom = (chu, khach) => DEN.moi(chu, khach) && DEN.coCom(chu);
  // ---- B7d: ở nhờ (nha_h2 choNgu gọi, trước nhà trọ) ----
  // chủ mở cửa theo nút (tính lại mỗi tháng trong choNgu, không giữ ở biến module)
  DEN.chuTai = () => { const m = {}; for (const q of NPCS) if (song(q) && DEN.nhaMo(q)) (m[q.node] || (m[q.node] = [])).push(q); return m; };
  // ---- B7e: khách ở nhà chủ thì gặp người trong nhà (vợ chồng, con ≥ 18, người ở chung) có mặt trong sổ chỗ ----
  // mỗi lần (một buổi hẹn tại nhà, hoặc một tháng ở nhờ): tối đa gapMax người nhà cùng nút, có giờ trùng ≥ gioGap, trúng hạt pGap;
  // hợp thì ân hai chiều +anGap×(0,5+0,5·hợp) (lần đầu = quen: tạo bond), không hợp (< hopXau) thì ân −1, hận +hGap
  DEN.gapNha = (khach, chu) => {
    const h = DEN.nhaCua(chu); if (!h) return 0; const t = TH.idx(); let n = 0;
    for (const i of h.ds) {
      if (n >= CF.gapMax) break; if (i === 'nc' || i === chu.id || i === khach.id) continue;
      const m = NPCS[i]; if (!song(m) || m.node !== h.nut) continue;
      if (window.SC && SC.gioDoi) { const g = SC.gioDoi(h.nut, khach, m); if (g != null && g < CF.gioGap) continue; }
      if (RNG.bam(['den', t, 'gap', khach.id, m.id].join('|')) >= CF.pGap) continue; n++;
      const quen = !bond(khach.id, m.id) && !bond(m.id, khach.id), hp = cl(2 * QH.hop(khach, m), -1, 1);
      for (const [x, y] of [[khach, m], [m, khach]]) { const z = QH.cap(x, y);
        if (hp >= CF.hopXau) z.a = cl((z.a || 0) + CF.anGap * (0.5 + 0.5 * hp), 0, 100); else { z.a = cl((z.a || 0) - 1, 0, 100); z.h = cl((z.h || 0) + CF.hGap, 0, 100); } }
      dem('den_gap'); if (quen) dem('den_quen'); if (hp < CF.hopXau) dem('den_khong_hop');
    }
    return n;
  };
  // ---- B7f: khách trộm nhà chủ (chốt 2026-12-19: cho trộm) ----
  // mỗi buổi hẹn tại nhà / mỗi tháng ở nhờ: khách túng (bạc < tungLuong × lương) hoặc tham mà nhà chủ giàu (NHA.giau ≥ 2), không phải người trọng nghĩa / chính trực / nhân từ,
  // trúng hạt pTrom (×1,3 nếu túng) → cân nhắc hậu quả (HQ.can) → dùng cơ chế trộm sẵn có (XH.trom). Nếu chủ phát hiện (hận chủ→khách tăng): thêm hận hPhanBoi, ân −aPhanBoi,
  // tiếng «vong ân» (TNP), khách mất chỗ ở nhờ. Chủ hận > hMax thì DEN.moi tự đóng cửa với khách.
  DEN.tromNha = (khach, chu) => {
    const h = DEN.nhaCua(chu); if (!h || !khach || !window.XH || !XH.trom || !window.NHO) return false;
    if (NHO.tg(khach, 'chinh_truc', 'trong_nghia', 'nhan_tu') >= CF.tagTot) return false;
    const tung = (khach.bac || 0) < SK.luong(khach) * CF.tungLuong, giau = window.NHA && NHA.giau ? NHA.giau(chu) : 1;
    if (!(tung || (NHO.tg(khach, 'tham', 'co_hoi') >= CF.tagXau && giau >= 2))) return false;
    const t = TH.idx(); if (RNG.bam(['den', t, 'trom', khach.id, chu.id].join('|')) >= CF.pTrom * (tung ? 1.3 : 1)) return false;
    if (window.HQ && HQ.can('trom', khach, chu, h.nut) !== 'cho') { dem('den_trom_bo'); return false; }
    const x = bond(chu.id, khach.id), h0 = x ? x.h || 0 : 0;
    dem('den_trom'); XH.trom(khach, chu, h.nut);
    const y = bond(chu.id, khach.id);
    if (y && (y.h || 0) > h0) {   // chủ biết / nghi: phụ lòng tin
      y.h = cl(y.h + CF.hPhanBoi, 0, 100); y.a = cl((y.a || 0) - CF.aPhanBoi, 0, 100); dem('den_trom_lo');
      if (window.TNP && TNP.tieng) TNP.tieng(khach, 'vong_an', h.nut);
      if (khach.oNho && khach.oNho.c === chu.id) { delete khach.oNho; khach.nhoHet = t; }
    }
    return true;
  };
  const anNho = (p, c) => {
    const h = DEN.nhaCua(c); h.kho.an = +(h.kho.an - CF.nhoKho).toFixed(2);
    const z = QH.cap(p, c); z.a = cl((z.a || 0) + CF.anNho, 0, 100);   // khách biết ơn chủ
    const x = bond(c.id, p.id); if (x) x.a = cl((x.a || 0) - CF.bucNho, 0, 100);   // ở lâu chủ bực dần → hết ân mời thì khách phải đi
    dem('den_o_nho_thang'); DEN.gapNha(p, c); DEN.tromNha(p, c); return true;
  };
  // true: tháng này p ở nhờ nhà người nào đó (ghi p.oNho = { c: id chủ, t: tháng bắt đầu })
  DEN.oNho = (p, chuTai) => {
    const t = TH.idx(), o = p.oNho;
    if (o) {
      const c = NPCS[o.c];
      if (c && song(c) && t - o.t < CF.hanNho && c.node === p.node && DEN.moi(c, p) && DEN.coCom(c)) return anNho(p, c);
      delete p.oNho; p.nhoHet = t; dem('den_o_nho_het');
    }
    if (p.nhoHet != null && t - p.nhoHet < CF.nghiNho) return false;
    const L = (chuTai[p.node] || []).filter(c => c !== p && DEN.moi(c, p) && DEN.coCom(c)); if (!L.length) return false;
    if (RNG.bam(['den', t, 'xin', p.id].join('|')) >= CF.pXin) return false;
    L.sort((x, y) => ((bond(y.id, p.id) || {}).a || 0) - ((bond(x.id, p.id) || {}).a || 0) || x.id - y.id);
    p.oNho = { c: L[0].id, t }; dem('den_o_nho'); return anNho(p, L[0]);
  };
  // lý do chính (để đo): quan hệ gần hay đủ ân
  DEN.kieu = (chu, khach) => { const r = quan(chu.id, khach.id); return GAN[r] ? r : 'an'; };

  // mọi cặp (chủ, khách) đang đủ điều kiện: một lượt quét sổ bond, chỉ đọc
  DEN.cap = () => {
    const kq = [], B = S.bond || {}, daCo = new Set();
    const xet = (x, y) => { const k = x + '>' + y; if (daCo.has(k)) return; daCo.add(k); const c = NPCS[x], g = NPCS[y]; if (c && g && DEN.moi(c, g)) kq.push({ chu: x, khach: y, h: c.nhaO, kieu: DEN.kieu(c, g) }); };
    for (const k in B) { const o = B[k]; if (!(o.a >= CF.aMoi)) continue; const i = k.indexOf('>'), x = +k.slice(0, i), y = +k.slice(i + 1); if (isNaN(x) || isNaN(y)) continue; xet(x, y); }
    for (const k in REL) { if (!GAN[REL[k]]) continue; const [x, y] = k.split('|').map(Number); xet(x, y); xet(y, x); }
    return kq;
  };
  // số liệu đo B7a
  DEN.dem = () => {
    const ds = DEN.cap(), kieu = {}, chu = new Set(), khach = new Set(); let coKho = 0, khachKhongNha = 0, khachCungNut = 0;
    for (const c of ds) { kieu[c.kieu] = (kieu[c.kieu] || 0) + 1; chu.add(c.chu); khach.add(c.khach); const P = NPCS[c.chu], K = NPCS[c.khach], h = DEN.nhaCua(P);
      if (h && h.kho.an >= CF.khoMin) coKho++; if (DEN.nhaCua(K) == null) khachKhongNha++; if (P.node === K.node) khachCungNut++; }
    const nhaCo = NPCS.filter(p => song(p) && DEN.nhaMo(p)).length;
    return { cap: ds.length, chu: chu.size, khach: khach.size, kieu, coKho, khachKhongNha, khachCungNut, nguoiMoCua: nhaCo, song: NPCS.filter(song).length };
  };
})();
