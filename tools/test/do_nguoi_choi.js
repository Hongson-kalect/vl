// Đo quan hệ với người chơi và truy sát sau nhiều năm (KE-HOACH-CODE-EA 0.2, 2026-12-23). Chạy ngầm từng tháng, có người tìm tới thì giải ngay.
// Dùng: node tools/test/do_nguoi_choi.js [search=?dd=1] [làng=0] [năm=10] [kiểu=yen|thu]
//   yen: người chơi không gây sự · thu: sau tháng đầu, 30 NPC rải đều ghét người chơi (hảo cảm −30, thù 60), người chơi có ≥ 3.000 bạc. Người tới: bỏ chạy nếu được, không thì lựa chọn cuối.
'use strict';
const vm = require('vm'), M = require('./moi_truong');
const [, , SEARCH = '?dd=1', LANG = '0', NAM = '10', KIEU = 'yen'] = process.argv, LOI = [];
console.error = (...a) => { if (LOI.length < 20) LOI.push(a.map(x => (x && x.stack) || String(x)).join(' ').slice(0, 300)); };
const r = M.nap({ search: SEARCH }); r.loi.forEach(e => LOI.push(e.f + ': ' + e.e)); M.batDau(+LANG); r.xa(2000);
const G = t => vm.runInThisContext(t), dem = (o, k) => { o[k] = (o[k] || 0) + 1; }, song = p => p && !p.vo && !p.chet && !p.dead;
const ay = {}, dot = {}, daThay = new Set(), nam = []; let ghet = [], chet = 0;
const chup = n => { const L = NPCS.filter(song), so = v => v == null || (typeof v === 'number' && isFinite(v)), th = L.map(p => so(p.th) ? p.th || 0 : NaN);
  return { nam: n, song: L.length, hong: L.filter(p => !so(p.th) || !so(hcEff(p))).length, thu20: th.filter(v => v >= 20).length, thu1: th.filter(v => v > 0).length, quy20: L.filter(p => (p.hc || 0) >= 20).length, ghetCon: ghet.filter(p => song(p) && p.th >= 20).length, ghetSong: ghet.filter(song).length, ts: daThay.size, ay: Object.values(ay).reduce((a, b) => a + b, 0) }; };
nam.push(chup(0));
for (let t = 1; t <= +NAM * 12; t++) {
  S.bac = Math.max(S.bac, KIEU === 'thu' ? 3000 : 500); S.hp = G('mx')('khi_huyet'); S.thuong = []; if (S.chet) { chet++; S.chet = false; }
  TH.thangQua(true);
  if (t === 1 && KIEU === 'thu') { const L = NPCS.filter(song), b = L.length / 30; for (let i = 0; i < 30; i++) { const p = L[Math.floor(i * b)]; p.hc = -30; p.th = 60; ghet.push(p); } }
  for (const w of (S.ts && S.ts.w) || []) if (!daThay.has(w.id)) { daThay.add(w.id); const v = ((S.ts.vend || {})[w.sp] || {}).n || 0; dem(dot['đợt ' + Math.min(3, v + 1)] = dot['đợt ' + Math.min(3, v + 1)] || {}, w.loai); }
  for (let j = 0; S.ay && j < 5; j++) { const a = S.ay, o = (a.opts || []).map(x => x.id); dem(ay, a.loai); try { AY.giai(o.includes('chay') || !o.length ? 'chay' : o[o.length - 1]); } catch (e) { LOI.push('giải ' + a.loai + ': ' + String(e.stack).slice(0, 200)); } if (S.ay === a) S.ay = null; }
  if (t % 12 === 0) nam.push(chup(t / 12));
}
console.log(JSON.stringify({ search: SEARCH, lang: +LANG, kieu: KIEU, chet, ay, dot, nam: nam.filter(x => [0, 1, 2, 5, +NAM].includes(x.nam)), loi: LOI.length, mauLoi: LOI.slice(0, 2) }));
process.exit(0);
