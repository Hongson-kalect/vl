/* LO — chia nhỏ nguyên liệu (the_gioi/202 §11): đếm, thu thập, luyện theo MÓN; mua bán, kho, kệ theo BÓ (20 món, giá bó = giá một đơn vị cũ).
   Túi (tui) vẫn đếm bó, nên mọi chỗ mua bán, chế tạo, nhiệm vụ giữ nguyên; món lẻ chưa đủ bó nằm ở ai.le[tên]. Không chia: đồ hiếm, kỳ trân, xương. Tắt: ?lo=0. Số tạm. */
(function () {
  'use strict';
  if (/[?&]lo=0(&|$)/.test(location.search)) return;
  const LO = window.LO = { CF: { so: 20, can: { 1: 40, 2: 50, 3: 60 } } };
  let TEN = null;
  const mon = x => { const nl = window.TN && TN.nl; if (!nl) return null; if (nl[x]) return nl[x]; if (!TEN) { TEN = {}; for (const id in nl) TEN[nl[id].t] = nl[id]; } return TEN[x] || null; };
  // số món một bó của nguyên liệu (mã hoặc tên); 1 = không chia
  LO.so = x => { const n = mon(x); return n && n.d <= 3 && (n.h === 'pho_thong' || n.h === 'it_gap') && !/^Cốt /.test(n.t) ? LO.CF.so : 1; };
  const le = ai => ai.le || (ai.le = {});
  // thêm số món vào túi lẻ, trả số bó đã tròn (người gọi tự bỏ vào túi hoặc đem bán)
  LO.dong = (ai, ten, so) => { const L = LO.so(ten); if (L === 1) return so; const t = (le(ai)[ten] || 0) + so, bo = Math.floor(t / L); if (t - bo * L) ai.le[ten] = t - bo * L; else delete ai.le[ten]; return bo; };
  // người chơi: số món đang có (một màu) kể cả món lẻ
  LO.co = (ten, mau) => (((window.HTR && HTR.bk(ten)) || {})[mau] || 0) * LO.so(ten) + ((S.le || {})[ten] || 0);
  // người chơi dùng so món: lấy món lẻ trước, thiếu thì mở bó, phần thừa trả lại túi lẻ
  LO.bot = (ten, so, mau) => { const L = LO.so(ten), co = le(S)[ten] || 0, bo = Math.max(0, Math.ceil((so - co) / L)), con = co + bo * L - so; if (bo) themVat(ten, -bo, mau); if (con) S.le[ten] = con; else delete S.le[ten]; };
  // chữ hiện số lượng trong hành trang
  LO.chu = (ten, bo) => { const L = LO.so(ten); return L === 1 ? 'x' + bo : `${bo} bó (${bo * L + ((S.le || {})[ten] || 0)} món)`; };
})();
