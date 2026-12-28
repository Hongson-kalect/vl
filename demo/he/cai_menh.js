/* cai_menh.js — CM, bước 6.4 (the_gioi/182 đợt Đ1–Đ2): qua một đại cảnh giới thì chọn một trong ba thẻ (A chỉ số · B trong trận · C đời sống), cả đời không đổi.
   - Ranh r1–r5: rời nấc 4, 7, 11, 15, 18. Mọi đường lên nấc gọi CM.lenNac(nấc cũ): TUH.lenNac (đường chính), CY.dotPha (hấp thụ, thưởng mô phỏng, đột phá cũ), nút thử. S.cm.qua chặn chạy hai lần; nhảy hai ranh ra hai mục chờ.
   - Căn cơ = trung bình các mặt căn cốt so với chuẩn của dải vừa đi hết. Bậc và món gieo bằng RNG.bam (hạt ván, người, ranh, ô, lần): nạp lại không đổi được; không đụng dãy rnd().
   - Tác dụng đi qua TRAN (tran.js). Món loại B và phần cơ chế trận của món Q (khoá «cho» trong dữ liệu) chưa có tác dụng: đợt Đ3, cùng hệ trận mới.
   - Thẻ mà mọi tác dụng đều chờ hệ trận mới thì ẩn, không chọn được (người dùng chốt 2026-12-24): vẫn gieo và giữ trong S.cm.cho, làm xong Đ3 thì đặt CM.hienTran = true là hiện lại.
   - Mô phỏng (Đ5): bản sao qua ranh thì sinh thẻ của riêng dòng đời đó (khoá gieo thêm hạt bản sao), mo_phong.js dừng hỏi; chọn cho bản sao, ván thật không đổi. CM.mp = đang chạy bản sao.
   - NPC: cai_menh_npc.js (bước 6.9) dùng CM.canCo, CM.gieo.
   Lưu: S.cm = { ds: [{ r, ma, bac, thay? }], cho: [{ r, can_co, lua: [{ ma, bac, lan, nangCap? }] }], qua: { r: 1 }, ngo: điểm ngộ tính đã cộng }. bac: 0 thường, 1 hiếm, 2 quý.
   Tắt: ?cm=0. Nạp sau thu_thach.js. MỌI SỐ LÀ TẠM (the_gioi/du_lieu/cai_menh.json). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TUH || !window.TRAN || !(window.DATA_HE || {}).cai_menh) return;
  const D = DATA_HE.cai_menh, CF = D, MON = {}, NGUYEN = new Set(D.nguyen); D.mon.forEach(m => { MON[m.ma] = m; });
  const CM = window.CM = { CF, MON, bat: !/[?&]cm=0(&|$)/.test(location.search), ui: { mo: false, r: 0, hoi: -1 } };
  const dam = () => S.cm || (S.cm = { ds: [], cho: [], qua: {} }), ngam = () => !!(window.TG && TG.ngam), khoa = () => ngam() && !CM.mp;   // khoa: chạy ngầm mà không phải mô phỏng
  const maAi = ai => (ai === S ? 'nc' : 'p' + ai.id), dai = r => TUH.CF.dai[r - 1], daiMoi = r => (window.CG ? CG.dai(D.ranh[r - 1] + 1).replace(/^\d+\.\s*/, '') : '');

  CM.hienTran = false; CM.an = t => { const m = MON[t.ma]; return !CM.hienTran && !m.gia; };

  // ---- căn cơ (0–100), tỉ lệ bậc ----
  CM.ranh = n => D.ranh.indexOf(n) + 1;   // nấc này là nấc cuối của dải nào (0: không phải)
  CM.canCo = (ai, r) => { const d = dai(r), ds = d.mat || TUH.CF.mat, v = ds.reduce((a, k) => a + Math.min(1, (ai === S ? TUH.tuChat(k) : TUH.tcNpc(ai, k).v) / d.chuan), 0) / ds.length; return Math.round(v * 1000) / 10; };
  CM.tiLe = c => D.ti_le.map(([a, b]) => a + (b - a) * Math.max(0, Math.min(100, c)) / 100);
  // giá trị một chỉ số của món ở bậc b, ranh r; null: món không có bậc đó
  CM.gia = (m, k, b, r) => {
    const a = (m.gia || {})[k] || (m.cho || {})[k]; let v = a[b]; if (b === 2 && v == null && a[1] != null) v = a[1] * D.quy_he; if (v == null) return null;
    v *= m.lon ? 1 + D.theo_ranh * (r - 1) : 1; return NGUYEN.has(k) ? Math.round(v) : Math.round(v * 1e4) / 1e4;
  };
  const khoaMon = m => Object.keys(m.gia || {}).concat(Object.keys(m.cho || {})), coBac = (m, b) => CM.gia(m, khoaMon(m)[0], b, m.ranh[0]) != null;
  const daCo = ds => { const o = {}; (ds || []).forEach(x => { o[x.ma] = x.bac; }); return o; };
  // gieo một ô: bậc theo căn cơ, rồi món theo trọng số trong các món hợp lệ (đúng ranh, có bậc đó, chưa có ở bậc bằng hoặc cao hơn)
  const gieoTu = (k, r, c, co, loc, nhan) => {
    const t = CM.tiLe(c), u = RNG.bam(k + '|bac');
    const goc = u < t[2] ? 2 : u < t[2] + t[1] ? 1 : 0;
    for (const b of [2, 1, 0].filter(x => x <= goc).concat([1, 2].filter(x => x > goc))) {   // không có món ở bậc này thì hạ một bậc; hạ hết mới lên
      const ds = D.mon.filter(m => loc(m) && r >= m.ranh[0] && r <= m.ranh[1] && coBac(m, b) && !(co[m.ma] >= b)); if (!ds.length) continue;
      const w = m => m.trong * (m.rieng ? D.rieng_he : 1) * (nhan ? nhan(m) : 1); let x = RNG.bam(k + '|mon') * ds.reduce((a, m) => a + w(m), 0), m = ds[ds.length - 1];
      for (const y of ds) { x -= w(y); if (x < 0) { m = y; break; } }
      const o = { ma: m.ma, bac: b, lan: 0 }; if (co[m.ma] != null) o.nangCap = co[m.ma]; return o;
    }
    return null;
  };
  const khoaGieo = (ai, r, loai, lan) => ['cm', window.NPC_SEED || 1, maAi(ai), r, loai, lan].join('|') + (CM.mp && ai === S ? '|mp' + RNG.hatLech : '');
  CM.gieo = function (ai, r, loai, lan, c, co, loc) {
    const o = gieoTu(khoaGieo(ai, r, loai, lan), r, c, co, m => m.loai === loai && (!loc || loc(m))); if (o) o.lan = lan; return o;
  };
  // ---- bàn thẻ của người chơi (195 đợt 1): tối đa o_phai ô thẻ phái, còn lại thẻ thường; lai = đã gieo lại mấy lần ----
  const gieoPhai = (ai, r, lan, c, co, loc) => {
    const n = {}; Object.keys(co).forEach(ma => { const p = MON[ma] && MON[ma].phai; if (p) n[p] = (n[p] || 0) + 1; });
    const o = gieoTu(khoaGieo(ai, r, 'P', lan), r, c, co, m => m.phai && !CM.an({ ma: m.ma }) && loc(m), m => Math.pow(2, n[m.phai] || 0)); if (o) o.lan = lan; return o;
  };
  const gieoThuong = (ai, r, loai, lan, c, co, loc) => CM.gieo(ai, r, loai, lan, c, co, m => !m.phai && !CM.an({ ma: m.ma }) && loc(m));
  CM.raThe = function (ai, r, c, co, lai) {
    const ra = [], dung = new Set(), moi = m => !dung.has(m.ma), goc = (lai || 0) * 10, them = o => { if (o) { ra.push(o); dung.add(o.ma); } return !!o; };
    for (let j = 0; j < D.o_phai; j++) if (!them(gieoPhai(ai, r, goc + j, c, co, moi))) break;
    for (let j = ra.length; j < D.so_o; j++) { const L = j % 2 ? ['C', 'A'] : ['A', 'C']; if (!them(gieoThuong(ai, r, L[0], goc + j, c, co, moi)) && !them(gieoThuong(ai, r, L[1], goc + j, c, co, moi))) break; }
    return ra;
  };

  // ---- qua ranh ----
  const henLuu = () => { if (CM._hen) return; CM._hen = true; setTimeout(() => { CM._hen = false; if (window.LUU) LUU.save('auto'); }, 0); };   // lưu sau khi việc đang chạy xong, không lưu giữa chừng
  CM.quaRanh = function (r) {
    if (!CM.bat || khoa() || !D.ranh[r - 1]) return false;
    const o = dam(); if (o.qua[r]) return false; o.qua[r] = 1;
    const c = CM.canCo(S, r), co = daCo(o.ds); o.cho.push({ r, can_co: c, lua: CM.raThe(S, r, c, co, 0), lai: 0 }); if (ngam()) { o.cho[o.cho.length - 1].mp = 1; return true; }
    CM.ui.mo = true; CM.ui.r = r; CM.ui.hoi = -1; henLuu(); return true;
  };
  const cacRanh = (n0, n1) => D.ranh.map((n, i) => (n0 <= n && n1 > n ? i + 1 : 0)).filter(Boolean);
  CM.lenNac = n0 => cacRanh(n0, S.nac).forEach(r => { if (CM.quaRanh(r)) log(LOI.t('cm.log.moi', { dai: daiMoi(r) }), 'a'); });
  // bản lưu cũ đã qua ranh mà chưa có mục nào: mỗi ranh một mục chờ (luu.js gọi lúc nạp)
  CM.bu = () => { const n = cacRanh(1, S.nac).filter(r => CM.quaRanh(r)).length; if (n) log(LOI.t('cm.log.bu', { n }), 'a'); return n; };

  // ---- tác dụng ----
  const cong = (ds, cho) => { const o = {}; ds.forEach(x => { const m = MON[x.ma]; if (m) Object.keys(m.gia || {}).concat(cho ? Object.keys(m.cho || {}) : []).forEach(k => { o[k] = (o[k] || 0) + CM.gia(m, k, x.bac, x.r); }); }); return o; };
  // bộ theo phái (195 §4.3): đếm thẻ đã lấy; đủ 2, 3 thì cộng phần của mốc đó vào bảng trần
  CM.demPhai = ds => { const o = {}; (ds || []).forEach(x => { const p = MON[x.ma] && MON[x.ma].phai; if (p) o[p] = (o[p] || 0) + 1; }); return o; };
  CM.boCong = ds => { const o = {}; Object.entries(CM.demPhai(ds)).forEach(([p, n]) => Object.entries(D.phai[p].bo).forEach(([moc, v]) => { if (n >= +moc) Object.entries(v).forEach(([k, x]) => { o[k] = (o[k] || 0) + x; }); })); return o; };
  const chuBo = (p, moc) => (D.phai[p].bo[moc] ? LOI.t('cm.bo.' + p + '.' + moc) : LOI.t('cm.bo.cho'));
  const htmlBo = ds => Object.entries(CM.demPhai(ds)).map(([p, n]) => `<p class="m"><b>${LOI.t('cm.bo.dong', { ten: LOI.t('cm.phai.' + p), n })}</b>${n >= 2 ? ': ' + chuBo(p, 2) : ''}</p>`).join('');
  // người chơi được thêm phần bộ; NPC tính bộ ở đợt 5
  TRAN.dangKy('cm', ai => { const l = CM.bat && (ai === S ? S.cm && S.cm.ds : window.CMN && CMN.ds(ai)); if (!l || !l.length) return null; const o = cong(l); if (ai === S) Object.entries(CM.boCong(l)).forEach(([k, v]) => { o[k] = (o[k] || 0) + v; }); return o; });
  // thẻ này nếu chọn thì chỉ số nào bị trần cắt: [{ k, duoc }]. Tính cả phần chờ hệ trận mới
  CM.cat = function (r, t) {
    const m = MON[t.ma], con = cong(((S.cm || {}).ds || []).filter(x => x.ma !== t.ma), true);
    return khoaMon(m).filter(k => D.tran[k]).map(k => { const v = CM.gia(m, k, t.bac, r), thu = x => TRAN.tinh(k, S, { he: 'cm', v: x }).tong; return { k, v, duoc: Math.max(0, Math.round((thu((con[k] || 0) + v) - thu(con[k] || 0)) * 1e4) / 1e4) }; }).filter(x => x.duoc < x.v - 1e-6);
  };
  CM.moTa = (ma, b, r) => { const m = MON[ma], o = {}; khoaMon(m).forEach(k => { o[k] = TRAN.so(k, CM.gia(m, k, b, r)); }); return LOI.t('cm.' + ma + '.mo_ta', o); };
  CM.ten = ma => LOI.t('cm.' + ma + '.ten');
  const tenBac = b => LOI.t('cm.bac.' + D.bac[b]);
  // chọn thẻ thứ i của mục chờ ở ranh r. Không có đường đổi lại
  CM.chon = function (r, i) {
    if (!CM.bat || khoa()) return false; const o = S.cm, e = o && o.cho.find(x => x.r === r), t = e && e.lua[i]; if (!t || CM.an(t)) return false;
    const TH3 = [['khi_huyet', 'hp'], ['noi_cong', 'nc'], ['tam_luc', 'tam']], cu = TH3.map(x => mx(x[0])), truoc = o.ds.find(x => x.ma === t.ma);
    o.ds = o.ds.filter(x => x.ma !== t.ma); const moi = { r, ma: t.ma, bac: t.bac }; if (truoc) moi.thay = [truoc.r].concat(truoc.thay || []); o.ds.push(moi); o.ds.sort((a, b) => a.r - b.r);
    o.cho = o.cho.filter(x => x !== e);
    log(LOI.t('cm.log.chon', { ten: CM.ten(t.ma), bac: tenBac(t.bac), mo_ta: CM.moTa(t.ma, t.bac, r) }), 'a');
    // món vừa lấy không còn hợp lệ ở mục chờ khác: gieo lại đúng ô đó
    const co = daCo(o.ds); o.cho.forEach(x => x.lua.forEach((y, j) => { if (y.ma !== t.ma) return; const khac = m => !x.lua.some((w, k) => k !== j && w.ma === m.ma), M = MON[y.ma], z = M.phai ? gieoPhai(S, x.r, y.lan + 1, x.can_co, co, khac) : gieoThuong(S, x.r, M.loai, y.lan + 1, x.can_co, co, khac); if (z) { x.lua[j] = z; log(LOI.t('cm.log.gieo_lai', { ten: CM.ten(y.ma), moi: CM.ten(z.ma) }), 'm'); } }));
    const ngo = Math.round(TRAN.cua('ngo')); if (ngo !== (o.ngo || 0)) { TUH.themNgo(ngo - (o.ngo || 0), LOI.t('cm.hs.ten')); o.ngo = ngo; }
    TH3.forEach(([k, s], j) => { S[s] += Math.max(0, mx(k) - cu[j]); });   // trần tăng bao nhiêu thì đầy thêm bấy nhiêu
    if (window.LUU && !ngam()) LUU.save('auto'); return true;
  };
  // mô phỏng dừng hỏi: mục chờ đầu tiên sinh trong bản sao → { ops, ap }; thẻ nào cũng ẩn thì bỏ qua mục đó
  CM.mpHoi = function () {
    if (!CM.bat || !CM.mp || !S.cm) return null; let e;
    while ((e = S.cm.cho.find(x => x.mp))) { const L = e.lua.map((x, i) => i).filter(i => !CM.an(e.lua[i])); if (!L.length) { S.cm.cho = S.cm.cho.filter(x => x !== e); continue; }
      const r = e.r; return { ly: LOI.t('cm.mp.ly'), loai: 'cai_menh', mo: LOI.t('cm.mp.mo', { dai: daiMoi(r), c: Math.round(e.can_co) }), ops: L.map(i => LOI.t('cm.mp.op', { ten: CM.ten(e.lua[i].ma), bac: tenBac(e.lua[i].bac), mo_ta: CM.moTa(e.lua[i].ma, e.lua[i].bac, r) })), ap: i => CM.chon(r, L[i]) }; }
    return null;
  };

  // ---- gieo lại (195 §4.4) ----
  const GL = D.gieo_lai;
  CM.gieoLai = function (r) {
    if (!CM.bat || ngam() || CM.mp) return false; const o = S.cm, e = o && o.cho.find(x => x.r === r), lai = e ? e.lai || 0 : 0;
    if (!e || lai >= GL.toi_da || !(S.tui[GL.vat] > 0)) return false;
    themVat(GL.vat, -1); e.lai = lai + 1; e.lua = CM.raThe(S, r, e.can_co, daCo(o.ds), e.lai); CM.ui.hoi = -1;
    log(LOI.t('cm.log.tay'), 'm'); if (window.LUU) LUU.save('auto'); return true;
  };
  CM.giaDan = () => { const cho = ((S.cm || {}).cho || []).map(x => x.r), i = D.ranh.findIndex(n => n >= S.nac); return GL.gia * (cho.length ? Math.min(...cho) : i < 0 ? D.ranh.length : i + 1); };
  const banDan = () => CM.bat && S.nac >= GL.tu_nac && GL.noi.includes(((DATA.dia_diem || {})[S.node] || {}).khuon);
  CM.banDan = banDan;
  CM.muaDan = function () {
    if (!CM.bat || ngam() || !banDan()) return false; const gia = CM.giaDan(); if (S.bac < gia) return false;
    S.bac -= gia; themVat(GL.vat, 1); log(LOI.t('cm.log.mua_dan', { gia }), 'g'); return true;
  };

  // ---- giao diện ----
  CM.soCho = () => (CM.bat && S.cm ? S.cm.cho.length : 0);
  CM.moHop = function () { if (!CM.soCho()) return; CM.ui.mo = true; CM.ui.hoi = -1; if (!S.cm.cho.some(x => x.r === CM.ui.r)) CM.ui.r = S.cm.cho[0].r; CM.ve(); };
  CM.dong = function () { CM.ui.mo = false; CM.ui.hoi = -1; CM.ve(); };
  const chuTiLe = c => { const t = CM.tiLe(c).map(x => Math.round(x * 100)); return LOI.t('cm.ti_le', { a: t[0], b: t[1], c: t[2] }); }, MAU = ['#fff', '#8a5cc2', '#d4a017'];
  const nutMo = () => (CM.soCho() ? `<button class="u-btn son" data-cm="mo">${LOI.t('cm.nut.mo', { n: CM.soCho() })}</button>` : '');
  CM.htmlDuTinh = function () {   // đầu Đạo tu
    const r = CM.bat ? CM.ranh(S.nac) : 0; let h = nutMo(); if (h) h = `<p>${h}</p>`; if (!r || (S.cm && S.cm.qua[r])) return h;
    const c = CM.canCo(S, r); return h + `<p class="m" title="${LOI.t('cm.can_co.y', { dai: dai(r).ten })}"><b>${LOI.t('cm.can_co.du_tinh', { c: Math.round(c) })}</b> (${LOI.t('cm.can_co.y', { dai: dai(r).ten })}). ${chuTiLe(c)}.</p>`;
  };
  CM.htmlThe = function (r, t, i, hoi) {
    const m = MON[t.ma], cat = CM.cat(r, t), cho = m.cho ? `<p class="m">${LOI.t(m.gia ? 'cm.cho_tran' : 'cm.cho_tran_ca')}</p>` : '';
    return `<div class="cm-the" data-bac="${D.bac[t.bac]}" style="flex:1 1 200px;min-width:180px;border:3px solid ${MAU[t.bac]};box-shadow:0 1px 5px #0006;border-radius:6px;padding:10px 12px;box-sizing:border-box;display:flex;flex-direction:column">`
      + `<div class="m">${m.phai ? LOI.t('cm.phai.' + m.phai) : LOI.t('cm.loai.' + m.loai.toLowerCase())} · ${tenBac(t.bac)}</div><div style="font-size:17px;font-weight:700;color:#7a1f12">${CM.ten(t.ma)}</div><p style="margin:6px 0">${CM.moTa(t.ma, t.bac, r)}</p>`
      + (m.phai ? `<p class="m">${LOI.t('cm.bo.thanh', { ten: LOI.t('cm.phai.' + m.phai), n: CM.demPhai(((S.cm || {}).ds || []).filter(x => x.ma !== t.ma).concat([{ ma: t.ma }]))[m.phai] })}</p>` : '')
      + (t.nangCap != null ? `<p class="m"><b>${LOI.t('cm.nang', { bac: tenBac(t.nangCap) })}</b></p>` : '') + cat.map(x => `<p class="m" style="color:#a02a2a">${LOI.t('cm.cat', { ten: TRAN.ten(x.k), so: TRAN.so(x.k, x.duoc) })}</p>`).join('') + cho
      + `<div style="margin-top:auto"><button class="u-btn${hoi ? '' : ' son'}" data-c="chon:${i}">${LOI.t('cm.nut.chon')}</button></div></div>`;
  };
  CM.html = function () {
    const ds = (S.cm || {}).cho || [], e = ds.find(x => x.r === CM.ui.r) || ds[0]; if (!e) return ''; const r = e.r, i = CM.ui.hoi, t = e.lua[i];
    return `<h3>${LOI.t('cm.tieu_de')}</h3><p>${LOI.t('cm.mo', { dai: daiMoi(r) })}</p><p class="m">${LOI.t('cm.can_co', { c: Math.round(e.can_co) })}. ${chuTiLe(e.can_co)}.</p>`
      + `<div style="display:flex;gap:12px;flex-wrap:wrap;margin:8px 0">${e.lua.map((x, j) => (CM.an(x) ? '' : CM.htmlThe(r, x, j, !!t))).join('')}</div>`
      + (t ? `<p><b>${LOI.t('cm.hoi', { ten: CM.ten(t.ma) })}</b> <button class="u-btn son" data-c="chac:${i}">${LOI.t('cm.nut.chac')}</button> <button class="u-btn" data-c="lai">${LOI.t('cm.nut.lai')}</button></p>` : `<p><button class="u-btn" data-c="dong">${LOI.t('cm.nut.de_sau')}</button></p>`)
      + (() => { const n = GL.toi_da - (e.lai || 0), co = S.tui[GL.vat] || 0; return `<p><button class="u-btn" data-c="gieo"${n > 0 && co > 0 ? '' : ' disabled'}>${LOI.t('cm.nut.gieo_lai', { n })}</button> <span class="m">${LOI.t('cm.co_dan', { so: co })}</span></p>`; })()
      + (ds.length > 1 ? `<p class="m">${LOI.t('cm.con', { n: ds.length - 1 })}</p>` : '');
  };
  // Hồ sơ → Cảnh giới: đã chọn gì ở từng ranh, rồi bảng trần
  CM.htmlHoSo = function () {
    if (!CM.bat) return ''; const o = S.cm || { ds: [], cho: [] }; let h = `<h3>${LOI.t('cm.hs.ten')}</h3>`; if (!o.ds.length && !o.cho.length) h += `<p class="m">${LOI.t('cm.hs.chua')}</p>`;
    D.ranh.forEach((n, i) => {
      const r = i + 1, x = o.ds.find(y => y.r === r), sau = o.ds.find(y => (y.thay || []).includes(r)), cho = o.cho.some(y => y.r === r); let chu = LOI.t('cm.hs.chua_toi'), m = '';
      if (x) { chu = `<b>${CM.ten(x.ma)}</b> <span class="m">(${tenBac(x.bac)})</span>`; m = CM.moTa(x.ma, x.bac, r) + (MON[x.ma].cho ? ' ' + LOI.t(MON[x.ma].gia ? 'cm.cho_tran' : 'cm.cho_tran_ca') : ''); } else if (cho) chu = LOI.t('cm.hs.cho'); else if (sau) chu = LOI.t('cm.hs.thay', { dai: daiMoi(sau.r) });
      h += `<div class="o3"><span>${daiMoi(r)}</span><span>${chu}</span><span class="m">${m}</span></div>`;
    });
    return h + htmlBo(o.ds) + nutMo() + TRAN.html();
  };
  CM.bam = function (v) {   // nút trong hộp
    const [a, i] = String(v).split(':'), ds = (S.cm || {}).cho || [], e = ds.find(x => x.r === CM.ui.r) || ds[0];
    if (a === 'dong' || !e) return CM.dong(); if (a === 'gieo') { if (CM.gieoLai(e.r)) render(); return CM.ve(); } if (a === 'lai') { CM.ui.hoi = -1; return CM.ve(); } if (a === 'chon') { CM.ui.hoi = +i; return CM.ve(); }
    if (a === 'chac' && +i === CM.ui.hoi) { CM.chon(e.r, +i); CM.ui.hoi = -1; const s = S.cm.cho[0]; if (s) CM.ui.r = s.r; else CM.ui.mo = false; render(); CM.ve(); }
  };
  let el = null;
  CM.ve = function () {   // khung.js gọi mỗi lần vẽ
    if (!CM.bat || ngam()) return; if (!CM.soCho()) CM.ui.mo = false;
    const hien = CM.ui.mo && !S.dang && !S.chet; if (!hien && !el) return;
    if (!el) {
      el = document.createElement('div'); el.id = 'u-cm'; el.innerHTML = '<div class="u-giay" style="max-width:820px;width:calc(100% - 32px);max-height:88vh;overflow:auto;padding:18px 20px;box-sizing:border-box"></div>'; ((window.UI && UI.el && UI.el.khung) || document.body).appendChild(el);
      el.onclick = e => { const b = e.target.closest('[data-c]'); if (b) CM.bam(b.dataset.c); };
    }
    el.style.cssText = 'position:absolute;inset:0;z-index:1990;background:#000a;align-items:center;justify-content:center;display:' + (hien ? 'flex' : 'none');   // dưới bảng độ chắc (2000)
    if (hien) (el.querySelector('.u-giay') || el).innerHTML = CM.html();
  };
  if (window.UI) UI.cm = CM;
  if (!CM.bat) return;
  const th0 = TUH.html; TUH.html = function () { return CM.htmlDuTinh() + th0.apply(this, arguments); };
  if (window.MK) { const h0 = MK.html; MK.html = function () { return h0.apply(this, arguments) + CM.htmlHoSo(); }; }
  if (window.DP && DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); nt.querySelectorAll('[data-cm]').forEach(b => { b.onclick = () => CM.moHop(); }); }; }
})();
