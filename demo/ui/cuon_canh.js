/* Mở một địa điểm thì nền thành cảnh trong nơi đó (ui/da/canh_*.webp), treo đèn lồng ghi tên, người đón khách đứng sau quầy.
   Chỉ thêm phần vẽ quanh HOITHAM.dat (gd_pho.js gọi mỗi lần vẽ lại, null = đóng). Màn phố / bản đồ nút không đổi. */
(function () {
  const H = window.HOITHAM, kh = document.getElementById('u-khung');
  if (!H || !kh || !document.documentElement.classList.contains('gd')) return;
  // theo id nơi rồi tới tên; không khớp thì là gian nhà thường
  const CANH = [[/quan_tro|tửu|trọ/i, 'tuu'], [/khách điếm|khach_diem/i, 'tro'], [/y_quan|y quán|dược đường|đan/i, 'y'], [/phuong_thi|chợ|thương|hàng/i, 'cho'], [/tàng thư|công pháp|tang_thu|cong_phap|thư viện/i, 'sach'],
    [/tiem_ren|rèn|chế tác/i, 'ren'], [/vo_duong|vo_quan|võ (quán|đường)/i, 'vo'], [/bai_dat|bãi đất|luyện võ/i, 'baidat'], [/tien_trang|tiền trang/i, 'tien'], [/tran_bao|trân bảo/i, 'bao'],
    [/ruong|ruộng|vườn/i, 'ruong'], [/bai_ngoai|bãi ngoài|rừng|hang|núi|sông|hồ/i, 'ngoai'], [/nha_|nhà/i, 'nha'], [/nha_mon|quan_phu|phủ|nha môn|doanh|trại|ty$/i, 'quanphu']];
  const canh = q => { const s = (q.d && q.d.id || q.id) + ' ' + q.ten, x = CANH.find(c => c[0].test(s)); return x ? x[1] : 'nha'; };
  // hộp nói chuyện: nền là phố của nút đang đứng
  const hoi = window.UI && UI.el && UI.el.hoi;
  if (hoi) new MutationObserver(() => { if (hoi.classList.contains('co-cd') && S && NODE[S.node]) hoi.style.setProperty('--cu-nen', `url(../xem/truyen/nen_${/^T[12]$/.test(NODE[S.node].tier) ? 'thanh' : 'thon'}_pho.webp)`); }).observe(hoi, { attributes: true, attributeFilter: ['class'] });
  // chỗ đặt từng nút hành động trong cảnh (% màn, mẫu D xem/d_canh.js): so le hai cột, chừa quầy bên phải và hàng người phía trên
  const CHO = [[21, 56], [43, 45], [22, 35], [43, 66], [44, 25], [19, 73], [21, 22]];
  // nơi nhiều việc (chợ, lò rèn): ba cột so le, cột giữa nhích lên
  const DAY = [15, 35, 55].flatMap((x, c) => [30, 44, 58, 72].map(y => [x, y - (c === 1 ? 4 : 0)]));
  const rai = () => {
    const b = document.querySelector('#gdpho .bang.noi-giua'), ds = b ? b.querySelectorAll('.hdn-luoi>.hdn') : [];
    if (!b || !ds.length || ds.length > DAY.length) return;      // nhiều việc hơn cả số chỗ: giữ cột như cũ
    const cho = ds.length > CHO.length ? DAY : CHO;
    b.classList.add('rai');
    ds.forEach((n, i) => { n.style.left = cho[i][0] + '%'; n.style.top = cho[i][1] + '%'; });
  };
  const dat0 = H.dat;
  H.dat = function (q) {
    dat0.apply(this, arguments);
    const nen = document.querySelector('#gdpho .mo-nen'), R = document.getElementById('hoi-tham');
    document.documentElement.classList.toggle('cuon-canh', !!(q && nen));
    if (!q || !nen) return;
    nen.style.backgroundImage = `url(ui/da/canh_${canh(q)}.webp)`; nen.dataset.ten = q.ten.split(/\s*\/\s*/)[0];
    rai();
    const than = R && R.querySelector('.than');
    if (than && !than.querySelector('.quay')) { const i = document.createElement('img'); i.className = 'quay'; i.src = 'ui/da/quay.webp'; i.alt = ''; than.insertBefore(i, than.querySelector('.nut')); }
  };
})();
