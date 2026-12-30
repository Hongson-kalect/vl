/* Tuyệt chiêu «Cự kiếm» (2026-12-30, thay đàn kiếm nhỏ cũ; mã nội bộ vẫn là mua_kiem): một thanh kiếm Trung Hoa rất to bằng kiếm khí, treo THẲNG ĐỨNG, giáng xuống, cắm đất rồi tan từ chuôi.
   Ba lớp: thanh kiếm (kèm quầng khí), vệt sáng khi rơi, vòng báo chỗ rơi. Chỉ vẽ: chỗ rơi, giờ rơi, sát thương do goc_dau.js quyết. */
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), kep = x => Math.min(1, Math.max(0, x)), em = x => { x = kep(x); return x * x * (3 - 2 * x); };
export const CAO = 4.3;   // cả thanh kiếm (m), mũi ở gốc toạ độ, chuôi theo +y
const DU = .6;   // «thấy trọn» thì mép cắt phải nằm ngoài hẳn thanh kiếm và quầng, không thì mép lăn tăn gặm mất mũi, đốc
const TREO = 1.95, DA = .32, LUN = -.42;   // mũi kiếm: độ cao lúc treo, nhấc thêm lấy đà, lún dưới đất
// bản lưỡi theo độ cao: [y, nửa bề rộng, nửa bề dày ở gờ]
const BAN = [[0, 0, 0], [.16, .11, .030], [.42, .205, .052], [.85, .235, .062], [1.9, .212, .064], [2.7, .235, .068], [3.16, .255, .074]];

// bản lưỡi quay về phía -x, bề rộng theo z. loai: 0 lưỡi, 1 chắn tay và đốc, 2 cán. uv: (ngang -1..1, y)
function hinh() {
  const P = [], N = [], U = [], L = [];
  const tg = (a, b, c, l, ua, ub, uc, giua) => {   // tam giác phẳng, tự quay mặt ra ngoài (xa trục giua)
    let n = V(...b).sub(V(...a)).cross(V(...c).sub(V(...a)));
    const ra = V(...a).add(V(...b)).add(V(...c)).divideScalar(3).sub(V(0, (a[1] + b[1] + c[1]) / 3, giua || 0));
    if (n.dot(ra) < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; n.negate(); }
    n.normalize(); P.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { N.push(n.x, n.y, n.z); L.push(l); } U.push(...ua, ...ub, ...uc);
  };
  for (let i = 0; i < BAN.length - 1; i++) {
    const [y0, w0, d0] = BAN[i], [y1, w1, d1] = BAN[i + 1];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g0 = [sx * d0, y0, 0], g1 = [sx * d1, y1, 0], m0 = [0, y0, sz * w0], m1 = [0, y1, sz * w1];
      tg(g0, m0, m1, 0, [0, y0], [sz, y0], [sz, y1]); if (d0 || d1) tg(g0, m1, g1, 0, [0, y0], [sz, y1], [0, y1]);
    }
  }
  const them = (g, l, giua) => { const p = g.index ? g.toNonIndexed() : g, a = p.attributes.position; for (let i = 0; i < a.count; i += 3) { const d = [0, 1, 2].map(j => [a.getX(i + j), a.getY(i + j), a.getZ(i + j)]); tg(...d, l, ...d.map(q => [q[2] / .5, q[1]]), giua); } };
  // khối ép từ một đường viền đối xứng (z, y)
  const khoi = (nua, day, vat) => { const s = new THREE.Shape(); nua.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); for (let i = nua.length - 2; i > 0; i--) s.lineTo(-nua[i][0], nua[i][1]); const g = new THREE.ExtrudeGeometry(s, { depth: day, bevelThickness: vat, bevelSize: vat * .8, bevelSegments: 1 }); g.translate(0, 0, -day / 2); g.rotateY(Math.PI / 2); return g; };
  // chắn tay: lưỡi nhọn ôm xuống bản kiếm, hai cánh chúc xuống
  them(khoi([[0, 2.86], [.07, 3.02], [.17, 3.10], [.29, 3.06], [.40, 2.93], [.47, 2.90], [.45, 3.08], [.36, 3.24], [.22, 3.31], [.09, 3.34], [0, 3.42]], .15, .035), 1);
  // viên ngọc giữa chắn tay
  { const g = new THREE.OctahedronGeometry(.085); g.scale(1.7, 1.25, .9); g.translate(0, 3.18, 0); them(g, 1); }
  const tien = (ds, l, det) => { const g = new THREE.LatheGeometry(ds.map(([r, y]) => new THREE.Vector2(r, y)), 10); g.scale(det, 1, 1); them(g, l); };
  tien([[.095, 3.36], [.072, 3.50], [.064, 3.72], [.072, 3.94], [.088, 4.04]], 2, .8);   // cán thon giữa
  tien([[.098, 3.36], [.115, 3.40], [.098, 3.45]], 1, .85);
  them(khoi([[0, 4.01], [.10, 4.04], [.17, 4.12], [.15, 4.21], [.07, 4.24], [.05, 4.29], [0, 4.32]], .10, .028), 1);   // đốc kiếm
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('loai', new THREE.Float32BufferAttribute(L, 1)); return g;
}

