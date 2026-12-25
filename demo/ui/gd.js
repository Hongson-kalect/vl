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
    if (b.dataset.u !== 'ht') { U.mo(b.dataset.u); ve(); return; }
    U.canh.pop(0, 0, 'Hệ thống', [{ label: 'Thiên cơ', tip: 'Sổ thiên cơ: tin tức, việc đang chờ', run: () => { U.mo('so'); ve(); } }, { label: 'Mô phỏng', tip: 'Thử trước một quãng đời', run: () => { U.mo('mp'); ve(); } }], b); };
  const tenNoi = () => { const k = ddKhu(), d = S.dd !== 'hub' && k && k.dia_diem.find(x => x.id === S.dd); return d ? d.ten : (NODE[S.node] || {}).ten || ''; };
  sang.onclick = e => { if (e.target.closest('button') && !S.dang) nghi(1); };
  chi.onclick = () => U.mo('hs');
  let matCu = null;
  chi.innerHTML = '<div class="mat"></div><div class="so"></div>';
  const thanh = (ic, con, toi, mau, ten) => `<span class="cs" title="${ten}"><img src="xem/truyen/ic_${ic}.webp" alt=""><span class="cot"><s>${Math.round(con)}/${Math.round(toi)}</s><span class="th"><i style="width:${Math.max(0, Math.min(100, 100 * con / toi))}%;background:${mau}"></i></span></span></span>`;
  function ve() {
    if (typeof S === 'undefined' || !S || !S.hero) return;
    const hp = S.hp / mx('khi_huyet');
    chi.lastChild.innerHTML = thanh('khi_huyet', S.hp, mx('khi_huyet'), hp < .35 ? '#c0291a' : '#a8402c', 'Khí huyết') + thanh('tinh_luc', S.tam, mx('tam_luc'), '#b98a2c', 'Tinh lực') + `<span class="bac"><img src="xem/truyen/ic_bac.webp" alt="">${S.bac}</span>`;
    const mat = window.cdFull ? (window.Ghep2 ? cdFull(S.hero).replace('data-k="full"', 'data-k="than"') : cdFull(S.hero)) : '';
    if (mat !== matCu) { matCu = mat; chi.firstChild.innerHTML = mat; }     // chân dung chỉ dựng lại khi đổi người, đỡ nháy
    const tn = tenNoi(); if (noi.textContent !== tn) noi.textContent = tn;
    const lich = `<span>${TH.tenLich().replace(/Năm (\d+) · tháng (\d+)/, 'Tháng $2 năm $1')}</span><button${S.dang ? ' disabled' : ''}>Sang tháng</button>`;
    if (sang.innerHTML !== lich) sang.innerHTML = lich;
    phai.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.u === U.st.ngan));
    
  }
  const ve0 = U.ve; U.ve = function () { ve0.apply(this, arguments); try { ve(); } catch (e) { console.error('gd', e); } };
  const top0 = U.veTop; U.veTop = function () { top0.apply(this, arguments); ve(); };
})();
