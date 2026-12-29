/* Dải kiếm khí lớn (2026-12-29): tấm lưới cong mọc theo cung chém quanh người, bung ra, gợn rồi rách dần.
   Tự viết sau khi đọc cách làm của mẫu Hydro Blink (KINH-NGHIEM.md), không dùng mã hay file của họ.
   Cho nhẹ: một lớp vẽ gồm cả thân tối lẫn mép sáng, nhiễu đọc từ một ảnh tự sinh lúc tải trang, không đọc lại ảnh nền. */
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), SEG = 128, NG = 10;

// ảnh nhiễu lặp được, bốn kênh độc lập
let NHIEU = null; function nhieu(n = 256) {
  if (NHIEU) return NHIEU; const D = new Uint8Array(n * n * 4); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let c = 0; c < 4; c++) { const L = [4, 8, 16, 32, 64].map(k => ({ k, A: Float32Array.from({ length: k * k }, r) })); let lo = 9, hi = -9; const T = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0, b = .5; for (const { k, A } of L) { const fx = x / n * k, fy = y / n * k, i = fx | 0, j = fy | 0; let u = fx - i, w = fy - j; u *= u * (3 - 2 * u); w *= w * (3 - 2 * w); const g = (p, q) => A[(q % k) * k + p % k]; v += b * ((g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - w) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * w); b *= .55; } T[y * n + x] = v; lo = Math.min(lo, v); hi = Math.max(hi, v); }
    for (let i = 0; i < n * n; i++) D[i * 4 + c] = 255 * (T[i] - lo) / (hi - lo); }
  const t = new THREE.DataTexture(D, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return NHIEU = t;
}

const VS = `attribute vec3 huong; attribute vec2 uv2_; attribute float sinh; uniform float t, song, R, rong, dau, hat; uniform vec3 truc; varying vec2 v; varying float tuoi, gap;
void main(){ float u = uv2_.x, b = uv2_.y, k = max(0., t - sinh); tuoi = k; v = uv2_;
  float bung = 1. - exp(-k * 26.), gia = smoothstep(song * .35, song, k);
  float nhon = smoothstep(0., .22, u) * smoothstep(0., .10, dau - u + .012) * smoothstep(1.0, .86, u);
  float w = rong * (.55 + .30 * sin(u * 9. + hat * 6.) + .18 * sin(u * 23. - k * 3.)) * (.15 + .85 * nhon) * (.45 + .55 * bung) * (1. + .35 * gia);
  float r = R * (.80 + .20 * bung + .10 * gia);
  float gon = .05 * sin(u * 27. - k * 9. + hat * 9.) + .11 * sin(u * 11. + b * 4. - k * 4.) * b;
  gap = cos(b * 3.4 + u * 11. - k * 3. + hat * 5.);
  vec3 p = position + huong * (r - w * b + gon * .6) + truc * ((sin(b * 3.1) * .30 * w + gon) * bung - .22 * gia * b);
  p.y = .03 + .05 * b + .5 * (p.y + sqrt(p.y * p.y + .05)); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`;
const FS = `precision highp float; uniform sampler2D nz; uniform vec3 sang, than; uniform float song, hat, dau; varying vec2 v; varying float tuoi, gap;
void main(){ float u = v.x, b = v.y, k = tuoi / song; if (k > 1.) discard;
  vec4 A = texture2D(nz, vec2(u * 2.1 - tuoi * .10 + hat, b * .32 + hat * 3.));
  vec4 B = texture2D(nz, vec2(u * 1.3 - tuoi * .34 + hat * 2., b * 1.7 + A.r * .45));       // sợi kéo dài theo chiều chém
  vec4 C = texture2D(nz, vec2(u * 7. - tuoi * .5, b * 3.6 + A.g * .3 + hat));
  float gia = smoothstep(.22, 1., k + (1. - u) * .16);
  float le = .80 - b + (A.r - .5) * .95 + (B.r - .5) * .85 + (C.r - .5) * .25 - gia * 1.25;   // mép trong lởm chởm, mòn dần
  float thung = (A.b - .5) + (B.b - .5) * .6 + (C.g - .5) * .2 + .62 - gia * 1.05;            // lỗ thủng loang dần
  float con = min(le, thung), kin = smoothstep(0., .07, con) * smoothstep(0., .03, u) * smoothstep(0., .02, dau - u + .004);
  if (kin < .004) discard;
  float soi = smoothstep(.52, .78, B.g + (C.b - .5) * .22), khoi = .5 + .5 * gap;
  float mep = smoothstep(.085 + .05 * (B.a - .5), .0, b) * (.55 + .45 * C.a), net = smoothstep(.06, .0, abs(b - .135 - (B.r - .5) * .10)) * .85;   // mép sáng, nét mực ngay cạnh
  float bot = smoothstep(.13, .02, con) * (1. - gia * .55) * smoothstep(.05, .25, b);
  float moi = exp(-tuoi * 9.);
  vec3 c = mix(than * .6, than * 2.4, khoi * .65 + B.g * .35); c = mix(c, sang, soi * .72); c *= 1. - net * .75;
  c = mix(c, mix(sang, vec3(1.), .72), clamp(max(mep, bot * .75) + moi * .45, 0., 1.));
  float a = kin * mix(.62, .95, clamp(mep + net + bot + soi * .5 + khoi * .25, 0., 1.)) * (1. - smoothstep(.75, 1., k));
  float choi = kin * (mep * .55 + moi * .40 + soi * .10) * (1. - k);
  gl_FragColor = vec4(c * a + sang * choi, a); }`;

