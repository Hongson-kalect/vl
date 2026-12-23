/* STY — sổ tay người chơi (the_gioi/169 §3.5, đợt M3), điều đã biết về từng người, lọc tin, và phần người chơi thấy của the_gioi/156 F3 (bước 3.10). Tắt: ?st=0. Mọi số TẠM.
   - Điều đã biết nằm trong sổ biết chung S.biet: nguoi[id] = { cg: { v, n, ng, c }, cp: { mã công pháp: { v: tầng, … } }, cu: [mẩu đã bị bác] }
     tl[thế lực] = { mt: { v, dich, dai, n, ng, c }, nep: { tag: { n, ng, c } }, cap: { thế lực kia: { n, ng } }, cu: [] }. n = nguồn (chữ), ng = ngày biết, c = độ chắc (1 = tận mắt / nguồn chắc).
   - Ghi vào sổ chỉ ở lúc người chơi làm việc: tiếp xúc đủ quen, giao thủ, dò hỏi, nghe ngóng, dò tin. Vẽ sổ tay và thẻ CHỈ ĐỌC.
   - Đổi mục tiêu thế lực (156 §3.2): đạt, hoặc lâu không tiến được; thủ lĩnh cân nhắc mục tiêu mới qua CN. Mục tiêu mới nằm ở S.tgx.tl[k].mt (NTL.mucTieu đọc trước dữ liệu gốc).
     Thủ lĩnh mới lên (sự kiện 154 E1) chưa làm đổi mục tiêu: để sau. Nạp sau he/nguoi_dau.js. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.BIET || !window.TCG || !window.LOI || !window.TH || /[?&]st=0(&|$)/.test(location.search)) return;
  const CF = {
    quenCg: TCG.CF.nguong.chuDao, quenCp: TCG.CF.nguong.chinh,   // độ quen đủ để thấy cảnh giới / công pháp khi tiếp xúc
    keLech: 0.4,                                                // người kể ít hiểu thì nhầm: xác suất = keLech × (1 − độ hiểu)
    ngongXs: 0.5, ngongC: 0.6,                                   // nghe ngóng thường: xác suất nghe được chuyện thế lực, độ chắc
    cuMax: 3, dongMax: 40,                                      // mẩu đã bác giữ lại; số dòng mỗi mục
    ky: 12, toiThieu: 36, han: 120, buoc: 2, giau: 24, anGiu: 0   // đổi mục tiêu: xét mỗi năm; đạt sớm nhất sau 36 tháng; 120 tháng không tiến thì đổi; đạt = thêm 2 nơi / điểm; giàu = ngân khố 24 tháng chi
  };
  const STY = window.STY = { CF, dem: {} };
  const dem = k => { STY.dem[k] = (STY.dem[k] || 0) + 1; }, t = (k, b) => LOI.t('st.' + k, b), idx = () => TH.idx(), rb = (...a) => RNG.bam(['sty'].concat(a).join('|'));
  const ngam = () => !!(window.TG && TG.ngam), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const tenTL = k => (typeof FACT === 'function' && FACT(k)) || k, tenNut = n => (NODE[n] || {}).ten || n, tenTag = x => TCG.ten[x] || x;
  const kho = () => S.biet || (S.biet = {});

  // ---------- người ----------
  const PHAM = { ha: 1, trung: 2, thuong: 3, cuc: 4, than: 5 };
  // công pháp chính của một người: một tâm pháp và một bộ khác, phẩm cao, tầng cao (chỉ đọc sổ kĩ năng đã có, không gieo)
  const chinh = p => {
    if (!window.KN) return [];
    const L = Object.keys(p.kn || {}).map(id => ({ k: KN.get(id), id, v: p.kn[id].tang || 0 })).filter(x => x.k && x.v > 0).sort((a, b) => (PHAM[b.k.pham] || 0) - (PHAM[a.k.pham] || 0) || b.v - a.v || (a.id < b.id ? -1 : 1));
    return [L.find(x => x.k.loai === 'tam_phap'), L.find(x => x.k.loai !== 'tam_phap')].filter(Boolean);
  };
  // ghi một mẩu: điều tận mắt không bị lời kể đè; lời kể bị tận mắt bác thì giữ lại để gạch
  const nhap = (r, cu, moi, khac, loai, khoa) => {
    if (cu && cu.c >= 1 && moi.c < 1) return cu;
    if (cu && cu.c < 1 && moi.c >= 1 && khac(cu, moi)) { (r.cu || (r.cu = [])).push(Object.assign({ loai, khoa }, cu)); if (r.cu.length > CF.cuMax) r.cu.shift(); dem('bac'); }
    return moi;
  };
  const soNguoi = id => { const B = kho(), N = B.nguoi || (B.nguoi = {}); return N[id] || (N[id] = {}); };
  const khacV = (a, b) => a.v !== b.v;
  STY.ghiCg = (p, v, n, c) => { const r = soNguoi(p.id); r.cg = nhap(r, r.cg, { v, n, ng: S.ngay, c }, khacV, 'cg'); };
  STY.ghiCp = (p, kid, v, n, c) => { const r = soNguoi(p.id), L = r.cp || (r.cp = {}); L[kid] = nhap(r, L[kid], { v, n, ng: S.ngay, c }, khacV, 'cp', kid); };
  const thayTanMat = (p, n, caCp) => { STY.ghiCg(p, p.nac, n, 1); if (caCp) chinh(p).forEach(x => STY.ghiCp(p, x.id, x.v, n, 1)); };
  const nguoi = id => { const p = NPCS[id]; return p && !p.vo ? p : null; };

  // tiếp xúc trực tiếp đủ quen thì thấy
  const quen0 = TCG.themQuen;
  TCG.themQuen = function (id, loai) {
    const r = quen0.apply(this, arguments), p = nguoi(id);
    if (p && !ngam() && !p.chet && p.node === S.node && loai !== 'nghe_ngong' && loai !== 'nghe_ke') { const v = TCG.doQuen(p); if (v >= CF.quenCg) thayTanMat(p, t('nguon.quen'), v >= CF.quenCp); }
    return r;
  };
  // giao thủ thì biết cảnh giới
  if (typeof battle === 'function') {
    const b0 = window.battle;
    window.battle = function (kho_, ten, lv, o) { const p = o && o.npc != null ? nguoi(o.npc) : null, nac = p && p.nac, r = b0.apply(this, arguments); if (p && !ngam()) STY.ghiCg(p, nac, t('nguon.giao_thu'), 1); return r; };
  }
  // dò hỏi: người kể nói luôn cảnh giới (và công pháp nếu hiểu sâu) của người được hỏi
  const act0 = window.npcAct;
  if (typeof act0 === 'function') {
    window.npcAct = function (id, a) {
      if (!(typeof a === 'string' && a.startsWith('dh:'))) return act0.apply(this, arguments);
      const A = NPCS[id], X = nguoi(+a.slice(3)), truoc = A && X ? (A.keX || {})[X.id] : null, r = act0.apply(this, arguments);
      if (!A || !X || ngam() || truoc === S.ngay || (A.keX || {})[X.id] !== S.ngay) return r;   // không chịu kể
      const k = BIET.hieu(A, X); if (k < BIET.CF.hieu.chinh) return r;
      const c = Math.min(BIET.CF.cKeMax, k), n = t('nguon.ke', { ai: A.ten }), lech = rb('ke', A.id, X.id, idx()) < CF.keLech * (1 - k);
      const v = lech ? Math.max(1, X.nac + (rb('ke_h', A.id, X.id, idx()) < 0.5 ? -2 : 2)) : X.nac;
      STY.ghiCg(X, v, n, c); if (k >= BIET.CF.hieu.phu) chinh(X).forEach(x => STY.ghiCp(X, x.id, x.v, n, c));
      S.npcMsg = (S.npcMsg || '') + ' <span class="m">(' + esc(t('ke_cg', { cg: tenCg(v) })) + ')</span>'; dem('ke'); if (typeof render === 'function') render();
      return r;
    };
    if (window.DEMO) DEMO.npcAct = window.npcAct;
  }

  // ---------- thế lực: nghe đồn nếp, mục tiêu (L9: người ngoài chỉ đoán, có thể sai) ----------
  const DM = () => ((window.NTL && NTL.D) || {}).danh_muc || {};
  const coMT = k => !!(window.NTL && NTL.mucTieu(k).length);
  const tenMT = m => { const d = DM()[m.v || m.id]; let s = d ? d.ten : m.v || m.id; if (m.dich) s += ' ' + tenTL(m.dich); if (m.dai) s += ' ' + t('dai', { d: m.dai }); return s; };
  const soTL = k => { const B = kho(), L = B.tl || (B.tl = {}); return L[k] || (L[k] = {}); };
  const khacMT = (a, b) => a.v !== b.v || a.dich !== b.dich || a.dai !== b.dai;
  // nghe về thế lực k với độ chắc c từ nguồn n
  STY.ngheTL = (k, n, c, khoa) => {
    if (!coMT(k)) return null;
    const thang = idx(), r = soTL(k), that = NTL.mucTieu(k)[0], sai = c < 1 && rb('mt_sai', khoa, k, thang) >= c;
    let m = { v: that.id, dich: that.dich, dai: that.dai };
    if (sai) {
      const ds = Object.keys(DM()).filter(x => x !== that.id && !['dai_kiep', 'bao_thu', 'lat_do', 'doc_chiem'].includes(x)).sort();
      m = { v: ds[Math.floor(rb('mt_khac', khoa, k, thang) * ds.length)] };
    }
    const moi = { v: m.v, n, ng: S.ngay, c }; if (m.dich) moi.dich = m.dich; if (m.dai) moi.dai = m.dai;
    r.mt = nhap(r, r.mt, moi, khacMT, 'mt');
    const nep = NTL.nep(k); if (nep.length) (c >= 1 ? nep : [nep[Math.floor(rb('nep', khoa, k, thang) * nep.length)]]).forEach(x => { (r.nep || (r.nep = {}))[x] = { n, ng: S.ngay, c }; });
    const cap = NTL.capCua(k); if (cap.length) { const z = cap[Math.floor(rb('cap', khoa, k, thang) * cap.length)], kia = z.a === k ? z.b : z.a; (r.cap || (r.cap = {}))[kia] = { loai: z.loai, n, ng: S.ngay }; }
    dem('nghe_tl');
    const chu = t('nghe_mt', { the_luc: tenTL(k), mt: tenMT(moi) });
    if (typeof themTin === 'function') themTin({ t: chu, nguon: 'nghe_ngong', ro: c >= 1, node: S.node, khoa: 'mt:' + k });
    if (typeof log === 'function') log(chu, 'm');
    return moi;
  };
  // thế lực có mặt ở nút đang đứng (khapNuoc: mọi thế lực của nước này)
  const oDay = khapNuoc => {
    const ds = new Set();
    if (khapNuoc) { const qg = (NODE[S.node] || {}).quoc_gia; for (const k in (S.tgx && S.tgx.tl) || {}) { const h = ((DATA.thu_the_luc || {})[k] || {}).quoc_gia; if (!h || h === qg) ds.add(k); } }
    else { const n = NODE[S.node] || {}; (n.the_luc || []).forEach(k => ds.add(k)); if (window.SHU) [SHU.chi(S.node), SHU.hc(S.node)].forEach(k => k && ds.add(k)); }
    return [...ds].filter(k => coMT(k) && !(S.thanh_vien || {})[k]).sort();
  };
  const ngheODay = (cach, n, c, khapNuoc) => { const ds = oDay(khapNuoc); if (!ds.length) return null; const khoa = [cach, S.node, S.ngay].join(':'); return STY.ngheTL(ds[Math.floor(rb('chon', khoa) * ds.length)], n, c, khoa); };
  const nghe0 = BIET.nghe;
  BIET.nghe = function (node) { const r = nghe0.apply(this, arguments); if (!ngam() && node === S.node && rb('ngong', node, S.ngay) < CF.ngongXs) ngheODay('ngong', t('nguon.don'), CF.ngongC); return r; };
  if (window.TL && TL.do) {
    const do0 = TL.do;
    TL.do = function (xs, o) { const r = do0.apply(this, arguments), cach = o && o.cach; if (!ngam() && ['quan', 'khat', 'thien_nhi'].includes(cach)) ngheODay(cach, t('nguon.' + cach), TL.CF.tin[cach], cach === 'thien_nhi'); return r; };
  }

  // ---------- đổi mục tiêu (156 §3.2) ----------
  const NHO_MT = ['giu_lang', 'lam_giau', 'mo_rong'], nho = k => /^DP-/.test(k);
  const GIU = ['giu_dao_thong', 'bao_ho_dan', 'giu_lang'];
  if (window.CN) {
    const hd = (m, loi, hai) => CN.dangKyHD('tl_mt_' + m, { loi, hai, nhieu: c => (c.M || 0) * 0.5 });
    hd('giu_dao_thong', ['tl_doan_ket'], []); hd('mo_rong', ['tl_suc'], ['tl_ton']); hd('doc_chiem', ['tl_thu', 'tl_suc'], ['tl_ton']); hd('lam_giau', ['tl_thu'], []);
    hd('bao_thu', ['tl_uy'], ['tl_rui_ro']); hd('vo_lam', ['tl_uy'], []); hd('bao_ho_dan', ['tl_an_dan'], []); hd('lat_do', ['tl_suc', 'tl_uy'], ['tl_rui_ro']);
    hd('truyen_dao', ['tl_doan_ket'], ['tl_ton']); hd('giu_lang', ['tl_an_dan'], []);
  }
  // số nơi mỗi thế lực chi phối, tính trong lượt xét (không nhớ ngoài S)
  const demNoi = () => { const r = {}; for (const id in NODE) { const k = SHU.chi(id); if (k) r[k] = (r[k] || 0) + 1; } return r; };
  const anNoi = (k, noi) => { let s = 0, n = 0; for (const id in (S.tgx.nut || {})) if (SHU.chi(id) === k || SHU.hc(id) === k) { s += S.tgx.nut[id].an || 0; n++; } return n ? Math.round(s / n) : 0; };
  const diemDai = (k, dai_) => ((window.TN && TN.diem) || []).filter(d => S.chuDiem && S.chuDiem[d.id] && S.chuDiem[d.id].k === k && STL.daiDiem(d).some(z => z[0] === dai_)).length;
  // số đo tiến độ: càng lớn càng gần mục tiêu; null = chưa đo được (đứng đầu võ lâm cần đại hội, 154 E2)
  STY.do = (k, m, noi) => {
    const s = S.tgx.tl[k]; noi = noi || demNoi();
    switch (m.id) {
      case 'giu_dao_thong': return Math.round(s.dk == null ? 100 : s.dk);
      case 'bao_ho_dan': case 'giu_lang': return anNoi(k, noi);
      case 'mo_rong': return noi[k] || 0;
      case 'doc_chiem': return diemDai(k, m.dai);
      case 'lam_giau': return Math.floor((s.bac || 0) / Math.max(1, s.m || 1));
      case 'bao_thu': case 'lat_do': return -(noi[m.dich] || 0);
      case 'truyen_dao': return (s.cs || []).length;
      default: return null;
    }
  };
  const datMT = (k, m, v0, v) => {
    if (GIU.includes(m.id)) return false;                                  // mục tiêu «giữ» không có đích để đạt
    if (m.id === 'lam_giau') return v >= CF.giau && v > v0;
    if (m.id === 'bao_thu') return v > v0 || !!((S.tgx.tl[m.dich] || {}).suy);
    if (m.id === 'lat_do') return v > v0;
    return v >= v0 + (nho(k) ? 1 : CF.buoc);
  };
  const tienMT = (m, v0, v) => (GIU.includes(m.id) ? v >= v0 - CF.anGiu : v > v0);
  // mục tiêu thường gặp ở thế lực cùng lĩnh vực; báo thù, lật đổ cần kẻ thù; độc chiếm cần đang giữ điểm
  STY.ungVien = k => {
    const s = S.tgx.tl[k], cu = NTL.mucTieu(k).map(m => m.id), lv = ((DATA.thu_the_luc || {})[k] || {}).linh_vuc;
    const ids = new Set(cu.slice(1));
    if (nho(k)) NHO_MT.forEach(x => ids.add(x));
    else for (const q in NTL.D.the_luc) if (lv && !nho(q) && ((DATA.thu_the_luc || {})[q] || {}).linh_vuc === lv) NTL.D.the_luc[q].mt.forEach(m => ids.add(m.id));
    if (ids.size < 2) ['lam_giau', 'mo_rong', 'giu_dao_thong'].forEach(x => ids.add(x));
    ids.delete(cu[0]); ids.delete('dai_kiep');
    const thu = NTL.capCua(k).filter(z => z.loai === 'kinh_dich').map(z => (z.a === k ? z.b : z.a)).filter(q => S.tgx.tl[q]).sort();
    const dai_ = [1, 2, 3, 4].map(d => [d, diemDai(k, d)]).sort((a, b) => b[1] - a[1])[0];
    return [...ids].sort().map(id => {
      if (id === 'bao_thu' || id === 'lat_do') return thu.length ? { id, dich: thu[Math.floor(rb('thu', k, idx()) * thu.length)] } : null;
      if (id === 'doc_chiem') return dai_[1] ? { id, dai: dai_[0] } : null;
      return s ? { id } : null;
    }).filter(Boolean);
  };
  STY.doiMT = (k, vi) => {
    const s = S.tgx.tl[k], ds = STY.ungVien(k); if (!ds.length || !window.TLQY || !window.CN) return null;
    const a = TLQY.nguoi(k), M = Math.max(1, s.m || 1), thang = idx(), it = (s.bac || 0) < 3 * M ? 1 : 0, lung = (s.dk == null ? 100 : s.dk) < 60 ? 1 : 0;
    const ctx = { M, thu: M * (1 + it), suc: M * (1.3 - it), an: M, dk: M * (0.8 + lung), uy: M, ton: M * 0.5 * (1 + it), rui: M * 0.6 };
    let tot = null;
    for (const m of ds) { const d = CN.xet(a, 'tl_mt_' + m.id, Object.assign({ khoa: 'mt|' + k + '|' + thang }, ctx)).diem; if (d != null && (!tot || d > tot.d)) tot = { m, d }; }
    if (!tot) return null;
    const cu = NTL.mucTieu(k), phu = cu.slice(1).find(m => m.id !== tot.m.id);
    s.mt = phu ? [tot.m, phu] : [tot.m]; delete s.mtv; dem('doi_mt'); dem('doi_' + vi);
    if (!ngam() && (S.thanh_vien || {})[k] && typeof log === 'function') log(t('doi_mt', { the_luc: tenTL(k), mt: tenMT(tot.m) }), 'm');
    return tot.m;
  };
  STY.thangMT = () => {
    if (!window.NTL || !window.SHU || !S.tgx || !S.tgx.tl || /[?&]mt=0(&|$)/.test(location.search)) return;
    const thang = idx(); if (S.tgx.mtT === thang) return; S.tgx.mtT = thang;
    let noi = null;
    for (const k of Object.keys(S.tgx.tl).sort()) {
      if ((thang + Math.floor(RNG.bam('mtk|' + k) * CF.ky)) % CF.ky) continue;
      const s = S.tgx.tl[k], m = NTL.mucTieu(k)[0]; if (!m) continue;
      const v = STY.do(k, m, noi || (noi = demNoi())); if (v == null) continue;
      if (!s.mtv || s.mtv[2] !== m.id) { s.mtv = [thang, v, m.id]; continue; }
      const tuoi = thang - s.mtv[0];
      if (tuoi >= CF.toiThieu && datMT(k, m, s.mtv[1], v)) STY.doiMT(k, 'dat');
      else if (tuoi >= CF.han) { if (tienMT(m, s.mtv[1], v)) s.mtv = [thang, v, m.id]; else STY.doiMT(k, 'bai'); }
    }
  };
  const th0 = TH.npcThang; TH.npcThang = function () { const r = th0.apply(this, arguments); STY.thangMT(); return r; };

  // ---------- đọc và vẽ (CHỈ ĐỌC) ----------
  const tenCg = v => (window.CG ? CG.nhan(v) : 'nấc ' + v);
  const luc = ng => (typeof mocThang === 'function' ? mocThang(ng) : ng);
  const nguonLuc = e => `<span class="m">[${esc(e.n)} · ${esc(luc(e.ng))}]</span>`;
  const gach = h => `<span style="text-decoration:line-through;text-decoration-color:#a8321f;opacity:.7">${h}</span>`;
  const chac = (e, h) => (e.c < 1 ? t('nghe_noi', { gi: h }) : h);
  const tenCp = (id, v) => t('cp_tang', { ten: ((window.KN && KN.get(id)) || {}).ten || id, tang: v });
  // điều đã biết về một người (bản sao, sửa không đụng sổ)
  STY.ve = p => { const r = (((S.biet || {}).nguoi) || {})[p.id] || {}; return { cg: r.cg ? Object.assign({}, r.cg) : null, cp: Object.keys(r.cp || {}).map(id => Object.assign({ id }, r.cp[id])), cu: (r.cu || []).slice() }; };
  STY.dongNguoi = (p, coNguon) => {
    const x = STY.ve(p), ng = e => (coNguon ? ' ' + nguonLuc(e) : '');
    const cg = x.cg ? esc(chac(x.cg, tenCg(x.cg.v))) + ng(x.cg) : esc(t('chua_ro'));
    const cp = x.cp.length ? x.cp.map(e => esc(chac(e, tenCp(e.id, e.v))) + ng(e)).join(', ') : esc(t('chua_ro'));
    const cu = coNguon ? x.cu.map(e => ' ' + gach(esc(e.loai === 'cg' ? tenCg(e.v) : tenCp(e.khoa, e.v))) + ' ' + nguonLuc(e)).join('') : '';
    return `<span class="m">${esc(t('cg'))}:</span> ${cg} · <span class="m">${esc(t('cp'))}:</span> ${cp}${cu}`;
  };
  const muc = (ten, ds) => (ds.length ? `<h3>${esc(t(ten))}</h3>` + ds.slice(0, CF.dongMax).map(h => `<div style="margin:3px 0;font-size:13px">${h}</div>`).join('') + (ds.length > CF.dongMax ? `<div class="m">${esc(t('con', { n: ds.length - CF.dongMax }))}</div>` : '') : '');
  const ddN = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [];
  const nguonNoi = n => (n === 'don' ? t('nguon.don') : n === 'ke' ? t('nguon.ke_chung') : n || t('nguon.don'));
  const noiBiet = () => {
    const ra = [], da = new Set(), nghe = BIET.so(S, 'noi'), lay = k => { const j = k.indexOf(':'), n = k.slice(0, j), d = ddN(n).find(d => d.id === k.slice(j + 1)); return d && NODE[n] ? { n, d, ten: `<b>${esc(d.ten)}</b> <span class="m">@${esc(tenNut(n))}</span>` } : null; };
    Object.keys(nghe).sort((a, b) => (nghe[b].t || 0) - (nghe[a].t || 0)).forEach(k => { const x = lay(k), e = nghe[k]; if (!x) return; da.add(k); const h = e.sai ? gach(x.ten) + ' ' + esc(t('noi_sai')) : esc(t('noi_nghe')) + ' ' + x.ten; ra.push(`${h} ${nguonLuc({ n: nguonNoi(e.n), ng: (e.t || 0) * 30 + 1 })}`); });
    Object.keys(S.dd_lo || {}).sort().forEach(k => { const x = lay(k); if (x && !da.has(k)) { da.add(k); ra.push(`${x.ten} <span class="m">· ${esc(t('noi_biet'))}</span>`); } });
    for (const n in DATA.dia_diem) if (NODE[n] && BIET.co(n)) ddN(n).forEach(d => { const k = n + ':' + d.id; if (!da.has(k) && BIET.kin(n, d) > 0 && BIET.noi(S, n, d) === 2) ra.push(`${lay(k).ten} <span class="m">· ${esc(t('noi_trong'))}</span>`); });
    const don = Object.keys(S.sm || {}).filter(n => S.sm[n] === 1 && NODE[n]).sort();
    if (don.length) ra.push(`<span class="m">${esc(t('noi_don'))}:</span> ${don.map(n => esc(tenNut(n))).join(', ')}`);
    return ra;
  };
  // chỉ hiện hành động tìm được tên gọi (không đưa mã ra chữ)
  const tenHd = k => { const a = typeof DD_ACT !== 'undefined' && DD_ACT.find(x => x.k === 'hd_' + k); try { return a ? (typeof a.label === 'function' ? a.label() : a.label) : ''; } catch (e) { return ''; } };
  const hanhDong = () => { const o = BIET.so(S, 'hd'); return Object.keys(o).filter(k => !o[k].sai && tenHd(k)).sort().map(k => `<b>${esc(tenHd(k))}</b> ${nguonLuc({ n: o[k].n, ng: (o[k].t || 0) * 30 + 1 })}`); };
  const CAP = () => ({ kinh_dich: t('cap.kinh_dich'), dong_minh: t('cap.dong_minh'), no_cu: t('cap.no_cu'), canh_tranh: t('cap.canh_tranh') });
  STY.theLuc = () => {
    const B = ((S.biet || {}).tl) || {}, TV = S.thanh_vien || {}, C = CAP(), thuoc = k => !!TV[k];
    return [...new Set(Object.keys(TV).filter(k => TV[k]).concat(Object.keys(B), Object.keys(S.qh || {})))].filter(coMT).sort((a, b) => thuoc(b) - thuoc(a) || (B[b] ? 1 : 0) - (B[a] ? 1 : 0) || (a < b ? -1 : 1)).map(k => {
      const r = B[k] || {}, q = (S.qh || {})[k]; let nep, mt, cap, cu = (r.cu || []).map(e => ' ' + gach(esc(tenMT(e))) + ' ' + nguonLuc(e)).join('');
      if (thuoc(k)) {   // người trong cuộc biết đúng; lời đồn cũ không khớp thì gạch
        const that = NTL.mucTieu(k);
        nep = NTL.nep(k).map(x => esc(tenTag(x))).join(', '); mt = that.map(m => esc(tenMT(m))).join(', ') + ` <span class="m">[${esc(t('nguon.trong'))}]</span>`;
        if (r.mt && khacMT(r.mt, { v: that[0].id, dich: that[0].dich, dai: that[0].dai })) cu += ' ' + gach(esc(tenMT(r.mt))) + ' ' + nguonLuc(r.mt);
        cap = NTL.capCua(k).map(z => esc(C[z.loai] + ' ' + tenTL(z.a === k ? z.b : z.a)));
      } else {
        nep = Object.keys(r.nep || {}).map(x => esc(chac(r.nep[x], tenTag(x)))).join(', ');
        mt = r.mt ? esc(chac(r.mt, tenMT(r.mt))) + ' ' + nguonLuc(r.mt) : '';
        cap = Object.keys(r.cap || {}).sort().map(x => esc(C[r.cap[x].loai] + ' ' + tenTL(x)) + ' ' + nguonLuc(r.cap[x]));
      }
      return `<b>${esc(tenTL(k))}</b>${q ? ` <span class="m">· ${esc(t('quan_he', { hc: q.hc, th: q.th }))}</span>` : ''}<br><span class="m">${esc(t('nep'))}:</span> ${nep || esc(t('chua_ro'))} · <span class="m">${esc(t('muc_tieu'))}:</span> ${mt || esc(t('chua_ro'))}${cu}${cap.length ? '<br>' + cap.join(' · ') : ''}`;
    });
  };
  // bãi săn: tin thú hoạn người chơi đã nghe (tin lan có đúng sai riêng)
  const baiSan = () => Object.values(S.tin_tg || {}).filter(x => x.nc != null && /_thu_hoan$/.test(x.id)).sort((a, b) => b.nc - a.nc || (a.id < b.id ? -1 : 1)).map(x => {
    const tin = (Array.isArray(S.tin) ? S.tin : []).find(y => y.khoa === 'tl_' + x.id), chu = tin ? tin.t : x.t;
    return (tin && tin.st === 'sai' ? gach(esc(chu)) : esc(chu)) + ' ' + nguonLuc({ n: t('nguon.tin'), ng: x.nc });
  });
  const dsNguoi = () => {
    const B = S.biet || {}, ids = new Set(Object.keys(B.nguoi || {}).map(Number));
    Object.keys(B).forEach(k => { if (/^\d+$/.test(k) && Object.keys(B[k]).length) ids.add(+k); });
    Object.keys(S.quen || {}).forEach(k => { if (S.quen[k] >= CF.quenCg) ids.add(+k); });
    return [...ids].filter(nguoi).sort((a, b) => ((S.quen || {})[b] || 0) - ((S.quen || {})[a] || 0) || a - b).map(id => {
      const p = NPCS[id], tag = B[id] || {}, tc = Object.keys(tag).map(x => { const e = tag[x], h = esc(t('nghe_noi', { gi: tenTag(x) })); return (e.sai ? gach(h) : h) + ' ' + nguonLuc({ n: e.n, ng: e.ngay }); }).join(', ');
      return `<b>${esc(p.ten)}</b> <span class="m">${esc(p.cv || '')}${p.chet ? ' · ' + esc(t('mat')) : ''}</span><br>${STY.dongNguoi(p, true)}${tc ? `<br><span class="m">${esc(t('tinh'))}:</span> ${tc}` : ''}`;
    });
  };
  STY.html = () => muc('muc.noi', noiBiet()) + muc('muc.hanh_dong', hanhDong()) + muc('muc.the_luc', STY.theLuc()) + muc('muc.san', baiSan()) + muc('muc.nguoi', dsNguoi()) || `<span class="m">${esc(t('trong'))}</span>`;

  // ---------- lọc tin ----------
  STY.LOC = ['all', 'quen', 'tl', 'noi'];
  STY.nhanLoc = () => STY.LOC.map(k => [k, t('loc.' + k)]);
  STY.locTin = (ds, loai) => {
    if (!loai || loai === 'all') return ds;
    if (loai === 'noi') return ds.filter(x => x.node === S.node);
    let ten;
    if (loai === 'quen') { const B = S.biet || {}; ten = [...new Set(Object.keys(S.quen || {}).concat(Object.keys(B.nguoi || {}), Object.keys(B).filter(k => /^\d+$/.test(k))))].map(nguoi).filter(Boolean).map(p => p.ten); }
    else ten = Object.keys((S.tgx && S.tgx.tl) || {}).map(tenTL);
    return ds.filter(x => ten.some(n => n && String(x.t).includes(n)));
  };
})();
