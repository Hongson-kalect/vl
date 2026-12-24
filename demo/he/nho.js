/* NHO — nhờ giúp + hợp đồng + giao tranh nhiều hiệp (the_gioi/126 §14.3, N5 / N5b). Số đều tạm (CF). Tắt bằng ?nho=0.
   • NHO.dat(chu, tieu, loai): chủ cân nhắc "tự làm / nhờ trực tiếp / trả phí (thuê người có nghề) / treo bảng" rồi chọn phương án điểm cao nhất.
     loai = am_sat (đích phải chết) | danh (đánh trọng thương, dằn mặt).
   • Thù lao KHÔNG chỉ bạc: bạc + vật phẩm (p.vat) + nợ ơn + (sau) tin.  Đặt cọc 30 % khi nhận, phần còn lại khi xong; chủ không trả đủ thì người nhận ghi thù.
   • Người nhận là NPC thật có sẵn (thân phận sát thủ / ma đạo / giang hồ / sơn tặc / võ nhân…), tự cân nhắc nhận (lợi, rủi ro, luật, tính cách, quan hệ), đi tới nút đích qua DCH, rồi GIAO TRANH.
   • NHO.gt(X, Y, o): giao tranh nhiều hiệp. Giữa trận bên đang thua chọn: đánh tiếp / bỏ chạy / dùng vật phẩm (thuốc, bùa thoát, độc) / xin tha;
     người thắng chọn: tha / giết / bắt giao nha môn / cướp / truy đuổi kẻ chạy; kẻ bị bắt có thể khai chủ thuê (→ thù với chủ). */
