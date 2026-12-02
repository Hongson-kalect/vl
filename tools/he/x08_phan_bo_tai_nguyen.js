// PHÂN BỔ TÀI NGUYÊN TRÊN BẢN ĐỒ (người dùng 2026-12-02): dược liệu, khoáng vật, tài địa bảo, yêu thú, mỏ, đồn điền; phân theo độ phổ biến, quốc gia, môi trường.
// Mỗi điểm có PHẠM VI (bán kính, đơn vị bản đồ) và CƯỜNG ĐỘ (0–1+). Từ đó suy ra: mỗi làng / trấn / thành SẢN XUẤT gì, BÁN gì (theo cơ sở dịch vụ), NHẬP từ đâu (theo đường cạnh ngắn nhất),
// THIẾU gì, XUẤT đi đâu, vũ khí / hướng công pháp đặc sản. Mọi tham số là TẠM (THAM_SO). Hạt cố định → chạy lại cho kết quả giống nhau.
// Nguồn: the_gioi/du_lieu/nguyen_lieu.json (156), demo/data.js (nút, khu, địa điểm), the_gioi/36 §4.3, 38 §1 (mỏ tự sinh khi dùng hết 2/3).
// Sinh: the_gioi/du_lieu/tai_nguyen_phan_bo.json · demo/xem/data_tai_nguyen.js · the_gioi/xuat/{tai-nguyen-diem,cho-nut}.csv · the_gioi/97-phan-bo-tai-nguyen.md
// Chạy: node tools/he/x08_phan_bo_tai_nguyen.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DL = path.join(ROOT, 'the_gioi', 'du_lieu');
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx); const D = ctx.D;
const NL = JSON.parse(fs.readFileSync(path.join(DL, 'nguyen_lieu.json'), 'utf8')).nguyen_lieu, V = JSON.parse(fs.readFileSync(path.join(DL, 'vung_ban_do.json'), 'utf8'));
const NUT = D.ban_do.nut, NODE = Object.fromEntries(NUT.map(n => [n.id, n])), TL = D.thu_the_luc, TENQ = Object.assign({ vung_dem: 'Vùng đệm', vo_chu: 'Vô chủ' }, V.quoc_gia);
const THAM_SO = {
  seed: 20261203,
  soDiem: { pho_thong: [7, 10], it_gap: [3, 5], hiem: [1, 3], ky_tran: [1, 1] },            // số điểm mỗi nguyên liệu theo độ hiếm (khoáng ×0,8)
  cuongDoGoc: { pho_thong: 0.9, it_gap: 0.65, hiem: 0.42, ky_tran: 0.22 },
  phamVi: { mo: [3.5, 6.5], vung_duoc: [5.5, 10], dia_bao: [2.2, 3.8] },                      // bán kính (đơn vị bản đồ 0–100); bãi thú lấy r của vùng yêu thú
  truLuongDai: [9000, 6000, 3500, 1800, 700],                                                // trữ lượng gốc theo dải (x quy mô)
  nguongSanXuat: 0.12, nguongNguon: 0.2, nhapToiDaChang: 6, nhapToiDaKm: 1800, banToiDa: 16,
  bias: { dai_duc: { tho: 1.3, moc: 1.2, vo: 1.2 }, van_thuy: { thuy: 1.8, moc: 1.3, tho: 1.1 }, thiet_lan: { vo: 1.8, phong: 1.5, tho: 1.2 }, sa_da: { hoa: 1.6, tho: 1.6, quang: 1.4 }, tuyet_son: { bang: 2, am: 1.2, quang: 1.2 }, van_diep: { moc: 2, am: 1.5, thuy: 1.2 }, phu_hai: { thuy: 1.8, loi: 1.4, phong: 1.3, vo: 1.2 } }
};
let a = THAM_SO.seed; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, ur = (lo, hi) => lo + (hi - lo) * rnd();
const ENV = { 'đồng bằng': ['dong_co', 'dong_trong', 'vuon_duoc'], 'thảo nguyên': ['dong_co'], 'rừng': ['rung', 'rung_sau', 'vuon_duoc'], 'núi': ['nui_cao', 'dinh_nui', 'vach_nui', 'nui_da', 'mo'], 'hang': ['hang_dong', 'hang_toi', 'mo'], 'hồ': ['ho', 'song_ho'], 'sông': ['song_ho', 'ho'], 'tuyết': ['tuyet_son', 'cuc_bac', 'dinh_cao', 'ho_bang'], 'băng': ['ho_bang', 'cuc_bac'], 'núi lửa': ['nui_lua'], 'đầm lầy': ['dam_lay', 'dam_lay_sau'], 'sa mạc': ['sa_mac'], 'hoang mạc': ['sa_mac'], 'ốc đảo': ['vuon_duoc', 'ho'], 'làng': ['vuon_duoc', 'dong_trong', 'chua_mieu'], 'đô thị': ['chua_mieu'], 'đảo': ['song_ho', 'rung'], 'bờ biển': ['song_ho'], 'chiến trường': ['cam_dia'] };
const khuOf = n => D.dia_diem[n.id], idsKhu = n => ((khuOf(n) || {}).dia_diem || []).map(d => d.id);
const envN = n => { const s = new Set(); (n.moi_truong || []).forEach(m => (ENV[m] || []).forEach(x => s.add(x))); const ids = idsKhu(n); if (ids.includes('mo')) s.add('mo'); if (ids.includes('vung_sau') || ids.includes('di_tich')) { s.add('hang_dong'); } if (n.tier === 'VY' || n.tier === 'KDB') s.add('cam_dia'); return s; };
const danger = n => n.tier === 'VY' ? (n.bac || 3) : n.tier === 'KDB' ? 3.5 : n.tier === 'T4' ? 1 : n.tier === 'T3' ? 0.8 : 0;
// NGUYÊN LIỆU QUÝ (người dùng 2026-12-02): dải ≥ 4 và hiếm / kỳ trân không bán tràn lan ở chợ; đi qua kênh đặc biệt (đấu giá, thưởng đại tỷ, bí cảnh, người chơi tự kiếm)
const QUY = r => r.dai >= 4 && (r.do_hiem === 'hiem' || r.do_hiem === 'ky_tran');
const rare = r => r.do_hiem || 'pho_thong', loaiOf = r => r.nhom === 'khoang' ? 'mo' : r.nhom === 'tai_dia_bao' ? 'dia_bao' : r.nhom === 'yeu_thu' ? 'bai_thu' : 'vung_duoc';
// ---- 1. chọn nút cho từng nguyên liệu ----
const asg = [], envs = Object.fromEntries(NUT.map(n => [n.id, envN(n)])), phi = [];
for (const r of NL) {
  if (r.nhom === 'yeu_thu') { (r.vung_gap || []).forEach(v => { if (NODE[v]) asg.push({ r, node: v }); else phi.push(r.id + ' -> ' + v); }); continue; }
  const rk = rare(r), [lo, hi] = THAM_SO.soDiem[rk] || [1, 2]; let k = Math.round(ur(lo, hi) * (r.nhom === 'khoang' ? 0.8 : r.nhom === 'tai_dia_bao' ? 0.7 : 1)); k = Math.max(1, k);
  const cand = NUT.filter(n => n.tier !== 'T1' && n.tier !== 'T2' && n.quoc_gia !== 'vung_dem').map(n => {
    const e = envs[n.id], hit = (r.moi_truong || []).some(m => e.has(m)), env = hit ? 1 : (rk === 'pho_thong' ? 0.18 : 0.03), mo = r.nhom === 'khoang' && idsKhu(n).includes('mo') ? 3 : 1;
    const dg = danger(n), want = (r.dai - 1) * 0.9, tf = Math.max(0.05, Math.exp(-0.5 * ((dg - want) / 1.2) ** 2)), vyOk = n.tier === 'VY' ? (r.dai >= 3 || e.has('cam_dia') ? 1 : 0.15) : 1;
    const bias = ((THAM_SO.bias[n.quoc_gia] || {})[r.nguyen_to]) || 1; return { n, w: env * mo * tf * vyOk * bias * ur(0.7, 1.3) };
  }).filter(c => c.w > 0);
  const chon = new Set(), spread = rk === 'pho_thong' || rk === 'it_gap', dm = c => { let m = 1e9; chon.forEach(id => { m = Math.min(m, Math.hypot(NODE[id].x - c.n.x, NODE[id].y - c.n.y)); }); return m; };
  for (let i = 0; i < k && chon.size < cand.length; i++) { const ws = cand.map(c => chon.has(c.n.id) ? 0 : c.w * (spread && chon.size ? 0.25 + Math.min(1, dm(c) / 30) : 1)), tot = ws.reduce((s, x) => s + x, 0); let x = rnd() * tot; for (let j = 0; j < cand.length; j++) { x -= ws[j]; if (ws[j] > 0 && x <= 0) { chon.add(cand[j].n.id); break; } } }
  if (rk === 'pho_thong') ['dai_duc', 'van_thuy', 'thiet_lan', 'sa_da', 'tuyet_son', 'van_diep', 'phu_hai'].forEach(q => { if ([...chon].some(id => NODE[id].quoc_gia === q)) return; const cs = cand.filter(c => c.n.quoc_gia === q && c.w > 0.4).sort((a, b) => b.w - a.w); if (cs.length) chon.add(cs[0].n.id); });   // món phổ thông phủ mọi quốc gia (nếu có nút hợp môi trường)
  chon.forEach(id => asg.push({ r, node: id }));
}
// ---- 2. gom thành điểm (nút × loại) ----
const grp = {}; asg.forEach(x => { const k = x.node + '|' + loaiOf(x.r); (grp[k] = grp[k] || { node: x.node, loai: loaiOf(x.r), it: [] }).it.push(x.r); });
const ownerOf = n => { if (n.tier === 'VY') return null; const l = (n.the_luc || []).filter(k => TL[k]).sort((p, q) => (TL[q].tang || '').localeCompare(TL[p].tang || '')); return l.find(k => /^C[34]$/.test(TL[k].tang)) || l.find(k => /^C2$/.test(TL[k].tang)) || null; };
const trongDuoc = r => (r.nhom === 'duoc_lieu' || r.nhom === 'phu_lieu') && (rare(r) === 'pho_thong' || rare(r) === 'it_gap') && r.dai <= 3;
const diem = [];
for (const g of Object.values(grp)) {
  const n = NODE[g.node], dmax = Math.max(...g.it.map(r => r.dai)), qm = Math.exp((rnd() + rnd() + rnd() - 1.5) * 0.8), ang = rnd() * 6.283, off = g.loai === 'bai_thu' ? 0 : ur(0.4, 1.6);
  const R = g.loai === 'bai_thu' ? Math.max(3, (n.r || 4)) * ur(1, 1.25) : ur(...THAM_SO.phamVi[g.loai]) * (g.loai === 'vung_duoc' && g.it.every(r => rare(r) !== 'pho_thong') ? 0.6 : 1);
  const p = { id: 'TN-' + g.node + '-' + g.loai, loai: g.loai, nut: g.node, quoc_gia: n.quoc_gia, vung: V.nut_vung[g.node] || null, x: Math.round(Math.min(100, Math.max(0, n.x + Math.cos(ang) * off)) * 10) / 10, y: Math.round(Math.min(100, Math.max(0, n.y + Math.sin(ang) * off)) * 10) / 10,
    pham_vi: Math.round(R * 10) / 10, quy_mo: Math.round(qm * 100) / 100, moi_truong: (n.moi_truong || []).slice(0, 3), chu_so_huu: ownerOf(n), chiem_duoc: n.tier !== 'VY' && !!ownerOf(n),
    tai_nguyen: g.it.map(r => ({ id: r.id, cuong_do: Math.round(THAM_SO.cuongDoGoc[rare(r)] * ur(0.75, 1.25) * Math.min(1.6, 0.7 + qm * 0.4) * 100) / 100 })) };
  p.co_so = g.loai === 'mo' ? ['khai_thac'] : g.loai === 'vung_duoc' ? ['thu_hai'].concat(g.it.some(trongDuoc) ? ['don_dien'] : []) : g.loai === 'bai_thu' ? ['san'].concat((n.bac || 9) <= 2 ? ['nuoi'] : []) : ['thu_thap'];
  if (g.loai === 'mo') { p.tru_luong = Math.round(qm * THAM_SO.truLuongDai[dmax - 1]); p.nguoi_min = Math.max(2, Math.round(2 + qm * 3)); p.nguoi_max = p.nguoi_min * 3; p.sinh_moi_khi_het = '2/3 (the_gioi/38 §1)'; }
  diem.push(p);
}
// ---- 3. đồn điền khởi đầu (nút có ruộng / vườn dược) ----
const donDien = [];
for (const n of NUT) {
  const ids = idsKhu(n); if (!(ids.includes('ruong_vuon') || ids.includes('duoc_vien')) || !(n.tier === 'T4' || n.tier === 'T3')) continue;
  const e = envs[n.id], pool = NL.filter(r => trongDuoc(r) && (r.moi_truong || []).some(m => e.has(m) || m === 'vuon_duoc' || m === 'dong_trong')).map(r => ({ r, w: ((THAM_SO.bias[n.quoc_gia] || {})[r.nguyen_to] || 1) * ur(0.6, 1.4) * (rare(r) === 'pho_thong' ? 1.6 : 0.8) })).sort((p, q) => q.w - p.w).slice(0, 4);
  if (pool.length) donDien.push({ id: 'DD-' + n.id, nut: n.id, quoc_gia: n.quoc_gia, chu_so_huu: ownerOf(n), nang_suat: n.tier === 'T3' ? 1.2 : 0.8, pham_vi: n.tier === 'T3' ? 3 : 2, trong_duoc: pool.map(x => ({ id: x.r.id, cuong_do: Math.round(0.35 * (rare(x.r) === 'pho_thong' ? 1 : 0.6) * 100) / 100 })) });
}
// ---- 4. khoảng cách theo đường cạnh (km) ----
const KM = {}; D.ban_do.canh.forEach(e => { (KM[e.a] = KM[e.a] || {})[e.b] = e.km; (KM[e.b] = KM[e.b] || {})[e.a] = e.km; });
const ids = NUT.map(n => n.id), dist = {}, hop = {};
for (const s of ids) { const d = { [s]: 0 }, h = { [s]: 0 }, done = new Set(); for (;;) { let u = null, du = 1e18; for (const i in d) if (!done.has(i) && d[i] < du) { u = i; du = d[i]; } if (u == null) break; done.add(u); for (const v in (KM[u] || {})) { const nd = du + KM[u][v]; if (d[v] == null || nd < d[v]) { d[v] = nd; h[v] = h[u] + 1; } } } dist[s] = d; hop[s] = h; }
// ---- 5. cung (cường độ tại từng nút) ----
const NLI = Object.fromEntries(NL.map(r => [r.id, r])), P = Object.fromEntries(ids.map(i => [i, {}]));
const dxy = (n, p) => Math.hypot(n.x - p.x, n.y - p.y);
for (const p of diem) for (const n of NUT) { const d = dxy(n, p); if (d >= p.pham_vi) continue; const f = 1 - d / p.pham_vi; p.tai_nguyen.forEach(t => { P[n.id][t.id] = (P[n.id][t.id] || 0) + t.cuong_do * f; }); }
for (const dd of donDien) { const n = NODE[dd.nut]; dd.trong_duoc.forEach(t => { P[n.id][t.id] = (P[n.id][t.id] || 0) + t.cuong_do * dd.nang_suat; }); }
// ---- 6. chợ từng nút ----
const RANK = { T4: 0, T3: 1, T2: 2, T1: 3, KDB: 3, VY: -1 };
const shopsOf = n => { const kd = khuOf(n), s = new Set(); if (!kd) return s; for (const d of kd.dia_diem) { const k = [d.id, d.dong_vai].concat(d.gop || []).filter(Boolean).join(' ');
  if (/y_quan|y_duong|duoc_vien|duoc_cac|vu_y|duoc_duong/.test(k)) s.add('dan_duoc'); if (/tiem_ren|xuong_che_tac|lo_duc|lo_ren|xuong/.test(k)) s.add('tho_ren'); if (/phuong_thi|tran_bao|tien_trang/.test(k)) s.add('thuong_tai_chinh');
  if (d.id.startsWith('vp:')) { const lv = (TL[d.the_luc] || {}).linh_vuc; if (lv === 'thuong_tai_chinh') s.add('thuong_tai_chinh'); if (lv === 'dao_mon' || lv === 'dan_duoc') s.add('dan_duoc'); if (lv === 'ren_binh_khi') s.add('tho_ren'); if (lv === 'dao_mon') s.add('dao_mon'); } } return s; };
