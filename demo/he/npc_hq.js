/* NHQ — hệ quả hành động NPC (G2.6) + NPC phát triển theo CÙNG LUẬT người chơi (G2.7a, the_gioi/77). Trước G2.6 p.hanh chỉ là nhãn (D§7).
   - tu_luyen: cộng TÍCH LUỸ ĐỘT PHÁ p.td như người chơi (DP.CF.tdTu × hệ số chậm theo nấc × ngộ tính × tình trạng), quy đổi: một hành động NPC
     = (thucGio / số hành động trong ngày) giờ = bấy nhiêu buổi 3 giờ của người chơi (33 §1: NPC 1–2 hành động/ngày, người chơi theo giờ).
     Đủ 100 và không bị thương thì tự thử đột phá với tỉ lệ DP.tiLeChung (nền theo nấc, ngộ tính, mức hiểu: có thế lực 2 / tự do 1);
     hỏng → mất tích luỹ như người chơi (DP.CF.mat) + bị thương; thành → lên nấc, "sung" 7 ngày (A#68).
   - Ngộ tính p.ngo 0–100: đa số thường, ít khá, rất ít thiên kiêu (chỉ chức vụ tinh anh / kế vị / thế gia) — 77 §3.1.
   - Tình trạng (A#68): bệnh ×0,8 / khoẻ ×1 / sung ×1,12; mỗi ngày 0,5% đổ bệnh, 4% khỏi.
   - lam_viec: + bạc theo đại cảnh giới; di_cho (đi chợ, buôn bán): người tham / cơ hội có lời, người khác tiêu;
     chua_thuong: − bạc, khỏi thương (36 §3.1). Bị thương: tag trạng thái bi_thuong → rảnh thì tự đến y quán.
   Mọi số tạm ở NHQ.CF. */
