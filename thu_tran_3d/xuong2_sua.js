// Công cụ kéo xương cho xuong2.html: kéo chấm để đặt tư thế từng mốc, lưu trong trình duyệt, tải ra JSON.
// Nút "Lưu" ghi vào <thư mục nhân vật>/dong_tac.json (qua tools/thu/may_chu.py); xuong2_dong.js tự nạp đè nên mọi trang dùng chung.
const SUA = (() => {
  const KHO = window.CH ? 'xuong2n_dong2' : 'xuong2_dong';     // bản nháp chưa lưu (đổi tên khoá: nháp cũ không hợp với chân mới)
  const sao = o => JSON.parse(JSON.stringify(o));
  const { DONG: GOC_DONG, DUNG: GOC_DUNG, THE: GOC_THE } = JSON.parse(GOC_CODE);
  const DANG = { tho: ['Dáng đứng', DUNG, GOC_DUNG], thu: ['Dáng thủ', THE, GOC_THE] };
  let theoViTri = true;                                      // xem thử có áp vị trí (gx) hay đứng tại chỗ
  let luc = null;                                            // đang xem tại giây này (tua / chạy); null = đang sửa mốc i
  let bat = false, ten = 'chem', i = 1, keo = null, chay = false, lich = [], doi = { DONG: {} }, nen;

  // ---------- lưu / nạp
  function apDung(d) {
    if (!d) return;
    if (d.DUNG) { Object.assign(DUNG, d.DUNG); doi.DUNG = d.DUNG; }
    if (d.THE) { Object.assign(THE, d.THE); doi.THE = d.THE; }
    if (d.THICH) doi.THICH = sao(d.THICH);
    for (const k in d.DONG || {}) { DONG[k] = sao(d.DONG[k]); doi.DONG[k] = DONG[k]; }
  }
  function luu(chiNhan) {
    if (!chiNhan && !DANG[ten] && DONG[ten]) DONG[ten].sua = DONG[ten].chinh_tay = true;      // chinh_tay: bộ sinh (bo/sinh_*.js) không được đè
    if (ten === 'tho') doi.DUNG = { ...DUNG };
    else if (ten === 'thu') doi.THE = { ...THE };
    else if (DONG[ten]) doi.DONG[ten] = DONG[ten];
    for (const k of theoGoc()) doi.DONG[k] = DONG[k];
    localStorage.setItem(KHO, JSON.stringify(doi));
    bao('đã lưu trong trình duyệt');
  }
  const coLienKet = D => D.k.some(m => m[3] && m[3].ref);
  // lịch hoàn tác: động tác đang sửa + mọi động tác có bản sao (sửa bản chính là đổi nhiều nơi)
  const chup = () => JSON.stringify({ A: DANG[ten] ? DANG[ten][1] : DONG[ten], T: thich(), K: Object.fromEntries(Object.entries(DONG).filter(([k, D]) => k !== ten && coLienKet(D))) });
  const nho = () => { lich.push([ten, chup()]); if (lich.length > 80) lich.shift(); };
  function hoanTac() {
    const x = lich.pop(); if (!x) return;
    ten = x[0];
    const c = JSON.parse(x[1]);
    if (DANG[ten]) Object.assign(DANG[ten][1], c.A); else DONG[ten] = c.A;
    for (const k in c.K) { DONG[k] = c.K[k]; doi.DONG[k] = DONG[k]; }
    doi.THICH = c.T;
    i = Math.min(i, soMoc() - 1); luu(); bang_();
  }

  // ---------- chọn xương: lọc hiển thị + đổi lớp
  let chonXuong = null, chiLienQuan = true;
  const NHOM_VE = ['than', 'tay_kiem', 'tay_kia', 'tay_kiem', 'cg', 'cx'];                  // theo thứ tự đẩy vào xuongVe
  const nhom = t => !t ? null : t.startsWith('tay kiếm') || t === 'mũi kiếm' ? 'tay_kiem' : t.startsWith('tay kia') ? 'tay_kia'
    : t.startsWith('chân đỏ') ? 'cg' : t.startsWith('chân xanh') ? 'cx' : t.endsWith('cả người') ? 'nguoi' : 'than';
  const LOP_CHAN = [['', 'mặc định'], ['ngang', 'nhìn ngang'], ['truoc', 'thấy mũi (C)'], ['sau', 'thấy gót (B)']];
  const oLop = () => {                                              // [khoá, nhãn, lựa chọn] của xương đang chọn
    const g = nhom(chonXuong);
    return g === 'cg' ? ['chan_sau', 'Chân đỏ', LOP_CHAN] : g === 'cx' ? ['chan_truoc', 'Chân xanh', LOP_CHAN]
      : g === 'tay_kia' ? ['tay', 'Bàn tay không kiếm', [['', 'mặc định'], ['nam', 'nắm'], ['mo', 'xoè']]]
        : chonXuong === 'đầu' ? ['dau', 'Đầu', [['', 'nhìn ngang'], ['truoc', 'chính diện'], ['sau', 'quay lưng']]] : null;
  };
  const lopMoc = n => DANG[ten] ? {} : DONG[ten].k[n][3] || {};
  function datLop(khoa_, v) {
    nho(); const k = DONG[ten].k, l = { ...lopMoc(i) };
    if (v) l[khoa_] = v; else delete l[khoa_];
    for (const j of DONG[ten].lap && (i === 0 || i === k.length - 1) ? [0, k.length - 1] : [i]) {
      const m = k[j], cu = m[3] || {};
      m.length = 4; m[2] = m[2] || 'thang'; m[3] = { ...thuan(l), ...(cu.id ? { id: cu.id } : {}), ...(cu.ref ? { goc: cu.ref } : cu.goc ? { goc: cu.goc } : {}) };
    }
    luu(); bang_();
  }
  function hangLop() {                                              // hàng luôn có mặt để sân không bị đẩy lên xuống
    const loc = el('input', { type: 'checkbox', checked: chiLienQuan }); loc.onchange = () => { chiLienQuan = loc.checked; };
    const o = oLop(), muc = [el('label', {}, loc, ' chỉ hiện xương đang chọn'), el('b', { textContent: chonXuong ? 'Chọn: ' + chonXuong : 'Bấm một chấm để chọn xương' })];
    if (o && !DANG[ten]) muc.push(el('span', { textContent: '· ' + o[1] + ' từ mốc này:' }), ...o[2].map(([v, c]) => nut(c, () => datLop(o[0], v), (lopMoc(i)[o[0]] || '') === v ? 'on' : '')));
    else if (o) muc.push(el('span', { textContent: '· đổi lớp chỉ dùng cho động tác có mốc' }));
    else if (chonXuong) muc.push(el('span', { textContent: '· xương này chưa có hình thay thế' }));
    return hang(...muc);
  }

  // ---------- nhích bằng 4 nút / phím mũi tên, chép - dán dáng
  function nhich(dx, dy) {
    if (!chonXuong) return bao('bấm một chấm trước');
    NV.vuKhi = (DONG[ten] || {}).vk;
    if (luc !== null) { chay = false; luc = null; bang_(); }
    const p = tuThe_(i), c = chamKeo(NV.tinh(p, 0)).find(x => x.ten === chonXuong); if (!c) return;
    nho();
    if (c.ten === 'dời cả người') { p.gx += dx; p.gy = Math.min(0, p.gy + dy); }            // không bị hút về 0 như khi kéo
    else if (c.ten === 'xoay cả người') p.gr += (dx + dy) / 4;
    else c.doi(p, [c.vt[0] + dx, c.vt[1] + dy]);
    ghi(p); luu();
  }
  const PHAN = { tay_kiem: ['au', 'af', 'aw', 'sw', 'ku', 'kf', 'ngan'], tay_kia: ['bu', 'bf', 'bw', 'bku', 'bkf', 'xoe'],
    cg: ['nx', 'ny', 'na', 'nt', 'nk1', 'nk2'], cx: ['xx', 'xy', 'xa', 'xt', 'xk1', 'xk2'], than: ['dx', 'dy', 'than', 'sp', 'hd', 'xoay'], nguoi: ['gx', 'gy', 'gr'] };
  const KHO_DAN = 'xuong2_dan';
  function chepDang() {
    localStorage.setItem(KHO_DAN, JSON.stringify({ p: tuThe_(i), lop: thuan(lopMoc(i)), tu: (DANG[ten] ? DANG[ten][0] : DONG[ten].ten + ' mốc ' + (i + 1)) }));
    bao('đã chép dáng: ' + JSON.parse(localStorage.getItem(KHO_DAN)).tu);
  }
  function danDang(rieng) {
    const c = JSON.parse(localStorage.getItem(KHO_DAN) || 'null'); if (!c) return bao('chưa chép dáng nào');
    const g = rieng ? nhom(chonXuong) : null; if (rieng && !g) return bao('bấm một chấm để chọn phần cần dán');
    nho(); const cu = tuThe_(i);
    let p = { ...cu, ...c.p, gx: cu.gx };                                   // dán cả dáng nhưng GIỮ chỗ đứng của mốc này
    if (g) { p = { ...cu }; for (const k of PHAN[g]) if (k in c.p) p[k] = c.p[k]; }
    ghi(p);
    if (!g && !DANG[ten]) {
      const m = DONG[ten].k[i], l = m[3] || {};
      m.length = 4; m[2] = m[2] || 'thang'; m[3] = { ...thuan(c.lop), ...(l.id ? { id: l.id } : {}), ...(l.goc ? { goc: l.goc } : {}) };
    }
    luu(); bang_(); bao('đã dán từ ' + c.tu);
  }
  function hangDan() {
    return hang('Nhích:', nut('◀', e => nhich(e.shiftKey ? -20 : -4, 0)), nut('▲', e => nhich(0, e.shiftKey ? -20 : -4)), nut('▼', e => nhich(0, e.shiftKey ? 20 : 4)), nut('▶', e => nhich(e.shiftKey ? 20 : 4, 0)),
      el('span', { textContent: '(hoặc phím mũi tên, Shift = nhanh)   ·' }), nut('★ thích dáng này', () => themThich({ p: tuThe_(i), lop: lopMoc(i), tu: DANG[ten] ? DANG[ten][0] : DONG[ten].ten + ' mốc ' + (i + 1) })), nut('⧉ chép dáng', chepDang), nut('📋 dán dáng', () => danDang(false)), nut('dán riêng phần đang chọn', () => danDang(true)));
  }
  addEventListener('keydown', e => {
    if (!bat || chay || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
    const h = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (h && chonXuong) { e.preventDefault(); const b = e.shiftKey ? 20 : 4; nhich(h[0] * b, h[1] * b); }
    else if ((e.ctrlKey || e.metaKey) && e.key === 'c' && !String(getSelection())) { e.preventDefault(); chepDang(); }
    else if ((e.ctrlKey || e.metaKey) && e.key === 'v') { e.preventDefault(); danDang(false); }
  });

  // ---------- động tác ghép
  const tenDoan = id => id === 'thu' ? 'Thủ thế' : id === 'tho' ? 'Đứng' : (DONG[id] || {}).ten || id;
  const chuGhep = ds => ds.map(d => tenDoan(d.ten) + (d.ten === 'thu' || d.ten === 'tho' ? '' : '(' + d.tu + '-' + d.den + ')')).join(' - ');
  function docGhep(chu) {                                            // "idle - Đâm thẳng(1-4) - Chém vòng(3-5) - idle"
    const chuan = s => s.trim().toLowerCase();
    return chu.split(/\s+[-–→]\s+/).map(doan => {
      const m = doan.trim().match(/^(.*?)\s*(?:\((\d+)\s*(?:[-–]\s*(\d+))?\))?$/), t = chuan(m[1]);
      if (['idle', 'thủ', 'thủ thế', 'thu'].includes(t)) return { ten: 'thu' };
      if (['đứng', 'dáng đứng', 'tho'].includes(t)) return { ten: 'tho' };
      const id = DONG[m[1].trim()] ? m[1].trim() : Object.keys(DONG).find(k => k !== ten && chuan(DONG[k].ten || '') === t);
      if (!id) throw new Error('không có động tác "' + m[1] + '"');
      const n = DONG[id].k.length, tu = +(m[2] || 1), den = +(m[3] || m[2] || n);
      if (tu < 1 || den > n || tu > den) throw new Error(DONG[id].ten + ' chỉ có mốc 1–' + n);
      return { ten: id, tu, den };
    });
  }
  function hangGhep() {
    const D = DONG[ten];
    const o = el('input', { value: chuGhep(D.ghep), size: 90 });
    const apDung_ = () => {
      try {
        if (D.k.some(m => m[3] && m[3].goc) && !confirm('Dựng lại theo chuỗi sẽ bỏ các khung bạn đã chỉnh riêng. Tiếp?')) return;
        const ds = docGhep(o.value); nho(); const c = dichGhep(ds); if (!c) throw new Error('chuỗi rỗng');
        for (const k of c.nguon) doi.DONG[k] = DONG[k]; delete c.nguon; D.ghep = ds; Object.assign(D, c); i = 0; luu(); bang_(); bao('đã ghép');
      }
      catch (e) { bao('lỗi: ' + e.message); }
    };
    o.onkeydown = e => { if (e.key === 'Enter') apDung_(); };
    const chon_ = el('select', {}, new Option('Thủ thế', 'thu'), new Option('Đứng', 'tho'), ...Object.keys(DONG).filter(k => k !== ten).map(k => new Option((DONG[k].the ? 'Thế: ' : '') + DONG[k].ten + ' (' + DONG[k].k.length + ' mốc)', k)));
    const tu = el('input', { type: 'number', min: 1, value: 1, style: 'width:52px' }), den = el('input', { type: 'number', min: 1, value: 2, style: 'width:52px' });
    chon_.onchange = () => { tu.value = 1; den.value = DONG[chon_.value] ? DONG[chon_.value].k.length : 1; };
    return [hang(el('b', { textContent: 'Chuỗi ghép:' }), o, nut('Cập nhật', apDung_, 'on')),
      hang('Thêm đoạn:', chon_, 'mốc', tu, 'tới', den, nut('+ nối vào cuối', () => {
        const v = chon_.value, them = v === 'thu' || v === 'tho' ? tenDoan(v) : DONG[v].ten + '(' + tu.value + '-' + den.value + ')';
        o.value = o.value ? o.value + ' - ' + them : them; apDung_();
      }), nut('gỡ mọi liên kết', () => { nho(); delete D.ghep; for (const m of D.k) if (m[3] && m[3].ref) tachKhung(m); luu(); bang_(); bao('đã tách: không còn theo bản chính'); }))];
  }
  function ghepMoi() {
    const chu = prompt('Tên động tác ghép:', 'Chiêu ghép'); if (!chu) return;
    const id = 'gh_' + Date.now().toString(36), ds = [{ ten: 'thu' }, { ten: 'dam_kiem', tu: 1, den: 4 }, { ten: 'chem', tu: 3, den: 5 }, { ten: 'thu' }];
    const c = dichGhep(ds); for (const k of c.nguon) doi.DONG[k] = DONG[k]; delete c.nguon;
    DONG[id] = { ten: chu, ghep: ds, ...c };
    ten = id; luu(); themNut(id); moSua(id);
  }
  function xoaDongTac() {
    if (GOC_DONG[ten] || DANG[ten]) return bao('động tác gốc không xoá được, dùng "Trả về gốc"');
    if (!confirm('Xoá "' + DONG[ten].ten + '"?')) return;
    delete DONG[ten]; delete doi.DONG[ten]; localStorage.setItem(KHO, JSON.stringify(doi));
    document.querySelector('#thanh button[data-k="' + ten + '"]')?.remove(); lich = lich.filter(x => x[0] !== ten);
    moSua('chem'); bao('đã xoá; bấm Lưu để áp dụng');
  }

  // ---------- gộp theo vũ khí: mọi nhóm "X", "X: đòn đơn", "X: đòn nối" của DANH_MUC về một mục X (Găng → Quyền)
  const tenVK = v => { const x = v.split(':')[0]; return x === 'Găng' ? 'Quyền' : x; };
  const THU_TU = ['Chung', 'Kiếm', 'Đao', 'Đoản', 'Côn', 'Thương', 'Chùy', 'Cung', 'Quyền'];
  const CHUNG_LA_KIEM = ['xoay_toi', 'chem_len', 'chem_da', 'kk_nhe', 'kk_manh', 'dam_ba', 'phi_xoay_dam'];     // đòn kiếm nằm trong nhóm Chung
  function gop(ten_) {
    const ds = DANH_MUC.filter(n => tenVK(n.vk) === ten_), muc = new Map();
    for (const n of ds) for (const m of n.muc) {
      const phan = /đòn đơn/.test(n.vk) ? 'don' : /đòn nối/.test(n.vk) ? 'noi' : m.loai;
      if (!muc.has(m.id) || phan === 'don' || phan === 'noi') muc.set(m.id, { ...m, loai: phan === 'don' || phan === 'noi' ? phan : m.loai });
    }
    return { vk: ten_, tayKhong: ds.some(n => n.tayKhong), muc: [...muc.values()] };
  }
  const NGOAI = { quyen: 'Quyền', do5: 'Kiếm', phan_cong: 'Kiếm', e1: 'Kiếm', quet_phang: 'Kiếm', quet_z: 'Kiếm', quet_zt: 'Kiếm', hu_ngang: 'Kiếm', di_chem: 'Kiếm', chay_chem: 'Kiếm' };
  const VK_MA = { dao: 'Đao', doan: 'Đoản', gay: 'Côn', thuong: 'Thương', chuy: 'Chùy', cung: 'Cung', quyen: 'Quyền' };
  let vkThanh = localStorage.getItem('xuong2_vk_thanh') || 'Kiếm';
  function xepNhom() {
    if (!window.DANH_MUC) return;
    const t_ = document.getElementById('thanh'), nutDs = [...t_.querySelectorAll('button[data-k]')];
    t_.querySelector('#nhom_don')?.remove();
    const tra = new Map();                                              // id → [vũ khí, phần]
    for (const v of THU_TU) for (const m of gop(v).muc) if (!tra.has(m.id)) tra.set(m.id, [v, m.loai === 'don' || m.loai === 'noi' ? m.loai : 'cu']);
    const o = new Map();
    for (const b of nutDs) {
      const id = b.dataset.k, ma = id.match(/^(?:thu|tho)_(\w+)$/);
      let [v, phan] = tra.get(id) || [NGOAI[id] || VK_MA[(DONG[id] || {}).vk] || 'Chung', 'cu'];
      if (CHUNG_LA_KIEM.includes(id)) v = 'Kiếm';
      if (ma && VK_MA[ma[1]]) { v = VK_MA[ma[1]]; phan = 'the'; }
      if (v === 'Chung') phan = 'chung';
      const khoa_ = v + '|' + phan; if (!o.has(khoa_)) o.set(khoa_, []); o.get(khoa_).push(b);
    }
    const hop_ = el('div', { id: 'nhom_don' });
    const ve1 = () => {
      const phan = (v, p, chu) => { const ds = o.get(v + '|' + p); return ds ? el('div', { className: 'phan' }, el('b', { textContent: chu }), ...ds) : ''; };
      hop_.replaceChildren(
        el('div', { className: 'phan vk' }, el('b', { textContent: 'Vũ khí' }), ...THU_TU.slice(1).map(v => nut(v, () => { vkThanh = v; localStorage.setItem('xuong2_vk_thanh', v); ve1(); }, v === vkThanh ? 'on_vk' : ''))),
        phan(vkThanh, 'the', 'Thế'), phan(vkThanh, 'don', 'Đòn đơn'), phan(vkThanh, 'noi', 'Đòn nối'), phan(vkThanh, 'cu', 'Chiêu, mẫu cũ'), phan('Chung', 'chung', 'Chung'),
        el('div', { hidden: true }, ...[...o].filter(([k]) => !k.startsWith('Chung|') && !k.startsWith(vkThanh + '|')).flatMap(([, ds]) => ds)));   // giữ trong trang để tô nút đang chọn
    };
    ve1(); t_.insertBefore(hop_, t_.querySelector(':scope > label'));
  }

  // ---------- danh mục theo vũ khí
  const moSua = id => { if (!bat) nutBat.click(); chay = false; chonSua(id); };
  const dm = el('div', { id: 'danhmuc', hidden: true });
  let vkDang = 'Kiếm';
  function trangThai(m) {
    const D = DONG[m.id];
    if (m.id === 'tho' || m.id === 'thu') return 'Hành động mẫu';
    if (!D) return m.goiY ? 'Chưa tạo · gợi ý từ ' + tenDoan(m.goiY) : 'Chưa tạo';
    return (D.sua ? 'Bạn đã chỉnh' : D.goiY ? 'Đề xuất (chép từ ' + tenDoan(D.goiY) + ')' : D.the ? 'Thế mẫu' : 'Hành động mẫu') + (D.nho ? ' · ✋ nhờ tinh chỉnh' : '');
  }
  function veDanhMuc() {
    dm.replaceChildren(hang(el('b', { textContent: 'Danh mục:' }), ...THU_TU.map(v => nut(v, () => { vkDang = v; veDanhMuc(); }, v === vkDang ? 'on' : '')), nut('🔗 Ghép mới', ghepMoi), nut('đóng', () => { dm.hidden = true; })));
    const n = gop(vkDang);
    for (const [loai, chu] of [['chung', 'Dùng chung'], ['the', 'Thế (để ghép chiêu)'], ['don', 'Đòn'], ['noi', 'Đòn nối'], ['chieu', 'Chiêu thức']]) {
      const ds = n.muc.filter(m => m.loai === loai);
      if (!ds.length) { if (loai === 'chieu' && n.vk === 'Cung') dm.append(hang(el('i', { textContent: 'Chiêu thức: dữ liệu kĩ năng chưa có võ kĩ cung.' }))); continue; }
      dm.append(el('h4', { textContent: chu }), el('div', { className: 'luoi' }, ...ds.map(m => {
        const co = !!DONG[m.id] || m.id === 'tho' || m.id === 'thu';
        return el('button', { className: 'muc' + (co ? '' : ' chua'), onclick: () => {
          if (!co) {
            if (!m.goiY || !DONG[m.goiY] && m.goiY !== 'thu') return bao('chưa có động tác gợi ý');
            const nguon = DONG[m.goiY] || { k: [[0, { ...THE }], [.4, { ...THE }, 'tron']] };
            DONG[m.id] = { ...sao(nguon), ten: m.ten, an: true, goiY: m.goiY, sua: false, nho: false };
            delete DONG[m.id].the; delete DONG[m.id].ghep;
            for (const f of DONG[m.id].k) if (f[3]) f[3] = thuan(f[3]);
            if (n.tayKhong) DONG[m.id].tay_khong = true;
            const vk = { 'Đao': 'dao', 'Côn': 'gay', 'Thương': 'thuong', 'Chùy': 'chuy', 'Đoản': 'doan', 'Cung': 'cung' }[n.vk];
            if (vk) { DONG[m.id].vk = vk; delete DONG[m.id].tay_khong; }
            doi.DONG[m.id] = DONG[m.id]; localStorage.setItem(KHO, JSON.stringify(doi));
          }
          dm.hidden = true; moSua(m.id);
        } }, el('b', { textContent: m.ten }), el('small', { textContent: trangThai(m) }));
      })));
    }
  }
  if (window.DANH_MUC) {
    document.head.append(el('style', { textContent: '#danhmuc{margin:6px 8px}#danhmuc h4{margin:6px 0 2px}#danhmuc .luoi{display:flex;flex-wrap:wrap;gap:4px}#danhmuc .muc{display:flex;flex-direction:column;align-items:flex-start;max-width:230px;text-align:left}#danhmuc .muc small{opacity:.7;font-size:11px}#danhmuc .muc.chua{border-style:dashed;opacity:.8}' }));
  }

  // ---------- mốc đang sửa
  const soMoc = () => DANG[ten] ? 1 : DONG[ten].k.length;
  const tuThe_ = n => DANG[ten] ? { ...DANG[ten][1] } : khoa(DONG[ten].k[n][1]);
  function ghi(p) {
    for (const k in p) p[k] = Math.round(p[k] * 100) / 100;
    if (DANG[ten]) { Object.assign(DANG[ten][1], p); return; }
    const k = DONG[ten].k, cuoi_ = k.length - 1, gxDau = k[0][1].gx || 0, gxCuoi = k[cuoi_][1].gx || 0;
    k[i][1] = p;
    if (DONG[ten].lap && (i === 0 || i === cuoi_)) {      // mốc đầu và cuối của vòng lặp chung dáng, vị trí riêng
      const dau = i === 0 ? p.gx : gxDau, cuoiG = i === cuoi_ ? p.gx : gxCuoi;
      k[0][1] = { ...p, gx: dau }; k[cuoi_][1] = { ...p, gx: cuoiG };
      xetTach(k[0]); xetTach(k[cuoi_]);
    }
    xetTach(k[i]);
  }

  // ---------- chấm kéo: vị trí (thế giới) + cách đổi tư thế
  const nguoc = (G, p) => { const x = p[0] - G.e, y = p[1] - G.f; return [G.a * x + G.b * y, G.c * x + G.d * y]; };    // G chỉ xoay + dời
  const lech = (a, b) => ((b - a) % 360 + 540) % 360 - 180;
  const toi = (cu, moi) => cu + lech(cu, moi);
  const dinhDau = [650, 70];
  let xuongVe = [], coDan;
  function chamKeo(S) {
    const B = S.B, K = KHOP, G = S.G, w = p => ap(G, p), v = (M, p) => w(ap(M, p));
    const trong = q => nguoc(G, q);                                   // thế giới -> trước khi xoay cả người
    const quay = (khoaP, truc, tay) => (p, q) => { p[khoaP] += lech(goc(truc, tay), goc(truc, trong(q))); };
    const chi = (khoaP, truc) => (p, q) => { p[khoaP] = toi(p[khoaP], goc(truc, trong(q))); };
    const ds = [];
    const them = (ten_, vt, mau, doi_) => ds.push({ ten: ten_, vt, mau, doi: doi_ });
    them('hông', v(B.chau, K.chau), '#d35400', (p, q) => { const a = trong(q); p.dx = a[0] - K.chau[0]; p.dy = a[1] - K.chau[1]; });
    them('ngực', v(B.lung, [655, 370]), '#d35400', quay('sp', ap(B.lung, K.lung), ap(B.lung, [655, 370])));
    them('đầu', v(B.dau, dinhDau), '#d35400', quay('hd', ap(B.dau, K.co), ap(B.dau, dinhDau)));
    xuongVe = [['#d35400', v(B.chau, K.chau), v(B.lung, [655, 370]), v(B.dau, K.co), v(B.dau, dinhDau)]];
    const dan = (p, khoaP, tu, q, nghi) => { if (coDan.checked) p[khoaP] = kep(dai(tu, trong(q)) / nghi, .4, 1.4); };      // đổi độ dài đoạn
    for (const [n, u, f, ku, kf, mau, chu] of [['gan', 'au', 'af', 'ku', 'kf', '#c0261a', 'tay kiếm'], ['xa', 'bu', 'bf', 'bku', 'bkf', '#1f5fa8', 'tay kia']]) {
      const vai = ap(B[n + '1'], K[n].vai), khuyu = ap(B[n + '1'], K[n].khuyu);
      them(chu + ': khuỷu', w(khuyu), mau, (p, q) => { chi(u, vai)(p, q); dan(p, ku, vai, q, dai(K[n].vai, K[n].khuyu)); });
      them(chu + ': cổ tay', v(B[n + '2'], K[n].co_tay), mau, (p, q) => { chi(f, khuyu)(p, q); dan(p, kf, khuyu, q, dai(K[n].khuyu, K[n].co_tay)); });
      xuongVe.push([mau, w(vai), w(khuyu), v(B[n + '2'], K[n].co_tay), v(B[n + '3'], K[n].nam)]);
    }
    them('tay kia: bàn tay', v(B.xa3, K.xa.nam), '#0e8c8c', quay('bw', ap(B.xa3, K.xa.co_tay), ap(B.xa3, K.xa.nam)));      // xoay cổ tay tự do
    const nam = K.gan.cam || [K.gan.co_tay[0] + 30, K.gan.co_tay[1] + 9], dauKiem = ap(B.kiem, [nam[0] + S.dai, nam[1]]);
    them('mũi kiếm', w(dauKiem), '#6c3483', (p, q) => {
      const nghi = goc(K.gan.khuyu, K.gan.co_tay) + B.gan2.r;
      p.sw = toi(p.sw, goc(ap(B.gan3, nam), trong(q)) - nghi);
      dan(p, 'ngan', ap(B.gan3, nam), q, S.dai);
    });
    xuongVe.push(['#6c3483', v(B.gan3, nam), w(dauKiem)]);
    for (const [n, x, y, a, k1, k2, tn, mau, chu] of [['cg', 'nx', 'ny', 'na', 'nk1', 'nk2', 'nt', '#c0261a', 'chân đỏ'], ['cx', 'xx', 'xy', 'xa', 'xk1', 'xk2', 'xt', '#1f5fa8', 'chân xanh']]) {
      const hang_ = ap(B[n + '1'], K[n].hang), goi = ap(B[n + '2'], K[n].goi), co = ap(B[n + '3'], K[n].co_chan);
      const ngon = ap(B[n + '3'], K[n].ngon), mui = ap(B[n + '4'], K[n].mui);
      const ha = n === 'cx' && window.CH ? CH.ha_cx || 0 : 0;          // cổ chân vẽ thấp hơn số ghi trong mốc
      them(chu + ': gối', w(goi), mau, (p, q) => {
        const m = trong(q); p.mem = 1;
        if (coDan.checked) { dan(p, k1, hang_, q, dai(K[n].hang, K[n].goi)); p[k2] = kep(dai(m, co) / dai(K[n].goi, K[n].co_chan), .4, 1.4); return; }
        const r = rad(goc(hang_, m)), l = dai(hang_, goi);                  // giữ độ dài: xoay đùi, cổ chân đi theo
        p[x] = hang_[0] + l * Math.cos(r) + co[0] - goi[0]; p[y] = hang_[1] + l * Math.sin(r) + co[1] - goi[1] - ha;
      });
      them(chu + ': cổ chân', w(co), mau, (p, q) => {                       // gối đứng yên, chỉ ống chân đổi
        let c = trong(q); p.mem = 1;
        if (coDan.checked) p[k2] = kep(dai(goi, c) / dai(K[n].goi, K[n].co_chan), .4, 1.4);
        else { const g = goc(hang_, goi), r = rad(g + kep(lech(g, goc(goi, c)), 1, 150)), l = dai(goi, co); c = [goi[0] + l * Math.cos(r), goi[1] + l * Math.sin(r)]; }
        p[x] = c[0]; p[y] = c[1] - ha;
      });
      them(chu + ': khớp ngón', w(ngon), mau, quay(a, co, ngon));           // nhấc / hạ cả bàn chân
      them(chu + ': mũi chân', w(mui), mau, quay(tn, ngon, mui));           // chỉ gập phần mũi
      xuongVe.push([mau, w(hang_), w(goi), w(co), w(ngon), w(mui)]);
    }
    if (!DANG[ten]) {
      const p0 = tuThe_(i), tam = [K.chau[0] + p0.dx + p0.gx, DAT + p0.gy];
      them('dời cả người', [tam[0], tam[1] + 55], '#1e8449', (p, q) => { p.gx = q[0] - K.chau[0] - p.dx; p.gy = Math.min(0, q[1] - 55 - DAT); if (p.gy > -25) p.gy = 0; });
      const r = rad(p0.gr - 90);
      them('xoay cả người', [tam[0] + 1240 * Math.cos(r), tam[1] + 1240 * Math.sin(r)], '#1e8449', (p, q) => { p.gr = toi(p.gr, goc(tam, q) + 90); if (Math.abs(p.gr) < 4) p.gr = 0; });
    }
    return ds;
  }

  // ---------- vẽ
  let cham = [], re = null, gio = 0;
  function ve_(dt) {
    NV.vuKhi = (DONG[ten] || {}).vk;
    if (chay || luc !== null) {                      // chạy thử / tua ĐỘNG TÁC ĐANG SỬA
      const D = DONG[ten];
      const T = DANG[ten] ? 0 : dai_dong(ten), noiTiep = theoViTri && lienTuc.checked && !DANG[ten];
      if (chay) { gio += dt; luc = DANG[ten] ? gio : D.lap || noiTiep ? gio % T : gio % (T + .35); }
      cham = [];
      NV.chanNgang = O.chan && !(window.CH && CH.loat[ten]) ? 'truoc' : null;
      let them = 0;                                    // chạy liên tục: chỗ cuối vòng này là chỗ đầu vòng sau
      if (noiTiep) {
        const vong = chay ? Math.floor(gio / T) : 0, di = chay ? gio : luc;
        them = D.lap && !quangVong(D) ? tocVong(D) * di : vong * quangVong(D);
      }
      const p = { ...tuThe(ten, luc) }; p.gx = theoViTri ? p.gx + them : 0;
      const mat = xoayMat(ten, luc, p);
      const S = NV.tinh(p, dt);
      S.lop = lopTai(ten, luc);
      const buocMan = W * .6 / XEM.s;                  // đi gần ra khỏi sân thì lật sang đoạn đường kế
      datLe(noiTiep ? Math.floor((p.gx + buocMan * .35) / buocMan) * buocMan : 0);
      if (D && D.cuon && !noiTiep) cuonDat -= dt * D.cuon * XEM.s;
      const tTrang = t; t = luc;                       // hào quang đọc t của trang
      veNen(p); daiBay(S, dt); ve.bat(XEM);
      const o = { kiem: O.kiem && !(D || {}).tay_khong, nhay: p.nhay };
      if (mat && NV.coMat(mat.ten)) NV.veMat(S, mat.ten, mat.rong, { ...o, chan: mat.chan }); else NV.ve(S, o);
      veVet(S, ten, luc, theoViTri ? them : p.gx - tuThe(ten, luc).gx); t = tTrang;
      return;
    }
    NV.chanNgang = O.chan && !(window.CH && CH.loat[ten]) ? 'truoc' : null;
    const p = tuThe_(i), S = NV.tinh(p, dt);
    S.lop = lopMoc(i);
    if (!keo) datLe(taiCho.checked ? p.gx : 0);         // đang kéo thì giữ yên khung nhìn
    veNen(p); daiBay(S, dt); ve.bat(XEM);
    const kiem = O.kiem && !(DONG[ten] || {}).tay_khong;
    let xuongTruoc = [];                               // xương của mốc trước, vẽ mờ để ước lượng
    if (!DANG[ten] && i > 0 && nen.checked) {
      const S0 = NV.tinh({ ...tuThe_(i - 1), ...(taiCho.checked ? { gx: p.gx } : {}) }, 0);
      NV.ve({ ...S0, lop: lopMoc(i - 1) }, { kiem, mo: .22 });
      if (O.khop) { chamKeo(S0); xuongTruoc = xuongVe; }
    }
    NV.ve(S, { kiem, nhay: 0 });
    gT.clearRect(0, 0, W, H);
    const loc = chiLienQuan && nhom(chonXuong);
    cham = O.khop ? chamKeo(S).filter(c => (kiem || c.ten !== 'mũi kiếm') && (!loc || nhom(c.ten) === loc)) : [];
    if (loc) xuongVe = xuongVe.filter((_, n) => NHOM_VE[n] === loc);     // tắt 'hiện xương' thì giấu xương và khoá kéo
    if (loc) xuongTruoc = xuongTruoc.filter((_, n) => NHOM_VE[n] === loc);
    gT.save(); gT.globalAlpha = .65; gT.lineWidth = 4; gT.setLineDash([9, 6]);    // nét đứt: không lẫn với xương đang sửa
    for (const [mau, ...diem] of xuongTruoc) {
      if (!kiem && mau === '#6c3483') continue;
      gT.strokeStyle = gT.fillStyle = mau;
      gT.beginPath(); diem.forEach((d, n) => gT[n ? 'lineTo' : 'moveTo'](...man(d))); gT.stroke();
      for (const d of diem) { gT.beginPath(); gT.arc(...man(d), 5, 0, 7); gT.fill(); }
    }
    gT.restore();
    for (const [mau, ...diem] of O.khop ? xuongVe : []) {
      if (!kiem && mau === '#6c3483') continue;
      for (const [rong, m] of [[6, 'rgba(255,255,255,.8)'], [3, mau]]) {
        gT.beginPath(); diem.forEach((d, n) => gT[n ? 'lineTo' : 'moveTo'](...man(d))); gT.lineWidth = rong; gT.strokeStyle = m; gT.stroke();
      }
    }
    for (const c of cham) {
      const [x, y] = man(c.vt), chon_ = (keo && keo.ten === c.ten) || re === c.ten || chonXuong === c.ten;
      gT.beginPath(); gT.arc(x, y, chon_ ? 9 : 5.5, 0, 7); gT.fillStyle = c.mau + (chon_ ? '' : 'b0'); gT.fill();
      gT.lineWidth = 2; gT.strokeStyle = '#fff'; gT.stroke();
      if (chon_) {                                     // tên + toạ độ khớp lưới và thước: x từ mốc 0, y là độ cao trên mặt đất
        const chu = `${c.ten}  x ${Math.round(c.vt[0] - 660)} · y ${Math.round(DAT - c.vt[1])}`;
        gT.font = '15px system-ui'; gT.textAlign = 'left';
        const rong = gT.measureText(chu).width + 10, tx = x + 13 + rong > W ? x - 13 - rong : x + 13;
        gT.fillStyle = 'rgba(255,252,244,.88)'; gT.fillRect(tx, y - 26, rong, 22);
        gT.fillStyle = '#1c140c'; gT.fillText(chu, tx + 5, y - 10);
      }
    }
  }

  // ---------- chuột / chạm
  const theGioi = e => {
    const r = cT.getBoundingClientRect();
    return [((e.clientX - r.left) * W / r.width - XEM.ox) / XEM.s, ((e.clientY - r.top) * H / r.height - XEM.oy) / XEM.s];
  };
  const gan = q => cham.map(c => [Math.hypot(c.vt[0] - q[0], c.vt[1] - q[1]), c]).filter(x => x[0] < 34).sort((a, b) => a[0] - b[0])[0]?.[1];
  cT.style.touchAction = 'none';
  cT.addEventListener('pointerdown', e => {
    const c = bat && !chay ? gan(theGioi(e)) : null;
    cT.setPointerCapture(e.pointerId);
    if (!c) { keoSan = { x: e.clientX, y: e.clientY, tu: [e.clientX, e.clientY] }; return; }          // bấm chỗ trống: kéo cả sân
    nho(); keo = { ten: c.ten, tu: [e.clientX, e.clientY] }; chonXuong = c.ten;
  });
  let keoSan = null;
  cT.addEventListener('pointermove', e => {
    if (keoSan) {
      const k = W / cT.getBoundingClientRect().width;
      XEM.ox += (e.clientX - keoSan.x) * k; XEM.oy += (e.clientY - keoSan.y) * k; keoSan = { x: e.clientX, y: e.clientY, tu: keoSan.tu }; phongTay = true; return;
    }
    if (!bat || chay) return;
    const q = theGioi(e);
    if (!keo) { re = gan(q)?.ten || null; cT.style.cursor = re ? 'grab' : 'default'; return; }
    const p = tuThe_(i), c = chamKeo(NV.tinh(p, 0)).find(x => x.ten === keo.ten);
    if (!keo.doiRoi && Math.hypot(e.clientX - keo.tu[0], e.clientY - keo.tu[1]) < 3) return;      // bấm để chọn, chưa phải kéo
    keo.doiRoi = true; c.doi(p, q); ghi(p);
  });
  const tha = e => {
    if (keoSan && bat && Math.hypot(e.clientX - keoSan.tu[0], e.clientY - keoSan.tu[1]) < 3) { chonXuong = null; bang_(); }   // bấm chỗ trống: bỏ chọn
    keoSan = null;
    if (!keo) return;
    if (keo.doiRoi) luu(); else lich.pop();              // chỉ chọn thì không ghi nháp, không vào lịch hoàn tác
    keo = null; bang_();
  };
  cT.addEventListener('pointerup', tha); cT.addEventListener('pointercancel', tha);
  addEventListener('keydown', e => { if (bat && (e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); hoanTac(); } });

  // ---------- bảng điều khiển
  const hop = document.createElement('div'); hop.id = 'sua'; hop.hidden = true;
  document.getElementById('thanh').after(hop);
  let loiBao = '';
  const bao = s => { loiBao = s; const o = hop.querySelector('.bao'); if (o) o.textContent = s; };
  function el(tag, thuoc, ...con) { const e = Object.assign(document.createElement(tag), thuoc); e.append(...con); return e; }
  function nut(chu, f, lop) { return el('button', { textContent: chu, onclick: f, className: lop || '' }); }
  function hang(...con) { return el('div', { className: 'hang' }, ...con); }
  const truot = (chu, khoaP, min, max, buoc) => {
    const o = el('input', { type: 'range', min, max, step: buoc, value: tuThe_(i)[khoaP] });
    o.onpointerdown = nho;
    o.oninput = () => { const p = tuThe_(i); p[khoaP] = +o.value; ghi(p); };
    o.onchange = luu;
    return el('label', {}, chu + ' ', o);
  };
  nen = el('input', { type: 'checkbox', checked: true });
  const nenNhan = el('label', {}, nen, ' bóng mốc trước');
  const taiCho = el('input', { type: 'checkbox', checked: true }), lienTuc = el('input', { type: 'checkbox' });
  const taiChoNhan = el('label', {}, taiCho, ' dựng tại chỗ'), lienTucNhan = el('label', {}, lienTuc, ' chạy liên tục');
  function hangViTri() {
    const D = DONG[ten], o = el('input', { type: 'number', step: 20, value: Math.round(tuThe_(i).gx) });
    o.onchange = () => { nho(); const p = tuThe_(i); p.gx = +o.value || 0; ghi(p); luu(); bang_(); };
    const muc = [el('label', {}, 'vị trí khung này ', o), taiChoNhan, lienTucNhan];
    if (D.lap) {
      const v = el('input', { type: 'number', step: 20, value: Math.round(D.cuon || 0), disabled: !!quangVong(D) });
      v.onchange = () => { nho(); D.cuon = +v.value || 0; luu(); bang_(); };
      muc.push(el('label', {}, 'tốc độ đi đều ', v), el('span', { textContent: quangVong(D) ? '(đang theo vị trí: ' + Math.round(quangVong(D)) + ' mỗi vòng)' : '(' + Math.round((D.cuon || 0) * D.k[D.k.length - 1][0]) + ' mỗi vòng)' }));
    }
    return hang(...muc);
  }
  coDan = el('input', { type: 'checkbox' });
  const coNhan = el('label', {}, coDan, ' kéo đổi cả độ dài đoạn xương (gối, khuỷu, cổ tay, mũi kiếm)');

  function bang_() {
    hop.replaceChildren();
    const laDang = !!DANG[ten];
    hop.append(hang(el('b', { textContent: 'Đang sửa: ' + (laDang ? DANG[ten][0] : DONG[ten].ten) }),
      nut(chay ? '■ Dừng' : '▶ Chạy thử', () => { chay = !chay; gio = 0; luc = chay ? 0 : null; bang_(); }), nut('💾 Lưu & áp dụng', luuDuAn, 'on'), ...(DANG[ten] ? [] : [nut('⎘ Lưu thành mới', luuThanhMoi)]),
      nut('↶ Hoàn tác', hoanTac), nut('Trả về gốc', traGoc),
      ...(DANG[ten] ? [] : [nut(DONG[ten].nho ? '✋ đang nhờ tinh chỉnh' : '✋ nhờ tinh chỉnh', () => { DONG[ten].nho = !DONG[ten].nho; luu(true); bang_(); }, DONG[ten].nho ? 'on' : ''), ...(GOC_DONG[ten] ? [] : [nut('🗑 xoá', xoaDongTac)])]), el('span', { className: 'bao', textContent: loiBao })));
    if (!laDang) {
      const k = DONG[ten].k;
      hop.append(hang('Mốc:', ...k.map((m, n) => nut(m[0].toFixed(2) + 's', () => { i = n; chay = false; luc = null; bang_(); }, n === i ? 'on' : '')),
        nut('+ thêm sau', themMoc), nut('− xoá mốc', xoaMoc), nenNhan));
      const gio_ = el('input', { type: 'number', step: .02, min: 0, value: k[i][0], disabled: i === 0 });
      gio_.onchange = () => {
        nho(); const lo = k[i - 1][0] + .02, hi = i + 1 < k.length ? k[i + 1][0] - .02 : 20;
        k[i][0] = Math.round(kep(+gio_.value, lo, hi) * 100) / 100; luu(); bang_();
      };
      const em = el('select', { disabled: i === 0 }, ...[['tron', 'nối liền'], ['thang', 'đều'], ['muot', 'êm hai đầu'], ['vao', 'dồn nhanh (ra đòn)'], ['ra', 'chậm dần'], ['ve', 'quá đà rồi lắng']].map(([v, c]) => new Option(c, v)));
      em.value = k[i][2] || 'thang'; em.onchange = () => { nho(); k[i][2] = em.value; luu(); };
      const vet = el('input', { type: 'checkbox', checked: tuThe_(i).vet > 0 });
      vet.onchange = () => { nho(); const p = tuThe_(i); p.vet = vet.checked ? 1 : 0; ghi(p); luu(); };
      if (DONG[ten].ghep) hop.append(...hangGhep());
      hop.append(...hangLienKet(), hangLop(), hangDan());
      hop.append(hang(el('label', {}, 'giây ', gio_), el('label', {}, 'đi tới mốc này kiểu ', em), el('label', {}, vet, ' vệt kiếm')));
      hop.append(hangViTri());
      hop.append(hang(truot('vặn thân', 'xoay', -1.5, 1.5, .05), truot('nháy trắng', 'nhay', 0, 1, .05), truot('hào quang', 'khi', 0, 1.5, .05),
        nut('lấy dáng đứng', () => dat(DUNG)), nut('lấy dáng thủ', () => dat(THE)), nut('chép mốc trước', () => i && dat(tuThe_(i - 1)))));
    } else hop.append(...hangLienKet(), hangLop(), hangDan(), hang(truot('vặn thân', 'xoay', -1.5, 1.5, .05)));
    hop.append(hang(coNhan, nut('độ dài về gốc', () => { const p = tuThe_(i); for (const k of ['ku', 'kf', 'bku', 'bkf', 'nk1', 'nk2', 'xk1', 'xk2', 'ngan']) p[k] = 1; dat(p); })));
    const moi = el('input', { placeholder: 'tên động tác mới', size: 18 });
    const vung = el('textarea', { rows: 3, hidden: true });
    hop.append(hang(moi, nut('+ Tạo động tác', () => taoMoi(moi.value.trim())), nut('Chép JSON', () => {
      vung.hidden = false; vung.value = JSON.stringify(doi); vung.select();
      navigator.clipboard?.writeText(vung.value).then(() => bao('đã chép, dán cho Claude để ghi vào dự án'), () => bao('bôi đen ô dưới rồi Ctrl+C'));
    }), nut('Tải dong_tac.json', () => {
      const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(doi, null, 1)], { type: 'application/json' })), download: 'dong_tac.json' });
      a.click(); URL.revokeObjectURL(a.href);
    })), vung);
    window.khiSua?.();
  }
  // ---------- thời gian mốc, chèn khung, dáng yêu thích (dùng bởi xuong2_bang.js)
  let gocGio = null;
  function batDauDoiGio(n) {
    if (n === 0) { bao('mốc đầu luôn ở 0'); return false; }
    nho(); const D = DONG[ten];
    gocGio = { k: D.k.map(m => m[0]), cham: sao(D.cham ?? null), sau: sao(D.sau ?? null), xoayVong: sao(D.xoayVong ?? null),
      moc: sao(D.moc ?? null), noi_vao: D.noi_vao, noi_da: D.noi_da, noi_ra: D.noi_ra };
    i = n; luc = null; chay = false; return true;
  }
  function doiGio(n, t, don) {                            // don (giữ Shift): đẩy theo mọi mốc phía sau
    const D = DONG[ten], k = D.k, g = gocGio.k;
    const hi = !don && n + 1 < k.length ? g[n + 1] - .02 : 20;
    const moi = Math.round(kep(t, g[n - 1] + .02, hi) * 100) / 100;
    k.forEach((m, j) => m[0] = j === n ? moi : don && j > n ? Math.round((g[j] + moi - g[n]) * 100) / 100 : g[j]);
    const theo = x => {                                   // giờ trúng đòn, chiều sâu, vòng xoay đi theo mốc
      let j = 0; while (j < g.length - 2 && x > g[j + 1]) j++;
      return Math.round((k[j][0] + (x - g[j]) / (g[j + 1] - g[j] || 1) * (k[j + 1][0] - k[j][0])) * 100) / 100;
    };
    if (gocGio.cham !== null) D.cham = Array.isArray(gocGio.cham) ? gocGio.cham.map(theo) : theo(gocGio.cham);
    if (gocGio.sau) D.sau = gocGio.sau.map(([x, v]) => [theo(x), v]);
    if (gocGio.xoayVong) D.xoayVong = [theo(gocGio.xoayVong[0]), theo(gocGio.xoayVong[1]), ...gocGio.xoayVong.slice(2)];
    if (gocGio.moc) D.moc = gocGio.moc.map(theo);          // mốc lấy đà / theo đà và điểm nối khi ghép đòn
    for (const c of ['noi_vao', 'noi_da', 'noi_ra']) if (gocGio[c] !== undefined) D[c] = gocGio[c] ? theo(gocGio[c]) : gocGio[c];
  }
  function chen(d) {                                      // khung mới ngay sau khung đang chọn, giữa nó và khung sau
    if (DANG[ten]) return bao('dáng đứng / thủ chỉ có một khung: dùng "dán vào"');
    if (!bat) return bao('bật "Kéo xương" trước');
    nho(); const k = DONG[ten].k;
    if (DONG[ten].lap && i === k.length - 1) i--;
    const sau = k[i + 1], moi = Math.round((sau ? (k[i][0] + sau[0]) / 2 : k[i][0] + .2) * 100) / 100;
    const p = { ...tuThe_(i), ...d.p, gx: sau ? tai(ten, moi).gx : tuThe_(i).gx };      // giữ chỗ đứng của động tác đang sửa
    let lop = thuan(d.lop);
    if (d.nguon) {                                           // lấy từ khung của một động tác → bản sao liên kết
      const ref = maNguon(...d.nguon), g = timNguon(ref); if (g.ten) doi.DONG[g.ten] = DONG[g.ten];
      lop = { ...lop, ref };
    }
    k.splice(i + 1, 0, [moi, p, 'tron', lop]);
    i++; luc = null; chay = false; luu(); bang_(); bao('đã chèn "' + (d.tu || d.ten) + '" ở ' + moi + 's');
  }
  const thich = () => doi.THICH || [];
  // ---------- khung trỏ (bản sao liên kết)
  const demTro = id => Object.values(DONG).reduce((n, D) => n + D.k.filter(m => m[3] && m[3].ref === id).length, 0);
  const khacGoc = (p, g) => Object.keys(p).some(k => k !== 'gx' && Math.abs((p[k] || 0) - (g[k] || 0)) > .02);
  function tachKhung(m) { m[3] = { ...thuan(m[3]), goc: m[3].ref, ...(m[3].id ? { id: m[3].id } : {}) }; }
  function xetTach(m) {                                      // bản sao bị chỉnh khác bản chính → thành khung riêng
    const ref = m[3] && m[3].ref; if (!ref) return;
    const g = timNguon(ref);
    if (g && khacGoc(m[1], khoa(g.m[1]))) tachKhung(m);
  }
  function noiVao(id) {                                      // đặt khung đang chọn thành bản sao của id
    const m = DONG[ten].k[i];
    if (m[3] && m[3].id === id) return bao('đây chính là khung gốc');
    m[2] = m[2] || 'thang'; m[3] = { ...(m[3] && m[3].id ? { id: m[3].id } : {}), ref: id };
    for (const k of theoGoc()) doi.DONG[k] = DONG[k];
  }
  function hangLienKet() {
    if (DANG[ten]) { const n = demTro(ten === 'tho' ? 'DUNG' : 'THE'); return n ? [hang(el('b', { textContent: '◆ Bản chính: ' + n + ' khung đang theo dáng này, chỉnh là đổi hết.' }))] : []; }
    const l = lopMoc(i), muc = [];
    if (l.ref) {
      const g = timNguon(l.ref);
      muc.push(el('b', { textContent: '🔗 Bản sao của ' + g.chu + ': chỉnh dáng là thành khung riêng.' }),
        ...(g.ten ? [nut('mở bản chính', () => { moSua(g.ten); i = g.n; bang_(); })] : []),
        nut('tách ngay', () => { nho(); tachKhung(DONG[ten].k[i]); luu(); bang_(); }));
    } else if (l.goc && timNguon(l.goc)) muc.push(el('span', { textContent: '✂ Khung riêng, tách từ ' + timNguon(l.goc).chu + '.' }),
      nut('↺ quay về ' + timNguon(l.goc).chu, () => { nho(); noiVao(l.goc); luu(); bang_(); }));
    if (l.id && demTro(l.id)) muc.push(el('b', { textContent: '◆ Bản chính: ' + demTro(l.id) + ' khung đang theo, chỉnh là đổi hết.' }));
    return muc.length ? [hang(...muc)] : [];
  }
  function ghiThich(L) { doi.THICH = L; localStorage.setItem(KHO, JSON.stringify(doi)); bang_(); }
  function themThich(d) {
    const ten_ = prompt('Tên dáng yêu thích:', d.tu || d.ten); if (!ten_) return;
    ghiThich([...thich(), { ten: ten_, tu: ten_, p: { ...d.p, gx: 0 }, lop: thuan(d.lop) }]); bao('đã thêm vào ★');
  }
  const api = {
    i: () => i, chay: () => chay, luc: () => luc,
    theoViTri: () => theoViTri, datViTri: v => { theoViTri = v; },
    coMoc: () => !DANG[ten] && !!DONG[ten], moc: () => DONG[ten].k,
    xem: t => { chay = false; luc = t; },
    phat: () => { if (!bat) return; chay = !chay; if (chay) { gio = luc ?? 0; if (luc === null) luc = 0; } bang_(); },
    chonMoc: n => { i = n; chay = false; luc = null; bang_(); },
    batDauDoiGio, doiGio, xongDoiGio: () => { luu(); bang_(); },
    chen,
    dan: d => {
      chay = false; luc = null;
      if (d.nguon && !chonXuong && !DANG[ten]) {              // dán cả khung của một động tác = thành bản sao liên kết
        nho(); const ref = maNguon(...d.nguon), g = timNguon(ref); if (g.ten) doi.DONG[g.ten] = DONG[g.ten];
        noiVao(ref); luu(); bang_(); return;
      }
      localStorage.setItem(KHO_DAN, JSON.stringify({ p: d.p, lop: thuan(d.lop), tu: d.tu || d.ten })); danDang(!!chonXuong);
    },
    mo: id => moSua(id),
    thich, themThich,
    xoaThich: n => { if (confirm('Bỏ dáng "' + thich()[n].ten + '" khỏi ★?')) ghiThich(thich().filter((_, j) => j !== n)); },
    doiTenThich: n => { const L = sao(thich()), v = prompt('Tên mới:', L[n].ten); if (v) { L[n].ten = L[n].tu = v; ghiThich(L); } },
  };

  function luuDuAn() {
    fetch('/luu', { method: 'POST', headers: { 'X-Luu': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(doi) })
      .then(r => { if (!r.ok) throw new Error(r.status); localStorage.removeItem(KHO); bao('ĐÃ LƯU vào dự án: tải lại trang nào cũng dùng bản này'); })
      .catch(e => bao('chưa lưu được (' + e.message + '). Bản nháp vẫn còn trong trình duyệt; dùng "Chép JSON" gửi Claude'));
  }
  // chép động tác đang sửa (cả chỉnh chưa lưu) thành động tác mới; bản gốc trở về bản đã lưu trong dự án
  function luuThanhMoi() {
    const cu = ten, chu = (prompt('Tên động tác mới:', DONG[cu].ten + ' 2') || '').trim(); if (!chu) return;
    const id = cu.replace(/_m[0-9a-z]{6,}$/, '') + '_m' + Date.now().toString(36);
    const nhom = DONG[cu].nhom || (window.DANH_MUC && (DANH_MUC.find(n => n.muc.some(m => m.id === cu)) || {}).vk);
    DONG[id] = { ...sao(DONG[cu]), ten: chu, sua: true, chinh_tay: true, an: true, ...(nhom ? { nhom } : {}) };
    delete DONG[id].the; delete DONG[id].goiY;
    const daLuu = (BAN_LUU && BAN_LUU.DONG || {})[cu] || GOC_DONG[cu];
    if (daLuu) { DONG[cu] = sao(daLuu); if ((BAN_LUU && BAN_LUU.DONG || {})[cu]) doi.DONG[cu] = DONG[cu]; else delete doi.DONG[cu]; }
    doi.DONG[id] = DONG[id]; localStorage.setItem(KHO, JSON.stringify(doi)); lich = lich.filter(x => x[0] !== cu);
    const n = window.DANH_MUC && DANH_MUC.find(x => x.vk === nhom);
    if (n) n.muc.push({ id, ten: chu, loai: 'don' }); else themNut(id);
    chonSua(id); luuDuAn();
  }
  function dat(p) { nho(); ghi({ ...p, gx: tuThe_(i).gx }); luu(); bang_(); }       // lấy dáng, giữ vị trí của khung
  function themMoc() {
    nho(); const k = DONG[ten].k, sau = k[i + 1];
    const gio_ = Math.round((sau ? (k[i][0] + sau[0]) / 2 : k[i][0] + .2) * 100) / 100;
    k.splice(i + 1, 0, [gio_, sau ? tai(ten, gio_) : tuThe_(i), 'tron', thuan(lopMoc(i))]);        // mốc chen vào giữ lớp đang hiện
    i++; luu(); bang_();
  }
  function xoaMoc() {
    const k = DONG[ten].k; if (i === 0 || (DONG[ten].lap && i === k.length - 1) || k.length <= 3) return bao('giữ lại mốc đầu và ít nhất 2 mốc');
    const id = k[i][3] && k[i][3].id;
    if (id && demTro(id) && !confirm(demTro(id) + ' khung đang theo khung này; xoá thì chúng giữ dáng hiện tại, hết liên kết. Xoá?')) return;
    nho(); k.splice(i, 1); i = Math.min(i, k.length - 1); luu(); bang_();
  }
  function taoMoi(chu) {
    if (!chu) return bao('gõ tên trước');
    const id = 'moi_' + Date.now().toString(36);
    DONG[id] = { ten: chu, k: [[0, {}], [.3, { ...THE }, 'tron'], [.45, { ...THE }, 'tron'], [.9, {}, 'tron']] };
    ten = id; i = 1; luu(); themNut(id); chonSua(id);
  }
  function themNut(id) {
    if (document.querySelector('#thanh button[data-k="' + id + '"]')) return;
    const b = el('button', { textContent: DONG[id].ten, onclick: () => chon(id) }); b.dataset.k = id;
    const t_ = document.getElementById('thanh'); t_.insertBefore(b, t_.querySelector(':scope > label'));
    if (t_.querySelector('#nhom_don')) setTimeout(xepNhom);
  }
  function traGoc() {
    nho();
    if (DANG[ten]) { Object.assign(DANG[ten][1], DANG[ten][2]); delete doi[ten === 'tho' ? 'DUNG' : 'THE']; }
    else if (GOC_DONG[ten]) { DONG[ten] = sao(GOC_DONG[ten]); delete doi.DONG[ten]; }
    else return bao('động tác tự tạo không có bản gốc');
    localStorage.setItem(KHO, JSON.stringify(doi)); i = Math.min(i, soMoc() - 1); bang_(); bao('đã trả về bản gốc trong mã; bấm Lưu để áp dụng');
  }
  function chonSua(k) {
    ten = k; i = DANG[k] || DONG[k].lap ? 0 : 1; chay = false; luc = null; loiBao = ''; canhKhung(k);
    for (const b of document.querySelectorAll('#thanh button[data-k]')) b.classList.toggle('on', b.dataset.k === k);
    bang_();
  }

  // ---------- bật / tắt
  const chonXem = chon;
  chon = k => bat && !chay ? chonSua(k) : chonXem(k);
  let khopCu = false;
  const datKhop = v => { O.khop = v; document.getElementById('o_khop').checked = v; };
  const nutBat = nut('✎ Kéo xương', () => {
    bat = !bat; nutBat.classList.toggle('on', bat); hop.hidden = !bat; chay = false; keo = null;
    if (bat) { khopCu = O.khop; datKhop(true); } else { datKhop(khopCu); datLe(0); }
    if (bat) chonSua(ten_xem()); else { cT.style.cursor = 'default'; chonXem('tho'); }
  });
  const ten_xem = () => document.querySelector('#thanh button[data-k].on')?.dataset.k || 'tho';
  document.getElementById('thanh').prepend(nutBat);
  if (window.DANH_MUC) {
    document.getElementById('thanh').after(dm);
    nutBat.after(nut('📋 Danh mục', () => { dm.hidden = !dm.hidden; if (!dm.hidden) veDanhMuc(); }));
  }

  apDung(BAN_LUU);                                     // đã áp trong xuong2_dong.js; ở đây để "doi" giữ đủ những gì đã lưu
  try { apDung(JSON.parse(localStorage.getItem(KHO))); } catch (e) { console.error('bản nháp động tác hỏng', e); }
  for (const id in DONG) if (!GOC_DONG[id] && !DONG[id].an) themNut(id);
  document.head.append(el('style', { textContent: '#nhom_don{flex-basis:100%;display:flex;flex-direction:column;gap:6px;max-height:40vh;overflow:auto;resize:vertical}#nhom_don>*{flex:none}#nhom_don .phan{display:flex;flex-wrap:wrap;gap:6px;align-items:center}#nhom_don .phan>b{min-width:92px;font-size:12px;opacity:.7}#nhom_don .vk{position:sticky;top:0;background:#eae2d0;padding-bottom:4px;z-index:1}#nhom_don .vk~.phan:last-of-type{border-top:1px solid #bbae91;padding-top:6px}#nhom_don button.on_vk{background:#8a5a12;color:#fff}' }));
  xepNhom();
  theoGoc();

  return { dangBat: () => bat, ve: ve_, cham: () => cham, doi: () => doi, api };
})();
