/* Bố cục màn chính kiểu nút tròn (chân dung tròn trái dưới, ba thanh cạnh đó; hàng nút phải dưới; bánh răng phải trên;
   nhật ký thu vào một nút). Chỉ xếp lại chỗ và thêm nút, không đổi luật. ?hud=cu giữ bố cục trước (gd.js). */
(function () {
  'use strict';
  const U = window.UI, H = document.documentElement;
  if (!U || !H.classList.contains('gd') || /[?&]hud=cu(&|$)/.test(location.search) || !U.el.khung.appendChild) return;
  H.classList.add('qc');
  const kh = U.el.khung, E = id => { const e = document.createElement('div'); e.id = id; kh.appendChild(e); return e; };
  const nut = (k, ic, ten) => `<button data-qc="${k}" title="${ten}"><span><img src="xem/truyen/ic_${ic}.webp" alt="" draggable="false"></span><em>${ten}</em></button>`;
  const hang = E('qc-hang'), to = E('qc-to'), ten = E('qc-ten'), sach = E('qc-sach');
  hang.innerHTML = nut('hd', 'quyen', 'Hành động') + nut('kn', 'cong_phap', 'Công pháp') + nut('tui', 'tui_do', 'Túi đồ') + nut('qh', 'quan_he', 'Quan hệ') + nut('so', 'thien_co', 'Hệ thống');
  to.innerHTML = nut('mp', 'mo_phong', 'Mô phỏng') + nut('thang', 'thang', 'Sang tháng');
  sach.innerHTML = nut('nk', 'nhat_ky', 'Nhật ký');
  hang.onclick = to.onclick = e => {
    const b = e.target.closest('[data-qc]'); if (!b) return; const k = b.dataset.qc;
    if (k === 'hd') {
      e.stopPropagation(); U.el.hd.click(); const pop = document.getElementById('u-pop');     // danh sách hành động nổi ngay trên hàng nút
      if (pop && pop.classList.contains('mo')) { pop.style.left = (kh.clientWidth - pop.offsetWidth - 10) + 'px'; pop.style.top = Math.max(8, kh.clientHeight - pop.offsetHeight - hang.offsetHeight - 14) + 'px'; }
    }
    else if (k === 'thang') { if (!S.dang) nghi(1); }
    else if (k === 'qh') { U.st.tabHs = 'qh'; U.mo('hs'); }
    else U.mo(k);
  };
  // nhật ký: hiện vài giây khi có dòng mới; bấm nút thì ghim / cất
  let hen = 0, cuoi = U.el.nk.textContent;
  const loe = () => { kh.classList.add('qc-loe'); clearTimeout(hen); hen = setTimeout(() => kh.classList.remove('qc-loe'), 5000); };
  new MutationObserver(() => { if (U.el.nk.textContent !== cuoi) { cuoi = U.el.nk.textContent; loe(); } }).observe(U.el.nk, { childList: true });
  sach.onclick = () => { kh.classList.remove('qc-loe'); kh.classList.toggle('qc-nk'); };
  const ve0 = U.ve; U.ve = function () {
    ve0.apply(this, arguments); if (typeof S === 'undefined' || !S || !S.hero) return;
    const t = S.hero.ten || S.ten || 'Bạn'; if (ten.textContent !== t) ten.textContent = t;
    const m = to.querySelector('[data-qc="thang"]'); if (m) m.disabled = !!S.dang;
  };
})();
