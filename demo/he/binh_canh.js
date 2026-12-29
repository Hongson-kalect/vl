/* BNH — vật phá bình cảnh cho NPC (the_gioi/129 §6, sửa bước 2.2). Nạp sau gia_vat.js. Tắt: ?bnh=0. Số tạm (CF).
   Luật bình cảnh nằm ở tu_hanh.js (thanh tu hành). File này chỉ trả lời «NPC đang cần món gì» cho nơi tự hái, cướp, đấu giá, bảng tìm vật, vườn,
   và mua ở chợ khi chợ rẻ hơn tiệm. Lớp cũ (khoá tu vi ở 85 %, chấm điểm món theo sáu chỉ số, chặn chỉ số người chơi từ nấc 4) bỏ 2026-12-23: nó không còn
   chặn lên nấc mà vẫn cắt tu vi, và bắt NPC đi tìm món mà thanh tu hành không dùng. Ván lưu cũ có p.bnh / S.bnh thì không ai đọc nữa.
   - BNH.khoa(p): mọi thanh còn thiếu đều kẹt. BNH.diem(mã, nấc đích, các thanh kẹt): món đưa được bao nhiêu, thang 0–1 (1 = vật hiếm của đúng thanh). */
(function () {
  'use strict';
  if (!window.GV || !window.DP || !window.NHQ || !window.TN || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]bnh=0(&|$)/.test(location.search), chi: 0.7, xa: 0.25, tam: 3, mua: 2, dan: { nguong: 6, gia: 6, he: 0.4, nac0: 2 } };
  const BNH = window.BNH = { CF, dem: {} };
  const dem = k => { BNH.dem[k] = (BNH.dem[k] || 0) + 1; };
  const NL = TN.nl, { luong } = NHO, idx = () => TH.idx();
  const co = () => CF.bat && window.TUH && TUH.ketNpc;
  BNH.thieuNpc = p => (co() ? TUH.ketNpc(p) : []);
  BNH.khoa = p => BNH.thieuNpc(p).length > 0;
  BNH.diem = (id, n, thieu) => { const m = NL[id]; return m && co() ? TUH.napVat(m.t, thieu || TUH.thanhNac(n - 1)).nap / TUH.CF.nap.hiem : 0; };
  const xet = (p, id) => { const m = NL[id]; return m ? TUH.napVat(m.t, BNH.thieuNpc(p), p).nap / TUH.CF.nap.hiem : 0; };
  const bot = (p, t) => { p.tui[t]--; if (!(p.tui[t] > 1e-6)) delete p.tui[t]; };
  BNH.muaDung = p => {
    let xong = false;
    for (const t of Object.keys(p.tui || {})) while (p.tui[t] >= 1 && TUH.anNpc(p, t)) { bot(p, t); dem('dung'); xong = true; }   // món tự kiếm được
    const nuts = Object.keys(S.kho || {}).map(nd => [nd, 1 + CF.xa * NHO.hop(p.node, nd, CF.tam + 1)]).filter(([nd, f]) => f <= 1 + CF.xa * CF.tam);   // thương nhân chở tới: càng xa càng đắt
    for (let vong = 0; vong < CF.mua && BNH.khoa(p); vong++) {
      let tot = null; const tien = Math.min((p.bac || 0) * CF.chi, (p.bac || 0) - (window.GC ? GC.giu(p) : 0));
      nuts.forEach(([nd, phu]) => { const o = S.kho[nd]; for (const id in o) { const d = xet(p, id); if (d <= 0) continue; const ph = window.DTU ? DTU.phiMua(p, NL[id].t) : 0; if (ph == null) continue; const g = GV.gia(id, nd) * phu + ph; if (g > tien || g >= TUH.giaNpc(p, NL[id].t)) continue; const v = d / g; if (!tot || v > tot.v) tot = { id, nd, phu, v }; } });
      if (!tot || !GV.mua(p, tot.id, 1, tot.nd, tot.phu)) break;
      if (!(p.tui[NL[tot.id].t] >= 1) || !TUH.anNpc(p, NL[tot.id].t)) break; bot(p, NL[tot.id].t); dem('mua_cho'); xong = true;
    }
    return xong;
  };
  // đan tăng tốc (dan.js thay)
  BNH.danNpc = p => {
    if (p.nac < CF.dan.nac0 || (p.dan && p.dan.den >= idx())) return;
    const gia = KTE.gia('dan_hoi_hp', dai(p.nac)) * CF.dan.gia; if ((p.bac || 0) < luong(p) * CF.dan.nguong + gia + (window.GC ? GC.giu(p) : 0)) return;
    p.bac -= gia; if (window.QT) QT.thu(p.node, gia); else GV.chim += gia; p.dan = { den: idx() + 1, he: CF.dan.he }; dem('dan');
  };
  const tu0 = DP.tuBuoi; DP.tuBuoi = (nac, ai) => { const r = tu0(nac, ai); return ai && ai.dan && ai.dan.den >= idx() ? r * (1 + ai.dan.he) : r; };
  BNH.thang = () => { for (const p of NPCS) { if (p.vo || p.chet || (p.bt || 0) > 0) continue; if (BNH.khoa(p)) BNH.muaDung(p); BNH.danNpc(p); } };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); if (CF.bat) { try { BNH.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return r; };
})();
