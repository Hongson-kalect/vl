/* GCH — bước 4.3 (the_gioi/172 B2 §3.3, §3.5, §3.8; 159 §3.8; 173 §4.3): an ninh cạnh, gặp chuyện trên đường, báo trước. Nạp ngay sau di_theo_o.js. Chỉ có ở ?dd=1. Tắt: ?gch=0.
   - Mỗi cạnh có khả năng gặp MỖI GIỜ, tách thú và cướp, tính lại một lần đầu mỗi tháng (cất ở S.gch.c để lưu / nạp giữa tháng không lệch) từ thứ đã có:
     đàn quanh hai đầu (DSAN.day), thú hoạn (THO.o), thổ phỉ sống quanh đó, an ninh của nơi (DS.xem: đã gồm tuần tra, thuế, chính sách), lớp vùng (n.lop). Chiến sự: chưa có hệ nào, có thì cộng vào GCH.tinh.
   - Đi g giờ thì gặp với 1 − e^(−λ·g): chia nhỏ thành bao nhiêu ô tổng cũng không đổi; bấm nút kề kiểu cũ xét một lần cho cả chặng, cùng tổng.
   - Sức thứ gặp rút trong dải nền của vùng (NODE.dai: đầu cạnh gần hơn; ngoài đường: nơi gần nhất), cả sàn lẫn trần, lệch về phía sàn. Tất định: RNG.bam theo số lần đã xét (S.gch.n).
   - Người chơi chọn: đánh (gaySu / battle), chạy (lùi lại, lần sau xét lại), ẩn (công thức lẻn của cong_chan.js), đưa bạc (cướp). Đang chờ chọn: S.gchCho. Chạy ngầm, không có màn hình, hoặc GCH.tu: tự chọn.
   - NPC: cân nhắc trước khi đi (CN 'di_xa', yếu tố nguy của trạm và cổng), đi thật thì gặp chuyện với cùng λ, giải bằng DSAN.danh.
   - Báo trước: chỉ khi đã nghe (S.gch.nghe) hoặc đã tới đó. Không bao giờ chặn.
   S.gch = { t: tháng, c: { mã cạnh: [thú, cướp] }, n: số lần đã xét, qua: bước vừa giải quyết xong, nghe: { mã cạnh: [tháng nghe, 'thu' | 'cuop'] } }. Mọi số TẠM. */
