// Xuất DANH SÁCH nút → địa điểm → hành động (người dùng 2026-12-02): phân chia Tab 1 / Tab 2, quyền vào, nhóm, nguồn mở, điều kiện, số sự kiện, đề xuất.
// Đọc: demo/data.js (sau t254, t255), du_lieu/hanh_dong_dia_diem.json, du_lieu/vung_ban_do.json, du_lieu/the_luc_noi_canh.json.
// Ghi: the_gioi/xuat/{nut-dia-diem-hanh-dong.csv, dia-diem-tong-hop.csv, nut-tong-hop.csv} (mở bằng Excel, UTF-8) và the_gioi/92-danh-sach-nut-dia-diem-hanh-dong.md.
// Chạy: node tools/he/x07_xuat_danh_sach_nut.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), DL = path.join(ROOT, 'the_gioi', 'du_lieu'), OUT = path.join(ROOT, 'the_gioi', 'xuat');
fs.mkdirSync(OUT, { recursive: true });
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx); const D = ctx.D;
const J = f => JSON.parse(fs.readFileSync(path.join(DL, f), 'utf8'));
const H = J('hanh_dong_dia_diem.json'), V = J('vung_ban_do.json'), NC = J('the_luc_noi_canh.json'), NODE = Object.fromEntries(D.ban_do.nut.map(n => [n.id, n])), TL = D.thu_the_luc;
const AL = H.nhom_noi, HD = H.hanh_dong.map(a => ({ ...a, noiX: [...new Set(a.noi.flatMap(t => t[0] === '@' ? AL[t] : [t]))] }));
const khop = (d, t) => { const ex = [d.dong_vai].concat(d.gop || []).filter(Boolean); return t[0] === '~' ? (d.id.includes(t.slice(1)) || ex.some(x => x.includes(t.slice(1)))) : (d.id === t || (t === 'van_phong_the_luc' && d.id.startsWith('vp:')) || d.id.replace(/^dt:/, '') === t || ex.includes(t)); };
const hdAt = d => HD.filter(a => a.noiX.some(t => khop(d, t)));
const lvNut = n => (n.the_luc || []).map(k => TL[k] && TL[k].linh_vuc).filter(Boolean);
const envOk = (khu, n) => { if (!khu) return true; const a = x => [].concat(x || []); if (khu.moi_truong && !a(khu.moi_truong).some(t => (n.moi_truong || []).includes(t))) return false; if (khu.dia_tang && !a(khu.dia_tang).includes(n.tier)) return false; if (khu.loai_nut && !a(khu.loai_nut).includes(n.loai)) return false; if (khu.linh_vuc && !a(khu.linh_vuc).some(t => lvNut(n).includes(t))) return false; if (khu.vung_yeu_thu && n.tier !== 'VY') return false; return true; };
const LL = D.lap_lai.concat(D.chuoi_chung);
const suKienLoc = (nid, n, d) => { const kd = d.id.replace(/^dt:c\d+_[^_]+_/, '').replace(/^dt:/, ''); let c = D.su_kien.filter(e => e.dd_vao === d.id && e.khu && (e.khu.noi || []).includes(nid)).length; LL.forEach(e => { const dl = e.dd_loai; if (dl && (dl.includes(d.id) || dl.includes(kd) || dl.includes(d.dong_vai) || (d.gop || []).some(g => dl.includes(g))) && envOk(e.khu, n)) c++; }); return c; };
const suKienNut = (nid, n) => D.su_kien.filter(e => !e.dd_vao && e.khu && (e.khu.noi || []).includes(nid)).length + LL.filter(e => !e.dd_loai && envOk(e.khu, n)).length;
const QUYEN = { cong_khai: 'công khai', thanh_vien: 'thành viên', chuc_vu: 'cần chức vụ', quen: 'cần quen biết', tra_phi: 'trả phí', thu_han: 'thù hận ≤ ngưỡng', canh_gioi: 'giới hạn cảnh giới', khong_gioi_han: '' };
const quyen = q => String(q || 'cong_khai').split(/[|+]/).map(t => QUYEN[t] == null ? t : QUYEN[t]).filter(Boolean).join(' / ');
const IC = { luon: 'luôn có', dieu_kien: 'cần điều kiện', thoi_gian: 'theo thời gian', su_kien: 'khi có sự kiện', bi_mat: 'bí mật' }, TT = { co: 'đã chạy trong game', re: 'chỉ hiển thị (bấm chưa tác dụng)', kiem: 'cần kiểm', de_sau: 'để sau (cần cơ chế mới)' };
const TUV = { khi_huyet: 'khí huyết', the_luc: 'tâm lực', tam_luc: 'tâm lực' };
const dk = t => String(t).replace(/^bac>=chi$/, 'đủ bạc').replace(/^thanh_vien$/, 'là thành viên').replace(/^quen$/, 'người quen / giới thiệu').replace(/^ky_nang_chu_tam$/, 'đã chú tâm một kĩ năng').replace(/^hc>=N$/, 'hảo cảm đủ ngưỡng').replace(/^th<=(.+)$/, 'thù hận ≤ $1').replace(/^chuc_vu>=N$/, 'chức vụ đủ cấp').replace(/^cong_hien>=chi$/, 'đủ cống hiến').replace(/^bi_chan_o_cong$/, 'đang bị chặn ở cổng').replace(/^(the_luc|khi_huyet)([<>]=?)(\d+)%$/, (m, a, o, b) => `${TUV[a]} ${o} ${b}%`).replace(/_/g, ' ');
// ---- đề xuất bổ sung hành động theo loại địa điểm (từ catalog ChatGPT + thiết kế; CHƯA là hành động trong game) ----
const DX = {
  cong: ['Hỏi lính gác tin an ninh', 'Nộp thuế / xin giấy thông hành khi qua cổng', 'Bị khám xét khi đang bị truy nã'], son_mon: ['Xin bái kiến / báo danh', 'Gửi thư xin nhập môn'], cong_gia_toc: ['Đưa thiếp xin yết kiến gia chủ', 'Nhờ người giới thiệu'], cua_vao_an: ['Đọc mật hiệu / dùng người giới thiệu', 'Dò canh gác'],
  nha_truong_thon: ['Hỏi chuyện làng, nhận việc cho làng (đã có bảng nhiệm vụ nhỏ)', 'Xin ngủ nhờ / xin lương thực', 'Xin bí kíp sơ cấp (đã có)'], bai_dat: ['Luyện võ cùng dân làng', 'Dạy võ cho trẻ làng (nhận thêm hảo cảm)'],
  phuong_thi: ['Mặc cả', 'Đặt hàng', 'Xem giá theo vùng', 'Thuê người vận chuyển'], y_quan: ['Giải độc thường', 'Khám bệnh nghiên cứu độc lạ', 'Mua thuốc theo mùa', 'Cứu chữa khi dịch'], tiem_ren: ['Sửa / mài trang bị', 'Đặt rèn theo mẫu', 'Thẩm định trang bị cổ'], vo_quan: ['Xin võ sư chỉ điểm', 'Thuê phòng luyện riêng', 'Khiêu chiến chủ quán', 'Xem bảng xếp hạng'], nha_mon: ['Báo án / tố giác', 'Xin giấy phép', 'Thăm tù, nộp đồ', 'Xem cáo thị / truy nã'],
  quan_tro: ['Làm thêm bưng bê', 'Mời NPC ăn uống', 'Nghe kể chuyện', 'Ký gửi đồ (miễn phí, 255 ô)'], tran_bao_cac: ['Thẩm định vật phẩm', 'Đấu giá', 'Mua vật hiếm'], cong_phap_cac: ['Mua công pháp', 'Xem công pháp theo phẩm', 'Hỏi thầy giảng'], tang_kinh_cac: ['Đổi công pháp bằng cống hiến', 'Mua công pháp', 'Đọc kinh công khai'],
  dien_chinh: ['Xin gặp trưởng lão', 'Dự họp môn phái', 'Xin thăng cấp'], dien_vo_truong: ['Thi đấu nội bộ', 'Xin chỉ điểm', 'Xem bảng xếp hạng đệ tử'], khu_de_tu: ['Nghỉ ngơi (sang tháng)', 'Ký gửi đồ', 'Học và tham ngộ công pháp', 'Gặp đồng môn'], nhiem_vu_duong: ['Nhận / nộp nhiệm vụ', 'Đổi cống hiến', 'Xem bảng nhiệm vụ cấp cao'], y_duong: ['Chữa thương theo cống hiến', 'Mua thuốc môn phái'], kho_vat_tu: ['Đổi vật phẩm bằng cống hiến', 'Nộp vật tư'],
  hau_son: ['Tu luyện yên tĩnh (không ai biết khi đột phá)', 'Thám hiểm khu cấm (chức vụ cao)'], dai_sanh: ['Gặp gia chủ / trưởng bối', 'Xin hỗ trợ', 'Dự họp gia tộc'], vo_duong: ['Luyện võ', 'Đấu tập', 'Xin chỉ điểm'], duoc_vien: ['Hái thuốc', 'Nhờ chế dược'], xuong_che_tac: ['Chế tác', 'Mua công thức dải thấp'],
  ben_tau: ['Thuê thuyền', 'Nhận giao hàng đường thủy', 'Hỏi lịch thuyền'], mo: ['Khai khoáng (trả phí / thành viên)', 'Nhận việc thợ mỏ'], bai_ngoai: ['Cắm trại nghỉ', 'Theo dấu thú / người', 'Đặt bẫy', 'Câu cá'], vung_ngoai: ['Cắm trại nghỉ', 'Theo dấu thú'], diem_thu_thap: ['Thu thập theo mùa', 'Hái dược liệu hiếm'], vung_sau: ['Thăm dò rồi rút lui', 'Săn thú bậc cao', 'Thám hiểm tầng sâu'], di_tich: ['Giải cơ quan', 'Thám hiểm tầng', 'Tìm manh mối truyền thừa'], o_thu: ['Truy diệt đàn thú (nhiệm vụ)', 'Săn thú'], gieng_nuoc: ['Lấy nước', 'Nghe tin lữ khách', 'Nghỉ chân'],
  mieu: ['Thắp hương, tĩnh tâm', 'Quyên góp', 'Xin chỉ dẫn'], nha_dan: ['Giúp việc nhà dân', 'Tìm vật giấu (khi có manh mối)'], nghia_dia: ['Tế bái', 'Tìm vật giấu / cơ duyên'], ruong_vuon: ['Thu hoạch nông sản / dược liệu', 'Giúp mùa vụ'], dau_truong: ['Đăng ký tỉ võ', 'Thách đấu', 'Xem bảng xếp hạng'], cho_den_an: ['Mua hàng hiếm', 'Mua tin ngầm'], hac_thi: ['Mua hàng cấm', 'Bán đồ lạ', 'Mua tin'],
  sanh_chinh: ['Gặp thủ lĩnh', 'Nhận việc'], bai_tap: ['Luyện võ', 'Đấu tập'], nha_lao: ['Thăm tù', 'Giải cứu'], van_phong_the_luc: ['Xin gia nhập', 'Nhận nhiệm vụ thế lực', 'Việc trong môn', 'Mua tin thế lực']
};
DX['đặc thù (dt:)'] = ['Theo chức năng từng nơi (xem CSV): gặp người phụ trách, nhận việc, xin vào khi cần chức vụ, mua tin, học / đổi công pháp ở nơi truyền thụ'];
const DX_NHOM = { dv: ['Mua bán / dịch vụ chuyên loại', 'Hỏi tin tức'], cq: ['Nhận việc chính thức', 'Hỏi luật lệ / quy củ'], tl: ['Việc trong thế lực', 'Gặp người có chức vụ'], tu: ['Luyện tập', 'Đấu tập'], ct: ['Chế tác / thu hoạch', 'Mua nguyên liệu'], dc: ['Hỏi lộ trình', 'Thuê phương tiện'], hd: ['Thu thập', 'Săn bắt', 'Cắm trại nghỉ'] };
const dx = d => { const k = (d.dong_vai || d.id.replace(/^dt:/, '')).replace(/^c2_[^_]+_/, ''); if (d.id.startsWith('vp:')) return DX.van_phong_the_luc; return DX[k] || DX_NHOM[d.nhom] || ['Hỏi thăm tin tức']; };
const csv = rows => '﻿' + rows.map(r => r.map(c => { c = c == null ? '' : String(c); return /[",\n;]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(',')).join('\r\n') + '\r\n';
const TIER = { T1: 'Trung tâm (T1)', T2: 'Thành (T2)', T3: 'Trấn (T3)', T4: 'Thôn / bến / trại (T4)', KDB: 'Căn cứ / cấm địa', VY: 'Vùng yêu thú' }, TENQ = Object.assign({ vung_dem: 'Vùng đệm', vo_chu: 'Vô chủ' }, V.quoc_gia);
const RANK = { T1: 0, T2: 1, KDB: 2, VY: 5, T3: 3, T4: 4 };
const nuts = D.ban_do.nut.slice().sort((a, b) => (TENQ[a.quoc_gia] || '').localeCompare(TENQ[b.quoc_gia] || '') || (V.nut_vung[a.id] || '').localeCompare(V.nut_vung[b.id] || '') || (RANK[a.tier] ?? 9) - (RANK[b.tier] ?? 9) || a.ten.localeCompare(b.ten));
const R1 = [['Quốc gia', 'Vùng', 'Nút ID', 'Nút', 'Cấp nút', 'Tab', 'Ô', 'Địa điểm ID', 'Địa điểm', 'Nhóm địa điểm', 'Quyền vào', 'Ẩn ban đầu', 'Gộp / thế chỗ', 'Hành động ID', 'Hành động', 'Nhóm hành động', 'Nguồn mở', 'Mở khoá', 'Điều kiện làm', 'Trạng thái', 'Số sự kiện tại địa điểm', 'Ghi chú / đề xuất']];
const R2 = [['Quốc gia', 'Vùng', 'Nút ID', 'Nút', 'Cấp nút', 'Tab', 'Ô', 'Địa điểm ID', 'Địa điểm', 'Nhóm', 'Quyền vào', 'Ẩn', 'Gộp / thế chỗ', 'Số hành động có (trừ "để sau")', 'Cơ bản', 'Cần điều kiện', 'Để sau', 'Số sự kiện', 'Mức', 'Đề xuất bổ sung (chưa có trong game)']];
const R3 = [['Quốc gia', 'Vùng', 'Nút ID', 'Nút', 'Cấp nút', 'Khuôn', 'Số địa điểm Tab 1', 'Số địa điểm Tab 2', 'Số loại hành động khác nhau', 'Số địa điểm ít hành động (<2)', 'Số sự kiện chung của nút', 'Mức', 'Đề xuất cấp nút']];
const NHOM = { dv: 'dịch vụ', cq: 'chính quyền / cổng', tl: 'thế lực nội bộ', tu: 'tu luyện', ct: 'chế tác / khai thác', dc: 'di chuyển', hd: 'hoang dã' };
const thong = { nut: 0, dd: 0, hd: 0, it: 0, nutIt: [], zero: {}, loai: {} };
for (const n of nuts) {
  const kd = D.dia_diem[n.id], vung = V.vung.find(v => v.id === V.nut_vung[n.id]), V_ = vung ? vung.ten : '', Q = TENQ[n.quoc_gia] || '', base = [Q, V_, n.id, n.ten, TIER[n.tier] || n.tier];
  const sn = suKienNut(n.id, n); thong.nut++;
  if (!kd || !kd.tab1) {
    const dxN = n.tier === 'VY' ? 'Vùng yêu thú chưa có địa điểm con: đề xuất lối vào, bãi thú theo bậc, điểm thu thập, hang / tổ thú, trại nghỉ, truy diệt đàn (nhiệm vụ); hành động: săn, thu thập, thám hiểm, cắm trại.' : 'Chưa có địa điểm con.';
    R1.push([...base, '', '', '(chưa có địa điểm con)', '(chưa có địa điểm con)', '', '', '', '', '', '', '', '', '', '', '', '', dxN]);
    R3.push([...base, 'không có', 0, 0, 0, 0, sn, 'chưa có', dxN]); thong.nutIt.push(n.ten); continue;
  }
  const ents = kd.dia_diem.slice().sort((a, b) => (a.tab - b.tab) || ((a.o || 99) - (b.o || 99)) || (a.nhom || '').localeCompare(b.nhom || '') || a.ten.localeCompare(b.ten));
  const all = new Set(); let it = 0;
  for (const d of ents) {
    thong.dd++; const as = hdAt(d), ok = as.filter(a => a.tt !== 'de_sau'), co = ok.filter(a => a.nhom !== 'dieu_kien'), dkn = ok.filter(a => a.nhom === 'dieu_kien'), ds = as.filter(a => a.tt === 'de_sau'), sk = suKienLoc(n.id, n, d);
    ok.forEach(a => all.add(a.id)); const muc = ok.length === 0 ? 'chưa có' : ok.length < 2 ? 'ít' : ok.length < 4 ? 'vừa' : 'nhiều'; if (ok.length < 2) it++;
    const k = d.id.startsWith('dt:') ? 'đặc thù (dt:)' : (d.dong_vai || d.id).replace(/^vp:.*/, 'van_phong_the_luc'); thong.loai[k] = thong.loai[k] || { n: 0, h: 0 }; thong.loai[k].n++; thong.loai[k].h += ok.length; if (ok.length === 0) thong.zero[k] = (thong.zero[k] || 0) + 1;
    const gop = [d.dong_vai ? 'thế chỗ ' + d.dong_vai : '', (d.gop || []).length ? 'đã gộp: ' + d.gop.join(', ') : '', d.chuyen_tu ? 'chuyển từ ' + (NODE[d.chuyen_tu] || {}).ten : ''].filter(Boolean).join('; ');
    const dbase = [...base, d.tab === 1 ? 'Tab 1 (bản đồ)' : 'Tab 2 (danh sách)', d.o || '', d.id, d.ten, NHOM[d.nhom] || d.nhom, quyen(d.quyen_vao), d.hien === 'an' ? 'ẩn' : d.hien === 'lo_khoa' ? 'khoá ban đầu' : '', gop];
    const de = ok.length < 2 ? dx(d).join('; ') : '';
    R2.push([...dbase, ok.length, co.map(a => a.ten).join('; '), dkn.map(a => a.ten).join('; '), ds.map(a => a.ten).join('; '), sk, muc, de]);
    if (!as.length) R1.push([...dbase, '', '', '', '', '', '', '', '', sk, 'Chưa có hành động riêng. Đề xuất: ' + dx(d).join('; ')]);
    as.forEach(a => { thong.hd++; R1.push([...dbase, a.id, a.ten, a.nhom === 'dieu_kien' ? 'cần điều kiện' : 'cơ bản', IC[a.nguon_mo] || a.nguon_mo, (a.mo || []).map(dk).join('; '), (a.lam || []).map(dk).join('; '), TT[a.tt] || a.tt, sk, a.ghi || '']); });
  }
  thong.it += it; const mucN = all.size < 8 ? 'ít' : all.size < 15 ? 'vừa' : 'nhiều'; if (mucN === 'ít') thong.nutIt.push(n.ten);
  const dxn = n.tier === 'T4' ? (all.size < 8 ? 'Thôn nhỏ: thêm việc giúp dân làng, hỏi thăm tin, ngủ nhờ, săn / hái theo mùa, thu mua nông sản.' : '') : n.tier === 'KDB' ? 'Căn cứ / cấm địa: thêm trinh sát, mai phục, canh gác, nhận việc ngầm, săn thú, thu thập.' : (all.size < 8 ? 'Thêm hành động theo loại địa điểm ít việc (xem cột đề xuất của từng địa điểm).' : '');
  R3.push([...base, kd.khuon, ents.filter(e => e.tab === 1).length, ents.filter(e => e.tab === 2).length, all.size, it, sn, mucN, dxn]);
}
// ---- THEO LOẠI NÚT → LOẠI ĐỊA ĐIỂM (nút phổ thông: thôn, trấn, thành); nút đặc thù xuất riêng từng nút ----
const GENERIC = ['thon', 'tran', 'thanh'], SPECIAL = new Set(['trung_tam', 'tong_mon', 'the_gia', 'can_cu', 'hac_thi', 'cam_dia']);
const KH_TEN = { thon: 'Thôn / làng / bến / trại (T4)', tran: 'Trấn (T3)', thanh: 'Thành (T2)', vy: 'Vùng yêu thú' };
const TENK = { nha_mon: 'Huyện nha / Phủ nha (gồm bảng nhiệm vụ, nhà lao)', tiem_ren: 'Tiệm rèn / Xưởng chế tác', y_quan: 'Y quán / Dược các', quan_tro: 'Khách điếm / Tửu lâu' };
const nodesOf = {}, G = {};
for (const n of nuts) {
  const kd = D.dia_diem[n.id]; if (!kd || !kd.tab1 || !GENERIC.includes(kd.khuon)) continue; nodesOf[kd.khuon] = (nodesOf[kd.khuon] || 0) + 1;
  for (const d of kd.dia_diem) {
    const isVp = d.id.startsWith('vp:') && !d.dong_vai, lv = isVp ? ((TL[d.the_luc] || {}).linh_vuc || '?') : '';
    const key = d.dong_vai ? d.dong_vai : isVp ? 'van_phong_the_luc|' + lv : d.id.startsWith('dt:') ? 'dt|' + d.id.replace(/^dt:/, '').replace(/^c2_[^_]+_/, '').replace(/DP-[A-Z]{2}-\d+/g, '#') : d.id;
    const g = (G[kd.khuon + '||' + key] = G[kd.khuon + '||' + key] || { kh: kd.khuon, key, rep: d, n: 0, nodes: new Set(), tab1: 0, tab2: 0, q: {}, an: 0, sk: 0, ten: {}, lv, gop: new Set() });
    if (g.rep.id.startsWith('vp:') && !d.id.startsWith('vp:')) g.rep = d;
    g.n++; g.nodes.add(n.id); d.tab === 1 ? g.tab1++ : g.tab2++; const qq = quyen(d.quyen_vao); g.q[qq] = (g.q[qq] || 0) + 1; if (d.hien === 'an') g.an++; g.sk += suKienLoc(n.id, n, d); g.ten[d.ten] = (g.ten[d.ten] || 0) + 1; (d.gop || []).forEach(x => g.gop.add(x)); if (d.dong_vai) g.gop.add('thế chỗ bởi văn phòng thế lực');
  }
}
const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(x => x[0])[0] || '';
const tenG = g => g.key.startsWith('van_phong_the_luc|') ? 'Văn phòng thế lực — ' + g.lv : g.key.startsWith('dt|') ? 'Đặc thù: ' + top(g.ten) : (TENK[g.key] || top(g.ten));
const VPLV = lv => { const m = NC.linh_vuc[lv]; return m ? 'cảnh nội bộ mẫu ' + m + (lv === 'kiem_dao_phai' ? ' (võ quán nếu cấp C3–C4)' : '') : ''; };
const hA = ['Loại nút', 'Số nút thuộc loại', 'Loại địa điểm (id)', 'Loại địa điểm', 'Số nút có', '% nút có', 'Tab', 'Nhóm', 'Quyền vào (phổ biến)', 'Ẩn', 'Hành động ID', 'Hành động', 'Nhóm hành động', 'Nguồn mở', 'Mở khoá', 'Điều kiện làm', 'Trạng thái', 'Sự kiện TB / địa điểm', 'Ghi chú / đề xuất'];
const hC = ['Loại nút', 'Số nút thuộc loại', 'Loại địa điểm (id)', 'Loại địa điểm', 'Số nút có', '% nút có', 'Tab 1 (lần)', 'Tab 2 (lần)', 'Nhóm', 'Quyền vào (phổ biến)', 'Ẩn (lần)', 'Gộp / ghi chú', 'Số hành động có (trừ "để sau")', 'Cơ bản', 'Cần điều kiện', 'Để sau', 'Sự kiện TB / địa điểm', 'Mức', 'Đề xuất bổ sung'];
const A = [hA], Cs = [hC], ordK = { thon: 0, tran: 1, thanh: 2 };
Object.values(G).sort((a, b) => ordK[a.kh] - ordK[b.kh] || (b.tab1 - a.tab1) || (b.n - a.n)).forEach(g => {
  const N = nodesOf[g.kh], pct = Math.round(100 * g.nodes.size / N), as = hdAt(g.rep), ok = as.filter(a => a.tt !== 'de_sau'), co = ok.filter(a => a.nhom !== 'dieu_kien'), dkn = ok.filter(a => a.nhom === 'dieu_kien'), ds = as.filter(a => a.tt === 'de_sau'), skTB = (g.sk / g.n).toFixed(1);
  const nhom = NHOM[g.rep.nhom] || g.rep.nhom, q = top(g.q), tab = g.tab1 >= g.tab2 ? 'Tab 1' : 'Tab 2', muc = ok.length === 0 ? 'chưa có' : ok.length < 2 ? 'ít' : ok.length < 4 ? 'vừa' : 'nhiều';
  const ghi = [g.key.startsWith('van_phong_the_luc|') ? VPLV(g.lv) : '', g.gop.size ? 'đã gộp: ' + [...g.gop].join(', ') : '', g.an ? 'có ẩn ban đầu' : ''].filter(Boolean).join('; '), de = ok.length < 2 ? dx(g.rep).join('; ') : '';
  const id = g.key.replace(/\|/g, ':');
  Cs.push([KH_TEN[g.kh], N, id, tenG(g), g.nodes.size, pct + '%', g.tab1, g.tab2, nhom, q, g.an, ghi, ok.length, co.map(a => a.ten).join('; '), dkn.map(a => a.ten).join('; '), ds.map(a => a.ten).join('; '), skTB, muc, de]);
  const base = [KH_TEN[g.kh], N, id, tenG(g), g.nodes.size, pct + '%', tab, nhom, q, g.an ? 'có' : ''];
  if (!as.length) A.push([...base, '', '', '', '', '', '', '', skTB, 'Chưa có hành động riêng. Đề xuất: ' + dx(g.rep).join('; ') + (ghi ? ' | ' + ghi : '')]);
  as.forEach(a => A.push([...base, a.id, a.ten, a.nhom === 'dieu_kien' ? 'cần điều kiện' : 'cơ bản', IC[a.nguon_mo] || a.nguon_mo, (a.mo || []).map(dk).join('; '), (a.lam || []).map(dk).join('; '), TT[a.tt] || a.tt, skTB, [a.ghi || '', ghi].filter(Boolean).join(' | ')]));
});
const vyN = nuts.filter(n => n.tier === 'VY').length, dxVY = 'Chưa có địa điểm con: đề xuất lối vào, bãi thú theo bậc, điểm thu thập, hang / tổ thú, trại nghỉ, truy diệt đàn (nhiệm vụ); hành động: săn, thu thập, thám hiểm, cắm trại.';
Cs.push([KH_TEN.vy, vyN, '(không có)', '(chưa có địa điểm con)', 0, '0%', 0, 0, '', '', 0, '', 0, '', '', '', 0, 'chưa có', dxVY]); A.push([KH_TEN.vy, vyN, '(không có)', '(chưa có địa điểm con)', 0, '0%', '', '', '', '', '', '', '', '', '', '', '', 0, dxVY]);
const specialIds = new Set(nuts.filter(n => { const kd = D.dia_diem[n.id]; return n.tier === 'VY' || (kd && SPECIAL.has(kd.khuon)); }).map(n => n.id)), loc = (R, extra) => [R[0], ...R.slice(1).filter(r => specialIds.has(r[2]))];
const sub = path.join(OUT, 'theo-nut'); fs.mkdirSync(sub, { recursive: true });
for (const f of ['nut-dia-diem-hanh-dong.csv', 'dia-diem-tong-hop.csv', 'nut-tong-hop.csv']) { const p = path.join(OUT, f); if (fs.existsSync(p)) fs.unlinkSync(p); }
fs.writeFileSync(path.join(sub, 'nut-dia-diem-hanh-dong.csv'), csv(R1)); fs.writeFileSync(path.join(sub, 'dia-diem-tong-hop.csv'), csv(R2)); fs.writeFileSync(path.join(sub, 'nut-tong-hop.csv'), csv(R3));
fs.writeFileSync(path.join(OUT, 'loai-nut_loai-dia-diem_hanh-dong.csv'), csv(A)); fs.writeFileSync(path.join(OUT, 'loai-nut_loai-dia-diem_tong-hop.csv'), csv(Cs));
fs.writeFileSync(path.join(OUT, 'nut-dac-thu_dia-diem_hanh-dong.csv'), csv(loc(R1))); fs.writeFileSync(path.join(OUT, 'nut-dac-thu_dia-diem_tong-hop.csv'), csv(loc(R2)));
thong.theoLoai = { nhom: Cs.length - 1, dong: A.length - 1, dacThu: specialIds.size, nodesOf };

const loai = Object.entries(thong.loai).map(([k, v]) => ({ k, n: v.n, tb: v.h / v.n })).sort((a, b) => a.tb - b.tb);
const L = ['# Danh sách nút → địa điểm → hành động — 2026-12-02', '', '> **[SINH TỰ ĐỘNG bởi `tools/he/x07_xuat_danh_sach_nut.js`; chưa duyệt]** Dữ liệu sau khi sửa logic (the_gioi/93). Đề xuất bổ sung là **gợi ý**, chưa phải hành động trong game.', '',
  '## File xuất (mở bằng Excel, UTF-8)', '| File | Nội dung |', '|---|---|', '| **Theo LOẠI NÚT → LOẠI ĐỊA ĐIỂM** (thôn, trấn, thành; vùng yêu thú một dòng) | |',
  '| `the_gioi/xuat/loai-nut_loai-dia-diem_hanh-dong.csv` | Mỗi dòng một hành động của một **loại địa điểm** trong một **loại nút**: số nút có / %, Tab, quyền vào, nhóm, nguồn mở, mở khoá, điều kiện làm, trạng thái, số sự kiện TB, đề xuất. Văn phòng thế lực gộp theo lĩnh vực; địa điểm đặc thù gộp theo loại |',
  '| `the_gioi/xuat/loai-nut_loai-dia-diem_tong-hop.csv` | Mỗi dòng một loại địa điểm trong một loại nút: số nút có, số hành động (cơ bản / điều kiện / để sau), sự kiện TB, mức, đề xuất |',
  '| **NÚT ĐẶC THÙ — riêng từng nút** (kinh đô / Triều Đình, tông môn, thế gia, căn cứ ngầm, hắc thị, cấm địa, vùng yêu thú) | |',
  '| `the_gioi/xuat/nut-dac-thu_dia-diem_hanh-dong.csv` | Mỗi dòng một hành động của một địa điểm trong từng nút đặc thù |',
  '| `the_gioi/xuat/nut-dac-thu_dia-diem_tong-hop.csv` | Mỗi dòng một địa điểm trong từng nút đặc thù |',
  '| **Bản đủ 210 nút, từng nút** | |',
  '| `the_gioi/xuat/theo-nut/*.csv` | Ba file theo từng nút (nut-dia-diem-hanh-dong, dia-diem-tong-hop, nut-tong-hop) |', '',
  `## Số liệu: ${thong.nut} nút · ${thong.dd} địa điểm · ${thong.hd} cặp (địa điểm, hành động) · ${thong.it} địa điểm có < 2 hành động (không tính "để sau")`, '',
  `**Nút ít hành động / chưa có địa điểm con (${thong.nutIt.length}):** ${thong.nutIt.slice(0, 60).join(', ')}${thong.nutIt.length > 60 ? '…' : ''}`, '',
  '## Loại địa điểm theo số hành động trung bình (thấp → cao)', '| Loại | Số địa điểm | Hành động TB | Địa điểm chưa có hành động nào | Đề xuất bổ sung |', '|---|---|---|---|---|'];
loai.forEach(o => L.push(`| \`${o.k}\` | ${o.n} | ${o.tb.toFixed(1)} | ${thong.zero[o.k] || 0} | ${(DX[o.k] || []).join('; ')} |`));
L.push('', '## Đề xuất chung', '- Cổng, sơn môn, cổng gia tộc, cửa vào ẩn: cho vài hành động nhẹ (hỏi lính gác, nộp thuế, mật hiệu) — hiện chỉ là lối đi / kiểm quyền.', '- Thôn nhỏ (92 nút): bổ sung việc giúp dân làng, hỏi thăm, ngủ nhờ, săn / hái theo mùa để mỗi thôn có ≥ 8 loại hành động.', '- Vùng yêu thú (23): thêm địa điểm con (lối vào, bãi thú theo bậc, điểm thu thập, trại nghỉ, truy diệt đàn).', '- Khu đệ tử: bỏ tu luyện / tu luyện dài ngày khi sang thời gian theo tháng; thay bằng học / tham ngộ công pháp, nghỉ (sang tháng), ký gửi đồ.', '- Cột "Trạng thái": đa số hành động mới là "chỉ hiển thị"; nối tác dụng sau khi chốt cơ chế tháng (the_gioi/91).');
fs.writeFileSync(path.join(ROOT, 'the_gioi', '92-danh-sach-nut-dia-diem-hanh-dong.md'), L.join('\n') + '\n');
console.log(thong.nut, 'nút', thong.dd, 'địa điểm', thong.hd, 'cặp; ít:', thong.it, '; nút ít:', thong.nutIt.length, '; dòng CSV', R1.length, R2.length, R3.length);
