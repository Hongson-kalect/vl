/* Màn nơi chốn của bản mẫu (the_gioi/190 §4.0 bản 22): năm tab theo chức năng, mỗi tab kéo và phóng to nhỏ được; nút gạt sang dạng rút gọn (danh sách + chi tiết).
   Hình: xem/truyen (tools/anh/t308). Dữ liệu giả, không nối luật game. */
window.CDM = /[?&]cd=2/.test(location.search) ? 'cd2' : 'cd3';      // chân dung: cd3 = ghép lớp + t313 (chính); cd2 = hình vẽ liền, để so
window.ICT = (k, c = '') => `<img class="ict ${c}" src="xem/truyen/ic_${k}.webp" alt="" draggable="false">`;
// icon của từng việc ở nơi chốn, dò theo chữ trong tên việc (mẫu; khi vào game thì mỗi việc tự khai icon)
window.ICV = t => ([['luyện đan|thuê lò', 'luyen_dan'], ['chữa|sắc thuốc', 'y_thuat'], ['mua đan', 'dan'], ['thuốc', 'thuoc'], ['dược', 'ha_thu_o'], ['lương thực|uống trà', 'luong'], ['ăn', 'an'], ['trọ|nghỉ', 'ngu'], ['nợ|bạc|vốn|thuế|cược', 'bac'], ['tin|chuyện|đàn', 'noi'], ['tỉ thí', 'ti_thi'], ['tập|đầu quân', 'quyen'], ['binh khí', 'kiem'], ['rèn', 'ren_duc'], ['tu hành', 'tu_hanh'], ['ngựa', 'thu_cuoi'], ['nhà|nền', 'nha_tien'], ['đồ|hàng|bán', 'tui_do'], ['việc', 'nhiem_vu']].find(a => new RegExp(a[0], 'i').test(t)) || [0, 'vao'])[1];
// việc tốn hơn ví mẫu (60 bạc): khoá và ghi rõ còn thiếu bao nhiêu (190 §5.4)
window.VIEC = v => { const m = /^(?:từ )?(\d+) bạc/.exec(v[1] || ''), th = m ? m[1] - 60 : 0; return { khoa: !!v[2] || th > 0, gia: th > 0 ? `${v[1]} · <u class="thieu">thiếu ${th}</u>` : v[1] || '' }; };
(function () {
  const M = window.CANH, TAB = [['tat', 'Lối tắt'], ['pho', 'Khu phố'], ['quan', 'Quan phủ & thế lực'], ['dan', 'Nhà võ giả'], ['dat', 'Ngoại vi']];
  // nhóm trong tab; nơi nào không ghi ở đây thì thuộc «Mua bán»
  const NHOM = {}; Object.entries({ 'pho|Mua bán': 'Chợ làng,Tiền trang,Đại Dực thương hội,Đấu giá hội,Vạn Bảo tiền trang,Thông Bảo tiền trang,Chợ đông,Chợ tây,Trạm ngựa,Hắc thị', 'pho|Rèn, thuốc': 'Tiệm rèn,Y quán,Thần Binh phường,Hồi Xuân y quán,Đan phường,Bách Thảo đường,Chợ dược,Lò rèn họ Tôn', 'pho|Ăn ở, nghe chuyện': 'Quán trọ,Thanh lâu,Kim Long tửu lâu,Trà quán,Sòng bạc,Vọng Nguyệt trọ,Nhà trọ rẻ', 'pho|Luyện võ, tĩnh tâm': 'Võ quán,Kiếm Các,Thiết Quyền võ quán,Chùa Vân Cư', 'quan|Quan phủ, việc chung': 'Đình làng,Nhà trưởng thôn,Hoàng thành,Tàng thư các,Nha môn,Doanh trại', 'quan|Thế lực': 'Phủ Triệu gia,Phủ Lâm gia,Trấn Viễn tiêu cục', 'dan|Nhà bạn': 'Nhà của bạn', 'dat|': 'Ruộng thuốc,Vườn dược quan,Ruộng ngoại thành' }).forEach(([k, v]) => v.split(',').forEach(t => { NHOM[t] = k.split('|'); }));
  // ngoại vi: mỗi nơi ghi tên:kiểu:ghi dưới tên; bày như mọi tab khác, tranh sông chỉ là nền
  const DAT = { pho: ['Ruộng họ Lương:lua:Lương Thế', 'Ruộng họ Tôn:lua:Tôn Khang', 'Ruộng thuốc:thuoc:của làng', 'Bãi hái ven rừng:hai:ai cũng vào được', 'Mỏ khoáng nhỏ:mo:của làng', 'Nghĩa địa:nghia:của làng', 'Bờ sông:do:lái đò Hà'], thanh: ['Ruộng ngoại thành:lua:của quan', 'Vườn dược quan:thuoc:của quan', 'Bãi hái ven thành:hai:ai cũng vào được', 'Mỏ đá ngoại thành:mo:Thần Binh phường', 'Nghĩa trang:nghia:của quan', 'Bến tàu:tau:Trấn Viễn tiêu cục', 'Bờ sông:cat:ai cũng vào được'] };
  const CAOD = { lua: 86, thuoc: 84, hai: 78, mo: 104, nghia: 66, do: 66, tau: 150, cat: 92 };
  const KD = { thuoc: ['ruong', 'cay', 'Trồng dược liệu', [['Hái thuốc thuê', '+25 bạc'], ['Mua dược', ''], ['Hái trộm', 'dễ bị bắt']]], lua: ['ruong2', 'cuoc', 'Trồng lúa', [['Làm thuê mùa vụ', '+15 bạc']]], hai: ['hai', 'cay', 'Dược liệu mọc hoang', [['Hái lượm', '1 giờ tinh lực']]], mo: ['mo', 'de', 'Quặng lộ thiên', [['Đào thuê', '+30 bạc'], ['Mua quặng', '']]], nghia: ['nghia', 'huong', 'Mồ mả người đã khuất', [['Thắp hương', ''], ['Canh đêm thuê', '+20 bạc']]], do: ['ben_do', 'ca', 'Đò ngang, lau sậy, cá tôm', [['Câu cá', ''], ['Qua sông', '2 bạc'], ['Luyện võ một mình trên cát', 'không ai nhìn'], ['Hỏi chuyện lái đò', '']]], tau: ['ben_tau', 'hom', 'Thuyền hàng, thuyền khách', [['Đi thuyền xa', 'từ 12 bạc'], ['Khuân vác thuê', '+20 bạc']]], cat: ['bai_cat', 'ca', 'Lau sậy, cá tôm', [['Câu cá', ''], ['Luyện võ một mình trên cát', 'không ai nhìn']]] };
  // nền nhà: số nền và thuế đất lấy đúng game (nha_cua.js CF.nen: thôn 8, trấn 20, thành 40; the_gioi/132: thuế 5 / 15 / 30 bạc một tháng); số hộ và nhà bỏ trống là giả
  const NEN = { pho: { tong: 8, thue: 5, ho: 5, bo: 1 }, thanh: { tong: 40, thue: 30, ho: 31, bo: 2 } }, GIA_NEN = 3600;   // NHA.gia(): lương nấc 1 (10) × 15 việc × 24 tháng
  // tên nơi: hình, món đồ, cao (px khi phóng 1), một câu
  const T = {}; `Đình làng:dinh:huong:122:Nơi dân làng họp và thắp hương
Nhà trưởng thôn:truong:an:128:Bảng việc, thuế, chuyện kiện cáo
Y quán:yq:thuoc:116:Chữa thương, sắc thuốc
Tiệm rèn:ren:de:134:Rèn và sửa binh khí
Quán trọ:tro:ruou:158:Ăn, nghỉ, nghe chuyện khách qua đường
Chợ làng:cho:can:92:Lương thực, đồ lặt vặt, tin đồn
Võ quán:vq:kiem:104:Tập võ, tỉ thí
Tiền trang:tien:tien:132:Vay, gửi, trả nợ
Ruộng thuốc:ruong:cay:78:Hái thuốc thuê
Nhà của bạn:nha:giuong:108:Nghỉ, tu hành, cất đồ
Bãi đất trống:trong:moc:62:Mua nền dựng nhà
Hoàng thành:cung:ngai:172:Không phận sự miễn vào
Tàng thư các:tang:sach:190:Sách công pháp, phải có người dẫn
Nha môn:nha_mon:trong_da:138:Kiện cáo, treo thưởng
Phủ Triệu gia:trieu:quat:128:Thế gia, tuyển môn khách
Phủ Lâm gia:lam:quat:136:Dòng dõi học trò
Doanh trại:trai:co:112:Lính canh, mộ quân
Đại Dực thương hội:hoi:hom:168:Hàng quý, thuê hộ tống
Đấu giá hội:gia:bua:140:Mỗi tháng một phiên
Vạn Bảo tiền trang:van_bao:tien:158:Gửi bạc, đổi ngân phiếu
Thông Bảo tiền trang:thong_bao:tien:138:Cho vay lãi nhẹ hơn
Chợ đông:cho_dong:can:96:Lương thực, vải vóc
Chợ tây:cho_tay:can:92:Hàng phương xa
Trạm ngựa:ngua:ngua:98:Mua ngựa, đi đường dài
Thanh lâu:lau:dan_ty:172:Đàn hát, tin tức của nhà giàu
Kim Long tửu lâu:kim_long:ga:160:Tiệc lớn, gặp người có máu mặt
Trà quán:tra:tra:112:Ngồi nghe chuyện, ít tốn
Sòng bạc:bac:xuc:126:Được ăn cả, ngã về không
Vọng Nguyệt trọ:nguyet:giuong:158:Phòng tốt, yên tĩnh
Nhà trọ rẻ:re:giuong:108:Chỗ ngủ cho người ít bạc
Thần Binh phường:binh:de:146:Rèn binh khí phẩm cao
Hồi Xuân y quán:hoi_xuan:thuoc:148:Chữa thương nặng
Đan phường:dan:lo:172:Luyện đan, bán đan
Bách Thảo đường:thao:cay:126:Mua bán dược liệu
Chợ dược:cho_duoc:cay:112:Dược liệu tươi, giá lên xuống
Lò rèn họ Tôn:ton:de:120:Rèn rẻ, sửa đồ nhanh
Vườn dược quan:vuon:cay:90:Hái thuốc thuê cho quan
Kiếm Các:kiem_cac:kiem:228:Luyện kiếm, thử kiếm
Thiết Quyền võ quán:thiet_quyen:cong:126:Tập quyền, tỉ thí
Chùa Vân Cư:chua:huong:142:Tĩnh tâm, chữa nội thương
Trấn Viễn tiêu cục:tieu:co:116:Nhận hộ tống, tuyển tiêu sư
Hắc thị:hac:mat_na:118:Đồ không rõ gốc gác
Ruộng ngoại thành:ruong2:cuoc:80:Làm thuê mùa vụ`.split('\n').forEach(l => { const a = l.split(':'); T[a[0]] = { h: a[1], d: a[2], cao: +a[3], c: a[4] }; });
  // bộ hình: truyện tranh (xem/truyen, tools/anh/t308, người dùng chọn 2026-12-25); «cu» = màu nước, chỉ giữ để so
  let kieu = 'truyen'; const KK = { truyen: 'Truyện tranh', cu: 'Màu nước (cũ)' }, U = () => kieu === 'cu' ? 'xem/mat_tien/' : 'xem/truyen/', HV = () => kieu === 'cu' ? 'xem/net/hv_' : U(), co = h => (kieu === 'cu' ? window.MT : window.TT)[h] || [1, 1];
  const ti = h => co(h)[0] / co(h)[1], hinh = (h, cao) => `<img class="mt" src="${U()}${h}.webp" alt="" style="height:${Math.round(cao)}px;width:${Math.round(cao * ti(h))}px" draggable="false">`;
  const mm = p => `<i class="mm${p.ngoai || p.nha !== p.nr ? ' vang' : ''}" style="background-image:url(xem/${window.CDM}/${p.cd}.webp)"></i>`, dauMon = q => q.nha ? `<span class="mms">${q.o.slice(0, 3).map(mm).join('')}</span>` : `<img class="do" src="${U()}d_${q.d}.webp" alt="" draggable="false">`;
  let tab = 'tat', gon = false, chon = null, K = null, E = null, L = []; const NHIN = {}, GHIM = { pho: ['Tiệm rèn'], thanh: ['Đan phường', 'Chợ dược'] }, GAN = { pho: ['Quán trọ', 'Chợ làng', 'Y quán'], thanh: ['Trà quán', 'Chợ đông', 'Kiếm Các'] };
  const thap = () => innerHeight < 500, dem = q => q.dat || q.kn ? q.phu : q.nha ? (n => n ? n + ' ở nhà' : 'đi vắng')(q.o.filter(p => p.nha === p.nr && !p.ngoai).length) : q.o.length ? q.o.length + ' người' : 'vắng';

  function gom() {   // mọi nơi của nút này, chung một dạng cho cả khung lẫn danh sách
    const thanh = M.che === 'thanh', C = M.CUM[M.che].man, D = DAT[M.che]; L = [];
    C.forEach((m, i) => m.ds.forEach(([t, , moi]) => { const [tb, g] = NHOM[t] || ['pho', 'Mua bán'], a = T[t]; if (tb === 'dat') return; const o = K.CA.filter(p => p.nha === t && !p.ngoai), nb = t === 'Nhà của bạn'; L.push({ t, tab: tb, g, h: nb && thanh ? 'nha2' : a.h, cao: nb && thanh ? 130 : a.cao, d: a.d, c: (thanh ? m.ten + '. ' : '') + a.c, o, moi: !!moi || o.some(p => p.viec), viec: K.viec(t), vao: 1 }); }));
    const N = NEN[M.che], VG = K.GIA.filter(n => n.o.some(p => p.cg > 0)).slice(0, N.ho);   // chỉ võ giả mới có nhà ghé được; dân thường chỉ tính vào số dân
    VG.forEach((n, i) => { const q = n.o.some(p => !p.la), h = thanh ? ['dan4', 'dan2', 'dan5', 'dan4', 'dan3'][i * 7 % 5] : ['dan1', 'dan2', 'dan3', 'tranh', 'dan1'][i * 3 % 5], nha = n.o.filter(p => p.nha === p.nr).length; L.push({ t: n.t, tab: 'dan', g: q ? 'Người quen' : 'Người lạ', q, h, cao: h === 'dan4' ? 118 : h === 'dan3' ? 84 : 94, nha: 1, o: n.o, c: `Nền số ${i + 2}, ${n.o.length} người ở. ` + (q ? 'Có người quen biết bạn' : 'Bạn chưa quen ai trong nhà'), moi: n.o.some(p => p.viec && p.nha === p.nr), viec: [['Ghé thăm', nha ? '' : 'đi vắng', nha ? 0 : 1], ['Xin ở nhờ', q ? '' : 'chưa đủ thân', q ? 0 : 1], ['Lẻn vào trộm', nha ? 'có người ở nhà, dễ lộ' : 'nhà đang vắng']], hc: Math.max(...n.o.map(p => p.hc)) }); });
    const co = VG.length + 1; for (let i = co; i < N.tong; i++) { const bo = i < co + N.bo; L.push({ t: (bo ? 'Nhà bỏ trống số ' : 'Nền trống số ') + (i + 1), tab: 'dan', g: 'Còn mua được', h: bo ? 'dan3' : thanh ? 'trong2' : 'trong', d: 'moc', cao: bo ? 84 : 46, bo, kn: 1, phu: (bo ? 2700 : GIA_NEN) + ' bạc', o: [], c: `${bo ? 'Chủ cũ không còn, mua lại đúng hiện trạng' : 'Mua nền rồi dựng nhà'}. Thuế đất ${N.thue} bạc mỗi tháng`, viec: [[bo ? 'Mua lại' : 'Mua nền, dựng nhà', (bo ? 2700 : GIA_NEN) + ' bạc'], ['Hỏi thăm hàng xóm', '']] }); }
    D.forEach(s => { const [t, k, phu] = s.split(':'), a = KD[k], o = K.CA.filter(p => p.nha === t && !p.ngoai); L.push({ t, tab: 'dat', g: /^(lua|thuoc)$/.test(k) ? 'Ruộng vườn' : /^(do|tau|cat)$/.test(k) ? 'Bờ sông' : 'Bãi, mỏ', dat: 1, h: a[0], d: a[1], cao: CAOD[k], phu, o, moi: o.some(p => p.viec), c: `${a[2]}, ${phu}`, viec: a[3] }); });
  }
  function cuaTab(t) {   // các mục của một tab, đã xếp nhóm
    if (t === 'dan') return [...L.filter(q => q.tab === t && !q.nha && !q.kn), ...L.filter(q => q.nha).sort((a, b) => b.q - a.q || !!b.moi - !!a.moi || b.hc - a.hc), ...L.filter(q => q.kn)];
    if (t === 'dat') return ['Ruộng vườn', 'Bãi, mỏ', 'Bờ sông'].flatMap(g => L.filter(q => q.dat && q.g === g));
    if (t !== 'tat') { const G = [...new Set(Object.values(NHOM).filter(a => a[0] === t).map(a => a[1]))]; return G.flatMap(g => L.filter(q => q.tab === t && q.g === g)); }
    const da = new Set(), R = [], them = (g, ds) => ds.forEach(q => { if (q && !da.has(q.t)) { da.add(q.t); R.push({ ...q, g }); } }), tim = t => L.find(q => q.t === t); them('Có việc', L.filter(q => q.moi)); them('Nhà bạn', [tim('Nhà của bạn')]); them('Đã ghim', GHIM[M.che].map(tim)); them('Vừa ghé', GAN[M.che].map(tim)); return R;
  }
  // bản 17: tên nằm trong khung chú thích, số người ở giữa hình; không icon, không nhãn nhóm
  // ba bậc cỡ: lớn = thế lực, quan phủ, nơi có quy mô; nhỏ = quán xập xệ, nhà ở; còn lại là thường. Tính theo diện tích hình để nhà bè ngang không trông to bằng lầu cao
  const LON = new Set('Đình làng,Võ quán,Hoàng thành,Tàng thư các,Nha môn,Doanh trại,Phủ Triệu gia,Phủ Lâm gia,Trấn Viễn tiêu cục,Đại Dực thương hội,Đấu giá hội,Vạn Bảo tiền trang,Kim Long tửu lâu,Thần Binh phường,Kiếm Các,Thiết Quyền võ quán,Chùa Vân Cư,Bến tàu'.split(',')), BE = new Set('Hắc thị,Trà quán,Nhà trọ rẻ,Lò rèn họ Tôn,Nghĩa địa,Nghĩa trang,Bãi hái ven rừng,Bãi hái ven thành'.split(','));
  const BAC = q => q.t === 'Hoàng thành' ? 205 : LON.has(q.t) ? 180 : q.nha || q.kn || BE.has(q.t) || q.t === 'Nhà của bạn' ? 114 : 140, caoH = q => Math.min(BAC(q) / Math.sqrt(ti(q.h)), BAC(q) * 1.18), nguoi = q => { const n = q.nha ? q.o.filter(p => p.nha === p.nr && !p.ngoai).length : q.o.length; return q.kn ? q.phu : n ? n + ' người' : q.nha ? 'đi vắng' : ''; };
  const the = (q, s, W, H) => { const n = nguoi(q); return `<button class="noi1${q.t === chon ? ' on' : ''}${q.bo ? ' bo' : ''}" data-t="${q.t}" style="width:${Math.round(W || rong(q, s))}px"><span class="nen1">${hinh(q.h, H || caoH(q) * s)}${n ? `<u class="so1${q.nha && n === 'đi vắng' ? ' v0' : ''}${window.SUA_B && /^\d+ người$/.test(n) ? ' cham' : ''}">${window.SUA_B ? String(n).replace(/ người$/, '') : n}</u>` : ''}</span><span class="ten"><b>${q.t}</b>${q.moi ? '<q title="Có việc">!</q>' : ''}</span><em class="gan">${q.viec.filter(v => !v[2]).slice(0, q.nha ? 2 : 1).map(v => v[0]).join(' · ')}</em></button>`; };
  const rong = (q, s) => Math.max(q.t.length * (thap() ? 6.6 : 8) + 30, caoH(q) * s * ti(q.h));

  // tối đa 3 hàng (điện thoại 2): vừa màn thì phóng hình to nhất có thể; không vừa thì giữ cỡ theo chiều cao, chia đều các hàng rồi vuốt ngang
  function xep(D, w, h) {
    const t = thap(), G = t ? 14 : 30, NH = t ? 36 : 56, HANG = t ? 2 : 3, NHO = t ? .6 : .85, hang = (s, W) => { const R = [[]]; let x = 0; for (const q of D) { const r = R[R.length - 1], a = rong(q, s); if (r.length && x + G + a > W) { R.push([q]); x = a; } else { r.push(q); x += (r.length > 1 ? G : 0) + a; } } return R; };
    const cao = (R, s) => R.reduce((t, r) => t + Math.max(...r.map(caoH)) * s + NH, 0), dai = (r, s) => r.reduce((t, q) => t + rong(q, s) + G, -G), hep = (s, n) => { let p = Math.max(...D.map(q => rong(q, s))), q = dai(D, s) + 1; for (let i = 0; i < 14; i++) { const m = (p + q) / 2; hang(s, m).length <= n ? q = m : p = m; } return hang(s, q); };
    const lon = f => { let a = .3, b = 1.12; if (!f(a)) return 0; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; f(m) ? a = m : b = m; } return a; };
    let s = lon(s => { const R = hang(s, w - 20); return R.length <= HANG && cao(R, s) <= h && R.every(r => dai(r, s) <= w - 20); }), R = s >= NHO && hep(s, hang(s, w - 20).length);
    if (!R) { s = Math.min(1.1, lon(s => cao(hep(s, HANG), s) <= h) || .3); R = hep(s, HANG); }
    return { R, s, w: Math.max(w, ...R.map(r => dai(r, s) + (t ? 90 : 20))) };
  }
  // kiểu «ô» chia trang: mỗi trang vừa một màn, nơi lớn ở giữa, càng ra rìa ô càng nhỏ và nhiều hơn; trang đầu là nơi quan trọng nhất, chỉ cần vuốt sang phải
  let kx = 'o'; const KX = { o: 'Ô theo trang', hang: 'Ba hàng' };
  function xepO(D, w, h, ne) {   // ne: chỗ bản đồ nhỏ và chân dung chiếm ở hai góc trái {x, tren, duoi}; hai cột ngoài cùng cùng né để hai bên cân nhau
    const t = thap(), rg = !t && h > 660, SO = t ? [1, 2, 2] : rg ? [2, 4, 4] : [2, 3, 3], NH = t ? 38 : 54, G = t ? 10 : 14, le = t ? 48 : 60, bac = q => q.t === 'Hoàng thành' ? 9 : q.t === 'Nhà của bạn' ? 1 : LON.has(q.t) ? 3 : q.nha ? q.q ? 2 : 1 : q.kn || BE.has(q.t) ? 1 : 2;
    let X = D.map((q, i) => ({ q, i, b: bac(q) })).sort((a, b) => b.b - a.b || (a.b === 2 && !a.q.nha ? b.q.cao - a.q.cao : 0) || a.i - b.i); const dong = X.length > 12, P = [], dai = A => A.reduce((s, o) => s + o.w + G, 0);
    const dung = (nM, nS, s, dau) => {   // thử dựng một trang: nM cột vừa, nS cột nhỏ, hình co theo s
      const A = [...X], coL = A[0].b > 2 || (dau && A[0].b > 1 && tab !== 'dan'), L3 = []; while (coL && L3.length < SO[0] && A.length && A[0].b > 1) L3.push(A.shift());
      const RM = (t ? [230, 140, 96] : [290, coL ? dong ? 176 : 196 : 160, 128]).map(x => x * s), m = coL ? nM : nM + 1, V3 = []; while (A.length && V3.length < m * SO[1] && (A[0].b > 1 || (coL && A.length + V3.length <= SO[1] * 2))) V3.push(A.shift());
      const N3 = A.splice(0, (V3.length || L3.length ? nS : nS + nM + 1) * SO[2]);
      const cot = (Y, c) => { if (!Y.length) return []; let n = Math.ceil(Y.length / SO[c]); const chan = c && (coL || (c === 2 && V3.length)); if (c && Y.length > n && n % 2 === (chan ? 1 : 0)) n++; const R = []; let k = 0; for (let i = 0; i < n; i++) { const m = Math[!i && !L3.length && (c === 1 || !V3.length) ? 'floor' : 'ceil']((Y.length - k) / (n - i)); R.push({ c, ds: Y.slice(k, k += m).map(({ q, b }) => { const H = Math.min(h / SO[c] - NH, c === 2 ? (h - ne.tren - ne.duoi) / SO[2] - NH : 999, (b < 2 ? RM[2] : RM[c]) / ti(q.h), RM[c] * .85); return { q, H, W: Math.max(q.t.length * (t ? [7, 6.4, 5.6] : [9.4, 8, 7])[c] + (t ? 20 : 28), H * ti(q.h)) }; }) }); } R.forEach(o => { o.w = Math.max(...o.ds.map(a => a.W)); }); return R; };
      const giua = cot(L3, 0), trai = [], phai = []; S = [...cot(V3, 1), ...cot(N3, 2)]; if (!giua.length) giua.push(S.shift());
      if (S.length % 2) { const i = S.map(o => o.ds.length > 1).lastIndexOf(true); if (i >= 0) { const o = S[i], a = o.ds.pop(); o.w = Math.max(...o.ds.map(a => a.W)); S.splice(i + 1, 0, { c: o.c, ds: [a], w: a.W }); } }   // lẻ cột thì tách một cột cho đủ cặp
      S.forEach(o => { if (trai.length <= phai.length) trai.unshift(o); else phai.push(o); });
      const nua = Math.max(dai(trai), dai(phai)); return { trai, giua, phai, con: A, rong: nua * 2 + giua[0].w, cap: Math.max(trai.length, phai.length), het: !A.length };
    };
    const thuTu = [...(rg || w > 1420 ? [[4, 4], [4, 2], [2, 4]] : []), [2, 2], [2, 0]];
    for (let dau = 1; X.length && P.length < 20; dau = 0) {
      const cho = w - le * 2; let T = null; for (const [m, n] of thuTu) { for (const s of [1, .92, .84]) { const u = dung(m, n, s, dau); if (u.rong <= cho) { T = u; break; } } if (T) break; }
      T = T || dung(2, 0, .7, dau); const g = G + Math.max(0, Math.min(t ? 30 : 60, (cho - T.rong) / Math.max(1, T.cap * 2))), C = [...T.trai, ...T.giua, ...T.phai], ben = (A, d) => A.reduce((s, o) => s + o.w + g, 0), x0 = w / 2 - T.giua[0].w / 2 - ben(T.trai) + (T.trai.length > T.phai.length ? (T.trai[0].w + g) / 2 : 0), ngoai = [T.trai[0], T.phai[T.phai.length - 1]];
      if (T.trai.length && x0 < ne.x) ngoai.forEach(o => { if (!o) return; o.ne = 1; o.ds.forEach(a => { a.H = Math.min(a.H, (h - ne.tren - ne.duoi) / o.ds.length - NH); }); });
      P.push({ C, g, W: w, lui: Math.max(0, x0) }); X = T.con;
    }
    let x = 0; P.forEach(p => { p.x = x; x += p.W; }); return { P, ne, W: Math.max(w, x) };
  }
  function veKhung() {
    const V = E.querySelector('.nhin'), I = V.firstChild, thu = thap() || kx !== 'o' ? 1 : Math.min(1, Math.max(.68, 1.16 / K.z)), zz = K.z * thu; V.style.zoom = thu; V.style.margin = kx === 'o' ? `0 ${-(thap() ? 50 : 60) / thu}px 0 ${-(thap() ? 66 : 186) / thu}px` : ''; const w = V.clientWidth, h = V.clientHeight, D = cuaTab(tab); let H = h, W = w;
    // mở bảng chi tiết: giữ nguyên chỗ mọi nơi, chỉ dời cảnh để thấy nơi vừa bấm
    const B = E.querySelector('.bang'), wa = B ? (B.getBoundingClientRect().left - V.getBoundingClientRect().left) / zz - 12 : w, o = kx === 'o', vb = V.getBoundingClientRect(), ne = thap() ? { x: 126, tren: Math.max(0, 90 - vb.top), duoi: Math.max(0, vb.bottom - innerHeight + 88) } : { x: 176 / thu, tren: Math.max(0, 114 - vb.top / K.z) / thu, duoi: Math.max(0, 226 - (innerHeight - vb.bottom) / K.z) / thu }, r = o ? xepO(D, w, h - 4, ne) : xep(D, w, h - 4); W = o ? r.W : r.w;
    I.innerHTML = o ? r.P.map(p => `<div class="trang1" style="width:${Math.round(p.W)}px;gap:${Math.round(p.g)}px;padding-left:${p.lui}px">${p.C.map(c => `<div class="cot2 b${c.c}" style="width:${Math.round(c.w)}px${c.ne ? `;padding:${Math.round(r.ne.tren)}px 0 ${Math.round(r.ne.duoi)}px` : ''}">${c.ds.map(a => the(a.q, 1, c.w, a.H)).join('')}</div>`).join('')}</div>`).join('') : r.R.map(a => `<div class="hang">${a.map(q => the(q, r.s)).join('')}</div>`).join(''); I.style.width = W + 'px'; I.style.height = H + 'px'; I.className = o ? 'canh1 cot1' : 'canh1'; const X0 = 0, NUT = [...I.querySelectorAll('.noi1')].map(b => { const a = b.getBoundingClientRect(), c = I.getBoundingClientRect(); return (a.left + a.width / 2 - c.left) / zz / ((c.width / zz) / W || 1); });
    const kh = M.che + tab + kx, K0 = 1, N0 = NHIN[kh] = NHIN[kh] || { x: X0, y: 0, k: K0 }, MAX = 2.6, N = B ? { ...N0 } : N0;
    const MIN = Math.min(1, w / W), dat = () => { N.k = Math.max(MIN, Math.min(MAX, N.k)); const W1 = W * N.k, H1 = H * N.k; N.x = W1 <= wa ? (wa - W1) / 2 : Math.max(wa - W1, Math.min(0, N.x)); N.y = H1 <= h ? (h - H1) / 2 : Math.max(h - H1, Math.min(0, N.y)); I.style.transform = `translate(${N.x}px,${N.y}px) scale(${N.k})`; I.classList.toggle('gan1', N.k >= 1.45); E.querySelector('[data-p="-"]').disabled = N.k <= MIN + .01; E.querySelector('[data-p="+"]').disabled = N.k >= MAX - .01; E.querySelector('.tl').textContent = Math.round(N.k * 100) + '%'; E.querySelector('.ph1').classList.toggle('da-phong', Math.abs(N.k - K0) > .01); V.classList.toggle('con-t', N.x < -8); V.classList.toggle('con-p', W1 + N.x > w + 8); const nT = NUT.filter(x => x * N.k + N.x < 0).length, nP = NUT.filter(x => x * N.k + N.x > w).length; E.querySelectorAll('.mt3').forEach(b => { const n = b.dataset.h === '1' ? nT : nP; b.innerHTML = b.dataset.h === '1' ? `<b>←</b><i>${n ? n + ' nơi' : ''}</i><u></u>` : `<u></u><i>${n ? n + ' nơi' : ''}</i><b>→</b>`; }); };
    const phong = (k, X = w / 2, Y = h / 2) => { const c = Math.max(MIN, Math.min(MAX, k)); N.x = X - (X - N.x) * c / N.k; N.y = Y - (Y - N.y) * c / N.k; N.k = c; dat(); }, diem = e => { const r = V.getBoundingClientRect(); return [(e.clientX - r.left) / zz, (e.clientY - r.top) / zz]; };
    V.onwheel = e => { e.preventDefault(); if (!e.ctrlKey && W * N.k > w + 8) { const d = e.deltaX || e.deltaY; N.x -= d; dat(); clearTimeout(hen); hen = setTimeout(() => veTrang(d), 140); return; } phong(N.k * (e.deltaY > 0 ? 1 / 1.15 : 1.15), ...diem(e)); }; E.querySelectorAll('.mt3').forEach(b => { b.onclick = e => { e.stopPropagation(); I.classList.add('truot'); if (o) { const d = b.dataset.h === '1', m = r.P.map(p => -p.x * N.k); N.x = d ? m.filter(x => x > N.x + 8).pop() ?? 0 : m.find(x => x < N.x - 8) ?? N.x - w; } else N.x += b.dataset.h * w * .75; dat(); setTimeout(() => I.classList.remove('truot'), 280); }; }); E.querySelector('.ph1').onclick = e => { const p = e.target.dataset.p; if (p === '0') { N.k = thap() || Math.abs(N.k - MIN) < .01 ? K0 : MIN; N.x = X0; N.y = 0; dat(); } else if (p) phong(N.k * (p === '+' ? 1.35 : 1 / 1.35)); };
    // một ngón hoặc chuột: kéo; hai ngón: phóng. Kéo quá 6 px thì lần nhả đó không tính là bấm
    const P = new Map(); let da = 0, d0 = 0; V.onpointerdown = e => { if (e.button) return; P.set(e.pointerId, diem(e)); da = P.size > 1 ? 1 : 0; d0 = 0; }; V.onpointermove = e => { const c = P.get(e.pointerId); if (!c) return; if (e.pointerType === 'mouse' && !(e.buttons & 1)) { P.delete(e.pointerId); return; } const m = diem(e); if (P.size > 1) { const k = [...P.keys()].find(i => i !== e.pointerId), b = P.get(k), d = Math.hypot(m[0] - b[0], m[1] - b[1]); if (d0) phong(N.k * d / d0, (m[0] + b[0]) / 2, (m[1] + b[1]) / 2); d0 = d; P.set(e.pointerId, m); return; } if (!da && Math.hypot(m[0] - c[0], m[1] - c[1]) < 6) return; if (!da) { da = 1; V.setPointerCapture(e.pointerId); V.classList.add('dk'); } N.x += m[0] - c[0]; N.y += m[1] - c[1]; P.set(e.pointerId, m); dat(); };
    let hen = 0; const veTrang = d => { if (!o || B || Math.abs(N.k - 1) > .01 || r.P.length < 2) return; const i = -N.x / w, k = Math.max(0, Math.min(r.P.length - 1, d > 0 ? Math.ceil(i - .12) : d < 0 ? Math.floor(i + .12) : Math.round(i))); I.classList.add('truot'); N.x = -k * w; dat(); setTimeout(() => I.classList.remove('truot'), 280); }; let xDau = 0; V.addEventListener('pointerdown', () => { xDau = N.x; }); V.onpointerup = V.onpointercancel = e => { if (da && P.size === 1) veTrang(xDau - N.x); P.delete(e.pointerId); d0 = 0; V.classList.remove('dk'); if (da) setTimeout(() => { da = 0; }, 0); }; V.onclickcapture = null; V.addEventListener('click', e => { if (da) { e.stopPropagation(); e.preventDefault(); } }, true); dat(); const c = B && I.querySelector('.on'); if (c) { N.x += Math.min(0, (B.getBoundingClientRect().left - c.getBoundingClientRect().right) / zz - 14); dat(); }
  }
  const chiTiet = q => { const gh = GHIM[M.che].includes(q.t), t = thap(); return `<div class="ct"><div class="ct1"><div class="nen1">${hinh(q.h, Math.min(t ? 74 : gon ? 200 : 150, (t ? 130 : gon ? 330 : 290) / ti(q.h)))}</div><div class="ct2"><h2>${q.t}${q.moi ? ' <q>!</q>' : ''}</h2><p>${q.c}.</p></div></div><div class="viec">${q.viec.map(v => { const g = VIEC(v); return `<button class="v"${g.khoa ? ' disabled' : ''}>${ICT(ICV(v[0]))}${v[0]}<i>${g.gia}</i></button>`; }).join('')}</div>${q.kn ? '' : `<div class="ng1">${q.o.length ? [...q.o].sort((a, b) => !!b.viec - !!a.viec || b.hc - a.hc).slice(0, gon ? (t ? 5 : 7) : 4).map(p => K.the(p, K.CA.indexOf(p))).join('') + (q.o.length > (gon ? 7 : 4) ? `<em>+${q.o.length - (gon ? 7 : 4)}</em>` : '') : '<em>Không có ai ở đây.</em>'}</div>`}<div class="ct3"><button class="ghim${gh ? ' on' : ''}" data-ghim="${q.t}">${ICT('ghim')}${gh ? 'Đã ghim' : 'Ghim'}</button>${q.vao ? `<button class="vao1" data-vao="${q.t}">Vào trong</button>` : ''}</div></div>`; };
  function ve() {
    const viec = t => cuaTab(t).filter(q => q.moi).length, D = cuaTab(tab); let q = L.find(q => q.t === chon); if (gon && !(q && D.some(a => a.t === chon))) { q = D[0]; chon = q.t; }
    const cu = E.querySelector('.kc2'), giu = cu ? cu.scrollTop : 0; E.className = gon ? 'rg' : 'kg'; E.style.display = ''; E.style.backgroundImage = `url(${U()}nen_${M.che === 'thanh' ? 'thanh' : 'thon'}_${tab}.webp)`;
    E.innerHTML = `<img class="canh2" src="${HV()}canh_${tab}.webp" alt=""><div class="kv">${TAB.map(([k, t]) => `<button data-tab1="${k}" class="${k === tab ? 'on' : ''}"><img class="bt" src="${HV()}bt_${k}.webp" alt="">${t}${k !== 'tat' && viec(k) ? `<i>${viec(k)}</i>` : ''}</button>`).join('')}<span class="gat"><button data-gon="0" class="${gon ? '' : 'on'}" title="Khung mặt tiền">▦</button><button data-gon="1" class="${gon ? 'on' : ''}" title="Rút gọn thành danh sách">☰</button></span></div>` + (tab === 'dan' ? (n => `<div class="ghi1">Nền nhà <b>${n.tong - L.filter(q => q.kn).length}/${n.tong}</b> đã có chủ · thuế đất ${n.thue} bạc mỗi tháng</div>`)(NEN[M.che]) : '') + (gon ? `<div class="than1"><div class="kc2">${D.map((p, i) => (!i || D[i - 1].g !== p.g ? `<h4>${p.g}</h4>` : '') + `<button class="dong1${p.t === chon ? ' on' : ''}" data-t="${p.t}">${dauMon(p)}<b>${p.t}</b>${p.moi ? '<q>!</q>' : ''}<s>${dem(p)}</s></button>`).join('')}</div>${chiTiet(q)}</div>` : `<div class="nhin"><div class="canh1"></div></div><div class="luot"><button class="mt3 tr1" data-h="1" aria-label="Xem bên trái"></button><button class="mt3 ph3" data-h="-1" aria-label="Xem bên phải"></button></div><div class="ph1"><button data-p="-" aria-label="Thu nhỏ">−</button><span class="tl"></span><button data-p="+" aria-label="Phóng to">+</button><button data-p="0">Vừa màn</button></div>${q ? `<div class="bang">${chiTiet(q)}<button class="dg3" aria-label="Đóng">✕</button></div>` : ''}`);
    if (gon) { const s = E.querySelector('.kc2'); s.scrollTop = giu; const b = s.querySelector('.on'); if (b) b.scrollIntoView({ block: 'nearest' }); } else veKhung();
  }
  const KHU = window.KHU = (k, e) => { K = k; E = e; gom(); if (!L.some(q => q.t === chon)) chon = null; ve();
    E.onclick = e => { const b = e.target.closest('button'), d = b && b.dataset; if (!b) { if (chon && !gon && !e.target.closest('.bang')) { chon = null; ve(); } return; } if (d.tab1) { tab = d.tab1; if (!gon) chon = null; const c = E.querySelector('.kc2'); if (c) c.scrollTop = 0; return ve(); } if (d.gon) { gon = d.gon === '1'; if (!gon) chon = null; return ve(); } if (d.t) { chon = d.t; return ve(); } if (b.classList.contains('dg3')) return KHU.dong(); if (d.ghim) { const G = GHIM[M.che], i = G.indexOf(d.ghim); i < 0 ? G.push(d.ghim) : G.splice(i, 1); return ve(); } if (d.vao) { GAN[M.che] = [d.vao, ...GAN[M.che].filter(t => t !== d.vao)].slice(0, 5); if (!gon) chon = null; ve(); return K.vao(d.vao); } if (d.p && b.classList.contains('ngm')) K.gapNg(K.CA[d.p]); }; };
  KHU.dong = () => { if (gon || !chon || !M.CUM[M.che]) return false; chon = null; ve(); return true; }; KHU.gat = () => { gon = !gon; if (!gon) chon = null; ve(); }; KHU.dat = (t, g) => { if (TAB.some(a => a[0] === t)) tab = t; gon = !!g; }; KHU.tt = () => `&tab=${tab}${gon ? '&gon=1' : ''}${kieu === 'cu' ? '&kn=cu' : ''}&kx=${kx}`; KHU.KK = KK; KHU.KX = KX; KHU.xep = k => { if (KX[k]) { kx = k; if (E && E.innerHTML) ve(); } return kx; }; KHU.kieu = k => { if (k !== undefined && KK[k]) { kieu = k; if (E && E.innerHTML) ve(); } return kieu; };
})();
