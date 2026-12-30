/* Máy trận hai người (2026-12-28), dùng cho trang thử dau_2nguoi.html, chưa nối game. Không đụng tới giao diện.
   Mỗi người có chuỗi động tác riêng (dienDon) trong hệ riêng, giải khung ở gốc rồi mới đặt ra sân bằng { x, z, h }: máy khung không chịu được người đã xoay sẵn.
   Trúng đòn đo bằng hình: điểm đánh (lưỡi kiếm, bàn tay, bàn chân) đi nhanh và chạm vào thân đối thủ. Số trong CF đều là số tạm. */
import * as THREE from 'three'; import { dienDon, khungBi, theoBi, khung2, HAI } from './goc_2d.js'; import { NGA, tronKhung } from './goc_nga.js'; import { DI } from './goc_di.js'; import { NGAN } from './goc_ngan.js'; import { dienCap, datBi, VAT } from './goc_vat.js';
export const CF = { mau: 100, the: 100, hoiThe: 14, choHoi: 1.2, gan: .62, xaSan: 16, dungHinh: .06, dungNang: .11, doLot: .15, vat: 1.25, hut: [1.5, 2.6], dong: 1 / 120, di: 1.7,
  // khinh công: g: rơi (m/s2), nhay: vận tốc bật, voi: đòn thường tự lướt thêm mấy mét, luot: tốc độ lướt, xaLao: lướt đánh từ xa nhất, masat: trượt đất, nhanh: nhịp ra đòn và thu đòn
  g: 14, nhay: 9, voi: 1.1, luot: 17, xaLao: 9, masat: 4.2, nhanh: 1.5,
  // chiêu: hồi (giây), tầm bắt đầu, lướt qua địch xa thêm mấy mét
  tamChieu: 8, qua: 1.75 };
// nhat: mấy nhát; nga: kiểu ngã; thap: quét chân; diem: tay | chan | goi | kiem; nhanh: nhịp riêng
const d_ = (mau, the, o = {}) => ({ mau, the, nhat: 1, ...o });
export const DON = {
  q_dam_truoc: d_(4, 8, { diem: 'tay' }), q_dam_sau: d_(5, 10, { diem: 'tay' }), q_moc_truoc: d_(6, 12, { diem: 'tay' }), q_song_chuong: d_(12, 24, { diem: 'tay', nga: 'tr_van', nang: 1, bay: [5.5, 5] }), q_moc_len: d_(8, 18, { diem: 'tay', nga: 'tr_khong', nang: 1, bay: [.5, 9] }), da_quet: d_(7, 16, { diem: 'chan', nga: 'tr_ngua', thap: 1 }), q_luot_dam: d_(10, 22, { lao: 1, diem: 'tay', nga: 'tr_van', nang: 1, bay: [4.5, 4.5] }), q_nhay_dam: d_(12, 24, { khong: 1, diem: 'tay', nga: 'tr_van', nang: 1, bay: [4, 4.5] }),
  kd_cheo_xuong: d_(7, 11), kd_quet_giua: d_(7, 11), kd_cheo_len: d_(8, 13), kd_bo: d_(12, 24, { nga: 'tr_van', nang: 1, bay: [5, 4.5] }), kd_hat: d_(9, 18, { nga: 'tr_khong', nang: 1, bay: [.5, 9] }), kd_quet_thap: d_(8, 16, { nga: 'tr_ngua', thap: 1 }), kd_dam_khong: d_(11, 22, { lao: 1, nga: 'tr_van', nang: 1, bay: [4.5, 4.5] }), kd_nhay_bo: d_(13, 26, { khong: 1, nga: 'tr_van', nang: 1, bay: [4, 4.5] }) };
// giây (của động tác) lúc đòn chạm địch khi đứng vừa tầm
const CHAM = { q_dam_truoc: .18, q_dam_sau: .26, q_moc_truoc: .33, q_song_chuong: .36, q_moc_len: .23, da_quet: .28, q_luot_dam: .40, q_nhay_dam: .44, kd_cheo_xuong: .31, kd_quet_giua: .45, kd_cheo_len: .42, kd_bo: .41, kd_hat: .43, kd_quet_thap: .53, kd_dam_khong: .50, kd_nhay_bo: .62 };
// đoạn không chạm đất của động tác [rời đất, chạm đất]: còn ở trên cao thì động tác chậm lại để vừa kịp lúc đáp
const KHONG = { kn_nhay: [.27, .60], tp_khong_sau: [.21, .60], tr_van: [.06, .51], tr_khong: [.12, .69], tr_ngua: [.12, .54], q_nhay_dam: [.27, .48], kd_nhay_bo: [.39, .72], kd_dam_khong: [.27, .63] };
// rời đất thì bật với vận tốc nào [ngang theo hướng mặt, lên]
const BAT = { kn_nhay: [0, CF.nhay], tp_khong_sau: [-5, 5] };
for (const k in DON) { DON[k].diem ||= 'kiem'; DON[k].tam = { q_moc_len: .68, q_song_chuong: .72, q_luot_dam: .74, q_nhay_dam: .70, kd_nhay_bo: 1.0, kd_dam_khong: 1.3, q_dam_truoc: .80, q_dam_sau: .80, q_moc_truoc: .66 }[k] || (DON[k].diem === 'kiem' ? 1.25 : .86); }   // tam: khoảng cách đánh vừa tay
export const BO = { tay: { chuoi: ['q_dam_truoc', 'q_dam_sau', 'q_moc_truoc', 'q_song_chuong'], len: 'q_moc_len', xuong: 'da_quet', lao: 'q_luot_dam', bo: 'q_nhay_dam', ne: 'tp_khong_sau', do_: 'q_do_cao' }, kiem: { chuoi: ['kd_cheo_xuong', 'kd_quet_giua', 'kd_cheo_len', 'kd_bo'], len: 'kd_hat', xuong: 'kd_quet_thap', lao: 'kd_dam_khong', bo: 'kd_nhay_bo', ne: 'tp_khong_sau', do_: 'do_' } };
// chiêu «lướt chém ba nhát»: lay: thu thế, qua: lướt xuyên qua địch, thu: đà cuối (giây); u0: vào động tác từ giây nào; D: đòn tính trúng; vong: dải kiếm khí (nghieng: pháp tuyến [ngang, lên, tới])
// tuyệt chiêu «mưa kiếm»: tu: tụ kiếm (giây, bị đánh trúng lúc này thì vỡ chiêu), loat x moi thanh, cách nhau nhip giây, rơi mất roi giây; bam: vùng rơi đuổi theo địch nhanh nhất mấy m/s; ban, banLon: bán kính trúng; cao: đàn kiếm ở mấy mét
// chưởng (tay không): nhip: [giây của chiêu, giây của động tác]; tBan: giây đẩy chưởng ra (trước đó là dồn khí); tam: bay xa mấy mét; toc: m/s; cao: cao hơn mức này (mét, chân rời đất) thì chưởng lọt qua dưới
export const CHIEU = { chuong: { ten: 'Chưởng', hoi: 8, chuong: 1, tay: 1, nhip: [[0, 0], [.16, .40], [.42, 1.00], [.52, 1.16], [.90, 1.42], [1.28, 2.15]], tBan: .52, tam: 7, toc: 20, cao: .95, D: d_(22, 32, { diem: 'tay', nga: 'tr_van', nang: 1, bay: [6.5, 5] }) },
 mua_kiem: { ten: 'Mưa kiếm', hoi: 20, mua: 1, tu: 1.15, loat: 8, moi: 7, nhip: .13, roi: .17, bam: 4.5, ban: 1.15, banLon: 1.6, cao: 3.55, lonRoi: .15, D: d_(2, 5, { diem: 'kiem', day: .6, khung: .015 }), DL: d_(20, 34, { diem: 'kiem', nga: 'tr_van', nang: 1, bay: [6, 5.5] }) },
 luot_ba: { ten: 'Lướt chém ba nhát', hoi: 8, nhat: [
  { id: 'kd_quet_giua', u0: .12, lay: .30, qua: .13, thu: .13, D: d_(9, 18, { diem: 'kiem' }), vong: { nghieng: [-.58, .80, .14], R: 1.70, rong: 1.10, cung: 5.6, chieu: -1 } },
  { id: 'kd_cheo_len', u0: .16, lay: .12, qua: .12, thu: .13, D: d_(9, 16, { diem: 'kiem', nga: 'tr_khong', nang: 1, bay: [.3, 7.2] }), vong: { nghieng: [-.78, .50, -.38], R: 1.75, rong: 1.15, cung: 5.6, chieu: 1 } },
  { id: 'kd_nhay_bo', u0: .30, lay: .24, qua: .14, thu: .16, tren: 1, D: d_(15, 26, { diem: 'kiem', nga: 'tr_van', nang: 1, khong: 1, bay: [6, 5] }), vong: { nghieng: [-.95, .25, .16], R: 2.05, rong: 1.40, cung: 5.2, chieu: -1 } }] } };
