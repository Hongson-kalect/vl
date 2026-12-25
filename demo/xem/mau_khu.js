/* Màn nơi chốn của bản mẫu (the_gioi/190 §4.0 bản 12): năm tab theo chức năng, mỗi tab kéo và phóng to nhỏ được; nút gạt sang dạng rút gọn (danh sách + chi tiết).
   Hình mặt tiền: xem/mat_tien (tools/anh/t305). Dữ liệu giả, không nối luật game. */
(function () {
  const M = window.CANH, U = 'xem/mat_tien/', TAB = [['tat', 'Lối tắt'], ['pho', 'Khu phố'], ['quan', 'Quan phủ & thế lực'], ['dan', 'Nhà dân'], ['dat', 'Đất đai']];
  // nhóm trong tab; nơi nào không ghi ở đây thì thuộc «Mua bán»
  const NHOM = {}; Object.entries({ 'pho|Mua bán': 'Chợ làng,Tiền trang,Đại Dực thương hội,Đấu giá hội,Vạn Bảo tiền trang,Thông Bảo tiền trang,Chợ đông,Chợ tây,Trạm ngựa,Hắc thị', 'pho|Rèn, thuốc': 'Tiệm rèn,Y quán,Thần Binh phường,Hồi Xuân y quán,Đan phường,Bách Thảo đường,Chợ dược,Lò rèn họ Tôn', 'pho|Ăn ở, nghe chuyện': 'Quán trọ,Thanh lâu,Kim Long tửu lâu,Trà quán,Sòng bạc,Vọng Nguyệt trọ,Nhà trọ rẻ', 'pho|Luyện võ, tĩnh tâm': 'Võ quán,Kiếm Các,Thiết Quyền võ quán,Chùa Vân Cư', 'quan|Quan phủ, việc chung': 'Đình làng,Nhà trưởng thôn,Hoàng thành,Tàng thư các,Nha môn,Doanh trại', 'quan|Thế lực': 'Phủ Triệu gia,Phủ Lâm gia,Trấn Viễn tiêu cục', 'dan|Nhà bạn': 'Nhà của bạn', 'dat|': 'Ruộng thuốc,Bãi đất trống,Vườn dược quan,Ruộng ngoại thành' }).forEach(([k, v]) => v.split(',').forEach(t => { NHOM[t] = k.split('|'); }));
  // đất đai: lô thật trên lưới 14 × 7 ô: tên, x, y, rộng, sâu, kiểu, ghi dưới tên, việc
  const DAT = { pho: ['Ruộng thuốc:0:0:4:3:thuoc:của làng', 'Ruộng họ Lương:4:0:4:3:lua:Lương Thế', 'Bãi hái phía đông:8:0:3:3:hai:ai cũng vào được', 'Mỏ khoáng nhỏ:11:0:3:3:mo:của làng', 'Lô trống số 1:0:4:2:2:trong:60 bạc', 'Lô trống số 2:2:4:2:2:trong:60 bạc', 'Ruộng họ Tôn:4:4:3:3:lua:Tôn Khang', 'Lô trống số 3:7:4:3:2:trong:90 bạc', 'Nghĩa địa:11:4:3:3:nghia:của làng'], thanh: ['Ruộng ngoại thành:0:0:5:3:lua:của quan', 'Vườn dược quan:5:0:4:3:thuoc:của quan', 'Bãi hái ven sông:9:0:3:3:hai:ai cũng vào được', 'Lô trống Phường Dân:0:4:2:2:trong:180 bạc', 'Lô trống Phường Chợ:2:4:2:2:trong:420 bạc', 'Lô lớn Bách Nghệ:4:4:3:3:trong:650 bạc', 'Mỏ đá ngoại thành:8:4:3:3:mo:Thần Binh phường', 'Nghĩa trang:12:0:2:3:nghia:của quan'] };
  const KD = { thuoc: ['ruong', 'cay', 'Trồng dược liệu', [['Hái thuốc thuê', '+25 bạc'], ['Mua dược', ''], ['Hái trộm', 'dễ bị bắt']]], lua: ['ruong2', 'cuoc', 'Trồng lúa', [['Làm thuê mùa vụ', '+15 bạc'], ['Hỏi mua ruộng', '']]], hai: ['hai', 'cay', 'Dược liệu mọc hoang', [['Hái lượm', '1 giờ tinh lực']]], mo: ['mo', 'de', 'Quặng lộ thiên', [['Đào thuê', '+30 bạc'], ['Mua quặng', '']]], nghia: ['nghia', 'huong', 'Mồ mả người đã khuất', [['Thắp hương', ''], ['Canh đêm thuê', '+20 bạc']]], trong: ['trong', 'moc', 'Dựng được nhà hoặc xưởng', [['Mua lô này', ''], ['Xem dựng được gì', '']]] };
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
  const ti = h => window.MT[h][0] / window.MT[h][1], hinh = (h, cao) => `<img class="mt" src="${U + h}.webp" alt="" style="height:${Math.round(cao)}px;width:${Math.round(cao * ti(h))}px" draggable="false">`;
  const mm = p => `<i class="mm${p.ngoai || p.nha !== p.nr ? ' vang' : ''}" style="background-image:url(xem/cd/${p.cd}.webp)"></i>`, dauMon = q => q.nha ? `<span class="mms">${q.o.slice(0, 3).map(mm).join('')}</span>` : `<img class="do" src="${U}d_${q.d}.webp" alt="" draggable="false">`;
  let tab = 'tat', gon = false, chon = null, K = null, E = null, L = []; const NHIN = {}, GHIM = { pho: ['Tiệm rèn'], thanh: ['Đan phường', 'Chợ dược'] }, GAN = { pho: ['Quán trọ', 'Chợ làng', 'Y quán'], thanh: ['Trà quán', 'Chợ đông', 'Kiếm Các'] };
  const thap = () => innerHeight < 500, dem = q => q.dat ? q.phu : q.nha ? (n => n ? n + ' ở nhà' : 'đi vắng')(q.o.filter(p => p.nha === p.nr && !p.ngoai).length) : q.o.length ? q.o.length + ' người' : 'vắng';

  function gom() {   // mọi nơi của nút này, chung một dạng cho cả khung lẫn danh sách
    const thanh = M.che === 'thanh', C = M.CUM[M.che].man, D = DAT[M.che]; L = [];
    C.forEach((m, i) => m.ds.forEach(([t, , moi]) => { const [tb, g] = NHOM[t] || ['pho', 'Mua bán'], a = T[t]; if (tb === 'dat') return; const o = K.CA.filter(p => p.nha === t && !p.ngoai), nb = t === 'Nhà của bạn'; L.push({ t, tab: tb, g, h: nb && thanh ? 'nha2' : a.h, cao: nb && thanh ? 130 : a.cao, d: a.d, c: (thanh ? m.ten + '. ' : '') + a.c, o, moi: !!moi || o.some(p => p.viec), viec: K.viec(t), vao: 1 }); }));
    K.GIA.forEach((n, i) => { const q = n.o.some(p => !p.la), h = thanh ? ['dan4', 'dan2', 'dan5', 'dan4', 'dan3'][i * 7 % 5] : ['dan1', 'dan2', 'dan3', 'tranh', 'dan1'][i * 3 % 5]; L.push({ t: n.t, tab: 'dan', g: q ? 'Người quen' : 'Người lạ', q, h, cao: h === 'dan4' ? 118 : h === 'dan3' ? 84 : 94, nha: 1, o: n.o, c: `${n.o.length} người ở. ` + (q ? 'Có người quen biết bạn' : 'Bạn chưa quen ai trong nhà'), moi: n.o.some(p => p.viec && p.nha === p.nr), viec: [['Ghé thăm', ''], ['Xin ở nhờ', q ? '' : 'chưa đủ thân', q ? 0 : 1], ['Rình trộm', 'mất danh tiếng nếu lộ']], hc: Math.max(...n.o.map(p => p.hc)) }); });
    D.forEach(s => { const [t, X, Y, w, s2, k, phu] = s.split(':'), a = KD[k]; L.push({ t, tab: 'dat', g: k === 'trong' ? 'Lô trống' : 'Đang có chủ và đất chung', lo: [+X, +Y, +w, +s2], k, dat: 1, h: a[0], d: a[1], cao: 74, phu, o: [], c: `${a[2]}. Rộng ${w} × ${s2} ô, ${k === 'trong' ? 'giá ' : ''}${phu}`, viec: a[3].map((v, i) => k === 'trong' && !i ? [v[0], phu] : v) }); });
  }
  function cuaTab(t) {   // các mục của một tab, đã xếp nhóm
    if (t === 'dan') return [...L.filter(q => q.tab === t && !q.nha), ...L.filter(q => q.nha).sort((a, b) => b.q - a.q || !!b.moi - !!a.moi || b.hc - a.hc)];
    if (t === 'dat') return L.filter(q => q.dat).sort((a, b) => (a.k === 'trong') - (b.k === 'trong'));
    if (t !== 'tat') { const G = [...new Set(Object.values(NHOM).filter(a => a[0] === t).map(a => a[1]))]; return G.flatMap(g => L.filter(q => q.tab === t && q.g === g)); }
    const da = new Set(), R = [], them = (g, ds) => ds.forEach(q => { if (q && !da.has(q.t)) { da.add(q.t); R.push({ ...q, g }); } }), tim = t => L.find(q => q.t === t); them('Có việc', L.filter(q => q.moi)); them('Nhà bạn', [tim('Nhà của bạn')]); them('Đã ghim', GHIM[M.che].map(tim)); them('Vừa ghé', GAN[M.che].map(tim)); return R;
  }
  const the = (q, s, dau) => `<button class="noi1${q.t === chon ? ' on' : ''}" data-t="${q.t}" style="width:${Math.round(rong(q, s))}px">${dau ? `<span class="nhom1">${q.g}</span>` : ''}<span class="nen1">${hinh(q.h, q.cao * s)}</span><span class="ten${q.nha ? ' tn' : ''}">${q.nha ? '' : dauMon(q)}${q.moi ? '<q title="Có việc">!</q>' : ''}<span><b>${q.t}</b><s>${q.nha ? dauMon(q) : ''}${dem(q)}</s></span></span><em class="gan">${[...(q.nha ? [] : [dem(q)]), ...q.viec.filter(v => !v[2]).slice(0, q.nha ? 2 : 1).map(v => v[0])].join(' · ')}</em></button>`;
  const rong = (q, s) => Math.max(thap() ? (q.nha ? 118 : 88) : q.nha ? 142 : 122, q.cao * s * ti(q.h));

  // xếp thành hàng: tìm cỡ hình lớn nhất mà vẫn vừa màn, rồi chia đều các hàng; nhỏ quá mức đọc được thì giữ cỡ đó và để kéo
  function xep(D, w, h) {
    const G = thap() ? 8 : 20, NH = (thap() ? 36 : D.some(q => q.nha) ? 54 : 48) + (thap() ? 17 : 26), GN = thap() ? 14 : 30, hang = (s, W) => { const R = [[]]; let x = 0; for (const q of D) { const r = R[R.length - 1], d = r.length ? (r[r.length - 1].g === q.g ? G : G + GN) : 0, a = rong(q, s); if (r.length && x + d + a > W) { R.push([q]); x = a; } else { r.push(q); x += d + a; } } return R; }, cao = (R, s) => R.reduce((t, r) => t + Math.max(...r.map(q => q.cao)) * s + NH + 6, 0);
    const vua = s => { const R = hang(s, w); return Math.max(...D.map(q => rong(q, s))) <= w && cao(R, s) <= h; }; let a = thap() ? .4 : .56, b = 1.45; if (vua(a)) for (let i = 0; i < 14; i++) { const m = (a + b) / 2; vua(m) ? a = m : b = m; }
    const n = hang(a, w).length; let p = w * .3, q = w; for (let i = 0; i < 12; i++) { const m = (p + q) / 2; hang(a, m).length <= n ? q = m : p = m; } const R = hang(a, q); return { R, s: a, h: Math.max(h, cao(R, a)) };
  }
  function veKhung() {
    const V = E.querySelector('.nhin'), I = V.firstChild, w = V.clientWidth, h = V.clientHeight, D = cuaTab(tab); let H = h;
    if (tab === 'dat') { const o = Math.min(w / 14, h / 7), x0 = (w - o * 14) / 2, y0 = (h - o * 7) / 2; I.innerHTML = `<div class="duong1" style="left:${x0 - o}px;width:${o * 16}px;top:${y0 + o * 3 + 3}px;height:${o - 6}px"><span>đường chính</span></div>` + D.map(q => { const [X, Y, r, s] = q.lo, c = Math.min(s * o * .5, r * o * .82 / ti(q.h)); return `<button class="lo1 l_${q.k}${q.t === chon ? ' on' : ''}" data-t="${q.t}" style="left:${x0 + X * o + 2}px;top:${y0 + Y * o + 2}px;width:${r * o - 4}px;height:${s * o - 4}px">${q.k === 'trong' ? '' : hinh(q.h, c)}<b>${q.t}</b><s>${q.phu}</s><em class="gan">${r} × ${s} ô · ${q.viec[0][0]}</em></button>`; }).join(''); }
    else { const r = xep(D, w, h - 4); H = r.h; let g = null; I.innerHTML = r.R.map(a => { let c = null; return `<div class="hang">${a.map(q => { const d = q.g !== c; c = q.g; return the(q, r.s, d).replace('noi1', d && a[0] !== q ? 'noi1 dn' : 'noi1'); }).join('')}</div>`; }).join(''); }
    I.style.width = w + 'px'; I.style.height = H + 'px'; I.className = 'canh1' + (tab === 'dat' ? ' ke' : '');
    const kh = M.che + tab, MIN = Math.min(1, h / H), K0 = tab === 'dan' ? 1 : Math.max(MIN, thap() ? .78 : .7), N = NHIN[kh] = NHIN[kh] || { x: 0, y: 0, k: K0 }, MAX = 2.6; let lx = 0;   // lx: né sang trái khi bảng chi tiết che nơi đang chọn
    const dat = () => { N.k = Math.max(MIN, Math.min(MAX, N.k)); const W1 = w * N.k, H1 = H * N.k; N.x = W1 <= w ? (w - W1) / 2 : Math.max(w - W1, Math.min(0, N.x)); N.y = H1 <= h ? (h - H1) / 2 : Math.max(h - H1, Math.min(0, N.y)); I.style.transform = `translate(${N.x + lx}px,${N.y}px) scale(${N.k})`; I.classList.toggle('gan1', N.k >= 1.45); E.querySelector('[data-p="-"]').disabled = N.k <= MIN + .01; E.querySelector('[data-p="+"]').disabled = N.k >= MAX - .01; E.querySelector('.tl').textContent = Math.round(N.k * 100) + '%'; };
    const phong = (k, X = w / 2, Y = h / 2) => { const c = Math.max(MIN, Math.min(MAX, k)); N.x = X - (X - N.x) * c / N.k; N.y = Y - (Y - N.y) * c / N.k; N.k = c; dat(); }, diem = e => { const r = V.getBoundingClientRect(); return [(e.clientX - r.left) / K.z - lx, (e.clientY - r.top) / K.z]; };
    V.onwheel = e => { e.preventDefault(); phong(N.k * (e.deltaY > 0 ? 1 / 1.15 : 1.15), ...diem(e)); }; E.querySelector('.ph1').onclick = e => { const p = e.target.dataset.p; if (p === '0') { N.k = K0; N.x = N.y = 0; dat(); } else if (p) phong(N.k * (p === '+' ? 1.35 : 1 / 1.35)); };
    // một ngón hoặc chuột: kéo; hai ngón: phóng. Kéo quá 6 px thì lần nhả đó không tính là bấm
    const P = new Map(); let da = 0, d0 = 0; V.onpointerdown = e => { if (e.button) return; P.set(e.pointerId, diem(e)); da = P.size > 1 ? 1 : 0; d0 = 0; }; V.onpointermove = e => { const c = P.get(e.pointerId); if (!c) return; if (e.pointerType === 'mouse' && !(e.buttons & 1)) { P.delete(e.pointerId); return; } const m = diem(e); if (P.size > 1) { const k = [...P.keys()].find(i => i !== e.pointerId), b = P.get(k), d = Math.hypot(m[0] - b[0], m[1] - b[1]); if (d0) phong(N.k * d / d0, (m[0] + b[0]) / 2, (m[1] + b[1]) / 2); d0 = d; P.set(e.pointerId, m); return; } if (!da && Math.hypot(m[0] - c[0], m[1] - c[1]) < 6) return; if (!da) { da = 1; V.setPointerCapture(e.pointerId); V.classList.add('dk'); } N.x += m[0] - c[0]; N.y += m[1] - c[1]; P.set(e.pointerId, m); dat(); };
    V.onpointerup = V.onpointercancel = e => { P.delete(e.pointerId); d0 = 0; V.classList.remove('dk'); if (da) setTimeout(() => { da = 0; }, 0); }; V.onclickcapture = null; V.addEventListener('click', e => { if (da) { e.stopPropagation(); e.preventDefault(); } }, true); dat(); const B = E.querySelector('.bang'), c = B && I.querySelector('.on'); if (c) { const a = c.getBoundingClientRect(), b = B.getBoundingClientRect(); lx = Math.min(0, (b.left - a.right) / K.z - 14); dat(); }
  }
  const chiTiet = q => { const gh = GHIM[M.che].includes(q.t), t = thap(); return `<div class="ct"><div class="ct1"><div class="nen1">${hinh(q.h, Math.min(t ? 74 : gon ? 200 : 150, (t ? 130 : gon ? 330 : 290) / ti(q.h)))}</div><div class="ct2"><h2>${q.t}${q.moi ? ' <q>!</q>' : ''}</h2><p>${q.c}.</p></div></div><div class="viec">${q.viec.map(v => `<button class="v"${v[2] ? ' disabled' : ''}>${v[0]}<i>${v[1]}</i></button>`).join('')}</div>${q.dat ? '' : `<div class="ng1">${q.o.length ? [...q.o].sort((a, b) => !!b.viec - !!a.viec || b.hc - a.hc).slice(0, gon ? (t ? 5 : 7) : 4).map(p => K.the(p, K.CA.indexOf(p))).join('') + (q.o.length > (gon ? 7 : 4) ? `<em>+${q.o.length - (gon ? 7 : 4)}</em>` : '') : '<em>Không có ai ở đây.</em>'}</div>`}<div class="ct3"><button class="ghim${gh ? ' on' : ''}" data-ghim="${q.t}">${gh ? '★ Đã ghim' : '☆ Ghim'}</button>${q.vao ? `<button class="vao1" data-vao="${q.t}">Vào trong</button>` : ''}</div></div>`; };
  function ve() {
    const viec = t => cuaTab(t).filter(q => q.moi).length, D = cuaTab(tab); let q = L.find(q => q.t === chon); if (gon && !(q && D.some(a => a.t === chon))) { q = D[0]; chon = q.t; }
    const cu = E.querySelector('.kc2'), giu = cu ? cu.scrollTop : 0; E.className = gon ? 'rg' : 'kg'; E.style.display = '';
    E.innerHTML = `<div class="kv">${TAB.map(([k, t]) => `<button data-tab1="${k}" class="${k === tab ? 'on' : ''}">${t}${viec(k) ? `<i>${viec(k)}</i>` : ''}</button>`).join('')}<span class="gat"><button data-gon="0" class="${gon ? '' : 'on'}" title="Khung mặt tiền">▦</button><button data-gon="1" class="${gon ? 'on' : ''}" title="Rút gọn thành danh sách">☰</button></span></div>` + (gon ? `<div class="than1"><div class="kc2">${D.map((p, i) => (!i || D[i - 1].g !== p.g ? `<h4>${p.g}</h4>` : '') + `<button class="dong1${p.t === chon ? ' on' : ''}" data-t="${p.t}">${dauMon(p)}<b>${p.t}</b>${p.moi ? '<q>!</q>' : ''}<s>${dem(p)}</s></button>`).join('')}</div>${chiTiet(q)}</div>` : `<div class="nhin"><div class="canh1"></div></div><div class="ph1"><button data-p="-" aria-label="Thu nhỏ">−</button><span class="tl"></span><button data-p="+" aria-label="Phóng to">+</button><button data-p="0">Vừa màn</button></div>${q ? `<div class="bang">${chiTiet(q)}<button class="dg3" aria-label="Đóng">✕</button></div>` : ''}`);
    if (gon) { const s = E.querySelector('.kc2'); s.scrollTop = giu; const b = s.querySelector('.on'); if (b) b.scrollIntoView({ block: 'nearest' }); } else veKhung();
  }
  const KHU = window.KHU = (k, e) => { K = k; E = e; gom(); if (!L.some(q => q.t === chon)) chon = null; ve();
    E.onclick = e => { const b = e.target.closest('button'), d = b && b.dataset; if (!b) { if (chon && !gon && !e.target.closest('.bang')) { chon = null; ve(); } return; } if (d.tab1) { tab = d.tab1; if (!gon) chon = null; const c = E.querySelector('.kc2'); if (c) c.scrollTop = 0; return ve(); } if (d.gon) { gon = d.gon === '1'; if (!gon) chon = null; return ve(); } if (d.t) { chon = d.t; return ve(); } if (b.classList.contains('dg3')) return KHU.dong(); if (d.ghim) { const G = GHIM[M.che], i = G.indexOf(d.ghim); i < 0 ? G.push(d.ghim) : G.splice(i, 1); return ve(); } if (d.vao) { GAN[M.che] = [d.vao, ...GAN[M.che].filter(t => t !== d.vao)].slice(0, 5); if (!gon) chon = null; ve(); return K.vao(d.vao); } if (d.p && b.classList.contains('ngm')) K.gapNg(K.CA[d.p]); }; };
  KHU.dong = () => { if (gon || !chon || !M.CUM[M.che]) return false; chon = null; ve(); return true; }; KHU.gat = () => { gon = !gon; if (!gon) chon = null; ve(); }; KHU.dat = (t, g) => { if (TAB.some(a => a[0] === t)) tab = t; gon = !!g; }; KHU.tt = () => `&tab=${tab}${gon ? '&gon=1' : ''}`;
})();
