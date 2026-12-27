/* Sức nặng của vũ khí (đao; sau này chùy, thương dùng lại). Tính từ vận tốc quay của chính lưỡi:
   - trước nhát chém người vặn ngược hướng chém (dồn lực), sau nhát chém người bị lưỡi kéo theo rồi mới ghìm lại (quán tính);
   - theVac: thế vác đao bên vai phải, dùng ở đầu và cuối mỗi đòn thay cho thế thủ kiếm. */
import * as THREE from 'three';
const V3 = (...a) => new THREE.Vector3(...a), RAD = Math.PI / 180, em = x => (x = Math.min(1, Math.max(0, x)), x * x * (3 - 2 * x)), H = 1 / 90;
const h = (a, e) => V3(-Math.sin(a * RAD) * Math.cos(e * RAD), Math.sin(e * RAD), Math.cos(a * RAD) * Math.cos(e * RAD));   // [ngang (+ sang phải), cao] độ
const quay = (a, b, w) => { const A = a.clone().normalize(), B = b.clone().normalize(); return A.applyQuaternion(new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(A, B), w)); };
export const huongLuoi = k => { const { v, song, goc } = k.tay.Right, d = v.clone().normalize(), c = song.clone().addScaledVector(d, -song.dot(d)).normalize(); return d.multiplyScalar(Math.cos(goc * RAD)).addScaledVector(c, Math.sin(goc * RAD)); };
// N: { sau: phần góc quét truyền sang người sau nhát chém, truoc: phần vặn ngược trước đó, tre: giây, lon: độ lớn nhất, ngua: nhân khi bị kéo ngửa ra sau }
export const NANG = { sau: .20, truoc: .15, tre: .12, dan: .11, lon: 40, ngua: .5, lun: .10, tan: .06, nhao: .22 };
const NHO = {};
// mỗi lực gồm một nhịp nhanh và một nhịp chậm: lấy đà lún sâu dần tới sát lúc chém, sau nhát thì trôi rồi mới về, không có đoạn đứng yên
function bangKeo(ten, dai, khung, N) { if (NHO[ten]) return NHO[ten]; const n = Math.ceil(dai / H), w = []; let d0 = huongLuoi(khung(0));
  for (let i = 0; i <= n; i++) { const d = huongLuoi(khung(i * H)), c = V3().crossVectors(d0, d), s = c.length(), g = Math.atan2(s, d0.dot(d)); w.push(s > 1e-6 ? c.multiplyScalar(g / s) : V3()); d0 = d; }
  const nhan = (a, i, dau) => { const r = V3(); for (let k = 0; k * H < a * 7; k++) { const j = i - dau * k; if (j < 0 || j > n) continue; const x = k * H / a; r.addScaledVector(w[j], x * Math.exp(1 - x)); } return r; }, kep = v => { const l = v.length(), M = N.lon * RAD; return l > 1e-6 ? v.multiplyScalar(M * Math.tanh(l / M) / l) : v; }, r = [];
  for (let i = 0; i <= n; i++) { const s = nhan(N.tre * .7, i, 1).multiplyScalar(N.sau * .65).add(nhan(N.tre * 2, i, 1).multiplyScalar(N.sau * .55)), t = nhan(N.dan * 1.8, i, -1).multiplyScalar(-N.truoc * .5).add(nhan(N.dan * .55, i, -1).multiplyScalar(-N.truoc * .75)), lun = Math.min(1, s.length() / (N.lon * RAD) + .6 * t.length() / (N.lon * RAD)), e = kep(s.add(t)); if (e.x < 0) e.x *= N.ngua; const c = em(i * H / .25) * em((dai - i * H) / .35); r.push([e.multiplyScalar(c), lun * c, (Math.min(1, s.length() / (N.lon * RAD)) - .8 * Math.min(1, t.length() / (N.lon * RAD))) * c]); }
  return NHO[ten] = r; }
