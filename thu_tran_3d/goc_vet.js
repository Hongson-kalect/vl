/* Vệt kiếm: dải mờ nối vị trí lưỡi ở các lát thời gian gần nhất; chỉ hiện khi lưỡi đi nhanh (nét kéo, thay cho kéo giãn hình). */
import * as THREE from 'three';
export function vetKiem(S, kiem, N = 48) {
  const g = new THREE.BufferGeometry(), P = new Float32Array(N * 6), M = new Float32Array(N * 2), ix = []; for (let i = 0; i < N - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('mo', new THREE.BufferAttribute(M, 1)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute float mo; varying float v; void main(){ v = mo; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float v; void main(){ gl_FragColor = vec4(.13, .17, .24, v); }' })); m.frustumCulled = false; m.renderOrder = 5; S.add(m); let D = [];
  return { m, xoa() { D = []; }, hien(v) { m.visible = v; if (!v) D = []; },
    ghi(cuoi, dt = 1 / 360, bat = 1) {   // gọi mỗi lát nhỏ dt giây; cuoi = 1 thì dựng lại dải
      kiem.updateWorldMatrix(true, false); const mui = kiem.userData.mui ?? .885, a = new THREE.Vector3(0, Math.max(mui * .4, mui - .545), 0).applyMatrix4(kiem.matrixWorld), b = new THREE.Vector3(0, mui, 0).applyMatrix4(kiem.matrixWorld), l = D[D.length - 1]; D.push({ a, b, v: l ? b.distanceTo(l.b) / dt : 0, t: (l ? l.t : 0) + dt, bat }); if (D.length > N) D.shift(); if (!cuoi) return;
      const nay = D[D.length - 1].t; for (let i = 0; i < N; i++) { const k = Math.max(0, D.length - 1 - (N - 1 - i)), e = D[k], tuoi = e ? (nay - e.t) / .11 : 1, s = e ? Math.min(1, Math.max(0, (e.v - 5) / 9)) * e.bat * Math.max(0, 1 - tuoi) : 0; if (!e) continue; e.a.toArray(P, i * 6); e.b.toArray(P, i * 6 + 3); M[i * 2] = 0; M[i * 2 + 1] = s * .46; }
      g.attributes.position.needsUpdate = g.attributes.mo.needsUpdate = true; } };
}
