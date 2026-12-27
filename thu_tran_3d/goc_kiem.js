/* Kiếm tạm gắn tay phải + vệt kiếm. Chuôi nằm ngang lòng bàn tay, mũi về phía ngón cái. Thêm n.kiem, n.xoayKiem(góc), n.vet. */
import * as THREE from 'three';
import { vetKiem } from './goc_vet.js'; import { ganVo } from './goc_vo.js'; import { tamChuoi, CHUOI } from './goc_tay.js';
export function ganKiem(S, n) {
  const k = new THREE.Group(), th = (r, l, y, m, dep = 1) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r[0], r[1], l, 8), new THREE.MeshLambertMaterial({ color: m })); e.position.y = y; e.scale.z = dep; k.add(e); }; th([CHUOI.day, CHUOI.day], .165, -.018, 0x3a2418); th([.03, .03], .018, .070, 0x8a6a2c, .5); th([.004, .017], .81, .480, 0xc9d2d8, .3); th([.017, .014], .025, -.110, 0x8a6a2c);   // chắn tay sát ngón trỏ, chuôi dài hơn bàn tay một chút
 
  const t = n.truc.Right, i0 = n.R0.RightHand.clone().invert(), d = n.P0.RightHandMiddle1.distanceTo(n.P0.RightHand); const c = tamChuoi(d, n.ai); k.position.copy(t.d.clone().multiplyScalar(c.x).addScaledVector(t.cai, c.y).addScaledVector(t.long, c.z).applyQuaternion(i0)); n.xoayKiem = g => { n.lanKiem = g; const y = t.cai.clone().multiplyScalar(Math.sin(g)).addScaledVector(t.d, Math.cos(g)).normalize(), z = new THREE.Vector3().crossVectors(t.d, y).normalize(); k.quaternion.copy(i0.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)))); }; n.xoayKiem(1.107); n.B.RightHand.add(k); n.kiem = k; ganVo(n); n.vet = vetKiem(S, k);
}
