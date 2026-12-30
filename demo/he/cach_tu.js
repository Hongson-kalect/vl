/* CTU — cách tu theo chặng, gắn với nơi chốn (the_gioi/160 T1, bước 1.3, 2026-12-23). Chặng 1–7; từ nấc 8 vẫn là nút «Tu hành» cũ tới T2.
   - Dữ liệu: the_gioi/du_lieu/cach_tu.json → DATA_HE.cach_tu. Chữ: khoá tu.* (loi.js).
   - Tiến = lượt «Tu hành» cũ (TUH.tocBuoc, 10 % tinh lực) × hệ số cách tu × số phần tinh lực hành động tốn. Tĩnh toạ cơ bản ×0,6 ở mọi nơi (TUH.bam).
   - Gắn vào hành động có sẵn (việc thuê, tập, bao cát, ngâm thuốc, đấu, săn, tĩnh toạ, nghe giảng); mới chỉ có ct_tinh_toa (núi rừng, miếu) và ct_tham_ngo (nhà).
   - Ở chặng 1–7, luyen / tap / hoc không cộng tu vi kiểu cũ nữa (kẻo tính hai lần). Tinh lực để dư cuối tháng không hơn tĩnh toạ cơ bản.
   - NPC mỗi tháng tự cân nhắc (CN 'tu_cach') một cách tu ở nơi đang đứng; hệ số nhân vào tốc độ tu (SK.hsTu). Nhân vật mô phỏng dùng cùng phép cân nhắc.
   Nạp sau dd/san.js. Tắt: ?ct=0. Số TẠM. */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.cach_tu;
  if (typeof S === 'undefined' || typeof DD_ACT === 'undefined' || !D || !window.TUH || !TUH.them || !window.TH || !window.LOI || !window.SK || /[?&]ct=0(&|$)/.test(location.search)) return;
  const CF = { co_ban: D.co_ban, mon: D.mon, nacMax: D.nac_max, lanThang: 4 /* NPC: số lượt trả phí một tháng */, npcTB: 0.95 /* tốc độ NPC đang có ứng với cách tu hệ số này */, thayPhan: 0.1 /* phần tháng NPC dành nghe giảng */ };
  const CTU = window.CTU = { CF, dem: {} }, dem = k => { CTU.dem[k] = (CTU.dem[k] || 0) + 1; };
  const re = x => (x ? new RegExp(x) : null), DS = CTU.DS = D.cach.map(c => Object.assign({}, c, { noi: re(c.noi), tru: re(c.tru), npc: re(c.npc), ten: 'tu.' + c.id + '.ten' }));
  const so = x => String(Math.round(x * 100) / 100).replace('.', ','), tim = k => DD_ACT.find(a => a.k === k), mot = CF1 => Math.max(1e-6, TH.chi(CF1) / TH.heGiam() / (TUH.CF.tam * mx('tam_luc')));
  const khopAct = (c, k) => c.act.some(a => (a.endsWith('*') ? k.startsWith(a.slice(0, -1)) : a === k));
  // người chơi: mọi nấc đều phải làm đúng việc của thanh; NPC: cân nhắc cách tu tới nấc nacMax như cũ
  CTU.dung = ai => !ai || ai === S || (ai.nac || 1) <= CF.nacMax;
  const on = nut => ['T1', 'T2'].includes((NODE[nut] || {}).tier);   // thành lớn: nhà ở giữa phố thì ồn
  const coCp = () => Object.values(S.kn || {}).some(x => (x.tang || 0) > 0) || Object.keys(S.kn_hoc || {}).length > 0;
  const lanTT = () => (S.ct_thang && S.ct_thang.t === TH.idx() ? S.ct_thang : (S.ct_thang = { t: TH.idx(), n: {} })).n;
  const tl = d => (typeof ddTL === 'function' ? ddTL(d) : null), trongMon = d => { const k = tl(d); return !!(k && S.thanh_vien && S.thanh_vien[k]); };

  // cách tu ứng với một hành động ở nơi d: { c, hs } — không hợp chặng, không đủ điều kiện thì c = null (tĩnh toạ cơ bản hoặc không tính)
  CTU.xet = (k, d) => {
    if (!CTU.dung() || !d) return null;
    for (const c of DS) {
      if (S.nac < c.nac[0] || S.nac > c.nac[1] || !khopAct(c, k) || (c.noi && !ddRe(d, c.noi)) || (c.tru && ddRe(d, c.tru))) continue;
      if (c.nang && k === 'viec') { const x = window.THUE && THUE.o(d); if (!x || !x.j.nang) continue; }
      if ((c.cp && !coCp()) || (c.thang && (lanTT()[c.id] || 0) >= c.thang)) continue;
      const nha = d.id === 'nha_rieng' || CTU._nha;
      return { c, hs: (c.on && nha && on(S.node) ? c.on : c.hs) * (c.phi && trongMon(d) ? CF.mon : 1) };
    }
    return ['luyen', 'luyen_nha', 'tap', 'hoc'].includes(k) ? { c: null, hs: S.nac <= CF.nacMax ? CF.co_ban : 1 } : null;
  };
  // người ngoài dùng tĩnh thất của một thế lực: nộp như tiền biếu thầy («hoc» đã tự thu)
  const phi = (k, d) => (k === 'luyen' && CTU.dung() && d && !CTU._nha && tl(d) && !trongMon(d) && window.DP && DP.hocPhi ? DP.hocPhi('hoc', d) : 0);
  // tiến theo một cách: phan = số phần 10 % tinh lực đã bỏ ra
  CTU.tien = (x, phan) => {
    if (!x) return {};
    const d = TUH.tocBuoc() * x.hs * phan, ra = TUH.them(d, x.c ? x.c.thanh : null), ds = Object.keys(ra), ten = LOI.t(x.c ? x.c.ten : 'tu.co_ban.ten');
    if (x.c) { if (x.c.thang) lanTT()[x.c.id] = (lanTT()[x.c.id] || 0) + 1; dem(x.c.id); } else dem('co_ban');
    log(ds.length ? LOI.t('tu.xong', { cach: ten, hs: so(x.hs), thanh: ds.map(t => '«' + t + '»').join(', '), pt: ds.map(t => so(ra[t])).join(' / ') }) : LOI.t('tu.ket'), ds.length ? 'g' : 'm');
    return ra;
  };

  // các việc đẩy được thanh t ở nấc đang đứng (tab Cảnh giới, bảng Tu luyện)
  CTU.cachCua = t => { const q = TUH.trang().quan; return q && t === q.thanh ? LOI.t('tu.co_ban.ten').toLowerCase() : [...new Set(DS.filter(c => S.nac >= c.nac[0] && S.nac <= c.nac[1] && c.thanh && (c.thanh === '*' || c.thanh.includes(t))).map(c => LOI.t(c.ten).toLowerCase()))].join(', '); };

  // ---------- hành động mới ----------
  const RUNG = /(bai_ngoai|hau_son|vung_ngoai|diem_thu_thap)/, chang = (a, b) => S.nac >= a && S.nac <= b;
  DD_ACT.push(
    { k: 'ct_tinh_toa', gio: 3, cd: true, ok: d => chang(5, 7) && (ddRe(d, RUNG) || ddRe(d, /^mieu/)), label: LOI.t('tu.nut_toa'), tip: LOI.t('tu.nut_toa_tip'), run: () => { } },
    { k: 'ct_tham_ngo', gio: 3, cd: true, ok: d => chang(5, 7) && d.id === 'nha_rieng', label: LOI.t('tu.nut_ngo'), tip: LOI.t('tu.nut_ngo_tip'), run: () => { } });
  const bc = tim('cs_bao_cat'); if (bc) { const ok0 = bc.ok; bc.ok = d => ok0(d) || ddRe(d, /dien_vo_truong/); }

  // ---------- gắn vào hành động có sẵn ----------
  let chan = 0, bat = 0, dao = 0, tran = 0;
  // luyen / tap / hoc đi qua DP.hanhDong: chặn phần tu vi cũ, giữ hệ số đúng đạo và hợp nơi chốn
  const cong0 = DP.cong; DP.cong = function (buoi) {
    if (chan) { bat = 1; return 0; }
    return cong0.apply(this, arguments);
  };
  const ghi0 = DP.ghi; DP.ghi = function () { const r = ghi0.apply(this, arguments); if (chan && r) dao = 1; return r; };
  const hd0 = DP.hanhDong; DP.hanhDong = function (k, d) {
    if (!CTU.dung() || !['luyen', 'tap', 'hoc'].includes(k)) return hd0.apply(this, arguments);
    chan = 1; bat = dao = 0; let r; try { r = hd0.apply(this, arguments); } finally { chan = 0; }
    if (bat) { const x = CTU.xet(k, d), a = tim(k); if (x) CTU.tien({ c: x.c, hs: x.hs * (dao ? DP.CF.hsDungDao : 1) * (DP.khop(d) ? DP.CF.hsNoiChon : 1) }, mot(a.gio)); }
    return r;
  };
  // đánh nhau thật ngoài luận võ, săn (bị cướp, tranh đoạt…) cũng đẩy các thanh thường, không đẩy bán bộ; thành thạo công pháp do chien.js cộng
  if (typeof battle === 'function') { const b0 = window.battle; window.battle = battle = function () { tran = 1; const r = b0.apply(this, arguments); if (!CTU._trong && r && !S.chet) CTU.tien({ c: DS.find(c => c.id === 'luan_vo'), hs: CF.co_ban }, 1); return r; }; }
  const duoc = () => { const g = window.KB && KB.canGiu ? KB.canGiu() : new Set(); return (DATA.nguyen_lieu['duoc_lieu|1'] || []).map(x => x.ten || x).find(t => !g.has(t) && (S.tui[t] || 0) >= slCan(t, 1, 'tu') - 1e-6) || null; };
  const boc = a => {
    const run0 = a.run, lb0 = a.label;
    a.run = function (d) {
      const p = phi(a.k, d); if (p) { if (S.bac < p) { log(LOI.t('tu.khoa.phi', { bac: p }) + '.', 'b'); return; } S.bac -= p; log(LOI.t('tu.nop_phi', { bac: p, the_luc: FACT(tl(d)) }), 'm'); if (window.STL) STL.thu(tl(d), p); }
      if (a.k === 'luyen_nha') { CTU._nha = 1; try { return run0.apply(this, arguments); } finally { CTU._nha = 0; } }
      if (['luyen', 'tap', 'hoc'].includes(a.k)) return run0.apply(this, arguments);
      const x = CTU.xet(a.k, d); if (!x) return run0.apply(this, arguments);
      const v = x.c.duoc ? duoc() : null, bac0 = S.bac, da0 = window.THUE && THUE.daLam(), gio = a.gio; tran = 0; if (window.CS) CS._khong = false;
      if (v) S.bac += 1e6; let r; CTU._trong = (CTU._trong || 0) + 1; try { r = run0.apply(this, arguments); } finally { CTU._trong--; if (v) S.bac = bac0; }
      const lam = a.k === 'viec' ? !da0 && THUE.daLam() : /^(dau$|san_)/.test(a.k) ? tran : !(window.CS && CS._khong);
      if (!lam || S.chet) return r;
      if (v) { themVat(v, -slCan(v, 1, 'tu')); log(LOI.t('tu.dung_duoc', { vat: v }), 'm'); }
      CTU.tien(x, mot(gio)); return r;
    };
    a.label = function (d) { const t = typeof lb0 === 'function' ? lb0.apply(this, arguments) : lb0, x = d && CTU.xet(a.k, d); if (!x) return t; const p = phi(a.k, d), v = x.c && x.c.duoc && duoc(); return t + (v ? ' ' + LOI.t('tu.duoc', { vat: v }) : '') + ' · ' + LOI.t('tu.nhan', { hs: so(x.hs) }) + (p ? ' · ' + LOI.t('tu.nhan_phi', { bac: p }) : ''); };
  };
  // sau khi mọi hệ khác đã bọc xong (chi_so.js, dot_pha.js bọc ở DOMContentLoaded)
  document.addEventListener('DOMContentLoaded', () => DD_ACT.filter(a => DS.some(c => khopAct(c, a.k))).forEach(boc));
  const off0 = TH.off; TH.off = (a, cur) => {
    const p = cur && phi(a.k, cur); if (p && S.bac < p) return LOI.t('tu.khoa.phi', { bac: p });
    if (a.k === 'ct_tham_ngo' && !coCp()) return LOI.t('tu.khoa.cp');
    return off0(a, cur);
  };

  // ---------- giao diện (tab Cảnh giới) ----------
  // các cách tu làm được ở nút đang đứng, nhanh nhất trước
  CTU.ds = () => {
    const r = []; if (!CTU.dung()) return r;
    for (const d of ddKhu().dia_diem || []) { if (typeof ddMo === 'function' && !ddMo(d)) continue; for (const a of DD_ACT) if (DS.some(c => khopAct(c, a.k)) && a.ok(d)) { const x = CTU.xet(a.k, d); if (x && x.c) r.push({ a, d, c: x.c, hs: x.hs, off: TH.off(a, d) }); } }
    return r.sort((x, y) => y.hs - x.hs);
  };
  const NHO = {}, npcO = n => NHO[n] || (NHO[n] = (((DATA.dia_diem || {})[n] || {}).dia_diem || []).flatMap(d => DS.filter(c => c.npc && ddRe(d, c.npc)).map(c => ({ c, d, k: tl(d) }))));   // nơi chốn cố định cả ván
  QUEN.push(() => { Object.keys(NHO).forEach(k => delete NHO[k]); });
  const tot = (n, nac) => npcO(n).filter(x => nac >= x.c.nac[0] && nac <= x.c.nac[1]).sort((a, b) => b.c.hs - a.c.hs)[0];
  CTU.noiHon = () => { const nay = Math.max(CF.co_ban, ...CTU.ds().map(x => x.hs)); return Object.keys(S.sm || {}).filter(n => n !== S.node && S.sm[n] >= 2 && NODE[n]).map(n => ({ n, x: tot(n, S.nac), km: Math.hypot(NODE[n].x - NODE[S.node].x, NODE[n].y - NODE[S.node].y) })).filter(o => o.x && o.x.c.hs > nay + 1e-9).sort((a, b) => b.x.c.hs - a.x.c.hs || a.km - b.km).slice(0, 3); };
  CTU.moDau = () => LOI.t('tu.mo_dau', { tam: Math.round(TUH.CF.tam * 100), pt: so(Math.round(TUH.tocBuoc() * CF.co_ban * 10) / 10) });
  CTU.nutThanh = () => '';   // mỗi việc đẩy đúng thanh của nó, không còn chọn thanh
  CTU.html = () => {
    const co = new Map(), hon = CTU.noiHon(); CTU.ds().forEach(x => { const k = x.c.id + x.a.k, c = co.get(k); if (!c || (c.off && !x.off)) co.set(k, x); }); const ds = [...co.values()];   // mỗi việc một hàng, ưu tiên chỗ còn làm được
    return '<h3>' + LOI.t('tu.o_day') + '</h3>' + (ds.length ? ds.map(x => '<div class="o3"><span style="min-width:112px">' + LOI.t(x.c.ten) + ' ×' + so(x.hs) + '</span><span class="m">' + x.d.ten + ': ' + (typeof x.a.label === 'function' ? x.a.label(x.d) : x.a.label).replace(/ · tu ×[\d,]+/, '') + '</span> ' + (x.off ? '<span class="m">' + x.off + '</span>' : '<button class="u-btn son" data-ctlam="' + x.a.k + '" data-ctd="' + x.d.id + '">' + LOI.t('tu.lam') + '</button>') + '</div>').join('') : '<p class="m">' + LOI.t('tu.khong_co') + '</p>')
      + (hon.length ? '<p class="m">' + LOI.t('tu.noi_hon', { ds: hon.map(o => LOI.t('tu.noi_mot', { noi: NODE[o.n].ten, cach: LOI.t(o.x.c.ten).toLowerCase(), hs: so(o.x.c.hs) })).join(', ') }) + '</p>' : '');
  };
  CTU.gan = gan => { gan('[data-ctchu]', d => { S.th.chu = d.ctchu; }); gan('[data-ctlam]', d => { S.dd = d.ctd; ddChay(d.ctlam); }); };

  // ---------- NPC ----------
  const giaNgam = ai => Math.max(1, Math.round(DATA.gia_base[dai(ai.nac)] * 0.02)), giaHoc = ai => Math.max(1, Math.round(DATA.gia_base[dai(ai.nac)] * DP.CF.hocPhi.hoc));
  // mọi cách tu một NPC làm được ở nơi đang đứng: { c, hs, gia, k }
  CTU.dsNpc = p => {
    const r = [{ c: null, hs: CF.co_ban, gia: 0 }], L = npcO(p.node).filter(x => p.nac >= x.c.nac[0] && p.nac <= x.c.nac[1]), thay = L.find(x => x.c.thang);
    for (const x of L) {
      if (x.c.thang || (x.c.cp && !Object.values(p.kn || {}).some(o => (o.tang || 0) > 0))) continue;
      const mon = !!x.k && p.k === x.k; r.push({ c: x.c, k: x.k, hs: x.c.hs * (x.c.phi && mon ? CF.mon : 1), gia: x.c.duoc ? giaNgam(p) * CF.lanThang : x.c.phi && x.k && !mon ? giaHoc(p) * CF.lanThang : 0, nguy: x.c.nguy || 0 });
    }
    if (thay) r.forEach(o => { o.hs += CF.thayPhan * Math.max(0, thay.c.hs - o.hs); });   // có thầy ở đây: một buổi nghe giảng mỗi tháng
    return r;
  };
  const T = p => (window.GC ? GC.T(GC.dai(p.nac)) : CN.L(p));
  CTU.chonNpc = p => {
    const ds = CTU.dsNpc(p); if (ds.length === 1 || !window.CN || !CN.hd.tu_cach) return ds[0];
    const giu = window.GC ? GC.giu(p) : 0; let best = null, bd = -Infinity;
    for (const o of ds) { if (o.gia && (p.bac || 0) < o.gia + giu) continue; const d = CN.xet(p, 'tu_cach', { pt: (o.hs - CF.co_ban) * 20, so: o.gia, nguy: o.nguy * T(p) * 2, khoa: (o.c ? o.c.id : 'co_ban') + '|' + TH.idx() }).diem; if (d != null && d > bd) { bd = d; best = o; } }
    return best || ds[0];
  };
  CTU.hsNpc = p => { if (!CTU.dung(p)) return 1; const x = p.ct_tu; return (x && (x[0] === TH.idx() || x[0] === TH.idx() - 1) ? x[1] : CF.co_ban) / CF.npcTB; };
  CTU.thang = () => {
    for (const p of NPCS) {
      if (p.chet || p.dead || p.vo || p.bt > 0 || !CTU.dung(p)) continue;
      const o = CTU.chonNpc(p); if (o.gia) { p.bac -= o.gia; if (o.k && window.STL) STL.thu(o.k, o.gia); }
      p.ct_tu = [TH.idx(), Math.round(o.hs * 100) / 100]; dem('npc_' + (o.c ? o.c.id : 'co_ban'));
      if (o.nguy && RNG.bam(['ct', p.id, TH.idx()].join('|')) < o.nguy) { p.bt = Math.max(p.bt || 0, NHQ.CF.thuongHong[0]); dem('npc_thuong'); }
    }
  };
  if (window.CN && CN.dangKyHD) document.addEventListener('DOMContentLoaded', () => CN.dangKyHD('tu_cach', { nhu: 'tu_luyen', loi: ['th_tien_do'], hai: ['giu_tien', 'viec_nguy'] }));
  const hs0 = SK.hsTu; SK.hsTu = ai => hs0(ai) * (ai && ai !== S && ai.id != null ? CTU.hsNpc(ai) : 1);
  const np0 = TH.npcThang; TH.npcThang = function () { const r = np0.apply(this, arguments); try { CTU.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // ---------- nhân vật mô phỏng: hướng «Tĩnh toạ tu luyện» chọn cách tu hợp nhất ở nơi đang đứng ----------
  CTU.chonNg = () => {
    const ds = CTU.ds().filter(x => !x.off && x.a.k !== 'viec' && !(x.c.nguy && S.hp < mx('khi_huyet') * 0.5)).map(x => { const nguy = x.c.nguy && window.KB ? 1 - KB.luongSuc({ lv: S.nac, kho: 'vua', ten: 'Đấu tập' }) : 0; return Object.assign({ gia: x.c.duoc ? (duoc() ? 0 : giaNgam(S)) : phi(x.a.k, x.d) || (['hoc', 'tap'].includes(x.a.k) ? DP.hocPhi(x.a.k, x.d) : 0), nguy }, x); });
    return ds.filter(x => S.bac >= x.gia + (x.gia ? (window.MPS && MPS.com ? MPS.com() : 0) : 0)).map(x => Object.assign(x, { diem: CN.xet(S, 'tu_cach', { pt: (x.hs - CF.co_ban) * 20, so: x.gia, nguy: x.nguy * T(S) * 0.2, khoa: x.c.id + '|' + TH.idx() }).diem })).filter(x => x.diem > 0).sort((a, b) => b.diem - a.diem)[0] || null;
  };
  const h = window.SH && SH.HUONG.find(x => x.id === 'tu_luyen');
  if (h) { const ng0 = h.ngay; h.ngay = function () {
    if (!CTU.dung()) return ng0.apply(this, arguments);
    const r = []; for (let i = 0; i < 2; i++) { const t = TUH.trang(), bb = t.quan && t.ds.includes(t.quan.thanh) && (t.tien[t.quan.thanh] || 0) < 100; const x = bb ? null : CTU.chonNg() || (t.ds.some(n => TUH.vanDuoc(n) && (t.tien[n] || 0) < 100) ? null : CTU.ds().find(o => !o.off && !o.c.duoc) || null);   /* không có thanh vận công thì vẫn đi làm việc luyện */   /* thanh bán bộ chỉ vận công mới lên */ if (x) { S.dd = x.d.id; x.a.run(x.d); r.push(LOI.t(x.c.ten).toLowerCase()); } else { CTU.tien({ c: null, hs: CF.co_ban }, mot(3)); r.push(LOI.t('tu.co_ban.ten').toLowerCase()); } if (S.chet || S.dang) break; }
    return [...new Set(r)].join(', '); }; }
})();
