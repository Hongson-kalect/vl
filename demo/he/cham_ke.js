/* CKE — LẬP LẠI KẾ HOẠCH KHI BỊ TÁC ĐỘNG (the_gioi/137, B2; tắt bằng ?cke=0).
   - NKH.cham(p, lý do, sâu): đánh dấu kế hoạch tháng của NPC p cần lập lại; lần đồng hồ tinh lực nhích kế tiếp (NKH.tien) lập lại từ giờ đó.
     Chỉ khi p đang có kế hoạch tháng này và ngoài mô phỏng tháng (TH._trongNpc / bước tháng) — trong mô phỏng tháng kế hoạch sắp được lập mới nên khỏi.
   - Nguồn đánh dấu: (1) mọi sự kiện SU.ghi xảy ra ngoài mô phỏng tháng (do hành động người chơi): cả hai bên A / B nếu là NPC;
     (2) chữ ký nhu_cau.js `sig` mở rộng (bị giam, bậc hảo cảm / thù với người chơi, việc nhờ người chơi nhận);
     (3) hiệu ứng cánh bướm: khi kế hoạch của p đổi hành trình (nút theo giờ) thì những người nhắm vào p (đi xin / thăm / báo thù p — p.di.ke, p.mt.tieu)
         bị đánh dấu theo, sâu tối đa CF.sau (2), mỗi lần nhích đồng hồ tối đa CF.tran (24) lần lập lại do dây chuyền.
   - Người nhắm vào p tìm bằng quét NPC (chỉ khi hành trình p đổi). Số TẠM ở CKE.CF; CKE.dem để đo. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.NKH || !window.TH) return;
  const CKE = window.CKE = { CF: { bat: !/[?&]cke=0(&|$)/.test(location.search), sau: 2, tran: 24 }, dem: { cham: 0, lap: 0, day: 0, tranDay: 0, su: 0 }, t: 0 };
  const CF = CKE.CF, idx = () => TH.idx();
  // người nhắm vào p (p.di.ke đi xin / thăm, p.mt.tieu báo thù): quét NPC chỉ khi hành trình của p đổi (hiếm) nên không cần chỉ mục lưu
  const nhamVao = id => NPCS.filter(q => q && !q.vo && !q.chet && ((q.di && q.di.ke === id) || (q.mt && q.mt.tieu === id)));
  let mp = 0; const np0 = TH.npcThang; if (np0) TH.npcThang = function () { mp++; try { return np0.apply(this, arguments); } finally { mp--; } };   // đang mô phỏng tháng NPC
  const ngoaiMp = () => !mp && !TH._loop && !TH._trong;
  NKH.cham = (p, ly, d) => {
    if (!CF.bat || !p || p.vo || p.chet || NPCS[p.id] !== p || !ngoaiMp()) return false;
    const kh = p.kh; if (!kh || kh.th !== idx() || kh.cham) return false;
    kh.cham = { ly, d: d || 0 }; CKE.dem.cham++; return true;
  };
  // sau khi lập lại: so hành trình còn lại (nút theo giờ); đổi → người nhắm vào p cũng lập lại (dây chuyền)
  const hanhTrinh = (kh, tu) => { let r = ''; for (let i = kh.i; i < kh.seg.length; i++) { const s = kh.seg[i]; if (s[4] > tu) r += s[1] + '>' + s[2] + '@' + Math.max(s[3], tu) + ';'; } return r; };
  CKE.ht = hanhTrinh;
  // hạn mức dây chuyền theo (tháng, giờ): lưu trong S (biến module không lưu / không khôi phục → lệch tất định giữa chạy thẳng và nạp / chạy lại)
  const NG = () => S.ckeN || (S.ckeN = { m: -1, t: -1, n: 0 });
  NKH.lanTheo = (p, cu, moi, t, ly) => {
    if (!CF.bat) return; const a0 = performance.now(); CKE.dem.lap++;
    const d = ly && typeof ly === 'object' ? ly.d : 0;
    if (cu && cu.th === moi.th && d < CF.sau && hanhTrinh(cu, t) !== hanhTrinh(moi, t)) {
      const ds = nhamVao(p.id);
      if (ds.length) {
        const g = NG(); if (g.t !== t || g.m !== idx()) { g.t = t; g.m = idx(); g.n = 0; }
        for (const q of ds) { if (g.n >= CF.tran) { CKE.dem.tranDay++; break; } if (NKH.cham(q, 'nham:' + p.id, d + 1)) { g.n++; CKE.dem.day++; } }
      }
    }
    CKE.t += performance.now() - a0;
  };
  // sự kiện do hành động người chơi (ngoài mô phỏng tháng): hai bên đều đổi
  if (window.SU && SU.ghi) {
    const g0 = SU.ghi; SU.ghi = function (loai, A, B) { const e = g0.apply(this, arguments); if (CF.bat && ngoaiMp()) { if (A && NKH.cham(A, 'su:' + loai)) CKE.dem.su++; if (B && B !== A && NKH.cham(B, 'su:' + loai)) CKE.dem.su++; } return e; };
  }
})();