(function () {
  'use strict';
  if (!window.DIO || !window.OBD || !window.DN || !DN.on || !window.DSAN || !window.DS || !window.CN || /[?&]gch=0(&|$)/.test(location.search)) return;
  const GCH = window.GCH = { dem: {}, tu: false, im: false };
  const CF = GCH.CF = {
    goc: 0.05, nen: { loi: 0.2, trung_du: 0.5, bien: 1.6 },          // mức gốc mỗi giờ; độ hoang của lớp vùng
    anHoang: 35, phiDay: 6, phiKe: 0.35,                             // an ninh nơi không ai quản; số thổ phỉ coi là đầy; thổ phỉ ở nơi kề tính bấy nhiêu
    thuNen: 0.4, thuDan: 0.8, dong: 1.3, hoan: 1.6,                  // thú: phần nền, phần theo đàn; mùa đông; đang thú hoạn
    hoang: { thu: 2, cuop: 0.6 },                                    // ngoài đường so với đường: thú nhiều hơn, cướp ít hơn
    dia: { rung: 1.4, rung_ram: 1.6, nui: 1.2, nui_tuyet: 1.2, dam_lay: 1.3 },
    lech: 2.2,                                                       // nấc = sàn + r^lech × bề rộng dải: phần lớn gần sàn
    chay: { p: 0.45, nac: 0.05, cuoi: 0.1, min: 0.1, max: 0.9 }, muiThu: 0.1,   // chạy; thú đánh hơi: khó ẩn hơn
    nop: { phan: 0.25, san: 10 }, mat: 0.5,                          // cướp đòi phần bạc mang theo, ít nhất san × dải; thua thì mất phần này
    chet: { thu: 0.05, cuop: 0.02, nac: 0.1, max: 0.7 },            // người chơi thua: khả năng mất mạng, thêm mỗi nấc kém
    npc: { chet: 0.03, nac: 0.01, max: 0.15, mat: 0.4, can: { ve: 3, hoc: 1.5, cho: 1.2, bang: 1.2, thu: 1.5, gap: 4, di_lai: 0.6, khac: 1 }, vong: 1 },   // can: lý do đi, tính bằng tháng thu nhập
    bao: { nguong: 0.18, nghe: 0.35, sai: 0.1, buoc: 2, giu: 12, xa: 0.3 },   // cả chặng trên mức này thì người ta đồn; mỗi tháng nghe; tin sai; trong mấy cạnh; nhớ mấy tháng; mức «chênh sức» vẫn báo
  };
  const t = (k, b) => LOI.t('gch.' + k, b), idx = () => TH.idx(), dem = k => { GCH.dem[k] = (GCH.dem[k] || 0) + 1; }, ngam = () => !!(window.TG && TG.ngam), kep = CN.kep;
  const rb = (...a) => RNG.bam(['gch', window.NPC_SEED || 1].concat(a).join('|')), song = p => p && !p.vo && !p.chet && !p.dead, ve = () => { if (typeof render === 'function') render(); };
  const so = () => S.gch || (S.gch = { t: -1, c: {}, n: 0, nghe: {} }), tenN = n => (NODE[n] || {}).ten || n;

  // ---------- an ninh ----------
  const phi = p => /^(son_tac|hai_tac)$/.test(p.tp), nenN = n => CF.nen[DN.lop(n)] ?? CF.nen.trung_du;
  GCH.nenThu = n => CF.goc * nenN(n) * (DSAN.mua() === 3 ? CF.dong : 1) * (window.THO && THO.o && THO.o(n) ? CF.hoan : 1);   // vùng, mùa, thú hoạn; còn nhân với số thú
  let NG = null;   // số liệu từng nơi, tính một lần cho mỗi lần tính cạnh
  const noiSo = () => { const c = {}; for (const p of NPCS) if (song(p) && phi(p) && !((p.giam || 0) > S.ngay)) c[p.node] = (c[p.node] || 0) + 1;
    const o = {}; for (const n in NODE) { if (!DN.cua(n)) continue; let f = c[n] || 0; for (const m in ADJ[n] || {}) f += (c[m] || 0) * CF.phiKe; const x = DS.xem(n), an = x ? x.an : CF.anHoang;
      o[n] = { cuop: CF.goc * (0.5 * nenN(n) + 0.5 * Math.min(1, f / CF.phiDay)) * (0.3 + 1.4 * (1 - an / 100)), thu: GCH.nenThu(n) * (window.YTO ? YTO.muc(n) : CF.thuNen + CF.thuDan * Math.min(1.5, DSAN.day(n))) }; if (window.YTO) o[n].da = +YTO.da(n).toFixed(5); } return o; };
  GCH.tinh = () => { const G = so(); NG = noiSo(); G.c = {}; G.t = idx(); for (const e of DATA.ban_do.canh) { const a = NG[e.a], b = NG[e.b]; if (a && b) G.c[DG.id(e.a, e.b)] = [+((a.thu + b.thu) / 2).toFixed(5), +((a.cuop + b.cuop) / 2).toFixed(5)]; }
    G.v = {}; for (const n in NG) G.v[n] = [+NG[n].thu.toFixed(5), +NG[n].cuop.toFixed(5)].concat(NG[n].da != null ? NG[n].da : []); };   // [2]: thú dữ thường (4.4d)
  const du = () => { const G = so(); if (G.t !== idx() || !G.v) GCH.tinh(); return G; };
  const K0 = [0, 0];
  GCH.v = () => du().v;                                                              // 4.4b: [thú, cướp] mỗi giờ của từng nơi, cho mức thú trong giờ đi (o_ban_do.js)
  GCH.canh = (a, b) => du().c[DG.id(a, b)] || K0;                                    // [thú, cướp] mỗi giờ
  GCH.an = (a, b) => { const [x, y] = GCH.canh(a, b); return Math.round(100 * Math.exp(-(x + y) * 10)); };   // mức an ninh 0–100 để đọc: khả năng đi 10 giờ yên ổn
  GCH.p = (r, g) => 1 - Math.exp(-(r[0] + r[1]) * g);
  let GAN = null; const gan = i => { if (!GAN) GAN = new Map(); let n = GAN.get(i); if (n) return n; let d0 = 1e9; for (const z of DATA.ban_do.nut) { const j = OBD.nut(z.id); if (j == null || !DN.cua(z.id)) continue; const d = OBD.xa(i, j); if (d < d0) { d0 = d; n = z.id; } } GAN.set(i, n); return n; };
  GCH.noiGan = gan;                                                                  // vùng của ô = nơi gần nhất
  GCH.heHoang = i => CF.hoang.thu * (CF.dia[(OBD.dia(i) || {}).id] || 1);
  GCH.hoang = i => { const v = du().v[gan(i)] || K0; return [v[0] * GCH.heHoang(i), v[1] * CF.hoang.cuop]; };
  const giuaChuoi = (a, b, k) => { const c = OBD.chuoi(a, b); return !c || k <= (c.length - 1) / 2 ? a : b; };
  // một bước ô: r = kết quả tinh() của di_theo_o.js → { r: [thú, cướp], vung: nơi cho dải nền, a, b }
  GCH.buoc = (i, j, r) => {
    if (r.canh) return { r: GCH.canh(r.canh[0], r.canh[1]), vung: giuaChuoi(r.canh[0], r.canh[1], r.c[1]), a: r.canh[0], b: r.canh[1] };
    if (r.duong) { const di = OBD.duong(i), e = OBD.duong(j).filter(x => di.some(z => z.a === x.a && z.b === x.b)).sort((x, y) => { const p = GCH.canh(x.a, x.b), q = GCH.canh(y.a, y.b); return p[0] + p[1] - q[0] - q[1]; })[0]; if (e) return { r: GCH.canh(e.a, e.b), vung: gan(j), a: e.a, b: e.b }; }
    return { r: GCH.hoang(j), vung: gan(j), o: j };
  };

  // ---------- thứ gặp ----------
  GCH.nac = (n, x) => { const d = DN.cua(n) || [1, 18]; return d[0] + Math.min(d[1] - d[0], Math.floor(Math.pow(x, CF.lech) * (d[1] - d[0] + 1))); };
  const tenThu = (nac, x) => { if (nac <= 3 || !window.OT) return x < 0.5 ? 'sói' : 'lợn lòi'; const ds = Object.keys(OT.loai).map(l => [Math.abs(OT.nac[OT.loai[l].goc] - nac), l]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)), g = ds.filter(z => z[0] === ds[0][0]); return g[Math.floor(x * g.length)][1]; };
  // X (4.4d, yeu_thu_o.js): thú có thật quanh đó theo số con, chênh nấc, hiếu chiến; không có X thì rút theo dải nền như 4.3
  const sinh = (z, khoa, X, g) => { const a = X ? X.L : z.r[0], loai = rb(khoa, 'loai') * (a + z.r[1] * (X ? g : 1)) < a ? 'thu' : 'cuop'; if (X && loai === 'thu') return Object.assign({ loai, vung: z.vung, khoa }, YTO.chonThu(X, rb(khoa, 'ten'))); const nac = GCH.nac(z.vung, rb(khoa, 'nac')); return { loai, nac, vung: z.vung, ten: loai === 'thu' ? tenThu(nac, rb(khoa, 'ten')) : t('ten_cuop'), khoa }; };
  const pChay = nac => kep(CF.chay.p + CF.chay.nac * (S.nac - nac) + (window.HTR && HTR.toc() > 1 ? CF.chay.cuoi : 0), CF.chay.min, CF.chay.max);
  const pAn = (nacMinh, c) => { const L = CC.CF.lan; return kep(L.p + L.nac * (nacMinh - c.nac) - (c.loai === 'thu' ? CF.muiThu : 0), L.min, L.max); };
  const doi = c => Math.min(S.bac, Math.max(CF.nop.san * dai(S.nac), Math.round(S.bac * CF.nop.phan)));
  const duNop = c => c.loai === 'cuop' && S.bac >= CF.nop.san * dai(S.nac);
  GCH.chon = c => { const o = [{ id: 'danh', p: null }, { id: 'chay', p: pChay(c.nac) }, { id: 'an', p: pAn(S.nac, c) }]; if (c.loai === 'cuop') o.push({ id: 'nop', bac: doi(c), off: !duNop(c) }); return o; };
  const tuChon = c => (c.nac <= S.nac + 1 && S.hp >= 0.5 * mx('khi_huyet') ? 'danh' : duNop(c) ? 'nop' : 'an');
  // giải một lần gặp của người chơi → 'qua' (đi tiếp), 'ngung' (qua được nhưng nên dừng), 'lai' (lùi lại), 'chet'
  GCH.lam = (c, cach) => {
    const b = { ten: c.ten, nac: c.nac }; dem('nc_' + cach);
    if (cach === 'nop' && duNop(c)) { const g = doi(c); S.bac -= g; log(t('log.nop', { bac: g }), 'b'); return 'qua'; }
    if (cach === 'chay') { if (rb(c.khoa, 'chay') < pChay(c.nac)) { log(t('log.chay', b), 'm'); return 'lai'; } log(t('log.chay_hut', b), 'b'); }
    if (cach === 'an') { if (rb(c.khoa, 'an') < pAn(S.nac, c)) { log(t('log.an', b), 'g'); return 'qua'; } log(t('log.an_hut', b), 'b'); }
    const nang = window.TT && TT.bac() >= 2, k = (window.gaySu || battle)('vua', c.ten, c.nac, c.loai !== 'thu' ? null : window.YTO && c.n ? YTO.tranGap(c) : { loai: 'yeu_thu' });
    if (k && k.win) { dem('nc_thang'); if (c.loai === 'thu' && window.YTO && c.n) YTO.sauGap(c); else if (c.loai === 'thu') { DSAN.them(S, '', 2); log(t('log.thang_thu', b), 'g'); } else { const g = Math.round(0.5 * quaGia()); S.bac += g; log(t('log.thang_cuop', { ten: c.ten, bac: g }), 'g'); } return 'qua'; }
    dem('nc_thua'); const p = nang ? 1 : Math.min(CF.chet.max, CF.chet[c.loai] + CF.chet.nac * Math.max(0, c.nac - S.nac) * (c.loai === 'thu' ? 1 : 0.5));
    if (rb(c.khoa, 'chet') < p) { dem('nc_chet'); const ly = t('log.chet_' + c.loai, b); log(ly, 'b'); TT.chet(ly); if (S.chet) return 'chet'; }
    if (c.loai === 'cuop') { const m = Math.round(S.bac * CF.mat); S.bac -= m; log(t('log.thua_cuop', { ten: c.ten, bac: m }), 'b'); } else { if (TT.bac() < 1) TT.nang(c.ten, 1); log(t('log.thua_thu', b), 'b'); }
    return 'ngung';
  };
  const tuDong = () => GCH.tu || ngam() || !(window.UI && UI.ve);
  GCH.doan = (z, g, n) => { const X = window.YTO ? YTO.xet(z, g) : null, p = X ? 1 - Math.exp(-(X.L + z.r[1] * g)) : GCH.p(z.r, g); return rb('nc|' + n) < p ? sinh(z, 'nc|' + n, X, g) : null; };   // lần xét thứ n có gặp không, gặp gì (cảnh thử dùng để dựng sẵn)
  const xet = (z, g, ma) => {   // → null: đi được; 'cho' | 'lai' | 'chet': không bước
    const G = so(); if (G.qua === ma) { delete G.qua; return null; } delete G.qua; if (GCH.im) return null;
    const c0 = GCH.doan(z, g, G.n = (G.n || 0) + 1); if (window.YTO) YTO.daQua(z, g, !!c0); if (!c0) return null;
    const c = Object.assign(c0, { ma, a: z.a, b: z.b }); dem('nc_gap_' + c.loai); if (z.a) ngheVe(z.a, z.b, c.loai);
    log(t('gap.' + c.loai, { ten: c.ten, nac: c.nac }), 'b');
    if (tuDong()) { const r = GCH.lam(c, tuChon(c)); return r === 'lai' || r === 'chet' ? r : null; }
    S.gchCho = c; return 'cho';
  };
  // di_theo_o.js gọi khi sắp bước i → j (đã qua trạm, cổng)
  GCH.truoc = (i, j, r, uu) => { const v = xet(GCH.buoc(i, j, r), r.gio, i + '>' + j); if (v === 'cho') Object.assign(S.gchCho, { o: i, j, uu: uu || r.canh || null }); return v; };
  // demo.js di() gọi khi sắp rời nút theo cách cũ: cả chặng một lần
  GCH.chanDi = to => {
    const a = S.node, r = GCH.canh(a, to); if (!(r[0] + r[1] > 0) || ADJ[a][to] === 1) return false;   // cạnh tạm của trận truyền tống: không có đường
    const v = xet({ r, vung: rb('nua', (so().n || 0) + 1) < 0.5 ? a : to, a, b: to, ca: 1 }, gioDi(ADJ[a][to]), a + '>>' + to); if (v === 'cho') Object.assign(S.gchCho, { tu: a, to }); return !!v;
  };
  GCH.dung = c => (c.o != null ? DIO.o() === c.o : c.tu === S.node && !DIO.ngoai());
  GCH.giai = cach => {
    const c = S.gchCho; if (!c) return; S.gchCho = null; if (!GCH.dung(c)) return ve();
    const r = GCH.lam(c, cach); if (r === 'lai' || r === 'chet' || S.chet) return ve();
    so().qua = c.ma; if (r === 'ngung') return ve();
    if (c.o != null) return DIO.sauGap(c);
    if (window.DG) S.dgQua = { k: DG.id(c.tu, c.to), m: idx(), tu: c.tu }; ((window.UI && UI.di) || di)(c.to);
  };

  // ---------- NPC ----------
  const L = p => CN.L(p), chetN = (p, nac) => Math.min(CF.npc.max, CF.npc.chet + CF.npc.nac * Math.max(0, nac - (p.nac || 1)));
  const giua = n => GCH.nac(n, 0.5), TB = {};
  // hại dự tính khi NPC đi cạnh a → b, bằng tháng thu nhập: khả năng gặp × thua × giá (thương, mạng); theo chênh nấc với dải nền
  const sucN = p => (window.ATG ? ATG.suc(p) : XH.sm(p));   // cùng hàm với kết quả thật (DSAN.danh → ATG.pThu)
  const thua = (sm, nac) => { const q = TB[nac] || (TB[nac] = DSAN.quai(nac)); if (window.ATG) return 1 - ATG.pSo(sm, ATG.sucThu(q)); return 1 - kep(sm * sm / (sm * sm + q * q), 0.05, 0.95); };
  // T (4.5, the_gioi_o.js): lối tắt của cạnh đang xét; null = đi đường; bỏ trống = lối người này sẽ chọn
  GCH.haiNpc = (p, a, b, sm, T) => { if (T === undefined) T = window.TGO ? TGO.tatCua(p, a, b) : null; const g = Math.max(0.5, T ? TGO.gioTat(T, p) : (DG.gio0 || DG.gio)(p, a, b)), x = Math.max(giua(a), giua(b)), c = chetN(p, x); return GCH.p(T ? T.r : GCH.canh(a, b), g) * thua(sm || sucN(p), x) * (KB.CF.nguyThuong * (1 - c) + KB.CF.nguyMang * c) + (window.DHN ? DHN.haiNpc(p, a, b, T) : 0); };
  if (!CN.hd.di_xa) CN.dangKyHD('di_xa', { nhu: 'di_duong', loi: ['can_qua'], hai: ['nguy_cong'] });   // cùng yếu tố với trạm (duong.js) và cổng: cần đi ↔ nguy trên đường
  GCH.npcDi = (p, ds, ly) => {   // có đi chuyến này không; ds = các nơi sẽ qua, kể cả nơi đang đứng
    let h = 0; const s = sucN(p); for (let i = 1; i < ds.length; i++) h += GCH.haiNpc(p, ds[i - 1], ds[i], s);
    const r = CN.xet(p, 'di_xa', { can: CF.npc.can[ly] || CF.npc.can.khac, nguy: h }); if (r.diem <= 0) { dem('npc_thoi'); return false; } return true;
  };
  // đường của NPC: trong các đường không dài hơn đường ngắn nhất quá một chặng, chọn ít giờ + ít nguy nhất
  GCH.duongNpc = (p, tu, den, ngan) => {
    if (ngan.length < 1) return ngan; const H = ngan.length + CF.npc.vong, s = sucN(p), phi = (a, b) => DG.gio(p, a, b) / TH.CF.gioThang + CN.xet(p, 'di_xa', { can: 0, nguy: GCH.haiNpc(p, a, b, s) }).hai / (CN.G() * 3);
    let tang = { [tu]: [0, []] }, tot = null; const it = {}; for (let h = 0; h < H; h++) { const kt = {}; for (const u of Object.keys(tang).sort()) for (const v of Object.keys(ADJ[u] || {}).sort()) { if (!NODE[v] || tang[u][1].includes(v) || v === tu) continue; const c = tang[u][0] + phi(u, v); if (it[v] !== undefined && it[v] <= c) continue; it[v] = c; kt[v] = [c, tang[u][1].concat(v)]; if (v === den) tot = kt[v]; } tang = kt; }
    return tot ? tot[1] : ngan;
  };
  // gọi khi NPC đi thật (nhu_cau.js, doan.js): true = tới nơi; false = quay lại hoặc chết
  GCH.npcQua = (ds, to) => {
    const m = ds.filter(song); if (!m.length) return false; const p = m.slice().sort((x, y) => (y.nac || 0) - (x.nac || 0) || x.id - y.id)[0], a = p.node; if (!ADJ[a] || !ADJ[a][to]) return true;
    m.slice().forEach(x => { const v = x.hv != null && NPCS[x.hv]; if (song(v) && !m.includes(v)) m.push(v); });
    const T = window.TGO ? TGO.dangTat(p, a, to) : null;   // 4.5: đi lối tắt thì gặp thú, gặp hiểm của chính lối đó
    if (window.DHN) DHN.npcQua(m, a, to, T); const cham = m.reduce((x, y) => ((y.nac || 1) < (x.nac || 1) ? y : x));   // cả nhóm đi theo người chậm nhất
    const r = T ? T.r : GCH.canh(a, to), g = Math.max(0.5, T ? TGO.gioTat(T, cham) : (DG.gio0 || DG.gio)(cham, a, to)), kh = ['npc', idx(), p.id, a, to, (p.kh && p.kh.i) || 0].join('|'); dem('npc_di'); if (NODE[a].lop === 'bien' || NODE[to].lop === 'bien') { dem('npc_di_bien'); if (p.nac < 8) dem('npc_bien_duoi'); }
    if (!(rb(kh) < GCH.p(r, g))) return true;
    const c = sinh({ r, vung: rb(kh, 'nua') < 0.5 ? a : to }, kh), sm = m.reduce((s, x) => s + XH.sm(x), 0); dem('npc_gap_' + c.loai);
    // cầm chắc thua thì nộp bạc hoặc ẩn, như người chơi tự chọn; ẩn hụt mới phải đánh
    if (thua(sm, c.nac) > 0.5) { if (c.loai === 'cuop' && (p.bac || 0) >= CF.nop.san * dai(p.nac || 1)) { lay(p, CF.nop.phan, a, to); dem('npc_nop'); return true; } if (rb(kh, 'an') < pAn(p.nac || 1, c)) { dem('npc_an'); return true; } }
    const yeu = m.slice().sort((x, y) => XH.sm(x) - XH.sm(y))[0], thang = DSAN.danh(m, DSAN.quai(c.nac), chetN(p, c.nac) * (c.loai === 'cuop' ? 0.5 : 1), kh); dem(thang ? 'npc_thang' : 'npc_thua');
    if (yeu.chet) { dem('npc_chet'); if (window.SU) SU.ghi('chet_duong', yeu, null, a, { den: to, loai: c.loai }); } else if (!thang && c.loai === 'cuop') lay(p, CF.npc.mat, a, to);
    return !m.some(x => ds.includes(x) && x.chet);
  };
  // bạc bị cướp vào túi thổ phỉ gần đó (không ai thì mất hẳn)
  const lay = (p, phan, a, b) => { const v = Math.round((p.bac || 0) * phan); if (!(v > 0)) return; p.bac -= v; const q = NPCS.filter(x => song(x) && x !== p && phi(x) && (x.node === a || x.node === b)).sort((x, y) => y.nac - x.nac || x.id - y.id)[0]; if (q) q.bac = (q.bac || 0) + v; dem('npc_mat_bac'); };

  // ---------- nghe và báo trước ----------
  const ngheVe = GCH.ngheVe = (a, b, loai) => { if (!ngam()) so().nghe[DG.id(a, b)] = [idx(), loai]; };
  const conNghe = (a, b) => { const x = so().nghe[DG.id(a, b)]; return x && idx() - x[0] <= CF.bao.giu ? x : null; };
  const gioCanh = (a, b) => (window.OBD && OBD.dh ? OBD.gio(a, b) || 0 : DG.kmDi(a, b) / TH.CF.kmGio);   // lời đồn tính theo người thường, không theo người nghe
  const dai1 = n => { const C = window.DATA_HE && DATA_HE.canh_gioi_ten; const o = [[1, 'Phàm Phu'], [2, 'Ngoại Luyện'], [5, 'Nội Tức'], [8, 'Thông Mạch'], [12, 'Hoá Kình'], [16, 'Đại Tông Sư']]; return (C && C[n]) || o.filter(x => x[0] <= n).pop()[1]; };
  // điều người chơi biết về một cạnh: null = chưa nghe gì. { vuot: sàn vùng cao hơn mình, loai }
  GCH.biet = (a, b) => {
    const n = [a, b].sort((x, y) => (DN.cua(y) || [0])[0] - (DN.cua(x) || [0])[0])[0], d = DN.cua(n), x = conNghe(a, b), den = SM.that(n) === 3; if (!d || (!x && !den)) return null;
    const vuot = S.nac < d[0]; if (x) return { n, vuot, loai: x[1], cg: dai1(d[0]) }; return vuot ? { n, vuot, loai: null, cg: dai1(d[0]) } : null;   // tới rồi thì biết vùng đó dữ tới đâu, không biết đường dạo này thế nào
  };
  GCH.cau = (a, b) => { const k = GCH.biet(a, b); return !k ? '' : k.vuot ? t('bao.vuot', { cg: k.cg, noi: tenN(k.n) }) : t('bao.' + k.loai, { a: tenN(a), b: tenN(b) }); };
  // một dòng cho đường dự kiến: chỗ đáng ngại nhất mà người chơi biết
  GCH.baoDuong = p => {
    let tot = null, i = DIO.o(); const da = new Set(), thu = (a, b) => { const k = DG.id(a, b); if (da.has(k)) return; da.add(k); const x = GCH.biet(a, b); if (x && (!tot || (x.vuot && !tot.x.vuot))) tot = { x, a, b }; };
    for (const q of p.buoc) { if (q.canh) thu(q.canh[0], q.canh[1]); else { const E = OBD.duong(i), F = OBD.duong(q.o).filter(x => E.some(z => z.a === x.a && z.b === x.b)); if (F.length) thu(F[0].a, F[0].b); else if (!q.mo) { const n = gan(q.o); if (SM.that(n) === 3 && S.nac < DN.cua(n)[0] && (!tot || !tot.x.vuot)) tot = { x: { n, vuot: true, cg: dai1(DN.cua(n)[0]) }, a: n, b: n }; } } i = q.o; }
    return tot ? (tot.x.vuot ? t('bao.vuot', { cg: tot.x.cg, noi: tenN(tot.x.n) }) : t('bao.' + tot.x.loai, { a: tenN(tot.a), b: tenN(tot.b) })) : '';
  };
  const don = () => {   // mỗi tháng, khi đang ở một nơi: có thể nghe đồn về một con đường quanh đó (cũ, hoặc sai)
    if (ngam() || !S.hero || S.chet || DIO.ngoai() || (S.giam_den || 0) > S.ngay || !(rb('don', idx(), S.node) < CF.bao.nghe)) return; nghe1();
  };
  const nghe1 = () => {
    const G = so(), ds = DATA.ban_do.canh.filter(e => G.c[DG.id(e.a, e.b)] && Math.min(NHO.hop(S.node, e.a), NHO.hop(S.node, e.b)) < CF.bao.buoc), sai = rb('sai', idx(), S.node) < CF.bao.sai;
    const c = ds.filter(e => (GCH.p(GCH.canh(e.a, e.b), gioCanh(e.a, e.b)) >= CF.bao.nguong) !== sai && !conNghe(e.a, e.b)); if (!c.length) return;
    const e = c[Math.floor(rb('dong', idx(), S.node) * c.length)], r = GCH.canh(e.a, e.b), loai = r[0] >= r[1] ? 'thu' : 'cuop'; ngheVe(e.a, e.b, loai); dem('nghe');
    const chu = t('bao.' + loai, { a: tenN(e.a), b: tenN(e.b) }); if (typeof themTin === 'function') themTin({ t: chu, nguon: 'nghe_ngong', ro: false, node: S.node, khoa: 'gch:' + DG.id(e.a, e.b) }); log(chu, 'm');
  };
  if (window.BIET && BIET.nghe) { const b0 = BIET.nghe; BIET.nghe = function (node) { const r = b0.apply(this, arguments); if (!ngam() && (node || S.node) === S.node && !DIO.ngoai()) { du(); if (rb('ngong', S.ngay, S.node, so().n || 0) < CF.bao.nghe) nghe1(); } return r; }; }

  // ---------- biên cụt (172 §3.7) ----------
  GCH.cut = n => ((window.DD && DD.cut) || []).filter(x => x.a === n).map(x => t('cut', { nuoc: x.ten }));

  // ---------- mỗi tháng ----------
  const n0 = TH.npcThang; TH.npcThang = function () { try { GCH.tinh(); don(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return n0.apply(this, arguments); };
  (window.QUEN = window.QUEN || []).push(() => { GAN = null; NG = null; });

  // ---------- bảng chọn ----------
  const U = window.UI; if (!U || !U.ve) return;
  const css = document.createElement('style'); css.textContent = '#u-gap{position:absolute;inset:46px 0 0 0;z-index:26;display:none;align-items:center;justify-content:center;background:rgba(20,16,10,.55)}#u-gap.mo{display:flex}#u-gap .h{width:480px;max-width:92%;max-height:94%;overflow:auto;padding:16px 20px;border-radius:8px;background:#efe4c8;color:#2c2314;box-shadow:0 8px 30px rgba(0,0,0,.45)}#u-gap h4{margin:0 0 6px;font-size:18px;color:#7a1f12}#u-gap p{margin:4px 0 10px;font-size:14px}#u-gap .u-btn{display:block;width:100%;text-align:left;margin:5px 0;padding:6px 12px}#u-gap small{display:block;font-size:12px;font-weight:400;opacity:.85}';
  document.head.appendChild(css); let el = null; const esc = U.esc || (s => String(s));
  const veBang = () => {
    const c = S.gchCho, hien = !!(c && GCH.dung(c) && !S.dang && !S.chet);
    if (!el) { const g = document.getElementById('u-hoi'); if (!g) return; el = document.createElement('div'); el.id = 'u-gap'; g.parentNode.appendChild(el); el.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) GCH.giai(b.dataset.gch); }; }
    el.classList.toggle('mo', hien); if (!hien) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="h"><h4>${esc(t('ui.tit_' + c.loai))}</h4><p>${esc(t('gap.' + c.loai, { ten: c.ten, nac: c.nac }))} ${esc(t('ui.minh', { nac: S.nac, hp: Math.round(100 * S.hp / mx('khi_huyet')) }))}</p>` +
      GCH.chon(c).map(o => `<button class="u-btn${o.id === 'danh' ? ' son' : ''}" data-gch="${o.id}"${o.off ? ' disabled' : ''}>${esc(t('chon.' + o.id, { bac: o.bac }))}<small>${esc(t('phu.' + o.id + (o.id === 'danh' ? '_' + c.loai : ''), { p: Math.round((o.p || 0) * 100), bac: S.bac }))}</small></button>`).join('') + '</div>';
  };
  const v0 = U.ve; U.ve = function () { const r = v0.apply(this, arguments); try { veBang(); } catch (e) { console.error('UI.ve gap_chuyen', e); } return r; };
})();
