/* HV — hộ vệ (chốt 2026-12-16): NPC thật, thuê theo tháng. 'cong' đi cùng (răn đe + đỡ trước), 'an' ẩn (chỉ hiện khi bị gây sự, đánh úp, có lúc tới chậm). Tối đa một mỗi kiểu.
   NPC giàu cũng thuê (p.hv = id hộ vệ; NHO.hoThan coi là người hộ thân). Nạp sau sinh_ke.js. Tắt: ?hv=0. Số tạm (CF). */
(function () {
  'use strict';
  if (!window.SK || typeof NPCS === 'undefined' || /[?&]hv=0(&|$)/.test(location.search)) return;
  const HV = window.HV = { dem: {} };
  const CF = HV.CF = { gia: { cong: 1.5, an: 3 }, ten: { cong: 'đi cùng', an: 'ẩn' }, nacMin: 3, pDen: 0.8, anBu: 1.5, rut: 0.5, doc: 1.2, pChet: 0.15, thuong: 3, phan: 0.04, phanTham: 0.55, phanGiau: 30, lay: 0.2, ncGiau: 8, pNc: 0.05 };
  const dem = k => { HV.dem[k] = (HV.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['hv', TH.idx()].concat(a).join('|'));
  const w = (p, k) => (p.tag_w || {})[k] || 0;
  const song = p => p && !p.vo && !p.chet && p.node !== '__chet__';
  const cua = k => { const c = (S.hv || {})[k]; const p = c && NPCS[c.id]; return song(p) ? p : null; };
  const dangLam = p => p.chu != null || p.gdinh != null || ['cong', 'an'].some(k => ((S.hv || {})[k] || {}).id === p.id);
  HV.gia = (p, k) => Math.round(SK.luong(p) * CF.gia[k]);
  HV.duoc = (p, k) => {
    if (!song(p) || p.nac < CF.nacMin || dangLam(p)) return false;
    if ((p.th || 0) >= 20) return false;
    return k === 'cong' || p.nac >= CF.nacMin + 2 || Math.max(w(p, 'am_hiem'), w(p, 'nhan_nai'), w(p, 'co_doc')) > 0;
  };
  HV.thue = (p, k) => {
    if (!HV.duoc(p, k)) return '"Việc này ta không nhận."';
    if (cua(k)) return `Bạn đã có hộ vệ ${CF.ten[k]} rồi.`;
    const g = HV.gia(p, k); if (S.bac < g) return `Không đủ bạc trả tháng đầu (${g}).`;
    S.bac -= g; p.bac = (p.bac || 0) + g; (S.hv || (S.hv = {}))[k] = { id: p.id, t: TH.idx() }; if (k === 'cong') p.node = S.node; dem('thue_' + k);
    return `"Được. Mỗi tháng ${g} bạc, ta lo phần an nguy cho ngươi."`;
  };
  HV.thoi = (k, ly) => { const p = cua(k); if (S.hv) delete S.hv[k]; if (p && ly) log(`${p.ten} thôi làm hộ vệ: ${ly}.`, 'm'); };
  HV.theo = () => { const p = cua('cong'); if (p) p.node = S.node; };
  const suc = p => (p.nac || 1) + Math.log2(window.NGHE ? NGHE.hsVk(p) : 1) * 2 - (p.bt > 0 ? 1.5 : 0);
  // ----- bị gây sự: hộ vệ đỡ trước. Trả {win:true} nếu người chơi khỏi phải đánh -----
  HV.battle = function (kho, ten, nac, o) {
    if (window.NHA && NHA.vienDo && NHA.vienDo(ten, nac)) return { win: true, ho_ve: true };   // nha_h2.js: đang ở nhà
    let k = null, p = cua('cong'); if (p) k = 'cong'; else { p = cua('an'); if (p) { if (rK('hv_den') < CF.pDen) k = 'an'; else log(`Hộ vệ ẩn của bạn không kịp tới.`, 'b'); } }
    if (!k) return battle(kho, ten, nac, o);
    if (k === 'cong' && suc(p) >= nac && rK('hv_rut') < CF.rut) { log(`${ten} thấy ${p.ten} đứng cạnh bạn thì rút lui.`, 'g'); dem('rut'); return { win: true, ho_ve: true }; }
    const x = suc(p) - nac + (k === 'an' ? CF.anBu : 0), ok = rK('hv_danh') < 1 / (1 + Math.exp(-CF.doc * x));
    if (ok) { log(`${k === 'an' ? 'Một bóng người bất ngờ lao ra: ' : ''}${p.ten} đánh lui ${ten} thay bạn.`, 'g'); dem('thang'); return { win: true, ho_ve: true }; }
    dem('thua');
    if (rK('hv_chet') < CF.pChet && window.KT && KT.choChet) { log(`${p.ten} đỡ cho bạn và bỏ mạng.`, 'b'); HV.thoi(k); KT.choChet(p, 'ho_ve'); }
    else { p.bt = Math.max(p.bt || 0, CF.thuong); log(`${p.ten} không địch nổi ${ten}, bị thương. ${ten} đã hao sức.`, 'b'); }
    return battle(kho, ten, Math.max(1, nac - 1), o);
  };
  window.gaySu = HV.battle;
  // ----- hằng tháng: trả lương, phản bội; NPC giàu thuê -----
  const thangNg = () => {
    for (const k of ['cong', 'an']) {
      const c = (S.hv || {})[k]; if (!c) continue; const p = cua(k); if (!p) { delete S.hv[k]; log('Hộ vệ của bạn đã không còn.', 'b'); continue; }
      const g = HV.gia(p, k);
      if (S.bac < g) { HV.thoi(k, 'bạn không đủ bạc trả công'); p.th = (p.th || 0) + 3; continue; }
      S.bac -= g; p.bac = (p.bac || 0) + g; if (k === 'cong') p.node = S.node;
      if (w(p, 'tham') >= CF.phanTham && S.bac >= SK.luong(p) * CF.phanGiau && rb('phan', p.id) < CF.phan) { const l = Math.round(S.bac * CF.lay); S.bac -= l; p.bac += l; HV.thoi(k); p.hc = (p.hc || 0) - 30; log(`${p.ten} ôm ${l} bạc của bạn bỏ trốn.`, 'b'); dem('phan'); }
    }
  };
  const thangNpc = () => {
    const nut = {}; const L = NPCS.filter(song); L.forEach(p => (nut[p.node] || (nut[p.node] = [])).push(p));
    for (const p of L) {
      if (p.hv != null) {
        const q = NPCS[p.hv], g = song(q) ? HV.gia(q, 'cong') : 0;
        if (!g || (p.bac || 0) < g) { if (q) delete q.chu; delete p.hv; continue; }
        p.bac -= g; q.bac = (q.bac || 0) + g; q.node = p.node; q.chu = p.id; dem('nc_tra'); continue;
      }
      if (p.chu != null) { const e = NPCS[p.chu]; if (!song(e) || e.hv !== p.id) delete p.chu; continue; }
      if ((p.bac || 0) < SK.luong(p) * CF.ncGiau || rb('thue', p.id) >= CF.pNc) continue;   // dịp gặp hộ vệ vừa ý; có thuê hay không do CN quyết
      const q = (nut[p.node] || []).find(x => x !== p && x.hv == null && HV.duoc(x, 'cong') && x.nac >= p.nac && (p.bac || 0) >= HV.gia(x, 'cong') * 6);
      if (q && window.CN && CN.hd.thue_hv ? CN.xet(p, 'thue_hv', { gia: HV.gia(q, 'cong'), khoa: 'hv' + q.id + '|' + TH.idx() }).diem > 0 : q && rb('thue', p.id) < CF.pNc) { p.hv = q.id; q.chu = p.id; dem('nc_thue'); }   // 139 G.12 bước 3: tự cân nhắc (an toàn ↔ tiền công)
    }
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); thangNg(); thangNpc(); return r; };
  // ----- giao diện -----
  if (window.DP && DP.htmlDaoTu) { const h = DP.htmlDaoTu; DP.htmlDaoTu = function () {
    const r = ['cong', 'an'].map(k => { const p = cua(k); return p ? `<p>${p.ten} (${CF.ten[k]}) — ${HV.gia(p, k)} bạc/tháng <button data-hv="${k}">Cho thôi</button></p>` : ''; }).join('');
    return h.apply(this, arguments) + `<h3>Hộ vệ</h3>${r || '<p class="m">Chưa có. Trò chuyện với người biết võ để thuê.</p>'}`; };
    if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); nt.querySelectorAll('[data-hv]').forEach(b => b.onclick = () => { HV.thoi(b.dataset.hv, 'bạn cho nghỉ'); if (window.UI && UI.ngan) UI.ngan.ve(); }); }; } }
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const c0 = cua('cong'); if (c0 && c0.node !== S.node && !(window.TG && TG.ngam)) { c0.node = S.node; if (typeof render === 'function') render(); return; }   // người đi cùng theo bạn sang nút mới
    const p = S.npc != null && NPCS[S.npc]; if (!p || p.vo || p.chet) return;
    document.querySelectorAll('.chon').forEach(c => { if (!c.querySelector('[data-na="chao"]')) return;
      for (const k of ['cong', 'an']) { if (c.querySelector(`[data-na="hv_${k}"]`) || !HV.duoc(p, k) || cua(k)) continue;
        const e = document.createElement('button'); e.className = c.querySelector('[data-na="chao"]').className; e.dataset.na = 'hv_' + k; e.innerHTML = `▸ Thuê hộ vệ ${CF.ten[k]}<small>${HV.gia(p, k)} bạc/tháng</small>`;
        e.onclick = () => { S.npcMsg = HV.thue(p, k); log(`${p.ten}: ${S.npcMsg}`, 'm'); render(); }; c.appendChild(e); } });
  }).observe(document.body, { childList: true, subtree: true });
})();
