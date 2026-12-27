/* Né thân: 2D chỉ thấy một mặt phẳng nên có đoạn lưỡi kiếm xiên qua ngực, đùi. Mỗi miếng mở tay kiếm ra ngoài một chút đúng đoạn đó rồi trả về.
   TRANH[id] = [[từ, tới (giây chung nam nữ, chưa nhân nhịp), bắp ngang, bắp cao, cẳng ngang, cẳng cao, góc kiếm, xoay cẳng (độ)], vào, ra (giây)]. Số do máy tìm (đo lưỡi cắt lưới thân), đổi đòn thì phải đo lại. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), RAD = Math.PI / 180, em = x => (x = Math.min(1, Math.max(0, x)), x * x * (3 - 2 * x)), Y = V3(0, 1, 0);
export const TRANH = {
  kd_dam_giua: [[.133, .3, 3, -1, -10, -1, 1, 1, .12, .12]],
  kd_dam_thap: [[.133, .333, 2, -1, -2, 14, 1, 1, .12, .12]],
  kd_dam_khong: [[.133, .533, 5, -1, -10, 2, -1, 1, .12, .12]],
  kd_dam_cao: [[.15, .233, 1, 1, -5, 1, 1, 0, .12, .12]],
  kd_nhay_bo: [[.24, .345, 7, 8, -5, 6, 1, 2, .12, .12], [1, 1.033, 1, 8, -1, 1, 0, 0, .12, .12]],
  kd_cheo_len: [[.06, .08, 5, -1, -5, -1, 0, 0, .06, .12]],
  kd_quet_cao: [[.06, .08, 14, 0, -5, -1, 0, 0, .06, .12]],
  kd_xoay: [[.06, .08, 3, -1, -5, 1, 0, 0, .06, .12]],
  kd_nhay_hat: [[.075, .09, 2, -1, -5, -1, 0, 0, .06, .12]],
  kd_quet_giua: [[.075, .09, 1, -1, -2, 1, 0, 0, .06, .12]],
  kd_hat: [[.075, .09, 1, 0, -5, -1, 0, 0, .06, .12]],
  kd_lui_chem: [[.045, .07, 9, 0, -5, -1, 0, 0, .045, .12]],
  do_: [[0, .02, 3, 11, 0, -1, 0, 13, .05, .12], [.66, 1.16, 20, 9, -2, -1, 0, 0, .12, .12]],
  kd_cheo_xuong: [[.615, .76, -1, -30, -3, 8, -1, 6, .12, .12]],
  kd_thuc_chuoi: [[.08, .12, 1, -1, -5, 1, 0, 0, .06, .12], [.32, .345, 1, 6, -1, -1, 0, 0, .12, .12]],
  kn_nhay: [[.133, .167, 5, 11, -5, 1, 0, 0, .12, .12]],
  noi_4: [[.5, .57, -25, 28, 16, 17, 0, -1, .12, .12]],
  noi_5: [[1.2, 1.25, -2, -20, -3, 7, -8, 9, .12, .12]],
  tr_lon: [[.1, .15, 1, -1, -2, 1, 0, 0, .1, .12]],
  tr_guc: [[.4, .567, 9, 11, -5, -1, 0, 0, .12, .12]],
  // lô 4: đốc kiếm né đùi phải lúc thu về (nữ chạm nhiều hơn nam)
  tr_bung: [[.32, .84, 0, 0, 0, 24, 0, 0, .14, .16]],
  tr_dau: [[.30, .60, 0, 0, 0, 24, 0, 0, .14, .16]],
  tr_chan: [[.46, .79, 0, 0, 0, 12, 0, 0, .14, .16]],
  tr_pha: [[.70, 1.02, 0, 24, 0, 0, 0, 0, .14, .16]],
  tr_nhe: [[.30, .50, 0, 0, 0, 14, 0, 0, .12, .16]],
  dau_hang: [[2.30, 2.62, 0, 12, 0, 26, 0, 0, .14, .16]],   // lô 5
  lon_toi: [[.64, .76, 0, 0, 0, 18, 0, 0, .08, .16]],
  lon_ngang: [[.64, .76, 0, 0, 0, 18, 0, 0, .08, .16]],
  dao_cheo_xuong: [[.46, .70, -5, -20, -36, 0, 0, 0, .09, .14]], dao_nhay_hat_t: [[.34, .38, 0, 0, -14, 0, 0, 0, .08, .14]], dao_nen_dau: [[.62, .96, 0, 12, 0, 10, 0, 0, .10, .16]], dao_nhay_bo: [[.84, .98, 0, 16, 0, 24, 0, 0, .10, .16]], dao_bo_dat: [[.66, .76, 10, 8, 0, 8, 0, 0, .08, .14]],   // đao: chuôi dài hơn kiếm 3 cm
  dao_nen_ca: [[1.0, 1.12, 0, 0, 0, 10, 0, 0, .14, .16]],
  tr_choang: [[.3, .667, 34, 15, -4, 6, 18, 13, .12, .12], [1.03, 1.88, -1, 16, -1, -8, -9, 1, .12, .12]],
};
const quay = (v, ngang, cao) => { v.applyAxisAngle(Y, ngang); const n = V3(v.z, 0, -v.x); if (n.lengthSq() > 1e-6) v.applyAxisAngle(n.normalize(), -cao); };
export function tranh(id, t, r) { const L = TRANH[id], T = r.tay.Right; if (!L || !T.song || !T.u) return r; T.u = T.u.clone(); T.v = T.v.clone(); T.song = T.song.clone();
  for (const [a, b, ua, ue, va, ve, g, x, vao = .10, ra = .10] of L) { const w = em((t - a + vao) / vao) * em((b + ra - t) / ra) * RAD; if (w <= 0) continue; quay(T.u, ua * w, ue * w); quay(T.v, va * w, ve * w); quay(T.song, va * w, ve * w); T.song.applyAxisAngle(T.v.clone().normalize(), x * w); T.goc += g * w / RAD; } return r; }
