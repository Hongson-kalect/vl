/* Chiêu «Chưởng» tay không (2026-12-30): khí tụ ở lòng bàn tay, rồi một luồng chưởng lực đầu to đuôi thuôn bay tới địch.
   Chỉ vẽ: bay tới đâu, trúng hay hụt do goc_dau.js quyết (đọc từ vật bay d: z, z0, m, xong). Hai thứ: khối khí trong tay, luồng chưởng. */
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), kep = x => Math.min(1, Math.max(0, x));
const PHA = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide };
const NHIEU = 'float h(vec2 p){ return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }';
// khối khí trong tay: lõi sáng, ba dải xoáy hút vào
const FS_TU = `uniform vec3 mau; uniform float t, a; varying vec2 v; ${NHIEU}
void main(){ float r = length(v); if (r > 1.) discard; float g = atan(v.y, v.x), x = pow(.5 + .5 * sin(g * 3. + r * 9. + t * 17.), 3.) * smoothstep(1., .35, r) * smoothstep(.1, .4, r), loi = smoothstep(.34, .05, r), q = pow(1. - r, 1.6);
  vec3 c = mau * (q * 1.1 + x * 1.3) + vec3(1.) * loi * .95; float d = kep_(q * .7 + x * .6 + loi); gl_FragColor = vec4(c * a, d * a * .45); }`.replace('float d = kep_(', 'float d = min(1., ');
// luồng chưởng: s = mét dọc đường bay tính từ tâm đầu (âm là đuôi), y = mét lệch ngang
const FS_LUONG = `uniform vec3 mau, than; uniform float t, a, R, L; varying vec2 v; ${NHIEU}
void main(){ float s = v.x, y = v.y, duoi = kep0(-s / L);
  float w = s > 0. ? R * sqrt(max(0., 1. - pow(s / (R * .85), 2.))) : R * pow(1. - duoi, .72) * (.62 + .38 * smoothstep(R * 1.9, R * .2, -s));
  w *= 1. + (n(vec2(s * 2.6 + t * 30., y * 1.5)) - .5) * (.25 + .9 * duoi);
  float e = abs(y) / max(w, .001), trong = smoothstep(1.06, .80, e) * step(.001, w);
  float soi = smoothstep(.42, .85, n(vec2(s * 1.3 + t * 34., y / max(R, .01) * 7.)));
  float loi = smoothstep(.62, .05, e) * smoothstep(L * .75, 0., -s);
  float vien = smoothstep(.45, .95, e) * trong;
  float dau = smoothstep(.22 * R, 0., abs(length(vec2(s, y)) - R * .93)) * smoothstep(-.05, .45, s / R);   // mặt trước ép khí
  float mo = pow(1. - duoi, .7);
  vec3 c = mix(than, mau, .45 + .55 * soi) * trong * .95 + mau * vien * .85 + vec3(1.) * (loi * .95 + soi * trong * .28) + mix(mau, vec3(1.), .65) * dau * 1.1;
  float d = max(trong * (.62 + .2 * soi), dau * .7) * mo; if (d < .004) discard;
  gl_FragColor = vec4(min(c, vec3(1.25)) * mo * a, d * a * (1. - .45 * loi)); }`.replace('kep0(-s / L)', 'clamp(-s / L, 0., 1.)');
const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';

