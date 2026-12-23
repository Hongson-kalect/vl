/* G8.1 Thân phận (A#53 V28; the_gioi/28 §2, §5, §7.2, §7.5).
   - Thân phận = "người này là ai trong xã hội"; tách khỏi tính cách. NPC: p.tp (TCG.thanPhan, G2.2).
     Người chơi: xuất thân (xuat_than.json / nghe_than_phan) + thân phận theo lĩnh vực thế lực đã gia nhập
     (bản cũ: làm bổ khoái → quan lại, quy phục → sơn tặc; demo dùng cùng bảng linh_vuc_than_phan như NPC) + võ nhân theo cảnh giới THỂ HIỆN.
   - tagRel (−1…+1, cộng các cặp rồi kẹp): hảo cảm người chơi ↔ NPC thay đổi ×(1 ± 0,25×rel) (tăng ×(1+), giảm/thù ×(1−));
     lan truyền sang người thân cận của NPC ×(1 + 0,3×rel giữa hai NPC).
   - tagFx (28 §7.2): chỉ áp chỗ demo có cơ chế: mua/bán nguyên liệu (buyMul, sellMul, tradeWatch), mua thuốc (potMul).
     Chưa có cơ chế trong demo: vay (loan, loanRate), bán tin (watchInfo, infoPrice, thiện chí +0,4×rel), rèn mua vũ khí (weaponMul), kho (hold), intel.
   - Tắt để đo: ?notags=1 hoặc TP.CF.tat = true. */
