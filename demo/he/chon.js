/* CHON — bộ chọn hành động dùng chung cho NPC tự hành và nhân vật trong mô phỏng.
   G2.1 (33 §1–2) + G2.3 cách A (chốt 2026-11-26, the_gioi/76, du_lieu/hanh_dong.json):
   - Tag (tính cách G2.2 + tag nhu cầu sinh_ke/nghi_ngoi/chuc_trach) là nơi giữ ÁP LỰC; mỗi người có trọng số tag w (p.tag_w).
   - Hành động = công thức tag (ký hiệu 29 §6: ++ 1, + 0,5, − −0,5, −− −1); thêm hành động = thêm một dòng dữ liệu.
   - điểm(a) = [Σ_{c>0} c × w_t × (1 + x_t)] × Π_{c<0} (1 + c × w_t) × bối_cảnh(a) + nhiễu
     x_t: áp lực tag t, tăng ĐỀU mỗi lượt (phần điểm do tag đóng góp tăng nhanh theo w_t → tag chính "tăng tiến" nhanh hơn tag phụ),
     có trần; hệ số âm chỉ hạ điểm, không sinh áp lực ngược.
   - Chọn a: áp lực mỗi tag trong công thức giảm theo hệ số (++ còn giam=40%, + còn 70%) — "giảm chia theo mức liên quan".
   - Vì sao áp lực tăng đều mà không ∝ w: đo G2.1 — tăng ∝ nền + điểm × nền cho tần suất ≈ nền² (việc nền cao lặp 28 ngày, 100/100 NPC có việc không bao giờ làm).
   Mọi số tạm ở CHON.CF. */
