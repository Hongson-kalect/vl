// x01_xuat_data_he.js: gộp dữ liệu hệ thống từ the_gioi/du_lieu/*.json -> demo/data_he.js (window.DATA_HE)
// Chạy: node tools/he/x01_xuat_data_he.js
// Bảng đổi khoá (co_che_mo_khoa_chi_tiet.json -> mo_khoa):
//   "STT"->stt(số) | "Đại Cảnh Giới"->dai_canh_gioi | "Thanh Tài Nguyên Mới Mở Khóa"->thanh_tai_nguyen
//   "Chỉ Số Mới Kích Hoạt"->chi_so_moi | "Phẩm Bậc Vũ Khí & Trang Bị Tương Thích"->pham_bac_vu_khi
//   "Cơ Chế Truyền Kình / Khí Mang Vũ Khí"->truyen_kinh | "Mở Khóa Bản Đồ & Tương Tác Địa Bàn"->mo_ban_do
//   "Cấp Độ Mô Phỏng Tương Lai Bằng Bạc"->mo_phong_bac
// Kĩ năng: pham_cap->pham, pham_vi->nguon, rieng.nguyen_to_phu->nguyen_to_phu, binh_khi suy từ tu_chat_can (loai=binh_khi),
//   hieu_ung_chu_dong[].mo_ta cắt 80 ký tự, bỏ ghi_chu và các trường kế vị/NPC nắm giữ của thần công.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const DL = path.join(ROOT, 'the_gioi', 'du_lieu');
const r = f => JSON.parse(fs.readFileSync(path.join(DL, f + '.json'), 'utf8'));
const cut = (s, n = 80) => typeof s === 'string' && s.length > n ? s.slice(0, n - 1) + '…' : s;
const out = {};

out.canh_gioi = r('canh_gioi').sort((a, b) => a.nac - b.nac);
out.dai_canh_gioi = r('dai_canh_gioi');

const MK = { 'STT': 'stt', 'Đại Cảnh Giới': 'dai_canh_gioi', 'Thanh Tài Nguyên Mới Mở Khóa': 'thanh_tai_nguyen',
  'Chỉ Số Mới Kích Hoạt': 'chi_so_moi', 'Phẩm Bậc Vũ Khí & Trang Bị Tương Thích': 'pham_bac_vu_khi',
  'Cơ Chế Truyền Kình / Khí Mang Vũ Khí': 'truyen_kinh', 'Mở Khóa Bản Đồ & Tương Tác Địa Bàn': 'mo_ban_do',
  'Cấp Độ Mô Phỏng Tương Lai Bằng Bạc': 'mo_phong_bac' };
out.mo_khoa = r('co_che_mo_khoa_chi_tiet').map(o => {
  const n = {};
  for (const k in o) { if (!MK[k]) throw new Error('khoá lạ mo_khoa: ' + k); n[MK[k]] = k === 'STT' ? parseFloat(o[k]) : o[k]; }
  return n;
});

// the_gioi/105 §4: kình tính thay nguyên tố (đổi nhãn)
const KINH = { tho: 'cuong', loi: 'cuong', thuy: 'nhu', moc: 'nhu', am: 'am', bang: 'am', phong: 'am', hoa: 'duong', quang: 'duong', vo: 'trung' };
const kh = r('ky_nang_khung');
out.ky_nang_khung = { kinh_cua: KINH, nguyen_to: kh.nguyen_to, khac: kh.khac, hop: kh.hop, binh_khi: kh.binh_khi, trang_thai_xau: kh.trang_thai,
  pham: kh.pham_cap, duong_cong: kh.duong_cong, hinh_thuc_tu_luyen: kh.hinh_thuc_tu_luyen, chi_mang: kh.chi_mang,
  chi_so: kh.chi_so, scale_theo_thanh: kh.scale_theo_thanh, bac: kh.bac };

const SRC = [['ky_nang_pho_bien', null], ['ky_nang_van_hoa', 'van_hoa'], ['ky_nang_quoc_gia', 'quoc_gia'],
  ['ky_nang_the_luc', 'the_luc'], ['ky_nang_than_cong', null]];
