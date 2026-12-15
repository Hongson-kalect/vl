/* BTH — N7: báo thù (C4), chuộc người bị giam (C11), lánh nạn (C12) (the_gioi/126). Tắt bằng ?bth=0.
   • Quét sổ sự: ai bị giết (chet có kẻ ra tay) → người thân thiết với nạn nhân (bạn a ≥ CF.thanA, tối đa CF.toiDa) mang MỤC TIÊU báo thù `p.mt = {loai:'bao_thu', tieu(kẻ giết), nan, ngay, han}`.
   • Mỗi tháng người báo thù cân sức với kẻ giết: đủ sức (≥ CF.du) → đi tìm (DCH 'bao_thu') rồi đấu sinh tử (NHO.gt); thiếu sức → có bạc thì thuê (NHO.dat ám sát), không thì
     TU LUYỆN CHỜ (trọng số tu_luyen ×1,8) tới hạn (24 tháng) rồi nguôi (thù −20). Kẻ giết yếu hơn nhiều bị săn thì LÁNH (p.lanh → DCH).
   • Không giết người đứng đầu (vital). Mỗi người báo thù ra tay tối đa một lần / 3 tháng.
   • Chuộc: người bị giam còn > 1 tháng được bạn thân giàu nhất (a ≥ 50) bỏ bạc chuộc, ghi ơn. */
