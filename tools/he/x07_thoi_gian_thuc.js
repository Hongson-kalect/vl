// x07 — thử mô hình HỒI CHIÊU THỜI GIAN THỰC so với ATB theo lượt (CHIEN.danhThuan). Chỉ công cụ, không sửa game.
// Chạy: N=300 node tools/he/x07_thoi_gian_thuc.js (từ D:\Code\Game). Người chơi không thuốc, không thu liễm, hệ Thủy.
const vm = require('vm'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), N = +process.env.N || 300;
const sb = { console, Math }; sb.window = sb; vm.createContext(sb);
let seed = 12345; sb.rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
sb.mod = () => 1; sb.log = () => {}; sb.mx = k => sb.NV.max(k); sb.ddTroiGio = () => {}; sb.DATA = { gia_base: [] };
sb.S = { nac: 3, kn: {}, kn_van: [], tc: {}, pv: {}, tl: 0, tam: 0, hp: 0, nc: 0, khi_van: 50, thuong: [], buff: [], tag: [], tui: {}, ngay: 1, vai: '' };
['data_he.js', 'he/xuat_than.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/thuong.js', 'he/chien.js', 'he/mo_khoa.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', f), 'utf8'), sb, { filename: f }));
const { NV, KN, CHIEN } = sb, S = sb.S, L = sb.DATA_HE.ky_nang, RK = { ha: 1, trung: 2, thuong: 3, cuc: 4 }, CFO = CHIEN.CF;
const KF = sb.DATA_HE.ky_nang_khung || {}, TT_XAU = KF.trang_thai_xau || {}, NT = new Set((KF.khac || []).map(x => x.manh + '>' + x.yeu));
const hasHe = e => e && e !== 'vo', kep = (v, a, b) => Math.max(a, Math.min(b, v));
const khacHe = (a, d) => !hasHe(a) || !hasHe(d) ? 1 : NT.has(a + '>' + d) ? CFO.khacManh : NT.has(d + '>' + a) ? CFO.khacYeu : 1;
const heSoTang = (k, tang) => { const n = Math.max(1, k.so_tang || 1); return n === 1 ? 1 : 0.4 * Math.pow(2.5, (tang - 1) / (n - 1)); };

// ---- hằng mô hình mới (tạm) ----
const CF = { cdA: +process.env.CDA || 2.5, cdB: process.env.CDB ? +process.env.CDB : 1, tRa: 0.6, tRaBan: 0.4, hpTran: +process.env.HPT || 3.5, hpTranD: { 5: +process.env.HPD5 || 5, 9: +process.env.HPD9 || 7.5 }, gcd: 0.2, nhipCB: 1.0, comboT: 1.5, comboHe: 0.2, comboTT: 0.3, comboTTxs: 1.5, coBanHs: 0.5, dt: 0.05, tMax: 90, heSoO: [0.5, 1, 1.5, 2, 2.5, 3], cdDauTi: 0.5, thuongCd: 1.2, trangThai: 3, dotTick: 1, stun: 1, hoiNcGiay: 0.04, vatKhoa: 0.5 };

// ---- bộ kĩ năng mẫu (như x06) ----
const chon = (n, loai, phams, f) => L.filter(k => k.kich_hoat !== false && k.loai === loai && phams.includes(k.pham) && (k.nac_bat_dau || 1) <= n && (!f || f(k)) && k.hieu_ung_chu_dong && k.hieu_ung_chu_dong.length)
  .sort((a, b) => RK[b.pham] - RK[a.pham] || b.nac_bat_dau - a.nac_bat_dau)[0];
