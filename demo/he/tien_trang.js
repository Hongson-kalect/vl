/* TTR — Quan tiền trang (chốt 2026-12-16): gửi lãi cố định, vay có hạn; ở nơi lớn (trấn / thành / trung tâm). Cùng luật NPC và người chơi. Bạc gửi không bị cướp / trộm (không nằm trong p.bac).
   Nạp sau gop_von.js. Tắt: ?ttr=0. Số tạm (CF). */
(function () {
  'use strict';
  if (!window.SK || typeof NPCS === 'undefined' || /[?&]ttr=0(&|$)/.test(location.search)) return;
  const TTR = window.TTR = { dem: {} };
  const CF = TTR.CF = { noi: ['tran', 'thanh', 'trung_tam'], laiGui: 0.003, laiVay: 0.02, vayToiDa: 3, han: 12, giu: 3, vuot: { kiem: 4, thuong: 7 } };
  const dem = (k, n) => { TTR.dem[k] = (TTR.dem[k] || 0) + (n || 1); };
  const co = TTR.co = n => CF.noi.includes(((DATA.dia_diem || {})[n] || {}).khuon);
  const lt = ai => SK.luong(ai);
  TTR.hanMuc = ai => lt(ai) * CF.vayToiDa;
  TTR.gui = (ai, n) => { n = Math.min(Math.floor(n), Math.floor(ai.bac || 0)); if (n <= 0) return 0; ai.bac -= n; const t = ai.tk || (ai.tk = {}); t.gui = (t.gui || 0) + n;   /* S.tk còn chứa mốc tháng của các hệ khác, có thể chưa có .gui */ dem('gui', n); return n; };
  TTR.rut = (ai, n) => { const t = ai.tk; if (!t) return 0; n = Math.min(Math.floor(n), Math.floor(t.gui || 0)); if (!(n > 0)) return 0; t.gui -= n; ai.bac = (ai.bac || 0) + n; return n; };
  TTR.vay = (ai, n) => { if (ai.vayT) return 0; n = Math.min(Math.floor(n), TTR.hanMuc(ai)); if (n <= 0) return 0; ai.vayT = { no: n, t: TH.idx() }; ai.bac = (ai.bac || 0) + n; dem('vay'); return n; };
  TTR.tra = ai => { const v = ai.vayT; if (!v) return false; const n = Math.ceil(v.no); if ((ai.bac || 0) < n) return false; ai.bac -= n; delete ai.vayT; dem('tra'); return true; };
  // cuối tháng: cộng lãi; quá hạn → siết bạc, còn thiếu thì mang tiếng gian tham + bị truy nã
  const lai = ai => {
    if (ai.tk && ai.tk.gui > 0) ai.tk.gui += ai.tk.gui * CF.laiGui;
    const v = ai.vayT; if (!v) return; v.no += v.no * CF.laiVay; if (TH.idx() - v.t <= CF.han) return;
    let n = Math.ceil(v.no); const g = ai.tk ? Math.min(ai.tk.gui || 0, n) : 0; if (g) { ai.tk.gui -= g; n -= g; } const b = Math.min(ai.bac || 0, n); ai.bac -= b; n -= b; delete ai.vayT;
    if (n > 0) { dem('quyt'); const ke = ai === S ? { id: 'nc' } : ai; if (window.TNP) { if (TNP.tieng) TNP.tieng(ke, 'an_chan', ai.node); if (TNP.them) TNP.them('truy', ke, ai.node); } if (ai === S && window.MNG) MNG.truyNc(); if (ai === S) log('Nợ tiền trang quá hạn: quan phủ niêm yết tên bạn, truy nã.', 'b'); }
    else { dem('siet'); if (ai === S) log('Tiền trang siết nợ quá hạn từ bạc của bạn.', 'b'); }
  };
  const npc = p => {
    lai(p); if (!co(p.node)) return; const l = lt(p), kieu = SK.kieu(p), b = p.bac || 0;
    if (p.vayT && b >= l * 2 + p.vayT.no) TTR.tra(p);
    else if (b < l && p.tk && p.tk.gui > 0) TTR.rut(p, l * CF.giu - b);
    else if (b < SK.gia(p, 0) && !(p.tk && p.tk.gui > 0) && !p.vayT) TTR.vay(p, l);
    else if (CF.vuot[kieu] && b > l * CF.vuot[kieu]) TTR.gui(p, b - l * CF.giu);
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); NPCS.forEach(p => { if (!p.vo && !p.chet) npc(p); }); if (S.hero && !S.chet) lai(S); return r; };
  if (window.DP && DP.htmlDaoTu) { const h = DP.htmlDaoTu; DP.htmlDaoTu = function () {
    const g = S.tk ? Math.floor(S.tk.gui || 0) : 0, v = S.vayT, l = lt(S);
    let r = `<h3>Quan tiền trang</h3><p class="m">Đang gửi ${g} (lãi ${CF.laiGui * 100}%/tháng)${v ? ` · đang nợ ${Math.ceil(v.no)}, hạn còn ${Math.max(0, CF.han - (TH.idx() - v.t))} tháng` : ''}.</p>`;
    r += !co(S.node) ? '<p class="m">Chỉ trấn, thành trở lên mới có tiền trang.</p>' : `<p><button data-ttr="gui">Gửi ${Math.floor(S.bac / 2)}</button> <button data-ttr="rut">Rút hết</button> ${v ? `<button data-ttr="tra">Trả nợ ${Math.ceil(v.no)}</button>` : `<button data-ttr="vay">Vay ${l} (lãi ${CF.laiVay * 100}%/tháng)</button>`}</p>`;
    return h.apply(this, arguments) + r; };
    if (DP.gan) { const g = DP.gan; DP.gan = function (nt) { g.apply(this, arguments); nt.querySelectorAll('[data-ttr]').forEach(b => b.onclick = () => { if (!co(S.node)) return; const a = b.dataset.ttr;
      if (a === 'gui') TTR.gui(S, S.bac / 2); else if (a === 'rut') TTR.rut(S, 1e12); else if (a === 'vay') TTR.vay(S, lt(S)); else if (!TTR.tra(S)) log('Không đủ bạc trả nợ.', 'b');
      if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; } }
})();