(function () {
  'use strict';
  const CHON = window.CHON = {};
  const CF = CHON.CF = { tang: 0.3, giam: 0.4, tran: 10, nhieu: 0.3, san: 0.05,
    nhuCau: {}, chucTrach: 0.8, diLaiThanPhan: 0.3,
    soHd: { thanPhan: 4, tuDo: 4 }, hocVoTuDo: 0.5,
    nguongTu: 2.6 };   // người dùng 2026-11-26: điểm tag (không nhiễu) của việc tốt nhất < nguongTu thì người có võ đi TU (tĩnh toạ / luyện võ) thay vì việc lặt vặt   // G2.7e-1b (người dùng 2026-11-26): quỹ hành động NPC 2/1 → thử 4 và 6; thời gian mỗi hành động = 16 giờ / số hành động
  const HD = ((window.DATA_HE || {}).hanh_dong) || { ky_hieu: {}, hanh_dong: [] };
  const KH = HD.ky_hieu;
  // công thức số: {id: {tag: hệ số}}
  CHON.CT = {}; HD.hanh_dong.forEach(h => { const o = CHON.CT[h.id] = {}; Object.keys(h.cong_thuc).forEach(t => o[t] = KH[h.cong_thuc[t]] || 0); });
  CHON.HD = HD.hanh_dong;
  // tag nhu cầu của mọi người (sinh kế, nghỉ ngơi, rèn thân, giao tế) lấy từ dữ liệu; chức trách chỉ người canh giữ
  Object.keys(HD.tag_nhu_cau || {}).forEach(t => { if (t !== 'chuc_trach') CF.nhuCau[t] = HD.tag_nhu_cau[t].w; else CF.chucTrach = HD.tag_nhu_cau[t].w; });

  // o = { ds: [id hành động được xét], w: {tag: trọng số}, x: {tag: áp lực} (bị sửa), ct: {id: {tag: hệ số}} (mặc định CHON.CT), boi: {id: hệ số}, r }
  // công thức đổi sang hai mảng một lần (for-in trên object động chậm ~7 lần); thứ tự tag giữ nguyên nên tổng số thực y hệt.
  // Công thức chỉ được thêm tag lúc nạp file (nhu_cau, doi); thêm sau khi đã chọn thì phải tạo object mới.
  const BIEN = new WeakMap();
  const bien = c => { let b = BIEN.get(c); if (!b) { const t = Object.keys(c); BIEN.set(c, b = { t, v: t.map(k => c[k]) }); } return b; };
  CHON.chon = o => {
    const w = o.w, x = o.x, ct = o.ct || CHON.CT, boi = o.boi || {}, r = o.r || Math.random, ds = o.ds; let best = null, bv = -Infinity, btho = -Infinity, tbest = null, tv = -Infinity;
    const dt = o.dt == null ? 1 : o.dt; for (const t in w) x[t] = Math.min(CF.tran, (x[t] || 0) + CF.tang * dt);   // áp lực tăng theo thời gian trôi từ lần chọn trước (dt khối chuẩn)
    for (let i = 0; i < ds.length; i++) {
      const a = ds[i], c = ct[a]; if (!c) continue; const b = bien(c), T = b.t, V = b.v; let duong = 0, am = 1;
      for (let j = 0; j < T.length; j++) { const t = T[j], wt = w[t]; if (!wt) continue; const h = V[j]; if (h > 0) duong += h * wt * (1 + (x[t] || 0)); else am *= Math.max(CF.san, 1 + h * wt); }
      const m = boi[a], tho = Math.max(CF.san, duong) * am * (m == null ? 1 : m), v = tho + r() * CF.nhieu;
      if (v > bv) { bv = v; best = a; } if (tho > btho) btho = tho;
      if (o.thay && v > tv && o.thay.includes(a)) { tv = v; tbest = a; }
    }
    CHON._btho = btho;
    if (o.nguong != null && tbest !== null && btho < o.nguong) best = tbest;   // rảnh việc thì đi tu
    CHON._kRa = 1;
    if (best !== null) { const kk = Math.min((o.khoi && o.khoi[best]) || 1, o.con == null ? 1e9 : o.con); CHON._kRa = kk; const c = ct[best]; for (const t in c) if (c[t] > 0 && x[t] != null) x[t] *= 1 - (1 - CF.giam) * Math.min(1, c[t] * kk); }   // làm một khối kk: tag giảm tỉ lệ theo khối (nửa khối giảm nửa)
    return best;
  };
  // trọng số tag của một người: tính cách (tag_w) + tag nhu cầu (+ chức trách)
  CHON.wCua = (tagW, them) => Object.assign({}, CF.nhuCau, tagW || {}, them || {});

  // ---------- NPC ----------
  const TUAN = /Kỳ|Hộ|Binh|Võ|Bộ|Thị|Bổ|Vệ|Quân/;
  CHON.thanPhan = p => !!(p.k && !p.vo);     // 33 §1: NPC có thân phận (thuộc thế lực) 2 hành động/ngày; NPC tự do 1 — nay CF.soHd
  CHON.soHd = p => CHON.thanPhan(p) ? CF.soHd.thanPhan : CF.soHd.tuDo;
  CHON.chucTrach = p => !!(p.k && !p.vo && TUAN.test(p.cv || ''));
  const CHI_THEM = ['chua_thuong', 'tham_ngo', 'tranh_doat', 'den_bi_canh'];   // hành động chỉ có khi trạng thái cho phép (NHQ.dsThem)
  const NPC_HD = CHON.HD.filter(h => h.ai.includes('npc') && !CHI_THEM.includes(h.id)).map(h => h.id);
  CHON.dsNpc = p => NPC_HD.filter(a => !(a === 'tuan_tra' && !CHON.chucTrach(p)) && !(p.vo && (a === 'tu_luyen' || a === 'di_lai' || a === 'hoc_vo' || a === 'tham_hiem')) && !(a === 'tham_hiem' && !(window.CD && CD.coHiem(p.node))));
  // bối cảnh NPC: bị thương thì nghỉ át mọi thứ; người có thân phận ít rời nơi đóng
  CHON.boiNpc = p => {
    const o = p.bt > 0 ? { nghi: 8, chua_thuong: 8, lam_viec: 0.3, tu_luyen: 0.2, di_cho: 0.3, tuan_tra: 0.2, di_lai: 0.1, giao_du: 0.3, tham_hiem: 0.05 } : {};
    if (CHON.thanPhan(p)) o.di_lai = (o.di_lai || 1) * CF.diLaiThanPhan;
    else o.hoc_vo = (o.hoc_vo == null ? 1 : o.hoc_vo) * CF.hocVoTuDo;   // không thế lực: ít chỗ / thầy để tập
    if (window.NHQ && p.nac >= 4 && window.DP && DP.du(p) && p.kn && !NHQ.coTamPhap(p)) o.tham_ngo = 4;   // bình cảnh Nội Tức: thiếu tâm pháp thì đi tìm / tham ngộ (G2.7b)
    return o;
  };
  CHON.npcNgay = (p, r, o) => {
    o = o || {};
    if (p.nv !== 4) { if (window.TCG) TCG.dam(p); p.x = p.x || {}; p.nv = 4; delete p.nen; delete p.ap; }   // save cũ: áp lực theo hành động → theo tag (G2.3)
    const NQ = window.NHQ, n = CHON.soHd(p), kq = [];
    if (NQ && o.hq !== false) NQ.ngay(p, r);   // G2.7a tình trạng (A#68)
    for (let i = 0; i < n; i++) {   // hành động thứ hai tính lại sau khi áp lực đã giảm và hệ quả hành động đầu đã áp (G2.6)
      const w = CHON.wCua(p.tag_w, Object.assign(CHON.chucTrach(p) ? { chuc_trach: CF.chucTrach } : {}, NQ ? NQ.wThem(p) : null)), ds = CHON.dsNpc(p).concat(NQ ? NQ.dsThem(p) : []);
      const thay = p.vo ? null : ds.filter(a => a === 'tu_luyen' || a === 'hoc_vo');
      const a = CHON.chon({ ds, w, x: p.x, boi: CHON.boiNpc(p), r, nguong: thay && thay.length ? CF.nguongTu : null, thay }); kq.push(a); if (NQ && o.hq !== false) NQ.ap(p, a, r);
    }
    if (p.bt > 0 && !p.nang) p.bt = Math.max(0, p.bt - (window.TH_M || 1));   // B0.5: bước tháng trừ 30 ngày
    return kq;
  };
})();
