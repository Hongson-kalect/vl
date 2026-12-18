/* MỊ LỰC + ĐẠO TÂM (the_gioi/79, duyệt 2026-11-27: áp dụng cả hai; đạo tâm ảnh hưởng tu luyện và đột phá). MỌI SỐ LÀ TẠM, gom ở MD.CF.
   Nguồn: game/engine.js charmOf, daoOf/daoAdd/daoF/daoBase, W.daoFx; thiet-ke.md Vòng 4, 37, 40–45; A#49, 55, 56, 107, 114.
   Tên trường: S.dao_tam / p.dt (S.tc.dao là tư chất ĐAO — binh khí), S.mi_goc; NPC p.mi (sinh lười).
   MỊ LỰC (0–100): người chơi = gốc xuất thân + 3 × (đại cảnh giới − 1). NPC: 45 ± 12 theo id + tính cách (hư vinh / hào phóng / cơ hội +6; tàn bạo / cô độc / khinh người −6)
     + 3 × (đại − 1), kẹp 20–90. Tác dụng: cộng (mị lực − 40)/k vào nói khéo (/120), thương lượng (/100), biện hộ (/120), lấp liếm (/150).
   ĐẠO TÂM (0–100, hồi về gốc): người chơi gốc 70; NPC gốc 65 + 8 × (hiếu thắng + ái kỷ + khinh người) − 15 × nhát gan, kẹp 40–85.
     Hồi mỗi ngày: +2 + 10% (NPC 8%) × (gốc − hiện tại); trên gốc thì −0,7 (NPC −0,5). Dưới 25: mỗi ngày 25% mất 12% tâm lực.
     Tu luyện / thuần thục / hấp thụ × daoF (0,7 → 1; ≥ 85 ×1,05); tỉ lệ đột phá × (0,8 + 0,2 × đạo tâm/100) — cùng luật cho NPC (29 §5.7).
     Thắng trận + (1 + 2 × min(1,5, tỉ số sức)); thua −7; điều tức +7; nhún nhường −5, nộp bảo kê −2, bị phạt oan −6, trúng độc −5, lấp liếm hỏng −2;
     biện hộ / dọa lui thành +3, lấp liếm đúng +2. Cộng (đạo tâm − 70)/200 vào nói khéo, biện hộ; /250 vào lấp liếm; 0,003 × (đạo tâm − 70) vào dọa lui.
     NPC: < 30 không làm kẻ đứng sau, không tiếp chuỗi (ngã lòng), không tới dò hỏi, không thách đấu. Kẻ đứng sau mất đạo tâm khi thất bại
     (bị né −4, bị đánh lui −6, bị dọa lui −8, bị biện hộ −8, bị bắt −10); thua bạn −5, thắng bạn +3. Mô phỏng không tốn đạo tâm (Q5). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const MD = window.MD = {};
  const CF = MD.CF = {
    miGoc: { 'Thợ rèn': 40, 'Công tử': 55, 'Tiểu thư': 55, 'Phú thương': 55, 'Khất cái': 35, 'Ăn mày': 35 }, miGocMacDinh: 40, miDai: 3,
    miNpc: { nen: 45, lech: 12, tot: ['hu_vinh', 'hao_phong', 'co_hoi'], xau: ['tan_bao', 'co_doc', 'khinh_nguoi'], tc: 6, min: 20, max: 90 },
    dt: { goc: 70, hoi: 2, hoiPct: 0.1, hoiPctNpc: 0.08, tren: 0.7, trenNpc: 0.5, thap: 25, thapXs: 0.25, thapTam: 0.12, dieuTuc: 7 },
    dtNpc: { nen: 65, cao: 8, nhat: 15, min: 40, max: 85 },
    daoF: { cao: 85, thuongCao: 1.05, san: 0.7 }, dp: { nen: 0.8, hs: 0.2 },
    tran: { thang: 1, ratioMax: 1.5, thua: 7, npcThua: 5, npcThang: 3 },
    nguongNpc: 30
  };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const tw = p => p.tag_w || (p.tinh || []).reduce((o, t) => (o[t] = 1, o), {});
  const trw = (p, ...ts) => { const w = tw(p); return ts.reduce((a, t) => a + (w[t] || 0), 0); };
  const ngam = () => !!(window.TG && TG.ngam);
  const rr = (...k) => typeof rK === 'function' ? rK('md', ...k) : Math.random();

  // ---------- mị lực ----------
  MD.mi = () => cl((CF.miGoc[S.vai] != null ? CF.miGoc[S.vai] : CF.miGocMacDinh) + CF.miDai * (dai(S.nac) - 1), 0, 100);
  MD.miNpc = p => {
    if (p.mi == null) { const M = CF.miNpc, h = (((p.id + 1) * 2654435761) >>> 0) / 4294967296; p.mi = Math.round(M.nen + (h * 2 - 1) * M.lech + M.tc * (trw(p, ...M.tot) - trw(p, ...M.xau))); }
    return cl(p.mi + CF.miDai * (dai(p.nac || 1) - 1), CF.miNpc.min, CF.miNpc.max);
  };
  MD.miCong = k => (MD.mi() - 40) / k;   // phần cộng vào xác suất ăn nói

  // ---------- đạo tâm ----------
  MD.dtGocNpc = p => { const N = CF.dtNpc; return cl(N.nen + N.cao * trw(p, 'hieu_thang', 'ai_ky', 'khinh_nguoi') - N.nhat * trw(p, 'nhat_gan'), N.min, N.max); };
  MD.dt = p => { if (!p || p === S) { if (S.dao_tam == null) S.dao_tam = CF.dt.goc; return S.dao_tam; } if (p.dt == null) p.dt = MD.dtGocNpc(p); return p.dt; };
  MD.them = (p, v) => { if (!v) return; if (!p || p === S) { S.dao_tam = Math.round(cl(MD.dt() + v, 0, 100) * 10) / 10; if (!ngam() && Math.abs(v) >= 2) log(`Đạo tâm ${v > 0 ? '+' : ''}${Math.round(v * 10) / 10} (${Math.round(S.dao_tam)}).`, 'm'); return; } p.dt = Math.round(cl(MD.dt(p) + v, 0, 100) * 10) / 10; };
  const f0 = d => d >= CF.daoF.cao ? CF.daoF.thuongCao : cl(CF.daoF.san + (1 - CF.daoF.san) * d / CF.daoF.cao, CF.daoF.san, 1);   // daoF bản cũ
  // chuẩn hoá theo gốc 70 (tạm, 2026-11-27): ở 70 = ×1 để giữ tốc độ đã cân ở G2.7; bản cũ ở 70 đã ×0,95 (tu luyện) và ×0,94 (đột phá)
  MD.f = d => f0(d) / f0(CF.dt.goc);
  MD.dpHs = d => (CF.dp.nen + CF.dp.hs * d / 100) / (CF.dp.nen + CF.dp.hs * CF.dt.goc / 100);
  MD.dtCong = k => (MD.dt() - 70) / k;
  MD.vung = p => MD.dt(p) >= CF.nguongNpc;   // NPC đủ vững để gây chuyện

  // hằng ngày: hồi về gốc; người chơi dưới 25 thì tâm thần bất ổn
  MD.ngay = () => {
    if (!S.hero) return; const D = CF.dt, K = window.TH && TH.K ? TH.K() : 1;   // K = số ngày gộp (30 khi sang tháng)
    for (let i = 0; i < K; i++) { const d = MD.dt(); S.dao_tam = Math.round(cl(d < D.goc ? Math.min(D.goc, d + D.hoi + D.hoiPct * (D.goc - d)) : Math.max(D.goc, d - D.tren), 0, 100) * 10) / 10; }
    const d = MD.dt();
    if (d < D.thap && rr('thap', S.ngay) < (window.TH && TH.xs ? TH.xs(D.thapXs) : D.thapXs)) { S.tam = Math.max(0, S.tam - Math.round(mx('tam_luc') * D.thapTam)); if (!ngam()) log('Đạo tâm lung lay: tâm thần bất ổn, ý chí mỏi mệt (tâm lực giảm).', 'b'); }
    NPCS.forEach(p => { if (p.vo || p.chet || p.dt == null) return; const b = MD.dtGocNpc(p); for (let i = 0; i < K; i++) { const x = p.dt; p.dt = Math.round(cl(x < b ? Math.min(b, x + D.hoi + D.hoiPctNpc * (b - x)) : Math.max(b, x - D.trenNpc), 0, 100) * 10) / 10; } });
  };

  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); MD.ngay(); return; } for (let i = 0; i < n; i++) { nq(1, nosim); MD.ngay(); } };

  // tu luyện / hấp thụ (DP.tuBuoi — chung người chơi + NPC), thuần thục (KN.tu), đột phá (DP.tiLeChung)
  if (window.DP && DP.tuBuoi && !DP._mdTu) { DP._mdTu = true; const t0 = DP.tuBuoi; DP.tuBuoi = function (nac, ai) { const r = t0.apply(this, arguments); return ai === S ? r * MD.f(MD.dt()) : ai && typeof ai === 'object' && ai.id != null ? r * MD.f(MD.dt(ai)) : r; }; }
  if (window.DP && DP.tiLeChung && !DP._mdDp) { DP._mdDp = true; const d0 = DP.tiLeChung; DP.tiLeChung = function (n, o) { const r = d0.apply(this, arguments); return o && o.dt != null ? r * MD.dpHs(o.dt) : r; }; }
  if (window.KN && KN.tu && !KN._md) { KN._md = true; const k0 = KN.tu; KN.tu = function (id) { if (typeof arguments[1] === 'number') arguments[1] *= MD.f(MD.dt()); return k0.apply(this, arguments); }; }

  // trận: thắng / thua đổi đạo tâm hai bên
  if (typeof battle === 'function') {
    const b0 = window.battle;
    window.battle = function (kho, ten, lv, o) {
      const r = b0.apply(this, arguments); if (!r || S.chet) return r;
      const p = o && o.npc != null ? NPCS[o.npc] : null, T = CF.tran;
      if (r.win) { const ratio = cl(window.NV && NV.boi ? NV.boi(lv || 1) / NV.boi(S.nac) : 1, 0.4, 2.5); MD.them(S, T.thang * (1 + 2 * Math.min(T.ratioMax, ratio))); if (p) MD.them(p, -T.npcThua); }
      else { MD.them(S, -T.thua); if (p) MD.them(p, T.npcThang); }
      return r;
    };
  }
  // điều tức +7
  if (typeof DD_ACT !== 'undefined') { const a = DD_ACT.find(x => x.k === 'dieu_tuc'); if (a && !a.run._md) { const r0 = a.run; a.run = function () { const r = r0.apply(this, arguments); MD.them(S, CF.dt.dieuTuc); return r; }; a.run._md = true; } }

  // hiển thị (Hồ sơ)
  MD.nhanDt = d => d >= 85 ? 'kiên định' : d >= 60 ? 'vững' : d >= 40 ? 'dao động' : d >= 25 ? 'lung lay' : 'suy sụp';
  MD.nhanMi = v => v >= 75 ? 'xuất chúng' : v >= 55 ? 'cao' : v >= 40 ? 'khá' : 'kém';
  MD.html = () => `<div class="m">mị lực ${Math.round(MD.mi())} (${MD.nhanMi(MD.mi())}) · đạo tâm ${Math.round(MD.dt())}/${CF.dt.goc} (${MD.nhanDt(MD.dt())}; tu luyện ×${MD.f(MD.dt()).toFixed(2)}, đột phá ×${MD.dpHs(MD.dt()).toFixed(2)})</div>`;
})();
