/* BTH — N7: báo thù (C4), chuộc người bị giam (C11), lánh nạn (C12) (the_gioi/126). Tắt bằng ?bth=0.
   • Quét sổ sự: ai bị giết (chet có kẻ ra tay) → người thân thiết với nạn nhân (bạn a ≥ CF.thanA, tối đa CF.toiDa) mang MỤC TIÊU báo thù `p.mt = {loai:'bao_thu', tieu(kẻ giết), nan, ngay, han}`.
   • (U3) BTH chỉ giữ mục tiêu: nâng nền hận lên CF.hanNen, đi tìm (DCH 'bao_thu') khi đủ sức, TU LUYỆN CHỜ khi yếu (trọng số tu_luyen ×1,8), hết hạn (24 tháng) thì thôi.
     Việc RA TAY (đánh / sinh tử / ám sát qua NHO.amSat / giết) do HQ.bao quyết theo nấc leo thang; BTH không còn tự đấu, thuê, ép lánh, hay cộng/trừ hận.
   • Không giết người đứng đầu (vital). Mỗi người báo thù ra tay tối đa một lần / 3 tháng.
   • Chuộc: người bị giam còn > 1 tháng được bạn thân giàu nhất (a ≥ 50) bỏ bạc chuộc, ghi ơn. */
