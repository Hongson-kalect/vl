/* Phố theo mẫu giao diện mới (the_gioi/190 §4.0a8…a21; mẫu demo/xem/mau_khu.js). `?gd=cu` hoặc `?pho=cu` về phố cũ.
   Ý đồ: mở ra là thấy ở đây có nơi nào, làm được gì, có ai; không phải dò từng nhà. Đi lại trong một nút không tốn tinh lực nên chia theo CHỨC NĂNG, không theo phường.
   Năm tab: Lối tắt · Khu phố · Quan phủ & thế lực · Nhà võ giả · Ngoại vi. Nơi lớn ở giữa, ra rìa nhỏ và nhiều hơn, chia trang, trang đầu quan trọng nhất.
   Bấm một nơi mở bảng: việc (bấm là tới đó rồi làm), người ở đó, ghim, vào trong. File này chỉ VẼ; luật, việc, đường đi dùng nguyên ddDi / UI.canh. */
(function () {
  'use strict';
  const U = window.UI;
  if (!U || !U.canh || /[?&](gd|pho)=cu/.test(location.search)) return;
  const esc = U.esc || (s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'));
  const HINH = 'xem/truyen/', TAB = [['tat', 'Lối tắt'], ['pho', 'Khu phố'], ['quan', 'Quan phủ & thế lực'], ['dan', 'Nhà võ giả'], ['dat', 'Ngoại vi']];
  const QUEN = 20, THU = 50;                                   // viền số người, như gd.js (số tạm)
  const han = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

  // cỡ hình (rộng, cao) do t308 / t316 ghi trong xem/truyen/tt.js; tên window.TT của game đã dùng nên đọc thành biến riêng
  let CO = null;
  fetch(HINH + 'tt.js').then(r => r.text()).then(t => { CO = JSON.parse(t.slice(t.indexOf('window.TT = ') + 12).trim().replace(/;$/, '')); if (window.GDPHO) GDPHO.ve(); });

  // ---------- tab của một nơi ----------
  const PHO = /^(quan_tro|phuong_thi|tiem_ren|lo_ren_nha|y_quan|y_duong|cong_phap_cac|tang_kinh|cho_den|tran_bao|hac_thi|mieu|noi_tu|vo_quan|bai_dat|bai_tap|dau_truong|vo_duong|dien_vo|xuong|dt:(tien_trang|dau_gia|vo_duong|lo_|xuong|kiem|luan|c2_C2-0\d_(duoc|dan)|la_han|dat_ma|quay))/;
  const DAT = /^(bai_ngoai|vung_|o_thu|nghia|di_tich|hau_son|diem_thu|bc_|ruong|tran_truyen|cua_vao|dt:(dia_dao|hang|luong_son|thap|bai_chien|huyet|loi_thoat))/;
  const tabCua = d => /^nha_(rieng|dan)/.test(d.id) ? 'dan' : DAT.test(d.id) ? 'dat' : PHO.test(d.id) ? 'pho' : /^(dv|tu|ct)$/.test(d.nhom) ? 'pho' : /^(hd|dc)$/.test(d.nhom) ? 'dat' : 'quan';

  // ---------- hình của một nơi ----------
  const THEO_TEN = [[/tiền trang/i, 'van_bao'], [/y quán/i, 'yq'], [/thương hội/i, 'hoi'], [/đấu giá/i, 'gia'], [/đấu trường|lôi đài|diễn võ|luận kiếm/i, 'loi_dai'], [/kiếm trủng/i, 'kiem_trung'], [/kiếm/i, 'kiem_cac'], [/quyền/i, 'thiet_quyen'],
    [/nha lao|chiếu ngục|nhà lao/i, 'nguc'], [/hoàng cung/i, 'cung'], [/nha môn|huyện nha|phủ nha|nội các/i, 'nha_mon'], [/tàng|công pháp/i, 'tang'], [/dược|đan phường|đan phòng/i, 'dan'], [/lò|đúc/i, 'lo_duc'], [/mỏ|khoáng|quặng/i, 'mo'],
    [/chùa|viện ts|đạt ma|la hán|phương trượng|bát nhã/i, 'chua'], [/đạo quán|chân nhân/i, 'mieu'], [/tháp/i, 'thap'], [/tiêu cục/i, 'tieu'], [/phủ|vương|hào tộc|trang viện/i, 'trieu'], [/sơn môn/i, 'son_mon'], [/bảng/i, 'bang'], [/kho/i, 'kho'], [/điện|đại sảnh|sảnh/i, 'dien']];
  const THEO_ID = [['nha_truong', 'truong'], ['nha_rieng', 'nha'], ['nha_dan', 'dan2'], ['nha_mon', 'nha_mon'], ['quan_tro', 'tro'], ['phuong_thi', 'cho'], ['y_quan', 'yq'], ['y_duong', 'yq'], ['tiem_ren', 'ren'], ['lo_ren_nha', 'ren'], ['vo_quan', 'vq'], ['vo_duong', 'vq'], ['bai_dat', 'bai_tap'], ['bai_tap', 'bai_tap'], ['dien_vo', 'loi_dai'], ['dau_truong', 'loi_dai'],
    ['cong_phap', 'tang'], ['tang_kinh', 'tang'], ['cho_den', 'hac'], ['hac_thi', 'hac'], ['tran_bao', 'van_bao'], ['mieu', 'mieu'], ['noi_tu', 'tinh_that'], ['xuong', 'xuong'], ['kho_', 'kho'], ['tran_truyen', 'truyen_tong'], ['cong_gia', 'trieu'], ['cong', 'cong'], ['son_mon', 'son_mon'], ['nhiem_vu', 'bang'],
    ['dien_chinh', 'dien'], ['dai_sanh', 'dien'], ['sanh_chinh', 'dien'], ['khu_de', 'dan4'], ['bai_ngoai', 'rung'], ['vung_ngoai', 'rung'], ['vung_sau', 'rung'], ['o_thu', 'hang'], ['hau_son', 'rung'], ['di_tich', 'hang'], ['cua_vao', 'hang'], ['nghia', 'nghia'], ['ruong', 'vuon'], ['diem_thu', 'hai'], ['bc_', 'bi_canh']];
  const VP = { C0: ['nha_mon'], C1: ['phai', 'dien'], C2: ['phai', 'dien'], C3: ['trieu', 'lam'], C4: ['tieu', 'thiet_quyen', 'phai'], C5: ['hac', 'phai'] };
  function hinh(d, thanh) {
    let h = '';
    if (/^vp:/.test(d.id)) { const m = /vp:(C\d)/.exec(d.id), L = VP[m && m[1]] || ['phai', 'trieu', 'tieu']; const t = THEO_TEN.find(a => a[0].test(d.ten) && !/phủ|kho|điện/.test(a[0].source)); h = t ? t[1] : L[han(d.id) % L.length]; }
    else { const a = THEO_ID.find(a => d.id.startsWith(a[0])); if (a) h = a[1]; else { const t = THEO_TEN.find(a => a[0].test(d.ten)); h = t ? t[1] : { cq: 'nha_mon', tl: 'phai', tu: 'bai_tap', ct: 'xuong', hd: 'rung', dc: 'cong' }[d.nhom] || 'dan4'; } }
    if (thanh && h === 'cho') h = han(d.id) % 2 ? 'cho_dong' : 'cho_tay';
    if (thanh && h === 'nha') h = 'nha2';
    return !CO || CO[h] ? h : 'dan2';
  }
  const ti = h => { const c = CO && CO[h]; return c ? c[0] / c[1] : 1; };
  const LON = /^(dinh|cung|tang|nha_mon|trieu|lam|hoi|gia|van_bao|kim_long|binh|kiem_cac|thiet_quyen|chua|dien|phai|vq|truong|son_mon|cong|thap|lo_duc)$/, BE = /^(hac|tra|re|ton|hai|nghia|bang|nha|nha2|kho|dan\d?|tinh_that|mieu)$/;

  // ---------- gom ----------
  const nho = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }, ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const KG = 'thanhha_pho_ghim', KV = 'thanhha_pho_ghe';
  const soViec = d => { const t = window.DT && DT.dich && DT.dich(); return t && t.nut === S.node && t.dd === d.id; };
  const viec = d => { try { return U.canh.viec(d) || []; } catch (e) { return []; } };
  const nguoiO = id => NenAPI.npcAt(id);
  const CHUA_CO = ['dt:luong_son_ho', 'dt:dia_pha_mo', 'dt:bai_chien_truong'];
  function gom() {
    const n = NODE[S.node], thanh = n.tier === 'T1' || n.tier === 'T2', L = ddKhu().dia_diem.filter(ddLo).map(d => {
      const ng = nguoiO(d.id); return { id: d.id, ten: d.ten, d, tab: tabCua(d), h: hinh(d, thanh), ng, so: ng.length, moi: soViec(d), khoa: !ddQuyen(d).ok };
    });
    // hộ võ giả của nút (he/nha_cua.js): chỉ để biết ai ở đâu, người chơi chưa có cơ chế ghé nhà
    Object.entries((S.gd && S.gd.nha) || {}).filter(([, b]) => b.nut === S.node).forEach(([id, b]) => {
      const ng = b.ds.filter(i => i !== 'nc').map(i => NPCS[i]).filter(p => p && !p.chet); if (!ng.some(p => p.vo)) return;
      const chu = ng[0], quen = ng.some(p => (p.hc || 0) >= QUEN);
      L.push({ id: 'ho:' + id, ten: 'Nhà ' + (quen || chu.biet_ten ? chu.ten : chu.ten.split(' ')[0]), ho: true, tab: 'dan', h: thanh ? ['dan4', 'dan2', 'dan5'][han(id) % 3] : ['dan1', 'dan2', 'dan3', 'tranh'][han(id) % 4], ng, so: ng.length, moi: false, quen });
    });
    // nơi chưa có nội dung: ẩn cho tới khi có người, có việc hay là đích đang tìm (người dùng chốt 2026-12-29)
    return L.filter(x => !(CHUA_CO.includes(x.id) && !x.so && !x.moi && !viec(x.d).some(v => String(v.k)[0] !== '@')));   // '@...' = việc chung nơi nào cũng có
  }
  function cuaTab(L, t) {
    if (t !== 'tat') return L.filter(q => q.tab === t);
    const G = nho(KG)[S.node] || [], V = nho(KV)[S.node] || [], da = new Set(), R = [], them = q => { if (q && !da.has(q.id)) { da.add(q.id); R.push(q); } };
    L.filter(q => q.moi).forEach(them); L.filter(q => q.id.startsWith('nha_rieng')).forEach(them); G.forEach(id => them(L.find(q => q.id === id))); V.forEach(id => them(L.find(q => q.id === id)));
    return R;
  }

  // ---------- chia trang: nơi lớn giữa, nhỏ ra rìa (mau_khu.js xepO) ----------
  const thap = () => innerHeight <= 500;
  const bac = q => q.khoa ? Math.min(2, bac0(q)) : bac0(q);      // nơi đang khoá không chiếm giữa
  const bac0 = q => q.h === 'cung' ? 9 : q.id.startsWith('nha_rieng') ? 1 : LON.test(q.h) ? 3 : q.ho ? q.quen ? 2 : 1 : BE.test(q.h) ? 1 : 2;
  function xepO(D, w, h, ne, laDan) {
    const t = thap(), rg = !t && h > 660, SO = t ? [1, 2, 2] : rg ? [2, 4, 4] : [2, 3, 3], NH = t ? 34 : 56, G = t ? 18 : 40, le = t ? 140 : 260, THU_NHO = .83;   // nhà thu lại, chừa khoảng thở (người dùng 2026-12-26)
    let X = D.map((q, i) => ({ q, i, b: bac(q) })).sort((a, b) => b.b - a.b || a.i - b.i); const dong = X.length > 12, P = [], dai = A => A.reduce((s, o) => s + o.w + G, 0);
    const dung = (nM, nS, s, dau) => {
      const A = [...X], coL = A[0].b > 2 || (dau && A[0].b > 1 && !laDan), L3 = []; while (coL && L3.length < SO[0] && A.length && A[0].b > 1) L3.push(A.shift());
      const RM = (t ? [230, 150, 104] : [320, coL ? dong ? 196 : 220 : 180, 144]).map(x => x * s), m = coL ? nM : nM + 1, V3 = []; while (A.length && V3.length < m * SO[1] && (A[0].b > 1 || (coL && A.length + V3.length <= SO[1] * 2))) V3.push(A.shift());
      const N3 = A.splice(0, (V3.length || L3.length ? nS : nS + nM + 1) * SO[2]);
      const cot = (Y, c) => {
        if (!Y.length) return []; let n = Math.ceil(Y.length / SO[c]); const chan = c && (coL || (c === 2 && V3.length)); if (c && Y.length > n && n % 2 === (chan ? 1 : 0)) n++; const R = []; let k = 0;
        for (let i = 0; i < n; i++) {
          const m2 = Math[!i && !L3.length && (c === 1 || !V3.length) ? 'floor' : 'ceil']((Y.length - k) / (n - i));
          R.push({ c, ds: Y.slice(k, k += m2).map(({ q, b }) => { const H = Math.min(h / SO[c] - NH, c === 2 ? (h - ne.tren - ne.duoi) / SO[2] - NH : 999, (b < 2 ? RM[2] : RM[c]) / ti(q.h), RM[c] * .85) * THU_NHO; return { q, H, W: Math.max(Math.min(q.ten.replace(/^Văn phòng /, '').length, 22) * (t ? [7.2, 6.4, 5.8] : [9.6, 8.4, 7.6])[c] + 12, H * ti(q.h)) }; }) });
        }
        R.forEach(o => { o.w = Math.max(...o.ds.map(a => a.W)); }); return R;
      };
      const giua = cot(L3, 0), trai = [], phai = [], S3 = [...cot(V3, 1), ...cot(N3, 2)]; if (!giua.length) giua.push(S3.shift());
      if (S3.length % 2) { const i = S3.map(o => o.ds.length > 1).lastIndexOf(true); if (i >= 0) { const o = S3[i], a = o.ds.pop(); o.w = Math.max(...o.ds.map(a => a.W)); S3.splice(i + 1, 0, { c: o.c, ds: [a], w: a.W }); } }
      S3.forEach(o => { if (trai.length <= phai.length) trai.unshift(o); else phai.push(o); });
      return { trai, giua, phai, con: A, rong: Math.max(dai(trai), dai(phai)) * 2 + giua[0].w, cap: Math.max(trai.length, phai.length) };
    };
    const thuTu = [...(rg || w > 1420 ? [[4, 4], [4, 2], [2, 4]] : []), [2, 2], [2, 0], [0, 0]];
    for (let dau = 1; X.length && P.length < 20; dau = 0) {
      const cho = w - le * 2; let T = null; for (const [m, n] of thuTu) { for (const s of [1, .92, .84, .76, .68]) { const u = dung(m, n, s, dau); if (u.rong <= cho) { T = u; break; } } if (T) break; }
      T = T || dung(0, 0, .7, dau); const g = G + Math.max(0, Math.min(t ? 30 : 60, (cho - T.rong) / Math.max(1, T.cap * 2))), C = [...T.trai, ...T.giua, ...T.phai], ben = A => A.reduce((s, o) => s + o.w + g, 0);
      const x0 = w / 2 - T.giua[0].w / 2 - ben(T.trai) + (T.trai.length > T.phai.length ? (T.trai[0].w + g) / 2 : 0);
      if (T.trai.length && x0 < ne.x) [[T.trai[0], ne.duoi], [T.phai[T.phai.length - 1], ne.phai]].forEach(([o, duoi]) => { if (!o) return; o.ne = duoi; o.ds.forEach(a => { a.H = Math.min(a.H, (h - ne.tren - duoi) / o.ds.length - NH); }); });
      P.push({ C, g, lui: Math.max(0, x0) }); X = T.con;
    }
    return P;
  }

  // ---------- khung ----------
  const E = document.createElement('div'); E.id = 'gdpho'; E.hidden = true; document.getElementById('u-khung').appendChild(E);
  let tab = 'pho', chon = null, ds = false, trang = 0, nutCu = '', sig = '', soTrang = 1;
  const O_KHOA = '<em class="okhoa" aria-label="Chưa vào được"><svg viewBox="0 0 24 24"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="2" fill="currentColor"/><circle cx="12" cy="15" r="1.7" fill="#2a2219"/><path d="M12 15.5v2.8" stroke="#2a2219" stroke-width="1.6"/></svg></em>';
  const vien = ng => ng.some(p => (p.th || 0) >= THU) ? 'thu' : ng.some(p => (p.hc || 0) >= QUEN) ? 'quen' : '';
  const the = a => {
    const q = a.q, H = Math.max(34, Math.round(a.H));
    return `<button class="noi${q.id === chon ? ' on' : ''}${q.khoa ? ' khoa' : ''}" data-t="${esc(q.id)}"><span class="nen"><img src="${HINH}${q.h}.webp" alt="" draggable="false" style="height:${H}px;width:${Math.round(H * ti(q.h))}px">${q.khoa ? O_KHOA : ''}${q.so ? `<u class="so" data-qh="${vien(q.ng)}">${q.so}</u>` : ''}${q.moi ? '<q>!</q>' : ''}</span><b>${esc(q.ten.replace(/^Văn phòng /, ''))}</b></button>`;
  };
  const mat = p => `<span class="mm">${window.cdFull ? `<span class="cdp" data-cd="${p.id}" data-k="bust"></span>` : ''}</span>`;
  const hangNg = p => `<button class="ng" data-ng="${p.id}">${mat(p)}<span><b>${esc(p.ten)}</b><small>${esc(p.cv || '')}</small></span><i data-qh="${vien([p])}">${p.hc ? '♥ ' + p.hc : ''}</i></button>`;
  function bang(q) {
    const G = (nho(KG)[S.node] || []).includes(q.id), qy = q.ho ? null : ddQuyen(q.d), V = q.ho || !qy.ok ? [] : NUTHD.loc(viec(q.d));
    const ghim = q.ho ? '' : `<button class="ghim${G ? ' on' : ''}" data-ghim="1" aria-pressed="${G}" aria-label="${G ? 'Bỏ ghim' : 'Ghim'}" title="${G ? 'Bỏ ghim' : 'Ghim'}"><svg viewBox="0 0 24 24"><path d="M8 3h8l-1 2v6l3 3v2h-5v5l-1 1-1-1v-5H6v-2l3-3V5z"/></svg></button>`;
    // việc đã ở ngay trên bảng nên không cần «Vào trong»; chỉ giữ khi bảng không có việc nào, hoặc mục tiêu đang chỉ nơi này
    const vao = !q.ho && !q.khoa && (!V.length || q.moi);
    // không có nút đóng: bấm ra ngoài là tắt. Tên nơi + ghim nằm ở đáy màn, ngang các thanh chỉ số
    return `<div class="dau"><h3>${esc(q.ten)}</h3>${ghim}</div><div class="bang">` +
      (q.ho ? '<p>Nhà của võ giả trong nút. Chưa ghé được nhà; gặp người khi họ ra ngoài.</p>' : qy.ok ? '' : `<p class="khoa">${esc(qy.lyDo.join('; '))}</p>`) +
      (V.length ? '<div class="hdn-luoi">' + V.map((m, i) => NUTHD.html(m, i, V, 'data-v')).join('') + '</div>' : '') +
      (vao ? '<div class="duoi"><button class="vao" data-vao="1">Vào trong</button></div>' : '') + '</div>';
  }
  // người ở nơi vừa bấm: dải chân dung trên đầu màn; bấm một người là tới nói chuyện
  const dai = q => `<div class="dai" aria-label="Người ở đây">${q.ng.map(p => `<button data-ng="${p.id}" data-qh="${vien([p])}" title="${esc(p.ten + (p.cv ? ' · ' + p.cv : ''))}">${mat(p)}<b>${esc(p.ten)}</b>${p.hc ? `<u>♥${p.hc}</u>` : ''}</button>`).join('')}</div>`;
  const dsNguoi = () => NPCS.filter(p => p.node === S.node && !p.chet).sort((a, b) => (b.hc || 0) - (a.hc || 0));
  function ve() {
    const n = NODE[S.node], L = gom(), co = t => cuaTab(L, t).length;
    if (nutCu !== S.node) { nutCu = S.node; chon = null; ds = false; trang = 0; tab = co('pho') ? 'pho' : (TAB.find(t => co(t[0])) || ['pho'])[0]; }
    const D = cuaTab(L, tab), q = L.find(x => x.id === chon), thanh = n.tier === 'T1' || n.tier === 'T2';
    E.style.backgroundImage = `url(${HINH}nen_${thanh ? 'thanh' : 'thon'}_${tab}.webp)`;
    const nNg = dsNguoi().length;
    E.innerHTML = `<div class="tabs"><span class="noi-o">${esc(n.ten)}</span>${TAB.map(([k, t]) => { const v = cuaTab(L, k), m = v.filter(x => x.moi).length; return `<button data-tab="${k}" class="${k === tab ? 'on' : ''}" ${v.length ? '' : 'disabled'}>${t}${m ? `<i>${m}</i>` : ''}</button>`; }).join('')}</div>` +
      `<button class="nguoi" data-ds="1" aria-label="Người ở đây: ${nNg}" title="Người ở đây"><img src="xem/truyen/ic_mot_nguoi.webp" alt=""><b>${nNg}</b></button><div class="nhin"></div><button class="mt tr" data-h="-1"></button><button class="mt ph" data-h="1"></button>` +
      (q ? '<div class="mo-nen"></div>' + (q.so ? dai(q) : '') + bang(q).replace('class="bang"', 'class="bang noi-giua"') : '') + (ds ? `<div class="bang ds"><button class="x" data-x="1" aria-label="Đóng">✕</button><h3>Người ở ${esc(n.ten)} · ${nNg}</h3>${dsNguoi().slice(0, 60).map(hangNg).join('')}</div>` : '');
    document.documentElement.classList.toggle('gdpho-bang', !!(q || ds));
    if (window.HOITHAM) HOITHAM.dat(q);
    // màn 3D (ui/nut_3d.js): vẽ mọi nơi trên một bản đồ, tab chỉ để đưa máy quay tới
    if (window.NUT3DG && NUT3DG.ok) return NUT3DG.ve({ node: S.node, thanh: n.tier !== 'T4', tab, chon, dang: S.dd, ds: L.map(x => ({ id: x.id, ten: x.ten, tab: x.tab, so: x.so, moi: x.moi, khoa: x.khoa })) });
    const V = E.querySelector('.nhin'), w = V.clientWidth, h = V.clientHeight;
    if (!D.length) { V.innerHTML = `<p class="trong">${tab === 'tat' ? 'Chưa có lối tắt: ghim một nơi hoặc ghé vài chỗ.' : 'Ở đây không có nơi nào thuộc mục này.'}</p>`; soTrang = 1; muiTen([]); return; }
    const ne = thap() ? { x: 175, tren: 42, duoi: 58, phai: 52 } : { x: 260, tren: 60, duoi: 90, phai: 80 };      // chỗ chân dung và dòng thời gian
    const P = xepO(D, w, h, ne, tab === 'dan'); soTrang = P.length; trang = Math.min(trang, P.length - 1);
    V.innerHTML = `<div class="day">${P.map(p => `<div class="trang" style="width:${w}px;gap:${Math.round(p.g)}px;padding-left:${p.lui}px">${p.C.map(c => `<div class="cot b${c.c}" style="width:${Math.round(c.w)}px${c.ne ? `;padding:${ne.tren}px 0 ${c.ne}px` : ''}">${c.ds.map(the).join('')}</div>`).join('')}</div>`).join('')}</div>`;
    muiTen(P.map(p => p.C.reduce((s, c) => s + c.ds.length, 0))); dat(false);
  }
  let SL = [];
  function muiTen(sl) { if (sl) SL = sl; const l = E.querySelector('.mt.tr'), r = E.querySelector('.mt.ph'); if (!l) return; const a = SL.slice(0, trang).reduce((x, y) => x + y, 0), b = SL.slice(trang + 1).reduce((x, y) => x + y, 0); l.hidden = !a; r.hidden = !b; l.textContent = `← ${a} nơi`; r.textContent = `${b} nơi →`; }
  function dat(muot) { const I = E.querySelector('.day'); if (!I) return; I.style.transition = muot ? 'transform .26s ease-out' : ''; I.style.transform = `translateX(${-trang * E.querySelector('.nhin').clientWidth}px)`; muiTen(); }
  const sangTrang = d => { const t = Math.max(0, Math.min(soTrang - 1, trang + d)); if (t !== trang) { trang = t; dat(true); } };

  // ---------- bấm ----------
  const ghe = id => { const a = nho(KV); a[S.node] = [id, ...(a[S.node] || []).filter(x => x !== id)].slice(0, 3); ghi(KV, a); };
  const toi = id => { if (S.dd !== id) { ghe(id); ddDi(id); } return S.dd === id; };      // cửa, phí vào, bị chặn: luật cũ của ddDi
  let keo = null, vuaKeo = 0;
  E.addEventListener('pointerdown', e => { if (e.target.closest('.nhin')) keo = { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', e => { if (!keo) return; const dx = e.clientX - keo.x; keo = null; if (Math.abs(dx) > 40) { vuaKeo = performance.now(); sangTrang(dx < 0 ? 1 : -1); } });
  let lan = 0;
  E.addEventListener('wheel', e => { if (!e.target.closest('.nhin') || performance.now() - lan < 320) return; lan = performance.now(); sangTrang((e.deltaX || e.deltaY) > 0 ? 1 : -1); }, { passive: true });
  E.addEventListener('wheel', e => { const d = e.target.closest('.dai'); if (d) d.scrollLeft += e.deltaY; }, { passive: true });
  E.addEventListener('dragstart', e => e.preventDefault());
  E.onclick = e => {
    if (performance.now() - vuaKeo < 250) return;
    const b = e.target.closest('button'), z = b && b.dataset;
    if (!b) { if ((chon || ds) && !e.target.closest('.bang,.dai,.dau')) { chon = null; ds = false; ve(); } return; }
    if (z.tab) { tab = z.tab; chon = null; ds = false; trang = 0; return ve(); }
    if (z.h) return sangTrang(+z.h);
    if (z.x) { chon = null; ds = false; return ve(); }
    if (z.ds) { ds = !ds; chon = null; return ve(); }
    if (z.t) { chon = z.t; ds = false; return ve(); }
    if (z.ng !== undefined) return gap(+z.ng);
    const d = ddKhu().dia_diem.find(x => x.id === chon); if (!d || NUTHD.tat(b)) return;
    if (z.ghim) { const a = nho(KG), l = a[S.node] || []; a[S.node] = l.includes(d.id) ? l.filter(x => x !== d.id) : [d.id, ...l].slice(0, 6); ghi(KG, a); return ve(); }
    if (z.vao) { chon = null; toi(d.id); return U.ve(); }
    if (z.v !== undefined) {
      const m = NUTHD.loc(viec(d))[+z.v]; if (!m || m.off) return; chon = null;
      if (!toi(d.id)) return U.ve(); const lai = viec(d).find(x => x.label === m.label && !x.off); if (lai) lai.run(); U.canh.sig = ''; return U.ve();
    }
  };
  
  // tới chỗ một người rồi mở menu của người đó (cũng dùng cho nút «Tương tác» ở hoi_tham.js)
  function gap(id) {
    const p = NPCS[id]; if (!p) return; const o = ddKhu().dia_diem.find(d => nguoiO(d.id).includes(p)), dich = o ? o.id : 'hub'; ds = false; chon = null;
    if (dich !== (S.dd || 'hub') && !toi(dich)) return ve(); return U.canh.noi(p.id);
  }

  // ---------- hiện / ẩn theo cảnh ----------
  const oPho = () => { return typeof S !== 'undefined' && S && S.node && (S.dd === 'hub' || !S.dd) && !U.st.sua && typeof NODE !== 'undefined' && NODE[S.node]; };
  function lam(ep) {
    const mo = !!CO && !!oPho(); E.hidden = !mo; document.documentElement.classList.toggle('gdpho', mo);
    if (!mo) { sig = ''; document.documentElement.classList.remove('gdpho-bang'); if (window.HOITHAM) HOITHAM.dat(null); if (window.NUT3DG) NUT3DG.an(); return; }
    const s = [S.node, S.gio, S.bac, S.ngay, innerWidth, innerHeight, ddKhu().dia_diem.filter(ddLo).map(d => d.id + nguoiO(d.id).length).join(','), JSON.stringify((window.DT && DT.dich && DT.dich()) || '')].join('#');
    if (ep || s !== sig) { sig = s; ve(); }
  }
  const ve0 = U.canh.ve;
  U.canh.ve = function () { const r = ve0.apply(this, arguments); try { lam(); } catch (e) { console.error('gd_pho', e); E.hidden = true; document.documentElement.classList.remove('gdpho'); } return r; };
  addEventListener('resize', () => setTimeout(() => lam(), 120));
  window.GDPHO = { mo: () => E.hidden ? null : chon, ve: () => lam(true), gap, tab: t => { tab = t; trang = 0; chon = null; ve(); }, chon: id => { chon = id; ve(); }, gom, tabCua, hinh };
})();
