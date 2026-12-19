/* DEN — B7 «đến nhà nhau» (the_gioi/138 §B7). Nạp sau hen_nc.js. Tắt: ?den=0. Số tạm (DEN.CF).
   B7a: hàm nền, CHƯA đổi hành vi: nhà của một người, điều kiện chủ mời khách, liệt kê / đếm cặp đủ điều kiện.
   Chốt 2026-12-19: NPC↔NPC trước; tác dụng = ăn cơm khách + ở nhờ; cho khách trộm nhà chủ (B7f).
   Không giữ bảng nhớ trong biến module (khôi phục / nạp dựng NPC mới): mọi hàm tính lại từ S / NPCS. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.NHA || !window.GD || !window.QH || /[?&]den=0(&|$)/.test(location.search)) return;
  const CF = { aMoi: 50, hMax: 30, khoMin: 1, comKho: 0.5, anCom: 4, hanNho: 3, nhoKho: 0.5, anNho: 2, bucNho: 1.5, nghiNho: 2, gapMax: 3, pGap: 0.6, gioGap: 1, anGap: 2, hopXau: -0.3, hGap: 2, hPhanBoi: 20, aPhanBoi: 30, giaPhan: 20, giaAn: 20, thietLuong: 3, noAn: 4, phiPhong: 15 };   // tạm: ân chủ→khách ≥ aMoi và hận ≤ hMax thì được mời; quan hệ gần (REL) chỉ cần hận thấp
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
  // ---- B7h: cân nhắc lợi hại (bạc/tháng quy đổi, số tạm) ----
  // ---- B7h → CN (the_gioi/139 nhóm 3): chủ / khách cân nhắc qua module chung CN (cn_danh_muc.js: hd 'chu_cho_o', 'o_nho_npc'). Còn giữ như BỘ LỌC ỨNG VIÊN (hiệu năng): CF.aMoi / hMax trong DEN.moi.
  // chủ ước khách trộm nhà (tính cách + túng): dùng trong cân nhắc của chủ, không phải xúc xắc
  const uocTrom = khach => { const tg = window.NHO ? NHO.tg : () => 0, tuc = Math.max(0, Math.min(1, 1 - (khach.bac || 0) / (3 * SK.luong(khach)))); return Math.max(0, Math.min(0.8, 0.05 + 0.4 * tg(khach, 'tham', 'co_hoi', 'am_hiem') + 0.3 * tuc - 0.4 * tg(khach, 'chinh_truc', 'trong_nghia', 'nhan_tu'))); };
  const tong = r => ({ loi: r.loi, hai: r.hai, diem: r.diem });
  DEN.can = (chu, khach, nho) => {
    const h = DEN.nhaCua(chu), x = bond(chu.id, khach.id); if (!h) return null;
    return tong(CN.xet(chu, 'chu_cho_o', { aff: x ? x.a || 0 : 0, than: !!GAN[quan(chu.id, khach.id)], dl: chu.dl === khach.id, kho: h.kho.an, phan: CF.comKho, hauMat: nho && window.NHA && NHA.hauNho ? NHA.hauNho(h, 1).mat : 0, pTrom: uocTrom(khach) }));
  };
  DEN.chapNhan = (chu, khach, nho) => { const c = DEN.can(chu, khach, nho); if (!c) return false; if (c.loi >= c.hai) return true; dem('den_chu_tu'); return false; };
  // khách có muốn không: so ở nhờ nhà chủ với ngủ ngoài / thuê trọ (CN nhu 'cho_ngu'); diem = ở nhờ hơn phương án tốt nhất còn lại bao nhiêu
  DEN.muon = (khach, chu) => {
    const h = DEN.nhaCua(chu); if (!h) return null;
    const hauChia = window.NHA && NHA.hauNho ? NHA.hauNho(h, 1).loi * SK.luong(khach) * (NHA.CF2 ? NHA.CF2.giaTu || 4 : 4) : 0;
    const r = CN.quyet(khach, ['ngu_ngoai', 'thue_tro', 'o_nho_npc'], { chu: chu.id, hauChia, khoa: TH.idx() });
    const o = r.ban.find(b => b.id === 'o_nho_npc'), kh = r.ban.filter(b => b.id !== 'o_nho_npc' && b.diem != null).reduce((m, b) => Math.max(m, b.diem), -1e9);
    return { diem: o.diem - kh, dOnho: o.diem, loi: hauChia, hai: 0 };
  };
  DEN.moiCom = (chu, khach) => DEN.moi(chu, khach) && DEN.coCom(chu) && DEN.chapNhan(chu, khach, false);
  // khách ở nhờ chủ trong tháng này (S.gd.nha[h].nho: tính lại mỗi tháng, nằm trong S nên khôi phục đúng)
  DEN.khachNho = h => (h.nho || []).map(i => NPCS[i]).filter(q => song(q) && q.node === h.nut);
  DEN.nhaChu = p => { if (p.oNho && p.oNho.c === 'nc') return S.nhaO && S.gd && S.gd.nha ? S.gd.nha[S.nhaO] || null : null; const c = p.oNho && NPCS[p.oNho.c]; return c ? DEN.nhaCua(c) : null; };
  // ---- B7d: ở nhờ (nha_h2 choNgu gọi, trước nhà trọ) ----
  // chủ mở cửa theo nút (tính lại mỗi tháng trong choNgu, không giữ ở biến module)
  DEN.chuTai = () => { const m = {}; for (const h of Object.values((S.gd && S.gd.nha) || {})) h.nho = []; for (const q of NPCS) if (song(q) && DEN.nhaMo(q)) (m[q.node] || (m[q.node] = [])).push(q); return m; };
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
    const g = Math.round((window.NHA && NHA.mang ? NHA.mang(chu, h.nut) : chu.bac || 0) * 0.2); if (!(g > 0)) return false;   // món có thể lấy
    const t = TH.idx(), b0 = bond(khach.id, chu.id);
    if (CN.quyet(khach, CN.nhu('khach_o_nho'), { g, aff: b0 ? b0.a || 0 : 0, khoa: t }).id !== 'tho_tay') return false;   // khách cân nhắc: lợi lấy được ↔ nguy cơ lộ + lương tâm
    if (window.HQ && HQ.can('trom', khach, chu, h.nut) !== 'cho') { dem('den_trom_bo'); return false; }
    const x = bond(chu.id, khach.id), h0 = x ? x.h || 0 : 0;
    dem('den_trom'); XH.trom(khach, chu, h.nut, true);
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
    (h.nho || (h.nho = [])).push(p.id); dem('den_o_nho_thang'); DEN.gapNha(p, c); DEN.tromNha(p, c); return true;
  };
  // true: tháng này p ở nhờ nhà người nào đó (ghi p.oNho = { c: id chủ, t: tháng bắt đầu })
  DEN.oNho = (p, chuTai) => {
    const t = TH.idx(), o = p.oNho;
    if (o && o.c === 'nc') { if (window.NQ && NQ.anNC && NQ.anNC(p)) return true; delete p.oNho; p.nhoHet = t; dem('den_o_nho_het'); return false; }   // ở nhờ nhà người chơi (N14c): hết hạn / hết lương thì ra trọ
    if (o) {
      const c = NPCS[o.c];
      if (c && song(c) && t - o.t < CF.hanNho && c.node === p.node && DEN.moi(c, p) && DEN.coCom(c)) return anNho(p, c);
      delete p.oNho; p.nhoHet = t; dem('den_o_nho_het');
    }
    if (p.nhoHet != null && t - p.nhoHet < CF.nghiNho) return false;
    // ứng viên: chủ đồng ý (chapNhan) và khách thấy ở nhờ hơn ngủ ngoài / thuê trọ (CN) — không còn tung xu pXin
    const L = []; for (const c of (chuTai[p.node] || [])) { if (c === p || !DEN.moi(c, p) || !DEN.coCom(c) || !DEN.chapNhan(c, p, true)) continue; const m = DEN.muon(p, c); if (m && m.diem >= 0) L.push({ c, d: m.dOnho }); }
    if (!L.length) { return false; }
    L.sort((x, y) => y.d - x.d || ((bond(y.c.id, p.id) || {}).a || 0) - ((bond(x.c.id, p.id) || {}).a || 0) || x.c.id - y.c.id);
    for (let i = 0; i < L.length; i++) L[i] = L[i].c;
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