const GIU = { q_do_cao: .30, do_: .30 };   // giây ở giữa lúc đang che: giữ đỡ thì đứng lại ở đây
const VAT_GAN = ['vq_om_quat', 'vq_be_ngua', 'vq_ghi_goi', 'vq_qua_lung', 'vq_bop_co', 'vq_dap_hat', 'vq_giat_vang'];
const V = (...a) => new THREE.Vector3(...a), Y = V(0, 1, 0), kep = (x, a, b) => Math.min(b, Math.max(a, x)), W = b => b.getWorldPosition(V());
const DAY_ID = new Set(['tr_bat', 'tr_day', 'tr_chong', 'tr_lan_toi', 'tr_lan_lui']);
// khoảng cách từ điểm p tới đoạn a-b
const toiDoan = (p, a, b) => { const d = b.clone().sub(a), t = kep(p.clone().sub(a).dot(d) / Math.max(1e-9, d.lengthSq()), 0, 1); return p.distanceTo(d.multiplyScalar(t).add(a)); };
const haiDoan = (a, b, c, d) => { let m = 9; for (let i = 0; i <= 6; i++) m = Math.min(m, toiDoan(a.clone().lerp(b, i / 6), c, d)); return m; };
const THAN = [['Head', 'Head', .13, 'dau'], ['Spine2', 'Neck', .15, 'nguc'], ['Hips', 'Spine2', .15, 'bung'], ['LeftUpLeg', 'LeftLeg', .08, 'chan'], ['RightUpLeg', 'RightLeg', .08, 'chan'], ['LeftLeg', 'LeftFoot', .07, 'chan'], ['RightLeg', 'RightFoot', .07, 'chan']];
const LUOI = [.88, .72, .56, .40, .24, .10], DIEM = { tay: ['RightHand', 'LeftHand'], chan: ['RightFoot', 'LeftFoot', 'RightToeBase', 'LeftToeBase'], goi: ['RightLeg', 'LeftLeg'] }, NGUONG = { tay: 2.2, chan: 2.6, goi: 2, kiem: 4.5 }, DAY = { tay: .07, chan: .09, goi: .10, kiem: .03 };

class Nguoi {
  constructor(n, ten) { this.n = n; this.ten = ten; }
  moi(z, h, vk) { this.vk = vk; this.mau = CF.mau; this.the = CF.the; this.nghi = 0; this.chet = false; this.bi = null; this.cap = null; this.quay = null; this.muonDo = false; this.huong = 0; this.dem = 0; this.demT = 0; this.v = this.y = this.vy = 0; this.cu = null; this.chieu = null; this.hoi = {}; this.neo(0, z, h); }
  // đặt lại hệ riêng: đứng thủ, hông ở (x, z), nhìn về h (0: +z, PI: -z)
  neo(x, z, h) { this.x = x; this.z = z; this.h = h; this.d = dienDon(this.n.ai, 1); this.d.dungYen(this.vk === 'tay'); this.quay = null; }
  get mat() { return Math.cos(this.h) > 0 ? 1 : -1; } get id() { return this.d.dang; } get luot() { return this.d.cuoi; } get bo() { return BO[this.vk]; }
  get nam() { return this.bi ? !this.bi.xong : !!this.d.nam; } get dangDay() { return !!this.id && DAY_ID.has(this.id) && this.d.u < NGA[this.id].ra; }
  get ranh() { return !this.id && !this.nam && !this.quay && !this.cap && !this.chet; }
  get don() { return this.id && !this.bi && DON[this.id.replace(/_t$/, '')] || null;   /* _t: bản lấy đà từ trái do máy nối tự chọn */ } get cheGiu() { return this.id === this.bo.do_; } get dangDo() { return this.cheGiu && !this.bi && this.d.u > .06 && this.d.u < GIU[this.id] + .16; }
  get sapTrung() { return !!this.don && this.d.u < (CHAM[this.id.replace(/_t$/, '')] ?? 0) + .14; } get luotNhanh() { return this.id === 'tp_khong_sau' && this.y > 0; }
  get choNga() { return this.d.cho.some(k => NGA[k]?.phan); }   // vừa trúng đòn, hình còn khựng nên cú ngã đang chờ: không lệnh nào được xoá nó
  get bat() { return this.bi || this.nam || this.dangDay || this.cap || this.chet || (this.chieu && !this.chieu.ho); }   // không đánh trúng được
  dat() { const g = this.n.g; g.quaternion.setFromAxisAngle(Y, this.h); g.position.set(this.x, this.y, this.z); g.updateMatrixWorld(true); }
  ve0() { const g = this.n.g; g.position.set(0, 0, 0); g.quaternion.identity(); g.updateMatrixWorld(true); }
}

