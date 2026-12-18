/* CẠNH TRANH KINH DOANH GIỮA NGƯỜI (the_gioi/132, người dùng 2026-12-18: «các bên có dạng cạnh tranh, tạo thù hận / ganh đua / hợp tác dựa vào bạc, ảnh hưởng, đầu mối»).
   Nạp sau gia_pha_keo.js. Tắt: ?ctr=0. Số tạm (CTR.CF). Chủ các cơ sở cùng loại (xưởng cùng nút, vườn cùng nước) vượt sức chợ (NHA.canh < 1):
   - Hợp tác: người nhà, hoặc quý nhau (hảo cảm hai chiều ≥ htA) → chia khách, bớt chật (heCanh), quý nhau thêm.
   - Ganh đua: g[A>B] (0–100) tăng theo độ chật × (B mạnh hơn A: bạc, nấc, mối) × tính cách A; nguội dần. g đủ cao thì hận cá nhân tăng.
   - Hành động tiêu cực (bot cân nhắc qua CHON, cạnh gd_binh_yen): nói xấu (g ≥ 30), hãm hại (g ≥ 50: chặn mối vườn / tung tin / thuê quấy phá, tốn bạc, thành bại theo sức hai bên, bị lộ thì nạn nhân hận và người nhà hận lan qua SU).
   - Hận đủ sâu thì phá nhà (gia_pha_keo.js, mở rộng: hận cá nhân với người trong nhà, không chỉ báo thù).
   Dữ liệu: S.gd.ctr['a>b'] = g; h.ctHT (số người hợp tác), h.ctHai = {den, m}. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.NHA || !NHA.canh || !window.GDX || !window.QH || !window.GD || !window.TH || /[?&]ctr=0(&|$)/.test(location.search)) return;
  const CF = { tang: 6, nguoi: 3, nguongChe: 30, nguongHam: 50, nguongHan: 50, hanTang: 3, htA: 50, htBu: 0.25, htMax: 0.6, hamGia: 6, hamP: 0.4, lo: 0.35, hamThang: 3, hamM: 0.7, cheThang: 2, cheM: 0.92, chanMoi: 6, toiDa: 8, hanHam: 8, hanLo: 12, hanChe: 6, htThem: 1 };   // tạm
  const CTR = window.CTR = { CF };
  const rb = (...a) => RNG.bam(['ctr', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo && !(q.giam > S.ngay);
  const tg = (p, k) => (p.tag_w || {})[k] || 0;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const quoc = n => (NODE[n] || {}).quoc_gia;
  const chuC = h => { for (const i of h.ds) { const p = i === 'nc' ? S : NPCS[i]; if (p === S || song(p)) return p; } return null; };
  const suc = (h, o) => 2 * Math.log2(2 + ((h.kho && h.kho.bac) || 0) / 100) + (o.nac || 1) + (window.VUON && VUON.moiCua && h.ct && h.ct.vuon && VUON.moiCua(h) ? 3 : 0);
  const aff = (a, b) => QH.cap(a, b).a || 0;
  const bao = (t, node) => { if (window.XH && XH.ghi) XH.ghi(t, node); };

  // hệ số chật sau khi tính hợp tác và bị hãm (nha_h2.js gọi cho xưởng / vườn)
  NHA.heCanh = (h, k, base) => { let r = base; if (h.ctHT) r = r + (1 - r) * Math.min(CF.htMax, CF.htBu * h.ctHT); if (h.ctHai && h.ctHai.den > TH.idx()) r *= h.ctHai.m; return r; };

  const hai = (h, m, thang) => { const t = TH.idx(); if (!h.ctHai || h.ctHai.den <= t || m < h.ctHai.m) h.ctHai = { den: t + thang, m }; };
  const lo = (P, K, ok, node, hK) => {   // bị lộ: nạn nhân hận, người nhà hận lan qua SU
    if (K !== S) { const x = QH.cap(K, P); x.h = cl((x.h || 0) + (ok ? CF.hanHam : CF.hanLo), 0, 100); x.a = Math.max(0, (x.a || 0) - 8); }
    if (K !== S && window.SU) SU.ghi('ham', P, K, node, { ok }); dem('ct_ham_lo');
    bao(`${P.ten} bị đồn đã giở trò hãm làm ăn của ${K === S ? 'bạn' : K.ten}.`, node);
    if (K === S) log(`Có người hãm làm ăn của nhà bạn (nghi ${P.ten}).`, 'b'); };
  const ham = (P, K, hP, hK, k, node) => {
    const gia = Math.round(SK.luong(P) * CF.hamGia); if ((P.bac || 0) < gia) { dem('ct_ham_ngheo'); return; }
    if (window.HQ && HQ.can && HQ.can('thach', P, K, node) === 'bo') { dem('ct_ham_bo'); return; }
    P.bac -= gia; dem('ct_ham'); dem('ct_ham_bac', gia);
    const sP = suc(hP, P), sK = suc(hK, K), pOk = cl(CF.hamP + 0.4 * (sP - sK) / (sP + sK), 0.1, 0.9), ok = rb('ham', P.id, K.id) < pOk;
    if (ok) { dem('ct_ham_ok');
      if (k === 'vuon' && hK.moi != null) { delete hK.moi; hK.moiCam = TH.idx() + CF.chanMoi; dem('ct_chan_moi'); if (K === S) log('Nhà bạn bị cắt mất mối hàng.', 'b'); }
      else hai(hK, CF.hamM, CF.hamThang); }
    if (!ok || rb('lo', P.id, K.id) < CF.lo) lo(P, K, ok, node, hK); };
  const che = (P, K, hK, node) => {
    if (window.HQ && HQ.can && HQ.can('che', P, K, node) === 'bo') return;
    dem('ct_che'); hai(hK, CF.cheM, CF.cheThang);
    if (K !== S) { const x = QH.cap(K, P); x.h = cl((x.h || 0) + CF.hanChe, 0, 100); x.a = Math.max(0, (x.a || 0) - 4); if (window.SU) SU.ghi('che', P, K, node, {}); }
    bao(`${P.ten} nói xấu hàng của ${K === S ? 'bạn' : K.ten} ngoài chợ.`, node); };

  const cap = (A, B, k, s) => {   // A nhìn B (cùng nghề): hợp tác hoặc ganh đua
    const P = A.o, K = B.o, G = S.gd.ctr, key = P.id + '>' + (K === S ? 'nc' : K.id); let g = G[key] || 0;
    const hop = K !== S && (GD.nguoiNha(P, K) || (aff(P, K) >= CF.htA && aff(K, P) >= CF.htA));
    if (hop) { A.h.ctHT = (A.h.ctHT || 0) + 1; if (P.id < K.id) { for (const [x, y] of [[P, K], [K, P]]) { const z = QH.cap(x, y); z.a = cl((z.a || 0) + CF.htThem, 0, 100); } dem('ct_hop_tac'); } if (g) G[key] = Math.max(0, g - CF.nguoi * 2); return; }
    const sA = suc(A.h, P), sB = suc(B.h, K);
    const f = Math.max(0.3, 1 + 0.5 * (tg(P, 'hay_ghet') + tg(P, 'hieu_thang') + tg(P, 'ai_ky') + tg(P, 'tham')) - 0.5 * (tg(P, 'nhan_tu') + tg(P, 'nhan_nai')));
    g = cl(g + CF.tang * s * (1 + 0.6 * (sB > sA ? 1 : 0)) * f - CF.nguoi, 0, 100);
    if (g > 0) G[key] = g; else delete G[key];
    if (g >= CF.nguongHan && K !== S) { const x = QH.cap(P, K); x.h = cl((x.h || 0) + CF.hanTang, 0, 100); x.a = Math.max(0, (x.a || 0) - 1); dem('ct_han'); }
    if (g < CF.nguongChe || !song(P)) return;
    const boi = { gd_binh_yen: 1, gd_ct_che: 0.25 + 0.5 * g / 100 }; if (g >= CF.nguongHam) boi.gd_ct_ham = 0.2 + 0.5 * (g - CF.nguongHam) / (100 - CF.nguongHam);
    const ch = GDX.chon(P, 'ct' + (K === S ? 'nc' : K.id), boi), node = A.h.nut;
    if (ch === 'gd_ct_che') che(P, K, B.h, node); else if (ch === 'gd_ct_ham') ham(P, K, A.h, B.h, k, node); };

  CTR.thang = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.ctrT === t) return; S.gd.ctrT = t; S.gd.ctr = S.gd.ctr || {};
    const nhas = Object.values(S.gd.nha); nhas.forEach(h => { h.ctHT = 0; });
    for (const k of ['xuong', 'vuon']) {
      const grp = {}; for (const h of nhas) { if (!h.ds.length || !h.ct || !h.ct[k] || (h.dong && h.dong[k])) continue; const o = chuC(h); if (!o) continue; const key = k === 'xuong' ? h.nut : (quoc(h.nut) || '?'); (grp[key] = grp[key] || []).push({ h, o }); }
      for (const key of Object.keys(grp)) { let L = grp[key]; if (L.length < 2) continue; L.sort((a, b) => suc(b.h, b.o) - suc(a.h, a.o)); L = L.slice(0, CF.toiDa);
        for (const A of L) { if (A.o === S) continue; const s = 1 - NHA.canh(A.h, k); for (const B of L) if (A !== B && A.o !== B.o) cap(A, B, k, s); } } }
    for (const key of Object.keys(S.gd.ctr)) { const [a] = key.split('>'); if (!song(NPCS[+a])) delete S.gd.ctr[key]; }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { CTR.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
