/* Danh vọng = độ nổi tiếng, không dấu (the_gioi/80 phần B; duyệt 2026-11-27). Danh tiếng thiện / ác giữ như cũ (55 §4, diemNpc). Số tạm ở DV.CF.
   Không có con số tự tăng: danh vọng mọc từ NGƯỜI BIẾT CHUYỆN.
   - Việc có tiếng mang trọng số vong: việc trong sự kiện có cực tính 3 (S.viec, lan theo người cùng nơi / cùng thế lực — demo cũ);
     tin thế giới TL: đột phá đại cảnh giới / lộ thực lực (loai 'nc_dp') 5 × đại cảnh giới × hiếm², kết liễu ('giet') (3 + đại cảnh giới người chết) × max(0,2; hiếm)
     (hiếm = tỉ lệ NPC thấp hơn nấc đó — chỉnh khi đo 2026-11-27: Thông Mạch 120 ngày đã thành "vang danh thiên hạ");
     thắng trận trước mặt người khác (thách đấu, chặn đường, cướp, thích khách) 2, thắng tỉ thí 1 (ghi vào S.viec, cực 'vo').
     Đang thu liễm: vong ×0,25; ẩn thân: không ghi (themViec v.an). Việc cũ nhạt dần: × max(0,3; 1 − tuổi/365).
   - p.nd = Σ vong các việc / tin về bạn NPC đó biết (trần 100). Danh vọng = Σ p.nd / 10. Phạm vi = nước có nhiều người nghe danh nhất; nhãn "vang danh thiên hạ" cần ≥ 2 nước mỗi nước ≥ 20.
   - Tác dụng: mị lực + min(10, danh vọng / 20) (79 M2); người nghe danh tìm đến "ngưỡng mộ" (G9.2); người hiếu thắng nghe danh: chú ý (AY) + 0,3 × p.nd. */
