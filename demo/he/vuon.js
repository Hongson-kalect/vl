/* Vườn dược + người hầu (the_gioi/132; người dùng 2026-12-17 "làm đề xuất, sau đó cân bằng"). Nạp sau nha_h2.js. Tắt: ?vuon=0. Số tạm (VUON.CF).
   - Vườn chia ô (mở thêm được). Giống = loại mọc quanh nút, thêm giống của thương nhân đang ở nút. Người trồng càng giỏi (nghề y / đan): trồng được dải cao hơn, nhiều hơn, nhanh hơn.
   - Phí công hằng tháng, thu theo LÔ. Người nhà dùng trước (chữa thương, đột phá); phần dư bán sỉ ra chợ nút — chợ đầy thì ế, nằm lại trong kho nhà. Vì vậy không chắc lãi.
   - Có người nghề đan đủ bậc: dược dư được luyện thành đan rồi bán.
   - Người hầu: NPC tu nhanh hơn; người chơi nhờ mua / bán / hỏi tin (không tốn tinh lực), sai đi hái (kết quả tháng sau).
   Dữ liệu: h.soO, h.o = [{ id, xong (tháng) }], h.duoc = { mãNL: số }, h.giuKho (không tự bán), h.hau = id NPC, h.sai = { kieu, t }, h.so_sach = { thu, chi }. */
