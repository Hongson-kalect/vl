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
    if (SC.memo && SC.memo.tm === tm && SC.memo.ngay === S.ngay && SC.memo.o0 === NPCS[0]) return SC.memo;   // o0: khôi phục / nạp dựng NPCS mới → bỏ memo cũ (cùng ngày mà khác thời điểm → lệch tất định)
    const a0 = performance.now(), nut = {}, co = new Set();
    for (const p of NPCS) {
      if (!p || p.vo || p.chet) continue;
      const L = p.lg && p.lg.th === tm ? p.lg.s : null, kh = p.kh && p.kh.th === tm ? p.kh : null;
      if (!L && !kh) continue; co.add(p.id);
      if (L) for (const s of L) (nut[s[0]] || (nut[s[0]] = [])).push([p.id, s[1], s[2]]);
      if (kh) for (let i = kh.i; i < kh.seg.length; i++) { const s = kh.seg[i]; if (s[0] === 'di_lai') continue; (nut[s[1]] || (nut[s[1]] = [])).push([p.id, s[3], s[4]]); }
    }
    SC.t.dung += performance.now() - a0;
    return SC.memo = { tm, ngay: S.ngay, o0: NPCS[0], nut, co, cap: {} };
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
  // giờ trùng của cặp (X, Y) tại nút nd trong tháng (từ capNut: mỗi người giữ capNguoi cặp mạnh nhất); null = nút không có sổ
  SC.gioDoi = (nd, X, Y) => {
    const C = SC.capNut(nd); if (!C) return null; const M = SC.memo; let I = M.gd || (M.gd = {}); I = I[nd] || (I[nd] = (() => { const m = new Map(); for (const [a, b, ov] of C) m.set(a.id < b.id ? a.id * 100003 + b.id : b.id * 100003 + a.id, ov); return m; })());
    return I.get(X.id < Y.id ? X.id * 100003 + Y.id : Y.id * 100003 + X.id) || 0;
  };
  SC.nutCo = () => { const M = SC.CF.bat ? SC.dung() : null; return M ? Object.keys(M.nut) : []; };
  SC.nguoiCo = id => { const M = SC.CF.bat ? SC.dung() : null; return !!(M && M.co.has(id)); };
  SC.nMeet = ov => Math.max(1, Math.min(SC.CF.gapMax, Math.ceil(ov * SC.CF.gapGio)));
  // ---- NGƯỜI CHƠI trong sổ (B1b) ----
  // Ghi: mỗi lần đồng hồ tinh lực nhích (NKH.tien(t), t = giờ đã qua trong tháng) → đoạn [nút, từ, tới] vào S.lgNc (lưu trong save, ≤ vài chục đoạn/tháng).
  const noiNC = () => (window.DIO && DIO.ngoai() ? '' : S.node);   // 4.2: đang ở ô hoang thì không ở nút nào, không gặp ai của nút vừa rời
  if (window.NKH && NKH.tien) {
    const t0 = NKH.tien; NKH.tien = function (t) { const nd = noiNC();
      const r = t0.apply(this, arguments), L = S.lgNc && S.lgNc.th === TH.idx() ? S.lgNc : (S.lgNc = { th: TH.idx(), s: [], z: 0 });
      if (t > L.z + 1e-9) { const e = L.s[L.s.length - 1]; if (e && e[0] === nd && Math.abs(e[2] - L.z) < 1e-9) e[2] = t; else L.s.push([nd, L.z, t]); L.z = t; } else if (t < L.z - 1e-9) L.z = t;
      return r;
    };
  }
  // Người chơi gặp ai trong tháng (dùng khi người chơi do mô phỏng tự sống cả tháng): trả [[npc, giờ trùng]] giảm dần; null nếu không có sổ.
  // Đoạn người chơi = lịch sử S.lgNc của tháng + phần còn lại [S.gio.. gioThang] tại nút hiện tại (người chơi nghỉ / ở yên đến hết tháng).
  SC.gapNC = () => {
    if (!SC.CF.bat) return null; const M = SC.dung(); if (!M) return null;
    if (M.nc && M.ncNgay === S.ngay + '|' + noiNC()) return M.nc;
    const L = S.lgNc && S.lgNc.th === M.tm ? S.lgNc : null, z = L ? L.z : 0, G = window.TH && TH.CF ? TH.CF.gioThang : 24;
    const dk = L ? L.s.map(e => e.slice()) : []; if (z < G) dk.push([noiNC(), z, G]);
    const ac = new Map(); for (const [nd, a, b] of dk) { const E = M.nut[nd]; if (!E) continue;
      for (const [id, x0, x1] of E) { const ov = Math.min(b, x1) - Math.max(a, x0); if (ov > 1e-9) ac.set(id, (ac.get(id) || 0) + ov); } }
    const o = []; for (const [id, ov] of ac) { const p = NPCS[id]; if (p && !p.vo && !p.chet && ov >= SC.CF.gioToiThieu) o.push([p, ov]); }
    o.sort((x, y) => y[1] - x[1] || x[0].id - y[0].id); M.ncNgay = S.ngay + '|' + noiNC(); return M.nc = o;
  };
  // "Cùng nơi với người chơi": trong bước tháng mô phỏng (TH._buoc > 0, người chơi sống cả tháng) = có giờ trùng với người chơi trong sổ chỗ;
  // lúc chơi tương tác / không có sổ = p.node === S.node như cũ (đồng hồ tinh lực giữ vị trí NPC đúng từng lúc). Dùng cho chu_y / an_y / tim_den / truy_sat.
  let cuK = null, cuS = null, cuM = null;
  SC.cung = p => {
    const nd = noiNC();
    if (!(window.TH && TH._buoc > 0) || !SC.CF.bat) return p.node === nd;
    if (!cuS || cuK.n !== S.ngay || cuK.d !== nd || cuM !== SC.memo) { const g = SC.gapNC(); cuM = SC.memo; cuS = g ? new Set(g.map(e => e[0].id)) : null; cuK = { n: S.ngay, d: nd }; if (!cuS) { cuK = null; return p.node === nd; } }
    return cuS.has(p.id);
  };
})();
