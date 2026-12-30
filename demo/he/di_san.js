/* DSAN — đi săn, đàn thú và quái, thịt (the_gioi/131; chốt 2026-12-16). Nạp sau doi.js. Tắt: ?disan=0. Mọi số: tạm (CF).
   - 1 phần thịt = 1 tháng ăn. Có trong chạn thì ăn trước, dư mới bán cho hàng thịt. Thịt tươi hỏng sau 1 tháng, ướp muối giữ thêm 3.
   - Thú và yêu thú có SỐ CON THẬT theo nơi: săn thì vơi, sinh lại dần. Gặp được hay không = số còn lại / sức chứa. Đông dân thì ít thú; có yêu thú thì càng ít thú.
   - Đi theo bầy. Thú dữ và yêu thú là đánh thật (NPC so sức như đội săn; người chơi vào trận). Người đói chỉ săn thú hiền.
   - Yêu thú không bị săn thì đông lên, tràn sang nơi kế bên và tấn công người ở đó.
   - Bản thử Đại Dực (dd/o_thu.js, the_gioi/157): đàn sinh từ ổ, yếu một bậc mỗi cạnh rời ổ, sức chứa giảm theo dân và theo khoảng cách; xuân sinh nhiều, đông lan và tấn công nhiều. Bản đồ đầy đủ: mỗi loài một bậc như cũ.
   - Người có việc mà đi săn thì mất phần lớn tu luyện tháng sau (người đói, thất nghiệp, thợ săn thì không).
   - Thịt yêu thú là linh thực, tăng chỉ số theo loài; ăn cùng loài nhiều lần gần nhau thì tăng ít dần. Hàng thịt: mỗi nơi một người mua dư, bán rẻ hơn cơm. */
