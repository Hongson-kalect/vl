/* TLQ — quan hệ giữa các THẾ LỰC (the_gioi/126 N3; chốt 2026-12-15: "dựa vào quan hệ giữa 2 người đứng đầu và tranh chấp tài nguyên").
   điểm(a, b) = gốc (DATA_HE.quan_he_tl.m: luật mặc định + ngoại lệ đã chốt, −3…+2) + lệch động S.tlqh['a|b'] (−2…+1,5).
   Lệch động đổi bởi: (1) việc NPC hai thế lực làm với nhau (SU.hook): thù địch trừ, giúp / hoà / kết nghĩa cộng, người đứng đầu nặng ×2;
   (2) quan hệ hai người đứng đầu: điểm gốc |≥2| GÁN thẳng thành bond giữa hai người (một lần mỗi cặp người), không kéo ngược từ bond; (3) tranh chấp tài nguyên thật: nút có điểm tài nguyên (TN.diem) mà ≥ 2 thế lực cùng có người → hai thế lực mạnh nhất ở đó trừ theo quy mô điểm;
   (4) hồi về 0 mỗi tháng (CF.hoi). Dùng: QH.theLuc (tốc độ sinh hảo cảm / thù khi gặp), XH (trọng số hành động), sau này N12 trả đũa.
   Số đều tạm. Tắt bằng ?tlqh=0. */
(function () {
  'use strict';
  if (!window.QH || !window.SU || !window.DATA_HE || !DATA_HE.quan_he_tl || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]tlqh=0(&|$)/.test(location.search), heSo: 0.25, hoi: 0.9, tran: [-2, 1.5],
    /* U7: chỉ còn vài loại thật sự làm đổi quan hệ thế lực (mỗi vụ đúng 1 lần; 'chet' đã có từ XH.chet): giết, ra tay mưu hại, bắt cóc, ám sát (A = CHỦ thuê), giúp / hoà / kết nghĩa / giải cứu */
    su: { chet: -0.5, muu_ra_tay: -0.25, bat_coc: -0.3, hq_am_sat: -0.3, giup: 0.1, hoa: 0.12, hq_hoa: 0.05, ket_nghia: 0.3, giai_cuu: 0.1 },
    gan: 20 /* điểm bond gán cho hai người đứng đầu mỗi điểm gốc (|gốc| ≥ 2) */, tranhMo: { mo: 1, dia_bao: 1, vung_duoc: 0.5, bai_thu: 0.3 },
    dau: 2, tranhChap: -0.05, dau_cv: /Chưởng môn|Tông chủ|Thủ lĩnh|Minh chủ|Bang chủ|Giáo chủ|Hội trưởng|Đô đốc|Tộc trưởng|Trại chủ|Đường chủ|Môn chủ|Chủ/ };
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
  const Gn = () => S.tlqg || (S.tlqg = {});
  TLQ.thang = () => {
    const o = D(), dau = {}, mat = {};   // thế lực → người đứng đầu (nấc cao nhất trong người mang chức đầu); nút → {thế lực: sức hiện diện}
    NPCS.forEach(p => { if (p.chet || p.vo || !p.k) return; if (TLQ.dau(p) && (!dau[p.k] || (p.nac || 0) > (dau[p.k].nac || 0))) dau[p.k] = p; const m = mat[p.node] || (mat[p.node] = {}); m[p.k] = (m[p.k] || 0) + 1 + (p.nac || 0) * 0.1; });
    for (const k in o) { o[k] = +(o[k] * CF.hoi).toFixed(3); if (Math.abs(o[k]) < 0.02) delete o[k]; }
    // gán quan hệ hai người đứng đầu từ điểm gốc (thù / đồng minh rõ rệt); chỉ gán khi chưa gán cặp người này, không hạ bond đã sâu hơn
    const ks = Object.keys(dau), g = Gn();
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const gc = TLQ.goc(ks[i], ks[j]); if (Math.abs(gc) < 2) continue; const A = dau[ks[i]], B = dau[ks[j]], gk = A.id < B.id ? A.id + '|' + B.id : B.id + '|' + A.id; if (g[gk]) continue; g[gk] = 1;
      for (const [X, Y] of [[A, B], [B, A]]) { const q = QH.cap(X, Y); if (gc < 0) q.h = Math.max(q.h, -gc * CF.gan); else q.a = Math.max(q.a, gc * CF.gan); } TLQ.dem.gan = (TLQ.dem.gan || 0) + 1; }
    // tranh chấp tài nguyên thật: nút có điểm tài nguyên + ≥ 2 thế lực có mặt → hai thế lực mạnh nhất ở đó bị trừ theo quy mô tài nguyên
    if (window.TN && TN.diem) { const w = {}; TN.diem.forEach(d => { w[d.n] = (w[d.n] || 0) + (d.q || 1) * (CF.tranhMo[d.l] || 0.3); });
      for (const n in w) { const m = mat[n]; if (!m) continue; const L = Object.keys(m).sort((a, b) => m[b] - m[a]); if (L.length < 2) continue; doi(L[0], L[1], CF.tranhChap * Math.min(2, w[n])); TLQ.dem.tranh = (TLQ.dem.tranh || 0) + 1; } }
    TLQ.dem.thang++;
  };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.tlqh) { tk.tlqh = t; TLQ.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
