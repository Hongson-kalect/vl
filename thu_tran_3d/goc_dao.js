/* Đao: lấy đòn kiếm đã duyệt làm gốc rồi đổi nhịp, đổi thân cho hợp vũ khí nặng (đề bài: bo/DE-BAI-DAO.md):
   lấy đà lâu và sâu hơn, tay kéo sau thân nhiều hơn, chém qua điểm chạm rồi cả người trĩu theo mới ghìm lại; ba đòn bổ dọc cầm hai tay.
   DAO[id] = { ten, goc: đòn kiếm, ...phần ghi đè lên LUC của đòn gốc }. */
// bổ đất hai tay: giơ thẳng giữa đỉnh đầu (tay trái khỏi luồn sau gáy), dạng [giây, bắp [ngang, cao], cẳng, lưỡi]
const GIO_THANG = { w: [.0, .10, 1.02, 1.22], k: [[.05, 74, -40, 30, 20, 16, 50], [.15, 44, 16, 12, 66, 8, 112], [.25, 24, 58, 6, 108, 4, 152], [.40, 20, 68, 4, 120, 2, 168], [.45, 20, 50, 2, 92, 2, 134], [.49, 18, 10, 2, 28, 2, 60], [.525, 16, -36, 4, -30, 2, -6], [.565, 14, -54, 4, -54, 2, -32], [.64, 14, -55, 4, -56, 2, -34], [.84, 16, -54, 5, -52, 3, -30], [1.0, 50, -60, 14, -18, 8, 14], [1.14, 74, -54, 20, 8, 8, 36]] };
const QUAN_DAU = { w: [.0, .05, .72, .94], k: [[.03, 60, -10, 10, 50, 60, 60], [.07, 45, 32, -14, 62, 6, 8], [.11, 38, 48, -62, 64, -78, -4], [.15, 42, 54, -120, 62, -140, -8], [.19, 58, 50, -172, 56, -180, -22], [.23, 88, 32, -212, 38, -205, -14], [.27, 122, 4, -250, 14, -212, 8], [.30, 146, -14, -276, 4, -202, 20], [.345, 104, -16, -294, 0, -240, 14], [.39, 52, -13, -324, -8, -302, 8], [.42, 18, -12, -352, -11, -352, 5], [.46, -12, -12, -386, -10, -402, 0], [.53, -40, -13, -424, -8, -452, -4], [.62, -42, -13, -428, -7, -458, -3], [.76, -14, -45, -392, -18, -392, 12]] };   // góc ngang viết liền (quá -180 thì trừ tiếp), nếu không lưỡi quay ngược một vòng
const T = (ten, goc, o = {}) => ({ ten, goc, ...o });
export const DAO = {
  dao_bo: T('Đao: bổ dọc (hai tay)', 'kk_nhe', { sau: .4, hai: [.04, .14, .68, .82] }), dao_hat: T('Đao: hất lên', 'kd_hat', { lat: [.06, .22, .66, .90], nang: { ngua: .95, nhao: .24, sau: .22 } }), dao_cheo_xuong: T('Đao: chém chéo xuống', 'kd_cheo_xuong', { sau: 0, nang: { sau: .13 } }), dao_cheo_len: T('Đao: chém chéo lên', 'kd_cheo_len', { lat: [.06, .21, .66, .90] }),
  dao_quet_cao: T('Đao: quét ngang cao', 'kd_quet_cao', { nang: { sau: .27, lon: 48 } }), dao_quet_giua: T('Đao: quét ngang lưng', 'kd_quet_giua', { nang: { sau: .28, lon: 48 } }), dao_quet_thap: T('Đao: quét sát đất', 'kd_quet_thap', { tru: 1 }), dao_xoay: T('Đao: xoay người chém', 'kd_xoay', { sau: .5, nang: { sau: .26, truoc: .20, lon: 48, lun: .13, nhao: .08, got: 0 } }),
  dao_bo_dat: T('Đao: bổ đất (hai tay)', 'kd_bo_dat', { hai: [.07, .19, .74, .92], tru: 1, tay3: GIO_THANG, nang: { sau: .11, lun: .03 } }), dao_dam_giua: T('Đao: đâm giữa', 'kd_dam_giua', { truoc: 0, nang: { truoc: .04, sau: .12 } }),
  dao_nen_dau: T('Đao: nện đầu xuống đất (hai tay)', 'kd_nen_dau', { hai: [.07, .18, .70, .88], nang: { sau: .10, lun: .03 }, tru: 1 }), dao_nen_ca: T('Đao: nện cả cây xuống đất', 'kd_nen_ca', { tru: 1, nang: { sau: .05, truoc: .10, lun: 0, tan: 0 } }), dao_nhay_hat: T('Đao: nhảy chém lên', 'kd_nhay_hat', { bay: 1, cham: 1.06, lat: [.06, .20, .74, .98] }), dao_nhay_bo: T('Đao: nhảy bổ xuống', 'kd_nhay_bo', { cham: 1.05, truoc: 0, sau: .3, nang: { sau: .11, truoc: .08, lun: .03 } }),
  dao_luot_chem: T('Đao: bước lên chém', 'kd_luot_chem', { tru: 1, cham: 1.08, lat: [.08, .26, .96, 1.18] }), dao_lui_chem: T('Đao: lùi chém', 'kd_lui_chem', { tru: 1 }), dao_gat: T('Đao: gạt', 'kd_gat', { nhe: 1, lat: [.03, .15, .44, .62] }), dao_do: T('Đao: đỡ', 'do_', { nhe: 1 }),
  dao_thu: T('Đao: thủ thế, thở', 'thu', { yen: 1 }), dao_tho: T('Đao: đứng nghỉ, thở', 'tho', { yen: 1 }),
  dao_cheo_len_t: T('Đao: chém lên từ trái', 'kd_cheo_len_t'), dao_cheo_xuong_t: T('Đao: chém chéo xuống từ trái', 'kd_cheo_xuong_t'), dao_quet_giua_t: T('Đao: quét ngang từ trái', 'kd_quet_giua_t'), dao_quet_thap_t: T('Đao: quét sát đất từ trái', 'kd_quet_thap_t', { tru: 1 }),
  dao_dam_giua_t: T('Đao: đâm từ trái', 'kd_dam_giua_t'), dao_nhay_hat_t: T('Đao: nhảy chém lên từ trái', 'kd_nhay_hat_t', { bay: 1, cham: 1.06, nang: { truoc: .05 } }), dao_xoay_t: T('Đao: xoay ngược chém từ trái', 'kd_xoay_t', { sau: .4 }),
  // đòn riêng của đao: lưỡi vòng từ trước mặt qua sau đầu, dọc lưng, sang vai phải rồi quét ngang (quấn đầu)
  dao_quan_dau: T('Đao: quấn đầu chém', 'kd_quet_giua', { cham: 2.3, tay3: QUAN_DAU }) };