const coTT = (k, ids) => ((k.hieu_ung_chu_dong[0].trang_thai_xau) || []).some(s => ids.includes(s.trang_thai));
function bo(n, kieu, he) {
  if (kieu === 'd') {   // bộ khống chế: Quyền (choáng) + Lôi (tê liệt) + Băng (chậm) + công pháp hệ Thủy
    const ph = ['ha', 'trung'], pb = (loai, ids) => chon(n, loai, ph, k => k.nguon === 'pho_bien' && coTT(k, ids));
    return [pb('vo_ki', ['choang']), pb('cong_phap', ['te_liet']), pb('cong_phap', ['cham']), chon(n, 'cong_phap', ['trung', 'thuong'], k => k.nguyen_to === he)].filter(Boolean).map(k => [k, 3]);
  }
  const ph = kieu === 'b' ? ['ha'] : ['trung', 'thuong'], t = kieu === 'b' ? 2 : 3;
  const r = [chon(n, 'cong_phap', ph, k => k.nguyen_to === he), chon(n, 'vo_ki', ph, k => k.binh_khi === 'kiem')];
  if (kieu === 'c') { r.push(chon(n, 'tam_phap', ph, k => k.nguyen_to === he)); r.push(chon(n, 'cong_phap', ph, k => k.nguyen_to === 'moc')); }
  return r.filter(Boolean).map(k => [k, t]);
}
function datTa(n, kieu, he) {
  S.nac = n; S.kn = {}; S.kn_van = []; S.buff = []; S.tag = []; S.tui = {}; S.thuong = []; S.pv = {};
  bo(n, kieu, he).forEach(([k, t]) => { S.kn[k.id] = { tang: Math.min(t, k.so_tang), td: 0 }; S.kn_van.push(k.id); });
  S.hp = NV.max('khi_huyet'); S.nc = NV.max('noi_cong'); S.tl = NV.max('the_luc'); S.tam = NV.max('tam_luc');
}

