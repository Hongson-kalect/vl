/* KHT — thủ lĩnh, thú vương sinh từ đàn; suy diễn dấu thú, Sổ thú (the_gioi/188 §8b, 173 §4.12; bước 4.4e). Nạp sau yeu_thu_o.js. Chỉ có khi có ổ (?dd=1). Tắt: ?kht=0 (về lịch cố định 12–24 tháng của dau_o.js). MỌI SỐ TẠM (CF).
   - Mỗi ổ một thanh KHÍ THẾ: đàn từ CF.tu sức chứa trở lên thì mỗi tháng tăng theo độ đông, đàn bị săn thì giảm. Đầy thì đàn sinh một thủ lĩnh. Hoặc con tinh anh của ổ sống đủ CF.tienHoa tháng thì chính nó lên thủ lĩnh.
     Mỗi ổ chỉ một thủ lĩnh; con sau cách con trước ít nhất CF.cach tháng. Ổ bậc 3 trở lên: thủ lĩnh sống đủ CF.vuong tháng thì thành thú vương.
   - Thủ lĩnh ở ổ CF.di tháng thì kéo một phần đàn đi, mỗi tháng một chặng, về nơi có dân gần nhất. Tới nơi thì dồn áp lực vào thú hoạn (thu_hoan.js). Ở đó CF.oDan tháng không ai hạ thì kéo về ổ.
   - Vài tháng sau khi sinh mới có tin. NPC chỉ đi săn khi đã nghe tin, rủ đủ người, sợ chết hơn săn thường; đánh thua thì CF.lai tháng sau mới thử lại (dau_o.js hỏi các hàm ở đây).
   - Suy diễn: đứng ở vùng có thú, tốn bạc theo dải của ổ; cho biết mỗi loài đang có mấy tinh anh, thủ lĩnh, thú vương, bao lâu nữa sinh, con đang có ở hướng nào, mấy ô, và đánh dấu lên bản đồ. Cùng tháng, cùng ô thì hỏi lại không mất tiền.
     Sổ thú (S.soThu) giữ kết quả và tin đã nghe, ghi rõ biết từ tháng nào.
   Sổ: S.kht['nút|loài'] = { k: khí thế 0–1, s: tháng sinh | null, v: 1 nếu là thú vương, at: đang ở nút nào (không có = ở ổ), den: tháng tới nơi có dân, h: tháng bị hạ, ht: tháng NPC săn hụt, sn: số con bị săn trong tháng }. */
