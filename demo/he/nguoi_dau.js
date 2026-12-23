/* ND1 — người đứng đầu cho thế lực đặt trụ sở ở Đại Dực (the_gioi/156 F4, §8 câu 3a; bước 3.7, 2026-12-23). Nạp sau tinh_hinh_sk.js. Chỉ bản thử Đại Dực. Mọi số TẠM. Tắt: ?dau=0.
   - Vào ván mới: thế lực nào có trụ sở ở đây mà thiếu người đứng đầu hoặc thiếu cán bộ thì sinh thêm cho đủ, tất định theo hạt ván, ở ngay trụ sở; tính vào số dân gốc (tre_nho.js) để sau này vẫn có trẻ lớn lên thay. Nấc người đứng đầu lấy từ dữ liệu gốc (tl_goc.dau).
     Chi nhánh của thế lực nước khác thì không: người đứng đầu ở nước họ, còn chạy bằng hồ sơ suy từ mã (TLQY.thuLinh).
   - Thế lực nhỏ (DP) có chức vụ rút gọn đặt ở dd/dai_duc.js.
   - p.dv: người sinh thêm lúc vào ván; luong_thuc.js tính kèm tá điền vô danh cho họ để không thiếu lương.
   - Khó chết (người dùng chốt 2026-12-23): thú, việc thuê, tai nạn bí cảnh chỉ làm người đứng đầu đại thương một tháng. Vẫn chết khi có kẻ muốn giết thật (đấu sinh tử, ám sát, người chơi ra tay), đói, tuổi già. */
