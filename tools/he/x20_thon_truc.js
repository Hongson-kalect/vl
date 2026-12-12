// Sinh base 13 trục tính cách cho 26 người thôn Thanh Hà từ tag (the_gioi/118 §20, bước 1). Chạy ở gốc repo: node tools/he/x20_thon_truc.js
// Ra: the_gioi/du_lieu/thon_truc.json (xem / sửa tay ở mục `sua`) và demo/thon/data_truc.js (nạp vào thon.html).
// Chưa đổi hành vi: chỉ để hiện chữ tính nết theo trục. Mọi số là số thử.
const fs = require('fs'), path = require('path');
const goc = path.join(__dirname, '../..');
const D = JSON.parse(fs.readFileSync(path.join(goc, 'the_gioi/du_lieu/thon_lat_cat.json'), 'utf8'));

// 13 trục: [id, cực dương, cực âm]; giá trị −100..100, dương = cực đứng trước
const TRUC = [['cham', 'chăm chỉ', 'phóng túng'], ['dam', 'can đảm', 'nhát gan'], ['nhan', 'nhẫn nại', 'nóng nảy'], ['dung', 'bao dung', 'thù dai'],
  ['tu', 'nhân từ', 'tàn bạo'], ['chinh', 'chính trực', 'gian tà'], ['nghia', 'trọng nghĩa', 'cơ hội'], ['quan', 'hợp quần', 'cô độc'],
  ['hao', 'hào phóng', 'tham'], ['thang', 'hiếu thắng', 'điềm đạm'], ['dao', 'cầu đạo', 'hờ hững'], ['ky', 'hiếu kỳ', 'an phận'], ['ngo', 'đa nghi', 'cả tin']];

// tag thôn → [trục, hệ số]; một tag có thể chạm nhiều trục
const TAG = {
  thuong_gia_dinh: [['nghia', .5], ['quan', .3]], hao_phong: [['hao', 1]], da_nghi: [['ngo', 1]], che_cho: [['tu', .5], ['nghia', .5], ['dam', .5]],
  can_cu: [['cham', 1]], chinh_truc: [['chinh', 1]], nhan_tu: [['tu', 1]], nhieu_chuyen: [['quan', .5], ['ky', .5]], trong_nghia: [['nghia', 1]],
  dung_cam: [['dam', 1]], tinh_mat: [['ngo', .5], ['ky', .3]], to_mo: [['ky', 1]], thuong_de_tu: [['tu', .5], ['nghia', .5]], mo_cuong: [['thang', .5], ['dao', .5]],
  hieu_thang: [['thang', 1]], trung_thanh: [['nghia', 1]], co_doc: [['quan', -1]], nong_nay: [['nhan', -1]], tham: [['hao', -1]], co_hoi: [['nghia', -1]],
  nhat_gan: [['dam', -1]], tay_may: [['chinh', -.5], ['hao', -.5]], ai_ky: [['quan', -.5], ['hao', -.5], ['tu', -.3]], so_phien: [['dam', -.5], ['quan', -.5]],
  hu_vinh: [['thang', .4]], hay_ghet: [['dung', -1]], khinh_nguoi: [['tu', -.5], ['dung', -.3], ['quan', -.3]], uc_hiep: [['tu', -1], ['thang', .5], ['chinh', -.5]],
  ta_ac: [['chinh', -1], ['tu', -.5]], am_hiem: [['chinh', -1], ['ngo', .3]]
};
const MOI = ['che_cho', 'nhieu_chuyen', 'uc_hiep', 'so_phien', 'tay_may'];   // cùng trọng số với wTag trong thon.js
const W = [1, .75, .6, .45, .4], cl = (x, a, b) => Math.max(a, Math.min(b, x));
const bam = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h / 4294967296; };

// sửa tay (cộng vào base sau khi sinh); để trống = chưa sửa, người dùng duyệt bảng ở the_gioi/118 §21
const SUA = {};

const loi = [], nguoi = {};
for (const [id, p] of Object.entries(D.npc.nguoi)) {
  const b = Object.fromEntries(TRUC.map(t => [t[0], (bam(id + t[0]) - .5) * 30]));   // lệch riêng ±15 cho khỏi trùng người
  let i = 0;
  p.tag.forEach(k => {
    const w = MOI.includes(k) ? .8 : W[i++] || .4;
    if (!TAG[k]) { loi.push(`${id}: tag ${k} chưa có trong bảng quy đổi`); return; }
    TAG[k].forEach(([t, c]) => b[t] += c * w * 70);
  });
  for (const t in (SUA[id] || {})) b[t] += SUA[id][t];
  nguoi[id] = Object.fromEntries(Object.entries(b).map(([t, v]) => [t, Math.round(90 * Math.tanh(v / 90))]));
}
if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); }

const ra = { _ghi_chu: 'Base 13 trục cho 26 người thôn, sinh bởi tools/he/x20_thon_truc.js từ tag (the_gioi/118 §20–21). Số thử. Sửa tay ở mục SUA trong script.', truc: TRUC, nguoi };
fs.writeFileSync(path.join(goc, 'the_gioi/du_lieu/thon_truc.json'), JSON.stringify(ra, null, 1));
fs.writeFileSync(path.join(goc, 'demo/thon/data_truc.js'), '// SINH TỰ ĐỘNG bởi tools/he/x20_thon_truc.js — không sửa tay\nwindow.THON_TRUC = ' + JSON.stringify({ truc: TRUC, nguoi }) + ';\n');
console.log('không lỗi; ' + Object.keys(nguoi).length + ' người');
// in bảng: mỗi người 3 trục lệch nhất
for (const [id, b] of Object.entries(nguoi)) console.log(id.padEnd(14), Object.entries(b).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 4).map(([t, v]) => { const r = TRUC.find(q => q[0] === t); return (v > 0 ? r[1] : r[2]) + ' ' + Math.abs(v); }).join(' · '));