const ky = [];
for (const [f] of SRC) for (const k of r(f).kinh_nang) {
  const o = { id: k.id, ten: k.ten, loai: k.loai, nguon: k.pham_vi };
  if (k.van_hoa) o.van_hoa = k.van_hoa;
  if (k.pham_vi === 'quoc_gia' && k.quoc_gia) o.quoc_gia = k.quoc_gia;
  if (k.quoc_gia_ap_dung) o.quoc_gia_ap_dung = k.quoc_gia_ap_dung;
  if (k.pham_vi === 'the_luc' && k.the_luc) o.the_luc = k.the_luc;
  if (k.pham_vi === 'than_cong' && k.nguon && k.nguon.the_luc) o.the_luc = k.nguon.the_luc;
  o.nguyen_to = k.nguyen_to == null ? null : k.nguyen_to;
  o.nguyen_to_phu = (k.rieng && k.rieng.nguyen_to_phu) || null;
  o.binh_khi = k.tu_chat_can && k.tu_chat_can.loai === 'binh_khi' ? k.tu_chat_can.khoa : null;
  o.pham = k.pham_cap; o.do_hiem = k.do_hiem; if (k.mau_goc) o.mau_goc = k.mau_goc;
  o.nac_bat_dau = k.nac_bat_dau; o.nac_toi_da = k.nac_toi_da; o.so_tang = k.so_tang;
  if (k.duong_cong) o.duong_cong = k.duong_cong;
  o.tu_chat_can = k.tu_chat_can; o.chi_so_bi_dong = k.chi_so_bi_dong;
  if (k.trong_so_thuc_hai != null) o.trong_so_thuc_hai = k.trong_so_thuc_hai;
  if (k.do_kho_hoc) o.do_kho_hoc = k.do_kho_hoc;
  o.hinh_thuc_tu_luyen = k.hinh_thuc_tu_luyen;
  o.hieu_ung_chu_dong = (k.hieu_ung_chu_dong || []).map(h => { const c = { ...h }; if (c.mo_ta) c.mo_ta = cut(c.mo_ta); return c; });
  if (k.rieng) o.rieng = k.rieng;
  for (const x of ['ban_mon', 'do_kin', 'lai', 'than_phan_uu_tien', 'huyet_mach', 'chuc_vu_dieu_kien', 'kich_hoat', 'ly_do_tat'])
    if (k[x] !== undefined) o[x] = k[x];
  if (k.ban_cong_khai !== undefined) o.ban_cong_khai = k.ban_cong_khai;
  const m = cut(k.mo_ta || (k.hieu_ung_chu_dong && k.hieu_ung_chu_dong[0] && k.hieu_ung_chu_dong[0].mo_ta));
  if (m) o.mo_ta = m;
  if (o.loai !== 'vo_ki') o.kinh = KINH[o.nguyen_to] || 'trung';
  // the_gioi/105 §2 chuẩn hoá: cấp độ đã nằm trong r (nấc của tầng) nên bỏ phần số liệu tăng theo nấc bắt đầu, chỉ còn khác nhau theo phẩm và riêng từng bộ.
  // Mức bỏ đo từ chính dữ liệu (hồi quy trong cùng phẩm + loại): bị động ×e^0,093 mỗi nấc, hệ số chiêu ×e^0,040 mỗi nấc. JSON gốc giữ nguyên.
  const d = (o.nac_bat_dau || 1) - 1;
  o.chi_so_bi_dong = Object.fromEntries(Object.entries(o.chi_so_bi_dong || {}).map(([c, v]) => [c, Math.round(v * Math.exp(-0.093 * d) * 1000) / 1000]));
  o.hieu_ung_chu_dong.forEach(h => { if (h.he_so_sat_thuong) h.he_so_sat_thuong = Math.round(h.he_so_sat_thuong * Math.exp(-0.040 * d) * 100) / 100; });
  ky.push(o);
}
// Ngũ hành (chốt 2026-12-17) cho công pháp / tâm pháp, dùng cho sinh khắc; `nguyen_to` giữ nguyên cho hiệu ứng, tư chất, nơi luyện.
const HANH = { kim: 'kim', moc: 'moc', thuy: 'thuy', hoa: 'hoa', tho: 'tho', quang: 'hoa', bang: 'thuy', am: 'thuy', loi: 'kim', phong: 'kim' };
ky.forEach(k => { if (k.loai !== 'vo_ki') k.hanh = HANH[k.nguyen_to] || 'vo'; });
// tâm pháp vô hệ (trừ bộ luyện thân thể / phòng ngự) chia vào hành đang ít nhất cho đều
const dem = { kim: 0, moc: 0, thuy: 0, hoa: 0, tho: 0 };
ky.forEach(k => { if (k.loai === 'tam_phap' && dem[k.hanh] !== undefined) dem[k.hanh]++; });
ky.filter(k => k.loai === 'tam_phap' && k.hanh === 'vo' && !['the_chat', 'phong_ngu'].includes((k.rieng || {}).vai_tro))
  .sort((a, b) => a.id < b.id ? -1 : 1).forEach(k => { const h = Object.keys(dem).sort((a, b) => dem[a] - dem[b])[0]; k.hanh = h; dem[h]++; });
