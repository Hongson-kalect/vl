/* HQ — cân nhắc hậu quả + thang xử lý thù hận (the_gioi/126 §14, N4b). Số đều tạm (CF). Tắt bằng ?hq=0.
   1) HQ.can(loai, A, B, node) → 'cho' | 'doi' | 'bo' (gọi từ XH.xet trước mỗi vụ thù địch: trộm / mưu hại / thách đấu / hãm hại / chế giễu).
      lợi (muốn × tính cách + hả giận + túng) − giá (phản đòn + đồng minh đích + pháp luật + thế lực thân + số thù đã mang + sợ vụ tàn) × hệ số tính cách.
   2) Thang xử lý mỗi tháng cho mỗi cặp thù: so (nín / sợ) · hoa (giảng hòa, tốt hơn khi có trung gian) · thoa (thoả hiệp có hạn) · boi (bồi thường) · nha (kiện nha môn) · tra (trả thù) · lanh (lánh đi, qua DCH).
      Mỗi cặp có `cap` 0–5 (trần leo): trả thù +1, hoà / bồi / thoả −1; cap ≥ 3 giảng hòa cần trung gian; cap ≥ 4 trả thù nản. Trạng thái cặp (S.hq.p[a|b]) chặn / mở việc thù địch của XH. */
(function () {
  'use strict';
  if (!window.XH || !window.QH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]hq=0(&|$)/.test(location.search), nguong: 0, kDoi: 0.3, thuH: 40,
    loi: { trom: 0.9, muu: 1.0, thach: 0.7, ham: 0.7, che: 0.5 },
    muon: { trom: ['tham', 'co_hoi'], muu: ['ta_ac', 'am_hiem', 'hay_ghet'], thach: ['nong_nay', 'hieu_thang'], ham: ['am_hiem', 'hay_ghet', 'ai_ky'], che: ['khinh_nguoi', 'hay_ghet'] },
    anTrom: 0.6, luat: { trom: 0.8, muu: 1.15, thach: 0.55, ham: 0.3, che: 0.1 }, chet: 1.2,
    hsGia: { phong_tung: 0.7, nong_nay: 0.75, can_cu: 1.3, nhan_nai: 1.3, so_hai: 1.25, nhat_gan: 1.2 },
    xaNha: 0.5, dm: { nha: 0.2, ban: 0.12, tran: 0.8 }, cl: { nha: 0.08, ban: 0.05, tran: 0.25 },
    bo: { capHoi: 6, thoa: [3, 6], mucThiet: 0.4, hoaGiam: [25, 15], boiGiam: 25, nghiaGiam: 10, chung: 60 } };
  const HQ = window.HQ = { CF, dem: {} };
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const D = () => S.hq || (S.hq = { p: {}, dem: {}, thang: -1 });
  const dem = k => { const d = D().dem; d[k] = (d[k] || 0) + 1; };
  const tg = (p, ...ts) => { let m = 0; for (const t of ts) { const v = p.tag_w ? (p.tag_w[t] || 0) : ((i) => i < 0 ? 0 : i ? 0.45 : 1)((p.tinh || []).indexOf(t)); if (v > m) m = v; } return m; };
  const key = (A, B) => A.id < B.id ? A.id + '|' + B.id : B.id + '|' + A.id;
  const bd = (A, B) => (S.bond || {})[A.id + '>' + B.id] || null;
  const coQuan = node => (AT && AT.node === node ? AT.l : NPCS).some(p => !p.vo && !p.chet && p.node === node && (p.tp === 'quan_lai' || p.tp === 'quan_nhan'));
  // chỗ dựa của một người X: người nhà (nặng hơn, ở xa vẫn kéo tới nhưng chậm: nửa phần), bạn thân (a ≥ 55) và đồng môn cùng nút; mạnh hơn kẻ đối diện thì nặng hơn (2026-12-18)
  // người nhà của X (GD.nguoiNha(q, X)) dựng một lần cho mỗi (ngày, GD.ver, số NPC): thay cho quét cả sổ NPC mỗi lần cân nhắc
  let KM = null;
  const kinOf = X => {
    const v = NPCS.length + ':' + (AT ? AT.cs : 0);
    if (!KM || KM.v !== v || KM.o !== NPCS[0]) {   // KM.o: tập chứa ĐỐI TƯỢNG NPC → khôi phục / nạp dựng NPCS mới thì phải dựng lại (trước đây giữ đối tượng cũ → lệch tất định)
      const m = new Map(), add = (id, q) => { if (id == null || id === q.id) return; let s = m.get(id); if (!s) m.set(id, s = new Set()); s.add(q); }, cha = new Map(), me = new Map();
      for (const q of NPCS) { if (!q) continue; const g = q.gd;
        if (q.dl != null) add(q.dl, q);
        if (g) { add(g.cha, q); add(g.me, q); if (g.ae) for (const a of g.ae) add(a, q);
          if (g.cha != null) { if (NPCS[g.cha]) add(q.id, NPCS[g.cha]); (cha.get(g.cha) || cha.set(g.cha, []).get(g.cha)).push(q); }
          if (g.me != null) { if (NPCS[g.me]) add(q.id, NPCS[g.me]); (me.get(g.me) || me.set(g.me, []).get(g.me)).push(q); } } }
      for (const L of [cha, me]) for (const l of L.values()) if (l.length > 1) for (const a of l) for (const b of l) if (a !== b) add(b.id, a);
      KM = { v, o: NPCS[0], m };
    }
    return KM.m.get(X.id);
  };
  const mkAT = node => { const l = []; let cs = 0; for (const q of NPCS) { if (q.node === node) l.push(q); if (q.dl != null) cs += q.dl + 1; const g = q.gd; if (g) cs += 1 + (g.cha || 0) + (g.me || 0) + (g.ae ? g.ae.length : 0); } return { node, l, cs }; };
  let AT = null;   // người đang ở nút của lần cân nhắc này (HQ.can lọc một lần, dùng cho cả hai bên + coQuan)
  const choDua = (X, Y, node, nha, ban, tran) => { let n = 0; const kin = window.GD ? GD.nguoiNha : null;
    const co = (q, nn, cung) => { if (q === X || q === Y || q.chet || q.vo) return; const o = bd(q, X);
      const hs = nn ? nha * (cung ? 1 : CF.xaNha) : (cung && ((o && o.a >= 55) || (X.k && q.k === X.k)) ? ban : 0); if (!hs) return;
      n += hs * cl(0.6 + 0.25 * ((q.nac || 1) - (Y.nac || 1)), 0.4, 1.5); };
    if (AT && AT.node === node && kin) {
      const K = kinOf(X); if (K) for (const q of K) { if (kin(q, X)) co(q, true, q.node === node); }
      for (const q of AT.l) { if (K && K.has(q)) continue; co(q, false, true); }
      return Math.min(n, tran); }
    for (const q of NPCS) co(q, !!(kin && kin(q, X)), q.node === node);
    return Math.min(n, tran); };
  HQ._t = { chon: (...a) => chon(...a), trungGian: (A, B) => trungGian(A, B), tan: n => tan(n), choDua: (X, Y, node, fast) => { AT = fast ? mkAT(node) : null; try { return choDua(X, Y, node, CF.dm.nha, CF.dm.ban, CF.dm.tran); } finally { AT = null; } } };   // chỉ để kiểm tương đương
  const dongMinh = (B, A, node) => choDua(B, A, node, CF.dm.nha, CF.dm.ban, CF.dm.tran);
  const chongLung = (A, B, node) => choDua(A, B, node, CF.cl.nha, CF.cl.ban, CF.cl.tran);   // chỗ dựa của kẻ ra tay: bớt e dè
  const thuongHs = p => p.nang ? 1.2 : (p.bt > 3 ? 0.6 : (p.bt > 0 ? 0.25 : 0));   // thương làm yếu như tụt cảnh giới (trọng thương ~1 bậc)
  const sucRatio = (A, B) => cl(((((window.UL ? UL.nac(A, B) : B.nac || 0)) - thuongHs(B)) - ((A.nac || 0) - thuongHs(A))) / 3, -1, 1);   // > 0: B mạnh hơn A (có tính thương)   // > 0: B mạnh hơn A
  // số vụ chết ở nút trong 4 tháng gần nhất: một lượt quét sổ sự cho mọi nút, nhớ theo (tháng, ngày, độ dài sổ)
  let TANC = null;
  const tan = node => {
    const L = S.su || [], m = TH.idx();
    if (!TANC || TANC.m !== m || TANC.n !== L.length || TANC.l !== L[L.length - 1]) { const g = m - 4, c = {}; for (let i = L.length - 1; i >= 0 && TH.idx(L[i].ngay) >= g; i--) if (L[i].loai === 'chet') c[L[i].node] = (c[L[i].node] || 0) + 1; TANC = { m, n: L.length, l: L[L.length - 1], c }; }
    return Math.min((TANC.c[node] || 0) * 0.15, 0.45);
  };
  // ---------- 1. cân nhắc ----------
  HQ.can = (loai, A, B, node, loiThem) => {
    if (!CF.bat || !A || !B) return 'cho';
    const st = (D().p[key(A, B)] || {}), ab = bd(A, B) || { h: 0 };
    let ly = null, gia = 0;
    if (st.den > S.ngay && (st.tt === 'hoa')) { dem('can_bo_' + st.tt); return 'bo'; }
    AT = mkAT(node);   // một lượt quét: người cùng nút + chữ ký quan hệ gia đình (làm mới KM)
    const loi = CF.loi[loai] * (0.3 + 0.8 * tg(A, ...CF.muon[loai])) + 0.5 * (ab.h || 0) / 100 + (loai === 'trom' && window.NHQ && (A.bac || 0) < NHQ.luong(A) * 4 ? 0.4 : 0) + (loiThem || 0);
    const dm = dongMinh(B, A, node), sr = sucRatio(A, B);
    const cp = [['phan_don', Math.max(0, sr) * 0.7 + dm], ['phap_luat', CF.luat[loai] * (coQuan(node) ? 1 : 0.4) * (loai === 'trom' ? 1 + CF.anTrom * Math.min(5, window.XH && XH.tienAn ? XH.tienAn(A) : A.tienAn || 0) : 1)]   /* tiền án: giam lâu hơn, dễ bị nghi → e dè */, ['thu_da_mang', Math.min(0.4, 0.05 * ((window.NPCS ? 0 : 0)))]];
    const thuN = (() => { let c = 0; if (window.QH && QH.ra) { for (const o of QH.ra(A.id)) if (o.h >= 55) c++; return c; } const b = S.bond || {}; for (const q of NPCS) { const o = b[A.id + '>' + q.id]; if (o && o.h >= 55) c++; } return c; })();   // QH.ra: bond đi ra của A (chỉ mục), không quét cả sổ NPC
    cp[2][1] = Math.min(0.4, 0.05 * thuN);
    if (A.k && B.k) { if (A.k === B.k) cp.push(['noi_bo', 0.5]); else if (window.TLQ) { const d = TLQ.diem(A.k, B.k); if (d > 0.5) cp.push(['the_luc_than', 0.25 * d]); } }
    cp.push(['so_tan', tan(node)]);
    if (A.tieng) cp.push(['tieng_xau', Math.min(0.4, A.tieng / 100 * 0.8)]);   /* A2: kẻ đã mang tiếng xấu thì ai cũng sẵn sàng ra tay với mình, không ai che */
    const bTieng = B.tieng ? Math.min(0.3, B.tieng / 100 * 0.6) : 0;   /* đích mang tiếng xấu: đánh kẻ ác được thông cảm, bớt giá */
    gia = Math.max(0, cp.reduce((s, x) => s + x[1], 0) - bTieng - chongLung(A, B, node)); const he = tg(A, 'phong_tung', 'nong_nay') ? CF.hsGia.phong_tung : tg(A, 'can_cu', 'nhan_nai', 'so_hai') ? CF.hsGia.can_cu : 1;
    const net = loi - gia * he, kq = net >= CF.nguong ? 'cho' : net >= CF.nguong - CF.kDoi ? 'doi' : 'bo';
    dem('can_' + kq); if (kq !== 'cho') { cp.sort((x, y) => y[1] - x[1]); ly = cp[0][0]; dem('ly_' + ly); if (window.SU && (kq === 'bo' || loai !== 'che')) SU.ghi('can_' + kq, A, B, node, { loai, ly, net: +net.toFixed(2) }); }
    AT = null; return kq;
  };
  // ---------- 2. thang xử lý ----------
  const harmIdx = () => { const h = {}, g = TH.idx() - 3, L = S.su || []; for (let i = L.length - 1; i >= 0 && TH.idx(L[i].ngay) >= g; i--) { const e = L[i]; if (e.a != null && e.b != null && /^(trom|muu|thach|ham|che|chet)$/.test(e.loai)) { const k = e.a + '>' + e.b; if (!h[k]) h[k] = e; } } return h; };
  // trung gian (người ≥35 thiện cảm, <30 thù với cả hai bên): chỉ mục "ai coi X là bạn" dựng một lượt qua sổ bond thay cho quét cả NPC với hai lần tra bond mỗi người.
  // Chỉ mục là tập ỨNG VIÊN (a ≥ 35), dựng một lần mỗi HQ.thang; điều kiện h < 30 / a ≥ 35 kiểm lại trên sổ bond thật (h đổi trong lúc xử lý vẫn đúng; chỉ sót nếu một bond của người thứ ba vừa vượt a ≥ 35 ngay trong lượt xử lý — không đáng kể).
  let FR = null;
  const banCua = () => { if (FR && FR.b === S.bond) return FR.m; const m = new Map(), b = S.bond || {}; for (const k in b) { const o = b[k]; if (!(o.a >= 35)) continue; const i = k.indexOf('>'), t = +k.slice(i + 1), q = +k.slice(0, i); let l = m.get(t); if (!l) m.set(t, l = []); l.push(q); } FR = { b: S.bond, m }; return m; };
  const trungGian = (A, B) => {
    const m = banCua(), la = m.get(A.id), lb = m.get(B.id); if (!la || !lb) return null;
    const sb = new Set(lb), cs = la.filter(q => sb.has(q)).sort((x, y) => x - y); let best = null;
    for (const id of cs) { const q = NPCS[id]; if (!q || q === A || q === B || q.chet || q.vo) continue; const x = bd(q, A), y = bd(q, B); if (!(x && y && x.a >= 35 && y.a >= 35 && x.h < 30 && y.h < 30)) continue; if (!best || (q.nac || 0) > (best.nac || 0)) best = q; }
    return best;
  };
  const chon = (S1, T, st, harm, cap, med) => {
    const ab = bd(S1, T) || { h: 0 }, h = ab.h / 100, sr = sucRatio(S1, T), yeu = Math.max(0, sr), manh = Math.max(0, -sr), node = S1.node === T.node ? S1.node : null;
    const xk = e => e.a + '>' + e.b + '|' + e.ngay + '|' + e.loai, moi = e => e && !(st.xu && st.xu[xk(e)]) ? e : null;   /* vụ đã xử (bồi / kiện) không xử lại */
    const gay = moi(harm[S1.id + '>' + T.id]), bi = moi(harm[T.id + '>' + S1.id]), coVu = !!(harm[S1.id + '>' + T.id] || harm[T.id + '>' + S1.id]);
    const R = {
      hoa: cap >= 3 && !med ? 0 : (0.25 + 0.9 * tg(S1, 'nhan_tu', 'trong_nghia', 'chinh_truc', 'nhan_nai', 'can_cu') + (Math.abs(sr) < 0.35 ? 0.15 : 0)) * (1 - 0.5 * h) * (med ? 1 : 0.5),
      boi: gay && (S1.bac || 0) >= CF.bo.mucThiet * (T.bac || 0) * 0.2 + 30 ? 0.2 + 0.7 * tg(S1, 'nhan_tu', 'trong_nghia', 'can_cu') + 0.6 * yeu + (node && coQuan(node) ? 0.4 : 0) : 0,
      nha: bi && S1.node === T.node && coQuan(S1.node) && /trom|thach|muu|chet/.test(bi.loai) ? 0.3 + 0.8 * tg(S1, 'chinh_truc', 'can_cu') + 0.6 * yeu : 0,
      tra: (0.65 * tg(S1, 'hay_ghet', 'nong_nay', 'ta_ac', 'tan_bao', 'hieu_thang') + 0.6 * manh + 0.3 * h) * (cap >= 4 ? 0.4 : cap >= 3 ? 0.7 : 1) * (coVu ? 1 : 0.5),   /* thù cũ không có vụ mới: chậm ra tay */
      lanh: yeu > 0.4 && S1.node === T.node ? 0.2 + 1.1 * yeu + 0.5 * tg(S1, 'so_hai', 'nhat_gan') : 0 };
    const G = HQ.tb || (HQ.tb = { n: 0, s: {}, c: {} }); G.n++; for (const k in R) { G.s[k] = (G.s[k] || 0) + R[k]; if (R[k] > 0) G.c[k] = (G.c[k] || 0) + 1; }   // đo cân bằng nấc
    let b = 'tra', v = -1; for (const k in R) { if (R[k] + 0.12 <= v) continue; const x = R[k] + 0.12 * RNG.bam(['hq', S.ngay, S1.id, T.id, k].join('|')); if (x > v) { v = x; b = k; } } return b;   // RNG.bam < 1 nên khoá không thể vượt v thì khỏi băm (kết quả không đổi)
  };
  // ---------- bạo lực khi leo thang (đánh tiếp / đấu sinh tử / ám sát / đánh úp giết) ----------
  CF.bao = { cach: 2,   /* tháng */  ngav: 0.35, danh: [0, 0.3], sinhTu: [2, 0.4], amSat: [1, 0.3], giet: [2, 0.2], luatHs: 0.5 };
  HQ.bao = { };
  const bao = (X, Y, st) => { const s0 = st.bao; bao0(X, Y, st); return st.bao !== s0; };
  const bao0 = (X, Y, st) => {
    const B = CF.bao; if (st.bao != null && TH.idx() - TH.idx(st.bao) < B.cach) return false;
    if ((X.giam || 0) > S.ngay || X.nang || (X.bt || 0) > 3 || Y.chet || (Y.giam || 0) > S.ngay) return;   // đang bị giam / trọng thương: chưa ra tay được
    const cung = X.node === Y.node && NODE[X.node], ab = bd(X, Y) || { h: 0 }, sr = sucRatio(X, Y), manh = Math.max(0, -sr), can = (a) => (coQuan(X.node) ? 1 : 0.4) * CF.luat[a] * B.luatHs, cap = st.cap, vit = XH.vital(Y);
    const R = { ngav: B.ngav,
      danh: cung ? 0.15 + 0.7 * tg(X, 'nong_nay', 'hieu_thang', 'tan_bao') + 0.25 * manh - 0.1 * Math.max(0, sr) - can('thach') : 0,
      sinhTu: cung && cap >= B.sinhTu[0] && Math.abs(sr) < 0.6 && ab.h >= 55 ? 0.05 + 0.8 * tg(X, 'hieu_thang', 'dung_cam', 'tan_bao', 'ta_ac') + 0.3 * ab.h / 100 - can('muu') * 0.6 : 0,
      amSat: cap >= B.amSat[0] && ab.h >= 55 && !vit ? 0.05 + 0.9 * tg(X, 'ta_ac', 'am_hiem', 'tan_bao') + 0.5 * Math.max(0, sr) - can('muu') : 0,
      giet: cung && cap >= B.giet[0] && manh > 0.3 && ab.h >= 60 && !vit ? 0.0 + 1.0 * tg(X, 'ta_ac', 'tan_bao') + 0.5 * manh - can('muu') * 1.2 : 0 };
    let k = 'ngav', v = -9; for (const z in R) { const x = R[z] + 0.1 * RNG.bam(['bao', S.ngay, X.id, Y.id, z].join('|')); if (x > v) { v = x; k = z; } }
    HQ.bao[k] = (HQ.bao[k] || 0) + 1; dem('bao_' + k); if (k === 'ngav') return; st.bao = S.ngay; const nd = X.node;
    if (k === 'danh') { const yeu = sr > 0.2 && window.NHO ? NHO.dat(X, Y, 'danh', { ly: 'tra_thu' }) : null; if (yeu && yeu.cach !== 'tu') return; XH.thach(X, Y, nd); return; }
    if (k === 'amSat') {   // ám sát: tự làm hoặc thuê / nhờ / treo thưởng (NHO); không thuê được thì thôi
      if (!window.NHO) { XH.muu(X, Y, Y.node); return; }
      NHO.amSat(X, Y, 'tra_thu'); return; }   // U1: cổng chung (cách 'tu' chạy theo dõi mỗi tháng trong NHO.thang)
    if (k === 'sinhTu') {   // thách đấu sinh tử: bên kia nhận (hiếu thắng / dũng cảm / mạnh hơn) hoặc từ chối mất danh và có thể lánh
      const nhan = 0.2 + 0.8 * tg(Y, 'hieu_thang', 'dung_cam', 'mo_cuong', 'tan_bao') + 0.3 * Math.max(0, sr) > 0.55;
      if (!nhan) { Y.lanh = X.id; dem('sinh_tu_tu_choi'); if (window.MD) MD.them(Y, -15); XH.ghi(`${X.ten} thách ${Y.ten} đấu sinh tử, ${Y.ten} không dám nhận.`, nd); if (window.SU) SU.ghi('sinh_tu_tu_choi', X, Y, nd); return; }
      dem('sinh_tu'); if (window.NHO) { const r = NHO.gt(X, Y, { loai: 'sinh_tu', chet: true, node: nd }); if (window.SU) SU.ghi('sinh_tu', X, Y, nd, { thang: r.thang && r.thang.id, chet: !!r.chet }); return; }
      const w = XH.danh(X, Y, 'st' + S.ngay), W = w ? X : Y, L = w ? Y : X; dem('sinh_tu');
      if (!XH.vital(L)) { XH.chet(L, W, `chết trong trận đấu sinh tử với ${W.ten}`); XH.ghi(`${X.ten} và ${Y.ten} đấu sinh tử, ${W.ten} thắng, ${L.ten} bỏ mạng.`, nd); W.bt = Math.max(W.bt || 0, 3); } else { L.bt = Math.max(L.bt || 0, 6); XH.ghi(`${X.ten} và ${Y.ten} đấu sinh tử, ${W.ten} thắng nhưng ${L.ten} giữ được mạng.`, nd); }
      if (window.SU) SU.ghi('sinh_tu', X, Y, nd, { thang: W.id, chet: !!L.chet }); return; }
    if (k === 'giet') {   // đánh úp giết người
      const ok = RNG.bam(['gi', S.ngay, X.id, Y.id].join('|')) < (window.ATG ? 0.75 * ATG.p(X, Y, { mai: true }) : 0.35 + 0.4 * manh); dem('danh_up');
      if (ok) { XH.chet(Y, X, `bị ${X.ten} đánh úp`); XH.ghi(`${X.ten} đánh úp giết ${Y.ten}.`, nd); } else { Y.bt = Math.max(Y.bt || 0, 4); X.bt = Math.max(X.bt || 0, 2); XH.ghi(`${X.ten} đánh úp ${Y.ten} nhưng bất thành.`, nd); }
      XH.bat(X, 'giet', nd); if (window.SU) SU.ghi('danh_up', X, Y, nd, { chet: !!Y.chet }); }
  };
  const moi0 = (st, e) => e && !(st.xu && st.xu[e.a + '>' + e.b + '|' + e.ngay + '|' + e.loai]) ? e : null;
  HQ.thang = () => {
    const d = D(), t = TH.idx(); if (d.thang === t) return; d.thang = t;
    const b = S.bond || {}, harm = harmIdx(), seen = new Set(); let ap = {}; FR = null;
    for (const k in b) { const o = b[k]; if (o.h < CF.thuH) continue; const i = k.indexOf('>'), x = +k.slice(0, i), y = +k.slice(i + 1), A = NPCS[x], B = NPCS[y]; if (!A || !B || A.chet || B.chet || A.vo || B.vo) continue;
      const pk = key(A, B); if (seen.has(pk)) continue; seen.add(pk);
      const st = d.p[pk] || (d.p[pk] = { cap: 0, tt: 'leo', den: 0, ru: '' }); if (st.den > S.ngay && st.tt === 'hoa') continue;   // đang hoà / thoả hiệp: giữ nguyên tới hết hạn
      if (st.cap > 0 && t - TH.idx(st.ct || 0) >= CF.bo.capHoi) { st.cap--; st.ct = S.ngay; dem('cap_hoi'); }   /* cap hồi theo thời gian */
      const med = trungGian(A, B), ra = chon(A, B, st, harm, st.cap, med), rb = chon(B, A, st, harm, st.cap, med);
      dem('r_' + ra); dem('r_' + rb); ap[ra] = (ap[ra] || 0) + 1; ap[rb] = (ap[rb] || 0) + 1;
      const logR = (X, Y, r, ten) => { if (window.SU && st.ru !== r) SU.ghi(ten, X, Y, X.node === Y.node ? X.node : null); st.ru = r; };
      if (ra === 'tra' || rb === 'tra') { const X = ra === 'tra' && (rb !== 'tra' || (A.nac || 0) >= (B.nac || 0)) ? A : B, Y = X === A ? B : A; st.tt = 'leo'; st.den = 0; logR(X, Y, 'tra', 'hq_tra'); if (bao(X, Y, st)) { st.cap = Math.min(5, st.cap + 1); st.ct = S.ngay; } }   /* chỉ ra tay mới leo cap */
      for (const [X, Y, r] of [[A, B, ra], [B, A, rb]]) {   // mỗi bên tự làm nấc của mình (trả thù / thoả hiệp đã xử lý ở trên)
        if (r === 'hoa') { const mc = med ? 0.4 + 0.1 * cl((med.nac || 0) - Math.max(A.nac || 0, B.nac || 0) + 2, 0, 3) : 0.2;
          if (RNG.bam(['hoa', S.ngay, pk, X.id].join('|')) < mc) { const g = med ? CF.bo.hoaGiam[0] : CF.bo.hoaGiam[1], o1 = bd(A, B), o2 = bd(B, A); if (o1) o1.h = Math.max(0, o1.h - g); if (o2) o2.h = Math.max(0, o2.h - g); st.cap = Math.max(0, st.cap - 1); st.tt = 'hoa'; st.den = S.ngay + SU.MO(CF.bo.thoa[0]); if (med) { QH.cap(med, A).a = Math.min(100, QH.cap(med, A).a + 3); QH.cap(med, B).a = Math.min(100, QH.cap(med, B).a + 3); } logR(X, Y, 'hoa', 'hq_hoa'); dem('hoa_ok'); } else dem('hoa_truot'); }
        else if (r === 'boi') { const e = moi0(st, harm[X.id + '>' + Y.id]); if (e) { (st.xu || (st.xu = {}))[e.a + '>' + e.b + '|' + e.ngay + '|' + e.loai] = 1; const sotien = Math.max(10, Math.round((Y.bac || 0) * CF.bo.mucThiet * 0.2)), tra = Math.min(sotien, Math.round((X.bac || 0) * 0.5)); if (tra >= 5) { X.bac -= tra; Y.bac = (Y.bac || 0) + tra; const o = bd(Y, X), o2 = bd(X, Y); if (o) o.h = Math.max(0, o.h - CF.bo.boiGiam); if (o2) o2.h = Math.max(0, o2.h - 10); st.cap = Math.max(0, st.cap - 1); if (st.tt !== 'leo') { st.tt = 'hoa'; st.den = S.ngay + 30; } logR(X, Y, 'boi', 'hq_boi'); } } }
        else if (r === 'nha') { const e = moi0(st, harm[Y.id + '>' + X.id]); if (e) (st.xu || (st.xu = {}))[e.a + '>' + e.b + '|' + e.ngay + '|' + e.loai] = 1; if (e && window.XH && XH.bat && /trom|thach|muu|chet/.test(e.loai)) { const ok = XH.bat(Y, e.loai === 'chet' ? 'muu' : e.loai, Y.node); if (ok) { const o = bd(X, Y); if (o) o.h = Math.max(0, o.h - 15); dem('nha_thang'); } else dem('nha_truot'); logR(X, Y, 'nha', 'hq_nha'); } }
        else if (r === 'lanh') { X.lanh = Y.id; logR(X, Y, 'lanh', 'hq_lanh'); }
      }
    }
    FR = null; d.ap = ap;
  };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.hq) { tk.hq = t; HQ.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
