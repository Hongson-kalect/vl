/* Đàn kiếm của tuyệt chiêu Mưa kiếm (2026-12-29): kiếm bay từ dưới đất lên tụ thành vòng trên trời, trút xuống từng loạt, cắm đất, rồi một thanh lớn giáng xuống.
   Cả đàn vẽ bằng một lưới nhân bản, vệt đuôi nằm sẵn trong lưới. Chỉ vẽ: giờ thả, chỗ rơi, sát thương do goc_dau.js quyết. */
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rd = (a, b) => a + Math.random() * (b - a), kep = x => Math.min(1, Math.max(0, x)), em = x => { x = kep(x); return x * x * (3 - 2 * x); }, Y = V(0, 1, 0), N = 72;

// một thanh kiếm dài khoảng 1 m, mũi ở gốc, chỉ theo +y. loai: 0 thép, 1 chuôi, 2 vệt đuôi
function luoi() {
  const P = [], C = [], U = [], tg = (a, b, c, l, ua = [0, 0], ub = [0, 0], uc = [0, 0]) => { P.push(...a, ...b, ...c); const n = V(...b).sub(V(...a)).cross(V(...c).sub(V(...a))).normalize(); for (const u of [ua, ub, uc]) { C.push(n.x, n.y, n.z, l); U.push(...u); } };
  const hop = (r, y0, y1, r1, l) => { const K = [[r[0], 0], [0, r[1]], [-r[0], 0], [0, -r[1]]]; for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], p = (k, y, s) => [k[0] * s, y, k[1] * s]; tg(p(a, y0, 1), p(b, y1, r1), p(b, y0, 1), l); tg(p(a, y0, 1), p(a, y1, r1), p(b, y1, r1), l); } };
  hop([.030, .010], -.80, -.10, .82, 0); hop([.0246, .0082], -.10, 0, .02, 0); hop([.085, .018], -.83, -.80, .8, 1); hop([.016, .016], -1.0, -.83, 1, 1);
  for (const [x, z] of [[1, 0], [0, 1]]) { const a = [-x * .05, -.05, -z * .05], b = [x * .05, -.05, z * .05], c = [-x * .05, -1, -z * .05], d = [x * .05, -1, z * .05]; tg(a, b, c, 2, [-1, 0], [1, 0], [-1, 1]); tg(b, d, c, 2, [1, 0], [1, 1], [-1, 1]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('phap', new THREE.Float32BufferAttribute(C, 4)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); return g;
}
const VS = `attribute vec4 phap; attribute vec3 th; attribute vec3 mau; varying vec4 ph; varying vec3 t, m; varying vec2 v; varying float cao, ngang;
void main(){ t = th; ngang = position.x / .03; m = mau; v = uv; ph = vec4(normalize(mat3(instanceMatrix) * phap.xyz), phap.w); vec3 p = position; cao = p.y; if (phap.w > 1.5) p.y = p.y * max(th.y, .001); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.); }`;
const FS = `varying vec4 ph; varying vec3 t, m; varying vec2 v; varying float cao, ngang;
void main(){ if (t.x < .01) discard;
  if (ph.w > 1.5) { if (t.y < .02) discard; float a = t.x * .8 * pow(1. - abs(v.x), 1.6) * pow(1. - v.y, 1.5); gl_FragColor = vec4(mix(m, vec3(1.), .35 * (1. - v.y)) * a, a * .25); return; }
  float s = abs(dot(normalize(ph.xyz), normalize(vec3(-.55, .45, .70)))); vec3 c = ph.w > .5 ? mix(vec3(.20, .13, .06), vec3(.95, .78, .42), s * .8) : mix(m * .30, mix(m, vec3(1.), .72), .12 + .80 * s); if (ph.w < .5) { float n = abs(ngang); c *= 1. - .55 * smoothstep(.20, .08, n) * step(cao, -.14); c += mix(m, vec3(1.), .5) * smoothstep(.55, .95, n / max(.3, smoothstep(0., -.10, cao))) * .55; }
  c += m * t.z * (.35 + .65 * smoothstep(-.9, 0., cao)); gl_FragColor = vec4(min(c, vec3(1.3)) * t.x, t.x * (1. - .35 * min(1., t.z))); }`;

export function muaKiem(S, cham) {
  const g = luoi(), TH = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3), MA = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); g.setAttribute('th', TH); g.setAttribute('mau', MA);
  const M = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }), N); M.frustumCulled = false; M.renderOrder = 7; M.visible = false; S.add(M);
  const K = Array.from({ length: N }, () => ({ s: 0 })), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), co = V(), c = new THREE.Color(); let cho = 0;
  const lay = () => K.find(k => !k.s) || K[(Math.random() * N) | 0], cua = f => K.filter(k => k.s && k.f === f);
  // chỗ của thanh k trong vòng kiếm trên trời ở giây t
  const cho_ = (k, t) => { const a = k.goc + t * (1.5 - .35 * k.vong), r = [.55, 1.05, 1.55][k.vong]; return V(Math.cos(a) * r * .75, k.tam.y + [.35, .1, -.12][k.vong] + .05 * Math.sin(t * 3 + k.goc * 5), k.tam.z + Math.sin(a) * r * 1.25); };
  return {
    // tụ: n thanh trồi lên quanh người, xoáy lên vòng ở (y, z); T: giây phải tụ xong
    tu(f, mau, { n, y, z, T }) { c.set(mau); for (let i = 0; i < n; i++) { const vong = i % 6 === 0 ? 0 : i % 6 < 3 ? 1 : 2, g0 = i * 2.39996, r = rd(.7, 1.5), k = lay(); Object.assign(k, { s: 1, f, t: -T * .5 * i / n, vong, goc: g0, tam: V(0, y, z), tu: V(Math.cos(g0) * r, .1, f.hz + Math.sin(g0) * r), len: T * .48, cd: rd(.85, 1.05), mau: [c.r, c.g, c.b], p: V(), h: V(0, 1, 0), a: 0, duoi: 0, sang: 1 }); } },
    // thả so thanh, roi giây sau thì tới đất quanh z
    tha(f, z, so, roi, rong = .85) { const D = cua(f).filter(k => k.s === 1 && !k.lon).slice(0, so); D.forEach((k, i) => { k.s = 2; k.t = 0; k.roi = roi * rd(.85, 1.1); k.p0 = k.p.clone(); k.d = V(rd(-.6, .6), -.12, i ? z + rd(-rong, rong) : z); }); },
    lon(f, mau, z, y, T) { c.set(mau); Object.assign(lay(), { s: 1, lon: 1, f, t: 0, T, tam: V(0, y, z), cd: 5, mau: [c.r, c.g, c.b], p: V(0, y, z), h: V(0, -1, 0), a: 0, duoi: 0, sang: .7 }); },
    lonTha(f, z, roi) { const k = cua(f).find(k => k.lon); if (k) Object.assign(k, { s: 2, t: 0, roi, p0: k.p.clone(), d: V(0, -.5, z) }); },
    // thanh lớn chạm đất: hất tung những thanh đang cắm
    no(f, z) { for (const k of cua(f)) if (!k.lon) { k.s = 4; k.t = 0; const x = V(k.p.x + rd(-.2, .2), 0, k.p.z - z); k.v = x.normalize().multiplyScalar(rd(3, 7)).setY(rd(3, 7)); k.xoay = V(rd(-1, 1), rd(-1, 1), rd(-1, 1)).normalize(); } },
    tan(f) { for (const k of cua(f)) if (k.s < 3) { k.s = 4; k.t = 0; k.v = V(rd(-1, 1), rd(-1, 1), rd(-1, 1)); k.xoay = V(rd(-1, 1), rd(-1, 1), rd(-1, 1)).normalize(); } },
    xoa() { for (const k of K) k.s = 0; M.visible = false; },
    nap(d) { cho += d; },
    buoc() { const d = cho; cho = 0; let con = 0; for (let i = 0; i < N; i++) { const k = K[i]; if (!k.s) { TH.setX(i, 0); continue; } con++; k.t += d; const cu = k.p.clone();
      if (k.s === 1 && k.lon) { const e = em(k.t / k.T); k.a = e; k.co = k.cd * (.35 + .65 * e); k.p.set(0, k.tam.y - k.co * .0, k.tam.z); }
      else if (k.s === 1) { const x = kep(k.t / k.len), e = em(x), dich = cho_(k, Math.max(0, k.t)); k.a = k.t < 0 ? 0 : Math.min(1, x * 5); k.co = k.cd; if (k.t < 0) { k.p.copy(k.tu); } else { const g = k.goc + e * 3.4, r = 1.1 * Math.sin(Math.PI * e); k.p.lerpVectors(k.tu, dich, e); k.p.x += Math.cos(g) * r * .7; k.p.z += Math.sin(g) * r * .7; }
        const xuong = V((k.p.x - k.tam.x) * .12, -1, (k.p.z - k.tam.z) * .12).normalize(), bay = k.p.clone().sub(cu); if (x < 1 && k.t > 0 && bay.lengthSq() > 1e-8 && d > 0) { bay.normalize(); k.h.lerp(bay.lerp(xuong, em((x - .55) / .45)), 1 - Math.exp(-d * 22)).normalize(); k.h.x += .001; } else if (x >= 1) k.h.lerp(xuong, 1 - Math.exp(-d * 14)).normalize(); k.duoi = x < 1 && k.t > 0 ? .9 * Math.sin(Math.PI * x) : 0; k.sang = x < 1 ? .9 : .35 + .25 * Math.sin(k.t * 7 + k.goc); }
      else if (k.s === 2) { const x = kep(k.t / k.roi), h = k.d.clone().sub(k.p0).normalize(); k.h.lerp(h, 1 - Math.exp(-d * 60)).normalize(); k.p.lerpVectors(k.p0, k.d, x ** 1.7); k.duoi = k.lon ? 0 : 2.6; k.sang = k.lon ? .8 : 1.1; if (x >= 1) { k.s = 3; k.t = 0; k.h.copy(h); k.con = k.lon ? .75 : rd(.7, 1.1); cham?.(k.d, k.lon, k.f, h); } }
      else if (k.s === 3) { k.duoi *= Math.exp(-d * 18); const r = Math.exp(-k.t * 16) * Math.sin(k.t * 70) * .10; k.h.x += r * d * 40; k.h.normalize(); k.sang = .15 + Math.exp(-k.t * 8); k.a = 1 - em((k.t - k.con) / .35); if (k.t > k.con + .35) k.s = 0; }
      else { k.v.y -= 9 * d; k.p.addScaledVector(k.v, d); k.h.applyAxisAngle(k.xoay, d * 11).normalize(); k.duoi = 0; k.a = 1 - em(k.t / .5); if (k.t > .5) k.s = 0; }
      if (k.lon) { const x = V(0, 0, 1).addScaledVector(k.h, -k.h.z).normalize(); q.setFromRotationMatrix(m4.makeBasis(x, k.h, V().crossVectors(x, k.h))); } else q.setFromUnitVectors(Y, k.h); co.setScalar(k.co || k.cd); m4.compose(k.p, q, co); M.setMatrixAt(i, m4); TH.setXYZ(i, k.a, k.duoi, k.sang); MA.setXYZ(i, ...k.mau); }
      M.visible = con > 0; if (con) M.instanceMatrix.needsUpdate = TH.needsUpdate = MA.needsUpdate = true; } };
}
