// BẢN THỬ (2026-12-09, chờ duyệt): áp kiểu chuyển động người dùng đã kéo ở Đi / Chạy / Đâm / Chém / Đấm sang động tác khác.
// Chỉ TẠO THÊM "<tên>_thu", không đụng bản gốc, không trang nào nạp sẵn: nạp tay sau xuong2_dong.js khi muốn xem.
(() => {
  const sao = o => JSON.parse(JSON.stringify(o));
  const tao = (ten, sua) => {
    if (!DONG[ten]) return;
    const D = sao(DONG[ten]); D.ten += ' (thử)'; D.an = true; delete D.sua;
    sua(D.k, D);
    DONG[ten + '_thu'] = D;
  };
  // sửa một mốc: lấy dáng đầy đủ rồi đè (mốc rỗng = dáng đứng, không được đụng)
  const moc = (k, i, f) => { const p = { ...khoa(k[i][1]) }; Object.assign(p, f(p)); k[i][1] = p; };

  // ---- 1. (Đi hùng hổ tay chéo bên: đã áp thẳng vào di_chuyen.js)

  // ---- 2. Lấy đà HẠ SÂU rồi bật (như Đâm): chân sau duỗi xa, chống mũi; đùi chân sau co lại, ống dài ra (hướng ra ngoài mặt hình)
  const sau = (p, lui, ny, na) => ({ nx: Math.max(120, p.nx - lui), ny, na });
  const KIEU = {
    da1: p => ({ dy: Math.min(230, p.dy + 100), dx: p.dx - 35, ...sau(p, 190, 1122, 80), nk1: .86, nk2: 1.1 }),
    da2: p => ({ dy: Math.min(255, p.dy + 170), dx: p.dx - 55, ...sau(p, 290, 1124, 86), nk1: .8, nk2: 1.16 }),
    bat: p => ({ dy: p.dy + 70, dx: p.dx + 40, ...sau(p, 150, 1035, 80) }),
    theo: p => ({ dy: p.dy + 35, dx: p.dx + 28, ...sau(p, 60, 1090, 58) }),
    lang: p => sau(p, 40, 1108, 47),
    dap: p => ({ dy: Math.min(300, p.dy + 170), ...sau(p, 260, 1116, 89), nk1: .8, nk2: 1.18 }),
    dap2: p => ({ dy: Math.min(260, p.dy + 100), ...sau(p, 220, 1118, 88), nk1: .85, nk2: 1.14 }),
  };
  const LUN = {
    chem: { 1: 'da1', 2: 'da2', 3: 'bat', 4: 'theo', 5: 'lang' },
    truy_phong: { 1: 'da1', 2: 'da2', 3: 'bat', 4: 'theo' },
    phi_hong: { 1: 'da1', 2: 'da2', 7: 'dap', 8: 'dap2' },
    linh_xa: { 1: 'da1', 2: 'da2', 3: 'bat', 9: 'da1', 10: 'bat', 11: 'theo', 12: 'lang' },
    bat_tien: { 1: 'da1', 2: 'da2', 6: 'dap2', 7: 'dap' },
  };

  // ---- 3. Tay tự do đối trọng (như Bổ): kiếm giơ cao thì tay kia buông; bổ xuống thì hất ra sau. Tay vung ra sau rộng thì co bắp.
  const doiTrong = k => {
    let vuaGio = false;
    for (let i = 1; i < k.length - 1; i++) {
      const p = khoa(k[i][1]);
      if (p.au < -45) { vuaGio = true; moc(k, i, () => ({ bu: 87, bf: -25 })); }
      else if (vuaGio && p.au > 5 && p.au < 80) moc(k, i, () => ({ bu: 136, bf: 50 }));
      else vuaGio = false;
      if (p.au >= 185) moc(k, i, () => ({ ku: .82 }));
    }
  };
  for (const ten of ['chem', 'truy_phong', 'phi_hong', 'linh_xa', 'bat_tien', 'tam_tai']) {
    tao(ten, k => {
      for (const [i, kieu] of Object.entries(LUN[ten] || {})) if (k[i]) moc(k, +i, KIEU[kieu]);
      doiTrong(k);
    });
  }

  // ---- 4. Cổ tay TRỄ lúc lấy đà (như Chém): binh khí nặng còn lật trong lúc khựng
  for (const ten of ['dm_dao_don0', 'dm_dao_don1', 'dm_dao_don2', 'dm_chuy_don0', 'dm_chuy_don1', 'dm_chuy_don2']) {
    tao(ten, (k, D) => {
      const KHUNG = .08, giu = sao(k[1]);
      moc(k, 1, p => ({ sw: p.sw - 70 }));
      giu[0] += KHUNG; giu[1] = { ...khoa(giu[1]) };
      for (let i = 2; i < k.length; i++) k[i][0] = Math.round((k[i][0] + KHUNG) * 1000) / 1000;
      k.splice(2, 0, giu);
      if (D.cham !== undefined) D.cham = [].concat(D.cham).map(c => c + KHUNG);
    });
  }
})();
