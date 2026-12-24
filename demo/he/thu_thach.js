/* thu_thach.js — THT, bước 6.3 (the_gioi/185 đợt T1): «độ chắc» chung cho người chơi và NPC ở ba chỗ thử của đường tu:
   'ng' ngưỡng 50 % của nấc · 'ngq' ngưỡng 50 % của thanh phá quan · 'pq' bài phá quan. Khoá lưu = chỗ + số nấc (vd 'ng3').
   - Người chơi: bảng có «Tự vận», gieo trúng với xác suất đúng bằng độ chắc (thay hai nút Đạt / Hỏng tạm). Số gieo băm theo hạt ván, nấc, chỗ, lần thử nên nạp lại không đổi được.
   - Mô phỏng: cùng số băm khi chưa lệch (tháng đầu), từ tháng thứ hai lệch theo RNG.lechBam như mọi thứ khác (183 X9).
   - Phá quan hai bước: bế quan một tháng (có thể bị quấy) → ghi S.tht.dang → bảng không đóng được, tải lại thì hiện lại, độ chắc đã ghi sẵn.
   - NPC: tu_hanh.js gieo số tháng của họ, so với THT.k(p, chỗ). Không phải hành động nên không qua CN.
   - Chơi tay (đợt T2, bước 6.11): bảng gán ở DATA_HE.thu_thach.gan; chỗ nào trò đã có luật (he/tro/) và hình (ui/tro/) thì bảng có «Vận công», «Thử tay». Ba bậc: Hỏng, Đạt, Viên (chỉ chơi tay). Bấm Vận công là ghi S.tht.dang + tự lưu, khoá lưu tay; nạp lại giữa bài = Hỏng.
   - Luyện hoá vật (M5), lĩnh ngộ công pháp (M6) (§3.12, đợt T7): trò tuỳ chọn, Tự vận không rủi ro như nút cũ. Không có trò khi vật / công pháp thấp hơn người chơi quá một đại cảnh giới. Luyện hoá chỉ mở bảng từ nút (TUH.luyenHoa gọi thẳng vẫn nạp như cũ); lĩnh ngộ chờ ở KN.leo, chỉ khi có người thật đã bấm (coNguoi).
   - «Luôn tự vận» (T5): S.tht.tu = { ng: ngưỡng, dan: kèm đan, vat: luyện hoá + lĩnh ngộ }. Phá quan luôn hỏi.
   Lưu: S.tht = { hong: { 'ng3': số lần hỏng }, dang, bao, gap: { M1: 1 } trò đã thử tay, thu: số lượt thử tay, tu, ln: { id công pháp: 1 } đang chờ lên tầng, phu: số bài M5 / M6 đã chơi, cho: đã báo đang chờ }, NPC: p.thn.hong. Tắt: ?dc=0 (cả hệ), ?tro=0 (chỉ còn Tự vận). Nạp sau tu_hanh.js, tro_nho.js. MỌI SỐ LÀ TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TUH || !window.DP || !window.TRO) return;
  const CF = {
    goc: 0.5, ngo: 0.4,             // 50 % + 40 % × ngộ tính / 100
    hong: 0.05, hongMax: 0.15,      // mỗi lần đã hỏng ở đúng chỗ này
    dan: 0.1, trai: 0.1, thuong: -0.1,
    bu: 0,                          // bù chung để giữ tỉ lệ qua gần mức trước khi có hệ này
    san: 0.1, tran: 0.95
  };
  const THT = window.THT = { CF, bat: !/[?&]dc=0(&|$)/.test(location.search), ui: { mo: false, dan: false, kq: '', thu: '' } };   // ui.thu: dòng kết quả thử tay
  const P = TRO.D.phu;
  const muc = (cho, a) => (/^ln:/.test(cho) ? cho : cho + a.nac);   // khoá sổ hỏng: mã công pháp đã kèm tầng, không kèm nấc
  const nc = a => a === S, so = a => (nc(a) ? S.tht && S.tht.hong : a.thn && a.thn.hong) || {}, pt = x => Math.round(x * 100);
  const dam = () => { const o = S.tht || (S.tht = {}); if (!o.hong) o.hong = {}; return o; };
  const coTrai = () => !!(S.dp && (S.dp.trai === 1 || S.dp.trai === S.nac));   // 1: bản lưu cũ, không ghi nấc
  const biThuong = (a, sauThang) => { if (!nc(a)) return a.bt > 0; const t = window.TT && TT.cur(); return !!t && (!sauThang || t.het - S.ngay > TH.CF.ngayThang); };

  // các phần làm nên độ chắc: [{ id, so, n }]. o.dan: có dùng đan; o.duKien: tính như lúc bế quan xong (thương lành kịp thì không trừ)
  THT.phan = function (a, cho, o) {
    o = o || {}; const ngo = nc(a) ? TUH.ngo() : a.ngo == null ? 50 : a.ngo, n = so(a)[muc(cho, a)] || 0, ra = [{ id: 'ngo', so: CF.goc + CF.ngo * ngo / 100 + CF.bu, n: ngo }];
    if (n) ra.push({ id: 'hong', so: Math.min(CF.hongMax, CF.hong * n), n });
    if (o.dan) ra.push({ id: 'dan', so: CF.dan });
    if (cho === 'pq' && nc(a) && coTrai()) ra.push({ id: 'trai', so: CF.trai });
    if (biThuong(a, o.duKien)) ra.push({ id: 'thuong', so: CF.thuong });
    return ra;
  };
  THT.k = (a, cho, o) => Math.max(CF.san, Math.min(CF.tran, THT.phan(a, cho, o).reduce((s, x) => s + x.so, 0)));
  // ghi kết quả vào sổ hỏng: qua thì xoá, hỏng thì thêm một (không kẹp: số này cũng là «lần thử» trong khoá băm)
  THT.ghi = function (a, cho, dat) {
    const o = nc(a) ? dam().hong : a.thn.hong || (a.thn.hong = {}), k = muc(cho, a);
    if (dat) delete o[k]; else o[k] = (o[k] || 0) + 1;
    if (!nc(a) && !Object.keys(o).length) delete a.thn.hong;
  };

  // ---- người chơi ----
  const khoa = (cho, lan) => ['tht', window.NPC_SEED || 1, S.nac, cho, lan].join('|');
  const lanThu = c => so(S)[muc(c, S)] || 0;
  THT.gieo = (cho, lan) => RNG.lechBam(khoa(cho, lan == null ? lanThu(cho) : lan));
  // lần thử đang dở: { cho, nac, lan, pha, k, dan }. pha 'cho' = bảng phá quan đang chờ chọn · 'choi' = đang trong bài
  THT.dang = () => { const d = S.tht && S.tht.dang; return d && d.nac === S.nac && !S.chet ? d : null; };
  const cho = () => (TUH.trang().banBo ? 'ngq' : 'ng'), luu = () => { if (window.LUU) LUU.save('auto'); };
  const cd = () => { const d = THT.dang(); return d ? d.cho : cho(); };   // chỗ của bảng đang hiện

  // ---- luyện hoá, lĩnh ngộ (185 §3.12) ----
  const tuy = () => (S.tht && S.tht.tu) || {};
  // có người thật đang chơi (trình duyệt đã nhận một cú bấm / phím); mã gọi KN.tu từ ca kiểm, đo đạc thì lên tầng như cũ. THT.nguoi: ca kiểm đặt
  const coNguoi = () => (THT.nguoi != null ? THT.nguoi : !!(navigator.userActivation && navigator.userActivation.hasBeenActive));
  // mã trò cho một chỗ phụ ('lh' | 'ln') với vật / công pháp ở dải d; null = làm như nút cũ
  const troPhu = (loai, d) => { const ma = P[loai]; return THT.bat && TRO.bat && !(window.TG && TG.ngam) && window.TROUI && TROUI.VE[ma] && TRO.DS[ma] && !tuy().vat && KN.daiNac(S.nac) - d <= P.chenh ? ma : null; };
  const laBinhCanh = (k, m) => !!(window.BCP && BCP.moc(k).includes(m));
  // thanh đầy, sắp lên tầng thường: còn đúng điều kiện để chờ trò không
  const dangDay = id => { const k = KN.get(id), s = S.kn && S.kn[id]; return k && s && s.td >= 100 && s.tang < k.so_tang && !laBinhCanh(k, s.tang + 1) && KN.duTang(k, s.tang + 1) ? { k, s } : null; };
  // KN.leo hỏi: giữ lại chờ trò?
  THT.choTang = function (k, s, ai) {
    if ((ai && ai !== S) || !S.kn || S.kn[k.id] !== s || !coNguoi() || !troPhu('ln', KN.dai(k)) || laBinhCanh(k, (s.tang || 0) + 1)) return false;
    const o = dam(); (o.ln || (o.ln = {}))[k.id] = 1; return true;
  };
  // áp bậc cho một lần lĩnh ngộ đang chờ
  const ketLN = (id, bac) => {
    if (S.tht && S.tht.ln) delete S.tht.ln[id];
    const k = KN.get(id), s = S.kn && S.kn[id]; if (!k || !s) return '';
    let chu = '';
    if (s.td < 100 || s.tang >= k.so_tang || !KN.duTang(k, s.tang + 1)) s.td = Math.min(s.td, 99);
    else if (bac === 'hong') { s.td = 100 - P.ln_hong; chu = LOI.t('tht.ln.hong', { ten: k.ten, so: s.td }); log(chu, 'b'); }
    else {
      const chua = !s.tang; s.td -= 100; s.tang++; if (bac === 'vien') s.td = Math.max(s.td, P.ln_vien);
      chu = LOI.t('tht.ln.len', { ten: k.ten, tang: s.tang + '/' + k.so_tang }); log(chu, 'a');
      if (chua && S.kn_van && !S.kn_van.includes(id) && (!window.MK || MK.oTrong(k).ok)) S.kn_van.push(id);
      if (window.CY && CY.ghi) CY.ghi(CY.CF.tang, 'tang');
      const n = 1 + KN.leo(k, s);   // thừa đủ một tầng nữa thì lại chờ (hoặc lên luôn)
      if (k.tu_chat_can && k.tu_chat_can.khoa) NV.themTc(k.tu_chat_can.khoa, n);
    }
    if (window.HT) HT.don();
    return chu;
  };
  // hết điều kiện chơi trò (bật «luôn tự vận», ?tro=0, lên đại cảnh giới…) thì lên tầng như cũ
  THT.xaCho = function () {
    const ln = S.tht && S.tht.ln; if (!ln || (window.TG && TG.ngam)) return;
    Object.keys(ln).forEach(id => { const d = S.tht.dang, x = dangDay(id); if (!(d && d.id === id) && !(x && troPhu('ln', KN.dai(x.k)))) ketLN(id, 'dat'); });
  };
  // bảng luyện hoá (chưa trừ gì) hoặc lĩnh ngộ đang chờ: { loai, cho, ma, … } | null
  THT.phu = function () {
    if (!THT.bat || S.chet) return null;
    const l = THT.ui.lh;
    if (l) { const x = TUH.kiemLH(l.t, l.vat, true), ma = x && troPhu('lh', TUH.daiThanh(l.t)); if (ma) return { loai: 'lh', cho: 'lh:' + l.vat, ma, t: l.t, vat: l.vat, nap: x.nap }; THT.ui.lh = null; }
    for (const id of Object.keys((S.tht && S.tht.ln) || {})) { const x = dangDay(id), ma = x && troPhu('ln', KN.dai(x.k)); if (ma) return { loai: 'ln', cho: 'ln:' + id + ':' + (x.s.tang + 1), ma, id, ten: x.k.ten, tang: (x.s.tang + 1) + '/' + x.k.so_tang }; }
    return null;
  };
  // nút «Luyện hoá»: có trò thì mở bảng, không thì như cũ
  THT.luyenHoa = function (t, vat) {
    const x = TUH.kiemLH(t, vat, true);
    if (!x || !troPhu('lh', TUH.daiThanh(t)) || S.tam < Math.round(TUH.CF.tam * mx('tam_luc'))) return TUH.luyenHoa(t, vat);
    THT.ui.lh = { t, vat }; THT.ui.kq = THT.ui.thu = ''; THT.ve(); render();
  };
  // bắt đầu bài M5 / M6: luyện hoá trừ vật và tinh lực ngay (nạp lại giữa bài không lấy lại được)
  const vaoPhu = p => {
    const n = (S.tht && S.tht.phu) || 0, d = { cho: p.cho, loai: p.loai, nac: S.nac, lan: n, pha: 'choi', k: THT.k(S, p.cho) };
    if (p.loai === 'lh') { const x = TUH.lhTruoc(p.t, p.vat); if (!x) return null; Object.assign(d, { t: p.t, vat: p.vat, nap: x.nap }); } else d.id = p.id;
    dam().phu = n + 1; THT.ui.lh = null; return d;
  };
  const ketPhu = (d, bac) => {
    THT.ghi(S, d.cho, bac !== 'hong');
    if (d.loai === 'ln') return ketLN(d.id, bac);
    const he = bac === 'hong' ? P.lh_hong : bac === 'vien' ? P.lh_vien : 100, them = bac === 'dat' ? '' : LOI.t('tht.lh.' + bac, { so: he });
    if (them) log(them, bac === 'vien' ? 'a' : 'b');
    return TUH.lhNap(d.t, d.vat, d.nap, he / 100) + (them ? ' ' + them : '');
  };
  // Tự vận ở bảng phụ: đúng như nút cũ, không gieo
  const tuVanPhu = p => {
    THT.ui.kq = THT.ui.thu = '';
    if (p.loai === 'lh') { THT.ui.lh = null; THT.ghi(S, p.cho, true); TUH.luyenHoa(p.t, p.vat); } else { THT.ghi(S, p.cho, true); ketLN(p.id, 'dat'); }
    THT.ve(); render(); return { dat: true, bac: 'dat' };
  };
  // bảng đang hiện: { c: chỗ, ma: trò | null, p: bảng phụ }
  const dangHien = () => {
    if (!THT.dang() && !THT.ui.mo) { const p = THT.phu(); if (p) return { c: p.cho, ma: p.ma, p }; }
    const c = cd(); return { c, ma: THT.troCua(c) };
  };

  // ---- «Luôn tự vận» ở ngưỡng (T5) ----
  let dangTu = false;
  // đang tới ngưỡng thì tự gieo; bị thương / thiếu tinh lực thì chờ, báo một lần. true = vừa gieo
  THT.tuDong = function () {
    if (dangTu || !THT.bat || !tuy().ng || (window.TG && TG.ngam) || S.chet || S.dang || THT.dang() || !TUH.choNguong()) return false;
    const o = dam(), vi = biThuong(S) ? 'thuong' : S.tam < Math.round(TUH.CF.tam * mx('tam_luc')) ? 'tinh_luc' : '';
    if (vi) { const k = vi + cho() + S.nac; if (o.cho !== k) { o.cho = k; log(LOI.t('tht.tu.' + vi), 'b'); } return false; }
    delete o.cho; dangTu = true;
    try { log(LOI.t('tht.tu.gieo'), 'm'); THT.ui.mo = false; return !!THT.nguong(!!tuy().dan); } finally { dangTu = false; }
  };
  // bật / tắt một tuỳ chọn ('ng' | 'dan' | 'vat'); v bỏ trống = đảo
  THT.datTu = function (k, v) {
    const o = dam(), t = o.tu || (o.tu = {}); if (v == null) v = !t[k]; if (v) t[k] = 1; else delete t[k];
    if (k === 'vat' && v) { const l = THT.ui.lh; THT.ui.lh = null; if (l) TUH.luyenHoa(l.t, l.vat); THT.xaCho(); }
    THT.ve(); render();
  };
  const oTuy = (k, thuoc) => '<label style="display:block"><input type="checkbox" ' + thuoc + '="' + k + '"' + (tuy()[k] ? ' checked' : '') + '> ' + LOI.t('tht.tuy.' + k) + '</label>';
  const dsTuy = () => ['ng'].concat(tuy().ng ? ['dan'] : [], TRO.bat ? ['vat'] : []);
  THT.htmlTuy = () => (S.nac < 2 ? '' : '<p class="m">' + dsTuy().map(k => oTuy(k, 'data-tu')).join('') + '</p>');   // trong Đạo tu
  const ket = (c, bac, dan) => {   // áp hệ quả theo bậc 'hong' | 'dat' | 'vien'; tắc nghẽn kinh mạch cũng gieo băm
    const dat = bac !== 'hong', V = bac === 'vien' && TRO.D.vien, tac = RNG.lechBam(khoa(c, lanThu(c)) + '|tac'); THT.ghi(S, c, dat); delete S.tht.bao;
    const chu = c === 'pq' ? TUH.ketPhaQuan(dat, dan, V ? V.pha_quan : 0) : TUH.ketNguong(dat, dan, tac, V ? V.nguong : 0); if (!V) return chu;
    const them = LOI.t(c === 'pq' ? 'tht.vien.pq' : 'tht.vien.ng', { so: c === 'pq' ? V.pha_quan : V.nguong }); log(them, 'a'); return chu + ' ' + them;
  };
  // bắt đầu một lần thử ở ngưỡng: chốt độ chắc, trừ tinh lực một lần, đan dùng ngay (mất cả khi qua). null = không thử được, không mất gì
  const vaoNguong = dungDan => {
    if (!TUH.choNguong()) return null;
    const c = cho(), dan = dungDan ? DP.danCo()[0] : null, k = THT.k(S, c, { dan: !!dan });
    if (!TUH.tonTam(LOI.t('tht.viec'))) return null;
    if (dan) { themVat(dan.ten, -1); log(LOI.t('tht.dung_dan', { dan: dan.ten }), 'm'); }
    return { cho: c, nac: S.nac, lan: lanThu(c), pha: 'choi', k, dan: dan ? dan.ten : '' };
  };
  // bước 1 của phá quan: bế quan một tháng, rồi chốt độ chắc. null = chưa đủ điều kiện hoặc bị quấy
  const vaoPq = () => {
    const b = TUH.vaoPhaQuan(); if (!b) return null;
    const k = THT.k(S, 'pq', { dan: !!b.dan }); if (S.dp && coTrai()) S.dp.trai = 0;
    return { cho: 'pq', nac: S.nac, lan: lanThu('pq'), pha: 'cho', k, dan: b.dan || '' };
  };
  const xong = (d, bac) => { if (S.tht) delete S.tht.dang; return { dat: bac !== 'hong', bac, k: d.k, chu: d.loai ? ketPhu(d, bac) : ket(d.cho, bac, d.dan) }; };
  const gieoXong = d => xong(d, d.loai || THT.gieo(d.cho, d.lan) < d.k ? 'dat' : 'hong');   // Tự vận: không có bậc Viên; luyện hoá, lĩnh ngộ không rủi ro
  // thử ngưỡng bằng Tự vận. Trả { dat, bac, k, chu } hoặc null
  THT.nguong = dungDan => { const d = vaoNguong(dungDan); return d && gieoXong(d); };
  // không có bảng (mô phỏng, bot): cả hai bước liền
  THT.thuPhaQuan = () => { const d = THT.dang() || vaoPq(); return d ? gieoXong(d).dat : false; };
  // nút «Phá quan»
  THT.phaQuan = function () { if (!THT.dang()) { const d = vaoPq(); if (!d) return; dam().dang = d; luu(); } THT.ui.kq = THT.ui.thu = ''; THT.ve(); render(); };
  const hienKq = (r, chu) => { THT.ui.kq = chu; THT.ui.thu = ''; THT.ui.mo = true; render(); THT.ve(); return r; };
  THT.tuVan = function () {
    const d = THT.dang(); if (d && d.pha === 'choi') return null;
    const p = !d && dangHien().p; if (p) return tuVanPhu(p);
    const r = d ? gieoXong(d) : THT.nguong(THT.ui.dan); if (!r) { THT.dong(); return null; }
    if (d) luu(); return hienKq(r, r.chu);
  };

  // ---- chơi tay (185 §3.1, §3.6). Luật: he/tro_nho.js; khung chơi: ui/thu_thach_ui.js ----
  // trò của một chỗ ở nấc hiện tại; null = chỗ đó chỉ có Tự vận (tắt, chưa có luật hoặc chưa có hình)
  THT.troCua = c => { const ma = TRO.bat && window.TROUI && !(window.TG && TG.ngam) ? TRO.gan(S.nac, c) : null; return ma && TROUI.VE[ma] ? ma : null; };
  const tenTro = ma => LOI.t('tht.ten.' + ma.toLowerCase()), hdTro = (ma, nac, c) => { const b = TRO.thong(ma, nac, c).bien; return LOI.t('tht.hd.' + ma.toLowerCase() + (b ? '_' + b : '')); };
  THT.deThat = d => TRO.taoDe(d.loai ? P[d.loai] : TRO.gan(d.nac, d.cho), khoa(d.cho, d.lan) + '|tro', d.nac, d.k, d.cho);
  THT.deThu = (ma, c, k, n) => TRO.taoDe(ma, ['thu', window.NPC_SEED || 1, n].join('|'), TRO.nacThu(ma, S.nac, c), k, 'ng', true);
  const kHien = () => { const d = THT.dang(); if (d) return d.k; const p = dangHien().p; return p ? THT.k(S, p.cho) : THT.k(S, cho(), { dan: THT.ui.dan && DP.danCo().length > 0 }); };
  // «Vận công»: ghi lần thử đang dở, tự lưu, rồi mới mở bài; từ đây tới khi có kết quả thì khoá lưu tay
  THT.vanCong = function () {
    const { c, ma, p } = dangHien(); if (!ma || TROUI.dang) return false;
    let d = THT.dang(); if (d) { if (d.pha !== 'cho') return false; d.pha = 'choi'; } else { d = p ? vaoPhu(p) : vaoNguong(THT.ui.dan); if (!d) { THT.dong(); return false; } dam().dang = d; }
    THT.ui.thu = ''; luu(); const de = THT.deThat(d);
    TROUI.mo({ de, ten: tenTro(ma), hd: hdTro(ma, d.nac, c), xong: r => THT.xongBai(r.diem), loi: () => THT.loiBai() }); THT.ve(); return true;
  };
  THT.xongBai = function (diem) {
    const d = THT.dang(); if (!d || d.pha !== 'choi') return null;
    const bac = TRO.bac(diem), r = xong(d, bac); r.diem = diem; luu(); return hienKq(r, '<b>' + LOI.t('tht.ket.' + bac, { diem }) + '</b><br>' + r.chu);
  };
  // phần vẽ hỏng giữa bài: không phải lỗi người chơi, chuyển sang Tự vận với đúng độ chắc đã chốt
  THT.loiBai = function () { const d = THT.dang(); if (!d) return null; const r = gieoXong(d); luu(); return hienKq(r, LOI.t('tht.loi_bai') + ' ' + r.chu); };
  // «Thử tay»: khoá băm riêng, không tốn gì, không đổi gì trong ván ngoài số lượt đã thử
  THT.thuTay = function () {
    const { c, ma } = dangHien(); if (!ma || TROUI.dang) return false;
    const o = dam(), n = o.thu = (o.thu || 0) + 1, de = THT.deThu(ma, c, kHien(), n), gap = () => { (o.gap || (o.gap = {}))[ma] = 1; };
    TROUI.mo({ de, thu: true, ten: tenTro(ma) + LOI.t('tht.duoi_thu'), hd: hdTro(ma, S.nac, c), xong: r => { gap(); THT.ui.thu = LOI.t('tht.thu_xong', { diem: r.diem, bac: LOI.t('tht.bac.' + TRO.bac(r.diem)) }); THT.ve(); }, thoi: () => { gap(); THT.ve(); }, loi: () => { gap(); THT.ve(); } });
    THT.ve(); return true;
  };
  // luu.js hỏi: đang dở một lần thử thì không lưu tay
  THT.khoaLuu = () => THT.bat && TRO.bat && !!THT.dang();
  // luu.js gọi sau khi nạp: bài đang chơi dở trong bản lưu tính là Hỏng; bảng phá quan chưa chọn (pha 'cho') thì hiện lại, không phạt
  THT.sauNap = function () {
    if (window.TROUI) TROUI.dong(); THT.ui.kq = THT.ui.thu = ''; THT.ui.mo = false; THT.ui.lh = null;
    const d = THT.dang(); if (!THT.bat || !d || d.pha !== 'choi') return;
    const r = xong(d, 'hong'); luu(); THT.ui.kq = LOI.t('tht.bo_do') + ' ' + r.chu; THT.ui.mo = true; log(LOI.t('tht.bo_do'), 'b');
  };
  THT.moi = function () { if (!THT.bat || (window.TG && TG.ngam)) return; THT.ui.kq = THT.ui.thu = ''; THT.ui.mo = true; THT.ui.dan = DP.danCo().length > 0 && !TUH.CF.quan[S.nac]; THT.ve(); };
  THT.dong = function () { THT.ui.mo = false; THT.ui.lh = null; THT.ui.kq = THT.ui.thu = ''; THT.ve(); };
  // chạm ngưỡng ở bất kỳ đâu: nhật ký báo một lần cho mỗi lần tới
  THT.bao = function () {
    if (!THT.bat || (window.TG && TG.ngam) || !TUH.choNguong() || tuy().ng) return;   // luôn tự vận: THT.tuDong lo ở lượt vẽ kế
    const k = cho() + S.nac, o = dam(); if (o.bao === k) return; o.bao = k; log(LOI.t('tht.toi', { nguong: TUH.CF.nguong }), 'a');
  };

  // ---- chữ và bảng ----
  THT.chuPhan = (c, o) => THT.phan(S, c, o).map(x => LOI.t('tht.k.phan.' + x.id, { so: pt(Math.abs(x.so)), n: x.n })).join(' · ');
  THT.chuK = k => LOI.t('tht.k.dong', { k: pt(k) });
  THT.chuVung = k => { const h = TRO.he(k); return LOI.t('tht.k.vung', { he: h.toFixed(2).replace('.', ','), sao: LOI.t(h >= 1.05 ? 'tht.k.rong' : h <= 0.95 ? 'tht.k.hep' : 'tht.k.thuong') }); };
  THT.htmlNut = function (c) {   // trong Đạo tu
    if (c !== 'pq') return '<p><b>' + LOI.t('tht.toi_ngan', { nguong: TUH.CF.nguong }) + '</b> <button class="u-btn son" data-tht="ng">' + LOI.t('tht.nut.vuot') + '</button></p>';
    const o = { dan: DP.danCo().length > 0, duKien: true };
    return '<p class="m">' + THT.chuK(THT.k(S, 'pq', o)) + ' (' + THT.chuPhan('pq', o) + ')</p><button class="u-btn son" data-tht="pq">' + LOI.t('tht.nut.pha_quan') + '</button>';
  };
  THT.html = function () {
    const nut = (v, t, son) => '<button class="u-btn' + (son ? ' son' : '') + '" data-v="' + v + '">' + t + '</button> ';
    if (THT.ui.kq) return '<p>' + THT.ui.kq + '</p>' + nut('dong', LOI.t('tht.nut.xong'), 1);
    const { c, ma, p } = dangHien(), d = THT.dang(), dan = d || p ? null : DP.danCo()[0], o = { dan: !!dan && THT.ui.dan }, daGap = ma && S.tht && S.tht.gap && S.tht.gap[ma];
    // lần đầu gặp một trò: phải thử tay một lượt (thôi giữa chừng cũng được) rồi mới có «Vận công»
    const choi = ma ? (daGap ? nut('choi', LOI.t('tht.nut.van'), 1) + nut('thu', LOI.t('tht.nut.thu')) : nut('thu', LOI.t('tht.nut.thu'), 1)) : '';
    const bai = !ma ? '' : '<p class="m"><b>' + tenTro(ma) + '</b>: ' + hdTro(ma, S.nac, c) + '<br>' + THT.chuVung(kHien()) + (daGap ? '' : '<br>' + LOI.t('tht.lan_dau')) + (THT.ui.thu ? '<br><b>' + THT.ui.thu + '</b>' : '') + '</p>';
    if (p) return '<h3>' + LOI.t('tht.ten.' + p.loai, p) + '</h3><p class="m">' + LOI.t('tht.mo.' + p.loai, p.loai === 'lh' ? { thanh: p.t, nap: p.nap, hong: P.lh_hong, vien: P.lh_vien } : { hong: P.ln_hong, vien: P.ln_vien }) + '</p>' + bai + choi + nut('van', LOI.t('tht.nut.tuvan'), 1) + (p.loai === 'lh' ? nut('dong', LOI.t('tht.nut.de_sau')) : '') + '<p class="m">' + oTuy('vat', 'data-tuy') + '</p>';
    let h = '<h3>' + LOI.t(d ? 'tht.ten.pq' : 'tht.ten.ng', { nguong: TUH.CF.nguong }) + '</h3>';
    if (d) return h + '<p class="m">' + LOI.t('tht.mo.pq') + '</p><p><b>' + THT.chuK(d.k) + '</b></p><p class="m">' + LOI.t(d.dan ? 'tht.hong.pq_dan' : 'tht.hong.pq', { dan: d.dan }) + '</p>' + bai + choi + nut('van', LOI.t('tht.nut.tuvan'), 1);
    h += '<p class="m">' + LOI.t('tht.mo.ng', { tam: Math.round(TUH.CF.tam * 100) }) + '</p><p><b>' + THT.chuK(THT.k(S, c, o)) + '</b><br><span class="m">' + THT.chuPhan(c, o) + '</span></p>';
    if (dan) h += '<p><label><input type="checkbox" data-dan="1"' + (THT.ui.dan ? ' checked' : '') + '> ' + LOI.t('tht.dan', { dan: dan.ten, con: dan.con }) + '</label>' + (TUH.CF.quan[S.nac] ? '<br><span class="m">' + LOI.t('tht.dan_chung') + '</span>' : '') + '</p>';
    return h + '<p class="m">' + (o.dan ? LOI.t('tht.hong.ng_dan') : LOI.t('tht.hong.ng', { mat: TUH.CF.nguongHong })) + '</p>' + bai + choi + nut('van', LOI.t('tht.nut.tuvan'), 1) + nut('dong', LOI.t('tht.nut.de_sau')) + '<p class="m">' + dsTuy().map(k => oTuy(k, 'data-tuy')).join('') + '</p>';
  };
  let el = null;
  THT.ve = function () {   // khung.js gọi mỗi lần vẽ: tải ván đang chờ ở bảng phá quan thì bảng hiện lại
    if (!THT.bat || (window.TG && TG.ngam)) return;
    if (THT.ui.mo && !THT.ui.kq && !TUH.choNguong()) THT.ui.mo = false;
    if (!(window.TROUI && TROUI.dang)) { THT.xaCho(); if (THT.tuDong()) return render(); }
    const hien = (!!THT.dang() || THT.ui.mo || !!THT.phu()) && !(window.TROUI && TROUI.dang); if (!hien && !el) return;
    if (!el) {
      el = document.createElement('div'); el.id = 'u-tht'; el.innerHTML = '<div class="u-giay" style="max-width:440px;width:calc(100% - 32px);max-height:80vh;overflow:auto;padding:18px 20px;box-sizing:border-box"></div>'; ((window.UI && UI.el && UI.el.khung) || document.body).appendChild(el);
      el.onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; if (b.dataset.v === 'van') THT.tuVan(); else if (b.dataset.v === 'choi') THT.vanCong(); else if (b.dataset.v === 'thu') THT.thuTay(); else THT.dong(); };
      el.onchange = e => { const x = e.target.dataset; if (x && x.dan) { THT.ui.dan = e.target.checked; THT.ve(); } else if (x && x.tuy) THT.datTu(x.tuy, e.target.checked); };
    }
    el.style.cssText = 'position:absolute;inset:0;z-index:2000;background:#000a;align-items:center;justify-content:center;display:' + (hien ? 'flex' : 'none');
    if (hien) (el.querySelector('.u-giay') || el).innerHTML = THT.html();
  };
  if (window.UI) UI.tht = THT;
})();
