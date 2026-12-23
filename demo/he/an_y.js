/* AY — ác ý tự sinh (lấy từ game/engine.js cũ: breakAttention, susOf, covOf, huntTick, covetEvent, challenge) + tính cách người chơi.
   Mỗi NPC có 4 giá trị ẩn với bạn: cy (chú ý), ng (nghi ngờ), tm (thèm muốn), th (thù hận, có sẵn ở demo.js).
   - Đột phá nhanh hơn kì vọng / tích luỹ nhích quá nhanh → người quanh vùng chú ý, kẻ đa nghi nghi ngờ, kẻ tham thèm muốn.
   - Mua bán lãi đậm → thèm muốn; mua gom → chú ý (chợ nguyên liệu ở sinh_hoat.js; thi_truong.js đã gỡ ở G1.7 — Q1 giá cố định).
   - Mỗi ngày NPC tự quyết định ra tay theo tính cách: đòi chia (thèm muốn), dò xét (nghi ngờ), thách đấu (chú ý + hiếu chiến), trả thù / thuê người phục kích (thù hận).
   - Chơi thật: gặp mặt trong hộp thoại, bạn chọn. Trong mô phỏng: KHÔNG có lựa chọn, nhân vật tự chọn theo tính cách (S.tinh_cach) như NPC.
   Số tạm ở AY.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const AY = window.AY = {};
  const CF = {
    kyVong: n => 6 + 3 * n,            // số ngày "bình thường" để lên nấc n+1; nhanh hơn thì bị để ý
    dpCy: 30, dpNg: 18, dpTm: 14, dpTd: 20, dpDai: 0.35,   // đột phá nhanh (f 0–1): +cy/ng/tm cho người quen quanh vùng, +chú ý thiên hạ; sang đại cảnh giới mới cộng f
    surge: 30, surgeCy: 0.25,          // tích luỹ đột phá tăng quá surge/ngày thì bị để ý
    hao: { cy: 1.5, ng: 1, tm: 1 },    // hao mỗi ngày
    nguong: { them: 35, nghi: 40, chu_y: 40, thu: 28 }, xsMax: 0.25, xsChia: 150, hoiNpc: 4, hoiChung: 2,
    chiaBac: 0.3, hoaGiai: 3, nhun: 2, thoat: 0.4
  };
  AY.CF = CF;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const co = (p, t) => (p.tinh || []).includes(t);
  const toi = t => (S.tinh_cach || []).includes(t);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // ---------- tính cách người chơi (tag như NPC) ----------
  AY.bom = () => {
    if (!S.hero) return;
    // G2.2: tính cách theo xuất thân (Q7, he/tinh_cach.js) thay bốc ngẫu nhiên; save cũ: đổi khoá + dựng tag_w
    if (window.TCG) { if (!S.tag_w && (!S.tinh_cach || !S.tinh_cach.length)) { const h = TCG.nguoiChoi(S.vai, rnd); S.tinh_cach = h.chinh; S.tag_w = h.w; } else if (!S.tag_w) { const o = TCG.dam({ tinh: S.tinh_cach }); S.tinh_cach = o.tinh; S.tag_w = o.tag_w; } }
    if (S.dp_ngay == null) S.dp_ngay = S.ngay;
    if (S.ngo == null && window.NHQ) { S.ngo = NHQ.ngoNguoiChoi(S.vai, rnd); S.ngoV = 2; }
    else if (S.ngo != null && S.ngoV !== 2 && window.NHQ) { S.ngo = Math.max(1, Math.round(S.ngo * NHQ.CF.ngoSaveCu)); S.ngoV = 2; }   // save cũ: ngộ tính ×1/3   // G2.7a ngộ tính theo xuất thân (thợ rèn: thường / hơi thấp)
  };
  AY.tenTinh = () => window.TCG ? TCG.nhan(S.tinh_cach) : (S.tinh_cach || []).map(t => TINH[t] || t).join(', ');

  // ---------- giá trị ẩn ----------
  const them = (p, k, v) => { p[k] = cl((p[k] || 0) + v, 0, 100); };
  const themX = (p, k, v) => { p[k] = cl((p[k] || 0) + v, -20, 100); };   // G5.3: thèm muốn / nghi ngờ cộng thêm (covX / susX, bản cũ cho xuống −20)
  const quen = p => (window.SC ? SC.cung(p) : p.node === S.node) ? 1 : (ADJ[S.node] && ADJ[S.node][p.node] && (nhanRaNpc(p) || (p.gap || 0) >= 1 || p.hc >= 10)) ? 0.4 : 0;
  AY.lanTruyen = (cy, ng, tm, ly) => {   // cộng cho người quanh vùng theo tính cách
    NPCS.forEach(p => {
      if (p.vo) return; const q = quen(p); if (!q) return; const f = q * (1 + 0.05 * Math.min(8, p.gap || 0));
      if (cy) them(p, 'att', cy * f * (co(p, 'hieu_thang') || co(p, 'to_mo') ? 1.4 : 1));
      if (ng) themX(p, 'susX', ng * f * (co(p, 'da_nghi') ? 1.7 : co(p, 'chinh_truc') ? 0.7 : 1));
      if (tm) themX(p, 'covX', tm * f * (co(p, 'tham') ? 2 : co(p, 'nhan_tu') || co(p, 'chinh_truc') ? 0.4 : 1));
    });
    if (ly) log(ly, 'm');
  };
  const cyOf = p => (p.att || 0) + 0.3 * (S.chu_y || 0) + (window.DV ? DV.khieu(p) : 0);   // + người hiếu thắng nghe danh (the_gioi/80 B3)   // G5.1: chú ý theo NPC = p.att (he/chu_y.js)
  const tmOf = p => window.CY ? CY.cov(p) : 0;   // G5.3: covOf (he/chu_y.js)
  const ngOf = p => window.CY ? CY.sus(p) : 0;   // G5.3: susOf
  const thOf = p => { const q = p.k && S.qh[p.k]; return Math.max(0, (p.th || 0) - 0.5 * Math.max(0, p.hc || 0) + 0.5 * (q ? Math.max(0, q.th - q.hc) : 0)); };   // thù riêng + nửa thù của thế lực họ
  AY.xem = p => ({ cy: Math.round(cyOf(p)), ng: Math.round(ngOf(p)), tm: Math.round(tmOf(p)), th: Math.round(thOf(p)) });

  // ---------- đột phá nhanh ----------
  // G5.1: chú ý khi đột phá chuyển sang he/chu_y.js (CY.dotPha, A#33/A#35). Bản tự chế "nhanh hơn kì vọng" bên dưới bỏ.
  AY.dotPha = (n0) => { S.dp_ngay = S.ngay; if (window.CY) CY.dotPha(n0); };
  AY._dotPhaCu = (n0) => {
    const gap = Math.max(1, S.ngay - (S.dp_ngay == null ? S.ngay : S.dp_ngay)), ky = CF.kyVong(n0); S.dp_ngay = S.ngay;
    let f = cl(1 - gap / ky, 0, 1); if (dai(S.nac) !== dai(n0)) f += CF.dpDai;
    if (f < 0.05) return;
    if (window.SH) SH.chuY(CF.dpTd * f);
    AY.lanTruyen(CF.dpCy * f, CF.dpNg * f, CF.dpTm * f, f > 0.5 ? 'Người quanh vùng xì xào: kẻ kia tiến bộ nhanh đến lạ, chắc có kì ngộ gì.' : 'Có vài ánh mắt dò xét: bạn tiến bộ nhanh hơn người thường.');
    S.ay_dp = { ngay: S.ngay, f: Math.round(f * 100) / 100, gap, ky };
  };
  const bocDP = () => {
    if (!window.DP || DP._ay) return; DP._ay = true; const o = DP.thu;
    DP.thu = function () { const n0 = S.nac, r = o.apply(this, arguments); if (S.nac > n0) AY.dotPha(n0); return r; };
  };

  // ---------- gặp mặt ----------
  const giaQ = () => quaGia();
  const LOAI = {
    them: {
      txt: p => `${p.ten} chặn bạn lại, cười nhạt: "Dạo này ngươi phất lên nhanh quá, như biết trước chuyện chưa xảy ra. Chia cho ta một phần, hoặc nói ta nghe ngươi được cơ duyên từ đâu."`,
      opts: p => [{ id: 'dua', nhan: tra(chia(), 'Đưa'), sub: 'yên chuyện' }, { id: 'giau', nhan: 'Giả nghèo, nói khéo', sub: 'có thể bị lật tẩy' }, { id: 'danh', nhan: 'Ra tay', sub: `nấc ~${lvOf(p)}` }, { id: 'chay', nhan: 'Bỏ chạy' }]
    },
    nghi: {
      txt: p => `${p.ten} nheo mắt nhìn bạn rất lâu: "Ta thấy ngươi làm gì cũng đúng lúc, như có người mách nước. Cho ta xem qua hành trang, ta mới yên tâm."`,
      opts: () => [{ id: 'cho_xem', nhan: 'Cho xem qua', sub: 'hết nghi, nhưng họ biết bạn có gì' }, { id: 'noi_kheo', nhan: 'Nói khéo cho qua', sub: 'có thể bị nhìn thấu' }, { id: 'tu_choi', nhan: 'Từ chối thẳng' }]
    },
    chu_y: {
      txt: p => `${p.ten} bước ra giữa đường, khoanh tay: "Nghe nói ngươi tiến bộ thần tốc. Cho ta mở mang tầm mắt!" Người xung quanh kéo lại xem.`,
      opts: p => [{ id: 'nhan', nhan: 'Nhận đấu', sub: `nấc ~${lvOf(p)}` }, { id: 'nhun', nhan: tra(giaQ() * CF.nhun, 'Nhún nhường, biếu') }, { id: 'tu_choi', nhan: 'Từ chối, bỏ đi', sub: 'mất mặt chút ít' }]
    },
    thu: {
      txt: p => matDoi(p) ? `${p.ten} chặn đường, mắt đỏ ngầu: "Món nợ cũ, hôm nay tính cho xong!"` : `Một kẻ lạ mặt bịt khăn lao ra phục kích. Bạn đoán có người thuê… có lẽ là ${p.ten}.`,
      opts: p => [{ id: 'danh', nhan: 'Đánh trả', sub: `nấc ~${lvOf(p)}` }].concat(matDoi(p) && S.bac >= giaQ() * CF.hoaGiai ? [{ id: 'xin_loi', nhan: `Xin lỗi, bồi thường ${giaQ() * CF.hoaGiai} bạc` }] : []).concat([{ id: 'chay', nhan: 'Bỏ chạy' }])
    }
  };
  const matDoi = p => !co(p, 'nhat_gan') && !co(p, 'da_nghi') && (p.nac >= S.nac || co(p, 'hieu_thang'));   // ra mặt trả thù, hay thuê người phục kích
  const tra = (c, dau) => S.bac >= c ? `${dau} ${c} bạc` : S.bac > 0 ? `${dau} hết ${S.bac} bạc đang có` : `${dau}: túi rỗng, cho xem hành lý`;   // nhãn đúng số sẽ trả (không đòi quá số đang có)
  const chia = () => Math.max(giaQ() * 2, Math.round(S.bac * CF.chiaBac));
  const lvOf = p => { const h = S.ay && S.ay.npc === p.id && S.ay.loai === 'thu' && !(matDoi(p)); return h ? Math.max(1, S.nac + Math.min(3, (p.han || 0))) : Math.max(1, Math.min(18, p.nac + (co(p, 'hieu_thang') ? 1 : 0))); };

  AY.chon = () => {   // NPC nào ra tay hôm nay
    if (!S.hero || S.dang || S.ay || (S.giam_den || 0) > S.ngay || (S.ay_last != null && S.ngay - S.ay_last < CF.hoiChung)) return null;   // đang bị giam (vong_doi.js): không ai tìm tới
    let best = null, bp = 0;
    NPCS.forEach(p => {
      if (p.vo || p.node !== S.node || p.bt || (p.ay_d != null && S.ngay - p.ay_d < CF.hoiNpc)) return;
      const c = [];
      const tm = tmOf(p); if (tm >= CF.nguong.them && (co(p, 'tham') || p.nac >= S.nac - 1) && !co(p, 'nhat_gan')) c.push(['them', tm - CF.nguong.them]);
      const ng = ngOf(p); if (ng >= CF.nguong.nghi && !window.TS) c.push(['nghi', ng - CF.nguong.nghi]);   // G5.7: dò hỏi → he/truy_sat.js (visit 'nghi' V45)
      if (window.MD && !MD.vung(p)) return;   // đạo tâm < 30: không gây chuyện
      const cy = cyOf(p) + (window.CY ? CY.CF.the.khieu * Math.max(0, CY.eff()) : 0); if (cy >= CF.nguong.chu_y && !co(p, 'nhat_gan') && p.nac >= S.nac && p.nac <= S.nac + (co(p, 'hieu_thang') ? 3 : 2) + (window.CY ? Math.max(0, CY.eff()) : 0)) c.push(['chu_y', cy - CF.nguong.chu_y]);   // chỉ người ngang hoặc hơn chút mới thách
      const th = thOf(p); if (th >= CF.nguong.thu && !window.TS) c.push(['thu', (th - CF.nguong.thu) * 1.3 + 8]);   // G5.5: trả thù / thuê người → chuỗi truy sát he/truy_sat.js
      c.forEach(([k, v]) => { const pr0 = Math.min(CF.xsMax, v / CF.xsChia + 0.04), pr = window.TH && TH.xs ? TH.xs(pr0) : pr0; const r = rK("ay", p.id, k); if (r < pr && pr - r > bp) { bp = pr - r; best = { npc: p.id, loai: k }; } });
    });
    return best;
  };
  AY.mo = (o) => {
    const p = NPCS[o.npc]; p.ay_d = S.ngay; S.ay_last = S.ngay; S.ay = { npc: p.id, loai: o.loai, ngay: S.ngay };
    S.ay.opts = LOAI[o.loai].opts(p); S.ay.txt = LOAI[o.loai].txt(p);
    p.ay_loc = { loc: S.dd || 'hub', node: S.node, ngay: S.ngay }; S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${esc(S.ay.txt)}</b>`; log(`${p.ten} tìm tới bạn.`, 'b');
    if (window.UI && UI.st) UI.st.npcAn = false;
  };
  // mô phỏng: chọn theo tính cách, như NPC
  AY.tuChon = () => {
    const a = S.ay, p = NPCS[a.npc], manh = lvOf(p) > S.nac + 1, sc = {};
    a.opts.forEach(o => {
      let v = 1 + rnd() * 0.3; const k = o.id, danh = k === 'danh' || k === 'nhan';
      if (danh) v += (toi('hieu_thang') ? 1.2 : 0) + (toi('chinh_truc') ? 0.4 : 0) - (toi('nhat_gan') ? 1 : 0) - (manh ? 1.2 : 0);
      if (k === 'chay' || k === 'nhun') v += (toi('nhat_gan') ? 1.1 : 0) + (manh ? 0.5 : 0) - (toi('hieu_thang') ? 0.8 : 0);
      if (k === 'dua') v += (toi('nhat_gan') ? 0.6 : 0) + (toi('nhan_tu') ? 0.3 : 0) - (toi('tham') ? 1.5 : 0) - (S.bac < chia() ? 9 : 0);
      if (k === 'giau' || k === 'noi_kheo') v += (toi('tham') ? 0.6 : 0) + (toi('trong_nghia') || toi('nhan_tu') ? 0.4 : 0);
      if (k === 'cho_xem') v += (toi('to_mo') ? 0.4 : 0) + (toi('nhan_tu') ? 0.4 : 0) - (toi('da_nghi') ? 1 : 0);
      if (k === 'tu_choi') v += (toi('da_nghi') ? 1 : 0) + (toi('chinh_truc') ? 0.5 : 0);
      if (k === 'xin_loi') v += (toi('trong_nghia') || toi('nhan_tu') ? 0.9 : 0) - (toi('hieu_thang') ? 0.6 : 0) - (S.bac < giaQ() * CF.hoaGiai ? 9 : 0);
      if (k === 'nhun' && S.bac < giaQ() * CF.nhun) v -= 9;
      sc[k] = v;
    });
    return Object.keys(sc).sort((x, y) => sc[y] - sc[x])[0];
  };
  const danhVoi = (p, lv) => (window.gaySu || battle)('vua', p.ten, lv || lvOf(p), { theLuc: p.k, npc: p.id });
  AY.giai = (k) => {
    const a = S.ay; if (!a) return; const p = NPCS[a.npc], lvA = lvOf(p); S.ay = null; let m = '';
    const thuaMat = (ti) => { const l = Math.round(S.bac * ti); S.bac -= l; return l; };
    if (a.loai === 'them') {
      if (k === 'dua') { const c = Math.min(S.bac, chia()); S.bac -= c; themX(p, 'covX', -30); if (window.SH) SH.them(-15); m = `Bạn đưa ${c} bạc. ${p.ten} cười nhạt bỏ đi.`; }
      else if (k === 'giau' && rnd() < cl(0.35 - (co(p, 'da_nghi') ? 0.2 : 0) + (toi('tham') ? 0.05 : 0), 0.1, 0.8)) { themX(p, 'covX', -20); themX(p, 'susX', 6); m = `${p.ten} nửa tin nửa ngờ, tạm bỏ qua.`; }
      else if (k === 'chay' && rnd() < CF.thoat) { themX(p, 'covX', -5); m = 'Bạn chạy thoát.'; }
      else { if (k === 'giau') themX(p, 'susX', 12); const b = danhVoi(p, lvA); if (b.win) { themX(p, 'covX', -40); p.th += 8; p.bt = 3; m = `${k === 'danh' ? '' : k === 'giau' ? 'Bị lật tẩy, phải đánh. ' : 'Không thoát được. '}Bạn đánh lui ${p.ten}; họ ôm hận.`; } else { const l = thuaMat(0.25); themX(p, 'covX', -25); m = `${k === 'danh' ? '' : k === 'giau' ? 'Bị lật tẩy, phải đánh. ' : 'Không thoát được. '}Bạn thua ${p.ten}, bị lấy ${l} bạc.`; } }
    } else if (a.loai === 'nghi') {
      if (k === 'cho_xem') { themX(p, 'susX', -25); themX(p, 'covX', 15); p.hc += 1; m = `${p.ten} xem qua rồi gật gù. Mắt họ sáng lên một thoáng: họ đã biết bạn giữ gì.`; }
      else if (k === 'noi_kheo') { if (rnd() < cl(0.45 - (co(p, 'da_nghi') ? 0.2 : 0), 0.1, 0.8)) { themX(p, 'susX', -25); m = `Bạn nói khéo, ${p.ten} không còn để ý nữa.`; } else { themX(p, 'susX', 15); p.hc -= 5; m = `${p.ten} nghe ra sơ hở: "Ngươi đang giấu gì đó."`; } }
      else { themX(p, 'susX', 10); p.hc -= 4; m = `Bạn từ chối. ${p.ten} cười lạnh: "Vậy càng đáng để ý."`; if (ngOf(p) >= 70 && p.k) { const q = S.qh[p.k] = S.qh[p.k] || { hc: 0, th: 0 }; q.th += 3; m += ` Họ đem chuyện báo lên ${FACT(p.k)}.`; } }
    } else if (a.loai === 'chu_y') {
      if (k === 'nhan') { const b = danhVoi(p, lvA); if (b.win) { p.att = Math.max(0, (p.att || 0) - 40); p.hc += 4; if (window.SH) SH.chuY(5); m = `Bạn thắng ${p.ten} trước mặt mọi người. Họ chắp tay kính phục.`; } else { p.att = Math.max(0, (p.att || 0) - 20); const l = Math.min(S.bac, giaQ()); S.bac -= l; m = `Bạn thua ${p.ten}, mất mặt và ${l} bạc tiền thuốc.`; } }
      else if (k === 'nhun') { const c = Math.min(S.bac, giaQ() * CF.nhun); S.bac -= c; p.att = Math.max(0, (p.att || 0) - 25); m = `Bạn biếu ${c} bạc, ${p.ten} hả hê bỏ đi.`; }
      else { p.att = Math.max(0, (p.att || 0) - 10); p.hc -= 3; m = `Bạn bỏ đi. ${p.ten} cười to sau lưng.`; }
    } else if (a.loai === 'thu') {
      const lo = matDoi(p);
      if (k === 'xin_loi' && S.bac >= giaQ() * CF.hoaGiai) { S.bac -= giaQ() * CF.hoaGiai; p.th = Math.max(0, p.th - 15); p.hc += 3; p.han = 0; m = `Bạn xin lỗi và bồi thường. ${p.ten} nguôi giận.`; }
      else if (k === 'chay' && rnd() < CF.thoat) { p.han = (p.han || 0) + 1; m = 'Bạn chạy thoát trong gang tấc. Chuyện này chưa xong.'; }
      else { const b = lo ? danhVoi(p, lvA) : (window.gaySu || battle)('vua', 'kẻ được thuê', lvA); p.han = (p.han || 0) + 1; if (b.win) { if (lo) { p.bt = 4; p.th += 5; } m = lo ? `Bạn đánh ngã ${p.ten}. Họ chưa hết hận.` : 'Bạn đánh lui kẻ phục kích, nhưng kẻ đứng sau sẽ thuê người mạnh hơn.'; } else { const l = thuaMat(0.3); m = `Bạn thua, mất ${l} bạc.`; } }
    }
    log(m, 'b'); { S.npc = p.id; S.npcMsg = esc(m); render(); }
  };

  // ---------- hằng ngày ----------
  AY.ngay = () => {
    if (!S.hero) return; AY.bom();
    NPCS.forEach(p => { if (p.vo) return; if (p.tm != null) { p.covX = (p.covX || 0) + p.tm; delete p.tm; } if (p.ng != null) { p.susX = (p.susX || 0) + p.ng; delete p.ng; } });   // save cũ: tm/ng → covX/susX
    // G5.2: tu vi tăng nhanh → he/chu_y.js (CY tienNhanh, A#34)
    if (S.ay) { if (S.ngay > S.ay.ngay) { log('Bạn né mặt, chuyện không giải quyết được.', 'm'); AY.giai(S.ay.opts.some(o => o.id === 'chay') ? 'chay' : 'tu_choi'); } return; }
    if (window.TG && TG.ngam && window.SH && (SH.HUONG.find(h => h.id === S.huong) || {}).khongNguoi) return;   // mô phỏng hướng bí cảnh: không ai tìm tới
    const c = AY.chon(); if (c) AY.mo(c);
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); AY.ngay(); return; } for (let i = 0; i < n; i++) { nq(1, nosim); AY.ngay(); } };
  // nói chuyện / biếu quà → quen mặt hơn (người quen càng nhìn ra bạn đang tiến nhanh)
  const na = window.npcAct; window.npcAct = npcAct = function (id, a) {
    if (typeof a === 'string' && a.indexOf('ay:') === 0) return AY.giai(a.slice(3));
    const p = NPCS[id]; if (p && (a === 'chuyen' || a === 'qua')) p.gap = (p.gap || 0) + 1;
    return na.apply(this, arguments);
  };
  // kẻ tìm tới đứng ngay chỗ bạn trong ngày hôm đó
  if (window.npcLoc) { const nl = window.npcLoc; window.npcLoc = function (p) { const a = p && p.ay_loc; if (a && a.ngay === S.ngay && a.node === p.node) return a.loc; return nl.apply(this, arguments); }; }
  bocDP(); AY.bom();
  if (window.DEMO) DEMO.npcAct = npcAct;
})();
