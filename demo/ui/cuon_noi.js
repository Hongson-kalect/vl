/* Gặp người (giao diện mới): bấm người → hồ sơ (xem_nguoi.js); «Tương tác» → popup nút biểu tượng; chọn một việc → khung thoại sạch.
   Popup và khung thoại đều là hộp thoại cũ (hoi_thoai.js) đổi dáng, nên mọi nút do các file he/* chèn vào vẫn chạy như trước.
   Đang nói chuyện bấm kính lúp: soi hồ sơ (không còn «Tương tác»), đóng hồ sơ thì về lại khung thoại. */
(function () {
  'use strict';
  const U = window.UI, H = U && U.hoi, XN = window.XEMNG; if (!H || !XN) return;
  const moi = () => document.documentElement.classList.contains('gd'), el = U.el.hoi, goc = document.documentElement.classList;
  const coNpc = () => typeof S !== 'undefined' && S && S.npc !== null && S.npc !== undefined && !S.dang;
  const gaySu = () => !!(S.ay && S.ay.npc === S.npc);
  const N = window.NOIGD = { che: '' };

  const mo = id => { S.npc = id; S.npcMsg = ''; S.chan = null; U.st.npcAn = false; N.che = 'menu'; H.ve(); };
  // chưa đứng đúng chỗ người đó thì đi tới trước (GDPHO.gap), tới nơi mới bật popup
  let cho = false;
  N.menu = id => { const p = NPCS[id]; if (npcLoc(p) === (S.dd || 'hub') || !window.GDPHO) return mo(id); cho = true; try { GDPHO.gap(id); } finally { cho = false; } };
  // bấm một người = mở hồ sơ, chưa chào hỏi gì
  const noi0 = U.canh.noi;
  U.canh.noi = id => { const p = NPCS[id]; if (!moi() || S.dang || !p || p.vo || (S.ay && S.ay.npc === id)) return noi0(id); XN.mo(id); if (cho) mo(id); };

  // biểu tượng theo việc
  const IC = { chao: 'chao', chuyen: 'chuyen', qua: 'qua', nho: 'nho', do_hoi: 'hoi', xin_loi: 'xinloi', dau: 'dau', nm_tg: 'thay', nm_xin: 'bac', mua: 'bac', chi_giao: 'thay', doan: 'thue' };
  const THEO_CHU = [[/rượu/i, 'ruou'], [/hẹn/i, 'hen'], [/hộ vệ|thuê/i, 'thue'], [/bạc|tiền|vay|mua|bán/i, 'bac'], [/kết|đạo lữ|lời|tỏ/i, 'ket'], [/thầy|sư|chỉ giáo|dạy|học/i, 'thay'], [/quà|biếu|tặng|đan/i, 'qua'], [/đánh|tỷ|ra tay|giết|cướp/i, 'dau'], [/giúp|nhờ/i, 'nho']];
  function toNut(hop) {
    hop.querySelectorAll('.chon details').forEach(d => { d.open = true; });
    hop.querySelectorAll('.chon button:not([data-ic])').forEach(b => {
      const nho = b.querySelector('small'), sub = nho ? nho.textContent.trim() : '', chu = b.textContent.replace(sub, '').replace(/^[▸▾◆❖\s]+/, '').trim();
      const na = (b.dataset.na || '').split(':')[0], ic = IC[b.dataset.na] || IC[na] || (THEO_CHU.find(x => x[0].test(chu)) || [0, 'khac'])[1];
      b.dataset.ic = ic; b.title = sub ? `${chu}: ${sub}` : chu;
      b.innerHTML = `<i style="background-image:url(ui/da/tt_${ic}.webp)"></i><span></span>${/\d/.test(sub) && /bạc/.test(sub) ? '<small></small>' : ''}`;
      b.querySelector('span').textContent = chu; const s = b.querySelector('small'); if (s) s.textContent = sub.split('·')[0].trim();
    });
  }
  function mac() {
    const hien = el.classList.contains('mo') && coNpc() && moi();
    if (!hien) { el.classList.remove('che-menu', 'che-thoai', 'gay-su'); goc.remove('dang-noi'); if (!coNpc()) N.che = ''; return; }
    // đường khác mở thẳng hộp thoại (kẻ tìm tới, lính chặn đường, gặp dọc đường): có lời thì là thoại, chưa có thì chọn việc
    const che = N.che || (S.npcMsg || gaySu() ? 'thoai' : 'menu');
    el.classList.toggle('che-menu', che === 'menu'); el.classList.toggle('che-thoai', che === 'thoai'); el.classList.toggle('gay-su', gaySu());
    goc.toggle('dang-noi', che === 'thoai');
    const hop = el.querySelector('.hop'); if (!hop) return;
    toNut(hop);
    if (che === 'thoai' && !el.querySelector(':scope>.toi') && window.cdFull) {
      const d = document.createElement('div'); d.className = 'toi';
      d.innerHTML = cdFull(S.hero).replace('data-k="full"', 'data-k="toan"') + `<b>${U.esc((S.hero && S.hero.ten) || 'Bạn')}</b>`; el.insertBefore(d, hop);
    }
  }
  const ve0 = H.ve; H.ve = function () { const r = ve0.apply(this, arguments); mac(); return r; };
  new MutationObserver(() => { const hop = el.querySelector('.hop'); if (hop && el.classList.contains('mo') && coNpc() && moi()) toNut(hop); }).observe(el, { childList: true, subtree: true });

  // nói xong thì về hồ sơ người đó
  function xong() { const id = S.npc; N.che = ''; H.dong(); const p = NPCS[id]; if (p && !p.vo && p.node === S.node) XN.mo(id); }
  el.addEventListener('click', e => {
    if (el.classList.contains('dang-go') || !coNpc()) return;
    if (el.classList.contains('che-menu')) {
      if (e.target.closest('.chon button')) { N.che = 'thoai'; XN.dong0(); }
      return;
    }
    if (!el.classList.contains('che-thoai') || gaySu()) return;
    if (e.target.classList.contains('scrim')) return e.stopPropagation();
    const noi = e.target.closest('.noi');
    if (e.target.closest('.dong') || (noi && !e.target.closest('button') && !noi.querySelector('button'))) { e.stopPropagation(); xong(); }
  }, true);
  // đóng hồ sơ khi đang chọn việc thì đóng luôn popup
  XN.dong0 = XN.dong;
  XN.dong = function () { XN.dong0(); if (el.classList.contains('che-menu') && coNpc()) { N.che = ''; H.dong(); } };
})();
