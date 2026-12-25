/* Kiếm tạm gắn tay phải + vệt kiếm. Chuôi nằm ngang lòng bàn tay, mũi về phía ngón cái. Thêm n.kiem, n.xoayKiem(góc), n.vet. */
import * as THREE from 'three';
import { vetKiem } from './goc_vet.js';
export function ganKiem(S, n) {
  const k = new THREE.Group(), th = (r, l, y, m, dep = 1) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r[0], r[1], l, 8), new THREE.MeshLambertMaterial({ color: m })); e.position.y = y; e.scale.z = dep; k.add(e); }; th([.012, .012], .17, 0, 0x3a2418); th([.03, .03], .02, .095, 0x8a6a2c, .5); th([.004, .017], .78, .495, 0xc9d2d8, .3); th([.017, .014], .025, -.095, 0x8a6a2c);
  const t = n.truc.Right, i0 = n.R0.RightHand.clone().invert(), d = n.P0.RightHandMiddle1.distanceTo(n.P0.RightHand); k.position.copy(t.d.clone().multiplyScalar(d * .92).addScaledVector(t.long, .030).applyQuaternion(i0)); n.xoayKiem = g => { const y = t.cai.clone().multiplyScalar(Math.sin(g)).addScaledVector(t.d, Math.cos(g)).normalize(), z = new THREE.Vector3().crossVectors(t.d, y).normalize(); k.quaternion.copy(i0.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)))); }; n.xoayKiem(1.107); n.B.RightHand.add(k); n.kiem = k; n.vet = vetKiem(S, k);
}
