/* x28_kiem_loi.js — kiểm một file lời thoại theo the_gioi/loi_thoai/00-quy-uoc-chung.md và khoa.json (the_gioi/166).
   Dùng: node tools/he/x28_kiem_loi.js the_gioi/du_lieu/loi/vi/C03.json [file khác…]
   Lỗi (exit 1): JSON hỏng, khoá lạ, khi sai, biến lạ, chữ số, quá dài, thiếu mục chung, thiếu biến thể, câu trùng.
   Cảnh báo: biến thể cùng chữ mở đầu, từ cấm mềm, xưng hô người nghe viết tay. Mọi ngưỡng: TẠM. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const KHOA = JSON.parse(fs.readFileSync(path.join(ROOT, 'the_gioi', 'loi_thoai', 'khoa.json'), 'utf8'));
const TAG = 'chinh_truc ta_ac trong_nghia nhan_tu tan_bao am_hiem dung_cam nhat_gan hieu_thang nong_nay nhan_nai tham tham_vo hao_phong hu_vinh ai_ky khinh_nguoi mo_cuong co_hoi da_nghi tinh_mat hay_ghet trung_thanh cuong_tin giu_mon thuong_de_tu thuong_gia_dinh can_cu phong_tung chung_tinh to_mo cau_dao co_doc'.split(' ');
const TP = 'ma_dao sat_thu quan_nhan tang_nhan dao_si doc_su tho_san thuyen_nhan hai_tac nho_si hoang_toc lang_nhan co_quan_su khat_cai thuong_nhan cong_tu phu_quy thu_cong binh_dan vo_nhan quan_lai y_gia giang_ho son_tac tai_mat vo_danh'.split(' ');
const TD = ['thu_dich', 'lanh_nhat', 'trung_lap', 'than_thien', 'tin_can'];
const NGHE = ['co_danh', 'truy_na', 'cung_mon', 'nac_cao', 'nac_thap', 'la_mat'];
const BIEN = ['toi', 'Toi', 'ban', 'Ban', 'ten', 'ten_ban', 'noi', 'nut', 'nut_ke', 'mon', 'gia', 'the_luc', 'nguoi', 'thu', 'su_kien', 'mua', 'nghe'];
const DAI = { C06: 220, C10: 220 };          // ký tự tối đa; còn lại 120
const NGUOI_KE = ['C01', 'C02', 'C06', 'C07', 'C10'];
const CAM_MEM = [/\bok\b/i, /xịn/i, /\bnha\b/i, /cảm xúc tiêu cực/i, /cơ chế/i, /thanh (đói|tâm lực|tu)/i, /%/];
const XH_TAY = /(huynh đài|cô nương|đại hiệp|nữ hiệp|công tử|tiểu thư)/i;

function kiemKhi(khi, co, loi) {
  if (!khi) return;
  const t = khi.replace(/&&|\|\||[()!]/g, ' ').split(/\s+/).filter(Boolean);
  for (const a of t) {
    let m;
    if ((m = a.match(/^td(==|>=|<=)(\w+)$/))) { if (!TD.includes(m[2])) loi.push(`khi: mức thái độ lạ «${m[2]}»`); continue; }
    if ((m = a.match(/^ta\.(\w+)$/))) { if (!TAG.includes(m[1])) loi.push(`khi: tag lạ «${m[1]}»`); continue; }
    if ((m = a.match(/^ta\.than_phan==(\w+)$/))) { if (!TP.includes(m[1])) loi.push(`khi: thân phận lạ «${m[1]}»`); continue; }
    if (/^ta\.gioi==(nam|nu)$/.test(a) || /^ta\.tuoi==(lao|lon)$/.test(a) || /^mua==(xuan|ha|thu|dong)$/.test(a)) continue;
    if ((m = a.match(/^nghe\.(\w+)$/))) { if (!NGHE.includes(m[1])) loi.push(`khi: «nghe.${m[1]}» lạ`); continue; }
    if ((m = a.match(/^co\.(\w+)$/))) { if (!co.includes(m[1])) loi.push(`khi: cờ «${m[1]}» không có trong danh sách của cụm`); continue; }
    loi.push(`khi: mẩu lạ «${a}»`);
  }
  let d = 0; for (const ch of khi) { if (ch === '(') d++; if (ch === ')') d--; if (d < 0) break; } if (d !== 0) loi.push('khi: ngoặc lệch');
}

function kiem(f) {
  const loi = [], canh = [];
  let j; try { j = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return { loi: ['JSON hỏng: ' + e.message], canh }; }
  const C = KHOA[j.cum]; if (!C) return { loi: [`cum «${j.cum}» không có trong khoa.json`], canh };
  if (!Array.isArray(j.muc)) return { loi: ['thiếu mảng muc'], canh };
  const max = DAI[j.cum] || 120, thay = new Set(), chung = {};
  j.muc.forEach((m, i) => {
    const o = `muc[${i}] ${m.khoa}`;
    if (!C.khoa.includes(m.khoa)) loi.push(`${o}: khoá không có trong bản giao việc`);
    const L = []; kiemKhi(m.khi || '', C.co, L); L.forEach(x => loi.push(`${o}: ${x}`));
    if (!Array.isArray(m.cau) || !m.cau.length) { loi.push(`${o}: cau rỗng`); return; }
    if (!m.khi) chung[m.khoa] = (chung[m.khoa] || 0) + m.cau.length;
    const dau = {};
    m.cau.forEach((c, k) => {
      const oc = `${o} cau[${k}]`;
      for (const b of (c.match(/\{([^}]*)\}/g) || [])) if (!BIEN.includes(b.slice(1, -1))) loi.push(`${oc}: biến lạ ${b}`);
      if (/\d/.test(c.replace(/\{[^}]*\}/g, ''))) loi.push(`${oc}: có chữ số`);
      if (c.length > max) loi.push(`${oc}: dài ${c.length} > ${max} ký tự`);
      const kh = c.trim().toLowerCase(); if (thay.has(kh)) loi.push(`${oc}: câu trùng`); thay.add(kh);
      const w = kh.split(/\s+/)[0]; if (dau[w]) canh.push(`${o}: hai biến thể cùng mở đầu «${w}»`); dau[w] = 1;
      CAM_MEM.forEach(r => { if (r.test(c)) canh.push(`${oc}: có từ nên tránh (${r})`); });
      if (!NGUOI_KE.includes(j.cum) && XH_TAY.test(c)) canh.push(`${oc}: xưng hô người nghe viết tay, nên dùng {ban}`);
    });
  });
  for (const k of C.khoa) { const n = chung[k] || 0; if (n < C.toi_thieu) loi.push(`khoá ${k}: mục chung (khi rỗng) có ${n} câu < ${C.toi_thieu}`); }
  return { loi, canh };
}

const ds = process.argv.slice(2); if (!ds.length) { console.log('Dùng: node tools/he/x28_kiem_loi.js <file.json> …'); process.exit(2); }
let xau = 0;
for (const f of ds) {
  const { loi, canh } = kiem(f); xau += loi.length;
  console.log(`${f}: ${loi.length} lỗi, ${canh.length} cảnh báo`);
  loi.slice(0, 50).forEach(x => console.log('  LỖI   ' + x)); canh.slice(0, 30).forEach(x => console.log('  chú ý ' + x));
}
process.exit(xau ? 1 : 0);
