/* G9.1a Quan hệ từng cặp NPC (A#57 V38/V39; the_gioi/76 §4; bản cũ game/engine.js bondOf / traitCompat / socTick).
   - S.bond['a>b'] = { a: hảo cảm của a với b, h: thù hận, f: độ quen } (0–100, f 0–12). Tạo khi cần (gặp nhau / nhãn định sẵn),
     không tạo đủ mọi cặp (demo ~560 NPC).
   - Khởi tạo như bondOf: cùng thế lực a 8 f 4; nhãn định sẵn bạn / thầy trò a 55 f 8, thù h 55 f 8 (bản cũ 50×|r|+15, demo không có r → r = 0,8).
   - Độ hợp c0 = (thế lực + tính cách + thân phận) / 3 (chốt 2026-11-27: thêm thân phận). Thế lực: cùng thế lực 0,5, khác 0
     (tạm: demo chưa có phe đại cục / quan hệ thế lực). Tính cách: Σ hop_khac[x|y] × w_A(x) × w_B(y) theo tag_w, kẹp ±1.
   - Mỗi ngày, mỗi cặp cùng nút gặp nhau với xác suất pGap; mỗi chiều: c = c0 × min(1, f/6); f +1 (trần 12);
     c > 0: a += 2c, h −= 1,5c; c < 0: h −= 2,5c, a += c. Ái kỷ: đối phương cảnh giới cao hơn → h +1,5. Thù phai 0,6/ngày.
   - Nhãn REL đổi theo ngưỡng (chốt 2026-11-27, số tạm): hảo cảm hai chiều ≥ 55 và thù < 30 → bạn; thù một chiều ≥ 50 → thù;
     thù hết (< 15) → bỏ nhãn thù; bạn mà hảo cảm một chiều < 40 → bỏ nhãn bạn. Thầy trò giữ nguyên.
   - Bể hảo cảm / thù mỗi NPC theo tag (chốt 2026-11-27, xem CF.be…): tính cả p.hc / p.th dành cho người chơi; hảo cảm không gặp > 10 ngày phai 1%/ngày.
   Thay luật cứng cũ trong npcXH ("hai hiếu thắng → thù, còn lại thành bạn"). */
