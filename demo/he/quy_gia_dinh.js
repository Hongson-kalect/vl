/* QUỸ CHUNG GIA ĐÌNH (the_gioi/132, người dùng 2026-12-18): con lớn trong nhà, ở nút nhà, tự cân nhắc góp bạc vào kho nhà (h.kho.bac);
   sổ góp h.gop[id] = cất vào − rút ra. Người nhà rời nút nhà thì xin tiền đi đường: gia chủ (người còn sống đầu h.ds) cân nhắc đồng ý / từ chối;
   đồng ý → lấy đủ phần cần (trong kho), từ chối → vẫn lấy CF.chia phần mình đã góp. Cả hai bên do bot cân nhắc qua CHON (gd_gop / gd_giu, gd_dong_y / gd_tu_choi).
   Chỉ nhà do NPC làm gia chủ. Tắt: ?qgd=0. Số tạm (QGD.CF). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || !window.NHA || !window.GDX || !window.TH || /[?&]qgd=0(&|$)/.test(location.search)) return;
  const CF = { gopTL: 0.4, giuRieng: 3, diDuong: 3, chia: 0.3, khoMuc: 6 };   // tạm
  const QGD = window.QGD = { CF };
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo;
  const quy = (a, b) => { const z = QH.cap(a, b); return z ? z.a || 0 : 0; };
  QGD.chu = h => { for (const i of h.ds) { if (i === 'nc') return null; if (song(NPCS[i])) return NPCS[i]; } return null; };
  QGD.thang = () => {
    if (!S.gd || !S.gd.nha) return; const t = TH.idx(); if (S.gd.qgdT === t) return; S.gd.qgdT = t;
    for (const h of Object.values(S.gd.nha)) {
      const chu = QGD.chu(h); if (!chu || !h.kho) continue; const g = h.gop || (h.gop = {});
      const ng = h.ds.filter(i => i !== 'nc' && song(NPCS[i])).length, can = Math.max(1, ng) * SK.luong(chu) * CF.khoMuc;
      for (const i of h.ds) {
        const m = i !== 'nc' && NPCS[i]; if (!song(m) || m === chu) continue;
        const o = m.gdO, nay = m.node === h.nut; m.gdO = nay;
        const lg = SK.luong(m), a = quy(m, chu);
        if (nay) {   // đang ở nhà: có góp không
          const du = (m.bac || 0) - lg * CF.giuRieng; if (du < lg) continue;
          const thieu = Math.max(0, Math.min(1, 1 - h.kho.bac / can));
          if (GDX.chon(m, 'gop', { gd_giu: 0.8, gd_gop: 0.3 + 0.5 * a / 100 + 0.6 * thieu }) === 'gd_gop') { const c = Math.round(du * CF.gopTL); m.bac -= c; h.kho.bac += c; g[m.id] = (g[m.id] || 0) + c; dem('con_gop', c); }
        } else if (o === true) {   // vừa rời nút nhà: xin tiền đi đường
          const can2 = Math.round(lg * CF.diDuong) - (m.bac || 0); if (can2 <= 0 || h.kho.bac <= 0) continue;
          const ask = Math.min(can2, h.kho.bac), ac = quy(chu, m); dem('xin_tien');
          const ok = GDX.chon(chu, 'dy' + m.id, { gd_tu_choi: 0.4 + 0.6 * (100 - ac) / 100 + (h.kho.bac < ask * 3 ? 0.3 : 0), gd_dong_y: 0.6 + ac / 100 + (h.kho.bac > ask * 4 ? 0.3 : 0) }) === 'gd_dong_y';
          const lay = ok ? ask : Math.min(ask, Math.round(Math.max(0, g[m.id] || 0) * CF.chia)); dem(ok ? 'xin_duoc' : 'xin_bi_tu_choi');
          if (lay > 0) { h.kho.bac -= lay; m.bac = (m.bac || 0) + lay; g[m.id] = (g[m.id] || 0) - lay; dem('mang_di', lay); }
        }
      }
      chu.gdO = chu.node === h.nut;
    }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { QGD.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
