/* M3 — Thông Mạch (đại cảnh giới 3, nấc 8–11). Đặc tả: demo/he/chien_dac_ta.md §9. MỌI SỐ LÀ TẠM, gom ở CF.
   - Chu Thiên trong trận + Linh Giác (né, hội tâm): tính trong he/chien.js (CF.tm, CHIEN.lgNac). Ở đây: hồi ngoài bản đồ, phát hiện phục kích, tắc nghẽn kinh mạch, giao diện.
   - S.tac_nghen = { ngay } (tắt Chu Thiên trong trận + ngoài bản đồ, NC tối đa −20 %, tỉ lệ đột phá −15 %); giảm 1 ngày mỗi ngày qua; y quán chữa được. */
(function () {
  const CF = {
    daiMo: 3, hoiKh: 0.03, hoiNc: 0.06,          // ngoài bản đồ mỗi GIỜ, khi không thương và không tắc nghẽn (% tối đa)
    pkMax: 0.6, pkChia: 100,                      // xác suất phát hiện phục kích = min(pkMax, LG / pkChia)
    tacNac: 8, tacXs: 0.5, tacNgay: 30, tiLe: 0.15, ncTac: 0.8, yGia: 0.015, yGio: 4   // tắc nghẽn: nấc đích tối thiểu, xác suất, số ngày, giảm tỉ lệ đột phá, hệ số NC tối đa, giá y quán (× base dải, như trọng thương), giờ chữa
  };
  const dai = () => window.KN ? KN.daiNac(S.nac) : 0, tac = () => !!(S.tac_nghen && S.tac_nghen.ngay > 0);
  const TM = window.TM = {
    CF, tac,
    co: () => dai() >= CF.daiMo,
    chuThien: () => TM.co() && !tac(),
    lg: () => window.CHIEN ? CHIEN.lgTa() : 0,
    tacNghen(nacDich, u) {   // u: số gieo sẵn (thu_thach.js); không có thì gieo rnd
      if (nacDich < CF.tacNac) return false;
      if ((u == null ? rnd() : u) >= CF.tacXs * (1 - (window.TRAN ? TRAN.cua('tac_nghen') : 0))) return false;
      S.tac_nghen = { ngay: CF.tacNgay }; log(`Kinh mạch tắc nghẽn sau lần xung mạch hỏng: không vận được Chu Thiên, nội công tối đa −${Math.round((1 - CF.ncTac) * 100)}%, đột phá lần tới −${Math.round(CF.tiLe * 100)}% (${soThang(CF.tacNgay)} tháng; y quán chữa được).`, 'b'); return true;
    },
    giaYq: () => Math.max(1, Math.round(DATA.gia_base[dai()] * CF.yGia))
  };

  // NC tối đa −20 % khi tắc nghẽn (mọi nơi dùng NV.max / mx)
  if (window.NV) { const cu = NV.max; NV.max = function (k) { const r = cu.apply(this, arguments); return k === 'noi_cong' && tac() ? Math.round(r * CF.ncTac) : r; }; }

  // qua ngày: tắc nghẽn giảm dần
  if (typeof ngayQua === 'function') {
    const cu = window.ngayQua;
    window.ngayQua = function (n) {
      const r = cu.apply(this, arguments);
      if (S.tac_nghen) { S.tac_nghen.ngay -= (n || 1); if (S.tac_nghen.ngay <= 0) { S.tac_nghen = null; log('Kinh mạch đã thông trở lại.', 'g'); } if (typeof clampS === 'function') clampS(); }
      return r;
    };
  }

  // hồi ngoài bản đồ: mỗi giờ khi không thương, không tắc nghẽn, đại ≥ 3 (kiểm điều kiện TRƯỚC khi trôi giờ — trôi qua ngày có thể làm hết thương)
  if (typeof ddTroiGio === 'function') {
    const cu = window.ddTroiGio;
    window.ddTroiGio = function (h) {
      const ok = TM.chuThien() && !(window.TT && TT.cur()) && !S.chet, r = cu.apply(this, arguments);
      if (ok && h > 0) {
        const hpM = window.TT ? TT.hpMaxHd() : mx('khi_huyet'), k0 = S.hp, n0 = S.nc;
        if (S.hp < hpM) S.hp = Math.min(Math.round(hpM), S.hp + Math.round(CF.hoiKh * mx('khi_huyet') * h));
        S.nc = Math.min(NV.max('noi_cong'), S.nc + Math.round(CF.hoiNc * NV.max('noi_cong') * h));
        TM.hoiNgoai = { kh: S.hp - k0, nc: S.nc - n0 };
      }
      return r;
    };
  }

  // phát hiện phục kích bằng Linh Giác. TODO: mô phỏng (thấy tin ẩn) — chưa có hệ mô phỏng thật, sau này Linh Giác cũng lộ tin ẩn.
  if (typeof resolvePk === 'function') {
    const cu = window.resolvePk, bt = window.battle;
    window.resolvePk = function () {
      if (S._pk && TM.co()) { const lg = TM.lg(), p = Math.min(CF.pkMax, lg / CF.pkChia); if (rnd() < p) { TM._tc = true; log('Linh giác báo động, bạn phát hiện kẻ phục kích.', 'g'); } }
      try { return cu.apply(this, arguments); } finally { TM._tc = false; }
    };
    window.battle = function (kho, ten, lv, o) { if (TM._tc) { o = Object.assign({}, o, { tienCong: true }); TM._tc = false; } return bt.call(this, kho, ten, lv, o); };
  }

  // y quán: chữa tắc nghẽn (giá như trọng thương, 4 giờ), kèm chữa thương nếu có
  if (window.TT) {
    const cu = TT.yQuan;
    TT.yQuan = function () {
      if (tac()) {
        const c = TM.giaYq(); if (S.bac < c) { log(`Y quán đòi ${c} bạc để thông kinh mạch.`, 'b'); return; }
        S.bac -= c; S.tac_nghen = null; log(`Y quán châm cứu thông kinh mạch, chi ${c} bạc.`, 'g'); if (typeof ddTroiGio === 'function') ddTroiGio(CF.yGio);
        if (!TT.cur()) { render(); return; }
      }
      return cu.apply(this, arguments);
    };
  }

  // Chỉ số: Linh Giác (tab Chỉ số của Hồ sơ). lgThem: phần né / hội tâm thật sự được thêm khi Linh Giác được cộng (sau trần)
  const lgThem = k => (window.TRAN ? (TRAN.cua(k) - TRAN.tinh(k, S, null, true).tong) * (k === 'ne_tranh' ? NV.toc() * NV.NE_TOC : NV.gocTa().hoi_tam) : 0);
  if (window.NV) {
    const cu = NV.htmlChiSo;
    NV.htmlChiSo = function () {
      let h = cu.apply(this, arguments); if (!TM.co()) return h;
      h += `<div class="o3"><span>Linh Giác</span><b>${TM.lg()}</b><span class="m">+${Math.round(CHIEN.lgNac(S.nac) * CHIEN.CF.tm.lgNe + lgThem('ne_tranh'))} né tránh, +${Math.round(CHIEN.lgNac(S.nac) * CHIEN.CF.tm.lgHoiTam + lgThem('hoi_tam'))} hội tâm; ${Math.round(Math.min(CF.pkMax, TM.lg() / CF.pkChia) * 100)}% phát hiện phục kích</span></div>`;
      h += tac() ? `<p class="m" style="color:#a02a2a">Tắc nghẽn kinh mạch (${soThang(S.tac_nghen.ngay)} tháng): không vận Chu Thiên, nội công tối đa −${Math.round((1 - CF.ncTac) * 100)}%.</p>` : '<p class="m">Chu Thiên đang vận: mỗi lượt trong trận hồi khí huyết và nội công; ngoài bản đồ tự hồi khi không thương.</p>';
      return h;
    };
  }
})();
