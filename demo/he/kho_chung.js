/* KC — kho chung (the_gioi/200, bước T1 + T2, 2026-12-29): một kho cho cả game, chia về kệ (S.kho) theo cầu; giá theo vùng mỗi tháng. Bạc giữ như cũ.
   - Giá = giá gốc × ((3 tháng cầu + mức thường) ÷ (kệ cả vùng + 1))^0,6, kẹp 0,5–4, mỗi tháng đi nửa đường; đường tắc cộng phí chở.
   - Độ thông đường (0,2–1) mỗi nơi: xa thành trấn lớn, thổ phỉ quanh đó, thành loạn. Kho chung chỉ tới được phần thông. (Game chưa có chiến tranh, phong toả đường.)
   - Người buôn: thương nhân chở hàng từ kệ nơi mình sang nơi đắt hơn, tự cân nhắc lãi và nguy (CN kc_buon).
   - Vào: hàng quá trần kệ, hàng dải cao nơi chưa đủ bậc bày, hàng người bán mà chợ không nhận. Kỳ trân không vào.
   - Ra: đầu tháng, nơi thiếu lấy hàng thừa trong vùng trước, còn thiếu xin kho chung, thiếu thì chia theo tỉ lệ cầu.
   - Cầu một nơi = trung bình 3 tháng của số đã bán khỏi kệ + số người kẹt bình cảnh muốn mua mà kệ không có.
   - Vùng = đất của một thế lực (nơi không chủ theo vùng kề), ghi nhớ, tính lại khi đất đổi chủ.
   - Bậc nơi = đại cảnh giới mà ít nhất sáu võ giả ở đó đạt: quyết định kệ bày được tới dải nào (thay cửa dải 2 / thành dải 3).
   Trạng thái: S.chung {mã: số}, S.kc {cau, muon, ke, bac, gia, thong}. Nạp ngay sau cho_dai.js. Tắt: ?kc=0. Số TẠM (CF). */
