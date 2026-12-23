/* Nơi kín trong thế giới (the_gioi/158 §3.1, đợt A2): phần của NPC. Luật biết nơi và sổ biết ở he/biet.js. Chỉ nút Đại Dực; tắt: ?kin=0. Số TẠM (BIET.CF.noi).
   - Kẻ đang bị truy nã tìm chỗ giấu: hỏi người cùng nút biết nơi kín 1 (ghi vào sổ của kẻ đó); ở nơi có chỗ giấu thì khó bị bắt hơn và ít ngại tới.
     Nơi kín 2 không hỏi mà ra được.
   - Kẻ cướp, kẻ trốn biết chợ đen ở nút đang ở: bán đồ lấy được ở đó (KB.banNpc, tự cân nhắc qua CN kb_ban như ở chợ phiên).
   Nạp sau he/cap_noi.js. */
(function () {
  'use strict';
  if (!window.BIET || !BIET.co || !window.TH) return;
  const CF = BIET.CF.noi, NK = BIET.NK = { dem: {} }, dem = k => { NK.dem[k] = (NK.dem[k] || 0) + 1; };
  const truy = p => p.truyNa != null || !!(S.treo && S.treo[p.id]);
  const ddN = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [];
  NK.thang = () => {
    const i = TH.idx(), O = {};
    for (const p of NPCS) if (p && !p.vo && !p.chet && BIET.co(p.node) && !((p.giam || 0) > S.ngay)) (O[p.node] || (O[p.node] = [])).push(p);
    for (const n in O) {
      const kin = ddN(n).filter(d => CF.giau.test(d.id) && BIET.kin(n, d) > 0); if (!kin.length) continue;
      for (const p of O[n]) {
        const tr = truy(p);
        if (tr) for (const d of kin) {
          const k = n + ':' + d.id, e = BIET.so(p, 'noi')[k];
          if (window.ND && ND.dong(n, d.id)) { if (e && !e.sai) { e.sai = true; dem('tin_sai'); } continue; }   // tới nơi mới biết đã đóng
          if (BIET.kin(n, d) !== 1 || BIET.thayNoi(p, n, d) || RNG.bam(['noi_hoi', p.id, k, i].join('|')) >= CF.hoi) continue;
          if (O[n].some(q => q !== p && BIET.thayNoi(q, n, d))) { BIET.ghiNoi(p, n, d, 'ke', 1); dem('hoi_ra'); }
        }
        if ((tr || CF.cuop.includes(p.tp)) && window.KB && KB.banNpc && BIET.choDen(p, n) && KB.banNpc(p)) dem('ban_cho_den');
      }
    }
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { NK.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  // có chỗ giấu ở nơi đang ở thì kẻ bị truy nã khó bị bắt hơn
  if (window.XH && XH.bat) { const b0 = XH.bat; XH.bat = function (A, loai, node, hs) {
    if (A && A !== S && !A.chet && A.node === node && truy(A) && BIET.choGiau(A, node)) { dem('giau'); hs = (hs || 1) * CF.giauBat; }
    return b0.call(this, A, loai, node, hs); }; }
})();
