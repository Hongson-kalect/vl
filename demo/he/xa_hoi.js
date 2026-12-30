/* G9.3 NPC gây chuyện với nhau (A#59 socAct V38/V40/V41, A#63 theftReaction V44, A#64 policeCheck V39; bản cũ game/engine.js). Số tạm ở XH.CF.
   Mỗi lần hai NPC gặp nhau (QH.ngay, G9.1a) mỗi chiều xét một việc theo quan hệ cặp S.bond (a hảo cảm, h thù, f độ quen) + tính cách:
     trộm rương (h ≥ 25, tham / cơ hội) · âm mưu ám sát (h ≥ 68, tà ác / âm hiểm; ra tay sau 2 ngày) · thách đấu (h ≥ 36, nóng nảy / hiếu thắng / khinh người,
     cảnh giới kề) · hãm hại bằng lời (h ≥ 40, âm hiểm / hay ghét / cơ hội / ái kỷ) · chế giễu (h ≥ 20, khinh người / hay ghét) · tranh chấp nhờ người chơi phân xử ·
     hoà giải (nhân từ / trọng nghĩa / chính trực) · giúp lúc túng (a ≥ 45) · tỉ thí thân thiện · kết nghĩa (a ≥ 80 / 70).
   Chưa đủ quen (f < 3) thì không ra tay (V39). Thù địch ≤ 1 vụ / 2 ngày / nơi (bản cũ: toàn thành). Mỗi cặp cách 4 ngày.
   Thù h ≥ 60: 10%/ngày tìm tới chỗ đối phương (nếu ≤ 2 bước) rồi xét như gặp.
   Chết: kẻ giết lấy 60% bạc, người thân / bạn bè nạn nhân thù kẻ giết (+45, gia đình ×1,5). Người đứng đầu / quan chức / trưởng thôn không chết vì NPC khác (vital).
   Nha môn (A#64): bắt khi phát hiện — trộm / thách đấu 2 ngày, mưu hại 5, giết 8, phạt 30% bạc; dễ phát hiện hơn nơi đông người và có quan lại / quân nhân
     (demo không có chỉ số trật tự thành); quan lại / quân nhân miễn. Bị giam (p.giam) thì không hành động, không đi lại.
   Người chơi dính vào (A#60 witness): biết trước âm mưu ám sát (báo nạn nhân / báo quan / ngầm giúp kẻ mưu / mặc kệ), người quen mất trộm nhờ dò
     (dò la / an ủi / mặc kệ), hai người quen nhờ phân xử (bênh bên này / bên kia / hoà giải / mặc kệ). Qua S.ay loai 'tim' (G9.2). */
