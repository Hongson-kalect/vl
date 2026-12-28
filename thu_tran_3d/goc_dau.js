/* Máy trận hai người (2026-12-28), dùng cho trang thử dau_2nguoi.html, chưa nối game. Không đụng tới giao diện.
   Mỗi người có chuỗi động tác riêng (dienDon) trong hệ riêng, giải khung ở gốc rồi mới đặt ra sân bằng { x, z, h }: máy khung không chịu được người đã xoay sẵn.
   Trúng đòn đo bằng hình: điểm đánh (lưỡi kiếm, bàn tay, bàn chân) đi nhanh và chạm vào thân đối thủ. Số trong CF đều là số tạm. */
import * as THREE from 'three'; import { dienDon, khungBi, theoBi, khung2, HAI } from './goc_2d.js'; import { NGA, tronKhung } from './goc_nga.js'; import { DI } from './goc_di.js'; import { NGAN } from './goc_ngan.js'; import { dienCap, datBi, VAT } from './goc_vat.js';
export const CF = { mau: 100, the: 100, hoiThe: 14, choHoi: 1.2, gan: .62, xaSan: 7, dungHinh: .06, dungNang: .11, doLot: .15, vat: 1.25, hut: [1.5, 2.6], dong: 1 / 120, di: 1.7, ap: .45 };
// nhat: mấy nhát; nga: kiểu ngã; thap: quét chân; diem: tay | chan | goi | kiem; nhanh: nhịp riêng
const d_ = (mau, the, o = {}) => ({ mau, the, nhat: 1, ...o });
export const DON = {
  q_dam_truoc: d_(4, 8, { diem: 'tay' }), q_dam_sau: d_(5, 10, { diem: 'tay' }), q_moc_truoc: d_(6, 12, { diem: 'tay' }), q_da_ngang: d_(10, 22, { diem: 'chan', nga: 'tr_van', nang: 1 }), q_moc_len: d_(9, 20, { diem: 'tay', nga: 'tr_khong', nang: 1 }), da_quet: d_(7, 16, { diem: 'chan', nga: 'tr_ngua', thap: 1 }), da_bay_thang: d_(11, 24, { lao: 1, diem: 'chan', nga: 'tr_van', nang: 1 }), q_goi_bay: d_(9, 20, { lao: 1, diem: 'goi', nga: 'tr_ngua', nang: 1 }),
  kd_cheo_xuong: d_(7, 11), kd_quet_giua: d_(7, 11), kd_cheo_len: d_(8, 13), kd_bo: d_(12, 24, { nga: 'tr_ngua', nang: 1 }), kd_hat: d_(10, 20, { nga: 'tr_khong', nang: 1 }), kd_quet_thap: d_(8, 16, { nga: 'tr_ngua', thap: 1 }), kd_dam_giua: d_(9, 18, { nang: 1 }), sf_lao_dam: d_(12, 24, { nga: 'tr_van', nang: 1, lao: 1 }) };
