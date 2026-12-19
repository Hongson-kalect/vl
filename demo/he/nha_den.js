/* DEN — B7 «đến nhà nhau» (the_gioi/138 §B7). Nạp sau hen_nc.js. Tắt: ?den=0. Số tạm (DEN.CF).
   B7a: hàm nền, CHƯA đổi hành vi: nhà của một người, điều kiện chủ mời khách, liệt kê / đếm cặp đủ điều kiện.
   Chốt 2026-12-19: NPC↔NPC trước; tác dụng = ăn cơm khách + ở nhờ; cho khách trộm nhà chủ (B7f).
   Không giữ bảng nhớ trong biến module (khôi phục / nạp dựng NPC mới): mọi hàm tính lại từ S / NPCS. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.NHA || !window.GD || !window.QH || /[?&]den=0(&|$)/.test(location.search)) return;
  const CF = { aMoi: 50, hMax: 30, khoMin: 1, comKho: 0.5, anCom: 4 };   // tạm: ân chủ→khách ≥ aMoi và hận ≤ hMax thì được mời; quan hệ gần (REL) chỉ cần hận thấp
  const DEN = window.DEN = { CF };
  const GAN = { dao_lu: 1, gia_dinh: 1, thay_tro: 1, ket_nghia: 1 };
  const song = q => q && !q.chet && !q.vo;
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
