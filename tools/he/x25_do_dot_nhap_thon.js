// Đo cảnh đột nhập (the_gioi/120 §20): 300 hạt × tin đúng / tin sai / mù × 2 mức Thân pháp. Chạy ở gốc repo: node tools/he/x25_do_dot_nhap_thon.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const demo = path.resolve('demo');
const c = { console, Math, JSON, Object, Array, Set }; c.window = c; c.S = { nac: 2, kn: {}, kn_van: [], tc: {}, tui: {}, pv: {}, khi_van: 55 }; c.rnd = Math.random; c.log = () => {}; vm.createContext(c);
for (const f of ['data_he.js', 'he/xuat_than.js', 'he/tinh_cach.js', 'he/chon.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/chien.js', 'thon/data_thon.js', 'thon/data_truc.js', 'thon/thon.js', 'thon/song.js', 'thon/truc.js', 'thon/npc_truc.js', 'thon/data_tin.js', 'thon/tin.js', 'thon/dot_nhap.js']) vm.runInContext(fs.readFileSync(path.join(demo, f), 'utf8'), c, { filename: f });
const TL = c.TL, TIN = c.TIN, nb = TL.nb, K = c.THON_TIN;
const ids = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'N9'];
function chay(hat, kieu, per, agi) {
  TL.moiVan(hat); const t = TL.T; t.bac = 100; t.hp = 1; t.ngay = 14 + (hat % 15); t.buoi = 4; t.cho = null;
  t.cs.PER = per * nb.F(t.nac); t.cs.AGI = agi * nb.F(t.nac); t.cs.STR = 0.5 * nb.F(t.nac);
  TIN.nhan('N0', 'cuu_chi');
  const T = t.trai.gt;
  const dat = (id, v) => { t.tin[id] = { do: 2, gt: v, nguon: ['tan_mat'], ngay: t.ngay, ver: t.trai.ver }; };
  if (kieu === 'dung') ids.forEach(i => { if (!(i === 'N5' || i === 'N9')) dat(i, T[i]); });
  if (kieu === 'sai') ids.forEach(i => { if (i === 'N5' || i === 'N9') return; const d = K.tin[i]; const alt = Array.isArray(d.gia_tri) ? d.gia_tri.filter(v => v !== T[i]) : (i === 'N8' ? [T[i] === 'gac_ca1' ? 'gac_ca2' : 'gac_ca1'] : [T[i]]); dat(i, alt[0]); });
  const v = TL.dsViec('trai').find(x => x.id === 'dot_nhap'); if (!v) return { loi: 'an' };
  const r0 = TL.lamViec('trai', 'dot_nhap'); if (!r0 || t.cho !== 'dot') return { loi: 'khong vao canh ' + t.cho };
  let n = 0, rr; const lo = [];
  while (t.cho === 'dot' && n++ < 30) {
    const cn = TIN.canhDot(); const mo = cn.chon.filter(x => x.mo); const b = t.dot.b; let p;
    const pk = a => mo.find(x => a.includes(x.k)) || mo[0];
    const ng = nb.bam('rd ' + hat + b + n);
    if (kieu === 'dung') {
      if (b === 'vao') p = pk([{ cong_nuoc: 'nuoc', vach_bep: 'vach', cong_chinh: 'chinh' }[T.N3]]);
      else if (b === 'gio') p = pk(['gio' + T.N4]); else if (b === 'hieu') p = pk(['hieu_' + T.N7]);
      else if (b === 'san') p = pk(['lola']); else if (b === 'gian') p = pk(['tim']); else if (b === 'an') p = pk(['nin']);
      else if (b === 'ruong') p = pk(['cay']); else p = pk(['khac']);
    } else if (kieu === 'sai') {
      if (b === 'vao') p = pk([['nuoc', 'vach', 'chinh'][Math.floor(ng * 3)]]); else if (b === 'san') p = pk(['lola']); else if (b === 'gian') p = pk(['tim']); else if (b === 'ruong') p = pk(['cay']);
      else if (b === 'an') p = pk(['nin']); else if (b === 'rut') p = pk(['khac']); else p = mo[Math.floor(ng * mo.length)];
    } else { // mù
      if (b === 'vao') p = pk([['nuoc', 'vach', 'chinh'][Math.floor(ng * 3)]]); else if (b === 'san') p = pk(['tuong']); else if (b === 'gian') p = pk(['luc']); else if (b === 'ruong') p = pk(['lung']); else if (b === 'an') p = pk(['nin']); else if (b === 'rut') p = pk(['khac']); else p = mo[Math.floor(ng * mo.length)];
    }
    rr = TIN.chonDot(p.k); if (!rr) return { loi: 'chon null ' + b + ' ' + p.k };
  }
  return { ket: rr.ket, canh: t.canh_gac, cho: t.cho, hp: t.hp, tp: !!t.tp, dem: nb.T.ngay };
}
const kq = {};
for (const kieu of ['dung', 'sai', 'mu']) for (const [per, agi] of [[0.5, 0.4], [1, 0.9]]) {
  const o = {}; let loi = 0;
  for (let hat = 1; hat <= 300; hat++) { const r = chay(hat, kieu, per, agi); if (r.loi) { loi++; o['LOI ' + r.loi] = (o['LOI ' + r.loi] || 0) + 1; continue; } o[r.ket] = (o[r.ket] || 0) + 1; if (r.tp) o.tp = (o.tp || 0) + 1; }
  kq[kieu + ' AGI' + agi] = o;
}
console.log(JSON.stringify(kq, null, 0).replace(/},/g, '},\n'));
