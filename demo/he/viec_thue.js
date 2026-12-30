/* THUE — việc thuê có tên theo nơi, có suất (2026-12-23, người dùng: bỏ việc vặt chung, chỉ nhận việc thật).
   - Dữ liệu: the_gioi/du_lieu/viec_thue.json → DATA_HE.viec_thue. Chữ: khoá thue.* (loi.js).
   - Mỗi nơi mỗi việc có số suất một tháng, ghi ở S.thue.da; đầu tháng NPC đang túng hoặc thất nghiệp tự cân nhắc nhận trước (kiem_bac.js), còn lại tới người chơi.
   - Người chơi mỗi tháng nhận một việc (kể cả việc trông vườn, làm hầu ở nhà NPC), tốn tinh_luc phần tinh lực. Hết suất thì còn khuân vác (cuu): đủ tiền cơm.
   - Tiền công nhật của NPC có việc (NHQ 'lam_viec') × CF.npc, để cùng thang với người chơi. Nạp sau hd_co.js, trước kiem_bac.js. Tắt: ?thue=0. Số TẠM. */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.viec_thue;
  if (typeof S === 'undefined' || typeof DD_ACT === 'undefined' || !D || !window.TH || !window.LOI || /[?&]thue=0(&|$)/.test(location.search)) return;
  const THUE = window.THUE = { dem: {}, CF: { npc: 0.45 /* đo lại 48 tháng: đói 0 → 7 lượt, nấc TB 6,30 → 5,80, bạc giữa 424 → 294; chỉnh ở bước 2.1 */, npcHai: 0.45, npcSan: 0.7 /* × thước lương: một chuyến hái / săn đem bán (trước 0,8 / 1,2) */, hc: 1, ch: 3 } }, CF = THUE.CF;
  const DS = D.viec.map(j => Object.assign({ re: new RegExp(j.noi) }, j)), CUU = DS.find(j => j.cuu);
  const so = () => (S.thue && S.thue.t === TH.idx() ? S.thue : (S.thue = { t: TH.idx(), da: {}, ng: 0 }));
  const dem = k => { THUE.dem[k] = (THUE.dem[k] || 0) + 1; };
  const NHO = {}, noi = n => { const D0 = ((DATA.dia_diem || {})[n] || {}).dia_diem || [], c = NHO[n]; if (c && c.sl === D0.length) return c.ds; const ds = D0.filter(d => !(window.SH && SH.laLoNha && SH.laLoNha(d))).flatMap(d => DS.filter(j => ddRe(d, j.re) && (!j.co || (window.CO && CO.dia(n)[j.co]))).map(j => ({ d, j }))); NHO[n] = { sl: D0.length, ds }; return ds; };   // trong ván có thể mọc thêm địa điểm: đổi số địa điểm thì tính lại
  const khoa = (n, d, j) => n + '|' + d.id + '|' + j.id;
  THUE.con = (n, d, j) => (j.suat ? (window.ND ? ND.suat(n, d.id, j.suat) : j.suat) - (so().da[khoa(n, d, j)] || 0) : Infinity);
  THUE.ds = n => noi(n).map(x => Object.assign({ con: THUE.con(n, x.d, x.j) }, x));
  THUE.ten = j => LOI.t('thue.' + j.id + '.ten');
  const nhan = (n, x) => { const k = khoa(n, x.d, x.j); if (x.j.suat) so().da[k] = (so().da[k] || 0) + 1; dem(x.j.id); };

  // ---- NPC ----
  const totNpc = p => THUE.ds(p.node).filter(x => x.con > 0 && !x.j.cuu).sort((a, b) => b.j.cong - a.j.cong)[0] || null;
  // khuân vác: đủ tiền cơm rẻ nhất, kể cả lúc lương thực đắt lên
  THUE.congCuu = ai => Math.max(CUU.cong, ai && window.SK && SK.gia ? SK.gia(ai, 0) : 0);
  THUE.conNpc = p => !!totNpc(p);
  const heCong = p => (window.GC && GC.heCong ? GC.heCong(p.nac) : 1), congJ = (p, j) => Math.round(j.cong * heCong(p));
  THUE.congNpc = p => { const x = totNpc(p); return x ? congJ(p, x.j) : THUE.congCuu(p); };
  THUE.npc = p => { const x = totNpc(p); if (x) nhan(p.node, x); else dem('cuu'); p.bac = (p.bac || 0) + (x ? congJ(p, x.j) : THUE.congCuu(p)); return x; };
  if (window.VIEC) { VIEC.CF.thuHai = CF.npcHai; VIEC.CF.thuSan = CF.npcSan; }
  if (window.NHQ) { const ap0 = NHQ.ap; NHQ.ap = function (p, a) { const b = p.bac || 0, r = ap0.apply(this, arguments); if (a === 'lam_viec' && CF.npc !== 1 && p.bac > b) p.bac = b + Math.round((p.bac - b) * CF.npc * heCong(p)); return r; }; }

  // ---- người chơi ----
  const cong = j => Math.round((j.cuu ? THUE.congCuu(S) : j.cong * heCong(S)) * (window.CY ? CY.luong() : 1));
  THUE.daLam = () => !!so().ng || !!(S.lamThue && S.lamThue.th === TH.idx());
  // việc nhận được ở nơi d: việc còn suất trả cao nhất → khuân vác → việc đã hết suất (nút khoá, nói lý do)
  THUE.o = d => { const L = noi(S.node).filter(x => x.d.id === d.id).map(x => Object.assign({ con: THUE.con(S.node, x.d, x.j) }, x)).sort((a, b) => b.j.cong - a.j.cong); return L.find(x => x.con > 0) || L[0] || null; };
  THUE.tot = () => { if (THUE.daLam()) return null; const x = THUE.ds(S.node).filter(x => x.con > 0 && (typeof ddMo !== 'function' || ddMo(x.d))).sort((a, b) => b.j.cong - a.j.cong)[0]; return x ? Object.assign({ bac: cong(x.j) }, x) : null; };
  const a = DD_ACT.find(a => a.k === 'viec'); if (!a) return;
  a.ok = d => !!d && noi(S.node).some(x => x.d.id === d.id);
  a.label = d => { const x = THUE.o(d); return LOI.t('thue.nut', { viec: THUE.ten(x.j).toLowerCase(), bac: cong(x.j) }); };
  a.tip = LOI.t('thue.tip'); a.cd = false;
  Object.defineProperty(a, 'gio', { get: () => mx('tam_luc') * D.tinh_luc / Math.max(1e-6, TH.chi(1)) * TH.heGiam(), configurable: true });
  a.run = d => {
    const x = THUE.o(d); if (!x || THUE.daLam() || !(x.con > 0)) { log(LOI.t(THUE.daLam() ? 'thue.khoa.da_lam' : 'thue.khoa.het_suat') + '.', 'b'); return; }
    const v = cong(x.j), k = ddTL(d); so().ng = 1; nhan(S.node, x); S.bac += v; let kem = '';
    if (k) { const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }, ch = S.thanh_vien[k]; q.hc += CF.hc; if (ch) S.ch[k] = (S.ch[k] || 0) + CF.ch; kem = ' ' + LOI.t(ch ? 'thue.kem_cong_hien' : 'thue.kem_hao_cam', { the_luc: FACT(k), ch: CF.ch }); }
    log(LOI.t('thue.xong', { viec: THUE.ten(x.j).toLowerCase(), bac: v }) + kem, 'g');
  };
  const off0 = TH.off; TH.off = (b, cur) => { if (b.k === 'viec' && cur) { if (THUE.daLam()) return LOI.t('thue.khoa.da_lam'); const x = THUE.o(cur); if (x && !(x.con > 0)) return LOI.t('thue.khoa.het_suat'); } return off0(b, cur); };
})();
