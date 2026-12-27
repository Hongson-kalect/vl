/* Giao diện mới, đợt 1 (mẫu demo/xem đã duyệt, the_gioi/190): khung màn chính + màu giấy. Chỉ đổi phần vẽ, không đụng luật.
   ?gd=cu giữ bản cũ. Số liệu lấy thẳng từ S; nút gọi lại U.mo / nghi như thanh cũ. */
(function () {
  'use strict';
  const U = window.UI;
  if (!window.UI_MOI || !U || /[?&]gd=cu(&|$)/.test(location.search)) return;
  if (typeof MutationObserver === 'undefined' || !U.el || !U.el.khung || !U.el.khung.style.setProperty) return;     // bộ chạy test không có DOM thật
  document.documentElement.classList.add('gd');
  const kh = U.el.khung, E = id => { const e = document.createElement('div'); e.id = id; kh.appendChild(e); return e; };
  // A1: khung bằng đúng màn (điểm ảnh thật); chỉ lớp cảnh còn là sân khấu 1280×720 co giãn. U.k = cỡ sân, U.kui = cỡ lớp giao diện
  const san = document.createElement('div'); san.id = 'u-san'; kh.insertBefore(san, kh.firstChild);
  [U.el.canh, document.getElementById('u-khu'), kh.querySelector('.u-vien')].forEach(e => { if (e) san.appendChild(e); });
  function fit() {
    const w = innerWidth, h = innerHeight, k = Math.max(w / 1280, h / 720), ty = (h - 720 * k) * 0.75;
    kh.style.transform = 'none'; kh.classList.remove('nho'); kh.classList.toggle('thap', h <= 500);
    san.style.transform = `translate(${(w - 1280 * k) / 2}px,${ty}px) scale(${k})`;
    kh.style.setProperty('--cat', (-ty / k) + 'px');     // phần bị xén phía trên, để thanh tab trong nơi chốn không khuất
    U.k = k; U.kui = 1;
    kh.style.setProperty('--nk', Math.max(1, 0.95 / k).toFixed(2));     // chữ trên cảnh phóng ngược để còn đọc được trên điện thoại
  }
  // A2: chấm số người trên nhà: viền đỏ = trong đó có người thù mình, xanh = có người quen (số tạm; đỏ thắng)
  const QUEN = 20, THU = 50;
  function vienSo() {
    if (typeof S === 'undefined' || !window.NenAPI) return;
    U.el.canh.querySelectorAll('.u-loc[data-dd]').forEach(b => {
      const i = b.querySelector('.bg'); if (!i) return;
      const ds = NenAPI.npcAt(b.dataset.dd), qh = ds.some(p => (p.th || 0) >= THU) ? 'thu' : ds.some(p => (p.hc || 0) >= QUEN) ? 'quen' : '';
      if (b.dataset.qh !== qh) b.dataset.qh = qh;
    });
  }
  new MutationObserver(vienSo).observe(U.el.canh, { childList: true, subtree: true });
  // A4: ô trang bị có icon (trống thì icon mờ)
  const O_TB = [[/^Vũ khí/, 'kiem'], [/^Thú cưỡi/, 'ngua'], [/^Nhẫn/, 'nhan'], [/^Pháp bảo/, 'phap_bao'], [/^◆ Bạc/, 'bac']];
  new MutationObserver(() => kh.querySelectorAll('#u-ngan .qty:not([data-o])').forEach(d => {
    const t = d.textContent.trim(), m = O_TB.find(x => x[0].test(t));
    d.dataset.o = m ? m[1] : ''; if (m) d.title = t; if (m && /—|trống|mở ở/.test(t)) d.classList.add('gd-trong');
  })).observe(kh, { childList: true, subtree: true });
  let hen = 0, cuoi = '';
  const nk = U.el.nk;
  new MutationObserver(() => {
    if (nk.textContent === cuoi) return; cuoi = nk.textContent;
    nk.classList.remove('gd-mo'); clearTimeout(hen); hen = setTimeout(() => nk.classList.add('gd-mo'), 6000);
  }).observe(nk, { childList: true });
  addEventListener('resize', fit); fit();     // đăng ký sau khung.js nên chạy sau, đè lại
  const trai = E('gd-trai'), phai = E('gd-phai'), chi = E('gd-chi');
  const sang = document.createElement('div'); sang.id = 'gd-sang'; kh.appendChild(sang);      // một dòng: tháng, năm + nút nhỏ
  const nut = (k, ic, ten) => `<button data-u="${k}" title="${ten}"><img src="xem/truyen/ic_${ic}.webp" alt="" draggable="false"><em>${ten}</em></button>`;
  // cột trái, dưới nhật ký: «Hệ thống» (Thiên cơ, Mô phỏng) rồi «Tuỳ chọn». Túi đồ, hồ sơ: chạm chân dung.
  trai.innerHTML = nut('ht', 'thien_co', 'Hệ thống') + nut('menu', 'cai_dat', 'Tuỳ chọn');
  const noi = E('gd-noi');     // tên nơi đang đứng, góc trái dưới
  trai.onclick = phai.onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return;
    U.mo(b.dataset.u === 'ht' ? 'so' : b.dataset.u); ve(); };
  const tenNoi = () => { const k = ddKhu(), d = S.dd !== 'hub' && k && k.dia_diem.find(x => x.id === S.dd); return d ? d.ten : (NODE[S.node] || {}).ten || ''; };
  sang.onclick = e => { if (e.target.closest('button') && !S.dang) NUTHD.sangThang(); };
  chi.onclick = () => U.mo('hs');
  let matCu = null;
  chi.innerHTML = '<svg class="nen" aria-hidden="true"></svg><div class="mat"></div><div class="so"></div>';
  const nen = chi.querySelector('.nen'), matEl = chi.querySelector('.mat'), soEl = chi.querySelector('.so');
  // khung nền góc phải dưới: ôm dòng bạc + tháng và ba thanh, vươn lên sau lưng nhân vật (người ở lớp trên khung)
  function veKhung() {
    const K = kh.getBoundingClientRect(), C = chi.getBoundingClientRect(), M = matEl.getBoundingClientRect(), B = soEl.getBoundingClientRect(), L = sang.getBoundingClientRect();
    if (!C.width || !B.width) return;
    const coLich = L.width > 0, x0 = Math.min(B.left, coLich ? L.left : B.left) - 20, yL = (coLich ? L.top : B.top) - 6, yT = M.top + M.height * .2;
    const w = K.right - x0, h = K.bottom - yT, t = yL - yT, a = Math.max(60, M.left + M.width * .08 - x0), b = Math.max(a + 30, M.left + M.width * .46 - x0);
    const vien = `M1 ${h} L13 ${t + 12} Q16 ${t} 30 ${t} L${a} ${t} C${a + (b - a) * .7} ${t} ${a + (b - a) * .35} 2 ${b} 2 L${w} 2`, yG = coLich ? L.bottom + 1 - yT : 0;
    nen.style.cssText = `left:${x0 - C.left}px;top:${yT - C.top}px;width:${w}px;height:${h}px`;
    nen.setAttribute('viewBox', `0 0 ${w} ${h}`);
    nen.innerHTML = `<defs><pattern id="gdVan" width="34" height="20" patternUnits="userSpaceOnUse"><path d="M0 20a8.5 8.5 0 0 1 17 0M17 20a8.5 8.5 0 0 1 17 0M4 20a4.5 4.5 0 0 1 9 0M21 20a4.5 4.5 0 0 1 9 0M-8.5 10a8.5 8.5 0 0 1 17 0a8.5 8.5 0 0 1 17 0a8.5 8.5 0 0 1 17 0" fill="none" stroke="#8a6416" stroke-width=".9" opacity=".34"/></pattern>
      <linearGradient id="gdVang" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e3a4"/><stop offset="1" stop-color="#d9b45a"/></linearGradient></defs>
      <path d="${vien} L${w} ${h} Z" fill="url(#gdVang)"/><path d="${vien} L${w} ${h} Z" fill="url(#gdVan)"/>
      <path d="${vien}" fill="none" stroke="#4a3412" stroke-width="2"/><path d="${vien}" fill="none" stroke="#fff6d2" stroke-width="1" transform="translate(1.5 3.5)"/>` +
      (coLich ? `<path d="M22 ${yG} L${Math.max(40, M.left + M.width * .2 - x0)} ${yG}" stroke="#4a3412" stroke-width="1" opacity=".55"/>` : '');
  }
  if (typeof ResizeObserver !== 'undefined') { const q = new ResizeObserver(() => veKhung()); [kh, soEl, sang, matEl].forEach(e => q.observe(e)); }
  const thanh = (ic, con, toi, mau, ten) => `<span class="cs" title="${ten}"><span class="cot"><s><img src="xem/truyen/ic_${ic}.webp" alt="">${Math.round(con)}/${Math.round(toi)}</s><span class="th"><i style="width:${Math.max(0, Math.min(100, 100 * con / toi))}%;background:${mau}"></i></span></span></span>`;
  function ve() {
    if (typeof S === 'undefined' || !S || !S.hero) return;
    const hp = S.hp / mx('khi_huyet');
    soEl.innerHTML = thanh('khi_huyet', S.hp, mx('khi_huyet'), hp < .35 ? '#c0291a' : '#a8402c', 'Khí huyết') + thanh('noi_luc', S.nc, mx('noi_cong'), '#3f7fb8', 'Nội lực') + thanh('tinh_luc', S.tam, mx('tam_luc'), '#a8741c', 'Tâm lực');
    const mat = window.cdFull ? (window.Ghep2 ? cdFull(S.hero).replace('data-k="full"', document.documentElement.classList.contains('qc') ? 'data-k="full"' : 'data-k="than"') : cdFull(S.hero)) : '';
    const dau = mat + (window.Ghep2 ? JSON.stringify(Ghep2.chon(S.hero)) : ''); if (dau !== matCu) { matCu = dau; matEl.innerHTML = mat; }     // chân dung chỉ dựng lại khi đổi người, đỡ nháy
    const tn = tenNoi(); if (noi.textContent !== tn) noi.textContent = tn;
    const lich = `<em class="bac"><img src="xem/truyen/ic_bac.webp" alt="">${S.bac}</em><span>${TH.tenLich().replace(/Năm (\d+) · tháng (\d+)/, 'Tháng $2 năm $1').replace(/\s*\(.*?\)/, '')}</span><button${S.dang ? ' disabled' : ''}>Sang tháng</button>`;
    if (sang.innerHTML !== lich) sang.innerHTML = lich;
    phai.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.u === U.st.ngan));
    veKhung();
    
  }
  const ve0 = U.ve; U.ve = function () { ve0.apply(this, arguments); try { ve(); } catch (e) { console.error('gd', e); } };
  const top0 = U.veTop; U.veTop = function () { top0.apply(this, arguments); ve(); };
})();