// cham: nhân thời gian lấy đà (đòn nhảy gần 1, kẻo treo trên không)
// lat: [vào, vào hẳn, ra, ra hẳn] giây 2D, lật lưỡi sắc lên trên cho các đòn hất ngược (nếu không thì sống đao đi trước)
// truoc, sau: nhân độ dồn thân lúc lấy đà / lúc trĩu theo (0 khi cẳng tay hay lưỡi sẽ chạm người)
// tru: người đã thấp sẵn, không hạ thêm; bay: điểm chạm ở trên không, chỉ gập theo; nhe: gạt, đỡ, chỉ chậm hơn chút; yen: thế đứng
export function lucDao(D, L) {
  const { ten, goc, tru, bay, nhe, yen, truoc = 1, sau: theo = 1, cham = 1.45, nang, ...them } = D; if (yen) return { ...L, ...them };
  const [p0, p1] = L.phat, sau = D.goc.endsWith('_t') ? -1 : 1, day = (L.day || 1) * (nhe ? 1.15 : 1.45);
  if (nhe) return { ...L, nhanh: (L.nhanh || 1) * 1.12, nen: (L.nen || 0) + .02, day, ...them };
  const m = tru || bay ? .35 : 1;
  return { ...L, lay: (L.lay || 1) * cham, nhanh: L.nhanh || 1, nangNhip: [1.75, .85, bay || goc === 'kd_nhay_bo' ? 1.15 : 1.6], nen: (L.nen || 0) * .25, day, nghieng: (L.nghieng || 3) + 2, ghi: [...(L.ghi || []), [p1 + .07, .02, .035]],   // ghì ở đáy đà: lưỡi trĩu thêm một nhịp rồi mới thu
    tudo: L.tudo || [.5, .42, 96, 50], lang: L.lang || (bay ? undefined : [p1 + .03, 12]),
    da: [...(L.da || []), [p0 - .07, .13, { dx: -12 * truoc, dy: 18 * m * truoc, sp: -4 * m * truoc, xoay: -.14 * sau * truoc }], [p1 + .08, .16, { dx: 14 * theo, dy: 22 * m * theo, sp: 7 * theo, hd: -4 * theo, xoay: .12 * sau * theo }]], ...them };
}
