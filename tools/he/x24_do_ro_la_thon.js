// Đo kết quả các việc rò la (the_gioi/120 §18): 400 hạt × 2 mức Cảm giác. Chạy ở gốc repo: node tools/he/x24_do_ro_la_thon.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.resolve('demo');
const c = { console, Math, JSON, Object, Array, Set }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
for (const f of ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/data_truc.js', 'thon/thon.js', 'thon/song.js', 'thon/truc.js', 'thon/npc_truc.js', 'thon/data_tin.js', 'thon/tin.js']) vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f });
const TL = c.TL, TIN = c.TIN, nb = TL.nb;
for (const per of [0.5, 1.1]) {
  const out = {};
  for (let hat = 1; hat <= 400; hat++) {
    TL.moiVan(hat); const t = TL.T; t.bac = 100; t.hp = 1; TIN.nhan('N0', 'cuu_chi'); t.cs.PER = per * nb.F(t.nac); t.cs.AGI = per * nb.F(t.nac);
    for (const [n, i, b] of [['trai', 'tram_chat', 0], ['trai', 'tram_nan', 0], ['quan', 'chuoc_ruou', 3], ['go', 'rinh_canh', 4], ['duong', 'doc_dau', 1]]) {
      t.buoi = b; t.ngay = 14 + (hat % 5); t.suat = {}; t.cho = null; t.canh = null; t.hp = 1; if (i === 'tram_nan') t.rl.chat = t.ngay;
      const v = TL.dsViec(n).find(x => x.id === i); if (TL.khongLam(n, v)) { out[i + ' KHÔNG'] = (out[i + ' KHÔNG'] || 0) + 1; continue; }
      const r = TL.lamViec(n, i), k = i + ' | ' + r.lines[0][1].slice(0, 30) + (r.doi.some(d => /biết thêm/.test(d)) ? ' +tin' : '');
      out[k] = (out[k] || 0) + 1;
    }
  }
  console.log('PER', per, JSON.stringify(out, null, 0).replace(/,"/g, '\n "'));
}
