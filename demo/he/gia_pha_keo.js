/* GIA PHẢ KÉO THEO (the_gioi/132, người dùng 2026-12-18: «gia phả kéo theo, cầu hôn kéo hảo cảm, thù hận…»). Nạp sau bao_thu, quyen_nha. Tắt: ?gpk=0. Số tạm (GPK.CF).
   1. Thù lan: A hại B (trộm, thách, mưu, hãm, chê, cướp, giết, phá nhà…) → người nhà của B (không phải người nhà của A) bớt quý A, tăng hận (theo mức hại, độ thân, tính cách).
      Giết ≥2 người cùng một gia đình: «diệt môn», người còn lại hận nặng hơn. (Báo thù giết người vẫn do bao_thu.js; đây là nền hận để bot cân nhắc.)
   2. Ơn lan: A cứu / chuộc / chữa B → người nhà của B quý A.
   3. Tìm nhà báo thù: người đang báo thù không biết chỗ kẻ thù thì tới nhà kẻ thù (K.nha) chờ.
   4. Phá nhà (và tìm nhà, di_chuyen.js lý do 'tim_nha'): người báo thù hoặc người hận cá nhân ≥ 70 đứng ở nhà kẻ thù, kẻ thù vắng, hận đủ sâu: CHON gd_pha_nha → hao kho, đóng cơ sở, kẻ thù ghi hận.
   5. Bạn / người nhà cho đồ (CHON gd_cho_do): người dư bạc cùng nút cho người thân túng.
   6. Người chơi cầu hôn thành: người nhà của người được cưới quý người chơi (bậc trên mạnh nhất). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || !window.GDX || !window.QH || !window.TH || /[?&]gpk=0(&|$)/.test(location.search)) return;
  const CF = { hai: { chet: 25, hq_am_sat: 20, pha_nha: 15, ham: 10, muu: 10, cuop_vat: 10, gt_cuop: 10, danh_up: 8, che: 5, thach: 5, trom: 4 }, on: { giai_cuu: 6, chuoc: 5, chuoc_coc: 5, chua_thuong: 4 }, toiDa: 8, lan: 0.6,
    diet: 2, dietNhan: 1.0, haPha: 70, phaCach: 6, timHop: 8, phaHao: 0.3, phaKho: 0.3, giauMuc: 8, tungMuc: 2, choTL: 0.2, choTran: 3, honNC: 8 };   // tạm
  const GPK = window.GPK = { CF };
  const rb = (...a) => RNG.bam(['gpk', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet && !q.vo && !(q.giam > S.ngay);
  const tg = (p, k) => (p.tag_w || {})[k] || 0;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const trong = vai => (/^(Cha|Mẹ|Vợ|Chồng|Con)/.test(vai) ? 1 : /^(Anh|Chị)/.test(vai) ? 0.7 : /^Em/.test(vai) ? 0.5 : 0.4);
  const nhaCua = B => { try { return GD.than(B).filter(z => z.q && z.q !== B && song(z.q)); } catch (e) { return []; } };

  const lan = (A, B, loai, e) => {
    const m = CF.hai[loai]; if (!m) return;
    let ds = nhaCua(B).filter(z => z.q !== A && !GD.nguoiNha(z.q, A)); if (!ds.length) return; ds = ds.slice(0, CF.toiDa);
    const D = S.gd.diet || (S.gd.diet = {}); let nhan = 1;
    if (loai === 'chet') { const k = A.id + '|' + (B.ho != null ? 'h' + B.ho : 'p' + Math.min(B.id, ...(GD.than(B).map(z => z.q.id)))), c = D[k] = (D[k] || 0) + 1;
      if (c === CF.diet) { nhan = 1 + CF.dietNhan; dem('diet_mon'); if (window.SU) SU.ghi('diet_mon', A, B, B.node, {}); if (window.XH && XH.ghi) XH.ghi(`${A.ten} giết liền hai người một nhà, người ta gọi là diệt môn.`, B.node); } }
    for (const z of ds) { const R = z.q, k = trong(z.vai) * CF.lan * nhan * (1 + 0.5 * (tg(R, 'trong_nghia') + tg(R, 'thuong_gia_dinh')) - 0.3 * tg(R, 'nhan_nai'));
      const x = QH.cap(R, A); x.h = cl((x.h || 0) + m * k, 0, 100); x.a = cl((x.a || 0) - m * k * 0.6, 0, 100); dem('thu_lan'); }
  };
  const on = (A, B, loai) => {
    const m = CF.on[loai]; if (!m) return; const ds = nhaCua(B).filter(z => z.q !== A).slice(0, CF.toiDa);
    for (const z of ds) { const x = QH.cap(z.q, A); x.a = cl((x.a || 0) + m * trong(z.vai) * CF.lan, 0, 100); dem('on_lan'); }
  };
  GPK.quet = () => {
    const L = S.su || [], cu = S.gd.gpkSu || 0; let max = cu;
    for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (e.id <= cu) break; if (e.id > max) max = e.id;
      const A = typeof e.a === 'number' ? NPCS[e.a] : null, B = typeof e.b === 'number' ? NPCS[e.b] : null; if (!A || !B || A === B) continue;
      if (CF.hai[e.loai]) lan(A, B, e.loai, e); else if (CF.on[e.loai]) on(A, B, e.loai); }
    S.gd.gpkSu = max;
  };

  // tìm nhà báo thù: không biết chỗ thì tới nhà kẻ thù
  if (window.NHO && NHO.nguonTin) { const n0 = NHO.nguonTin; NHO.nguonTin = function (p, K) { const r = n0.apply(this, arguments); if (r != null) return r;
    if (p && K && p.mt && p.mt.loai === 'bao_thu' && p.mt.tieu === K.id && K.nha && K.nha !== K.node) { dem('tim_nha'); return K.nha; } return r; }; }

  // cặp (người hận, người bị hận) hận cá nhân ≥ haPha, tính một lần mỗi tháng (dùng chung cho phá nhà và tìm nhà)
  let hanT = -1, hanL = []; QUEN.push(() => { hanT = -1; });
  const hanDs = () => { const t = TH.idx(); if (hanT === t) return hanL; hanT = t; hanL = [];
    for (const key of Object.keys(S.bond || {})) { const z = S.bond[key]; if ((z.h || 0) < CF.haPha) continue; const [a, b] = key.split('>'); if (!/^\d+$/.test(a) || !/^\d+$/.test(b)) continue; const P = NPCS[+a], K = NPCS[+b]; if (song(P) && K && !K.chet) hanL.push([P, K, z.h]); }
    return hanL; };
  // lòng muốn phá nhà (dùng cho cả đi tìm nhà và ra tay): CHON giữa yên ổn và đập phá
  const muonPha = (P, K, hn, tag) => { const hon = (hn - CF.haPha) / (100 - CF.haPha);
    return GDX.chon(P, tag + K.id, { gd_binh_yen: 1.1, gd_pha_nha: 0.2 + 0.5 * hon + 0.3 * (tg(P, 'tan_bao') + tg(P, 'ta_ac')) }) === 'gd_pha_nha'; };
  // tìm nhà: người hận sâu mà nhà kẻ thù ở nơi khác, kẻ thù đang vắng nhà → đi tới nhà đó (di_chuyen.js, lý do 'tim_nha')
  GPK.timNha = (P, node, toi) => {
    if (!song(P) || (P.timT != null && TH.idx() - P.timT < CF.phaCach) || (P.phaT != null && TH.idx() - P.phaT < CF.phaCach)) return null;
    for (const [Q, K, hn] of hanDs()) { if (Q !== P || !song(K)) continue;
      const h = NHA.cua && NHA.cua(K); if (!h || !h.ds.length || h.ds.includes(P.id) || h.nut === node || K.node === h.nut) continue;
      if (window.HQ && HQ.can && HQ.can('thach', P, K, h.nut) === 'bo') continue;
      const d0 = toi(h.nut, CF.timHop); if (!d0) continue;
      P.timT = TH.idx(); if (!muonPha(P, K, hn, 'tim')) continue; dem('tim_nha_han'); return { ly: 'tim_nha', den: d0, w: 99, ke: K.id }; }
    return null; };
  // phá nhà
  const pha = () => {
    if (!window.NHA || !NHA.cua) return;
    // người ra tay: đang báo thù, hoặc hận cá nhân đủ sâu với một người có nhà (kể cả vì cạnh tranh làm ăn)
    const ds = [], co = new Set();
    for (const P of NPCS) { const m = P.mt; if (!song(P) || !m || m.loai !== 'bao_thu') continue; const K = NPCS[m.tieu]; if (K) { ds.push([P, K]); co.add(P.id + '>' + K.id); } }
    for (const [P, K] of hanDs()) if (!co.has(P.id + '>' + K.id)) ds.push([P, K]);
    for (const [P, K] of ds) { const m = P.mt && P.mt.loai === 'bao_thu' && P.mt.tieu === K.id ? P.mt : null; if (!song(K) || K.node === P.node) continue;
      const h = NHA.cua(K); if (!h || h.nut !== P.node || !h.ds.length || h.ds.includes(P.id)) continue;
      const cu = Math.max(m && m.pha != null ? m.pha : -99, P.phaT != null ? P.phaT : -99); if (TH.idx() - cu < CF.phaCach) continue; const hn = (QH.cap(P, K).h) || 0; if (hn < CF.haPha) continue;
      if (!muonPha(P, K, hn, 'pha')) continue;
      P.phaT = TH.idx(); if (m) m.pha = TH.idx();
      if (window.HQ && HQ.can && HQ.can('thach', P, K, P.node) === 'bo') { dem('pha_nha_bo'); continue; }
      const mat = Math.round(h.kho.bac * CF.phaKho); h.kho.bac -= mat; h.kho.an = Math.floor(h.kho.an * 0.5); h.biHai = TH.idx(); h.dong = h.dong || {}; for (const c of Object.keys(h.ct || {})) h.dong[c] = 1;
      const y = QH.cap(K, P); y.h = cl((y.h || 0) + 20, 0, 100); y.a = Math.max(0, (y.a || 0) - 15);
      dem('pha_nha'); if (!m) dem('pha_nha_han'); dem('pha_mat', mat); if (window.SU) SU.ghi('pha_nha', P, K, P.node, { mat });
      if (window.XH && XH.ghi) XH.ghi(`${P.ten} đập phá nhà ${K.ten}.`, P.node);
    }
  };

  // cho đồ
  const cho = () => {
    const tai = {}; for (const p of NPCS) if (song(p) && NODE[p.node]) (tai[p.node] = tai[p.node] || []).push(p);
    for (const L of NPCS) { if (!song(L) || !NODE[L.node] || (L.bac || 0) < SK.luong(L) * CF.giauMuc) continue;
      const ung = (tai[L.node] || []).filter(R => R !== L && ((R.bac || 0) < SK.luong(R) * CF.tungMuc) && (GD.nguoiNha(L, R) || ((QH.cap(L, R).a || 0) >= 60 && (QH.cap(R, L).a || 0) >= 50)));
      if (!ung.length) continue; const R = ung.sort((a, b) => (a.bac || 0) - (b.bac || 0))[0], ac = QH.cap(L, R).a || 0;
      if (GDX.chon(L, 'cho' + R.id, { gd_binh_yen: 1.0, gd_cho_do: 0.3 + 0.5 * ac / 100 + (R.bt > 0 ? 0.2 : 0) }) !== 'gd_cho_do') continue;
      const so = Math.max(1, Math.round(Math.min((L.bac || 0) * CF.choTL, SK.luong(R) * CF.choTran - (R.bac || 0)))); if (so < 1) continue;
      L.bac -= so; R.bac = (R.bac || 0) + so; const x = QH.cap(R, L), y = QH.cap(L, R); x.a = cl((x.a || 0) + 4, 0, 100); y.a = cl((y.a || 0) + 2, 0, 100); dem('cho_do'); dem('cho_do_bac', so); } };

  GPK.thang = () => {
    if (!S.gd) return; const t = TH.idx(); if (S.gd.gpkT === t) return; S.gd.gpkT = t;
    GPK.quet(); pha(); cho();
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { GPK.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // người chơi cầu hôn thành: người nhà bên kia quý người chơi
  if (typeof npcAct === 'function') { const a0 = window.npcAct; window.npcAct = function (id, a) {
    const p = NPCS[id], truoc = !!(p && p.vc), r = a0.apply(this, arguments);
    if (a === 'nm_cuoi' && p && !truoc && p.vc) { let n = 0; for (const z of nhaCua(p)) { z.q.hc = (z.q.hc || 0) + CF.honNC * trong(z.vai); n++; } if (S.gd) dem('hon_nc_gia_pha', n); }
    return r; }; }
})();
