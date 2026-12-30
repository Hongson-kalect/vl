// Demo lát cắt dọc: Đại Dực. Dữ liệu: data.js (sinh bởi tools/anh/t182_xuat_demo.py).
'use strict';
const $ = s => document.querySelector(s);
const R = { v: 1 }; // seed đơn giản
function rnd() { R.v = (R.v * 1664525 + 1013904223) % 4294967296; return R.v / 4294967296; }
const rint = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const NODE = Object.fromEntries(DATA.ban_do.nut.map(n => [n.id, n]));
const ADJ = {}; DATA.ban_do.canh.forEach(e => { (ADJ[e.a] = ADJ[e.a] || {})[e.b] = e.km; (ADJ[e.b] = ADJ[e.b] || {})[e.a] = e.km; });
const TANG = { 'Vùng yêu thú': ['KDB'], 'Trấn': ['T3'], 'Thôn': ['T4'], 'Thành Trì': ['T1', 'T2'], 'Sơn Môn Võ Phái': ['T1', 'T2'], 'Căn Cứ Ngầm & Vùng Hoang Dã': ['KDB', 'T3', 'T4'], 'Lãnh Địa Thế Gia': ['T2', 'T3'] };
const STATN = { khi_huyet: 'Khí huyết', noi_cong: 'Nội công', the_luc: 'Thể lực', tam_luc: 'Tinh lực', thuc_hai: 'Thức hải', tan_cong: 'Tấn công', phong_ngu: 'Phòng ngự', toc_do: 'Tốc độ', hoi_tam: 'Hội tâm', chinh_xac: 'Chính xác', ne_tranh: 'Né tránh', xuyen_giap: 'Xuyên giáp', hut_mau: 'Hút máu' };
const KHO = { de: 0.6, vua: 1.0, kho: 1.4, rat_kho: 1.9 };
const dai = n => n <= 4 ? 1 : n <= 7 ? 2 : n <= 11 ? 3 : n <= 15 ? 4 : 5;
const S = { ngay: 1, nac: 9, mult: 1, node: 'NODE_01', bac: 300, tui: { 'Thuốc cầm máu': 3, 'Rượu Thuốc': 1 }, dau_an: [], tag: [], qh: {}, ch: {}, buff: [], thuong: [], pv: {}, su_kien: {}, khoa: {}, cd: {}, thanh_vien: {}, phe: null, log: [], tin: [], viec: [], npc: null, npcMsg: '', chan: null, dang: null, hp: 0, nc: 0, tl: 0, tam: 0, khi_van: 55, trang_thai_tg: [], tab: 'dau_an' };
function mx(k) { if (window.NV) return NV.max(k); const n = S.nac; if (k === 'tam_luc') return 100; const base = { khi_huyet: 200 + 90 * n, noi_cong: 100 + 40 * n, the_luc: 100 + 6 * n, tam_luc: 100 }[k]; return Math.round(base * (1 + (S.pv[k] || 0))); }
function mod() { let m = S.tag.includes('an_than') ? 0.8 : 1; m *= window.TT ? TT.heSo() : 1; S.buff.forEach(b => { if (b.ti_le < 0) m *= 1 + b.ti_le; }); return m; }
function atk() { return (window.NV ? NV.chiSo().tan_cong : (20 + 12 * S.nac) * (1 + (S.pv.tan_cong || 0))) * mod() * (1 + buffOf('tan_cong')); }
function def() { return (window.NV ? NV.chiSo().phong_ngu : (10 + 8 * S.nac) * (1 + (S.pv.phong_ngu || 0))) * mod() * (1 + buffOf('phong_ngu')); }
function buffOf(c) { return S.buff.filter(b => b.chi_so === c).reduce((a, b) => a + b.ti_le, 0); }
S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
function log(t, c) { S.log.unshift({ n: S.ngay, t, c: c || '' }); if (S.log.length > 160) S.log.pop(); }
const clampS = () => { S.hp = Math.max(0, Math.min(S.hp, mx('khi_huyet'))); S.nc = Math.max(0, Math.min(S.nc, mx('noi_cong'))); S.tam = Math.max(0, Math.min(S.tam, mx('tam_luc'))); };
function cur(k) { return { khi_huyet: 'hp', noi_cong: 'nc', the_luc: 'tl', tam_luc: 'tam' }[k]; }
// hiện số theo món (202 §12): slMon cho một lô n đơn vị, slTui cho cả số đang có trong túi
function slMon(ten, n) { return window.LO ? LO.mon(ten, n) : n; }
function slTui(ten) { return window.LO ? LO.dem(ten, S.tui[ten] || 0) : S.tui[ten] || 0; }
// số lượng tự nhiên cho công thức, việc, phần thưởng (mỗi khoá một số riêng); đủ món mới dùng được
function slCan(ten, n, khoa) { return window.LO ? LO.le(ten, n, khoa) : n; }
function duMon(ten, khoa) { const c = slCan(ten, 1, khoa); if ((S.tui[ten] || 0) >= c - 1e-6) return c; log(LOI.t('lo.thieu', { ten, so: slMon(ten, c) }), 'b'); return 0; }
function themVat(ten, n) { S.tui[ten] = (S.tui[ten] || 0) + (n || 1); if (S.tui[ten] <= 0) delete S.tui[ten]; }
function nlName(nhom, d) { const a = DATA.nguyen_lieu[nhom + '|' + (d === 'auto' || !d ? dai(S.nac) : d)] || DATA.nguyen_lieu[nhom + '|3'] || ['Nguyên liệu lạ']; return pick(a); }
// ---------- phần thưởng ----------
function ap(t, ev) {
  const L = [];
  const stat = c => STATN[c] || c;
  const tl = t.the_luc && DATA.thu_the_luc[t.the_luc] ? DATA.thu_the_luc[t.the_luc].ten : (t.the_luc || '');
  switch (t.loai) {
    case 'hoi': { const k = t.chi_so; if (cur(k)) { const m = mx(k); S[cur(k)] += Math.round(m * t.ti_le); clampS(); L.push(['g', `Hồi ${stat(k)} ${Math.round(t.ti_le * 100)}%`]); } break; }
    case 'giam_thuong_the': { const n = S.thuong.length; S.thuong = S.thuong.filter(x => x.bac === 'dai_thuong'); if (n && S.thuong.length < n) L.push(['g', 'Thương thế được chữa khỏi']); break;   /* bị / trọng thương chữa ngay; đại thương phải đủ tháng */ }
    case 'tang_vinh_vien': { const k = t.chi_so; S.pv[k] = Math.min(0.05, (S.pv[k] || 0) + t.ti_le); L.push(['g', `${stat(k)} +${(t.ti_le * 100).toFixed(1)}% vĩnh viễn (trần 5%)`]); break; }
    case 'buff': S.buff.push({ chi_so: t.chi_so, ti_le: t.ti_le, het: S.ngay + hanThang(t.ngay) }); L.push(['g', `${stat(t.chi_so)} +${Math.round(t.ti_le * 100)}% trong ${soThang(t.ngay)} tháng`]); break;
    case 'debuff': S.buff.push({ chi_so: t.chi_so, ti_le: t.ti_le, het: S.ngay + hanThang(t.ngay) }); L.push(['b', `${stat(t.chi_so)} ${Math.round(t.ti_le * 100)}% trong ${soThang(t.ngay)} tháng`]); break;
    case 'tru': { const k = t.chi_so, ti = ev && ev.loai === 'lap_lai' ? Math.min(t.ti_le, 0.25) : t.ti_le; if (cur(k)) { S[cur(k)] -= Math.round(mx(k) * ti); clampS(); } L.push(['b', `Mất ${Math.round(ti * 100)}% ${stat(k)}`]); break; }
    case 'nguyen_lieu': { const nm = nlName(t.nhom, t.dai), so = slCan(nm, t.so || 1, 'thuong|' + S.ngay + '|' + t.nhom); themVat(nm, so); L.push(['g', `Nhận ${nm} x${slMon(nm, so)}`]); break; }
    case 'nguyen_lieu_cu_the': { const vt = vatTen(t.id), so = slCan(vt, t.so || 1, 'thuong|' + S.ngay + '|' + t.id); themVat(vt, so); L.push(['g', `Nhận ${vt} x${slMon(vt, so)}`]); } break;
    case 'vat_pham': { const vt = vatTen(t.id), so = slCan(vt, t.so || 1, 'thuong|' + S.ngay + '|' + t.id); themVat(vt, so); L.push(['g', `Nhận ${vt} x${slMon(vt, so)}`]); } break;
    case 'tru_bac': { const v = Math.round(DATA.gia_base[dai(S.nac)] * (t.he_so || 0.1)); const pay = Math.min(S.bac, v); S.bac -= pay; L.push(['b', `Chi ${pay} bạc`]); break; }
    case 'bac_theo_dai': { const v = Math.round(DATA.gia_base[dai(S.nac)] * (t.he_so || 0.1)); S.bac += v; L.push(['g', `Nhận ${v} bạc`]); break; }
    case 'tu_chat': { const d = window.NV ? NV.themTc(t.nghe, t.diem, false) : 0; L.push(['g', `Tư chất ${(window.NV && NV.TEN_TC[t.nghe]) || t.nghe} +${d}${d < t.diem ? ' (chạm trần cảnh giới)' : ''}`]); break; }
    case 'hao_cam': if (ev && ev.loai === 'lap_lai') break; { const n = haoCamKV(t.diem); L.push(n ? ['g', `Người ở ${NODE[S.node].ten} quý bạn hơn: ${n} người +${t.diem} hảo cảm`] : ['m', 'Quanh đây không ai hay chuyện này']); } break;
    case 'tiet_lo_tin': themTin({ t: t.noi_dung, nguon: 'su_kien', ro: true }); L.push(['a', `Biết thêm: ${t.noi_dung}`]); break;
    case 'cong_hien': if (ev) { S.ch[ev.the_luc] = (S.ch[ev.the_luc] || 0) + t.diem; } L.push(['g', `Cống hiến +${t.diem}`]); break;
    case 'doi_quan_he': { const k = t.the_luc; const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; q.hc += t.hao_cam || 0; q.th += t.thu_han || 0; if (ev && S.dang && S.dang.id === ev.id) S.dang.qh_gan.push([k, t.hao_cam || 0, t.thu_han || 0]); L.push([t.thu_han > t.hao_cam ? 'b' : 'g', `Quan hệ với ${tl}: hảo cảm ${t.hao_cam >= 0 ? '+' : ''}${t.hao_cam || 0}, thù hận +${t.thu_han || 0}`]); break; }
    case 'dau_an': { if (cuc(t.ma)) themViec({ ma: t.ma, mo_ta: t.mo_ta, cuc: cuc(t.ma), k: ev ? ev.the_luc : null, ten_ev: ev ? ev.ten : '' }); S.dau_an.push({ ma: t.ma, ngay: S.ngay, mo_ta: t.mo_ta, the_luc: ev ? ev.the_luc : null, ev: ev ? ev.mau || ev.id : null }); L.push(['a', `Dấu ấn: ${t.mo_ta || t.ma.replace(/_/g, ' ')}`]); break; }
    case 'thuong_tich': { const i0 = TT.bac(); TT.nang(ev ? ev.ten : 'sự kiện', TT.BAC.indexOf(t.bac)); const b = TT.bac(); S.hp = Math.min(S.hp, Math.round(mx('khi_huyet') * (b >= 1 ? 0.25 : 0.55))); L.push(['b', TT.cur() ? TT.nhan(TT.cur()) : 'Bị thương']); break; }
    case 'mat_vat': { const ks = Object.keys(S.tui); if (ks.length) { const k = pick(ks); themVat(k, -1); L.push(['b', `Mất ${k}`]); } break; }
    case 'mat_an_than': S.tag = S.tag.filter(x => x !== 'an_than'); L.push(['b', 'Mất ẩn thân']); break;
    case 'phuc_kich': L.push(['b', 'Bị phục kích!']); S._pk = t.do_kho; break;
    case 'gia_nhap': { const k = ev && ev.the_luc; if (k) { S.thanh_vien[k] = true; L.push(['g', `Gia nhập ${DATA.thu_the_luc[k] ? DATA.thu_the_luc[k].ten : k}`]); } break; }
    case 'de_nghi_chuc_vu': L.push(['g', `Được đề nghị chức vụ: ${t.chuc_vu}`]); break;
    case 'ke_vi': L.push(['a', `Kế vị: ${t.chuc_vu}${t.ghi ? ' (' + t.ghi + ')' : ''}`]); break;
    case 'chon_phe': S.phe = t.phe; L.push(['a', `Chọn phe: ${({ phan_thien: 'Phản Thiên', theo_chi_thi: 'Theo chỉ thị', trung_lap: 'Trung lập', chinh_thong: 'Chính thống', cai_to: 'Cải tổ' })[t.phe] || t.phe}`]); break;
    case 'quyen_sinh_sat': L.push(['b', 'Bạn nắm quyền sinh sát và đã quyết']); break;
    case 'tach_the_luc': case 'doi_trang_thai_the_luc': case 'doi_trang_thai_the_gioi': L.push(['a', `Thế giới đổi: ${t.phan || t.trang_thai || t.khoa + '=' + t.gia_tri}`]); break;
    case 'hoc_cong_thuc': L.push(['g', `Học công thức ${t.id}`]); break;
    case 'hoc_than_cong': { const k = window.KN && KN.get(t.id); if (k && KN.hoc(t.id, 'cơ duyên', true)) L.push(['a', `Lĩnh hội thần công «${k.ten}»`]); else L.push(['m', `Thần công ${k ? k.ten : t.id}: không lĩnh hội được`]); break; }
    case 'thu_cuoi': L.push(['g', `Nhận thú cưỡi ${t.id}`]); break;
    case 'nhan_tru_vat': L.push(['g', `Nhận nhẫn trữ vật ${t.id}`]); break;
    case 'mo_chuoi_cao': L.push(['a', 'Mở sự kiện của thế lực tầng cao hơn']); break;
    case 'tag': if (ev && S.dang && S.dang.id === ev.id && !S.tag.includes(t.tag)) (S.dang.tag_gan || (S.dang.tag_gan = [])).push(t.tag); S.tag.push(t.tag); L.push(['a', `Tag: ${t.tag}`]); break;
    case 'cong_diem_then': break;
    default: L.push(['m', `(${t.loai})`]);
  }
  L.forEach(([c, x]) => log(x, c));
  return L;
}
const apAll = (a, ev) => (a || []).forEach(t => ap(t, ev));
// ---------- thời gian ----------
function ngayQua(n, nosim) {
  if (window.TH && TH._buoc && n === TH._buoc) {   // bước THÁNG: một lần cho cả n ngày (he/thang.js), không lặp từng ngày
    S.ngay += n; S.buff = S.buff.filter(b => b.het > S.ngay); S.thuong = S.thuong.filter(x => x.het > S.ngay);
    if (TH.hoiNgay) TH.hoiNgay(n); clampS(); npcSim(); return;
  }
  for (let i = 0; i < n; i++) {
    S.ngay++;
    S.buff = S.buff.filter(b => b.het > S.ngay); S.thuong = S.thuong.filter(x => x.het > S.ngay);
    if (window.TH && TH.hoiNgay) TH.hoiNgay(); else { S.hp += Math.round(mx('khi_huyet') * 0.04); S.nc += Math.round(mx('noi_cong') * 0.08); } clampS();
    npcSim();
  }
}
// ---------- NPC: tính cách, quan hệ, tin lan, phản ứng (33 §2 bản nhỏ + 55 §4) ----------
// Kho tên theo quốc gia (thuần Hán-Việt), nguồn: the_gioi/du_lieu/kho_ten.json (tools/anh/t181_kho_ten.py)
const KHO_TEN = {"dai_duc": {"mau": "ho dem ten", "ho": ["Triệu", "Lý", "Vương", "Trần", "Chu", "Tiêu", "Thẩm", "Hà", "Lục", "Mạnh", "Tống", "Dương", "Hoàng", "Phùng", "Cao", "Đinh", "Kiều", "Nghiêm", "Phạm", "Quách", "Thạch", "Ôn", "Mộ Dung", "Âu Dương", "Tạ", "Lương", "Bùi", "Từ", "Thái", "Khâu", "Đỗ", "Mai", "Tôn", "Cát", "Nhạc", "Triệu Kim"], "dem": ["Văn", "Kiến", "Hữu", "Minh", "Quang", "Bảo", "Thanh", "Nhật", "Khắc", "Gia", "Tú", "Hồng", "Ngọc", "Thu", "Phương", "Đức", "Thế", "Xuân", "Hoài", "Tư", "Duy", "Kỳ", "Thiên", "Vĩnh", "Tử", "Cảnh"], "ten": ["Đạt", "Sơn", "Phúc", "Triết", "Hải", "Long", "Tùng", "Lâm", "Nghĩa", "Huy", "Anh", "Nhung", "Lan", "Hà", "Linh", "Phong", "Vũ", "Khải", "Thảo", "Mai", "Quân", "Bách", "Trúc", "Hạc", "Cẩn", "Duệ", "Hiên", "Kiệt", "Lăng", "Dật", "Thần", "Tuấn", "Yến", "Chi", "Dao", "Hòa"]}, "van_thuy": {"mau": "ho dem ten", "ho": ["Cố", "Giang", "Đường", "Bạch", "Tô", "Phó", "Văn", "Kỷ", "Lâm", "Thôi", "Diệp", "Hứa", "Hạ", "Sở", "Ngụy", "Kinh", "Từ", "Thái", "Đàm", "Lữ", "Dung", "Lạc", "Nghê", "Tào"], "dem": ["Văn", "Kiến", "Hữu", "Minh", "Quang", "Bảo", "Thanh", "Nhật", "Khắc", "Gia", "Tú", "Hồng", "Ngọc", "Thu", "Phương", "Đức", "Thế", "Xuân", "Hoài", "Tư", "Duy", "Kỳ", "Thiên", "Vĩnh", "Tử", "Cảnh"], "ten": ["Đạt", "Sơn", "Phúc", "Triết", "Hải", "Long", "Tùng", "Lâm", "Nghĩa", "Huy", "Anh", "Nhung", "Lan", "Hà", "Linh", "Phong", "Vũ", "Khải", "Thảo", "Mai", "Quân", "Bách", "Trúc", "Hạc", "Cẩn", "Duệ", "Hiên", "Kiệt", "Lăng", "Dật", "Thần", "Tuấn", "Yến", "Chi", "Dao", "Hòa"]}, "thiet_lan": {"mau": "ho dem ten", "ho": ["Khắc Liệt", "Thiết Mộc", "Hô Diên", "Ô Hoàn", "Tát Mãn", "Đột Khuyết", "Hãn Hải", "Bột Nhĩ", "Khất Nhan", "Tư Mã Lạt", "Hoàn Nhan", "Thát Đạt", "Mông Lạt", "Ngột Lương", "Xích Lặc", "Hồ Lỗ", "Bạt Dã", "Mộc Lặc"], "dem": ["Đột", "Hổ", "Lang", "Báo", "Ưng", "Kiệt", "Phong", "Nham", "Huyết", "Sương", "Hùng", "Dã", "Liệt", "Sát", "Kình", "Hạp"], "ten": ["Hãn", "Cốt", "Mãnh", "Thiết", "Sách", "Cáp", "Tắc", "Khuê", "Bột", "Lỗ", "Tháp", "Cảnh", "Tuyết", "Nhận", "Hống", "Đồ", "Kỳ", "Vương", "Lạc", "Mạc", "Thạch", "Vọng"]}, "sa_da": {"mau": "ho dem ten", "ho": ["Kim Sa", "Hỏa Tầm", "An", "Khang", "Thạch", "Mễ", "Tào", "Sa", "Hô Thích", "Cao Xương", "Quy Tư", "Vu Điền", "Sơ Lặc", "Thiện Thiện", "Y Ngô", "Bồ Xương", "Ô Tôn", "Đại Uyển"], "dem": ["Hãn", "Lạc", "Bạc", "Ốc", "Tháp", "Mạc", "Hoàng", "Thổ", "Ngọc", "Lạp", "Mạn", "Khải", "Ba", "Cát", "Hạt", "Nhật"], "ten": ["Đạt", "Lực", "Ni", "Vân", "Mạn", "Tác", "Đồ", "Khoa", "Tử", "Lan", "Kỳ", "Bảo", "Duệ", "Hãn", "Thắng", "Thiên", "Tinh", "Y", "Thạch", "Sa", "Hồng", "Lạc"]}, "van_diep": {"mau": "ho dem ten", "ho": ["Ngạn", "Ưu", "Thục", "Linh Nhĩ", "Mạc", "Đồng", "Lang", "Mãng", "Bản", "Miêu", "Điền", "Khê", "Đại Vu", "Thạch Khê", "Hồ Điệp", "Cổ", "Mộc Lâm", "Tây Lâm", "Xà Cốc", "Điệp Cốc"], "dem": ["Mộc", "Vân", "Độc", "Thảo", "Lâm", "Khê", "Thủy", "Mãng", "Sương", "Diệp", "Lộc", "Tiêu", "Đằng", "Yên", "Cốc", "Nguyệt"], "ten": ["Sơn", "Giáng", "Ngải", "Điệp", "Hạc", "Lục", "Quỳnh", "Tiêu", "Lan", "Nhụy", "Thanh", "Trúc", "Sinh", "Dạ", "Linh", "Chi", "Thảo", "Ảnh", "Phượng", "Du", "Ân", "Lộ"]}, "tuyet_son": {"mau": "ho dem ten", "ho": ["Từ", "Quảng", "Viên", "Vô", "Chính", "Diệu", "Đại", "Định", "Vĩnh", "Thanh", "Kim", "Bạch", "Thiện", "Tối", "Hoằng", "Liên", "Mật", "Đàn"], "dem": ["Tịnh", "Huệ", "Giác", "Minh", "Pháp", "Niệm", "Tuệ", "Chân", "Như", "Hải", "Tâm", "Nguyên", "Duyên", "Ngộ", "Hạnh", "Nhẫn"], "ten": ["Không", "Đức", "Viễn", "Trí", "Thường", "Lạc", "Giới", "Định", "Tịch", "Quang", "Bi", "Nguyện", "Nghiệp", "Trụ", "An", "Thanh", "Hải", "Trực", "Giải", "Chứng", "Sinh", "Đạo"]}, "phu_hai": {"mau": "ho dem ten", "ho": ["Tùng Sinh", "Hải Du", "Triều Tịch", "Xích Tiêu", "Bích Hải", "Thủy Nguyệt", "Thanh Phong", "Huyền Phủ", "Đằng Nguyên", "Thạch Xuyên", "Sơn Bản", "Lâm Hạ", "Mộc Thôn", "Tiểu Dã", "Cao Kiều", "Điền Trung", "Bình Thủ", "Sâm Nghiêm"], "dem": ["Thái", "Kiếm", "Nhất", "Tam", "Dã", "Cửu", "Hải", "Phong", "Thủy", "Liên", "Ảnh", "Chiếu", "Nguyệt", "Tử", "Tín", "Đạo"], "ten": ["Lang", "Hùng", "Tử", "Ngộ", "Tín", "Đạo", "Nhẫn", "Quang", "Trực", "Kiên", "Dũng", "Thái", "Mã", "Tả", "Vệ", "Môn", "Trượng", "Tế", "Nhất", "Nhĩ", "Thảo", "Tảo"]}};
// Sinh tên không trùng: duyệt tổ hợp họ x đệm x tên theo thứ tự xáo trộn bằng rng riêng của ván (24*18*24 = 10368 tổ hợp)
function taoTen(rng, used, qg) {
  const k = KHO_TEN[qg] || KHO_TEN.dai_duc, pick = l => l[Math.floor(rng() * l.length)];
  const mk = () => (k.mau === 'ho dem ten' ? pick(k.ho) + ' ' : '') + pick(k.dem) + ' ' + pick(k.ten);
  for (let i = 0; i < 300; i++) { const t = mk(); if (!used.has(t) && !/^(\S+) $/.test(t)) { used.add(t); return t; } }
  let n = 2, t; do { t = mk() + ' ' + n++; } while (used.has(t)); used.add(t); return t;
}
const ACT = { lam_viec: 'làm việc', tu_luyen: 'tu luyện', di_cho: 'đi chợ', tuan_tra: 'tuần tra', nghi: 'nghỉ ngơi', di_lai: 'đi sang nơi khác' };
const TINH = window.TCG ? TCG.ten : { chinh_truc: 'chính trực', tham: 'tham lam', nhat_gan: 'nhát gan', trong_nghia: 'trọng nghĩa', da_nghi: 'đa nghi', hieu_thang: 'hiếu thắng', nhan_tu: 'nhân từ', to_mo: 'tò mò' };   // G2.2: bộ 32 tính cách ở he/tinh_cach.js
const TD = { tin_can: ['tin cẩn', 'ok'], than_thien: ['thân thiện', 'ok'], trung_lap: ['trung lập', ''], lanh_nhat: ['lạnh nhạt', 'bad'], thu_dich: ['thù địch', 'bad'] };
const REL_T = { ban: 'bạn bè', thu: 'có thù', thay_tro: 'thầy trò', dong_lieu: 'đồng liêu', xa_la: 'xa lạ', dao_lu: 'đạo lữ' };
const VO = ['Thương nhân', 'Thợ rèn', 'Thầy lang', 'Tiểu nhị'];
const NPCS = [], REL = {}; const relKey = (a, b) => a < b ? a + '|' + b : b + '|' + a;
// Tạo NPC lúc khởi tạo ván: 4 người mỗi nút (3 thuộc thế lực của nút, 1 người buôn), tên không trùng, tính cách và quan hệ theo seed.
function taoNpc(seed) {
  window.NPC_SEED = (seed >>> 0) || 1; NPCS.length = 0; Object.keys(REL).forEach(k => delete REL[k]);
  let sv = (seed >>> 0) || 1; const rng = () => { sv = (sv * 1664525 + 1013904223) % 4294967296; return sv / 4294967296; };
  const nodes = DATA.ban_do.nut, chv = DATA.chuc_vu, used = (window.TEN_USED = new Set()), TK = Object.keys(TINH); let id = 0;
  nodes.forEach((n, ni) => {
    if (n.tier === 'VY') return;   // vùng yêu thú: không có NPC cư dân
    const so = n.so_npc || 4, dau = NPCS.length;   // bản Đại Dực (dd/): nút gộp có nhiều người hơn
    for (let j = 0; j < so; j++) {
      const vo = j % 4 === 3, k = vo || (n.so_tl != null && j >= n.so_tl) ? null : n.xep_tl ? n.xep_tl[j - (j >> 2)] || null : (n.the_luc.length ? n.the_luc[j % n.the_luc.length] : null);
      const cv = vo ? VO[(ni + (j >> 2)) % VO.length] : (k && chv[k] ? chv[k][(ni + j * 2) % chv[k].length] : 'Dân làng');
      const hs = window.TCG ? TCG.hoSo(TCG.thanPhan({ cv, k, vo }), rng) : { chinh: [], w: {} }, tinh = hs.chinh;   // G2.2: hồ sơ tag chính/phụ theo thân phận
      const ten = taoTen(rng, used, n.quoc_gia);
      const tuan = /Kỳ|Hộ|Binh|Võ|Bộ|Thị|Bổ|Vệ|Quân/.test(cv);
      NPCS.push({ id: id++, ten, cv, k, node: n.id, vo, tinh, tag_w: hs.w, tp: hs.tp, hc: 0, th: 0, bt: 0, biet: {}, ap: { lam_viec: 0, tu_luyen: 0, di_cho: 0, tuan_tra: 0, nghi: 0, di_lai: 0 }, nen: { lam_viec: 1.2, tu_luyen: vo ? 0.2 : 0.7 + rng() * 0.8, di_cho: 0.5 + rng() * 0.6, tuan_tra: tuan ? 1.3 : 0.2, nghi: 0.6, di_lai: vo ? 0.02 : 0.15 + rng() * 0.25 }, hanh: '', c: 0, qua: 0, nac: 3 + (ni % 9) }); window.NpcCD && NpcCD.gan(NPCS[NPCS.length - 1]);
    }
    const a = NPCS[dau], b = NPCS[dau + 1]; REL[relKey(a.id, b.id)] = ['thu', 'ban', 'thay_tro'][ni % 3];
    if (ni % 4 === 0 && ni + 1 < nodes.length && nodes[ni + 1].tier !== 'VY') REL[relKey(b.id, NPCS.length + 2)] = ni % 8 === 0 ? 'thu' : 'ban';
  });
}
taoNpc(1);

