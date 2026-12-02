// MÔ PHỎNG KHO NÚT + THƯƠNG ĐOÀN + MỎ (không giao diện) — người dùng 2026-12-02. TẤT CẢ SỐ LÀ TẠM (THAM_SO).
// Kiểm: với phân bổ tài nguyên (x08), kho từng nút có đủ hàng không; thương đoàn (hoàng triều / tiêu cục / thương hội / địa phương) chuyển hàng có hiệu quả không; mỏ sinh – cạn ra sao.
// Quy ước đã chốt: vùng tài nguyên (dược, địa bảo, thú) KHÔNG cạn (chỉ sản lượng theo mùa + ngẫu nhiên, có thể về ~0 rồi hồi); MỎ là thực thể sinh ngẫu nhiên trong "vùng khoáng", có trữ lượng, dùng hết 2/3 thì sinh mỏ mới.
// Chạy: node tools/he/x09_mo_phong_kho_thuong_doan.js  → the_gioi/98-mo-phong-kho-thuong-doan.md, the_gioi/du_lieu/mo_phong_kho_ket_qua.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DL = path.join(ROOT, 'the_gioi', 'du_lieu');
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx); const D = ctx.D;
const J = JSON.parse(fs.readFileSync(path.join(DL, 'tai_nguyen_phan_bo.json'), 'utf8')), V = JSON.parse(fs.readFileSync(path.join(DL, 'vung_ban_do.json'), 'utf8'));
const NLI = J.nguyen_lieu, DIEM = J.diem, KHO = J.kho_nut, NUT = D.ban_do.nut, NODE = Object.fromEntries(NUT.map(n => [n.id, n]));
const TENQ = Object.assign({ vung_dem: 'Vùng đệm', vo_chu: 'Vô chủ' }, V.quoc_gia);
const T = {
  thang: 36, khoiDong: 12, hat: [11, 22, 33],
  cau: { T4: 2, T3: 4, T2: 8, T1: 15 }, cauDai: [1, 0.6, 0.3, 0.1, 0.03],           // cầu / tháng / mặt hàng = cau[cấp] × cauDai[dải-1]
  canBang: 1.2,                                                                    // hiệu chỉnh: tổng cung toàn cục mỗi món = 1,2 × tổng cầu → chỉ đo phần "địa lý"
  mua: { moc: [3, 0.8], thuy: [6, 0.8], hoa: [7, 0.8], bang: [12, 0.8] },          // [tháng cao nhất, biên độ]; chỉ dược liệu / địa bảo / phụ liệu
  nhieu: 0.2, kho0: 2, khoMuc: 3, khoTran: 12, hao: 0.03,                          // ±20% mỗi tháng; kho đầu = 2 tháng cầu; mức bổ sung 3 tháng cầu; trần kho 12 tháng cầu; hao vận chuyển 3%
  kmThang: 400, loai: { local: { km: 200, cap: 12 }, trieu: { km: 1200, cap: 60 }, hoi: { km: 900, cap: 40 }, tieu: { km: 1800, cap: 15 } },
  mo: { tuoiDonVi: 250, tuoiMin: 6, tuoiMax: 72, sinhNgau: 0.15, nguong: 2 / 3 }   // tuổi thọ mỏ (tháng, khi chạy đủ công suất) = trữ lượng / 250, kẹp 6–72
};
const TRADE = new Set(['T1', 'T2', 'T3', 'T4']), nodes = NUT.filter(n => TRADE.has(n.tier)), ids = nodes.map(n => n.id), tradable = Object.fromEntries(ids.map(i => [i, 1]));
// ---- khoảng cách đường cạnh ----
const KM = {}; D.ban_do.canh.forEach(e => { (KM[e.a] = KM[e.a] || {})[e.b] = e.km; (KM[e.b] = KM[e.b] || {})[e.a] = e.km; });
const dist = {}; for (const s of ids) { const d = { [s]: 0 }, done = new Set(); for (;;) { let u = null, du = 1e18; for (const i in d) if (!done.has(i) && d[i] < du) { u = i; du = d[i]; } if (u == null) break; done.add(u); for (const v in (KM[u] || {})) { const nd = du + KM[u][v]; if (d[v] == null || nd < d[v]) d[v] = nd; } } dist[s] = d; }
const near = Object.fromEntries(ids.map(i => [i, ids.filter(j => j !== i && dist[i][j] != null).sort((a, b) => dist[i][a] - dist[i][b])]));
// ---- chia sản lượng điểm → nút (bảo toàn) ----
const phanChia = {}; DIEM.forEach(p => { let w = ids.map(i => { const n = NODE[i], d = Math.hypot(n.x - p.x, n.y - p.y); return [i, d < p.pham_vi ? 1 - d / p.pham_vi : 0, d]; }).filter(x => x[1] > 0.05);
  if (!w.length) w = ids.map(i => { const n = NODE[i]; return [i, 0, Math.hypot(n.x - p.x, n.y - p.y)]; }).sort((a, b) => a[2] - b[2]).slice(0, 2).map(x => [x[0], 1 / (x[2] + 1)]);
  const S = w.reduce((s, x) => s + x[1], 0); phanChia[p.id] = w.map(x => [x[0], x[1] / S]); });
