/* Quyền cước cận thân, đặt khung bằng tay (3D): chỏ, gối, chưởng, nhảy đấm, đấm đất, lướt đấm. Bộ người thật (goc_quyen.js) không có mấy đòn này.
   Mỗi đòn = mốc thưa [giây, { kênh: giá trị }], kênh nào không ghi thì đi tiếp theo đường cong của nó. Mọi hướng tính theo hướng nhìn địch (+z), không theo thân.
   Kênh: x y z hông (đơn vị chiều dài chân) | hp np dp cúi hông, ngực, đầu (độ, + = cúi) | hy ny dw xoay (+ = sang trái) | hr nr dr nghiêng
   chân R / L: Rt [x, z] mũi bàn chân, Ra hướng mũi, Rp nhấc gót (- = nhấc mũi), Ry cao; Rw 0..1 = theo góc đùi Rd + gập gối Rg (0 trước, 90 xuống)
   tay R / L: Ru, Rv [ngang, cao] bắp, cẳng (ngang: 0 trước, + ra phía ngoài của tay đó; cao: + lên, quá 90 = lật ra sau); Rl hướng lòng bàn tay; Rn nắm 0..1; Rc 0..1 dựng cổ tay thành chưởng, Rb hướng ngón khi đó */
import * as THREE from 'three';
import { docCong as doc } from './goc_nga.js';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = x => (x = kep(x, 0, 1), x * x * (3 - 2 * x)), SS = ['Left', 'Right'];
const eul = (a, b, c) => Q().setFromEuler(new THREE.Euler(a * RAD, b * RAD, c * RAD, 'YXZ')), tia = (a, n) => { const m = Math.sqrt(Math.max(0, 1 - n * n)); return V3(n, -Math.sin(a * RAD) * m, Math.cos(a * RAD) * m); }, huong = (ng, cao, sg) => V3(sg * Math.sin(ng * RAD) * Math.cos(cao * RAD), Math.sin(cao * RAD), Math.cos(ng * RAD) * Math.cos(cao * RAD));
// thế thủ tay không, trùng thuQuyen()
const THU = { x: 0, y: .925, z: 0, hp: -4.5, hy: 43.8, hr: -1, np: .7, ny: 42.7, nr: -4.3, dp: 17, dw: 3, dr: -2, Rt: [-.068, .482], Ra: 31, Rp: 0, Ry: 0, Rw: 0, Rd: 90, Rg: 20, Lt: [.224, -.189], La: 51, Lp: 0, Ly: 0, Lw: 0, Ld: 90, Lg: 20,
  Ru: [29, -52], Rv: [-25.5, 23.4], Rl: [.91, .033, -.412], Rn: 1, Rc: 0, Rb: [0, .97, .25], Lu: [46, -54.6], Lv: [-11, 33.3], Ll: [-.975, .035, -.218], Ln: 1, Lc: 0, Lb: [0, .97, .25] };
