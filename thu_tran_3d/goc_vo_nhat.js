/* Kiếm Nhật: vỏ ở hông trái, tay phải bám chuôi lúc kiếm trong vỏ, tay trái giữ miệng vỏ (lô 20, 2026-12-28).
   r.kn = { w: tay phải bám chuôi theo vỏ 0..1, ru: kiếm đã rút khỏi vỏ bao nhiêu mét, wl: tay trái giữ vỏ 0..1 }. Bám bằng cách giải lại cánh tay cho tới khi bàn tay khớp chỗ cần nắm. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), Y = V3(0, 1, 0);
export const VO = { mieng: V3(.16, .10, .15), d: V3(.18, -.25, -.935).normalize(), chan: .085, dai: .70 };   // hệ hông, mét; chan: giữa chuôi tới miệng vỏ
const quay = (a, b, w) => a.clone().normalize().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()), w));
// xoay cánh tay s của n cho chỗ nắm tới điểm H (hệ thế giới); d: hướng món cầm hoặc null; w 0..1. Sửa r.tay, chưa giải lần cuối
const sao = r => ({ ...r, tk: r.tk && !r.kn ? r.tk : 0, chan: { Left: { ...r.chan.Left, p: r.chan.Left.p.clone() }, Right: { ...r.chan.Right, p: r.chan.Right.p.clone() } } });
const W = b => b.getWorldPosition(V3());
export function bam(n, goc, r, s, H, d, w) {   // xoay cánh tay s cho chỗ nắm tới H, trục món cầm theo d (hệ thế giới)
  const ng = n.g.getWorldQuaternion(Q()), ra = ng.clone().invert(), T = { song: V3(0, 1, 0), goc: 90, ...r.tay[s] }, k = s === 'Left' ? n.kiem2 : n.kiem, u0 = T.u.clone().normalize(), v0 = T.v.clone().normalize(), a0 = T.goc * Math.PI / 180, k0 = v0.clone().multiplyScalar(Math.cos(a0)).addScaledVector(T.song, Math.sin(a0)).normalize(), dL = d ? d.clone().applyQuaternion(ra) : k0;
  let u = u0, v = v0, dich = null; const cam = (u, v, kk) => { const g = v.angleTo(kk), m = kk.clone().addScaledVector(v, -kk.dot(v)); return { ...T, u, v, song: m.lengthSq() > 1e-6 ? m.normalize() : T.song, goc: g * 180 / Math.PI, vong: true }; };
  for (let i = 0; i < 4; i++) {
    n.g.updateMatrixWorld(true); const S = W(n.B[s + 'Arm']), E = W(n.B[s + 'ForeArm']), C = W(n.B[s + 'Hand']), G = k.getWorldPosition(V3()), l1 = E.distanceTo(S), l2 = C.distanceTo(E);
    dich = (dich || C).clone().add(H).sub(G); const D = dich.clone().sub(S), x = Math.min(D.length(), (l1 + l2) * .995); D.normalize(); const p = u0.clone().applyQuaternion(ng); p.addScaledVector(D, -p.dot(D)); if (p.lengthSq() < 1e-6) p.set(0, -1, 0).addScaledVector(D, D.y); p.normalize();
    const c = Math.min(1, Math.max(-1, (l1 * l1 + x * x - l2 * l2) / (2 * l1 * x))), uw = D.clone().multiplyScalar(c).addScaledVector(p, Math.sqrt(1 - c * c)), vw = D.clone().multiplyScalar(x).addScaledVector(uw, -l1).normalize();
    u = uw.applyQuaternion(ra); v = vw.applyQuaternion(ra); r.tay = { ...r.tay, [s]: cam(u, v, dL) }; if (i < 3) goc.call(n, sao(r));
  }
  if (w < .999) { const vv = quay(v0, v, w); r.tay = { ...r.tay, [s]: cam(quay(u0, u, w), vv, quay(k0, dL, w)) }; }
}
export function ganVoNhat(n) {
  const goc = n.giai, vo = new THREE.Group(), th = (r0, r1, y0, y1, m) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, 10), new THREE.MeshLambertMaterial({ color: m })); e.position.y = (y0 + y1) / 2; e.scale.z = .7; vo.add(e); };
  th(.021, .017, 0, VO.dai, 0x1d1a1c); th(.023, .023, -.004, .02, 0x6d5a34); th(.024, .024, .13, .16, 0x7a2430); th(.018, .013, VO.dai, VO.dai + .012, 0x6d5a34); n.g.add(vo); vo.visible = false;
  n.giai = r => {
    const co = r.vk === 'kiem_nhat'; vo.visible = co && !!n.kiem?.visible; if (!vo.visible) return goc.call(n, r);
    const K = r.kn || { w: 0, ru: 0, wl: 0 }; r = { ...r }; goc.call(n, sao(r)); n.g.updateMatrixWorld(true);
    const h = n.B.Hips.getWorldQuaternion(Q()).multiply(n.R0.Hips.clone().invert()), d = VO.d.clone().applyQuaternion(h), M = VO.mieng.clone().applyQuaternion(h).add(W(n.B.Hips)).addScaledVector(d, .3 * K.ru), H = M.clone().addScaledVector(d, -VO.chan - K.ru);
    if (K.w > .002) bam(n, goc, r, 'Right', H, d, K.w); if (K.wl > .002) { goc.call(n, sao(r)); bam(n, goc, r, 'Left', M.clone().addScaledVector(d, .055), d.clone().negate(), K.wl); }
    goc.call(n, r); n.g.updateMatrixWorld(true); const ng = n.g.getWorldQuaternion(Q()).invert(); vo.position.copy(n.g.worldToLocal(M.clone())); vo.quaternion.copy(ng.multiply(Q().setFromUnitVectors(Y, d))); n.doNhat = { lech: H.distanceTo(n.kiem.getWorldPosition(V3())), trai: M.clone().addScaledVector(d, .055).distanceTo(n.kiem2.getWorldPosition(V3())) };
  };
}