// ---- cầu ----
const cau = {}; ids.forEach(i => { cau[i] = {}; (KHO[i].ban || []).forEach(it => { const dai = NLI[it].dai; cau[i][it] = T.cau[NODE[i].tier] * T.cauDai[dai - 1]; }); });
const tongCau = {}; ids.forEach(i => { for (const it in cau[i]) tongCau[it] = (tongCau[it] || 0) + cau[i][it]; });
const mua = (it, t) => { const r = NLI[it]; if (!['duoc_lieu', 'tai_dia_bao', 'phu_lieu'].includes(r.nhom)) return 1; const m = T.mua[r.nguyen_to]; return m ? 1 + m[1] * Math.cos(2 * Math.PI * (t - m[0]) / 12) : 1; };
// ---- hiệu chỉnh K theo món (đầu ra thô trung bình với K=1) ----
const raw = {}; DIEM.forEach(p => { const n0 = p.loai === 'mo' ? (p.quy_mo > 1.2 ? 2 : 1) : 1; p.tai_nguyen.forEach(t => { raw[t.id] = (raw[t.id] || 0) + t.cuong_do * p.quy_mo; }); });
const Kmon = {}, daiMed = {}; for (const it in raw) if (tongCau[it]) Kmon[it] = T.canBang * tongCau[it] / raw[it];
{ const by = {}; for (const it in Kmon) (by[NLI[it].dai] = by[NLI[it].dai] || []).push(Kmon[it]); for (const d in by) { by[d].sort((a, b) => a - b); daiMed[d] = by[d][by[d].length >> 1]; } }
const Kof = it => Kmon[it] != null ? Kmon[it] : (daiMed[NLI[it].dai] || 1);
const khongNguon = Object.keys(tongCau).filter(it => !raw[it]);