// khung(t) = khung gốc của đòn ở giây t (đã nhân nhịp); trả về khung r đã thêm sức nặng
export function nang(ten, dai, khung, t, r, N) { N = { ...NANG, ...N }; const B = bangKeo(ten, dai, khung, N), x = Math.min(B.length - 1.001, Math.max(0, t / H)), i = Math.floor(x), f = x - i, e = B[i][0].clone().lerp(B[i + 1][0], f), lun = B[i][1] + (B[i + 1][1] - B[i][1]) * f, l = e.length(); r.hong = r.hong.clone(); r.hong.y -= N.lun * lun + N.tan; r.hong.z += N.nhao * (B[i][2] + (B[i + 1][2] - B[i][2]) * f);   // tan: tấn thấp hơn kiếm; nhao: dồn về chân sau rồi nhào theo nhát chém
  { const c = r.chan.Left, v = Math.max(0, B[i][2]) * (N.got ?? .55); if (v > .01 && c.p.y < .05 && c.chuc < .5) { const them = v * (1 - c.chuc / .5), g = c.chuc + them; r.chan.Left = { ...c, p: c.p.clone(), chuc: g }; r.chan.Left.p.y = Math.max(c.p.y, Math.sin(g) * .16); } }   // người nhào theo lưỡi: gót chân sau bị kéo nhấc
  if (l < 1e-4) return r;
  const tr = e.clone().divideScalar(l), q = p => new THREE.Quaternion().setFromAxisAngle(tr, l * p), Q = q(1), Qt = e.x > 0 ? new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), -e.x * .45).multiply(Q) : Q;   // gập sâu thì tay gập ít hơn thân, kẻo cẳng tay và đốc đao ăn vào đùi
  r.qn = r.qn.clone().premultiply(Q); r.qh = r.qh.clone().premultiply(q(.5)); r.qd = r.qd.clone().premultiply(q(.35));
  for (const s of ['Left', 'Right']) { const T = r.tay[s] = { ...r.tay[s] }; for (const k of ['u', 'v', 'l', 'song']) if (T[k]) T[k] = T[k].clone().applyQuaternion(Qt); }
  { const T = r.tay.Right, them = q(e.x > 0 ? .12 : .35); for (const k of ['v', 'song']) if (T[k]) T[k].applyQuaternion(them); }   // cẳng tay và lưỡi bị kéo quá đà hơn vai
  r.hong.z -= .10 * Math.sin(e.x) * (r.bay_ ? 0 : 1); return r; }   // gập tới thì mông lùi giữ thăng bằng
const VAC = { u: h(48, -48), v: h(14, 48), k: h(158, 48) }, NGHI = { u: h(40, -62), v: h(6, 52), k: h(168, 26) };
export function theVac(r, w, nghi = 0) { if (w <= 0) return r; const T = r.tay.Right = { ...r.tay.Right }; if (!T.song) return r; const M = nghi ? NGHI : VAC, goc = M.v.angleTo(M.k) / RAD, m = M.k.clone().addScaledVector(M.v, -M.k.dot(M.v)).normalize(); T.u = quay(T.u, M.u, w); T.v = quay(T.v, M.v, w); T.song = quay(T.song, m, w); T.goc += (goc - T.goc) * w; T.vong = true; return r; }
// nhịp thở khi đứng vác đao: ngực phập phồng, đao nhấp nhô theo; p = 0..1 trong một nhịp
export function thoVac(r, p, do_) { const a = Math.sin(p * 2 * Math.PI) * do_ * RAD, X = V3(1, 0, 0), q = x => new THREE.Quaternion().setFromAxisAngle(X, x); r.qn = r.qn.clone().premultiply(q(-a * .6)); const T = r.tay.Right; for (const k of ['u', 'v', 'song']) T[k].applyQuaternion(q(-a)); r.hong = r.hong.clone(); r.hong.y += a * .12; return r; }
