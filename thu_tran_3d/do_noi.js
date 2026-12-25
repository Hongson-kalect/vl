// Đo mọi động tác trong goc.html. Dùng: const m = await import('./do_noi.js'); await m.doDon(GOC); m.doHet(GOC) rồi đọc window.KQ_DO (~90 giây cho 26 động tác).
import * as THREE from 'three';
import * as h2 from './goc_2d.js';
const W = o => new THREE.Vector3().setFromMatrixPosition(o.matrixWorld), H = 1 / 100;
const kiemCua = n => { n.kiem.updateWorldMatrix(true, false); const c = W(n.kiem), p = n.kiem.localToWorld(new THREE.Vector3(0, .885, 0)); return [p.clone().sub(c).normalize(), p]; };

// một lần nối k0 -> k (bấm k lúc `luc` giây)
function chay(n, k0, k, luc) {
  const d = h2.dienDon(n.ai), F0 = {}, o = { kiem: 0, giat: 0, truot: 0, thap: 9, chan: 9, q: '' }; d.bam(k0); let t = 0, bam = false, g0, y0, v0, noiT = 9;
  while (t < 2.8) {
    if (!bam && t >= luc) { d.bam(k); bam = true; } d.buoc(H); t += H;
    const K = d.khung(n); n.giai(K); const [g, p] = kiemCua(n), y = W(n.B.Hips).y, noi = !!d.noi;
    if (noi) o.q = d.noi.khong ? 'khong' : d.noi.qua ? (d.noi.qua.goc ? 'ngang' : d.noi.qua.u.y < -.5 ? 'ha' : 'dau') : 'thang';
    if (g0 && !K.bat && noi) o.kiem = Math.max(o.kiem, g.angleTo(g0) * 57.3);
    if (y0 !== undefined) { const vv = (y - y0) / H; if (v0 !== undefined && noi) o.giat = Math.max(o.giat, Math.abs(vv - v0)); v0 = vv; }
    g0 = g; y0 = y; o.thap = Math.min(o.thap, p.y);
    for (const s of ['Left', 'Right']) { const f = W(n.B[s + 'ToeBase']), q = F0[s]; o.chan = Math.min(o.chan, f.y); if (noi && q && f.y < .04 && q.f.y < .04) { q.d += Math.hypot(f.x - q.f.x, f.z - q.f.z); o.truot = Math.max(o.truot, q.d); q.f = f; } else F0[s] = { f, d: 0 }; }
    if (o.q && !noi) { if (noiT === 9) noiT = t; if (t > noiT + .2) break; }
  } return o;
}
export async function doHet(G, L = [.1]) {
  window.KQ_DO = null; G.dung = true; let lan = 0; const mx = { kiem: 0, giat: 0, truot: 0, thap: 9, chan: 9 }, r = [], dem = {};
  for (const n of G.NV) for (const a of h2.DON_NOI) {
    for (const b of h2.DON_NOI) for (const l of a === 'kd_nhay_hat' || a === 'kn_nhay' ? [...L, .6] : L) {
      const o = chay(n, a, b, l); lan++; dem[o.q] = (dem[o.q] || 0) + 1; for (const q of ['kiem', 'giat', 'truot']) mx[q] = Math.max(mx[q], o[q]); for (const q of ['thap', 'chan']) mx[q] = Math.min(mx[q], o[q]);
      if (o.kiem > 32 || o.giat > 4 || o.truot > .16 || o.thap < 0 || o.chan < .01) r.push([n.ai, a, b, l, o.q, 'kiem ' + o.kiem.toFixed(0), 'giat ' + o.giat.toFixed(1), 'truot ' + o.truot.toFixed(2), 'thap ' + o.thap.toFixed(2)].join(' '));
    } await new Promise(x => setTimeout(x));
  } G.dung = false; return window.KQ_DO = [lan, JSON.stringify(mx), JSON.stringify(dem), r.length, ...r.slice(0, 40)].join('\n');
}
// từng động tác một mình: tốc độ tay lớn nhất (phải, trái), kiếm quay mỗi 0,01 giây, mũi kiếm thấp nhất, chân thấp nhất, chân trượt, hông giật
export async function doDon(G, ds = h2.DON_NOI) {
  G.dung = true; const ra = [];
  for (const n of G.NV) for (const k of ds) {
    const d = h2.dienDon(n.ai), F0 = {}, o = { tp: 0, tt: 0, kiem: 0, thap: 9, chan: 9, truot: 0, giat: 0 }; d.bam(k); let g0, a0, y0, v0;
    for (let t = 0; t < h2.dai2(k, n.ai); t += H) { d.buoc(H); n.giai(d.khung(n)); const [g, p] = kiemCua(n), a = ['RightHand', 'LeftHand'].map(s => W(n.B[s])), y = W(n.B.Hips).y;
      if (g0) { o.tp = Math.max(o.tp, a[0].distanceTo(a0[0]) / H); o.tt = Math.max(o.tt, a[1].distanceTo(a0[1]) / H); o.kiem = Math.max(o.kiem, g.angleTo(g0) * 57.3); const vv = (y - y0) / H; if (v0 !== undefined) o.giat = Math.max(o.giat, Math.abs(vv - v0)); v0 = vv; }
      g0 = g; a0 = a; y0 = y; o.thap = Math.min(o.thap, p.y);
      for (const s of ['Left', 'Right']) { const f = W(n.B[s + 'ToeBase']), q = F0[s]; o.chan = Math.min(o.chan, f.y); if (q && f.y < .04 && q.f.y < .04) { q.d += Math.hypot(f.x - q.f.x, f.z - q.f.z); o.truot = Math.max(o.truot, q.d); q.f = f; } else F0[s] = { f, d: 0 }; } }
    ra.push(n.ai + ' ' + k + ' ' + Object.entries(o).map(([q, v]) => q + ' ' + v.toFixed(q === 'tp' || q === 'tt' || q === 'kiem' ? 0 : 2)).join(' ')); await new Promise(x => setTimeout(x));
  } G.dung = false; return ra.join('\n');
}
