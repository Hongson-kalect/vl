// Thay mọi <select> bằng nhóm nút chọn (kiểu UI game). <select> gốc vẫn nằm trong DOM (ẩn) nên mọi code đọc .value / nghe 'change' không đổi.
(function () {
  const css = document.createElement('style');
  css.textContent = `
  select[data-cu]{display:none!important}
  .cu{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 150px;justify-content:flex-end;max-height:150px;overflow:auto;padding:1px}
  .cu.full{justify-content:flex-start;width:100%}
  .cu button{min-height:0;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font:inherit;font-size:13px;line-height:1.2;cursor:pointer;transition:transform .08s,background .12s,border-color .12s}
  .cu button:hover:not(:disabled){border-color:var(--accent);transform:translateY(-1px)}
  .cu button.on{background:var(--accent)!important;background-image:none!important;color:var(--accent-ink)!important;border-color:var(--accent)!important;font-weight:600;box-shadow:0 1px 4px rgba(0,0,0,.25)}
  .cu button.no:not(.on){opacity:.55}`;
  document.head.appendChild(css);
  function conv(sel) {
    sel.dataset.cu = '1';
    const box = document.createElement('div'); box.className = 'cu' + (sel.style.width === '100%' ? ' full' : '');
    Array.from(sel.options).forEach((o, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = o.textContent; b.dataset.i = i;
      if (o.disabled) b.disabled = true; if (/chưa được/.test(o.textContent)) b.classList.add('no');
      b.onclick = e => { e.stopPropagation(); if (sel.selectedIndex === i) return; sel.selectedIndex = i; box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true })); };
      if (sel.selectedIndex === i) b.classList.add('on'); box.appendChild(b);
    });
    sel.after(box);
    const on = box.querySelector('.on'); if (on && box.scrollHeight > box.clientHeight) on.scrollIntoView({ block: 'nearest' });
  }
  let q = false;
  const run = () => { q = false; document.querySelectorAll('select:not([data-cu])').forEach(conv); };
  new MutationObserver(() => { if (!q) { q = true; requestAnimationFrame(run); } }).observe(document.body, { childList: true, subtree: true });
  run();
})();
