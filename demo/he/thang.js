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
    hoiHp: 0.3, hoiNc: 0.5, hoiBiThuong: 0.5,   // 96 §5: một tháng không bị thương hồi ≈30 % khí huyết, ≈50 % nội lực (tạm); đang bị thương còn một nửa (tạm)
    duTu: 1,             // tinh lực dư: mỗi gioBuoi giờ dư = 1 buổi tu vi
    gioTu: 16,           // GIỜ TU mỗi giờ tinh lực — CHUNG người chơi và NPC (24 giờ tinh lực = 384 giờ tu / tháng); khác nhau chỉ do chỉ số (ngộ, tâm pháp, tính cách)
    // tỉ lệ chuyên tâm: giờ để dư (người chơi) / giờ nghỉ (NPC) hoá tu vi bao nhiêu — nền CHUNG, rồi cộng theo tính cách (the_gioi/106)
    chuyenTam: { nen: 0.6, tinh: { can_cu: 0.25, cau_dao: 0.2, tham_vo: 0.1, nhan_nai: 0.1, phong_tung: -0.35 }, thuong: 0.3, min: 0.15, max: 1 },
    lapMax: 4,           // một việc (có cd) làm tối đa mấy lần / tháng ở một nơi
    lapGiam: 0.6,        // lần thứ n+1 trong tháng: hiệu quả tu vi × lapGiam^n
    ngayThang: 30,
    hdThang: 8,          // B0.5: một NPC làm 8 việc / tháng (= gioThang / gioBuoi); trước đây 4 việc × 30 ngày
    gioNpc: 480,         // giờ tu của NPC mỗi tháng = 30 ngày × 16 giờ cũ (giữ tốc độ NPC cũ làm gốc, 77)
    heSkThang: 6,        // sự kiện 'moi_ngay' chỉ tung 1 lần / tháng (trước 30 lần): nhân xác suất ×6 (tạm; còn các lần vào địa điểm)
    heAn: 5,             // phí ăn ở tháng = phí ngày × 30 / heAn
    hdNgayCu: 120,       // 4 việc × 30 ngày cũ
    heGap: 4,            // gặp / ra tay trong 1 tháng: xác suất 1 lượt = 1−(1−p)^heGap (tạm; đo 36 tháng: vòng ngày cũ ≈ 12 lần AY, heGap 6 → 28, 2,5 → 5; chọn 4)
    heLuong: 15          // bạc kiếm / tiêu mỗi việc ×15 để thu nhập tháng giữ nguyên (120 việc cũ → 8 việc)
  };
  const TH = window.TH = { CF, _lap: 1 };
  const MUA = ['Xuân', 'Hạ', 'Thu', 'Đông'];
  const idx = n => Math.floor(((n == null ? S.ngay : n) - 1) / CF.ngayThang);
  TH.lich = n => { const i = idx(n), t = i % 12 + 1; return { nam: Math.floor(i / 12) + 1, thang: t, mua: MUA[Math.floor((t - 1) / 3)] }; };
  TH.tenLich = n => { const l = TH.lich(n); return `Năm ${l.nam} · tháng ${l.thang} (${l.mua})`; };
  const tMax = () => Math.max(1, mx('tam_luc'));
  // buff tinh lực = GIẢM tiêu hao, mỗi nguồn nhân riêng (người dùng chốt 2026-12-30), sàn 0,5 (tạm). Nguồn: cải mệnh / pháp bảo / nhánh (TRAN) và S.pv cũ
  TH.heGiam = () => { let k = 1; if (window.TRAN && TRAN.tinh) { const r = TRAN.tinh('tam_luc'); for (const h in r.he) k *= 1 - r.he[h].duoc; k *= 1 - r.am; } k *= 1 - ((S.pv && S.pv.tam_luc) || 0); return Math.max(0.5, k); };
  TH.tam = x => Math.round(x * TH.heGiam());                          // giá tinh lực ghi bằng số (thang 100) sau khi giảm
  TH.chi = h => (h || 0) / CF.gioThang * tMax() * TH.heGiam();        // chi phí tinh lực của h giờ
  TH.du = h => TH.chi(h) <= S.tam + 1e-9;
  TH.nhan = h => Math.max(1, Math.round(TH.chi(h))) + ' tinh lực';
  TH.chuyenTam = ai => {
    const C = CF.chuyenTam, ds = (ai === S ? S.tinh_cach : ai.tinh) || [], bt = ai === S ? !!(window.TT && TT.bac && TT.bac() >= 0) : ai.bt > 0;
    return Math.max(C.min, Math.min(C.max, ds.reduce((t, k) => t + (C.tinh[k] || 0), C.nen))) * (bt ? C.thuong : 1);
  };
  const dongBo = () => { S.thang = idx(); S.gio = Math.max(0, Math.min(CF.gioThang, (1 - S.tam / tMax()) * CF.gioThang)); if (window.NKH && !TH._trongNpc) { TH._trongNpc = 1; try { NKH.tien(S.gio); } catch (e) { console.error(e); } finally { TH._trongNpc = 0; } } };
  TH.dongBo = dongBo; TH.idx = idx;
  TH.K = () => TH._buoc || 1;                                            // số ngày gộp trong lượt gọi này (1 khi đi từng ngày lẻ)
  TH.xs = p => TH._buoc ? 1 - Math.pow(1 - Math.min(0.95, Math.max(0, p)), CF.heGap) : p;   // xác suất theo ngày → theo tháng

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
    if (window.HT && HT.dam) HT.dam();
    const m = tMax(), con = Math.max(0, S.tam);   // tinh lực dư không tự tu nữa (2026-12-30): muốn tu thì bấm «Tu luyện» (ui/tu_luyen.js)
    S.tam = m; S.th_lap = null; try { TH._trongNpc = 1; TH.npcThang(); } catch (e) { console.error(e); } finally { TH._trongNpc = 0; } dongBo();
    log(`Sang ${TH.tenLich()}: ${con >= 1 ? `bỏ phí ${Math.round(con)}/${m} tinh lực; ` : ''}tinh lực hồi đầy.`, 'm');
  };
  // Sang tháng = đi tới RANH THÁNG KẾ (không cố định 30 ngày), từng ngày một; dừng giữa chừng khi có người tìm tới / sự kiện / chết
  // (truy sát, thích khách: kẻ tới trong tháng thì người chơi phải xử lý ngay, rồi Sang tháng tiếp phần còn lại).
  TH.thangQua = ngam => {
    if (S.chet) return;
    const n = CF.ngayThang - ((S.ngay - 1) % CF.ngayThang), ng0 = S.ngay; TH._loop = 1; TH._buoc = n;
    try { window.ngayQua(n); } finally { TH._loop = 0; TH._buoc = 0; }   // MỘT bước cho cả tháng (không còn 30 vòng ngầm)
    TH.anThang(S.ngay - ng0);
    if (window.LUU) LUU.save('auto');   // một lần cho cả tháng (save tự bỏ qua khi chạy bản sao)
    if (!ngam && !S.dang && !S.ay && !S.chet) thuTrigger('moi_ngay') || thuTrigger('dang_bi_thuong');
  };
  // ---------- sinh hoạt (ăn ở) gộp theo tháng ----------
  // SH.sinhHoat chạy mỗi ngày trong vòng; trong vòng tháng phí ăn ở = 0 và không ghi nhật ký, rồi trả MỘT lần: phí ngày × số ngày / heAn
  // (heAn: người chơi chỉ làm ~8 việc / tháng nên phí ăn ở tháng = chừng 6 ngày cũ; tạm).
  const an0 = window.SH && SH.anNgay, log0 = window.log;
  if (an0) SH.anNgay = () => TH._loop ? 0 : an0();
  window.log = log = function (t) { if (TH._loop && /^Ăn ở lẻ/.test(t)) return; return log0.apply(this, arguments); };
  TH.anThang = ngay => {
    if (!an0 || ngay <= 0 || !S.hero || S.chet) return;
    const cost = Math.max(1, Math.round(an0() * ngay / CF.heAn)); if (SH.sum) SH.sum.an += Math.min(S.bac, cost);
    if (S.bac >= cost) { S.bac -= cost; S.doi = 0; log(`Ăn ở tháng qua: −${cost} bạc${S.node === S.nha ? ' (ở nhà)' : ''}.`, 'm'); return; }
    const thieu = 1 - S.bac / cost, ngDoi = ngay * thieu / CF.heAn; S.bac = 0; S.doi = (S.doi || 0) + Math.max(1, Math.round(ngDoi)); if (SH.sum) SH.sum.doi += Math.round(ngDoi);
    log(`Bạn không đủ bạc ăn ở (đang đói).`, 'b');
    const C = SH.CF, m = mx('khi_huyet'); if (C && S.doi >= C.doiNgay) { S.hp = Math.max(Math.round(m * C.doiSan), S.hp - Math.round(m * C.doiHp * ngDoi)); log('Đói lả, mất sức.', 'b'); }
  };
  // hồi phục mỗi ngày (demo.js ngayQua gọi): chia đều mức hồi cả tháng
  TH.hoiNgay = (m) => { const k = (window.TT && TT.cur() ? CF.hoiBiThuong : 1) / CF.ngayThang * (m || 1); S.hp += Math.round(mx('khi_huyet') * CF.hoiHp * k); S.nc += Math.round(mx('noi_cong') * CF.hoiNc * k); };
  const nq = window.ngayQua;
  window.ngayQua = ngayQua = function (n, nosim) {
    if (TH._buoc && n === TH._buoc) { const i0 = idx(); nq(n, nosim); if (idx() > i0 && !TH._trong) { const b = TH._buoc; TH._buoc = 0; TH._trong = true; try { TH.thangMoi(); } finally { TH._trong = false; TH._buoc = b; } } return; }
    // từng ngày một để mỗi ranh tháng đi qua đều gọi thangMoi (n lớn có thể qua nhiều tháng)
    for (let i = 0; i < (n || 0); i++) {
      const i0 = idx(); TH._chuaCuoi = i < n - 1; try { nq(1, nosim); } finally { TH._chuaCuoi = false; }
      if (idx() > i0 && !TH._trong) { TH._trong = true; try { TH.thangMoi(); } finally { TH._trong = false; } }
    }
  };

  // ---------- B0.5: NPC / thế giới 1 bước = 1 THÁNG ----------
  // npcSim ngày lẻ (sự kiện chờ vài ngày, đi đường ngắn…) chỉ lan tin + xã hội; hành động NPC chạy MỘT lần mỗi lần qua ranh tháng với số đã gộp.
  const npcSim0 = window.npcSim;
  window.npcSim = npcSim = function () {
    if (TH._npcThang) return npcSim0.apply(this, arguments);
    try { npcXH(); tinLan(); } catch (e) { console.error(e); }
  };
  TH.npcThang = () => {
    const sh = CHON.CF.soHd, tg = NHQ.CF.thucGio; TH._npcThang = 1; window.TH_M = CF.ngayThang; window.TH_B = CF.heLuong; window.TH_K = CF.hdNgayCu / CF.hdThang;
    CHON.CF.soHd = { thanPhan: CF.hdThang, tuDo: CF.hdThang }; NHQ.CF.thucGio = CF.gioNpc;
    try { npcSim0(); if (NHQ.theHeMoi) NHQ.theHeMoi(); } finally { CHON.CF.soHd = sh; NHQ.CF.thucGio = tg; TH._npcThang = 0; window.TH_M = 1; window.TH_B = 1; window.TH_K = 1; }
  };

  const tt0 = window.thuTrigger;
  window.thuTrigger = thuTrigger = function (kich) {
    if (kich !== 'moi_ngay') return tt0.apply(this, arguments);
    const m = S.mult; S.mult = m * CF.heSkThang; try { return tt0.apply(this, arguments); } finally { S.mult = m; }
  };

  // ---------- thay các điểm tiêu thời gian của demo.js ----------
  window.ddTroiGio = ddTroiGio = TH.troiGio;
  window.nghi = nghi = function () { if (S.dang) return; TH.thangQua(); render(); };
  window.gioDi = gioDi = km => Math.max(0.25, km / CF.kmGio / (window.OBD && OBD.dh ? OBD.toc(S) : window.HTR ? HTR.toc() : 1));   // 4.4b: tốc độ theo nấc, thân pháp, thú cưỡi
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
    const tl = S.th_lap ? Object.assign({}, S.th_lap.c) : null; window.HUT = false;
    try { return ddChay0.apply(this, arguments); } finally { TH._lap = 1; if (window.HUT && tl && S.th_lap) S.th_lap.c = tl; }
  };
  // hiệu quả tu vi giảm dần khi lặp một việc trong tháng
  // tu vi theo GIỜ (hành động địa điểm, tinh lực dư) nhân gioTu như NPC; tu vi theo VIỆC (trận, sự kiện, bí cảnh) không nhân
  const cong0 = DP.cong; DP.cong = function (buoi) { if (S.ngo == null && window.AY && AY.bom) AY.bom(); return cong0.call(this, buoi * (TH._lap || 1) * (TH._theoGio ? CF.gioTu : 1)); };
  const hd0 = DP.hanhDong; DP.hanhDong = function () { TH._theoGio = 1; try { return hd0.apply(this, arguments); } finally { TH._theoGio = 0; } };
  // hành động nghỉ → Sang tháng
  const an = DD_ACT.find(x => x.k === 'nghi'); if (an) { an.label = 'Sang tháng (nghỉ)'; an.tip = 'Tinh lực hồi đầy (phần chưa dùng bỏ đi); có thể gặp cơ duyên'; an.run = () => nghi(1); }
})();