(function () {
'use strict';
if (typeof S === 'undefined' || !window.GV || !window.CHD || !window.NHO || !window.TH || /[?&]kc=0(&|$)/.test(location.search)) return;
const CF = { bat: true, danGiai: [0.4, 0.25, 0.12, 0.05, 0] /* dân lo ngần này phần cầu theo giai */, danPham: { pho_thong: 1, it_gap: 0.4, hiem: 0, ky_tran: 0 }, quen: 0.9, tranE: 2 /* món không ai cần */, tranMin: 3 /* món có người cần: giữ ít nhất ngần này */, tranThang: 6 /* trần = ngần này tháng cầu */, giuTaiCho: 3 /* nơi không cần thì giữ lại ngần này trước khi cho vùng mượn */,
  bacNguoi: 6 /* bậc nơi: cần ít nhất ngần này võ giả đạt đại cảnh giới ấy */, caoKe: 1 /* trần kệ mỗi món dải 3 trở lên (đo 2026-12-28: 6 người, 1 món giữ kệ gần mức trước khi có kho chung) */,
  mu: 0.6, giaMin: 0.5, giaMax: 4, phiCho: 0.5 /* giá thêm khi đường tắc hẳn */,
  thongMin: 0.2, xaMoi: 0.05 /* mỗi bước đường xa thành trấn lớn */, phi: 7 /* thổ phỉ quanh đó từ ngần này (đo 2026-12-29: khoảng một phần năm số nơi) */, thongPhi: 0.5, thongLoan: 0.4, thongOn: 0.7,
  chuyen: 3 /* món một chuyến buôn */, xaBuon: 3, giamBuon: 0.15 /* người buôn mua lô rẻ hơn giá lẻ chừng này */, banBuon: 0.95 /* và bán lại theo giá lẻ nơi đến */, cuop: 0.15 /* xác suất mất hàng khi qua nơi có thổ phỉ */, nguyCuop: 2 /* × lương tháng */ };
const KC = window.KC = { CF, dem: {} };
const NL = TN.nl, IDS = Object.keys(NL).sort(), dem = (k, n) => { KC.dem[k] = (KC.dem[k] || 0) + (n || 1); };
const chung = () => S.chung || (S.chung = {}), so = () => { const s = S.kc || (S.kc = {}); for (const k of ['cau', 'muon', 'ke', 'bac', 'gia', 'thong']) if (!s[k]) s[k] = {}; return s; }, kho = () => S.kho || (S.kho = {});
KC.so = so;
const vaoDuoc = id => NL[id] && NL[id].h !== 'ky_tran';
KC.vaoDuoc = vaoDuoc;
KC.vao = (id, n, node) => { if (!vaoDuoc(id) || !(n > 0)) return; if (window.KTL) KTL.ghiVao(id, n, node);   /* node: hàng dân làm ra (gia_vat); không có: người bán */ const c = chung(); c[id] = (c[id] || 0) + n; dem('vao', n); };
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
// ---- độ thông đường ----
const phiTac = p => /^(son_tac|hai_tac)$/.test(p.tp);
const coPhi = n => { const g = new Set([n].concat(Object.keys(ADJ[n] || {}))); let c = 0; for (const p of NPCS) if (!p.chet && !p.dead && phiTac(p) && g.has(p.node) && !((p.giam || 0) > S.ngay) && ++c >= CF.phi) return true; return false; };
const lon = n => /^(T1|T2)$/.test((NODE[n] || {}).tier);
KC.tinhThong = () => {
  const xa = {}; let hang = coChu().filter(lon), b = 0; hang.forEach(n => { xa[n] = 0; });
  while (hang.length) { const sau = []; b++; hang.forEach(x => Object.keys(ADJ[x] || {}).sort().forEach(k => { if (xa[k] == null && NODE[k]) { xa[k] = b; sau.push(k); } })); hang = sau; }
  const t = {};
  coChu().forEach(n => {
    const c = window.CO && CO.nut ? CO.nut(n) : {};
    let v = 1 - CF.xaMoi * (xa[n] || 0); if (coPhi(n)) v *= CF.thongPhi; v *= c.hon_loan ? CF.thongLoan : c.bat_on ? CF.thongOn : 1;
    t[n] = Math.round(Math.max(CF.thongMin, Math.min(1, v)) * 100) / 100;
  });
  so().thong = t;
};
KC.thong = n => { const v = so().thong[n]; return v == null ? 1 : v; };
// ---- giá theo vùng ----
const kepGia = x => Math.max(CF.giaMin, Math.min(CF.giaMax, x));
const heMoi = (cau, hang) => kepGia(Math.pow((3 * cau + GV.CF.khoRef + 1) / (hang + 1), CF.mu));
const trongVung = v => Object.keys(kho()).concat(Object.keys(so().cau), Object.keys(so().muon)).filter((n, i, a) => a.indexOf(n) === i && KC.vung(n) === v);
const cong = (ds, bang, id) => ds.reduce((a, n) => a + ((bang[n] || {})[id] || 0), 0);
KC.he = (n, id) => { const v = KC.vung(n), o = so().gia[v]; if (o && o[id] != null) return o[id]; const ds = trongVung(v); return heMoi(cong(ds, so().cau, id) + cong(ds, so().muon, id), cong(ds, kho(), id)); };
KC.tinhGia = () => {
  const s = so(), K = kho(), vung = {};
  Object.keys(K).concat(Object.keys(s.cau), Object.keys(s.muon)).sort().forEach(n => { const v = KC.vung(n); (vung[v] || (vung[v] = new Set())).add(n); });
  Object.keys(s.gia).forEach(v => { if (!vung[v]) vung[v] = new Set(); });
  const moi = {};
  Object.keys(vung).sort().forEach(v => {
    const ds = [...vung[v]], cu = s.gia[v] || {}, mon = new Set(Object.keys(cu));
    ds.forEach(n => [K[n], s.cau[n], s.muon[n]].forEach(o => Object.keys(o || {}).forEach(id => mon.add(id))));
    [...mon].sort().forEach(id => {
      const t = heMoi(cong(ds, s.cau, id) + cong(ds, s.muon, id), cong(ds, K, id)), x = cu[id] == null ? t : (cu[id] + t) / 2;
      (moi[v] || (moi[v] = {}))[id] = Math.round(x * 100) / 100;
    });
  });
  s.gia = moi;
};
GV.gia = (id, node) => { if (window.KTL) return KTL.gia(id, node); const g = GV.goc(id); if (!g) return 0; return Math.max(1, Math.round(g * KC.he(node, id) * (1 + CF.phiCho * (1 - KC.thong(node))) * (window.CSN ? CSN.heGia(node) : 1))); };
// ---- người buôn ----
const rk = (...a) => RNG.bam(['kc', TH.idx()].concat(a).join('|'));
KC.buon = () => {
  if (!window.CN || !CN.dangKyHD) return;
  if (!CN.hd.kc_buon) CN.dangKyHD('kc_buon', { loi: ['lay_duoc'], hai: ['viec_nguy'] });
  const s = so(), K = kho(), noiCan = [...new Set(Object.keys(s.cau).concat(Object.keys(s.muon)))].sort();
  for (const p of NPCS) {
    if (p.tp !== 'thuong_nhan' || p.vo || p.chet || p.dead || p.bt > 0 || (p.giam || 0) > S.ngay || p.chu != null || p.kbT === TH.idx()) continue;
    const tu = K[p.node]; if (!tu) continue;
    let best = null;
    for (const den of noiCan) {
      if (den === p.node || NHO.hop(p.node, den, CF.xaBuon + 1) > CF.xaBuon) continue;
      for (const id of Object.keys((s.cau[den] || {})).concat(Object.keys(s.muon[den] || {})).sort()) {
        const cau = Math.ceil(((s.cau[den] || {})[id] || 0) + ((s.muon[den] || {})[id] || 0)), sl = Math.min(tu[id] || 0, CF.chuyen, cau + 1 - ((K[den] || {})[id] || 0), CHD.max(den, id) - ((K[den] || {})[id] || 0));
        if (!(sl > 0)) continue; const gm = GV.gia(id, p.node) * (1 - CF.giamBuon), L1 = window.LO ? LO.so(NL[id].t) : 1;
        const so1 = Math.min(sl, Math.floor(Math.max(0, (p.bac || 0) - (window.GC ? GC.giu(p) : 0)) / gm * L1) / L1); if (!(so1 > 0)) continue;   // bỏ vốn của mình: đủ tiền tới đâu buôn tới đó
        const von = Math.round(gm * so1 * 100) / 100, ban = Math.round(GV.gia(id, den) * CF.banBuon * so1 * 100) / 100, lai = ban - von;
        if (lai > 0 && (!best || lai > best.lai)) best = { den, id, sl: so1, lai, von, ban };
      }
    }
    if (!best) continue;
    const phi = coPhi(best.den) || coPhi(p.node), L = CN.L(p);
    if (!(CN.xet(p, 'kc_buon', { g: Math.round(best.lai), nguy: L * CF.nguyCuop * (phi ? CF.cuop : 0.01) + best.von * (phi ? CF.cuop : 0.01), khoa: best.id }).diem > 0)) continue;
    if (window.QT && !QT.coViec(best.den, Math.round(best.ban))) continue;
    p.kbT = TH.idx(); tu[best.id] -= best.sl; if (!(tu[best.id] > 1e-6)) delete tu[best.id];
    p.bac = Math.round((p.bac - best.von) * 100) / 100; if (window.QT) QT.thu(p.node, best.von);
    if (phi && rk('cuop', p.id) < CF.cuop) { dem('buon_mat', best.sl); continue; }
    lay(best.den, best.id, best.sl); p.bac = Math.round(((p.bac || 0) + (window.QT ? QT.tra(best.den, best.ban) : best.ban)) * 100) / 100; dem('buon', best.sl); dem('buon_lai', Math.round(best.lai));
  }
};
// ---- chia ----
const cauTong = id => { const s = so(); let c = 0; for (const o of [s.cau, s.muon]) for (const n in o) c += o[n][id] || 0; return c; };
KC.tran = id => { const c = cauTong(id); return c < 0.05 ? CF.tranE : Math.max(CF.tranMin, Math.ceil(c * CF.tranThang)); };   // không ai cần thì gần như không giữ
// ---- dân làm theo cầu (201 §9): dân chỉ lo một phần nhu cầu, giai càng cao càng ít; phần còn lại để võ giả đi thu thập. Tắt: ?dc=0 ----
const theoCau = !/[?&]dc=0(&|$)/.test(location.search);
let CAP = null;   // sức làm tối đa mỗi tháng của dân cho từng món (tính từ điểm tài nguyên, không lưu)
KC.sucDan = id => {
  if (!CAP) { CAP = {}; const them = (i, x) => { const n = NL[i]; if (n) CAP[i] = (CAP[i] || 0) + x * (GV.CF.hiem[n.h] || 0); };
    TN.diem.forEach(d => (d.nl || []).forEach(([i, w]) => them(i, d.q * w * GV.CF.sinh)));
    (TN.dd || []).forEach(d => (d.nl || []).forEach(([i, w]) => them(i, (d.ns || 0.5) * w * GV.CF.diem * 3))); }
  return CAP[id] || 0;
};
// nhu cầu nhớ lâu: tăng ngay theo thực tế, giảm chậm (kẻo thiếu hàng → bán ít → dân làm ít → càng thiếu)
KC.tinhNhu = () => {
  const s = so(), nhu = s.nhu || (s.nhu = {});
  IDS.forEach(id => { const cap = KC.sucDan(id); if (!cap) return; const cu = nhu[id] == null ? cap : nhu[id]; nhu[id] = Math.round(Math.max(cauTong(id), cu * CF.quen) * 1000) / 1000; });
};
KC.phanDan = id => { const n = NL[id]; return n ? (CF.danGiai[n.d - 1] || 0) * (CF.danPham[n.h] || 0) : 0; };
KC.heDan = id => { if (!theoCau) return 1; const cap = KC.sucDan(id), v = (so().nhu || {})[id]; return !cap ? 0 : Math.min(1, KC.phanDan(id) * (v == null ? cap : v) / cap); };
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
    let con = co; let phan = ds.map(x => { const v = Math.floor(co * x[1] / tong); con -= v; return v; });
    for (let i = 0; con > 0 && i < ds.length; i++) if (phan[i] < ds[i][1]) { phan[i]++; con--; }
    if (window.KTL) phan = KTL.chiaVong(id, ds, co) || phan;
    // đường tắc: chỉ tới được phần thông, phần còn lại nằm lại kho
    let toi = 0; ds.forEach((x, i) => { if (!phan[i]) return; const t = phan[i] * KC.thong(x[0]), v0 = Math.floor(t) + (rk(x[0], id) < t - Math.floor(t) ? 1 : 0), v = window.KTL ? KTL.muaSi(x[0], id, v0) : v0; if (v) { lay(x[0], id, v); toi += v; } });
    c[id] -= toi; dem('chia', toi);
  });
  // trần kho, rồi ghi lại kệ để tháng sau đếm số bán
  Object.keys(c).forEach(id => { const t = KC.tran(id); if (c[id] > t) { dem('hong', c[id] - t); c[id] = t; } if (!c[id]) delete c[id]; });
  s.ke = {}; for (const n in K) { for (const id in K[n]) if (!K[n][id]) delete K[n][id]; if (Object.keys(K[n]).length) s.ke[n] = Object.assign({}, K[n]); }
};
const sinh0 = GV.sinhThang;
GV.sinhThang = () => { demBan(); KC.tinhBac(); KC.tinhThong(); KC.tinhNhu(); sinh0(); KC.chia(); KC.tinhGia(); KC.buon(); };
})();
