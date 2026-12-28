/* Hình vũ khí 3D (ngoài kiếm, đao ở goc_kiem.js) và số đo từng loại. Trục +y = về phía mũi, gốc toạ độ = chỗ tay phải nắm, đơn vị mét.
   Vũ khí cán (can = 1) cầm hai tay: gốc hình đặt ở ĐỐC cán, lúc cầm mới dời xuống theo chỗ tay phải (nv.doiVu(vk, s), s = từ đốc tới tay phải).
   Phong cách từng loại: tools/thu/goc3d/PHONG-CACH-VU-KHI.md */
import * as THREE from 'three';
import { CHUOI } from './goc_tay.js';
export const VK = {   // dai: cả vũ khí | s: đốc tới tay phải lúc thủ | trai: đốc tới tay trái
  thuong: { ten: 'Thương', can: 1, dai: 2.10, s: .80, trai: .12, lam: lamThuong },
  con: { ten: 'Côn', can: 1, dai: 1.72, s: .945, trai: .42, lam: lamCon },
  chuy: { ten: 'Chùy', can: 1, dai: 1.18, s: .37, trai: .10, day: .115, lam: lamChuy },
  chuy_thu: { ten: 'Chủy thủ', dai: .30, lam: lamChuyThu },
  kiem_nhat: { ten: 'Kiếm Nhật', dai: .74, lam: lamKiemNhat },   // vỏ ở hông trái: goc_vo_nhat.js
  phi_dao: { ten: 'Phi đao', dai: .17, lam: lamPhiDao },
  song_kiem: { ten: 'Song kiếm', dai: .80, doi: 1, lam: lamKiemDoi },
  song_quat: { ten: 'Song phiến', dai: .30, doi: 1, lam: lamQuat },   // r.xoe, r.xoe2: 0 gập .. 1 xoè (tay phải, tay trái)
  song_chuy: { ten: 'Song chủy', dai: .30, doi: 1, lam: lamChuyThu },   // doi: tay trái cầm thêm một món giống hệt
  but: { ten: 'Phán quan bút', dai: .25, lam: lamBut },
  quat: { ten: 'Thiết phiến', dai: .30, lam: lamQuat },
  cung: { ten: 'Cung', dai: .66, lam: lamCung },
};
const M = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, ...o }), GO = 0x6b3f22, GO_DO = 0x7a2a1c, THEP = 0xc3ccd2, SANG = 0xe9eff2, DONG = 0x8a6a2c, SAT = 0x5d6267, VAI = 0xa52f24;
const tru = (G, r0, r1, y0, y1, m, seg = 10, dep = 1) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, seg), M(m)); e.position.y = (y0 + y1) / 2; e.scale.z = dep; G.add(e); return e; };   // r0 dưới, r1 trên
const tam = (G, ds, day, m, z = 0) => { const s = new THREE.Shape(ds.map(p => new THREE.Vector2(...p))), e = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: day, bevelEnabled: false }), M(m)); e.position.z = z - day / 2; G.add(e); return e; };
function lamThuong() {
  const G = new THREE.Group(), L = VK.thuong.dai; tru(G, .0145, .0115, .02, L - .25, GO_DO); tru(G, .013, .017, 0, .05, DONG); tru(G, .014, .016, L - .31, L - .235, DONG);
  const w = [[0, L], [.021, L - .07], [.031, L - .155], [.012, L - .235], [-.012, L - .235], [-.031, L - .155], [-.021, L - .07]]; tam(G, w, .005, THEP); tam(G, w.map(([x, y]) => [x * .34, L - .02 - (L - y) * .9]), .014, SANG);   // mũi lá liễu, sống giữa
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, d = .12 + .03 * (i % 3), t = new THREE.Mesh(new THREE.ConeGeometry(.012, d, 5), M(VAI)); t.rotation.set(Math.PI, 0, 0); const o = new THREE.Group(); o.add(t); t.position.y = -d / 2; o.position.y = L - .255; o.rotation.set(Math.cos(a) * .34, 0, Math.sin(a) * .34); G.add(o); }   // tua đỏ
  return G;
}
function lamCon() { const G = new THREE.Group(), L = VK.con.dai; tru(G, .0165, .0155, .01, L - .01, GO); for (const [a, b] of [[0, .11], [L - .11, L]]) tru(G, .0185, .0185, a, b, DONG); for (const y of [.13, L - .13]) tru(G, .019, .019, y - .006, y + .006, SAT); return G; }
function lamChuy() {
  const G = new THREE.Group(), L = VK.chuy.dai, y = L - .115; tru(G, .0165, .0155, .03, L - .2, GO); tru(G, .022, .016, 0, .04, DONG); tru(G, .02, .028, L - .26, L - .2, DONG); for (let i = 0; i < 5; i++) tru(G, .0178, .0178, .08 + i * .09, .10 + i * .09, 0x3a2418);
  const d = new THREE.Mesh(new THREE.SphereGeometry(.115, 12, 9), M(SAT, { flatShading: true })); d.position.y = y; d.scale.y = .92; G.add(d);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI, v = new THREE.Mesh(new THREE.TorusGeometry(.115, .0085, 5, 20), M(0x3e4246)); v.position.y = y; v.rotation.y = a; v.scale.y = .95; G.add(v); }   // múi dưa
  tru(G, .03, .012, L - .015, L + .012, DONG); return G;
}
function lamChuyThu() { const G = new THREE.Group(); tru(G, CHUOI.day, CHUOI.day, -.065, .055, 0x2b2320); tru(G, .017, .013, -.08, -.063, DONG); tru(G, .036, .036, .056, .066, DONG, 10, .4); const w = [[-.015, .066], [.015, .066], [.019, .13], [.014, .24], [0, .30], [-.014, .24], [-.019, .13]]; tam(G, w, .004, THEP); tam(G, w.map(([x, y]) => [x * .3, .07 + (y - .066) * .92]), .010, SANG); return G; }
function lamKiemNhat() { const G = new THREE.Group(); tru(G, CHUOI.day, CHUOI.day, -.17, .06, 0x1f2a33); tru(G, .017, .017, -.18, -.168, DONG); tru(G, .036, .036, .064, .070, SAT, 14); tru(G, .015, .015, .070, .084, DONG, 10, .5); const w = [[-.012, .084], [.013, .084], [.014, .40], [.009, .70], [-.004, .74], [-.011, .69], [-.007, .40]]; tam(G, w, .005, THEP); tam(G, [[.006, .09], [.0135, .09], [.0145, .40], [.0095, .695], [-.003, .737], [.004, .69], [.007, .40]], .0075, SANG); return G; }
function lamPhiDao() { const G = new THREE.Group(); tru(G, .006, .008, -.045, .05, 0x2b2320, 8); tru(G, .010, .010, -.052, -.044, DONG, 8); tam(G, [[-.008, .05], [.008, .05], [.014, .09], [0, .17], [-.014, .09]], .005, THEP); const m = tru(G, .004, .014, -.13, -.052, VAI, 6, .4); m.material.side = THREE.DoubleSide; return G; }
function lamKiemDoi() { const G = new THREE.Group(); tru(G, CHUOI.day, CHUOI.day, -.095, .062, 0x2b3a44); tru(G, .017, .014, -.115, -.094, DONG); tru(G, .034, .034, .062, .078, DONG, 10, .45); tru(G, .017, .0145, .078, .70, THEP, 8, .28); tru(G, .0145, .001, .70, .80, THEP, 8, .28); tru(G, .005, .004, .08, .74, SANG, 6, 1.1); return G; }   // ngắn hơn kiếm đơn một chút để hai lưỡi không vướng nhau
function lamBut() { const G = new THREE.Group(); tru(G, .0135, .0135, -.13, .13, SAT); for (const y of [-.055, .055]) tru(G, .016, .016, y - .005, y + .005, DONG); for (const s of [1, -1]) { const a = tru(G, s > 0 ? .0145 : .001, s > 0 ? .001 : .0145, s > 0 ? .15 : -.25, s > 0 ? .25 : -.15, THEP, 8); a.material.flatShading = true; tru(G, .017, .017, s > 0 ? .13 : -.15, s > 0 ? .15 : -.13, DONG); } return G; }   // hai đầu nhọn
function lamQuat() { const G = new THREE.Group(), N = 11, r0 = .05, r1 = .30, W = 74 * Math.PI / 180, b = 2 * W / (N - 1), p = (r, x) => [Math.sin(x) * r, Math.cos(x) * r], NAN_ = []; for (let i = 0; i < N; i++) { const g = new THREE.Group(); G.add(g); const n = tam(g, [p(.004, 0), p(r1 + .008, -.012), p(r1 + .008, .012)], .005, SAT); n.position.z += (i - N / 2) * .0006 + (i % 2 ? .002 : -.002); const la = i < N - 1 ? tam(g, [p(r0 + .06, 0), p(r1 - .004, 0), p(r1 - .004, b), p(r0 + .06, b)], .0015, i % 2 ? 0x2f3b46 : 0x3a4856) : null; NAN_.push([g, (i / (N - 1) - .5) * 2 * W, la]); } tru(G, .008, .008, -.03, .02, DONG); G.userData.xoe = f => { f = Math.max(.04, Math.min(1, f)); for (const [g, a, la] of NAN_) { g.rotation.z = -a * f; if (la) la.scale.x = f; } }; G.userData.xoe(1); return G; }   // nan sắt; xoe(0) gập, xoe(1) xoè hết
function lamCung() { const G = new THREE.Group(), h = VK.cung.dai, c = new THREE.CatmullRomCurve3([[-.10, h], [-.155, h * .90], [-.045, h * .55], [.0, .10], [0, 0], [0, -.10], [-.045, -h * .55], [-.155, -h * .90], [-.10, -h]].map(([z, y]) => new THREE.Vector3(0, y, z))); G.add(new THREE.Mesh(new THREE.TubeGeometry(c, 60, .0115, 7), M(GO))); tru(G, .0165, .0165, -.07, .07, 0x2b1d12); const day = new THREE.Mesh(new THREE.CylinderGeometry(.0018, .0018, h * 1.8, 5), M(0xd8cfb8)); day.position.z = -.155; G.add(day); G.userData.day = day; return G; }   // cánh cong ngược, dây về phía người bắn
