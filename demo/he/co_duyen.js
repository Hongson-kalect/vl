/* G2.7c — NPC thâm nhập nơi hiểm + tranh cơ duyên không lặp lại (the_gioi/77 §3.5, §17–18; C4–C5, E1–E3 chốt 2026-11-26). MỌI SỐ LÀ TẠM, gom ở CD.CF.
   - NPC có võ ở nút có nơi hiểm (vùng sâu, di tích, huyệt quật… hoặc vùng yêu thú) có hành động "tham_hiem": tu vi (thực chiến), bạc,
     rủi ro bị thương (C5: không chết). Đếm điều kiện nấc 16 (bí cảnh) và trận.
   - Cơ duyên KHÔNG LẶP LẠI: NPC đủ nấc + khớp vùng (khuKhop) có thể BẮT ĐẦU theo đuổi (thám hiểm > đi lại > việc thường ngày) →
     S.co_chu[id] = {npc, ten, cv, node, bat, xong, tt:'dang'}; mất ≈ số bước × ngayBuoc ngày (E3). Trong lúc đó người chơi vẫn gặp được
     và nếu hoàn tất trước thì NPC trắng tay. Xong → tt 'xong', NPC nhận ĐÚNG thưởng của sự kiện (CD.apNpc), người chơi không còn gặp.
   - Tin "X có được cơ duyên …" là tin thế giới lan theo người (he/tin_lan.js): người chơi chỉ biết khi bắt gặp / nghe chuyện / dò tin — cả mô phỏng. */
