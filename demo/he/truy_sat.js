/* G5.5 — BA KIỂU RA TAY ĐẦU + CHUỖI TRUY SÁT (thay loại "thu" của he/an_y.js). MỌI SỐ LÀ TẠM, gom ở TS.CF.
   Nguồn: A#39, A#40 (game/engine.js V43–V44: huntTick, huntPlan, huntFire, huntOptions, huntResolve), chọn kẻ đứng sau + độ nóng ở he/chu_y.js (G5.4).
   - Mỗi ngày (sau CY): đợt đến hạn thì ra tay; không có đợt đang chờ, cách đợt trước ≥ 2 ngày, qua 3 ngày đầu ván thì:
     · chuỗi: kẻ đứng sau đã bị né 1–3 lần, tới hẹn quay lại (2–3 ngày) và vẫn ghét bạn (hảo cảm < 15) → đợt kế;
     · không thì gieo theo độ nóng: xác suất (nóng − 8)/80 × huntMul (≤ 0,7) → CY.chonKe.
   - (2026-12-22) Kiểu nay do CN cân nhắc (cn_danh_muc.js ts_*, mỗi kiểu một giamTag): thù sâu thì tà ác / tàn bạo → thích khách, âm hiểm → bỏ độc,
     tham + đang thèm của bạn → cướp; thù nhẹ thì chặn đường / vu oan / bảo kê; hiếu thắng → chặn đường. Dòng dưới là luật cũ (tag ≥ ngưỡng), để đối chiếu.
   - Kiểu theo tính cách kẻ đứng sau: tà ác / âm hiểm → THÍCH KHÁCH (thua = chết); tham → CƯỚP; hiếu thắng / nóng nảy / khinh người / ái kỷ → CHẶN ĐƯỜNG
     THÁCH ĐẤU (chính hắn ra mặt). Né từ đợt 3 thì cướp / chặn đường thành thích khách.
     G5.6: tà ác/âm hiểm đợt chẵn thích khách, đợt lẻ bỏ độc / vu oan; không tính xấu nổi bật → VU OAN; đợt đầu: thèm muốn → RÒ XÉT, mạnh hơn bạn → ĐÒI BẢO KÊ / UY HIẾP.
   - Báo trước 1 ngày: lời đồn vào Sổ thiên cơ (90% bạn nghe được) — mô phỏng chạy qua ngày đó cũng mang tin về. Đã biết trước thì có thể trả bạc nhờ che giấu hành tung.
   - Né được (che giấu, chạy thoát, đánh lui tay sai) → kẻ đứng sau thuê người mạnh hơn: +1 nấc mỗi đợt (kế hoạch G5.5), tối đa 4 đợt.
     Kết thúc: hoà giải (dâng bạc), báo quan bắt kẻ đứng sau, đánh bại hắn khi hắn ra mặt (chặn đường), hoặc hết 4 đợt.
   - Bạc quy theo dải: số bạc bản cũ × 1,55^(đại−1) như CY.
   Trạng thái: S.ts = { w: [{id, sp, loai, tier, lv, due, st: 'bao'|'mo'|'xong', biet}], n, last, vend: {sp: {n, next}} }. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.CY || !window.AY) return;
  const TS = window.TS = {};
  const CF = TS.CF = {
    cach: 2, dau: 3, nongTru: 8, nongChia: 80, xsMax: 0.7,
    loai: { nguong: 0.45 }, chuoiMax: 3,
    cn: { cov: 0.8, tuc: 20, tam: 100, vui: 40, ngai: 40 },   // nhóm 5: độ lớn (tạm) cho CN
      // L7 the_gioi/78: tối đa 3 đợt (bản cũ 4)
    quayLai: [30, 30], hcChuoi: 15,
    nghe: 0.9,                                   // noteSeen 0.9: bạn nghe được lời đồn báo trước
    tranh: 20, tranhOk: 0.8, tranhTier: 0.12, tranhSat: 0.1, tranhMin: 0.3, tranhMax: 0.9,
    hoa: 40, hoaOk: 0.55, hoaTier: 0.1, hoaTham: 0.2, hoaMin: 0.15, hoaMax: 0.8,
    chay: 0.3, chayDai: 0.08,
    bq: 0.3, bqChan: 0.3, bqThu: 0.1, bqMin: 0.2, bqMax: 0.85, giam: 30, bqHc: 20,
    matCuop: 0.5, matChan: 0.3, chanPf: 1, lootCuop: 0.5,
    // chốt 2026-11-27 (đề xuất 3): lối thoát cho chuỗi
    xa: 2,            // bạn đã ở cách kẻ đứng sau > 2 bước bản đồ khi tới hẹn đợt kế → hắn mất dấu, chuỗi đứt
    thuongTier: 2,    // (không dùng từ 2026-11-27 — thay bằng (b): chết chỉ khi đang đại thương)
    // G5.6 (A#39, V44 huntPlan/huntOptions/huntResolve): rò xét, đòi bảo kê, uy hiếp, vu oan, bỏ độc. Bạc bản cũ × dải (bỏ W.pace.gold như phần trên)
    doXet: { cov: 25, xs: 0.5, cach: 8, coX: 20, susGiam: 10, luaOk: 0.35, luaTc: 0.25, luaMin: 0.1, luaMax: 0.85, luaCov: 15, luaSus: 8, luaSai: 20, tuChoi: 12, mat: 0.15 },
    baoKe: { pr: 0.6, xs: 0.4, phi: 30, phiDai: 0.2, ngay: 30, tlOk: 0.4, tlMin: 0.15, tlMax: 0.8, tlGiam: 0.5, tlTang: 1.3 },
    uyHiep: { pr: 0.7, xs: 0.4, nhun: 20, mat: 0.2, uy: 0.4, uyDai: 0.2, uyThe: 0.14, uyMin: 0.05, uyMax: 0.9 },
    vuOan: { bienHo: 0.35, bienHoQuan: 0.25, bhMin: 0.1, bhMax: 0.9, watch: 8 },
    doc: { giai: 25, hp: 0.35, tam: 20, chet: 0.4 },
    // chốt 2026-11-27 (a–c sau đo G5.6): (a) chỉ đợt bạo lực (cướp / chặn đường / thích khách) mới đẩy chuỗi lên thích khách;
    // (b) thua thích khách = đại thương, chỉ chết khi đang đại thương mà còn bị đánh; (c) người không tà ác/âm hiểm chỉ vu oan khi thật sự ghét bạn (hảo cảm < 0)
    baoLuc: { cuop: 1, chan_duong: 1, sat_thu: 1 }, leoThang: 2, vuOanGhet: 0,
    // G5.7 (A#41, V45 visit 'nghi'): người nghi ngờ ≥ 38 tới dò hỏi; lấp liếm / thú thật / khoe. Mị lực, đạo tâm: để sau (the_gioi/79)
    nghi: { nguong: 38, cach: 4, affMin: -40, w0: 0.3, wChia: 150, xsHs: 0.05, xsMax: 0.2, phat: 60, host: 0.45, affPhat: 50,
      llGoc: 0.3, llAff: 0.35, llTc: 0.3, llTin: 250, llMin: 0.08, llMax: 0.9, llAtt: 0.55, llSus: 18, llQuen: 1, saiSus: 22, saiAtt: 8,
      ttCov: 25, ttSus: 10, ttHc: 8, ttQuen: 3, ttSusTot: -25, khoeHc: 6 },
    thue: 40          // tiền thuê một đợt = 40 × (1 + đợt) × dải (bạc bản cũ); kẻ đứng sau không đủ bạc thì bỏ cuộc (chặn đường: chính hắn ra mặt, không tốn)
  };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const dam = () => S.ts || (S.ts = { w: [], n: 0, last: -9, vend: {} });
  const k = () => Math.pow(window.MP && MP.CF ? MP.CF.phiMu : 1.55, dai(S.nac) - 1);
  const rr = (...x) => typeof rK === 'function' ? rK('ts', ...x) : Math.random();
  const ngam = () => !!(window.TG && TG.ngam);
  const tr = CY.tr;
  const TELL = {
    sat_thu: 'Có kẻ lạ mặt dò hỏi chỗ ngủ của bạn khắp xóm.',
    chan_duong: 'Có người nói thấy ai đó đang thề sẽ cho bạn biết tay.',
    cuop: 'Mấy gã lạ mặt cứ lảng vảng nhìn túi bạc của bạn.',
    vu_oan: 'Có tin nha môn nhận được một lá thư nặc danh nhắc tới tên bạn.',
    doc: 'Lạ thay, có người lặng lẽ dò hỏi thức ăn nước uống hằng ngày của bạn.',
    do_xet: 'Có người hỏi han những ai hay lui tới chỗ bạn ở, và bạn thường cất gì trong nhà.',
    bao_ke: 'Nghe nói có kẻ đang đi gom tiền "bảo kê" của những người mới nổi trong khu.',
    uy_hiep: 'Có người nói thấy ai đó nhìn bạn đầy khó chịu, tuyên bố sẽ "dằn mặt" kẻ mới nổi.'
  };
  const TEN = { sat_thu: 'thích khách', cuop: 'cướp', chan_duong: 'chặn đường thách đấu', vu_oan: 'vu oan', doc: 'bỏ độc', do_xet: 'rò xét', bao_ke: 'đòi bảo kê', uy_hiep: 'uy hiếp' };
  const MAT = { chan_duong: 1, do_xet: 1, bao_ke: 1, uy_hiep: 1 };   // chính kẻ đứng sau ra mặt; còn lại ẩn danh
  const THUE = { sat_thu: 1, cuop: 1, doc: 1 };                     // phải thuê người (tốn bạc của kẻ đứng sau)
  const NGAN = { sat_thu: 1, cuop: 1, chan_duong: 1 };              // có chạy / hoà giải (bản cũ)
  const uyXs = fr => cl(CF.uyHiep.uy + CF.uyHiep.uyDai * (dai(CY.loNac()) - dai(fr || 1) - 1) + CF.uyHiep.uyThe * Math.max(0, CY.eff()) + (window.MD ? 0.003 * (MD.dt() - 70) : 0), CF.uyHiep.uyMin, CF.uyHiep.uyMax);   // + 0,14 × mức phát lực (V36)   // uyChance V36 theo cảnh giới thể hiện (G6 sẽ cộng mức phát lực)
  const coQuan = () => NPCS.some(p => !p.vo && (p.tp === 'quan_lai' || p.tp === 'quan_nhan') && (p.hc || 0) >= CF.bqHc && ((window.SC ? SC.cung(p) : p.node === S.node) || (window.TCG && TCG.doQuen(p) >= CY.CF.quenNg)));
  const khoa = w => 'ts_' + w.sp + '_' + w.due;
  const daBiet = w => w.biet || tinChuan().some(y => y.khoa === khoa(w) && y.st !== 'sai');

  // ---------- lên kế hoạch một đợt (huntPlan) ----------
  const ke = (sp, chuoi) => {
    const H = dam(), p = NPCS[sp], vn = (H.vend[sp] || { n: 0 }).n, nong = H.nong || CY.nong(), N = CF.loai.nguong;
    const d = S.ngay, bl = (H.vend[sp] || {}).bl || 0, cov = CY.cov(p), pr = CY.manh(p), X = CF.doXet, B = CF.baoKe, U = CF.uyHiep;
    /* NHÓM 5 (the_gioi/139): KIỂU truy sát do CN cân nhắc (hả giận ↔ lương tâm / tiền thuê / ngại đối đầu), không còn ngưỡng tag ≥ 0,45.
       Cơ học giữ: đợt đầu mới có rò xét / bảo kê / uy hiếp (điều kiện sức mạnh, hết hạn); đã bị né ≥ 2 đợt bạo lực thì chỉ còn thích khách (leo thang). */
    const cx = { thue: CF.thue * (1 + vn), cov: cov * CF.cn.cov, h: Math.min(100, Math.max(0, -CY.aff(p)) + CF.cn.tuc * vn),  /* bị né / bị chống lại càng tức */ aff: CY.aff(p), khoa: d, mucTam: CF.cn.tam, giamTag: ['ta_ac', 'am_hiem', 'tham', 'co_hoi'], vui: CF.cn.vui, vuiTag: ['hieu_thang', 'nong_nay', 'khinh_nguoi', 'ai_ky'], ngai: CF.cn.ngai * cl(1 / Math.max(0.3, pr) - 0.3, 0, 2) };
    const ds = ['ts_sat_thu', 'ts_doc', 'ts_vu_oan'];
    if (bl < CF.leoThang) ds.push('ts_cuop', 'ts_chan_duong');
    if (vn === 0) {
      if (cov >= X.cov && !(p.doXet > d - X.cach) && rr('tdx', d, sp) < X.xs) ds.push('ts_do_xet');   // xs = dịp rò xét (nhịp thế giới)
      if (pr >= B.pr && !(S.bao_ke && S.bao_ke.het >= d)) ds.push('ts_bao_ke');
      if (pr >= U.pr) ds.push('ts_uy_hiep');
    }
    const cn = CN.quyet(p, ds, cx);
    let loai = cn && cn.diem > 0 ? cn.id.slice(3) : null;
    if (!loai) { H.last = S.ngay; return null; }   // chẳng có lý do gì đủ mạnh để ra tay lúc này
    if (THUE[loai]) {   // thuê người: kẻ đứng sau phải trả tiền; không đủ thì bỏ cuộc
      const thue = Math.round(CF.thue * (1 + vn) * k());
      if (p.bac == null && window.NHQ && NHQ.dam) NHQ.dam(p);
      if ((p.bac || 0) < thue) { delete H.vend[sp]; H.last = S.ngay; if (chuoi && !ngam()) log('Nghe nói kẻ đứng sau không đủ tiền thuê người nữa, chuyện truy sát lặng xuống.', 'm'); return null; }
      p.bac -= thue;
    }
    const lv = cl(CY.loNac() + (vn >= 1 ? 1 : 0) + (CY.eff() >= 2 ? 1 : 0) + (nong > 45 ? 1 : 0) + (nong > 75 ? 1 : 0) - ((p.nac || 1) < S.nac - 2 ? 1 : 0), 1, Math.min(18, S.nac + 2));   // L7: theo cảnh giới THỂ HIỆN (kẻ đứng sau chỉ biết vậy), +1 khi đã né (V43), trần nấc thật + 2
    const w = { id: 'h' + (++H.n), sp, loai, tier: vn, lv, due: S.ngay + 30, st: 'bao' };
    H.w.push(w); H.last = S.ngay;
    if (rr('nghe', S.ngay, sp) < CF.nghe) {
      const t = TELL[loai] + (chuoi ? ' Chuyện này chưa xong.' : '');
      if (typeof themTin === 'function') themTin({ t: `${t} (có thể ${mocThang(w.due)})`, ve: w.due, khoa: khoa(w), nguon: 'nghe_ngong', ro: false, node: S.node });
      if (!ngam()) log(t, 'b');
    }
    return w;
  };
  // ---------- ra tay (huntFire) ----------
  const opts = w => {
    const o = [], p = NPCS[w.sp], hoa = Math.round(CF.hoa * (1 + w.tier) * k()), tr0 = Math.round(CF.tranh * (1 + w.tier) * k());
    if (daBiet(w) && S.bac >= tr0) o.push({ id: 'tranh', nhan: `Đã biết trước: trả ${tr0} bạc nhờ người che giấu hành tung`, sub: 'chưa chắc thoát' });
    const K = k(), L = w.loai;
    if (L === 'sat_thu') o.push({ id: 'danh', nhan: 'Đối đầu, liều một phen', sub: `nấc ~${Math.min(w.lv + phu(w), S.nac + 2)} · ${window.TT && TT.bac && TT.bac() >= 2 ? 'đang đại thương: thua là mất mạng' : 'thua thì đại thương'}` });
    else if (L === 'cuop') o.push({ id: 'danh', nhan: 'Ra tay bảo vệ túi bạc', sub: `nấc ~${w.lv}` });
    else if (L === 'chan_duong') o.push({ id: 'danh', nhan: `Nhận đòn thách đấu của ${p.ten}`, sub: `nấc ~${p.nac || 1} · không đến mức sinh tử` });
    else if (L === 'do_xet') o.push({ id: 'cho_xem', nhan: 'Cho xem sơ qua cho họ yên tâm', sub: 'họ biết bạn có gì' }, { id: 'tu_choi', nhan: 'Từ chối thẳng thừng', sub: 'họ càng nghi' }, { id: 'lua', nhan: 'Nói khéo, giấu đồ thật', sub: `~${Math.round(xsLua(p) * 100)}%` }, { id: 'duoi', nhan: 'Đuổi họ ra khỏi cửa', sub: `nấc ~${p.nac || 1} · không đến mức sinh tử` });
    else if (L === 'bao_ke') o.push({ id: 'nop_phi', nhan: `Nộp phí bảo kê ${phiBk()} bạc`, sub: `yên ${soThang(CF.baoKe.ngay)} tháng` }, { id: 'tu_choi', nhan: 'Từ chối, ra tay nếu họ làm khó', sub: `nấc ~${p.nac || 1} · thua thì nộp gấp đôi` }, { id: 'thuong_luong', nhan: 'Thương lượng giảm giá', sub: `~${Math.round(CF.baoKe.tlOk * 100)}% được giảm nửa` });
    else if (L === 'uy_hiep') o.push({ id: 'nhun', nhan: `Nhún nhường, biếu ${Math.round(CF.uyHiep.nhun * K)} bạc` }, { id: 'cung_lai', nhan: 'Dùng khí thế dọa ngược lại', sub: `~${Math.round(uyXs(p.nac) * 100)}% (theo cảnh giới người ta thấy ở bạn)` }, { id: 'danh', nhan: 'Nhận lời thách, ra tay', sub: `nấc ~${p.nac || 1} · không đến mức sinh tử` });
    else if (L === 'vu_oan') o.push({ id: 'bien_ho', nhan: 'Biện hộ trước nha môn', sub: `~${Math.round(xsBh() * 100)}%` }, { id: 'nop_phat', nhan: `Nộp phạt ${Math.min(S.bac, hoa)} bạc cho xong chuyện` });
    else if (L === 'doc') o.push({ id: 'giai_doc', nhan: `Nhờ y quán nghiệm và giải độc (${Math.round(CF.doc.giai * K)} bạc)` }, { id: 'chiu', nhan: 'Cứ ăn uống như thường, dựa vào thể chất' });
    if (NGAN[L]) { o.push({ id: 'chay', nhan: 'Bỏ chạy', sub: `~${Math.round(xsChay() * 100)}%` }); o.push({ id: 'hoa_giai', nhan: `Hoà giải, dâng ${hoa} bạc`, sub: 'chưa chắc ăn thua' }); }
    if (coQuan()) o.push({ id: 'bao_quan', nhan: 'Báo quan để bắt kẻ đứng sau' });
    return o;
  };
  const phu = w => (w.tier >= 2 ? 1 : 0) + (w.tier >= 3 ? 1 : 0);   // trần chung vẫn nấc thật + 2 (xem lv)   // bản cũ: đợt 3+ thêm tên (đánh đội); demo đánh 1–1 nên quy ra nấc
  const xsChay = () => CF.chay + CF.chayDai * (dai(S.nac) - 1);
  const xsLua = p => cl(CF.doXet.luaOk - CF.doXet.luaTc * tr(p, 'tinh_mat', 'da_nghi') + (window.MD ? MD.miCong(120) : 0) + (window.MD ? MD.dtCong(200) : 0), CF.doXet.luaMin, CF.doXet.luaMax);   // bản cũ còn mị lực, đạo tâm — demo chưa có
  const xsBh = () => cl(CF.vuOan.bienHo + (coQuan() ? CF.vuOan.bienHoQuan : 0) + (window.MD ? MD.miCong(120) : 0) + (window.MD ? MD.dtCong(200) : 0), CF.vuOan.bhMin, CF.vuOan.bhMax);
  const phiBk = () => Math.round(CF.baoKe.phi * (1 + CF.baoKe.phiDai * (dai(S.nac) - 1)) * k());
  const TXT = {
    sat_thu: () => 'Nửa đêm, một kẻ bịt mặt tay cầm đoản kiếm lẻn vào chỗ bạn ngủ: có người đã thuê hắn lấy mạng bạn.',
    cuop: () => 'Mấy gã côn đồ lạ mặt chặn bạn lại, đòi lấy túi bạc: có kẻ đã sai chúng tới.',
    chan_duong: p => `${p.ten} chặn bạn giữa đường: "Bấy lâu ta nhịn ngươi đủ rồi. Hôm nay phân cao thấp!"`,
    vu_oan: () => 'Quan binh gõ cửa: có người tố cáo bạn tội danh nặng, gọi bạn lên nha môn trình diện.',
    doc: () => 'Bạn thấy bụng dạ cồn cào bất thường: dường như đồ ăn thức uống của bạn đã bị ai đó bỏ độc.',
    do_xet: p => `${p.ten} ghé thăm, mắt liếc quanh chỗ ở, vừa cười vừa hỏi dò: "Dạo này làm ăn thế nào mà khấm khá vậy? Có gì quý cho ta mở mang không?"`,
    bao_ke: p => `${p.ten} chặn bạn giữa phố, nhếch mép: "Mới nổi mà không biết quy củ à? Khu này do ta trông, nộp phí bảo kê đi."`,
    uy_hiep: p => `${p.ten} bước tới sát mặt bạn, giọng đầy đe doạ: "Dạo này thấy ngươi vênh váo quá. Để ta cho ngươi biết ai mới đáng nể ở đây."`
  };
  const mo = w => {
    const p = NPCS[w.sp]; w.st = 'mo';
    if (!p || p.chet || (p.giam || 0) > S.ngay) { w.st = 'xong'; delete dam().vend[w.sp]; return; }
    const an = !MAT[w.loai], txt = (w.tier ? `[Đợt ${w.tier + 1}] ` : '') + TXT[w.loai](p);
    S.ay = { npc: p.id, loai: 'ts', w: w.id, an, ngay: S.ngay, txt, opts: opts(w) };
    if (!an) { p.node = S.node; p.ay_loc = { loc: S.dd || 'hub', node: S.node, ngay: S.ngay }; }   // chặn đường: chính hắn tìm tới chỗ bạn
    p.ay_d = S.ngay; S.ay_last = S.ngay; S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${esc(txt)}</b>`;
    log(an ? `Có kẻ tìm tới gây chuyện (${TEN[w.loai]}).` : `${p.ten} tìm tới bạn.`, 'b');
    if (window.UI && UI.st) UI.st.npcAn = false;
  };
  // ---------- kết quả (huntResolve) ----------
  const lai = w => {   // né được: kẻ đứng sau đổi cách, mạnh hơn, quay lại sau 2–3 ngày
    const H = dam(), v = H.vend[w.sp] || (H.vend[w.sp] = { n: 0, next: 0 }); v.n++; if (window.MD && NPCS[w.sp]) MD.them(NPCS[w.sp], -4);   // bị né: kẻ đứng sau nản dần
    if (CF.baoLuc[w.loai]) v.bl = (v.bl || 0) + 1;   // đợt bạo lực mới leo thang (dòng này từng bị nuốt vào chú thích)
    v.next = S.ngay + CF.quayLai[0] + Math.floor(rr('vn', S.ngay, w.sp) * CF.quayLai[1]);
    if (v.n >= CF.chuoiMax) { delete H.vend[w.sp]; return ` Sau ${CF.chuoiMax} lần thất bại, kẻ đứng sau tạm ngừng tay.`; }
    return MAT[w.loai] ? ' Chuyện này chưa xong.' : ' Chuyện này chưa xong: kẻ đứng sau sẽ thuê người mạnh hơn.';
  };
  const het = w => { delete dam().vend[w.sp]; };
  const mat = ti => { const l = Math.round(S.bac * ti); S.bac -= l; return l; };
  const chet = ly => { log(ly, 'b'); if (window.TT && TT.chet) TT.chet(ly); else S.chet = true; };
  TS.giai = (id) => {
    const a = S.ay, H = dam(), w = H.w.find(x => x.id === a.w); S.ay = null; if (!w) return;
    const p = NPCS[w.sp]; w.st = 'xong'; let m = '';
    const hoa = Math.round(CF.hoa * (1 + w.tier) * k()), tr0 = Math.round(CF.tranh * (1 + w.tier) * k());
    const xong = () => { log(m, 'b'); if (!ngam()) { if (MAT[w.loai]) { S.npc = p.id; S.npcMsg = esc(m); } else if (S.npc === p.id) S.npc = null; render(); } };   // kẻ bịt mặt: không mở hộp thoại kẻ đứng sau
    if (id === 'tranh') {
      S.bac -= Math.min(S.bac, tr0); if (window.SH && SH.chuY) SH.chuY(2);
      if (rr('tr', S.ngay, w.sp) < cl(CF.tranhOk - CF.tranhTier * w.tier - (w.loai === 'sat_thu' ? CF.tranhSat : 0), CF.tranhMin, CF.tranhMax)) { m = 'Bạn nhờ người che giấu hành tung, kẻ ra tay vồ hụt.' + lai(w); return xong(); }
      m = 'Bạn đã cố trốn nhưng kẻ ra tay vẫn lần ra chỗ bạn. ';
      id = { do_xet: 'tu_choi', bao_ke: 'tu_choi', vu_oan: 'bi_phat', doc: 'chiu' }[w.loai] || 'danh';
    }
    if (id === 'bao_quan') {
      if (rr('bq', S.ngay, w.sp) < cl(CF.bq + (w.loai === 'chan_duong' ? CF.bqChan : 0) + (CY.aff(p) < -20 ? CF.bqThu : 0), CF.bqMin, CF.bqMax)) {
        p.giam = S.ngay + CF.giam; if (window.MD) MD.them(p, -10); het(w);
        m = w.loai === 'chan_duong' ? `Quan sai nghe lời bạn, bắt giữ ${p.ten}: giam ${soThang(CF.giam)} tháng.` : `Quan sai nghe lời bạn, bắt giữ kẻ đứng sau: một người bị giam ${soThang(CF.giam)} tháng — bạn đoán được là ai.`;
        return xong();
      }
      m = 'Quan sai nhận lời nhưng không tìm được bằng chứng để bắt ai.' + lai(w); return xong();
    }
    if (id === 'hoa_giai') {
      if (S.bac >= hoa && rr('hg', S.ngay, w.sp) < cl(CF.hoaOk - CF.hoaTier * w.tier + (tr(p, 'tham') > 0 ? CF.hoaTham : 0), CF.hoaMin, CF.hoaMax)) {
        S.bac -= hoa; p.hc = (p.hc || 0) + 25; het(w); m = `Bạn dâng ${hoa} bạc nhờ người chuyển lời. Kẻ đứng sau nguôi giận, tạm ngừng ra tay.`; return xong();
      }
      m = S.bac >= hoa ? 'Lời hoà giải bị từ chối. ' : 'Bạn không đủ bạc để hoà giải. '; id = 'danh';
    }
    if (id === 'chay') {
      if (rr('ch', S.ngay, w.sp) < xsChay()) { m += 'Bạn chạy thoát trong gang tấc.' + lai(w); return xong(); }
      m += 'Bạn bị đuổi kịp. '; id = 'danh';
    }
    const K = k(), ra = p.nac || 1, dau = () => (window.gaySu || battle)('vua', p.ten, Math.max(1, ra), { theLuc: p.k, npc: p.id });
    // ---- G5.6 rò xét: họ biết bạn có gì thì thèm muốn thêm (hoặc yên tâm đi nếu bạn khéo) ----
    if (w.loai === 'do_xet') {
      const X = CF.doXet; p.doXet = S.ngay;
      if (id === 'cho_xem') { p.covX = (p.covX || 0) + X.coX; p.susX = Math.max(0, (p.susX || 0) - X.susGiam); p.hc = (p.hc || 0) + 2; m += `Bạn để ${p.ten} nhìn sơ qua. Mắt họ sáng lên một thoáng: họ đã biết bạn giữ thứ gì.` + lai(w); return xong(); }
      if (id === 'lua') {
        if (rr('lua', S.ngay, w.sp) < xsLua(p)) { p.covX = Math.max(-20, (p.covX || 0) - X.luaCov); p.susX = Math.max(0, (p.susX || 0) - X.luaSus); het(w); m += `Bạn nói khéo, kể toàn chuyện vặt. ${p.ten} gật gù bỏ đi, có vẻ không còn để ý nữa.`; return xong(); }
        p.susX = (p.susX || 0) + X.luaSai; p.hc = (p.hc || 0) - 6; m += `${p.ten} nghe ra sơ hở, nheo mắt: "Ngươi đang giấu gì đó."` + lai(w); return xong();
      }
      if (id === 'duoi') { const b = dau(); if (b.win) { p.th = (p.th || 0) + 3; m += `Bạn đuổi ${p.ten} ra khỏi cửa. Họ nghiến răng bỏ đi.`; } else m += `${p.ten} không chịu đi, đánh bạn một trận và tiện tay lấy ${mat(X.mat)} bạc.`; m += lai(w); return xong(); }
      p.susX = (p.susX || 0) + X.tuChoi; p.hc = (p.hc || 0) - 4; m += `Bạn từ chối thẳng. ${p.ten} cười nhạt: "Vậy càng đáng để ý."` + lai(w); return xong();
    }
    // ---- đòi bảo kê ----
    if (w.loai === 'bao_ke') {
      const B = CF.baoKe, phi = phiBk(), nop = f => { if (window.MD) MD.them(S, -2); S.bac -= f; p.bac = (p.bac || 0) + f; S.bao_ke = { sp: w.sp, het: S.ngay + B.ngay }; het(w); };
      if (id === 'nop_phi') { if (S.bac >= phi) { nop(phi); m += `Bạn nộp ${phi} bạc phí bảo kê. ${p.ten} gật đầu: ${soThang(B.ngay)} tháng tới ở khu này không ai dám đụng bạn.`; return xong(); } m += 'Bạn không đủ bạc, họ nhăn mặt bỏ đi.' + lai(w); return xong(); }
      if (id === 'thuong_luong') { const ok = rr('tl', S.ngay, w.sp) < cl(B.tlOk + (window.MD ? MD.miCong(100) : 0), B.tlMin, B.tlMax), f2 = Math.round(phi * (ok ? B.tlGiam : B.tlTang)); if (S.bac >= f2) { nop(f2); m += ok ? `Bạn khéo miệng, ${p.ten} giảm một nửa: ${f2} bạc.` : `${p.ten} chê bạn mặc cả, đòi thêm: bạn nộp ${f2} bạc.`; return xong(); } m += 'Bạn không đủ bạc.' + lai(w); return xong(); }
      const b = dau(); if (b.win) { if (window.MD) MD.them(p, -6); p.th = (p.th || 0) + 4; m += `Bạn không chịu nộp và đánh trả. ${p.ten} lùi bước: "Ngươi cứng đấy, ta nhớ mặt ngươi."` + lai(w); return xong(); }
      const f2 = Math.min(S.bac, phi * 2); nop(f2); m += `Bạn bị đánh ngã và phải nộp gấp đôi: ${f2} bạc.`; return xong();
    }
    // ---- uy hiếp ----
    if (w.loai === 'uy_hiep') {
      const U = CF.uyHiep;
      if (id === 'nhun') { if (window.MD) MD.them(S, -5); const g = Math.min(S.bac, Math.round(U.nhun * K)); S.bac -= g; p.bac = (p.bac || 0) + g; p.hc = (p.hc || 0) + 3; m += `Bạn biếu ${p.ten} ${g} bạc và nhún nhường. Họ hả hê bỏ đi, bạn thấy bứt rứt khó chịu.` + lai(w); return xong(); }
      if (id === 'cung_lai') { if (rr('uy', S.ngay, w.sp) < uyXs(ra)) { if (window.MD) MD.them(S, 3); if (window.MD) MD.them(p, -8); m += `Bạn nhìn thẳng ${p.ten}, khí thế bức người. Họ khựng lại, ấp úng rồi lùi.` + lai(w); return xong(); } m += `${p.ten} cười lớn, không coi khí thế của bạn ra gì. Bạn mất mặt.` + lai(w); return xong(); }
      const b = dau(); if (b.win) { het(w); m += `Bạn thắng ${p.ten} ngay giữa phố. Họ không dám ngẩng mặt nhìn bạn nữa.`; return xong(); }
      m += `Bạn thua ${p.ten}, mất ${mat(U.mat)} bạc và bị cười chê.` + lai(w); return xong();
    }
    // ---- vu oan ----
    if (w.loai === 'vu_oan') {
      const V = CF.vuOan, phat = Math.min(S.bac, hoa);
      if (id === 'bien_ho' && rr('bh', S.ngay, w.sp) < xsBh()) { if (window.MD) MD.them(S, 3); if (window.MD) MD.them(p, -8); m += 'Bạn biện hộ trôi chảy, nha môn thấy lời tố cáo vô căn cứ và cảnh cáo kẻ tố giác.' + lai(w); return xong(); }
      if (window.MD) MD.them(S, -6); S.bac -= phat; if (window.SH && SH.chuY) SH.chuY(V.watch);
      m += (id === 'nop_phat' ? `Bạn nộp phạt ${phat} bạc cho xong chuyện.` : `Lời biện hộ không thuyết phục: bạn bị phạt ${phat} bạc, mang tiếng oan khó gỡ.`) + lai(w); return xong();
    }
    // ---- bỏ độc ----
    if (w.loai === 'doc') {
      const D = CF.doc, gia = Math.round(D.giai * K);
      if (id === 'giai_doc' && S.bac >= gia) { S.bac -= gia; m += 'Thầy lang phát hiện và giải độc kịp thời. Bạn vẫn thấy rờn rợn.' + lai(w); return xong(); }
      if (window.MD) MD.them(S, -5); const dmg = Math.round(mx('khi_huyet') * D.hp * (1 - (window.DAN && DAN.khang ? DAN.khang(S, 'giai_doc') : 0)));   /* Giải Độc Đan uống trong tháng */ S.hp = Math.max(1, S.hp - dmg); S.tam = Math.max(0, (S.tam || 0) - D.tam); if (window.TT) TT.nang('trúng độc', 0);
      if (S.hp <= 1 && rr('dc', S.ngay, w.sp) < D.chet) { m += 'Độc ngấm quá sâu.'; log(m, 'b'); return chet('Bạn chết vì ngộ độc, không ai biết kẻ nào bỏ độc.'); }
      m += `Bạn trúng độc: mất ${dmg} khí huyết, tâm lực sụt. Bạn nhớ mãi mùi vị lạ đó.` + lai(w); return xong();
    }
    // giao đấu
    if (w.loai === 'chan_duong') {
      const b = (window.gaySu || battle)('vua', p.ten, Math.max(1, (p.nac || 1)), { theLuc: p.k, npc: p.id });
      if (b.win) { p.bt = Math.max(p.bt || 0, 3); p.th = (p.th || 0) + 5; het(w); m += `Bạn thắng ${p.ten} trước mắt mọi người. Hắn không còn mặt mũi gây sự.`; return xong(); }
      m += `Bạn thua ${p.ten}, bị thương và mất ${mat(CF.matChan)} bạc. Hắn chưa hết hung hăng.` + lai(w); return xong();
    }
    if (w.loai === 'cuop') {
      const b = (window.gaySu || battle)('vua', 'côn đồ được thuê', w.lv);
      if (b.win) { const g = Math.round(CF.lootCuop * quaGia() * (1 + w.tier)); S.bac += g; m += `Bạn đánh lui bọn côn đồ, lục túi chúng được ${g} bạc. Chúng nói có người trả tiền sai tới.` + lai(w); return xong(); }
      m += `Bạn bị đánh ngã, mất ${mat(CF.matCuop)} bạc.` + lai(w); return xong();
    }
    const b = (window.gaySu || battle)('kho', 'thích khách', Math.min(w.lv + phu(w), S.nac + 2));
    if (b.win) { m += 'Bạn đánh lui kẻ bịt mặt, nhưng không ai biết ai thuê hắn.' + lai(w); return xong(); }
    if (!(window.TT && TT.bac && TT.bac() >= 2)) { if (window.TT) TT.nang('thích khách', 2); m += `Bạn gục dưới lưỡi đao của thích khách nhưng giữ được mạng (đại thương), mất ${mat(CF.matCuop)} bạc.` + lai(w); return xong(); }   // (b) chỉ chết khi đang đại thương
    m += 'Bạn gục dưới lưỡi đao của thích khách.'; log(m, 'b'); chet('Bạn bị thích khách đâm chết — một đợt trong chuỗi truy sát mà bạn không dập được.');
  };
  // ---------- G5.7 nghi ngờ & lấp liếm ----------
  const NG = CF.nghi;
  const tinTuong = p => Math.min(100, (window.TCG ? TCG.doQuen(p) : 0) * CY.CF.tinQuen);
  TS.xsLap = p => cl(NG.llGoc + NG.llAff * CY.aff(p) / 100 - NG.llTc * tr(p, 'tinh_mat', 'da_nghi', 'am_hiem') + tinTuong(p) / NG.llTin + (window.MD ? MD.miCong(150) : 0) + (window.MD ? MD.dtCong(250) : 0), NG.llMin, NG.llMax);
  const nghiChon = () => {
    const d = S.ngay, c = []; let t = 0;
    NPCS.forEach(p => {
      if (p.vo || p.chet || p.node !== S.node || (p.giam || 0) > d || (p.bt || 0) > 0 || (p.suspD != null && p.suspD > d - NG.cach) || CY.aff(p) <= NG.affMin) return;
      if (window.MD && !MD.vung(p)) return; const sus = CY.sus(p); if (sus < NG.nguong) return;
      const w = NG.w0 + sus / NG.wChia; if (rr('ngh', d, p.id) < cl(NG.xsHs * w, 0, NG.xsMax)) { c.push([p.id, w]); t += w; }
    });
    if (!c.length) return null; let x = rr('nghk', d) * t; for (const [id, w] of c) { if (x < w) return id; x -= w; } return c[0][0];
  };
  const nghiMo = id => {
    const p = NPCS[id], c = S.cy || {}; p.suspD = S.ngay;
    const vi = (c.surge || 0) > CY.CF.surgeNg ? 'tu vi của ngươi tăng nhanh quá' : S.bac > 250 * k() ? 'bạc của ngươi nhiều lên lạ' : 'ngươi làm gì cũng đúng lúc như biết trước';
    const txt = `${p.ten} kéo bạn sang một bên, nheo mắt dò hỏi: "Dạo này thấy ${vi}. Ngươi có giấu gì không?"`;
    S.ay = { npc: p.id, loai: 'nghi', ngay: S.ngay, txt, opts: [{ id: 'lap_liem', nhan: 'Lấp liếm cho qua', sub: `~${Math.round(TS.xsLap(p) * 100)}% (theo thân tình, trừ người tinh mắt / đa nghi)` }, { id: 'thu_that', nhan: 'Thú thật một phần', sub: 'họ biết thực lực thật của bạn' }, { id: 'khoe', nhan: 'Khoe thực lực', sub: 'lộ ra ngoài, không rút lại được' }] };
    p.ay_loc = { loc: S.dd || 'hub', node: S.node, ngay: S.ngay }; p.ay_d = S.ngay; S.ay_last = S.ngay; S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${esc(txt)}</b>`;
    log(`${p.ten} tìm tới dò hỏi bạn.`, 'b'); if (window.UI && UI.st) UI.st.npcAn = false;
  };
  TS.nghiGiai = id => {
    const a = S.ay, p = NPCS[a.npc]; S.ay = null; const host = tr(p, ...CY.CF.ke.T); let m;
    if (id === 'lap_liem') {
      if (rr('ll', S.ngay, p.id) < TS.xsLap(p)) { if (window.MD) MD.them(S, 2); p.att = Math.round((p.att || 0) * NG.llAtt * 100) / 100; p.susX = Math.max(-20, (p.susX || 0) - NG.llSus); if (window.TCG) TCG.themQuen(p.id, NG.llQuen); m = `Bạn lấp liếm rất khéo. ${p.ten} gật gù, vẻ nghi ngờ vơi đi nhiều.`; }
      else { if (window.MD) MD.them(S, -2); p.susX = (p.susX || 0) + NG.saiSus; p.att = cl((p.att || 0) + NG.saiAtt, 0, 100); m = `Lời lấp liếm của bạn có sơ hở. ${p.ten} mỉm cười khó đoán: "Ừ, ta tin." Nhưng ánh mắt thì không.`; }
    } else if (id === 'thu_that') {
      p.bn = S.nac;   // họ biết cảnh giới thật (chỉ người này)
      if (host >= NG.host && CY.aff(p) < NG.affPhat) { p.covX = (p.covX || 0) + NG.ttCov; p.susX = (p.susX || 0) + NG.ttSus; m = `${p.ten} nghe xong, mắt sáng lên một thoáng rồi cười nhạt: "Ra là vậy." Bạn thấy lạnh gáy.`; }
      else { p.hc = (p.hc || 0) + NG.ttHc; if (window.TCG) TCG.themQuen(p.id, NG.ttQuen); p.susX = NG.ttSusTot; m = `${p.ten} vui mừng ra mặt chúc mừng bạn, hứa sẽ giữ kín. Họ quý bạn hơn hẳn.`; }
    } else {
      p.bn = S.nac; CY.lo('bạn tự khoe'); p.hc = (p.hc || 0) + (tr(p, 'hu_vinh', 'mo_cuong') > 0 ? NG.khoeHc : 0) - (tr(p, 'ai_ky', 'hay_ghet') > 0 ? NG.khoeHc : 0);
      m = `Bạn khoe thực lực. ${p.ten} há hốc miệng, rồi nhìn bạn bằng con mắt khác.`;
    }
    if (CY.sus(p) >= NG.phat && host >= NG.host && CY.aff(p) < NG.affPhat && !dam().vend[p.id]) { dam().vend[p.id] = { n: 1, next: S.ngay + 30, bl: 0 }; }   // nghi đủ mức + tính xấu: họ phát động chuỗi ra tay
    log(m, 'b'); if (!ngam()) { S.npc = p.id; S.npcMsg = esc(m); render(); }
  };
  // bọc AY.giai cho loại 'ts'
  const g0 = AY.giai;
  AY.giai = function (id) { const a = S.ay; if (a && a.loai === 'nghi') return TS.nghiGiai(id === 'tu_choi' || id === 'chay' ? 'lap_liem' : id); if (!a || a.loai !== 'ts') return g0.apply(this, arguments); return TS.giai(id); };

  // ---------- hằng ngày (huntTick) ----------
  TS.ngay = () => {
    if (!S.hero || S.chet || S.ay || S.dang || S.bc_trong || (window.DIO && DIO.khoaNguoi ? DIO.khoaNguoi('ts') : (S.giam_den || 0) > S.ngay)) return;   // đang bị giam: không ra tay, đợt đến hạn chờ ra tù
    if (ngam() && window.SH && (SH.HUONG.find(h => h.id === S.huong) || {}).khongNguoi) return;   // mô phỏng hướng bí cảnh: không ai tìm tới (như AY)
    const H = dam(), d = S.ngay, ngoai = !!(window.DIO && DIO.ngoai());   // 4.3: ngoài đường chỉ kẻ cướp, chặn đường, thích khách lần ra; việc khác đợi bạn về một nơi
    const den = H.w.find(w => w.st === 'bao' && d >= w.due && (!ngoai || NGAN[w.loai])); if (den) return mo(den);
    if (!ngoai) { const id = nghiChon(); if (id != null) return nghiMo(id); }   // G5.7: người nghi tới dò hỏi (một việc mỗi ngày)
    H.w = H.w.filter(w => w.st !== 'xong' || d - w.due < 10);
    if (H.w.some(w => w.st === 'bao' || w.st === 'mo') || d - H.last < CF.cach || d - (S.ngay0 || 1) < CF.dau) return;
    const nong = H.nong = CY.nong(); let sp = null, chuoi = false;
    for (const id in H.vend) {
      const v = H.vend[id], p = NPCS[id]; if (!(v.n >= 1 && v.n < CF.chuoiMax && d >= v.next && p && !((p.giam || 0) > d) && !(window.MD && !MD.vung(p) && (delete H.vend[id], !ngam() && log('Kẻ đứng sau chuỗi truy sát đã nản lòng, bỏ cuộc.', 'm'), true)) && CY.affH(p) < CF.hcChuoi)) continue;
      if (window.TL && TL.hop(p.node, S.node, CF.xa + 1) > CF.xa) { delete H.vend[id]; if (!ngam()) log('Bạn đã đi xa: kẻ đứng sau chuỗi truy sát mất dấu bạn.', 'm'); continue; }
      sp = +id; chuoi = true; break;
    }
    if (sp == null) { if (rr('hunt', d) >= (window.TH && TH.xs ? TH.xs : x => x)(cl((nong - CF.nongTru) / CF.nongChia * CY.huntMul(), 0, CF.xsMax))) return; sp = CY.chonKe(rr('sp', d)); }
    if (sp != null) ke(sp, chuoi);
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); TS.ngay(); return; } for (let i = 0; i < n; i++) { nq(1, nosim); TS.ngay(); } };
  TS._ke = ke; TS._mo = mo;   // kiểm thử
  TS.ds = () => dam().w.map(w => ({ id: w.id, sp: w.sp, ten: NPCS[w.sp].ten, loai: w.loai, tier: w.tier, lv: w.lv, due: w.due, st: w.st }));
})();
