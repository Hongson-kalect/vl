/* G10.3 (P7) Chế tác: luyện đan, rèn đúc (the_gioi/34 §2, §4, §5; 35; áp vào demo: the_gioi/81). Chốt người dùng 2026-11-28:
   - Màu vật: nguyên liệu gọi "giai" (Nhất … Ngũ giai), thành phẩm gọi màu; hiện bằng nền ô (he/hanh_trang.js giữ S.tuiMau).
   - Thành công p = 0,6 + 0,02 × (tư chất − tối thiểu), kẹp 0,5–0,95; thất bại KHÔNG ra sản phẩm, mất phụ liệu + nửa nguyên liệu chính.
   - Phạm vi: đan (hồi HP vào ô ngoại vật; đan rèn / đột phá = vật tiến trình cùng tên) + rèn vũ khí có ô vũ khí; pháp bảo rèn được nhưng chưa có tác dụng trận.
   - Công thức dải 1–2 mua ở Dược Các / Tiệm Rèn; lò theo tầng khu; NPC chế tác để sau.
   - Tất định (the_gioi/184 §3.8, đợt P0): thành / bại và màu băm theo (hạt ván, tháng, công thức, giai nguyên liệu chính, số mẻ trong tháng), không lấy dãy rnd().
   - Pháp bảo: đeo ở phap_bao.js (184 đợt P2). Món nào mọi công dụng còn chờ hệ trận mới thì ẩn (không bán công thức, không rèn): trường cho_tran trong phap_bao.json và cả nhóm hộ thân. ?pb=0 ẩn hết món mới.
   Số tạm ở CTC.CF (the_gioi/81 ghi "TẠM"). */
