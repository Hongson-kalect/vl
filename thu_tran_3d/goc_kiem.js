/* Kiếm tạm gắn tay phải + vệt kiếm. Chuôi nằm ngang lòng bàn tay, mũi về phía ngón cái. Thêm n.kiem, n.xoayKiem(góc), n.vet. */
import * as THREE from 'three';
import { vetKiem } from './goc_vet.js'; import { ganVo } from './goc_vo.js'; import { tamChuoi, CHUOI } from './goc_tay.js';
export function ganKiem(S, n) {
  const k = new THREE.Group(), K = new THREE.Group(), th = (r, l, y, m, dep = 1) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r[0], r[1], l, 8), new THREE.MeshLambertMaterial({ color: m })); e.position.y = y; e.scale.z = dep; K.add(e); }; th([CHUOI.day, CHUOI.day], .165, -.018, 0x3a2418); th([.03, .03], .018, .070, 0x8a6a2c, .5); th([.004, .017], .81, .480, 0xc9d2d8, .3); th([.017, .014], .025, -.110, 0x8a6a2c);   // chắn tay sát ngón trỏ, chuôi dài hơn bàn tay một chút
  k.add(K); const D = lamDao(); k.add(D); D.visible = false; n.doiVu = v => { K.visible = v !== 'dao'; D.visible = v === 'dao'; };
 
  const t = n.truc.Right, i0 = n.R0.RightHand.clone().invert(), d = n.P0.RightHandMiddle1.distanceTo(n.P0.RightHand); const c = tamChuoi(d, n.ai); k.position.copy(t.d.clone().multiplyScalar(c.x).addScaledVector(t.cai, c.y).addScaledVector(t.long, c.z).applyQuaternion(i0)); n.xoayKiem = g => { n.lanKiem = g; const y = t.cai.clone().multiplyScalar(Math.sin(g)).addScaledVector(t.d, Math.cos(g)).normalize(), z = new THREE.Vector3().crossVectors(t.d, y).normalize(); k.quaternion.copy(i0.clone().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)))); }; n.xoayKiem(1.107); n.B.RightHand.add(k); n.kiem = k; ganVo(n); { const g = n.giai; n.giai = r => { n.doiVu(r.vk || 'kiem'); D.rotation.y = Math.PI * (r.lat || 0); return g.call(n, r); }; } n.vet = vetKiem(S, k);
}
// đao một lưỡi: bản rộng dần về mũi, sống dày, mũi vát ngược; lưỡi quay về phía đốt ngón tay (+x), dài bằng kiếm để dùng chung vệt và bài đo
export function lamDao() {
  const G = new THREE.Group(), M = m => new THREE.MeshLambertMaterial({ color: m, side: THREE.DoubleSide }), th = (r0, r1, l, y, m, dep = 1) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, l, 10), M(m)); e.position.y = y; e.scale.z = dep; G.add(e); return e; };
  th(CHUOI.day, CHUOI.day, .185, -.022, 0x4a1f1a); th(.017, .017, .012, .062, 0x8a6a2c); th(.045, .045, .012, .072, 0x8a6a2c, .72);
  const v = new THREE.Mesh(new THREE.TorusGeometry(.021, .0055, 6, 14), M(0x8a6a2c)); v.position.y = -.133; G.add(v);
  const s = new THREE.Shape(); s.moveTo(-.014, .078); s.lineTo(.018, .078); s.bezierCurveTo(.022, .30, .036, .50, .048, .66); s.bezierCurveTo(.052, .76, .030, .83, -.026, .885); s.bezierCurveTo(-.012, .80, -.006, .74, -.010, .66); s.bezierCurveTo(-.014, .46, -.014, .26, -.014, .078);
  const luoi = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .004, bevelEnabled: true, bevelThickness: .003, bevelSize: .003, bevelSegments: 1, curveSegments: 8 }), M(0xb9c3ca)); luoi.position.z = -.002; G.add(luoi);
  const e = new THREE.Shape(); e.moveTo(.0195, .09); e.bezierCurveTo(.024, .30, .038, .50, .0505, .66); e.bezierCurveTo(.054, .76, .032, .83, -.024, .886); e.bezierCurveTo(.022, .82, .040, .75, .038, .66); e.bezierCurveTo(.027, .50, .013, .30, .011, .09);   // dải mài sáng dọc lưỡi
  const mai = new THREE.Mesh(new THREE.ExtrudeGeometry(e, { depth: .0116, bevelEnabled: false, curveSegments: 8 }), M(0xe9eff2)); mai.position.z = -.0058; G.add(mai); for (const m of [luoi, mai]) { m.scale.x = 1.5; m.position.x = .004; } return G;
}
