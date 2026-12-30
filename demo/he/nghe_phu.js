/* NGHE — nghề phụ y / đan / rèn (the_gioi/127; chốt người dùng 2026-12-16). Nạp sau to_doi.js. Tắt: ?nghe=0. Số tạm (CF).
   - 5 bậc theo dải (bậc n làm / chữa được dải n); bậc 3 nhận nghề (chữa, luyện thuê, rèn thuê), bậc 4 nhận học trò (≤ 3).
   - Tư chất nghề ai cũng có (lệch thấp), chỉ quyết tốc độ học; học không làm chậm tu võ; bỏ lâu mai một (không dưới nửa mức cao nhất).
   - Thợ chỉ kiếm bạc từ khách thật (bị thương, cần đan, cần binh khí); không sinh bạc.
   - Binh khí NPC p.vk = { d: dải, ben: tháng còn lại }: cộng sức giao đấu; mòn thì tụt một dải; thợ rèn rèn lại (tốn khoáng của kho nút).
   - Người chơi: học thầy hoặc tự luyện (cùng cơ chế), chữa / rèn / luyện đan cho NPC. */
(function () {
  'use strict';
  if (!window.NHO || !window.QH || !window.TH || !window.TN || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]nghe=0(&|$)/.test(location.search), nguong: [0, 6, 18, 36, 60, 90], nhanNghe: 3, nhanTro: 4, troMax: 3, tcHoc: 0.45, tcSan: 0.75, pHoc: 0.1, ca: 0.5, maiMot: 0.5,
    vkHs: 0.15, vkBen: 36, giaRen: 6, tai: 2, pLen: 0.35, ng: 25, ngThang: 2 };
  const N = window.NGHE = { CF, dem: {} };
  const dem = (k, v) => { N.dem[k] = (N.dem[k] || 0) + (v || 1); };
  const TEN = N.TEN = { y: 'y thuật', dan: 'luyện đan', ren: 'rèn' };
  const K = Object.keys(TEN), NL = TN.nl, { tg, luong, hop } = NHO;
  const rb = (...a) => RNG.bam(['nghe'].concat(a).join('|'));
  const song = p => p && !p.vo && !p.chet;
  const laNg = p => p === S;
  const KHOI = { y: /Thầy [Ll]ang|Y [Ss]ư|Đại [Pp]hu|Dược/, dan: /Dược|Đan|Thầy [Ll]ang/, ren: /Thợ [Rr]èn|Rèn|Thiết Tượng|Lò Đúc|Đúc/ };
  N.tc = (p, k) => {
    if (laNg(p)) { const tc = S.tc || {}; return Math.min(1, (k === 'dan' ? tc.dan || 0 : k === 'ren' ? tc.ren_duc || 0 : tc.y || 15) / 100); }
    return Math.min(1, Math.pow(rb('tc', p.id, k), 2.5) + 0.2 * tg(p, 'can_cu', 'tinh_mat', 'kien_tri'));
  };
  const khoi = (p, k) => { if (laNg(p)) return 0; const co = KHOI[k].test(p.cv || '') || (k === 'y' && p.tp === 'y_gia') || N.tc(p, k) >= CF.tcSan;   /* người tư chất cao đã hành nghề từ trước */ return co ? CF.nguong[rb('gioi', p.id, k) < CF.pLen ? 4 : 3] : 0; };
  N.diem = (p, k) => (p.ng && p.ng[k] != null ? p.ng[k] : khoi(p, k));
  const bacCua = d => { let b = 0; for (let i = 1; i < CF.nguong.length; i++) if (d >= CF.nguong[i]) b = i; return b; };
  N.bac = (p, k) => (CF.bat ? bacCua(N.diem(p, k)) : 0);
  N.them = (p, k, v) => { const cu = N.diem(p, k); (p.ng = p.ng || {})[k] = +Math.min(CF.nguong[5] + 10, cu + v).toFixed(2); (p.ngM = p.ngM || {})[k] = Math.max((p.ngM || {})[k] || 0, p.ng[k]); (p.ngT = p.ngT || {})[k] = TH.idx(); };
  // ---------- binh khí NPC ----------
  N.vk = p => p.vk || { d: song(p) && (p.nac || 1) >= 2 ? Math.max(0, dai(p.nac) - (rb('vk', p.id) < 0.5 ? 1 : 0)) : 0, ben: 1 + Math.floor(rb('ben', p.id) * CF.vkBen) };
  N.hsVk = p => { if (!CF.bat || laNg(p) || p.id == null) return 1; const v = N.vk(p); return v.d ? 1 + CF.vkHs * Math.min(1, v.d / dai(p.nac || 1)) : 1; };
  const giaRen = (p, d) => Math.round(luong(p) * CF.giaRen * d);
  const khoang = d => Object.keys(NL).filter(i => NL[i].g === 'khoang' && NL[i].d === d);
  // khoáng lấy từ kho nút gần thợ (≤ 3 bước, thợ trả)
  const muaKhoang = (th, d, p) => { if (!window.GV) return true; const ds = khoang(d); for (const n in (S.kho || {})) { if (hop(th.node, n) > 3) continue; for (const id of ds) if (S.kho[n][id] >= 1 && GV.mua(th, id, 1, n, 1 + 0.25 * hop(th.node, n))) { const t = NL[id].t; th.tui[t]--; if (!th.tui[t]) delete th.tui[t]; return true; } }
    // chợ không có (dải 3 trở lên, 2.3): khoáng từ kho thế lực của khách, trừ điểm cống hiến của khách
    if (p && p.k && window.TLV && TLV.xuat && ds.length) { const g = GV.goc(ds[0]), c = TLV.diem(p.nac, g); if ((p.diemCH || 0) >= c && TLV.coHang(p.k, g, d)) { p.diemCH -= c; TLV.xuat(p.k, g, d); dem('khoang_kho'); return true; } }
    return false; };
  N.muaKhoang = muaKhoang;   // phap_bao_npc.js: rèn pháp bảo cho NPC
  N.thang = () => {
    if (!CF.bat) return; const t = TH.idx(), tai = {}, tro = {};
    const ps = NPCS.filter(song);
    ps.forEach(p => { (tai[p.node] = tai[p.node] || []).push(p); if (p.hn) tro[p.hn.thay] = (tro[p.hn.thay] || 0) + 1; });
    for (const p of ps) {
      if (p.hn) { const th = NPCS[p.hn.thay], k = p.hn.k; if (!song(th) || N.bac(p, k) >= CF.nhanNghe) { if (song(th)) dem('tot_nghiep'); delete p.hn; } else N.them(p, k, (0.4 + N.tc(p, k)) * (th.node === p.node ? 1.5 : 0.5)); }
      else if (p.ng) { for (const k in p.ng) { if ((p.ngT || {})[k] >= t - 1) continue; const san = ((p.ngM || {})[k] || 0) / 2; if (p.ng[k] > san) p.ng[k] = +Math.max(san, p.ng[k] - CF.maiMot).toFixed(2); } }
      else if (rb('hoc', p.id, t) < CF.pHoc * (window.CHH ? CHH.hs(p, 'hocNghe') : 1)) { const k = K.slice().sort((a, b) => N.tc(p, b) - N.tc(p, a))[0];
        if (N.tc(p, k) >= CF.tcHoc && !KHOI[k].test(p.cv || '')) { const th = (tai[p.node] || []).find(q => q !== p && N.bac(q, k) >= CF.nhanTro && (tro[q.id] || 0) < CF.troMax); if (th) { p.hn = { k, thay: th.id }; tro[th.id] = (tro[th.id] || 0) + 1; NHO.on(p, th, 10, 'day_nghe'); dem('hoc_' + k); } } }
    }
    // thợ rèn: khách là NPC võ có binh khí thấp hơn dải của mình
    const soDon = {}, thoRen = ps.filter(q => N.bac(q, 'ren') >= CF.nhanNghe);   // lọc trước thợ rèn, khỏi quét cả thế giới cho mỗi khách
    for (const p of ps) {
      if ((p.nac || 1) < 2) continue;
      const v = p.vk || (p.vk = N.vk(p)); if (--v.ben <= 0) { v.d = Math.max(0, v.d - 1); v.ben = CF.vkBen; dem('vk_mon'); }
      const d = dai(p.nac); if (v.d >= d) continue; const gia = giaRen(p, d); if ((p.bac || 0) < gia / 0.7) { dem('thieu_bac_ren'); continue; }
      let th = null; for (const q of thoRen) { if (q === p || (soDon[q.id] || 0) >= CF.tai || q.bt > 0 || N.bac(q, 'ren') < Math.max(CF.nhanNghe, d) || hop(p.node, q.node) > 1) continue; if (!th || N.bac(q, 'ren') > N.bac(th, 'ren')) th = q; }
      if (!th) { dem('khong_tho'); continue; }
      if (!muaKhoang(th, d, p)) { dem('het_khoang'); continue; }
      p.bac -= gia; th.bac = (th.bac || 0) + gia; v.d = d; v.ben = CF.vkBen; soDon[th.id] = (soDon[th.id] || 0) + 1; N.them(th, 'ren', CF.ca); dem('ren'); dem('bac_ren', gia);
    }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { try { N.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return t0.apply(this, arguments); };
  // ---------- người chơi ----------
  const conLuot = () => { const t = TH.idx(); const x = S.ngLuot && S.ngLuot.t === t ? S.ngLuot : (S.ngLuot = { t, n: 0 }); return CF.ngThang - x.n; };
  const tonTam = () => { const ng = TH.tam(CF.ng * (window.NHA && NHA.heTam ? NHA.heTam() : 1)); if ((S.tam || 0) < ng) { log('Không đủ tinh lực.', 'b'); return false; } S.tam -= ng; return true; };
  const thayDay = k => { const h = S.hn, th = h && h.k === k && NPCS[h.thay]; return song(th) && th.node === S.node ? th : null; };
  N.tuLuyen = k => { if (!CF.bat) return false; if (conLuot() <= 0) return log('Tháng này tay đã mỏi, không luyện nghề thêm được.', 'b'), false; if (!tonTam()) return false; S.ngLuot.n++;
    const b0 = N.bac(S, k); N.them(S, k, (0.4 + N.tc(S, k)) * (thayDay(k) ? 1.5 : 1) * 2); const b = N.bac(S, k); dem('ng_luyen'); log(b > b0 ? `Nghề ${TEN[k]} lên bậc ${b}.` : `Bạn mài giũa ${TEN[k]}.`, b > b0 ? 'a' : 'm'); return true; };
  const than = p => { const td = thaiDo(p); return td === 'tin_can' || td === 'than_thien'; };
  N.xinHoc = (p, k) => { if (N.bac(p, k) < CF.nhanNghe || !than(p)) return '"Nghề không truyền cho người dưng."'; S.hn = { k, thay: p.id }; dem('ng_hoc'); log(`${p.ten} nhận dạy bạn ${TEN[k]}.`, 'a'); return '"Muốn học thì chịu khó mà luyện. Ở gần ta, ta chỉ cho."'; };
  const nguyen = (g, d, n) => { const ds = Object.keys(S.tui || {}).filter(t => S.tui[t] > 0 && Object.values(NL).some(x => x.t === t && x.g === g && x.d === d)); const lay = []; for (const t of ds) for (let i = 0; i < S.tui[t] && lay.length < n; i++) lay.push(t); return lay.length >= n ? lay : null; };
  // việc làm cho khách p: null = làm được, chuỗi = lý do
  N.viec = {
    chua: { k: 'y', co: p => p.nang > 0, ten: 'Chữa thương cho', can: p => N.bac(S, 'y') < 1 ? 'chưa biết y thuật' : null,
      lam: p => { const s = 1 + N.bac(S, 'y') * 1.5, need = CTH.CF.cap[p.nang], gia = Math.round((window.NHQ && NHQ.giaChua ? NHQ.giaChua(p) : luong(p) * 2) * p.nang);
        if (s >= need) { p.nang = 0; p.nangT = 0; p.bt = 0; } else if (s >= need - 2) { p.nang--; p.bt = Math.max(0, p.bt - 4); if (!p.nang) p.nangT = 0; } else { p.bt += 2; p.hc = (p.hc || 0) - 5; return '"Ngươi chữa thế này thì hại người!" (nặng thêm)'; }
        p.cT = TH.idx(); N.them(S, 'y', 1); const v = Math.min(gia, Math.floor(p.bac || 0)); p.bac -= v; S.bac += v; p.hc = (p.hc || 0) + 10; NHO.on(p, { id: 'nc' }, 0, 'chua_nc'); return `"Đa tạ." (+${v} bạc, ${p.nang ? 'đỡ một phần' : 'khỏi hẳn'})`; } },
    ren: { k: 'ren', co: p => (p.nac || 1) >= 2 && N.vk(p).d < dai(p.nac), ten: 'Rèn binh khí cho', can: p => { const d = dai(p.nac); return N.bac(S, 'ren') < d ? `cần nghề rèn bậc ${d}` : !nguyen('khoang', d, 1) ? `cần một khoáng dải ${d}` : (p.bac || 0) < giaRen(p, d) ? 'họ không đủ bạc' : null; },
      lam: p => { const d = dai(p.nac), gia = giaRen(p, d); themVat(nguyen('khoang', d, 1)[0], -1); p.bac -= gia; S.bac += gia; p.vk = { d, ben: CF.vkBen }; p.hc = (p.hc || 0) + 5; N.them(S, 'ren', 1); return `"Kiếm tốt!" (+${gia} bạc)`; } },
    dan: { k: 'dan', co: p => !!(window.DP && DP.du(p)), ten: 'Luyện đan đột phá cho', can: p => { const d = dai(p.nac); return !window.DAN ? 'không' : N.bac(S, 'dan') < d ? `cần nghề đan bậc ${d}` : !nguyen('duoc_lieu', d, 2) ? `cần 2 dược liệu dải ${d}` : (p.bac || 0) < Math.round(DAN.gia('dot_pha', d, 0) * 0.6) ? 'họ không đủ bạc' : null; },
      lam: p => { const d = dai(p.nac), gia = Math.round(DAN.gia('dot_pha', d, 0) * 0.6); nguyen('duoc_lieu', d, 2).forEach(t => themVat(t, -1)); p.bac -= gia; S.bac += gia; const ten = DAN.ten('dot_pha', d, 0); p.tui = p.tui || {}; p.tui[ten] = (p.tui[ten] || 0) + 1; p.hc = (p.hc || 0) + 5; N.them(S, 'dan', 1); return `"Đan này đáng giá." (+${gia} bạc)`; } }
  };
  N.lam = (p, v) => { const x = N.viec[v]; if (!x || !x.co(p)) return '"Ta không cần."'; const ly = x.can(p); if (ly) { log(`Chưa làm được: ${ly}.`, 'b'); return `(${ly})`; } if (!tonTam()) return '(không đủ tinh lực)'; dem('ng_' + v); const r = x.lam(p); log(`${x.ten} ${p.ten}.`, 'g'); return r; };
  if (window.CTC && CTC.lam) { const l0 = CTC.lam; CTC.lam = function (id) { const ok = l0.apply(this, arguments); const c = CTC.BY[id]; if (ok && c && CF.bat) N.them(S, c.nghe === 'dan' ? 'dan' : 'ren', 1); return ok; }; }
  if (window.DP) {
    const dh = DP.htmlDaoTu; if (dh) DP.htmlDaoTu = function () {
      let r = dh.apply(this, arguments); if (!CF.bat) return r; const th = S.hn && NPCS[S.hn.thay];
      r += '<h3>Nghề phụ</h3>' + (song(th) ? `<p class="m">Đang theo ${th.ten} học ${TEN[S.hn.k]} (ở cùng chỗ thì học nhanh hơn).</p>` : '') +
        K.map(k => `<p>${TEN[k]}: bậc ${N.bac(S, k)} <button data-nghe="${k}">Luyện (${CF.ng} tinh lực)</button></p>`).join('') + `<p class="m">Còn ${conLuot()} lượt luyện tháng này.</p>`;
      return r; };
    if (DP.gan) { const g1 = DP.gan; DP.gan = function (nt) { g1.apply(this, arguments); nt.querySelectorAll('[data-nghe]').forEach(b => b.onclick = () => { N.tuLuyen(b.dataset.nghe); if (window.UI && UI.ngan) UI.ngan.ve(); }); }; }
  }
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const p = CF.bat && S.npc != null && NPCS[S.npc]; if (!song(p) || p.node !== S.node) return;
    document.querySelectorAll('.chon').forEach(c => { if (!c.querySelector('[data-na="chao"]')) return;
      const nut = (na, chu, phu, f) => { if (c.querySelector(`[data-na="${na}"]`)) return; const e = document.createElement('button'); e.className = 'u-btn'; e.dataset.na = na; e.innerHTML = `▸ ${chu}<small>${phu}</small>`; e.onclick = () => { S.npc = p.id; S.npcMsg = f(); render(); }; c.appendChild(e); };
      for (const v in N.viec) { const x = N.viec[v]; if (x.co(p) && N.bac(S, x.k) >= 1) nut('nghe_' + v, x.ten + ' họ', x.can(p) || `${CF.ng} tinh lực`, () => N.lam(p, v)); }
      for (const k of K) if (N.bac(p, k) >= CF.nhanNghe && than(p) && !(S.hn && S.hn.thay === p.id && S.hn.k === k)) nut('hoc_' + k, `Xin học ${TEN[k]}`, `thầy bậc ${N.bac(p, k)}`, () => N.xinHoc(p, k)); });
  }).observe(document.body, { childList: true, subtree: true });
})();
