/* KHH — nguồn hàng hiếm, giữ món cần, đếm cần dùng (the_gioi/200 §6, §7.2; bước T3). Nạp sau kiem_bac.js. Tắt: ?khh=0.
   - Thế lực giữ điểm có món hiếm cử người đi lấy: người được cử tự cân công (lay_duoc) với nguy (viec_nguy); ngân khố trả công, không sinh bạc.
     Món lấy được vào kệ, kho chung (kho riêng từng món của thế lực làm ở T5). Kỳ trân không lấy theo đường này.
   - NPC giữ một món hợp nấc kế thay vì bán rồi mua lại; luật vì kết quả quá rõ, trừ khi đang túng (CF.doi).
   - KC.canDung(món, nơi?) = đã mua + muốn mà không có, mỗi tháng (kho_chung.js đếm sẵn).
   Số TẠM (CF). */
(function () {
'use strict';
if (!window.KC || !window.VIEC || !window.BNH || !window.CN || !window.RNG || typeof NPCS === 'undefined') return;
if (/[?&]khh=0/.test(location.search)) return;

const CF = { moi: 0.6 /* xác suất một điểm có hàng trong tháng, nhân chất lượng điểm */, tra: 1 /* công = ngần này lần tiền một chuyến hái (VIEC.giaNhap, theo lương) */, duTru: 1 /* ngân khố giữ lại ngần này tháng chi */,
  tam: 3 /* chặng đường */, thieuBac: 1 /* được cử người kém món ngần này đại cảnh giới */, nguy: 0.12, nguyCN: 3 /* nguy quy ra tháng lương */, doi: 0.8 /* túng tới mức này thì bán */, giuNac: 3 /* giữ món hợp ngần này nấc tới */ };
const KHH = window.KHH = { CF, dem: {} };
const NL = TN.nl, dem = (k, n) => { KHH.dem[k] = (KHH.dem[k] || 0) + (n || 1); };
const rk = (...a) => RNG.bam(['khh', TH.idx()].concat(a).join('|'));
const dai = nac => KN.daiNac(nac) || 1;

KC.canDung = (id, n) => { const s = KC.so(); return (n ? [n] : [...new Set(Object.keys(s.cau).concat(Object.keys(s.muon)))]).reduce((a, x) => a + ((s.cau[x] || {})[id] || 0) + ((s.muon[x] || {})[id] || 0), 0); };

// giữ để dùng: đang kẹt cần món này, hoặc món hợp mấy nấc tới mà trong túi có chưa quá một
KHH.giu = (p, id) => {
  const m = NL[id]; if (!m) return false;
  if (window.KB && KB.canTien && KB.canTien(p) >= CF.doi) return false;
  if ((window.NTT && NTT.can(p, id))) return true;
  if (window.BCP && BCP.canMon) { const can = BCP.canMon(p, id); if (can && ((p.tui || {})[m.t] || 0) <= can) return true; }
  if (((p.tui || {})[m.t] || 0) > 1) return false;
  for (let k = 1; k <= CF.giuNac; k++) if (BNH.diem(id, p.nac + k) > 0) return true;
  return false;
};

const ranh = p => !(p.vo || p.chet || p.dead || p.bt > 0 || (p.giam || 0) > S.ngay || p.chu != null);
KHH.thang = () => {
  if (!S.chuDiem || !S.tgx || !S.tgx.tl) return;
  const t = TH.idx(), da = new Set();
  for (const d of (TN.diemSong ? TN.diemSong() : TN.diem)) {
    const c = S.chuDiem[d.id]; if (!c) continue;
    const hiem = (d.nl || []).map(x => x[0]).filter(id => NL[id] && NL[id].h === 'hiem'); if (!hiem.length) continue;
    const s = S.tgx.tl[c.k]; if (!s || (window.TNKT && TNKT.con(d) <= 0) || rk('co', d.id) >= CF.moi * (d.q || 1)) continue;
    // món đang cần nhiều mà ít hàng được lấy trước
    const ton = id => ((kho => (kho || {})[id] || 0)((S.kho || {})[d.n])) + ((S.chung || {})[id] || 0);
    const id = hiem.map(x => [x, (KC.canDung(x) + 1) / (ton(x) + 1)]).sort((a, b) => b[1] - a[1])[0][0];
    let tot = null, thieuBac = false;
    for (const p of NPCS) {
      if (p.k !== c.k || !ranh(p) || da.has(p.id) || dai(p.nac) < NL[id].d - CF.thieuBac || NHO.hop(p.node, d.n, CF.tam + 1) > CF.tam) continue;
      const cong = Math.max(1, Math.round(VIEC.giaNhap(p, { id }, CF.tra)));
      if (!(s.bac >= cong + CF.duTru * (s.m || 0))) { thieuBac = true; continue; }
      const nguy = CF.nguy * Math.max(0.3, 1 + NL[id].d - dai(p.nac));
      const diem = CN.xet(p, 'khai_hiem', { g: cong, nguy: CN.L(p) * CF.nguyCN * nguy, khoa: id }).diem;
      if (diem > 0 && (!tot || diem > tot.diem)) tot = { p, diem, nguy, cong };
    }
    if (!tot) { dem(thieuBac ? 'het_bac' : 'khong_nguoi'); continue; }
    const p = tot.p; da.add(p.id); p.banHai = t + 1; if (window.TNKT) TNKT.lay(d);
    if (rk('nguy', p.id, d.id) < tot.nguy) { p.bt = Math.max(p.bt || 0, 2 + Math.floor(rk('bt', p.id) * 2)); dem('thuong'); continue; }
    s.bac -= tot.cong; p.bac = (p.bac || 0) + tot.cong; if (!(window.KTL && KTL.nhan(c.k, id))) CHD.nhap(d.n, id, 1, null, true); if (window.KTL && KTL.thuong) KTL.thuong(c.k, p); dem('lay'); dem('cong', tot.cong);
  }
};
if (!CN.hd.khai_hiem) CN.dangKyHD('khai_hiem', { loi: ['lay_duoc'], hai: ['viec_nguy'] });
const sinh0 = GV.sinhThang; GV.sinhThang = () => { sinh0(); KHH.thang(); };
})();
