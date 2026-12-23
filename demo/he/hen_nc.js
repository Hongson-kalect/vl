/* HNC — HẸN VỚI NGƯỜI CHƠI (the_gioi/137 §B4d; chốt người dùng 2026-12-18). Tắt: ?hnc=0. Số TẠM ở HNC.CF.
   - Lời hẹn chỉ gồm NÚT và THÁNG (không ngày, không giờ). Hẹn ở tháng sau: S.hnc = [{ npc, nd, th, st, tre }], st: cho → gap → xong | lo.
   - NPC rủ: loại lời mời 'hen' (xếp hàng trong HEN như các lời mời khác) — người chơi Nhận lời hẹn / Khất. Người chơi rủ: nút ở khung trò chuyện, NPC cân nhắc qua CHON.
   - Tháng hẹn: NPC đi thẳng tới nút từ đầu kế hoạch, chờ theo khúc 3 giờ (tối đa CF.choMax) — việc chờ tính như nghỉ (hoá tu vi theo chuyên tâm), việc khác bị bỏ.
   - Người chơi tới nút (NKH.tien): độ trễ = phần tinh lực đã tiêu trong tháng. Lời mời 'hen_gap': cùng tu một buổi hoặc tạ lỗi; thái độ NPC theo độ trễ
     (sớm → thêm thiện cảm; trễ nhiều → CHON bỏ qua / giận, giận làm giảm hảo cảm). Gặp xong NPC lập lại kế hoạch từ tinh lực còn lại (NKH.cham).
   - Hết tháng mà không tới: lỡ hẹn, NPC cân nhắc bỏ qua / giận như lỡ hẹn giữa NPC. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.YD || !window.TIM || !window.NKH || !window.TH || /[?&]hnc=0(&|$)/.test(location.search)) return;
  const CF = { choMax: 12, w: 1.6, hcRu: 35, soM: 0.25, muon: 0.6, gio: 3, buoi: 1, hcSom: 2, hcCung: 2, gian: 3, gianTre: 4, lanSau: 3 };   // tạm
  const HNC = window.HNC = { CF };
  const song = p => p && !p.chet && !p.vo;
  const hc = (p, d) => { if (d > 0 && window.TP) TP.tang(p, d, 'ruou'); else p.hc = (p.hc || 0) + d; };
  const ds = () => (S.hnc || (S.hnc = []));
  const ten = nd => (typeof NODE !== 'undefined' && NODE[nd] && NODE[nd].ten) || nd;
  HNC.co = id => ds().some(r => r.npc === id && (r.th === TH.idx() || r.th === TH.idx() + 1) && (r.st === 'cho' || r.st === 'gap'));
  HNC.them = (p, nd, th) => { if (HNC.co(p.id)) return false; ds().push({ npc: p.id, nd, th, st: 'cho' }); return true; };
  // đầu tháng (yeu_doi.henDung): đưa lời hẹn của tháng này vào kế hoạch NPC
  HNC.dung = H => {
    const t = TH.idx(); ds();
    S.hnc = S.hnc.filter(r => r.th >= t - 1 && r.st !== 'xong' || r.th >= t);
    for (const r of S.hnc) { if (r.th !== t || r.st !== 'cho') continue; const p = NPCS[r.npc]; if (!song(p) || p.bt > 0) { r.st = 'bo'; continue; }
      H.l.push({ id: H.l.length, a: p.id, b: 'nc', nd: r.nd, act: 'nghi', v: 'hen_nc', t0: 0, t1: CF.choMax, cho: true, d: {}, nac: {} }); }
  };
  const hnh = id => (S.hnh && S.hnh.th === TH.idx() ? S.hnh.l.find(a => a.cho && a.a === id) : null);
  // ---- người chơi tới nút hẹn ----
  const tien0 = NKH.tien;
  NKH.tien = function (t) {
    const r = tien0.apply(this, arguments);
    try { if (S.hnc && S.hnc.length && !(TH._buoc > 0)) for (const q of S.hnc) {
      if (q.th !== TH.idx() || q.st !== 'cho') continue; const p = NPCS[q.npc];
      if (!song(p) || p.node !== S.node || S.node !== q.nd || !(hnh(p.id) || {}).cho) continue;
      q.st = 'gap'; q.tre = Math.max(0, Math.min(1, t / TH.CF.gioThang)); TIM.mo(p, 'hen_gap'); } } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    return r;
  };
  const dong = (p, q) => { q.xong = true; const a = hnh(p.id); if (a) a.xong = true; if (window.NKH && NKH.cham) NKH.cham(p, 'hen_nc'); };
  // thái độ NPC theo độ trễ; trả câu mô tả
  const thaiDo = (p, q) => {
    const tre = q.tre || 0;
    if (tre <= CF.soM) { hc(p, CF.hcSom); return `${p.ten} thấy bạn tới sớm, vui ra mặt.`; }
    if (tre < CF.muon) return `${p.ten} đã chờ một lúc, không nói gì.`;
    const g = YD.ch(p, 'hg' + TH.idx(), { gd_binh_yen: 1.2, gd_gian_hen: 0.3 + tre });
    if (g === 'gd_gian_hen') { hc(p, -(CF.gian + CF.gianTre * tre)); (p.hnhLo || (p.hnhLo = {})).nc = TH.idx(); return `${p.ten} cau mày: "Ngươi tới trễ quá."`; }
    return `${p.ten} bỏ qua chuyện trễ hẹn.`;
  };
  // ---- lời mời ----
  const tp0 = TIM.trongSo;
  TIM.trongSo = function (p) { const w = tp0.apply(this, arguments); if (w && !p.vo && p.bt <= 0 && !HNC.co(p.id) && ds().filter(r => r.st === 'cho').length < 3) { const v = CN.w(CN.xet(p, 'tf_hen', { aff: p.hc || 0, hs: 1, tagMen: ['hao_phong', 'nhan_tu', 'trong_nghia', 'co_hoi', 'hu_vinh'], tagNgai: ['da_nghi', 'nhat_gan'], khoa: S.ngay }).diem); if (v > 0) w.hen = CF.w * v; } return w; };   /* nhóm 6b: rủ hẹn do CN cân nhắc (quý mến × tính cách), bỏ ngưỡng hảo cảm 35 */
  TIM.loiThem = Object.assign(TIM.loiThem || {}, {
    hen: (p, o) => { o.nd = p.node; return [`${p.ten} nói: "Tháng sau ta ở ${ten(o.nd)}. Ngươi ghé thì cùng nhau tu một buổi."`, [{ id: 'hen', nhan: 'Nhận lời hẹn', sub: `tháng sau · ${ten(o.nd)}` }, { id: 'tu_choi', nhan: 'Khất lần khác' }]]; },
    hen_gap: (p, o) => { const q = ds().find(r => r.npc === p.id && r.st === 'gap' && !r.xong) || {}, tre = q.tre || 0;
      const t = tre <= CF.soM ? 'Tới sớm đấy. Ta đã chờ sẵn.' : tre < CF.muon ? 'Ngươi tới rồi. Ta chờ cũng khá lâu.' : 'Ngươi tới muộn quá…';
      return [`${p.ten} đang đợi ở đây. "${t}"`, [{ id: 'cung', nhan: 'Cùng tu một buổi', sub: `${CF.gio} giờ` }, { id: 'ta_loi', nhan: 'Tạ lỗi rồi đi' }]]; }
  });
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, { hen: () => 'tu_choi', hen_gap: () => 'cung' });
  TIM.giaiThem = TIM.giaiThem || {};
  TIM.giaiThem.hen = (id, p, a) => {
    if (id !== 'hen') return `Bạn khất. ${p.ten} gật đầu rồi đi.`;
    return HNC.them(p, a.nd, TH.idx() + 1) ? `Bạn nhận lời hẹn ${p.ten} ở ${ten(a.nd)} vào tháng sau.` : `${p.ten} và bạn đã có hẹn rồi.`;
  };
  TIM.giaiThem.hen_gap = (id, p) => {
    const q = ds().find(r => r.npc === p.id && r.st === 'gap' && !r.xong); if (!q) return '';
    let m = thaiDo(p, q);
    if (id === 'cung') {
      if (window.ddTroiGio && !(window.TG && TG.ngam)) ddTroiGio(CF.gio);
      try { if (window.DP && DP.cong) DP.cong(CF.buoi); if (window.NHQ && NHQ.ap) NHQ.ap(p, 'tu_luyen', () => 0.5); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
      hc(p, CF.hcCung); m += ` Hai bên cùng tu một buổi.`;
    } else m += ` Bạn tạ lỗi rồi đi.`;
    dong(p, q); return m;
  };
  const cfHen = () => { HEN.CF.trong.hen = 2; HEN.CF.trong.hen_gap = 6; HEN.CF.tran.hen = 1; };
  if (window.HEN && HEN.CF) cfHen(); else (window.CHO_HEN = window.CHO_HEN || []).push(cfHen);   // hen.js nạp sau file này; trước đây số này không bao giờ áp (2026-12-22)
  // ---- Sổ thiên cơ (tab «Việc đã làm»): lời hẹn đang có ----
  HNC.html = () => {
    const t = TH.idx(), L = ds().filter(r => (r.th === t || r.th === t + 1) && (r.st === 'cho' || r.st === 'gap') && !r.xong); if (!L.length) return '';
    return '<h3>Lời hẹn</h3>' + L.map(r => { const p = NPCS[r.npc], cho = r.th === t && r.st === 'cho' && p && p.node === r.nd;
      return `<p>Hẹn ${p ? p.ten : '?'} ở ${ten(r.nd)} · ${r.th === t ? 'tháng này' : 'tháng sau'}${r.st === 'gap' ? ' · đã gặp, chưa xong' : cho ? ' · họ đang chờ bạn ở đó' : r.th === t ? ' · họ sẽ tới chờ bạn' : ''}</p>`; }).join('');
  };
  // ---- hết tháng: người chơi không tới ----
  HNC.loHen = () => {
    const t = TH.idx(); for (const q of ds()) {
      if (q.th !== t - 1 || (q.st !== 'cho' && q.st !== 'gap')) continue; const p = NPCS[q.npc];
      if (q.st === 'gap') { q.st = 'xong'; continue; }
      const cho_ = song(p) && p.lg && p.lg.th === t - 1 && p.lg.s.some(e => e[0] === q.nd);   // NPC có thực sự đã tới chờ
      if (!cho_) { q.st = 'huy'; continue; }
      q.st = 'lo'; if (!song(p)) continue;
      const c = YD.ch(p, 'hl' + t, { gd_binh_yen: 1.2, gd_gian_hen: 0.5 });
      if (c === 'gd_gian_hen') { hc(p, -CF.gian); (p.hnhLo || (p.hnhLo = {})).nc = t; if (typeof themTin === 'function') themTin({ t: `${p.ten} chờ bạn ở ${ten(q.nd)} cả tháng mà bạn không tới. Họ giận.`, nguon: 'npc', node: S.node, ro: true }); }
      else if (typeof themTin === 'function') themTin({ t: `${p.ten} chờ bạn ở ${ten(q.nd)} mà bạn không tới. Họ bỏ qua.`, nguon: 'npc', node: S.node, ro: true });
    }
  };
  // ---- người chơi rủ NPC (nút ở khung trò chuyện) ----
  HNC.ru = p => {
    if (!song(p) || p.node !== S.node) return 'Họ không ở đây.';
    if (HNC.co(p.id)) return `${p.ten} và bạn đã có hẹn.`;
    const c = YD.ch(p, 'ru' + S.ngay, { gd_binh_yen: 1.2, gd_dap_nhan: (0.3 + 0.9 * Math.max(0, (p.hc || 0)) / 100) * (p.bt > 0 ? 0.2 : 1) });
    if (c !== 'gd_dap_nhan') return `${p.ten} từ chối khéo: "Tháng sau ta bận rồi."`;
    HNC.them(p, p.node, TH.idx() + 1); return `${p.ten} nhận lời: tháng sau gặp ở ${ten(p.node)}.`;
  };
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const p = S.npc != null && NPCS[S.npc]; if (!p || p.vo || p.chet || p.node !== S.node || HNC.co(p.id)) return;
    document.querySelectorAll('.chon').forEach(c => { const ch = c.querySelector('[data-na="chao"]'); if (!ch || c.querySelector('[data-na="hen_nc"]')) return;
      const e = document.createElement('button'); e.className = ch.className; e.dataset.na = 'hen_nc'; e.innerHTML = `▸ Hẹn tháng sau<small>gặp ở ${ten(p.node)}</small>`;
      e.onclick = () => { S.npcMsg = HNC.ru(p); log(`${p.ten}: ${S.npcMsg}`, 'm'); if (typeof render === 'function') render(); }; c.appendChild(e); });
  }).observe(document.body, { childList: true, subtree: true });
  const l0 = NKH.lap; NKH.lap = function (p, t0) { if (!t0) { const t = TH.idx(); if (HNC._t !== t || HNC._o !== NPCS[0]) { HNC._t = t; HNC._o = NPCS[0]; try { HNC.loHen(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } } return l0.apply(this, arguments); };
})();
