/* Dây lưng: một dải dán trên da, chạy liền sau lưng - vai - cùi chỏ - cổ tay và hông - đầu gối - cổ chân. Khớp chỉ gập thì dải chỉ gập theo; dải quấn quanh tay chân là khớp bị vặn.
   doKhop(nv): đọc hướng LĂN THẬT của xương (không suy từ vị trí khớp, nên tay duỗi thẳng vẫn đo được). Dùng cho bàn nắn dáng và cổng kiểm. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), DO = 180 / Math.PI, kep = (x, a, b) => Math.min(b, Math.max(a, x));
const SS = ['Left', 'Right'], BEN = { Left: 'trái', Right: 'phải' };
// [thấp, cao] độ. xoan = vặn quanh trục xương; còn lại là gập, dạng
export const TAM = { vai: [-95, 100], cang: [-70, 85], hang: [-45, 50], cochan: [-38, 38], eo: [-50, 50], co: [-80, 80], khuyu: [4, 145], goi: [2, 152], dui: [-32, 122], dang: [-20, 62] };
const TEN = { vai: 'Bắp tay', cang: 'Cẳng tay', hang: 'Đùi', cochan: 'Cổ chân', khuyu: 'Khuỷu', goi: 'Gối', dui: 'Háng gập', dang: 'Háng dạng' };
export function doKhop(n) {
  const B = n.B, W = b => B[b].getWorldQuaternion(Q()).multiply(n.R0[b].clone().invert()), P = b => V3().setFromMatrixPosition(B[b].matrixWorld), R = {}, them = (id, ten, xuong, x, k, xoan) => { const [a, b] = TAM[k]; R[id] = { ten, xuong, x, lo: a, hi: b, xoan: !!xoan, muc: x >= 0 && b > 0 ? x / b : a < 0 && x < 0 ? x / a : 0, vuot: x < a ? a - x : x > b ? x - b : 0 }; };
  const nguc = W('Spine2'), hong = W('Hips'), iN = nguc.clone().invert(), iH = hong.clone().invert(), vanY = q => { const g = 2 * Math.atan2(q.y, q.w) * DO; return ((g + 540) % 360) - 180; };
  // góc vặn của xương so với cách đưa thẳng từ thế buông xuôi tới hướng hiện tại
  const van = (iq, U, mat, ngang) => { const s = Q().setFromUnitVectors(V3(0, -1, 0), U), f = mat.clone().applyQuaternion(iq); f.addScaledVector(U, -f.dot(U)); return Math.atan2(f.dot(V3(ngang, 0, 0).applyQuaternion(s)), f.dot(V3(0, 0, 1).applyQuaternion(s))) * DO; };
  const quanh = (a, b, truc) => { const q = a.clone().invert().multiply(b), g = 2 * Math.atan2(V3(q.x, q.y, q.z).dot(truc), q.w) * DO; return ((g + 540) % 360) - 180; };
  them('eo', 'Eo', 'Spine', vanY(iH.clone().multiply(nguc)), 'eo', 1); them('co', 'Cổ', 'Neck', vanY(iN.clone().multiply(W('Head'))), 'co', 1);
  for (const s of SS) { const sg = s === 'Left' ? 1 : -1, b = BEN[s], t = (k, x, xuong, xoan) => them(k + s[0], `${TEN[k]} ${b}`, s + xuong, x, k, xoan);
    const A = P(s + 'Arm'), E = P(s + 'ForeArm'), H = P(s + 'Hand'), U = E.clone().sub(A).normalize(), F = H.clone().sub(E).normalize(), qa = W(s + 'Arm'), qh = W(s + 'Hand');
    t('vai', van(iN, U.clone().applyQuaternion(iN), V3(0, 0, 1).applyQuaternion(qa), -sg), 'Arm', 1);
    const tr = n.P0[s + 'Hand'].clone().sub(n.P0[s + 'ForeArm']).normalize(); t('cang', -sg * quanh(qa, qh, tr), 'ForeArm', 1); t('khuyu', U.angleTo(F) * DO, 'ForeArm');
    const h = P(s + 'UpLeg'), g = P(s + 'Leg'), c = P(s + 'Foot'), D = g.clone().sub(h).normalize(), C = c.clone().sub(g).normalize(), d = D.clone().applyQuaternion(iH), qd = W(s + 'UpLeg');
    t('hang', van(iH, d, V3(0, 0, 1).applyQuaternion(qd), sg), 'UpLeg', 1); t('goi', D.angleTo(C) * DO, 'Leg'); t('dui', Math.atan2(d.z, Math.hypot(d.x, d.y) * (d.y > 0 ? -1 : 1)) * DO, 'UpLeg'); t('dang', Math.asin(kep(d.x * sg, -1, 1)) * DO, 'UpLeg');
    t('cochan', sg * quanh(W(s + 'Leg'), W(s + 'Foot'), V3(0, 1, 0)), 'Foot', 1); }
  return R;
}
const XANH = new THREE.Color(0x35c26b), VANG = new THREE.Color(0xffc928), DO_ = new THREE.Color(0xff2d20);
export const mauMuc = (m, c = new THREE.Color()) => m < .7 ? c.copy(XANH) : m < 1 ? c.copy(XANH).lerp(VANG, (m - .7) / .3) : c.copy(VANG).lerp(DO_, Math.min(1, (m - 1) / .12 + .35));
// dán dây lên da; trả { g, ve(khop) } gọi ve sau mỗi lần nv.giai
export function lamDay(n, rong = .016) {
  n.nghi(); n.g.updateMatrixWorld(true); const luoi = []; n.g.traverse(o => { if (o.isSkinnedMesh && !o.vien) luoi.push(o); });
  const tinh = luoi.map(m => { m.skeleton.update(); const p = m.geometry.getAttribute('position'), a = new Float32Array(p.count * 3), v = V3(); for (let i = 0; i < p.count; i++) m.applyBoneTransform(i, v.fromBufferAttribute(p, i)).applyMatrix4(m.matrixWorld).toArray(a, i * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setIndex(m.geometry.index); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); o.m = m; return o; });
  const ray = new THREE.Raycaster(), P0 = n.P0, dan = (p, d, k) => { d = d.clone().normalize(); for (const xa of [.22, .12]) { ray.set(p.clone().addScaledVector(d, xa), d.clone().negate()); ray.far = xa; const h = ray.intersectObjects(tinh)[0]; if (!h) continue; const f = h.face, a = h.object.geometry.getAttribute('position'), g = i => V3().fromBufferAttribute(a, i), bc = THREE.Triangle.getBarycoord(h.point, g(f.a), g(f.b), g(f.c), V3()); return { m: h.object.m, i: [f.a, f.b, f.c], w: bc.toArray(), lat: Math.sign(f.normal.dot(d)) || 1, k }; } return null; };
  const L = (a, b, t) => P0[a].clone().lerp(P0[b], t), S = V3(0, 0, -1), T = V3(0, 0, 1), DAY = [], doan = (a, b, d, ks, k) => ks.map(t => dan(L(a, b, t), d, k));
  DAY.push([...doan('Hips', 'Spine1', S, [-.25, .1, .4, .7], 'eo'), ...doan('Spine1', 'Neck', S, [0, .25, .5, .75, .95], 'eo'), ...doan('Neck', 'Head', S, [.35, .7], 'co')]);
  for (const s of SS) { const sg = s === 'Left' ? 1 : -1, c = s[0], nen = V3(0, P0[s + 'Arm'].y - .02, P0.Spine2.z), x = P0[s + 'Arm'].x;
    DAY.push([...[0, .3, .6, .85].map(t => dan(nen.clone().setX(x * t), S, 'vai' + c)), ...doan(s + 'Arm', s + 'ForeArm', S, [.08, .22, .36, .5, .64, .78, .9, 1], 'vai' + c), ...doan(s + 'ForeArm', s + 'Hand', S, [.12, .26, .4, .55, .7, .85, 1], 'cang' + c), ...doan(s + 'Hand', s + 'HandPinky1', S, [.4, .85], 'cang' + c)]);
    const y = P0.Hips.y + .03, h = V3(0, y, P0.Hips.z), G = [180, 150, 120, 90, 60, 35].map(g => dan(h, V3(sg * Math.sin(g / DO), 0, Math.cos(g / DO)), 'eo'));
    DAY.push([...G, ...doan(s + 'UpLeg', s + 'Leg', T, [.1, .25, .4, .55, .7, .85, 1], 'hang' + c), ...doan(s + 'Leg', s + 'Foot', T, [.12, .28, .44, .6, .76, .9], 'cochan' + c), ...doan(s + 'Foot', s + 'ToeBase', V3(0, 1, .35), [.35, .8], 'cochan' + c)]); }
  for (const o of tinh) o.geometry.dispose();
  const g = new THREE.Group(), ND = 4, ds = DAY.map(d => { d = d.filter(Boolean); const so = (d.length - 1) * ND + 1, geo = new THREE.BufferGeometry(), ix = []; for (let i = 0; i < so - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); geo.setIndex(ix); for (const k of ['position', 'color']) geo.setAttribute(k, new THREE.BufferAttribute(new Float32Array(so * 6), 3)); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })); m.frustumCulled = false; g.add(m); return { d, so, geo }; });
  const mau = new THREE.Color();
  return { g, ve(K = doKhop(n)) { for (const m of luoi) m.skeleton.update();
      for (const { d, so, geo } of ds) { const p = [], u = []; for (const e of d) { const [a, b, c] = e.i.map(i => e.m.applyBoneTransform(i, V3().fromBufferAttribute(e.m.geometry.getAttribute('position'), i)).applyMatrix4(e.m.matrixWorld)); u.push(V3().crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize().multiplyScalar(e.lat)); p.push(a.multiplyScalar(e.w[0]).addScaledVector(b, e.w[1]).addScaledVector(c, e.w[2])); }
        const U = u.map((x, i) => x.clone().multiplyScalar(2).add(u[Math.max(0, i - 1)]).add(u[Math.min(u.length - 1, i + 1)]).normalize()), C = new THREE.CatmullRomCurve3(p.map((x, i) => x.addScaledVector(U[i], .006))), A = geo.getAttribute('position'), M = geo.getAttribute('color');
        for (let i = 0; i < so; i++) { const j = Math.min(d.length - 2, Math.floor(i / ND)), f = i / ND - j, x = C.getPoint(i / (so - 1)), t = C.getTangent(i / (so - 1)), nn = U[j].clone().lerp(U[j + 1], f), r = V3().crossVectors(t, nn).normalize().multiplyScalar(rong / 2); A.setXYZ(i * 2, x.x + r.x, x.y + r.y, x.z + r.z); A.setXYZ(i * 2 + 1, x.x - r.x, x.y - r.y, x.z - r.z);
          mauMuc((K[d[j].k]?.muc || 0) * (1 - f) + (K[d[j + 1].k]?.muc || 0) * f, mau); M.setXYZ(i * 2, mau.r, mau.g, mau.b); M.setXYZ(i * 2 + 1, mau.r, mau.g, mau.b); } A.needsUpdate = M.needsUpdate = true; } } };
}
