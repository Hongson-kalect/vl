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
export async function doHet(G, L = [.1], tu = h2.DON_NOI.filter(k => !/^tr_/.test(k) || /nhe|choang|lon$/.test(k)), den = h2.DON_NOI.filter(k => !/^tr_/.test(k))) {
  window.KQ_DO = null; G.dung = true; let lan = 0; const mx = { kiem: 0, giat: 0, truot: 0, thap: 9, chan: 9 }, r = [], dem = {};
  for (const n of G.NV) for (const a of tu) {
    for (const b of den) for (const l of a === 'kd_nhay_hat' || a === 'kn_nhay' ? [...L, .6] : L) {
      const o = chay(n, a, b, l); lan++; dem[o.q] = (dem[o.q] || 0) + 1; for (const q of ['kiem', 'giat', 'truot']) mx[q] = Math.max(mx[q], o[q]); for (const q of ['thap', 'chan']) mx[q] = Math.min(mx[q], o[q]);
      if (o.kiem > 32 || o.giat > 4 || o.truot > .16 || o.thap < 0 || o.chan < .01) r.push([n.ai, a, b, l, o.q, 'kiem ' + o.kiem.toFixed(0), 'giat ' + o.giat.toFixed(1), 'truot ' + o.truot.toFixed(2), 'thap ' + o.thap.toFixed(2)].join(' '));
    } await new Promise(x => setTimeout(x));
  } G.dung = false; return window.KQ_DO = [lan, JSON.stringify(mx), JSON.stringify(dem), r.length, ...r.slice(0, 40)].join('\n');
}
// nối tay không: đo góc hai BÀN TAY quay mỗi 0,01 giây trong đoạn nối (doHet đo thanh kiếm, ở đòn tay không là kiếm đang ẩn). Cả 35 x 35 cặp, nam nữ khoảng 25 giây. Đọc window.KQ_TAY
export async function doTay(G, luc = .3, tu, den, nguong = 38) {
  const ds = h2.DON_NOI.filter(k => /^q_|_quyen$|^van_khi/.test(k)), r = []; let lan = 0, mx = 0; window.KQ_TAY = null; G.dung = true;
  for (const n of G.NV) for (const a of tu || ds) for (const b of den || ds) {
    const d = h2.dienDon(n.ai), q0 = {}; d.bam(a); let t = 0, bam = false, w = 0, luc_ = '';
    while (t < luc + 1.3) { if (!bam && t >= luc) { d.bam(b); bam = true; } d.buoc(H); t += H; if (!bam) continue; if (!d.noi) { if (luc_) break; continue; }
      n.giai(d.khung(n)); n.g.updateMatrixWorld(true); for (const s of ['Left', 'Right']) { const q = n.B[s + 'Hand'].getWorldQuaternion(new THREE.Quaternion()), g = q0[s] ? q.angleTo(q0[s]) * 57.3 : 0; q0[s] = q; if (g > w) { w = g; luc_ = s[0] + t.toFixed(2); } } }
    lan++; mx = Math.max(mx, w); if (w > nguong) r.push([n.ai, a, '>', b, Math.round(w), luc_].join(' ')); if (lan % 20 === 0) await new Promise(x => setTimeout(x));
  } G.dung = false; return window.KQ_TAY = [lan + ' lượt, lớn nhất ' + Math.round(mx), ...r].join('\n');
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

// ngã, nằm: đỉnh lưới thấp nhất (m, âm = lún), hông và đầu nhanh nhất (m/s), góc đầu quay mỗi 0,01 giây, chân trượt lúc chạm đất
export function doNga(G, ds, buoc = 3) {
  G.dung = true; const ra = [], v = new THREE.Vector3();
  for (const n of G.NV) { const luoi = []; n.g.traverse(o => { if (o.isSkinnedMesh && !o.vien) luoi.push(o); });
    for (const k of ds) { const T = h2.dai2(k, n.ai) - .45, o = { thap: 9, luc: 0, xuong: '', hong: 0, dau: 0, truot: 0, luctruot: 0 }, F0 = {}; let h0, d0;
      for (let t = 0; t <= T; t += H) { n.giai(h2.khung2(k, n, t)); const h = W(n.B.Hips), d = W(n.B.Head); if (h0) { o.hong = Math.max(o.hong, h.distanceTo(h0) / H); o.dau = Math.max(o.dau, d.distanceTo(d0) / H); } h0 = h; d0 = d;
        for (const s of ['Left', 'Right']) { const f = W(n.B[s + 'ToeBase']), q = F0[s]; if (q && f.y < .03 && q.f.y < .03) { q.d += Math.hypot(f.x - q.f.x, f.z - q.f.z); if (q.d > o.truot) { o.truot = q.d; o.luctruot = t; } q.f = f; } else F0[s] = { f, d: 0 }; }
        if (Math.round(t / H) % buoc === 0) for (const m of luoi) { const P = m.geometry.getAttribute('position'), I = m.geometry.getAttribute('skinIndex'); m.skeleton.update(); for (let i = 0; i < P.count; i += 7) { m.applyBoneTransform(i, v.fromBufferAttribute(P, i)); v.applyMatrix4(m.matrixWorld); if (v.y < o.thap) { o.thap = v.y; o.luc = t; o.xuong = m.skeleton.bones[I.getX(i)].name; } } } }
      ra.push(n.ai + ' ' + k + ' ' + Object.entries(o).map(([q, x]) => q + ' ' + (x.toFixed ? x.toFixed(q === 'thap' ? 3 : 2) : x)).join(' ')); } }
  G.dung = false; return ra.join('\n');
}

// chuỗi bấm nút có trúng đòn, ngã: KB = [[giây, đòn]...]; trả các chỗ hông / đầu đổi vận tốc đột ngột (m/s trong 0,01 giây), kiếm quay, mũi kiếm thấp nhất
export function doChuoi(G, KB, dai) {
  G.dung = true; const ra = [];
  for (const n of G.NV) { const d = h2.dienDon(n.ai), o = { giat: 0, l1: 0, dau: 0, l2: 0, thap: 9, l3: 0, kiem: 0, l4: 0 }, thu = []; let i = 0, h0, v0, d0, w0, g0, cu;
    for (let t = 0; t < dai; t += H) { while (i < KB.length && t >= KB[i][0]) d.bam(KB[i++][1]); d.buoc(H); n.giai(d.khung(n)); const h = W(n.B.Hips), c = W(n.B.Head), [g, p] = kiemCua(n); if (d.dang !== cu) thu.push(t.toFixed(2) + ' ' + (cu = d.dang));
      if (h0) { const v = h.clone().sub(h0).divideScalar(H), w = c.clone().sub(d0).divideScalar(H), a = v0 ? v.distanceTo(v0) : 0, b = w0 ? w.distanceTo(w0) : 0, q = g.angleTo(g0) * 57.3; if (a > o.giat) { o.giat = a; o.l1 = t; } if (b > o.dau) { o.dau = b; o.l2 = t; } if (q > o.kiem) { o.kiem = q; o.l4 = t; } v0 = v; w0 = w; }
      if (p.y < o.thap) { o.thap = p.y; o.l3 = t; } h0 = h; d0 = c; g0 = g; }
    ra.push(n.ai + ' ' + Object.entries(o).map(([q, x]) => q + ' ' + x.toFixed(2)).join(' ') + ' | ' + thu.join(', ')); }
  G.dung = false; return ra.join('\n');
}