// hông tự đi tới bao nhiêu mét trong động tác, từ giây u tới giây v (đọc từ bảng tính sẵn, 50 mốc mỗi giây)
const QUANG = {}; function quang(id, n, u, v) { const T = QUANG[id + n.ai] ||= Array.from({ length: 50 }, (_, i) => khung2(id, n, i * .02, /^(q_|da_)/.test(id) || undefined).hong.z * n.daiChan), g = x => { const q = kep(x / .02, 0, 48.99), i = Math.floor(q); return T[i] + (T[i + 1] - T[i]) * (q - i); }; return g(v) - g(u); }

export class Tran {
  constructor(nA, nB, su = {}) { this.A = new Nguoi(nA, 'A'); this.B = new Nguoi(nB, 'B'); this.su = su; this.vk = 'tay'; this.may = 'danh'; this.moi(); }
  moi() { this.t = 0; this.dung = 0; this.het = 0; this.iVat = Math.floor(Math.random() * VAT_GAN.length); this.dan = []; this.A.moi(-.8, 0, this.vk); this.B.moi(.8, Math.PI, this.vk); for (const f of [this.A, this.B]) { f.kia = f === this.A ? this.B : this.A; f.n.vet?.xoa(); f.nghiMay = .8; } this.buoc(0); }
  xa(f = this.A) { return (f.kia.hz - f.hz) * f.mat; }   // dương: đối thủ ở trước mặt

  // ---- lệnh của người chơi hoặc máy
  lenh(f, k, huong = 1) {
    if (this.het || f.chet) return false; if (f.bi && !f.bi.xong) { f.bi.chon(k === 'ne' || k === 'lui' ? 'lui' : k === 'lao' ? 'toi' : 'bam'); return true; } if (f.d.nam) { f.d.day(k === 'ne' || k === 'lui' ? 'lui' : k === 'lao' ? 'toi' : 'bam'); return true; }
    if (f.cap || f.quay || f.chieu || f.choNga) return false; const b = f.bo, d = this.xa(f), ke = f.kia; if (k === 'chieu') return this.raChieu(f, f.vk === 'tay' ? 'chuong' : 'luot_ba'); if (k === 'mua') return this.raChieu(f, 'mua_kiem');
    if (f.y > .3) { if (f.id !== 'kn_nhay' || k === 'ne' || k === 'vat') return false; f.d.cat(b.bo); return true; }   // đang trên cao: bổ nhào xuống địch
    if ((k === 'len' || k === 'thuong') && ke.y > .5 && ke.nam && Math.abs(d) < 3 && (f.ranh || f.luot?.trung)) { f.d.cat(b.bo); f.luot.theo = 1; return true; }   // địch đang bị hất tung: bay theo đập xuống
    if (k === 'len' && d > 1.7) k = 'nhay'; if (k === 'thuong' && d > 2.4) k = 'lao'; if (k === 'nhay') { f.d.xoaCho(); f.d.bam('kn_nhay'); return true; }
    if (d < -.1 && k !== 'ne') return false;   /* địch ở sau lưng: xong việc đang làm thì tự quay lại */ if (k === 'vat') return this.vat(f); let id = b[k]; if (k === 'thuong') { if (this.t - f.demT > 1.1) f.dem = 0; id = b.chuoi[f.dem % b.chuoi.length]; if (f.d.cho.length) return false; f.dem++; f.demT = this.t; } if (!id) return false;
    f.d.xoaCho(); f.d.bam(id);
    return true;
  }
  day(f, h) { if (this.het || f.chet) return; if (f.bi && !f.bi.xong) f.bi.chon(h); else f.d.day(h); }
  vat(f) {
    const k = f.kia, d = this.xa(f), xa = d >= CF.hut[0] && d <= CF.hut[1]; if (f.vk !== 'tay') { this.su.nhac?.(f, 'Vật chỉ dùng khi tay không'); return false; } if (!f.ranh && !(f.id && DI[f.id])) return false;
    if (k.y > .1 || f.y > .1) return false; if (k.bat || d < .2 || (d > CF.vat && !xa)) { this.su.nhac?.(f, k.bat ? 'Đối thủ đang nằm' : 'Lại gần hơn để vật'); return false; } if (k.id && k.id === k.bo.ne && k.d.u < .7) { this.su.nhac?.(f, 'Đối thủ né được'); return false; } if (k.don && !k.luot.trung) { this.su.nhac?.(f, 'Đối thủ đang ra đòn'); return false; }
    const id = xa ? 'vq_hut_dich' : VAT_GAN[this.iVat++ % VAT_GAN.length]; f.neo(f.hx, f.hz, f.h); f.d.bam(id); f.d.buoc(0); f.cap = { id, t: 0 }; k.quay = null; k.muonDo = false;
    const T = NGAN[VAT[id].bi].T; k.bi = theoBi(VAT[id].bi); k.bi.id = id; k.bi.cham = T - .36; k.bi.tu = f; k.bi.x0 = k.hx; k.bi.z0 = k.hz; k.bi.r0 = k.r; k.bi.lech = null; return true;
  }

