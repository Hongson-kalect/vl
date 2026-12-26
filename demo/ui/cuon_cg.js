/* Màn Cảnh giới kiểu cuộn tranh: cột đại cảnh giới · người ngồi thiền · các mục. Lấy HTML của MK.html() (kèm phần hệ khác vá thêm) rồi sắp lại. */
(function () {
  const MK = window.MK;
  if (!MK || !window.KN || !window.UI_MOI || !document.documentElement.classList.contains('gd')) return;
  const h0 = MK.html, ten = s => String(s || '').replace(/^\d+\.\s*/, '');
  MK.html = function () {
    const tam = document.createElement('div'); tam.innerHTML = h0.apply(this, arguments);
    const the = []; let cur = document.createElement('section'); cur.className = 'cg-dau';
    [...tam.childNodes].forEach(n => { if (n.nodeName === 'H3') { the.push(cur); cur = document.createElement('section'); } cur.appendChild(n); });
    the.push(cur);
    the.forEach(s => { const h = s.querySelector('h3'); if (h && /^Ô kĩ năng/.test(h.textContent)) s.className = 'cg-o'; });
    const d = MK.dai(), cot = MK.BANG.map((b, i) => `<li class="${i === d ? 'on' : i < d ? 'qua' : ''}">${ten(KN.DAI_TEN[i])}</li>`).reverse().join('');
    return `<div class="cg-man"><ol class="cg-cot">${cot}</ol>
      <div class="cg-giua"><img src="ui/da/thien.webp" alt=""><b class="nv-cg">${window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac}</b></div>
      <div class="cg-phai">${the.filter(s => s.textContent.trim()).map(s => s.outerHTML).join('')}</div></div>`;
  };
})();
