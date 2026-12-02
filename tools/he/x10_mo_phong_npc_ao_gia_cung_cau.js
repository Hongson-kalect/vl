// MÔ PHỎNG NPC ẢO TIÊU THỤ + GIÁ CUNG–CẦU + PHẨM CHẤT (người dùng 2026-12-02). SỐ LÀ TẠM. Mở rộng x09 (kho nút, thương đoàn, mỏ).
// Mới: (1) mỗi nút có DÂN ẢO (số theo cấp, 3 tầng giàu: nghèo/trung/giàu) tiêu thụ món theo cường độ tiêu thụ × phẩm chất; (2) PHẨM CHẤT 3 bậc (thấp/trung/cao) theo vị trí trong vùng (lõi, cường độ) → nút yếu / rìa chủ yếu phẩm thấp;
// (3) GIÁ = chỉ số cung–cầu theo độ phủ kho (kho / cầu) × hệ số phẩm; (4) THƯƠNG ĐOÀN chạy theo cầu: sức chở theo cường độ cầu, chuyển khi chênh giá > phí đường; (5) cầu nội địa (dân dùng món nút tự sản).
// Chạy: node tools/he/x10_mo_phong_npc_ao_gia_cung_cau.js → the_gioi/99-mo-phong-npc-ao-gia-cung-cau.md, the_gioi/du_lieu/mo_phong_npc_ao_ket_qua.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DL = path.join(ROOT, 'the_gioi', 'du_lieu');
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx); const D = ctx.D;
const J = JSON.parse(fs.readFileSync(path.join(DL, 'tai_nguyen_phan_bo.json'), 'utf8')), V = JSON.parse(fs.readFileSync(path.join(DL, 'vung_ban_do.json'), 'utf8'));
const NLI = J.nguyen_lieu, DIEM = J.diem, KHO = J.kho_nut, NUT = D.ban_do.nut, NODE = Object.fromEntries(NUT.map(n => [n.id, n]));
const TENQ = Object.assign({ vung_dem: 'Vùng đệm', vo_chu: 'Vô chủ' }, V.quoc_gia), PHAM = ['thấp', 'trung', 'cao'];
const T = {
  thang: 36, khoiDong: 12, hat: [11, 22, 33],
  dan: { T4: 30, T3: 120, T2: 400, T1: 1200 },                                      // số dân ảo trung bình theo cấp nút (±30%)
  giau: { T4: [0.8, 0.2, 0], T3: [0.6, 0.35, 0.05], T2: [0.4, 0.45, 0.15], T1: [0.25, 0.45, 0.3] },   // tỉ lệ nghèo / trung / giàu
  mG: [[1, 0, 0], [0.4, 0.6, 0], [0.1, 0.3, 0.6]],                                  // tầng giàu → tỉ lệ cầu theo phẩm (thấp, trung, cao)
  r0: 0.07, cauDai: [1, 0.6, 0.3, 0.1, 0.03], noiDia: 0.4,                           // cầu / người / tháng (món dải 1); hệ số theo dải; cầu nội địa = 0,4 × cầu thường
  canBang: 1.2, mua: { moc: [3, 0.8], thuy: [6, 0.8], hoa: [7, 0.8], bang: [12, 0.8] }, nhieu: 0.2,
  kho0: 2, khoMuc: 3, khoTran: 12, hao: 0.03, kmThang: 400,
  loai: { local: { km: 200, cap: 12 }, trieu: { km: 1200, cap: 60 }, hoi: { km: 900, cap: 40 }, tieu: { km: 1800, cap: 15 } },
  heGia: [1, 2.2, 5], beta: 0.6, giaMin: 0.5, giaMax: 4, mem: 0.5, phiKm: 0.0004, tai: 10, // hệ số giá theo phẩm; độ nhạy giá theo độ phủ kho; làm mượt; phí đường (phần giá / km); tải mỗi chuyến
  mo: { tuoiDonVi: 250, tuoiMin: 6, tuoiMax: 72, sinhNgau: 0.15, nguong: 2 / 3 }
};
const TRADE = new Set(['T1', 'T2', 'T3', 'T4']), nodes = NUT.filter(n => TRADE.has(n.tier)), ids = nodes.map(n => n.id);
// ---- khoảng cách ----
const KM = {}; D.ban_do.canh.forEach(e => { (KM[e.a] = KM[e.a] || {})[e.b] = e.km; (KM[e.b] = KM[e.b] || {})[e.a] = e.km; });
const dist = {}; for (const s of ids) { const d = { [s]: 0 }, done = new Set(); for (;;) { let u = null, du = 1e18; for (const i in d) if (!done.has(i) && d[i] < du) { u = i; du = d[i]; } if (u == null) break; done.add(u); for (const v in (KM[u] || {})) { const nd = du + KM[u][v]; if (d[v] == null || nd < d[v]) d[v] = nd; } } dist[s] = d; }
const near = Object.fromEntries(ids.map(i => [i, ids.filter(j => j !== i && dist[i][j] != null).sort((a, b) => dist[i][a] - dist[i][b])]));
// ---- dân ảo (hạt cố định riêng) ----
let ps = 7; const prnd = () => { ps |= 0; ps = ps + 0x6D2B79F5 | 0; let t = Math.imul(ps ^ ps >>> 15, 1 | ps); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const dan = {}; ids.forEach(i => { dan[i] = Math.round(T.dan[NODE[i].tier] * (0.7 + 0.6 * prnd())); });
// ---- chia sản lượng điểm → nút (bảo toàn) + f (độ gần lõi) ----
const chia = {}; DIEM.forEach(p => { let w = ids.map(i => { const n = NODE[i], d = Math.hypot(n.x - p.x, n.y - p.y); return [i, d < p.pham_vi ? 1 - d / p.pham_vi : 0, d]; }).filter(x => x[1] > 0.05);
  if (!w.length) w = ids.map(i => { const n = NODE[i]; return [i, 0, Math.hypot(n.x - p.x, n.y - p.y)]; }).sort((a, b) => a[2] - b[2]).slice(0, 2).map(x => [x[0], 1 / (x[2] + 1), x[2]]);
  const S = w.reduce((s, x) => s + x[1], 0); chia[p.id] = w.map(x => [x[0], x[1] / S, w.length && x[1] > 0 && x[1] <= 1 ? Math.min(1, x[1]) : 0.1]); });
// món nút tự sản (cầu nội địa)
const loc = Object.fromEntries(ids.map(i => [i, new Set()])); DIEM.forEach(p => p.tai_nguyen.forEach(tn => chia[p.id].forEach(([n, , f]) => { if (f >= 0.3 && loc[n]) loc[n].add(tn.id); })));
function cauNut(noiDia) { const c = {}; ids.forEach(i => { c[i] = {}; const tier = NODE[i].tier, mix = [0, 0, 0]; T.giau[tier].forEach((sh, k) => T.mG[k].forEach((m, g) => mix[g] += sh * m));
  const add = (it, hs) => { const base = dan[i] * T.r0 * T.cauDai[NLI[it].dai - 1] * hs; c[i][it] = c[i][it] ? c[i][it].map((x, g) => Math.max(x, base * mix[g])) : mix.map(m => base * m); };
  (KHO[i].ban || []).forEach(it => add(it, 1)); if (noiDia) loc[i].forEach(it => { if (!c[i][it] && NLI[it].nhom !== 'yeu_thu') add(it, T.noiDia); }); }); return c; }
const mua = (it, t) => { const r = NLI[it]; if (!['duoc_lieu', 'tai_dia_bao', 'phu_lieu'].includes(r.nhom)) return 1; const m = T.mua[r.nguyen_to]; return m ? 1 + m[1] * Math.cos(2 * Math.PI * (t - m[0]) / 12) : 1; };
const sum3 = a => a[0] + a[1] + a[2];
function chuan(cau) { const tong = {}; ids.forEach(i => { for (const it in cau[i]) tong[it] = (tong[it] || 0) + sum3(cau[i][it]); }); const raw = {}; DIEM.forEach(p => p.tai_nguyen.forEach(t => { raw[t.id] = (raw[t.id] || 0) + t.cuong_do * p.quy_mo; }));
  const K = {}, by = {}; for (const it in raw) if (tong[it]) { K[it] = T.canBang * tong[it] / raw[it]; (by[NLI[it].dai] = by[NLI[it].dai] || []).push(K[it]); } const med = {}; for (const d in by) { by[d].sort((a, b) => a - b); med[d] = by[d][by[d].length >> 1]; }
  return { tong, Kof: it => K[it] != null ? K[it] : (med[NLI[it].dai] || 1) }; }
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

function chay(hat, cfg) {
  const cau = cauNut(cfg.noiDia), { tong, Kof } = chuan(cau);
  let a = hat; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const s = {}, inc = {}, gia = {}; ids.forEach(i => { s[i] = {}; inc[i] = {}; gia[i] = {}; for (const it in cau[i]) { s[i][it] = cau[i][it].map(x => T.kho0 * x); inc[i][it] = [0, 0, 0]; gia[i][it] = [1, 1, 1]; } });
  const mo = {}; DIEM.filter(p => p.loai === 'mo').forEach(p => { const n0 = p.quy_mo > 1.2 ? 2 : 1; mo[p.id] = { p, n0, ds: Array.from({ length: n0 }, () => ({ tru: p.tru_luong / n0, goc: p.tru_luong / n0, sinh: false })), sinh: 0, het: 0 }; });
  const ship = [], M = { cau: {}, dap: {}, thay: {}, hoang: 0, cung: [0, 0, 0], cauG: [0, 0, 0], loai: { local: [0, 0, 0, 0], trieu: [0, 0, 0, 0], hoi: [0, 0, 0, 0], tieu: [0, 0, 0, 0] }, kho: {}, gia: {}, giaDat: 0, giaRe: 0, giaN: 0, rv: [] };
  const acc = (k, a, b, g) => { const q = k + (g == null ? '' : '#' + g); M.cau[q] = (M.cau[q] || 0) + a; M.dap[q] = (M.dap[q] || 0) + b; };
  for (let t = 1; t <= T.thang; t++) {
    const dem = t > T.khoiDong;
    for (let k = ship.length - 1; k >= 0; k--) if (ship[k].den <= t) { const x = ship[k]; s[x.nut][x.it][x.g] += x.q; inc[x.nut][x.it][x.g] -= x.q + x.hao; ship.splice(k, 1); }
    // sản xuất (theo phẩm)
    for (const p of DIEM) {
      let ra;
      if (p.loai === 'mo') { const m = mo[p.id]; ra = p.tai_nguyen.map(tn => [tn.id, 0, tn.cuong_do]); m.ds.forEach(d => { if (d.tru <= 0) return; p.tai_nguyen.forEach((tn, j) => { ra[j][1] += tn.cuong_do * Kof(tn.id) * p.quy_mo / m.n0 * (1 - T.nhieu + 2 * T.nhieu * rnd()); }); d.tru -= d.goc / clamp(d.goc * m.n0 / T.mo.tuoiDonVi, T.mo.tuoiMin, T.mo.tuoiMax); }); }
      else ra = p.tai_nguyen.map(tn => [tn.id, tn.cuong_do * p.quy_mo * Kof(tn.id) * mua(tn.id, t) * (1 - T.nhieu + 2 * T.nhieu * rnd()), tn.cuong_do]);
      for (const [it, v, cd] of ra) for (const [n, w, f] of chia[p.id]) { const q = v * w, x = clamp(f * (0.3 + 0.4 * Math.min(1, cd)), 0, 1), mix = [(1 - x) * (1 - x), 2 * x * (1 - x), x * x]; if (!s[n][it]) { s[n][it] = [0, 0, 0]; inc[n][it] = [0, 0, 0]; gia[n][it] = [1, 1, 1]; cau[n][it] = [0, 0, 0]; }
        for (let g = 0; g < 3; g++) { const add = q * mix[g], cap = Math.max(15, T.khoTran * cau[n][it][g]), cur = s[n][it][g] + add; if (dem) M.cung[g] += add; if (cur > cap) { M.hoang += cur - cap; s[n][it][g] = cap; } else s[n][it][g] = cur; } }
    }
    // giá (chỉ số cung–cầu theo độ phủ kho từng phẩm)
    for (const n of ids) for (const it in cau[n]) for (let g = 0; g < 3; g++) { const d = cau[n][it][g]; if (d <= 0) continue; const cover = (s[n][it][g] + inc[n][it][g]) / d, tg = clamp(Math.pow(T.khoMuc / Math.max(cover, 0.1), T.beta), T.giaMin, T.giaMax); gia[n][it][g] = T.mem * gia[n][it][g] + (1 - T.mem) * tg; }
    // tiêu thụ (phẩm g dùng kho phẩm g trước, thiếu thì dùng phẩm cao hơn)
    for (const n of ids) { const tier = NODE[n].tier; for (const it in cau[n]) { for (let g = 0; g < 3; g++) { const d = cau[n][it][g]; if (d <= 0) continue; let need = d, got = 0, up = 0;
        for (let h = g; h < 3 && need > 1e-9; h++) { const x = Math.min(s[n][it][h], need); s[n][it][h] -= x; need -= x; got += x; if (h > g) up += x; }
        if (dem) { acc('tong', d, got); acc('cap:' + tier, d, got); acc('cap:' + tier, 0, 0, g); acc('p', d, got, g); acc('cg:' + tier, d, got, g); acc('qg:' + NODE[n].quoc_gia, d, got); acc('dai:' + NLI[it].dai, d, got); M.thay['cg:' + tier + '#' + g] = (M.thay['cg:' + tier + '#' + g] || 0) + up; M.cauG[g] += d;
          const gi = gia[n][it][g]; M.giaN++; if (gi > 2) M.giaDat++; if (gi < 0.7) M.giaRe++; const kk = 'cap:' + tier; (M.gia[kk] = M.gia[kk] || [0, 0]); M.gia[kk][0] += gi * d * T.heGia[g]; M.gia[kk][1] += d; const k2 = 'qg:' + NODE[n].quoc_gia; (M.gia[k2] = M.gia[k2] || [0, 0]); M.gia[k2][0] += gi * d; M.gia[k2][1] += d; } } } }
    if (dem) for (const n of ids) { const tier = NODE[n].tier; for (const it in s[n]) for (let g = 0; g < 3; g++) { M.kho[tier + '#' + g] = (M.kho[tier + '#' + g] || 0) + s[n][it][g]; } }
    // thương đoàn theo cầu / giá
    if (cfg.thuong) for (const it in tong) for (let g = 0; g < 3; g++) {
      const dai = NLI[it].dai, def = [], sup = [];
      for (const n of ids) { const c = cau[n][it]; const d = c ? c[g] : 0, st = s[n][it] ? s[n][it][g] : 0, ic = inc[n][it] ? inc[n][it][g] : 0; if (d > 0 && st + ic < T.kho0 * d) def.push({ n, need: T.khoMuc * d - st - ic, d, p: gia[n][it][g] }); if (st - T.khoMuc * d > 0.5) sup.push(n); }
      if (cfg.gia) def.sort((x, y) => y.p - x.p); else def.sort((x, y) => (s[x.n][it][g] + inc[x.n][it][g]) / x.d - (s[y.n][it][g] + inc[y.n][it][g]) / y.d);
      const sset = new Set(sup);
      for (const df of def) { let need = df.need; const dn = NODE[df.n];
        for (const sn of near[df.n]) { if (need <= 0.05) break; if (!sset.has(sn)) continue; const cs = cau[sn][it] ? cau[sn][it][g] : 0, av = s[sn][it][g] - T.khoMuc * cs; if (av <= 0.5) continue; const km = dist[df.n][sn], sN = NODE[sn]; if (km > T.loai.tieu.km) break;
          if (cfg.gia) { const ps = cs > 0 ? gia[sn][it][g] : T.giaMin; if (df.p < ps * (1 + T.phiKm * km)) continue; }
          let lo = null; const top = x => x === 'T1' || x === 'T2', mid = x => top(x) || x === 'T3';
          if (km <= T.loai.local.km) lo = 'local'; else if (dn.quoc_gia === sN.quoc_gia && (top(dn.tier) || top(sN.tier)) && km <= T.loai.trieu.km) lo = 'trieu'; else if (km <= T.loai.hoi.km && (mid(dn.tier) || mid(sN.tier))) lo = 'hoi'; else if (dai >= 3 && km <= T.loai.tieu.km) lo = 'tieu'; if (!lo) continue;
          const capN = T.loai[lo].cap * (cfg.capCau ? clamp(Math.sqrt(df.d / 2), 1, 6) : 1), q = Math.min(need, av, capN); if (q < 0.05) continue; const hao = q * T.hao, den = t + Math.max(1, Math.ceil(km / T.kmThang));
          s[sn][it][g] -= q; inc[df.n][it][g] += q; ship.push({ nut: df.n, it, g, q: q - hao, hao, den }); need -= q; if (dem) { const L = M.loai[lo]; L[0] += Math.ceil(q / T.tai); L[1] += q; L[2] += q * km; L[3] += g >= 1 ? q : 0; } } }
    }
    // mỏ: sinh mới / nghỉ
    for (const id in mo) { const m = mo[id], p = m.p; m.ds.forEach(d => { if (!d.sinh && d.tru <= d.goc * (1 - T.mo.nguong)) { d.sinh = true; const r = p.tru_luong / m.n0 * (0.6 + 0.6 * rnd()); m.ds.push({ tru: r, goc: r, sinh: false }); m.sinh++; } });
      if (!m.ds.some(d => d.tru > 0) && rnd() < T.mo.sinhNgau) { const r = p.tru_luong / m.n0 * (0.6 + 0.6 * rnd()); m.ds.push({ tru: r, goc: r, sinh: false }); m.sinh++; }
      const before = m.ds.length; m.ds = m.ds.filter(d => d.tru > 0); m.het += before - m.ds.length; }
  }
  M.mo = { sinh: Object.values(mo).reduce((x, m) => x + m.sinh, 0), het: Object.values(mo).reduce((x, m) => x + m.het, 0) };
  return M;
}
const KB = [['S0 · Không thương đoàn', { thuong: false }], ['S1 · Thương đoàn theo thiếu hàng', { thuong: true }], ['S2 · Theo cầu + giá (chênh giá > phí đường, sức chở theo cầu)', { thuong: true, gia: true, capCau: true }], ['S3 · S2 + cầu nội địa (dân dùng món nút tự sản)', { thuong: true, gia: true, capCau: true, noiDia: true }]];
KB.push(['S4 · S3 + thương hội 1800 km + tốc 600 km/tháng', { thuong: true, gia: true, capCau: true, noiDia: true, tam: true }]);
const KQ = KB.map(([ten, cfg]) => { const g = JSON.stringify([T.loai, T.kmThang]); if (cfg.tam) { T.loai.hoi.km = 1800; T.kmThang = 600; } const r = [ten, T.hat.map(h => chay(h, cfg))]; const o = JSON.parse(g); T.loai = o[0]; T.kmThang = o[1]; return r; });
const avg = (L, f) => L.reduce((s, m) => s + f(m), 0) / L.length, fill = (L, k) => avg(L, m => (m.dap[k] || 0) / Math.max(1e-9, m.cau[k] || 1e-9)), pc = x => (x * 100).toFixed(1) + '%', n1 = x => Math.round(x * 10) / 10, n2 = x => Math.round(x * 100) / 100;
const S4 = KQ[4][1], S3 = KQ[3][1], S2 = KQ[2][1], S1 = KQ[1][1], S0 = KQ[0][1], tiers = ['T4', 'T3', 'T2', 'T1'];
const tong = tiers.map(t => `| ${t} | ${dan[ids.find(i => NODE[i].tier === t)] ? Math.round(ids.filter(i => NODE[i].tier === t).reduce((x, i) => x + dan[i], 0) / ids.filter(i => NODE[i].tier === t).length) : 0} | ${ids.filter(i => NODE[i].tier === t).length} | ${KQ.map(k => pc(fill(k[1], 'cap:' + t))).join(' | ')} |`);
const phamRows = tiers.map(t => `| ${t} | ${[0, 1, 2].map(g => KQ.map(k => pc(fill(k[1], 'cg:' + t + '#' + g))).join(' / ')).join(' | ')} |`);
const thayRows = tiers.map(t => { const m = S3; return `| ${t} | ${[0, 1].map(g => pc(avg(m, x => (x.thay['cg:' + t + '#' + g] || 0) / Math.max(1e-9, x.dap['cg:' + t + '#' + g] || 1e-9)))).join(' | ')} |`; });
const khoRows = tiers.map(t => { const v = [0, 1, 2].map(g => avg(S3, m => m.kho[t + '#' + g] || 0)), S = v[0] + v[1] + v[2] || 1; return `| ${t} | ${v.map(x => pc(x / S)).join(' | ')} |`; });
const giaRows = tiers.map(t => `| ${t} | ${KQ.slice(1, 4).map(k => { const g = k[1]; const a = avg(g, m => (m.gia['cap:' + t] ? m.gia['cap:' + t][0] / Math.max(1e-9, m.gia['cap:' + t][1]) : 0)); return n2(a); }).join(' | ')} |`);
const qgRows = Object.keys(S3[0].gia).filter(k => k.startsWith('qg:')).sort().map(k => `| ${TENQ[k.slice(3)] || k} | ${[S1, S2, S3].map(g => n2(avg(g, m => m.gia[k][0] / Math.max(1e-9, m.gia[k][1])))).join(' | ')} | ${pc(fill(S3, k))} |`);
const gM = (L, f) => avg(L, f), loaiR = ['local', 'trieu', 'hoi', 'tieu'].map(k => `| ${k} | ${KQ.slice(1, 4).map(q => `${Math.round(gM(q[1], m => m.loai[k][0]))} chuyến / ${n1(gM(q[1], m => m.loai[k][1] ? m.loai[k][2] / m.loai[k][1] : 0))} km`).join(' | ')} |`);
const cungG = [0, 1, 2].map(g => avg(S3, m => m.cung[g])), cauGm = [0, 1, 2].map(g => avg(S3, m => m.cauG[g])), sg = x => x.reduce((a, b) => a + b, 0);
const out = { tham_so: T, kich_ban: KQ.map(([ten, L]) => ({ ten, dap: fill(L, 'tong'), hoang: avg(L, m => m.hoang), dat: avg(L, m => m.giaDat / Math.max(1, m.giaN)), re: avg(L, m => m.giaRe / Math.max(1, m.giaN)) })) };
fs.writeFileSync(path.join(DL, 'mo_phong_npc_ao_ket_qua.json'), JSON.stringify(out, null, 1) + '\n');
const totalDan = ids.reduce((x, i) => x + dan[i], 0);
const Lm = ['# Mô phỏng NPC ảo tiêu thụ + giá cung–cầu + phẩm chất — 2026-12-02', '',
  '> **[CHẠY THỬ; SỐ TẠM; chưa nối game]** Sinh bởi `tools/he/x10_mo_phong_npc_ao_gia_cung_cau.js`, mở rộng x09 (the_gioi/98). 36 tháng, bỏ 12 tháng khởi động, 3 hạt, 4 kịch bản.', '',
  '## 1. Mô hình', `- **Dân ảo** (${totalDan} người trên ${ids.length} nút): theo cấp T4 ~${T.dan.T4}, T3 ~${T.dan.T3}, T2 ~${T.dan.T2}, T1 ~${T.dan.T1} (±30%); tầng giàu (nghèo / trung / giàu) T4 ${T.giau.T4.join('/')}, T1 ${T.giau.T1.join('/')}. **Cường độ tiêu thụ** mỗi món = dân × ${T.r0} × hệ số dải (${T.cauDai.join('; ')}) / tháng; chia theo phẩm: nghèo dùng phẩm thấp, trung 40% thấp + 60% trung, giàu 10/30/60. Chỉ tiêu thụ món nút **bán** (S3 thêm 0,4× cho món nút **tự sản**).`,
  '- **Phẩm chất 3 bậc** (thấp / trung / cao): sản lượng điểm chia cho nút theo vị trí: x = độ gần lõi × (0,3 + 0,4 × cường độ, tối đa 1); phần phẩm thấp / trung / cao = (1−x)² / 2x(1−x) / x². Nút ở rìa hoặc điểm yếu ⇒ chủ yếu phẩm thấp.',
  `- **Giá** = chỉ số cung–cầu theo phẩm: \`(3 tháng cầu / độ phủ kho)^${T.beta}\`, kẹp ${T.giaMin}–${T.giaMax}, làm mượt 50%; nhân hệ số phẩm ${T.heGia.join(' / ')} khi so giá giữa các cấp.`,
  '- **Thương đoàn theo cầu / giá** (S2, S3): nút thiếu sắp theo **giá cao trước**; chỉ chuyển nếu giá đích ≥ giá nguồn × (1 + 0,0004 × km); **sức chở tăng theo cường độ cầu** (× √(cầu / 2), kẹp 1–6). Phẩm vận chuyển riêng từng bậc; phẩm cao hơn có thể thay thế phẩm thấp khi tiêu thụ.', '',
  '## 2. Đáp ứng cầu theo cấp nút (tháng 13–36)', '| Cấp | Dân TB | Số nút | ' + KB.map(k => k[0].split(' · ')[0]).join(' | ') + ' |', '|---|---|---|' + KB.map(() => '---').join('|') + '|', ...tong, '',
  '## 3. Phẩm chất: các nút thấp còn hàng phẩm thấp không?', '### Đáp ứng cầu từng phẩm (thấp / trung / cao, theo S0 / S1 / S2 / S3)', '| Cấp | Phẩm thấp | Phẩm trung | Phẩm cao |', '|---|---|---|---|', ...phamRows, '',
  '### Phần cầu phải dùng hàng phẩm cao hơn thay thế (S3)', '| Cấp | Phẩm thấp dùng hàng cao hơn | Phẩm trung dùng hàng cao |', '|---|---|---|', ...thayRows, '',
  '### Cơ cấu kho cuối tháng theo phẩm (S3)', '| Cấp | Thấp | Trung | Cao |', '|---|---|---|---|', ...khoRows, '',
  `- Cung / cầu theo phẩm toàn bản đồ (S3, 24 tháng đo): cung ${cungG.map((x, g) => PHAM[g] + ' ' + Math.round(x)).join(', ')} (${cungG.map(x => pc(x / sg(cungG))).join(' / ')}); cầu ${cauGm.map((x, g) => PHAM[g] + ' ' + Math.round(x)).join(', ')} (${cauGm.map(x => pc(x / sg(cauGm))).join(' / ')}).`, '',
  '## 4. Giá cung–cầu', '### Chỉ số giá có trọng số theo cầu và phẩm (S1 / S2 / S3; 1,0 = cân bằng)', '| Cấp | S1 | S2 | S3 |', '|---|---|---|---|', ...giaRows, '',
  `- Tỉ lệ (nút, món, phẩm, tháng) giá **đắt** (> 2): S1 ${pc(avg(S1, m => m.giaDat / m.giaN))} · S2 ${pc(avg(S2, m => m.giaDat / m.giaN))} · S3 ${pc(avg(S3, m => m.giaDat / m.giaN))}; **rẻ** (< 0,7): S1 ${pc(avg(S1, m => m.giaRe / m.giaN))} · S2 ${pc(avg(S2, m => m.giaRe / m.giaN))} · S3 ${pc(avg(S3, m => m.giaRe / m.giaN))}.`, '', '### Chỉ số giá theo quốc gia (không nhân phẩm) và đáp ứng (S3)', '| Quốc gia | S1 | S2 | S3 | Đáp ứng S3 |', '|---|---|---|---|---|', ...qgRows, '',
  '## 5. Thương đoàn (chuyến, km TB)', '| Loại | S1 | S2 | S3 |', '|---|---|---|---|', ...loaiR, '',
  `- Hàng bỏ do trần kho (tb mỗi chuỗi): ${KQ.map(k => k[0].split(' · ')[0] + ' ' + Math.round(avg(k[1], m => m.hoang))).join(' · ')}.`, '',
  '## 6. Đánh giá', [
  `1. **NPC ảo cho đúng chiều giá và thiếu hàng.** Dân thành lớn (T1 ~${Math.round(ids.filter(i => NODE[i].tier === 'T1').reduce((x, i) => x + dan[i], 0) / 14)}) tiêu thụ nặng, nên thành thiếu hàng nhất và **giá cao nhất** (chỉ số T1 ${n2(avg(S3, m => m.gia['cap:T1'][0] / m.gia['cap:T1'][1]))} so với T4 ${n2(avg(S3, m => m.gia['cap:T4'][0] / m.gia['cap:T4'][1]))}); làng giá thấp nhất. Đáp ứng chung ${pc(fill(S0, 'tong'))} (không thương đoàn) → ${pc(fill(S3, 'tong'))} (S3) → ${pc(fill(S4, 'tong'))} (S4 mở tầm với).`,
  `2. **Nút thấp vẫn còn hàng phẩm thấp: có.** Phẩm thấp ở T4 được đáp ứng ${pc(fill(S3, 'cg:T4#0'))}; chỉ ${pc(avg(S3, x => (x.thay['cg:T4#0'] || 0) / Math.max(1e-9, x.dap['cg:T4#0'] || 1e-9)))} cầu phẩm thấp ở T4 phải dùng hàng phẩm cao hơn; còn thành T1 phải dùng hàng cao thay tới ${pc(avg(S3, x => (x.thay['cg:T1#0'] || 0) / Math.max(1e-9, x.dap['cg:T1#0'] || 1e-9)))}. Nhưng **kho T4 vẫn chứa ~${pc(avg(S3, m => (m.kho['T4#2'] || 0) / ((m.kho['T4#0'] || 0) + (m.kho['T4#1'] || 0) + (m.kho['T4#2'] || 0))))} phẩm cao** (tồn, vì dân nghèo không mua): nếu muốn "nút yếu chỉ chứa phẩm yếu" thì cần quy tắc **chợ niêm yết phẩm tối đa theo cấp** (T4: ≤ trung) và hàng phẩm cao ở nút nhỏ phải đi qua thương đoàn.`,
  `3. **Lệch phẩm giữa cung và cầu:** cung ${cungG.map(x => pc(x / sg(cungG))).join(' / ')} so với cầu ${cauGm.map(x => pc(x / sg(cauGm))).join(' / ')} (thấp / trung / cao). Phẩm cao nằm ở lõi vùng (thường xa thành) nên đáp ứng phẩm cao ở thành chỉ ${pc(fill(S3, 'cg:T1#2'))} (S3) ${pc(fill(S4, 'cg:T1#2'))} (S4): đây là chỗ **thương đoàn tiêu cục / hoàng triều có giá trị**; giá phẩm cao ở thành tăng tự nhiên.`,
  `4. **Giá cung–cầu hoạt động nhưng chưa làm thương đoàn phân phối tốt hơn.** Chạy theo giá + sức chở theo cầu (S2) gần bằng chạy theo thiếu hàng (S1): ${pc(fill(S2, 'tong'))} so với ${pc(fill(S1, 'tong'))}; nút thắt vẫn là **tầm với và tốc độ** (S4 ${pc(fill(S4, 'tong'))}). Giá hữu ích ở **tín hiệu cho người chơi và thế lực** (mua rẻ ở nơi dư, bán đắt ở nơi thiếu) hơn là để mô phỏng. Chỉ số giá trung bình ≥ 1 vì kho thực tế dưới mục tiêu 3 tháng cầu → khi nối game nên **chuẩn hoá theo độ phủ trung bình** hoặc dùng giá tham chiếu thấp hơn.`,
  `5. **Cầu nội địa** (dân dùng món nút tự sản) giảm hàng bỏ chỉ ${pc(1 - avg(S3, m => m.hoang) / avg(S2, m => m.hoang))}: cung bỏ chủ yếu do **vận chuyển và thiếu xưởng chế biến**, không phải do nút sản xuất thiếu người dùng.`,
  '6. **Việc nên làm tiếp (cần duyệt):** (a) chuyển tiếp qua thành trung gian + xưởng chế biến tại nút sản xuất; (b) quy tắc chợ niêm yết phẩm tối đa theo cấp; (c) giá chuẩn hoá để nối `kinh_te.js` (giá hiện cố định, chỉ đổi hệ số 0,5–2 quanh giá gốc); (d) công thức thu nhập theo thế lực; (e) nối thời gian theo tháng.'
].join('\n'), ''];
fs.writeFileSync(path.join(ROOT, 'the_gioi', '99-mo-phong-npc-ao-gia-cung-cau.md'), Lm.join('\n'));
console.log('đáp ứng:'); KQ.forEach(k => console.log(' ', k[0].slice(0, 34).padEnd(36), pc(fill(k[1], 'tong')), 'bỏ', Math.round(avg(k[1], m => m.hoang)), 'đắt', pc(avg(k[1], m => m.giaDat / Math.max(1, m.giaN))), 'rẻ', pc(avg(k[1], m => m.giaRe / Math.max(1, m.giaN))))); console.log(tong.join('\n')); console.log(phamRows.join('\n')); console.log(thayRows.join('\n')); console.log(khoRows.join('\n')); console.log(giaRows.join('\n')); KQ.slice(4).forEach(k => console.log('S4', pc(fill(k[1], 'tong')), tiers.map(t => t + ' ' + pc(fill(k[1], 'cap:' + t))).join(' '), [0,1,2].map(g=>pc(fill(k[1],'p#'+g))).join('/'))); console.log('cung', cungG.map(Math.round), 'cầu', cauGm.map(Math.round));
