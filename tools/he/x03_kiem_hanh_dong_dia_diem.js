// Kiểm + sinh bảng the_gioi/85 từ du_lieu/hanh_dong_dia_diem.json
// Chạy: node tools/he/x03_kiem_hanh_dong_dia_diem.js
// Chỉ đọc 2 JSON, ghi the_gioi/85-hanh-dong-theo-dia-diem.md. Không đụng demo.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const J = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'the_gioi', 'du_lieu', f), 'utf8'));
const H = J('hanh_dong_dia_diem.json'), K = J('khuon_dia_diem.json');
const CO = require('../../demo/he/co_dich.js');   // từ vựng cờ + bộ dịch biểu thức (the_gioi/165 §3.2)
const loi = [], canh = [];
const dm = new Set(Object.keys(K.danh_muc)), moi = new Set(Object.keys(H.loai_dia_diem_moi)), nhom = H.nhom_noi;
const tv = H.tu_vung, ids = new Set();
const noiOK = t => dm.has(t) || moi.has(t) || t.startsWith('~') || /^#(dv|cq|tl|tu|ct|dc|hd)$/.test(t) || (t.startsWith('@') && nhom[t]);
const lamDs = a => (Array.isArray(a.lam) ? a.lam : a.lam ? [a.lam] : []), VIEC = new Set((['hd_co.js', 'tinh_hinh.js', 'lao_cs.js', 'cap_noi.js', 'su_kien_tg.js', 'thu_hoan.js', 'thien_tai.js', 'moi_nguy.js'].map(f => fs.readFileSync(path.join(ROOT, 'demo', 'he', f), 'utf8')).join('\n').match(/^  VIEC\.([a-z_]+) = /gm) || []).map(x => x.trim().slice(5, -2)));
const mo = (a, t) => { if (!tv[a].includes(t)) loi.push(`${a}: giá trị lạ "${t}"`); };
for (const a of H.hanh_dong) {
  if (ids.has(a.id)) loi.push('trùng id ' + a.id); ids.add(a.id);
  for (const k of ['id', 'ten', 'noi', 'nhom', 'nguon_mo', 'tt']) if (a[k] === undefined) loi.push(`${a.id}: thiếu ${k}`);
  if (!a.noi || !a.noi.length) loi.push(`${a.id}: noi rỗng`);
  for (const t of a.noi || []) if (!noiOK(t)) loi.push(`${a.id}: nơi lạ "${t}"`);
  // khuôn 165: hien / lam (chuỗi) và nhanh[].khi là biểu thức cờ; cờ lạ hay viết sai là lỗi
  for (const [t, bt] of [['hien', a.hien], ['lam', typeof a.lam === 'string' ? a.lam : null]].concat((a.nhanh || []).map((n, i) => [`nhanh[${i}].khi`, n.khi]))) if (bt != null) { const e = CO.loi(bt); if (e) loi.push(`${a.id}.${t}: ${e}`); }
  // hành động đã chạy phải có nhóm việc + thứ tự; hành động viết bằng dữ liệu (cu = HDC) phải có việc làm thật và ghi NPC làm bằng gì
  if (a.tt === 'co') { if (!tv.nhom_viec.includes(a.nhom_viec)) loi.push(`${a.id}: nhom_viec lạ "${a.nhom_viec}"`); if (!(a.uu >= 1 && a.uu <= 5)) loi.push(`${a.id}: uu phải 1–5`); }
  if (a.cu === 'HDC') { for (const v of [a].concat(a.nhanh || [])) { if (v.viec && !VIEC.has(v.viec)) loi.push(`${a.id}: không có HDC.VIEC.${v.viec}`); (v.ket || []).forEach(k => { if (!['hp', 'bac', 'hc'].includes(k.loai)) loi.push(`${a.id}: kết quả lạ "${k.loai}"`); }); } if (!a.viec && !a.ket) loi.push(`${a.id}: không làm gì`); if (!a.npc) loi.push(`${a.id}: thiếu npc (NPC làm việc này bằng gì)`); if (typeof a.lam === 'string' && !a.ly) loi.push(`${a.id}: có lam mà thiếu ly (lý do khi khoá)`); }
  mo('nhom', a.nhom); mo('nguon_mo', a.nguon_mo); mo('tt', a.tt); if (a.lap) mo('lap', a.lap);
  if (a.nhom === 'co_ban' && a.nguon_mo !== 'luon') canh.push(`${a.id}: nhóm cơ bản nhưng nguồn mở ≠ luon`);
  if (a.nhom === 'dieu_kien' && a.nguon_mo === 'luon') canh.push(`${a.id}: nhóm điều kiện nhưng nguồn mở = luon`);
  if (a.nhom === 'dieu_kien' && !(a.mo || []).length && !lamDs(a).length) canh.push(`${a.id}: nhóm điều kiện mà không có điều kiện nào`);
}
for (const [al, ds] of Object.entries(nhom)) for (const t of ds) if (!(dm.has(t) || moi.has(t) || t.startsWith('~'))) loi.push(`${al}: thành phần lạ "${t}"`);
// phủ theo loại địa điểm (chỉ tính hành động trừ de_sau)
const phu = {};
const mocPhu = [...dm, ...moi];
for (const l of mocPhu) phu[l] = [];
for (const a of H.hanh_dong) {
  const ls = new Set();
  for (const t of a.noi) (t.startsWith('@') ? nhom[t] : [t]).forEach(x => ls.add(x));
  for (const l of ls) if (phu[l]) phu[l].push(a);
}
const dem = {}; for (const a of H.hanh_dong) dem[a.tt] = (dem[a.tt] || 0) + 1;

