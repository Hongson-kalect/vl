/* BÁN_MÀN — màn bán nguyên liệu ở cửa hàng (người làm game 2026-12-29): bấm một món → hỏi số (để trống = hết);
   «Chọn nhanh» hoặc nhấn giữ một ô → tích nhiều ô rồi bán hết các ô đã tích. Bán qua đúng nút cũ (SH.ban) nên giá, tiền nơi mua, món không ai mua giữ nguyên luật. */
(function () {
  'use strict';
  if (!window.SH || !SH.ban || typeof S === 'undefined') return;
  const BM = window.BAN_MAN = {};
  const L = t => (window.LO ? LO.so(t) : 1), le = t => (S.le || {})[t] || 0, tien = x => (window.LO ? LO.tien(x) : Math.round(x) + ' bạc');
  const giaMon = t => (window.KTE ? KTE.thuMua(t) : SH.gtri(t)) / L(t);
  // các ô bán được: mỗi (tên, màu) một ô; món lẻ tính vào ô đầu của tên đó
  BM.ds = () => {
    const r = [];
    for (const ten of [...new Set(Object.keys(S.tui).concat(Object.keys(S.le || {})))]) {
      if (!(giaMon(ten) > 0)) continue;
      const b = window.HTR ? HTR.bk(ten) : { trang: S.tui[ten] || 0 }; let them = le(ten);
      for (const mau in b) if (b[mau] > 0) { r.push({ ten, mau, max: b[mau] * L(ten) + them }); them = 0; }
      if (them) r.push({ ten, mau: window.HTR ? HTR.mauGoc(ten) : 'trang', max: them });
    }
    return r;
  };
  // bán đúng số món đã chọn: tạm chỉ để trong túi phần đem bán, gọi nút bán cũ, rồi trả phần giữ về
  BM.ban = chon => {
    const tui0 = Object.assign({}, S.tui), mau0 = JSON.parse(JSON.stringify(S.tuiMau || {})), le0 = Object.assign({}, S.le || {});
    const giu = {}, gle = Object.assign({}, le0), ban = {}, bmau = {}, ble = {};
    for (const t in tui0) giu[t] = Object.assign({}, window.HTR ? HTR.bk(t) : { trang: tui0[t] });
    for (const { ten, mau, so } of chon) {
      const k = L(ten); let bo = Math.floor(so / k), x = so - bo * k; const co = (giu[ten] || {})[mau] || 0;
      bo = Math.min(bo, co);
      if (x > (gle[ten] || 0) && co - bo > 0) { giu[ten][mau] -= 1; gle[ten] = (gle[ten] || 0) + k; }   // thiếu món lẻ thì tách một đơn vị
      x = Math.min(so - bo * k, gle[ten] || 0);
      if (bo) { giu[ten][mau] -= bo; ban[ten] = (ban[ten] || 0) + bo; (bmau[ten] || (bmau[ten] = {}))[mau] = bo; }
      if (x) { gle[ten] -= x; ble[ten] = (ble[ten] || 0) + x; }
    }
    const thay = (tui, mau) => { for (const t in S.tui) delete S.tui[t]; Object.assign(S.tui, tui); S.tuiMau = mau; };
    thay(ban, bmau); S.le = ble; const bac = S.bac;
    let con, conMau, conLe;
    try { (BM.chay || SH.ban)(); }
    finally {
      con = Object.assign({}, S.tui); conMau = JSON.parse(JSON.stringify(S.tuiMau || {})); conLe = Object.assign({}, S.le);
      const tui = {}, mm = {};
      for (const t of new Set(Object.keys(tui0).concat(Object.keys(con)))) {
        const b = {}; for (const src of [giu[t], con[t] ? conMau[t] || { [window.HTR ? HTR.mauGoc(t) : 'trang']: con[t] } : null]) for (const m in src || {}) if (src[m] > 0) b[m] = (b[m] || 0) + src[m];
        const n = Object.values(b).reduce((a, v) => a + v, 0); if (n) { tui[t] = n; mm[t] = b; }
      }
      thay(tui, mm);
      const l = {}; for (const src of [gle, conLe]) for (const t in src) if (src[t] > 0) l[t] = (l[t] || 0) + src[t];
      for (const t in l) if (l[t] >= L(t) && L(t) > 1) { const b = Math.floor(l[t] / L(t)); l[t] -= b * L(t); if (!l[t]) delete l[t]; themVat(t, b); }
      S.le = l;
    }
    return S.bac - bac;
  };
  // mua, bán đồ không tốn tinh lực (người làm game 2026-12-29)
  const KHONG_TON = /^(ban_nl|mua|mua_duoc|mua_khoang3?|le_duoc_lieu|le_khoang|hd_cai_trang)$/;
  if (typeof DD_ACT !== 'undefined') DD_ACT.forEach(a => { if (KHONG_TON.test(a.k)) a.gio = 0; });
  if (typeof document === 'undefined' || !document.body) return;

  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const t = (k, b) => LOI.t('ban.' + k, b);
  let nhieu = false, chon = new Set(), hoi = null, goc = null;
  const khoa = o => o.ten + '|' + o.mau;
  const anh = o => (window.GDN && GDN.iconVat && GDN.iconVat(o.ten)) || (window.GDN && GDN.hinhVat && GDN.hinhVat(o.ten, 'lieu')) || '';
  const dong = () => { if (goc) goc.remove(); goc = null; hoi = null; };
  const ve = () => {
    const ds = BM.ds(), tong = ds.filter(o => chon.has(khoa(o))).reduce((a, o) => a + o.max * giaMon(o.ten), 0);
    const o = ds.map((v, i) => `<button class="bm-o${chon.has(khoa(v)) ? ' on' : ''}" data-i="${i}" style="background:${window.HTR ? HTR.NEN[v.mau] : '#fbf7ea'}" title="${esc(v.ten)}">${anh(v) ? `<img src="${anh(v)}" alt="">` : ''}<em>${esc(v.ten)}</em><b>${v.max}</b>${nhieu ? `<u>${chon.has(khoa(v)) ? '☑' : '☐'}</u>` : ''}</button>`).join('');
    const h = hoi != null && ds[hoi];
    goc.innerHTML = `<div class="bm-hop"><div class="bm-dau"><b>${esc(t('tieu'))}</b><span>${esc(tien(S.bac))}</span><button data-bm="nhanh" class="${nhieu ? 'on' : ''}">${esc(t('nhanh'))}</button><button data-bm="dong">${esc(t('dong'))}</button></div>
      <p class="bm-goi">${esc(t(nhieu ? 'goi_nhieu' : 'goi'))}</p><div class="bm-luoi">${o || `<p>${esc(t('trong'))}</p>`}</div>
      ${nhieu ? `<div class="bm-chan"><button data-bm="chon" ${chon.size ? '' : 'disabled'}>${esc(t('ban_chon', { n: chon.size, tien: tien(tong) }))}</button></div>` : ''}
      ${h ? `<div class="bm-hoi"><div><b>${esc(h.ten)}</b><small>${esc(t('gia', { tien: tien(Math.round(giaMon(h.ten) * 100) / 100) }))}</small><input type="number" min="1" max="${h.max}" placeholder="${h.max}" inputmode="numeric"><button data-bm="ok">${esc(t('ban'))}</button><button data-bm="thoi">${esc(t('thoi'))}</button></div></div>` : ''}</div>`;
    const inp = goc.querySelector('input'); if (inp) { inp.focus(); inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') bam('ok'); if (e.key === 'Escape') bam('thoi'); }; }
  };
  const ban = l => { BM.ban(l); if (typeof render === 'function') render(); if (typeof luu === 'function') luu(); };
  const bam = k => {
    const ds = BM.ds();
    if (k === 'dong') return dong();
    if (k === 'nhanh') { nhieu = !nhieu; chon.clear(); }
    if (k === 'thoi') hoi = null;
    if (k === 'ok') { const h = ds[hoi], v = goc.querySelector('input').value, so = v === '' ? h.max : Math.max(0, Math.min(h.max, Math.floor(+v || 0))); hoi = null; if (so) ban([{ ten: h.ten, mau: h.mau, so }]); }
    if (k === 'chon') { const l = ds.filter(o => chon.has(khoa(o))).map(o => ({ ten: o.ten, mau: o.mau, so: o.max })); chon.clear(); nhieu = false; if (l.length) ban(l); }
    ve();
  };
  BM.mo = () => {
    dong(); nhieu = false; chon = new Set(); goc = document.createElement('div'); goc.id = 'banman'; document.body.appendChild(goc);
    let hen = null, giuRoi = false;
    goc.addEventListener('pointerdown', e => { const b = e.target.closest('.bm-o'); giuRoi = false; if (!b) return; hen = setTimeout(() => { const v = BM.ds()[+b.dataset.i]; giuRoi = true; nhieu = true; if (v) chon.add(khoa(v)); ve(); }, 500); });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) goc.addEventListener(ev, () => clearTimeout(hen));
    goc.addEventListener('contextmenu', e => e.preventDefault());
    goc.addEventListener('click', e => {
      e.stopPropagation(); const n = e.target.closest('[data-bm]'); if (n) return bam(n.dataset.bm);
      const b = e.target.closest('.bm-o'); if (!b || giuRoi) { giuRoi = false; return; }
      const v = BM.ds()[+b.dataset.i]; if (!v) return;
      if (nhieu) { if (chon.has(khoa(v))) chon.delete(khoa(v)); else chon.add(khoa(v)); } else hoi = +b.dataset.i;
      ve();
    });
    ve();
  };
  const css = document.createElement('style');
  css.textContent = `#banman{position:fixed;inset:0;z-index:9000;background:#0008;display:flex;align-items:center;justify-content:center}
#banman .bm-hop{position:relative;width:min(560px,94vw);max-height:86vh;display:flex;flex-direction:column;background:#f4ecd8;color:#2a2219;border:2px solid #6b4a2b;border-radius:12px;padding:12px}
#banman .bm-dau{display:flex;gap:8px;align-items:center}#banman .bm-dau b{flex:1;font-size:18px}
#banman button{font:inherit;cursor:pointer;border:1px solid #2a221955;border-radius:8px;background:#fbf7ea;color:#2a2219;padding:5px 10px}
#banman button.on{border:2px solid #9b2d20}#banman button:disabled{opacity:.5;cursor:default}
#banman .bm-goi{font-size:12px;margin:6px 0;opacity:.75}
#banman .bm-luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:6px;overflow:auto}
#banman .bm-o{position:relative;height:74px;padding:0;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#banman .bm-o img{width:32px;height:32px;object-fit:contain;margin-top:-8px;pointer-events:none}
#banman .bm-o em{position:absolute;left:2px;right:2px;bottom:2px;font-style:normal;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#banman .bm-o b{position:absolute;right:4px;top:2px;font-size:11px}#banman .bm-o u{position:absolute;left:4px;top:0;text-decoration:none;font-size:16px}
#banman .bm-chan{margin-top:8px;text-align:right}
#banman .bm-hoi{position:absolute;inset:0;background:#0006;display:flex;align-items:center;justify-content:center;border-radius:10px}
#banman .bm-hoi>div{background:#f4ecd8;border:2px solid #6b4a2b;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:8px;min-width:200px}
#banman input{font:inherit;padding:6px;border:1px solid #2a221966;border-radius:6px}`;
  document.head.appendChild(css);
  const a = typeof DD_ACT !== 'undefined' && DD_ACT.find(x => x.k === 'ban_nl');
  if (a) { const r0 = a.run; BM.chay = () => r0.call(a); a.run = function () { if (/[?&]bot=/.test(location.search) || (window.TG && TG.ngam) || navigator.webdriver) return r0.apply(this, arguments); BM.mo(); }; a.label = () => t('tieu'); }
})();
