/* Màn chọn xuất thân (giao diện mới): một nhân vật toàn thân bên trái, mỗi xuất thân một bức cảnh; chữ chi tiết chỉ hiện ở thẻ đang chọn.
   start.js vẽ lại cả màn mỗi lần bấm nên ở đây chỉ xếp lại phần tử đã có (giữ nguyên tay bấm). */
(function () {
  const ov = document.getElementById('start');
  if (!ov || !document.documentElement.classList.contains('gd')) return;
  function xep() {
    const cards = ov.querySelector('.cards'); if (!cards || ov.querySelector('.bd-nv')) return;
    const chon = cards.querySelector('.chr.on .pic .cdp');
    const nv = document.createElement('div'); nv.className = 'bd-nv'; nv.innerHTML = '<div class="bd-hinh"></div>';
    if (chon) { const s = document.createElement('span'); s.className = 'cdp'; s.dataset.cd = chon.dataset.cd; s.dataset.k = 'toan'; nv.firstChild.appendChild(s); }
    const doi = document.createElement('div'); doi.className = 'bd-doi';
    const re = ov.querySelector('#st_re'); if (re) doi.appendChild(re);
    ov.querySelectorAll('[data-da]').forEach(b => doi.appendChild(b));
    nv.appendChild(doi);
    const than = document.createElement('div'); than.className = 'bd-than'; cards.before(than); than.append(nv, cards);
    // phần ít dùng gom vào một nút bật
    const them = document.createElement('details'); them.className = 'bd-them'; them.innerHTML = '<summary>Thêm</summary><div></div>';
    const hat = ov.querySelector('#st_hat'), o = ov.querySelector('#st_dachoi'), cu = ov.querySelector('#st_old');
    [o && o.closest('label'), hat, cu].forEach(e => { if (e) them.lastChild.appendChild(e); });
    const go = ov.querySelector('#st_go'); if (go) go.parentElement.appendChild(them);
    // nhãn «Màu da:» đã theo các nút màu sang cột nhân vật (không có nút màu thì bỏ nhãn)
    ov.querySelectorAll('.row').forEach(r => r.querySelectorAll('span,small').forEach(x => { if (/^Màu da/.test(x.textContent.trim())) { const d1 = doi.querySelector('[data-da]'); if (d1 && getComputedStyle(d1).display !== 'none') doi.insertBefore(x, doi.querySelector('[data-da]')); else x.remove(); } }));
    ov.querySelectorAll('.row').forEach(r => { if (!r.querySelector('button,input,label')) r.hidden = true; });
  }
  new MutationObserver(xep).observe(ov, { childList: true });
  xep();
})();
