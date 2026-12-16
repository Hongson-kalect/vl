/* NTD — NPC nhờ người chơi đánh dằn mặt hộ (N14b, chốt 2026-12-16; thêm một loại lời mời vào TIM, xếp hàng ở HEN). Số đều tạm (CF).
   • Ai tới: người đang thù một người (hận ≥ CF.thuH / nhãn thù), đánh không lại hoặc ngang, VÀ quen đủ thân với người chơi HOẶC đã nghe đồn người chơi hiếu thắng / tàn bạo.
   • Thù lao như hợp đồng 'đánh' giữa NPC (NHO): lương × 4 × 0,4, cọc 30 % khi nhận, phần còn lại khi xong; hạn 4 tháng.
   • Xong: thắng đích một trận. Ra tay thì chịu đúng hậu quả của hành hung sẵn có (thù, tiếng tàn nhẫn, thế lực) — không thêm luật riêng.
   • Từ chối: người thân mất chút hảo cảm, người lạ không sao. Quá hạn: mất hảo cảm (không thêm loại tiếng xấu mới).
   • Chữa thương / xin thuốc đã có sẵn ở lời mời 'nho_va' (khi người tới đang bị thương). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TIM || typeof NPCS === 'undefined') return;
  const CF = { w: 0.3, than: 10, don: 0.3, thuH: 50, hon: 1, gia: 4 * 0.4, coc: 0.3, han: 4, tuChoi: -3, quaHan: -6, xong: 6 };
  const NTD = window.NTD = { CF };
  const ds = () => S.nhotoi || (S.nhotoi = []);
  const aff = p => typeof hcEff === 'function' ? hcEff(p) : (p.hc || 0) - (p.th || 0);
  const bnc = (p, t) => ((p.bnc || {})[t] || 0);
  const luong = p => window.NHQ ? NHQ.luong(p) : 10;
  const hc = (p, d) => { if (!d) return; if (window.TP) TP.tang(p, d, 'giup'); else p.hc = (p.hc || 0) + d; if (window.QH && QH.gapNC) QH.gapNC(p); };
  const noi = p => (NODE[p.node] || {}).ten || p.node;
  const gia = p => Math.max(5, Math.round(luong(p) * CF.gia));
  const dich = p => {
    const b = S.bond || {}; let X = null, h = 0;
    for (const q of NPCS) { if (q === p || q.vo || q.chet || (q.nac || 0) < (p.nac || 0) || (q.nac || 0) > S.nac + CF.hon) continue;
      const v = Math.max((b[p.id + '>' + q.id] || {}).h || 0, REL[relKey(p.id, q.id)] === 'thu' ? CF.thuH : 0);
      if (v >= CF.thuH && v > h) { X = q; h = v; } }
    return X;
  };
  const than = p => aff(p) >= CF.than;
  const nghe = p => bnc(p, 'hieu_thang') + bnc(p, 'tan_bao') >= CF.don;
  // gọi từ TIM.trongSo: thêm trọng số 'danh_ho'
  NTD.them = (p, w) => {
    if (!(than(p) || nghe(p)) || aff(p) < -10 || ds().some(v => v.npc === p.id) || (p.bac || 0) < gia(p) * CF.coc) return;
    const X = dich(p); if (!X) return;
    w.danh_ho = CF.w * (1 + bnc(p, 'hieu_thang') + bnc(p, 'tan_bao'));
  };
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  TIM.loiThem = Object.assign(TIM.loiThem || {}, {
    danh_ho: (p, o) => {
      const X = dich(p); o.x = X.id; o.gia = gia(p); o.la = !than(p);
      return [`${p.ten} ${o.la ? 'nghe đồn bạn không ngại động tay, tìm tới' : 'kéo bạn ra một góc'}: «${X.ten} ức hiếp ta đã lâu. Dạy hắn một bài học, ta trả ${o.gia} bạc.»`,
        [opt('nhan', 'Nhận lời', `cọc ${Math.round(o.gia * CF.coc)} bạc · ${X.ten} ở ${noi(X)} · hạn ${CF.han} tháng`), opt('tu_choi', 'Từ chối')]];
    }
  });
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, { danh_ho: () => { const t = S.tag_w || {}; return (t.hieu_thang || 0) > 0.4 && !((t.chinh_truc || 0) > 0.4) ? 'nhan' : 'tu_choi'; } });
  TIM.giaiThem = Object.assign(TIM.giaiThem || {}, {
    danh_ho: (id, p, a) => {
      const X = NPCS[a.x];
      if (id !== 'nhan') { if (!a.la) hc(p, CF.tuChoi); return `Bạn từ chối. ${p.ten} ${a.la ? 'gật đầu, đi tìm người khác' : 'không giấu được vẻ thất vọng'}.`; }
      if (!X || X.chet) return 'Chuyện đã qua.';
      const coc = Math.min(Math.round(p.bac || 0), Math.round(a.gia * CF.coc)); p.bac = (p.bac || 0) - coc; S.bac += coc;
      ds().push({ npc: p.id, x: X.id, gia: a.gia, coc, han: S.ngay + SU.MO(CF.han) });
      return `Bạn nhận lời, cầm ${coc} bạc đặt cọc. ${X.ten} đang ở ${noi(X)}.`;
    }
  });
  const xong = v => {
    const p = NPCS[v.npc], X = NPCS[v.x], tra = Math.min(Math.round(p.bac || 0), v.gia - v.coc);
    p.bac = (p.bac || 0) - tra; S.bac += tra; hc(p, CF.xong);
    log(`Việc ${p.ten} nhờ đã xong (${X.ten} bị đánh bại): nhận ${tra} bạc${tra < v.gia - v.coc ? ' — họ không đủ trả hết' : ''}.`, 'g');
  };
  const b0 = window.battle;
  if (b0) window.battle = function (kho, ten, lv, o) {
    const r = b0.apply(this, arguments);
    if (r && r.win && o && o.npc != null && S.nhotoi) {
      for (const v of S.nhotoi.filter(v => v.x === o.npc)) { const p = NPCS[v.npc]; ds().splice(ds().indexOf(v), 1); if (p && !p.chet) xong(v); }
    }
    return r;
  };
  NTD.ngay = () => {
    if (!S.nhotoi || !S.nhotoi.length) return;
    for (const v of S.nhotoi.slice()) {
      const p = NPCS[v.npc], X = NPCS[v.x], bo = () => ds().splice(ds().indexOf(v), 1);
      if (!p || p.chet || !X || X.chet) { bo(); if (p && !p.chet) log(`Việc ${p.ten} nhờ không còn nữa; bạn giữ tiền cọc.`, 'm'); }
      else if (S.ngay > v.han) { bo(); hc(p, CF.quaHan); log(`Quá hạn việc ${p.ten} nhờ. Họ trách bạn thất hứa.`, 'b'); }
    }
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function () { const r = nq.apply(this, arguments); NTD.ngay(); return r; };
  NTD.html = () => (S.nhotoi || []).length ? '<h3>Đã nhận lời</h3>' + S.nhotoi.map(v => `<p>Đánh ${NPCS[v.x].ten} (ở ${noi(NPCS[v.x])}) giúp ${NPCS[v.npc].ten} · còn lại ${v.gia - v.coc} bạc · còn ${Math.max(0, Math.ceil((v.han - S.ngay) / SU.MO(1)))} tháng</p>`).join('') : '';
})();
