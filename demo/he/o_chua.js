/* OCH — bước 4.4 (the_gioi/173 O3, §4.3, §4.7): thứ nằm NGOÀI nơi, mỗi thứ một ô trên lưới Đại Dực: điểm tài nguyên (TN, 155), ổ thú (OT, 157), nơi kín (158), cửa bí cảnh (khu sự kiện), điểm địa hình 7a (162).
   Thứ đó VẪN thuộc nút của nó: trữ lượng, suất tháng, chủ, con đầu đàn… ở nguyên chỗ cũ; ô chỉ là chỗ đứng, tính lại được, không cất vào S. NPC vẫn làm qua nút. Làm tại nút như cũ vẫn còn.
   Cần DIO, nên chỉ có ở ?dd=1; tắt: ?och=0. Màn hình: ui/ban_do_o.js. Chữ: khoá och.*

   Một thứ x = { id, loai: 'duoc' | 'bao' | 'mo' | 'bai' | 'o' | 'kin' | 'bc' | '7a', n: nút chủ, o: ô, v: bản ghi gốc, dd: địa điểm trong nút (kin, bc) }
     OCH.ds()        mọi thứ có ô lúc này (phần tĩnh + cửa bí cảnh đang hiện)        OCH.tai1(o) / OCH.lay(id)   thứ ở ô / theo mã
     OCH.thay(x)     người chơi có được thấy không       OCH.nghe(id)  nghe nói, đánh dấu (S.och)
     OCH.moTa(x)     các dòng chữ                         OCH.viec(x)   việc làm được: [{ k, nhan, tl, off }]
     OCH.lam(x, k)   làm việc k khi đang đứng ở ô → { ok, t: chữ hiện lên màn }      OCH.dat(o) thế lực giữ vùng đất quanh ô
     OCH.don(ra)     dọn chuyến «vào nơi kín»: đã bước ra thì về lại ô

   Làm tại ô = chạy ĐÚNG hành động sẵn có (ddChay, NTT.haiNg, DSAN.sanYt, DAUO.sanNg…) như đang đứng ở nơi hợp trong nút chủ (trongNut), chỉ khác: hái / đào chỉ tính đúng điểm đó (TN.diemNoi trả một điểm, độ phủ 1).
   Khớp giờ: việc X giờ ở nút đã gồm đường ra và đường về. Nên giờ vừa đi từ nút chủ ra tới ô được trừ vào công, phần còn dư trả lại khi về tới đúng nút đó; còn ít nhất CF.gioMin. S.oDi = { n, g: giờ đã đi, ve: phần chờ trả }.
   Vào nơi kín / cửa bí cảnh: S.oVao = { o: S.o lúc vào, n, dd, bc }; S.node tạm là nút chủ nên mọi luật của nơi đó giữ nguyên; ra «Phố chính» là về lại ô, không vào thành bằng lối này.
   Mọi số TẠM. */
