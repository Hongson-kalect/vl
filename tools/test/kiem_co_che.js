// Soát CO-CHE-GAME.md: mọi file mã game nạp phải có mặt, tên file và link phải đúng. Chạy: node tools/test/kiem_co_che.js (kiem_duet.js cũng gọi).
'use strict';
const fs = require('fs'), path = require('path'), GOC = path.join(__dirname, '../..');
const soat = () => {
  const md = fs.readFileSync(path.join(GOC, 'CO-CHE-GAME.md'), 'utf8'), html = fs.readFileSync(path.join(GOC, 'demo/index.html'), 'utf8'), loi = [];
  // dữ liệu và danh sách ảnh sinh tự động: không phải cơ chế
  const BO = /(^|\/)(data|data_he|data_loi|data_hd_dd|hinh_dong|index|index2|goi|cv_role|chan_dung2\/(lien\/)?d)\.js$/;
  const nap = [...new Set([...html.matchAll(/([\w./-]+\.js)/g)].map(m => m[1]))].filter(f => fs.existsSync(path.join(GOC, 'demo', f)));
  const ten = new Set(nap.map(f => path.basename(f))), co = new Set([...md.matchAll(/`([\w-]+\.js)`/g)].map(m => m[1]));
  nap.forEach(f => { if (!BO.test(f) && !co.has(path.basename(f))) loi.push('game nạp demo/' + f + ' nhưng CO-CHE-GAME.md chưa nhắc tới'); });
  co.forEach(t => { if (!ten.has(t)) loi.push('CO-CHE-GAME.md ghi `' + t + '` nhưng game không nạp file này'); });
  for (const m of md.matchAll(/\]\(([^)#]+)\)/g)) if (!fs.existsSync(path.join(GOC, m[1]))) loi.push('link hỏng: ' + m[1]);
  md.split('\n').forEach((l, i) => { if (/^\| \*\*/.test(l) && !/[✅◐⬜]/.test(l)) loi.push('dòng ' + (i + 1) + ' thiếu tình trạng'); });
  return { loi, file: nap.length };
};
module.exports = soat;
if (require.main === module) { const k = soat(); k.loi.forEach(x => console.log(' - ' + x)); console.log(k.loi.length ? 'LỖI ' + k.loi.length : 'ĐẠT CO-CHE-GAME.md (' + k.file + ' file mã)'); process.exit(k.loi.length ? 1 : 0); }
