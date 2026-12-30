/* DAUO — đầu ổ và thú vương (the_gioi/157 §3.2, Y2; bước 3.3). Nạp sau kiem_bac.js, su_kien_tg.js. Chỉ có khi có ổ (dd/o_thu.js, ?dd=1). Tắt: ?dauo=0. Mọi số: tạm (CF).
   - Mỗi ổ một đầu ổ, đánh thật; ổ bậc 3 trở lên là thú vương có tên, mạnh hơn ổ một bậc. Hạ được: rớt nội đan, đàn không lan ra trong 12 tháng, 12–24 tháng sau một con khác lên thay (tất định theo hạt, S.dauO).
   - NPC ở trong một bước đường tự cân nhắc qua CN 'san_dau_o' (được gì, nguy gì, thích đi săn không), rủ người như đội săn (to_doi.js). Mỗi ổ mỗi tháng nhiều nhất một đội.
   - Người chơi: nút ở mục Thịt & đi săn, hoặc sự kiện «Săn chủ ổ» sẵn có (EVY-VY-*-chu_o): đánh đúng con đầu ổ đó; con cũ vừa bị hạ thì sự kiện chưa ra lại. */
(function () {
  'use strict';
  if (!window.OT || !window.DSAN || !window.CN || !window.KB || !window.DOISAN || typeof window.battle !== 'function' || /[?&]dauo=0(&|$)/.test(location.search)) return;
  const DAUO = window.DAUO = { dem: {} };
  const CF = DAUO.CF = { nghi: 12, lai: [12, 24],     // đàn mất đầu không lan; bao lâu có con thay (tháng)
    suc: 1.15, chet: 0.08,                             // sức so với con cùng nấc; khả năng chết khi thua
    gap: 0.3, gapNg: 0.6, chenh: 4, xet: 10,           // tìm thấy ổ (NPC, người chơi); NPC kém quá ngần này nấc thì khỏi nghĩ (kết quả rõ); số người xét mỗi ổ (hiệu năng)
    nongTin: 0.15, thit: 2 };
  const t = (k, b) => LOI.t('dauo.' + k, b), idx = () => TH.idx(), dem = k => { DAUO.dem[k] = (DAUO.dem[k] || 0) + 1; }, ngam = () => !!(window.TG && TG.ngam);
  const rb = (...a) => RNG.bam(['dauo', window.NPC_SEED || 1, idx()].concat(a).join('|')), so = () => S.dauO || (S.dauO = {}), KH = o => o.nut + '|' + o.loai, song = p => p && !p.vo && !p.chet;
  const K_ = () => window.KHT, noi = o => (K_() ? KHT.noi(o) : o.nut), co = o => (K_() ? KHT.co(o) : DAUO.song(o)), laVuong = o => (K_() ? KHT.vuong(o) : o.bac >= 3);   // 4.4e: thủ lĩnh sinh từ đàn, đi về nơi có dân (khi_the.js)
  DAUO.o = n => OT.oTai(n);
  const tenNut = n => (NODE[n] || {}).ten || n;
  DAUO.song = o => { const x = so()[KH(o)]; return !x || idx() >= x[1]; };
  DAUO.chan = (nut, loai) => { const x = so()[nut + '|' + loai]; return !!x && idx() < x[0] + CF.nghi; };             // di_san.js: đàn không lan
  const suc = o => DSAN.quai(OT.nacDau(o)) * CF.suc;
  // đầu ổ o bị ai (NPC hoặc S) hạ
  DAUO.ha = (o, ai, doi) => {
    const T = idx(), [a, b] = CF.lai; so()[KH(o)] = [T, T + a + Math.floor(rb('lai', KH(o)) * (b - a + 1))]; const vuong = laVuong(o), cho = noi(o), nac = OT.nacDau(o), ten = OT.ten(o); DSAN.haYt(DSAN.dan()[cho + '|' + o.loai] ? cho : o.nut, o.loai, 1); if (window.THO) THO.sauHa(doi || [ai], cho, o.loai);
    const n = TN.nl[o.dan], ta = ai === S, ds = doi || [ai], phan = (DSAN.CF.thitYt[Math.max(1, o.bac)] || 2) * CF.thit; dem(vuong ? 'ha_vuong' : 'ha'); dem('ha_b' + o.bac);
    if (ta) { themVat(n.t, 1); DSAN.them(S, o.loai, phan); log(t('ha_ta', { ten, mon: n.t, so: phan }), 'g'); if (window.DV) DV.viec('thang_tran', t('viec', { ten, noi: tenNut(cho) }), vuong ? 6 : 2); }
    else { DSAN.xeThit(ds, o.loai, phan); DOISAN.chia(ai, ds, o.dan, 1, ai.node); if (window.BCP) ds.forEach(p => BCP.haThu(p, o.loai, nac)); }
    if (window.VQ) VQ.tuThu(vuong ? 'thu_vuong' : 'thu_linh', ds, cho, o.loai, nac);   // món quý (188 §5)
    if (window.SU) SU.ghi('ha_dau_o', ta ? { id: 'nc', node: cho } : ai, null, cho, { con: ten, bac: o.bac });
    if (K_()) KHT.ha(o);
    if (vuong && window.TL) TL.tao({ id: 'dauo_' + KH(o) + '_' + T, t: t('tin_ha', { ai: ta ? S.ten || S.vai || t('la') : `${ai.ten} (${ai.cv})`, ten, noi: tenNut(cho) }), node: cho, nong: CF.nongTin, loai: 'thu_vuong', biet: ds.filter(p => p !== S).map(p => p.id), ncBiet: ta });
  };
  // ----- NPC -----
  CN.dangKyHD('san_dau_o', { nhu: 'kiem_bac', loi: ['lay_duoc', 'muon_thu'], hai: ['viec_nguy', 'do_duong'], nhieu: c => CN.L(c.a) * KB.CF.nhieu });
  const pThang = (doi, o) => { if (window.ATG) return ATG.pThu(doi, suc(o)); const s = doi.reduce((a, q) => a + XH.sm(q), 0), b = suc(o); return Math.max(0.05, Math.min(0.95, s * s / (s * s + b * b))); };
  const ranh = p => song(p) && !(p.bt > 0) && !((p.giam || 0) > S.ngay) && p.sanT !== idx() && p.chu == null && !(window.NKH && NKH.hoan && NKH.hoan(p));
  DAUO.can = (p, o) => {
    const L = CN.L(p), doi = [p].concat(DOISAN.ru(p, o.dan, idx())), P = pThang(doi, o), k = p.node === noi(o) ? 0 : 1;
    const r = CN.xet(p, 'san_dau_o', { vui: KB.CF.vui * L, vuiTag: ['dung_cam', 'hieu_thang', 'mo_cuong'], g: GV.gia(o.dan, p.node) * CF.gap * P / doi.length, nguy: (K_() ? KHT.CF.so : 1) * L * CF.gap * (1 - P) * (KB.CF.nguyThuong * (1 - CF.chet) + KB.CF.nguyMang * CF.chet), do: L * KB.CF.duong * k * (K_() ? Math.max(1, NHO.hop(p.node, noi(o))) : 1), khoa: idx() + '|' + KH(o) });
    return { p, doi, P, diem: r.diem };
  };
  DAUO.thang = () => {
    const gan = {}; NPCS.forEach(p => { if (ranh(p)) (gan[p.node] || (gan[p.node] = [])).push(p); });
    for (const o of OT.O) {
      const n = noi(o); if (K_()) { if (!KHT.choSan(o)) continue; } else { const x = so()[KH(o)]; if (x) { if (idx() < x[1]) continue; delete S.dauO[KH(o)]; dem('thay'); if (o.bac >= 3 && window.TL) TL.tao({ id: 'dauo_' + KH(o) + '_' + idx() + 'm', t: t('tin_moi', { ten: OT.ten(o), noi: tenNut(o.nut) }), node: o.nut, nong: CF.nongTin / 2, loai: 'thu_vuong' }); } }
      const biet = K_() ? KHT.biet(o) : null, tam = K_() ? KHT.CF.tam : 1;
      const ung = Object.keys(gan).filter(m => m === n || NHO.hop(m, n) <= tam).flatMap(m => gan[m]).filter(p => p.sanT !== idx() && (!biet || biet(p)) && p.nac >= OT.nacDau(o) - CF.chenh && (p.node === n || !window.CC || !CC.npcDi || CC.npcDi(p, n))).sort((a, b) => XH.sm(b) - XH.sm(a) || a.id - b.id).slice(0, CF.xet);
      let tot = null; for (const p of ung) { const c = DAUO.can(p, o); if (c.diem > 0 && (!K_() || KHT.duNguoi(o, c)) && (!tot || c.diem > tot.diem)) tot = c; } if (!tot) continue;
      tot.doi.forEach(q => { q.sanT = idx(); if (!q.thatNghiep) q.banHai = idx() + 1; }); dem('di'); if (window.TGO) TGO.ghi(tot.doi, 'yt', n, o.loai);
      if (rb('gap', KH(o)) >= CF.gap) { dem('khong_gap'); continue; }
      const ten = OT.ten(o); if (DSAN.danh(tot.doi, suc(o), CF.chet, 'dauo' + KH(o))) { DAUO.ha(o, tot.p, tot.doi); if (!ngam() && NHO.hop(S.node, n) <= 1) log(t('nghe_ha', { ai: tot.p.ten, ten }), 'm'); } else { dem('thua'); if (K_()) KHT.hut(o); }
    }
  };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); try { DAUO.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  // ----- người chơi -----
  const lvNg = o => { const doi = DOISAN.doiNc ? DOISAN.doiNc() : [], s = doi.reduce((a, q) => a + XH.sm(q), 0); return Math.max(1, OT.nacDau(o) - Math.min(DOISAN.CF.yeuMax, Math.round(s / suc(o) * DOISAN.CF.yeuHs))); };
  const b0 = window.battle, danhNg = o => { const r = b0.call(window, 'kho', OT.ten(o), lvNg(o), { loai: 'yeu_thu', san: 1 }); if (r && r.win) DAUO.ha(o, S); return r; };
  DAUO.sanNg = i => { const o = DAUO.o(S.node)[i]; return !!o && co(o) && noi(o) === S.node && DAUO.sanO(o); };
  DAUO.sanO = o => {
    if (!o || !co(o)) return false; const ton = TH.tam(DSAN.CF.tam[2] * (window.NHA && NHA.heTam ? NHA.heTam() : 1));
    if (!ddHP()) return log(t('yeu'), 'b'), false; if ((S.tam || 0) < ton) return log(t('het_suc'), 'b'), false; S.tam -= ton;
    if (rK('dauo', 'gap', KH(o)) >= CF.gapNg) return log(t('khong_gap', { ten: OT.ten(o) }), 'm'), true;
    danhNg(o); S.hp = Math.round(S.hp); return true;
  };
  // sự kiện «Săn chủ ổ»: đánh đúng con đầu ổ của vùng đó
  const oEv = id => { const m = /^EVY-(.+)-chu_o$/.exec(id || ''); return m ? OT.oTai(m[1])[0] : null; };
  window.battle = battle = function (kho, ten, lv, op) { const o = S.dang && op && op.loai === 'yeu_thu' && !op.san && lv == null ? oEv(S.dang.id) : null; return o && o.nut === S.node && DAUO.song(o) ? danhNg(o) : b0.apply(this, arguments); };
  const e0 = window.eligible; window.eligible = eligible = function (ev) { const o = oEv(ev && ev.id); return o && !DAUO.song(o) ? false : e0.apply(this, arguments); };
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { const ds = DAUO.o(S.node); return h0.apply(this, arguments) + ds.map((o, i) => `<p>${co(o) && noi(o) === S.node ? `<button data-dauo="${i}">${t('nut', { ten: OT.ten(o), nac: OT.nacDau(o), tam: DSAN.CF.tam[2] })}</button>` : `<span class="m">${K_() ? KHT.trong(o) : t('vua_ha', { loai: o.loai })}</span>`}</p>`).join(''); };
    if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); nt.querySelectorAll('[data-dauo]').forEach(b => b.onclick = () => { DAUO.sanNg(+b.dataset.dauo); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; }
  }
})();
