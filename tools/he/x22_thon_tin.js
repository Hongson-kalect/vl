// Kiểm thon_trai_tin.json và sinh demo/thon/data_tin.js (the_gioi/120 §16, P1). Chạy ở gốc repo: node tools/he/x22_thon_tin.js
const fs = require('fs'), path = require('path');
const goc = path.join(__dirname, '../..');
const J = JSON.parse(fs.readFileSync(path.join(goc, 'the_gioi/du_lieu/thon_trai_tin.json'), 'utf8'));
const TRUC = ['cham', 'dam', 'nhan', 'dung', 'tu', 'chinh', 'nghia', 'quan', 'hao', 'thang', 'dao', 'ky', 'ngo'];
const loi = [];
for (const k of Object.keys(J.cf.do_dung)) { if (!(k in J.nguon)) loi.push(`nguồn ${k} thiếu tên`); if (!(k in J.cf.do_tin)) loi.push(`nguồn ${k} thiếu độ tin`); if (J.cf.do_dung[k] < 0 || J.cf.do_dung[k] > 1) loi.push(`nguồn ${k}: độ đúng ngoài 0–1`); }
for (const l of J.lau_la) for (const k of Object.keys(l.lech)) if (!TRUC.includes(k)) loi.push(`${l.id}: trục lạ ${k}`);
const ids = J.lau_la.map(l => l.id);
for (const [id, d] of Object.entries(J.tin)) {
  if (!['co_dinh', 'quan_sat', 'tan_noi'].includes(d.loai)) loi.push(`${id}: loại lạ ${d.loai}`);
  if (![null, 'canh', 'ngay'].includes(d.han)) loi.push(`${id}: hạn lạ ${d.han}`);
  if (Array.isArray(d.gia_tri)) d.gia_tri.forEach(v => { if (!d.text[String(v)]) loi.push(`${id}: thiếu lời cho giá trị ${v}`); });
  else if (d.gia_tri === 'ngay' || d.gia_tri === 'lau_la_gac') { if (!d.text['*']) loi.push(`${id}: thiếu lời mẫu *`); } else loi.push(`${id}: gia_tri lạ`);
}
for (const [n, ds] of Object.entries(J.viec || {})) for (const v of ds) { if (!v.rl || !v.id || !v.ten) loi.push(`việc ${n}/${v.id}: thiếu rl/id/ten`); if (v.gia && !(v.gia in J.cf.rl)) loi.push(`việc ${v.id}: gia ${v.gia} không có trong cf.rl`); }
if (new Set(ids).size !== ids.length) loi.push('lâu la trùng id');
if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(goc, 'demo/thon/data_tin.js'), '// SINH TỰ ĐỘNG bởi tools/he/x22_thon_tin.js từ the_gioi/du_lieu/thon_trai_tin.json — không sửa tay\nwindow.THON_TIN = ' + JSON.stringify({ cf: J.cf, nguon: J.nguon, lau_la: J.lau_la, tin: J.tin, viec: J.viec, ban_do: J.ban_do }) + ';\n');
console.log(`không lỗi; ${Object.keys(J.tin).length} tin, ${J.lau_la.length} lâu la; đã ghi demo/thon/data_tin.js`);