(function () {
  if (!window.DATA_HE) return;
  const D = DATA_HE.tinh_cach;
  const CF = {
    tat: /[?&]notags=1/.test(location.search),
    ten: { khat_cai: 'Khất cái', thuong_nhan: 'Thương nhân', cong_tu: 'Công tử', phu_quy: 'Phú quý', thu_cong: 'Thợ thủ công', binh_dan: 'Bình dân', vo_nhan: 'Võ nhân', quan_lai: 'Quan lại', y_gia: 'Y gia', giang_ho: 'Giang hồ', son_tac: 'Sơn tặc', tai_mat: 'Tai mắt', vo_danh: 'Vô danh',
      quan_nhan: 'Quân nhân', tang_nhan: 'Tăng nhân', dao_si: 'Đạo sĩ', ma_dao: 'Ma đạo', sat_thu: 'Sát thủ', doc_su: 'Độc sư', tho_san: 'Thợ săn', thuyen_nhan: 'Dân sông biển', hai_tac: 'Hải tặc', nho_si: 'Nho sĩ', hoang_toc: 'Hoàng tộc', lang_nhan: 'Lãng nhân', co_quan_su: 'Cơ quan sư' },
    voNhanNac: 5,            // tạm: bản cũ "cảnh giới 3 (Vô phẩm) trở lên tự có" → demo từ Nội Tức (nấc 5)
    hHc: 0.25, hLan: 0.3,    // A#53
    nguongHien: 0.3,         // |rel| từ mức này mới hiện "hợp / khắc thân phận" (tạm)
    an: ['sat_thu', 'tai_mat', 'ma_dao', 'doc_su'],   // 28 §7.5: thân phận kín, chỉ thấy khi đủ quen (TCG.thay().du) — tạm
    // 13 thân phận cũ: số V28 (game/data.js tagFx/tagRel). 13 thân phận mới (28 §5): số TẠM dịch từ lời "hợp / kỵ".
    fx: {
      khat_cai: { watchInfo: 0.4, infoPrice: 1.15, intel: 1.4, tradeWatch: 0.7, loan: -9999 },
      thuong_nhan: { buyMul: 0.92, sellMul: 1.04, hold: 30, tradeWatch: 0.7, loan: 190, loanRate: 0.02, potMul: 0.92 },
      cong_tu: { loan: 300, loanRate: 0.01 }, phu_quy: { loan: 150 },
      thu_cong: { weaponMul: 0.8 }, y_gia: { potMul: 0.85 }, quan_lai: { watchInfo: 0.7 },
      tai_mat: { infoPrice: 1.25, intel: 1.3 }, vo_danh: { tradeWatch: 0.8, watchInfo: 0.8 }
    },
    rel: {
      'khat_cai|khat_cai': 1, 'khat_cai|tai_mat': 0.5, 'khat_cai|quan_lai': -0.6, 'khat_cai|thuong_nhan': -0.3, 'khat_cai|phu_quy': -0.4, 'khat_cai|y_gia': 0.3, 'khat_cai|binh_dan': 0.2, 'khat_cai|giang_ho': 0.1,
      'thuong_nhan|thuong_nhan': 0.7, 'thuong_nhan|phu_quy': 0.5, 'thuong_nhan|quan_lai': 0.3, 'thuong_nhan|giang_ho': -0.4, 'thuong_nhan|tai_mat': 0.3, 'thuong_nhan|cong_tu': 0.4, 'thuong_nhan|son_tac': -0.5,
      'cong_tu|phu_quy': 0.8, 'cong_tu|quan_lai': 0.5, 'cong_tu|giang_ho': -0.5, 'cong_tu|son_tac': -0.3,
      'phu_quy|quan_lai': 0.3, 'phu_quy|phu_quy': 0.5, 'phu_quy|giang_ho': -0.3,
      'thu_cong|vo_nhan': 0.5, 'thu_cong|thuong_nhan': 0.3, 'thu_cong|binh_dan': 0.6, 'thu_cong|thu_cong': 0.6,
      'vo_nhan|vo_nhan': 0.6, 'vo_nhan|quan_lai': 0.4, 'vo_nhan|son_tac': -0.7, 'vo_nhan|giang_ho': -0.2,
      'quan_lai|quan_lai': 0.3, 'quan_lai|son_tac': -0.8, 'quan_lai|giang_ho': -0.3, 'quan_lai|binh_dan': -0.1,
      'giang_ho|son_tac': 0.5, 'giang_ho|tai_mat': 0.2, 'binh_dan|binh_dan': 0.5, 'y_gia|binh_dan': 0.3, 'y_gia|y_gia': 0.5, 'y_gia|vo_nhan': 0.2,
      // tạm (28 §5)
      'quan_nhan|quan_nhan': 0.5, 'quan_nhan|quan_lai': 0.5, 'quan_nhan|vo_nhan': 0.4, 'quan_nhan|son_tac': -0.7,
      'tang_nhan|y_gia': 0.4, 'tang_nhan|binh_dan': 0.3, 'tang_nhan|dao_si': 0.4,
      'dao_si|y_gia': 0.3, 'dao_si|ma_dao': -0.7,
      'ma_dao|vo_nhan': -0.5, 'ma_dao|quan_lai': -0.6, 'ma_dao|tang_nhan': -0.6, 'ma_dao|son_tac': 0.4, 'ma_dao|giang_ho': 0.3, 'ma_dao|sat_thu': 0.5, 'ma_dao|ma_dao': 0.5,
      'sat_thu|quan_lai': -0.5,
      'doc_su|y_gia': -0.3, 'doc_su|ma_dao': 0.3,
      'tho_san|binh_dan': 0.4, 'tho_san|tho_san': 0.4,
      'thuyen_nhan|thuong_nhan': 0.3, 'thuyen_nhan|binh_dan': 0.4,
      'hai_tac|quan_lai': -0.7, 'hai_tac|quan_nhan': -0.6, 'hai_tac|giang_ho': 0.4, 'hai_tac|son_tac': 0.4,
      'nho_si|quan_lai': 0.4, 'nho_si|cong_tu': 0.4,
      'hoang_toc|quan_lai': 0.5,
      'co_quan_su|thu_cong': 0.5
    }
  };
  const TP = window.TP = { CF };
  // Tội tịch (the_gioi/183 §3.3–3.4): thân phận «toi_dan», người chơi và NPC cùng luật. Tắt luật cổng, giấy, giá: ?toi=0. Số TẠM.
  CF.ten.toi_dan = 'Tội tịch';
  Object.assign(CF.rel, { 'quan_lai|toi_dan': -0.5, 'quan_nhan|toi_dan': -0.5 });
  CF.toi = { cua: 60, giay: 3, baoLanhA: 50, baoLanhTang: 2, fxQuan: { buyMul: 1.15, potMul: 1.15 } };   // cửa chặn từ mức này · giấy không bảo lãnh đắt gấp mấy lần · bảo lãnh: NPC quý ≥ A, người chơi tầng «bạn» · giá ở nơi quan cai quản
  TP.batToi = !/[?&]toi=0(&|$)/.test(typeof location !== 'undefined' ? location.search : '');
  TP.toi = ai => TP.batToi && (ai === S ? TP.xuatThan() === 'toi_dan' : !!ai && ai.tp === 'toi_dan');
  const noiQuan = () => !!(window.CSN && window.SHU && Object.values(SHU.TRIEU).includes(CSN.chu(S.node)));
  const keo = (x, a, b) => Math.max(a, Math.min(b, x)), r1 = x => Math.round(x * 10) / 10;
  const laNC = p => !p || (typeof S !== 'undefined' && p === S);

  TP.ten = t => CF.ten[t] || t;
  TP.xuatThan = () => XT.cua('than_phan') || D.nghe_than_phan[S.vai] || 'binh_dan';
  // danh sách thân phận: TP.ds() = người chơi, TP.ds(p) = NPC
  TP.ds = p => {
    const L = [], them = t => { if (t && !L.includes(t)) L.push(t); };
    if (laNC(p)) {
      them(TP.xuatThan());
      for (const k in (S.thanh_vien || {})) if (S.thanh_vien[k]) { const t = DATA.thu_the_luc && DATA.thu_the_luc[k]; them(t && D.linh_vuc_than_phan[t.linh_vuc]); }
      if ((window.CY ? CY.loNac() : S.nac) >= CF.voNhanNac) them('vo_nhan');
    } else {
      if (p.vo) return L;
      them(p.tp || (window.TCG ? TCG.thanPhan(p) : 'binh_dan'));   // NPC: thân phận cố định theo nghề / chức vụ (bản cũ NTAG); "tự có võ nhân" chỉ áp người chơi
    }
    return L;
  };
  const cap = (a, b) => { const R = CF.rel, v = R[a + '|' + b] != null ? R[a + '|' + b] : R[b + '|' + a]; return v || 0; };
  TP.rel = (A, B) => { if (CF.tat) return 0; let v = 0; for (const a of A || []) for (const b of B || []) v += cap(a, b); return keo(v, -1, 1); };
  TP.relNC = p => (p && !p.vo) ? TP.rel(TP.ds(), TP.ds(p)) : 0;
  TP.fx = k => CF.tat ? 1 : TP.ds().reduce((a, t) => a * (((CF.fx[t] || {})[k]) != null ? CF.fx[t][k] : 1), 1) * (CF.toi.fxQuan[k] && TP.toi(S) && noiQuan() ? CF.toi.fxQuan[k] : 1);
  TP.fxCong = k => CF.tat ? 0 : TP.ds().reduce((a, t) => a + (((CF.fx[t] || {})[k]) || 0), 0);
  // thay đổi hảo cảm người chơi gây ra cho NPC (dùng ở chỗ ngoài npcAct, ví dụ giao du)
  TP.hc = (p, d) => { const r = TP.relNC(p); return d * (d > 0 ? (1 + CF.hHc * r) * (window.QH ? QH.heSo(p, 'a') : 1) : 1 - CF.hHc * r); };
  // ---------- trần hảo cảm với người chơi (chốt người dùng 2026-11-27; số tạm) ----------
  // Hảo cảm p.hc ∈ [−100, 100], thù p.th ∈ [0, 100] (bản cũ clamp ±100). Mỗi hành động chỉ đẩy hảo cảm tới trần riêng của nó
  // (trò chuyện không làm thân quá mức xã giao); mỗi NPC tăng tối đa ngayHc / ngày (A#55 "+15/ngày tối đa"). Giảm thì không chặn.
  CF.tranHc = { chao: 10, chuyen: 25, giao_du: 25, tim_chat: 35, xin_loi: 20, qua: 50, nhan_qua: 45, dap_le: 55, ruou: 55, ti_thi: 50, chi_diem: 70, cam_on: 60,
    gioi_thieu: 40, nghe: 30, benh: 70, lan: 30, giup: 100, hoa_giai: 100, su_kien: 100 };
  CF.ngayHc = 15;
  const kep = (x, a, b) => Math.max(a, Math.min(b, x));
  TP.gioi = (o, h0, h1, loai) => {
    if (h1 <= h0) return r1(kep(h1, -100, 100));
    const tran = window.TQ && !o.vo ? TQ.tran(o, loai) : CF.tranHc[loai] != null ? CF.tranHc[loai] : 100, nd = o.hcN && o.hcN.d === S.ngay ? o.hcN.v : 0;
    const them = Math.max(0, Math.min(h1 - h0, tran - h0, loai === 'su_kien' ? Infinity : CF.ngayHc - nd));   // kết quả sự kiện / lựa chọn: chỉ trần 100
    if (tran - h0 < h1 - h0 - 0.01 && tran - h0 <= CF.ngayHc - nd) o._chamTran = S.ngay;   // bị chặn bởi trần mối quan hệ, không phải giới hạn ngày   // chạm trần mối quan hệ (việc nhỏ)
    o.hcN = { d: S.ngay, v: r1(nd + them) }; return r1(kep(h0 + them, -100, 100));
  };
  // tăng / giảm hảo cảm từ hệ khác (giao du, NPC tìm đến…): nhân hệ số thân phận + bể, rồi chặn trần
  TP.tang = (p, d, loai) => { const h0 = p.hc || 0; p.hc = TP.gioi(p, h0, h0 + TP.hc(p, d), loai); return r1(p.hc - h0); };
  TP.kepTh = o => { if ((o.th || 0) > 100) o.th = 100; if ((o.hc || 0) > 100) o.hc = 100; if ((o.hc || 0) < -100) o.hc = -100; };

  // bọc npcAct ngoài cùng: đo thay đổi hc / th rồi nhân hệ số thân phận
  const goc = window.npcAct;
  if (typeof goc === 'function') {
    window.npcAct = function (id, a) {
      const p = typeof NPCS !== 'undefined' && NPCS[id];
      if (p && window.QH) QH.gapNC(p);   // G9.1a: gặp người chơi → hảo cảm chưa phai
      if (!p || p.vo || a === 'mua') return goc.apply(this, arguments);
      const truoc = NPCS.map(o => o && !o.vo ? [o.hc || 0, o.th || 0] : null);
      const kq = goc.apply(this, arguments);
      TP.dieuChinh(p, truoc, a);
      return kq;
    };
    if (window.DEMO) DEMO.npcAct = window.npcAct;
  }
  TP.dieuChinh = (p, truoc, a) => {
    const r0 = TP.relNC(p), dsP = TP.ds(p); let doi = 0;
    NPCS.forEach((o, i) => {
      const t = truoc[i]; if (!t || !o) return;
      const dh = (o.hc || 0) - t[0], dt = (o.th || 0) - t[1]; if (!dh && !dt) return;
      let kh, kt;
      if (o === p) { kh = dh > 0 ? 1 + CF.hHc * r0 : 1 - CF.hHc * r0; kt = 1 - CF.hHc * r0; }
      else kh = kt = Math.max(0, 1 + CF.hLan * TP.rel(dsP, TP.ds(o)));
      if (window.QH) { if (dh > 0) kh *= QH.heSo(o, 'a'); if (dt > 0) kt *= QH.heSo(o, 'h'); }   // G9.1a: bể hảo cảm / thù của NPC
      const hMoi = TP.gioi(o, t[0], t[0] + dh * kh, o !== p ? 'lan' : (typeof a === 'string' && !/^(ay:|kt_)/.test(a)) ? a : 'su_kien'), tMoi0 = r1(Math.max(0, Math.min(100, t[1] + dt * kt))), tMoi = dt < 0 && window.TQ ? Math.max(tMoi0, Math.min(t[1], r1(TQ.sanTh(o)))) : tMoi0;   // sàn thù = 0,6 × oán (80 A4)
      if (hMoi === o.hc && tMoi === o.th) return;
      o.hc = hMoi; o.th = tMoi; doi = 1; if (window.TQ) TQ.capNhat(o);
    });
    if (window.TQ && a === 'dau') { const h0 = truoc[p.id] ? truoc[p.id][0] : 0; TQ.oan(p, TQ.CF.oan.dau, 'bị bạn ra tay'); TQ.phanBoi(p, h0, 'ra tay với họ', TQ.CF.dauTut); doi = 1; }   // 80 A5
    if (window.TQ && p._chamTran === S.ngay && !TQ.lon(a) && typeof a === 'string' && !/^(ay:|kt_)/.test(a) && !/thân tới mức/.test(S.npcMsg || '')) S.npcMsg = (S.npcMsg || '') + ' <span class="m">(đã thân tới mức của mối quan hệ này — cần việc lớn hơn)</span>';
    if (doi && typeof render === 'function' && typeof document !== 'undefined') try { render(); } catch (e) { }
  };

  // ---------- hiển thị ----------
  const thay = p => !CF.an.length || (window.TCG && TCG.thay(p).du);
  TP.dsThay = p => TP.ds(p).filter(t => !CF.an.includes(t) || thay(p));
  TP.html = (p, esc) => {
    if (!p || p.vo) return '';
    const L = TP.dsThay(p), r = TP.rel(TP.ds(), L), e = esc || (x => x);
    return L.map(t => `<span class="tag">${e(TP.ten(t))}</span>`).join('') +
      (r >= CF.nguongHien ? '<span class="tag hero">hợp thân phận</span>' : r <= -CF.nguongHien ? '<span class="tag bad">khắc thân phận</span>' : '');
  };
  TP.htmlNC = () => `<div class="m">thân phận: ${TP.ds().map(TP.ten).join(', ')}${CF.tat ? ' (tắt)' : ''}</div>`;
})();
