/* NHQ — hệ quả hành động NPC (G2.6, KE-HOACH-AP-THIET-KE.md; du_lieu/hanh_dong.json → he_qua_npc). Trước đây p.hanh chỉ là nhãn (D§7).
   - tu_luyen: tích tu vi p.tv; đủ thì lên nấc. Cần = tvGoc × tvMu^nấc (qua đại cảnh giới × tvDai). Mỗi NPC có trần p.tran = nấc đầu + 3..7 theo tư chất (băm id) — "bình cảnh".
   - lam_viec: + bạc theo đại cảnh giới; di_cho (đi chợ, buôn bán): người tham / cơ hội có lời, người khác tiêu; chua_thuong: − bạc, khỏi thương (36 §3.1: y quán chữa nhanh).
   - bị thương: tag trạng thái bi_thuong (trọng số mạnh) → rảnh thì tự đến y quán nếu vùng có y quán và đủ bạc; không thì nghỉ.
   Dùng cho G5 (kẻ ra tay mạnh dần), G9 (rương NPC). Mọi số tạm ở NHQ.CF. */
(function () {
  'use strict';
  if (typeof NPCS === 'undefined' || !window.CHON) return;
  const NHQ = window.NHQ = {};
  const CF = NHQ.CF = { tvGoc: 20, tvMu: 1.3, tvDai: 1.5, tuChat: [0.7, 1.3], cauDao: 0.5, tranThem: [3, 7], tranMax: 18,
    luong: 0.0015, luongMin: 2, choTieu: 0.4, buonTham: 0.7, buonCoHoi: 0.4, chuaGia: 3, bacDau: 20 };
  const HD = (window.DATA_HE || {}).hanh_dong || {}, BT = (HD.tag_trang_thai || {}).bi_thuong || { w: 3 };
  const bam = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const tc = p => CF.tuChat[0] + (CF.tuChat[1] - CF.tuChat[0]) * bam((window.NPC_SEED || 1) + '|tc|' + p.id);
  const daiN = n => typeof dai === 'function' ? dai(n) : Math.ceil(n / 4);
  NHQ.luong = p => Math.max(CF.luongMin, Math.round(DATA.gia_base[daiN(p.nac)] * CF.luong));
  NHQ.can = n => Math.round(CF.tvGoc * Math.pow(CF.tvMu, n) * (daiN(n + 1) !== daiN(n) ? CF.tvDai : 1));
  NHQ.dam = p => {
    if (p.tran == null) p.tran = Math.min(CF.tranMax, p.nac + CF.tranThem[0] + Math.floor(bam((window.NPC_SEED || 1) + '|tran|' + p.id) * (CF.tranThem[1] - CF.tranThem[0] + 1)));
    if (p.bac == null) p.bac = NHQ.luong(p) * CF.bacDau;
    if (p.tv == null) p.tv = 0;
    return p;
  };
  const RE_Y = /^(y_quan|y_duong|vu_y|duoc_vuong|duoc_duong|vu_y_duong|vu_y_vien)/;
  const coYQuan = node => { const k = DATA.dia_diem && DATA.dia_diem[node]; return !!(k && k.dia_diem && k.dia_diem.some(d => RE_Y.test(String(d.id).replace(/^dt:(c2_[^_]+_)?/, '')))); };
  NHQ.giaChua = p => NHQ.luong(p) * CF.chuaGia;
  // thêm vào bộ chọn của NPC: tag trạng thái + hành động được phép (gọi từ CHON.npcNgay)
  NHQ.wThem = p => p.bt > 0 ? { bi_thuong: BT.w } : null;
  NHQ.dsThem = p => p.bt > 0 && !p.vo && !!NHQ.dam(p) && coYQuan(p.node) && (p.bac || 0) >= NHQ.giaChua(p) ? ['chua_thuong'] : [];

  // áp hệ quả một hành động
  NHQ.ap = (p, a) => {
    if (p.vo) return; NHQ.dam(p);
    if (a === 'lam_viec') p.bac += NHQ.luong(p);
    else if (a === 'di_cho') { const w = p.tag_w || {}; p.bac = Math.max(0, p.bac + Math.round(NHQ.luong(p) * (CF.buonTham * (w.tham || 0) + CF.buonCoHoi * (w.co_hoi || 0) - CF.choTieu))); }   // buôn bán: tham/cơ hội có lời, người khác tiêu
    else if (a === 'chua_thuong') { p.bac = Math.max(0, p.bac - NHQ.giaChua(p)); p.bt = 0; }
    else if (a === 'tu_luyen' && p.nac < p.tran) {
      p.tv += tc(p) * (1 + CF.cauDao * ((p.tag_w && p.tag_w.cau_dao) || 0));
      const c = NHQ.can(p.nac);
      if (p.tv >= c) {
        p.tv -= c; const d0 = daiN(p.nac); p.nac++;
        const ten = window.CG ? CG.nhan(p.nac) : 'nấc ' + p.nac;
        if (typeof ghiTin === 'function' && (daiN(p.nac) !== d0 || p.node === S.node)) ghiTin(`${p.ten} (${p.cv}) đột phá lên ${ten}.`, p.node);
      }
    }
  };
})();