// Công pháp theo giới (177 §3.7): gioi = chi:nam | chi:nu | nghieng:nam | nghieng:nu
{ const G = r('cong_phap_gioi'), bam = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  ky.forEach(k => { if (G.tl[k.the_luc] && k.ban_mon) k.gioi = 'chi:' + G.tl[k.the_luc]; });
  const nhom = ky.filter(k => !k.gioi && k.loai !== 'vo_ki' && ['trung', 'thuong', 'cuc'].includes(k.pham)), ung = nhom.filter(k => k.kinh === 'duong' || k.kinh === 'am').sort((a, b) => bam(a.id) - bam(b.id) || (a.id < b.id ? -1 : 1));
  ung.slice(0, Math.round(nhom.length * G.nghieng)).forEach(k => { k.gioi = k.kinh === 'duong' ? 'nghieng:nam' : 'nghieng:nu'; });
  Object.keys(G.sua).forEach(id => { const k = ky.find(x => x.id === id); if (k) { if (G.sua[id]) k.gioi = G.sua[id]; else delete k.gioi; } });
}
out.ky_nang = ky;

const vp = r('vat_pham_tien_trinh');
out.vat_pham_tien_trinh = vp.vat_pham.map(({ ghi_chu, ...x }) => x);
out.dieu_kien_dot_pha = Object.keys(vp.dieu_kien_dot_pha).map(Number).sort((a, b) => a - b)
  .map(n => ({ nac: n, ...vp.dieu_kien_dot_pha[n] }));
out.cong_thuc = r('cong_thuc').cong_thuc.concat(r('cong_thuc_phap_bao').cong_thuc);   // 52 món bị động (184, x33), đang ẩn tới khi có ô đeo
{ const { ghi_chu, ...pb } = r('phap_bao'); out.phap_bao = pb; }
// công thức pháp bảo dải 3 trở lên → thế lực giữ (184 §3.8, 100 §1): độc quyền thì theo bảng phân bố; theo vùng / quốc gia thì thế lực đúng nghề có mặt ở nút chế được. Lớp «sự kiện»: không ai giữ
{ const ctx = {}; require('vm').createContext(ctx); require('vm').runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx);
  const TL = ctx.D.thu_the_luc, NUT = Object.fromEntries(ctx.D.ban_do.nut.map(n => [n.id, n])), CO = new Set(out.cong_thuc.map(c => c.id)), NGHE = out.phap_bao.nguon.cong_thuc.nghe, giu = out.phap_bao.giu = {};
  r('cong_thuc_phan_bo').cong_thuc.concat(r('cong_thuc_phan_bo_phap_bao').cong_thuc).filter(c => c.loai === 'phap_bao' && c.dai >= 3 && CO.has(c.id)).forEach(c => {
    const L = c.lop === 'the_luc' ? c.the_luc : c.lop === 'su_kien' ? [] : [...new Set((c.nut_che || []).flatMap(n => (NUT[n] || {}).the_luc || []))].filter(k => TL[k] && NGHE.includes(TL[k].linh_vuc));
    if (L.length) giu[c.id] = L.slice().sort(); }); }
const nl = r('nguyen_lieu');
out.nguyen_lieu = nl.nguyen_lieu.map(({ cong_dung, ...x }) => Object.assign(x, { kinh: KINH[x.nguyen_to] || 'trung' }));
out.nguyen_lieu_meta = { mau: nl.mau, dai_nac: nl.dai_nac };
const g = r('gia_tam');
out.gia = { BASE: g.base_theo_dai, HE_SO: g.he_so_theo_loai, MAU: g.he_so_mau, thu_mua: g.ty_le_thu_mua };
out.thu_cuoi = r('thu_cuoi').thu_cuoi;
out.nhan_tru_vat = r('nhan_tru_vat').nhan_tru_vat;
out.tui_goc_o = r('nhan_tru_vat').tui_goc_o;   // G10.2
// bước 4a: chức vụ thế lực (cấp, vai trò) + mẫu theo lĩnh vực cho phân đà
const cvtl = r('chuc_vu_the_luc').the_luc, cvm = r('chuc_vu_mau').mau, rut = L => (L || []).map(c => ({ ten: c.ten, cap: c.cap, vai: c.vai_tro }));
out.chuc_vu_tl = {}; for (const k in cvtl) out.chuc_vu_tl[k] = rut(cvtl[k].chuc_vu);
out.chuc_vu_mau = {}; for (const k in cvm) out.chuc_vu_mau[k] = rut(cvm[k]);
const ng = r('nghe_ngong_mau');
out.nghe_ngong = { nguon_tin: ng.nguon_tin, quy_tac: ng.quy_tac };
const g1 = r('giai_doan_1');
out.giai_doan_1 = { gia_nhap: g1.gia_nhap, thang_cap: g1.thang_cap, luong_thang: g1.luong_thang, nhiem_vu: g1.nhiem_vu,
  nac_toi_thieu_giu_cap: g1.nac_toi_thieu_giu_cap };

