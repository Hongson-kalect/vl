/* NQ — người quen tìm tới người chơi (N14c–e, the_gioi/138 «Chốt N14a»). Nạp sau hen.js. Số đều tạm (NQ.CF).
   N14d (đáp ơn): NPC mang ơn người chơi (p.an ≥ anDap: ơn do TQ.an ghi khi người chơi giúp, hoặc xong việc họ nhờ ở nho_toi.js) tự tìm tới tạ ơn bằng quà (lời mời 'dap_on', xếp hàng ở HEN).
     Nhận quà → ân giảm anTra (đã đáp một phần), hảo cảm nhích lên; khéo từ chối → họ nể hơn (hảo cảm + ít). Mỗi người cách nhau cach tháng. Không thêm biến module: mọi bộ nhớ ở S.nq.
   N14c (lời nhờ loại mới, người chơi phải có nhà): 'xin_o_nho' (người không nhà / ngủ ngoài xin ở nhờ nhà người chơi: kho cơm −nhoKho mỗi tháng, hạn hanNho tháng, tối đa nhoMax người, có thể thấy của mà lấy),
     'xin_hau' (người túng xin làm hầu: vào ô hầu trống của nhà, công theo lương hầu, trả từ kho nhà như hầu thuê thường), 'vay_bac' (người túng vay vayLuong lương, hạn hanVay tháng; hạn tới không đủ thì gia hạn một lần, rồi quỵt: mất hảo cảm, kẻ tham mang tiếng vong ân).
   N14e (NPC mời người chơi, cùng nút, chủ có nhà đủ lương thực): 'moi_com' (một bữa: hồi tinh lực, kho chủ −comKho, hảo cảm +), 'moi_o' (người chơi đang ngủ ngoài: ở nhờ tháng này như phòng trọ, kho chủ −nhoKho; mỗi chủ cách coMoi tháng). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TIM || !window.NTD || typeof NPCS === 'undefined' || /[?&]nq=0(&|$)/.test(location.search)) return;
  const CF = { wCom: 0.4, wO: 0.35, hcMoi: 20, comKho: 0.5, hoiCom: 0.15, hcCom: 2, hcO: 3, coMoi: 4, wNho: 0.3, wHau: 0.25, wVay: 0.3, hcNho: 10, hcHau: 5, hcVay: 10, nhoMax: 2, hanNho: 3, nhoKho: 0.5, khoMin: 1, anNhan: 5, anO: 1.5, nghi: 3, vayLuong: 4, hanVay: 4, giaHan: 2, hcTra: 3, hcQuyt: -5, hcNoLai: -1, pTrom: 0.08, tagXau: 0.35, anDap: 15, cach: 4, w: 0.35, quaLuong: [0.4, 1.0], bacTran: 0.5, anTra: 8, hcNhan: 2, hcTu: 1, luongMin: 1.5 };
  const NQ = window.NQ = { CF };
  const D = () => S.nq || (S.nq = { dap: {} });
  const luong = p => window.NHQ ? NHQ.luong(p) : 10;
  const tag = (p, ...t) => t.reduce((a, x) => Math.max(a, (p.tag_w || {})[x] || 0), 0);
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  const hc = (p, d, l) => { if (!d) return; if (window.TP) TP.tang(p, d, l || 'nhan_qua'); else p.hc = (p.hc || 0) + d; if (window.QH && QH.gapNC) QH.gapNC(p); };
  // quà tạ ơn: theo lương và độ ơn, không quá bacTran số bạc họ có
  NQ.qua = p => Math.max(1, Math.min(Math.round((p.bac || 0) * CF.bacTran), Math.round(luong(p) * (CF.quaLuong[0] + (CF.quaLuong[1] - CF.quaLuong[0]) * Math.min(1, (p.an || 0) / 100)))));
  NQ.canDap = p => (p.an || 0) >= CF.anDap && (p.bac || 0) >= luong(p) * CF.luongMin && S.ngay - (D().dap[p.id] ?? -1e9) >= SU.MO(CF.cach);

  const t0 = NTD.them;
  NTD.them = function (p, w) {
    t0.apply(this, arguments);
    if (NQ.canDap(p)) w.dap_on = CF.w * ((p.an || 0) / 100) * (1 + tag(p, 'trong_nghia', 'nhan_tu', 'hao_phong'));
  };
  TIM.loiThem = Object.assign(TIM.loiThem || {}, {
    dap_on: (p, o) => { o.qua = NQ.qua(p);
      return [`${p.ten} tìm tới, chắp tay: «Ơn bạn lần trước ta chưa quên. Chút quà mọn ${o.qua} bạc, mong bạn nhận cho.»`, [opt('nhan', 'Nhận và cảm tạ', `+${o.qua} bạc`), opt('tu_choi', 'Khéo từ chối', 'không cần đền đáp')]]; }
  });
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, { dap_on: () => ((S.tag_w || {}).chinh_truc || 0) > 0.4 ? 'tu_choi' : 'nhan' });
  TIM.giaiThem = Object.assign(TIM.giaiThem || {}, {
    dap_on: (id, p, a) => {
      D().dap[p.id] = S.ngay;
      if (id !== 'nhan') { hc(p, CF.hcTu); return `Bạn khéo từ chối. ${p.ten} càng nể người trọng nghĩa như bạn.`; }
      const g = Math.min(a.qua || NQ.qua(p), Math.round(p.bac || 0)); p.bac = (p.bac || 0) - g; S.bac += g;
      p.an = Math.max(0, Math.round(((p.an || 0) - CF.anTra) * 10) / 10); hc(p, CF.hcNhan); if (window.TQ && TQ.capNhat) TQ.capNhat(p);
      return `Bạn nhận ${g} bạc ${p.ten} gửi tạ ơn. Hai bên đều nhẹ lòng.`;
    }
  });
  if (window.HEN && HEN.CF) { HEN.CF.trong.dap_on = 1.5; HEN.CF.tran.dap_on = 1; }

  // ---------- N14c ----------
  const nha = () => S.nhaO && S.gd && S.gd.nha ? S.gd.nha[S.nhaO] || null : null;
  const aff = p => typeof hcEff === 'function' ? hcEff(p) : (p.hc || 0) - (p.th || 0);
  const co = p => !!(p.nhaO && S.gd && S.gd.nha && S.gd.nha[p.nhaO]);   // NPC đã có nhà riêng
  const mocCach = (m, id, thang) => S.ngay - ((D()['c_' + m] || (D()['c_' + m] = {}))[id] ?? -1e9) >= SU.MO(thang);
  const danh = (m, id) => { (D()['c_' + m] || (D()['c_' + m] = {}))[id] = S.ngay; };
  const khachNC = () => NPCS.filter(p => !p.chet && !p.vo && p.oNho && p.oNho.c === 'nc');
  const vay = () => D().vay || (D().vay = []);
  const soVay = p => Math.max(5, Math.round(luong(p) * CF.vayLuong));
  const hop = (p, ...t) => tag(p, ...t) >= CF.tagXau;
  NQ.khach = khachNC;
  // ở nhờ nhà người chơi: gọi từ DEN.oNho mỗi tháng cho từng khách; true = tháng này vẫn ở
  NQ.anNC = p => {
    const h = nha(), t = TH.idx(), o = p.oNho;
    if (!h || !o || o.c !== 'nc' || p.chet || t - o.t >= CF.hanNho || p.node !== h.nut || (h.kho.an || 0) < CF.nhoKho) {
      if (h && S.node === h.nut && !p.chet) log(`${p.ten} dọn đi khỏi nhà bạn${(h.kho.an || 0) < CF.nhoKho ? ' (nhà hết lương thực)' : ''}.`, 'm'); return false; }
    h.kho.an = +(h.kho.an - CF.nhoKho).toFixed(2); (h.nho || (h.nho = [])).push(p.id);
    if (window.TQ && TQ.an) TQ.an(p, CF.anO, 'ở nhờ nhà bạn');
    if (window.NHO && NHO.tg(p, 'chinh_truc', 'trong_nghia', 'nhan_tu') < CF.tagXau && (p.bac || 0) < luong(p) * 3 && RNG.bam(['nq', t, 'trom', p.id].join('|')) < CF.pTrom) {   // khách túng nhìn thấy của: thò tay
      const g = Math.round((window.NHA && NHA.mang ? NHA.mang(S, S.node) : S.bac || 0) * 0.2); if (g > 0 && S.bac >= g) { S.bac -= g; p.bac = (p.bac || 0) + g; hc(p, -8, 'giup'); if (window.TNP && TNP.tieng) TNP.tieng(p, 'vong_an', p.node); delete p.oNho; p.nhoHet = t; log(`${p.ten} lấy mất ${g} bạc của bạn rồi bỏ đi.`, 'b'); return false; } }
    return true;
  };
  const t1 = NTD.them;
  NTD.them = function (p, w) {
    t1.apply(this, arguments);
    const h = nha(), a = aff(p); if (!h || p.vo || p.chet) return;
    if (!co(p) && !p.oNho && a >= CF.hcNho && (h.kho.an || 0) >= CF.khoMin && khachNC().length < CF.nhoMax && ((p.oDau === 'ngoai') || (p.bac || 0) < luong(p) * 3) && mocCach('xin', p.id, 3) && (p.nhoHet == null || TH.idx() - p.nhoHet >= 2))
      w.xin_o_nho = CF.wNho * (0.5 + a / 100);
    if (a >= CF.hcHau && p.gdinh == null && window.NHA && NHA.hauTrong && NHA.hauTrong(h) && (p.bac || 0) < SK.luong(p) * 3 && (!p.k || (p.nac || 1) <= 8) && mocCach('hau', p.id, 3)) w.xin_hau = CF.wHau;
    if (a >= CF.hcVay && (p.bac || 0) < luong(p) * 2 && S.bac >= soVay(p) && !vay().some(v => v.npc === p.id) && mocCach('vay', p.id, 4)) w.vay_bac = CF.wVay * (1 - 0.5 * tag(p, 'chinh_truc', 'tu_trong'));
  };
  const l1 = TIM.loiThem;
  TIM.loiThem = Object.assign(l1, {
    xin_o_nho: (p, o) => [`${p.ten} ngập ngừng: «Dạo này ta chưa có chỗ nào ngả lưng. Bạn cho ta nhờ nhà vài bữa được không?»`, [opt('nhan', 'Cho ở nhờ', `kho −${CF.nhoKho} phần/tháng · hạn ${CF.hanNho} tháng · tối đa ${CF.nhoMax} người`), opt('tu_choi', 'Từ chối')]],
    xin_hau: (p, o) => { const h = nha(), l = NHA.luong(p, 'hau', 1); o.luong = l; return [`${p.ten} xin vào nhà bạn làm người hầu: «Cho ta một việc làm, ăn ở tại nhà, công ${l} bạc mỗi tháng.»`, [opt('nhan', 'Nhận làm hầu', `công ${l} bạc/tháng · hầu đỡ việc cho cả nhà`), opt('tu_choi', 'Từ chối')]]; },
    vay_bac: (p, o) => { o.so = soVay(p); return [`${p.ten} mở lời: «Ta đang túng, cho ta vay ${o.so} bạc, ${CF.hanVay} tháng sau ta trả.»`, [opt('nhan', 'Cho vay', `−${o.so} bạc · hạn ${CF.hanVay} tháng`), opt('tu_choi', 'Từ chối')]]; }
  });
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, {
    xin_o_nho: () => 'nhan', xin_hau: () => 'nhan',
    vay_bac: () => ((S.tag_w || {}).hao_phong || 0) + ((S.tag_w || {}).nhan_tu || 0) > 0.4 ? 'nhan' : 'tu_choi'
  });
  const tc = (p, k) => { danh(k, p.id); return `Bạn từ chối. ${p.ten} ${aff(p) > 30 ? 'gật đầu, không giận' : 'lặng lẽ bỏ đi'}.`; };
  TIM.giaiThem = Object.assign(TIM.giaiThem || {}, {
    xin_o_nho: (id, p, a) => {
      danh('xin', p.id); if (id !== 'nhan') return tc(p, 'xin');
      const h = nha(); if (!h || khachNC().length >= CF.nhoMax) return 'Nhà bạn không còn chỗ.';
      p.oNho = { c: 'nc', t: TH.idx() }; p.node = h.nut; hc(p, 1, 'giup'); if (window.TQ && TQ.an) TQ.an(p, CF.anNhan, 'cho ở nhờ');
      return `${p.ten} dọn vào nhà bạn ở nhờ (hạn ${CF.hanNho} tháng).`;
    },
    xin_hau: (id, p, a) => {
      danh('hau', p.id); if (id !== 'nhan') return tc(p, 'hau');
      const h = nha(), k = h && NHA.hauTrong(h); if (!h || !k) return 'Nhà bạn không còn chỗ làm hầu.';
      NHA.thueTay(S.nhaO, h, k, p, 1); hc(p, 1, 'giup'); if (window.TQ && TQ.an) TQ.an(p, CF.anNhan, 'nhận làm hầu');
      return `${p.ten} nhận làm người hầu nhà bạn, công ${NHA.luong(p, k)} bạc mỗi tháng.`;
    },
    vay_bac: (id, p, a) => {
      danh('vay', p.id); if (id !== 'nhan') return tc(p, 'vay');
      const so = a.so || soVay(p); if (S.bac < so) return 'Bạn không đủ bạc cho vay.';
      S.bac -= so; p.bac = (p.bac || 0) + so; vay().push({ npc: p.id, so, han: S.ngay + SU.MO(CF.hanVay), lan: 0 }); hc(p, 2, 'giup');
      return `Bạn cho ${p.ten} vay ${so} bạc, hẹn ${CF.hanVay} tháng.`;
    }
  });
  if (window.HEN && HEN.CF) { Object.assign(HEN.CF.trong, { xin_o_nho: 2, xin_hau: 1.5, vay_bac: 2 }); Object.assign(HEN.CF.tran, { xin_o_nho: 1, xin_hau: 1, vay_bac: 1 }); }
  // mỗi tháng: đòi nợ tới hạn
  NQ.thang = () => {
    const L = vay(); for (const v of L.slice()) {
      const p = NPCS[v.npc], bo = () => L.splice(L.indexOf(v), 1);
      if (!p || p.chet) { bo(); log('Người vay bạc của bạn đã mất; món nợ coi như xoá.', 'm'); continue; }
      if (S.ngay < v.han) continue;
      const tra = Math.min(Math.max(0, Math.round(p.bac || 0)), v.so);
      if (tra >= v.so * 0.5) { p.bac -= tra; S.bac += tra; bo(); hc(p, tra >= v.so ? CF.hcTra : CF.hcNoLai, 'giup'); log(`${p.ten} trả bạn ${tra}/${v.so} bạc đã vay.`, tra >= v.so ? 'g' : 'm'); }
      else if (v.lan < 1) { v.lan++; v.han = S.ngay + SU.MO(CF.giaHan); log(`${p.ten} xin gia hạn nợ thêm ${CF.giaHan} tháng.`, 'm'); }
      else { bo(); hc(p, CF.hcQuyt, 'giup'); if (hop(p, 'tham', 'co_hoi') && window.TNP && TNP.tieng) TNP.tieng(p, 'vong_an', p.node); log(`${p.ten} quỵt món nợ ${v.so} bạc của bạn.`, 'b'); }
    }
  };
  if (window.TH && TH.thangQua) { const tq = TH.thangQua; TH.thangQua = function (ngam) { const r = tq.apply(this, arguments); if (!(ngam || (window.TG && TG.ngam))) NQ.thang(); return r; }; }
  // bảng nhà: khách ở nhờ + khoản cho vay
  if (window.NHA && NHA.html) { const h0 = NHA.html; NHA.html = function () {
    let r = h0.apply(this, arguments), k = khachNC(), v = vay();
    if (k.length) r += `<div class="m" style="margin-top:6px">Khách ở nhờ: ${k.map(p => p.ten).join(', ')}</div>`;
    if (v.length) r += `<div class="m" style="margin-top:6px">Cho vay: ${v.map(x => (NPCS[x.npc] || {}).ten + ' ' + x.so + ' bạc').join('; ')}</div>`;
    return r; }; }

  // ---------- N14e: NPC mời người chơi ----------
  const nhaC = p => window.DEN && DEN.nhaCua ? DEN.nhaCua(p) : null;
  const chanMoi = p => p.vo || p.chet || p.node !== S.node || !co(p) || aff(p) < CF.hcMoi || (window.DEN && DEN.CF && (((S.bond || {})[p.id + '>' + 'nc'] || {}).h || 0) > DEN.CF.hMax);
  const t2 = NTD.them;
  NTD.them = function (p, w) {
    t2.apply(this, arguments);
    if (chanMoi(p)) return; const h = nhaC(p); if (!h || h.nut !== S.node || (h.kho.an || 0) < CF.comKho + CF.khoMin) return;   // mời khi người chơi đang ở nút có nhà họ
    const k = 1 + tag(p, 'hao_phong', 'trong_nghia', 'nhan_tu');
    if (mocCach('moicom', p.id, CF.coMoi)) w.moi_com = CF.wCom * (aff(p) / 100) * k;
    const r = S.troThue, ngoai = window.NHA && NHA.choNC ? NHA.choNC() === 'ngoai' : false;
    if (ngoai && !(r && r.t === TH.idx()) && mocCach('moio', p.id, CF.coMoi)) w.moi_o = CF.wO * (aff(p) / 100) * k;
  };
  TIM.loiThem = Object.assign(TIM.loiThem, {
    moi_com: p => [`${p.ten} gọi bạn lại: «Đến giờ cơm rồi, vào nhà ta dùng bữa cho vui.»`, [opt('nhan', 'Nhận lời', 'hồi một ít tinh lực · thân hơn'), opt('tu_choi', 'Từ chối khéo')]],
    moi_o: p => [`${p.ten} thấy bạn chưa có chỗ nghỉ: «Tháng này cứ ngủ nhà ta, đừng ngủ ngoài đường.»`, [opt('nhan', 'Nhận ở nhờ', 'như thuê phòng trọ, không mất bạc'), opt('tu_choi', 'Từ chối khéo')]]
  });
  TIM.tuChonThem = Object.assign(TIM.tuChonThem, { moi_com: () => 'nhan', moi_o: () => 'nhan' });
  TIM.giaiThem = Object.assign(TIM.giaiThem, {
    moi_com: (id, p) => {
      danh('moicom', p.id); if (id !== 'nhan') return tc(p, 'moicom');
      const h = nhaC(p); if (!h || (h.kho.an || 0) < CF.comKho) return 'Nhà họ đã hết cơm.';
      h.kho.an = +(h.kho.an - CF.comKho).toFixed(2); const m = mx('tam_luc'); S.tam = Math.min(m, (S.tam || 0) + Math.round(m * CF.hoiCom)); hc(p, CF.hcCom, 'nhan_qua');
      return `Bạn dùng bữa cùng ${p.ten}, thấy khoẻ hơn.`;
    },
    moi_o: (id, p) => {
      danh('moio', p.id); if (id !== 'nhan') return tc(p, 'moio');
      const h = nhaC(p), t = TH.idx(); if (!h || (h.kho.an || 0) < CF.nhoKho) return 'Nhà họ đã hết lương thực.'; if (S.troThue && S.troThue.t === t) return 'Tháng này bạn đã có chỗ ngủ rồi.';
      h.kho.an = +(h.kho.an - CF.nhoKho).toFixed(2); S.troThue = { nha: p.nhaO, t, rieng: false, moi: p.id }; hc(p, CF.hcO, 'nhan_qua');
      return `Bạn ở nhờ nhà ${p.ten} tháng này.`;
    }
  });
  if (window.HEN && HEN.CF) { Object.assign(HEN.CF.trong, { moi_com: 1, moi_o: 1.5 }); Object.assign(HEN.CF.tran, { moi_com: 1, moi_o: 1 }); }
})();
