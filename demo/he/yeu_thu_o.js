/* YTO — bước 4.4d (the_gioi/173 §4.11): yêu thú trên ô. Nạp sau o_chua.js, trước ui/ban_do_o.js. Chỉ có ở ?dd=1 (cần ổ thú OT, đi ô DIO). Tắt: ?yto=0. Mọi số TẠM (CF).
   - TINH ANH: đàn nào còn từ CF.ta.dan con thì một con trong chính đàn đó là tinh anh (không sinh thêm thú): mạnh hơn con thường của đàn, yếu hơn đầu ổ. Đứng ở một ô riêng quanh nơi đàn ở,
     tất định theo hạt ván, đổi chỗ mỗi mùa. Chỉ hiện khi ô đang trong tầm nhìn, hoặc đã nghe tin (S.och). Phải tới ô mới đánh được. Hạ: đàn vơi một con, món theo bậc như luật săn sẵn có, vài tháng sau có con khác lên.
     Sổ: S.tinhAnh['nút|loài'] = [tháng hạ, tháng có lại]. NPC: đang săn đàn đó (DSAN.danhYt) thì có phần 1 / số con gặp đúng nó, tự cân nhắc qua CN 'san_tinh_anh', khả năng thắng ATG; không dám thì săn con thường như cũ.
   - CHẠM CHÁN (gap_chuyen.js gọi YTO.xet): theo số thú thật của hai đầu đường, hoặc của nơi gần nhất khi ở ngoài đường. Không có thú thì phần thú bằng 0.
     Chênh cảnh giới: người chơi thấp hơn thú từ một nấc trở xuống thì đúng tỉ lệ trần (= mức của vùng); bằng hoặc cao hơn thì giảm dần theo số nấc.
     Loài hiếu chiến (hung trong o_thu.json): mức gốc thấp, tăng dần theo số GIỜ đã đi trong khu mà chưa gặp, có trần. Gặp rồi, ra khỏi khu, hoặc vào nơi thì về gốc. S.gch.k = { v: khu, h: giờ }.
     Cộng bằng tích phân theo giờ nên chia nhỏ quãng đường thành bao nhiêu ô, tổng vẫn vậy.
   - TÌM YÊU THÚ: ở ngoài nơi, quanh đó có đàn: tốn tinh lực, khả năng = mật độ đàn × khả năng đuổi kịp (nấc càng cao so với thú càng dễ). Hụt vẫn mất tinh lực. Thay nút «Săn con thường» ở ô ổ.
   - Cho 4.5: YTO.cho() = mọi tinh anh, đầu ổ còn sống và ô của nó; YTO.oCua(nút, loài) = ô có giao chiến của đàn đó. */
