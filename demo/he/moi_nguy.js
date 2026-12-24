/* MNG — mối nguy đầu ván theo xuất thân (the_gioi/183 §3.4, đợt X5–X8, bước 6.7). Nạp sau so_tay.js, trước van_moi.js. Tắt: ?mn=0. Mọi số TẠM (CF).
   Gieo MỘT lần lúc vào ván mới (VAN.vao gọi MNG.gieo). Không có S.mng (bản lưu cũ, bộ kiểm không ghi VAN.ep.mn, ?mn=0) thì cả tệp đứng yên.
   S.mng = { n: làng đầu, m1: { loai, ap: tháng ập tới, xong, ket, … }, m2: { ap, n, … }, nghe: { m1 | m2: { tu: nguồn, t: tháng nghe } } }. Tháng đếm từ 0: 5 = lúc sang tháng 6.
   Mối 1, riêng của xuất thân (xuat_than.json «nguy»):
     no_lo   thợ rèn: khoản vay tiền trang ghi như đã vay 8 tháng, luật tien_trang.js siết lúc sang tháng 6.
     thue    dược đồng: thuế nặng (mối 2 của các xuất thân khác) tới sớm, tháng 6. Thiết kế đầu là «thầy chủ y quán trọng thương», nhưng đo 20 hạt chỉ 1 hạt thầy chết khi không ai can thiệp (người tốt bụng quanh đó chữa không lấy tiền), dưới mức 80 % của 183 §3.4 nên theo đường lui ghi ở đó.
     gom_phu con nhà tội đày: sự kiện BD-06 trong khung su_kien_tg.js; dân tội tịch cùng làng cũng bị gom, tự cân nhắc qua CN. Chỉ có ở bản Đại Dực (cần chinh_sach.js).
   Mối 2, thuế nặng ở làng đầu: đặt thuế cao và người đứng đầu tham lúc tạo ván, rồi dùng đúng mẫu BD-04 «dân bỏ đi»; tệp này giữ cho đồng hồ của làng không đầy sớm, tới tháng đã gieo thì gieo sự kiện (vẫn cần thuế còn nặng và có nơi kề đỡ khổ hơn).
   Mối 3 (kẻ thèm muốn, an_y.js) không gieo, chỉ đếm (S.mng.m3).
   Khí vận đầu ván theo xuất thân: S.kv0, sinh_hoat.js hồi về mức này. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.TH || !window.LOI || /[?&]mn=0(&|$)/.test(location.search)) return;
  const CF = {
    ap: 5, tin: [1, 3], dauHieu: 1,                  // mối 1 ập tới lúc sang tháng 6; tin ở tháng 2 (§3.5) và nhắc lại ở tháng 4 (§3.4); dấu hiệu trước một tháng
    noT: -8,                                          // khoản vay như có từ 8 tháng trước (người dùng chốt 2026-12-23)
    thue: 95, ap2: [6, 7, 8], tin2: 2,                // thuế làng đầu; mối 2 ập tới lúc sang tháng 7–9 theo hạt; tin trước hai tháng
    phuThang: 3, chuoc: 2, matPhu: 0.5, tron: 1.1, luatTron: 0.3, phanPhu: 0.8, luyenGio: 8,   // đi phu mấy tháng; giá chuộc (× mức sống tháng); một tháng phu mất ngần này mức sống; nguy khi trốn; phần tinh lực mỗi tháng việc phu lấy mất; giờ luyện thân từ việc nặng
    truyTh: 55,                                       // thù của quan phủ khi người chơi bị truy nã (cổng giữ người từ 40)
    tuoi: 2,                                          // số người cùng làng nêu trong Hồ sơ
  };
  const MNG = window.MNG = { CF, dem: {} }, idx = () => TH.idx(), t = (k, b) => LOI.t('nguy.' + k, b), rb = (...a) => RNG.bam(['mng', S.hat].concat(a).join('|')), dem = k => { MNG.dem[k] = (MNG.dem[k] || 0) + 1; };
  const song = p => p && !p.vo && !p.chet && !p.dead, ngam = () => !!(window.TG && TG.ngam), ten = n => (NODE[n] || {}).ten || n, L = p => CN.L(p), dan = n => NPCS.filter(p => song(p) && p.node === n);
  const tenThang = i => TH.lich(i * TH.CF.ngayThang + 1).thang, bat = () => !!(S && S.mng);
  const PHU = 'BD-06', coKhung = () => !!(window.SKT && SKT.NGOAI && SKT.D.mau[PHU] && window.CSN && window.TP && TP.batToi && window.LAO && window.STL);

  // ---------- người chơi biết gì ----------
  // nguồn: giay (giấy nợ), lang (tin trong làng), dau (dấu hiệu), mp (mô phỏng). Mô phỏng thấy tận nơi nên thay nguồn cũ
  const nghe = (m, tu) => { const o = S.mng.nghe; if (!o[m] || tu === 'mp' && o[m].tu !== 'mp') o[m] = { tu, t: idx() }; };
  // chuyện của chính người chơi: ghi nhật ký cả trong mô phỏng (báo cáo lấy từ đó), kèm một mục trong Sổ thiên cơ
  const bao = (m, k, b, lop) => { const s = t(k, b); log(s, lop || 'a'); if (typeof themTin === 'function') themTin({ t: s, nguon: 'nghe_ngong', ro: true, node: S.mng.n, khoa: 'nguy:' + m }); };
  // mô phỏng chạy trên bản sao nên không ghi được vào S của ván thật: để tạm ở đây, MP.chay (bọc bên dưới) nhận rồi xoá ngay
  let mpThay = null;
  const toi = m => { if (ngam() && mpThay) mpThay[m] = 1; };
  MNG.daNghe = m => bat() && !!S.mng.nghe[m];
  MNG.coTin = () => bat() && (S.tin || []).some(x => x.khoa && String(x.khoa).startsWith('nguy:'));

  // ---------- gieo ----------
  const gieoNo = m => { if (!window.TTR) return false; S.vayT = { no: TTR.hanMuc(S), t: CF.noT }; m.no = S.vayT.no; nghe('m1', 'giay'); return true; };
  const gieoPhu = (m, n) => {
    if (!coKhung()) return false; const e = SKT.gieo(PHU, 'phu:' + n, n, 1, { ap: m.ap, dinh: {} });
    delete S.sktg.nam[1][PHU];   // chuyện gieo sẵn không chiếm suất sự kiện trong năm của thế giới
    m.eid = e.id; return true;
  };
  const gieoThue = (n, ap) => {
    if (!window.CSN || !window.SKT || !CSN.co(n)) return null; const o = CSN.tao(n), p = o.dau != null ? NPCS[o.dau] : null; o.v.thue = Math.max(o.v.thue, CF.thue);
    if (p) { p.tinh = p.tinh || []; if (!p.tinh.includes('tham')) p.tinh.push('tham'); (p.tag_w = p.tag_w || {}).tham = 1; }
    return { loai: 'thue', n, ap: ap || CF.ap2[Math.floor(rb('ap2') * CF.ap2.length)] };
  };
  // thuế nặng làm mối 1 thì dân phải có chỗ đỡ khổ hơn để đi: làng có nơi kề đã khổ sẵn lúc đầu ván thì dễ trượt tháng 6
  MNG.hopLang = n => !(XT.cua('nguy') === 'thue' && window.CSN && window.SKT && CSN.co(n)) || Object.keys(ADJ[n] || {}).every(m => !NODE[m] || !(SKT.kho(m) > 0));
  MNG.gieo = n => {
    const loai = XT.cua('nguy'); S.mng = { n, nghe: {}, m3: 0 };
    const kv = XT.cua('khi_van'); S.kv0 = Array.isArray(kv) ? kv[0] + Math.floor(rb('kv') * (kv[1] - kv[0] + 1)) : kv; S.khi_van = S.kv0;
    if (loai === 'thue') { const m = gieoThue(n, CF.ap); if (m) S.mng.m1 = m; return; }
    const m = { loai, ap: CF.ap }, F = { no_lo: gieoNo, gom_phu: gieoPhu }[loai]; if (F && F(m, n)) S.mng.m1 = m;
    const m2 = gieoThue(n); if (m2) S.mng.m2 = m2;
  };
  const tenDau = n => { const p = window.CSN && CSN.co(n) ? CSN.dau(n) : null; return p ? p.ten : t('thue.vo_chu'); };
  // ba, bốn câu mở đầu theo xuất thân (183 §3.9); bien của mối 1 đi kèm
  MNG.moDau = X => {
    const m = (S.mng || {}).m1 || {}, b = { noi: ten(S.nha), no: Math.ceil(m.no || 0), thang: tenThang(CF.ap), ten: tenDau(S.nha) }, r = [];
    for (let i = 1; i <= 4; i++) { const k = X.mo_dau_khoa + '.' + i; if (LOI.co(k) && (i !== 3 || (S.mng || {}).m1)) r.push(LOI.t(k, b)); }   // câu 3 nói về mối 1: không gieo được thì bỏ
    return r;
  };

  // ---------- truy nã người chơi: cổng của quan phủ và của trấn kề giữ lại (cong_chan.js đọc thù của chủ cổng) ----------
  MNG.truyNc = () => {
    if (!bat()) return; const n = S.mng.n, ks = new Set([window.SHU && SHU.hc(n)]), tr = window.VAN && VAN.tranKe(n), g = tr && window.CC && CC.congNut(tr); if (g && g.k) ks.add(g.k);
    ks.forEach(k => { if (!k) return; const q = S.qh[k] || (S.qh[k] = { hc: 0, th: 0 }); q.th = Math.max(q.th || 0, CF.truyTh); });
  };

  // ---------- gom phu ----------
  const ePhu = () => (window.SKT ? SKT.ds().find(e => e.mau === PHU && e.pha !== 'het') : null) || null;
  const giaChuoc = MNG.giaChuoc = ai => Math.max(1, Math.round((ai === S ? SK.luong(S) : L(ai)) * CF.chuoc)), coGiay = ai => Object.values(ai.giay || {}).some(h => h > S.ngay);
  // người giữ sổ gạch tên: người của thế lực đứng đầu làng, đủ thân (cùng luật bảo lãnh giấy thông hành)
  const guiSo = (ai, n) => LAO.baoLanh(ai, CSN.chu(n)) || null;
  if (window.CN) {
    const nh = c => L(c.a) * 0.05;
    CN.dangKyHD('phu_chuoc', { nhu: 'su_kien', loi: ['an_toan'], hai: ['giu_tien'], nhieu: nh });
    CN.dangKyHD('phu_tron', { nhu: 'su_kien', loi: ['an_toan'], hai: ['viec_nguy', 'phep_nuoc'], nhieu: nh });
  }
  // một người tội tịch cân nhắc: chịu đi (mốc 0), nộp bạc chuộc, hay trốn. Có người gạch tên hoặc có giấy thì khỏi tính
  MNG.canPhu = (p, n) => {
    if (coGiay(p)) return 'giay'; if (guiSo(p, n)) return 'gach';
    const v = giaChuoc(p), gia = L(p) * CF.matPhu * CF.phuThang, ds = [{ id: 'di', diem: 0 }];
    if ((p.bac || 0) >= v) ds.push({ id: 'chuoc', diem: CN.xet(p, 'phu_chuoc', { khoa: 'phu', gia, so: v }).diem });
    ds.push({ id: 'tron', diem: CN.xet(p, 'phu_tron', { khoa: 'phu', gia, nguy: L(p) * CF.tron, luat: CF.luatTron }).diem });
    return CN.chon(ds).id;
  };
  const tronNpc = (p, n) => {
    const m = Object.keys(ADJ[n] || {}).filter(x => NODE[x]).sort((a, b) => ADJ[n][a] - ADJ[n][b]).find(x => !window.CC || !CC.npcDi || CC.npcDi(p, x)); if (m) p.node = m;
    p.toiNV = { loai: 'phu', ngay: S.ngay, node: n }; if (window.TNP && TNP.them) TNP.them('truy', p, n);   // tội trốn phu: quan treo thưởng, ai nghe tin thì bắt được
  };
  const diemDanh = e => {
    for (const p of dan(e.node)) if (TP.toi(p) && !((p.giam || 0) > S.ngay) && !p.bcoc) {
      const c = MNG.canPhu(p, e.node); e.tham[p.id] = c; dem('npc_' + c);
      if (c === 'chuoc') { const v = giaChuoc(p); p.bac -= v; STL.thu(CSN.chu(e.node), v); } else if (c === 'tron') tronNpc(p, e.node);
    }
  };
  const giaiDi = e => {
    let so = 0; const han = S.ngay + CF.phuThang * TH.CF.ngayThang;
    for (const id in e.tham) if (id !== 'nc' && e.tham[id] === 'di') { const p = NPCS[id]; if (!song(p) || (p.giam || 0) > S.ngay) continue; p.node = e.node; p.giam = han; p.phu = 1; p.di = null; p.kh = null; so++; }
    dem('giai_di'); e.so = so; const b = { noi: ten(e.node), so }; if (S.node === e.node || !ngam()) { if (S.node === e.node) log(t('gom_phu.giai', b), 'b'); }
    giaiNc(e);
  };
  const giaiNc = e => {
    const m = S.mng && S.mng.m1; if (!m || m.eid !== e.id || m.xong || !TP.toi(S)) return; let c = e.tham.nc;
    if (!c && coGiay(S)) { c = 'giay'; log(t('gom_phu.nc_giay'), 'g'); }
    if (!c && (S.node !== e.node || (window.DIO && DIO.ngoai()))) { c = 'vang'; MNG.truyNc(); log(t('gom_phu.nc_vang', { noi: ten(e.node) }), 'b'); }
    if (!c) { c = 'di'; S.phu = { den: idx() + CF.phuThang, n: e.node }; S.giam_den = S.ngay + CF.phuThang * TH.CF.ngayThang + 1; S.dd = 'hub'; S.npc = null; log(t('gom_phu.nc_di', { so: CF.phuThang }), 'b'); }
    e.tham.nc = c; m.xong = 1; m.ket = c; toi('m1'); dem('nc_' + c);
  };
  if (window.SKT && SKT.NGOAI) SKT.NGOAI[PHU] = {
    dongHo: () => { },   // chỉ gieo lúc tạo ván, chưa có đồng hồ
    gieo: () => null,
    buoc: (e, i) => {
      if (!coKhung()) return SKT.xong(e, 'tat');
      if (i >= e.ap + CF.phuThang) { for (const id in e.tham) if (id !== 'nc' && NPCS[id]) delete NPCS[id].phu; if (S.node === e.node) log(t('gom_phu.ve', { noi: ten(e.node) }), 'm'); return SKT.xong(e, 'xong'); }
      if (e.pha === 'chuan_bi' && i >= e.ap - CF.dauHieu) { SKT.sangPha(e, 'diem_danh'); diemDanh(e); }
      if (e.pha === 'diem_danh' && i >= e.ap) { giaiDi(e); SKT.sangPha(e, 'dien_ra'); }
    },
  };
  // người chơi đang đi phu: mỗi tháng việc phu lấy phần lớn tinh lực, thân thể rắn thêm, có cơm quan
  const thangPhu = () => {
    const o = S.phu; if (!o || S.chet) return;
    if (idx() >= o.den) { delete S.phu; delete S.giam_den; log(t('gom_phu.nc_ve', { noi: ten(o.n) }), 'g'); return; }
    S.tam *= 1 - CF.phanPhu; if (window.CS && CS.luyen) CS.luyen('phu', { VIT: 0.8, END: 0.6, STR: 0.3 }, CF.luyenGio);
    log(t('gom_phu.nc_thang', { so: o.den - idx() }), 'm');
  };
  if (typeof window.di === 'function') { const d0 = window.di; window.di = di = function () { if (S.phu) { log(t('gom_phu.khong_di'), 'b'); if (typeof render === 'function') render(); return; } return d0.apply(this, arguments); }; }

  // ---------- theo dõi mỗi tháng ----------
  const truoc = () => {   // chạy trước mọi hệ của tháng mới
    const s = S.mng, i = idx(); if (s.m1 && s.m1.loai === 'no_lo') s.m1.con = S.vayT && S.vayT.t === CF.noT ? 1 : 0;   // trước khi tiền trang tính lãi: còn nợ hay đã trả
    if (S.phu && i < S.phu.den && window.SK && SK.gia) S.bac += SK.gia(S, 0);
    for (const m of [s.m1, s.m2]) if (m && m.loai === 'thue' && !m.xong && window.SKT) {   // chưa tới tháng thì đồng hồ «dân bỏ đi» của làng không đầy; tới tháng thì gieo, không chiếm suất trong năm của thế giới
      const g = S.sktg && S.sktg.dh, k = 'nut:' + m.n, ng = SKT.D.mau['BD-04'].nguong; if (!g) return;
      if (i < m.ap - 1) { if ((g[k] || 0) > ng - 3) g[k] = ng - 3; }
      else if (!SKT.o(m.n, 'BD-04') && SKT.noiNhan(m.n).length) { const nam = S.sktg.nam[1], cu = nam['BD-04']; SKT.gieo('BD-04', k, m.n, 1, {}); if (cu) nam['BD-04'] = cu; else delete nam['BD-04']; delete g[k]; }
    }
  };
  // thuế nặng: tin lan từ người trong làng; mối 1 (dược đồng) thì người ở cùng làng được báo như các mối 1 khác
  const sauThue = (m, i, ma) => {
    if (m.xong) return; const id = 'nguy_thue', e = window.SKT && SKT.o(m.n, 'BD-04'), b = { noi: ten(m.n), ten: tenDau(m.n), thang: tenThang(m.ap) };
    if (ma === 'm1') { if (CF.tin.includes(i)) { nghe(ma, 'lang'); bao(ma, 'thue.tin', b); } if (i === m.ap - CF.dauHieu) { nghe(ma, 'lang'); bao(ma, 'thue.dau', b, 'b'); } }
    else { if (i === m.ap - CF.tin2) TL.tao({ id, t: t('thue.tin', b), node: m.n, nong: 0.1, loai: 'su_kien' }); const x = (S.tin_tg || {})[id]; if (x && x.nc != null) nghe(ma, 'lang'); }
    if (e && e.pha === 'dien_ra') { m.xong = 1; m.luc = i; m.ket = 'bo_di'; toi(ma); dem('dan_bo_di'); if (S.node === m.n) log(t('thue.toi', b), 'b'); }
    else if (i > m.ap + 6) { m.xong = 1; m.ket = 'khong_toi'; dem('thue_khong_toi'); }
  };
  const sauM1 = (m, i) => {
    if (m.loai === 'thue') return sauThue(m, i, 'm1'); if (m.xong) return; const tin = CF.tin.includes(i), dau = i === m.ap - CF.dauHieu;
    if (m.loai === 'no_lo') {
      if (!S.vayT || S.vayT.t !== CF.noT) { m.xong = 1; if (m.con) { m.ket = 'siet'; toi('m1'); dem('siet'); } else { m.ket = 'tra'; dem('tra'); } return; }
      const b = { no: Math.ceil(S.vayT.no), thang: tenThang(m.ap) }; if (tin) bao('m1', 'no_lo.tin', b); if (dau) bao('m1', 'no_lo.dau', b, 'b');
    } else if (m.loai === 'gom_phu') {
      const b = { noi: ten(S.mng.n), thang: tenThang(m.ap), bac: giaChuoc(S) }; if (tin) { nghe('m1', 'lang'); bao('m1', 'gom_phu.tin', b); } if (dau) { nghe('m1', 'dau'); bao('m1', 'gom_phu.dau', b, 'b'); }
    }
  };
  MNG.sau = () => { const s = S.mng, i = idx(); if (s.t === i) return; s.t = i; if (s.m1) sauM1(s.m1, i); if (s.m2) sauThue(s.m2, i, 'm2'); };
  const loi = e => { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); };
  const t0 = TH.npcThang; TH.npcThang = function () {
    if (!bat()) return t0.apply(this, arguments);
    try { truoc(); } catch (e) { loi(e); }
    const r = t0.apply(this, arguments);
    try { MNG.sau(); thangPhu(); } catch (e) { loi(e); }
    return r;
  };
  if (window.AY && AY.mo) { const a0 = AY.mo; AY.mo = function (o) { if (bat() && o && o.loai === 'them') S.mng.m3++; return a0.apply(this, arguments); }; }   // mối 3: chỉ đếm
  if (window.MP && MP.chay) { const c0 = MP.chay; MP.chay = function () {
    if (!bat() || ngam()) return c0.apply(this, arguments);
    mpThay = {}; let r, th; try { r = c0.apply(this, arguments); } finally { th = mpThay; mpThay = null; }
    if (r && !r.err) for (const m in th) if (S.mng[m] && !S.mng[m].xong) nghe(m, 'mp');
    return r; }; }

  // ---------- việc của người chơi: chuyện bắt phu ----------
  const viecPhu = () => { const e = ePhu(), m = bat() && S.mng.m1; return e && m && m.eid === e.id && !m.xong && MNG.daNghe('m1') && idx() < e.ap ? e : null; };
  if (window.CO) CO.nguon('gom_phu', (x, c) => { const e = viecPhu(); return !!e && e.node === c.nut; });
  const VIEC = (window.HDC || {}).VIEC || {};
  VIEC.gom_phu = () => { HDC.mo(() => {
    const e = viecPhu(); if (!e) return { tit: t('gom_phu.tit'), mo: '', rong: t('gom_phu.rong'), ds: [] };
    const n = e.node, roi = e.tham.nc ? t('gom_phu.roi') : '', v = giaChuoc(S), q = guiSo(S, n), k = CSN.chu(n), xong = c => { e.tham.nc = c; const m = S.mng.m1; m.xong = 1; m.ket = c; dem('nc_' + c); };
    return { tit: t('gom_phu.tit'), mo: t('gom_phu.mo', { thang: tenThang(e.ap), so: CF.phuThang }), ds: [
      { ten: t('gom_phu.chuoc'), phu: t('gom_phu.chuoc_phu', { bac: v }), nut: t('gom_phu.chuoc_nut'), off: roi || (S.bac < v ? LOI.t('thi.khoa.bac', { bac: v }) : ''), dong: true, run: () => { S.bac -= v; STL.thu(k, v); xong('chuoc'); log(t('gom_phu.chuoc_xong', { bac: v }), 'g'); } },
      { ten: t('gom_phu.gach'), phu: q ? t('gom_phu.gach_phu', { ten: q.ten }) : t('gom_phu.gach_khong', { the_luc: FACT(k) }), nut: t('gom_phu.gach_nut'), off: roi || (q ? '' : t('gom_phu.gach_chua')), dong: true, run: () => { xong('gach'); log(t('gom_phu.gach_xong', { ten: q.ten }), 'g'); } },
      { ten: t('gom_phu.giay'), phu: t('gom_phu.giay_phu'), nut: t('gom_phu.giay_nut'), off: roi || (coGiay(S) ? '' : t('gom_phu.giay_chua')), dong: true, run: () => { xong('giay'); log(t('gom_phu.nc_giay'), 'g'); } },
      { ten: t('gom_phu.tron'), phu: t('gom_phu.tron_phu'), nut: t('gom_phu.tron_nut'), off: roi, dong: true, run: () => { xong('tron'); MNG.truyNc(); log(t('gom_phu.tron_xong'), 'b'); } }] };
  }); return 'sau'; };
  if (typeof DD_ACT !== 'undefined') { const a = DD_ACT.find(a => a.k === 'hd_gom_phu'); if (a && !(window.CO && window.HDC)) a.ok = () => false; }

  // ---------- chữ ----------
  // «Sắp có chuyện» dưới bảng mục tiêu: chỉ điều người chơi đã biết (183 §3.9)
  MNG.sap = () => {
    if (!bat()) return []; const s = S.mng, r = [], dong = (chuyen, ap, tu) => r.push(t('sap', { chuyen, thang: tenThang(ap), nguon: t('nguon.' + tu) }));
    if (s.m1 && !s.m1.xong && s.nghe.m1 && (s.m1.loai !== 'thue' || idx() < s.m1.ap)) dong(t(s.m1.loai + '.sap', { no: S.vayT ? Math.ceil(S.vayT.no) : 0, noi: ten(s.n) }), s.m1.ap, s.nghe.m1.tu);
    if (s.m2 && !s.m2.xong && s.nghe.m2 && idx() < s.m2.ap) dong(t('thue.sap', { noi: ten(s.m2.n) }), s.m2.ap, s.nghe.m2.tu);
    for (const x of S.tin || []) { const g = /^mp_ay:(\d+)$/.exec(x.khoa || ''); if (g && x.st !== 'qua' && x.st !== 'sai' && x.ve > S.ngay && NPCS[g[1]]) { dong(t('ay.sap', { ten: NPCS[g[1]].ten }), idx(x.ve), 'mp'); break; } }
    return r;
  };
  // «Người cùng làng»: người cùng lứa đang ở làng nhà, vừa hơn bạn; chỉ đọc
  MNG.cungLang = () => {
    if (!bat() || !S.nha) return ''; const lua = (S.hero && S.hero.tuoi) || 'lon', ds = dan(S.nha).filter(p => (p.tuoi || 'lon') === lua).sort((a, b) => (a.nac || 1) - (b.nac || 1) || a.id - b.id); if (!ds.length) return '';
    const hon = ds.filter(p => (p.nac || 1) > S.nac).slice(0, CF.tuoi); if (hon.length) return t('lang.hon', { ds: hon.map(p => t('lang.nguoi', { ten: p.ten, nac: p.nac })).join(', ') });
    return t('lang.ban_hon', { ten: ds[ds.length - 1].ten });
  };
  if (window.MK && MK.html) { const h0 = MK.html; MK.html = function () { const s = MNG.cungLang(); return (s ? `<p class="m">${s.replace(/</g, '&lt;')}</p>` : '') + h0.apply(this, arguments); }; }
})();
