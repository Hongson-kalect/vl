/* VON — góp vốn (chốt 2026-12-16): thế lực ở nơi bạn đứng rao kèo. Chuyến hàng: lời theo chênh giá kho thật giữa hai nút, có thể bị cướp. Khai thác điểm tài nguyên: chia lời hằng tháng, thế lực tranh chấp thì hụt, có thể sập.
   Nạp sau ho_ve.js. Tắt: ?von=0. Số tạm (CF). */
(function () {
  'use strict';
  if (!window.SK || !window.TN || !window.GV || typeof NPCS === 'undefined' || /[?&]von=0(&|$)/.test(location.search)) return;
  const VON = window.VON = { dem: {} };
  const CF = VON.CF = { muc: [1, 3], tam: 4, cuop: 0.08, cuopBuoc: 0.03, cong: 0.1, sanLo: -0.3, tranLai: 0.8, khaiThang: 12, khaiLai: [0.09, 0.14], sap: 0.02, toiDa: 3, hc: 2 };
  const dem = k => { VON.dem[k] = (VON.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['von'].concat(a).join('|'));
  const tenNL = id => (TN.nl[id] || {}).t || id;
  const tenNut = n => (DATA.ban_do.nut[n] || {}).ten || (Array.isArray(DATA.ban_do.nut) && (DATA.ban_do.nut.find(z => z.id === n) || {}).ten) || n;
  const lucTai = n => { const c = {}; NPCS.forEach(p => { if (!p.chet && !p.vo && p.k && p.node === n) c[p.k] = (c[p.k] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a]); };
  const ten = k => typeof FACT === 'function' ? FACT(k) : k;
  // kèo của tháng này tại nút đang đứng (tất định theo nút + tháng)
  VON.keo = () => {
    const n = S.node, ks = lucTai(n), t = TH.idx(), o = []; if (!ks.length) return o;
    const da = id => (S.von || []).some(v => v.id === id);
    const ds = [...new Set(TN.diem.map(d => d.n).concat(TN.dd.map(d => d.n)))].filter(x => x !== n).map(x => ({ x, k: NHO.hop(n, x) })).filter(z => z.k >= 1 && z.k <= CF.tam);
    const here = Object.keys((S.kho || {})[n] || {}).filter(id => (S.kho[n][id] || 0) > 0);
    if (ds.length && here.length) { const d = ds[Math.floor(rb(n, t, 'd') * ds.length)], id = here.map(i => ({ i, l: GV.gia(i, d.x) / GV.gia(i, n) })).sort((a, b) => b.l - a.l)[0];
      o.push({ id: `h|${n}|${t}`, loai: 'hang', k: ks[0], dich: d.x, nl: id.i, buoc: d.k }); }
    const diem = TN.diem.filter(d => NHO.hop(n, d.n) <= 2 && (d.nl || []).length);
    if (diem.length) { const d = diem[Math.floor(rb(n, t, 'm') * diem.length)]; o.push({ id: `k|${n}|${t}`, loai: 'khai', k: ks[ks.length > 1 ? 1 : 0], nut: d.n, nl: d.nl[0][0] }); }
    return o.filter(x => !da(x.id));
  };
  VON.giaMuc = m => Math.round(SK.luong(S) * CF.muc[m]);
  VON.uocLai = x => x.loai === 'hang' ? Math.max(CF.sanLo, Math.min(CF.tranLai, GV.gia(x.nl, x.dich) / GV.gia(x.nl, S.node) - 1 + CF.cong)) : 0;
  VON.gop = (id, m) => {
    const x = VON.keo().find(k => k.id === id); if (!x) return false; const c = VON.giaMuc(m);
    if ((S.von || []).length >= CF.toiDa) { log('Đang góp đủ kèo rồi.', 'b'); return false; }
    if (S.bac < c) { log('Không đủ bạc góp vốn.', 'b'); return false; }
    S.bac -= c; if (window.STL) STL.thu(x.k, c); const t = TH.idx();
    (S.von || (S.von = [])).push(Object.assign({ von: c, t, lai: VON.uocLai(x), den: t + (x.loai === 'hang' ? Math.max(1, Math.ceil(x.buoc / 2)) : CF.khaiThang), thu: 0 }, x));
    const q = S.qh[x.k] = S.qh[x.k] || { hc: 0, th: 0 }; q.hc += CF.hc; dem('gop_' + x.loai); log(`Bạn góp ${c} bạc vào kèo của ${ten(x.k)}.`, 'g'); return true;
  };
  const thang = () => {
    const t = TH.idx(); S.von = (S.von || []).filter(v => {
      if (v.loai === 'hang') {
        if (t < v.den) return true;
        if (rb(v.id, 'cuop') < CF.cuop + CF.cuopBuoc * v.buoc) { log(`Chuyến hàng ${tenNL(v.nl)} của ${ten(v.k)} bị cướp: mất ${v.von} bạc góp.`, 'b'); dem('cuop'); if (window.STL) STL.lay(v.k, v.von); }
        else { const hen = Math.round(v.von * (1 + v.lai)), ve = window.STL ? STL.lay(v.k, hen) : hen; S.bac += ve; if (ve < hen) log(`${ten(v.k)} cạn quỹ, chỉ trả được ${ve}/${hen} bạc.`, 'b'); log(`Chuyến hàng ${tenNL(v.nl)} về: nhận ${ve} bạc (vốn ${v.von}).`, ve >= v.von ? 'g' : 'b'); dem('hang_ve'); }
        return false;
      }
      if (rb(v.id, t, 'sap') < CF.sap) { log(`Nơi khai thác ${tenNL(v.nl)} của ${ten(v.k)} sập, kèo tan (đã thu ${v.thu}/${v.von}).`, 'b'); dem('sap'); if (window.STL) STL.lay(v.k, Math.max(0, v.von - v.thu)); return false; }
      const tranh = lucTai(v.nut).length >= 2 && rb(v.id, t, 'tranh') < 0.5;
      const hen = Math.round(v.von * (CF.khaiLai[0] + (CF.khaiLai[1] - CF.khaiLai[0]) * rb(v.id, t, 'lai')) * (tranh ? 0.4 : 1)), l = window.STL ? STL.lay(v.k, hen) : hen; if (l < hen) log(`${ten(v.k)} cạn quỹ, phần lời chỉ còn ${l}/${hen} bạc.`, 'b');
      S.bac += l; v.thu += l; log(`Chia lời ${tenNL(v.nl)}: +${l} bạc${tranh ? ' (tranh chấp, hụt)' : ''}.`, 'm'); dem('chia');
      return t < v.den;
    });
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); thang(); return r; };
  if (window.DP && DP.htmlDaoTu) { const h = DP.htmlDaoTu; DP.htmlDaoTu = function () {
    let r = '<h3>Góp vốn</h3>'; const ks = VON.keo();
    r += ks.length ? ks.map(x => `<p>${ten(x.k)}: ${x.loai === 'hang' ? `chuyến hàng ${tenNL(x.nl)} đi ${tenNut(x.dich)}, ước lời ${Math.round(VON.uocLai(x) * 100)}%, có thể bị cướp` : `khai thác ${tenNL(x.nl)}, chia lời ${CF.khaiThang} tháng`} ${CF.muc.map((_, m) => `<button data-von="${x.id}" data-m="${m}">Góp ${VON.giaMuc(m)}</button>`).join(' ')}</p>`).join('') : '<p class="m">Ở đây tháng này không ai gọi vốn.</p>';
    r += (S.von || []).map(v => `<p class="m">Đang góp ${v.von} (${v.loai === 'hang' ? 'chuyến hàng' : 'khai thác'} ${tenNL(v.nl)}, ${ten(v.k)}) — còn ${Math.max(0, v.den - TH.idx())} tháng.</p>`).join('');
    return h.apply(this, arguments) + r; };
    if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); nt.querySelectorAll('[data-von]').forEach(b => b.onclick = () => { VON.gop(b.dataset.von, +b.dataset.m); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; } }
})();
