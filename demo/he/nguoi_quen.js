/* NQ — người quen tìm tới người chơi (N14c–e, the_gioi/138 «Chốt N14a»). Nạp sau hen.js và can_nhac.js. Số đều tạm (NQ.CF, CN.CF). Tắt: ?nq=0.
   ĐÃ ĐỔI SANG CÂN NHẮC (the_gioi/139, 2026-12-19): mỗi lời nhờ là một điểm lợi − hại (bạc quy đổi, CN.he khuếch đại theo tính cách, nhiễu tất định nhỏ);
   NPC chỉ tìm tới khi điểm dương, trọng số hàng đợi = CN.w(điểm). KHÔNG còn cổng hảo cảm / bạc cứng. Còn giữ (cơ học, không phải quyết định): người chơi có nhà, sức chứa
   (nhoMax khách, ô hầu trống, kho đủ cơm), hạn ở nhờ / nợ, cách nhau coMoi–cach tháng (chống dồn lời mời), kết quả thế giới (bị lộ khi thò tay: pLo).
   • dap_on: NPC mang ơn (p.an): muốn trả = ân × giá × tính cách (trọng nghĩa / nhân từ tăng, tham giảm), không quá phần bạc dư. Nhận quà → ân −anTra, hảo cảm +.
   • xin_o_nho: so 3 phương án (ngủ ngoài / thuê trọ / xin ở nhờ): hao tinh lực + rủi ro trộm ↔ phí trọ ↔ xấu hổ + mang ơn (nhân khả năng được nhận theo hảo cảm). Chọn ở nhờ khi nó hơn hẳn.
   • xin_hau: công + ăn ở (nhân độ túng) − tự ái (sĩ diện, tự trọng, khinh người) nhân khả năng được nhận.
   • vay_bac: số vay = 40 % phần thiếu so với 2 tháng chi tiêu; lợi = đỡ túng; hại = mang nợ (người trọng nghĩa / chính trực ngại hơn, kẻ tham / cơ hội ít ngại).
     Tới hạn: so «giữ lại» (kẻ tham tiếc hơn) với «giá phải trả khi quỵt» (tiếng, hận, hảo cảm, người trọng nghĩa chịu hơn): trả nếu giá ≥ giữ; không đủ sức thì gia hạn một lần rồi trả nốt phần có.
   • moi_com / moi_o: chủ nhà tính lợi (quý người chơi theo hảo cảm × trọng nghĩa / nhân từ; thương khi người chơi kiệt sức / không chỗ ngủ) − hại (cơm quý dần khi kho cạn, kẻ tham tiếc hơn).
   • Khách ở nhờ thò tay: lợi = số lấy được × độ túng; hại = nguy cơ lộ × (chỗ ở + hảo cảm) + giá lương tâm (chính trực / trọng nghĩa tăng, tham giảm). Bị lộ do thế giới (pLo). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TIM || !window.NTD || !window.CN || typeof NPCS === 'undefined' || /[?&]nq=0(&|$)/.test(location.search)) return;
  const CF = {
    anDap: 0, dapK: 8, duTru: 0.3, dapMin: 0.4, cach: 4, anTra: 8, hcNhan: 2, hcTu: 1,
    hanNho: 3, nhoMax: 2, nhoKho: 0.5, khoMin: 1, anNhan: 5, anO: 1.5, hcNhoXin: 1,
    haoNgoaiTL: 0.1, tromNgoaiBac: 0.075, xau: 0.6, on: 0.3, hauXau: 0.3, hauAn: 0.5,
    vayTiLe: 0.4, vayLoi: 0.6, vayHai: 0.3, vayXau: 0.2, hanVay: 4, giaHan: 2, hcTra: 3, hcQuyt: -5, hcNoLai: -1, phatNen: 0.9, giuTham: 0.8,
    comKho: 0.5, hoiCom: 0.15, thuong: 0.6, coMoi: 4, rongKho: 0.5, thoTay: 0.2, pLo: 0.6, daoDuc: 1.5, loChu: 2
  };
  const NQ = window.NQ = { CF };
  const D = () => S.nq || (S.nq = { dap: {} });
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  const hc = (p, d, l) => { if (!d) return; if (window.TP) TP.tang(p, d, l || 'nhan_qua'); else p.hc = (p.hc || 0) + d; if (window.QH && QH.gapNC) QH.gapNC(p); };
  const aff = p => typeof hcEff === 'function' ? hcEff(p) : (p.hc || 0) - (p.th || 0);
  const tg = CN.tg, he = CN.he, G = CN.G, Lg = CN.L;
  const nha = () => S.nhaO && S.gd && S.gd.nha ? S.gd.nha[S.nhaO] || null : null;
  const nhaC = p => window.DEN && DEN.nhaCua ? DEN.nhaCua(p) : null;
  const co = p => !!(p.nhaO && S.gd && S.gd.nha && S.gd.nha[p.nhaO]);   // NPC đã có nhà riêng
  const mocCach = (m, id, thang) => S.ngay - ((D()['c_' + m] || (D()['c_' + m] = {}))[id] ?? -1e9) >= SU.MO(thang);
  const danh = (m, id) => { (D()['c_' + m] || (D()['c_' + m] = {}))[id] = S.ngay; };
  const khachNC = () => NPCS.filter(p => !p.chet && !p.vo && p.oNho && p.oNho.c === 'nc');
  const vay = () => D().vay || (D().vay = []);
  const dk = (...k) => ['nq', TH.idx(), ...k].join('|');
  const pNhan = p => CN.kep(0.35 + aff(p) / 80, 0.05, 0.95);   // NPC ước người chơi nhận lời (hảo cảm)
  const thieu = p => Math.max(0, 2 * Lg(p) - (p.bac || 0));    // thiếu so với hai tháng chi tiêu
  const tuc = p => CN.kep(1 - (p.bac || 0) / (3 * Lg(p)), 0, 1);   // độ túng 0–1
  NQ.khach = khachNC; NQ.soVay = p => Math.max(5, Math.round(thieu(p) * CF.vayTiLe));

  // ---------- giá trị chung của chủ nhà khi đón khách ----------
  const quy = (chu, a) => (window.DEN ? DEN.CF.giaAn : 20) * (a / 100) * (1 + 2 * tg(chu, 'trong_nghia', 'nhan_tu'));
  const comGia = (chu, h, phan) => phan * (window.DEN ? DEN.CF.giaPhan : 20) * (1 + tg(chu, 'tham')) * (1 + CF.rongKho / Math.max(0.5, h.kho.an || 0));

  // ---------- N14d: đáp ơn ----------
  NQ.qua = p => { const muon = (p.an || 0) / 100 * G() * CF.dapK * he(p, ['trong_nghia', 'nhan_tu', 'hao_phong'], ['tham', 'nhat_gan']), kha = Math.max(0, (p.bac || 0) - Lg(p) * CF.duTru); return Math.round(Math.min(muon, kha)); };
  NQ.canDap = p => (p.an || 0) > CF.anDap && NQ.qua(p) >= G() * CF.dapMin && mocCach('dap', p.id, CF.cach);
  const t0 = NTD.them;
  NTD.them = function (p, w) {
    t0.apply(this, arguments);
    if (NQ.canDap(p)) { const x = CN.w(NQ.qua(p) + CN.nhieu(dk('dap', p.id), G() * 0.2)); if (x > 0) w.dap_on = x; }
  };

  // ---------- N14c: ba loại xin ----------
  // ở nhờ: so ngủ ngoài / thuê trọ / xin ở nhờ
  NQ.dxNho = p => {
    const g = G(), L = Lg(p), bac = p.bac || 0, pn = pNhan(p);
    const ngoai = -(CF.haoNgoaiTL * L + CF.tromNgoaiBac * bac), tro = bac >= 2 * g ? -g : null;
    const xau = g * CF.xau * he(p, ['hu_vinh', 'tu_trong'], ['tham', 'nhat_gan']), on = g * CF.on * he(p, ['trong_nghia', 'chinh_truc'], ['tham']);
    const nho = -(1 - pn) * xau - on + CN.nhieu(dk('nho', p.id), g * 0.2);
    return CN.chon([{ id: 'ngoai', diem: ngoai }, { id: 'tro', diem: tro }, { id: 'nho', diem: nho }]);
  };
  NQ.dxHau = p => {
    const cong = NHA.luong(p, 'hau', 1), g = G(), loi = (cong + g * CF.hauAn) * tuc(p), hai = CF.hauXau * cong * he(p, ['hu_vinh', 'tu_trong', 'khinh_nguoi'], ['tham']);
    return pNhan(p) * (loi - hai) + CN.nhieu(dk('hau', p.id), g * 0.2);
  };
  NQ.dxVay = p => {
    if (thieu(p) <= 0) return null; const so = NQ.soVay(p), g = G(), pn = pNhan(p);
    return pn * so * CF.vayLoi - so * CF.vayHai * he(p, ['trong_nghia', 'chinh_truc', 'hu_vinh'], ['tham', 'co_hoi']) - (1 - pn) * g * CF.vayXau + CN.nhieu(dk('vay', p.id), g * 0.2);
  };
  // người vay có định quỵt không (người cho vay ước theo tính cách + hảo cảm)
  NQ.pQuyt = p => CN.kep(0.1 + 0.6 * tg(p, 'tham', 'co_hoi', 'am_hiem') - 0.5 * tg(p, 'chinh_truc', 'trong_nghia') - aff(p) / 400, 0.02, 0.9);
  const t1 = NTD.them;
  NTD.them = function (p, w) {
    t1.apply(this, arguments);
    const h = nha(); if (!h || p.vo || p.chet) return;
    if (!co(p) && !p.oNho && (p.oDau === 'ngoai' || (p.bac || 0) < 2 * G()) && (h.kho.an || 0) >= CF.khoMin && khachNC().length < CF.nhoMax && mocCach('xin', p.id, 3) && (p.nhoHet == null || TH.idx() - p.nhoHet >= 2)) {
      const d = NQ.dxNho(p); if (d && d.id === 'nho') { const x = CN.w(d.hon); if (x > 0) w.xin_o_nho = x; } }
    if (p.gdinh == null && window.NHA && NHA.hauTrong && NHA.hauTrong(h) && (!p.k || (p.nac || 1) <= 8) && mocCach('hau', p.id, 3)) { const x = CN.w(NQ.dxHau(p)); if (x > 0) w.xin_hau = x; }
    if (!vay().some(v => v.npc === p.id) && mocCach('vay', p.id, 4) && S.bac >= NQ.soVay(p) * 1.2) { const d = NQ.dxVay(p); const x = d == null ? 0 : CN.w(d); if (x > 0) w.vay_bac = x; }
  };
  TIM.loiThem = Object.assign(TIM.loiThem, {
    dap_on: (p, o) => { o.qua = NQ.qua(p);
      return [`${p.ten} tìm tới, chắp tay: «Ơn bạn lần trước ta chưa quên. Chút quà mọn ${o.qua} bạc, mong bạn nhận cho.»`, [opt('nhan', 'Nhận và cảm tạ', `+${o.qua} bạc`), opt('tu_choi', 'Khéo từ chối', 'không cần đền đáp')]]; },
    xin_o_nho: (p, o) => [`${p.ten} ngập ngừng: «Dạo này ta chưa có chỗ nào ngả lưng. Bạn cho ta nhờ nhà vài bữa được không?»`, [opt('nhan', 'Cho ở nhờ', `kho −${CF.nhoKho} phần/tháng · hạn ${CF.hanNho} tháng · tối đa ${CF.nhoMax} người`), opt('tu_choi', 'Từ chối')]],
    xin_hau: (p, o) => { const l = NHA.luong(p, 'hau', 1); o.luong = l; return [`${p.ten} xin vào nhà bạn làm người hầu: «Cho ta một việc làm, ăn ở tại nhà, công ${l} bạc mỗi tháng.»`, [opt('nhan', 'Nhận làm hầu', `công ${l} bạc/tháng · hầu đỡ việc cho cả nhà`), opt('tu_choi', 'Từ chối')]]; },
    vay_bac: (p, o) => { o.so = NQ.soVay(p); return [`${p.ten} mở lời: «Ta đang túng, cho ta vay ${o.so} bạc, ${CF.hanVay} tháng sau ta trả.»`, [opt('nhan', 'Cho vay', `−${o.so} bạc · hạn ${CF.hanVay} tháng`), opt('tu_choi', 'Từ chối')]]; }
  });
  // người chơi mô phỏng cũng cân nhắc: cho vay theo lợi − hại, tính cách của chính họ (ở nhờ / hầu / mời: tạm nhận hết)
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, {
    dap_on: () => tg(S, 'chinh_truc') > 0.4 ? 'tu_choi' : 'nhan', xin_hau: () => 'nhan', xin_o_nho: () => 'nhan', moi_com: () => 'nhan', moi_o: () => 'nhan',
    vay_bac: () => { const p = NPCS[S.ay && S.ay.npc], so = S.ay && S.ay.so; if (!p) return 'tu_choi'; return so * 0.2 * he(S, ['nhan_tu', 'hao_phong', 'trong_nghia'], ['tham']) > so * NQ.pQuyt(p) ? 'nhan' : 'tu_choi'; }
  });
  const tc = (p, k) => { danh(k, p.id); return `Bạn từ chối. ${p.ten} ${aff(p) > 30 ? 'gật đầu, không giận' : 'lặng lẽ bỏ đi'}.`; };
  TIM.giaiThem = Object.assign(TIM.giaiThem || {}, {
    dap_on: (id, p, a) => {
      danh('dap', p.id);
      if (id !== 'nhan') { hc(p, CF.hcTu); return `Bạn khéo từ chối. ${p.ten} càng nể người trọng nghĩa như bạn.`; }
      const g = Math.min(a.qua || NQ.qua(p), Math.round(p.bac || 0)); p.bac = (p.bac || 0) - g; S.bac += g;
      p.an = Math.max(0, Math.round(((p.an || 0) - CF.anTra) * 10) / 10); hc(p, CF.hcNhan); if (window.TQ && TQ.capNhat) TQ.capNhat(p);
      return `Bạn nhận ${g} bạc ${p.ten} gửi tạ ơn. Hai bên đều nhẹ lòng.`;
    },
    xin_o_nho: (id, p) => {
      danh('xin', p.id); if (id !== 'nhan') return tc(p, 'xin');
      const h = nha(); if (!h || khachNC().length >= CF.nhoMax) return 'Nhà bạn không còn chỗ.';
      p.oNho = { c: 'nc', t: TH.idx() }; p.node = h.nut; hc(p, CF.hcNhoXin, 'giup'); if (window.TQ && TQ.an) TQ.an(p, CF.anNhan, 'cho ở nhờ');
      return `${p.ten} dọn vào nhà bạn ở nhờ (hạn ${CF.hanNho} tháng).`;
    },
    xin_hau: (id, p) => {
      danh('hau', p.id); if (id !== 'nhan') return tc(p, 'hau');
      const h = nha(), k = h && NHA.hauTrong(h); if (!h || !k) return 'Nhà bạn không còn chỗ làm hầu.';
      NHA.thueTay(S.nhaO, h, k, p, 1); hc(p, 1, 'giup'); if (window.TQ && TQ.an) TQ.an(p, CF.anNhan, 'nhận làm hầu');
      return `${p.ten} nhận làm người hầu nhà bạn, công ${NHA.luong(p, k)} bạc mỗi tháng.`;
    },
    vay_bac: (id, p, a) => {
      danh('vay', p.id); if (id !== 'nhan') return tc(p, 'vay');
      const so = a.so || NQ.soVay(p); if (S.bac < so) return 'Bạn không đủ bạc cho vay.';
      S.bac -= so; p.bac = (p.bac || 0) + so; vay().push({ npc: p.id, so, han: S.ngay + SU.MO(CF.hanVay), lan: 0 }); hc(p, 2, 'giup');
      return `Bạn cho ${p.ten} vay ${so} bạc, hẹn ${CF.hanVay} tháng.`;
    }
  });
  if (window.HEN && HEN.CF) { Object.assign(HEN.CF.trong, { dap_on: 1.5, xin_o_nho: 2, xin_hau: 1.5, vay_bac: 2, moi_com: 1, moi_o: 1.5 }); Object.assign(HEN.CF.tran, { dap_on: 1, xin_o_nho: 1, xin_hau: 1, vay_bac: 1, moi_com: 1, moi_o: 1 }); }

  // ---------- khách ở nhờ: mỗi tháng ăn cơm nhà, có thể thò tay ----------
  NQ.anNC = p => {
    const h = nha(), t = TH.idx(), o = p.oNho;
    if (!h || !o || o.c !== 'nc' || p.chet || t - o.t >= CF.hanNho || p.node !== h.nut || (h.kho.an || 0) < CF.nhoKho) {
      if (h && S.node === h.nut && !p.chet) log(`${p.ten} dọn đi khỏi nhà bạn${(h.kho.an || 0) < CF.nhoKho ? ' (nhà hết lương thực)' : ''}.`, 'm'); return false; }
    h.kho.an = +(h.kho.an - CF.nhoKho).toFixed(2); (h.nho || (h.nho = [])).push(p.id);
    if (window.TQ && TQ.an) TQ.an(p, CF.anO, 'ở nhờ nhà bạn');
    const g = Math.round((window.NHA && NHA.mang ? NHA.mang(S, S.node) : S.bac || 0) * CF.thoTay);
    if (g > 0 && S.bac >= g) {   // cân nhắc: lợi = số lấy (túng thì quý hơn); hại = nguy cơ lộ × (chỗ ở + hảo cảm + sổ tay chủ) + giá lương tâm
      const loi = g * (1 + tuc(p)), hai = CF.pLo * (G() * CF.loChu + Math.max(0, aff(p)) * 0.3 + g * 0.5) + g * CF.daoDuc * he(p, ['chinh_truc', 'trong_nghia', 'hu_vinh', 'nhan_tu'], ['tham', 'co_hoi']);
      if (loi - hai + CN.nhieu(dk('tho', p.id), g * 0.1) > 0) {
        S.bac -= g; p.bac = (p.bac || 0) + g; delete p.oNho; p.nhoHet = t; D().tho = (D().tho || 0) + 1;
        if (RNG.bam(dk('lo', p.id)) < CF.pLo) { hc(p, -8, 'giup'); if (window.TNP && TNP.tieng) TNP.tieng(p, 'vong_an', p.node); log(`${p.ten} lấy mất ${g} bạc của bạn rồi bỏ đi.`, 'b'); }
        else log(`Bạn thấy thiếu ${g} bạc; ${p.ten} đã dọn đi.`, 'b');
        return false; } }
    return true;
  };

  // ---------- nợ: tới hạn người vay tự cân nhắc trả hay giữ ----------
  NQ.thang = () => {
    const L = vay(); for (const v of L.slice()) {
      const p = NPCS[v.npc], bo = () => L.splice(L.indexOf(v), 1);
      if (!p || p.chet) { bo(); log('Người vay bạc của bạn đã mất; món nợ coi như xoá.', 'm'); continue; }
      if (S.ngay < v.han) continue;
      const can = Math.max(0, Math.round(p.bac || 0)), so = v.so;
      const giu = so * (1 + CF.giuTham * tg(p, 'tham', 'co_hoi')), phat = so * (CF.phatNen + 0.9 * tg(p, 'chinh_truc', 'trong_nghia') + 0.4 * tg(p, 'hu_vinh', 'tu_trong')) + Math.max(0, aff(p)) * 0.5 + CN.nhieu(dk('tra', p.id), so * 0.05);
      const muonTra = phat >= giu, tra = Math.min(can, so);
      if (muonTra && tra >= so * 0.5) { p.bac -= tra; S.bac += tra; bo(); hc(p, tra >= so ? CF.hcTra : CF.hcNoLai, 'giup'); log(`${p.ten} trả bạn ${tra}/${so} bạc đã vay.`, tra >= so ? 'g' : 'm'); }
      else if (muonTra && v.lan < 1) { v.lan++; v.han = S.ngay + SU.MO(CF.giaHan); log(`${p.ten} xin gia hạn nợ thêm ${CF.giaHan} tháng.`, 'm'); }
      else if (muonTra) { p.bac -= tra; S.bac += tra; bo(); hc(p, CF.hcNoLai, 'giup'); log(`${p.ten} chỉ trả được ${tra}/${so} bạc, xin lỗi bạn.`, 'm'); }
      else { bo(); hc(p, CF.hcQuyt, 'giup'); if (window.TNP && TNP.tieng) TNP.tieng(p, 'vong_an', p.node); D().quyt = (D().quyt || 0) + 1; log(`${p.ten} quỵt món nợ ${so} bạc của bạn.`, 'b'); }
    }
  };
  if (window.TH && TH.thangQua) { const tq = TH.thangQua; TH.thangQua = function (ngam) { const r = tq.apply(this, arguments); if (!(ngam || (window.TG && TG.ngam))) NQ.thang(); return r; }; }
  // bảng nhà: khách ở nhờ + khoản cho vay
  if (window.NHA && NHA.html) { const h0 = NHA.html; NHA.html = function () {
    let r = h0.apply(this, arguments), k = khachNC(), v = vay();
    if (k.length) r += `<div class="m" style="margin-top:6px">Khách ở nhờ: ${k.map(p => p.ten).join(', ')}</div>`;
    if (v.length) r += `<div class="m" style="margin-top:6px">Cho vay: ${v.map(x => (NPCS[x.npc] || {}).ten + ' ' + x.so + ' bạc').join('; ')}</div>`;
    return r; }; }

  // ---------- N14e: NPC mời người chơi (chủ nhà tự cân nhắc) ----------
  NQ.dxCom = p => { const h = nhaC(p); if (!h) return null; const a = aff(p), met = 1 - CN.kep((S.tam || 0) / mx('tam_luc'), 0, 1);
    return quy(p, a) + CF.thuong * G() * tg(p, 'nhan_tu') * met - comGia(p, h, CF.comKho) + CN.nhieu(dk('com', p.id), G() * 0.2); };
  NQ.dxO = p => { const h = nhaC(p); if (!h) return null; const a = aff(p);
    return quy(p, a) + G() * 0.8 * tg(p, 'nhan_tu', 'trong_nghia') - comGia(p, h, CF.nhoKho) - G() * 0.1 * (1 - CN.kep(a / 100, 0, 1)) + CN.nhieu(dk('o', p.id), G() * 0.2); };
  const t2 = NTD.them;
  NTD.them = function (p, w) {
    t2.apply(this, arguments);
    if (p.vo || p.chet || p.node !== S.node || !co(p)) return; const h = nhaC(p); if (!h || h.nut !== S.node || (h.kho.an || 0) < CF.comKho + CF.khoMin) return;   // chủ đứng ở nhà mình, kho đủ
    if (mocCach('moicom', p.id, CF.coMoi)) { const x = CN.w(NQ.dxCom(p)); if (x > 0) w.moi_com = x; }
    const r = S.troThue, ngoai = window.NHA && NHA.choNC ? NHA.choNC() === 'ngoai' : false;
    if (ngoai && !(r && r.t === TH.idx()) && mocCach('moio', p.id, CF.coMoi)) { const x = CN.w(NQ.dxO(p)); if (x > 0) w.moi_o = x; }
  };
  TIM.loiThem = Object.assign(TIM.loiThem, {
    moi_com: p => [`${p.ten} gọi bạn lại: «Đến giờ cơm rồi, vào nhà ta dùng bữa cho vui.»`, [opt('nhan', 'Nhận lời', 'hồi một ít tinh lực · thân hơn'), opt('tu_choi', 'Từ chối khéo')]],
    moi_o: p => [`${p.ten} thấy bạn chưa có chỗ nghỉ: «Tháng này cứ ngủ nhà ta, đừng ngủ ngoài đường.»`, [opt('nhan', 'Nhận ở nhờ', 'như thuê phòng trọ, không mất bạc'), opt('tu_choi', 'Từ chối khéo')]]
  });
  TIM.giaiThem = Object.assign(TIM.giaiThem, {
    moi_com: (id, p) => {
      danh('moicom', p.id); if (id !== 'nhan') return tc(p, 'moicom');
      const h = nhaC(p); if (!h || (h.kho.an || 0) < CF.comKho) return 'Nhà họ đã hết cơm.';
      h.kho.an = +(h.kho.an - CF.comKho).toFixed(2); const m = mx('tam_luc'); S.tam = Math.min(m, (S.tam || 0) + Math.round(m * CF.hoiCom)); hc(p, 2, 'nhan_qua');
      return `Bạn dùng bữa cùng ${p.ten}, thấy khoẻ hơn.`;
    },
    moi_o: (id, p) => {
      danh('moio', p.id); if (id !== 'nhan') return tc(p, 'moio');
      const h = nhaC(p), t = TH.idx(); if (!h || (h.kho.an || 0) < CF.nhoKho) return 'Nhà họ đã hết lương thực.'; if (S.troThue && S.troThue.t === t) return 'Tháng này bạn đã có chỗ ngủ rồi.';
      h.kho.an = +(h.kho.an - CF.nhoKho).toFixed(2); S.troThue = { nha: p.nhaO, t, rieng: false, moi: p.id }; hc(p, 3, 'nhan_qua');
      return `Bạn ở nhờ nhà ${p.ten} tháng này.`;
    }
  });
})();
