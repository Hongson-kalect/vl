/* Người đứng quầy ở một địa điểm (ai, biết gì: hoi_tin.js) (góc phải dưới, thay chỗ hàng nút HUD: thoại trên đầu, nút hỏi dưới thân) và bảng «Hỏi thăm».
   Người này không phải NPC của thế giới: không chỉ số, không tên riêng, chỉ để hỏi đáp. Hỏi không tốn bạc, tinh lực.
   Câu chữ ở the_gioi/du_lieu/loi/vi/hoi_tham.json; số và tên món đọc từ dữ liệu đang chạy, không chép tay. File này chỉ ĐỌC, không đổi thế giới. */
(function () {
  'use strict';
  if (!window.LOI || !window.HOITIN || /[?&](gd|pho)=cu/.test(location.search) || /[?&]hoi=0(&|$)/.test(location.search)) return;
  const U = window.UI, esc = (U && U.esc) || (s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'));
  const t = (k, b) => LOI.t('ht.' + k, b), HINH = 'xem/npc_quay/';
  const st = { nut: '', noi: '', mo: false, q: '' }, hoi = k => HOITIN.hoi(k);

  // khung riêng ngoài #gdpho: lớp phủ phải che được cả các nút góc màn, và không mất khi phố vẽ lại
  const R = document.createElement('div'); R.id = 'hoi-tham'; R.hidden = true;
  R.innerHTML = '<div class="phu"></div><aside class="ds" aria-label="Chuyện muốn hỏi"></aside><div class="nguoi"><div class="loi"></div><div class="than"><div class="hinh"></div><button class="hoi" data-hoi="mo"></button></div></div>';
  document.getElementById('u-khung').appendChild(R);
  const $ = c => R.querySelector(c);
  let ai = '';
  function ve() {
    const tl = st.q ? hoi(st.q) : null;
    $('.loi').innerHTML = `<b>${esc(LOI.t('ht.' + ai + '.ten'))}</b><p>${tl ? `<em>${esc(tl.q)}</em>${esc(tl.a)}` : esc(st.mo ? t('moi_hoi') : LOI.t('ht.' + ai + '.chao'))}</p>`;
    R.classList.toggle('mo', st.mo); $('.ds').inert = !st.mo;
  }
  // một danh sách: chuyện chung ở trên, chuyện vùng ở dưới
  function veDs() {
    $('.ds').innerHTML = `<div class="cuon">${HOITIN.ds(ai).map(([k, chu]) => `<button data-hoi="${k}"${st.q === k ? ' class="on"' : ''}>${esc(chu)}</button>`).join('')}</div>`;
  }
  const dong = () => { st.mo = false; st.q = ''; ve(); };
  R.onclick = e => {
    e.stopPropagation();
    if (e.target.closest('.phu')) return dong();
    const b = e.target.closest('button[data-hoi]'); if (!b) return; const k = b.dataset.hoi;
    if (k === 'mo') { st.mo = true; st.q = ''; veDs(); } else { st.q = k; $('.ds').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
    ve();
  };
  addEventListener('keydown', e => { if (e.key === 'Escape' && st.mo && !R.hidden) { e.stopPropagation(); dong(); } }, true);
  window.HOITHAM = {
    // phố gọi mỗi lần vẽ lại; q = nơi đang mở bảng (null là đóng)
    dat(q) {
      const moi = q && !q.ho && !q.khoa && q.d && HOITIN.ai(q.d);
      if (!moi) { st.noi = ''; R.hidden = true; R.classList.remove('mo'); return; }
      const doi = st.nut !== S.node || st.noi !== q.id || R.hidden || ai !== moi;
      if (doi) {
        Object.assign(st, { nut: S.node, noi: q.id, mo: false, q: '' }); ai = moi;
        $('.hinh').innerHTML = `<img src="${HINH}${ai}.webp" alt="" draggable="false">`;
        $('.hoi').textContent = t('nut');
      }
      R.hidden = false; ve();
    }
  };
})();