(function () {
  const D = window.DATA_HE && DATA_HE.tinh_cach;
  const CF = {
    gapThang: 27,                    // số lần mỗi cặp cùng nút gặp nhau trong MỘT THÁNG (tạm; đổi từ 0,9 lần/ngày × 30)
    gop: 30, vong: 6,                // gộp cả tháng thành một lượt (the_gioi/106 §9); xét gây chuyện chia `vong` đợt. gop 1 = tính từng ngày như cũ
    thuPhai: 2, fMax: 12, fDu: 6,   // thuPhai: thù phai THÁNG (tạm; trước 0,6/ngày = 18/tháng, thù 100 hết sau ~5 tháng; nay 2/tháng ≈ 4 năm; chỉ hoà giải / sàn mới đổi nhanh)
    tang: { a: 2, hGiam: 1.5, hTang: 2.5 }, aiKy: 1.5, trungDung: 0.1,
    goc: { dongLieu: [8, 0, 4], ban: [55, 0, 8], thay_tro: [55, 0, 10], thu: [0, 55, 8] },   // [a, h, f]
    nhan: { ban: 55, banThu: 30, thu: 50, hetThu: 15, hetBan: 40 },
    facCung: 0.5,
    // Bể (chốt người dùng 2026-11-27, số tạm): mỗi NPC có bể hảo cảm / bể thù = tổng điểm mọi cặp (kể cả hảo cảm / thù với người chơi p.hc / p.th).
    // Ngưỡng = nguong × bể. Dưới ngưỡng tăng dễ (×de); trên ngưỡng tăng chậm (×cham) và tổng tự giảm về ngưỡng (giamNg của phần vượt / ngày);
    // vượt bể: cắt ngay phần vượt khỏi các mối KHÔNG tăng hôm nay, mối càng thấp cắt càng nhiều (trọng số 1/(điểm+kCat)); dưới ve thì về bình thường (0).
    // Trần bể: < 50 hảo hữu (55 điểm) / < 50 kẻ thù (50 điểm) mỗi người.
    be: { a: 1200, h: 600 }, beMax: { a: 2700, h: 2450 }, beMin: { a: 300, h: 150 }, nguong: 0.6,
    de: 1.3, cham: 0.6, giamNg: 0.03, kCat: 5, ve: 10,
    beTag: {
      a: { hao_phong: 1.6, nhan_tu: 1.3, trong_nghia: 1.3, phong_tung: 1.2, thuong_gia_dinh: 1.1, co_doc: 0.45, da_nghi: 0.7, khinh_nguoi: 0.7, ai_ky: 0.8, am_hiem: 0.8, tinh_mat: 0.85 },
      h: { hay_ghet: 1.7, nong_nay: 1.4, ta_ac: 1.4, tan_bao: 1.3, hieu_thang: 1.2, ai_ky: 1.2, giu_mon: 1.15, nhan_tu: 0.6, nhan_nai: 0.7, hao_phong: 0.8, trong_nghia: 0.9 }
    },
    phaiSau: 1, sanPhai: 0.5, phai: 0.03    // THÁNG (tạm): sanPhai = sàn thù (o.san, đặt khi bị hại nặng) phai 0,5/tháng ≈ 6/năm; không gặp quá phaiSau tháng thì hảo cảm phai 3%/tháng (trước 1%/ngày), cả với người chơi
  };
  const QH = window.QH = { CF };
  const keo = (x, a, b) => Math.max(a, Math.min(b, x)), r1 = x => Math.round(x * 10) / 10;
  const B = () => S.bond || (S.bond = {});
  const w = (p, t) => { const tw = p.tag_w; if (tw) return tw[t] || 0; const i = (p.tinh || []).indexOf(t); return i < 0 ? 0 : i ? 0.45 : 1; };
  const tags = p => p.tag_w ? Object.keys(p.tag_w) : (p.tinh || []);

  QH.tinhCach = (A, X) => {
    const R = (D && D.hop_khac) || {}; let v = 0;
    for (const x of tags(A)) for (const y of tags(X)) { const k = R[x + '|' + y] != null ? R[x + '|' + y] : R[y + '|' + x]; if (k != null) v += k * w(A, x) * w(X, y); }
    if (w(A, 'trung_dung') || w(X, 'trung_dung')) v += CF.trungDung;
    return keo(v, -1, 1);
  };
  QH.theLuc = (A, X) => A.k && A.k === X.k ? CF.facCung : 0;
  QH.thanPhan = (A, X) => window.TP ? TP.rel(TP.ds(A), TP.ds(X)) : 0;
  QH.hop = (A, X) => (QH.theLuc(A, X) + QH.tinhCach(A, X) + QH.thanPhan(A, X)) / 3;

  QH.cap = (A, X) => {
    const k = A.id + '>' + X.id, b = B(); let o = b[k]; if (o) return o;
    let [a, h, f] = A.k && A.k === X.k ? CF.goc.dongLieu : [0, 0, 0];
    const r = typeof REL !== 'undefined' && REL[relKey(A.id, X.id)];
    if (r && CF.goc[r]) { const g = CF.goc[r]; a = Math.max(a, g[0]); h = Math.max(h, g[1]); f = Math.max(f, g[2]); }
    o = b[k] = { a, h, f, d: S.ngay }; (IDX[A.id] = IDX[A.id] || []).push(o); return o;
  };
  // đặt thù từ bên ngoài (tranh đoạt, giết người thân…): giữ nhãn và chỉ số khớp nhau
  QH.datThu = (A, X, h) => { for (const [x, y] of [[A, X], [X, A]]) { const o = QH.cap(x, y); o.h = Math.max(o.h, h || CF.goc.thu[1]); o.f = Math.max(o.f, CF.goc.thu[2]); } REL[relKey(A.id, X.id)] = 'thu'; };

  // ---------- bể hảo cảm / thù ----------
  QH.be = (p, l) => { let m = 1; const T = CF.beTag[l]; for (const t in T) { const x = w(p, t); if (x) m *= 1 + (T[t] - 1) * x; } return keo(CF.be[l] * m, CF.beMin[l], CF.beMax[l]); };
  let IDX = {};   // id NPC → [bond đi ra], dựng lại mỗi ngày
  let IDXb = null;
  const dungIdx = () => { IDX = {}; const b = IDXb = B(); for (const k in b) { const i = k.indexOf('>'); (IDX[k.slice(0, i)] = IDX[k.slice(0, i)] || []).push(b[k]); } };
  QH.ra = id => { if (IDXb !== B()) dungIdx(); return IDX[id] || []; };   // bond đi ra của một NPC (dựng lại nếu sổ bond đã bị thay, vd nạp game)
  const ncV = (p, l) => Math.max(0, l === 'a' ? (p.hc || 0) : (p.th || 0));
  QH.tong = (p, l) => (IDX[p.id] || []).reduce((s, o) => s + o[l], 0) + ncV(p, l);
  // hệ số khi điểm loại l của p TĂNG: dưới ngưỡng dễ, trên ngưỡng chậm
  QH.heSo = (p, l) => { if (!p || p.vo) return 1; const T = QH.tong(p, l), Bm = QH.be(p, l); return T < CF.nguong * Bm ? CF.de : T < Bm ? CF.cham : CF.cham / 2; };
  const canBe = (p, l, so = 1) => {
    // gộp nhiều ngày: mối nào cũng "tăng trong kỳ" nên không miễn cắt (trừ người chơi vừa gặp hôm nay)
    const Bm = QH.be(p, l), N = CF.nguong * Bm, ds = (IDX[p.id] || []).map(o => ({ o, k: l, moi: so === 1 && o.t === S.ngay }));
    if (ncV(p, l) > 0) ds.push({ o: p, k: l === 'a' ? 'hc' : 'th', moi: p.gapNC === S.ngay });
    const v = e => e.o === p ? ncV(p, l) : e.o[l], T = ds.reduce((s, e) => s + v(e), 0);
    let cat = T > Bm ? T - Bm : T > N ? (T - N) * (1 - Math.pow(1 - CF.giamNg, so)) : 0; if (cat <= 0.01) return;
    for (let vong = 0; vong < 3 && cat > 0.01; vong++) {
      const L = ds.filter(e => !e.moi && v(e) > 0), W = L.reduce((s, e) => s + 1 / (v(e) + CF.kCat), 0); if (!W) break; let da = 0;
      L.forEach(e => { const x = Math.min(v(e), cat * (1 / (v(e) + CF.kCat)) / W); let m = v(e) - x; if (m < CF.ve) m = 0; da += v(e) - m; e.o[e.k] = r1(m); });
      cat -= da;
    }
  };
  // cập nhật lần cuối gặp người chơi (npcAct / giao du)
  QH.gapNC = p => { if (p && !p.vo) p.gapNC = S.ngay; };

  const gap = (X, Y, c0) => {
    for (const [A, Z] of [[X, Y], [Y, X]]) {
      const o = QH.cap(A, Z), c = c0 * Math.min(1, (o.f || 0) / CF.fDu); o.f = Math.min(CF.fMax, (o.f || 0) + 1); o.d = S.ngay;
      if (c > 0) { o.a = keo(o.a + CF.tang.a * c * QH.heSo(A, 'a'), 0, 100); o.h = Math.max(0, o.h - CF.tang.hGiam * c); o.t = S.ngay; }
      else if (c < 0) { o.h = keo(o.h - CF.tang.hTang * c * QH.heSo(A, 'h'), 0, 100); o.a = Math.max(0, o.a + c); o.t = S.ngay; }
      if (w(A, 'ai_ky') && (window.UL ? UL.nac(A, Z) : Z.nac || 0) > (A.nac || 0)) o.h = keo(o.h + CF.aiKy * w(A, 'ai_ky') * QH.heSo(A, 'h'), 0, 100);
      o.a = r1(o.a); o.h = r1(o.h);
    }
  };
  // nhãn theo ngưỡng; trả về câu tin nếu đổi
  QH.nhan = (X, Y) => {
    const k = relKey(X.id, Y.id), r = REL[k], b = B(), o1 = b[X.id + '>' + Y.id], o2 = b[Y.id + '>' + X.id]; if (!o1 || !o2 || r === 'thay_tro' || r === 'ket_nghia' || r === 'dao_lu' || r === 'gia_dinh') return null;
    const N = CF.nhan, hMax = Math.max(o1.h, o2.h), aMin = Math.min(o1.a, o2.a);
    if (r !== 'thu' && hMax >= N.thu) { REL[k] = 'thu'; return `${X.ten} và ${Y.ten} trở mặt thành thù.`; }
    if (r === 'thu' && hMax < N.hetThu) { delete REL[k]; return `${X.ten} và ${Y.ten} đã nguôi hiềm khích.`; }
    if (r !== 'ban' && r !== 'thu' && aMin >= N.ban && hMax < N.banThu) { REL[k] = 'ban'; return `${X.ten} và ${Y.ten} qua lại nhiều, thành bạn thân.`; }
    if (r === 'ban' && aMin < N.hetBan) { delete REL[k]; return `${X.ten} và ${Y.ten} dần xa cách.`; }
    return null;
  };
  // phai theo thời gian của một mối: so = số ngày của đồng hồ S.ngay (nội bộ); mọi tốc độ trong CF tính theo THÁNG
  const NT = () => (window.TH && TH.CF ? TH.CF.ngayThang : 30);
  const phaiO = (o, so) => { const th = so / NT(); if (o.san > 0) { o.san = r1(o.san - CF.sanPhai * th); if (o.san <= 0) delete o.san; } if (o.h > 0) o.h = r1(Math.max(Math.min(o.h, o.san || 0), o.h - CF.thuPhai * th)); if (o.d == null) o.d = S.ngay; const q = Math.min(th, (S.ngay - o.d) / NT() - CF.phaiSau); if (o.a > 0 && q > 0) { o.a = r1(o.a * Math.pow(1 - CF.phai, q)); if (o.a < CF.ve) o.a = 0; } };
  const phai = so => { const b = B(); for (const k in b) phaiO(b[k], so); };
  // phần riêng với người chơi + việc đúng ngày: vẫn chạy hằng ngày
  const hangNgay = () => {
    if (window.TP && TP.kepTh) NPCS.forEach(p => { if (p && !p.vo) TP.kepTh(p); });   // trần hảo cảm / thù với người chơi ±100
    // hảo cảm với người chơi phai MỘT lần mỗi tháng (đầu tháng mới), không phai từng ngày
    const mo = window.TH && TH.idx ? TH.idx() : Math.floor((S.ngay - 1) / NT());
    if (S.qh_hcT !== mo) { const dauVan = S.qh_hcT == null; S.qh_hcT = mo;
      NPCS.forEach(p => { if (!p || p.vo || p.chet || !(p.hc > 0)) return; if (p.gapNC == null) p.gapNC = S.ngay; if ((S.ngay - p.gapNC) / NT() > CF.phaiSau) p.hc = Math.max(window.TQ ? TQ.sanHc(p) : 0, Math.round(p.hc * (1 - CF.phai) * 100) / 100); });
      // thù với người chơi phai như thù giữa NPC (chốt 2026-12-23), không dưới sàn: phần oán và mối huyết thù (TQ.sanTh)
      if (!dauVan) NPCS.forEach(p => { if (p && !p.vo && !p.chet && p.th > 0) p.th = r1(Math.max(Math.min(p.th, window.TQ ? TQ.sanTh(p) : 0), p.th - CF.thuPhai)); });
      if (window.TQ) TQ.ngay(); }   // ân / oán với người chơi cũng phai (mỗi tháng)
    if (QH.truoc) QH.truoc();   // G9.3: âm mưu tới hạn, kẻ thù tìm tới
  };
  QH.hangNgay = hangNgay;   // cho ca kiểm
  // cân bể mỗi NPC (cả phần dành cho người chơi), rồi rà nhãn: thù phai hết / bạn bị bể ép xuống thì bỏ nhãn dù không gặp lại
  const canTat = so => {
    const b = B(); dungIdx();
    NPCS.forEach(p => { if (!p || p.vo || p.chet) return; canBe(p, 'a', so); canBe(p, 'h', so); });
    for (const k in REL) {
      const r = REL[k]; if (r !== 'thu' && r !== 'ban') continue;
      const [x, y] = k.split('|').map(Number), o1 = b[x + '>' + y], o2 = b[y + '>' + x]; if (!o1 || !o2) continue;
      const het = r === 'thu' ? Math.max(o1.h, o2.h) < CF.nhan.hetThu : Math.min(o1.a, o2.a) < CF.nhan.hetBan; if (!het) continue;
      delete REL[k]; const X = NPCS[x], Y = NPCS[y];
      if (X && Y && !X.chet && !Y.chet && typeof ghiTin === 'function') ghiTin(r === 'thu' ? `${X.ten} và ${Y.ten} đã nguôi hiềm khích.` : `${X.ten} và ${Y.ten} dần xa cách.`, X.node);
    }
  };
  /* Ai gặp ai trong tháng (chốt 2026-12-16: theo việc từng người, không xét mọi cặp cùng nơi): mỗi việc trong tháng (p.ls) gặp một bạn cùng việc quen mặt
     (cố định) và một người bất kỳ cùng việc (đổi mỗi tháng); thêm kẻ thù và bạn thân đang ở cùng nơi. ?gap=0: mọi cặp như cũ. Số tạm. */
  CF.theoViec = !/[?&]gap=0(&|$)/.test(location.search); CF.soLa = +((location.search.match(/[?&]la=(\d)/) || [])[1] || 2); CF.vongViec = 3; CF.thanA = 60; CF.thuH = 25;
  const capHet = a => { const o = []; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) o.push([a[i], a[j]]); return o; };
  const capThan = g => {
    const cho = {}; Object.keys(g).forEach(nd => g[nd].forEach(p => { cho[p.id] = nd; }));
    const o = {}, b = B();
    for (const k in b) { const x = b[k]; if (!(x.h >= CF.thuH || x.a >= CF.thanA)) continue; const i = k.indexOf('>'), A = k.slice(0, i), Z = k.slice(i + 1); if (cho[A] == null || cho[A] !== cho[Z]) continue; (o[cho[A]] || (o[cho[A]] = [])).push([NPCS[A], NPCS[Z]]); }
    for (const [X, Y] of (window.XH && XH.capGanh ? XH.capGanh() : [])) if (cho[X.id] != null && cho[X.id] === cho[Y.id]) (o[cho[X.id]] || (o[cho[X.id]] = [])).push([X, Y]);
    return o;
  };
  const capViec = (nd, a, than) => {
    const nhom = {}, viec = new Map(), thang = window.TH && TH.idx ? TH.idx() : 0, da = new Set(), o = [];
    const them = (X, Y) => { if (!X || !Y || X === Y) return; const k = X.id < Y.id ? X.id + '|' + Y.id : Y.id + '|' + X.id; if (!da.has(k)) { da.add(k); o.push(X.id < Y.id ? [X, Y] : [Y, X]); } };
    for (const p of a) { const v = Object.keys(p.ls || {}).filter(k => k !== 'di_lai' && p.ls[k] > 0); if (!v.length) v.push('_'); viec.set(p, v); for (const k of v) (nhom[k] || (nhom[k] = [])).push(p); }
    for (const X of a) for (const k of viec.get(X)) {
      const ds = nhom[k].length > 1 ? nhom[k] : a;
      for (let j = -1; j < CF.soLa; j++) { const khoa = j < 0 ? 'quen|' + X.id + '|' + k : 'la|' + X.id + '|' + k + '|' + thang + (j ? '|' + j : '');
        let i = Math.floor(RNG.bam((window.NPC_SEED || 1) + '|gap|' + khoa) * ds.length); if (ds[i] === X) i = (i + 1) % ds.length; them(X, ds[i]);
      }
    }
    for (const [X, Y] of than || []) them(X, Y);
    return o;
  };
  // một kỳ gộp: mỗi cặp cùng nút gặp n = so × pGap lần (gặp đều nên hảo cảm không phai); tổng bể T tính một lần rồi cộng dồn; xét gây chuyện chia CF.vong đợt
  const gopKy = (g, so, boPhai) => {
    dungIdx(); const T = new Map();
    const tong = p => { let t = T.get(p.id); if (!t) T.set(p.id, t = { a: QH.tong(p, 'a'), h: QH.tong(p, 'h'), Ba: QH.be(p, 'a'), Bh: QH.be(p, 'h') }); return t; };
    const hs = (v, Bm) => v < CF.nguong * Bm ? CF.de : v < Bm ? CF.cham : CF.cham / 2;
    const n0 = Math.max(1, Math.round(CF.gapThang * so / NT())), met = new Set(), ds = [];
    const theoViec = CF.theoViec; let than = null;
    Object.keys(g).forEach(nd => {
      const a = g[nd], cs = window.SC ? SC.capNut(nd) : null;   // sổ chỗ (he/so_cho.js): cặp trùng giờ cùng nút; null → cách cũ
      if (!cs && a.length < 2) return;
      if (!cs && theoViec && !than) than = capThan(g);
      for (const [X, Y, ov] of (cs || (theoViec ? capViec(nd, a, than[nd]) : capHet(a)))) {
        if (X.chet || Y.chet) continue; const c0 = QH.hop(X, Y), n = ov != null ? Math.max(1, Math.round(SC.nMeet(ov) * so / NT())) : n0, ph = CF.thuPhai * (so / NT()) / n;
        for (const [A, Z] of [[X, Y], [Y, X]]) {
          const o = QH.cap(A, Z), t = tong(A), ak = w(A, 'ai_ky') && (window.UL ? UL.nac(A, Z) : Z.nac || 0) > (A.nac || 0) ? CF.aiKy * w(A, 'ai_ky') : 0; let oa = o.a, oh = o.h, f = o.f || 0, doi = false; met.add(o);
          for (let m = 0; m < n; m++) {
            const a0 = oa, h0 = oh, c = c0 * Math.min(1, f / CF.fDu); oh = Math.max(0, oh - ph); f = Math.min(CF.fMax, f + 1); const h1 = oh;
            if (c > 0) { oa = keo(oa + CF.tang.a * c * hs(t.a, t.Ba), 0, 100); oh = Math.max(0, oh - CF.tang.hGiam * c); doi = true; }
            else if (c < 0) { oh = keo(oh - CF.tang.hTang * c * hs(t.h, t.Bh), 0, 100); oa = Math.max(0, oa + c); doi = true; }
            if (ak) oh = keo(oh + ak * hs(t.h, t.Bh), 0, 100);
            t.a += oa - a0; t.h += oh - h0;
            if (oa === a0 && oh === h1 && h1 === h0 && f === CF.fMax) break;   // không còn đổi nữa
          }
          o.a = r1(oa); o.h = r1(oh); o.f = f; o.d = S.ngay; if (doi) o.t = S.ngay;
        }
        const m = QH.nhan(X, Y); if (m && typeof ghiTin === 'function') ghiTin(m, nd);
        if (QH.sauGap) ds.push([rK('qh', nd, ds.length), X, Y, nd, n]);
      }
    });
    const b = B(); if (boPhai !== true) for (const k in b) { const o = b[k]; if (met.has(o) || (boPhai && boPhai(k))) continue; phaiO(o, so); }
    if (!ds.length) return;
    ds.sort((x, y) => x[0] - y[0]);   // thứ tự ngẫu nhiên: hạn mức vụ mỗi nơi không dồn cho cặp đứng đầu danh sách
    const V = Math.max(1, Math.min(Math.round((theoViec ? CF.vongViec : CF.vong) * so / CF.gop), so)), dai1 = so / V, han = {};
    for (let v = 0; v < V; v++) { const ky = { m: n0 / V, ngay: Math.round(S.ngay - so + (v + 1) * dai1), han, toiDa: Math.max(1, Math.round((v + 1) * so / 2 / V)) }; for (const [, X, Y, nd, np] of ds) { ky.m = np / V; QH.sauGap(X, Y, nd, ky); } }
  };
  // Dọn sổ quan hệ mỗi tháng (N13c: 58.000 mối, nửa file lưu): mối của người đã chết, và mối nhạt (không thân, không thù, không ơn, không nhãn) lâu không gặp. Số tạm.
  CF.donYeu = 5; CF.donThang = 12; CF.donChetThang = 2;   // THÁNG
  const don = () => {
    const m = window.TH && TH.idx ? TH.idx() : null; if (m == null || S.qh_don === m) return; S.qh_don = m;
    const b = B();
    for (const k in b) {
      const o = b[k], i = k.indexOf('>'), x = k.slice(0, i), p = NPCS[x];
      if (p && p.chet) { if ((S.ngay - (p.chet_ngay || 0)) / NT() > CF.donChetThang) delete b[k]; continue; }
      if (Math.abs(o.a || 0) >= CF.donYeu || Math.abs(o.h || 0) >= CF.donYeu || o.n > 0 || (S.ngay - (o.d != null ? o.d : o.t != null ? o.t : S.ngay)) / NT() <= CF.donThang) continue;
      if (typeof REL !== 'undefined' && REL[relKey(+x, +k.slice(i + 1))]) continue;
      delete b[k];
    }
  };
  // gọi đầu npcXH: g = { nút: [NPC] }
  QH.ngay = g => {
    don();
    if (window.SC && SC.CF.bat) { const ex = SC.nutCo().filter(nd => !g[nd]); if (ex.length) { g = Object.assign({}, g); ex.forEach(nd => { g[nd] = []; }); } }   // nút có người gặp nhau giữa tháng nhưng cuối tháng đã đi hết
    if (CF.gop > 1) {
      hangNgay();
      if (S.qh_d == null) S.qh_d = S.ngay - 1;
      const so = S.ngay - S.qh_d; if (so <= 0 || Math.floor((S.ngay - 1) / CF.gop) === Math.floor((S.qh_d - 1) / CF.gop) && so < CF.gop) return;
      S.qh_d = S.ngay; if (QH.chiaKy) QH.chiaKy(g, so, gopKy, canTat); else { gopKy(g, so); canTat(so); } return;   // QH.chiaKy: tầng NPC nông (the_gioi/126 §13)
    }
    phai(1); hangNgay(); dungIdx();
    Object.keys(g).forEach(nd => {
      const a = g[nd]; if (a.length < 2) return;
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
        if (rK('qh', nd) >= CF.pGap) continue;
        const X = a[i], Y = a[j]; if (X.chet || Y.chet) continue;
        gap(X, Y, QH.hop(X, Y));
        const m = QH.nhan(X, Y); if (m && typeof ghiTin === 'function') ghiTin(m, nd);
        if (QH.sauGap) QH.sauGap(X, Y, nd);   // G9.3: xét gây chuyện / giúp đỡ
      }
    });
    canTat(1);
  };
  QH.xem = (A, X) => { const o = S.bond && S.bond[A.id + '>' + X.id]; return o ? { a: o.a, h: o.h, f: o.f } : null; };
})();