(function () {
  'use strict';
  const OBD = window.OBD, DIO = window.DIO, OT = window.OT, D = window.DSAN;
  if (!OBD || !DIO || !OT || !D || !window.CN || !window.KB || typeof S === 'undefined' || /[?&]yto=0(&|$)/.test(location.search)) return;
  const YTO = window.YTO = { dem: {} };
  const CF = YTO.CF = {
    ta: { dan: 2, nac: 1, suc: 1.08, chet: 0.06, lai: [4, 8], doiCho: 3, them: 3, so: { 'Thanh Phong Lang': 3, 'Thiết Nha Dã Trư': 3, 'Thạch Giác Sơn Dương': 3, 'Kim Điêu Liệp Phong': 2, 'Huyết Bức Vương': 2, 'Trúc Diệp Độc Xà': 2 }, monChinh: 1 },   // them: cứ thêm mấy con nữa thì thêm một tinh anh; so: tối đa theo loài, không ghi = 1 (188 §8b)
      // đàn từ mấy con; hơn con thường mấy nấc; sức so với cùng nấc (NPC); chết khi thua (NPC); mấy tháng có con khác; đổi chỗ mỗi mấy tháng (tạm)
    nghe: { thang: 0.25, ngong: 0.35, xa: 1 },                               // khả năng nghe tin mỗi tháng, mỗi lần nghe ngóng; trong mấy chặng đường (tạm)
    da: 0.38,                                                                // phần thú dữ thường (sói, lợn lòi) của một loài đủ đàn, thay phần nền cố định cũ (tạm)
    giam: 0.85,                                                              // bằng nấc: × 0,85; mỗi nấc cao hơn nhân thêm (tạm)
    hung: { goc: 0.5, tang: 0.17, tran: 2 },                                  // loài hiếu chiến: mức đầu, tăng mỗi giờ chưa gặp, trần (tạm)
    tim: { tam: 45, p: 0.55, nac: 0.06, min: 0.1, max: 0.95 },               // tìm yêu thú: tinh lực; đuổi kịp khi ngang nấc, thêm mỗi nấc (tạm)
  };
  const t = (k, b) => LOI.t('yto.' + k, b), idx = () => TH.idx(), dem = k => { YTO.dem[k] = (YTO.dem[k] || 0) + 1; }, ngam = () => !!(window.TG && TG.ngam), kep = CN.kep, KH = (n, l) => n + '|' + l;
  const rb = (...a) => RNG.bam(['yto', window.NPC_SEED || 1].concat(a).join('|')), so = () => S.tinhAnh || (S.tinhAnh = {}), dan = (n, l) => { const x = D.dan()[KH(n, l)]; return x ? x[0] : 0; };
  const tach = k => { const i = k.indexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; }, tenN = n => (NODE[n] || {}).ten || n;

  const san = (n, v) => Math.max(v, (window.DN && DN.cua(n) || [1])[0]), oGoc = (n, l) => { const x = D.dan()[KH(n, l)]; return x && OT.O.find(o => o.nut === x[1] && o.loai === l); };
  // nơi hoang: thú gặp được không yếu hơn sàn dải nền của vùng (luật 3.1, 4.3), nhưng con thường vẫn kém đầu ổ của đàn
  const nacQuanh = (n, l, dd) => { const v = D.nacYt(n, l, dd), o = oGoc(n, l); return o ? Math.max(v, Math.min(san(n, v), OT.nacDau(o) - 1)) : san(n, v); };

  // ---------- tinh anh ----------
  // một đàn có thể có nhiều tinh anh: con thứ j (0, 1, 2) ghi sổ riêng, S.tinhAnh['nút|loài'] và ['nút|loài#1']…; ngày lên tinh anh ở S.taT
  const KJ = (n, l, j) => KH(n, l) + (j ? '#' + j : ''), toiDa = l => (window.KHT ? CF.ta.so[l] || 1 : 1);
  const coJ = (n, l, j) => { if (!window.OCH || !(dan(n, l) >= CF.ta.dan + j * CF.ta.them) || !oGoc(n, l)) return false; const x = (S.tinhAnh || {})[KJ(n, l, j)]; return !x || idx() >= x[1]; };
  YTO.con = (n, l) => { const r = []; for (let j = 0; j < toiDa(l); j++) if (coJ(n, l, j)) r.push(j); return r; };
  YTO.co = (n, l, j) => (j == null ? YTO.con(n, l).length > 0 : coJ(n, l, j));
  // tuổi (tháng) từ khi lên tinh anh; con già nhất của đàn
  YTO.demTuoi = () => { const T = S.taT || (S.taT = {}), moi = !Object.keys(T).length, Y = D.dan(), con = new Set(); for (const k in Y) { const [n, l] = tach(k); for (const j of YTO.con(n, l)) { const q = KJ(n, l, j); con.add(q); if (T[q] == null) T[q] = idx() - (moi ? Math.floor(rb('tuoi', q) * 8) : 0); } } for (const q in T) if (!con.has(q)) delete T[q]; };
  YTO.tuoi = (n, l, j) => { const v = (S.taT || {})[KJ(n, l, j)]; return v == null ? 0 : idx() - v; };
  YTO.gia = (n, l) => YTO.con(n, l).reduce((m, j) => { const v = YTO.tuoi(n, l, j); return !m || v > m.tuoi ? { j, tuoi: v } : m; }, null);
  const gia01 = (n, l, j) => (window.KHT ? Math.min(1, YTO.tuoi(n, l, j) / KHT.CF.tienHoa) : 0);
  YTO.nac = (n, l) => { const o = oGoc(n, l), c = nacQuanh(n, l); return o ? Math.max(c, Math.min(c + CF.ta.nac, OT.nacDau(o) - 1)) : c; };
  YTO.suc = (n, l) => D.quai(YTO.nac(n, l)) * CF.ta.suc;
  let TA = null; const dsTa = () => {   // chỗ đứng giữ cho mọi đàn (kể cả đàn đang không có tinh anh) để con này chết không làm con khác đổi ô
    if (!window.OCH || !S.node) return []; const Y = D.dan(), ks = Object.keys(Y).filter(k => NODE[k.slice(0, k.indexOf('|'))]).sort(), mua = Math.floor(idx() / CF.ta.doiCho), sg = [window.NPC_SEED, OBD.ver, mua, OCH.khoaCho(), ks.join(), JSON.stringify(S.tinhAnh || 0)].join('#');
    if (!TA || TA.sg !== sg) { const ban = new Set(), ds = [], sau = [], cho = (id, n) => { const o = OCH.cho(id + '|' + (window.NPC_SEED || 1), n, i => ban.has(i)); if (o != null) ban.add(o); return o; };
      const dat = (n, l, j, id) => { const o = cho(id, n); if (o != null) ds.push({ id, loai: 'ta', n, o, l, j, v: { loai: l } }); };
      for (let j = 0; j < 3; j++) for (const k of ks) { const [n, l] = tach(k); if (OBD.nut(n) == null || j >= toiDa(l)) continue; const q = KJ(n, l, j), x = (S.tinhAnh || {})[q], ma = v => `ta:${q}|${mua}|${v}`; if (x && Math.floor(x[0] / CF.ta.doiCho) === mua) { cho(ma(x[2] || 0), n); sau.push([n, l, j, ma(x[1])]); } else dat(n, l, j, ma(x ? x[1] : 0)); }   // con vừa chết trong mùa: giữ ô cũ của nó, con thay xếp sau cùng
      sau.forEach(a => dat(...a)); TA = { sg, ds }; }
    return TA.ds.filter(x => YTO.co(x.n, x.l, x.j));
  };
  YTO.ds = dsTa;
  const dauO = () => (window.OCH ? OCH.ds().filter(x => x.loai === 'o' && (!window.DAUO || DAUO.song(x.v))) : []);
  YTO.cho = () => dsTa().map(x => ({ loai: 'ta', n: x.n, l: x.l, o: x.o })).concat(dauO().map(x => ({ loai: 'dau', n: x.n, l: x.v.loai, o: x.o })));
  YTO.oCua = (n, l) => { const c = YTO.cho().filter(x => x.n === n && x.l === l); return c.length ? c[0].o : null; };
  // phần được sau khi hạ một con của đàn, cùng luật với DSAN.sanYt: đàn vơi, thưởng treo, thịt, một món theo bậc
  const duoc = (n, l, b, chinh) => {
    D.haYt(n, l, 1); if (window.THO) THO.sauHa([S], n, l); const so1 = D.CF.thitYt[Math.max(1, b)] || 2; D.them(S, l, so1); const m = OT.mon(l, b), ten = m.length ? TN.nl[m[Math.floor(rK('yto', 'mon', l) * m.length)]].t : null; if (ten) themVat(ten, 1);
    if (chinh && m.length) themVat(TN.nl[m[0]].t, CF.ta.monChinh); log(t(ten ? 'duoc' : 'duoc_thit', { loai: l, so: so1, mon: ten }), 'g');
  };
  const ghiHa = (n, l, j) => { const T = idx(), [a, b] = CF.ta.lai, q = KJ(n, l, j || 0); so()[q] = [T, T + a + Math.floor(rb('lai', q, T) * (b - a + 1)), (so()[q] || [0, 0])[1]]; if (S.taT) delete S.taT[q]; };
  YTO.boTa = ghiHa;   // khi_the.js: con này lên thủ lĩnh
  const tamSan = () => TH.tam(D.CF.tam[2] * (window.NHA && NHA.heTam ? NHA.heTam() : 1));
  const danhTa = (n, l, j) => {   // o_chua.js gọi khi đứng ở ô của nó
    if (!YTO.co(n, l, j)) return false; const c = tamSan(); if (!ddHP()) return log(t('yeu'), 'b'), false; if ((S.tam || 0) < c) return log(t('het_suc'), 'b'), false; S.tam -= c;
    const r = battle('kho', t('ten', { loai: l }), YTO.nac(n, l), { loai: 'yeu_thu', san: 1 }); S.hp = Math.round(S.hp); if (!r || !r.win) return true;
    dem('nc_ha'); const b = D.bacYt(n, l), nac = YTO.nac(n, l), tuoi = gia01(n, l, j); ghiHa(n, l, j); duoc(n, l, b, 1); if (window.VQ) VQ.tuThu('tinh_anh', [S], n, l, nac, tuoi); return true;
  };

  // ----- NPC: di_san.js danhYt gọi khi đội đã tìm thấy đàn; undefined = không dính tới tinh anh -----
  CN.dangKyHD('san_tinh_anh', { nhu: 'kiem_bac', loi: ['lay_duoc', 'muon_thu'], hai: ['viec_nguy'], nhieu: c => CN.L(c.a) * KB.CF.nhieu });
  YTO.npcGap = (doi, n, l) => {
    const p = doi[0]; if (doi.includes(S)) return undefined; const J = YTO.con(n, l), u = rb('gap', idx(), p.id, KH(n, l)) * dan(n, l); if (!J.length || u >= J.length) return undefined; const j = J[Math.floor(u)]; dem('npc_gap');
    const L = CN.L(p), P = D.pThang(doi, YTO.suc(n, l)), b = D.bacYt(n, l), m = OT.mon(l, b)[0], c = CF.ta.chet;
    if (!(CN.xet(p, 'san_tinh_anh', { khoa: idx() + '|' + KH(n, l), g: (m ? GV.gia(m, p.node) : 0) * P / doi.length, vui: KB.CF.vui * L, vuiTag: ['dung_cam', 'hieu_thang', 'mo_cuong'], nguy: L * (1 - P) * (KB.CF.nguyThuong * (1 - c) + KB.CF.nguyMang * c) }).diem > 0)) { dem('npc_ne'); return undefined; }
    const biet = !ngam() && window.OCH && dsTa().some(x => x.n === n && x.l === l && x.j === j && S.och && S.och[x.id]), nac = YTO.nac(n, l), tuoi = gia01(n, l, j); if (!D.danh(doi, YTO.suc(n, l), c, 'ta' + p.id + KH(n, l))) { dem('npc_thua'); return false; }
    dem('npc_ha'); ghiHa(n, l, j); if (m) DOISAN.chia(p, doi, m, CF.ta.monChinh, p.node); D.haYt(n, l, 1); D.xeThit(doi, l, D.CF.thitYt[Math.max(1, b)] || 2); if (window.THO) THO.sauHa(doi, n, l); if (window.BCP) doi.forEach(q => BCP.haThu(q, l, nac)); if (window.VQ) VQ.tuThu('tinh_anh', doi, n, l, nac, tuoi);
    if (biet) log(t('nghe_ha', { ai: p.ten, ten: t('ten', { loai: l }), noi: tenN(n) }), 'm'); return true;
  };

  // ---------- chạm chán ----------
  const du = n => D.conO(n).filter(c => c.du);
  YTO.da = n => du(n).reduce((a, c) => a + CF.da * Math.min(1, D.so(n, c) / c.chua), 0);                       // gap_chuyen.js cất theo tháng (S.gch.v[n][2])
  const phanDan = n => { const d = D.day(n), G = GCH.CF; return d > 0 ? G.thuDan * Math.min(1.5, d) / d : 0; };
  YTO.muc = n => { const d = D.day(n); return phanDan(n) * d + YTO.da(n); };                                     // thay «phần nền + phần đàn» của 4.3
  // thú có thể gặp quanh nơi n: [mức mỗi giờ khi thú mạnh hơn người, con gì]
  const thu = n => {
    const k = GCH.nenThu(n), h = phanDan(n), ds = D.ytO(n).map(l => [k * h * D.dayL(n, l), { n, l, ten: l, nac: nacQuanh(n, l, 'hub'), hung: !!OT.loai[l].hung }]), da = ((GCH.v()[n] || [])[2]) || 0, c = da > 0 ? du(n) : [];
    c.forEach(x => ds.push([k * da / c.length, { n, da: x.ten, ten: x.ten, nac: san(n, x.nac) }])); return ds;
  };
  YTO.chenh = d => (d <= -1 ? 1 : Math.pow(CF.giam, d + 1));                                                    // d = nấc người chơi − nấc thú
  // tích phân mức hiếu chiến từ 0 tới h giờ
  const M = h => { const H = CF.hung, x = (H.tran - H.goc) / H.tang; return h <= x ? H.goc * h + H.tang * h * h / 2 : H.goc * x + H.tang * x * x / 2 + H.tran * (h - x); };
  YTO.tichHung = M;
  const daDi = v => { const k = (S.gch || {}).k; return k && k.v === v ? k.h : 0; };
  // z: bước của GCH.buoc (a, b: hai đầu đường; o: ô ngoài đường; ca: cả chặng một lần) → { L: tổng, ds: [[phần, con]] }
  YTO.xet = (z, g) => {
    const ds = [], them = (n, w, h0, gio) => { const m = M(h0 + gio) - M(h0); for (const [r, c] of thu(n)) { const e = r * w * YTO.chenh(S.nac - c.nac) * (c.hung ? m : gio); if (e > 0) ds.push([e, c]); } };
    if (z.ca) { them(z.a, 1, 0, g / 2); them(z.b, 1, 0, g / 2); } else if (z.a) { const h = daDi(z.vung); them(z.a, 0.5, h, g); them(z.b, 0.5, h, g); } else them(z.vung, z.o != null ? GCH.heHoang(z.o) : 1, daDi(z.vung), g);
    return { L: ds.reduce((s, x) => s + x[0], 0), ds };
  };
  YTO.chonThu = (X, u) => { let x = u * X.L; for (const d of X.ds) { x -= d[0]; if (x < 0) return d[1]; } return X.ds[X.ds.length - 1][1]; };
  YTO.daQua = (z, g, gap) => { if (gap || z.ca) delete S.gch.k; else S.gch.k = { v: z.vung, h: +(daDi(z.vung) + g).toFixed(4) }; };
  DIO.moc.push(r => { if (r.nut && S.gch) delete S.gch.k; return null; });
  // trận với con gặp giữa đường: thú thường đi bầy như lúc săn ở nơi
  YTO.tranGap = c => { const x = c.da && D.CON.find(z => z.ten === c.da); return x ? { loai: 'yeu_thu', san: 1, daThu: x.hs * (1 + D.CF.bayHs * ((x.bay[0] + x.bay[1]) / 2 - 1)) } : { loai: 'yeu_thu', san: 1 }; };
  YTO.sauGap = c => { if (c.l) return duoc(c.n, c.l, D.bacYt(c.n, c.l, 'hub')); const x = D.CON.find(z => z.ten === c.da); D.bot(c.n, x, 1); D.them(S, '', x.thit); log(t('duoc_da', { loai: c.da, so: x.thit }), 'g'); };

  // ---------- tìm yêu thú ----------
  const gan = i => { if (window.GCH) return GCH.noiGan(i); let n = null, d0 = 1e9; for (const z of DATA.ban_do.nut) { const j = OBD.nut(z.id), d = j == null ? 1e9 : OBD.xa(i, j); if (d < d0) { d0 = d; n = z.id; } } return n; };
  YTO.duoi = nac => kep(CF.tim.p + CF.tim.nac * (S.nac - nac), CF.tim.min, CF.tim.max);
  // ở ô o tìm được gì: { p: khả năng chung, tam, ds: [{ n, l, nac, b, w: mật độ, p }] } | null. Ở ô ổ: đúng đàn của ổ đó, đúng tầng
  YTO.coTim = o => {
    if (o == null || OBD.nutO(o)) return null; const x = window.OCH && OCH.tai1(o), oTh = x && x.loai === 'o' ? x : null, n = oTh ? oTh.n : gan(o); if (!n) return null; const dd = oTh ? OCH.noiO(oTh) : 'hub';
    const ds = D.ytO(n).filter(l => !oTh || l === oTh.v.loai).map(l => { const nac = nacQuanh(n, l, dd), w = D.tiYt(n, l); return { n, l, nac, b: D.bacYt(n, l, dd), w, p: w * YTO.duoi(nac) }; }).filter(z => z.w > 0); if (!ds.length) return null;
    const W = ds.reduce((s, z) => s + z.w, 0); return { ds, W, p: ds.reduce((s, z) => s + z.w * z.p, 0) / W, tam: TH.tam(CF.tim.tam) };
  };
  YTO.tim = () => {
    const k = DIO.chan(); if (k) return { t: k }; const c = DIO.ngoai() ? YTO.coTim(DIO.o()) : null; if (!c) return { t: t('tim.khong') }; if (!ddHP()) return { t: t('yeu') }; if ((S.tam || 0) < c.tam) return { t: t('tim.thieu', { can: c.tam, con: Math.floor(S.tam || 0) }) };
    S.tam -= c.tam; TH.dongBo(); const i = S.ytoN = (S.ytoN || 0) + 1; let u = rb('tim', i, 'loai') * c.W, z = c.ds[c.ds.length - 1]; for (const q of c.ds) { u -= q.w; if (u < 0) { z = q; break; } } dem('tim');
    const xong = (ok, s) => { log(s, ok ? 'g' : 'm'); if (typeof render === 'function') render(); return { ok, t: s }; };
    if (rb('tim', i, 'gap') >= z.p) return xong(false, t('tim.hut', { loai: z.l }));
    dem('tim_gap'); if (S.gch) delete S.gch.k; log(t('tim.kip', { loai: z.l, nac: z.nac }), 'm'); const r = battle('vua', z.l, z.nac, { loai: 'yeu_thu', san: 1 }); S.hp = Math.round(S.hp);
    if (r && r.win) duoc(z.n, z.l, z.b); return xong(!!(r && r.win), t(r && r.win ? 'tim.ha' : 'tim.thua', { loai: z.l }));
  };
  const pt = p => Math.max(1, Math.round(100 * p));
  YTO.chuTim = o => { const c = YTO.coTim(o); return c ? { t: t('tim.quanh', { ds: c.ds.map(z => t(OT.loai[z.l].hung ? 'tim.con_hung' : 'tim.con', { loai: z.l, nac: z.nac, p: pt(z.p) })).join('; ') }), nut: t('tim.nut', { tl: c.tam, p: pt(c.p) }), off: S.tam < c.tam ? t('tim.thieu', { can: c.tam, con: Math.floor(S.tam) }) : '' } : null; };

  // ---------- gắn vào thứ trên ô (o_chua.js) ----------
  if (!window.OCH) return;
  const d0 = OCH.ds, t0 = OCH.tai1, y0 = OCH.thay, n0 = OCH.ten, m0 = OCH.moTa;
  OCH.ds = () => d0().concat(dsTa()); OCH.tai1 = o => t0(o) || dsTa().find(x => x.o === o) || null;
  OCH.thay = x => (x && x.loai === 'ta' ? DIO.lop()[x.o] === 2 || !!(S.och && S.och[x.id]) : y0(x));
  OCH.ten = x => (x.loai === 'ta' ? t('ten', { loai: x.l }) : n0(x));
  OCH.moTa = x => { if (x.loai !== 'ta') return m0(x); const nac = YTO.nac(x.n, x.l), ra = [{ t: t('mo_ta', { loai: x.l, canh: CG.nhan(nac) }) }]; if (nac > S.nac) ra.push({ t: LOI.t('och.qua_suc', { nac: S.nac }), canh: true }); return ra; };
  OCH.viecThem.ta = x => [{ k: 'ta', gio: tamSan() / TH.chi(1), dd: OCH.noiO(x), nhan: t('danh'), off: '', lam: () => danhTa(x.n, x.l, x.j) }];
  // nghe tin: có thể nghe nói về một con quanh đó
  const nghe = khoa => { const ds = dsTa().filter(x => NHO.hop(S.node, x.n) <= CF.nghe.xa && !OCH.thay(x)); if (!ds.length) return; const x = ds[Math.floor(rb('nghe', khoa) * ds.length)]; OCH.nghe(x.id); dem('nghe'); log(t('nghe', { ten: t('ten', { loai: x.l }), noi: tenN(x.n) }), 'm'); };
  if (window.BIET && BIET.nghe) { const b0 = BIET.nghe; BIET.nghe = function (node) { const r = b0.apply(this, arguments); if (!ngam() && (node || S.node) === S.node && !DIO.ngoai()) { const i = S.ytoNg = (S.ytoNg || 0) + 1; if (rb('ngong', i) < CF.nghe.ngong) nghe('ngong' + i); } return r; }; }
  const th0 = TH.npcThang; TH.npcThang = function () {
    const r = th0.apply(this, arguments); try {
      for (const k in S.tinhAnh || {}) if (idx() >= S.tinhAnh[k][1] + 12) delete S.tinhAnh[k];
      if (!ngam() && S.hero && !S.chet) { if (S.och) { const con = new Set(dsTa().map(x => x.id)); for (const k in S.och) if (k.startsWith('ta:') && !con.has(k)) delete S.och[k]; } if (!DIO.ngoai() && !((S.giam_den || 0) > S.ngay) && rb('tin', idx(), S.node) < CF.nghe.thang) nghe('thang' + idx()); }
    } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r;
  };
  (window.QUEN = window.QUEN || []).push(() => { TA = null; });
})();