for (const k in DON) { DON[k].diem ||= 'kiem'; DON[k].tam = { q_moc_len: .68, q_dam_truoc: .80, q_dam_sau: .80, q_moc_truoc: .66 }[k] || (DON[k].diem === 'kiem' ? 1.25 : .86); }   // tam: khoảng cách đánh vừa tay
export const BO = { tay: { chuoi: ['q_dam_truoc', 'q_dam_sau', 'q_moc_truoc', 'q_da_ngang'], len: 'q_moc_len', xuong: 'da_quet', lao: 'da_bay_thang', laoGan: 'q_goi_bay', ne: 'tp_lan_lui', do_: 'q_do_cao' }, kiem: { chuoi: ['kd_cheo_xuong', 'kd_quet_giua', 'kd_cheo_len', 'kd_bo'], len: 'kd_hat', xuong: 'kd_quet_thap', lao: 'sf_lao_dam', laoGan: 'kd_dam_giua', ne: 'ne', do_: 'do_' } };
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
  moi(z, h, vk) { this.vk = vk; this.mau = CF.mau; this.the = CF.the; this.nghi = 0; this.chet = false; this.bi = null; this.cap = null; this.quay = null; this.muonDo = false; this.huong = 0; this.dem = 0; this.demT = 0; this.v = 0; this.cu = null; this.neo(0, z, h); }
  // đặt lại hệ riêng: đứng thủ, hông ở (x, z), nhìn về h (0: +z, PI: -z)
  neo(x, z, h) { this.x = x; this.z = z; this.h = h; this.d = dienDon(this.n.ai, 1); this.d.dungYen(this.vk === 'tay'); this.quay = null; }
  get mat() { return Math.cos(this.h) > 0 ? 1 : -1; } get id() { return this.d.dang; } get luot() { return this.d.cuoi; } get bo() { return BO[this.vk]; }
  get nam() { return this.bi ? !this.bi.xong : !!this.d.nam; } get dangDay() { return !!this.id && DAY_ID.has(this.id) && this.d.u < NGA[this.id].ra; }
  get ranh() { return !this.id && !this.nam && !this.quay && !this.cap && !this.chet; }
  get don() { return this.id && !this.bi && DON[this.id.replace(/_t$/, '')] || null;   /* _t: bản lấy đà từ trái do máy nối tự chọn */ } get cheGiu() { return this.id === this.bo.do_; } get dangDo() { return this.cheGiu && !this.bi && this.d.u > .06 && this.d.u < GIU[this.id] + .16; }
  get bat() { return this.bi || this.nam || this.dangDay || this.cap || this.chet; }   // không đánh trúng được
  dat() { const g = this.n.g; g.quaternion.setFromAxisAngle(Y, this.h); g.position.set(this.x, 0, this.z); g.updateMatrixWorld(true); }
  ve0() { const g = this.n.g; g.position.set(0, 0, 0); g.quaternion.identity(); g.updateMatrixWorld(true); }
}

export class Tran {
  constructor(nA, nB, su = {}) { this.A = new Nguoi(nA, 'A'); this.B = new Nguoi(nB, 'B'); this.su = su; this.vk = 'tay'; this.may = 'danh'; this.moi(); }
  moi() { this.t = 0; this.dung = 0; this.het = 0; this.iVat = Math.floor(Math.random() * VAT_GAN.length); this.A.moi(-.8, 0, this.vk); this.B.moi(.8, Math.PI, this.vk); for (const f of [this.A, this.B]) { f.kia = f === this.A ? this.B : this.A; f.n.vet?.xoa(); f.nghiMay = .8; } this.buoc(0); }
  xa(f = this.A) { return (f.kia.hz - f.hz) * f.mat; }   // dương: đối thủ ở trước mặt

  // ---- lệnh của người chơi hoặc máy
  lenh(f, k, huong = 1) {
    if (this.het || f.chet) return false; if (f.bi && !f.bi.xong) { f.bi.chon(k === 'ne' || k === 'lui' ? 'lui' : k === 'lao' ? 'toi' : 'bam'); return true; } if (f.d.nam) { f.d.day(k === 'ne' || k === 'lui' ? 'lui' : k === 'lao' ? 'toi' : 'bam'); return true; }
    if (f.cap || f.quay) return false; const b = f.bo, d = this.xa(f);
    if (d < -.1 && k !== 'ne') return false;   /* địch ở sau lưng: xong việc đang làm thì tự quay lại */ if (k === 'vat') return this.vat(f); let id = b[k]; if (k === 'thuong') { if (this.t - f.demT > 1.1) f.dem = 0; id = b.chuoi[f.dem % b.chuoi.length]; if (f.d.cho.length) return false; f.dem++; f.demT = this.t; } if (k === 'lao' && d < 1.5) id = b.laoGan; if (!id) return false;
    f.d.xoaCho(); f.d.bam(id);
    return true;
  }
  day(f, h) { if (this.het || f.chet) return; if (f.bi && !f.bi.xong) f.bi.chon(h); else f.d.day(h); }
  vat(f) {
    const k = f.kia, d = this.xa(f), xa = d >= CF.hut[0] && d <= CF.hut[1]; if (f.vk !== 'tay') { this.su.nhac?.(f, 'Vật chỉ dùng khi tay không'); return false; } if (!f.ranh && !(f.id && DI[f.id])) return false;
    if (k.bat || d < .2 || (d > CF.vat && !xa)) { this.su.nhac?.(f, k.bat ? 'Đối thủ đang nằm' : 'Lại gần hơn để vật'); return false; } if (k.id && k.id === k.bo.ne && k.d.u < .7) { this.su.nhac?.(f, 'Đối thủ né được'); return false; } if (k.don && !k.luot.trung) { this.su.nhac?.(f, 'Đối thủ đang ra đòn'); return false; }
    const id = xa ? 'vq_hut_dich' : VAT_GAN[this.iVat++ % VAT_GAN.length]; f.neo(f.hx, f.hz, f.h); f.d.bam(id); f.d.buoc(0); f.cap = { id, t: 0 }; k.quay = null; k.muonDo = false;
    const T = NGAN[VAT[id].bi].T; k.bi = theoBi(VAT[id].bi); k.bi.id = id; k.bi.cham = T - .36; k.bi.tu = f; k.bi.x0 = k.hx; k.bi.z0 = k.hz; k.bi.r0 = k.r; k.bi.lech = null; return true;
  }