  // ---- chiêu: đúng vũ khí (chưởng thì tay không, còn lại cầm kiếm), đứng trên đất, hết hồi. Đang thu đòn thì cắt ngang được
  raChieu(f, ma) {
    const C = CHIEU[ma], k = f.kia, d = this.xa(f), noi = c => { this.su.nhac?.(f, c); return false; }; if (f.vk !== (C.tay ? 'tay' : 'kiem')) return noi(C.tay ? 'Chiêu này dùng tay không' : 'Chiêu này cần cầm kiếm'); if (f.hoi[ma] > 0) return noi(`${C.ten}: còn ${Math.ceil(f.hoi[ma])} giây`); if (f.y > 0 || f.bi || f.nam || f.dangDay || (f.id && !DI[f.id] && !f.luot?.trung && !f.cheGiu)) return false; if (!C.mua && k.nam && k.y < .3) return noi('Đối thủ đang nằm'); if (!C.mua && d > (C.tam ? C.tam + .3 : CF.tamChieu)) return noi('Lại gần hơn'); if (d < -.1) return false;
    f.hoi[ma] = C.hoi; f.muonDo = false; f.v = f.vy = 0; f.chieu = { i: -1, C, t: 0, trung: 0 }; f.d.xoaCho(); if (C.chuong) { f.chieu.ho = 1; f.d.cat('q_chuong_hai'); this.su.chuongTu?.(f); } else if (C.mua) this.vaoMua(f); else this.nhat(f); return true;
  }
  nhat(f) {   // vào nhát kế: chớp quay lại phía địch rồi thu thế
    const c = f.chieu, k = f.kia; c.i++; const g = c.g = c.C.nhat[c.i]; c.t = 0; c.da = 0; c.y0 = f.y;
    if (c.i) { this.su.chop?.(f); const y = f.y; f.neo(f.hx, f.hz, k.hz > f.hz ? 0 : Math.PI); f.y = y; f.d.dat(g.id); } else f.d.cat(g.id);
    f.d.buoc(g.u0); c.z0 = c.i ? f.z : f.hz; this.su.thuThe?.(f, c.i);
  }
  // mưa kiếm: lùi ra, bay lên chỉ kiếm lên trời (ho = 1: đánh trúng thì vỡ chiêu), rồi chém xuống ra lệnh cho đàn kiếm
  vaoMua(f) { const c = f.chieu, C = c.C, k = f.kia, m = f.mat; c.ho = 1; c.z0 = f.hz; c.z1 = kep(f.hz - m * Math.max(0, 3.4 - Math.abs(k.hz - f.hz)), -CF.xaSan, CF.xaSan); c.loat = 0; c.den = []; f.d.cat('thang_kiem'); this.su.bat?.(f); this.su.tuKiem?.(f, { n: C.loat * C.moi, y: C.cao, z: k.hz - m * .7, T: C.tu }); }
  buocMua(f, h) {
    const c = f.chieu, C = c.C, k = f.kia, em = x => { x = kep(x, 0, 1); return x * x * (3 - 2 * x); }, t = c.t += h, cuoi = C.tu + (C.loat - 1) * C.nhip, tLon = cuoi + .42;
    if (t < C.tu) { const u = 1.0 * em(t / (C.tu * .6)) + .02 * t; f.d.buoc(Math.max(0, u - (f.id === 'thang_kiem' ? f.d.u : 9))); } else { if (!c.chem) { c.chem = 1; c.ho = 0; c.z = k.hz; f.d.cat('kd_bo'); this.su.raLenh?.(f); } const x = t - C.tu; f.d.buoc(Math.max(0, (x < .16 ? .14 + .30 * x / .16 : t < tLon + C.lonRoi ? .44 + .03 * x : .5 + (t - tLon - C.lonRoi) * 1.2) - f.d.u)); }
    f.y = Math.max(.001, .8 * em(t / .35) + .05 * Math.sin(t * 3)); f.z += c.z0 + (c.z1 - c.z0) * em(t / .4) - f.hz; f.v = f.vy = 0; if (!c.chem) return;
    c.z += kep(k.hz - c.z, -C.bam * h, C.bam * h); const trong_ = (z, r) => Math.abs(k.hz - z) < r && k.y < 2.2 && !k.bat,   /* lộn né không miễn nhiễm: phải ra khỏi vùng rơi */ diem = () => { const p = W(k.n.B.Spine2); p.y += .15; return p; };
    if (c.loat < C.loat && t >= C.tu + c.loat * C.nhip) { c.loat++; c.den.push({ z: c.z, t: t + C.roi }); this.su.thaKiem?.(f, c.z, C.moi, C.roi); }
    if (!c.lon && t >= cuoi - .25) { c.lon = 1; this.su.kiemLon?.(f, c.z, 2.7, .5); }
    while (c.den.length && t >= c.den[0].t) { const v = c.den.shift(); if (trong_(v.z, C.ban)) { this.an(f, k, C.D, 'nguc', diem()); c.trung++; } }
    if (!c.tha && t >= tLon) { c.tha = 1; c.zl = c.z; this.su.thaLon?.(f, c.zl, C.lonRoi); }
    if (c.tha && !c.no && t >= tLon + C.lonRoi) { c.no = 1; this.su.lonCham?.(f, c.zl); if (trong_(c.zl, C.banLon)) this.an(f, k, C.DL, 'nguc', diem()); this.dung = CF.dungNang; }
    if (t >= tLon + C.lonRoi + .45) f.chieu = null;
  }
  // chưởng: động tác chạy theo bảng nhip; tới tBan thì luồng chưởng rời tay, sống riêng trong this.dan (người đánh có bị đánh sau đó thì luồng vẫn bay)
  buocChuong(f, h) {
    const c = f.chieu, C = c.C, t = c.t += h, K = C.nhip; let i = 1; while (i < K.length - 1 && t > K[i][0]) i++; const [a, b] = [K[i - 1], K[i]], u = a[1] + (b[1] - a[1]) * kep((t - a[0]) / (b[0] - a[0]), 0, 1); f.d.buoc(Math.max(0, u - f.d.u)); f.v = f.vy = 0;
    if (!c.ban && t >= C.tBan) { c.ban = 1; const p = W(f.n.B.RightHand).add(W(f.n.B.LeftHand)).multiplyScalar(.5), m = f.mat, d = { f, C, m, x: p.x, y: p.y, z: p.z + m * .2, z0: p.z, goc: f.hz }; this.dan.push(d); this.su.chuongBan?.(f, d); }
    if (t >= K[K.length - 1][0]) f.chieu = null;
  }
  bayChuong(h) {
    for (const d of this.dan) { const { f, C, m } = d, k = f.kia; d.z += m * C.toc * h;
      if (!d.xet && !this.het && (k.hz - d.goc) * m > -.2 && (d.z + m * .35 - k.hz) * m >= 0) { d.xet = 1; const ne = k.id === k.bo.ne && k.d.u < .7 || k.bat || (k.nam && k.y < .3) || k.y > C.cao; if (!ne) { const do_ = k.dangDo && (f.hz - k.hz) * k.mat > 0, p = V(d.x, d.y, k.hz - m * .2); d.z = k.hz - m * .25; d.xong = 1; this.an(f, k, C.D, 'nguc', p); this.su.chuongNo?.(f, p, do_); } }
      if (!d.xong && (d.z - d.z0) * m >= C.tam) { d.z = d.z0 + m * C.tam; d.xong = 1; } }
    this.dan = this.dan.filter(d => !d.xong);
  }
  buocChieu(f, h) {
    if (f.chieu.C.chuong) { this.buocChuong(f, h); return; }
    if (f.chieu.C.mua) { this.buocMua(f, h); return; }
    const c = f.chieu, g = c.g, k = f.kia, uc = CHAM[g.id], m = f.mat, em = x => x * x * (3 - 2 * x); const truoc = c.t; c.t += h; const tl = g.lay + g.qua;
    const u = c.t < g.lay ? g.u0 + (uc - .13 - g.u0) * em(c.t / g.lay) : c.t < tl ? uc - .13 + .17 * (c.t - g.lay) / g.qua : uc + .04 + (c.t - tl) * 1.3; f.d.buoc(Math.max(0, u - f.d.u));
    if (truoc < g.lay && c.t >= g.lay) { c.z0 = f.hz; c.y0 = f.y; this.su.khi?.(f, g.vong, c.i); }
    let z = c.z0; if (c.t >= g.lay) { const p = kep((c.t - g.lay) / g.qua, 0, 1), dich = kep(k.hz + m * CF.qua, -CF.xaSan, CF.xaSan); c.z1 = p < 1 ? dich : c.z1 ?? dich; z = c.z0 + (c.z1 - c.z0) * (1 - (1 - p) ** 2) + m * .22 * kep((c.t - tl) / g.thu, 0, 1);
      if (!c.da && (k.hz - z) * m < .35) { c.da = 1; const ne = k.id === k.bo.ne && k.d.u < .7 || (k.chieu && !k.chieu.ho) || k.bi || k.dangDay || (k.nam && k.y < .3) || Math.abs(k.y - f.y) > 1.3; if (!ne && !k.chet) { const p = W(k.n.B.Spine2); p.z -= m * .1; const do0 = k.dangDo && !c.i; this.an(f, k, g.D, 'nguc', p); c.trung++; if (do0) c.bat = 1; } } }
    if (g.tren) { const cao = Math.max(1.1, k.y + .35); f.y = c.t < g.lay ? c.y0 + (cao - c.y0) * Math.sin(Math.min(1, c.t / g.lay) * 1.5708) : Math.max(0, cao * (1 - ((c.t - g.lay) / g.qua) ** 1.6)); if (c.t >= tl && !c.dap) { c.dap = 1; f.y = 0; this.su.dap?.(f, 17); } }
    if (c.bat) { this.su.vo?.(f); f.chieu = null; f.d.cat(f.bo.ne); return; }   // nhát đầu bị đỡ: bật lùi, hết chiêu
    f.z += z - f.hz; f.v = c.t > g.lay && c.t < tl ? m * 20 : 0;
    if (c.t >= tl + g.thu) { if (c.i + 1 < c.C.nhat.length && c.trung > c.i && !k.chet) this.nhat(f); else { f.chieu = null; f.v = m * 2; f.y = 0; f.vy = 0; } }
  }

