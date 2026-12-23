// x32_noi_kin.js: độ kín của nơi ở Đại Dực (the_gioi/158 §3.1, đợt A1) -> the_gioi/du_lieu/noi_kin.json. Sinh xong chạy x01.
// Chạy: node tools/he/x32_noi_kin.js. Đọc demo/data.js, cả bản đầy đủ lẫn bản thử ?dd=1 (nơi đã gộp nút). Không sửa data.js.
//   kin 0 công khai (vẫn có thể cần quyền vào: lo_khoa giữ nguyên) · 1 người trong nghề / người quen mới biết · 2 bí mật thật.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');

const LUAT = [                          // luật đầu tiên khớp mã nơi thì dùng; không khớp: hien 'an' -> 1, còn lại 0
  { re: /^nha_dan/, kin: 0 },           // nhà có chủ là riêng tư, không phải bí mật
  { re: /cho_den|quay_tin/, kin: 1 },
  { re: /dia_dao|loi_thoat|mat_that|huyet_quan|thap_lam/, kin: 2 }
];
const CHU = { 'NODE_01:dt:dia_dao_hoang_thanh': 'C0-02' };   // chủ nơi kín 2 khi không suy được từ nơi / nút
const KDB = { NODE_06: 'hac_thi', NODE_07: 'sao_huyet', NODE_38: 'cam_dia' };   // §3.3: vai 3 khu đặc thù

const nap = dd => {
  const c = { console, location: { search: dd ? '?dd=1' : '' }, document: { querySelector: () => null, addEventListener() {} } };
  c.window = c; vm.createContext(c);
  for (const f of ['demo/data.js', 'demo/data_he.js', 'demo/dd/dai_duc.js'])
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8') + (f === 'demo/data.js' ? ';window.DATA=DATA;' : ''), c, { filename: f });
  return c.DATA;
};
const day = nap(false), thu = nap(true);
const nutDD = new Set(day.ban_do.nut.filter(n => n.quoc_gia === 'dai_duc').map(n => n.id).concat(thu.ban_do.nut.map(n => n.id)));

const kin = {}, chu = {}, dem = [0, 0, 0], loi = [];
for (const D of [day, thu]) {
  const nut = Object.fromEntries(D.ban_do.nut.map(n => [n.id, n]));
  for (const id of nutDD) {
    if (!nut[id]) continue;
    for (const d of ((D.dia_diem[id] || {}).dia_diem || [])) {
      const khoa = id + ':' + d.id, l = LUAT.find(x => x.re.test(d.id)), v = l ? l.kin : d.hien === 'an' ? 1 : 0;
      if (khoa in kin) continue;
      if (!v && d.hien !== 'an') continue;   // công khai từ đầu: khỏi ghi
      kin[khoa] = v; dem[v]++;
      if (v === 2) { const k = CHU[khoa] || d.the_luc || (nut[id].the_luc || [])[0]; if (k) chu[khoa] = k; else loi.push(khoa + ': nơi kín 2 không có chủ'); }
    }
  }
}
if (loi.length) { console.error(loi.join('\n')); process.exit(1); }
const sap = o => Object.fromEntries(Object.keys(o).sort().map(k => [k, o[k]]));
const ra = { ghi_chu: 'Sinh bởi tools/he/x32_noi_kin.js (the_gioi/158 A1). Nơi không ghi ở đây: kín 0 nếu hien khác an.',
  nut: [...nutDD].sort(), kin: sap(kin), chu: sap(chu), vai_khu: KDB };
fs.writeFileSync(path.join(ROOT, 'the_gioi', 'du_lieu', 'noi_kin.json'), JSON.stringify(ra, null, 1) + '\n');
console.log(`noi_kin.json: ${nutDD.size} nút, ghi ${Object.keys(kin).length} nơi (kín 0: ${dem[0]}, kín 1: ${dem[1]}, kín 2: ${dem[2]})`);
