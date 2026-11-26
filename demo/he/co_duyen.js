/* G2.7c — NPC thâm nhập bí cảnh / nơi hiểm + tranh cơ duyên không lặp lại (the_gioi/77 §3.5, C4–C5 đã duyệt 2026-11-26). MỌI SỐ LÀ TẠM, gom ở CD.CF.
   - NPC có võ ở nút có nơi hiểm (vùng sâu, di tích, huyệt quật… hoặc vùng yêu thú) có hành động "tham_hiem": tu vi (thực chiến), bạc / nguyên liệu,
     rủi ro bị thương (C5: không chết). Đếm điều kiện nấc 16 (bí cảnh) và trận.
   - Cơ duyên KHÔNG LẶP LẠI (sự kiện loai 'khong_lap_lai'): NPC thám hiểm (đi lại, việc thường ngày: ít hơn nhiều) có thể LẤY TRƯỚC nếu đủ nấc + khớp vùng (khuKhop) —
     S.co_chu[id] = {npc, ten, cv, ngay, node}; người chơi không còn gặp (eligible), tin lan (ghiTin; trong bản sao mô phỏng luôn vào tin để mang ra Sổ).
     NPC nhận: tu vi (phần thanh) + bạc. Cơ duyên lặp lại không ảnh hưởng.
   - Dùng số ngẫu nhiên thế giới r (G0.4) → mô phỏng nghe trước được "ngày N, X lấy …", người chơi đến trước thì giữ được. */
(function () {
  'use strict';
  if (typeof TOAN === 'undefined' || !window.NHQ) return;
  const CF = { tuVi: 0.5, bac: 0.6, pThuong: 0.12, hsNpc: 1.5, hsDiLai: 0.3, hsThuong: 0.002, tvCoDuyen: 0.5, bacCoDuyen: 8 };   // hsThuong: việc thường ngày ngoài nhà (làm việc, đi chợ, giao du, tuần tra, hái thuốc) cũng có thể gặp
  const CD = window.CD = { CF };
  const RE_HIEM = /(vung_sau|di_tich|huyet_quan|thap_lam|han_nguyen|dam_tam|bang_phong_huyet|dinh_van|o_thu|dia_dao|cot_than)/;
  const hiem = {};
  CD.coHiem = node => {
    if (hiem[node] != null) return hiem[node];
    const n = NODE[node], k = DATA.dia_diem && DATA.dia_diem[node];
    return (hiem[node] = !!((n && n.tier === 'VY') || (k && (k.dia_diem || []).some(d => d.nhom === 'hd' && RE_HIEM.test(String(d.id).replace(/^dt:(c2_[^_]+_)?/, ''))))));
  };
  CD.DS = TOAN.filter(e => e.loai === 'khong_lap_lai' && (e.xac_suat || 0) > 0 && Array.isArray(e.nac));
  CD.chu = id => S.co_chu && S.co_chu[id];
  // cơ duyên NPC p có thể lấy ở nút hiện tại
  CD.choNpc = p => CD.DS.filter(e => !CD.chu(e.id) && !(S.su_kien[e.id]) && p.nac >= e.nac[0] && p.nac <= e.nac[1] && khuKhop(e, p.node, 'vao_khu'));
  CD.lay = (p, e) => {
    S.co_chu = S.co_chu || {}; S.co_chu[e.id] = { npc: p.id, ten: p.ten, cv: p.cv, ngay: S.ngay, node: p.node };
    if (window.DP) p.td = Math.min(DP.can(p.nac + 1), (p.td || 0) + CF.tvCoDuyen * DP.can(p.nac + 1));
    p.bac = (p.bac || 0) + NHQ.luong(p) * CF.bacCoDuyen;
    const msg = `${p.ten} (${p.cv}) có được cơ duyên «${e.ten}» ở ${(NODE[p.node] || {}).ten || p.node}.`;
    if (window.TG && TG.ngam) (S._cdMp = S._cdMp || []).push({ n: S.ngay, t: msg, id: e.id, node: p.node });   // bản sao: ghi riêng để mô phỏng mang ra (sổ tin chỉ giữ 40 tin gần nhất)
    else if (typeof ghiTin === 'function') ghiTin(msg, p.node);
  };
  CD.thu = (p, he, r) => {
    const ds = CD.choNpc(p); for (const e of ds) { if (r() < Math.min(0.9, e.xac_suat * he)) { CD.lay(p, e); return e; } } return null;
  };
  const ap0 = NHQ.ap;
  NHQ.ap = function (p, a, r) {
    const res = ap0.apply(this, arguments); if (p.vo) return res; const rr = r || Math.random;
    if (a === 'tham_hiem') {
      p.bac = (p.bac || 0) + Math.round(NHQ.luong(p) * CF.bac);
      if (rr() < CF.pThuong) p.bt = Math.max(p.bt || 0, 2 + Math.floor(rr() * 4));
      CD.thu(p, CF.hsNpc, rr);
    } else if (a === 'di_lai') CD.thu(p, CF.hsNpc * CF.hsDiLai, rr);
    else if (CF.hsThuong && /^(lam_viec|di_cho|giao_du|tuan_tra|hai_thuoc)$/.test(a)) CD.thu(p, CF.hsThuong, rr);
    return res;
  };
  // Hồ sơ / Sổ: danh sách cơ duyên đã có chủ mà người chơi biết (qua tin) — dùng cho đo
  CD.daMat = () => Object.keys(S.co_chu || {}).length;
})();
