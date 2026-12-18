/* SC — SỔ CHỖ (the_gioi/137, B1): ai ở nơi nào trong khoảng giờ tinh lực nào của THÁNG, rút từ chính các đoạn kế hoạch NPC (NKH).
   - Ghi: mỗi đoạn kế hoạch đã áp (nhu_cau.js ap → p.lg = { th, s: [[nút, t0, t1, việc]] }) + phần còn lại của kế hoạch tháng (p.kh.seg từ kh.i).
     Đoạn đi đường (di_lai) không tính là ở lại. Không lưu sổ chung — dựng lại từ p.lg / p.kh khi cần (một lần mỗi lần gộp quan hệ).
   - Gặp = hai người có đoạn CÙNG NÚT và TRÙNG GIỜ ≥ gioToiThieu; độ mạnh = số giờ trùng (cộng dồn các đoạn).
     QH (quan_he.js gopKy) lấy cặp từ đây: số lần gặp trong tháng n = ceil(giờ trùng × gapGio) (trần gapMax) thay cho "việc chung + người cùng nút lúc cuối tháng".
   - Tối ưu: quét theo thời gian trong từng nút (sắp theo t0, dừng khi hết trùng) — không đếm mọi cặp cùng nút; mỗi người giữ tối đa capNguoi cặp mạnh nhất.
   - Nút / người không có sổ tháng này (NPC xa hoãn kế hoạch, mốc xa lùi S.ngay) → QH quay về cách cũ (capViec). ?socho=0: tắt toàn bộ.
   Số TẠM ở SC.CF. SC.t: thời gian (ms) từng bước để đo. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const SC = window.SC = { CF: { bat: !/[?&]socho=0(&|$)/.test(location.search), gioToiThieu: 1, gapGio: 3, gapMax: 27, capNguoi: 8 }, t: { dung: 0, cap: 0, goi: 0, cap_n: 0, cap_nut: 0 }, memo: null };
  const idxThang = () => Math.floor((S.ngay - 1) / (window.TH && TH.CF ? TH.CF.ngayThang : 30));
  // tháng của kế hoạch đang kết thúc: chỉ xác định được ngay tại ranh tháng (S.ngay vừa sang tháng mới); mốc khác → null (dùng cách cũ)
  const thangKe = () => (S.ngay - 1) % (window.TH && TH.CF ? TH.CF.ngayThang : 30) === 0 ? idxThang() - 1 : null;
  SC.dung = () => {
    const tm = thangKe(); if (tm == null || tm < 0) return null;
    if (SC.memo && SC.memo.tm === tm && SC.memo.ngay === S.ngay) return SC.memo;
    const a0 = performance.now(), nut = {}, co = new Set();
    for (const p of NPCS) {
      if (!p || p.vo || p.chet) continue;
      const L = p.lg && p.lg.th === tm ? p.lg.s : null, kh = p.kh && p.kh.th === tm ? p.kh : null;
      if (!L && !kh) continue; co.add(p.id);
      if (L) for (const s of L) (nut[s[0]] || (nut[s[0]] = [])).push([p.id, s[1], s[2]]);
      if (kh) for (let i = kh.i; i < kh.seg.length; i++) { const s = kh.seg[i]; if (s[0] === 'di_lai') continue; (nut[s[1]] || (nut[s[1]] = [])).push([p.id, s[3], s[4]]); }
    }
    SC.t.dung += performance.now() - a0;
    return SC.memo = { tm, ngay: S.ngay, nut, co, cap: {} };
  };
  // cặp [X, Y, giờ trùng] trong một nút; null nếu nút không có sổ
  SC.capNut = nd => {
    if (!SC.CF.bat) return null; const M = SC.dung(); if (!M) return null; const E = M.nut[nd]; if (!E) return null;
    if (M.cap[nd]) return M.cap[nd];
    const a0 = performance.now(), C = SC.CF, ac = new Map(); E.sort((x, y) => x[1] - y[1]);
    for (let i = 0; i < E.length; i++) { const x = E[i];
      for (let j = i + 1; j < E.length && E[j][1] < x[2] - 1e-9; j++) { const y = E[j]; if (y[0] === x[0]) continue;
        const ov = Math.min(x[2], y[2]) - Math.max(x[1], y[1]); if (ov <= 1e-9) continue;
        const k = x[0] < y[0] ? x[0] * 100003 + y[0] : y[0] * 100003 + x[0]; ac.set(k, (ac.get(k) || 0) + ov); } }
    const ds = []; for (const [k, ov] of ac) if (ov >= C.gioToiThieu) ds.push([Math.floor(k / 100003), k % 100003, ov]);
    ds.sort((x, y) => y[2] - x[2] || x[0] - y[0] || x[1] - y[1]);
    const dem = {}, o = []; for (const [i, j, ov] of ds) { if ((dem[i] || 0) >= C.capNguoi || (dem[j] || 0) >= C.capNguoi) continue; dem[i] = (dem[i] || 0) + 1; dem[j] = (dem[j] || 0) + 1; const X = NPCS[i], Y = NPCS[j]; if (X && Y && !X.chet && !Y.chet) o.push([X, Y, ov]); }
    SC.t.cap += performance.now() - a0; SC.t.cap_n += o.length; SC.t.cap_nut++;
    return M.cap[nd] = o;
  };
  SC.nutCo = () => { const M = SC.CF.bat ? SC.dung() : null; return M ? Object.keys(M.nut) : []; };
  SC.nguoiCo = id => { const M = SC.CF.bat ? SC.dung() : null; return !!(M && M.co.has(id)); };
  SC.nMeet = ov => Math.max(1, Math.min(SC.CF.gapMax, Math.ceil(ov * SC.CF.gapGio)));
})();
