/* TAI — thiên tai: lũ, hạn, dịch (mẫu BD-01; the_gioi/70 §3, §4.5; 154 E3; bước 3.4b). Nạp sau thu_hoan.js. Tắt: ?tai=0. Chỉ chạy ở bản thử Đại Dực vì cần chính sách nơi (chinh_sach.js). Mọi số TẠM (CF).
   - Nguồn là thiên nhiên nên không tích đồng hồ: mỗi tháng mỗi nước gieo theo mùa và địa hình (hạn tháng 4–6, lũ tháng 6–8 ở nơi có nước, dịch hay đến sau lũ), vẫn chịu trần chung của khung su_kien_tg.js.
   - Một vùng: một nơi làm tâm và vài nơi kề cùng địa hình. Pha: dấu hiệu → cao điểm → lắng.
   - Hậu quả: mùa màng kém (luong_thuc.js, nên giá ăn tăng), thu và đời sống giảm, xáo trộn, lũ làm hỏng nhà, dịch làm người ốm (p.tt), dân thấy khổ hơn nên dễ bỏ đi (BD-04).
   - Cứu trợ g (0–1) bớt tối đa CF.do phần hậu quả: chủ nơi tự cân nhắc 'tl_cuu_te', NPC có của tự cân nhắc 'tai_cuu_nguoi', người chơi phát gạo, góp sức, chữa bệnh.
   Thổ phỉ nổi lên vì đói: chờ cơ chế thế lực mới (W5). */
