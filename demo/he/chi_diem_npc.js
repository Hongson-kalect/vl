/* CHỈ ĐIỂM GIỮA NPC (the_gioi/132, người dùng 2026-12-18): người cao nấc hơn chỉ dạy tu luyện cho người nhà / thầy trò / bạn thân cùng nút.
   Bot cân nhắc qua CHON (gd_chi_diem); người học được một buổi tu luyện (NHQ.tuVi như suc_hut.js), người dạy tốn lượt (CF.moiNam / năm), hai bên quý nhau thêm.
   Tắt: ?cdi=0. Số tạm (CDI.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.NHQ || !window.GD || !window.GDX || !window.TH || /[?&]cdi=0(&|$)/.test(location.search)) return;
  const CF = { buoiMax: 3, moiBuoi: 2, chenh: 1, a: 60, moiNam: 12, toiDa: 2, than: 2 };   // tạm
  const CDI = window.CDI = { CF };
  const rb = (...a) => RNG.bam(['cdi', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo;
  const quy = (a, b) => { const z = QH.cap(a, b); return z ? z.a || 0 : 0; };
  const nam = () => Math.floor(TH.idx() / 12);
  const con = q => !q.cdn || q.cdn.nam !== nam() || q.cdn.n < CF.moiNam, dung = q => { if (!q.cdn || q.cdn.nam !== nam()) q.cdn = { nam: nam(), n: 0 }; q.cdn.n++; };
  CDI.thang = () => {
    GD.dam(); if (!S.gd) return; const t = TH.idx(); if (S.gd.cdiT === t) return; S.gd.cdiT = t;
    const L = NPCS.filter(p => song(p) && NODE[p.node]), tai = {}; L.forEach(p => (tai[p.node] || (tai[p.node] = [])).push(p));
    const hoc = new Set(); let k = 0;
    for (const C of L) {
      if ((!con(C) && C.dl == null) || (C.bt || 0) > 0) continue; let n = 0;
      const ung = (window.YD ? YD.cung(C, tai[C.node] || []) : (tai[C.node] || [])).filter(q => q !== C && !hoc.has(q.id) && (C.nac || 1) >= (q.nac || 1) + CF.chenh && (q.nac || 1) < NHQ.CF.nacMax && !(q.bt > 0) && !(q.tuMat || []).includes(C.id))
        .map(q => ({ q, kin: GD.nguoiNha(C, q), thay: REL[relKey(C.id, q.id)] === 'thay_tro', ban: quy(C, q) >= CF.a && quy(q, C) >= CF.a, dl: C.dl === q.id })).filter(x => x.kin || x.thay || x.ban || x.dl)
        .sort((x, y) => (y.dl ? 3 : 0) + (y.thay ? 2 : 0) + (y.kin ? 1 : 0) + quy(C, y.q) / 100 - (x.dl ? 3 : 0) - (x.thay ? 2 : 0) - (x.kin ? 1 : 0) - quy(C, x.q) / 100);
      for (const x of ung) {
        if (x.dl ? (n >= CF.toiDa + 1) : (n >= CF.toiDa || !con(C))) { if (x.dl) continue; break; }   // đạo lữ: chỉ điểm thường xuyên hơn, không tính vào lượt năm
        if (window.YD && !YD.du(C, x.q, 'chi')) continue;
        const c = GDX.chon(C, 'cd' + x.q.id, { gd_binh_yen: 1.2, gd_chi_diem: 0.3 + 0.4 * quy(C, x.q) / 100 + (x.kin ? 0.3 : 0) + (x.thay ? 0.4 : 0) });
        if (c !== 'gd_chi_diem') continue;
        let i = 0; const so = Math.min(CF.buoiMax, 1 + Math.floor(((C.nac || 1) - (x.q.nac || 1)) / CF.moiBuoi)); try { for (let b = 0; b < so; b++) NHQ.tuVi(x.q, 'tu_luyen', () => rb('b', C.id, x.q.id, i++)); dem('chi_diem_buoi', so); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
        if (!x.dl) dung(C); n++; if (window.YD) YD.tieu(C, x.q, 'chi'); hoc.add(x.q.id); dem(x.dl ? 'chi_diem_dl' : x.kin ? 'chi_diem_nha' : x.thay ? 'chi_diem_thay' : 'chi_diem_ban');
        for (const [a, b] of [[C, x.q], [x.q, C]]) { const z = QH.cap(a, b); z.a = Math.min(100, (z.a || 0) + CF.than); }
      }
    }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { CDI.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
