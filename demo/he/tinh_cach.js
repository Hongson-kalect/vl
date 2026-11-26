/* TCG — bộ tính cách (G2.2, the_gioi/75 + du_lieu/tinh_cach.json, đã duyệt 2026-11-26). Nạp NGAY SAU data_he.js, TRƯỚC demo.js (taoNpc dùng lúc nạp).
   - 32 tag tính cách; trung_dung là nhãn suy ra (không tag chính nào) chứ không phải tag.
   - Hồ sơ mỗi người: tag chính (1–3, theo thân phận + phe) + vài tag phụ trọng số nhỏ khác nhau. p.tinh = tag chính (hiển thị, các luật cũ),
     p.tag_w = {tag: trọng số} cả chính lẫn phụ — trọng số = tốc độ tăng áp lực của tag (cách A; bộ chọn đọc ở G2.3).
   - Không sinh cặp loại trừ trên cùng một người. Người chơi theo xuất thân (Q7).
   Mọi số tạm ở TCG.CF. */
(function () {
  'use strict';
  const D = (window.DATA_HE || {}).tinh_cach; if (!D) return;
  const TCG = window.TCG = {};
  const CF = TCG.CF = {
    soChinh: [0.3, 0.5, 0.2],      // xác suất có 1 / 2 / 3 tag chính
    wChinh: [1, 0.75, 0.6],        // trọng số tag chính theo thứ tự (chủ đạo trước)
    soPhu: [2, 5],                 // số tag phụ (từ–đến)
    wPhu: [0.12, 0.4],             // trọng số tag phụ (từ–đến)
    duoiBang: 3,                   // tag phụ ưu tiên phần còn lại của bảng thân phận/phe (gấp mấy lần tag bất kỳ)
    phuChon: 0.4                   // tag phụ ghi sẵn cho xuất thân người chơi
  };
  const KHOA = D.tags.map(t => t.khoa);
  TCG.TAG = D.tags;
  TCG.ten = Object.fromEntries(D.tags.map(t => [t.khoa, t.ten.toLowerCase()]));
  const ltru = (a, b) => D.loai_tru.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const hop = (t, co) => !co.includes(t) && !co.some(x => ltru(x, t));
  const r2 = x => Math.round(x * 100) / 100;

  // thân phận (bảng 29 §8) suy từ NPC: nghề tự do → chức vụ → lĩnh vực thế lực
  TCG.thanPhan = p => {
    if (p.vo || !p.k) return D.nghe_than_phan[p.cv] || 'binh_dan';
    for (const re in D.chuc_vu_than_phan) if (new RegExp(re).test(p.cv || '')) return D.chuc_vu_than_phan[re];
    const t = typeof DATA !== 'undefined' && DATA.thu_the_luc && DATA.thu_the_luc[p.k];
    return (t && D.linh_vuc_than_phan[t.linh_vuc]) || D.nghe_than_phan[p.cv] || 'binh_dan';
  };

  const boc = (ds, w, rng) => { const s = w.reduce((a, b) => a + b, 0); let x = rng() * s; for (let i = 0; i < ds.length; i++) { x -= w[i]; if (x <= 0) return i; } return ds.length - 1; };
  const themPhu = (w, uu, n, rng) => {
    for (let k = 0; k < n; k++) {
      const co = Object.keys(w), ds = KHOA.filter(t => hop(t, co)); if (!ds.length) break;
      const i = boc(ds, ds.map(t => uu.includes(t) ? CF.duoiBang : 1), rng);
      w[ds[i]] = r2(CF.wPhu[0] + rng() * (CF.wPhu[1] - CF.wPhu[0]));
    }
  };
  // hồ sơ theo thân phận (+ phe đại cục nếu có): { chinh: [tag], w: {tag: trọng số}, tp }
  TCG.hoSo = (tp, rng, phe) => {
    const L = [...new Set((D.than_phan[tp] || []).concat((phe && D.phe[phe]) || []))];
    const n = 1 + boc([0, 1, 2], CF.soChinh, rng), chinh = [];
    while (chinh.length < n) {
      const ds = L.filter(t => hop(t, chinh)); if (!ds.length) break;
      chinh.push(ds[boc(ds, ds.map(t => 1 / (L.indexOf(t) + 1)), rng)]);   // đầu bảng hay gặp hơn
    }
    const w = {}; chinh.forEach((t, i) => w[t] = CF.wChinh[i]);
    themPhu(w, L, CF.soPhu[0] + Math.floor(rng() * (CF.soPhu[1] - CF.soPhu[0] + 1)), rng);
    return { chinh, w, tp };
  };
  // người chơi theo xuất thân (Q7): bảng nguoi_choi_xuat_than, không có thì theo thân phận của nghề
  TCG.nguoiChoi = (vai, rng) => {
    const x = D.nguoi_choi_xuat_than[vai]; if (!x) return TCG.hoSo(D.nghe_than_phan[vai] || 'binh_dan', rng);
    const w = {}; x.chinh.forEach((t, i) => w[t] = CF.wChinh[i]); (x.phu || []).forEach(t => w[t] = CF.phuChon);
    themPhu(w, D.than_phan[x.than_phan] || [], 1 + Math.floor(rng() * 2), rng);
    return { chinh: x.chinh.slice(), w, tp: x.than_phan };
  };
  // khoá tạm của demo cũ / khoá đã đổi → bộ chuẩn
  const DOI = Object.assign({ bao_thu: 'giu_mon' }, D.doi_khoa_demo || {});
  TCG.chuan = ds => [...new Set((ds || []).map(t => DOI[t] || t).filter(t => KHOA.includes(t)))];
  // save cũ: đổi khoá, dựng tag_w từ tính cách cũ (chủ đạo 1,0 / phụ 0,45)
  TCG.dam = p => {
    if (p.tag_w) return p;
    p.tinh = TCG.chuan(p.tinh); p.tag_w = {}; p.tinh.forEach((t, i) => p.tag_w[t] = i ? 0.45 : 1);
    return p;
  };
  TCG.nhan = ds => (ds && ds.length) ? ds.map(t => TCG.ten[t] || t).join(', ') : D.nhan_suy_ra ? 'trung dung' : '';
})();
