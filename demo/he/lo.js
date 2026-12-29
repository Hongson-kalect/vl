/* LO — chia nhỏ nguyên liệu (the_gioi/202 §12): người chơi thấy mọi thứ theo MÓN, giá theo món (đồng, bạc, vàng). Không còn đơn vị nào khác hiện ra.
   Bên trong một đơn vị cũ = 20 món: tui đếm trọn 20, phần lẻ nằm ở ai.le[tên]; nhờ vậy chỗ chế tạo, nhiệm vụ, kho không đổi cách đếm. Không chia: đồ hiếm, kỳ trân, xương. Tắt: ?lo=0. Số tạm. */
(function () {
  'use strict';
  if (/[?&]lo=0(&|$)/.test(location.search)) return;
  const LO = window.LO = { CF: { so: 20, can: { 1: 40, 2: 50, 3: 60 } } };
  let TEN = null;
  const mon = x => { const nl = window.TN && TN.nl; if (!nl) return null; if (nl[x]) return nl[x]; if (!TEN) { TEN = {}; for (const id in nl) TEN[nl[id].t] = nl[id]; } return TEN[x] || null; };
  // số món của một đơn vị cũ, theo nguyên liệu (mã hoặc tên); 1 = không chia
  LO.so = x => { const n = mon(x); return n && n.d <= 3 && (n.h === 'pho_thong' || n.h === 'it_gap') && !/^Cốt /.test(n.t) ? LO.CF.so : 1; };
  // SỐ LƯỢNG lẻ tới từng món (người làm game 2026-12-29): kho, túi lưu số thập phân (1 món = 1/so), như tiền lẻ tới đồng. Không chỗ nào làm tròn về nhóm.
  LO.q = x => Math.round(x * 1e4) / 1e4;
  LO.dong = (ai, ten, so) => so / LO.so(ten);   // số món → số lưu
  LO.dem = LO.mon = (ten, n) => Math.round(n * LO.so(ten) * 100) / 100;   // số lưu → số món
  LO.co = (ten, mau) => LO.dem(ten, ((window.HTR && HTR.bk(ten)) || {})[mau] || 0);
  LO.bot = (ten, so, mau) => themVat(ten, -so / LO.so(ten), mau);
  LO.chu = (ten, n) => 'x' + LO.dem(ten, n);
  // lượng tự nhiên cho công thức, việc, phần thưởng: quanh n đơn vị, mỗi khoá một con số riêng (lệch ±35%); trả số lưu
  LO.le = (ten, n, khoa) => { const L = LO.so(ten); if (L === 1 || !(n > 0)) return n; const h = RNG.bam(['lo', ten, khoa].join('|')); return Math.max(1, Math.round(n * L * (0.65 + 0.7 * h))) / L; };
  // dọn sai số thập phân sau mỗi lần thêm bớt
  const tv = window.themVat;
  if (tv) window.themVat = themVat = function (ten) {
    const r = tv.apply(this, arguments);
    if (typeof S !== 'undefined' && S.tui && ten in S.tui) { S.tui[ten] = LO.q(S.tui[ten]); if (!(S.tui[ten] > 0)) delete S.tui[ten]; const b = S.tuiMau && S.tuiMau[ten]; if (b) for (const m in b) { b[m] = LO.q(b[m]); if (!(b[m] > 0)) delete b[m]; } }
    return r;
  };
  // tiền: 1 vàng = 100 bạc, 1 bạc = 100 đồng; bên trong vẫn một số bạc, lẻ tới đồng
  LO.tron = x => Math.round(x * 100) / 100;
  LO.tien = x => {
    const d = Math.round(Math.abs(x) * 100), v = Math.floor(d / 10000), b = Math.floor(d % 10000 / 100), g = d % 100, r = [];
    if (v) r.push(v + ' vàng'); if (b) r.push(b + ' bạc'); if (g) r.push(g + ' đồng');
    return (x < 0 ? '−' : '') + (r.join(' ') || '0 bạc');
  };
  LO.doiTien = chu => chu.replace(/(\d+(?:\.\d+)?) bạc/g, (m, n) => (+n >= 100 || n.includes('.') ? LO.tien(+n) : m));
  // mọi chữ hiện trên màn đi qua đây: khỏi sửa từng chỗ in tiền
  if (typeof MutationObserver === 'function' && typeof document !== 'undefined' && document.documentElement) {
    const sua = n => { if (n.nodeType === 3) { const t = n.nodeValue; if (t.includes(' bạc')) { const u = LO.doiTien(t); if (u !== t) n.nodeValue = u; } } else if (n.childNodes) n.childNodes.forEach(sua); };
    new MutationObserver(ds => ds.forEach(d => (d.type === 'characterData' ? sua(d.target) : d.addedNodes.forEach(sua)))).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
  }
})();
