/* DS — W1a (the_gioi/148 §3–4): dân tổng hợp, an ninh, đời sống, mức kiểm soát. Tắt: ?w1=0. Không đụng tiền, không dùng ngẫu nhiên, mọi số TẠM.
   S.tgx.nut[id] = { d: dân (suất, gồm cả NPC có tên), an, pt 0–100, x: xáo trộn, duoi: 12 bit tháng chi phối dưới ngưỡng }
   S.tgx.tin[id] = [tháng, an, pt, kiểm soát chi phối] — lần cuối người chơi ở đó (L14). */
(function () {
  'use strict';
  if (!window.SHU || !window.SU || !window.TH || /[?&]w1=0(&|$)/.test(location.search)) return;
  const DS = window.DS = {};
  const CF = DS.CF = {
    dan: { T1: 2000, T2: 800, T3: 300, T4: 100, KDB: 200, VY: 0 }, danTran: [0.3, 2], danToc: 0.002,
    nl: 2, nlNho: 0.1, nang: { nha: 3, chi: 2, co: 1 }, km: 500, nhuCau: 10,
    toc: 0.1, an: { nen: 40, cai: 40, chi: 20 }, pt: { nen: 20, an: 0.8 },
    xao: { chet: 8, gt_cuop: 4, cuop_vat: 4, bat_coc: 6, danh_up: 5, pha_nha: 5, diet_mon: 30 }, xaoGiu: 0.8, xaoTran: 50,
    nguong: 0.25, chac: 0.6, muc: [65, 40],
  };
  const NUT = () => DATA.ban_do.nut;
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const goc = k => ((window.DATA_HE || {}).tl_goc || {})[k];
  const d0 = id => CF.dan[(NODE[id] || {}).tier] || 0;
  DS.d0 = d0;

  // km theo đường bộ từ một nút (nhớ lại; khu ẩn mở ra hay tải ván khác làm bản đồ đổi thì tính lại)
  const nhoKm = new Map(); let nhoV = '';
  const tuNut = a => {
    const v = (window.ADJ_V || 0) + '|' + NUT().length; if (v !== nhoV) { nhoV = v; nhoKm.clear(); }
    let m = nhoKm.get(a); if (m) return m;
    m = { [a]: 0 }; const q = [[0, a]];
    while (q.length) { q.sort((x, y) => y[0] - x[0]); const [d, u] = q.pop(); if (d > m[u]) continue; for (const v in ADJ[u] || {}) { const nd = d + ADJ[u][v]; if (!(v in m) || nd < m[v]) { m[v] = nd; q.push([nd, v]); } } }
    nhoKm.set(a, m); return m;
  };
  const heXa = (nha, id) => { let k = Infinity; for (const h of nha) { const d = tuNut(h)[id]; if (d != null && d < k) k = d; } return k === Infinity ? 0 : 1 / (1 + k / CF.km); };

  // mức kiểm soát của mọi nút: { id: [cai quản, chi phối] }, 0–1
  const danCua = DS.dan = id => { const s = S.tgx && S.tgx.nut[id]; return s ? s.d : d0(id); };
  // cứ điểm mọi thế lực (nút chi phối / có mặt) và tổng dân mỗi nước
  DS.cuDiem = () => {
    const cu = {}, tong = {}, TRIEU = Object.values(SHU.TRIEU);
    const them = (k, id, w) => { const o = cu[k] || (cu[k] = {}); o[id] = Math.max(o[id] || 0, w); };
    for (const n of NUT()) {
      const c = SHU.chi(n.id); if (c) them(c, n.id, CF.nang.chi);
      for (const k of SHU.hien(n.id)) them(k, n.id, CF.nang.co);
      if (SHU.hc(n.id)) tong[n.quoc_gia] = (tong[n.quoc_gia] || 0) + danCua(n.id);
    }
    return { cu, tong };
  };
  DS.km = (a, b) => { const d = tuNut(a)[b]; return d == null ? 1e9 : d; };
  // cứ điểm một thế lực kể cả nút nhà, và nhân lực đủ người
  DS.coSo = (k, cu) => {
    const g = goc(k), nhaGoc = ((g && g.nha) || []).filter(h => NODE[h]), o = Object.assign({}, cu[k]);
    for (const h of nhaGoc) o[h] = Math.max(o[h] || 0, CF.nang.nha);
    const nha = nhaGoc.length ? nhaGoc : Object.keys(o).sort((a, b) => o[b] - o[a]).slice(0, 1);
    const s = S.tgx && S.tgx.tl[k];   // W2a: nút đã bỏ, nơi đang đặt thêm người
    if (s && s.bo) for (const id of s.bo) if (!nha.includes(id)) delete o[id];
    if (s && s.gi && window.TH && s.gi[1] > TH.idx() && o[s.gi[0]]) o[s.gi[0]] *= 2;
    const nl = g && g.quan_so ? CF.nl * Math.sqrt(g.quan_so) : nha.length ? CF.nlNho * danCua(nha[0]) : 0;
    return { o, nha, nl };
  };
  // mức kiểm soát của mọi nút: { id: [cai quản, chi phối] }, 0–1
  DS.kiemSoat = () => {
    const { cu, tong } = DS.cuDiem(), TRIEU = Object.values(SHU.TRIEU), nho = {};
    const ks = (k, id) => {
      if (!k) return 0;
      const c = nho[k] || (nho[k] = DS.coSo(k, cu)), nhuCau = Math.max(1, danCua(id) / CF.nhuCau);
      const sk = (S.tgx && S.tgx.tl[k]) || {}, ty = (sk.ty || 1) * (sk.mr || 1);   // thiếu quỹ thì nhân lực hao (so_tl.js)
      if (TRIEU.includes(k) && SHU.hc(id) === k)   // triều đình rải lực theo dân trên đất mình
        return kep(c.nl * ty * danCua(id) / Math.max(1, tong[NODE[id].quoc_gia]) * heXa(c.nha, id) / nhuCau, 0, 1);
      const w = c.o[id] || 0; if (!w) return 0;
      let tw = 0; for (const x in c.o) tw += c.o[x];
      return kep(c.nl * ty * w / tw * heXa(c.nha, id) / nhuCau, 0, 1);
    };
    const r = {}; for (const n of NUT()) r[n.id] = [ks(SHU.hc(n.id), n.id), ks(SHU.chi(n.id), n.id)];
    return r;
  };

  const anDich = (k, x) => kep(CF.an.nen + CF.an.cai * k[0] + CF.an.chi * k[1] - x, 0, 100);
  const ptDich = an => CF.pt.nen + CF.pt.an * an;
  // tạo trạng thái một lần: mọi nút ở sẵn mức đích
  DS.tao = () => {
    const t = SHU.tgx(); if (t.ds) return t.nut;
    const k = DS.kiemSoat();
    for (const n of NUT()) if (d0(n.id)) { const an = anDich(k[n.id], 0); t.nut[n.id] = { d: d0(n.id), an: +an.toFixed(2), pt: +ptDich(an).toFixed(2), x: 0, duoi: 0 }; }
    t.ds = 1; return t.nut;
  };

  const ghiTin = (id, k) => { const s = DS.tao()[id]; if (s) SHU.tgx().tin[id] = [TH.idx(), Math.round(s.an), Math.round(s.pt), +(k || DS.kiemSoat())[id][1].toFixed(2)]; };
  DS.thang = () => {
    const o = DS.tao(), t = SHU.tgx(), thang = TH.idx(); if (t.dsT === thang) return; t.dsT = thang;
    const k = DS.k = DS.kiemSoat(), ten = {}, them = window.TLQY ? TLQY.anThem() : {};
    for (const p of NPCS) if (!p.chet && !p.dead) ten[p.node] = (ten[p.node] || 0) + 1;
    for (const n of NUT()) if (!o[n.id] && d0(n.id) && k[n.id]) { const an = anDich(k[n.id], 0); o[n.id] = { d: d0(n.id), an: +an.toFixed(2), pt: +ptDich(an).toFixed(2), x: 0, duoi: 0 }; }   // khu ẩn mở ra giữa ván
    for (const id in o) {
      const s = o[id], g = d0(id); if (!k[id]) continue;
      s.an = +(s.an + (kep(anDich(k[id], s.x) + (them[id] || 0), 0, 100) - s.an) * CF.toc).toFixed(2);
      s.pt = +(s.pt + (kep(ptDich(s.an) + (window.CSN ? CSN.pt(id) : 0), 0, 100) - s.pt) * CF.toc).toFixed(2);
      s.d = +Math.max(ten[id] || 0, kep(s.d * (1 + CF.danToc * (s.pt - 50) / 50), g * CF.danTran[0], g * CF.danTran[1])).toFixed(2);
      s.x = +(s.x * (CF.xaoGiu + (window.CSN ? CSN.xao(id) : 0))).toFixed(2);
      s.duoi = ((s.duoi << 1) | (SHU.chi(id) && k[id][1] < CF.nguong ? 1 : 0)) & 4095;
    }
    ghiTin(S.node, k);
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); DS.thang(); return r; };

  // di dân (the_gioi/155 §3.7): cơ chế DUY NHẤT đưa dân từ một nơi sang các nơi kề. Bản đầu (bước 3.2) chỉ do sự kiện BD-04 gọi; 155 R2 thêm dòng đi hằng tháng vào đúng hàm này.
  // phan: phần dân đi (0,02 = 2 %). Không ai biến mất: nơi đến đầy thì phần đó ở lại. Trả số suất đã đi.
  DS.diDan = (tu, den, phan) => {
    const o = DS.tao(), a = o[tu]; if (!a || !den.length) return 0; const co = {}; for (const p of NPCS) if (!p.chet && !p.dead) co[p.node] = (co[p.node] || 0) + 1;
    let di = Math.max(0, Math.min(a.d * phan, a.d - Math.max(co[tu] || 0, d0(tu) * CF.danTran[0]))), tong = 0; const suat = di / den.length;
    for (const n of den) { const b = o[n]; if (!b) continue; const v = +Math.max(0, Math.min(suat, d0(n) * CF.danTran[1] - b.d)).toFixed(2); b.d = +(b.d + v).toFixed(2); a.d = +(a.d - v).toFixed(2); tong += v; }
    return +tong.toFixed(2);
  };

  // giết, cướp, bắt cóc… làm nơi đó xáo trộn (chỉ chuyện có người ra tay)
  const g0 = SU.ghi; SU.ghi = function (loai, A, B, node) {
    const r = g0.apply(this, arguments), v = CF.xao[loai], id = node || (A && A.node);
    if (v && A && A !== B && id) { const s = DS.tao()[id]; if (s) { s.x = Math.min(CF.xaoTran, s.x + v); s.an = +Math.max(0, s.an - v * CF.toc).toFixed(2); } }
    return r;
  };

  // lần ghé: ghi khi rời và khi tới
  if (typeof di === 'function') { const cu = window.di; window.di = function () { const n0 = S.node; ghiTin(n0); const r = cu.apply(this, arguments); if (S.node !== n0) ghiTin(S.node); return r; }; }

  // chỉ đọc, không tạo trạng thái (co.js dùng): { an, pt } hoặc null nếu nút không có dân
  DS.xem = id => { if (!d0(id)) return null; const t = S.tgx, s = (t && t.ds && t.nut[id]) || null; if (s) return { an: s.an, pt: s.pt }; const an = anDich(DS.kiemSoat()[id], 0); return { an, pt: ptDich(an) }; };
  const chu = (v, a, b, c) => (v >= CF.muc[0] ? a : v >= CF.muc[1] ? b : c);
  const loi = (an, pt, ks, coChu) => `An ninh: ${chu(an, 'yên', 'bất an', 'loạn')} · Đời sống: ${chu(pt, 'khấm khá', 'thường', 'tiêu điều')}` +
    (coChu ? ` · Nắm: ${ks >= CF.chac ? 'chắc' : ks >= CF.nguong ? 'lỏng' : 'chỉ còn tên'}` : '');
  DS.tom = id => {
    if (!d0(id)) return '';
    if (id === S.node) { const t = S.tgx, s = (t && t.ds && t.nut[id]) || null, k = DS.kiemSoat()[id], an = s ? s.an : anDich(k, 0); return loi(an, s ? s.pt : ptDich(an), k[1], SHU.chi(id)); }
    const g = S.tgx && S.tgx.tin[id]; if (!g) return '';
    const m = TH.idx() - g[0]; return `${m ? `Lần ghé trước (${m} tháng trước)` : 'Lần ghé trước'}: ${loi(g[1], g[2], g[3], SHU.chi(id))}`;
  };
  const tom0 = SHU.tom; SHU.tom = id => { const s = DS.tom(id); return tom0(id) + (s ? `<span class="m">${s}</span>` : ''); };
})();
