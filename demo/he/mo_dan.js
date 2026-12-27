/* MODAN — mở dần giao diện theo việc người chơi đã làm (the_gioi/183 §3.6, đợt X2). Tắt: ?mo=0.
   Chỉ ẩn / hiện nút và ngăn, không đổi luật. Trạng thái: S.hd = { mo: {mã: tháng mở}, moi: {mã: 1 còn gợi ý}, du: đã chơi rồi, nac0 }.
   Không có S.hd (bản lưu cũ, bot, bộ kiểm, ?mo=0) = mở hết. He/van_moi.js đặt S.hd lúc vào ván; điều đã mở thì không đóng lại.
   Nạp sau dd/dan_dat.js, TRƯỚC UI.khoi(). Chỉ bọc từ ngoài (UI.ve, UI.mo, UI.ngan.ve), không sửa nội dung các ngăn. */
(function () {
  'use strict';
  const U = window.UI, TAT = /[?&]mo=0(&|$)/.test(location.search);
  const CF = {
    thangMoSo: 1,          // tạm: tháng đếm từ 0, 1 = sang tháng 2
    tuVi: 0.5,             // tạm: phần tu vi của nấc đầu thì mở Cảnh giới
    deY: 5,                // tạm: một NPC chú ý tới mức này là «bị để ý»
    phimKhiAn: true,       // 183 §3.6: phím tắt, bấm nhật ký góc vẫn mở được phần chưa hiện, và mở rồi thì nút hiện luôn
  };
  // mã → nơi đặt: nút góc, hoặc ngăn con [ngăn, thuộc tính]. Không có trong đây = luôn hiện.
  const NUT = document.documentElement.classList.contains('gd') ? { mp: 'mp', kn: 'kn' } : { so: 'so', mp: 'mp', kn: 'kn' };   // giao diện mới: «so» là Nhật ký, luôn mở được
  const CON = { canh_gioi: ['hs', 'data-hs'], tu_chat: ['hs', 'data-hs'], danh: ['hs', 'data-hs'], the_hien: ['hs', 'data-the'], tin: ['so', 'data-ts'] };
  const MA = Object.keys(NUT).concat(Object.keys(CON));
  const MD_ = window.MODAN = { CF, MA };
  const ngam = () => !!((window.SU && SU.ngam) || (window.TG && TG.ngam));
  const st = () => (!TAT && typeof S !== 'undefined' && S && S.hd ? S.hd : null);
  MD_.hien = k => { const h = st(); return !h || !!h.du || !MA.includes(k) || h.mo[k] != null; };
  MD_.dat = du => { if (!TAT) S.hd = { mo: {}, moi: {}, du: !!du, nac0: S.nac }; };
  MD_.datDu = du => { if (TAT) return; if (!S.hd) MD_.dat(du); else { S.hd.du = !!du; if (du) S.hd.moi = {}; } };

  // lời dẫn của bảng mục tiêu Thiên Cơ: nhắc tới nút nào thì nút đó hiện
  function loiDan() {
    if (!window.DT || !DT.CHUONG || !S.mt) return '';
    const b = DT.buoc(); if (b) return String(b.cach || '');
    const c = DT.CHUONG[S.mt.c]; return c && S.mt.b === 0 && S.nac < c.nac ? 'Hồ sơ (C) → Cảnh giới' : '';   // chương kế đang chờ đủ cảnh giới
  }
  const nhac = (k, t) => ({ kn: /\(K\)/, so: /\(J\)/, mp: /\(T\)/, canh_gioi: /Cảnh giới/ })[k]?.test(t);
  const coThuong = () => !!(window.HT && HT.coKho && HT.coKho());
  const biTichKhoa = () => {   // đang xem bí tịch mà có bộ không đủ tư chất
    if (!U || U.st.ngan !== 'cpc' || !window.KN) return false;
    const c = U.st.cpc || {}, ds = c.chi === 'tan_thu' ? KN.tanThu(c.dd) : KN.hang();
    return ds.slice(0, 60).some(k => !S.kn[k.id] && KN.lyDoKhongHoc(k).some(x => x.startsWith('tư chất')));
  };
  const soMo = () => !!(S.mt && (S.mt.c > 0 || S.mt.b > 0)) || (!!window.TH && TH.idx() >= CF.thangMoSo);
  const DK = {
    so: soMo, mp: soMo,
    kn: () => Object.keys(S.kn || {}).length > 0 || Object.keys(S.kn_hoc || {}).length > 0 || Object.keys(S.tui || {}).some(k => /bí (tịch|kíp)/i.test(k)),
    canh_gioi: h => S.nac > h.nac0 || coThuong() || (!!(window.DP && S.dp) && (S.dp.td >= CF.tuVi * DP.can(S.nac + 1) || !DP.chan().length)),   // !chan: đang hiện chip «Có thể đột phá»
    tu_chat: biTichKhoa,
    the_hien: () => !!S.ay || !!S.the_hien || NPCS.some(p => !p.vo && !p.chet && (p.att || 0) >= CF.deY),
    danh: () => typeof repScore === 'function' && Object.keys(repScore()).length > 0,
    tin: () => (S.mng && S.mng.m1 && window.MNG ? MNG.coTin() : (S.tin || []).length > 0),   // 183 §3.6: tin đầu tiên của mối 1 (moi_nguy.js); ván không có mối 1 thì tin đầu tiên bất kỳ
  };
  // xét điều kiện, mở cái nào đủ; trả danh sách vừa mở
  MD_.xet = () => {
    const h = st(), ra = []; if (!h || ngam() || !S.node || !S.ngay) return ra;
    const t = loiDan();
    MA.forEach(k => {
      if (h.mo[k] != null || !(nhac(k, t) || DK[k](h))) return;
      h.mo[k] = window.TH ? TH.idx() : 0; if (!h.du) { h.moi[k] = 1; ra.push(k); }
    });
    return ra;
  };
  MD_.daXem = k => { const h = st(); if (h && h.moi[k]) delete h.moi[k]; };
  if (!U || TAT) return;

  const chu = k => (window.LOI ? LOI.t(k) : k);
  const css = document.createElement('style');
  css.textContent = '.u-mo{position:absolute;right:0;bottom:100%;margin-bottom:9px;width:178px;text-align:left;font:12px/1.3 Cambria,serif;background:#f1e6cb;color:#2a2016;border:2px solid #a8321f;border-radius:7px;padding:4px 8px;pointer-events:none;box-shadow:0 3px 10px rgba(0,0,0,.5)}' +
    '.u-mo.cao{bottom:calc(100% + 66px)}.u-mo-con{margin:6px 0;padding:4px 8px;border:2px dashed #a8321f;border-radius:6px;font-size:13px}.u-mo-cham{color:#a8321f}';
  document.head.appendChild(css);

  const nutGoc = {};
  const gocNut = k => nutGoc[k] || (nutGoc[k] = U.el.goc.querySelector('[data-u="' + k + '"]'));
  let goiY = {};
  function veNut() {
    const h = st(); let so = 0;
    Object.keys(NUT).forEach(k => {
      const b = gocNut(k); if (!b) return;
      b.style.display = MD_.hien(k) ? '' : 'none';
      const can = !!(h && !h.du && h.moi[k]);
      if (can && !goiY[k]) { const d = goiY[k] = document.createElement('span'); d.className = 'u-mo' + (so % 2 ? ' cao' : ''); d.textContent = chu('hd.mo.' + k); b.appendChild(d); }
      else if (!can && goiY[k]) { goiY[k].remove(); delete goiY[k]; }
      if (can) so++;
    });
  }
  const moiMo = ds => ds.forEach(k => { if (CON[k]) U.toast(chu('hd.mo.' + k), 'a'); });
  const xetVe = () => { try { moiMo(MD_.xet()); veNut(); } catch (e) { console.error(e); } };

  const ve0 = U.ve;
  U.ve = function () { xetVe(); return ve0.apply(this, arguments); };
  const mo0 = U.mo;
  U.mo = function (k) {
    xetVe();
    if (NUT[k] && !MD_.hien(k)) { if (!CF.phimKhiAn) return; S.hd.mo[k] = window.TH ? TH.idx() : 0; }
    if (NUT[k]) MD_.daXem(k);
    const r = mo0.apply(this, arguments); veNut(); return r;
  };

  // ---------- trong ngăn: ẩn ngăn con, gợi ý, công tắc ở Menu ----------
  const ve1 = U.ngan.ve;
  U.ngan.ve = function () {
    const k = U.st.ngan;
    try {
      if (k) moiMo(MD_.xet());
      if (k === 'hs' && !MD_.hien(U.st.tabHs)) U.st.tabHs = 'chi_so';
      if (k === 'so' && U.st.tabSo === 'tin' && !MD_.hien('tin')) U.st.tabSo = 'nk';
    } catch (e) { console.error(e); }
    const r = ve1.apply(this, arguments);
    try { if (k) veNgan(k); veNut(); } catch (e) { console.error(e); }
    return r;
  };
  function veNgan(k) {
    const nt = U.el.ngan.querySelector('.nt'), h = st(); if (!nt) return;
    // Đạo tu nằm trong Sổ thiên cơ, mà 183 §3.6 cho Đạo tu từ đầu: khi Sổ chưa mở thì Hồ sơ có thêm ngăn này
    if (k === 'hs' && !MD_.hien('so')) {
      const hang = nt.querySelector('[data-hs]');
      if (hang && hang.parentNode && !hang.parentNode.querySelector('[data-hs="dao_tu"]')) { const s = document.createElement('span'); s.textContent = 'Đạo tu'; s.className = U.st.tabHs === 'dao_tu' ? 'on' : ''; s.setAttribute('data-hs', 'dao_tu'); s.onclick = () => { U.st.tabHs = 'dao_tu'; U.ngan.ve(); }; hang.parentNode.appendChild(s); }
    }
    if (k === 'menu') {
      nt.insertAdjacentHTML('beforeend', `<h3>${chu('hd.menu')}</h3><label class="row"><input type="checkbox" id="m_dachoi"${!h || h.du ? ' checked' : ''}> <span>${chu('hd.da_choi')}</span></label>${S.hat ? `<p class="m">${LOI.t('hd.hat_van', { hat: S.hat })}</p>` : ''}`);
      const c = nt.querySelector('#m_dachoi'); if (c) c.onchange = () => { MD_.datDu(c.checked); render(); U.ngan.ve(); };
      return;
    }
    Object.keys(CON).forEach(m => {
      const [ngan, attr] = CON[m]; if (ngan !== k) return;
      const ds = nt.querySelectorAll(m === 'the_hien' ? '[data-the]' : `[${attr}="${m}"]`);
      if (!MD_.hien(m)) {
        ds.forEach(e => { e.style.display = 'none'; });
        if (m === 'the_hien' && ds[0]) [ds[0].previousElementSibling, ds[ds.length - 1].nextElementSibling].forEach(e => { if (e && e.tagName === 'SPAN') e.style.display = 'none'; });
        return;
      }
      if (!h || h.du || !h.moi[m] || !ds.length) return;      // ngăn này không có mục đó thì không nhắc
      if ((m === 'tin' && U.st.tabSo === m) || U.st.tabHs === m) return MD_.daXem(m);
      ds.forEach(e => e.addEventListener('click', () => MD_.daXem(m)));
      const d = document.createElement('div'); d.className = 'u-mo-con'; d.textContent = chu('hd.mo.' + m); nt.insertBefore(d, nt.firstChild);
    });
  }
})();
