/* MP — mô phỏng độc lập với thực tại ("radio tương lai") — G1.1, KE-HOACH-AP-THIET-KE.md.
   Nguồn: thiet-ke.md A#1 (chụp thế giới, chạy, trả tin), A#3 (luôn chạy tới tối đa, có thể chết giữa chừng), the_gioi/31 §1, 55 §3; chốt Q2–Q6 (2026-11-26).
   Cách chạy: trừ phí THẬT (bạc + tâm lực) → TG.chup() → TG.batNgam() → đặt RNG.hatLech riêng cho lần này → vòng THEO GIỜ trên chính S/NPCS
   (nhân vật tự chọn việc theo tag, tạm dùng SH.chonViec/SH.HUONG tới G2.1; sự kiện được kích hoạt như chơi thật; bước sự kiện không cần chọn thì tua)
   → dừng khi chết / trần kĩ thuật / game yêu cầu chọn (G3.1 sẽ dừng hỏi rồi chạy tiếp) → gom báo cáo → TG.tatNgam() → TG.khoiPhuc().
   Thực tại chỉ đổi: bạc + tâm lực (phí) và báo cáo S.mp_bao. Thưởng chọn một: G1.5. Khí vận nội bộ/thiên đạo phục kích: G1.2. Báo cáo: G1.3. Cái giá: G1.6. Bản mô phỏng chạy thật cũ (SH.chay/apLuc) đã gỡ ở G1.7.
   (2026-12-23, the_gioi/183 đợt X9) BƯỚC THEO THÁNG: tầm nghe tính bằng tháng (MP.sauThang: 1, 2, 2, 4, 6 theo đại cảnh giới); mỗi bước là một lượt sang tháng thật của bản sao (TH.thangQua).
   Hết tầm thì dừng, nhưng chuyện ập tới đúng lúc sang tháng cuối (có người tìm tới, sự kiện, siết nợ, chết) vẫn được nghe. Tháng đầu luôn đúng y thực tại: khí vận chưa tụt, dãy số chưa lệch,
   chưa có thiên đạo phục kích; từ tháng thứ hai mới lệch dần. Không cắt theo đồng hồ máy nên cùng hạt cùng kết quả. Tắt: ?mpt=0 (tính theo ngày, chạy tới khi gục như trước). Bản thôn không dùng file này.
   Mọi số tạm nằm trong MP.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TG || !window.SH || !window.RNG) return;
  const MP = window.MP = {};
  const CF = MP.CF = {
    thang: !/[?&]mpt=0(&|$)/.test(location.search),   // bước theo tháng
    sauThang: 1,       // tạm: tầm nghe ở Ngoại Luyện (tháng); đại cảnh giới sau × TD.sauB mỗi bậc, làm tròn
    tranMsThang: 60000, // tạm: chỉ để máy không treo khi có lỗi; tầm nghe đã chặn trước rất xa
    tranNgay: 400,     // tạm: trần an toàn kĩ thuật (Q4: bản đầu chạy tới khi chết; đo số ngày sống rồi mới bàn giới hạn theo cảnh giới)
    tranMs: 6000,      // tạm: trần thời gian chạy thực (ms) — chạm thì dừng và báo chậm (Q6)
    thuc: 16,          // tạm: số giờ thức trong ngày; quá thì ngủ sang ngày mới
    tam: 0.2,          // V41: mỗi lần trừ 20% tâm lực tối đa (G1.6 chỉnh tiếp)
    lichToiDa: 12      // A#12: giữ tối đa 12 lần mô phỏng (tóm tắt)
  };
  // tạm (tới G2.1): số giờ một lượt việc, nơi làm việc trong khu
  const GIO = { tu_luyen: 6, hoc_vo: 4, hai_thuoc: 8, nghi_duong: 8, nghe_ngong: 4, giao_du: 3, bi_canh: 8, lam_thue: 4, dot_pha: 3 };
  const NOI = { tu_luyen: ['luyen'], hoc_vo: ['tap', 'hoc'], hai_thuoc: ['ngoai'], bi_canh: ['tham_hiem'], nghe_ngong: null, giao_du: null, nghi_duong: null, lam_thue: ['viec'], dot_pha: null };
  const now = () => (window.performance && performance.now) ? performance.now() : Date.now();
  const hmax = () => mx('khi_huyet');

  // G1.6 cái giá (A#4, A#5, V19, V41, V42 + Q5): bạc = 28 × 1,55^cg × hệ số xuất thân — chỉ tăng theo ĐẠI cảnh giới; + 20% tâm lực tối đa.
  // Không đạo tâm, không trừ khí vận thật. Tối đa 1 lần/ngày (S.mp_ngay). cg = đại cảnh giới − 1 (cùng MP.sau).
  CF.phiGoc = 28; CF.phiMu = 1.55; // hệ số theo xuất thân ở xuat_than.json «phi_mp»: khất cái ×1,5; hào môn ×1; thường dân ×1,15
  MP.phi = () => {
    const hs = XT.cua('phi_mp');
    return { bac: Math.round(CF.phiGoc * Math.pow(CF.phiMu, dai(S.nac) - 1) * hs), tam: Math.round(mx('tam_luc') * CF.tam) };
  };
  MP.kiem = hid => {
    if (!S.hero) return 'Chưa vào ván.';
    if (TG.ngam) return 'Đang chạy một mô phỏng khác.';
    if (S.ay) return 'Có người đang tìm bạn: hãy giải quyết trước.';
    if (S.chet) return 'Bạn đã chết.';
    if (S.mp_ngay != null && Math.floor((S.mp_ngay - 1) / 30) === Math.floor((S.ngay - 1) / 30)) return 'Tháng này đã mô phỏng rồi (tối đa 1 lần mỗi tháng).';
    if (MP.choThuong()) return 'Hãy chọn thưởng của lần mô phỏng trước (hoặc bỏ thưởng).';
    const h = SH.HUONG.find(x => x.id === hid); if (!h) return 'Không rõ hướng mô phỏng.';
    if (h.id !== 'su_kien' && S.dang) return 'Đang trong sự kiện: chọn hướng «Theo sự kiện», hoặc hoàn tất / bỏ sự kiện.';
    const k = h.ok(); if (!k.ok) return k.ly;
    const p = MP.phi(); if (S.bac < p.bac) return `Mô phỏng tốn ${p.bac} bạc, bạn chưa đủ.`; if (S.tam < p.tam) return `Mô phỏng tốn ${p.tam} tâm lực, bạn chỉ còn ${Math.round(S.tam)}.`;
    return '';
  };

  // ---------- ảnh trạng thái để so trước/sau (G1.5 dùng làm thưởng) ----------
  const anh = () => {
    const kn = {}; Object.keys(S.kn || {}).forEach(id => { const s = S.kn[id]; if (s) kn[id] = { tang: s.tang || 0, td: Math.round(s.td || 0) }; });
    return { nac: S.nac, cs: S.cs ? Object.assign({}, S.cs) : null, td: S.dp ? Math.round(S.dp.td * 10) / 10 : 0, dk: S.dp && S.dp.dk ? Object.assign({}, S.dp.dk) : {}, kn, hp: Math.round(S.hp), hpMax: hmax(), bac: S.bac, ngay: S.ngay, gio: S.gio, node: S.node, kv: S.khi_van };
  };

  // ---------- đi tới nơi làm việc trong khu (tốn giờ như người chơi) ----------
  const tim = k => DD_ACT.find(a => a.k === k);
  const khu = () => ((DATA.dia_diem && DATA.dia_diem[S.node]) || { dia_diem: [] }).dia_diem.filter(d => ddLo(d));
  const noiCua = id => {
    if (id === 'tu_luyen' && S.node === S.nha && !khu().some(d => tim('luyen') && tim('luyen').ok(d))) return 'nha_rieng';
    const ks = NOI[id]; if (!ks) return 'hub';
    for (const k of ks) { const a = tim(k); const d = a && khu().find(x => a.ok(x)); if (d) return d.id; }
    return null;
  };
  const diToi = id => {
    if (!id || id === S.dd) return; const h = ddPath(S.dd, id); if (h === null) return;
    S.dd = id;
    if (!S.dang && !S.chet) thuTrigger('vao_dia_diem');
  };
  const ngu = () => { TH.thangQua(); };   // ngủ tới sáng hôm sau (ngayQua + sự kiện 'moi_ngay' trong ddTroiGio)

  // ---------- sự kiện trong bản sao: tua bước không cần chọn; trả lý do dừng khi game yêu cầu chọn (55 §3, Q3) ----------
  const tuaSK = () => {
    let g = 0;
    while (S.dang && g++ < 80) {
      const dd = S.dang, ev = evCua(dd), ten = ev ? ev.ten : dd.id;
      if (dd.bat) { if (!dd.bat.win || S.hp < hmax() * 0.3) return { ly: `thua trận / máu thấp trong sự kiện «${ten}»`, loai: 'mau_thap', ev: dd.id }; const nx = dd.bat.next; dd.bat = null; if (dd.bat_kind === 'pk') { dd.bat_kind = null; continue; } tiep(nx); continue; }
      if (dd.step === '__lap') { const kq = ev.ket_qua; if (kq.kieu === 'co_dinh') { apAll(kq.thuong, ev); finish(true); continue; } return { ly: `sự kiện «${ten}» cần bạn chọn`, loai: 'lua_chon', ev: dd.id, step: '__lap' }; }
      const s = stepOf(ev, dd.step); if (!s) return { ly: `lỗi bước sự kiện «${ten}»`, loai: 'loi', ev: dd.id };
      if (s.loai === 'lua_chon') return { ly: `sự kiện «${ten}» cần bạn chọn`, loai: 'lua_chon', ev: dd.id, step: dd.step };
      if (s.loai === 'nop_vat') { const vt = vatTen(s.yeu_cau.vat_pham); const can = slCan(vt, s.yeu_cau.so, 'nop|' + s.yeu_cau.vat_pham); if ((S.tui[vt] || 0) >= can - 1e-6) { themVat(vt, -can); apAll(s.thuong_buoc, ev); resolvePk(); tiep(s.tiep); continue; } return { ly: `sự kiện «${ten}» cần nộp ${vt} (thiếu)`, loai: 'nop_vat', ev: dd.id, step: dd.step }; }
      if (s.loai === 'chien_dau') { apAll(s.thuong_buoc, ev); resolvePk(); const b = battle(s.yeu_cau.do_kho, 'kẻ địch', null, { loai: s.yeu_cau.thuc_the_nhiem_vu === 'yeu_thu' ? 'yeu_thu' : 'nguoi' }); dd.bat = b; dd.bat.next = s.tiep; continue; }
      if (s.loai === 'mo_khu') moKhu(s.yeu_cau && s.yeu_cau.khu_do_su_kien);
      apAll(s.thuong_buoc, ev); resolvePk();
      if (s.loai === 'den_vi_tri') ngayQua(Math.max(1, Math.round((s.vi_tri && s.vi_tri.ban_kinh_km || 4) / 4)), true);
      if (s.loai === 'cho') ngayQua(s.thoi_gian_ngay || 1, true);
      if (s.loai === 'ket_thuc') { tiep(null); continue; }
      tiep(s.tiep);
    }
    return S.dang ? { ly: 'sự kiện quá nhiều bước', loai: 'loi', ev: S.dang.id } : null;
  };

  // ---------- G1.2 khí vận nội bộ + thiên đạo phục kích (chỉ trong bản sao) ----------
  // Nguồn: thiet-ke.md A#2, A#6, A#7 (V10, V11, V19c, V22); game/engine.js heavenTick0 + badRoll + maxDepth.
  // cg = đại cảnh giới − 1 (0..4) thay rk của bản cũ — tạm. Khí vận THẬT không đổi (Q5): S được khôi phục sau mô phỏng.
  const TD = MP.TD = { G: 3, sauA: 20, sauB: 1.55, pA: 55, pB: 3, pHs: 0.5, pTran: 10, manhPen: 25, manhNguong: 1.15, divHs: 0.5,
    pk: 0.005, pkManh: 0.05, xau: 25, hcXau: 0.02, hoiThang: 0.5 };
  const cgOf = () => dai(S.nac) - 1;
  MP.sau = () => Math.round(TD.sauA * Math.pow(TD.sauB, cgOf()));                 // độ sâu tối đa (A#3): 20, 31, 48, 74, 115 ngày
  MP.sauThang = () => Math.max(1, Math.round(CF.sauThang * Math.pow(TD.sauB, cgOf())));   // tầm nghe theo tháng: 1, 2, 2, 4, 6
  const pmaxOf = () => TD.pHs * (TD.pA - TD.pB * cgOf());
  const sucManh = () => Math.sqrt(mx('khi_huyet') * Math.max(1, atk())) * (1 + 0.5 * (window.DP && DP.pct ? DP.pct() : 0));   // strengthOf bản cũ
  const sig = x => 1 / (1 + Math.exp(-x)), lgt = p => Math.log(p / (1 - p));
  const xauK = (p, K) => rS() < 1 - Math.pow(1 - sig(lgt(Math.min(0.999, Math.max(0.001, p))) + (50 - S.khi_van) / TD.xau), K);   // badRoll: khí vận thấp thì việc xấu dễ xảy ra
  const thienDao = td => {
    const rel = td.ngay - td.ng0, pm = pmaxOf(), dm = Math.max(1, td.sau - TD.G), A = Math.max(0, sucManh() / td.suc0 - TD.manhNguong);
    td.Amax = Math.max(td.Amax, A);
    apDao(td, rel <= TD.G ? 0 : Math.min(pm + TD.pTran, pm * Math.pow((rel - TD.G) / dm, 2) + TD.manhPen * A), A, pm, 1);
  };
  // theo tháng: gọi khi đã sống xong td.th tháng mà vẫn còn trong tầm; cùng đường cong, chia theo tầm tháng
  const thienDaoThang = td => {
    const pm = pmaxOf(), A = Math.max(0, sucManh() / td.suc0 - TD.manhNguong); td.Amax = Math.max(td.Amax, A);
    apDao(td, Math.min(pm + TD.pTran, pm * Math.pow(Math.min(1, td.th / td.T), 2) + TD.manhPen * A), A, pm, TH.CF.ngayThang);
  };
  // K = số ngày gộp trong lượt này: oán hận cộng ×K, xác suất bị phục kích gộp 1 − (1 − p)^K
  const apDao = (td, pen, A, pm, K) => {
    S.khi_van = Math.max(0, Math.round(td.kv0 - pen));                             // trong mô phỏng khí vận chỉ giảm, không vượt mức lúc bắt đầu
    RNG.lech = TD.divHs * Math.pow(Math.min(1, pen / (pm + TD.pTran)), 2);          // V19b: lệch dần khỏi thực tại theo đường khí vận
    td.pen = pen; td.kvMin = Math.min(td.kvMin, S.khi_van);
    if (S.khi_van < 50) NPCS.forEach(p => { if (!p.vo) p.hc = (p.hc || 0) - (50 - S.khi_van) * TD.hcXau * K; });   // xui thì dễ chuốc oán
    if (xauK(TD.pk + TD.pkManh * A, K)) {
      td.pk++; const manh = rS() < Math.min(0.5, A * 0.6), lv = Math.max(1, Math.min(18, S.nac + (manh ? (A > 0.9 ? 1 : 0) : -1)));
      log('Vận rủi dồn dập: một toán sát thủ lạ mặt phục kích bạn giữa đường.', 'b');
      const b = (window.gaySu || battle)(manh ? 'kho' : 'vua', 'sát thủ lạ mặt', lv);
      if (b && b.win) { S.hp = Math.max(S.hp, Math.round(mx('khi_huyet') * TD.hoiThang)); log('Bạn đánh lui bọn chúng, nhưng không ai biết ai thuê chúng.', 'b'); }
      else { S.chet = true; log('Bạn chết trong một cuộc phục kích không rõ lai lịch, như thể trời cao không dung kẻ nhìn thấy quá nhiều.', 'b'); }
    }
  };

  // mô tả chuyện cần chọn (lấy TRƯỚC khi khôi phục thế giới)
  const moLC = r => {
    try {
      const ev = TOAN_ID.get(r.ev); if (!ev) return;
      const ten = ev.ten || r.ev;
      if (r.step === '__lap') { const kq = ev.ket_qua || {}; r.mo = ten + ': ' + (kq.mo_ta || ev.mo_ta || ''); r.ops = (kq.lua_chon || []).map(x => x.nhan); return; }
      const st = stepOf(ev, r.step); if (!st) return;
      r.mo = ten + ': ' + (st.mo_ta || ''); r.ops = r.loai === 'nop_vat' ? ['Bỏ sự kiện, sống tiếp'] : ((st.yeu_cau && st.yeu_cau.lua_chon) || []).map(x => x.nhan);
    } catch (er) { }
  };

  // ---------- G1.5 tự đột phá trong bản sao (chốt 2026-11-26: tích luỹ đầy + qua cổng chặn thì nhân vật tự thử; không dùng đan) ----------
  const tuDP = td => {
    if (window.TUH) TUH.tuQua();   // ?th=1: tự vượt ngưỡng mini game trong bản sao
    if (window.TUH && TUH.sanSang && TUH.sanSang() && !(window.TT && TT.cur())) { const n1 = S.nac; DP.thu([]); td.dot.push({ n: S.ngay, tu: n1, den: S.nac, ok: S.nac > n1, bb: false }); return true; }   // bán bộ đầy: bản sao tự đột phá
    if (!window.DP || !DP.dk || !DP.dk() || !S.dp || !DP.du() || DP.chan().length) return false;
    const n0 = S.nac; if (n0 === td.nac0) td.tdMax = Math.max(td.tdMax, S.dp.td);
    DP.thu([]); td.dot.push({ n: S.ngay, tu: n0, den: S.nac, ok: S.nac > n0, bb: !!(S.th && S.th.banBo) }); return true;
  };

  // ---------- G3.1: áp lựa chọn người chơi đã chọn ở lần nghe trước (chạy lại tất định tới chỗ dừng rồi đi tiếp) ----------
  const apChon = (d, o, viec) => {
    const het = !o.chon || (o.ci || 0) >= o.chon.length; if (!d.ops || !d.ops.length) return false;
    const tq = het && (o.tc == null ? S.mp_tc : o.tc) && MP.tuQuyet ? MP.tuQuyet(d) : null; if (het && !tq) return false;   // đợt 0.8: công tắc «tự quyết theo tính cách» (mp_song.js)
    const luu = tq ? null : o.chon[o.ci || 0], cu = luu && typeof luu === 'object' ? luu : null, i = tq ? tq.i : cu ? cu.i : luu, tu = tq || cu; if (i == null || i < 0 || i >= d.ops.length) return false;
    if (tq) (o.chon || (o.chon = [])).push({ i, vi: tq.vi }); o.ci = (o.ci || 0) + 1;   // tự quyết cũng ghi vào dãy: nghe tiếp phát lại đúng, đổi công tắc giữa chừng không lệch
    viec.push({ n: S.ngay, g: S.gio, id: 'chon', dam: true, mo: tu ? `${d.mo ? String(d.mo).split(':')[0].slice(0, 60) + ': ' : ''}tự chọn «${d.ops[i]}»${tu.vi ? ', vì ' + tu.vi : ''}` : `bạn chọn «${d.ops[i]}»`, node: S.node, dd: S.dd });
    if (d.ap) { d.ap(i); return true; }   // G3.3: lựa chọn do hệ khác dựng (bí cảnh…)
    if (d.loai === 'ay') { AY.giai(S.ay.opts[i].id); return true; }
    if (d.loai === 'trong_thuong') { o.daTT = true; return true; }
    const dd = S.dang; if (!dd) return true; const ev = evCua(dd);
    if (d.loai === 'mau_thap') { const nx = dd.bat.next; dd.bat = null; if (dd.bat_kind === 'pk') dd.bat_kind = null; else tiep(nx); return true; }
    if (d.loai === 'nop_vat') { bo(); return true; }
    if (d.loai === 'lua_chon') {
      if (dd.step === '__lap') { const op = (ev.ket_qua.lua_chon || [])[i]; apAll(chay(op), ev); resolvePk(); finish(true); return true; }
      const st = stepOf(ev, dd.step), op = st.yeu_cau.lua_chon[i]; apAll(chay(op), ev); resolvePk(); tiep(op.tiep !== undefined ? op.tiep : st.tiep); return true;
    }
    return false;
  };
  // ---------- vòng theo giờ trên bản sao ----------
  const vong = (h, t0, o) => {   // o.do: CHỈ để đo (Q4) — gặp lựa chọn thì bỏ sự kiện / từ chối rồi chạy tiếp, thay cho G3.1
    const ng0 = S.ngay, st = { h, lich: [] }, viec = [], i0 = TH.idx(), T = MP.sauThang(), het = () => CF.thang && TH.idx() - i0 >= T; let dung = null;
    const td = MP._td = { ng0, th: 0, T, sau: CF.thang ? T * TH.CF.ngayThang : MP.sau(), suc0: Math.max(1, sucManh()), kv0: S.khi_van, kvMin: S.khi_van, pen: 0, pk: 0, Amax: 0, ngay: ng0, lc: 0, nac0: S.nac, tdMax: S.dp ? S.dp.td : 0, dot: [] };
    for (let g = 0; ; g++) {
      if (!CF.thang) while (td.ngay < S.ngay && !S.chet) { td.ngay++; thienDao(td); }
      if (S.chet) { dung = { ly: TG.lyChet ? LOI.t('mp.dung.chet', { vi: TG.lyChet.replace(/\.$/, '') }) : LOI.t('mp.dung.chet_tron'), loai: 'chet' }; break; }
      if (S.ngay - ng0 >= CF.tranNgay) { dung = { ly: `chạm trần kĩ thuật ${soThang(CF.tranNgay)} tháng`, loai: 'tran' }; break; }
      if (now() - t0 > (CF.thang ? CF.tranMsThang : CF.tranMs)) { dung = { ly: LOI.t('mp.dung.cham', { giay: Math.round((now() - t0) / 1000) }), loai: 'cham' }; break; }
      if (g > CF.tranNgay * 40) { dung = { ly: 'vòng lặp bất thường', loai: 'loi' }; break; }
      if (S.ay && o.do) { td.lc++; AY.giai(S.ay.opts.some(x => x.id === 'chay') ? 'chay' : 'tu_choi'); continue; }
      // G3.1: dừng khi trọng thương (một lần mỗi lượt nghe, trừ khi đã chọn sống tiếp)
      if (!S.dang && !S.ay && !S.bc_trong && !het() && window.TT && TT.bac && TT.bac() >= 1 && !o.daTT) { const d0 = { ly: 'bạn bị trọng thương', loai: 'trong_thuong', mo: 'Trọng thương — tiếp tục sống theo hướng này (dưỡng thương trước) hay dừng nghe?', ops: ['Dưỡng thương rồi sống tiếp'] };
        if (o.do) { o.daTT = true; continue; } if (apChon(d0, o, viec)) continue; dung = d0; break; }
      if (S.ay) { const p = NPCS[S.ay.npc], d0 = { ly: `${p ? p.ten : 'có người'} tìm tới, cần bạn chọn cách đáp`, loai: 'ay', npc: S.ay.npc, mo: String(S.ay.txt || ''), ops: (S.ay.opts || []).map(x => x.nhan) }; if (apChon(d0, o, viec)) continue; dung = d0; break; }
      if (window.CM && CM.mpHoi) { const d0 = CM.mpHoi(); if (d0) { if (o.do) { d0.ap(0); continue; } if (apChon(d0, o, viec)) continue; dung = d0; break; } }   // 182 Đ5: qua đại cảnh giới thì dừng cho chọn cải mệnh của dòng đời này
      if (S.dang) { const r = tuaSK(); if (r && o.do && r.loai !== 'loi' && S.dang) { td.lc++; bo(); continue; } if (r) { if (r.loai === 'lua_chon' || r.loai === 'nop_vat') moLC(r); if (r.loai === 'mau_thap') r.ops = ['Đánh / đi tiếp']; if (apChon(r, o, viec)) continue; dung = r; break; } viec.push({ n: S.ngay, g: S.gio, id: 'su_kien', mo: 'sự kiện kết thúc', node: S.node, dd: S.dd }); continue; }
      if (het()) { dung = { ly: LOI.t('mp.dung.het_tam', { n: T }), loai: 'tam' }; break; }   // chuyện của lúc sang tháng cuối đã nghe xong ở trên
      if (CF.thang) { const d = TH.idx() - i0; while (td.th < d && !S.chet) { td.th++; thienDaoThang(td); } if (S.chet) continue; }
      if (h.id === 'su_kien') { dung = { ly: 'sự kiện đã xong', loai: 'xong' }; break; }
      if (tuDP(td)) continue;
      if (window.BC && BC.mpBuoc) {   // G3.3: bí cảnh trong bản sao — đi giành suất, vào, đi sâu, rút ra (lựa chọn quan trọng thì dừng hỏi)
        const b = BC.mpBuoc(viec);
        if (b === 'tiep') continue;
        if (b && b.ops) { if (o.do) { o.bc = (o.bc || 0) + 1; viec.push({ n: S.ngay, g: S.gio, id: 'chon', mo: `(đo) chọn «${b.ops[b.mac || 0]}»`, node: S.node, dd: S.dd }); b.ap(b.mac || 0); continue; } if (apChon(b, o, viec)) continue; dung = b; break; }
      }
      const v = SH.chonViec(st), gio = GIO[v.id] || 4;
      if (S.gio + gio > CF.thuc) { ngu(); continue; }
      diToi(noiCua(v.id)); if (S.dang || S.chet || S.ay) continue;            // trên đường bị sự kiện / kẻ tìm tới chen vào
      if (S.gio + gio > CF.thuc) { ngu(); continue; }
      const n = S.ngay, g0 = S.gio, mo = v.ngay() || ''; st.lich.push(v.id);
      viec.push({ n, g: g0, id: v.id, mo, dam: !!v.dam, node: S.node, dd: S.dd });
      if (S.ngay === n) ddTroiGio(gio);
    }
    return { dung, viec };
  };

  // ---------- gom báo cáo ----------
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const tenViec = id => (SH.HUONG.find(x => x.id === id) || { ten: id === 'su_kien' ? 'Sự kiện' : id === 'chon' ? 'Gặp chuyện' : id }).ten;
  const tenNoi = (node, dd, node0) => {
    let t;
    if (dd === 'hub') t = 'Phố chính';
    else { const k = DATA.dia_diem && DATA.dia_diem[node]; const d = k && k.dia_diem.find(x => x.id === dd); t = d ? (d.ten || dd) : (dd || ''); }
    if (node !== node0 && NODE[node]) t += (t ? ' · ' : '') + NODE[node].ten;
    return t;
  };
  const moc = n => CF.thang ? TH.idx(n) * TH.CF.ngayThang + 1 : n;   // khoá gom dòng báo cáo: theo tháng (hoặc theo ngày khi ?mpt=0)
  const baoCao = (h, truoc, sau, kq, nk, ms) => {
    const raw = [];
    kq.viec.forEach(x => raw.push({ n: x.n, g: x.g, noi: tenNoi(x.node, x.dd, truoc.node), t: tenViec(x.id) + ': ' + (x.mo || ''), dam: !!x.dam }));
    nk.forEach(x => { if (/^(Ăn ở|Sang (tháng|Năm) \d)/.test(x.t)) return; raw.push({ n: x.n, g: x.g, noi: tenNoi(x.node, x.dd, truoc.node), t: x.t, dam: x.c === 'a' || x.c === 'b' || x.t.charAt(0) === '►' }); });
    const theoNgay = {};
    raw.forEach((x, i) => { x.i = i; const k = moc(x.n); (theoNgay[k] = theoNgay[k] || []).push(x); });
    let tong = 0; const ds = [];
    Object.keys(theoNgay).map(Number).sort((a, b) => a - b).forEach(n => {
      const l = theoNgay[n].sort((a, b) => a.n - b.n || a.g - b.g || a.i - b.i), gop = [], seen = {};
      l.forEach(x => { const k = seen[x.t]; if (k) { k.lap = (k.lap || 1) + 1; k.dam = k.dam || x.dam; } else { seen[x.t] = x; gop.push(x); } });
      let thuong = 0, dong = CF.thang ? gop.filter(x => x.dam || n === moc(truoc.ngay) && thuong++ < 14) : n - truoc.ngay < 7 ? gop.slice(0, 14) : gop.filter(x => x.dam);   // tháng đầu thêm tối đa 14 dòng thường; dòng quan trọng luôn giữ
      if (!dong.length) return;
      tong += dong.length;
      ds.push({ n, dong: dong.map(x => ({ g: Math.round(x.g * 10) / 10, noi: x.noi, t: x.t, dam: x.dam, lap: x.lap || 1 })) });
    });
    // trần 400 dòng (báo cáo nằm trong save): giữ ~150 dòng đầu + ~250 dòng cuối (đoạn cuối có chuyện dừng/chết), bỏ ngày ở giữa
    if (tong > 400) { let dau = 0, cuoi = 0; const a = [], b = []; for (const d of ds) { if (dau + d.dong.length > 150) break; a.push(d); dau += d.dong.length; }
      for (let i = ds.length - 1; i >= a.length; i--) { if (cuoi + ds[i].dong.length > 250) break; b.unshift(ds[i]); cuoi += ds[i].dong.length; }
      const bo = ds.length - a.length - b.length; ds.length = 0; ds.push(...a); if (bo > 0) ds.push({ n: -1, bo, dong: [] }); ds.push(...b); }
    const kn = {}; Object.keys(sau.kn).forEach(id => { const a = truoc.kn[id] || { tang: 0, td: 0 }, b = sau.kn[id]; if (a.tang !== b.tang || a.td !== b.td) kn[id] = { tang0: a.tang, tang1: b.tang, td0: a.td, td1: b.td, moi: !truoc.kn[id] }; });
    return {
      id: S.mp_dem, ngay_that: truoc.ngay, hid: h.id, ten: h.ten, tu: truoc.ngay, den: sau.ngay, so_ngay: sau.ngay - truoc.ngay, so_thang: TH.idx(sau.ngay) - TH.idx(truoc.ngay),
      dung: kq.dung ? kq.dung.ly : '', loai_dung: kq.dung ? kq.dung.loai : '', cho: kq.dung && ['lua_chon', 'nop_vat', 'ay', 'mau_thap', 'trong_thuong', 'bi_canh', 'cai_menh'].includes(kq.dung.loai) ? kq.dung : null,
      chet: kq.dung && kq.dung.loai === 'chet', ms: Math.round(ms), truoc, sau, kn,
      td: MP._td ? { sau: MP._td.sau, kv0: MP._td.kv0, kvMin: MP._td.kvMin, pk: MP._td.pk, A: Math.round(MP._td.Amax * 100) / 100 } : null,
      dot: MP._td ? MP._td.dot : [], tdMax: MP._td ? Math.max(MP._td.tdMax, sau.nac === truoc.nac ? sau.td : 0) : sau.td,
      dp: Math.round((sau.nac === truoc.nac ? sau.td - truoc.td : sau.td) * 10) / 10, nac: [truoc.nac, sau.nac],
      ds
    };
  };

  // ---------- G1.4 tin từ mô phỏng vào Sổ thiên cơ (A#10, A#24: tin mô phỏng luôn đúng, không có tin sai) ----------
  // Gom TRONG bản sao (trước khi khôi phục): sự kiện xảy ra, kẻ tìm tới (chỗ dừng), tin mới sinh trong bản sao. Thiên đạo phục kích là chuyện riêng của mô phỏng → không ghi.
  MP.CF.tinToiDa = 10; MP.CF.xaToiDa = 3;   // tạm: số tin tối đa mỗi lần; trong đó tin lan từ nơi xa
  const gomTin = (tinId0, sk0, ng0, nk, kq) => {
    const L = [], cu = JSON.parse(sk0);
    Object.keys(S.su_kien || {}).forEach(id => {
      const e = S.su_kien[id], c0 = cu[id]; if (!e || e.ngay == null || e.ngay <= ng0 && c0) return;
      if (c0 && c0.ngay === e.ngay && c0.trang_thai === e.trang_thai) return;
      const ev = TOAN_ID.get(id); if (!ev) return;
      const b = nk.find(x => x.t === '► Sự kiện: ' + ev.ten) || {}, n = b.n != null ? b.n : e.ngay;
      L.push({ loai: 'ev', n, t: `${mocThang(n)}: sự kiện «${ev.ten}» xảy ra ở ${tenNoi(b.node || S.node, b.dd || 'hub', '')}.`, khoa: 'mp_ev:' + id, node: b.node });
    });
    if (kq && kq.dung && kq.dung.loai === 'ay' && S.ay) { const p = NPCS[S.ay.npc]; L.push({ loai: 'ay', n: S.ngay, t: `${mocThang(S.ngay)}: ${p ? p.ten : 'có người'} sẽ tìm tới bạn — ${kq.dung.mo || ''}`, khoa: 'mp_ay:' + S.ay.npc, node: S.node }); }
    const da = new Set();
    tinChuan().filter(x => x.id > tinId0).reverse().forEach(x => {
      if (/^Tin giá/.test(x.t) || da.has(x.t)) return; da.add(x.t);   // Q1: giá cố định — bỏ tin giá (phòng save cũ; he/thi_truong.js đã gỡ ở G1.7)
      const coNgay = x.nguon === 'chung_kien' || /^Tin từ /.test(x.t);   // chuyện chứng kiến / lan truyền có ngày; tin dò hỏi (nơi kín, người đáng để ý) = hiểu biết không hết hạn
      if (x.khoa && /^tl_/.test(x.khoa)) return;   // tin thế giới: lấy riêng từ S.tl bên dưới
      L.push({ loai: /^Tin từ /.test(x.t) ? 'xa' : 'tin', n: x.ngay, t: (coNgay ? `${mocThang(x.ngay)}: ` : '') + x.t, khoa: x.khoa, node: x.node, coNgay });
    });
    // G2.7c-2: tin thế giới nhân vật bản sao THỰC SỰ nghe được (bắt gặp / chuyện phiếm / dò tin — he/tin_lan.js), không phải mọi chuyện xảy ra
    Object.values(S.tin_tg || {}).filter(x => x.mp).forEach(x => L.push({ loai: x.loai === 'co_duyen' ? 'cd' : 'tin', n: x.ngay, t: `${mocThang(x.ngay)}: ${x.t} (bản sao ${x.cach === 'bat_gap' ? 'tận mắt thấy' : 'nghe được ' + mocThang(x.nc)})`, khoa: 'mp_tl:' + x.id, node: x.node, coNgay: true }));
    const uu = { ev: 0, cd: 0.5, ay: 1, tin: 2, xa: 3 };   // tin ở nơi mình trước; tin lan từ nơi xa tối đa xaToiDa
    const xa = L.filter(x => x.loai === 'xa').slice(0, MP.CF.xaToiDa);
    return L.filter(x => x.loai !== 'xa').concat(xa).sort((a, b) => uu[a.loai] - uu[b.loai] || a.n - b.n).slice(0, MP.CF.tinToiDa);
  };
  const vaoSo = (L, r) => {
    // tin sự kiện mô phỏng trước đã báo, lần này chạy qua ngày đó mà không xảy ra → gạch (A#10 "gone")
    const moi = new Set(L.map(x => x.khoa).filter(Boolean));
    tinChuan().forEach(y => { if (y.nguon === 'mo_phong' && y.khoa && /^mp_(ev|ay|cd|tl):/.test(y.khoa) && y.st !== 'qua' && y.st !== 'sai' && y.ve != null && y.ve <= r.den && !moi.has(y.khoa)) { y.st = 'qua'; y.t += ` — mô phỏng sau (${r.ten}): chuyện này không xảy ra.`; } });
    const rv = R.v; R.v = Math.floor(RNG.bam('mp_tin|' + r.id + '|' + r.ngay_that) * 4294967296);   // ghi tin có thể gieo số (tin nhắc tới nơi lạ, suong_mu.js): không được tiêu dãy số của ván thật
    try { L.slice().reverse().forEach(x => themTin({ t: x.t, ve: (x.loai === 'tin' || x.loai === 'xa') && !x.coNgay ? undefined : x.n, khoa: x.khoa, nguon: 'mo_phong', ro: true, node: x.node })); } finally { R.v = rv; }
    L.forEach(x => { if (x.khoa && /^mp_tl:/.test(x.khoa) && window.TL && TL.dinhChinh) TL.dinhChinh(x.khoa.slice(6), 'mô phỏng'); });   // G4.2: mô phỏng luôn đúng → gạch tin sai cũ
    return L.map(x => x.t);
  };

  // ---------- G1.5 thưởng chọn một (A#9 + Q8) ----------
  // Lựa chọn: cảnh giới (mỗi lần tự đột phá thành = 1 bước, tối đa 1 đại cảnh giới; khi có thì không có thưởng tích luỹ) · tích luỹ đột phá
  // · thuần thục các kĩ năng đã có · từng kĩ năng học được trong bản sao. Không có bạc. Chết vẫn nhận đủ (Q8: chưa giảm).
  // Chưa làm "cảm ngộ bình cảnh nhỏ" (V29i cần Tụ linh đan — demo chưa có).
  const nhanCG = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  const thuongTu = r => {
    const L = [], a = r.truoc, b = r.sau, len = (r.dot || []).filter(x => x.ok).length;
    if (len) {
      let den = a.nac + len; const d0 = dai(a.nac); while (den > a.nac + 1 && dai(den) > d0 + 1) den--;
      L.push({ id: 'cg', ten: `Cảnh giới ${nhanCG(a.nac)} → ${nhanCG(den)}`, mo: `Trong mô phỏng tự đột phá thành ${len} lần, không dùng đan: vào kho hấp thụ, hấp thụ xong chắc chắn lên (không tốn bạc). Tự tu tới ${nhanCG(den)} thì kho tự xoá.`, den });
    } else {
      const c = DP.can(a.nac + 1), tho = Math.min(c, r.tdMax) - a.td, g = Math.round(Math.min(c - a.td, tho * (window.HT ? HT.CF.heThuong : 1)));   // hệ thống tinh luyện tu vi thu được
      if (g > 0 && a.td + g >= c - 0.5 && a.nac === S.nac && !DP.thieuCong().length) { L.push({ id: 'cg', ten: `Cảnh giới ${nhanCG(a.nac)} → ${nhanCG(a.nac + 1)}`, mo: 'Tu vi thu trong mô phỏng đủ lên một nấc: vào kho hấp thụ, hấp thụ xong chắc chắn lên (không tốn bạc). Tự tu tới thì kho tự xoá.', den: a.nac + 1 }); }
      else
      if (g > 0) L.push({ id: 'td', ten: `Tu vi +${g}`, mo: `${Math.round(a.td)} → ${Math.round(a.td + g)}/${c} (mức trong mô phỏng; vào kho hấp thụ, tự tu tới mức này thì kho tự xoá)`, g });
    }
    const tht = window.THT && THT.bat;   // độ chắc (thu_thach.js): chỉ thưởng khi bản sao phá quan qua, thành bán bộ
    if (tht && (r.dot || []).some(x => x.tu === a.nac && x.bb)) L.push({ id: 'trai', ten: LOI.t('tht.trai_ten'), mo: LOI.t('tht.trai', { so: Math.round(THT.CF.trai * 100), tu: nhanCG(a.nac), den: nhanCG(a.nac + 1) }) });
    if (!tht && (r.dot || []).some(x => x.tu === a.nac) && window.DP) L.push({ id: 'trai', ten: 'Trải nghiệm đột phá', mo: `+${Math.round(DP.CF.traiNghiem * 100)}% tỉ lệ cho một lần xung quan ở đúng bước ${nhanCG(a.nac)} → ${nhanCG(a.nac + 1)}; dùng là mất, không cộng dồn.` });
    const kn = Object.keys(r.kn || {}).filter(id => !r.kn[id].moi && (r.kn[id].tang1 > r.kn[id].tang0 || r.kn[id].tang1 === r.kn[id].tang0 && r.kn[id].td1 > r.kn[id].td0));
    const tk = id => { const k = window.KN && KN.get ? KN.get(id) : null; return k ? k.ten : id; };
    if (kn.length) L.push({ id: 'kn', ten: 'Thuần thục kĩ năng', mo: kn.map(id => { const x = r.kn[id]; return `«${tk(id)}» tầng ${x.tang0} (${x.td0}%) → ${x.tang1} (${x.td1}%)`; }).join(' · '), kn: kn.map(id => ({ id, tang: r.kn[id].tang1, td: r.kn[id].td1 })) });
    const cs = {}; if (r.truoc.cs && r.sau.cs) Object.keys(r.sau.cs).forEach(b => { const d = r.sau.cs[b] - r.truoc.cs[b]; if (d >= 0.05) cs[b] = Math.round(d * 100) / 100; });
    if (window.CS && Object.keys(cs).length) L.push({ id: 'cs', ten: 'Chỉ số gốc', mo: CS.chu(cs) + ' (như đã luyện trong mô phỏng; tối đa tới trần cảnh giới hiện tại).', cs });
    Object.keys(r.kn || {}).filter(id => r.kn[id].moi).forEach(id => L.push({ id: 'hoc:' + id, ten: `Học «${tk(id)}»`, mo: 'Kĩ năng nhân vật học được trong mô phỏng.', kid: id }));
    return L;
  };
  // còn hiệu lực không (thực tại có thể đã đổi từ lúc nghe): '' = được
  const hieuLuc = (r, t) => {
    if ((t.id === 'cg' || t.id === 'td' || t.id === 'trai') && S.nac !== r.truoc.nac) return 'cảnh giới đã đổi';
    if (t.id === 'trai' && S.dp && S.dp.trai && !(window.THT && THT.bat && S.dp.trai !== 1 && S.dp.trai !== S.nac)) return 'đang có sẵn';
    if (t.id === 'kn' && !t.kn.some(x => S.kn[x.id] && (x.tang > S.kn[x.id].tang || x.tang === S.kn[x.id].tang && x.td > S.kn[x.id].td))) return 'đã đạt mức này';
    if (t.kid && (S.kn[t.kid] || (S.kn_hoc && S.kn_hoc[t.kid]))) return 'đã học';
    return '';
  };
  MP.choThuong = () => { const r = S.mp_bao; return !!(r && r.thuong && r.thuong.length && !r.nhan); };
  MP.nhan = id => {
    const r = S.mp_bao; if (!MP.choThuong()) return false;
    if (id === 'bo') { r.nhan = 'bo'; log('Bỏ thưởng mô phỏng.', 'm'); render(); return true; }
    const t = r.thuong.find(x => x.id === id); if (!t) return false;
    const e = hieuLuc(r, t); if (e) { log(`Thưởng «${t.ten}» không còn hiệu lực: ${e}.`, 'b'); return false; }
    if (window.HT && (t.id === 'cg' || t.id === 'td' || t.id === 'kn')) HT.nhan(t, r);   // G2.7e-2: vào kho hấp thụ (77 §6)
    else if (t.id === 'cg') {
      const n0 = S.nac, d0 = dai(n0); S.nac = t.den; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.dp = DP.moi();
      log(`Thưởng mô phỏng: cảnh giới lên ${nhanCG(t.den)}. Khí huyết, nội công, thể lực, tâm lực hồi đầy.`, 'a');
      if (dai(t.den) !== d0 && window.MK && MK.BANG[dai(t.den)]) log(`Mở khoá: ${MK.BANG[dai(t.den)].mo_ta.join('; ')}.`, 'a');
      if (window.AY && AY.dotPha) AY.dotPha(n0);
    } else if (t.id === 'td') {
      const o = DP.dam(), c = DP.can(S.nac + 1); o.td = Math.min(c, o.td + t.g); log(`Thưởng mô phỏng: tu vi +${t.g} (${Math.floor(o.td)}/${c}).`, 'a');
    } else if (t.id === 'kn') {
      t.kn.forEach(x => { const s = S.kn[x.id], k = KN.get(x.id); if (!s || !k) return; if (!(x.tang > s.tang || x.tang === s.tang && x.td > s.td)) return;
        const len = Math.min(k.so_tang, x.tang) - s.tang; s.tang = Math.min(k.so_tang, x.tang); s.td = s.tang >= k.so_tang ? 0 : x.td;
        if (len > 0 && k.tu_chat_can && k.tu_chat_can.khoa) NV.themTc(k.tu_chat_can.khoa, len); });
      log(`Thưởng mô phỏng: thuần thục — ${t.mo}.`, 'a');
    } else if (t.id === 'trai') {
      if (window.THT && THT.bat) { DP.dam().trai = S.nac; log(LOI.t('tht.trai_log', { so: Math.round(THT.CF.trai * 100) }), 'a'); } else DP.dam().trai = 1, log(`Thưởng mô phỏng: trải nghiệm đột phá (+${Math.round(DP.CF.traiNghiem * 100)}% lần xung quan kế).`, 'a');
    } else if (t.id === 'cs') {
      CS.dam(); const T = CS.tran(S.nac); Object.keys(t.cs).forEach(b => S.cs[b] = Math.round(Math.min(Math.max(T, S.cs[b]), S.cs[b] + t.cs[b]) * 100) / 100); log(`Thưởng mô phỏng: ${CS.chu(t.cs)}.`, 'a');
    } else if (t.kid) { if (!KN.hoc(t.kid, 'ngộ từ mô phỏng')) return false; }
    r.nhan = id; render(); return true;
  };

  // ---------- chạy ----------
  MP.chay = (hid, o) => {
    o = Object.assign({}, o); hid = hid || S.huong || 'tu_luyen';
    const e = o.tiep ? '' : MP.kiem(hid); if (e) { if (!o.im) log(e, 'b'); return { err: e }; }
    if (window.AY && AY.bom) AY.bom();   // tính cách người chơi theo xuất thân (G2.2) có trước khi bản sao chọn việc
    const h = SH.HUONG.find(x => x.id === hid), p = o.tiep ? o.tiep.phi : MP.phi();
    // cái giá THẬT (Q5): chỉ bạc + tâm lực — trừ trước khi chụp nên bản sao cũng bắt đầu sau khi đã trả. Nghe tiếp (G3.1): không trừ lại.
    if (!o.tiep) { S.bac -= p.bac; S.tam = Math.max(0, S.tam - p.tam); S.huong = h.id; S.mp_dem = (S.mp_dem || 0) + 1; S.mp_ngay = S.ngay; }
    const t0 = now(), c = TG.chup(), ui0 = window.UI && UI.st ? Object.assign({}, UI.st) : null, r0 = { lech: RNG.lech, hat: RNG.hatLech };
    RNG.hatLech = o.tiep ? o.tiep.hat : Math.floor(RNG.bam((window.NPC_SEED || 1) + '|mp|' + S.ngay + '|' + S.mp_dem) * 4294967296) >>> 0;
    const hat = RNG.hatLech, chon = o.chon = (o.chon || []).slice(); o.tc = !!S.mp_tc; o.ci = 0;
    if (o.tiep && o.tiep.c) TG.khoiPhuc(o.tiep.c);   // bắt đầu lại đúng thế giới lúc nghe lần đầu
    QUEN.forEach(f => f()); TG.lyChet = '';   // bộ nhớ tạm ngoài S: bản sao bắt đầu sạch, và (ở finally) thực tại không dùng số của bản sao
    RNG.lech = 0;   // G1.2: lệch dần theo ngày/khí vận
    let truoc, sau, kq, nk, loi = null, tin = [];
    const tinId0 = S.tin_id || 0, sk0 = JSON.stringify(S.su_kien || {}), ng0 = S.ngay;
    TG.batNgam();
    try { if (S._rk) S._rk.side = null; truoc = anh(); if (window.CM) CM.mp = true; kq = vong(h, t0, o); }   // dãy rS riêng mỗi lần (gieo lại từ hatLech)
    catch (er) { loi = er; kq = kq || { dung: { ly: 'lỗi khi chạy: ' + (er && er.message), loai: 'loi' }, viec: [] }; }
    finally { if (window.CM) CM.mp = false; sau = anh(); nk = TG.buf.slice(); try { tin = gomTin(tinId0, sk0, ng0, nk, kq); } catch (er2) { loi = loi || er2; } TG.tatNgam(); TG.khoiPhuc(c); QUEN.forEach(f => f()); RNG.lech = r0.lech; RNG.hatLech = r0.hat; if (ui0) { Object.keys(UI.st).forEach(k => delete UI.st[k]); Object.assign(UI.st, ui0); } }
    const ms = now() - t0, r = baoCao(h, truoc || anh(), sau, kq, nk || [], ms); r.phi = p;
    // 105 §5c.1: diễn tập đột phá trong bản sao cho THÔNG TIN → thực tại hiểu thêm 1 bậc + tin vào Sổ thiên cơ
    if (!o.tiep && window.DP && (r.dot || []).some(x => x.tu === S.nac)) {
      const q = DP.dam(); if (q.biet < DP.CF.bietToiDa) { q.biet++; if (typeof themTin === 'function') themTin({ t: 'Mô phỏng đã thử phá quan: bạn hiểu thêm chỗ hiểm của lần đột phá này.', nguon: 'mo_phong', ro: true }); }
    }
    r.tin = vaoSo(tin, r); r.thuong = thuongTu(r); r.nhan = r.thuong.length ? null : 'khong';
    r.chon = chon; S.mp_bao = r; S.mp_ls = [{ id: r.id, ngay: r.ngay_that, ten: r.ten, so_ngay: r.so_ngay, so_thang: r.so_thang, dung: r.dung, chet: r.chet, ms: r.ms }].concat((S.mp_ls || []).slice(o.tiep ? 1 : 0)).slice(0, CF.lichToiDa);
    // G3.1: dừng ở lựa chọn → giữ "đài" để nghe tiếp sau khi chọn (thế giới lúc bắt đầu nằm trong bộ nhớ, không vào save)
    MP._tiep = r.cho && r.cho.ops && r.cho.ops.length ? { hid: h.id, hat, phi: p, chon, c: o.tiep ? o.tiep.c : c, dau: MP.dau() } : null;
    if (!o.im) log(LOI.t('mp.log.xong', { huong: h.ten, dai: chuDai(r), dung: r.dung, bac: p.bac, tam: p.tam }), r.chet ? 'b' : 'a');
    if (loi) { console.error('MP.chay', loi); if (window.BOT_LOI) BOT_LOI(loi); }
    return r;
  };

  // nghe được bao xa, nói bằng tháng (báo cáo trong bản lưu cũ chưa có so_thang)
  const chuDai = r => { const n = r.so_thang == null ? soThang(r.so_ngay) : r.so_thang; return n > 0 ? LOI.t('mp.dai', { n }) : LOI.t('mp.dai_trong_thang'); };
  // dấu thực tại: nghe tiếp chỉ khi chưa làm gì từ lúc nghe
  MP.dau = () => [S.ngay, S.gio, S.node, S.dd, Math.round(S.hp), S.bac, S.mp_dem].join('|');
  MP.coTiep = () => !!(MP._tiep && S.mp_bao && S.mp_bao.cho && (!S.mp_bao.nhan || S.mp_bao.nhan === 'khong') && MP._tiep.dau === MP.dau());   // chưa nhận thưởng (dừng sớm không có thưởng vẫn nghe tiếp được)
  MP.tiep = (i, o) => {
    if (!MP.coTiep()) { log('Đài đã tắt: thực tại đã khác lúc nghe, không nghe tiếp được (mô phỏng lần mới).', 'b'); return { err: 'het' }; }
    const t = MP._tiep, kq = MP.chay(t.hid, Object.assign({ im: true }, o || {}, { tiep: t, chon: t.chon.concat([i]) }));
    if (!(o && o.im) && !kq.err) log(`⏩ Nghe tiếp (đã chọn ${S.mp_bao.chon.filter(x => typeof x !== 'object').length} lần): tới ${mocThang(S.mp_bao.den)}${S.mp_bao.dung ? ' — dừng vì ' + S.mp_bao.dung : ''}.`, 'a');
    return kq;
  };
  // ---------- giao diện báo cáo ----------
  const GIOC = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const gioTen = g => GIOC[Math.floor(((g || 0) + 7) % 24 / 2) % 12];   // cùng công thức UI.gioTen (ui/khung.js), nhưng áp cho g của dòng
  const dongHtml = x => { const t = esc(x.t) + (x.lap > 1 ? ` (lặp ${x.lap} lần)` : ''); return `<p class="m" style="margin:0">${esc(x.noi || '')} — ${x.dam ? '<b>' + t + '</b>' : t}</p>`; };
  MP.html = r => {
    r = r || S.mp_bao; if (!r) return '';
    const a = r.truoc, b = r.sau;
    let o = `<h3>${esc(LOI.t('mp.bao.dau', { huong: r.ten, dai: chuDai(r), tu: mocThang(r.tu), den: mocThang(r.den) }))}</h3>`;
    o += `<p class="m" style="margin:3px 0">Thực tại không đổi (trừ phí). Đây là điều sẽ xảy ra nếu bạn sống theo hướng này.</p>`;
    o += '<h3>Diễn biến</h3><div class="tl">' + (r.ds || []).map((d, i, L) => d.bo ? `<p class="m">… lược một đoạn ở giữa …</p>` : `<div class="ng">${i && L[i - 1].n && mocThang(L[i - 1].n) === mocThang(d.n) ? '' : `<b>${mocThang(d.n)}</b>`}${(d.dong || []).map(dongHtml).join('')}</div>`).join('') + '</div>';
    o += '<h3>Kết quả mô phỏng</h3>';
    o += `<div class="mp-bk"><span>${esc(LOI.t('mp.bao.nghe'))} <b>${esc(chuDai(r))}</b></span><span>Cảnh giới <b>nấc ${a.nac} → ${b.nac}</b></span><span>Khí huyết cuối <b>${b.hp}/${b.hpMax}</b></span><span>Phí <b>−${r.phi.bac} bạc · −${r.phi.tam} tinh lực</b></span></div>`;
    if (r.dung) o += `<p style="color:${r.chet ? '#a02a2a' : 'inherit'};margin:2px 0">Dừng vì: <b>${esc(r.dung)}</b>.</p>`;
    if (r.cho && (r.cho.mo || (r.cho.ops && r.cho.ops.length))) {
      if (r.cho.mo) o += `<p style="margin:3px 0">Dừng ở: ${esc(r.cho.mo)}</p>`;
      if (r.cho.ops && r.cho.ops.length) o += MP.coTiep() && r === S.mp_bao
        ? '<div class="ou" style="flex-wrap:wrap;gap:4px">' + r.cho.ops.map((x, i) => `<button class="u-btn son" data-mptiep="${i}">Chọn: ${esc(x)}</button>`).join('') + '</div><p class="m">Chọn xong thì nghe tiếp (không tốn thêm phí); làm việc khác ở thực tại thì đài tắt.</p>'
        : '<ul style="margin:2px 0 2px 18px">' + r.cho.ops.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
    }
    if (r.dp) o += `<p style="margin:3px 0">Tích luỹ đột phá trong mô phỏng: ${r.dp > 0 ? '+' : ''}${r.dp}</p>`;
    const ks = Object.keys(r.kn || {}); if (ks.length) o += `<p style="margin:3px 0">Kĩ năng: ${ks.map(id => { const k = window.KN && KN.get ? KN.get(id) : null, x = r.kn[id]; return `«${esc(k ? k.ten : id)}» tầng ${x.tang0} → ${x.tang1}${x.moi ? ' (mới học)' : ''}`; }).join(' · ')}</p>`;
    if (r.tin && r.tin.length) o += `<p style="margin:3px 0">Tin vào Sổ thiên cơ (${r.tin.length}): ${r.tin.map(esc).join(' · ')}</p>`;
    if (r.td) o += `<p style="margin:3px 0">Khí vận trong mô phỏng <b>${r.td.kv0} → ${r.td.kvMin}</b> (khí vận thật không đổi) · ${esc(LOI.t('mp.bao.tam', { n: soThang(r.td.sau) }))}${r.td.pk ? ` · <b>thiên đạo phục kích ${r.td.pk} lần</b>` : ''}</p>`;
    if (r.dot && r.dot.length) o += `<p style="margin:3px 0">Tự đột phá trong mô phỏng: ${r.dot.map(x => `${mocThang(x.n)} ${x.ok ? '<b>thành</b> (nấc ' + x.den + ')' : 'thất bại'}`).join(' · ')}</p>`;
    if (r.thuong && r.thuong.length) {
      o += `<h3>Thưởng (chọn một)${r.chet ? ' — chết trong mô phỏng vẫn nhận đủ' : ''}</h3>`;
      if (r.nhan) { const t = r.thuong.find(x => x.id === r.nhan); o += `<p class="m" style="margin:3px 0">${t ? 'Đã nhận: <b>' + esc(t.ten) + '</b>' : 'Đã bỏ thưởng.'}</p>`; }
      else {
        o += r.thuong.map(t => { const e = hieuLuc(r, t); return `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)"><b>${esc(t.ten)}</b><div class="m">${esc(t.mo)}${e ? ' — <b>không còn hiệu lực: ' + esc(e) + '</b>' : ''}</div><div class="row" style="margin-top:4px"><button class="u-btn son" data-mpth="${esc(t.id)}"${e ? ' disabled' : ''}>Nhận</button></div></div>`; }).join('');
        o += '<div class="row"><button class="u-btn" data-mpth="bo">Bỏ thưởng</button></div>';
      }
    }
    if (S.mp_ls && S.mp_ls.length) o += '<h3>Các lần trước</h3><div class="tl">' + S.mp_ls.map(l => `<div class="ng"><p class="m" style="margin:0">${mocThang(l.ngay)} · ${esc(l.ten)} · ${esc(chuDai(l))} · ${l.dung ? 'dừng vì ' + esc(l.dung) : '—'}</p></div>`).join('') + '</div>';
    return o;
  };
  // lớp phủ "đang nghe": chỉ phát lại báo cáo đã có, không đổi trạng thái game
  let ov = null;
  // phần chưa nghe của báo cáo nối tiếp: bỏ các ngày đã phát ở báo cáo cũ (cu); cùng ngày thì bỏ số dòng đã phát
  MP.dsMoi = (r, cu) => {
    const ds = (r.ds || []).filter(d => !d.bo); if (!cu) return ds; const den = moc(cu.den);
    const da = (cu.ds || []).filter(d => !d.bo && d.n === den).reduce((t, d) => t + (d.dong || []).length, 0); let bo = da;
    return ds.filter(d => d.n >= den).map(d => { if (d.n !== den || !bo) return d; const k = Math.min(bo, d.dong.length); bo -= k; return Object.assign({}, d, { dong: d.dong.slice(k) }); }).filter(d => d.dong.length);
  };
  MP.nghe = (r, xong, cu) => {
    const u = window.UI; xong = xong || function () { };
    if (!u || !u.el || !u.el.khung || !r) return xong();
    if (!ov || !ov.parentNode) { ov = document.createElement('div'); ov.id = 'u-sim'; u.el.khung.appendChild(ov); }
    let nhanh = false, het = false, di = 0, dj = 0; const ds = MP.dsMoi(r, cu), tre = Math.max(20, Math.min(150, Math.round(8000 / Math.max(1, ds.reduce((t, d) => t + d.dong.length, 0)))));   // cả lượt ~8 giây
    u.im = true; ov.classList.add('mo');
    const ve = (d, x) => {
      const pc = d ? Math.round(100 * Math.min(1, (d.n - r.tu) / Math.max(1, r.so_ngay))) : 100;
      ov.innerHTML = `<div class="sim-the u-giay"><h3>Đang nghe · ${esc(r.ten)}</h3><div class="sim-d">${d ? mocThang(d.n) : 'Xong'}</div><div class="sim-b"><i style="width:${pc}%"></i></div><div class="sim-m">${x ? esc(x.t) : '…'}</div><div class="ou"><button class="u-btn" id="sim_n">${nhanh ? 'Chậm lại' : 'Nhanh hơn'}</button><button class="u-btn" id="sim_d">Bỏ qua</button></div></div>`;
      ov.querySelector('#sim_n').onclick = () => { nhanh = !nhanh; ov.querySelector('#sim_n').textContent = nhanh ? 'Chậm lại' : 'Nhanh hơn'; };
      ov.querySelector('#sim_d').onclick = () => ket();
    };
    const ket = () => { if (het) return; het = true; ov.classList.remove('mo'); ov.innerHTML = ''; u.im = false; xong(); };
    const buoc = () => {
      if (het) return;
      if (di >= ds.length) return ket();
      const d = ds[di], x = d.dong && d.dong[dj];
      if (!x) { di++; dj = 0; ve(d, null); return setTimeout(buoc, nhanh ? 10 : 40); }
      ve(d, x); dj++; if (dj >= d.dong.length) { di++; dj = 0; }
      setTimeout(buoc, nhanh ? Math.min(30, tre) : tre);
    };
    ve(ds[0] || null, null); setTimeout(buoc, 120);
  };
  // các lối gọi cũ (nút data-mp ở giao diện cũ, DEMO.moPhong) đi qua MP; số ngày n bỏ qua (luôn chạy tới khi gục)
  MP.gioiThieu = () => LOI.t(CF.thang ? 'mp.gioi_thieu' : 'mp.gioi_thieu_ngay', { n: MP.sauThang() });
  window.moPhong = moPhong = function (n, hid) { MP.chay(hid || (S.dang ? 'su_kien' : S.huong)); render(); };
  if (window.DEMO) DEMO.moPhong = moPhong;
})();
