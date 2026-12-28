/* Hiệu ứng trận võ hiệp (2026-12-28): hạt (tia, bụi, khói mực), vòng sóng khí, chớp, vệt khí theo tay chân, tàn ảnh, nứt đất.
   Chỉ vẽ, không biết luật trận. Mỗi thứ là một kho dùng lại, không tạo mới trong lúc đánh. */
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rd = (a, b) => a + Math.random() * (b - a);
// màu nhân sẵn độ mờ: sang = 1 thì cộng sáng (lửa, khí), sang = 0 thì phủ (bụi, mực)
const PHA = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, side: THREE.DoubleSide };
const VS = 'attribute vec4 mau; attribute vec3 kieu; varying vec4 m; varying vec3 k; varying vec2 v; void main(){ m = mau; k = kieu; v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';

// ---- hạt: mỗi hạt một miếng vuông quay về máy quay, kéo dài theo vận tốc
function khoHat(S, N = 420) {
  const g = new THREE.BufferGeometry(), P = new Float32Array(N * 12), M = new Float32Array(N * 16), K = new Float32Array(N * 12), U = new Float32Array(N * 8), ix = [];
  for (let i = 0; i < N; i++) { U.set([0, 0, 1, 0, 0, 1, 1, 1], i * 8); const a = i * 4; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const at = (t, A, n) => g.setAttribute(t, new THREE.BufferAttribute(A, n).setUsage(THREE.DynamicDrawUsage)); at('position', P, 3); at('mau', M, 4); at('kieu', K, 3); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setIndex(ix);
  // kieu.x: cộng sáng; kieu.y: 0 mềm, 1 tia nhọn; kieu.z: hạt giống cho khói lổn nhổn
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PHA, vertexShader: VS, fragmentShader: `varying vec4 m; varying vec3 k; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
    void main(){ vec2 p = v * 2. - 1.; float tia = pow(max(0., 1. - abs(p.x)), 1.4) * pow(max(0., 1. - abs(p.y)), 2.2); float r = length(p), mem = smoothstep(1., .15, r + (n(v * 4. + k.z * 17.) - .5) * .7); float a = m.a * mix(mem, tia, k.y); gl_FragColor = vec4(m.rgb * a, a * (1. - k.x)); }` }));
  m.frustumCulled = false; m.renderOrder = 8; S.add(m); const H = []; let q = 0;
  return { them(o) { const h = { v: V(), g: 0, can: 0, to: .1, no: 0, dai: 0, a: 1, sang: 0, tia: 0, song: .5, mau: [1, 1, 1], ...o, t: 0, s: Math.random() }; if (H.length < N) H.push(h); else H[q++ % N] = h; },
    xoa() { H.length = 0; },
    buoc(d, cam) { const f = V(0, 0, -1).applyQuaternion(cam.quaternion), pX = V(1, 0, 0).applyQuaternion(cam.quaternion), pY = V(0, 1, 0).applyQuaternion(cam.quaternion), x = V(), y = V();
      for (let i = H.length; i--;) { const h = H[i]; h.t += d; if (h.t >= h.song) { H.splice(i, 1); continue; } h.v.y -= h.g * d; h.v.multiplyScalar(Math.exp(-h.can * d)); h.p.addScaledVector(h.v, d); if (h.p.y < .02) { h.p.y = .02; h.v.y *= -.3; } }
      for (let i = 0; i < N; i++) { const h = H[i]; if (!h) { for (let j = 0; j < 4; j++) M[i * 16 + j * 4 + 3] = 0; continue; } const e = h.t / h.song, to = h.to + h.no * Math.sqrt(e), a = h.a * (h.tia ? 1 - e * e : Math.min(1, e * 8) * (1 - e));
        if (h.tia) { y.copy(h.v); const vv = y.length(); y.addScaledVector(f, -y.dot(f)); if (y.length() < 1e-3) y.copy(pY); y.normalize(); x.crossVectors(y, f).normalize().multiplyScalar(to); y.multiplyScalar(to + h.dai * vv); } else { const c = Math.cos(h.s * 6.3 + e), s = Math.sin(h.s * 6.3 + e); x.copy(pX).multiplyScalar(c * to).addScaledVector(pY, s * to); y.copy(pX).multiplyScalar(-s * to).addScaledVector(pY, c * to); }
        for (let j = 0; j < 4; j++) { const sx = j & 1 ? 1 : -1, sy = j & 2 ? 1 : -1, b = i * 12 + j * 3; P[b] = h.p.x + x.x * sx + y.x * sy; P[b + 1] = h.p.y + x.y * sx + y.y * sy; P[b + 2] = h.p.z + x.z * sx + y.z * sy; M.set([...h.mau, a], i * 16 + j * 4); K.set([h.sang, h.tia, h.s], b); } }
      for (const t of ['position', 'mau', 'kieu']) g.attributes[t].needsUpdate = true; } };
}