// xo(a, o): tư thế viết như đang đứng thủ (hông 43,8 độ), rồi xoay cả thân, hai tay thêm a độ quanh trục đứng (+ = sang trái); góc cộng dồn quá 360 được
const xo = (a, o) => { const r = { ...o }, q = v => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }; for (const k of ['hy', 'ny']) if (k in o) r[k] = o[k] + a; for (const k of ['Lu', 'Lv']) if (o[k]) r[k] = [o[k][0] + a, o[k][1]]; for (const k of ['Ru', 'Rv']) if (o[k]) r[k] = [o[k][0] - a, o[k][1]]; for (const k of ['Ll', 'Rl']) if (o[k]) r[k] = q(o[k]); return r; };
const thu = (z, o = {}) => ({ ...THU, z, Rt: [THU.Rt[0], THU.Rt[1] + z], Lt: [THU.Lt[0], THU.Lt[1] + z], ...o });
export const CAN = {
  q_cho_ngang: { ten: 'Chỏ ngang', vao: .14, cham: .235, ra: .40, k: [[0, THU],
    [.14, { y: .85, z: -.05, hy: 60, ny: 72, np: 4, Lu: [104, -4], Lv: [-34, 12], Ru: [22, -40], Rv: [-20, 40], Lp: 6, Rt: [-.068, .49], Ry: 0 }],
    [.18, { hy: 34, Lu: [86, 0], Lv: [-56, 8], Ry: .05 }], [.21, { Rt: [-.068, .62] }],
    [.235, { y: .85, z: .20, hy: -2, ny: -26, np: 9, nr: 4, La: 8, Lp: 36, Lu: [4, 4], Lv: [-136, 4], Ll: [0, -1, 0], Ru: [44, -52], Rv: [-10, 42], Ry: 0 }],
    [.31, { z: .22, hy: -18, ny: -62, Lu: [-48, -4], Lv: [-178, -4], La: -4, Lp: 42 }], [.42, { Lu: [20, -58], Lv: [-84, 14], ny: -14 }], [.72, thu(.14)]] },
  q_cho_len: { ten: 'Chỏ hất lên', vao: .15, cham: .235, ra: .38, k: [[0, THU],
    [.15, { y: .78, z: -.02, hy: 32, ny: 20, np: 20, dp: 10, Ru: [38, -92], Rv: [0, 40], Lu: [40, -44], Lv: [-12, 48], Rt: [-.068, .49], Ry: 0 }],
    [.18, { Ry: .04 }], [.21, { Rt: [-.068, .58], Ru: [30, -50], Rv: [-10, 100] }],
    [.235, { y: .92, z: .24, hy: 52, ny: 44, np: 4, dp: 8, Ru: [12, 4], Rv: [-20, 146], Rl: [1, 0, 0], Ry: 0, Lp: 38, La: 40 }],
    [.28, { y: .95, z: .26, ny: 46, np: 0, Ru: [12, 20], Rv: [-20, 152] }], [.38, { Ru: [24, -34], Rv: [-24, 74], ny: 44 }], [.70, thu(.10)]] },
  q_cho_xuong: { ten: 'Chỏ bổ xuống', vao: .20, cham: .30, ra: .44, k: [[0, THU],   // cẳng tay trái luôn nằm trong một mặt phẳng đứng (Lu, Lv cùng hướng ngang): quét ngang là khuỷu bị xoay vòng, người dùng chê
    [.20, { y: .99, z: .05, hy: 52, ny: 60, np: -14, dp: 10, Lu: [18, 72], Lv: [-10, 164], Rp: 8, Lp: 26, Rt: [-.068, .52], Ry: .05 }],
    [.25, { Ry: .085 }], [.26, { Lu: [10, 34], Lv: [-10, 142] }], [.268, { Rt: [-.068, .70] }],
    [.30, { y: .73, z: .27, hy: 10, ny: -14, np: 30, dp: 22, Lu: [4, -14], Lv: [-10, 102], Ry: 0, Rp: 0, Lp: 40, La: 32, Ru: [52, -60], Rv: [-10, 26] }],
    [.35, { y: .65, z: .29, np: 40, ny: -18, Lu: [6, -30], Lv: [-10, 88] }], [.47, { y: .76, np: 20, ny: 14, Lu: [30, -52], Lv: [-11, 52] }], [.76, thu(.20)]] },
  q_goi: { ten: 'Thúc gối', vao: .15, cham: .26, ra: .44, k: [[0, THU],
    [.15, { y: .86, z: .04, hy: 42, ny: 34, np: 12, Ru: [24, -14], Rv: [-16, 30], Lu: [24, -14], Lv: [-16, 30], Rn: .6, Ln: .6, Rl: [0, -.6, -.8], Ll: [0, -.6, -.8], Lp: 40, Lw: 0 }],
    [.26, { y: .98, z: .27, hp: -32, hy: 6, ny: 12, np: -8, dp: 16, Lw: 1, Ld: -18, Lg: 122, Rp: 22, Ru: [44, -88], Rv: [-14, 2], Lu: [44, -88], Lv: [-14, 2], Rn: 1, Ln: 1 }],
    [.33, { y: .98, z: .29, np: -10, Lw: 1, Ld: -20, Lg: 124 }], [.54, { y: .90, z: .10, Lw: 0, Lp: 20 }], [.76, THU]] },
  q_goi_bay: { ten: 'Gối bay', vao: .20, cham: .42, ra: .74, k: [[0, THU],
    [.20, { y: .66, z: .06, hp: 14, np: 36, dp: 10, hy: 34, ny: 32, Ru: [150, -48], Rv: [120, -46], Lu: [150, -48], Lv: [120, -46], Lp: 40 }],
    [.31, { y: .98, z: .40, hp: -8, np: 8, Rp: 45, Ry: 0, Rt: [-.068, .482], Rw: 0, Lw: .8, Ld: 30, Lg: 90, Ru: [18, 6], Rv: [-12, 44], Lu: [18, 6], Lv: [-12, 44] }],
    [.42, { y: 1.26, z: .78, hp: -34, hy: 6, ny: 12, np: -4, dp: 16, Lw: 1, Ld: -24, Lg: 124, Rw: 1, Rd: 104, Rg: 50, Ru: [46, -90], Rv: [-14, -4], Lu: [46, -90], Lv: [-14, -4] }],
    [.50, { y: 1.18, z: .98, hp: -20, Lw: 1, Ld: -4, Lg: 104, Rw: 1, Rd: 78, Rg: 26 }],
    [.58, { Rw: 0, Rt: [-.068, 1.60], Rp: 0, Ry: .10, Ru: [36, -60], Rv: [-22, 20], Lu: [46, -60], Lv: [-14, 26] }],
    [.64, { y: .84, z: 1.10, hp: 6, np: 20, Ry: 0, Lw: .4, Lt: [.224, .92], Ly: .06, Lp: 30 }],
    [.70, { y: .75, z: 1.12, np: 24, Lw: 0, Ly: 0 }], [.94, thu(1.12)]] },
  q_chuong: { ten: 'Đơn chưởng', vao: .19, cham: .275, ra: .46, k: [[0, THU],
    [.19, { y: .80, z: -.06, hy: 58, ny: 72, np: 4, Lu: [140, -44], Lv: [4, 6], Ll: [0, 1, .1], Ln: .1, Rt: [-.068, .49], Ry: 0, Lc: .2 }],
    [.215, { Ry: .05, Lu: [124, -52] }], [.236, { Lu: [80, -78], Lv: [0, 10] }], [.255, { Rt: [-.068, .66], Lu: [14, -42] }],
    [.275, { y: .80, z: .20, hy: 4, ny: -22, np: 10, Lu: [2, -2], Lv: [-2, 4], Lc: 1, Ll: [0, 0, 1], Ln: 0, Ry: 0, La: 26, Lp: 26, Ru: [50, -70], Rv: [-20, 10] }],
    [.39, { y: .79, z: .22, ny: -28 }], [.82, thu(.18)]] },
  q_song_chuong: { ten: 'Song chưởng', vao: .22, cham: .315, ra: .50, k: [[0, THU],
    [.12, { Lu: [80, -84], Ru: [80, -84], Lv: [-4, 22], Rv: [-4, 22] }],
    [.22, { y: .72, z: -.07, hy: 20, ny: 12, np: 10, Lu: [166, -54], Lv: [2, 14], Ru: [166, -54], Rv: [2, 14], Ll: [0, 0, 1], Rl: [0, 0, 1], Ln: .1, Rn: .1, Lc: .9, Rc: .9, Rt: [-.068, .49], Ry: 0 }],
    [.25, { Ry: .05 }], [.268, { Lu: [84, -80], Ru: [84, -80], Lv: [-2, 10], Rv: [-2, 10] }], [.29, { Rt: [-.068, .72], Lu: [14, -44], Ru: [14, -44] }],
    [.315, { y: .82, z: .25, hy: 10, ny: 4, np: 12, Lu: [6, -4], Lv: [-6, 4], Ru: [6, -4], Rv: [-6, 4], Lc: 1, Rc: 1, Ln: 0, Rn: 0, Ry: 0, La: 30, Lp: 28 }],
    [.44, { y: .80, z: .27, np: 15 }], [.90, thu(.24)]] },
  q_nhay_dam: { ten: 'Nhảy đấm bổ', vao: .20, cham: .53, ra: .68, k: [[0, THU],
    [.20, { y: .66, z: .05, hp: 14, np: 36, dp: 8, Lu: [120, -60], Lv: [40, -40], Ru: [40, -80], Rv: [0, 0], Lp: 40, Ry: 0, Rt: [-.068, .482] }],
    [.31, { y: 1.0, z: .28, np: 4, Rp: 45, Lp: 60, Ru: [14, -34], Rv: [-14, 30], Lu: [116, -24], Lv: [6, 70], Rw: 0 }],
    [.42, { y: 1.26, z: .54, hp: -6, hy: 60, ny: 80, np: -14, dp: 24, Lu: [98, 18], Lv: [34, 143], Ru: [12, -28], Rv: [-14, 24], Rw: 1, Rd: 46, Rg: 70, Lw: 1, Ld: 100, Lg: 80 }],
    [.48, { y: 1.08, ny: 46, Lu: [44, 34], Lv: [2, 118], Rw: 0, Rt: [-.068, 1.32], Rp: 0, Ry: .13 }],
    [.53, { y: .80, z: .80, hp: 14, hy: 2, ny: -28, np: 36, dp: 28, Lu: [8, -20], Lv: [-6, -10], Ll: [0, -1, 0], Ru: [56, -66], Rv: [-24, 30], Ry: 0, Lw: 0, Lt: [.224, .62], Lp: 34, La: 30 }],
    [.575, { y: .66, z: .83, np: 48, ny: -36, Lu: [2, -46], Lv: [-12, -34] }], [.67, { y: .76, np: 24, ny: -2, Lu: [32, -58], Lv: [-14, 12] }], [.94, thu(.80)]] },
  q_dam_dat: { ten: 'Đấm đất', vao: .20, cham: .34, ra: .50, k: [[0, THU],
    [.20, { y: .97, z: .04, hy: 60, ny: 68, np: -12, dp: 16, Lu: [62, 40], Lv: [-10, 150], Rt: [-.068, .54], Ry: .04, Lp: 24 }],
    [.27, { y: .80, Lu: [36, 36], Lv: [-6, 112], np: 16, Rt: [-.10, .68] }], [.30, { Ry: 0 }],
    [.34, { y: .37, z: .22, hp: 40, hy: 20, ny: -6, np: 72, nr: -14, dp: 42, Lu: [10, -80], Lv: [-6, -68], Ll: [-.6, 0, -.8], Ru: [100, -30], Rv: [40, 10], Lp: 68, La: 20 }],
    [.375, { y: .30, np: 84, dp: 56, Lu: [30, -66], Lv: [-10, -62] }], [.44, { y: .39, np: 68, dp: 34, Lu: [14, -76], Lv: [-6, -62] }], [.60, { y: .68, np: 32, Lu: [32, -62], Lv: [-8, -6], Ru: [44, -54], Rv: [-16, 20], nr: -6 }], [.84, thu(.16)]] },
  q_luot_dam: { ten: 'Lướt đấm', vao: .16, cham: .36, ra: .56, k: [[0, THU],
    [.16, { y: .72, z: .10, hp: 10, np: 28, ny: 58, hy: 50, Lu: [130, -46], Lv: [0, 0], Lp: 34, Rt: [-.068, .482], Ry: 0 }],
    [.21, { Ry: .09 }], [.28, { y: .80, z: .54, np: 22, ny: 60, Lu: [122, -44], Lv: [0, 0], Rp: -10, Lp: 62 }], [.315, { Lu: [84, -76], Lv: [0, 6] }], [.335, { Rt: [-.068, 1.32], Lu: [14, -40] }],
    [.36, { y: .73, z: .82, hy: 0, ny: -28, np: 16, Lu: [0, 0], Lv: [-2, 2], Ll: [0, -1, 0], Ry: 0, Rp: 0, Lt: [.20, .10], Lp: 66, La: 20, Ru: [50, -60], Rv: [-15, 25] }],
    [.44, { y: .72, z: .85, ny: -34 }], [.60, { z: .84, Lt: [.21, .40], Ly: .08, Lp: 40 }], [.90, thu(.84)]] },
  // ---- lô 2 (2026-12-27). lap = đoạn lặp được
  thu_quyen: { ten: 'Thủ thế, thở (tay không)', vao: 0, cham: 1.2, ra: .10, lap: [0, 2.4], k: [[0, THU], [.6, { y: .918, z: .008, np: -1.2, dp: 17.5, Ru: [30, -50], Rv: [-24.5, 25.5], Lu: [47, -52.6], Lv: [-10, 35.4] }], [1.2, { y: .897, z: .006, np: 2.5, dp: 17, ny: 41 }], [1.8, { y: .904, z: -.008, np: 3, dp: 16.5, Ru: [28, -53.5], Rv: [-26, 21.8], Lu: [45, -56], Lv: [-12, 31.6] }], [2.4, THU]] },
  tho_quyen: { ten: 'Đứng nghỉ, thở (tay không)', vao: .46, cham: 1.7, ra: .50, lap: [.55, 3.55], k: [[0, THU], [.18, { Rt: [-.08, .40], Ry: .045, Rp: 8, y: .935, z: -.05 }],
    [.42, { y: .970, z: -.10, ny: 24, np: 1, nr: 0, hr: 0, dp: 6, Ru: [44, -79], Rv: [14, -66], Lu: [44, -79], Lv: [14, -66], Rt: [-.10, .16], Ra: 14, Ry: 0, Rp: 0, Lp: 0, x: .02, hy: 28, hp: -1, dw: 2, Rl: [1, 0, -.2], Ll: [-1, 0, -.2], Rn: .35, Ln: .35 }], [.55, { y: .970, z: -.10, ny: 24, np: 1, nr: 0, hr: 0, dp: 6, Ru: [44, -80], Rv: [14, -68], Lu: [44, -80], Lv: [14, -68], Rt: [-.10, .16], Ra: 14, Ry: 0, Rp: 0, Lp: 0, x: .02, hy: 28, hp: -1, dw: 2, Rl: [1, 0, -.2], Ll: [-1, 0, -.2], Rn: .35, Ln: .35 }],
    [1.7, { y: .977, z: -.092, np: -5.5, dp: 3, Ru: [54, -72], Rv: [22, -61], Lu: [54, -72], Lv: [22, -61] }], [2.7, { y: .966, z: -.106, np: 3.2, dp: 8, Ru: [43, -81], Rv: [13, -69], Lu: [43, -81], Lv: [13, -69] }],
    [3.55, { y: .970, z: -.10, ny: 24, np: 1, nr: 0, hr: 0, dp: 6, Ru: [44, -80], Rv: [14, -68], Lu: [44, -80], Lv: [14, -68], Rt: [-.10, .16], Ra: 14, Ry: 0, Rp: 0, Lp: 0, x: .02, hy: 28, hp: -1, dw: 2, Rl: [1, 0, -.2], Ll: [-1, 0, -.2], Rn: .35, Ln: .35 }], [3.67, { Ry: .02, Rp: 12, Rt: [-.10, .17] }], [3.80, { Ry: .06, Rp: 8, Rt: [-.085, .34] }], [3.92, { Ry: 0, Rp: 0, Rt: [-.068, .482] }], [4.15, THU]] },
  // hai tay vòng rộng từ dưới lên quá đầu (hít vào), ép xuống đan điền (thở ra), gồng một nhịp
  van_khi: { ten: 'Vận khí', vao: .40, cham: 2.10, ra: 2.50, k: [[0, THU], [.18, { Rt: [-.20, .30], Ry: .05, y: .90 }],
    [.40, { x: .0, y: .86, z: .02, hp: 0, hy: 6, hr: 0, np: 6, ny: 4, nr: 0, dp: 14, dw: 0, dr: 0, Rt: [-.34, .14], Ra: -26, Ry: 0, Lt: [.224, -.189], La: 32, Lp: 0, Ru: [30, -82], Rv: [-22, -58], Lu: [30, -82], Lv: [-22, -58], Rl: [.3, .6, -.8], Ll: [-.3, .6, -.8], Rn: .15, Ln: .15 }],
    [.80, { y: .92, np: -2, dp: 6, Ru: [84, -30], Rv: [78, -10], Lu: [84, -30], Lv: [78, -10], Rl: [.1, 1, .1], Ll: [-.1, 1, .1] }], [1.20, { y: .945, np: -8, dp: -4, Ru: [70, 40], Rv: [30, 84], Lu: [70, 40], Lv: [30, 84], Rl: [.8, .1, .6], Ll: [-.8, .1, .6], Rn: .1, Ln: .1 }],
    [1.45, { y: .93, np: -3, dp: 6, Ru: [60, 0], Rv: [-52, 40], Lu: [60, 0], Lv: [-52, 40], Rl: [.2, -.9, .2], Ll: [-.2, -.9, .2] }], [1.80, { y: .81, z: .0, np: 10, dp: 14, Ru: [56, -58], Rv: [-34, -26], Lu: [56, -58], Lv: [-34, -26], Rl: [.1, -1, .1], Ll: [-.1, -1, .1], Rn: .1, Ln: .1 }],
    [1.95, { Rn: 1, Ln: 1, Ru: [100, -60], Rv: [-14, -4], Lu: [100, -60], Lv: [-14, -4] }], [2.10, { y: .755, z: -.02, np: -1, dp: 10, Ru: [150, -44], Rv: [8, 6], Lu: [150, -44], Lv: [8, 6], Rl: [.1, 1, -.1], Ll: [-.1, 1, -.1], Rn: 1, Ln: 1 }], [2.22, { y: .775, np: -5, dp: 5 }], [2.34, { y: .762, np: -3 }],
    [2.50, { x: 0, y: .772, z: -.02, hy: 6, ny: 4, np: -4, dp: 7, Ru: [152, -42], Rv: [8, 8], Lu: [152, -42], Lv: [8, 8], Rl: [.1, 1, -.1], Ll: [-.1, 1, -.1], Rt: [-.34, .14], Ra: -26, Lt: [.224, -.189], La: 32, Ry: 0, Rn: 1, Ln: 1 }], [2.70, { Rt: [-.22, .30], Ry: .05, y: .86, Ru: [90, -62], Rv: [-10, 14], Lu: [90, -62], Lv: [-10, 14] }], [2.95, THU]] },
  // bước chân trái vượt lên, xoay lưng theo chiều kim đồng hồ, lưng nắm đấm phải quật tới
  q_xoay_lung: { ten: 'Xoay người đấm lưng tay', vao: .13, cham: .47, ra: .66, xoay: 1, k: [[0, THU], [.13, { y: .82, z: .03, hy: 66, ny: 80, np: 10, Lp: 34, Ru: [12, -36], Rv: [-44, 36], Lu: [48, -62], Lv: [-8, 18], Ry: 0, Rp: 0, Rt: [-.068, .482], Ra: 24, Lt: [.224, -.189], Ly: 0, dw: 4 }],
    [.20, { Lt: [.27, .42], Ly: .07, Lp: 16, La: 0 }], [.25, { Lt: [.235, .87], Ly: .035, Lp: 0 }], [.28, { ...xo(-105, { hy: 43.8, ny: 36, Ru: [2, -20], Rv: [-112, 26], Rl: [.6, 0, -.8], Lu: [44, -62], Lv: [-10, 14], Ll: [-.975, .035, -.218] }), y: .84, z: .42, np: 10, dw: -36, Lt: [.224, .951], Ly: 0, Lp: 0, La: -48, Ra: -34, Rp: 22, Ry: 0 }],
    [.31, { Rt: [-.068, .482], Rp: 48, Ra: -80, Ry: 0 }], [.36, { ...xo(-208, { hy: 43.8, ny: 30, Ru: [-14, -10], Rv: [-140, 6], Rl: [.6, 0, -.8], Lu: [40, -50], Lv: [-16, 36], Ll: [-.975, .035, -.218] }), y: .88, z: .74, np: 9, dw: -268, La: -165, Lp: 26, Lt: [.224, .951], Rt: [.52, .70], Ry: .10, Rp: 34, Ra: -160 }],
    [.42, { ...xo(-284, { Ru: [-16, 2], Rv: [-90, 4] }), dw: -345, Rt: [.42, 1.36], Ry: .09, Rp: 10, Ra: -262 }],
    [.47, { ...xo(-338, { hy: 43.8, ny: 50, Ru: [26, 2], Rv: [18, 3], Rl: [.5, -.2, -.85], Lu: [84, -44], Lv: [6, 26], Ll: [-.975, .035, -.218] }), y: .82, z: 1.10, np: 7, dw: -356, La: -290, Lp: 34, Rt: [-.068, 1.622], Ry: 0, Rp: 0, Ra: -329 }],
    [.55, { ...xo(-352, { hy: 43.8, ny: 30, Ru: [38, -4], Rv: [30, 0], Lu: [84, -46], Lv: [6, 24] }), y: .81, z: 1.13, np: 8, dw: -357 }], [.64, { ...xo(-353, { Ru: [38, -8], Rv: [26, 0] }) }], [.70, { Lt: [.224, .951], La: -300, Lp: 14, Rt: [-.068, 1.622], Ry: 0, Rp: 0, Ra: -329 }],
    [.96, { ...THU, ...xo(-360, { hy: 43.8, ny: 42.7, Ru: THU.Ru, Rv: THU.Rv, Rl: THU.Rl, Lu: THU.Lu, Lv: THU.Lv, Ll: THU.Ll }), z: 1.14, dw: -357, Rt: [-.068, 1.622], Ra: -329, Lt: [.224, .951], La: -309 }]] },
  // tụ khí ở hông trái, tay phải chắn trước, thân ép xuống dần; rồi bước dài đẩy ra, giữ tư thế
  q_chuong_mot: { ten: 'Chưởng công pháp một tay', vao: .34, cham: 1.12, ra: 1.62, k: [[0, THU], [.20, { y: .86, z: -.04, hy: 54, ny: 62, np: 2, Lu: [104, -66], Lv: [0, 16], Ll: [0, .9, -.4], Ln: .1, Lc: .1, Ru: [18, -36], Rv: [-22, 50], Rl: [.3, -.1, .95], Rn: 0, Rc: .8 }],
    [.34, { y: .80, z: -.08, hy: 60, ny: 74, np: 0, Lu: [146, -46], Lv: [4, 2], Ll: [0, 1, .1], Ln: .1, Lc: .1, Ru: [14, -24], Rv: [-18, 48], Rl: [.2, 0, 1], Rn: 0, Rc: 1, Rt: [-.068, .49], Ry: 0, Lt: [.224, -.189], Lp: 0 }],
    [.52, { y: .77, np: -4, Lu: [150, -40] }], [.68, { y: .785, np: 0, Lu: [147, -45] }], [.82, { y: .755, np: -4 }], [.98, { y: .745, z: -.11, hy: 63, ny: 80, np: -2, dp: 18, Lu: [152, -42], Lv: [6, 0], Ru: [10, -18], Rv: [-16, 44], Rt: [-.068, .49], Ry: 0, Lc: .1, Rc: 1 }],
    [1.03, { Lt: [.224, -.189], Ly: 0, Lp: 18, Ry: .06, y: .78, z: 0, hy: 50, Lu: [124, -56], Lv: [2, 6] }], [1.065, { Lu: [80, -78], Lv: [0, 10] }], [1.085, { Lt: [.224, -.10], Ly: .03 }], [1.09, { Rt: [-.068, .84], Lu: [14, -42], Ry: .03 }],
    [1.12, { y: .765, z: .33, hy: 0, ny: -28, np: 12, dp: 18, Lu: [2, 0], Lv: [-2, 5], Lc: 1, Ll: [0, 0, 1], Ln: 0, Ry: 0, Rt: [-.068, .86], La: 24, Lp: 16, Lt: [.224, -.05], Ly: 0, Ru: [78, -56], Rv: [20, -30], Rl: [.3, -.9, 0], Rc: .3, Rn: .5 }],
    [1.26, { y: .745, z: .36, ny: -34, np: 14, Lu: [0, 0], Lv: [-2, 4] }], [1.62, { y: .75, z: .355, ny: -32, np: 13, Lu: [2, -1], Lv: [-2, 4], Lc: 1, Lp: 10, La: 26, Lt: [.224, -.03], Ly: 0, Rt: [-.068, .86] }], [1.82, { Lt: [.23, .10], Ly: .06, Lp: 22, Ln: .5 }], [2.05, thu(.378)]] },
};
const TRE = { nguc: 0, dau: .01, bap: -.008, cang: -.020 }, TACH = new Set(['Rt', 'Lt', 'Ru', 'Rv', 'Rl', 'Rb', 'Lu', 'Lv', 'Ll', 'Lb']), DC = {};
for (const id in CAN) { const C = DC[id] = {}, D = CAN[id]; for (const [t, o] of D.k) for (const q in o) if (TACH.has(q)) o[q].forEach((v, i) => (C[q + i] ||= []).push([t, v])); else (C[q] ||= []).push([t, o[q]]); D.T = D.k.at(-1)[0]; }
// Tay gần thẳng thì hướng khuỷu không xác định, lòng bàn tay song song cẳng tay cũng vậy: tính thẳng từng khung sẽ LẬT 180 độ trong một khung.
// Nướng sẵn hai hướng đó theo khung mang dọc đường tay (không tự xoắn), rồi làm mượt có trọng số: chỗ nào rõ hướng thì theo, chỗ mơ hồ thì nối êm.
const BUOC = 1 / 240, SIG = .022, NUONG = {}, ngang_ = (x, e) => x.clone().addScaledVector(e, -x.dot(e));
function muot(truc, tho) {
  const n = truc.length, moc = [], g = [], w = []; let m = ngang_(tho[0], truc[0]); if (m.length() < .01) m = ngang_(V3(.3, 1, .2), truc[0]); moc[0] = m.normalize();
  for (let i = 1; i < n; i++) moc[i] = ngang_(moc[i - 1].clone().applyQuaternion(Q().setFromUnitVectors(truc[i - 1], truc[i])), truc[i]).normalize();
  let cu = 0; for (let i = 0; i < n; i++) { const p = ngang_(tho[i], truc[i]), d = p.length(); w[i] = em((d - .08) / .3) + 1e-5; let a = d > 1e-4 ? Math.atan2(V3().crossVectors(moc[i], p).dot(truc[i]), moc[i].dot(p)) : cu; a += Math.round((cu - a) / (2 * Math.PI)) * 2 * Math.PI; g[i] = a; if (w[i] > .02) cu = a; }
  const R = Math.ceil(SIG * 3 / BUOC), ra = []; for (let i = 0; i < n; i++) { let s = 0, t = 0; for (let j = Math.max(0, i - R); j <= Math.min(n - 1, i + R); j++) { const k = w[j] * Math.exp(-.5 * ((i - j) * BUOC / SIG) ** 2); s += k; t += k * g[j]; } ra[i] = moc[i].clone().applyQuaternion(Q().setFromAxisAngle(truc[i], t / s)); }
  return ra;
}
const layTay = (C, c, sg, t) => { const g = (q, d) => doc(C[q], t + d); return { u: huong(g(c + 'u0', TRE.bap), g(c + 'u1', TRE.bap), sg), v: huong(g(c + 'v0', TRE.cang), g(c + 'v1', TRE.cang), sg), l: V3(g(c + 'l0', 0), g(c + 'l1', 0), g(c + 'l2', 0)).normalize(), b: V3(g(c + 'b0', 0), g(c + 'b1', 0), g(c + 'b2', 0)).normalize(), ch: em(doc(C[c + 'c'], t)) }; };
function nuong(id) { if (NUONG[id]) return NUONG[id]; const C = DC[id], n = Math.ceil(CAN[id].T / BUOC) + 2, r = NUONG[id] = {}; for (const s of SS) { const c = s[0], K = Array.from({ length: n }, (_, i) => layTay(C, c, c === 'L' ? 1 : -1, i * BUOC)), e = K.map(k => k.u.clone().add(k.v).normalize()); r[s] = { cuc: muot(e, K.map(k => k.u)), l: muot(K.map(k => k.v.clone().lerp(k.b, k.ch).normalize()), K.map(k => k.l)) }; } return r; }
const docNuong = (a, t) => { const x = kep(t / BUOC, 0, a.length - 1.001), i = Math.floor(x); return a[i].clone().lerp(a[i + 1], x - i).normalize(); };
export function khungCan(id, B, t) {
  const C = DC[id], g = (q, d = 0) => doc(C[q], t + d), v3 = (q, d) => V3(g(q + 0, d), g(q + 1, d), g(q + 2, d)), r = { chan: {}, tay: {}, na: {}, vay: 1, bat: 0, dat: 1, nam: 0, tk: 1 };
  r.hong = V3(g('x') * B, g('y'), g('z') * B); r.qh = eul(g('hp'), g('hy'), g('hr')); r.qn = eul(g('np', TRE.nguc), g('ny', TRE.nguc), g('nr', TRE.nguc)); r.qd = eul(g('dp', TRE.dau), g('dw', TRE.dau), g('dr', TRE.dau));
  for (const s of SS) { const c = s[0], sg = c === 'L' ? 1 : -1, w = em(g(c + 'w')), pit = g(c + 'p'), a = g(c + 'a'), m = .16 * Math.cos(pit * RAD); let F = eul(pit, a, 0); const p = V3(g(c + 't0') - m * Math.sin(a * RAD), Math.max(0, g(c + 'y') + .15 * Math.sin(pit * RAD)), g(c + 't1') - m * Math.cos(a * RAD)); p.x *= B; p.z *= B;
    const goi = V3(0, 0, 1).applyQuaternion(eul(g('hp'), CAN[id].xoay ? a : a * .85, 0)); if (w > 0) { const d = g(c + 'd'), k = d + g(c + 'g'); p.lerp(V3(sg * .11, 0, 0).add(r.hong).addScaledVector(tia(d, sg * .05), .5).addScaledVector(tia(k, sg * .02), .5), w); goi.lerp(tia((d + k) / 2 - 90, sg * .05), w); F = F.clone().slerp(eul(k - 90 + 28, 0, 0), w); }
    r.chan[s] = { p, goi, yaw: a * RAD, chuc: pit * RAD, F, Ft: F.clone().multiply(eul(-kep(pit, 0, 55) * (1 - w), 0, 0)), theo: w };
    const u = huong(g(c + 'u0', TRE.bap), g(c + 'u1', TRE.bap), sg), v = huong(g(c + 'v0', TRE.cang), g(c + 'v1', TRE.cang), sg), N = nuong(id)[s], l = docNuong(N.l, t), T = r.tay[s] = { u, v, l, cuc: docNuong(N.cuc, t) }, ch = em(g(c + 'c')); r.na[s] = g(c + 'n');
    if (ch > 0) { const d = v.clone().lerp(v3(c + 'b').normalize(), ch).normalize(); T.bd = d; T.bcai = V3().crossVectors(d, l).multiplyScalar(-sg); } }
  return r;
}
