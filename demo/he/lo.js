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
  const le = ai => ai.le || (ai.le = {});
  // thêm số món: trả số đơn vị trọn (người gọi bỏ vào túi hoặc đem bán), phần dư để ở túi lẻ
  LO.dong = (ai, ten, so) => { const L = LO.so(ten); if (L === 1) return so; const t = (le(ai)[ten] || 0) + so, bo = Math.floor(t / L); if (t - bo * L) ai.le[ten] = t - bo * L; else delete ai.le[ten]; return bo; };
  // người chơi: số món đang có (một màu) kể cả món lẻ
  LO.co = (ten, mau) => (((window.HTR && HTR.bk(ten)) || {})[mau] || 0) * LO.so(ten) + ((S.le || {})[ten] || 0);
  // người chơi dùng so món: lấy món lẻ trước, thiếu thì tách một đơn vị, phần thừa trả lại túi lẻ
  LO.bot = (ten, so, mau) => { const L = LO.so(ten), co = le(S)[ten] || 0, bo = Math.max(0, Math.ceil((so - co) / L)), con = co + bo * L - so; if (bo) themVat(ten, -bo, mau); if (con) S.le[ten] = con; else delete S.le[ten]; };
  // số món hiện ra: đang có trọn so đơn vị (và món lẻ của người chơi)
  LO.dem = (ten, so) => so * LO.so(ten) + ((S.le || {})[ten] || 0);
  LO.mon = (ten, n) => n * LO.so(ten);   // một lô n đơn vị là bao nhiêu món
  LO.chu = (ten, so) => 'x' + LO.dem(ten, so);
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
