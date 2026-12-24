// Đo và hiệu chỉnh hàm chung «ai thắng» (demo/he/ai_thang.js, bước 5.0) so với CHIEN.danhThuan.
// Dùng: node tools/test/do_ai_thang.js [--khop] [--cap 1200] [--tran 40] [--thang 6] [--lang 0]
//   mặc định: đo độ lệch trên các cặp mới; --khop: hồi quy, in k và trọng số để chép vào CF; --khop --lang 0 rồi đo bằng --lang 1 để không tự khen.
// Bước 7.6: thay hàm danh() dưới đây bằng trận 3D máy đấu máy, chạy --khop, chép số vào CF; nơi gọi ATG không đổi.
'use strict';
const M = require('./moi_truong'), so = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? +process.argv[i + 1] : d; };
const KHOP = process.argv.includes('--khop'), CAP = so('cap', 1200), TRAN = so('tran', 40), THANG = so('thang', 6), LANG = so('lang', 0);
const r = M.nap({ search: '?dd=1' }); if (r.loi.length) console.log('LỖI nạp', r.loi); M.batDau(LANG); r.xa(2000);
for (let m = 0; m < THANG; m++) { S.bac = Math.max(S.bac, 500); TH.thangQua(true); }
const gieo = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const CF = ATG.CF, R = gieo((KHOP ? 11 : 9001) + LANG * 37), P = NPCS.filter(p => !p.vo && !p.chet && p.kn), chon = L => L[Math.floor(R() * L.length)];
// một trận thật; A là 'ta' ở lượt chẵn, 'dich' ở lượt lẻ để không lợi vì đi trước. Trả [A thắng, máu còn của bên thắng]
const danh = (a, b, na, nb, i, h) => { const k = i % 2 ? CHIEN.danhThuan(b, a, { rnd: gieo(h + i), nacTa: nb }) : CHIEN.danhThuan(a, b, { rnd: gieo(h + i), nacTa: na }), w = i % 2 ? !k.win : k.win, t = k.win ? k.ta : k.dich; return [w, t.hp / t.hpMax]; };
const DS = []; const t0 = Date.now(); let hNo = 1;
while (DS.length < CAP) {
  const thu = DS.length % 4 === 3, a = chon(P), g = () => (R() < 0.6 ? 1 : 0.85 + 0.35 * R()), ga = g(); let gb = g(), nb, B, fb, xb, b = null;
  if (thu) { nb = Math.max(1, Math.min(18, a.nac + Math.floor(R() * 5) - 1)); const bay = R() < 0.5 ? 1 : 0.8 + 0.7 * R(); gb = bay; fb = i => CHIEN.taDich({ lv: nb, loai: 'yeu_thu', kho: 'vua', ten: 'thú', seed: 31 * i + nb, daThu: bay === 1 ? undefined : bay }); xb = { thu: 1 }; }
  else { const L = P.filter(q => q !== a && Math.abs(q.nac - a.nac) <= 2); if (!L.length) continue; b = chon(L); nb = b.nac; const f = ATG.dung(b, { hs: gb }); fb = () => f; xb = ATG.dac(b, nb); }
  const fa = ATG.dung(a, { hs: ga }), xa = ATG.dac(a, a.nac); let w = 0, mau = 0; hNo += 1000;
  for (let i = 0; i < TRAN; i++) { const [t, m] = danh(fa, fb(i), a.nac, nb, i, hNo); w += t; mau += m; }
  DS.push({ a, b, na: a.nac, nb, xa, xb, thu, ln: Math.log(NV.boi(a.nac) * ga / (NV.boi(nb) * gb)), p: w / TRAN, mau: mau / TRAN });
}
console.log(`${CAP} cặp × ${TRAN} trận, ${((Date.now() - t0) / 1000).toFixed(0)} s, làng ${LANG}, sau ${THANG} tháng`);

if (KHOP) {
  const KS = ['khi_huyet', 'tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh', 'xuyen_giap', 'hut_mau', 'the', 'chuan', 'vo', 'chieu', 'coChieu'], BK = Object.keys(CHIEN.CF.bk).filter(k => k !== 'khac');
  const hang = d => [d.ln, ...KS.map(k => (d.xa[k] || 0) - (d.xb[k] || 0)), ...BK.map(k => (d.xa.bk === k) - (d.xb.bk === k)), d.thu ? -1 : 0], X = DS.map(hang), n = X[0].length, w = new Float64Array(n), L2 = 1;
  for (let it = 0; it < 40; it++) {   // hồi quy logistic, Newton
    const H = Array.from({ length: n }, () => new Float64Array(n + 1));
    X.forEach((x, q) => { let z = 0; for (let i = 0; i < n; i++) z += w[i] * x[i]; const p = 1 / (1 + Math.exp(-z)), v = Math.max(1e-6, p * (1 - p)) * TRAN, e = (DS[q].p - p) * TRAN; for (let i = 0; i < n; i++) { H[i][n] += e * x[i]; for (let j = 0; j < n; j++) H[i][j] += v * x[i] * x[j]; } });
    for (let i = 0; i < n; i++) { H[i][n] -= L2 * w[i]; H[i][i] += L2; }
    for (let i = 0; i < n; i++) { let q = i; for (let j = i + 1; j < n; j++) if (Math.abs(H[j][i]) > Math.abs(H[q][i])) q = j; [H[i], H[q]] = [H[q], H[i]]; for (let j = 0; j < n; j++) if (j !== i) { const f = H[j][i] / H[i][i]; for (let k = i; k <= n; k++) H[j][k] -= f * H[i][k]; } }
    let m = 0; for (let i = 0; i < n; i++) { const s = H[i][n] / H[i][i]; w[i] += s; m = Math.max(m, Math.abs(s)); } if (m < 1e-7) break;
  }
  const k = w[0], q = v => +(v / k).toFixed(3), W = {}, B = {}; KS.forEach((s, i) => { W[s] = q(w[1 + i]); }); BK.forEach((s, i) => { B[s] = q(w[1 + KS.length + i]); }); B.khac = 0;
  Object.assign(CF, { k: +k.toFixed(1), w: W, bk: B, thu: q(w[n - 1]) }); QUEN.forEach(f => f()); CF.nguoi = 0; const L = P.map(p => Math.log(ATG.hsBo(p))).sort((x, y) => x - y); CF.nguoi = +L[L.length >> 1].toFixed(3);
  console.log('k:', CF.k, '\nw:', JSON.stringify(CF.w), '\nbk:', JSON.stringify(CF.bk), '\nthu:', CF.thu, 'nguoi (trung vị):', CF.nguoi);
}

