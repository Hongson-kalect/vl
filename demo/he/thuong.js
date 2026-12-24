/* P2 — Thương tích 3 bậc (the_gioi/36 §3.1, 37 §0, CHỐT). S.thuong giữ tối đa 1 mục { bac, het } (het tính bằng ngày, có thể lẻ .5).
   - Sau trận: HP < 20% HP tối đa hiệu dụng → lên 1 bậc: bị thương −20%, trọng thương −30%, đại thương −50% mọi chỉ số khi chiến đấu.
   - Mỗi bậc hiệu ứng 7 ngày, hết thì tự khỏi. Đại thương dính thêm: còn lại = max(7, còn lại + 3,5), bậc không đổi; còn lại > 30 ngày thì chết.
   - Y quán: 1 giờ / 4 giờ / đại thương = 1/5 số ngày còn lại (tối thiểu 1, tối đa 4 ngày, làm tròn nửa ngày). Giá: base dải × {0,005; 0,015; 0,04} (người dùng chốt hạ 2026-11-25). */
(function () {
  const BAC = ['bi_thuong', 'trong_thuong', 'dai_thuong'];
  const TEN = { bi_thuong: 'Bị thương', trong_thuong: 'Trọng thương', dai_thuong: 'Đại thương' };
  const GIAM = { bi_thuong: 0.2, trong_thuong: 0.3, dai_thuong: 0.5 }, YQ_GIO = { bi_thuong: 2, trong_thuong: 8 }, TU_GIO = { bi_thuong: 8, trong_thuong: 20 }, DT_THEM = 30, DT_TRAN = 90   /* tạm: tự vận công trị thương; đại thương nặng thêm +1 tháng, quá 3 tháng thì chết */   /* B0.6: giờ = tinh lực (24 giờ = 1 tháng); thương càng nặng càng tốn, không đủ thì qua tháng */, YQ_GIA = { bi_thuong: 0.005, trong_thuong: 0.015, dai_thuong: 0.04 };
  const it = () => 1 - (window.TRAN ? TRAN.cua('khoi_thuong') : 0);   // cải mệnh Thân hồi…: bớt thời gian khỏi thương
  const TT = window.TT = {
    BAC, TEN,
    cur() { if (S.thuong.length > 1) { const m = S.thuong.reduce((a, b) => BAC.indexOf(b.bac) > BAC.indexOf(a.bac) ? b : a); S.thuong = [m]; } return S.thuong[0] || null; },
    bac() { const t = TT.cur(); return t ? BAC.indexOf(t.bac) : -1; },
    heSo() { const t = TT.cur(); return t ? 1 - (GIAM[t.bac] || 0) : 1; },
    con(t) { return Math.max(0, Math.ceil(((t || TT.cur()).het - S.ngay) / 30)); },   // số tháng còn lại
    nhan(t) { return `${TEN[t.bac] || t.bac} −${Math.round((GIAM[t.bac] || 0) * 100)}% · còn ${TT.con(t)} tháng`; },
    hpMaxHd() { return mx('khi_huyet') * TT.heSo(); },
    // lên bậc; toi = bậc tối thiểu muốn đạt (sự kiện 'thuong_tich' có thể chỉ định trọng thương)
    nang(lyDo, toi) {
      const i = TT.bac(), t = TT.cur();
      if (i === 2) { const moi = Math.max(0, t.het - S.ngay) + Math.round(DT_THEM * it()); t.het = S.ngay + moi; log(`Đại thương nặng thêm (${lyDo}): còn ${soThang(moi)} tháng.`, 'b'); if (moi > DT_TRAN) TT.chet(); return; }
      const j = Math.min(2, Math.max(i + 1, toi === undefined ? 0 : toi)); S.thuong = [{ bac: BAC[j], het: S.ngay + Math.round(30 * it()) }];
      log(`${TEN[BAC[j]].toUpperCase()} (${lyDo}): −${Math.round(GIAM[BAC[j]] * 100)}% chỉ số chiến đấu (tự khỏi sau 1 tháng${j < 2 ? '; có thể dùng tinh lực chữa sớm' : ''}).`, 'b');
    },
    sauTran(lyDo) { if (S.hp < 0.2 * TT.hpMaxHd()) TT.nang(lyDo || 'sau trận'); },
    giaYq() { const t = TT.cur(); return t ? Math.max(1, Math.round(DATA.gia_base[dai(S.nac)] * YQ_GIA[t.bac])) : 0; },
    gioYq() { const t = TT.cur(); if (!t) return 0; return Math.round((t.bac !== 'dai_thuong' ? YQ_GIO[t.bac] : 24) * it() * 10) / 10; },
    gioTu() { const t = TT.cur(); return t ? Math.round((TU_GIO[t.bac] || 0) * it() * 10) / 10 : 0; },
    tuTri() {   // tự vận công: không tốn bạc, tốn tinh lực; đại thương không tự chữa được
      const t = TT.cur(), h = TT.gioTu(); if (!t) return log('Bạn không có thương thế.', 'm'); if (!h) return log('Đại thương không thể tự vận công: cần y quán hoặc nằm đủ 1 tháng.', 'b');
      S.thuong = []; ddTroiGio(h); log(`Vận công trị ${TEN[t.bac].toLowerCase()}: ${window.TH ? TH.nhan(h) : h + ' giờ'}.`, 'g'); render();
    },
    yQuan() {
      const t = TT.cur(); if (!t) { log('Bạn không có thương thế.', 'm'); return; }
      const c = TT.giaYq(); if (S.bac < c) { log(`Y quán đòi ${c} bạc để chữa ${TEN[t.bac].toLowerCase()}.`, 'b'); return; }
      const h = TT.gioYq(); S.bac -= c; S.thuong = [];
      if (typeof ddTroiGio === 'function') ddTroiGio(h);   // vượt tinh lực → qua tháng (TH.troiGio)
      log(`Y quán chữa ${TEN[t.bac].toLowerCase()}: ${window.TH ? (h >= 24 ? (h / 24) + ' tháng' : TH.nhan(h)) : h + ' giờ'} nằm chữa, chi ${c} bạc.`, 'g'); render();
    },
    chet(ly) {
      S.chet = true; if (!ly) log('Đại thương kéo dài quá 3 tháng: bạn đã chết.', 'b');
      let o = document.getElementById('chet'); if (!o) { o = document.createElement('div'); o.id = 'chet'; document.body.appendChild(o); }
      o.style.cssText = 'position:fixed;inset:0;z-index:999;background:#000c;color:#eee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:18px';
      o.innerHTML = '<div style="font-size:30px;color:#d55">Thân tử đạo tiêu</div><div>' + (ly ? String(ly).replace(/</g, '&lt;') : 'Đại thương kéo dài quá 3 tháng.') + '</div><div><button class="btn" id="chet_tai">Tải ô tự lưu</button> <button class="btn" id="chet_moi">Ván mới</button></div>';
      o.querySelector('#chet_moi').onclick = () => (window.LUU ? LUU.xong() : Promise.resolve()).finally(() => location.reload());
      o.querySelector('#chet_tai').onclick = () => { if (window.LUU && LUU.load('auto')) { o.remove(); S.chet = false; if (S.gchCho) { delete S.gchCho; if (typeof render === 'function') render(); } /* 4.3: bản lưu ngay lúc gặp chuyện thì coi như chưa gặp, khỏi kẹt ở kết quả đã định */ } };
    }
  };
})();
