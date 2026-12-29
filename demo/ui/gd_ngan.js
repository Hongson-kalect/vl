/* Giao diện mới A4b: ngăn phủ cả màn, cột mục bên trái, túi đồ dạng lưới ô (mẫu demo/xem đã duyệt).
   Chỉ đổi phần vẽ: nút vẫn mang data-* cũ nên việc đeo / tháo / dùng chạy qua mã cũ. */
(function () {
  const U = window.UI;
  if (!window.UI_MOI || !U || !document.documentElement.classList.contains('gd')) return;
  const GDN = window.GDN = {}, esc = U.esc, ic = n => `xem/truyen/${n}.webp`;
  // cột mục của menu nhân vật
  const MUC = [['Nhân vật', 'ic_nhan_vat', 'hs', 'chi_so'], ['Quan hệ', 'ic_quan_he', 'hs', 'qh'], ['Nhà, tiền', 'ic_nha_tien', 'hs', 'nha'], ['Túi đồ', 'ic_tui_do', 'tui'], ['Việc đã làm', 'ic_nhiem_vu', 'so', 'viec'], ['Sổ tay', 'ic_sach', 'so', 'st']];
  // menu riêng, không nằm trong menu nhân vật: «Nhật ký» (nút góc trên), «Thiên cơ» (mô phỏng), «Công pháp», «Cảnh giới», «Tuỳ chọn»; không có cột mục
  const soRieng = () => U.st.ngan === 'so' && U.st.tabSo !== 'viec' && U.st.tabSo !== 'st';
  const rieng1 = () => U.st.ngan === 'menu' ? 'Tuỳ chọn' : U.st.ngan === 'kn' ? 'Công pháp' : U.st.ngan === 'mp' ? 'Hệ thống' : soRieng() ? 'Nhật ký' : U.st.ngan === 'hs' && U.st.tabHs === 'canh_gioi' ? 'Cảnh giới' : '';
  const nhomMuc = () => rieng1() ? [] : MUC.filter(m => m[3] !== 'st' || window.STY);
  const dang = () => nhomMuc().findIndex(m => m[2] === U.st.ngan && (U.st.ngan === 'so' ? m[3] === U.st.tabSo : U.st.ngan !== 'hs' || m[3] === (mucHs() === 'cs' ? 'chi_so' : mucHs())));
  const mucHs = () => { const t = U.st.tabHs; return t === 'gp' ? 'nha' : ['qh', 'nha', 'canh_gioi'].includes(t) ? t : dangTab() === 'cs' ? 'cs' : 'chi_so'; };
  function ray() {
    const hop = U.el.ngan.querySelector('.hop'); if (!hop) return;
    let r = hop.querySelector('.gd-ray');
    if (!r) {
      r = document.createElement('nav'); r.className = 'gd-ray';
      hop.appendChild(r);
      r.onclick = e => {
        const b = e.target.closest('[data-muc]'); if (!b) return; const m = nhomMuc()[+b.dataset.muc];
        if (m[2] === 'so') U.st.tabSo = m[3];
        if (m[2] === 'hs') { U.st.gdHs = m[3] === 'cs' ? 'cs' : 'tq'; U.st.tabHs = m[3] === 'cs' ? 'chi_so' : m[3]; U.st.cgXem = ''; }
        if (U.st.ngan === m[2]) U.ngan.ve(); else U.mo(m[2]);
        const nt = U.el.ngan.querySelector('.nt'); if (nt) nt.scrollTop = 0;
      };
    }
    const ds = nhomMuc();
    if (r.dataset.nhom !== String(ds.length)) { r.dataset.nhom = ds.length; r.innerHTML = ds.map((m, i) => `<button data-muc="${i}"><img src="${ic(m[1])}" alt="">${m[0]}</button>`).join(''); }
    hop.classList.toggle('khong-ray', !ds.length);
    // nền riêng theo menu + hoa văn quanh khung (cuon.css)
    hop.dataset.nen = U.st.ngan === 'hs' ? { qh: 'qh', nha: 'nha', gp: 'nha', canh_gioi: 'cg' }[U.st.tabHs] || (mucHs() === 'cs' ? 'cs' : 'hs') : { tui: 'tui', kn: 'kn', so: 'so', mp: 'so' }[U.st.ngan] || 'hs';
    if (!hop.querySelector(':scope>.hv')) hop.insertAdjacentHTML('afterbegin', '<div class="hv" aria-hidden="true"><i class="an"></i><i class="g1"></i><i class="g2"></i><i class="g3"></i><i class="g4"></i><i class="mai"></i><i class="truc"></i><i class="vach"></i></div>');
    let tien = hop.querySelector('.cu-tien'); if (!tien) { tien = document.createElement('span'); tien.className = 'cu-tien'; hop.querySelector('.nd').appendChild(tien); }
    tien.textContent = (window.TH && TH.tenLich ? TH.tenLich() + ' · ' : '') + (window.LO ? LO.tien(S.bac) : S.bac + ' bạc');
    const i = dang(), tua = hop.querySelector('.nd b'), ten = rieng1() || (MUC[i] || [])[0]; if (ten && tua) tua.textContent = ten; r.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
  }
  const ve0 = U.ngan.ve; U.ngan.ve = function () { const x = ve0.apply(this, arguments); if (U.st.ngan) { ray(); gan(); } return x; };

  // ---------- túi ----------
  const NHOM = [['', 'Tất cả'], ['mac', 'Đồ mặc'], ['thuoc', 'Thuốc'], ['lieu', 'Liệu'], ['khac', 'Khác']];
  // hình theo tên món (ui/da/vp_*.webp); không khớp tên thì theo nhóm
  const HINH_TEN = [[/nội đan|yêu đan|tinh hạch|ngọc|tinh thạch/i, 'ngoc'], [/kiếm|đao$|thương$|côn$|chuỳ$|chùy$/i, 'vukhi'], [/thịt/i, 'thit'], [/bí kíp|sách|quyển|phổ/i, 'sach'], [/đan$|đan |hoàn$|thuốc|tán$|cao$/i, 'dan'], [/quặng|sắt|đồng|thiết|khoáng|đá/i, 'khoang'], [/gỗ|mộc|trúc/i, 'go'], [/da |^da|lông|bì/i, 'da'], [/nội đan|yêu đan|tinh hạch|ngọc|tinh thạch/i, 'ngoc'], [/gạo|lúa|lương|ngô|khoai/i, 'luong'], [/rượu|tửu/i, 'ruou'], [/áo|giáp|bào|y phục|giày/i, 'ao'], [/cỏ|thảo|sâm|chi$|hoa|lá|gừng|huyết kiệt|căn|rễ/i, 'thao']];
  const NHOM_HINH = { mac: 'vukhi', thuoc: 'dan', lieu: 'thao', sach: 'sach', khac: 'tui' };
  // icon riêng của vật trong TN (ui/vat, t320); phần yêu thú chung icon theo bộ phận (chữ đầu tên)
  const BO_PHAN = { Vảy: 'vay', Mật: 'mat', Huyết: 'huyet', Nọc: 'noc', Hạch: 'hach', Bì: 'bi', Cốt: 'cot', Chưởng: 'chuong', Vũ: 'vu', Trảo: 'trao', Nhãn: 'nhan', Tâm: 'tam', Vuốt: 'vuot', Giáp: 'giap', Dịch: 'dich' };
  let TEN_MA = null;
  const iconVat = GDN.iconVat = k => {
    if (!window.TN || !TN.nl) return null;
    if (!TEN_MA) { TEN_MA = {}; for (const id in TN.nl) TEN_MA[TN.nl[id].t] = id.replace(/^NL-/, ''); }
    const m = TEN_MA[k]; return !m ? null : `ui/vat/${m[0] === 'Y' ? 'BP_' + BO_PHAN[k.split(' ')[0]] : m}.webp`;
  };
  const hinhVat = GDN.hinhVat = (k, nhom) => { const o = HTR.oCuaVat(k); if (o === 'thu_cuoi') return ic('d_ngua'); if (o === 'vu_khi') return 'ui/da/vp_vukhi.webp'; if (o === 'nhan') return ic('ic_nhan'); if (nhom === 'mac' && /kiếm|đao|thương|côn|gậy|chuỳ|chùy/i.test(k)) return 'vukhi'; const h = HINH_TEN.find(x => x[0].test(k)); return `ui/da/vp_${h ? h[1] : NHOM_HINH[nhom] || 'tui'}.webp`; };
  const nhomCua = k => HTR.oCuaVat(k) ? 'mac' : /đan|thuốc|tán$|hoàn$/i.test(k) ? 'thuoc' : HTR.laNL(k) ? 'lieu' : /bí kíp|sách|quyển/i.test(k) ? 'sach' : 'khac';
  GDN.tui = nutKhac => {
    const vat = [];
    Object.keys(S.tui).forEach(k => { const b = HTR.bk(k); HTR.MAUS.forEach((m, i) => { if (b[m] > 0) vat.push({ k, m, bac: i + 1, so: b[m], nhom: nhomCua(k) }); }); });
    if (window.LO) Object.keys(S.le || {}).forEach(k => { if (!S.tui[k]) vat.push({ k, m: HTR.mauGoc(k), bac: 1, so: 0, nhom: nhomCua(k) }); });
    const loc = U.st.gdLoc || '', hien = vat.filter(v => !loc || v.nhom === loc || (loc === 'khac' && v.nhom === 'sach'));
    let chon = hien.findIndex(v => v.k + '|' + v.m === U.st.gdVat); if (chon < 0) chon = 0;
    const coMau = v => v.m !== 'trang' || HTR.laNL(v.k);
    const o = hien.map((v, i) => `<button class="gd-vat${i === chon ? ' on' : ''}" data-ov="${i}" data-kv="${esc(v.k + '|' + v.m)}" data-mau="${v.m}" aria-label="${esc(v.k)}" style="${coMau(v) ? 'background-color:' + HTR.NEN[v.m] : ''}"><img ${iconVat(v.k) ? 'class="vi" ' : ''}src="${iconVat(v.k) || hinhVat(v.k, v.nhom)}" alt=""><i>${coMau(v) ? '•'.repeat(v.bac) : ''}</i><em>${esc(v.k)}</em>${(window.LO ? LO.dem(v.k, v.so) : v.so) > 1 ? `<b>${window.LO ? LO.dem(v.k, v.so) : v.so}</b>` : ''}</button>`).join('');
    const trong = '<span class="gd-vat rong"></span>'.repeat(Math.max(0, Math.min(HTR.sucChua(), 18) - hien.length));
    const ct = hien.map((v, i) => `<div class="gd-ct" data-ct="${i}"${i === chon ? '' : ' hidden'}><span><b>${esc(v.k)}</b>${coMau(v) ? ` <span class="m">· ${esc(HTR.tenMau(v.k, v.m))}</span>` : ''} <b>${window.LO ? LO.chu(v.k, v.so) : 'x' + v.so}</b></span>${(nutKhac && nutKhac(v.k, v.m)) || HTR.nutVat(v.k, v.m) || '<span class="m">vật phẩm</span>'}</div>`).join('');
    return `<div class="gd-tl"><div class="cd">${toan()}</div><div class="gd-o">${HTR.htmlTb()}</div></div>
      <div class="gd-tp"><div class="gd-loc">${NHOM.map(n => `<button data-nhom="${n[0]}" class="${n[0] === loc ? 'on' : ''}">${n[1]}</button>`).join('')}<span>${HTR.soO()}/${HTR.sucChua()} ô · ${S.bac} bạc</span></div>
      <div class="gd-luoi">${o}${trong}</div>${ct || '<p class="m">Không có món nào trong mục này.</p>'}</div>`;
  };
  // ---------- hồ sơ dạng ô ----------
  const pct = () => { if (!window.TUH || !S.th || !S.th.tien) return null; const t = TUH.thanhNac(S.nac); if (!t || !t.length) return null; return Math.round(t.reduce((a, k) => a + Math.min(100, S.th.tien[k] || 0), 0) / t.length); };
  const o = (icon, gt, nhan, tip) => `<div class="gd-oc"${tip ? ` title="${esc(tip)}"` : ''}><img src="${ic(icon)}" alt=""><span><b>${gt}</b><small>${nhan}</small></span></div>`;
  const TAB = [['tq', 'Tổng quan'], ['dau_an', 'Dấu ấn'], ['danh', 'Danh tiếng'], ['dao_tu', 'Đạo tu']];
  const dangTab = () => { const h = U.st.tabHs; return h === 'chi_so' || h === 'tu_chat' ? (U.st.gdHs || 'tq') : h; };
  const nhomO = (ten, ds, cot) => ds.length ? `<section style="--cot:${cot}"><h4>${ten}</h4><div>${ds.join('')}</div></section>` : '';
  const toan = () => S.hero && window.cdFull ? cdFull(S.hero).replace('data-k="full"', 'data-k="toan"') : '';
  const dong = (nhan, gt, tip) => `<div class="nv-o"${tip ? ` title="${esc(tip)}"` : ''}><span>${nhan}</span><b>${gt}</b></div>`;
  const khungO = (ten, than, lop) => `<section class="khung-o${lop ? ' ' + lop : ''}"><h4>${ten}</h4>${than}</section>`;
  function tongQuan(hangNut) {
    const tv = Object.keys(S.thanh_vien || {}).filter(k => S.thanh_vien[k]), p = pct(), than = [], doi = [];
    than.push(dong('Tên', esc((S.hero && S.hero.ten) || S.ten || 'Bạn')));
    if (S.vai) than.push(dong('Xuất thân', esc(S.vai)));
    if (window.TP) than.push(dong('Thân phận', esc(TP.ds().map(TP.ten).join(', ') || '—')));
    than.push(dong('Thế lực', tv.length ? esc(tv.map(k => (DATA.thu_the_luc[k] || {}).ten || k).join(', ')) : 'chưa theo ai'));
    if (S.dv && window.DV) doi.push(dong('Danh vọng', Math.round(S.dv.tong) + ' · ' + esc(DV.nhan(S.dv.tong))));
    if (window.MD) {
      const dt = MD.dt();
      doi.push(dong('Mị lực', `${Math.round(MD.mi())} · ${esc(MD.nhanMi(MD.mi()))}`));
      doi.push(dong('Đạo tâm', `${Math.round(dt)}/${MD.CF.dt.goc} · ${esc(MD.nhanDt(dt))}`, `tu ×${MD.f(dt).toFixed(2)} · đột phá ×${MD.dpHs(dt).toFixed(2)}`));
    }
    doi.push(dong('Khí vận', S.khi_van));
    if (S.sk) doi.push(dong('Sát khí', Math.round(S.sk * 10) / 10));
    const the = (l, c) => `<span class="nv-the ${c}">${l}</span>`;
    const tt = S.thuong.map(t => the(TT.nhan(t), 'do')).join('') + S.buff.map(b => the(`${STATN[b.chi_so]} ${b.ti_le > 0 ? '+' : ''}${Math.round(b.ti_le * 100)}% (${b.luot_tran ? b.luot_tran + ' trận' : b.ngay + ' th'})`, b.ti_le > 0 ? 'luc' : 'do')).join('');
    const cm = window.CM && S.cm ? (S.cm.ds || []).map(t => the(esc(CM.ten(t.ma)), 'lam')).join('') : '';
    // lời đồn, tiếng xấu, thai kỳ… (dòng phụ của danh vọng): chỉ hiện khi có, giữ nguyên chữ của hệ
    const tam = document.createElement('div'); tam.innerHTML = (window.DV ? DV.html() : '') + (window.TIM ? TIM.html() : '');
    [...tam.querySelectorAll('.m')].map(x => x.textContent.trim()).filter(t => t && !/^danh vọng/.test(t)).forEach(t => doi.push(`<p class="nv-don">${esc(t)}</p>`));
    NV.dam(); const suc = [dong('Khí huyết', Math.floor(S.hp) + '/' + mx('khi_huyet')), dong('Nội lực', NV.max('noi_cong')), dong('Tấn công', Math.round(atk())), dong('Phòng ngự', Math.round(def()))];
    return `<div class="nv-tq">
      <div class="nv-cot">${khungO('Thân thế', than.join(''))}${khungO('Người đời', doi.join(''))}</div>
      <div class="nv-than"><div class="nv-hinh">${toan()}</div><b class="nv-cg">${esc(window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac)}</b>${p == null ? '' : `<div class="nv-thanh" title="tu vi ${p}%"><i style="width:${p}%"></i></div>`}</div>
      <div class="nv-cot">${khungO('Sức chiến', suc.join('') + '<button class="nv-nut" data-gd="cs">Xem mọi chỉ số</button>')}
        ${khungO('Trạng thái', `<div class="nv-tt">${tt + cm || '<span class="m">Lành lặn.</span>'}</div>`)}
        ${hangNut ? `<details class="cg-pop nv-phong"><summary class="nv-nut">Phong thái</summary><div><b>Phong thái</b>${hangNut}</div></details>` : ''}</div>
    </div>`;
  }
  const HANH = { kim: 'ic_kim', moc: 'ic_moc', thuy: 'ic_thuy', hoa: 'ic_hoa', tho: 'ic_tho', phong: 'ic_phong', loi: 'ic_loi', bang: 'ic_bang' };
  const BKI = k => 'ic_' + k;
  const hang = (icon, nhan, gt, tip, thanh) => `<div class="cs-o"${tip ? ` title="${esc(tip)}"` : ''}>${icon[0] === '#' ? `<em style="--mau:${icon}"></em>` : `<img src="${ic(icon)}" alt="">`}<span>${nhan}</span>${thanh == null ? '' : `<i><u style="width:${Math.max(0, Math.min(100, thanh))}%"></u></i>`}<b>${gt}</b></div>`;
  function chiSo() {
    NV.dam(); const o = NV.chiSo(), cong = NV.cong(), so = v => Math.round(v);
    const tip = k => cong[k] ? '+' + Math.round(cong[k] * 100) + '% từ kĩ năng' : '';
    const bk = window.CS && S.cs && CS.dam() ? CS.BK[CS.chinhBK()] : null;
    const can = window.CS && S.cs && CS.dam() ? [['STR', 'Sức mạnh', 'ic_suc_manh'], ['AGI', 'Thân pháp', 'ic_than_phap'], ['VIT', 'Thể chất', 'ic_the_chat'], ['END', 'Bền bỉ', 'ic_ben_bi'], ['PER', 'Cảm giác', 'ic_cam_giac'], ['SPR', 'Tinh thần', 'ic_tinh_than']]
      .map(x => hang(x[2], x[1] + (bk && x[0] === bk[0] ? ' ◆' : bk && x[0] === bk[1] ? ' ◇' : ''), Math.floor(S.cs[x[0]]), bk && x[0] === bk[0] ? 'chỉ số chính của binh khí chủ tu' : bk && x[0] === bk[1] ? 'chỉ số phụ của binh khí chủ tu' : '')) : [];
    const thanh = [hang('ic_khi_huyet', 'Khí huyết', Math.floor(S.hp) + '/' + mx('khi_huyet'), tip('khi_huyet')), hang('ic_noi_luc', 'Nội lực', NV.max('noi_cong'), tip('noi_cong')), hang('ic_tinh_luc', 'Tinh lực', Math.floor(S.tam) + '/' + mx('tam_luc'))];
    const chien = [hang('ic_tan_cong', 'Tấn công', so(atk()), tip('tan_cong')), hang('ic_phong_ngu', 'Phòng ngự', so(def()), tip('phong_ngu')), hang('ic_toc_do', 'Tốc độ', so(o.toc_do), tip('toc_do')),
      hang('ic_hoi_tam', 'Hội tâm', so(o.hoi_tam), tip('hoi_tam')), hang('ic_chinh_xac', 'Chính xác', so(o.chinh_xac), tip('chinh_xac')), hang('ic_ne_tranh', 'Né tránh', so(o.ne_tranh), tip('ne_tranh')),
      hang('ic_thuong', 'Xuyên giáp', so(o.xuyen_giap * 100) + '%'), hang('ic_huyet_ngoc', 'Hút máu', so(o.hut_mau * 100) + '%')];
    if (window.TRAN) ['the_max', 'khang', 'st_chuan', 'the_dau', 'kinh'].forEach(k => { const v = TRAN.cua(k); if (v) chien.push(hang('#a8321f', TRAN.ten(k), '+' + TRAN.so(k, v), TRAN.chu(k))); });
    const th = window.KN ? KN.thucHai() : null, ngo = window.TUH ? TUH.ngo() : S.ngo, tu = [];
    if (ngo != null) tu.push(hang('ic_ngo_tinh', 'Ngộ tính', ngo + ' · ' + (ngo >= 75 ? 'thiên kiêu' : ngo >= 55 ? 'khá' : ngo >= 35 ? 'thường' : 'kém')));
    tu.push(hang('ic_khi_van', 'Khí vận', S.khi_van));
    if (th) tu.push(hang('ic_thuc_hai', 'Thức hải', th.dung + '/' + th.max));
    if (window.TM) tu.push(hang('ic_linh_giac', 'Linh giác', TM.co() ? TM.lg() : 'chưa mở'));
    tu.push(hang('ic_sat_khi', 'Sát khí', Math.round(S.sk || 0)));
    const nghe = window.NGHE ? [['y', 'Y thuật', 'ic_y_thuat'], ['dan', 'Luyện đan', 'ic_luyen_dan'], ['ren', 'Rèn đúc', 'ic_ren_duc']].map(x => { const b = NGHE.bac(S, x[0]); return hang(x[2], x[1], b ? 'bậc ' + b : 'chưa'); }) : [];
    const tran = NV.tran(), tc = (k, icon) => hang(icon, NV.TEN_TC[k] || k, S.tc[k], 'tư chất, trần ' + tran, S.tc[k] / tran * 100);
    const CS_TAB = [['suc', 'Sức mạnh', `<div class="cs-cot">${khungO('Thanh chính', thanh.join(''))}${can.length ? khungO('Căn cốt', can.join('')) : ''}</div><div class="cs-cot">${khungO('Chiến đấu', chien.join(''))}</div><div class="cs-cot">${khungO('Tu hành', tu.join(''))}${nghe.length ? khungO('Nghề', nghe.join('')) : ''}</div>`],
      ['chat', 'Tư chất', `<div class="cs-cot">${khungO('Hành', NV.NT.map(k => tc(k, HANH[k] || { am: '#4a3560', quang: '#e8c25a' }[k] || '#9a9080')).join(''))}</div><div class="cs-cot">${khungO('Binh khí', NV.BK.map(k => tc(k, BKI(k))).join(''))}</div>`]];
    const dang = CS_TAB.find(x => x[0] === U.st.csTab) || CS_TAB[0];
    return `<div class="gd-tabs">${CS_TAB.map(x => `<button class="${x === dang ? 'on' : ''}" data-cstab="${x[0]}">${x[1]}</button>`).join('')}</div><div class="cs-man cs-${dang[0]}">${dang[2]}</div>`;
  }
  GDN.ho = (hangNut, chiTiet) => {
    const p = pct(), t = dangTab(), rieng = t === 'qh' || t === 'nha' || t === 'gp' || t === 'canh_gioi';
    if (rieng) { const d = document.createElement('div'); d.innerHTML = chiTiet; if (t === 'qh') theNguoi(d.lastElementChild || d); const nut = (x, on, k) => `<button class="${on ? 'on' : ''}" data-${k}="${x[0]}">${x[1]}</button>`; const con = t === 'nha' || t === 'gp' ? `<div class="gd-tabs gd-rieng">${[['nha', 'Nhà, tiền'], ['gp', 'Gia phả']].map(x => nut(x, x[0] === t, 'hs')).join('')}</div>` : t === 'canh_gioi' ? `<div class="gd-tabs gd-rieng">${[['cg', 'Cảnh giới'], ['dp', 'Đột phá']].map(x => nut(x, (U.st.cgXem === 'dp') === (x[0] === 'dp'), 'cg')).join('')}</div>` : ''; return `<div class="gd-nd gd-rong">${con}<div class="gd-than gd-ct2">${d.lastElementChild ? d.lastElementChild.innerHTML : chiTiet}</div></div>`; }
    if (t === 'cs') return `<div class="gd-nd gd-rong"><div class="gd-than">${chiSo()}</div></div>`;
    const d = document.createElement('div'); d.innerHTML = chiTiet;
    const than = t === 'tq' ? tongQuan(hangNut) : `<div class="gd-ct2">${d.lastElementChild ? d.lastElementChild.innerHTML : chiTiet}</div>`;
    const ben = t === 'tq' ? '' : `<aside class="gd-the"><div class="cd">${toan()}</div><b class="nv-cg">${esc(window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac)}</b></aside>`;
    const tabs = `<div class="gd-tabs">${TAB.map(x => `<button class="${x[0] === t ? 'on' : ''}" ${x[0] === 'tq' ? `data-gd="${x[0]}"` : `data-hs="${x[0]}"`}>${x[1]}</button>`).join('')}</div>`;
    return `<div class="gd-nd${ben ? '' : ' gd-rong'}">${tabs}<div class="gd-hai">${ben}<div class="gd-than">${than}</div></div></div>`;
  };
  // «Người đã biết bạn»: thẻ chân dung thay cho danh sách chữ (cùng điều kiện, cùng thứ tự với ngan_keo.js)
  function theNguoi(goc) {
    const h = [...goc.querySelectorAll('h3')].find(x => /Người đã biết bạn/.test(x.textContent)); if (!h) return;
    const ds = NPCS.filter(p => !p.vo && (p.hc || p.th || nhanRaNpc(p))), o = [...goc.children].slice([...goc.children].indexOf(h) + 1).slice(0, ds.length);
    if (!ds.length || o.length !== ds.length) return;
    const luoi = document.createElement('div'); luoi.className = 'cu-luoi';
    o.forEach((d, i) => {
      const p = ds[i], tag = d.querySelector('.tag'), b = document.createElement('button');
      b.className = 'cu-the'; b.dataset.nguoi = p.id; b.title = d.textContent.replace(/\s+/g, ' ').trim();
      b.innerHTML = `<span class="cu-mat"><span class="cdp" data-cd="${p.id}" data-k="bust"></span></span><b>${esc(p.ten)}</b><small>${esc(p.cv || '')}</small>${tag ? tag.outerHTML : ''}`;
      d.remove(); luoi.appendChild(b);
    });
    h.after(luoi);
  }
  // «Nhà, tiền» chỉ để xem và quản người (chốt 2026-12-27): việc phải đi làm (mua bán, xây, thuê, kho, vườn) nằm ở địa điểm trên bản đồ (ui/nha_ngoai.js).
  // Nút quản lý lấy nguyên từ NHA.html() (giữ tay bấm đã gắn), nút ngoài bản đồ thì bỏ.
  const VAI = { lam: 'Người làm', vien: 'Hộ viện', hau: 'Người hầu', hau2: 'Người hầu', hau3: 'Người hầu', su: 'Gia sư', tt: 'Tuỳ tùng' };
  const mat = id => `<span class="nha-mat"><span class="cdp" data-cd="${id}" data-k="bust"></span></span>`;
  function theNha(nt) {
    const goc = nt.querySelector('.gd-ct2'); if (!goc || goc.querySelector('.nha-the') || !window.NHA) return;
    const nut = [...goc.querySelectorAll('[data-nha]')], lay = re => nut.filter(b => re.test(b.dataset.nha));
    const h = S.gd && S.gd.nha && S.gd.nha[S.nhaO], luoi = document.createElement('div'); luoi.className = 'nha-the';
    const the = (ten, html) => { const c = document.createElement('section'); c.className = 'khung-o'; c.innerHTML = `<h4>${ten}</h4>${html || ''}`; luoi.appendChild(c); return c; };
    const hangNut = (c, ds, nhan) => { if (!ds.length) return; if (nhan) c.insertAdjacentHTML('beforeend', `<p class="nha-nhan">${nhan}</p>`); const d = document.createElement('div'); d.className = 'nha-nut'; d.append(...ds); c.appendChild(d); };
    if (!h) the('Nhà cửa', '<p class="nha-nhan">Bạn chưa có nhà. Ra chợ tìm chỗ mua.</p>');
    else {
      const ct = h.ct || {}, kho = h.kho || { an: 0, bac: 0 }, tc = [['vuon', 'Vườn'], ['trai', 'Trại'], ['xuong', 'Xưởng'], ['tro', 'Nhà trọ'], ['gac', 'Phòng gác']].filter(x => ct[x[0]]).map(x => x[1]);
      const nha = the('Nhà cửa', dong('Nơi ở', esc(NODE[h.nut].ten)) + dong('Nền số', h.so) + dong('Mức nhà', h.muc + '/' + (NHA.gioiHan(h.nut)[1] || 1)) + dong('Vốn đã bỏ', (NHA.von ? NHA.von(h) : 0) + ' bạc')
        + dong('Công trình', tc.join(', ') || 'chưa có') + dong('Kho lương', kho.an + ' phần') + dong('Bạc cất', kho.bac + ' bạc'));
      hangNut(nha, lay(/^(mo:|ltchon:|vgiu|vbo)/));
      const nhaNguoi = h.ds.filter(i => i !== 'nc' && NPCS[i] && !NPCS[i].chet);
      const ng = Object.keys(VAI).filter(k => h[k] != null && NPCS[h[k]]);
      const nguoi = the('Người trong nhà', `<p class="nha-nhan">${nhaNguoi.length ? 'Người nhà' : 'Người nhà: chỉ mình bạn'}</p>`
        + nhaNguoi.map(i => `<div class="nha-ng">${mat(i)}<span><b>${esc(NPCS[i].ten)}</b></span></div>`).join('')
        + `<p class="nha-nhan">${ng.length ? 'Gia đinh' : 'Chưa thuê ai'}</p>`
        + ng.map(k => `<div class="nha-ng" data-gdinh="${k}">${mat(h[k])}<span><b>${esc(NPCS[h[k]].ten)}</b><small>${VAI[k]}${NHA.luong ? ' · ' + NHA.luong(NPCS[h[k]], k) + ' bạc/tháng' : ''}</small></span></div>`).join(''));
      ng.forEach(k => { const b = lay(new RegExp('^thoi:' + k + '$'))[0]; if (b) { b.textContent = 'Cho nghỉ'; nguoi.querySelector(`[data-gdinh="${k}"]`).appendChild(b); } });
      const bang = [...goc.querySelectorAll('.tb-dong')];   // bảng tuyển đang treo: duyệt người ngay trong menu
      if (bang.length) the('Đơn xin việc', '').append(...bang);
      const sai = the('Phân việc', '');
      if (h.sai) sai.insertAdjacentHTML('beforeend', '<p class="nha-nhan">Người hầu đang đi, tháng sau về.</p>');   // sai người hầu: ở «Nhà của bạn» trên bản đồ (nha_ngoai.js)
      hangNut(sai, lay(/^ttchu:/), 'Tuỳ tùng theo ai');
      hangNut(sai, lay(/^hoc:/), 'Gia sư dạy ai');
      if (sai.children.length === 1) sai.remove();
      // đề xuất của người nhà, quỹ chung, ở nhờ, việc đang làm thuê: giữ nguyên dòng chữ kèm nút
      const khac = [...new Set(lay(/^(qn_(?!o:)|xin_du|xin_nua|xin_khong|nghilam)/).map(b => b.closest('.row, .m') || b))].filter(x => !x.closest('.nha-the'));
      if (khac.length) the('Việc trong nhà', '').append(...khac);
    }
    goc.innerHTML = ''; goc.appendChild(luoi);
  }
  function ganHs(nt) {
    if (U.st.tabHs === 'nha') theNha(nt);
    nt.querySelectorAll('[data-cstab]').forEach(b => b.onclick = () => { U.st.csTab = b.dataset.cstab; U.ngan.ve(); nt.scrollTop = 0; });
    nt.querySelectorAll('[data-cg]').forEach(b => b.onclick = () => { U.st.cgXem = b.dataset.cg === 'dp' ? 'dp' : ''; U.ngan.ve(); nt.scrollTop = 0; });
    nt.querySelectorAll('[data-gd]').forEach(b => b.onclick = () => { U.st.gdHs = b.dataset.gd; U.st.tabHs = 'chi_so'; U.ngan.ve(); nt.scrollTop = 0; });
    const hang = nt.querySelector('#b_at') && nt.querySelector('#b_at').closest('.row'); if (!hang || hang.querySelector('.gd-chon')) return;
    const them = (nhan, ds, dang, chon) => { const s = document.createElement('select'); s.className = 'gd-chon'; s.setAttribute('aria-label', nhan); s.innerHTML = ds.map(x => `<option value="${x[0]}"${x[0] === dang ? ' selected' : ''}>${esc(nhan === 'Tu' ? 'Tu: ' + x[1] : x[1])}</option>`).join(''); s.onchange = () => chon(s.value); hang.appendChild(s); };
    if (window.CS && window.NV && S.cs && CS.dam()) them('Tu', ['quyen', 'gay', 'kiem', 'dao', 'thuong', 'chuy', 'doan'].map(k => [k, NV.TEN_TC[k] || k]), CS.chinhBK(), k => { CS.chon(k); U.ngan.ve(); });
    const the = [...hang.querySelectorAll('[data-the]')];
    if (the.length) them('Thể hiện', the.map(b => [b.dataset.the, b.textContent]), String(CY.eff()), v => the.find(b => b.dataset.the === v).click());
  }
  function gan() {
    const nt = U.el.ngan.querySelector('.nt'); if (nt && U.st.ngan === 'hs') { nt.querySelectorAll('[data-nguoi]').forEach(b => b.onclick = () => { if (window.XEMNG) { U.ngan.dong(); XEMNG.mo(+b.dataset.nguoi); } }); return ganHs(nt); } if (!nt || U.st.ngan !== 'tui') return;
    nt.querySelectorAll('[data-nhom]').forEach(b => b.onclick = () => { U.st.gdLoc = b.dataset.nhom; U.ngan.ve(); });
    nt.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => {
      U.st.gdVat = b.dataset.kv;
      nt.querySelectorAll('[data-ov]').forEach(x => x.classList.toggle('on', x === b));
      nt.querySelectorAll('[data-ct]').forEach(x => x.hidden = x.dataset.ct !== b.dataset.ov);
    });
  }
  // rời menu Cảnh giới thì lần sau mở hồ sơ lại là nhân vật
  const roi = () => { if (U.st.tabHs === 'canh_gioi') U.st.tabHs = 'chi_so'; }, dong0 = U.ngan.dong, mo0 = U.ngan.mo;
  U.ngan.dong = function () { roi(); return dong0.apply(this, arguments); };
  U.ngan.mo = function (k) { if (k !== 'hs') roi(); return mo0.apply(this, arguments); };
})();