(function () {
  'use strict';
  if (!window.DD || !DD.on || !window.VD || !VD.sinh || !window.TLC || !window.TLQ || !window.SKT || !window.KT || !KT.choChet || /[?&]dau=0(&|$)/.test(location.search)) return;
  const CF = { canBo: 3, duoi: [2, 3, 5], tuoi: [42, 58], tuoiCb: [30, 50], thuong: 30, tai: ['yeu_thu', 'viec', 'bi_canh'], heDp: 2 };   // số cán bộ (cấp 2–4) tối thiểu; cán bộ kém người đứng đầu mấy nấc; tuổi lúc vào ván; đại thương mấy ngày
  const ND1 = window.ND1 = { CF, dem: {} }, dem = k => { ND1.dem[k] = (ND1.dem[k] || 0) + 1; }, goc = () => (window.DATA_HE || {}).tl_goc || {};
  const rb = (...a) => RNG.bam(['nd1', window.NPC_SEED || 1].concat(a).join('|')), song = p => p && !p.vo && !p.chet;
  // thế lực đặt trụ sở ở đây: thế lực gốc có nút nhà trên bản đồ, thế lực nhỏ của Đại Dực
  ND1.truSo = k => { const n = ((goc()[k] || {}).nha || []).find(x => NODE[x]); return n || (/^DP-DR/.test(k) ? SKT.nha(k) : null); };
  ND1.ds = () => { const o = new Set(); DATA.ban_do.nut.forEach(n => (n.the_luc || []).forEach(k => o.add(k))); Object.keys(goc()).forEach(k => { if ((goc()[k].nha || []).some(x => NODE[x])) o.add(k); }); return [...o].filter(k => !['C0-03', 'C0-04', 'C0-05', 'C0-06', 'C0-07', 'C0-08'].includes(k) && ND1.truSo(k)).sort(); };
  ND1.nacDau = k => (goc()[k] || {}).dau || TLC.nacMin(k, 4) + CF.heDp;
  const nangNac = (p, n) => { if ((p.nac || 0) < n) p.nac = n; };
  const tuoi = (p, [a, b], ma) => { p.sinh = S.ngay - Math.round((a + rb('tuoi', ma) * (b - a)) * 365); };
  // đủ người cho một thế lực; trả số người sinh thêm
  ND1.du = (k, sau) => {
    const nut = ND1.truSo(k), L = TLC.ds(k); if (!nut || !L.length) return 0; let moi = 0;
    const ng = () => NPCS.filter(p => song(p) && p.k === k), nd = ND1.nacDau(k), cv1 = (L.find(x => x.cap === 1) || {}).ten; if (!cv1) return 0;
    const sinh = (cv, n, t, ma) => { const p = (window.TRE && TRE.sinhGoc || VD.sinh)({ k, cv, node: nut }); p.nac = Math.max(1, n); p.dv = 1; tuoi(p, t, k + ma); moi++; dem(ma === 'dau' ? 'dau' : 'can_bo'); return p; };
    const lenDau = () => { const p = ng().filter(p => !((p.giam || 0) > S.ngay)).sort((a, b) => b.nac - a.nac || a.id - b.id)[0]; if (!p) return null; p.cv = cv1; if (window.TCG) p.tp = TCG.thanPhan({ cv: cv1, k, vo: p.vo }); dem('len_dau'); return p; };
    const dau = ng().filter(p => TLQ.dau(p)).sort((a, b) => b.nac - a.nac || a.id - b.id)[0];
    if (dau) nangNac(dau, nd);
    else if (/^DP/.test(k)) { const p = lenDau(); if (p && !sau) nangNac(p, nd); }   // thế lực nhỏ: người giỏi nhất đứng ra; giữa ván thì nấc giữ nguyên
    else sinh(cv1, nd, CF.tuoi, 'dau');
    if (/^DP/.test(k)) return moi;
    const co = () => ng().filter(p => { const c = TLC.capNpc(p); return c > 1 && c <= 4; }), cho = L.filter(x => x.cap > 1 && x.cap <= 4).sort((a, b) => a.cap - b.cap);
    for (const x of cho) { if (co().length >= CF.canBo) break; if (ng().some(p => p.cv === x.ten)) continue; const i = x.cap - 2, can = Math.max(TLC.nacMin(k, x.cap), nd - CF.duoi[i]);
      const L0 = ng(), thuong = L0.filter(p => TLC.capNpc(p) > 4).sort((a, b) => b.nac - a.nac || a.id - b.id);   // đông người thì cất nhắc người giỏi nhất, khỏi sinh thêm
      if (L0.length > CF.canBo + 1 && thuong.length) { const p = thuong[0]; p.cv = x.ten; if (window.TCG) p.tp = TCG.thanPhan({ cv: x.ten, k, vo: p.vo }); nangNac(p, can); dem('cat_nhac'); continue; }
      sinh(x.ten, can, CF.tuoiCb, x.ten); }
    return moi;
  };
  ND1.vao = () => { let n = 0; ND1.ds().forEach(k => { n += ND1.du(k); }); if (S.gd && S.gd.danGoc) S.gd.danGoc += n; return n; };
  const td0 = DD.thonDau; DD.thonDau = function () { const r = td0.apply(this, arguments); try { ND1.vao(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); console.error(e); } return r; };   // start.js gọi lúc vào ván mới

  // thế lực nhỏ mất người đứng đầu thì người giỏi nhất lên thay (thế lực lớn: tang lễ, tranh ghế ở su_kien_tg.js, tranh_chuc.js)
  const t0 = TH.npcThang; TH.npcThang = function () {
    const r = t0.apply(this, arguments), co = new Set(), het = new Set(); for (const p of NPCS) if (song(p) && p.k && /^DP-DR/.test(p.k)) { co.add(p.k); if (TLQ.dau(p)) het.add(p.k); }
    for (const k of co) if (!het.has(k) && (S.sktg == null || !SKT.song().some(e => e.chu === 'tl:' + k && e.mau === 'BD-02'))) ND1.du(k, 1); return r;
  };

  const c0 = KT.choChet; KT.choChet = function (p, ly) {
    if (p && !p.chet && CF.tai.includes(ly) && TLQ.dau(p)) { p.bt = Math.max(p.bt || 0, CF.thuong); dem('thoat_chet'); return; }
    return c0.apply(this, arguments);
  };
})();