export function chuong(S) {
  const luoi = () => { const g = new THREE.BufferGeometry(), P = new THREE.BufferAttribute(new Float32Array(12), 3), U = new THREE.BufferAttribute(new Float32Array(8), 2); g.setAttribute('position', P); g.setAttribute('uv', U); g.setIndex([0, 1, 2, 1, 3, 2]); return g; };
  const tao = (fs, u, them) => { const m = new THREE.Mesh(luoi(), new THREE.ShaderMaterial({ ...PHA, ...them, uniforms: u, vertexShader: VS, fragmentShader: fs })); m.frustumCulled = false; m.visible = false; S.add(m); return m; };
  const U = () => ({ mau: { value: new THREE.Color() }, t: { value: 0 }, a: { value: 0 } });
  // khí trong tay vẽ đè lên người (tay ôm ở hông bên kia thân vẫn thấy sáng)
  const TU = [0, 1].map(() => { const u = U(); return { u, m: tao(FS_TU, u, { depthTest: false }), o: null }; });
  const LUONG = Array.from({ length: 4 }, () => { const u = { ...U(), than: { value: new THREE.Color() }, R: { value: .6 }, L: { value: 1 } }; return { u, m: tao(FS_LUONG, u), d: null }; });
  TU.forEach(x => x.m.renderOrder = 9); LUONG.forEach(x => x.m.renderOrder = 8);
  // bốn góc: tâm p, hai trục X, Y (mét), x từ x0 tới x1, y từ -h tới h
  const dat = (m, p, X, Y, x0, x1, h, ux0, ux1, uh) => { const g = m.geometry, P = g.attributes.position, T = g.attributes.uv; for (let j = 0; j < 4; j++) { const x = j & 1 ? x1 : x0, y = j & 2 ? h : -h; P.setXYZ(j, p.x + X.x * x + Y.x * y, p.y + X.y * x + Y.y * y, p.z + X.z * x + Y.z * y); T.setXY(j, j & 1 ? ux1 : ux0, j & 2 ? uh : -uh); } P.needsUpdate = T.needsUpdate = true; };
  const tay = (f, p) => f.n.B.RightHand.getWorldPosition(p).add(f.n.B.LeftHand.getWorldPosition(V())).multiplyScalar(.5);
  let q = 0;
  return {
    tu(f, i, mau) { const x = TU[i]; x.o = { f, c: f.chieu, t: 0 }; x.u.mau.value.set(mau); },
    ban(d, mau, than) { const x = LUONG[q++ % LUONG.length]; x.d = d; x.t = 0; x.sau = 0; x.u.mau.value.set(mau); x.u.than.value.set(than); },
    xoa() { for (const x of TU) { x.o = null; x.m.visible = false; } for (const x of LUONG) { x.d = null; x.m.visible = false; } },
    buoc(dt, cam) {
      const f = V(0, 0, -1).applyQuaternion(cam.quaternion), pX = V(1, 0, 0).applyQuaternion(cam.quaternion), pY = V(0, 1, 0).applyQuaternion(cam.quaternion);
      for (const x of TU) { const o = x.o; if (!o) continue; o.t += dt; const con = o.f.chieu === o.c && !o.c.ban; if (con) { o.p = tay(o.f, V()); o.a = kep(o.t / .12); o.r = .14 + .30 * kep((o.t - .08) / .34); } else { o.a -= dt * 16; } if (o.a <= 0) { x.o = null; x.m.visible = false; continue; }
        const r = o.r * (1 + .07 * Math.sin(o.t * 60)); x.u.t.value = o.t; x.u.a.value = o.a; dat(x.m, o.p, pX, pY, -r, r, r, -1, 1, 1); x.m.visible = true; }
      for (const x of LUONG) { const d = x.d; if (!d) continue; x.t += dt; if (d.xong) x.sau += dt; const a = 1 - kep((x.sau - .05) / .20); if (a <= 0) { x.d = null; x.m.visible = false; continue; }
        const truc = V(0, 0, d.m), X = truc.addScaledVector(f, -truc.dot(f)), nghieng = X.length(); if (nghieng < 1e-3) X.copy(pX); X.normalize(); const Y = V().crossVectors(X, f).normalize();
        const R = .56 * (.55 + .45 * kep(x.t / .07)) * (1 + .35 * kep(x.sau / .2)), L = Math.max(R * .9, Math.min(3.6, Math.abs(d.z - d.z0) + .3) * (1 - kep(x.sau / .18)) * nghieng);
        x.u.t.value = x.t; x.u.a.value = a; x.u.R.value = R; x.u.L.value = L; dat(x.m, V(d.x, d.y, d.z), X, Y, -L, R * 1.35, R * 1.5, -L, R * 1.35, R * 1.5); x.m.visible = true; } } };
}
