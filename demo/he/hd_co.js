/* HDC — bước 1.2 (the_gioi/165 C1, 159 D1): hành động khai báo bằng dữ liệu (du_lieu/hanh_dong_dia_diem.json → x03 → HD_DD).
   HD_DD.moi = hành động chạy thẳng từ bản ghi: noi (loại nơi), hien / lam (biểu thức cờ của CO; lam sai thì khoá, hiện `ly`), nhanh ([{khi, ten, viec|ket}], nhánh đầu tiên khớp thắng),
   viec = tên hàm trong HDC.VIEC, ket = danh sách kết quả cơ bản (HDC.KET). HD_DD.dk = hien / lam thêm cho hành động cũ trong DD_ACT. HD_DD.gop = nơi đặc thù tính thêm là loại nào (ddRe đọc d.gop).
   HD_DD.uu / viec = thứ tự và nhóm việc cho giao diện (ui/canh.js). HD_DD.ban_sac = bản sắc 19 nơi (163 §3).
   Truyền tống (152 §3.6): suất mỗi tháng của từng trận nằm ở S.tgx.tt (người chơi và NPC dùng chung), NPC đi xa tự cân nhắc bằng CN. Mọi số ở HDC.CF là TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof DD_ACT === 'undefined' || !window.HD_DD || !HD_DD.moi || !window.CO || !CO.xet) return;
  const CF = { ttSuat: 6, ttKm: 300, ttLoi: 80, ttThu: 30, hcTiep: 2, hcTham: 2, hcGiup: 3, onGiup: 1, nopDiem: 0.5, linhMon: 6, soNha: 5 };
  const HDC = window.HDC = { CF, VIEC: {}, KET: {}, dem: {} }, VIEC = HDC.VIEC;
  const dem = k => { HDC.dem[k] = (HDC.dem[k] || 0) + 1; }, idx = () => (window.TH ? TH.idx() : Math.floor(((S.ngay || 1) - 1) / 30)), r1 = x => Math.round(x * 10) / 10;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const song = p => p && !p.vo && !p.chet, ve = () => { if (typeof render === 'function') render(); };

  // ---------- nơi ----------
  Object.values(DATA.dia_diem || {}).forEach(k => (k.dia_diem || []).forEach(d => { const g = HD_DD.gop[ddK(d)] || HD_DD.gop[ddK(d).replace(/_(C\d-\d+|DP-.*)$/, '')]; if (g) d.gop = [...new Set((d.gop || []).concat(g))]; }));
  const khop = (d, t) => (t[0] === '#' ? d.nhom === t.slice(1) : t[0] === '~' ? String(d.id).includes(t.slice(1)) : d.id === t || ddK(d) === t || (d.gop || []).includes(t));
  // nơi không có việc nào khác (nút chung «Việc trong môn» không tính) thì nhóm # mới hiện
  let dangXet = false;
  const trong = d => { if (dangXet) return false; dangXet = true; try { return !DD_ACT.some(a => a.k !== 'tlc' && a.ok(d)); } finally { dangXet = false; } };
  HDC.khop = khop;
  const oNoi = (a, d) => a.noi.some(t => t[0] !== '#' && khop(d, t)) || (a.noi.some(t => t[0] === '#' && khop(d, t)) && trong(d));
  // thế lực chủ của một nơi: ghi ở nơi đó → bên chi phối nút → quan phủ sở tại → thế lực đầu của nút
  HDC.chu = d => d.the_luc || (d.npc && d.npc.the_luc) || (d.nhom === 'cq' && window.SHU ? SHU.hc(S.node) : null) || (window.SHU && (SHU.chi(S.node) || SHU.hc(S.node))) || ddTL(d);

  // ---------- đăng ký vào DD_ACT ----------
  const ctx = d => ({ noi: d && d.id }), nhanh = (a, d) => (a.nhanh || []).find(n => CO.xet(n.khi, ctx(d))) || {};
  const NHO = {};
  HD_DD.moi.forEach(a => {
    NHO['hd_' + a.id] = a;
    DD_ACT.push({ k: 'hd_' + a.id, gio: a.gio, cd: a.cd, tip: a.tip, ok: d => !!d && oNoi(a, d) && (!a.hien || !!CO.xet(a.hien, ctx(d))), label: d => nhanh(a, d).ten || a.ten,
      run: d => { const n = nhanh(a, d), v = n.viec || (n.ket ? null : a.viec), k = n.ket || (v ? null : a.ket); dem(a.id); if (v) return VIEC[v](d, a); (k || []).forEach(x => HDC.KET[x.loai](x, d)); } });
  });
  for (const k in HD_DD.dk) { const x = HD_DD.dk[k]; NHO[k] = x; if (x.hien) DD_ACT.filter(a => a.k === k).forEach(a => { const ok0 = a.ok; a.ok = d => ok0(d) && !!CO.xet(x.hien, ctx(d)); }); }
  const off0 = TH.off; TH.off = (a, cur) => { const x = NHO[a.k]; return x && x.lam && cur && !CO.xet(x.lam, ctx(cur)) ? x.ly : off0(a, cur); };
  Object.assign(HDC.KET, {
    hp: x => { S.hp += Math.round(mx('khi_huyet') * x.pt / 100); clampS(); log(`Nghỉ chân: hồi ${x.pt}% khí huyết.`, 'g'); },
    bac: x => { S.bac = Math.max(0, S.bac + x.v); log(`${x.v > 0 ? 'Được' : 'Mất'} ${Math.abs(x.v)} bạc.`, x.v > 0 ? 'g' : 'b'); },
    hc: (x, d) => hcTL(HDC.chu(d), x.v)
  });
  const hcTL = (k, v) => { if (!k) return; const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; q.hc += v; };

  // ---------- bảng chọn dùng chung (ngăn 'hdc'): { tit, mo, ds: [{ ten, phu, off, run }] }; dựng lại sau mỗi lần bấm ----------
  HDC.mo = f => { HDC.f = f; HDC.node = S.node; HDC.bang = f(); if (window.UI && UI.mo && UI.st) { if (UI.st.ngan === 'hdc') UI.ngan.ve(); else UI.mo('hdc'); } return HDC.bang; };
  HDC.chon = i => { const m = HDC.f && HDC.node === S.node && HDC.f().ds[i]; if (!m || m.off) return false; const n0 = S.node; m.run(); if (S.node !== n0 || m.dong) { HDC.f = null; if (window.UI && UI.ngan && UI.st && UI.st.ngan === 'hdc') UI.ngan.dong(); } return true; };
  if (window.UI) (UI.them = UI.them || {}).hdc = {
    get tit() { return HDC.bang ? HDC.bang.tit : 'Việc ở đây'; },
    ve() { if (!HDC.f || HDC.node !== S.node) return '<p class="m">Bạn đã rời nơi đó.</p>'; const b = HDC.bang = HDC.f(); return `<p class="m">${esc(b.mo || '')}</p>` + (b.ds.length ? b.ds.map((m, i) => (m.run ? `<div class="u-hop" style="margin:6px 0"><b>${esc(m.ten)}</b>${m.phu ? `<div class="m">${esc(m.phu)}</div>` : ''}<div style="margin-top:4px"><button class="u-btn" data-hdc="${i}"${m.off ? ' disabled' : ''}>${esc(m.off || m.nut || 'Làm')}</button></div></div>` : `<div class="u-hop" style="margin:6px 0"><b>${esc(m.ten)}</b>${m.phu ? `<div class="m">${esc(m.phu)}</div>` : ''}</div>`)).join('') : `<p class="m">${esc(b.rong || 'Không có gì.')}</p>`); },
    gan(nt) { nt.querySelectorAll('[data-hdc]').forEach(b => b.onclick = () => { HDC.chon(+b.dataset.hdc); if (UI.st.ngan === 'hdc') UI.ngan.ve(); }); }
  };

  // ---------- đường: cổng, tường thành, bến ----------
  const dsDuong = loc => Object.keys(ADJ[S.node] || {}).filter(to => NODE[to] && (!loc || loc(to))).map(to => {
    const km = ADJ[S.node][to], tac = window.DG ? DG.tac(S.node, to) : null, phi = window.DG ? DG.phi(S, S.node, to).reduce((s, x) => s + x.phi, 0) : 0, loai = window.DG ? DG.TEN[DG.loai(S.node, to)] : 'đường';
    return { ten: NODE[to].ten, phu: `${loai} · ${km} km · ${chuDuong(km * (window.DG ? DG.hs(S.node, to) : 1))}${phi ? ` · phí đường ${phi} bạc` : ''}${window.GCH && GCH.cau(S.node, to) ? ' · ' + GCH.cau(S.node, to) : ''}${window.DHN && DHN.cau([S.node, to]) ? ' · ' + DHN.cau([S.node, to]) : ''}`, off: tac ? `Đang tắc vì ${tac}` : '', nut: 'Đi', run: () => { (window.UI && UI.di ? UI.di : di)(to); }, dong: true };
  });
  const cut = () => (window.GCH ? GCH.cut(S.node).map(c => ({ ten: c })) : []);   // biên cụt (172 §3.7)
  VIEC.duong = () => HDC.mo(() => ({ tit: 'Đường đi từ đây', mo: CO.co('truy_na') ? 'Bạn đang bị truy nã: người gác cổng sẽ giữ lại.' : 'Chọn nơi muốn tới.', ds: dsDuong().concat(cut()) }));
  VIEC.duong_thuy = () => HDC.mo(() => ({ tit: 'Đường thuỷ', mo: 'Thuyền rời bến theo từng chặng.', ds: dsDuong(to => window.DG && DG.loai(S.node, to) === 'thuy'), rong: 'Bến này không có chặng đường thuỷ nào tới nơi lân cận.' }));
  VIEC.loi_kin = () => { const g = window.CC && CC.congNut(S.node); if (g) (S.cc_qua = S.cc_qua || {})['r:' + g.key] = S.ngay; HDC.mo(() => ({ tit: 'Lối kín', mo: 'Lối này thông ra ngoài, không qua trạm gác ở cổng.', ds: dsDuong() })); };

  // ---------- truyền tống ----------
  const TT2 = HDC.tt = {}, coTran = n => ((DATA.dia_diem[n] || {}).dia_diem || []).find(d => d.id === 'tran_truyen_tong');
  TT2.nut = Object.keys(NODE).filter(n => DATA.dia_diem && coTran(n));
  const laTran = new Set(TT2.nut), so = () => { const t = window.SHU ? SHU.tgx() : (S.tgx = S.tgx || {}); if (!t.tt || t.tt.i !== idx()) t.tt = { i: idx(), c: {} }; return t.tt.c; };
  TT2.con = n => { const t = S.tgx && S.tgx.tt; return CF.ttSuat - (t && t.i === idx() ? t.c[n] || 0 : 0); };
  TT2.chu = n => { const d = coTran(n); return (d && (d.the_luc || (d.npc && d.npc.the_luc))) || (window.SHU && (SHU.chi(n) || SHU.hc(n))) || null; };
  const km = (a, b) => Math.hypot(NODE[a].x - NODE[b].x, NODE[a].y - NODE[b].y) * tiLe();
  // toạ độ bản đồ → km: lấy từ chính các cạnh đường (trung vị)
  let tl = 0, tlV = null; const tiLe = () => { const v = window.ADJ_V || 0; if (tl && tlV === v) return tl; tlV = v;   /* đường đổi (khu ẩn mở, tải bản lưu) thì tính lại */ const r = []; for (const a in ADJ) for (const b in ADJ[a]) { const c = NODE[a] && NODE[b] && Math.hypot(NODE[a].x - NODE[b].x, NODE[a].y - NODE[b].y); if (c > 0) r.push(ADJ[a][b] / c); } r.sort((x, y) => x - y); return (tl = r[r.length >> 1] || 1); };
  const trongMon = (ai, k) => (ai === S ? !!(k && S.thanh_vien && S.thanh_vien[k]) : !!k && ai.k === k);
  // bạc cho người ngoài; người trong môn trả cống hiến cùng tỉ giá kho (TLV.diem)
  TT2.gia = (ai, a, b) => { const bac = Math.round(Math.max(10, DATA.gia_base[dai(ai.nac || 1)] * 0.001) * (1 + km(a, b) / CF.ttKm)), k = TT2.chu(a); return trongMon(ai, k) && window.TLV ? { k, diem: TLV.diem(ai.nac || 1, bac), bac } : { k, bac }; };
  const duTien = (ai, g) => (g.diem ? (ai === S ? (S.ch || {})[g.k] || 0 : ai.diemCH || 0) >= g.diem : (ai.bac || 0) >= g.bac);
  const traTien = (ai, g) => { if (g.diem) { if (ai === S) S.ch[g.k] -= g.diem; else ai.diemCH -= g.diem; } else { ai.bac -= g.bac; if (g.k && window.STL) STL.thu(g.k, g.bac); } };
  // chủ trận có cho dùng không: thù hận quá rõ thì thôi, còn lại ai trả đủ cũng cho (luật: kết quả quá rõ, không cần cân nhắc)
  TT2.off = (ai, a, b) => { const k = TT2.chu(a), g = TT2.gia(ai, a, b), kb = TT2.chu(b), th = x => ai === S && x && ((S.qh[x] || {}).th || 0) >= CF.ttThu;
    if (th(k) || th(kb)) return `${FACT(th(k) ? k : kb)} không cho bạn dùng trận`; if (TT2.con(a) <= 0) return 'Tháng này trận đã hết suất'; return duTien(ai, g) ? '' : g.diem ? `Cần ${g.diem} cống hiến` : `Cần ${g.bac} bạc`; };
  // đi qua trận dùng lại nguyên hàm di() (cổng, sương mù, số ghé, sự kiện tới nơi): mượn một cạnh ngắn tạm, gỡ ngay sau đó
  TT2.di = to => {
    const a = S.node, off = TT2.off(S, a, to); if (S.dang || !laTran.has(a) || !laTran.has(to) || a === to || off) { if (off) log(off + '.', 'b'); return false; }
    const g = TT2.gia(S, a, to), co = ADJ[a][to], id = window.DG && DG.id(a, to), tay = window.DG && DG.TAY[id], phi0 = window.DG && DG.phi, cd0 = window.chuDuong;
    ADJ[a][to] = 1; if (window.DG) { DG.TAY[id] = 'bo'; DG.phi = () => []; } window.chuDuong = () => 'qua trận truyền tống';
    try { di(to); } finally { if (co == null) delete ADJ[a][to]; else ADJ[a][to] = co; if (window.DG) { if (tay) DG.TAY[id] = tay; else delete DG.TAY[id]; DG.phi = phi0; } window.chuDuong = cd0; }
    if (S.node !== to) return false;
    so()[a] = (so()[a] || 0) + 1; traTien(S, g); log(`Trận truyền tống: ${g.diem ? `−${g.diem} cống hiến` : `−${g.bac} bạc`}.`, 'm'); dem('nc_tt'); return true;
  };
  VIEC.truyen_tong = () => HDC.mo(() => ({ tit: 'Trận truyền tống', mo: `Tháng này trận còn ${Math.max(0, TT2.con(S.node))} / ${CF.ttSuat} suất. Chỉ chở người và đồ mang theo.`, ds: TT2.nut.filter(n => n !== S.node && (NODE[n].quoc_gia === NODE[S.node].quoc_gia || CF.ttNgoai)).map(n => { const g = TT2.gia(S, S.node, n); return { ten: NODE[n].ten, phu: `khoảng ${Math.round(km(S.node, n))} km · ${g.diem ? g.diem + ' cống hiến' : g.bac + ' bạc'}`, off: TT2.off(S, S.node, n), nut: 'Vào trận', run: () => TT2.di(n), dong: true }; }), rong: 'Trận này không nối tới đâu.' }));

  // NPC: đang đi chuyến xa và đứng ở nút có trận → so đường tiết kiệm được với phí. Trả tiền lúc thật sự qua cổng nơi tới
  if (window.CN && window.NKH && NKH.dich && window.DCH && DCH.duong && window.CC && CC.npcDi) {
    CN.dangKyYT('do_duong', { tinh: c => c.do || 0, nhay: { giam: ['nhan_nai'] }, ghi: 'công đi đường tiết kiệm được (theo mức sống)' });
    CN.dangKyHD('tt_dung', { nhu: 'di_xa', khaThi: c => !!c.du, loi: ['do_duong'], hai: ['giu_tien'] });
    CN.dangKyHD('tt_di_bo', { nhu: 'di_xa' });
    const dai2 = (a, h) => { let t = 0; for (const b of h || []) { t += (ADJ[a] && ADJ[a][b]) || 40; a = b; } return t; }, nho = new Map(); let nhoV = null;
    const xa = (a, b) => { if (a === b) return 0; const v = window.ADJ_V || 0; if (nhoV !== v) { nhoV = v; nho.clear(); } const k = a + '|' + b; if (!nho.has(k)) { const h = DCH.duong(a, n => n === b, 12); nho.set(k, h && h.length ? dai2(a, h) : Infinity); } return nho.get(k); };
    TT2.npc = (p, a, den) => {
      if (!laTran.has(a) || a === den || TT2.con(a) <= 0) return null; const d0 = xa(a, den); if (!(d0 > CF.ttLoi)) return null;
      let to = null, t1 = d0; for (const n of TT2.nut) { if (n === a) continue; const t = xa(n, den); if (t < t1) { t1 = t; to = n; } }
      if (!to || d0 - t1 < CF.ttLoi) return null;
      const g = TT2.gia(p, a, to), gio = Math.min(d0 - t1, 1e4) / TH.CF.kmGio / (window.OBD && OBD.dh ? OBD.toc(p) : 1);
      const kq = CN.quyet(p, ['tt_dung', 'tt_di_bo'], { do: gio * CN.L(p) / 24, so: g.diem ? g.bac * 0.5 : g.bac, du: duTien(p, g), khoa: idx() });
      return kq.id === 'tt_dung' && kq.diem > 0 ? { to, g } : null;
    };
    const dich0 = NKH.dich; NKH.dich = function (p, node) { const h = dich0.apply(this, arguments); if (!h || !p.di || p.di.pha !== 'di' || !laTran.has(node)) return h; const c = TT2.npc(p, node, p.di.den); if (!c) return h; p.ttDi = c.to; return c.to; };
    const di0 = CC.npcDi; CC.npcDi = function (p, to) {
      const a = p.node; if (!laTran.has(a) || !laTran.has(to) || a === to || p.ttDi !== to) return di0.apply(this, arguments);
      delete p.ttDi;
      const g = TT2.gia(p, a, to); if (TT2.con(a) <= 0 || !duTien(p, g)) return false;
      const canh = ADJ[a] && ADJ[a][to]; let ok; if (canh) ADJ[a][to] = 0;   // hai nơi liền đường: không tính phí đường, đường tắc (giữ khoá để không đổi thứ tự cạnh)
      const giu = g.diem ? 0 : g.bac; p.bac -= giu;   // để riêng phí trận, kẻo nộp phí cổng xong thì hụt
      try { ok = di0.apply(this, arguments); } finally { if (canh) ADJ[a][to] = canh; p.bac += giu; } if (!ok) return false;
      so()[a] = (so()[a] || 0) + 1; traTien(p, g); dem('npc_tt'); return true;
    };
  }

  // ---------- bái kiến người đứng đầu: người đó tự cân nhắc ----------
  if (window.CN) {
    CN.dangKyYT('phien_khach', { tinh: c => CN.G() * 0.12 * Math.max(0, c.chenh || 0), nhay: { tang: ['khinh_nguoi', 'hu_vinh'], giam: ['nhan_tu', 'hao_phong'] }, ghi: 'phiền tiếp khách kém vai vế (theo số nấc chênh)' });
    CN.dangKyHD('bk_tiep', { nhu: 'bai_kien', loi: ['quy_nguoi', 'ngung_mo', ['lay_duoc', 1.2]], hai: ['phien_khach', 'rui_ro_khach', ['ha_gian', 0.6]], nhieu: () => 2 });
  }
  HDC.xetTiep = (p, k, le) => { const q = S.qh[k] || {}, aff = typeof p.id === 'number' ? hcEff(p) : 0;
    return CN.xet(p, 'bk_tiep', { aff: Math.max(aff, Math.min(60, (q.hc || 0) * 2) + (S.thanh_vien[k] ? 30 : 0)), nd: Math.min(p.nd || 0, 80), tagMen: ['hu_vinh', 'to_mo', 'hao_phong', 'hieu_thang'], g: le, h: Math.max(p.th || 0, q.th || 0), chenh: (p.nac || 5) - S.nac, khoa: idx(), ct: true }); };
  VIEC.bai_kien = d => {
    const k = HDC.chu(d); if (!k) return log('Nơi này không có chủ để xin gặp.', 'm');
    const p = TLQY.thuLinh(k), le = quaGia(), that = typeof p.id === 'number', ten = that ? p.ten : 'Người đứng đầu ' + FACT(k);
    if (S.bac < le) return log(`Đi bái kiến phải có lễ vật (${le} bạc).`, 'b');
    if (that && (p.node !== S.node || (p.giam || 0) > S.ngay)) return log(`${ten} (${FACT(k)}) không có ở đây. Lễ vật được trả lại.`, 'm');
    const x = HDC.xetTiep(p, k, le); if (!(x.diem > 0)) { const hai = x.ct.filter(c => c.dau < 0).sort((a, b) => a.gt - b.gt)[0]; dem('bk_tu'); return log(`${ten} không tiếp: ${{ phien_khach: 'chưa coi bạn ngang vai để ngồi chung chiếu', rui_ro_khach: 'không quen biết bạn', ha_gian: 'còn giận chuyện cũ' }[hai && hai.yt] || 'đang bận'}. Lễ vật được trả lại.`, 'm'); }
    S.bac -= le; if (that) { p.bac = (p.bac || 0) + le; if (window.TP) TP.tang(p, CF.hcTiep, 'giao_du'); p.ay_loc = { ngay: S.ngay, node: S.node, loc: S.dd }; S.npc = p.id; } else if (window.STL) STL.thu(k, le);
    hcTL(k, 1); dem('bk_tiep'); log(`${ten} nhận thiếp và lễ vật (${le} bạc), mời bạn vào ngồi nói chuyện. Hảo cảm với ${FACT(k)} +1.`, 'g');
  };

  // ---------- kho của thế lực: chỉ người trong môn ----------
  const nguyenLieu = () => Object.keys(S.tui).filter(t => S.tui[t] > 0 && KTE.vat(t) && KTE.giaVat(t) > 0 && !(window.CTC && CTC.nacDung(t)));
  HDC.hangKho = k => { const dk = Math.min(dai(S.nac), TLV.tran(k)), ks = Object.keys(DATA.nguyen_lieu).filter(x => /^(duoc_lieu|khoang|yeu_thu)\|/.test(x) && +x.split('|')[1] <= dk), r = []; for (let i = 0; i < 40 && r.length < CF.linhMon; i++) { const L = DATA.nguyen_lieu[ks[Math.floor(RNG.bam(['kho', k, idx(), i, 'n'].join('|')) * ks.length)]], t = L[Math.floor(RNG.bam(['kho', k, idx(), i, 't'].join('|')) * L.length)]; if (!r.includes(t) && KTE.giaVat(t) > 0) r.push(t); } return r; };
  // món đem dùng thẳng để tu được thì tính giá vật tu hành và tốn một suất, như đổi ở mục Tu hành
  const giaLinh = t => Math.max(KTE.giaVat(t), window.TUH && TUH.giaMon ? TUH.giaMon(t, S.nac) : 0), laTu = t => giaLinh(t) > KTE.giaVat(t), daiVat = t => KTE.vat(t).d;
  // điểm khi nộp: tính lẻ và cộng dồn phần dư, không làm tròn lên (tránh nộp từng món rẻ ăn 1 điểm)
  const diemNop = g => TLV.diem(S.nac, g * 100) / 100 * CF.nopDiem;
  HDC.nop = (k, t) => { const so1 = S.tui[t] || 0, g = KTE.giaVat(t) * so1, s = STL.so(k); if (!S.thanh_vien[k] || !so1 || !s) return 0; const L = S.hdc_le = S.hdc_le || {}, le = (L[k] || 0) + diemNop(g), c = Math.floor(le + 1e-9); L[k] = Math.max(0, le - c); themVat(t, -so1); { const kho = s.kho || (s.kho = {}), d = Math.min(4, daiVat(t)); kho[d] = (kho[d] || 0) + g; } S.ch[k] = (S.ch[k] || 0) + c; log(`Nộp ${t} x${slMon(t, so1)} vào kho ${FACT(k)}: ${c ? `+${c} cống hiến` : 'ghi vào sổ, góp thêm mới đủ một điểm cống hiến'}.`, 'g'); dem('nop'); return c; };
  HDC.linh = (k, t) => { const g = giaLinh(t); if (!S.thanh_vien[k] || (laTu(t) && !(TLV.suat(k) > 0)) || !TLV.coHang(k, g, daiVat(t)) || ((S.ch || {})[k] || 0) < TLV.diem(S.nac, g)) return false; const d = TLV.doi(k, g, daiVat(t)); if (laTu(t)) TLV.truSuat(); themVat(t, 1); log(`Lĩnh ${t} từ kho ${FACT(k)}: −${d} cống hiến.`, 'g'); dem('linh'); return true; };
  VIEC.kho = d => { const k = HDC.chu(d); if (!k || !S.thanh_vien[k]) return log(`Kho này của ${k ? FACT(k) : 'người khác'}: chỉ người trong môn nộp hay lĩnh được.`, 'b');
    HDC.mo(() => ({ tit: 'Kho ' + FACT(k), mo: `Cống hiến của bạn: ${(S.ch || {})[k] || 0}. Nộp nguyên liệu lấy cống hiến, đổi cống hiến lấy nguyên liệu có trong kho tháng này.`, ds:
      nguyenLieu().map(t => ({ ten: `Nộp ${t} x${slMon(t, S.tui[t])}`, phu: `đáng ${String(Math.round(diemNop(KTE.giaVat(t) * S.tui[t]) * 100) / 100).replace('.', ',')} cống hiến, phần lẻ cộng dồn`, nut: 'Nộp', run: () => HDC.nop(k, t) }))
        .concat(HDC.hangKho(k).map(t => { const g = giaLinh(t), c = TLV.diem(S.nac, g); return { ten: `Lĩnh ${t}`, phu: `${c} cống hiến`, nut: 'Lĩnh', off: !TLV.coHang(k, g, daiVat(t)) ? 'Kho đang cạn' : laTu(t) && !(TLV.suat(k) > 0) ? LOI.t('kho.vi.suat') : ((S.ch || {})[k] || 0) < c ? 'Thiếu cống hiến' : '', run: () => HDC.linh(k, t) }; }))
        .concat(window.KTL && KTL.dsNc ? KTL.dsNc(k).map(x => ({ ten: LOI.t('kc.doi.ten', { so: slMon(x.ten, 1), mon: x.ten }), phu: LOI.t('kc.doi.phu', { diem: x.gia }), nut: LOI.t('kc.doi.nut'), off: x.off, run: () => KTL.doiNc(k, x.id) })) : []) })); };

  // ---------- nhà dân: thăm, giúp việc, ngủ nhờ ----------
  // người có chức vụ, quan lớn không ở khu nhà dân: muốn gặp thì đưa thiếp (bai_kien)
  const dan = p => !(p.k && window.TLC && TLC.capNpc && TLC.capNpc(p) <= TLC.CF.coChuc);
  const cong = (p, v) => (v > 0 ? `hảo cảm +${v}` : 'đã thân hết mức của mối quen này, phải có chuyện lớn mới thân thêm');
  HDC.nguoiNha = () => NPCS.filter(p => song(p) && dan(p) && p.node === S.node && (p.nha == null || p.nha === S.node) && !((p.giam || 0) > S.ngay) && /^(tin_can|than_thien)$/.test(thaiDo(p))).sort((a, b) => hcEff(b) - hcEff(a)).slice(0, CF.soNha);
  const daLam = (p, v) => { const t = S.hdc_nha = S.hdc_nha && S.hdc_nha.i === idx() ? S.hdc_nha : { i: idx(), c: {} }; return { co: !!t.c[p.id + v], dat: () => { t.c[p.id + v] = 1; } }; };
  const tl2 = h => (TH.du(h) ? '' : 'Không đủ tinh lực');
  HDC.tham = p => { const o = daLam(p, 't'); if (o.co || !TH.du(1)) return false; o.dat(); if (window.TCG && TCG.themQuen) TCG.themQuen(p.id, 'chuyen'); const v = TP.tang(p, CF.hcTham, 'tim_chat'); log(`Bạn ghé nhà ${p.ten} hỏi thăm (${cong(p, v)}).`, 'g'); dem('tham'); TH.troiGio(1); return true; };
  HDC.giup = p => { const o = daLam(p, 'g'); if (o.co || !TH.du(3)) return false; o.dat(); const v = TP.tang(p, CF.hcGiup, 'giup'); if (window.TQ && TQ.an) TQ.an(p, CF.onGiup, 'giúp việc nhà'); log(`Bạn giúp nhà ${p.ten} gánh nước, bổ củi (${cong(p, v)}; ${p.ten} mang ơn bạn).`, 'g'); dem('giup'); TH.troiGio(3); return true; };
  HDC.nguNho = p => { const o = daLam(p, 'n'); if (o.co) return false; o.dat(); const x = CN.xet(p, 'chu_cho_o', { aff: hcEff(p), khoa: idx() }); if (!(x.diem > 0)) { log(`${p.ten} ái ngại: «Nhà chật, tháng này không tiện.»`, 'm'); dem('ngu_tu'); return false; } log(`${p.ten} dọn cho bạn một góc nhà.`, 'g'); dem('ngu'); nghi(1); S.hp += Math.round(mx('khi_huyet') * 0.04); clampS(); return true; };
  VIEC.tham_nha = () => HDC.mo(() => ({ tit: 'Nhà người quen', mo: 'Mỗi nhà mỗi tháng một lần cho mỗi việc.', rong: 'Người bạn quen ở đây không ai ở khu nhà dân này, hoặc đang đi vắng.', ds: HDC.nguoiNha().flatMap(p => [
    { ten: 'Thăm ' + p.ten, phu: `${p.cv || 'dân thường'} · hảo cảm ${r1(hcEff(p))} · ${TH.nhan(1)}`, nut: 'Thăm', off: daLam(p, 't').co ? 'Tháng này đã thăm' : tl2(1), run: () => HDC.tham(p) },
    { ten: `Giúp việc nhà ${p.ten}`, phu: `Gánh nước, bổ củi · ${TH.nhan(3)}`, nut: 'Giúp', off: daLam(p, 'g').co ? 'Tháng này đã giúp' : tl2(3), run: () => HDC.giup(p) },
    { ten: `Xin ngủ nhờ nhà ${p.ten}`, phu: 'Sang tháng, hồi thêm 4% khí huyết; chủ nhà tự cân nhắc', nut: 'Xin', off: daLam(p, 'n').co ? 'Tháng này đã hỏi' : '', run: () => HDC.nguNho(p) }]) }));

  // ---------- nhà lao: xem đang giam ai ----------
  VIEC.xem_giam = () => HDC.mo(() => ({ tit: 'Đang bị giam', mo: 'Lính canh kể tên những người đang ở trong.', rong: 'Lúc này không giam ai.', ds: NPCS.filter(p => song(p) && p.node === S.node && (p.giam || 0) > S.ngay).map(p => ({ ten: p.ten, phu: `${p.cv || ''}${p.k ? ' · ' + FACT(p.k) : ''} · còn khoảng ${Math.max(1, Math.ceil((p.giam - S.ngay) / 30))} tháng` })) }));

  // ---------- bản sắc nơi ----------
  HDC.banSac = id => (HD_DD.ban_sac || {})[id] || null;
  const MUC = [['nghe', 'Nghề chính'], ['dac_san', 'Đặc sản'], ['thieu', 'Đang thiếu'], ['chuyen', 'Chuyện trong vùng']];   // `luat` không hiện: lệ thật của nơi lấy từ chính sách (chinh_sach.js), phần chưa thi hành thì không hứa
  HDC.moBanSac = () => HDC.mo(() => { const b = HDC.banSac(S.node); return { tit: NODE[S.node].ten, mo: '', rong: LOI.t('cs.the.rong'), ds: (window.CSN ? CSN.the(S.node) : []).concat(b ? MUC.filter(m => b[m[0]]).map(m => ({ ten: m[1], phu: b[m[0]] })) : []) }; });
  if (window.SHU && SHU.tom) { const t0 = SHU.tom; SHU.tom = id => { const b = HDC.banSac(id); return t0(id) + (b ? `<span class="m">${esc(b.nghe)}${b.dac_san ? ' · đặc sản: ' + esc(b.dac_san) : ''}</span>` : ''); }; }
})();
