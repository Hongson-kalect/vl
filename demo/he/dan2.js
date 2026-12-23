/* DAN2 — the_gioi/134 đợt 2: Ngộ Đạo, Tĩnh Tâm, Bạo Khí, Mê Hồn (ném / hạ lén), Dịch Dung, Truy Tung. Nạp sau dan.js và các he/* quan hệ. Số tạm (CF2). */
(function () {
  'use strict';
  const D = window.DAN; if (!D || !D.CF.bat) return;
  const CF = D.CF2 = {
    baoThuong: 0.5,                                  // Bạo Khí: phần nội lực còn lại sau phản phệ
    dtCan: 70, dtNpc: 55,                            // Tĩnh Tâm: người chơi / NPC chỉ dùng khi đạo tâm dưới mức này
    meXs: 0.55, meNac: 0.1, meTinh: 0.25, meLay: 0.4, meBiet: 0.3, meOan: 25, meTrom: 0.2,
    nhanRa: 0.15, nhanRaTinh: 0.45, nhanRaOan: 1.3, ddNghi: 0.3,
    ttThang: 3, ttBiet: 0.35, ttOan: 6
  };
  Object.assign(D.LOAI, {
    ngo_dao:   { ten: 'Ngộ Đạo Đan',    cs: ['SPR'], he: 0.5, gia: 2, min: 2 },   // thuần thục × (1 + he) trong tháng
    truy_tung: { ten: 'Truy Tung Hương', cs: ['PER'], he: 1,   gia: 2, min: 2 },
    tinh_tam:  { ten: 'Tĩnh Tâm Đan',   cs: ['SPR'], he: 15,  gia: 2, min: 3 },   // he = đạo tâm hồi
    bao_khi:   { ten: 'Bạo Khí Đan',    cs: ['STR'], he: 0.5, gia: 3, min: 3 },   // công trận kế
    dich_dung: { ten: 'Dịch Dung Đan',  cs: ['PER'], he: 1,   gia: 3, min: 3 }
  });
  D.AK.me_hon = { ten: 'Mê Hồn Đan', min: 2, hs: 0.3, gia: 2.5, tt: [{ trang_thai: 'mu_toi', xac_suat: 0.8, tang: 2 }, { trang_thai: 'choang', xac_suat: 0.4, tang: 1 }] };
  D.dangKyAk();
  const idx = () => TH.idx(), rb = (...k) => RNG.bam(['dan2'].concat(k).join('|'));
  const dem = k => { D.dem[k] = (D.dem[k] || 0) + 1; };
  const tg = (p, ...t) => { const w = p.tag_w || {}; return t.some(x => w[x] || (p.tinh || []).includes(x)); };
  const con = o => !!(o && o.den === idx());

  // ---- tác dụng khi uống (ai === S là người chơi; t = tháng có tác dụng) ----
  D.tacDung.ngo_dao = (ai, v, t) => { ai.ngo_dan = { den: t, he: v }; };
  D.tacDung.tinh_tam = (ai, v) => { if (window.MD) MD.them(ai, Math.round(v)); };
  D.tacDung.bao_khi = (ai, v, t) => { ai.baoKhi = { den: t, he: v }; if (ai !== S) { const o = ai.buffT && ai.buffT.den === t ? ai.buffT : (ai.buffT = { den: t, he: 0 }); o.he += v * 0.5; } };
  D.tacDung.dich_dung = (ai, v, t) => { ai.dichDung = { den: t }; };
  D.tacDung.truy_tung = ai => { if (ai !== S || S.ttMuc == null) return; const p = NPCS[S.ttMuc]; (S.truy || (S.truy = {}))[p.id] = idx() + CF.ttThang;
    log(`Bạn rắc Truy Tung Hương lên ${p.ten}: ${CF.ttThang} tháng tới biết họ đang ở đâu (xem ở bảng đan).`, 'g');
    if (tg(p, 'tinh_mat', 'da_nghi') && rb('tt', p.id, idx()) < CF.ttBiet) { log(`${p.ten} phát hiện mùi hương lạ và biết là bạn.`, 'b'); if (window.TQ) TQ.oan(p, CF.ttOan, 'bị bạn lén theo dấu'); } };
  D.chanDung.tinh_tam = () => window.MD && MD.dt() >= CF.dtCan ? 'đạo tâm đang vững' : '';
  D.chanDung.bao_khi = () => con(S.baoKhi) ? 'đang có sẵn bạo khí' : '';
  D.chanDung.truy_tung = () => S.ttMuc == null ? 'cần chọn người (nút ở khung nói chuyện)' : '';

  // ---- Ngộ Đạo: thuần thục + lĩnh hội nhanh hơn trong tháng ----
  const hsNgo = () => con(S.ngo_dan) ? 1 + S.ngo_dan.he : 1;
  if (window.KN && KN.tu) { const t0 = KN.tu; KN.tu = function (id, gio) { if (typeof gio === 'number') arguments[1] = gio * hsNgo(); return t0.apply(this, arguments); }; }
  if (window.HT && HT.tocHoc) { const h0 = HT.tocHoc; HT.tocHoc = function () { return h0.apply(this, arguments) * hsNgo(); }; }

  // ---- Bạo Khí: dùng cho MỘT trận, sau đó phản phệ (chien.js gọi) ----
  D.hsBao = () => con(S.baoKhi) ? S.baoKhi.he : 0;
  D.sauTran = () => { if (!con(S.baoKhi)) return; S.baoKhi = null; S.nc = Math.round((S.nc || 0) * CF.baoThuong); if (window.TT) TT.nang('bạo khí phản phệ'); log('Bạo khí tan: kinh mạch phản phệ, bạn bị thương và hao nội lực.', 'b'); };

  // ---- Dịch Dung: trong tháng, việc làm không gắn vào tên mình ----
  const che = () => con(S.dichDung);
  const nhanRa = p => rb('nr', p.id, idx()) < (tg(p, 'tinh_mat', 'am_hiem') && (window.TCG ? TCG.doQuen(p) : 0) > 0 ? CF.nhanRaTinh : CF.nhanRa);
  if (window.CY && CY.rel) { const r0 = CY.rel; CY.rel = function (p) { return che() && p && !p.vo && !nhanRa(p) ? 0 : r0.apply(this, arguments); }; }
  const boTQ = () => { if (!TQ.oan) return; const o0 = TQ.oan; TQ.oan = function (p, v, viec) { if (!che() || !p || p.vo) return o0.apply(this, arguments);
    if (!nhanRa(p)) { dem('dd_che'); return; } log(`${p.ten} nhận ra bạn dưới lớp dịch dung: càng thêm nghi ngờ.`, 'b'); return o0.call(this, p, v * CF.nhanRaOan, viec); }; };
  if (window.TQ) boTQ(); else (window.CHO_TQ = window.CHO_TQ || []).push(boTQ);   // tang_qh.js nạp sau file này; trước đây phần dịch dung che oán không bao giờ gắn (2026-12-22)
  if (window.TL && TL.tao) { const t0 = TL.tao; TL.tao = function (o) { const ten = S.ten || S.vai; if (che() && ten && o && typeof o.t === 'string' && o.t.startsWith(ten)) o = Object.assign({}, o, { t: 'Một người lạ' + o.t.slice(ten.length) }); return t0.call(this, o); }; }

  // ---- Mê Hồn: người chơi hạ lén lấy bạc ----
  const meTui = () => Object.keys(S.tui || {}).filter(k => /^Mê Hồn Đan \(dải \d\)$/.test(k) && S.tui[k] > 0).sort().pop();
  D.haMe = p => {
    const ten = meTui(); if (!ten || !p || p.vo || p.chet || p.node !== S.node) return false;
    themVat(ten, -1); const d = +ten.match(/\d/)[0], yeu = Math.max(0, dai(p.nac || 1) - d);   // đan thấp dải hơn người bị hạ thì khó
    const xs = Math.max(0.05, Math.min(0.9, CF.meXs + CF.meNac * (S.nac - (p.nac || 1)) - (tg(p, 'tinh_mat', 'da_nghi') ? CF.meTinh : 0) - 0.25 * yeu));
    if (rnd() < xs) { const g = Math.round((window.NHA && NHA.mang ? NHA.mang(p, p.node) : p.bac || 0) * CF.meLay); p.bac = (p.bac || 0) - g; S.bac += g; dem('ha_me_thanh');
      const biet = rnd() < CF.meBiet; log(`${p.ten} mê man, bạn lấy ${g} bạc.${biet ? ' Tỉnh dậy họ đoán ra là bạn.' : ''}`, biet ? 'b' : 'g');
      if (biet && window.TQ) TQ.oan(p, CF.meOan, 'bị bạn hạ mê lấy bạc'); return true; }
    dem('ha_me_hong'); log(`${p.ten} phát hiện mùi mê dược và gạt đi, biết ngay là bạn.`, 'b'); if (window.TQ) TQ.oan(p, CF.meOan, 'bị bạn hạ mê dược');
    if (window.TL) TL.tao({ t: `${S.ten || S.vai || 'Một người lạ'} hạ mê dược ${p.ten} bị bắt quả tang.`, node: p.node, nong: 0.1, loai: 'su_co' }); return true;
  };
  // nút ở khung nói chuyện
  if (window.NM && NM.nut) { const n0 = NM.nut; NM.nut = function (p, b) { let h = n0.apply(this, arguments); if (!p || p.vo || p.chet) return h;
    if (meTui()) h += b('dan_me', '▸ Hạ mê dược, lấy bạc', 'việc bất chính: bị phát hiện thì kết oán');
    if (Object.keys(S.tui || {}).some(k => k.startsWith(D.LOAI.truy_tung.ten) && S.tui[k] > 0) && !((S.truy || {})[p.id] >= idx())) h += b('dan_tt', '▸ Rắc Truy Tung Hương', 'biết nơi họ ở vài tháng');
    return h; }; }
  if (typeof npcAct === 'function') { const a0 = window.npcAct; window.npcAct = function (id, a) {
    if (a !== 'dan_me' && a !== 'dan_tt') return a0.apply(this, arguments);
    const p = NPCS[id]; if (!p || p.node !== S.node || S.dang) return;
    if (a === 'dan_me') D.haMe(p); else { const ten = Object.keys(S.tui).filter(k => k.startsWith(D.LOAI.truy_tung.ten) && S.tui[k] > 0).sort().pop(); S.ttMuc = p.id; if (ten) D.dungNg(ten); S.ttMuc = null; }
    if (typeof render === 'function') render();
  }; }
  // bảng đan: ai đang bị theo dấu
  if (window.DP && DP.htmlDaoTu) { const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { const r = h0.apply(this, arguments);
    const ds = Object.entries(S.truy || {}).filter(([i, t]) => t >= idx() && NPCS[i]).map(([i]) => { const p = NPCS[i]; return `${p.ten}: ${p.chet ? 'đã chết' : (NODE[p.node] || {}).ten || p.node}`; });
    return ds.length ? r + `<p class="m">Đang lần theo: ${ds.join(' · ')}</p>` : r; }; }

  // ---- NPC ----
  // kẻ trộm: mê dược (dễ lấy hơn) và dịch dung (khó bị nhận ra) — xa_hoi.js gọi
  D.tromHo = (A, B) => {
    const o = { p: 0, nghi: 1 }; if (!tg(A, 'ta_ac', 'am_hiem', 'tham') || (A.nac || 1) < 5) return o;
    const d = dai(A.nac), g = Math.round(D.giaAk('me_hon', d) / D.CF.akBo);
    if ((A.bac || 0) >= g * 3) { A.bac -= g; GV.chim += g; D.layDuoc(A.node, d); o.p = CF.meTrom; dem('npc_me'); }
    if (d >= 3 && (A.tienAn || 0) > 0 && D.thu(A, 'dich_dung', D.PH(A))) { o.nghi = CF.ddNghi; dem('npc_dich_dung'); }
    return o;
  };
  const n0 = D.npc; D.npc = function (p) {
    n0.apply(this, arguments);
    if (p.baoKhi && p.baoKhi.den <= idx()) { p.bt = Math.max(p.bt || 0, 2); p.baoKhi = null; }   // phản phệ
    if (p.nac < 5) return; const ph = D.PH(p);
    if (window.MD && MD.dt(p) < CF.dtNpc) D.thu(p, 'tinh_tam', ph);
    if (!p.baoKhi && (p.tu || p.doan != null) && tg(p, 'hieu_thang', 'nong_nay', 'mo_cuong')) D.thu(p, 'bao_khi', ph);
  };
  if (window.BNH) BNH.danNpc = D.npc;
})();