const nguon = {}; for (const r of NL) nguon[r.id] = ids.filter(i => (P[i][r.id] || 0) >= THAM_SO.nguongNguon);
const kho = {}, cho = {}, xuatTu = Object.fromEntries(ids.map(i => [i, {}]));
for (const n of NUT) {
  const shops = shopsOf(n), san = Object.entries(P[n.id]).filter(([, v]) => v >= THAM_SO.nguongSanXuat).map(([id, v]) => ({ id, ten: NLI[id].ten, nhom: NLI[id].nhom, dai: NLI[id].dai, cuong_do: Math.round(v * 100) / 100 })).sort((p, q) => q.cuong_do - p.cuong_do);
  const ban = [], thieu = [];
  if (shops.size && RANK[n.tier] >= 0) for (const r of NL) {
    if (QUY(r)) continue; if (!r.noi_ban || !r.noi_ban.length || !r.noi_ban.some(x => shops.has(x))) continue; if (RANK[n.tier] < RANK[r.ban_tu_dia_tang || 'T4']) continue;
    const loc = (P[n.id][r.id] || 0) >= THAM_SO.nguongSanXuat;
    if (loc) { ban.push({ id: r.id, ten: r.ten, nguon: 'tai_cho', dai: r.dai }); continue; }
    let best = null; for (const s of nguon[r.id]) { const d = dist[n.id][s], h = hop[n.id][s]; if (d != null && h <= THAM_SO.nhapToiDaChang && d <= THAM_SO.nhapToiDaKm && (!best || d < best.km)) best = { s, km: d, h }; }
    if (best) { ban.push({ id: r.id, ten: r.ten, nguon: 'nhap', tu: best.s, km: Math.round(best.km), dai: r.dai }); (xuatTu[best.s][r.id] = xuatTu[best.s][r.id] || []).push({ nut: n.id, km: Math.round(best.km) }); }
    else if (rare(r) === 'pho_thong' || rare(r) === 'it_gap') thieu.push({ id: r.id, ten: r.ten });
  }
  ban.sort((p, q) => (p.nguon === 'tai_cho' ? 0 : 1) - (q.nguon === 'tai_cho' ? 0 : 1) || p.dai - q.dai);
  const sc = k => san.filter(s => (k === 'kim' ? s.nhom === 'khoang' : k === 'thu' ? s.nhom === 'yeu_thu' : NLI[s.id].nguyen_to === 'am' && s.nhom === 'duoc_lieu')).reduce((t, s) => t + s.cuong_do * (1 + s.dai * 0.15), 0);
  const kim = sc('kim'), thu = sc('thu'), doc = sc('doc'), go = envs[n.id].has('rung') || envs[n.id].has('rung_sau') ? 0.6 : 0.1;
  const vk = [['kiem', kim * 1.0], ['dao', kim * 0.9], ['thuong', kim * 0.8 + go * 0.2], ['cung', thu * 0.5 + go * 0.6], ['gay', go * 0.8 + thu * 0.2], ['quyen', thu * 0.35], ['am_khi', doc * 0.7 + kim * 0.3]].filter(x => x[1] > 0.15).sort((p, q) => q[1] - p[1]).slice(0, 3).map(x => ({ loai: x[0], muc: Math.min(5, Math.max(1, Math.round(x[1] * 2))) }));
  const ng = {}; san.forEach(s => { const e = NLI[s.id].nguyen_to; ng[e] = (ng[e] || 0) + s.cuong_do; });
  kho[n.id] = { ban: ban.map(b => b.id) };
  cho[n.id] = { ten: n.ten, quoc_gia: n.quoc_gia, vung: V.nut_vung[n.id] || null, cap: n.tier, san_xuat: san.slice(0, 12), n_san_xuat: san.length, ban: ban.slice(0, THAM_SO.banToiDa), n_ban: ban.length, thieu: thieu.slice(0, 6), vu_khi: vk, huong_cong_phap: Object.entries(ng).sort((p, q) => q[1] - p[1]).slice(0, 2).map(x => x[0]).filter(x => x !== 'vo'), co_so: shops.size ? [...shops] : [] };
}
for (const i of ids) cho[i].xuat = Object.entries(xuatTu[i]).map(([id, l]) => ({ id, ten: NLI[id].ten, n_nut: l.length, den: l.sort((p, q) => p.km - q.km).slice(0, 3).map(x => ({ nut: x.nut, ten: NODE[x.nut].ten, km: x.km })) })).sort((p, q) => q.n_nut - p.n_nut).slice(0, 6);
for (const p of diem) p.cung_cap_cho = ids.filter(i => dxy(NODE[i], p) < p.pham_vi).length;
// ---- 7. kiểm + thống kê ----
const cov = NL.filter(r => !asg.some(x => x.r.id === r.id)).map(r => r.id), loi = []; if (cov.length) loi.push('nguyên liệu không có điểm: ' + cov.join(','));
if (phi.length) loi.push('yêu thú vùng không có nút: ' + phi.join('; '));
const thongKe = { diem: diem.length, don_dien: donDien.length, theo_loai: {}, theo_quoc_gia: {}, nut_khong_san_xuat: ids.filter(i => !cho[i].n_san_xuat && NODE[i].tier !== 'VY').length, nut_khong_ban: ids.filter(i => !cho[i].n_ban && NODE[i].tier !== 'VY').length, ban_tb: 0 };
diem.forEach(p => { thongKe.theo_loai[p.loai] = (thongKe.theo_loai[p.loai] || 0) + 1; const q = TENQ[p.quoc_gia] || p.quoc_gia; (thongKe.theo_quoc_gia[q] = thongKe.theo_quoc_gia[q] || {})[p.loai] = (thongKe.theo_quoc_gia[q][p.loai] || 0) + 1; });
const nb = ids.filter(i => cho[i].n_ban); thongKe.ban_tb = Math.round(nb.reduce((s, i) => s + cho[i].n_ban, 0) / Math.max(1, nb.length) * 10) / 10;
const byCap = {}; ids.forEach(i => { const c = cho[i].cap; (byCap[c] = byCap[c] || []).push(cho[i].n_ban); }); thongKe.ban_theo_cap = Object.fromEntries(Object.entries(byCap).map(([k, l]) => [k, Math.round(l.reduce((s, x) => s + x, 0) / l.length * 10) / 10]));
const nlIdx = Object.fromEntries(NL.map(r => [r.id, { ten: r.ten, nhom: r.nhom, dai: r.dai, do_hiem: r.do_hiem, nguyen_to: r.nguyen_to, noi_ban: r.noi_ban, ban_tu: r.ban_tu_dia_tang }]));
const out = { ghi_chu: 'ĐỀ XUẤT 2026-12-02 (chưa duyệt). Sinh bởi tools/he/x08_phan_bo_tai_nguyen.js, hạt ' + THAM_SO.seed + '. Điểm = nơi có tài nguyên; phạm vi = bán kính ảnh hưởng (đơn vị bản đồ); cường độ = mức sản; chợ = suy ra từ điểm + cơ sở dịch vụ + đường cạnh. Giá vẫn cố định (kinh_te.js G10.1).', tham_so: THAM_SO, nguyen_lieu: nlIdx, diem, don_dien: donDien, cho, kho_nut: kho, thong_ke: thongKe, loi };
fs.writeFileSync(path.join(DL, 'tai_nguyen_phan_bo.json'), JSON.stringify(out) + '\n');
fs.mkdirSync(path.join(ROOT, 'demo', 'xem'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'demo', 'xem', 'data_tai_nguyen.js'), '/* SINH TỰ ĐỘNG bởi tools/he/x08_phan_bo_tai_nguyen.js */\nwindow.TAI_NGUYEN = ' + JSON.stringify({ nl: nlIdx, diem, don_dien: donDien, cho, thong_ke: thongKe }) + ';\n');
// ---- CSV ----
const csv = rows => '﻿' + rows.map(r => r.map(c => { c = c == null ? '' : String(c); return /[",\n;]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(',')).join('\r\n') + '\r\n';
const NHOMT = { duoc_lieu: 'dược liệu', phu_lieu: 'phụ liệu', khoang: 'khoáng vật', tai_dia_bao: 'thiên tài địa bảo', yeu_thu: 'yêu thú (vật rớt)' }, LOAIT = { mo: 'Mỏ', vung_duoc: 'Vùng dược liệu', dia_bao: 'Điểm địa bảo', bai_thu: 'Bãi yêu thú' }, HIEM = { pho_thong: 'phổ thông', it_gap: 'ít gặp', hiem: 'hiếm', ky_tran: 'kỳ trân' };
const R1 = [['ID điểm', 'Loại điểm', 'Quốc gia', 'Vùng', 'Nút gần', 'Nút ID', 'x', 'y', 'Phạm vi', 'Quy mô', 'Trữ lượng (mỏ)', 'Người min–max (mỏ)', 'Chủ sở hữu', 'Chiếm được', 'Cơ sở', 'Nguyên liệu ID', 'Nguyên liệu', 'Nhóm', 'Dải', 'Độ hiếm', 'Nguyên tố', 'Cường độ']];
const vungTen = id => (V.vung.find(v => v.id === id) || {}).ten || '';
diem.forEach(p => p.tai_nguyen.forEach(t => { const r = NLI[t.id]; R1.push([p.id, LOAIT[p.loai], TENQ[p.quoc_gia] || p.quoc_gia, vungTen(p.vung), NODE[p.nut].ten, p.nut, p.x, p.y, p.pham_vi, p.quy_mo, p.tru_luong || '', p.nguoi_min ? p.nguoi_min + '–' + p.nguoi_max : '', p.chu_so_huu ? (TL[p.chu_so_huu] || {}).ten : '(vô chủ)', p.chiem_duoc ? 'có' : 'không', p.co_so.join(', '), r_id(t), r.ten, NHOMT[r.nhom], r.dai, HIEM[r.do_hiem], r.nguyen_to, t.cuong_do]); }));
function r_id(t) { return t.id; }
const R2 = [['Quốc gia', 'Vùng', 'Nút ID', 'Nút', 'Cấp', 'Số loại sản xuất', 'Sản xuất (top, cường độ)', 'Số mặt hàng bán', 'Bán (tại chỗ / nhập)', 'Thiếu hàng', 'Xuất đi (số nút nhận)', 'Vũ khí đặc sản (mức 1–5)', 'Hướng công pháp (nguyên tố)', 'Cơ sở dịch vụ']];
NUT.slice().sort((p, q) => (TENQ[p.quoc_gia] || '').localeCompare(TENQ[q.quoc_gia] || '') || (V.nut_vung[p.id] || '').localeCompare(V.nut_vung[q.id] || '') || p.ten.localeCompare(q.ten)).forEach(n => { const c = cho[n.id];
  R2.push([TENQ[n.quoc_gia] || '', vungTen(c.vung), n.id, n.ten, n.tier, c.n_san_xuat, c.san_xuat.slice(0, 8).map(s => s.ten + ' (' + s.cuong_do + ')').join('; '), c.n_ban, c.ban.map(b => b.ten + (b.nguon === 'nhap' ? ' [nhập ' + (NODE[b.tu] || {}).ten + ' ' + b.km + ' km]' : '')).join('; '), c.thieu.map(x => x.ten).join('; '), c.xuat.map(x => x.ten + ' → ' + x.n_nut + ' nút').join('; '), c.vu_khi.map(v => v.loai + ' ' + v.muc).join(', '), c.huong_cong_phap.join(', '), c.co_so.join(', ')]); });
fs.mkdirSync(path.join(ROOT, 'the_gioi', 'xuat'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'the_gioi', 'xuat', 'tai-nguyen-diem.csv'), csv(R1)); fs.writeFileSync(path.join(ROOT, 'the_gioi', 'xuat', 'cho-nut.csv'), csv(R2));
// ---- tài liệu ----
const L = ['# Phân bổ tài nguyên trên bản đồ: điểm, phạm vi, cường độ, chợ từng nút — 2026-12-02', '',
  '> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x08_phan_bo_tai_nguyen.js`; chưa duyệt; chưa nối vào game]** Theo yêu cầu người dùng: phân tài nguyên (dược liệu, khoáng vật, yêu thú, mỏ…) ra toàn bản đồ theo độ phổ biến, quốc gia, môi trường; mỗi điểm có phạm vi và cường độ; chúng quy định chợ làng / trấn / thành, trao đổi giữa các khu vực, vũ khí / công pháp đặc sản, đồn điền, nuôi trồng, đánh chiếm. Dữ liệu: `du_lieu/tai_nguyen_phan_bo.json`; CSV: `the_gioi/xuat/tai-nguyen-diem.csv`, `cho-nut.csv`; xem trên `demo/xem_ban_do.html` (nút "Tài nguyên").', '',
  '## 1. Nguồn và nguyên tắc',
  '- **Nguồn**: 156 nguyên liệu (`nguyen_lieu.json`: dược liệu 35, địa bảo 12, khoáng 32, phụ liệu 2, vật rớt yêu thú 75; có độ hiếm, dải 1–5, nguyên tố, môi trường, nơi bán, bán từ tầng nào); 210 nút (môi trường, quốc gia, thế lực); các địa điểm "mỏ / ruộng vườn" sẵn có; vùng yêu thú 23.',
  '- **Độ phổ biến → số điểm**: phổ thông 7–10 điểm, ít gặp 3–5, hiếm 1–3, kỳ trân 1 (khoáng ×0,8; địa bảo ×0,7). **Yêu thú**: đặt đúng vùng yêu thú trong `vung_gap` (không random).',
  '- **Môi trường**: bảng ánh xạ môi trường nguyên liệu ↔ môi trường nút (rừng, núi, tuyết, đầm lầy, sa mạc…); nút có địa điểm "mỏ" được ưu tiên ×3 cho khoáng.',
  '- **Quốc gia**: thiên lệch theo nguyên tố (Vạn Diệp: mộc / độc; Tuyết Sơn: băng; Sa Đà: hỏa / thổ; Thiết Lân: kim / phong; Vân Thủy và Phù Hải: thủy…) — **mềm** (×1,1–2), không cấm.',
  '- **Nguy hiểm**: dải cao ở vùng nguy hiểm (vùng yêu thú, cấm địa, thôn xa); thành lớn (T1, T2) **không** có điểm hoang dã (chỉ nhập hàng).',
  '- **Điểm gom** theo (nút, loại): `mỏ`, `vùng dược liệu`, `điểm địa bảo`, `bãi yêu thú`; mỗi điểm có **phạm vi** (bán kính, đơn vị bản đồ 0–100), **cường độ** từng nguyên liệu, **quy mô** (lognormal) → mỏ có **trữ lượng**, **người khai thác min–max**; **mỏ mới sinh khi mỏ dùng hết 2/3** (the_gioi/38 §1; ở đây chỉ có bảng khởi đầu theo hạt).',
  '- **Sở hữu / chiếm**: điểm gán thế lực cấp C3–C4 (hoặc C2) của nút gần; vùng yêu thú vô chủ; `chiem_duoc` = có chủ và không phải vùng yêu thú (nối the_gioi/36 §4.3, §5).',
  '- **Cơ sở**: `khai_thac` (mỏ), `thu_hai`, `don_dien` (vùng dược có nguyên liệu trồng được: phổ thông / ít gặp, dải ≤ 3), `san`, `nuoi` (bãi thú bậc ≤ 2), `thu_thap`. **Đồn điền khởi đầu**: nút T4 / T3 có ruộng / vườn dược.', '',
  '## 2. Từ điểm suy ra chợ (mỗi nút)',
  '1. **Sản xuất** = Σ cường độ × (1 − khoảng cách / phạm vi) của mọi điểm phủ tới nút; ≥ ngưỡng 0,12 thì nút "sản xuất" món đó.',
  '2. **Bán** = món có **cơ sở dịch vụ** hợp (`noi_ban`: hiệu thuốc / tiệm rèn / thương hội / đạo môn; cơ sở lấy từ địa điểm của nút), **đủ tầng** (`ban_tu_dia_tang`), và **có nguồn**: sản tại chỗ, hoặc **nhập** từ nút sản xuất gần nhất theo **đường cạnh ngắn nhất** (≤ 6 chặng, ≤ 1800 km).',
  '3. **Thiếu** = món phổ thông / ít gặp cơ sở cần mà không có nguồn trong tầm. **Xuất** = nút nguồn gần nhất của các nút nhập (danh sách nơi nhận).',
  '4. **Vũ khí đặc sản** (đề xuất): khoáng → kiếm / đao / thương; vùng rừng + vật rớt thú → cung / gậy / quyền (găng); độc dược + khoáng → ám khí. **Hướng công pháp** = nguyên tố sản xuất nhiều nhất (nhãn; nguyên tố không tính khắc chế — hướng A, the_gioi/95).',
  '5. **Giá giữ cố định** (kinh_te.js G10.1); chợ quyết **bán gì** và **luồng hàng**, không quyết giá (sau này có thể thêm hệ số khan hiếm).', '',
  '## 3. Kết quả (hạt ' + THAM_SO.seed + ')',
  `- **${diem.length} điểm** (${Object.entries(thongKe.theo_loai).map(([k, v]) => LOAIT[k] + ' ' + v).join(' · ')}); **${donDien.length} đồn điền khởi đầu**. Kiểm: ${loi.length ? loi.join('; ') : 'mọi nguyên liệu đều có điểm, mọi vùng yêu thú đều có nút'}.`,
  `- Nút (không tính vùng yêu thú) không sản xuất gì: ${thongKe.nut_khong_san_xuat}; không có mặt hàng bán: ${thongKe.nut_khong_ban}. Số mặt hàng bán trung bình: ${thongKe.ban_tb} (theo cấp: ${Object.entries(thongKe.ban_theo_cap).map(([k, v]) => k + ' ' + v).join(', ')}).`, '',
  '| Quốc gia | ' + Object.values(LOAIT).join(' | ') + ' |', '|---|' + Object.values(LOAIT).map(() => '---').join('|') + '|'];
for (const [q, o] of Object.entries(thongKe.theo_quoc_gia)) L.push(`| ${q} | ${Object.keys(LOAIT).map(k => o[k] || 0).join(' | ')} |`);
L.push('', '## 4. Móc nối sau (chưa làm)', '- **Game**: `kinh_te.js` / `sinh_hoat.js` đọc `cho[nút].ban` thay bảng bán theo dải; thương đoàn (Phase 2 bước 7) chạy theo `xuat` → `nhập`; hái thuốc / khai thác theo `san_xuat` và cường độ; mỏ có trữ lượng giảm và sinh mỏ mới khi dùng hết 2/3.', '- **Thế lực**: đánh chiếm điểm (`chiem_duoc`), lao động min–max (the_gioi/36 §4.3), thế lực suy khi mất mỏ.', '- **Đồn điền / nuôi trồng**: thế lực hoặc người chơi xây ở điểm `co_so: don_dien / nuoi`; sản lượng theo cường độ × nhân công; nối thời gian theo tháng (the_gioi/91).', '- **Vũ khí / công pháp đặc sản**: dùng làm trọng số cho tiệm rèn bán loại binh khí nào và công pháp nào truyền ở nút (nhãn nguyên tố).', '- **Cần chốt**: số điểm / độ hiếm, phạm vi, ngưỡng sản xuất, ngưỡng nhập (chặng, km), có thêm hệ số khan hiếm lên giá hay không.');
fs.writeFileSync(path.join(ROOT, 'the_gioi', '97-phan-bo-tai-nguyen.md'), L.join('\n') + '\n');
console.log('điểm', diem.length, JSON.stringify(thongKe.theo_loai), 'đồn điền', donDien.length, '| không sản xuất', thongKe.nut_khong_san_xuat, '| không bán', thongKe.nut_khong_ban, '| bán TB', thongKe.ban_tb, JSON.stringify(thongKe.ban_theo_cap)); console.log('LỖI', loi.length, loi.join(' | '));
