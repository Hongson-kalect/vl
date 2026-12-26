/* Màn xem người khác (bố cục theo lối game võ hiệp: dải người ở trên, mục bên trái, chân dung lớn, bảng thông tin,
   nút «Thuộc tính» ẩn phần chi tiết). Chỉ đọc: hiện đúng những gì người chơi ĐÃ BIẾT (STY, TCG), không lộ thêm. */
(function () {
  'use strict';
  const U = window.UI;
  if (!window.UI_MOI || !U || !document.documentElement.classList.contains('gd') || !U.el.khung.appendChild) return;
  const esc = U.esc, el = document.createElement('div'); el.id = 'u-nguoi'; U.el.khung.appendChild(el);
  const XN = window.XEMNG = { id: null, muc: 'tt', ct: false };
  const TAB = [['tt', 'Thông tin'], ['cp', 'Công pháp'], ['qh', 'Quan hệ']];
  const tuoi = t => ({ lao: 'Già', lon: 'Trưởng thành', tre: 'Trẻ' }[t] || '');
  const coMat = o => !o.chet && !(window.TGO && (DIO.ngoai() ? !TGO.gapDuoc(o) : TGO.vang(o)));
  const cungCho = p => NPCS.filter(o => o && o.node === p.node && coMat(o) && npcLoc(o) === npcLoc(p));
  const hinh = (p, k) => { if (!window.cdFull) return ''; const h = cdFull(p); return window.Ghep2 ? h.replace('data-k="full"', `data-k="${k}"`) : h; };
  const hc = p => (p.vo ? 0 : hcEff(p));
  const vien = p => (p.vo ? '' : (p.th || 0) >= 50 ? 'thu' : (p.hc || 0) >= 20 ? 'quen' : '');
  const biet = p => (window.STY ? STY.ve(p) : { cg: null, cp: [] });
  const hang = (a, b) => `<div class="xn-h"><em>${a}</em><span>${b}</span></div>`;
  // chữ cảnh giới / công pháp lấy từ sổ tay: «chưa rõ» khi chưa biết
  function soTay(p, nguon) {
    const d = document.createElement('div'); d.innerHTML = window.STY && !p.vo ? STY.dongNguoi(p, nguon) : '';
    const s = d.textContent, i = s.indexOf(' · ');
    const bo = x => x.replace(/^[^:]*:\s*/, '') || 'chưa rõ';
    return i < 0 ? ['chưa rõ', 'chưa rõ'] : [bo(s.slice(0, i)), bo(s.slice(i + 3))];
  }
  const the = p => (window.TCG && !p.vo ? TCG.htmlThay(p, esc) : '') || '<span class="tag">chưa rõ</span>';
  // cột phải (mẫu người dùng gửi): cải mệnh, đồ đang đeo chỉ hiện khi đủ quen hoặc đã giao đấu (luật PBN.biet); trạng thái nhìn ra được thì hiện
  const biCm = p => !!(window.PBN && PBN.biet(p));
  const o = (chu, mau, y) => `<li class="${mau}"><b>${esc(chu)}</b>${y ? `<small>${esc(y)}</small>` : ''}</li>`;
  function trangThai(p) {
    const t = k => window.LOI.t('xn.' + k[0], k[1]), pt = h => Math.round((h - 1) * 100), R = [];
    const hsT = window.ATG && ATG.hsThuong ? ATG.hsThuong(p) : 1, tt = (window.NHQ && NHQ.CF.tt) || {};
    if (p.nang) R.push(o(t(['trong_thuong', { p: pt(hsT) }]), 'xau'));
    else if (p.bt > 0) R.push(o(t(['bi_thuong', { p: pt(hsT), n: Math.ceil(p.bt) }]), 'xau'));
    if (p.tt === 'benh') R.push(o(t(['benh', { p: pt(tt.benh || 1) }]), 'xau'));
    if (p.tt === 'sung') R.push(o(t(['sung', { p: pt(tt.sung || 1) }]), 'tot'));
    if (p.nhin && window.SK) R.push(o(t(['doi', { p: pt(SK.hsTran(p)) }]), 'xau'));
    if (biCm(p) && window.DAN && DAN.hsTran && DAN.hsTran(p) !== 1) R.push(o(t(['dan', { p: pt(DAN.hsTran(p)) }]), 'tot'));
    return R;
  }
  function van(p) {
    const t = k => window.LOI.t('xn.' + k), muc = (dau, ds, trong) => `<h4>${t(dau)}</h4>` + (ds.length ? `<ul>${ds.join('')}</ul>` : `<p class="m">${t(trong)}</p>`);
    const biet = biCm(p), cm = biet && window.CMN ? CMN.ds(p).map(x => o(CM.ten(x.ma), 'b' + x.bac, CM.moTa(x.ma, x.bac, x.r))) : [];
    const deo = biet && window.PBN ? PBN.ds(p).map(e => o(e.ten, 'do', window.HTR ? HTR.TEN_MAU[e.mau] : '')) : [];
    return muc('tt', trangThai(p), 'tt_khong') + muc('cm', cm, biet ? 'cm_khong' : 'cm_an') + (deo.length ? muc('deo', deo, 'cm_khong') : '');
  }
  function giua(p) {
    const [cg, cp] = soTay(p);
    if (XN.muc === 'cp') { const x = biet(p); return `<h4>Công pháp đã biết</h4>${x.cp.length ? soTay(p, true)[1].split(', ').map(s => hang('•', esc(s))).join('') : '<p class="m">Chưa biết họ học gì. Quen thân, dò hỏi hoặc giao đấu thì biết.</p>'}`; }
    if (XN.muc === 'qh') {
      const ds = NPCS.filter(o => o && !o.vo && !o.chet && o.id !== p.id && o.node === p.node && relOf(p, o) !== 'xa_la');
      return `<h4>Quan hệ quanh đây</h4>${ds.length ? ds.map(o => hang(esc(REL_T[relOf(p, o)]), `<button data-xn="${o.id}">${esc(o.ten)}</button>`)).join('') : '<p class="m">Không thấy quen ai ở đây.</p>'}`;
    }
    const td = TD[thaiDo(p)];
    const boCm = window.PBN && PBN.htmlThe ? the(p).replace(PBN.htmlThe(p, esc), '') : the(p);   // cải mệnh đã có cột riêng
    return `<div class="xn-the">${boCm}</div>` + hang('Tên', esc(p.ten)) + hang('Giới tính', p.gioi === 'nu' ? 'Nữ' : 'Nam') + (tuoi(p.tuoi) ? hang('Tuổi', tuoi(p.tuoi)) : '') +
      hang('Thế lực', p.k ? esc(FACT(p.k)) : 'Không') + hang('Thân phận', esc(p.cv || 'Người qua đường')) + (p.vo ? '' : hang('Cảnh giới', esc(cg)) + hang('Thái độ', esc(td[0])));
  }
  function thuocTinh(p) {
    const [cg, cp] = soTay(p, true), d = document.createElement('div'); d.innerHTML = the(p);
    const them = [...d.querySelectorAll('[title]')].map(e => e.title).filter(Boolean)[0];
    return `<div class="xn-pop"><div class="xn-hop"><h4>Thuộc tính: ${esc(p.ten)}</h4>` + (p.vo ? '<p class="m">Người buôn: không dính nhân quả.</p>' :
      hang('Hảo cảm', hc(p)) + hang('Thù', Math.round(p.th || 0)) + hang('Cảnh giới', esc(cg)) + hang('Công pháp', esc(cp)) + hang('Thương tích', p.bt ? `bị thương ${p.bt} tháng` : 'không') +
      hang('Nhận ra bạn', nhanRaNpc(p) ? 'có' : 'chưa') + `<div class="xn-the">${d.innerHTML}</div>` + (them ? `<p class="m">${esc(them)}</p>` : '')) +
      `<button data-ct="0" class="xn-nut">Đóng</button></div></div>`;
  }
  XN.ve = () => {
    const p = XN.id === null ? null : NPCS[XN.id];
    if (!p || p.chet || typeof S === 'undefined' || p.node !== S.node || S.dang) { XN.id = null; el.classList.remove('mo'); el.innerHTML = ''; return; }
    const ds = cungCho(p); if (!ds.includes(p)) ds.unshift(p);
    const n = Math.max(-100, Math.min(100, hc(p)));
    el.innerHTML = `<button class="xn-x" data-dong="1" aria-label="Đóng">✕</button>
      <div class="xn-dai">${ds.slice(0, 14).map(o => `<button data-xn="${o.id}" class="${o === p ? 'on' : ''} ${vien(o)}"><span class="cd">${hinh(o, 'bust')}</span><b>${esc(o.ten)}</b></button>`).join('')}</div>
      <div class="xn-than"><nav>${TAB.map(t => `<button data-muc="${t[0]}" class="${t[0] === XN.muc ? 'on' : ''}">${t[1]}</button>`).join('')}</nav>
        <div class="xn-hinh"><div class="xn-khung" style="background-image:url(xem/truyen/nen_${/^T[12]$/.test(NODE[p.node].tier) ? 'thanh' : 'thon'}_pho.webp)"><span class="cd">${hinh(p, 'toan')}</span></div>${p.vo ? '' : `<div class="xn-hc" title="Hảo cảm"><i style="${n < 0 ? `right:50%;width:${-n / 2}%;background:#c0392b` : `left:50%;width:${n / 2}%;background:#5a9a4a`}"></i></div><small>Hảo cảm ${n}</small>`}<button data-tt="1" class="xn-nut">Tương tác</button></div>
        <div class="xn-tin">${giua(p)}</div>${p.vo ? '' : `<div class="xn-van">${van(p)}</div>`}</div>
      <div class="xn-chan"><button data-ct="1" class="xn-nut">Thuộc tính</button></div>` + (XN.ct ? thuocTinh(p) : '');
    el.classList.add('mo');
  };
  XN.mo = id => { XN.id = id; XN.muc = 'tt'; XN.ct = false; XN.ve(); };
  XN.dong = () => { XN.id = null; XN.ve(); };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) { if (e.target.classList.contains('xn-pop')) { XN.ct = false; XN.ve(); } return; }
    if (b.dataset.dong) XN.dong();
    else if (b.dataset.xn !== undefined) { XN.id = +b.dataset.xn; XN.ct = false; XN.ve(); }
    else if (b.dataset.muc) { XN.muc = b.dataset.muc; XN.ve(); }
    else if (b.dataset.ct !== undefined) { XN.ct = b.dataset.ct === '1'; XN.ve(); }
    else if (b.dataset.tt) { if (window.NOIGD && document.documentElement.classList.contains('gd')) return NOIGD.menu(XN.id); const id = XN.id; XN.dong(); if (S.npc !== id) (window.GDPHO && GDPHO.gap ? GDPHO.gap : U.canh.noi)(id); }
  };
  addEventListener('keydown', e => { if (e.key === 'Escape' && XN.id !== null) { e.stopImmediatePropagation(); if (XN.ct) { XN.ct = false; XN.ve(); } else XN.dong(); } }, true);
  // nút «Xem» cạnh tên trong hộp thoại (kẻ bịt mặt thì không)
  new MutationObserver(() => {
    const d = U.el.hoi.querySelector('.hop .dau'); if (!d || d.querySelector('[data-xem]') || S.npc === null || S.npc === undefined || (S.ay && S.ay.an && S.ay.npc === S.npc)) return;
    const b = document.createElement('button'); b.className = 'u-btn'; b.dataset.xem = '1'; b.textContent = 'Xem'; b.onclick = () => XN.mo(S.npc); d.appendChild(b);
  }).observe(U.el.hoi, { childList: true, subtree: true });
  const ve0 = U.ve; U.ve = function () { ve0.apply(this, arguments); if (XN.id !== null) XN.ve(); };
})();