const L = [];
L.push('# Hành động tại địa điểm — bảng điều kiện hiển thị — 2026-12-02', '',
  '> **[ĐỀ XUẤT, chưa duyệt; SINH TỰ ĐỘNG]** từ `du_lieu/hanh_dong_dia_diem.json` bằng `tools/he/x03_kiem_hanh_dong_dia_diem.js` (sửa JSON rồi chạy lại, không sửa tay file này). Người dùng 2026-12-02: thời gian chuyển **theo tháng** → chỉ chốt **điều kiện hiển thị**; được gì / tiêu hao gì (chi, kq, hq, lap) là nháp, **cập nhật sau**.', '',
  `Tổng ${H.hanh_dong.length} hành động: ` + Object.entries(dem).map(([k, v]) => `${k} ${v}`).join(', ') + '. (co = đã chạy trong demo; re = thêm được ngay; kiem = cần kiểm hệ sẵn có; de_sau = cần cơ chế mới; trung = đã có hành động thật khác làm việc này. Từ 2026-12-23 chỉ `co` có mặt trong game, còn lại chỉ nằm ở đây chờ nối.)', '',
  '## 1. Quy ước hiển thị',
  '- **Nhóm:** `co_ban` (luôn có tại loại địa điểm) / `dieu_kien` (cần điều kiện). Đây là 2 nhóm hiển thị duy nhất, không chia tab.',
  '- **Nguồn mở:** luon / dieu_kien / thoi_gian / su_kien / bi_mat (chỉ để UI và thiết kế; không là nhóm hiển thị).',
  '- **Mở khóa (`mo`)** = điều kiện để *biết* hành động tồn tại; **Làm (`lam`)** = điều kiện để *bấm* được ngay.',
  '- 4 trạng thái UI: **Available** (mo ✓, lam ✓) · **Locked** (mo ✓, lam ✗, hiện lý do) · **Hidden** (mo ✗, không hiện) · **Unavailable** (đóng cửa / NPC vắng / chặn đường).', '',
  '## 2. Bảng hành động',
  '| id | Tên | Nơi | Nhóm | Nguồn mở | Mở khóa | Điều kiện làm | tt |', '|---|---|---|---|---|---|---|---|');
for (const a of H.hanh_dong)
  L.push(`| \`${a.id}\` | ${a.ten} | ${a.noi.map(t => '`' + t + '`').join(' ')} | ${a.nhom} | ${a.nguon_mo} | ${(a.mo || []).join('; ') || '—'} | ${lamDs(a).join('; ') || '—'} | ${a.tt}${a.cu ? ' · ' + a.cu : ''} |`);
L.push('', '## 3. Phủ theo loại địa điểm (hành động không tính de_sau)',
  '| Loại | Số | Hành động |', '|---|---|---|');
const trong = [];
for (const l of mocPhu) {
  const as = phu[l].filter(a => a.tt !== 'de_sau');
  const ten = (K.danh_muc[l] && K.danh_muc[l].ten) || H.loai_dia_diem_moi[l] || l;
  L.push(`| \`${l}\` ${ten}${moi.has(l) ? ' *(mới)*' : ''} | ${as.length} | ${as.map(a => a.id).join(', ') || '—'} |`);
  if (!as.length) trong.push(l);
}
L.push('', `Loại chưa có hành động nào (đa số chỉ là điểm đi qua hoặc hành động nằm ở thế lực cụ thể): ${trong.map(x => '`' + x + '`').join(', ') || 'không'}.`);
L.push('', '## 4. Hành động de_sau (không nạp; ghi §6 "Để sau")', '| id | Tên | Chờ |', '|---|---|---|');
for (const a of H.hanh_dong.filter(a => a.tt === 'de_sau')) L.push(`| \`${a.id}\` | ${a.ten} | ${a.ghi || ''} |`);
L.push('', '## 5. Cần kiểm (tt = kiem)', '| id | Tên | Kiểm gì |', '|---|---|---|');
for (const a of H.hanh_dong.filter(a => a.tt === 'kiem')) L.push(`| \`${a.id}\` | ${a.ten} | ${a.ghi || ''} |`);
L.push('', '## 6. Việc kế', '- Duyệt bảng điều kiện (2, 3). Các hành động `co` trong demo vẫn chạy bằng `DD_ACT` viết cứng (demo.js, he/*.js); nối dữ liệu này vào demo là bước 3 luồng mới, sau khi chốt cơ chế tháng.',
  '- Cập nhật chi / kq / hq / lap khi cơ chế thời gian theo tháng xong.');