// ---- vòng: sóng khí dưới đất (nam = 1) hoặc quay về máy quay; loai 1 = chớp hình sao, 2 = vết nứt
function khoVong(S, N = 18) {
  const A = Array.from({ length: N }, () => { const u = { mau: { value: new THREE.Color() }, e: { value: 0 }, a: { value: 1 }, sang: { value: 1 }, loai: { value: 0 }, s: { value: 0 } }, m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...PHA, uniforms: u, vertexShader: 'varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 v; uniform vec3 mau; uniform float e, a, sang, loai, s; float h(float x){ return fract(sin(x * 91.7 + s * 37.) * 4375.5); } float n(float x){ float i = floor(x), f = fract(x); return mix(h(i), h(i + 1.), f*f*(3.-2.*f)); }
    void main(){ float r = length(v), g = atan(v.y, v.x) / 6.2832 + .5, w = 0.;
      if (loai < .5) { float R = .92 * (1. - pow(1. - e, 3.)), d = .04 + .16 * (1. - e); float l = n(mod(g * 14., 14.)) * .05; w = smoothstep(R - d, R, r + l) * smoothstep(R + .05, R, r + l) * (1. - e); }
      else if (loai < 1.5) { float t = pow(max(0., n(mod(g * 22., 22.)) - .25) / .75, 2.); float L = (.25 + .75 * t) * min(1., .35 + e * 2.); w = smoothstep(L, L * .1, r) * (1. - e); w += smoothstep(.34, 0., r) * (1. - e) * 1.3; }
      else { float c = 0.; for (int i = 0; i < 9; i++) { float k = float(i) / 9. + (h(float(i)) - .5) * .07, d = abs(fract(g - k + .5 + (n(r * 9. + float(i) * 7.) - .5) * .05) - .5) * r * 6.28; c = max(c, smoothstep(.028 * (1. - r), 0., d) * step(r, .45 + .5 * h(float(i) + 3.))); } w = max(c, smoothstep(.2, 0., r) * .6) * (1. - smoothstep(.6, 1., e)); }
      w = min(1., w) * a; gl_FragColor = vec4(mau * w, w * (1. - sang)); }` })); m.visible = false; m.frustumCulled = false; S.add(m); return { m, u, t: 9, song: 1 }; }); let q = 0;
  return { them({ p, to = 1, song = .4, mau = 0xffffff, a = 1, sang = 1, nam = 0, loai = 0 }) { const c = A[q++ % N], u = c.u; c.m.position.copy(p); c.to = to; c.t = 0; c.song = song; c.nam = nam; u.mau.value.set(mau); u.a.value = a; u.sang.value = sang; u.loai.value = loai; u.s.value = Math.random(); c.m.scale.setScalar(to); if (nam) c.m.rotation.set(-Math.PI / 2, 0, Math.random() * 6); c.m.renderOrder = nam ? 2 : 9; c.m.material.depthTest = !!nam; c.m.visible = true; },
    xoa() { for (const c of A) c.m.visible = false; }, buoc(d, cam) { for (const c of A) if (c.m.visible) { c.t += d; if (c.t >= c.song) { c.m.visible = false; continue; } c.u.e.value = c.t / c.song; if (!c.nam) c.m.quaternion.copy(cam.quaternion); } } };
}

// ---- vệt khí: dải nối hai điểm (trong, ngoài) qua các khung gần nhất, sáng ở mép ngoài
function dai(S, N = 110, GIU = 30) {
  const g = new THREE.BufferGeometry(), P = new Float32Array(N * 6), M = new Float32Array(N * 8), ix = []; for (let i = 0; i < N - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('mau', new THREE.BufferAttribute(M, 4)); g.setIndex(ix); const c = new THREE.Color();
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PHA, vertexShader: 'attribute vec4 mau; varying vec4 m; void main(){ m = mau; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec4 m; void main(){ float a = m.a * m.a; vec3 c = mix(m.rgb, vec3(1.), smoothstep(.72, 1., m.a)); gl_FragColor = vec4(c * a, a * .25); }' })); m.frustumCulled = false; m.renderOrder = 6; S.add(m); let D = [], T = 0;
  return { xoa() { D = []; }, ghi(a, b, manh, dt) { T += dt; D.push({ a, b, k: manh, t: T }); if (D.length > GIU) D.shift(); }, ve(mau, song = .16) { c.set(mau); const n = D.length; for (let i = 0; i < N; i++) { if (n < 2) { M[i * 8 + 3] = M[i * 8 + 7] = 0; continue; } const x = i / (N - 1) * (n - 1), j = Math.min(n - 2, Math.floor(x)), u = x - j, A = D[Math.max(0, j - 1)], B = D[j], C = D[j + 1], E = D[Math.min(n - 1, j + 2)], w = Math.max(0, 1 - (T - B.t - (C.t - B.t) * u) / song) * (B.k + (C.k - B.k) * u);   // đường cong trơn qua các mốc
      for (const [q, o] of [['a', 0], ['b', 3]]) for (const [z, t] of [['x', 0], ['y', 1], ['z', 2]]) { const a = A[q][z], b = B[q][z], c = C[q][z], e = E[q][z]; P[i * 6 + o + t] = b + .5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - e + u * (3 * (b - c) + e - a))); } M.set([c.r, c.g, c.b, 0, c.r, c.g, c.b, w], i * 8); } g.attributes.position.needsUpdate = g.attributes.mau.needsUpdate = true; } };
}

// ---- tàn ảnh: bản chụp lưới có xương ở một khung, mờ dần
function tanAnh(S, n, N = 5) {
  const goc = []; n.g.traverse(o => { if (o.isSkinnedMesh && o.visible) goc.push(o); });
  const A = Array.from({ length: N }, () => { const mt = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); return { t: 9, mt, ds: goc.map(o => { const s = new THREE.SkinnedMesh(o.geometry, mt), k = new THREE.Skeleton(o.skeleton.bones, o.skeleton.boneInverses); k.update = () => { }; s.bind(k, o.bindMatrix); s.matrixAutoUpdate = s.matrixWorldAutoUpdate = false; s.updateMatrixWorld = () => { }; s.frustumCulled = false; s.visible = false; s.renderOrder = 4; S.add(s); return { s, o, k }; }) }; }); let q = 0;
  return { chup(mau, a = .4) { const c = A[q++ % N]; c.t = 0; c.a = a; c.mt.color.set(mau); for (const { s, o, k } of c.ds) { o.skeleton.update(); if (!k.boneTexture) k.computeBoneTexture(); k.boneMatrices.set(o.skeleton.boneMatrices.subarray(0, k.boneMatrices.length)); k.boneTexture.needsUpdate = true; s.matrixWorld.copy(o.matrixWorld); s.bindMatrixInverse.copy(o.bindMatrixInverse); s.visible = true; } },
    xoa() { for (const c of A) { c.t = 9; for (const { s } of c.ds) s.visible = false; } }, buoc(d) { for (const c of A) { if (c.t > 1) continue; c.t += d; const w = 1 - c.t / .26; c.mt.opacity = c.a * Math.max(0, w); if (w <= 0) { c.t = 9; for (const { s } of c.ds) s.visible = false; } } } };
}

// màu khí của hai người
export const KHI = [0x59c8ff, 0xffa24a];
export function hieuUng(S, NV) {
  const hat = khoHat(S), vong = khoVong(S), anh = NV.map(n => tanAnh(S, n)), vet = NV.map(() => ({ R: dai(S), L: dai(S), C: dai(S) })), nho = NV.map(() => ({ ta: 0, bui: 0 })); let rung = 0, zoom = 0; const RGB = m => { const c = new THREE.Color(m); return [c.r, c.g, c.b]; }, BUI = [.60, .56, .48];
  const tia = (p, mau, so, v0, v1, huong, xoe = 1, o = {}) => { for (let i = 0; i < so; i++) { const v = V(rd(-1, 1), rd(-.7, 1), rd(-1, 1)).normalize().multiplyScalar(xoe).addScaledVector(huong, 1).normalize().multiplyScalar(rd(v0, v1)); hat.them({ p: p.clone(), v, mau, to: rd(.012, .028), dai: .028, tia: 1, sang: 1, song: rd(.16, .38), can: 5, g: 6, ...o }); } };
  const bui = (p, so, r, len, o = {}) => { for (let i = 0; i < so; i++) { const g = rd(0, 6.283), v = V(Math.cos(g) * rd(.4, 1) * r, rd(.1, 1) * len, Math.sin(g) * rd(.4, 1) * r); hat.them({ p: V(p.x + v.x * .05, .06, p.z + v.z * .05), v, mau: BUI, to: rd(.08, .16), no: rd(.25, .5), a: rd(.3, .55), song: rd(.45, .95), can: 3.2, ...o }); } };
  return { hat, vong, get rung() { return rung; }, get zoom() { return zoom; },
    xoa() { hat.xoa(); vong.xoa(); anh.forEach(a => a.xoa()); vet.forEach(v => { v.R.xoa(); v.L.xoa(); v.C.xoa(); }); rung = zoom = 0; },
    // trúng đòn: i = người đánh, mat = hướng đánh theo z
    trung(p, i, mat, nang) { const m = KHI[i], c = RGB(m), h = V(0, .25, mat); vong.them({ p, to: nang ? .82 : .42, song: nang ? .22 : .16, mau: m, loai: 1 }); vong.them({ p, to: nang ? .42 : .22, song: .13, mau: 0xffffff, loai: 1 }); vong.them({ p, to: nang ? 1.25 : .5, song: nang ? .32 : .22, mau: m, a: nang ? .9 : .6 }); tia(p, c, nang ? 34 : 12, 3, nang ? 15 : 8, h, .75); tia(p, [1, .95, .8], nang ? 14 : 5, 4, nang ? 18 : 9, h, .4); if (nang) { for (let k = 0; k < 7; k++) hat.them({ p: p.clone(), v: V(rd(-1, 1), rd(-.4, 1), mat * rd(1, 4)), mau: [.09, .10, .13], to: .08, no: rd(.3, .55), a: .5, song: rd(.3, .6), can: 4 }); bui(V(0, 0, p.z), 9, 3, .8); } rung = Math.max(rung, nang ? .085 : .025); zoom = Math.max(zoom, nang ? .5 : 0); },
    do_(p, i, mat, nang) { vong.them({ p, to: nang ? 1.1 : .6, song: .26, mau: 0xbfe6ff, a: .9 }); vong.them({ p, to: .4, song: .12, mau: 0xffffff, loai: 1 }); tia(p, [.75, .9, 1], nang ? 20 : 9, 3, 9, V(0, .4, -mat), .9); rung = Math.max(rung, nang ? .05 : .015); },
    kiem(p) { vong.them({ p, to: .9, song: .2, mau: 0xffe2a0, loai: 1 }); vong.them({ p, to: 1.3, song: .3, mau: 0xffd98a, a: .8 }); tia(p, [1, .8, .4], 40, 3, 13, V(0, .5, 0), 1, { g: 14, song: .5 }); rung = Math.max(rung, .05); },
    dap(p, v, nam) { const s = Math.min(1, (v - 3) / 15); if (s <= 0) return; bui(p, Math.round(6 + 26 * s), 1.5 + 5 * s, .5 + 2 * s); vong.them({ p: V(p.x, .02, p.z), to: .7 + 2.2 * s, song: .3 + .2 * s, mau: 0xd8d2c2, a: .35 + .4 * s, nam: 1, sang: .5 }); if (s > .55) { vong.them({ p: V(p.x, .012, p.z), to: 1.3, song: 2.6, mau: 0x14161a, a: .8, sang: 0, nam: 1, loai: 2 }); for (let k = 0; k < 16; k++) hat.them({ p: V(p.x, .05, p.z), v: V(rd(-2, 2), rd(2, 6), rd(-2, 2)), mau: [.2, .2, .2], to: rd(.015, .035), a: 1, song: rd(.4, .8), g: 14 }); rung = Math.max(rung, .11); } },
    bat(p) { bui(p, 12, 2.2, .5); vong.them({ p: V(p.x, .02, p.z), to: 1, song: .32, mau: 0xe6e0d0, a: .6, nam: 1, sang: .5 }); },
    luot(p, i, mat) { bui(p, 9, 1, .5); for (let k = 0; k < 6; k++) hat.them({ p: V(p.x + rd(-.2, .2), rd(.05, .3), p.z), v: V(rd(-.6, .6), rd(.2, 1), -mat * rd(2, 5)), mau: BUI, to: .09, no: .35, a: .5, song: rd(.3, .6), can: 4 }); vong.them({ p: V(p.x, .9, p.z), to: .9, song: .24, mau: KHI[i], a: .7 }); },
    // mỗi khung: nguoi = [{ hx, hz, y, v, vy, don, trungRoi }]
    khung(d, F, cam) { rung *= Math.exp(-9 * d); zoom *= Math.exp(-6 * d); F.forEach((f, i) => { const o = nho[i], n = f.n, toc = Math.hypot(f.v, f.vy); if (d > 0) { o.ta -= d; if ((f.luotNhanh || f.don && toc > 6.5) && o.ta <= 0) { o.ta = .034; anh[i].chup(KHI[i], .34); }
        if (f.y <= 0 && Math.abs(f.v) > 1.6) { o.bui += d * Math.min(60, Math.abs(f.v) * 9); while (o.bui > 1) { o.bui--; hat.them({ p: V(f.hx + rd(-.15, .15), .05, f.hz + rd(-.2, .2)), v: V(rd(-.5, .5), rd(.2, .9), -f.v * .08 + rd(-.4, .4)), mau: BUI, to: .07, no: rd(.2, .4), a: .42, song: rd(.35, .7), can: 3 }); } }
        }
        for (const k in vet[i]) vet[i][k].ve(KHI[i], f.don?.diem === 'kiem' ? .2 : .14); anh[i].buoc(d); }); hat.buoc(d, cam); vong.buoc(d, cam); },
    // mỗi lát nhỏ của máy trận: ghi chỗ tay, chân, lưỡi để vệt khí cong đều
    lat(d, F) { F.forEach((f, i) => { const n = f.n, o = nho[i], D = f.don, kh = D && f.sapTrung ? 1 : 0, B = n.B, w = b => b.getWorldPosition(V()); for (const [k, a, b] of [['R', 'RightForeArm', 'RightHand'], ['L', 'LeftForeArm', 'LeftHand'], ['C', D?.dc === 'L' ? 'LeftLeg' : 'RightLeg', D?.dc === 'L' ? 'LeftFoot' : 'RightFoot']]) { const e = vet[i][k]; let p, q; if (D?.diem === 'kiem' && k === 'R') { n.kiem.updateWorldMatrix(true, false); p = V(0, .25, 0).applyMatrix4(n.kiem.matrixWorld); q = V(0, .95, 0).applyMatrix4(n.kiem.matrixWorld); } else { p = w(B[a]); q = w(B[b]); q.addScaledVector(q.clone().sub(p), .35); p.lerp(q, .45); } const hop = D && (D.diem === 'kiem' ? k === 'R' : D.diem === 'chan' ? k === 'C' : k !== 'C'), tk = o[k] ? q.distanceTo(o[k]) / Math.max(d, .004) : 0; o[k] = q; e.ghi(p, q, hop && kh ? Math.min(1, Math.max(0, (tk - 4) / 9)) : 0, d); } }); } };
}
