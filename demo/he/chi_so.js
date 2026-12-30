/* CS — chỉ số gốc (the_gioi/105 §1–2, phần đã chốt; SỐ TẠM gom ở CS.CF).
   - 6 chỉ số: STR sức mạnh · AGI thân pháp · VIT thể chất · END bền bỉ · PER cảm giác · SPR tinh thần. Lưu thập phân ở S.cs.
   - F(n) ngưỡng đầy (×1,10 tiểu, ×1,25 đại cảnh giới) · S(n) hệ số cảnh giới = boi(n)·10/F(n) · trần(n) = F(n) + 0,3 × khoảng tới F(n+1).
   - Dẫn xuất = K·m·S(n) = công thức cũ theo nấc × m / F(n) (m = trộn chỉ số): người đầy ngưỡng ra đúng khí huyết, công, thủ như trước.
     Đột phá giữ điểm, chỉ F và S đổi.
   - Nội lực tối đa = 140·boi(nấc)·m/F (105 §2); thức hải ở he/ky_nang.js; cổng đột phá ở he/dot_pha.js.
   - NPC chưa lưu điểm: coi như đầy ngưỡng (105 §8). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.NV) return;
  const BASE = ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'];
  const TEN = { STR: 'Sức mạnh', AGI: 'Thân pháp', VIT: 'Thể chất', END: 'Bền bỉ', PER: 'Cảm giác', SPR: 'Tinh thần' };
  // binh khí → [chính, phụ] (105 §3). Chùy, Đoản binh thêm khi có dữ liệu võ kĩ.
  const BK = { quyen: ['STR', 'VIT'], gay: ['END', 'VIT'], kiem: ['AGI', 'PER'], dao: ['STR', 'AGI'], thuong: ['PER', 'END'], chuy: ['STR', 'END'], doan: ['SPR', 'AGI'] };
  const CF = {
    f1: 10, tieu: 1.10, dai: 1.25, vuot: 0.3, cuoi: 1.05,
    khoiDau: 8,                                    // ván mới: điểm theo thang F(1) = 10 (nhân F(nấc)/10)
    // lệch theo xuất thân: xuat_than.json «lech_cs» (105 đã chốt: 8 mỗi chỉ số, xuất thân chuyển ±2; 106 §6 đề xuất mặc định 6: chưa duyệt)
    tcSan: 0.925, tcDai: 0.15,                     // tư chất binh khí 0–100 → công × 0,925–1,075
    // dẫn xuất → trộm chỉ số
    m: { khi_huyet: { VIT: 0.75, END: 0.25 }, phong_ngu: { VIT: 0.7, STR: 0.3 }, chinh_xac: { PER: 0.7, AGI: 0.3 }, toc_do: { AGI: 1 }, hoi_tam: { PER: 0.6, SPR: 0.4 }, noi_cong: { SPR: 0.8, END: 0.2 } },
    chinhPhu: [0.65, 0.35]
  };
  const CS = window.CS = { BASE, TEN, BK, CF };

  const daiCG = n => { const C = (window.DATA_HE || {}).canh_gioi || []; return (C[Math.min(19, n) - 1] || {}).dai_canh_gioi; };
  const F_ = [];
  CS.F = n => { n = Math.max(1, Math.min(20, n)); if (F_[n]) return F_[n]; let f = CF.f1; for (let i = 2; i <= n; i++) f *= i > 19 || daiCG(i) !== daiCG(i - 1) ? CF.dai : CF.tieu; return F_[n] = f; };
  CS.S = n => NV.boi(n) * CF.f1 / CS.F(n);
  CS.tran = n => n < 19 ? CS.F(n) + CF.vuot * (CS.F(n + 1) - CS.F(n)) : CS.F(n) * CF.cuoi;

  CS.dam = () => {
    if (S.cs || !S.hero) return S.cs;
    const n = S.nac || 1, k = CS.F(n) / CF.f1, moi = (S.ngay || 1) <= 1;
    const lech = XT.cua('lech_cs');
    if (moi) S.dauVan = n; S.cs = {}; BASE.forEach(b => S.cs[b] = Math.round((moi ? (CF.khoiDau + (lech[b] || 0)) * k : CS.F(n)) * 100) / 100);   // ván cũ: đầy ngưỡng
    return S.cs;
  };
  // binh khí chủ tu: người chơi chọn; mặc định loại tư chất cao nhất
  CS.chinhBK = () => {
    if (S.cs_bk && BK[S.cs_bk]) return S.cs_bk;
    const t = S.tc || {}; return Object.keys(BK).reduce((a, k) => (t[k] || 0) > (t[a] || 0) ? k : a, 'quyen');
  };
  CS.chon = k => { if (!BK[k] || S.cs_bk === k) return; S.cs_bk = k; log(`Chủ tu binh khí: ${NV.TEN_TC[k] || k}.`, 'm'); render(); if (window.UI && UI.ngan) UI.ngan.ve(); };
  const v = b => { const c = CS.dam(); return c ? c[b] : CS.F(S.nac); };
  CS.m = w => Object.keys(w).reduce((a, b) => a + w[b] * v(b), 0);
  // tỉ số dẫn xuất so với người đầy ngưỡng cùng nấc
  CS.ti = key => {
    if (!CS.dam()) return 1;
    const F = CS.F(S.nac);
    if (key === 'tan_cong') { const bk = CS.chinhBK(), [c, p] = BK[bk], tc = Math.max(0, Math.min(100, (S.tc || {})[bk] || 0)); return (CF.chinhPhu[0] * v(c) + CF.chinhPhu[1] * v(p)) / F * (CF.tcSan + CF.tcDai * tc / 100); }
    const w = CF.m[key]; return w ? CS.m(w) / F : 1;
  };
  const KEYS = ['khi_huyet', 'tan_cong', 'phong_ngu', 'chinh_xac', 'toc_do', 'hoi_tam', 'noi_cong'];
  const gt0 = NV.gocTa;
  NV.gocTa = function () { const g = gt0.apply(this, arguments); KEYS.forEach(k => { if (g[k] != null) g[k] *= CS.ti(k); }); return g; };
  const d0 = NV.dam; NV.dam = function () { const r = d0.apply(this, arguments); CS.dam(); return r; };

  // ---------- luyện chỉ số bằng hành động (105 §6) ----------
  // một đơn vị = F(n)/20; trọng số ghi cho một buổi 3 giờ; lặp cùng việc trong tháng ×0,6ⁿ; hệ số ngưỡng: dưới 0,8·F ×1,5 · tới F ×1 · vượt F giảm parabol tới trần
  Object.assign(CF, { donVi: 20, buoi: 3, lap: 0.6, duoi: 0.8, heDuoi: 1.5, diaManh: 1.5,
    viec: {   // việc có sẵn của demo (k trong DD_ACT)
      luyen: { SPR: 0.8, END: 0.3 }, tap: 'binh_khi', hoc: { SPR: 0.7, PER: 0.5 }, ngoai: { PER: 0.7, END: 0.4, AGI: 0.4 }, tham_hiem: { PER: 0.7, END: 0.4, AGI: 0.4 },
      ren: { STR: 0.6, END: 0.4, PER: 0.3 }, viec: { PER: 0.3, SPR: 0.3 } },
    binhKhi: [0.7, 0.4], binhKhiEnd: 0.2, dauTap: { AGI: 0.4, VIT: 0.3, PER: 0.3 }, dauTapChinh: 0.3, tcLuyen: 0.8, tcTran: 1, tcTranManh: 2, thayDon: 2.0, tcNgo: 1.5, thuongDuong: { VIT: 0.5 } });
  CS.heTang = (x, n) => { const F = CS.F(n), T = CS.tran(n); return x < CF.duoi * F ? CF.heDuoi : x < F ? 1 : Math.pow(Math.max(0, (T - x) / (T - F)), 2); };
  // tăng theo trọng số w (đơn vị); trả về { chỉ số: phần tăng }
  CS.tang = (w, he = 1) => {
    if (!CS.dam() || S.chet) return {};
    const n = S.nac, u = CS.F(n) / CF.donVi, T = CS.tran(n), ra = {};
    for (const b in w) {
      let x = S.cs[b]; const x0 = x, phan = w[b] * he / 5;
      for (let i = 0; i < 5; i++) x = Math.min(Math.max(T, x), x + phan * u * CS.heTang(x, n));   // chia nhỏ để không nhảy quá mốc
      S.cs[b] = Math.round(x * 100) / 100; if (S.cs[b] > x0) ra[b] = S.cs[b] - x0;
    }
    return ra;
  };
  CS.chu = ra => Object.keys(ra).map(b => `${TEN[b]} +${so2(ra[b])}`).join(', ');
  const so2 = x => (Math.round(x * 100) / 100).toLocaleString('vi-VN');
  const wBinhKhi = () => { const [c, p] = BK[CS.chinhBK()], w = { END: CF.binhKhiEnd }; w[c] = (w[c] || 0) + CF.binhKhi[0]; w[p] = (w[p] || 0) + CF.binhKhi[1]; return w; };
  const tcTang = (d, loai) => { const k = loai || CS.chinhBK(); if (!S.tc || !(k in S.tc)) return; NV.themTc(k, d, false); S.tc[k] = Math.round(S.tc[k] * 10) / 10; };
  const thang = () => Math.floor(((S.ngay || 1) - 1) / 30);
  const lanLap = k => { if (!S.cs_lap || S.cs_lap.t !== thang()) S.cs_lap = { t: thang(), n: {} }; const n = S.cs_lap.n[k] || 0; S.cs_lap.n[k] = n + 1; return Math.pow(CF.lap, n); };
  // một việc luyện: gio giờ tinh lực
  CS.luyen = (k, w, gio) => {
    const bk = w === 'binh_khi', l = lanLap(k), ra = CS.tang(bk ? wBinhKhi() : w, (gio || CF.buoi) / CF.buoi * l);
    CS._lap = l; if (bk) tcTang(CF.tcLuyen * l);   // tư chất cũng giảm theo lần lặp trong tháng (105 §3)
    if (k === 'hoc') { const kn = window.KN && S.kn_tu && KN.get(S.kn_tu); if (kn && kn.loai === 'vo_ki' && kn.binh_khi) tcTang(CF.tcNgo * l, kn.binh_khi); }   // tham ngộ võ kĩ
    const t = CS.chu(ra); if (t) log(`Luyện thân: ${t}.`, 'g');
    return ra;
  };

  // 105 §5c.4: sau trận thật với đối thủ từ nấc mình trở lên (còn sống) có thể được điểm chỉ số: 30 % (khí vận chỉnh), +0,5 đơn vị vào chỉ số chính binh khí hoặc VIT; 1 lần / tháng
  Object.assign(CF, { diemTran: 0.3, diemTranDv: 0.5 });
  const ngoTran = nac => {
    if ((nac || 0) < S.nac || S.cs_dt === thang() || rnd() >= CF.diemTran * Math.max(0.5, 1 + ((S.khi_van || 50) - 50) / 100)) return;
    S.cs_dt = thang(); const b = rnd() < 0.5 ? BK[CS.chinhBK()][0] : 'VIT', t = CS.chu(CS.tang({ [b]: CF.diemTranDv })); if (t) log(`Sinh tử một trận, thân thể có chỗ thông: ${t}.`, 'a');
  };

  // việc mới (105 §6); số tạm
  const HOANG = /(bai_ngoai|hau_son|vung_ngoai|ruong_vuon|diem_thu_thap)/, TAP = /(vo_quan|vo_duong|bai_tap|bai_huan|khu_de_tu)/;
  const nha = d => d.id === 'nha_rieng', re = (d, r) => typeof ddRe === 'function' && ddRe(d, r);
  const ngamGia = () => Math.max(1, Math.round(DATA.gia_base[dai(S.nac)] * 0.02));
  const MOI = [
    { k: 'cs_bao_cat', ten: 'Đánh bao cát, mộc nhân', w: { STR: 1.0, VIT: 0.3, END: 0.2 }, ok: d => nha(d) || re(d, TAP), tc: 0.3, tcLoai: 'quyen' },
    { k: 'cs_dung_tan', ten: 'Đứng tấn', w: { VIT: 0.8, END: 0.6, SPR: 0.1 }, ok: d => nha(d) || re(d, TAP) },
    { k: 'cs_mai_hoa', ten: 'Mai hoa thung', w: { AGI: 1.0, PER: 0.4, END: 0.1 }, ok: d => re(d, TAP), can: ['AGI', 0.75] },
    { k: 'cs_chay_nui', ten: 'Chạy núi đường dài', w: { END: 1.0, AGI: 0.3, VIT: 0.2 }, ok: d => re(d, HOANG) },
    { k: 'cs_ngam', ten: 'Ngâm thuốc luyện thể', w: { VIT: 1.4, END: 0.3 }, ok: d => nha(d) || re(d, /(y_quan|y_duong|duoc)/), bac: true },
    { k: 'cs_cuc_doan', ten: 'Luyện thân nơi cực đoan', w: { VIT: 0.9, SPR: 0.9, END: 0.4 }, ok: d => re(d, /(ham_bang|da_lang|cu_nham|kiem_trung)/), rui: 0.2 },
    { k: 'cs_quan_tuong', ten: 'Quán tưởng cảnh vật', w: { PER: 0.8, SPR: 0.6 }, ok: d => re(d, HOANG) || re(d, /(tinh_xa|^mieu$)/) }
  ];
  CS.MOI = MOI;
  if (typeof DD_ACT !== 'undefined') MOI.forEach(a => {
    const moTa = Object.keys(a.w).map(b => TEN[b]).join(', ');
    DD_ACT.push({ k: a.k, ok: d => a.ok(d) && (!window.CTU || !CTU.xet || !!CTU.xet(a.k, d)), gio: CF.buoi, cd: true, tip: `Đẩy thanh tu luyện${a.can ? ` · cần ${TEN[a.can[0]]} ≥ ${a.can[1] * 100}% ngưỡng` : ''}${a.rui ? ' · có thể bị thương' : ''}`,
      label: () => `${a.ten} (${CF.buoi} giờ)${a.bac ? ` · ${ngamGia()} bạc dược liệu` : ''}`,
      run: () => {
        if (a.can && CS.dam() && S.cs[a.can[0]] < a.can[1] * CS.F(S.nac) - 0.005) { log(`Chưa đủ sức: cần ${TEN[a.can[0]]} ${so2(a.can[1] * CS.F(S.nac))}.`, 'b'); CS._khong = true; return 'hut'; }
        if (a.bac) { const c = ngamGia(); if (S.bac < c) { log(`Dược liệu ngâm thân tốn ${c} bạc, bạn chỉ có ${S.bac}.`, 'b'); CS._khong = true; return 'hut'; } S.bac -= c; }
        CS.luyen(a.k, a.w, CF.buoi); if (a.tc) tcTang(a.tc * CS._lap, a.tcLoai);
        if (a.rui && rnd() < a.rui) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * 0.15)); log('Quá sức, thân thể tổn thương.', 'b'); }
      } });
  });
  // gắn vào việc có sẵn, trận đấu, thầy chỉ điểm (sau khi mọi hệ khác đã bọc)
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof DD_ACT !== 'undefined') Object.keys(CF.viec).forEach(k => {
      const a = DD_ACT.find(x => x.k === k); if (!a) return; const cu = a.run;
      a.run = function () { if (window.DP) DP._khongDu = false; const r = cu.apply(this, arguments); try { if (r !== 'hut' && !(window.DP && DP._khongDu)) CS.luyen(k, CF.viec[k], a.gio || CF.buoi); } catch (e) { console.error(e); } return r; };
    });
    const dau = typeof DD_ACT !== 'undefined' && DD_ACT.find(x => x.k === 'dau');
    if (dau) { const cu = dau.run; dau.run = function () { CS._dau = true; try { return cu.apply(this, arguments); } finally { CS._dau = false; } }; }
    if (typeof battle === 'function') { const cu = window.battle; window.battle = function (kho, ten, nac) { const r = cu.apply(this, arguments); try { if (r && !S.chet && CS._dau) { const [c] = BK[CS.chinhBK()], w = Object.assign({}, CF.dauTap); w[c] = (w[c] || 0) + CF.dauTapChinh; const l = lanLap('dau'); CS.tang(w, l); tcTang(CF.tcTran * l); } else if (r && !S.chet) { const [c, p] = BK[CS.chinhBK()], w = { PER: 0.2 }; w[c] = (w[c] || 0) + CF.binhKhi[0]; w[p] = (w[p] || 0) + CF.binhKhi[1]; const manh = (nac || 0) > S.nac, l = lanLap('tran'); CS.tang(w, (manh ? CF.diaManh : 1) * l); tcTang((manh ? CF.tcTranManh : CF.tcTran) * l); ngoTran(nac); } } catch (e) { console.error(e); } return r; }; }
    if (window.KN && KN.chiGiao) { const cu = KN.chiGiao; KN.chiGiao = function (p) { const da = !!(S.kn_thay && p && S.kn_thay[p.id]), r = cu.apply(this, arguments); if (!da && S.kn_thay && p && S.kn_thay[p.id] && S.cs_thay !== thang()) { S.cs_thay = thang(); const [c, q] = BK[CS.chinhBK()]; const t = CS.chu(CS.tang({ [c]: CF.thayDon * 0.65, [q]: CF.thayDon * 0.35 })); tcTang(2); if (t) log(`Thầy chỉnh thế: ${t}.`, 'g'); } return r; }; }
  });

  // ---------- hiển thị (Hồ sơ → Chỉ số) ----------
  const so = x => (Math.round(x * 10) / 10).toLocaleString('vi-VN');
  CS.html = () => {
    if (!CS.dam()) return '';
    const n = S.nac, F = CS.F(n), T = CS.tran(n), bk = CS.chinhBK(), [c, p] = BK[bk];
    const row = b => { const x = S.cs[b]; return `<div class="o3"><span>${TEN[b]}${b === c ? ' ◆' : b === p ? ' ◇' : ''}</span><span class="bar" style="display:inline-block;width:110px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:${Math.min(100, Math.round(100 * x / T))}%;background:${x >= F - 0.005 ? '#2f6b3a' : '#7a1f12'}"></i></span><span class="m">${so(x)} / ${so(F)}${x >= F - 0.005 ? ' · đầy' : ''} (trần ${so(T)})</span></div>`; };
    return `<h3>Chỉ số gốc</h3><p class="m" style="margin:2px 0 6px">Chỉ số đi theo các thanh tu luyện của cảnh giới, không cộng riêng. Sức mạnh nhân hệ số cảnh giới ×${so(CS.S(n))}.</p>${BASE.map(row).join('')}`
      + `<p class="m" style="margin:6px 0 2px">Binh khí chủ tu (◆ chỉ số chính, ◇ phụ):</p><p style="margin:0 0 8px">${Object.keys(BK).map(k => `<button class="u-btn${k === bk ? ' son' : ''}" onclick="CS.chon('${k}')">${NV.TEN_TC[k] || k}</button>`).join(' ')}</p><h3>Dẫn xuất</h3>`;
  };
  const h0 = NV.htmlChiSo; NV.htmlChiSo = function () { return CS.html() + h0.apply(this, arguments); };
})();
