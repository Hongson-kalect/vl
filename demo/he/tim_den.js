/* G9.2 NPC tìm đến (A#60 visitTick V38, A#62 guideVisit; chốt người dùng 2026-11-27).
   Đã có sẵn ở hệ khác: dò hỏi vì nghi + đe doạ / bảo kê (truy sát G5), thách đấu vì chú ý (AY), người quen tự báo tin (G4.2), xin chỉ giáo (KN).
   Loại mới (mỗi loại có cách đáp riêng, qua S.ay loai 'tim' như AY):
     tro_chuyen, bieu_qua, ru_ruou (thân tình) · nho_va · ti_thi (thân thiện), chi_diem (A#62) ·
     canh_bao (người thân hiểu kẻ đang nhắm bạn tới báo + tính cách kẻ đó) · gioi_thieu_thay / gioi_thieu_ban (giới thiệu cao nhân / hảo hữu của họ) ·
     noi_xau (kẻ thù của người bạn thân tới nói xấu người đó — và ngược lại, vì quan hệ cặp đối xứng).
   Tối đa 1 lần/ngày, mỗi NPC cách 4 ngày, xác suất = min(0,2; 0,05 × tổng trọng số) (bản cũ). Không trùng ngày AY / truy sát.
   Mô phỏng (bản sao ngầm): tự đáp theo tính cách người chơi, không dừng hỏi (việc thường ngày, không phải lựa chọn quan trọng).
   NPC suy ra tính cách NGƯỜI CHƠI (chốt: từ việc làm + lời bạn bè kể, không nhìn tính cách thật): p.bnc[tag] = độ chắc; người chứng kiến
   cùng nơi ×0,5; mỗi ngày người biết kể cho một người quen thân cùng nơi ×0,5. Dùng để chọn ai tìm đến và vì sao. Số tạm ở TIM.CF. */
