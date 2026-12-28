/* KC — kho chung (the_gioi/200, bước T1, 2026-12-28): một kho cho cả game, chia về kệ (S.kho) theo cầu. Giá và bạc giữ như cũ.
   - Vào: hàng quá trần kệ, hàng dải cao nơi chưa đủ bậc bày, hàng người bán mà chợ không nhận. Kỳ trân không vào.
   - Ra: đầu tháng, nơi thiếu lấy hàng thừa trong vùng trước, còn thiếu xin kho chung, thiếu thì chia theo tỉ lệ cầu.
   - Cầu một nơi = trung bình 3 tháng của số đã bán khỏi kệ + số người kẹt bình cảnh muốn mua mà kệ không có.
   - Vùng = đất của một thế lực (nơi không chủ theo vùng kề), ghi nhớ, tính lại khi đất đổi chủ.
   - Bậc nơi = đại cảnh giới mà ít nhất sáu võ giả ở đó đạt: quyết định kệ bày được tới dải nào (thay cửa dải 2 / thành dải 3).
   Trạng thái: S.chung {mã: số}, S.kc {cau, muon, ke, bac}. Nạp ngay sau cho_dai.js. Tắt: ?kc=0. Số TẠM (CF). */
(function () {
'use strict';
if (typeof S === 'undefined' || !window.GV || !window.CHD || !window.NHO || !window.TH || /[?&]kc=0(&|$)/.test(location.search)) return;
const CF = { bat: true, tranMin: 6 /* mỗi món kho giữ ít nhất ngần này */, tranThang: 6 /* trần = ngần này tháng cầu */, giuTaiCho: 3 /* nơi không cần thì giữ lại ngần này trước khi cho vùng mượn */,
  bacNguoi: 6 /* bậc nơi: cần ít nhất ngần này võ giả đạt đại cảnh giới ấy */, caoKe: 1 /* trần kệ mỗi món dải 3 trở lên (đo 2026-12-28: 6 người, 1 món giữ kệ gần mức trước khi có kho chung) */ };
const KC = window.KC = { CF, dem: {} };
const NL = TN.nl, IDS = Object.keys(NL).sort(), dem = (k, n) => { KC.dem[k] = (KC.dem[k] || 0) + (n || 1); };
const chung = () => S.chung || (S.chung = {}), so = () => S.kc || (S.kc = { cau: {}, muon: {}, ke: {}, bac: {} }), kho = () => S.kho || (S.kho = {});
KC.so = so;
const vaoDuoc = id => NL[id] && NL[id].h !== 'ky_tran';
KC.vao = (id, n) => { if (!vaoDuoc(id) || !(n > 0)) return; const c = chung(); c[id] = (c[id] || 0) + n; dem('vao', n); };
// ---- vùng ----
let nho = null, khoaNho = null;
const coChu = () => Object.keys(NODE).filter(n => NODE[n].tier !== 'VY' && Object.keys(ADJ[n] || {}).length).sort();
KC.vung = n => {
  const khoa = JSON.stringify((S.tgx && S.tgx.chi) || {}) + '|' + DATA.ban_do.nut.length;
  if (khoa !== khoaNho) {
    khoaNho = khoa; nho = {}; const chu = x => (window.SHU && SHU.chi(x)) || null;
    let hang = coChu().filter(x => chu(x)); hang.forEach(x => { nho[x] = chu(x); });
    while (hang.length) { const sau = []; hang.forEach(x => Object.keys(ADJ[x] || {}).sort().forEach(k => { if (nho[k] == null && NODE[k]) { nho[k] = nho[x]; sau.push(k); } })); hang = sau; }   // nơi không chủ: theo vùng kề gần nhất
  }
  return nho[n] || n;
};
// ---- bậc nơi ----
KC.bac = n => so().bac[n] || 0;
KC.tinhBac = () => {
  const ds = {}, b = {}; NPCS.forEach(p => { if (p.vo || p.chet || p.dead) return; (ds[p.node] || (ds[p.node] = [])).push(GC_dai(p.nac)); });
  for (const n in ds) { const d = ds[n].sort((x, y) => y - x)[CF.bacNguoi - 1]; if (d) b[n] = d; }
  so().bac = b;
};
const GC_dai = nac => Math.max(1, Math.min(5, KN.daiNac(nac) || 1));
const tran0 = CHD.tran, max0 = CHD.max;
CHD.tran = n => Math.max(tran0(n), KC.bac(n));
CHD.max = (n, id) => {
  const x = NL[id] || {}, d = x.d || 1;
  if (!CHD.CF.bat || d <= CHD.CF.tran) return max0(n, id);
  if (x.h === 'ky_tran' || d > CHD.tran(n)) return 0;
  return CF.caoKe;
};
// ---- chia ----
KC.tran = id => { let c = 0; const cau = so().cau; for (const n in cau) c += cau[n][id] || 0; return Math.max(CF.tranMin, Math.ceil(c * CF.tranThang)); };
// số đã bán khỏi kệ từ lần chia trước: gọi trước khi sinh hàng tháng này
const demBan = () => {
  const s = so(), K = kho(), moi = {};
  const noi = new Set(Object.keys(s.cau).concat(Object.keys(s.ke), Object.keys(s.muon)));
  [...noi].sort().forEach(n => {
    const mon = new Set(Object.keys(s.cau[n] || {}).concat(Object.keys(s.ke[n] || {}), Object.keys(s.muon[n] || {})));
    mon.forEach(id => {
      const ban = Math.max(0, ((s.ke[n] || {})[id] || 0) - ((K[n] || {})[id] || 0)), muon = (s.muon[n] || {})[id] || 0;
      const c = (2 * ((s.cau[n] || {})[id] || 0) + ban + muon) / 3;
      if (c > 0.05) (moi[n] || (moi[n] = {}))[id] = Math.round(c * 100) / 100;
    });
  });
  s.cau = moi; s.muon = {};
};
// người kẹt bình cảnh muốn món rẻ nhất dùng được mà kệ nơi mình không có
const demMuon = () => {
  if (!window.BNH) return; const s = so(), c = chung(), K = kho();
  for (const p of NPCS) {
    if (p.vo || p.chet || p.dead) continue; const th = BNH.thieuNpc(p); if (!th.length) continue;
    let id = null, g = Infinity, co = false;
    for (const k of IDS) {
      if (!vaoDuoc(k) || !(BNH.diem(k, p.nac + 1, th) > 0) || !CHD.max(p.node, k)) continue;
      if ((K[p.node] || {})[k] > 0) { co = true; break; }
      if (c[k] > 0 && GV.goc(k) < g) { g = GV.goc(k); id = k; }
    }
    if (!co && id) { const o = s.muon[p.node] || (s.muon[p.node] = {}); o[id] = (o[id] || 0) + 1; }
  }
};
const lay = (n, id, v) => { const o = kho()[n] || (kho()[n] = {}); o[id] = (o[id] || 0) + v; };
KC.chia = () => {
  demMuon();
  const s = so(), K = kho(), c = chung(), can = {};   // can[mã] = [[nơi, số thiếu]]
  const muc = (n, id) => { const v = ((s.cau[n] || {})[id] || 0) + ((s.muon[n] || {})[id] || 0); return v > 0.05 ? Math.min(CHD.max(n, id), Math.ceil(v) + 1) : 0; };
  const noi = [...new Set(Object.keys(s.cau).concat(Object.keys(s.muon)))].sort();
  noi.forEach(n => { new Set(Object.keys(s.cau[n] || {}).concat(Object.keys(s.muon[n] || {}))).forEach(id => { const t = muc(n, id) - ((K[n] || {})[id] || 0); if (t > 0) (can[id] || (can[id] = [])).push([n, t]); }); });
  const moiNoi = Object.keys(K).sort();
  Object.keys(can).sort().forEach(id => {
    const ds = can[id];
    // hàng thừa trong cùng vùng trước
    ds.forEach(x => {
      const v = KC.vung(x[0]);
      for (const m of moiNoi) {
        if (!x[1]) break; if (m === x[0] || KC.vung(m) !== v) continue;
        const du = Math.min(x[1], ((K[m] || {})[id] || 0) - Math.max(CF.giuTaiCho, muc(m, id)));
        if (du > 0) { K[m][id] -= du; lay(x[0], id, du); x[1] -= du; dem('trong_vung', du); }
      }
    });
    // rồi xin kho chung, thiếu thì chia theo tỉ lệ
    const tong = ds.reduce((a, x) => a + x[1], 0), co = Math.min(c[id] || 0, tong); if (!(co > 0)) return;
    let con = co; const phan = ds.map(x => { const v = Math.floor(co * x[1] / tong); con -= v; return v; });
    for (let i = 0; con > 0 && i < ds.length; i++) if (phan[i] < ds[i][1]) { phan[i]++; con--; }
    ds.forEach((x, i) => { if (phan[i]) lay(x[0], id, phan[i]); });
    c[id] -= co - con; dem('chia', co - con);
  });
  // trần kho, rồi ghi lại kệ để tháng sau đếm số bán
  Object.keys(c).forEach(id => { const t = KC.tran(id); if (c[id] > t) { dem('hong', c[id] - t); c[id] = t; } if (!c[id]) delete c[id]; });
  s.ke = {}; for (const n in K) { for (const id in K[n]) if (!K[n][id]) delete K[n][id]; if (Object.keys(K[n]).length) s.ke[n] = Object.assign({}, K[n]); }
};
const sinh0 = GV.sinhThang;
GV.sinhThang = () => { demBan(); KC.tinhBac(); sinh0(); KC.chia(); };
})();
