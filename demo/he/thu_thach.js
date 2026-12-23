/* thu_thach.js — THT, bước 6.3 (the_gioi/185 đợt T1): «độ chắc» chung cho người chơi và NPC ở ba chỗ thử của đường tu:
   'ng' ngưỡng 50 % của nấc · 'ngq' ngưỡng 50 % của thanh phá quan · 'pq' bài phá quan. Khoá lưu = chỗ + số nấc (vd 'ng3').
   - Người chơi: bảng có «Tự vận», gieo trúng với xác suất đúng bằng độ chắc (thay hai nút Đạt / Hỏng tạm). Số gieo băm theo hạt ván, nấc, chỗ, lần thử nên nạp lại không đổi được.
   - Mô phỏng: cùng số băm khi chưa lệch (tháng đầu), từ tháng thứ hai lệch theo RNG.lechBam như mọi thứ khác (183 X9).
   - Phá quan hai bước: bế quan một tháng (có thể bị quấy) → ghi S.tht.dang → bảng không đóng được, tải lại thì hiện lại, độ chắc đã ghi sẵn.
   - NPC: tu_hanh.js gieo số tháng của họ, so với THT.k(p, chỗ). Không phải hành động nên không qua CN.
   - Móc cho các trò nhỏ (đợt T2 trở đi): THT.tro[mã chỗ] = hàm; chưa có trò thì bảng không hiện nút «Vận công».
   Lưu: S.tht = { hong: { 'ng3': số lần hỏng }, dang, bao }, NPC: p.thn.hong. Tắt: ?dc=0. Nạp sau tu_hanh.js. MỌI SỐ LÀ TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TUH || !window.DP) return;
  const CF = {
    goc: 0.5, ngo: 0.4,             // 50 % + 40 % × ngộ tính / 100
    hong: 0.05, hongMax: 0.15,      // mỗi lần đã hỏng ở đúng chỗ này
    dan: 0.1, trai: 0.1, thuong: -0.1,
    bu: 0,                          // bù chung để giữ tỉ lệ qua gần mức trước khi có hệ này
    san: 0.1, tran: 0.95
  };
  const THT = window.THT = { CF, bat: !/[?&]dc=0(&|$)/.test(location.search), tro: {}, ui: { mo: false, dan: false, kq: '' } };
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
  THT.gieo = (cho, lan) => RNG.lechBam(khoa(cho, lan == null ? so(S)[cho + S.nac] || 0 : lan));
  THT.dang = () => { const d = S.tht && S.tht.dang; return d && d.nac === S.nac && !S.chet ? d : null; };
  const cho = () => (TUH.trang().banBo ? 'ngq' : 'ng'), luu = () => { if (window.LUU) LUU.save('auto'); };
  const ket = (c, dat, dan) => {   // áp hệ quả; tắc nghẽn kinh mạch cũng gieo băm
    const tac = RNG.lechBam(khoa(c, so(S)[c + S.nac] || 0) + '|tac'); THT.ghi(S, c, dat); delete S.tht.bao;
    return c === 'pq' ? TUH.ketPhaQuan(dat, dan) : TUH.ketNguong(dat, dan, tac);
  };
  // thử ngưỡng bằng Tự vận: tốn tinh lực một lần, đan dùng ngay lúc bấm (cả khi qua). Trả { dat, k, chu } hoặc null
  THT.nguong = function (dungDan) {
    if (!TUH.choNguong()) return null;
    const c = cho(), dan = dungDan ? DP.danCo()[0] : null, k = THT.k(S, c, { dan: !!dan });
    if (!TUH.tonTam(LOI.t('tht.viec'))) return null;
    if (dan) { themVat(dan.ten, -1); log(LOI.t('tht.dung_dan', { dan: dan.ten }), 'm'); }
    const dat = THT.gieo(c) < k, chu = ket(c, dat, dan && dan.ten); return { dat, k, chu };
  };
  // bước 1 của phá quan: bế quan một tháng, rồi chốt độ chắc. null = chưa đủ điều kiện hoặc bị quấy
  const vao = () => {
    const b = TUH.vaoPhaQuan(); if (!b) return null;
    const k = THT.k(S, 'pq', { dan: !!b.dan }); if (S.dp && coTrai()) S.dp.trai = 0;
    return { cho: 'pq', nac: S.nac, lan: so(S)['pq' + S.nac] || 0, pha: 'cho', k, dan: b.dan || '' };
  };
  const xong = d => { const dat = THT.gieo('pq', d.lan) < d.k; if (S.tht) delete S.tht.dang; return { dat, k: d.k, chu: ket('pq', dat, d.dan) }; };
  // không có bảng (mô phỏng, bot): cả hai bước liền
  THT.thuPhaQuan = () => { const d = THT.dang() || vao(); return d ? xong(d).dat : false; };
  // nút «Phá quan»
  THT.phaQuan = function () { if (!THT.dang()) { const d = vao(); if (!d) return; dam().dang = d; luu(); } THT.ui.kq = ''; THT.ve(); render(); };
  THT.tuVan = function () {
    const d = THT.dang(), r = d ? xong(d) : THT.nguong(THT.ui.dan); if (!r) { THT.dong(); return null; }
    if (d) luu(); THT.ui.kq = r.chu; THT.ui.mo = true; render(); THT.ve(); return r;
  };
  THT.moi = function () { if (!THT.bat || (window.TG && TG.ngam)) return; THT.ui.kq = ''; THT.ui.mo = true; THT.ui.dan = DP.danCo().length > 0 && !TUH.CF.quan[S.nac]; THT.ve(); };
  THT.dong = function () { THT.ui.mo = false; THT.ui.kq = ''; THT.ve(); };
  // chạm ngưỡng ở bất kỳ đâu: nhật ký báo một lần cho mỗi lần tới
  THT.bao = function () {
    if (!THT.bat || (window.TG && TG.ngam) || !TUH.choNguong()) return;
    const k = cho() + S.nac, o = dam(); if (o.bao === k) return; o.bao = k; log(LOI.t('tht.toi', { nguong: TUH.CF.nguong }), 'a');
  };

  // ---- chữ và bảng ----
  THT.chuPhan = (c, o) => THT.phan(S, c, o).map(x => LOI.t('tht.k.phan.' + x.id, { so: pt(Math.abs(x.so)), n: x.n })).join(' · ');
  THT.chuK = k => LOI.t('tht.k.dong', { k: pt(k) });
  THT.htmlNut = function (c) {   // trong Đạo tu
    if (c !== 'pq') return '<p><b>' + LOI.t('tht.toi_ngan', { nguong: TUH.CF.nguong }) + '</b> <button class="u-btn son" data-tht="ng">' + LOI.t('tht.nut.vuot') + '</button></p>';
    const o = { dan: DP.danCo().length > 0, duKien: true };
    return '<p class="m">' + THT.chuK(THT.k(S, 'pq', o)) + ' (' + THT.chuPhan('pq', o) + ')</p><button class="u-btn son" data-tht="pq">' + LOI.t('tht.nut.pha_quan') + '</button>';
  };
  THT.html = function () {
    const nut = (v, t, son) => '<button class="u-btn' + (son ? ' son' : '') + '" data-v="' + v + '">' + t + '</button> ';
    if (THT.ui.kq) return '<p>' + THT.ui.kq + '</p>' + nut('dong', LOI.t('tht.nut.xong'), 1);
    const d = THT.dang(), c = d ? 'pq' : cho(), dan = d ? null : DP.danCo()[0], o = { dan: !!dan && THT.ui.dan }, choi = THT.tro[c] ? nut('choi', LOI.t('tht.nut.van'), 1) : '';
    let h = '<h3>' + LOI.t(d ? 'tht.ten.pq' : 'tht.ten.ng', { nguong: TUH.CF.nguong }) + '</h3>';
    if (d) return h + '<p class="m">' + LOI.t('tht.mo.pq') + '</p><p><b>' + THT.chuK(d.k) + '</b></p><p class="m">' + LOI.t(d.dan ? 'tht.hong.pq_dan' : 'tht.hong.pq', { dan: d.dan }) + '</p>' + choi + nut('van', LOI.t('tht.nut.tuvan'), 1);
    h += '<p class="m">' + LOI.t('tht.mo.ng', { tam: Math.round(TUH.CF.tam * 100) }) + '</p><p><b>' + THT.chuK(THT.k(S, c, o)) + '</b><br><span class="m">' + THT.chuPhan(c, o) + '</span></p>';
    if (dan) h += '<p><label><input type="checkbox" data-dan="1"' + (THT.ui.dan ? ' checked' : '') + '> ' + LOI.t('tht.dan', { dan: dan.ten, con: dan.con }) + '</label>' + (TUH.CF.quan[S.nac] ? '<br><span class="m">' + LOI.t('tht.dan_chung') + '</span>' : '') + '</p>';
    return h + '<p class="m">' + (o.dan ? LOI.t('tht.hong.ng_dan') : LOI.t('tht.hong.ng', { mat: TUH.CF.nguongHong })) + '</p>' + choi + nut('van', LOI.t('tht.nut.tuvan'), 1) + nut('dong', LOI.t('tht.nut.de_sau'));
  };
  let el = null;
  THT.ve = function () {   // khung.js gọi mỗi lần vẽ: tải ván đang chờ ở bảng phá quan thì bảng hiện lại
    if (!THT.bat || (window.TG && TG.ngam)) return;
    if (THT.ui.mo && !THT.ui.kq && !TUH.choNguong()) THT.ui.mo = false;
    const hien = !!THT.dang() || THT.ui.mo; if (!hien && !el) return;
    if (!el) {
      el = document.createElement('div'); el.id = 'u-tht'; el.innerHTML = '<div class="u-giay" style="max-width:440px;width:calc(100% - 32px);max-height:80vh;overflow:auto;padding:18px 20px;box-sizing:border-box"></div>'; ((window.UI && UI.el && UI.el.khung) || document.body).appendChild(el);
      el.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; if (b.dataset.v === 'van') THT.tuVan(); else if (b.dataset.v === 'choi') THT.tro[THT.dang() ? 'pq' : cho()](); else THT.dong(); };
      el.onchange = e => { if (e.target.dataset && e.target.dataset.dan) { THT.ui.dan = e.target.checked; THT.ve(); } };
    }
    el.style.cssText = 'position:absolute;inset:0;z-index:2000;background:#000a;align-items:center;justify-content:center;display:' + (hien ? 'flex' : 'none');
    if (hien) (el.querySelector('.u-giay') || el).innerHTML = THT.html();
  };
  if (window.UI) UI.tht = THT;
})();
