/* Nhân vật 3D ghép lớp: thân gốc + tóc + áo (tools/thu/goc3d). Hệ trục: x = trái nhân vật, y = lên, z = trước mặt.
   napXbot() -> kho động tác Mixamo; napNV({ai, ao, toc}) -> nhân vật; nv.mocap() chép Xbot, nv.the(P) đặt theo thế (tay chân đặt bằng IK), nv.vai(dt) chạy vạt áo + đuôi tóc. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const L = new GLTFLoader(), V3 = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), ten = o => o.name.replace(/[:\s]/g, '').replace('mixamorig', '');
const W = o => o.getWorldQuaternion(Q()), V = o => o.getWorldPosition(V3()), M4 = new THREE.Matrix4(), RAD = Math.PI / 180, kep = (x, a, b) => Math.min(b, Math.max(a, x));
const DAT = (o, q) => { o.quaternion.copy(W(o.parent).invert().multiply(q)); o.updateMatrixWorld(true); };
const HE = (d, p) => { const z = p.clone().addScaledVector(d, -p.dot(d)); if (z.lengthSq() < 1e-6) z.set(0, 0, 1).addScaledVector(d, -d.z); z.normalize(); return Q().setFromRotationMatrix(M4.clone().makeBasis(V3().crossVectors(d, z), d, z)); };   // khung (trục xương d, hướng gập p)
const BUOC = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255, 208, 208, 208, 255, 255, 255, 255, 255]), 3, 1); BUOC.minFilter = BUOC.magFilter = THREE.NearestFilter; BUOC.needsUpdate = true;
const BAC = new THREE.DataTexture(new Uint8Array([.10, .16, .62, .88, 1, 1].flatMap(v => [v * 255, v * 255, v * 255, 255])), 6, 1); BAC.minFilter = BAC.magFilter = THREE.NearestFilter; BAC.needsUpdate = true;   // mảng phẳng (hướng C): nhiều bậc hơn để các mặt tách nhau
export const vien = [];
// lưới mảng phẳng tách đỉnh theo mặt: gộp pháp tuyến theo vị trí để viền mực không nứt
function phapEm(g) { const p = g.getAttribute('position'), n = g.getAttribute('normal'), M = new Map(), k = i => `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`; for (let i = 0; i < p.count; i++) { const e = M.get(k(i)) || M.set(k(i), new THREE.Vector3()).get(k(i)); e.x += n.getX(i); e.y += n.getY(i); e.z += n.getZ(i); } const a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) M.get(k(i)).clone().normalize().toArray(a, i * 3); g.setAttribute('nem', new THREE.BufferAttribute(a, 3)); }
let X = null, xB = {}, xR = {}, xH0, xb;
export async function napXbot() {
  xb = await L.loadAsync('vrm/Xbot.glb'); X = xb.scene; X.visible = false; X.updateMatrixWorld(true); X.traverse(o => { if (o.isBone) { xB[ten(o)] = o; xR[ten(o)] = W(o); } }); xH0 = V(xB.Hips);
  X.chan0 = { Left: V(xB.LeftFoot), Right: V(xB.RightFoot) }; X.dai = V(xB.LeftUpLeg).y - V(xB.LeftFoot).y; return { X, clips: xb.animations };
}
export async function napNV({ ai = 'nam', ao = null, toc = null, x = 0, than: tep = `nv/goc_${ai}.glb`, nguyen = false }) {
  const g = new THREE.Group(); g.position.x = 0; const than = (await L.loadAsync(tep)).scene; g.add(than); g.updateMatrixWorld(true);
  const B = {}, Lop = {}, luoi = []; than.traverse(o => { if (o.isBone) B[ten(o)] = o; if (o.isSkinnedMesh) luoi.push(o); });
  const son = (m, vai) => { m.frustumCulled = false; const mau = !!m.geometry.getAttribute('color'); if (mau && !m.geometry.getAttribute('nem')) phapEm(m.geometry); m.material = nguyen ? new THREE.MeshLambertMaterial({ map: m.material.map }) : new THREE.MeshToonMaterial({ map: m.material.map, vertexColors: mau, gradientMap: mau ? BAC : BUOC, side: vai ? THREE.DoubleSide : THREE.FrontSide }); if (m.material.map) m.material.map.anisotropy = 4;
    const ink = new THREE.MeshBasicMaterial({ color: 0x1d1610, side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 12 }); ink.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', mau ? 'vec3 transformed = position + nem * .0028;' : 'vec3 transformed = position + normal * .0045;'); if (mau) s.vertexShader = 'attribute vec3 nem;\n' + s.vertexShader; }; const v = new THREE.SkinnedMesh(m.geometry, ink); v.bind(m.skeleton, m.bindMatrix); v.frustumCulled = false; m.parent.add(v); vien.push(v); v.vien = true; if (nguyen) v.visible = false; if (mau) { v.visible = false; m.castShadow = m.receiveShadow = true; } return v; };
  for (const m of luoi) son(m, false); const goc = luoi.map(m => [m, m.geometry.index.clone()]), TD = [];   // TD: xương thêm (vạt, đuôi tóc)
  // ---- lớp thay được: cùng bộ xương, xương lạ thì mọc thêm
  async function mac(cho, file) {
    if (Lop[cho]) { for (const o of Lop[cho].o) { o.parent.remove(o); const i = vien.indexOf(o); if (i >= 0) vien.splice(i, 1); } for (const b of Lop[cho].b) { b.parent.remove(b); } for (let i = TD.length; i--;) if (TD[i].cho === cho) TD.splice(i, 1); delete Lop[cho]; }
    if (file) { nghi(); const s = (await L.loadAsync(file)).scene, them = [], ms = [], che = []; s.updateMatrixWorld(true); s.traverse(o => { if (o.isSkinnedMesh) ms.push(o); if (o.userData.che) che.push(...JSON.parse(o.userData.che)); });
      const xuong = []; s.traverse(o => { if (o.isBone) xuong.push(o); }); const moi = {};
      for (const b of xuong) { const n = ten(b); if (B[n]) continue; const c = new THREE.Bone(); c.name = b.name; c.position.copy(b.position); c.quaternion.copy(b.quaternion); c.scale.copy(b.scale); const cha = moi[ten(b.parent)] || B[ten(b.parent)]; cha.add(c); c.updateMatrixWorld(true); moi[n] = c; them.push(c); const con = b.children.find(e => e.isBone); TD.push({ cho, n, o: c, cha, con: con && ten(con), q0: c.quaternion.clone(), x0: c.position.clone() }); }
      const o = []; for (const m of ms) { const k = new THREE.SkinnedMesh(m.geometry, m.material); k.bind(new THREE.Skeleton(m.skeleton.bones.map(b => moi[ten(b)] || B[ten(b)]), m.skeleton.boneInverses), m.bindMatrix); luoi[0].parent.add(k); o.push(k, son(k, true)); }
      Lop[cho] = { o, b: them.slice(0, 0).concat(them.filter(c => !them.includes(c.parent))), che: new Set(che), file }; dungVai(cho); }
    const an = new Set(); for (const k in Lop) Lop[k].che.forEach(i => an.add(i));
    for (const [m, ix] of goc) { const id = m.geometry.getAttribute('_id'), r = []; if (!id) continue; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2); if (!(an.has(Math.round(id.getX(a))) && an.has(Math.round(id.getX(b))) && an.has(Math.round(id.getX(c))))) r.push(a, b, c); } m.geometry.setIndex(r); m.geometry.index.needsUpdate = true; for (const e of m.parent.children) if (e.vien && e.geometry === m.geometry) e.geometry = m.geometry; }
  }
  // ---- mốc nghỉ
  const R0 = {}, P0 = {}, q0 = {}; for (const k in B) { R0[k] = W(B[k]); P0[k] = V(B[k]); q0[k] = B[k].quaternion.clone(); } const hip0 = B.Hips.position.clone();
  function nghi() { for (const k in B) B[k].quaternion.copy(q0[k]); B.Hips.position.copy(hip0); for (const t of TD) { t.o.quaternion.copy(t.q0); t.o.position.copy(t.x0); } g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true); }
  const SS = ['Left', 'Right'], CO = {}, dai = (a, b) => P0[a].distanceTo(P0[b]), huong = (a, b) => P0[b].clone().sub(P0[a]).normalize();
  for (const s of SS) { const yaw = Math.atan2(huong(s + 'Foot', s + 'ToeBase').x, huong(s + 'Foot', s + 'ToeBase').z); CO[s] = { yaw, a: dai(s + 'UpLeg', s + 'Leg'), b: dai(s + 'Leg', s + 'Foot'), c: dai(s + 'Arm', s + 'ForeArm'), d: dai(s + 'ForeArm', s + 'Hand'),
      dui: HE(huong(s + 'UpLeg', s + 'Leg'), V3(0, 0, 1)).invert().multiply(R0[s + 'UpLeg']), cang: HE(huong(s + 'Leg', s + 'Foot'), V3(0, 0, 1)).invert().multiply(R0[s + 'Leg']), bap: HE(huong(s + 'Arm', s + 'ForeArm'), V3(0, 0, -1)).invert().multiply(R0[s + 'Arm']), cam: HE(huong(s + 'ForeArm', s + 'Hand'), V3(0, 0, -1)).invert().multiply(R0[s + 'ForeArm']),
      ban: R0[s + 'ForeArm'].clone().invert().multiply(R0[s + 'Hand']), ngon: q0[s + 'HandMiddle1'], th: huong(s + 'ForeArm', s + 'Hand') }; }
  const daiChan = CO.Left.a + CO.Left.b, coChan = P0.LeftFoot.y, TG = { g: Q() };   // TG.g: hướng cả người (yaw)
  function haiDot(o1, o2, l1, l2, F1, F2, dich, cuc) {   // IK hai đốt; cuc = hướng khuỷu / gối chỉ ra
    const a = V(o1), d = dich.clone().sub(a), D = kep(d.length(), Math.abs(l1 - l2) + .01, (l1 + l2) * .9985); d.normalize(); const p = cuc.clone().addScaledVector(d, -cuc.dot(d)).normalize(), c = (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), giua = a.clone().addScaledVector(d, l1 * c).addScaledVector(p, l1 * Math.sqrt(Math.max(0, 1 - c * c)));
    DAT(o1, HE(giua.clone().sub(a).normalize(), p).multiply(F1)); DAT(o2, HE(a.clone().addScaledVector(d, D).sub(giua).normalize(), p).multiply(F2));
  }
  const DBAN = {}, truc = {}; for (const s of SS) { const d = huong(s + 'Hand', s + 'HandMiddle1'), c = P0[s + 'HandIndex1'].clone().sub(P0[s + 'HandPinky1']); c.addScaledVector(d, -c.dot(d)).normalize(); truc[s] = { d, cai: c, long: V3().crossVectors(d, c).multiplyScalar(s === 'Left' ? 1 : -1).normalize() }; }   // long = hướng lòng bàn tay
  const NGON = { Index: [1, 1], Middle: [1.02, 1.02], Ring: [1.04, 1.04], Pinky: [1.06, 1.06] };
  function ngon(s, g1, g2, gc = .25) {   // gập ngón (rad) quanh trục ngang bàn tay; gc = ngón cái khép vào lòng
    const qh = W(B[s + 'Hand']).multiply(R0[s + 'Hand'].clone().invert()), t = truc[s], ax = V3().crossVectors(t.d, t.long).normalize(), X = (a, g) => Q().setFromAxisAngle(a, g), k = kep((g1 - .4) / 1.0, 0, 1);
    for (const n in NGON) { const [a, b] = NGON[n], u = huong(`${s}Hand${n}1`, `${s}Hand${n}2`), xoe = Q().slerp(Q().setFromUnitVectors(u, t.d), k);   // nắm lại thì bốn ngón khép song song
      DAT(B[`${s}Hand${n}1`], qh.clone().multiply(xoe).multiply(X(ax, g1 * a)).multiply(R0[`${s}Hand${n}1`])); DAT(B[`${s}Hand${n}2`], qh.clone().multiply(xoe).multiply(X(ax, g1 * a + g2 * b)).multiply(R0[`${s}Hand${n}2`])); if (B[`${s}Hand${n}3`]) DAT(B[`${s}Hand${n}3`], qh.clone().multiply(xoe).multiply(X(ax, g1 * a + g2 * b * 1.62)).multiply(R0[`${s}Hand${n}3`])); }
    const u = huong(s + 'HandThumb1', s + 'HandThumb2'), h = (d, l, c) => V3().addScaledVector(t.d, d).addScaledVector(t.long, l).addScaledVector(t.cai, c).normalize(), m = Math.max(k, gc * .25);   // ngón cái: buông thì hơi khép, nắm thì gập vào lòng rồi vắt ngang ngoài các ngón
    for (const [n, dich] of [[1, h(.55, .80, -.05)], [2, h(.35, .10, -.93)]]) DAT(B[`${s}HandThumb${n}`], qh.clone().multiply(Q().slerp(Q().setFromUnitVectors(u, dich), m)).multiply(R0[`${s}HandThumb${n}`])); }
  // xoay bàn tay: cẳng tay chịu nửa phần vặn để cổ tay không thắt lại
  function ban(s, van, gap, nghieng) { const f = B[s + 'ForeArm'], h = B[s + 'Hand'], d = V(h).sub(V(f)).normalize(); DAT(f, Q().setFromAxisAngle(d, van * .5).multiply(W(f))); const nen = W(f).multiply(CO[s].ban), k = nen.clone().multiply(R0[s + 'Hand'].clone().invert()), cai = truc[s].cai.clone().applyQuaternion(k), ld = truc[s].long.clone().applyQuaternion(k); DAT(h, Q().setFromAxisAngle(d, van * .5).multiply(Q().setFromAxisAngle(cai, gap)).multiply(Q().setFromAxisAngle(ld, nghieng)).multiply(nen)); }
  // cầm kiếm: song = phía ngón cái (sống kiếm), goc = góc giữa lưỡi và cẳng tay. Kiếm lăn trong lòng bàn tay 42..95 độ, phần còn lại cổ tay bẻ (tối đa 32 độ), cẳng tay xoay chịu 60%
  function cam(s, song, goc, vanCo) {
    const f = B[s + 'ForeArm'], h = B[s + 'Hand'], t = truc[s], d = V(h).sub(V(f)).normalize(), cu = t.cai.clone().applyQuaternion(W(f).multiply(CO[s].ban).multiply(R0[s + 'Hand'].clone().invert())); cu.addScaledVector(d, -cu.dot(d)).normalize(); if (vanCo !== undefined) song = cu.clone().applyAxisAngle(d, vanCo);   // vanCo: độ xoay cẳng tay cho sẵn (rad), thay cho song
    const c = song.clone().addScaledVector(d, -song.dot(d)).normalize(), lan = kep(goc, 42 * RAD, 95 * RAD), be = kep(goc - lan, -32 * RAD, 32 * RAD), nhon = d.clone().multiplyScalar(Math.cos(be)).addScaledVector(c, Math.sin(be)), cai = c.clone().multiplyScalar(Math.cos(be)).addScaledVector(d, -Math.sin(be));
    const khung = (x, y) => Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, V3().crossVectors(x, y))), xoay = khung(nhon, cai).multiply(khung(t.d, t.cai).invert()), van = Math.atan2(V3().crossVectors(cu, c).dot(d), cu.dot(c));
    DAT(f, Q().setFromAxisAngle(d, van * .6).multiply(W(f))); DAT(h, xoay.multiply(R0[s + 'Hand'])); nv.do = { van: van / RAD, be: be / RAD, lan: lan / RAD }; if (nv.xoayKiem) nv.xoayKiem(lan);
  }
  // kiếm sắp cắm đất thì cổ tay ngửa dần lên cho mũi cách đất 5 cm
  function trenDat(s, song, goc) { const h = V(B[s + 'Hand']), d = h.clone().sub(V(B[s + 'ForeArm'])).normalize(), c = song.clone().addScaledVector(d, -song.dot(d)).normalize(); for (let i = 0; i < 160 && h.y + .98 * (Math.cos(goc) * d.y + Math.sin(goc) * c.y) < .05; i++) goc += .5 * RAD; return goc; }
  // kiếm phải quét qua sát đất (thu ra sau hông): giữ mũi trên đất và lượn vòng ra ngoài phía tay cầm, không nhảy từ trước ra sau như trenDat. Trả [song, goc]
  function vongDat(s, song, goc) { const h = V(B[s + 'Hand']), d = h.clone().sub(V(B[s + 'ForeArm'])).normalize(), c = song.clone().addScaledVector(d, -song.dot(d)).normalize(), n = d.clone().multiplyScalar(Math.cos(goc)).addScaledVector(c, Math.sin(goc)), day = kep((.07 - h.y) / .98, -1, .9), thieu = day - n.y; if (thieu <= 0) return [song, goc];
    const w = V3(n.x + (s === 'Right' ? -1 : 1) * thieu * 1.6, 0, n.z).normalize().multiplyScalar(Math.sqrt(1 - day * day)); w.y = day; return [w, d.angleTo(w)]; }
  // đặt bàn tay đúng hướng gốc: dd = cổ tay -> gốc ngón giữa, dc = phía ngón cái; cẳng tay xoay chịu 60% phần vặn
  function banDat(s, dd, dc) {
    const f = B[s + 'ForeArm'], h = B[s + 'Hand'], t = truc[s], x = dd.clone().normalize(), y = dc.clone().addScaledVector(x, -dc.dot(x)).normalize(), kh = (a, b) => Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a, b, V3().crossVectors(a, b))), xoay = kh(x, y).multiply(kh(t.d, t.cai).invert());
    const d = V(h).sub(V(f)).normalize(), nen = W(f).multiply(CO[s].ban).multiply(R0[s + 'Hand'].clone().invert()), lech = xoay.clone().multiply(nen.invert()), van = 2 * Math.atan2(V3(lech.x, lech.y, lech.z).dot(d), lech.w), v = Math.atan2(Math.sin(van), Math.cos(van));
    DAT(f, Q().setFromAxisAngle(d, v * .6).multiply(W(f))); DAT(h, xoay.multiply(R0[s + 'Hand'])); if (s === 'Right') nv.do = { van: v / RAD };
  }
  function chanDat(s, dich, cuc, yaw, chuc = 0, nghieng = 0, mui = 0) { const c = CO[s]; haiDot(B[s + 'UpLeg'], B[s + 'Leg'], c.a, c.b, c.dui, c.cang, dich, cuc); const q = Q().setFromEuler(new THREE.Euler(chuc, yaw - c.yaw, nghieng, 'YXZ')); DAT(B[s + 'Foot'], q.clone().multiply(R0[s + 'Foot'])); DAT(B[s + 'ToeBase'], q.multiply(Q().setFromEuler(new THREE.Euler(mui, 0, 0))).multiply(R0[s + 'ToeBase'])); }
  const nv = { g, B, truc, CO, P0, R0, Lop, TD, ai, mac, nghi, x, cao: P0.Head.y, daiChan,
    // ---- chép Mixamo: thân chép hướng (bớt lắc hông), chân đặt bằng IK theo cổ chân mẫu nên đế luôn bám đất, tay chép hướng từng đốt
    mocap({ lac = 1, rong = 1, hop = 0, tay = 1 } = {}) {
      const k = daiChan / X.dai, dl = n => W(xB[n]).multiply(xR[n].clone().invert()), bot = (q, a) => Q().slerp(q, a); g.position.set(x, 0, 0); g.quaternion.identity(); g.updateMatrixWorld(true);
      const dh = dl('Hips'), p = V(xB.Hips).sub(xH0).multiplyScalar(k); p.x *= lac; p.z = 0; p.add(P0.Hips); p.x += x; B.Hips.position.copy(B.Hips.parent.worldToLocal(p)); B.Hips.updateMatrixWorld(true); DAT(B.Hips, bot(dh, lac).multiply(R0.Hips));
      for (const n of ['Spine', 'Spine1', 'Spine2', 'Neck', 'Head']) DAT(B[n], bot(dl(n), n === 'Head' ? 1 : .5 + lac * .5).multiply(R0[n])); for (const s of SS) DAT(B[s + 'Shoulder'], bot(dl(s + 'Shoulder'), .8).multiply(R0[s + 'Shoulder']));
      const z0 = V(xB.Hips).z; for (const s of SS) { const sg = s === 'Left' ? 1 : -1, f = V(xB[s + 'Foot']), t = f.clone().sub(X.chan0[s]).multiplyScalar(k); t.y += coChan; t.z = (f.z - z0) * k + P0.Hips.z; t.x = x + f.x * k * rong + sg * hop;
        const goi = V(xB[s + 'Leg']), a = V(xB[s + 'UpLeg']), cuc = goi.sub(a.lerp(f, .5)); cuc.z = Math.max(cuc.z, .02) + .25; const e = new THREE.Euler().setFromQuaternion(dl(s + 'Foot'), 'YXZ'), m = new THREE.Euler().setFromQuaternion(dl(s + 'Foot').invert().multiply(dl(s + 'ToeBase')), 'YXZ'); chanDat(s, t, cuc, e.y * .7 + sg * .10, e.x, e.z * .4, kep(m.x, -.6, .1)); }
      for (const s of SS) { const sg = s === 'Left' ? 1 : -1, a = V(xB[s + 'Arm']), b = V(xB[s + 'ForeArm']), c = V(xB[s + 'Hand']), u = b.clone().sub(a).normalize(), v = c.clone().sub(b).normalize(), S0 = V(B[s + 'Arm']); u.x += sg * (ai === 'nam' ? .07 : .02) * tay; u.normalize(); const dich = S0.clone().addScaledVector(u, CO[s].c).addScaledVector(v, CO[s].d); let cuc = b.clone().sub(a.clone().lerp(c, .5)); if (cuc.length() < .03) cuc.set(sg * .1, 0, -1); haiDot(B[s + 'Arm'], B[s + 'ForeArm'], CO[s].c, CO[s].d, CO[s].bap, CO[s].cam, dich, cuc); ban(s, -sg * .5, .06, 0); ngon(s, .4, .5, .3); }
      for (const n of []) n; g.updateMatrixWorld(true);
    },
    // ---- người thật (bvh_doc.py): khung(F, t) đọc một khung, giai(khung) đặt lên xương; chep = cả hai. F = { n, fps, v: vị trí khớp theo chiều dài chân, q: hướng }
    // khung = { hong: giữa hai khớp háng, qh, qn, qd: hướng hông / ngực / đầu, chan[s]: { p: cổ chân, yaw, chuc, goi: hướng gối }, tay[s]: { u, v: hướng bắp / cẳng tay, l: hướng lòng bàn tay }, na[s]: nắm, vay[s]: bật cổ tay về ngón cái -> mũi kiếm (độ) }
    khung(F, t) {
      const f = kep(t * F.fps, 0, F.n - 1.001), i = Math.floor(f), e = f - i, p = k => { const a = F.v[k], j = i * 3; return V3(a[j] + (a[j + 3] - a[j]) * e, a[j + 1] + (a[j + 4] - a[j + 1]) * e, a[j + 2] + (a[j + 5] - a[j + 2]) * e); }, h = k => { const a = F.q[k], j = i * 4; return Q().fromArray(a, j).normalize().slerp(Q().fromArray(a, j + 4).normalize(), e); };
      const r = { hong: p('LeftUpLeg').add(p('RightUpLeg')).multiplyScalar(.5), qh: h('hong'), qn: h('nguc'), qd: h('dau'), chan: {}, tay: {} };
      for (const s of SS) { const c = p(s + 'Foot'), goi = p(s + 'Leg').sub(p(s + 'UpLeg').add(c).multiplyScalar(.5)), u = p(s + 'ToeBase').sub(c).normalize(), w = V3(...F.mui[s]).normalize(); if (goi.length() < .06) goi.lerp(V3(0, 0, .06).applyQuaternion(r.qh), .6);   // chân gần thẳng: gối chỉ ra trước cho khỏi lật
        r.chan[s] = { p: c, goi, yaw: Math.hypot(u.x, u.z) > .25 ? Math.atan2(u.x, u.z) : Math.atan2(goi.x, goi.z), chuc: Math.asin(kep(w.y, -1, 1)) - Math.asin(kep(u.y, -1, 1)) }; if (F.q[s + 'Foot']) Object.assign(r.chan[s], { q: h(s + 'Foot'), qn: h(s + 'ToeBase'), y0: Math.atan2(w.x, w.z) }); const a = p(s + 'Arm'), b = p(s + 'ForeArm'); r.tay[s] = { v: p(s + 'Hand').sub(b).normalize(), u: b.sub(a).normalize(), l: V3(0, -1, 0).applyQuaternion(h(s + 'Hand')) }; if (F.tay) for (const k of ['d', 'cai']) { const a = F.tay[s][k], j = i * 3; r.tay[s]['b' + k] = V3(a[j] + (a[j + 3] - a[j]) * e, a[j + 1] + (a[j + 4] - a[j + 1]) * e, a[j + 2] + (a[j + 5] - a[j + 2]) * e); } }
      return r;
    },
    chep(F, t, o = {}) { const r = nv.khung(F, t); r.na = { Left: o.na ?? 1, Right: o.na ?? 1 }; nv.giai(r); },
    giai(r) {
      const dat = u => u.clone().multiplyScalar(daiChan).add(V3(x, coChan, P0.Hips.z)), { qh, qn, qd } = r; g.position.set(x, 0, 0); g.updateMatrixWorld(true); DAT(B.Hips, qh.clone().multiply(R0.Hips)); const m = V(B.LeftUpLeg).add(V(B.RightUpLeg)).multiplyScalar(.5); B.Hips.position.copy(B.Hips.parent.worldToLocal(V(B.Hips).add(dat(r.hong).sub(m)))); B.Hips.updateMatrixWorld(true);
      for (const [n, k] of [['Spine', .33], ['Spine1', .7], ['Spine2', 1]]) DAT(B[n], qh.clone().slerp(qn, k).multiply(R0[n])); DAT(B.Neck, qn.clone().slerp(qd, .5).multiply(R0.Neck)); DAT(B.Head, qd.clone().multiply(R0.Head));
      for (const s of SS) { const c = r.chan[s]; chanDat(s, dat(c.p), c.goi, c.yaw, c.chuc, 0, -Math.max(0, Math.min(.9, c.chuc)) * (r.vay ? 1 : 0)); if (c.q) { const bu = Q().setFromAxisAngle(V3(0, 1, 0), c.y0 - CO[s].yaw); DAT(B[s + 'Foot'], c.q.clone().multiply(bu).multiply(R0[s + 'Foot'])); DAT(B[s + 'ToeBase'], c.qn.clone().multiply(bu).multiply(R0[s + 'ToeBase'])); } }   // c.q: góc xoay bàn chân gốc (đúng cả khi mu bàn chân úp xuống đất)
      const nguocN = qn.clone().invert();
      for (const s of SS) { const sg = s === 'Left' ? 1 : -1, { u, v, l } = r.tay[s], T = r.tay[s], uN = (T.dich || u).clone().applyQuaternion(nguocN); DAT(B[s + 'Shoulder'], qn.clone().multiply(Q().setFromEuler(new THREE.Euler(0, -sg * kep(uN.z, -1, 1) * 12 * RAD, sg * (kep(uN.y, -.3, 1) + .3) * 14 * RAD, 'YXZ'))).multiply(R0[s + 'Shoulder']));
        if (T.dich) { const c = CO[s]; haiDot(B[s + 'Arm'], B[s + 'ForeArm'], c.c, c.d, c.bap, c.cam, V(B[s + 'Arm']).addScaledVector(T.dich, (c.c + c.d) * T.l), T.k); if (T.song) cam(s, T.song, T.goc * RAD, T.van); else ban(s, -sg * .5, .05, 0); const na = r.na[s]; ngon(s, .35 + na * 1.25, .4 + na * 1.4, .25 + na * .5); continue; }
        const c = CO[s], tong = u.clone().multiplyScalar(c.c).addScaledVector(v, c.d), cuc = u.clone().multiplyScalar(c.c).addScaledVector(tong, -.5); if (cuc.clone().addScaledVector(tong, -cuc.dot(tong) / tong.lengthSq()).length() < .02) cuc.add(V3(0, -.03, -.02).applyQuaternion(qn)); haiDot(B[s + 'Arm'], B[s + 'ForeArm'], c.c, c.d, c.bap, c.cam, V(B[s + 'Arm']).add(tong), cuc);
        if (T.song) { if (T.vong) cam(s, ...vongDat(s, T.song, T.goc * RAD)); else cam(s, T.song, trenDat(s, T.song, T.goc * RAD)); const na = r.na[s]; ngon(s, .35 + na * 1.25, .4 + na * 1.4, .25 + na * .5); continue; }
        const d = V(B[s + 'Hand']).sub(V(B[s + 'ForeArm'])).normalize(), nay = truc[s].long.clone().applyQuaternion(W(B[s + 'ForeArm']).multiply(c.ban).multiply(R0[s + 'Hand'].clone().invert())), mau = l.clone(); let van = -sg * .5; for (const e of [nay, mau]) e.addScaledVector(d, -e.dot(d)); if (mau.length() > .3) van = kep(Math.atan2(V3().crossVectors(nay, mau).dot(d), nay.dot(mau)), -1.9, 1.9);
        if (T.bd) { banDat(s, T.bd, T.bcai); const na = r.na[s]; ngon(s, .35 + na * 1.25, .4 + na * 1.4, .25 + na * .5); continue; }
        ban(s, van, 0, sg * (r.vay?.[s] || 0) * RAD); const na = r.na[s]; ngon(s, .35 + na * 1.25, .4 + na * 1.4, .25 + na * .5); }
      g.updateMatrixWorld(true);
    },
    // ---- thế đặt tay: P = { h:[x,y,z] dời hông (m), hr:[cúi,xoay,nghiêng] độ, th:[..] thân so với hông, da:[..] đầu so với thế nhìn trước,
    //   ct/cp:{ p:[x,y,z] cổ chân so với đất dưới hông (m), y: mũi chân xoay ngoài độ, c: chúc độ, g:[x,z] hướng gối, m: gập mũi, w: 0..1 đi theo góc khớp k:{ n: nâng đùi, x: dạng, g: gập gối, b: duỗi mũi } độ }, tt/tp:{ d:[x,y,z] hướng vai → bàn tay trong khung ngực, l: 0..1 duỗi, k:[..] hướng khuỷu, v,g,n: vặn/gập/nghiêng cổ tay độ, na: 0 mở..1 nắm } }
    the(P) {
      const E = (a, o = 'YXZ') => Q().setFromEuler(new THREE.Euler(a[0] * RAD, a[1] * RAD, a[2] * RAD, o)), ti = P0.Hips.y / .95; g.position.set(x, 0, 0); g.updateMatrixWorld(true);
      B.Hips.position.copy(B.Hips.parent.worldToLocal(V3(x + P.h[0] * ti, P0.Hips.y + P.h[1] * ti, P0.Hips.z + P.h[2] * ti))); B.Hips.updateMatrixWorld(true); const qh = E(P.hr); DAT(B.Hips, qh.clone().multiply(R0.Hips)); let q = qh.clone();
      for (const [n, f] of [['Spine', .3], ['Spine1', .35], ['Spine2', .35]]) { q = q.clone().multiply(E(P.th.map(a => a * f))); DAT(B[n], q.clone().multiply(R0[n])); } const nguc = q.clone(), qd = E(P.da); DAT(B.Neck, nguc.clone().slerp(qd, .5).multiply(R0.Neck)); DAT(B.Head, qd.multiply(R0.Head));
      for (const [s, c] of [['Left', P.ct], ['Right', P.cp]]) { const sg = s === 'Left' ? 1 : -1, dich = V3(x + c.p[0] * ti, coChan + c.p[1] * ti, c.p[2] * ti + P0.Hips.z), cuc = V3(c.g[0], c.g[2] || 0, c.g[1]); let chuc = c.c || 0;
        if (c.w > 0) {   // chân nhấc theo GÓC KHỚP (k), trộn dần với chân đặt đất theo w: gối và bàn chân đi theo cung, không trượt thẳng
          const { n, x: d = 0, g: gg, b = 0 } = c.k, hg = (e, o) => V3(sg * Math.sin(o * RAD), -Math.cos(e * RAD) * Math.cos(o * RAD), Math.sin(e * RAD) * Math.cos(o * RAD)), u = hg(n, d), v = hg(n - gg, d), a = V(B[s + 'UpLeg']), f = a.clone().addScaledVector(u, CO[s].a).addScaledVector(v, CO[s].b);
          dich.lerp(f, c.w); cuc.normalize().lerp(hg(n - gg / 2 + 90, d), c.w); chuc = chuc * (1 - c.w) + (gg - n + b) * c.w; }
        chanDat(s, dich, cuc, c.y * RAD * sg, chuc * RAD, 0, -(c.m || 0) * RAD); }
      for (const [s, t] of [['Left', P.tt], ['Right', P.tp]]) { const sg = s === 'Left' ? 1 : -1, d = V3(...t.d).normalize(), nang = kep(d.y, -.3, 1) + .3; DAT(B[s + 'Shoulder'], nguc.clone().multiply(E([0, -sg * d.z * 12, sg * nang * 14])).multiply(R0[s + 'Shoulder'])); const c = CO[s]; haiDot(B[s + 'Arm'], B[s + 'ForeArm'], c.c, c.d, c.bap, c.cam, V(B[s + 'Arm']).addScaledVector(d.applyQuaternion(nguc), (c.c + c.d) * t.l), V3(...t.k).applyQuaternion(nguc)); ban(s, (t.v || 0) * RAD, (t.g || 0) * RAD, (t.n || 0) * RAD); ngon(s, .35 + (t.na || 0) * 1.25, .4 + (t.na || 0) * 1.4, .25 + (t.na || 0) * .5); }
      g.updateMatrixWorld(true);
    },
    vai(dt) { vaiChay(dt); }, datLaiVai() { for (const t of TD) t.p = null; } };
  // ---- vải và tóc: mỗi xương một hạt ở đầu mút, có quán tính, bị đùi / lưng đẩy ra
  function dungVai(cho) { for (const t of TD) { if (t.cho !== cho) continue; const c = TD.find(e => e.n === t.con); t.goc = V(t.o); t.r0 = W(t.o); t.cr = W(t.cha); } for (const t of TD) { if (t.cho !== cho) continue; const c = TD.find(e => e.n === t.con); t.mut0 = c ? c.goc.clone() : t.goc.clone().add(V3(0, 1, 0).applyQuaternion(t.r0).multiplyScalar(t.n.startsWith('Vat') ? .32 : .12)); t.l = t.mut0.distanceTo(t.goc); t.d0 = t.mut0.clone().sub(t.goc).normalize(); if (t.n.startsWith('Vat')) { t.vat = 1; t.s = t.n.includes('Trai') ? 'Left' : 'Right'; t.f = t.n.includes('Truoc') ? 1 : -1; const u = huong(t.s + 'UpLeg', t.s + 'Leg'), n = V3().crossVectors(u, V3(1, 0, 0)).multiplyScalar(t.f).normalize(); t.h = t.mut0.clone().sub(P0[t.s + 'UpLeg']).dot(n) - .004; } else t.h = P0.Spine2.z - t.mut0.z; t.p = null; } }
  function vaiChay(dt) { if (!TD.length) return; const n = Math.max(1, Math.round(dt * 120)); for (let i = 0; i < n; i++) vaiBuoc(1 / 120, (i + 1) / n); }
  // hướng vạt khi cưỡi theo đùi: đùi đưa về phía vạt thì vạt nằm trên đùi; đùi đưa ra phía kia thì vạt buông, chỉ theo độ dạng ngang
  function cuoiDui(t, qc) { const u0 = huong(t.s + 'UpLeg', t.s + 'Leg'), u = V(B[t.s + 'Leg']).sub(V(B[t.s + 'UpLeg'])).normalize().applyQuaternion(qc.clone().invert()); if (u.z * t.f < 0) u.z *= .15; return t.d0.clone().applyQuaternion(Q().setFromUnitVectors(u0, u.normalize())).applyQuaternion(qc); }
  function vaiBuoc(h) {
    for (const t of TD) { if (t.vat) { const u = V(B[t.s + 'Leg']).sub(V(B[t.s + 'UpLeg'])).normalize(), qh = W(B.Hips).multiply(R0.Hips.clone().invert()), n = kep((u.dot(V3(0, 0, t.f).applyQuaternion(qh)) - .45) / .55, 0, 1); t.o.position.copy(t.x0); t.o.updateMatrixWorld(true); if (n > 0) { t.o.position.copy(t.cha.worldToLocal(V(t.o).add(V3(0, n * .085, t.f * n * .03).applyQuaternion(qh)))); t.o.updateMatrixWorld(true); } }   // đùi nâng cao thì bắp đùi phồng qua gốc vạt: gốc vạt nhích lên theo
      const a = V(t.o), qc = W(t.cha).multiply(t.cr.clone().invert()), nghiD = t.d0.clone().applyQuaternion(qc), cuoi = t.vat ? cuoiDui(t, qc) : nghiD; if (!t.p) { t.p = a.clone().addScaledVector(nghiD, t.l); t.v = V3(); }
      const huongVe = t.vat ? cuoi.clone().multiplyScalar(.8).add(V3(0, -.2, 0)).normalize() : nghiD.clone().multiplyScalar(t.n === 'Toc1' ? .8 : .5).add(V3(0, t.n === 'Toc1' ? -.2 : -.65, 0)).normalize();
      const cu = t.p.clone(), F = a.clone().addScaledVector(huongVe, t.l).sub(t.p).multiplyScalar(t.vat ? 150 : 120); t.v.addScaledVector(F, h).multiplyScalar(Math.exp(-h * (t.vat ? 13 : 9))); t.p.addScaledVector(t.v, h);
      if (t.vat) { const dau = V(B[t.s + 'UpLeg']), u = V(B[t.s + 'Leg']).sub(dau).normalize(), tr = V3(1, 0, 0).applyQuaternion(W(B.Hips).multiply(R0.Hips.clone().invert())), no = V3().crossVectors(u, tr).multiplyScalar(t.f).normalize(), k = t.p.clone().sub(dau).dot(no); if (k < t.h) t.p.addScaledVector(no, t.h - k); const be = V3().crossVectors(no, u).normalize(), le = t.p.clone().sub(a.clone().addScaledVector(cuoi, t.l)).dot(be); t.p.addScaledVector(be, -le * .35); }
      else { const qn = W(B.Spine2).multiply(R0.Spine2.clone().invert()), sau = V3(0, 0, -1).applyQuaternion(qn), k = t.p.clone().sub(V(B.Spine2)).dot(sau); if (k < t.h && t.n !== 'Toc1') t.p.addScaledVector(sau, t.h - k); }
      t.p.sub(a).setLength(t.l).add(a); t.v.copy(t.p).sub(cu).divideScalar(h); if (t.v.length() > 9) t.v.setLength(9);
      DAT(t.o, Q().setFromUnitVectors(nghiD, t.p.clone().sub(a).normalize()).multiply(qc).multiply(t.r0)); }
  }
  await mac('ao', ao); await mac('toc', toc); return nv;
}
export const Xw = () => X;