// G2.2 bộ tính cách (the_gioi/75): tag, loại trừ, bảng thân phận/phe, suy thân phận NPC, người chơi theo xuất thân
{ const t = r('tinh_cach'); out.tinh_cach = { tags: t.tags.map(({ khoa, ten, truc, mo_ta }) => ({ khoa, ten, truc, mo_ta })), nhan_suy_ra: t.nhan_suy_ra, loai_tru: t.loai_tru,
  than_phan: t.than_phan, phe: t.phe, linh_vuc_than_phan: t.linh_vuc_than_phan, nghe_than_phan: t.nghe_than_phan, chuc_vu_than_phan: t.chuc_vu_than_phan,
  doi_khoa_demo: t.doi_khoa_demo, hop_khac: t.hop_khac.cap }; }
// G2.3 hành động × công thức tag (the_gioi/76)
{ const h = r('hanh_dong'); out.hanh_dong = { ky_hieu: h.ky_hieu, tag_nhu_cau: h.tag_nhu_cau, tag_mo_phong: h.tag_mo_phong, huong: h.huong, tag_trang_thai: h.tag_trang_thai, hanh_dong: h.hanh_dong.map(({ id, ten, ai, cong_thuc }) => ({ id, ten, ai, cong_thuc })) }; }

// the_gioi/94 cổng chặn
{ const { _mo_ta, ...c } = r('cong_chan'); out.cong_chan = c; }

// the_gioi/126 N3: quan hệ thế lực (điểm −3…+2) = luật mặc định (t137) + ngoại lệ đã chốt; chỉ cặp khác 0
{ const qh = r('quan_he'), T = r('the_luc'), cm = {}; qh.ma_tran_quoc_gia.forEach(c => { cm[c.a + '|' + c.b] = c.diem; cm[c.b + '|' + c.a] = c.diem; });
  const OPP = { 'chanh_phai|hac_dao': -2, 'hac_dao|chanh_phai': -2, 'trieu_dinh|hac_dao': -2, 'hac_dao|trieu_dinh': -2, 'trieu_dinh|chanh_phai': 1, 'chanh_phai|trieu_dinh': 1 };
  const def = (a, b) => { let x = 0; if (a.quoc_gia !== b.quoc_gia) x += (cm[a.quoc_gia + '|' + b.quoc_gia] || 0) * 0.7; else x += 0.5;
    if (a.phe === b.phe && a.phe !== 'thuong_dich_vu') x += 1; x += OPP[a.phe + '|' + b.phe] || 0;
    if ((a.phe === 'thuong_dich_vu' || b.phe === 'thuong_dich_vu') && a.phe !== b.phe) x += 0.5; if (a.linh_vuc === b.linh_vuc) x -= 1;
    if (a.cha === b.id || b.cha === a.id) x += 3; else if (a.cha && a.cha === b.cha) x += 1; return Math.round(x * 10) / 10; };
  const ex = {}; qh.ngoai_le_chot.forEach(e => { ex[[e.a, e.b].sort().join('|')] = e.diem; });
  const m = {}, tl = {}; T.forEach(d => { tl[d.id] = { q: d.quoc_gia, phe: d.phe, lv: d.linh_vuc }; });
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const k = [T[i].id, T[j].id].sort().join('|'); const v = ex[k] != null ? ex[k] : def(T[i], T[j]); if (Math.abs(v) >= 0.1) m[k] = Math.max(-3, Math.min(2, v)); }
  // 156 F1: cặp truyền đời chưa có điểm chốt thì cộng thêm vào điểm gốc
  const N = out.the_luc_nep = r('the_luc_nep'); delete N.ghi_chu;
  N.truyen_doi.forEach(c => { if (!c.cong) return; const k = [c.a, c.b].sort().join('|'); m[k] = Math.max(-3, Math.min(2, Math.round(((m[k] || 0) + c.cong) * 10) / 10)); });
  out.quan_he_tl = { m, tl }; }

