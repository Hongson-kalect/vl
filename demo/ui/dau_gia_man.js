/* ĐẤU_GIÁ_MÀN — the_gioi/200 §12: ba chỗ đấu giá (pháp bảo, vật bình cảnh, vật quý) gộp thành một màn có bộ lọc.
   Luật giữ nguyên ở nguon_phap_bao.js, tu_tim.js, vat_quy.js; ở đây chỉ hiện và gọi. */
(function () {
'use strict';
if (typeof DD_ACT === 'undefined' || !window.LOI) return;
const G = window.DG_MAN = {};
const t = (k, p) => LOI.t('dgm.' + k, p), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), tien = x => (window.LO ? LO.tien(x) : x + ' bạc');
const tenMau = (ten, mau) => ten + ' (' + HTR.TEN_MAU[mau] + ')';
G.ds = () => {
  const r = [];
  if (window.NPB && NPB.bat) for (const x of NPB.daugia()) r.push({ loai: 'pb', id: x.so, ten: tenMau(x.ten, x.mau), khoi: x.khoi, ng: x.ra || 0, chot: !!x.ra, ghi: '' });
  if (window.NTT) for (const e of S.dg || []) r.push({ loai: 'vbc', id: e.id, ten: TN.nl[e.vat].t, khoi: e.khoi, ng: e.ng || 0, ghi: e.tl ? t('gui_boi', { ten: FACT(e.tl) }) : '' });
  if (window.VQ && VQ.raGia) for (const e of S.dgq || []) r.push({ loai: 'quy', id: e.id, ten: VQ.ten(e.b), khoi: e.khoi, ng: e.ng || 0, minh: !!e.ban.nc, ghi: e.ban.nc ? t('cua_ban') : e.ban.k ? t('gui_boi', { ten: FACT(e.ban.k) }) : '' });
  return r;
};
G.raGia = (loai, id, g) => {
  g = Math.floor(g);
  const ok = loai === 'pb' ? NPB.raGia(id, g) : loai === 'vbc' ? NTT.ra(id, g) : VQ.raGia(id, g);
  if (!ok) log(t('khong_duoc'), 'b');
  return ok;
};
const cho = () => (window.NPB && NPB.bat ? (S.npb || {}).gui || [] : []), banDuoc = () => (window.VQ && VQ.banNg ? (S.bau || []).filter(b => b.q && S.tui[b.ten] > 0) : []);
let goc = null, loc = '', hoi = null;
const dong = () => { if (goc) goc.remove(); goc = null; hoi = null; };
const nut = (k, chu, tat) => `<button data-dg="${k}" ${tat ? 'disabled' : ''}>${esc(chu)}</button>`;
const goiY = x => Math.max(x.khoi, Math.ceil(x.ng ? x.ng * 1.2 : x.khoi * 1.3));
const ve = () => {
  if (!goc) return;
  const ds = G.ds(), L = ds.filter(x => !loc || (loc === 'da' ? x.ng : x.loai === loc));
  const tabs = ['', 'pb', 'vbc', 'quy', 'da'].map(k => `<button data-dg="loc|${k}" class="${loc === k ? 'on' : ''}">${esc(t('loc.' + (k || 'tat')))} (${ds.filter(x => !k || (k === 'da' ? x.ng : x.loai === k)).length})</button>`).join('');
  const dong_ = L.map(x => `<div class="cm-dong"><span><b>${esc(x.ten)}</b><small>${esc([t('loc.' + x.loai), t('khoi', { gia: tien(x.khoi) }), x.ng ? t('da_ra', { gia: tien(x.ng) }) : '', x.ghi].filter(Boolean).join(' · '))}</small></span>${x.minh || x.chot ? '' : nut('hoi|' + x.loai + '|' + x.id, t(x.ng ? 'nang' : 'ra'))}</div>`).join('');
  const nhan = cho().map(x => `<div class="cm-dong"><span><b>${esc(tenMau(x.ten, x.mau))}</b><small>${esc(t('cho_nhan'))}</small></span>${nut('nhan', t('nhan'))}</div>`).join('');
  const ban = banDuoc().map(b => `<div class="cm-dong"><span><b>${esc(tenMau(b.ten, b.mau))}</b><small>${esc(t('trong_tui'))}</small></span>${nut('gui|' + b.ten + '|' + b.mau, t('gui'))}</div>`).join('');
  const x = hoi && ds.find(y => y.loai === hoi[0] && String(y.id) === hoi[1]);
  goc.innerHTML = `<div class="cm-hop"><div class="cm-dau"><b>${esc(t('ten'))}</b><span>${esc(tien(S.bac))}</span>${nut('dong', t('dong'))}</div>
    <div class="cm-tab">${tabs}</div><p class="cm-goi">${esc(t('goi'))}</p><div class="cm-than">${nhan}${ban}${dong_ || `<p>${esc(t('trong'))}</p>`}</div>
    ${x ? `<div class="cm-hoi"><div><b>${esc(x.ten)}</b><small>${esc(t('khoi', { gia: tien(x.khoi) }))}</small><label>${esc(t('gia'))} <input id="dg-gia" type="number" min="${x.khoi}" value="${goiY(x)}"></label><div>${nut('ok', t('ra'))}${nut('thoi', t('thoi'))}</div></div></div>` : ''}</div>`;
};
const bam = k => {
  const a = k.split('|');
  if (a[0] === 'dong') return dong();
  if (a[0] === 'loc') { loc = a[1] || ''; hoi = null; } else if (a[0] === 'hoi') hoi = [a[1], a[2]]; else if (a[0] === 'thoi') hoi = null;
  else {
    if (a[0] === 'ok') { if (G.raGia(hoi[0], +hoi[1], +goc.querySelector('#dg-gia').value)) hoi = null; }
    else if (a[0] === 'nhan') NPB.nhanGui(); else if (a[0] === 'gui') VQ.banNg(a[1], a[2]);
    if (typeof render === 'function') render();
  }
  ve();
};
G.mo = () => {
  dong(); loc = ''; goc = document.createElement('div'); goc.id = 'choman'; goc.className = 'dgm'; document.body.appendChild(goc);
  goc.addEventListener('click', e => { e.stopPropagation(); const n = e.target.closest('[data-dg]'); if (n && !n.disabled) bam(n.dataset.dg); });
  goc.addEventListener('keydown', e => e.stopPropagation()); ve();
};
const tuDong = () => /[?&]bot=/.test(location.search) || (window.TG && TG.ngam);
const a = DD_ACT.find(z => z.k === 'dg_pb') || DD_ACT[DD_ACT.push({ k: 'dg_pb', gio: 0 }) - 1];
a.ok = d => !tuDong() && !!d && ddRe(d, /(phuong_thi|dau_gia|^cho_)/); a.run = () => G.mo();
Object.defineProperty(a, 'label', { get: () => t('ten'), configurable: true }); Object.defineProperty(a, 'tip', { get: () => t('tip'), configurable: true });
})();
