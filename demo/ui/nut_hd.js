/* Nút việc ở địa điểm (bảng ở phố: ui/gd_pho.js; trong nhà và nút «Hành động»: ui/canh.js).
   Nút chỉ ghi tên việc + giá (bạc, tinh lực); bỏ dòng giải thích. «Sang tháng» không nằm trong danh sách: đã có nút riêng ở góc phải dưới. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // tên ngắn trên nút; tên đầy đủ vẫn hiện khi rê chuột
  const NGAN = [[/^Làm thuê: (.)/, (_, c) => c.toUpperCase()], ['Nghe ngóng chuyện giang hồ', 'Nghe ngóng'], ['Nghe khách phương xa kể chuyện', 'Nghe kể chuyện'], ['Hỏi thăm sản vật quanh vùng', 'Hỏi sản vật'], ['Chữa thương ở y quán', 'Chữa thương'],
    ['Xin bí kíp nhập môn', 'Xin bí kíp'], ['Võ học phổ thông', 'Học võ'], [' / thách đấu', ''], [' / học', ''], ['Đánh bao cát, mộc nhân', 'Đánh mộc nhân'], ['Chạy núi đường dài', 'Chạy núi'], ['Ngâm thuốc luyện thể', 'Ngâm thuốc'], ['Luyện thân nơi cực đoan', 'Luyện cực hạn'], ['Quán tưởng cảnh vật', 'Quán tưởng'],
    ['Hái thuốc / săn thú', 'Hái thuốc, săn'], ['Tĩnh toạ hấp thụ / lĩnh hội', 'Hấp thụ'], ['Tĩnh toạ tại nhà', 'Tĩnh toạ'], ['Tĩnh toạ vận khí', 'Vận khí'], ['Tham ngộ công pháp', 'Tham ngộ'], ['Mua tin Thiên Nhĩ Các', 'Tin Thiên Nhĩ'], ['Hỏi tin Khất Hành Bang', 'Tin Khất Hành'],
    ['Bán nguyên liệu trong túi', 'Bán nguyên liệu'], ['Đưa thiếp xin bái kiến', 'Xin bái kiến'], ['Lấy nước, nghỉ chân', 'Nghỉ chân'], ['Quán hết phòng: tìm chỗ ngủ', 'Tìm chỗ ngủ'], ['Xem hàng của thương nhân phương xa', 'Hàng phương xa'], ['Bày sạp bán ở phiên chợ', 'Bày sạp'], ['Mua áo che mặt, cải trang', 'Cải trang'],
    ['Cứu chữa khi dịch bệnh', 'Chữa dịch'], ['Theo lối kín ra ngoài', 'Đi lối kín'], [', chọn đường thuỷ', ''], [', chọn đường đi', ''], [', nộp đồ', ''], [' xin giảm thù hận', ''], ['Xem thú cưỡi, nhẫn trữ vật', 'Thú cưỡi, nhẫn'], ['Mua công thức rèn đúc, ám khí', 'Mua công thức'],
    ['Thuê thợ rèn pháp bảo', 'Thuê rèn'], ['Đấu giá pháp bảo', 'Đấu giá'], ['Khiêu chiến giành suất', 'Giành suất'], ['Giữ một suất vào bí cảnh', 'Giữ suất'], [/^Xin gia nhập .*/, 'Xin gia nhập'], [/ · cần \d+ khoáng.*$/, '']];
  const bo = s => NGAN.reduce((t, [a, b]) => t.replace(a, b), s.replace(/\s*\([^)]*\)/g, '').replace(/\s*·\s*\d+ bạc[^·]*$/, '').trim());
  const N = window.NUTHD = {
    NGHI: /^@?nghi(_nha)?$/,
    loc: L => { if (!document.documentElement.classList.contains('gd')) return L; const R = L.filter(m => !N.NGHI.test(m.k || '')); R.dong1 = L.dong1; return R; },
    // ds: cả danh sách, để không rút hai việc thành cùng một tên
    html(m, i, ds, attr) {
      let ten = bo(m.label); if (!ten || ds.some(x => x !== m && bo(x.label) === ten && x.gio === m.gio)) ten = m.label;
      const gia = [];
      if (ten !== m.label) { const t = /\((\d+) bạc/.exec(m.label), c = /·\s*(\d+ bạc[^·]*)$/.exec(m.label); if (t) gia.push('+' + t[1] + ' bạc'); if (c) gia.push(c[1]); }
      if (m.gio) gia.push(window.TH && TH.nhan ? TH.nhan(m.gio) : m.gio + ' giờ');
      return `<button class="hdn${m.son ? ' son' : ''}${m.off ? ' tat' : ''}" ${attr}="${i}"${m.off ? ` aria-disabled="true" data-ly="${esc(m.off)}"` : ''}${m.off || m.tip ? ` title="${esc(m.off || m.tip)}"` : ` title="${esc(m.label)}"`}>${m.moi ? '<q>mới</q>' : ''}<b>${esc(ten)}</b>${gia.length ? `<i>${esc(gia.join(' · '))}</i>` : ''}</button>`;
    },
    // nút mờ bấm vào thì nói vì sao
    tat(b) { if (!b.classList.contains('tat')) return false; if (window.UI && UI.toast) UI.toast(b.dataset.ly, 'b'); return true; },
    // nút «Sang tháng» ở góc: đang ở nhà mình thì giữ lợi của «nghỉ ở nhà» (he/sinh_hoat.js)
    sangThang() { const o = window.GDPHO && GDPHO.mo(); if ((S.dd === 'hub' || !S.dd) && /^nha_rieng/.test(o || '')) ddDi(o);      // đang mở bảng nhà mình thì về nhà rồi nghỉ
      const a = /^nha_rieng/.test(S.dd || '') && DD_ACT.find(x => x.k === 'nghi_nha'); if (a) a.run(); else nghi(1); }
  };
})();
