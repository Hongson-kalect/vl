/* G5.1 — CHÚ Ý THEO TỪNG NPC + THU LIỄM (thay dần he/an_y.js). MỌI SỐ LÀ TẠM, gom ở CY.CF.
   Nguồn: A#33 (V35 attend / attDecay), A#35 (V45 breakAttention: người quen thèm muốn / nghi ngờ), A#45–46 (V45 thu liễm, người nhìn thấu),
   chốt người dùng 2026-11-27:
   - Số đột phá theo kế hoạch: sang đại cảnh giới +18, tiểu +7; công pháp lên tầng +2,2/tầng; dồn dập trong 12 ngày ×(1+0,35×số bước trước, tối đa 4) ⇒ ×2,4.
   - THU LIỄM: không ai biết, trừ người NHÌN THẤU đứng cùng nút (tinh mắt / âm hiểm cảnh giới gần bạn, hoặc cao hơn bạn một đại cảnh giới — seesTrue V45).
   - KHÔNG thu liễm: cùng nút ×1; nút kề: quen ×0,7, lạ ×0,4. Người quen ở XA không biết — chỉ biết khi TIẾP XÚC LẠI (gặp ở cùng nút, thấy bạn đã mạnh hơn
     lần trước họ biết, p.bn) hoặc nghe TIN LAN (sang đại cảnh giới thành tin thế giới, he/tin_lan.js: ai nghe được thì chú ý theo quen ×0,7 / lạ ×0,4).
   - Tính cách nhân hệ số (ATT_GAIN, tối đa ×2) và độ dai khi phai (ATT_SLOW): hệ số mũ theo trọng số tag p.tag_w (chính 1, phụ 0,45).
   - Phai mỗi ngày: 0,9 × độ dai / (1 + chú ý/25).
   Giá trị trên NPC: p.att (0–100; thay p.cy cũ), p.bn (nấc của bạn mà họ biết), p.covX / p.susX (thèm muốn / nghi ngờ cộng thêm — G5.3 dùng).
   Trạng thái: S.the_hien (-1 thu liễm / 0 bình thường; phát lực, uy áp ở G6), S.cy = { log: [{d, a}], tang }. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const CY = window.CY = {};
  const CF = CY.CF = {
    dai: 18, tieu: 7, tang: 2.2,                                   // A#33
    gan: 1, quen: 0.7, la: 0.4,                                    // A#33 (sơn trại ×0,15 của bản cũ: demo chưa có phe sơn trại riêng)
    rush: 0.35, rushMax: 4, rushNgay: 12,                          // A#33 dồn dập
    gain: { tinh_mat: 1.5, hay_ghet: 1.2, tham: 1.2, hieu_thang: 1.3, ai_ky: 1.3, am_hiem: 1.2, nhan_tu: 0.8, da_nghi: 0.8, nong_nay: 0.9 }, gainMax: 2,
    slow: { hay_ghet: 0.5, tinh_mat: 0.55, tham: 0.6, hieu_thang: 0.6, am_hiem: 0.55, ai_ky: 0.65, nong_nay: 1.6, da_nghi: 1.5, khinh_nguoi: 1.4, hao_phong: 1.3 },
    slowMin: 0.25, slowMax: 2.5, phai: 0.9, phaiChia: 25,
    quenNg: 3,            // tạm: độ quen (S.quen, G2.5) từ mức này = "quen" (bản cũ: đã gặp / hảo cảm ≥ 25)
    quenX: 6, hcX: 25,    // tạm: "đã gặp ≥ 2 lần" (6 ≈ 2 lần trò chuyện) hoặc hảo cảm ≥ 25 → đột phá làm họ thèm muốn / nghi ngờ (A#35, V45)
    covX: { dai: 12, tieu: 5 }, susX: { dai: 8, tieu: 3 }, covT: ['tham', 'co_hoi', 'ai_ky', 'tinh_mat'],
    // the_gioi/78 (duyệt L1–L7, 2026-11-27)
    thu: { tang: 0, tieu: 0, dai: 0.25, surge: 0.25, lo: 1 },   // L2: thu liễm che theo cỡ động tĩnh (người nhìn thấu cùng nút vẫn thấy hết)
    tuThu: 0.8,                     // L1: tu luyện / hấp thụ / luyện công pháp khi thu liễm
    nghiChe: 0.5, nghiCheMax: 60,   // L4: người quen cùng nút mỗi ngày nghi thêm 0,5 × số nấc che × (1 + tinh mắt/đa nghi), trần 60
    loNacDai: 4, lo: { co: 5, gap: 3, min: 3, max: 40, notice: 3, tinNong: 0.08 },   // L5 revealPower V45: 5 × (0,5 + 3 × khoảng che tính theo đại cảnh giới ≈ nấc/4)
    caoNhan: 0.2,   // chốt 2026-11-27 (đề xuất 4): người hơn bạn ≥ thauDai đại cảnh giới nhìn thấu nhưng ít để tâm — chú ý ×0,2 (tạm)
    thauNac: 2, thauDai: 2,   // tạm: cao hơn bạn ≥ 2 đại cảnh giới thì nhìn thấu (V45: ≥ 3 trên thang 7 cảnh giới; +1 đại thì hầu hết NPC quanh người mới đều nhìn thấu — đo 2026-11-27)
              // tạm: tinh mắt / âm hiểm có nấc ≥ nấc bạn − 2 thì nhìn thấu (V45: rk ≥ rk bạn − 1, thang 7 cảnh giới)
    tinNong: 0.08,        // tạm: độ nóng tin "sang đại cảnh giới"
    // G6.1 (A#45–48, V36/V45): 4 mức thể hiện −1 thu liễm / 0 bình thường / 1 phát lực / 2 uy áp
    the: { chuY: 0.3, nenNgay: 0.35, luong: 0.07, tieuHao: 1, thuaHc: 5,   // tieuHao: chốt 2026-11-27 — phát lực chỉ ảnh hưởng quan hệ bên ngoài, không ảnh hưởng tu luyện (bỏ ×1,1 của V45)
     
      menace: { nhat: 25, tren: 8, trenMax: 24, duoi: 4, duoiMax: 12, nong: 10, phat: 10, phatMax: 24, manhHon: 0.4 },
      troi: { hu_vinh: 0.15, tinh_mat: -0.15, hieu_thang: -0.2, ai_ky: -0.2, khinh_nguoi: -0.15, hay_ghet: -0.15 },   // hảo cảm/ngày × mức; chốt 2026-11-27: phát lực sinh thù hận với kẻ hiếu thắng, ái kỷ, khinh người, hay ghét (tạm)
      khieu: 10 },   // phát lực: ngưỡng chú ý để NPC khiêu chiến giảm 10 × mức (tạm)
    luongThu: 0.93,       // V45 moneyMul 1 + 0,07 × mức thể hiện: thu liễm thì người ta trả công kém hơn
    // G5.2 (A#34, V43 huntTick): tu vi tăng trong ngày quá 7% lượng cần của nấc → ai thấy cũng chú ý 90 × (phần vượt); trung bình trượt surge
    surgeNg: 0.07, surgeHs: 90, surgeGiu: 0.55,
    // G5.3 (A#36, V44 susOf / covOf). Bạc quy theo dải: số bạc bản cũ × 1,55^(đại−1) (giá mô phỏng hai bản trùng nhau ở đại 1)
    sus: { watch: 0.3, att: 0.25, notice: 0.15, ban: 2, tc: 0.6 }, susT: ['tinh_mat', 'da_nghi', 'am_hiem'],
    cov: { bac0: 120, bacChia: 20, bacMax: 25, doChia: 30, doMax: 15, covet: 0.5, att: 0.15, nen: 0.6, tc: 0.9, greed: 0.4, greedHs: 0.7 }, covT: ['tham', 'co_hoi'],
    gap: 0.05, gapMax: 8, gapQuen: 3,   // "đã gặp n lần" ≈ độ quen / 3 (một lần trò chuyện = 3)
    notice: { dai: 3, tieu: 1 },         // V45 breakAttention: thanh "bị để ý" chung (thu liễm: 0)
    // G5.4 (A#37 heatOf, A#38 pickSponsor V43–V45). huntMul theo xuất thân lấy từ game/data.js bản cuối (thường dân 0,4; hào môn 2,0; khất cái 0,28)
    nong: { affLoc: 25, top: [0.5, 0.3, 0.2], surge: 40, surgeHs: 0.6, bac0: 150, bacChia: 35, bacMax: 18, notice: 0.2, watch: 0.2, covet: 0.15, ngay: 0, ngayMax: 14,   // ngay: 0 — chốt 2026-11-27 (đề xuất 2): bỏ phần +0,5/ngày của ván 30 ngày (demo không hạn ván)
      bao: 8, baoHc: 30 },
    huntMul: { 'Thợ rèn': 0.4, 'Công tử': 2.0, 'Tiểu thư': 2.0, 'Khất cái': 0.28, 'Ăn mày': 0.28 }, huntMulMacDinh: 0.4,
    ke: { T: ['ta_ac', 'am_hiem', 'hay_ghet', 'tham', 'hieu_thang', 'nong_nay', 'khinh_nguoi', 'ai_ky'], prMu: 0.7, prMin: 0.4, prMax: 1.8,
      loc: { host: 0.3, cov: 25, att: 40, sus: 38, thu: -10 },   // chốt 2026-11-27 (đề xuất 1): cần lý do — chú ý ≥ 40 / thèm muốn ≥ 25 / nghi ngờ ≥ 38 / thù (hảo cảm ≤ −10); tính xấu chỉ tăng động cơ
      att: 0.03, sus: 0.015, cov: 0.03, thu: 40, host: 0.5, hc: 45, tin: 200, nguong: 0.15 },
    tinQuen: 2           // tạm: "tin tưởng" bản cũ (0–100) ≈ độ quen × 2
  };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const tw = p => p.tag_w || (p.tinh || []).reduce((o, t) => (o[t] = 1, o), {});
  const tr = (p, ...ts) => { const w = tw(p); return ts.reduce((a, t) => a + (w[t] || 0), 0); };
  CY.tr = tr;
  const heSo = (p, bang) => { const w = tw(p); let f = 1; for (const t in bang) if (w[t]) f *= Math.pow(bang[t], w[t]); return f; };
  const dam = () => S.cy || (S.cy = { log: [], tang: null });
  const quen = p => (window.TCG ? TCG.doQuen(p) : 0) >= CF.quenNg || (p.hc || 0) >= CF.hcX;
  const quenX = p => (window.TCG ? TCG.doQuen(p) : 0) >= CF.quenX || (p.hc || 0) >= CF.hcX;
  const SC_cung = p => window.SC ? SC.cung(p) : p.node === S.node;   // cùng nơi với bạn (sổ chỗ khi mô phỏng tháng)
  const ke = n => !!(ADJ[S.node] && ADJ[S.node][n]);
  CY.an = () => S.the_hien === -1;
  CY.thau = p => ((tr(p, 'tinh_mat', 'am_hiem') > 0) && (p.nac || 1) >= S.nac - CF.thauNac) || dai(p.nac || 1) >= dai(S.nac) + CF.thauDai;   // seesTrue (V45)
  // hệ số "thấy được" của p với bạn lúc này: 0 = không biết
  // loai: tang / tieu / dai / surge / lo — L2: thu liễm che theo cỡ động tĩnh; ep = bỏ qua thu liễm (lộ thực lực)
  CY.rel = (p, loai, ep) => {
    if (!p || p.vo) return 0;
    const g = SC_cung(p) ? CF.gan : ke(p.node) ? (quen(p) ? CF.quen : CF.la) : 0;   // ở xa: kể cả người quen cũng không biết (chờ tiếp xúc lại / tin lan)
    if (!g || ep || !CY.an()) return g;
    if (SC_cung(p) && CY.thau(p)) return CF.gan;
    return g * (CF.thu[loai] || 0);
  };
  CY.thayRo = p => !CY.an() || (SC_cung(p) && CY.thau(p));   // thấy rõ cảnh giới (cập nhật p.bn)
  CY.loNac = () => { if (S.lo == null || !CY.an()) S.lo = S.nac; return Math.min(S.lo, S.nac); };   // L3: cảnh giới thể hiện
  const them = (p, v) => { p.att = Math.round(cl((p.att || 0) + v, 0, 100) * 100) / 100; };
  const tg = p => Math.min(CF.gainMax, heSo(p, CF.gain)) * (dai(p.nac || 1) >= dai(S.nac) + CF.thauDai ? CF.caoNhan : 1);

  // một bước tăng tiến (đột phá / lên tầng): amount theo A#33, nhân dồn dập
  CY.ghi = (amount, loai) => {
    const c = dam(); c.log = (c.log || []).filter(x => S.ngay - x.d <= CF.rushNgay); const recent = c.log.length; c.log.push({ d: S.ngay, a: amount, k: loai });
    const rush = (1 + CF.rush * Math.min(CF.rushMax, recent)) * (1 + CF.the.chuY * Math.max(0, CY.eff())); let k = 0;   // G6.1: phát lực ×1,3 / uy áp ×1,6
    NPCS.forEach(p => {
      const r = CY.rel(p, loai); if (!r) return;
      them(p, amount * rush * r * tg(p)); k++;
      if ((loai === 'dai' || loai === 'tieu') && CY.thayRo(p)) {
        p.bn = S.nac;
        if (quenX(p)) { const f = 0.5 + tr(p, ...CF.covT); p.covX = (p.covX || 0) + CF.covX[loai] * f; p.susX = (p.susX || 0) + CF.susX[loai] * f; }   // A#35 V45: người quen nhận ra
      }
    });
    return k;
  };
  // chú ý nền (plain, A#33): không tính là một bước dồn dập, không cập nhật p.bn
  CY.nen = (amount, loai, ep) => { let k = 0; if (!(amount > 0)) return 0; NPCS.forEach(p => { const r = CY.rel(p, loai || 'surge', ep); if (!r) return; them(p, amount * r * tg(p)); k++; if (ep) p.bn = S.nac; }); return k; };
  // G5.2 — tiến độ cảnh giới dạng số thực: nấc + tu vi / lượng cần của nấc kế (công pháp lên tầng không tính)
  CY.tienDo = () => S.nac + (window.DP && S.dp && DP.can ? Math.min(1, (S.dp.td || 0) / Math.max(1, DP.can(S.nac + 1))) : 0);
  const tienNhanh = () => {
    const c = dam(), P = CY.tienDo();
    const g = c.P == null ? 0 : Math.max(0, P - c.P); c.P = P;
    c.surge = Math.round((CF.surgeGiu * (c.surge || 0) + (1 - CF.surgeGiu) * g * (CY.an() ? CF.thu.surge : 1)) * 1e4) / 1e4; c.g = Math.round(g * 1e4) / 1e4;   // L2: thu liễm còn 25% vào độ nóng
    if (g > CF.surgeNg) { const k = CY.nen(CF.surgeHs * (g - CF.surgeNg)); c.nhanh = (c.nhanh || 0) + 1; if (k && !CY.an() && !(window.TG && TG.ngam)) log('Tu vi của bạn nhích lên nhanh đến lạ, người quanh đây để ý.', 'm'); }
  };
  // ---------- G5.3 nghi ngờ / thèm muốn tính tại chỗ ----------
  const dải = () => Math.pow(window.MP && MP.CF ? MP.CF.phiMu : 1.55, dai(S.nac) - 1);
  const gap = p => 1 + CF.gap * Math.min(CF.gapMax, (window.TCG ? TCG.doQuen(p) : 0) / CF.gapQuen);
  CY.manh = p => (window.NV && NV.boi ? NV.boi(p.nac || 1) / NV.boi(S.nac) : Math.pow(1.25, (p.nac || 1) - S.nac));   // powerRatio: >1 NPC mạnh hơn bạn
  // biết bạn (thấy được của cải, lời đồn quanh bạn): đang ở cùng nút / nút kề, đã quen, hoặc từng thấy bạn (p.bn). Người ở xa chưa từng biết thì chỉ còn phần cộng riêng (susX / covX)
  CY.biet = p => SC_cung(p) || ke(p.node) || p.bn != null || quen(p);
  CY.sus = p => {   // nghi ngờ: bạn biết quá nhiều, làm gì cũng đúng lúc
    const C = CF.sus, b = CY.biet(p) ? 1 : 0, v = b * (C.watch * (S.chu_y || 0) + C.notice * (dam().notice || 0) + C.ban * (S.ban_tin || []).filter(d => S.ngay - d <= 6).length) + C.att * (p.att || 0) + (p.susX || 0);
    return cl(v * (1 + C.tc * tr(p, ...CF.susT)) * gap(p), 0, 100);
  };
  CY.giauCo = () => {   // phần của cải (bạc + đồ trong túi) đã quy theo dải
    const C = CF.cov, k = dải(); let d = 0; for (const t in (S.tui || {})) d += (window.SH && SH.gtri ? SH.gtri(t) || 0 : 0) * S.tui[t];
    return cl((S.bac - C.bac0 * k) / (C.bacChia * k), 0, C.bacMax) + cl(d / (C.doChia * k), 0, C.doMax);
  };
  CY.cov = p => {   // thèm muốn: bạn giàu, có đồ quý, yếu hơn mình mà mình lại tham
    // Lưu ý: code bản cũ nhân 1/powerRatio (NPC mạnh hơn lại ít thèm muốn) — ngược chú thích của chính nó và A#36 "giảm nếu người chơi mạnh hơn"; ở đây theo ý thiết kế.
    const C = CF.cov, w = (CY.biet(p) ? CY.giauCo() + C.covet * (S.them || 0) : 0) + (p.covX || 0);
    return cl((w + C.att * (p.att || 0)) * (C.nen + C.tc * tr(p, ...CF.covT) + C.greedHs * (p.greed != null ? p.greed : C.greed)) * cl(CY.manh(p), 0.6, 1.5) * gap(p), 0, 100);
  };
  // ---------- G5.4 độ nóng + kẻ đứng sau ----------
  CY.aff = p => (p.hc || 0) - (p.th || 0);   // hảo cảm bản cũ (−100..100) ≈ hảo cảm − thù hận
  const baoDau = () => NPCS.some(p => !p.vo && p.node === S.node && (p.tp === 'quan_lai' || p.tp === 'quan_nhan') && (p.hc || 0) >= CF.nong.baoHc);   // bổ đầu quý bạn
  CY.nong = () => {   // heatOf
    const C = CF.nong, top = [];
    NPCS.forEach(p => { if (p.vo || !(p.att > 0) || (p.giam || 0) > S.ngay || CY.aff(p) > C.affLoc) return; top.push(p.att * (0.5 + 0.5 * cl((20 - CY.aff(p)) / 60, 0, 1.5))); });
    top.sort((a, b) => b - a); const att = C.top.reduce((a, w, i) => a + w * (top[i] || 0), 0), c = dam(), k = dải();
    const surge = C.surge * Math.max(0, (c.surge || 0) / CF.surgeNg - 1), rich = cl((S.bac - C.bac0 * k) / (C.bacChia * k), 0, C.bacMax);
    return Math.round(cl(att + C.surgeHs * surge + rich + C.notice * (c.notice || 0) + C.watch * (S.chu_y || 0) + C.covet * (S.them || 0) + Math.min(C.ngayMax, (S.ngay - (S.ngay0 || 1)) * C.ngay) - (baoDau() ? C.bao : 0), 0, 100) * 10) / 10;
  };
  CY.huntMul = () => CF.huntMul[S.vai] != null ? CF.huntMul[S.vai] : CF.huntMulMacDinh;
  // pickSponsor: kẻ có ác ý (chú ý, nghi ngờ, thèm muốn, thù, tính xấu) trừ kiềm chế (hảo cảm, tin tưởng) × tỉ số sức mạnh. Chỉ người biết bạn.
  CY.dongCo = p => {
    const K = CF.ke; if (p.vo || p.chet || (p.bt || 0) > 0 || (p.giam || 0) > S.ngay) return 0;
    if (window.MD && !MD.vung(p)) return 0;   // đạo tâm < 30: không đủ gan làm kẻ đứng sau (pickSponsor V43)
    if (!(CY.biet(p) || p.att > 0 || (p.th || 0) > 0)) return 0;
    const host = tr(p, ...K.T), sus = CY.sus(p), cov = CY.cov(p), att = p.att || 0, aff = CY.aff(p), ne = Math.max(0, CY.menace(p));   // G6.1: nể sợ chỉ làm dịu (bản cũ menace/affH là code chết; âm không sinh ác ý — đo 2026-11-27)
    if (cov < K.loc.cov && att < K.loc.att && sus < K.loc.sus && aff > K.loc.thu) return 0;   // bản cũ: host < 0,3 && cov < 25 && att < 40 (tính xấu đủ làm động cơ) — đo 2026-11-27: chết vô cớ
    const drive = att * K.att + sus * K.sus + cov * K.cov + Math.max(0, -aff) / K.thu + host * K.host;
    const kiem = (Math.max(0, aff) + ne) / K.hc + Math.min(100, (window.TCG ? TCG.doQuen(p) : 0) * CF.tinQuen) / K.tin;
    if (drive - kiem < K.nguong) return 0;
    return (drive - kiem) * cl(Math.pow(CY.manh(p), K.prMu), K.prMin, K.prMax);
  };
  CY.chonKe = r => {
    const c = []; let t = 0; NPCS.forEach(p => { const w = CY.dongCo(p); if (w > 0) { c.push([p.id, w]); t += w; } });
    if (!c.length) return null; let x = (r != null ? r : (typeof rK === 'function' ? rK('cy', 'sp', S.ngay) : Math.random())) * t;
    for (const [id, w] of c) { if (x < w) return id; x -= w; } return c[0][0];
  };
  CY.dsKe = (n = 6) => NPCS.map(p => ({ id: p.id, ten: p.ten, nac: p.nac, w: Math.round(CY.dongCo(p) * 100) / 100, att: Math.round(p.att || 0), sus: Math.round(CY.sus(p)), cov: Math.round(CY.cov(p)), aff: CY.aff(p), tinh: (p.tinh || []).join(',') })).filter(x => x.w > 0).sort((a, b) => b.w - a.w).slice(0, n);
  // đột phá từ nấc n0 lên S.nac (mọi đường: DP.thu, hấp thụ, thưởng mô phỏng) — gọi qua AY.dotPha
  CY.dotPha = n0 => {
    if (!S.hero || !(S.nac > n0)) return;
    let k = 0; for (let n = n0 + 1; n <= S.nac; n++) { const d = dai(n) !== dai(n - 1); k += CY.ghi(d ? CF.dai : CF.tieu, d ? 'dai' : 'tieu'); dam().notice = cl((dam().notice || 0) + CF.notice[d ? 'dai' : 'tieu'] * (CY.an() ? CF.thu[d ? 'dai' : 'tieu'] : 1), 0, 100); }
    CY.loNac();
    if (dai(S.nac) !== dai(n0) && !CY.an() && window.TL) {   // sang đại cảnh giới: thành tin thế giới, lan theo người
      const nhan = window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac;
      const id = TL.tao({ t: `${S.ten || S.vai || 'Một người lạ'} ở ${(NODE[S.node] || {}).ten || S.node} vừa đột phá lên ${nhan}, khí tức đổi hẳn.`, node: S.node, nong: CF.tinNong, loai: 'nc_dp', ref: S.nac, ncBiet: true });
      const x = S.tin_tg && S.tin_tg[id]; if (x) { x.cyAp = {}; for (const i in x.biet) x.cyAp[i] = 1; NPCS.forEach(p => { if (p.bn === S.nac) x.cyAp[p.id] = 1; }); }
    }
    if (k && CY.an() && dai(S.nac) !== dai(n0) && !(window.TG && TG.ngam)) log('Bạn ép khí tức xuống, chỉ có chút động tĩnh lạ thoáng qua.', 'm');
    if (k && !CY.an() && !(window.TG && TG.ngam)) log(dai(S.nac) !== dai(n0) ? 'Khí tức của bạn đổi hẳn: người quanh đây bắt đầu để mắt tới bạn.' : 'Khí tức của bạn thay đổi, những người tinh ý bắt đầu chú ý.', 'm');
  };
  // tiếp xúc lại: người đã biết bạn, nay gặp ở cùng nút, thấy bạn mạnh hơn lần trước
  const gapLai = () => {
    if (CY.an()) return;
    NPCS.forEach(p => {
      if (p.vo || p.node !== S.node) return;
      if (p.bn == null) { if (quen(p)) p.bn = S.nac; return; }
      if (p.bn >= S.nac) return;
      let a = 0; for (let n = p.bn + 1; n <= S.nac; n++) a += dai(n) !== dai(n - 1) ? CF.dai : CF.tieu;
      them(p, a * CF.gan * tg(p)); p.bn = S.nac;
    });
  };
  // nghe tin lan "người chơi sang đại cảnh giới"
  const ngheTin = () => {
    const L = S.tin_tg; if (!L) return;
    for (const id in L) {
      const x = L[id]; if (x.loai !== 'nc_dp') continue; const ap = x.cyAp || (x.cyAp = {});
      for (const i in x.biet) {
        if (ap[i]) continue; ap[i] = 1; const p = NPCS[i]; if (!p || p.vo) continue;
        if (p.bn != null && p.bn >= x.ref) continue;
        them(p, CF.dai * (quen(p) ? CF.quen : CF.la) * tg(p)); p.bn = Math.max(p.bn || 0, x.ref);
      }
    }
  };
  const phai = () => NPCS.forEach(p => {
    if (p.cy != null) { p.att = Math.max(p.att || 0, p.cy); delete p.cy; }   // save cũ (an_y.js cy → att)
    if (!(p.att > 0)) return;
    const s = cl(heSo(p, CF.slow), CF.slowMin, CF.slowMax);
    for (let i = 0, K = window.TH && TH.K ? TH.K() : 1; i < K && p.att > 0; i++) p.att = Math.max(0, Math.round((p.att - CF.phai * s / (1 + p.att / CF.phaiChia)) * 100) / 100);   // phai theo số ngày gộp (phi tuyến nên lặp K vòng số học)
  });
  // L4: che càng sâu, người quen cùng nút càng nghi
  const nghiChe = () => {
    if (!CY.an()) return; const che = S.nac - CY.loNac(); if (che <= 0) return;
    NPCS.forEach(p => {
      if (p.vo || p.node !== S.node || !quenX(p)) return;
      const c0 = p.susChe || 0, c1 = Math.min(CF.nghiCheMax, c0 + CF.nghiChe * che * (1 + tr(p, 'tinh_mat', 'da_nghi')) * (window.TH && TH.K ? TH.K() : 1));
      if (c1 > c0) { p.susChe = Math.round(c1 * 100) / 100; p.susX = (p.susX || 0) + (c1 - c0); }
    });
  };
  // L5: lộ thực lực (revealPower V45) — cảnh giới thể hiện nhảy lên nấc thật, chú ý theo độ lệch, lan tin nếu lệch qua đại cảnh giới
  CY.lo = why => {
    const lo0 = S.lo == null ? S.nac : Math.min(S.lo, S.nac), che = S.nac - lo0; S.lo = S.nac; if (che <= 0) return 0;
    const L = CF.lo, a = cl(L.co * (0.5 + L.gap * che / CF.loNacDai), L.min, L.max), k = CY.nen(a, 'lo', true);
    dam().notice = cl((dam().notice || 0) + L.notice, 0, 100);
    if (dai(S.nac) !== dai(lo0) && window.TL) {
      const id = TL.tao({ t: `${S.ten || S.vai || 'Một người lạ'} ở ${(NODE[S.node] || {}).ten || S.node} lộ thực lực thật (${why}): hoá ra đã là ${window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac}.`, node: S.node, nong: L.tinNong, loai: 'nc_dp', ref: S.nac, ncBiet: true });
      const x = S.tin_tg && S.tin_tg[id]; if (x) { x.cyAp = {}; for (const i in x.biet) x.cyAp[i] = 1; }
    }
    if (!(window.TG && TG.ngam)) log(`Thực lực của bạn bị lộ (${why}): người ta nhận ra bạn đã là ${window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac}, mạnh hơn vẻ ngoài ${che} nấc.`, 'b');
    return k;
  };
  // L1: thu liễm làm tu luyện / hấp thụ / lĩnh hội chậm lại
  const bocTu = () => {
    if (window.DP && DP.tuBuoi && !DP._cyTu) { DP._cyTu = true; const t0 = DP.tuBuoi; DP.tuBuoi = function (nac, ai) { return t0.apply(this, arguments) * (ai === S && CY.an() ? CF.tuThu : 1); }; }
    if (window.HT && HT.tocHoc && !HT._cyTu) { HT._cyTu = true; const h0 = HT.tocHoc; HT.tocHoc = function () { return h0.apply(this, arguments) * (CY.an() ? CF.tuThu : 1); }; }
  };
  // G6.1: phát lực / uy áp mỗi ngày — chú ý nền 0,35 × mức (A#33), thái độ trôi theo tính cách (traitDrift V45: hư vinh thích, tinh mắt khó chịu)
  const theNgay = () => {
    const e = CY.eff(); if (e <= 0) return; const K = window.TH && TH.K ? TH.K() : 1; CY.nen(CF.the.nenNgay * e * K, 'lo');
    NPCS.forEach(p => { if (p.vo || p.chet || !CY.rel(p, 'lo')) return; const w = tw(p); for (const t in CF.the.troi) if (w[t]) p.hc = Math.round(((p.hc || 0) + CF.the.troi[t] * e * w[t] * K) * 100) / 100; });
  };
  CY.ngay = () => { if (!S.hero) return; bocTu(); bocTieuHao(); tienNhanh(); ngheTin(); gapLai(); nghiChe(); theNgay(); phai(); CY.loNac(); };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); CY.ngay(); return; } for (let i = 0; i < n; i++) { nq(1, nosim); CY.ngay(); } };

  // công pháp lên tầng: +2,2 mỗi tầng (A#33)
  if (window.KN && KN.tu && !KN._cy) {
    KN._cy = true; const o = KN.tu;
    KN.tu = function (id) { const s = S.kn && S.kn[id], t0 = s ? s.tang : 0; if (CY.an() && typeof arguments[1] === 'number') arguments[1] *= CF.tuThu; const r = o.apply(this, arguments); const d = s ? s.tang - t0 : 0; for (let i = 0; i < d; i++) CY.ghi(CF.tang, 'tang'); return r; };
  }

  // ---------- G6.1 mức thể hiện ----------
  CY.eff = () => Math.max(-1, Math.min(2, S.the_hien || 0));
  CY.TEN = { '-1': 'Thu liễm', 0: 'Bình thường', 1: 'Phát lực', 2: 'Uy áp' };
  // nấc người p thấy ở bạn (perceivedBy V45)
  CY.thayNac = p => CY.thau(p) ? S.nac : Math.max(CY.loNac(), p.bn != null ? Math.min(p.bn, S.nac) : 0);
  // nể sợ (menace V45): dương = NPC dịu đi, âm = hung hăng hơn. Thang cảnh giới cũ (7) ≈ đại cảnh giới demo
  CY.menace = p => {
    const M = CF.the.menace, P = dai(CY.thayNac(p)), R = dai(p.nac || 1); let v = 0;
    if (tr(p, 'nhat_gan') > 0 && P >= R) v += M.nhat;
    else if (P > R) v += Math.min(M.trenMax, M.tren * (P - R));
    else if (P < R && tr(p, 'khinh_nguoi', 'ta_ac', 'hay_ghet') > 0) v -= Math.min(M.duoiMax, M.duoi * (R - P));
    if (tr(p, 'nong_nay') > 0) v -= M.nong;
    const e = CY.eff(); if (e > 0) v += Math.min(M.phatMax, M.phat * e) * (R > dai(S.nac) + 1 ? M.manhHon : 1);
    return v;
  };
  CY.affH = p => CY.aff(p) + Math.max(0, CY.menace(p));   // thái độ khi tính chuyện gây hấn: nể sợ chỉ làm dịu
  CY.datTheHien = d => {
    d = Math.max(-1, Math.min(2, Math.round(d))); const d0 = CY.eff(); if (d === d0) return;
    bocTu(); if (d === -1) CY.loNac(); S.the_hien = d;
    if (d0 === -1 && d >= 0) CY.lo('bỏ thu liễm');
    if (d >= 1) CY.lo('chủ động phát lực');
    if (!(window.TG && TG.ngam)) log(d === -1 ? 'Bạn thu liễm khí tức: tiến bộ nhỏ không ai nhận ra, sang đại cảnh giới chỉ còn chút động tĩnh (người tinh mắt, cao nhân vẫn nhìn thấu). Đổi lại tu luyện chậm hơn, công việc trả theo cảnh giới người ta thấy, và giấu càng lâu người quen càng nghi.'
      : d === 0 ? 'Bạn trở lại bình thường, không cố che giấu cũng không phô bày.'
      : `Bạn ${d === 1 ? 'phát lực' : 'toát ra uy áp'}: khí thế ép người. Người yếu hơn nể sợ, công việc trả hậu hơn, dọa lui dễ hơn; đổi lại ai cũng để ý bạn hơn, tốn sức hơn, kẻ thuê người hại bạn cũng thuê người mạnh hơn.`, 'm');
  };
  // G6.1: phát lực / uy áp tiêu hao tâm lực, thể lực ×1,1 (A#48) — bọc các hành động địa điểm
  const bocTieuHao = () => {
    if (typeof DD_ACT === 'undefined') return;
    DD_ACT.forEach(a => {
      if (!a || !a.run || a.run._cyTH) return; const r0 = a.run;
      a.run = function () { const tam0 = S.tam, r = r0.apply(this, arguments); if (CY.eff() > 0) { const k = CF.the.tieuHao - 1; if (S.tam < tam0) S.tam = Math.max(0, S.tam - (tam0 - S.tam) * k); } return r; };
      a.run._cyTH = true;
    });
  };
  // ---------- thu liễm ----------
  CY.thuLiem = on => CY.datTheHien(on ? -1 : 0);
  CY._thuLiemCu = on => {
    bocTu(); if (on) CY.loNac(); S.the_hien = on ? -1 : 0;
    if (!on) CY.lo('bỏ thu liễm');   // L5: thôi che thì khí tức thật lộ ra
    if (!(window.TG && TG.ngam)) log(on ? 'Bạn thu liễm khí tức: tiến bộ nhỏ không ai nhận ra, sang đại cảnh giới chỉ còn chút động tĩnh (người tinh mắt, cao nhân vẫn nhìn thấu). Đổi lại tu luyện chậm hơn, công việc trả theo cảnh giới người ta thấy, và giấu càng lâu người quen càng nghi.' : 'Bạn trở lại bình thường, không cố che giấu cũng không phô bày.', 'm');
  };
  CY.luong = () => 1 + CF.the.luong * CY.eff();   // moneyMul V45: thu liễm 0,93 · phát lực 1,07 · uy áp 1,14
  bocTu();
  // L5: giao thủ toàn lực (không bật thu liễm trong trận) khi đang thu liễm → lộ
  if (typeof battle === 'function' && !window._cyBattle) {
    window._cyBattle = true; const b0 = window.battle;
    window.battle = function (kho, ten, lv, o) { const r = b0.apply(this, arguments); if (CY.an() && !(o && o.npc != null) && !(o && o.loai && o.loai !== 'nguoi')) CY.lo('giao thủ toàn lực với ' + ten); if (r && !r.win && CY.eff() >= 1 && o && o.npc != null && NPCS[o.npc]) NPCS[o.npc].hc = (NPCS[o.npc].hc || 0) - CF.the.thuaHc; return r; };   // G6.1: phát lực mà thua thì mất mặt
  }
  CY.nhan = () => CY.TEN[CY.eff()];
  // tổng hợp đo / gỡ lỗi
  CY.top = (n = 8, k = 'att') => NPCS.filter(p => !p.vo).map(p => ({ id: p.id, ten: p.ten, node: p.node, nac: p.nac, att: Math.round((p.att || 0) * 10) / 10, bn: p.bn, sus: Math.round(CY.sus(p)), cov: Math.round(CY.cov(p)) })).filter(x => x[k] > 0).sort((a, b) => b[k] - a[k]).slice(0, n);
})();
