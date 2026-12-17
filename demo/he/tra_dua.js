/* TLD — thế lực đòi nợ nhau (N12; the_gioi/128 C7; chốt 2026-12-16). Nạp sau tranh_chuc.js. Tắt: ?td=0. Mọi số: tạm (CF).
   - Người của thế lực B giết / bắt cóc / mưu hại / đánh / cướp đồ / bắt nộp quan người của thế lực A → A ghi một món nợ. Nợ thuộc về thế lực: đổi người đứng đầu vẫn còn, đầu mới xét lại.
   - Người đứng đầu (không có thì người cao nhất) quyết: bỏ qua, đòi bồi thường, xin giảng hoà, cảnh cáo, hoặc trả đũa. Thế lực 1–2 người chỉ phản ứng nhẹ (người trong cuộc tự ra tay, không lấy mạng).
   - Hai bên đang tranh chấp (điểm gốc thù, hoặc cùng nghề tranh chỗ trong một nơi) thì nợ không tự nguội; không tranh chấp thì nhạt dần.
   - Không có đường ra tay mới: đánh = XH.thach / NHO.dat; lấy mạng = HQ.can + NHO.amSat. */
(function () {
  'use strict';
  if (!window.TLQ || !window.SU || !window.TH || !window.XH || !window.QH || typeof NPCS === 'undefined' || /[?&]td=0(&|$)/.test(location.search)) return;
  const T = window.TLD = { dem: {} };
  const CF = T.CF = {
    nang: { chet: 3, bat_coc: 2, muu_ra_tay: 1.5, hq_am_sat: 1.5, thach: 0.7, cuop_vat: 1, gt_cuop: 0.7, gt_bat: 1, danh_up: 1 }, dauHs: 2, tran: 8, loAmSat: 0.4,
    cho: 2, cach: 6, nguoi: 1, nguoiNang: 3, nguoi1: 0.5, phai: 0.15, xoa: 0.5,   // trễ (tháng), giãn cách, điểm thù tối đa để đáp khi nợ nhẹ
    nho: 2, boi: 2, giaTay: 1.5, amNo: 3, amCach: 12, loiNo: 0.25,
  };
  const dem = k => { T.dem[k] = (T.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['trdua', TH.idx()].concat(a).join('|'));
  const w = (p, ...k) => Math.max(0, ...k.map(x => p.tag_w ? (p.tag_w[x] || 0) : ((p.tinh || []).includes(x) ? 1 : 0)));
  const song = p => p && !p.chet && !p.vo && p.node !== '__chet__';
  const ranh = p => song(p) && !(p.bt > 0) && !((p.giam || 0) > S.ngay);
  const so = () => S.noTL || (S.noTL = {});
  const ten = k => (typeof FACT === 'function' && FACT(k)) || k;
  const tin = (t, a, b, node) => { if ((S.k && (a === S.k || b === S.k)) || node === S.node) { if (typeof log === 'function') log(t, 'm'); } if (window.ghiTin) ghiTin(t, node); };
  // ----- ghi nợ: nghe sổ sự (A làm với B) -----
  const h0 = SU.hook; SU.hook = function (loai, A, B) {
    const r = h0 && h0.apply(this, arguments), n = CF.nang[loai];
    if (!n || !A || !B || !A.k || !B.k || A.k === B.k) return r;
    if (loai === 'hq_am_sat' && rb('lo', A.id + '>' + B.id) >= CF.loAmSat) return r;                       // thuê kín thì bên kia không biết ai đứng sau
    const key = B.k + '>' + A.k, o = so(), x = o[key] || (o[key] = { d: 0, t: TH.idx(), dap: -99, am: -99 });
    x.d = +Math.min(CF.tran, x.d + n * (TLQ.dau(B) ? CF.dauHs : 1)).toFixed(2); x.t = TH.idx(); x.ke = A.id; x.nan = B.id; dem('no_' + loai);
    return r;
  };
  const dsTL = () => { const o = {}; NPCS.forEach(p => { if (song(p) && p.k) (o[p.k] || (o[p.k] = [])).push(p); }); return o; };
  const dau = L => L.filter(TLQ.dau).sort((a, b) => (b.nac || 0) - (a.nac || 0))[0] || L.slice().sort((a, b) => (b.nac || 0) - (a.nac || 0))[0];
  const suc = L => L.reduce((s, p) => s + XH.sm(p) * (ranh(p) ? 1 : 0.3), 0);
  const LV = k => { const t = DATA_HE.quan_he_tl.tl[k]; return t ? t.lv : ''; };
  // đang tranh chấp: thù sẵn từ gốc, hoặc cùng nghề và cùng có người ở một nơi
  T.tranhChap = (a, b, ds) => TLQ.goc(a, b) <= -1 || (LV(a) && LV(a) === LV(b) && (ds[a] || []).some(p => (ds[b] || []).some(q => q.node === p.node)));
  const hanCo = (p, q, v) => { if (!p || !q) return; const c = QH.cap(p, q); c.h = Math.max(0, Math.min(100, (c.h || 0) + v)); };
  const ke2 = (loai, A, B) => { if (window.SU) SU.ghi(loai, A, B, A.node, { ly: 'the_luc' }); };

  // ----- một món nợ: a đòi b -----
  const dap = (key, x, ds) => {
    const [a, b] = key.split('>'), LA = ds[a], LB = ds[b];
    const H = dau(LA), K = dau(LB), ke = NPCS[x.ke], nan = NPCS[x.nan];
    const tc = T.tranhChap(a, b, ds), nho = LA.length <= CF.nho, sA = suc(LA), sB = suc(LB), ti = sA / Math.max(1, sB);
    // người đứng đầu nhìn món nợ: thương nạn nhân, tính nóng thì nặng hơn; nhân từ, nhát thì nhẹ đi
    const thuong = nan && nan !== H ? (((o => (o.a || 0) - (o.h || 0))(QH.cap(H, nan))) / 100) : 0.5;
    const gan = x.d * (1 + 0.5 * thuong + 0.6 * w(H, 'hay_ghet', 'nong_nay', 'hieu_thang', 'tan_bao') - 0.5 * w(H, 'nhan_tu', 'nhat_gan', 'nhan_nai'));
    if (gan < (tc ? 0.8 : 1.5)) { dem('bo_qua'); if (!tc) x.d = +(x.d * 0.5).toFixed(2); return true; }
    // yếu thế hơn hẳn: xin giảng hoà (tính hiếu thắng thì không chịu cúi)
    if (ti < 0.6 && w(H, 'hieu_thang', 'mo_cuong') < 0.45) {
      if (rb('hoa', key) < 0.35 + 0.5 * w(K, 'nhan_tu', 'trong_nghia') - 0.4 * w(K, 'tan_bao', 'tham') - (tc ? 0.15 : 0)) { dem('hoa'); ke2('hoa', H, K); TLQ.doi(a, b, 0.3); delete so()[key]; delete so()[b + '>' + a]; hanCo(H, K, -15); hanCo(K, H, -15); tin(`${ten(a)} hạ mình xin ${ten(b)} giảng hoà, ${ten(b)} nhận lời.`, a, b, H.node); }
      else { dem('hoa_hut'); hanCo(H, K, 5); }
      return true;
    }
    // đòi bồi thường: bên kia đủ bạc và ngại va chạm thì trả
    const gia = window.SK && ke ? Math.round(SK.luong(ke) * CF.boi * x.d) : 0;
    if (gia > 0 && w(H, 'tham', 'thuong_gia_dinh') + (nho ? 0.4 : 0) + 0.3 > rb('doi', key)) {
      const tra = (K.bac || 0) >= gia && rb('tra', key) < 0.2 + 0.5 * Math.min(1.5, ti - 0.5) + 0.4 * w(K, 'nhan_nai', 'nhat_gan', 'nhan_tu') - 0.5 * w(K, 'hieu_thang', 'tan_bao') - (tc ? 0.2 : 0);
      if (tra) { const nhan = song(nan) ? nan : H; K.bac -= gia; nhan.bac = (nhan.bac || 0) + gia; dem('boi_thuong'); ke2('hq_boi', K, H); TLQ.doi(a, b, 0.15); delete so()[key]; hanCo(H, K, -10); tin(`${ten(b)} bồi thường ${gia} bạc cho ${ten(a)}, chuyện coi như xong.`, a, b, H.node); return true; }
      dem('doi_hut'); x.d = +Math.min(CF.tran, x.d + 0.5).toFixed(2); TLQ.doi(a, b, -0.1); hanCo(H, K, 8);
    }
    // trả đũa: đủ sức mới dám
    const dam = ti >= (w(H, 'dung_cam', 'mo_cuong', 'tan_bao') > 0 ? 0.6 : 0.85);
    if (!dam && x.d >= CF.amNo && T.treo && song(ke) && T.treo(ke, H, x.d)) { dem('treo_thuong'); x.d = +(x.d - 1).toFixed(2); return true; }
    if (!dam) { dem('canh_cao'); hanCo(H, K, 6); TLQ.doi(a, b, -0.05); tin(`${ten(a)} gửi lời cảnh cáo tới ${ten(b)}.`, a, b, H.node); return true; }
    const dich = song(ke) && ke.k === b ? ke : LB.filter(ranh)[Math.floor(rb('dich', key) * LB.filter(ranh).length)];
    if (!dich) return false;
    let tay;
    if (nho) tay = ranh(nan) ? nan : LA.find(ranh);                                                        // phe nhỏ: người trong cuộc tự lo
    else tay = LA.filter(p => ranh(p) && XH.sm(p) * CF.giaTay >= (window.UL ? UL.sm(p, dich) : XH.sm(dich))).sort((p, q) => (q.node === dich.node) - (p.node === dich.node) || XH.sm(q) - XH.sm(p))[0];
    if (!tay) { dem('canh_cao'); hanCo(H, K, 6); return true; }
    // lấy mạng: chỉ nợ máu, phe đủ lớn, mỗi cặp thế lực nhiều nhất một lần trong amCach tháng
    if (!nho && x.d >= CF.amNo && TH.idx() - x.am >= CF.amCach && w(H, 'tan_bao', 'ta_ac', 'hay_ghet') > 0 && window.HQ && window.NHO && NHO.amSat && !dich.nham && !tay.tu && HQ.can('muu', tay, dich, dich.node, x.d * CF.loiNo) === 'cho' && NHO.amSat(tay, dich, 'the_luc')) {
      x.am = TH.idx(); dem('am_sat'); TLQ.doi(a, b, -0.2); return true;
    }
    if (tay.node === dich.node) { dem('danh'); hanCo(tay, dich, 10); XH.thach(tay, dich, dich.node); x.d = +Math.max(0, x.d - 1.5).toFixed(2); tin(`${tay.ten} thay ${ten(a)} tìm ${dich.ten} của ${ten(b)} tính sổ.`, a, b, dich.node); return true; }
    const hd = window.NHO && NHO.dat && NHO.dat(tay, dich, 'danh', { ly: 'the_luc' });
    if (hd && hd.cach !== 'tu') { dem('thue_danh'); x.d = +Math.max(0, x.d - 1).toFixed(2); return true; }
    dem('cho_co_hoi'); return false;                                                                        // xa quá: đợi gặp
  };
  const thang = () => {
    const o = so(), t = TH.idx(), ds = dsTL();
    for (const key of Object.keys(o).sort()) {
      const x = o[key]; if (!x) continue; const [a, b] = key.split('>');
      if (!ds[a] || !ds[b]) { delete o[key]; continue; }
      if (!T.tranhChap(a, b, ds) && t > x.t) x.d = +(x.d - CF.phai).toFixed(2);
      if (x.d <= CF.xoa) { delete o[key]; dem('nguoi'); continue; }
      if (t - x.t < CF.cho || t - x.dap < CF.cach) continue;
      if (x.d < CF.nguoiNang && TLQ.diem(a, b) > CF.nguoi1) continue;                                       // nợ nhẹ mà hai bên đang thân: cho qua
      if (dap(key, x, ds)) x.dap = t;
    }
  };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); thang(); return r; };
})();
