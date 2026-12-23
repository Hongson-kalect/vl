/* OT — ổ yêu thú, bậc của đàn, món theo dải (the_gioi/157 Y1, 163 §2; bước 3.3). Chỉ chạy ở bản thử Đại Dực (?dd=1). Dữ liệu: du_lieu/o_thu.json. Tắt: ?ot=0. Nạp ngay sau dd/dai_duc.js.
   - Mỗi ổ một loài, một bậc. Con ở nút khác yếu đi một bậc mỗi cạnh rời ổ; dưới dải của loài thì không có mặt.
   - Món theo bậc con bị hạ: đúng bậc gốc thì tên như cũ, yếu hơn «(non)», mạnh hơn «(lão)», hơn hai bậc «(cổ)». Con bậc 0 chỉ cho da thường.
   - Bãi thú đặt tay của yêu thú bỏ đi: TN.diemSong() = điểm tài nguyên cố định + các đàn đang có thật (S.yt, he/di_san.js giữ số con).
   File này chỉ có dữ liệu và cách tính bậc; đàn sinh, lan, tấn công ở he/di_san.js; đầu ổ ở he/dau_o.js. */
(function () {
  'use strict';
  if (!window.DD || !DD.on || !window.DATA_HE || !DATA_HE.o_thu || /[?&](ot|disan)=0(&|$)/.test(location.search)) return;
  const H = DATA_HE.o_thu, L = H.loai, OT = window.OT = { nac: H.nac, loai: L, O: H.o, DS: {}, BAY: {} }, dNac = b => Math.max(1, b);
  for (const l in L) { if (L[l].cs) OT.DS[l] = L[l].cs; if (L[l].bay) OT.BAY[l] = L[l].bay; }
  OT.oTai = n => H.o.filter(o => o.nut === n);
  const bacGoc = {}; H.o.forEach(o => { bacGoc[o.nut + '|' + o.loai] = o.bac; });
  // bậc của loài l ở nút n khi đàn đó từ ổ goc lan tới; null = quá xa, loài này không sống ở đó
  OT.bac = (goc, n, l) => { const b = bacGoc[goc + '|' + l]; if (b === undefined) return null; const k = goc === n ? 0 : NHO.hop(goc, n), r = b - k; return r >= L[l].dai[0] ? r : null; };
  // tầng trong vùng yêu thú (157 §3.1): vòng ngoài yếu hơn ổ hai bậc, vùng sâu một bậc
  OT.tang = (goc, n, l, dd) => { const b = OT.bac(goc, n, l); if (b === null || goc !== n || NODE[n].tier !== 'VY' || dd === undefined) return b; return Math.max(L[l].dai[0], b - (dd === 'o_thu' ? 0 : dd === 'vung_sau' ? 1 : 2)); };

  // ----- món -----
  const goc = {}, TEN = { '-1': ' (non)', 1: ' (lão)', 2: ' (cổ)' }, MON = {}, HE = DATA_HE.nguyen_lieu, nl = (d, ten) => { const k = 'yeu_thu|' + d; (DATA.nguyen_lieu[k] = DATA.nguyen_lieu[k] || []).push(ten); }, moi = {};
  const themMon = (id, m) => { moi[id] = m; HE.push({ id, ten: m.t, nhom: 'yeu_thu', dai: m.d, nac_tu: (m.d - 1) * 4 + 1, nac_den: m.d * 4, nguyen_to: m.e, do_hiem: m.h, mau_co_the_co: m.m, moi_truong: [], dung_cho: [], noi_ban: [], ban_tu_dia_tang: null }); };
  Object.keys(L).forEach((l, i) => {
    if (L[l].mon) L[l].mon.forEach((b, j) => { const id = `NL-O${i}${j}`, m = { t: `${b} ${l}`, d: dNac(L[l].goc), h: j < 2 ? 'pho_thong' : 'it_gap', e: L[l].he, m: ['trang', 'xanh'], g: 'yeu_thu' }; themMon(id, m); nl(m.d, m.t); goc[l] = (goc[l] || []).concat([[id, m]]); });
    else goc[l] = HE.filter(x => x.nhom === 'yeu_thu' && x.thu === l).map(x => [x.id, { t: x.ten, d: x.dai, h: x.do_hiem, e: x.nguyen_to, m: x.mau_co_the_co, g: 'yeu_thu' }]);
    for (let b = L[l].dai[0]; b <= L[l].dai[1]; b++) {
      const d = dNac(b), lech = d - dNac(L[l].goc); if (!lech) { MON[l + '|' + b] = b === 0 && L[l].goc > 0 ? goc[l].slice(0, 1).map(x => x[0]) : goc[l].map(x => x[0]); continue; }
      MON[l + '|' + b] = goc[l].map(([id, m]) => { const id2 = `${id}~${d}`; if (!moi[id2]) { const t = m.t + TEN[lech]; themMon(id2, Object.assign({}, m, { t, d, h: lech < 0 && m.h === 'hiem' ? 'it_gap' : m.h })); nl(d, t); } return id2; });
    }
  });
  OT.mon = (l, b) => MON[l + '|' + b] || [];
  // nội đan của đầu ổ: nhóm giá riêng, không lẫn vào rơi ngẫu nhiên
  const D = H.dau_o, dan = {}; DATA_HE.gia.HE_SO.yeu_thu_dau = D.gia;
  OT.nacDau = o => o.bac >= 3 ? H.nac[o.bac + 1] : H.nac[o.bac] + 1;
  H.o.forEach(o => { const d = dNac(o.bac >= 3 ? o.bac + 1 : o.bac), k = o.loai + '|' + d; if (!dan[k]) { const id = `NL-DAN${Object.keys(dan).length}`, t = `${D.mon} ${o.loai}${d > dNac(L[o.loai].goc) ? TEN[1] : ''}`; dan[k] = id; themMon(id, { t, d, h: 'hiem', e: goc[o.loai][0][1].e, m: ['tim', 'vang'], g: 'yeu_thu' }); (DATA.nguyen_lieu['yeu_thu_dau|' + d] = DATA.nguyen_lieu['yeu_thu_dau|' + d] || []).push(t); } o.dan = dan[k]; });
  OT.ten = o => o.vuong || `${o.loai} đầu đàn`;

  // ----- điểm săn = đàn có thật -----
  const diem = (n, l, b) => { const m = OT.mon(l, b); return { id: `OT-${n}-${l}`, l: 'bai_thu', n, x: NODE[n].x, y: NODE[n].y, r: 4, q: 1, tl: 0, ot: l, nl: m.map((id, i) => [id, +(0.5 * (1 - 0.12 * i)).toFixed(2)]) }; };
  OT.diemO = () => H.o.map(o => diem(o.nut, o.loai, o.bac)).concat(H.o.map(o => diem(o.nut, o.loai, L[o.loai].dai[0])));   // mọi món có thể gặp (binh_canh_cp.js)
  let nho = null; OT.ver = 0;
  const ds = dd => { const r = [], Y = DSAN.dan(); for (const k in Y) { if (Y[k][0] < 1) continue; const i = k.indexOf('|'), n = k.slice(0, i), l = k.slice(i + 1), b = OT.tang(Y[k][1], n, l, n === S.node ? dd : undefined); if (b !== null) r.push(diem(n, l, b)); } return r; };
  const s0 = DD.sauTN; DD.sauTN = () => {
    s0(); if (!window.TN) return; Object.assign(TN.nl, moi);
    const la = d => d.l === 'bai_thu' && (d.nl || []).some(([id]) => TN.nl[id] && Object.keys(L).some(l => TN.nl[id].t.includes(l)));
    for (let i = TN.diem.length - 1; i >= 0; i--) if (la(TN.diem[i])) TN.diem.splice(i, 1);
    TN.diemSong = () => { if (!window.DSAN) return TN.diem; const Y = DSAN.dan(); if (!nho || nho.Y !== Y || nho.v !== OT.ver) nho = { Y, v: OT.ver, r: TN.diem.concat(ds()) }; return nho.r; };
    TN.diemNoi = () => (window.DSAN ? TN.diem.concat(ds(S.dd || 'hub')) : TN.diem);   // người chơi thu thập: đàn ở chính nơi đang đứng tính theo tầng
  };
})();