(function () {
  'use strict';
  if (!window.XH || !window.QH || !window.DCH || typeof NPCS === 'undefined') return;
  if (/[?&](nho|dich)=0(&|$)/.test(location.search)) return;   // ?nho=0 hoặc ?dich=0: tắt cả cụm (chữa / báo thù / bắt cóc phụ thuộc NHO; hợp đồng cần đi lại)
  const PK = { w: 0, n: 0 }; const CF = { lo: 0.22, chu: 0.4, choMax: 3, lanMax: 3, dieuTra: 0.15, bat: !/[?&]nho=0(&|$)/.test(location.search), han: 4,   /* tháng */ coc: 0.3, gia: 4, giaDanh: 0.4, ngan: 6, hopMax: 3,
    nghe: { sat_thu: 0.8, ma_dao: 0.4, giang_ho: 0.25, son_tac: 0.25, hai_tac: 0.25, vo_nhan: 0.08 }, nhanNg: 0.5,
    bang: { am_sat: /bang_hac_nhiem|hac_thi/, danh: /nhiem_vu_duong|bang_hac_nhiem|hac_thi/ },
    luat: { am_sat: 1.0, danh: 0.35 }, hiep: 5, dmg: 0.28, maiPhuc: 1.6, vitVat: { thuoc: 1.2, bua: 2.5, doc: 1.8 } };
  const NHO = window.NHO = { CF, dem: {}, PK };
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const D = () => S.nho || (S.nho = { ds: [], n: 0 });
  const dem = k => { NHO.dem[k] = (NHO.dem[k] || 0) + 1; const d = S.xh && S.xh.dem; if (d) d['nho_' + k] = (d['nho_' + k] || 0) + 1; };
  const tg = (p, ...ts) => { let m = 0; for (const t of ts) { const v = p.tag_w ? (p.tag_w[t] || 0) : ((i) => i < 0 ? 0 : i ? 0.45 : 1)((p.tinh || []).indexOf(t)); if (v > m) m = v; } return m; };
  const bd = (A, B) => (S.bond || {})[A.id + '>' + B.id] || null;
  const rb = (...k) => RNG.bam(['nho', S.ngay, ...k].join('|'));
  const luong = p => window.NHQ ? NHQ.luong(p) : 50;
  const ghi = (m, n) => { if (XH.ghi) XH.ghi(m, n); };
  const su = (loai, A, B, node, ex) => { if (window.SU) SU.ghi(loai, A, B, node, ex); };
  // ---------- vật phẩm NPC (nhẹ: p.vat = {thuoc, bua, doc}); sinh lười theo thân phận + bạc ----------
  const vat = p => { if (p.vat) return p.vat; const v = p.vat = { thuoc: 0, bua: 0, doc: 0 }, g = rb('vat', p.id), nghe = CF.nghe[p.tp] || 0, giau = (p.bac || 0) > luong(p) * 6 ? 1 : 0;
    v.thuoc = (g < 0.35 + 0.3 * giau) + (g < 0.1 + 0.2 * giau ? 1 : 0); v.bua = rb('vb', p.id) < 0.04 + nghe * 0.5 + 0.12 * giau ? 1 : 0; v.doc = rb('vd', p.id) < 0.03 + nghe * 0.6 ? 1 : 0; return v; };
  NHO.vat = vat;
  const vatGia = (v, u) => ((v.thuoc || 0) * CF.vitVat.thuoc + (v.bua || 0) * CF.vitVat.bua + (v.doc || 0) * CF.vitVat.doc) * (u || 1);
  // ---------- giao tranh nhiều hiệp ----------
  // o: { loai:'am_sat'|'danh'|'sinh_tu'|'tuan', mai:true nếu X phục kích, chet:true nếu ý định là giết, nen: id hợp đồng, node }
  NHO.gt = (X, Y, o) => {
    o = o || {}; o.X = X; const node = o.node || Y.node, hp = { [X.id]: window.ATG ? 1 : 1 - 0.08 * Math.min(4, X.bt || 0), [Y.id]: window.ATG ? 1 : 1 - 0.08 * Math.min(4, Y.bt || 0) }, /* ATG (5.0): sức đã gồm thương thế; sát thương mỗi hiệp chia theo sức^CF.gt, lấy mốc sức Y để khỏi tràn số */ gY = window.ATG ? ATG.suc(Y) : 1, sm = p => window.ATG ? Math.pow(ATG.suc(p) / gY, ATG.CF.gt) : Math.max(0.1, XH.sm(p) * (window.TRAN ? TRAN.hsNpc(p, { trongGt: true }) / TRAN.hsNpc(p) : 1) * (0.8 + 0.4 * rb('sm', p.id, o.nen || 0)));
    if (window.UL) UL.ghi(X, Y); const sx = sm(X), sy = sm(Y), log = []; let ket = null, chay = null, hiep = 0;
    // cứu gục của cải mệnh, pháp bảo NPC (TRAN.cuuGuc): chỉ khi trận có ý giết
    const yGiet = o.chet || o.loai === 'sinh_tu' || o.loai === 'am_sat', daCuu = o.daCuu = { [X.id]: {}, [Y.id]: {} };
    const doi = F => F === X ? Y : X, sc = F => F === X ? sx : sy;
    const vitF = p => XH.vital(p);
    while (hiep < CF.hiep && !ket) {
      hiep++;
      for (const [A, B] of [[X, Y], [Y, X]]) { const mp = (o.mai && A === X && hiep === 1) ? CF.maiPhuc : 1; hp[B.id] -= CF.dmg * 2 * sc(A) / (sc(A) + sc(B)) * (0.6 + 0.8 * rb('d', A.id, B.id, hiep)) * mp; }
      if (yGiet && window.TRAN) for (const F of [X, Y]) if (hp[F.id] <= 0) { const c = TRAN.cuuGuc(F, daCuu[F.id]); if (c) { hp[F.id] = c; log.push(LOI.t('tran.npc.dung_day', { ten: F.ten })); dem('dung_day'); } }
      if (hp[X.id] <= 0 || hp[Y.id] <= 0) { ket = hp[X.id] <= 0 && hp[Y.id] <= 0 ? (hp[X.id] > hp[Y.id] ? 'X' : 'Y') : hp[Y.id] <= 0 ? 'X' : 'Y'; break; }
      // quyết định giữa trận: bên máu dưới 45 %
      for (const F of [X, Y]) { if (ket || hp[F.id] >= 0.45) continue; const O = doi(F), v = vat(F), thua = Math.max(0, (window.ATG ? Math.pow(sc(O) / sc(F), 1 / ATG.CF.gt) : sc(O) / sc(F)) - 1);
        const R = { tiep: 0.3 + 0.9 * tg(F, 'dung_cam', 'tan_bao', 'hieu_thang') + (o.nen && F === Y ? 0 : 0) + (F === X && o.nen ? 0.5 * tg(F, 'trung_thanh', 'tham') : 0),
          chay: 0.15 + 0.9 * tg(F, 'so_hai', 'nhat_gan', 'tinh_mat') + 0.7 * thua - 0.6 * tg(F, 'dung_cam', 'hieu_thang') - (hp[F.id] < 0.2 ? 0.4 : 0),
          thuoc: v.thuoc > 0 && hp[F.id] < 0.4 ? 0.5 + 0.6 * (0.45 - hp[F.id]) : 0,
          bua: v.bua > 0 ? 0.35 + 0.9 * thua + 0.5 * tg(F, 'so_hai', 'nhat_gan') : 0,
          doc: v.doc > 0 ? 0.3 + 0.6 * tg(F, 'ta_ac', 'am_hiem') : 0,
          xin: 0.05 + 0.7 * tg(F, 'so_hai', 'nhat_gan') * (1 - tg(F, 'hieu_thang', 'dung_cam', 'mo_cuong')) + (o.loai === 'sinh_tu' ? -0.6 : 0.1) + (hp[F.id] < 0.3 ? 0.55 : 0) + 0.4 * Math.min(1, thua) - 0.6 * tg(F, 'trung_thanh', 'dung_cam') - (F === X && o.loai === 'am_sat' ? 0.5 : 0) };
        let k = 'tiep', best = -9; for (const z in R) { const x = R[z] + 0.1 * rb('qd', F.id, O.id, hiep, z); if (x > best) { best = x; k = z; } }
        if (k === 'thuoc') { v.thuoc--; hp[F.id] += 0.32; log.push(`${F.ten} uống thuốc cầm máu`); dem('dung_thuoc'); }
        else if (k === 'doc') { v.doc--; hp[O.id] -= 0.25; log.push(`${F.ten} tung độc`); dem('dung_doc'); }
        else if (k === 'bua') { v.bua--; ket = 'chay'; chay = F; log.push(`${F.ten} dùng bùa thoát thân`); dem('dung_bua'); }
        else if (k === 'chay') { const p = cl(0.5 + 0.35 * ((F.nac || 1) - (O.nac || 1)) / 3 + 0.1 * tg(F, 'tinh_mat'), 0.2, 0.9); if (rb('ch', F.id, O.id, hiep) < p) { ket = 'chay'; chay = F; log.push(`${F.ten} bỏ chạy`); dem('bo_chay'); } else log.push(`${F.ten} định chạy nhưng không thoát`); }
        else if (k === 'xin') { ket = F === X ? 'Y' : 'X'; log.push(`${F.ten} xin tha`); dem('xin_tha'); o.xin = F; }
      }
    }
    if (!ket) ket = Math.abs(hp[X.id] - hp[Y.id]) < 0.06 ? 'hoa' : hp[X.id] > hp[Y.id] ? 'X' : 'Y';
    o.hp = hp;
    const r = { thang: null, thua: null, chet: null, chay: null, bat: false, khai: false, hoa: false, log };
    if (ket === 'hoa') { r.hoa = true; X.bt = Math.max(X.bt || 0, 2); Y.bt = Math.max(Y.bt || 0, 2); ghi(`${X.ten} và ${Y.ten} giao thủ bất phân thắng bại, đều bị thương.`, node); return r; }
    let W, L;
    if (ket === 'chay') {   // L chạy được; W chọn truy đuổi
      L = chay; W = doi(L); thuongL(L, o); r.chay = L;
      const dui = 0.15 + 0.8 * tg(W, 'hay_ghet', 'ta_ac', 'tan_bao', 'hieu_thang') + 0.3 * ((bd(W, L) || { h: 0 }).h / 100) + (o.chet && W === Y ? 0.2 : 0) - 0.4 * tg(W, 'nhan_tu', 'nhat_gan') + (hp[W.id] < 0.35 ? -0.5 : 0);
      if (dui > 0.55) { dem('truy_duoi'); const p = cl(0.4 + 0.3 * ((W.nac || 1) - (L.nac || 1)) / 3, 0.15, 0.8); if (rb('dd', W.id, L.id) < p) { r.chay = null; log.push(`${W.ten} đuổi kịp ${L.ten}`); } else { log.push(`${W.ten} đuổi không kịp`); dem('thoat_nan'); L.lanh = W.id; ghi(`${L.ten} trốn thoát khỏi ${W.ten}.`, node); r.thang = W; r.thua = L; settle(r, W, L, o, node); return r; } }
      else { log.push(`${W.ten} không đuổi theo`); L.lanh = W.id; ghi(`${L.ten} bỏ chạy, ${W.ten} không đuổi.`, node); r.thang = W; r.thua = L; settle(r, W, L, o, node); return r; }
    } else { W = ket === 'X' ? X : Y; L = doi(W); }
    r.thang = W; r.thua = L; settle(r, W, L, o, node); if (window.BCP) BCP.thangNpc(W, L, !!o.chet || o.loai === 'sinh_tu' || o.loai === 'am_sat'); return r;
  };
  // người thắng quyết định số phận kẻ thua (L nằm trong tay W)
  const thuongL = (L, o) => { if (window.CTH) CTH.thuong(L, o.hp ? o.hp[L.id] : null); else L.bt = Math.max(L.bt || 0, 3); };
  /* A4: nạn nhân sống sót sau một đòn chủ động (ám sát / hợp đồng đánh): đề phòng 6 tháng (p.dp, đọc ở danhGia) + thù kẻ ra tay nếu biết mặt */
  const songSot = (L, W, o) => { if (o.X !== W || L === W || (o.loai !== 'am_sat' && o.loai !== 'danh')) return; L.dp = S.ngay + SU.MO(6); dem('song_sot_de_phong');
    if (o.loai === 'am_sat' && !o.lo) return;   // ám sát kín: không biết ai ra tay → không thù, chỉ đề phòng
    const q = QH.cap(L, W); q.h = cl(q.h + 30, 0, 100); q.a = Math.max(0, q.a - 20); dem('song_sot_thu'); };
  const settle = (r, W, L, o, node) => {
    if (r.chay) { su('gt_chay', L, W, node, { nen: o.nen }); if (L !== o.X) songSot(L, W, o); return; }
    if (o.loai === 'bat_coc' && W === o.X) { thuongL(L, o); r.batCoc = true; su('gt_batcoc', W, L, node, {}); dem('gt_bat_coc'); return; }   /* bắt cóc: kẻ thắng bắt giữ, không giết / tha / cướp */
    const luatC = XH.coQuan(node) ? 1 : 0.4, h = (bd(W, L) || { h: 0 }).h / 100;
    const an = o.loai === 'am_sat' && W === o.X && !o.lo;
    const muonGiet = o.chet || o.loai === 'sinh_tu' || o.loai === 'am_sat';
    const R = { tha: 0.3 + 1.0 * tg(W, 'nhan_tu', 'trong_nghia', 'nhat_gan') + (o.xin === L ? 0.4 : 0) - 0.3 * h,
      giet: (W === o.X ? (muonGiet ? 0.7 : 0.1) : 0.1) + 1.0 * tg(W, 'ta_ac', 'tan_bao', 'hay_ghet') + (W === o.X ? 0.5 : 0.2) * h + (o.loai === 'sinh_tu' ? 1 : 0) - 0.5 * luatC * (W === o.X ? 0 : 0.3) - (o.xin === L ? 0.4 : 0),
      bat: XH.coQuan(node) && W !== o.X ? 0.3 + 0.8 * tg(W, 'chinh_truc', 'can_cu') : 0,
      cuop: 0.05 + 0.6 * tg(W, 'tham', 'co_hoi') - 0.5 * tg(W, 'trong_nghia', 'chinh_truc') };
    if (XH.vital(L)) R.giet -= 1.5;
    if (o.loai === 'danh' && W === o.X) R.giet -= 9;   // hợp đồng / giải cứu kiểu 'đánh' là dằn mặt: không ra án mạng (muốn giết phải là hợp đồng ám sát)
    const G = NHO.tb || (NHO.tb = { n: 0, s: {} }); G.n++; for (const z in R) G.s[z] = (G.s[z] || 0) + R[z];
    let k = 'tha', best = -9; for (const z in R) { const x = R[z] + 0.1 * rb('st', W.id, L.id, z); if (x > best) { best = x; k = z; } }
    // đòn kết liễu mà người thua còn lần cứu chưa dùng (xin tha, bị đuổi kịp trước khi gục): gượng dậy thoát được
    if (k === 'giet' && window.TRAN && !XH.vital(L) && TRAN.cuuGuc(L, (o.daCuu || {})[L.id] || {})) { r.chay = L; if (o.hp) o.hp[L.id] = 0; thuongL(L, o); L.lanh = W.id; dem('thoat_chet'); ghi(LOI.t('tran.npc.thoat_chet', { ten: L.ten, dich: W.ten }), node); su('gt_chay', L, W, node, { nen: o.nen }); if (L !== o.X) songSot(L, W, o); return; }
    su('gt_' + k, W, L, node, { nen: o.nen, loai: o.loai });
    if (k === 'giet' && !XH.vital(L)) { XH.chet(L, W, an ? 'chết không rõ nguyên do' : o.loai === 'sinh_tu' ? `chết trong trận đấu sinh tử với ${W.ten}` : o.loai === 'am_sat' ? (W === o.X ? `bị ${W.ten} ám sát` : `định ám sát ${W.ten} thì bị phản đòn`) : `bị ${W.ten} đánh chết`, an); r.chet = L; ghi(an ? `${L.ten} chết không rõ nguyên do, không ai thấy kẻ ra tay.` : `${W.ten} hạ ${L.ten}${o.loai === 'am_sat' ? (W === o.X ? ' trong một vụ ám sát' : ' khi bị ám sát') : ''}, ${L.ten} đã chết.`, node); dem('giet'); }
    else if (k === 'tha') { thuongL(L, o); const q = an ? { a: 0, h: 0 } : QH.cap(L, W); q.a = cl(q.a + 6, 0, 100); q.h = Math.max(0, q.h - 8); ghi(`${W.ten} tha mạng cho ${L.ten}.`, node); dem('tha'); }
    else if (k === 'bat') { thuongL(L, o); const ok = XH.bat(L, o.loai === 'am_sat' ? 'muu' : 'thach', node); r.bat = !!ok; if (ok) { ghi(`${W.ten} bắt ${L.ten} giao cho nha môn.`, node); dem('bat'); } else { ghi(`${W.ten} bắt ${L.ten} đến nha môn nhưng không bị giữ, đành thả.`, node); dem('bat_truot'); } }
    else if (k === 'cuop') { const g = Math.round((L.bac || 0) * 0.3); L.bac = (L.bac || 0) - g; W.bac = (W.bac || 0) + g; thuongL(L, o); ghi(`${W.ten} lột ${g} bạc của ${L.ten} rồi bỏ đi.`, node); dem('cuop'); }
    if (k === 'giet' && r.chet === L && W === o.X && !an) { if (o.loai !== 'am_sat' && XH.bat(W, 'giet', node)) { r.bi_bat = true; dem('giet_bi_bat'); } }   // giết người chịu luật (ám sát đã có hồ sơ án riêng) + mất đạo tâm; kẻ chủ động không còn miễn luật
    if (k !== 'giet') songSot(L, W, o);
    if (k !== 'giet' && o.nen) NHO.khai(L, W, o.nen, k === 'bat', node, r);
  };
  NHO.khai = (L, W, nen, bat, node, r) => { const hd = D().ds.find(z => z.id === nen); if (!hd || L.id !== hd.nhan) return; const khai = (1 - tg(L, 'trung_thanh', 'trong_nghia', 'dung_cam')) + (bat ? 0.25 : 0) - 0.5; if (khai > 0.3) { if (r) r.khai = true; const C = NPCS[hd.chu]; if (C && W) { QH.datThu(W, C, 70); su('lo_chu', L, C, node, { nen: hd.id }); if (XH.coQuan(C.node) && rb('khai_bat', hd.id) < 0.5 && XH.bat(C, 'muu', C.node)) { dem('chu_bi_bat'); su('chu_bi_bat', null, C, C.node, { nen: hd.id }); } ghi(`${L.ten} khai ra kẻ thuê mình là ${C.ten}.`, node); dem('khai_chu'); } } };
  // không ai thấy kẻ ra tay: người thân / bạn của nạn nhân ngờ kẻ thù cũ nhất của nạn nhân
  NHO.nghiNgo = (T, ca) => { let n = 0; const rec = new Set(), SL = S.su || [];   /* A1/A4: ai gần đây ra tay hại T với động cơ thù / tham / lợi / hơn thua thì đáng ngờ hơn */
    for (let i = SL.length - 1; i >= 0 && TH.idx(SL[i].ngay) >= TH.idx() - 6; i--) { const e = SL[i]; if (e.b === T.id && e.a != null && /^(tra_thu|tham|muu_loi|hieu_thang)$/.test(e.ly || '')) rec.add(e.a); } for (const f of NPCS) { if (n >= 3) break; if (f === T || f.chet || f.vo) continue; const b0 = bd(f, T); if (!b0 || !NHO.than(f, T)) continue;
      // người thân chỉ ngờ kẻ thù của nạn nhân mà CHÍNH HỌ biết (có quan hệ với kẻ đó), không phải kẻ thù nào trong cả thiên hạ
      let top = null, hm = 39; for (const q of NPCS) { if (q === T || q === f || q.chet || q.vo || !bd(f, q)) continue; const b = bd(T, q), c = bd(q, T), h = Math.max(b ? b.h : 0, c ? c.h : 0) + (rec.has(q.id) ? 30 : 0); if (h > hm) { hm = h; top = q; } }
      if (!top) continue; const x = QH.cap(f, top); x.h = cl(x.h + 20, 0, 100); x.a = Math.max(0, x.a - 15); n++; if (ca) (ca.ngo || (ca.ngo = [])).push({ f: f.id, q: top.id }); }
    if (n) { dem('nghi_ngo'); su('nghi_ngo', null, T, T.node, { n }); } else dem('khong_ai_ngo'); };
  // ======== KHU NHỎ + LỊCH SINH HOẠT (xác định, không tung xúc xắc): mỗi nút chia theo các địa điểm của nó; mỗi người có lịch tuần 7 ngày × 3 ca (sáng / chiều / đêm) ========
  const rs = (...k) => RNG.bam(['nholich', ...k].join('|'));
  const KHUC = {}, khuDs = n => KHUC[n] || (KHUC[n] = (() => { const L = (((DATA.dia_diem || {})[n] || {}).dia_diem || []).map(d => String(d.id)); return L.length >= 2 ? L : L.concat(['pho', 'cho']).slice(0, Math.max(2, L.length + 1)); })());
  const NGHE_KHU = { thuong_nhan: /phuong_thi|cho|tran_bao|hac_thi|khach/, y_gia: /y_quan|duoc/, thu_cong: /ren|xuong|tiem/, vo_nhan: /vo_quan|vo_duong|luan_kiem|dau_truong/, giang_ho: /khach|tuu|quan_tro/, son_tac: /quan_tro|hac_thi/, ma_dao: /hac_thi|bang_hac|quan_tro/, sat_thu: /bang_hac|hac_thi|quan_tro/, dao_si: /dao|mieu|quan/, khat_cai: /cho|phuong_thi/, phu_quy: /tran_bao|khach|tuu/ };
  const laQuan = p => p.tp === 'quan_lai' || p.tp === 'quan_nhan', hacNghe = p => !!(CF.nghe[p.tp] && p.tp !== 'vo_nhan');
  const lich = p => { if (p.lich && p.lich.n === p.node) return p.lich.a; const n = p.node, K = khuDs(n), m = K.length, a = [], re = NGHE_KHU[p.tp], pref = []; K.forEach((x, i) => { if (re && re.test(x)) pref.push(i); });
    const nha = Math.floor(rs('nha', p.id, n) * m), lv = Math.floor(rs('lv', p.id, n) * m), tu = Math.floor(rs('tuan', p.id, n) * m);
    for (let s = 0; s < 21; s++) { const ca = s % 3; let k;
      if (laQuan(p)) k = ca === 2 ? 0 : (s + tu) % m;   // tuần tra luân phiên, đêm về nha môn (khu 0)
      else if (ca === 2) k = hacNghe(p) && rs('dem', p.id, s) < 0.45 ? Math.floor(rs('dk', p.id, s) * m) : nha;
      else k = pref.length && rs('lam', p.id, s) < 0.65 ? pref[Math.floor(rs('pf', p.id, s) * pref.length)] : (rs('di', p.id, s) < 0.5 ? lv : Math.floor(rs('dk', p.id, s) * m));
      a.push(k); }
    p.lich = { n, a }; return a; };
  NHO.lich = lich; NHO.khuDs = khuDs;
  // người chứng kiến có hộ thân (ra tay / lên tiếng) cho nạn nhân T không: hộ vệ thuê + quan phủ là chức trách (luật, kết quả rõ); còn lại tự cân nhắc qua CN 'bao_ve' (139 G.12 bước 3):
  // quý nạn nhân / nghĩa vụ người nhà / chính nghĩa theo tính cách ↔ ngại sức kẻ gây án; ghi nhớ trong tháng (hiệu năng: danhGia gọi lặp theo ca)
  let hoMemo = { t: -1, m: new Map() };
  const hoThan = (w, T, q) => { if (T.hv === w.id || laQuan(w)) return 1; const nv = !!NHO.than(w, T); if (!window.CN || !CN.hd.bv_ra_tay) return nv ? 1 : (tg(w, 'chinh_truc', 'hao_hiep', 'dung_cam') >= 0.55 ? 0.7 : 0.2);
    const t = window.TH ? TH.idx() : 0; if (hoMemo.t !== t) hoMemo = { t, m: new Map() }; const kk = w.id + '|' + T.id + '|' + (q ? q.id : ''); let v = hoMemo.m.get(kk); if (v !== undefined) return v;
    const z = S.bond && S.bond[w.id + '>' + T.id], sK = q && window.XH ? XH.sm(q) / Math.max(1e-9, XH.sm(w)) : 1;
    const r = CN.quyet(w, CN.nhu('bao_ve'), { aff: z ? z.a || 0 : 0, than: nv, nv, cn: 1, ngai: CN.G() * 3 * CN.kep(sK, 0, 2) * (w.bt > 0 ? 2 : 1), khoa: 'ht' + T.id });
    v = r.diem > 0 && r.id !== 'bv_binh_yen' ? 1 : 0; hoMemo.m.set(kk, v); return v; };
  const perc = w => 0.25 + 0.5 * tg(w, 'tinh_mat', 'da_nghi') + (laQuan(w) ? 0.2 : 0) + Math.min(0.1, 0.01 * (w.nac || 0));
  const steal = q => 0.3 + 0.5 * (CF.nghe[q.tp] || 0) + Math.min(0.3, 0.03 * (q.nac || 0));
  // đánh giá một ca (s) với cách (an: hóa trang / không): trả { diem, thay[], bao, hong }
  const danhGia = (q, T, s, an) => { const tn = NPCS.filter(p => !p.vo && !p.chet && p !== q && p !== T && p.node === T.node), kT = lich(T)[s], ca = s % 3, mem = tn.filter(p => lich(p)[s] === kT);
    const thay = [], hoc = []; for (const w of mem) { const m = perc(w) + (an ? 0.25 : 0) - steal(q) - (ca === 2 ? 0.2 : 0); if (m > 0) { thay.push(w); if (hoThan(w, T, q) >= 0.5) hoc.push(w); } }
    const hoThanAll = mem.filter(w => hoThan(w, T, q) >= 0.5), tdp = (T.dp || 0) > S.ngay, bao = hoc.length > 0 || tdp, sucNgan = (bao ? hoThanAll : []).reduce((t, w) => t + XH.sm(w), 0) + (tdp ? XH.sm(T) : 0), hong = bao && sucNgan * 0.6 >= XH.sm(q);
    return { s, kT, mem, thay, bao, hong, diem: hong ? 100 : (bao ? 30 : 0) + thay.length * (an ? 3 : 8) + mem.length * 0.5 + (ca === 2 ? -0.3 : 0) }; };
  // ======== phục kích: theo dõi 1 tháng để nắm lịch của đích → quét 21 ca trong tuần → chọn ca + cách (hóa trang / không) ít người thấy nhất; chưa có ca nào tốt thì chờ ========
  NHO.phucKich = (q, T, hd) => {
    if (q.node !== T.node) return { cho: true };
    if (!q.theo || q.theo.tieu !== T.id) { q.theo = { tieu: T.id, ngay: S.ngay }; dem('theo_doi'); return { cho: true }; }
    if (TH.idx() - TH.idx(q.theo.ngay) < 1) return { cho: true };   // theo dõi đủ 1 tháng
    let best = null; for (let s = 0; s < 21; s++) for (const an of [true, false]) { const e = danhGia(q, T, s, an); e.an = an; if (!best || e.diem < best.diem) best = e; }
    const gan = 5 * (tg(q, 'dung_cam', 'tan_bao') - tg(q, 'so_hai', 'nhat_gan'));   // dũng cảm chịu ca xấu hơn
    if (best.diem - gan >= 30 && (hd.cho || 0) < CF.choMax) { hd.cho = (hd.cho || 0) + 1; dem('pk_cho'); return { cho: true }; }
    dem(best.an ? 'pk_an' : 'pk_ngay'); const node = T.node, khu = khuDs(node)[best.kT] || '';
    const quan = best.mem.filter(laQuan); if (quan.length) dem('co_quan_tai_cho');
    if (best.hong) {   // người có mặt hô hoán, đủ sức giữ chân
      hd.lan = (hd.lan || 0) + 1; dem('bi_giu_chan'); dem('ho_hoan'); su('am_sat_giu', q, T, node, { hd: hd.id });
      NHO.moAn({ q, T, node, khu, an: best.an, thay: best.thay, mem: best.mem, chet: false, hoHoan: true, hd, hong: true });
      if (quan.length && XH.bat(q, 'muu', node)) { dem('bi_bat_khi_an'); NHO.khai(q, quan[0], hd.id, true, node); }
      if (hd.lan >= CF.lanMax) { hd.tt = 'bai'; q.hd = null; } return { cho: true }; }
    const vien = window.NHA && NHA.chan && NHA.chan(q, T, node);   // nha_h2.js: ở nhà có hộ viện thì hỏng việc
    if (vien) { hd.lan = (hd.lan || 0) + 1; dem('vien_chan'); ghi(`${vien.ten}, hộ viện nhà ${T.ten}, chặn được kẻ lẻn vào ám sát.`, node); if (XH.bat(q, 'muu', node)) dem('bi_bat_khi_an'); if (hd.lan >= CF.lanMax) { hd.tt = 'bai'; q.hd = null; } return { cho: true }; }
    const biet = !best.an && best.thay.length > 0;
    const r = NHO.gt(q, T, { loai: 'am_sat', mai: true, chet: true, nen: hd.tu ? null : hd.id, node, X: q, lo: biet });
    for (const w of best.thay) if (biet) { const x = QH.cap(w, q); x.h = cl(x.h + 12, 0, 100); }
    NHO.moAn({ q, T, node, khu, an: best.an, thay: best.thay, mem: best.mem, chet: r.chet === T, hoHoan: best.bao, hd, biet });
    if (r.chet === T) dem(biet ? 'ra_tay_lo' : 'ra_tay_kin');
    return { r };
  };
  // ======== HỒ SƠ ÁN + MANH MỐI + ĐIỀU TRA ========
  // manh mối lưu theo tên + giá trị (không hàm: S phải JSON được); điều kiện khớp dựng lúc chạy
  const manhKhop = (m, p) => m.loai === 'dang' ? Math.abs((p.nac || 0) - m.v) <= 1 : m.loai === 'nghe' ? nhom(p) === m.v : m.loai === 'vet' ? p.k === m.v : m.loai === 'doc' ? p.tp === 'doc_su' : false;
  const AN = () => { const d = D(); return d.an || (d.an = { ds: [], n: 0 }); };
  const NHOM = { sat_thu: 'hac', ma_dao: 'hac', giang_ho: 'hac', son_tac: 'hac', hai_tac: 'hac', vo_nhan: 'vo', doc_su: 'doc', quan_lai: 'quan', quan_nhan: 'quan' };
  const nhom = p => NHOM[p.tp] || p.tp;
  NHO.moAn = o => {
    const { q, T, node, an } = o, A = AN(), at = o.mem.map(p => p.id).concat([q.id]), yPhap = NPCS.some(p => !p.vo && !p.chet && p.node === node && p.tp === 'y_gia');
    const manh = [];
    if (o.thay.length) { const gioi = Math.max.apply(null, o.thay.map(w => perc(w))); manh.push({ loai: 'dang', v: q.nac || 0 }); if (gioi > 0.6 || !an) manh.push({ loai: 'nghe', v: nhom(q) }); }
    if (o.chet && yPhap && q.k) manh.push({ loai: 'vet', v: q.k });   // pháp y đọc vết thương → môn phái / lối đánh
    if (o.chet && (vat(q).doc < 1 || true) && q.tp === 'doc_su') manh.push({ loai: 'doc' });
    if (!manh.length && !o.chet && !o.mo) return;   // không ai thấy, nạn nhân sống: không có án
    const ca = { id: ++A.n, ngay: S.ngay, node, khu: o.khu, nan: T.id, sat: q.id, chu: o.hd && o.hd.chu, chet: o.chet, an, biet: !!o.biet, manh, lo: 0, hoHoan: !!o.hoHoan, tien: o.hoHoan ? 0.5 : 0, pool: at.filter(id => id !== T.id && NPCS[id] && !laQuan(NPCS[id])), tt: 'mo', loiIch: false, ky: 0 };
    A.ds.push(ca); dem('mo_an'); su('mo_an', null, T, node, { an: ca.id });
    if (o.biet) { ca.pool = [q.id]; ca.lo = 9; }   // lộ mặt trước nhiều người
  };
  const diemUuTien = ca => { const T = NPCS[ca.nan]; return (T && XH.vital(T) ? 5 : 0) + (ca.chet ? 3 : 0) + (T ? (T.nac || 0) * 0.3 : 0) - (TH.idx() - TH.idx(ca.ngay)) / 3; };
  NHO.dieuTra = () => {
    const A = AN(); A.ds = A.ds.filter(c => c.tt === 'mo' || S.ngay - c.ngay <= 390);   // án đã đóng quá 13 tháng: bỏ (chống phình S)
    const mo = A.ds.filter(c => c.tt === 'mo'); if (!mo.length) return;
    const byNode = {}; mo.forEach(c => (byNode[c.node] = byNode[c.node] || []).push(c));
    for (const node in byNode) {
      const off = NPCS.filter(p => !p.vo && !p.chet && p.node === node && laQuan(p) && (p.giam || 0) <= S.ngay); const cs = byNode[node].sort((a, b) => diemUuTien(b) - diemUuTien(a));
      if (!off.length) { cs.forEach(c => c.ky++); dem('an_khong_quan'); }
      else { const cap = off.map(o => 2 + (o.nac >= 5 ? 1 : 0)); let i = 0;
        for (const c of cs) { while (i < off.length && cap[i] <= 0) i++; if (i >= off.length) { c.ky++; dem('an_bo_lo'); continue; } const o = off[i]; cap[i]--; c.tien += 0.4 + 0.5 * tg(o, 'tinh_mat', 'can_cu', 'chinh_truc') + (c.hoHoan ? 0.1 : 0); dem('phan_vu'); }
      }
      for (const c of cs) { while (c.tien >= 1 && c.tt === 'mo') { c.tien -= 1; const nx = c.manh.find(m => !m.ro); if (nx) { nx.ro = true; c.pool = c.pool.filter(id => NPCS[id] && !NPCS[id].chet && manhKhop(nx, NPCS[id])); dem('manh_moi_' + nx.loai); }
          else if (!c.loiIch) { c.loiIch = true; if (c.chet) NHO.nghiNgo(NPCS[c.nan], c); }   /* chỉ án có người chết (án bắt cóc không đoán mò kẻ thù cũ) */
          if (c.pool.length === 1 && c.sat != null && c.pool[0] === c.sat && c.chet !== undefined) { NHO.truyNa(c); break; } else if (c.pool.length === 0) { c.tt = 'nguoi'; break; } else if (!c.manh.find(m => !m.ro) && c.loiIch) break; }
        if (TH.idx() - TH.idx(c.ngay) > 8 || c.ky > 4) { if (c.tt === 'mo') { c.tt = 'lanh'; dem('an_nguoi_lanh'); } } }
    }
  };
  // đã chỉ ra thủ phạm: truy nã, nơi nào có quan thì bắt
  NHO.truyNa = c => { const q = NPCS[c.sat]; c.tt = 'truy';
    for (const g of (c.ngo || [])) { if (g.q === c.sat) continue; const F = NPCS[g.f], Q = NPCS[g.q]; if (F && Q && !F.chet && !Q.chet) { const x = QH.cap(F, Q); x.h = Math.max(0, x.h - 15); dem('go_nghi_oan'); } } c.ngo = [];   // sự thật lộ: gỡ nửa thù đã đẩy oan
    if (!q || q.chet) return; q.truyNa = c.id; if (window.TNP && TNP.them) TNP.them('truy', q, c.node); dem('xac_dinh_thu_pham'); su('truy_na', null, q, c.node, { an: c.id }); };
  NHO.baoTruyNa = () => { for (const q of NPCS) { if (q.vo || q.chet || q.truyNa == null || (q.giam || 0) > S.ngay) continue; const c = AN().ds.find(z => z.id === q.truyNa); if (!c) { q.truyNa = null; continue; } if (S.ngay - c.ngay > 360) { q.truyNa = null; continue; }
    const off = NPCS.filter(p => !p.vo && !p.chet && p.node === q.node && (laQuan(p) || (p !== q && window.CHH && CHH.co(p, 'hanh_hiep'))) && (p.giam || 0) <= S.ngay && (!window.TNP || !TNP.biet || TNP.biet(p.id, q.id))); if (!off.length) continue; const luc = off.reduce((t, o) => t + XH.sm(o), 0);
    if (luc * 0.6 >= XH.sm(q)) { if (XH.bat(q, 'giet', q.node)) { dem('bat_theo_truy_na'); q.truyNa = null; c.tt = 'xong'; const hd = D().ds.find(h => h.nhan === q.id && h.tieu === c.nan); if (hd) NHO.khai(q, off[0], hd.id, true, q.node); } } else { q.lanh = off[0].id; dem('truy_na_thoat'); } } };
  // ---------- hợp đồng ----------
  const bangNut = loai => { const out = []; for (const n in (DATA.dia_diem || {})) { const k = DATA.dia_diem[n]; if (k && k.dia_diem && NODE[n] && k.dia_diem.some(d => CF.bang[loai].test(String(d.id)))) out.push(n); } return out; };
  let _bang = {}; QUEN.push(() => { Object.keys(KHUC).forEach(k => delete KHUC[k]); hoMemo = { t: -1, m: new Map() }; _bang = {}; });
  const bang = loai => _bang[loai] || (_bang[loai] = bangNut(loai));
  NHO.bang = bang;
  const hop = (a, b) => window.TL && TL.hop ? TL.hop(a, b, CF.hopMax + 2) : (a === b ? 0 : 3);
  const gia = (T, loai) => Math.round(luong(T) * CF.gia * (loai === 'danh' ? CF.giaDanh : 1));
  // chủ gom thù lao từ những gì có: bạc → vật → ơn
  const lapThu = (C, price, cach, u) => { const t = { bac: 0, vat: {}, on: 0 }, V = vat(C), bac = C.bac || 0;
    if (cach === 'tt') { t.on = 1; t.bac = Math.min(Math.round(price * 0.25), Math.max(0, Math.floor(bac * 0.3))); return t; }   // nhờ bạn: chủ yếu nợ ơn
    let con = price;   // người có vật phẩm trả bớt bằng vật (một món, tối đa 45 % giá), phần còn lại bạc; thiếu bạc thì thêm ơn
    for (const k of ['doc', 'bua', 'thuoc']) if ((V[k] || 0) > 0 && CF.vitVat[k] * u <= price * 0.5 && (k !== 'thuoc' || (V[k] || 0) > 1 || rb('lt', C.id) < 0.5)) { t.vat[k] = 1; con -= CF.vitVat[k] * u; break; }
    t.bac = Math.min(Math.max(0, con), Math.max(0, Math.floor(bac * 0.6))); const thieu = con - t.bac; if (thieu > price * 0.15) t.on = 1; return t; };
  const thuGia = (t, u) => t.bac + vatGia(t.vat, u) + (t.on ? 0.8 * u : 0);
  // người nhận cân nhắc
  const diemNhan = (S1, hd) => {
    const C = NPCS[hd.chu], T = NPCS[hd.tieu]; if (!C || !T || S1 === C || S1 === T || S1.chet || S1.vo || S1.bt > 2 || (S1.giam || 0) > S.ngay) return -9;
    if (S1.tp === 'quan_lai' || S1.tp === 'quan_nhan') return -9;
    const mon = bd(S1, C), ot = mon && (mon.n || 0) >= CF.on.tra ? CF.on.nang * mon.n / 100 : 0;   // N10d: mang ơn chủ thì nặng lòng nhận
    const a = bd(S1, T); if (a && a.a >= 45) return -9; if (S1.k && S1.k === T.k && S1.tp !== 'sat_thu') return -9; const c = bd(S1, C); if (c && c.h >= 40) return -9;
    const sS = XH.sm(S1), sT = XH.sm(T), P = window.ATG ? ATG.pNghi(S1, T, { mai: true }) : cl(0.5 + 0.6 * (sS - sT) / (sS + sT) + (hd.loai === 'am_sat' ? 0.1 : 0.15), 0.05, 0.95);
    const lg = Math.max(1, luong(S1)), val = (hd.thu.bac + vatGia(hd.thu.vat, hd.u) + (hd.thu.on ? 0.8 * hd.u : 0)) / lg;
    const luat = CF.luat[hd.loai] * (XH.coQuan(T.node) ? 1 : 0.4);
    const ng = (window.NKH && NKH.nhuCau(S1).ngheo) || 0;   // A6: túng thì nhận việc dễ hơn
    const va = window.TNP && TNP.muc ? TNP.muc(S1, C, 'vong_an') / 30 : 0;
    return ot - va + 0.45 * val + 0.7 * ng + (CF.nghe[S1.tp] || 0) + 0.8 * tg(S1, 'tham', 'co_hoi', 'ta_ac') - 0.9 * tg(S1, 'trong_nghia', 'nhan_tu', 'chinh_truc') - (1 - P) * 0.9 - luat * 0.5 - 0.35;
  };
  NHO.diemNhan = diemNhan;
  // chủ cân nhắc: tự làm / nhờ trực tiếp / trả phí / treo bảng
  NHO.dat = (C, T, loai, ctx) => {
    if (!CF.bat) return null; ctx = ctx || {};
    const sC = XH.sm(C), sT = XH.sm(T), price = gia(T, loai), cands = [];
    const co = (nhan, cach) => { const thu = lapThu(C, price, cach, luong(T)); return { cach, nhan, thu }; };
    // tự làm
    // (U1+) tự tay: không tốn thù lao, đi tới nơi đích nếu khác nút; rủi ro pháp luật nhẹ hơn thuê (thuê còn lộ chủ); người nóng / hiếu thắng / ta ác thích tự tay, nhất là báo thù
    if (C.node === T.node || hop(C.node, T.node) <= CF.hopMax) cands.push({ cach: 'tu', score: (window.ATG ? ATG.pNghi(C, T, { mai: loai === 'am_sat' }) : cl(0.5 + 0.7 * (sC - sT) / (sC + sT), 0.05, 0.95)) * 1.0 - (loai === 'am_sat' ? 0.3 : 0.15) * (XH.coQuan(T.node) ? 1 : 0.4) - 0.1 - 0.1 * hop(C.node, T.node) / 3 + 0.3 * tg(C, 'ta_ac', 'tan_bao', 'dung_cam', 'hieu_thang') + (ctx.ly === 'bao_thu' ? 0.15 : 0) });
    // trực tiếp (bạn bè / đồng minh) và trả phí (có nghề)
    let nbd = 0;
    for (const q of NPCS) { if (q === C || q === T || q.chet || q.vo || nbd > 60) continue; const o = bd(C, q), thân = o && NHO.than(C, q), nghe = CF.nghe[q.tp] && tg(q, 'tham', 'co_hoi', 'ta_ac') >= 0.3, biet = (o && o.f > 0) || hop(C.node, q.node) <= 1;
      if (!(thân || (nghe && biet)) || hop(C.node, q.node) > CF.hopMax) continue; nbd++;
      const cach = thân ? 'tt' : 'phi', c = co(q, cach), hd0 = { chu: C.id, tieu: T.id, loai, thu: c.thu, u: luong(T) }, d = diemNhan(q, hd0); if (d < CF.nhanNg - 0.15) continue;
      const sQ = XH.sm(q), P = window.ATG ? ATG.pNghi(q, T, { mai: true }) : cl(0.5 + 0.6 * (sQ - sT) / (sQ + sT) + 0.1, 0.05, 0.95), pn = cl(0.5 + d, 0.1, 0.95);
      cands.push({ cach, nhan: q, thu: c.thu, score: P * pn * 1.0 - thuGia(c.thu, luong(T)) / Math.max(100, (C.bac || 0)) * 0.6 - 0.15 * hop(C.node, q.node) / 3 - 0.15 }); }
    // treo bảng
    const bs = bang(loai).filter(n => hop(C.node, n) <= CF.hopMax).sort((a, b) => hop(C.node, a) - hop(C.node, b));
    if (bs.length) { const thu = lapThu(C, Math.round(price * 1.15), 'bang', luong(T)); cands.push({ cach: 'bang', bang: bs[0], thu, score: 0.5 * 0.6 - thuGia(thu, luong(T)) / Math.max(100, (C.bac || 0)) * 0.6 - 0.2 }); }
    cands.sort((a, b) => b.score - a.score); const top = cands[0]; if (!top || top.score < 0.05) { dem('khong_nho'); return null; }
    if (top.cach === 'tu') { dem('tu_lam'); return { cach: 'tu' }; }
    const hd = { id: ++D().n, loai, chu: C.id, tieu: T.id, cach: top.cach, bang: top.bang || null, thu: top.thu, ngay0: S.ngay, han: S.ngay + SU.MO(CF.han), nhan: null, tt: 'mo', gui: 0, ly: ctx.ly || null, u: luong(T) };
    if (top.cach === 'tt' || top.cach === 'phi') { if (!nhanLoi(hd, top.nhan)) { dem('tu_choi_' + top.cach); if (window.SU) SU.ghi('nho_tu_choi', C, top.nhan, C.node, { loai }); vongAn(top.nhan, C); return null; } }
    D().ds.push(hd); dem('dat_' + top.cach); su('nho_' + top.cach, C, T, C.node, { hd: hd.id, loai, thu: Math.round(thuGia(hd.thu, hd.u)) });
    if (top.cach === 'bang') ghi(`${C.ten} treo thưởng ${loai === 'am_sat' ? 'lấy mạng' : 'dằn mặt'} ở ${NODE[hd.bang].ten}.`, hd.bang);
    return hd;
  };
  // hoàn nửa cọc: CHUYỂN từ người nhận về chủ (không sinh bạc); người nhận chết / chủ chết thì không hoàn
  const hoanCoc = (hd, C, q) => { if (!hd.gui || !C || C.chet || !q || q.chet) return; const x = Math.min(Math.round(hd.gui * 0.5), Math.max(0, q.bac || 0)); q.bac = (q.bac || 0) - x; C.bac = (C.bac || 0) + x; if (x > 0) dem('hoan_coc'); };
  const nhanLoi = (hd, q) => { const d = diemNhan(q, hd); if (d < CF.nhanNg) return false; hd.nhan = q.id; hd.tt = 'nhan'; hd.gui = Math.round(hd.thu.bac * CF.coc); const C = NPCS[hd.chu]; C.bac = (C.bac || 0) - hd.gui; q.bac = (q.bac || 0) + hd.gui; q.hd = hd.id; dem('nhan'); su('nho_nhan', q, C, q.node, { hd: hd.id }); return true; };
  // N10d: mang ơn mà từ chối → ân nhân bớt thân; có người khác ở đó thì mang tiếng vong ân
  const vongAn = (q, C) => { const o = bd(q, C); if (!o || (o.n || 0) < CF.on.tra) return; const x = QH.cap(C, q); x.a = cl(x.a - CF.on.giam, 0, 100); dem('vong_an');
    if (NPCS.some(z => z !== q && z !== C && !z.chet && !z.vo && z.node === C.node)) { if (window.TNP && TNP.tieng) TNP.tieng(q, 'vong_an', C.node); if (window.SU) SU.ghi('vong_an', q, C, C.node, {}); } };
  // thanh toán khi xong
  const traThu = (hd, S1) => { { const o = NPCS[hd.chu] && bd(S1, NPCS[hd.chu]); if (o && (o.n || 0) >= CF.on.tra) { o.n = 0; dem('tra_on'); } }   // N10d: đã trả
    const C = NPCS[hd.chu]; if (!C || C.chet) { dem('chu_chet'); return; } const V = vat(C), VS = vat(S1), can = hd.thu.bac - hd.gui, co = Math.max(0, Math.min(can, C.bac || 0)); C.bac -= co; S1.bac = (S1.bac || 0) + co; let thieu = can - co;
    for (const k in hd.thu.vat) { const n = Math.min(hd.thu.vat[k], V[k] || 0); V[k] -= n; VS[k] = (VS[k] || 0) + n; }
    if (hd.thu.on) NHO.on(S1, C, 15, 'nho_tra');   // ghi ơn: người nhận coi chủ như người cho nhờ lại
    if (thieu > can * 0.2) { const q = QH.cap(S1, C); q.h = cl(q.h + 35, 0, 100); dem('no_thu_lao'); su('no_thu_lao', S1, C, S1.node, { hd: hd.id }); } else dem('tra_du');
    S1.hd = null; };
  // ---------- mỗi tháng ----------
  // ---------- N10a: ơn (o.n) — một chiều, phai riêng chậm, không mất theo hảo cảm; mọi chỗ "ghi ơn" đi qua đây ----------
  CF.on = { phai: 0.5, than: 20, tra: 10, nang: 1.5, giam: 10 };   // phai 0,5/tháng (ơn 15 → ~30 tháng); n ≥ than thì coi như người thân
  NHO.on = (nhan, an, muc, ly) => { if (!nhan || !an || nhan === an || nhan.chet || nhan.vo) return; const q = QH.cap(nhan, an); q.a = cl(q.a + muc, 0, 100); q.n = cl((q.n || 0) + muc, 0, 100); dem('on_' + (ly || 'khac')); };
  // ---------- N10b: sổ thầy trò S.thay[trò] = { thay, ngay } (thầy ≤ 3 trò; thay REL 'thay_tro' gieo tĩnh làm nguồn thật) ----------
  const thayDs = () => S.thay || (S.thay = (() => { const m = {}; if (typeof REL === 'undefined') return m; for (const k of Object.keys(REL)) { if (REL[k] !== 'thay_tro') continue; const [a, b] = k.split('|').map(Number), X = NPCS[a], Y = NPCS[b]; if (!X || !Y) continue;
      const th = (X.nac || 0) !== (Y.nac || 0) ? ((X.nac || 0) > (Y.nac || 0) ? X : Y) : (X.id < Y.id ? X : Y), tr = th === X ? Y : X; if (m[tr.id] == null && Object.values(m).filter(z => z.thay === th.id).length < 3) m[tr.id] = { thay: th.id, ngay: S.ngay }; } return m; })());
  NHO.thayCua = p => { const z = thayDs()[p.id]; return z ? NPCS[z.thay] : null; };
  NHO.troCua = p => { const o = []; const m = thayDs(); for (const id in m) if (m[id].thay === p.id && NPCS[id] && !NPCS[id].chet) o.push(NPCS[id]); return o; };
  // người thân thật của T (dùng cho chuộc / báo thù / nghi ngờ): thầy-trò, hoặc ơn lớn, hoặc hảo cảm cao & ít thù (ngưỡng a tạm giữ tới khi có gia phả)
  NHO.than = (f, T) => { const z = thayDs(); if ((z[f.id] && z[f.id].thay === T.id) || (z[T.id] && z[T.id].thay === f.id)) return true; const b = bd(f, T); return !!b && ((b.n || 0) >= CF.on.than || (b.a >= 50 && b.h < 30)); };
  // ---------- U1: một cổng ám sát duy nhất. T.nham = { chu, han, hd?, tu? }: mỗi đích chỉ bị MỘT mưu ám sát cùng lúc (XH.muu / HQ.bao / BTH đều đi qua NHO.amSat) ----------
  const nhamCon = T => { const z = T.nham; if (!z) return false; const C = NPCS[z.chu]; if (T.chet || !C || C.chet || S.ngay > z.han) { T.nham = null; return false; } return true; };
  NHO.nham = T => nhamCon(T) ? T.nham : null;
  NHO.amSat = (X, Y, ly) => {
    if (!CF.bat || !X || !Y || X === Y || X.chet || Y.chet || Y.vo || X.vo) return null;
    if (nhamCon(Y)) { dem('nham_trung'); return null; }
    if ((X.giam || 0) > S.ngay) return null;
    const hd = NHO.dat(X, Y, 'am_sat', { ly: ly || 'tra_thu' }); if (!hd) return null;
    if (window.SU) SU.ghi('hq_am_sat', X, Y, Y.node, { cach: hd.cach });
    if (hd.cach === 'tu') { X.tu = { tieu: Y.id, han: S.ngay + SU.MO(3), id: 'tu' + X.id + '_' + S.ngay, tu: true, lan: 0, cho: 0, chu: X.id }; Y.nham = { chu: X.id, han: X.tu.han, tu: true }; return X.tu; }
    Y.nham = { chu: X.id, han: S.ngay + SU.MO(CF.han + 1), hd: hd.id }; return hd;
  };
  // tự ra tay (cach 'tu'): mỗi tháng theo dõi / chờ ca / ra tay; xong (đích chết, hụt, hết hạn) thì dọn cổng
  const tuTick = () => { for (const X of NPCS) { const z = X.tu; if (!z) continue; const Y = NPCS[z.tieu];
      if (X.chet || !Y || Y.chet || S.ngay > z.han || (z.tt === 'bai')) { X.tu = null; if (Y && Y.nham && Y.nham.chu === X.id) Y.nham = null; continue; }
      if ((X.giam || 0) > S.ngay || (X.bt || 0) > 3 || X.nang || X.node !== Y.node) continue;
      const pk = NHO.phucKich(X, Y, z); if (pk.cho) continue;
      X.tu = null; if (Y.nham && Y.nham.chu === X.id) Y.nham = null; dem(Y.chet ? 'tu_xong' : 'tu_hut'); } };
  NHO.thang = () => {
    NHO.dieuTra(); NHO.baoTruyNa(); tuTick();
    for (const Y of NPCS) if (Y.nham && Y.nham.hd) { const h = D().ds.find(z => z.id === Y.nham.hd); if (!h || (h.tt !== 'mo' && h.tt !== 'nhan')) Y.nham = null; }
    { const z = thayDs(); for (const id in z) { const T = NPCS[id], H = NPCS[z[id].thay]; if (!T || T.chet || !H || H.chet) { dem(H && H.chet ? 'thay_chet' : 'tro_chet'); delete z[id]; } }
      const B = S.bond || {}; for (const k in B) { const o = B[k]; if (o.n > 0) { o.n = Math.max(0, o.n - CF.on.phai); if (!o.n) delete o.n; } } }
    const d = D(), ds = d.ds; if (!ds.length) return;
    for (const hd of ds) {
      if (hd.tt === 'xong' || hd.tt === 'het' || hd.tt === 'bai') continue;
      const C = NPCS[hd.chu], T = NPCS[hd.tieu];
      if (!T || T.chet) { hd.tt = 'het'; const q0 = NPCS[hd.nhan]; if (q0) q0.hd = null; hoanCoc(hd, C, q0); continue; }   // đích chết do người khác: hợp đồng vô hiệu, hoàn nửa cọc như hết hạn
      if (S.ngay > hd.han) { hd.tt = 'het'; dem('het_han'); const q = NPCS[hd.nhan]; if (q) q.hd = null; hoanCoc(hd, C, q); continue; }
      if (hd.tt === 'mo') {   // treo bảng: ai đang ở nút có bảng, đủ điều kiện, xét nhận
        let best = null, bd0 = 0; for (const q of NPCS) { if (q.chet || q.vo || q.hd != null || q.node !== hd.bang) continue; const dm = diemNhan(q, hd); if (dm >= CF.nhanNg && dm > bd0) { bd0 = dm; best = q; } }
        if (best) nhanLoi(hd, best); continue; }
      if (hd.tt === 'nhan') {
        const q = NPCS[hd.nhan]; if (!q || q.chet) { hd.tt = 'bai'; continue; }
        if ((q.giam || 0) > S.ngay) continue; if (q.node !== T.node) continue;   // chưa tới nơi (DCH đang dẫn đi)
        let r;
        if (hd.loai === 'am_sat') { const pk = NHO.phucKich(q, T, hd); if (pk.cho) continue; r = pk.r; }
        else { const noticed = rb('tm', hd.id) < 0.25 * tg(T, 'tinh_mat', 'da_nghi', 'so_hai'); r = NHO.gt(q, T, { loai: hd.loai, mai: !noticed, chet: false, nen: hd.id, node: T.node, X: q, lo: true }); }
        dem('giao_tranh'); const C2 = NPCS[hd.chu];
        const xong = hd.loai === 'am_sat' ? !!T.chet : (!!r.thang && r.thang === q) ;
        if (hd.loai !== 'am_sat' && r.thang === q) { dem('danh_mo_an'); NHO.moAn({ q, T, node: T.node, khu: '', an: false, thay: [], mem: [q], chet: false, mo: true, biet: true }); }   // A4: hợp đồng đánh có án (đích biết mặt kẻ đánh, không biết chủ)
        if (xong) { hd.tt = 'xong'; traThu(hd, q); dem('xong_' + hd.loai); su('nho_xong', q, T, T.node, { hd: hd.id }); }
        else if (q.chet) { hd.tt = 'bai'; dem('sat_thu_chet'); }
        else if (r.chay === q || r.thua === q || r.hoa) { hd.tt = 'mo'; hd.nhan = null; q.hd = null; if (hd.cach === 'bang') hd.tt = 'mo'; else { hd.tt = 'bai'; } dem('that_bai'); if (T && C && !r.khai) { /* đích chưa biết chủ */ } }
      }
    }
    // dọn
    if (ds.length > 300) d.ds = ds.filter(h => h.tt === 'mo' || h.tt === 'nhan').concat(ds.filter(h => h.tt !== 'mo' && h.tt !== 'nhan').slice(-100));
  };
  // người rảnh tìm việc ở bảng: DCH hỏi
  NHO.timViec = p => { if (p.hd != null || p.chet || p.vo) return null; const ng = (window.NKH && NKH.nhuCau(p).ngheo) || 0; if (ng < 0.6 && (!CF.nghe[p.tp] || tg(p, 'tham', 'co_hoi', 'ta_ac') < 0.3)) return null;   /* A6: túng nặng thì ai cũng đi xem bảng */ let best = null; for (const hd of D().ds) { if (hd.tt !== 'mo' || !hd.bang) continue; if (diemNhan(p, hd) < CF.nhanNg) continue; const h = hop(p.node, hd.bang); if (h <= CF.hopMax && (!best || h < best.h)) best = { den: hd.bang, h }; } return best ? best.den : null; };
  NHO.perc = perc; NHO.steal = steal; NHO.hoThan = hoThan; NHO.danhGia = danhGia; NHO.tg = tg; NHO.bd = bd; NHO.hop = hop; NHO.luong = luong;
  NHO.muc = p => { if (p.tu) { const Y = NPCS[p.tu.tieu]; return Y && !Y.chet ? Y : null; } if (p.hd == null) return null; const hd = D().ds.find(z => z.id === p.hd); if (!hd || hd.tt !== 'nhan' || hd.nhan !== p.id) { p.hd = null; return null; } const T = NPCS[hd.tieu]; return T && !T.chet ? T : null; };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.nho) { tk.nho = t; NHO.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
