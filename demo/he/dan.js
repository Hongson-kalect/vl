/* DAN — N9e-2 (the_gioi/130 §4, §7): họ đan theo DẢI, hiệu quả theo chỉ số đang có + liều đã dùng (kháng đan). Nạp sau chi_so_npc.js. Tắt: ?dan=0. Số tạm (CF).
   - Họ đan (mỗi dải 1–5 × phẩm hạ/trung/thượng): tang_tu (tu vi ×(1+he) trong THÁNG dùng) · boi_cs (điểm bình cảnh) · dot_pha (+CF.dan tỉ lệ đột phá, CHỈ trong tháng dùng, tối đa danMax viên) ·
     hoi_phuc (giảm thương) · tich_coc (không đói N tháng — chờ N4) · buff_cong / buff_thu / buff_noi (trận: nhân công / thủ / nội công trong tháng dùng — người chơi).
   - Hiệu quả = nền × phẩm × H(chỉ số) × K(liều): H = clamp((x/F − 0,6)/0,4, 0, 1), x = trung bình chỉ số chính của đan (S.cs hoặc NCS.cs); K = 1/(1 + liều/chịu), chịu = chiu0·x/F;
     liều = Σ viên (phẩm) tan CF.tan mỗi tháng; liều > 2·chịu → ĐỘC (bị thương nhẹ, hiệu quả 0). Đan dải cao hơn dải đang đứng: không thấm; dải thấp hơn: ×CF.thap.
   - Người mua ở dược điếm (TN.dd) giá KTE.gia('dan_hoi_hp', dải) × hệ số loại × phẩm, bạc chìm (GV.chim). NPC dùng khi kinh tế + hiệu quả đáng (≥ CF.dang). */