(function () {
  'use strict';
  const OT = window.OT, D = window.DSAN, DAUO = window.DAUO, YTO = window.YTO;
  if (!OT || !D || !DAUO || !YTO || typeof S === 'undefined' || /[?&]kht=0(&|$)/.test(location.search)) return;
  const KHT = window.KHT = { dem: {} };
  const CF = KHT.CF = { tu: 0.4, tang: 0.42, san: 0.05, cach: 3, tienHoa: 14, vuong: 8, dau: 0.55,   // khí thế: từ mấy phần sức chứa, tăng mỗi tháng khi đàn đầy, giảm mỗi con bị săn; cách con trước; tuổi tinh anh lên thủ lĩnh; tuổi thủ lĩnh lên thú vương; phần ổ có sẵn thủ lĩnh lúc đầu ván
    di: 6, keo: 0.3, oDan: 4, ep: 1, xa: 3,                                                             // ở ổ mấy tháng thì đi; phần đàn đi theo mỗi chặng; ở nơi có dân mấy tháng; áp lực thú hoạn; đi xa tối đa mấy chặng
    tin: 2, nong: 0.15, tam: 2, doi: { 0: 2, 1: 3 }, chac: 0.85, so: 1.15, lai: 3,                         // sinh mấy tháng thì có tin; NPC trong mấy chặng; thủ lĩnh cần mấy người, thú vương mấy người (chắc thắng thì khỏi); nỗi sợ; đánh thua thì nghỉ mấy tháng
    nacLinh: 2, suc: [1.2, 1.3],                                                                         // thủ lĩnh hơn con thường mấy nấc; × sức so với người cùng nấc: tinh anh, thủ lĩnh
    suy: { gia: 1 }, soMax: 40 };
  const t = (k, b) => LOI.t('kht.' + k, b), idx = () => TH.idx(), dem = k => { KHT.dem[k] = (KHT.dem[k] || 0) + 1; }, KH = o => o.nut + '|' + o.loai, ngam = () => !!(window.TG && TG.ngam), tenNut = n => (NODE[n] || {}).ten || n;
  const rb = (...a) => RNG.bam(['kht', window.NPC_SEED || 1].concat(a).join('|'));
  const so = () => { if (S.kht) return S.kht; const r = S.kht = {}, T = idx(); for (const o of OT.O) { const k = KH(o), c = (S.dauO || {})[k], co = c ? T >= c[1] : rb('dau', k) < CF.dau; r[k] = co ? { k: 0, s: T - Math.floor(rb('tuoi', k) * CF.di) } : { k: +(rb('kt', k) * 0.8).toFixed(3), s: null }; } return r; };
  const x_ = o => so()[KH(o)] || (so()[KH(o)] = { k: 0, s: null });
  KHT.so = so;
  KHT.co = o => x_(o).s != null;
  KHT.vuong = o => KHT.co(o) && !!x_(o).v;
  KHT.noi = o => x_(o).at || o.nut;
  KHT.trong = o => { const x = x_(o); return LOI.t(x.s != null ? 'dauo.di_vang' : x.h != null && idx() < x.h + CF.cach ? 'dauo.vua_ha' : 'dauo.chua_co', { loai: o.loai }); };   // ổ không có con đầu đàn: vì sao
  KHT.tuoi = o => (KHT.co(o) ? idx() - x_(o).s : 0);

  // ---------- nối vào đầu ổ ----------
  const nac0 = OT.nacDau, ten0 = OT.ten; OT.nacDau = o => (o.bac >= 3 && !KHT.vuong(o) ? OT.nac[o.bac] + CF.nacLinh : Math.max(nac0(o), OT.nac[o.bac] + CF.nacLinh));
  YTO.CF.ta.suc = CF.suc[0]; DAUO.CF.suc = CF.suc[1];   // ba lớp cách nhau rõ (173 §4.12): con thường, tinh anh hơn 1 nấc, thủ lĩnh hơn 2 nấc, thú vương hơn 3
  OT.ten = o => (o.vuong && !KHT.vuong(o) ? t('thu_linh', { loai: o.loai }) : ten0(o));
  // DAUO hỏi: con đầu đàn đang ở ngay ổ không (dấu ổ trên bản đồ, sự kiện săn chủ ổ)
  DAUO.song = o => KHT.co(o) && KHT.noi(o) === o.nut;
  DAUO.o = n => OT.oTai(n).concat(OT.O.filter(o => o.nut !== n && KHT.co(o) && KHT.noi(o) === n));
  KHT.ha = o => { const x = x_(o); dem(x.v ? 'ha_vuong' : 'ha_linh'); dem('song_thang'); KHT.dem.tuoi = (KHT.dem.tuoi || 0) + idx() - x.s; Object.assign(x, { k: 0, s: null, h: idx() }); delete x.v; delete x.at; delete x.den; delete x.ht; };
  const ha0 = D.haYt; D.haYt = function (n, l, k) { const Y = D.dan()[n + '|' + l]; if (Y) { const x = so()[Y[1] + '|' + l]; if (x && x.s == null) x.sn = (x.sn || 0) + k; } return ha0.apply(this, arguments); };

  // ---------- mỗi tháng ----------
  const coDan = n => !!(S.tgx && S.tgx.nut && S.tgx.nut[n] && NODE[n] && (!window.DS || !DS.d0 || DS.d0(n)) && (!window.CSN || CSN.co(n)));
  const vao = (n, o) => { const b = OT.bac(o.nut, n, o.loai); return b !== null && (!window.DN || DN.vao(n, OT.nac[b])); };
  // chặng kế trên đường ngắn nhất tới nơi có dân gần nhất
  KHT.duong = o => {
    const a = KHT.noi(o); if (coDan(a)) return []; const cha = { [a]: null }; let L = [a];
    for (let b = 0; b < CF.xa && L.length; b++) { const M = []; for (const u of L) for (const v of Object.keys(ADJ[u] || {}).sort()) { if (v in cha || !NODE[v] || !vao(v, o)) continue; cha[v] = u; if (coDan(v)) { const r = [v]; let w = u; while (w !== a) { r.unshift(w); w = cha[w]; } return r; } M.push(v); } L = M; }
    return null;
  };
  const day = o => D.tiYt(o.nut, o.loai);
  const tin = (o, k, b, nong) => { if (window.TL) TL.tao({ id: 'kht_' + KH(o) + '_' + idx() + k, t: t('tin_' + k, Object.assign({ ten: OT.ten(o), noi: tenNut(KHT.noi(o)) }, b)), node: KHT.noi(o), nong: nong || CF.nong, loai: 'thu_linh', ref: KH(o) }); };
  const sinh = (o, tu) => { const x = x_(o); Object.assign(x, { k: 0, s: idx() }); delete x.sn; delete x.v; delete x.at; delete x.den; delete x.ht; delete x.s2; dem(tu); if (window.OT) OT.ver++; };
  KHT.motThang = o => {
    const x = x_(o), T = idx();
    if (x.s == null) {
      const m = day(o); if (m >= CF.tu) x.k += CF.tang * m; x.k = +Math.max(0, Math.min(1, x.k - CF.san * (x.sn || 0))).toFixed(3); delete x.sn; if (x.h != null && T < x.h + CF.cach) return;
      const g = YTO.gia(o.nut, o.loai); if (g && g.tuoi >= CF.tienHoa) { YTO.boTa(o.nut, o.loai, g.j); return sinh(o, 'sinh_tinh_anh'); } if (x.k >= 1) sinh(o, 'sinh_dan'); return;
    }
    dem('thang_co'); const tuoi = T - x.s;
    if (o.bac >= 3 && !x.v && tuoi >= CF.vuong) { x.v = 1; dem('len_vuong'); tin(o, 'vuong', null, CF.nong * 1.5); } else if (tuoi === CF.tin) tin(o, 'moi');
    if (x.den != null) { if (T - x.den >= CF.oDan) { x.s2 = T; delete x.den; delete x.at; dem('ve_o'); } return; }
    if (T - (x.s2 != null ? Math.max(x.s, x.s2) : x.s) < CF.di) return; const r = KHT.duong(o); if (!r) return;
    if (r.length) { const a = KHT.noi(o), v = r[0], Y = D.dan(), A = Y[a + '|' + o.loai]; if (A && A[0] >= 2) { const c = Math.max(1, Math.floor(A[0] * CF.keo)), B = Y[v + '|' + o.loai] || (Y[v + '|' + o.loai] = [0, o.nut]); A[0] = +(A[0] - c).toFixed(2); B[0] = +(B[0] + c).toFixed(2); } if (v === o.nut) delete x.at; else x.at = v; OT.ver++; dem('di'); if (r.length > 1) { tin(o, 'di'); return; } }
    x.den = T; dem('toi_dan'); tin(o, 'den', null, CF.nong * 1.5);
  };
  KHT.thang = () => { YTO.demTuoi(); for (const o of OT.O) KHT.motThang(o); };
  const n0 = TH.npcThang; TH.npcThang = function () { try { KHT.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return n0.apply(this, arguments); };
  KHT.ep = n => OT.O.reduce((a, o) => a + (x_(o).den != null && KHT.noi(o) === n ? CF.ep : 0), 0);
  if (window.THO) { const m0 = THO.muc; THO.muc = n => m0(n) + KHT.ep(n); }

  // ---------- NPC đi săn (dau_o.js hỏi) ----------
  const tinCua = o => Object.values(S.tin_tg || {}).filter(z => z.loai === 'thu_linh' && z.ref === KH(o) && z.ngay >= (x_(o).s - 1) * TH.CF.ngayThang);
  KHT.choSan = o => { const x = x_(o); return x.s != null && !(x.ht != null && idx() < x.ht + CF.lai); };
  KHT.biet = o => { const L = tinCua(o); return p => L.some(z => z.biet[p.id] != null); };
  KHT.duNguoi = (o, c) => c.doi.length >= CF.doi[x_(o).v ? 1 : 0] || c.P >= CF.chac;
  KHT.hut = o => { x_(o).ht = idx(); dem('hut'); };

  // ---------- thủ lĩnh đang rời ổ: một dấu riêng trên bản đồ ----------
  let NH = null; const dsTl = () => {
    if (!window.OCH || !S.node) return []; const di = OT.O.filter(o => KHT.co(o) && KHT.noi(o) !== o.nut && OBD.nut(KHT.noi(o)) != null), sg = [window.NPC_SEED, OBD.ver, OCH.khoaCho(), di.map(o => KH(o) + x_(o).s + KHT.noi(o)).join()].join('#');
    if (!NH || NH.sg !== sg) { const ban = new Set(YTO.ds().map(z => z.o)); NH = { sg, ds: di.map(o => { const n = KHT.noi(o), id = `tl:${KH(o)}|${x_(o).s}|${n}`, c = OCH.cho(id + '|' + (window.NPC_SEED || 1), n, i => ban.has(i)); if (c == null) return null; ban.add(c); return { id, loai: 'tl', n, o: c, l: o.loai, v: o }; }).filter(Boolean) }; }
    return NH.ds;
  };
  const c0 = YTO.cho; YTO.cho = () => c0().concat(dsTl().map(z => ({ loai: 'dau', n: z.n, l: z.l, o: z.o })));   // 4.5: con đầu đàn đang ở nơi khác
  KHT.ds = dsTl; (window.QUEN = window.QUEN || []).push(() => { NH = null; });
  if (window.OCH) {
    const d0 = OCH.ds, t0 = OCH.tai1, y0 = OCH.thay, te0 = OCH.ten, m0 = OCH.moTa;
    OCH.ds = () => d0().concat(dsTl()); OCH.tai1 = o => t0(o) || dsTl().find(z => z.o === o) || null; OCH.thay = z => (z && z.loai === 'tl' ? DIO.lop()[z.o] === 2 || !!(S.och && S.och[z.id]) : y0(z)); OCH.ten = z => (z.loai === 'tl' ? OT.ten(z.v) : te0(z));
    OCH.moTa = z => { if (z.loai !== 'tl') return m0(z); const nac = OT.nacDau(z.v), r = [{ t: t('mo_ta', { ten: OT.ten(z.v), canh: CG.nhan(nac), noi: tenNut(z.v.nut) }) }]; if (nac > S.nac) r.push({ t: LOI.t('och.qua_suc', { nac: S.nac }), canh: true }); return r; };
    OCH.viecThem.tl = z => [{ k: 'tl', gio: D.CF.tam[2] * (window.NHA && NHA.heTam ? NHA.heTam() : 1) / TH.chi(1), dd: OCH.noiO(z), nhan: LOI.t('och.v.dau'), off: '', lam: () => DAUO.sanO(z.v) }];
  }

  // ---------- suy diễn, Sổ thú ----------
  const oDung = () => (window.DIO && DIO.ngoai() ? DIO.o() : window.OBD ? OBD.nut(S.node) : null), vung = () => (window.DIO && DIO.ngoai() && window.GCH ? GCH.noiGan(DIO.o()) : S.node);
  const loaiO = n => [...new Set(D.ytO(n).concat(DAUO.o(n).map(o => o.loai)))].sort();
  const oGoc = (n, l) => { const Y = D.dan()[n + '|' + l]; return OT.O.find(o => o.loai === l && KHT.co(o) && KHT.noi(o) === n) || (Y && OT.O.find(o => o.loai === l && o.nut === Y[1])) || OT.O.find(o => o.loai === l && o.nut === n) || null; };
  // mấy tháng nữa có thủ lĩnh, nếu đàn và tinh anh cứ như hiện nay; null = đàn chưa đủ đông
  KHT.con = o => { const x = x_(o); if (x.s != null) return 0; const m = day(o), a = m >= CF.tu ? Math.ceil((1 - x.k) / (CF.tang * m) - 1e-9) : Infinity, g = YTO.gia(o.nut, o.loai), b = g ? Math.max(1, CF.tienHoa - g.tuoi) : Infinity, r = Math.max(1, Math.min(a, b), x.h != null ? x.h + CF.cach - idx() : 0); return isFinite(r) ? r : null; };
  KHT.giaSuy = () => { const n = vung(), L = loaiO(n); if (!L.length) return null; const d = Math.max(...L.map(l => { const o = oGoc(n, l); return GC.dai(o ? OT.nac[o.bac] : D.nacYt(n, l)); })); return Math.round(GC.T(d) * CF.suy.gia); };
  const khoaSuy = () => idx() + '|' + oDung();
  KHT.daSuy = () => S.suyThu === khoaSuy();
  const HG = ['dong', 'dong_nam', 'nam', 'tay_nam', 'tay', 'tay_bac', 'bac', 'dong_bac'];
  const huong = (a, b) => { const dx = OBD.cot(b) - OBD.cot(a), dy = OBD.hang(b) - OBD.hang(a); return !dx && !dy ? '' : t('huong.' + HG[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]); };
  KHT.suy = () => {
    const g = KHT.giaSuy(), n = vung(), a = oDung(); if (g == null) return log(t('suy.khong'), 'm'), null; const lai = KHT.daSuy(); if (!lai && S.bac < g) return log(t('suy.thieu', { bac: g }), 'b'), null; if (!lai) { S.bac -= g; if (window.GV) GV.chim += g; S.suyThu = khoaSuy(); dem('suy'); }
    const B = S.soThu || (S.soThu = {}), och = S.och || (S.och = {}), ta = YTO.ds(), ra = [];
    for (const l of loaiO(n)) {
      const o = oGoc(n, l), co = o && KHT.co(o), noi = [], them = (ten, z) => { if (z && z.o != null && a != null) { och[z.id] = 1; noi.push({ ten, km: Math.round(OBD.xa(a, z.o)), o: Math.max(1, Math.round(OBD.xa(a, z.o) / OBD.o)), h: huong(a, z.o) }); } }, T1 = ta.filter(z => z.n === n && z.l === l);
      T1.forEach(z => them(LOI.t('yto.ten', { loai: l }), z)); if (co) them(OT.ten(o), KHT.noi(o) === o.nut ? (window.OCH ? OCH.ds().find(z => z.loai === 'o' && z.v === o) : null) : dsTl().find(z => z.v === o));
      const r = B[n + '|' + l] = { t: idx(), ta: T1.length, tl: co && !KHT.vuong(o) ? 1 : 0, v: co && KHT.vuong(o) ? 1 : 0, con: co || !o ? null : KHT.con(o), noi }; ra.push(Object.assign({ l }, r));
    }
    const ks = Object.keys(B); if (ks.length > CF.soMax) ks.sort((p, q) => B[p].t - B[q].t).slice(0, ks.length - CF.soMax).forEach(k => delete B[k]);
    log(t('suy.xong', { noi: tenNut(n) }), 'g'); return ra;
  };
  const dong = (k, r) => { const i = k.indexOf('|'), n = k.slice(0, i), l = k.slice(i + 1), cu = idx() - r.t; let s = t('so.dong', { loai: l, noi: tenNut(n), ta: r.ta, linh: r.v ? t('so.co_vuong') : r.tl ? t('so.co_linh') : r.con != null ? t('so.con', { n: Math.max(0, r.con - cu) }) : t('so.chua') }); r.noi.forEach(z => { s += ' ' + t('so.o_dau', { ten: z.ten, km: z.km, o: z.o, huong: z.h }); }); return s + ' ' + (cu ? t('so.cu', { n: cu }) : t('so.nay')); };
  KHT.so_ = () => Object.keys(S.soThu || {}).sort((a, b) => S.soThu[b].t - S.soThu[a].t || (a < b ? -1 : 1)).map(k => dong(k, S.soThu[k]));
  KHT.tin = () => Object.values(S.tin_tg || {}).filter(z => z.loai === 'thu_linh' && z.nc != null && !z.ncSai).sort((a, b) => b.ngay - a.ngay).slice(0, 6).map(z => t('so.tin', { t: z.t, n: Math.max(0, idx() - Math.floor((z.ngay - 1) / TH.CF.ngayThang)) }));
  const esc = z => String(z).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  KHT.nutSuy = () => { const g = KHT.giaSuy(); return g == null ? null : { nut: t(KHT.daSuy() ? 'suy.nut_lai' : 'suy.nut', { bac: g }), off: !KHT.daSuy() && S.bac < g ? t('suy.thieu', { bac: g }) : '' }; };
  KHT.html = () => { const b = KHT.nutSuy(), L = KHT.so_().slice(0, 10).concat(KHT.tin()); return `<h3>${esc(t('so.tit'))}</h3>` + (b ? `<p><button class="u-btn" data-kht="1"${b.off ? ' disabled' : ''} title="${esc(b.off)}">${esc(b.nut)}</button></p>` : '') + (L.length ? L.map(z => `<p class="m">${esc(z)}</p>`).join('') : `<p class="m">${esc(t('so.trong'))}</p>`); };
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { return h0.apply(this, arguments) + KHT.html(); };
    if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); nt.querySelectorAll('[data-kht]').forEach(b => b.onclick = () => { KHT.suy(); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; }
  }
})();