export function daiKhi(S, N = 6) {
  const ix = []; for (let i = 0; i < SEG; i++) for (let j = 0; j < NG; j++) { const a = i * (NG + 1) + j, b = a + NG + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  const n = (SEG + 1) * (NG + 1), UV = new Float32Array(n * 2); for (let i = 0; i <= SEG; i++) for (let j = 0; j <= NG; j++) UV.set([i / SEG, j / NG], (i * (NG + 1) + j) * 2);
  const A = Array.from({ length: N }, () => { const g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), H = new Float32Array(n * 3), T = new Float32Array(n), at = (k, a, c) => g.setAttribute(k, new THREE.BufferAttribute(a, c).setUsage(THREE.DynamicDrawUsage)); at('position', P, 3); at('huong', H, 3); at('sinh', T, 1); g.setAttribute('uv2_', new THREE.BufferAttribute(UV, 2)); g.setIndex(ix);
    const u = { t: { value: 0 }, song: { value: 1 }, R: { value: 1 }, rong: { value: 1 }, dau: { value: 0 }, hat: { value: 0 }, truc: { value: V() }, sang: { value: new THREE.Color() }, than: { value: new THREE.Color() }, nz: { value: nhieu() } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); m.frustumCulled = false; m.renderOrder = 5; m.visible = false; S.add(m); return { m, g, P, H, T, u, i: -1, song: 0 }; }); let q = 0;
  return {
    /* o: truc (pháp tuyến mặt phẳng chém), truoc (hướng giữa cung), cung (tổng góc), R, rong, moc (giây mọc hết), song (giây sống), mau, tam() trả tâm hiện tại */
    them(o) { const c = A[q++ % N], u = c.u; c.o = o; c.i = -1; u.t.value = 0; u.song.value = o.song; u.R.value = o.R; u.rong.value = o.rong; u.dau.value = 0; u.hat.value = Math.random(); u.truc.value.copy(o.truc).normalize(); u.sang.value.set(o.mau); u.than.value.set(o.than); const n = u.truc.value; c.e1 = o.truoc.clone().addScaledVector(n, -o.truoc.dot(n)).normalize(); c.e2 = V().crossVectors(n, c.e1); c.tam = o.tam().clone(); c.m.visible = true; c.g.setDrawRange(0, 0); return c; },
    xoa() { for (const c of A) c.m.visible = false; },
    dung(f) { for (const c of A) if (c.o?.f === f && c.i < SEG) c.i = SEG; },
    // mỗi lát nhỏ của máy trận: mọc thêm đoạn mới tại chỗ người đang đứng
    buoc(d, rac) { for (const c of A) if (c.m.visible) { const { o, u } = c, t0 = u.t.value; u.t.value += d; if (u.t.value > o.song + o.moc) { c.m.visible = false; continue; } if (c.i >= SEG) continue;
      const p = Math.min(1, u.t.value / o.moc), den = Math.floor(p * SEG), tam = o.tam(), i0 = c.i, k0 = Math.min(1, t0 / o.moc) * SEG;
      for (let i = i0 + 1; i <= den; i++) { const w = Math.min(1, Math.max(0, (i - k0) / Math.max(1e-6, p * SEG - k0))), C = c.tam.clone().lerp(tam, w), g = (i / SEG - (o.giua ?? .55)) * o.cung, h = c.e1.clone().multiplyScalar(Math.cos(g)).addScaledVector(c.e2, Math.sin(g)); for (let j = 0; j <= NG; j++) { const x = i * (NG + 1) + j; C.toArray(c.P, x * 3); h.toArray(c.H, x * 3); c.T[x] = t0 + d * w; }
        if (i % 3 === 0) rac?.(C.clone().addScaledVector(h, o.R), c.e2.clone().multiplyScalar(Math.cos(g)).addScaledVector(c.e1, -Math.sin(g)), h, o); }
      c.tam.copy(tam); if (den > i0) { c.i = den; u.dau.value = den / SEG; c.g.setDrawRange(0, den * NG * 6); for (const k of ['position', 'huong', 'sinh']) c.g.attributes[k].needsUpdate = true; } } } };
}
