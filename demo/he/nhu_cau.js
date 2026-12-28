/* NKH — NPC dùng TINH LỰC: nhu cầu → tag → KẾ HOẠCH THÁNG chạy theo đồng hồ tinh lực của người chơi (the_gioi/104, duyệt 2026-12-03).
   - Đầu tháng mỗi NPC (không phải người buôn `vo`, còn sống) tính mức cấp thiết u của các nhu cầu (ngheo, yeu, thieu_cong_phap, tho_gia, gan_ket
     + bi_thuong có sẵn) → trọng số tag w = wGoc × u (đi qua NHQ.wThem → CHON.chon như cũ) → chọn việc tới khi hết 24 giờ tinh lực (mỗi việc có `gio`).
   - Kế hoạch = dải [t0, t1] trong 0..24. Người chơi tiêu tinh lực (S.gio suy ra) tới đâu thì các đoạn tới đó được ÁP (NHQ.ap: tu vi, bạc, chữa thương…) và
     p.node / p.hanh đổi theo. Kết quả ngẫu nhiên tung LÚC ĐOẠN KẾT THÚC (hạt theo NPC + tháng + phiên bản kế hoạch + hatLech của mô phỏng).
   - LẬP LẠI kế hoạch từ thời điểm hiện tại khi tình huống đổi do ngoài kế hoạch (người chơi đánh / cứu / dời NPC, sự kiện làm bị thương, chết…):
     so khớp nút, trạng thái thương, mức nghèo với lúc lập.
   - Chống "ngáo": chỉ chọn việc làm được; bị thương mà không có y quán → đi tới y quán gần nhất; nhu cầu cứng át (boi); nhớ tháng trước (giảm lặp một việc);
     thân phận ít rời nơi làm (CHON.boiNpc có sẵn).
   Số TẠM ở NKH.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TH || !window.NHQ || !window.CHON || !window.RNG) return;
  const NKH = window.NKH = {};
  const CF = NKH.CF = {
    gio: { ...DM.gioNpc(), lam_viec: 4, di_cho: 3, tuan_tra: 4, tham_ngo: 4, tham_hiem: 8, tranh_doat: 4, den_bi_canh: 8 },
    gioMac: 3,
    khoiGio: 4,          // khối chuẩn (giờ): áp lực tag tăng theo thời gian trôi (giờ / khoiGio mỗi lần chọn) và giảm theo thời lượng việc (giờ / khoiGio); tạm
    heLuong: 4,          // bạc mỗi giờ tinh lực = lương việc × 5 (120 lương / tháng nếu làm cả tháng — như 120 việc cũ)
    heCoDuyen: 5,        // xác suất cơ duyên mỗi giờ tinh lực = × 5 (như 120 việc cũ / 24 giờ)
    w: { ngheo: 3, yeu: 2, thieu_cong_phap: 2.5, tho_gia: 2, gan_ket: 1.5 },
    ngheoGio: 12,        // nghèo: bạc < 2 × (lương × heLuong × ngheoGio) → u = 1 − bạc / ngưỡng
    yeuBac: 3,           // yếu: kém người mạnh nhất cùng nút `yeuBac` nấc → u = 1
    thoNguong: 0.7, nam: 360,
    uDoiKn: 0.5, uTam: 1.5, hopYQuan: 3, diLaiXs: 0.5, nhoThang: 0.6, tranPhan: 12
  };
  // công thức thêm cho tag nhu cầu mới (dữ liệu gốc hanh_dong.json chưa có; số tạm — khi chốt thì chuyển vào JSON)
  const KHOI = {}; Object.keys(CF.gio).forEach(a => KHOI[a] = CF.gio[a] / CF.khoiGio); CHON.HD.forEach(h => { if (KHOI[h.id] == null) KHOI[h.id] = CF.gioMac / CF.khoiGio; });   // khối của từng việc (việc không có trong bảng giờ: gioMac)
  const P = (a, t, v) => { (CHON.CT[a] = CHON.CT[a] || {})[t] = v; };
  P('lam_viec', 'ngheo', 1); P('di_cho', 'ngheo', 0.5); P('tuan_tra', 'ngheo', 0.5);
  P('tu_luyen', 'yeu', 1); P('hoc_vo', 'yeu', 1); P('tham_ngo', 'yeu', 0.5); P('tham_ngo', 'thieu_cong_phap', 1);
  P('tu_luyen', 'tho_gia', 0.5); P('tham_ngo', 'tho_gia', 0.5); P('giao_du', 'gan_ket', 1);

  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = () => TH.CF.gioThang;
  const coYQuan = node => DM.coNoi(node, 'chua_thuong');
  const dsLan = node => Object.keys(ADJ[node] || {});
  // đường ngắn nhất (≤ hop) tới nút thoả điều kiện: trả mảng nút kế tiếp
  const duong = (node, ok, hop) => {
    if (ok(node)) return [];
    const trc = { [node]: null }; let tang = [node];
    for (let h = 0; h < hop; h++) {
      const kt = [];
      for (const u of tang) for (const v of dsLan(u)) { if (v in trc || !NODE[v]) continue; trc[v] = u; if (ok(v)) { const d = []; for (let x = v; x !== node; x = trc[x]) d.unshift(x); return d; } kt.push(v); }
      tang = kt;
    }
    return null;
  };
  const sao = x => JSON.parse(JSON.stringify(x));
  const idx = () => TH.idx();
  const kmGio = () => TH.CF.kmGio;
  const gioDi1 = (p, a, b) => Math.max(0.5, window.DG && ADJ[a] && ADJ[a][b] ? DG.gio(p, a, b) : (ADJ[a] && ADJ[a][b] || 40) / kmGio());   // W3a: thuỷ nhanh, đèo chậm (duong.js)

  // ---------- nhu cầu ----------
  const nodeMax = {};
  const ban = {};
  const dungNodeMax = () => {
    if (window.NHQ && NHQ.lapThay) NHQ.lapThay();
    Object.keys(nodeMax).forEach(k => delete nodeMax[k]); Object.keys(ban).forEach(k => delete ban[k]);
    NPCS.forEach(p => { if (p.vo || p.chet) return; if (!(nodeMax[p.node] >= p.nac)) nodeMax[p.node] = p.nac; });
    if (typeof REL !== 'undefined') Object.keys(REL).forEach(k => { if (['ban', 'thay_tro', 'ket_nghia', 'dong_lieu'].includes(REL[k])) k.split('|').forEach(i => { ban[i] = (ban[i] || 0) + 1; }); });
    S.nkhB = { t: TH.idx(), nm: Object.assign({}, nodeMax), ban: Object.assign({}, ban) }; nbS = S.nkhB;   // lưu theo ván: lập lại kế hoạch giữa tháng / sau nạp / sau khôi phục phải dùng đúng bảng đầu tháng (trước đây là biến module không lưu → lệch)
  };
  let nbS = null;
  const taiNB = () => {
    const b = S.nkhB; if (!b || b.t !== TH.idx()) return dungNodeMax();
    if (nbS === b) return; nbS = b;
    Object.keys(nodeMax).forEach(k => delete nodeMax[k]); Object.keys(ban).forEach(k => delete ban[k]); Object.assign(nodeMax, b.nm); Object.assign(ban, b.ban);
  };
  NKH.nhuCau = p => {
    taiNB();
    const u = {};
    const ref = NHQ.luong(p) * CF.heLuong * CF.ngheoGio, bac = p.bac == null ? NHQ.luong(p) * 20 : p.bac;
    u.ngheo = cl(1 - bac / (2 * ref), 0, 1); if (window.KB && KB.canTien) u.ngheo = Math.max(u.ngheo, KB.canTien(p));   // đang để dành mua thứ cần thì vẫn «thiếu tiền»
    u.yeu = cl(((nodeMax[p.node] || p.nac) - p.nac) / CF.yeuBac, 0, 1);
    if (p.kn && window.KN) { const tgt = Math.min(NHQ.CF.knToiDa, 1 + Math.floor(p.nac / 3)), c = Object.keys(p.kn).length; u.thieu_cong_phap = c < tgt ? (tgt - c) / tgt : 0; const t = p.hoc ? null : NHQ.timHoc(p); p.doiKn = t && t.bo ? 1 : 0; if (p.doiKn) u.thieu_cong_phap = Math.max(u.thieu_cong_phap, CF.uDoiKn);
      const l = NHQ.loiTam && NHQ.loiTam(p, t); if (l != null) u.thieu_cong_phap = l > 0 ? Math.max(u.thieu_cong_phap, CF.uTam * l) : 0; }   // tâm pháp: hời thì đi học, không thì để dành tu
    if (p.sinh != null && window.VD && VD.tho) { const f = (S.ngay - p.sinh) / CF.nam / VD.tho(p); u.tho_gia = cl((f - CF.thoNguong) / (1 - CF.thoNguong), 0, 1); }
    u.gan_ket = (ban[p.id] || 0) < 1 ? 0.6 : 0;
    return u;
  };
  NKH.wNhuCau = p => { const u = NKH.nhuCau(p), w = {}; for (const t in u) if (u[t] > 0.05) w[t] = CF.w[t] * u[t]; return { u, w }; };
  const w0 = NHQ.wThem;
  NHQ.wThem = p => { const b = w0(p), e = p.kh && p.kh.ex; const w = e ? Object.assign({}, e, b) : b; return window.XH && XH.wGanh ? XH.wGanh(p, w) : w; };   // + ganh đua: tập chăm hơn

  // ---------- kế hoạch ----------
  // số riêng của lần mô phỏng (hatLech) chỉ chen vào khi bản sao đã lệch, theo đúng tỉ lệ lech như rK: tháng đầu của mô phỏng khớp ván thật
  const lechCua = (...k) => RNG.lech > 0 && RNG.bam([window.NPC_SEED || 1, 'nkh_lech', ...k].join('|')) < RNG.lech ? RNG.hatLech || 0 : 0;
  const luong = (p, rec) => { const kh = p.kh, h = RNG.mo(2166136261, [window.NPC_SEED || 1, 'nkh', p.id, kh.th, kh.v, lechCua(p.id, kh.th, kh.v), rec, ''].join('|')); return () => RNG.ket(RNG.mo(h, '' + kh.n++)); };
  const withNode = (p, node, f) => { const o = p.node; p.node = node; try { return f(); } finally { p.node = o; } };
  // chữ ký tình huống của NPC (rẻ: gọi mỗi lần đồng hồ nhích): đổi → lập lại kế hoạch. B2: thêm bị giam, bậc hảo cảm / thù với người chơi (25 điểm/bậc), việc nhờ người chơi nhận
  const sig = p => (p.bt > 0 ? 1 : 0) + '|' + ((p.bac || 0) < NHQ.luong(p) * CF.heLuong * CF.ngheoGio * 1.6 ? 1 : 0) + '|' + ((p.giam || 0) > S.ngay ? 1 : 0) + '|' + Math.floor((p.hc || 0) / 25) + '|' + Math.floor((p.th || 0) / 25) + '|' + (S.nhotoi && S.nhotoi.length ? S.nhotoi.filter(v => v.npc === p.id).length : 0);
  NKH.lap = (p, t0) => {
    const cu = p.kh;
    if (t0 && cu && cu.th === idx()) { const s0 = cu.seg[cu.i]; if (s0 && s0[0] !== 'di_lai' && s0[3] < t0 - 1e-9) { const L = p.lg && p.lg.th === cu.th ? p.lg : (p.lg = { th: cu.th, s: [] }); L.s.push([s0[1], s0[3], +t0.toFixed(2), s0[0]]); } }   // phần đoạn đang dở bị cắt khi lập lại (sổ chỗ)
    const no = !t0 && p.noGio ? Math.min(p.noGio, G() * 0.25) : 0, G24 = G() - no; if (!t0) delete p.noGio;   // giờ đã tốn cho tỉ thí tháng trước
    /* lập lại giữa tháng (đổi ngoài kế hoạch): trả trạng thái chuyến đi về đầu tháng rồi lập lại, để lần lập không ghi đè / huỷ chuyến (L5) */
    if (cu && cu.th === idx() && cu.dv) { p.di = cu.dv.di ? Object.assign({}, cu.dv.di) : null; p.diXet = cu.dv.dx; p.lanh = cu.dv.lanh; }
    const dv = cu && cu.th === idx() && cu.dv ? cu.dv : { di: p.di ? Object.assign({}, p.di) : null, dx: p.diXet, lanh: p.lanh };
    const kh = p.kh = { th: idx(), v: cu && cu.th === idx() ? cu.v + 1 : 0, n: 0, i: 0, seg: [], ex: null, sig: '', dv };
    const nc = NKH.wNhuCau(p); kh.ex = nc.w; kh.sig = sig(p);
    if (!p.x) p.x = {};
    const NHG = {}, gioDi = (a, b) => { const k = a + '>' + b; return NHG[k] != null ? NHG[k] : (NHG[k] = gioDi1(p, a, b)); };   // 4.4b: theo tốc độ của chính người này
    const r = luong(p, 'lap' + t0), node0 = p.node; let t = t0, node = p.node, so = 0;
    let hn = NKH.hen ? NKH.hen(p, t0 || 0) : null;   // hẹn nhau với người thân (he/yeu_doi.js): đoạn chung cố định giờ + nút
    const hao = NKH.hao ? NKH.hao(p) : 1;   // hầu / tuỳ tùng đỡ việc: mỗi việc tốn ít giờ hơn (nha_h2.js); trục tháng vẫn 24 giờ cho mọi người
    const them = (a, gio, to) => { gio *= hao; if (hn && !to && t < hn.t0) { const T = hn.t0 - (node === hn.nd ? 0 : gioDi(node, hn.nd)); if (t + gio > T && T > t + 0.05) gio = T - t; } const t1 = Math.min(G24, t + gio); const s = [a, node, to || node, +t.toFixed(2), +t1.toFixed(2)]; if (to && window.TGO && TGO.tatCua(p, node, to)) s.push(null, 1); kh.seg.push(s); t = t1;   // [6] = 1 (4.5): chặng này đi lối tắt
      if (to) node = to; so++; };
    const ls = p.ls || {};
    const NHO_LC = new Map(); let tK = null;
    while (t < G24 - 0.5 && so < CF.tranPhan) {
      // nhu cầu cứng: bị thương mà chỗ này không có y quán → tới y quán gần nhất (nếu đủ bạc), không thì nghỉ
      if (p.bt > 0 && !coYQuan(node)) {
        const d = (p.bac || 0) >= NHQ.giaChua(p) ? duong(node, coYQuan, CF.hopYQuan) : null;
        if (d && d.length) { them('di_lai', gioDi(node, d[0]), d[0]); continue; }
        if (!d) { them('nghi', CF.gio.nghi); continue; }
      }
      if (hn) {
        const T = hn.t0 - (node === hn.nd ? 0 : gioDi(node, hn.nd));
        if (t >= T - 0.05) {
          const dd0 = hn.cho ? Math.min(hn.t1 - hn.t0, G24 - t) : hn.t1 - hn.t0;   // hn.cho: chờ người chơi tại nút (he/hen_nc.js) — tới lúc nào cũng được, chờ theo từng khúc 3 giờ
          if (hn.cho ? dd0 < 1 : (t > hn.t0 + 0.5 || t + dd0 > G24)) hn = null;
          else if (node !== hn.nd) { them('di_lai', gioDi(node, hn.nd), hn.nd); continue; }
          else if (hn.cho) { for (let c = 0; c < dd0 - 1e-6; c += 3) { const e = Math.min(3, dd0 - c); kh.seg.push([hn.act, node, node, +t.toFixed(2), +(t + e).toFixed(2), hn.id]); t += e; so++; } hn = null; continue; }
          else { if (hn.t0 > t + 1e-6) them('nghi', (hn.t0 - t) / hao); const dd = dd0; kh.seg.push([hn.act, node, node, +t.toFixed(2), +(t + dd).toFixed(2), hn.id]); t += dd; so++; hn = null; continue; }
        }
      }
      const hop = NKH.dich ? NKH.dich(p, node, r, nc) : null;   // N2: đang đi chuyến có đích → bước tiếp
      if (hop && hn && t + gioDi(node, hop) + gioDi(hop, hn.nd) > hn.t0 + 0.3) hn = null;   // chuyến đi dài: bỏ hẹn
      if (hop) { them('di_lai', gioDi(node, hop), hop); continue; }
      // danh sách việc, bối cảnh, trọng số chỉ đổi theo chỗ đứng và pha chuyến đi → dựng một lần cho mỗi (chỗ, pha) trong một lần lập
      const kc = p.di ? node + '|' + p.di.pha + '|' + p.di.ly : node;
      let c = NHO_LC.get(kc);
      if (!c) NHO_LC.set(kc, c = withNode(p, node, () => {
        const ds = CHON.dsNpc(p).concat(NHQ.dsThem(p)), boi = Object.assign({}, CHON.boiNpc(p));
        const bd = NKH.boiDi && NKH.boiDi(p); if (bd) for (const x in bd) boi[x] = (boi[x] == null ? 1 : boi[x]) * bd[x];
        ds.forEach(x => { if (x === 'chua_thuong' || x === 'nghi') return; const s = ls[x] || 0; if (s > 0) boi[x] = (boi[x] == null ? 1 : boi[x]) * Math.max(CF.nhoThang, 1 - 0.6 * s); });
        if (nc.w.ngheo > 1.5) boi.lam_viec = (boi.lam_viec == null ? 1 : boi.lam_viec) * (1 + nc.w.ngheo / 3);
        const w = CHON.wCua(p.tag_w, Object.assign(CHON.chucTrach(p) ? { chuc_trach: CHON.CF.chucTrach } : {}, NHQ.wThem(p)));
        const thay = p.vo ? null : ds.filter(x => x === 'tu_luyen' || x === 'hoc_vo');
        return { ds, w, boi, thay, nguong: thay && thay.length ? CHON.CF.nguongTu : null };
      }));
      const dtK = tK == null ? 1 : (t - tK) / CF.khoiGio; tK = t;
      const a = CHON.chon({ ds: c.ds, w: c.w, x: p.x, boi: c.boi, r, nguong: c.nguong, thay: c.thay, dt: dtK, khoi: KHOI });
      if (a == null) { them('nghi', CF.gio.nghi); continue; }
      if (a === 'di_lai') {
        const nb = dsLan(node).filter(v => NODE[v]);
        if (nb.length && r() < CF.diLaiXs) { const u = r(), to = window.CSN ? CSN.chonNoi(p, nb, p.id + '|' + idx() + '|' + u) : nb[Math.floor(u * nb.length)]; if (window.GCH && !GCH.npcDi(p, [node, to], 'di_lai')) them('nghi', CF.gio.nghi); else if (hn && t + gioDi(node, to) + gioDi(to, hn.nd) > hn.t0 + 0.3) them('nghi', CF.gio.nghi); else them('di_lai', gioDi(node, to), to); } else them('di_lai', 1);
      } else them(a, CF.gio[a] || CF.gioMac);
    }
    if (t < G24 - 1e-6) kh.seg.push(['nghi', node, node, +t.toFixed(2), G24]);
    p.node = node0;
    return kh;
  };
  // áp một đoạn đã kết thúc
  const ap = (p, s, kh) => {
    if (p.chet) return;
    const [a, node, to, t0, t1] = s, g = (t1 - t0) * (NKH.F || 1), r = luong(p, 'ap' + s[3]);
    if (a !== 'di_lai' && kh) { const L = p.lg && p.lg.th === kh.th ? p.lg : (p.lg = { th: kh.th, s: [] }); L.s.push([node, t0, t1, a]); }   // sổ chỗ (he/so_cho.js)   // NKH.F: nhiều tháng gộp (tầng NPC nông, the_gioi/126 §13)
    p.hanh = a; p.hanh2 = ''; p.c = (p.c || 0) + 1;
    if (a === 'di_lai') {
      if (to && to !== p.node && NODE[to] && NODE[p.node] && !p.chet) { if (window.CC && CC.npcDi && !CC.npcDi(p, to)) return; if (window.GCH && !GCH.npcQua([p], to)) return; if (r() < 0.3 && typeof themTin === 'function') themTin({ t: `${p.ten} (${p.cv}) rời ${NODE[p.node].ten} đi ${NODE[to].ten}.`, nguon: 'nghe_ngong', ro: true, node: p.node }); p.node = to; }
      return;
    }
    const cf = NHQ.CF, sh = CHON.CF.soHd, tg = cf.thucGio, B = window.TH_B, K = window.TH_K;
    cf.thucGio = g * TH.CF.gioTu; CHON.CF.soHd = { thanPhan: 1, tuDo: 1 }; window.TH_B = g * CF.heLuong; window.TH_K = g * CF.heCoDuyen;
    const hs = s[5] != null && NKH.henTruoc ? NKH.henTruoc(p, s) : null;
    try { NHQ.ap(p, a, r); } finally { cf.thucGio = tg; CHON.CF.soHd = sh; window.TH_B = B; window.TH_K = K; }
    if (hs) NKH.henSau(p, s, hs);
  };
  // đồng hồ: người chơi đã tiêu t giờ tinh lực trong tháng
  NKH.tien = t => {
    const id = idx();
    for (const p of NPCS) {
      if (p.vo || p.chet || (NKH.hoan && NKH.hoan(p))) continue;   // NKH.hoan: NPC xa đang hoãn tháng này (tầng NPC nông)
      let kh = p.kh;
      if (!kh || kh.th !== id) kh = NKH.lap(p, t);
      // tình huống đổi ngoài kế hoạch → lập lại từ bây giờ
      while (kh.i < kh.seg.length && kh.seg[kh.i][4] <= t + 1e-9) { ap(p, kh.seg[kh.i], kh); kh.i++; }
      let s = kh.seg[kh.i];
      if (s && !(window.TGO && TGO.giuDoan(p, s, t)) && (kh.cham || sig(p) !== kh.sig || (s[3] <= t + 1e-9 && p.node !== s[1]))) { const cu = kh, ly = kh.cham; kh = NKH.lap(p, t); s = kh.seg[kh.i]; if (NKH.lanTheo) NKH.lanTheo(p, cu, kh, t, ly); }   // đổi ngoài kế hoạch (bị thương / bị dời / hết tiền…)
      if (s) p.hanh = s[0];
    }
  };
  // sang tháng: áp hết đoạn còn lại, ghi nhớ, tình trạng tháng, lập kế hoạch mới
  NKH.thang = (sel, F) => {   // sel(p): chỉ xử lý một nhóm; F: số tháng gộp (mặc định 1)
    const G24 = G(), ok = p => !p.vo && !p.chet && (!sel || sel(p)); NKH.F = F || 1; NKH._sel = !!sel;
    try { thangTrong(ok, G24); } finally { NKH.F = 1; NKH._sel = false; }
  };
  const thangTrong = (ok, G24) => {
    const F = NKH.F;
    if (window.NHQ && NHQ.lapThay) NHQ.lapThay();   // lập lại theo trạng thái hiện tại: danh sách thầy không lưu, bản cũ làm lưu/nạp lệch
    for (const p of NPCS) {
      if (!ok(p)) continue;
      const kh = p.kh; if (!kh) continue;
      while (kh.i < kh.seg.length) { ap(p, kh.seg[kh.i], kh); kh.i++; }
      const ls = {}; let tong = 0; kh.seg.forEach(s => { ls[s[0]] = (ls[s[0]] || 0) + (s[4] - s[3]); tong += s[4] - s[3]; });
      for (const a in ls) ls[a] = +(ls[a] / Math.max(1, tong)).toFixed(2); p.ls = ls;
    }
    dungNodeMax();
    for (const p of NPCS) if (p.bt > 0 && !p.nang && (!NKH._sel || ok(p))) p.bt = Math.max(0, p.bt - TH.CF.ngayThang * F);   // thương theo ngày → hết sau 1 tháng nếu không tự chữa
    const M = window.TH_M; window.TH_M = TH.CF.ngayThang * F;
    let n = 0; const rr = p => () => RNG.bam([window.NPC_SEED || 1, 'ngay', p.id, idx(), lechCua(p.id, idx()), n++].join('|'));
    try { for (const p of NPCS) { if (!ok(p)) continue; NHQ.ngay(p, rr(p)); } } finally { window.TH_M = M; }
    for (const p of NPCS) { if (!ok(p)) continue; NKH.lap(p, 0); }
  };
  // thay bước tháng cũ của thang.js
  TH.npcThang = NKH.thang;
  // người chơi / sự kiện làm NPC chết: bỏ kế hoạch
  NKH.bo = p => { delete p.kh; };
})();