(function () {
  'use strict';
  if (!window.NHO || !window.XH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]bth=0(&|$)/.test(location.search), thanA: 55, toiDa: 3, du: 1.0, han: 24, nguoi: 1.8, chuoc: 3, giaMuon: 1.3, nghi: 20 };
  const BTH = window.BTH = { CF, dem: {} };
  const dem = k => { BTH.dem[k] = (BTH.dem[k] || 0) + 1; const d = S.xh && S.xh.dem; if (d) d['bth_' + k] = (d['bth_' + k] || 0) + 1; };
  const { tg, bd, luong } = NHO, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const D = () => S.bth || (S.bth = { cuoi: 0 });
  const sm = p => XH.sm(p), tuoi = p => Math.round((S.ngay - (p.mt ? p.mt.ngay : S.ngay)) / 30);
  BTH.thang = () => {
    const d = D(), L = S.su || [];
    for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (e.id <= d.cuoi) break; if (e.loai !== 'chet' || e.a == null || e.b == null) continue;
      const K = NPCS[e.a], V = NPCS[e.b]; if (!K || !V || K.chet || K.id === V.id) continue; let n = 0;
      const ds = []; for (const p of NPCS) { if (p.vo || p.chet || p === K || p === V || p.mt) continue; const b = bd(p, V); if (b && b.a >= CF.thanA && b.a >= 0) ds.push({ p, a: b.a + 20 * tg(p, 'trong_nghia', 'thuong_gia_dinh') }); }
      ds.sort((x, y) => y.a - x.a); for (const o of ds) { if (n >= CF.toiDa) break; o.p.mt = { loai: 'bao_thu', ly: 'bao_thu', tieu: K.id, nan: V.id, ngay: S.ngay, han: S.ngay + SU.MO(CF.han), ra: null }; const q = QH.cap(o.p, K); q.h = cl(q.h + 25, 0, 100); n++; dem('co_muc'); if (window.SU) SU.ghi('bao_thu_muc', o.p, K, o.p.node, { nan: V.id }); } }
    if (L.length) d.cuoi = L[L.length - 1].id;
    for (const p of NPCS) { if (p.vo || p.chet) continue;
      if (p.bm && !p.mt) { p.mt = { loai: 'bao_thu', ly: 'bao_thu', tieu: p.bm.sat, nan: p.bm.nan, ngay: p.bm.ngay, han: p.bm.han, ra: p.bm.ra, di: p.bm.di }; } delete p.bm;   // save cũ (trước U2)
      if (p.mt && p.mt.loai === 'bao_thu') {
        const m = p.mt, K = NPCS[m.tieu];
        if (!K || K.chet) { p.mt = null; dem('muc_het_kẻ'); continue; }
        if (S.ngay > m.han) { p.mt = null; const q = QH.cap(p, K); q.h = Math.max(0, q.h - CF.nghi); dem('nguoi_thu'); continue; }
        if (p.bt > 0 || (p.giam || 0) > S.ngay || XH.vital(K)) { if (XH.vital(K)) { p.mt = null; dem('bo_vital'); } continue; }
        const r = sm(p) / Math.max(1, sm(K)), cung = p.node === K.node;
        if (r >= CF.du) {
          m.di = true;
          if (cung && (m.ra == null || TH.idx() - TH.idx(m.ra) >= 3)) { m.ra = S.ngay; dem('ra_tay'); const kq = NHO.gt(p, K, { loai: 'sinh_tu', chet: true, node: K.node, X: p }); if (window.SU) SU.ghi('bao_thu', p, K, K.node, { nguon: (() => { const L = S.su || []; for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (e.loai === 'chet' && e.a === K.id && e.b === m.nan) return e.id; } return null; })(), thang: kq.thang && kq.thang.id, chet: !!kq.chet }); if (kq.chet === K) { dem('bao_xong'); p.mt = null; } else if (kq.chet === p) { dem('bao_chet'); } else if (kq.thang === K) { m.du = false; p.mt.han = Math.min(p.mt.han, S.ngay + SU.MO(6)); } }
          if (r >= CF.giaMuon * CF.du && !K.lanh) { K.lanh = p.id; dem('lanh_nan'); }
        } else {
          m.di = false;
          const hd = (p.bac || 0) >= luong(K) * 3 && (m.ra == null || TH.idx() - TH.idx(m.ra) >= 3) ? (m.ra = S.ngay, NHO.amSat(p, K, 'bao_thu')) : null;
          if (hd) dem('thue_bao_thu'); else dem('tu_luyen_cho');
        }
      }
      // chuộc người bị giam
      if (!p.bcoc && (p.giam || 0) - S.ngay > SU.MO(1)) {   // con tin bắt cóc (p.bcoc) do bat_coc.js lo, không phải tù nha môn
      let best = null; for (const f of NPCS) { if (f === p || f.vo || f.chet || (f.giam || 0) > S.ngay) continue; const b = bd(f, p); if (!b || b.a < 50 || b.h >= 30 || (f.bac || 0) < luong(p) * CF.chuoc) continue; if (!best || b.a > best.a) best = { f, a: b.a }; }
        if (best) { const gia = Math.round(luong(p) * CF.chuoc); best.f.bac -= gia; const qd = NPCS.find(o => !o.vo && !o.chet && o.node === p.node && (o.tp === 'quan_lai' || o.tp === 'quan_nhan') && (o.giam || 0) <= S.ngay); if (qd) qd.bac = (qd.bac || 0) + gia; else dem('chuoc_chim'); p.giam = S.ngay;   // tiền bảo lãnh vào tay quan ở nút (không có thì là khoản chìm, có đếm)
         NHO.on(p, best.f, 15, 'chuoc'); dem('chuoc'); if (window.SU) SU.ghi('chuoc', best.f, p, p.node, { gia }); } }
    } };
  BTH.den = p => { if (!p.mt || !p.mt.di) return null; const K = NPCS[p.mt.tieu]; return K && !K.chet ? K.node : null; };
  const bd0 = NKH.boiDi; NKH.boiDi = p => { const o = bd0 ? bd0(p) : null; if (CF.bat && p.mt && p.mt.di === false) { const r = Object.assign({}, o || {}); r.tu_luyen = (r.tu_luyen == null ? 1 : r.tu_luyen) * CF.nguoi; return r; } return o; };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.bth) { tk.bth = t; BTH.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