(function () {
  'use strict';
  if (typeof NPCS === 'undefined' || !window.CHON) return;
  const NHQ = window.NHQ = {};
  const CF = NHQ.CF = { thucGio: 16, gioBuoi: 3, cauDao: 0.5, nacMax: 19, bietTheLuc: 2, bietTuDo: 1, thuongHong: [3, 7],
    ngo: { thuong: [35, 55], kha: [55, 70], kem: [25, 35], thienKieu: [75, 95], pKha: 0.25, pKem: 0.07, pThienKieu: 0.25 },
    THIEN_KIEU: /(Tinh Anh|Thủ Tịch|Thánh Nữ|Thánh Tử|Đại Sư Huynh|Thái Tử|Thiếu Chủ|Gia Chủ)/, THE_GIA: ['hoang_toc', 'cong_tu'],   // thế gia: hoàng tộc, công tử; hào tộc chỉ người đứng đầu (Gia Chủ)
    nguoiChoi: { 'Thợ rèn': [38, 46] }, nguoiChoiMacDinh: [40, 50],
    tt: { benh: 0.8, khoe: 1, sung: 1.12, pBenh: 0.005, pKhoi: 0.04, ngaySung: 7 },
    luong: 0.0015, luongMin: 2, choTieu: 0.4, buonTham: 0.7, buonCoHoi: 0.4, chuaGia: 3, bacDau: 20 };
  const HD = (window.DATA_HE || {}).hanh_dong || {}, BT = (HD.tag_trang_thai || {}).bi_thuong || { w: 3 };
  const bam = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const daiN = n => typeof dai === 'function' ? dai(n) : Math.ceil(n / 4);
  const keo = (r, u) => Math.round(r[0] + (r[1] - r[0]) * u);
  // ngộ tính: thiên kiêu chỉ ở chức vụ tinh anh / kế vị hoặc thân phận thế gia
  NHQ.ngoNpc = p => {
    const k = (window.NPC_SEED || 1) + '|ngo|' + p.id, u = bam(k), v = bam(k + 'v'), N = CF.ngo;
    if ((CF.THIEN_KIEU.test(p.cv || '') || CF.THE_GIA.includes(p.tp)) && u < N.pThienKieu) return keo(N.thienKieu, v);
    if (u > 1 - N.pKem) return keo(N.kem, v);
    if (u > 1 - N.pKem - N.pKha) return keo(N.kha, v);
    return keo(N.thuong, v);
  };
  NHQ.ngoNguoiChoi = (vai, rng) => keo(CF.nguoiChoi[vai] || CF.nguoiChoiMacDinh, rng());
  NHQ.hsTT = p => CF.tt[p.tt] || 1;
  // tình trạng mỗi ngày (A#68)
  NHQ.ngay = (p, r) => {
    NHQ.dam(p);
    if (p.tt === 'sung') { if (--p.sung <= 0) p.tt = 'khoe'; }
    else if (p.tt === 'benh') { if (r() < CF.tt.pKhoi) p.tt = 'khoe'; }
    else if (r() < CF.tt.pBenh) p.tt = 'benh';
  };
  // một lần tu luyện của NPC = bao nhiêu buổi 3 giờ của người chơi
  NHQ.buoi = p => CF.thucGio / (CHON.thanPhan(p) ? 2 : 1) / CF.gioBuoi;
  NHQ.thuDotPha = (p, r) => {
    const n = p.nac + 1; if (n > CF.nacMax || p.bt > 0 || !window.DP) return;
    const tl = DP.tiLeChung(n, { biet: p.k ? CF.bietTheLuc : CF.bietTuDo, ngo: p.ngo });
    if (r() < tl) {
      const d0 = daiN(p.nac); p.nac = n; p.td = 0; p.tt = 'sung'; p.sung = CF.tt.ngaySung;
      const ten = window.CG ? CG.nhan(p.nac) : 'nấc ' + p.nac;
      if (typeof ghiTin === 'function' && (daiN(p.nac) !== d0 || p.node === S.node)) ghiTin(`${p.ten} (${p.cv}) đột phá lên ${ten}.`, p.node);
    } else {
      const m = DP.CF.mat.find(x => n <= x[0]); p.td = Math.round(p.td * (1 - m[1]));
      p.bt = Math.max(p.bt || 0, CF.thuongHong[0] + Math.floor(r() * (CF.thuongHong[1] - CF.thuongHong[0] + 1)));
      if (typeof ghiTin === 'function' && p.node === S.node) ghiTin(`${p.ten} (${p.cv}) đột phá thất bại, bị thương.`, p.node);
    }
  };
  NHQ.luong = p => Math.max(CF.luongMin, Math.round(DATA.gia_base[daiN(p.nac)] * CF.luong));
  NHQ.dam = p => {
    if (p.ngo == null) p.ngo = NHQ.ngoNpc(p);
    if (p.td == null) p.td = 0;
    if (p.tt == null) p.tt = 'khoe';
    delete p.tv; delete p.tran;   // G2.6 tạm (tu vi + trần riêng) → G2.7a tích luỹ đột phá theo luật người chơi
    if (p.bac == null) p.bac = NHQ.luong(p) * CF.bacDau;
    return p;
  };
  const RE_Y = /^(y_quan|y_duong|vu_y|duoc_vuong|duoc_duong|vu_y_duong|vu_y_vien)/;
  const coYQuan = node => { const k = DATA.dia_diem && DATA.dia_diem[node]; return !!(k && k.dia_diem && k.dia_diem.some(d => RE_Y.test(String(d.id).replace(/^dt:(c2_[^_]+_)?/, '')))); };
  NHQ.giaChua = p => NHQ.luong(p) * CF.chuaGia;
  // thêm vào bộ chọn của NPC: tag trạng thái + hành động được phép (gọi từ CHON.npcNgay)
  NHQ.wThem = p => p.bt > 0 ? { bi_thuong: BT.w } : null;
  NHQ.dsThem = p => p.bt > 0 && !p.vo && !!NHQ.dam(p) && coYQuan(p.node) && (p.bac || 0) >= NHQ.giaChua(p) ? ['chua_thuong'] : [];

  // áp hệ quả một hành động
  NHQ.ap = (p, a, r) => {
    if (p.vo) return; NHQ.dam(p);
    if (a === 'lam_viec') p.bac += NHQ.luong(p);
    else if (a === 'di_cho') { const w = p.tag_w || {}; p.bac = Math.max(0, p.bac + Math.round(NHQ.luong(p) * (CF.buonTham * (w.tham || 0) + CF.buonCoHoi * (w.co_hoi || 0) - CF.choTieu))); }   // buôn bán: tham/cơ hội có lời, người khác tiêu
    else if (a === 'chua_thuong') { p.bac = Math.max(0, p.bac - NHQ.giaChua(p)); p.bt = 0; }
    else if (a === 'tu_luyen' && window.DP) {
      const g = DP.CF.tdTu * NHQ.buoi(p) * DP.heSoChamNac(p.nac) * DP.hsNgo(p.ngo) * NHQ.hsTT(p) * (1 + CF.cauDao * ((p.tag_w && p.tag_w.cau_dao) || 0));
      p.td = Math.min(DP.CF.tdCan, p.td + g);
      if (p.td >= DP.CF.tdCan) NHQ.thuDotPha(p, r || Math.random);
    }
  };
})();
