/* CSN — chính sách của nơi chốn (the_gioi/164 P1–P2, bước 1.5, 2026-12-23). Chỉ Đại Dực bản thử (?dd=1). Tắt: ?cs=0. Mọi số TẠM (CF).
   - Mỗi nơi có người: 7 thanh 0–100 + 2–4 phe. Dữ liệu ban đầu: the_gioi/du_lieu/chinh_sach.json. Sổ theo NƠI (triều đình giữ hai thành, mỗi thành một chính sách):
     S.tgx.cs[nút] = { v: {thue, tri, cua, vo, hang, noi}, ng: {nút: −100..100}, phe: [{ten|k|p, loai, hl}], dau: id người đứng đầu, lon: 1 = được đi bước dài, hd: [tháng, thanh, trước, sau] }
     S.tgx.csT[nút] = [tháng, thuế, trị an, cửa, võ]: điều người chơi biết (tới nơi hoặc nghe khách kể)
   - Đang chạy: thuế, trị an, cửa, võ. Hàng, đối nội, đối ngoại mới có giá trị ban đầu, chưa ai đổi và chưa tác dụng (164 P3).
   - Mỗi quý người đứng đầu thử 5 điểm mỗi thanh qua CN 'tl_cs' (tính cách = 60 % nếp + 40 % người đứng đầu), rồi đi về đích tối đa 10 điểm (chuyện lớn: 25).
   - Tác dụng nằm ở: so_tl.js (thu, chi), tl_quyet.js (an ninh), dan_so.js (đời sống, xáo trộn), cong_chan.js (cổng), duong.js (phí đường), gia_vat.js (giá chợ), xa_hoi.js (bắt trộm, bắt đánh nhau), nhu_cau.js (NPC chọn nơi tới).
   Nạp sau he/tinh_hinh.js. Các tệp trên đọc window.CSN lúc chạy nên không cần nạp trước. */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.chinh_sach;
  if (!D || !/[?&]dd=1(&|$)/.test(location.search) || /[?&]cs=0(&|$)/.test(location.search) || !window.TLQY || !window.STL || !window.DS || !window.CO || !window.LOI || !window.CN) return;
  const CF = { ky: 3, nep: 0.6, buoc: 10, buocLon: 25, nguong: 0.03, pheToc: 0.15, batMan: 35, quen: 0.5,
    gia: 0.12, tuan: 0.3, anThue: 8, anTri: 10, anVo: 4, anCua: 3, ptThue: 6, ptCua: 4, xao: 0.15, cuaTh: 0.3, cuaNho: 3,
    phatVo: [3, 1.5], thVo: 3, bat: 0.6, nguyTrom: 0.4, nguyDanh: 0.3 };
  const CSN = window.CSN = { CF, dem: {} }, THANH = CSN.THANH = ['thue', 'tri', 'cua', 'vo'], DIEM = [0, 25, 50, 75, 100];
  const dem = k => { CSN.dem[k] = (CSN.dem[k] || 0) + 1; }, kep = (v, a, b) => Math.max(a, Math.min(b, v)), idx = () => TH.idx(), t = (k, b) => LOI.t('cs.' + k, b);
  const TRIEU = Object.values(SHU.TRIEU), song = p => p && !p.vo && !p.chet && !p.dead, quan = p => p.tp === 'quan_lai' || p.tp === 'quan_nhan', ngam = () => !!(window.TG && TG.ngam);
  const lv = k => ((DATA.thu_the_luc || {})[k] || {}).linh_vuc;

  CSN.co = id => { const n = NODE[id]; return !!n && n.tier !== 'VY' && n.quoc_gia === 'dai_duc' || !!D.noi[id] && !!n; };
  CSN.chu = id => SHU.chi(id) || (D.noi[id] || {}).chu || SHU.hc(id) || null;
  const goc = id => D.noi[id] || D.mac;
  // chỉ đọc: sổ đang có, chưa có thì trả giá trị ban đầu (không ghi vào ván)
  CSN.v = (id, th) => { if (!CSN.co(id)) return 50; const o = S.tgx && S.tgx.cs && S.tgx.cs[id]; return (o ? o.v : goc(id).v)[th]; };
  CSN.coCong = id => !!(window.CC && CC.congNut && CC.congNut(id));
  CSN.cua = id => (CSN.co(id) ? CSN.v(id, 'cua') : null);
  const lech = (id, th) => (CSN.v(id, th) - 50) / 50;                       // −1 … 1
  CSN.khoang = v => Math.min(4, Math.floor(v / 20));
  CSN.chuThanh = (th, v) => t(th + '.' + CSN.khoang(v));

  // ---------- người đứng đầu, phe ----------
  const timDau = id => { const k = CSN.chu(id); if (!k) return null;
    if (TRIEU.includes(k)) { const ds = NPCS.filter(p => song(p) && quan(p) && p.node === id).sort((a, b) => (b.nac || 0) - (a.nac || 0) || a.id - b.id); if (ds.length) return ds[0].id; }
    const p = TLQY.thuLinh(k); return typeof p.id === 'number' ? p.id : null; };
  const conDau = (id, o) => { const p = NPCS[o.dau], k = CSN.chu(id); return song(p) && (TRIEU.includes(k) ? quan(p) : p.k === k); };
  CSN.dau = id => { const o = xem(id); return o.dau != null && song(NPCS[o.dau]) ? NPCS[o.dau] : null; };
  const LOAI = { thuong_tai_chinh: 'thuong', tieu_cuc: 'thuong', dan_duoc: 'thuong', ren_binh_khi: 'thuong', hao_toc_khai_mo: 'thuong', tinh_bao: 'thuong', quan_phu: 'quan', tho_phi: 'bang', ma_giao_sat_thu: 'bang', khat_cai_bang: 'bang', doc_co_vu: 'bang' };
  const THICH = D.phe_thich;   // mỗi loại phe hài lòng thêm / bớt bao nhiêu khi thanh từ giữa kéo hết sang 100
  const taoPhe = id => { const r = [{ ten: goc(id).nghe, loai: goc(id).nghe_loai || 'dan' }], ch = CSN.chu(id);
    SHU.hien(id).filter(k => k !== ch).slice(0, 2).forEach(k => r.push({ k, loai: LOAI[lv(k)] || 'vo' }));
    const p = NPCS.filter(p => song(p) && p.node === id && !quan(p) && p.id !== timDau(id) && !r.some(x => x.k === p.k && x.k)).sort((a, b) => (b.bac || 0) - (a.bac || 0) || a.id - b.id)[0]; if (p) r.push({ p: p.id, loai: 'dan' }); return r; };
  const dichPhe = (id, o, x, th, v) => {   // mức hài lòng phe sẽ tới nếu thanh th ở v (bỏ trống: như hiện nay)
    let h = 55 + kep(((((S.tgx || {}).nut || {})[id] || {}).an || 60) - 60, -40, 20) * 0.5; const T = THICH[x.loai] || {};
    for (const k in T) h += T[k] * ((k === th ? v : o.v[k]) - 50) / 50;
    if (x.loai === 'dan' && window.THO) h += THO.dan(id); if (x.loai === 'dan' && window.ND) h += ND.dan(id);   // nơi chung của dân tốt hay tồi tàn (cap_noi.js)
    if (x.p != null && o.dau != null && window.NHO && NHO.bd) { const q = NPCS[x.p], b = song(q) && NHO.bd(q, NPCS[o.dau]); if (b) h += ((b.a || 0) - (b.h || 0)) / 4; }
    return kep(h, 0, 100); };
  CSN.tenPhe = x => x.ten || (x.k ? FACT(x.k) : NPCS[x.p] ? NPCS[x.p].ten : '');
  CSN.phe = id => xem(id).phe;
  // những thanh đang làm phe này khó chịu nhất
  CSN.vi = (id, x) => { const T = THICH[x.loai] || {}; return THANH.filter(th => th !== 'cua' || CSN.coCong(id)).map(th => [th, (T[th] || 0) * lech(id, th)]).filter(y => y[1] < -3).sort((a, b) => a[1] - b[1]).slice(0, 2).map(y => y[0]); };
  CSN.chuVo = id => (CSN.co(id) ? t('vo.y.' + CSN.khoang(CSN.v(id, 'vo'))) : '');

  const lap = id => { const o = { v: Object.assign({}, goc(id).v), ng: Object.assign({}, goc(id).ng), dau: timDau(id) }; o.phe = taoPhe(id); o.phe.forEach(x => { x.hl = Math.round(dichPhe(id, o, x)); }); return o; };
  CSN.tao = id => { const g = SHU.tgx(), C = g.cs || (g.cs = {}); return C[id] || (C[id] = lap(id)); };
  const xem = id => (S.tgx && S.tgx.cs && S.tgx.cs[id]) || lap(id);   // chỉ đọc: tháng đầu ván chưa có sổ thì tính tạm
  const NOI = () => DATA.ban_do.nut.map(n => n.id).filter(CSN.co);

  // ---------- cân nhắc ----------
  if (!CN.yt.tl_de_phong) CN.dangKyYT('tl_de_phong', { tinh: c => c.phong || 0, nhay: { tang: ['da_nghi', 'nhat_gan'], giam: ['hao_phong', 'dung_cam'] }, ghi: 'chặn được kẻ lạ, kẻ thù từ ngoài vào' });
  if (!CN.yt.tl_phe_oan) CN.dangKyYT('tl_phe_oan', { tinh: c => c.phe || 0, nhay: { tang: ['nhan_tu', 'nhat_gan', 'chinh_truc'], giam: ['tan_bao', 'mo_cuong'] }, ghi: 'các phe trong nơi bất mãn' });
  CN.dangKyHD('tl_cs', { loi: ['tl_thu', 'tl_an_dan', 'tl_suc', 'tl_de_phong'], hai: ['tl_dan_oan', 'tl_ton', 'tl_rui_ro', 'tl_phe_oan'], nhieu: c => c.M * 0.02 });
  // thu của riêng nơi này (thước đo mọi khoản lợi hại)
  const thuNoi = CSN.thuNoi = id => { const n = (S.tgx.nut || {})[id], ks = (DS.k || (DS.k = DS.kiemSoat()))[id]; if (!n || !ks) return 10; const C = STL.CF; return Math.max(10, SHU.chi(id) ? n.d * C.baoKe * ks[1] : n.d * C.thue * ks[0]); };
  CSN.nguoi = id => { const o = CSN.tao(id), p = o.dau != null ? NPCS[o.dau] : null, w = {}, a = CF.nep; for (const x of goc(id).nep || []) w[x] = a; const tw = (p || (CSN.chu(id) ? TLQY.thuLinh(CSN.chu(id)) : {})).tag_w || {}; for (const x in tw) w[x] = (w[x] || 0) + (1 - a) * tw[x]; return { id: 'cs:' + id, k: CSN.chu(id), nac: p ? p.nac : 5, tag_w: w }; };
  const boi = id => { const o = CSN.tao(id), M = thuNoi(id), n = (S.tgx.nut || {})[id] || { an: 60, x: 0 }, k = CSN.chu(id), s = k && S.tgx.tl[k];
    const ke = Object.keys(ADJ[id] || {}).filter(CSN.co); return { o, M, thieu: s && s.m ? (s.am ? 1 : kep(1 - s.bac / (3 * s.m), 0, 1)) : 0, lo: kep((85 - n.an) / 40 + (n.x || 0) / 30, 0, 1), phi: CO.co('phi_hoanh', { nut: id }) ? 1 : 0, ke: ke.length ? ke.reduce((a, m) => a + CSN.v(m, 'thue'), 0) / ke.length : 50 }; };
  const ctx = (id, th, v, b) => { const x = v / 100, M = b.M, o = b.o, g = goc(id).v[th], c = { M, khoa: id + th + v + '|' + idx(), rui: M * 0.8 * Math.pow((v - g) / 50, 2) };   // rui: bỏ lệ cũ của nơi này
    if (th === 'thue') { c.thu = M * x * (1 + 2 * b.thieu); c.oan = M * x * x * (1.2 + b.lo); c.ton = M * Math.max(0, v - b.ke) / 100; }   // nơi kề thuế nhẹ hơn thì người và hàng chảy sang đó
    else if (th === 'tri') { c.an = M * x * (0.4 + 1.5 * b.lo); c.ton = M * x * x * 0.9 * (1 + b.thieu); }
    else if (th === 'cua') { c.phong = M * x * (0.4 + 0.6 * b.phi + 0.6 * b.lo); c.ton = M * x * x * 0.9; }
    else { c.suc = M * x * 0.7; c.oan = M * x * x * 0.7 * (1 + b.lo); }
    let s = 0; o.phe.forEach((y, i) => { s += (100 - dichPhe(id, o, y, th, v)) / 50 * (1 + kep((CF.batMan - y.hl) / CF.batMan, 0, 1) + (window.LAO ? LAO.nangPhe(o, i) : 0)); }); c.phe = M * s / Math.max(1, o.phe.length); return c; };
  // đích của một thanh: điểm thử tốt nhất, hoặc chính chỗ đang đứng nếu hơn chẳng bao nhiêu
  CSN.dich = (id, th, a, b) => { a = a || CSN.nguoi(id); b = b || boi(id); const v0 = b.o.v[th], d = v => CN.xet(a, 'tl_cs', ctx(id, th, v, b)).diem, d0 = d(v0); let m = v0, dm = d0; for (const v of DIEM) { const x = d(v); if (x > dm) { dm = x; m = v; } } return dm - d0 > b.M * CF.nguong ? m : v0; };
  CSN.xet = id => { const a = CSN.nguoi(id), b = boi(id), o = b.o, buoc = o.lon ? CF.buocLon : CF.buoc; delete o.lon;
    for (const th of THANH) { if (th === 'cua' && !CSN.coCong(id)) continue; const v0 = o.v[th], m = CSN.dich(id, th, a, b), v = Math.round(v0 + kep(m - v0, -buoc, buoc)); if (v === v0) continue; o.v[th] = v; dem('doi_' + th);
      if (CSN.khoang(v) !== CSN.khoang(v0)) { o.hd = [idx(), th, v0, v]; dem('qua_khoang'); if (id === S.node && !ngam()) log(t('cao_thi', { noi: NODE[id].ten, thanh: t('ten.' + th), cu: CSN.chuThanh(th, v0), moi: CSN.chuThanh(th, v) }), 'a'); } } };

  CSN.ghiTin = id => { if (!CSN.co(id)) return; const g = SHU.tgx(); (g.csT || (g.csT = {}))[id] = [idx()].concat(THANH.map(th => CSN.v(id, th))); };
  CSN.thang = () => { const g = SHU.tgx(); if (g.csM === idx()) return; g.csM = idx(); CO.quen();
    for (const id of NOI()) { const o = CSN.tao(id);
      if (!conDau(id, o)) { const cu = o.dau; o.dau = timDau(id); if (o.dau !== cu) { o.lon = 1; dem('doi_dau'); if (id === S.node && !ngam() && o.dau != null) log(t('doi_dau', { noi: NODE[id].ten, ten: NPCS[o.dau].ten }), 'a'); } }
      if (CO.co('hon_loan', { nut: id })) o.lon = 1;
      if (o.phe.some(x => x.p != null && (x.p === o.dau || !song(NPCS[x.p]) || NPCS[x.p].node !== id))) {   // người có tiếng nói lên đứng đầu, mất hoặc dời đi: người khác thay
        o.phe = o.phe.filter(x => x.p == null); const m = taoPhe(id).find(x => x.p != null); if (m) { m.hl = Math.round(dichPhe(id, o, m)); o.phe.push(m); } }
      for (const x of o.phe) { x.hl = +(x.hl + (dichPhe(id, o, x) - x.hl) * CF.pheToc).toFixed(2); if (x.hl < CF.batMan) dem('phe_bat_man'); }
      if ((idx() + Math.floor(RNG.bam('cs|' + id) * CF.ky)) % CF.ky === 0) CSN.xet(id); }
    CSN.ghiTin(S.node); };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { CSN.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  if (typeof di === 'function') { const d0 = window.di; window.di = function () { const n = S.node, r = d0.apply(this, arguments); if (S.node !== n) CSN.ghiTin(S.node); return r; }; }

  // ---------- tác dụng (các tệp khác gọi) ----------
  CSN.heThue = id => (CSN.co(id) ? 0.5 + CSN.v(id, 'thue') / 100 : 1);                             // thu của thế lực, phí cổng, phí đường: × 0,5–1,5
  CSN.heGia = id => (CSN.co(id) ? 1 + CF.gia * lech(id, 'thue') : 1);
  CSN.thay = k => !!k && !TRIEU.includes(k) && NOI().some(id => SHU.chi(id) === k);                // thế lực giữ nơi chốn: thanh thuế thay việc tăng / giảm thuế 3 mức của W2
  CSN.tienTuan = id => Math.round(thuNoi(id) * CF.tuan * lech(id, 'tri'));                          // trị an nghiêm tốn người đi tuần, lỏng thì đỡ tốn
  CSN.an = id => (CSN.co(id) ? -CF.anThue * lech(id, 'thue') + CF.anTri * lech(id, 'tri') - CF.anVo * lech(id, 'vo') + (CSN.coCong(id) ? CF.anCua * lech(id, 'cua') : 0) : 0);
  CSN.pt = id => (CSN.co(id) ? -CF.ptThue * lech(id, 'thue') - (CSN.coCong(id) ? CF.ptCua * lech(id, 'cua') : 0) : 0);
  CSN.xao = id => (CSN.co(id) ? -CF.xao * lech(id, 'tri') : 0);
  CSN.heBat = (loai, id) => (!CSN.co(id) ? 1 : loai === 'trom' ? 1 + CF.bat * lech(id, 'tri') : loai === 'thach' ? (CSN.v(id, 'vo') >= 80 ? 0 : 1 - CF.bat * lech(id, 'vo')) : 1);
  CSN.nguyPham = (loai, id, A) => (!CSN.co(id) ? 0 : CN.L(A) * (loai === 'trom' ? CF.nguyTrom * Math.max(0, lech(id, 'tri')) : CF.nguyDanh * Math.max(0, -lech(id, 'vo'))));
  for (const h of ['trom_ng', 'thach_dau']) if (CN.hd[h]) CN.hd[h].hai = (CN.hd[h].hai || []).concat('viec_nguy');   // nguy bị bắt theo lệ của nơi: xa_hoi.js đưa vào ctx.nguy
  // NPC đi loanh quanh: chọn nơi kề đáng tới nhất với mình (thuế, bị lùng ở cổng, yên ổn, chỗ tha hồ đấu võ); u = độ ngẫu hứng có sẵn của chuyến đi
  CN.dangKyHD('di_noi', { loi: ['an_toan', 'muon_thu'], hai: ['giu_tien', 'viec_nguy'] });
  CSN.chonNoi = (p, nb, u) => { const L = CN.L(p); let m = nb[0], dm = -1e18; nb.forEach((n, i) => { const co = CSN.co(n), s = DS.xem(n), truy = p.truyNa != null || !!(S.treo && S.treo[p.id]);
    const x = CN.xet(p, 'di_noi', { gia: L * 0.15 * (s ? s.an : 40) / 100, vui: co ? L * 0.15 * CSN.v(n, 'vo') / 100 : 0, vuiTag: ['hieu_thang', 'nong_nay', 'hieu_chien'], so: co ? L * 0.15 * CSN.v(n, 'thue') / 100 : L * 0.075, nguy: co && truy && CSN.coCong(n) ? L * 0.6 * CSN.v(n, 'cua') / 100 * (window.BIET && BIET.choGiau && BIET.choGiau(p, n) ? BIET.CF.noi.giauNguy : 1) : 0 }).diem + L * 0.6 * RNG.bam(u + '|' + n); if (x > dm) { dm = x; m = n; } }); return m; };

  // người chơi gây sự với NPC (nút «đấu» khi nói chuyện): nơi cấm võ thì bị phạt, nơi mặc kệ thì thế lực giữ nơi không để bụng
  if (typeof npcAct === 'function') { const n0 = window.npcAct; window.npcAct = npcAct = function (pid, a) {
    const id = S.node, k = CSN.chu(id), th0 = k && S.qh[k] ? S.qh[k].th : 0, p = NPCS[pid], danh = a === 'dau' && p && p.node === id && !S.dang, r = n0.apply(this, arguments);
    if (!danh || S.chet || !CSN.co(id) || S.node !== id) return r; const q = CSN.khoang(CSN.v(id, 'vo'));
    if (q < 2) { const v = Math.round(ddPhi() * CF.phatVo[q] * CSN.heThue(id)), tra = Math.min(S.bac, v); S.bac -= tra; if (k) { STL.thu(k, tra); if (q === 0 || tra < v) (S.qh[k] || (S.qh[k] = { hc: 0, th: 0 })).th += CF.thVo; } dem('phat_vo'); log(t(q === 0 || tra < v ? 'phat_vo_nang' : 'phat_vo', { noi: NODE[id].ten, bac: tra, th: CF.thVo }), 'b'); if (typeof render === 'function') render(); }
    else if (q === 4 && k && S.qh[k]) S.qh[k].th = Math.min(S.qh[k].th, th0);
    return r; }; }

  // ---------- cờ ----------
  const co = (k, f) => CO.nguon(k, (x, c) => CSN.co(c.nut) && f(c.nut));
  co('thue_nang', n => CSN.v(n, 'thue') >= 60); co('tri_an_nghiem', n => CSN.v(n, 'tri') >= 60); co('cua_gat', n => CSN.coCong(n) && CSN.v(n, 'cua') >= 60); co('vo_cam', n => CSN.v(n, 'vo') < 20); co('vo_tha', n => CSN.v(n, 'vo') >= 80);

  // ---------- người chơi thấy: chữ, không số ----------
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  CSN.tom = id => { if (!CSN.co(id)) return ''; const o = id === S.node ? [idx()].concat(THANH.map(th => CSN.v(id, th))) : S.tgx && S.tgx.csT && S.tgx.csT[id]; if (!o) return '';
    const s = THANH.map((th, i) => (th === 'cua' && !CSN.coCong(id) ? '' : CSN.chuThanh(th, o[i + 1]))).filter(Boolean).join(' · '), m = idx() - o[0]; return id === S.node ? t('dong', { ds: s }) : m ? t('dong_cu', { ds: s, so: m }) : t('dong_moi', { ds: s }); };
  const tom0 = SHU.tom; SHU.tom = id => { const s = CSN.tom(id); return tom0(id) + (s ? `<span class="m">${esc(s)}</span>` : ''); };
  const hoa = s => s.charAt(0).toUpperCase() + s.slice(1);
  CSN.the = id => { if (!CSN.co(id)) return []; const r = [], p = CSN.dau(id), k = CSN.chu(id);
    r.push({ ten: t('the.dau'), phu: p ? t('the.dau_co', { ten: p.ten, the_luc: k ? FACT(k) : '' }) : k ? FACT(k) : t('the.khong') });
    for (const th of THANH) r.push(th === 'cua' && !CSN.coCong(id) ? { ten: t('ten.cua'), phu: t('the.khong_cong') } : { ten: hoa(CSN.chuThanh(th, CSN.v(id, th))), phu: t(th + '.y.' + CSN.khoang(CSN.v(id, th))) });
    const o = S.tgx && S.tgx.cs && S.tgx.cs[id]; if (o && o.hd && idx() - o.hd[0] <= 6) r.push({ ten: t('the.doi'), phu: t('the.doi_y', { thanh: t('ten.' + o.hd[1]), cu: CSN.chuThanh(o.hd[1], o.hd[2]), moi: CSN.chuThanh(o.hd[1], o.hd[3]) }) });
    const f = CSN.phe(id); if (f.length) r.push({ ten: t('the.phe'), phu: ddQuen() ? f.map(x => t(x.hl < CF.batMan ? 'the.phe_oan' : x.hl >= 65 ? 'the.phe_vui' : 'the.phe_thuong', { ten: CSN.tenPhe(x) })).join(' · ') : t('the.phe_an') });
    return r; };
})();