(function () {
  'use strict';
  if (!window.NHO || !window.XH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]bth=0(&|$)/.test(location.search), thanA: 55, toiDa: 3, du: 1.0, han: 24, hanNen: 60, cach: 3, nguoi: 1.8, chuoc: 3, giaMuon: 1.3, nghi: 20 };
  const BTH = window.BTH = { CF, dem: {} };
  const dem = k => { BTH.dem[k] = (BTH.dem[k] || 0) + 1; const d = S.xh && S.xh.dem; if (d) d['bth_' + k] = (d['bth_' + k] || 0) + 1; };
  const { tg, bd, luong } = NHO, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const D = () => S.bth || (S.bth = { cuoi: 0 });
  const rb = (...k) => RNG.bam(['bth', ...k].join('|')), sm = p => XH.sm(p), tuoi = p => Math.round((S.ngay - (p.mt ? p.mt.ngay : S.ngay)) / 30);
  // nguồn tin: NHO.nguonTin do he/tin_npc.js (TNP, A3 tin lan NPC–NPC theo tháng) định nghĩa; chưa nạp thì không biết chỗ
  NHO.nguonTin = NHO.nguonTin || (() => null);
  BTH.thang = () => {
    const d = D(), L = S.su || [];
    for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (e.id <= d.cuoi) break; if (e.loai !== 'chet' || e.a == null || e.b == null) continue;
      const K = NPCS[e.a], V = NPCS[e.b]; if (!K || !V || K.chet || K.id === V.id) continue; let n = 0;
      const ds = []; for (const p of NPCS) { if (p.vo || p.chet || p === K || p === V || p.mt) continue; const b = bd(p, V), nha = !!(window.GD && GD.nguoiNha(p, V)); if (b && (nha || (b.a >= CF.thanA && b.a >= 0))) ds.push({ p, a: b.a + 20 * tg(p, 'trong_nghia', 'thuong_gia_dinh') + (nha ? 100 : 0) }); }   /* người nhà đứng đầu */
      ds.sort((x, y) => y.a - x.a); for (const o of ds) { if (n >= CF.toiDa) break; o.p.mt = { loai: 'bao_thu', ly: 'bao_thu', tieu: K.id, nan: V.id, ngay: S.ngay, han: S.ngay + SU.MO(CF.han), ra: null }; const q = QH.cap(o.p, K); q.h = Math.max(q.h, CF.hanNen); n++; dem('co_muc'); if (window.SU) SU.ghi('bao_thu', o.p, K, o.p.node, { nan: V.id, nguon: e.id }); } }
    if (L.length) d.cuoi = L[L.length - 1].id;
    for (const p of NPCS) { if (p.vo || p.chet) continue;
      if (p.bm && !p.mt) { p.mt = { loai: 'bao_thu', ly: 'bao_thu', tieu: p.bm.sat, nan: p.bm.nan, ngay: p.bm.ngay, han: p.bm.han, ra: p.bm.ra, di: p.bm.di }; } delete p.bm;   // save cũ (trước U2)
      if (p.mt && p.mt.loai === 'bao_thu') {
        const m = p.mt, K = NPCS[m.tieu];
        if (!K || K.chet) { p.mt = null; dem('muc_het_kẻ'); continue; }
        if (S.ngay > m.han) { p.mt = null; dem('nguoi_thu'); continue; }   // hết hạn: thôi (hận phai theo quan hệ, không trừ tay)
        if (XH.vital(K)) { p.mt = null; dem('bo_vital'); continue; }
        // U3: BTH chỉ giữ mục tiêu + đi tìm + chờ. Ra tay (đánh / sinh tử / ám sát / giết) do HQ.bao quyết theo nấc leo thang và hận (nền hận ≥ CF.hanNen)
        // ---- NHU CẦU: hận (nền bond) × tính cách × nợ ơn với nạn nhân, nguôi dần theo tuổi mục tiêu ----
        const b = bd(p, K) || { h: 0 }, V = NPCS[m.nan], oV = V ? bd(p, V) : null, tuoiTh = (S.ngay - m.ngay) / 30;
        let nc = cl((b.h - 40) / 60, 0, 1) * (0.6 + 0.8 * tg(p, 'hay_ghet', 'tan_bao', 'trong_nghia', 'thuong_gia_dinh', 'hieu_thang')) * (1 + (oV && oV.n ? Math.min(0.5, oV.n / 100) : 0)) * (1 - tuoiTh / (CF.han * 2));
        // thừa nước đục thả câu: kẻ thù đang thương / trọng thương → người hận sâu, tâm địa xấu càng muốn ra tay ngay (người nhân hậu ít chớp thời cơ)
        const coHoi = (K.nang ? 0.4 : K.bt > 0 ? 0.2 : 0) * (0.3 + 1.2 * tg(p, 'am_hiem', 'ta_ac', 'tan_bao', 'hay_ghet') + 0.8 * cl((b.h - 60) / 40, 0, 1) - 0.8 * tg(p, 'nhan_tu', 'chinh_truc'));
        nc = nc * (1 + Math.max(0, coHoi) * 1.5);
        // ---- KHẢ THI: mình khoẻ, không bị giam / thương nặng; kẻ thù không phải người đứng đầu (đã loại) ----
        const kho = !((p.giam || 0) > S.ngay || p.nang || (p.bt || 0) > 3);
        // sức hiệu dụng có tính thương của CẢ HAI bên (thương làm yếu như tụt cảnh giới)
        const eff = x => sm(x) * (x.nang ? 0.5 : x.bt > 3 ? 0.75 : x.bt > 0 ? 0.92 : 1);
        // ---- BIẾT VỊ TRÍ: thấy tận mắt, hoặc đã nghe tin lan (TNP) về vụ gần nhất của kẻ thù; tới nơi mà không thấy thì mất dấu ----
        if (p.node === K.node) m.vt = K.node;
        else { const nd = NHO.nguonTin(p, K); if (nd != null) m.vt = nd; }
        if (m.vt != null && m.vt !== K.node && p.node === m.vt) { m.vt = null; dem('mat_dau'); }
        const r = eff(p) / Math.max(1, window.UL ? eff(K) / Math.max(1e-9, XH.sm(K)) * UL.sm(p, K) : eff(K)), cung = p.node === K.node, biet = m.vt != null;
        m.di = biet && r >= CF.du * 0.8;   // biết chỗ và đủ sức thì đi tìm (DCH dẫn tới nơi biết, không phải nơi thật)
        if (!biet) dem('chua_biet_cho');
        if (!m.di) dem('tu_luyen_cho');
        // ---- CHỌN: công khai (cùng nút, cần đủ sức) / ám sát (tự tay hoặc thuê, có thể khi yếu hơn; kẻ yếu / bị thương dễ bị hạ) / chờ ----
        if (kho && nc > 0.25 && (m.ra == null || TH.idx() - TH.idx(m.ra) >= CF.cach)) {
          const pWin = cl(0.5 * r, 0.05, 0.95), dungCam = tg(p, 'dung_cam', 'tan_bao', 'hieu_thang'), luat = (XH.coQuan(K.node) ? 1 : 0.4);
          // 139 G.16: chọn qua CN (rửa hận = xác suất thành × hận; khí phách theo tính cách ↔ phép nước); quy bạc K = 3 lần phí trọ, giữ tỉ lệ công thức cũ
          const GK = CN.G() * 3, ctx = x => Object.assign({ khoa: 'bth' + K.id + '|' + TH.idx() }, x); let k = 'cho', v = -Infinity;
          const ung = [['bt_cho', ctx({ nhan: 0.3 * (1 - nc) })]];
          if (cung && r >= CF.du) ung.push(['bt_cong', ctx({ p: nc * pWin + 0.5 * Math.max(0, coHoi), khi: 0.3 * dungCam, luat: 0.25 * luat })]);
          if (biet && !NHO.nham(K)) ung.push(['bt_ams', ctx({ p: nc * cl(0.35 + 0.3 * (1 - Math.min(1, r)) + Math.max(0, coHoi), 0.1, 0.9), luat: 0.1 * luat + 0.05 })]);
          for (const [id, cx] of ung) { const x = CN.xet(p, id, cx); if (x.diem != null && x.diem > v) { v = x.diem; k = id.slice(3); } }
          dem('chon_' + k);
          if (k === 'cong') { m.ra = S.ngay; dem('ra_tay'); const kq = NHO.gt(p, K, { loai: 'sinh_tu', chet: true, node: K.node, X: p }); if (window.SU) SU.ghi('bao_thu', p, K, K.node, { nguon: (() => { const L = S.su || []; for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (e.loai === 'chet' && e.a === K.id && e.b === m.nan) return e.id; } return null; })(), thang: kq.thang && kq.thang.id, chet: !!kq.chet }); if (kq.chet === K) { dem('bao_xong'); p.mt = null; } else if (kq.chet === p) dem('bao_chet'); }
          else if (k === 'ams') { m.ra = S.ngay; if (NHO.amSat(p, K, 'bao_thu')) dem('thue_bao_thu'); }
        }
      }
      // chuộc người bị giam
      if (!p.bcoc && (p.giam || 0) - S.ngay > SU.MO(1)) {   // con tin bắt cóc (p.bcoc) do bat_coc.js lo, không phải tù nha môn
      let best = null; for (const f of NPCS) { if (f === p || f.vo || f.chet || (f.giam || 0) > S.ngay) continue; const b = bd(f, p); if (!b || b.a < 50 || b.h >= 30 || (f.bac || 0) < luong(p) * CF.chuoc) continue; if (!best || b.a > best.a) best = { f, a: b.a }; }
        if (best) { const gia = Math.round(luong(p) * CF.chuoc); best.f.bac -= gia; const qd = NPCS.find(o => !o.vo && !o.chet && o.node === p.node && (o.tp === 'quan_lai' || o.tp === 'quan_nhan') && (o.giam || 0) <= S.ngay); if (qd) qd.bac = (qd.bac || 0) + gia; else dem('chuoc_chim'); p.giam = S.ngay;   // tiền bảo lãnh vào tay quan ở nút (không có thì là khoản chìm, có đếm)
         NHO.on(p, best.f, 15, 'chuoc'); dem('chuoc'); if (window.SU) SU.ghi('chuoc', best.f, p, p.node, { gia }); } }
    } };
  BTH.den = p => { if (!p.mt || !p.mt.di || p.mt.vt == null) return null; const K = NPCS[p.mt.tieu]; return K && !K.chet ? p.mt.vt : null; };
  const bd0 = NKH.boiDi; NKH.boiDi = p => { const o = bd0 ? bd0(p) : null; if (CF.bat && p.mt && p.mt.di === false) { const r = Object.assign({}, o || {}); r.tu_luyen = (r.tu_luyen == null ? 1 : r.tu_luyen) * CF.nguoi; return r; } return o; };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.bth) { tk.bth = t; BTH.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
