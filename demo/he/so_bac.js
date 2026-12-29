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

const CF = { giam: 0.5 /* kho đầy thì giá thu giảm tới ngần này */, mua: 0.8 /* thị trường thu của người bán: 0,8 giá sỉ (200 §11) */, von: 8000 /* vốn đầu của quỹ (200 §11) */, giu: 1 /* mua hàng, trả việc chỉ tiêu phần trên ngần này tháng chi, để lương người trong môn vẫn đủ */, du: 3 /* ngân khố đủ ngần này tháng chi thì bảng việc đủ suất, đủ thù lao */, suatMin: 0.25, traMin: 0.6 };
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
  const q = QT.chu(n).length ? 0 : Math.min(con, Math.max(0, Math.floor(S.quyTT))); S.quyTT -= q; con -= q;   // quỹ chỉ trả ở nơi không chủ
  const tra = Math.round(v) - con; if (tra < Math.round(v)) dem('thieu'); dem('tra', tra); return tra;
};
QT.coBan = n => { gom(); return (QT.chu(n).length ? tongDu(n) : S.quyTT) >= 1; };
// ---- bán hàng: nơi đủ tiền thì nơi mua; không thì người bán bán thẳng cho thị trường, hàng vào kho chung ----
// thị trường biết mức cần (201 §5): kho món đó đầy trần thì không mua; càng đầy giá thu càng thấp
QT.donGia = id => {
  const t = KC.tran(id), ton = (S.chung || {})[id] || 0; if (!(ton < t)) return 0;
  return CF.mua * (window.KTL ? KTL.si(id) : GV.goc(id)) * (1 - CF.giam * ton / t);
};
QT.cho = (id, so, g) => {   // QT.daBan: số món thật sự được mua
  QT.daBan = 0; gom(); if (!window.KC || !KC.vaoDuoc(id) || !(so > 0)) return 0;
  const gia = QT.donGia(id), m = Math.floor(Math.min(so, KC.tran(id) - ((S.chung || {})[id] || 0)) * 20 + 1e-6) / 20;   // chỗ còn lại tính tới từng món
  if (!(gia > 0) || !(m > 0)) { dem('cho_day', so); return 0; }
  const v = Math.min(Math.round(g * m / so), Math.floor(gia * m)); if (!(v >= 1) || S.quyTT < v) return 0;
  S.quyTT -= v; KC.vao(id, m); QT.daBan = m; dem('cho_mua', m); dem('cho_bac', v); return v;
};
QT.ban = (n, id, so, g, p) => {
  QT.daBan = 0; g = Math.round(g); if (!(g > 0)) return 0;
  const mx = window.CHD ? CHD.max(n, id) : 0;
  if (mx > 0 && (((S.kho || {})[n] || {})[id] || 0) + so <= mx && QT.coViec(n, g)) { QT.tra(n, g); CHD.nhap(n, id, so, p); QT.daBan = so; return g; }
  if (window.CHD && !(mx > 0) && CHD.mua(n, id, so, g, p)) { QT.daBan = so; return g; }   // nơi không bày được: một thế lực mua vào kho, trả đúng một lần
  return QT.cho(id, so, g);
};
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
  S.bac -= duoc;
  if (QT.coViec(S.node, duoc)) { S.bac += QT.tra(S.node, duoc); return r; }
  let tong = 0, giu = 0;
  for (const t in tui) {
    const so = tui[t] - (S.tui[t] || 0); if (!(so > 0)) continue;
    const id = GV.idTheoTen(t), v = id ? QT.cho(id, so, (window.KTE ? KTE.thuMua(t) : 0) * so) : 0;
    const con = so - (v ? QT.daBan : 0); tong += v;
    if (con > 0) { S.tui[t] = (S.tui[t] || 0) + con; giu += con; }
  }
  S.bac += tong;
  log(tong ? LOI.t('qt.cho', { bac: tong }) : LOI.t('qt.day'), tong && !giu ? 'm' : 'b');
  return tong;
}; }
// món lẻ: bán theo giá từng món, nơi đó trả được thì mới bán
if (window.SH && SH.ban && window.LO) { const b0 = SH.ban; SH.ban = function () {
  let v = 0, so = 0;
  for (const t in S.le || {}) { const g = LO.tron((window.KTE ? KTE.thuMua(t) : 0) / LO.so(t) * S.le[t]); if (!(g > 0) || !QT.coViec(S.node, g)) continue; const tra = Math.min(g, QT.tra(S.node, Math.ceil(g))); if (!(tra > 0)) continue; v = LO.tron(v + tra);   /* người chơi nhận đúng tới đồng, ngân khố trả tròn lên */ so += S.le[t]; delete S.le[t]; }
  SH._le = v > 0; let r; try { r = b0.apply(this, arguments); } finally { SH._le = false; }
  if (v) { S.bac = LO.tron(S.bac + v); log(`Bán ${so} món lẻ: +${LO.tien(v)}.`, 'g'); }
  return (r || 0) + v;
}; }
const t0 = TH.npcThang; TH.npcThang = function () { gom(); QT.thua(); return t0.apply(this, arguments); };
})();
