/* YD — NGƯỜI YÊU TỰ HÌNH THÀNH + HÀNH ĐỘNG ĐÔI CHO MỐI THÂN (the_gioi/137 §B4; chốt người dùng 2026-12-18). Tắt: ?yd=0. Số TẠM ở YD.CF.
   - Cặp lấy từ SỔ CHỖ (SC.capNut): chỉ hai người có giờ trùng cùng nút trong tháng mới làm gì cùng nhau được. Không có sổ → bỏ qua.
   - Người yêu: không còn xúc xắc theo chí hướng (chi_huong.js nhường). Hai người độc thân khác giới, không phải người nhà, tự cân nhắc qua CHON:
     gd_o_ben (hai bên đều muốn mới thành, quý nhau thêm) → khi đủ quý: gd_to_tinh (một bên) → bên kia gd_dap_nhan / gd_dap_tu. Từ chối thì bên tỏ tình mất quý + nghỉ CF.nguoiTu tháng với người đó.
     Chí hướng «tìm đạo lữ» chỉ làm hệ số ý muốn (không còn là cổng).
   - Mối thân (bạn thân / người yêu / vợ chồng / thầy trò / người nhà) mở hành động đôi: gd_cung_luyen, gd_cung_ngo (có chung công pháp), gd_ru_di (săn nơi hiểm), cộng với gd_chi_diem (chi_diem_npc.js).
     Giới hạn bằng GIỜ chứ không bằng lượt cứng: mỗi hành động tốn giờ của cả hai, mỗi người CF.gioMax giờ/tháng, mỗi cặp không quá số giờ trùng trong sổ. Cả hai phải cùng muốn (CHON của từng người). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GDX || !window.NHQ || !window.SC || !window.QH || !window.GD || !window.TH || /[?&]yd=0(&|$)/.test(location.search)) return;
  const CF = { bat: true, gioMax: 10, gio: { o_ben: 2, to_tinh: 0.5, luyen: 3, ngo: 4, ru: 4, chi: 2 }, oBenA: 3, toA: 45, aThan: 60, nguoiTu: 12, mat: 8, thanTu: 3, lanCap: 3, kind: { vc: 0.3, yeu: 0.3, thay: 0.2, nha: 0.2, ban: 0 }, quyHe: 3, chi: 1.8, pNha: 0.7 };   // tạm
  const YD = window.YD = { CF };
  const rb = (...a) => RNG.bam(['yd', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const quy = (a, b) => { const z = QH.cap(a, b); return z ? z.a || 0 : 0; };
  const them = (a, b, n) => { for (const [x, y] of [[a, b], [b, a]]) { const z = QH.cap(x, y); if (z) z.a = cl((z.a || 0) + n, 0, 100); } };
  const hop = (p, q) => cl(2 * QH.hop(p, q), -1, 1);
  const tgd = p => (p.ch && p.ch.id === 'dao_lu' ? 2 : p.sn && p.sn.includes('dao_lu') ? 1.4 : 1);   // chí hướng chỉ tăng ý muốn
  // ---- giờ ----
  const nguoiG = p => { const t = TH.idx(); if (!p.yd || p.yd.th !== t) p.yd = { th: t, g: 0 }; return p.yd; };
  YD.du = (a, b, k) => { const c = CF.gio[k]; return nguoiG(a).g + c <= CF.gioMax + 1e-9 && nguoiG(b).g + c <= CF.gioMax + 1e-9; };
  YD.tieu = (a, b, k) => { const c = CF.gio[k]; nguoiG(a).g += c; nguoiG(b).g += c; };
  // chi_diem_npc: chỉ ứng viên có giờ trùng trong sổ (không có sổ nút đó → như cũ) và còn giờ
  YD.cung = (C, ds) => ds.filter(q => { const g = SC.gioDoi(C.node, C, q); return (g == null || g >= CF.gio.chi - 1e-9) && YD.du(C, q, 'chi'); });
  // ---- loại mối ----
  const loai = (a, b) => {
    if (a.dl === b.id && b.dl === a.id) return a.vc ? 'vc' : 'yeu';
    if (a.dlCua === b.id || b.dlCua === a.id) return 'yeu';
    if (REL[relKey(a.id, b.id)] === 'thay_tro') return 'thay';
    if (GD.huyet(a, b)) return 'nha';
    if (quy(a, b) >= CF.aThan && quy(b, a) >= CF.aThan) return 'ban';
    return null;
  };
  const doc = (a, b) => (a.tuMat || []).includes(b.id) || (b.tuMat || []).includes(a.id);
  const doiMoi = (a, b) => a !== b && song(a) && song(b) && a.gioi !== b.gioi && a.dl == null && b.dl == null && a.dlCua == null && b.dlCua == null && !REL[relKey(a.id, b.id)] && !GD.nguoiNha(a, b) && !(window.QHN && (QHN.tang(a) || QHN.tang(b)));
  // ---- hai bên cùng cân nhắc ----
  let rn = 0;
  // CHON riêng của YD: hạt theo (tháng, người, nhãn, lần) — không dùng bộ đếm của GDX (không lưu, lệch sau khi nạp)
  const ch = (p, tag, boi) => { if (window.CNG && !(window.CF_GD && CF_GD.cu)) { const cx = CNG.chon(p, tag, boi); if (cx !== undefined) return cx; } let n = 0; const w = Object.assign({ gd_nen: 1 }, p.tag_w || {}); return CHON.chon({ ds: Object.keys(boi), w, x: {}, ct: CHON.CT, boi, r: () => rb('c', p.id, tag, n++) }); };
  YD.ch = ch;
  const muon = (p, tag, act, w) => ch(p, tag, { gd_binh_yen: 1.2, [act]: w }) === act;
  const cungMuon = (a, b, tag, act, wa, wb) => muon(a, tag + a.id, act, wa) && muon(b, tag + b.id, act, wb);
  const thanh = (p, q, t) => {
    REL[relKey(p.id, q.id)] = 'dao_lu'; p.dl = q.id; q.dl = p.id; them(p, q, 20);
    [p, q].forEach(z => { z.sn = (z.sn || []).filter(s => s !== 'dao_lu'); if (z.ch && z.ch.id === 'dao_lu') z.ch = { id: 'che_cho', tu: t }; });
    dem('yd_thanh'); if (window.CHH && CHH.dem) CHH.dem.dao_lu = (CHH.dem.dao_lu || 0) + 1; if (window.SU) SU.ghi('dao_lu', p, q, p.node, {});
  };
  const yeuTay = (X, Y, ov, used, t) => {
    if (!doiMoi(X, Y) || doc(X, Y) || (X.bt > 0) || (Y.bt > 0)) return;
    const h = hop(X, Y), ta = quy(X, Y), tb = quy(Y, X), bm = 0.3 + 0.6 * Math.max(0, h) + Math.min(0.4, ov / 24);
    if (Math.min(ta, tb) >= CF.toA) {      // đủ quý: người quý hơn tỏ tình
      const A = ta >= tb ? X : Y, B = A === X ? Y : X, k = A.id + '>' + B.id;
      if ((A.ydTu || {})[B.id] != null && t - A.ydTu[B.id] < CF.nguoiTu) return;
      if (!YD.du(A, B, 'to_tinh')) return;
      if (!muon(A, 'tt' + B.id, 'gd_to_tinh', (0.3 + 0.5 * quy(A, B) / 100 + 0.4 * Math.max(0, hop(A, B))) * tgd(A))) return;
      YD.tieu(A, B, 'to_tinh'); dem('yd_to_tinh');
      const vi = 'gd_dap_nhan', tu = 'gd_dap_tu', c = ch(B, 'dn' + A.id, { [vi]: (0.3 + 0.6 * quy(B, A) / 100 + 0.4 * Math.max(0, hop(B, A))) * tgd(B), [tu]: 0.7 });
      if (c === vi) thanh(A, B, t); else { dem('yd_tu'); (A.ydTu || (A.ydTu = {}))[B.id] = t; them(A, B, -CF.mat); }
      return;
    }
    if (used[0] + CF.gio.o_ben > ov + 1e-9 || !YD.du(X, Y, 'o_ben')) return;
    if (!cungMuon(X, Y, 'ob', 'gd_o_ben', bm * tgd(X), bm * tgd(Y))) return;
    used[0] += CF.gio.o_ben; YD.tieu(X, Y, 'o_ben'); them(X, Y, CF.oBenA); dem('yd_o_ben');
  };
  // ---- HẸN NHAU (kế hoạch tháng) ----
  // Đầu tháng, trước khi lập kế hoạch: người có mối thân tự cân nhắc (CHON) có rủ không, người kia cân nhắc nhận / từ chối.
  // Nhận → một đoạn chung cố định (nút + giờ) chèn vào cả hai kế hoạch (nhu_cau.js: NKH.hen). Đoạn chung là việc tu thật (tu_luyen / tham_ngo / tham_hiem) của cả hai.
  const CFh = Object.assign(CF, { henMax: 1, henMaxDoi: 2, n: 0.25, kChia: 0.8, kGiu: 0.1, san: 0.8, quyChia: 2, tuHen: 1, giaTu: 0.12 });
  let HI = null, HIs = null;
  const hdx = () => { const H = S.hnh; if (!H) return {}; if (HIs !== H || HI.n !== H.l.length) { HI = { n: H.l.length, m: {} }; HIs = H; H.l.forEach(a => { (HI.m[a.a] || (HI.m[a.a] = [])).push(a); (HI.m[a.b] || (HI.m[a.b] = [])).push(a); }); } return HI.m; };
  const tenViec = { gd_song_tu: 'tu_luyen', gd_cung_luyen: 'tu_luyen', gd_cung_ngo: 'tham_ngo', gd_ru_di: 'tham_hiem' };
  const gioViec = { gd_song_tu: 'luyen', gd_cung_luyen: 'luyen', gd_cung_ngo: 'ngo', gd_ru_di: 'ru' };
  // song tu: chỉ đạo lữ (người yêu, vợ chồng); công hai bên nhân thêm CF.nSong; người cô độc / nhạt gắn / dè dặt ít song tu (người đó vẫn cùng luyện với người khác như thường)
  CF.nSong = 1.2; CF.hsSong = 1.3;
  if (window.CHON && CHON.CT.gd_cung_luyen) CHON.CT.gd_song_tu = Object.assign({}, CHON.CT.gd_cung_luyen);
  const mo = p => Math.max(0.1, 1 - 0.8 * CN.tg(p, 'co_doc', 'nhat_gan', 'da_nghi'));
  const G = () => TH.CF.gioThang;
  const gan = (a, b) => a.node === b.node || (typeof ADJ !== 'undefined' && ADJ[a.node] && ADJ[a.node][b.node] != null);
  // ---- lỡ hẹn: tháng trước một bên tới mà bên kia không tới ----
  // bên chờ tự cân nhắc (CHON) bỏ qua hay giận; có lý do rõ (bị thương, đang đi xa) thì dễ thông cảm. Giận → quý giảm, ghi vào sổ cãi (gd_xau: dứt tình / từ mặt chỉ có lý do khi vừa cãi); lần sau ít rủ người đó (3 tháng).
  CF.gianHen = 5; CF.lanSau = 20; CF.nhoLo = 3; CF.thongCam = 0.25;
  const loHen = (old, t) => {
    for (const a of old.l) {
      const dA = a.d[a.a] !== undefined, dB = a.d[a.b] !== undefined; if (dA === dB) continue;
      const W = NPCS[dA ? a.a : a.b], M = NPCS[dA ? a.b : a.a]; if (!song(W) || !song(M)) continue;
      const co = (M.bt > 0 || M.di) ? CF.thongCam : 1; dem('yd_lo_hen');
      (W.hnhLo || (W.hnhLo = {}))[M.id] = t;
      const c = ch(W, 'lo' + M.id + '|' + a.id, { gd_binh_yen: 1.2, gd_gian_hen: (0.3 + 0.5 * (1 - quy(W, M) / 100)) * co });
      if (c !== 'gd_gian_hen') { dem('yd_bo_qua_hen'); continue; }
      dem('yd_gian_hen'); them(W, M, -CF.gianHen); if (S.gd) (S.gd.gian || (S.gd.gian = {}))[[W.id, M.id].sort().join('|')] = t;
      if (window.XH && XH.ghi && W.node === S.node) XH.ghi(`${W.ten} chờ ${M.ten} ở chỗ hẹn mà không thấy tới, giận.`, W.node);
    }
  };
  const henDung = () => {
    const t = TH.idx(); if (S.hnh && S.hnh.th === t) return; const cu = S.hnh; const H = S.hnh = { th: t, l: [] }; HIs = null; if (window.HNC) try { HNC.dung(H); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    if (cu && cu.th === t - 1) try { loHen(cu, t); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    const ban = {}, B = S.bond || {};
    for (const k in B) { const o = B[k]; if (o.a < CF.aThan) continue; const i = k.indexOf('>'), x = +k.slice(0, i), y = +k.slice(i + 1); if (isNaN(x) || isNaN(y)) continue; const r = B[y + '>' + x]; if (r && r.a >= CF.aThan) (ban[x] || (ban[x] = [])).push(y); }
    const co = {}; let n = H.l.length; H.l.forEach(a => { if (a.b === 'nc') co[a.a] = 9; });
    for (const p of NPCS) {
      if (!song(p) || !NODE[p.node] || p.bt > 0 || p.di || (NKH.hoan && NKH.hoan(p))) continue;
      const mx = (p.dl != null ? CF.henMaxDoi : CF.henMax); if ((co[p.id] || 0) >= mx) continue;
      const ds = new Set(); if (p.dl != null) ds.add(p.dl); const th = window.NHO && NHO.thayCua(p); if (th) ds.add(th.id);
      (ban[p.id] || []).forEach(i => ds.add(i)); if (p.gd) [p.gd.cha, p.gd.me].forEach(i => { if (i != null && i !== 'nc') ds.add(i); });
      let best = null, bv = -1;
      for (const i of ds) { const q = NPCS[i]; if (!song(q) || q === p || !NODE[q.node] || q.bt > 0 || q.di || (co[q.id] || 0) >= (q.dl != null ? CF.henMaxDoi : CF.henMax) || doc(p, q) || (NKH.hoan && NKH.hoan(q)) || !gan(p, q)) continue;
        const kd = loai(p, q); if (!kd) continue; const lo = p.hnhLo && p.hnhLo[q.id], v = quy(p, q) + 20 * (CF.kind[kd] || 0) + rb('hq', p.id, q.id) * 8 - (lo != null && t - lo <= CF.nhoLo ? CF.lanSau : 0); if (v > bv) { bv = v; best = [q, kd]; } }
      if (!best) continue; const q = best[0], kd = best[1], kb = CF.kind[kd] || 0, qa = quy(p, q) / 100, qb = quy(q, p) / 100;
      const chung = p.kn && q.kn && Object.keys(p.kn).some(id => q.kn[id]);
      const ds2 = ['gd_cung_luyen']; if (kd === 'yeu' || kd === 'vc') ds2.push('gd_song_tu'); if (chung) ds2.push('gd_cung_ngo'); if (window.CD && (CD.coHiem(p.node) || CD.coHiem(q.node))) ds2.push('gd_ru_di');
      const boi = { gd_binh_yen: 1.2 }; ds2.forEach(d => boi[d] = (0.3 + 0.4 * qa + kb) * (d === 'gd_song_tu' ? CF.hsSong * mo(p) : 1));
      const c = ch(p, 'hen' + q.id, boi); if (!ds2.includes(c)) continue; dem('yd_moi');
      if (!muon(q, 'hen' + p.id, c, (0.3 + 0.4 * qb + kb) * (c === 'gd_song_tu' ? CF.hsSong * mo(q) : 1))) { dem('yd_hen_tu'); them(p, q, -1); continue; }
      const dur = CF.gio[gioViec[c]], nd0 = rb('nd', p.id, q.id) < 0.5 ? p.node : q.node, lim = 0.65 * G() - dur, di = p.node === q.node ? 0 : Math.max(0.5, window.DG ? Math.max(DG.gio(p, p.node, q.node), DG.gio(q, p.node, q.node)) : ADJ[p.node][q.node] / TH.CF.kmGio), lo = 1 + di;
      if (lo > lim) { dem('yd_hen_xa'); continue; }
      /* B7b: hẹn tại nhà — bên nào mời được bên kia (DEN.moi) thì có xác suất CF.pNha hẹn ngay ở nhà bên đó (nút nhà = nút chủ đang đứng, nên không đổi đường đi) */
      let nd = nd0, chuNha = null; if (window.DEN && rb('nha', p.id, q.id) < CF.pNha) { const mp = DEN.moiCom(p, q), mq = DEN.moiCom(q, p); if (mp || mq) { chuNha = mp && mq ? (rb('chu', p.id, q.id) < 0.5 ? p : q) : (mp ? p : q); nd = chuNha.node; } }
      const t0 = +(lo + rb('t0', p.id, q.id) * (lim - lo)).toFixed(1);
      H.l.push(Object.assign({ id: n++, a: p.id, b: q.id, nd, act: tenViec[c], v: c, t0, t1: +(t0 + dur).toFixed(1), d: {}, nac: {} }, chuNha ? { nha: chuNha.id } : null)); if (chuNha) dem('yd_hen_nha'); co[p.id] = (co[p.id] || 0) + 1; co[q.id] = (co[q.id] || 0) + 1; dem('yd_hen');
    }
  };
  const l0 = NKH.lap; NKH.lap = function (p, t0) { if (!t0 && CF.bat) try { henDung(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return l0.apply(this, arguments); };
  NKH.hen = (p, t0) => { if (!CF.bat || p.bt > 0 || !S.hnh || S.hnh.th !== TH.idx()) return null; const L = hdx()[p.id]; if (!L) return null; for (const a of L) if ((a.cho ? !a.xong : a.d[p.id] === undefined) && a.t1 > t0 + 0.01 && !a.huy) return a; return null; };
  const bien = (p, s) => ({ k: s[0], nac: p.nac, td: p.td || 0, hid: p.hoc ? p.hoc.id : null, htd: p.hoc ? p.hoc.td : 0 });
  NKH.henTruoc = (p, s) => (S.hnh && S.hnh.l[s[5]] && !S.hnh.l[s[5]].cho ? bien(p, s) : null);
  const lay = (p, sn) => sn.k === 'tham_ngo' ? (p.hoc && p.hoc.id === sn.hid ? Math.max(0, p.hoc.td - sn.htd) : 0) : (p.nac === sn.nac ? Math.max(0, (p.td || 0) - sn.td) : 0);
  const dat = (p, sn, dl) => { if (!dl) return; if (sn.k === 'tham_ngo') { if (p.hoc && p.hoc.id === sn.hid) p.hoc.td = Math.max(0, p.hoc.td + dl); } else if (p.nac === sn.nac) p.td = Math.max(0, Math.min(window.DP ? DP.can(p.nac + 1) : 1e9, (p.td || 0) + dl)); };
  NKH.henSau = (p, s, sn) => {
    const a = S.hnh && S.hnh.l[s[5]]; if (!a || a.d[p.id] !== undefined) return;
    a.d[p.id] = lay(p, sn); a.nac[p.id] = p.nac; (a.sn || (a.sn = {}))[p.id] = sn;
    const o = NPCS[p.id === a.a ? a.b : a.a]; if (!o || a.d[o.id] === undefined) return;
    try { chia(a, p, o, sn, a.sn[o.id]); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    dem('yd_' + gioViec[a.v]); if (a.v === 'gd_song_tu') dem('yd_song_tu'); them(p, o, CF.quyHe); delete a.sn; anCom(a, p, o);
  };
  // B7c: hẹn tại nhà xong (cả hai đã tới) → chủ đãi khách bữa cơm từ kho nhà (DEN.CF.comKho), ân khách→chủ tăng DEN.CF.anCom; kho hết thì chỉ ngồi chơi không đãi
  const anCom = (a, p, o) => {
    if (a.nha == null || !window.DEN || a.com) return; a.com = 1;
    const chu = NPCS[a.nha], khach = chu === p ? o : p, h = chu && DEN.nhaCua(chu); if (!h || !song(khach)) return;
    DEN.gapNha(khach, chu);   // B7e: ở nhà chủ thì gặp người trong nhà
    DEN.tromNha(khach, chu);   // B7f: khách có thể nhân dịp trộm nhà chủ
    if (!DEN.coCom(chu)) { dem('den_het_com'); return; }
    h.kho.an = +(h.kho.an - DEN.CF.comKho).toFixed(2); const z = QH.cap(khach, chu); z.a = cl((z.a || 0) + DEN.CF.anCom, 0, 100); dem('den_com'); dem('den_com_kho', DEN.CF.comKho);
  };
  // cùng tu: gộp điểm hai bên × (1 + n), chia lại; k = mức người thu được nhiều hơn chịu san sẻ, do chính người đó cân nhắc (CHON gd_chia_cong, tính cách quyết)
  const chia = (a, p, o, sp, so) => {
    const gp = a.d[p.id], go = a.d[o.id], tong = gp + go; if (!(tong > 1e-9) || p.nac !== a.nac[p.id] || o.nac !== a.nac[o.id]) return;
    const man = gp >= go ? p : o, yeu = man === p ? o : p, gm = a.d[man.id], gy = a.d[yeu.id], kd = loai(man, yeu) || 'ban';
    const boi = 0.3 + 0.4 * quy(man, yeu) / 100 + ({ thay: 0.5, nha: 0.4, yeu: 0.2, vc: 0.2, ban: 0 }[kd] || 0);
    const chiaDi = ch(man, 'cc' + yeu.id, { gd_binh_yen: 1.2, gd_chia_cong: boi }) === 'gd_chia_cong', k = chiaDi ? CF.kChia : CF.kGiu, bf = 1 + CF.n + (a.v === 'gd_song_tu' ? CF.nSong : 0), m = tong / 2, P = tong * bf;
    let nm = (gm + k * (m - gm)) * bf; const lo = CF.san * gm; if (nm < lo) nm = lo; const ny = P - nm;
    dat(man, man === p ? sp : so, nm - gm); dat(yeu, yeu === p ? sp : so, ny - gy);
    dem(chiaDi ? 'yd_chia' : 'yd_giu'); if (chiaDi) them(man, yeu, CF.quyChia);
  };
  YD.thang = () => {
    GD.dam(); if (!S.gd || !CF.bat) return; const t = TH.idx(); if (S.gd.ydT === t) return; S.gd.ydT = t; rn = 0;
    const seen = new Set();
    for (const nd of SC.nutCo()) {
      const C = SC.capNut(nd); if (!C) continue;
      for (const [X, Y, ov] of C) {
        if (!song(X) || !song(Y) || !NODE[X.node] || !NODE[Y.node]) continue;
        const k = X.id < Y.id ? X.id + '|' + Y.id : Y.id + '|' + X.id, used = seen.has(k) ? null : [0]; if (!used) continue; seen.add(k);
        const kind = loai(X, Y);
        if (!kind || kind === 'ban') yeuTay(X, Y, ov, used, t);
      }
    }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { YD.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