function chay(hat, bat) {
  let a = hat; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const s = {}, inc = {}; ids.forEach(i => { s[i] = {}; inc[i] = {}; for (const it in cau[i]) s[i][it] = T.kho0 * cau[i][it]; });
  const mo = {}; DIEM.filter(p => p.loai === 'mo').forEach(p => { const n0 = p.quy_mo > 1.2 ? 2 : 1; mo[p.id] = { p, n0, ds: Array.from({ length: n0 }, () => ({ tru: p.tru_luong / n0, goc: p.tru_luong / n0, sinh: false })), sinh: 0, het: 0, khong: 0, thang: 0 }; });
  const ship = [], M = { cau: {}, dap: {}, thieuTc: 0, tcThang: 0, hoang: 0, bo: 0, loai: { local: [0, 0, 0], trieu: [0, 0, 0], hoi: [0, 0, 0], tieu: [0, 0, 0] }, hao: 0, noi: {}, nutMon: {} };
  const acc = (k, a, b) => { (M.cau[k] = M.cau[k] || 0); M.cau[k] += a; M.dap[k] = (M.dap[k] || 0) + b; };
  for (let t = 1; t <= T.thang; t++) {
    const dem = t > T.khoiDong;
    for (let k = ship.length - 1; k >= 0; k--) if (ship[k].den <= t) { const x = ship[k]; s[x.nut][x.it] = (s[x.nut][x.it] || 0) + x.q; inc[x.nut][x.it] -= x.q + x.hao; ship.splice(k, 1); }
    // sản xuất
    for (const p of DIEM) {
      let ra;
      if (p.loai === 'mo') { const m = mo[p.id]; ra = p.tai_nguyen.map(tn => [tn.id, 0]); m.ds.forEach(d => { if (d.tru <= 0) return; p.tai_nguyen.forEach((tn, j) => { ra[j][1] += tn.cuong_do * Kof(tn.id) * p.quy_mo / m.n0 * (1 - T.nhieu + 2 * T.nhieu * rnd()); }); d.tru -= d.goc / Math.min(T.mo.tuoiMax, Math.max(T.mo.tuoiMin, d.goc * m.n0 / T.mo.tuoiDonVi)); });
        m.thang++; const act = m.ds.filter(d => d.tru > 0); if (!act.length) m.khong++; }
      else ra = p.tai_nguyen.map(tn => [tn.id, tn.cuong_do * p.quy_mo * Kof(tn.id) * mua(tn.id, t) * (1 - T.nhieu + 2 * T.nhieu * rnd())]);
      for (const [it, v] of ra) for (const [n, w] of phanChia[p.id]) { const q = v * w, cap = Math.max(30, T.khoTran * (cau[n][it] || 0)); const cur = (s[n][it] || 0) + q; if (cur > cap) { M.hoang += cur - cap; s[n][it] = cap; } else s[n][it] = cur; }
    }
    // tiêu thụ
    for (const n of ids) for (const it in cau[n]) { const d = cau[n][it], x = Math.min(s[n][it] || 0, d); s[n][it] = (s[n][it] || 0) - x;
      if (dem) { acc('tong', d, x); acc('cap:' + NODE[n].tier, d, x); acc('qg:' + NODE[n].quoc_gia, d, x); acc('dai:' + NLI[it].dai, d, x); const k = n + '|' + it; (M.nutMon[k] = M.nutMon[k] || [0, 0, 0])[0] += d; M.nutMon[k][1] += x; M.nutMon[k][2] += x < d - 1e-9 ? 1 : 0; M.tcThang++; if (x < d - 1e-9) M.thieuTc++; } }
    // thương đoàn
    if (bat) for (const it in tongCau) {
      const dai = NLI[it].dai, def = [], sup = [];
      for (const n of ids) { const d = cau[n][it] || 0, st = s[n][it] || 0, ic = inc[n][it] || 0; if (d > 0 && st + ic < T.kho0 * d) def.push({ n, need: T.khoMuc * d - st - ic, r: (st + ic) / d }); const keep = T.khoMuc * d, av = st - keep; if (av > 0.5) sup.push(n); }
      def.sort((x, y) => x.r - y.r);
      for (const dfi of def) { let need = dfi.need; const dn = NODE[dfi.n];
        for (const sn of near[dfi.n]) { if (need <= 0.05) break; if (!sup.includes(sn)) continue; const st = s[sn][it] || 0, av = st - T.khoMuc * (cau[sn][it] || 0); if (av <= 0.5) continue; const km = dist[dfi.n][sn], sNode = NODE[sn]; if (km > T.loai.tieu.km) break;
          let lo = null; const top = x => x === 'T1' || x === 'T2', mid = x => top(x) || x === 'T3';
          if (km <= T.loai.local.km) lo = 'local'; else if (dn.quoc_gia === sNode.quoc_gia && (top(dn.tier) || top(sNode.tier)) && km <= T.loai.trieu.km) lo = 'trieu'; else if (km <= T.loai.hoi.km && (mid(dn.tier) || mid(sNode.tier))) lo = 'hoi'; else if (dai >= 3 && km <= T.loai.tieu.km) lo = 'tieu'; if (!lo) continue;
          const q = Math.min(need, av, T.loai[lo].cap); if (q < 0.05) continue; const hao = q * T.hao, den = t + Math.max(1, Math.ceil(km / T.kmThang));
          s[sn][it] -= q; inc[dfi.n][it] = (inc[dfi.n][it] || 0) + q; ship.push({ nut: dfi.n, it, q: q - hao, hao, den }); need -= q; M.hao += hao; if (dem) { M.loai[lo][0]++; M.loai[lo][1] += q; M.loai[lo][2] += q * km; } } }
    }
    // mỏ: sinh mới
    for (const id in mo) { const m = mo[id], p = m.p; m.ds.forEach(d => { if (!d.sinh && d.tru <= d.goc * (1 - T.mo.nguong)) { d.sinh = true; m.ds.push({ tru: p.tru_luong / m.n0 * (0.6 + 0.6 * rnd()), goc: 0, sinh: false }); m.ds[m.ds.length - 1].goc = m.ds[m.ds.length - 1].tru; m.sinh++; } });
      const nAct = m.ds.filter(d => d.tru > 0).length; if (nAct === 0 && rnd() < T.mo.sinhNgau) { const r = p.tru_luong / m.n0 * (0.6 + 0.6 * rnd()); m.ds.push({ tru: r, goc: r, sinh: false }); m.sinh++; }
      const before = m.ds.length; m.ds = m.ds.filter(d => d.tru > 0 || !d.sinh ? d.tru > 0 : false); m.het += before - m.ds.length; }
  }
  M.mo = { diem: Object.keys(mo).length, sinh: Object.values(mo).reduce((s, m) => s + m.sinh, 0), het: Object.values(mo).reduce((s, m) => s + m.het, 0), tlKhong: Object.values(mo).reduce((s, m) => s + m.khong, 0) / Object.values(mo).reduce((s, m) => s + m.thang, 0) };
  return M;
}
// (định nghĩa dùng chung)
const avg = (L, f) => L.reduce((s, m) => s + f(m), 0) / L.length, fill = (L, k) => avg(L, m => (m.dap[k] || 0) / Math.max(1e-9, m.cau[k] || 1e-9));
const goc = JSON.stringify({ l: T.loai, k: T.kmThang });
const KB = [['Cơ sở (như mô tả)', null], ['Thương hội đi tới 1800 km', l => { l.hoi.km = 1800; }], ['Sức chở ×3', l => { for (const k in l) l[k].cap *= 3; }], ['Hội 1800 km + sức chở ×3', l => { l.hoi.km = 1800; for (const k in l) l[k].cap *= 3; }], ['Hội 1800 km + sức chở ×3 + tốc 600 km/tháng', l => { l.hoi.km = 1800; for (const k in l) l[k].cap *= 3; T.kmThang = 600; }]];
const kbKQ = KB.map(([ten, f]) => { const g = JSON.parse(goc); T.loai = g.l; T.kmThang = g.k; if (f) f(T.loai); const r = T.hat.map(h => chay(h, true)); T.loai = g.l; T.kmThang = g.k; return [ten, fill(r, 'tong'), avg(r, m => m.thieuTc / m.tcThang), avg(r, m => m.hoang)]; });
{ const g = JSON.parse(goc); T.loai = g.l; T.kmThang = g.k; }
const KQ = { co: [], khong: [] }; T.hat.forEach(h => { KQ.co.push(chay(h, true)); KQ.khong.push(chay(h, false)); });
const pc = x => (x * 100).toFixed(1) + '%', n1 = x => Math.round(x * 10) / 10;
const keys = Object.keys(KQ.co[0].cau).sort(), row = (k, ten) => `| ${ten} | ${pc(fill(KQ.khong, k))} | ${pc(fill(KQ.co, k))} |`;
const tenK = k => k === 'tong' ? '**Tổng**' : k.startsWith('cap:') ? 'Cấp ' + k.slice(4) : k.startsWith('qg:') ? 'Quốc gia ' + (TENQ[k.slice(3)] || k.slice(3)) : 'Dải ' + k.slice(4);
const bang = keys.map(k => row(k, tenK(k)));
const thieuTc = L => avg(L, m => m.thieuTc / m.tcThang);
const loaiTen = { local: 'Địa phương (≤200 km)', trieu: 'Hoàng triều (cùng nước, từ/đến T1–T2, ≤1200)', hoi: 'Thương hội (≤900, có thành/trấn)', tieu: 'Tiêu cục (dải ≥3, ≤1800)' };
const lo = Object.keys(T.loai).map(k => `| ${loaiTen[k]} | ${n1(avg(KQ.co, m => m.loai[k][0]))} | ${n1(avg(KQ.co, m => m.loai[k][1]))} | ${n1(avg(KQ.co, m => m.loai[k][1] ? m.loai[k][2] / m.loai[k][1] : 0))} |`);
// mặt hàng / nút kém nhất (có thương đoàn, hạt đầu)
const nm = Object.entries(KQ.co[0].nutMon).map(([k, v]) => ({ k, f: v[1] / v[0], c: v[0] })).filter(x => x.f < 0.3);
const byNode = {}; nm.forEach(x => { const [n, it] = x.k.split('|'); (byNode[n] = byNode[n] || []).push(it); });
const kem = Object.entries(byNode).sort((a, b) => b[1].length - a[1].length).slice(0, 12).map(([n, l]) => `${NODE[n].ten} (${NODE[n].tier}, ${TENQ[NODE[n].quoc_gia]}): ${l.length} món — ${l.slice(0, 4).map(i => NLI[i].ten).join(', ')}`);
const prodNodes = {}; DIEM.forEach(p => p.tai_nguyen.forEach(tn => phanChia[p.id].forEach(([n, w]) => { if (w > 0.15) (prodNodes[tn.id] = prodNodes[tn.id] || new Set()).add(n); })));
const bk = { '≤200 km': 0, '200–900 km': 0, '900–1800 km': 0, '>1800 km hoặc không có': 0 }; nm.forEach(x => { const [n, it] = x.k.split('|'); let d = 1e9; (prodNodes[it] || []).forEach(q => { if (dist[n][q] != null && dist[n][q] < d) d = dist[n][q]; }); bk[d <= 200 ? '≤200 km' : d <= 900 ? '200–900 km' : d <= 1800 ? '900–1800 km' : '>1800 km hoặc không có']++; });
const nCap = {}; Object.keys(KQ.co[0].nutMon).forEach(k => { const n = k.split('|')[0]; nCap[NODE[n].tier] = (nCap[NODE[n].tier] || 0) + 1; }); const tongNM = Object.keys(KQ.co[0].nutMon).length, nmKem = nm.length;
const tongC = Object.values(tongCau).reduce((s, x) => s + x, 0); console.log('tổng cầu/tháng', Math.round(tongC), '→ 36 tháng', Math.round(tongC * 36), 'món có cầu', Object.keys(tongCau).length);
const out = { tham_so: T, hat: T.hat, fill_khong: Object.fromEntries(keys.map(k => [k, fill(KQ.khong, k)])), fill_co: Object.fromEntries(keys.map(k => [k, fill(KQ.co, k)])), thieu_cap_nut_mon: { khong: thieuTc(KQ.khong), co: thieuTc(KQ.co) }, thuong_doan: lo, hoang_tb: avg(KQ.co, m => m.hoang), mo: KQ.co[0].mo, khong_nguon: khongNguon, nut_mon_kem_co: nmKem, tong_nut_mon: tongNM };
fs.writeFileSync(path.join(DL, 'mo_phong_kho_ket_qua.json'), JSON.stringify(out, null, 1) + '\n');
const L = ['# Mô phỏng kho nút + thương đoàn + mỏ (chạy thử, không giao diện) — 2026-12-02', '',
  '> **[KẾT QUẢ CHẠY THỬ; SỐ TẠM; chưa nối game]** Sinh bởi `tools/he/x09_mo_phong_kho_thuong_doan.js` trên phân bổ của `x08` (the_gioi/97). ' + T.thang + ' tháng, bỏ ' + T.khoiDong + ' tháng khởi động khi đo, 3 hạt (' + T.hat.join(', ') + '), so **không thương đoàn** với **có thương đoàn**.', '',
  '## 1. Mô hình', '- **Cung**: mỗi điểm sinh `cường_độ × quy_mô × K_món × mùa × ngẫu nhiên(±20%)` / tháng, chia cho các nút trong phạm vi theo (1 − d/phạm vi) (bảo toàn; điểm không có nút trong phạm vi thì chia cho 2 nút gần nhất). Mùa chỉ áp dụng cho dược liệu / địa bảo / phụ liệu hệ mộc (cao tháng 3), thủy (6), hỏa (7), băng (12). **Vùng không cạn**: sản lượng chỉ lên xuống theo mùa / ngẫu nhiên.',
  '- **Mỏ**: sinh trong "vùng khoáng" (điểm loại mỏ của x08), có trữ lượng; dùng hết 2/3 thì sinh mỏ mới; hết trữ lượng thì nghỉ; vùng khoáng hết mỏ có 15% / tháng sinh mỏ mới (khoáng mạch lộ ra).',
  '- **Cầu**: mỗi nút tiêu thụ các món nó **bán** (x08): `cầu cấp (T4 2, T3 4, T2 8, T1 15) × hệ số dải (1; 0,6; 0,3; 0,1; 0,03)` / tháng. Kho đầu = 2 tháng cầu; trần kho 12 tháng cầu (dư bỏ).',
  '- **Hiệu chỉnh**: K từng món đặt sao cho **tổng cung toàn cục = ' + T.canBang + ' × tổng cầu** → bài kiểm chỉ đo **phần địa lý** (hàng có nằm đúng chỗ cần và vận chuyển đến kịp không), không đo tổng lượng.',
  '- **Thương đoàn** (gộp, không từng người): nút có kho < 2 tháng cầu đặt hàng đến mức 3 tháng cầu từ nút thừa gần nhất (> 3 tháng cầu + 0,5); vận tốc 400 km / tháng (tối thiểu 1 tháng); hao 3%. 4 loại theo thứ tự ưu tiên: địa phương (≤ 200 km, cap 12) → hoàng triều (cùng nước, một đầu T1 / T2, ≤ 1200, cap 60) → thương hội (≤ 900, một đầu T1–T3, cap 40) → tiêu cục (dải ≥ 3, ≤ 1800, cap 15). Nút cấm địa / hắc thị / vùng yêu thú không tham gia.', '',
  '## 2. Kết quả — tỉ lệ đáp ứng cầu (tháng ' + (T.khoiDong + 1) + '–' + T.thang + ', trung bình 3 hạt)', '| Nhóm | Không thương đoàn | Có thương đoàn |', '|---|---|---|', ...bang, '',
  `- Tỉ lệ (nút, món, tháng) bị **thiếu hàng**: không thương đoàn **${pc(thieuTc(KQ.khong))}** → có thương đoàn **${pc(thieuTc(KQ.co))}**.`,
  `- Số cặp (nút, món) đáp ứng < 30% (hạt đầu, có thương đoàn): **${nmKem} / ${tongNM}** (${pc(nmKem / tongNM)}).`, `- Lượng hàng bỏ do trần kho (tb mỗi chuỗi 36 tháng): ${n1(out.hoang_tb)} đơn vị.`, '- Món có cầu nhưng **không có nguồn** (không điểm nào sinh): ' + (khongNguon.length ? khongNguon.map(i => NLI[i].ten).join(', ') : 'không có') + '.', '',
  '### Thương đoàn (có thương đoàn, tb mỗi chuỗi trong 24 tháng đo)', '| Loại | Số chuyến | Hàng chuyển | Km TB / chuyến |', '|---|---|---|---|', ...lo, '',
  '### Cặp (nút, món) đáp ứng < 30%: khoảng cách tới nút sản xuất gần nhất', ...Object.entries(bk).map(([k, v]) => `- ${k}: ${v}`), '',
  '### Nút kém nhất (hạt đầu, có thương đoàn)', ...(kem.length ? kem.map(x => '- ' + x) : ['- không có']), '',
  '### Độ nhạy (có thương đoàn, tổng 3 hạt)', '| Kịch bản | Đáp ứng | Thiếu (nút,món,tháng) | Hàng bỏ |', '|---|---|---|---|', ...kbKQ.map(r => `| ${r[0]} | ${pc(r[1])} | ${pc(r[2])} | ${Math.round(r[3])} |`), '',
  '## 3. Mỏ (hạt đầu, 36 tháng)', `- ${out.mo.diem} vùng khoáng; mỏ mới sinh: **${out.mo.sinh}**; mỏ hết trữ lượng: **${out.mo.het}**; tỉ lệ vùng-tháng không có mỏ nào hoạt động: **${pc(out.mo.tlKhong)}**.`, '',
  '## 4. Đánh giá',
  [
  `1. **Thương đoàn là bắt buộc, không phải phụ.** Không thương đoàn chỉ đáp ứng ${pc(fill(KQ.khong, 'tong'))} cầu (thành lớn T1 chỉ ${pc(fill(KQ.khong, 'cap:T1'))}, vì nơi sinh hàng là vùng hoang, nơi tiêu thụ là thành); có thương đoàn lên ${pc(fill(KQ.co, 'tong'))} (T1 ${pc(fill(KQ.co, 'cap:T1'))}). Nhiều thế lực đang sống nhờ chợ ⇒ khớp ý đồ "tài nguyên di chuyển giữa các khu vực".`,
  `2. **Giới hạn chính là tầm với và tốc độ, không phải sức chở.** Tăng sức chở ×3 gần như không đổi (${pc(kbKQ[2][1])}); cho thương hội đi tới 1800 km lên ${pc(kbKQ[1][1])}; thêm tốc 600 km / tháng lên ${pc(kbKQ[4][1])}. Phần lớn cặp (nút, món) còn thiếu có nút sản xuất gần nhất ở 900–1800 km ⇒ cần **chuyển tiếp qua thành trung gian** (hàng đi nhiều chặng, mỗi chặng ≤ 900 km) hơn là tăng số xe.`,
  `3. **Nửa lượng cung bị bỏ phí (~${pc(out.hoang_tb / (T.canBang * tongC * T.thang))}) vì lệch địa lý**: hàng dồn ở nút sản xuất không có cầu (làng hoang, khu mỏ) và kho tràn. Cần (a) **cầu nội địa** cho món nút tự sản (dân dùng, chế biến) và (b) **thu mua / xưởng chế biến** tại nút sản xuất (đan dược, rèn) để hàng hóa có đầu ra — hợp với ý đồ cơ sở của thế lực (đồn điền, xưởng).`,
  `4. **Phân bổ ban đầu cần phủ đều**: lần đầu món phổ thông chỉ có 7–10 điểm rải ngẫu nhiên, nhiều nước trắng (đáp ứng 67%); sau khi thêm **phủ mọi quốc gia + giãn cách** lên 77% (x08). Món ít gặp (dải 3+) vẫn nên tập trung để có nhu cầu đi buôn.`,
  `5. **Mỏ**: ${out.mo.diem} vùng khoáng, ${out.mo.sinh} mỏ mới / ${out.mo.het} mỏ cạn trong 36 tháng (~${n1(out.mo.sinh / out.mo.diem)} mỏ mới mỗi vùng); luôn có mỏ hoạt động (tỉ lệ rỗng ${pc(out.mo.tlKhong)}). Nhịp sinh phụ thuộc tuổi thọ tạm (trữ lượng / 250, 6–72 tháng) — chưa có số thật; muốn nhịp chậm thì tăng tuổi thọ hoặc hạ xác suất. Vùng dược / thú không cạn, chỉ dao động mùa, đúng quy ước.`,
  '6. **Chưa mô phỏng**: thị phần thế lực + nhân lực (công thức thu nhập), phẩm chất theo cường độ, giá / khan hiếm, cướp / thuế đường, đồn điền, chợ quan hệ giữa thế lực với phân đà. Thương đoàn công thức (nguồn → đích, sức chở, tốc, hao) dùng lại được cho **vận chuyển nội bộ thế lực (phân đà → tổng đà)**: chỉ đổi nguồn / đích là các nút của thế lực và bỏ phí.',
  '',
  '**Đề xuất bước sau (cần duyệt)**: (1) thêm chuyển tiếp qua thành trung gian + cầu nội địa nút sản xuất, chạy lại; (2) công thức thu nhập theo thế lực (the_gioi/97 đề xuất); (3) phẩm chất; (4) nối vào `kinh_te.js` / thời gian theo tháng.'
  ].join('\n'),
  ''];
fs.writeFileSync(path.join(ROOT, 'the_gioi', '98-mo-phong-kho-thuong-doan.md'), L.join('\n'));
console.log('đáp ứng KHÔNG / CÓ thương đoàn'); keys.forEach(k => console.log(' ', tenK(k).padEnd(26), pc(fill(KQ.khong, k)), '→', pc(fill(KQ.co, k))));
console.log('thiếu (nút,món,tháng):', pc(thieuTc(KQ.khong)), '→', pc(thieuTc(KQ.co)), '| cặp <30%:', nmKem + '/' + tongNM, '| bỏ:', n1(out.hoang_tb)); console.log(lo.join('\n')); console.log('mỏ', JSON.stringify(out.mo), '| không nguồn:', khongNguon.length); console.log(kem.join('\n'));