(function () {
  'use strict';
  const NHA = window.NHA;
  if (!NHA || !NHA.CF2 || !window.TN || !window.GV || !window.TH || /[?&]vuon=0(&|$)/.test(location.search)) return;
  const NL = TN.nl;
  const CF = { o: { 2: 4, 3: 6 }, oToiDa: 12, oThem: 2, giaO: 600, tg: { 1: 3, 2: 6, 3: 12, 4: 24 }, sl: { 1: 20, 2: 20, 3: 8, 4: 3 },
    slBac: 0.15, tgBac: 0.07, si: 0.9, khoNhan: 3, soGiong: 4, tamXa: 60, moiHan: 12, moiGiu: 4, moiGia: 0.85, moiThem: 0.15, moiThu: 40, choXa: 2, giaGiong: 0.25, nhanh: 0.3, ngO: 4, ngSl: 1.5, ngDai: 1, dungGia: 20, danTu: 3, danGia: 0.6, sai: { duoc: 2, khoang: 2 }, moiThan: 10, moiNha: 2,
    han: /[?&]vhan=0(&|$)/.test(location.search) ? null : { che: 'ca_cho', nguong: 40, ranh: 3 },
    // Kho hạt theo nút (chốt 2026-12-18; số TẠM): đầu tháng cố định theo số cây quanh nút, mua trừ dần, người mua trước (bạc, nấc, mối) được trước, kho càng cạn giá càng cao.
    // Đất từng ô (chốt 2026-12-18; số TẠM): nguyên tố + phẩm 1–4. Đất sinh cây: nhanh mạnh; cùng: nhanh nhẹ; đất khắc cây: chậm, ít; còn lại và đất vô: bình thường.
    // Phẩm đất ≥ dải cây mới trồng được; cây dải thấp hơn phẩm đất thì ra nhiều hơn (thay cho "phẩm chất", kho chưa phân phẩm).
    dat: /[?&]vdat=0(&|$)/.test(location.search) ? null : { cung: { tg: 0.85, sl: 1 }, sinh: { tg: 0.7, sl: 1.15 }, khac: { tg: 1.4, sl: 0.8 }, phamSl: 0.15, bon: 250, bonMu: 2.8, doi: 150, hoan: 24, moiThang: 2, vo: 0.2, p: [0.6, 0.3, 0.1] },
    hat: /[?&]vkho=0(&|$)/.test(location.search) ? null : { diem: { 1: 2, 2: 1.5, 3: 1, 4: 0.6 }, la: 3, cao: 1, bacGia: 100, nacGia: 5, moi: 10, dauCo: 0.3, toiThieu: 4, ghet: 6 } };   // nơi bán chỉ bán hạt loại đang thiếu (134 §9)
  const V = window.VUON = { CF };
  // ---------- đất từng ô ----------
  const ELS = ['vo', 'moc', 'hoa', 'tho', 'kim', 'thuy'], TENE = { vo: 'Vô', moc: 'Mộc', hoa: 'Hỏa', tho: 'Thổ', kim: 'Kim', thuy: 'Thủy' };
  const NG = { moc: 'moc', hoa: 'hoa', tho: 'tho', kim: 'kim', thuy: 'thuy', bang: 'thuy', am: 'thuy', loi: 'hoa', phong: 'moc', quang: 'kim' };   // nguyên tố phụ quy về ngũ hành (tạm)
  const SINH = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' }, KHAC = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' };
  V.bonGia = p => Math.round(CF.dat.bon * Math.pow(CF.dat.bonMu, p - 1));
  V.doiGia = p => CF.dat.doi * p * p;   // phí đổi nguyên tố theo phẩm hiện tại
  V.dat = (h, i) => { const a = h.dat || (h.dat = []); if (a[i]) return a[i];
    const r = rb('dat', h.nut, h.so, i), r2 = rb('datp', h.nut, h.so, i), D = CF.dat, w = (1 - D.vo) / 5; let e = 'vo', x = r; if (x >= D.vo) { x = Math.min(4, Math.floor((x - D.vo) / w)); e = ELS[1 + x]; }
    return (a[i] = { e, p: r2 < D.p[0] ? 1 : r2 < D.p[0] + D.p[1] ? 2 : 3 }); };
  // hệ số đất × cây: thời gian, sản lượng
  V.heDat = (d, id) => { const c = NG[NL[id].e], D = CF.dat, lech = Math.max(0, d.p - NL[id].d); let m = { tg: 1, sl: 1 };
    if (c && d.e !== 'vo') m = d.e === c ? D.cung : SINH[d.e] === c ? D.sinh : KHAC[d.e] === c ? D.khac : m;
    return { tg: m.tg, sl: m.sl * (1 + D.phamSl * lech) }; };
  const rate = (d, id, nut) => { const m = V.heDat(d, id), dd = NL[id].d; return GV.gia(id, nut) * CF.sl[dd] * m.sl / (CF.tg[dd] * m.tg); };   // bạc/tháng mỗi ô
  const rb = (...a) => RNG.bam(['vuon', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const ds = () => (S.gd && S.gd.nha) || {};
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const chuNha = h => h.ds.filter(i => i === 'nc' || song(NPCS[i])).map(nguoi);
  const bac = (p, k) => (p && p !== S && window.NGHE ? NGHE.bac(p, k) : p === S && window.NGHE ? NGHE.bac(S, k) : 0);
  // tay nghề của vườn: người làm hoặc chủ nhà, nghề y / đan cao nhất
  V.tay = h => Math.max(0, ...[NPCS[h.lam], h.nc === 'lam' ? S : null].concat(chuNha(h)).filter(Boolean).map(p => Math.max(bac(p, 'y'), bac(p, 'dan'))));
  const daiToiDa = b => (b >= 4 ? 4 : b >= 3 ? 3 : b >= 1 ? 2 : 1);
  const quanh = {};   // mã dược mọc quanh nút (tính một lần)
  const giongQuanh = nut => quanh[nut] || (quanh[nut] = (() => {
    const z = NODE[nut], o = [];
    TN.diem.filter(p => p.l === 'vung_duoc').map(p => ({ p, d: Math.hypot(z.x - p.x, z.y - p.y) })).filter(x => x.d <= CF.tamXa).sort((a, b) => a.d - b.d)
      .forEach(x => (x.p.nl || []).forEach(([id]) => { if (NL[id] && NL[id].g === 'duoc_lieu' && NL[id].h !== 'ky_tran' && !o.includes(id)) o.push(id); }));
    if (!o.length) o.push(Object.keys(NL).find(id => NL[id].g === 'duoc_lieu' && NL[id].d === 1));
    return o;
  })());
  // giống lạ do thương nhân đang ở nút mang tới (đổi theo năm)
  const laNut = nut => { if (!NPCS.some(p => song({ ...p, vo: false }) && p.vo && p.node === nut)) return null; const o = giongQuanh(nut), la = Object.keys(NL).filter(id => NL[id].g === 'duoc_lieu' && CF.tg[NL[id].d] && !o.includes(id)); return la.length ? la[Math.floor(RNG.bam('giong|' + nut + '|' + Math.floor(TH.idx() / 12)) * la.length)] : null; };
  // số cây quanh nút (trọng số vùng dược trong tầm), tính một lần
  const cayQ = {};
  const cayQuanh = nut => cayQ[nut] || (cayQ[nut] = (() => { const z = NODE[nut], r = {};
    TN.diem.filter(p => p.l === 'vung_duoc' && Math.hypot(z.x - p.x, z.y - p.y) <= CF.tamXa).forEach(p => (p.nl || []).forEach(([id, w]) => { if (NL[id] && NL[id].g === 'duoc_lieu' && NL[id].h !== 'ky_tran') r[id] = (r[id] || 0) + w; }));
    if (!Object.keys(r).length) r[giongQuanh(nut)[0]] = 1; return r; })());
  const hk = h => h.nut + '#' + h.so;
  // kho hạt của nút trong tháng: k còn, b ban đầu, m ai mua bao nhiêu, het ai đến mua mà hết hàng
  V.khoHat = nut => { const t = TH.idx(), g = S.gd.hat || (S.gd.hat = {}); let r = g[nut]; if (r && r.t === t) return r;
    r = g[nut] = { t, k: {}, b: {}, m: {}, het: {} }; const q = cayQuanh(nut);
    for (const id of Object.keys(q)) { const d = NL[id].d, n = CF.tg[d] ? Math.max(1, Math.round(q[id] * (CF.hat.diem[d] || 0.5))) : 0; if (n) r.k[id] = r.b[id] = n; }
    const la = laNut(nut); if (la) { r.k[la] = (r.k[la] || 0) + CF.hat.la; r.b[la] = r.k[la]; }
    return r; };
  V.giong = h => {
    const max = Math.min(4, daiToiDa(V.tay(h)) + (nguoiTrong(h) ? CF.ngDai : 0)), o = giongQuanh(h.nut).filter(id => NL[id].d <= max && CF.tg[NL[id].d]);
    // thương nhân đang ở nút mang thêm một giống lạ
    const la = laNut(h.nut); if (la && NL[la].d <= max && !o.includes(la)) o.unshift(la);
    o.sort((a, b) => NL[b].d - NL[a].d); return CF.han ? o : o.slice(0, CF.soGiong);
  };
  /* THỬ (2026-12-17, tắt mặc định: VUON.CF.han = { che, nguong, ranh }): nơi bán chỉ bán hạt loại đang THIẾU (tổng có < nguong).
     che 'cho' chỉ nhìn kho chợ; 'ca_cho' tính cả cây đang trồng, hạt chưa gieo, kho nhà (tính trước phần đang lớn). */
  V.tongCo = id => {
    let n = 0; Object.values(S.kho || {}).forEach(o => n += o[id] || 0);
    if (CF.han.che === 'ca_cho') Object.values(ds()).forEach(h => { const sl = CF.sl[NL[id].d] * (nguoiTrong(h) ? CF.ngSl : 1); n += (h.duoc || {})[id] || 0; n += ((h.hat || {})[id] || 0) * sl; (h.o || []).forEach(o => { if (o && o.id === id) n += sl; }); });
    return n;
  };
  // ước lãi vườn một tháng (chưa trừ thuế, công): loại đang thiếu lãi nhất × số ô × nửa (chợ không nuốt hết). Số tạm.
  V.uocLai = (h, tho, he) => { const o = (h.soO || CF.o[h.muc] || CF.o[2]) + (tho ? CF.ngO : 0); let best = 0;
    // chỉ tính phần bán được: sản lượng một lứa, không quá số chợ đang thiếu; trừ tiền giống; nhân hệ số cạnh tranh
    for (const id of V.giong(h)) { const d = NL[id].d, sl = CF.sl[d] * (tho ? CF.ngSl : 1), thieu = CF.han ? Math.max(0, CF.han.nguong - V.tongCo(id)) : o * sl, q = Math.min(o * sl, thieu); if (!q || (CF.hat && !(V.khoHat(h.nut).k[id] > 0))) continue;
      const l = (q * GV.gia(id, h.nut) * (he == null ? 1 : he) - Math.ceil(q / sl) * V.giaGiong(h, id)) / CF.tg[d]; if (l > best) best = l; }
    return best; };
  V.soO = h => { const g = h.soO || CF.o[h.muc] || 0; return g && nguoiTrong(h) ? g + CF.ngO : g; };
  /* Giống (chốt 2026-12-17): gia chủ mua về kho; hết thì người làm báo. Không người làm thì cây vẫn chín và vào kho, nhưng phải tự gieo lại.
     Có người làm: số ô họ chăm (theo tay nghề) chín nhanh hơn và được gieo lại ngay. */
  const nguoiTrong = h => (song(NPCS[h.lam]) ? NPCS[h.lam] : h.nc === 'lam' ? S : null);
  V.cham = h => (nguoiTrong(h) ? V.soO(h) : 0);   // có người làm: chăm hết mọi ô
  V.giaGiong = (h, id) => Math.max(1, Math.round(GV.gia(id, h.nut) * CF.sl[NL[id].d] * CF.giaGiong));
  const e = h => (((S.kho || {})[h.nut]) || {});
  // NPC gia chủ: mua giống cho các ô sắp gieo; chợ đã đầy loại đó thì thôi (trồng ra cũng ế)
  // mua một hạt từ kho nút: trừ kho, giá lên khi cạn; hết thì ghi người thiếu (để tính đầu cơ). tra(gia) trả true nếu đủ tiền
  const layHat = (h, id, tra) => { const r = V.khoHat(h.nut), c = r.k[id] || 0, key = hk(h);
    if (c <= 0) { r.het[key] = id; return 0; }
    const gia = Math.max(1, Math.round(V.giaGiong(h, id) * (1 + CF.hat.cao * (1 - c / (r.b[id] || c)))));
    if (!tra(gia)) return -1; r.k[id] = c - 1; const m = r.m[id] || (r.m[id] = {}); m[key] = (m[key] || 0) + 1; dem('giong_mua'); dem('giong_bac', gia); return gia; };
  const giongO = h => { const g = V.giong(h); if (!CF.dat) return g; let mp = 0; for (let i = 0; i < V.soO(h); i++) mp = Math.max(mp, V.dat(h, i).p); return g.filter(id => NL[id].d <= mp); };
  const muaGiong = (h, so) => {
    const g = giongO(h), k = h.hat || (h.hat = {}); let co = Object.values(k).reduce((a, x) => a + x, 0);
    if (CF.hat) { const r = V.khoHat(h.nut), trongDat = (h.o || []).filter(Boolean).length;
      while (co + trongDat < so) { let id = null, v = 0, vp = 0, ua = null;   // ua = loại muốn nhất; id = loại còn hàng trong kho
        for (const x of g) { const t = CF.han.nguong - V.tongCo(x); if (t <= 0) continue; if (t > vp) { vp = t; ua = x; } if ((r.k[x] || 0) > 0 && t > v) { v = t; id = x; } }
        if (ua && (r.k[ua] || 0) <= 0 && !(r.m[ua] && r.m[ua][hk(h)])) r.het[hk(h)] = ua;   // loại muốn nhất đã bị mua hết
        if (!id) break;
        if (layHat(h, id, gia => NHA.tra(h, gia)) <= 0) break; k[id] = (k[id] || 0) + 1; co++; }
      return; }
    if (CF.han) { const trongDat = (h.o || []).filter(Boolean).length;
      while (co + trongDat < so) { let id = null, v = 0; for (const x of g) { const t = CF.han.nguong - V.tongCo(x); if (t > v) { v = t; id = x; } }
        if (!id) break; const gia = V.giaGiong(h, id); if (!NHA.tra(h, gia)) break; k[id] = (k[id] || 0) + 1; co++; dem('giong_mua'); dem('giong_bac', gia); }
      return; }
    for (let i = 0; co < so && i < so * 2 && g.length; i++) { const id = g[i % g.length]; if ((e(h)[id] || 0) >= GV.CF.khoMax * CF.khoNhan) continue; const gia = V.giaGiong(h, id); if (!NHA.tra(h, gia)) break; k[id] = (k[id] || 0) + 1; co++; dem('giong_mua'); dem('giong_bac', gia); }
  };
  const trong = (h, tay) => {   // tay: chủ tự gieo mọi ô trống
    const g = V.giong(h); if (!g.length) return 0; const b = V.tay(h), o = h.o || (h.o = []), k = h.hat || (h.hat = {}), cham = V.cham(h); let thieu = 0;
    for (let i = 0; i < V.soO(h); i++) {
      if (o[i] || !(tay || i < cham)) continue;
      let id = null;
      if (CF.dat) { const d = V.dat(h, i); let bs = -1; for (const z of Object.keys(k)) { if (!(k[z] > 0) || !g.includes(z) || NL[z].d > d.p) continue; const sc = rate(d, z, h.nut); if (sc > bs) { bs = sc; id = z; } } }
      else id = k[g[i % g.length]] > 0 ? g[i % g.length] : Object.keys(k).find(z => k[z] > 0 && g.includes(z));
      if (!id) { thieu++; continue; }
      if (--k[id] <= 0) delete k[id];
      const m = CF.dat ? V.heDat(V.dat(h, i), id) : { tg: 1, sl: 1 };
      o[i] = { id, k: m.sl, xong: TH.idx() + Math.max(1, Math.round(CF.tg[NL[id].d] * m.tg * (1 - CF.tgBac * b) * (i < cham ? 1 - CF.nhanh : 1))) };
    }
    return thieu;
  };
  const thu = h => {
    const t = TH.idx(), b = V.tay(h), kho = h.duoc || (h.duoc = {});
    (h.o || []).forEach((o, i) => { if (!o || o.xong > t) return; const sl = Math.max(1, Math.round(CF.sl[NL[o.id].d] * (1 + CF.slBac * b) * (nguoiTrong(h) ? CF.ngSl : 1) * (o.k || 1) * (0.8 + 0.4 * rb('sl', h.nut, h.so, i)))); kho[o.id] = (kho[o.id] || 0) + slCan(NL[o.id].t, sl, 'vuon|' + t + '|' + h.nut + '|' + h.so + '|' + i); dem('vuon_thu', sl); h.o[i] = null; });
  };
  const bot = (h, id, n) => { h.duoc[id] -= n; if (h.duoc[id] <= 0) delete h.duoc[id]; };
  // người nhà dùng trước: đang bị thương thì uống, đang cần cho đột phá thì lấy vào túi
  const dung = h => {
    for (const p of chuNha(h)) {
      if (p === S || !h.duoc) continue;
      for (const id of Object.keys(h.duoc)) {
        if (p.bt > 0) { bot(h, id, 1); p.bt = Math.max(0, p.bt - 1); h.thuKy = (h.thuKy || 0) + CF.dungGia; dem('vuon_chua'); }
        else if (window.BNH && BNH.diem(id, (p.nac || 1) + 1) > 0 && !((p.tui || {})[NL[id].t] > 0)) { bot(h, id, 1); (p.tui || (p.tui = {}))[NL[id].t] = 1; h.thuKy = (h.thuKy || 0) + CF.dungGia; dem('vuon_dot_pha'); }
        break;
      }
    }
  };
  /* Mối hàng (chốt 2026-12-17): một đan sư hoặc thương nhân quen ở gần, mua theo lô giá hơn bán sỉ, có hạn mức, trả bằng tiền của họ.
     Thân thì giá tốt; thù, chết hoặc đi xa thì mất mối. */
  const chu = h => chuNha(h)[0];
  const thu_ = (q, o) => (o === S ? (q.th || 0) >= 20 : (((S.bond || {})[q.id + '>' + o.id] || {}).h || 0) >= CF.moiThu);
  const than = (q, o) => (o === S ? q.hc || 0 : ((S.bond || {})[q.id + '>' + o.id] || {}).a || 0);
  const oGan = (q, nut) => q.node === nut || !!(ADJ[nut] || {})[q.node];
  // thương lái: mua để chở đi bán (không cần vốn sẵn, trả sau khi giao); đan sư: mua để dùng, cần có bạc và đã quen chủ nhà
  const buon = q => q && q.vo && /thương/i.test(q.cv || '');
  const laMoi = (q, h) => q && !q.chet && !(q.giam > S.ngay) && !h.ds.includes(q.id) && chu(h) && !thu_(q, chu(h))
    && (buon(q) || (bac(q, 'dan') >= 1 && (q.bac || 0) >= SK.luong(q) && than(q, chu(h)) >= CF.moiThan)) && Object.values(ds()).filter(z => z !== h && z.moi === q.id).length < CF.moiNha;
  // nơi trong choXa chặng đang thiếu loại này nhất, còn chỗ chứa
  const noiThieu = (nut, id) => {
    let lop = [nut], thay = new Set(lop), best = null;
    for (let i = 0; i < CF.choXa; i++) { const sau = []; for (const u of lop) for (const v in (ADJ[u] || {})) if (!thay.has(v)) { thay.add(v); sau.push(v); } lop = sau;
      for (const v of sau) { if (!CHD.max(v, id)) continue; const so = ((S.kho || {})[v] || {})[id] || 0; if (so < GV.CF.khoMax * CF.khoNhan && (!best || so < best.so)) best = { v, so }; } }
    return best && best.v;
  };
  V.moiCua = h => { const q = h.moi != null && NPCS[h.moi]; return q && laMoi(q, h) && oGan(q, h.nut) ? q : null; };
  V.timMoi = h => {
    if ((h.moiCam || 0) > TH.idx()) return null;   // bị chặn mối (canh_tranh.js)
    const o = NPCS.filter(q => oGan(q, h.nut) && laMoi(q, h)).sort((a, b) => (buon(b) ? 1 : 0) - (buon(a) ? 1 : 0) || than(b, chu(h)) - than(a, chu(h)));
    if (!o.length) { delete h.moi; return null; } h.moi = o[0].id; dem('moi_hang'); return o[0];
  };
  const banMoi = (h, cho) => {
    let q = V.moiCua(h); if (!q) { if (h.moi != null) { delete h.moi; dem('mat_moi'); if (h.ds.includes('nc')) log('Nhà bạn mất mối hàng.', 'b'); } if (!h.ds.includes('nc')) q = V.timMoi(h); }
    if (!q) return 0;
    const o = chu(h), heGia = CF.moiGia + CF.moiThem * Math.max(0, Math.min(100, than(q, o))) / 100;
    let han = CF.moiHan, tien = 0, giu = CF.moiGiu;
    for (const id of Object.keys(h.duoc)) {
      while (han > 0 && h.duoc[id] > 0) {
        if (buon(q)) {   // chở đi nơi thiếu: giá theo nơi đến, lời thuộc về thương lái
          const toi = noiThieu(h.nut, id); if (!toi) break; const g = GV.gia(id, toi), tra = Math.max(1, Math.round(g * heGia)), k = S.kho || (S.kho = {});
          (k[toi] || (k[toi] = {}))[id] = ((k[toi] || {})[id] || 0) + 1; q.bac = (q.bac || 0) + Math.max(0, g - tra); tien += tra; dem('moi_cho');
        } else {
          if (giu <= 0) break; const tra = Math.max(1, Math.round(GV.gia(id, h.nut) * heGia)); if ((q.bac || 0) < tra) break;
          q.bac -= tra; tien += tra; giu--; (q.tui || (q.tui = {}))[NL[id].t] = (q.tui[NL[id].t] || 0) + 1;
        }
        bot(h, id, 1); han--; dem('moi_ban');
      }
    }
    if (tien) { if (o === S) q.hc = Math.min(100, (q.hc || 0) + 0.5); else if (window.SK) { SK.than(q, o, 1); SK.than(o, q, 1); } }
    return tien;
  };
  // bán: chợ nút chỉ chứa được khoMax × khoNhan mỗi loại; giá sỉ, chợ càng đầy càng rẻ
  const ban = h => {
    if (h.giuKho || !h.duoc) return 0;
    const kho = (S.kho || (S.kho = {})), o = kho[h.nut] || (kho[h.nut] = {});
    let tien = 0;
    // có người nghề đan đủ bậc: cứ danTu dược cùng dải thành một đan, bán được giá hơn
    if (window.DAN) for (const id of Object.keys(h.duoc)) {
      const d = NL[id].d, tho = [NPCS[h.lam]].concat(chuNha(h)).some(p => p && bac(p, 'dan') >= d);
      if (!tho || h.duoc[id] < CF.danTu) continue;
      const so = Math.floor(h.duoc[id] / CF.danTu), gia = Math.round(DAN.gia('hoi_phuc', d, 0) * CF.danGia);
      const ban_ = Math.min(so, CF.oToiDa); if (window.QT && !QT.coViec(h.nut, ban_ * gia)) continue; tien += window.QT ? QT.tra(h.nut, ban_ * gia) : ban_ * gia; bot(h, id, ban_ * CF.danTu); dem('vuon_dan', ban_);
    }
    tien += banMoi(h, o);
    for (const id of Object.keys(h.duoc || {})) {
      const mx = CHD.max(h.nut, id); if (!mx) { const n = Math.min(h.duoc[id], CF.moiHan), v = Math.round(n * GV.goc(id) * CF.si); const tra = window.QT ? QT.ban(h.nut, id, n, v, chu(h)) : CHD.nhap(h.nut, id, n, chu(h)) === 'kho' ? v : 0; if (tra) { tien += tra; bot(h, id, window.QT ? QT.daBan : n); dem('vuon_kho', n); } else dem('vuon_e'); continue; }   // vượt trần chợ: chỉ bán được cho thế lực
      const n = Math.min(h.duoc[id], Math.max(0, mx * CF.khoNhan - (o[id] || 0))); if (!n) { dem('vuon_e'); continue; }
      let t = 0; for (let k = 0; k < n; k++) { t += GV.gia(id, h.nut) * CF.si; o[id] = (o[id] || 0) + 1; }
      let v = Math.round(t * (NHA.canh ? NHA.canh(h, 'vuon') : 1)), m = n;
      if (window.QT) { if (QT.coViec(h.nut, v)) QT.tra(h.nut, v); else { o[id] -= n; v = QT.cho(id, n, v); m = QT.daBan; if (!v) { dem('vuon_e'); continue; } } }   // nơi hết tiền: bán cho thị trường
      tien += v; bot(h, id, m); dem('vuon_ban', m);
    }
    h.kho.bac += tien; h.thuKy = (h.thuKy || 0) + tien; if (tien) dem('vuon_tien', tien); return tien;
  };
  // NPC cải tạo đất ô trống khi lời đủ bù phí (bón phẩm hoặc đổi nguyên tố), tối đa moiThang lần mỗi nhà mỗi tháng
  const caiTao = h => { if (!CF.dat || !h.kho) return; let moi = CF.dat.moiThang;
    const g = V.giong(h).filter(id => !CF.han || CF.han.nguong - V.tongCo(id) > 0); if (!g.length) return;
    const best = (e, p) => g.reduce((m, id) => (NL[id].d <= p ? Math.max(m, rate({ e, p }, id, h.nut)) : m), 0);
    for (let i = 0; i < V.soO(h) && moi > 0; i++) { if ((h.o || [])[i]) continue; const d = V.dat(h, i), now = best(d.e, d.p); let op = null;
      if (d.p < 4) { const c = V.bonGia(d.p), gn = (best(d.e, d.p + 1) - now) * CF.dat.hoan - c; if (gn > 0) op = { k: 'bon', c, gn }; }
      for (const e of ELS) { if (e === d.e) continue; const c = V.doiGia(d.p), gn = (best(e, d.p) - now) * CF.dat.hoan - c; if (gn > 0 && (!op || gn > op.gn)) op = { k: 'doi', e, c, gn }; }
      if (op && h.kho.bac >= op.c * 2 && NHA.tra(h, op.c)) { if (op.k === 'bon') { d.p++; dem('dat_bon'); } else { d.e = op.e; dem('dat_doi'); } dem('dat_bac', op.c); moi--; } } };
  V.thang = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.vuonT === t) return; S.gd.vuonT = t;
    const hs = [];
    for (const h of Object.values(ds())) {
      if (!h.ds.length) { h.o = []; continue; }
      if (h.sai && h.sai.t < t) saiVe(h);
      if (!h.ct || !h.ct.vuon) continue;
      thu(h); dung(h); ban(h); hs.push(h);
    }
    // mua giống theo thứ tự ưu tiên: nhiều bạc, nấc cao, có mối đi trước (kho chung của nút trừ dần)
    const uu = h => { const c = chuNha(h)[0]; return ((h.kho && h.kho.bac) || 0) / CF.hat.bacGia + ((c && c.nac) || 1) * CF.hat.nacGia + (V.moiCua && V.moiCua(h) ? CF.hat.moi : 0) + rb('uu', h.nut, h.so) * 3; };
    if (CF.hat) hs.sort((a, b) => uu(b) - uu(a));
    for (const h of hs) {
      const chuTu = !h.ds.includes('nc') && chuNha(h).some(p => p.node === h.nut);   // NPC ở nhà thì tự gieo
      if (!h.ds.includes('nc') && (chuTu || V.cham(h))) caiTao(h);
      if (!h.ds.includes('nc')) muaGiong(h, chuTu ? V.soO(h) : V.cham(h));
      const thieu = trong(h, chuTu), p = nguoiTrong(h);
      if (CF.han && h.lam != null && NHA.saThai) { if (!(h.o || []).some(Boolean) && !Object.keys(h.hat || {}).length) { h.ranh = (h.ranh || 0) + 1; if (h.ranh >= CF.han.ranh && NHA.saThai(h, 'lam')) { h.ranh = 0; dem('vuon_sa'); } } else h.ranh = 0; }
      if (thieu && p && h.ds.includes('nc')) { dem('giong_thieu'); log(`${p.ten} báo: kho hết giống, ${thieu} ô vườn đang bỏ trống.`, 'b'); }
    }
    if (CF.hat) dauCo(hs);
  };
  V.dauCo = (...a) => dauCo(...a);   // để kiểm
  /* Đầu cơ: một nhà gom quá dauCo kho một loại trong tháng (kho ≥ toiThieu hạt) → người đến mua mà hết hàng ghét nhà đó (hận tập trung vào người gom). */
  const dauCo = hs => {
    const t = TH.idx(), byKey = {}; hs.forEach(h => { byKey[hk(h)] = h; });
    for (const nut of Object.keys(S.gd.hat || {})) { const r = S.gd.hat[nut]; if (r.t !== t) continue;
      for (const id of Object.keys(r.m)) { const b = r.b[id] || 0; if (b < CF.hat.toiThieu) continue;
        let top = null, n = 0; for (const key of Object.keys(r.m[id])) if (r.m[id][key] > n) { n = r.m[id][key]; top = key; }
        if (!top || n / b <= CF.hat.dauCo || !byKey[top]) continue; dem('dau_co');
        const A = chuNha(byKey[top])[0]; if (!A) continue;
        for (const key of Object.keys(r.het)) { if (r.het[key] !== id || key === top || !byKey[key]) continue;
          const B = chuNha(byKey[key])[0]; if (!B || B === A) continue;
          if (B === S) { log(`Hạt ${NL[id].t} ở chợ giống đã bị ${A.ten} gom gần hết.`, 'b'); continue; }
          const x = QH.cap(B, A); x.h = Math.min(100, (x.h || 0) + CF.hat.ghet); x.a = Math.max(0, (x.a || 0) - CF.hat.ghet * 0.5); dem('dau_co_ghet'); } } }
  };
  // người hầu về sau chuyến đi hái
  const coHau = h => (NHA.HAU || ['hau']).some(k => h[k] != null);
  const saiVe = h => {
    const k = h.sai.kieu; delete h.sai; if (!coHau(h)) return;
    if (k === 'duoc') { const g = V.giong(h), id = g[Math.floor(rb('sai', h.so) * g.length)]; if (!id) return; (h.duoc || (h.duoc = {}))[id] = (h.duoc[id] || 0) + CF.sai.duoc; if (h.ds.includes('nc')) log(`Người hầu hái về ${CF.sai.duoc} ${NL[id].t}, đã cất kho.`, 'g'); }
    else { const l = (DATA.nguyen_lieu || {})['khoang|1'] || [], ten = l[Math.floor(rb('sai', h.so) * l.length)]; if (ten && h.ds.includes('nc')) { themVat(ten, CF.sai.khoang); log(`Người hầu đem về ${CF.sai.khoang} ${ten}.`, 'g'); } }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { V.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  // ---------- người chơi ----------
  const nha = () => S.nhaO != null && ds()[S.nhaO];
  const l0 = NHA.lam;
  NHA.lam = lenh => {
    const [k, x] = lenh.split(':'), h = nha();
    if (!['vo', 'vgiu', 'vlay', 'vsai', 'vban', 'vmua', 'vtin', 'vmoi', 'vbo', 'vhat', 'vgieo', 'vchon', 'vbon', 'vdoi'].includes(k)) return l0(lenh);
    if (!h) return;
    if (k === 'vgiu') h.giuKho = !h.giuKho;
    else if (k === 'vbo') delete h.moi;
    else if (k === 'vmoi') { if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b'); const q = V.timMoi(h); log(q ? `${q.ten} nhận làm mối hàng cho nhà bạn.` : 'Quanh đây chưa có đan sư hay thương nhân nào chịu làm mối.', 'm'); }
    else if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b');
    else if (k === 'vchon') h.chon = Math.max(0, Math.min(V.soO(h) - 1, +x || 0));
    else if (k === 'vbon' || k === 'vdoi') { if (!CF.dat) return; const i = Math.min(h.chon || 0, V.soO(h) - 1), d = V.dat(h, i);
      if ((h.o || [])[i]) return log('Ô đang có cây, đợi thu hoạch mới cải tạo được.', 'b');
      if (k === 'vbon') { if (d.p >= 4) return log('Đất đã đạt phẩm cao nhất.', 'b'); const c = V.bonGia(d.p); if (S.bac < c) return log(`Không đủ bạc bón đất (${c}).`, 'b'); S.bac -= c; d.p++; log(`Bón đất ô ${i + 1}: phẩm ${d.p} (−${c} bạc).`, 'm'); }
      else { if (!ELS.includes(x) || x === d.e) return; const c = V.doiGia(d.p); if (S.bac < c) return log(`Không đủ bạc đổi đất (${c}).`, 'b'); S.bac -= c; d.e = x; log(`Đổi đất ô ${i + 1} sang ${TENE[x]} (−${c} bạc).`, 'm'); } }
    else if (k === 'vhat') { const g = giongO(h), kh = h.hat || (h.hat = {}); let n = 0, tong = 0, het = false; const r = CF.hat && V.khoHat(h.nut);
      for (let i = 0; i < V.soO(h) && g.length; i++) { let id = g[i % g.length];
        if (CF.han) { let v = 0; id = null; for (const x of g) { const t = CF.han.nguong - V.tongCo(x); if (t > v && (!r || (r.k[x] || 0) > 0)) { v = t; id = x; } } if (!id) { log('Người bán lắc đầu: hạt các loại đều đang ế hoặc đã hết, không bán thêm.', 'm'); if (r) r.het[hk(h)] = g[0]; het = true; break; } }
        if (r) { let gia = 0; const c = layHat(h, id, z => { if (S.bac < z) return false; gia = z; return true; }); if (c <= 0) break; S.bac -= c; kh[id] = (kh[id] || 0) + 1; n++; tong += c; continue; }
        const gia = V.giaGiong(h, id); if (S.bac < gia) break; S.bac -= gia; kh[id] = (kh[id] || 0) + 1; n++; tong += gia; }
      log(n ? `Mua ${n} phần giống cất vào kho (−${tong} bạc).` : het ? 'Chợ giống đã hết hạt cho nhà bạn.' : 'Không đủ bạc mua giống.', 'm'); }
    else if (k === 'vgieo') { const t = trong(h, true); log(t ? `Gieo xong, còn ${t} ô thiếu giống.` : 'Đã gieo các ô trống.', 'm'); }
    else if (k === 'vo') { const so = h.soO || CF.o[h.muc] || 0; if (so >= CF.oToiDa || S.bac < CF.giaO) return log('Chưa mở thêm ô được.', 'b'); S.bac -= CF.giaO; h.soO = Math.min(CF.oToiDa, so + CF.oThem); h.von = NHA.von(h) + CF.giaO; log(`Mở thêm ô vườn (−${CF.giaO} bạc).`, 'm'); }
    else if (k === 'vlay') { let n = 0; for (const id of Object.keys(h.duoc || {})) { themVat(NL[id].t, h.duoc[id]); n += slMon(NL[id].t, h.duoc[id]); } h.duoc = {}; log(n ? `Lấy ${n} dược liệu trong kho vào túi.` : 'Kho không có dược.', 'm'); }
    else if (!coHau(h)) return log('Nhà chưa có người hầu.', 'b');
    else if (k === 'vsai') { if (h.sai) return log('Người hầu đang đi rồi.', 'm'); h.sai = { kieu: x, t: TH.idx() }; log('Người hầu lên đường, tháng sau về.', 'm'); }
    else if (k === 'vban') SH.ban();
    else if (k === 'vmua') SH.mua(x, 3);
    else if (k === 'vtin') { const a = Object.values(DD_ACT).find(z => z && z.k === 'tn_hoi_san_vat'); if (a) a.run(); }
    if (typeof render === 'function') render();
  };
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  const m0 = NHA.html;
  NHA.html = () => {
    let r = m0(); const h = nha(); if (!h) return r;
    const tai = S.node === h.nut, kho = Object.entries(h.duoc || {}).map(([id, n]) => `${NL[id].t} ×${slMon(NL[id].t, n)}`).join(', ');
    if (h.ct && h.ct.vuon) {
      const o = (h.o || []).filter(Boolean), sap = o.length ? Math.max(0, Math.min(...o.map(z => z.xong)) - TH.idx()) : null;
      r += `<div class="m" style="margin-top:6px">Vườn ${V.soO(h)} ô · tay nghề bậc ${V.tay(h)}${V.cham(h) ? ` · người làm chăm ${V.cham(h)} ô` : ' · không người làm: tự gieo lại'}${sap != null ? ` · lứa gần nhất còn ${sap} tháng` : ''}<br>Giống trong kho: ${Object.entries(h.hat || {}).map(([id, n]) => `${NL[id].t} ×${slMon(NL[id].t, n)}`).join(', ') || 'hết'}<br>Kho dược: ${kho || 'trống'}${CF.hat ? `<br>Chợ giống tháng này: ${Object.entries(V.khoHat(h.nut).k).map(([id, n]) => `${NL[id].t} ×${slMon(NL[id].t, n)}`).join(', ') || 'hết'}` : ''}</div>`;
      const q = V.moiCua(h); r += `<div class="m">Mối hàng: ${q ? `${q.ten} (tối đa ${CF.moiHan} món mỗi tháng) ${nut('vbo', 'Thôi mối')}` : tai ? nut('vmoi', 'Tìm mối') : 'chưa có'}</div>`;
      if (CF.dat) { const sel = Math.min(h.chon || 0, V.soO(h) - 1), ls = []; for (let i = 0; i < V.soO(h); i++) { const d = V.dat(h, i), c = (h.o || [])[i]; ls.push(`${i + 1}:${TENE[d.e]}·${d.p}${c ? '🌱' : ''}`); }
        r += `<div class="m">Đất (nguyên tố·phẩm): ${ls.join(' ')}</div>`;
        if (tai) { const d = V.dat(h, sel); r += `<div class="row">${Array.from({ length: V.soO(h) }, (_, i) => nut('vchon:' + i, (i === sel ? '▶' : '') + (i + 1))).join('')}</div><div class="row">${nut('vbon', `Bón ô ${sel + 1} (${d.p < 4 ? V.bonGia(d.p) : 'đã tối đa'})`)}${ELS.filter(e => e !== d.e).map(e => nut('vdoi:' + e, `${TENE[e]} (${V.doiGia(d.p)})`)).join('')}</div>`; } }
      if (tai) r += `<div class="row">${nut('vhat', `Mua giống cho ${V.soO(h)} ô`)}${nut('vgieo', 'Gieo ô trống')}</div>`;
      r += `<div class="row">${nut('vgiu', h.giuKho ? 'Đang giữ kho — bấm để tự bán' : 'Đang tự bán — bấm để giữ kho')}${tai && h.duoc && Object.keys(h.duoc).length ? nut('vlay', 'Lấy vào túi') : ''}${tai && V.soO(h) < CF.oToiDa ? nut('vo', `Mở thêm ${CF.oThem} ô (${CF.giaO})`) : ''}</div>`;
    }
    if (coHau(h) && tai) r += `<div class="row">${nut('vmua:duoc_lieu', 'Nhờ mua 3 dược liệu')}${nut('vmua:khoang', 'Nhờ mua 3 khoáng')}${nut('vban', 'Nhờ bán đồ trong túi')}${nut('vtin', 'Nhờ hỏi sản vật')}${h.sai ? '' : nut('vsai:duoc', 'Sai đi hái thuốc') + nut('vsai:khoang', 'Sai đi tìm khoáng')}</div>`;
    return r;
  };
})();
