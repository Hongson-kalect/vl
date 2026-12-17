/* Người giỏi thu hút người khác (chốt người dùng 2026-12-17; the_gioi/128 phụ lục AR). Nạp sau truyen_thu.js, chi_huong.js. Tắt: ?hut=0. Số tạm (SH2.CF).
   - "Giỏi hơn hẳn": hơn một đại cảnh giới, hoặc chiến lực (đã tính công pháp) ≥ 1,5 lần; phải BIẾT: cùng nơi, hoặc nơi kề mà đã nghe tiếng.
   - Người chí cầu đạo / kết giao / dương danh chủ động làm thân, rồi xin bái sư (hoặc thỉnh giáo); người hay ghen thì ganh đua.
   - Người giỏi được từ chối, mỗi năm chỉ nhận vài người. */
(function () {
  'use strict';
  if (!window.TRT || !window.XH || !window.NHO || !window.QH || !window.TH || typeof NPCS === 'undefined' || /[?&]hut=0(&|$)/.test(location.search)) return;
  const CF = { chi: ['cau_dao', 'ket_giao', 'duong_danh'], tiLeSm: 1.5, tieng: 30, xs: 0.06, than: 3, thanLai: 1, aXin: 30, xsXin: 0.4, moiNam: 3, ghen: 0.35 };   // tạm
  const H = window.SH2 = { CF, dem: {} };
  const dem = k => { H.dem[k] = (H.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['hut', TH.idx()].concat(a).join('|'));
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const { tg, bd } = NHO;
  const chi = p => CF.chi.find(c => (p.ch && p.ch.id === c) || (p.sn || []).includes(c));
  const hon = (q, p) => dai(q.nac || 1) > dai(p.nac || 1) || XH.sm(q) >= CF.tiLeSm * XH.sm(p);
  const ghen = p => Math.max(tg(p, 'ai_ky'), tg(p, 'hay_ghet'), tg(p, 'hieu_thang')) >= CF.ghen;
  H.thang = () => {
    const t = TH.idx(); if (S.hutT === t) return; S.hutT = t; const nam = Math.floor(t / 12), tai = {};
    NPCS.forEach(p => { if (song(p)) (tai[p.node] = tai[p.node] || []).push(p); });
    const con = q => !q.hut || q.hut.nam !== nam || q.hut.n < CF.moiNam, dung = q => { if (!q.hut || q.hut.nam !== nam) q.hut = { nam, n: 0 }; q.hut.n++; };
    for (const p of NPCS) {
      if (!song(p)) continue; const c = chi(p); if (!c || rb('xet', p.id) >= CF.xs * (1 + tg(p, 'cau_dao'))) continue;
      let best = null, v0 = -Infinity;
      for (const n of [p.node].concat(Object.keys(ADJ[p.node] || {}))) for (const q of (tai[n] || [])) {
        if (q === p || (n !== p.node && (q.tieng || 0) < CF.tieng) || !hon(q, p) || (window.GD && GD.nguoiNha(p, q)) || ((bd(p, q) || {}).h || 0) >= 40) continue;
        const v = ((bd(p, q) || {}).a || 0) / 50 + dai(q.nac || 1) + (n === p.node ? 0.5 : 0) + rb('chon', p.id, q.id) * 0.5;
        if (v > v0) { v0 = v; best = q; }
      }
      if (!best) continue;
      if (ghen(p)) { if (XH.themGanh && !(XH.ganhCua(p, best) >= 50)) { XH.themGanh(p, best); dem('ganh'); } continue; }
      if (!con(best)) { dem('day_cho'); continue; }
      const x = QH.cap(p, best), y = QH.cap(best, p); x.a = Math.min(100, (x.a || 0) + CF.than); x.f = Math.max(x.f || 0, 1); y.a = Math.min(100, (y.a || 0) + CF.thanLai); dem('lam_than');
      if (x.a < CF.aXin || rb('xin', p.id) >= CF.xsXin) continue;
      if (NHO.thayCua(p)) dem('co_thay'); else if (p.k && p.k !== best.k) dem('khac_phai'); else if ((best.nac || 1) < TRT.CF.nacThay || dai(best.nac || 1) <= dai(p.nac || 1)) dem('chua_du_nac');
      const diem = TRT.diemThay(best, p), bai = !NHO.thayCua(p) && (best.nac || 1) >= TRT.CF.nacThay && dai(best.nac || 1) > dai(p.nac || 1) && (!p.k || p.k === best.k) && NHO.troCua(best).length < TRT.CF.troMax;
      if (bai && diem > TRT.CF.bai.nhanNg) { TRT.nhan(best, p); dung(best); dem('bai_su'); if (window.SU) SU.ghi('bai_su', p, best, p.node, {}); }
      else if (!bai && diem > TRT.CF.bai.nhanNg / 2 && window.NHQ && NHQ.tuVi) { dung(best); dem('thinh_giao'); try { NHQ.tuVi(p, 'tu_luyen', (() => { let i = 0; return () => rb('buoi', p.id, i++); })()); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } }
      else dem('tu_choi');
    }
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); try { H.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