(function () {
  'use strict';
  if (!window.BNH || !window.NCS || !window.TN || !window.KTE || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]dan=0(&|$)/.test(location.search), chiu0: 3, tan: 0.3, doc: 2, thap: 0.4, dang: 0.45, ky: 0.6, phamHs: [1, 1.15, 1.3], phamGia: [1, 1.8, 3], tam: 3, xa: 0.25, nguong: 4, boiDiem: 0.5, doc_bt: 2, duocVien: 1 / 3, duocGiu: 4, khangMax: 0.9, akBo: 3 };
  const LOAI = {
    tang_tu:  { ten: 'Đan tăng tu vi',  cs: ['SPR', 'END'], he: 0.4,  gia: 3 },
    boi_cs:   { ten: 'Đan bồi chỉ số',  cs: ['SPR', 'VIT'], he: 1,    gia: 4 },
    dot_pha:  { ten: 'Đan trợ đột phá', cs: ['SPR', 'END'], he: 1,    gia: 5 },
    hoi_phuc: { ten: 'Đan hồi phục',    cs: ['VIT'],        he: 3,    gia: 1.5 },
    tich_coc: { ten: 'Tích cốc đan',    cs: ['VIT', 'END'], he: 3,    gia: 1 },
    buff_cong:{ ten: 'Đan tăng công',   cs: ['STR'],        he: 0.25, gia: 2 },
    buff_thu: { ten: 'Đan tăng thủ',    cs: ['VIT'],        he: 0.25, gia: 2 },
    buff_noi: { ten: 'Đan hồi nội công',cs: ['SPR'],        he: 0.3,  gia: 2 },
    // 134 đợt 1 (số tạm). min = dải mở khoá
    giai_doc:   { ten: 'Giải Độc Đan',   cs: ['VIT'],        he: 0.8,  gia: 1 },
    chi_huyet:  { ten: 'Chỉ Huyết Đan',  cs: ['VIT'],        he: 0.8,  gia: 1 },
    de_than:    { ten: 'Đề Thần Đan',    cs: ['SPR'],        he: 6,    gia: 2 },             // he = giờ tinh lực
    tan_sat:    { ten: 'Tán Sát Đan',   cs: ['SPR'],        he: 1.5,  gia: 8, min: 2 },     // he = sát khí tiêu được (khó kiếm: giá ×8, mở từ dải 2)
    thong_mach: { ten: 'Thông Mạch Đan', cs: ['END'],        he: 30,   gia: 3, min: 2 },     // he = ngày tắc nghẽn được gỡ
    liem_tuc:   { ten: 'Liễm Tức Đan',   cs: ['SPR', 'PER'], he: 1,    gia: 3, min: 3 }
  };
  // ám khí dạng đan (đặt vào Slot, không chiếm ô đan): mỗi dải một mẫu
  const AK = { doc_phan: { ten: 'Độc Phấn', min: 1, hs: 0.4, gia: 1.5, tt: [{ trang_thai: 'nhiem_doc', xac_suat: 0.8, tang: 2 }] },
    bao_dan: { ten: 'Bạo Đan', min: 2, hs: 1.6, gia: 3, tt: [{ trang_thai: 'choang', xac_suat: 0.3, tang: 1 }] } };
  const akTen = (k, d) => `${AK[k].ten} (dải ${d})`;
  const PHAM = ['hạ', 'trung', 'thượng'];
  const DAN = window.DAN = { CF, LOAI, PHAM, AK, dem: {} };
  const dem = k => { DAN.dem[k] = (DAN.dem[k] || 0) + 1; };
  const idx = () => TH.idx(), { luong } = NHO;
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dN = n => dai(Math.max(1, Math.min(19, n)));   /* số 1–5 (CG.dai trả TÊN đại cảnh giới → so sánh số hỏng, sửa 2026-12-16) */
  const laNg = ai => ai === S;
  DAN.ten = (loai, d, ph) => `${LOAI[loai].ten} ${PHAM[ph]} (dải ${d})`;
  const RE = () => new RegExp('^(' + Object.keys(LOAI).map(k => LOAI[k].ten).join('|') + ') (' + PHAM.join('|') + ') \\(dải (\\d)\\)$');   // dan2.js thêm loại sau
  DAN.tacDung = {}; DAN.chanDung = {};
  DAN.parse = ten => { const m = RE().exec(ten || ''); if (!m) return null; return { loai: Object.keys(LOAI).find(k => LOAI[k].ten === m[1]), ph: PHAM.indexOf(m[2]), d: +m[3] }; };
  DAN.gia = (loai, d, ph) => Math.max(1, Math.round(KTE.gia('dan_hoi_hp', d) * LOAI[loai].gia * CF.phamGia[ph]));
  // chỉ số
  const csb = (ai, b) => laNg(ai) ? ((window.CS && CS.dam()) ? ai.cs[b] : CS.F(ai.nac)) : NCS.cs(ai, b);
  DAN.ti = (ai, loai) => { const ds = LOAI[loai].cs, F = CS.F(ai.nac || 1); return ds.reduce((s, b) => s + csb(ai, b), 0) / ds.length / F; };   // x/F
  DAN.H = (ai, loai) => Math.max(0, Math.min(1, (DAN.ti(ai, loai) - CF.ky) / (1 - CF.ky)));
  // liều
  const lieuO = ai => ai.lieu || (ai.lieu = {});
  DAN.lieu = (ai, loai) => { const o = (ai.lieu || {})[loai]; return o ? o[0] * Math.pow(1 - CF.tan, Math.max(0, idx() - o[1])) : 0; };
  DAN.chiu = (ai, loai) => CF.chiu0 * Math.max(0.1, DAN.ti(ai, loai));
  DAN.K = (ai, loai) => { const l = DAN.lieu(ai, loai), c = DAN.chiu(ai, loai); return l > CF.doc * c ? 0 : 1 / (1 + l / c); };
  // hiệu quả dự kiến (0..phẩm) của một viên nếu dùng ngay
  DAN.hq = (ai, loai, d, ph) => { const nd = dN(ai.nac || 1); if (d > nd) return 0; return CF.phamHs[ph] * DAN.H(ai, loai) * DAN.K(ai, loai) * (d < nd ? CF.thap : 1); };
  const ghiLieu = (ai, loai, ph) => { const o = lieuO(ai), l = DAN.lieu(ai, loai); o[loai] = [l + CF.phamHs[ph], idx()]; };
  // dùng: trả {ok, hq, doc}; tác dụng ghi vào ai (tháng hiện tại)
  DAN.dung = (ai, loai, d, ph, ds) => {
    const L = LOAI[loai], nd = dN(ai.nac || 1); if (d > nd) return { ok: false, ly: 'dải cao' }; if (d < (L.min || 1)) return { ok: false, ly: 'chưa mở ở dải này' };
    const doc = DAN.K(ai, loai) === 0 && DAN.lieu(ai, loai) > 0, hq = DAN.hq(ai, loai, d, ph); ghiLieu(ai, loai, ph);
    if (doc) { ai.bt = Math.max(ai.bt || 0, CF.doc_bt); dem('doc'); return { ok: true, hq: 0, doc: true }; }
    const t = idx() + (laNg(ai) ? 0 : 1);   // NPC: đan dùng SAU khi mô phỏng tháng vừa qua (TH.npcThang) → tác dụng ở tháng mô phỏng kế
    if (DAN.tacDung[loai]) DAN.tacDung[loai](ai, L.he * hq, t);
    else if (loai === 'tang_tu') ai.dan = { den: t, he: L.he * hq };
    else if (loai === 'dot_pha') { const o = ai.danDP && ai.danDP.den === t ? ai.danDP : (ai.danDP = { den: t, so: 0, n: 0 }); if (o.n >= DP.CF.danMax) { return { ok: false, ly: 'đủ viên' }; } o.so += hq; o.n++; }
    else if (loai === 'hoi_phuc') ai.bt = Math.max(0, (ai.bt || 0) - Math.round(L.he * hq * 2));
    else if (loai === 'tich_coc') ai.coc = { den: t + Math.max(1, Math.round(L.he * hq)) };
    else if (loai === 'boi_cs') { const F = CS.F(ai.nac); (ds || []).forEach(b => { if (laNg(ai)) ai.cs[b] = Math.min(CS.tran(ai.nac), ai.cs[b] + 0.04 * F * hq); else NCS.them(ai, [b]); }); }
    else if (loai === 'giai_doc' || loai === 'chi_huyet') (ai.khang || (ai.khang = {}))[loai] = { den: t, he: Math.min(CF.khangMax, L.he * hq) };
    else if (loai === 'de_than') { if (laNg(ai)) ai.tam = Math.min(mx('tam_luc'), (ai.tam || 0) + Math.round(L.he * hq / TH.CF.gioThang * mx('tam_luc'))); else ai.deThan = { den: t, he: L.he * hq }; }
    else if (loai === 'thong_mach') { if (ai.tac_nghen) { ai.tac_nghen.ngay -= Math.round(L.he * hq); if (ai.tac_nghen.ngay <= 0) { ai.tac_nghen = null; log('Kinh mạch đã thông trở lại.', 'g'); } } }
    else if (loai === 'tan_sat') ai.sk = Math.max(0, +((ai.sk || 0) - L.he * hq).toFixed(2));
    else if (loai === 'liem_tuc') { if (laNg(ai)) { ai.liem = { den: t }; if (window.CY) CY.thuLiem(true); } }
    else if (laNg(ai)) { const cs = loai === 'buff_cong' ? 'tan_cong' : loai === 'buff_thu' ? 'phong_ngu' : 'noi_cong'; S.buff = S.buff.filter(b => b.dan !== loai); S.buff.push({ chi_so: cs, ti_le: L.he * hq, het: S.ngay + SU.MO(1), dan: loai }); }   /* dùng hệ buff sẵn có (S.buff, hết hạn theo ngày) */
    if (!laNg(ai) && (loai === 'buff_cong' || loai === 'buff_thu')) { const o = ai.buffT && ai.buffT.den === t ? ai.buffT : (ai.buffT = { den: t, he: 0 }); o.he += L.he * hq * 0.5; }
    dem('dung_' + loai); return { ok: true, hq };
  };
  DAN.hsTran = p => 1 + (p && p.buffT && p.buffT.den === idx() ? p.buffT.he : 0);   // NPC: đan buff nhân sức giao đấu trong tháng
  DAN.dpSo = ai => { const o = ai.danDP; return o && o.den === idx() ? o.so : 0; };   // NPC: den = tháng mô phỏng kế = idx() khi thuDotPha chạy
  DAN.khang = (ai, loai) => { const o = (ai.khang || {})[loai]; return o && o.den === idx() ? o.he : 0; };
  DAN.khangTran = () => ({ nhiem_doc: DAN.khang(S, 'giai_doc'), chay_mau: DAN.khang(S, 'chi_huyet') });
  // Liễm Tức: trong tháng dùng, mắt tinh không nhìn thấu nữa (chỉ người hơn ≥ CY.CF.thauDai đại cảnh giới)
  if (window.CY) { const th0 = CY.thau; CY.thau = p => S.liem && S.liem.den === idx() ? dai(p.nac || 1) >= dai(S.nac) + CY.CF.thauDai : th0(p); }
  // Đề Thần: NPC thêm giờ tinh lực trong tháng dùng
  if (window.NKH && NKH.lap) { const l0 = NKH.lap; NKH.lap = function (p) { const o = p.deThan; if (!o || o.den !== idx()) return l0.apply(this, arguments); const g = TH.CF.gioThang; TH.CF.gioThang = g + o.he; dem('npc_them_gio'); try { return l0.apply(this, arguments); } finally { TH.CF.gioThang = g; } }; }
  // ----- mua -----
  // một mẻ 3 viên tốn 1 dược (tạm: đo 2026-12-17 cho cầu nhỉnh hơn cung ~10 %). Đan lấy dược liệu THỪA (tồn > CF.duocGiu) từ chợ quanh dược điếm, dải ≤ dải đan; chợ cạn thì tiệm vẫn bán bằng hàng sẵn
  DAN.layDuoc = (node, d) => { const K = S.kho || {}; S.danLe = (S.danLe || 0) + CF.duocVien; let can = Math.floor(S.danLe + 1e-9); S.danLe -= can; if (!can) return;
    const ds = []; Object.keys(K).forEach(n => { const k = n === node ? 0 : NHO.hop(node, n); if (k > CF.tam) return; Object.keys(K[n]).forEach(id => { const x = TN.nl[id]; if (x && x.g === 'duoc_lieu' && x.d <= d && K[n][id] > CF.duocGiu) ds.push({ n, id, d: x.d, k }); }); });
    ds.sort((a, b) => K[b.n][b.id] - K[a.n][a.id] || a.k - b.k);   // lấy chỗ đang thừa nhất
    for (const x of ds) { const u = Math.min(can, K[x.n][x.id] - CF.duocGiu); K[x.n][x.id] -= u; if (!K[x.n][x.id]) delete K[x.n][x.id]; can -= u; DAN.dem.duoc = (DAN.dem.duoc || 0) + u; if (!can) break; }
    if (can) DAN.dem.thieu_duoc = (DAN.dem.thieu_duoc || 0) + can; };
  const nutDD = () => TN.dd.map(d => d.n);
  DAN.nutGan = nut => { let t = null; nutDD().forEach(n => { const k = n === nut ? 0 : NHO.hop(nut, n); if (k <= CF.tam && (!t || k < t.k)) t = { n, k }; }); return t; };
  // Tán Sát Đan hiếm: mỗi dược điếm giữ tối đa CF.tsCap viên, bù 1 viên mỗi CF.tsHoi tháng (S.danTS lưu theo nút)
  CF.tsCap = 2; CF.tsHoi = 6;
  DAN.tsKho = node => { const o = S.danTS || (S.danTS = {}), t = idx(), e = o[node] || (o[node] = { n: CF.tsCap, t }), them = Math.floor((t - e.t) / CF.tsHoi); if (them > 0) { e.n = Math.min(CF.tsCap, e.n + them); e.t += them * CF.tsHoi; } if (e.n >= CF.tsCap) e.t = t; return e; };
  DAN.muaNpc = (p, loai, d, ph) => { const g = DAN.gia(loai, d, ph), x = DAN.nutGan(p.node); if (!x) return false; const c = Math.round(g * (1 + CF.xa * x.k)); if ((p.bac || 0) < c + (window.GC ? GC.giu(p) : 0)) return false; if (loai === 'tan_sat') { const e = DAN.tsKho(x.n); if (e.n <= 0) return false; e.n--; } p.bac -= c; if (window.QT) QT.thu(x.n, c); else GV.chim += c; DAN.layDuoc(x.n, d); dem('mua'); return true; };
  DAN.muaNg = (loai, d, ph) => { const g = DAN.gia(loai, d, ph); if (!nutDD().includes(S.node)) { log('Cần ở dược điếm mới mua được đan.', 'b'); return false; } if (S.bac < g) return false; if (loai === 'tan_sat') { const e = DAN.tsKho(S.node); if (e.n <= 0) { log('Dược điếm hết Tán Sát Đan, mấy tháng nữa mới có lại.', 'b'); return false; } e.n--; } S.bac -= g; if (window.QT) QT.thu(S.node, g); else GV.chim += g; DAN.layDuoc(S.node, d); themVat(DAN.ten(loai, d, ph), 1); dem('ng_mua'); return true; };
  DAN.giaAk = (k, d) => Math.max(1, Math.round(KTE.gia('dan_hoi_hp', d) * AK[k].gia));   // một bó CF.akBo viên
  DAN.muaAk = (k, d) => { const g = DAN.giaAk(k, d), ten = akTen(k, d); if (!nutDD().includes(S.node)) { log('Cần ở dược điếm mới mua được.', 'b'); return false; } if (S.bac < g) return false; S.bac -= g; if (window.QT) QT.thu(S.node, g); else GV.chim += g; DAN.layDuoc(S.node, d); themVat(ten, CF.akBo, 'trang'); log(`Mua ${ten} x${CF.akBo} (${g} bạc).`, 'g'); return true; };
  DAN.dangKyAk = () => { if (window.CTC && CTC.SP) Object.keys(AK).forEach(k => { for (let d = AK[k].min; d <= 5; d++) { const ten = akTen(k, d), nac = [1, 5, 8, 12, 16][d - 1];
    CTC.SP[ten] = { id: `DAN-${k}-${d}`, ten, loai: 'am_khi', dai: d, nac_tu: nac, nac_toi_thieu_dung: nac, he_so_sat_thuong: AK[k].hs, trang_thai_xau: AK[k].tt, khong_ban: true }; } }); };
  DAN.dangKyAk();
  // ----- NPC -----
  const du = (p, g) => (p.bac || 0) >= luong(p) * CF.nguong + g;
  const thu = (p, loai, ph, ds) => { const d = dN(p.nac); if (DAN.hq(p, loai, d, ph) < CF.dang * (loai === 'dot_pha' ? 0.5 : 1)) return false; if (!du(p, DAN.gia(loai, d, ph))) return false; if (!DAN.muaNpc(p, loai, d, ph)) return false; return DAN.dung(p, loai, d, ph, ds).ok; };
  const PH = p => Math.min(2, Math.floor(((p.nac || 1) - 1) % 4 * 3 / 4));   // phẩm theo vị trí nấc trong dải (tạm)
  DAN.thu = thu; DAN.PH = PH;
  DAN.npc = p => {
    if (!CF.bat || p.nac < BNH.CF.dan.nac0) return;
    const ph = PH(p);
    if ((p.bt || 0) >= 3) thu(p, 'hoi_phuc', ph);
    if (BNH.khoa(p) && NCS.thieu(p).length) thu(p, 'boi_cs', ph, NCS.thieu(p));
    else if (!(p.dan && p.dan.den > idx())) thu(p, 'tang_tu', ph);
    if (p.tu || p.doan != null || (window.NHO && NHO.muc(p))) { thu(p, 'buff_cong', ph); thu(p, 'buff_thu', ph); }   // sắp giao đấu
    if (p.doan != null || (window.NHO && NHO.muc(p))) thu(p, 'de_than', ph);   // đang bận việc lớn
    if (DP.du(p) && NCS.du(p) && !BNH.khoa(p)) { for (let i = 0; i < DP.CF.danMax; i++) if (!thu(p, 'dot_pha', ph)) break; }
  };
  if (BNH) BNH.danNpc = DAN.npc;
  if (!CF.bat) return;
  // ----- đột phá: NPC (npc_hq.js) + người chơi (DP.tiLe) -----
  const tl0 = DP.tiLeChung; DP.tiLeChung = function (n, o) { return tl0.call(this, n, o && o.dpNpc != null ? Object.assign({}, o, { dan: (o.dan || 0) + o.dpNpc }) : o); };
  const tg = DP.tiLe; DP.tiLe = function (dan) { const r = tg.apply(this, arguments), th = DAN.dpSo(S); return th ? Math.min(0.95, r + DP.CF.dan * th) : r; };
  // ----- người chơi: dùng đan trong túi + bảng -----
  DAN.dungNg = ten => { const o = DAN.parse(ten); if (!o || !(S.tui[ten] > 0)) return false;
    if (o.loai === 'thong_mach' && !(S.tac_nghen && S.tac_nghen.ngay > 0)) { log('Kinh mạch đang thông, chưa cần dùng.', 'm'); return false; }
    if (o.loai === 'de_than' && S.tam >= mx('tam_luc')) { log('Tinh lực còn đầy, chưa cần dùng.', 'm'); return false; }
    const ly = DAN.chanDung[o.loai] && DAN.chanDung[o.loai](); if (ly) { log(`Chưa dùng được «${ten}»: ${ly}.`, 'm'); return false; }
    const n = S.nac + 1, ds = window.CS && CS.dam() ? DP.csCong(S.nac) : []; const r = DAN.dung(S, o.loai, o.d, o.ph, ds); if (!r.ok) { log(`Không dùng được «${ten}» (${r.ly}).`, 'b'); return false; }
    themVat(ten, -1); if (r.doc) log(`Uống quá liều «${ten}»: đan độc công tâm, bạn bị thương.`, 'b'); else log(`Dùng «${ten}»: hiệu quả ×${r.hq.toFixed(2)}.`, 'g'); return true; };
  const dh = DP.htmlDaoTu; if (dh) DP.htmlDaoTu = function () {
    let r = dh.apply(this, arguments); const d = dN(S.nac), t = idx(); if (!window.CS || !CS.dam()) return r;
    r += (DAN.dpSo(S) ? `<p>Đan trợ đột phá tháng này: +${Math.round(DP.CF.dan * DAN.dpSo(S) * 100)}% tỉ lệ.</p>` : '') + `<h3>Đan dược (dải ${d})</h3><p class="m">Hiệu quả theo chỉ số và liều đã dùng; ${nutDD().includes(S.node) ? 'đang ở dược điếm.' : 'cần tới dược điếm để mua.'} Đan đột phá, tăng tu vi, buff chỉ có tác dụng trong tháng dùng.</p>`;
    r += '<table class="m">' + Object.keys(LOAI).filter(k => d >= (LOAI[k].min || 1)).map(k => { const ph = 0, hq = DAN.hq(S, k, d, ph), ten = DAN.ten(k, d, ph), so = S.tui[ten] || 0;
      return `<tr><td>${esc(LOAI[k].ten)}</td><td>×${hq.toFixed(2)}</td><td>liều ${DAN.lieu(S, k).toFixed(1)}/${DAN.chiu(S, k).toFixed(1)}</td><td><button data-dm="${k}|${d}|${ph}">Mua ${DAN.gia(k, d, ph)}</button></td><td>${so ? `<button data-dandung="${esc(ten)}">Dùng (×${so})</button>` : ''}</td></tr>`; }).join('') + Object.keys(AK).filter(k => d >= AK[k].min).map(k => { const ten = akTen(k, d), so = S.tui[ten] || 0;
      return `<tr><td>${esc(AK[k].ten)} (ném)</td><td colspan="2">đặt vào Slot ở Chuẩn bị trận${so ? ` · có ${so}` : ''}</td><td><button data-dmak="${k}|${d}">Mua ${CF.akBo} viên ${DAN.giaAk(k, d)}</button></td><td></td></tr>`; }).join('') + '</table>';
    if (window.CM && CM.banDan()) r += `<p><button class="u-btn" data-dtay="1"${S.bac < CM.giaDan() ? ' disabled' : ''}>${LOI.t('cm.nut.mua_dan', { gia: CM.giaDan() })}</button> <span class="m">${LOI.t('cm.co_dan', { so: S.tui[CM.CF.gieo_lai.vat] || 0 })}</span></p>`;
    return r; };
  // V1.5: thấy kháng đan của người đang nói chuyện
  if (typeof MutationObserver === 'function') new MutationObserver(() => { const p = S.npc != null && NPCS[S.npc]; if (!p || p.vo || !p.lieu) return; document.querySelectorAll('.chon').forEach(c => { if (!c.querySelector('[data-na="chao"]') || c.parentNode.querySelector('[data-dan-npc]')) return;
      const ds = Object.keys(p.lieu).filter(k => DAN.lieu(p, k) > 0.2); if (!ds.length) return; const e = document.createElement('p'); e.className = 'm'; e.dataset.danNpc = '1'; e.textContent = 'Đan trong người: ' + ds.map(k => `${LOAI[k].ten} ${DAN.lieu(p, k).toFixed(1)}/${DAN.chiu(p, k).toFixed(1)}`).join(' · '); c.parentNode.insertBefore(e, c); }); }).observe(document.body, { childList: true, subtree: true });
  if (DP.gan) { const g1 = DP.gan; DP.gan = function (nt) { g1.apply(this, arguments); const ve = () => { if (window.UI && UI.ngan) UI.ngan.ve(); };
    nt.querySelectorAll('[data-dm]').forEach(b => b.onclick = () => { const [k, d, ph] = b.dataset.dm.split('|'); DAN.muaNg(k, +d, +ph); ve(); });
    nt.querySelectorAll('[data-dmak]').forEach(b => b.onclick = () => { const [k, d] = b.dataset.dmak.split('|'); DAN.muaAk(k, +d); ve(); });
    nt.querySelectorAll('[data-dtay]').forEach(b => b.onclick = () => { CM.muaDan(); ve(); });
    nt.querySelectorAll('[data-dandung]').forEach(b => b.onclick = () => { DAN.dungNg(b.dataset.dandung); ve(); }); }; }
})();
