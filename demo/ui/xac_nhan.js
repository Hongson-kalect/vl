/* Hỏi trước việc hệ trọng + bảng kết quả sau mỗi việc (người dùng 2026-12-27). Chỉ giao diện mới; bot bỏ qua.
   Nghe ở pha capture nên không phải sửa từng hệ: việc hệ trọng thì chặn lại hỏi, đồng ý mới bấm lại nút đó.
   Kết quả = bạc, tinh lực, đồ đổi trước và sau cộng các dòng nhật ký mới. */
(function () {
  if (!window.UI_MOI || !window.UI || !document.documentElement.classList.contains('gd') || /[?&]bot=/.test(location.search)) return;
  const CF = { giaTu: 100, phan: 0.2, tamCon: 0.5 };   // tạm: hỏi khi giá ≥ 100 bạc hoặc ≥ 20 % số bạc đang có; sang tháng khi còn ≥ nửa tinh lực
  // việc khó rút lại: cho nghỉ người làm, phá quan, tẩy cốt, góp vốn, gửi / rút tiền, bán vật quý, cho hộ vệ nghỉ
  const HE_TRONG = '[data-nha^="thoi:"],[data-nha^="mua:"],[data-nha^="ban:"],[data-pq],[data-tht="pq"],[data-tt],[data-von],[data-ttr],[data-vq="ban"],[data-hv]';
  const chu = b => (b.textContent || '').replace(/\s+/g, ' ').trim();
  const giaCua = t => { if (/\+\s*\d/.test(t) || /^Bán/.test(t)) return 0; const m = t.match(/(\d[\d.]*)\s*bạc/); return m ? +m[1].replace(/\./g, '') : 0; };
  function cauHoi(b) {
    const t = chu(b);
    if (/^Sang tháng/.test(t) && window.mx && S.tam >= mx('tam_luc') * CF.tamCon) return 'Còn ' + Math.floor(S.tam) + ' tinh lực chưa dùng. Sang tháng luôn?';
    const g = giaCua(t);
    const dong = b.closest('.tb-nguoi,.nha-ng,.o3,.row'), n = dong && dong.querySelector('span,b'), ten = n && !n.contains(b) && n.textContent.trim() ? n.textContent.trim() + ': ' : '';
    if (g && (g >= CF.giaTu || g >= S.bac * CF.phan)) return ten + t + '? (đang có ' + S.bac + ' bạc)';
    if (b.matches(HE_TRONG)) return ten + t + '?';
    return '';
  }
  let man = null;
  const tat = () => { if (man) { man.remove(); man = null; } };
  function hop(ten, html, nut) {
    tat(); man = document.createElement('div'); man.id = 'u-xn';
    man.innerHTML = `<div class="xn-bang" role="dialog" aria-label="${ten}"><h4>${ten}</h4>${html}<div class="xn-nut">${nut.map((n, i) => `<button class="u-btn${i ? '' : ' son'}" data-xn="${i}">${n[0]}</button>`).join('')}</div></div>`;
    man.querySelectorAll('[data-xn]').forEach(x => x.onclick = () => { tat(); const f = nut[+x.dataset.xn][1]; if (f) f(); });
    document.body.appendChild(man);
  }
  // ---------- kết quả ----------
  const chup = () => ({ bac: S.bac, tam: Math.floor(S.tam), tui: Object.assign({}, S.tui), le: Object.assign({}, S.le), tien: Object.assign({}, S.th && S.th.tien), dau: S.log && S.log[0] });
  const dau = n => (n > 0 ? '+' : '−') + Math.abs(n);
  function ketQua(a) {
    if (!S || S.dang || document.querySelector('#u-hoi .hop') || (man && man.querySelector('[data-xn="1"]'))) return;   // đang có sự kiện, hội thoại, trận, hay đang hỏi
    const doi = [], b = chup();
    if (b.bac !== a.bac) doi.push(['Bạc', dau(b.bac - a.bac)]);
    if (b.tam !== a.tam) doi.push(['Tinh lực', dau(b.tam - a.tam)]);
    const mon = (x, k) => (x.tui[k] || 0) * (window.LO ? LO.so(k) : 1) + (x.le[k] || 0);   // đếm theo món, gồm món lẻ
    new Set([a.tui, b.tui, a.le, b.le].flatMap(o => Object.keys(o))).forEach(k => { const d = mon(b, k) - mon(a, k); if (d) doi.push([k, dau(d)]); });
    Object.keys(b.tien).forEach(k => { const d = Math.round((b.tien[k] - (a.tien[k] || 0)) * 10) / 10; if (d && typeof b.tien[k] === 'number') doi.push(['Tiến độ ' + k.toLowerCase(), dau(d) + ' %']); });
    if (!doi.length) return;
    const i = a.dau ? S.log.indexOf(a.dau) : S.log.length;
    const dong = S.log.slice(0, i < 0 ? 4 : i).slice(0, 6).reverse().map(x => String(x.t).replace(/<[^>]*>/g, ''));
    if (window.MANDP && MANDP.nhan(doi, dong)) return;   // màn đột phá đang mở: dòng thay đổi nằm trong màn (ui/dot_pha_man.js)
    hop('Kết quả', dong.map(t => `<p>${UI.esc(t)}</p>`).join('') + `<ul>${doi.map(d => `<li><span>${UI.esc(d[0])}</span><b class="${d[1][0] === '+' ? 'them' : 'bot'}">${d[1]}</b></li>`).join('')}</ul>`, [['Xong']]);
  }
  window.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button'); if (!b || b.disabled || b.closest('#u-xn,#start,#canh_thu,#u-bando,#u-odo,#u-nvu') || typeof S === 'undefined' || !S || !S.hero) return;
    if (!b.dataset.dongy) {
      const q = cauHoi(b);
      if (q) { e.preventDefault(); e.stopImmediatePropagation(); hop('Xác nhận', `<p>${UI.esc(q)}</p>`, [['Đồng ý', () => { b.dataset.dongy = '1'; b.click(); delete b.dataset.dongy; }], ['Thôi']]); return; }
    }
    const a = chup(); setTimeout(() => ketQua(a), 250);
  }, true);
})();
