/* Nút «Tu luyện» (người dùng chốt 2026-12-30, thay việc tự tu bằng tinh lực dư lúc sang tháng):
   bảng chọn thanh + thanh kéo lượng tinh lực muốn bỏ ra, ghi sẵn được bao nhiêu. Luật tính ở TUH.tuDon (he/tu_hanh.js). */
(function () {
  'use strict';
  const U = window.UI; if (!U || !window.TUH || !TUH.tuDon) return;
  let man = null, thanh = '', tam = 0;
  const tat = () => { if (man) { man.remove(); man = null; } };
  const so = x => String(Math.round(x * 10) / 10).replace('.', ',');
  function ve() {
    const tr = TUH.trang(), o = tr.tien, con = Math.floor(S.tam);
    const can = tr.ds.map(t => ({ t, toiDa: Math.ceil(TUH.tuDon(t, con, true).dung - 1e-6) }));
    if (!can.some(x => x.t === thanh && x.toiDa)) thanh = (can.find(x => x.t === (S.th && S.th.chu) && x.toiDa) || can.find(x => x.toiDa) || can[0] || {}).t || '';
    const toiDa = Math.min(con, (can.find(x => x.t === thanh) || {}).toiDa || 0);
    if (!man) { man = document.createElement('div'); man.id = 'u-tu'; document.body.appendChild(man); tam = toiDa; }
    tam = Math.min(tam || toiDa, toiDa);
    const ly = !toiDa ? (con < 1 ? 'Hết tinh lực tháng này.' : tr.ds.some(t => TUH.vanDuoc(t)) ? 'Các thanh vận công đã đầy hoặc tới ngưỡng: xem mục Cảnh giới.' : 'Cảnh giới này không ngồi vận công mà tiến được: ' + tr.ds.map(t => '«' + t + '» ' + (window.CTU && CTU.cachCua ? 'luyện bằng ' + CTU.cachCua(t) : '')).join('; ') + '.') : '';
    man.innerHTML = `<div class="xn-bang" role="dialog" aria-label="Tu luyện"><h4>Tu luyện</h4>
      <div class="tu-thanh">${can.map(x => `<button class="u-btn${x.t === thanh ? ' son' : ''}" data-tl="${U.esc(x.t)}"${x.toiDa ? '' : ' disabled'}>${U.esc(x.t)}<small>${so(o[x.t] || 0)} %</small></button>`).join('')}</div>
      ${ly ? `<p>${ly}</p>` : `<input type="range" min="1" max="${toiDa}" value="${tam}" aria-label="Tinh lực bỏ ra"><p class="tu-doc"></p>`}
      ${!ly && window.CTU && CTU.cachCua ? tr.ds.filter(t => !TUH.vanDuoc(t) && (o[t] || 0) < 100).map(t => `<p class="tu-cach">«${U.esc(t)}» luyện bằng ${U.esc(CTU.cachCua(t))}.</p>`).join('') : ''}
      <div class="xn-nut"><button class="u-btn son" data-tu-ok${toiDa ? '' : ' disabled'}>Tu luyện</button><button class="u-btn" data-tu-thoi>Thôi</button></div></div>`;
    const doc = () => { const r = TUH.tuDon(thanh, tam, true), p = man.querySelector('.tu-doc'); if (p) p.innerHTML = `Bỏ <b>${tam}</b> / ${con} tinh lực · ${r.bc ? `mài bình cảnh <b>+${so(r.bc)} %</b>` : `«${U.esc(thanh)}» <b>+${so(r.tang)} %</b>`}`; };
    doc();
    const keo = man.querySelector('input'); if (keo) keo.oninput = () => { tam = +keo.value; doc(); };
    man.querySelectorAll('[data-tl]').forEach(b => b.onclick = () => { thanh = b.dataset.tl; tam = 0; ve(); });
    man.querySelector('[data-tu-thoi]').onclick = tat;
    man.querySelector('[data-tu-ok]').onclick = () => { TUH.tuDon(thanh, tam); tat(); U.ve(); };
  }
  window.TULUYEN = { mo: () => { tat(); thanh = ''; tam = 0; ve(); }, tat };
})();
