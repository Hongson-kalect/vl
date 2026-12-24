/* TA — xưng bá, cướp đoạt, tà tu, sát nghiệp, chính phái ngăn cản (the_gioi/128 phụ lục AI; chốt 2026-12-17). SỐ LÀ TẠM, gom ở TA.CF. Tắt: ?ta=0.
   - Sát khí p.sk (thay sát nghiệp, chốt 2026-12-19): chỉ có sau GIẾT NGƯỜI (+skMoi mỗi mạng, trần skTran), phai skGiam mỗi tháng về 0 (tháng giết + hết tháng sau); p.skNan = nạn nhân gần đây. Không tính: quái thú, phản đòn tự vệ, nạn nhân đang mang sát khí nặng. Tác dụng: người nhà nạn nhân và quan phủ rò la tìm tới (TA.roLa); Tán Sát Đan tiêu sát khí.
   - Tà tu: giết người thì hút được tu vi + chỉ số (như ăn linh thực, theo nấc nạn nhân), lấy đồ trên người; chủ động săn người yếu hơn (theo ước lượng).
   - Cướp đoạt: đánh người yếu hơn rồi lấy bạc, một món đồ; mang tiếng bất nhân.
   - Sát khí: người nhìn thấu thấy được kẻ sát nghiệp nặng; người khác chỉ biết qua tin lan. Chính phái (chính đạo, triều đình, người hành hiệp) biết thì hợp nhau đi trừ. */
