/* Sửa khớp lúc nạp, không phải xuất lại GLB, dùng chung cho da và áo:
   (1) cổ chân dời về giữa ống chân (file gốc đặt lệch ra trước khoảng 3 cm, cao quá 2 cm), (2) gối và khuỷu có một xương phụ gập nửa góc nên gập sâu không bẹp, (3) đáy chậu bám theo hông, không bị hai đùi kéo mất khi ngồi. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), ten = o => o.name.replace(/[:\s]/g, '').replace('mixamorig', ''), em = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const SS = ['Left', 'Right'], W = o => o.getWorldQuaternion(Q()), V = o => o.getWorldPosition(V3());
export const KHOP = { caoCoChan: .047, vungCoChan: .028, goi: .055, khuyu: .036 };   // cao cổ chân theo chiều cao người; nửa bề rộng vùng chuyển da (m)
const CAP = [['Goi', 'UpLeg', 'Leg', 'Foot', 'goi'], ['Khuyu', 'Arm', 'ForeArm', 'Hand', 'khuyu']];
// dời khớp cổ chân, thêm xương phụ; gọi trước khi đo mốc nghỉ. Trả mốc cũ để động tác đặt bàn chân đúng chỗ như trước
export function doiKhop(B, luoi) {
  const p = []; for (const m of luoi) { const a = m.geometry.getAttribute('position'); m.skeleton.update(); for (let i = 0; i < a.count; i++) p.push(m.applyBoneTransform(i, V3().fromBufferAttribute(a, i)).applyMatrix4(m.matrixWorld)); }
  const cao = p.reduce((a, v) => Math.max(a, v.y), 0), moc = { doi: {}, D: {}, P: {}, b: {}, yaw: {}, coChan: V(B.LeftFoot).y, daiChan: V(B.LeftUpLeg).distanceTo(V(B.LeftLeg)) + V(B.LeftLeg).distanceTo(V(B.LeftFoot)) };
  const tam = (s, h) => { const g = V(B[s + 'Foot']), k = p.filter(v => Math.abs(v.y - h * cao) < .012 && Math.hypot(v.x - g.x, v.z - g.z) < .13), b = new THREE.Box3().setFromPoints(k); return b.getCenter(V3()).setY(h * cao); };   // tâm mặt cắt ống chân
  for (const s of SS) { const f = B[s + 'Foot'], n = B[s + 'ToeBase'], cu = V(f), mui = V(n), Mc = f.matrixWorld.clone(), a = tam(s, .078), b = tam(s, .105), moi = a.clone().lerp(b, (KHOP.caoCoChan - .078) / .027);
    moc.yaw[s] = Math.atan2(mui.x - cu.x, mui.z - cu.z); f.position.copy(f.parent.worldToLocal(moi.clone())); f.updateMatrixWorld(true); n.position.copy(f.worldToLocal(mui)); n.updateMatrixWorld(true); moc.doi[s] = moi.clone().sub(cu); moc.D[s] = f.matrixWorld.clone().invert().multiply(Mc); moc.P[s] = moi; moc.b[s] = V(B[s + 'Leg']).distanceTo(cu); }
  for (const s of SS) for (const [k, tr, du] of CAP) { const a = B[s + du], b = new THREE.Bone(); b.name = s + k + 'H'; b.position.copy(a.position); b.quaternion.copy(a.quaternion); b.scale.copy(a.scale); B[s + tr].add(b); b.updateMatrixWorld(true); B[s + k + 'H'] = b; }
  return moc;
}
// chia lại trọng số cổ chân, gối, khuỷu, đáy chậu của một lưới (sau chiaDa)
export function chiaKhop(m, B, moc) {
  const X = m.skeleton.bones.map(ten), inv = m.skeleton.boneInverses.map(a => a.clone()), so = n => X.indexOf(n); if (SS.some(s => ['UpLeg', 'Leg', 'Foot', 'Arm', 'ForeArm'].some(n => so(s + n) < 0))) return; const hong = so('Hips');
  for (const s of SS) inv[so(s + 'Foot')].premultiply(moc.D[s]);
  const them = [], thInv = [], K = []; const goc = i => V3().setFromMatrixPosition(inv[i].clone().invert());   // vị trí khớp trong hệ gắn da
  for (const s of SS) for (const [k, tr, du, cu, r] of CAP) { const a = so(s + tr), b = so(s + du), c = so(s + cu), o = goc(b), tr_ = tr === 'Arm' ? [a, so(s + 'VaiT0'), so(s + 'VaiT1')].filter(i => i >= 0) : [a], n = o.clone().sub(goc(a)).normalize(); if (c >= 0) n.add(goc(c).sub(o).normalize()).normalize(); K.push({ tren: tr_, duoi: b, phu: X.length + them.length, o, n, r: KHOP[r] }); them.push(B[s + k + 'H']); thInv.push(inv[b].clone()); }
  const CC = SS.map(s => { const a = so(s + 'Leg'), b = so(s + 'Foot'), o = goc(b); return { a, b, o, n: o.clone().sub(goc(a)).normalize() }; }), HG = goc(so('LeftUpLeg')), HP = goc(so('RightUpLeg')), g = m.geometry, P = g.getAttribute('position'), I = g.getAttribute('skinIndex'), G = g.getAttribute('skinWeight'), n = P.count, I2 = new Uint16Array(n * 4), W2 = new Float32Array(n * 4), v = V3(), u = V3(), dui = SS.map(s => so(s + 'UpLeg')), giua = (HG.x + HP.x) / 2, day = HG.y - .15;
  for (let k = 0; k < n; k++) { const w = new Map(); for (let j = 0; j < 4; j++) { const a = G.getComponent(k, j); if (a > 0) w.set(I.getComponent(k, j), (w.get(I.getComponent(k, j)) || 0) + a); } v.fromBufferAttribute(P, k).applyMatrix4(m.bindMatrix); const l = i => w.get(i) || 0;
    for (const c of CC) { const t = l(c.a) + l(c.b); if (t < .01) continue; const f = em(u.copy(v).sub(c.o).dot(c.n), -KHOP.vungCoChan, KHOP.vungCoChan); w.set(c.a, t * (1 - f)); w.set(c.b, t * f); }
    for (const c of K) { const tr = c.tren.reduce((a, i) => a + l(i), 0), t = tr + l(c.duoi), x = u.copy(v).sub(c.o).dot(c.n) / c.r; if (t < .01 || x < -1.5 || x > 1.5) continue; const f = em(x, -1, 1), d = Math.max(0, 2 * f - 1), p = 1 - Math.abs(2 * f - 1), c1 = Math.max(0, 1 - 2 * f); if (tr > 0) for (const i of c.tren) w.set(i, l(i) / tr * t * c1); else w.set(c.tren[0], t * c1); w.set(c.duoi, t * d); w.set(c.phu, t * p); }
    { const t = dui.reduce((a, i) => a + l(i), 0), x = Math.abs(v.x - giua), y = v.y - day; if (t > .01 && x < .10 && y > 0) { const e = .6 * (1 - em(x, 0, .10)) * em(y, 0, .09) * (1 - em(v.y, HG.y - .03, HG.y + .05)); for (const i of dui) w.set(i, l(i) * (1 - e)); w.set(hong, l(hong) + t * e); } }
    { const f = em(v.y, HG.y + .04, HG.y + .14); if (f > 0) for (const i of dui) { const t = l(i) * f; if (t > 0) { w.set(i, l(i) - t); w.set(hong, l(hong) + t); } } }   // cạp quần theo chậu, không theo đùi
    const r = [...w].filter(e => e[1] > 1e-4).sort((p, q) => q[1] - p[1]).slice(0, 4), tong = r.reduce((p, q) => p + q[1], 0) || 1; r.forEach(([i, x], j) => { I2[k * 4 + j] = i; W2[k * 4 + j] = x / tong; }); }
  g.setAttribute('skinIndex', new THREE.BufferAttribute(I2, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W2, 4)); m.bind(new THREE.Skeleton([...m.skeleton.bones, ...them], [...inv, ...thInv]), m.bindMatrix);
}
// đặt xương phụ sau khi đã đặt tay chân: gập đúng nửa góc quanh trục gập, chịu nửa phần xoắn của đốt dưới
export function lamKhop(B, R0, P0) {
  const D = SS.flatMap(s => CAP.map(([k, tr, du, cu]) => ({ h: B[s + k + 'H'], a: B[s + tr], b: B[s + du], c: B[s + cu], u0: P0[s + du].clone().sub(P0[s + tr]).normalize(), v0: P0[s + cu].clone().sub(P0[s + du]).normalize(), ia: R0[s + tr].clone().invert(), ib: R0[s + du].clone().invert(), r: R0[s + du] })));
  return { dat() { for (const o of D) { const qa = W(o.a).multiply(o.ia), qb = W(o.b).multiply(o.ib), v1 = o.v0.clone().applyQuaternion(qa), v2 = o.v0.clone().applyQuaternion(qb), g = Q().setFromUnitVectors(v1, v2), t = qb.multiply(g.clone().multiply(qa).invert()); let x = 2 * Math.atan2(t.x * v2.x + t.y * v2.y + t.z * v2.z, t.w); x = Math.atan2(Math.sin(x), Math.cos(x));
    const nua = Q().slerp(g, .5), q = Q().setFromAxisAngle(v1.applyQuaternion(nua), x / 2).multiply(nua).multiply(qa).multiply(o.r); o.h.quaternion.copy(W(o.h.parent).invert().multiply(q)); o.h.updateMatrixWorld(true); } } };
}
