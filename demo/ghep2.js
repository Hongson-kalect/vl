/* Bộ ghép chân dung mới: lớp See-through nét truyện tranh (demo/chan_dung2, xuất bằng tools/anh/t315). Thay ghep.js ở phần VẼ; `?cd=cu` về bộ cũ.
   Chọn lớp cố định theo người (id + hạt ván), không ghi vào bản lưu; giới, tuổi, chức vụ lấy như cũ (npc_cd.js).
   Lớp mới chỉ có một tông da: nhuộm riêng lớp mặt làm lệch màu mũi, miệng, tay, nên chưa dùng lựa chọn tông da.
   Ghep2.chon(p) -> bộ mã lớp · Ghep2.ve(p, 'bust'|'full'|'toan') -> Promise<canvas> */
(function () {
  const CD = window.CD2; if (!CD || !window.NpcCD || /[?&]cd=cu/.test(location.search)) return;
  const W = 822, H = 720, CAP_KEP = 0.15;                 // khung lớp; giới hạn co tóc theo cỡ đầu (chung.py)
  const DUONG = 196;                                       // trên dòng này đầu trọc bị kẹp theo người cho tóc
  const THU = ['toc_sau', 'trang_phuc', 'toc_ben', 'khuon_mat', 'mui', 'mieng', 'mat', 'may', 'toc_truoc'];
  const TP = {                                             // chức vụ (cv_role) -> thân phận trang phục; tạm
    hoa_thuong: 'tang_nhan', ni_co: 'tang_nhan', tho_thu_cong: 'thu_cong', tho_may: 'thu_cong', y_su: 'y_gia', ky_nhan: 'giang_ho vo_danh', sat_thu: 'sat_thu',
    quan_vo: 'quan_nhan vo_nhan', binh_linh: 'quan_nhan vo_nhan', tuong_quan: 'quan_nhan vo_nhan', thi_ve: 'quan_nhan vo_nhan', cam_y_ve: 'quan_nhan sat_thu vo_nhan',
    thuong_nhan: 'thuong_nhan', chu_quan: 'thuong_nhan', phu_ho: 'phu_quy', quan_van: 'quan_lai nho_si', quan_lai: 'quan_lai', thai_giam: 'quan_lai', hoang_toc: 'hoang_toc phu_quy',
    giao_do: 'ma_dao', tieu_su: 'vo_nhan giang_ho', vo_si: 'vo_nhan', hiep_khach: 'giang_ho lang_nhan', do_de: 'vo_nhan', bo_toc: 'tho_san', du_muc: 'tho_san', tho_san: 'tho_san',
    dao_si: 'dao_si', son_tac: 'son_tac', dau_muc: 'son_tac', tay_sai: 'son_tac lang_nhan', bang_chu: 'giang_ho vo_nhan', ho_phap: 'vo_nhan giang_ho', doc_su: 'doc_su nho_si',
    thuy_tac: 'hai_tac', thuy_thu: 'thuyen_nhan', ngu_dan: 'thuyen_nhan binh_dan', thu_sinh: 'nho_si', phu: 'binh_dan', dan_thuong: 'binh_dan', tieu_nhi: 'binh_dan', bang_chung: 'khat_cai lang_nhan', khat_cai: 'khat_cai'
  };
  const HOI = /hòa thượng|tăng|sa di|hành giả|phương trượng|trụ trì|ni cô|ni sư|sư thái|sư cô|thủ tọa|hoạt phật/i;
  const NI = 'tn28';                                       // mũ ni trùm kín: ni cô đội, sư nam để đầu trọc
  const HERO = { nam: 'nm05', nu: 'tn12' };
  // áo hỏng (soát 2026-12-30): thiếu nửa thân dưới, hai mẫu còn là áo thun hiện đại. Lọc ở đây để t315 xuất lại cũng không quay về
  const HONG = ['tn06', 'tn14', 'tn25']; ['nam', 'nu'].forEach(g => { CD[g].ao = CD[g].ao.filter(k => !HONG.includes(k)); });
  function chon(p) {
    const r = NpcCD.mkRng(NpcCD.strHash(p.id) ^ Math.imul((p.coDinh ? 1 : window.NPC_SEED || 1) + (p.cdSeed || 0) * 7919, 2246822519));
    if (!p.gioi) NpcCD.gan(p);
    const g = p.gioi === 'nu' ? 'nu' : 'nam', L = CD[g], mot = a => a[Math.floor(r() * a.length)], cv = p.cv || '', role = NpcCD.roleOf(cv);
    const la = String(p.id) === 'nv' || String(p.id) === 'xnv' || p.hero;
    if (la && !p.cdSeed) { const m = HERO[g]; return { g, ao: m, toc: m, mat: m, eyes: m, may: m, mui: m, mieng: m, ct: [] }; }
    const hoi = HOI.test(cv) || role === 'hoa_thuong' || role === 'ni_co';       // tăng ni: tăng bào, không râu, không khuyên
    const can = (la ? 'binh_dan vo_nhan thu_cong' : hoi ? 'tang_nhan' : TP[role] || 'binh_dan').split(' ');
    // người già, người đứng đầu: ảnh nguyên (chốt 2026-12-05), không ghép lớp
    const gia = p.tuoi === 'lao', dau = !la && /^(bang_chu|quan_van|tuong_quan)$/.test(role);
    // người trẻ: một ảnh liền khối, không ghép lớp (chốt 2026-12-30, chan_dung2/lien); ?cd=ghep để xem lại bộ ghép
    // nhân vật chính cũng dùng ảnh liền khối (2026-12-30): «Đổi diện mạo» đi lần lượt hết các ảnh cùng giới, áo dân thường / thợ đứng trước
    if (p.id === 'hero' && !/[?&]cd=ghep/.test(location.search) && window.LIEN && window.LIEN[g]) { const N = window.LIEN[g], hop = k => N[k].tp.some(t => t === 'binh_dan' || t === 'thu_cong'), ds = Object.keys(N).sort((x, y) => hop(y) - hop(x) || (x < y ? -1 : 1)); return { g, lien: ds[(p.cdSeed || 0) % ds.length], ct: [] }; }
    const LI = !la && p.id !== 'hero' && !gia && !dau && !/[?&]cd=ghep/.test(location.search) && window.LIEN && window.LIEN[g];
    if (LI) {
      const hopLI = t => Object.keys(LI).filter(k => LI[k].tp.some(x => t.includes(x)));
      let ds = hopLI(can); if (!ds.length) ds = hopLI(['binh_dan']);
      if (ds.length) return { g, lien: mot(ds), ct: [] };
    }
    if (gia || dau) {
      const NG = L.nguyen || {}, hop = k => (!hoi && NG[k].vai.includes(role)) || NG[k].tp.some(t => can.includes(t)), tuoi = k => gia ? NG[k].tuoi === 'lao' : NG[k].tuoi !== 'tre';
      let ds = Object.keys(NG).filter(k => tuoi(k) && hop(k));
      if (!ds.length && gia) ds = Object.keys(NG).filter(k => tuoi(k) && NG[k].tp.includes('binh_dan'));      // không có ảnh đúng vai thì dùng người già thường dân
      if (ds.length) return { g, nguyen: mot(ds), ct: [] };
    }
    let ao = L.ao.filter(k => (L.tp[k] || []).some(t => can.includes(t))); if (!ao.length) ao = L.ao.filter(k => (L.tp[k] || []).includes('binh_dan'));
    const s = { g, ao: mot(ao), toc: hoi ? (g === 'nu' && L.toc.includes(NI) ? NI : null) : mot(L.toc.filter(k => !(L.tt || {})[k] || L.tt[k].some(t => can.includes(t)))), mat: mot(L.mat), eyes: mot(L.mat), may: mot(L.mat), mui: mot(L.mat), mieng: mot(L.mat), ct: [] };
    const co = k => L.ct.includes(k), them = k => co(k) && s.ct.push(k);
    if (g === 'nam') {
      if (p.tuoi === 'lao') them('rau_bac'); else if (!hoi && r() < 0.3) them(mot(['rau_ria', 'rau_lom_chom', 'rau_quai', 'rau_hoa_ram', 'rau_ba_chom']));
      if (/son_tac|sat_thu|giao_do|vo_si|quan_vo|tay_sai|dau_muc/.test(role) && r() < 0.3) them(mot(['seo_ma', 'seo_may', 'seo_mui']));
    } else if (!hoi && r() < 0.35) them(mot(['tai_ngoc', 'tai_trai', 'tai_tua', 'tai_vang']));
    return s;
  }
  const anh = new Map();
  const tai = p => { if (!anh.has(p)) anh.set(p, new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = 'chan_dung2/' + p + '.webp'; })); return anh.get(p); };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const co = (x, im, k) => x.drawImage(im, (W / 2) * (1 - k), 0, W * k, H);          // co ngang quanh trục mặt
  async function ghep(s) {
    if (s.nguyen) return vien(await tai(`${s.g}/nguyen/${s.nguyen}`));
    const L = CD[s.g], ma = { trang_phuc: s.ao, toc_sau: s.toc, toc_ben: s.toc, toc_truoc: s.toc, khuon_mat: s.mat, mat: s.eyes, may: s.may, mui: s.mui, mieng: s.mieng };
    const k = s.toc ? Math.max(1 - CAP_KEP, Math.min(1 + CAP_KEP, L.dau[s.mat] / L.dau[s.toc])) : 1;
    const lop = await Promise.all(THU.map(p => ma[p] ? tai(`${s.g}/${p}/${ma[p]}`) : null)), ct = await Promise.all(s.ct.map(c => tai(`${s.g}/chi_tiet/${c}`)));
    const trum = s.toc && s.toc !== s.mat ? await tai(`${s.g}/khuon_mat/${s.toc}`) : null;
    const c = mk(W, H), x = c.getContext('2d');
    THU.forEach((p, i) => {
      if (p === 'toc_truoc') ct.forEach(a => a && x.drawImage(a, 0, 0, W, H));
      let im = lop[i]; if (!im) return;
      if (p === 'khuon_mat' && trum) {                        // đầu trọc kẹp theo người cho tóc (phần trên đầu)
        const m = mk(W, H), y = m.getContext('2d'), n = mk(W, H), z = n.getContext('2d'); y.drawImage(im, 0, 0, W, H);
        co(z, trum, k); z.clearRect(0, DUONG, W, H - DUONG); z.fillRect(0, DUONG, W, H - DUONG); y.globalCompositeOperation = 'destination-in'; y.drawImage(n, 0, 0); im = m;
      }
      if (p.startsWith('toc')) co(x, im, k); else x.drawImage(im, 0, 0, W, H);
    });
    return vien(c);
  }
  // một nét mực quanh người (t313.vien)
  function vien(c) {
    const bong = mk(W, H), b = bong.getContext('2d'); b.drawImage(c, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = '#1d1610'; b.fillRect(0, 0, W, H);
    const ra = mk(W, H), o = ra.getContext('2d'); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(d => o.drawImage(bong, d[0], d[1])); o.drawImage(c, 0, 0);
    return ra;
  }
  const LE = 147;   // lề thêm hai bên cho vai áo (t315)
  const KHUNG = { bust: [LE + 88, 40, 352, 470, 210], full: [LE, 0, 528, H, 396], than: [0, 0, W, H, 480] };      // x, y, rộng, cao, bề rộng xuất
  // cả người (đầu tới gối): phần dưới lấy từ ảnh gốc (chan_dung2/<giới>/duoi, t318), lớp ghép từ ngực đè lên
  const Y_DUOI = 660, CAO_TOAN = 1098;   // mọi ảnh cả người cao bằng nhau (mức của ảnh ngắn nhất): khung co ảnh cho vừa nên cao thấp lệch là người to nhỏ lệch
  async function toan(s, goc) {
    const d = await tai(`${s.g}/duoi/${s.nguyen || s.ao}`), c = mk(W, d ? CAO_TOAN : H), g = c.getContext('2d');
    if (d) g.drawImage(d, 0, Y_DUOI);
    g.drawImage(goc, 0, 0);
    return c;
  }
  // ảnh liền khối: khung 822×1098 cả người; cắt chân dung theo vị trí đầu ghi trong d.js
  const BO_CHAN = 0.085;   // phần dưới bỏ đi (bàn chân), theo tỉ lệ người
  async function veLien(s, kieu) {
    const im = await tai(`lien/${s.g}/${s.lien}`), [cx, my, fw] = window.LIEN[s.g][s.lien].dau;
    const tren = Math.max(0, my - fw * 1.3), chan = CAO_TOAN - 8 - (CAO_TOAN - 8 - tren) * BO_CHAN, cao = chan - tren;
    const khung = (w0, x, y, w, h) => { const c = mk(w0, Math.round(w0 * h / w)), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; if (im) g.drawImage(im, x, y, w, h, 0, 0, c.width, c.height); return c; };
    if (kieu === 'bust' || kieu === 'than' || !KHUNG[kieu] && kieu !== 'toan')return khung(KHUNG.bust[4], cx - fw * 1.3, tren, fw * 2.6, fw * 2.6 * KHUNG.bust[3] / KHUNG.bust[2]);   // danh sách: từ ngực
    // giao tiếp, menu nhân vật: từ đầu tới trên cổ chân
    const [w0, ty] = kieu === 'toan' ? [W, W / CAO_TOAN] : [KHUNG[kieu][4], KHUNG[kieu][2] / KHUNG[kieu][3]];
    const w = cao * ty; return khung(w0, cx - w / 2, tren, w, cao);
  }
  async function ve(p, kieu) {
    const s = chon(p); if (s.lien) return veLien(s, kieu);
    const goc = await ghep(s);
    if (kieu === 'toan') return toan(s, goc);
    const [x, y, w, h, ra] = KHUNG[kieu] || KHUNG.bust;
    const c = mk(ra, Math.round(ra * h / w)), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(goc, x, y, w, h, 0, 0, c.width, c.height); return c;
  }
  document.head.insertAdjacentHTML('beforeend', '<style>[data-da]{display:none!important}</style>');   // nút tông da của màn đầu: bộ mới chưa có
  window.Ghep2 = { chon, ve };
})();
