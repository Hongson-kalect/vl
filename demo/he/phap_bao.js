/* phap_bao.js — PB, bước 6.5 P2 (the_gioi/184 §3.1–3.4, §3.9): ô pháp bảo, ô hộ thân, đeo / tháo, dòng bị động, bảng so sánh.
   - Ô: 1 ở Nội Tức, 2 ở Thông Mạch, 3 từ Hoá Kình (MK.BANG[d].phap_bao); hộ thân một ô riêng. Tối đa một món kích: đeo món kích khác thì thay món cũ.
   - Đeo tốn 1 giờ tinh lực, tháo miễn. Khí huyết, nội lực giữ nguyên phần trăm khi mức tối đa đổi (đeo rồi tháo không hồi máu).
   - Giá trị một dòng = đỉnh × phát huy màu × 0,6^(số dải món thấp hơn người đeo). Hai món cùng dòng chính: món lớn nhất đủ, món sau một nửa. Dòng phụ: vàng một nửa, đỏ đủ.
   - Dòng cộng đi qua TRAN (cột pháp bảo rồi trần chung); dòng trừ của món đổi chác để ở «am», không vào trần. Không nhân lại trong trận.
   - Chưa có tác dụng, chờ hệ trận mới (bước 7.5): hiệu ứng kích, cứu gục của hộ thân, dòng chính theo thao tác (Ưng Nhãn Châu, Lưu Vân Đai: món ẩn, CTC.an).
   - NPC: phap_bao_npc.js (bước 6.9).
   Lưu: S.tb.pb = [{ ten, mau } | null, …], S.tb.ht = { ten, mau, con } | null. Tắt: ?pb=0. Nạp sau cai_menh.js. MỌI SỐ LÀ TẠM (the_gioi/du_lieu/phap_bao.json). */