// ---- động cơ thời gian thực ----
const clone = f => Object.assign({}, f, { cs: Object.assign({}, f.cs), ky: f.ky.map(x => Object.assign({}, x)), tt: JSON.parse(JSON.stringify(f.tt || {})), buff: (f.buff || []).map(x => Object.assign({}, x)) });
const csHd = (f, k) => {
  let v = f.cs[k] || 0; if (k === 'xuyen_giap' || k === 'hut_mau') return v + f.buff.filter(b => b.cs === k).reduce((a, b) => a + b.v, 0);
  let m = 1 + f.buff.filter(b => b.cs === k).reduce((a, b) => a + b.v, 0);
  Object.keys(f.tt).forEach(id => { const gm = CFO.giam[id]; if (gm && gm[k]) m -= gm[k] * f.tt[id].tang; });
  return v * Math.max(CFO.sanDebuff, m);
};
const tg = (f, id) => (f.tt[id] && f.tt[id].tang) || 0;
// opt: {bienThe:'A'|'B', nacTa, cdFix:[giây..] (ép hồi chiêu cho ví dụ), dichBatTu, ngoai, nguong, log}
function thoiGianThuc(ta0, dich0, opt) {
  const R = opt.rnd || sb.rnd, ta = clone(ta0), dich = clone(dich0), B = opt.bienThe === 'B', C = ['C', 'D', 'E'].includes(opt.bienThe), D = opt.bienThe === 'D', E = opt.bienThe === 'E', ngoai = (opt.ngoai || []).map(x => Object.assign({}, x)), nguong = opt.nguong !== undefined ? opt.nguong : CFO.nguong;
  const cdC = hd => hd.muc_tieu === 'ban_than' ? (hd.thoi_gian_nhip || CFO.nhipBuff) + 2 : CF.cdA * (hd.he_so_sat_thuong || 1) + CF.cdB;
  const st = { wait: 0, combo: { ta: 0, dich: 0 }, basic: { ta: 0, dich: 0 }, nBasic: { ta: 0, dich: 0 }, nCombo: { ta: 0, dich: 0 }, stall: [0, 0, 0, 0, 0, 0], act: 0, casts: { ta: [], dich: [] }, dmg: { ta: 0, dich: 0 }, stunT: { ta: 0, dich: 0 }, stunN: { ta: 0, dich: 0 }, truot: 0, nCast: 0, log: [] };
  if (opt.hpTran) [ta, dich].forEach(f => { f.hp *= opt.hpTran; f.hpMax *= opt.hpTran; });
  [ta, dich].forEach(f => {
    f.busy = 0; f.tocChuan = NV.goc(f === ta ? opt.nacTa : dich0.lv).toc_do; f.stunT = 0; f.lock = 0; f.dotAcc = 0; f.vat = 0;
    f.ky.forEach((x, i) => {
      const hd = x.hd, goc = hd.muc_tieu === 'ban_than' ? (hd.thoi_gian_nhip || CFO.nhipBuff) + 2 : 1 + 1.5 * (hd.he_so_sat_thuong || 1);
      x.need = opt.cdFix && f === ta ? opt.cdFix[i] : C ? cdC(hd) : goc * CF.heSoO[Math.min(i, 5)]; x.prog = CF.cdDauTi * x.need;
    });
    const nCB = E ? (opt.nhipCB || CF.nhipCB) : CF.thuongCd; f.thuong = { need: nCB, prog: CF.cdDauTi * nCB };
  });
  const du = (f, hd) => { const t = hd.tieu_hao || {}; return (t.the_luc || 0) <= f.tl && ((t.tam_luc || 0) + (t.thuc_hai || 0)) <= f.tam && (t.khi_huyet || 0) < f.hp; };
  const nhan = (f, d) => { f.hp -= d; };
  function ra(f, o, x, ti, ex) {   // trả số trạng thái mới gây lên địch
    ex = ex || {}; let moi = 0;
    ti = ti || 1; const hd = x ? x.hd : null, hs = hd ? (hd.he_so_sat_thuong || 1) * ti * (CFO.tangDon + (1 - CFO.tangDon) * heSoTang(x.k, x.tang)) : (ex.hsFix || 1);
    const atk = csHd(f, 'tan_cong') * f.hop, p = kep(csHd(f, 'chinh_xac') / (csHd(f, 'chinh_xac') + csHd(o, 'ne_tranh') * CFO.neHeSo), CFO.truotMin, CFO.truotMax);
    if (R() >= p) { st.truot++; return 0; }
    const kv = u => Math.max(0.5, 1 + (u.khi_van - 50) / 200), A = csHd(f, 'hoi_tam') * kv(f), D = csHd(o, 'hoi_tam') * kv(o);
    const crit = R() < (A + D > 0 ? A / (A + D) : 0.5) * CFO.critScale;
    const def = Math.max(0, csHd(o, 'phong_ngu') * (1 - kep((hd ? hd.xuyen_giap || 0 : 0) + csHd(f, 'xuyen_giap'), 0, 1)));
    let d = atk * hs * (1 - CFO.ngauNhien + 2 * CFO.ngauNhien * R()) * atk / (atk + def);
    if (x) {
      const tl = hd.ti_le_sat_thuong_nguyen_to, el = tl != null ? x.k.nguyen_to_phu : x.k.nguyen_to, ph = tl != null ? tl : (hasHe(el) ? 1 : 0);
      if (hasHe(el) && ph > 0) { const kh = khacHe(el, o.he), wet = 1 + (CFO.amUot[el] || 0) * tg(o, 'am_uot'); d *= (1 - ph) + ph * kh * Math.max(0, wet); }
    }
    if (ex.bonus) d *= 1 + ex.bonus;
    if (crit) d *= CFO.chiMang;
    d = Math.max(1, Math.round(d)); if (ex.bonus) { st.combo[f.ben] += d * ex.bonus / (1 + ex.bonus); st.nCombo[f.ben]++; } if (!x) st.basic[f.ben] += d; if (!(opt.dichBatTu && o === dich)) nhan(o, d); st.dmg[f.ben] += d; const hut = csHd(f, 'hut_mau'); if (hut > 0) f.hp = Math.min(f.hpMax, f.hp + d * hut);
    if (hd && ti >= 1) (hd.trang_thai_xau || []).forEach(s => {
      const def2 = TT_XAU[s.trang_thai]; if (!def2 || R() >= Math.min(1, s.xac_suat * (ex.ttMul || 1))) return; moi++;
      const stunIt = () => { if (o.stunT <= 0) st.stunN[o.ben]++; o.stunT = Math.max(o.stunT, CF.stun); };
      if (s.trang_thai === 'choang' || s.trang_thai === 'dong_bang') { stunIt(); return; }
      const tt = o.tt[s.trang_thai] || (o.tt[s.trang_thai] = { tang: 0, con: 0, src: atk }); tt.tang = Math.min(def2.toi_da_tang || 1, tt.tang + (s.tang || 1)); tt.con = CF.trangThai; tt.src = atk;
      if (s.trang_thai === 'cham' && tt.tang >= 3) { delete o.tt.cham; stunIt(); }
    });
    return moi;
  }
  function thiTrien(f, o, x) {
    const hd = x.hd, tl = hd.tieu_hao || {}, nc = f.khongNc ? 0 : (tl.noi_cong || 0), ti = nc > f.nc ? Math.max(CFO.thieuNcMin, f.nc / nc) : 1;
    f.nc = nc > f.nc ? 0 : f.nc - nc; f.tl -= tl.the_luc || 0; f.tam -= (tl.tam_luc || 0) + (tl.thuc_hai || 0); f.hp -= tl.khi_huyet || 0;
    if (f.tt.te_liet && R() < CFO.teLiet * f.tt.te_liet.tang) return;   // tê liệt: hỏng lần thi triển (không tính liên chiêu)
    if (hd.muc_tieu === 'ban_than') {
      const hsT = heSoTang(x.k, x.tang), con = hd.thoi_gian_nhip || CFO.nhipBuff; f.buff = f.buff.filter(b => b.src !== x.id);
      Object.entries(x.k.chi_so_bi_dong || {}).forEach(([c, v]) => { if (['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh', 'xuyen_giap', 'hut_mau'].includes(c)) f.buff.push({ src: x.id, cs: c, v: v * CFO.buffHeSo * hsT * ti, con }); });
      if (D) f.last = { t, he: x.k.nguyen_to, moi: false };
    } else {
      let ex = null; const lc = f.last;
      if (D && lc && t - lc.t <= CF.comboT) ex = lc.moi ? { bonus: CF.comboTT, ttMul: CF.comboTTxs } : (hasHe(x.k.nguyen_to) && x.k.nguyen_to === lc.he ? { bonus: CF.comboHe } : null);
      const moi = ra(f, o, x, ti, ex); if (D) f.last = { t, he: x.k.nguyen_to, moi: moi > 0 };
    }
  }
  let t = 0; const ben = [ta, dich];
  while (t < CF.tMax - 1e-9 && ta.hp > 0 && dich.hp > 0) {
    t += CF.dt;
    for (const f of ben) {   // hiệu ứng liên tục
      const dtt = CF.dt; if (f.stunT > 0) { st.stunT[f.ben] += Math.min(dtt, f.stunT); f.stunT -= dtt; } f.lock -= dtt; f.busy -= dtt;
      f.dotAcc += dtt; if (f.dotAcc >= CF.dotTick - 1e-9) { f.dotAcc -= CF.dotTick; Object.keys(CFO.dotPhanTram).forEach(id => { const x = f.tt[id]; if (x) nhan(f, Math.min(CFO.dotPhanTram[id] * f.hpMax, CFO.dotTranAtk * x.src) * x.tang); }); }
      Object.keys(f.tt).forEach(id => { f.tt[id].con -= dtt; if (f.tt[id].con <= 0) delete f.tt[id]; }); f.buff = f.buff.filter(b => (b.con -= dtt) > 0);
      f.nc = Math.min(f.ncMax, f.nc + CF.hoiNcGiay * f.ncMax * Math.max(0, 1 - CFO.hoiNcGiam * (tg(f, 'nhiem_doc') + tg(f, 'noi_thuong'))) * dtt);
      if (f.chuThien && f.hp > 0) { f.hp = Math.min(f.hpMax, f.hp + CFO.tm.khHoi * f.hpMax / (D || E ? (opt.hpTran || 1) : 1) * dtt); f.nc = Math.min(f.ncMax, f.nc + CFO.tm.ncHoi * f.ncMax * dtt); }
      if (f.stunT <= 0) { const r = dtt * Math.max(1, csHd(f, 'toc_do')) / f.tocChuan; f.ky.forEach(x => x.prog += r); f.thuong.prog += r; }
    }
    if (ta.hp <= 0 || dich.hp <= 0) break;
    if (C && ta.stunT <= 0) { st.act += CF.dt; if (ta.busy > 0 || ta.lock > 0) { let any = false; ta.ky.forEach((x, i) => { if (x.prog >= x.need && du(ta, x.hd)) { st.stall[i] += CF.dt; any = true; } }); if (any) st.wait += CF.dt; } }
    const thu = csHd(ta, 'toc_do') >= csHd(dich, 'toc_do') ? [ta, dich] : [dich, ta];
    for (const f of thu) {
      const o = f === ta ? dich : ta; if (f.stunT > 0 || f.lock > 0 || (C && f.busy > 0) || f.hp <= 0 || o.hp <= 0) continue;
      if (f === ta && f.hp < nguong * f.hpMax && f.vat < CFO.vatToiDa) { const v = ngoai.find(z => z.con > 0); if (v) { v.con--; f.vat++; f.hp = Math.min(f.hpMax, f.hp + (v.hp || 0) * f.hpMax); f.nc = Math.min(f.ncMax, f.nc + (v.nc || 0) * f.ncMax); f.lock = CF.vatKhoa; continue; } }
      let did = false;
      for (let i = 0; i < f.ky.length && o.hp > 0 && f.hp > 0; i++) {
        const x = f.ky[i]; if (x.prog < x.need || !du(f, x.hd)) continue; x.prog = 0; thiTrien(f, o, x);
        if (C) f.busy = E ? CF.gcd : (x.hd.muc_tieu === 'ban_than' ? CF.tRaBan : CF.tRa) * f.tocChuan / Math.max(1, csHd(f, 'toc_do')); st.casts[f.ben][i] = (st.casts[f.ben][i] || 0) + 1; st.nCast++;
        if (opt.log && f === ta) st.log.push(+t.toFixed(2) + ' ô' + (i + 1));
        did = true; if (C) break;
      }
      if (D && !did && o.hp > 0 && f.hp > 0) { ra(f, o, null, 1, { hsFix: CF.coBanHs }); f.busy = CF.tRa * f.tocChuan / Math.max(1, csHd(f, 'toc_do')); st.nBasic[f.ben]++; }
      if (E && !did && o.hp > 0 && f.hp > 0 && f.thuong.prog >= f.thuong.need) { ra(f, o, null, 1, { hsFix: CF.coBanHs }); f.thuong.prog = 0; st.nBasic[f.ben]++; }
      if (B && o.hp > 0 && f.hp > 0 && f.thuong.prog >= f.thuong.need) { f.thuong.prog = 0; ra(f, o, null, 1); }
    }
  }
  const win = dich.hp <= 0 ? true : ta.hp <= 0 ? false : ta.hp / ta.hpMax > dich.hp / dich.hpMax;
  return { win, t, st, hpTa: Math.max(0, ta.hp) / ta.hpMax, hpDich: Math.max(0, dich.hp) / dich.hpMax, het: t >= CF.tMax - 1e-9 };
}