  // ---- mỗi khung
  buoc(dt) { let c = dt; do { const h = Math.min(CF.dong, c); this.nho(h, c - h < 1e-6); c -= h; } while (c > 1e-6); }
  nho(h, cuoi) {
    const { A, B } = this; this.t += h; if (this.dung > 0) { this.dung -= h; h = 0; }
    if (h) for (const f of [A, B]) this.nhip(f, h);
    const ds = B.cap ? [B, A] : [A, B]; for (const f of ds) this.dung1(f, h); if (h) this.taches(h); if (h) this.bayChuong(h); if (h) this.su.lat?.(h, [A, B]); this.vaiT = (this.vaiT || 0) + h; if (cuoi && this.vaiT > 0) { for (const f of ds) f.n.vai?.(this.vaiT); this.vaiT = 0; }   // tóc, vạt áo tính ở chỗ đứng thật trên sân nên bay theo gió lướt
    if (h && !this.het) { this.trung(A, B, h); this.trung(B, A, h); } for (const f of [A, B]) if (h) f.truoc = this.diem(f);
    if (h && !this.het && (A.chet || B.chet)) { this.het = this.t; this.su.het?.(A.chet ? B : A); }
  }
  nhip(f, h) {
    if (f.nghi > 0) f.nghi -= h; else if (!f.chet) f.the = Math.min(CF.the, f.the + CF.hoiThe * h);
    for (const i in f.hoi) if (f.hoi[i] > 0) f.hoi[i] -= h; if (f.chieu) { this.buocChieu(f, h); return; }
    this.bayRoi(f, h); f.z += f.v * h; if (f.y <= 0) f.v *= Math.exp(-CF.masat * h); if (f.bi) return; if (f.quay) { f.quay.t += h * 1.9; if (f.quay.t >= f.quay.T) { const g = f.quay; f.neo(f.hx, f.hz, g.h1); } return; }
    if (f.cap) { f.d.buoc(h); if (!f.id) { f.cap = null; f.neo(f.hx, f.hz, f.h); } return; }
    let m = f.id && DI[f.id]; if (f.ranh && this.xa(f) < -.1 && !f.kia.cap) { f.neo(f.hx, f.hz, f.h); f.quay = { t: 0, T: f.n.ai === 'nu' ? .95 : 1, h1: f.h ? 0 : Math.PI }; return; }
    const truoc = this.xa(f) > -.1; if (f.muonDo && f.y <= 0 && !f.choNga) { if (f.ranh) f.d.bam(f.bo.do_); else if (m || (f.don && f.d.u > CHAM[f.id.replace(/_t$/, '')] + .16)) f.d.cat(f.bo.do_); }   // đỡ cắt ngang được bước đi và lúc thu đòn
    if (f.huong && !f.muonDo && !(f.huong > 0 && this.xa(f) < .85)) { const id = f.huong > 0 ? (this.xa(f) > 3 ? 'chay_kiem' : 'tien_kiem') : 'lui_kiem'; if (f.ranh || (m && f.id !== id && !f.d.cho.length)) f.d.bam(id); else if (m && f.id === id && !f.luot.giu) f.d.bam(id); }
    const nhanh = this.nhipDon(f, h, m);
    const giu = truoc && f.cheGiu && f.muonDo && !f.d.cho.length && f.d.u >= GIU[f.id]; if (!giu) f.d.buoc(h * nhanh);
  }
  // độ cao: bật lên lúc động tác rời đất, rơi theo g, chạm đất thì báo để tung bụi
  bayRoi(f, h) {
    const K = KHONG[f.id], B = BAT[f.id], L = f.luot; if (B && !L.bat && f.d.u >= K[0]) { L.bat = 1; f.vy = B[1]; f.v = B[0] * f.mat + (f.huong || 0) * f.mat * 3.5; this.su.bat?.(f); }
    if (f.y > 0 || f.vy > 0) { f.y += f.vy * h - CF.g * h * h / 2; f.vy -= CF.g * h; if (f.y <= 0) { const v = -f.vy; f.y = 0; f.vy = 0; this.su.dap?.(f, v); if (v > 13 && f.nam) { f.vy = 3.4; f.y = .001; } } }
  }
  // nhịp của động tác, và lướt tới sao cho đúng giây chạm thì vừa tầm đánh. Địch chạy hay bay thì bám theo
  nhipDon(f, h, m) {
    const D = f.don, L = f.luot, u = f.d.u, K = KHONG[f.id]; if (f.chet && f.nam && f.y <= 0 && u > (K?.[1] ?? .6) + .6) return 0;
    if (D && u < CHAM[L.id.replace(/_t$/, '')] && !L.trung) {
      const id = L.id.replace(/_t$/, ''), uc = CHAM[id], k = f.kia, d = this.xa(f), con = d - D.tam - quang(L.id, f.n, u, uc); L.d0 ??= d; const xa = L.d0 < (D.lao || D.khong ? CF.xaLao : D.tam + CF.voi) && d > -.3 && !(k.nam && k.y < .3 && !D.khong);
      let r = CF.nhanh, tl = Math.max(.008, (uc - u) / r); const s = Math.max(con, D.khong ? Math.abs(k.y - f.y) : 0); if (xa && (D.lao || D.khong) && u > uc - .16 && s > CF.luot * tl) { r = .12; tl = Math.max(tl, s / CF.luot); }   // còn xa thì giữ dáng bay tới rồi mới tung đòn
      if (xa) { const v = kep(con / tl, -2, CF.luot); if (con > 0 || D.khong) f.v = v * f.mat; } if (D.khong && (f.y > 0 || L.theo)) { f.vy = kep((Math.max(k.y, 0) - f.y) / tl, -24, 24) + CF.g * h / 2; f.y = Math.max(f.y, .001); }
      if (!L.lao && Math.abs(f.v) > 7) { L.lao = 1; this.su.luot?.(f); } return r;
    }
    if (D && !L.xong) { L.xong = 1; if (Math.abs(f.v) > 3) f.v = Math.sign(f.v) * 3; if (D.khong) f.vy = kep(f.vy, -6, 2); }
    if (K && (f.y > 0 || f.vy > 0) && u >= K[0]) { const tl = (f.vy + Math.sqrt(Math.max(0, f.vy * f.vy + 2 * CF.g * f.y))) / CF.g; return kep((K[1] - u) / Math.max(tl, .01), .04, 2.2); }
    return m ? (f.huong ? CF.di : 2.4) : D ? CF.nhanh : 1;
  }
  dung1(f, h) {   // giải khung và đặt ra sân
    const n = f.n; let r;
    if (f.bi) { const b = f.bi, a = b.tu; if (a.cap && a.r?.cap) { this.neoCap(f, a); return; } if (b.xong) { const p = W(n.B.Hips), mat = a.matCap; f.bi = null; f.neo(p.x, p.z, mat > 0 ? Math.PI : 0); this.dung1(f, h); return; }
      if (!b.H) return;   /* vừa túm đúng lúc hình đang khựng: giữ khung cũ */ const t = b.t + h; this.tBi(f, t); f.ve0(); datBi(n, b.id, b.H, a.n.daiChan, t, (id, ai, x) => khungBi(id, ai, x, b.day)); this.theoA(f, b.goc); this.ghi(f); return; }
    f.ve0(); if (f.quay) { r = khung2('quay_nguoi', n, f.quay.t, f.vk === 'tay' || undefined); r.vk = 'kiem'; } else r = f.d.khung(n); f.r = r; if (!r.cap) { n.giai(r); n.kiem.visible = f.vk === 'kiem'; f.dat(); this.ghi(f); }
    else { n.giai(r); n.kiem.visible = false; f.matCap = f.mat; const k = f.kia; if (k.bi && k.bi.id === r.cap.id) { this.tBi(k, r.cap.t); this.neoCap(k, f); } else { f.dat(); this.ghi(f); } }
  }
  tBi(f, t) { const b = f.bi; if (f.chet) b.t = t; else b.buoc(t); if (!b.daTru && t >= b.cham) { b.daTru = 1; this.tru(f, b.id === 'vq_hut_dich' ? 14 : 18, 0); f.the = Math.max(f.the, 60); this.dung = CF.dungNang; const p = W(f.n.B.Hips); p.y = .06; this.su.cham?.(p, 'dat', 1); } }
  // người bị quật: tính trong hệ của người đánh, rồi đưa cả hai ra sân. Lúc vừa túm thì kéo dần về đúng khoảng cách của đòn
  neoCap(k, f) {
    const b = k.bi, r = f.r, s = f.n.daiChan; if (b.khung === r) return; b.khung = r; f.ve0(); const H = r.cap.goc ? r.cap.goc.clone() : r.hong.clone().sub(r.cap.h0); b.H = H.clone();
    if (!b.lech) { const dx = b.x0 - f.x, dz = b.z0 - f.z, c = Math.cos(f.h); b.lech = V((dx * c) / s - H.x, 0, (dz * c) / s - H.z - VAT[b.id].D); }
    const w = 1 - (x => x * x * (3 - 2 * x))(kep(r.cap.t / .16, 0, 1)); r.cap.goc = H.clone().addScaledVector(b.lech, w); dienCap(f.n, k.n, r, (id, ai, t) => { const m = khungBi(id, ai, t, b.day), o = b.r0; if (w < .001 || !o || o.nam) return m; const x = m.hong.x - o.hong.x, z = m.hong.z - o.hong.z, e = c => { const p = c.p.clone(); p.x += x; p.z += z; return { ...c, p }; }, h0 = o.hong.clone(); h0.x += x; h0.z += z; return tronKhung({ ...o, hong: h0, chan: { Left: e(o.chan.Left), Right: e(o.chan.Right) } }, m, 1 - w); }); f.dat(); b.goc = { x: f.x, z: f.z, h: f.h }; this.theoA(k, b.goc); this.ghi(f); this.ghi(k);
  }
  theoA(k, a) { const g = k.n.g, q = new THREE.Quaternion().setFromAxisAngle(Y, a.h); g.position.applyQuaternion(q).add(V(a.x, 0, a.z)); g.quaternion.premultiply(q); g.updateMatrixWorld(true); }
  ghi(f) { const p = W(f.n.B.Hips); f.hx = p.x; f.hz = p.z; f.hy = p.y; }
  taches(h) {   // không chồng lên nhau, không ra khỏi sân, kéo về giữa sân theo chiều ngang
    const { A, B } = this, doi = (f, dx, dz) => { f.x += dx; f.z += dz; f.n.g.position.x += dx; f.n.g.position.z += dz; f.n.g.updateMatrixWorld(true); f.hx += dx; f.hz += dz; };
    if (!A.bat && !B.bat) { const d = B.hz - A.hz, thieu = CF.gan - Math.abs(d); if (thieu > 0 && Math.max(A.hy, B.hy) < 1.35) { const s = (d >= 0 ? 1 : -1) * Math.min(thieu, h * 4) / 2; doi(A, 0, -s); doi(B, 0, s); } }
    for (const [f, k] of [[A, B], [B, A]]) if ((f.bi?.day && f.bi.goc && !k.cap || f.dangDay) && !k.bat) { const d = f.hz - k.hz, thieu = CF.gan + .12 - Math.abs(d); if (thieu > 0) { const s = (d >= 0 ? 1 : -1) * Math.min(thieu, h * 1.3); if (f.bi) f.bi.goc.z += s; doi(f, 0, s); } }   // đang đứng dậy mà vướng người kia thì nhích ra
    for (const f of [A, B]) { if (f.bi || f.cap) continue; if (Math.abs(f.hx) > .002) doi(f, -f.hx * Math.min(1, h * 3), 0); const q = Math.abs(f.hz) - CF.xaSan; if (q > 0) doi(f, 0, -Math.sign(f.hz) * q); }
  }
  diem(f) { const D = f.don; if (!D) return null; const hong = W(f.n.B.Hips); if (D.diem === 'kiem') { f.n.kiem.updateWorldMatrix(true, false); return { luot: f.luot, hong, P: LUOI.map(y => V(0, y, 0).applyMatrix4(f.n.kiem.matrixWorld)) }; } return { luot: f.luot, hong, P: DIEM[D.diem].map(b => W(f.n.B[b])) }; }
  trung(f, k, h) {
    if (f.chieu) return; const D = f.don, L = f.luot; const tung = k.y > .3 && k.nam && !k.chet; if (!D || (k.bat && !(D.khong && tung)) || (L.trung || 0) >= D.nhat || (L.luc && this.t - L.luc < .22)) return; const a = f.truoc, b = this.diem(f); if (!a || a.luot !== L) return; const kiem = D.diem === 'kiem', van = b.P.map((p, i) => p.distanceTo(a.P[i]) / h / (kiem ? LUOI[i] / LUOI[0] : 1));   // gần chuôi thì đi chậm hơn mũi, quy về tốc độ mũi
    if (kiem && k.don?.diem === 'kiem' && !k.luot.trung && !L.trung && van[0] > NGUONG.kiem) { const c = this.diem(k); if (k.truoc?.luot === k.luot && c.P[0].distanceTo(k.truoc.P[0]) / h > 3 && haiDoan(b.P[0], b.P[5], c.P[0], c.P[5]) < .10) { L.trung = k.luot.trung = 9; for (const x of [f, k]) { x.the = Math.max(1, x.the - 10); x.nghi = CF.choHoi; x.v = -x.mat * 7; } this.dung = CF.dungNang; this.su.cham?.(b.P[1], 'kiem', 1); return; } }
    const uc = CHAM[L.id.replace(/_t$/, '')], u = f.d.u; if (u >= uc + (D.khong ? -.01 : .03) && u < uc + .10 && this.xa(f) > -.1 && this.xa(f) < D.tam + (D.khong ? .45 : .22) && Math.abs(k.y - f.y) < .9 && k.id !== k.bo.ne) { L.trung = (L.trung || 0) + 1; L.luc = this.t; const p = W(k.n.B[D.thap ? 'LeftLeg' : 'Spine2']); p.z -= f.mat * .12; this.an(f, k, D, D.thap ? 'chan' : 'nguc', p); return; }   // đúng giây chạm mà đúng tầm thì trúng, dù tay lệch qua bên vài phân
    // mũi kiếm có lúc đi nửa mét mỗi lát nên phải xét cả đoạn đường vừa quét qua
    for (let i = 0; i < b.P.length; i++) if (van[i] > NGUONG[D.diem]) for (const [x, y, r, vung] of THAN) { const p = W(k.n.B[x]), q = x === y ? p.clone().add(V(0, .07, 0)) : W(k.n.B[y]); if (haiDoan(a.P[i], b.P[i], p, q) < r + DAY[D.diem]) { L.trung = (L.trung || 0) + 1; L.luc = this.t; this.an(f, k, D, D.thap ? 'chan' : vung, b.P[i]); return; } }
  }
  tru(k, mau, the) { k.mau = Math.max(0, k.mau - mau); k.the = Math.max(0, k.the - the); k.nghi = CF.choHoi; if (k.mau <= 0) k.chet = true; }
  an(f, k, D, vung, P) {
    const doMat = k.dangDo && (f.hz - k.hz) * k.mat > 0, xa = f.mat; this.dung = D.nang ? CF.dungNang : D.khung ?? CF.dungHinh; if (k.quay) k.neo(k.hx, k.hz, k.quay.h1);
    if (doMat) { this.tru(k, D.nang ? D.mau * CF.doLot : 0, D.the); this.su.cham?.(P, 'do', D.nang, f); if (k.chet) { k.d.bam('tr_guc'); return; } if (k.the <= 0) { k.the = 45; k.d.bam('tr_pha'); k.v = xa * 6; } else if (D.nang) { k.d.bam('tr_truot'); k.v = xa * 8; } else { k.v = xa * (D.day ?? 3); if (!D.day) f.v = -xa * 1; } return; }
    if (k.chieu) { this.su.vo?.(k); k.chieu = null; } this.tru(k, D.mau, D.the); this.su.cham?.(P, 'trung', D.nang, f); k.muonDo = k === this.A ? k.muonDo : false; k.v = xa * (D.nang ? 3 : D.day ?? 2.4); k.dem = 0; if (k.y > .3) { k.vy = k.nam ? -20 : 2; k.v = xa * 2.5; if (!k.nam) k.d.bam('tr_van'); else k.d.xoaCho(); if (k.the <= 0) k.the = 60; return; }   // đang trên không: đập thẳng xuống đất
    if (k.chet || D.nga || k.the <= 0) { if (k.the <= 0) k.the = 60; const b = k.chet ? [6, 5.5] : D.bay || (D.nga ? [1.5, 2.5] : [3.5, 4]); k.d.bam(k.chet ? 'tr_van' : D.nga || 'tr_van'); k.v = xa * b[0]; k.vy = b[1]; k.y = .001; } else if (!(D.day && k.id === 'tr_nhe' && k.d.u < .3)) k.d.bam(vung === 'dau' ? 'tr_dau' : vung === 'bung' ? 'tr_bung' : vung === 'chan' ? 'tr_chan' : 'tr_nhe');
  }