(function () {
  if (typeof S === 'undefined' || !window.AY) return;
  const CF = {
    xsHs: 0.05, xsMax: 0.2, cachNpc: 4,
    aff: { chat: 15, gift: 40, drink: 30, ask: -10, spar: -10, guide: 10, warn: 30, gt: 30, ban: 30 },
    w: { gift: 0.7, ask: 0.35, spar: 0.25, drink: 0.3, guide: 0.3, warn: 0.6, gtThay: 0.25, gtBan: 0.25, xau: 0.3 },
    tagDu: 0.45, guideTag: 0.3, guideGap: 2, guideCach: 6, guideDt: 35,
    hc: { chat: 3, quenChat: 3, ban: -1, nhan: 1, dapLe: 4, tuChoiQua: -1, cho: 14, chia: 7, tuChoiNho: -3, tuChoiNhoTham: -6, tiThi: 5, tuChoiTiThi: -2, tuChoiTiThiHt: -5,
      ruou: 6, quenRuou: 4, khat: -1, chiDiem: 4, camOn: 2, gtY: 8, gtQuen: 6, nghe: 2, benhB: -4, benhA: 2, duoiB: -8, duoiTh: 3 },
    quaLuong: [0.8, 1.6], muonLuong: 4, ruouQua: 3, hoaThanh: [0.3, 150],
    vanKhi: 1 / 44, vanKhiGap: 0.25, gioChiDiem: 2, gioLinhNgo: 0.5,
    dayTiLe: 0.3, dayPham: { ha: 1, trung: 0.3, thuong: 0.1 }, dayPhamKhac: 0.03, dayPhan: 30,   // chỉ điểm (tạm) gioRuou: 2,
    // việc người chơi làm → nét NPC suy ra (độ chắc cho người trong cuộc; người chứng kiến ×nhinHs; kể lại ×keHs)
    viec: { qua: [['hao_phong', 0.25]], xin_loi: [['nhan_nai', 0.15]], dau: [['hieu_thang', 0.3], ['nong_nay', 0.2]], kt_giet: [['tan_bao', 0.5]], kt_tha: [['nhan_tu', 0.3]], kt_gia: [['tham', 0.2]],
      khoe: [['hu_vinh', 0.4]], giup: [['nhan_tu', 0.3], ['hao_phong', 0.2]], tu_choi_giup: [['tham', 0.1]], dap_le: [['hao_phong', 0.2]], benh: [['trong_nghia', 0.3]], duoi: [['nong_nay', 0.15]],
      nhan_ti_thi: [['dung_cam', 0.2]], ruou: [['phong_tung', 0.15]] },
    nhinHs: 0.5, keHs: 0.5, keF: 6, danhNguong: 0.3
  };
  const TIM = window.TIM = { CF };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v)), r2 = x => Math.round(x * 100) / 100;
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const tw = p => p.tag_w || {}, trS = (p, ...t) => t.reduce((a, x) => a + (tw(p)[x] || 0), 0);
  const toi = t => (S.tag_w ? (S.tag_w[t] || 0) : (S.tinh_cach || []).includes(t) ? 1 : 0);
  const ngam = () => !!(window.TG && TG.ngam);
  const aff = p => typeof hcEff === 'function' ? hcEff(p) : (p.hc || 0) - (p.th || 0);
  const quen = p => window.TCG ? TCG.doQuen(p) : 0;
  const luong = p => window.NHQ ? NHQ.luong(p) : 10;
  const ten = t => (window.TCG && TCG.ten[t]) || t;
  const rr = (...k) => rK('tim', ...k);
  const mi = () => window.MD ? MD.mi() : 50;
  const dtNpc = p => window.MD ? MD.dt(p) : 60;

  // ---------- NPC suy ra tính cách người chơi ----------
  const bnc = (p, t) => ((p.bnc || {})[t] || 0);
  const themBnc = (p, t, c) => { if (!p || p.vo || p.chet || c <= 0) return; const o = p.bnc = p.bnc || {}; o[t] = r2(1 - (1 - (o[t] || 0)) * (1 - c)); };
  TIM.viec = (loai, p) => {   // p: người trong cuộc (có thể null); người cùng nơi chứng kiến
    const L = CF.viec[loai]; if (!L) return;
    L.forEach(([t, c]) => { if (p) themBnc(p, t, c); NPCS.forEach(o => { if (o !== p && !o.vo && !o.chet && (window.SC ? SC.cung(o) : o.node === S.node)) themBnc(o, t, c * CF.nhinHs); }); });
  };
  /* Lời đồn về người chơi lan theo THÁNG, cùng kênh với tin về NPC (TNP): người quen cùng nơi, bạn thân, cùng thế lực; xa thì khó tới và nhạt hơn.
     Người biết từ đầu tháng mới kể (không chuyền nhiều tay trong một tháng); nghe lại thì độ chắc ×keHs, dưới sanBnc thì thôi. Số tạm. */
  CF.sanBnc = 0.04; CF.keToiDa = 3;
  const lanBnc = () => {
    const T = window.TNP, tk = S.tk || (S.tk = {}), m = window.TH && TH.idx ? TH.idx() : null;
    if (!T || !T.xa || m == null || tk.bnc === m) return;
    if (tk.bnc == null) { tk.bnc = m; return; } tk.bnc = m;
    const biet = NPCS.filter(p => !p.vo && !p.chet && p.bnc).map(p => [p, Object.assign({}, p.bnc)]); if (!biet.length) return;
    const b = S.bond || {}, nut = {}, phe = {}, ban = T.banThan(), CT = T.CF, rb = (...k) => RNG.bam([window.NPC_SEED || 1, 'bnc', m, ...k].join('|'));
    NPCS.forEach(o => { if (!o.vo && !o.chet) { (nut[o.node] || (nut[o.node] = [])).push(o); if (o.k) (phe[o.k] || (phe[o.k] = [])).push(o); } });
    for (const [p, co] of biet) {
      if (Math.max(...Object.values(co)) * CF.keHs < CF.sanBnc) continue;
      const nghe = new Map(), them = (o, xs, f) => { if (o && o !== p && !o.chet && !o.vo && xs > 0 && !(nghe.get(o) || [0])[0]) { if (rb(p.id, o.id) < xs) nghe.set(o, [1, f]); } };
      const quen = (nut[p.node] || []).filter(o => o !== p && (b[p.id + '>' + o.id] || {}).f >= CF.keF);
      for (let i = 0; i < CF.keToiDa && quen.length; i++) them(quen.splice(Math.floor(rb(p.id, 'q', i) * quen.length), 1)[0], CT.cungNoi * 2, 1);
      for (const [j, a] of ban[p.id] || []) { const o = NPCS[j]; if (o) them(o, CT.ban * (0.5 + a / 100) * T.xa(p.node, o.node), T.xa(p.node, o.node)); }
      const cung = phe[p.k] || []; for (let i = 0; i < CF.keToiDa && cung.length; i++) { const o = cung[Math.floor(rb(p.id, 'p', i) * cung.length)]; them(o, CT.theLuc * T.xa(p.node, o.node), T.xa(p.node, o.node)); }
      for (const [o, [, f]] of nghe) for (const t in co) { const c = co[t] * CF.keHs * (0.5 + f / 2); if (c >= CF.sanBnc && c > bnc(o, t)) (o.bnc = o.bnc || {})[t] = r2(c); }
    }
  };
  TIM.danh = () => {   // "thiên hạ nói bạn là…": số người tin mỗi nét
    const d = {}; NPCS.forEach(p => { if (p.vo || p.chet || !p.bnc) return; for (const t in p.bnc) if (p.bnc[t] >= CF.danhNguong) d[t] = (d[t] || 0) + 1; });
    return Object.entries(d).sort((a, b) => b[1] - a[1]);
  };
  TIM.html = () => { const d = TIM.danh().slice(0, 4); return d.length ? `<div class="m">thiên hạ nói bạn: ${d.map(([t, n]) => `${esc(ten(t))} (${n} người)`).join(', ')}</div>` : ''; };

  // ---------- tìm người liên quan ----------
  const hieu = (A, X) => window.BIET ? BIET.hieu(A, X) : 0;
  const keNham = () => { const H = S.ts; if (!H) return []; const ds = new Set(Object.keys(H.vend || {}).map(Number)); (H.w || []).forEach(w => { if (w.st === 'bao' || w.st === 'mo') ds.add(w.sp); }); return [...ds].map(i => NPCS[i]).filter(x => x && !x.chet); };
  const thayHop = p => NPCS.filter(Y => Y !== p && !Y.vo && !Y.chet && Y.nac >= S.nac + CF.guideGap && window.KN && KN.laThay(Y) && quen(Y) < 8 && !Y.gtNC && hieu(p, Y) >= 0.55);
  const banCuaHo = p => NPCS.filter(Y => Y !== p && !Y.vo && !Y.chet && quen(Y) < 8 && !Y.gtNC && (REL[relKey(p.id, Y.id)] === 'ban' || ((S.bond || {})[p.id + '>' + Y.id] || {}).a >= 55));
  const keGhet = A => NPCS.filter(B => B !== A && !B.vo && !B.chet && (window.SC ? SC.cung(B) : B.node === S.node) && (REL[relKey(A.id, B.id)] === 'thu' || ((S.bond || {})[B.id + '>' + A.id] || {}).h >= 50));
  // công pháp chung mà người chỉ điểm thuần thục hơn bạn (chốt 2026-12-16): ưu tiên bộ bạn đang chú tâm, không thì bộ chênh tầng nhiều nhất
  const monHon = p => {
    if (!window.KN || !KN.tu || !window.NHQ || !S.kn) return null; NHQ.dam(p); const kp = p.kn || {};
    const ds = Object.keys(kp).map(id => [id, KN.get(id), S.kn[id]]).filter(([id, k, s]) => k && s && s.tang < k.so_tang && kp[id].tang > s.tang && KN.duTang(k, s.tang + 1) && !KN.thieuCs(k, s.tang + 1).length)
      .sort((a, b) => (b[0] === S.kn_tu) - (a[0] === S.kn_tu) || (kp[b[0]].tang - b[2].tang) - (kp[a[0]].tang - a[2].tang) || (a[0] < b[0] ? -1 : 1));
    return ds.length ? ds[0][0] : null;
  };
  // chốt 2026-12-16: người chỉ điểm QUYẾT TRƯỚC đúng một món và nói rõ; người chơi và NPC cùng luật
  const tiLeDay = k => CF.dayTiLe * (CF.dayPham[k.pham] || CF.dayPhamKhac);
  const tuViQua = (x, nacY) => DP.can(nacY + 1) * CF.vanKhi * Math.max(1, 1 + CF.vanKhiGap * Math.min(4, (x.nac || 0) - nacY));
  const chonQua = p => {
    const kk = coTruyen(p) ? KN.cuaNpc(p).find(x => !S.kn[x.id] && !KN.lyDoKhongHoc(x).length) : null, mon = monHon(p);
    if (kk && rr('cd_day', p.id) < tiLeDay(kk)) return { l: 'day', id: kk.id };
    if (mon && rr('cd_loai', p.id) < 0.5) return { l: 'ngo', id: mon };
    return { l: 'tv' };
  };
  // NPC chỉ điểm NPC (demo.js npcXH, cặp thầy trò): cùng ba món; học dở dùng p.hoc (đủ điểm mới thành công pháp); mỗi người 1 lần / tháng
  TIM.chiDiemNpc = (a, b) => {
    if (!window.NHQ || !window.KN || !window.DP || !a || !b || a.vo || b.vo || a.chet || b.chet) return;
    const [x, y] = (a.nac || 0) >= (b.nac || 0) ? [a, b] : [b, a], m = window.TH ? TH.idx() : 0; if (y.cdT === m) return; y.cdT = m;
    NHQ.dam(x); NHQ.dam(y); const kx = x.kn || {}, ky = y.kn || (y.kn = {});
    if (window.BCP && BCP.chiDiemNpc(x, y)) return;
    const moi = y.hoc ? null : Object.keys(kx).map(id => KN.get(id)).find(k => k && !ky[k.id] && (k.nac_bat_dau || 1) <= y.nac + 1 && KN.duTang(k, 1, y));
    if (moi && rr('cd_day', y.id) < tiLeDay(moi)) { const can = KN.diemHoc(moi); y.hoc = { id: moi.id, td: can * CF.dayPhan / 100, can }; if (window.BT1) { y.hoc.thay = x.id; y.hoc.tT = m; } return; }   // K3: thầy chỉ điểm rồi dạy tiếp hằng tháng
    const mon = Object.keys(ky).find(id => { const k = KN.get(id), s = ky[id]; return k && kx[id] && s.tang < (k.so_tang || 1) && kx[id].tang > s.tang && KN.duTang(k, s.tang + 1, y); });
    if (mon && rr('cd_loai', y.id) < 0.5) {
      const k = KN.get(mon), s = ky[mon]; s.td += KN.tienDo(k, s.tang, CF.gioLinhNgo * (window.TH ? TH.CF.gioTu : 1), NHQ.tcNpc(y, k), y) * NHQ.hsTT(y);
      while (s.td >= 100 && s.tang < kx[mon].tang && KN.duTang(k, s.tang + 1, y)) { s.td -= 100; s.tang++; }
      s.td = s.tang >= kx[mon].tang ? 0 : Math.min(s.td, 99); return;
    }
    if (y.nac < NHQ.CF.nacMax) y.td = Math.min(DP.can(y.nac + 1), (y.td || 0) + tuViQua(x, y.nac));
  };
  const coTruyen = p => window.KN && KN.laThay(p) && KN.cuaNpc(p).some(k => !S.kn[k.id] && !KN.lyDoKhongHoc(k).length);

  // ---------- trọng số từng loại cho một NPC ----------
  TIM.trongSo = p => {
    /* NHÓM 6 (the_gioi/139): mỗi loại lời tìm = một hành động CN `tf_*`; điểm CN → trọng số (CN.w) cho hàng đợi. Bỏ ngưỡng hảo cảm A.* và ngưỡng tag ≥ tagDu; giữ điều kiện cơ học (có đủ thứ để làm: thuốc, bạc, cùng cảnh, cách nhau, có người để nhắc…). */
    const a = aff(p), w = {}, ctx = { aff: a, khoa: S.ngay }, tin = (...t) => t.reduce((x, y) => x + bnc(p, y), 0), TF = CN.TF;
    const dua = (loai, id, ex) => { const c = Object.assign({ aff: a, khoa: S.ngay }, ex); const d = CN.xet(p, 'tf_' + id, c).diem, v = CN.w(d); if (v > 0) w[loai] = v; };
    dua('tro_chuyen', 'tro_chuyen', { hs: 0.3, tagMen: TF.MEN, tagNgai: TF.NGAI });
    if ((p.bac || 0) >= luong(p) * 3) dua('bieu_qua', 'bieu_qua', { hs: 0.5, tagMen: ['hao_phong', 'nhan_tu', 'hu_vinh', 'trong_nghia'], qua: 30 });
    { const tung = (p.bac || 0) < luong(p) * 3; if (tung || p.bt > 0) dua('nho_va', 'nho_va', { can: (tung ? 20 : 0) + (p.bt > 0 ? 15 : 0), tin: tin('hao_phong', 'nhan_tu'), ngai: 17 + Math.max(0, -10 - a) * 0.8 - Math.max(0, Math.min(14, a * 0.25)) }); }
    if (Math.abs((p.nac || 0) - S.nac) <= 2 && dtNpc(p) >= CF.guideDt && !p.bt) dua('ti_thi', 'ti_thi', { vui: 14, vuiTag: ['hieu_thang', 'mo_cuong', 'nong_nay'], tin: tin('hieu_thang', 'dung_cam'), ngai: 4 * Math.abs((p.nac || 0) - S.nac) + Math.max(0, -10 - a) });
    dua('ru_ruou', 'ru_ruou', { hs: 0.3, tagMen: ['hao_phong', 'trong_nghia', 'phong_tung'], tin: tin('hao_phong', 'phong_tung'), qua: 14 });
    if (quen(p) >= 3 && dtNpc(p) >= CF.guideDt && (p.guideD == null || S.ngay - p.guideD >= CF.guideCach) && ((p.nac || 0) - S.nac >= CF.guideGap || coTruyen(p)))
      dua('chi_diem', 'chi_diem', { hs: 0.12, su: 5 + 3 * Math.max(0, Math.min(4, (p.nac || 0) - S.nac)), tagMen: ['nhan_tu', 'trong_nghia', 'hao_phong', 'thuong_de_tu', 'chinh_truc'] });
    if (a > 0) { const k = keNham().find(X => X !== p && hieu(p, X) >= 0.4 && !(p.baoD || {})[X.id]); if (k) dua('canh_bao', 'canh_bao', { hs: 0.6, tagMen: ['trong_nghia', 'chinh_truc'] }); }
    if (a > 0 && !p.gtD && thayHop(p).length) dua('gioi_thieu_thay', 'gioi_thieu', { hs: 0.35 });
    if (a > 0 && !p.gtD && banCuaHo(p).length) dua('gioi_thieu_ban', 'gioi_thieu', { hs: 0.35 });
    // nói xấu: p ghét một người bạn đang thân
    { const A2 = NPCS.find(X => X !== p && !X.vo && !X.chet && aff(X) >= CF.aff.ban && (REL[relKey(X.id, p.id)] === 'thu' || ((S.bond || {})[p.id + '>' + X.id] || {}).h >= 50)); if (A2) dua('noi_xau', 'noi_xau', { h: 40, hs: 0.2 }); }
    if (window.NTD) NTD.them(p, w);
    if (window.HEN) HEN.loc(w);
    return w;
  };

  // ---------- chọn hằng ngày ----------
  TIM.chon = () => {
    if (!S.hero || S.dang || (S.ay && (!window.HEN || (window.TG && TG.ngam))) || S.bc_trong || S.chet || (S.giam_den || 0) > S.ngay || (S.tim && S.tim.last === S.ngay) || S.ay_last === S.ngay) return null;
    const cands = [];
    NPCS.forEach(p => {
      if (p.vo || p.chet || p.node !== S.node || p.bt > 3 || (window.HEN && HEN.co(p.id)) || (p.timD != null && S.ngay - p.timD < CF.cachNpc)) return;
      if (window.MD && MD.vung && !MD.vung(p)) return;
      const w = TIM.trongSo(p), tot = Object.values(w).reduce((a, b) => a + b, 0); if (tot <= 0) return;
      if (rr('xs', p.id) < (window.TH && TH.xs ? TH.xs(Math.min(CF.xsMax, CF.xsHs * tot)) : Math.min(CF.xsMax, CF.xsHs * tot))) { let r = rr('k', p.id) * tot, k = Object.keys(w)[0]; for (const x in w) { if (r < w[x]) { k = x; break; } r -= w[x]; } cands.push([p, k]); }
    });
    return cands.length ? cands[Math.floor(rr('pick') * cands.length)] : null;
  };

  // ---------- mở / lời / lựa chọn ----------
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  const LOI = {
    tro_chuyen: p => [`${p.ten} ghé tìm bạn trò chuyện, hỏi han chuyện thường ngày.`, [opt('tro_chuyen', 'Ngồi trò chuyện', 'thân hơn'), opt('tu_choi', 'Bận việc, hẹn khi khác')]],
    bieu_qua: p => [`${p.ten} mang chút quà tới biếu bạn "gọi là chút lòng thành".`, [opt('nhan', 'Nhận và cảm tạ'), opt('dap_le', 'Nhận và đáp lễ', 'tốn bạc · thân hơn'), opt('tu_choi', 'Khéo từ chối')]],
    nho_va: p => { const t = p.bt > 0 ? 'Họ đang bị thương, xin bạn ít thuốc cầm máu.' : `Họ đang túng, muốn mượn ${muon(p)} bạc.`; return [`${p.ten} tìm đến, ngập ngừng nhờ vả. ${t}`, p.bt > 0 ? [opt('cho', 'Đưa thuốc cầm máu', 'nếu có'), opt('tu_choi', 'Khéo từ chối')] : [opt('cho', `Cho mượn ${muon(p)} bạc`), opt('chia', `Cho nửa, ${Math.round(muon(p) / 2)} bạc`), opt('tu_choi', 'Khéo từ chối')]]; },
    ti_thi: p => [`${p.ten} tìm bạn: "Nghe nói ngươi tiến bộ, cho ta thử vài chiêu thân thiện nhé!"`, [opt('nhan', 'Nhận lời tỉ thí', 'điểm tới là dừng'), opt('tu_choi', 'Từ chối khéo')]],
    ru_ruou: p => [`${p.ten} vỗ vai bạn: "Hôm nay rảnh, cùng uống chén rượu cho thân tình!"`, [opt('di', 'Đi uống cùng', `~${giaRuou()} bạc · ${CF.gioRuou} giờ`), opt('tu_choi', 'Khất lần sau')]],
    chi_diem: (p, o) => {
      const q = o.qua = chonQua(p), t = q.id ? KN.get(q.id).ten : '';
      const loi = { day: `Ta thấy ngươi có căn cơ, để ta truyền cho phần đầu của «${t}»`, ngo: `«${t}» của ngươi còn vụng, để ta uốn nắn`, tv: 'Vận khí ngươi còn vụng, để ta chỉ cho vài điều' }[q.l];
      const sub = { day: `học dở «${t}» ${CF.dayPhan}%`, ngo: `thuần thục «${t}»`, tv: 'thêm tu vi' }[q.l];
      return [`${p.ten} gọi bạn lại: "${loi}."`, [opt('nghe', 'Lĩnh giáo', `${sub} · ${CF.gioChiDiem} giờ`), opt('tu_choi', 'Cảm tạ, để khi khác')]];
    },
    canh_bao: (p, o) => { const X = NPCS[o.x]; return [`${p.ten} lo lắng kéo bạn sang một bên: "Ngươi cẩn thận ${X.ten} (${X.cv || ''}), kẻ ấy đang nhắm vào ngươi."`, [opt('cam_on', 'Cảm tạ, hỏi thêm về hắn'), opt('hoa_giai', 'Nhờ họ đứng ra hoà giải', `~${giaHoa(X)} bạc`), opt('tu_choi', 'Gật đầu cho qua')]]; },
    gioi_thieu_thay: (p, o) => { const Y = NPCS[o.y]; return [`${p.ten} nói: "Ta quen ${Y.ten} (${Y.cv || ''}), võ công cao hơn ngươi nhiều. Ngươi muốn thì ta viết thư giới thiệu."`, [opt('nhan_loi', 'Nhận thư giới thiệu'), opt('tu_choi', 'Cảm tạ, chưa cần')]]; },
    gioi_thieu_ban: (p, o) => { const Y = NPCS[o.y]; return [`${p.ten} nói: "Bạn ta ${Y.ten} (${Y.cv || ''}) là người tốt, ngươi nên làm quen."`, [opt('nhan_loi', 'Nhờ giới thiệu'), opt('tu_choi', 'Để khi khác')]]; },
    noi_xau: (p, o) => { const X = NPCS[o.x]; return [`${p.ten} hạ giọng: "Ngươi qua lại với ${X.ten} à? Để ta nói cho mà biết con người hắn…"`, [opt('nghe', 'Nghe hết'), opt('benh', `Bênh ${X.ten}`), opt('duoi', 'Cắt lời, đuổi đi')]]; }
  };
  TIM.LOI = LOI;   // hệ khác thêm loại (danh_vong.js: ngưỡng mộ)
  const muon = p => Math.round(luong(p) * CF.muonLuong);
  const giaRuou = () => (typeof quaGia === 'function' ? quaGia() : 10) * CF.ruouQua;
  const giaHoa = X => Math.round(((window.TS && TS.CF.hoa) || 20) * Math.pow(1.55, dai(S.nac) - 1));

  TIM.mo = (p, k) => {
    const o = { npc: p.id, loai: 'tim', k, ngay: S.ngay };
    if (k === 'canh_bao') o.x = keNham().find(X => X !== p && hieu(p, X) >= 0.4 && !(p.baoD || {})[X.id]).id;
    if (k === 'gioi_thieu_thay') o.y = thayHop(p)[0].id;
    if (k === 'gioi_thieu_ban') o.y = banCuaHo(p)[0].id;
    if (k === 'noi_xau') o.x = NPCS.find(X => X !== p && !X.vo && !X.chet && aff(X) >= CF.aff.ban && (REL[relKey(X.id, p.id)] === 'thu' || ((S.bond || {})[p.id + '>' + X.id] || {}).h >= 50)).id;
    const [txt, opts] = (LOI[k] || TIM.loiThem[k])(p, o); o.txt = txt; o.opts = opts;
    p.timD = S.ngay; S.tim = S.tim || {}; S.tim.last = S.ngay; S.tim.dem = S.tim.dem || {}; S.tim.dem[k] = (S.tim.dem[k] || 0) + 1;
    if (window.HEN && !ngam()) { HEN.them(o); return; }
    S.ay = o; if (ngam()) { TIM.giai(TIM.tuChon()); return; }
    S.npc = p.id; S.chan = null; S.npcMsg = `<b>${esc(txt)}</b>`; log(`${p.ten} tìm tới bạn.`, 'm');
    if (window.UI && UI.st) UI.st.npcAn = false;
  };
  // mô phỏng / né mặt: đáp theo tính cách người chơi
  TIM.tuChon = () => {
    const a = S.ay, ids = a.opts.map(o => o.id), p = NPCS[a.npc], co = id => ids.includes(id);
    const L = {
      tro_chuyen: () => toi('co_doc') > 0.4 ? 'tu_choi' : 'tro_chuyen',
      bieu_qua: () => toi('chinh_truc') > 0.4 ? 'tu_choi' : toi('hao_phong') > 0.4 && S.bac >= luong(p) ? 'dap_le' : 'nhan',
      nho_va: () => toi('tham') > 0.4 ? 'tu_choi' : (toi('nhan_tu') + toi('trong_nghia') + toi('hao_phong') > 0.4 && co('cho') && (S.bac >= muon(p) * 3 || p.bt > 0)) ? 'cho' : co('chia') && S.bac >= muon(p) * 2 ? 'chia' : 'tu_choi',
      ti_thi: () => toi('nhat_gan') > 0.4 || (window.TT && TT.cur && TT.cur()) ? 'tu_choi' : 'nhan',
      ru_ruou: () => S.bac >= giaRuou() * 3 && toi('can_cu') < 0.4 ? 'di' : 'tu_choi',
      chi_diem: () => 'nghe',
      canh_bao: () => S.bac >= giaHoa(NPCS[a.x]) * 2 && toi('hieu_thang') < 0.4 ? 'hoa_giai' : 'cam_on',
      gioi_thieu_thay: () => 'nhan_loi', gioi_thieu_ban: () => toi('co_doc') > 0.4 ? 'tu_choi' : 'nhan_loi',
      noi_xau: () => toi('trong_nghia') > 0.4 ? 'benh' : toi('nong_nay') > 0.4 ? 'duoi' : 'nghe',
      ngung_mo: () => toi('co_doc') > 0.4 || toi('khinh_nguoi') > 0.4 ? 'tu_choi' : 'ket_giao'
    };
    const k = (L[a.k] || (TIM.tuChonThem || {})[a.k] || (() => 'tu_choi'))(); return co(k) ? k : ids[ids.length - 1];
  };

  // ---------- giải ----------
  TIM.giai = (id) => {
    const a = S.ay; if (!a || a.loai !== 'tim') return; S.ay = null;
    const p = NPCS[a.npc], H = CF.hc, k = a.k; let m = '';
    const LOAI_HC = { tro_chuyen: 'tim_chat', bieu_qua: id === 'dap_le' ? 'dap_le' : 'nhan_qua', nho_va: p.bt > 0 ? 'thuoc' : 'giup', ti_thi: 'ti_thi', ru_ruou: 'ruou', chi_diem: 'chi_diem', canh_bao: 'cam_on', gioi_thieu_thay: 'gioi_thieu', gioi_thieu_ban: 'gioi_thieu', noi_xau: id === 'benh' ? 'benh' : 'nghe' };
    const hc = (q, d, l) => { if (window.TP) TP.tang(q, d, l || LOAI_HC[k]); else q.hc = Math.round(((q.hc || 0) + d) * 10) / 10; if (window.QH) QH.gapNC(q); };
    if (TIM.giaiThem && TIM.giaiThem[k]) m = TIM.giaiThem[k](id, p, a);
    else if (id === 'tu_choi' && k !== 'nho_va' && k !== 'ti_thi' && k !== 'bieu_qua') { hc(p, k === 'tro_chuyen' ? H.ban : k === 'ru_ruou' ? H.khat : 0); m = `Bạn từ chối khéo. ${p.ten} gật đầu rồi đi.`; }
    else if (k === 'tro_chuyen') { hc(p, H.chat); if (window.TCG) TCG.themQuen(p.id, H.quenChat); const s = window.BIET ? BIET.nghe(S.node, 1) : 0; m = `Bạn ngồi trò chuyện với ${p.ten} một lúc.${s ? ' Họ còn kể một chuyện về người trong vùng (ghi vào Sổ tin).' : ''}`; }
    else if (k === 'bieu_qua') {
      if (id === 'tu_choi') { hc(p, tr0(p, 'chinh_truc') ? 2 : H.tuChoiQua); m = `Bạn khéo từ chối quà của ${p.ten}.`; }
      else { const g = Math.min(Math.round(p.bac || 0), Math.round(luong(p) * (CF.quaLuong[0] + rr('qua', p.id) * (CF.quaLuong[1] - CF.quaLuong[0])))); p.bac = Math.max(0, (p.bac || 0) - g); S.bac += g;
        if (id === 'dap_le') { const d = Math.min(S.bac, Math.round(g / 2)); S.bac -= d; p.bac += d; hc(p, H.dapLe); TIM.viec('dap_le', p); m = `${p.ten} biếu bạn ${g} bạc; bạn đáp lễ ${d} bạc. Hai bên đều vui.`; }
        else { hc(p, H.nhan); m = `${p.ten} dúi cho bạn ${g} bạc, bảo "để lúc cần dùng".`; } }
    } else if (k === 'nho_va') {
      if (id === 'tu_choi') { hc(p, tr0(p, 'tham') ? H.tuChoiNhoTham : H.tuChoiNho); TIM.viec('tu_choi_giup', p); m = `Bạn từ chối ${p.ten}. Họ cười gượng rồi bỏ đi.`; }
      else if (p.bt > 0) { if ((S.tui['Thuốc cầm máu'] || 0) > 0) { themVat('Thuốc cầm máu', -1); p.bt = Math.max(0, p.bt - 3); if (window.TQ) TQ.an(p, TQ.CF.an.thuoc, 'bạn đưa thuốc lúc họ bị thương'); hc(p, H.cho); TIM.viec('giup', p); m = `Bạn đưa ${p.ten} thuốc cầm máu. Họ rất biết ơn.`; } else { m = 'Bạn không có thuốc cầm máu, đành xin lỗi.'; } }
      else { const g = id === 'cho' ? muon(p) : Math.round(muon(p) / 2); if (S.bac < g) m = 'Bạn không đủ bạc để giúp.'; else { S.bac -= g; p.bac = (p.bac || 0) + g; if (window.TQ) TQ.an(p, id === 'cho' ? TQ.CF.an.giup : TQ.CF.an.chia, 'bạn giúp lúc họ túng'); hc(p, id === 'cho' ? H.cho : H.chia); TIM.viec('giup', p); m = `Bạn đưa ${p.ten} ${g} bạc. Họ cảm tạ rối rít.`; } }
    } else if (k === 'ti_thi') {
      if (id === 'tu_choi') { hc(p, trS(p, 'hieu_thang') >= CF.tagDu ? H.tuChoiTiThiHt : H.tuChoiTiThi); m = `Bạn từ chối tỉ thí. ${p.ten} có vẻ thất vọng.`; }
      else { const b = battle('de', p.ten, Math.max(1, p.nac || 1)); p.att = Math.max(0, (p.att || 0) - 12); hc(p, H.tiThi); TIM.viec('nhan_ti_thi', p); if (window.CY && CY.an && CY.an()) CY.lo('tỉ thí với ' + p.ten); m = b.win ? `Bạn thắng ${p.ten} trong cuộc tỉ thí. Họ chắp tay phục.` : `Bạn thua ${p.ten}, rút ra được vài điều.`; }
    } else if (k === 'ru_ruou') {
      const c = giaRuou(); if (S.bac < c) m = 'Bạn không đủ bạc, đành khất.'; else { S.bac -= c; hc(p, H.ruou); if (window.TCG) TCG.themQuen(p.id, H.quenRuou); TIM.viec('ruou', p); if (typeof ddTroiGio === 'function' && !ngam()) ddTroiGio(CF.gioRuou);
        let t = ''; if (window.BIET) { const X = BIET.ungVien(p)[0]; if (X) { const r = BIET.ke(p, X); r.ds.forEach(x => BIET.them(X, x.t, Math.min(BIET.CF.cKeMax, r.k), `${p.ten} kể lúc say`)); if (r.ds.length) { themTin({ t: `${p.ten} kể lúc uống rượu: ${X.ten} là người ${r.ds.map(x => ten(x.t)).join(', ')}.`, nguon: 'npc', node: S.node }); t = ` Rượu vào lời ra, ${p.ten} kể về ${X.ten}.`; } } }
        m = `Bạn cùng ${p.ten} uống rượu tâm tình (−${c} bạc).${t}`; }
    } else if (k === 'chi_diem') {
      p.guideD = S.ngay; const bc = window.BCP ? BCP.chiDiemNg(p) : '', q = bc ? {} : a.qua || chonQua(p), kn = q.id && KN.get(q.id);
      if (bc) m = bc;
      else if (q.l === 'day' && !S.kn[q.id]) {
        S.kn_thay = S.kn_thay || {}; S.kn_thay[p.id] = S.ngay; S.kn[q.id] = { tang: 0, td: CF.dayPhan, ngay: S.ngay, nguon: `${p.ten} chỉ điểm` };
        m = `${p.ten} truyền cho bạn phần đầu của «${kn.ten}» (${CF.dayPhan}%). Luyện đủ tầng 1 mới vận được.`;
      } else if (q.l === 'ngo' && S.kn[q.id] && (p.kn || {})[q.id] && p.kn[q.id].tang > S.kn[q.id].tang) {
        m = `${p.ten} uốn nắn «${kn.ten}» cho bạn.`; KN.tu(q.id, CF.gioLinhNgo, 'thay_chi_diem');
        const s = S.kn[q.id], tran = p.kn[q.id].tang; if (s.tang >= tran) { s.tang = tran; s.td = 0; }   // không vượt tầng của người chỉ
      } else { const o = window.DP && DP.dam(); if (o) o.td = (o.td || 0) + tuViQua(p, S.nac); m = `${p.ten} chỉ cho bạn vài điều về vận khí; tu vi nhích lên.`; }
      hc(p, H.chiDiem); if (window.MD) MD.them(S, 2); if (typeof ddTroiGio === 'function' && !ngam()) ddTroiGio(CF.gioChiDiem);
    } else if (k === 'canh_bao') {
      const X = NPCS[a.x]; (p.baoD = p.baoD || {})[X.id] = S.ngay; let t = '';
      if (window.BIET) { const r = BIET.ke(p, X); r.ds.forEach(x => BIET.them(X, x.t, Math.min(BIET.CF.cKeMax, r.k), `${p.ten} cảnh báo`)); if (r.ds.length) t = ` Hắn là người ${r.ds.map(x => ten(x.t)).join(', ')}.`; }
      themTin({ t: `${p.ten} cảnh báo: ${X.ten} (${X.cv || ''}) đang nhắm vào bạn.${t}`, nguon: 'npc', node: S.node, ro: true });
      if (id === 'hoa_giai') { const c = giaHoa(X), b = S.bond && S.bond[p.id + '>' + X.id], pr = cl(CF.hoaThanh[0] + ((b && b.a) || 0) / CF.hoaThanh[1] + hieu(p, X) * 0.2 - trS(X, 'hay_ghet', 'tan_bao', 'ta_ac') * 0.2, 0.05, 0.9);
        if (S.bac < c) m = `Bạn không đủ ${c} bạc để nhờ hoà giải.${t}`;
        else { S.bac -= c; if (rr('hoa', p.id) < pr) { const H2 = S.ts; if (H2) { delete (H2.vend || {})[X.id]; (H2.w || []).forEach(w => { if (w.sp === X.id && w.st !== 'xong') w.st = 'xong'; }); } X.th = Math.max(0, (X.th || 0) - 15); X.hc = (X.hc || 0) + 3; m = `${p.ten} đứng ra hoà giải (−${c} bạc). ${X.ten} nể mặt, tạm gác chuyện với bạn.${t}`; }
          else m = `${p.ten} cầm ${c} bạc đi nói giúp, nhưng ${X.ten} không nghe.${t}`; } }
      else { hc(p, H.camOn); m = `Bạn cảm tạ ${p.ten} đã báo.${t}`; }
    } else if (k === 'gioi_thieu_thay' || k === 'gioi_thieu_ban') {
      const Y = NPCS[a.y]; p.gtD = S.ngay;
      if (id === 'nhan_loi') { Y.gtNC = S.ngay; if (window.TP) TP.tang(Y, H.gtY, 'gioi_thieu'); else Y.hc = (Y.hc || 0) + H.gtY; if (window.TCG) TCG.themQuen(Y.id, H.gtQuen); if (window.BIET) { const r = BIET.ke(p, Y); r.ds.forEach(x => BIET.them(Y, x.t, Math.min(BIET.CF.cKeMax, r.k), `${p.ten} giới thiệu`)); }
        themTin({ t: `${p.ten} giới thiệu bạn với ${Y.ten} (${Y.cv || ''}) ở ${(NODE[Y.node] || {}).ten || Y.node}${k === 'gioi_thieu_thay' ? ' — cao nhân, có thể xin chỉ giáo' : ''}.`, nguon: 'npc', node: S.node, ro: true });
        hc(p, 1); m = `${p.ten} viết thư giới thiệu bạn với ${Y.ten}. Lần gặp tới, ${Y.ten} sẽ niềm nở hơn.`; }
    } else if (k === 'noi_xau') {
      const X = NPCS[a.x];
      if (id === 'nghe') { let t = ''; if (window.BIET) { const r = BIET.ke(p, X); r.ds.forEach(x => BIET.them(X, x.t, Math.min(BIET.CF.cKeMax, r.k) * 0.7, `${p.ten} (kẻ ghét ${X.ten}) kể`)); if (r.ds.length) { t = ` Theo lời hắn, ${X.ten} là người ${r.ds.map(x => ten(x.t)).join(', ')}.`; themTin({ t: `${p.ten} nói xấu ${X.ten}: là người ${r.ds.map(x => ten(x.t)).join(', ')}.`, nguon: 'npc', node: S.node }); } }
        hc(p, H.nghe); m = `Bạn lặng nghe ${p.ten} nói về ${X.ten}.${t}`; }
      else if (id === 'benh') { hc(p, H.benhB); if (window.TP) TP.tang(X, H.benhA, 'benh'); else X.hc = (X.hc || 0) + H.benhA; TIM.viec('benh', p); themBnc(X, 'trong_nghia', 0.2); if (window.TQ) TQ.an(X, TQ.CF.an.benh, 'bạn bênh vực họ'); m = `Bạn lên tiếng bênh ${X.ten}. ${p.ten} sầm mặt bỏ đi.`; }
      else { const h0 = p.hc || 0; hc(p, H.duoiB); p.th = (p.th || 0) + H.duoiTh; TIM.viec('duoi', p); if (window.TQ && h0 > 0) TQ.phanBoi(p, h0, 'bạn đuổi họ đi', 1); m = `Bạn cắt lời, đuổi ${p.ten} đi. Hắn hậm hực.`; }
    }
    if (ngam()) return; log(m, 'm'); S.npc = p.id; S.npcMsg = esc(m); if (typeof render === 'function') render();
  };
  const tr0 = (p, t) => (tw(p)[t] || 0) >= CF.tagDu;

  // ---------- nối vào AY / ngày ----------
  const g0 = AY.giai; AY.giai = function (k) { if (S.ay && S.ay.loai === 'tim') return TIM.giai(k); return g0.apply(this, arguments); };
  const t0 = AY.tuChon; AY.tuChon = function () { if (S.ay && S.ay.loai === 'tim') return TIM.tuChon(); return t0.apply(this, arguments); };
  TIM.ngay = () => {
    lanBnc();
    if (S.ay && S.ay.loai === 'tim' && S.ngay > S.ay.ngay) { TIM.giai(TIM.tuChon()); }
    const c = TIM.chon(); if (c) TIM.mo(c[0], c[1]);
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); try { TIM.ngay(); } catch (e) { console.error(e); } return; } for (let i = 0; i < (n || 0); i++) { nq(1, nosim); try { TIM.ngay(); } catch (e) { console.error(e); } } };
  // việc người chơi làm trước mặt NPC
  const na = window.npcAct; window.npcAct = npcAct = function (id, a) {
    const p = NPCS[id], ok = p && !p.vo && p.node === S.node && !S.dang, bac0 = S.bac, r = na.apply(this, arguments);
    if (ok && (a === 'qua' || a === 'xin_loi') && S.bac < bac0) TIM.viec(a, p);
    if (ok && a === 'dau') TIM.viec('dau', p);
    return r;
  };
  if (window.DEMO) DEMO.npcAct = window.npcAct;
  if (window.KT && KT.giai) { const k0 = KT.giai; KT.giai = function (id) { const p = S.ay && NPCS[S.ay.npc], plea = S.ay && S.ay.plea, than = p && id === 'kt_giet' && typeof banCua === 'function' ? banCua(p).map(o => [o, o.hc || 0]) : [], r = k0.apply(this, arguments);
    if (window.TQ && p) { if (id === 'kt_tha' && plea !== 'defy') TQ.an(p, TQ.CF.an.tha, 'bạn tha mạng'); than.forEach(([o, h0]) => { TQ.oan(o, TQ.CF.oan.giet_than, `bạn giết ${p.ten}`); if (TQ.huyetThu) TQ.huyetThu(o, KT.CF.hanBan); if (h0 > 0) TQ.phanBoi(o, h0, `bạn giết ${p.ten}`, 1); }); } if (p) TIM.viec(id === 'kt_giet' ? 'kt_giet' : id === 'kt_gia' ? 'kt_gia' : 'kt_tha', p.chet ? null : p); return r; }; }
  if (window.TS && TS.nghiGiai) { const n0 = TS.nghiGiai; TS.nghiGiai = function (id) { const p = S.ay && NPCS[S.ay.npc], r = n0.apply(this, arguments); if (p && id === 'khoe') TIM.viec('khoe', p); return r; }; }
})();