// ---------- độ lệch theo nhóm: P trung bình của trận thật và của công thức (bên A là bên nấc cao hơn; ngang nấc giữ thứ tự gieo) ----------
QUEN.forEach(f => f());
const lnB = x => { let s = x.thu ? CF.thu : CF.bk[x.bk] || 0; if (!x.thu) for (const k in CF.w) s += CF.w[k] * (x[k] || 0); return s; };
DS.forEach(d => { d.z = CF.k * (d.ln + lnB(d.xa) - lnB(d.xb)); d.q = Math.max(CF.san, Math.min(1 - CF.san, 1 / (1 + Math.exp(-d.z)))); });
const daiN = KN.daiNac, nhom = {}, them = (ten, d, dao) => { const o = nhom[ten] || (nhom[ten] = [0, 0, 0, 0]); o[0]++; o[1] += dao ? 1 - d.p : d.p; o[2] += dao ? 1 - d.q : d.q; o[3] += Math.abs(d.p - d.q); };
for (const d of DS) {
  const dn = d.na - d.nb, dd = daiN(d.na) - daiN(d.nb), dao = dn < 0, loai = d.thu ? 'người – thú' : 'người – người';
  if (d.thu) them(`${loai} · người ${dn > 0 ? 'hơn ' + dn : dn < 0 ? 'kém ' + -dn : 'ngang'} nấc`, d);
  else {
    them(`${loai} · ${!dn ? 'ngang nấc' : Math.abs(dn) + ' nấc' + (dd ? ', khác đại' : ', cùng đại')}`, d, dao);
    if (!dn) { const ca = d.xa.coChieu, cb = d.xb.coChieu; if (ca !== cb) them('ngang nấc · có công pháp đánh với không có', d, !ca); const v = d.xa.tan_cong - d.xb.tan_cong; if (Math.abs(v) > 0.15) them('ngang nấc · bị động tấn công hơn ≥ 15 %', d, v < 0); const vo = d.xa.vo - d.xb.vo; if (Math.abs(vo) > 0.2) them('ngang nấc · võ kĩ mạnh hơn ≥ 20 %', d, vo < 0); const tr = TRAN_(d.a) - TRAN_(d.b); if (Math.abs(tr) > 0.03) them('ngang nấc · cải mệnh, pháp bảo hơn ≥ 3 %', d, tr < 0); }
  }
  them('P dự đoán ' + ['0–10', '10–25', '25–40', '40–60', '60–75', '75–90', '90–100'][[0.1, 0.25, 0.4, 0.6, 0.75, 0.9, 2].findIndex(x => d.q < x)] + ' %', d);
}
function TRAN_(p) { return p ? Math.log(window.TRAN.hsNpc(p)) : 0; }
const pt = x => (100 * x).toFixed(0).padStart(4); let te = 0;
console.log('\n| Nhóm | Cặp | chien.js % | ATG % | lệch | lệch từng cặp TB |\n|---|---|---|---|---|---|');
Object.keys(nhom).sort().forEach(t => { const [n, a, b, c] = nhom[t], l = Math.abs(a - b) / n; if (n >= 15) te = Math.max(te, l); console.log(`| ${t} | ${n} | ${pt(a / n)} | ${pt(b / n)} | ${(100 * (b - a) / n).toFixed(1)}${n < 15 ? ' (ít cặp)' : ''} | ${(100 * c / n).toFixed(1)} |`); });
console.log(`\nLệch lớn nhất ở nhóm có từ 15 cặp: ${(100 * te).toFixed(1)} điểm · lệch từng cặp trung bình ${(100 * DS.reduce((a, d) => a + Math.abs(d.p - d.q), 0) / DS.length).toFixed(1)} · cặp lệch ≤ 8 điểm: ${pt(DS.filter(d => Math.abs(d.p - d.q) <= 0.08).length / DS.length)} %`);
// máu còn của bên thắng theo |z|
const m = {}; DS.forEach(d => { const k = Math.min(8, Math.floor(Math.abs(d.z))); (m[k] = m[k] || []).push(d.mau); }); console.log('Máu còn của bên thắng theo |logit|: ' + Object.keys(m).map(k => `${k}: ${pt(m[k].reduce((a, b) => a + b) / m[k].length)} %`).join(', '));
// tốc độ
{ const L = P.slice(0, 100), t = process.hrtime.bigint(); let n = 0; for (let k = 0; k < 50; k++) for (let i = 0; i + 1 < L.length; i++) { ATG.p(L[i], L[i + 1]); n++; } console.log(`Tốc độ: ${(Number(process.hrtime.bigint() - t) / 1e3 / n).toFixed(1)} µs một lần tính xác suất`); }
