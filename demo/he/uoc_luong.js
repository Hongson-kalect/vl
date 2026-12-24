/* UL — NPC ước lượng sức NPC khác (the_gioi/128 phụ lục AE; chốt 2026-12-17). Cùng luật "nhìn thấu" đang áp với người chơi (V45). SỐ LÀ TẠM. Tắt: ?ul=0.
   - BIẾT ĐÚNG: cùng thế lực · quen thân / có quan hệ tên · người tinh mắt, âm hiểm (không kém quá thauNac nấc) · hơn hẳn một đại cảnh giới.
   - NHỚ: hai người đã giao thủ thì nhớ nấc của nhau LÚC ĐÓ (có thể đã cũ). Người cùng nút / cùng thế lực với trận công khai biết nấc đó trong loHan tháng.
   - NGƯỜI LẠ: chỉ thấy đại cảnh giới — cùng đại thì coi là ngang mình, khác đại thì lấy nấc giữa đại; công pháp, đồ coi như mức thường (hsThuong).
   - Chỉ dùng khi QUYẾT ĐỊNH; thắng thua vẫn theo sức thật. */
(function () {
  'use strict';
  if (!window.XH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]ul=0(&|$)/.test(location.search), loHan: 12, giua: { 1: 2, 2: 6, 3: 9, 4: 13, 5: 17 }, hsThuong: { 1: 1.15, 2: 1.15, 3: 1.15, 4: 1.15, 5: 1.15 } };   // hsThuong: trung vị đo 36 tháng (đại 1–3)
  const UL = window.UL = { CF };
  const nac = p => p.nac || 1, coT = (p, a, b) => (p.tag_w && ((p.tag_w[a] || 0) > 0 || (p.tag_w[b] || 0) > 0));
  const thau = (A, B) => { const C = (window.CY && CY.CF) || {}; return dai(nac(A)) >= dai(nac(B)) + (C.thauDai || 1) || (coT(A, 'tinh_mat', 'am_hiem') && nac(A) >= nac(B) - (C.thauNac || 1)); };
  const than = (A, B) => { if (A.k && A.k === B.k) return true; if (typeof REL !== 'undefined' && REL[relKey(A.id, B.id)]) return true; const o = S.bond && S.bond[A.id + '>' + B.id]; return !!(o && window.QH && o.f >= QH.CF.fDu); };
  // nấc mà A tin là của B: { n, ro } (ro = biết đúng cả công pháp, đồ)
  const thay = (A, B) => {
    if (!CF.bat || A === B || than(A, B) || thau(A, B)) return { n: nac(B), ro: true };
    const m = S.ul && S.ul[A.id + '>' + B.id]; if (m) return { n: m, ro: true };
    const L = B.lo; if (L && (L.node === A.node || (A.k && L.k === A.k)) && TH.idx() - TH.idx(L.ngay) <= CF.loHan) return { n: L.nac, ro: true };
    return { n: dai(nac(B)) === dai(nac(A)) ? nac(A) : CF.giua[dai(nac(B))] || nac(B), ro: false };
  };
  UL.nac = (A, B) => thay(A, B).n;
  UL.ro = (A, B) => thay(A, B).ro;   // biết đúng cả công pháp, đồ (ai_thang.js)
  UL.sm = (A, B) => {
    const t = thay(A, B), boi = n => (window.NV ? NV.boi(n) : n);
    if (t.ro) return XH.sm(B) * (t.n === nac(B) ? 1 : boi(t.n) / boi(nac(B)));
    return boi(t.n) * (CF.hsThuong[dai(t.n)] || 1) * (window.NHQ && NHQ.hsTT ? NHQ.hsTT(B) : 1);   // thương thì nhìn ra được
  };
  // hai người giao thủ: nhớ nhau, và người quanh đó biết
  UL.ghi = (A, B) => {
    if (!CF.bat || !A || !B || A.vo || B.vo) return;
    const M = S.ul || (S.ul = {}); M[A.id + '>' + B.id] = nac(B); M[B.id + '>' + A.id] = nac(A);
    [[A, B], [B, A]].forEach(([p, q]) => { p.lo = { nac: nac(p), ngay: S.ngay, node: q.node || p.node, k: q.k }; });
  };
})();
