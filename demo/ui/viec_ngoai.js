/* Việc phải đi tới nơi mới làm (chốt 2026-12-27: menu không được thay cho bản đồ). Tab «Đạo tu» gom nút của nhiều hệ (chợ, bảng nha, đan dược, tiền trang, nghề…);
   file này bỏ chúng khỏi menu và mở ở địa điểm trên bản đồ. Nút lấy từ DP.htmlDaoTu() rồi gắn bằng DP.gan, nên điều kiện, giá, cách chạy giữ đúng như mã từng hệ.
   Nút cá nhân (tĩnh toạ, chọn thanh, luyện hoá, dùng vật, phá quan, cho hộ vệ nghỉ) ở lại menu. Giao diện cũ và bot: không đổi. */
(function () {
  'use strict';
  const U = window.UI;
  if (!window.UI_MOI || !U || !window.DP || !DP.htmlDaoTu || !DP.gan || typeof DD_ACT === 'undefined' || typeof ddKhu !== 'function' || !document.documentElement.classList.contains('gd') || /[?&]bot=/.test(location.search)) return;
  const goc = DP.htmlDaoTu;
  // nơi làm: loại địa điểm đầu tiên trong danh sách mà nút đang đứng có (quán trọ nút nào cũng có → luôn có chỗ)
  const CHO = ['phuong_thi', 'quan_tro'], Y = ['y_quan', 'y_duong', 'quan_tro'], DA = ['bai_ngoai', 'diem_thu_thap', 'o_thu', 'bai_dat', 'quan_tro'], VP = ['vp', 'dt', 'kho_vat_tu', 'dai_sanh', 'quan_tro'], TRO = ['quan_tro'];
  const NHA = ['nha_mon', 'nhiem_vu_duong', 'nha_truong_thon', 'phuong_thi', 'quan_tro'], REN = ['tiem_ren', 'xuong_che_tac', 'phuong_thi', 'quan_tro'];
  // muc: cả mục (tiêu đề h3) · nut: chỉ những nút khớp
  const VIEC = [
    { k: 'vn_cho', ten: 'Mua vật tu luyện', o: CHO, muc: /^Chợ nút này/, nut: '[data-lay]' },
    { k: 'vn_phong', ten: 'Thuê phòng tu', o: ['cong_phap_cac', 'vo_quan', 'vo_duong', 'quan_tro'], nut: '[data-phong]' },
    { k: 'vn_bang', ten: 'Bảng tìm mua', o: NHA, muc: /^Bảng huyện nha/ },
    { k: 'vn_dan', ten: 'Mua đan dược', o: Y, muc: /^Đan dược/, giu: '[data-dandung]' },
    { k: 'vn_luyen', ten: 'Nhờ luyện đan', o: Y, nut: '[data-nl],[data-dtu]' },
    { k: 'vn_hai', ten: 'Đi hái, đi săn', o: DA, nut: '[data-nh],[data-san],[data-dauo],[data-sandoi],[data-vq="khai"]', muc: /^Thịt & đi săn/ },
    { k: 'vn_daugia', ten: 'Đấu giá, bán vật', o: CHO, nut: '[data-ndg],[data-vq="ra"],[data-vq="ban"]' },
    { k: 'vn_doi', ten: 'Đổi cống hiến', o: VP, nut: '[data-doi],[data-vq="doi"]' },
    { k: 'vn_ngheY', ten: 'Luyện y thuật, luyện đan', o: Y, nut: '[data-nghe="y"],[data-nghe="dan"]' },
    { k: 'vn_ngheR', ten: 'Luyện rèn', o: REN, nut: '[data-nghe="ren"]' },
    { k: 'vn_tu', ten: 'Tĩnh toạ, tu luyện', o: ['nha_rieng', 'quan_tro'], nut: '[data-ctchu],[data-th],[data-tu],[data-lh],[data-dandung],[data-pq],[data-tht],[data-hoc],[data-tt],[data-ngo],[data-mg],[data-bb]' },
    { k: 'vn_an', ten: 'Chọn mức ăn ở', o: TRO, nut: '[data-muc],[data-sk]' },
    { k: 'vn_von', ten: 'Góp vốn', o: CHO, muc: /^Góp vốn/ },
    { k: 'vn_tien', ten: 'Tiền trang', o: CHO, muc: /^Quan tiền trang/, can: '[data-ttr]' }
  ];
  const BO = ['[data-ctlam]'].concat(VIEC.filter(v => v.nut).map(v => v.nut)).join(',');
  let nho = null, khoa = '';   // htmlDaoTu khá nặng: dùng lại trong một lượt vẽ
  const doc = () => { const k = [S.node, S.bac, S.tam, S.ngay].join('|'); if (!nho || k !== khoa) { khoa = k; nho = document.createElement('div'); nho.innerHTML = goc.call(DP); setTimeout(() => { nho = null; }, 0); } return nho.cloneNode(true); };
  // các phần tử của một mục: từ h3 khớp tới h3 kế
  const mucCua = (d, re) => { const h = [...d.children].find(e => e.tagName === 'H3' && re.test(e.textContent)); if (!h) return []; const r = []; for (let e = h.nextElementSibling; e && e.tagName !== 'H3'; e = e.nextElementSibling) r.push(e); return r; };
  const chu = b => { if (b.dataset.phong && window.GC) return GC.CF.phong[b.dataset.phong].ten; const h = b.closest('tr,p,.o3,div') || b.parentElement; if (b.dataset.lay || b.dataset.doi) return b.dataset.lay || b.dataset.doi; const c = h.cloneNode(true); c.querySelectorAll('button').forEach(x => x.remove()); const t = (c.querySelector('td') || c).textContent.replace(/[·\s]+/g, ' ').trim(); return t.length > 70 ? t.slice(0, 68) + '…' : t; };
  const dong = (b, nhan) => { const x = document.createElement('div'); x.className = 'tb-nguoi'; const s = document.createElement('span'); s.textContent = nhan || ''; const n = b.cloneNode(true); n.className = 'u-btn'; x.append(s, n); return x; };
  // nội dung bảng của một việc (rỗng = không có gì để làm)
  function noiDung(v) {
    const d = doc(), ra = [];
    if (v.can && !d.querySelector(v.can)) return ra;
    if (v.muc) { const ds = mucCua(d, v.muc); if (ds.some(e => e.matches('button') || e.querySelector('button'))) ds.forEach(e => { if (v.giu) e.querySelectorAll(v.giu).forEach(b => b.remove()); ra.push(e); }); }
    if (v.nut) { const thay = new Map(), trung = new Set(); d.querySelectorAll(v.nut).forEach(b => { if (ra.some(e => e === b || e.contains(b))) return;
      const id = JSON.stringify(b.dataset); if (trung.has(id)) return; trung.add(id);   // một món hiện ở nhiều thanh: chỉ một dòng
      const t = chu(b), x = dong(b, t), cu = thay.get(t); if (cu) cu.appendChild(x.lastChild); else { ra.push(x); thay.set(t, x); } }); }   // nút cùng một mục: chung dòng
    return ra;
  }
  const coNut = ra => ra.some(e => e.matches('button') || e.querySelector('button:not([disabled])'));
  let man = null;
  const tat = () => { if (man) { man.remove(); man = null; } };
  function mo(v) {
    nho = null; const ra = noiDung(v); tat(); if (!ra.length) return;
    man = document.createElement('div'); man.id = 'u-nha';
    man.innerHTML = `<div class="nha-hop vn" role="dialog" aria-label="${v.ten}"><h4>${v.ten}</h4><p class="nha-tien">${S.bac} bạc · ${Math.floor(S.tam)} tinh lực</p><div class="nha-nut"></div><button class="nha-dong">Xong</button></div>`;
    const than = man.querySelector('.nha-nut'); than.append(...ra); DP.gan(than);
    than.addEventListener('click', e => { if (e.target.closest('button')) setTimeout(() => { if (man) { mo(v); render(); } }, 30); });
    man.querySelector('.nha-dong').onclick = tat;
    man.onclick = e => { if (e.target === man) tat(); };
    U.el.khung.appendChild(man);
  }
  const choLam = v => { const co = new Set(ddKhu().dia_diem.filter(ddLo).map(x => x.id.split(':')[0])); return v.o.find(t => co.has(t)); };
  VIEC.forEach(v => DD_ACT.push({ k: v.k, ok: d => { const t = d.id.split(':')[0]; return (v.o.includes(t) || (v.k === 'vn_an' && t === 'nha_rieng')) && (t === 'nha_rieng' || choLam(v) === t) && d.id === ddKhu().dia_diem.find(x => x.id.split(':')[0] === t).id && coNut(noiDung(v)); },
    label: v.ten, tip: v.ten, gio: 0, run: () => mo(v) }));

  // ---------- menu: bỏ những gì đã ra bản đồ ----------
  DP.htmlDaoTu = function () {
    const h0 = window.CTU && CTU.html; if (h0) CTU.html = () => '';   // «Cách tu ở đây»: người chơi tự đi tìm
    let r; try { r = goc.apply(this, arguments); } finally { if (h0) CTU.html = h0; }
    const d = document.createElement('div'); d.innerHTML = r;
    for (const v of VIEC) if (v.muc && !v.giu) { const h = [...d.children].find(e => e.tagName === 'H3' && v.muc.test(e.textContent)); if (h) { mucCua(d, v.muc).forEach(e => e.remove()); h.remove(); } }
    d.querySelectorAll('[data-dtay]').forEach(b => b.parentElement.remove());   // mua Tẩy Mệnh Đan: chỉ ở địa điểm
    d.querySelectorAll(BO + ',[data-dm],[data-dmak]').forEach(b => { const h = b.parentElement; b.remove(); if (h && h !== d && !h.textContent.trim() && !h.querySelector('button')) h.remove(); });
    // mục chỉ toàn việc (tự kiếm, đấu giá): hết nút thì bỏ cả tiêu đề
    const tk = [...d.children].find(e => e.tagName === 'H3' && /^Tự kiếm/.test(e.textContent)); if (tk && !mucCua(d, /^Tự kiếm/).some(e => e.querySelector('button'))) { mucCua(d, /^Tự kiếm/).forEach(e => e.remove()); tk.remove(); }
    // mục đan dược: chỉ còn khi có đan để dùng
    const dan = mucCua(d, /^Đan dược/); if (dan.length && !dan.some(e => e.querySelector('[data-dandung]'))) { const h = [...d.children].find(e => e.tagName === 'H3' && /^Đan dược/.test(e.textContent)); dan.forEach(e => e.remove()); h.remove(); }
    return d.innerHTML;
  };
})();
