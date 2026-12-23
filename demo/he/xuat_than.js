/* XT — xuất thân của người chơi, một nguồn (the_gioi/183 §3.2, đợt X1). Dữ liệu: the_gioi/du_lieu/xuat_than.json → DATA_HE.xuat_than.
   Nạp ngay sau data_he.js, TRƯỚC tinh_cach.js và demo.js. Khoá tra là S.vai (tên nghề), như bản lưu cũ.
   XT.cua('hunt') = số của xuất thân đang chơi, không ghi thì lấy mac_dinh. */
(function () {
  'use strict';
  const D = (window.DATA_HE && DATA_HE.xuat_than) || { mac_dinh: {}, xuat_than: {} }, XT = window.XT = { DS: D.xuat_than, MAC_DINH: D.mac_dinh }, theo = {};
  Object.keys(XT.DS).forEach(id => { theo[XT.DS[id].vai] = XT.DS[id]; });
  const vaiNay = () => (typeof S !== 'undefined' && S ? S.vai : undefined);
  XT.theoVai = vai => (Object.prototype.hasOwnProperty.call(theo, vai) ? theo[vai] : null);
  XT.cua = (truong, vai) => { const x = XT.theoVai(vai === undefined ? vaiNay() : vai); return x && x[truong] != null ? x[truong] : XT.MAC_DINH[truong]; };
  XT.nhaCo = (loai, vai) => (XT.cua('nha', vai) || []).includes(loai);
  // ngộ tính có hiệu lực: một số, hoặc [thấp, cao] thì bốc theo hạt ván
  XT.ngoTH = () => { const v = XT.cua('ngo_th'); return Array.isArray(v) ? v[0] + Math.floor(RNG.bam('ngo|' + S.hat) * (v[1] - v[0] + 1)) : v; };
  XT.choiDuoc = id => !!(id && Object.prototype.hasOwnProperty.call(XT.DS, id) && XT.DS[id].ok);
})();
