// Xuất dữ liệu tài nguyên cho game (demo/he/thu_thap.js): điểm tài nguyên + bảng nguyên liệu. Nguồn: x08. Chạy: node tools/he/x14_xuat_tai_nguyen_game.js
const fs = require('fs'), path = require('path');
const DL = path.join(__dirname, '..', '..', 'the_gioi', 'du_lieu');
const TN = JSON.parse(fs.readFileSync(path.join(DL, 'tai_nguyen_phan_bo.json'), 'utf8'));
const NL = JSON.parse(fs.readFileSync(path.join(DL, 'nguyen_lieu.json'), 'utf8')).nguyen_lieu;
const nl = {}; NL.forEach(r => { nl[r.id] = { t: r.ten, d: r.dai, h: r.do_hiem, e: r.nguyen_to || '', m: r.mau_co_the_co, g: r.nhom }; });
// tam_dd: điểm có món dải 4–5 tạm đặt ở Đại Dực, dời về nước có thế mạnh khi mở nước đó (the_gioi/172 §3.6)
const NEN = JSON.parse(fs.readFileSync(path.join(DL, 'dai_nen.json'), 'utf8')), tamDD = p => (p.quoc_gia === 'dai_duc' || NEN.bien_ngoai.includes(p.nut)) && p.tai_nguyen.some(t => nl[t.id].d >= 4);
const diem = TN.diem.map(p => ({ ...(tamDD(p) ? { tam_dd: 1 } : {}), id: p.id, l: p.loai, n: p.nut, x: p.x, y: p.y, r: p.pham_vi, q: p.quy_mo, tl: p.tru_luong || 0, nl: p.tai_nguyen.map(t => [t.id, t.cuong_do]) }));
// Dời món bậc ≥ 3 ở Đại Dực sang nơi có yêu thú đủ bậc, để nó sinh được (the_gioi/193 §7.4, người dùng chốt 2026-12-28).
// Ngưỡng: bậc 3 cần thú bậc 1, bậc 4 cần 2, bậc 5 cần 3 (bậc thú lúc đầu ván). Điểm chỉ có một món thì dời cả điểm; điểm nhiều món thì dời riêng món đó.
const DOI_DIEM = { 'TN-PL-DR-T4-004-vung_duoc': 'VY-12', 'TN-PL-DR-T4-002-vung_duoc': 'VY-14', 'TN-PL-DR-T4-013-vung_duoc': 'VY-15', 'TN-PL-DR-T4-006-vung_duoc': 'VY-14', 'TN-NODE_38-dia_bao': 'VY-14', 'TN-NODE_06-dia_bao': 'VY-06' };
const DOI_MON = [['TN-PL-DR-T4-021-vung_duoc', 'NL-D025', 'TN-VY-14-vung_duoc'], ['TN-PL-DR-T4-015-vung_duoc', 'NL-D019', 'TN-VY-12-vung_duoc']];
const theo = id => { const p = diem.find(x => x.id === id); if (!p) throw new Error('không có điểm ' + id); return p; };
const TOA = { 'VY-06': [56, 22], 'VY-12': [38, 66], 'VY-14': [56, 34], 'VY-15': [60, 27] };
for (const [id, n] of Object.entries(DOI_DIEM)) Object.assign(theo(id), { n, x: TOA[n][0], y: TOA[n][1] });
for (const [tu, mon, den] of DOI_MON) { const a = theo(tu), b = theo(den), m = a.nl.find(z => z[0] === mon); if (!m) throw new Error(tu + ' không có ' + mon); a.nl = a.nl.filter(z => z !== m); const c = b.nl.find(z => z[0] === mon); if (c) c[1] += m[1]; else b.nl.push(m); }
const dd = TN.don_dien.map(d => ({ n: d.nut, ns: d.nang_suat, nl: d.trong_duoc.map(t => [t.id, t.cuong_do]) }));
fs.writeFileSync(path.join(__dirname, '..', '..', 'demo', 'data_tai_nguyen_game.js'), '/* Sinh bởi tools/he/x14_xuat_tai_nguyen_game.js từ tai_nguyen_phan_bo.json — đừng sửa tay. */\nwindow.TN = ' + JSON.stringify({ nl, diem, dd }) + ';\n');
console.log('điểm', diem.length, 'đồn điền', dd.length, 'nl', Object.keys(nl).length);
