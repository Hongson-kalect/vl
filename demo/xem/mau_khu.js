/* Màn nơi chốn của bản mẫu (the_gioi/190 §4.0 bản 11): mặt tiền nhìn thẳng + món đồ nghề, bốn kiểu sắp xếp để chọn. Hình: xem/mat_tien (tools/anh/t305). Dữ liệu giả.
   A khung to nhỏ theo khu · B một dãy phố kéo ngang · C danh sách + chi tiết · D cả nơi trên một màn */
(function () {
  const M = window.CANH, U = 'xem/mat_tien/', NHOM = ['Mua bán, tiền bạc', 'Rèn, thuốc, đan', 'Luyện võ, đọc sách', 'Ăn ở, nghe tin', 'Quan phủ, thế lực'];
  // tên nơi: hình, món đồ, cao (px ở khổ 1280×800), nhóm việc, một câu
  const T = {}; `Đình làng:dinh:huong:122:4:Nơi dân làng họp và thắp hương
Nhà trưởng thôn:truong:an:128:4:Bảng việc, thuế, chuyện kiện cáo
Y quán:yq:thuoc:116:1:Chữa thương, sắc thuốc
Tiệm rèn:ren:de:134:1:Rèn và sửa binh khí
Quán trọ:tro:ruou:158:3:Ăn, nghỉ, nghe chuyện khách qua đường
Chợ làng:cho:can:92:0:Lương thực, đồ lặt vặt, tin đồn
Võ quán:vq:kiem:104:2:Tập võ, tỉ thí
Nhà dân:tranh:bep:104:3:Vài nhà quen biết nhau
Tiền trang:tien:tien:132:0:Vay, gửi, trả nợ
Ruộng thuốc:ruong:cay:78:1:Hái thuốc thuê
Nhà của bạn:nha:giuong:108:3:Nghỉ, tu hành, cất đồ
Bãi đất trống:trong:moc:62:3:Mua nền dựng nhà
Hoàng thành:cung:ngai:172:4:Không phận sự miễn vào
Tàng thư các:tang:sach:190:2:Sách công pháp, phải có người dẫn
Nha môn:nha_mon:trong_da:138:4:Kiện cáo, treo thưởng
Phủ Triệu gia:trieu:quat:128:4:Thế gia, tuyển môn khách
Phủ Lâm gia:lam:quat:136:4:Dòng dõi học trò
Doanh trại:trai:co:112:4:Lính canh, mộ quân
Đại Dực thương hội:hoi:hom:168:0:Hàng quý, thuê hộ tống
Đấu giá hội:gia:bua:140:0:Mỗi tháng một phiên
Vạn Bảo tiền trang:van_bao:tien:158:0:Gửi bạc, đổi ngân phiếu
Thông Bảo tiền trang:thong_bao:tien:138:0:Cho vay lãi nhẹ hơn
Chợ đông:cho_dong:can:96:0:Lương thực, vải vóc
Chợ tây:cho_tay:can:92:0:Hàng phương xa
Trạm ngựa:ngua:ngua:98:0:Mua ngựa, đi đường dài
Thanh lâu:lau:dan_ty:172:3:Đàn hát, tin tức của nhà giàu
Kim Long tửu lâu:kim_long:ga:160:3:Tiệc lớn, gặp người có máu mặt
Trà quán:tra:tra:112:3:Ngồi nghe chuyện, ít tốn
Sòng bạc:bac:xuc:126:0:Được ăn cả, ngã về không
Vọng Nguyệt trọ:nguyet:giuong:158:3:Phòng tốt, yên tĩnh
Nhà trọ rẻ:re:giuong:108:3:Chỗ ngủ cho người ít bạc
Thần Binh phường:binh:de:146:1:Rèn binh khí phẩm cao
Hồi Xuân y quán:hoi_xuan:thuoc:148:1:Chữa thương nặng
Đan phường:dan:lo:172:1:Luyện đan, bán đan
Bách Thảo đường:thao:cay:126:1:Mua bán dược liệu
Chợ dược:cho_duoc:cay:112:1:Dược liệu tươi, giá lên xuống
Lò rèn họ Tôn:ton:de:120:1:Rèn rẻ, sửa đồ nhanh
Vườn dược quan:vuon:cay:90:1:Hái thuốc thuê cho quan
Kiếm Các:kiem_cac:kiem:228:2:Luyện kiếm, thử kiếm
Thiết Quyền võ quán:thiet_quyen:cong:126:2:Tập quyền, tỉ thí
Chùa Vân Cư:chua:huong:142:2:Tĩnh tâm, chữa nội thương
Trấn Viễn tiêu cục:tieu:co:116:2:Nhận hộ tống, tuyển tiêu sư
Ngõ dân:ngo:bep:108:3:Người làm thuê, thợ nhỏ
Xóm bến:ben:ca:112:3:Dân chài, khách đò
Hắc thị:hac:mat_na:118:0:Đồ không rõ gốc gác
Ruộng ngoại thành:ruong2:cuoc:80:3:Làm thuê mùa vụ`.split('\n').forEach(l => { const a = l.split(':'); T[a[0]] = { h: a[1], d: a[2], cao: +a[3], n: +a[4], c: a[5] }; });
  const tra = t => { const a = T[t]; if (M.che !== 'thanh') return a; return t === 'Nhà của bạn' ? { ...a, h: 'nha2', cao: 130 } : t === 'Bãi đất trống' ? { ...a, h: 'trong2', cao: 56 } : a; };
  const KIEU = window.KHU_KIEU = { a: 'Khung theo khu', b: 'Dãy phố', c: 'Danh sách', d: 'Cả nơi một màn' };
  const ti = h => window.MT[h][0] / window.MT[h][1], hinh = (a, cao) => `<img class="mt" src="${U + a.h}.webp" alt="" style="height:${Math.round(cao)}px;width:${Math.round(cao * ti(a.h))}px" draggable="false">`, mon = a => `<img class="do" src="${U}d_${a.d}.webp" alt="" draggable="false">`;
  let chon = null, theo = 0, cuon = 0;
  window.KHU = function (K, E) {   // K: ngữ cảnh từ mau_menu (người, vào nơi, đổi khu)
    const C = M.CUM[M.che].man, thanh = M.che === 'thanh', kieu = M.kieu, thap = innerHeight < 500, W = innerWidth / K.z, H = innerHeight / K.z;
    const L = C.flatMap((m, i) => m.ds.map(d => { const o = K.CA.filter(p => p.nha === d[0] && !p.ngoai); return { i, t: d[0], a: tra(d[0]), o, moi: !!d[2] || o.some(p => p.viec) }; }));
    const dau = q => q.moi ? '<q title="Có việc">!</q>' : '', ten = q => `<span class="ten">${mon(q.a)}<span><b>${q.t}${dau(q)}</b><s>${q.o.length ? q.o.length + ' người' : 'vắng'}</s></span></span>`;
    const the = (q, cao, rong) => `<button class="noi1${q.a.cao < 70 ? ' lun' : ''}" data-t="${q.t}" title="${q.a.c}" ${rong ? `style="width:${Math.round(rong)}px"` : ''}><span class="nen1">${hinh(q.a, cao)}</span>${ten(q)}</button>`;
    const viecKhu = i => K.CA.filter(p => p.man === i && p.viec).length + C[i].ds.filter(d => d[2]).length, tab = on => thanh ? `<div class="kv">${kieu === 'a' ? '<button data-o="">◂ Toàn thành</button>' : ''}${C.map((m, i) => `<button data-o="${i}" class="${i === on ? 'on' : ''}">${m.ten}${viecKhu(i) ? `<i>${viecKhu(i)}</i>` : ''}</button>`).join('')}</div>` : '';
    E.className = 'k' + kieu + (thanh ? ' co_khu' : ''); E.style.display = kieu === 'a' && M.o == null ? 'none' : ''; if (E.style.display) return;
    const bam = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.o != null) { const o = b.dataset.o === '' ? null : +b.dataset.o; return kieu === 'b' && o != null ? toi(o) : K.dung(M.che, o); } if (b.dataset.t) { const q = L.find(q => q.t === b.dataset.t); if (kieu === 'c' && !b.dataset.vao) { chon = q.t; return veC(); } if (kieu === 'b') K.sang(q.i); return K.vao(q.t); } if (b.dataset.p) return K.gapNg(K.CA[b.dataset.p]); if (b.dataset.theo) { theo = +b.dataset.theo; veC(); } };
    E.onclick = bam; let toi = () => {}; E.onwheel = null;

    if (kieu === 'a') {   // xếp 1–3 hàng, chọn cách cho hình to nhất mà vẫn vừa màn; khung to nhỏ và cao thấp khác nhau
      E.innerHTML = tab(M.o) + '<div class="ka1"></div>'; const V = E.lastChild, D = L.filter(q => q.i === M.o), w = V.clientWidth, h = V.clientHeight, NH = thap ? 34 : 50, G = thap ? 8 : 22, MIN = thap ? 92 : 128, rong = (q, s) => Math.max(MIN, q.a.cao * s * ti(q.a.h));
      const vua = (R, s) => R.every(r => r.reduce((t, q) => t + rong(q, s) + G, 0) <= w) && R.reduce((t, r) => t + Math.max(...r.map(q => q.a.cao)) * s + NH + (thap ? 2 : 16), 0) <= h; let tot = [0, [D]];
      const thu = R => { let a = .2, b = 1.45; if (!vua(R, a)) return; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; vua(R, m) ? a = m : b = m; } const dem = R.map(r => r.length), d = a * (1 - .5 * (Math.max(...dem) - Math.min(...dem)) / D.length); if (d > (tot[2] || 0) + .02) tot = [a, R, d]; }; thu([D]); for (let i = 1; i < D.length; i++) { thu([D.slice(0, i), D.slice(i)]); for (let j = i + 1; j < D.length; j++) thu([D.slice(0, i), D.slice(i, j), D.slice(j)]); }
      const s = tot[0] || .3; V.innerHTML = tot[1].map((r, k) => `<div class="hang">${r.map((q, i) => the(q, q.a.cao * s, rong(q, s)).replace('class="noi1', `class="noi1 l${k < tot[1].length - 1 ? i % 3 : 0}`)).join('')}</div>`).join(''); return;
    }
    if (kieu === 'b') {   // một phố dài, mọi nhà đứng chung một vạch đất; nhãn khu dính theo, kéo hoặc lăn chuột để đi
      const cao = (thap ? H * .42 : Math.min(300, H * .4)) / 172; E.innerHTML = tab(M.o || 0) + `<div class="kb1"><div class="pho1">${C.map((m, i) => `<section data-i="${i}">${thanh ? `<h4>${m.ten}</h4>` : ''}<div class="hang">${L.filter(q => q.i === i).map(q => the(q, Math.min(q.a.cao, 190) * cao)).join('')}</div></section>`).join('')}</div></div>`;
      const V = E.lastChild, S = [...V.querySelectorAll('section')], dat = i => { if (i === M.o) return; K.sang(i); E.querySelectorAll('.kv button').forEach(b => b.classList.toggle('on', +b.dataset.o === i)); }; toi = i => { V.scrollLeft = S[i].offsetLeft - 20; dat(i); }; if (M.o) toi(M.o); else V.scrollLeft = cuon;
      V.onscroll = () => { cuon = V.scrollLeft; if (!thanh) return; const x = V.scrollLeft + V.clientWidth * .3, i = Math.max(0, S.findLastIndex(s => s.offsetLeft <= x)); dat(i); };
      V.onwheel = e => { V.scrollLeft += e.deltaY || e.deltaX; e.preventDefault(); }; let k = null, da = 0; V.onpointerdown = e => { if (e.pointerType === 'mouse') { k = [e.clientX, V.scrollLeft]; da = 0; } }; V.onpointermove = e => { if (!k) return; if (!(e.buttons & 1)) { k = null; return; } const d = (e.clientX - k[0]) / K.z; if (Math.abs(d) > 5) da = 1; V.scrollLeft = k[1] - d; }; V.onpointerup = () => { k = null; }; V.addEventListener('click', e => { if (da) { e.stopPropagation(); da = 0; } }, true); return;
    }
    if (kieu === 'd') {   // mọi nơi cùng lúc, gom theo khu (thành) hoặc theo nhóm việc (thôn); một lần bấm là vào
      const N = thanh ? C.map((m, i) => [m.ten, L.filter(q => q.i === i)]) : NHOM.map((t, i) => [t, L.filter(q => q.a.n === i)]).filter(g => g[1].length); E.innerHTML = `<div class="kd1">${N.map(([t, D]) => `<section><h4>${t}<s>${D.reduce((a, q) => a + q.o.length, 0)} người</s></h4><div class="hang">${D.map(q => { const c = Math.min(thanh ? 66 : 92, q.a.cao * (thanh ? .5 : .66)), r = thanh ? 104 : 150; return the(q, Math.min(c, r / ti(q.a.h))); }).join('')}</div></section>`).join('')}</div>`; return;
    }
    // C: bên trái mọi nơi (theo khu hoặc theo việc cần làm), bên phải nơi đang chọn: hình, việc làm được ngay, người ở đó
    function veC() {
      const o = E.querySelector('.kc2'), giu = o ? o.scrollTop : 0, N = theo || !thanh ? NHOM.map((t, i) => [t, L.filter(q => q.a.n === i)]).filter(g => g[1].length) : C.map((m, i) => [m.ten, L.filter(q => q.i === i)]), q = L.find(q => q.t === chon) || L[0]; chon = q.t;
      E.innerHTML = `<div class="kc1">${thanh ? `<div class="tab2"><button data-theo="0" class="${theo ? '' : 'on'}">Theo khu</button><button data-theo="1" class="${theo ? 'on' : ''}">Theo việc</button></div>` : ''}<div class="kc2">${N.map(([t, D]) => `<h4>${t}</h4>${D.map(p => `<button class="dong1${p === q ? ' on' : ''}" data-t="${p.t}">${mon(p.a)}<b>${p.t}</b>${p.moi ? '<q>!</q>' : ''}<s>${p.o.length || ''}</s></button>`).join('')}`).join('')}</div></div>
<div class="kc3"><div class="tren"><div class="nen1">${hinh(q.a, Math.min(thap ? 96 : 230, (thap ? 170 : 380) / ti(q.a.h)))}</div><div class="chu"><h2>${q.t}</h2><p>${thanh ? C[q.i].ten + '. ' : ''}${q.a.c}.</p><div class="viec">${K.viec(q.t).map(v => `<button class="v"${v[2] ? ' disabled' : ''}>${v[0]}<i>${v[1]}</i></button>`).join('')}</div></div></div><div class="duoi1"><div class="ng1">${q.o.length ? [...q.o].sort((a, b) => !!b.viec - !!a.viec || b.hc - a.hc).slice(0, thap ? 5 : 7).map(p => K.the(p, K.CA.indexOf(p))).join('') : '<em>Không có ai ở đây.</em>'}</div><button class="vao1" data-vao="1" data-t="${q.t}">Vào trong</button></div></div>`; E.querySelector('.kc2').scrollTop = giu; const b = E.querySelector('.dong1.on'); if (!o && b) b.scrollIntoView({ block: 'nearest' });
    }
    veC();
  };
})();