(function () {
  if (typeof S === 'undefined' || !window.HTR) return;
  const H = window.DATA_HE || {}, CT = H.cong_thuc || [], NLID = {}, BY = {}, SP = {};
  (H.nguyen_lieu || []).forEach(n => NLID[n.id] = n);
  CT.forEach(c => { BY[c.id] = c; SP[c.ten] = c; });
  const CF = {
    slChinh: 3, slPhu: 2,                      // lượng nguyên liệu mỗi mẻ (tạm)
    pGoc: 0.6, pMoi: 0.02, pMin: 0.5, pMax: 0.95,
    tamGio: 0.06, tlGio: 0.08,                 // tâm lực (đan) / thể lực (rèn) mỗi giờ, theo % tối đa
    len: 0.15, xuong: 0.15,                    // tung màu ±1
    tranLo: [null, 'tim', 'vang', 'do'],       // trần màu theo cấp lò
    tranNghe: [[85, 'do'], [65, 'vang'], [45, 'tim'], [25, 'xanh'], [0, 'trang']],
    tcThanh: 1, tcHong: 0.5,
    phiLo: cap => 2 * cap * cap,               // bạc / mẻ
    ctDaiMax: 2, ctGia: 0.6,                   // công thức mua được tới dải 2; giá = 0,6 × giá công pháp cùng dải
    vkCong: 0.25, vkDaiThap: 0.6,              // vũ khí: công × (1 + 0,25 × phát huy × 0,6^(dải thiếu))
    binhKhi: { con: 'gay' },
    akGia: 0.4, akLo: 5,                       // ám khí (105 §3): giá một cái = 0,4 × đan hồi HP cùng dải; tiệm rèn bán theo bó 5 (tạm)
    danGia: 3,                                 // đan rèn / đột phá: giá = 3 × đan hồi HP cùng dải
    // trò nhỏ khi chế tác (chốt 2026-12-30, mọi số tạm): rèn = M1 «Vòng sáng», đan = M3 «Giữ / nhả»; nấc trò theo dải món (dải 1, 2, từ 3)
    tro: { ren: { ma: 'M1', nac: [2, 3, 4] }, dan: { ma: 'M3', nac: [5, 6, 7] }, kSan: 0.3, kDu: 30 }   // độ chắc = kSan + phần còn lại × (tư chất − yêu cầu) / kDu
  };
  const CTC = window.CTC = { CF, BY, SP };
  const PB_TAT = typeof location !== 'undefined' && /[?&]pb=0(&|$)/.test(location.search), PB_CHO = new Set((((H.phap_bao || {}).loai) || []).filter(x => x.cho_tran).map(x => x.ma));
  CTC.an = c => !!c && (c.loai === 'phap_bao_ho_than' || PB_CHO.has(c.pb) || (PB_TAT && !!c.pb));
  const MAUS = HTR.MAUS, iM = m => MAUS.indexOf(m);
  const tenNL = id => (NLID[id] || {}).ten || id;
  const ngheTc = c => c.nghe === 'dan' ? 'dan' : 'ren_duc';
  const tc = c => { if (window.NV) NV.dam(); return (S.tc && S.tc[ngheTc(c)]) || 0; };
  const biet = () => (S.ct = S.ct || {});

  CTC.loai = ten => SP[ten] ? SP[ten].loai : null;
  CTC.laSp = ten => !!SP[ten];
  CTC.nacDung = ten => SP[ten] && SP[ten].loai === 'vu_khi' ? SP[ten].nac_toi_thieu_dung || SP[ten].nac_tu || 1 : 0;
  CTC.gia = (ten, mau) => { const c = SP[ten]; if (!c || !window.KTE) return 0; const l = c.loai; if (l === 'am_khi') return Math.max(1, Math.round(KTE.gia('dan_hoi_hp', c.dai, mau) * CF.akGia)); return /^dan_(ren|dot_pha)$/.test(l) ? KTE.gia('dan_hoi_hp', c.dai, mau) * CF.danGia : KTE.gia(l, c.dai, mau); };

  // ---- ám khí: vật phẩm tiêu hao đặt vào Slot (he/chien.js) ----
  CTC.amKhi = ten => { const c = SP[ten]; if (!c || c.loai !== 'am_khi') return null; const mau = HTR.mauTot(ten) || 'trang'; return { ten, hs: c.he_so_sat_thuong, tt: c.trang_thai_xau || [], nacDung: c.nac_toi_thieu_dung || c.nac_tu || 1, heSo: HTR.PH[mau] * Math.pow(CF.vkDaiThap, Math.max(0, dai(S.nac) - c.dai)), mau, con: (S.tui && S.tui[ten]) || 0 }; };
  CTC.amKhiDs = () => Object.keys(S.tui || {}).filter(k => SP[k] && SP[k].loai === 'am_khi' && S.tui[k] > 0);
  // tiệm rèn bán ám khí dải 1–2 theo bó
  CTC.hangAk = d => { if (CTC.shopNghe(d) !== 'ren') return []; const t = (NODE[S.node] || {}).tier || 'T4', dk = dai(window.KTE ? KTE.CF.tranNac[t] || 5 : 5); return CT.filter(c => c.loai === 'am_khi' && !c.khong_ban && c.dai <= Math.min(CF.ctDaiMax, dk)).sort((a, b) => a.dai - b.dai); };
  CTC.muaAk = ten => {
    if (!SP[ten] || SP[ten].loai !== 'am_khi') return false; if (!(S.tui[ten] > 0) && HTR.soO() >= HTR.sucChua()) { log('Túi đầy: dọn bớt trước khi mua.', 'b'); return false; }
    const g = CTC.gia(ten, 'trang') * CF.akLo, ly = window.KTE ? KTE.tra(g) : (S.bac < g ? `giá ${g} bạc` : (S.bac -= g, ''));
    if (ly) { log(`Không mua được ${ten}: ${ly}.`, 'b'); return false; }
    themVat(ten, CF.akLo, 'trang'); log(`Mua ${ten} x${CF.akLo} (${window.KTE ? KTE.nhanGia(g) : g + ' bạc'}).`, 'g'); return true;
  };

  // tiệm rèn bán binh khí màu trắng, dải 1–2 (cùng trần với ám khí, công thức); dải cao hơn ở bước 2.1
  CTC.hangVk = d => { if (CTC.shopNghe(d) !== 'ren') return []; const t = (NODE[S.node] || {}).tier || 'T4', dk = dai(window.KTE ? KTE.CF.tranNac[t] || 5 : 5); return CT.filter(c => c.loai === 'vu_khi' && !c.khong_ban && c.dai <= Math.min(CF.ctDaiMax, dk)).sort((a, b) => a.dai - b.dai); };
  CTC.muaVk = (ten, d) => {
    d = d || ddNay(); if (!CTC.hangVk(d).some(c => c.ten === ten)) return false;
    if (HTR.soO() >= HTR.sucChua()) { log('Túi đầy: dọn bớt trước khi mua.', 'b'); return false; }
    const g = CTC.gia(ten, 'trang'), nhan = window.KTE ? KTE.nhanGia(g, d) : g + ' bạc', ly = window.KTE ? KTE.tra(g, d) : (S.bac < g ? `giá ${g} bạc` : (S.bac -= g, ''));
    if (ly) { log(`Không mua được ${ten}: ${ly}.`, 'b'); return false; }
    themVat(ten, 1, 'trang'); log(`Mua ${ten} (${nhan}). Mở túi để cầm.`, 'g'); return true;
  };

  // ---- lò ----
  const RE_DAN = /(duoc_cac|dan_duoc|duoc_vien|dan_phong|lo_dan|hoa_luyen)/, RE_REN = /(tiem_ren|xuong_che_tac|lo_duc|lo_dung_nham|lo_ren)/, RE_LON = /(lo_dan_lon|lo_duc_chinh|lo_dung_nham|hoa_luyen)/;
  CTC.lo = d => {
    if (!d) return null; const nghe = ddRe(d, RE_DAN) ? 'dan' : ddRe(d, RE_REN) ? 'ren' : null; if (!nghe) return null;
    const tlc = /^dt:/.test(d.id) || (window.KTE && KTE.ddCH(d)), t = (NODE[S.node] || {}).tier || 'T4';
    const cap = tlc ? (ddRe(d, RE_LON) ? 3 : 2) : (['T4', 'T3', 'VY'].includes(t) ? 1 : 2);
    const nha = /của bạn/.test(d.ten || '');
    return { nghe, cap, nha, phi: nha ? 0 : CF.phiLo(cap), ten: nghe === 'dan' ? ['', 'Lò đan phàm', 'Lò đan linh', 'Lò đan bảo'][cap] : ['', 'Lò rèn phàm', 'Lò rèn linh', 'Lò rèn bảo'][cap] };
  };
  const ddNay = () => { try { return ddKhu().dia_diem.find(x => x.id === S.dd) || (window.KTE ? KTE.dd() : null); } catch (e) { return window.KTE ? KTE.dd() : null; } };
  CTC.tranNghe = c => { const v = tc(c); for (const [n, m] of CF.tranNghe) if (v >= n) return m; return 'trang'; };
  CTC.pThanh = c => Math.max(CF.pMin, Math.min(CF.pMax, CF.pGoc + CF.pMoi * (tc(c) - (c.tu_chat_nghe_toi_thieu || 0)) + (window.TRAN ? TRAN.cua(c.nghe === 'dan' ? 'nghe_dan' : 'nghe_ren') : 0)));

  // ---- công thức: mua ----
  CTC.shopNghe = d => d && (ddRe(d, /(duoc_cac|dan_duoc|duoc_vien)/) ? 'dan' : ddRe(d, /(tiem_ren|xuong_che_tac)/) ? 'ren' : null);
  CTC.giaCT = c => window.KTE ? Math.max(1, Math.round(KTE.gia('cong_phap', c.dai) * CF.ctGia)) : 30 * c.dai;
  CTC.hangCT = d => {
    const ng = CTC.shopNghe(d); if (!ng) return []; const t = (NODE[S.node] || {}).tier || 'T4', dk = dai(window.KTE ? KTE.CF.tranNac[t] || 5 : 5);
    return CT.filter(c => c.nghe === ng && !CTC.an(c) && c.dai <= Math.min(CF.ctDaiMax, dk)).sort((a, b) => a.dai - b.dai || a.loai.localeCompare(b.loai));
  };
  CTC.muaCT = id => {
    const c = BY[id]; if (!c || CTC.an(c) || biet()[id]) return false;
    const g = CTC.giaCT(c), ly = window.KTE ? KTE.tra(g) : (S.bac < g ? `giá ${g} bạc` : (S.bac -= g, ''));
    if (ly) { log(`Không mua được công thức «${c.ten}»: ${ly}.`, 'b'); return false; }
    biet()[id] = true; log(`Học công thức «${c.ten}» (${window.KTE ? KTE.nhanGia(g) : g + ' bạc'}).`, 'g'); if (typeof ddTroiGio === 'function') ddTroiGio(0.25); return true;
  };

  // ---- làm một mẻ ----
  const dem = (ten, mau) => mau ? (HTR.bk(ten)[mau] || 0) : (S.tui[ten] || 0);
  const cChinh = c => slCan(tenNL(c.nguyen_lieu_chinh), CF.slChinh, c.ten), cPhu = (c, id) => slCan(tenNL(id), CF.slPhu, c.ten + '|' + id);   // mỗi công thức một con số
  CTC.canChinh = cChinh; CTC.canPhu = cPhu;
  CTC.mauChinh = c => { const b = HTR.bk(tenNL(c.nguyen_lieu_chinh)); return MAUS.filter(m => (b[m] || 0) >= cChinh(c) - 1e-6); };
  CTC.chan = (c, lo, mau) => {
    const r = [];
    if (CTC.an(c)) r.push(LOI.t('pb.chua_mo'));
    if (!biet()[c.id]) r.push('chưa biết công thức');
    if (!lo || lo.nghe !== c.nghe) r.push(c.nghe === 'dan' ? 'cần lò đan' : 'cần lò rèn');
    else if (lo.cap < (c.co_so_cap || 1)) r.push(`cần lò cấp ${c.co_so_cap}`);
    if (tc(c) < (c.tu_chat_nghe_toi_thieu || 0)) r.push(`tư chất ${c.nghe === 'dan' ? 'luyện đan' : 'rèn đúc'} ${Math.floor(tc(c))}/${c.tu_chat_nghe_toi_thieu}`);
    if (mau ? dem(tenNL(c.nguyen_lieu_chinh), mau) < cChinh(c) - 1e-6 : !CTC.mauChinh(c).length) r.push(`thiếu ${tenNL(c.nguyen_lieu_chinh)} (cần ${slMon(tenNL(c.nguyen_lieu_chinh), cChinh(c))} cùng giai)`);
    (c.nguyen_lieu_phu || []).forEach(id => { if (dem(tenNL(id)) < cPhu(c, id) - 1e-6) r.push(`thiếu ${tenNL(id)} (cần ${slMon(tenNL(id), cPhu(c, id))})`); });
    if (window.TH && !TH.du(c.thoi_gian_gio || 2)) r.push(`tinh lực chưa đủ (cần ${Math.round(TH.chi(c.thoi_gian_gio || 2))})`);   // tiêu thật ở ddTroiGio
    return r;
  };
  CTC.tonSuc = c => 0;   // tinh lực tiêu qua ddTroiGio(thoi_gian_gio)
  const tenSp = c => c.ten;   // đan rèn / đột phá trùng tên vật tiến trình (thay_cho), vào thẳng đột phá
  // ---- gieo một mẻ: rèn món khác, hay cùng món bằng giai khác, không xê dịch kết quả mẻ này ----
  const thangNay = () => window.TH && TH.idx ? TH.idx() : Math.floor((S.ngay - 1) / 30);
  const soMe = k => { const th = thangNay(); if (!S.ctMe || S.ctMe.th !== th) S.ctMe = { th, c: {} }; return (S.ctMe.c[k] = (S.ctMe.c[k] || 0) + 1); };   // đếm mẻ trong tháng, nằm trong S nên lưu / nạp mang theo
  CTC.gieo = (id, mau, me) => { const k = ['che', window.NPC_SEED || 1, thangNay(), id, mau, me].join('|'); return [RNG.lechBam(k + '|thanh'), RNG.lechBam(k + '|mau')]; };
  // diem: độ khớp của trò nhỏ; không có (bot, ca kiểm, ?tro=0) thì thành / bại theo xác suất như cũ
  CTC.lam = (id, mau, diem) => {
    const c = BY[id], lo = CTC.lo(ddNay()); if (!c) return false;
    mau = mau || CTC.mauChinh(c).slice(-1)[0];
    const ly = CTC.chan(c, lo, mau); if (ly.length) { log(`Chưa ${c.nghe === 'dan' ? 'luyện' : 'rèn'} được «${c.ten}»: ${ly.join('; ')}.`, 'b'); return false; }
    if (HTR.soO() >= HTR.sucChua()) { log('Túi đầy: dọn bớt trước khi chế tác.', 'b'); return false; }
    if (lo.phi) { const l2 = window.KTE ? KTE.tra(lo.phi, ddNay()) : (S.bac < lo.phi ? 'không đủ bạc' : (S.bac -= lo.phi, '')); if (l2) { log(`Không thuê được lò: ${l2}.`, 'b'); return false; } }
    const me = soMe(id + '|' + mau), [u1, u2] = CTC.gieo(id, mau, me);
    const choi = diem != null, bac = choi ? TRO.bac(diem) : '', p = CTC.pThanh(c), ok = choi ? bac !== 'hong' : u1 < p, nl = tenNL(c.nguyen_lieu_chinh);
    (c.nguyen_lieu_phu || []).forEach(x => themVat(tenNL(x), -cPhu(c, x)));
    if (ok) {
      themVat(nl, -cChinh(c), mau);
      const tran = Math.min(iM(mau), iM(CF.tranLo[lo.cap]), iM(CTC.tranNghe(c)));
      const kv = ((S.khi_van || 50) - 50) / 500, r = u2;
      let m = tran; if (r < CF.len + kv) m = tran + 1; else if (r > 1 - CF.xuong) m = tran - 1;
      m = Math.max(0, Math.min(m, iM(CF.tranLo[lo.cap]), iM(CTC.tranNghe(c))));
      if (bac === 'vien') m = Math.min(m + 1, iM(CF.tranLo[lo.cap]), iM(CTC.tranNghe(c)));   // đánh tròn nhịp: hơn một màu, không vượt trần lò / tay nghề
      const mm = MAUS[m], n = c.nghe === 'dan' ? Math.max(1, Math.round((c.so_vien_moi_me || 1) * (1 + Math.max(0, tc(c) - (c.tu_chat_nghe_toi_thieu || 0)) / 100))) : c.so_cai_moi_me || 1;
      const vao = themVat(tenSp(c), n, mm);
      if (window.NV) NV.themTc(ngheTc(c), CF.tcThanh, 'chế tác');
      log(`${c.nghe === 'dan' ? 'Luyện' : 'Rèn'} thành ${tenSp(c)} (${HTR.TEN_MAU[mm]}) x${vao} — ${lo.ten}, ${c.thoi_gian_gio} giờ.`, 'g');
    } else {
      themVat(nl, -cChinh(c) / 2, mau);
      if (window.NV) NV.themTc(ngheTc(c), CF.tcHong, 'chế tác');
      log(`${c.nghe === 'dan' ? 'Luyện đan' : 'Rèn'} «${c.ten}» thất bại: hỏng hết phụ liệu và ${slMon(nl, cChinh(c) / 2)} ${nl}.`, 'b');
    }
    if (c.nghe !== 'dan') { if (window.TUH && TUH.them) TUH.them(0.5 * (c.thoi_gian_gio || 2), TUH.thanhNac(S.nac).filter(x => (TUH.CF.nghieng[x] || []).includes('STR'))); if (window.DP && DP.hanhDong) DP.hanhDong('ren'); }
    if (typeof ddTroiGio === 'function') ddTroiGio(c.thoi_gian_gio || 2);
    return ok;
  };

  // khoáng còn thiếu cho một công thức rèn: [tên, số miếng, giá]
  const tien = x => window.LO ? LO.tien(x) : x + ' bạc', tron = x => window.LO ? LO.tron(x) : x, soMieng = t => window.LO ? LO.so(t) : 1;
  CTC.thieuKhoang = c => window.SH && SH.chao ? [[c.nguyen_lieu_chinh, cChinh(c)]].concat((c.nguyen_lieu_phu || []).map(x => [x, cPhu(c, x)])).filter(([id]) => (NLID[id] || {}).nhom === 'khoang')
    .map(([id, n]) => { const t = tenNL(id), L = soMieng(t), so = Math.ceil((n - (S.tui[t] || 0)) * L - 1e-6); return so > 0 ? [t, so, tron(SH.chao('khoang', t).gia / L * so)] : null; }).filter(Boolean) : [];
  CTC.muaKhoang = id => { const c = BY[id]; if (!c) return false; CTC.thieuKhoang(c).forEach(([t, so]) => { const co = Math.min(so, Math.floor(SH.chao('khoang', t).con * (window.LO ? LO.so(t) : 1) + 1e-6)); SH.muaLe('khoang', co > 0 ? co : so, t); }); /* chợ thiếu thì mua phần đang có; hết hẳn thì gọi mua để báo */ return !CTC.thieuKhoang(c).length; };

  // ---- trò nhỏ ----
  CTC.coTro = c => !!(window.TRO && window.TROUI && window.LOI) && !/[?&](tro=0|bot=)/.test(location.search) && !!TRO.DS[CF.tro[c.nghe === 'dan' ? 'dan' : 'ren'].ma];
  CTC.doChac = c => CF.tro.kSan + (1 - CF.tro.kSan) * Math.max(0, Math.min(1, (tc(c) - (c.tu_chat_nghe_toi_thieu || 0)) / CF.tro.kDu));
  CTC.doKho = c => { const k = CTC.doChac(c); return LOI.t(k >= 0.8 ? 'ctc.kho.de' : k >= 0.5 ? 'ctc.kho.vua' : 'ctc.kho.kho'); };
  // bấm nút ở màn chế tác: thiếu điều kiện thì báo ngay (CTC.lam tự ghi), đủ thì vào trò; «Thôi» không mất gì
  CTC.batDau = (id, mau, xong) => {
    const c = BY[id], lo = CTC.lo(ddNay()), lam = d => { CTC.lam(id, mau, d); if (xong) xong(); };
    if (!c || !CTC.coTro(c) || CTC.chan(c, lo, mau).length || (lo.phi && (S.bac < lo.phi || (window.KTE && KTE.chan(ddNay())))) || HTR.soO() >= HTR.sucChua()) return lam();
    if (TROUI.dang) return;
    const ng = c.nghe === 'dan' ? 'dan' : 'ren', t = CF.tro[ng], n = ((S.ctMe && S.ctMe.th === thangNay() && S.ctMe.c[id + '|' + mau]) || 0) + 1;
    const de = TRO.taoDe(t.ma, ['che', window.NPC_SEED || 1, thangNay(), id, mau, n].join('|'), t.nac[Math.min(c.dai, 3) - 1], CTC.doChac(c), 'ng');
    TROUI.mo({ de, thu: true, ten: LOI.t('ctc.tro.' + ng, { ten: c.ten }), hd: LOI.t('ctc.tro.' + ng + '_hd'), xong: r => lam(r.diem), loi: () => lam() });
  };

  // ---- bán đồ chế tác ----
  CTC.ban = (ten, mau) => {
    if (!SP[ten] || !(HTR.bk(ten)[mau] > 0)) return false; const v = Math.max(1, Math.round(CTC.gia(ten, mau) * (window.KTE ? KTE.CF.thuMua : 0.5)));
    themVat(ten, -1, mau); S.bac += v; if (window.SH && SH.themLai) SH.themLai(v); log(`Bán ${ten} (${HTR.TEN_MAU[mau]}): +${v} bạc.`, 'g'); return true;
  };

  // ---- trận: đan hồi HP trong ô ngoại vật, vũ khí ----
  CTC.danTran = () => Object.keys(S.tui).filter(k => SP[k] && SP[k].loai === 'dan_hoi_hp');
  CTC.vatTran = ten => { const c = SP[ten]; if (!c || c.loai !== 'dan_hoi_hp') return null; const m = HTR.mauTot(ten) || 'trang'; return { hp: (c.tham_khao_pct_hp || 10) / 100 * HTR.PH[m], nc: 0 }; };
  CTC.vk = () => { const t = HTR.tb(); return t.vu_khi && SP[t.vu_khi] ? SP[t.vu_khi] : null; };
  CTC.hsVk = ky => {
    const w = CTC.vk(); if (!w || !ky || ky.loai !== 'vo_ki') return 1;
    const bk = CF.binhKhi[w.binh_khi] || w.binh_khi; if (ky.binh_khi !== bk || S.nac < (w.nac_toi_thieu_dung || 1)) return 1;
    const thieu = Math.max(0, dai(S.nac) - w.dai);
    return 1 + CF.vkCong * HTR.PH[HTR.tb().vu_khi_mau || 'trang'] * Math.pow(CF.vkDaiThap, thieu);
  };
  CTC.moTaVk = () => { const w = CTC.vk(); if (!w) return ''; const bk = CF.binhKhi[w.binh_khi] || w.binh_khi, ten = ((H.ky_nang_khung || {}).binh_khi || {})[bk] || bk; return `công +${Math.round((CTC.hsVk({ loai: 'vo_ki', binh_khi: bk }) - 1) * 100)}% khi đánh bằng võ kĩ ${String(ten).replace(/ \(mới\)/, '')}`; };

  // ---- hành động ở địa điểm ----
  if (typeof DD_ACT !== 'undefined') {
    const mo = (k, d) => { if (window.UI && UI.st) { UI.st[k] = { dd: d && d.id }; UI.mo ? UI.mo(k) : UI.ngan.mo(k); } };
    const lo = DD_ACT.find(x => x.k === 'lo');
    if (lo) Object.assign(lo, { ok: d => !!CTC.lo(d), label: d => { const l = CTC.lo(d); return l ? `${l.nghe === 'dan' ? 'Luyện đan' : 'Rèn đúc'} (${l.ten}${l.phi ? ', thuê ' + l.phi + ' bạc' : ''})` : 'Chế tác'; }, tip: 'Chọn công thức đã biết, bỏ nguyên liệu vào lò', gio: 0, run: d => mo('che', d) });
    else DD_ACT.push({ k: 'lo', ok: d => !!CTC.lo(d), label: 'Chế tác', tip: '', gio: 0, run: d => mo('che', d) });
    DD_ACT.push({ k: 'ct_mua', ok: d => !!CTC.shopNghe(d), label: d => CTC.shopNghe(d) === 'dan' ? 'Mua công thức luyện đan' : 'Mua công thức rèn đúc, ám khí', tip: 'Công thức dải 1–2; dải cao học ở thế lực / cơ duyên', gio: 0, run: d => mo('ct', d) });
    DD_ACT.push({ k: 'mua_vk', ok: d => CTC.hangVk(d).length > 0, label: 'Mua binh khí', tip: 'Binh khí dải 1–2 màu trắng; tốt hơn thì tự rèn hoặc tìm ngoài', gio: 0, run: d => mo('vk', d) });
    DD_ACT.push({ k: 'ban_sp', ok: d => ddRe(d, /(tiem_ren|lo_ren_nha|xuong_che_tac|duoc_cac|dan_duoc|phuong_thi|^cho_|tran_bao|hac_thi)/) && Object.keys(S.tui).some(k => SP[k]), label: 'Bán đồ chế tác', tip: 'Thu mua 50% giá theo màu', gio: 0, run: d => mo('bsp', d) });
  }

  // ---- giao diện ----
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hop = (inner, mau) => `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:${mau ? HTR.NEN[mau] : 'rgba(255,250,235,.5)'}">${inner}</div>`;
  const LOAI = { dan_hoi_hp: 'đan hồi HP (ô ngoại vật)', dan_ren: 'đan rèn luyện', dan_dot_pha: 'đan đột phá', vu_khi: 'vũ khí', am_khi: 'ám khí (đặt vào Slot)', phap_bao: 'pháp bảo', phap_bao_ho_than: 'pháp bảo hộ thân' };
  const tacDung = c => (window.PB && PB.cua(c.ten) ? PB.moTaCt(c.ten) : esc(c.tac_dung_base || ''));
  const nlDong = c => [[c.nguyen_lieu_chinh, cChinh(c), true]].concat((c.nguyen_lieu_phu || []).map(x => [x, cPhu(c, x)])).map(([id, n, chinh]) => { const t = tenNL(id), co = S.tui[t] || 0; return `<span style="${co >= n ? '' : 'color:#a33'}">${esc(t)}${chinh ? ' (chính)' : ''} ${slMon(t, co)}/${slMon(t, n)}</span>`; }).join(' · ');
  const gan = (nt, U) => {
    const ve = () => { render(); U.ngan.ve(); };
    nt.querySelectorAll('[data-ct-lam]').forEach(b => b.onclick = () => CTC.batDau(b.dataset.ctLam, b.dataset.mau, ve));
    nt.querySelectorAll('[data-ct-nl]').forEach(b => b.onclick = () => { CTC.muaKhoang(b.dataset.ctNl); ve(); });
    nt.querySelectorAll('[data-ct-mua]').forEach(b => b.onclick = () => { CTC.muaCT(b.dataset.ctMua); ve(); });
    nt.querySelectorAll('[data-vk-mua]').forEach(b => b.onclick = () => { CTC.muaVk(b.dataset.vkMua); ve(); });
    nt.querySelectorAll('[data-ak-mua]').forEach(b => b.onclick = () => { CTC.muaAk(b.dataset.akMua); ve(); });
    nt.querySelectorAll('[data-ct-ban]').forEach(b => b.onclick = () => { CTC.ban(b.dataset.ctBan, b.dataset.mau); ve(); });
  };
  CTC.dangKy = U => {
    const T = U.them = U.them || {};
    T.che = {
      tit: 'Chế tác',
      ve() {
        const lo = CTC.lo(ddNay()); if (!lo) return '<p class="m">Nơi này không có lò.</p>';
        const L = CT.filter(c => c.nghe === lo.nghe && biet()[c.id]), mau = c => CTC.mauChinh(c);
        let h = `<p class="m">${esc(lo.ten)} · trần màu ${HTR.TEN_MAU[CF.tranLo[lo.cap]]}${lo.phi ? ' · thuê ' + lo.phi + ' bạc / mẻ' : ' · lò nhà'}. Tư chất ${lo.nghe === 'dan' ? 'luyện đan' : 'rèn đúc'} ${Math.floor(tc({ nghe: lo.nghe }))}. ${lo.nghe === 'dan' ? `Tinh lực ${Math.round(S.tam)}` : `Tinh lực ${Math.round(S.tam)}`}.</p>`;
        if (!L.length) return h + `<p class="m">Bạn chưa biết công thức ${lo.nghe === 'dan' ? 'luyện đan' : 'rèn đúc'} nào: mua ở ${lo.nghe === 'dan' ? 'Dược Các' : 'Tiệm Rèn'}.</p>`;
        L.forEach(c => {
          const ly = CTC.chan(c, lo, null).filter(x => !/^thiếu|chưa đủ/.test(x)), ms = mau(c);
          const tk = lo.nghe === 'ren' && !CTC.an(c) ? CTC.thieuKhoang(c) : [], nutNL = tk.length ? `<div style="margin-top:4px"><button class="u-btn" data-ct-nl="${c.id}">Mua đủ khoáng · ${esc(tien(tron(tk.reduce((a, x) => a + x[2], 0))))}</button></div>` : '';
          h += hop(`<b>${esc(c.ten)}</b> <span class="m">${esc(LOAI[c.loai] || c.loai)} · dải ${c.dai} · ${c.thoi_gian_gio} giờ · ${CTC.coTro(c) ? CTC.doKho(c) : 'thành ' + Math.round(CTC.pThanh(c) * 100) + '%'} · tốn ${Math.round(window.TH && TH.chi ? TH.chi(c.thoi_gian_gio || 2) : 0)} tinh lực${c.so_vien_moi_me ? ' · ~' + c.so_vien_moi_me + ' viên' : ''}</span><div class="m">${tacDung(c)}</div><div class="m">${nlDong(c)}</div>` +
            (ly.length ? `<div class="m" style="color:#a33">${esc(ly.join('; '))}</div>` : `<div style="margin-top:4px;display:flex;gap:4px;flex-wrap:wrap">${ms.length ? ms.map(m => `<button class="u-btn" data-ct-lam="${c.id}" data-mau="${m}" style="background:${HTR.NEN[m]}">${c.nghe === 'dan' ? 'Luyện' : 'Rèn'} · ${esc(HTR.TEN_GIAI[m])}</button>`).join('') : `<span class="m">cần ${CF.slChinh} ${esc(tenNL(c.nguyen_lieu_chinh))} cùng giai</span>`}</div>`) + nutNL);
        });
        return h;
      },
      gan(nt) { gan(nt, U); }
    };
    T.ct = {
      tit: 'Công thức',
      ve() {
        const d = ddNay(), L = CTC.hangCT(d), ch = window.KTE ? KTE.chan(d) : '';
        let h = `<p class="m">Công thức dải 1–${CF.ctDaiMax} (trong tầm hàng của khu). Bạc ${S.bac}.${ch ? ' <b>Không bán: ' + esc(ch) + '.</b>' : ''}</p>`;
        const A = CTC.hangAk(d);
        if (A.length) { h += `<h3>Ám khí (bó ${CF.akLo}, đặt vào Slot ở Chuẩn bị trận)</h3>`; A.forEach(c => { const g = CTC.gia(c.ten, 'trang') * CF.akLo; h += hop(`<b>${esc(c.ten)}</b> <span class="m">dải ${c.dai} · ×${c.he_so_sat_thuong} · dùng từ nấc ${c.nac_toi_thieu_dung || c.nac_tu} · đang có ${S.tui[c.ten] || 0}</span><div style="margin-top:4px"><button class="u-btn" data-ak-mua="${esc(c.ten)}">Mua bó · ${esc(window.KTE ? KTE.nhanGia(g) : g + ' bạc')}</button></div>`); }); h += '<h3>Công thức</h3>'; }
        if (!L.length) return h + '<p class="m">Không có công thức để bán.</p>';
        L.forEach(c => { h += hop(`<b>${esc(c.ten)}</b> <span class="m">${esc(LOAI[c.loai] || c.loai)} · dải ${c.dai} · tư chất ≥ ${c.tu_chat_nghe_toi_thieu} · lò cấp ${c.co_so_cap}</span><div class="m">${tacDung(c)}</div><div class="m">Nguyên liệu: ${esc([tenNL(c.nguyen_lieu_chinh)].concat((c.nguyen_lieu_phu || []).map(tenNL)).join(', '))}</div><div style="margin-top:4px">${biet()[c.id] ? '<span class="m">Đã biết.</span>' : `<button class="u-btn" data-ct-mua="${c.id}">Mua · ${esc(window.KTE ? KTE.nhanGia(CTC.giaCT(c)) : CTC.giaCT(c) + ' bạc')}</button>`}</div>`); });
        return h;
      },
      gan(nt) { gan(nt, U); }
    };
    T.vk = {
      tit: 'Mua binh khí',
      ve() {
        const d = ddNay(), L = CTC.hangVk(d), ch = window.KTE ? KTE.chan(d) : ''; let dau = '';
        return `<p class="m">Bạc ${S.bac}. Túi ${HTR.soO()}/${HTR.sucChua()} ô.${ch ? ' <b>Không bán: ' + esc(ch) + '.</b>' : ''}</p>` + (L.map(c => { const n = c.nac_toi_thieu_dung || c.nac_tu || 1, h = c.dai !== dau ? `<h3>Dải ${c.dai}</h3>` : ''; dau = c.dai; return h + hop(`<b>${esc(c.ten)}</b> <span class="m">dùng từ nấc ${n}${S.nac < n ? ' (chưa đủ)' : ''} · đang có ${slTui(c.ten)}</span><div style="margin-top:4px"><button class="u-btn" data-vk-mua="${esc(c.ten)}"${ch ? ' disabled' : ''}>Mua · ${esc(window.KTE ? KTE.nhanGia(CTC.gia(c.ten, 'trang'), d) : CTC.gia(c.ten, 'trang') + ' bạc')}</button></div>`); }).join('') || '<p class="m">Nơi này không bán binh khí.</p>');
      },
      gan(nt) { gan(nt, U); }
    };
    T.bsp = {
      tit: 'Bán đồ chế tác',
      ve() {
        const rows = []; Object.keys(S.tui).filter(k => SP[k]).forEach(k => { const b = HTR.bk(k); MAUS.filter(m => b[m] > 0).forEach(m => rows.push(hop(`<b>${esc(k)}</b> <span class="m">${HTR.TEN_MAU[m]} · x${slMon(k, b[m])}</span> <button class="u-btn" data-ct-ban="${esc(k)}" data-mau="${m}">Bán 1 · ${Math.max(1, Math.round(CTC.gia(k, m) * (window.KTE ? KTE.CF.thuMua : 0.5)))} bạc</button>`, m))); });
        return rows.join('') || '<p class="m">Không có đồ chế tác trong túi.</p>';
      },
      gan(nt) { gan(nt, U); }
    };
  };
})();
