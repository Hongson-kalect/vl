/* DD — bản thử "Đại Dực riêng" (the_gioi/106). Bật bằng ?dd=1; không bật thì file này không đổi gì.
   Biến đổi dữ liệu NGAY LÚC NẠP (không chép data.js): gộp nút dân cư, thêm vùng thú, tính lại đường, gộp sự kiện, bỏ cấp Phàm Phu.
   Nạp: sau data_he.js, TRƯỚC demo.js; DD.sauTN() sau data_tai_nguyen_game.js; DD.sauVung() sau xem/data_vung.js. */
(function () {
  'use strict';
  const DD = window.DD = { on: /[?&]dd=1(&|$)/.test(location.search), sauTN() {}, sauVung() {} };
  if (!DD.on) return;
  // ---------- cấu hình (số NPC: tạm) ----------
  const CF = DD.CF = {
    nacMin: 2,                                   // khởi đầu và thấp nhất: Ngoại Luyện – Luyện Bì (người dùng chốt 2026-12-04)
    giu: {                                       // id: [số NPC, ghi đè]
      NODE_01: [14], NODE_40: [10],                                                              // 2 thành
      NODE_02: [8, { loai: 'Trấn', tier: 'T3' }], 'PL-DR-T3-003': [8], 'PL-DR-T3-001': [8], 'PL-DR-T3-002': [8], 'PL-DR-T3-004': [8],   // 5 trấn
      'PL-DR-T4-003': [6], 'PL-DR-T4-004': [6], 'PL-DR-T4-023': [6], 'PL-DR-T4-028': [6],         // 4 làng
      NODE_04: [6], NODE_05: [6], NODE_42: [6], NODE_43: [6], NODE_41: [5],                       // 4 sơn môn + 1 thế gia
      NODE_06: [4], NODE_07: [4], NODE_38: [4],                                                   // 3 hang ổ / hoang dã
      'VY-01': [0], 'VY-06': [0], 'VY-10': [0], 'VY-12': [0], 'VY-14': [0], 'VY-15': [0],         // 6 vùng thú sẵn có
    },
    // vùng săn đầu game (the_gioi/106 §3; loài bậc 0 + mọi số: tạm). noi = [nút nối, km]; vùng sâu giữ một loài bậc 1 sẵn có.
    vungSan: [
      { id: 'VY-DD1', ten: 'Rừng Giang Cốc', x: 50, y: 68, noi: [['PL-DR-T4-023', 60], ['PL-DR-T3-001', 120], ['NODE_43', 47]] },
      { id: 'VY-DD2', ten: 'Bãi Lau Nguyệt Lý', x: 66, y: 52, noi: [['PL-DR-T4-028', 60], ['PL-DR-T3-002', 110]] },
      { id: 'VY-DD3', ten: 'Đầm Hạnh Lộ', x: 39, y: 46, noi: [['PL-DR-T4-004', 60], ['NODE_42', 90]] },
      { id: 'VY-DD4', ten: 'Gò Nhạn Đài', x: 55, y: 43, noi: [['PL-DR-T4-003', 60], ['NODE_01', 200]] },
    ],
    nguonCanh: 'VY-14',                          // mượn bố cục địa điểm
    daThu: [                                     // dã thú thường (bậc 0): o = nơi gặp, hs = sức so với người cùng nấc, roi = [món, số chắc, thêm 50%]
      { ten: 'Sói Xám Rừng', nac: 2, o: ['vung_ngoai', 'diem_thu_thap'], hs: 0.88, roi: [['Nanh Sói Xám', 1, 0], ['Da Thú Rừng', 1, 1]] },
      { ten: 'Lợn Lòi', nac: 2, o: ['vung_ngoai', 'o_thu'], hs: 0.98, roi: [['Da Thú Rừng', 2, 0], ['Thịt Thú Rừng', 1, 1]] },
      { ten: 'Sói Đầu Đàn', nac: 3, o: ['o_thu'], hs: 0.92, roi: [['Nanh Sói Xám', 2, 1], ['Da Thú Rừng', 1, 1], ['Mật Sói Đầu Đàn', 1, 0]] },
    ],
    thuSau: 'Thiết Bì Hắc Hùng',                  // vùng sâu: loài bậc 1 (nấc 4), rơi nguyên liệu công thức sẵn có
    giaDaThu: { da_thu: 0.72, da_thu_quy: 2.88 },  // bán lại ≈ 12 / 48 bạc một món (dưới yêu thú bậc 1)
    // giá đầu game (the_gioi/106 §4, người dùng chọn 2026-12-04; số tạm)
    viecHe: 0.5,                                  // việc vặt 40 → 20 bạc
    heYeuThu: { 1: 10, 2: 5, 3: 2.5 },            // nhân giá nguyên liệu yêu thú theo dải (mua và bán cùng nhân): bán ≈ 25 / 63 / 156
    nlMoi: [['Nanh Sói Xám', 'pho_thong'], ['Da Thú Rừng', 'pho_thong'], ['Thịt Thú Rừng', 'pho_thong'], ['Mật Sói Đầu Đàn', 'it_gap']],
    bienNgoai: ['VY-01', 'VY-06', 'VY-10', 'VY-12'],   // vùng biên (không thuộc Đại Dực) vẫn giữ
    // thành chia khu (the_gioi/106 §2). Nơi không kê tên vào khu cuối.
    khu: {
      NODE_01: [
        { id: 'phuong', ten: 'Phường thị', dd: ['phuong_thi', 'quan_tro', 'vp:C1-08', 'tiem_ren', 'tran_bao_cac', 'dt:tien_trang_lon'] },
        { id: 'quan', ten: 'Quan khu', dd: ['vp:C0-01', 'dt:noi_cac', 'dt:hoang_cung', 'dt:huyen_anh_ve_phu', 'dt:chieu_nguc'] },
        { id: 'vo', ten: 'Võ phường & phủ đệ', dd: ['vo_quan', 'cong_phap_cac', 'dau_truong', 'vp:C3-01', 'dt:thai_tu_phu', 'dt:vuong_phu'] },
        { id: 'ngoai', ten: 'Ngoại thành', dd: ['cong', 'bai_ngoai', 'tran_truyen_tong', 'nghia_dia', 'cho_den_an', 'dt:dia_dao_hoang_thanh', 'nha_dan'] },
      ],
    },
    // thế lực gắn vào dịch vụ: không còn cửa riêng trên phố, vào từ nơi chủ
    gan: { NODE_01: { 'vp:C1-05': 'phuong_thi', 'vp:C1-11': 'quan_tro', 'vp:C4-01': 'vp:C1-08', 'vp:C1-02': 'tiem_ren', 'vp:C3-04': 'dt:tien_trang_lon', 'vp:C0-02': 'dt:noi_cac', 'vp:C3-07': 'vo_quan' } },
    ngam: { NODE_01: ['vp:C1-03', 'vp:C1-04'] },   // thế lực ngầm: ẩn tới khi dò ra (Dò hỏi nơi kín)
    tenMoi: { NODE_01: { 'vp:C3-01': 'Phủ Dực Kinh Thôi Thị' } },
    boCanh: 1.15,                                // bỏ đường thẳng nếu đi vòng chỉ dài hơn ≤ 15%
    kmDonVi: 30,                                 // km mỗi đơn vị toạ độ cho đường mới
  };
  const B = DATA.ban_do, goc = Object.fromEntries(B.nut.map(n => [n.id, n]));
  const trong = id => goc[id] && (goc[id].quoc_gia === 'dai_duc' || CF.bienNgoai.includes(id));
  const DAN = ['Thành Trì', 'Trấn', 'Thôn'];
  const cach = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const dich = Object.keys(CF.giu).filter(i => DAN.includes(goc[i].loai));
  const M = DD.gop = {};                         // id gốc → id giữ (null = ngoài bản này)
  B.nut.forEach(n => { M[n.id] = CF.giu[n.id] ? n.id : !trong(n.id) ? null : dich.slice().sort((a, b) => cach(n, goc[a]) - cach(n, goc[b]))[0]; });
  const bi = B.nut.filter(n => M[n.id] && M[n.id] !== n.id);

  // ---------- thế lực: C* gộp hết; thế lực địa phương (DP-) mỗi nút tối đa 1, còn lại nhập vào nó ----------
  const TL = DATA.thu_the_luc, laDP = k => /^DP-/.test(k), FL = {};
  const nut = Object.keys(CF.giu).map(id => Object.assign({}, goc[id], CF.giu[id][1] || {}, { so_npc: CF.giu[id][0] }));
  const NM = Object.fromEntries(nut.map(n => [n.id, n]));
  nut.forEach(n => {
    const ds = bi.filter(m => M[m.id] === n.id);
    let dp = n.the_luc.find(laDP) || null; const c = new Set(n.the_luc.filter(k => !laDP(k)));
    ds.forEach(m => m.the_luc.forEach(k => { if (!laDP(k)) c.add(k); else if (!dp) dp = k; else if (k !== dp) FL[k] = dp; }));
    n.the_luc = (dp ? [dp] : []).concat([...c]); n.gop = ds.map(m => m.ten);
  });

  // ---------- địa điểm: nút nhận thêm văn phòng + nơi đặc thù của nút bị gộp ----------
  nut.forEach(n => {
    const d = DATA.dia_diem[n.id]; if (!d) return; const co = new Set(d.dia_diem.map(x => x.id));
    bi.filter(m => M[m.id] === n.id).forEach(m => ((DATA.dia_diem[m.id] || {}).dia_diem || []).forEach(x => {
      let id = x.id; if (!/^(vp:|dt:)/.test(id)) return;
      if (id.startsWith('vp:')) { const k = FL[id.slice(3)] || id.slice(3); id = 'vp:' + k; }
      if (co.has(id)) return; co.add(id);
      const y = Object.assign({}, x, { id }); delete y.tab; delete y.o; delete y.chuyen_tu;
      d.dia_diem.push(y); (d.canh = d.canh || []).push({ a: 'hub', b: id, gio: 0.5 });
    }));
    d.dia_diem.forEach(x => { if (x.chuyen_tu) { const t = M[x.chuyen_tu]; if (t && t !== n.id) x.chuyen_tu = t; else delete x.chuyen_tu; } });
  });

  // ---------- chia khu + sự hiện diện của thế lực ----------
  Object.keys(CF.khu).forEach(id => {
    const d = DATA.dia_diem[id], gan = CF.gan[id] || {}, an = CF.ngam[id] || [], ten = CF.tenMoi[id] || {}; d.khu = CF.khu[id].map(k => ({ id: k.id, ten: k.ten })); d.gan = gan;
    const khuCua = i => { const k = CF.khu[id].find(x => x.dd.includes(i)); return (k || CF.khu[id][CF.khu[id].length - 1]).id; };
    d.dia_diem.forEach(x => { if (ten[x.id]) x.ten = ten[x.id]; if (an.includes(x.id)) x.hien = 'an'; if (gan[x.id]) x.gan_vao = gan[x.id]; x.khu = khuCua(gan[x.id] || x.id); });
  });

  // ---------- vùng săn đầu game ----------
  const nguonSau = goc[CF.nguonCanh], gau = nguonSau.loai_thu.find(t => t.ten === CF.thuSau);
  CF.vungSan.forEach(v => {
    const loai = CF.daThu.map(t => Object.assign({ bac: 0, da: true, nguyen_lieu: t.roi.map(r => r[0]).join(', '), canh_bao: '' }, t)).concat([Object.assign({}, gau, { o: ['vung_sau'] })]);
    const n = { id: v.id, ten: v.ten, loai: 'Vùng yêu thú', x: v.x, y: v.y, r: 3, tang: '—', chu_nut: [], thu_linh: null, moi_truong: ['rừng', 'đồng bằng'], the_luc: [], tuong_tac: 'Rìa rừng quanh làng: dã thú thường; sâu trong rừng có hung thú.',
      tier: 'VY', vy: v.id, bac: 0, nac_khuyen_nghi: 2, loai_thu: loai, co_duyen: null, quoc_gia: 'dai_duc', loai_vung: 'trong_nuoc', san: true, so_npc: 0, gop: [] };
    nut.push(n); NM[v.id] = n;
    const d = JSON.parse(JSON.stringify(DATA.dia_diem[CF.nguonCanh])), ten = { o_thu: 'Hang sói', vung_sau: 'Rừng sâu (' + CF.thuSau + ')' };
    d.dia_diem.forEach(x => { if (ten[x.id]) x.ten = ten[x.id]; x.chuc_nang = { vung_ngoai: 'Rìa vùng: sói lẻ, lợn lòi; hái thuốc', diem_thu_thap: 'Thảo dược, thu nhặt phần rơi', o_thu: 'Hang đàn sói và lợn lòi, có con đầu đàn', vung_sau: 'Nơi hung thú bậc 1: quá sức người mới' }[x.id] || x.chuc_nang; });
    DATA.dia_diem[v.id] = d;
  });
  // sổ giá (kinh_te, sinh_hoat) tra theo DATA.nguyen_lieu: đồ dã thú để nhóm riêng (giá phổ thông, không lẫn vào rơi ngẫu nhiên); món ít gặp vào yeu_thu|1
  DATA.nguyen_lieu['da_thu|1'] = CF.nlMoi.filter(t => t[1] === 'pho_thong').map(t => t[0]);
  DATA.nguyen_lieu['da_thu_quy|1'] = CF.nlMoi.filter(t => t[1] !== 'pho_thong').map(t => t[0]);
  Object.assign(DATA_HE.gia.HE_SO, CF.giaDaThu);   // hệ số giá riêng (xem san.js)
  CF.nlMoi.forEach(([ten, hiem], i) => DATA_HE.nguyen_lieu.push({ id: 'NL-DD0' + (i + 1), ten, nhom: 'yeu_thu', dai: 1, nac_tu: 1, nac_den: 4, nguyen_to: 'moc', do_hiem: hiem, mau_co_the_co: ['trang'], moi_truong: [], dung_cho: [], noi_ban: [], ban_tu_dia_tang: 'T4' }));

  // ---------- đường: giữ khoảng cách gốc (đường ngắn nhất trên bản đồ cũ), bỏ đường thừa ----------
  const adjG = {}; B.canh.forEach(e => { if (!trong(e.a) || !trong(e.b)) return; (adjG[e.a] = adjG[e.a] || []).push([e.b, e.km]); (adjG[e.b] = adjG[e.b] || []).push([e.a, e.km]); });
  const dij = (adj, a, b, bo) => {
    const d = { [a]: 0 }, xong = new Set();
    for (;;) {
      let u = null; for (const k in d) if (!xong.has(k) && (u === null || d[k] < d[u])) u = k;
      if (u === null) return Infinity; if (u === b) return d[u]; xong.add(u);
      (adj[u] || []).forEach(([v, km]) => { if (bo && ((u === bo.a && v === bo.b) || (u === bo.b && v === bo.a))) return; if (d[v] === undefined || d[u] + km < d[v]) d[v] = d[u] + km; });
    }
  };
  const cap = {};
  B.canh.forEach(e => { const a = trong(e.a) && M[e.a], b = trong(e.b) && M[e.b]; if (!a || !b || a === b) return; const k = [a, b].sort().join('|'); if (!cap[k]) cap[k] = { a, b, km: Math.round(dij(adjG, a, b)) }; });
  let canh = Object.values(cap).sort((x, y) => y.km - x.km);
  const adjC = ds => { const r = {}; ds.forEach(e => { (r[e.a] = r[e.a] || []).push([e.b, e.km]); (r[e.b] = r[e.b] || []).push([e.a, e.km]); }); return r; };
  canh.slice().forEach(e => { if (dij(adjC(canh), e.a, e.b, e) <= e.km * CF.boCanh) canh = canh.filter(x => x !== e); });
  CF.vungSan.forEach(v => v.noi.forEach(([id, km]) => canh.push({ a: v.id, b: id, km })));
  // nút còn rời (nếu có): nối vào nút gần nhất đã liên thông
  for (;;) {
    const A = adjC(canh), thay = new Set(['NODE_01']), q = ['NODE_01'];
    while (q.length) (A[q.pop()] || []).forEach(([v]) => { if (!thay.has(v)) { thay.add(v); q.push(v); } });
    const roi = nut.find(n => !thay.has(n.id)); if (!roi) break;
    const g = nut.filter(n => thay.has(n.id)).sort((a, b) => cach(a, roi) - cach(b, roi))[0];
    canh.push({ a: roi.id, b: g.id, km: Math.max(40, Math.round(cach(g, roi) * CF.kmDonVi)) });
  }

  // ---------- sự kiện ----------
  const tenCu = {};                              // tên nút / thế lực bị gộp → tên mới
  bi.forEach(m => { tenCu[m.id] = [[m.ten, goc[M[m.id]].ten]]; });
  const thayChu = (e, ds) => { if (!ds.length) return e; let s = JSON.stringify(e); ds.forEach(([a, b]) => { s = s.split(a).join(b); }); return JSON.parse(s); };
  const thongKe = DD.thongKe = { su_kien_goc: DATA.su_kien.length, nuoc_khac: 0, trung: 0 };
  let sk = [];
  DATA.su_kien.forEach(e0 => {
    if (e0.quoc_gia && e0.quoc_gia !== 'dai_duc') { thongKe.nuoc_khac++; return; }
    const lien = [].concat(e0.khu_demo || [], (e0.khu && e0.khu.noi) || [], (e0.buoc || []).map(b => b.vi_tri && b.vi_tri.nut).filter(Boolean));
    if (lien.some(i => goc[i] && !M[i]) && !(e0.khu_demo || (e0.khu && e0.khu.noi) || []).some(i => M[i])) { thongKe.nuoc_khac++; return; }
    const ds = []; lien.forEach(i => (tenCu[i] || []).forEach(p => ds.push(p)));
    Object.keys(FL).forEach(k => { if (JSON.stringify(e0).includes('"' + k + '"') || JSON.stringify(e0).includes('vp:' + k)) { if (TL[k] && TL[FL[k]]) ds.push([TL[k].ten, TL[FL[k]].ten]); ds.push(['"' + k + '"', '"' + FL[k] + '"'], ['vp:' + k, 'vp:' + FL[k]]); } });
    // thay mã trong chuỗi JSON: tên trước, mã sau
    let s = JSON.stringify(e0); ds.forEach(([a, b]) => { s = s.split(a).join(b); }); const e = ds.length ? JSON.parse(s) : e0;
    const doi = a => [...new Set(a.map(i => goc[i] ? M[i] : i).filter(Boolean))];
    if (e.khu_demo) { const goc0 = e.khu_demo; e.khu_demo = doi(e.khu_demo); if (!e.khu_demo.length) { thongKe.nuoc_khac++; return; } e._rieng = goc0.some(i => e.khu_demo.includes(i)); }
    if (e.khu && e.khu.noi) e.khu.noi = doi(e.khu.noi);
    (e.buoc || []).forEach(b => { if (b.vi_tri && b.vi_tri.nut && goc[b.vi_tri.nut]) b.vi_tri.nut = M[b.vi_tri.nut] || (e.khu_demo || ['NODE_01'])[0]; });
    if (e.nac && e.nac[0] < CF.nacMin) e.nac = [CF.nacMin, Math.max(CF.nacMin, e.nac[1])];
    sk.push(e);
  });
  // gộp sự kiện địa phương cùng mẫu tại cùng nút: giữ bản gốc của chính nút đó nếu có
  const nhom = {};
  sk.forEach(e => { if (!/^LC-/.test(e.mau || '') || !e.khu_demo) return; const k = e.mau + '|' + e.khu_demo[0]; if (!nhom[k] || (e._rieng && !nhom[k]._rieng)) nhom[k] = e; });
  sk = sk.filter(e => { if (!/^LC-/.test(e.mau || '') || !e.khu_demo) return true; const giu = nhom[e.mau + '|' + e.khu_demo[0]] === e; if (!giu) thongKe.trung++; return giu; });
  sk.forEach(e => delete e._rieng); thongKe.con = sk.length;
  DATA.su_kien = sk;
  Object.keys(DATA.dia_diem).forEach(i => { if (goc[i] && !NM[i]) delete DATA.dia_diem[i]; });
  B.nut = nut.filter(n => n.tier !== 'VY').concat(nut.filter(n => n.tier === 'VY'));   // vùng thú đứng cuối (taoNpc)
  B.canh = canh;

  // ---------- bỏ cấp Phàm Phu: kĩ năng thấp nhất thuộc Luyện Bì ----------
  const kn = DATA_HE.ky_nang; (Array.isArray(kn) ? kn : Object.values(kn)).forEach(k => { if (k && k.nac_bat_dau < CF.nacMin) k.nac_bat_dau = CF.nacMin; });

  // ---------- dữ liệu nạp muộn ----------
  DD.sauTN = () => {
    if (!window.TN) return;
    const them = [], src = TN.diem.filter(d => d.n === CF.nguonCanh);   // vùng săn: mượn điểm thu thập (bãi thú đổi sang đồ dã thú)
    CF.vungSan.forEach(v => src.forEach(d => them.push(Object.assign({}, d, { id: d.id + '@' + v.id, n: v.id, x: v.x, y: v.y, r: 3, nl: d.l === 'bai_thu' ? CF.nlMoi.map((t, i) => ['NL-DD0' + (i + 1), i < 3 ? 0.5 : 0.1]) : d.nl }))));
    CF.nlMoi.forEach(([ten, hiem], i) => { TN.nl['NL-DD0' + (i + 1)] = { t: ten, d: 1, h: hiem, e: 'moc', m: ['trang'], g: 'yeu_thu' }; });
    const con = TN.diem.filter(d => !goc[d.n] || M[d.n]); con.forEach(d => { if (M[d.n]) d.n = M[d.n]; });
    TN.diem.length = 0; TN.diem.push(...con, ...them);
    const dd = TN.dd.filter(d => !goc[d.n] || M[d.n] === d.n); TN.dd.length = 0; TN.dd.push(...dd);
  };
  DD.sauVung = () => {
    if (!window.VUNG) return; const V = window.VUNG, co = new Set(B.nut.map(n => n.id)), nv = {};
    V.vung.forEach(r => { r.nut = r.nut.filter(i => co.has(i)); r.nut.forEach(i => { nv[i] = r.id; }); });
    CF.vungSan.forEach(v => { const g = B.nut.filter(n => nv[n.id] && n.id !== v.id).sort((a, b) => cach(a, v) - cach(b, v))[0]; if (!g) return; nv[v.id] = nv[g.id]; V.vung.find(r => r.id === nv[g.id]).nut.push(v.id); });
    V.vung = V.vung.filter(r => r.nut.length); V.nut_vung = nv;
  };
})();
