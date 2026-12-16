/* DSAN — đi săn, thịt, thú thường (the_gioi/131; chốt 2026-12-16). Nạp sau doi.js. Tắt: ?disan=0. Mọi số: tạm (CF).
   - 1 phần thịt = 1 tháng ăn. Săn được / có trong chạn thì ăn trước, dư mới bán cho hàng thịt. Thịt tươi hỏng sau 1 tháng, ướp muối giữ thêm 3.
   - Thú thường theo địa hình nút (moi_truong); lượt săn mỗi nút mỗi tháng theo dân gốc × mùa. Săn = xác suất theo chỉ số; chỉ thú dữ gây thương, đi cặp đỡ một nửa. Người đói chỉ săn thú hiền.
   - Thịt yêu thú theo loài, là linh thực; ăn thì tăng chỉ số của loài đó, mạnh theo dải của con thú so với người ăn (thấp hơn 2 bậc trở lên: không tăng).
   - Nghề hàng thịt: mỗi nút một người mua thịt dư (đã ướp) và bán rẻ hơn cơm. */
(function () {
  'use strict';
  if (!window.SK || !window.NHQ || !window.TH || !window.TN || typeof NPCS === 'undefined' || /[?&]disan=0(&|$)/.test(location.search)) return;
  const D = window.DSAN = { dem: {} };
  const CF = D.CF = {
    tuoi: 1, muoi: 3, giaMuoi: 0.01,          // hạn (tháng); giá muối mỗi phần = thu nhập tháng × giaMuoi
    mua: [1, 1, 1.3, 0.4], luot: 0.3, choMin: 2,   // hệ số xuân/hạ/thu/đông; lượt săn = dân gốc × luot × mùa
    pNen: 0.2, pCs: 0.6, pNac: 0.1, thuong: 2, thuongYt: 0.01,
    csThit: 0.01,                             // một phần thịt yêu thú cùng dải: +1 % mức chỉ số nấc hiện tại (thiên tài địa bảo +8 %)
    thitYt: [0, 2, 3, 3, 4, 4], giuTuoi: 1, giuMuoi: 4, ban: 0.5, mua_: 0.8, sanThem: 0.25, tam: 30,
  };
  const CON = D.CON = [
    { ten: 'thỏ, gà rừng', dat: ['đồng bằng', 'làng', 'đường'], cs: ['AGI', 'PER'], nac: 1, thit: 1, nguy: 0 },
    { ten: 'cá', dat: ['sông', 'hồ', 'đầm lầy', 'bờ biển', 'đảo'], cs: ['PER', 'END'], nac: 1, thit: 1, nguy: 0 },
    { ten: 'hươu, nai', dat: ['rừng', 'thảo nguyên'], cs: ['AGI', 'END'], nac: 2, thit: 2, nguy: 0.02 },
    { ten: 'lợn lòi', dat: ['rừng', 'núi'], cs: ['STR', 'END'], nac: 3, thit: 3, nguy: 0.15, du: 1 },
    { ten: 'sói', dat: ['rừng', 'núi', 'tuyết', 'hoang mạc'], cs: ['STR', 'AGI'], nac: 3, thit: 2, nguy: 0.2, du: 1 },
  ];
  const LOAI = D.LOAI = {
    'Kim Điêu Liệp Phong': 'PER', 'Xích Lân Cự Mãng': 'VIT', 'Huyết Chu Độc Tướng': 'SPR', 'Hắc Giáp Địa Tích': 'END', 'Viêm Nham Cự Quy': 'VIT', 'Bạch Mao Viễn Cổ Viên': 'STR',
    'Cự Thể Kình Ngư': 'END', 'Băng Tinh Mãng Xà': 'SPR', 'Bạch Hổ Thú Vương': 'STR', 'Kim Sí Điêu Hoàng': 'AGI', 'Huyết Bức Vương': 'PER', 'Xích Viêm Liệp Báo': 'AGI',
    'Thiết Bì Hắc Hùng': 'STR', 'Thương Ưng Móng Thép': 'AGI', 'Thiết Lân Cự Tê': 'END', 'U Ảnh Báo Ma': 'AGI', 'Cửu Tiết Thiết Ngô Công': 'SPR', 'Băng Phách Huyền Hùng': 'VIT' };
  const dem = (k, v) => { D.dem[k] = (D.dem[k] || 0) + (v || 1); };
  const rb = (...a) => RNG.bam(['disan', TH.idx()].concat(a).join('|'));
  const dN = n => dai(Math.max(1, Math.min(19, n || 1)));
  const song = p => p && !p.vo && !p.chet && p.node !== '__chet__';
  const w = (p, ...k) => Math.max(0, ...k.map(x => (p.tag_w || {})[x] || 0));
  D.mua = () => Math.floor((TH.idx() % 12) / 3);
  const TEN_MUA = ['xuân', 'hạ', 'thu', 'đông'];
  const dat = n => (NODE[n] || {}).moi_truong || [];
  D.conO = n => CON.filter(c => c.dat.some(x => dat(n).includes(x)));
  // ----- phần thịt: [khoá, số, hạn, đã ướp]; khoá '' = thú thường, còn lại = tên loài yêu thú -----
  const kho = ai => (ai === S ? S.chan : ai.thit) || [];
  const datKho = (ai, ds) => { if (ai === S) S.chan = ds; else if (ds.length) ai.thit = ds; else delete ai.thit; };
  const tong = D.tong = ai => kho(ai).reduce((s, x) => s + x[1], 0);
  const them = (ds, k, n, han, uop) => { const x = ds.find(y => y[0] === k && y[2] === han && y[3] === uop); if (x) x[1] += n; else ds.push([k, n, han, uop]); return ds; };
  D.them = (ai, k, n) => { if (n > 0) { datKho(ai, them(kho(ai).slice(), k, n, TH.idx() + CF.tuoi, 0)); dem(k ? 'thit_yt' : 'thit', n); } };
  const bo = ds => { const t = TH.idx(), r = ds.filter(x => { if (x[2] >= t && x[1] > 0) return true; dem('hong', x[1]); return false; }); return r; };
  const loaiCua = ten => Object.keys(LOAI).find(l => ten && ten.includes(l));
  const nlNac = id => (TN.nl[id] || {}).d || 1;
  const DAI_LOAI = {}; for (const id in TN.nl) { const n = TN.nl[id]; if (n.g === 'yeu_thu') { const l = loaiCua(n.t); if (l && !DAI_LOAI[l]) DAI_LOAI[l] = n.d; } }
  // hạ được yêu thú (vật liệu id) → có thịt của loài đó
  D.roi = (ai, id, phan) => { const n = TN.nl[id], l = n && loaiCua(n.t); if (l) D.them(ai, l, phan || CF.thitYt[nlNac(id)] || 2); };
  // tăng chỉ số khi ăn thịt yêu thú
  const boi = (ai, loai) => {
    const b = LOAI[loai], d = DAI_LOAI[loai] || 1, nac = ai === S ? S.nac : ai.nac, mine = dN(nac); if (!b || !window.CS || d < mine - 1) return null;
    const g = +(CF.csThit * CS.F(nac) * Math.min(1.5, d / mine)).toFixed(2); if (!(g > 0)) return null;
    if (ai === S) { if (CS.tang) CS.tang({ [b]: g }); } else if (window.NCS) { NCS.them(ai, []); ai.cs[b] = +Math.min(CS.tran(nac), (ai.cs[b] || 0) + g).toFixed(2); }
    dem('an_boi'); return b;
  };
  // ăn một phần (sinh_ke gọi trước khi mua đồ ăn): ưu tiên linh thực hợp dải, rồi phần sắp hỏng
  D.an = ai => {
    const ds = kho(ai).slice(); if (!ds.length) return null; const t = TH.idx(), mine = dN(ai.nac);
    const linh = x => !!x[0] && (DAI_LOAI[x[0]] || 1) >= mine - 1, diem = x => (mine >= 3 && linh(x) ? 100 : 0) - (x[2] - t);
    let x = null; for (const y of ds) if (y[2] >= t && y[1] > 0 && (!x || diem(y) > diem(x))) x = y; if (!x) return null;
    x[1]--; datKho(ai, ds.filter(y => y[1] > 0)); dem('an'); if (x[0]) boi(ai, x[0]);
    return { ten: x[0] ? `thịt ${x[0]}` : 'thịt thú rừng', linh: linh(x) };
  };
  SK.anThit = D.an;
  // ----- săn -----
  const goc = () => { if (!S.vGoc) { S.vGoc = {}; NPCS.forEach(p => { if (song(p)) S.vGoc[p.node] = (S.vGoc[p.node] || 0) + 1; }); } return S.vGoc; };
  D.tran = n => D.conO(n).length ? Math.max(CF.choMin, Math.round((goc()[n] || 0) * CF.luot * CF.mua[D.mua()])) : 0;
  const luot = () => { const t = TH.idx(); if (!S.sanLuot || S.sanLuot.t !== t) S.sanLuot = { t, da: {} }; return S.sanLuot.da; };
  D.con = n => D.tran(n) - (luot()[n] || 0);
  const lay = n => { luot()[n] = (luot()[n] || 0) + 1; };
  const csTi = (ai, c) => { const nac = ai === S ? S.nac : ai.nac; if (!window.CS) return 0.8; const f = CS.F(nac) || 1; const v = b => ai === S ? ((S.cs && S.cs[b]) || f * 0.8) : NCS.cs(ai, b); return c.cs.reduce((s, b) => s + v(b), 0) / c.cs.length / f; };
  D.P = (ai, c) => Math.max(0.1, Math.min(0.95, CF.pNen + CF.pCs * csTi(ai, c) + CF.pNac * ((ai === S ? S.nac : ai.nac) - c.nac)));
  const nguy = (ai, c, cap) => c.nguy * (cap ? 0.5 : 1) * Math.max(0.3, 1 - 0.15 * ((ai === S ? S.nac : ai.nac) - c.nac));
  const chon = (p, duDuoc) => { let tot = null; for (const c of D.conO(p.node)) { if (c.du && !duDuoc) continue; const v = D.P(p, c) * c.thit * (1 - 2 * nguy(p, c)); if (!tot || v > tot.v) tot = { c, v }; } return tot && tot.c; };
  const muonSan = p => !(p.bt > 0) && !tong(p) && (p.nhin > 0 || p.thatNghiep || (p.bac || 0) < SK.luong(p) || rb('thich', p.id) < CF.sanThem * w(p, 'dung_cam', 'hieu_thang', 'phong_tung', 'mo_cuong'));
  const sanNpc = () => {
    const ds = NPCS.filter(p => song(p) && !(window.NKH && NKH.hoan && NKH.hoan(p)) && muonSan(p)).map(p => ({ p, x: (p.nhin ? -1 : 0) + rb('thu', p.id) })).sort((a, b) => a.x - b.x);   // người đói đi trước
    const cap = {};
    for (const { p } of ds) {
      if (tong(p) || D.con(p.node) <= 0) continue;
      const du = !p.nhin && p.nac >= 3, c = chon(p, du); if (!c) continue;
      if (c.du) { const k = p.node + '|' + c.ten; if (!cap[k]) { cap[k] = p; continue; } const q = cap[k]; delete cap[k]; lay(p.node); motChuyen([q, p], c); continue; }   // thú dữ: đợi đủ cặp
      lay(p.node); motChuyen([p], c);
    }
    for (const k in cap) { const p = cap[k]; if (D.con(p.node) <= 0) continue; const c = CON.find(x => p.node + '|' + x.ten === k); lay(p.node); motChuyen([p], c); }   // không rủ được ai thì đi một mình
  };
  const motChuyen = (doi, c) => {
    const cap = doi.length > 1, p0 = doi[0]; dem(c.du ? 'san_du' : 'san_hien'); if (cap) dem('san_cap');
    for (const p of doi) if (rb('nguy', p.id) < nguy(p, c, cap)) { p.bt = Math.max(p.bt || 0, CF.thuong); dem('bi_thuong'); }
    const P = Math.min(0.97, Math.max(...doi.map(p => D.P(p, c))) + (cap ? 0.15 : 0));
    if (rb('bat', p0.id) >= P) { dem('truot'); return; }
    const n = c.thit * (cap ? 2 : 1); doi.forEach((p, i) => D.them(p, '', Math.floor(n / doi.length) + (i < n % doi.length ? 1 : 0)));
  };
  // ----- hàng thịt: mỗi nút một người -----
  const NGHE_THIT = /Đồ Tể|Hàng [Tt]hịt|Thợ [Ss]ăn/;
  D.hang = () => { const o = {}; NPCS.forEach(p => { if (!song(p)) return; const d = (NGHE_THIT.test(p.cv || '') ? 0 : 1) + RNG.bam('hangthit|' + (window.NPC_SEED || 1) + '|' + p.id); if (!o[p.node] || d < o[p.node].d) o[p.node] = { p, d }; }); return o; };
  const gia = (ai, k) => Math.max(1, Math.round(k ? SK.luong({ nac: ((DAI_LOAI[k] || 1) - 1) * 4 + 1 }) * 0.3 : SK.gia(ai, 0)));
  const uop = (ai, x) => { const c = Math.round(SK.luong(ai) * CF.giaMuoi) * x[1]; if (x[3] || (ai.bac || 0) < c) return false; if (ai === S) S.bac -= c; else ai.bac -= c; x[2] += CF.muoi; x[3] = 1; dem('uop', x[1]); return true; };
  D.uopNg = () => { const ds = kho(S).slice(); let n = 0; ds.forEach(x => { if (!x[3] && uop(S, x)) n += x[1]; }); datKho(S, ds); log(n ? `Ướp muối ${n} phần thịt, giữ thêm ${CF.muoi} tháng.` : 'Không có thịt tươi để ướp, hoặc không đủ bạc mua muối.', n ? 'g' : 'b'); return n; };
  // trước bữa ăn: ai chưa có thịt thì mua ở hàng thịt (rẻ hơn cơm)
  const muaThit = H => {
    const cho = S.cho || (S.cho = {});
    for (const p of NPCS) {
      if (!song(p) || tong(p) || !cho[p.node] || (window.NKH && NKH.hoan && NKH.hoan(p))) continue; const h = H[p.node]; if (!h || h.p === p || SK.kieu(p) === 'phung') continue;
      const ds = cho[p.node], mine = dN(p.nac), x = ds.find(y => y[1] > 0 && (y[0] ? mine >= 3 && (DAI_LOAI[y[0]] || 1) >= mine - 1 : mine < 3)); if (!x) continue;
      const g = Math.max(1, Math.round(gia(p, x[0]) * CF.mua_)); if ((p.bac || 0) < g) continue;
      p.bac -= g; h.p.bac = (h.p.bac || 0) + g; x[1]--; D.them(p, x[0], 1); dem('mua_cho'); if (!x[1]) cho[p.node] = ds.filter(y => y[1] > 0);
    }
  };
  // sau bữa ăn: giữ lại một ít (ướp nếu được), dư bán cho hàng thịt
  const banDu = H => {
    const cho = S.cho || (S.cho = {});
    for (const p of NPCS) {
      if (!song(p) || !p.thit) continue; const h = H[p.node]; let ds = bo(p.thit), con = tong(p);
      if (con > CF.giuTuoi) ds.forEach(x => { if (!x[3]) uop(p, x); });
      const giu = ds.some(x => x[3]) ? CF.giuMuoi : CF.giuTuoi;
      if (h && h.p !== p && con > giu) for (const x of ds) { while (x[1] > 0 && con > giu) { const g = Math.round(gia(p, x[0]) * CF.ban); if ((h.p.bac || 0) < g) break; h.p.bac -= g; p.bac = (p.bac || 0) + g; x[1]--; con--; them(cho[p.node] || (cho[p.node] = []), x[0], 1, TH.idx() + CF.tuoi + CF.muoi, 1); dem('ban_cho'); } }
      datKho(p, ds.filter(x => x[1] > 0));
    }
    for (const n in cho) { cho[n] = bo(cho[n]); if (!cho[n].length) delete cho[n]; }
  };
  const t0 = SK.thang; SK.thang = function () {
    const H = D.hang();
    sanNpc(); muaThit(H);
    const r = t0.apply(this, arguments);
    banDu(H); if (S.chan) S.chan = bo(S.chan);
    return r;
  };
  // ----- người chơi: hạ thú trong trận → có thịt; đi săn; ướp -----
  if (typeof window.battle === 'function') { const b0 = window.battle; window.battle = function (kho_, ten, lv, opt) { const r = b0.apply(this, arguments);
    if (r && r.win && opt && opt.loai === 'yeu_thu') { const l = !opt.daThu && loaiCua(ten); if (l) { const n = CF.thitYt[DAI_LOAI[l] || 1] || 2; D.them(S, l, n); log(`Xẻ được ${n} phần thịt ${l} (linh thực).`, 'g'); } else if (opt.daThu) { D.them(S, '', 2); log('Xẻ được 2 phần thịt thú rừng.', 'g'); } }
    return r; }; }
  D.sanNg = du => {
    if ((S.tam || 0) < CF.tam) { log('Không đủ tinh lực để đi săn.', 'b'); return false; }
    const ds = D.conO(S.node).filter(c => !!c.du === !!du); if (!ds.length) { log(du ? 'Quanh đây không có thú dữ.' : 'Quanh đây không có thú nhỏ để săn.', 'b'); return false; }
    if (D.con(S.node) <= 0) { log('Tháng này quanh đây đã bị săn hết.', 'b'); return false; }
    const c = ds[Math.floor(rK('disan', 'con') * ds.length)]; S.tam -= CF.tam; lay(S.node);
    if (rK('disan', 'nguy') < nguy(S, c)) { S.hp = Math.max(1, Math.round(S.hp * 0.7)); log(`Bị ${c.ten} làm bị thương.`, 'b'); }
    if (rK('disan', 'bat') >= D.P(S, c)) { log(`Đi săn ${c.ten} mà tay trắng.`, 'm'); return true; }
    D.them(S, '', c.thit); log(`Săn được ${c.ten}: ${c.thit} phần thịt.`, 'g'); return true;
  };
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () {
      const ds = kho(S).filter(x => x[1] > 0), t = TH.idx(), o = D.conO(S.node);
      let r = `<h3>Thịt & đi săn</h3><p>Chạn: ${ds.length ? ds.map(x => `${x[1]} ${x[0] ? 'thịt ' + x[0] : 'thịt thú rừng'}${x[3] ? ' (muối)' : ''} · còn ${Math.max(0, x[2] - t)} tháng`).join('; ') : 'trống'}</p>`;
      r += `<p class="m">Quanh đây (mùa ${TEN_MUA[D.mua()]}): ${o.length ? o.map(c => c.ten).join(', ') + ` · còn ${Math.max(0, D.con(S.node))} lượt` : 'không có thú'}</p>`;
      if (o.length) r += `<p><button data-san="0">Săn thú nhỏ (${CF.tam} tinh lực)</button> <button data-san="1">Săn thú dữ (${CF.tam} tinh lực)</button>${ds.some(x => !x[3]) ? ' <button data-san="u">Ướp muối</button>' : ''}</p>`;
      return h0.apply(this, arguments) + r;
    };
    if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); nt.querySelectorAll('[data-san]').forEach(b => b.onclick = () => { if (b.dataset.san === 'u') D.uopNg(); else D.sanNg(+b.dataset.san); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; }
  }
})();