  // ---- máy điều khiển: chấm điểm từng việc theo tình thế, cộng chút ngẫu nhiên, làm việc điểm cao nhất. Phản xạ trong trận nên không đi qua module CN của thế giới
  mayNghi(f, dt) {
    if (this.may === 'yen' || this.het || f.chet || f.chieu) { f.huong = 0; f.muonDo = false; return; } const k = f.kia, d = this.xa(f); if (this.may === 'do') { f.muonDo = true; f.huong = 0; if (f.nam) f.muonDo = false; return; }
    f.nghiMay -= dt; if (k.don && k.luot !== f.thay) { f.thay = k.luot; if (Math.random() < .35 && !f.nam) f.nghiMay = Math.min(f.nghiMay, .04 + Math.random() * .06); } const ch = k.chieu?.C.chuong ? k.chieu : null; if (ch && f.thayC !== ch) { f.thayC = ch; f.phaCh = Math.random() < .35; if (Math.random() < .6 && !f.nam) f.nghiMay = Math.min(f.nghiMay, .12 + Math.random() * .25); } if (f.nghiMay > 0) return; f.nghiMay = .09 + Math.random() * .13; if (d < -.1 && !f.nam) { f.muonDo = false; f.huong = 0; return; } const R = b => (Math.random() - .5) * b; if (f.nam) { if (!f.dinhDay) f.dinhDay = this.t + .15 + Math.random() * .8; if (this.t > f.dinhDay) { f.dinhDay = 0; const gan = Math.abs(k.hz - f.hz) < 1.4, c = [['lui', gan ? 1 : .3], ['toi', gan ? .2 : .6], ['bam', .7]].map(([a, s]) => [a, s + R(1)]).sort((a, b) => b[1] - a[1])[0][0]; this.day(f, c); } return; } f.dinhDay = 0; if (f.bi || f.cap) return; if (f.y > .3) { if (f.id === 'kn_nhay' && f.vy < 2.5 && Math.random() < .5) this.lenh(f, 'thuong'); return; } if (k.y > .5 && k.nam && f.luot?.trung) { if (Math.random() < .7) this.lenh(f, 'len'); return; }
    const biDanh = k.don && !k.luot.trung && k.d.u < .75 && d < (k.don.lao || k.don.khong ? 5 : 2.4), yeu = 1 - f.the / CF.the, c = [];
    c.push(['do', (biDanh ? .7 : d < 1.5 && !k.bat ? 0 : -.6) - yeu * .5], ['ne', (biDanh ? .55 : -.8) + yeu * .5 - (d > 1.6 ? .6 : 0)], ['nghi', .25 + yeu * .3], ['toi', d > 1.35 ? .5 + Math.min(.2, (d - 1.35) * .2) : -1], ['lui', d < 1.2 ? .05 + yeu * .5 : -.6]);
    if (!k.bat && !biDanh) { const m = f.vk === 'kiem' ? .35 : 0; if (d < 1.05 + m) c.push(['thuong', .75 + (f.dem % 4 ? .45 : 0)], ['len', .3], ['xuong', .3 + (k.muonDo ? .2 : 0)]); if (f.vk === 'kiem' && !(f.hoi.mua_kiem > 0) && d > 2) c.push(['mua', .85]); if (f.vk === 'kiem' && !(f.hoi.luot_ba > 0) && d > 1.2 && d < CF.tamChieu) c.push(['chieu', .95]); if (d > 1.5 + m) c.push(['lao', .75], ['nhay', d < 6 ? .4 : 0]); if (f.vk === 'tay' && !ch && !(f.hoi.chuong > 0) && d > 1.6 && d < CHIEU.chuong.tam - .5) c.push(['chieu', d > 2.2 ? 1.2 : .9]); if (f.vk === 'tay' && d < CF.vat) c.push(['vat', .25 + (k.dangDo ? .9 : 0)]); if (f.vk === 'tay' && d > CF.hut[0] && d < CF.hut[1]) c.push(['vat', .1]); }
    // địch đang dồn chưởng hoặc luồng đang bay: thỉnh thoảng liều lao vào phá lúc còn sớm, không thì bỏ đòn đang tính mà đỡ, né, nhảy tránh
    if (ch && !ch.ban || this.dan.some(x => x.f === k && !x.xet)) { if (ch && !ch.ban && f.phaCh && ch.t < .25 && d < CF.xaLao) c.push(['lao', 2]); else { c.length = 0; c.push(['do', 1.15], ['ne', .9], ['nhay', ch && ch.t < .2 ? .8 : .2]); } }
    if (k.chieu?.C.mua) { if (k.chieu.ho) c.push(['lao', d < CF.xaLao ? 1.15 : 0]); else c.push(['ne', .8], ['lui', .5], ['do', .8]); } else if (k.bat && d > 1.6 && f.vk === 'kiem' && !(f.hoi.mua_kiem > 0)) c.push(['mua', .45]);   // thấy địch tụ kiếm thì lao tới phá, kiếm đang trút thì né
    if (k.bat && d < 1.5) c.push(['lui', .7]); const v = c.map(([a, s]) => [a, s + R(.9)]).sort((a, b) => b[1] - a[1])[0][0]; f.muonDo = v === 'do'; f.huong = v === 'toi' ? 1 : v === 'lui' ? -1 : 0; if (v === 'do') f.nghiMay = .45; else if (v === 'toi' || v === 'lui') f.nghiMay = .3; else if (v === 'nghi') f.nghiMay = .25; else this.lenh(f, v);
  }
}
