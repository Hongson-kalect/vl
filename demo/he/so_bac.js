/* QT — sổ bạc: quỹ thị trường, ai trả ai (the_gioi/200 §11; bước T4). Nạp sau nv_canh.js. Tắt: ?qt=0.
   - Mua hàng, đan ở một nơi → ngân khố thế lực giữ nơi (môn bảo kê, không có thì triều đình; không chủ thì quỹ).
   - Bán hàng cho điểm bán → ngân khố trả, thiếu thì quỹ bù; cả hai cạn thì không mua. Không sinh bạc.
   - Bảng việc trả bằng ngân khố (môn trước, triều đình bù); ngân khố mỏng thì bớt việc, bớt thù lao.
   - Phí, tiền phạt lẻ (GV.chim) mỗi tháng gom vào quỹ. Bạc người chết về ngân khố.
   Chưa đổi: công đi làm, bí tịch, ăn uống, rèn sắt. Số TẠM (CF). */
(function () {
'use strict';
if (typeof NPCS === 'undefined' || !window.STL || !window.SHU || !window.GV || !window.TH) return;
if (/[?&]qt=0/.test(location.search)) return;

const CF = { von: 8000 /* vốn đầu của quỹ (200 §11) */, giu: 1 /* mua hàng, trả việc chỉ tiêu phần trên ngần này tháng chi, để lương người trong môn vẫn đủ */, du: 3 /* ngân khố đủ ngần này tháng chi thì bảng việc đủ suất, đủ thù lao */, suatMin: 0.25, traMin: 0.6 };
const QT = window.QT = { CF, dem: {} };
const dem = (k, n) => { QT.dem[k] = (QT.dem[k] || 0) + (n || 1); };
const gom = () => {
  if (S.quyTT == null) { S.quyTT = GV.chim + CF.von; S.quyMoc = GV.chim; return; }
  if (GV.chim > S.quyMoc) S.quyTT += GV.chim - S.quyMoc;
  S.quyMoc = GV.chim;
};
QT.gom = gom;
QT.chu = n => [SHU.chi(n), SHU.hc(n)].filter((k, i, a) => k && a.indexOf(k) === i);
const du = k => { const s = STL.so(k); return Math.max(0, Math.floor(s.bac - CF.giu * (s.m || 0))); };
const tong = n => QT.chu(n).reduce((a, k) => a + STL.so(k).bac, 0), tongDu = n => QT.chu(n).reduce((a, k) => a + du(k), 0);

QT.du = du;
QT.thu = (n, v) => { if (!(v > 0)) return; const k = QT.chu(n)[0]; if (k) STL.thu(k, v); else { gom(); S.quyTT += Math.round(v); } dem('thu', v); };
// trả tiền mua hàng: ngân khố trước, quỹ sau; trả về số thật trả được
QT.tra = (n, v) => {
  gom(); let con = Math.round(v); if (!(con > 0)) return 0;
  for (const k of QT.chu(n)) con -= STL.lay(k, Math.min(con, du(k)));
  const q = Math.min(con, Math.max(0, Math.floor(S.quyTT))); S.quyTT -= q; con -= q;
  const tra = Math.round(v) - con; if (tra < Math.round(v)) dem('thieu'); dem('tra', tra); return tra;
};
QT.coBan = n => { gom(); return tongDu(n) + S.quyTT >= 1; };
// ---- bảng việc ----
QT.coViec = (n, v) => { gom(); return (QT.chu(n).length ? tongDu(n) : S.quyTT) >= v; };
QT.traViec = (n, v) => {
  if (!QT.chu(n).length) return QT.tra(n, v);
  let con = Math.round(v); for (const k of QT.chu(n)) con -= STL.lay(k, Math.min(con, du(k)));
  dem('viec', Math.round(v) - con); return Math.round(v) - con;
};
QT.muc = n => { const ds = QT.chu(n); if (!ds.length) return 1; const m = ds.reduce((a, k) => a + (STL.so(k).m || 0), 0); return m > 0 ? Math.max(0, Math.min(1, tong(n) / (CF.du * m))) : 1; };
QT.heSuat = n => Math.max(CF.suatMin, QT.muc(n));
QT.heTra = n => CF.traMin + (1 - CF.traMin) * QT.muc(n);
// ---- người chết ----
QT.thua = () => {
  for (const p of NPCS) { if (!(p.chet || p.dead) || !(p.bac > 0)) continue; const v = Math.round(p.bac); p.bac = 0; if (p.k) STL.thu(p.k, v); else QT.thu(p.node, v); dem('thua', v); }
};
// người chơi bán ở cửa hàng: nơi mua trả được tới đâu thì nhận tới đó
if (window.SH && SH.ban) { const b0 = SH.ban; SH.ban = function () {
  const bac = S.bac, tui = Object.assign({}, S.tui), r = b0.apply(this, arguments), duoc = S.bac - bac;
  if (!(duoc > 0)) return r;
  const tra = QT.tra(S.node, duoc); S.bac -= duoc - tra;
  if (!tra) { Object.assign(S.tui, tui); log(LOI.t('qt.het'), 'b'); return 0; }
  if (tra < duoc) log(LOI.t('qt.thieu', { bac: tra }), 'b');
  return tra;
}; }
const t0 = TH.npcThang; TH.npcThang = function () { gom(); QT.thua(); return t0.apply(this, arguments); };
})();
