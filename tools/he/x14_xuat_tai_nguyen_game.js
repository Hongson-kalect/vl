// Xuất dữ liệu tài nguyên cho game (demo/he/thu_thap.js): điểm tài nguyên + bảng nguyên liệu. Nguồn: x08. Chạy: node tools/he/x14_xuat_tai_nguyen_game.js
const fs = require('fs'), path = require('path');
const DL = path.join(__dirname, '..', '..', 'the_gioi', 'du_lieu');
const TN = JSON.parse(fs.readFileSync(path.join(DL, 'tai_nguyen_phan_bo.json'), 'utf8'));
const NL = JSON.parse(fs.readFileSync(path.join(DL, 'nguyen_lieu.json'), 'utf8')).nguyen_lieu;
const nl = {}; NL.forEach(r => { nl[r.id] = { t: r.ten, d: r.dai, h: r.do_hiem, e: r.nguyen_to || '', m: r.mau_co_the_co, g: r.nhom }; });
// tam_dd: điểm có món dải 4–5 tạm đặt ở Đại Dực, dời về nước có thế mạnh khi mở nước đó (the_gioi/172 §3.6)
const NEN = JSON.parse(fs.readFileSync(path.join(DL, 'dai_nen.json'), 'utf8')), tamDD = p => (p.quoc_gia === 'dai_duc' || NEN.bien_ngoai.includes(p.nut)) && p.tai_nguyen.some(t => nl[t.id].d >= 4);
const diem = TN.diem.map(p => ({ ...(tamDD(p) ? { tam_dd: 1 } : {}), id: p.id, l: p.loai, n: p.nut, x: p.x, y: p.y, r: p.pham_vi, q: p.quy_mo, tl: p.tru_luong || 0, nl: p.tai_nguyen.map(t => [t.id, t.cuong_do]) }));
const dd = TN.don_dien.map(d => ({ n: d.nut, ns: d.nang_suat, nl: d.trong_duoc.map(t => [t.id, t.cuong_do]) }));
fs.writeFileSync(path.join(__dirname, '..', '..', 'demo', 'data_tai_nguyen_game.js'), '/* Sinh bởi tools/he/x14_xuat_tai_nguyen_game.js từ tai_nguyen_phan_bo.json — đừng sửa tay. */\nwindow.TN = ' + JSON.stringify({ nl, diem, dd }) + ';\n');
console.log('điểm', diem.length, 'đồn điền', dd.length, 'nl', Object.keys(nl).length);
