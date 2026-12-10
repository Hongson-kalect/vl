// Thanh tiến trình (tua, kéo mốc đổi thời gian) và tab bên phải (khung của một động tác, dáng yêu thích) cho trang chỉnh xương.
// Dùng SUA.api của xuong2_sua.js.
(() => {
  const A = SUA.api;
  const el = (tag, thuoc, ...con) => { const e = Object.assign(document.createElement(tag), thuoc); e.append(...con); return e; };
  const nut = (chu, f, lop, goiY) => el('button', { textContent: chu, onclick: f, className: lop || '', title: goiY || '' });
  document.head.append(el('style', { textContent: `
    #san { width: min(100%, 1100px, calc((100vh - 96px) * 11 / 7)); }
    #tiendo { position: sticky; bottom: 0; z-index: 5; background: #ded4bd; border-top: 1px solid #7a6a52; padding: 6px 10px; display: flex; gap: 8px; align-items: center; }
    #tiendo[hidden], #bangphai[hidden] { display: none; }
    #tiendo .ranh { position: relative; flex: 1; margin: 0 10px; height: 40px; touch-action: none; cursor: pointer; user-select: none; }
    #tiendo .day { position: absolute; left: 0; right: 0; top: 18px; height: 5px; background: #bfae8b; border-radius: 3px; }
    #tiendo .moc { position: absolute; top: 6px; width: 16px; height: 28px; margin-left: -8px; background: #f6f1e4; border: 1px solid #7a6a52; border-radius: 4px; font: 10px/28px system-ui; text-align: center; cursor: ew-resize; }
    #tiendo .moc.on { background: #3d3227; color: #f6f1e4; }
    #tiendo .dau { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: #c0261a; pointer-events: none; }
    #tiendo .gio { min-width: 150px; font-variant-numeric: tabular-nums; }
    body.coBang { padding-right: 270px; }
    #bangphai { position: fixed; right: 0; top: 0; bottom: 0; width: 262px; z-index: 6; background: #f1ead9; border-left: 1px solid #7a6a52; display: flex; flex-direction: column; gap: 6px; padding: 8px 6px; box-sizing: border-box; }
    #bangphai select { width: 100%; font: inherit; }
    #bangphai button { padding: 2px 7px; }
    #bangphai canvas { background: #e9e2d1; border-radius: 5px; display: block; }
    #bangphai .o { align-self: center; cursor: grab; }
    #bangphai .ds { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 5px; }
    #bangphai .the { display: flex; gap: 6px; align-items: center; border: 1px solid #bfae8b; border-radius: 6px; padding: 3px; cursor: grab; }
    #bangphai .the.on { border-color: #3d3227; border-width: 2px; }
    #bangphai .the > div { display: flex; flex-direction: column; gap: 3px; align-items: flex-start; font-size: 12px; }
  ` }));

  // ---------- thanh tiến trình
  const nutPhat = nut('▶', () => A.phat(), '', 'chạy / tạm dừng (phím cách)');
  const ranh = el('div', { className: 'ranh' }), chuGio = el('span', { className: 'gio' });
  const nutViTri = nut('📍 vị trí', () => { A.datViTri(!A.theoViTri()); nutViTri.classList.toggle('on', A.theoViTri()); }, 'on', 'bật: xem thử có đi theo vị trí từng khung; tắt: đứng tại chỗ');
  const td = el('div', { id: 'tiendo', hidden: true }, nutPhat, nutViTri, ranh, chuGio);
  document.getElementById('san').after(td);
  let dauChay, dai = 1, keo = null;
  const phan = t => (t / dai * 100) + '%';
  function veRanh() {
    if (!A.coMoc()) { ranh.replaceChildren(); return; }
    const k = A.moc();
    if (!keo) dai = k[k.length - 1][0] || 1;
    dauChay = el('div', { className: 'dau' });
    ranh.replaceChildren(el('div', { className: 'day' }), ...k.map((m, n) => {
      const l = m[3] || {};
      const e = el('div', { className: 'moc' + (n === A.i() && A.luc() === null ? ' on' : ''), textContent: n + 1, title: m[0].toFixed(2) + 's' + (l.ref ? ' · bản sao liên kết' : l.goc ? ' · đã tách riêng' : l.id ? ' · bản chính' : '') });
      if (l.ref) e.style.borderBottom = '4px solid #1f5fa8'; else if (l.goc) e.style.borderBottom = '3px dashed #1f5fa8'; else if (l.id) e.style.borderBottom = '4px solid #b8860b';
      e.style.left = phan(m[0]); e.dataset.n = n;
      return e;
    }), dauChay);
  }
  const gioTai = e => { const r = ranh.getBoundingClientRect(); return Math.max(0, (e.clientX - r.left) / r.width * dai); };
  ranh.addEventListener('pointerdown', e => {
    if (!A.coMoc()) return;
    ranh.setPointerCapture(e.pointerId);
    const n = e.target.dataset.n;
    if (n === undefined) { keo = { tua: true }; A.xem(Math.min(dai, gioTai(e))); veRanh(); return; }
    keo = { n: +n, x: e.clientX, doi: false };
  });
  ranh.addEventListener('pointermove', e => {
    if (!keo) return;
    if (keo.tua) { A.xem(Math.min(dai, gioTai(e))); return; }
    if (!keo.doi && Math.abs(e.clientX - keo.x) < 4) return;
    if (!keo.doi) { if (!A.batDauDoiGio(keo.n)) return; keo.doi = true; }
    A.doiGio(keo.n, gioTai(e), e.shiftKey); veRanh();
  });
  const tha = () => {
    if (!keo) return;
    const k = keo; keo = null;
    if (k.tua) return;
    if (k.doi) A.xongDoiGio(); else A.chonMoc(k.n);
  };
  ranh.addEventListener('pointerup', tha); ranh.addEventListener('pointercancel', tha);

  // ---------- vẽ hình nhỏ: nhân vật riêng trên canvas ẩn, không đụng sân chính
  const cAn = el('canvas', { width: 580, height: 560 });
  const veAn = Ve(cAn), VIEW = { s: .44, ox: 290 - 670 * .44, oy: 540 - DAT * .44 };
  let NV2 = null;
  function hinh(c, p, lop, kiem, trai, quang, vk) {        // quang = [thấp, cao] vị trí: vẽ đúng chỗ đứng, thu nhỏ cho vừa quãng đi
    if (!NV2) return;
    NV2.vuKhi = vk;
    const q = { ...p, gx: quang ? p.gx : 0, gy: Math.max(p.gy || 0, -140) }, S = NV2.tinh(q, 0);
    S.lop = lop || {};
    const s = quang ? Math.min(VIEW.s, 580 / (quang[1] - quang[0] + 1100)) : VIEW.s, giua = 670 + (quang ? (quang[0] + quang[1]) / 2 : 0);
    veAn.bat(trai ? { s, ox: 290 + giua * s, oy: 540 - DAT * s, lat: true } : { s, ox: 290 - giua * s, oy: 540 - DAT * s });
    NV2.ve(S, { kiem });
    const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(cAn, 0, 0, c.width, c.height);
  }
  const khung = (rong, thuoc) => el('canvas', { width: rong, height: Math.round(rong * 560 / 580), ...thuoc });

  // ---------- tab bên phải
  let tab = 'dong', xemTen = 'dam_kiem', xemT = 0, xemChay = true;
  const oXem = khung(220, { className: 'o', draggable: true, title: 'kéo sang sân hoặc thanh tiến trình để chèn dáng đang hiện' });
  const nutXem = nut('⏸', () => { xemChay = !xemChay; nutXem.textContent = xemChay ? '⏸' : '▶'; });
  const truot = el('input', { type: 'range', min: 0, max: 1, step: .001, value: 0, style: 'flex:1' });
  truot.oninput = () => { xemChay = false; nutXem.textContent = '▶'; xemT = +truot.value * daiXem(); };
  const lat = el('input', { type: 'checkbox' }), viTri = el('input', { type: 'checkbox' });
  lat.onchange = () => veDs();
  const chonDong = el('select', {}); chonDong.onchange = () => { xemTen = chonDong.value; xemT = 0; veDs(); };
  const ds = el('div', { className: 'ds' }), tren = el('div', {});
  const bp = el('div', { id: 'bangphai', hidden: true }, tren, ds);
  document.body.append(bp);
  const daiXem = () => dai_dong(xemTen) || 1;
  const cuaXem = () => ({ p: tai(xemTen, xemT), lop: lopTai(xemTen, xemT), tu: DONG[xemTen].ten + ' ' + xemT.toFixed(2) + 's' });
  const keoDuoc = (e, lay) => {
    e.draggable = true;
    e.addEventListener('dragstart', ev => { ev.dataTransfer.setData('text/x-dang', JSON.stringify(lay())); ev.dataTransfer.effectAllowed = 'copy'; });
  };
  keoDuoc(oXem, cuaXem);
  for (const dich of [document.getElementById('san'), td]) {
    dich.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('text/x-dang')) e.preventDefault(); });
    dich.addEventListener('drop', e => { const d = e.dataTransfer.getData('text/x-dang'); if (!d) return; e.preventDefault(); A.chen(JSON.parse(d)); });
  }

  function the(dang, tieuDe, nutThem, chon, trai, kiem, vk) {
    const c = khung(122);
    hinh(c, dang.p, dang.lop, kiem, trai, null, vk);
    const e = el('div', { className: 'the' + (chon ? ' on' : '') }, c, el('div', {}, el('b', { textContent: tieuDe }), ...nutThem));
    keoDuoc(e, () => dang);
    return e;
  }
  function veDs() {
    const cuon = ds.scrollTop;
    tren.replaceChildren(el('div', { style: 'display:flex;gap:4px;margin-bottom:6px' },
      nut('Khung động tác', () => { tab = 'dong'; veDs(); }, tab === 'dong' ? 'on' : ''), nut('★ Dáng thích (' + A.thich().length + ')', () => { tab = 'thich'; veDs(); }, tab === 'thich' ? 'on' : '')));
    if (tab === 'dong') {
      if (!DONG[xemTen]) xemTen = 'chem';
      chonDong.replaceChildren(...Object.keys(DONG).map(k => new Option((DONG[k].the ? 'Thế: ' : '') + DONG[k].ten, k)));
      chonDong.value = xemTen;
      tren.append(chonDong, el('div', { style: 'text-align:center;margin:4px 0' }, oXem),
        el('div', { style: 'display:flex;gap:4px;align-items:center' }, nutXem, truot),
        el('div', { style: 'display:flex;gap:6px;align-items:center;margin-top:4px;font-size:12px;flex-wrap:wrap' }, el('label', {}, lat, ' quay trái'), el('label', {}, viTri, ' 📍 vị trí'), nut('＋ chèn dáng này', () => A.chen(cuaXem())), nut('✎ mở', () => A.mo(xemTen))));
      const D = DONG[xemTen], kiem = !D.tay_khong;
      ds.replaceChildren(...D.k.map((m, n) => {
        const g = m[3] && m[3].ref && timNguon(m[3].ref);
        const dang = { p: khoa(m[1]), lop: m[3] || {}, tu: D.ten + '-' + (n + 1), nguon: [xemTen, n] };
        return the(dang, 'Mốc ' + (n + 1) + ' · ' + m[0].toFixed(2) + 's', [
          ...(g ? [el('i', { textContent: '🔗 ' + g.chu })] : []),
          nut('＋ chèn', () => A.chen(dang), '', 'thêm khung mới sau khung đang chọn'),
          nut('⇩ dán vào', () => A.dan(dang), '', 'ghi đè khung đang chọn; đang chọn một xương thì chỉ dán phần đó'),
          nut('★ chép', () => A.themThich(dang))], false, lat.checked, kiem, D.vk);
      }));
    } else {
      const L = A.thich();
      ds.replaceChildren(...(L.length ? L.map((d, n) => the(d, d.ten, [
        nut('＋ chèn', () => A.chen(d)), nut('⇩ dán vào', () => A.dan(d)),
        el('span', {}, nut('đổi tên', () => A.doiTenThich(n)), ' ', nut('🗑', () => A.xoaThich(n)))], false, false, true))
        : [el('p', { textContent: 'Chưa có. Bấm "★ thích dáng này" ở khung đang sửa, hoặc "★ thích" ở một khung bên tab kia. Nhớ "Lưu & áp dụng" để giữ trong dự án.' })]));
    }
    ds.scrollTop = cuon;
  }

  let moRoi = innerWidth > 1000;
  const nutBang = nut('📚 Khung & dáng', () => { moRoi = !moRoi; });
  document.getElementById('thanh').prepend(nutBang);
  window.khiSua = () => { veRanh(); if (!bp.hidden) veDs(); };

  addEventListener('keydown', e => {
    if (e.code !== 'Space' || !SUA.dangBat() || /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(e.target.tagName)) return;
    e.preventDefault(); A.phat();
  });

  let truocDo = 0;
  function vong(luc) {
    const dt = Math.min(.05, (luc - truocDo) / 1000 || 0); truocDo = luc;
    const bat = SUA.dangBat();
    td.hidden = !bat || !A.coMoc();
    if (bp.hidden === moRoi) { bp.hidden = !moRoi; document.body.classList.toggle('coBang', moRoi); nutBang.classList.toggle('on', moRoi); if (moRoi) veDs(); }
    if (!td.hidden) {
      const t = A.luc() ?? A.moc()[A.i()][0];
      if (dauChay) dauChay.style.left = phan(Math.min(t, dai));
      nutPhat.textContent = A.chay() ? '⏸' : '▶';
      chuGio.textContent = t.toFixed(2) + ' / ' + dai.toFixed(2) + 's' + (A.luc() === null ? ' · sửa mốc ' + (A.i() + 1) : ' · đang xem');
    }
    if (!bp.hidden && tab === 'dong' && DONG[xemTen]) {
      if (xemChay) { xemT = (xemT + dt) % (daiXem() + (DONG[xemTen].lap ? 0 : .35)); truot.value = Math.min(1, xemT / daiXem()); }
      const D = DONG[xemTen], luc_ = Math.min(xemT, daiXem()), p = { ...tai(xemTen, luc_) };
      let quang = null;
      if (viTri.checked) {                                   // đi tại chỗ (vị trí bằng nhau) thì đi theo tốc độ
        const deu = D.lap && !quangVong(D) ? tocVong(D) : 0, cho = D.k.map(m => (m[1].gx || 0) + deu * m[0]);
        p.gx += deu * luc_; quang = [Math.min(0, ...cho), Math.max(0, ...cho)];
      }
      hinh(oXem, p, lopTai(xemTen, luc_), !D.tay_khong, lat.checked, quang, D.vk);
    }
    requestAnimationFrame(vong);
  }
  taoNhanVat(veAn).then(n => { NV2 = n; if (!bp.hidden) veDs(); requestAnimationFrame(vong); });
})();
