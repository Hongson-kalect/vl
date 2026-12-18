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
  const CF = { bat: true, gioMax: 10, gio: { o_ben: 2, to_tinh: 0.5, luyen: 3, ngo: 4, ru: 4, chi: 2 }, oBenA: 3, toA: 45, aThan: 60, nguoiTu: 12, mat: 8, thanTu: 3, lanCap: 3, kind: { vc: 0.3, yeu: 0.3, thay: 0.2, nha: 0.2, ban: 0 }, quyHe: 3, chi: 1.8 };   // tạm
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
  const muon = (p, tag, act, w) => GDX.chon(p, tag, { gd_binh_yen: 1.2, [act]: w }) === act;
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
      const vi = 'gd_dap_nhan', tu = 'gd_dap_tu', c = GDX.chon(B, 'dn' + A.id, { [vi]: (0.3 + 0.6 * quy(B, A) / 100 + 0.4 * Math.max(0, hop(B, A))) * tgd(B), [tu]: 0.7 });
      if (c === vi) thanh(A, B, t); else { dem('yd_tu'); (A.ydTu || (A.ydTu = {}))[B.id] = t; them(A, B, -CF.mat); }
      return;
    }
    if (used[0] + CF.gio.o_ben > ov + 1e-9 || !YD.du(X, Y, 'o_ben')) return;
    if (!cungMuon(X, Y, 'ob', 'gd_o_ben', bm * tgd(X), bm * tgd(Y))) return;
    used[0] += CF.gio.o_ben; YD.tieu(X, Y, 'o_ben'); them(X, Y, CF.oBenA); dem('yd_o_ben');
  };
  const dong = (X, Y, ov, used, kind) => {
    if ((X.bt > 0) || (Y.bt > 0) || doc(X, Y)) return;
    const nd = X.node, kb = CF.kind[kind] || 0, qx = quy(X, Y) / 100, qy = quy(Y, X) / 100, r = () => rb('a', X.id, Y.id, rn++);
    const chung = X.kn && Y.kn && Object.keys(X.kn).some(id => Y.kn[id]);
    const ds = [['gd_cung_luyen', 'luyen', 'tu_luyen'], chung ? ['gd_cung_ngo', 'ngo', 'tham_ngo'] : null, window.CD && CD.coHiem(nd) ? ['gd_ru_di', 'ru', 'tham_hiem'] : null].filter(Boolean);
    for (let n = 0; n < CF.lanCap; n++) {
      // người khởi xướng chọn một việc trong số còn đủ giờ; người kia cũng phải muốn
      const A = rb('i', X.id, Y.id, n) < 0.5 ? X : Y, B = A === X ? Y : X, qa = quy(A, B) / 100, qb = quy(B, A) / 100;
      const kha = ds.filter(d => used[0] + CF.gio[d[1]] <= ov + 1e-9 && YD.du(X, Y, d[1])); if (!kha.length) return;
      const boi = {}; kha.forEach(d => boi[d[0]] = 0.3 + 0.4 * qa + kb);
      boi.gd_binh_yen = 1.2;
      const c = GDX.chon(A, 'dg' + B.id + '|' + n, boi); const d = kha.find(z => z[0] === c); if (!d) return;
      if (!muon(B, 'dg' + A.id + '|' + n, d[0], 0.3 + 0.4 * qb + kb)) continue;
      used[0] += CF.gio[d[1]]; YD.tieu(X, Y, d[1]); them(X, Y, CF.quyHe); dem('yd_' + d[1]);
      try { NHQ.ap(X, d[2], r); NHQ.ap(Y, d[2], r); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    }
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
        if (kind) dong(X, Y, ov, used, kind); if (!kind || kind === 'ban') yeuTay(X, Y, ov, used, t);
      }
    }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { YD.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
