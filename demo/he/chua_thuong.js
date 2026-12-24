/* CTH — N6 chữa thương / cứu người (the_gioi/126 C1, Q1 đã chốt: có bậc trọng thương nhiều tháng). Tắt bằng ?cth=0.
   • Trọng thương `p.nang` (1–3) khi bt ≥ 6: KHÔNG tự khỏi (bt bị giữ), kéo dài `p.nangT` tháng; không ai chữa quá CF.chet tháng → chết vì thương.
   • Người bị thương nặng mỗi tháng tìm người chữa: thầy thuốc (y_gia) / người có nhan_tu và nấc đủ, cùng nút hoặc kề (đi tới, DCH 'chua').
     Đường nhờ: trực tiếp (bạn a ≥ 50: miễn phí, ghi ơn) / trả phí (giá chữa × bậc, có bạc) / y quán (không có thầy NPC: trả phí quán, thầy vô danh, chữa tới bậc 1).
   • Kết quả theo sức thầy so với bậc (xác định): đủ → khỏi; thiếu ≤2 → giảm 1 bậc, bt −4; thiếu hơn → chữa sai: nặng thêm (bt +2).
   • Mỗi thầy chữa tối đa CF.tai người/tháng. */
(function () {
  'use strict';
  if (!window.NHO || !window.QH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]cth=0(&|$)/.test(location.search), nang: 6, chet: 9, tai: 3, kenh: 2, giaBac: 1.0, sucY: 2, cap: [0, 3, 5, 7] };
  const CTH = window.CTH = { CF, dem: {} };
  const dem = k => { CTH.dem[k] = (CTH.dem[k] || 0) + 1; const d = S.xh && S.xh.dem; if (d) d['cth_' + k] = (d['cth_' + k] || 0) + 1; };
  const { tg, bd, hop, luong } = NHO, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const gia = p => (window.NHQ && NHQ.giaChua ? NHQ.giaChua(p) : luong(p) * 2) * CF.giaBac;
  const nghe = () => window.NGHE && NGHE.CF.bat;
  const suc = h => (nghe() ? Math.max(1 + 1.5 * NGHE.bac(h, 'y'), (h.nac || 0) * 0.5) : (h.nac || 0) + (h.tp === 'y_gia' ? CF.sucY : 0)) + Math.round(2 * tg(h, 'tinh_mat', 'can_cu', 'nhan_tu'));
  const laThay = h => (nghe() ? NGHE.bac(h, 'y') >= NGHE.CF.nhanNghe : h.tp === 'y_gia') || tg(h, 'nhan_tu') >= 0.55;
  const tai = h => { const k = TH.idx(); if (h.cTai !== k) { h.cTai = k; h.cN = 0; } return h.cN; };
  const coQuan = n => ((DATA.dia_diem || {})[n] || { dia_diem: [] }).dia_diem.some(d => /^(y_quan|y_duong|vu_y|duoc_vuong|duoc_duong)/.test(String(d.id)) || /y_quan|duoc/.test(String(d.id)) ? !(window.ND && ND.dong(n, d.id)) : false);   // y quán đang đóng cửa thì không tính (cap_noi.js)
  CTH.coQuan = coQuan;
  CTH.nang = p => p.nang || 0;
  // ghi thương mới (NHO.gt gọi): hp còn lại của người thua
  CTH.thuong = (L, hp) => { if (!CF.bat) { L.bt = Math.max(L.bt || 0, hp != null && hp < 0.2 ? 7 : 3); return; }   // ?cth=0: chỉ thương (bt), không cờ nang
    if (hp != null && hp < 0.2) { L.bt = Math.max(L.bt || 0, 7); if (!L.nang) { L.nang = 2; L.nangT = 0; } dem('thuong_nang'); } else L.bt = Math.max(L.bt || 0, 3); };
  const chua = (P, h, ky) => {   // P bệnh nhân, h thầy (null = thầy quán vô danh)
    const need = CF.cap[P.nang], s = (h ? suc(h) : CF.cap[1] + 0) + (window.TRAN ? 2 * TRAN.cua('khoi_thuong', P) : 0); let kq;
    if (s >= need) { P.nang = 0; P.nangT = 0; P.bt = 0; kq = 'khoi'; }
    else if (s >= need - 2) { P.nang--; P.bt = Math.max(0, P.bt - 4); if (P.nang <= 0) { P.nang = 0; P.nangT = 0; } kq = 'giam'; }
    else { P.bt += 2; kq = 'sai'; }
    dem('chua_' + kq); dem('chua_' + ky); if (h && kq !== 'sai' && nghe()) NGHE.them(h, 'y', NGHE.CF.ca); P.cT = TH.idx(); return kq; };
  CTH.thang = () => {
    const k = TH.idx(); const ps = NPCS.filter(p => !p.vo && !p.chet);
    for (const p of ps) {
      if (!p.nang && p.bt >= CF.nang) { p.nang = p.bt >= 10 ? 3 : 2; p.nangT = 0; dem('nang_moi'); }
      if (!p.nang) { p.chuaDen = null; continue; }
      if (p.cT === k) { continue; }   // đã được chữa trong tháng này (chon.js / đường khác)
      // tìm thầy: cùng nút trước, rồi kề (≤ CF.kenh)
      const lo = [], need = CF.cap[p.nang];
      for (const h of ps) { if (h === p || !laThay(h) || h.nang || (h.giam || 0) > S.ngay || tai(h) >= CF.tai) continue; const d = h.node === p.node ? 0 : hop(p.node, h.node); if (d > CF.kenh) continue; const b = bd(h, p) || { a: 0, h: 0 }, ban = b.a >= 50 && b.h < 30, gi = Math.round(gia(p) * p.nang);
        if (b.h >= 40) continue;   // thù thì không chữa
        const rd = ban ? 'tt' : ((p.bac || 0) >= gi ? 'phi' : (tg(h, 'nhan_tu', 'trong_nghia') >= 0.6 ? 'tt' : null)); if (!rd) continue;
        const kn = suc(h) >= need ? 1 : (suc(h) >= need - 2 ? 0.5 : -0.5); lo.push({ h, d, rd, gi, sc: kn * 2 - d * 0.5 + (rd === 'tt' ? 0.3 : 0) + (rd === 'phi' ? (-gi / Math.max(100, p.bac)) : 0) + 0.2 * tg(h, 'nhan_tu') }); }
      lo.sort((a, b) => b.sc - a.sc); const t = lo[0];
      if (t && t.sc > -0.4) {
        if (t.d > 0) { p.chuaDen = t.h.node; dem('di_tim_thay'); }
        else { t.h.cN = tai(t.h) + 1; if (t.rd === 'phi') { p.bac -= t.gi; t.h.bac = (t.h.bac || 0) + t.gi; } else NHO.on(p, t.h, 15, 'chua');
          const kq = chua(p, t.h, t.rd); if (window.SU) SU.ghi('chua_thuong', t.h, p, p.node, { kq, rd: t.rd }); p.chuaDen = null; }
      } else if (coQuan(p.node) && (p.bac || 0) >= gia(p) * p.nang) { p.bac -= Math.round(gia(p) * p.nang); chua(p, null, 'quan'); p.chuaDen = null; }
      else if (!coQuan(p.node)) { /* tìm nút có y quán gần */ const gan = Object.keys(NODE).filter(n => coQuan(n) && hop(p.node, n) <= CF.kenh).sort((a, b) => hop(p.node, a) - hop(p.node, b))[0]; if (gan && (p.bac || 0) >= gia(p) * p.nang) { p.chuaDen = gan; dem('di_y_quan'); } }
      if (p.cT !== k) {   // không ai chữa được: kéo dài
        p.nangT = (p.nangT || 0) + 1; p.bt = Math.max(p.bt, CF.nang); dem('chua_that_bai');
        if (p.nangT >= CF.chet && !XH.vital(p)) { XH.chet(p, null, 'chết vì thương nặng không được chữa'); dem('chet_vi_thuong'); if (window.SU) SU.ghi('chet_thuong', null, p, p.node, {}); }
        else if (p.nangT >= CF.chet - 3 && p.nang < 3) { p.nang++; dem('nang_them'); } }
    } };
  CTH.den = p => p.nang ? p.chuaDen || null : null;
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.cth) { tk.cth = t; CTH.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
