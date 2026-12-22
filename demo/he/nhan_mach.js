/* Bước 4c: nhân mạch người chơi — kết nghĩa, bái sư, đạo lữ, thỉnh giáo, xin bạc (the_gioi/82, A#55, 80 A2). Chốt người dùng 2026-11-28:
   - Kết nghĩa: NPC tầng ≥ 2 (bạn) + hảo cảm ≥ 70; bái sư: chưa có thầy, NPC hơn ≥ 1 đại cảnh giới, hảo cảm ≥ 50, là thầy được (KN.laThay);
     đạo lữ: hảo cảm ≥ 70, mị lực ≥ 50, mỗi bên chỉ một. Có lễ (ngày công theo dải). Xong → thẳng tầng 4, giữ tầng 4 trừ khi bị phản bội (80 A5).
   - Thỉnh giáo sư phụ: mỗi 5 ngày; cơ hội học một công pháp thầy có, không thì được chỉ điểm (thuần thục). Đạo lữ ở cùng nút: tu luyện +10%.
   - BỎ tiếp tế; thay bằng XIN BẠC (người chơi chủ động, NPC tầng ≥ 2): NPC định một số (theo tầng, cảnh giới người chơi, bạc NPC có).
     Thời gian chờ nhiều nấc tính từ lần xin trước: < 3 ngày từ chối · < 7 cho ít + giảm hảo cảm · < 14 cho đủ + giảm hảo cảm · sau đó cho đủ.
     Lần trước xin ít hơn mức họ định thì thời gian chờ ngắn lại theo tỉ lệ. Người chơi có thể đề xuất số bạc: ≤ mức định → nhận;
     cao hơn → theo tỉ lệ vượt: chấp nhận | mất hảo cảm + cho đúng mức định | mất hảo cảm + từ chối.
   - Trả thù khi người thân bị hại: NPC ↔ NPC đã có ở G5.8 (banCua); phía người chơi chưa cần thêm.
   Số tạm ở NM.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const CF = {
    le: { ket_nghia: 1, bai_su: 1.5, dao_lu: 2.5 }, hcKN: 70, hcBS: 50, hcDL: 70, miDL: 50, tangKN: 2, an: 20,
    thinhGiao: 30, pHoc: 0.35, chiDiem: 3, daoLu: 1.1,
    xinTang: 2, xinHs: { 2: 0.5, 3: 1, 4: 2 }, xinBac: 0.3, moc: [[3, 'tu_choi', 0, 0], [7, 'it', 0.5, 5], [14, 'du', 1, 3]], hcVuot: 3,
    deXuat: [0.5, 1, 2, 4]
  };
  const NM = window.NM = { CF };
  const TEN = { ket_nghia: 'huynh đệ kết nghĩa', su_phu: 'sư phụ', dao_lu: 'đạo lữ' };
  const st = () => (S.nm = S.nm || { su: null, dl: null, xin: {} });
  const cong = () => Math.max(1, Math.round(DATA.gia_base[dai(S.nac)] * 0.04));
  const hc = p => p.hc || 0;
  const tr = (p, t) => window.CY ? CY.tr(p, t) : 0;
  const ngam = () => !!(window.TG && TG.ngam);
  NM.ten = p => p && p.qhR ? TEN[p.qhR] : '';

  // ---- điều kiện ----
  NM.dk = (p, loai) => {
    const r = [], tq = window.TQ ? TQ.tq(p) : 0, N = st();
    if (!p || p.vo || p.chet) return ['không được'];
    if (p.qhR) return [`đã là ${TEN[p.qhR]}`];
    if (loai === 'ket_nghia') { if (tq < CF.tangKN) r.push('cần thân tới mức "bạn"'); if (hc(p) < CF.hcKN) r.push(`hảo cảm ${Math.round(hc(p))}/${CF.hcKN}`); }
    if (loai === 'bai_su') { if (N.su != null && NPCS[N.su] && !NPCS[N.su].chet) r.push('bạn đã có sư phụ'); if (dai(p.nac || 1) <= dai(S.nac)) r.push('người này chưa hơn bạn một đại cảnh giới'); if (window.KN && KN.laThay && !KN.laThay(p)) r.push('người này không nhận đồ đệ'); if (hc(p) < CF.hcBS) r.push(`hảo cảm ${Math.round(hc(p))}/${CF.hcBS}`); }
    if (loai === 'dao_lu') { if (!window.GDX && N.dl != null && NPCS[N.dl] && !NPCS[N.dl].chet) r.push('bạn đã có đạo lữ'); if (window.GDX && GDX.so('nc') >= GDX.CF.toiDa) r.push('bạn đã có quá nhiều đạo lữ'); if (p.gd && (p.gd.cha === 'nc' || p.gd.me === 'nc')) r.push('đây là con của bạn'); if (p.dlCua != null || (p.dl != null && NPCS[p.dl] && !NPCS[p.dl].chet)) r.push('người này đã có đạo lữ'); const mi = window.MD ? MD.mi() : 50; if (mi < CF.miDL) r.push(`mị lực ${Math.round(mi)}/${CF.miDL}`); if (hc(p) < CF.hcDL) r.push(`hảo cảm ${Math.round(hc(p))}/${CF.hcDL}`); }
    const c = Math.round(cong() * CF.le[loai]); if (S.bac < c) r.push(`lễ ${c} bạc`);
    return r;
  };
  NM.ket = (p, loai) => {
    const ly = NM.dk(p, loai); if (ly.length) return `Chưa được: ${ly.join('; ')}.`;
    const c = Math.round(cong() * CF.le[loai]); S.bac -= c; p.qhR = loai === 'bai_su' ? 'su_phu' : loai; p.tq = 4; p.an = Math.max(p.an || 0, CF.an);
    if (loai === 'bai_su') st().su = p.id; if (loai === 'dao_lu') { const c = st().dl; if (window.GDX && c != null && NPCS[c] && !NPCS[c].chet) GDX.them('nc', p.id); else st().dl = p.id; p.dlCua = 'nc'; }
    if (window.TQ && TQ.an) TQ.an(p, 0, loai === 'ket_nghia' ? 'kết nghĩa kim lan' : loai === 'bai_su' ? 'nhận làm đồ đệ' : 'kết đạo lữ');
    const t = loai === 'ket_nghia' ? `Bạn và ${p.ten} thắp hương kết nghĩa kim lan (lễ ${c} bạc).` : loai === 'bai_su' ? `Bạn dâng trà bái ${p.ten} làm sư phụ (lễ ${c} bạc).` : `${p.ten} nhận lời kết đạo lữ (sính lễ ${c} bạc). Từ nay ở cạnh nhau tu luyện nhanh hơn.`;
    log(t, 'a'); if (typeof themViec === 'function') themViec({ ma: 'nhan_mach', mo_ta: t, cuc: null, k: p.k, ten_ev: '' });
    if (window.TL) TL.tao({ t: `${S.ten || 'Có người'} ${loai === 'ket_nghia' ? 'kết nghĩa với' : loai === 'bai_su' ? 'bái làm sư phụ' : 'kết đạo lữ với'} ${p.ten}.`, node: S.node, nong: 0.05, loai: 'nhan_mach', ref: p.id, ncBiet: true });
    return t;
  };
  // giữ tầng 4 cho người đã kết; phản bội thì mất quan hệ. tang_qh.js nạp SAU file này, nên gắn khi TQ có (hàng chờ window.CHO_TQ, tang_qh.js chạy khi nạp xong); trước đây gắn lúc nạp nên không bao giờ chạy (ca npc_ng, 2026-12-22)
  NM.noiTQ = () => {
    if (NM._noiTQ || !window.TQ) return; NM._noiTQ = 1;
    const c0 = TQ.capNhat; TQ.capNhat = p => { c0(p); if (p && p.qhR && hc(p) >= 0) p.tq = 4; };
    if (TQ.phanBoi) { const b0 = TQ.phanBoi; TQ.phanBoi = function (p) { if (p && p.qhR) { const N = st(); if (N.su === p.id) N.su = null; if (N.dl === p.id) N.dl = null; delete p.dlCua; if (!ngam()) log(`Bạn đã phụ ${p.ten}: tình ${TEN[p.qhR]} đứt đoạn.`, 'b'); delete p.qhR; } return b0.apply(this, arguments); }; }
  };
  if (window.TQ) NM.noiTQ(); else (window.CHO_TQ = window.CHO_TQ || []).push(NM.noiTQ);

  // ---- thỉnh giáo ----
  NM.thinhGiao = p => {
    const N = st(); if (N.su !== p.id) return 'Người này không phải sư phụ của bạn.';
    const lan = N.tg || -99; if (S.ngay - lan < CF.thinhGiao) return `Sư phụ dặn mỗi ${soThang(CF.thinhGiao)} tháng hãy đến một lần (còn ${soThang(CF.thinhGiao - (S.ngay - lan))} tháng).`;
    N.tg = S.ngay; if (window.NHQ && NHQ.dam) NHQ.dam(p);
    const coTheHoc = window.KN ? Object.keys(p.kn || {}).filter(id => !S.kn[id] && KN.get(id) && (KN.get(id).nac_bat_dau || 1) <= S.nac) : [];
    if (coTheHoc.length && rnd() < CF.pHoc) { const id = coTheHoc[Math.floor(rnd() * coTheHoc.length)]; KN.hoc(id, 'sư phụ ' + p.ten, true); if (typeof ddTroiGio === 'function') ddTroiGio(2); return `${p.ten} truyền cho bạn «${KN.get(id).ten}».`; }
    const k = (S.kn_van || []).find(id => S.kn[id]); if (k && window.KN && KN.tu) { try { KN.tu(k, CF.chiDiem, 'chi_diem'); } catch (e) { } }
    if (typeof ddTroiGio === 'function') ddTroiGio(2);
    return `${p.ten} chỉ điểm cho bạn${k && window.KN ? ` về «${KN.get(k).ten}»` : ''}.`;
  };
  // đạo lữ cùng nút: tu luyện +10%
  if (window.DP && DP.hsThanh) { const h0 = DP.hsThanh; DP.hsThanh = function () { const v = h0.apply(this, arguments), d = st().dl, p = d != null && NPCS[d]; return p && !p.chet && p.node === S.node ? v * CF.daoLu : v; }; }

  // ---- xin bạc ----
  NM.dinh = p => { if (window.NHQ && NHQ.dam && p.bac == null) NHQ.dam(p); const tq = window.TQ ? TQ.tq(p) : 0, hs = CF.xinHs[Math.min(4, tq)] || 0, hp = 1 + 0.3 * tr(p, 'hao_phong') - 0.3 * tr(p, 'tham'); return Math.max(0, Math.floor(Math.min(cong() * hs * hp, (p.bac || 0) * CF.xinBac))); };
  NM.xin = (p, deXuat) => {
    const tq = window.TQ ? TQ.tq(p) : 0; if (tq < CF.xinTang) return `${p.ten} chưa thân đến mức cho bạn vay mượn.`;
    const N = st(), L = N.xin[p.id], D = NM.dinh(p); if (D <= 0) return `${p.ten} lắc đầu: "Ta cũng chẳng dư dả gì."`;
    const tu = L ? (S.ngay - L.ngay) / (L.hs || 1) : Infinity, moc = CF.moc.find(m => tu < m[0]);
    if (moc && moc[1] === 'tu_choi') { p.hc = hc(p) - 2; return `${p.ten} nhíu mày: "Mới đây ngươi vừa hỏi rồi."`; }
    let muc = moc ? Math.max(1, Math.floor(D * moc[2])) : D, giam = moc ? moc[3] : 0, t;
    if (deXuat != null && deXuat > muc) {
      const r = deXuat / muc, pNhan = Math.max(0, Math.min(0.95, 1.3 - 0.5 * r + 0.1 * (tq - 2) + 0.3 * tr(p, 'hao_phong') - 0.3 * tr(p, 'tham'))), x = rnd();
      if (x < pNhan) { muc = Math.min(deXuat, Math.floor((p.bac || 0) * 0.6)); t = `${p.ten} trầm ngâm rồi gật đầu, đưa bạn ${muc} bạc.`; }
      else if (x < pNhan + (1 - pNhan) * Math.max(0, Math.min(1, 1.5 - 0.5 * r))) { giam += CF.hcVuot * r; t = `${p.ten} không vui: "Nhiều thế thì không được." Chỉ đưa ${muc} bạc.`; }
      else { p.hc = hc(p) - (giam + 2 * CF.hcVuot * r); N.xin[p.id] = { ngay: S.ngay, hs: 1 }; return `${p.ten} sầm mặt từ chối: "Ngươi coi ta là gì?"`; }
    } else if (deXuat != null) { muc = deXuat; t = `${p.ten} đưa bạn ${muc} bạc.`; }
    else t = moc && moc[1] === 'it' ? `${p.ten} miễn cưỡng đưa ${muc} bạc: "Lần sau đừng hỏi gấp thế."` : `${p.ten} đưa bạn ${muc} bạc.${giam ? ' Có vẻ hơi phiền lòng.' : ''}`;
    p.bac = Math.max(0, (p.bac || 0) - muc); S.bac += muc; if (giam) p.hc = hc(p) - giam;
    N.xin[p.id] = { ngay: S.ngay, hs: deXuat != null && deXuat < D ? Math.max(0.3, deXuat / D) : 1 };
    return t;
  };

  // ---- nối vào hộp thoại NPC ----
  NM.nut = (p, b) => {
    if (!p || p.vo || (S.ay && S.ay.npc === p.id)) return ''; const tq = window.TQ ? TQ.tq(p) : 0, N = st(); let h = '';
    if (N.su === p.id) h += b('nm_tg', '▸ Thỉnh giáo sư phụ', `mỗi ${soThang(CF.thinhGiao)} tháng`);
    if (tq >= CF.xinTang) h += b('nm_xin', '▸ Xin ít bạc', 'họ tự định') + `<details><summary class="u-btn">▾ Đề xuất số bạc</summary><div class="xau">${CF.deXuat.map(x => b('nm_xin:' + Math.max(1, Math.round(cong() * x)), `${Math.max(1, Math.round(cong() * x))} bạc`)).join('')}</div></details>`;
    if (!p.qhR) { const L = [['ket_nghia', 'Kết nghĩa kim lan'], ['bai_su', 'Bái sư'], ['dao_lu', 'Ngỏ lời kết đạo lữ']].filter(([l]) => l !== 'bai_su' || dai(p.nac || 1) > dai(S.nac)); if (tq >= 2) h += `<details><summary class="u-btn">▾ Kết giao sâu</summary><div class="xau">${L.map(([l, t]) => b('nm_' + l, t, `lễ ${Math.round(cong() * CF.le[l])} bạc`)).join('')}</div></details>`; }
    return h;
  };
  if (typeof npcAct === 'function') {
    const a0 = window.npcAct;
    window.npcAct = function (id, a) {
      if (!/^nm_/.test(a || '')) return a0.apply(this, arguments);
      const p = NPCS[id]; let m;
      if (a === 'nm_tg') m = NM.thinhGiao(p);
      else if (a === 'nm_xin') m = NM.xin(p);
      else if (/^nm_xin:/.test(a)) m = NM.xin(p, +a.split(':')[1]);
      else m = NM.ket(p, a.slice(3));
      S.npcMsg = m; if (typeof render === 'function') render();
    };
  }
})();