// ---------- Khu do sự kiện sinh: dự trữ từ đầu ván, mở khi sự kiện đạt bước mo_khu (60, 68) ----------
S.khu_an = {};
function taoKhuAn(seed) {
  let sv = (((seed >>> 0) || 1) ^ 0x9e3779b9) >>> 0; const rg = () => { sv = (sv * 1664525 + 1013904223) % 4294967296; return sv / 4294967296; };
  const chon = [];
  (DATA.khu_do_su_kien || []).forEach(k => {
    const cells = k.o_hop_le_dai_duc.slice(); let o = null;
    for (let i = 0; i < 400 && !o; i++) { const c = cells[Math.floor(rg() * cells.length)]; if (chon.every(p => Math.hypot(p[0] - c[0], p[1] - c[1]) >= k.quy_tac_vi_tri.cach_khu_moi)) o = c; }
    chon.push(o); S.khu_an[k.id] = { id: k.id, ten: k.ten, loai: 'Thôn', x: o[0], y: o[1], tang: 'C4', chu_nut: [], thu_linh: null, moi_truong: ['đồng bằng', 'rừng'], the_luc: [],
      tuong_tac: 'Làng dựng bởi dân tị nạn; quán, nhà trưởng thôn, ruộng và bãi quanh.', tier: 'T4', quoc_gia: k.quoc_gia, su_kien: k.su_kien, mo: false };
  });
}
function taoNpcNut(n) {
  const chv = DATA.chuc_vu, TK = Object.keys(TINH), used = window.TEN_USED || new Set(), ni = DATA.ban_do.nut.length; let id = NPCS.length;
  for (let j = 0; j < 4; j++) {
    const kd = DATA.dia_diem && DATA.dia_diem[n.id], coDD = t => !!kd && kd.dia_diem.some(d => d.id === t); const vo = j === 3, cv = vo ? VO[ni % VO.length] : j === 0 && coDD('nha_truong_thon') ? 'Trưởng thôn' : j === 1 && coDD('tiem_ren') ? 'Thợ rèn' : 'Dân làng'; const hs = window.TCG ? TCG.hoSo(TCG.thanPhan({ cv, k: null, vo }), rnd) : { chinh: [], w: {} }, tinh = hs.chinh;
    NPCS.push({ id: id++, ten: taoTen(rnd, used, n.quoc_gia), cv, k: null, node: n.id, vo, tinh, tag_w: hs.w, tp: hs.tp, hc: 0, th: 0, bt: 0, biet: {}, ap: { lam_viec: 0, tu_luyen: 0, di_cho: 0, tuan_tra: 0, nghi: 0, di_lai: 0 },
      nen: { lam_viec: 1.2, tu_luyen: vo ? 0.2 : 0.7 + rnd() * 0.8, di_cho: 0.5 + rnd() * 0.6, tuan_tra: 0.2, nghi: 0.6, di_lai: vo ? 0.02 : 0.15 + rnd() * 0.25 }, hanh: '', c: 0, qua: 0, nac: 3 + (ni % 9) }); window.NpcCD && NpcCD.gan(NPCS[NPCS.length - 1]);
  }
  const a = NPCS[NPCS.length - 4], b = NPCS[NPCS.length - 3]; REL[relKey(a.id, b.id)] = 'ban';
}
function moKhu(id) {
  const n = S.khu_an[id]; if (!n || n.mo) return; n.mo = true;
  const ds = DATA.ban_do.nut.filter(m => m.id !== n.id && m.tier !== 'VY').sort((a, b) => Math.hypot(a.x - n.x, a.y - n.y) - Math.hypot(b.x - n.x, b.y - n.y)).slice(0, 2);
  DATA.ban_do.nut.push(n); NODE[n.id] = n;
  ds.forEach(m => { const km = Math.max(40, Math.round(Math.hypot(m.x - n.x, m.y - n.y) * 30)); DATA.ban_do.canh.push({ a: n.id, b: m.id, km }); (ADJ[n.id] = ADJ[n.id] || {})[m.id] = km; (ADJ[m.id] = ADJ[m.id] || {})[n.id] = km; window.ADJ_V = (window.ADJ_V || 0) + 1; });
  DATA.dia_diem[n.id] = { khuon: 'thon', dia_diem: JSON.parse(JSON.stringify(DATA.khuon_thon)), canh: [] }; taoNpcNut(n);
  log(`Một khu mới hiện ra trên bản đồ: ${n.ten} (nối với ${ds.map(m => m.ten).join(', ')}).`, 'a');
}
taoKhuAn(1);
const cuc = ma => DATA.cuc_tinh[ma];
const relOf = (a, b) => REL[relKey(a.id, b.id)] || (a.k && a.k === b.k ? 'dong_lieu' : 'xa_la');
// hảo cảm khu vực: người đang ở nơi này quý bạn hơn, nhưng tiếng tốt chỉ đưa tới mức thân thiện (thaiDo: 10); thân hơn phải tự kết giao. Ẩn thân thì không ai biết là bạn. (chốt 2026-12-23, số tạm)
const HCKV_TRAN = 10;
function haoCamKV(d) { if (S.tag.includes('an_than')) return 0; let n = 0; NPCS.forEach(p => { if (!p || p.vo || p.chet || p.node !== S.node || (p.hc || 0) >= HCKV_TRAN) return; p.hc = Math.min(HCKV_TRAN, (p.hc || 0) + d); n++; }); return n; }
// trò chuyện nhiều lần với một người trong tháng thì giảm dần (the_gioi/91: đếm theo hành động và đối tượng, sang tháng đặt lại)
function lapNoi(p) { const t = Math.floor((S.ngay - 1) / 30); if (!S.noi_lap || S.noi_lap.t !== t) S.noi_lap = { t, n: {} }; const n = S.noi_lap.n[p.id] || 0; S.noi_lap.n[p.id] = n + 1; return Math.round(Math.pow(window.CS && CS.CF && CS.CF.lap || 0.6, n) * 100) / 100; }
function themViec(v) { v.id = S.viec.length; v.ngay = S.ngay; v.node = S.node; v.an = S.tag.includes('an_than'); S.viec.push(v); if (v.an) return; NPCS.forEach(p => { if (!p.vo && p.node === S.node) p.biet[v.id] = true; }); }
function tinLan() {
  const rec = S.viec.slice(-20);
  NPCS.forEach(p => { if (p.vo) return; rec.forEach(v => { if (v.an || p.biet[v.id]) return; let q = 0; if (v.k && p.k === v.k) q = 0.06; else if (NPCS.some(o => !o.vo && o.node === p.node && o.biet[v.id])) q = 0.08; if (q && rK("tin_lan", p.id, v.id) < q) p.biet[v.id] = true; }); });
}
const W = (p, c) => c === 'tan_nhan' ? (p.tinh.includes('chinh_truc') ? 2 : p.tinh.includes('trong_nghia') || p.tinh.includes('nhan_tu') ? 1.5 : p.tinh.includes('tham') ? 0.5 : p.tinh.includes('hieu_thang') ? 0.6 : 1) : c === 'nhan_hau' ? (p.tinh.includes('nhan_tu') || p.tinh.includes('trong_nghia') ? 1.5 : p.tinh.includes('tham') ? 0.7 : 1) : 0;
function diemNpc(p) { let s = 0; S.viec.forEach(v => { if (!p.biet[v.id]) return; if (v.cuc === 'nhan_hau') s += W(p, 'nhan_hau'); else if (v.cuc === 'tan_nhan') s -= W(p, 'tan_nhan'); }); return s; }
function nhanRaNpc(p) { return !p.vo && !S.tag.includes('an_than') && S.viec.some(v => p.biet[v.id]); }
function hcEff(p) { if (p.vo) return 0; const q = p.k && S.qh[p.k]; let h = p.hc - p.th; if (q) h += (q.hc - q.th) * 2; if (p.k && S.thanh_vien[p.k]) h += 8; if (!S.tag.includes('an_than')) h += diemNpc(p) * 8; return Math.round(h); }
function thaiDo(p) { const h = hcEff(p); return h >= 30 ? 'tin_can' : h >= 10 ? 'than_thien' : h > -10 ? 'trung_lap' : h > -30 ? 'lanh_nhat' : 'thu_dich'; }
const lc = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
function loiChao(p) {
  if (p.vo) return `"${pick(['Khách quan cần gì?', 'Hàng tốt, giá phải chăng.', 'Mời vào xem.'])}" <span class="m">(người buôn: không dính nhân quả, chỉ giao dịch)</span>`;
  if (S.tag.includes('an_than')) return '"Ngươi là ai? Che mặt kín mít thế kia, ta chưa gặp bao giờ."';
  const mine = S.viec.filter(v => p.biet[v.id]); const td = thaiDo(p), T = t => p.tinh.includes(t);
  const pickV = c => mine.filter(v => v.cuc === c).slice(-1)[0];
  const tn = pickV('tan_nhan'), nh = pickV('nhan_hau'), pt = pickV('phuc_tap');
  if (tn && td !== 'tin_can') return `"Kẻ đã ${lc(tn.mo_ta || 'gây ra chuyện đó')}... ${T('chinh_truc') ? 'Ta sẽ báo quan.' : T('nhat_gan') ? 'Xin... xin đừng làm hại ta!' : T('hieu_thang') ? 'Ngươi còn dám vác mặt đến đây?' : T('tham') ? 'Có bạc thì ta coi như chưa từng thấy.' : 'Tránh xa ta ra.'}"`;
  if (nh) return `"Ngài chính là người đã ${lc(nh.mo_ta || 'làm việc nghĩa')}! ${T('nhan_tu') || T('trong_nghia') ? 'Ơn này không bao giờ quên.' : 'Xin nhận của tôi một lời cảm tạ.'}"`;
  if (pt) return `"Nghe nói ngài đã ${lc(pt.mo_ta || 'quyết một việc lớn')}. Đúng sai khó phán, nhưng ta nhớ."`;
  const xg = mine.filter(v => v.cuc === 'xong').slice(-1)[0], bo_ = mine.filter(v => v.cuc === 'bo').slice(-1)[0];
  if (xg) return `"Ngài là người đã làm xong «${xg.ten_ev}» phải không? Chuyện đó lan khắp ${xg.k ? FACT(xg.k) : 'vùng này'}."`;
  if (bo_) return `"Nghe nói ngài bỏ dở «${bo_.ten_ev}»... ${T('da_nghi') ? 'Ta không tin ngài được.' : 'Thôi, mỗi người một việc.'}"`;
  if (td === 'lanh_nhat') return '"Đi đường nào thì đi, đừng làm phiền ta."';
  if (td === 'thu_dich') return '"Ngươi còn mặt mũi đến đây à?"';
  return `"${T('to_mo') ? 'Ngài từ đâu đến? Kể ta nghe với.' : T('da_nghi') ? 'Người lạ à? Ta chưa quen.' : T('nhan_tu') ? 'Chào ngài, đường xa vất vả.' : 'Chào ngài.'}"`;
}
// ===== Tin có cấu trúc (G4.1) =====
// Mỗi tin: { id, t, ngay (ngày biết), ve? (ngày sự việc), khoa? (thay tin cũ cùng khoá), nguon, ro (chắc đúng; tin mô phỏng luôn true), st: moi|cu|qua|sai, node? }
function tinChuan() {   // save cũ: mảng chuỗi → đối tượng
  if (!Array.isArray(S.tin)) S.tin = [];
  if (S.tin.some(x => typeof x === 'string')) S.tin = S.tin.map(x => typeof x === 'string' ? { id: 0, t: x, ngay: S.ngay, nguon: 'khac', ro: false, st: 'cu' } : x);
  return S.tin;
}
function themTin(o) {
  if (typeof o === 'string') o = { t: o };
  const L = tinChuan();
  const x = Object.assign({ nguon: 'khac', ro: false, st: 'moi', ngay: S.ngay }, o);
  x.id = S.tin_id = (S.tin_id || 0) + 1;
  if (x.khoa) L.forEach(y => { if (y.khoa === x.khoa && y.st !== 'qua') y.st = 'qua'; });   // tin mới cùng khoá thay tin cũ
  L.unshift(x); if (L.length > 40) L.length = 40;
  return x;
}
function tinHien() {   // danh sách để vẽ (mới nhất trước); tin có ngày sự việc đã qua → 'qua'
  const L = tinChuan();
  L.forEach(y => { if (y.ve != null && y.ve < S.ngay && y.st !== 'qua' && y.st !== 'sai') y.st = 'qua'; });
  return L;
}
function tinDaXem() { tinChuan().forEach(y => { if (y.st === 'moi') y.st = 'cu'; }); }   // mở tab Tin: mới → cũ
function tinChu(x) { return typeof x === 'string' ? x : x.t; }
function ghiTin(msg, node) { if (!NODE[node]) return; if (node === S.node) { themTin({ t: 'Ở đây: ' + msg, nguon: 'chung_kien', ro: true, node }); log(msg, 'm'); } else if (rK("tin", node) < 0.2) themTin({ t: `Tin từ ${NODE[node].ten}: ${msg}`, nguon: 'nghe_ngong', ro: true, node }); }
function npcXH() {
  const g = {}; NPCS.forEach(p => { if (!p.vo && !p.chet) (g[p.node] = g[p.node] || []).push(p); });
  if (window.QH) QH.ngay(g);   // G9.1a: quan hệ từng cặp (hảo cảm / thù / độ quen), nhãn REL đổi theo ngưỡng
  Object.keys(g).forEach(nd => {
    const a = g[nd]; if (a.length < 2 || rK("xh", nd) > 0.4) return; const i = rKint("xh", 0, a.length - 1, nd); let j = rKint("xh", 0, a.length - 1, nd); if (i === j) j = (j + 1) % a.length;
    const x = a[i], y = a[j], r = relOf(x, y), has = (p, t) => p.tinh.includes(t); let m = null;
    if (r === 'thu') {
      if (!window.XH && rK("xh", nd) < (has(x, 'hieu_thang') || has(y, 'hieu_thang') ? 0.6 : 0.25) && !x.bt && !y.bt) { /* G9.3: đánh nhau thật qua thách đấu (he/xa_hoi.js) */ const w = rK("xh", nd) < 0.5 ? x : y, l = w === x ? y : x; l.bt = rKint("xh", 3, 6, nd); m = `${w.ten} và ${l.ten} xông vào ẩu đả; ${l.ten} bị thương.`; if (window.BIET) { BIET.su(w, 'au_da'); BIET.su(l, 'au_da'); } }
      else { m = `${x.ten} và ${y.ten} cãi nhau gay gắt.`; if (window.BIET) { BIET.su(x, 'cai'); BIET.su(y, 'cai'); } }
    } else if (r === 'ban' || r === 'dong_lieu') {
      const hurt = x.bt ? x : y.bt ? y : null; if (hurt) { const o = hurt === x ? y : x; hurt.bt = Math.max(0, hurt.bt - 2); m = `${o.ten} chăm sóc ${hurt.ten} đang bị thương.`; if (window.BIET) BIET.su(o, 'cham_soc'); } else m = null;   // chuyện phiếm không đáng ghi
    } else if (r === 'thay_tro') { const [th, tr] = (x.nac || 0) >= (y.nac || 0) ? [x, y] : [y, x]; m = `${th.ten} chỉ điểm công phu cho ${tr.ten}.`; if (window.BIET) BIET.su(th, 'chi_diem'); if (window.TIM && TIM.chiDiemNpc) TIM.chiDiemNpc(th, tr); }
    else if (!window.QH && rK("xh", nd) < 0.3) { if (has(x, 'hieu_thang') && has(y, 'hieu_thang')) { REL[relKey(x.id, y.id)] = 'thu'; m = `${x.ten} và ${y.ten} xích mích ngay lần đầu gặp.`; } else if (!has(x, 'da_nghi') || !has(y, 'da_nghi')) { REL[relKey(x.id, y.id)] = 'ban'; m = `${x.ten} và ${y.ten} làm quen, trở thành bạn.`; } }
    if (m) ghiTin(m, nd);
  });
}
function npcSim() {
  NPCS.forEach(p => {
    if (p.chet) return;   // G5.8: bị kết liễu (vòng đời / kế vị: để sau)
    // G2.1: bộ chọn chung he/chon.js (nền theo tính cách × (1 + áp lực) × bối cảnh + nhiễu; NPC thân phận 2 hành động/ngày)
    const ds = CHON.npcNgay(p, () => rK("sim", p.id)); p.hanh = ds[0]; p.hanh2 = ds[1] || ''; p.c += ds.length;   // G2.6: hệ quả (tu vi/nấc, bạc, chữa thương) áp trong CHON.npcNgay sau từng hành động
    if (ds.includes('di_lai')) { const nb = Object.keys(ADJ[p.node] || {}); if (nb.length && rK("sim", p.id) < 0.5) { const to = rKpick("sim", nb, p.id); if (rK("sim", p.id) < 0.3) themTin({ t: `${p.ten} (${p.cv}) rời ${NODE[p.node].ten} đi ${NODE[to].ten}.`, nguon: 'nghe_ngong', ro: true, node: p.node }); p.node = to; } }
  });
  npcXH(); tinLan();
  if (S.tin.length > 40) S.tin.length = 40;   // (themTin cũng giữ trần 40)
}
// ---------- tương tác người chơi ↔ NPC ----------
function quaGia() { return Math.max(10, Math.round(DATA.gia_base[dai(S.nac)] * 0.002)); }
const banCua = p => NPCS.filter(o => !o.vo && o.id !== p.id && ['ban', 'thay_tro', 'dong_lieu', 'ket_nghia', 'dao_lu', 'gia_dinh'].includes(relOf(p, o)));
function npcAct(id, a) {
  const p = NPCS[id]; if (!p || p.node !== S.node || S.dang) return; const td = thaiDo(p); let m = '';
  if (window.TCG && !p.vo) TCG.themQuen(id, a);   // G2.5: tiếp xúc làm quen dần, đủ quen mới biết tính cách
  if (a === 'chao') { m = loiChao(p) + (p.bt ? ` <span class="m">(đang bị thương)</span>` : ''); }
  else if (a === 'chuyen') {
    if (td === 'lanh_nhat' || td === 'thu_dich') m = '"Ta không có gì để nói với ngươi."';
    else { const lap = lapNoi(p); p.hc += lap; const o = NPCS.filter(q => !q.vo && q.node === p.node && q.id !== p.id); const x = o.length ? pick(o) : null;
      m = x ? `"${x.ten}? ${({ ban: 'Là bạn ta.', thu: 'Hai bên có thù, ngài chớ để ý.', thay_tro: 'Thầy trò với nhau đó.', dong_lieu: 'Đồng liêu cả.', xa_la: 'Ta không quen lắm.', dao_lu: 'Đạo lữ của ta đó.', gia_dinh: 'Người nhà ta.' })[relOf(p, x)]}"` : '"Dạo này yên ắng."';
      if (td === 'tin_can') { const ot = banCua(p).slice(0, 2).map(b => `${b.ten} (${p.vc && p.dl === b.id ? 'vợ chồng' : REL_T[relOf(p, b)]})`).join(', '); m += ot ? ` Người thân cận của ta: ${ot}.` : ''; }
      if (window.QHN && QHN.keChuyen) m += QHN.keChuyen(p);
      if (lap < 0.3) m += ' <span class="m">(Tháng này đã nói với nhau nhiều, nói thêm cũng không thân hơn mấy.)</span>'; }
  } else if (a === 'qua') {
    const c = quaGia(); if (S.bac < c) { m = 'Không đủ bạc.'; } else { S.bac -= c; const d = p.tinh.includes('tham') ? 6 : p.tinh.includes('da_nghi') ? 1 : 3; p.hc += d; banCua(p).forEach(b => b.hc += 1);
      m = p.tinh.includes('da_nghi') ? '"Quà? Ngài có ý đồ gì?" (hảo cảm +1)' : p.tinh.includes('tham') ? '"Ha, ngài thật hào phóng!" (hảo cảm +6)' : '"Cảm tạ ngài." (hảo cảm +3)'; log(`Biếu ${p.ten} ${c} bạc.`, 'a'); }
  } else if (a === 'nho') {
    if (td === 'thu_dich' || td === 'lanh_nhat') m = '"Nhờ ta? Không đời nào."';
    else if (td === 'trung_lap') m = '"Ta không quen biết ngài đủ để giúp."';
    else if (S.thuong.length) { S.thuong = []; p.hc -= 2; m = '"Để ta băng bó cho." (đã chữa thương thế)'; log(`${p.ten} chữa thương cho bạn.`, 'g'); }
    else if (td === 'tin_can' && !p.qua) { p.qua = 1; themVat('Thuốc cầm máu', 2); m = '"Cầm lấy, ta có dư." (nhận Thuốc cầm máu x2)'; }
    else m = '"Hiện giờ ngài chưa cần gì cả, cứ đến khi cần."';
  } else if (a === 'xin_loi') { const c = quaGia() * 2; if (S.bac < c) m = 'Không đủ bạc.'; else { S.bac -= c; p.th = Math.max(0, p.th - 8); p.hc += 3; m = `Bạn xin lỗi và bồi thường ${c} bạc. Thái độ dịu đi.`; log(`Bồi thường ${p.ten} ${c} bạc.`, 'a'); } }
  else if (a === 'dau') {
    const lv = Math.max(1, Math.min(18, p.nac + 2 + (p.tinh.includes('hieu_thang') ? 1 : 0))); const b = battle('vua', p.ten, lv, { theLuc: p.k, npc: p.id });
    if (b.win) { p.bt = 30; p.hc -= 30; p.th += 20; banCua(p).forEach(o => o.th += 10); if (p.k) { const q = S.qh[p.k] = S.qh[p.k] || { hc: 0, th: 0 }; q.th += 2; }
      themViec({ ma: 'hanh_hung_npc', mo_ta: `ra tay hành hung ${p.ten}`, cuc: 'tan_nhan', k: p.k, ten_ev: '' }); m = `Bạn đánh bại ${p.ten}. ${p.ten} bị thương, bạn bè của họ ghi hận.${S.tag.includes('an_than') ? ' (Bạn đang ẩn thân nên không ai biết là bạn.)' : ''}`; }
    else { m = S.vua_bat === S.ngay ? `${p.ten} đánh bại bạn.` : `${p.ten} đánh bại bạn. Bạn bị thương, rút lui.`; p.hc -= 5; if (window.KT && KT.doiGia) m += KT.doiGia(p); }
  } else if (a === 'mua') { const c = Math.max(1, Math.round((window.KTE ? KTE.gia('dan_hoi_hp', 1) : Math.round(DATA.gia_base[dai(S.nac)] * 0.01) + 5) * (window.TP ? TP.fx('potMul') : 1))), ly = window.KTE ? KTE.chan() : ''; if (ly) m = 'Không bán: ' + ly + '.'; else if (S.bac < c) m = 'Không đủ bạc.'; else { S.bac -= c; themVat('Thuốc cầm máu', 1); m = `Mua Thuốc cầm máu (-${c} bạc).`; log(m, 'a'); } }
  S.npcMsg = m; S.chan = null; render();
}
function chanDuong() {
  const t = NPCS.find(p => !p.vo && p.node === S.node && p.k && (p.hanh === 'tuan_tra' || p.hanh2 === 'tuan_tra') && !p.bt && nhanRaNpc(p) && hcEff(p) <= -20);
  if (t) { S.npc = t.id; S.chan = t.id; S.npcMsg = loiChao(t) + '<br><b class="warn">Lính tuần tra chặn đường! Xin lỗi, ra tay, hoặc rời đi.</b>'; log(`${t.ten} (${t.cv}) nhận ra bạn và chặn đường.`, 'b'); }
}
// ---------- điều kiện sự kiện ----------
function dkChiSo(c) {
  if (c.dau_an) return (Array.isArray(c.dau_an) ? c.dau_an : [c.dau_an]).some(m => S.dau_an.some(d => d.ma === m)) === (c.co !== false);
  if (c.tag === 'an_than') return S.tag.includes('an_than') === (c.co !== false);
  const t = c.chi_so;
  if (t === 'co_thuong_the') return (S.thuong.length > 0) === (c.gia_tri === 1);
  if (t === 'co_dai_thuong') return (TT.bac() === 2) === (c.gia_tri === 1);
  if (t === 'thang_tran_manh_hon') return !!S._thang;
  if (t === 'thua_tran') return !!S._thua;
  if (cur(t)) { const r = S[cur(t)] / mx(t); const v = c.gia_tri; return c.so_sanh === '<' ? r < v : c.so_sanh === '>' ? r > v : true; }
  return true;
}
// điều kiện vùng của sự kiện tại nút nodeId (dùng chung người chơi + NPC — G2.7c)
function khuKhop(ev, nodeId, kich) {
  const k = ev.khu || {}; const n = NODE[nodeId]; if (!n) return false;
  if (ev.khu_demo) return ev.khu_demo.includes(nodeId);
  if (k.quoc_gia && !k.quoc_gia.includes(n.quoc_gia || 'dai_duc')) return false;
  if (k.loai_nut && !k.loai_nut.includes(n.loai)) return false;
  if (k.dia_tang && !k.dia_tang.some(t => TANG[n.loai].includes(t))) return false;
  if (k.vung_yeu_thu) { if (!(n.tier === 'VY' && (k.vung_yeu_thu.includes('*') || k.vung_yeu_thu.includes(n.vy)))) return false; }
  else if (n.tier === 'VY' && (k.loai_nut || k.dia_tang)) return false;
  if (k.moi_truong && !k.moi_truong.some(m => n.moi_truong.includes(m) || (kich === 'duong_di' && ['đường', 'đồng bằng', 'rừng', 'núi'].includes(m)))) return false;
  if (k.linh_vuc) { const lv = n.the_luc.map(t => DATA.thu_the_luc[t] && DATA.thu_the_luc[t].linh_vuc); if (!k.linh_vuc.some(x => lv.includes(x))) return false; }
  return true;
}
function eligible(ev, kich, ctx) {
  const id = ev.id; const st = S.su_kien[id];
  if (S.co_chu && S.co_chu[id] && S.co_chu[id].tt !== 'dang') return false;   // G2.7c: cơ duyên không lặp lại đã bị người khác lấy (đang theo đuổi thì vẫn chen được — E3)
  if (st) { if (ev.loai === 'khong_lap_lai' || ev.che_do_gan) return false; if (st.trang_thai === 'dang') return false; if (S.cd[id] && S.cd[id] > S.ngay) return false; }
  if (S.dang) return false;
  if (S.nac < ev.nac[0] || S.nac > Math.min(18, ev.nac[1] + (ev.suc_manh_so_voi_vung === 'vuot_vung' ? 0 : 0))) return false;
  if (ev.loai === 'lap_lai' && S.lastLap && S.ngay - S.lastLap < 2) return false;   // cơ duyên vặt cách nhau ít nhất 2 ngày
  const kh = ev.kich_hoat || 'vao_khu';
  if (ev.loai === 'lap_lai' && !ev.npc && (kich === 'moi_ngay' || kich === 'dang_bi_thuong') && S.dd && S.dd !== 'hub' && !/^(bai_|diem_thu|vung_|di_tich|hang|mo$|luong_son|thap_lam|cua_vao_an|o_thu)/.test(S.dd.replace(/^dt:/, ''))) return false;   // rắn, đá lăn, mưa đá... không xảy ra trong nhà
  if (ev.dd_vao) { if (kich !== 'vao_dia_diem' || S.dd !== ev.dd_vao) return false; }
  else if (ev.dd_loai && ddCoKhop(ev)) { if (kich !== 'vao_dia_diem' || !ddKhopLoai(ev, S.dd)) return false; }
  else { if (kich === 'vao_dia_diem') return false;
    if (kich === 'vao_khu' && kh !== 'vao_khu') return false;
    if (kich !== 'vao_khu' && kh !== kich) return false; }
  if (!khuKhop(ev, S.node, kich)) return false;
  if (ev.thanh_vien === 'chi_thanh_vien' && !S.thanh_vien[ev.the_luc]) return false;
  if (ev.thanh_vien === 'chi_ngoai' && S.thanh_vien[ev.the_luc]) return false;
  for (const g of (ev.nhom_loai_tru || [])) if (S.khoa[g] && S.khoa[g] !== id) return false;
  if (!(ev.dieu_kien_chi_so || []).every(dkChiSo)) return false;
  if (ev.suc_manh_so_voi_vung === 'trong_vung' && ev.nhom === 'viet_tay') {}
  return true;
}
const TOAN = [...DATA.su_kien.map(e => Object.assign(e, { id: e.id })), ...DATA.lap_lai, ...DATA.chuoi_chung];
const TOAN_ID = new Map(TOAN.map(e => [e.id, e]));   // sự kiện gốc chỉ đọc; trạng thái chạy nằm trong S.dang
function evCua(d) { return d ? TOAN_ID.get(d.id) : null; }
function evDang() { return evCua(S.dang); }
function thuTrigger(kich) {
  if (S.dang) return false;
  const c = TOAN.filter(e => eligible(e, kich));
  if (!c.length) return false;
  const w = c.map(e => Math.min(0.9, (e.xac_suat || 0.03) * S.mult * (window.THS ? THS.he(e) : 1))); let tot = 0;
  for (let i = 0; i < c.length; i++) { if (rK("su_kien", kich, c[i].id, S.node, S.dd || "") < w[i] * 0.5) { startEvent(c[i]); return true; } tot += w[i]; }
  return false;
}
// ---------- chạy sự kiện ----------
function batDau(ev) { return ev.buoc_dau || (ev.buoc && ev.buoc[0].id); }
function startEvent(ev) {
  (ev.nhom_loai_tru || []).forEach(g => S.khoa[g] = ev.id);
  S.su_kien[ev.id] = { trang_thai: 'dang', ngay: S.ngay };
  S.dang = { id: ev.id, step: ev.ket_qua ? null : batDau(ev), queue: null, bat: null, tien_do: 0, qh_gan: [] };
  log(`► Sự kiện: ${ev.ten}`, 'a');
  if (ev.ket_qua) S.dang.step = '__lap';
  render();
}
function stepOf(ev, id) { if (id === '__lap') return null; let s = (ev.buoc || []).find(b => b.id === id); if (s) return s; for (const n of (ev.nhanh || [])) { s = (n.buoc || []).find(b => b.id === id); if (s) return s; } return null; }
function finish(ok) {
  const d = S.dang, ev = evCua(d); if (ok) { apAll(ev.thuong_hoan_thanh, ev); S.su_kien[ev.id] = { trang_thai: 'xong', ngay: S.ngay }; S.tag.push('ky_uc:' + (ev.mau || ev.id)); if (ev.loai !== 'lap_lai') themViec({ ma: 'ky_uc', cuc: 'xong', k: ev.the_luc, ten_ev: ev.ten });   /* chuyện vặt lặp lại không thành tiếng đồn (phản hồi chơi thử, 0.6) */ log(`✔ Hoàn tất: ${ev.ten} (tag ẩn ky_uc:${ev.mau || ev.id})`, 'g');
    if (ev.loai === 'lap_lai') { S.su_kien[ev.id] = { trang_thai: 'xong', ngay: S.ngay }; S.cd[ev.id] = S.ngay + 30 * Math.max(1, Math.ceil((ev.cooldown_ngay || 5) / 30));   /* B0.5: hồi chiêu theo tháng (tối thiểu 1 tháng) */ S.lastLap = S.ngay; } }
  S.dang = null; render();
}
function bo() {
  const d = S.dang; if (!d) return; const ev = evCua(d);
  // từ chối giữa chừng: xoá hảo cảm / tag ẩn / quan hệ do sự kiện cấp, giữ dấu ấn
  d.qh_gan.forEach(([k, h, t]) => { const q = S.qh[k]; if (q) { q.hc -= h; q.th -= t; } });
  if (d.tag_gan) S.tag = S.tag.filter(t => !d.tag_gan.includes(t));   // tag do chính sự kiện này gắn (55 §1)
  S.dau_an.push({ ma: 'bo_giua_chung', ngay: S.ngay, mo_ta: `bạn đã bỏ giữa chừng: ${ev.ten}`, the_luc: ev.the_luc, ev: ev.mau || ev.id });
  if ((d.tien_do || 0) >= 2 && ev.the_luc) { const q = S.qh[ev.the_luc] = S.qh[ev.the_luc] || { hc: 0, th: 0 }; q.th += Math.min(3, Math.floor(d.tien_do / 2)); log(`Thù hận nhẹ với ${DATA.thu_the_luc[ev.the_luc] ? DATA.thu_the_luc[ev.the_luc].ten : ev.the_luc} vì bỏ dở.`, 'b'); }
  (ev.nhom_loai_tru || []).forEach(g => { if (S.khoa[g] === ev.id) delete S.khoa[g]; });
  if (ev.loai !== 'lap_lai') themViec({ ma: 'bo', cuc: 'bo', k: ev.the_luc, ten_ev: ev.ten }); S.su_kien[ev.id] = { trang_thai: 'bo', ngay: S.ngay }; if (ev.loai !== 'lap_lai') S.cd[ev.id] = S.ngay + 30;
  log(`✖ Bỏ sự kiện: ${ev.ten} (xoá quan hệ và tag do sự kiện; giữ dấu ấn).`, 'b'); S.dang = null; render();
}
function tiep(next) { const d = S.dang; d.tien_do++; if (!next) return finish(true); d.step = next; render(); }
function battle(kho, ten, lvOverride, o) {
  const lv = lvOverride || Math.max(1, Math.round((S.dang ? Math.min(evDang().nac[1], S.nac + 2) : S.nac) * (KHO[kho] || 1) / 1.2));
  if (window.CHIEN) { // P4: chiến đấu theo công pháp (he/chien.js)
    o = o || {}; const cb = S.chuan_bi || {}, kq = CHIEN.danh({ lv, kho, ten, theLuc: o.theLuc || (S.dang && evDang().the_luc) || null, loai: o.loai || 'nguoi', daThu: o.daThu, npc: o.npc != null ? (typeof o.npc === 'object' ? o.npc : NPCS[o.npc]) : null, thuLiem: false, tienCong: !!o.tienCong });
    const win = kq.win; if (!win && S.tag.includes('an_than')) { S.tag = S.tag.filter(x => x !== 'an_than'); log('Bị đánh bại: mất ẩn thân.', 'b'); }
    S.hp = win ? Math.max(1, Math.round(S.hp)) : Math.max(1, Math.round(TT.hpMaxHd() * 0.15)); TT.sauTran(win ? 'thắng nhưng kiệt sức' : 'thua trận');
    S._thang = win && lv > S.nac; S._thua = !win;
    log(`Trận với ${ten} (nấc ${lv}${kq.dich && kq.dich.bac ? ', ' + kq.dich.bac : ''}): ${win ? (kq.thuLiem ? 'THẮNG (thu liễm, không lấy mạng)' : 'THẮNG') : 'THUA'} sau ${kq.giay} giây (${kq.luot} đòn).`, win ? 'g' : 'b');
    return { win, lg: (kq.nhip || []).map(n => n.ghi).filter(Boolean), lv, ten, hp_after: S.hp, en: kq.dich, kq };
  }
  const en = { hp: 200 + 80 * lv, atk: 18 + 11 * lv, def: 8 + 7 * lv }; const lg = []; let p = Math.min(S.hp, Math.round(TT.hpMaxHd())), e = en.hp, r = 0;
  while (p > 0 && e > 0 && r < 40) { r++; const d1 = Math.max(1, atk() * (0.8 + rnd() * 0.4) - en.def * 0.5), d2 = Math.max(1, en.atk * (0.8 + rnd() * 0.4) - def() * 0.5); e -= d1; if (e > 0) p -= d2; if (r <= 5) lg.push(`Hiệp ${r}: bạn gây ${Math.round(d1)}, nhận ${e > 0 ? Math.round(d2) : 0}`); }
  const win = e <= 0; S.hp = Math.max(1, Math.min(S.hp, p)); if (!win && S.tag.includes('an_than')) { S.tag = S.tag.filter(x => x !== 'an_than'); log('Bị đánh bại: mất ẩn thân.', 'b'); } if (!win) S.hp = Math.max(1, Math.round(TT.hpMaxHd() * 0.15)); TT.sauTran(win ? 'thắng nhưng kiệt sức' : 'thua trận');
  S._thang = win && lv > S.nac; S._thua = !win;
  log(`Trận với ${ten} (nấc ${lv}): ${win ? 'THẮNG' : 'THUA'} sau ${r} hiệp.`, win ? 'g' : 'b');
  return { win, lg, lv, ten, hp_after: S.hp, en };
}
function chay(opt) { // thực hiện một lựa chọn kết quả
  let thang = null, th = [];
  if (opt.kiem_tra_khi_van || opt.xac_suat_co_so !== undefined) {
    const kv = opt.kiem_tra_khi_van || { xac_suat_co_so: opt.xac_suat_co_so, he_so_khi_van: opt.he_so_khi_van || 0.004 };
    const hs = (opt.ho_tro && opt.ho_tro[0] && opt.ho_tro[0].he_so) || 0; const p = Math.max(0.05, Math.min(0.95, kv.xac_suat_co_so + (kv.he_so_khi_van || 0.004) * S.khi_van + hs * (S.nac * 3)));
    thang = rnd() < p; log(`Thử vận may (${Math.round(p * 100)}%): ${thang ? 'THẮNG' : 'BẠI'}`, thang ? 'g' : 'b'); th = thang ? (opt.neu_thang || []) : (opt.neu_bai || []);
  } else th = opt.thuong || [];
  return th;
}
// ---------- hiển thị ----------
const vatTen = id => (DATA.nl_ten && DATA.nl_ten[id]) || (id === 'IT-001' ? 'Thuốc cầm máu' : id);
const FACT = k => (DATA.thu_the_luc[k] && DATA.thu_the_luc[k].ten) || k;
function renderEv() {
  const el = $('#ev'); const d = S.dang;
  if (!d) { el.innerHTML = `<span class="m">Không có sự kiện. Di chuyển trên bản đồ, sang tháng, hoặc chờ để gặp cơ duyên. (Sự kiện chỉ kích hoạt khi chơi trực tiếp; mô phỏng không kích hoạt sự kiện mới.)</span>`; return; }
  const ev = evCua(d); let h = `<b style="color:var(--acc)">${ev.ten}</b> <span class="m">· ${ev.thanh_vien ? ({ chi_thanh_vien: 'chỉ thành viên', chi_ngoai: 'chỉ người ngoài', bat_ky: 'bất kỳ' })[ev.thanh_vien] : ev.loai === 'lap_lai' ? 'cơ duyên lặp lại' : ''}${ev.canh_bao ? ' · <span class="warn">⚠ ' + ev.canh_bao + '</span>' : ''}</span><br><br>`;
  if (d.bat && d.bat.kq && window.veTran) { el.innerHTML = h + veTran(d.bat) + h2(); bindBat(); return; }
  if (d.bat) { h += `<div class="bat"><div><b>Bạn</b><div class="bar"><i style="width:${Math.round(100 * S.hp / mx('khi_huyet'))}%;background:var(--ok)"></i></div></div><div><b>${d.bat.ten} (nấc ${d.bat.lv})</b><div class="bar"><i style="width:${d.bat.win ? 0 : 60}%;background:var(--bad)"></i></div></div></div><div class="log">${d.bat.lg.map(x => `<p>${x}</p>`).join('')}<p class="${d.bat.win ? 'g' : 'b'}">Kết quả: ${d.bat.win ? 'thắng' : 'thua, bị thương, rút lui'} (khí huyết còn ${S.hp}/${mx('khi_huyet')})</p></div><button class="btn pri" id="bt_tiep">Tiếp tục</button>`; el.innerHTML = h + h2(); bindBat(); return; }
  if (d.step === '__lap') {
    const kq = ev.ket_qua; h += `<div class="story">${ev.mo_ta}</div>`; if (ev.npc) h += `<p class="npc">${ev.npc}</p>`;
    if (kq.kieu === 'co_dinh') h += `<br><button class="btn pri" id="lap_ok">Tiếp tục</button>`;
    else h += (kq.lua_chon || []).map((o, i) => `<button class="btn opt" data-lc="${i}">${o.nhan}${o.an_toan ? ' <span class="m">(an toàn)</span>' : (o.xac_suat_co_so !== undefined ? ` <span class="m">(may rủi)</span>` : '')}</button>`).join('');
    el.innerHTML = h + h2(); bindLap(); return;
  }
  const s = stepOf(ev, d.step); if (!s) { el.innerHTML = h + '<p class="warn">Lỗi: không thấy bước ' + d.step + '</p>'; return; }
  ddTheoBuoc(s); h += `<div class="story">${s.mo_ta}</div>`; if (s.dd) h += ddChip(s.dd); if (s.npc) h += `<p class="npc">— ${s.npc.chuc_vu || ''}${s.npc.the_luc ? ' (' + FACT(s.npc.the_luc) + ')' : ''}</p>`;
  if (s.vi_tri && s.vi_tri.ten) h += `<p class="m">📍 ${s.vi_tri.ten}</p>`; else if (s.vi_tri && s.vi_tri.kieu === 'ngau_nhien_gan') h += `<p class="m">📍 Điểm mới sinh ngẫu nhiên gần đây (cách ~${s.vi_tri.ban_kinh_km} km, biến mất khi xong bước)</p>`;
  const lc = s.yeu_cau && s.yeu_cau.lua_chon;
  if (s.loai === 'lua_chon' && lc) h += lc.map((o, i) => `<button class="btn opt" data-lc="${i}">${o.nhan}${o.kiem_tra_khi_van ? ' <span class="m">(may rủi)</span>' : ''}</button>`).join('');
  else if (s.loai === 'chien_dau') h += `<p class="m">Có trận chiến (${s.yeu_cau.do_kho}).</p><button class="btn pri" id="st_tiep">Chiến đấu</button>`;
  else if (s.loai === 'nop_vat') { const vt = s.yeu_cau.vat_pham; h += `<p class="m">Cần nộp: ${vatTen(vt)} x${slMon(vatTen(vt), slCan(vatTen(vt), s.yeu_cau.so, 'nop|' + vt))}. Có trong túi: ${slTui(vatTen(vt))}.</p><button class="btn pri" id="st_nop">Nộp</button> <button class="btn" id="st_mua">Mua (${Math.round(DATA.gia_base[2] * 0.05)} bạc)</button>`; }
  else if (s.loai === 'ket_thuc') h += `<br><button class="btn pri" id="st_tiep">Kết thúc</button>`;
  else h += `<br><button class="btn pri" id="st_tiep">${s.loai === 'den_vi_tri' ? 'Đi tới (tốn thời gian)' : s.loai === 'cho' ? 'Chờ' : 'Tiếp tục'}</button>`;
  el.innerHTML = h + h2(); bindStep(s);
}
function h2() { return S.dang ? `<hr style="border-color:var(--line)"><div class="row"><button class="btn" id="b_fast">⏩ Tua nhanh tới lựa chọn</button><button class="btn dng" id="b_bo">Bỏ sự kiện</button></div>` : ''; }
function bindCommon() { const f = $('#b_fast'); if (f) f.onclick = tuaNhanh; const b = $('#b_bo'); if (b) b.onclick = bo; }
function bindLap() {
  const d = S.dang, kq = evCua(d).ket_qua; bindCommon(); const ok = $('#lap_ok'); if (ok) ok.onclick = () => { apAll(kq.thuong, evCua(d)); finish(true); };
  document.querySelectorAll('[data-lc]').forEach(b => b.onclick = () => { const o = kq.lua_chon[+b.dataset.lc]; apAll(chay(o), evCua(d)); resolvePk(); finish(true); });
}
function bindBat() { bindCommon(); $('#bt_tiep').onclick = () => { const d = S.dang; const nx = d.bat.next; d.bat = null; if (d.bat_kind === 'pk') { d.bat_kind = null; render(); return; } tiep(nx); }; }
function resolvePk() { if (S._pk) { const k = S._pk; S._pk = null; const b = battle(k, 'kẻ phục kích', Math.max(1, S.nac)); log('Phục kích kết thúc.', b.win ? 'g' : 'b'); } }
function bindStep(s) {
  bindCommon(); const d = S.dang, ev = evCua(d);
  const go = () => { apAll(s.thuong_buoc, ev); resolvePk(); };
  if (s.loai === 'lua_chon') document.querySelectorAll('[data-lc]').forEach(b => b.onclick = () => { const o = s.yeu_cau.lua_chon[+b.dataset.lc]; apAll(chay(o), ev); resolvePk(); const nx = o.tiep !== undefined ? o.tiep : s.tiep; tiep(nx); });
  else if (s.loai === 'chien_dau') $('#st_tiep').onclick = () => { go(); d.bat = battle(s.yeu_cau.do_kho, ev.mau && ev.mau.startsWith('VT') ? 'kẻ truy sát' : (({ yeu_thu: 'hung thú', npc_truy_sat: 'kẻ truy sát', kiem_khach: 'kiếm khách' })[s.yeu_cau.thuc_the_nhiem_vu] || s.yeu_cau.thuc_the_nhiem_vu || 'kẻ địch'), null, { loai: s.yeu_cau.thuc_the_nhiem_vu === 'yeu_thu' ? 'yeu_thu' : 'nguoi' }); d.bat.next = s.tiep; render(); };
  else if (s.loai === 'nop_vat') { $('#st_nop').onclick = () => { const vt = s.yeu_cau.vat_pham; const can = slCan(vatTen(vt), s.yeu_cau.so, 'nop|' + vt); if ((S.tui[vatTen(vt)] || 0) >= can - 1e-6) { themVat(vatTen(vt), -can); log(`Đã nộp ${vatTen(vt)}`, 'g'); go(); tiep(s.tiep); } else { const br = (ev.nhanh || []).find(n => n.id === s.thieu_vat_pham_nhanh); log('Thiếu vật phẩm: hãy mua hoặc tìm.', 'b'); } }; $('#st_mua').onclick = () => { const p = Math.round(DATA.gia_base[2] * 0.05); if (S.bac >= p * s.yeu_cau.so) { S.bac -= p * s.yeu_cau.so; themVat(vatTen(s.yeu_cau.vat_pham), s.yeu_cau.so); log(`Mua ${vatTen(s.yeu_cau.vat_pham)} x${slMon(vatTen(s.yeu_cau.vat_pham), s.yeu_cau.so)} (-${p * s.yeu_cau.so} bạc)`, 'a'); render(); } else log('Không đủ bạc.', 'b'); }; }
  else $('#st_tiep').onclick = () => { go(); if (s.loai === 'den_vi_tri') ngayQua(Math.max(1, Math.round((s.vi_tri && s.vi_tri.ban_kinh_km || 4) / 4)), true); if (s.loai === 'cho') ngayQua(s.thoi_gian_ngay || 1, true); if (s.loai === 'mo_khu') moKhu(s.yeu_cau && s.yeu_cau.khu_do_su_kien); if (s.loai === 'ket_thuc') return tiep(null); tiep(s.tiep); };
}
function tuaNhanh() {
  let g = 0; const d = S.dang; if (!d) return; log('⏩ Tua nhanh: dừng ở mọi bước lựa chọn.', 'm');
  while (S.dang && g++ < 60) {
    const dd = S.dang; if (dd.bat) { const nx = dd.bat.next; dd.bat = null; tiep(nx); continue; }
    if (dd.step === '__lap') break;
    const s = stepOf(evCua(dd), dd.step); if (!s || s.loai === 'lua_chon') break;
    if (s.loai === 'nop_vat') { const vt = vatTen(s.yeu_cau.vat_pham); const can = slCan(vt, s.yeu_cau.so, 'nop|' + s.yeu_cau.vat_pham); if ((S.tui[vt] || 0) >= can - 1e-6) { themVat(vt, -can); apAll(s.thuong_buoc, evCua(dd)); resolvePk(); tiep(s.tiep); continue; } break; }
    if (s.loai === 'chien_dau') { apAll(s.thuong_buoc, evCua(dd)); resolvePk(); const b = battle(s.yeu_cau.do_kho, 'kẻ địch', null, { loai: s.yeu_cau.thuc_the_nhiem_vu === 'yeu_thu' ? 'yeu_thu' : 'nguoi' }); if (!b.win || S.hp < mx('khi_huyet') * 0.3) { dd.bat = b; dd.bat.next = s.tiep; log('Dừng: máu thấp hoặc thua trận.', 'b'); break; } tiep(s.tiep); continue; }
    if (s.loai === 'mo_khu') moKhu(s.yeu_cau && s.yeu_cau.khu_do_su_kien);
    apAll(s.thuong_buoc, evCua(dd)); resolvePk(); if (s.loai === 'den_vi_tri') ngayQua(Math.max(1, Math.round((s.vi_tri && s.vi_tri.ban_kinh_km || 4) / 4)), true); if (s.loai === 'cho') ngayQua(s.thoi_gian_ngay || 1, true);
    if (s.loai === 'ket_thuc') { tiep(null); break; } tiep(s.tiep);
  }
  render();
}
// ---------- bản đồ / di chuyển ----------
// G10.2: đi đường tính theo giờ (km/80 ngày đi bộ) ÷ hệ số tốc độ thú cưỡi (he/hanh_trang.js); qua 24 giờ mới sang ngày
/* Hạn / thời điểm hiển thị theo THÁNG (không còn ngày): d = số đơn vị lịch nội bộ, 30 = 1 tháng, tối thiểu 1 tháng */
function soThang(d) { return Math.max(1, Math.ceil(d / 30)); }
function hanThang(d) { return soThang(d) * 30; }
function mocThang(n) { const i = Math.floor((Math.max(1, n) - 1) / 30); return `tháng ${i % 12 + 1}/năm ${Math.floor(i / 12) + 1}`; }
function gioDi(km) { return Math.max(1, Math.round(km / 80 * 24 / (window.HTR ? HTR.toc() : 1))); }
function ngayDi(km) { return Math.max(1, Math.round(km / 80)); }
function chuDuong(km) { const g = gioDi(km); return g < 24 ? `${g} giờ` : `${(g / 24).toFixed(1)} tháng`; }
function di(to) {
  if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; }
  const O = window.DIO && DIO.vao; if (O) DIO.vao = null;   // 4.2: bước ô cuối vào nút (he/di_theo_o.js): cổng ra, giờ các bước trước đã tính; O.lai = quay về đúng nơi vừa rời
  const km = O ? 1 : ADJ[S.node][to]; if (!km) return; if (!O && window.CC && CC.chanRa(to)) return render(); if (!O && window.GCH && GCH.chanDi(to)) return render(); const g = O ? O.g : gioDi(km), tu = S.node; if (window.CC && !O) CC.roi(); if (O) delete S.o;
  log(O ? LOI.t(O.lai ? 'o.log.ve' : 'o.log.toi', { noi: NODE[to].ten }) : `Đi ${NODE[S.node].ten} → ${NODE[to].ten} (${km} km, ${chuDuong(km)}${window.HTR && HTR.toc() > 1 ? ', cưỡi ' + S.tb.thu_cuoi : ''}).`, 'm'); S.node = to; S.dd = 'hub'; S.npc = null; S.npcMsg = '';
  ddTroiGio(g); if (!O && window.DHN) { DHN.sauCanh(tu, to); if (S.chet) return render(); }   // 4.4b: địa hình hiểm dọc chặng, cùng mức hao với đi từng ô
  const ngoai = window.CC && CC.toiNut(tu);   // bị chặn ở cổng: sự kiện trong khu đợi tới khi qua (CC.qua)
  if (O && O.lai) return render();   // đi ra rồi quay lại: không gieo thêm sự kiện
  if (thuTrigger('duong_di')) return render(); if (ngoai) return render(); if (thuTrigger('vao_khu')) return render(); nhanRa(); chanDuong(); render();
}
function nhanRa() {
  const n = NODE[S.node];
  if (n.tier === 'VY') { const kn = n.nac_khuyen_nghi; log(`Vùng yêu thú (bậc ${n.bac}): ${n.loai_thu.map(t => t.ten).join(', ')}. Khuyến nghị nấc ${kn}+.${S.nac < kn - 2 ? ' Dấu hiệu rất nguy hiểm (xương thú, dấu vuốt): bạn còn yếu, nên lùi.' : S.nac < kn ? ' Hãy cẩn thận.' : ''}`, S.nac < kn - 2 ? 'b' : 'a'); } const rep = DATA && repScore();
  for (const k of n.the_luc) { const r = rep[k]; if (r && Math.abs(r) >= 2) log(`${FACT(k)}: người ở đây ${r > 0 ? 'nhìn bạn như một "anh hùng"' : 'nhìn bạn như một "tội đồ"'} (điểm danh tiếng ${r}).`, r > 0 ? 'g' : 'b'); }
}
function repScore() { const r = {}; S.dau_an.forEach(d => { if (!d.the_luc) return; const c = DATA.cuc_tinh[d.ma]; if (c === 'nhan_hau') r[d.the_luc] = (r[d.the_luc] || 0) + 1; else if (c === 'tan_nhan') r[d.the_luc] = (r[d.the_luc] || 0) - 1; }); return r; }
function nghi(n) { if (S.dang) return; ngayQua(n); log(`Nghỉ ở ${NODE[S.node].ten}.`, 'm'); if (n === 1) thuTrigger('moi_ngay') || thuTrigger('dang_bi_thuong'); render(); }
function moPhong(n) {
  if (S.dang) { log('Đang trong sự kiện: dùng "Tua nhanh tới lựa chọn".', 'b'); return; }
  const h0 = S.hp, a0 = S.tin.length; log(`⏩ Mô phỏng ${soThang(n)} tháng: NPC tự hành, KHÔNG kích hoạt sự kiện mới.`, 'm'); ngayQua(n, true);
  log(`Kết quả mô phỏng: khí huyết ${h0} → ${S.hp}; ${S.tin.length - a0 > 0 ? 'có ' + (S.tin.length - a0) + ' tin mới.' : 'không có tin mới.'}`, 'm'); render();
}
function yQuan() { TT.yQuan(); }
function dung(it) { if (it === 'Thuốc cầm máu' && S.tui[it]) { themVat(it, -1); S.hp += Math.round(mx('khi_huyet') * 0.3); clampS(); log('Dùng thuốc cầm máu: hồi 30% khí huyết.', 'g'); render(); } }
function dotPha() { const n0 = S.nac; S.nac = Math.min(18, S.nac + 1); S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); log(`(Demo) Đột phá thử lên nấc ${S.nac}.`, 'a'); if (window.CM) CM.lenNac(n0); render(); }
// ---------- vẽ ----------
function drawMap() {
  const all = !!S.mapAll; const cur = NODE[S.node]; const nds0 = DATA.ban_do.nut;
  let x0, x1, y0, y1;
  if (all) { const xs = nds0.map(n => n.x), ys = nds0.map(n => n.y); x0 = Math.min(...xs) - 4; x1 = Math.max(...xs) + 4; y0 = Math.min(...ys) - 4; y1 = Math.max(...ys) + 4; }
  else { const R = S.zoomR || 15; x0 = cur.x - R; x1 = cur.x + R; y0 = cur.y - R * 0.89; y1 = cur.y + R * 0.89; }
  const sx = x => 20 + (x - x0) / (x1 - x0) * 360, sy = y => 20 + (y - y0) / (y1 - y0) * 320; let h = '';
  const vis = n => n.x >= x0 - 1 && n.x <= x1 + 1 && n.y >= y0 - 1 && n.y <= y1 + 1;
  const nds = nds0.filter(vis);
  h += `<image href="anh_nen/ban_do_the_gioi.webp" x="${sx(0)}" y="${sy(0)}" width="${sx(100) - sx(0)}" height="${sy(100) - sy(0)}" preserveAspectRatio="none"/>`;
  if (S.fog) { S.seen[S.node] = 1; const rr = 7 * 360 / (x1 - x0); h += `<defs><filter id="fogblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${rr * 0.35}"/></filter><mask id="fogmask"><rect x="0" y="0" width="400" height="360" fill="#fff"/>${Object.keys(S.seen).filter(id => NODE[id]).map(id => `<circle cx="${sx(NODE[id].x)}" cy="${sy(NODE[id].y)}" r="${id === S.node ? rr * 1.15 : rr}" fill="#000" filter="url(#fogblur)"/>`).join('')}</mask></defs><rect x="0" y="0" width="400" height="360" fill="#0b0907" fill-opacity=".74" mask="url(#fogmask)" style="pointer-events:none"/>`; }
  DATA.ban_do.canh.forEach(e => { const a = NODE[e.a], b = NODE[e.b]; if (!a || !b || !(vis(a) || vis(b))) return; const adj = (e.a === S.node || e.b === S.node); h += `<line class="edge${adj ? ' adj' : ''}" x1="${sx(a.x)}" y1="${sy(a.y)}" x2="${sx(b.x)}" y2="${sy(b.y)}"/>`; });
  nds.forEach(n => { if (n.tier === 'VY') h += `<circle class="vyr" cx="${sx(n.x)}" cy="${sy(n.y)}" r="${(n.r || 3) * 360 / (x1 - x0)}"/>`; });
  nds.forEach(n => { const here = n.id === S.node, adj = !!(ADJ[S.node] && ADJ[S.node][n.id]); const nho = all ? (n.tier === 'T3' || n.tier === 'T4' || n.tier === 'T2') : (n.tier === 'T4'); h += `<g class="node${S.fog && !S.seen[n.id] && !here ? ' unseen' : ''}${here ? ' here' : ''}${adj ? ' adj' : ''}${n.tier === 'VY' ? ' vy' : ''}" data-id="${n.id}"><circle cx="${sx(n.x)}" cy="${sy(n.y)}" r="${here ? 9 : n.tier === 'T4' ? (all ? 2.2 : 3.5) : n.tier === 'T3' ? (all ? 3 : 5) : (all ? 4 : 7)}"/>${window.mapGhim ? mapGhim(n, sx(n.x), sy(n.y), all, here) : ''}${nho && !here && !adj ? '' : `<text x="${sx(n.x) + 10}" y="${sy(n.y) + 3}">${n.ten.length > 16 ? n.ten.slice(0, 15) + '…' : n.ten}</text>`}</g>`; });
  h += `<text id="map_toggle" x="8" y="13" style="fill:var(--acc);font-size:10px;cursor:pointer">[ ${all ? 'Xem gần' : 'Toàn cảnh'} ]</text>`;
  $('#map').innerHTML = h; const tg = $('#map_toggle'); if (tg) tg.onclick = () => { S.mapAll = !S.mapAll; drawMap(); };
  const tt = $('#maptitle'); if (tt) tt.textContent = `Bản đồ (${nds0.length} khu${all ? ', toàn cảnh' : ', quanh ' + cur.ten})`;
  document.querySelectorAll('.node').forEach(g => g.onclick = () => { if (ADJ[S.node][g.dataset.id]) di(g.dataset.id); });
}
// ---------- Đi trong khu: địa điểm con (59, 61, 62) ----------
S.seen = {}; S.gio = 0; S.dd = 'hub'; S.dd_lo = {};
const DD_NHOM = { dv: 'dịch vụ', cq: 'chính quyền', tl: 'thế lực', tu: 'tu luyện', ct: 'chế tác', dc: 'di chuyển', hd: 'hoang dã' };
const ddKhu = () => (DATA.dia_diem && DATA.dia_diem[S.node]) || { khuon: '', dia_diem: [], canh: [] };
const ddKey = d => S.node + ':' + d.id;
const ddLo = d => window.BIET && BIET.thayNoi ? BIET.thayNoi(S, S.node, d) : d.hien !== 'an' || S.dd_lo[ddKey(d)];   // người chơi biết rõ nơi này (he/biet.js)
const ddKin = d => window.BIET && BIET.kin ? BIET.kin(S.node, d) : d.hien === 'an' ? 1 : 0;   // độ kín 0–2
const ddLoNoi = (d, nguon) => { if (window.BIET && BIET.loNoi) BIET.loNoi(d, nguon); else S.dd_lo[ddKey(d)] = true; };
const ddPhi = () => Math.max(10, Math.round(DATA.gia_base[dai(S.nac)] * 0.001));
function ddQuen() { return NPCS.some(p => !p.vo && p.node === S.node && (thaiDo(p) === 'tin_can' || thaiDo(p) === 'than_thien')); }
// Quyền vào: 'a|b' = một trong; 'a+b' = đủ cả; mỗi phần: cong_khai, thu_han, canh_gioi, thanh_vien, chuc_vu, tra_phi, quen, khong_gioi_han
function ddQuyen(d) {
  if (window.CC && CC.daQua(d)) return { ok: true, lyDo: [] };
  const lyDo = [];
  const part = p => {
    switch (p) {
      case 'cong_khai': case 'khong_gioi_han': return true;
      case 'thu_han': { const k = d.the_luc || (NODE[S.node].the_luc[0]); const q = k && S.qh[k]; if (q && q.th >= 30) { lyDo.push('thù hận quá cao với thế lực chủ'); return false; } return true; }
      case 'canh_gioi': if (S.nac < 5) { lyDo.push('cảnh giới chưa đủ (cần nấc 5+)'); return false; } return true;
      case 'thanh_vien': { const k = d.the_luc || (d.npc && d.npc.the_luc); const ok = k ? !!S.thanh_vien[k] : Object.keys(S.thanh_vien).length > 0; if (!ok) lyDo.push('cần là thành viên ' + (k ? FACT(k) : 'thế lực')); return ok; }
      case 'chuc_vu': { const k = d.the_luc || (d.npc && d.npc.the_luc); const ok = !!(window.TLC && TLC.coChuc(k)); if (!ok) lyDo.push('cần chức vụ (cấp ' + (window.TLC ? TLC.CF.coChuc : 5) + ' trở lên) trong ' + (k ? FACT(k) : 'thế lực')); return ok; }
      case 'quen': { const ok = ddQuen(); if (!ok) lyDo.push('cần người quen dẫn vào (làm thân với một NPC ở đây)'); return ok; }
      case 'tra_phi': { const ok = S.bac >= ddPhi(); if (!ok) lyDo.push('không đủ bạc (' + ddPhi() + ')'); return ok; }
      default: return true;
    }
  };
  const ok = d.quyen_vao.split('|').some(g => { const sub = []; const r = g.split('+').every(p => part(p)); return r; });
  return { ok, lyDo: ok ? [] : [...new Set(lyDo)] };
}
function ddPath(tu, den) {
  const k = ddKhu(), g = {}; const add = (a, b, w) => { (g[a] = g[a] || {})[b] = Math.min(w, (g[a] || {})[b] || 1e9); (g[b] = g[b] || {})[a] = Math.min(w, (g[b] || {})[a] || 1e9); };
  k.dia_diem.forEach(d => add('hub', d.id, d.gio)); k.canh.forEach(c => add(c.a, c.b, c.gio));
  const dist = { [tu]: 0 }, seen = {}; for (;;) { let u = null; for (const x in dist) if (!seen[x] && (u === null || dist[x] < dist[u])) u = x; if (u === null || u === den) break; seen[u] = 1; for (const v in (g[u] || {})) if (dist[v] === undefined || dist[u] + g[u][v] < dist[v]) dist[v] = dist[u] + g[u][v]; }
  return dist[den] === undefined ? null : dist[den];
}
function ddTroiGio(h) {
  S.gio += h; let ngay = 0; while (S.gio >= 24) { S.gio -= 24; ngay++; }
  if (ngay) { ngayQua(ngay); log(`Sang ${mocThang(S.ngay)}.`, 'm'); if (!S.dang) thuTrigger('moi_ngay') || thuTrigger('dang_bi_thuong'); }
}
function ddDi(id) {
  if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; }
  const k = ddKhu(), d = id === 'hub' ? { id: 'hub', ten: 'Phố chính', quyen_vao: 'cong_khai', hien: 'cong_khai' } : k.dia_diem.find(x => x.id === id); if (!d) return;
  if (window.CC && CC.chanDd(id)) return;
  const q = ddQuyen(d); if (!q.ok) { log(`Không vào được ${d.ten}: ${q.lyDo.join('; ')}.`, 'b'); render(); return; }
  const h = ddPath(S.dd, id); if (h === null) { log('Không có đường tới đó.', 'b'); return; }
  if (id !== 'hub' && d.quyen_vao.split('|').every(g => g.includes('tra_phi'))) { S.bac -= ddPhi(); log(`Trả ${ddPhi()} bạc để vào ${d.ten}.`, 'm'); }
  S.dd = id; /* B0.3: đi giữa địa điểm trong nút không tốn tinh lực */ if (!S.dang && thuTrigger('vao_dia_diem')) log('Sự kiện xảy ra tại ' + d.ten + '.', 'm'); render();
}
function ddDoHoi() {
  let an = ddKhu().dia_diem.filter(d => !ddLo(d));
  if (!an.length) { log('Không còn gì để dò hỏi ở đây.', 'm'); return; }
  if (!ddQuen()) { log('Chưa ai ở đây đủ quen để chỉ cho bạn nơi kín (làm thân với một NPC trước).', 'b'); render(); return; }
  // nơi kín 2 chỉ người thật tin cậy mới chỉ cho
  if (window.BIET && BIET.co && BIET.co(S.node) && !NPCS.some(p => !p.vo && !p.chet && p.node === S.node && thaiDo(p) === 'tin_can')) {
    an = an.filter(d => ddKin(d) < 2); if (!an.length) { log(LOI.t('kin.can_than'), 'm'); render(); return; }
  }
  const d = an[Math.floor(rnd() * an.length)]; ddLoNoi(d, 'ke'); ddTroiGio(0.5); log(`Người quen hé lộ một nơi kín: ${d.ten}.`, 'a'); render();
}
function ddHtml() {
  const k = ddKhu(); if (!k.dia_diem.length) return '';
  const cur = S.dd === 'hub' ? null : k.dia_diem.find(x => x.id === S.dd);
  let h = `<h3 style="margin-top:8px">Trong khu <span class="m">${DATA.dd_ten_khuon[k.khuon] || ''} · ${cur ? cur.ten : 'Phố chính'} · giờ ${S.gio.toFixed(1).replace('.0', '')}/24</span></h3>`;
  const vis = k.dia_diem.filter(ddLo).filter(d => d.id !== S.dd);
  const btn = d => { const q = ddQuyen(d), gh = ddPath(S.dd, d.id); return `<button class="btn${ddKin(d) ? ' pri' : ''}" data-dd="${d.id}" title="${(d.chuc_nang || '').replace(/"/g, '&quot;')}${q.ok ? '' : ' — ' + q.lyDo.join('; ')}" ${q.ok ? '' : 'style="opacity:.55"'}>${q.ok ? '' : '🔒 '}${d.ten} <span class="m">${gh === null ? '?' : gh.toFixed(1).replace('.0', '')}h</span></button>`; };
  if (cur) h += `<div class="row dd"><button class="btn" data-dd="hub">⟵ Phố chính <span class="m">${ddPath(S.dd, 'hub').toFixed(1).replace('.0', '')}h</span></button></div>`;
  Object.keys(DD_NHOM).forEach(nh => { const ds = vis.filter(d => d.nhom === nh); if (ds.length) h += `<div class="m" style="margin-top:4px">${DD_NHOM[nh]}</div><div class="row dd">${ds.map(btn).join('')}</div>`; });
  if (cur) {
    const q = ddQuyen(cur); const npc = cur.npc || cur.npc_cs; const act = ddActs(cur).map(x => `<button class="btn" data-da="${x.k}" title="${(x.tip || '').replace(/"/g, '&quot;')}">${x.label}${x.gio ? ' <span class="m">' + x.gio + 'h</span>' : ''}</button>`);
    h += `<div class="m" style="margin-top:6px"><b style="color:var(--acc)">${cur.ten}</b> · ${DD_NHOM[cur.nhom] || cur.nhom}${npc ? ' · quầy: ' + npc.chuc_vu : ''}${cur.the_luc ? ' · ' + FACT(cur.the_luc) : ''}</div><div style="font-size:12.5px">${cur.chuc_nang || ''}</div>` +
      `<div class="m">Quyền vào: ${cur.quyen_vao}${ddKin(cur) ? ' · <span style="color:var(--acc)">địa điểm ẩn đã lộ</span>' : ''}</div>` + (act.length ? '<div class="row" style="margin-top:4px">' + act.join('') + '</div>' : '<div class="m">(chức năng chưa nối vào demo)</div>');
  }
  const nghe = window.BIET && BIET.dsNghe ? BIET.dsNghe(S.node) : [];
  if (nghe.length) h += '<div class="row dd">' + nghe.map(d => `<button class="btn" data-kin="${d.id}" title="${LOI.t('kin.tim')}">${LOI.t('kin.nut', { ten: BIET.tenKin(d) })}</button>`).join('') + '</div>';
  if (k.dia_diem.some(d => !ddLo(d))) h += '<div class="row" style="margin-top:6px"><button class="btn" id="dd_hoi">Dò hỏi nơi kín (cần người quen) · 0,5 giờ</button></div>';
  return h;
}
function ddBind() {
  document.querySelectorAll('[data-dd]').forEach(b => b.onclick = () => ddDi(b.dataset.dd));
  const f = (id, fn) => { const e = $('#' + id); if (e) e.onclick = fn; };
  f('dd_hoi', ddDoHoi); document.querySelectorAll('[data-kin]').forEach(b => b.onclick = () => BIET.timNoi(b.dataset.kin)); document.querySelectorAll('[data-da]').forEach(b => b.onclick = () => ddChay(b.dataset.da)); f('dd_yq', yQuan); f('dd_ng', () => nghi(1));
  f('dd_mua', () => { const c = Math.round(DATA.gia_base[dai(S.nac)] * 0.01) + 5; if (S.bac < c) { log('Không đủ bạc.', 'b'); return render(); } S.bac -= c; themVat('Thuốc cầm máu', 1); log(`Mua Thuốc cầm máu (${c} bạc).`, 'g'); ddTroiGio(0.25); render(); });
}
// ---------- Sự kiện gắn địa điểm + hành động tại địa điểm (65) ----------
function ddTheoBuoc(s) { if (!s || !s.dd || S.dd === s.dd) return; if (ddKhu().dia_diem.some(d => d.id === s.dd)) { S.dd = s.dd; log('Bước sự kiện đưa bạn tới ' + ddTen(s.dd) + '.', 'm'); } }
const ddTen = id => { const d = ddKhu().dia_diem.find(x => x.id === id); return d ? d.ten : id; };
const ddChip = id => `<p class="m">📍 ${ddTen(id)}</p>`;
const ddK = d => d.dong_vai || d.id.replace(/^dt:/, '').replace(/^c2_[^_]+_/, '');   // dong_vai: văn phòng thế chỗ dịch vụ (t255)
const ddTL = d => d.the_luc || (d.npc && d.npc.the_luc) || NODE[S.node].the_luc[0] || null;
const ddCdK = (k, d) => `dd:${k}:${S.node}:${d.id}`;
const ddHP = () => S.hp >= 0.5 * mx('khi_huyet');
const ddRe = (d, re) => re.test(ddK(d)) || (d.gop || []).some(g => re.test(g)) || !!(window.NC && NC.loaiThem && NC.loaiThem(d).some(g => re.test(g)));   // gop: các loại đã gộp vào địa điểm này (t255)
function ddLoot(nhom, ghi) { const z = NODE[S.node]; const dd = z.tier === 'VY' ? Math.min(5, Math.max(1, z.bac || 1)) : dai(S.nac); const nm = nlName(nhom, dd), so = slCan(nm, 1 + (rnd() < 0.4 ? 1 : 0), 'loot|' + S.ngay + '|' + S.tam); themVat(nm, so); log(`${ghi}: nhận ${slMon(nm, so)} ${nm}.`, 'g'); }
function ddTranThu(kho, ten) {
  if (!ddHP()) { log('Khí huyết dưới 50%: không nên liều (hãy chữa thương hoặc nghỉ).', 'b'); return null; }
  const z = NODE[S.node]; let lv;
  if (z.tier === 'VY') { const sp = pick(z.loai_thu); ten = sp.ten; const f = { de: 0.75, vua: 1, kho: 1.1, rat_kho: 1.25 }[kho] || 1; lv = Math.max(1, Math.round(sp.nac * f)); log(`Gặp ${sp.ten} (bậc ${sp.bac}, tương đương nấc ${sp.nac}).`, 'm'); }
  const r = battle(kho, ten, lv, z.tier === 'VY' ? { loai: 'yeu_thu' } : null); S.hp = Math.round(S.hp); return r;
}
const DD_ACT = [
  { k: 'chua', ok: d => ddRe(d, /^(y_quan|y_duong|vu_y|duoc_vuong|duoc_duong|vu_y_duong|vu_y_vien|thu_y)/), label: 'Chữa thương', tip: 'Y quán: bị thương / trọng thương tốn tinh lực, đại thương nằm 1 tháng; mất bạc', gio: 0.5, run: () => yQuan() },
  { k: 'nghi', ok: d => ddRe(d, /(quan_tro|khu_de_tu)/), label: 'Nghỉ (sang tháng)', tip: 'Hồi sức, có thể gặp cơ duyên', gio: 0, run: () => nghi(1) },
  { k: 'mua', ok: d => ddRe(d, /(phuong_thi|duoc_cac|hac_thi|cho_den_an|^cho_|kho_chien_loi|^kho$|kho_khoang|tien_trang|kho_van_bao)/), label: 'Mua Thuốc cầm máu', tip: 'Hàng cơ bản của nơi bán', gio: 0.25,
    run: () => { const c = window.KTE ? Math.max(1, Math.round(KTE.gia('dan_hoi_hp', 1) * (window.TP ? TP.fx('potMul') : 1))) : Math.round(DATA.gia_base[dai(S.nac)] * 0.01) + 5; if (window.KTE) { const ly = KTE.tra(c); if (ly) return log('Không mua được: ' + ly + '.', 'b'); } else { if (S.bac < c) return log('Không đủ bạc.', 'b'); S.bac -= c; } themVat('Thuốc cầm máu', 1); log(`Mua Thuốc cầm máu (${window.KTE ? KTE.nhanGia(c) : c + ' bạc'}).`, 'g'); } },
  { k: 'tin', ok: d => ddRe(d, /(quay_tin|mat_tham_quay|tuu_lau|^mieu$|mieu_hoang|tham_tu_vien|luu_tru_kho|bang_hac_nhiem|cung_duong)/), label: 'Mua tin', tip: 'Trả bạc lấy tin: lộ một nơi kín hoặc tin về người trong khu', gio: 0.5, cd: true,
    run: d => { const c = quaGia() * 2; if (S.bac < c) return log(`Mua tin cần ${c} bạc.`, 'b'), 'hut'; S.bac -= c;
      const an = ddKhu().dia_diem.filter(x => !ddLo(x));
      if (an.length) { const x = an[Math.floor(rnd() * an.length)]; ddLoNoi(x, 'mua'); log(`Tin mua được (${c} bạc): có nơi kín tên ${x.ten}.`, 'a'); }
      else { const p = pick(NPCS.filter(p => !p.vo && p.node === S.node)); log(`Tin mua được (${c} bạc): ${p ? p.ten + ' (' + p.cv + ')' : 'không có gì mới'}.`, 'a'); if (p) themTin({ t: `Ở đây: ${p.ten} (${p.cv}) đáng để ý.`, nguon: 'mua_tin', ro: true, node: S.node }); } } },
  { k: 'hoc', ok: d => d.vai === 'giao_hoc' || ddRe(d, /(khu_de_tu|cong_phap_cac|truyen_cong|bat_nha|tang_kinh|kiem_duong|mac_mon_truong|truong_lao_truong)/), label: 'Nghe giảng / học (2 giờ)', tip: 'Cộng nhẹ một chỉ số vĩnh viễn (trần 5%), lặp trong tháng giảm dần', gio: 2, cd: true,
    run: () => { const st = pick(['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'thuc_hai']); ap({ loai: 'tang_vinh_vien', chi_so: st, ti_le: 0.003 }, null); } },
  { k: 'luyen', ok: d => (d.nhom === 'tu' || d.id === 'khu_de_tu') && ddRe(d, /(khu_de_tu|noi_tu_luyen|kiem_trung|hoa_son|ham_bang|da_lang|cu_nham|tinh_xa|dat_ma)/), label: 'Tu luyện (3 giờ)', tip: 'Hồi nội công/tâm lực; có thể cảm ngộ; nơi nguy hiểm có thể thương thân', gio: 3, cd: true,
    run: d => { const nguy = /(hoa_son|ham_bang)/.test(ddK(d)); S.nc = Math.min(mx('noi_cong'), S.nc + Math.round(mx('noi_cong') * 0.3));   /* G2.7e-1b: tĩnh toạ tốn tâm lực (he/dot_pha.js), không hồi */
      if (nguy && rnd() < 0.25) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * 0.12)); log('Tu luyện nơi hiểm: bị phản phệ, mất 12% khí huyết.', 'b'); }
      if (rnd() < 0.2) { ap({ loai: 'buff', chi_so: 'noi_cong', ti_le: 0.05, ngay: 30 }, null); log('Cảm ngộ: nội công +5% trong 1 tháng.', 'a'); } else log('Tu luyện: hồi nội công và tâm lực.', 'g'); } },
  { k: 'dau', ok: d => (d.nhom === 'tu' || d.nhom === 'tl') && ddRe(d, /(dien_vo|luan_kiem|la_han|dat_ma|bai_tap|bai_dat|dau_truong|vo_duong|vo_quan|vo_si_doanh|tien_phong_doanh|ho_son|ky_ma|ky_binh_doanh|thanh_tuong)/), label: 'Đấu tập / thách đấu (1 giờ)', tip: 'Cần khí huyết trên 50%; thắng được cống hiến và hảo cảm', gio: 1, cd: true,
    run: d => { const r = ddTranThu(rnd() < 0.5 ? 'de' : 'vua', 'đối thủ luyện tập'); if (!r) return; const k = ddTL(d); if (r.win && k) { const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; q.hc += 1; if (S.thanh_vien[k]) S.ch[k] = (S.ch[k] || 0) + 2; log(`Thắng đấu tập: hảo cảm với ${FACT(k)} +1` + (S.thanh_vien[k] ? ', cống hiến +2' : '') + '.', 'g'); } } },
  { k: 'viec', ok: d => ddRe(d, /(tiem_ren|nhiem_vu_duong|diem_nhiem_vu|nha_mon|noi_cac|bo_dau_dai_sanh|thuong_lo_phu|hoi_dong|sanh_chinh|bang_hac_nhiem|nha_truong_thon|tu_truong_hoi|thuong_phap|khuyet_mon_quan|doanh_bien_phong)/), label: 'Làm việc vặt (4 giờ)', tip: 'Nhận một nhiệm vụ nhỏ: bạc, hảo cảm, cống hiến nếu là thành viên; lặp trong tháng giảm dần', gio: 4, cd: true,
    run: d => { const v = Math.round(DATA.gia_base[window.GC ? 1 : dai(window.CY ? CY.loNac() : S.nac)] * 0.04 * (window.CY ? CY.luong() : 1)); S.bac += v; const k = ddTL(d); if (k) { const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; q.hc += 1; if (S.thanh_vien[k]) S.ch[k] = (S.ch[k] || 0) + 3; } log(`Làm xong việc vặt: +${v} bạc${k ? `, hảo cảm với ${FACT(k)} +1` + (S.thanh_vien[k] ? ', cống hiến +3' : '') : ''}.`, 'g'); } },
  { k: 'phat', ok: d => ddRe(d, /(chap_phap|giam_vien|gioi_luat|chap_phap_su)/), label: 'Nộp phạt xin giảm thù hận', tip: 'Trả bạc để giảm thù hận với thế lực này', gio: 1,
    run: d => { const k = ddTL(d); const q = k && S.qh[k]; if (!q || q.th <= 0) return log('Không có tội nào cần nộp phạt ở đây.', 'm'); const c = quaGia() * 3; if (S.bac < c) return log(`Nộp phạt cần ${c} bạc.`, 'b'); S.bac -= c; q.th = Math.max(0, q.th - 8); log(`Nộp phạt ${c} bạc: thù hận với ${FACT(k)} còn ${q.th}.`, 'g'); } },
  { k: 'gia_nhap', ok: d => { const k = ddTL(d); return k && !S.thanh_vien[k] && DATA.thu_the_luc[k] && (d.id.startsWith('vp:') || ddRe(d, /(tri_khach|ngoai_vu|cung_duong)/)); }, label: d => `Xin gia nhập ${FACT(ddTL(d))}`, tip: 'Cần thù hận thấp và có hảo cảm hoặc người quen giới thiệu', gio: 1,
    run: d => { const k = ddTL(d); const q = S.qh[k] || { hc: 0, th: 0 }; if (q.th >= 10) return log('Họ không nhận người đang có thù với mình.', 'b'); if (!(q.hc >= 2 || ddQuen())) return log('Chưa ai tin bạn: cần hảo cảm với thế lực hoặc một người quen giới thiệu.', 'b'); if (S.nac < 3) return log('Cảnh giới còn thấp (cần nấc 3+).', 'b'); S.thanh_vien[k] = true; log(`Gia nhập ${FACT(k)}. Các nơi dành cho thành viên đã mở.`, 'a'); } },
  { k: 'lo', ok: d => ddRe(d, /(tiem_ren|dan_phong|hoa_luyen|lo_duc|lo_dan|xuong_che_tac|xuong_co_quan|khoi_loi|phong_che_tao|lo_dung_nham|duoc_vien|doc_tri|co_trung|xuong$|chuong_thu|chuong_lang|bai_huan)/), label: 'Thuê lò chế Thuốc cầm máu (2 giờ)', tip: 'Dùng cơ sở chế tác: ra 2 Thuốc cầm máu', gio: 2,
    run: () => { const c = Math.round(DATA.gia_base[dai(S.nac)] * 0.004) + 10; if (S.bac < c) return log(`Thuê lò cần ${c} bạc.`, 'b'); S.bac -= c; themVat('Thuốc cầm máu', 2); log(`Thuê lò chế được 2 Thuốc cầm máu (${c} bạc).`, 'g'); } },
  { k: 'ngoai', ok: d => ddRe(d, /(bai_ngoai|diem_thu_thap|ruong_vuon|vung_ngoai|bai_chien_truong|luong_son_ho|bai_huan)/), label: 'Hái thuốc / săn thú (4 giờ)', tip: 'Thu nguyên liệu; có thể gặp thú nhỏ hoặc thổ phỉ', gio: 4,
    run: () => { if (rnd() < 0.3) { const r = ddTranThu('de', 'thú nhỏ chặn đường'); if (!r || !r.win) return; } ddLoot(pick(['duoc_lieu', 'duoc_lieu', 'yeu_thu']), 'Thu hoạch'); } },
  { k: 'tham_hiem', ok: d => d.nhom === 'hd' && ddRe(d, /(vung_sau|di_tich|nghia_dia|huyet_quan|thap_lam|han_nguyen|dam_tam|bang_phong_huyet|dinh_van|o_thu|dia_dao|cot_than|tam)/), label: 'Thám hiểm (4 giờ)', tip: 'Nguy hiểm cao, nguyên liệu quý; cần khí huyết trên 50%', gio: 4,
    run: d => { const kho = /(huyet_quan|dinh_van|dam_tam|han_nguyen|vung_sau|bang_phong_huyet_trong)/.test(ddK(d)) ? 'kho' : 'vua'; const r = ddTranThu(kho, 'hung thú nơi hiểm'); if (r && r.win) { ddLoot(pick(['yeu_thu', 'khoang', 'tai_dia_bao']), 'Chiến lợi'); if (rnd() < 0.25) themTin({ t: 'Dấu vết cơ duyên gần ' + d.ten + '.', nguon: 'khac', ro: true }); } } },
];
function ddActs(cur) { return DD_ACT.filter(a => a.ok(cur)).map(a => ({ k: a.k, label: typeof a.label === 'function' ? a.label(cur) : a.label, tip: a.tip, gio: a.gio, cd: a.cd })); }
function ddChay(k) {
  if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; }
  const cur = ddKhu().dia_diem.find(x => x.id === S.dd); const a = cur && DD_ACT.find(x => x.k === k && x.ok(cur)); if (!a) return;
  if (a.cd && S.cd[ddCdK(k, cur)] >= S.ngay) { log('Hôm nay bạn đã làm việc này ở đây rồi.', 'm'); return; }
  const hp0 = S.hp, bac0 = S.bac, ng0 = S.ngay, kq = a.run(cur), sau = kq === 'sau' || kq === 'hut';
  if (kq === 'hut') window.HUT = true;   // 'sau': mới mở bảng chọn, chọn rồi mới tốn tinh lực (he/lao_cs.js)
  if (a.cd && kq !== 'hut' && (S.hp !== hp0 || S.bac !== bac0 || true)) S.cd[ddCdK(k, cur)] = ng0;
  if (a.gio && !sau) ddTroiGio(a.gio);
  render();
}
// ---------- Sự kiện chung gắn LOẠI địa điểm (67) ----------
const ddCongKhai = d => d.quyen_vao.split('|').some(g => g.split('+').every(p => ['cong_khai', 'tra_phi', 'thu_han', 'canh_gioi', 'quen', 'khong_gioi_han'].includes(p)));
const ddKhopD = (ev, d) => ev.dd_loai.some(k => d.id.replace(/^dt:/, '').includes(k) || d.dong_vai === k || (d.gop || []).indexOf(k) >= 0);
function ddKhopLoai(ev, id) { if (id === 'hub') return false; const d = ddKhu().dia_diem.find(x => x.id === id); return !!d && ddKhopD(ev, d); }
const ddCoKhop = ev => ddKhu().dia_diem.some(d => !ddKin(d) && ddCongKhai(d) && ddKhopD(ev, d));
function drawHere() {
  const n = NODE[S.node]; let h = n.tier === 'VY' ? `<h3>${n.ten}</h3><div class="m">Vùng yêu thú · ${n.loai_vung === 'vo_chu' ? 'vô chủ' : 'trong nước'} · bậc ${n.bac} · khuyến nghị nấc ${n.nac_khuyen_nghi}+</div><p>${(n.loai_thu || []).map(t => `<b>${t.ten}</b> (bậc ${t.bac}, tương đương nấc ${t.nac}): ${t.canh_bao}<br><span class="m">Nguyên liệu: ${t.nguyen_lieu}</span>`).join('<br>')}${n.co_duyen ? `<br><span class="m">Tin đồn cơ duyên: ${n.co_duyen}</span>` : ''}</p>` : `<h3>${n.ten}</h3><div class="m">${n.loai} · tầng chủ nút ${n.tang || '?'} · thủ lĩnh vùng nấc ${n.thu_linh || '?'}</div><p>${(n.tuong_tac || '').slice(0, 240)}</p>`;
  h += window.SHU ? SHU.html(S.node) : `<div>Thế lực: ${n.the_luc.map(k => `<span class="tag cx">${FACT(k)}</span>`).join('') || '<span class="m">không</span>'}</div>`;
  h += ddHtml();
  h += `<h3 style="margin-top:8px">Đi tới</h3><div class="row">${Object.keys(ADJ[S.node]).map(t => `<button class="btn" data-go="${t}">${NODE[t].ten} <span class="m">${ADJ[S.node][t]} km · ${chuDuong(window.DG ? DG.kmDi(S.node, t) : ADJ[S.node][t])}</span></button>`).join('')}</div>`;
  h += `<h3 style="margin-top:8px">Hành động</h3><div class="row"><button class="btn" data-nghi="1">Sang tháng (có thể gặp cơ duyên)</button><button class="btn" id="b_yq">Y quán</button></div>`;
  const here = NPCS.filter(p => p.node === S.node && (!window.npcLoc || npcLoc(p) === S.dd)); h += `<h3 style="margin-top:8px">Người ở đây (${here.length}) <span class="m">bấm để trò chuyện</span></h3>` + here.map(p => { const td = p.vo ? null : TD[thaiDo(p)]; return `<div><button class="btn" data-np="${p.id}" style="margin:2px 0${S.npc === p.id ? ';border-color:var(--acc)' : ''}">${p.ten}</button> <span class="m">${p.cv} · ${ACT[p.hanh] || 'chưa rõ'}</span> ${p.vo ? '<span class="tag">không nhân quả</span>' : `<span class="tag ${td[1]}">${td[0]}</span>`}${p.bt ? '<span class="tag bad">bị thương</span>' : ''}</div>`; }).join('') || '<div class="m">không ai</div>';
  $('#here').innerHTML = h; ddBind(); document.querySelectorAll('[data-np]').forEach(b => b.onclick = () => { S.npc = +b.dataset.np; S.chan = null; S.npcMsg = ''; npcAct(S.npc, 'chao'); }); document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => di(b.dataset.go)); document.querySelectorAll('[data-nghi]').forEach(b => b.onclick = () => nghi(+b.dataset.nghi)); $('#b_yq').onclick = yQuan;
}
function drawSt() {
  const bar = (k, cl) => `<div class="stat"><span>${STATN[k]}</span><div class="bar"><i style="width:${Math.round(100 * S[cur(k)] / mx(k))}%;background:${cl}"></i></div><span>${S[cur(k)]}/${mx(k)}</span></div>`;
  let h = `<h3>Nhân vật · ${window.CG ? CG.nhan(S.nac) : "nấc " + S.nac} · ${mocThang(S.ngay)} · bạc ${S.bac}</h3>${bar('khi_huyet', 'var(--ok)')}${bar('noi_cong', 'var(--blue)')}${bar('tam_luc', '#9a6ac9')}`;
  h += `<div class="m">ATK ${Math.round(atk())} · DEF ${Math.round(def())} · khí vận ${S.khi_van}</div>`;
  h += S.thuong.map(t => `<span class="tag bad">${TT.nhan(t)}</span>`).join('') + S.buff.map(b => `<span class="tag ${b.ti_le > 0 ? 'hero' : 'bad'}">${STATN[b.chi_so]} ${b.ti_le > 0 ? '+' : ''}${Math.round(b.ti_le * 100)}% (${b.het - S.ngay}n)</span>`).join('');
  h += `<div style="margin-top:6px">Túi: ${Object.keys(S.tui).map(k => `<span class="tag">${k} x${slTui(k)}${k === 'Thuốc cầm máu' ? ` <a href="#" data-use="${k}" style="color:var(--acc)">dùng</a>` : ''}</span>`).join('') || '—'}</div>`;
  h += `<div class="row" style="margin-top:6px">${/[?&](dev|dp)=1/.test(location.search) ? '<button class="btn" id="b_dp">Đột phá thử (+1 nấc)</button> ' : ''}<button class="btn" id="b_at">${S.tag.includes('an_than') ? 'Bỏ ẩn thân' : 'Mặc đồ ẩn thân (-20%)'}</button> <select id="s_tv"><option value="">Không thuộc thế lực</option><option value="C0-02"${S.thanh_vien['C0-02'] ? ' selected' : ''}>Thành viên Triều Đình</option><option value="C0-01"${S.thanh_vien['C0-01'] ? ' selected' : ''}>Thành viên Huyền Ảnh Vệ</option></select></div>`;
  $('#st').innerHTML = h; if ($('#b_dp')) $('#b_dp').onclick = dotPha; $('#b_at').onclick = () => { S.tag = S.tag.includes('an_than') ? S.tag.filter(x => x !== 'an_than') : S.tag.concat('an_than'); log(S.tag.includes('an_than') ? 'Mặc đồ ẩn thân: NPC không nhận ra bạn, chỉ số -20%.' : 'Bỏ ẩn thân.', 'a'); render(); }; document.querySelectorAll('[data-use]').forEach(a => a.onclick = e => { e.preventDefault(); dung(a.dataset.use); });
  $('#s_tv').onchange = e => { S.thanh_vien = {}; if (e.target.value) S.thanh_vien[e.target.value] = true; render(); };
}
function drawSim() {
  $('#sim').innerHTML = `<span class="m">Mô phỏng: dùng giao diện mới (ngăn Mô phỏng). Tần suất cơ duyên (demo):</span><input type="range" min="1" max="20" value="${S.mult}" id="mu"><span class="m" id="mv">x${S.mult}</span>`;
  $('#mu').oninput = e => { S.mult = +e.target.value; $('#mv').textContent = 'x' + S.mult; };
}
function drawPn() {
  const T = { dau_an: 'Dấu ấn', danh: 'Danh tiếng', qh: 'Quan hệ', npc: 'NPC', nk: 'Nhật ký', tin: 'Tin tức', info: 'Info' }; $('#tabs').innerHTML = Object.keys(T).map(k => `<span class="tab${S.tab === k ? ' on' : ''}" data-t="${k}">${T[k]}</span>`).join('');
  let h = '';
  if (S.tab === 'dau_an') { h = S.dau_an.slice().reverse().map(d => { const c = DATA.cuc_tinh[d.ma]; return `<div><span class="tag ${c === 'nhan_hau' ? 'hero' : c === 'tan_nhan' ? 'bad' : ''}">${c ? ({ nhan_hau: 'ân nghĩa', tan_nhan: 'tội', phuc_tap: 'quyết định lớn' })[c] : 'thường'}</span> <span class="m">${mocThang(d.ngay)}</span> ${d.mo_ta || d.ma.replace(/_/g, ' ')}</div>`; }).join('') || '<span class="m">Chưa có dấu ấn.</span>'; h += `<p class="m">Tag ẩn: ${S.tag.map(t => `<span class="tag cx">${t}</span>`).join('') || '—'}</p>`; }
  else if (S.tab === 'danh') { const r = repScore(); h = Object.keys(r).map(k => `<div>${FACT(k)}: <b class="${r[k] > 0 ? 'g' : 'b'}" style="color:${r[k] > 0 ? 'var(--ok)' : 'var(--bad)'}">${r[k] > 0 ? 'anh hùng' : r[k] < 0 ? 'tội đồ' : 'trung tính'}</b> <span class="m">(${r[k]})</span></div>`).join('') || '<span class="m">Chưa có danh tiếng. Dấu ấn hạng nặng (cực tính ân nghĩa / tội) sẽ hiện ở đây; NPC của thế lực đó nhận ra bạn khi gặp lại.</span>'; }
  else if (S.tab === 'qh') { h = Object.keys(S.qh).map(k => `<div>${FACT(k)}: hảo cảm <b>${S.qh[k].hc}</b>, thù hận <b>${S.qh[k].th}</b>${S.ch[k] ? ', cống hiến ' + S.ch[k] : ''}</div>`).join('') || '<span class="m">Chưa có quan hệ.</span>'; }
  else if (S.tab === 'npc') { h = NPCS.filter(p => !p.vo && (p.hc || p.th || nhanRaNpc(p))).map(p => { const td = TD[thaiDo(p)]; return `<div>${p.ten} <span class="m">${p.cv} @${NODE[p.node].ten}</span> <span class="tag ${td[1]}">${td[0]}</span> <span class="m">(${hcEff(p)}; biết ${Object.keys(p.biet).length} việc)</span></div>`; }).join('') || '<span class="m">Chưa NPC nào biết bạn. Làm việc trong khu vực, rồi tin sẽ lan.</span>'; }
  else if (S.tab === 'nk') h = '<div class="log">' + S.log.map(l => `<p class="${l.c}"><span class="m">[${l.n}]</span> ${l.t}</p>`).join('') + '</div>';
  else h = tinHien().map(t => `<p style="margin:3px 0;font-size:12.5px">${tinChu(t)}</p>`).join('') || '<span class="m">Chưa có tin (chạy mô phỏng để NPC hoạt động).</span>';
  if (S.tab === 'info') h = '<div id="hdinfo"></div>';
  $('#pn').innerHTML = h; if (S.tab === 'info' && window.drawInfoHD) drawInfoHD($('#hdinfo')); document.querySelectorAll('.tab').forEach(t => t.onclick = () => { S.tab = t.dataset.t; drawPn(); });
}
function drawNpc() {
  const el = $('#npcbox'), p = S.npc !== null ? NPCS[S.npc] : null;
  if (!p || p.node !== S.node) { S.npc = null; el.innerHTML = '<h3>Trò chuyện</h3><span class="m">Chọn một người ở cột trái.</span>'; return; }
  const td = TD[thaiDo(p)]; const b = (a, t, c) => `<button class="btn ${c || ''}" data-na="${a}">${t}</button>`;
  let h = (window.cdFull && cdFull(p) ? `<div class="cdfull">${cdFull(p)}</div>` : '') + `<h3>${p.ten} · ${p.cv}${p.k ? ' · ' + FACT(p.k) : ''}</h3>`;
  if (p.vo) h += '<span class="tag">không dính nhân quả</span>'; else h += (window.TCG ? TCG.htmlThay(p) : p.tinh.map(t => `<span class="tag cx">${TINH[t]}</span>`).join('')) + `<span class="tag ${td[1]}">${td[0]} (${hcEff(p)})</span>` + (p.bt ? `<span class="tag bad">bị thương ${p.bt}n</span>` : '') + (nhanRaNpc(p) ? '<span class="tag hero">nhận ra bạn</span>' : '<span class="tag">chưa nhận ra bạn</span>');
  h += `<p>${S.npcMsg || ''}</p><div class="row">`;
  if (p.vo) h += b('mua', 'Mua thuốc cầm máu');
  else { h += b('chao', 'Chào') + b('chuyen', 'Trò chuyện') + b('qua', `Biếu quà (${quaGia()} bạc)`) + b('nho', 'Nhờ giúp') + b('xin_loi', `Xin lỗi (${quaGia() * 2} bạc)`) + b('dau', 'Ra tay', 'dng'); }
  const rl = NPCS.filter(o => !o.vo && o.id !== p.id && o.node === p.node).map(o => `${o.ten}: ${REL_T[relOf(p, o)]}`).join(' · ');
  h += `</div>${rl ? `<p class="m">Quan hệ với người ở đây: ${rl}</p>` : ''}`; el.innerHTML = h;
  el.querySelectorAll('[data-na]').forEach(x => x.onclick = () => npcAct(p.id, x.dataset.na));
}
function render() { $('#hd').textContent = `${NODE[S.node].ten} · ${mocThang(S.ngay)} · ${TOAN.length} sự kiện nạp (gán lúc tạo ván, seed 1)`; drawMap(); if (window.drawScene) drawScene(); drawHere(); drawNpc(); renderEv(); drawSim(); drawSt(); drawPn(); }
window.DEMO = { taoNpc, NPCS, REL, npcAct, themViec, hcEff, thaiDo, chanDuong, S, TOAN, startEvent, finish, bo, tuaNhanh, di, nghi, moPhong, battle, ap, render, eligible, repScore, stepOf };
log('Bắt đầu tại Dực Kinh Hoàng Thành. Di chuyển hoặc nghỉ để gặp sự kiện.', 'a'); render();