  // ---- mỗi khung
  buoc(dt) { let c = dt; do { const h = Math.min(CF.dong, c); this.nho(h, c - h < 1e-6); c -= h; } while (c > 1e-6); }
  nho(h, cuoi) {
    const { A, B } = this; this.t += h; if (this.dung > 0) { this.dung -= h; h = 0; }
    if (h) for (const f of [A, B]) this.nhip(f, h);
    const ds = B.cap ? [B, A] : [A, B]; for (const f of ds) this.dung1(f, h); if (h) this.taches(h); for (const f of ds) { f.n.vet?.ghi(cuoi ? 1 : 0, Math.max(h, 1e-4), f.vk === 'kiem' && f.don ? 1 : 0); }
    if (h && !this.het) { this.trung(A, B, h); this.trung(B, A, h); } for (const f of [A, B]) if (h) f.truoc = this.diem(f);
    if (h && !this.het && (A.chet || B.chet)) { this.het = this.t; this.su.het?.(A.chet ? B : A); }
  }
  nhip(f, h) {
    if (f.nghi > 0) f.nghi -= h; else if (!f.chet) f.the = Math.min(CF.the, f.the + CF.hoiThe * h);
    f.z += f.v * h; f.v *= Math.exp(-7 * h); if (f.bi) return; if (f.quay) { f.quay.t += h * 1.9; if (f.quay.t >= f.quay.T) { const g = f.quay; f.neo(f.hx, f.hz, g.h1); } return; }
    if (f.cap) { f.d.buoc(h); if (!f.id) { f.cap = null; f.neo(f.hx, f.hz, f.h); } return; }
    const m = f.id && DI[f.id]; if (f.ranh && this.xa(f) < -.1 && !f.kia.cap) { f.neo(f.hx, f.hz, f.h); f.quay = { t: 0, T: f.n.ai === 'nu' ? .95 : 1, h1: f.h ? 0 : Math.PI }; return; }
    const truoc = this.xa(f) > -.1; if (f.muonDo && f.ranh) f.d.bam(f.bo.do_); if (f.huong && !f.muonDo && !(f.huong > 0 && this.xa(f) < .85)) { const id = f.huong > 0 ? (this.xa(f) > 3 ? 'chay_kiem' : 'tien_kiem') : 'lui_kiem'; if (f.ranh || (m && f.id !== id && !f.d.cho.length)) f.d.bam(id); else if (m && f.id === id && !f.luot.giu) f.d.bam(id); }
    if (f.luot !== f.luotCu) { f.luotCu = f.luot; const D = f.don, d = this.xa(f); if (D && !D.lao && d > D.tam && d < D.tam + CF.ap * 1.6) f.v = Math.max(f.v * f.mat, Math.min(CF.ap, d - D.tam) * 7) * f.mat; }   // vào đòn mà hơi xa thì bước áp vào
    const giu = truoc && f.cheGiu && f.muonDo && !f.d.cho.length && f.d.u >= GIU[f.id]; if (!giu) f.d.buoc(h * (m ? (f.huong ? CF.di : 2.4) : 1));
  }
  dung1(f, h) {   // giải khung và đặt ra sân
    const n = f.n; let r;
    if (f.bi) { const b = f.bi, a = b.tu; if (a.cap && a.r?.cap) { this.neoCap(f, a); return; } if (b.xong) { const p = W(n.B.Hips), mat = a.matCap; f.bi = null; f.neo(p.x, p.z, mat > 0 ? Math.PI : 0); this.dung1(f, h); return; }
      if (!b.H) return;   /* vừa túm đúng lúc hình đang khựng: giữ khung cũ */ const t = b.t + h; this.tBi(f, t); f.ve0(); datBi(n, b.id, b.H, a.n.daiChan, t, (id, ai, x) => khungBi(id, ai, x, b.day)); this.theoA(f, b.goc); this.ghi(f); return; }
    f.ve0(); if (f.quay) { r = khung2('quay_nguoi', n, f.quay.t, f.vk === 'tay' || undefined); r.vk = 'kiem'; } else r = f.d.khung(n); f.r = r; if (!r.cap) { n.giai(r); if (h) n.vai?.(h); n.kiem.visible = f.vk === 'kiem'; f.dat(); this.ghi(f); }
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
    const D = f.don, L = f.luot; if (!D || k.bat || (L.trung || 0) >= D.nhat || (L.luc && this.t - L.luc < .22)) return; const a = f.truoc, b = this.diem(f); if (!a || a.luot !== L) return; const kiem = D.diem === 'kiem', van = b.P.map((p, i) => p.distanceTo(a.P[i]) / h / (kiem ? LUOI[i] / LUOI[0] : 1));   // gần chuôi thì đi chậm hơn mũi, quy về tốc độ mũi
    if (kiem && k.don?.diem === 'kiem' && !k.luot.trung && !L.trung && van[0] > NGUONG.kiem) { const c = this.diem(k); if (k.truoc?.luot === k.luot && c.P[0].distanceTo(k.truoc.P[0]) / h > 3 && haiDoan(b.P[0], b.P[5], c.P[0], c.P[5]) < .10) { L.trung = k.luot.trung = 9; for (const x of [f, k]) { x.the = Math.max(1, x.the - 10); x.nghi = CF.choHoi; x.v = -x.mat * 1.8; } this.dung = CF.dungNang; this.su.cham?.(b.P[1], 'kiem', 1); return; } }
    // mũi kiếm có lúc đi nửa mét mỗi lát nên phải xét cả đoạn đường vừa quét qua
    for (let i = 0; i < b.P.length; i++) if (van[i] > NGUONG[D.diem]) for (const [x, y, r, vung] of THAN) { const p = W(k.n.B[x]), q = x === y ? p.clone().add(V(0, .07, 0)) : W(k.n.B[y]); if (haiDoan(a.P[i], b.P[i], p, q) < r + DAY[D.diem]) { L.trung = (L.trung || 0) + 1; L.luc = this.t; this.an(f, k, D, D.thap ? 'chan' : vung, b.P[i]); return; } }
  }
  tru(k, mau, the) { k.mau = Math.max(0, k.mau - mau); k.the = Math.max(0, k.the - the); k.nghi = CF.choHoi; if (k.mau <= 0) k.chet = true; }
  an(f, k, D, vung, P) {
    const doMat = k.dangDo && (f.hz - k.hz) * k.mat > 0, xa = f.mat; this.dung = D.nang ? CF.dungNang : CF.dungHinh; if (k.quay) k.neo(k.hx, k.hz, k.quay.h1);
    if (doMat) { this.tru(k, D.nang ? D.mau * CF.doLot : 0, D.the); this.su.cham?.(P, 'do', D.nang); if (k.chet) { k.d.bam('tr_guc'); return; } if (k.the <= 0) { k.the = 45; k.d.bam('tr_pha'); k.v = xa * 1.2; } else if (D.nang) k.d.bam('tr_truot'); else { k.v = xa * 1.6; f.v = -xa * .7; } return; }
    this.tru(k, D.mau, D.the); this.su.cham?.(P, 'trung', D.nang); k.muonDo = k === this.A ? k.muonDo : false; k.v = xa * (D.nang ? 1.2 : .7); k.dem = 0;
    if (k.chet) k.d.bam('tr_guc'); else if (D.nga || k.the <= 0) { if (k.the <= 0) k.the = 60; k.d.bam(D.nga || 'tr_ngua'); } else k.d.bam(vung === 'dau' ? 'tr_dau' : vung === 'bung' ? 'tr_bung' : vung === 'chan' ? 'tr_chan' : 'tr_nhe');
  }

