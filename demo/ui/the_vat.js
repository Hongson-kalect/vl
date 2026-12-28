/* Thẻ vật khi rê chuột trong Túi đồ (the_gioi/194 U2): tên, phẩm, công dụng, giá; món mặc được thì đặt cạnh món đang dùng và ghi hơn kém.
   Chỉ chuột; chạm thì vẫn dùng dòng chi tiết dưới lưới. Tắt: ?thevat=0. */
(function () {
  'use strict';
  const HTR = window.HTR;
  if (!HTR || !window.LOI || /[?&]thevat=0(&|$)/.test(location.search)) return;
  const t = (k, b) => LOI.t('vat.the.' + k, b);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const so = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const VIEN = { trang: '#9a917c', xanh: '#3f78b8', tim: '#7d4fb0', vang: '#c8961a', do: '#b5372a' };
  const H = window.DATA_HE || {}, NL = {}; (H.nguyen_lieu || []).forEach(n => { NL[n.ten] = n; });

  const css = document.createElement('style');
  const O = 'html.gd #u-khung #u-ngan';   // gd.css đặt viền, bóng ô đồ bằng bộ chọn này nên phải cụ thể hơn
  css.textContent = `${Object.keys(VIEN).map(m => `${O} .gd-vat[data-mau="${m}"]{box-shadow:0 0 0 3px ${VIEN[m]},inset 0 0 12px ${VIEN[m]}66}${O} .gd-vat[data-mau="${m}"].on{box-shadow:0 0 0 3px ${VIEN[m]},0 0 0 6px var(--son),inset 0 0 12px ${VIEN[m]}66}${O} .gd-o .qty[data-mau="${m}"]{box-shadow:0 0 0 3px ${VIEN[m]}}`).join('')}
#the-vat{position:fixed;z-index:9999;display:flex;gap:6px;align-items:flex-start;pointer-events:none;font-size:14px;line-height:1.4;color:#2a2016}
#the-vat .the{width:230px;background:linear-gradient(#f8f0da,#eee0bd);border:2px solid #4a3820;border-radius:6px;box-shadow:0 6px 18px rgba(20,14,6,.45);padding-bottom:6px}
#the-vat h5{margin:0;padding:6px 10px;background:#322619;color:#f8ecc8;font-size:16px;border-bottom:4px solid;display:flex;gap:8px;align-items:center}
#the-vat h5 img{width:34px;height:34px;object-fit:contain;background:#fffaec;border-radius:5px;flex:none}
#the-vat .phu{padding:3px 10px;font-size:12px;color:#6a593e;border-bottom:1px solid #4a382044}
#the-vat p{margin:3px 0 0;padding:0 10px}#the-vat .canh{color:#a02a2a}
#the-vat .hon{color:#2c7a35;font-weight:700}#the-vat .kem{color:#a02a2a;font-weight:700}
#the-vat .dang{padding:4px 10px 0;font-size:12px;font-weight:700;color:#8a2a18}`;
  document.head.appendChild(css);
  const hop = document.createElement('div'); hop.id = 'the-vat'; hop.hidden = true; document.body.appendChild(hop);

  const tenNac = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  const spVat = ten => window.CTC && CTC.SP[ten];
  // số đo của một món mặc được, để hiện và so
  function soDo(ten, mau) {
    const o = HTR.oCuaVat(ten);
    if (o === 'thu_cuoi') { const x = HTR.THU.find(z => z.ten === ten); return { o, v: x.he_so_toc_do || 1, chu: t('toc', { so: so(x.he_so_toc_do || 1) }), don: '×', mo: x.mo_ta, dai: x.dai }; }
    if (o === 'nhan') { const x = HTR.NHAN.find(z => z.ten === ten); return { o, v: x.so_o_them || 0, chu: t('them_o', { so: x.so_o_them || 0 }), don: ' ô', dai: x.dai }; }
    const w = spVat(ten); if (!o || !w) return null;
    const bk = CTC.CF.binhKhi[w.binh_khi] || w.binh_khi, loai = String(((H.ky_nang_khung || {}).binh_khi || {})[bk] || bk).replace(/ \(mới\)/, '');
    const v = Math.round(100 * CTC.CF.vkCong * HTR.PH[mau] * Math.pow(CTC.CF.vkDaiThap, Math.max(0, dai(S.nac) - w.dai)));
    return { o, v, chu: t('cong', { so: v, loai }), don: '%', dai: w.dai };
  }
  function giaBan(ten, mau) {
    if (!window.KTE || !KTE.vat(ten)) return '';
    const M = (H.gia || {}).MAU || {}, v = KTE.thuMua(ten);
    return v > 0 ? t('ban', { so: Math.round(v * (M[mau] || 1) / (M[HTR.mauGoc(ten)] || 1)) }) : t('khong_thu');
  }
  function the(ten, mau, o) {
    const nl = NL[ten], w = spVat(ten), sd = soDo(ten, mau), icon = window.GDN && GDN.iconVat && GDN.iconVat(ten);
    const phu = [HTR.tenMau(ten, mau)];
    if (nl) phu.push(t('nhom.' + nl.nhom), t('do_hiem.' + nl.do_hiem));
    else if (sd) phu.push(t('o.' + sd.o));
    else if (w) phu.push(t('loai.' + w.loai));
    if (sd && sd.dai) phu.push(t('dai', { so: sd.dai })); else if (w && w.dai) phu.push(t('dai', { so: w.dai }));
    const p = [];
    if (sd) { p.push(esc(sd.chu)); if (sd.mo) p.push(esc(sd.mo)); }
    else if (w && w.loai === 'dan_hoi_hp') p.push(esc(t('hoi', { so: Math.round((w.tham_khao_pct_hp || 10) * HTR.PH[mau]) })));
    else if (w && w.loai === 'am_khi') p.push(esc(t('am_khi', { so: so((w.he_so_sat_thuong || 0) * HTR.PH[mau]) })));
    if (nl) {
      if (nl.nguyen_to && nl.nguyen_to !== 'vo') p.push(esc(t('nguyen_to', { ten: t('he.' + nl.nguyen_to) })));
      if ((nl.dung_cho || []).length) p.push(esc(t('dung_cho', { ds: nl.dung_cho.map(z => t('dung.' + z)).join(', ') })));
    }
    let h = `<h5 style="border-bottom-color:${VIEN[mau]}">${icon ? `<img src="${icon}" alt="">` : ''}<span>${esc(ten)}</span></h5><div class="phu">${esc(phu.join(' · '))}</div>` + p.map(x => `<p>${x}</p>`).join('');
    if (o) { if (o.dang) h = `<div class="dang">${esc(t('dang_dung'))}</div>` + h; }
    if (sd && !(o && o.dang) && S.nac < HTR.nacCan(ten)) h += `<p class="canh">${esc(t('can_nac', { nac: tenNac(HTR.nacCan(ten)) }))}</p>`;
    if (o && o.so != null) { const d = sd.v - o.so; h += d ? `<p class="${d > 0 ? 'hon' : 'kem'}">${esc(t(d > 0 ? 'hon' : 'kem', { so: so(Math.abs(d)) + sd.don }))}</p>` : `<p>${esc(t('bang'))}</p>`; }
    if (o && o.trong) h += `<p class="hon">${esc(t('trong'))}</p>`;
    const g = o && o.dang ? '' : giaBan(ten, mau); if (g) h += `<p>${esc(g)}</p>`;
    return h;
  }

  function noiDung(ten, mau, dangMac) {
    const sd = soDo(ten, mau);
    if (dangMac || !sd) return `<div class="the">${the(ten, mau, dangMac ? { dang: true } : null)}</div>`;
    const tb = HTR.tb(), cu = tb[sd.o], cuMau = tb[sd.o + '_mau'] || 'trang', sc = cu && soDo(cu, cuMau);
    return `<div class="the">${the(ten, mau, sc ? { so: sc.v } : { trong: true })}</div>` + (cu ? `<div class="the">${the(cu, cuMau, { dang: true })}</div>` : '');
  }

  let dang = null;
  const an = () => { dang = null; hop.hidden = true; };
  function hien(el) {
    let ten, mau, mac = false;
    if (el.dataset.kv) { const i = el.dataset.kv.lastIndexOf('|'); ten = el.dataset.kv.slice(0, i); mau = el.dataset.kv.slice(i + 1); }
    else { ten = HTR.tb()[el.dataset.tbo]; mau = HTR.tb()[el.dataset.tbo + '_mau'] || 'trang'; mac = true; }
    if (!ten) return;
    hop.innerHTML = noiDung(ten, mau, mac); hop.hidden = false; hop.style.left = hop.style.top = '0px';
    const r = el.getBoundingClientRect(), W = hop.offsetWidth, Ht = hop.offsetHeight, phai = r.right + 8 + W <= innerWidth;
    hop.style.left = Math.max(4, phai ? r.right + 8 : r.left - 8 - W) + 'px';
    hop.style.top = Math.max(4, Math.min(innerHeight - Ht - 4, r.top - 10)) + 'px';
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest('.gd-vat[data-kv], [data-tbo]');
    if (el === dang) return;
    an(); if (el) { dang = el; hien(el); }
  });
  for (const k of ['pointerdown', 'wheel', 'keydown']) window.addEventListener(k, an, true);
  window.THEVAT = { an, hien };
})();
