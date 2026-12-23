// x28_xuat_loi.js: gom the_gioi/du_lieu/loi/vi/*.json + xung_ho.json → demo/data_loi.js (window.DATA_LOI). the_gioi/166 §3.8.
// Chạy: node tools/he/x28_xuat_loi.js   (lỗi thì không ghi, exit 1). Lời nhân vật Cxx.json kiểm riêng bằng x28_kiem_loi.js trước khi nộp.
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.resolve(__dirname, '..', '..'), LOI = path.join(ROOT, 'the_gioi', 'du_lieu', 'loi');
const doc = f => JSON.parse(fs.readFileSync(f, 'utf8')), loi = [], ra = { chu: {}, muc: {}, xung: doc(path.join(LOI, 'xung_ho.json')).luat };
const vi = path.join(LOI, 'vi'), KHOA = /^[a-z0-9_]+(\.[a-z0-9_]+)*$/;
for (const f of fs.readdirSync(vi).filter(f => f.endsWith('.json')).sort()) {
  const j = doc(path.join(vi, f));
  for (const k in j.chu || {}) { if (!KHOA.test(k)) loi.push(`${f}: khoá sai dạng «${k}»`); if (ra.chu[k] != null) loi.push(`${f}: khoá trùng «${k}»`); if (!j.chu[k]) loi.push(`${f}: «${k}» rỗng`); ra.chu[k] = j.chu[k]; }
  for (const m of j.muc || []) { if (!KHOA.test(m.khoa)) loi.push(`${f}: khoá sai dạng «${m.khoa}»`); (ra.muc[m.khoa] = ra.muc[m.khoa] || []).push(Object.assign({ cau: m.cau }, m.khi ? { khi: m.khi } : {}, m.nang && m.nang !== 1 ? { nang: m.nang } : {})); }
}
// khoá dùng trong mã phải có trong kho (khoá viết liền trong LOI.t('…'); khoá ghép lúc chạy thì ca kiểm lo)
const quet = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? quet(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []));
for (const f of ['he', 'ui', 'dd'].flatMap(d => quet(path.join(ROOT, 'demo', d)))) for (const m of fs.readFileSync(f, 'utf8').matchAll(/LOI\.t\('([a-z0-9_.]+)'\s*[,)]/g)) if (ra.chu[m[1]] == null) loi.push(`${path.basename(f)}: dùng khoá chưa có «${m[1]}»`);
if (loi.length) { console.log('LỖI:\n  ' + loi.join('\n  ')); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'demo', 'data_loi.js'), '// SINH TỰ ĐỘNG bởi tools/he/x28_xuat_loi.js từ the_gioi/du_lieu/loi — KHÔNG sửa tay\nwindow.DATA_LOI = ' + JSON.stringify(ra) + ';\n');
console.log(`data_loi.js: ${Object.keys(ra.chu).length} khoá chữ, ${Object.keys(ra.muc).length} khoá lời nhân vật, ${ra.xung.length} luật xưng hô`);