(function () {
  'use strict';
  const D = (window.DATA_HE || {}).phap_bao; if (typeof S === 'undefined' || !D || !window.HTR || !window.CTC || !window.TRAN) return;
  const C = D.chung, KHOA = { sat_thuong_chuan: 'st_chuan', hoi_noi_luc: 'hoi_nc', khang_xau: 'khang', the_toi_da: 'the_max', ti_le_ren: 'nghe_ren', ti_le_dan: 'nghe_dan' }, kh = k => KHOA[k] || k;
  const PB = window.PB = { D, bat: !/[?&]pb=0(&|$)/.test(location.search), ui: { ten: null, mau: null, o: 0 } };
  const t = (k, b) => LOI.t('pb.' + k, b), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), tenNac = n => (window.CG ? CG.nhan(n) : 'nấc ' + n);

  // ---- món ----
  const MON = {};
  Object.values(CTC.SP).forEach(c => {
    if (c.loai === 'phap_bao_ho_than') MON[c.ten] = { c, dai: c.dai, nac: c.nac_tu || 1, ht: true, lan: c.so_lan_dung_toi_da || 1 };
    else if (c.loai === 'phap_bao') { const x = D.loai.find(y => (c.pb ? y.ma === c.pb : c.ten.startsWith(y.ten + ' ('))); if (x) MON[c.ten] = { c, x, dai: c.dai, nac: c.nac_tu || 1, kich: x.kieu === 'kich' }; }
  });
  PB.MON = MON; PB.cua = ten => (PB.bat && MON[ten]) || null;

  // ---- ô ----
  const tb = () => { const o = HTR.tb(); if (!Array.isArray(o.pb)) o.pb = []; if (o.ht === undefined) o.ht = null; return o; };
  PB.soO = () => (PB.bat && window.MK ? MK.cur().phap_bao || 0 : 0);
  PB.ds = () => (PB.bat ? tb().pb.filter(Boolean) : []);
  const moO = o => { for (let d = 0; d < MK.BANG.length; d++) if (MK.BANG[d].phap_bao > o) return (KN.DAI_TEN[d] || '').replace(/^\d+\.\s*/, ''); return ''; };

  // ---- dòng ----
  const giam = (m, nac) => Math.pow(C.giam_dai, Math.max(0, dai(nac) - m.dai));
  // cả bộ → { chỉ số: phần cộng, am: { chỉ số: phần trừ } }
  PB.dong = function (ds, nac) {
    const o = { am: {} }, chinh = {}, cong = (k, v) => { k = kh(k); if (v < 0) o.am[k] = (o.am[k] || 0) + v; else o[k] = (o[k] || 0) + v; };
    ds.forEach(e => {
      const m = MON[e.ten]; if (!m || m.ht) return; const g = giam(m, nac), x = m.x, ch = x.chinh, i = HTR.MAUS.indexOf(e.mau);
      if (ch.cs && !ch.dieu_kien) (chinh[ch.cs] = chinh[ch.cs] || []).push({ v: ch.dinh * HTR.PH[e.mau] * g, am: ch.am && [ch.am.cs, ch.am.dinh * HTR.PH[e.mau] * g] });
      if (x.phu && x.phu.cs && x.phu.gt && i >= 3) cong(x.phu.cs, x.phu.gt * (i === 3 ? 0.5 : 1) * g);
    });
    for (const k in chinh) chinh[k].sort((a, b) => b.v - a.v).forEach((y, j) => { const h = j ? C.luat_nua : 1; cong(k, y.v * h); if (y.am) cong(y.am[0], y.am[1] * h); });
    return o;
  };
  TRAN.dangKy('pb', ai => { if (PB.bat && ai !== S) return PB.dongNpc ? PB.dongNpc(ai) : null; if (!PB.bat || !S.tb || !Array.isArray(S.tb.pb)) return null; const ds = S.tb.pb.filter(Boolean); return ds.length ? PB.dong(ds, S.nac) : null; });

  // ---- đeo, tháo ----
  const THANH = [['khi_huyet', 'hp'], ['noi_cong', 'nc']];
  const giuPhan = f => { const cu = THANH.map(x => mx(x[0])); f(); THANH.forEach(([k, s], j) => { const m = mx(k); if (cu[j] > 0 && m !== cu[j]) S[s] = Math.min(m, Math.max(s === 'hp' && S[s] > 0 ? 1 : 0, S[s] * m / cu[j])); if (s === 'hp') S[s] = Math.round(S[s]); }); };
  // món này sẽ vào ô nào: món kích thay món kích đang đeo; không thì ô trống; không thì ô người chơi chọn
  PB.oVao = function (ten, chon) {
    const m = PB.cua(ten); if (!m) return -1; if (m.ht) return 0; const a = tb().pb, n = PB.soO(); if (!n) return -1;
    if (m.kich) for (let i = 0; i < n; i++) if (a[i] && (MON[a[i].ten] || {}).kich) return i;
    if (chon != null && chon >= 0 && chon < n) return chon; for (let i = 0; i < n; i++) if (!a[i]) return i; return 0;
  };
  PB.chan = function (ten) {
    const m = PB.cua(ten); if (!m) return t('ly.khong_phai'); if (S.nac < m.nac) return t('ly.nac', { nac: tenNac(m.nac) });
    if (!m.ht && !PB.soO()) return t('ly.o', { dai: moO(0) }); if (window.TH && !TH.du(C.gio_nhan_chu)) return t('ly.tinh_luc', { n: Math.ceil(TH.chi(C.gio_nhan_chu)) }); return '';
  };
  const daNhan = e => { const m = e && MON[e.ten]; return !!(m && m.ht && e.con < m.lan); };   // hộ thân đã dùng ít nhất một lần: không cất lại túi được
  const cat = e => { if (!e) return; if (daNhan(e)) log(t('log.vo_thay', { ten: e.ten }), 'b'); else HTR.dat(e.ten, 1, e.mau); };
  PB.deo = function (ten, mau, o) {
    const m = PB.cua(ten); if (!m || !(S.tui[ten] > 0)) return false; const ly = PB.chan(ten); if (ly) { log(t('log.chua', { ten, ly }), 'b'); return false; }
    const b = HTR.bk(ten); mau = mau && b[mau] > 0 ? mau : HTR.mauTot(ten); const i = PB.oVao(ten, o), a = tb(), cu = m.ht ? a.ht : a.pb[i] || null;
    giuPhan(() => { HTR.dat(ten, -1, mau); if (m.ht) a.ht = { ten, mau, con: m.lan }; else { while (a.pb.length < i) a.pb.push(null); a.pb[i] = { ten, mau }; } cat(cu); });
    log(t(cu ? 'log.thay' : 'log.deo', { ten, mau: HTR.TEN_MAU[mau], cu: cu ? cu.ten : '' }), 'g'); if (typeof ddTroiGio === 'function') ddTroiGio(C.gio_nhan_chu); return true;
  };
  PB.thao = function (o) {   // o: số ô, hoặc 'ht'
    const a = tb(), e = o === 'ht' ? a.ht : a.pb[+o]; if (!e) return false; if (daNhan(e)) { log(t('log.da_nhan', { ten: e.ten }), 'b'); return false; }
    if (HTR.cho(e.ten, e.mau) <= 0) { log(t('log.day', { ten: e.ten }), 'b'); return false; }
    giuPhan(() => { if (o === 'ht') a.ht = null; else a.pb[+o] = null; HTR.dat(e.ten, 1, e.mau); }); log(t('log.thao', { ten: e.ten }), 'm'); return true;
  };

  // ---- chữ ----
  const dau = (k, v) => (v > 0 ? '+' : '') + TRAN.so(k, v), dongChu = o => Object.keys(o).filter(k => k !== 'am' && o[k]).map(k => [k, o[k]]).concat(Object.keys(o.am).map(k => [k, o.am[k]])).map(([k, v]) => TRAN.ten(k) + ' ' + dau(k, v));
  const giuMau = PB.giuMau = (m, mau, nac) => { const x = D.ho_than.theo_mau[mau] || {}, i = Math.max(0, dai(nac == null ? S.nac : nac) - m.dai); return i > D.ho_than.kem_dai_toi_da ? 0 : ((m.c.tham_khao_giu_hp_pct || 0) / 100 * HTR.PH[mau] + (x.giu_them || 0)) * Math.pow(D.ho_than.giam_dai, i); };
  // một món ở một màu, đeo lúc này được gì (trước khi tính trần và món khác)
  PB.moTa = (ten, mau) => { const m = PB.cua(ten); if (!m) return ''; if (m.ht) return t('hth.mo_ta', { so: String(Math.round(giuMau(m, mau) * 1000) / 10).replace('.', ',') + ' %', lan: m.lan }); return dongChu(PB.dong([{ ten, mau }], Math.max(S.nac, m.nac))).join(' · '); };
  PB.moTaCt = ten => { const m = PB.cua(ten), a = PB.moTa(ten, 'trang'), b = PB.moTa(ten, 'do'); return `${esc(m.x ? t(m.x.ma.slice(3).toLowerCase() + '.mo_ta') : m.c.tac_dung_base)}<br>${t('ct', { a: esc(a), b: esc(b) })}${m.kich ? ' ' + t('kich_cho') : ''}`; };

  // so sánh: chỉ số nào đổi nếu đeo món này vào ô o → [{ k, cu, moi, duoc, tho }]
  PB.soSanh = function (ten, mau, o) {
    const m = PB.cua(ten); if (!m || m.ht) return []; const a = tb().pb.slice(0, Math.max(PB.soO(), 1)), i = Math.max(0, PB.oVao(ten, o)), con = a.filter((e, j) => e && j !== i), nac = Math.max(S.nac, m.nac);
    const A = PB.dong(a.filter(Boolean), nac), B = PB.dong(con.concat([{ ten, mau }]), nac), G = PB.dong(con, nac), ks = new Set([A, B].flatMap(x => Object.keys(x).filter(k => k !== 'am').concat(Object.keys(x.am))));
    const thu = (k, bo) => TRAN.tinh(k, S, { he: 'pb', o: bo }).tong, tr = x => Math.round(x * 1e4) / 1e4;
    return [...ks].map(k => { const cu = thu(k, A), moi = thu(k, B), g = thu(k, G); return { k, cu, moi, doi: tr(moi - cu), duoc: tr(moi - g), tho: tr((B[k] || 0) - (G[k] || 0) + (B.am[k] || 0) - (G.am[k] || 0)) }; }).filter(x => x.doi || x.tho);
  };
  PB.htmlSoSanh = function (ten, mau, o) {
    const m = PB.cua(ten); if (!m) return ''; const a = tb(), ly = PB.chan(ten), i = PB.oVao(ten, o), cu = m.ht ? a.ht : a.pb[i], nen = e => (e ? HTR.NEN[e.mau] : 'transparent'), tenDu = e => (e ? `<b>${esc(e.ten)}</b> <span class="m">${HTR.TEN_MAU[e.mau]}</span>` : `<span class="m">${t('trong')}</span>`);
    let h = `<div style="display:flex;gap:8px;margin:4px 0 8px"><div style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid #b39a68;background:${nen(cu)}"><div class="m">${t('ss.dang')}</div>${tenDu(cu)}</div><div style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid #b39a68;background:${HTR.NEN[mau]}"><div class="m">${t('ss.nay')}</div>${tenDu({ ten, mau })}</div></div>`;
    if (m.x) h += `<p class="m">${t(m.x.ma.slice(3).toLowerCase() + '.mo_ta')}</p>`;
    if (m.ht) h += `<p>${PB.moTa(ten, mau)}</p><p class="m">${t('hth.cho')}</p>`;
    else {
      const n = PB.soO(); if (n > 1 && !(m.kich && a.pb.some(e => e && (MON[e.ten] || {}).kich))) h += `<div class="row" style="gap:6px;flex-wrap:wrap">${Array.from({ length: n }, (_, j) => `<button class="u-btn${j === i ? ' son' : ''}" data-pb-o="${j}">${t('o', { n: j + 1 })}: ${a.pb[j] ? esc(a.pb[j].ten) : t('trong')}</button>`).join('')}</div>`;
      const L = PB.soSanh(ten, mau, o);
      h += L.map(x => `<div class="o3"><span>${TRAN.ten(x.k)}</span><b>${TRAN.so(x.k, x.cu)} → ${TRAN.so(x.k, x.moi)}</b><span class="m" style="color:${x.doi < 0 ? '#a02a2a' : x.doi > 0 ? '#2f6b2f' : 'inherit'}">${x.doi ? dau(x.k, x.doi) : t('ss.nhu_cu')}${x.tho > 0 && x.duoc < x.tho - 1e-4 ? '. ' + t('ss.tran', { so: TRAN.so(x.k, Math.max(0, x.duoc)) }) : ''}</span></div>`).join('') || `<p class="m">${t('ss.khong')}</p>`;
      if (m.kich) { h += `<p class="m">${t('kich_cho')}</p>`; if (cu && (MON[cu.ten] || {}).kich) h += `<p class="m">${t('ss.thay_kich', { ten: esc(cu.ten) })}</p>`; }
      if (dai(S.nac) > m.dai) h += `<p class="m">${t('ss.giam', { so: Math.round(giam(m, S.nac) * 100) })}</p>`;
    }
    if (daNhan(m.ht ? cu : null)) h += `<p class="m" style="color:#a02a2a">${t('log.vo_thay', { ten: esc(cu.ten) })}</p>`;
    return h + (ly ? `<p class="m" style="color:#a02a2a">${ly}</p>` : `<p><button class="u-btn son" data-pb-deo="1">${t('nut.deo', { n: Math.ceil(window.TH ? TH.chi(C.gio_nhan_chu) : 0) })}</button></p>`);
  };
  if (!PB.bat) return;

  // ---- túi, bảng riêng, chuẩn bị trận ----
  const oHtml = (nhan, e, nut, phu) => `<div class="qty"${e ? ` style="background:${HTR.NEN[e.mau]}"` : ''}><span>${nhan}: <b>${e ? esc(e.ten) : '—'}</b>${phu ? ` <span class="m">${phu}</span>` : ''}</span>${nut}</div>`;
  PB.htmlO = function () {
    const a = tb(), n = PB.soO(), max = Math.max(...MK.BANG.map(b => b.phap_bao || 0)); let h = '';
    for (let i = 0; i < max; i++) { const e = a.pb[i]; h += oHtml(t('o', { n: i + 1 }), i < n ? e : null, i >= n ? `<span class="m">${t('khoa', { dai: moO(i) })}</span>` : e ? `<button class="u-btn" data-pb-thao="${i}">${t('nut.thao')}</button>` : `<span class="m">${t('trong')}</span>`, e && i < n ? esc(dongChu(PB.dong([e], S.nac)).join(' · ')) : ''); }
    const e = a.ht, m = e && MON[e.ten]; if (e && m) h += oHtml(t('hth.ten'), e, `<button class="u-btn" data-pb-thao="ht">${t('nut.thao')}</button>`, '●'.repeat(e.con) + '○'.repeat(Math.max(0, m.lan - e.con)));   // ô hộ thân chỉ hiện khi có món: tác dụng chờ hệ trận mới
    return h;
  };
  PB.htmlTran = () => `<h3>${t('tran.ten')}</h3>` + (PB.ds().map(e => `<p><b>${esc(e.ten)}</b> <span class="m">${HTR.TEN_MAU[e.mau]} · ${esc(dongChu(PB.dong([e], S.nac)).join(' · '))}</span></p>`).join('') || `<p class="m">${PB.soO() ? t('tran.chua') : t('ly.o', { dai: moO(0) })}</p>`) + (tb().ht ? `<p>${t('hth.ten')}: <b>${esc(tb().ht.ten)}</b> <span class="m">${t('hth.cho')}</span></p>` : '');
  const h0 = HTR.htmlTb, n0 = HTR.nutVat, d0 = HTR.deo, g0 = HTR.gan, c0 = HTR.nacCan;
  HTR.nacCan = ten => (PB.cua(ten) ? MON[ten].nac : c0(ten));
  HTR.htmlTb = function () { return h0.apply(this, arguments) + PB.htmlO(); };
  HTR.nutVat = (ten, mau) => (PB.cua(ten) ? `<button class="u-btn" data-pb-xem="${esc(ten)}" data-mau="${mau || ''}">${t('nut.xem')}</button>` : n0(ten, mau));
  HTR.deo = function (ten, mau) { return PB.cua(ten) ? PB.deo(ten, mau) : d0.apply(this, arguments); };
  HTR.gan = function (nt) {
    g0.apply(this, arguments);
    nt.querySelectorAll('[data-pb-xem]').forEach(b => { b.onclick = () => { PB.ui = { ten: b.dataset.pbXem, mau: b.dataset.mau || HTR.mauTot(b.dataset.pbXem), o: null }; UI.mo('pb'); }; });
    nt.querySelectorAll('[data-pb-thao]').forEach(b => { b.onclick = () => { PB.thao(b.dataset.pbThao); render(); UI.ngan.ve(); }; });
  };
  PB.dangKy = U => {
    (U.them = U.them || {}).pb = {
      get tit() { return t('tran.ten'); },   // LOI nạp sau tệp này
      ve: () => { const u = PB.ui; return `<p><button class="u-btn" data-pb-ve="1">${t('nut.ve')}</button></p>` + (u.ten && HTR.bk(u.ten)[u.mau] > 0 ? PB.htmlSoSanh(u.ten, u.mau, u.o) : PB.htmlO()); },
      gan(nt) {
        HTR.gan(nt); const ve = nt.querySelector('[data-pb-ve]'), deo = nt.querySelector('[data-pb-deo]'); if (ve) ve.onclick = () => UI.mo('tui');
        nt.querySelectorAll('[data-pb-o]').forEach(b => { b.onclick = () => { PB.ui.o = +b.dataset.pbO; UI.ngan.ve(); }; });
        if (deo) deo.onclick = () => { const u = PB.ui; if (PB.deo(u.ten, u.mau, u.o)) { PB.ui = { ten: null, mau: null, o: null }; render(); UI.mo('tui'); } else { render(); UI.ngan.ve(); } };
      }
    };
  };
  if (window.UI) PB.dangKy(UI);
})();
