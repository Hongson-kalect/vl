/* THS — sự kiện viết sẵn đọc tình hình nơi và thế lực (the_gioi/154 §9 câu 1, bước 3.4c). Nạp sau thien_tai.js. Dữ liệu: the_gioi/du_lieu/su_kien_tinh_hinh.json. Tắt: ?ths=0. Mọi số TẠM (CF).
   - Hợp tình hình thì dễ gặp hơn (× CF.hop). Trái hẳn thì không ra; nhóm mềm (một lần, đặc biệt, đỉnh cao, viết tay, chuỗi) chỉ khó gặp hơn (× CF.mem). Còn lại như cũ.
   - Làm xong thì ghi vào thế giới: an ninh nơi đó, đoàn kết thế lực, quan hệ hai thế lực, cứu trợ, bớt thú. Dấu theo cách người chơi xử (hảo cảm trừ thù với thế lực của sự kiện); bỏ dở thì không ghi gì.
   - NPC theo đuổi cơ duyên một lần (co_duyen.js) cũng nhân THS.he. */
(function () {
  'use strict';
  const D = window.DATA_HE && DATA_HE.su_kien_tinh_hinh;
  if (!D || !window.CO || !CO.dich || typeof TOAN === 'undefined' || /[?&]ths=0(&|$)/.test(location.search)) return;
  const CF = { hop: 2.5, mem: 0.4, vung: 90, khung: 40, dong: 0.9, vang: 0.15, nhe: 35 };   // vung: đoàn kết từ đây là vững; khung: dưới đây là khủng hoảng; dong, vang: độ đầy của đàn thú; nhe: thanh thuế
  const THS = window.THS = { CF, D, dem: {} }, dem = k => { THS.dem[k] = (THS.dem[k] || 0) + 1; }, MEM = new Set(['dac_biet', 'dinh_cao', 'viet_tay']);

  // ---------- cờ của thế lực, thú, thuế ----------
  const s = k => (k && S.tgx && S.tgx.tl && S.tgx.tl[k]) || null, sk = (k, mau) => !!(k && window.SKT && SKT.song().some(e => e.mau === mau && e.chu === 'tl:' + k && e.pha !== 'chuan_bi'));
  const TL = (t, f) => CO.nguon(t, (x, c) => !!c.tl && !!f(c.tl, c.tl2));
  if (window.STL) { TL('tl_khung_hoang', k => { const x = s(k); return x && (x.am > 0 || x.dk < CF.khung); }); TL('tl_thieu_tien', k => { const x = s(k); return x && x.am > 0; }); TL('tl_vung', k => { const x = s(k); return x && !(x.am > 0) && x.dk >= CF.vung && !sk(k, 'BD-03'); }); }
  if (window.SKT) { TL('tl_noi_loan', k => sk(k, 'BD-03')); TL('tl_co_tang', k => SKT.song().some(e => e.mau === 'BD-02' && e.chu === 'tl:' + k && e.pha !== 'ke_vi')); TL('tl_tranh_ghe', k => !!((S.sktg || {}).mat || {})[k]); }
  if (window.TLQ) { TL('tl_thu', (a, b) => b && TLQ.diem(a, b) <= -1); TL('tl_than', (a, b) => b && TLQ.diem(a, b) >= 1); }
  if (window.OT && window.DSAN && DSAN.day) { CO.nguon('thu_dong', (x, c) => !!S.yt && DSAN.day(c.nut) >= CF.dong); CO.nguon('thu_vang', (x, c) => !!S.yt && DSAN.day(c.nut) < CF.vang); }   // chưa có S.yt (chưa qua tháng nào) thì chưa kết luận: DSAN.day sẽ gieo đàn, mà cờ chỉ được đọc
  if (window.CSN) CO.nguon('thue_nhe', (x, c) => CSN.co(c.nut) && CSN.v(c.nut, 'thue') <= CF.nhe);

  // ---------- luật ----------
  const GOC = new Set(['yen', 'bat_on', 'hon_loan', 'giau', 'ngheo', 'doi_kem']), coNguon = t => { const k = CO.khoa(t); return !!CO._them[k] || GOC.has(k) || ['dia_ly', 'mua', 'nguoi'].includes(CO.TU[k][0]); };
  THS.luat = e => D.lap[e.id] || D.chuoi[e.id] || D.kieu[e.kieu] || null;
  THS.mem = e => e.loai === 'khong_lap_lai' || MEM.has(e.nhom);
  const ctx = (e, n) => ({ nut: n || S.node, tl: e.the_luc || null, tl2: e.the_luc_phu || null });
  THS.xet = (e, n) => {   // 1 hợp, −1 trái, 0 như cũ
    const L = THS.luat(e); if (!L) return 0; const c = ctx(e, n);
    if (L.trai) { const b = CO.dich(L.trai), thu = gt => b.f(t => (coNguon(t) ? CO.co(t, c) : gt)); if (thu(false) && thu(true)) return -1; }   // cờ không có hệ sinh ra: chỉ tính là trái khi cờ đó đúng hay sai đều trái
    return L.hop && CO.xet(L.hop, c) ? 1 : 0;
  };
  THS.he = (e, n) => { const x = THS.xet(e, n); return x > 0 ? CF.hop : x < 0 ? (THS.mem(e) ? CF.mem : 0) : 1; };   // demo.js thuTrigger, co_duyen.js CD.thu
  const e0 = window.eligible; window.eligible = eligible = function (ev) { return e0.apply(this, arguments) && (THS.mem(ev) || THS.xet(ev) >= 0); };

  // ---------- hậu quả ----------
  const b0 = window.battle; window.battle = battle = function () { const d = S.dang, r = b0.apply(this, arguments); if (d && r && r.win) d.thangTran = 1; return r; };
  THS.ghi = (e, n, v, thang) => {
    const L = THS.luat(e), q = L && L.hq; if (!q) return false; const dau = q.khi === 'thang' ? (thang ? 1 : 0) : Math.sign(v); if (!dau) return false; const k = e.the_luc, x = s(k);
    if (q.an && S.tgx && S.tgx.nut && S.tgx.nut[n] && window.THI && THI.xao) THI.xao(n, -q.an * dau);
    if (q.dk && x) x.dk = Math.max(0, Math.min(100, x.dk + q.dk * dau));
    if (q.hoa && window.TLQ && k && e.the_luc_phu) TLQ.doi(k, e.the_luc_phu, q.hoa * dau);
    if (q.tai && dau > 0 && window.TAI) { const t = TAI.o(n); if (t) t.ng[n] = +((t.ng[n] || 0) + q.tai).toFixed(2); }
    if (q.thu && window.OT && window.DSAN && DSAN.haYt) { const l = DSAN.ytO(n).sort((a, b) => S.yt[n + '|' + b][0] - S.yt[n + '|' + a][0] || (a < b ? -1 : 1))[0]; if (l) { DSAN.haYt(n, l, q.thu); if (window.THO) THO.sauHa([S], n, l); } }
    dem('ghi_' + e.kieu); if (window.CO) CO.quen(); return true;
  };
  const f0 = window.finish; window.finish = finish = function (ok) {
    const d = S.dang, e = d && evCua(d), n = S.node, r = f0.apply(this, arguments);
    if (ok && e) try { THS.ghi(e, n, (d.qh_gan || []).reduce((a, [k, h, t]) => a + (k === e.the_luc ? h - t : 0), 0), d.thangTran); } catch (x) { if (window.BOT_LOI) BOT_LOI(x); else console.error(x); }
    return r;
  };
})();
