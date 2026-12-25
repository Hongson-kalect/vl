/* Khớp vai cho nhân vật goc_nv.js: (1) xương đòn đi theo tay, (2) ba xương phụ mỗi bên để da vai không bị vặn như giấy gói kẹo.
   VaiH: nửa đường giữa vai và bắp tay (giữ độ đầy của cơ delta). VaiT0: bắp tay không xoắn. VaiT1: xoắn một nửa. Bắp tay thật (Arm): xoắn đủ.
   Trọng số tính lúc nạp (chiaDa), dùng chung cho da và áo, nên không phải xuất lại GLB. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = (x, a, b) => { const t = kep((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const ten = o => o.name.replace(/[:\s]/g, '').replace('mixamorig', ''), PHU = ['VaiH', 'VaiT0', 'VaiT1'], SS = ['Left', 'Right'];
export const VAI = { nang: 34, dua: 22, cheo: 14, sau: 20 };   // độ: nhấc khi tay giơ, đưa ra trước khi với, thêm khi tay chéo qua ngực, kéo ra sau khi tay thu sau lưng
// thêm xương phụ vào bộ xương (gọi trước khi đo mốc nghỉ)
export function themXuong(B) { for (const s of SS) for (const p of PHU) { const a = B[s + 'Arm'], b = new THREE.Bone(); b.name = s + p; b.position.copy(a.position); b.quaternion.copy(a.quaternion); b.scale.copy(a.scale); a.parent.add(b); b.updateMatrixWorld(true); B[s + p] = b; } }
// chia lại trọng số quanh vai của một lưới có xương
export function chiaDa(m, B) {
  const X = m.skeleton.bones.map(ten), inv = m.skeleton.boneInverses, them = [], thInv = [], so = {}; for (const s of SS) { const i = X.indexOf(s + 'Arm'); if (i < 0) return; for (const p of PHU) { so[s + p] = X.length + them.length; them.push(B[s + p]); thInv.push(inv[i].clone()); } }
  const g = m.geometry, P = g.getAttribute('position'), I = g.getAttribute('skinIndex'), W = g.getAttribute('skinWeight'), n = P.count, I2 = new Uint16Array(n * 4), W2 = new Float32Array(n * 4), v = V3(), arm = SS.map(s => { const i = X.indexOf(s + 'Arm'), f = B[s + 'ForeArm'].position; return { s, i, M: inv[i].clone().multiply(m.bindMatrix), u: f.clone().normalize(), l: f.length() }; });
  const than = new Set(X.map((x, i) => /Spine|Shoulder|Neck|Hips|Head/.test(x) ? i : -1));
  for (let k = 0; k < n; k++) { let w = new Map(); for (let j = 0; j < 4; j++) { const a = W.getComponent(k, j); if (a > 0) w.set(I.getComponent(k, j), (w.get(I.getComponent(k, j)) || 0) + a); }
    for (const a of arm) { const A = w.get(a.i) || 0; if (A <= 0) continue; let T = 0; for (const [i, x] of w) if (than.has(i)) T += x; const a_ = A / (A + T), con = T > 0 ? (A + T) * Math.max(0, 2 * a_ - 1) : A, giua = T > 0 ? (A + T) * 2 * Math.min(a_, 1 - a_) : 0; w.delete(a.i);
      if (T > 0) { const h = (A + T) * Math.max(0, 1 - 2 * a_) / T; for (const [i, x] of w) if (than.has(i)) w.set(i, x * h); w.set(so[a.s + 'VaiH'], giua); }
      v.fromBufferAttribute(P, k).applyMatrix4(a.M); const t = v.dot(a.u) / a.l, x = em(t, .08, .48), y = em(t, .48, .88); w.set(so[a.s + 'VaiT0'], con * (1 - x)); w.set(so[a.s + 'VaiT1'], con * x * (1 - y)); w.set(a.i, con * y); }
    const r = [...w].filter(e => e[1] > 1e-4).sort((p, q) => q[1] - p[1]).slice(0, 4), tong = r.reduce((p, q) => p + q[1], 0) || 1; r.forEach(([i, x], j) => { I2[k * 4 + j] = i; W2[k * 4 + j] = x / tong; }); }
  g.setAttribute('skinIndex', new THREE.BufferAttribute(I2, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W2, 4)); m.bind(new THREE.Skeleton([...m.skeleton.bones, ...them], [...inv, ...thInv]), m.bindMatrix);
}
// góc xương đòn theo hướng bắp tay trong khung ngực (sg = 1 trái, -1 phải)
export function xuongDon(u, sg) { const ra = u.x * sg, e = VAI.nang * em(u.y, -.75, .95) - 2, d = (u.z > 0 ? VAI.dua * u.z * (1 - .5 * em(u.y, .3, 1)) : VAI.sau * u.z) + VAI.cheo * em(-ra, -.15, .7); return Q().setFromEuler(new THREE.Euler(0, -sg * d * RAD, sg * e * RAD, 'YXZ')); }
// đặt xương phụ sau khi đã đặt bắp tay. GOC: hướng lấy làm mốc không xoắn (xuống, trước, ra ngoài): điểm đối của nó ở sau gáy phía vai kia, bắp tay không tới được nên góc xoắn không nhảy
export function lamVai(B, R0, P0) {
  const W = o => o.getWorldQuaternion(Q()), vt = o => o.getWorldPosition(V3()), M = {}, DAT = (o, q) => { o.quaternion.copy(W(o.parent).invert().multiply(q)); o.updateMatrixWorld(true); };
  for (const s of SS) { const sg = s === 'Left' ? 1 : -1, u0 = P0[s + 'ForeArm'].clone().sub(P0[s + 'Arm']).normalize(), g = V3(sg * .50, -.65, .57).normalize(); M[s] = { sg, g, ve: Q().setFromUnitVectors(g, u0).invert(), n2: R0.Spine2.clone().invert(), a: R0[s + 'Arm'].clone().invert(), v: R0[s + 'Shoulder'].clone().invert() }; }
  const xoan = { Left: 0, Right: 0 };
  return { xoan, dat() { const qc = W(B.Spine2).multiply(M.Left.n2), qi = qc.clone().invert(); for (const s of SS) { const o = M[s], u = vt(B[s + 'ForeArm']).sub(vt(B[s + 'Arm'])).normalize().applyQuaternion(qi), N = Q().setFromUnitVectors(o.g, u).multiply(o.ve), t = qi.clone().multiply(W(B[s + 'Arm'])).multiply(o.a).multiply(N.clone().invert()); let a = 2 * Math.atan2(t.x * u.x + t.y * u.y + t.z * u.z, t.w); a = Math.atan2(Math.sin(a), Math.cos(a)); const c = xoan[s] * RAD, b = a + Math.round((c - a) / (2 * Math.PI)) * 2 * Math.PI; if (Math.abs(b) < 195 * RAD) a = b; xoan[s] = a / RAD;   // gần góc khung trước nhất, khỏi lật dấu ở 180 độ
    const T = k => qc.clone().multiply(Q().setFromAxisAngle(u, a * k)).multiply(N), t0 = T(.12); DAT(B[s + 'VaiT0'], t0.clone().multiply(R0[s + 'Arm'])); DAT(B[s + 'VaiT1'], T(.55).multiply(R0[s + 'Arm'])); DAT(B[s + 'VaiH'], W(B[s + 'Shoulder']).multiply(o.v).slerp(t0, .5).multiply(R0[s + 'Arm'])); } } };
}
