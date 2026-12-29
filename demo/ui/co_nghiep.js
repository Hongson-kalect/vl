/* Màn «Cơ nghiệp» (U6, người dùng duyệt 2026-12-28): khuôn chung cho công trình ở nhà. Bước 1: vườn dược.
   Nút việc lấy nguyên từ NHA.html() nên giá, điều kiện, cách chạy giữ đúng như mã vườn; màn này chỉ xếp lại.
   Kế hoạch các bước: docs/superpowers/plans/2026-12-28-co-nghiep.md */
(function () {
  'use strict';
  const U = window.UI;
  if (!window.UI_MOI || !U || !window.NHA || !window.VUON || typeof DD_ACT === 'undefined' || !document.documentElement.classList.contains('gd') || /[?&]bot=/.test(location.search)) return;
  const V = window.VUON, CF = V.CF, t = (k, b) => LOI.t('cn.' + k, b);
  const HE = { vo: 'Vô', moc: 'Mộc', hoa: 'Hỏa', tho: 'Thổ', kim: 'Kim', thuy: 'Thủy' };
  let man = null;
  const dong = () => { if (man) { man.remove(); man = null; } };
  const nha = () => { const h = S.gd && S.gd.nha && S.gd.nha[S.nhaO]; return h && S.node === h.nut && h.ct && h.ct.vuon ? h : null; };
  const nutGoc = () => { const d = document.createElement('div'); d.innerHTML = NHA.html(); const m = new Map(); d.querySelectorAll('[data-nha]').forEach(b => m.set(b.dataset.nha, b)); return m; };
  const dsVat = o => Object.entries(o || {}).map(([id, n]) => `${TN.nl[id].t} ×${slMon(TN.nl[id].t, n)}`).join(', ');
  const dong2 = (a, b) => `<div class="cnp-dong"><span>${a}</span><b>${b}</b></div>`;

  // thẻ người cùng kiểu dải «người đang ở đây»: chân dung + tên trong khung, số liệu để ngoài khung
  const khungNg = p => `<span class="cnp-the"><span class="mm">${window.cdFull ? `<span class="cdp" data-cd="${p.id}" data-k="bust"></span>` : ''}</span><b>${p.ten}</b></span>`;
  const cot = (khung, ghi) => `<div class="cnp-cot">${khung}${ghi ? `<small>${ghi}</small>` : ''}</div>`;
  const trongNg = (thuoc, dau) => `<button class="cnp-the cnp-trong" ${thuoc}><s>${dau}</s></button>`;
  function theNguoi(h) {
    const p = NPCS[h.lam], cham = V.cham(h) ? t('nguoi.cham', { n: V.cham(h) }) : '';
    if (p && !p.chet) return cot(khungNg(p), cham);
    if (h.nc === 'lam') return cot(khungNg({ id: 'nc', ten: S.hero.ten }), `${t('nguoi.minh')}<br>${cham}`);
    const bang = window.TBANG && TBANG.bang(S.nhaO, 'lam');
    if (bang) return cot(trongNg('data-thue', bang.don.length || '…'), t('nguoi.cho'));
    const tb = DD_ACT.find(a => a.k === 'nha_thue'), duoc = tb && tb.ok(NODE[S.node].dd ? NODE[S.node] : { id: 'nha_rieng' });
    return cot(trongNg(`data-thue ${duoc ? '' : 'disabled'}`, '+'), t('nguoi.thue'));
  }
  const theMoi = q => q ? cot(khungNg(q), `${t('moi.co', { n: CF.moiHan })}<span data-cho="moi"></span>`)
    : cot(trongNg('data-moi', '+'), `${t('moi.chua')}<span data-cho="moi"></span>`);
  function theO(h, i, sel) {
    const d = CF.dat ? V.dat(h, i) : null, c = (h.o || [])[i];
    let than = `<s>+</s><small>${t('o.gieo')}</small>`;
    if (c) {
      const con = Math.max(0, c.xong - TH.idx()), m = d ? V.heDat(d, c.id) : { tg: 1 };
      const tong = Math.max(con, Math.round(CF.tg[TN.nl[c.id].d] * m.tg), 1);
      than = `<em>${TN.nl[c.id].t}</em><i class="cnp-thanh"><u style="width:${Math.round(100 * (1 - con / tong))}%"></u></i><small>${con ? t('o.con', { t: con }) : t('o.chin')}</small>`;
    }
    return `<button class="cnp-o${c ? '' : ' cnp-trong'}${i === sel ? ' on' : ''}" data-o="${i}"><b>${t('o.ten', { i: i + 1 })}</b>${d ? `<span>${t('o.dat', { he: HE[d.e], p: d.p })}</span>` : ''}${than}</button>`;
  }
  function ve() {
    const h = nha(); if (!man) return; if (!h) return dong();
    const n = V.soO(h), sel = Math.max(0, Math.min(h.chon || 0, n - 1)), goc = nutGoc(), q = V.moiCua(h);
    man.innerHTML = `<div class="cnp-man" role="dialog" aria-label="${t('vuon.ten')}">
      <div class="cnp-dau"><h3>${t('ten', { noi: NODE[h.nut].n || NODE[h.nut].ten || '' })}</h3><span>${t('tien', { bac: S.bac, tam: Math.floor(S.tam) })}</span><button class="cnp-x" data-x>${t('dong')} ✕</button></div>
      <aside><img src="anh_nen/dd/duoc_vien.webp" alt=""><h4>${t('vuon.ten')}</h4>
        ${dong2(t('vuon.so_o'), n)}${dong2(t('vuon.tay'), t('vuon.bac', { b: V.tay(h) }))}${dong2(t('vuon.hat'), dsVat(h.hat) || t('het'))}${dong2(t('vuon.kho'), dsVat(h.duoc) || t('trong'))}</aside>
      <section><div class="cnp-hang"><div><h5>${t('nguoi')}</h5>${theNguoi(h)}</div>
        <div><h5>${t('moi')}</h5>${theMoi(q)}</div></div>
        <h5>${t('o')}</h5><div class="cnp-luoi">${Array.from({ length: n }, (_, i) => theO(h, i, sel)).join('')}</div>
        ${CF.dat ? `<h5>${t('o.chon', { i: sel + 1 })}</h5><div class="cnp-nut" data-cho="o"></div>` : ''}
        <h5>${t('ca_vuon')}</h5><div class="cnp-nut" data-cho="vuon"></div></section></div>`;
    const dat = (cho, lenh) => { const o = man.querySelector(`[data-cho="${cho}"]`), b = goc.get(lenh); if (!o || !b) return; b.className = 'cnp-b' + (lenh === 'vgieo' ? ' son' : ''); b.onclick = () => { NHA.lam(lenh); ve(); }; o.appendChild(b); };
    dat('moi', 'vmoi'); dat('moi', 'vbo');
    const tm = man.querySelector('[data-moi]'); if (tm) tm.onclick = () => { NHA.lam('vmoi'); ve(); };
    dat('o', 'vbon');
    const doi = [...goc.keys()].filter(k => /^vdoi:/.test(k)), oNut = man.querySelector('[data-cho="o"]');
    if (oNut && doi.length) oNut.insertAdjacentHTML('beforeend', `<span class="cnp-nhan">${t('o.doi')}</span>`);
    doi.forEach(k => dat('o', k));
    ['vgieo', 'vhat', 'vlay', 'vgiu', 'vo'].forEach(k => dat('vuon', k));
    man.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { NHA.lam('vchon:' + b.dataset.o); ve(); });
    man.querySelector('[data-x]').onclick = dong;
    const th = man.querySelector('[data-thue]');
    if (th) th.onclick = () => { dong(); DD_ACT.find(a => a.k === 'nha_thue').run(); };
  }
  function mo() {
    dong(); if (!nha()) return;
    man = document.createElement('div'); man.id = 'u-cn'; U.el.khung.appendChild(man); ve();
  }
  window.CONGHIEP = { mo, ve, dong };
  const v = DD_ACT.find(a => a.k === 'nha_vuon');   // thay hộp nút cũ «Làm vườn»
  if (v) v.run = mo;
})();
