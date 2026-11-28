/* P4 — Chiến đấu theo công pháp (đặc tả: demo/he/chien_dac_ta.md; the_gioi/25 §1–6). MỌI SỐ LÀ TẠM, gom trong CF.
   - taNguoiChoi / taDich dựng "đấu thủ"; danhThuan(ta, dich, opt) là hàm THUẦN (không đụng S, không log, dùng opt.rnd);
   - danh(opt) dựng 2 bên từ S, đánh, ghi lại S.hp/nc/tl/tam, trừ vật phẩm đã dùng, cộng thuần thục (KN.tu, tắt dòng log "Tu luyện «…»"). */
(function () {
  const H = window.DATA_HE || {}, KF = H.ky_nang_khung || {}, L = H.ky_nang || [];
  const CF = {
    dichGoc: 0.9, tangDon: 0.6, nhipBuff: 4, conTT: 3, nguong: 0.35, vatToiDa: 4,
    // mô hình E (thời gian thực, chốt 2026-11-25): đánh thường = chiêu đầu của võ kĩ × thuongHs; công pháp hồi chiêu cdA×hs+cdB giây; trễ chung gcd; hpTran = khí huyết trận ×k theo nấc ta (cả hai bên)
    dt: 0.05, tMax: 90, cdA: 2.5, cdB: 1, cdDauTi: 0.5, gcd: 0.2, nhipThuong: 1.0, thuongHs: 0.5, thuongTT: 0.5, tayKhong: 0.4, gopLog: 3, dotTick: 1, stun: 1, hoiNcGiay: 0.04, vatKhoa: 0.5,
    hpTran: [[1, 1.6], [4, 2.0], [5, 5.4], [6, 6.0], [99, 6.6]],
    chiMang: 1.5, critScale: 0.5, ngauNhien: 0.1, khacManh: 1.3, khacYeu: 0.8, hop: 0.04, hopToiDa: 0.12,
    truotMin: 0.35, truotMax: 0.97, neHeSo: 0.5, hoiNcGiam: 0.3, thuLiemHs: 1.2, thuLiemSat: 0.85, thuLiemHp: 0.15, buffHeSo: 0.5, sanDebuff: 0.2,
    dotPhanTram: { thieu_dot: 0.04, nhiem_doc: 0.03, chay_mau: 0.03 }, dotTranAtk: 0.15, teLiet: 0.12,
    giam: { cham: { toc_do: 0.1 }, troi_buoc: { toc_do: 0.08, ne_tranh: 0.1 }, mu_toi: { chinh_xac: 0.1 }, choi_sang: { ne_tranh: 0.12 }, nut_giap: { phong_ngu: 0.1 }, suy_yeu: { tan_cong: 0.1 }, hoang_so: { hoi_tam: 0.15 } },
    amUot: { loi: 0.15, bang: 0.15, hoa: -0.1 },
    vat: { 'Thuốc cầm máu': { hp: 0.25, nc: 0 }, 'Rượu Thuốc': { hp: 0.15, nc: 0.2 } }, ngoaiMacDinh: ['Thuốc cầm máu'],
    // M3 Thông Mạch (đại cảnh giới ≥ 3): Chu Thiên hồi mỗi lượt, Linh Giác (+né, +hội tâm, phát hiện phục kích), tắc nghẽn kinh mạch. MỌI SỐ LÀ TẠM.
    tm: { dai: 3, khHoi: 0.02, ncHoi: 0.03, lgGoc: 10, lgNac: 4, nac0: 8, lgNe: 1, lgHoiTam: 0.5, ncTac: 0.8 },
    thuanThuc: 0.5, thieuNcMin: 0.3, tauHoa: 0.06,   // thiếu nội công vẫn ra chiêu (uy lực ≥ 30%); xác suất tẩu hoả nhập ma mỗi lần tu (he/ky_nang.js)
    
    bac: {   // theo độ khó (§1)
      de: { ten: 'thường', n: 1, cp: [1, 1], tp: 0, vt: [0, 0], t: [1, 1], hs: 0.95 },
      vua: { ten: 'thường', n: 2, cp: [1, 1], tp: 0, vt: [0, 1], t: [1, 2], hs: 1.0 },
      kho: { ten: 'tinh anh', n: 3, cp: [2, 2], tp: 1, vt: [1, 2], t: [2, 3], hs: 1.08 },
      rat_kho: { ten: 'thủ lĩnh', n: 4, cp: [3, 4], tp: 1, vt: [-2, -1], t: [3, 99], hs: 1.15 }   // vt = vị trí phẩm trong dải (0 = phẩm thấp nhất có trong dải; âm = tính từ phẩm cao nhất)
    }
  };
  const CSX = ['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh', 'xuyen_giap', 'hut_mau'], CSMOD = ['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh'];
  const NT_TEN = (KF.nguyen_to || {}), TT_XAU = KF.trang_thai_xau || {};
  const KHAC = new Set((KF.khac || []).map(x => x.manh + '>' + x.yeu)), HOP = new Set((KF.hop || []).flatMap(x => [x.a + '+' + x.b, x.b + '+' + x.a]));
  const tenHe = e => (NT_TEN[e] && NT_TEN[e].ten) || e || 'vô hệ';
  const hasHe = e => e && e !== 'vo';
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const hd0 = k => k && k.hieu_ung_chu_dong && k.hieu_ung_chu_dong[0];
  const heSoTang = (k, tang) => { const n = Math.max(1, k.so_tang || 1); return n === 1 ? 1 : 0.4 * Math.pow(2.5, (tang - 1) / (n - 1)) /* tầng lĩnh ngộ theo cấp số nhân: 0,4 → 1, tầng sau tăng nhiều hơn tầng trước */; };
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const seedRnd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const khacHe = (a, d) => !hasHe(a) || !hasHe(d) ? 1 : KHAC.has(a + '>' + d) ? CF.khacManh : KHAC.has(d + '>' + a) ? CF.khacYeu : 1;
  const heKn = k => k.nguyen_to || k.nguyen_to_phu || null;

  function mkKy(k, tang) { return { id: k.id, k, hd: hd0(k), tang, so_tang: k.so_tang || 1, cd: 1 }; }
  function heChu(ky) {   // hệ của công pháp/tâm pháp tầng cao nhất (không tính vo)
    let b = null; ky.forEach(x => { if ((x.k.loai === 'cong_phap' || x.k.loai === 'tam_phap') && hasHe(x.k.nguyen_to) && (!b || x.tang > b.tang)) b = x; });
    return b ? b.k.nguyen_to : null;
  }
  function hopHe(ky) {   // cộng hưởng: mỗi cặp kĩ năng hợp +4 %, khắc nhau −4 %, kẹp ±12 %
    let t = 0; for (let i = 0; i < ky.length; i++) for (let j = i + 1; j < ky.length; j++) {
      const a = heKn(ky[i].k), b = heKn(ky[j].k); if (!hasHe(a) || !hasHe(b) || a === b) continue;
      if (HOP.has(a + '+' + b)) t += CF.hop; else if (KHAC.has(a + '>' + b) || KHAC.has(b + '>' + a)) t -= CF.hop;
    }
    return 1 + kep(t, -CF.hopToiDa, CF.hopToiDa);
  }
  // Linh Giác theo nấc (0 nếu chưa tới đại cảnh giới Thông Mạch); Chu Thiên: có từ đại ≥ 3
  const lgNac = n => window.KN && KN.daiNac(n) >= CF.tm.dai ? CF.tm.lgGoc + CF.tm.lgNac * (n - CF.tm.nac0) : 0;
  const chuThienNguoi = () => !!(window.KN && KN.daiNac(S.nac) >= CF.tm.dai && !(S.tac_nghen && S.tac_nghen.ngay > 0));
  const ketDauThu = f => { f.he = f.he !== undefined ? f.he : heChu(f.ky); f.hop = hopHe(f.ky); return f; };

  // ---------- đấu thủ ----------
  function taNguoiChoi(opt) {
    opt = opt || {}; const c = NV.chiSo(), m = typeof mod === 'function' ? mod() : 1, cs = {};
    CSX.forEach(k => cs[k] = (c[k] || 0) * (CSMOD.includes(k) ? m : 1));
    const hpMax = Math.round(TT.hpMaxHd()), van = S.kn_van || [], uu = (S.kn_uu || []).filter(id => van.includes(id));
    let ids = uu.concat(van.filter(id => !uu.includes(id))).filter(id => KN.get(id) && hd0(KN.get(id)) && S.kn[id]);
    const vk = ids.find(id => KN.get(id).loai === 'vo_ki'); ids = ids.filter(id => KN.get(id).loai !== 'vo_ki' || id === vk);   // 1 ô võ kĩ = đánh thường
    ids = ids.filter(id => { const k = KN.get(id); return k.loai === 'vo_ki' || (window.MK ? MK.nhom(k) !== 'ngoai_cong' : true); });
    if (window.CTC && vk) { const f = CTC.hsVk(KN.get(vk)); if (f !== 1) cs.tan_cong = (cs.tan_cong || 0) * f; }   // G10.3: vũ khí cùng binh khí với võ kĩ
    const lg = lgNac(S.nac); cs.ne_tranh = (cs.ne_tranh || 0) + lg * CF.tm.lgNe; cs.hoi_tam = (cs.hoi_tam || 0) + lg * CF.tm.lgHoiTam;
    return ketDauThu({ nac: S.nac, lg, chuThien: chuThienNguoi(), ten: S.ten || 'Bạn', ben: 'ta', khongNc: !!(window.MK && !MK.co('noi_luc')), hp: Math.min(S.hp, hpMax), hpMax, nc: S.nc, ncMax: NV.max('noi_cong'), tl: S.tl, tam: S.tam, cs, khi_van: S.khi_van, ky: ids.map(id => mkKy(KN.get(id), S.kn[id].tang || 1)), tt: {}, buff: [], thanh: 0 });
  }

  // opt: {lv, kho, ten, theLuc, loai:'nguoi'|'yeu_thu', seed, ky:[id] (ép bộ kĩ năng, dùng khi mô phỏng), tang}
  function taDich(opt) {
    const lv = Math.max(1, opt.lv || 1), b = CF.bac[opt.kho] || CF.bac.vua, ten = opt.ten || 'Địch', R = seedRnd(opt.seed !== undefined ? opt.seed : hash(ten + '|' + lv + '|' + opt.kho));
    const g = NV.goc(lv), f = { ten, lv, ben: 'dich', khongNc: !!(window.MK && KN.daiNac(lv) < 2), bac: b.ten, ky: [], tt: {}, buff: [], thanh: 0, khi_van: 50 }; let c = {};
    if (opt.loai === 'yeu_thu') {
      const hes = Object.keys(NT_TEN).filter(x => x !== 'vo'), he = hes[Math.floor(R() * hes.length)];
      const cp = L.filter(k => k.loai === 'cong_phap' && k.nguyen_to === he && k.pham !== 'than' && k.kich_hoat !== false && hd0(k) && (k.nac_bat_dau || 1) <= lv), dt = cp.length ? Math.max(...cp.map(KN.dai)) : 0, PR = { ha: 0, trung: 1, thuong: 2, cuc: 3 }, mau = cp.filter(k => KN.dai(k) === dt).sort((x, y) => PR[x.pham] - PR[y.pham] || y.nac_bat_dau - x.nac_bat_dau)[0]; // yêu thú: đòn theo hệ, đúng dải, phẩm thấp nhất
      if (mau) f.ky.push(mkKy(Object.assign({}, mau, { ten: 'Đòn thú ' + tenHe(he).toLowerCase() }), 1));
    } else {
      let ds;
      if (opt.ky) ds = opt.ky.map(id => KN.get(id)).filter(Boolean);
      else {
        // 2 trục (chốt 2026-11-25): địch dùng kĩ năng ĐÚNG DẢI cảnh giới của mình (KN.daiNac); bậc địch (thường/tinh anh/thủ lĩnh) quyết định PHẨM trong dải.
        // Mô hình E: 1 võ kĩ (đánh thường) + công pháp theo bậc (thường 1, tinh anh 2, thủ lĩnh 3–4) + tâm pháp (tinh anh/thủ lĩnh); công pháp/tâm pháp chỉ khi địch đại ≥ 2.
        const co = (k, lo) => k.loai === lo && k.kich_hoat !== false && hd0(k) && k.pham !== 'than' && (k.nac_bat_dau || 1) <= lv && !(lo === 'tam_phap' && window.MK && MK.nhom(k) === 'ngoai_cong');
        const PH = ['ha', 'trung', 'thuong', 'cuc'], laiDai = lo => { let dai = KN.daiNac(lv); while (dai > 0 && !L.some(k => co(k, lo) && KN.dai(k) === dai)) dai--; return dai; };
        const lay = (lo, n) => {
          const dai = laiDai(lo); if (lo !== 'vo_ki' && dai < 2) return []; if (lo === 'vo_ki') f.dai = dai;
          const coPham = PH.filter(p => L.some(k => co(k, lo) && KN.dai(k) === dai && k.pham === p)), vt = i => coPham[Math.max(0, Math.min(coPham.length - 1, i < 0 ? coPham.length + i : i))], phamOk = [...new Set([vt(b.vt[0]), vt(b.vt[1])])];
          if (lo === 'vo_ki') f.pham = phamOk;
          const ok = (k, p) => co(k, lo) && KN.dai(k) === dai && (!p || phamOk.includes(k.pham));
          const nhom = p => [L.filter(k => opt.theLuc && k.the_luc === opt.theLuc && ok(k, p)), L.filter(k => k.nguon === 'pho_bien' && ok(k, p)), L.filter(k => ok(k, p))];   // thế lực mình → phổ biến → mọi nguồn cùng dải
          const pool1 = p => { const out = []; nhom(p).forEach(gr => { const cs = gr.slice().sort((x, y) => y.nac_bat_dau - x.nac_bat_dau || (R() - 0.5)).slice(0, 3 * n + 2); for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [cs[i], cs[j]] = [cs[j], cs[i]]; } cs.forEach(k => { if (!out.includes(k)) out.push(k); }); }); return out; };
          let pool = pool1(true); if (pool.length < n) pool = pool.concat(pool1(false).filter(k => !pool.includes(k)));   // thiếu đúng phẩm thì nới phẩm
          const r = pool.slice(0, n);
          if (lo === 'cong_phap' && r.length && !r.some(k => hd0(k).muc_tieu === 'don')) { const at = pool.find(k => hd0(k).muc_tieu === 'don'); if (at) r[0] = at; }
          return r;
        };
        const nCp = b.cp[0] + Math.floor(R() * (b.cp[1] - b.cp[0] + 1));
        ds = lay('vo_ki', 1).concat(lay('cong_phap', nCp), b.tp ? lay('tam_phap', b.tp) : []);
      }
      const hsO = k => (hd0(k).muc_tieu === 'don') * 1000 + (hd0(k).he_so_sat_thuong || 0), rk = k => k.loai === 'vo_ki' ? 0 : k.loai === 'cong_phap' ? 1 : 2;
      ds.sort((x, y) => rk(x) - rk(y) || hsO(y) - hsO(x));   // võ kĩ (đánh thường) → công pháp (đòn mạnh trước) → tâm pháp
      f.ky = ds.map(k => { const so = k.so_tang || 1, t0 = Math.min(b.t[0], so), t1 = Math.min(b.t[1], so), t = opt.tang || t0 + Math.floor(R() * (t1 - t0 + 1)); return mkKy(k, t); });
      f.ky.forEach(x => { const hc = x.k.duong_cong === 'keo_dai' || lv <= (x.k.nac_toi_da || 99) ? 1 : Math.max(0.4, 1 - 0.12 * (lv - x.k.nac_toi_da)), hs = heSoTang(x.k, x.tang) * hc; Object.entries(x.k.chi_so_bi_dong || {}).forEach(([s, v]) => c[s] = (c[s] || 0) + v * hs); });
    }
    const hsb = CF.dichGoc * b.hs, mu = k => (g[k] || 0) * hsb * (1 + (c[k] || 0));
    f.cs = {}; CSX.forEach(k => f.cs[k] = mu(k)); f.cs.ne_tranh += f.cs.toc_do * 0.8; f.cs.xuyen_giap = c.xuyen_giap || 0; f.cs.hut_mau = c.hut_mau || 0;
    f.lg = lgNac(lv); f.chuThien = f.lg > 0; f.cs.ne_tranh += f.lg * CF.tm.lgNe; f.cs.hoi_tam += f.lg * CF.tm.lgHoiTam;
    f.hpMax = Math.round(mu('khi_huyet')); f.hp = f.hpMax; f.ncMax = Math.round(mu('noi_cong')); f.nc = f.ncMax; f.tl = Math.round(mu('the_luc')); f.tam = Math.round(mu('thuc_hai'));
    return ketDauThu(f);
  }

  // ---------- chiến đấu (thuần) — mô hình E: thời gian thực; đánh thường nhịp riêng, công pháp/tâm pháp hồi chiêu riêng ----------
  const clone = f => Object.assign({}, f, { cs: Object.assign({}, f.cs), ky: f.ky.map(x => Object.assign({}, x)), tt: JSON.parse(JSON.stringify(f.tt || {})), buff: (f.buff || []).map(x => Object.assign({}, x)) });
  function csHd(f, k) {   // chỉ số hiệu dụng sau buff/debuff
    let v = f.cs[k] || 0; if (k === 'xuyen_giap' || k === 'hut_mau') return v + f.buff.filter(b => b.cs === k).reduce((a, b) => a + b.v, 0);
    let m = 1 + f.buff.filter(b => b.cs === k).reduce((a, b) => a + b.v, 0);
    Object.keys(f.tt).forEach(id => { const gm = CF.giam[id]; if (gm && gm[k]) m -= gm[k] * f.tt[id].tang; });
    return v * Math.max(CF.sanDebuff, m);
  }
  const tang = (f, id) => (f.tt[id] && f.tt[id].tang) || 0;
  const hpTranNac = n => { for (const [m, h] of CF.hpTran) if (n <= m) return h; return CF.hpTran[CF.hpTran.length - 1][1]; };
  // hồi chiêu gốc (giây, ở tốc độ gốc của nấc): công pháp 2,5×hs+1; kĩ năng bản thân (tâm pháp) thoi_gian_nhip+2
  const cdGoc = hd => hd.muc_tieu === 'ban_than' ? (hd.thoi_gian_nhip || CF.nhipBuff) + 2 : CF.cdA * (hd.he_so_sat_thuong || 1) + CF.cdB;
  const cdGiay = (hd, ti) => cdGoc(hd) * (ti || 1);   // hồi chiêu hiển thị (giây); ti = tốc độ gốc / tốc độ hiện tại
  const laThuong = x => x.k.loai === 'vo_ki';

  function danhThuan(ta0, dich0, opt) {
    opt = opt || {}; const R = opt.rnd || Math.random, ta = clone(ta0), dich = clone(dich0), nhip = [], dungVat = [], dungKy = new Set();
    const ngoai = (opt.ngoai || []).map(x => Object.assign({}, x)), nguong = opt.nguong !== undefined ? opt.nguong : CF.nguong, thuLiem = !!opt.thuLiem;
    let thuLiemOk = false, l = 0, chuThien = 0, t = 0, buocT = 0;
    const nacTa = opt.nacTa || ta0.nac || dich0.lv || 1, mult = hpTranNac(nacTa), ben = [ta, dich];
    ben.forEach(f => {
      f.hpThat = f.hpMax; f.hp *= mult; f.hpMax *= mult; f.tocChuan = Math.max(1, (NV.goc(f === ta ? nacTa : (f.lv || nacTa)) || {}).toc_do || 1);
      f.stunT = 0; f.lock = 0; f.busy = 0; f.dotAcc = 0; f.vat = 0; f.ctMoi = !!f.chuThien;
      const dau = opt.tienCong && f === ta ? 1 : CF.cdDauTi;   // phát hiện phục kích: ta bắt đầu với mọi hồi chiêu đã sẵn
      f.ky.forEach(x => { x.need = cdGoc(x.hd); x.prog = dau * x.need; });
      f.xThuong = f.ky.find(laThuong) || null; f.kns = f.ky.filter(x => !laThuong(x));
      f.thuong = { need: CF.nhipThuong, prog: dau * CF.nhipThuong };
    });
    const hienHp = f => Math.max(0, Math.round(Math.max(0, f.hp) / f.hpMax * f.hpThat)), hien = d => Math.max(1, Math.round(d / mult));
    const agg = { ta: null, dich: null };
    const ghiNhip = (f, e) => { if (f.ctMoi && e.ghi) { e.ghi = `${f.ten} vận Chu Thiên, hồi khí huyết và nội công. ` + e.ghi; f.ctMoi = false; } nhip.push(Object.assign({ l, t: +t.toFixed(2), ai: f.ben, don: null, dmg: 0, crit: false, truot: false, khac: null, tt: [], hpTa: hienHp(ta), hpDich: hienHp(dich), ghi: '' }, e)); };
    const xa = () => { ['ta', 'dich'].forEach(b => { const a = agg[b]; if (!a) return; agg[b] = null; const f = b === 'ta' ? ta : dich, o = f === ta ? dich : ta; ghiNhip(f, { don: 'Đánh thường', dmg: a.d, ghi: `${f.ten} đánh thường ${a.n} đòn${a.d ? `, ${o.ten} mất ${a.d} khí huyết` : ''}.` }); }); };
    const ghi = (f, e) => { xa(); ghiNhip(f, e); };
    const cong = f => agg[f.ben] || (agg[f.ben] = { n: 0, d: 0, t0: t });
    const nhan = (f, d) => { f.hp -= d; if (thuLiem && f === dich) f.hp = Math.max(1, f.hp); };
    const du = (f, hd) => { const c = hd.tieu_hao || {}; return (c.the_luc || 0) <= f.tl && ((c.tam_luc || 0) + (c.thuc_hai || 0)) <= f.tam && (c.khi_huyet || 0) < f.hp; };
    const nang = (f, x) => thuLiem && f === ta && x.hd.muc_tieu !== 'ban_than' && (x.hd.he_so_sat_thuong || 1) > CF.thuLiemHs;
    const lamChoang = o => { o.stunT = Math.max(o.stunT, CF.stun); };
    // x = kĩ năng (null: tay không); thuong: đòn đánh thường (hs × thuongHs, xác suất trạng thái × thuongTT, không nguyên tố, không tốn); ti < 1: thiếu nội công
    function ra(f, o, x, ti, thuong) {
      ti = ti || 1; const hd = x ? x.hd : null;
      const hs = hd ? (hd.he_so_sat_thuong || 1) * ti * (CF.tangDon + (1 - CF.tangDon) * heSoTang(x.k, x.tang)) * (thuong ? CF.thuongHs : 1) : CF.tayKhong;
      const ten = thuong ? 'Đánh thường' : (hd.ten || x.k.ten);
      if (f === ta) l++;
      const atk = csHd(f, 'tan_cong') * f.hop, p = kep(csHd(f, 'chinh_xac') / (csHd(f, 'chinh_xac') + csHd(o, 'ne_tranh') * CF.neHeSo), CF.truotMin, CF.truotMax);
      if (R() >= p) { if (thuong) cong(f).n++; else ghi(f, { don: ten, truot: true, ghi: `${f.ten} ra «${ten}» nhưng ${o.ten} né được.` }); return; }
      const kv = u => Math.max(0.5, 1 + (u.khi_van - 50) / 200), A = csHd(f, 'hoi_tam') * kv(f), D = csHd(o, 'hoi_tam') * kv(o);
      const crit = R() < (A + D > 0 ? A / (A + D) : 0.5) * CF.critScale;
      const def = Math.max(0, csHd(o, 'phong_ngu') * (1 - kep((hd ? hd.xuyen_giap || 0 : 0) + csHd(f, 'xuyen_giap'), 0, 1)));
      let d = atk * hs * (1 - CF.ngauNhien + 2 * CF.ngauNhien * R()) * atk / (atk + def), khac = null;
      if (x && !thuong) {
        const tl = hd.ti_le_sat_thuong_nguyen_to, el = tl != null ? x.k.nguyen_to_phu : x.k.nguyen_to, ph = tl != null ? tl : (hasHe(el) ? 1 : 0);
        if (hasHe(el) && ph > 0) {
          const kh = khacHe(el, o.he), wet = 1 + (CF.amUot[el] || 0) * tang(o, 'am_uot'); khac = kh > 1 ? 'khac' : kh < 1 ? 'bi_khac' : null;
          d *= (1 - ph) + ph * kh * Math.max(0, wet);
        }
      }
      if (crit) d *= CF.chiMang; if (thuLiem && f === ta) d *= CF.thuLiemSat;
      d = Math.max(1, Math.round(d)); nhan(o, d); const hut = csHd(f, 'hut_mau'); if (hut > 0) f.hp = Math.min(f.hpMax, f.hp + d * hut);
      const moi = [];
      if (hd && ti >= 1) (hd.trang_thai_xau || []).forEach(s => {
        const def2 = TT_XAU[s.trang_thai]; if (!def2 || R() >= Math.min(1, s.xac_suat * (thuong ? CF.thuongTT : 1))) return;
        moi.push(def2.ten);
        if (s.trang_thai === 'choang' || s.trang_thai === 'dong_bang') { lamChoang(o); return; }
        const tt = o.tt[s.trang_thai] || (o.tt[s.trang_thai] = { tang: 0, con: 0, src: atk }); tt.tang = Math.min(def2.toi_da_tang || 1, tt.tang + (s.tang || 1)); tt.con = CF.conTT; tt.src = atk;
        if (s.trang_thai === 'cham' && tt.tang >= 3) { delete o.tt.cham; lamChoang(o); moi.push(TT_XAU.dong_bang.ten); }
      });
      if (thuong && !crit && !moi.length) { const a = cong(f); a.n++; a.d += hien(d); return; }
      ghi(f, { don: ten, dmg: hien(d), crit, khac, tt: moi, ghi: `${f.ten} ${thuong ? 'đánh thường' : 'dùng «' + ten + '»'}${crit ? ' chí mạng' : ''}, ${o.ten} mất ${hien(d)} khí huyết${khac === 'khac' ? ' (khắc hệ)' : khac === 'bi_khac' ? ' (bị khắc hệ)' : ''}${moi.length ? '; dính ' + moi.join(', ') : ''}${ti < 1 ? ` (thiếu nội lực, uy lực ${Math.round(ti * 100)}%)` : ''}.` });
    }
    function thiTrien(f, o, x) {   // công pháp / tâm pháp
      const hd = x.hd, c = hd.tieu_hao || {}, nc = f.khongNc ? 0 : (c.noi_cong || 0), ti = nc > f.nc ? Math.max(CF.thieuNcMin, f.nc / nc) : 1, ten = hd.ten || x.k.ten;
      f.nc = nc > f.nc ? 0 : f.nc - nc; f.tl -= c.the_luc || 0; f.tam -= (c.tam_luc || 0) + (c.thuc_hai || 0); f.hp -= c.khi_huyet || 0; if (f === ta) dungKy.add(x.id);
      if (f.tt.te_liet && R() < CF.teLiet * f.tt.te_liet.tang) { if (f === ta) l++; ghi(f, { don: ten, truot: true, ghi: `${f.ten} ra «${ten}» nhưng bị tê liệt, hỏng đòn.` }); return; }
      if (hd.muc_tieu === 'ban_than') {
        const hsT = heSoTang(x.k, x.tang), con = hd.thoi_gian_nhip || CF.nhipBuff; f.buff = f.buff.filter(b => b.src !== x.id);
        Object.entries(x.k.chi_so_bi_dong || {}).forEach(([cs, v]) => { if (CSX.includes(cs)) f.buff.push({ src: x.id, cs, v: v * CF.buffHeSo * hsT * ti, con }); });
        if (f === ta) l++; ghi(f, { don: ten, ghi: `${f.ten} vận «${ten}»${ti < 1 ? ` (thiếu nội lực, uy lực ${Math.round(ti * 100)}%)` : ''}.` });
      } else ra(f, o, x, ti, false);
    }
    function dungVatLuc(f) {   // ngoại vật: khí huyết dưới ngưỡng → dùng, khoá hành động vatKhoa giây
      if (f !== ta || f.hp >= nguong * f.hpMax || f.vat >= CF.vatToiDa) return false; const v = ngoai.find(z => z.con > 0); if (!v) return false;
      v.con--; f.vat++; dungVat.push(v.ten); f.hp = Math.min(f.hpMax, f.hp + (v.hp || 0) * f.hpMax); f.nc = Math.min(f.ncMax, f.nc + (v.nc || 0) * f.ncMax); f.lock = CF.vatKhoa;
      ghi(f, { don: v.ten, ghi: `${f.ten} dùng ${v.ten}.` }); return true;
    }
    while (t < CF.tMax - 1e-9 && ta.hp > 0 && dich.hp > 0) {
      buocT++; t = buocT * CF.dt; const dt = CF.dt;
      for (const f of ben) {   // hiệu ứng liên tục
        if (f.stunT > 0) f.stunT -= dt; f.lock -= dt; f.busy -= dt;
        f.dotAcc += dt; if (f.dotAcc >= CF.dotTick - 1e-9) { f.dotAcc -= CF.dotTick; Object.keys(CF.dotPhanTram).forEach(id => { const x = f.tt[id]; if (x) nhan(f, Math.min(CF.dotPhanTram[id] * f.hpMax, CF.dotTranAtk * x.src) * x.tang); }); }
        Object.keys(f.tt).forEach(id => { f.tt[id].con -= dt; if (f.tt[id].con <= 0) delete f.tt[id]; }); f.buff = f.buff.filter(b => (b.con -= dt) > 0);
        f.nc = Math.min(f.ncMax, f.nc + CF.hoiNcGiay * f.ncMax * Math.max(0, 1 - CF.hoiNcGiam * (tang(f, 'nhiem_doc') + tang(f, 'noi_thuong'))) * dt);
        if (f.chuThien && f.hp > 0) { const h0 = f.hp; f.hp = Math.min(f.hpMax, f.hp + CF.tm.khHoi * f.hpMax / mult * dt); f.nc = Math.min(f.ncMax, f.nc + CF.tm.ncHoi * f.ncMax * dt); if (f === ta) chuThien += f.hp - h0; }   // Chu Thiên theo HP gốc (không nhân hpTran)
        if (f.stunT <= 0) { const r = dt * Math.max(1, csHd(f, 'toc_do')) / f.tocChuan; f.ky.forEach(x => x.prog += r); f.thuong.prog += r; }
      }
      if (ta.hp <= 0 || dich.hp <= 0) break;
      const thu = csHd(ta, 'toc_do') >= csHd(dich, 'toc_do') ? [ta, dich] : [dich, ta];
      for (const f of thu) {
        const o = f === ta ? dich : ta; if (f.stunT > 0 || f.lock > 0 || f.busy > 0 || f.hp <= 0 || o.hp <= 0) continue;
        if (dungVatLuc(f)) continue;
        let did = false;
        for (const x of f.kns) {   // theo thứ tự ưu tiên (kn_uu)
          if (x.prog < x.need || !du(f, x.hd) || nang(f, x)) continue;
          x.prog = 0; thiTrien(f, o, x); f.busy = CF.gcd; did = true; break;
        }
        if (!did && f.thuong.prog >= f.thuong.need) {
          f.thuong.prog = 0;
          if (f.tt.te_liet && R() < CF.teLiet * f.tt.te_liet.tang) { if (f === ta) l++; cong(f).n++; }   // tê liệt: hỏng đòn
          else ra(f, o, f.xThuong, 1, true);
        }
        if (agg[f.ben] && t - agg[f.ben].t0 >= CF.gopLog) xa();
        if (thuLiem && dich.hp <= CF.thuLiemHp * dich.hpMax) { thuLiemOk = true; break; }
      }
      if (thuLiemOk) break;
    }
    const win = thuLiemOk || (dich.hp <= 0 ? true : ta.hp <= 0 ? false : ta.hp / ta.hpMax > dich.hp / dich.hpMax);
    xa();
    const kt = thuLiemOk ? { f: ta, ghi: `${ta.ten} thu liễm, dừng tay khi ${dich.ten} còn yếu.` } : dich.hp <= 0 ? { f: ta, ghi: `${dich.ten} gục.` } : ta.hp <= 0 ? { f: dich, ghi: `${ta.ten} gục.` } : { f: win ? ta : dich, ghi: `Hết ${CF.tMax} giây: so khí huyết còn lại, ${win ? ta.ten : dich.ten} hơn.` };
    ghiNhip(kt.f, { ghi: kt.ghi });
    ta.hp = Math.max(0, ta.hp);
    return {
      win, lv: dich.lv, ten: dich.ten, nhip, luot: l, giay: +t.toFixed(1), hetGio: t >= CF.tMax - 1e-9, chuThien: Math.round(chuThien), thuLiem: thuLiemOk, dungVat, dungKy: [...dungKy],
      ta: { hp: Math.round(ta.hp / mult), hp0: Math.round(ta0.hp), hpMax: ta.hpThat, nc: Math.round(ta.nc), tl: Math.round(ta.tl), tam: Math.round(ta.tam), ten: ta.ten, ky: ta.ky.map(x => x.k.ten), thuong: ta.xThuong ? ta.xThuong.k.ten : 'Tay không' },
      dich: { hp: Math.round(Math.max(0, dich.hp) / mult), hpMax: dich.hpThat, ten: dich.ten, he: dich.he, bac: dich.bac, ky: dich.ky.map(x => x.k.ten), thuong: dich.xThuong ? dich.xThuong.k.ten : 'Tay không' }
    };
  }


  // ---------- đánh từ trạng thái S ----------
  function thuanThuc(ids) {
    if (!window.KN || !KN.tu) return;
    const goc = window.log; window.log = (t, c) => { if (!/^Tu luyện «/.test(t)) goc(t, c); };   // KN.tu không trôi giờ nhưng log mỗi lần: lọc dòng đó
    try { ids.forEach(id => { if (S.kn[id]) KN.tu(id, CF.thuanThuc, 'thuc_chien'); }); } finally { window.log = goc; }
  }
  function danh(opt) {
    opt = opt || {}; const cb = S.chuan_bi || {}, ten = cb.ngoai || CF.ngoaiMacDinh;
    const nO = window.MK ? MK.cur().ngoai_vat : 4, vt = t => (window.CTC && CTC.vatTran(t)) || CF.vat[t] || {}, ngoai = ten.slice(0, nO).filter(Boolean).map(t => ({ ten: t, hp: vt(t).hp || 0, nc: vt(t).nc || 0, con: (S.tui && S.tui[t]) || 0 }));
    const ta = taNguoiChoi(opt), dich = taDich(opt); dich.lv = opt.lv;
    const kq = danhThuan(ta, dich, { rnd: typeof rnd === 'function' ? rnd : Math.random, thuLiem: opt.thuLiem, tienCong: opt.tienCong, ngoai, nguong: cb.nguong, nacTa: S.nac });
    kq.lv = opt.lv; S.hp = Math.max(1, kq.ta.hp);   // = % khí huyết trận còn lại × khí huyết thật S.nc = kq.ta.nc; S.tl = Math.max(0, kq.ta.tl); S.tam = Math.max(0, kq.ta.tam);
    kq.dungVat.forEach(t => { if (S.tui[t]) themVat(t, -1, window.HTR ? HTR.mauTot(t) : undefined); });   // G10.3: dùng viên màu cao nhất trước
    thuanThuc(kq.dungKy); return kq;
  }

  window.CHIEN = { CF, cdGiay, hpTranNac, lgNac, chuThienNguoi, taNguoiChoi, taDich, danhThuan, danh };
})();
