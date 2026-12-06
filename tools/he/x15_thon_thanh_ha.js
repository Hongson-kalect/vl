// Kiểm bản nháp chặng đầu "thôn Thanh Hà" và sinh phụ lục the_gioi/113a (the_gioi/113).
// Chạy: node tools/he/x15_thon_thanh_ha.js
const fs = require('fs'), path = require('path');
const goc = path.join(__dirname, '..', '..');
const D = JSON.parse(fs.readFileSync(path.join(goc, 'the_gioi/du_lieu/thon_thanh_ha.json'), 'utf8'));
const W = require(path.join(goc, 'game/data.js'));
const loi = [];
const nguoi = new Map(D.nguoi.map(p => [p.id, p])), noi = new Map(D.dia_diem.map(d => [d[0], d])), gd = new Map(D.giai_doan.map(g => [g[0], g]));
const cu = new Map(W.npcs.map(n => [n.id, n]));
const dat = new Map(), doc = new Set(), soSK = new Map();
for (const e of D.su_kien) {
  if (!noi.has(e.noi)) loi.push(`${e.id}: nơi lạ ${e.noi}`);
  if (!gd.has(e.gd)) loi.push(`${e.id}: giai đoạn lạ ${e.gd}`);
  for (const id of e.ng) { if (!nguoi.has(id)) loi.push(`${e.id}: người lạ ${id}`); soSK.set(id, (soSK.get(id) || 0) + 1); }
  for (const c of e.can) doc.add(c.replace('!', ''));
  for (const c of e.chon) { if (!c[2]) loi.push(`${e.id}: lựa chọn «${c[0]}» thiếu hậu quả`); if (!c[3].length) loi.push(`${e.id}: lựa chọn «${c[0]}» không đặt cờ`); for (const f of c[3]) { if (!dat.has(f)) dat.set(f, []); dat.get(f).push(e.id); } }
}
for (const f of doc) if (!dat.has(f)) loi.push(`cờ ${f}: sự kiện cần nhưng không lựa chọn nào đặt`);
for (const p of D.nguoi) {
  if (!cu.has(p.id)) loi.push(`${p.id}: không có trong game/data.js`);
  if ((soSK.get(p.id) || 0) < 2) loi.push(`${p.ten}: chỉ có mặt trong ${soSK.get(p.id) || 0} sự kiện`);
  if (p.dem) { doc.add(p.dem[0]); if (!dat.has(p.dem[0])) loi.push(`${p.ten}: đóng góp đêm công cần cờ ${p.dem[0]} nhưng không ai đặt`); }
  if (p.nac < 2 || p.nac > 5) loi.push(`${p.ten}: nấc ${p.nac} ngoài khoảng 2–5`);
}
for (const f of dat.keys()) if (!doc.has(f) && !D.he_qua[f]) loi.push(`cờ ${f}: đặt ra nhưng không ai dùng (${dat.get(f).join(',')})`);
for (const f of Object.keys(D.he_qua)) if (!dat.has(f)) loi.push(`he_qua ${f}: không lựa chọn nào đặt`);
const lien = W.rels.filter(r => nguoi.has(r[0]) && nguoi.has(r[1])).map(r => [r[0], r[1], r[2], 0]).concat(D.lien_moi.map(r => [r[0], r[1], r[2], 1]));
for (const r of lien) if (!nguoi.has(r[0]) || !nguoi.has(r[1])) loi.push('liên lạ ' + r.join(' '));
for (const p of D.nguoi) if (!lien.some(r => r[0] === p.id || r[1] === p.id)) loi.push(`${p.ten}: không có liên hệ nào`);

const TC = { cap: 'cấp trên – dưới', haohuu: 'bạn', thu: 'thù', huyet: 'ruột thịt', thaytro: 'thầy trò', ketnghia: 'kết nghĩa' };
const tenN = id => nguoi.get(id).ten;
let md = '# 113a — Phụ lục thôn Thanh Hà (sinh tự động, đừng sửa tay)\n\nNguồn: `du_lieu/thon_thanh_ha.json` → `node tools/he/x15_thon_thanh_ha.js`.\n\n## Người\n\n| Người (nấc) | Nhà | Vai trong game | Muốn | Giấu | Mất người này | Đêm công góp (cờ) | Theo lên Trấn | Liên hệ |\n|---|---|---|---|---|---|---|---|---|\n';
for (const p of D.nguoi) {
  const l = lien.filter(r => r[0] === p.id || r[1] === p.id).map(r => `${tenN(r[0] === p.id ? r[1] : r[0])} (${TC[r[2]] || r[2]}${r[3] ? ', mới' : ''})`);
  md += `| **${p.ten}** (${p.nac}) | ${p.ho} | ${p.vai} | ${p.muon} | ${p.giau} | ${p.mat} | ${p.dem[1]} \`${p.dem[0]}\` | ${p.tran} | ${l.join('; ')} |\n`;
}
md += '\n## Sự kiện\n';
for (const [g, ten] of D.giai_doan) {
  md += `\n### ${ten}\n`;
  for (const e of D.su_kien.filter(e => e.gd === g)) {
    md += `\n**${e.id} · ${e.ten}** — ${noi.get(e.noi)[1]} · ${e.ng.map(tenN).join(', ')}${e.can.length ? ` · cần: ${e.can.join(', ')}` : ''}\n\n${e.the}\n\n`;
    for (const c of e.chon) md += `- «${c[0]}»${c[1] ? ` *(cần: ${c[1]})*` : ''} → ${c[2]} \`${c[3].join('` `')}\`\n`;
  }
}
md += '\n## Cờ và nơi dùng\n\n| Cờ | Đặt ở | Tác dụng |\n|---|---|---|\n';
for (const [f, ds] of [...dat].sort()) {
  const d = [].concat(D.su_kien.filter(e => e.can.some(c => c.replace('!', '') === f)).map(e => (e.can.includes('!' + f) ? 'chặn ' : 'mở ') + e.id), D.nguoi.filter(p => p.dem[0] === f).map(p => 'đêm công: ' + p.ten), D.he_qua[f] ? [D.he_qua[f]] : []);
  md += `| \`${f}\` | ${[...new Set(ds)].join(', ')} | ${d.join('; ')} |\n`;
}
fs.writeFileSync(path.join(goc, 'the_gioi/113a-phu-luc-thon-thanh-ha.md'), md);
const dem = k => D.su_kien.filter(e => e.id[0] === k).length;
console.log(`người ${D.nguoi.length} · liên hệ ${lien.length} (mới ${D.lien_moi.length}) · sự kiện ${D.su_kien.length} (mạch chính ${dem('C')}, trong thôn ${dem('H')}, ngoài thôn ${dem('N')}) · lựa chọn ${D.su_kien.reduce((s, e) => s + e.chon.length, 0)} · cờ ${dat.size}`);
console.log('sự kiện/người ít nhất', Math.min(...D.nguoi.map(p => soSK.get(p.id) || 0)));
console.log(loi.length ? `LỖI ${loi.length}:\n` + loi.join('\n') : 'không lỗi liên kết');
process.exitCode = loi.length ? 1 : 0;