(function () {
  'use strict';
  if (!window.SK || !window.NHQ || !window.TH || !window.TN || typeof NPCS === 'undefined' || /[?&]disan=0(&|$)/.test(location.search)) return;
  const D = window.DSAN = { dem: {} };
  const CF = D.CF = {
    tuoi: 1, muoi: 3, giaMuoi: 0.01,          // hạn (tháng); giá muối mỗi phần = thu nhập tháng × giaMuoi
    mua: [1, 1, 1.15, 0.6], danK: 20, yEp: 0.6,          // mùa (gặp thú, sinh sản); dân K: sức chứa thú giảm nửa; yêu thú đầy thì thú còn (1 − yEp)
    pNen: 0.35, pCs: 0.3, pNac: 0.05, pMin: 0.3, pMax: 0.75, thuong: 2, thuongYt: 0.01,
    chetDu: 0.03, chetYt: 0.05, doiMax: 4, bayHs: 0.25,
    ytChua: [0, 8, 6, 4, 3, 2], ytDau: 0.6, ytSinh: window.ATG ? 0.5 : 0.34 /* tạm: có ATG thì người săn ít thua hơn, 0,34 làm đàn thưa đi một phần ba và gần hết thú hoạn; đo 2026-12-24 */, ytHoi: 0.17, ytTran: 1.5, lanTu: 1.2, pLan: 0.25, lanXa: 2, pCong: 0.08,
    bac0Chua: 10, xaK: 0.6, ytMua: [1.5, 1, 1, 0.7], dongLan: 1.5,          // có ổ (dd/o_thu.js): sức chứa con bậc 0; còn lại mỗi cạnh rời ổ; sinh theo mùa; mùa đông lan, tấn công
    ltNha: 0.5,                                          // mức "ngấy" cùng loài giảm mỗi tháng
    csThit: 0.01,                             // một phần thịt yêu thú cùng dải: +1 % mức chỉ số nấc hiện tại (thiên tài địa bảo +8 %)
    thitYt: [0, 2, 3, 3, 4, 4], giuTuoi: 1, giuMuoi: 4, ban: 0.5, mua_: 0.8, sanThem: 0.25, tam: [35, 55, 75],
  };
  // chua = sức chứa nơi vắng người; sinh = phần sức chứa sinh lại mỗi tháng; bay = cỡ bầy; hs = sức so với người cùng nấc (thú dữ mới đánh)
  const CON = D.CON = [
    { ten: 'thỏ, gà rừng', dat: ['đồng bằng', 'làng', 'đường'], cs: ['AGI', 'PER'], nac: 1, thit: 1, chua: 24, sinh: 0.3, bay: [1, 2] },
    { ten: 'cá', dat: ['sông', 'hồ', 'đầm lầy', 'bờ biển', 'đảo'], cs: ['PER', 'END'], nac: 1, thit: 1, chua: 24, sinh: 0.3, bay: [1, 3] },
    { ten: 'hươu, nai', dat: ['rừng', 'thảo nguyên'], cs: ['AGI', 'END'], nac: 2, thit: 2, chua: 10, sinh: 0.15, bay: [2, 5] },
    { ten: 'lợn lòi', dat: ['rừng', 'núi'], cs: ['STR', 'END'], nac: 3, thit: 3, chua: 8, sinh: 0.12, bay: [1, 2], du: 1, hs: 0.8 },
    { ten: 'sói', dat: ['rừng', 'núi', 'tuyết', 'hoang mạc'], cs: ['STR', 'AGI'], nac: 3, thit: 2, chua: 10, sinh: 0.1, bay: [3, 6], du: 1, hs: 0.55 },
  ];
  const BAY_YT = { 'Huyết Bức Vương': [2, 4], 'Cửu Tiết Thiết Ngô Công': [1, 2] };   // còn lại đi một mình
  const OT = window.OT || null; if (OT) Object.assign(BAY_YT, OT.BAY);
  const LOAI = D.LOAI = {
    'Kim Điêu Liệp Phong': 'PER', 'Xích Lân Cự Mãng': 'VIT', 'Huyết Chu Độc Tướng': 'SPR', 'Hắc Giáp Địa Tích': 'END', 'Viêm Nham Cự Quy': 'VIT', 'Bạch Mao Viễn Cổ Viên': 'STR',
    'Cự Thể Kình Ngư': 'END', 'Băng Tinh Mãng Xà': 'SPR', 'Bạch Hổ Thú Vương': 'STR', 'Kim Sí Điêu Hoàng': 'AGI', 'Huyết Bức Vương': 'PER', 'Xích Viêm Liệp Báo': 'AGI',
    'Thiết Bì Hắc Hùng': 'STR', 'Thương Ưng Móng Thép': 'AGI', 'Thiết Lân Cự Tê': 'END', 'U Ảnh Báo Ma': 'AGI', 'Cửu Tiết Thiết Ngô Công': 'SPR', 'Băng Phách Huyền Hùng': 'VIT' };
  if (OT) Object.assign(LOAI, OT.DS);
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
  // người chơi: S.chanThit. Trước 2026-12-23 để ở S.chan, trùng cờ «đang bị chặn đường» của hộp thoại (demo.js: null / số NPC) → nói chuyện là mất thịt, bị lính chặn thì văng lỗi. Bản lưu cũ: chuyển sang khi còn là mảng.
  const chanTa = () => { if (!S.chanThit && Array.isArray(S.chan)) { S.chanThit = S.chan; S.chan = null; } return S.chanThit; };
  const kho = ai => (ai === S ? chanTa() : ai.thit) || [];
  const datKho = (ai, ds) => { if (ai === S) S.chanThit = ds; else if (ds.length) ai.thit = ds; else delete ai.thit; };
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
    const t = TH.idx(), so = ai === S ? (S.ltKy || (S.ltKy = {})) : (ai.ltKy || (ai.ltKy = {})), cu = so[loai], ng = cu ? Math.max(0, cu[0] - CF.ltNha * (t - cu[1])) : 0; so[loai] = [+(ng + 1).toFixed(2), t];
    const g = +(CF.csThit * CS.F(nac) * Math.min(1.5, d / mine) / (1 + ng)).toFixed(2); if (!(g > 0)) return null;
    if (ai === S) { if (window.TUH && TUH.them) { const ds = TUH.thanhNac(S.nac).filter(x => (TUH.CF.nghieng[x] || []).includes(b)); TUH.them(g / CS.F(nac) * 100, ds.length ? ds : '*'); } } else if (window.NCS) { NCS.them(ai, []); ai.cs[b] = +Math.min(CS.tran(nac), (ai.cs[b] || 0) + g).toFixed(2); }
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
  // ----- đàn: thú lưu S.danThu[nút][con] (không có = đầy); yêu thú lưu S.yt['nút|loài'] = [số con, nút gốc] -----
  const laDaThu = id => { const n = TN.nl[id]; return n && n.g === 'yeu_thu' && !loaiCua(n.t); };                       // dã thú bậc 0 (Đại Dực): tính là thú thường
  const conDaThu = id => CON.find(c => c.ten === (/Sói/.test(TN.nl[id].t) ? 'sói' : 'lợn lòi'));
  let DT = null; const nutDaThu = () => { if (DT) return DT; DT = {}; for (const d of TN.diem) for (const [id] of d.nl || []) if (laDaThu(id)) { const c = conDaThu(id); (DT[d.n] || (DT[d.n] = new Set())).add(c); } return DT; };
  D.conO = n => CON.filter(c => c.dat.some(x => dat(n).includes(x)) || (nutDaThu()[n] && nutDaThu()[n].has(c)));
  const yt = () => { if (OT) { if (!S.yt || !S.ytO) { const cu = S.yt || {}; S.yt = {}; S.ytO = 1; OT.O.forEach(o => { const k = o.nut + '|' + o.loai; S.yt[k] = [cu[k] ? cu[k][0] : Math.round(CF.ytChua[Math.max(1, o.bac)] * CF.ytDau), o.nut]; }); OT.ver++; } return S.yt; }   // ván lưu trước 3.3: bỏ đàn cũ, giữ số con ở ổ
    if (!S.yt) { S.yt = {}; for (const d of TN.diem) for (const [id] of d.nl || []) { const n = TN.nl[id], l = n && n.g === 'yeu_thu' && loaiCua(n.t); if (l) S.yt[d.n + '|' + l] = [Math.round(CF.ytChua[DAI_LOAI[l] || 1] * CF.ytDau), d.n]; } } return S.yt; };
  D.dan = yt;
  // bậc của đàn l ở nút n (có ổ): theo ổ gốc và khoảng cách; dd: tầng người chơi đang đứng trong vùng yêu thú
  const bacYt = D.bacYt = (n, l, dd) => { const x = yt()[n + '|' + l], b = x ? OT.tang(x[1], n, l, dd) : null; return b === null ? OT.loai[l] ? OT.loai[l].dai[0] : 1 : b; };
  const daiYt = (n, l, dd) => (OT ? Math.max(1, bacYt(n, l, dd)) : DAI_LOAI[l] || 1);
  const nacYt = D.nacYt = (n, l, dd) => (OT ? OT.nac[bacYt(n, l, dd)] : nacDai(DAI_LOAI[l] || 1));
  const goc0 = (n, l) => (OT && bacYt(n, l) === 0 ? CF.bac0Chua : CF.ytChua[daiYt(n, l)] || 2);                            // sức chứa nơi vắng, ngay tại ổ
  const chuaYt = (n, l) => { if (!OT) return CF.ytChua[DAI_LOAI[l] || 1] || 2; const x = yt()[n + '|' + l], xa = x && x[1] !== n && window.NHO ? NHO.hop(x[1], n) : 0; return Math.max(1, goc0(n, l) * CF.danK / (CF.danK + (danSo()[n] || 0)) * Math.pow(CF.xaK, xa)); };
  D.ytO = n => Object.keys(yt()).filter(k => k.startsWith(n + '|') && yt()[k][0] >= 1).map(k => k.slice(n.length + 1));
  const epYt = n => Math.min(1, D.ytO(n).reduce((a, l) => a + yt()[n + '|' + l][0] / goc0(n, l) * (OT && bacYt(n, l) === 0 ? 0.5 : 1), 0));
  let DSO = null; const danSo = () => { const t = TH.idx(); if (!DSO || DSO.t !== t || DSO.n0 !== NPCS[0]) { DSO = { t, n0: NPCS[0], o: {} }; NPCS.forEach(p => { if (song(p)) DSO.o[p.node] = (DSO.o[p.node] || 0) + 1; }); } return DSO.o; };
  D.day = n => D.ytO(n).reduce((a, l) => a + yt()[n + '|' + l][0] / goc0(n, l), 0);                                       // đàn quanh nơi này đông tới đâu (1 = một ổ đầy)
  D.dayL = (n, l) => yt()[n + '|' + l][0] / goc0(n, l);                                                                // riêng một loài (yeu_thu_o.js)
  D.chua = (n, c) => Math.max(1, Math.round(c.chua * CF.danK / (CF.danK + (danSo()[n] || 0)) * (1 - CF.yEp * epYt(n))));
  D.so = (n, c) => { const v = ((S.danThu || {})[n] || {})[c.ten], m = D.chua(n, c); return v === undefined ? m : Math.min(m, v); };
  const bot = (n, c, k) => { const o = S.danThu || (S.danThu = {}), x = o[n] || (o[n] = {}); x[c.ten] = +Math.max(0, D.so(n, c) - k).toFixed(2); }; D.bot = bot;
  const muaK = () => CF.mua[D.mua()];
  D.ti = (n, c) => Math.min(1, D.so(n, c) / D.chua(n, c)) * Math.min(1, muaK());                                        // tỉ lệ gặp = phần còn lại
  const tiYt = (n, l) => { const x = yt()[n + '|' + l]; return x ? Math.min(1, x[0] / chuaYt(n, l)) : 0; }; D.tiYt = tiYt;
  // vật liệu lấy từ thú (tu_tim, to_doi, việc): gặp theo đàn thật, hạ thì đàn vơi
  D.tiVat = (n, id) => { if (laDaThu(id)) return D.ti(n, conDaThu(id)); const l = loaiCua((TN.nl[id] || {}).t); return l ? tiYt(n, l) : 1; };
  const haYt = (n, l, k) => { const x = yt()[n + '|' + l]; if (x) { x[0] = +Math.max(0, x[0] - k).toFixed(2); if (OT) OT.ver++; } }; D.haYt = haYt;
  D.ha = (n, id, k) => { if (laDaThu(id)) return bot(n, conDaThu(id), k || 1); const l = loaiCua((TN.nl[id] || {}).t); if (l) haYt(n, l, k || 1); };
  const bay = (r, con, so) => Math.max(1, Math.min(Math.floor(so), con[0] + Math.floor(r * (con[1] - con[0] + 1))));
  // ----- đánh thật (so sức) -----
  const quai = nac => XH.sm({ id: -1, nac, pv: {}, tag_w: {}, tinh: [] });
  const nacDai = d => (window.DOISAN && DOISAN.nacQuai) ? DOISAN.nacQuai(d) : (d - 1) * 4 + 2;
  // khả năng thắng: lúc cân nhắc và lúc đánh thật cùng một số (ai_thang.js; ?atg=0: s² / (s² + b²))
  const pThang = D.pThang = (doi, b, li) => { if (window.ATG && !doi.includes(S)) return ATG.pThu(doi, b, li); const s = doi.reduce((a, q) => a + XH.sm(q), 0), q = li > 0 ? b * s / (s + li) : b; return Math.max(0.05, Math.min(0.95, s * s / (s * s + q * q))); };
  D.quai = quai; const danh = D.danh = (doi, b, pChet, kh, li) => {   // li: toán lính đi cùng (thu_hoan.js)
    const P = pThang(doi, b, li);
    const yeu = doi.slice().sort((x, y) => XH.sm(x) - XH.sm(y))[0], thang = rb('danh', kh) < P;
    if (thang) { if (window.ATG ? ATG.xay(P, rb('xay', kh)) : rb('xay', kh) > P) { yeu.bt = Math.max(yeu.bt || 0, CF.thuong); dem('bi_thuong'); } return true; }   // thắng chật vật thì vẫn có người bị thương
    if (rb('chet', kh) < pChet && window.KT && KT.choChet && !(window.TRAN && TRAN.cuuGuc(yeu, {}) && (dem('cuu_guc'), 1))) { KT.choChet(yeu, 'yeu_thu'); dem('chet'); } else { yeu.bt = Math.max(yeu.bt || 0, CF.thuong); dem('bi_thuong'); }
    dem('thua'); return false;
  };
  const xeThit = D.xeThit = (doi, l, n) => doi.forEach((p, i) => D.them(p, l, Math.floor(n / doi.length) + (i < n % doi.length ? 1 : 0)));
  // một trận với yêu thú loài l ở nút n: null = không gặp
  const danhYt = (doi, n, l) => {
    const kh = doi[0].id + l + (D.lan || ''); if (window.TGO) TGO.ghi(doi, 'yt', n, l); if (rb('gap', kh) >= tiYt(n, l)) { dem('khong_gap'); return null; }
    if (window.YTO) { const r = YTO.npcGap(doi, n, l); if (r !== undefined) return r; }   // 4.4d: gặp đúng con tinh anh của đàn
    const k = bay(rb('bay', kh), BAY_YT[l] || [1, 1], yt()[n + '|' + l][0]);
    const nc = nacYt(n, l), d = daiYt(n, l);
    if (!danh(doi, quai(nc) * (1 + CF.bayHs * (k - 1)), CF.chetYt, kh)) return false;
    haYt(n, l, 1); xeThit(doi, l, CF.thitYt[d] || 2); dem('ha_yt'); if (window.THO) THO.sauHa(doi, n, l); if (window.BCP) doi.forEach(p => BCP.haThu(p, l, OT ? nc : undefined)); return true;
  };
  D.danhYt = danhYt; D.motChuyen = (...a) => motChuyen(...a);
  D.bayTB = id => { if (laDaThu(id)) return tb(conDaThu(id).bay || [1, 1]); const l = loaiCua((TN.nl[id] || {}).t); return l ? tb(BAY_YT[l] || [1, 1]) : 1; };   // số con trung bình một bầy
  D.danhVat = (p, n, id) => { if (laDaThu(id)) return motChuyen([p], n, conDaThu(id)); const l = loaiCua((TN.nl[id] || {}).t); return l ? danhYt([p], n, l) : null; };
  // ----- săn thú thường -----
  const csTi = (ai, c) => { const nac = ai === S ? S.nac : ai.nac; if (!window.CS) return 0.8; const f = CS.F(nac) || 1; const v = b => ai === S ? ((S.cs && S.cs[b]) || f * 0.8) : NCS.cs(ai, b); return c.cs.reduce((s, b) => s + v(b), 0) / c.cs.length / f; };
  D.P = (ai, c) => Math.max(CF.pMin, Math.min(CF.pMax, CF.pNen + CF.pCs * csTi(ai, c) + CF.pNac * ((ai === S ? S.nac : ai.nac) - c.nac)));
  const motChuyen = (doi, n, c) => {
    const kh = doi[0].id + c.ten + (D.lan || ''); if (window.TGO) TGO.ghi(doi, c.du ? 'du' : 'san', n, c.ten); dem(c.du ? 'san_du' : 'san_hien'); if (doi.length > 1) dem('san_doi');
    if (rb('gap', kh) >= D.ti(n, c)) { dem('khong_gap'); return null; }
    const k = bay(rb('bay', kh), c.bay, D.so(n, c)); let ha = 0;
    if (c.du) { if (!danh(doi, quai(c.nac) * c.hs * (1 + CF.bayHs * (k - 1)), CF.chetDu, kh)) return false; ha = Math.min(k, 1 + Math.floor(rb('so', kh) * doi.length)); if (window.BCP) doi.forEach(p => BCP.haThu(p, c.ten, c.nac)); }
    else { for (const p of doi) if (rb('bat', p.id + c.ten) < D.P(p, c)) ha++; ha = Math.min(k, ha); if (!ha) { dem('truot'); return false; } }
    bot(n, c, ha); xeThit(doi, '', c.thit * ha); return true;
  };
  // ước lượng để cân nhắc (kiem_bac.js), cùng công thức với lúc đánh thật: gap = khả năng gặp, thang = khả năng hạ, bt / chet = khi thua
  const uocDanh = (ai, b) => pThang([ai], b), tb = b => (b[0] + b[1]) / 2;
  D.uocThu = (ai, n, c) => c.du ? { gap: D.ti(n, c), thang: uocDanh(ai, quai(c.nac) * c.hs * (1 + CF.bayHs * (tb(c.bay) - 1))), bt: 1 - CF.chetDu, chet: CF.chetDu, thit: c.thit } : { gap: D.ti(n, c), thang: D.P(ai, c), bt: 0, chet: 0, thit: c.thit };
  D.uoc = (ai, n, id) => { if (laDaThu(id)) return D.uocThu(ai, n, conDaThu(id)); const l = loaiCua((TN.nl[id] || {}).t); return l ? { gap: tiYt(n, l), thang: uocDanh(ai, quai(nacYt(n, l)) * (1 + CF.bayHs * (tb(BAY_YT[l] || [1, 1]) - 1))), bt: 1 - CF.chetYt, chet: CF.chetYt } : { gap: 0, thang: 0, bt: 0, chet: 0 }; };
  D.uocDoi = (doi, n, l) => { const b = quai(nacYt(n, l)) * (1 + CF.bayHs * (tb(BAY_YT[l] || [1, 1]) - 1)); return { gap: tiYt(n, l), thang: pThang(doi, b), bt: 1 - CF.chetYt, chet: CF.chetYt }; };   // cả đội
  const thoSan = p => NGHE_THIT.test(p.cv || '');
  const matCong = p => { if (p.nhin || p.thatNghiep || thoSan(p)) return; p.banHai = TH.idx() + 1; dem('mat_tu'); };
  const chon = (p, duDuoc) => { let tot = null; for (const c of D.conO(p.node)) { if (c.du && !duDuoc) continue; const t = D.ti(p.node, c); if (t <= 0.05) continue; const v = t * c.thit * (c.du ? 0.7 : D.P(p, c)); if (!tot || v > tot.v) tot = { c, v }; } return tot && tot.c; };
  const muonSan = p => !(p.bt > 0) && !tong(p) && (p.nhin > 0 || p.thatNghiep || thoSan(p) || (p.bac || 0) < SK.luong(p) || rb('thich', p.id) < CF.sanThem * w(p, 'dung_cam', 'hieu_thang', 'phong_tung', 'mo_cuong'));
  const sanNpc = () => {
    const ds = NPCS.filter(p => song(p) && !(window.NKH && NKH.hoan && NKH.hoan(p)) && muonSan(p)).map(p => ({ p, x: (p.nhin ? -1 : 0) + rb('thu', p.id) })).sort((a, b) => a.x - b.x);   // người đói đi trước
    const cho = {};
    for (const { p } of ds) {
      if (tong(p)) continue;
      const c = chon(p, !p.nhin && p.nac >= 3); if (!c) continue;
      matCong(p);
      if (!c.du) { motChuyen([p], p.node, c); continue; }
      const k = p.node + '|' + c.ten, q = cho[k] || (cho[k] = []); q.push(p);              // thú dữ: gom đội
      if (q.length >= CF.doiMax - 1) { motChuyen(q, p.node, c); delete cho[k]; }
    }
    for (const k in cho) { const q = cho[k], i = k.indexOf('|'); motChuyen(q, k.slice(0, i), CON.find(c => c.ten === k.slice(i + 1))); }
  };
  // ----- sinh sôi, lan ra, tấn công người -----
  const vaoDuoc = (n, l, goc) => { if (!OT) return !window.DN || DN.vao(n, nacDai(DAI_LOAI[l] || 1)); const b = OT.bac(goc, n, l); return b !== null && (!window.DN || DN.vao(n, OT.nac[b])); };                                            // 3.1: thú không lan vào vùng có trần dải nền thấp hơn nấc của nó
  const sinh = () => {
    for (const n in S.danThu || {}) { const o = S.danThu[n]; for (const c of CON) { if (o[c.ten] === undefined) continue; const m = D.chua(n, c), v = o[c.ten] + Math.max(0.3, m * c.sinh) * muaK(); if (v >= m) delete o[c.ten]; else o[c.ten] = +v.toFixed(2); } if (!Object.keys(o).length) delete S.danThu[n]; }
    const Y = yt(), t = TH.idx(), m4 = D.mua(), dong = OT && m4 === 3 ? CF.dongLan : 1; if (OT) OT.ver++;
    for (const k of Object.keys(Y)) {
      const x = Y[k], i = k.indexOf('|'), n = k.slice(0, i), l = k.slice(i + 1), m = chuaYt(n, l);
      x[0] = +Math.min(m * CF.ytTran, x[0] + (x[0] >= 1 ? CF.ytSinh * (OT ? CF.ytMua[m4] : 1) : n === x[1] ? CF.ytHoi : 0)).toFixed(2);
      if (n !== x[1] && !vaoDuoc(n, l, x[1])) { delete Y[k]; continue; }                                                        // ván lưu cũ: đàn đã lan quá trần vùng
      if (x[0] < 1) { if (n !== x[1]) delete Y[k]; continue; }
      if (x[0] > m * CF.lanTu && rb('lan', k) < CF.pLan * dong && window.NHO && !(window.DAUO && DAUO.chan(x[1], l))) {
        const ke = Object.keys(danSo()).concat(Object.keys(NODE)).filter((v, j, a) => a.indexOf(v) === j && v !== n && v !== '__chet__' && NHO.hop(n, v) === 1 && NHO.hop(x[1], v) <= CF.lanXa && vaoDuoc(v, l, x[1]) && !(OT && v === x[1]));
        if (ke.length) { const v = ke[Math.floor(rb('lan2', k) * ke.length)], y = Y[v + '|' + l] || (Y[v + '|' + l] = [0, x[1]]); if (OT && v !== y[1] && OT.bac(x[1], v, l) > OT.bac(y[1], v, l)) y[1] = x[1]; y[0] += 1; x[0] -= 1; dem('lan'); if (v === S.node) log(`Nghe nói ${l} đã tràn về quanh đây.`, 'b'); }
      }
      if (rb('cong', k) >= CF.pCong * dong * (window.THO ? THO.heCong(n) : 1) * Math.min(CF.ytTran, x[0] / (OT ? goc0(n, l) : m))) continue;
      const dan = NPCS.filter(p => song(p) && p.node === n && !(p.bt > 0)); if (!dan.length) continue;
      const a = dan[Math.floor(rb('nan', k) * dan.length)], b = dan.find(q => q !== a && rb('cuu', k + q.id) < 0.3), doi = b ? [a, b] : [a]; dem('cong');
      const thang = danh(doi, quai(nacYt(n, l)), CF.chetYt, 'cong' + k); if (OT) dem('cong_b' + bacYt(n, l)); if (window.THO) THO.cong(n, l, thang);
      if (thang) { x[0] -= 1; xeThit(doi, l, CF.thitYt[daiYt(n, l)] || 2); }
      if (n === S.node) log(thang ? `${l} lao vào ${a.ten}, bị đánh hạ.` : `${l} tấn công ${a.ten}!`, thang ? 'm' : 'b');
    }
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
    for (const n in cho) { if (!Array.isArray(cho[n])) { delete cho[n]; continue; } cho[n] = bo(cho[n]); if (!cho[n].length) delete cho[n]; }   // bản lưu cũ: S.cho từng bị dùng chung với số lượng đã mua
  };
  // số dân nhớ theo lượt: xoá đầu mỗi tháng và trước mỗi việc của người chơi (nạp ván / xem trước không được dùng số cũ)
  const n0 = TH.npcThang; TH.npcThang = function () { DSO = null; return n0.apply(this, arguments); };
  const t0 = SK.thang; SK.thang = function () {
    const H = D.hang();
    sinh(); sanNpc(); muaThit(H);
    const r = t0.apply(this, arguments);
    banDu(H); if (chanTa()) S.chanThit = bo(S.chanThit);
    return r;
  };
  // ----- người chơi: hạ thú trong trận → có thịt; đi săn; ướp -----
  if (typeof window.battle === 'function') { const b0 = window.battle; window.battle = function (kho_, ten, lv, opt) { const r = b0.apply(this, arguments);
    if (r && r.win && opt && opt.loai === 'yeu_thu' && !opt.san) { const l = !opt.daThu && loaiCua(ten); if (l) { const n = CF.thitYt[daiYt(S.node, l, S.dd || 'hub')] || 2; D.them(S, l, n); haYt(S.node, l, 1); log(`Xẻ được ${n} phần thịt ${l} (linh thực).`, 'g'); } else if (opt.daThu) { D.haDaThu(ten); D.them(S, '', 2); log('Xẻ được 2 phần thịt thú rừng.', 'g'); } }
    return r; }; }
  const tonTam = i => { const ng = TH.tam(CF.tam[i] * (window.NHA && NHA.heTam ? NHA.heTam() : 1)); if ((S.tam || 0) < ng) { log('Không đủ tinh lực để đi săn.', 'b'); return false; } S.tam -= ng; return true; };
  D.sanNg = du => { DSO = null;
    const ds = D.conO(S.node).filter(c => !!c.du === !!du); if (!ds.length) { log(du ? 'Quanh đây không có thú dữ.' : 'Quanh đây không có thú nhỏ để săn.', 'b'); return false; }
    if (!tonTam(du ? 1 : 0)) return false;
    const c = ds.slice().sort((a, b) => D.ti(S.node, b) - D.ti(S.node, a))[Math.floor(rK('disan', 'con') * Math.min(2, ds.length))];
    if (rK('disan', 'gap') >= D.ti(S.node, c)) { log(`Lùng cả buổi không thấy ${c.ten} đâu.`, 'm'); return true; }
    const k = bay(rK('disan', 'bay'), c.bay, D.so(S.node, c));
    if (c.du) {
      const r = battle('vua', k > 1 ? `bầy ${c.ten} (${k} con)` : c.ten, c.nac, { loai: 'yeu_thu', daThu: c.hs * (1 + CF.bayHs * (k - 1)), san: 1 });
      if (!r || !r.win) return true;
      const ha = Math.min(k, 2); bot(S.node, c, ha); D.them(S, '', c.thit * ha); log(`Hạ ${ha} con ${c.ten}: ${c.thit * ha} phần thịt.`, 'g'); return true;
    }
    if (rK('disan', 'bat') >= D.P(S, c)) { log(`Đàn ${c.ten} chạy mất, tay trắng.`, 'm'); return true; }
    bot(S.node, c, 1); D.them(S, '', c.thit); log(`Săn được ${c.ten}: ${c.thit} phần thịt.`, 'g'); return true;
  };
  D.sanYt = l => { DSO = null;
    if (!tonTam(2)) return false;
    if (rK('disan', 'gap') >= tiYt(S.node, l)) { log(`Không tìm thấy dấu vết ${l}.`, 'm'); return true; }
    const k = bay(rK('disan', 'bay'), BAY_YT[l] || [1, 1], yt()[S.node + '|' + l][0]);
    const b = OT ? bacYt(S.node, l, S.dd || 'hub') : 0;
    const r = battle('vua', k > 1 ? `bầy ${l} (${k} con)` : l, nacYt(S.node, l, S.dd || 'hub') + (k - 1), { loai: 'yeu_thu', san: 1 });
    if (!r || !r.win) return true;
    haYt(S.node, l, 1); if (window.THO) THO.sauHa([S], S.node, l); const n = CF.thitYt[OT ? Math.max(1, b) : DAI_LOAI[l] || 1] || 2; D.them(S, l, n); log(`Hạ được ${l}, xẻ ${n} phần thịt (linh thực).`, 'g');
    if (OT) { const m = OT.mon(l, b), ten = m.length ? TN.nl[m[Math.floor(rK('disan', 'mon', l) * m.length)]].t : null; if (ten) { const so = slCan(ten, 1, 'lot|' + S.ngay + '|' + l); themVat(ten, so); log(`Lột được ${slMon(ten, so)} ${ten}.`, 'g'); } }
    else if (typeof ddLoot === 'function') ddLoot('yeu_thu', `Hạ ${l}`); return true;
  };
  // vùng yêu thú có ổ: gặp đúng loài đang ở đó, mạnh theo tầng (vòng ngoài, vùng sâu, ổ)
  if (OT && typeof window.ddTranThu === 'function') { const g0 = window.ddTranThu, F = { de: 0.75, vua: 1, kho: 1.1, rat_kho: 1.25 };
    window.ddTranThu = function (kho_) { const z = NODE[S.node]; if (z.tier !== 'VY' || z.san || !ddHP()) return g0.apply(this, arguments); DSO = null;
      const y = D.ytO(S.node); if (!y.length) { log('Đi cả buổi chỉ thấy dấu chân cũ, không gặp con thú nào.', 'm'); return null; }
      const l = pick(y), b = bacYt(S.node, l, S.dd || 'hub'); log(`Gặp ${l} (bậc ${b}, tương đương nấc ${OT.nac[b]}).`, 'm');
      const r = battle(kho_, l, Math.max(1, Math.round(OT.nac[b] * (F[kho_] || 1))), { loai: 'yeu_thu' }); S.hp = Math.round(S.hp); return r; }; }
  // dã thú của vùng săn Đại Dực (dd/san.js) cũng là đàn thật
  const bayDD = ten => CON.find(c => c.ten === (/Sói/.test(ten) ? 'sói' : 'lợn lòi'));
  D.gapDaThu = ten => { DSO = null; if (rK('disan', 'gapdd') < D.ti(S.node, bayDD(ten))) return true; log(`Lùng cả buổi không thấy ${ten} đâu.`, 'm'); return false; };
  D.haDaThu = ten => bot(S.node, bayDD(ten), 1);
  const muc = t => t >= 0.7 ? 'đông' : t >= 0.35 ? 'thưa' : t > 0 ? 'rất hiếm' : 'cạn';
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { DSO = null;
      const ds = kho(S).filter(x => x[1] > 0), t = TH.idx(), o = D.conO(S.node), y = D.ytO(S.node);
      let r = `<h3>Thịt & đi săn</h3><p>Chạn: ${ds.length ? ds.map(x => `${x[1]} ${x[0] ? 'thịt ' + x[0] : 'thịt thú rừng'}${x[3] ? ' (muối)' : ''} · còn ${Math.max(0, x[2] - t)} tháng`).join('; ') : 'trống'}</p>`;
      r += `<p class="m">Thú quanh đây (mùa ${TEN_MUA[D.mua()]}): ${o.length ? o.map(c => `${c.ten} (${muc(D.ti(S.node, c))})`).join(', ') : 'không có'}${y.length ? `<br>Yêu thú: ${y.map(l => `${l} (${OT ? `nấc ${nacYt(S.node, l, S.dd || 'hub')}, ` : ''}${muc(tiYt(S.node, l))})`).join(', ')}` : ''}</p>`;
      const nut = [o.some(c => !c.du) ? `<button data-san="0">Săn thú nhỏ (${CF.tam[0]} tinh lực)</button>` : '', o.some(c => c.du) ? `<button data-san="1">Săn thú dữ (${CF.tam[1]} tinh lực)</button>` : ''].concat(y.map(l => `<button data-san="y:${l}">Săn ${l} (${CF.tam[2]} tinh lực)</button>`), ds.some(x => !x[3]) ? '<button data-san="u">Ướp muối</button>' : '').filter(Boolean).join(' ');
      return h0.apply(this, arguments) + r + (nut ? `<p>${nut}</p>` : '');
    };
    if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); nt.querySelectorAll('[data-san]').forEach(b => b.onclick = () => { const k = b.dataset.san; if (k === 'u') D.uopNg(); else if (k.startsWith('y:')) D.sanYt(k.slice(2)); else D.sanNg(+k); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; }
  }
})();