const PHA = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
// cắt hiện/tan: phần còn thấy là y trong [duoi, tren] (mép lăn tăn, sáng trắng)
const CAT = `uniform float duoi, tren, gio; float mep(float y, float z){ float r = .07 * sin(z * 31. + gio * 9.) + .05 * sin(z * 67. - gio * 13.); float a = y + r - duoi, b = tren - y - r; if (a < 0. || b < 0.) discard; float m = 0.; if (duoi > .01) m = max(m, smoothstep(.28, 0., a)); if (tren < ${CAO.toFixed(2)} - .01) m = max(m, smoothstep(.28, 0., b)); return m; }`;
const VS = 'attribute float loai; varying vec3 n, p; varying vec2 v; varying float l; void main(){ n = normalize(normalMatrix * normal); p = position; v = uv; l = loai; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const FS = `uniform vec3 khi; uniform float loe; varying vec3 n, p; varying vec2 v; varying float l; ${CAT}
void main(){ float me = mep(p.y, p.z), s = dot(normalize(n), normalize(vec3(-.55, .45, .70))), a; vec3 c, trang = vec3(1.);
  if (l < .5) { float x = abs(v.x), trai = step(0., v.x);
    c = mix(khi * .30 + vec3(0., .01, .05), mix(khi, trang, .28), trai);                  // hai mặt vát: một tối một sáng
    c *= .86 + .28 * clamp(s, 0., 1.) + .10 * (1. - x);
    float van = pow(.5 + .5 * sin(p.y * 7.5 - gio * 9. + 2.2 * sin(p.y * 2.3 + v.x * 3.)), 10.) * smoothstep(.95, .25, x);
    c += mix(khi, trang, .55) * van * .34;                                                // vân khí chạy dọc
    float go = smoothstep(.105, .035, x) * step(.3, p.y), ranh = smoothstep(.10, .15, x) * smoothstep(.24, .17, x) * step(.4, p.y);
    c = mix(c, c * .45, ranh); c = mix(c, mix(khi, trang, .85), go);                      // gờ giữa và rãnh
    c = mix(c, mix(khi, trang, .9), smoothstep(.78, .93, x));                             // mép bén
    a = .84 + .16 * smoothstep(.75, 1., x); }
  else if (l < 1.5) { float sang = clamp(s, 0., 1.); c = mix(vec3(.11, .075, .045), mix(vec3(.93, .74, .40), khi, .22), .18 + .82 * sang); c += trang * pow(sang, 6.) * .35; float z = abs(p.z);
    c *= .72 + .26 * smoothstep(.0, .12, z) + .30 * smoothstep(.22, .46, z) + .10 * sin((p.y + z * .8) * 26.);      // khối: tối ở cổ, sáng ra đầu cánh
    float chi = smoothstep(.020, .006, abs(p.y - (3.25 - 1.55 * z * z))) * step(z, .40) + smoothstep(.018, .005, abs(p.y - (3.13 - 1.1 * z * z))) * step(.09, z) * step(z, .36);
    c = mix(c, mix(khi, trang, .45), min(1., chi)); a = 1.; }
  else { float quan = smoothstep(.30, .42, abs(fract(p.y * 11. + p.z * 6.) - .5)); c = mix(vec3(.07, .06, .07), khi * .5, quan) * (.6 + .8 * clamp(s, 0., 1.)); a = 1.; }
  c = mix(c, trang, max(me, l < .5 ? loe : loe * .4)); gl_FragColor = vec4(c * a, a); }`;
// quầng khí quanh lưỡi: một tấm sau lưng thanh kiếm
const VQ = 'varying vec2 q; void main(){ q = vec2(position.z, position.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const FQ = `uniform vec3 khi; uniform float loe; varying vec2 q; ${CAT}
void main(){ mep(q.y, q.x); float y = q.y, w = .23 * smoothstep(0., .5, y) + .15 * smoothstep(2.6, 3.1, y) - .29 * smoothstep(3.2, 3.6, y); float d = max(0., abs(q.x) - w) + max(0., -y) + max(0., y - ${CAO.toFixed(2)});
  float a = exp(-d * 8.5) * (.34 + .07 * sin(y * 5. - gio * 11.) + .5 * loe) * smoothstep(.75, .35, abs(q.x)); gl_FragColor = vec4(khi * a, a * .12); }`;
// vệt sáng thẳng phía trên khi rơi
const VV = 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const FV = `uniform vec3 khi; uniform float ro; varying vec2 v;
void main(){ float x = abs(v.x * 2. - 1.), t = v.y; float soc = .55 + .45 * step(.5, fract(v.x * 5. + .3)); float a = ro * pow(1. - t, 1.3) * smoothstep(0., .06, t) * (pow(1. - x, 1.5) * soc * .8 + smoothstep(.10, 0., x)); gl_FragColor = vec4(mix(khi, vec3(1.), .45 * (1. - x)) * a, a * .15); }`;
// vòng báo trên đất: lúc tụ quay chậm và thở; chốt chỗ thì loé, vòng trong khép lại tới lúc kiếm chạm
const FO = `uniform vec3 khi; uniform float ro, gio, chot, khep; varying vec2 v;
void main(){ vec2 p = v * 2. - 1.; float r = length(p), g = atan(p.y, p.x); if (r > 1.) discard;
  float ngoai = smoothstep(.055, .015, abs(r - .93)); float vach = smoothstep(.05, .02, abs(r - .80)) * step(.35, fract(g * 1.91 + gio * .9));
  float trong = smoothstep(.04, .012, abs(r - mix(.62, .12, khep))); float nen = .10 + .16 * chot;
  float a = ro * min(1., ngoai + vach * .7 + trong + nen * smoothstep(.93, .2, r)); vec3 c = mix(khi, vec3(1.), chot * .55 * (ngoai + trong)); gl_FragColor = vec4(c * a, a * .55); }`;

export function muaKiem(S, rac) {
  const G = hinh(); let cho = 0;
  const K = [0, 1].map(() => {
    const u = { khi: { value: new THREE.Color() }, duoi: { value: -DU }, tren: { value: CAO + DU }, gio: { value: 0 }, loe: { value: 0 } };
    const nhom = new THREE.Group(), than = new THREE.Mesh(G, new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }));
    const q = new THREE.PlaneGeometry(1.6, CAO + .9); q.rotateY(Math.PI / 2); q.translate(.1, CAO / 2, 0);
    const quang = new THREE.Mesh(q, new THREE.ShaderMaterial({ ...PHA, uniforms: u, vertexShader: VQ, fragmentShader: FQ }));
    const vu = { khi: u.khi, ro: { value: 0 } }, gv = new THREE.PlaneGeometry(.62, 1); gv.translate(0, .5, 0); gv.rotateY(Math.PI / 2);
    const vet = new THREE.Mesh(gv, new THREE.ShaderMaterial({ ...PHA, uniforms: vu, vertexShader: VV, fragmentShader: FV }));
    const ou = { khi: u.khi, ro: { value: 0 }, gio: u.gio, chot: { value: 0 }, khep: { value: 0 } }, vong = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...PHA, uniforms: ou, vertexShader: VV, fragmentShader: FO }));
    than.renderOrder = 7; quang.renderOrder = 6; vet.renderOrder = 6; vong.renderOrder = 3; vong.rotation.x = -Math.PI / 2;
    for (const m of [than, quang, vet, vong]) m.frustumCulled = false; nhom.add(than, quang, vet); S.add(nhom, vong); nhom.visible = vong.visible = false;
    return { u, vu, ou, nhom, vet, vong, pha: null, f: null, t: 0, T: 1, z: 0, y: TREO, y0: TREO, nhip: 0 };
  });
  const vao = (k, pha) => { k.pha = pha; k.t = 0; }, tat = k => { k.pha = null; k.nhom.visible = k.vong.visible = false; };
  return {
    // tụ: thanh kiếm hiện dần trên chỗ rơi (đọc từ f.chieu.z), T giây
    tu(i, f, mau, T) { const k = K[i]; k.f = f; k.T = T; k.z = f.chieu.z; k.y = TREO; k.u.khi.value.set(mau); k.u.duoi.value = CAO; k.u.tren.value = CAO + DU; k.u.loe.value = 0; k.vu.ro.value = 0; k.ou.chot.value = k.ou.khep.value = k.ou.ro.value = 0; vao(k, 'tu'); k.nhom.visible = k.vong.visible = true; },
    chem(i) { const k = K[i]; if (k.pha !== 'tu') return; k.z = k.f.chieu.z; k.u.duoi.value = -DU; vao(k, 'chem'); },
    tha(i, roi) { const k = K[i]; if (k.pha !== 'chem') return; k.T = roi; k.y0 = k.y; vao(k, 'roi'); },
    cham(i, z) { const k = K[i]; if (!k.pha) return; k.z = z; k.y = LUN; k.u.duoi.value = -DU; vao(k, 'cam'); },
    tan(f) { for (const k of K) if (k.pha && k.f === f && k.pha !== 'cam') vao(k, 'vo'); },
    xoa() { for (const k of K) tat(k); cho = 0; },
    nap(d) { cho += d; },
    // độ cao máy quay cần thấy (m): đang treo thì trọn thanh trên trời, đã cắm thì thấp hơn
    cao() { let c = 0; for (const k of K) if (k.pha) c = Math.max(c, k.pha === 'cam' ? CAO + LUN + .2 : TREO + CAO + .2); return c; },
    buoc(cam) {
      const d = cho; cho = 0;
      for (const k of K) { if (!k.pha) continue; const u = k.u, ou = k.ou; k.t += d; u.gio.value += d;
        if (k.pha === 'tu') { if (k.f.chieu) k.z = k.f.chieu.z; const e = em(k.t / (k.T * .75)); u.duoi.value = e >= 1 ? -DU : CAO * (1 - e); u.loe.value = .8 * (1 - kep((k.t - k.T * .6) / .2)) * kep((k.t - k.T * .6) / .08); k.y = TREO + .04 * Math.sin(k.t * 9); ou.ro.value = .85 * em(k.t / .15) * (.85 + .15 * Math.sin(k.t * 14)); }
        else if (k.pha === 'chem') { u.loe.value = .45 * Math.exp(-k.t * 14); k.y = TREO + DA * em(k.t / .16); ou.ro.value = 1; ou.chot.value = Math.exp(-k.t * 9); ou.khep.value = .25 * kep(k.t / .2); }
        else if (k.pha === 'roi') { const x = kep(k.t / k.T); k.y = k.y0 + (LUN - k.y0) * x * x; k.vu.ro.value = kep(x * 3); ou.khep.value = .25 + .75 * x; ou.chot.value = .3; }
        else if (k.pha === 'cam') { u.loe.value = .9 * Math.exp(-k.t * 16); k.vu.ro.value = Math.exp(-k.t * 14); ou.ro.value = Math.max(0, 1 - k.t / .12);
          const e = kep((k.t - .35) / .55); u.tren.value = e > 0 ? (CAO + .15) - (CAO + .15 + LUN) * e : CAO + DU; }
        else { u.tren.value = Math.min(u.tren.value, CAO * (1 - kep(k.t / .3))); u.loe.value = .4; k.vu.ro.value = 0; ou.ro.value = Math.max(0, .8 - k.t * 4); }
        // hạt sáng rơi ra ở mép đang tan
        if (d > 0 && (k.pha === 'vo' || k.pha === 'cam' && u.tren.value < CAO)) { k.nhip += d; while (k.nhip > .022) { k.nhip -= .022; rac(V((Math.random() - .5) * .1, k.y + u.tren.value, k.z + (Math.random() - .5) * .45), u.khi.value); } }
        // bản lưỡi quay về máy quay (chỉ xoay quanh trục đứng, không bao giờ nghiêng)
        k.nhom.position.set(0, k.y, k.z); k.nhom.rotation.y = Math.atan2(cam.position.z - k.z, -cam.position.x) + .16;
        const dai = k.vet; dai.position.y = CAO - .5; dai.scale.y = k.pha === 'roi' ? .4 + 3.4 * kep(k.t / k.T) : k.pha === 'cam' ? 3.8 * Math.max(.05, 1 - k.t * 5) : .01;
        k.vong.position.set(0, .016, k.z); k.vong.scale.setScalar(1); k.vong.visible = ou.ro.value > .01;
        if (k.pha === 'cam' && k.t > .9 || k.pha === 'vo' && k.t > .3) tat(k);
      }
    } };
}
