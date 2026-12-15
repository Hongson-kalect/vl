/* SU — sổ sự (the_gioi/126 §N1). Mỗi chuyện NPC ghi một dòng {id, ngay, loai, a, b, node, nguon, ex}; `nguon` = id chuyện trước có liên quan
   (cùng người trong 3 tháng) → dựng chuỗi. Lưu trong S.su (vòng, tối đa CF.toiDa dòng). Dùng cho biên niên + bộ đo (DO.chuoi). */
(function () {
  'use strict';
  const CF = { toiDa: 3000, cuaNguon: 3,   /* tháng */ khongGhi: { tithi: 1 } };   // tithi ≈93 % chuyện: chỉ đếm (S.xh.dem), không vào sổ
  const SU = window.SU = { CF };
  const KHONG_NGUON = /^(hq_(tra|so|lanh|nha)|can_|di_|dinh_cu|nho_(nhan|phi|tt|tu_choi)|mo_an|nghi_ngo)/;   // ý định / dịch chuyển / thủ tục: không làm 'nguồn' của chuyện khác (chuỗi nhân quả chỉ qua việc đã làm)
  const ds = () => { if (typeof S === 'undefined') return []; if (!S.su) { S.su = []; S.suId = 1; } return S.su; };
  SU.MO = m => m * TH.CF.ngayThang;   // đổi tháng → số ngày của đồng hồ S.ngay (mọi hạn / nghỉ tính bằng THÁNG, chỉ đổi ở đây)
  SU.ghi = (loai, A, B, node, ex) => {
    if (SU.hook) SU.hook(loai, A, B, node, ex);   // TLQ (quan hệ thế lực) nghe mọi chuyện kể cả tithi
    if (CF.khongGhi[loai]) return null;
    const L = ds(), a = A ? A.id : null, b = B ? B.id : null; let nguon = ex && ex.nguon != null ? ex.nguon : null;   // nguon tường minh (vd. báo thù trỏ tới vụ chết) ưu tiên
    // nhân quả: đánh trả đúng cặp (nạn nhân ra tay với kẻ ra tay), hoặc cùng cặp mà dịu đi / chuộc / cứu (hoà, bắt, chuộc_coc, giai_cuu)
    const CUNG = { hoa: 1, bat: 1, chuoc_coc: 1, giai_cuu: 1 };
    for (let i = L.length - 1; i >= 0 && nguon == null; i--) { const e = L[i]; if (TH.idx() - TH.idx(e.ngay) > CF.cuaNguon) break; if (a == null || b == null || KHONG_NGUON.test(e.loai)) continue;
      if ((e.a === b && e.b === a) || (CUNG[loai] && e.a === a && e.b === b)) nguon = e.id; }
    const e = { id: S.suId++, ngay: S.ngay, loai, a, b, node: node || (A && A.node) || null, nguon: nguon == null ? null : nguon };
    if (ex) e.ex = ex; L.push(e); if (L.length > CF.toiDa) L.splice(0, L.length - CF.toiDa); return e;
  };
  // chuỗi: độ dài chuỗi nguon cho từng chuyện; trả {dai: số chuỗi theo độ dài, loai: số chuyện theo loại}
  SU.chuoi = () => { const L = ds(), dai = {}, byId = {}, loai = {}; L.forEach(e => { byId[e.id] = e; const n = e.nguon && byId[e.nguon] ? (byId[e.nguon]._d || 1) + 1 : 1; e._d = n; loai[e.loai] = (loai[e.loai] || 0) + 1; });
    const co = new Set(L.map(e => e.nguon).filter(Boolean)); L.forEach(e => { if (!co.has(e.id)) dai[e._d] = (dai[e._d] || 0) + 1; }); return { dai, loai, tong: L.length }; };
})();