fs.writeFileSync(path.join(ROOT, 'the_gioi', '85-hanh-dong-theo-dia-diem.md'), L.join('\n') + '\n');
// xuất nhóm hiển thị (co_ban / dieu_kien) cho demo: khoá DD_ACT -> nhóm (chỉ hành động có cu = 'DD_ACT.<khoá>')
const nhomDD = {};   // chỉ hành động có thật
for (const a of H.hanh_dong.filter(a => a.tt === 'co')) { const m = /^DD_ACT\.([a-z_0-9]+)/.exec(a.cu || ''); if (m && !nhomDD[m[1]]) nhomDD[m[1]] = a.nhom; }
// xuất khuôn (bước 1.2): uu, viec (nhóm việc), lam / hien là biểu thức cờ của hành động cũ; moi = hành động chạy thẳng từ dữ liệu
const xuat = { nhom: nhomDD, uu: {}, viec: {}, dk: {}, moi: [], gop: H.gop_loai, ban_sac: H.ban_sac };
for (const a of H.hanh_dong.filter(a => a.tt === 'co')) {
  const m = /^DD_ACT\.([a-z_0-9]+)/.exec(a.cu || ''), k = m ? m[1] : a.cu === 'HDC' ? 'hd_' + a.id : null; if (!k) continue;
  if (!(k in xuat.uu)) { xuat.uu[k] = a.uu; xuat.viec[k] = a.nhom_viec; }
  nhomDD[k] = nhomDD[k] || a.nhom;
  if (a.cu === 'HDC') xuat.moi.push({ id: a.id, ten: a.ten, noi: a.noi.flatMap(t => nhom[t] || [t]) /* nhóm @ bung ra tại đây, game không biết nhóm */, hien: a.hien, lam: a.lam, ly: a.ly, tip: a.kq, gio: (a.chi || {}).gio || 0, cd: a.lap === 'chu_ky' ? 1 : undefined, viec: a.viec, ket: a.ket, nhanh: a.nhanh });
  else if (a.hien || typeof a.lam === 'string') xuat.dk[k] = { hien: a.hien, lam: typeof a.lam === 'string' ? a.lam : undefined, ly: a.ly };
}
// hành động chưa có tác dụng KHÔNG xuất vào game nữa (bước 1.1, the_gioi/159 §3.3)
fs.writeFileSync(path.join(ROOT, 'demo', 'data_hd_dd.js'), '/* SINH TỰ ĐỘNG bởi tools/he/x03_kiem_hanh_dong_dia_diem.js từ du_lieu/hanh_dong_dia_diem.json */\nwindow.HD_DD = ' + JSON.stringify(xuat) + ';\n');
// toàn bộ hành động cho trang xem bản đồ (demo/xem_ban_do.html): kể cả de_sau; noi đã mở rộng nhóm @
fs.mkdirSync(path.join(ROOT, 'demo', 'xem'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'demo', 'xem', 'data_hd_all.js'), '/* SINH TỰ ĐỘNG bởi tools/he/x03_kiem_hanh_dong_dia_diem.js */\nwindow.HD_ALL = ' + JSON.stringify({ tu_vung: tv, hd: H.hanh_dong.map(a => ({ id: a.id, ten: a.ten, noi: [...new Set(a.noi.flatMap(t => t[0] === '@' ? nhom[t] : [t]))], nhom: a.nhom, nguon_mo: a.nguon_mo, mo: a.mo || [], lam: a.lam || [], tt: a.tt, cu: a.cu || '', ghi: a.ghi || '' })) }) + ';\n');
console.log('hành động', H.hanh_dong.length, JSON.stringify(dem));
console.log('LỖI', loi.length); loi.forEach(x => console.log(' -', x));
console.log('CẢNH BÁO', canh.length); canh.forEach(x => console.log(' -', x));
console.log('loại không hành động:', trong.join(' '));
process.exit(loi.length ? 1 : 0);