(function () {
  'use strict';
  if (!window.SKT || !SKT.NGOAI || !SKT.D.mau['BD-01'] || !window.CSN || !window.LT || /[?&]tai=0(&|$)/.test(location.search)) return;
  const TAI = window.TAI = { dem: {} };
  const CF = TAI.CF = {
    loai: {   // thang: tháng có thể tới; p: khả năng mỗi nước mỗi tháng đó; dia: địa hình của tâm; mua, thu: phần còn lại; pt: đời sống mất; xao: xáo trộn mỗi tháng
      lu: { thang: [6, 7, 8], p: 0.1, dia: ['song', 'ho', 'dam', 'bien'], mua: 0.4, thu: 0.6, pt: 25, xao: 3 },
      han: { thang: [4, 5, 6], p: 0.08, dia: ['dong_bang', 'thao_nguyen', 'hoang_mac'], mua: 0.3, thu: 0.6, pt: 20, xao: 2 },
      dich: { thang: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], p: 0.012, dia: ['do_thi', 'lang', 'dong_bang', 'dam'], mua: 0.7, thu: 0.7, pt: 15, xao: 2 } },
    sauLu: 8, vung: 3, do: 0.6, lang: 0.4,                          // dịch dễ tới gấp ngần này sau lũ; số nơi kề tối đa; cứu trợ bớt được; phần hậu quả còn lại khi đã lắng
    pha: 0.3, benh: 0.3,                                            // lũ làm hỏng một nơi; mỗi người ở vùng dịch mắc bệnh mỗi tháng
    phi: 0.8, gChu: 0.5, nguoi: 6, gop: 0.3, gNg: 0.08, du: 4,      // chủ nơi: tiền mỗi tháng (× thu của nơi), mức cứu được; NPC: số người xét, tiền góp (× L), mức mỗi người, phải có ngần này × L
    gGao: 0.3, gCong: 0.2, gChua: 0.2, tamCong: 45, hc: 3, chua: 3, lay: 0.15, hp: 0.2 };
  const NG = SKT.NGOAI, MA = 'BD-01', idx = () => TH.idx(), t = (k, b) => LOI.t('tai.' + k, b), L = p => CN.L(p), kep = CN.kep, dem = (k, n) => { TAI.dem[k] = (TAI.dem[k] || 0) + (n || 1); };
  const rb = (...a) => RNG.bam(['tai', window.NPC_SEED || 1, idx()].concat(a).join('|')), tenNut = n => (NODE[n] || {}).ten || n, ten = k => (typeof FACT === 'function' && FACT(k)) || k;
  const song = p => p && !p.vo && !p.chet && !p.dead && !((p.giam || 0) > S.ngay), thangNam = () => idx() % 12 + 1;

  // ---------- đọc ----------
  TAI.o = n => { const e = SKT.o(n, MA); return e && e.pha !== 'chuan_bi' ? e : null; };
  const nang = (e, n) => (e.pha === 'lang' ? CF.lang : 1) * (1 - CF.do * ((e.g || {})[n] || 0)), con = (n, k) => { const e = TAI.o(n); return e ? 1 - (1 - CF.loai[e.loai][k]) * nang(e, n) : 1; };
  TAI.heMua = n => con(n, 'mua');                                                      // luong_thuc.js
  TAI.heThu = n => con(n, 'thu');                                                      // so_tl.js
  TAI.kho = n => { const e = TAI.o(n); return e ? nang(e, n) : 0; };                   // su_kien_tg.js: dân thấy khổ
  const pt0 = CSN.pt; CSN.pt = n => { const e = TAI.o(n); return pt0(n) - (e ? CF.loai[e.loai].pt * nang(e, n) : 0); };
  const la = l => (x, c) => { const e = TAI.o(c.nut); return !!e && (!l || e.loai === l); };
  CO.nguon('thien_tai', la()); CO.nguon('lu', la('lu')); CO.nguon('han', la('han')); CO.nguon('dich', la('dich'));

  // ---------- gieo ----------
  const hop = (n, l) => { const o = CO.dia(n); return CF.loai[l].dia.some(d => o[d]); };
  const vuaLu = n => SKT.ds().some(e => e.mau === MA && e.loai === 'lu' && e.pha !== 'chuan_bi' && e.vung.includes(n));   // khung giữ sự kiện đã xong 12 tháng
  const gieo = () => {
    const theo = {}; for (const n in S.tgx.nut) if (NODE[n] && DS.d0(n) && NODE[n].quoc_gia) (theo[NODE[n].quoc_gia] || (theo[NODE[n].quoc_gia] = [])).push(n);
    for (const q of Object.keys(theo).sort()) for (const l of ['lu', 'han', 'dich']) {
      const C = CF.loai[l]; if (!C.thang.includes(thangNam()) || !SKT.conCho(MA, 'tai:' + q)) continue;
      let ds = theo[q].filter(n => hop(n, l)), p = C.p; if (l === 'dich') { const s = theo[q].filter(vuaLu); if (s.length) { ds = s; p *= CF.sauLu; } }
      if (!ds.length || rb('no', q, l) >= p) continue; ds.sort(); const n = ds[Math.floor(rb('tam', q, l) * ds.length)];
      const ke = Object.keys(ADJ[n] || {}).filter(m => m !== n && theo[q].includes(m) && hop(m, l)).sort((a, b) => ADJ[n][a] - ADJ[n][b] || (a < b ? -1 : 1)).slice(0, CF.vung);
      TAI.gieo(l, n, [n].concat(ke), q);
    }
  };
  TAI.gieo = (loai, n, vung, q) => { const e = SKT.gieo(MA, 'tai:' + (q || NODE[n].quoc_gia), n, 1, { loai, vung, g: {}, ng: {} }); dem(loai); SKT.bao(e, 'mam_' + loai, { noi: tenNut(n) }, 'b', t); return e; };

  // ---------- cứu trợ ----------
  CN.dangKyHD('tl_cuu_te', { loi: ['tl_an_dan', 'tl_thu'], hai: ['tl_ton'], nhieu: c => c.M * 0.1 });
  CN.dangKyHD('tai_cuu_nguoi', { nhu: 'su_kien', loi: ['thuong_nguoi', 'viec_nghia'], hai: ['giu_tien'], nhieu: c => L(c.a) * 0.05 });
  TAI.can = (e, n) => {
    const k = CSN.co(n) && CSN.chu(n), s = k && S.tgx.tl[k]; if (!s) return null;
    const M = CSN.thuNoi(n), a = CSN.nguoi(n), phi = Math.round(M * CF.phi), khoa = n + '|' + idx(), thieu = s.m ? (s.am ? 1 : kep(1 - s.bac / (3 * s.m), 0, 1)) : 0, x = DS.xem(n) || { pt: 50 }, lau = idx() - e.tp;
    const khong = CN.xet(a, 'tl_khong', { M, khoa, cho: M * 0.2 }).diem, cuu = s.bac >= phi ? CN.xet(a, 'tl_cuu_te', { M, khoa, an: M * (0.4 + 0.2 * lau + kep((60 - x.pt) / 60, 0, 1)), thu: M * (1 - CF.loai[e.loai].thu) * CF.do, ton: phi * (1 + 2 * thieu) }).diem : null;
    return { k, phi, khong, cuu, chon: cuu != null && cuu > khong };
  };
  const cuuTro = (e, n) => {
    let g = (e.ng || {})[n] || 0; const r = TAI.can(e, n);
    if (r && r.chon) { S.tgx.tl[r.k].bac -= r.phi; g += CF.gChu; dem('chu_cuu'); if (!(e.da || (e.da = {}))[n]) { e.da[n] = 1; if (n === S.node) SKT.bao(e, 'chu_cuu', { the_luc: ten(r.k), noi: tenNut(n) }, 'g', t); } } else if (r) dem('chu_mac');
    const ds = NPCS.filter(p => song(p) && p.node === n && (p.bac || 0) >= L(p) * CF.du).sort((a, b) => b.bac - a.bac || a.id - b.id).slice(0, CF.nguoi), ngheo = NPCS.filter(p => song(p) && p.node === n && (p.bac || 0) < L(p)).sort((a, b) => (a.bac || 0) - (b.bac || 0) || a.id - b.id).slice(0, 3);
    for (const p of ds) { const so = Math.round(L(p) * CF.gop); if (!(CN.xet(p, 'tai_cuu_nguoi', { khoa: e.id + n + idx(), nhuCau: ngheo.length || 1, nghia: L(p) * 0.15, so }).diem > 0)) continue;
      p.bac -= so; e.tham[p.id] = 'cuu_tro'; g += CF.gNg; dem('npc_cuu'); ngheo.forEach((q, i) => { q.bac = (q.bac || 0) + Math.floor(so / ngheo.length) + (i ? 0 : so % ngheo.length); if (window.TP && SK.than) SK.than(q, p, 1); }); }
    e.g[n] = +Math.min(1, g).toFixed(2); e.ng[n] = 0;
  };

  // ---------- vòng đời ----------
  NG[MA] = {
    dongHo: gieo, gieo: () => null,
    buoc: (e, i, het) => {
      const b = { noi: tenNut(e.node) };
      if (e.pha === 'chuan_bi') { if (!het) return; SKT.sangPha(e, 'dien_ra'); for (const n of e.vung) { const c = S.tgx.cs && S.tgx.cs[n]; if (c) c.lon = 1; if (e.loai === 'lu' && window.ND && ND.pha && rb('pha', n) < CF.pha) { const ds = ((DATA.dia_diem[n] || {}).dia_diem || []).filter(d => ND.coSo && ND.coSo(d.id)); if (ds.length && ND.pha(n, ds[Math.floor(rb('pha2', n) * ds.length)].id)) dem('hong_noi'); } }
        if (window.SU) SU.ghi('thien_tai', null, null, e.node, { loai: e.loai }); SKT.tin(e, 'tin_' + e.loai, b, t); }
      if (e.pha === 'lang') { if (het) { SKT.tin(e, 'lui_' + e.loai, b, t); SKT.xong(e, 'xong'); } else for (const n of e.vung) cuuTro(e, n); return; }
      for (const n of e.vung) { cuuTro(e, n); const v = nang(e, n); THI.xao(n, CF.loai[e.loai].xao * v); if (e.loai === 'dich') for (const p of NPCS) if (song(p) && p.node === n && p.tt !== 'benh' && rb('benh', p.id) < CF.benh * v) { p.tt = 'benh'; dem('om'); } }
      if (het && i > e.tp) { SKT.sangPha(e, 'lang'); SKT.bao(e, 'lang_' + e.loai, b, 'm', t); }
    },
  };

  // ---------- người chơi ----------
  const VIEC = HDC.VIEC, giup = (e, v, ma, k) => { const n = S.node, c = CSN.co(n) ? CSN.chu(n) : SHU.hc(n) || SHU.chi(n); e.ng[n] = +((e.ng[n] || 0) + v).toFixed(2); e.tham.nc = 'cuu_tro'; THI.ghi(k); if (c) (S.qh[c] || (S.qh[c] = { hc: 0, th: 0 })).hc += CF.hc; if (window.DV && DV.viec) DV.viec(ma, t('viec_' + e.loai, { noi: tenNut(n) })); dem('nc_' + k); };
  VIEC.cuu_te = () => { HDC.mo(() => {
    const e = TAI.o(S.node), n = S.node; if (!e) return { tit: t('tit'), mo: '', rong: t('rong'), ds: [] }; const g = SKT.tienGao(), da = k => (THI.da(k) ? LOI.t('thi.khoa.thang') : '');
    return { tit: t('tit_' + e.loai), mo: t('mo_' + e.loai, { noi: tenNut(n) }), ds: [
      { ten: t('gao'), phu: t('gao_phu', { bac: g }), nut: t('gao_nut'), off: da('tai_gao') || (S.bac < g ? LOI.t('thi.khoa.bac', { bac: g }) : ''), dong: true, run: () => { S.bac -= g; giup(e, CF.gGao, 'phat_chan', 'tai_gao'); log(t('gao_xong', { bac: g }), 'g'); } },
      { ten: t('cong_' + e.loai), phu: t('cong_phu', { tam: TH.tam(CF.tamCong) }), nut: t('cong_nut'), off: da('tai_cong') || ((S.tam || 0) < TH.tam(CF.tamCong) ? LOI.t('lao.het_luc') : ''), dong: true, run: () => { S.tam -= TH.tam(CF.tamCong); giup(e, CF.gCong, 'cuu_te', 'tai_cong'); log(t('cong_xong_' + e.loai, { noi: tenNut(n) }), 'g'); } }] };
  }); return 'sau'; };
  VIEC.phuc_vu_dich = () => {
    const e = TAI.o(S.node); if (!e || e.loai !== 'dich') return; giup(e, CF.gChua, 'chua_benh', 'phuc_vu_dich');
    const ds = NPCS.filter(p => song(p) && p.node === S.node && p.tt === 'benh').sort((a, b) => a.id - b.id).slice(0, CF.chua); ds.forEach(p => { p.tt = 'khoe'; TP.tang(p, 3, 'giup'); });
    log(ds.length ? t('chua_xong', { ds: ds.map(p => p.ten).join(', ') }) : t('chua_dan'), 'g');
    if (rK('tai_lay', S.node) < CF.lay) { const v = Math.min(S.hp - 1, Math.round(mx('khi_huyet') * CF.hp)); if (v > 0) { S.hp -= v; log(t('lay', { hp: v }), 'b'); } }
  };
  THI.themKhoa('phuc_vu_dich', () => (THI.da('phuc_vu_dich') ? LOI.t('thi.khoa.thang') : S.hp < mx('khi_huyet') * 0.3 ? t('yeu') : ''));
})();
