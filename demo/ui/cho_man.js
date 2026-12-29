/* CHỢ_MÀN — màn chợ (the_gioi/200 §12): lọc theo dải, độ hiếm; mỗi món có nhãn Dư / Cân bằng / Khan, giá, xu hướng 3 tháng, đường thông hay tắc.
   Mua lẻ, mua lô, đặt hàng, ký gửi; bán qua màn bán sẵn có. Luật ở he/thuong_mai.js. */
(function () {
'use strict';
const THM = window.THM; if (!THM || typeof DD_ACT === 'undefined' || !window.LOI) return;
const CM = window.CHO_MAN = {};
const t = (k, p) => LOI.t('cho.' + k, p), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const NL = TN.nl, L = id => (window.LO ? LO.so(NL[id].t) : 1), tien = x => LO.tien(Math.round(x * 100) / 100), mon = (id, x) => LO.dem(NL[id].t, x);
const HIEM = { pho_thong: 'thuong', it_gap: 'it', hiem: 'hiem', ky_tran: 'hiem' };
let goc = null, tab = 'hang', dai_ = 0, loai = '', chon = null, d_ = null;
const dong = () => { if (goc) goc.remove(); goc = null; chon = null; };
const ton = id => ((S.kho || {})[S.node] || {})[id] || 0, trongTui = id => S.tui[NL[id].t] || 0;
CM.ds = () => {
  const ids = new Set(Object.keys((S.kho || {})[S.node] || {}).concat(Object.keys(KC.so().si || {}), Object.keys(S.tui || {}).map(ten => GV.idTheoTen(ten)).filter(Boolean)));
  return [...ids].filter(id => NL[id] && (!dai_ || (dai_ === 4 ? NL[id].d >= 4 : NL[id].d === dai_)) && (!loai || HIEM[NL[id].h] === loai))
    .sort((a, b) => (ton(b) > 0) - (ton(a) > 0) || NL[a].d - NL[b].d || (NL[a].t < NL[b].t ? -1 : 1));
};
const anh = id => { const G = window.GDN, ten = NL[id].t, s = (G && G.iconVat && G.iconVat(ten)) || (G && G.hinhVat && G.hinhVat(ten, 'lieu')); return s ? `<img src="${s}" alt="">` : ''; };
const nut = (k, chu, tat) => `<button data-cm="${k}" ${tat ? 'disabled' : ''}>${esc(chu)}</button>`;
const hang = () => {
  const loc = [0, 1, 2, 3, 4].map(d => `<button data-cm="dai|${d}" class="${dai_ === d ? 'on' : ''}">${esc(d === 4 ? t('dai_cao') : d ? t('dai', { d }) : t('tat'))}</button>`).join('')
    + ['', 'thuong', 'it', 'hiem'].map(h => `<button data-cm="loai|${h}" class="${loai === h ? 'on' : ''}">${esc(h ? t('hiem.' + h) : t('moi_loai'))}</button>`).join('');
  const o = CM.ds().map(id => { const x = ton(id), xu = THM.xuHuong(id), nh = THM.nhan3(id);
    return `<button class="cm-o" data-cm="mon|${id}">${anh(id)}<em>${esc(NL[id].t)}</em><span class="cm-nh ${nh}">${esc(t('nhan.' + nh))}${xu > 0 ? ' ▲' : xu < 0 ? ' ▼' : ''}</span><b>${esc(tien(THM.gia(id, S.node) / L(id)))}</b><small>${esc(x > 0 ? t('con', { so: mon(id, x) }) : t('het'))}</small></button>`; }).join('');
  return `<div class="cm-loc">${loc}</div><div class="cm-luoi">${o || `<p>${esc(t('trong'))}</p>`}</div>`;
};
const hop = () => {
  const id = chon; if (!id) return ''; const x = ton(id), g = THM.gia(id, S.node), lo = THM.giaLo(id, S.node, S), coLo = THM.coLo(id) && THM.thanhLon(S.node), dat = THM.coDon(S.node);
  const co = mon(id, trongTui(id));
  return `<div class="cm-hoi"><div><b>${esc(NL[id].t)}</b>
    <small>${esc(t('gia_le', { gia: tien(g / L(id)), con: mon(id, x), co }))}</small>
    <small>${esc(coLo ? t('gia_lo', { gia: tien(lo / L(id)), it: THM.CF.lo.mon }) : t('khong_lo'))}</small>
    <label>${esc(t('so'))} <input id="cm-so" type="number" min="1" value="${coLo && x * L(id) >= THM.CF.lo.mon ? THM.CF.lo.mon : 1}"></label>
    <div>${nut('mua', t('mua_le'), !(x > 0))}${nut('lo', t('mua_lo'), !coLo || !(x * L(id) >= THM.CF.lo.mon))}${nut('dat', t('dat', { coc: Math.round(THM.CF.don.coc * 100) }), !dat)}</div>
    <label>${esc(t('gia_gui'))} <input id="cm-gia" type="number" min="1" value="${Math.round(g / L(id) * 100)}"></label>
    <div>${nut('gui', t('gui'), !(co >= 1))}${nut('thoi', t('thoi'))}</div></div></div>`;
};
const don = () => {
  const a = THM.don().map((o, i) => `<div class="cm-dong"><span><b>${esc(mon(o.id, o.x) + ' ' + NL[o.id].t)}</b><small>${esc(t(o.co ? 'don_toi' : 'don_cho', { noi: NODE[o.nut].ten, coc: tien(o.coc), con: tien(THM.conTra(o)), han: Math.max(0, o.cho + THM.CF.don.han - TH.idx()) }))}</small></span>${o.co ? nut('nhan|' + i, t('nhan_hang'), S.node !== o.nut || S.bac < THM.conTra(o)) : ''}${nut('huy|' + i, t('huy'))}</div>`).join('');
  return `<p class="cm-goi">${esc(t('don_goi'))}</p>${a || `<p>${esc(t('don_trong'))}</p>`}`;
};
const gui = () => {
  const a = THM.kyGui().map((z, i) => `<div class="cm-dong"><span><b>${esc(mon(z.id, z.x) + ' ' + NL[z.id].t)}</b><small>${esc(t('gui_dong', { noi: NODE[z.nut].ten, gia: tien(z.gia / L(z.id)), cho: tien(THM.gia(z.id, z.nut) / L(z.id)) }))}</small></span>${nut('rut|' + i, t('rut'), S.node !== z.nut)}</div>`).join('');
  return `<p class="cm-goi">${esc(t('gui_goi', { phi: Math.round(THM.CF.kg.phi * 100) }))}</p>${a || `<p>${esc(t('gui_trong'))}</p>`}`;
};
// ---------- sách, đồ cũ (he/cho_do.js) ----------
const tlDay = () => (window.BT1 && d_ ? BT1.chuNoi(d_) : null);
const sachDs = () => {
  const tl = tlDay(), cap = Math.max(KN.tranNac(), S.nac || 1);
  return Object.values(KN.BY).filter(k => k.kich_hoat !== false && k.pham !== 'than' && (k.nac_bat_dau || 1) <= cap && !S.kn[k.id] && (CHODO.pho(k) || (tl && k.the_luc === tl && (S.thanh_vien || {})[tl])))
    .sort((a, b) => !!b.the_luc - !!a.the_luc || (a.nac_bat_dau || 1) - (b.nac_bat_dau || 1) || (a.ten < b.ten ? -1 : 1)).slice(0, 40);
};
const dongS = (ten, phu, nuts) => `<div class="cm-dong"><span><b>${esc(ten)}</b><small>${esc(phu)}</small></span>${nuts}</div>`;
const sach = () => {
  const tl = tlDay(), cua = CHODO.cua().map((e, i) => { const k = KN.get(e.id), thu = CHODO.giaThu(e);
    return dongS(k.ten, t('sach_cua', { loai: KN.LOAI_TEN[k.loai] }), nut('sdoc|' + i, t('sach_doc')) + (e.tl && e.tl !== tl ? '' : nut('sban|' + i, t('sach_thu', { gia: e.tl && e.tra === 'diem' ? t('diem', { so: thu }) : tien(thu) })))); }).join('');
  const hang = sachDs().map(k => { const g = k.the_luc ? BT1.giaTl(k, tl) : CHODO.gia(k), c = k.the_luc ? BT1.cachTraNc(k, tl) : S.bac >= g ? 'bac' : null;
    return dongS(k.ten, t(k.the_luc ? 'sach_mon' : 'sach_pho', { loai: KN.LOAI_TEN[k.loai], con: CHODO.con(k.id) }), nut('smua|' + k.id, c === 'diem' ? t('diem', { so: BT1.diemNc(k, tl) }) : tien(g), !c || (!k.the_luc && CHODO.con(k.id) < 1))); }).join('');
  return `<p class="cm-goi">${esc(t('sach_goi'))}</p>${cua}${hang}`;
};
const cu = () => {
  const a = CHODO.tai(S.node).map((e, i) => dongS(e.ten + ' (' + HTR.TEN_MAU[e.mau] + ')', t('cu_dong'), nut('cmua|' + i, tien(CHODO.giaCu(e)), S.bac < CHODO.giaCu(e)))).join('');
  return `<p class="cm-goi">${esc(t('cu_goi', { thang: CHODO.CF.cu.han }))}</p>${a || `<p>${esc(t('cu_trong'))}</p>`}`;
};
const ve = () => {
  if (!goc) return; const thong = Math.round(KC.thong(S.node) * 100);
  goc.innerHTML = `<div class="cm-hop"><div class="cm-dau"><b>${esc(t('ten', { noi: NODE[S.node].ten }))}</b><span>${esc(tien(S.bac))}</span><small class="${thong < 70 ? 'khan' : ''}">${esc(t(thong < 70 ? 'duong_tac' : 'duong_thong', { pt: thong }))}</small>${nut('dong', t('dong'))}</div>
    <div class="cm-tab">${['hang', 'don', 'gui'].concat(window.CHODO ? ['sach', 'cu'] : []).map(k => `<button data-cm="tab|${k}" class="${tab === k ? 'on' : ''}">${esc(t('tab.' + k))}</button>`).join('')}${window.BAN_MAN ? nut('ban', t('ban')) : ''}</div>
    <div class="cm-than">${tab === 'hang' ? hang() : tab === 'don' ? don() : tab === 'sach' ? sach() : tab === 'cu' ? cu() : gui()}</div>${hop()}</div>`;
};
const bam = k => {
  const [a, b] = k.split('|'), so = () => Math.floor(+((goc.querySelector('#cm-so') || {}).value) || 0);
  if (a === 'dong') return dong();
  if (a === 'tab') { tab = b; chon = null; } else if (a === 'dai') dai_ = +b; else if (a === 'loai') loai = b; else if (a === 'mon') chon = b; else if (a === 'thoi') chon = null;
  else if (a === 'ban') { dong(); return BAN_MAN.mo(); }
  else {
    let ok = false;
    if (a === 'mua' || a === 'lo') ok = THM.mua(chon, so(), a === 'lo');
    else if (a === 'dat') ok = THM.dat(chon, so());
    else if (a === 'gui') ok = THM.gui(chon, Math.min(so(), Math.floor(mon(chon, trongTui(chon)))), (+goc.querySelector('#cm-gia').value || 0) / 100 * L(chon));
    else if (a === 'smua') ok = CHODO.muaSach(b, tlDay()); else if (a === 'sdoc') ok = CHODO.doc(+b); else if (a === 'sban') ok = CHODO.banSach(+b, tlDay()); else if (a === 'cmua') ok = CHODO.muaCu(CHODO.tai(S.node)[+b]);
    else if (a === 'nhan') ok = THM.nhan(+b); else if (a === 'huy') ok = THM.huy(+b); else if (a === 'rut') ok = THM.rut(+b);
    if (ok) { chon = null; if (typeof render === 'function') render(); }
  }
  ve();
};
CM.mo = (d, tab0) => {
  dong(); d_ = d; tab = tab0 || 'hang'; goc = document.createElement('div'); goc.id = 'choman'; document.body.appendChild(goc);
  goc.addEventListener('click', e => { e.stopPropagation(); const n = e.target.closest('[data-cm]'); if (n && !n.disabled) bam(n.dataset.cm); });
  goc.addEventListener('keydown', e => e.stopPropagation()); ve();
};
const tuDong = () => /[?&]bot=/.test(location.search) || (window.TG && TG.ngam);
DD_ACT.push({ k: 'cho_man', gio: 0, ok: d => !tuDong() && !!d && ddRe(d, /(phuong_thi|^cho_)/), get label() { return t('mo'); }, tip: '', run: d => CM.mo(d) });
if (window.CHODO && window.BT1) DD_ACT.push({ k: 'sach_tl', gio: 0, ok: d => { const k = !tuDong() && d && BT1.chuNoi(d); return !!k && !!(S.thanh_vien || {})[k]; }, get label() { return t('sach_tl'); }, tip: '', run: d => CM.mo(d, 'sach') });
const css = document.createElement('style');
css.textContent = `#choman{position:fixed;inset:0;z-index:9000;background:#0008;display:flex;align-items:center;justify-content:center}
#choman .cm-hop{position:relative;width:min(640px,96vw);height:min(560px,90vh);display:flex;flex-direction:column;gap:6px;background:#f4ecd8;color:#2a2219;border:2px solid #6b4a2b;border-radius:12px;padding:12px}
#choman .cm-dau,#choman .cm-tab,#choman .cm-loc{display:flex;gap:6px;align-items:center;flex-wrap:wrap}#choman .cm-dau b{flex:1;font-size:18px}
#choman button{font:inherit;cursor:pointer;border:1px solid #2a221955;border-radius:8px;background:#fbf7ea;color:#2a2219;padding:5px 10px}
#choman button.on{border:2px solid #9b2d20}#choman button:disabled{opacity:.45;cursor:default}
#choman .cm-than{overflow:auto;flex:1}#choman .cm-loc button{padding:2px 8px;font-size:12px}#choman .cm-goi{font-size:12px;opacity:.75;margin:4px 0}
#choman .cm-luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;margin-top:6px}
#choman .cm-o{display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px}#choman .cm-o img{width:28px;height:28px;object-fit:contain}
#choman .cm-o em{font-style:normal;font-size:12px}#choman .cm-o small{font-size:10px;opacity:.7}#choman .cm-nh{font-size:11px}#choman .du{color:#3d6b2f}#choman .khan{color:#9b2d20}
#choman .cm-dong{display:flex;gap:6px;align-items:center;border-bottom:1px solid #2a221922;padding:6px 0}#choman .cm-dong span{flex:1;display:flex;flex-direction:column}#choman .cm-dong small{font-size:12px;opacity:.75}
#choman .cm-hoi{position:absolute;inset:0;background:#0006;display:flex;align-items:center;justify-content:center;border-radius:10px}
#choman .cm-hoi>div{background:#f4ecd8;border:2px solid #6b4a2b;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:8px;min-width:260px;max-width:92%}
#choman input{font:inherit;width:90px;padding:4px;border:1px solid #2a221966;border-radius:6px}`;
document.head.appendChild(css);
})();
