/* DD — bản thử "Đại Dực riêng" (the_gioi/106). Mặc định bật (chốt 2026-12-30: bản có bản đồ ô là bản chính); ?dd=0 về bản 7 nước, khi đó file này không đổi gì.
   Biến đổi dữ liệu NGAY LÚC NẠP (không chép data.js): gộp nút dân cư, thêm vùng thú, tính lại đường, gộp sự kiện, bỏ cấp Phàm Phu.
   Nạp: sau data_he.js, TRƯỚC demo.js; DD.sauTN() sau data_tai_nguyen_game.js; DD.sauVung() sau xem/data_vung.js. */
(function () {
  'use strict';
  const DD = window.DD = { on: !/[?&]dd=0(&|$)/.test(location.search), sauTN() {}, sauVung() {} };
  if (!DD.on) return;
  // ---------- cấu hình (số NPC: tạm) ----------
  const CF = DD.CF = {
    nacMin: 2,                                   // khởi đầu và thấp nhất: Ngoại Luyện – Luyện Bì (người dùng chốt 2026-12-04)
    giu: {                                       // id: [số NPC, ghi đè]
      NODE_01: [8], NODE_40: [6],                                                                // 2 thành (2.3, the_gioi/156 §3.10b: võ giả phần lớn ở nhà thế lực)
      NODE_02: [5, { loai: 'Trấn', tier: 'T3' }], 'PL-DR-T3-003': [5], 'PL-DR-T3-001': [5], 'PL-DR-T3-002': [4], 'PL-DR-T3-004': [4],   // 5 trấn
      'PL-DR-T4-003': [4], 'PL-DR-T4-004': [4], 'PL-DR-T4-023': [4], 'PL-DR-T4-028': [4],         // 4 làng: vào ván, mỗi làng khác nhường 1 người cho làng đầu của người chơi (DD.thonDau) → 3 và 6
      NODE_04: [12], NODE_05: [12], NODE_42: [11], NODE_43: [11], NODE_41: [10],                       // 4 sơn môn + 1 thế gia
      NODE_06: [5], NODE_07: [5], NODE_38: [5],                                                   // 3 hang ổ / hoang dã
      'VY-01': [0], 'VY-06': [0], 'VY-10': [0], 'VY-12': [0], 'VY-14': [0], 'VY-15': [0],         // 6 vùng thú sẵn có
    },
    // vùng săn đầu game (the_gioi/106 §3; loài bậc 0 + mọi số: tạm). noi = [nút nối, km]; vùng sâu giữ một loài bậc 1 sẵn có.
    vungSan: [
      { id: 'VY-DD1', ten: 'Rừng Giang Cốc', x: 50, y: 68, noi: [['PL-DR-T4-023', 60], ['PL-DR-T3-001', 120], ['NODE_43', 47]] },
      { id: 'VY-DD2', ten: 'Bãi Lau Nguyệt Lý', x: 66, y: 52, noi: [['PL-DR-T4-028', 60], ['PL-DR-T3-002', 110]] },
      { id: 'VY-DD3', ten: 'Đầm Hạnh Lộ', x: 39, y: 46, noi: [['PL-DR-T4-004', 60], ['NODE_42', 90]] },
      { id: 'VY-DD4', ten: 'Gò Nhạn Đài', x: 55, y: 43, noi: [['PL-DR-T4-003', 60], ['NODE_01', 200]] },
    ],
    // 4.1 (the_gioi/173): dời chỗ đứng trên bản đồ, CHỈ toạ độ; km, cạnh, thời gian, địa điểm giữ nguyên. Đổi bảng này thì chạy lại t257 rồi t297 (tools/anh). Tạm.
    doi: {
      'VY-01': [43.95, 33.67],                    // từ 43.7, 33: chỉ cách Khuyết Môn Tử Vong Cốc 27 km (2 ô), km ghi 60; dời 22 km về nam, vẫn hoang mạc
      'VY-DD3': [41.03, 45.33],                   // từ 39, 46: hai cạnh ghi 60 và 90 km nhưng cách 102 và 165 km; dời 64 km về đông trong cùng đầm lầy
      'VY-DD4': [54.37, 43.67],                   // từ 55, 43: hai cạnh ghi 60 và 200 km nhưng cách 111 và 258 km; dời 28 km về tây nam, mép gần làng nhất của cùng gò
    },
    nguonCanh: 'VY-14',                          // mượn bố cục địa điểm
    daThu: [                                     // dã thú thường (bậc 0): o = nơi gặp, hs = sức so với người cùng nấc, roi = [món, số chắc, thêm 50%]
      { ten: 'Sói Xám Rừng', nac: 2, o: ['vung_ngoai', 'diem_thu_thap'], hs: 0.88, roi: [['Nanh Sói Xám', 1, 0], ['Da Thú Rừng', 1, 1]] },
      { ten: 'Lợn Lòi', nac: 2, o: ['vung_ngoai', 'o_thu'], hs: 0.98, roi: [['Da Thú Rừng', 2, 0], ['Thịt thú rừng', 1, 1]] },
      { ten: 'Sói Đầu Đàn', nac: 3, o: ['o_thu'], hs: 0.92, roi: [['Nanh Sói Xám', 2, 1], ['Da Thú Rừng', 1, 1], ['Mật Sói Đầu Đàn', 1, 0]] },
    ],
    thuSau: 'Thiết Bì Hắc Hùng',                  // vùng sâu: loài bậc 1 (nấc 4), rơi nguyên liệu công thức sẵn có
    giaDaThu: { da_thu: 0.72, da_thu_quy: 2.88 },  // bán lại ≈ 12 / 48 bạc một món (dưới yêu thú bậc 1)
    // giá đầu game (the_gioi/106 §4, người dùng chọn 2026-12-04; số tạm)
    heYeuThu: { 1: 10, 2: 5, 3: 2.5 },            // nhân giá nguyên liệu yêu thú theo dải (mua và bán cùng nhân): bán ≈ 25 / 63 / 156
    nlMoi: [['Nanh Sói Xám', 'pho_thong'], ['Da Thú Rừng', 'pho_thong'], ['Thịt thú rừng', 'pho_thong'], ['Mật Sói Đầu Đàn', 'it_gap']],
    // công thức đồ dã thú (the_gioi/106 §4b, người dùng chọn nhóm A 2026-12-04; số tạm). Tư chất tối thiểu 5 = ai cũng vào nghề được; không bán sẵn ở tiệm.
    ctDaThu: [
      { id: 'CT-DD01', ten: 'Nanh Sói Tiêu', nghe: 'ren', loai: 'am_khi', nguyen_lieu_chinh: 'NL-DD01', nguyen_lieu_phu: ['NL-K003'], binh_khi: 'am_khi', nac_toi_thieu_dung: 1, he_so_sat_thuong: 0.8, trang_thai_xau: [{ trang_thai: 'nhiem_doc', xac_suat: 0.2, tang: 1 }], so_cai_moi_me: 5, tac_dung_base: 'ám khí tiêu hao đặt vào Slot, như Thiết Phi Tiêu' },
      { id: 'CT-DD02', ten: 'Cao Thịt Rừng', nghe: 'dan', loai: 'dan_ren', nguyen_lieu_chinh: 'NL-DD03', nguyen_lieu_phu: ['NL-D001'], so_vien_moi_me: 3, thay_cho: 'IT-DD01', tac_dung_base: 'hỗ trợ đột phá lên Ngoại Luyện nấc 2–4, bằng nửa thuốc ngâm thường' },
      { id: 'CT-DD03', ten: 'Mật Sói Hoàn', nghe: 'dan', loai: 'dan_hoi_hp', nguyen_lieu_chinh: 'NL-DD04', nguyen_lieu_phu: ['NL-D004'], so_vien_moi_me: 8, vao_o_ngoai_vat: true, tham_khao_pct_hp: 18, tac_dung_base: 'hồi 18% HP tối đa (×%màu); chỉ dùng được trong ô ngoại vật, tự dùng khi HP tụt' },
    ],
    vatDaThu: { id: 'IT-DD01', ten: 'Cao Thịt Rừng', loai: 'dan_ren', nac_tu: 2, nac_den: 4, do_hiem: 'pho_thong', tac_dung: 'cao nấu từ thịt thú, hỗ trợ đột phá (bằng nửa thuốc ngâm thường)', he: 0.5, khong_ban: true, noi_ban: [] },
    thitHe: 0.3,                                 // thịt thú rừng = IT-030 trong thiết kế (gộp 2026-12-04): ăn sống hỗ trợ đột phá yếu hơn cao nấu từ nó (tạm)
    bienNgoai: ['VY-01', 'VY-06', 'VY-10', 'VY-12'],   // vùng biên (không thuộc Đại Dực) vẫn giữ
    // hợp lý hoá địa điểm (người dùng chốt 2026-12-04: làng không có địa điểm lớn; triều đình chỉ có một, ở kinh thành, không chia phân đà)
    motCho: { 'C0-02': 'NODE_01' },                // thế lực chỉ có một nơi
    khongQuan: ['NODE_06', 'NODE_07', 'NODE_38'],  // hắc thị, trại cướp, cấm địa: không có cửa quan phủ
    lang: {                                       // làng: chỉ nơi nhỏ + thế lực của chính làng
      giu: ['quan_tro', 'nha_truong_thon', 'bai_ngoai', 'y_quan', 'diem_thu_thap', 'tiem_ren', 'lo_ren_nha', 'phuong_thi', 'bai_dat', 'nha_dan', 'ruong_vuon', 'mieu', 'vo_quan'],
      voDuong: /^dt:vo_duong/,                    // võ đường nhỏ giữ lại (chỗ học võ đầu game, 106 §4)
      ten: { phuong_thi: 'Chợ làng', quan_tro: 'Quán trọ', y_quan: 'Y quán' },
      nguoiTL: 2,                                 // số người của thế lực làng, còn lại là dân (tạm)
    },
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
  const NX = +((location.search.match(/[?&]nx=([\d.]+)/) || [])[1] || 1.58);   // nhân số NPC mỗi nút: mặc định 1.58 → ~200 NPC (mốc so sánh 2026-12-15); nx=1 → 129, nx=4 → 516
  const nut = Object.keys(CF.giu).map(id => Object.assign({}, goc[id], CF.giu[id][1] || {}, { so_npc: Math.round(CF.giu[id][0] * NX) }));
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
  // công thức + vật hỗ trợ đột phá từ đồ dã thú: nạp trước he/dot_pha.js, he/che_tac.js
  CF.ctDaThu.forEach(c => DATA_HE.cong_thuc.push(Object.assign({ dai: 1, nac_tu: 1, co_so_cap: 1, tu_chat_nghe_toi_thieu: 5, thoi_gian_gio: 2, khong_ban: true }, c)));
  DATA_HE.vat_pham_tien_trinh.push(CF.vatDaThu);
  DATA_HE.vat_pham_tien_trinh.filter(v => v.id === 'IT-030').forEach(v => v.he = CF.thitHe);
  DATA_HE.dieu_kien_dot_pha.filter(d => d.nac >= CF.vatDaThu.nac_tu && d.nac <= CF.vatDaThu.nac_den).forEach(d => d.vat_pham_ho_tro = (d.vat_pham_ho_tro || []).concat(CF.vatDaThu.id));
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
  // biên cụt (the_gioi/172 §3.7, bước 4.3): đường vốn dẫn sang nước khác, chưa mở trong bản này; chỉ để ghi chữ, không ai đi được
  const NUOC = { van_thuy: 'Vân Thủy', thiet_lan: 'Thiết Lân', sa_da: 'Sa Đà', tuyet_son: 'Tuyết Sơn', van_diep: 'Vạn Diệp', phu_hai: 'Phù Hải' };
  DD.cut = []; B.canh.forEach(e => [[e.a, e.b], [e.b, e.a]].forEach(([x, y]) => { const q = (goc[y] || {}).quoc_gia, a = trong(x) && M[x]; if (a && !trong(y) && NUOC[q] && !DD.cut.some(z => z.a === a && z.nuoc === q)) DD.cut.push({ a, nuoc: q, ten: NUOC[q] }); }));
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

  // ---------- hợp lý hoá địa điểm (the_gioi/106 §5) ----------
  // Làng bỏ văn phòng thế lực lớn, nha môn, trang viện, hang ổ; triều đình chỉ ở kinh thành; hang ổ không có cửa quan phủ.
  // Nơi bị bỏ mà sự kiện còn cần và không đâu khác có → dời sang trấn / thành gần nhất. Sự kiện của thế lực bị bỏ đi theo thế lực.
  (function () {
    const lonHon = nut.filter(n => ['T1', 'T2', 'T3'].includes(n.tier) && ['Thành Trì', 'Trấn'].includes(n.loai));
    const gan = (n, ds) => ds.filter(m => m !== n).sort((a, b) => cach(a, n) - cach(b, n))[0];
    const skCan = new Set(DATA.su_kien.map(e => e.dd_vao).filter(Boolean));
    const boTL = [], boDD = [], roi = [];         // [nút, mã thế lực] · [nút, mã địa điểm] · địa điểm bị gỡ
    nut.forEach(n => {
      const d = DATA.dia_diem[n.id]; if (!d || n.tier === 'VY') return;
      const lang = n.loai === 'Thôn', dp = n.the_luc.find(laDP);
      const boK = k => (CF.motCho[k] && CF.motCho[k] !== n.id) || (CF.khongQuan.includes(n.id) && (DATA.thu_the_luc[k] || {}).linh_vuc === 'quan_phu') || (lang && k !== dp);
      const bo = new Set(n.the_luc.filter(boK)); d.dia_diem.forEach(x => { if (x.id.startsWith('vp:') && boK(x.id.slice(3))) bo.add(x.id.slice(3)); });
      const boX = x => x.id.startsWith('vp:') ? bo.has(x.id.slice(3)) : lang ? !(CF.lang.giu.includes(x.id) || CF.lang.voDuong.test(x.id) || (dp && x.id.endsWith(dp)) || !/^dt:/.test(x.id)) : false;
      // văn phòng bị bỏ mà đang đứng thay một dịch vụ (dong_vai, vd y quán của Thôi Thị ở Thanh Lý) → trả về dịch vụ thường
      d.dia_diem.forEach(x => { const v = x.dong_vai; if (!v || !CF.lang.giu.includes(v) || !boX(x) || d.dia_diem.some(y => y.id === v)) return; (d.canh || []).forEach(c => { if (c.a === x.id) c.a = v; if (c.b === x.id) c.b = v; }); x.id = v; x.nhom = 'dv'; delete x.dong_vai; delete x.the_luc; delete x.npc; x.quyen_vao = 'cong_khai'; x.ten = CF.lang.ten[v] || x.ten.replace(/\s*\(.*\)$/, ''); });
      const go = d.dia_diem.filter(boX), ids = new Set(go.map(x => x.id));
      go.forEach(x => { roi.push([n, x]); boDD.push([n.id, x.id]); });
      d.dia_diem = d.dia_diem.filter(x => !ids.has(x.id));
      d.canh = (d.canh || []).filter(c => !ids.has(c.a) && !ids.has(c.b));
      bo.forEach(k => boTL.push([n.id, k])); n.the_luc = n.the_luc.filter(k => !bo.has(k));
      if (lang) {
        n.so_tl = CF.lang.nguoiTL;
        d.dia_diem.forEach(x => { if (CF.lang.ten[x.id]) x.ten = CF.lang.ten[x.id]; if (CF.lang.voDuong.test(x.id) && !(dp && x.id.endsWith(dp))) x.ten = 'Võ đường làng'; if (bo.has(x.the_luc)) delete x.the_luc; });
      }
    });
    const coDD = id => nut.find(n => DATA.dia_diem[n.id] && DATA.dia_diem[n.id].dia_diem.some(x => x.id === id));
    const them = (m, x) => { const d = DATA.dia_diem[m.id]; if (d.dia_diem.some(y => y.id === x.id)) return; const y = Object.assign({}, x); delete y.tab; delete y.o; delete y.chuyen_tu; delete y.khu; d.dia_diem.push(y); (d.canh = d.canh || []).push({ a: 'hub', b: y.id, gio: 0.5 }); };
    // nơi sự kiện còn cần: dời cả nhóm cùng chủ (vd Bộ Đầu) sang trấn gần nhất
    const nhomDoi = new Set(roi.filter(([, x]) => skCan.has(x.id) && !coDD(x.id)).map(([n]) => n.id));
    roi.forEach(([n, x]) => { if (!nhomDoi.has(n.id) || !/^dt:(bo_dau|than_bo|kho_ho_so|nha_lao)/.test(x.id) && !skCan.has(x.id)) return; if (!coDD(x.id)) them(gan(n, lonHon), x); });
    // thế lực không còn nơi nào: dời văn phòng sang trấn gần nhất nếu sự kiện còn nhắc tới
    const coTL = k => nut.filter(n => n.the_luc.includes(k));
    const doi = {};                               // "nút|thế lực" → nút nhận
    boTL.forEach(([id, k]) => {
      let ds = CF.motCho[k] ? [NM[CF.motCho[k]]] : coTL(k);
      if (!ds.length) { if (!DATA.su_kien.some(e => e.the_luc === k)) return; const m = gan(NM[id], lonHon); m.the_luc.push(k); const r = roi.find(([n, x]) => n.id === id && x.id === 'vp:' + k); if (r) them(m, r[1]); ds = [m]; }
      doi[id + '|' + k] = ds.sort((a, b) => cach(a, NM[id]) - cach(b, NM[id]))[0].id;
    });
    const daBo = new Set(boDD.map(p => p.join('|')));
    DATA.su_kien.forEach(e => {
      const k = e.the_luc, noi = i => {
        if (e.dd_vao && daBo.has(i + '|' + e.dd_vao)) { const m = coDD(e.dd_vao); if (m) return m.id; }
        return (k && doi[i + '|' + k]) || i;
      };
      const doiDs = a => [...new Set(a.map(noi))];
      const cu = (e.khu_demo || []).slice();
      if (e.khu_demo) e.khu_demo = doiDs(e.khu_demo);
      if (e.khu && e.khu.noi) e.khu.noi = doiDs(e.khu.noi);
      (e.buoc || []).forEach(b => { const v = b.vi_tri; if (v && v.nut && cu.includes(v.nut)) v.nut = noi(v.nut); });
    });
    thongKe.dia_diem_bo = boDD.length; thongKe.the_luc_bo = boTL.length;
  })();


  // bước 7a (the_gioi/162): nhãn môi trường thêm từ mặt nạ địa hình Đại Dực + điểm địa hình gần nút (dd/dia_hinh_dd.js, sinh bởi tools/anh/t257). Chỉ THÊM nhãn, không bỏ nhãn cũ. Tắt: ?dh=0
  const DH = DD.DH = window.DD_DIA_HINH;
  if (DH && !/[?&]dh=0(&|$)/.test(location.search)) nut.forEach(n => {
    const cu = n.moi_truong || [], t = (DH.them || {})[n.id];
    if (t) n.moi_truong = cu.concat(t.filter(x => !cu.includes(x)));
    if ((DH.diem || {})[n.id]) n.dia_hinh = DH.diem[n.id];
    if ((DH.song || {})[n.id]) n.song = DH.song[n.id];
  });
  // 3.7: thế lực nhỏ của Đại Dực có chức vụ rút gọn (mỗi cấp một chức, từ mẫu theo lĩnh vực; người đứng đầu gọi theo loại nơi)
  if (!/[?&]dau=0(&|$)/.test(location.search)) (() => {
    const H = window.DATA_HE || {}, mau = H.chuc_vu_mau || {}, GOI = [[/Quán/, 'Quán Chủ'], [/Đội/, 'Đội Trưởng'], [/Bang/, 'Bang Chủ'], [/Thị|Trang/, 'Gia Chủ']];
    new Set(nut.flatMap(n => n.the_luc || []).filter(laDP)).forEach(k => {
      const M_ = mau[(TL[k] || {}).linh_vuc]; if (!M_ || (H.chuc_vu_tl || {})[k]) return; const thay = new Set(), g = GOI.find(x => x[0].test(TL[k].ten));
      const L = M_.filter(x => x.cap !== 2 && !thay.has(x.cap) && thay.add(x.cap)).map(x => (x.cap === 1 && g ? Object.assign({}, x, { ten: g[1] }) : x));
      H.chuc_vu_tl[k] = L;   // không đặt DATA.chuc_vu: người thường của thế lực nhỏ vẫn là dân làng, làm ruộng như cũ
    });
  })();
  // 2.3 (the_gioi/156 §3.10b): ai thuộc thế lực nào ở mỗi nơi. Nhà thế lực (tl_goc.nha) phần lớn là người nhà; chỗ còn lại, và thành trấn, chia cho thế lực có mặt mà đang ít người nhất.
  (() => {
    const dem = {}, goc_ = (window.DATA_HE || {}).tl_goc || {}, nhaO = (k, id) => ((goc_[k] || {}).nha || []).includes(id);
    const PHAN = { 'Sơn Môn Võ Phái': 0.7, 'Lãnh Địa Thế Gia': 0.7, 'Căn Cứ Ngầm & Vùng Hoang Dã': 0.5 };   // phần người nhà (tạm)
    const hang = n => (PHAN[n.loai] ? 0 : n.loai === 'Trấn' ? 1 : 2);
    nut.filter(n => n.so_npc && n.the_luc.length && n.loai !== 'Thôn').sort((a, b) => hang(a) - hang(b)).forEach(n => {
      const so = n.so_npc - Math.floor(n.so_npc / 4), ten = k => (n.ten.indexOf((TL[k] || {}).ten) >= 0 ? 0 : 1);
      const chu = PHAN[n.loai] ? n.the_luc.filter(k => nhaO(k, n.id) || !ten(k)).sort((a, b) => ten(a) - ten(b)) : [], xep = [];
      const them = k => { xep.push(k); dem[k] = (dem[k] || 0) + 1; };
      if (chu.length) { const c = Math.round(so * PHAN[n.loai]); for (let i = 0; i < c; i++) them(chu[ten(chu[0]) === 0 && i % 4 !== 3 ? 0 : i % chu.length]); }
      while (xep.length < so) them(n.the_luc.filter(k => k !== chu[0]).concat(n.the_luc.length > 1 ? [] : n.the_luc).sort((a, b) => (dem[a] || 0) - (dem[b] || 0))[0]);
      n.xep_tl = xep;
    });
  })();
  // làng đầu của người chơi đủ người cho chặng đầu: mỗi làng khác có một nhà dời sang trước khi vào ván (start.js gọi)
  DD.thonDau = id => nut.filter(n => n.loai === 'Thôn' && n.id !== id).forEach(n => { const p = NPCS.filter(p => p.node === n.id && !p.vo && !p.k && !p.chet).pop(); if (p) p.node = id; });
  B.nut = nut.filter(n => n.tier !== 'VY').concat(nut.filter(n => n.tier === 'VY'));   // vùng thú đứng cuối (taoNpc)
  B.canh = canh;
  const DOI = {}; Object.keys(CF.doi).forEach(id => { const n = NM[id], [x, y] = CF.doi[id]; if (!n) return; DOI[id] = [x - n.x, y - n.y]; n.x = x; n.y = y; });   // sau khi đã tính km và gộp nút theo toạ độ cũ
  // 3.1 (the_gioi/172 B1): dải nền theo vùng, cạnh chạm dải biên (he/dai_nen.js đọc)
  const NEN = DATA_HE.dai_nen;
  Object.keys(NEN.lop).forEach(k => NEN.lop[k].nut.forEach(id => { if (NM[id]) { NM[id].dai = NEN.lop[k].dai.slice(); NM[id].lop = k; } }));
  canh.forEach(e => { if (NM[e.a].lop === 'bien' || NM[e.b].lop === 'bien') e.bien = true; });

  // ---------- bỏ cấp Phàm Phu: kĩ năng thấp nhất thuộc Luyện Bì ----------
  const kn = DATA_HE.ky_nang; (Array.isArray(kn) ? kn : Object.values(kn)).forEach(k => { if (k && k.nac_bat_dau < CF.nacMin) k.nac_bat_dau = CF.nacMin; });

  // ---------- dữ liệu nạp muộn ----------
  DD.sauTN = () => {
    if (!window.TN) return;
    const them = [], src = TN.diem.filter(d => d.n === CF.nguonCanh && d.id.startsWith('TN-' + CF.nguonCanh + '-')).map(d => Object.assign({}, d, { nl: d.nl.filter(([id]) => TN.nl[id].d <= 2) }));   // chỉ điểm gốc: món bậc ≥3 dời tới VY-14 (x14, 193) không nhân ra 4 vùng lõi;   // vùng săn: mượn điểm thu thập (bãi thú đổi sang đồ dã thú)
    CF.vungSan.forEach(v => src.forEach(d => them.push(Object.assign({}, d, { id: d.id + '@' + v.id, n: v.id, x: NM[v.id].x, y: NM[v.id].y, r: 3, nl: d.l === 'bai_thu' ? CF.nlMoi.map((t, i) => ['NL-DD0' + (i + 1), i < 3 ? 0.5 : 0.1]) : d.nl }))));
    CF.nlMoi.forEach(([ten, hiem], i) => { TN.nl['NL-DD0' + (i + 1)] = { t: ten, d: 1, h: hiem, e: 'moc', m: ['trang'], g: 'yeu_thu' }; });
    const con = TN.diem.filter(d => !goc[d.n] || M[d.n]); con.forEach(d => { const o = DOI[d.n]; if (o) { d.x += o[0]; d.y += o[1]; } if (M[d.n]) d.n = M[d.n]; });
    con.forEach(d => { const n = NM[NEN.doi_diem[d.id]]; if (n) { d.n = n.id; d.x = n.x; d.y = n.y; } });   // điểm dải 4 ở vùng lõi dời ra dải biên (3.1)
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
