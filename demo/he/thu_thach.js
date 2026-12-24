/* thu_thach.js — THT, bước 6.3 (the_gioi/185 đợt T1): «độ chắc» chung cho người chơi và NPC ở ba chỗ thử của đường tu:
   'ng' ngưỡng 50 % của nấc · 'ngq' ngưỡng 50 % của thanh phá quan · 'pq' bài phá quan. Khoá lưu = chỗ + số nấc (vd 'ng3').
   - Người chơi: bảng có «Tự vận», gieo trúng với xác suất đúng bằng độ chắc (thay hai nút Đạt / Hỏng tạm). Số gieo băm theo hạt ván, nấc, chỗ, lần thử nên nạp lại không đổi được.
   - Mô phỏng: cùng số băm khi chưa lệch (tháng đầu), từ tháng thứ hai lệch theo RNG.lechBam như mọi thứ khác (183 X9).
   - Phá quan hai bước: bế quan một tháng (có thể bị quấy) → ghi S.tht.dang → bảng không đóng được, tải lại thì hiện lại, độ chắc đã ghi sẵn.
   - NPC: tu_hanh.js gieo số tháng của họ, so với THT.k(p, chỗ). Không phải hành động nên không qua CN.
   - Chơi tay (đợt T2, bước 6.11): bảng gán ở DATA_HE.thu_thach.gan; chỗ nào trò đã có luật (he/tro/) và hình (ui/tro/) thì bảng có «Vận công», «Thử tay». Ba bậc: Hỏng, Đạt, Viên (chỉ chơi tay). Bấm Vận công là ghi S.tht.dang + tự lưu, khoá lưu tay; nạp lại giữa bài = Hỏng.
   Lưu: S.tht = { hong: { 'ng3': số lần hỏng }, dang, bao, gap: { M1: 1 } trò đã thử tay, thu: số lượt thử tay }, NPC: p.thn.hong. Tắt: ?dc=0 (cả hệ), ?tro=0 (chỉ còn Tự vận). Nạp sau tu_hanh.js, tro_nho.js. MỌI SỐ LÀ TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TUH || !window.DP || !window.TRO) return;
  const CF = {
    goc: 0.5, ngo: 0.4,             // 50 % + 40 % × ngộ tính / 100
    hong: 0.05, hongMax: 0.15,      // mỗi lần đã hỏng ở đúng chỗ này
    dan: 0.1, trai: 0.1, thuong: -0.1,
    bu: 0,                          // bù chung để giữ tỉ lệ qua gần mức trước khi có hệ này
    san: 0.1, tran: 0.95
  };
  const THT = window.THT = { CF, bat: !/[?&]dc=0(&|$)/.test(location.search), ui: { mo: false, dan: false, kq: '', thu: '' } };   // ui.thu: dòng kết quả thử tay
  const nc = a => a === S, so = a => (nc(a) ? S.tht && S.tht.hong : a.thn && a.thn.hong) || {}, pt = x => Math.round(x * 100);
  const dam = () => { const o = S.tht || (S.tht = {}); if (!o.hong) o.hong = {}; return o; };
  const coTrai = () => !!(S.dp && (S.dp.trai === 1 || S.dp.trai === S.nac));   // 1: bản lưu cũ, không ghi nấc
  const biThuong = (a, sauThang) => { if (!nc(a)) return a.bt > 0; const t = window.TT && TT.cur(); return !!t && (!sauThang || t.het - S.ngay > TH.CF.ngayThang); };

  // các phần làm nên độ chắc: [{ id, so, n }]. o.dan: có dùng đan; o.duKien: tính như lúc bế quan xong (thương lành kịp thì không trừ)
  THT.phan = function (a, cho, o) {
    o = o || {}; const ngo = nc(a) ? TUH.ngo() : a.ngo == null ? 50 : a.ngo, n = so(a)[cho + a.nac] || 0, ra = [{ id: 'ngo', so: CF.goc + CF.ngo * ngo / 100 + CF.bu, n: ngo }];
    if (n) ra.push({ id: 'hong', so: Math.min(CF.hongMax, CF.hong * n), n });
    if (o.dan) ra.push({ id: 'dan', so: CF.dan });
    if (cho === 'pq' && nc(a) && coTrai()) ra.push({ id: 'trai', so: CF.trai });
    if (biThuong(a, o.duKien)) ra.push({ id: 'thuong', so: CF.thuong });
    return ra;
  };
  THT.k = (a, cho, o) => Math.max(CF.san, Math.min(CF.tran, THT.phan(a, cho, o).reduce((s, x) => s + x.so, 0)));
  // ghi kết quả vào sổ hỏng: qua thì xoá, hỏng thì thêm một (không kẹp: số này cũng là «lần thử» trong khoá băm)
  THT.ghi = function (a, cho, dat) {
    const o = nc(a) ? dam().hong : a.thn.hong || (a.thn.hong = {}), k = cho + a.nac;
    if (dat) delete o[k]; else o[k] = (o[k] || 0) + 1;
    if (!nc(a) && !Object.keys(o).length) delete a.thn.hong;
  };

  // ---- người chơi ----
  const khoa = (cho, lan) => ['tht', window.NPC_SEED || 1, S.nac, cho, lan].join('|');
  const lanThu = c => so(S)[c + S.nac] || 0;
  THT.gieo = (cho, lan) => RNG.lechBam(khoa(cho, lan == null ? lanThu(cho) : lan));
  // lần thử đang dở: { cho, nac, lan, pha, k, dan }. pha 'cho' = bảng phá quan đang chờ chọn · 'choi' = đang trong bài
  THT.dang = () => { const d = S.tht && S.tht.dang; return d && d.nac === S.nac && !S.chet ? d : null; };
  const cho = () => (TUH.trang().banBo ? 'ngq' : 'ng'), luu = () => { if (window.LUU) LUU.save('auto'); };
  const cd = () => { const d = THT.dang(); return d ? d.cho : cho(); };   // chỗ của bảng đang hiện
  const ket = (c, bac, dan) => {   // áp hệ quả theo bậc 'hong' | 'dat' | 'vien'; tắc nghẽn kinh mạch cũng gieo băm
    const dat = bac !== 'hong', V = bac === 'vien' && TRO.D.vien, tac = RNG.lechBam(khoa(c, lanThu(c)) + '|tac'); THT.ghi(S, c, dat); delete S.tht.bao;
    const chu = c === 'pq' ? TUH.ketPhaQuan(dat, dan, V ? V.pha_quan : 0) : TUH.ketNguong(dat, dan, tac, V ? V.nguong : 0); if (!V) return chu;
    const them = LOI.t(c === 'pq' ? 'tht.vien.pq' : 'tht.vien.ng', { so: c === 'pq' ? V.pha_quan : V.nguong }); log(them, 'a'); return chu + ' ' + them;
  };
  // bắt đầu một lần thử ở ngưỡng: chốt độ chắc, trừ tinh lực một lần, đan dùng ngay (mất cả khi qua). null = không thử được, không mất gì
  const vaoNguong = dungDan => {
    if (!TUH.choNguong()) return null;
    const c = cho(), dan = dungDan ? DP.danCo()[0] : null, k = THT.k(S, c, { dan: !!dan });
    if (!TUH.tonTam(LOI.t('tht.viec'))) return null;
    if (dan) { themVat(dan.ten, -1); log(LOI.t('tht.dung_dan', { dan: dan.ten }), 'm'); }
    return { cho: c, nac: S.nac, lan: lanThu(c), pha: 'choi', k, dan: dan ? dan.ten : '' };
  };
  // bước 1 của phá quan: bế quan một tháng, rồi chốt độ chắc. null = chưa đủ điều kiện hoặc bị quấy
  const vaoPq = () => {
    const b = TUH.vaoPhaQuan(); if (!b) return null;
    const k = THT.k(S, 'pq', { dan: !!b.dan }); if (S.dp && coTrai()) S.dp.trai = 0;
    return { cho: 'pq', nac: S.nac, lan: lanThu('pq'), pha: 'cho', k, dan: b.dan || '' };
  };
  const xong = (d, bac) => { if (S.tht) delete S.tht.dang; return { dat: bac !== 'hong', bac, k: d.k, chu: ket(d.cho, bac, d.dan) }; };
  const gieoXong = d => xong(d, THT.gieo(d.cho, d.lan) < d.k ? 'dat' : 'hong');   // Tự vận: không có bậc Viên
  // thử ngưỡng bằng Tự vận. Trả { dat, bac, k, chu } hoặc null
  THT.nguong = dungDan => { const d = vaoNguong(dungDan); return d && gieoXong(d); };
  // không có bảng (mô phỏng, bot): cả hai bước liền
  THT.thuPhaQuan = () => { const d = THT.dang() || vaoPq(); return d ? gieoXong(d).dat : false; };
  // nút «Phá quan»
  THT.phaQuan = function () { if (!THT.dang()) { const d = vaoPq(); if (!d) return; dam().dang = d; luu(); } THT.ui.kq = THT.ui.thu = ''; THT.ve(); render(); };
  const hienKq = (r, chu) => { THT.ui.kq = chu; THT.ui.thu = ''; THT.ui.mo = true; render(); THT.ve(); return r; };
  THT.tuVan = function () {
    const d = THT.dang(); if (d && d.pha === 'choi') return null;
    const r = d ? gieoXong(d) : THT.nguong(THT.ui.dan); if (!r) { THT.dong(); return null; }
    if (d) luu(); return hienKq(r, r.chu);
  };

  // ---- chơi tay (185 §3.1, §3.6). Luật: he/tro_nho.js; khung chơi: ui/thu_thach_ui.js ----
  // trò của một chỗ ở nấc hiện tại; null = chỗ đó chỉ có Tự vận (tắt, chưa có luật hoặc chưa có hình)
  THT.troCua = c => { const ma = TRO.bat && window.TROUI && !(window.TG && TG.ngam) ? TRO.gan(S.nac, c) : null; return ma && TROUI.VE[ma] ? ma : null; };
  const tenTro = ma => LOI.t('tht.ten.' + ma.toLowerCase()), hdTro = (ma, nac, c) => { const b = TRO.thong(ma, nac, c).bien; return LOI.t('tht.hd.' + ma.toLowerCase() + (b ? '_' + b : '')); };
  THT.deThat = d => TRO.taoDe(TRO.gan(d.nac, d.cho), khoa(d.cho, d.lan) + '|tro', d.nac, d.k, d.cho);
  THT.deThu = (ma, c, k, n) => TRO.taoDe(ma, ['thu', window.NPC_SEED || 1, n].join('|'), TRO.nacThu(ma, S.nac, c), k, 'ng', true);
  const kHien = () => { const d = THT.dang(); return d ? d.k : THT.k(S, cho(), { dan: THT.ui.dan && DP.danCo().length > 0 }); };
  // «Vận công»: ghi lần thử đang dở, tự lưu, rồi mới mở bài; từ đây tới khi có kết quả thì khoá lưu tay
  THT.vanCong = function () {
    const c = cd(), ma = THT.troCua(c); if (!ma || TROUI.dang) return false;
    let d = THT.dang(); if (d) { if (d.pha !== 'cho') return false; d.pha = 'choi'; } else { d = vaoNguong(THT.ui.dan); if (!d) { THT.dong(); return false; } dam().dang = d; }
    THT.ui.thu = ''; luu(); const de = THT.deThat(d);
    TROUI.mo({ de, ten: tenTro(ma), hd: hdTro(ma, d.nac, c), xong: r => THT.xongBai(r.diem), loi: () => THT.loiBai() }); THT.ve(); return true;
  };
  THT.xongBai = function (diem) {
    const d = THT.dang(); if (!d || d.pha !== 'choi') return null;
    const bac = TRO.bac(diem), r = xong(d, bac); r.diem = diem; luu(); return hienKq(r, '<b>' + LOI.t('tht.ket.' + bac, { diem }) + '</b><br>' + r.chu);
  };
  // phần vẽ hỏng giữa bài: không phải lỗi người chơi, chuyển sang Tự vận với đúng độ chắc đã chốt
  THT.loiBai = function () { const d = THT.dang(); if (!d) return null; const r = gieoXong(d); luu(); return hienKq(r, LOI.t('tht.loi_bai') + ' ' + r.chu); };
  // «Thử tay»: khoá băm riêng, không tốn gì, không đổi gì trong ván ngoài số lượt đã thử
  THT.thuTay = function () {
    const c = cd(), ma = THT.troCua(c); if (!ma || TROUI.dang) return false;
    const o = dam(), n = o.thu = (o.thu || 0) + 1, de = THT.deThu(ma, c, kHien(), n), gap = () => { (o.gap || (o.gap = {}))[ma] = 1; };
    TROUI.mo({ de, thu: true, ten: tenTro(ma) + LOI.t('tht.duoi_thu'), hd: hdTro(ma, S.nac, c), xong: r => { gap(); THT.ui.thu = LOI.t('tht.thu_xong', { diem: r.diem, bac: LOI.t('tht.bac.' + TRO.bac(r.diem)) }); THT.ve(); }, thoi: () => { gap(); THT.ve(); }, loi: () => { gap(); THT.ve(); } });
    THT.ve(); return true;
  };
  // luu.js hỏi: đang dở một lần thử thì không lưu tay
  THT.khoaLuu = () => THT.bat && TRO.bat && !!THT.dang();
  // luu.js gọi sau khi nạp: bài đang chơi dở trong bản lưu tính là Hỏng; bảng phá quan chưa chọn (pha 'cho') thì hiện lại, không phạt
  THT.sauNap = function () {
    if (window.TROUI) TROUI.dong(); THT.ui.kq = THT.ui.thu = ''; THT.ui.mo = false;
    const d = THT.dang(); if (!THT.bat || !d || d.pha !== 'choi') return;
    const r = xong(d, 'hong'); luu(); THT.ui.kq = LOI.t('tht.bo_do') + ' ' + r.chu; THT.ui.mo = true; log(LOI.t('tht.bo_do'), 'b');
  };
  THT.moi = function () { if (!THT.bat || (window.TG && TG.ngam)) return; THT.ui.kq = THT.ui.thu = ''; THT.ui.mo = true; THT.ui.dan = DP.danCo().length > 0 && !TUH.CF.quan[S.nac]; THT.ve(); };
  THT.dong = function () { THT.ui.mo = false; THT.ui.kq = THT.ui.thu = ''; THT.ve(); };
  // chạm ngưỡng ở bất kỳ đâu: nhật ký báo một lần cho mỗi lần tới
  THT.bao = function () {
    if (!THT.bat || (window.TG && TG.ngam) || !TUH.choNguong()) return;
    const k = cho() + S.nac, o = dam(); if (o.bao === k) return; o.bao = k; log(LOI.t('tht.toi', { nguong: TUH.CF.nguong }), 'a');
  };

  // ---- chữ và bảng ----
  THT.chuPhan = (c, o) => THT.phan(S, c, o).map(x => LOI.t('tht.k.phan.' + x.id, { so: pt(Math.abs(x.so)), n: x.n })).join(' · ');
  THT.chuK = k => LOI.t('tht.k.dong', { k: pt(k) });
  THT.chuVung = k => { const h = TRO.he(k); return LOI.t('tht.k.vung', { he: h.toFixed(2).replace('.', ','), sao: LOI.t(h >= 1.05 ? 'tht.k.rong' : h <= 0.95 ? 'tht.k.hep' : 'tht.k.thuong') }); };
  THT.htmlNut = function (c) {   // trong Đạo tu
    if (c !== 'pq') return '<p><b>' + LOI.t('tht.toi_ngan', { nguong: TUH.CF.nguong }) + '</b> <button class="u-btn son" data-tht="ng">' + LOI.t('tht.nut.vuot') + '</button></p>';
    const o = { dan: DP.danCo().length > 0, duKien: true };
    return '<p class="m">' + THT.chuK(THT.k(S, 'pq', o)) + ' (' + THT.chuPhan('pq', o) + ')</p><button class="u-btn son" data-tht="pq">' + LOI.t('tht.nut.pha_quan') + '</button>';
  };
  THT.html = function () {
    const nut = (v, t, son) => '<button class="u-btn' + (son ? ' son' : '') + '" data-v="' + v + '">' + t + '</button> ';
    if (THT.ui.kq) return '<p>' + THT.ui.kq + '</p>' + nut('dong', LOI.t('tht.nut.xong'), 1);
    const d = THT.dang(), c = cd(), dan = d ? null : DP.danCo()[0], o = { dan: !!dan && THT.ui.dan }, ma = THT.troCua(c), daGap = ma && S.tht && S.tht.gap && S.tht.gap[ma];
    // lần đầu gặp một trò: phải thử tay một lượt (thôi giữa chừng cũng được) rồi mới có «Vận công»
    const choi = ma ? (daGap ? nut('choi', LOI.t('tht.nut.van'), 1) + nut('thu', LOI.t('tht.nut.thu')) : nut('thu', LOI.t('tht.nut.thu'), 1)) : '';
    const bai = !ma ? '' : '<p class="m"><b>' + tenTro(ma) + '</b>: ' + hdTro(ma, S.nac, c) + '<br>' + THT.chuVung(kHien()) + (daGap ? '' : '<br>' + LOI.t('tht.lan_dau')) + (THT.ui.thu ? '<br><b>' + THT.ui.thu + '</b>' : '') + '</p>';
    let h = '<h3>' + LOI.t(d ? 'tht.ten.pq' : 'tht.ten.ng', { nguong: TUH.CF.nguong }) + '</h3>';
    if (d) return h + '<p class="m">' + LOI.t('tht.mo.pq') + '</p><p><b>' + THT.chuK(d.k) + '</b></p><p class="m">' + LOI.t(d.dan ? 'tht.hong.pq_dan' : 'tht.hong.pq', { dan: d.dan }) + '</p>' + bai + choi + nut('van', LOI.t('tht.nut.tuvan'), 1);
    h += '<p class="m">' + LOI.t('tht.mo.ng', { tam: Math.round(TUH.CF.tam * 100) }) + '</p><p><b>' + THT.chuK(THT.k(S, c, o)) + '</b><br><span class="m">' + THT.chuPhan(c, o) + '</span></p>';
    if (dan) h += '<p><label><input type="checkbox" data-dan="1"' + (THT.ui.dan ? ' checked' : '') + '> ' + LOI.t('tht.dan', { dan: dan.ten, con: dan.con }) + '</label>' + (TUH.CF.quan[S.nac] ? '<br><span class="m">' + LOI.t('tht.dan_chung') + '</span>' : '') + '</p>';
    return h + '<p class="m">' + (o.dan ? LOI.t('tht.hong.ng_dan') : LOI.t('tht.hong.ng', { mat: TUH.CF.nguongHong })) + '</p>' + bai + choi + nut('van', LOI.t('tht.nut.tuvan'), 1) + nut('dong', LOI.t('tht.nut.de_sau'));
  };
  let el = null;
  THT.ve = function () {   // khung.js gọi mỗi lần vẽ: tải ván đang chờ ở bảng phá quan thì bảng hiện lại
    if (!THT.bat || (window.TG && TG.ngam)) return;
    if (THT.ui.mo && !THT.ui.kq && !TUH.choNguong()) THT.ui.mo = false;
    const hien = (!!THT.dang() || THT.ui.mo) && !(window.TROUI && TROUI.dang); if (!hien && !el) return;
    if (!el) {
      el = document.createElement('div'); el.id = 'u-tht'; el.innerHTML = '<div class="u-giay" style="max-width:440px;width:calc(100% - 32px);max-height:80vh;overflow:auto;padding:18px 20px;box-sizing:border-box"></div>'; ((window.UI && UI.el && UI.el.khung) || document.body).appendChild(el);
      el.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; if (b.dataset.v === 'van') THT.tuVan(); else if (b.dataset.v === 'choi') THT.vanCong(); else if (b.dataset.v === 'thu') THT.thuTay(); else THT.dong(); };
      el.onchange = e => { if (e.target.dataset && e.target.dataset.dan) { THT.ui.dan = e.target.checked; THT.ve(); } };
    }
    el.style.cssText = 'position:absolute;inset:0;z-index:2000;background:#000a;align-items:center;justify-content:center;display:' + (hien ? 'flex' : 'none');
    if (hien) (el.querySelector('.u-giay') || el).innerHTML = THT.html();
  };
  if (window.UI) UI.tht = THT;
})();