(function () {
  'use strict';
  if (!window.CHH || !window.XH || !window.NHO || !window.TH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]ta=0(&|$)/.test(location.search), dtMoi: 0.5, dtXa: 0.5, nguyTruy: 4, skMoi: 1, skGiam: 0.5, skTran: 5, skMien: 1, hut: 0.25, hutMu: 1, hutTran: 1.5, sanXs: 0.1, sanCach: 12, sanDu: 1.3, sanNac: 2, cuopXs: 0.15, cuopBac: 0.3,
    truHop: 3, truNguoi: 3, hutCs: 20, truDu: 0.9, truCach: 3, chay: 0.5, chinhPhe: ['chanh_phai', 'trieu_dinh'] };
  const TA = window.TA = { CF, dem: {} };
  const dem = k => { TA.dem[k] = (TA.dem[k] || 0) + 1; };
  const tg = (p, ...k) => NHO.tg(p, ...k), rb = (...a) => RNG.bam(['ta'].concat(a).join('|'));
  const song = p => p && !p.chet && !p.vo && p.node !== '__chet__';
  const ranh = p => song(p) && !((p.giam || 0) > S.ngay) && !((p.bt || 0) > 0) && !p.nang;
  const phe = k => { const t = k && window.DATA_HE && DATA_HE.quan_he_tl && DATA_HE.quan_he_tl.tl[k]; return t ? t.phe : ''; };
  TA.chinhPhai = p => CF.chinhPhe.includes(phe(p.k)) || CHH.co(p, 'hanh_hiep');
  const uoc = (p, q) => (window.UL ? UL.sm(p, q) : XH.sm(q));

  // q có nhận ra p mang sát nghiệp nặng không: nhìn thấu (sát khí) hoặc đã nghe tin
  TA.nhanRa = (q, p) => {
    if (!((p.sk || 0) > 0)) return false;
    if (dai(q.nac || 1) > dai(p.nac || 1) || (tg(q, 'tinh_mat', 'am_hiem') && (q.nac || 1) >= (p.nac || 1) - 1)) return true;
    return !!(window.TNP && TNP.muc && TNP.muc(q, p, 'sat_nhan') > 0);
  };

  TA.them = (A, B) => { A.sk = Math.min(CF.skTran, (A.sk || 0) + CF.skMoi); A.skNan = (A.skNan || []).concat(B === NC ? [] : [B.id]).slice(-5); };
  // rò la: người nhà của nạn nhân và quan phủ (triều đình) — chỉ khi kẻ giết còn sát khí
  TA.roLa = (q, X) => { if (!((X.sk || 0) > 0) || X === q) return false; if (phe(q.k) === 'trieu_dinh') return true; return (X.skNan || []).some(i => NPCS[i] && NPCS[i] !== q && window.GD && GD.nguoiNha(q, NPCS[i])); };
  // điều tra thật: người rò la (quan phủ / người nhà nạn nhân) phải mất thời gian lần ra kẻ giết (tháng cùng nút nhanh, xa chậm; tinh mắt nhanh; sát khí đậm dễ lần); đủ 1 mới tìm tới
  TA.dieuTra = (q, X) => { const k = X === S ? 'nc' : X.id, d = q.dtr || (q.dtr = {}), v = (d[k] || 0) + CF.dtMoi * (0.6 + 0.8 * tg(q, 'tinh_mat', 'da_nghi')) * (q.node === X.node ? 1 : CF.dtXa) * Math.min(1, X.sk || 0); d[k] = +v.toFixed(2); return v >= 1; };
  // NPC mang sát khí tự cân nhắc uống Tán Sát Đan (CN 'dung_tan_sat'): lợi = bớt nguy bị truy (sát khí + số người đang truy), hại = tiếc bạc
  const uongDan = (p, truyNum) => {
    if (!window.DAN || !DAN.thu || !window.CN || !(p.sk > 0)) return;
    const G = CN.G(), gia = DAN.gia ? DAN.gia('tan_sat', Math.max(2, Math.ceil((p.nac || 1) / 4)), DAN.PH(p)) : 0;
    const r = CN.xet(p, 'dung_tan_sat', { nguy: G * (2 * p.sk + CF.nguyTruy * (truyNum[p.id] || 0)), so: gia, khoa: 'td|' + p.id + '|' + TH.idx() });
    if (r.diem > 0 && DAN.thu(p, 'tan_sat', DAN.PH(p))) dem('uong_tan_sat');
  };
  // ---------- mỗi mạng người (xa_hoi.js gọi trong chet, trước khi đồ được chia) ----------
  TA.giet = (A, B, ly) => {
    if (!CF.bat || !A || !B || A === B || A.vo) return;
    if (/phản đòn/.test(ly || '') || (B.sk || 0) >= CF.skMien) return;
    TA.them(A, B); dem('sat_nghiep');
    if (!CHH.co(A, 'ta_tu') || !window.DP || !DP.can) return;
    const n = A.nac || 1, can = DP.can(n + 1), ti = Math.min(CF.hutTran, Math.pow((B.nac || 1) / n, CF.hutMu)), them = CF.hut * ti * CHH.muc(A, 'ta_tu');
    A.td = Math.min(can, (A.td || 0) + them * can); if (window.NCS && NCS.tang) NCS.tang(A, 'hoc_vo', them);
    // đồ trên người nạn nhân
    A.bac = (A.bac || 0) + (B.bac || 0); B.bac = 0;
    for (const x in (B.tui || {})) { if (!(B.tui[x] > 0)) continue; A.tui = A.tui || {}; A.tui[x] = (A.tui[x] || 0) + B.tui[x]; delete B.tui[x]; }
    if (window.PBN) PBN.coi(B);   // lột hết, cả đồ đang đeo
    if (B.bau && B.bau.length) { A.bau = (A.bau || []).concat(B.bau); B.bau = []; }
    dem('hut'); TA.dem.them = +((TA.dem.them || 0) + them).toFixed(2); if (window.SU) SU.ghi('hut_cong', A, B, A.node, { them: +them.toFixed(3) });
  };

  // ---------- chủ động ra tay ----------
  const moi = (p, tai, du) => {   // nạn nhân: cùng nơi, yếu hơn theo ước lượng, không thân, không cùng phe; nơi có quan thì ít dám
    let best = null, v0 = -Infinity;
    for (const q of (tai[p.node] || [])) {
      if (q === p || !song(q) || XH.vital(q) || (p.k && p.k === q.k) || REL[relKey(p.id, q.id)] && REL[relKey(p.id, q.id)] !== 'thu' || ((S.bond && S.bond[p.id + '>' + q.id]) || {}).a >= 40) continue;
      const r = XH.sm(p) / Math.max(1e-9, uoc(p, q)); if (r < du) continue;
      const v = Math.min(3, r) + (q.bac || 0) / 2000 + (q.nac || 1) / 10 + rb('moi', p.id, q.id, TH.idx());
      if (v > v0) { v0 = v; best = q; }
    }
    return best;
  };
  // 139 G.12 bước 3: săn / cướp tự cân nhắc (CN): lợi = chí hướng × thế mạnh hơn con mồi; hại = nguy bị lần ra (sát khí, nấc con mồi) + lương tâm (kẻ ác ít vướng)
  const daCan = (p, q, hd, muc, cu) => { if (!window.CN || !CN.hd[hd]) return cu(); const nguy = CN.G() * 3 * (0.4 + 0.25 * Math.max(0, (q.nac || 1) - (p.nac || 1) + 1) + 0.15 * (p.sk || 0));
    return CN.xet(p, hd, { muc, r: CN.kep(((p.nac || 1) - (q.nac || 1) + 1) / 3, 0.1, 1.5), nguy, mucTam: CN.G() * 3 * (hd === 'ta_san' ? 0.6 : 0.4), khoa: hd + q.id + '|' + TH.idx() }).diem > 0; };
  const san = (p, tai, t) => {
    if ((p.nac || 1) < CF.sanNac || (p.sanT != null && t - p.sanT < CF.sanCach) || rb('san', p.id, t) >= CF.sanXs * CHH.muc(p, 'ta_tu')) return;   // dịp (xúc xắc: có con mồi vừa tầm hay không); muốn ra tay hay không do CN quyết ở dưới
    const q = moi(p, tai, CF.sanDu); if (!q) return;
    if (!daCan(p, q, 'ta_san', CHH.muc(p, 'ta_tu'), () => true)) return;
    p.sanT = t; dem('san'); NHO.gt(p, q, { loai: 'am_sat', mai: true, chet: true, node: q.node, X: p });
  };
  const cuop = (p, tai, t) => {
    if (rb('cuop', p.id, t) >= CF.cuopXs * CHH.muc(p, 'cuop_doat')) return;   // dịp
    const q = moi(p, tai, CF.sanDu); if (!q) return;
    if (!daCan(p, q, 'ta_cuop', CHH.muc(p, 'cuop_doat'), () => true)) return;
    dem('cuop'); const r = NHO.gt(p, q, { loai: 'danh', node: q.node, X: p }); if (r.thang !== p || q.chet) return;
    const g = Math.round((q.bac || 0) * CF.cuopBac); q.bac = (q.bac || 0) - g; p.bac = (p.bac || 0) + g;
    if (q.bau && q.bau.length) p.bau = (p.bau || []).concat(q.bau.splice(0, 1));
    const o = QH.cap(q, p); o.h = Math.min(100, o.h + 30); if (window.TNP && TNP.tieng) TNP.tieng(p, 'cuop', q.node); if (window.SU) SU.ghi('gt_cuop', p, q, q.node, {});
  };

  // ---------- chính phái trừ tà: biết thì tìm tới, đủ người đủ sức thì ra tay ----------
  const tru = (tai, t) => {
    const nang = NPCS.filter(p => song(p) && (p.sk || 0) > 0 && !XH.vital(p));
    for (const p of NPCS) if (p.truy != null && !(p.truy === 'nc' ? ncNang() : nang.includes(NPCS[p.truy]))) delete p.truy;
    for (const X of nang) {
      const biet = NPCS.filter(q => q !== X && ranh(q) && TA.roLa(q, X) && (q.node === X.node || NHO.hop(q.node, X.node) <= CF.truHop) && TA.dieuTra(q, X));
      if (!biet.length) continue;
      const tai_cho = biet.filter(q => q.node === X.node).sort((a, b) => XH.sm(b) - XH.sm(a)).slice(0, CF.truNguoi);
      biet.filter(q => q.node !== X.node).sort((a, b) => XH.sm(b) - XH.sm(a)).slice(0, CF.truNguoi).forEach(q => { q.truy = X.id; });
      if (!tai_cho.length) continue;
      const suc = tai_cho.reduce((s, q) => s + XH.sm(q), 0), dich = uoc(tai_cho[0], X);
      if (suc < CF.truDu * dich) continue;
      dem('tru_ta'); const thuc = XH.sm(X), thang = rb('tru', X.id, t) < (window.ATG ? ATG.p(tai_cho, X) : suc * suc / (suc * suc + thuc * thuc)), dau = tai_cho[0];
      if (thang && !XH.vital(X)) { dem('tru_xong'); if (window.SU) SU.ghi('tru_ta', dau, X, X.node, {}); XH.chet(X, dau, `bị ${dau.ten} cùng người chính đạo trừ khử`); }
      else { const y = tai_cho[tai_cho.length - 1]; y.bt = Math.max(y.bt || 0, 3); X.bt = Math.max(X.bt || 0, 2); X.lanh = dau.id; dem('tru_hut'); }
      tai_cho.forEach(q => delete q.truy);
    }
  };

  // ---------- người chơi: cùng luật sát nghiệp; người chính đạo biết thì tìm tới ----------
  const NC = { id: 'nc' }, ngam = () => !!(window.TG && TG.ngam);
  const ncNang = () => (S.sk || 0) > 0;
  TA.ncBiet = q => ncNang() && (dai(q.nac || 1) > dai(S.nac) || !!(window.TNP && TNP.muc && TNP.muc(q, NC, 'sat_nhan') > 0));
  const nc = t => {
    if (!ncNang() || S.chet) { delete S.truTa; return; }
    const biet = NPCS.filter(q => ranh(q) && TA.roLa(q, S) && (q.node === S.node || NHO.hop(q.node, S.node) <= CF.truHop) && TA.dieuTra(q, S)).sort((a, b) => XH.sm(b) - XH.sm(a));
    biet.filter(q => q.node !== S.node).slice(0, CF.truNguoi).forEach(q => { q.truy = 'nc'; });
    const dau = biet.find(q => q.node === S.node);
    if (!dau || S.ay || (window.DIO && DIO.khoaNguoi ? DIO.khoaNguoi('tru_ta') : (S.giam_den || 0) > S.ngay) || ngam() || (S.truTa != null && t - S.truTa < CF.truCach)) return;
    S.truTa = t; dem('tru_nc');
    const txt = `${dau.ten} chặn trước mặt: "Tay ngươi vấy máu quá nhiều. Hôm nay ta trừ hại cho đời."`;
    S.ay = { npc: dau.id, loai: 'tru_ta', ngay: S.ngay, txt, opts: [{ id: 'tt_danh', nhan: 'Ứng chiến', sub: 'thắng thì định đoạt mạng hắn; thua thì đại thương' }, { id: 'tt_chay', nhan: 'Bỏ chạy', sub: `~${Math.round(CF.chay * 100)}% thoát, hụt thì phải đánh` }] };
    S.npc = dau.id; S.npcMsg = `<b class="warn">${txt}</b>`; if (window.UI && UI.st) UI.st.npcAn = false; if (typeof render === 'function') render();
  };
  TA.ncGiai = id => {
    const a = S.ay, p = NPCS[a.npc]; S.ay = null; let m;
    if (id === 'tt_chay' && rb('chay', p.id, TH.idx()) < CF.chay) m = `Bạn thoát khỏi ${p.ten}.`;
    else {
      const r = (window.gaySu || battle)('vua', p.ten, Math.max(1, p.nac || 1), { theLuc: p.k, npc: p.id });
      if (r && r.win) return;   // kết trận (KT) lo phần còn lại
      if (window.TT && TT.nang) { if (TT.bac && TT.bac() >= 2 && TT.chet) TT.chet(`Bạn bị ${p.ten} cùng người chính đạo trừ khử.`); else TT.nang(`${p.ten} trừ hại`, 2); }
      m = `${p.ten} đánh bạn trọng thương.`;
    }
    log(m, 'b'); S.npcMsg = m; if (typeof render === 'function') render();
  };
  if (window.AY && AY.giai) { const g0 = AY.giai; AY.giai = function (id) { if (S.ay && S.ay.loai === 'tru_ta') return TA.ncGiai(id); return g0.apply(this, arguments); }; }
  // người chơi hút công: thêm lựa chọn khi kết liễu (the_gioi/128 AK; sau này có thể đòi công pháp riêng)
  const hutNc = p => {
    const n = S.nac || 1, ti = Math.min(CF.hutTran, Math.pow((p.nac || 1) / n, CF.hutMu)), them = CF.hut * ti, ra = [];
    if (window.DP && DP.dk && DP.dk()) { const o = DP.dam(), c = DP.can(n + 1), t0 = o.td; o.td = Math.min(c, o.td + them * c); if (o.td >= c && !o.vm) o.vm = S.ngay; if (o.td > t0) ra.push(`tu vi +${Math.round((o.td - t0) / c * 100)}% nấc`); }
    if (window.CS && CS.tang) { const t = CS.chu(CS.tang({ STR: 0.5, VIT: 0.5, AGI: 0.4, END: 0.4 }, them * CF.hutCs)); if (t) ra.push(t); }
    dem('nc_hut'); log(ra.length ? `Bạn hút công lực của ${p.ten}: ${ra.join(', ')}.` : `Bạn hút công lực của ${p.ten} nhưng cơ thể không nạp thêm được.`, 'a');
  };
  if (window.KT && KT.thang) { const th0 = KT.thang; KT.thang = function (p) { const r = th0.apply(this, arguments);
    if (CF.bat && S.ay && S.ay.loai === 'ket_tran') S.ay.opts.push({ id: 'kt_hut', nhan: 'Kết liễu và hút công', sub: 'thêm tu vi, chỉ số · tính sát nghiệp' });
    return r; }; }
  if (window.KT && KT.giai) { const k0 = KT.giai; KT.giai = function (id) {
    const hut = id === 'kt_hut' && S.ay; if (hut) id = 'kt_giet';
    const nanP = hut && NPCS[S.ay.npc];
    const p = S.ay && NPCS[S.ay.npc], giet = id === 'kt_giet' && p; const r = k0.call(this, id); if (nanP) hutNc(nanP);
    if (giet && CF.bat && (p.sk || 0) < CF.skMien) {
      const moi = !(S.sk > 0); S.sk = Math.min(CF.skTran, (S.sk || 0) + CF.skMoi); S.skNan = (S.skNan || []).concat([p.id]).slice(-5); dem('nc_sat_nghiep');
      if (window.TNP && TNP.tieng) TNP.tieng(NC, 'chet', S.node);
      if (moi) log('Sát khí bám lên người bạn: người nhà kẻ vừa chết và quan phủ sẽ lần theo. Sát khí phai dần sau vài tháng, hoặc dùng Tán Sát Đan.', 'b');
    }
    if (giet && window.CHH && CHH.trai) for (const q of NPCS) if (!q.chet && !q.vo && (((S.bond && S.bond[q.id + '>' + p.id]) || {}).a || 0) >= 55) CHH.trai(q, 'mat_ban');
    return r;
  }; }

  // bảng người chơi: sát khí (còn bao lâu, bao nhiêu người đang lần theo)
  if (window.DV && DV.html) { const h0 = DV.html; DV.html = function () { let r = h0.apply(this, arguments); if (S.sk > 0) { const con = Math.ceil(S.sk / CF.skGiam), lan = NPCS.filter(q => q.truy === 'nc').length, dieu = NPCS.filter(q => q.dtr && q.dtr.nc > 0).length;
      r += `<div class="m">sát khí ${S.sk.toFixed(1)} (tan sau khoảng ${con} tháng${lan ? `, ${lan} người đang tìm tới` : ''}${dieu && !lan ? `, có ${dieu} người đang dò la` : ''}) · Tán Sát Đan tiêu được</div>`; } return r; }; }
  TA.thang = () => {
    if (!CF.bat) return; const t = TH.idx(), tai = {};
    for (const p of NPCS) if (song(p)) (tai[p.node] = tai[p.node] || []).push(p);
    for (const p of NPCS) { if (!ranh(p)) continue; if (CHH.co(p, 'ta_tu')) san(p, tai, t); if (ranh(p) && CHH.co(p, 'cuop_doat')) cuop(p, tai, t); }
    tru(tai, t);
    const tn = {}; for (const q of NPCS) if (q.truy != null && q.truy !== 'nc') tn[q.truy] = (tn[q.truy] || 0) + 1;
    for (const p of NPCS) { if (!song(p)) continue; if (p.sk > 0) uongDan(p, tn); if (p.dtr) for (const k in p.dtr) { const X = k === 'nc' ? S : NPCS[k]; if (!X || !(X.sk > 0)) delete p.dtr[k]; } }
    for (const p of NPCS) if (p.sk > 0) { p.sk = Math.max(0, +(p.sk - CF.skGiam).toFixed(2)); if (!p.sk) { delete p.sk; delete p.skNan; } }
    if (S.sk > 0) { S.sk = Math.max(0, +(S.sk - CF.skGiam).toFixed(2)); if (!S.sk) { delete S.sk; delete S.skNan; log('Sát khí trên người bạn đã tan.', 'm'); } }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { TA.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  const q0 = TH.thangQua;
  TH.thangQua = function () { const r = q0.apply(this, arguments); if (CF.bat) { try { nc(TH.idx()); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return r; };
  // sát khí: người chơi nói chuyện thì thấy (nhìn thấu hoặc đã nghe tin)
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const p = S.npc != null && NPCS[S.npc]; if (!p || p.vo || !(p.sk > 0)) return;
    document.querySelectorAll('.chon').forEach(c => { if (!c.querySelector('[data-na="chao"]') || c.parentNode.querySelector('[data-sat-khi]')) return;
      const thau = dai(S.nac) > dai(p.nac || 1), nghe = (p.tieng || 0) > 0; if (!thau && !nghe) return;
      const e = document.createElement('p'); e.className = 'm'; e.dataset.satKhi = '1'; e.textContent = thau ? `Sát khí trên người nặng nề (sát khí ${p.sk.toFixed(1)}).` : 'Nghe đồn người này tay đã vấy máu nhiều.'; c.parentNode.insertBefore(e, c); });
  }).observe(document.body, { childList: true, subtree: true });
})();
