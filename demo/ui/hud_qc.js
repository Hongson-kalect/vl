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
  // hàng dưới: các mục thường trực; hàng trên: hành động và nút đặc biệt (người dùng 2026-12-27)
  hang.innerHTML = nut('kn', 'cong_phap', 'Công pháp') + nut('cg', 'tu_hanh', 'Cảnh giới') + nut('tui', 'tui_do', 'Túi đồ') + nut('mp', 'thien_co', 'Hệ thống') + nut('thang', 'thang', 'Sang tháng');
  to.innerHTML = nut('tu', 'tu_hanh', 'Tu luyện') + nut('hd', 'quyen', 'Hành động');
  sach.innerHTML = nut('nk', 'nhat_ky', 'Nhật ký');
  hang.onclick = to.onclick = e => {
    const b = e.target.closest('[data-qc]'); if (!b) return; const k = b.dataset.qc;
    if (k === 'hd') {
      e.stopPropagation(); U.el.hd.click(); const pop = document.getElementById('u-pop');     // danh sách hành động nổi ngay trên hàng nút
      if (pop && pop.classList.contains('mo')) { pop.style.left = (kh.clientWidth - pop.offsetWidth - 10) + 'px'; pop.style.top = Math.max(8, kh.clientHeight - pop.offsetHeight - hang.offsetHeight - to.offsetHeight - 20) + 'px'; }
    }
    else if (k === 'tu') { if (!S.dang && window.TULUYEN) TULUYEN.mo(); }
    else if (k === 'thang') { if (!S.dang) NUTHD.sangThang(); }
    else if (k === 'cg') { U.st.tabHs = 'canh_gioi'; U.st.cgXem = ''; U.mo('hs'); }
    else U.mo(k);
  };
  // nhật ký: hiện vài giây khi có dòng mới; bấm nút thì ghim / cất
  let hen = 0, cuoi = U.el.nk.textContent;
  const loe = () => { kh.classList.add('qc-loe'); clearTimeout(hen); hen = setTimeout(() => kh.classList.remove('qc-loe'), 5000); };
  new MutationObserver(() => { if (U.el.nk.textContent !== cuoi) { cuoi = U.el.nk.textContent; loe(); } }).observe(U.el.nk, { childList: true });
  sach.onclick = () => { kh.classList.remove('qc-loe'); U.st.tabSo = 'nk'; U.mo('so'); };
  // buff, debuff: tối đa hai hàng cạnh chân dung (hàng tốt, hàng xấu); quá nhiều thì gộp «+N»
  const bang = E('qc-tt'), thang = het => Math.max(1, Math.ceil((het - S.ngay) / 30));
  function trangThai() {
    const tot = [], xau = [];
    (S.thuong || []).forEach(t => xau.push([`${TT.TEN[t.bac] || t.bac} ${TT.con(t)}th`, 'Giảm chỉ số chiến đấu']));
    if (S.tac_nghen && S.tac_nghen.ngay > 0) xau.push([`Tắc kinh mạch ${soThang(S.tac_nghen.ngay)}th`, 'Tắc nghẽn kinh mạch']);
    (S.buff || []).forEach(b => { const v = Math.round(b.ti_le * 100), c = `${STATN[b.chi_so] || b.chi_so} ${v > 0 ? '+' : ''}${v}%`; (v < 0 ? xau : tot).push([`${c} ${thang(b.het)}th`, `${c}, còn ${thang(b.het)} tháng`]); });
    if (S.tag.includes('an_than')) tot.push(['Ẩn thân', 'Đang ẩn thân: khó bị nhận ra, chỉ số chiến đấu −20%']);
    const hang = (ds, k) => ds.length ? `<div class="${k}">${ds.map(x => `<button title="${x[1]}">${x[0]}</button>`).join('')}</div>` : '';
    const h = hang(tot, 'tot') + hang(xau, 'xau'); if (h !== cuoiTT) { cuoiTT = h; bang.innerHTML = h; }
    vuaKhit();
  }
  // mỗi hàng không dài quá mép phải ô tháng năm: thừa thì gộp «+N»
  let cuoiTT = '';
  function vuaKhit() {
    const lich = document.querySelector('#gd-sang span'); if (!lich || !bang.offsetParent) return;
    const het = lich.getBoundingClientRect().right;
    bang.querySelectorAll('div').forEach(d => {
      const ds = [...d.querySelectorAll('button:not(.them)')]; let them = d.querySelector('.them'); ds.forEach(x => x.hidden = false); if (them) them.remove(); them = null;
      const an = [];
      while (d.lastElementChild && [...d.children].filter(x => !x.hidden).pop().getBoundingClientRect().right > het) {
        const x = ds.filter(v => !v.hidden).pop(); if (!x) break; x.hidden = true; an.unshift(x.textContent);
        if (!them) { them = document.createElement('button'); them.className = 'them'; d.appendChild(them); }
        them.textContent = '+' + an.length; them.title = an.join(', ');
      }
    });
  }
  addEventListener('resize', () => setTimeout(vuaKhit, 50));
  bang.onclick = e => { if (e.target.closest('button')) U.mo('hs'); };
  const ve0 = U.ve; U.ve = function () {
    // nút Cảnh giới hiện khi mục đó đã mở dần (he/mo_dan.js), cùng luật với mục trong hồ sơ
    const ncg = hang.querySelector('[data-qc=cg]'); if (ncg) ncg.style.display = !window.MODAN || MODAN.hien('canh_gioi') ? '' : 'none';
    if (ncg) ncg.classList.toggle('moi', !!(S.hd && !S.hd.du && S.hd.moi && S.hd.moi.canh_gioi));
    ve0.apply(this, arguments); if (typeof S === 'undefined' || !S || !S.hero) return;
    trangThai();
    const t = S.hero.ten || S.ten || 'Bạn'; if (ten.textContent !== t) ten.textContent = t;
    const m = hang.querySelector('[data-qc="thang"]'); if (m) m.disabled = !!S.dang;
  };
})();
