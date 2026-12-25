/* Nút việc ở địa điểm (bảng ở phố: ui/gd_pho.js; trong nhà và nút «Hành động»: ui/canh.js).
   Nút chỉ ghi tên việc + giá (bạc, tinh lực); bỏ dòng giải thích. «Sang tháng» không nằm trong danh sách: đã có nút riêng ở góc phải dưới. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const bo = s => s.replace(/\s*\([^)]*\)/g, '').replace(/\s*·\s*\d+ bạc[^·]*$/, '').trim();
  const N = window.NUTHD = {
    NGHI: /^@?nghi(_nha)?$/,
    loc: L => { if (!document.documentElement.classList.contains('gd')) return L; const R = L.filter(m => !N.NGHI.test(m.k || '')); R.dong1 = L.dong1; return R; },
    // ds: cả danh sách, để không rút hai việc thành cùng một tên
    html(m, i, ds, attr) {
      let ten = bo(m.label); if (!ten || ds.some(x => x !== m && bo(x.label) === ten)) ten = m.label;
      const gia = [];
      if (ten !== m.label) { const t = /\((\d+) bạc/.exec(m.label), c = /·\s*(\d+ bạc[^·]*)$/.exec(m.label); if (t) gia.push('+' + t[1] + ' bạc'); if (c) gia.push(c[1]); }
      if (m.gio) gia.push(window.TH && TH.nhan ? TH.nhan(m.gio) : m.gio + ' giờ');
      return `<button class="hdn${m.son ? ' son' : ''}${m.off ? ' tat' : ''}" ${attr}="${i}"${m.off ? ` aria-disabled="true" data-ly="${esc(m.off)}"` : ''}${m.off || m.tip ? ` title="${esc(m.off || m.tip)}"` : ''}>${m.moi ? '<q>mới</q>' : ''}<b>${esc(ten)}</b>${gia.length ? `<i>${esc(gia.join(' · '))}</i>` : ''}</button>`;
    },
    // nút mờ bấm vào thì nói vì sao
    tat(b) { if (!b.classList.contains('tat')) return false; if (window.UI && UI.toast) UI.toast(b.dataset.ly, 'b'); return true; },
    // nút «Sang tháng» ở góc: đang ở nhà mình thì giữ lợi của «nghỉ ở nhà» (he/sinh_hoat.js)
    sangThang() { const a = /^nha_rieng/.test(S.dd || '') && DD_ACT.find(x => x.k === 'nghi_nha'); if (a) a.run(); else nghi(1); }
  };
})();