// ---- chạy kịch bản ----
const dung = (n, kieu, lv, kho, i, doi) => { datTa(n, kieu, 'thuy'); const ta = CHIEN.taNguoiChoi({}); const dich = CHIEN.taDich({ lv, kho, ten: 'Địch', theLuc: null, loai: 'nguoi', seed: 1000 + i }); dich.lv = lv; if (doi) doi(ta, dich); return [ta, dich]; };
const mkDung = (n, kieu, lv, kho, doi) => i => dung(n, kieu, lv, kho, i, doi);
const hpD = n => CF.hpTranD[n] || 5, hpE = n => CF.hpTranE[n] || (CF.hpTranE.a * n + CF.hpTranE.b);
CF.hpTranD = { 5: 5, 9: 7.5 }; CF.hpTranE = Object.assign({ 2: 5.2, 5: 5.6, 9: 7.6, 12: 6.6, a: 0.3, b: 4 }, JSON.parse(process.env.HPE || '{}'));
// vs: 'cu','D','E'; opt: {nhip: nhịp đánh thường E}
function cum(n, mk, vs, nhip) {
  const r = { cu: 0, D: 0, E: 0, luot: 0, tD: 0, tE: 0, c: [0, 0, 0, 0], bas: 0, basDmg: 0, dmg: 0, wait: 0, act: 0, dps: 0, dpsD: 0 };
  for (let i = 0; i < N; i++) {
    const [ta, dich] = mk(i);
    if (vs.includes('cu')) { const k = CHIEN.danhThuan(ta, dich, { rnd: sb.rnd }); if (k.win) r.cu++; r.luot += k.luot; }
    if (vs.includes('D')) { const q = thoiGianThuc(ta, dich, { bienThe: 'D', nacTa: n, rnd: sb.rnd, hpTran: hpD(n) }); if (q.win) r.D++; r.tD += q.t; }
    if (vs.includes('E')) {
      const q = thoiGianThuc(ta, dich, { bienThe: 'E', nacTa: n, rnd: sb.rnd, hpTran: hpE(n), nhipCB: nhip }); if (q.win) r.E++; r.tE += q.t;
      q.st.casts.ta.forEach((c, j) => r.c[j] += c || 0); r.bas += q.st.nBasic.ta; r.basDmg += q.st.basic.ta; r.dmg += q.st.dmg.ta; r.wait += q.st.wait; r.act += q.st.act; r.dps += q.st.dmg.ta / q.t;
    }
  }
  return r;
}
const pc = x => (100 * x / N).toFixed(0).padStart(3) + '%', f1 = x => (x / N).toFixed(1), p = s => console.log(s);
p(`x07 (biến thể E: cd kĩ năng như C = ${CF.cdA}×hs+${CF.cdB}, không thời gian thi triển, trễ chung ${CF.gcd}s sau mỗi kĩ năng, đánh thường nhịp riêng hs ${CF.coBanHs} không chặn chiêu, không liên chiêu, Chu Thiên theo HP gốc): ${N} trận/ô, ta bộ 'c' hệ Thủy.`);
p(`hpTran D theo nấc ${JSON.stringify(CF.hpTranD)}; E theo nấc ${JSON.stringify(CF.hpTranE)}`);
if (process.env.CAL) {
  p('Dò hpTran E (vua +0, giây TB / thắng) theo nấc; mỗi dòng 1 hpTran');
  const ns = (process.env.NS || '2,5,9,12').split(',').map(Number);
  for (const h of process.env.CAL.split(',').map(Number)) p(`  ×${h}: ` + ns.map(n => { CF.hpTranE[n] = h; const r = cum(n, mkDung(n, 'c', n, 'vua'), ['E']); return `nấc ${n}: ${f1(r.tE)}s ${pc(r.E)}`; }).join(' | '));
  process.exit(0);
}
p('\n[1] ta | khó | địch | THẮNG cũ  D  E | giây E | lần ô1-4 + đánh thường | % dmg đánh thường | % thời gian có chiêu chờ trễ | DPS');
for (const n of [5, 9]) for (const kho of ['vua', 'kho']) for (const d of [0, 1, 2]) {
  const r = cum(n, mkDung(n, 'c', n + d, kho), ['cu', 'D', 'E']);
  p(`${n} | ${kho.padEnd(4)} | +${d} | ${pc(r.cu)} ${pc(r.D)} ${pc(r.E)} | ${f1(r.tE).padStart(5)} | ${r.c.map(c => f1(c)).join('/')} + ${f1(r.bas)} | ${(100 * r.basDmg / r.dmg).toFixed(0)}% | ${(100 * r.wait / r.act).toFixed(1)}% | ${(r.dps / N).toFixed(0)}`);
}
p('\n[2] Nhịp đánh thường E 0.8 / 1.0 / 1.2 s: thắng% (% dmg đánh thường) / giây');
for (const [n, kho, d] of [[5, 'vua', 1], [5, 'kho', 0], [9, 'vua', 2], [9, 'kho', 1]]) p(`  nấc ${n} ${kho} +${d}: ` + [0.8, 1.0, 1.2].map(h => { const r = cum(n, mkDung(n, 'c', n + d, kho), ['E'], h); return `${h}s: ${pc(r.E)} (${(100 * r.basDmg / r.dmg).toFixed(0)}%) ${f1(r.tE)}s`; }).join(' | '));
p('\n[3] Tốc độ ta ×0.8 / ×1 / ×1.2 (khó +1, thắng cũ / D / E; giây E)');
for (const [n, kho, d] of [[5, 'kho', 0], [9, 'kho', 1]]) p(`  nấc ${n} ${kho} +${d}: ` + [0.8, 1, 1.2].map(m => { const r = cum(n, mkDung(n, 'c', n + d, kho, ta => { ta.cs.toc_do *= m; }), ['cu', 'D', 'E']); return `×${m}: ${pc(r.cu)} / ${pc(r.D)} / ${pc(r.E)} ${f1(r.tE)}s`; }).join(' | '));
