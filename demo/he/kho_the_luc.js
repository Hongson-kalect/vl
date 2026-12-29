/* KTL — thế lực mua sỉ, giá hai tầng, kho món hiếm, quyền người đứng đầu (the_gioi/200 §7, §8, §11; bước T5). Nạp sau so_bac.js. Tắt: ?ktl=0.
   - Giá sỉ một giá cho cả thị trường, theo cầu so hàng (kho chung + kệ), đi nửa đường mỗi tháng. Giá lẻ = sỉ × chênh × mức người đứng đầu × đường × khan tại chỗ, không dưới 0,9 sỉ.
   - Hàng rời kho chung về một nơi là thế lực giữ nơi mua sỉ bằng ngân khố. Hàng ít gặp, hiếm chia từng vòng theo điểm.
   - Tiền sỉ ứng với hàng dân trả về các thế lực theo phần đã góp; phần còn lại vào quỹ.
   - Món hiếm thế lực tự lấy vào kho riêng: người trong môn kẹt thì đổi bằng cống hiến, người đứng đầu lấy không.
   - Bán không bao giờ được bằng giá mua tại chỗ (điểm bán thu 0,7 giá lẻ).
   Số TẠM (CF). */
(function () {
'use strict';
if (!window.KC || !window.QT || !window.STL || !window.TLQY || !window.CN || !window.BNH || typeof NPCS === 'undefined') return;
if (/[?&]ktl=0/.test(location.search)) return;

const CF = { chenh: 1.25, sanLe: 0.9, thuCho: 0.7, mu: 0.6, khanMin: 0.8, khanMax: 1.5, giaMin: 0.5, giaMax: 4,
  diem: { vo: 0.4, mua: 0.3, can: 0.3 },
  dau: { khoi: 0.8 /* giá khởi theo giá gốc */, vong: 1.6 /* giá trúng mong đợi khi có từ hai người cần */, phi: 0.05, nghi: 6 /* ế thì chờ bấy nhiêu tháng mới gửi lại */ }, thuong: { dk: 5 /* giữ người có công đáng chừng một tháng chi */, ton: 0.5 } /* tạm */, muc: [0.5, 0.8, 1, 1.25, 1.5, 2], heMuc: 0.2 /* đổi một bậc mức giá đáng ngần này tháng chi */, ky: 3, du: 1 };
const KTL = window.KTL = { CF, dem: {} };
const NL = TN.nl, dem = (k, n) => { KTL.dem[k] = (KTL.dem[k] || 0) + (n || 1); };
const kep = (x, a, b) => Math.max(a, Math.min(b, x));
const so = () => { const s = KC.so(); for (const k of ['si', 'muc', 'dan']) if (!s[k]) s[k] = {}; if (s.ngoai == null) s.ngoai = 0; return s; };
const chuCua = n => QT.chu(n)[0];
const dai = nac => KN.daiNac(nac) || 1;

// ---- giá ----
const cauCua = id => { const s = so(); let c = 0; for (const n in s.cau) c += s.cau[n][id] || 0; for (const n in s.muon) c += s.muon[n][id] || 0; return c; };
const hangCua = id => { let h = (S.chung || {})[id] || 0; for (const n in S.kho || {}) h += S.kho[n][id] || 0; return h; };
const mucTieu = id => kep(Math.pow((cauCua(id) + 1) / (hangCua(id) + 1), CF.mu), CF.giaMin, CF.giaMax);
KTL.si = id => { const v = so().si[id]; return GV.goc(id) * (v == null ? 1 : v); };
KTL.tinhSi = () => {
  const s = so(), ids = new Set(Object.keys(S.chung || {}).concat(Object.keys(s.si)));
  for (const o of [s.cau, s.muon, S.kho || {}]) for (const n in o) Object.keys(o[n]).forEach(id => ids.add(id));
  const moi = {};
  [...ids].sort().forEach(id => { const t = mucTieu(id), cu = s.si[id]; moi[id] = Math.round((cu == null ? t : (cu + t) / 2) * 1000) / 1000; });
  s.si = moi;
};
KTL.mucNoi = n => { const k = chuCua(n); return (k && so().muc[k]) || 1; };
KTL.gia = (id, node) => {
  if (!GV.goc(id)) return 0;
  const si = KTL.si(id), khan = kep(Math.sqrt(KC.he(node, id)), CF.khanMin, CF.khanMax);
  const le = si * CF.chenh * KTL.mucNoi(node) * (1 + KC.CF.phiCho * (1 - KC.thong(node))) * khan * (window.CSN ? CSN.heGia(node) : 1);
  return Math.max(1, Math.round(le), Math.ceil(CF.sanLe * si));
};

// ---- hàng dân, tiền sỉ ----
KTL.ghiVao = (id, n, node) => { const s = so(), v = GV.goc(id) * n, k = node && chuCua(node); if (k) s.dan[k] = (s.dan[k] || 0) + v; else s.ngoai += v; };
KTL.chiaTien = tien => {
  const s = so(), ks = Object.keys(s.dan).sort(), dt = ks.reduce((a, k) => a + s.dan[k], 0);
  let dan = dt > 0 ? Math.round(tien * dt / (dt + s.ngoai)) : 0, con = tien;
  for (const k of ks) { const v = Math.floor(dan * s.dan[k] / dt); if (v > 0) { STL.thu(k, v); con -= v; dem('dan', v); } }
  QT.gom(); S.quyTT += con; dem('quy', con);
};

// ---- mua sỉ ----
KTL.muaSi = (n, id, v) => {
  const k = chuCua(n); if (!k || !(v > 0)) return v;
  const p = Math.max(1, Math.round(KTL.si(id))), q = Math.min(v, Math.floor(QT.du(k) / p));
  if (q < v) dem('thieu_tien', v - q);
  if (q > 0) { STL.lay(k, q * p); KTL.chiaTien(q * p); dem('si', q); dem('si_bac', q * p); }
  return q;
};
// hàng ít gặp, hiếm: mỗi bên một món một lượt, điểm cao trước
const voLuc = k => NPCS.reduce((a, p) => a + (p.k === k && !p.chet && !p.vo ? p.nac || 0 : 0), 0);
KTL.thuTu = ds => {
  const x = ds.map((d, i) => { const k = chuCua(d[0]); return { i, vo: k ? voLuc(k) : 0, mua: k ? QT.du(k) : 0, can: d[1] }; });
  const mx = t => Math.max(1, ...x.map(o => o[t])), M = { vo: mx('vo'), mua: mx('mua'), can: mx('can') };
  x.forEach(o => { o.d = CF.diem.vo * o.vo / M.vo + CF.diem.mua * o.mua / M.mua + CF.diem.can * o.can / M.can; });
  return x.sort((a, b) => b.d - a.d || a.i - b.i).map(o => o.i);
};
KTL.chiaVong = (id, ds, co) => {
  if (!NL[id] || (NL[id].h !== 'it_gap' && NL[id].h !== 'hiem')) return null;
  const phan = ds.map(() => 0), tt = KTL.thuTu(ds);
  for (let con = co, them = true; con > 0 && them;) { them = false; for (const i of tt) if (con > 0 && phan[i] < ds[i][1]) { phan[i]++; con--; them = true; } }
  return phan;
};

// ---- kho món hiếm ----
const monCua = k => { const s = S.tgx && S.tgx.tl && S.tgx.tl[k]; return s ? s.mon || (s.mon = {}) : null; };
const soCan = (k, id) => NPCS.filter(p => p.k === k && !p.chet && !p.vo && window.NTT && NTT.can(p, id)).length;
KTL.nhan = (k, id) => { const m = monCua(k); if (!m || (m[id] || 0) >= soCan(k, id)) return false; m[id] = (m[id] || 0) + 1; dem('kho_nhan'); return true; };
KTL.giaDiem = (p, id) => (TLQY.thuLinh(p.k).id === p.id ? 0 : Math.max(1, Math.round(GV.goc(id) * 6 / GC.T(dai(p.nac)) * (so().muc[p.k] || 1))));
KTL.lay = p => {
  const m = p.k && S.tgx && S.tgx.tl[p.k] && S.tgx.tl[p.k].mon; if (!m || !window.NTT) return false;
  for (const id of Object.keys(m).sort()) {
    if (!(m[id] >= 1) || !NTT.can(p, id)) continue;
    const g = KTL.giaDiem(p, id); if ((p.diemCH || 0) < g) continue;
    if (g) p.diemCH -= g; m[id]--; if (!(m[id] > 1e-6)) delete m[id];
    const t = NL[id].t, tui = p.tui || (p.tui = {}); tui[t] = (tui[t] || 0) + 1; dem(g ? 'kho_doi' : 'kho_dau'); return true;
  }
  return false;
};
const muaDung0 = BNH.muaDung; BNH.muaDung = p => { KTL.lay(p); return muaDung0(p); };
// món không còn ai cần thì bày bán ở nơi của thế lực
KTL.xaKho = () => {
  const noi = {}; Object.keys(NODE).sort().forEach(n => { const k = chuCua(n); if (k && !noi[k] && Object.keys(ADJ[n] || {}).length) noi[k] = n; });
  for (const k of Object.keys(noi).sort()) {
    const m = S.tgx && S.tgx.tl[k] && S.tgx.tl[k].mon; if (!m) continue;
    for (const id of Object.keys(m)) { const du = m[id] - soCan(k, id) - CF.du; if (du > 0) { m[id] -= du; CHD.nhap(noi[k], id, du, null, true); dem('kho_ban', du); } }
  }
};

// ---- người đứng đầu đặt mức giá ----
if (!CN.hd.kc_muc) CN.dangKyHD('kc_muc', { loi: ['tl_thu', 'tl_an_dan'], hai: ['tl_dan_oan'] });
KTL.chonMuc = () => {
  if (!CN.yt.tl_thu || !S.tgx || !S.tgx.tl) return;
  const ks = [...new Set(Object.keys(NODE).filter(n => Object.keys(ADJ[n] || {}).length).map(chuCua).filter(Boolean))].sort(), muc = so().muc;
  for (const k of ks) {
    const s = STL.so(k), M = Math.max(1, s.m || 0) * CF.heMuc, thieu = s.m ? kep(1 - s.bac / (3 * s.m), 0, 1) : 0, a = TLQY.nguoi(k);
    let tot = null;
    for (const m of CF.muc) {
      const x = m - 1, d = CN.xet(a, 'kc_muc', { thu: M * x * (1 + 2 * thieu), an: x < 0 ? -M * x * 0.5 : 0, oan: x > 0 ? M * x * x * 1.2 : 0, khoa: String(m) }).diem;
      if (!tot || d > tot.d) tot = { m, d };
    }
    muc[k] = tot.m;
  }
};

// ---- đầu ra của kho (200 §7.3–7.4): đấu giá món dư, thưởng người làm việc cho thế lực, người chơi đổi cống hiến ----
if (!CN.hd.kc_dau) { CN.dangKyHD('kc_dau', { loi: ['tl_thu'], hai: ['tl_ton'] }); CN.dangKyHD('kc_thuong', { loi: ['tl_doan_ket'], hai: ['tl_ton'] }); }
const quyMon = id => !!NL[id] && (NL[id].h === 'hiem' || NL[id].h === 'it_gap');
const mucM = k => Math.max(1, STL.so(k).m || 0) * CF.heMuc;
const boMon = (m, id) => { m[id]--; if (!(m[id] > 1e-6)) delete m[id]; };
// gui(k, id, khoi, nut): tu_tim.js đưa vào phiên đấu giá chung. Mỗi thế lực nhiều nhất một món một phiên
KTL.dauGia = gui => {
  if (!CN.yt.tl_thu || !window.NTT || !S.tgx || !S.tgx.tl) return;
  for (const k of Object.keys(S.tgx.tl).sort()) {
    const m = S.tgx.tl[k].mon, a = m && TLQY.nguoi(k); if (!a || S.tgx.tl[k].dauCho > TH.idx()) continue;
    let tot = null;
    for (const id of Object.keys(m).sort()) {
      if (NL[id].h !== 'hiem' || !(m[id] - soCan(k, id) >= 1)) continue;   // «đấu giá khi món hiếm»; món ít gặp để lại cho người trong môn
      const n = NPCS.filter(p => p.k !== k && !p.chet && !p.vo && NTT.can(p, id)).length; if (!n) continue;
      const khoi = Math.max(1, Math.round(GV.goc(id) * CF.dau.khoi)), vong = n >= 2 ? GV.goc(id) * CF.dau.vong : khoi;
      const d = CN.xet(a, 'kc_dau', { M: mucM(k), thu: vong - KTL.si(id) * CF.chenh, ton: vong * CF.dau.phi, khoa: k + '|' + id }).diem;
      if (d > 0 && (!tot || d > tot.d)) tot = { id, khoi, d };
    }
    if (tot) { boMon(m, tot.id); gui(k, tot.id, tot.khoi, a.node); dem('dau_gui'); }
  }
};
KTL.traDau = (k, id) => { const m = monCua(k); if (m) { m[id] = (m[id] || 0) + 1; S.tgx.tl[k].dauCho = TH.idx() + CF.dau.nghi; } };
// xong một việc cho thế lực: người đứng đầu cân việc giữ người có công với giá món
KTL.thuong = (k, ai) => {
  const m = S.tgx && S.tgx.tl && S.tgx.tl[k] && S.tgx.tl[k].mon, a = m && CN.yt.tl_doan_ket && TLQY.nguoi(k); if (!a || a === ai) return null;
  const id = Object.keys(m).filter(x => m[x] >= 1 && quyMon(x) && (ai === S || (window.NTT && NTT.can(ai, x)))).sort((x, y) => GV.goc(y) - GV.goc(x) || (x < y ? -1 : 1))[0]; if (!id) return null;
  if (!(CN.xet(a, 'kc_thuong', { M: mucM(k), dk: mucM(k) * CF.thuong.dk, ton: GV.goc(id) * CF.thuong.ton, khoa: k + '|' + id }).diem > 0)) return null;
  boMon(m, id); dem('thuong_mon');
  if (ai === S) themVat(NL[id].t, 1); else { const t = NL[id].t, tui = ai.tui || (ai.tui = {}); tui[t] = (tui[t] || 0) + 1; }
  return id;
};
// người chơi trong môn đổi món hiếm của kho bằng cống hiến, theo suất cấp bậc
KTL.dsNc = k => {
  const m = S.tgx && S.tgx.tl && S.tgx.tl[k] && S.tgx.tl[k].mon; if (!m || !(S.thanh_vien || {})[k] || !window.TLV) return [];
  return Object.keys(m).sort().filter(id => m[id] >= 1 && NL[id]).map(id => {
    const gia = KTL.giaDiem({ k, nac: S.nac, id: 'nc' }, id);
    return { id, ten: NL[id].t, gia, off: !(TLV.suat(k) > 0) ? LOI.t('kc.doi.suat') : ((S.ch || {})[k] || 0) < gia ? LOI.t('kc.doi.thieu') : '' };
  });
};
KTL.doiNc = (k, id) => {
  const x = KTL.dsNc(k).find(y => y.id === id); if (!x || x.off) return false;
  if (x.gia) S.ch[k] -= x.gia; TLV.truSuat(); boMon(S.tgx.tl[k].mon, id); themVat(x.ten, 1); dem('nc_doi');
  log(LOI.t('kc.doi.xong', { diem: x.gia, so: slMon(x.ten, 1), mon: x.ten, tl: FACT(k) }), 'g'); return true;
};

const sinh0 = GV.sinhThang;
GV.sinhThang = () => {
  const s = so(); for (const k in s.dan) s.dan[k] *= 11 / 12; s.ngoai *= 11 / 12;
  if (TH.idx() % CF.ky === 0) KTL.chonMuc();
  sinh0(); KTL.xaKho(); KTL.tinhSi();
};
// người chơi bán: không quá giá điểm bán thu tại chỗ
if (window.KTE && KTE.thuMua) { const t0 = KTE.thuMua; KTE.thuMua = function (ten) {
  const v = t0.apply(this, arguments), id = v > 0 && GV.idTheoTen(ten);
  return id && NL[id] ? Math.min(v, Math.floor(CF.thuCho * GV.gia(id, S.node))) : v;
}; }
})();
