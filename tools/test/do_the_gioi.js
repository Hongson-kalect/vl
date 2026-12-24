// Công cụ đo thế giới nhiều năm (167 §4 bước 1, 2026-12-22). Chạy ngầm N năm, mỗi năm ghi số liệu, so với ngưỡng trong tools/test/nguong.json.
// Dùng: node tools/test/do_the_gioi.js [năm=30] [search=?dd=1] [làng=0]  → in bảng, ghi tools/test/do/<tên>.json và .md
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const M = require('./moi_truong');
const NAM = +process.argv[2] || 30, SEARCH = process.argv[3] !== undefined ? process.argv[3] : '?dd=1', LANG = +process.argv[4] || 0;
const LOI = []; console.error = (...a) => { if (LOI.length < 30) LOI.push(a.map(x => (x && x.stack) || String(x)).join(' ').slice(0, 200)); };
const r = M.nap({ search: SEARCH }); r.loi.forEach(e => LOI.push(e.f + ': ' + e.e)); M.batDau(LANG); r.xa(2000);
const G = t => vm.runInThisContext(t);
const CANH = n => n <= 1 ? 1 : n <= 4 ? 2 : n <= 7 ? 3 : n <= 11 ? 4 : n <= 15 ? 5 : n <= 18 ? 6 : 7;   // đại cảnh giới
const pv = (a, q) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
const tron = (v, n) => Math.round(v * 10 ** (n || 0)) / 10 ** (n || 0);
const chet0 = NPCS.filter(p => p && (p.chet || p.dead)).length;
const GOC = new Set(NPCS.filter(p => p && !p.chet && !p.dead && !p.vo).map(p => p.id));   // người có từ đầu ván
const chup = nam => {
  const song = NPCS.filter(p => p && !p.chet && !p.dead && !p.vo), nac = song.map(p => p.nac || 0);
  const goc = song.filter(p => GOC.has(p.id)).map(p => p.nac || 0);
  const cg = [0, 0, 0, 0, 0, 0, 0]; nac.forEach(n => cg[CANH(n) - 1]++);
  const T = SHU.tgx(), nut = Object.values(T.nut || {}), tl = Object.entries(T.tl || {});
  const tlCo = tl.filter(([, s]) => s.m > 0), tran = tlCo.filter(([, s]) => s.bac >= STL.CF.tran * s.m - 1).length, thieu = tlCo.filter(([, s]) => s.am > 0).length;
  const gui = NPCS.reduce((a, p) => a + ((p && p.tk && p.tk.gui) || 0), 0), tui = song.reduce((a, p) => a + (p.bac || 0), 0), khoTL = tl.reduce((a, [, s]) => a + (s.bac || 0), 0);
  // độ chênh giá: món có ở ≥ 3 nút, tỉ số giá cao nhất / thấp nhất, trung vị theo món
  const kho = S.kho || {}, mon = {}; for (const n in kho) for (const id in kho[n]) (mon[id] = mon[id] || []).push(n);
  const chenh = Object.entries(mon).filter(([, ns]) => ns.length >= 3).map(([id, ns]) => { const g = ns.map(n => GV.gia(id, n)).filter(x => x > 0); return g.length >= 3 ? Math.max(...g) / Math.min(...g) : 0; }).filter(Boolean);
  return { nam, ngay: S.ngay, song: song.length, chet: NPCS.filter(p => p && (p.chet || p.dead)).length - chet0,
    nacTB: tron(nac.reduce((a, b) => a + b, 0) / (nac.length || 1), 2), gocSong: goc.length, nacGoc: tron(goc.reduce((a, b) => a + b, 0) / (goc.length || 1), 2), nac50: pv(nac, 0.5), nac90: pv(nac, 0.9), nacMax: Math.max(0, ...nac), canh: cg,
    dan: Math.round(nut.reduce((a, x) => a + (x.d || 0), 0)), an: tron(nut.reduce((a, x) => a + (x.an || 0), 0) / (nut.length || 1), 1), pt: tron(nut.reduce((a, x) => a + (x.pt || 0), 0) / (nut.length || 1), 1),
    tl: tlCo.length, tlTran: tran, tlThieu: thieu, khoTL: Math.round(khoTL), tui: Math.round(tui), gui: Math.round(gui), su: (S.su || []).length,
    chenhGia: tron(pv(chenh, 0.5), 2), monChenh: chenh.length,
    dg: window.DG ? Object.assign({}, DG.dem) : null, bt: window.BT1 ? Object.assign({}, BT1.dem) : null,
    thu: window.DSAN && window.OT ? tron(Object.values(DSAN.dan()).reduce((a, x) => a + x[0], 0)) : null, haThu: window.DSAN ? DSAN.dem.ha_yt || 0 : 0, tho: window.THO ? Object.assign({}, THO.dem) : null, gch: window.GCH ? Object.assign({}, GCH.dem) : null, yto: window.YTO ? Object.assign({}, YTO.dem) : null,
    tuh: window.TUH ? JSON.parse(JSON.stringify(TUH.dem)) : null, dauo: window.DAUO ? Object.assign({}, DAUO.dem) : null, dtu: window.DTU ? Object.assign({}, DTU.dem) : null, bnh: window.BNH ? Object.assign({}, BNH.dem) : null, vq: window.VQ ? Object.assign(JSON.parse(JSON.stringify(VQ.dem)), { con: VQ.tatCa().length, dg: (S.dgq || []).length }) : null, tq: window.TRQ ? JSON.parse(JSON.stringify(TRQ.dem)) : null, kht: window.KHT ? Object.assign({ dang: OT.O.filter(KHT.co).length }, KHT.dem) : null, ntt: window.NTT ? Object.assign({}, NTT.dem) : null };   // thú, thú hoạn, tinh anh (4.4d)
};
let NC_CHET = 0; const DS = [chup(0)], t0 = Date.now();
for (let n = 1; n <= NAM; n++) {
  for (let m = 0; m < 12; m++) { S.bac = Math.max(S.bac, 500); if (S.chet) { S.chet = false; S.hp = mx('khi_huyet'); S.thuong = []; NC_CHET++; } TH.thangQua(true); }   // nhân vật chết thì thế giới đứng yên: cho sống lại để đo tiếp
  DS.push(chup(n)); process.stderr.write(`năm ${n} (${Math.round((Date.now() - t0) / 1000)} s)\n`);
}
// ---- so với ngưỡng ----
const NG = JSON.parse(fs.readFileSync(path.join(__dirname, 'nguong.json'), 'utf8'));
const cuoi = DS[DS.length - 1], dau = DS[1] || DS[0], o = n => DS[Math.min(n, DS.length - 1)];
const tranPhan = DS.slice(1).reduce((a, x) => a + (x.tl ? x.tlTran / x.tl : 0), 0) / Math.max(1, DS.length - 1);
const giaTri = {
  nac_tang: cuoi.nacTB - DS[0].nacTB,
  nac_goc_tang: o(10).nacGoc - DS[0].nacGoc,
  dan_giu: dau.dan ? cuoi.dan / dau.dan : 1,
  an_tb: cuoi.an,
  tl_tran: tranPhan,
  tl_thieu: cuoi.tl ? cuoi.tlThieu / cuoi.tl : 0,
  gui_sau_10: o(10).gui ? cuoi.gui / o(10).gui : 0,
  song_giu: DS[0].song ? cuoi.song / DS[0].song : 1,
  chenh_gia: cuoi.chenhGia,
  loi_js: LOI.length,
};
const ket = NG.map(g => { const v = giaTri[g.k]; const dat = v === undefined ? null : (g.min === undefined || v >= g.min) && (g.max === undefined || v <= g.max); return Object.assign({}, g, { co: v === undefined ? null : tron(v, 3), dat }); });
const ten = `${(SEARCH || 'day_du').replace(/[^a-z0-9]+/gi, '_')}_lang${LANG}_${NAM}nam`, thu = path.join(__dirname, 'do'); fs.mkdirSync(thu, { recursive: true });
fs.writeFileSync(path.join(thu, ten + '.json'), JSON.stringify({ luc: new Date().toISOString(), search: SEARCH, lang: LANG, nam: NAM, giay: Math.round((Date.now() - t0) / 1000), ket, nc_chet: NC_CHET, nam_ds: DS, loi: LOI }, null, 1));
const md = [`# Đo thế giới ${NAM} năm (${SEARCH || 'bản đầy đủ'}, làng ${LANG})`, '', `Chạy ${Math.round((Date.now() - t0) / 1000)} giây. Lỗi JS: ${LOI.length}.`, '',
  '| Tiêu chí | Nguồn | Ngưỡng | Có | Đạt |', '|---|---|---|---|---|',
  ...ket.map(g => `| ${g.ten} | ${g.nguon} | ${g.min !== undefined ? '≥ ' + g.min : ''}${g.min !== undefined && g.max !== undefined ? ', ' : ''}${g.max !== undefined ? '≤ ' + g.max : ''} | ${g.co} | ${g.dat === null ? '—' : g.dat ? '✓' : '✗'} |`), '',
  '| Năm | Sống | Chết (cộng) | Nấc TB | Nấc người từ đầu (còn) | P90 | Max | Dân | An | Thế lực ở trần | Thiếu | Tiền gửi | Chênh giá |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|',
  ...DS.filter(x => x.nam % 5 === 0 || x.nam === 1 || x.nam === NAM).map(x => `| ${x.nam} | ${x.song} | ${x.chet} | ${x.nacTB} | ${x.nacGoc} (${x.gocSong}) | ${x.nac90} | ${x.nacMax} | ${x.dan} | ${x.an} | ${x.tlTran}/${x.tl} | ${x.tlThieu} | ${x.gui} | ${x.chenhGia} |`)].join('\n');
fs.writeFileSync(path.join(thu, ten + '.md'), md + '\n');
console.log(md);
process.exit(0);
