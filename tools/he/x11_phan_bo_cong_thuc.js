// PHÂN BỔ CÔNG THỨC (đan + rèn) THEO VÙNG / QUỐC GIA / THẾ LỰC / SỰ KIỆN — bước 1 của chuỗi "công thức → tiêu thụ nguyên liệu → phân phối thành phẩm" (người dùng 2026-12-02). SỐ LÀ TẠM.
// Lớp công thức: pho_thong (dải 1–2, nhiều vùng) · vung (dải 3, vài vùng) · quoc_gia (độc quyền 1 nước) · the_luc (độc quyền 1–2 thế lực) · su_kien (không ai giữ: cơ duyên / bí cảnh / thưởng).
// "Nơi chế được" = nút có cơ sở (y quán / tiệm rèn / xưởng chế tác / văn phòng chuyên ngành) đủ cấp + công thức thuộc lớp ấy + (thế lực / vùng / quốc gia) hợp.
// Chạy: node tools/he/x11_phan_bo_cong_thuc.js → the_gioi/du_lieu/cong_thuc_phan_bo.json, the_gioi/100-phan-bo-cong-thuc.md, the_gioi/xuat/cong-thuc-phan-bo.csv, nut-cong-thuc.csv
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DL = path.join(ROOT, 'the_gioi', 'du_lieu');
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx); const D = ctx.D;
const CT = JSON.parse(fs.readFileSync(path.join(DL, 'cong_thuc.json'), 'utf8')).cong_thuc.concat(fs.existsSync(path.join(DL, 'cong_thuc_them_yeu_thu.json')) ? JSON.parse(fs.readFileSync(path.join(DL, 'cong_thuc_them_yeu_thu.json'), 'utf8')).cong_thuc : []), NL = JSON.parse(fs.readFileSync(path.join(DL, 'nguyen_lieu.json'), 'utf8')).nguyen_lieu;
const V = JSON.parse(fs.readFileSync(path.join(DL, 'vung_ban_do.json'), 'utf8')), J = JSON.parse(fs.readFileSync(path.join(DL, 'tai_nguyen_phan_bo.json'), 'utf8'));
const NLI = Object.fromEntries(NL.map(r => [r.id, r])), NUT = D.ban_do.nut, NODE = Object.fromEntries(NUT.map(n => [n.id, n])), TL = D.thu_the_luc, TENQ = V.quoc_gia, VUNG = Object.fromEntries(V.vung.map(v => [v.id, v]));
const THAM_SO = { seed: 20261204, su_kien: { 5: 8, 4: 4 }, quoc_gia_moi_nuoc: 2, vung_dai3: [3, 5], pho_dai2_xs: [0.25, 0.8], ban_kinh_nguyen_lieu: 30 };
let a = THAM_SO.seed; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const pickW = (items, ws) => { const tot = ws.reduce((s, x) => s + x, 0); let x = rnd() * tot; for (let i = 0; i < items.length; i++) { x -= ws[i]; if (x <= 0) return items[i]; } return items[items.length - 1]; };
// ---- cơ sở từng nút ----
const idsKhu = n => ((D.dia_diem[n.id] || {}).dia_diem || []).map(d => d.id), offices = n => ((D.dia_diem[n.id] || {}).dia_diem || []).filter(d => d.id.startsWith('vp:')).map(d => ({ tl: d.the_luc, lv: (TL[d.the_luc] || {}).linh_vuc, tang: (TL[d.the_luc] || {}).tang }));
const CAP = n => { const ids = idsKhu(n), off = offices(n), t = n.tier, o = { dan: 0, ren: 0, pb: false, ban: ids.includes('tran_bao_cac') || ids.includes('cong_phap_cac') };
  if (ids.includes('y_quan')) o.dan = Math.max(o.dan, t === 'T4' ? 1 : 2); if (ids.includes('y_duong')) o.dan = Math.max(o.dan, 2); off.forEach(x => { if (x.lv === 'dan_duoc') o.dan = Math.max(o.dan, /C[123]/.test(x.tang) ? 3 : 2); });
  if (ids.includes('tiem_ren')) o.ren = Math.max(o.ren, t === 'T4' ? 1 : 2); if (ids.includes('xuong_che_tac')) { o.ren = 3; o.pb = true; }
  off.forEach(x => { if (x.lv === 'ren_binh_khi') { o.ren = Math.max(o.ren, /C[123]/.test(x.tang) ? 3 : 2); o.pb = true; } if (['co_quan', 'dao_mon', 'phat_mon'].includes(x.lv)) { o.pb = true; o.ren = Math.max(o.ren, 2); } });
  return o; };