(function () {
  'use strict';
  const OBD = window.OBD, DIO = window.DIO;
  if (!OBD || !DIO || !window.TN || !window.THUTHAP || typeof S === 'undefined' || /[?&]och=0(&|$)/.test(location.search)) return;
  const OCH = window.OCH = { tai: null };
  const CF = OCH.CF = {
    xa: [1, 3], xaRong: 5,          // cách mép khổ đất của nút chủ (ô 12,5 km); không còn chỗ thì nới tới 5 (tạm)
    phat: { dia: 8, duong: 20, gio: 4, le: 0.5 },   // chấm chỗ: sai địa hình, nằm trên đường, mỗi giờ đi quá CF.gan, xê dịch theo hạt (tính bằng ô) (tạm)
    gan: 1.5, diXa: 4,              // đi bộ tới trong 1,5 giờ thì cả đi lẫn về nằm gọn trong công 4 giờ; xa quá 4 giờ thì không đặt (tạm)
    vong: 1.25,                     // đi vòng thêm tới bấy nhiêu lần lối ngắn nhất vẫn tính là đường đi làm (tạm)
    gioMin: 1,                      // làm tại ô: dù trừ đường đi vẫn tốn ít nhất 1 giờ (tạm)
    dat: 3,                         // ô trong 3 ô quanh nơi thì thuộc thế lực giữ nơi đó (tạm)
    dia: {                          // địa hình hợp loại (tạm)
      duoc: ['rung', 'rung_ram', 'dong_bang', 'thao_nguyen', 'nui', 'dam_lay', 'nui_lua'], bao: ['nui', 'nui_tuyet', 'nui_lua', 'rung_ram', 'rung', 'hoang_mac', 'sa_mac', 'bang_nguyen'],
      mo: ['nui', 'nui_lua', 'nui_tuyet', 'hoang_mac', 'sa_mac'], bai: ['rung', 'rung_ram', 'thao_nguyen', 'dam_lay', 'nui'], o: ['rung', 'rung_ram', 'nui', 'nui_tuyet', 'nui_lua', 'dam_lay', 'hoang_mac', 'sa_mac', 'bang_nguyen'],
      kin: ['rung', 'rung_ram', 'nui', 'nui_lua', 'hoang_mac', 'dam_lay'], bc: ['nui', 'rung', 'rung_ram', 'hoang_mac', 'dam_lay', 'nui_lua', 'bang_nguyen'] },
    kin: /dia_dao|loi_thoat|di_tich|huyet_quan|thap_lam/,   // nơi kín có cửa ở ngoài; chợ đen, quầy tin, văn phòng nằm trong nơi nên không có ô
    viec: { duoc: ['ngoai'], bai: ['ngoai'], mo: ['khai_mo', 'tn_tim_khoang'], bao: ['tn_leo_nui', 'tham_hiem'] },
  };
  const LOAI = { vung_duoc: 'duoc', dia_bao: 'bao', mo: 'mo', bai_thu: 'bai' }, NHOM = { duoc: 'duoc_lieu', bao: 'tai_dia_bao', mo: 'khoang', bai: 'yeu_thu' };
  const t = (k, b) => LOI.t('och.' + k, b), ngam = () => !!(window.TG && TG.ngam), O = () => S.och || (S.och = {}), ten = n => (NODE[n] || {}).ten || n;
  const noiN = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [], tl1 = () => TH.chi(1), biet = n => n === S.node || SM.tt(n) >= 2;

  // ---------- đặt chỗ ----------
  const GOC = 2 * Math.PI, trongLuoi = (c, h) => c >= 0 && h >= 0 && c < OBD.w && h < OBD.h;
  const buocGoc = (u, w) => (OBD.goc || OBD.buoc)(u, w, 1);
  const NGAN = new Map(), quanh = n => {   // giờ đi bộ tự do từ nút tới các ô quanh nó (tới CF.diXa giờ)
    const k = n + '|' + OBD.ver; if (NGAN.has(k)) return NGAN.get(k); const s = OBD.nut(n), d = new Map([[s, 0]]), xong = new Map();
    for (;;) { let u = null; for (const [i, g] of d) if (!xong.has(i) && (u == null || g < d.get(u))) u = i; if (u == null || d.get(u) > CF.diXa) break; xong.set(u, d.get(u)); for (const w of OBD.ke(u)) { if (OBD.nutO(w)) continue; const b = buocGoc(u, w); if (b != null && !(d.get(w) <= d.get(u) + b)) d.set(w, d.get(u) + b); } }
    NGAN.set(k, xong); return xong;
  };
  // 4.4b: giờ thật của người chơi (nấc, địa hình, mức thú tháng này) từ nút tới ô; chỗ đặt thì vẫn theo quanh() nên không đổi theo tháng
  let RIENG = null; const quanhToi = (n, o) => {
    const v = OBD.khoa(S), k = n + '|' + OBD.ver + '|' + S.nac; if (!RIENG || RIENG.v !== v) RIENG = { v, m: new Map() }; let d = RIENG.m.get(k);
    if (!d) { d = new Map([[OBD.nut(n), 0]]); const g = OBD.bangGio(S), xong = new Set(); for (;;) { let u = null; for (const [i, x] of d) if (!xong.has(i) && (u == null || x < d.get(u))) u = i; if (u == null || d.get(u) > CF.diXa * 3) break; xong.add(u); for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const w = OBD.so(OBD.cot(u) + x, OBD.hang(u) + y); if (w < 0 || w === u || OBD.nutO(w) || OBD.xa(w, OBD.nut(n)) > OBD.o * 8) continue; const b = g[u * 8 + HUONG[(y + 1) * 3 + x + 1]]; if (b < Infinity && !(d.get(w) <= d.get(u) + b)) d.set(w, d.get(u) + b); } } RIENG.m.set(k, d); }
    return d.get(o);
  }, HUONG = [5, 6, 7, 4, -1, 0, 3, 2, 1];   // (dx, dy) → hướng của OBD
  // ô hợp nhất quanh nút n: gần đích (hướng dx, dy tính bằng ô) nhất, đúng địa hình, ngoài đường, chưa ai lấy
  const cho = (id, n, loai, dx, dy, ban) => {
    const N = OBD.nut(n); if (N == null) return null; const c0 = OBD.cot(N), h0 = OBD.hang(N); let d = Math.hypot(dx, dy); if (d < 0.5) { const g = RNG.bam('och|huong|' + id) * GOC; dx = Math.cos(g); dy = Math.sin(g); d = 1; }
    const [w, h] = OBD.kho(NODE[n]), a = w >> 1, b = h >> 1, ux = dx / d, uy = dy / d, mep = Math.min(a / (Math.abs(ux) || 1e-9), b / (Math.abs(uy) || 1e-9));   // từ tâm ra mép khổ theo hướng đó
    const f = mep + Math.max(CF.xa[0], Math.min(CF.xa[1], d)), tx = c0 + ux * f, ty = h0 + uy * f, di = quanh(n);
    for (const m of [CF.xa[1], CF.xaRong]) { let tot = null; for (let y = -m - b; y <= m + b; y++) for (let x = -m - a; x <= m + a; x++) {
      const r = Math.hypot(Math.max(0, Math.abs(x) - a), Math.max(0, Math.abs(y) - b)); if (r < CF.xa[0] || r > m + 0.3 || !trongLuoi(c0 + x, h0 + y)) continue; const i = OBD.so(c0 + x, h0 + y), dia = OBD.dia(i).id; if (OBD.CF.ngoai[dia] == null || OBD.vung(i) || !di.has(i) || ban(i)) continue;
      const s = Math.hypot(c0 + x - tx, h0 + y - ty) + (CF.dia[loai].includes(dia) ? 0 : CF.phat.dia) + (OBD.duong(i).length ? CF.phat.duong : 0) + Math.max(0, di.get(i) - CF.gan) * CF.phat.gio + RNG.bam('och|le|' + id + '|' + i) * CF.phat.le; if (!tot || s < tot[0]) tot = [s, i];
    } if (tot) return tot[1]; }
    return null;
  };
  let TINH = null, BCN = null;   // phần tĩnh: chỉ phụ thuộc dữ liệu, giống nhau mọi ván
  const tinh = () => {
    if (TINH) return TINH; const ds = [], o = new Map(), ban = i => o.has(i), them = x => { if (x.o == null) { (OCH.hut = OCH.hut || []).push(x.id); return; } ds.push(x); o.set(x.o, x); };
    TINH = { ds, o };   // OBD.tranh hỏi lại trong lúc đang đặt thì thấy phần đã xong
    for (const v of (window.DD_DIA_HINH && DD_DIA_HINH.cho) || []) {   // 7a: đúng toạ độ; ô có nơi, có đường hay nước sâu thì dời sang ô gần nhất
      const P = OBD.tai(v.x, v.y); if (P < 0) continue; let tot = null; for (let i = 0; i < OBD.w * OBD.h; i++) { const d = OBD.xa(P, i); if (d > OBD.o * 6 || OBD.vung(i) || o.has(i) || OBD.CF.ngoai[OBD.dia(i).id] == null) continue; const s = d + (OBD.duong(i).length ? OBD.o : 0); if (!tot || s < tot[0]) tot = [s, i]; }
      const co = DATA.ban_do.nut.filter(n => (n.dia_hinh || []).some(z => z.ten === v.ten)).sort((a, b) => Math.hypot(a.x - v.x, a.y - v.y) - Math.hypot(b.x - v.x, b.y - v.y))[0]; them({ id: '7a:' + v.ten, loai: '7a', n: co ? co.id : null, o: tot && tot[1], v });
    }
    const lech = (n, x, y) => { const N = OBD.nut(n), p = OBD.td(N); return [(x - p.x) / DD_O.u, (y - p.y) / DD_O.u]; };
    for (const v of TN.diem.slice().sort((a, b) => (a.id < b.id ? -1 : 1))) { if (!LOAI[v.l] || OBD.nut(v.n) == null) continue; const [x, y] = lech(v.n, v.x, v.y), id = 'tn:' + v.id; them({ id, loai: LOAI[v.l], n: v.n, o: cho(id, v.n, LOAI[v.l], x, y, ban), v }); }
    if (window.OT) for (const v of OT.O) { const id = 'o:' + v.nut + '|' + v.loai; if (OBD.nut(v.nut) != null) them({ id, loai: 'o', n: v.nut, o: cho(id, v.nut, 'o', 0, 0, ban), v }); }
    if (window.BIET && BIET.kin && window.DATA_HE && DATA_HE.noi_kin) for (const n of Object.keys(DATA_HE.noi_kin.kin).filter(k => DATA_HE.noi_kin.kin[k] > 0).sort()) { const c = n.indexOf(':'), nut = n.slice(0, c), dd = n.slice(c + 1), v = noiN(nut).find(d => d.id === dd); if (!v || !CF.kin.test(dd) || OBD.nut(nut) == null) continue; const id = 'kin:' + n; them({ id, loai: 'kin', n: nut, dd, o: cho(id, nut, 'kin', 0, 0, ban), v }); }
    return TINH;
  };
  OBD.tranh = i => tinh().o.has(i);
  // cửa bí cảnh: theo ván; tránh thứ tĩnh và cả ô để dành cho khu ẩn chưa mở
  const BCH = ['xuat_hien', 'mo_cua'], cua = () => {
    if (!window.BC || !BC.ds || !S.node) return []; const bs = BC.ds(), k = (window.NPC_SEED || 1) + '|' + OBD.ver + '|' + bs.map(b => b.id + b.node + b.ngayXH).join(); if (BCN && BCN.k === k) return BCN.ds;
    const T = tinh(), giu = new Set(Object.values(S.khu_an || {}).map(n => { const i = OBD.nut(n.id); return i != null ? i : OBD.choNut(n); })), ds = [];
    for (const b of bs) { const id = 'bc:' + b.id, o = cho(id + '|' + (window.NPC_SEED || 1), b.node, 'bc', 0, 0, i => T.o.has(i) || giu.has(i)); if (o == null) continue; giu.add(o); ds.push({ id, loai: 'bc', n: b.node, dd: BC.ddId(b, 'cua'), o, v: b }); }
    BCN = { k, ds }; return ds;
  };
  const cuaMo = () => cua().filter(x => BCH.includes(BC.pha(x.v)));
  OCH.ds = () => tinh().ds.concat(cuaMo());
  OCH.tai1 = o => tinh().o.get(o) || cuaMo().find(x => x.o === o) || null;
  // 4.4d (yeu_thu_o.js): chỗ trống cho con tinh anh; việc của loại thêm vào
  const giuKhu = () => Object.values(S.khu_an || {}).map(n => { const i = OBD.nut(n.id); return i != null ? i : OBD.choNut(n); });
  OCH.khoaCho = () => cua().map(x => x.o).join() + '/' + giuKhu().join(); OCH.viecThem = {};
  OCH.cho = (id, n, ban) => { const giu = new Set(cua().map(x => x.o).concat(giuKhu())); return cho(id, n, 'o', 0, 0, i => tinh().o.has(i) || giu.has(i) || ban(i)); };
  OCH.lay = id => OCH.ds().find(x => x.id === id) || null;

  // ---------- biết mới thấy ----------
  OCH.thay = x => {
    if (!x) return false; const L = DIO.lop();
    if (x.loai === 'kin') return (biet(x.n) || SM.tt(x.n) >= 1) && BIET.noi(S, x.n, x.dd) > 0;
    if (x.loai === 'bc') return BC.biet(x.v) || L[x.o] === 2;
    return L[x.o] > 0 || !!(S.och && S.och[x.id]);
  };
  OCH.nghe = id => { if (OCH.lay(id)) O()[id] = 1; };
  OCH.dat = o => { let n = null, d0 = CF.dat * OBD.o + 1e-6; for (const z of DATA.ban_do.nut) { const i = OBD.nut(z.id); if (i == null) continue; const d = OBD.xa(i, o); if (d <= d0 && (d < d0 || !n)) { d0 = d; n = z.id; } } const k = n && window.SHU && SHU.chi ? SHU.chi(n) : null; return k ? { n, k } : null; };

  // ---------- làm việc trong bối cảnh của nút chủ ----------
  const taiDiem = x => (LOAI[x.v.l] ? Object.assign({}, x.v, { x: NODE[x.n].x, y: NODE[x.n].y }) : null);
  const dn0 = TN.diemNoi; TN.diemNoi = () => (OCH.tai ? [OCH.tai] : dn0 ? dn0() : TN.diem);
  const nhinNhu = (n, dd, f) => { const a = S.node, b = S.dd, o = S.o; S.node = n; S.dd = dd; delete S.o; try { return f(); } finally { S.node = a; S.dd = b; if (o) S.o = o; } };   // chỉ hỏi, không làm
  const trongNut = (x, dd, f) => {
    const o = S.o, g = { render: window.render, thuTrigger: window.thuTrigger, ddLoot: window.ddLoot, log: window.log }, chu = []; delete S.o; S.node = x.n; S.dd = dd; OCH.tai = NHOM[x.loai] ? taiDiem(x) : null;
    window.render = () => {}; window.thuTrigger = () => false; if (NHOM[x.loai]) window.ddLoot = (nhom, ghi) => g.ddLoot(NHOM[x.loai], ghi); window.log = function (s) { chu.push(String(s).replace(/<[^>]*>/g, '')); return g.log.apply(this, arguments); };   // sự kiện của nút không nổ ở đây; thứ nhặt được là thứ của điểm này
    try { f(); } finally { Object.assign(window, g); OCH.tai = null; if (S.node === x.n && !S.phu && !((S.giam_den || 0) > S.ngay)) { S.node = o.tu; S.o = o; S.dd = 'hub'; } else delete S.o_den; }
    return chu;
  };

  const taiO = f => { const r0 = window.render, l0 = window.log, chu = []; window.render = () => {}; window.log = function (s) { chu.push(String(s).replace(/<[^>]*>/g, '')); return l0.apply(this, arguments); }; try { f(); } finally { window.render = r0; window.log = l0; } return chu; };

  // ---------- khớp giờ đi ----------
  OCH.gioDi = (n, o) => (OBD.dh ? (quanhToi(n, o) || 0) / OBD.toc(S) : (quanh(n).get(o) || 0) / (window.HTR ? HTR.toc() : 1));   // giờ ngắn nhất từ nút tới ô, đi tự do
  const buDuoc = (x, gio) => (S.oDi && S.oDi.n === x.n ? Math.max(0, Math.min(S.oDi.g, OCH.gioDi(x.n, x.o) * CF.vong, gio - CF.gioMin, (mx('tam_luc') - S.tam) / tl1())) : 0);
  DIO.moc.push(r => {
    const d = S.oDi; if (!r.nut) { if (d) d.g += r.gio; else S.oDi = { n: S.node, g: r.gio }; const x = OCH.tai1(r.o); if (x && x.loai === 'bc') gapCua(x); return null; }
    if (d) { if (d.ve > 0 && d.n === r.nut) { const h = Math.min(d.ve, d.g + r.gio, (mx('tam_luc') - S.tam) / tl1()); if (h > 0.01) { S.tam += TH.chi(h); TH.dongBo(); log(t('tra_ve', { tam: Math.max(1, Math.round(TH.chi(h))) }), 'm'); } } delete S.oDi; } return null;
  });
  const gapCua = x => { if (ngam() || !BCH.includes(BC.pha(x.v))) return; if (!BC.biet(x.v) && window.TL) TL.nghe('bc_' + x.v.id, 'bat_gap'); if (BC.biet(x.v)) (S.dd_lo || (S.dd_lo = {}))[x.n + ':' + x.dd] = true; };

  // ---------- việc ở ô ----------
  const act = k => DD_ACT.find(a => a.k === k), nhan = (a, d) => (typeof a.label === 'function' ? a.label(d) : a.label), chiSan = i => DSAN.CF.tam[i] * (window.NHA && NHA.heTam ? NHA.heTam() : 1);
  const noiHop = (x, a) => nhinNhu(x.n, 'hub', () => noiN(x.n).find(d => (a.okGoc || a.ok)(d) && ddLo(d) && ddQuyen(d).ok) || null);   // đúng nơi mà ở nút cũng được làm việc này
  const noiO = x => (noiN(x.n).some(d => d.id === 'o_thu') ? 'o_thu' : 'hub'); OCH.noiO = noiO;
  const viec = x => {
    if (OCH.viecThem[x.loai]) return OCH.viecThem[x.loai](x);
    const ra = [], dda = k => { const a = act(k), d = a && noiHop(x, a), bai = window.BAI && BAI.co(x.v); if (d) ra.push({ k, gio: bai ? BAI.CF.gio : a.gio, dd: d.id, nhan: nhinNhu(x.n, d.id, () => nhan(a, d)).replace(/\s*\(\d+ giờ\)$/, ''), off: bai && !BAI.ton(x.v) ? t('het_suat') : nhinNhu(x.n, d.id, () => TH.off(Object.assign({}, a, { gio: 0 }), d)), lam: () => { const g0 = a.gio; if (bai) a.gio = BAI.CF.gio; try { ddChay(k); } finally { a.gio = g0; } } }); return !!d; };
    if (NHOM[x.loai]) {
      const con = window.TNKT ? TNKT.con(x.v) : 1; CF.viec[x.loai].some(dda);
      if (window.NTT && NTT.haiNg) ra.push({ k: 'hai', gio: NTT.CF.tamNg / tl1(), dd: 'hub', nhan: window.BAI && BAI.co(x.v) ? LOI.t('bai.lung') : t('v.hai'), off: con > 0 ? '' : t('het_suat'), lam: () => NTT.haiNg() });
    } else if (x.loai === 'o') {
      const dd = noiO(x), i = OT.oTai(x.n).indexOf(x.v), g = chiSan(2) / tl1();
      if (window.DAUO && i >= 0 && DAUO.song(x.v)) ra.push({ k: 'dau', gio: g, dd, nhan: t('v.dau'), off: '', lam: () => DAUO.sanNg(i) });
      if (!window.YTO /* 4.4d: «Tìm yêu thú» thay */ && nhinNhu(x.n, dd, () => DSAN.ytO(x.n).includes(x.v.loai))) ra.push({ k: 'dan', gio: g, dd, nhan: t('v.dan'), off: '', lam: () => DSAN.sanYt(x.v.loai) });
      if (NODE[x.n].san && dd === 'o_thu') { const d = noiN(x.n).find(z => z.id === dd); DD_ACT.filter(a => /^san_\d+$/.test(a.k) && nhinNhu(x.n, dd, () => a.ok(d))).forEach(a => ra.push({ k: a.k, gio: a.gio, dd, nhan: nhinNhu(x.n, dd, () => nhan(a, d)), off: '', lam: () => ddChay(a.k) })); }
    } else if (x.loai === 'kin' || x.loai === 'bc') ra.push(x.loai === 'kin' && BIET.noi(S, x.n, x.dd) < 2 ? { k: 'tim', gio: 0.5, dd: 'hub', nhan: t('v.tim'), off: '', lam: () => BIET.timNoi(x.dd) } : { k: 'vao', gio: 0, nhan: t('v.vao'), off: '' });
    else if (x.v.loai === 'suoi_nong' && x.n) dda('hd_ngam_suoi');
    else if (window.HL) ra.push(...HL.viec7a(x));   // 4.4c: hai_le.js
    return ra;
  };
  const bu1 = (x, v) => (v.tai || (window.BAI && NHOM[x.loai]) ? 0 : buDuoc(x, v.gio));   // BAI (193): hái, đào, săn tốn riêng công đi và công làm   // tai (4.4c): việc chỉ có ở ô này, không phải việc của nút nên không trừ đường đi
  OCH.viec = x => viec(x).map(v => { const g = v.gio - bu1(x, v), off = v.off || (g > 0 && TH.chi(g) > S.tam + 1e-9 ? t('thieu', { can: Math.round(TH.chi(g)), con: Math.floor(S.tam) }) : ''); return { k: v.k, nhan: v.nhan, tl: g > 0 ? Math.max(1, Math.round(TH.chi(g))) : 0, off }; });
  OCH.lam = (x, k) => {
    const kh = DIO.chan(); if (kh) return { t: kh }; if (!x || !DIO.ngoai() || DIO.o() !== x.o || !OCH.thay(x)) return { t: t('chua_toi') };
    const v = viec(x).find(z => z.k === k); if (!v) return { t: t('chua_toi') }; if (v.off) return { t: v.off }; if (k === 'vao') return vao(x);
    // ứng trước phần giờ đã đi, để việc trừ đủ công như ở nút; việc không thành (không đủ sức…) thì lấy lại
    const bu = bu1(x, v), c = TH.chi(bu); if (TH.chi(v.gio) > S.tam + c + 1e-9) return { t: t('thieu', { can: Math.round(TH.chi(v.gio - bu)), con: Math.floor(S.tam) }) };
    const o = x.o, t0 = S.tam + c; S.tam = t0; const chu = v.tai ? taiO(v.lam) : trongNut(x, v.dd, v.lam), lam = S.tam < t0 - 1e-9;
    if (!lam) S.tam = Math.max(0, S.tam - c); else if (!v.tai && S.oDi && S.oDi.n === x.n) { S.oDi.g = 0; S.oDi.ve = Math.max(0, Math.min(v.gio - CF.gioMin - bu, OCH.gioDi(x.n, o) * CF.vong)); }
    TH.dongBo(); O()[x.id] = 1; if (typeof render === 'function') render(); return { ok: lam, t: chu.slice(-3).join(' ') };
  };

  // ---------- vào nơi kín, cửa bí cảnh ----------
  const dangVao = () => { const v = S.oVao; return v && S.node === v.n && !S.o ? v : null; };
  OCH.dangVao = () => !!dangVao();
  const tra = () => { const v = S.oVao; delete S.oVao; S.node = v.o.tu; S.o = v.o; S.dd = 'hub'; S.npc = null; S.npcMsg = ''; };
  OCH.don = ra => {   // ra = true: muốn đi khỏi đó ngay
    if (!S.oVao) return; const v = dangVao(); if (!v || S.phu || (S.giam_den || 0) > S.ngay) { delete S.oVao; return; }
    if (S.dang || S.bc_trong) return; if (S.dd === 'hub' || ra) { S.cong = null; tra(); log(t('ra'), 'm'); }
  };
  const DI = /^Đi trong khu:/;   // câu của ddDi, sai nghĩa khi đi giữa ô và nơi kín
  const vao = x => {
    if (x.loai === 'bc') gapCua(x); const chu = [], l0 = window.log, r0 = window.render; window.log = function (s) { if (DI.test(s)) return; chu.push(String(s).replace(/<[^>]*>/g, '')); return l0.apply(this, arguments); }; window.render = () => {};
    S.oVao = { o: S.o, n: x.n, dd: x.dd, bc: x.loai === 'bc' ? x.v.id : null }; delete S.o; S.node = x.n; S.dd = 'hub';
    try { dd0(x.dd); } finally { window.log = l0; window.render = r0; }
    const ok = S.dd === x.dd; if (!ok && dangVao()) { S.cong = null; tra(); } if (ok) log(t('vao', { ten: OCH.ten(x) }), 'm'); if (typeof render === 'function') render(); return { ok, vao: ok, t: ok ? '' : chu.slice(-2).join(' ') };
  };
  const dd0 = window.ddDi; window.ddDi = function (id) {
    const v = dangVao(); if (!v || id === 'hub' || id === v.dd || (v.bc && (noiN(v.n).find(d => d.id === id) || {}).bc === v.bc)) { const l0 = window.log; if (v && id === 'hub') window.log = function (s) { return DI.test(s) ? undefined : l0.apply(this, arguments); }; let r; try { r = dd0.apply(this, arguments); } finally { window.log = l0; } if (v) { const c = !!S.oVao; OCH.don(); if (c && !S.oVao && typeof render === 'function') render(); } return r; }
    log(t('chi_ra'), 'b'); if (typeof render === 'function') render();
  };
  if (window.DEMO && DEMO.ddDi) DEMO.ddDi = window.ddDi;
  const di0 = window.di; window.di = function () { OCH.don(true); return di0.apply(this, arguments); };
  for (const k of ['buoc', 'nhip', 'tim']) { const f = DIO[k]; DIO[k] = function () { OCH.don(true); return f.apply(this, arguments); }; }
  const re0 = window.render; if (re0) { window.render = function () { OCH.don(); return re0.apply(this, arguments); }; Object.assign(window.render, re0); if (window.DEMO && DEMO.render === re0) DEMO.render = window.render; }
  const cap0 = SM.cap; SM.cap = function () { return dangVao() ? undefined : cap0.apply(this, arguments); };   // chưa hề vào nơi đó
  if (window.MP && MP.kiem) { const k0 = MP.kiem; MP.kiem = function () { return (S.hero && dangVao() ? LOI.t('o.khoa.mo_phong') : '') || k0.apply(this, arguments); }; }

  // ---------- chữ ----------
  const phan = p => t(p > 0.7 ? 'con.nhieu' : p > 0.35 ? 'con.vua' : p > 0.05 ? 'con.it' : 'con.can');
  OCH.ten = x => (NHOM[x.loai] ? t('ten.' + x.loai, { noi: biet(x.n) ? ten(x.n) : t('noi_la') }) : x.loai === 'o' ? t('ten.o', { loai: x.v.loai }) : x.loai === 'kin' ? BIET.tenKin(x.v) : x.loai === 'bc' ? t('ten.bc', { ten: x.v.ten }) : x.v.ten);
  OCH.moTa = x => {
    const ra = [];
    if (NHOM[x.loai]) {
      const mon = (x.v.nl || []).slice().sort((a, b) => b[1] - a[1]).map(z => TN.nl[z[0]]).filter(Boolean), bac = Math.max(1, ...mon.map(n => n.d)), k = window.TLT && TLT.chu ? TLT.chu(x.v.id) : null, con = window.TNKT ? Math.max(0, TNKT.con(x.v)) : null;
      ra.push({ t: t('mon', { mon: mon.slice(0, 3).map(n => n.t).join(', '), bac }) }, { t: k ? t(k === S.k || (S.thanh_vien && S.thanh_vien[k]) ? 'chu_minh' : 'chu', { ten: FACT(k) }) : t('vo_chu'), canh: !!k && k !== S.k }, { t: window.BAI && BAI.co(x.v) ? LOI.t('bai.ton', { con: BAI.tonMon(x.v) }) : phan(THUTHAP.con(x.v)) + (con == null ? '' : ' ' + t('suat', { con })) });
      if (window.BAI && BAI.co(x.v)) BAI.quy(x.v).forEach(q => ra.push({ t: LOI.t('bai.quy', { mon: TN.nl[q.id].t, con: q.con }), canh: q.con <= 6 }));
    } else if (x.loai === 'o') { const nac = OT.nacDau(x.v), song = !window.DAUO || DAUO.song(x.v); ra.push({ t: song ? t('dau', { ten: OT.ten(x.v), nac, canh: CG.nhan(nac) }) : (window.KHT ? KHT.trong(x.v) : LOI.t('dauo.vua_ha', { loai: x.v.loai })) }); if (song && nac > S.nac) ra.push({ t: t('qua_suc', { nac: S.nac }), canh: true }); }
    else if (x.loai === 'kin') { const ro = BIET.noi(S, x.n, x.dd) === 2, k = ro && BIET.chuNoi(x.n, x.v); ra.push({ t: t(!ro ? 'kin_nghe' : 'kin_biet', { noi: ten(x.n) }) }); if (k) ra.push({ t: t('chu', { ten: FACT(k) }) }); }
    else if (x.loai === 'bc') { const b = x.v; ra.push({ t: t(BC.pha(b) === 'mo_cua' ? 'bc_mo' : 'bc_cho', { mo: mocThang(b.ngayMo), dong: mocThang(b.ngayDong) }) }, { t: t('bc_suat', { co: b.suat.length, cho: b.cho, a: b.nac[0], b: b.nac[1] }) }); if (S.nac < b.nac[0]) ra.push({ t: t('qua_suc', { nac: S.nac }), canh: true }); }
    else ra.push({ t: t('7a.' + x.v.loai) }, ...(window.HL ? HL.moTa7a(x) : []));
    return ra;
  };
  (window.QUEN = window.QUEN || []).push(() => { BCN = null; RIENG = null; });
})();