// W0 (the_gioi/147): nút nhà, quân số, tầng của từng thế lực gốc (he/so_huu.js)
{ const nha = {}; for (const x of r('phan_bo_the_luc')) (nha[x.the_luc] = nha[x.the_luc] || []).push(x.nut_chinh);
  out.tl_goc = Object.fromEntries(r('the_luc').map(t => [t.id, { tang: t.tang, quan_so: t.quan_so, nha: nha[t.id] || [], dau: t.nac_thu_lanh || null }])); }
out.xuat_than = r('xuat_than'); delete out.xuat_than.ghi_chu;   // he/xuat_than.js
out.viec_thue = r('viec_thue'); delete out.viec_thue.ghi_chu;   // he/viec_thue.js
out.chinh_sach = r('chinh_sach'); delete out.chinh_sach.ghi_chu;   // he/chinh_sach.js
out.cap_noi = r('cap_noi'); delete out.cap_noi.ghi_chu;   // he/cap_noi.js
out.noi_kin = r('noi_kin'); delete out.noi_kin.ghi_chu;   // he/biet.js (nơi kín)
out.vat_tu_hanh = r('vat_tu_hanh'); delete out.vat_tu_hanh.ghi_chu;   // he/tu_hanh.js
out.thu_thach = r('thu_thach'); delete out.thu_thach.ghi_chu;   // he/tro_nho.js, he/thu_thach.js (185)
out.cai_menh = r('cai_menh'); delete out.cai_menh.ghi_chu;   // he/tran.js, he/cai_menh.js (182)
{ const t = r('thang_tai_nguyen'); out.thang = { o: t.thang, nguon: t.nguon, ngo_cp: t.ngo_cp }; }   // he/tu_hanh.js; sinh bởi x29
out.cach_tu = r('cach_tu'); delete out.cach_tu.ghi_chu;   // he/cach_tu.js
out.su_kien_tinh_hinh = r('su_kien_tinh_hinh'); delete out.su_kien_tinh_hinh.ghi_chu;   // he/tinh_hinh_sk.js; cờ sai tên là lỗi ngay ở đây
{ const CO = require('../../demo/he/co_dich.js'); for (const nh of ['kieu', 'lap', 'chuoi']) for (const [k, L] of Object.entries(out.su_kien_tinh_hinh[nh])) for (const t of ['hop', 'trai']) if (L[t]) { const e = CO.loi(L[t]); if (e) throw new Error(`su_kien_tinh_hinh ${k}.${t}: ${e}`); } }
out.su_kien_ap_luc = r('su_kien_ap_luc'); delete out.su_kien_ap_luc.ghi_chu;   // he/su_kien_tg.js
out.o_thu = r('o_thu'); delete out.o_thu.ghi_chu;   // dd/o_thu.js
{ const T = out.tt_than_cong = r('thu_thach_than_cong'), LT = ['noi', 'thang', 'tren', 'bk', 'sinh_tu', 'thu']; delete T.ghi_chu;   // he/than_cong.js (188 §4)
  for (const k of out.ky_nang) if (k.pham === 'than' && !T[k.id]) throw new Error('thu_thach_than_cong.json: thiếu ' + k.id); for (const i in T) for (const x of T[i]) if (!LT.includes(x.l) || !(x.so > 0) || (x.l === 'noi' && !(x.noi || []).length)) throw new Error('thu_thach_than_cong.json: phần sai ở ' + i); }
{ const V = out.vat_quy = r('vat_quy'); delete V.ghi_chu;   // he/vat_quy.js (188); tên sai là lỗi ngay ở đây
  const NLV = Object.fromEntries(out.nguyen_lieu.map(n => [n.ten, n])); for (const he in V.loi) for (const d in V.loi[he]) for (const t of V.loi[he][d]) if (!NLV[t] || String(NLV[t].dai) !== d || NLV[t].nguyen_to !== he) throw new Error('vat_quy.json: món lõi sai tên, dải hoặc hệ: ' + t);
  for (const l in V.thu) if (!out.o_thu.loai[l]) throw new Error('vat_quy.json: loài lạ ' + l); }
out.dai_nen = r('dai_nen'); delete out.dai_nen.ghi_chu;   // dd/dai_duc.js, he/dai_nen.js
const body = JSON.stringify(out);
const head = '// Nguồn: the_gioi/du_lieu/*.json; sinh bởi tools/he/x01_xuat_data_he.js, đừng sửa tay\n';
const dest = path.join(ROOT, 'demo', 'data_he.js');
fs.writeFileSync(dest, head + 'window.DATA_HE = ' + body + ';\n', 'utf8');
console.log('ghi', dest, Buffer.byteLength(body), 'byte');
