/* GIA ĐÌNH XẤU ĐI (the_gioi/132 mục cuối, 2026-12-18): nhiều đạo lữ, ghen, cãi vã, bỏ nhau, cha mẹ áp đặt, từ mặt.
   Quyết định do BOT cân nhắc qua CHON (hanh_dong.json, hành động gd_*, ai: npc_gd): điểm = công thức tag × bối cảnh (hảo cảm, độ hợp, cùng nơi, túng, dịp).
   Chỉ người lớn (con dưới 18 chỉ là bản ghi). Đạo lữ chính: p.dl; đạo lữ khác: S.gd.tinh['a|b'] = { t, biet }. Tắt: ?gdx=0. Số tạm (GDX.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || !window.TH || !window.CHON || /[?&]gdx=0(&|$)/.test(location.search)) return;
  const CF = { giamBo: 30, giamLy: 50, toiDa: 3, aThem: 45, lo: 0.15, loXa: 0.03, chapA: 55, chiaA: 35, tuMatA: 15, hoaA: 40, caiA: 12, lanhA: 6, troi: 2, aThemDon: 30, thuongKem: 2, keo: 0.3, gian: 12, rmA: 60, rmToiDa: 3, rmCach: 3, gtCach: 6, gtA: 50, gtB: 40, gtDoi: 14, sanVC: 55, sanCon: 50, sanAnh: 35 };   // tạm
  const GDX = window.GDX = { CF };
  const rb = (...a) => RNG.bam(['gdx', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo;
  const tg = (p, k) => (p.tag_w || {})[k] || 0;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const bond = (a, b) => (window.QH ? QH.cap(a, b) : null);
  const quy = (a, b) => { const z = bond(a, b); return z ? z.a || 0 : 0; };   // QH.cap tạo bond với hảo cảm gốc theo nhãn (đạo lữ…), đọc thẳng S.bond sẽ thấy 0
  const doi = (a, b, n) => { for (const [x, y] of [[a, b], [b, a]]) { const z = bond(x, y); if (z) z.a = cl((z.a || 0) + n, 0, 100); } };
  // cãi: giảm quý nhau và ghi tháng cãi gần nhất của cặp; dứt tình / từ mặt chỉ có lý do khi vừa cãi (hảo cảm thấp vì xa nhau lâu thì chỉ nhạt đi)
  const kc = (a, b) => [a.id, b.id].sort().join('|');
  const cai = (a, b, n) => { doi(a, b, -n); (S.gd.gian || (S.gd.gian = {}))[kc(a, b)] = TH.idx(); };
  const vuaCai = (a, b) => { const t = (S.gd.gian || {})[kc(a, b)]; return t != null && TH.idx() - t <= CF.gian; };
  const han = (a, b, n) => { const z = bond(a, b); if (z) z.h = Math.min(100, (z.h || 0) + n); };
  const bao = (t, node) => { if (window.XH && XH.ghi) XH.ghi(t, node); };
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const ten = p => (p === S ? 'bạn' : p.ten);
  GDX.chon = (p, tag, boi) => chonGd(p, tag, boi);
  const hop = (p, q) => cl(2 * QH.hop(p, q), -1, 1);

  // ---- bot cân nhắc: CHON giữa các hành động gd_* với bối cảnh boi ----
  let dem_r = 0;
  const chonGd = (p, tag, boi) => {
    const ds = Object.keys(boi), w = Object.assign({ gd_nen: 1 }, p.tag_w || {}), r = () => { const g = S.gd; if (!g) return rb('c', p.id, tag, dem_r++); const n = g.rn || 0; g.rn = n + 1; return rb('c', p.id, tag, n); };   // bộ đếm lưu trong S.gd (biến module không được chụp / khôi phục → lệch sau khôi phục)
    if (window.CNG && !(window.CF_GD && CF_GD.cu)) { const cx = CNG.chon(p, tag, boi); if (cx !== undefined) return cx; }   // 139 G.12: cân nhắc lợi − hại qua CN (cn_gd.js)
    return CHON.chon({ ds, w, x: {}, ct: CHON.CT, boi, r });
  };

  // ---- tính chung tình: gán một lần theo hạt, không đụng bộ sinh tính cách ----
  const gan1 = p => { if (p.tinhAi) return; p.tinhAi = 1; const w = p.tag_w || (p.tag_w = {}); if (w.phong_tung || w.chung_tinh) return;
    if (RNG.bam('chung|' + p.id) < 0.2 + 0.3 * tg(p, 'trung_thanh') + 0.2 * tg(p, 'thuong_gia_dinh')) w.chung_tinh = 1; };

  // ---- đạo lữ khác ----
  const ds = () => (S.gd.tinh || (S.gd.tinh = {}));
  const khoa = (a, b) => [String(a), String(b)].sort().join('|');
  const tach = k => k.split('|').map(x => (x === 'nc' ? 'nc' : +x));
  let chi = {};
  const dung = () => { chi = {}; Object.keys(ds()).forEach(k => { const [a, b] = tach(k); (chi[a] || (chi[a] = [])).push(b); (chi[b] || (chi[b] = [])).push(a); }); };
  GDX.khac = id => (S.gd ? (dung(), chi[id] || []) : []);
  GDX.so = id => GDX.khac(id).length + ((id === 'nc' ? S.nm && S.nm.dl : NPCS[id] && NPCS[id].dl) != null ? 1 : 0);
  GDX.them = (a, b) => { ds()[khoa(a, b)] = { t: TH.idx(), biet: [] }; dung(); dem('them_dl'); };
  const bot = (a, b) => { delete ds()[khoa(a, b)]; dung(); if (a === 'nc' || b === 'nc') { const q = nguoi(a === 'nc' ? b : a); if (q) { delete q.dlCua; delete q.qhR; } } };
  const soCua = p => (chi[p.id] || []).length + (p.dl != null ? 1 : 0) + (p.dlCua != null ? 1 : 0);

  // dịp: dư bạc, xa người kia, người kia đã nguội
  const dip = (p, a) => { let d = 0; if ((p.bac || 0) >= SK.luong(p) * 6) d += 0.3; const v = p.dl != null && NPCS[p.dl]; if (v && v.node !== p.node) d += 0.3; if (a < 40) d += 0.4; if (SK.lon(p.node)) d += 0.1; return d; };
  const timThem = (p, tai) => {
    if (p.dl == null || p.dlCua != null || soCua(p) >= CF.toiDa) return;
    const vc = NPCS[p.dl], a0 = vc ? quy(p, vc) : 50;
    let best = null, v0 = CF.aThem - 1;
    for (const q of (tai[p.node] || [])) {
      if (q === p || q.gioi === p.gioi || q.id === p.dl || (chi[p.id] || []).includes(q.id) || q.dlCua != null || GD.huyet(p, q) || soCua(q) >= CF.toiDa) continue;
      const v = quy(p, q) + hop(p, q) * 10 + rb('ai', p.id, q.id) * 10; if (v > v0) { v0 = v; best = q; }
    }
    if (!best) return;
    if (chonGd(p, 'dt', { gd_binh_yen: 1 + a0 / 60, gd_di_tinh: 0.3 + dip(p, a0) }) !== 'gd_di_tinh') return;
    // người kia: đã có đôi thì cũng phải tự cân nhắc; độc thân thì nhận khi đủ quý
    const q = best, aq = q.dl != null && NPCS[q.dl] ? quy(q, NPCS[q.dl]) : null;
    if (aq != null ? chonGd(q, 'dt', { gd_binh_yen: 1 + aq / 60, gd_di_tinh: 0.3 + dip(q, aq) }) !== 'gd_di_tinh' : quy(q, p) < CF.aThemDon) return;
    GDX.them(p.id, q.id); doi(p, q, 20); const k = relKey(p.id, q.id); if (!REL[k]) REL[k] = 'dao_lu';
    if (window.SU) SU.ghi('dao_lu', p, q, p.node, {});
  };

  // ---- bị lộ và phản ứng của người bị phụ ----
  const ghen = () => {
    for (const k of Object.keys(ds())) {
      const rec = ds()[k]; if (!rec) continue; const [i, j] = tach(k), a = nguoi(i), b = nguoi(j);
      if (!a || !b || a.chet || b.chet) { bot(i, j); continue; }
      for (const [x, y] of [[a, b], [b, a]]) {   // x phụ m với y
        const ix = x === S ? 'nc' : x.id, iy = y === S ? 'nc' : y.id;
        const lq = [x === S ? S.nm && S.nm.dl : x.dl].concat(chi[ix] || []).filter(v => v != null && v !== iy && v !== 'nc');
        for (const im of lq) {
          const m = NPCS[im]; if (!song(m) || !ds()[k]) continue;
          if (!rec.biet.includes(im)) { const cung = m.node === x.node; if (rb('lo', k, im) >= (cung ? CF.lo : CF.loXa)) continue; rec.biet.push(im); dem('lo'); if (x === S) log(`${m.ten} đã biết chuyện bạn với ${ten(y)}.`, 'b'); }
          if (rec['x' + im] === TH.idx() || rec['c' + im]) continue; rec['x' + im] = TH.idx();
          phanUng(m, x, y, k);
        }
      }
    }
  };
  const phanUng = (m, x, y, k) => {
    const ay = y === S ? 0 : quy(m, y), ax = quy(m, x);
    const rec = ds()[k] || {}; if (y !== S && ay >= CF.chapA) { rec['c' + m.id] = 1; dem('chap_nhan'); return; }   // đủ quý nhau thì chấp nhận nhau
    const cungY = y !== S && y.node === m.node && !(m.bt > 0) && !(y.bt > 0);
    const c = chonGd(m, 'gh' + k, { gd_ghen_cai: 0.6 + (100 - ax) / 100, gd_ghen_danh: cungY ? 0.5 + (100 - ay) / 100 : 0.05, gd_chap_nhan: 0.4 + ay / 60 + ax / 100, gd_dut_tinh: 0.2 + Math.max(0, (40 - ax) / 40) * 2 });
    if (c === 'gd_chap_nhan') { rec['c' + m.id] = 1; dem('chap_nhan'); }
    else if (c === 'gd_ghen_danh' && window.XH && XH.thach) { dem('danh_ghen'); han(m, y, 20); XH.thach(m, y, m.node); }
    else if (c === 'gd_dut_tinh') { dem('dut'); if (x === S) { if (S.nm && S.nm.dl === m.id) { S.nm.dl = null; delete m.dlCua; delete m.qhR; delete m.vc; log(`${m.ten} dứt tình với bạn.`, 'b'); } } else if (m.dl === x.id) boNhau(m, x); else bot(x.id, m.id); }
    else if (x === S) { m.hc = Math.max(0, (m.hc || 0) - 10); dem('cai_ghen'); log(`${m.ten} làm ầm lên vì ${ten(y)}.`, 'b'); }
    else { cai(m, x, CF.caiA); if (y !== S) han(m, y, 10); dem('cai_ghen'); }
  };

  // ---- bỏ nhau: ra khỏi nhà chung ----
  const boNhau = (p, q) => {
    const cuoi = p.vc; p.dl = q.dl = null; delete p.vc; delete q.vc; delete p.dlT; delete q.dlT; delete REL[relKey(p.id, q.id)]; han(p, q, 15); han(q, p, 15); for (const [x, y] of [[p, q], [q, p]]) { const z = window.QH && QH.cap(x, y); if (z) z.a = Math.max(0, (z.a || 0) - (cuoi ? CF.giamLy : CF.giamBo)); }
    const h = p.nhaO && S.gd.nha && S.gd.nha[p.nhaO];
    if (h && q.nhaO === p.nhaO) { const di = h.ds[0] === p.id ? q : p; h.ds = h.ds.filter(v => v !== di.id); delete di.nhaO; }
    dem(cuoi ? 'ly' : 'chia_tay'); if (cuoi) bao(`${p.ten} và ${q.ten} bỏ nhau.`, p.node);
  };

  // ---- một quan hệ gần (p nghĩ về q): vợ chồng / đạo lữ / cha mẹ con ----
  // loai: 'dl' (người yêu, vợ chồng) hoặc 'cm' (cha mẹ con đã lớn)
  const quanHe = (p, q, loai) => {
    const a = quy(p, q), h = hop(p, q), cung = p.node === q.node, tui = loai === 'dl' && (p.bac || 0) < SK.luong(p) * 0.5;
    const cat = loai === 'dl' ? 'gd_chia_tay' : 'gd_tu_mat', nguong = loai === 'dl' ? CF.chiaA : CF.tuMatA;
    if (cung) doi(p, q, h * CF.troi / 2 + CF.keo * (1 + tg(p, 'thuong_gia_dinh')));   // ở chung: hợp thì thân dần, khắc thì nguội dần; tình nghĩa gia đình kéo lại một chút
    const lanh = (a < 75 ? 0.15 + (75 - a) / 75 : 0.1) * (cung ? 1 : 0.05);
    const boi = { gd_binh_yen: 1 + a / 100, gd_cai: cung ? Math.max(0.02, 0.25 + Math.max(0, (70 - a) / 70) * 0.9 - 0.3 * h + (tui ? 0.35 : 0)) : 0.03, gd_lam_lanh: lanh };
    if (a < nguong) boi[cat] = (nguong - a) / nguong * 1.5 * (vuaCai(p, q) ? 1 : 0.1);
    const c = chonGd(p, loai + q.id, boi);
    if (c === 'gd_cai') { cai(p, q, CF.caiA); dem(loai === 'dl' ? 'cai' : 'cai_cha_me'); }
    else if (c === 'gd_lam_lanh') { doi(p, q, CF.lanhA); dem('lam_lanh'); }
    else if (c === 'gd_chia_tay') boNhau(p, q);
    else if (c === 'gd_tu_mat') { (p.tuMat || (p.tuMat = [])).push(q.id); (q.tuMat || (q.tuMat = [])).push(p.id); han(p, q, 15); han(q, p, 15); dem('tu_mat'); bao(`${p.ten} và ${q.ten} từ mặt nhau.`, p.node); }
  };
  // đã từ mặt: ở cùng nơi, đủ hàn gắn thì làm hoà
  const hoaGiai = (p, q) => {
    if (p.node !== q.node) return; const a = quy(p, q);
    if (chonGd(p, 'hoa' + q.id, { gd_binh_yen: 1.2, gd_lam_lanh: 0.15 + Math.max(0, a - 5) / 40 }) !== 'gd_lam_lanh') return;
    doi(p, q, CF.lanhA * 2); dem('lam_lanh');
    if (quy(p, q) >= CF.hoaA && quy(q, p) >= CF.hoaA) { p.tuMat = p.tuMat.filter(v => v !== q.id); q.tuMat = (q.tuMat || []).filter(v => v !== p.id); dem('lam_hoa'); }
  };

  // ---- cha mẹ áp đặt chuyện người yêu của con lớn; con nghe hoặc cãi lại ----
  const apDat = (m, c) => {
    const q = c.dl != null && !c.vc && NPCS[c.dl]; if (!song(q) || c.apDat === q.id) return;
    const kem = (q.nac || 1) <= (m.nac || 1) - CF.thuongKem || (q.bac || 0) < (m.bac || 0) / 2;
    if (chonGd(m, 'ad' + c.id, { gd_binh_yen: 1.2, gd_ap_dat: kem ? 1.4 : 0.15 }) !== 'gd_ap_dat') return;
    c.apDat = q.id; dem('ap_dat'); const am = quy(c, m);
    const tl = chonGd(c, 'tl' + m.id, { gd_nghe_loi: 0.5 + am / 60, gd_cai_loi: 0.5 + Math.max(0, 60 - am) / 60 });
    if (tl === 'gd_nghe_loi') { boNhau(c, q); doi(c, m, -2); }
    else { cai(c, m, CF.caiA * 2); dem('cai_cha_me'); bao(`${c.ten} cãi lời ${m.ten}, không chịu dứt với ${q.ten}.`, c.node); }
  };

  // ---- giới thiệu: người thân / bạn quý một người độc thân, quen một người khác giới hợp tính cùng nơi, bắc cầu cho hai bên ----
  const doc = q => song(q) && q.dl == null && q.dlCua == null && !(window.QHN && QHN.tang(q));
  const gioiThieu = (p, tai) => {
    if ((TH.idx() + p.id) % CF.gtCach) return;   // mỗi người chỉ xét lần này mỗi nửa năm, lệch pha theo người
    const ung = (GD.coNha(p) ? GD.than(p).map(z => z.q) : []).concat((tai[p.node] || []).filter(q => quy(p, q) >= CF.gtA)).filter(q => q !== p && doc(q) && NODE[q.node] && quy(p, q) >= CF.gtA);
    if (!ung.length) return;
    const A = ung[Math.floor(rb('gta', p.id) * ung.length)]; let B = null, v0 = -1;
    for (const q of (tai[A.node] || [])) { if (q === A || q === p || q.gioi === A.gioi || !doc(q) || GD.huyet(A, q) || REL[relKey(A.id, q.id)] || quy(p, q) < CF.gtB || hop(A, q) < -0.3) continue; const v = hop(A, q) + quy(p, q) / 100; if (v > v0) { v0 = v; B = q; } }
    if (!B || quy(A, B) >= CF.gtDoi) return;
    if (chonGd(p, 'gt' + A.id, { gd_binh_yen: 1.2, gd_gioi_thieu: 0.5 + 0.3 * quy(p, A) / 100 + 0.3 * quy(p, B) / 100 }) !== 'gd_gioi_thieu') return;
    doi(A, B, CF.gtDoi); for (const [x, y] of [[A, B], [B, A]]) { const c = bond(x, y); if (c) c.f = Math.max(c.f || 0, 2); }
    dem('gioi_thieu'); bao(`${p.ten} giới thiệu ${A.ten} với ${B.ten}.`, A.node);
  };
  // ---- máu mủ, vợ chồng: nếu không vừa cãi thì hảo cảm không phai dưới mức sàn dù ở xa (luật phai của quan_he.js không phân biệt người nhà) ----
  const san = p => { if (!GD.coNha(p)) return; for (const z of GD.than(p)) { const q = z.q; if (!song(q) || q.id === 'nc' || (p.tuMat || []).includes(q.id) || vuaCai(p, q)) continue;
    const m = /^(Vợ|Chồng)$/.test(z.vai) ? CF.sanVC : /^(Cha|Mẹ|Con)/.test(z.vai) ? CF.sanCon : /^(Anh|Chị|Em)/.test(z.vai) ? CF.sanAnh : 0; if (!m) continue;
    const c = bond(p, q); if (c && c.a < m) c.a = m; } };

  // ---- người thân / bạn thân ra mặt khi đích bị trộm, thách đấu, mưu hại, hãm hại (bot cân nhắc; chết thì đã có bao_thu.js) ----
  const raMat = () => {
    const d = S.gd, L = S.su || []; if (d.gdxSu == null) { d.gdxSu = L.length ? L[L.length - 1].id : -1; return; }
    const moi = []; for (let i = L.length - 1; i >= 0; i--) { if (L[i].id <= d.gdxSu) break; moi.unshift(L[i]); }
    if (!moi.length) return; d.gdxSu = moi[moi.length - 1].id; const bo = d.gdxBo || (d.gdxBo = {});
    for (const e of moi) {
      if (!/^(trom|thach|muu|ham)$/.test(e.loai) || e.a == null || e.b == null || bo[e.id]) continue;
      const K = NPCS[e.a], V = NPCS[e.b]; if (!song(K) || !song(V) || !e.node) continue;
      const ung = NPCS.filter(q => song(q) && q !== K && q !== V && q.node === e.node && !(q.rmT != null && TH.idx() - q.rmT < CF.rmCach) && !GD.nguoiNha(q, K) && (GD.nguoiNha(q, V) || q.dl === V.id || quy(q, V) >= CF.rmA))
        .sort((x, y) => (GD.nguoiNha(y, V) ? 100 : 0) + quy(y, V) - (GD.nguoiNha(x, V) ? 100 : 0) - quy(x, V)).slice(0, CF.rmToiDa);
      for (const q of ung) {
        const kin = GD.nguoiNha(q, V), sr = (q.nac || 1) - (K.nac || 1);
        const nv = kin || q.dl === V.id || V.dl === q.id, sK = window.XH ? XH.sm(K) / Math.max(1e-9, XH.sm(q)) : 1;   // ra mặt: tự cân nhắc (CN 'bao_ve'): quý / nghĩa vụ ↔ ngại sức kẻ kia, bị thương ngại gấp đôi
        const rv = CN.quyet(q, CN.nhu('bao_ve'), { aff: quy(q, V), than: nv, nv, ngai: CN.G() * 3 * CN.kep(sK, 0, 2) * (q.bt > 0 ? 2 : 1), khoa: 'rm' + e.id + '|' + q.id });
        const c = rv.diem > 0 && rv.id === 'bv_ra_tay' ? 'gd_ra_tay' : rv.diem > 0 && rv.id === 'bv_len_tieng' ? 'gd_len_tieng' : 'gd_binh_yen';
        if (c === 'gd_binh_yen') continue; q.rmT = TH.idx();
        if (c === 'gd_ra_tay' && window.XH && XH.thach && (!window.HQ || HQ.can('thach', q, K, e.node) === 'cho')) {
          dem('ra_mat'); XH.thach(q, K, e.node); const l = S.su || []; if (l.length) bo[l[l.length - 1].id] = 1;   // vụ do chính người ra mặt gây ra thì không kéo thêm người ra mặt
        } else { han(q, K, 12); dem('len_tieng'); if (kin) bao(`${q.ten} lên tiếng bênh ${V.ten} trước ${K.ten}.`, e.node); }
      }
    }
    const ks = Object.keys(bo); if (ks.length > 200) ks.slice(0, ks.length - 200).forEach(k => delete bo[k]);
  };

  GDX.thang = () => {
    GD.dam(); if (!S.gd) return; const t = TH.idx(); if (S.gd.gdxT === t) return; S.gd.gdxT = t; S.gd.rn = 0; dem_r = 0;
    const L = NPCS.filter(p => song(p) && NODE[p.node]), tai = {}, con = {}; L.forEach(p => { gan1(p); (tai[p.node] || (tai[p.node] = [])).push(p); });
    L.forEach(c => { if (c.gd) [c.gd.cha, c.gd.me].forEach(i => { if (i != null && i !== 'nc') (con[i] || (con[i] = [])).push(c); }); });
    dung();
    for (const p of L) {
      san(p);
      const q = p.dl != null && NPCS[p.dl]; if (song(q) && q.dl === p.id) quanHe(p, q, 'dl');
      for (const m of (p.gd ? [p.gd.cha, p.gd.me] : [])) { const o = m != null && m !== 'nc' && NPCS[m]; if (!song(o)) continue; if ((p.tuMat || []).includes(o.id)) hoaGiai(p, o); else quanHe(p, o, 'cm'); }
      for (const c of (con[p.id] || [])) if (!(c.tuMat || []).includes(p.id)) { quanHe(p, c, 'cm'); apDat(p, c); }
      const v = p.dl != null && NPCS[p.dl]; if (!v || song(v)) timThem(p, tai);
      gioiThieu(p, tai);
    }
    ghen(); raMat();
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { GDX.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  // trò chuyện đủ thân thì nghe được chuyện
  if (window.QHN && QHN.keChuyen) { const k0 = QHN.keChuyen; QHN.keChuyen = p => { const r = k0(p); if (!r || !p || !S.gd) return r;
    const o = GDX.khac(p.id).map(i => (i === 'nc' ? 'ngươi' : NPCS[i] && NPCS[i].ten)).filter(Boolean); const them = [];
    if (o.length) them.push(`Ta còn qua lại với ${o.join(', ')}.`);
    if ((p.tuMat || []).length) them.push(`Với ${p.tuMat.map(i => NPCS[i].ten).join(', ')}, ta không nhìn mặt nữa.`);
    return them.length ? r.replace(/"$/, ' ' + them.join(' ') + '"') : r; }; }
})();