(function () {
  'use strict';
  if (typeof TOAN === 'undefined' || !window.NHQ) return;
  const CF = { tuVi: 0.5, bac: 0.6, pThuong: 0.12, hsNpc: 1.5, hsDiLai: 0.3, hsThuong: 0.002, ngayBuoc: 0.5, nongThuong: 0.04, nongQuy: 0.25 };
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
  const nutTen = n => (NODE[n] || {}).ten || n;
  // ---- thưởng của sự kiện (đường chính + hoàn thành) ----
  CD.thuong = ev => { const o = []; (ev.buoc || []).forEach(b => (b.thuong_buoc || []).forEach(t => o.push(t))); (ev.thuong_hoan_thanh || []).forEach(t => o.push(t)); return o; };
  CD.quy = ev => CD.thuong(ev).some(t => t.loai === 'hoc_than_cong' || t.loai === 'thu_cuoi' || t.loai === 'nhan_tru_vat');
  const themTui = (p, ten, so, quy, nguon) => { p.tui = p.tui || {}; p.tui[ten] = (p.tui[ten] || 0) + (so || 1); if (quy) (p.bau = p.bau || []).push({ ten, so: so || 1, nguon, ngay: S.ngay }); };
  // NPC nhận đúng thưởng (B): chỉ số vĩnh viễn, tư chất (→ ngộ tính), nguyên liệu / vật / thú cưỡi / nhẫn (túi; vật quý vào p.bau — cướp được ở C), bạc, thần công, công thức.
  // Hảo cảm, quan hệ, dấu ấn, công hiến, tiết lộ tin: chỉ có nghĩa với người chơi → bỏ.
  CD.apNpc = (p, ev) => {
    const ra = [];
    CD.thuong(ev).forEach(t => {
      switch (t.loai) {
        case 'tang_vinh_vien': p.pv = p.pv || {}; p.pv[t.chi_so] = Math.min(0.05, (p.pv[t.chi_so] || 0) + (t.ti_le || 0)); ra.push((typeof STATN !== 'undefined' && STATN[t.chi_so] || t.chi_so) + ' +' + Math.round((t.ti_le || 0) * 1000) / 10 + '%'); break;
        case 'tu_chat': p.ngo = Math.min(95, (p.ngo || 50) + Math.ceil((t.diem || 1) / 3)); ra.push('ngộ tính'); break;
        case 'nguyen_lieu': { const a = DATA.nguyen_lieu[t.nhom + '|' + (t.dai === 'auto' || !t.dai ? dai(p.nac) : t.dai)] || DATA.nguyen_lieu[t.nhom + '|3'] || ['Nguyên liệu lạ']; themTui(p, a[0], t.so, true, ev.id); ra.push(a[0]); break; }
        case 'vat_pham': themTui(p, vatTen(t.id), t.so, true, ev.id); ra.push(vatTen(t.id)); break;
        case 'thu_cuoi': themTui(p, 'Thú cưỡi ' + t.id, 1, true, ev.id); ra.push('thú cưỡi'); break;
        case 'nhan_tru_vat': themTui(p, 'Nhẫn trữ vật ' + t.id, 1, true, ev.id); ra.push('nhẫn trữ vật'); break;
        case 'bac_theo_dai': p.bac = (p.bac || 0) + Math.round(DATA.gia_base[dai(p.nac)] * (t.he_so || 0.1)); ra.push('bạc'); break;
        case 'hoc_than_cong': if (window.KN && KN.get(t.id)) { p.kn = p.kn || {}; p.kn[t.id] = { tang: 1, td: 0 }; (p.bau = p.bau || []).push({ ten: KN.get(t.id).ten, kn: t.id, nguon: ev.id, ngay: S.ngay }); ra.push('thần công «' + KN.get(t.id).ten + '»'); } break;
        case 'hoc_cong_thuc': (p.ct = p.ct || []).push(t.id); ra.push('công thức'); break;
      }
    });
    return ra;
  };
  // ---- theo đuổi ----
  // cơ duyên đang làm: p.cdl. Trước 2026-12-24 dùng chung tên p.cd với chân dung (npc_cd.js): ai được vẽ lên màn hình thì tháng đó không nhận được cơ duyên. Bản lưu cũ: chuyển mã sang tên mới
  (window.QUEN = window.QUEN || []).push(() => { if (typeof NPCS !== 'undefined') NPCS.forEach(p => { if (p && typeof p.cd === 'string') { p.cdl = p.cd; delete p.cd; } }); });
  CD.ngayCan = ev => Math.max(1, Math.round((ev.buoc || []).length * CF.ngayBuoc));
  CD.choNpc = p => CD.DS.filter(e => !CD.chu(e.id) && !S.su_kien[e.id] && p.nac >= e.nac[0] && p.nac <= e.nac[1] && khuKhop(e, p.node, 'vao_khu'));
  CD.batDau = (p, e) => { S.co_chu = S.co_chu || {}; S.co_chu[e.id] = { npc: p.id, ten: p.ten, cv: p.cv, node: p.node, bat: S.ngay, xong: S.ngay + CD.ngayCan(e), tt: 'dang' }; p.cdl = e.id; };
  CD.thu = (p, he, r) => { if (p.cdl || p.bt > 0) return null; for (const e of CD.choNpc(p)) { if (r() < Math.min(0.9, e.xac_suat * he * (window.TH_K || 1) * (window.THS ? THS.he(e, p.node) : 1))) { CD.batDau(p, e); return e; }   /* B0.5: ít việc hơn / tháng → xác suất mỗi việc nhân TH_K */ } return null; };
  CD.xong = (p, id) => {
    const c = CD.chu(id), ev = TOAN_ID.get(id); p.cdl = null; if (!c || !ev) return;
    if (S.dang && S.dang.id === id) { c.xong = S.ngay + 1; p.cdl = id; return; }   // người chơi đang làm dở: chờ (ai xong trước được)
    if (S.su_kien[id] && S.su_kien[id].trang_thai === 'xong') { delete S.co_chu[id]; return; }
    c.tt = 'xong'; c.ngay = S.ngay; const ra = CD.apNpc(p, ev);
    const bau = (p.bau || []).filter(b => b.nguon === id).map(b => b.ten);
    if (window.TL) TL.tao({ chu: bau.length ? p.id : null, vat: bau.length ? bau : null, id: 'cd_' + id, t: `${p.ten} (${p.cv}) có được cơ duyên «${ev.ten}» ở ${nutTen(c.node)}${ra.length ? ' — ' + [...new Set(ra)].slice(0, 3).join(', ') : ''}.`, node: c.node, nong: CD.quy(ev) ? CF.nongQuy : CF.nongThuong, loai: 'co_duyen', ref: id, biet: [p.id] });
  };
  // người chơi hoàn tất trước → NPC đang theo đuổi trắng tay
  if (typeof finish === 'function') { const cu = window.finish; window.finish = function (ok) { const id = S.dang && S.dang.id, r = cu.apply(this, arguments); try { const c = id && CD.chu(id); if (ok && c && c.tt === 'dang') { const p = NPCS[c.npc]; if (p) p.cdl = null; delete S.co_chu[id]; } } catch (e) { } return r; }; }
  // ---- hành động NPC ----
  const ngay0 = NHQ.ngay;
  NHQ.ngay = function (p) { const r = ngay0.apply(this, arguments); try { if (p.cdl) { const c = CD.chu(p.cdl); if (!c || c.tt !== 'dang' || c.npc !== p.id) p.cdl = null; else if (S.ngay >= c.xong) CD.xong(p, p.cdl); } } catch (e) { } return r; };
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
  CD.daMat = () => Object.values(S.co_chu || {}).filter(c => c.tt !== 'dang').length;
})();
