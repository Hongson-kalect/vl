/* CHON — bộ chọn hành động theo tag, dùng chung cho NPC tự hành và nhân vật trong mô phỏng (G2.1, KE-HOACH-AP-THIET-KE.md).
   Nguồn: the_gioi/33 §1–2 (B§3), 29 §1 (hệ số tính cách 1,0 chủ đạo / 0,45 phụ).
   điểm(a) = nền(a) × (1 + áp_lực(a)) × bối_cảnh(a) + nhiễu
   - nền: cố định, từ vai trò + tính cách (giữ cá tính);
   - áp lực: mỗi lần chọn, mọi hành động tăng tang (điểm tăng ∝ nền), có trần; hành động được chọn còn giam (40%), không về 0;
   - bối cảnh: hệ số át áp lực (bị thương, máu thấp…) — không đi "luyện công vì đến lượt";
   - nhiễu nhỏ: cùng tính cách cùng "gu" nhưng khác lịch.
   Chưa làm: hành động chạm nhiều tag chia giảm theo mức liên quan (demo mỗi hành động là một khoá đơn). Mọi số tạm ở CHON.CF. */
(function () {
  'use strict';
  const CHON = window.CHON = {};
  // tang: áp lực mọi hành động tăng ĐỀU mỗi lượt; vì điểm = nền × (1 + áp lực) nên phần điểm tăng thêm tỉ lệ với nền (hợp tính cách tăng nhanh hơn)
  // và dài hạn tần suất ≈ tỉ lệ với nền (33 §2 ý 2). Nếu áp lực cũng tăng theo nền (tangTheoNen) thì tần suất ≈ nền²: đo 100 NPC × 365 ngày
  // thấy việc nền cao lặp tới 28 ngày liền, 100/100 NPC có việc không bao giờ làm → không dùng. Trần 10: việc bị bỏ lâu vẫn có lúc được chọn.
  const CF = CHON.CF = { tang: 0.3, tangTheoNen: false, giam: 0.4, tran: 10, nhieu: 0.3, chuDao: 1, phu: 0.45, rieng: 0.1, san: 0.02 };

  // o = { nen: {a: số}, ap: {a: số} (bị sửa), boi: {a: hệ số} | undefined, r: () => [0,1), bo: [a không xét] }
  CHON.chon = o => {
    const nen = o.nen, ap = o.ap, boi = o.boi || {}, r = o.r || Math.random; let best = null, bv = -Infinity;
    for (const a in nen) {
      if (o.bo && o.bo.includes(a)) continue;
      ap[a] = Math.min(CF.tran, (ap[a] || 0) + CF.tang * (CF.tangTheoNen ? nen[a] : 1));
      const v = nen[a] * (1 + ap[a]) * (boi[a] == null ? 1 : boi[a]) + r() * CF.nhieu;
      if (v > bv) { bv = v; best = a; }
    }
    if (best !== null) ap[best] *= CF.giam;
    return best;
  };

  // nền = gốc + Σ hệ số tính cách × (1,0 chủ đạo, 0,45 phụ); thêm khác biệt riêng ±rieng (băm theo khoá) để mỗi người một chút khác
  const bam = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  CHON.nen = (goc, bang, tinh, khoa) => {
    const o = Object.assign({}, goc);
    // tinh: {tag: trọng số} (hồ sơ G2.2) hoặc mảng tính cách (chủ đạo 1,0 / phụ 0,45)
    const ws = Array.isArray(tinh) || !tinh ? (tinh || []).map((t, i) => [t, i === 0 ? CF.chuDao : CF.phu]) : Object.entries(tinh);
    ws.forEach(([t, w]) => Object.keys(bang[t] || {}).forEach(a => { if (o[a] != null) o[a] += w * bang[t][a]; }));
    Object.keys(o).forEach(a => { o[a] = Math.max(CF.san, o[a] * (khoa == null ? 1 : 1 + CF.rieng * (2 * bam(khoa + '|' + a) - 1))); o[a] = Math.round(o[a] * 1000) / 1000; });
    return o;
  };

  // ---------- NPC: nền theo vai trò + tính cách (thay nền ngẫu nhiên cũ) ----------
  const NPC_TC = {
    chinh_truc: { lam_viec: 0.2, tuan_tra: 0.2 }, tham: { di_cho: 0.35, lam_viec: 0.15 }, nhat_gan: { nghi: 0.3, di_lai: -0.1 },
    trong_nghia: { tuan_tra: 0.15, di_lai: 0.1 }, da_nghi: { nghi: 0.1, di_cho: -0.15 }, hieu_thang: { tu_luyen: 0.4, tuan_tra: 0.1 },
    nhan_tu: { lam_viec: 0.1, nghi: 0.1 }, to_mo: { di_lai: 0.2, di_cho: 0.15 },
    // tạm (G2.2) cho trục cách sống; G2.3 thay toàn bộ bằng công thức hành động × tag
    can_cu: { lam_viec: 0.35, tu_luyen: 0.15 }, phong_tung: { di_cho: 0.25, nghi: 0.25, lam_viec: -0.2 }, cau_dao: { tu_luyen: 0.45 }, co_doc: { di_cho: -0.2, nghi: 0.15, di_lai: -0.05 },
    hao_phong: { di_cho: 0.15 }, dung_cam: { tuan_tra: 0.15 }, tham_vo: { tu_luyen: 0.2 }, trung_thanh: { tuan_tra: 0.15, di_lai: -0.05 }
  };
  CHON.NPC_TC = NPC_TC;
  CHON.nenNpc = p => {
    const tuan = /Kỳ|Hộ|Binh|Võ|Bộ|Thị|Bổ|Vệ|Quân/.test(p.cv || '');
    const goc = { lam_viec: 1, tu_luyen: p.vo ? 0.2 : 0.6, di_cho: 0.5, tuan_tra: tuan ? 1.2 : 0.15, nghi: 0.5, di_lai: p.vo ? 0.02 : CHON.thanPhan(p) ? 0.08 : 0.2 };   // người có thân phận ít rời nơi đóng
    return CHON.nen(goc, NPC_TC, p.tag_w || p.tinh, (window.NPC_SEED || 1) + '|' + p.id);
  };
  CHON.thanPhan = p => !!(p.k && !p.vo);     // 33 §1: NPC có thân phận (thuộc thế lực) 2 hành động/ngày; NPC tự do 1
  // bối cảnh NPC: đang bị thương thì nghỉ át mọi thứ
  CHON.boiNpc = p => p.bt > 0 ? { nghi: 8, lam_viec: 0.3, tu_luyen: 0.2, di_cho: 0.3, tuan_tra: 0.2, di_lai: 0.1 } : null;
  CHON.npcNgay = (p, r) => {
    if (p.nv !== 3) { if (window.TCG) TCG.dam(p); p.nen = CHON.nenNpc(p); p.nv = 3; p.ap = p.ap || {}; }   // save cũ: đổi khoá + hồ sơ tag (G2.2), nền theo tính cách
    const boi = CHON.boiNpc(p), n = CHON.thanPhan(p) ? 2 : 1, ds = [];
    for (let i = 0; i < n; i++) ds.push(CHON.chon({ nen: p.nen, ap: p.ap, boi, r }));   // hành động thứ hai tính lại sau khi áp lực đã giảm
    if (p.bt > 0) p.bt--;
    return ds;
  };
})();
