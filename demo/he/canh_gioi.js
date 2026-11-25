/* P0 — tên cảnh giới 19 nấc / 7 đại cảnh giới từ DATA_HE.canh_gioi (the_gioi/25 §4). dai() 5 dải vẫn dùng cho giá/vật phẩm. */
(function () {
  const L = (window.DATA_HE && DATA_HE.canh_gioi) || [];
  const of = n => L.find(c => c.nac === n);
  window.CG = {
    of,
    ten: n => { const c = of(n); return c ? c.tieu_canh_gioi.replace(/\s*\(.*\)\s*$/, '') : 'nấc ' + n; },
    dai: n => { const c = of(n); return c ? c.dai_canh_gioi : ''; },
    nhan: n => { const c = of(n); return c ? `${CG.ten(n)} · ${c.dai_canh_gioi} (nấc ${n})` : 'nấc ' + n; }
  };
})();
