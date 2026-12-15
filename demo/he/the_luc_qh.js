/* TLQ — quan hệ giữa các THẾ LỰC (the_gioi/126 N3; chốt 2026-12-15: "dựa vào quan hệ giữa 2 người đứng đầu và tranh chấp tài nguyên").
   điểm(a, b) = gốc (DATA_HE.quan_he_tl.m: luật mặc định + ngoại lệ đã chốt, −3…+2) + lệch động S.tlqh['a|b'] (−2…+1,5).
   Lệch động đổi bởi: (1) việc NPC hai thế lực làm với nhau (SU.hook): thù địch trừ, giúp / hoà / kết nghĩa cộng, người đứng đầu nặng ×2;
   (2) quan hệ giữa hai người đứng đầu (bond hảo cảm − thù) mỗi tháng kéo điểm; (3) tranh chấp tài nguyên: cùng lĩnh vực cùng có người ở một nút → trừ;
   (4) hồi về 0 mỗi tháng (CF.hoi). Dùng: QH.theLuc (tốc độ sinh hảo cảm / thù khi gặp), XH (trọng số hành động), sau này N12 trả đũa.
   Số đều tạm. Tắt bằng ?tlqh=0. */
(function () {
  'use strict';
  if (!window.QH || !window.SU || !window.DATA_HE || !DATA_HE.quan_he_tl || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]tlqh=0(&|$)/.test(location.search), heSo: 0.25, hoi: 0.9, tran: [-2, 1.5],
    su: { trom: -0.08, ham: -0.04, che: -0.03, thach: -0.1, muu: 0, muu_ra_tay: -0.25, chet: -0.5, bat: 0, giup: 0.1, hoa: 0.12, ket_nghia: 0.3, di_thu: 0,
      /* N-rà soát F4: loại chuyện mới (đúng 1 lần/vụ; 'chet' đã có từ XH.chet nên không cộng lại) */ bat_coc: -0.3, hq_am_sat: -0.3 /* A = CHỦ thuê, không phải sát thủ */, am_sat_giu: -0.1, danh_up: -0.15, sinh_tu: -0.1, giai_cuu: 0.1, hq_hoa: 0.05, hq_thoa: 0.05, hq_boi: 0.04 },
    dau: 2, dauKeo: 0.15, tranhChap: -0.05, dau_cv: /Chưởng môn|Tông chủ|Thủ lĩnh|Minh chủ|Bang chủ|Giáo chủ|Hội trưởng|Đô đốc|Tộc trưởng|Trại chủ|Đường chủ|Môn chủ|Chủ/ };
  const M = DATA_HE.quan_he_tl.m, TL = DATA_HE.quan_he_tl.tl, TLQ = window.TLQ = { CF, dem: { su: 0, thang: 0 } };
  const key = (a, b) => a < b ? a + '|' + b : b + '|' + a;
  const D = () => S.tlqh || (S.tlqh = {});
  const kl = (x, a, b) => Math.max(a, Math.min(b, x));
  TLQ.goc = (a, b) => M[key(a, b)] || 0;
  TLQ.diem = (a, b) => !a || !b || a === b ? 0 : kl(TLQ.goc(a, b) + (D()[key(a, b)] || 0), -3, 2);
  TLQ.dau = p => XH.dau ? XH.dau(p) : !!(p.cv && CF.dau_cv.test(p.cv));   // theo dữ liệu cap 1 (regex cũ khớp 41/99 và nhầm Đường chủ…)
  // 1) QH.theLuc: cùng thế lực +facCung; khác thế lực theo điểm
  const t0 = QH.theLuc;
  QH.theLuc = (A, X) => CF.bat && A.k && X.k && A.k !== X.k ? kl(TLQ.diem(A.k, X.k) * CF.heSo, -0.75, 0.5) : t0(A, X);
  const doi = (a, b, d) => { const k = key(a, b), o = D(), v = kl((o[k] || 0) + d, CF.tran[0], CF.tran[1]); if (Math.abs(v) < 0.005) delete o[k]; else o[k] = +v.toFixed(3); };
  TLQ.doi = doi;
  // 2) việc NPC làm với nhau
  SU.hook = (loai, A, B) => { if (!CF.bat || !A || !B || !A.k || !B.k || A.k === B.k) return; const d = CF.su[loai]; if (!d) return; const m = (TLQ.dau(A) || TLQ.dau(B)) ? CF.dau : 1; doi(A.k, B.k, d * m); TLQ.dem.su++; };
  // 3) mỗi tháng: người đứng đầu, tranh chấp tài nguyên, hồi
  TLQ.thang = () => {
    const o = D(), dau = {}, co = {};   // thế lực → người đứng đầu (nấc cao nhất trong những người mang chức đầu); nút → {lĩnh vực: {thế lực}}
    NPCS.forEach(p => { if (p.chet || p.vo || !p.k) return; if (TLQ.dau(p) && (!dau[p.k] || (p.nac || 0) > (dau[p.k].nac || 0))) dau[p.k] = p;
      const lv = TL[p.k] && TL[p.k].lv; if (lv) { ((co[p.node] = co[p.node] || {})[lv] = co[p.node][lv] || new Set()).add(p.k); } });
    for (const k in o) { o[k] = +(o[k] * CF.hoi).toFixed(3); if (Math.abs(o[k]) < 0.02) delete o[k]; }
    const ks = Object.keys(dau), b = S.bond || {};
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const A = dau[ks[i]], B = dau[ks[j]], x = b[A.id + '>' + B.id], y = b[B.id + '>' + A.id]; if (!x && !y) continue;
      const v = ((x ? x.a - x.h : 0) + (y ? y.a - y.h : 0)) / 2; if (Math.abs(v) >= 10) doi(ks[i], ks[j], kl(v / 100, -1, 1) * CF.dauKeo); }
    for (const n in co) for (const lv in co[n]) { const L = [...co[n][lv]]; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) doi(L[i], L[j], CF.tranhChap); }
    TLQ.dem.thang++;
  };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.tlqh) { tk.tlqh = t; TLQ.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