(function () {
  if (typeof S === 'undefined') return;
  const CF = { suKien: 3, dp: 5, giet: 3, thang: 2, tiThi: 1, thu: 0.25, tuoi: 365, tuoiMin: 0.3, ndMax: 100, chia: 10,
    nhan: [[5, 'vô danh'], [20, 'có chút tiếng'], [60, 'nổi danh một vùng'], [200, 'danh chấn một nước'], [Infinity, 'vang danh thiên hạ']],
    mi: [20, 10], gietMin: 0.2, tenNuoc: { dai_duc: 'Đại Dực', van_thuy: 'Vân Thủy', thiet_lan: 'Thiết Lân', sa_da: 'Sa Đà', tuyet_son: 'Tuyết Sơn', van_diep: 'Vạn Diệp', phu_hai: 'Phù Hải', vung_dem: 'vùng đệm', vo_chu: 'đất vô chủ' },   // the_gioi/du_lieu/quoc_gia.json (tên ngắn)
    nuocDu: 20, thienHa: 2, khieu: 0.3, khieuTag: 0.45, ngung: { nd: 20, tag: 0.45, w: 0.35, quen: 8, hc: 6 } };
  const DV = window.DV = { CF };
  const tw = p => p.tag_w || {};
  const tuoi = d => Math.max(CF.tuoiMin, 1 - (S.ngay - (d || 0)) / CF.tuoi);

  // việc trong S.viec: gán vong khi ghi (thu liễm ×0,25)
  if (typeof themViec === 'function') {
    const t0 = window.themViec;
    window.themViec = themViec = function (v) {
      if (v && v.vong == null) v.vong = v.ma === 'giet_npc' ? 0 : (v.cuc === 'nhan_hau' || v.cuc === 'tan_nhan') ? CF.suKien : 0;   // kết liễu tính qua tin TL 'giet'
      if (v && v.vong && window.CY && CY.an && CY.an()) v.vong *= CF.thu;
      return t0.apply(this, arguments);
    };
  }
  DV.viec = (ma, mo_ta, vong) => { if (typeof themViec === 'function') themViec({ ma, mo_ta, cuc: 'vo', vong }); };
  // độ hiếm của nấc n = tỉ lệ NPC đang thấp hơn n (đột phá cảnh giới mà ai cũng có thì chẳng ai để ý); tính lại mỗi lần DV.tinh
  let HIEM = {}; QUEN.push(() => { HIEM = {}; }); const hiem = n => { if (HIEM[n] == null) { const L = NPCS.filter(p => p && !p.vo && !p.chet); HIEM[n] = L.length ? L.filter(p => (p.nac || 0) < n).length / L.length : 1; } return HIEM[n]; };
  const vongTin = x => x.loai === 'nc_dp' ? CF.dp * dai(x.ref || 1) * Math.pow(hiem(x.ref || 1), 2) : x.loai === 'giet' && NPCS[x.ref] ? (CF.giet + dai(NPCS[x.ref].nac || 1)) * Math.max(CF.gietMin, hiem(NPCS[x.ref].nac || 1)) : 0;

  // tính lại p.nd mọi NPC + tổng (gọi mỗi ngày và khi mở Hồ sơ)
  DV.tinh = () => {
    HIEM = {};
    const V = (S.viec || []).filter(v => v.vong > 0 && !v.an), T = Object.values(S.tin_tg || {}).map(x => [x, vongTin(x)]).filter(a => a[1] > 0);
    let tong = 0; const nuoc = {};
    NPCS.forEach((p, i) => {
      if (!p || p.vo || p.chet) return; let n = 0;
      V.forEach(v => { if (p.biet && p.biet[v.id]) n += v.vong * tuoi(v.ngay); });
      T.forEach(([x, w]) => { if (x.biet && x.biet[i] != null) n += w * tuoi(x.ngay); });
      p.nd = Math.round(Math.min(CF.ndMax, n) * 10) / 10; if (!p.nd) return;
      tong += p.nd / CF.chia; const q = (NODE[p.node] || {}).quoc_gia || '?'; nuoc[q] = (nuoc[q] || 0) + p.nd / CF.chia;
    });
    const top = Object.entries(nuoc).sort((a, b) => b[1] - a[1])[0];
    S.dv = { tong: Math.round(tong * 10) / 10, nuoc: top ? top[0] : null, soNuoc: Object.values(nuoc).filter(v => v >= CF.nuocDu).length, ngay: S.ngay };
    return S.dv;
  };
  DV.tong = () => (S.dv && S.dv.ngay === S.ngay ? S.dv : DV.tinh()).tong;
  DV.nhan = v => { const n = CF.nhan.find(x => v < x[0])[1]; return n === 'vang danh thiên hạ' && ((S.dv || {}).soNuoc || 0) < CF.thienHa ? 'danh chấn một nước' : n; };   // thiên hạ: ≥ 2 nước, mỗi nước ≥ 20
  DV.khieu = p => (tw(p).hieu_thang || 0) >= CF.khieuTag || (tw(p).mo_cuong || 0) >= CF.khieuTag ? CF.khieu * (p.nd || 0) : 0;
  DV.html = () => { const d = S.dv || DV.tinh(), q = d.nuoc ? (CF.tenNuoc[d.nuoc] || d.nuoc) : null; return `<div class="m">danh vọng ${Math.round(d.tong)} (${DV.nhan(d.tong)}${d.tong >= 5 && q ? ', nhiều người biết ở ' + q : ''})</div>`; };

  // mị lực + danh vọng (79 M2)
  if (window.MD && MD.mi) { const m0 = MD.mi; MD.mi = function () { return Math.min(100, m0.apply(this, arguments) + Math.min(CF.mi[1], ((S.dv && S.dv.tong) || 0) / CF.mi[0])); }; }

  // thắng trận trước mặt người khác (thách đấu AY, chặn đường / cướp / thích khách TS) → việc có tiếng
  if (typeof battle === 'function' && window.AY && AY.giai) {
    const b0 = window.battle; let vua = null;
    window.battle = battle = function () { const r = b0.apply(this, arguments); if (vua && r && r.win) vua.thang = true; return r; };
    const g0 = AY.giai;
    AY.giai = function (k) {
      const a = S.ay, loai = a && (a.loai === 'ts' && S.ts ? ((S.ts.w || []).find(x => x.id === a.w) || {}).loai : a.loai);
      const xet = a && (loai === 'chu_y' || loai === 'chan_duong' || loai === 'cuop' || loai === 'sat_thu' || (a.loai === 'tim' && a.k === 'ti_thi'));
      vua = xet ? {} : null; const p = a && NPCS[a.npc], co = p && NPCS.some(o => o !== p && !o.vo && !o.chet && o.node === S.node);
      try { return g0.apply(this, arguments); }
      finally { if (vua && vua.thang && (co || a.loai === 'tim')) { const ti = a.loai === 'tim'; DV.viec(ti ? 'thang_ti_thi' : 'thang_tran', `thắng ${p ? p.ten : 'kẻ địch'} ${ti ? 'trong cuộc tỉ thí' : 'trước mặt mọi người'}`, ti ? CF.tiThi : CF.thang); } vua = null; }
    };
  }
  // khiêu chiến: AY dùng DV.khieu trong cyOf (he/an_y.js)

  // ---------- người nghe danh tìm đến: "ngưỡng mộ" (G9.2) ----------
  if (window.TIM && TIM.trongSo && TIM.LOI) {
    const N = CF.ngung, s0 = TIM.trongSo;
    TIM.trongSo = p => { const w = s0(p);
      if ((p.nd || 0) >= N.nd && (typeof diemNpc !== 'function' || diemNpc(p) >= 0) && (window.TQ ? TQ.tq(p) <= 1 : true)) {   /* nhóm 6b: ngưỡng mộ do CN cân nhắc (danh tiếng × tính cách), bỏ ngưỡng tag */
        const v = CN.w(CN.xet(p, 'tf_ngung_mo', { aff: 0, nd: Math.min(p.nd, 80), tagMen: ['hu_vinh', 'to_mo', 'hao_phong', 'hieu_thang'], khoa: S.ngay }).diem); if (v > 0) w.ngung_mo = v; }
      return w; };
    TIM.LOI.ngung_mo = p => [`${p.ten} tìm đến chắp tay: "Đã nghe đại danh của ngài từ lâu, hôm nay mới được gặp. Xin cho kết giao!"`, [{ id: 'ket_giao', nhan: 'Vui vẻ kết giao' }, { id: 'tu_choi', nhan: 'Khiêm tốn từ chối' }]];
    TIM.giaiThem = TIM.giaiThem || {};
    TIM.giaiThem.ngung_mo = (id, p) => {
      if (id === 'ket_giao') { if (window.TCG) TCG.themQuen(p.id, N.quen); if (window.TP) TP.tang(p, N.hc, 'ngung_mo'); else p.hc = (p.hc || 0) + N.hc; if (window.TQ) TQ.capNhat(p); return `Bạn vui vẻ kết giao với ${p.ten}. Họ hớn hở ra mặt.`; }
      if (window.TP) TP.tang(p, 1, 'ngung_mo'); return `Bạn khiêm tốn từ chối. ${p.ten} càng thêm kính phục.`;
    };
  }
  // tính lại mỗi ngày
  if (typeof ngayQua === 'function') { const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); try { DV.tinh(); } catch (e) { console.error(e); } return; } for (let i = 0; i < (n || 0); i++) { nq(1, nosim); try { DV.tinh(); } catch (e) { console.error(e); } } }; }
})();
