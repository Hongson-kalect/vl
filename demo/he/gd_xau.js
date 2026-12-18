/* GIA ĐÌNH XẤU ĐI (the_gioi/132 mục cuối, 2026-12-18): nhiều đạo lữ, ghen, cãi vã, bỏ nhau, cha mẹ áp đặt, từ mặt.
   Tính gốc (phóng túng / chung tình) không đổi; hành vi = gốc − kìm + dịp. Chỉ người lớn (con dưới 18 chỉ là bản ghi).
   Đạo lữ chính: p.dl (cưới được). Đạo lữ khác: S.gd.tinh['a|b'] = { t, biet: [ai đã biết] }. Tắt: ?gdx=0. Số tạm (GDX.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || !window.TH || /[?&]gdx=0(&|$)/.test(location.search)) return;
  const CF = { toiDa: 3, them: 0.08, aThem: 45, lo: 0.15, loXa: 0.03, phanUng: 0.5, danh: 0.25, dut: 0.15, cai: 12, caiXs: 0.03, caiTui: 0.05, bo: 22, boXs: 0.15, lanh: 0.15, lanhA: 6, apDat: 0.15, tuMat: 10, tuMatXs: 0.1, hoa: 0.04 };
  const GDX = window.GDX = { CF };
  const rb = (...a) => RNG.bam(['gdx', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo;
  const tg = (p, k) => (p.tag_w || {})[k] || 0;
  const cl = x => Math.max(0, Math.min(1, x));
  const bond = (a, b) => (window.QH ? QH.cap(a, b) : null);
  const quy = (a, b) => ((S.bond || {})[a.id + '>' + b.id] || {}).a || 0;
  const doi = (a, b, n) => { for (const [x, y] of [[a, b], [b, a]]) { const z = bond(x, y); if (z) z.a = Math.max(0, Math.min(100, (z.a || 0) + n)); } };
  // cãi: giảm quý nhau và ghi một lần chưa làm lành (cn); dứt tình / từ mặt cần ≥ 2 lần
  const cai = (a, b, n) => { doi(a, b, -n); a.cn = (a.cn || 0) + 1; b.cn = (b.cn || 0) + 1; };
  const han = (a, b, n) => { const z = bond(a, b); if (z) z.h = Math.min(100, (z.h || 0) + n); };
  const bao = (t, node) => { if (window.XH && XH.ghi) XH.ghi(t, node); };
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const ten = p => (p === S ? 'bạn' : p.ten);

  // ---- tính chung tình: gán một lần theo hạt, không đụng bộ sinh tính cách ----
  const gan1 = p => { if (p.tinhAi) return; p.tinhAi = 1; const w = p.tag_w || (p.tag_w = {}); if (w.phong_tung || w.chung_tinh) return;
    if (RNG.bam('chung|' + p.id) < 0.2 + 0.3 * tg(p, 'trung_thanh') + 0.2 * tg(p, 'thuong_gia_dinh')) w.chung_tinh = 1; };
  // xu hướng đa tình lúc này (0..0,9)
  GDX.bung = p => {
    const goc = tg(p, 'phong_tung') ? 0.6 * tg(p, 'phong_tung') : tg(p, 'chung_tinh') ? 0.03 : 0.15;
    const vc = p.dl != null && NPCS[p.dl];
    let kim = 0.25 * Math.min(2, tg(p, 'nhan_nai') + tg(p, 'trong_nghia') + tg(p, 'chinh_truc')); if (vc && quy(p, vc) >= 80) kim += 0.2;
    let dip = 0; if ((p.bac || 0) >= SK.luong(p) * 6) dip += 0.2; if (vc && vc.node !== p.node) dip += 0.2; if (window.SK && SK.lon(p.node)) dip += 0.1;
    return Math.max(0, Math.min(0.9, goc - kim + (goc > 0.1 ? dip : 0)));
  };

  // ---- đạo lữ khác ----
  const ds = () => (S.gd.tinh || (S.gd.tinh = {}));
  const khoa = (a, b) => [String(a), String(b)].sort().join('|');
  const tach = k => k.split('|').map(x => (x === 'nc' ? 'nc' : +x));
  let chi = {};   // id → [đạo lữ khác] (dựng lại mỗi tháng và sau mỗi lần thêm / bớt)
  const dung = () => { chi = {}; Object.keys(ds()).forEach(k => { const [a, b] = tach(k); (chi[a] || (chi[a] = [])).push(b); (chi[b] || (chi[b] = [])).push(a); }); };
  GDX.khac = id => (S.gd ? (dung(), chi[id] || []) : []);
  GDX.so = id => GDX.khac(id).length + ((id === 'nc' ? S.nm && S.nm.dl : NPCS[id] && NPCS[id].dl) != null ? 1 : 0);
  GDX.them = (a, b) => { ds()[khoa(a, b)] = { t: TH.idx(), biet: [] }; dung(); dem('them_dl'); };
  const bot = (a, b) => { delete ds()[khoa(a, b)]; dung(); if (a === 'nc' || b === 'nc') { const q = nguoi(a === 'nc' ? b : a); if (q) { delete q.dlCua; delete q.qhR; } } };
  const soCua = p => (chi[p.id] || []).length + (p.dl != null ? 1 : 0) + (p.dlCua != null ? 1 : 0);

  const timThem = (p, tai) => {
    if (p.dl == null || p.dlCua != null || soCua(p) >= CF.toiDa || rb('them', p.id) >= CF.them * GDX.bung(p) * 2) return;
    let best = null, v0 = CF.aThem - 1;
    for (const q of (tai[p.node] || [])) {
      if (q === p || q.gioi === p.gioi || q.id === p.dl || (chi[p.id] || []).includes(q.id) || q.dlCua != null || GD.huyet(p, q) || soCua(q) >= CF.toiDa) continue;
      if ((q.dl != null || (chi[q.id] || []).length) && GDX.bung(q) < 0.3) continue;   // người đã có đôi mà không buông thả thì không nhận
      const v = quy(p, q) + rb('ai', p.id, q.id) * 20; if (v > v0) { v0 = v; best = q; }
    }
    if (!best) return;
    GDX.them(p.id, best.id); doi(p, best, 20); const k = relKey(p.id, best.id); if (!REL[k]) REL[k] = 'dao_lu';
    if (window.SU) SU.ghi('dao_lu', p, best, p.node, {});
  };

  // ---- bị lộ và ghen ----
  const gh = m => cl(0.2 + 0.5 * tg(m, 'hay_thu_vat') + 0.4 * tg(m, 'ai_ky') + 0.3 * tg(m, 'nong_nay') + 0.3 * tg(m, 'chung_tinh') - 0.3 * tg(m, 'nhan_nai') - 0.2 * tg(m, 'hao_phong') - 0.3 * tg(m, 'phong_tung'));
  const ghen = () => {
    for (const k of Object.keys(ds())) {
      const rec = ds()[k]; if (!rec) continue; const [i, j] = tach(k), a = nguoi(i), b = nguoi(j);
      if (!a || !b || a.chet || b.chet) { bot(i, j); continue; }
      // mỗi bên của cặp này có thể có người khác nữa đang chờ: người chính và các đạo lữ khác
      for (const [x, y] of [[a, b], [b, a]]) {
        const ix = x === S ? 'nc' : x.id, iy = y === S ? 'nc' : y.id;
        const lq = [x === S ? S.nm && S.nm.dl : x.dl].concat(chi[ix] || []).filter(v => v != null && v !== iy && v !== 'nc');
        for (const im of lq) {
          const m = NPCS[im]; if (!song(m) || !ds()[k]) continue;
          if (!rec.biet.includes(im)) { const cung = m.node === (x === S ? S.node : x.node); if (rb('lo', k, im) >= (cung ? CF.lo : CF.loXa)) continue; rec.biet.push(im); dem('lo'); if (x === S) log(`${m.ten} đã biết chuyện bạn với ${ten(y)}.`, 'b'); }
          phanUng(m, x, y, k, gh(m));
        }
      }
    }
  };
  const phanUng = (m, x, y, k, g) => {
    if (rb('pu', k, m.id) >= CF.phanUng * g) return;
    if (y !== S && y.node === m.node && tg(m, 'nong_nay') + tg(m, 'hieu_thang') > 0.3 && window.XH && XH.thach && !(m.bt > 0) && !(y.bt > 0) && rb('danh', k, m.id) < CF.danh) { dem('danh_ghen'); han(m, y, 20); XH.thach(m, y, m.node); }
    else if (x === S) { m.hc = Math.max(0, (m.hc || 0) - 10); dem('cai_ghen'); log(`${m.ten} làm ầm lên vì ${ten(y)}.`, 'b');
      if (m.hc < 20 && S.nm && S.nm.dl === m.id) { S.nm.dl = null; delete m.dlCua; delete m.qhR; delete m.vc; dem('ly'); log(`${m.ten} dứt tình với bạn.`, 'b'); } }
    else { cai(m, x, CF.cai); if (y !== S) han(m, y, 10); dem('cai_ghen'); if (rb('nguoi', k) < CF.dut * (1 - GDX.bung(x))) { bot(x.id, y === S ? 'nc' : y.id); dem('dut'); } }
  };

  // ---- vợ chồng cãi và bỏ nhau ----
  const boNhau = (p, q) => {
    const cuoi = p.vc; p.cn = q.cn = 0; p.dl = q.dl = null; delete p.vc; delete q.vc; delete p.dlT; delete q.dlT; delete REL[relKey(p.id, q.id)]; han(p, q, 15); han(q, p, 15);
    const h = p.nhaO && S.gd.nha && S.gd.nha[p.nhaO];
    if (h && q.nhaO === p.nhaO) { const di = h.ds[0] === p.id ? q : p; h.ds = h.ds.filter(v => v !== di.id); delete di.nhaO; }
    dem(cuoi ? 'ly' : 'chia_tay'); if (cuoi) bao(`${p.ten} và ${q.ten} bỏ nhau.`, p.node);
  };
  const vcThang = p => {
    const q = p.dl != null && NPCS[p.dl]; if (!song(q) || p.id > q.id) return;
    if (p.node === q.node) {
      const tui = (p.bac || 0) < SK.luong(p) * 0.5 || (q.bac || 0) < SK.luong(q) * 0.5;
      if (rb('cai', p.id) < CF.caiXs * (1 + tg(p, 'nong_nay') + tg(q, 'nong_nay') + tg(p, 'tham') + tg(q, 'tham')) + (tui ? CF.caiTui : 0)) { cai(p, q, CF.cai); dem('cai'); }
    }
    if (p.node === q.node && rb('lanh', p.id) < CF.lanh * (1 - tg(p, 'hay_thu_vat') / 2)) { doi(p, q, CF.lanhA); p.cn = Math.max(0, (p.cn || 0) - 1); q.cn = Math.max(0, (q.cn || 0) - 1); dem('lam_lanh'); }   // làm lành sau cãi
    if (Math.min(quy(p, q), quy(q, p)) < CF.bo && Math.max(p.cn || 0, q.cn || 0) >= 2 && rb('bo', p.id) < CF.boXs) boNhau(p, q);
  };
  // người cũ đã đi: đạo lữ khác (nếu cả hai còn trống) thành người chính
  const len = p => { if (p.dl != null || p.dlCua != null) return; const v = (chi[p.id] || []).find(x => x !== 'nc' && song(NPCS[x]) && NPCS[x].dl == null); if (v == null) return; p.dl = v; NPCS[v].dl = p.id; p.dlT = NPCS[v].dlT = TH.idx(); bot(p.id, v); };

  // ---- cha mẹ và con đã lớn: áp đặt, cãi, từ mặt, làm hoà ----
  const chaMe = c => (c.gd ? [c.gd.cha, c.gd.me].filter(i => i != null && i !== 'nc').map(i => NPCS[i]).filter(song) : []);
  const khat = m => cl(tg(m, 'bao_thu_ban_mon') + tg(m, 'khinh_nguoi') + tg(m, 'hu_vinh') + 0.5 * tg(m, 'da_nghi'));
  const bua = c => tg(c, 'phong_tung') + tg(c, 'nong_nay') + tg(c, 'dung_cam') + tg(c, 'ai_ky');
  const conThang = c => {
    for (const m of chaMe(c)) {
      if ((c.tuMat || []).includes(m.id)) { if (c.node === m.node && rb('hoa', c.id, m.id) < CF.hoa) { c.tuMat = c.tuMat.filter(v => v !== m.id); doi(c, m, 30); if (c.cm) delete c.cm[m.id]; dem('lam_hoa'); } continue; }
      const q = c.dl != null && !c.vc && NPCS[c.dl];
      if (song(q) && c.apDat !== q.id && rb('apdat', c.id, m.id) < CF.apDat * khat(m) && ((q.nac || 1) <= (m.nac || 1) - 2 || (q.bac || 0) < (m.bac || 0) / 2)) {
        c.apDat = q.id; dem('ap_dat');
        if (rb('nghe', c.id) < Math.min(0.9, bua(c))) { cai(c, m, CF.cai * 2); (c.cm || (c.cm = {}))[m.id] = (c.cm[m.id] || 0) + 1; dem('cai_cha_me'); bao(`${c.ten} cãi lời ${m.ten}, không chịu dứt với ${q.ten}.`, c.node); }
        else { boNhau(c, q); cai(c, m, CF.cai); (c.cm || (c.cm = {}))[m.id] = (c.cm[m.id] || 0) + 1; }
      }
      if (c.node === m.node && rb('caicm', c.id, m.id) < CF.caiXs * (bua(c) + khat(m))) { cai(c, m, CF.cai); (c.cm || (c.cm = {}))[m.id] = (c.cm[m.id] || 0) + 1; dem('cai_cha_me'); }
      if (Math.min(quy(m, c), quy(c, m)) < CF.tuMat && ((c.cm || {})[m.id] || 0) >= 2 && rb('tumat', c.id, m.id) < CF.tuMatXs) { (c.tuMat || (c.tuMat = [])).push(m.id); han(m, c, 15); dem('tu_mat'); bao(`${m.ten} và ${c.ten} từ mặt nhau.`, m.node); }
    }
  };

  GDX.thang = () => {
    GD.dam(); if (!S.gd) return; const t = TH.idx(); if (S.gd.gdxT === t) return; S.gd.gdxT = t;
    const L = NPCS.filter(p => song(p) && NODE[p.node]), tai = {}; L.forEach(p => { gan1(p); (tai[p.node] || (tai[p.node] = [])).push(p); });
    dung();
    for (const p of L) { vcThang(p); conThang(p); len(p); timThem(p, tai); }
    ghen();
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
