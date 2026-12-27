/* Vỏ kiếm ở hông trái cho rút kiếm, cất kiếm (khung có r.vo, đặt ở goc_can.js). Bọc n.giai:
   - trước giây `nam`: kiếm nằm trong vỏ; từ `nam` tới `mui`: kiếm trong tay, lưỡi luôn đi qua miệng vỏ, vỏ nghiêng theo lưỡi; sau `mui`: lưỡi vung theo `huong` về thế thủ.
   - miệng vỏ tính từ chỗ tay nắm chuôi lúc `nam` nên tay luôn khớp chuôi. Kiếm vẽ ở đây là bản sao, không phụ thuộc trang đang ẩn hay hiện n.kiem. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), em = x => (x = Math.min(1, Math.max(0, x)), x * x * (3 - 2 * x)), Y = V3(0, 1, 0), RAD = Math.PI / 180;
const quay = (a, b, w) => a.clone().normalize().applyQuaternion(Q().slerp(Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()), w));
export const NGHI = V3(.12, -.46, -.88).normalize(), CHAN = .085;   // hướng lưỡi trong vỏ (hệ hông), từ giữa chuôi tới miệng vỏ
export function ganVo(n) {
  const goc = n.giai, tay = n.kiem.clone(), trong = n.kiem.clone(), vo = new THREE.Group(), th = (r0, r1, l, y, m) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, l, 10), new THREE.MeshLambertMaterial({ color: m })); e.position.y = y; e.scale.z = .55; vo.add(e); };
  th(.017, .024, .80, .40, 0x2b2320); th(.027, .027, .035, .018, 0x8a6a2c); th(.025, .025, .02, .20, 0x8a6a2c); th(.013, .019, .04, .80, 0x8a6a2c); const ngoai = new THREE.Group(); ngoai.add(vo, trong); n.g.add(ngoai); n.B.RightHand.add(tay); tay.visible = ngoai.visible = false; const NHO = {};
  const hong = () => n.B.Hips.getWorldQuaternion(Q()).multiply(n.R0.Hips.clone().invert()), tam = () => V3().setFromMatrixPosition(n.B.Hips.matrixWorld), chuoi = () => { n.g.updateMatrixWorld(true); return n.kiem.getWorldPosition(V3()); };
  const cam = (r, d) => { const T = r.tay.Right, v = T.v.clone().normalize(), g = v.angleTo(d); T.song = d.clone().addScaledVector(v, -d.dot(v)).normalize(); T.goc = g / RAD; T.vong = true; };
  const giai = r => { const c = r.chan, k = { ...r, tk: 0, chan: { Left: { ...c.Left, p: c.Left.p.clone() }, Right: { ...c.Right, p: c.Right.p.clone() } } }; goc.call(n, k); n.namKiem('Right'); };
  const qua = (r, M) => { for (let i = 0; i < 3; i++) { const d = M.clone().sub(chuoi()).normalize(); cam(r, d); giai(r); } return M.clone().sub(chuoi()).normalize(); };
  n.giai = r => {
    const X = r.vo; tay.visible = ngoai.visible = !!X; n.kiem.traverse(o => { if (o.isMesh) o.layers.set(X ? 31 : 0); });   /* đang vẽ bản sao thì giấu kiếm gốc */ if (!X) return goc.call(n, r);
    // X.noi: đang trộn từ đòn trước, giữ hướng kiếm của khung trộn
    const R = NHO[X.id] ||= (() => { const a = X.khung(X.nam); goc.call(n, a); n.g.updateMatrixWorld(true); const d0 = NGHI.clone().applyQuaternion(hong()); cam(a, d0); giai(a); const M = chuoi().addScaledVector(d0, CHAN).sub(tam()).applyQuaternion(hong().invert()), b = X.khung(X.mui); goc.call(n, b); n.g.updateMatrixWorld(true); const Mw = M.clone().applyQuaternion(hong()).add(tam()), d = qua(b, Mw); return { M, d: d.applyQuaternion(hong().invert()), xa: Mw.distanceTo(chuoi()) }; })(); n.doVo = R;
    goc.call(n, r); if (X.noi && !r.tk) n.namKiem('Right'); n.g.updateMatrixWorld(true); const h = hong(), M = R.M.clone().applyQuaternion(h).add(tam()); let d = NGHI.clone().applyQuaternion(h); tay.visible = X.noi ? !r.tk : X.t >= X.nam; trong.visible = !tay.visible;
    const w0 = X.noi ? 0 : em((X.t - X.nam + .17) / .17); if (X.t < X.nam && w0 > 0) { const D = []; n.B.RightForeArm.traverse(o => { if (o.isBone) D.push([o, o.quaternion.clone()]); }); cam(r, d); giai(r); for (const [o, q] of D) o.quaternion.slerpQuaternions(q, o.quaternion.clone(), w0); }   // xoay bàn tay dần vào chuôi trước khi nắm
    if (!X.noi && X.t >= X.nam) { const ra = R.d.clone().applyQuaternion(h); if (X.t <= X.mui) d = qua(r, M); else { const x = X.t - X.mui, [a, b] = X.dai, w = quay(quay(ra, X.huong, em(x / (a + b))), quay(X.huong, X.thu, em(x / (a + b))), em(x / (a + b))); cam(r, w); giai(r); d = quay(ra, d, em(x / .18)); } }
    tay.quaternion.copy(n.kiem.quaternion); n.g.updateMatrixWorld(true); const nguoc = n.g.getWorldQuaternion(Q()).invert(), q = Q().setFromUnitVectors(Y, d); ngoai.position.copy(n.g.worldToLocal(M.clone())); ngoai.quaternion.copy(nguoc.multiply(q)); trong.position.set(0, -CHAN, 0); trong.quaternion.identity();
  };
}
