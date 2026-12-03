/* Bước 0 (the_gioi/91) — THỜI GIAN THEO THÁNG + TINH LỰC DUY NHẤT. MỌI SỐ LÀ TẠM, gom ở TH.CF.
   - Tinh lực = S.tam (khoá giữ nguyên; thể lực S.tl đã bỏ). Tối đa = mx('tam_luc') (thức hải). Hồi đầy mỗi tháng.
   - Hành động tốn tinh lực: `gio` của hành động quy ra phần của thanh: gio / gioThang × tối đa (1 tháng = gioThang "giờ tinh lực").
     ddTroiGio(h) (nơi duy nhất tiêu thời gian) = tiêu tinh lực; vượt thanh → qua tháng (công thức the_gioi/91 §8 câu 5).
   - Sang tháng: tinh lực dư → nội công (DP.cong); tháng + 1; mô phỏng thế giới 30 ngày ngầm (tạm — B0.5 đổi 1 bước = 1 tháng); hồi đầy.
   - Lịch suy từ S.ngay (30 ngày / tháng, 12 tháng / năm) — không thêm trạng thái, save cũ vẫn chạy.
   - S.gio giữ lại như bản suy ra (giờ-tinh-lực đã dùng) để code cũ đọc S.gio vẫn đúng. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.DP) return;
  const CF = {
    gioThang: 24,        // 1 tháng = 24 "giờ tinh lực" (giữ thước cũ của `gio` hành động)
    kmGio: 40,           // đi bộ: 40 km tốn 1 giờ tinh lực (tạm; 1 tháng đi được ~960 km)
    duTu: 1,             // tinh lực dư: mỗi gioBuoi giờ dư = 1 buổi tu vi
    heTu: 3,             // nhân MỌI tu vi người chơi nhận từ DP.cong (tạm; thước cũ theo ngày chậm ~19 lần khi tính theo tháng)
    lapMax: 4,           // một việc (có cd) làm tối đa mấy lần / tháng ở một nơi
    lapGiam: 0.6,        // lần thứ n+1 trong tháng: hiệu quả tu vi × lapGiam^n
    ngayThang: 30
  };
  const TH = window.TH = { CF, _lap: 1 };
  const MUA = ['Xuân', 'Hạ', 'Thu', 'Đông'];
  const idx = n => Math.floor(((n == null ? S.ngay : n) - 1) / CF.ngayThang);
  TH.lich = n => { const i = idx(n), t = i % 12 + 1; return { nam: Math.floor(i / 12) + 1, thang: t, mua: MUA[Math.floor((t - 1) / 3)] }; };
  TH.tenLich = n => { const l = TH.lich(n); return `Năm ${l.nam} · tháng ${l.thang} (${l.mua})`; };
  const tMax = () => Math.max(1, mx('tam_luc'));
  TH.chi = h => (h || 0) / CF.gioThang * tMax();                    // chi phí tinh lực của h giờ
  TH.du = h => TH.chi(h) <= S.tam + 1e-9;
  TH.nhan = h => Math.max(1, Math.round(TH.chi(h))) + ' tinh lực';
  const dongBo = () => { S.gio = Math.max(0, Math.min(CF.gioThang, (1 - S.tam / tMax()) * CF.gioThang)); };
  TH.dongBo = dongBo;

  // lượt làm lặp trong tháng (đặt lại khi sang tháng)
  const lapDoc = () => { if (!S.th_lap || S.th_lap.i !== idx()) S.th_lap = { i: idx(), c: {} }; return S.th_lap; };
  TH.lapSo = (a, cur) => a.cd && cur ? (lapDoc().c[ddCdK(a.k, cur)] || 0) : 0;
  TH.off = (a, cur) => {
    if (a.gio && !TH.du(a.gio)) return `Tinh lực không đủ (cần ${Math.round(TH.chi(a.gio))}, còn ${Math.round(S.tam)})`;
    if (a.cd && TH.lapSo(a, cur) >= CF.lapMax) return 'Tháng này đã làm việc này đủ nhiều ở đây';
    return '';
  };

  // ---------- tiêu tinh lực ----------
  TH.troiGio = h => {
    if (!h || h <= 0 || S.chet) return;
    const c = TH.chi(h);
    if (c <= S.tam + 1e-9) { S.tam = Math.max(0, S.tam - c); dongBo(); return; }
    let du = c - S.tam; S.tam = 0;
    while (du > 1e-9 && !S.chet) { TH.thangQua(true); const lay = Math.min(du, tMax()); S.tam = tMax() - lay; du -= lay; }
    dongBo();
    if (!S.dang) thuTrigger('moi_ngay') || thuTrigger('dang_bi_thuong');
  };

  // ---------- Sang tháng ----------
  // dư tinh lực → nội công, xảy ra đúng một lần mỗi lần qua ranh tháng (trong hook ngayQua bên dưới)
  TH.thangMoi = () => {
    const m = tMax(), con = Math.max(0, S.tam), gio = con / m * CF.gioThang; let tv = 0;
    if (gio > 0 && !S.chet) { TH._lap = 1; try { tv = DP.cong(gio / DP.CF.gioBuoi * CF.duTu); } catch (e) { console.error(e); } }
    S.tam = m; S.th_lap = null; dongBo();
    log(`Sang ${TH.tenLich()}: tinh lực dư ${Math.round(con)}/${m}${tv > 0 ? ` hoá nội công +${Math.round(tv)}` : ''}; tinh lực hồi đầy.`, 'm');
  };
  TH.thangQua = ngam => {
    if (S.chet) return;
    const i0 = idx(); window.ngayQua(CF.ngayThang);   // qua ranh → hook gọi thangMoi
    if (idx() === i0) TH.thangMoi();
    if (!ngam && !S.dang) thuTrigger('moi_ngay') || thuTrigger('dang_bi_thuong');
  };
  const nq = window.ngayQua;
  window.ngayQua = ngayQua = function () {
    const i0 = idx(), r = nq.apply(this, arguments);
    if (idx() > i0 && !TH._trong) { TH._trong = true; try { TH.thangMoi(); } finally { TH._trong = false; } }
    return r;
  };

  // ---------- thay các điểm tiêu thời gian của demo.js ----------
  window.ddTroiGio = ddTroiGio = TH.troiGio;
  window.nghi = nghi = function () { if (S.dang) return; TH.thangQua(); render(); };
  window.gioDi = gioDi = km => Math.max(0.25, km / CF.kmGio / (window.HTR ? HTR.toc() : 1));
  window.chuDuong = chuDuong = km => { const g = gioDi(km); return TH.nhan(g); };
  const ddChay0 = window.ddChay;
  window.ddChay = ddChay = function (k) {
    if (!S.dang) {
      const cur = ddKhu().dia_diem.find(x => x.id === S.dd), a = cur && DD_ACT.find(x => x.k === k && x.ok(cur));
      if (a) {
        const ly = TH.off(a, cur); if (ly) { log(ly + '. Sang tháng để hồi tinh lực.', 'b'); return render(); }
        if (a.cd) { const key = ddCdK(k, cur), L = lapDoc(), n = L.c[key] || 0; TH._lap = Math.pow(CF.lapGiam, n); L.c[key] = n + 1; S.cd[key] = 0; } else TH._lap = 1;
      }
    }
    try { return ddChay0.apply(this, arguments); } finally { TH._lap = 1; }
  };
  // hiệu quả tu vi giảm dần khi lặp một việc trong tháng
  const cong0 = DP.cong; DP.cong = function (buoi) { return cong0.call(this, buoi * (TH._lap || 1) * CF.heTu); };
  // hành động nghỉ → Sang tháng
  const an = DD_ACT.find(x => x.k === 'nghi'); if (an) { an.label = 'Sang tháng (nghỉ)'; an.tip = 'Tinh lực dư hoá nội công, tinh lực hồi đầy; có thể gặp cơ duyên'; an.run = () => nghi(1); }
})();
