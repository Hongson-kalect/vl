/* Màn Cảnh giới kiểu cuộn tranh: cột đại cảnh giới · người ngồi thiền · các mục. Lấy HTML của MK.html() (kèm phần hệ khác vá thêm) rồi sắp lại. */
(function () {
  const MK = window.MK, U = window.UI;
  if (!MK || !window.KN || !window.UI_MOI || !document.documentElement.classList.contains('gd')) return;
  const h0 = MK.html, ten = s => String(s || '').replace(/^\d+\.\s*/, '');
  MK.html = function () {
    const tam = document.createElement('div'); tam.innerHTML = h0.apply(this, arguments);
    const the = []; let cur = document.createElement('section'); cur.className = 'cg-dau';
    [...tam.childNodes].forEach(n => { if (n.nodeName === 'H3') { the.push(cur); cur = document.createElement('section'); } cur.appendChild(n); });
    the.push(cur);
    the.forEach(s => { const h = s.querySelector('h3'); if (h && /^Ô kĩ năng/.test(h.textContent)) s.className = 'cg-o'; });
    // hai mục riêng: «Đột phá» chỉ phần đột phá; «Cảnh giới» hiện ô kĩ năng, còn lại mỗi phần một nút, bấm thì bật popup
    const dp = U.st.cgXem === 'dp', ds = the.filter(s => s.textContent.trim()), tua = s => ((s.querySelector('h3') || {}).textContent || '').trim();
    const dot = ds.find(s => tua(s) === 'Đột phá');
    const than = dp ? (dot ? dot.outerHTML : '<p class="m">Chưa có gì để đột phá.</p>')
      : ds.filter(s => s !== dot && (s.className === 'cg-o' || s.className === 'cg-dau')).map(s => s.outerHTML).join('') + '<div class="cg-nut">' +
        ds.filter(s => s !== dot && s.className !== 'cg-o' && s.className !== 'cg-dau').map(s => { const t = tua(s); const h = s.querySelector('h3'); if (h) h.remove(); return `<details class="cg-pop" name="cg"><summary>${t.replace(/:.*/, '').replace('Phần cộng thêm và mức trần', 'Mức trần')}</summary><div><b>${t}</b>${s.innerHTML}</div></details>`; }).join('') + '</div>';
    const d = MK.dai(), cot = MK.BANG.map((b, i) => `<li class="${i === d ? 'on' : i < d ? 'qua' : ''}">${ten(KN.DAI_TEN[i])}</li>`).reverse().join('');
    return `<div class="cg-man"><ol class="cg-cot">${cot}</ol>
      <div class="cg-giua"><img src="ui/da/thien.webp" alt=""><b class="nv-cg">${window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac}</b></div>
      <div class="cg-phai">${than}</div></div>`;
  };
})();
