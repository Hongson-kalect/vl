/* SK — N4 (chốt 2026-12-16): ăn uống theo mức sống, đói, tích cốc đan, tiêu khiển, thuế nha môn, phí tu luyện. Cùng luật NPC và người chơi. Nạp sau nghe_phu.js. Tắt: ?sk=0. Số tạm (CF).
   - Mức sống 0–3: cơm nhà / quán / tửu lâu / xa hoa, giá = lương đại cảnh giới × he. Sống dưới mức quen → tâm trạng xấu (tm > 0) → tu chậm.
   - Đại cảnh giới ≥ 3 cần linh thực (chỉ có ở nơi lớn hơn thôn); chỉ có cơm thường thì không chết nhưng tu chậm.
   - Đói (không tiền, không đan): tu chậm, đánh yếu; đói liền ≥ 2 × đại cảnh giới tháng thì có thể chết. Ăn lại: giá × (1 + số tháng đói), tối đa ×4.
   - Tích cốc đan phẩm = dải: cùng đại cảnh giới no 3 tháng, đan thấp hơn 1 bậc no 1 tháng; không uống chồng; chỉ tự dùng khi không ăn được. */
(function () {
  'use strict';
  if (!window.NHQ || !window.DP || !window.TH || typeof NPCS === 'undefined' || /[?&]sk=0(&|$)/.test(location.search)) return;
  const SK = window.SK = { dem: {} };
  const CF = SK.CF = { ten: ['cơm nhà', 'quán ăn', 'tửu lâu', 'xa hoa'], viecThang: 15, he: [0.2, 0.5, 1, 2.5], duTru: { phung: 1, thuong: 2, kiem: 4 }, tran: { phung: 3, thuong: 2, kiem: 1 }, giau: 6, nha: 0.5,
    no: 0.85, doiTu: 0.6, doiSuc: 0.85, comTu: 0.85, thieuPhiTu: 0.8, tmTu: 0.08, tmVui: 0.03, tmMax: 4, hanDoi: 2, pChet: 0.35, anLaiMax: 4,
    tcGia: 1, tcThang: [3, 1], tcDuTru: 4, thue: 0.05, phiTu: 0.05, bacPay: 1.2, bacThang: 0.45, tlGia: 1, ruouGia: 0.4, choi: 0.25, doiHp: 0.1, doiSan: 0.12 };
  const dem = (k, n) => { SK.dem[k] = (SK.dem[k] || 0) + (n || 1); };
  const rb = (...a) => RNG.bam(['sk', TH.idx()].concat(a).join('|'));
  const dN = n => dai(Math.max(1, Math.min(19, n || 1)));
  const luong = SK.luong = ai => NHQ.luong(ai) * CF.viecThang;   // thu nhập một tháng ≈ lương một việc × 15 (đo: ròng ~14×)
  const lon = SK.lon = nut => { const o = (DATA.dia_diem || {})[nut]; return !!(o && o.khuon !== 'thon'); };
  const w = (p, ...k) => Math.max(0, ...k.map(x => (p.tag_w || {})[x] || 0));
  SK.kieu = p => p === S ? 'thuong' : w(p, 'can_cu', 'nhan_nai', 'co_doc') > w(p, 'phong_tung', 'hu_vinh', 'hao_phong', 'tham') ? 'kiem' : w(p, 'phong_tung', 'hu_vinh', 'hao_phong', 'tham') > 0.3 ? 'phung' : 'thuong';
  SK.gia = (ai, k) => Math.max(1, Math.round(luong(ai) * CF.he[k] * (ai === S && S.node === S.nha && k < 2 ? CF.nha : 1)));
  SK.giaTc = d => Math.max(1, Math.round(luong({ nac: (d - 1) * 4 + 1 }) * CF.tcGia));
  const ten = SK.tenTc = d => DAN.ten('tich_coc', d, 0);
  const soThang = (ai, d) => { const nd = dN(ai.nac); return d === nd ? CF.tcThang[0] : d === nd - 1 ? CF.tcThang[1] : 0; };
  const dangNo = SK.dangNo = ai => !!(ai.coc && ai.coc.den > TH.idx());
  const uong = (ai, d) => { const n = soThang(ai, d); if (!n) return false; ai.coc = { den: TH.idx() + n }; dem('tc_dung'); return true; };
  // ----- đan tích cốc: giá, hiệu quả, uống tay -----
  if (window.DAN) {
    const g0 = DAN.gia; DAN.gia = (loai, d, ph) => loai === 'tich_coc' ? SK.giaTc(d) : g0(loai, d, ph);
    const h0 = DAN.hq; DAN.hq = (ai, loai, d, ph) => loai === 'tich_coc' ? soThang(ai, d) / CF.tcThang[0] : h0(ai, loai, d, ph);
    const u0 = DAN.dung; DAN.dung = (ai, loai, d, ph, ds) => { if (loai !== 'tich_coc') return u0(ai, loai, d, ph, ds);
      if (dangNo(ai)) return { ok: false, ly: 'viên trước còn hiệu lực' }; if (!uong(ai, d)) return { ok: false, ly: d > dN(ai.nac) ? 'chưa đủ cảnh giới' : 'đan quá thấp, không đỡ đói' };
      return { ok: true, hq: soThang(ai, d) / CF.tcThang[0] }; };
  }
  // ----- tác động -----
  SK.hsTu = ai => { if (!ai) return 1; let h = (ai.nhin ? CF.doiTu : 1) * (ai.comThuong ? CF.comTu : 1) * (ai.thieuPhi ? CF.thieuPhiTu : 1); const t = ai.tm || 0; return h * (t > 0 ? 1 / (1 + CF.tmTu * t) : 1 - CF.tmVui * t); };
  SK.hsTran = p => (p && p.nhin ? CF.doiSuc : 1);
  const tb0 = DP.tuBuoi; DP.tuBuoi = (nac, ai) => tb0(nac, ai) * SK.hsTu(ai || S);
  const tm = (ai, n) => { ai.tm = Math.max(-2, Math.min(CF.tmMax, (ai.tm || 0) + n)); };
  const phiTu = ai => ai.nac >= 5 ? Math.round(luong(ai) * CF.phiTu * Math.floor((ai.nac - 1) / 4)) : 0;
  const nopThue = ai => { const t = Math.round(luong(ai) * CF.thue); if (t && ai.bac >= luong(ai) * 2) { ai.bac -= t; (S.quy || (S.quy = {}))[ai.node] = (S.quy[ai.node] || 0) + t; dem('thue', t); } };
  // một tháng ăn: trả mức đã ăn (−1 nếu không ăn)
  const an = (ai, muon) => {
    const th = !dangNo(ai) && SK.anThit && SK.anThit(ai); ai.anThit = th ? th.ten : null; if (!th) delete ai.anThit;   // di_san.js: có thịt trong chạn thì ăn trước
    if (th) { ai.nhin = 0; ai.comThuong = !th.linh && dN(ai.nac) >= 3 && !lon(ai.node); if (ai.tm) tm(ai, ai.tm > 0 ? -1 : 1); return 0; }
    if (window.NHA && NHA.anKho(ai)) { ai.nhin = 0; ai.comThuong = dN(ai.nac) >= 3 && !lon(ai.node); return 0; }   // nha_cua.js: người nhà ở nút có nhà ăn từ kho
    const lai = 1 + (ai.nhin || 0), he = Math.min(CF.anLaiMax, lai); let k = muon;
    while (k >= 0 && (ai.bac || 0) < SK.gia(ai, k) * he) k--;
    if (window.LT && k >= 0) LT.xin(ai, k);   // cầu tháng này
    if (window.LT) { let h = k; while (h >= 0 && !LT.du(ai, h)) h--; if (h < k) { dem('ha_vi_hang'); k = h; } }   // hết hàng thì ăn mức thấp hơn
    if (dangNo(ai) && (ai.bac || 0) < SK.gia(ai, 0) * 4) k = -1;   // đang no nhờ đan và túi mỏng → nhịn cho đỡ tốn
    if (k >= 0) { if (window.LT) LT.an(ai, k); const g = SK.gia(ai, k) * he; ai.bac -= g; if (window.LT) LT.thu(ai, g); dem('an_bac', g); dem('an_' + k); ai.nhin = 0; ai.comThuong = dN(ai.nac) >= 3 && !lon(ai.node);
      const q = ai.mq || 0; if (k < Math.round(q) || ai.comThuong) tm(ai, 1); else if (k > q || k >= 2) tm(ai, -1); else if (ai.tm) tm(ai, ai.tm > 0 ? -1 : 1); ai.mq = q * 0.8 + k * 0.2; return k; }
    ai.comThuong = false; return -1;
  };
  // không ăn được: đan đang hiệu lực → dùng tiếp; còn đan → uống; không thì đói
  const khongAn = ai => {
    if (dangNo(ai)) { tm(ai, 1); ai.nhin = 0; return false; }
    const d = dN(ai.nac);
    for (const g of [d, d - 1]) if (g >= 1 && SK.so(ai, g) > 0) { SK.bot(ai, g); uong(ai, g); tm(ai, 1); ai.nhin = 0; return false; }
    ai.nhin = (ai.nhin || 0) + 1; tm(ai, 1); dem('doi'); return true;
  };
  SK.so = (ai, d) => ai === S ? Math.floor((S.tui[ten(d)] || 0) + 1e-6) : (ai.tcd && ai.tcd[d]) || 0;
  SK.bot = (ai, d) => { if (ai === S) themVat(ten(d), -1); else ai.tcd[d]--; };
  const han = SK.han = ai => CF.hanDoi * dN(ai.nac);
  // ----- NPC -----
  const xinQuen = (p, o) => { const can = SK.gia(p, 0) * Math.min(CF.anLaiMax, 1 + (p.nhin || 0)); const q = o.find(x => x !== p && ((S.bond || {})[x.id + '>' + p.id] || {}).a >= 20 && (x.bac || 0) >= luong(x) * 2); if (!q) return; q.bac -= can; p.bac = (p.bac || 0) + can; dem('xin_quen'); };
  const choi = (p, o) => {
    const lg = luong(p); if ((p.bac || 0) < lg) return;
    if (lon(p.node) && rb('bac', p.id) < CF.choi * Math.max(w(p, 'phong_tung', 'co_hoi', 'tham'), (p.tm || 0) > 1 ? 0.5 : 0)) {   // đánh bạc / cược đấu trường: nhà cái lời
      const c = Math.round(Math.min(p.bac * 0.2, lg * (0.1 + 0.4 * rb('cuoc', p.id)))); if (rb('an', p.id) < CF.bacThang) { p.bac += Math.round(c * (CF.bacPay - 0.2)); tm(p, -1); dem('bac_thang'); } else { p.bac -= c; tm(p, 1); dem('bac_thua', c); } }
    else if (lon(p.node) && rb('tl', p.id) < CF.choi * w(p, 'phong_tung', 'hu_vinh') && p.bac >= lg * CF.tlGia * 2 && (!window.LT || LT.lay(p, 'ruou', 1))) { p.bac -= lg * CF.tlGia; tm(p, -2); dem('thanh_lau'); }
    else if (rb('ruou', p.id) < CF.choi * w(p, 'hao_phong', 'trong_nghia') && o.length > 1 && p.bac >= Math.round(lg * CF.ruouGia) * 3) {
      const q = o[Math.floor(rb('ban', p.id) * o.length)]; if (q && q !== p && (!window.LT || LT.lay(p, 'ruou', 1))) { p.bac -= Math.round(lg * CF.ruouGia); SK.than(p, q, 3); SK.than(q, p, 3); tm(p, -1); dem('moi_ruou'); } }
  };
  SK.than = (a, b, n) => { const B = S.bond || (S.bond = {}), k = a.id + '>' + b.id, o = B[k] || (B[k] = { a: 0, h: 0, f: 0, n: 0 }); o.a = Math.min(100, (o.a || 0) + n); };
  const thangNpc = (p, o) => {
    NHQ.dam(p);
    if (p.bac == null) p.bac = 0;
    if (window.NHA) NHA.thang(p, SK.gia(p, 0));
    if ((p.bac || 0) < SK.gia(p, 0) && !dangNo(p) && !(window.GD && GD.nuoi(p, SK.gia(p, 0) * Math.min(CF.anLaiMax, 1 + (p.nhin || 0))))) xinQuen(p, o);   // người nhà nuôi trước, rồi mới xin người quen
    const kieu = SK.kieu(p), lg = luong(p); let tran = CF.tran[kieu] + (p.bac >= lg * CF.giau ? 1 : 0) + (p.bac >= lg * CF.giau * 2 ? 1 : 0); tran = Math.min(3, tran);
    let muon = 0; for (let k = tran; k > 0; k--) if (p.bac >= SK.gia(p, k) * CF.duTru[kieu]) { muon = k; break; }
    if (an(p, muon) < 0 && khongAn(p) && p.nhin >= han(p) && rb('chet', p.id) < CF.pChet && window.KT && KT.choChet) { dem('chet_doi'); KT.choChet(p, 'doi'); return; }
    nopThue(p);
    const ph = phiTu(p); if (ph) { p.thieuPhi = p.bac < ph; if (!p.thieuPhi) { p.bac -= ph; dem('phi_tu', ph); } } else p.thieuPhi = false;
    const d = dN(p.nac); if (window.DAN && !SK.so(p, d) && p.bac >= lg * CF.tcDuTru && rb('tru', p.id) < 0.3 && DAN.muaNpc(p, 'tich_coc', d, 0)) { (p.tcd || (p.tcd = {}))[d] = 1; dem('tc_mua'); }
    choi(p, o);
  };
  // ----- người chơi -----
  const thangNg = () => {
    if (!S.hero || S.chet) return;
    const g = Math.max(0, Math.min(3, S.muc || 0)), k = an(S, g);
    if (S.anThit) log(`Ăn uống tháng này: ${S.anThit} trong chạn.`, 'm'); else if (k >= 0) { log(`Ăn uống tháng này: ${CF.ten[k]}${k < g ? ` (không đủ bạc cho ${CF.ten[g]})` : ''}${S.comThuong ? ' — chỉ có cơm thường, cần linh thực, tu chậm' : ''}.`, 'm'); }
    else if (khongAn(S)) {
      const h = han(S), m = mx('khi_huyet'); S.hp = Math.max(Math.round(m * CF.doiSan), S.hp - Math.round(m * CF.doiHp));
      log(`Bạn không có gì ăn: đói tháng thứ ${S.nhin}. Tu chậm, đánh yếu${S.nhin >= h ? ' — đã tới mức có thể chết đói!' : `; đói liền ${h} tháng là nguy hiểm tính mạng.`}`, 'b');
      if (S.nhin > h && rb('chet', 'S') < CF.pChet) { if (window.TT && TT.chet) TT.chet('Bạn chết đói.'); else { S.chet = true; log('Bạn chết đói.', 'b'); } }
    } else log('Tháng này nhịn ăn, sống nhờ tích cốc đan.', 'm');
    const t = Math.min(S.bac, Math.round(luong(S) * CF.thue)); if (S.bac >= luong(S) * 2) { S.bac -= t; (S.quy || (S.quy = {}))[S.node] = (S.quy[S.node] || 0) + t; }
    const ph = phiTu(S); S.thieuPhi = ph > 0 && S.bac < ph; if (ph && !S.thieuPhi) S.bac -= ph;
    S.lanChoi = 0;
  };
  // một lần chạy = số tháng đã bỏ qua (chỉ > 1 khi chạy thưa)
  const an1 = (p, o) => { const t = TH.idx(), f = window.TNG && TNG.CF && TNG.CF.bat ? Math.max(1, Math.min(TNG.CF.quy, t - (p.anTh == null ? t - 1 : p.anTh))) : 1; if (window.TNG && TNG.CF && TNG.CF.bat) p.anTh = t; for (let i = 0; i < f && !p.chet; i++) thangNpc(p, o); };
  SK.bu = ids => { const nut = {}; NPCS.forEach(p => { if (p && !p.vo && !p.chet && p.node !== '__chet__') (nut[p.node] || (nut[p.node] = [])).push(p); }); ids.forEach(id => { const p = NPCS[id]; if (p && !p.vo && !p.chet) an1(p, nut[p.node] || [p]); }); };
  SK.thang = () => {
    const nut = {}; const L = NPCS.filter(p => p && !p.vo && !p.chet && p.node !== '__chet__'); L.forEach(p => (nut[p.node] || (nut[p.node] = [])).push(p));
    L.forEach(p => { if (!p.chet && !(window.NKH && NKH.hoan && NKH.hoan(p))) an1(p, nut[p.node]); });   // người chạy thưa (?tang=1): chưa nhận tiền tháng này thì chưa ăn
    thangNg();
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); SK.thang(); return r; };
  TH.anThang = () => {}; if (window.SH) { SH.anNgay = () => 0; }
  // đang đói thì khí huyết không tự hồi: trước đây mức hồi cả tháng lớn hơn phần mất vì đói, nên đói mãi khí huyết vẫn đầy
  const hoi0 = TH.hoiNgay; TH.hoiNgay = function () { const h = S.hp; hoi0.apply(this, arguments); if (S.nhin && S.hp > h) S.hp = h; };
  // ----- người chơi tiêu khiển -----
  SK.choi = loai => {
    const lg = luong(S); if ((S.lanChoi || 0) >= 2) { log('Tháng này chơi đủ rồi.', 'b'); return false; }
    if (!lon(S.node)) { log('Thôn nhỏ không có sòng bạc hay thanh lâu.', 'b'); return false; }
    const c = Math.round(loai === 'bac' ? lg * 0.3 : lg * CF.tlGia); if (S.bac < c) { log('Không đủ bạc.', 'b'); return false; }
    S.lanChoi = (S.lanChoi || 0) + 1; S.bac -= c;
    if (loai === 'bac') { if (rK('sk_bac') < CF.bacThang) { S.bac += c + Math.round(c * (CF.bacPay - 0.2)); tm(S, -1); log(`Thắng cược: +${Math.round(c * (CF.bacPay - 0.2))} bạc.`, 'g'); } else { tm(S, 1); log(`Thua cược: −${c} bạc.`, 'b'); } }
    else { tm(S, -2); log(`Một đêm nghe đàn uống rượu ở thanh lâu (−${c} bạc), lòng nhẹ hẳn.`, 'g'); }
    return true;
  };
  SK.ruou = p => { const c = Math.round(luong(S) * CF.ruouGia); if (S.bac < c) return 'Không đủ bạc mời rượu.'; if (p.ruouT === TH.idx()) return '"Tháng này uống đủ rồi."'; p.ruouT = TH.idx(); S.bac -= c; p.hc = Math.min(100, (p.hc || 0) + 4); tm(S, -1); tm(p, -1); return `"Cạn!" (−${c} bạc, thân hơn)`; };
  if (DP.htmlDaoTu) { const h = DP.htmlDaoTu; DP.htmlDaoTu = function () {
    const d = dN(S.nac), t = S.tm || 0;
    let r = (window.LT ? LT.html() : '') + `<h3>Ăn ở</h3><p>Tâm trạng: ${t >= 3 ? 'u uất' : t >= 1 ? 'bực bội' : t <= -1 ? 'phấn chấn' : 'bình thường'}${S.nhin ? ` · <b>đang đói ${S.nhin} tháng (nguy hiểm từ ${han(S)})</b>` : ''}${dangNo(S) ? ` · tích cốc còn ${S.coc.den - TH.idx()} tháng` : ''}${S.comThuong ? ' · thiếu linh thực' : ''}${S.thieuPhi ? ' · thiếu phí tu luyện' : ''}</p>`;
    r += '<p>' + CF.ten.map((n, k) => `<button data-muc="${k}"${(S.muc || 0) === k ? ' disabled' : ''}>${n} ${SK.gia(S, k)}/tháng</button>`).join(' ') + `</p><p class="m">Tích cốc đan dải ${d} trong túi: ${SK.so(S, d)} (mua ở dược điếm; tự uống khi không có gì ăn).</p>`;
    if (lon(S.node)) r += `<p><button data-sk="bac">Đánh bạc ${Math.round(luong(S) * 0.3)}</button> <button data-sk="tl">Thanh lâu ${Math.round(luong(S) * CF.tlGia)}</button></p>`;
    return h.apply(this, arguments) + r; }; }
  if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); const ve = () => { if (window.UI && UI.ngan) UI.ngan.ve(); };
    nt.querySelectorAll('[data-muc]').forEach(b => b.onclick = () => { S.muc = +b.dataset.muc; ve(); });
    nt.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { SK.choi(b.dataset.sk); ve(); render(); }); }; }
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const p = S.npc != null && NPCS[S.npc]; if (!p || p.vo || p.chet) return;
    document.querySelectorAll('.chon').forEach(c => { if (!c.querySelector('[data-na="chao"]') || c.querySelector('[data-na="ruou"]')) return;
      const e = document.createElement('button'); e.className = c.querySelector('[data-na="chao"]').className; e.dataset.na = 'ruou'; e.innerHTML = `▸ Mời rượu<small>${Math.round(luong(S) * CF.ruouGia)} bạc</small>`;
      e.onclick = () => { const s = SK.ruou(p); log(`${p.ten}: ${s}`, 'm'); render(); }; c.appendChild(e); });
  }).observe(document.body, { childList: true, subtree: true });
})();
