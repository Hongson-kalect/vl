/* TLQY — W2a (the_gioi/149 §2–5): thế lực tự cân nhắc qua CN, bậc thang khủng hoảng. Tắt: ?w2=0. Số TẠM.
   Thêm vào sổ S.tgx.tl[k] (chỉ ghi khi khác mặc định): th thuế −1..1 · thT tháng đổi thuế · mr nhân lực tuyển thêm 1..1,3 · tr [nút tuần tra, hết tháng] · gi [nút đặt người giữ, hết tháng]
   cs [nút có cơ sở] · bo [nút đã bỏ] · cat cắt chi tới tháng · suy suy tàn · no nợ tiền trang · gT tháng giành gần nhất · hd [tháng, việc, nút] */
(function () {
  'use strict';
  if (!window.STL || !window.CN || /[?&]w2=0(&|$)/.test(location.search)) return;
  const Q = window.TLQY = { dem: {} };
  const CF = Q.CF = { ky: 3, thue: 0.25, oanAn: 8, tuanAn: 10, hanViec: 3, choThue: 6, mr: 0.1, mrTran: 1.3, coSo: 2, catHs: 0.8, vayThang: 6, vayLai: 1.2, choGianh: 6, choNguoi: 12, anThap: 60 };
  const dem = k => { Q.dem[k] = (Q.dem[k] || 0) + 1; };
  const song = p => p && !p.chet && !p.dead;
  const ten = k => (typeof FACT === 'function' && FACT(k)) || k;
  const tenNut = id => (NODE[id] || {}).ten || id;
  const ngam = () => !!(window.TG && TG.ngam);
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));

  // ----- người quyết: người đứng đầu; thế lực không NPC có hồ sơ tối giản suy tất định từ mã (L15) -----
  const TAG = ['tham', 'hieu_thang', 'dung_cam', 'nhat_gan', 'nhan_tu', 'tan_bao', 'chinh_truc', 'nhan_nai', 'trong_nghia', 'mo_cuong'];
  const dauCua = () => {
    const o = {};
    for (const p of NPCS) { if (!song(p) || !p.k) continue; const d = window.TLQ && TLQ.dau(p) ? 1 : 0, c = o[p.k]; if (!c || d > c.d || (d === c.d && (p.nac || 0) > (c.p.nac || 0))) o[p.k] = { p, d }; }
    return o;
  };
  const hoSo = new Map();
  Q.thuLinh = (k, o) => {
    const x = (o || dauCua())[k]; if (x) return x.p;
    let h = hoSo.get(k); if (h) return h;
    const w = {}; for (let i = 0; i < 2; i++) w[TAG[Math.floor(RNG.bam(['tlq', k, i].join('|')) * TAG.length)]] = 0.8;
    h = { id: 'tl:' + k, k, tag_w: w, nac: 5 }; hoSo.set(k, h); return h;
  };

  // ----- 156 F2 (bước 3.6): người quyết của thế lực = nếp cố định 60 % + thủ lĩnh 40 %; việc nào đẩy mục tiêu lên thì thêm lợi. Tắt cả hai: ?mt=0 -----
  const coMT = !!window.NTL && !/[?&]mt=0(&|$)/.test(location.search), MT = Q.MT = { nep: 0.6, k: 1.2, muc: [1, 0.5],   // k: lợi khi đẩy trọn mục tiêu chính, tính theo chi tháng; muc: chính, phụ
    day: {   // mục tiêu → việc: đẩy lên bao nhiêu (0–1). Giành điểm, mở cơ sở nhắm vào ai, dải nào thì xét riêng ở Q.dayMT
      giu_dao_thong: { tl_thuong: 1, tl_phat_vat: 0.8, tl_tuyen: 0.6 }, mo_rong: { tl_mo: 0.7, tl_giu: 0.8, tl_gianh: 0.6, tl_tuyen: 0.5 }, doc_chiem: { tl_giu: 0.4, tl_gianh: 0.2 },
      lam_giau: { tl_mo: 1, tl_gianh: 0.5, tl_tang_thue: 0.5, tl_bot_vat: 0.4 }, bao_thu: { tl_tuyen: 0.7, tl_phat_vat: 0.5 }, vo_lam: { tl_phat_vat: 1, tl_tuyen: 0.6, tl_thuong: 0.3 },
      bao_ho_dan: { tl_tuan: 1, tl_ha_thue: 0.8 }, lat_do: { tl_tuyen: 0.6, tl_giu: 0.6 }, truyen_dao: { tl_mo: 1, tl_tuyen: 0.3 }, giu_lang: { tl_tuan: 1, tl_giu: 0.7, tl_ha_thue: 0.4 } } };
  Q.nguoi = (k, o) => {
    const p = Q.thuLinh(k, o), n = coMT ? NTL.nep(k) : []; if (!n.length) return p;
    const w = {}, tw = p.tag_w || {}; for (const x of n) w[x] = MT.nep; for (const x in tw) w[x] = (w[x] || 0) + (1 - MT.nep) * tw[x];
    return { id: p.id, k, nac: p.nac || 5, tag_w: w };
  };
  // x: { nut, diem: điểm tài nguyên, giu: thế lực đang giữ điểm }
  const day1 = (m, id, x) => {
    if (id === 'tl_gianh' && m.dich) return x && x.giu === m.dich ? 1 : 0;
    if (id === 'tl_gianh' && m.id === 'doc_chiem' && x && x.diem) { let w = 0; for (const [d, v] of STL.daiDiem(x.diem)) if (d === m.dai) w += v; return Math.max(MT.day.doc_chiem.tl_gianh, w); }
    if (id === 'tl_mo' && m.id === 'lat_do') return x && x.nut && [SHU.chi(x.nut), SHU.hc(x.nut)].includes(m.dich) ? 1 : 0;
    return (MT.day[m.id] || {})[id] || 0;
  };
  Q.dayMT = (k, id, x) => { if (!coMT) return 0; let t = 0; NTL.mucTieu(k).forEach((m, i) => { t += MT.muc[i] * day1(m, id, x); }); return t; };
  const loiMT = (k, M, id, x) => MT.k * M * Q.dayMT(k, id, x);

  // ----- yếu tố lợi / hại cấp thế lực (đơn vị bạc; ctx mang sẵn độ lớn) -----
  const Y = (id, f, tang, giam) => CN.dangKyYT(id, { tinh: c => c[f] || 0, nhay: { tang, giam } });
  Y('tl_thu', 'thu', ['tham'], []);
  Y('tl_ton', 'ton', ['nhat_gan', 'tham'], ['mo_cuong']);
  Y('tl_an_dan', 'an', ['chinh_truc', 'nhan_tu'], ['tan_bao', 'tham']);
  Y('tl_dan_oan', 'oan', ['chinh_truc', 'nhan_tu'], ['tan_bao', 'tham']);
  Y('tl_suc', 'suc', ['hieu_thang', 'dung_cam', 'mo_cuong'], ['nhat_gan']);
  Y('tl_doan_ket', 'dk', ['trong_nghia', 'nhan_tu'], ['tan_bao']);
  Y('tl_rui_ro', 'rui', ['nhat_gan', 'nhan_nai'], ['dung_cam', 'mo_cuong']);
  Y('tl_uy', 'uy', ['hieu_thang'], ['nhan_nai']);
  Y('tl_ngoi_yen', 'cho', ['hieu_thang', 'dung_cam'], ['nhan_nai']);
  CN.dangKyYT('tl_muc_tieu', { tinh: c => c.mt || 0, ghi: 'việc này đẩy mục tiêu dài hạn của thế lực lên' });
  const H = (id, loi, hai) => CN.dangKyHD(id, { loi, hai, nhieu: c => (c.M || 0) * 0.3 });
  H('tl_tang_thue', ['tl_thu', 'tl_muc_tieu'], ['tl_dan_oan']);
  H('tl_ha_thue', ['tl_an_dan', 'tl_doan_ket', 'tl_muc_tieu'], ['tl_ton']);
  H('tl_tuyen', ['tl_suc', 'tl_muc_tieu'], ['tl_ton']);
  H('tl_thuong', ['tl_doan_ket', 'tl_muc_tieu'], ['tl_ton']);
  H('tl_tuan', ['tl_an_dan', 'tl_thu', 'tl_muc_tieu'], ['tl_ton']);
  H('tl_giu', ['tl_thu', 'tl_suc', 'tl_muc_tieu'], ['tl_ton']);
  H('tl_mo', ['tl_thu', 'tl_muc_tieu'], ['tl_ton', 'tl_rui_ro']);
  H('tl_gianh', ['tl_thu', 'tl_suc', 'tl_muc_tieu'], ['tl_ton', 'tl_rui_ro']);
  H('tl_cat', ['tl_thu'], ['tl_doan_ket']);
  H('tl_bo', ['tl_thu'], ['tl_uy']);
  H('tl_ban', ['tl_thu'], ['tl_ton', 'tl_uy']);
  H('tl_vay', ['tl_thu'], ['tl_ton']);
  H('tl_khong', [], ['tl_ngoi_yen']);
  H('tl_phat_vat', ['tl_doan_ket', 'tl_suc', 'tl_muc_tieu'], ['tl_ton']);
  H('tl_bot_vat', ['tl_thu', 'tl_muc_tieu'], ['tl_doan_ket']);

  // ----- W2b + 155 §3.2c (bước 2.1): vật tu hành. s.kho[dải] = kho (quy ra bạc) sinh từ điểm đang giữ; thiếu thì thế lực đặt mua qua mạng buôn bằng ngân khố, tiền về dân ở nút.
  // dải 1–2 mua đủ khi quỹ còn trên 1 tháng chi · dải 3 có hạn mức, tuỳ mức phát s.pv (0: quỹ trên 6 tháng chi · 1: 3 · 2: 1) · dải 4 chỉ có khi kho có thật · dải 5 không vào kho
  // trần theo tầng thế lực: C4 tới dải 2, C3 tới dải 3. Theo từng phân đà: chờ 2.3 dời người về phân đà
  const KHO = Q.KHO = { tranTang: { C4: 2, C3: 3 }, tran: 4, muaDu: 2, muaHan: 3, du: [6, 3, 1], duThap: 1, han: 1, hanTran: 12, suat: { 1: 4, 2: 4, 3: 3, 4: 3, 5: 2, 6: 2, 7: 2 } };
  // điểm cống hiến: giá món tính bằng điểm không phụ thuộc dải (phổ thông 3 … rất hiếm 24); ai lấy của kho cũng trả điểm, kể cả người đứng đầu
  const LUONG_DIEM = { 1: 18, 2: 15, 3: 12, 4: 9, 5: 6, 6: 4, 7: 3 }, DIEM_TRAN = 72;
  const daiN = n => (window.KN ? KN.daiNac(n) : 1) || 1;
  const diemGia = (nac, gia) => window.GC ? Math.max(1, Math.round(gia * 6 / GC.T(daiN(nac)))) : Math.max(1, Math.round(gia * 3 / (DATA.gia_base[daiN(nac)] * DP.CF.giaHs)));
  const tranKho = k => KHO.tranTang[((DATA.thu_the_luc || {})[k] || {}).tang] || KHO.tran;
  // hạn mức dải 3: mỗi tháng thêm han × chi tháng, dồn tối đa hanTran tháng (ít nhất đủ một món hiếm)
  const hanMuc = s => { const t = TH.idx(), M = s.m || 1, tran = Math.max(KHO.hanTran * M, window.GC ? GC.T(3) * GC.CF.vat.hiem : 0), h = s.hm; return h ? Math.min(tran, h[1] + (t - h[0]) * KHO.han * M) : tran; };
  const muaDuoc = (s, d) => { if (d > KHO.muaHan) return 0; const du = Math.max(0, s.bac - (d <= KHO.muaDu ? KHO.duThap : KHO.du[s.pv == null ? 1 : s.pv]) * (s.m || 1)); return d <= KHO.muaDu ? du : Math.min(du, hanMuc(s)); };
  const coHang = (k, gia, d) => { const s = S.tgx && S.tgx.tl[k]; return !!s && d <= tranKho(k) && ((s.kho || {})[d] || 0) + muaDuoc(s, d) >= gia; };
  const xuat = (k, gia, d) => { const s = S.tgx.tl[k], kho = Math.min((s.kho || {})[d] || 0, gia), mua = gia - kho; if (kho) s.kho[d] -= kho; if (mua > 0) { if (d === KHO.muaHan) s.hm = [TH.idx(), Math.round(hanMuc(s) - mua)]; s.bac = Math.max(0, s.bac - mua); } dem(mua > 0 ? 'vat_mua' : 'vat_kho'); };
  // suất mỗi tháng theo cấp bậc
  const conSuat = (a, cap) => { const x = a.suatKho; return (KHO.suat[cap] || 1) - (x && x[0] === TH.idx() ? x[1] : 0); };
  const truSuat = a => { const x = a.suatKho, t = TH.idx(); a.suatKho = [t, (x && x[0] === t ? x[1] : 0) + 1]; };
  const capP = p => (window.TLC ? TLC.capNpc(p) : 7), capS = k => (window.TLC ? TLC.st(k).cap : 7);
  const toi = (gia, d) => Object.keys(S.thanh_vien || {}).find(k => S.thanh_vien[k] && ((S.ch || {})[k] || 0) >= diemGia(S.nac, gia) && conSuat(S, capS(k)) > 0 && coHang(k, gia, d)) || null;
  window.TLV = {
    diem: diemGia, coHang, xuat, tran: tranKho, KHO,
    suat: k => conSuat(S, capS(k)), truSuat: () => truSuat(S), suatP: p => conSuat(p, capP(p)), truSuatP: truSuat,
    co: (p, gia) => !!(p && p.k) && (p.diemCH || 0) >= diemGia(p.nac, gia) && conSuat(p, capP(p)) > 0 && coHang(p.k, gia, daiN(p.nac)),
    lay: (p, gia) => { p.diemCH -= diemGia(p.nac, gia); truSuat(p); xuat(p.k, gia, daiN(p.nac)); },
    // người chơi: thế lực mình theo còn đủ điểm, còn suất và kho còn hàng
    cuaToi: gia => toi(gia, daiN(S.nac)),
    doi: (k, gia, d) => { const c = diemGia(S.nac, gia); S.ch[k] -= c; if (d == null) truSuat(S); xuat(k, gia, d == null ? daiN(S.nac) : d); return c; },
    // vì sao không đổi được
    vi: gia => { const d = daiN(S.nac), L = Object.keys(S.thanh_vien || {}).filter(k => S.thanh_vien[k]); if (!L.length) return LOI.t('kho.vi.ngoai'); const k = L.find(k => d <= tranKho(k)); if (d > KHO.tran) return LOI.t('kho.vi.dinh'); if (!k) return LOI.t('kho.vi.tang'); if (!(conSuat(S, capS(k)) > 0)) return LOI.t('kho.vi.suat'); if (((S.ch || {})[k] || 0) < diemGia(S.nac, gia)) return LOI.t('kho.vi.diem', { so: diemGia(S.nac, gia) }); return coHang(k, gia, d) ? '' : LOI.t('kho.vi.het'); },
    // một dòng tình trạng kho cho người trong thế lực
    dong: k => { const s = S.tgx && S.tgx.tl[k]; if (!s) return ''; const t = tranKho(k), r = []; for (let d = 1; d <= t; d++) { const c = ((s.kho || {})[d] || 0) + muaDuoc(s, d), g = window.GC ? GC.T(d) : 1; r.push(LOI.t('kho.dai.' + (c < g * 0.5 ? 'can' : c < g * 4 ? 'it' : 'du'), { dai: d })); } return r.join(' · ') + '. ' + LOI.t('kho.suat', { so: Math.max(0, conSuat(S, capS(k))) }); },
  };
  const tongMon = k => { const t = (DATA.thu_the_luc || {})[k] || {}; return ['C0', 'C1', 'C2', 'C3'].includes(t.tang) && t.linh_vuc !== 'quan_phu'; };
  // công trạng hằng tháng theo cấp bậc; người chơi ở nơi trả lương bằng bạc cũng được điểm (tông môn thì lương đã là điểm)
  const phatDiem = () => {
    if (!window.TLC) return;
    for (const p of NPCS) if (song(p) && p.k) p.diemCH = Math.min(DIEM_TRAN, (p.diemCH || 0) + (LUONG_DIEM[TLC.capNpc(p)] || 3));
    for (const k in S.thanh_vien || {}) if (S.thanh_vien[k] && !tongMon(k)) { const st = TLC.st(k); (S.ch || (S.ch = {}))[k] = (S.ch[k] || 0) + (LUONG_DIEM[st.cap] || 3); }
  };

  // ----- W2c: việc cần người, sinh từ hành động vừa chọn -----
  const VIEC = { tl_tuan: 'tuần tra', tl_giu: 'giữ cứ điểm', tl_mo: 'dựng cơ sở mới', tl_gianh: 'giữ điểm mới giành' };
  const raViec = (k, v, nut) => {
    if (!VIEC[v] || !NODE[nut]) return;
    S.tgx.tl[k].viec = { v, nut, han: TH.idx() + CF.hanViec };
    if (!ngam() && S.thanh_vien && S.thanh_vien[k]) log(`${ten(k)} cần người ${VIEC[v]} ở ${tenNut(nut)} (trong ${CF.hanViec} tháng).`, 'm');
  };
  Q.viecCua = k => { const s = S.tgx && S.tgx.tl[k], x = s && s.viec; return x && x.han > TH.idx() ? x : null; };
  Q.tenViec = v => VIEC[v];
  Q.lamViec = k => {
    const x = Q.viecCua(k); if (!x || S.node !== x.nut) return false;
    if (S.dang || (window.TT && TT.bac() >= 1)) { log('Đang bận hoặc trọng thương: chưa nhận việc được.', 'b'); return false; }
    ngayQua(SU.MO(1)); if (S.chet) return false;
    const s = S.tgx.tl[k]; delete s.viec;
    if (rnd() < TLC.pHong(k, { do_kho_tuong_doi: 0 })) { log(`Việc ${VIEC[x.v]} không thành.`, 'b'); if (window.TT) TT.nang('hỏng việc thế lực'); return false; }
    // làm xong: phần hành động đó mạnh hơn khoảng một nửa
    if (x.v === 'tl_tuan') { if (s.tr) s.tr[1] += 2; const n = S.tgx.nut[x.nut]; if (n) n.an = Math.min(100, n.an + 5); }
    else if (x.v === 'tl_giu') { if (s.gi) s.gi[1] += 2; }
    else if (x.v === 'tl_mo') s.bac += Math.round((s.m || 1) * 1.5);
    else for (const id in S.chuDiem || {}) { const c = S.chuDiem[id]; if (c.k === k) c.t0 = TH.idx() + CF.choGianh; }
    const st = TLC.st(k); st.ut += 8; S.ch[k] = (S.ch[k] || 0) + 6;
    const tien = TLC.tra(k, TLC.luong(k)); dem('viec_nc');
    log(`Xong việc ${VIEC[x.v]} cho ${ten(k)}: uy tín +8, cống hiến +6, ${tien}.`, 'g');
    const th = window.KTL && KTL.thuong ? KTL.thuong(k, S) : null; if (th) log(LOI.t('kc.thuong', { tl: ten(k), so: slMon(TN.nl[th].t, 1), mon: TN.nl[th].t }), 'g');
    return true;
  };
  // ngăn «Trong thế lực»: điểm, việc đang cần người
  const boc = U => {
      const o = U && U.them && U.them.tlc; if (!o || o.tlq) return; o.tlq = 1; const ve0 = o.ve, gan0 = o.gan;
      o.ve = function () {
        const k = (U.st.tlc || {}).k; let h = ve0.apply(this, arguments); if (!k || !TLC.st(k)) return h;
        const x = Q.viecCua(k);
        h += `<h3>Kho vật tu hành</h3><p class="m">Cống hiến: ${(S.ch || {})[k] || 0}. Đổi vật ở mục Tu hành.</p><p class="m">${TLV.dong(k)}</p>`;
        const hiem = window.KTL && KTL.dsNc ? KTL.dsNc(k) : []; if (hiem.length) h += `<p class="m">${LOI.t('kc.kho', { ds: hiem.map(y => y.ten + ' (' + y.gia + ')').join(', ') })}</p>`;
        if (x) h += `<h3>Việc đang cần người</h3><p>${VIEC[x.v]} ở ${String(tenNut(x.nut)).replace(/</g, '&lt;')} <span class="m">còn ${x.han - TH.idx()} tháng · làm mất 1 tháng</span> ` +
          (S.node === x.nut ? '<button class="u-btn son" data-tlq-viec="1">Làm</button>' : '<span class="m">(phải tới nơi)</span>') + '</p>';
        return h;
      };
      o.gan = function (nt) { gan0.apply(this, arguments); nt.querySelectorAll('[data-tlq-viec]').forEach(b => b.onclick = () => { Q.lamViec((U.st.tlc || {}).k); render(); U.ngan.ve(); }); };
  };
  // ngăn kéo có thể đã đăng ký trước khi tệp này nạp
  if (window.TLC && TLC.dangKy) { const dk0 = TLC.dangKy; TLC.dangKy = function (U) { const r = dk0.apply(this, arguments); boc(U); return r; }; boc(window.UI); }

  // ----- tình trạng (L9: chỉ sổ của mình, cứ điểm của mình, nợ của mình) -----
  Q.tinhTrang = (k, s, c) => {
    const M = Math.max(1, s.m || 1), nut = S.tgx.nut;
    let no = 0; for (const key in S.noTL || {}) if (S.noTL[key].d > 1 && key.split('>').includes(k)) no = 1;
    let a = 0, n = 0; for (const id in c.o) if (nut[id]) { a += nut[id].an; n++; }
    const an = n ? a / n : 60;
    return { M, thieu: s.am ? 1 : kep(1 - s.bac / (3 * M), 0, 1), doa: no, batOn: kep(Math.max((50 - s.dk) / 50, (55 - an) / 40), 0, 1), coHoi: kep((s.bac - 6 * M) / (6 * M), 0, 1), an };
  };

  const diemGiu = k => ((window.TN && TN.diem) || []).filter(d => S.chuDiem && S.chuDiem[d.id] && S.chuDiem[d.id].k === k);
  const giaDiem = d => STL.CF.diem * (d.q || 1);

  // các việc mở được và độ lớn từng khoản lợi / hại
  const viecMo = (k, s, c, t, thang, nho) => {
    const { M, thieu, doa, batOn, coHoi } = t, thuT = s.v || 0, trieu = Object.values(SHU.TRIEU).includes(k), ds = [];
    const them = (id, ctx, nut) => ds.push({ id, ctx: Object.assign({ M, mt: loiMT(k, M, id, { nut }) }, ctx), nut });
    const coThue = !(window.CSN && CSN.thay(k)) && (trieu || Object.keys(c.o).some(id => SHU.chi(id) === k)), th = s.th || 0;
    if (coThue && thang - (s.thT || -99) >= CF.choThue) {
      if (th < 1) them('tl_tang_thue', { thu: CF.thue * thuT * 6 * (0.3 + thieu), oan: M * (1.5 + 2 * batOn) });
      if (th > -1) them('tl_ha_thue', { an: M * (0.4 + 3 * batOn + (th > 0 ? 1 : 0)), dk: M * 2 * batOn, ton: CF.thue * thuT * 6 * (0.15 + thieu) });
    }
    if (s.am >= 1 && !(s.cat > thang)) them('tl_cat', { thu: M * (0.6 + 1.5 * thieu), dk: M * 1.5 });
    const xa = Object.keys(c.o).filter(id => !c.nha.includes(id));
    if (s.am >= 3 && xa.length) { const id = xa.sort((a, b) => (nho.km(c.nha, a) - nho.km(c.nha, b)) || (a < b ? -1 : 1)).pop(); them('tl_bo', { thu: M * 2 * thieu + STL.CF.giu * 12, uy: M * 1.5 }, id); }
    if (s.am >= 6) {
      const d = diemGiu(k)[0]; if (d) them('tl_ban', { thu: giaDiem(d) * 12 + M * thieu, ton: giaDiem(d) * 6, uy: M }, d.id);
      if (!(s.no > 0)) them('tl_vay', { thu: M * CF.vayThang * 0.6 * thieu, ton: M * CF.vayThang * 0.3 });
    }
    if (!(c.nl > 0)) return ds;
    if (k.indexOf('tl:') && nho.coNguoi[k] && thang - (s.pvT == null ? -99 : s.pvT) >= CF.choThue) {   // đổi mức phát rồi thì giữ một thời gian, kẻo vừa phát lại bớt
      const pv = s.pv == null ? 1 : s.pv;
      if (pv < 2 && s.bac > 2 * M) them('tl_phat_vat', { dk: M * (0.2 + (100 - s.dk) / 100 + batOn), suc: M * (0.4 + doa + coHoi), ton: M * (0.8 + 2 * thieu) });
      if (pv > 0 && thieu > 0) them('tl_bot_vat', { thu: M * 2 * thieu, dk: M });
    }
    if (!s.suy && (s.mr || 1) < CF.mrTran && s.bac > 3 * M) them('tl_tuyen', { suc: M * (0.8 + 2 * doa + coHoi), ton: M * (1.5 + 2 * thieu) });
    if (s.dk < 90 && s.bac > 2 * M) them('tl_thuong', { dk: M * (0.4 + 4 * batOn + (100 - s.dk) / 100), ton: M * (1 + 2 * thieu) });
    if (thang - ((s.tr && s.tr[1]) || -99) >= CF.choNguoi) {
      const yeu = Object.keys(c.o).filter(id => S.tgx.nut[id]).sort((a, b) => S.tgx.nut[a].an - S.tgx.nut[b].an || (a < b ? -1 : 1))[0];
      const thieuAn = yeu ? (CF.anThap - S.tgx.nut[yeu].an) / 15 : 0; if (thieuAn > 0) { them('tl_tuan', { an: M * 1.5 * thieuAn, thu: M * 0.5 * thieuAn, ton: M * 0.5 * (1 + thieu) }, yeu); }
    }
    if (thang - ((s.gi && s.gi[1]) || -99) >= CF.choNguoi) {
      let yeu = null, ks = 1; for (const id in c.o) { const v = nho.ks[id]; if (v && SHU.chi(id) === k && v[1] < ks) { ks = v[1]; yeu = id; } }
      if (yeu) them('tl_giu', { thu: M * (1 - ks) * 1.5, suc: M * doa, ton: M * 0.5 * (1 + thieu) }, yeu);
    }
    if (!s.suy && (s.cs || []).length < CF.coSo && s.bac > 6 * M) {
      const id = Object.keys(c.o).filter(x => S.tgx.nut[x] && !(s.cs || []).includes(x)).sort((a, b) => S.tgx.nut[b].pt - S.tgx.nut[a].pt || (a < b ? -1 : 1))[0];
      if (id) them('tl_mo', { thu: M * 2 * (0.5 + coHoi), ton: M * 1.5 * (1 + 2 * thieu), rui: M * 0.8 }, id);
    }
    return ds;
  };

  const CHU = { tl_tang_thue: 'tăng phí', tl_ha_thue: 'giảm phí', tl_tuyen: 'tuyển thêm người', tl_thuong: 'phát thưởng', tl_tuan: 'cho người tuần tra', tl_giu: 'đưa thêm người về giữ', tl_mo: 'mở thêm cơ sở', tl_gianh: 'đi giành điểm tài nguyên', tl_cat: 'cắt giảm chi tiêu', tl_bo: 'rút người', tl_ban: 'bán điểm tài nguyên', tl_vay: 'vay tiền trang', tl_phat_vat: 'phát thêm vật tu hành', tl_bot_vat: 'bớt vật tu hành' };
  Q.chu = id => CHU[id] || id;

  const lam = (k, s, v, thang, t) => {
    const M = t.M, id = v.id;
    if (id === 'tl_tang_thue' || id === 'tl_ha_thue') { s.th = (s.th || 0) + (id === 'tl_tang_thue' ? 1 : -1); s.thT = thang; if (id === 'tl_ha_thue') s.dk = Math.min(100, s.dk + 4); }
    else if (id === 'tl_tuyen') { s.mr = +Math.min(CF.mrTran, (s.mr || 1) + CF.mr).toFixed(2); s.bac -= Math.round(M); }
    else if (id === 'tl_thuong') { s.bac -= Math.round(M); s.dk = Math.min(100, s.dk + 8); }
    else if (id === 'tl_tuan') { s.tr = [v.nut, thang + CF.hanViec]; s.bac = Math.max(0, s.bac - Math.round(M * 0.3)); }
    else if (id === 'tl_giu') { s.gi = [v.nut, thang + CF.hanViec]; s.bac = Math.max(0, s.bac - Math.round(M * 0.3)); }
    else if (id === 'tl_mo') { (s.cs || (s.cs = [])).push(v.nut); s.bac -= Math.round(M * 3); }
    else if (id === 'tl_cat') { s.cat = thang + 6; s.dk = Math.max(0, s.dk - 8); }
    else if (id === 'tl_bo') { (s.bo || (s.bo = [])).push(v.nut); s.dk = Math.max(0, s.dk - 3); }
    else if (id === 'tl_phat_vat') { s.pv = (s.pv == null ? 1 : s.pv) + 1; s.pvT = thang; s.dk = Math.min(100, s.dk + 6); }
    else if (id === 'tl_bot_vat') { s.pv = (s.pv == null ? 1 : s.pv) - 1; s.pvT = thang; s.dk = Math.max(0, s.dk - 6); }
    else if (id === 'tl_vay') { const n = Math.round(M * CF.vayThang); s.bac += n; s.no = Math.round(n * CF.vayLai); }
    else if (id === 'tl_ban') {
      const d = TN.diem.find(x => x.id === v.nut), gia = Math.round(giaDiem(d) * 12), L = S.tgx.tl;
      const mua = Object.keys(L).filter(x => x !== k && L[x].bac >= gia * 2 && window.TLQ && TLQ.diem(k, x) >= 0).sort((a, b) => TLQ.diem(k, b) - TLQ.diem(k, a) || (a < b ? -1 : 1))[0];
      if (!mua) return false;
      L[mua].bac -= gia; s.bac += gia; S.chuDiem[d.id] = { k: mua, t: thang };
    }
    return true;
  };

  const bao = (k, v) => {
    if (ngam() || typeof log !== 'function') return;
    const id = v.nut && NODE[v.nut] ? v.nut : null, o = id || (SHU.chi(S.node) === k || SHU.hc(S.node) === k ? S.node : null);
    if (o === S.node) log(v.id === 'tl_bo' ? `${ten(k)} rút người khỏi ${tenNut(S.node)}.` : `${ten(k)} ${CHU[v.id]}${id ? ' ở đây' : ''}.`, 'm');
  };

  // cân nhắc một thế lực; trả việc đã làm (hoặc null)
  Q.xet = (k, thang, nho, dau, chiKhung) => {
    const s = S.tgx.tl[k]; if (!s || !s.m) return null;
    const c = DS.coSo(k, nho.cu), t = Q.tinhTrang(k, s, c), a = Q.nguoi(k, dau);
    let ds = viecMo(k, s, c, t, thang, nho); if (chiKhung) ds = ds.filter(x => /tl_(cat|bo|ban|vay|tang_thue)/.test(x.id));
    ds.push({ id: 'tl_khong', ctx: { M: t.M, cho: t.M * (0.2 + 1.5 * t.thieu + t.batOn + 0.5 * t.doa + 0.3 * t.coHoi) } });
    const ban = ds.map(v => Object.assign(CN.xet(a, v.id, Object.assign({ khoa: k + ':' + thang }, v.ctx)), { v }));
    ban.sort((x, y) => (y.diem == null ? -1e18 : y.diem) - (x.diem == null ? -1e18 : x.diem));
    const chon = ban[0]; if (!chon || chon.id === 'tl_khong') return null;
    if (!lam(k, s, chon.v, thang, t)) return null;
    s.hd = [thang, chon.id, chon.v.nut || null]; raViec(k, chon.id, chon.v.nut); dem(chon.id); if (chon.v.ctx.mt > 0) dem('theo_mt'); bao(k, chon.v);
    return chon.v;
  };

  // thế lực có đi giành điểm d không (thay xác suất cũ ở the_luc_them.js); đối thủ: { s: sức bên giữ }
  Q.muonGianh = (k, d, ta, doi, pThang) => {
    const s = STL.so(k), thang = TH.idx(); if (s.suy || thang - (s.gT || -99) < CF.choGianh) return false;
    const c = DS.coSo(k, DS.cuDiem().cu), t = Q.tinhTrang(k, s, c), a = Q.nguoi(k), p = pThang != null ? pThang : doi ? ta * ta / (ta * ta + doi * doi) : 1, M = t.M;   // pThang: xác suất hai người ra đấu (ATG), cùng số với lúc đấu thật
    const mt = loiMT(k, M, 'tl_gianh', { nut: d.n, diem: d, giu: ((S.chuDiem || {})[d.id] || {}).k }) * p, r = CN.xet(a, 'tl_gianh', { M, mt, khoa: d.id + ':' + thang, thu: giaDiem(d) * 12 * p, suc: M * t.coHoi * p, ton: M * 0.5 * (1 + 2 * t.thieu), rui: doi ? M * 2 * (1 - p) + giaDiem(d) * 4 : 0 });
    const k0 = CN.xet(a, 'tl_khong', { M, cho: M * (0.2 + 0.3 * t.coHoi) });
    if (!(r.diem > k0.diem)) return false;
    s.gT = thang; s.hd = [thang, 'tl_gianh', d.n]; raViec(k, 'tl_gianh', d.n); dem('tl_gianh'); if (mt > 0) dem('theo_mt'); return true;
  };

  // an ninh cộng thêm theo nút: thuế (dân oán) và tuần tra
  Q.anThem = () => {
    const r = {}, L = (S.tgx && S.tgx.tl) || {}, thang = TH.idx();
    for (const id in S.tgx.nut) { const a = L[SHU.hc(id)], b = L[SHU.chi(id)]; const v = -CF.oanAn * (((a && a.th) || 0) + (window.CSN && CSN.co(id) ? 0 : (b && b.th) || 0)) / 2 + (window.CSN ? CSN.an(id) : 0); if (v) r[id] = v; }
    for (const k in L) if (L[k].tr && L[k].tr[1] > thang) r[L[k].tr[0]] = (r[L[k].tr[0]] || 0) + CF.tuanAn;
    return r;
  };

  Q.thang = () => {
    const t = SHU.tgx(), thang = TH.idx(); if (t.qT === thang || !t.ds) return; t.qT = thang; phatDiem();
    const { cu } = DS.cuDiem(), dau = dauCua(), trieu = Object.values(SHU.TRIEU), goc = (window.DATA_HE || {}).tl_goc || {};
    const coNguoi = {}; for (const p of NPCS) if (song(p) && p.k) coNguoi[p.k] = 1;
    const nho = { cu, coNguoi, ks: DS.k || DS.kiemSoat(), km: (nha, id) => { let m = 1e9; for (const h of nha) { const d = ADJ[h] && h === id ? 0 : DS.km(h, id); if (d < m) m = d; } return m; } };
    for (const k of Object.keys(t.tl).sort()) {
      const s = t.tl[k];
      if (s.no > 0) { const tra = Math.min(s.bac, Math.ceil((s.m || 1) * CF.vayLai / 2)); s.bac -= tra; s.no = Math.max(0, s.no - tra); }
      if (s.am >= 12) s.suy = 1; else if (s.suy && !s.am && s.bac > 3 * (s.m || 1)) delete s.suy;
      const lon = !!goc[k] || trieu.includes(k);
      if (!lon && !s.am) continue;
      if ((thang + Math.floor(RNG.bam('tlqk|' + k) * CF.ky)) % CF.ky) continue;
      Q.xet(k, thang, nho, dau, !lon);
    }
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); Q.thang(); return r; };

  // hộp thông tin nút đang đứng: việc mới nhất của thế lực ở đây
  const tom0 = SHU.tom; SHU.tom = id => {
    let r = tom0(id); if (id !== S.node || !S.tgx) return r;
    const thang = TH.idx();
    for (const k of [SHU.chi(id), SHU.hc(id)]) {
      const s = k && S.tgx.tl[k], h = s && s.hd; if (!h || thang - h[0] > 6 || (h[2] && h[2] !== id && NODE[h[2]])) continue;
      r += `<span class="m">${String(ten(k)).replace(/</g, '&lt;')}: ${h[1] === 'tl_bo' ? 'đã rút người khỏi đây' : 'mới ' + CHU[h[1]]}</span>`;
    }
    return r;
  };
})();
