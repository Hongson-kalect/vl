/* G5.5 — BA KIỂU RA TAY ĐẦU + CHUỖI TRUY SÁT (thay loại "thu" của he/an_y.js). MỌI SỐ LÀ TẠM, gom ở TS.CF.
   Nguồn: A#39, A#40 (game/engine.js V43–V44: huntTick, huntPlan, huntFire, huntOptions, huntResolve), chọn kẻ đứng sau + độ nóng ở he/chu_y.js (G5.4).
   - Mỗi ngày (sau CY): đợt đến hạn thì ra tay; không có đợt đang chờ, cách đợt trước ≥ 2 ngày, qua 3 ngày đầu ván thì:
     · chuỗi: kẻ đứng sau đã bị né 1–3 lần, tới hẹn quay lại (2–3 ngày) và vẫn ghét bạn (hảo cảm < 15) → đợt kế;
     · không thì gieo theo độ nóng: xác suất (nóng − 8)/80 × huntMul (≤ 0,7) → CY.chonKe.
   - Kiểu theo tính cách kẻ đứng sau: tà ác / âm hiểm → THÍCH KHÁCH (thua = chết); tham → CƯỚP; hiếu thắng / nóng nảy / khinh người / ái kỷ → CHẶN ĐƯỜNG
     THÁCH ĐẤU (chính hắn ra mặt). Né từ đợt 3 thì cướp / chặn đường thành thích khách. Năm kiểu còn lại (rò xét, bảo kê, uy hiếp, vu oan, bỏ độc) ở G5.6;
     tạm thời người không có tính xấu nổi bật → chặn đường thách đấu (không leo thang thành thích khách).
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
    loai: { nguong: 0.45 }, chuoiMax: 3,   // L7 the_gioi/78: tối đa 3 đợt (bản cũ 4)
    quayLai: [2, 2], hcChuoi: 15,
    nghe: 0.9,                                   // noteSeen 0.9: bạn nghe được lời đồn báo trước
    tranh: 20, tranhOk: 0.8, tranhTier: 0.12, tranhSat: 0.1, tranhMin: 0.3, tranhMax: 0.9,
    hoa: 40, hoaOk: 0.55, hoaTier: 0.1, hoaTham: 0.2, hoaMin: 0.15, hoaMax: 0.8,
    chay: 0.3, chayDai: 0.08,
    bq: 0.3, bqChan: 0.3, bqThu: 0.1, bqMin: 0.2, bqMax: 0.85, giam: 4, bqHc: 20,
    matCuop: 0.5, matChan: 0.3, chanPf: 1, lootCuop: 0.5,
    // chốt 2026-11-27 (đề xuất 3): lối thoát cho chuỗi
    xa: 2,            // bạn đã ở cách kẻ đứng sau > 2 bước bản đồ khi tới hẹn đợt kế → hắn mất dấu, chuỗi đứt
    thuongTier: 2,    // thích khách đợt 1–2 (tier < 2) thua → đại thương thay vì chết; từ đợt 3 mới mất mạng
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
    cuop: 'Mấy gã lạ mặt cứ lảng vảng nhìn túi bạc của bạn.'
  };
  const TEN = { sat_thu: 'thích khách', cuop: 'cướp', chan_duong: 'chặn đường thách đấu' };
  const coQuan = () => NPCS.some(p => !p.vo && (p.tp === 'quan_lai' || p.tp === 'quan_nhan') && (p.hc || 0) >= CF.bqHc && (p.node === S.node || (window.TCG && TCG.doQuen(p) >= CY.CF.quenNg)));
  const khoa = w => 'ts_' + w.sp + '_' + w.due;
  const daBiet = w => w.biet || tinChuan().some(y => y.khoa === khoa(w) && y.st !== 'sai');

  // ---------- lên kế hoạch một đợt (huntPlan) ----------
  const ke = (sp, chuoi) => {
    const H = dam(), p = NPCS[sp], vn = (H.vend[sp] || { n: 0 }).n, nong = H.nong || CY.nong(), N = CF.loai.nguong;
    let loai, tam = false;
    if (tr(p, 'ta_ac', 'am_hiem') >= N) loai = 'sat_thu';
    else if (tr(p, 'tham') >= N) loai = 'cuop';
    else if (tr(p, 'hieu_thang', 'nong_nay', 'khinh_nguoi', 'ai_ky') >= N) loai = 'chan_duong';
    else { loai = 'chan_duong'; tam = true; }   // bản cũ: vu oan (G5.6)
    if (vn >= 2 && !tam && (loai === 'cuop' || loai === 'chan_duong')) loai = 'sat_thu';
    if (loai !== 'chan_duong') {   // thuê người: kẻ đứng sau phải trả tiền; không đủ thì bỏ cuộc
      const thue = Math.round(CF.thue * (1 + vn) * k());
      if (p.bac == null && window.NHQ && NHQ.dam) NHQ.dam(p);
      if ((p.bac || 0) < thue) { delete H.vend[sp]; H.last = S.ngay; if (chuoi && !ngam()) log('Nghe nói kẻ đứng sau không đủ tiền thuê người nữa, chuyện truy sát lặng xuống.', 'm'); return null; }
      p.bac -= thue;
    }
    const lv = cl(CY.loNac() + (vn >= 1 ? 1 : 0) + (nong > 45 ? 1 : 0) + (nong > 75 ? 1 : 0) - ((p.nac || 1) < S.nac - 2 ? 1 : 0), 1, Math.min(18, S.nac + 2));   // L7: theo cảnh giới THỂ HIỆN (kẻ đứng sau chỉ biết vậy), +1 khi đã né (V43), trần nấc thật + 2
    const w = { id: 'h' + (++H.n), sp, loai, tier: vn, lv, due: S.ngay + 1, st: 'bao', tam };
    H.w.push(w); H.last = S.ngay;
    if (rr('nghe', S.ngay, sp) < CF.nghe) {
      const t = TELL[loai] + (chuoi ? ' Chuyện này chưa xong.' : '');
      if (typeof themTin === 'function') themTin({ t: `${t} (có thể ngày ${w.due})`, ve: w.due, khoa: khoa(w), nguon: 'nghe_ngong', ro: false, node: S.node });
      if (!ngam()) log(t, 'b');
    }
    return w;
  };
  // ---------- ra tay (huntFire) ----------
  const opts = w => {
    const o = [], p = NPCS[w.sp], hoa = Math.round(CF.hoa * (1 + w.tier) * k()), tr0 = Math.round(CF.tranh * (1 + w.tier) * k());
    if (daBiet(w) && S.bac >= tr0) o.push({ id: 'tranh', nhan: `Đã biết trước: trả ${tr0} bạc nhờ người che giấu hành tung`, sub: 'chưa chắc thoát' });
    if (w.loai === 'sat_thu') o.push({ id: 'danh', nhan: 'Đối đầu, liều một phen', sub: `nấc ~${w.lv + phu(w)} · thua là mất mạng` });
    else if (w.loai === 'cuop') o.push({ id: 'danh', nhan: 'Ra tay bảo vệ túi bạc', sub: `nấc ~${w.lv}` });
    else o.push({ id: 'danh', nhan: `Nhận đòn thách đấu của ${p.ten}`, sub: `nấc ~${p.nac || 1} · không đến mức sinh tử` });
    o.push({ id: 'chay', nhan: 'Bỏ chạy', sub: `~${Math.round(xsChay() * 100)}%` });
    o.push({ id: 'hoa_giai', nhan: `Hoà giải, dâng ${hoa} bạc`, sub: 'chưa chắc ăn thua' });
    if (coQuan()) o.push({ id: 'bao_quan', nhan: 'Báo quan để bắt kẻ đứng sau' });
    return o;
  };
  const phu = w => (w.tier >= 2 ? 1 : 0) + (w.tier >= 3 ? 1 : 0);   // trần chung vẫn nấc thật + 2 (xem lv)   // bản cũ: đợt 3+ thêm tên (đánh đội); demo đánh 1–1 nên quy ra nấc
  const xsChay = () => CF.chay + CF.chayDai * (dai(S.nac) - 1);
  const TXT = {
    sat_thu: () => 'Nửa đêm, một kẻ bịt mặt tay cầm đoản kiếm lẻn vào chỗ bạn ngủ: có người đã thuê hắn lấy mạng bạn.',
    cuop: () => 'Mấy gã côn đồ lạ mặt chặn bạn lại, đòi lấy túi bạc: có kẻ đã sai chúng tới.',
    chan_duong: p => `${p.ten} chặn bạn giữa đường: "Bấy lâu ta nhịn ngươi đủ rồi. Hôm nay phân cao thấp!"`
  };
  const mo = w => {
    const p = NPCS[w.sp]; w.st = 'mo';
    if (!p || (p.giam || 0) > S.ngay) { w.st = 'xong'; delete dam().vend[w.sp]; return; }
    const an = w.loai !== 'chan_duong', txt = (w.tier ? `[Đợt ${w.tier + 1}] ` : '') + TXT[w.loai](p);
    S.ay = { npc: p.id, loai: 'ts', w: w.id, an, ngay: S.ngay, txt, opts: opts(w) };
    if (!an) { p.node = S.node; p.ay_loc = { loc: S.dd || 'hub', node: S.node, ngay: S.ngay }; }   // chặn đường: chính hắn tìm tới chỗ bạn
    p.ay_d = S.ngay; S.ay_last = S.ngay; S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${esc(txt)}</b>`;
    log(an ? `Có kẻ tìm tới gây chuyện (${TEN[w.loai]}).` : `${p.ten} tìm tới bạn.`, 'b');
    if (window.UI && UI.st) UI.st.npcAn = false;
  };
  // ---------- kết quả (huntResolve) ----------
  const lai = w => {   // né được: kẻ đứng sau đổi cách, mạnh hơn, quay lại sau 2–3 ngày
    const H = dam(), v = H.vend[w.sp] || (H.vend[w.sp] = { n: 0, next: 0 }); v.n++;
    v.next = S.ngay + CF.quayLai[0] + Math.floor(rr('vn', S.ngay, w.sp) * CF.quayLai[1]);
    if (v.n >= CF.chuoiMax) { delete H.vend[w.sp]; return ` Sau ${CF.chuoiMax} lần thất bại, kẻ đứng sau tạm ngừng tay.`; }
    return ' Chuyện này chưa xong: kẻ đứng sau sẽ thuê người mạnh hơn.';
  };
  const het = w => { delete dam().vend[w.sp]; };
  const mat = ti => { const l = Math.round(S.bac * ti); S.bac -= l; return l; };
  const chet = ly => { log(ly, 'b'); if (window.TT && TT.chet) TT.chet(ly); else S.chet = true; };
  TS.giai = (id) => {
    const a = S.ay, H = dam(), w = H.w.find(x => x.id === a.w); S.ay = null; if (!w) return;
    const p = NPCS[w.sp]; w.st = 'xong'; let m = '';
    const hoa = Math.round(CF.hoa * (1 + w.tier) * k()), tr0 = Math.round(CF.tranh * (1 + w.tier) * k());
    const xong = () => { log(m, 'b'); if (!ngam()) { if (w.loai === 'chan_duong') { S.npc = p.id; S.npcMsg = esc(m); } else if (S.npc === p.id) S.npc = null; render(); } };   // kẻ bịt mặt: không mở hộp thoại kẻ đứng sau
    if (id === 'tranh') {
      S.bac -= Math.min(S.bac, tr0); if (window.SH && SH.chuY) SH.chuY(2);
      if (rr('tr', S.ngay, w.sp) < cl(CF.tranhOk - CF.tranhTier * w.tier - (w.loai === 'sat_thu' ? CF.tranhSat : 0), CF.tranhMin, CF.tranhMax)) { m = 'Bạn nhờ người che giấu hành tung, kẻ ra tay vồ hụt.' + lai(w); return xong(); }
      m = 'Bạn đã cố trốn nhưng kẻ ra tay vẫn lần ra chỗ bạn. ';
      id = 'danh';
    }
    if (id === 'bao_quan') {
      if (rr('bq', S.ngay, w.sp) < cl(CF.bq + (w.loai === 'chan_duong' ? CF.bqChan : 0) + (CY.aff(p) < -20 ? CF.bqThu : 0), CF.bqMin, CF.bqMax)) {
        p.giam = S.ngay + CF.giam; het(w);
        m = w.loai === 'chan_duong' ? `Quan sai nghe lời bạn, bắt giữ ${p.ten}: giam ${CF.giam} ngày.` : `Quan sai nghe lời bạn, bắt giữ kẻ đứng sau: một người bị giam ${CF.giam} ngày — bạn đoán được là ai.`;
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
    // giao đấu
    if (w.loai === 'chan_duong') {
      const b = battle('vua', p.ten, Math.max(1, (p.nac || 1)), { theLuc: p.k });
      if (b.win) { p.bt = Math.max(p.bt || 0, 3); p.th = (p.th || 0) + 5; het(w); m += `Bạn thắng ${p.ten} trước mắt mọi người. Hắn không còn mặt mũi gây sự.`; return xong(); }
      m += `Bạn thua ${p.ten}, bị thương và mất ${mat(CF.matChan)} bạc. Hắn chưa hết hung hăng.` + lai(w); return xong();
    }
    if (w.loai === 'cuop') {
      const b = battle('vua', 'côn đồ được thuê', w.lv);
      if (b.win) { const g = Math.round(CF.lootCuop * quaGia() * (1 + w.tier)); S.bac += g; m += `Bạn đánh lui bọn côn đồ, lục túi chúng được ${g} bạc. Chúng nói có người trả tiền sai tới.` + lai(w); return xong(); }
      m += `Bạn bị đánh ngã, mất ${mat(CF.matCuop)} bạc.` + lai(w); return xong();
    }
    const b = battle('kho', 'thích khách', Math.min(w.lv + phu(w), S.nac + 2));
    if (b.win) { m += 'Bạn đánh lui kẻ bịt mặt, nhưng không ai biết ai thuê hắn.' + lai(w); return xong(); }
    if (w.tier < CF.thuongTier) { if (window.TT) TT.nang('thích khách', 2); m += `Bạn gục dưới lưỡi đao của thích khách nhưng giữ được mạng, mất ${mat(CF.matCuop)} bạc.` + lai(w); return xong(); }
    m += 'Bạn gục dưới lưỡi đao của thích khách.'; log(m, 'b'); chet('Bạn bị thích khách đâm chết — một đợt trong chuỗi truy sát mà bạn không dập được.');
  };
  // bọc AY.giai cho loại 'ts'
  const g0 = AY.giai;
  AY.giai = function (id) { const a = S.ay; if (!a || a.loai !== 'ts') return g0.apply(this, arguments); return TS.giai(id); };

  // ---------- hằng ngày (huntTick) ----------
  TS.ngay = () => {
    if (!S.hero || S.chet || S.ay || S.dang || S.bc_trong) return;
    if (ngam() && window.SH && (SH.HUONG.find(h => h.id === S.huong) || {}).khongNguoi) return;   // mô phỏng hướng bí cảnh: không ai tìm tới (như AY)
    const H = dam(), d = S.ngay;
    const den = H.w.find(w => w.st === 'bao' && d >= w.due); if (den) return mo(den);
    H.w = H.w.filter(w => w.st !== 'xong' || d - w.due < 10);
    if (H.w.some(w => w.st === 'bao' || w.st === 'mo') || d - H.last < CF.cach || d - (S.ngay0 || 1) < CF.dau) return;
    const nong = H.nong = CY.nong(); let sp = null, chuoi = false;
    for (const id in H.vend) {
      const v = H.vend[id], p = NPCS[id]; if (!(v.n >= 1 && v.n < CF.chuoiMax && d >= v.next && p && !((p.giam || 0) > d) && CY.aff(p) < CF.hcChuoi)) continue;
      if (window.TL && TL.hop(p.node, S.node, CF.xa + 1) > CF.xa) { delete H.vend[id]; if (!ngam()) log('Bạn đã đi xa: kẻ đứng sau chuỗi truy sát mất dấu bạn.', 'm'); continue; }
      sp = +id; chuoi = true; break;
    }
    if (sp == null) { if (rr('hunt', d) >= cl((nong - CF.nongTru) / CF.nongChia * CY.huntMul(), 0, CF.xsMax)) return; sp = CY.chonKe(rr('sp', d)); }
    if (sp != null) ke(sp, chuoi);
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { for (let i = 0; i < n; i++) { nq(1, nosim); TS.ngay(); } };
  TS._ke = ke; TS._mo = mo;   // kiểm thử
  TS.ds = () => dam().w.map(w => ({ id: w.id, sp: w.sp, ten: NPCS[w.sp].ten, loai: w.loai, tier: w.tier, lv: w.lv, due: w.due, st: w.st }));
})();