const nutCT = NUT.filter(n => ['T1', 'T2', 'T3', 'T4', 'KDB'].includes(n.tier)), cap = Object.fromEntries(nutCT.map(n => [n.id, CAP(n)]));
const canMake = (n, r) => { const c = cap[n.id]; if (!c) return false; if (r.nghe === 'dan') return c.dan >= r.co_so_cap; if (r.loai === 'phap_bao') return c.ren >= r.co_so_cap && c.pb; return c.ren >= r.co_so_cap; };
// ---- họ công thức + thế lực ưa chuộng ----
const fam = r => r.ho ? r.ho : r.nghe === 'dan' ? (r.loai === 'dan_hoi_hp' ? 'dan_hoi_hp' : r.id) : r.loai === 'vu_khi' ? 'vk_' + r.binh_khi : r.loai === 'phap_bao_ho_than' ? 'ho_than' : 'pb_' + r.ten.replace(/\s*\(.*$/, '');
const PREF = { dan: ['dan_duoc', 'doc_co_vu', 'dao_mon'], vk_quyen: ['phat_mon', 'khat_cai_bang', 'ren_binh_khi'], vk_con: ['khat_cai_bang', 'phat_mon', 'ren_binh_khi'], vk_kiem: ['kiem_dao_phai', 'ren_binh_khi'], vk_dao: ['tho_phi', 'hai_tac_thuy_phi', 'ren_binh_khi', 'hao_toc_khai_mo'], vk_thuong: ['tieu_cuc', 'ren_binh_khi', 'quan_phu'], vk_cung: ['ngu_thu', 'lang_nhan', 'ren_binh_khi'], vk_am_khi: ['doc_co_vu', 'sat_thu_mat_dao', 'ma_giao_sat_thu', 'det_may_am_khi'], ho_than: ['dan_duoc', 'dao_mon', 'phat_mon'], pb: ['dao_mon', 'co_quan', 'phat_mon', 'ren_binh_khi'] };
const prefOf = r => r.nghe === 'dan' ? PREF.dan : r.loai === 'vu_khi' ? PREF['vk_' + r.binh_khi] : r.loai === 'phap_bao_ho_than' ? PREF.ho_than : PREF.pb;
// ---- cường độ nguyên liệu tại nút (từ điểm x08) ----
const I = {}; const addI = (n, it, v) => { (I[n.id] = I[n.id] || {})[it] = (I[n.id][it] || 0) + v; };
J.diem.forEach(p => p.tai_nguyen.forEach(t => nutCT.forEach(n => { const d = Math.hypot(n.x - p.x, n.y - p.y); if (d < p.pham_vi) addI(n, t.id, t.cuong_do * (1 - d / p.pham_vi)); })));
const prodPts = {}; J.diem.forEach(p => p.tai_nguyen.forEach(t => (prodPts[t.id] = prodPts[t.id] || []).push(p)));
const gan = (n, it) => (prodPts[it] || []).some(p => Math.hypot(n.x - p.x, n.y - p.y) <= THAM_SO.ban_kinh_nguyen_lieu || p.quoc_gia === n.quoc_gia);
const feas = (ids, r) => ids.length ? ids.filter(i => gan(NODE[i], r.nguyen_lieu_chinh)).length / ids.length : 0;
const nutVung = V.nut_vung, vungNut = Object.fromEntries(V.vung.map(v => [v.id, v.nut.filter(i => cap[i])]));
const ELEM = { van_diep: { moc: 2, am: 1.5 }, tuyet_son: { bang: 2 }, sa_da: { hoa: 1.6, tho: 1.5, quang: 1.3 }, thiet_lan: { vo: 1.8, phong: 1.4 }, van_thuy: { thuy: 1.8, moc: 1.2 }, phu_hai: { thuy: 1.8, loi: 1.3 }, dai_duc: { tho: 1.2, moc: 1.2 } };
function diemVung(v, r) { const ns = vungNut[v.id] || []; if (!ns.length) return 0; const m = ns.reduce((s, i) => s + Math.min(1, (I[i] || {})[r.nguyen_lieu_chinh] || 0), 0) / ns.length, ph = (r.nguyen_lieu_phu || []).length ? ns.reduce((s, i) => s + (r.nguyen_lieu_phu.reduce((q, it) => q + Math.min(1, (I[i] || {})[it] || 0), 0) / r.nguyen_lieu_phu.length), 0) / ns.length : m;
  const e = ((ELEM[v.quoc_gia] || {})[(NLI[r.nguyen_lieu_chinh] || {}).nguyen_to]) || 1; return (0.15 + 0.6 * m + 0.25 * ph) * e; }
const capable = (v, r) => (vungNut[v.id] || []).filter(i => canMake(NODE[i], r));
// ---- chế độ bổ sung (--bo-sung): phân riêng 52 món pháp bảo bị động (184 §3.8, x33) theo cùng quy tắc, hạt riêng, ghi ra file riêng; KHÔNG đụng phân bố cũ. ----
if (process.argv.includes('--bo-sung')) {
  const MOI = JSON.parse(fs.readFileSync(path.join(DL, 'cong_thuc_phap_bao.json'), 'utf8')).cong_thuc, CU = JSON.parse(fs.readFileSync(path.join(DL, 'cong_thuc_phan_bo.json'), 'utf8')).cong_thuc;
  s0 = THAM_SO.seed + 184;
  const tlNodes = {}; NUT.forEach(n => (n.the_luc || []).forEach(k => { if (TL[k] && cap[n.id]) (tlNodes[k] = tlNodes[k] || new Set()).add(n.id); }));
  const tlList = Object.entries(TL).filter(([k, x]) => /^C[123]$/.test(x.tang) && PREF.pb.includes(x.linh_vuc) && tlNodes[k]);
  const P = {}, moi = MOI.map(r => (P[r.id] = { r, lop: null, vung: new Set(), tl: [] }));
  // phần giữ cho sự kiện ở dải 4, 5: đúng tỉ lệ của phân bố cũ
  [5, 4].forEach(d => { const cu = CU.filter(x => x.dai === d), c = shuffle(MOI.filter(r => r.dai === d)); c.slice(0, Math.round(c.length * cu.filter(x => x.lop === 'su_kien').length / cu.length)).forEach(r => { P[r.id].lop = 'su_kien'; }); });
  MOI.filter(r => r.dai >= 4 && !P[r.id].lop).forEach(r => { const take = tlList.filter(([k]) => [...tlNodes[k]].some(i => canMake(NODE[i], r))); const n = r.dai === 5 ? 1 : 1 + (rnd() < 0.5 ? 1 : 0), pool = take.slice();
    for (let i = 0; i < n && pool.length; i++) { const x = pickW(pool, pool.map(([, t]) => (1 / (1 + PREF.pb.indexOf(t.linh_vuc))) * (t.tang === 'C1' ? 3 : t.tang === 'C2' ? 2 : 1))); P[r.id].tl.push(x[0]); pool.splice(pool.indexOf(x), 1); } P[r.id].lop = 'the_luc'; });
  MOI.filter(r => !P[r.id].lop).sort((a, b) => a.dai - b.dai).forEach(r => {
    const truoc = MOI.find(x => x.pb === r.pb && x.dai === r.dai - 1), pvs = truoc && ['pho_thong', 'vung'].includes(P[truoc.id].lop) ? P[truoc.id].vung : null;
    let cand = V.vung.filter(v => capable(v, r).length && (!pvs || pvs.has(v.id))); const p = P[r.id];
    if (r.dai === 2) { p.lop = 'pho_thong'; const mx = Math.max(...cand.map(v => diemVung(v, r)), 0.01); cand.forEach(v => { if (rnd() < THAM_SO.pho_dai2_xs[0] + (THAM_SO.pho_dai2_xs[1] - THAM_SO.pho_dai2_xs[0]) * diemVung(v, r) / mx) p.vung.add(v.id); });
      Object.keys(TENQ).forEach(q => { if (![...p.vung].some(i => VUNG[i].quoc_gia === q)) { const c = cand.filter(v => v.quoc_gia === q).sort((x, y) => diemVung(y, r) - diemVung(x, r))[0]; if (c) p.vung.add(c.id); } }); }
    else { p.lop = 'vung'; const k = THAM_SO.vung_dai3[0] + Math.floor(rnd() * (THAM_SO.vung_dai3[1] - THAM_SO.vung_dai3[0] + 1)), pool = cand.slice(); while (p.vung.size < k && pool.length) { const v = pickW(pool, pool.map(v => Math.pow(diemVung(v, r), 2) + 0.01)); p.vung.add(v.id); pool.splice(pool.indexOf(v), 1); } } });
  const out = moi.map(p => { const r = p.r; let ns = []; if (p.lop === 'the_luc') p.tl.forEach(k => ns.push(...[...tlNodes[k]].filter(i => canMake(NODE[i], r)))); else if (p.lop !== 'su_kien') p.vung.forEach(v => ns.push(...capable(VUNG[v], r))); ns = [...new Set(ns)];
    return { id: r.id, ten: r.ten, nghe: r.nghe, loai: r.loai, dai: r.dai, co_so_cap: r.co_so_cap, ho: fam(r), lop: p.lop, vung: [...p.vung], the_luc: p.tl, nut_che: ns, so_nut: ns.length, kha_thi_nguyen_lieu: ns.length ? +(ns.filter(i => gan(NODE[i], r.nguyen_lieu_chinh)).length / ns.length).toFixed(2) : null }; });
  const hong = out.filter(x => x.lop !== 'su_kien' && !x.so_nut).map(x => x.id);
  fs.writeFileSync(path.join(DL, 'cong_thuc_phan_bo_phap_bao.json'), JSON.stringify({ ghi_chu: 'ĐỀ XUẤT (chưa duyệt). Phân bố 52 món pháp bảo bị động, sinh bởi node tools/he/x11_phan_bo_cong_thuc.js --bo-sung, hạt ' + (THAM_SO.seed + 184) + '.', cong_thuc: out }, null, 1) + '\n');
  const dem = {}; out.forEach(x => { dem[x.dai + '/' + x.lop] = (dem[x.dai + '/' + x.lop] || 0) + 1; });
  console.log(out.length + ' công thức mới', JSON.stringify(dem), '· không có nơi chế: ' + (hong.join() || 'không')); process.exit(hong.length ? 1 : 0);
}
// ---- phân lớp ----
const byFam = {}; CT.forEach(r => (byFam[fam(r)] = byFam[fam(r)] || []).push(r)); Object.values(byFam).forEach(l => l.sort((x, y) => x.dai - y.dai));
const prev = r => { const l = byFam[fam(r)], i = l.indexOf(r); return i > 0 ? l[i - 1] : null; };
const lop = {}, plan = {}; CT.forEach(r => { plan[r.id] = { r, lop: null, vung: new Set(), qg: null, tl: [], ly_do: '' }; });
// sự kiện: dải 5 và 4
[5, 4].forEach(d => { const c = shuffle(CT.filter(r => r.dai === d)), k = THAM_SO.su_kien[d]; c.slice(0, k).forEach(r => { plan[r.id].lop = 'su_kien'; plan[r.id].ly_do = 'giữ cho cơ duyên / bí cảnh / thưởng: không thế lực nào bán hoặc dạy'; }); });
// quốc gia: mỗi nước 2 công thức dải 3–4 (ưu tiên dải 4)
const nations = Object.keys(TENQ), nc = {}; { const free = d => CT.filter(r => r.dai === d && !plan[r.id].lop); const order = shuffle(nations);
  for (let pass = 0; pass < THAM_SO.quoc_gia_moi_nuoc; pass++) for (const q of order) { const pool = (pass === 0 ? free(4) : []).concat(free(3)).filter(r => !(nc[q] || []).some(x => fam(x) === fam(r)));
    if (!pool.length) continue; const sc = pool.map(r => Math.max(0.05, Math.max(...V.vung.filter(v => v.quoc_gia === q).map(v => capable(v, r).length ? diemVung(v, r) : 0))));
    const fz = pool.map(r => Math.pow(0.1 + feas(nutCT.filter(n => n.quoc_gia === q && canMake(n, r)).map(n => n.id), r), 2)); const r = pickW(pool, sc.map((x, i) => x * x * fz[i])); plan[r.id].lop = 'quoc_gia'; plan[r.id].qg = q; (nc[q] = nc[q] || []).push(r); plan[r.id].ly_do = 'đặc sản ' + TENQ[q] + ': chỉ nút trong nước này chế / dạy'; } }
// thế lực: còn lại dải 5, 4
const tlList = Object.entries(TL).filter(([, x]) => /^C[123]$/.test(x.tang)), tlNodes = {}; NUT.forEach(n => (n.the_luc || []).forEach(k => { if (TL[k] && cap[n.id]) (tlNodes[k] = tlNodes[k] || new Set()).add(n.id); })); const dung = {};
CT.filter(r => r.dai >= 4 && !plan[r.id].lop).forEach(r => { const pf = prefOf(r), cand = tlList.filter(([k, x]) => pf.includes(x.linh_vuc) && tlNodes[k] && [...tlNodes[k]].some(i => canMake(NODE[i], r)));
  const take = cand.length ? cand : tlList.filter(([k, x]) => ['ren_binh_khi', 'dan_duoc', 'dao_mon'].includes(x.linh_vuc) && tlNodes[k]);
  const n = r.dai === 5 ? 1 : 1 + (rnd() < 0.5 ? 1 : 0), chosen = []; const pool = take.slice(); for (let i = 0; i < n && pool.length; i++) { const w = pool.map(([k, x]) => (pf.indexOf(x.linh_vuc) < 0 ? 0.2 : 1 / (1 + pf.indexOf(x.linh_vuc))) * (x.tang === 'C1' ? 1.4 : 1) / (1 + (dung[k] || 0)) * Math.pow(0.1 + feas([...(tlNodes[k] || [])].filter(i => canMake(NODE[i], r)), r), 2)); const p = pickW(pool, w); chosen.push(p); pool.splice(pool.indexOf(p), 1); dung[p[0]] = (dung[p[0]] || 0) + 1; }
  plan[r.id].lop = 'the_luc'; plan[r.id].tl = chosen.map(x => x[0]); plan[r.id].ly_do = 'thế lực chuyên nghề giữ: ' + chosen.map(x => x[1].ten).join(', '); });
// vùng (dải 3 còn lại) và phổ thông (dải 1–2)
CT.filter(r => !plan[r.id].lop).forEach(r => { const pv = prev(r), pvs = pv && plan[pv.id].lop === 'pho_thong' || pv && plan[pv.id].lop === 'vung' ? plan[pv.id].vung : null;
  let cand = V.vung.filter(v => capable(v, r).length && (!pvs || pvs.has(v.id)));
  if (r.dai <= 1) { plan[r.id].lop = 'pho_thong'; cand.forEach(v => plan[r.id].vung.add(v.id)); plan[r.id].ly_do = 'dải 1: mọi vùng có cơ sở đủ cấp'; return; }
  if (r.dai === 2) { plan[r.id].lop = 'pho_thong'; const mx = Math.max(...cand.map(v => diemVung(v, r)), 0.01); cand.forEach(v => { const p = THAM_SO.pho_dai2_xs[0] + (THAM_SO.pho_dai2_xs[1] - THAM_SO.pho_dai2_xs[0]) * diemVung(v, r) / mx; if (rnd() < p) plan[r.id].vung.add(v.id); });
    nations.forEach(q => { if (![...plan[r.id].vung].some(i => VUNG[i].quoc_gia === q)) { const c = cand.filter(v => v.quoc_gia === q).sort((x, y) => diemVung(y, r) - diemVung(x, r))[0]; if (c) plan[r.id].vung.add(c.id); } }); plan[r.id].ly_do = 'dải 2: phần lớn vùng, mỗi nước ≥ 1 vùng'; return; }
  plan[r.id].lop = 'vung'; const k = THAM_SO.vung_dai3[0] + Math.floor(rnd() * (THAM_SO.vung_dai3[1] - THAM_SO.vung_dai3[0] + 1)), pool = cand.slice(); while (plan[r.id].vung.size < k && pool.length) { const v = pickW(pool, pool.map(v => Math.pow(diemVung(v, r), 2) + 0.01)); plan[r.id].vung.add(v.id); pool.splice(pool.indexOf(v), 1); } plan[r.id].ly_do = 'dải 3: ' + plan[r.id].vung.size + ' vùng, ưu tiên nơi có nguyên liệu'; });
// quốc gia dải 4: đảm bảo nước có bản dải 3 cùng họ (nếu có)
CT.filter(r => plan[r.id].lop === 'quoc_gia').forEach(r => { plan[r.id].vung = new Set(V.vung.filter(v => v.quoc_gia === plan[r.id].qg && capable(v, r).length).map(v => v.id)); const pv = prev(r); if (pv && plan[pv.id].lop === 'vung') V.vung.filter(v => v.quoc_gia === plan[r.id].qg && capable(v, pv).length).forEach(v => plan[pv.id].vung.add(v.id)); });
// ---- nơi chế ----
const noi = {}; CT.forEach(r => { const p = plan[r.id]; let ns = []; if (p.lop === 'su_kien') ns = []; else if (p.lop === 'the_luc') { p.tl.forEach(k => [...(tlNodes[k] || [])].forEach(i => { if (canMake(NODE[i], r)) ns.push(i); })); if (!ns.length) p.tl.forEach(k => [...(tlNodes[k] || [])].forEach(i => { const c = cap[i]; if ((r.nghe === 'dan' ? c.dan : c.ren) >= r.co_so_cap - 1 && (r.nghe === 'dan' || c.ren >= 1)) ns.push(i); })); p.ha_cap = !ns.length || ns.some(i => !canMake(NODE[i], r)); }
  else p.vung.forEach(vid => (vungNut[vid] || []).forEach(i => { if (canMake(NODE[i], r)) ns.push(i); })); noi[r.id] = [...new Set(ns)]; });
// ---- kiểm: nguyên liệu chính gần nơi chế ----
const kha = {}; let tongHolder = 0, khaHolder = 0; CT.forEach(r => { const ns = noi[r.id]; const ok = ns.filter(i => gan(NODE[i], r.nguyen_lieu_chinh)).length; kha[r.id] = ns.length ? ok / ns.length : null; tongHolder += ns.length; khaHolder += ok; });
// ---- thống kê ----
const LOP = { pho_thong: 'Phổ thông (dải 1–2)', vung: 'Theo vùng (dải 3)', quoc_gia: 'Độc quyền quốc gia', the_luc: 'Độc quyền thế lực', su_kien: 'Giữ cho sự kiện' };
const dem = {}; CT.forEach(r => { dem[plan[r.id].lop] = (dem[plan[r.id].lop] || 0) + 1; });
const tenTL = k => (TL[k] || {}).ten || k, tenV = id => (VUNG[id] || {}).ten || id;
const perNode = {}; nutCT.forEach(n => { perNode[n.id] = CT.filter(r => noi[r.id].includes(n.id)).map(r => r.id); });
const nutCoCS = nutCT.filter(n => cap[n.id].dan || cap[n.id].ren);
const byTier = {}; nutCoCS.forEach(n => { (byTier[n.tier] = byTier[n.tier] || []).push(perNode[n.id].length); });
const qgStat = nations.map(q => { const ns = nutCoCS.filter(n => n.quoc_gia === q).map(n => n.id), set = new Set(); ns.forEach(i => perNode[i].forEach(x => set.add(x))); const L = {}; set.forEach(x => { const l = plan[x].lop; L[l] = (L[l] || 0) + 1; }); const vk = new Set(); set.forEach(x => { const r = plan[x].r; if (r.loai === 'vu_khi') vk.add(r.binh_khi); });
  return { q, nut: ns.length, tong: set.size, L, vk: vk.size, dan: [...set].filter(x => plan[x].r.nghe === 'dan').length, dai: [1, 2, 3, 4, 5].map(d => [...set].filter(x => plan[x].r.dai === d).length) }; });
const khongNoi = CT.filter(r => plan[r.id].lop !== 'su_kien' && !noi[r.id].length).map(r => r.id), nutThieu = nutCoCS.filter(n => !perNode[n.id].length).map(n => n.ten);
const loi = []; if (khongNoi.length) loi.push('công thức không có nơi chế: ' + khongNoi.join(', ')); if (nutThieu.length) loi.push('nút có cơ sở nhưng không biết công thức nào: ' + nutThieu.length);
// ---- ghi ----
const outCT = CT.map(r => { const p = plan[r.id]; return { id: r.id, ten: r.ten, nghe: r.nghe, loai: r.loai, dai: r.dai, co_so_cap: r.co_so_cap, ho: fam(r), lop: p.lop, quoc_gia: p.qg, vung: [...p.vung], the_luc: p.tl, nut_che: noi[r.id], so_nut: noi[r.id].length, kha_thi_nguyen_lieu: kha[r.id], ly_do: p.ly_do }; });
const outNut = Object.fromEntries(nutCT.map(n => [n.id, { ten: n.ten, quoc_gia: n.quoc_gia, vung: nutVung[n.id], cap: n.tier, co_so: cap[n.id], cong_thuc: perNode[n.id] }]));
fs.writeFileSync(path.join(DL, 'cong_thuc_phan_bo.json'), JSON.stringify({ ghi_chu: 'ĐỀ XUẤT 2026-12-02 (chưa duyệt). Sinh bởi tools/he/x11_phan_bo_cong_thuc.js, hạt ' + THAM_SO.seed + '. Bước 1: phân công thức; bước 2: tiêu thụ nguyên liệu; bước 3: phân phối thành phẩm.', tham_so: THAM_SO, cong_thuc: outCT, nut: outNut, loi }) + '\n');
const csv = rows => '﻿' + rows.map(r => r.map(c => { c = c == null ? '' : String(c); return /[",\n;]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(',')).join('\r\n') + '\r\n';
fs.mkdirSync(path.join(ROOT, 'the_gioi', 'xuat'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'the_gioi', 'xuat', 'cong-thuc-phan-bo.csv'), csv([['ID', 'Công thức', 'Nghề', 'Loại', 'Họ', 'Dải', 'Cơ sở cấp', 'Lớp', 'Quốc gia', 'Vùng giữ', 'Thế lực giữ', 'Số nút chế được', 'Nguyên liệu chính', 'Khả thi nguyên liệu', 'Lý do']].concat(outCT.map(c => [c.id, c.ten, c.nghe, c.loai, c.ho, c.dai, c.co_so_cap, LOP[c.lop], TENQ[c.quoc_gia] || '', c.vung.map(tenV).join('; '), c.the_luc.map(tenTL).join('; '), c.so_nut, (NLI[CT.find(r => r.id === c.id).nguyen_lieu_chinh] || {}).ten, c.kha_thi_nguyen_lieu == null ? '' : Math.round(c.kha_thi_nguyen_lieu * 100) + '%', c.ly_do]))));
fs.writeFileSync(path.join(ROOT, 'the_gioi', 'xuat', 'nut-cong-thuc.csv'), csv([['Nút ID', 'Nút', 'Cấp', 'Quốc gia', 'Vùng', 'Cơ sở đan', 'Cơ sở rèn', 'Pháp bảo', 'Số công thức', 'Công thức']].concat(nutCT.filter(n => cap[n.id].dan || cap[n.id].ren).map(n => [n.id, n.ten, n.tier, TENQ[n.quoc_gia] || '', tenV(nutVung[n.id]), cap[n.id].dan, cap[n.id].ren, cap[n.id].pb ? 'có' : '', perNode[n.id].length, perNode[n.id].map(i => plan[i].r.ten).join('; ')]))));
const pc = x => (x * 100).toFixed(0) + '%', avg = l => l.reduce((s, x) => s + x, 0) / l.length;
const ex = c => outCT.filter(x => x.lop === c).sort((p, q) => p.dai - q.dai || p.id.localeCompare(q.id));
const L = ['# Phân bổ công thức (đan + rèn) theo vùng, quốc gia, thế lực, sự kiện — bước 1 — 2026-12-02', '',
  '> **[ĐỀ XUẤT, SINH TỰ ĐỘNG bởi `tools/he/x11_phan_bo_cong_thuc.js`; chưa duyệt; chưa nối game; SỐ TẠM]** Theo yêu cầu: phân công thức trước, rồi dựa vào đó tính mức tiêu thụ nguyên liệu (bước 2) và phân phối ngược thành phẩm về các nút (bước 3). Dữ liệu `du_lieu/cong_thuc_phan_bo.json`; CSV `the_gioi/xuat/cong-thuc-phan-bo.csv`, `nut-cong-thuc.csv`.', '',
  '## 1. Nguyên tắc', `- **${CT.length} công thức**: 81 gốc (17 đan, 35 vũ khí, 24 pháp bảo, 5 hộ thân; đã duyệt 2026-11-20) + ${CT.filter(r => r.bien_the).length} **biến thể dùng vật rớt yêu thú** (x13, \`du_lieu/cong_thuc_them_yeu_thu.json\`, đề xuất 2026-12-02: vũ khí từ cốt / vuốt / chưởng / vũ / nọc, pháp bảo hộ thể từ bì / giáp / vảy, đan từ huyết / tâm / mật / dịch). Cơ sở cấp 1 / 2 / 3 theo dải (1–2 / 3–4 / 5).`,
  '- **Cơ sở của nút** (suy từ địa điểm có sẵn): đan = y quán (T4 cấp 1, trấn trở lên cấp 2), y đường (tông môn) cấp 2, văn phòng đan dược cấp 3 nếu C1–C3; rèn = tiệm rèn (cấp 1 / 2), xưởng chế tác cấp 3, văn phòng rèn binh khí cấp 3 nếu C3; **pháp bảo** cần xưởng chế tác hoặc văn phòng cơ quan / đạo môn / phật môn / rèn binh khí.',
  `- **5 lớp**: phổ thông (dải 1 mọi vùng; dải 2 phần lớn vùng, mỗi nước ≥ 1 vùng) · theo vùng (dải 3: 3–5 vùng, ưu tiên nơi có nguyên liệu) · **độc quyền quốc gia** (${THAM_SO.quoc_gia_moi_nuoc} / nước, dải 3–4, ưu tiên hệ nguyên liệu của nước) · **độc quyền thế lực** (dải 4–5 còn lại, thế lực chuyên nghề C1–C3: kiếm đạo → kiếm, phật môn / cái bang → quyền / côn, ngư thú / lang nhân → cung, độc cổ vu / sát thủ → ám khí, đan dược → đan / hộ mệnh, đạo môn / cơ quan → pháp bảo) · **giữ cho sự kiện** (${THAM_SO.su_kien[5]} công thức dải 5 + ${THAM_SO.su_kien[4]} dải 4: không ai giữ; nguyên liệu quý đi kênh đấu giá / thưởng / bí cảnh).`,
  '- Họ công thức có **thang dải**: bản dải cao của vùng / quốc gia chỉ nằm ở nơi đã có bản thấp hơn cùng họ.', '',
  '## 2. Kết quả', '| Lớp | Số công thức |', '|---|---|', ...Object.keys(LOP).map(k => `| ${LOP[k]} | ${dem[k] || 0} |`), '',
  `- Nút có cơ sở chế: ${nutCoCS.length}; số công thức mỗi nút (TB): ${Object.entries(byTier).map(([k, v]) => k + ' ' + (avg(v)).toFixed(1)).join(' · ')}.`, `- Nơi chế khả thi về nguyên liệu chính (cùng nước hoặc ≤ ${THAM_SO.ban_kinh_nguyen_lieu} đơn vị bản đồ có điểm sản): **${pc(khaHolder / tongHolder)}** (${khaHolder} / ${tongHolder} cặp công thức–nút).`, `- Kiểm: ${loi.length ? loi.join('; ') : 'mọi công thức không phải "sự kiện" đều có nơi chế; mọi nút có cơ sở đều biết ít nhất 1 công thức'}.`, '',
  '### Theo quốc gia (công thức chế được trong nước)', '| Quốc gia | Nút có cơ sở | Tổng | Đan | Loại vũ khí | Dải 1 / 2 / 3 / 4 / 5 | Phổ thông | Vùng | Quốc gia | Thế lực |', '|---|---|---|---|---|---|---|---|---|---|', ...qgStat.map(s => `| ${TENQ[s.q]} | ${s.nut} | ${s.tong} | ${s.dan} | ${s.vk}/7 | ${s.dai.join(' / ')} | ${s.L.pho_thong || 0} | ${s.L.vung || 0} | ${s.L.quoc_gia || 0} | ${s.L.the_luc || 0} |`), '',
  '### Độc quyền quốc gia', '| Công thức | Dải | Nước | Nút chế được | Nguyên liệu chính khả thi |', '|---|---|---|---|---|', ...ex('quoc_gia').map(c => `| ${c.ten} | ${c.dai} | ${TENQ[c.quoc_gia]} | ${c.so_nut} | ${c.kha_thi_nguyen_lieu == null ? '—' : pc(c.kha_thi_nguyen_lieu)} |`), '',
  '### Độc quyền thế lực', '| Công thức | Dải | Thế lực | Nút chế được | Khả thi |', '|---|---|---|---|---|', ...ex('the_luc').map(c => `| ${c.ten} | ${c.dai} | ${c.the_luc.map(tenTL).join(', ')} | ${c.so_nut}${plan[c.id].ha_cap ? ' (hạ cấp cơ sở)' : ''} | ${c.kha_thi_nguyen_lieu == null ? '—' : pc(c.kha_thi_nguyen_lieu)} |`), '',
  '### Giữ cho sự kiện (không phân bổ)', ...ex('su_kien').map(c => `- ${c.ten} (dải ${c.dai}, ${c.ho})`), '',
  '### Theo vùng (dải 3)', '| Công thức | Vùng giữ | Nút chế được |', '|---|---|---|', ...ex('vung').map(c => `| ${c.ten} | ${c.vung.map(tenV).join(', ')} | ${c.so_nut} |`), '',
  '## 3. Việc kế (chuỗi 3 bước)', '- **Bước 2 — tiêu thụ nguyên liệu**: mỗi nút chế được công thức nào thì có thể tiêu thụ nguyên liệu của công thức đó theo cầu thành phẩm (dân ảo + thế lực + người chơi); nguyên liệu bán ở chợ nút sinh ra từ đây, thay cho cầu cố định / đầu người của x10.',
  '- **Bước 3 — phân phối ngược thành phẩm**: thành phẩm chế ở nút có công thức, thương đoàn chở **thành phẩm** (đan, vũ khí, pháp bảo) đến nút chưa có công thức; nguyên liệu chỉ chở đến nút có xưởng.',
  '- **Cần chốt**: số công thức độc quyền / sự kiện; có cho công thức dải 3 bán ở Trân Bảo Các / Công Pháp Các của vùng giữ hay chỉ thầy thế lực dạy.'];
fs.writeFileSync(path.join(ROOT, 'the_gioi', '100-phan-bo-cong-thuc.md'), L.join('\n') + '\n');
console.log(JSON.stringify(dem), '| nút có cơ sở', nutCoCS.length, JSON.stringify(Object.fromEntries(Object.entries(byTier).map(([k, v]) => [k, +avg(v).toFixed(1)]))), '| khả thi', pc(khaHolder / tongHolder), '| lỗi', loi.length, loi.join(' | '));
qgStat.forEach(s => console.log(TENQ[s.q].padEnd(10), 'nút', s.nut, 'tổng', s.tong, 'đan', s.dan, 'vũ khí', s.vk, 'dải', s.dai.join('/'), JSON.stringify(s.L)));
