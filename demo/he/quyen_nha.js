/* QUYỀN QUYẾT ĐỊNH NHÀ CỬA (the_gioi/132, người dùng 2026-12-18: «cả người chơi, làm đầy đủ»). Nạp sau nha_h2.js, quy_gia_dinh.js. Tắt: ?qn=0. Số tạm (QN.CF).
   - Gia chủ = người còn sống đứng đầu h.ds ('nc' = người chơi). Việc lớn (nâng nhà, xây, thuê người, bán nhà, rút quỹ vượt phần góp) do gia chủ quyết.
   - NPC làm gia chủ: người nhà ở nút đề xuất (nha_h2 gọi QN.duyet), gia chủ cân nhắc qua CHON (gd_dong_y / gd_tu_choi): hảo cảm, kho đủ không, tính cách.
   - Người chơi làm gia chủ: người nhà ở nút đề xuất (CHON gd_de_xuat) vào hộp thư của nhà (h.de), người chơi bấm đồng ý / từ chối (về nhà mới duyệt được, 3 tháng không trả lời thì coi như từ chối);
     người nhà góp quỹ chung và xin tiền đi đường như nhà NPC (quy_gia_dinh.js). Duyệt thì chi từ quỹ trước. Nút «Chi từ quỹ trước» cho việc người chơi tự làm.
   - Người chơi làm người nhà (ở nhờ nhà NPC): việc lớn thành lời xin với gia chủ (trả lời ngay), chi từ quỹ nhà; không bán nhà được; rút quỹ quá phần mình góp phải xin; dọn ra riêng thì gia chủ cân nhắc phần mang đi.
   Dữ liệu: h.de = [{ k, x, ai, t, so }], h.qnCho = { loại: tháng được xin lại }, h.chiQuy, h.gop['nc']. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || !window.NHA || !window.NHA.CF2 || !window.GDX || !window.TH || /[?&]qn=0(&|$)/.test(location.search)) return;
  const CF = { cho: 3, han: 3, deCach: 4, toiDa: 3, mat: 2, duoc: 1, chia: 0.3, giuRieng: 3, diDuong: 3, gopTL: 0.4, khoMuc: 6, tuQuyet: 0.5, buocXin: 100, ghiChuNha: 30 };   // tạm
  const QN = window.QN = { CF, bo: false };
  const ds = () => (S.gd && S.gd.nha) || {};
  const rb = (...a) => RNG.bam(['qn', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo && !(q.giam > S.ngay);
  const idH = h => Object.keys(ds()).find(k => ds()[k] === h);
  const chuH = h => { for (const i of h.ds) { if (i === 'nc') return S; if (song(NPCS[i])) return NPCS[i]; } return null; };
  QN.chu = chuH;
  const hc = p => Math.max(0, Math.min(100, (p && p.hc) || 0));
  const quy = (a, b) => { if (a === S) return 0; if (b === S) return hc(a); const z = QH.cap(a, b); return z ? z.a || 0 : 0; };   // a quý b bao nhiêu
  const doiQ = (a, b, d) => { if (a === S || b === S) { const m = a === S ? b : a; if (a !== S) m.hc = Math.max(0, (m.hc || 0) + d); return; } const z = QH.cap(a, b); z.a = Math.max(0, Math.min(100, (z.a || 0) + d)); };
  const tai = h => h.ds.filter(i => i !== 'nc' && song(NPCS[i]) && NPCS[i].node === h.nut).map(i => NPCS[i]);
  const ten = i => (i === S ? 'bạn' : i.ten);
  const NHAL = window.NHA;

  /* Gia chủ NPC cân nhắc một đề xuất của người nhà m (gia: bạc phải chi từ kho). Trả true nếu đồng ý. */
  const quyet = (chu, m, h, gia, loai) => {
    const a = quy(chu, m), du = h.kho.bac >= gia, re = gia <= h.kho.bac * 0.5;
    const c = GDX.chon(chu, 'dx' + loai + (m === S ? 'nc' : m.id), { gd_tu_choi: 0.4 + 0.6 * (100 - a) / 100 + (du ? 0 : 0.4), gd_dong_y: 0.6 + a / 100 + (re ? 0.3 : du ? 0.1 : 0) });
    return c === 'gd_dong_y';
  };
  /* nha_h2.js gọi trước mỗi việc lớn của nhà NPC: người nhà ở nút đề xuất thì gia chủ phải duyệt. */
  QN.duyet = (h, loai, gia) => {
    if (QN.bo) return true;
    const chu = chuH(h); if (!chu || chu === S || !S.gd) return true;
    const t = TH.idx(), cho = h.qnCho || (h.qnCho = {}); if ((cho[loai] || 0) > t) return false;
    const m = tai(h).filter(p => p !== chu); if (!m.length || rb('dx', idH(h), loai) < CF.tuQuyet) { dem('nha_chu_quyet'); return true; }
    const p = m[Math.floor(rb('dxm', idH(h), loai) * m.length)], ok = quyet(chu, p, h, gia || 0, loai);
    if (ok) { dem('de_duoc'); doiQ(p, chu, CF.duoc); return true; }
    dem('de_bi_tu'); cho[loai] = t + CF.cho; doiQ(p, chu, -CF.mat); return false;
  };

  /* ---------- tháng: người nhà góp quỹ, xin tiền đi đường, đề xuất với người chơi (nhà của người chơi) ---------- */
  const cu = (h, k, x) => (h.de || []).some(d => d.k === k && d.x === x);
  const ungVien = h => {
    const o = [], ct = h.ct || {};
    if ((h.muc || 1) < 2 && NHAL.gioiHan(h.nut)[1] >= 2) o.push({ k: 'nang', gia: NHAL.giaNang() });
    if ((h.muc || 1) >= 2) for (const x of ['xuong', 'vuon', 'tro', 'gac']) if (!ct[x] || (x === 'xuong' && NHAL.nX && NHAL.nX(h) < NHAL.duXuong(h))) o.push({ k: 'xay', x, gia: NHAL.giaCT() });
    if ((ct.vuon || ct.xuong || ct.tro) && h.lam == null) o.push({ k: 'thue', x: 'lam', gia: 0 });
    if (h.vien == null) o.push({ k: 'thue', x: 'vien', gia: 0 });
    return o.filter(c => !cu(h, c.k, c.x));
  };
  const tienDi = (h, m, so) => { const g = h.gop || (h.gop = {}); const l = Math.min(h.kho.bac, so); if (l > 0) { h.kho.bac -= l; m.bac = (m.bac || 0) + l; g[m.id] = (g[m.id] || 0) - l; dem('mang_di', l); } return l; };
  const thangNha = (h, id) => {
    const t = TH.idx(); h.de = (h.de || []).filter(d => {
      if (t - d.t < CF.han) return true;
      const m = NPCS[d.ai]; dem('de_het_han');
      if (m) { doiQ(m, S, -1); if (d.k === 'tien') tienDi(h, m, Math.round(Math.max(0, (h.gop || {})[m.id] || 0) * CF.chia)); }
      return false; });
    const g = h.gop || (h.gop = {}), ng = h.ds.filter(i => i !== 'nc' && song(NPCS[i])).length, can = Math.max(1, ng) * SK.luong(S) * CF.khoMuc;
    for (const i of h.ds) {
      const m = i !== 'nc' && NPCS[i]; if (!song(m)) continue;
      const o = m.gdO, nay = m.node === h.nut; m.gdO = nay; const lg = SK.luong(m), a = hc(m);
      if (nay) {
        const du = (m.bac || 0) - lg * CF.giuRieng;
        if (du >= lg) { const thieu = Math.max(0, Math.min(1, 1 - h.kho.bac / can));
          if (GDX.chon(m, 'qgop', { gd_giu: 0.8, gd_gop: 0.3 + 0.5 * a / 100 + 0.6 * thieu }) === 'gd_gop') { const c = Math.round(du * CF.gopTL); m.bac -= c; h.kho.bac += c; g[m.id] = (g[m.id] || 0) + c; dem('con_gop', c); dem('nc_quy_gop', c); } }
        if (h.de.length < CF.toiDa && (t - (m.qnDe || -99)) >= CF.deCach && GDX.chon(m, 'qde', { gd_binh_yen: 0.7, gd_de_xuat: 0.3 }) === 'gd_de_xuat') {
          const u = ungVien(h); if (u.length) { const c = u[Math.floor(rb('uv', m.id) * u.length)]; h.de.push({ k: c.k, x: c.x, ai: m.id, t, so: c.gia }); m.qnDe = t; dem('de_den_nc'); } }
      } else if (o === true && h.kho.bac > 0) {   // vừa rời nút nhà: xin tiền đi đường, chờ người chơi trả lời
        const can2 = Math.round(lg * CF.diDuong) - (m.bac || 0); if (can2 > 0 && !h.de.some(d => d.k === 'tien' && d.ai === m.id)) { h.de.push({ k: 'tien', ai: m.id, t, so: Math.min(can2, h.kho.bac) }); dem('xin_tien_nc'); } }
    }
  };
  QN.thang = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.qnT === t) return; S.gd.qnT = t;
    for (const [id, h] of Object.entries(ds())) { if (!h.kho || !h.ds.includes('nc') || chuH(h) !== S) continue; thangNha(h, id); }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { QN.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  /* ---------- người chơi ---------- */
  const l1 = NHAL.lam;
  const chiTuQuy = (h, lenh) => {   // kho trước, thiếu thì bạc mình
    const m = h.kho.bac, pre = S.bac; S.bac += m; h.kho.bac = 0; QN.bo = true; try { l1(lenh); } finally { QN.bo = false; }
    const tieu = pre + m - S.bac, tu = Math.min(m, Math.max(0, tieu)); h.kho.bac = m - tu; S.bac -= (m - tu); if (tu > 0) dem('nc_chi_quy', tu);
  };
  const chiChiKho = (h, lenh) => {   // gia chủ NPC duyệt: chỉ chi từ quỹ nhà
    const pre = S.bac; S.bac = h.kho.bac; h.kho.bac = 0; QN.bo = true; try { l1(lenh); } finally { QN.bo = false; }
    h.kho.bac = S.bac; S.bac = pre;
  };
  const LON = ['nang', 'xay', 'thue', 'thoi', 'mo'];
  const nhoLenh = (d) => (d.k === 'nang' ? 'nang' : d.k + ':' + d.x);
  NHAL.lam = function (lenh) {
    const [k, x] = lenh.split(':'), h = ds()[S.nhaO];
    if (k === 'qn_o') { return xinO(x); }
    if (!h) return l1(lenh);
    const chu = chuH(h);
    if (k === 'qn_quy') { h.chiQuy = !h.chiQuy; if (typeof render === 'function') render(); return; }
    if (k === 'qn_ok' || k === 'qn_no') return traLoi(h, +x, k === 'qn_ok');
    if (chu === S) { if (LON.includes(k) && h.chiQuy && h.kho.bac > 0 && S.node === h.nut) { chiTuQuy(h, lenh); if (typeof render === 'function') render(); return; } return l1(lenh); }
    if (!chu) return l1(lenh);
    // ---- người chơi là người nhà của gia chủ NPC ----
    const g = h.gop || (h.gop = {});
    if (k === 'cat' && S.node === h.nut) { const c = Math.min(S.bac, +x); S.bac -= c; h.kho.bac += c; g.nc = (g.nc || 0) + c; if (typeof render === 'function') render(); return; }
    if (k === 'rut' && S.node === h.nut) {
      const so = Math.min(h.kho.bac, +x), phep = Math.max(0, g.nc || 0);
      if (so <= phep) { h.kho.bac -= so; S.bac += so; g.nc = (g.nc || 0) - so; return log(`Bạn rút ${so} bạc phần mình đã góp.`, 'm'); }
      const ok = quyet(chu, S, h, so, 'rut'); dem(ok ? 'xin_duoc' : 'xin_bi_tu_choi');
      if (ok) { h.kho.bac -= so; S.bac += so; g.nc = (g.nc || 0) - so; doiQ(S, chu, 0); log(`${chu.ten} gật đầu: «Cần thì cứ lấy.» Bạn lấy ${so} bạc từ quỹ nhà.`, 'm'); }
      else { const lay = Math.min(so, phep); if (lay > 0) { h.kho.bac -= lay; S.bac += lay; g.nc = (g.nc || 0) - lay; } log(`${chu.ten} lắc đầu: «Quỹ nhà không phải túi riêng.»${lay > 0 ? ` Chỉ lấy lại phần mình góp (${lay}).` : ''}`, 'b'); }
      if (typeof render === 'function') render(); return;
    }
    if (k === 'ban') return log('Nhà này của ' + chu.ten + ', chỉ gia chủ mới bán được.', 'b');
    if (LON.includes(k)) {
      if (k !== 'thoi' && k !== 'mo' && S.node !== h.nut) return log('Về tới nhà mới bàn việc nhà được.', 'b');
      const gia = k === 'nang' ? NHAL.giaNang() : k === 'xay' ? NHAL.giaCT() : 0;
      if (gia > h.kho.bac) return log('Quỹ nhà không đủ để ' + chu.ten + ' chi việc này.', 'b');
      const ok = quyet(chu, S, h, gia, 'nc_' + k); dem(ok ? 'de_nc_duoc' : 'de_nc_bi_tu');
      if (!ok) { log(`${chu.ten} không đồng ý: «Việc nhà để ta tính.»`, 'b'); return; }
      log(`${chu.ten} đồng ý, chi từ quỹ nhà.`, 'm'); chiChiKho(h, lenh); if (typeof render === 'function') render(); return;
    }
    if (k === 'mua') {   // dọn ra mua nhà riêng: chỉ mang phần được cho
      const g0 = Math.max(0, g.nc || 0), kho0 = h.kho.bac, ok = quyet(chu, S, h, 0, 'ra'), mang = Math.min(kho0, ok ? Math.max(g0, Math.round(kho0 * 0.2)) : Math.round(g0 * CF.chia));
      h.kho.bac = mang; const dm = h; l1(lenh); const moi = ds()[S.nhaO]; if (moi !== dm) { dm.kho.bac = kho0 - mang; g.nc = 0; dem('nc_don_ra'); } else dm.kho.bac = kho0; return;
    }
    if (k === 'qn_ra') { const ok = quyet(chu, S, h, 0, 'ra'), g0 = Math.max(0, g.nc || 0), mang = Math.min(h.kho.bac, ok ? Math.max(g0, Math.round(h.kho.bac * 0.2)) : Math.round(g0 * CF.chia));
      h.kho.bac -= mang; S.bac += mang; h.ds = h.ds.filter(i => i !== 'nc'); delete S.nhaO; g.nc = 0; dem('nc_don_ra'); log(`Bạn dọn ra ở riêng${mang ? `, mang theo ${mang} bạc` : ''}.`, 'm'); if (typeof render === 'function') render(); return; }
    return l1(lenh);
  };
  const xinO = id => {
    const h = ds()[id], chu = h && chuH(h); if (!h || !chu || chu === S || S.nhaO || h.nut !== S.node) return;
    const t = TH.idx(); S.qnXin = S.qnXin || {}; if ((S.qnXin[id] || 0) > t) return log('Mới bị từ chối, chờ ít lâu hãy xin lại.', 'b');
    const a = hc(chu), ok = GDX.chon(chu, 'o' + id, { gd_tu_choi: 0.6 + 0.8 * (100 - a) / 100, gd_dong_y: 0.4 + a / 100 + (h.ds.length < 4 ? 0.3 : 0) }) === 'gd_dong_y';
    if (!ok) { S.qnXin[id] = t + 6; return log(`${chu.ten} từ chối cho ở nhờ.`, 'b'); }
    h.ds.push('nc'); S.nhaO = id; dem('nc_o_nho'); log(`${chu.ten} cho bạn ở nhờ. Việc lớn trong nhà phải hỏi ${chu.ten}.`, 'm'); if (typeof render === 'function') render();
  };
  const traLoi = (h, i, dongY) => {
    const d = (h.de || [])[i]; if (!d) return; const m = NPCS[d.ai];
    if (S.node !== h.nut) return log('Về tới nhà mới duyệt việc nhà được.', 'b');
    h.de.splice(i, 1);
    if (!dongY) { if (m) { doiQ(m, S, -CF.mat); if (d.k === 'tien') tienDi(h, m, Math.round(Math.max(0, (h.gop || {})[m.id] || 0) * CF.chia)); } dem('de_nc_tu'); log(`Bạn từ chối${m ? ' ' + m.ten : ''}.`, 'm'); }
    else if (d.k === 'tien') { if (m) tienDi(h, m, d.so); dem('xin_duoc_nc'); log(`Bạn cho ${m ? m.ten : 'người nhà'} ${d.so} bạc đi đường.`, 'm'); }
    else { const snap = () => S.bac + h.kho.bac + '|' + h.muc + '|' + JSON.stringify(h.ct || {}) + '|' + h.lam + '|' + h.vien, pre = snap(); chiTuQuy(h, nhoLenh(d)); if (snap() !== pre) { dem('de_nc_duyet'); if (m) doiQ(m, S, CF.duoc); } else if (m) doiQ(m, S, 0); }
    if (typeof render === 'function') render();
  };

  /* ---------- giao diện ---------- */
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  const TEN = { nang: 'nâng nhà lên mức 2', xay: x => 'xây ' + ({ xuong: 'xưởng', vuon: 'vườn', tro: 'nhà trọ', gac: 'phòng gác' }[x] || x), thue: x => 'thuê ' + ({ lam: 'người làm', vien: 'hộ viện' }[x] || x) };
  const m0 = NHAL.html;
  NHAL.html = function () {
    let r = m0.apply(this, arguments); const h = ds()[S.nhaO];
    if (!h) {
      const o = Object.entries(ds()).filter(([, z]) => z.nut === S.node && z.ds.length && chuH(z) && chuH(z) !== S && hc(chuH(z)) >= CF.ghiChuNha && !((S.qnXin || {})[idH(z)] > TH.idx()));
      return o.length ? r + `<div class="m" style="margin-top:6px">Xin ở nhờ (việc lớn trong nhà phải hỏi gia chủ):</div><div class="row">${o.slice(0, 3).map(([id, z]) => nut('qn_o:' + id, 'Ở nhờ nhà ' + e(chuH(z).ten))).join('')}</div>` : r;
    }
    const chu = chuH(h); if (!chu) return r;
    if (chu === S) {
      r += `<div class="m" style="margin-top:6px">Quỹ chung: ${h.kho.bac} bạc · người nhà góp ${Math.round(Object.values(h.gop || {}).reduce((a, v) => a + Math.max(0, v), 0))} ${nut('qn_quy', h.chiQuy ? '✓ Chi từ quỹ trước' : 'Chi từ quỹ trước: tắt')}</div>`;
      const de = h.de || [];
      if (de.length) r += `<div class="m" style="margin-top:6px">Người nhà đề xuất (${S.node === h.nut ? 'duyệt được' : 'về nhà mới duyệt được'}, ${CF.han} tháng không trả lời coi như từ chối):</div>` + de.map((d, i) => { const m = NPCS[d.ai], mo = d.k === 'tien' ? `xin ${d.so} bạc quỹ đi đường` : `muốn ${(typeof TEN[d.k] === 'function' ? TEN[d.k](d.x) : TEN[d.k])}${d.so ? ` (${d.so} bạc, chi từ quỹ trước)` : ''}`; return `<div class="row"><span class="m">${e(m ? m.ten : '?')} ${mo}</span>${nut('qn_ok:' + i, 'Đồng ý')}${nut('qn_no:' + i, 'Từ chối')}</div>`; }).join('');
      return r;
    }
    r = r.replace(/<button[^>]*data-nha="ban"[^>]*>.*?<\/button>/, '');
    const g = Math.max(0, (h.gop || {}).nc || 0);
    return r + `<div class="m" style="margin-top:6px">Gia chủ: <b>${e(chu.ten)}</b> (quý bạn ${Math.round(hc(chu))}). Bạn ở nhờ: việc lớn (nâng nhà, xây, thuê người) phải xin gia chủ và chi từ quỹ nhà; rút quá phần mình góp (${g}) cũng phải xin.</div><div class="row">${nut('qn_ra', 'Dọn ra ở riêng')}</div>`;
  };
})();
