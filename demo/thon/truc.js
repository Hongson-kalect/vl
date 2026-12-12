/* Chữ tính nết theo 13 trục (the_gioi/118 §20–21, bước 1): chỉ hiện, chưa quyết hành vi. Nạp sau thon.js, trước ui.js. */
(function () {
  'use strict';
  const G = window, TL = G.TL, K = G.THON_TRUC; if (!TL || !K) return;
  TL.truc = id => K.nguoi[id] || null;
  TL.trucBiet = id => {
    const b = K.nguoi[id], p = TL.D.npc.nguoi[id], t = TL.tang(id);
    if (!b || !p || t === 0) return '';
    if (p.mat_na && !TL.T.co.su_gia_lo) return '';   // sư gia còn đeo mặt nạ: chỉ hiện tag mặt nạ
    return K.truc.map(([k, duong, am]) => [k, b[k], b[k] >= 0 ? duong : am]).filter(x => Math.abs(x[1]) >= 30)
      .sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, t >= 2 ? 5 : 2)
      .map(x => (Math.abs(x[1]) >= 60 ? 'rất ' : 'khá ') + x[2]).join(', ');
  };
})();