(function () {
  if (typeof S === 'undefined' || !window.QH) return;
  const CF = {
    cachCap: 4, cachThu: 2, fMin: 3,
    trom: { h: 25, tung: 0.6, bac: 30, xs: 0.1, gop: 0.7 /* gộp tháng: bù việc trộm không bị hạn mức 2 ngày chặn (tạm, đo) */, lay: 0.3, nghi: 0.6, batThu: 30, nghiThu: 28 },
    muu: { h: 68, xs: 0.12, sau: 30, giet: 0.55, phan: 0.35, thuongB: 6, thuongA: 5 },
    thach: { h: 36, xs: 0.3, ke: 1, chet: 0.05, thuong: 3, hThua: 12, hThang: -8 },
    ham: { h: 40, xs: 0.3, aGiam: 8, nguoi: 40 }, che: { h: 20, xs: 0.09, dt: 6 },
    tranh: { h: [35, 62], xs: 0.12, cach: 5, hc: 15 },
    hoa: { h: [30, 60], xs: 0.1, giam: [18, 14] }, giup: { a: 35, h: 25, xs: 0.08, bac: [12, 32] }, tiThi: { xs: 0.1, buoi: 0.25, gio: 2, la: 0.2, lai: 3, buc: 0.2 },
    ganh: { them: 35, nguoi: 4, dau: 25, xs: 0.5, tap: 1.5, thu: 80, thuH: 10, bot: 30 }, ketNghia: { a: [80, 70], xs: 0.2 },
    tim: { h: 60, xs: 0.1, hop: 2 }, tag: 0.45, dtMin: 35,
    cn: { muu: 170, thachVui: 60, thachNgai: 40, ham: 45, che: 38, cheVui: 40 },   /* nhóm 4: độ lớn (bạc quy đổi) của lương tâm / thú vui trong CN (tạm) */
    giet: { lay: 0.6, thuThan: 45, giaDinh: 1.5 },
    hauTrom: { phatHien: 0.6, taiPham: 1.5, giamTran: 12, xsAn: 0.8, nghiAn: 0.15, hoXs: 2, thuTha: 15, sanTrom: 25, sanMax: 60, xoaAn: 36 },   // hậu quả trộm (128 AO; số tạm); tiền án = p.tienAn
    nha: { xs: { trom: 0.3, thach: 0.25, muu: 0.55, giet: 0.85 }, dong: [6, 1.2, 0.8], coQuan: 1, khongQuan: 0.6, ngay: { trom: 90, thach: 30, muu: 60, giet: 90 }, phat: 0.3, phatAn: 0.2, dt: -12 },
    witness: { muuA: 40, muuB: 30, muuXs: 0.75, tromHc: 35, tromXs: 0.6, giupBac: 25, timBac: 10, timXs: 0.7 },
    vital: /(chưởng môn|giáo chủ|bang chủ|tông chủ|môn chủ|gia chủ|trại chủ|huyện lệnh|tri phủ|thành chủ|vương|hoàng|đế|trưởng thôn|tộc trưởng|đại tướng|thống lĩnh)/i
  };
  const XH = window.XH = { CF };
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), r1 = x => Math.round(x * 10) / 10;
  const tw = p => p.tag_w || {}, trS = (p, ...t) => t.reduce((a, x) => a + (tw(p)[x] || 0), 0);
  const dam = () => S.xh || (S.xh = { cd: {}, last: {}, muu: [], n: 0, dem: {} });
  const rr = (...k) => rK('xh9', ...k);
  const bond = (A, B) => QH.cap(A, B);
  const dt = p => window.MD ? MD.dt(p) : 60;
  const dtThem = (p, v) => { if (window.MD) MD.them(p, v); };
  const sm = p => (window.SK ? SK.hsTran(p) : 1) * (window.NGHE ? NGHE.hsVk(p) : 1) * (window.DAN && DAN.hsTran ? DAN.hsTran(p) : 1) * (window.TUH && TUH.heNpc ? TUH.heNpc(p) : 1) * (window.NV ? NV.boi(p.nac || 1) : (p.nac || 1)) * (1 + Object.values(p.pv || {}).reduce((s, v) => s + v, 0)) * (window.NHQ && NHQ.hsTT ? NHQ.hsTT(p) : 1) * (window.TRAN ? TRAN.hsNpc(p) : 1);   // hsNpc: cải mệnh, pháp bảo (tran.js)
  const danh = (A, B, k, bonus) => window.ATG ? rr('d', k, A.id, B.id) < ATG.p(A, B, { mai: bonus > 1 }) : sm(A) * (bonus || 1) * (0.6 + 0.8 * rr('d', k, A.id)) > sm(B) * (0.6 + 0.8 * rr('d', k, B.id));
  // người đứng đầu thế lực = chức cap 1 trong DATA_HE.chuc_vu_tl (dữ liệu, thay regex); `vital` thêm regex cho chức ngoài thế lực (trưởng thôn, huyện lệnh…)
  const CAP1 = {}; (() => { const T = window.DATA_HE && DATA_HE.chuc_vu_tl; if (T) for (const k in T) CAP1[k] = new Set((T[k] || []).filter(x => x.cap === 1).map(x => x.ten)); })();
  const dau = p => !!(p && p.k && CAP1[p.k] && CAP1[p.k].has(p.cv));
  const vital = p => dau(p) || CF.vital.test(p.cv || '');
  const ganNC = p => p.node === S.node;
  const ghi = (m, node) => { if (typeof ghiTin === 'function') ghiTin(m, node); };
  const dem = (k, A, B, node, ex) => { const D = dam().dem; D[k] = (D[k] || 0) + 1; if (window.SU) SU.ghi(k, A, B, node, ex); };
  const giam = p => (p.giam || 0) > S.ngay;

  // ---------- chết ----------
  const chet = (B, A, ly, an) => {   // an = ẩn danh (ám sát không ai biết kẻ ra tay): không lấy của, không sinh thù với kẻ ra tay
    const nodeC = B.node;
    if (A && !an) { const g = Math.round((B.bac || 0) * CF.giet.lay); B.bac = (B.bac || 0) - g; A.bac = (A.bac || 0) + g; }
    if (A && !an) NPCS.forEach(o => { if (o === A || o === B || o.vo || o.chet) return; const r = REL[relKey(o.id, B.id)]; if (!r || r === 'thu' || r === 'xa_la') return;
      const x = bond(o, A); x.h = cl(x.h + CF.giet.thuThan * ((tw(o).thuong_gia_dinh || 0) >= CF.tag ? CF.giet.giaDinh : 1), 0, 100); x.a = Math.max(0, x.a - 30); });
    if (A && window.TA) TA.giet(A, B, ly);   // sát nghiệp, tà tu hút công (kể cả giết kín)
    if (window.KT && KT.choChet) KT.choChet(B); else { B.chet = true; B.node = '__chet__'; }
    /* A5: đạo tâm của kẻ giết trừ MỘT chỗ này (kể cả ám sát kín — là nội tâm): phản đòn tự vệ −3 · đấu sinh tử −5 · có tính toán (ám sát / bắt cóc / đánh úp) −12 · còn lại −10 */
    if (A && A !== B) dtThem(A, /phản đòn/.test(ly || '') ? -3 : /sinh tử/.test(ly || '') ? -5 : /ám sát|bắt cóc|đánh úp/.test(ly || '') ? -12 : -10);
    B.chet_ly = ly; dem('chet', an ? null : A, B, nodeC, ly);
  };
  // ---------- nha môn ----------
  const coQuan = node => NPCS.some(p => !p.vo && !p.chet && p.node === node && (p.tp === 'quan_lai' || p.tp === 'quan_nhan'));
  // tiền án còn tính: cứ xoaAn tháng không tái phạm thì xoá một án
  XH.tienAn = A => Math.max(0, (A.tienAn || 0) - (A.tienAnT == null || !window.TH ? 0 : Math.floor((TH.idx() - A.tienAnT) / CF.hauTrom.xoaAn)));
  XH.bat = (A, loai, node, hsBat) => {
    if (!A || A.chet || A.tp === 'quan_lai' || A.tp === 'quan_nhan' || giam(A)) return false;
    const N = CF.nha, dong = NPCS.filter(p => !p.vo && !p.chet && p.node === node).length >= N.dong[0] ? N.dong[1] : N.dong[2];
    const H = CF.hauTrom, an = XH.tienAn(A), p = cl(N.xs[loai] * dong * (coQuan(node) ? N.coQuan : N.khongQuan) * (hsBat || 1) * (window.CSN ? CSN.heBat(loai, node) : 1) * (loai === 'trom' ? 1 + H.xsAn * an : 1), 0, 0.95); if (rr('bat', A.id, loai) >= p) return false;
    const d = Math.round(N.ngay[loai] * (loai === 'trom' ? Math.min(H.giamTran, 1 + H.taiPham * an) : 1)), ph = Math.round((A.bac || 0) * Math.min(0.9, N.phat + (loai === 'trom' ? N.phatAn * an : 0))); A.giam = S.ngay + d; A.bac = (A.bac || 0) - ph; dtThem(A, N.dt); dem('bat', A, null, node, loai); A.tienAn = an + 1; if (window.TH) A.tienAnT = TH.idx();
    ghi(`${A.ten} bị nha môn bắt giam ${soThang(d)} tháng vì ${{ trom: 'trộm cắp', thach: 'gây rối đánh nhau', muu: 'mưu hại người khác', giet: 'giết người' }[loai]}, bị phạt ${ph} bạc.`, node);
    if ((loai === 'trom' || loai === 'muu') && window.TNP && TNP.tieng) TNP.tieng(A, 'cuop', node);   // án của quan phủ: cả nút biết, mang tiếng bất nhân
    return true;
  };
  // ---------- phản ứng khi bắt quả tang trộm: tấn công / bỏ qua / hô hoán ----------
  const phanUng = (V, T, node) => {
    const pw = sm(V) / Math.max(1, sm(T)), w = {
      cong_kich: 0.2 + 0.9 * trS(V, 'hieu_thang', 'nong_nay', 'ta_ac', 'hay_ghet') + (pw > 1.1 ? 0.5 : -0.3),
      bo_qua: 0.3 + 0.8 * trS(V, 'nhan_tu', 'trong_nghia', 'hao_phong') - 0.5 * trS(V, 'ta_ac', 'hay_ghet'),
      ho_hoan: 0.3 + 0.8 * trS(V, 'da_nghi', 'ai_ky', 'can_cu', 'chinh_truc') + (pw < 0.9 ? 0.5 : 0) + (coQuan(node) ? 0.3 : 0) };
    let s = 0; for (const k in w) { w[k] = Math.max(0.02, w[k]); s += w[k]; } let r = rr('pu', V.id, T.id) * s; for (const k in w) { if (r < w[k]) return k; r -= w[k]; } return 'bo_qua';
  };

  // ---------- các vụ ----------
  XH.trom = (A, B, node, trong) => trom(A, B, node, trong);   // B7f (nha_den.js): khách trộm nhà chủ dùng đúng cơ chế trộm sẵn có
  const trom = (A, B, node, trong) => {   // trong = khách đang ở trong nhà chủ (B7f): không phải đột nhập
    const dan = window.DAN && DAN.tromHo ? DAN.tromHo(A, B) : { p: 0, nghi: 1 };   // 134: mê dược, dịch dung
    const T = CF.trom, H = CF.hauTrom, an = XH.tienAn(A), p = cl(dan.p + 0.55 + 0.1 * ((A.nac || 0) - (B.nac || 0)) - 0.25 * (trS(B, 'tinh_mat', 'da_nghi') > 0.4 ? 1 : 0) + (B.oDau === 'ngoai' && window.NHA && NHA.CF2 ? NHA.CF2.tromNgoai : 0) - (!trong && window.NHA && NHA.CF2 ? ({ tro: NHA.CF2.khoTro, rieng: NHA.CF2.khoTro, diem: NHA.CF2.khoTro, nha: NHA.CF2.khoNha, ke: NHA.CF2.khoNha, nho: NHA.CF2.khoNha })[B.oDau] || 0 : 0), 0.15, 0.85); dem('trom', A, B, node);
    const o = bond(B, A), thu = v => { o.h = cl(o.h + v, 0, 100); }, nho = () => { o.san = Math.min(H.sanMax, (o.san || 0) + H.sanTrom); };   // bị trộm mà biết kẻ nào: nhớ lâu
    const vien = window.NHA && NHA.chan && NHA.chan(A, B, node);
    if (vien) { dtThem(A, -6); thu(T.batThu); ghi(`${vien.ten}, hộ viện nhà ${B.ten}, chặn được ${A.ten} lẻn vào trộm.`, node); XH.bat(A, 'trom', node, H.hoXs); return; }   // nha_h2.js
    if (rr('tr', A.id, B.id) < p) {   // lấy được
      const g = Math.round((window.NHA && NHA.mang ? NHA.mang(B, node) : B.bac || 0) * T.lay); B.bac -= g; A.bac = (A.bac || 0) + g;
      const biet = rr('trp', A.id, B.id) < H.phatHien, nghi = biet && rr('trn', A.id, B.id) < cl((T.nghi + H.nghiAn * an) * dan.nghi, 0, 0.95); if (nghi) { thu(T.nghiThu); nho(); }
      ghi(`${B.ten} mất ${g} bạc, ${nghi ? 'nghi ngờ do ' + A.ten + ' ra tay' : biet ? 'không biết kẻ nào đã lấy' : 'chưa hay biết gì'}.`, node);
      if (biet) { dem('trom_bao_quan'); if (XH.bat(A, 'trom', node, nghi ? 1.5 : 1) && !nghi) { thu(T.nghiThu); nho(); } }   // phát hiện → báo quan; bắt được thì người mất biết kẻ nào
      if (biet && typeof hcEff === 'function' && hcEff(B) >= CF.witness.tromHc && rr('trw', B.id) < CF.witness.tromXs) moNC(B, 'mat_trom', { thief: A.id, loot: g });
    } else {   // bị bắt quả tang: người bị trộm ghi thù và chọn cách xử
      thu(T.batThu); dtThem(A, -8); let t = `${A.ten} định lẻn trộm đồ của ${B.ten} nhưng bị bắt quả tang. `;
      const k = phanUng(B, A, node); if (k !== 'bo_qua') nho();
      if (k === 'bo_qua') { o.h = Math.max(0, o.h - H.thuTha); dem('trom_bo_qua'); t += `${B.ten} lắc đầu, bỏ qua cho lần này.`; if (window.BIET) BIET.su(B, 'cham_soc', 0.5); ghi(t, node); }
      else if (k === 'ho_hoan') { dem('trom_ho_hoan'); dtThem(A, -6); ghi(t + `${B.ten} hô hoán, người quanh đó đổ tới.`, node); if (window.TNP && TNP.tieng) TNP.tieng(A, 'cuop', node); XH.bat(A, 'trom', node, H.hoXs); }
      else { dem('trom_danh'); const w = danh(B, A, 'tr2' + S.ngay), L = w ? A : B; if (window.UL) UL.ghi(A, B); L.bt = Math.max(L.bt || 0, 3); dtThem(L, -5); ghi(t + `${B.ten} lao vào đánh ${A.ten}; ${L.ten} bị thương.`, node); if (window.BIET) BIET.su(B, 'au_da'); }
    }
  };
  const muu = (A, B, node) => {
    if (window.NHO && NHO.amSat) { if (NHO.amSat(A, B, 'tra_thu')) dem('muu', A, B, node); return; }   // U1: một cổng ám sát (NHO); bản dưới chỉ còn khi ?nho=0
    const D = dam(), pl = { id: 'm' + (++D.n), a: A.id, b: B.id, ngay: S.ngay + CF.muu.sau, node, lo: false, giup: false }; D.muu.push(pl); dem('muu', A, B, node);
    const o = bond(B, A); o.h = cl(o.h + 10, 0, 100);
    const W = CF.witness, ha = typeof hcEff === 'function' ? hcEff(A) : 0, hb = typeof hcEff === 'function' ? hcEff(B) : 0;
    if ((ha >= W.muuA || hb >= W.muuB) && rr('mw', pl.id) < W.muuXs) moNC(hb >= W.muuB ? B : A, 'am_muu', { muu: pl.id });
  };
  const raTay = pl => {
    const A = NPCS[pl.a], B = NPCS[pl.b]; if (!A || !B || A.chet || B.chet) return; const node = B.node, M = CF.muu;
    dem('muu_ra_tay', A, B, node);   // chỉ khi âm mưu thật sự nổ mới tính cho quan hệ thế lực (TLQ nghe 'muu_ra_tay', không nghe 'muu' lúc lập kế)
    if (pl.lo) { ghi(`Âm mưu ám sát ${B.ten} của ${A.ten} bị lộ nên đổ bể.`, node); const o = bond(A, B); o.h = Math.max(0, o.h - 12); return; }
    if (giam(A)) return;
    const w = danh(A, B, 'mu' + pl.id, 1.18 * (pl.giup ? 1.3 : 1)); dtThem(A, w ? 6 : -12); dtThem(B, w ? -6 : 3);
    if (w) {
      if (!vital(B) && rr('mk', pl.id) < M.giet) { chet(B, A, `bị ${A.ten} ám sát`); ghi(`${B.ten} bị ${A.ten} ám sát, đã chết.`, node); XH.bat(A, 'giet', node); }
      else { B.bt = Math.max(B.bt || 0, M.thuongB); const o = bond(B, A); o.h = cl(o.h + 20, 0, 100); ghi(`${B.ten} bị ${A.ten} ám toán, trọng thương nhưng giữ được mạng.`, node); XH.bat(A, 'muu', node); }
    } else {
      if (!vital(A) && rr('mk2', pl.id) < M.phan) { chet(A, B, `định ám sát ${B.ten} thì bị phản đòn`); ghi(`${A.ten} định ám sát ${B.ten} nhưng bị phản đòn, bỏ mạng.`, node); }
      else { A.bt = Math.max(A.bt || 0, M.thuongA); ghi(`${A.ten} ám sát ${B.ten} bất thành, bị thương bỏ chạy.`, node); XH.bat(A, 'muu', node); }
    }
  };
  const thach = (A, B, node) => {
    const T = CF.thach, w = danh(A, B, 'th' + S.ngay), W = w ? A : B, L = w ? B : A; dem('thach', A, B, node); if (window.BCP) BCP.thangNpc(W, L); if (window.UL) UL.ghi(A, B); if (window.CHH && CHH.trai) { CHH.trai(L, 'thua_dau'); CHH.trai(W, 'thang_dau'); }
    let t = `${A.ten} khiêu chiến ${B.ten}; ${W.ten} thắng.`;
    if ((tw(A).ta_ac || 0) >= CF.tag && W === A && !vital(L) && rr('tc', A.id, B.id) < T.chet) { chet(L, W, `bị ${W.ten} đánh chết`); t += ` ${L.ten} bị đánh chết.`; }
    else { L.bt = Math.max(L.bt || 0, T.thuong); if (window.CTH && sm(W) >= 1.4 * sm(L)) CTH.thuong(L, 0.15); t += ` ${L.ten} bị thương.`; }
    dtThem(L, -10); dtThem(W, 4); const o = bond(L, W); o.h = cl(o.h + T.hThua, 0, 100); const o2 = bond(W, L); o2.h = Math.max(0, o2.h + T.hThang);
    if ((tw(L).mo_cuong || 0) >= CF.tag && !L.chet) o.a = cl(o.a + 10, 0, 100);
    if (window.BIET) { BIET.su(A, 'au_da'); BIET.su(W, 'au_da'); }
    ghi(t, node); XH.bat(A, L.chet ? 'giet' : 'thach', node);
  };
  const ham = (A, B, node) => {
    let c = 0; NPCS.forEach(X => { if (X.vo || X.chet || X === A || X === B) return; const x = S.bond && S.bond[X.id + '>' + B.id]; if ((B.k && X.k === B.k) || (x && x.a >= CF.ham.nguoi)) { const o = bond(X, B); o.a = Math.max(0, o.a - CF.ham.aGiam); c++; } });
    const o = bond(B, A); o.h = cl(o.h + 10, 0, 100); dtThem(B, -5); dem('ham', A, B, node);
    ghi(`${A.ten} rải lời xấu về ${B.ten}, ${c} người nghe và dè chừng ${B.ten}.`, node);
  };
  const che = (A, B, node) => { const o = bond(B, A); o.h = cl(o.h + 6, 0, 100); dtThem(B, -CF.che.dt * (1 + 0.5 * trS(B, 'hu_vinh', 'ai_ky'))); dem('che', A, B, node); ghi(`${A.ten} buông lời châm chọc ${B.ten} giữa đám đông, ${B.ten} mất mặt.`, node); };
  const hoa = (A, B, node) => { const o = bond(A, B), o2 = bond(B, A); o.h = Math.max(0, o.h - CF.hoa.giam[0]); o2.h = Math.max(0, o2.h - CF.hoa.giam[1]); dem('hoa', A, B, node); ghi(`${A.ten} chủ động hoà giải với ${B.ten}, mối hiềm khích dịu bớt.`, node); };
  const giup = (A, B, node) => {
    const G = CF.giup, g = Math.min(Math.floor(A.bac || 0), G.bac[0] + Math.round(rr('gg', A.id, B.id) * (G.bac[1] - G.bac[0]))); if (g < 5) return;
    A.bac -= g; B.bac = (B.bac || 0) + g; const o = bond(B, A); o.a = cl(o.a + 10, 0, 100); o.h = Math.max(0, o.h - 5); dem('giup', A, B, node);
    if (window.BIET) BIET.su(A, 'cham_soc', 0.5); ghi(`${A.ten} giúp ${B.ten} ${g} bạc lúc túng thiếu.`, node);
  };
  XH.giup = giup;   // di_chuyen.js: người túng tới tận nơi nhờ bạn
  // Tỉ thí tốn buổi tập như người chơi ra lôi đài (chốt 2026-12-16; số tạm): mỗi người nhiều nhất 1 lần / tháng, và chỉ khi tháng đó có giờ luyện võ / tu luyện. ?ttl=0: như cũ.
  const TT_GIA = !/[?&]ttl=0(&|$)/.test(location.search), coTap = p => !p.ls || (p.ls.hoc_vo || 0) + (p.ls.tu_luyen || 0) > 0;
  const raSan = (A, B) => {
    if (!TT_GIA) return true;
    const D = dam(), m = TH.idx(), t = D.tt && D.tt.m === m ? D.tt : (D.tt = { m, da: {} });
    const c = D.ttc || (D.ttc = {}), k = A.id < B.id ? A.id + '|' + B.id : B.id + '|' + A.id;
    if (t.da[A.id] || t.da[B.id] || m - (c[k] != null ? c[k] : -99) < CF.tiThi.lai || !coTap(A) || !coTap(B)) return false;   // vừa đấu nhau thì giãn ra
    if (D.ttcM !== m) { D.ttcM = m; for (const x in c) if (m - c[x] >= CF.tiThi.lai) delete c[x]; }
    t.da[A.id] = 1; t.da[B.id] = 1; c[k] = m; return true;
  };
  /* Ganh đua (chốt 2026-12-16; số tạm): một chiều, S.xh.gd[người ganh][người bị ganh] = 0–100. Sinh khi thua tỉ thí mà không phục; nguội dần mỗi tháng;
     đủ cao thì tìm đấu lại và tập chăm hơn; thắng lại thì hết. Không phải thù: chỉ người xấu tính ganh quá cao mới thành thù. */
  const ganhCua = (A, B) => { const g = dam().gd; return (g && g[A.id] && g[A.id][B.id]) || 0; };
  const bo = (A, B) => { const g = dam().gd; if (g && g[A.id]) { delete g[A.id][B.id]; if (!Object.keys(g[A.id]).length) delete g[A.id]; } };
  const themGanh = (A, B) => {
    const C = CF.ganh, D = dam(), g = D.gd || (D.gd = {}), o = g[A.id] || (g[A.id] = {});
    o[B.id] = Math.min(100, (o[B.id] || 0) + Math.round(C.them * (1 + trS(A, 'hieu_thang', 'ai_ky'))));
    if (o[B.id] >= C.thu && trS(A, 'hay_ghet', 'am_hiem', 'ta_ac') >= CF.tag) { const x = bond(A, B); x.h = cl(x.h + C.thuH, 0, 100); o[B.id] -= C.bot; dem('ganh_thanh_thu', A, B, A.node); }
  };
  const nguoiGanh = () => {
    const D = dam(), m = window.TH && TH.idx ? TH.idx() : null; if (m == null || D.gdM === m) return; D.gdM = m; const g = D.gd || {};
    for (const a in g) { for (const b in g[a]) { const x = g[a][b] - CF.ganh.nguoi; if (x > 0 && NPCS[a] && !NPCS[a].chet && NPCS[b] && !NPCS[b].chet) g[a][b] = x; else delete g[a][b]; } if (!Object.keys(g[a]).length) delete g[a]; }
  };
  XH.ganhCua = ganhCua; XH.themGanh = themGanh;
  XH.capGanh = () => { const o = [], g = (S.xh && S.xh.gd) || {}; for (const a in g) for (const b in g[a]) if (g[a][b] >= CF.ganh.dau && NPCS[a] && NPCS[b]) o.push([NPCS[a], NPCS[b]]); return o; };   // người ganh tìm gặp đối thủ
  XH.wGanh = (p, w) => {   // nhu_cau.js gọi khi lập trọng số việc trong tháng
    const o = S.xh && S.xh.gd && S.xh.gd[p.id]; if (!o || !Object.values(o).some(v => v >= CF.ganh.dau)) return w;
    return Object.assign({}, w, { yeu: ((w && w.yeu) || 0) + CF.ganh.tap });   // thấy mình còn yếu: tập chăm hơn
  };

  const tiThi = (A, B, node) => {
    const w = danh(A, B, 'tt' + S.ngay), thua = w ? B : A, thang = w ? A : B;
    // thua CÓ THỂ khó chịu (dễ hơn với người hiếu thắng / hay ghét / nóng nảy); không thì cả hai thân hơn
    const buc = RNG.bam([window.NPC_SEED || 1, 'tt_buc', thua.id, thang.id, S.ngay].join('|')) < CF.tiThi.buc * (1 + 2 * trS(thua, 'hieu_thang', 'hay_ghet', 'nong_nay', 'ai_ky'));
    const o1 = bond(thang, thua), o2 = bond(thua, thang); o1.a = cl(o1.a + 6, 0, 100);
    const go = ganhCua(thang, thua) > 0; if (go) { bo(thang, thua); dem('tithi_go', thang, thua, node); }   // thắng lại người mình đang ganh: hết
    if (buc) { themGanh(thua, thang); dem('tithi_buc', A, B, node); } else o2.a = cl(o2.a + 6, 0, 100);
    [A, B].forEach(p => { p.noGio = (p.noGio || 0) + CF.tiThi.gio; });   // tốn giờ: trừ vào kế hoạch tháng sau
    [A, B].forEach(p => { if (window.DP && p.td != null) p.td = Math.min(DP.can(p.nac + 1), p.td + CF.tiThi.buoi * DP.tuBuoi(p.nac, p) * DP.hsNgo(p.ngo)); }); dem('tithi', A, B, node); if (window.BCP) BCP.thangNpc(thang, thua); if (window.UL) UL.ghi(A, B);   // 126 N1: p.tv bị xoá ở NHQ.dam nên trước đây "cả hai đều tiến bộ" không có tác dụng
    ghi(`${A.ten} và ${B.ten} tỉ thí thân thiện, ${w ? A.ten : B.ten} nhỉnh hơn; cả hai đều tiến bộ.${buc ? ` ${thua.ten} thua mà không phục, muốn đấu lại.` : go ? ` ${thang.ten} gỡ được trận thua trước.` : ''}`, node);
  };
  const ketNghia = (A, B, node) => { REL[relKey(A.id, B.id)] = 'ket_nghia'; [[A, B], [B, A]].forEach(([x, y]) => { const o = bond(x, y); o.a = 100; o.h = 0; }); dem('ket_nghia', A, B, node); ghi(`${A.ten} và ${B.ten} kết nghĩa kim lan, từ nay vào sinh ra tử có nhau.`, node); };
  const tranhChap = (A, B, node) => {
    const D = dam(); if (D.tranhD != null && S.ngay - D.tranhD < CF.tranh.cach || !ganNC(A) || typeof hcEff !== 'function' || Math.max(hcEff(A), hcEff(B)) < CF.tranh.hc) return false;
    D.tranhD = S.ngay; dem('tranh', A, B, node); return moNC(A, 'phan_xu', { other: B.id });
  };

  // ---------- xét một chiều A → B khi gặp ----------
  // ky (khi QH gộp nhiều ngày): { m số lần gặp của đợt, ngay ngày đại diện, han {nơi: số vụ thù địch trong kỳ}, toiDa hạn mức cộng dồn }
  const noiKin = B => !!B.oDau && B.oDau !== 'ngoai' && !!window.NHA && !!NHA.CF2 && NHA.CF2.tromDotNhap != null;   // có chỗ ngủ (nhà, ở nhờ, trọ, phòng riêng, khách điếm)
  XH.xet = (A, B, node, ky) => {
    if (A.vo || B.vo || A.chet || B.chet || giam(A) || giam(B) || (A.bt || 0) > 3) return;
    const D = dam(), ab = bond(A, B), ba = bond(B, A), k = A.id + '>' + B.id, d = ky ? ky.ngay : S.ngay; if ((D.cd[k] || -99) > d - CF.cachCap || (ab.f || 0) < CF.fMin) return;
    const tie = REL[relKey(A.id, B.id)], ke = Math.abs((A.nac || 0) - (window.UL ? UL.nac(A, B) : B.nac || 0)) <= CF.thach.ke, host = (ky ? (ky.han[node] || 0) < ky.toiDa : (D.last[node] || -99) < d - 1) && tie !== 'ket_nghia' && tie !== 'thay_tro' && tie !== 'dao_lu' && dt(A) >= CF.dtMin;
    const u0 = rr('a', A.id) + '|' + B.id + (ky ? '|' + d : ''), cd = () => { D.cd[k] = d; }, cdF = () => { D.cd[k] = d + CF.cachCap; }, H = () => { D.last[node] = d; if (ky) ky.han[node] = (ky.han[node] || 0) + 1; };
    // R(x, xs): trúng xác suất xs mỗi lần gặp; gộp m lần gặp → 1 − (1 − xs)^m (gộp thì mỗi đợt tối đa một vụ)
    const R = (x, xs) => RNG.bam(u0 + x) < (ky ? 1 - Math.pow(1 - xs, ky.m) : xs);
    // 126 N4b: cân nhắc hậu quả trước mỗi vụ thù địch (HQ.can): cho / đổi sang chế giễu / bỏ
    const QX = (loai, f) => { const q = window.HQ ? HQ.can(loai, A, B, node) : 'cho'; if (q === 'cho') return f(A, B, node); if (q === 'doi' && loai !== 'che') return che(A, B, node); };
    /* GÂY CHUYỆN (nhóm 4, the_gioi/139): mỗi việc thù địch = một ỨNG VIÊN của lần gặp. Cơ học còn giữ (chỗ thù địch / cách nhau / quen / phẩm trật / đích hợp lệ) + xs = DỊP xảy ra (nhịp thế giới, gộp kỳ); QUYẾT ĐỊNH ra tay do CN
       cân nhắc động cơ (hả giận ∝ thù², lấy được, thú vui theo tính cách) ↔ lương tâm / nguy cơ lộ; chọn việc điểm cao nhất, > 0 mới làm; rồi hậu quả còn qua HQ.can như cũ. Không còn ngưỡng thù cứng, không còn ngưỡng tag ≥ 0,45. */
    const tuA = (A.bac || 0) >= 0 ? 1 - cl((A.bac || 0) / (3 * (window.SK ? SK.luong(A) : 100)), 0, 1) : 1;   // độ túng của A (dùng ở trộm: lay_duoc)
    const giau = window.NHA && NHA.giau ? NHA.giau(B) : 1;   // nha_h2.js: nhà nhiều của dễ bị nhắm
    const ngoaiMoi = host && B.oDau === 'ngoai' && window.NHA && NHA.CF2 && (B.bac || 0) >= CF.trom.bac * NHA.CF2.tromNgoaiBac;   // người ngủ ngoài đường: con mồi dễ
    const ust = []; const cx = { h: ab.h || 0, aff: ab.a || 0, khoa: d };
    if (host && ((B.bac || 0) >= CF.trom.bac || ngoaiMoi) && (A.bac || 0) < ((window.NHQ && NHQ.luong(A)) || 10) * 30
      && R('trom', CF.trom.xs * (ky ? CF.trom.gop : 1) * giau * (B.oDau === 'ngoai' && window.NHA && NHA.CF2 ? NHA.CF2.tromNgoaiX : 1))) ust.push(['trom_ng', Object.assign({ g: Math.max(1, Math.round((B.bac || 0) * CF.trom.lay)), nguy: window.CSN ? CSN.nguyPham('trom', node, A) : 0 }, cx)]);
    if (host && !vital(B) && !D.muu.some(x => x.b === B.id) && !(window.NHO && NHO.nham && NHO.nham(B)) && R('muu', CF.muu.xs * (window.CHH ? CHH.hs(A, 'hung') : 1))) ust.push(['muu_sat', Object.assign({ mucTam: CF.cn.muu, giamTag: ['ta_ac', 'am_hiem'] }, cx)]);
    if (host && ke && R('thach', CF.thach.xs * (window.CHH ? Math.max(CHH.hs(A, 'hung'), CHH.hs(A, 'danh')) : 1))) ust.push(['thach_dau', Object.assign({ vui: CF.cn.thachVui, vuiTag: ['nong_nay', 'hieu_thang', 'khinh_nguoi'], ngai: CF.cn.thachNgai, nguy: window.CSN ? CSN.nguyPham('thach', node, A) : 0 }, cx)]);
    if (host && R('ham', CF.ham.xs)) ust.push(['ham_loi', Object.assign({ mucTam: CF.cn.ham, giamTag: ['am_hiem', 'hay_ghet', 'co_hoi', 'ai_ky'] }, cx)]);
    if (dt(A) >= CF.dtMin && R('che', CF.che.xs)) ust.push(['che_gieu', Object.assign({ mucTam: CF.cn.che, giamTag: ['khinh_nguoi', 'hay_ghet'], vui: CF.cn.cheVui, vuiTag: ['khinh_nguoi', 'hay_ghet'] }, cx)]);
    if (ust.length) {
      let tot = null, td = 0; for (const [id, c] of ust) { const r = CN.xet(A, id, c); if (r.diem != null && r.diem > td) { td = r.diem; tot = id; } }
      if (tot === 'trom_ng') { cd(); const Dm = dam().dem; if (tuA >= 0.6 && !(ab.h >= 25)) Dm.trom_tung = (Dm.trom_tung || 0) + 1; return QX('trom', trom); }
      if (tot === 'muu_sat') { cd(); H(); return QX('muu', muu); }
      if (tot === 'thach_dau') { cd(); H(); return QX('thach', thach); }
      if (tot === 'ham_loi') { cd(); H(); return QX('ham', ham); }
      if (tot === 'che_gieu') { cd(); return QX('che', che); }
    }
    if (ab.h >= CF.tranh.h[0] && ab.h < CF.tranh.h[1] && R('tranh', CF.tranh.xs) && tranhChap(A, B, node)) { cd(); return; }
    if (ab.h >= CF.hoa.h[0] && ab.h < CF.hoa.h[1] && trS(A, 'nhan_tu', 'trong_nghia', 'chinh_truc') >= CF.tag && R('hoa', CF.hoa.xs)) { cdF(); return hoa(A, B, node); }
    if (ke && ganhCua(A, B) >= CF.ganh.dau && ab.h < CF.hoa.h[1] && R('gadau', CF.ganh.xs) && raSan(A, B)) { cdF(); return tiThi(A, B, node); }   // đòi đấu lại
    if (ab.a >= CF.giup.a && ab.h < CF.giup.h) {
      if (trS(A, 'nhan_tu', 'hao_phong', 'trong_nghia', 'thuong_gia_dinh') >= CF.tag && R('giup', CF.giup.xs * (window.CHH ? CHH.hs(A, 'giup') : 1)) && (B.bac || 0) < (window.NHQ ? NHQ.luong(B) * 6 : 60)) { cdF(); return giup(A, B, node); }
      if (trS(A, 'hieu_thang', 'mo_cuong') >= CF.tag && ke && R('tithi', CF.tiThi.xs * (window.CHH ? CHH.hs(A, 'danh') : 1)) && raSan(A, B)) { cdF(); return tiThi(A, B, node); }
      if (ab.a >= CF.ketNghia.a[0] && ba.a >= CF.ketNghia.a[1] && !tie && trS(A, 'trong_nghia', 'hao_phong', 'nhan_tu') >= CF.tag && R('kn', CF.ketNghia.xs)) { cdF(); return ketNghia(A, B, node); }
    }
    else if (ab.h < CF.giup.h && ke && trS(A, 'hieu_thang', 'mo_cuong') >= CF.tag && R('tithi', CF.tiThi.xs * CF.tiThi.la) && raSan(A, B)) { cdF(); return tiThi(A, B, node); }   // người lạ: hiếm
  };
  // QH gọi sau mỗi lần một cặp gặp nhau
  // 126 N4b+: HQ (thang xử lý thù) gọi thẳng các hành vi bạo lực
  XH.sm = sm; XH.coQuan = coQuan; XH.thach = thach; XH.muu = muu; XH.chet = chet; XH.danh = danh; XH.vital = vital; XH.dau = dau; XH.ghi = ghi; XH.giam = giam; XH.dem = dem;
  QH.sauGap = (X, Y, node, ky) => { XH.xet(X, Y, node, ky); XH.xet(Y, X, node, ky); };
  QH.truoc = () => XH.ngay();
  // hằng ngày (trước khi các cặp gặp nhau): âm mưu tới hạn, kẻ thù tìm tới
  XH.ngay = () => {
    const D = dam(), d = S.ngay; nguoiGanh();
    D.muu = D.muu.filter(pl => { if (d < pl.ngay) return true; raTay(pl); return false; });
    const b = S.bond || {}; for (const k in b) { const o = b[k]; if (o.h < CF.tim.h) continue; const [x, y] = k.split('>').map(Number), A = NPCS[x], B = NPCS[y];
      if (!A || !B || A.vo || B.vo || A.chet || B.chet || giam(A) || A.node === B.node || rr('tim', k) >= CF.tim.xs) continue;
      if (window.TL && TL.hop(A.node, B.node, CF.tim.hop) > CF.tim.hop) continue;
      A.node = B.node; XH.xet(A, B, B.node); }
  };
  // bị giam: không hành động, không đi lại
  if (window.CHON && CHON.npcNgay) { const n0 = CHON.npcNgay; CHON.npcNgay = function (p) { if (giam(p)) return ['nghi']; return n0.apply(this, arguments); }; }

  // ---------- người chơi dính vào (A#60 witness) ----------
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  function moNC(p, k, extra) {
    if (!window.TIM || S.chet || !p || p.chet || (window.HEN && !(window.TG && TG.ngam) ? HEN.co(p.id) : S.ay || S.dang)) return false;
    const [txt, opts] = LOI[k](p, extra); const o = Object.assign({ npc: p.id, loai: 'tim', k, ngay: S.ngay, txt, opts }, extra);
    if (window.HEN && !(window.TG && TG.ngam)) { HEN.them(o); return true; }
    S.ay = o;
    if (window.TG && TG.ngam) { TIM.giai(TIM.tuChon()); return true; }
    S.npc = p.id; S.chan = null; S.npcMsg = `<b>${esc(txt)}</b>`; log(`${p.ten} có chuyện muốn nói với bạn.`, 'm'); if (window.UI && UI.st) UI.st.npcAn = false; return true;
  }
  XH.moNC = moNC;
  const LOI = {
    am_muu: (p, e) => { const pl = dam().muu.find(x => x.id === e.muu), A = NPCS[pl.a], B = NPCS[pl.b], quaB = p === B;
      return [`Một lời đồn tới tai bạn: ${A.ten} đang âm mưu ra tay ám sát ${B.ten}, có thể ngay trong ${soThang(CF.muu.sau)} tháng tới. ${quaB ? B.ten + ' có vẻ đã linh cảm điều chẳng lành.' : A.ten + ' vô tình để lộ ý đồ với bạn.'}`,
        [opt('bao_b', `Báo cho ${B.ten} đề phòng`), opt('bao_quan', 'Báo quan để ngăn lại'), opt('giup_a', `Ngầm giúp ${A.ten}`, `nhận ~${giupBac()} bạc · mang tiếng xấu`), opt('mac_ke', 'Mặc kệ')]]; },
    mat_trom: (p, e) => [`${p.ten} tìm bạn than thở vì vừa mất ${e.loot} bạc, nhờ bạn dò xem ai là thủ phạm.`, [opt('tim', 'Giúp dò la', `${timBac()} bạc`), opt('an_ui', 'An ủi vài câu'), opt('mac_ke', 'Không dây vào')]],
    phan_xu: (p, e) => { const B = NPCS[e.other]; return [`${p.ten} và ${B.ten} cãi nhau gay gắt, cả hai cùng nhờ bạn phân xử.`, [opt('ben_a', `Bênh ${p.ten}`), opt('ben_b', `Bênh ${B.ten}`), opt('hoa_giai', 'Khuyên hai bên hoà giải', `${timBac() * 2} bạc làm lễ`), opt('mac_ke', 'Không xen vào')]]; }
  };
  const k0 = () => Math.pow(1.55, (typeof dai === 'function' ? dai(S.nac) : 1) - 1);
  const giupBac = () => Math.round(CF.witness.giupBac * k0()), timBac = () => Math.round(CF.witness.timBac * k0());
  const hcT = (p, d, l) => { if (window.TP) TP.tang(p, d, l); else p.hc = (p.hc || 0) + d; if (window.QH) QH.gapNC(p); };
  const giai = {
    am_muu: (id, p, a) => {
      const pl = dam().muu.find(x => x.id === a.muu); if (!pl) return 'Chuyện đã qua.'; const A = NPCS[pl.a], B = NPCS[pl.b];
      if (id === 'bao_b') { if (rr('bb', pl.id) < 0.8) pl.lo = true; hcT(B, 12, 'su_kien'); if (window.TQ) TQ.an(B, 10, 'bạn báo trước mối nguy'); A.th = (A.th || 0) + 5; return `Bạn báo cho ${B.ten}. Họ cảm kích và cảnh giác hơn hẳn.`; }
      if (id === 'bao_quan') { pl.lo = true; if (A.tp !== 'quan_lai' && A.tp !== 'quan_nhan') A.giam = S.ngay + 30; A.th = (A.th || 0) + 15; if (window.TQ) TQ.oan(A, 10, 'bạn tố giác họ'); return `Bạn báo quan. Nha môn bắt giữ ${A.ten} một tháng, hắn ghi hận kẻ tố giác.`; }
      if (id === 'giup_a') { pl.giup = true; const g = giupBac(); S.bac += g; hcT(A, 15, 'su_kien'); B.hc = (B.hc || 0) - 8; if (typeof themViec === 'function') themViec({ ma: 'giup_am_sat', mo_ta: `tiếp tay ${A.ten} mưu hại ${B.ten}`, cuc: 'tan_nhan', k: A.k }); return `Bạn ngầm giúp ${A.ten} (nhận ${g} bạc). Nếu vỡ lở, bạn sẽ mang tiếng xấu.`; }
      return 'Bạn lờ đi như không nghe thấy gì.';
    },
    mat_trom: (id, p, a) => {
      const T = NPCS[a.thief], c = timBac();
      if (id === 'tim') { if (S.bac < c) return 'Bạn không đủ bạc để đi dò.'; S.bac -= c; if (T && !T.chet && rr('find', a.thief) < CF.witness.timXs) { const g = Math.min(Math.floor(T.bac || 0), a.loot); T.bac -= g; p.bac = (p.bac || 0) + g; hcT(p, 15, 'su_kien'); if (window.TQ) TQ.an(p, 10, 'bạn tìm ra kẻ trộm'); T.th = (T.th || 0) + 12; const o = bond(p, T); o.h = cl(o.h + 15, 0, 100); return `Bạn lần ra ${T.ten} là kẻ trộm và đòi lại ${g} bạc cho ${p.ten}. ${T.ten} ghi hận bạn.`; } return 'Bạn dò la một lúc nhưng không ra manh mối.'; }
      if (id === 'an_ui') { hcT(p, 3, 'tim_chat'); return `Bạn an ủi ${p.ten}, họ thấy nhẹ lòng hơn.`; }
      return 'Bạn không dây vào chuyện của người khác.';
    },
    phan_xu: (id, p, a) => {
      const B = NPCS[a.other], oa = bond(p, B), ob = bond(B, p), c = timBac() * 2;
      if (id === 'ben_a' || id === 'ben_b') { const W = id === 'ben_a' ? p : B, L = id === 'ben_a' ? B : p; hcT(W, 10, 'benh'); L.hc = (L.hc || 0) - 8; (id === 'ben_a' ? ob : oa).h = cl((id === 'ben_a' ? ob : oa).h + 10, 0, 100); return `Bạn đứng về phía ${W.ten}. ${L.ten} tỏ ra bất mãn.`; }
      if (id === 'hoa_giai') { if (S.bac < c) return 'Bạn không đủ bạc làm lễ.'; S.bac -= c; oa.h = Math.max(0, oa.h - 22); ob.h = Math.max(0, ob.h - 22); hcT(p, 4, 'su_kien'); hcT(B, 4, 'su_kien'); if (window.TQ) { TQ.an(p, 8, 'bạn dàn xếp tranh chấp'); TQ.an(B, 8, 'bạn dàn xếp tranh chấp'); } return `Bạn dàn xếp êm đẹp, ${p.ten} và ${B.ten} bắt tay làm hoà. Cả hai đều nể bạn thêm.`; }
      return 'Bạn không xen vào chuyện của họ.';
    }
  };
  if (window.TIM) { TIM.giaiThem = TIM.giaiThem || {}; Object.assign(TIM.giaiThem, giai); }
  // mô phỏng: chọn theo tính cách người chơi (bọc TIM.tuChon)
  if (window.TIM && TIM.tuChon) { const t0 = TIM.tuChon; TIM.tuChon = function () { const a = S.ay, toi = t => (S.tag_w || {})[t] || 0; if (!a || !giai[a.k]) return t0.apply(this, arguments);
    if (a.k === 'am_muu') return toi('ta_ac') + toi('tham') > 0.6 ? 'giup_a' : toi('chinh_truc') > 0.4 ? 'bao_quan' : toi('trong_nghia') + toi('nhan_tu') > 0.4 ? 'bao_b' : 'mac_ke';
    if (a.k === 'mat_trom') return toi('trong_nghia') + toi('nhan_tu') > 0.4 && S.bac >= timBac() * 3 ? 'tim' : 'an_ui';
    return S.bac >= timBac() * 6 && toi('nong_nay') < 0.4 ? 'hoa_giai' : 'mac_ke'; }; }

  // nhãn kết nghĩa
  if (typeof REL_T !== 'undefined') REL_T.ket_nghia = 'kết nghĩa';
})();