  // ---- máy điều khiển: chấm điểm từng việc theo tình thế, cộng chút ngẫu nhiên, làm việc điểm cao nhất. Phản xạ trong trận nên không đi qua module CN của thế giới
  mayNghi(f, dt) {
    if (this.may === 'yen' || this.het || f.chet) { f.huong = 0; f.muonDo = false; return; } const k = f.kia, d = this.xa(f); if (this.may === 'do') { f.muonDo = true; f.huong = 0; if (f.nam) f.muonDo = false; return; }
    f.nghiMay -= dt; if (f.nghiMay > 0) return; f.nghiMay = .09 + Math.random() * .13; if (d < -.1 && !f.nam) { f.muonDo = false; f.huong = 0; return; } const R = b => (Math.random() - .5) * b; if (f.nam) { if (!f.dinhDay) f.dinhDay = this.t + .3 + Math.random() * 1.6; if (this.t > f.dinhDay) { f.dinhDay = 0; const gan = Math.abs(k.hz - f.hz) < 1.4, c = [['lui', gan ? 1 : .3], ['toi', gan ? .2 : .6], ['bam', .7]].map(([a, s]) => [a, s + R(1)]).sort((a, b) => b[1] - a[1])[0][0]; this.day(f, c); } return; } f.dinhDay = 0; if (f.bi || f.cap) return;
    const biDanh = k.don && !k.luot.trung && k.d.u < .75 && d < 2.4, yeu = 1 - f.the / CF.the, c = [];
    c.push(['do', (biDanh ? 1.15 : d < 1.5 && !k.bat ? .4 : -.6) - yeu * .5], ['ne', (biDanh ? .55 : -.8) + yeu * .5 - (d > 1.6 ? .6 : 0)], ['nghi', .25 + yeu * .3], ['toi', d > 1.35 ? .5 + Math.min(.5, (d - 1.35) * .5) : -1], ['lui', d < 1.2 ? .05 + yeu * .5 : -.6]);
    if (!k.bat && !biDanh) { const m = f.vk === 'kiem' ? .35 : 0; if (d < 1.05 + m) c.push(['thuong', .75 + (f.dem % 4 ? .45 : 0)], ['len', .3], ['xuong', .3 + (k.muonDo ? .2 : 0)]); if (d > 1.5 + m && d < 2.3 + m) c.push(['lao', .45]); if (f.vk === 'tay' && d < CF.vat) c.push(['vat', .25 + (k.dangDo ? .9 : 0)]); if (f.vk === 'tay' && d > CF.hut[0] && d < CF.hut[1]) c.push(['vat', .1]); }
    if (k.bat && d < 1.5) c.push(['lui', .7]); const v = c.map(([a, s]) => [a, s + R(.9)]).sort((a, b) => b[1] - a[1])[0][0]; f.muonDo = v === 'do'; f.huong = v === 'toi' ? 1 : v === 'lui' ? -1 : 0; if (v === 'do') f.nghiMay = .45; else if (v === 'toi' || v === 'lui') f.nghiMay = .3; else if (v === 'nghi') f.nghiMay = .25; else this.lenh(f, v);
  }
}
