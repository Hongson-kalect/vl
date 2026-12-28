/* Màn đột phá (194 U5, duyệt 2026-12-28): người chơi ngồi thiền trên nền tối.
   Hai lúc: phá quan (khoác lên bảng #u-tht của thu_thach.js) và thăng cảnh (bước vào đại cảnh giới mới, rồi mới mở bàn cải mệnh).
   Chỉ là lớp hiển thị: không đổi cơ chế, tỉ lệ, con số. Giao diện cũ và bot: không đổi. */
(function () {
  'use strict';
  const U = window.UI;
  if (!window.UI_MOI || !U || !window.THT || !window.CM || !window.TUH || /[?&]bot=/.test(location.search) || !document.documentElement.classList.contains('gd')) return;
  const THT = window.THT, CM = window.CM, TUH = window.TUH, LOI = window.LOI;
  const M = window.MANDP = { kq: null, thang: null, truoc: null, them: null };
  const ten = n => (window.CG ? CG.nhan(n) : 'nấc ' + n).replace(/\s*\(nấc \d+\)$/, '');
  const hinh = '<img class="dp-nguoi" src="ui/da/toa_thien.webp" alt="">';
  const dau = (tua, phu) => `<h1>${tua}</h1><div class="dp-phu">${phu}</div>`;
  const ngoc = (i, t, chu, cua) => `<div class="dp-ngoc dp-n${i}${cua ? ' dp-cua' : ''}"><b>${t}</b>${chu}</div>`;

  // bảng «Kết quả» chung (xac_nhan.js) không bật khi màn đang mở: những dòng của nó nằm trong bảng chữ của màn
  function htmlThem(da) {
    const t = M.them; if (!t) return '';
    const dong = (da == null ? [] : t.dong.filter(x => !da.includes(x))).map(x => `<p class="m">${U.esc(x)}</p>`).join('');
    return `<div class="dp-them">${dong}<ul>${t.doi.map(d => `<li><span>${U.esc(d[0])}</span><b class="${d[1][0] === '+' ? 'them' : 'bot'}">${d[1]}</b></li>`).join('')}</ul></div>`;
  }
  const hienRa = x => !!x && x.style.display !== 'none';
  M.nhan = (doi, dong) => {
    const tht = document.getElementById('u-tht'), pq = hienRa(tht) && tht.classList.contains('dp-man'), thang = !!M.thang && hienRa(el);
    if (!pq && !thang) return false;
    M.them = { doi, dong }; if (thang) M.ve(); else vePq(); return true;
  };

  // ---- phá quan ----
  const trongPq = () => { const d = THT.dang(); return !!(d && d.cho === 'pq') || !!(M.kq && THT.ui.kq); };
  function sanPq() {
    const tr = TUH.trang(), q = tr.quan, kq = THT.ui.kq ? M.kq : null, nac = kq ? kq.nac : S.nac;
    const phan = v => (v >= 100 ? LOI.t('dp.day') : Math.floor(v) + ' %');
    const orb = tr.ds.filter(t => !q || t !== q.thanh).slice(0, 3).map((t, i) => ngoc(i, t, phan(tr.tien[t] || 0))).join('')
      + ngoc(3, kq ? kq.thanh : q ? q.thanh : '', LOI.t(kq && kq.dat ? 'dp.thong' : 'dp.cua'), !(kq && kq.dat));
    return dau(LOI.t(kq ? (kq.dat ? 'dp.pq.dat' : 'dp.pq.hong') : 'dp.pq.ten'), kq && kq.dat ? LOI.t('dp.ban_bo', { ten: ten(nac + 1) }) : LOI.t('dp.pq.phu', { tu: ten(nac), den: ten(nac + 1) }))
      + `<div class="dp-giua"><i class="dp-khi"></i><i class="dp-vong"></i>${hinh}${orb}</div>`;
  }
  function vePq() {
    const el = document.getElementById('u-tht'); if (!el) return;
    const on = trongPq() && el.style.display !== 'none';
    el.classList.toggle('dp-man', on);
    el.classList.toggle('dp-dat', on && !!(THT.ui.kq && M.kq && M.kq.dat));
    el.classList.toggle('dp-hong', on && !!(THT.ui.kq && M.kq && !M.kq.dat));
    let san = el.querySelector('.dp-san');
    if (!on) { if (san) san.remove(); return; }
    if (!san) { san = document.createElement('div'); san.className = 'dp-san'; el.insertBefore(san, el.firstChild); }
    const h = sanPq(); if (san.dataset.h !== h) { san.dataset.h = h; san.innerHTML = h; }
    const giay = el.querySelector('.u-giay'), cu = giay.querySelector('.dp-them'); if (cu) cu.remove();
    const them = htmlThem(THT.ui.kq || ''), nut = giay.querySelector('[data-v]'); if (them && nut) nut.insertAdjacentHTML('beforebegin', them);
  }
  const ket0 = TUH.ketPhaQuan;
  TUH.ketPhaQuan = function (dat) {
    if (!(window.TG && TG.ngam)) { M.kq = { dat: !!dat, nac: S.nac, thanh: (TUH.trang().quan || {}).thanh || '' }; M.them = null; }
    return ket0.apply(this, arguments);
  };
  const ve0 = THT.ve; THT.ve = function () { const r = ve0.apply(this, arguments); vePq(); return r; };
  const dong0 = THT.dong; THT.dong = function () { M.kq = M.them = null; return dong0.apply(this, arguments); };

  // ---- thăng cảnh ----
  const chiSo = () => ({ hp: mx('khi_huyet'), nc: mx('noi_cong'), ngo: TUH.ngo() });
  let el = null;
  M.ve = function () {
    const t = M.thang, hien = !!t && !S.dang && !S.chet && !(window.TG && TG.ngam) && !THT.ui.kq;
    if (!el) {
      if (!hien) return;
      el = document.createElement('div'); el.id = 'u-thang'; el.className = 'dp-man dp-dat';
      el.onclick = e => { const b = e.target.closest('[data-dp]'); if (!b) return; M.thang = M.them = null; M.ve(); if (b.dataset.dp === 'chon') CM.moHop(); else render(); };
      ((U.el && U.el.khung) || document.body).appendChild(el);
    }
    el.style.display = hien ? 'flex' : 'none'; if (!hien) return;
    const nay = chiSo(), cong = t.truoc ? [['dp.hp', nay.hp - t.truoc.hp], ['dp.nc', nay.nc - t.truoc.nc], ['dp.ngo', nay.ngo - t.truoc.ngo]].filter(x => x[1] > 0).map(x => LOI.t(x[0], { so: Math.round(x[1]) })).join(' · ') : '';
    const cho = CM.soCho() > 0;
    const h = `<div class="dp-san">${dau(LOI.t('dp.thang.ten'), LOI.t('dp.thang.phu', { ten: ten(t.nac) }))}<div class="dp-giua"><i class="dp-khi"></i><i class="dp-vong"></i>${hinh}</div></div>`
      + `<div class="u-giay"><div class="dp-so">${ten(t.nac)}</div>${cong ? `<p>${cong}</p>` : ''}${cho ? `<p class="m">${LOI.t('dp.cho_cm')}</p>` : ''}${htmlThem(null)}`
      + `<p>${cho ? `<button class="u-btn son" data-dp="chon">${LOI.t('cm.nut.mo', { n: CM.soCho() })}</button> <button class="u-btn" data-dp="sau">${LOI.t('dp.de_sau')}</button>` : `<button class="u-btn son" data-dp="sau">${LOI.t('dp.tiep')}</button>`}</p></div>`;
    if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
  };
  const len0 = TUH.lenNac; TUH.lenNac = function () {
    if (!(window.TG && TG.ngam)) M.truoc = chiSo();
    try { return len0.apply(this, arguments); } finally { if (!(window.TG && TG.ngam)) M.truoc = null; }
  };
  const cm0 = CM.lenNac; CM.lenNac = function (n0) {
    const r = cm0.apply(this, arguments);
    if (!(window.TG && TG.ngam) && !CM.mp && CM.CF.ranh.some(n => n0 <= n && S.nac > n)) {
      M.thang = { nac: S.nac, truoc: M.truoc }; M.them = null; CM.ui.mo = false; M.ve();   // bàn cải mệnh chờ người chơi bấm
    }
    return r;
  };
  const cmve0 = CM.ve; CM.ve = function () { const r = cmve0.apply(this, arguments); M.ve(); return r; };
  if (window.LUU) { const load0 = LUU.load; LUU.load = function () { M.kq = M.thang = M.truoc = M.them = null; const r = load0.apply(this, arguments); M.ve(); return r; }; }
})();
