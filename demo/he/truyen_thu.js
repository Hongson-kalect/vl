/* TT2 — N10c–e (the_gioi/126 C8, 128 C5): thu trò, truyền công, di vật. Nạp sau tu_tim.js. Tắt: ?tt2=0. Số tạm (CF).
   Chốt người dùng 2026-12-16: thầy chọn, miễn phí, được từ chối (= không chọn); truyền cho BẤT KỲ ai, ưu tiên học trò, cùng thế lực, hảo cảm cao;
   thầy chết → công pháp (tâm pháp trò còn thiếu) + đồ + bạc sang trò thân nhất. Trả ơn (N10d) nằm trong nho.js. */
(function () {
  'use strict';
  if (!window.NHO || !window.NHQ || !window.TH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]tt2=0(&|$)/.test(location.search), nacThay: 5, cach: 2, troMax: 3, pThu: 0.03, pTruyen: 0.08, nghia: 2, ngThu: 0.5, ngTruyen: 0.8, onThu: 20, onTruyen: 10 };
  const T = window.TRT = { CF, dem: {} };
  const dem = k => { T.dem[k] = (T.dem[k] || 0) + 1; };
  const { tg, bd } = NHO;
  const rb = (...a) => RNG.bam(['trt'].concat(a).join('|'));
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const knOf = id => (window.KN && KN.get ? KN.get(id) : null);
  const thanQ = (th, q) => ((bd(th, q) || { a: 0 }).a) / 100;
  // thầy nghe tin q vong ân (hoặc, với thầy chính trực, sát nhân / bất nhân) thì ngại nhận, ngại truyền
  const xau = (th, q) => { if (!window.TNP || !TNP.muc) return 0; const nghia = tg(th, 'nhan_tu', 'trong_nghia', 'chinh_truc'); return (TNP.muc(th, q, 'vong_an') * 2 + nghia * (TNP.muc(th, q, 'sat_nhan') + TNP.muc(th, q, 'bat_nhan'))) / 20; };
  // công pháp thầy có mà q chưa có (không truyền thần công), chọn bộ q lợi nhất
  const bai = (th, q) => { if (!th.kn || !q.kn || Object.keys(q.kn).length >= NHQ.CF.knToiDa) return null; let best = null, v0 = 0;
    for (const id in th.kn) { if (q.kn[id]) continue; const k = knOf(id); if (!k || k.pham === 'than') continue; const v = NHQ.giaTri(q, k); if (v > v0) { v0 = v; best = k; } } return best; };
  T.thang = () => {
    if (!CF.bat) return; const t = TH.idx(), tai = {};
    NPCS.forEach(p => { if (song(p)) (tai[p.node] = tai[p.node] || []).push(p); });
    for (const th of NPCS) {
      if (!song(th) || (th.nac || 1) < CF.nacThay) continue;
      const tot = 1 + CF.nghia * tg(th, 'nhan_tu', 'trong_nghia', 'chinh_truc'), gan = (tai[th.node] || []).filter(q => q !== th && (q.nac || 1) <= th.nac - CF.cach && !((bd(th, q) || {}).h >= 40));
      if (!gan.length) continue;
      const tro = NHO.troCua(th);
      if (tro.length < CF.troMax && rb('thu', th.id, t) < CF.pThu * tot) {
        let best = null, v0 = CF.ngThu;
        for (const q of gan) { if (NHO.thayCua(q)) continue; const v = QH.hop(th, q) - xau(th, q) + thanQ(th, q) + (th.k && th.k === q.k ? 0.5 : 0) + 0.3 * tg(q, 'ham_vo', 'kien_tri', 'trong_nghia'); if (v > v0) { v0 = v; best = q; } }
        if (best) { S.thay[best.id] = { thay: th.id, ngay: S.ngay }; NHO.on(best, th, CF.onThu, 'thu_do'); dem('thu_tro'); if (window.SU) SU.ghi('thu_do', th, best, th.node, {}); }
      }
      if (rb('truyen', th.id, t) < CF.pTruyen * tot) {
        const troId = new Set(NHO.troCua(th).map(q => q.id)); let best = null, k0 = null, v0 = CF.ngTruyen;
        for (const q of gan) { if (q.hoc) continue; const v = (troId.has(q.id) ? 2 : 0) + (th.k && th.k === q.k ? 1 : 0) + thanQ(th, q) * 1.5 - xau(th, q); if (v <= v0) continue; const k = bai(th, q); if (k) { v0 = v; best = q; k0 = k; } }
        if (best) { best.hoc = { id: k0.id, td: 0, can: window.KN ? KN.diemHoc(k0) : 100 }; NHO.on(best, th, CF.onTruyen, 'truyen_cong'); dem(troId.has(best.id) ? 'truyen_tro' : th.k && th.k === best.k ? 'truyen_phai' : 'truyen_ngoai'); }
      }
    }
  };
  // N10e: thầy chết → trò thân nhất giữ đồ, bạc; học ngay một công pháp còn thiếu
  T.diVat = (p, tro) => {
    const ke = tro.filter(q => q && !q.chet).sort((a, b) => thanQ(b, p) - thanQ(a, p) || a.id - b.id)[0]; if (!ke) return;
    ke.bac = (ke.bac || 0) + (p.bac || 0); p.bac = 0;
    for (const x in (p.tui || {})) { if (!(p.tui[x] > 0)) continue; ke.tui = ke.tui || {}; ke.tui[x] = (ke.tui[x] || 0) + p.tui[x]; delete p.tui[x]; }
    if (p.bau && p.bau.length) { ke.bau = (ke.bau || []).concat(p.bau); p.bau = []; }
    const k = bai(p, ke); if (k) { ke.kn[k.id] = { tang: 1, td: 0 }; dem('di_cong_phap'); }
    dem('di_vat'); if (window.SU) SU.ghi('di_vat', p, ke, ke.node, {});
  };
  if (window.KT && KT.choChet) { const c0 = KT.choChet; KT.choChet = function (p) {
    const tro = CF.bat && p && !p.chet ? NHO.troCua(p) : []; const r = c0.apply(this, arguments);
    if (tro.length && p.chet) { try { T.diVat(p, tro); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return r; }; }
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { T.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
