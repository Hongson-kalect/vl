/* Việc nhà cửa làm ở bản đồ (chốt 2026-12-27): mỗi địa điểm một nút, bấm ra bảng nhỏ. Nút trong bảng lấy từ NHA.html()
   nên điều kiện, giá, cách chạy giữ đúng như mã nhà (he/nha_*.js, vuon.js, luong_thuc.js, quyen_nha.js). Menu «Nhà, tiền» chỉ còn xem và quản người. */
(function () {
  'use strict';
  const U = window.UI;
  if (!window.UI_MOI || !U || !window.NHA || typeof DD_ACT === 'undefined' || !document.documentElement.classList.contains('gd') || /[?&]bot=/.test(location.search)) return;
  const taiNha = d => d.id === 'nha_rieng', cho = d => /^phuong_thi/.test(d.id), tro = d => /^quan_tro/.test(d.id);
  const VIEC = [
    ['nha_kho', 'Kho nhà', taiNha, /^(an:|cat:|rut:)/],
    ['nha_xay', 'Sửa sang, xây dựng', taiNha, /^(nang|xay:|ltxay)/],
    ['nha_thue', 'Bảng tuyển gia đinh', taiNha, /^(thue:|treo:|gobang:|nhan:)/],
    ['nha_sai', 'Sai người hầu', taiNha, /^(vsai:|vmua:|vban|vtin)/],
    ['nha_vuon', 'Làm vườn', taiNha, /^(vhat|vgieo|vchon:|vbon|vdoi:|vlay|vo$|vmoi)/],
    ['nha_dat', 'Mua bán nhà', cho, /^(mua$|ban$)/],
    ['nha_xin', 'Làm công, ở nhờ', cho, /^(xin_lam:|xin_hau:|ung:|qn_o:|lamviec)/],
    ['nha_tro', 'Thuê chỗ ngủ tháng này', tro, /^(thue_tro:|thue_rieng:)/]
  ];
  const lay = re => { const d = document.createElement('div'); d.innerHTML = NHA.html(); return { d, nut: [...d.querySelectorAll('[data-nha]')].filter(b => re.test(b.dataset.nha)) }; };
  let man = null;
  const dong = () => { if (man) { man.remove(); man = null; } };
  function mo(viec) {
    const { d, nut } = lay(viec[3]); dong(); if (!nut.length) return;
    man = document.createElement('div'); man.id = 'u-nha';
    man.innerHTML = `<div class="nha-hop" role="dialog" aria-label="${viec[1]}"><h4>${viec[1]}</h4><p class="nha-tien"></p><div class="nha-nut"></div><button class="nha-dong">Xong</button></div>`;
    const h = S.gd && S.gd.nha && S.gd.nha[S.nhaO];
    man.querySelector('.nha-tien').textContent = S.bac + ' bạc' + (viec[0] === 'nha_kho' && h ? ` · kho ${h.kho.an} phần lương, ${h.kho.bac} bạc` : '');
    if (viec[0] === 'nha_vuon') { const m = [...d.querySelectorAll('.m')].find(x => /^Đất/.test(x.textContent.trim())); if (m) man.querySelector('.nha-tien').insertAdjacentHTML('afterend', `<p class="nha-tien">${m.innerHTML}</p>`); }
    const khoi = viec[0] === 'nha_thue' ? [...d.querySelectorAll('.tb-dong,.tb-treo')] : [];
    if (khoi.length) man.querySelector('.nha-nut').append(...khoi); else man.querySelector('.nha-nut').append(...nut);
    nut.forEach(b => b.onclick = () => { NHA.lam(b.dataset.nha); mo(viec); });
    man.querySelector('.nha-dong').onclick = dong;
    man.onclick = e => { if (e.target === man) dong(); };
    U.el.khung.appendChild(man);
  }
  VIEC.forEach(v => DD_ACT.push({ k: v[0], ok: d => v[2](d) && lay(v[3]).nut.length > 0, label: v[1], tip: v[1], gio: 0, run: () => mo(v) }));
})();
