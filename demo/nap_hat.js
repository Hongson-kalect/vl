/* Nạp hạt lưu để test (chỉ nạp khi URL có ?hat=TÊN; 2026-12-22). Hạt là bản lưu dựng sẵn một tình huống, sinh bởi tools/test/tao_hat.js, nằm ở demo/hat/TÊN.json.
   Ví dụ: index.html?dd=1&hat=tram_phi. Phiên có ?hat= lưu vào khoá riêng (luu.js tiền tố 'hat_'), không đè bản lưu thật. Danh sách hạt: demo/hat/danh_sach.json. */
(function () {
  const ten = (location.search.match(/[?&]hat=([a-z0-9_]+)/i) || [])[1];
  if (!ten || !window.LUU) return;
  const bao = (t, xau) => { try { log((xau ? '⚠ ' : '') + t, xau ? 'b' : 'a'); } catch (e) { } console[xau ? 'warn' : 'info']('[hạt] ' + t); };
  fetch('hat/' + ten + '.json', { cache: 'reload' }).then(r => { if (!r.ok) throw new Error('không có hat/' + ten + '.json'); return r.json(); }).then(h => {
    const can = (h.meta && h.meta.search) || '', dd = !/[?&]dd=0(&|$)/.test(can), co = !/[?&]dd=0(&|$)/.test(location.search);
    if (dd !== co) { bao(`Hạt «${ten}» tạo ở bản ${dd ? 'Đại Dực' : '7 nước'}, hãy mở lại trang ${dd ? 'không có' : 'có'} ?dd=0.`, true); return; }
    KLU.tam(LUU.key('hat'), JSON.stringify(h.save));
    if (LUU.load('hat')) bao(`Đã nạp hạt «${ten}»: ${(h.meta && h.meta.mo_ta) || ''}`);
  }).catch(e => bao('Không nạp được hạt: ' + e.message, true));
})();
