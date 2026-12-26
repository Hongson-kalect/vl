/* Cảnh point & click: 3 cấp (khu = nền lớn + icon địa điểm; bên trong = nền + vật tương tác + NPC; bản đồ thế giới = lớp phủ mờ).
   NPC là HÌNH NHỎ faceless theo kiểu trang phục (anh_npc/, xuất bởi tools/anh/t250_xuat_hinh_npc.py), cỡ theo chiều sâu + bóng chân; màu xoay theo thế lực.
   Cảnh bên trong rộng 1,35 lần khung: kéo/vuốt ngang, nút mũi tên, hoặc tab. Vật tương tác: anh_nen/vat.json (chỉnh bằng chế độ sửa: Menu > Sửa vị trí vật). */
(function () {
  'use strict';
  if (!window.UI) return;
  const U = window.UI, C = U.canh = { px: 0, pans: {}, vat: {}, sig: '', key: '' }, esc = U.esc;
  const W0 = 1280, H0 = 720, ZIN = 1.35;
  const strHash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const bd = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const KEYS = 'thanhha_vat_sua';

  // ---------- dữ liệu vật ----------
  try { const l = localStorage.getItem(KEYS); if (l) { if (localStorage.getItem(KEYS + '_v2')) C.vat = JSON.parse(l); else { localStorage.setItem(KEYS + '_cu', l); localStorage.removeItem(KEYS); } } } catch (e) { }
  C.vatFile = null;
  fetch('anh_nen/vat.json').then(r => r.ok ? r.json() : null).then(j => { if (j) { C.vatFile = j; if (!Object.keys(C.vat).length) C.vat = JSON.parse(JSON.stringify(j)); C.sig = ''; U.ve(); } }).catch(() => { });

  // ---------- hình NPC ----------
  const AN = () => window.ANH_NPC || { file: {}, role: {}, dir: 'anh_npc/' };
  const HUE = [0, 45, 95, 150, 205, 255, 305, 340];
  // Tông da cho hình NPC nhỏ: tô lại các điểm ảnh sáng, ít màu ở phần đầu (26% trên cùng) bằng phép nhân màu; có nhớ đệm, tạo xong thì vẽ lại cảnh
  const daNho = new Map();
  C.daSrc = (src, da) => {
    if (!src || !da || !window.Ghep || !Ghep.DA[da]) return src; const k = src + '|' + da, v = daNho.get(k); if (v) return v === 1 ? src : v; daNho.set(k, 1);
    const im = new Image(); im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
        const d = x.getImageData(0, 0, c.width, Math.ceil(c.height * 0.26)), a = d.data, h = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), b = h(Ghep.DA[0]), t = h(Ghep.DA[da]), r = t.map((v2, i) => v2 / b[i]);
        for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 100) continue; const R = a[i], G = a[i + 1], B = a[i + 2]; if (R > 205 && G > 195 && B > 170 && R - B < 52) { const w = Math.min(1, (Math.min(R, G, B) - 160) / 40); a[i] = R * (1 - w + w * r[0]); a[i + 1] = G * (1 - w + w * r[1]); a[i + 2] = B * (1 - w + w * r[2]); } }
        x.putImageData(d, 0, 0); daNho.set(k, c.toDataURL('image/webp', 0.92)); C.sig = ''; if (U.ve) U.ve();
      } catch (e) { daNho.set(k, 1); }
    }; im.src = src; return src;
  };
  C.hinh = p => {
    const A = AN(), cd = p.cd || (window.NpcCD ? NpcCD.gan(p) : null), role = (cd && cd.role) || (window.NpcCD ? NpcCD.roleOf(p.cv || '') : 'dan_thuong');
    const g = p.gioi === 'nu' ? 'nu' : 'nam'; let m = A.role[role] || ['dan_thuong', 1], mức = m[1], f = A.file[m[0] + '|' + g];
    if (!f) { f = A.file['dan_thuong|' + g] || A.file['dan_thuong|nam']; mức = 2; }
    const k = p.k || (NODE[p.node] && NODE[p.node].the_luc && NODE[p.node].the_luc[0]) || '', hue = k ? HUE[strHash(k) % HUE.length] : 0;
    return { src: f ? C.daSrc(A.dir + f[0], (cd && cd.spec && cd.spec.da) || 0) : '', ratio: f ? f[1] / f[2] : 0.4, hue, lui: mức, kieu: m[0], lao: p.tuoi === 'lao' };
  };
  C.thongKe = () => { const r = { tong: 0, dung: 0, gan_nghia: 0, lui_kieu: 0, lao_dung_hinh_tre: 0 }; NPCS.forEach(p => { const h = C.hinh(p); r.tong++; if (h.lui === 0) r.dung++; else if (h.lui === 1) r.gan_nghia++; else r.lui_kieu++; if (h.lao) r.lao_dung_hinh_tre++; }); return r; };

  // ---------- xác định cảnh ----------
  function cauCanh() {
    const n = NODE[S.node], k = ddKhu(), NA = window.NenAPI, N2 = window.NEN2 || { vy: [] }; let src = null, cur = null, kind = 'hub', skey = '';
    const nenVy = n.tier === 'VY' && (N2.vy || []).indexOf(n.id) >= 0 ? 'anh_nen/vy/' + n.id + '.webp' : null, trongVy = n.tier === 'VY' && k.dia_diem.some(x => x.id === S.dd);
    if (n.tier === 'VY' && !trongVy) { kind = 'vy'; src = nenVy; }
    else if (S.dd === 'hub' || !S.dd) { const key = NA && NA.nutKey(k.khuon, n.quoc_gia); if (window.HUB && HUB.ok(k)) src = HUB.nen(k, n); else if (key) src = 'anh_nen/nut/' + key + '.webp'; }
    else { cur = k.dia_diem.find(x => x.id === S.dd); kind = 'trong'; const r = cur && NA && NA.locScene(cur); if (r) { src = 'anh_nen/' + r.tab + '/' + r.key + '.webp'; skey = r.key; } else if (trongVy) src = nenVy; }
    return { n, k, src, cur, kind, skey, loc: kind === 'trong' ? S.dd : 'hub' };
  }
  const npcsO = loc => window.NenAPI.npcAt(loc);

  // ---------- vật ----------
  function hanhDong(cur) {
    const acts = ddActs(cur), sp = {
      '@do_hoi': { k: '@do_hoi', label: 'Dò hỏi nơi kín', tip: 'Cần người quen; lộ một địa điểm ẩn', gio: 0.5, ok: () => ddKhu().dia_diem.some(d => !ddLo(d)), run: () => ddDoHoi() },
      '@ban_sac': { k: '@ban_sac', label: 'Nơi này', tip: 'Ai đứng đầu, thuế, cổng, luật đánh nhau, nghề và chuyện trong vùng', ok: () => !!(window.HDC && (HDC.banSac(S.node) || (window.CSN && CSN.co(S.node)))), run: () => HDC.moBanSac() },
      '@nghi': { k: '@nghi', label: 'Sang tháng', tip: 'Tinh lực dư hoá nội công, tinh lực hồi đầy; có thể gặp cơ duyên', ok: () => true, run: () => nghi(1) },
      '@yq': { k: '@yq', label: 'Chữa thương ở y quán', tip: 'Bị thương / trọng thương tốn ít tinh lực, đại thương nằm 1 tháng; tốn bạc theo bậc', ok: () => S.thuong.length > 0 || !!S.tac_nghen, run: () => yQuan() },
      '@tutri': { k: '@tutri', label: 'Vận công trị thương', tip: 'Không tốn bạc, tốn nhiều tinh lực; chỉ bị thương / trọng thương', ok: () => !!(window.TT && TT.gioTu()), run: () => TT.tuTri() }
    };
    return { acts, sp };
  }
  const nhanMoi = (k, cur) => !!(window.THI && THI.moi(k, cur ? cur.id : 'hub'));
  const moTa = (a, cur) => { const dis = window.TH ? TH.off(a, cur) : ''; return { k: a.k, nhom: window.HUB ? HUB.nhom(a.k) : 'co_ban', uu: (window.HD_DD && HD_DD.uu && HD_DD.uu[a.k]) || 3, label: a.label, gio: a.gio, tip: a.tip, off: dis, moi: nhanMoi(a.k, cur), run: () => a.run2 ? a.run2() : ddChay(a.k) }; };
  function menuHd(cur, vat) { if (window.THI) THI.xem(cur ? cur.id : 'hub');      // danh sách mục cho popup
    const { acts, sp } = hanhDong(cur || { id: 'hub' }), out = [];
    const norm = k => k[0] === '@' ? (sp[k] && sp[k].ok() ? { k, label: sp[k].label, gio: sp[k].gio, tip: sp[k].tip, off: '', run: sp[k].run } : null) : (acts.find(a => a.k === k) ? moTa(acts.find(a => a.k === k), cur) : null);
    if (vat) vat.hanh_dong.forEach(k => { const m = norm(k); if (m) out.push(m); });
    else { if (!cur && window.BIET && BIET.dsNghe) BIET.dsNghe(S.node).forEach(d => out.push({ label: LOI.t('kin.nut', { ten: BIET.tenKin(d) }), gio: 0.5, tip: LOI.t('kin.tim'), off: '', run: () => BIET.timNoi(d.id) }));
      if (cur) { acts.forEach(a => out.push(moTa(a, cur))); out.sort((a, b) => b.uu - a.uu); } if (!cur && window.THI) { THI.oHub().forEach(a => out.push(Object.assign(moTa({ k: a.k, label: typeof a.label === 'function' ? a.label(THI.HUB) : a.label, tip: a.tip, gio: a.gio }, null), { off: TH.off(a, THI.HUB), run: () => THI.chayHub(a.k) }))); out.sort((a, b) => b.uu - a.uu); } if (!cur || cur.id === 'hub') { const b = norm('@ban_sac'); if (b) out.push(b); } ['@do_hoi', '@nghi', '@yq'].forEach(k => { if (k === '@yq' || (sp[k].ok() && !(k === '@nghi' && acts.some(a => a.k === 'nghi')))) out.push({ k, label: sp[k].label, gio: sp[k].gio, tip: sp[k].tip, off: k === '@yq' && !S.thuong.length ? 'Bạn không có thương thế.' : '', run: sp[k].run }); });
      if (cur && window.ND) { out.dong1 = ND.dong1(cur.id); if (ND.coSo(cur.id)) out.push({ label: LOI.t('nd.so_nut'), gio: 0, tip: LOI.t('nd.so_mo'), off: '', run: () => ND.moSo(cur.id) }); }
      if (sp['@tutri'].ok()) out.push({ label: sp['@tutri'].label, gio: TT.gioTu(), tip: sp['@tutri'].tip, off: '', run: sp['@tutri'].run }); }
    return NUTHD.loc(out);
  }
  C.viec = cur => menuHd(cur, null);                      // việc ở một nơi (phố giao diện mới, ui/gd_pho.js)
  const vatCoHd = (v, cur) => menuHd(cur, v).length > 0;

  // ---------- popup nhỏ ----------
  C.dongPop = () => { U.st.pop = null; U.el.pop.classList.remove('mo'); document.querySelectorAll('.u-vat.mo').forEach(e => e.classList.remove('mo')); };
  // quá C.toiDa việc thì phần ưu tiên thấp nằm sau nút «Việc khác» (the_gioi/165 §3.3); `items` đã xếp theo ưu tiên
  C.toiDa = 8;
  C.pop = (x, y, tit, items, el) => {
    if (items.length > C.toiDa && !items.het) { const du = items.slice(), d1 = items.dong1; du.het = true; du.dong1 = d1; items = items.slice(0, C.toiDa - 1).concat({ label: `Việc khác (${du.length - C.toiDa + 1})`, nhom: 'cuoi', run: () => C.pop(x, y, tit, du, el) }); items.dong1 = d1; }
    C.dongPop(); const p = U.el.pop; U.st.pop = true;
    const gd = document.documentElement.classList.contains('gd');
    const btn = (m, i) => gd ? NUTHD.html(m, i, items, 'data-i') : `<button class="u-btn${m.son ? ' son' : ''}" data-i="${i}" ${m.off ? 'disabled' : ''}>${m.moi ? `<b class="u-moi">${esc(LOI.t('thi.moi'))}</b> ` : ''}${esc(m.label)}${m.gio ? `<i>${window.TH ? TH.nhan(m.gio) : m.gio + ' giờ'}</i>` : ''}${m.off ? `<small>${esc(m.off)}</small>` : m.tip ? `<small>${esc(m.tip)}</small>` : ''}</button>`;
    const co = items.map((m, i) => [m, i]).filter(([m]) => m.nhom !== 'dieu_kien' && m.nhom !== 'cuoi'), dk = items.map((m, i) => [m, i]).filter(([m]) => m.nhom === 'dieu_kien');   // 2 nhóm hiển thị: cơ bản / có điều kiện (the_gioi/85)
    const luoi = h => gd && h ? `<div class="hdn-luoi">${h}</div>` : h;
    p.innerHTML = `${gd ? '' : '<button class="x" aria-label="Đóng">✕</button>'}<h4>${esc(tit)}</h4>${items.dong1 ? `<div class="m u-nd" style="color:#7a6648">${esc(items.dong1)}</div>` : ''}` + (items.length ? luoi(co.map(([m, i]) => btn(m, i)).join('')) + (dk.length ? `<div class="u-nhom">Cần điều kiện</div>` + luoi(dk.map(([m, i]) => btn(m, i)).join('')) : '') + luoi(items.map((m, i) => m.nhom === 'cuoi' ? btn(m, i) : '').join('')) : '<div class="m" style="color:#7a6648">Không có việc gì làm được ở đây lúc này.</div>');
    p.classList.add('mo'); const w = p.offsetWidth, h = p.offsetHeight; p.style.left = Math.max(10, Math.min(kh().clientWidth - w - 10, x - w / 2)) + 'px'; let top = y - h - 8; if (el && top < 54) { const r = el.getBoundingClientRect(), k = kh().getBoundingClientRect(); top = (r.bottom - k.top) / (U.kui || U.k) + 8; } p.style.top = Math.max(54, Math.min(kh().clientHeight - h - 70, top)) + 'px';
    if (el) el.classList.add('mo');
    const dong = p.querySelector('.x'); if (dong) dong.onclick = C.dongPop; p.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (NUTHD.tat(b)) return; const m = items[+b.dataset.i]; C.dongPop(); m.run(); });
  };
  const viTri = el => { const r = el.getBoundingClientRect(), k = kh().getBoundingClientRect(); const u = U.kui || U.k; return [(r.left + r.width / 2 - k.left) / u, (r.top - k.top) / u]; };
  const kh = () => U.el.khung;
  document.addEventListener('pointerdown', e => { if (U.st.pop && !e.target.closest('#u-pop') && !e.target.closest('.u-vat') && !e.target.closest('#u-hd') && !e.target.closest('.u-them')) C.dongPop(); }, true);
  U.el.hd.textContent = '✦ Hành động';
  U.el.hd.onclick = () => { const cc = cauCanh(), gd = document.documentElement.classList.contains('gd'); const tit = cc.cur ? cc.cur.ten : cc.n.ten; C.pop(gd ? 0 : W0 / 2, gd ? kh().clientHeight - 86 : H0 - 66, tit, menuHd(cc.cur, null)); };

  // ---------- kéo / mũi tên / tab ----------
  C.W = () => W0 * (C.Z || 1); C.min = () => -(C.W() - W0);
  C.dat = (px, mem) => { C.px = Math.max(C.min(), Math.min(0, px)); if (C.pano) C.pano.style.transform = `translate(${C.px}px,${C.oy || 0}px)`; if (mem !== false) C.pans[C.key] = C.px; C.mt(); };
  C.keo = d => { if (!C.pano || (C.Z || 1) === 1) return; C.pano.style.transition = 'transform .35s ease'; C.dat(C.px - d * 420); setTimeout(() => { if (C.pano) C.pano.style.transition = ''; }, 380); };
  C.mt = () => { const l = U.el.canh.querySelector('.u-mt.tr'), r = U.el.canh.querySelector('.u-mt.ph'); if (!l) return; l.hidden = C.px >= -2; r.hidden = C.px <= C.min() + 2; const tb = U.el.canh.querySelectorAll('.u-tabc button'); if (tb.length) { const mid = (-C.px + W0 / 2) / C.W(); let b = 0, bd2 = 9; tb.forEach((t, i) => { const d = Math.abs(+t.dataset.x - mid); if (d < bd2) { bd2 = d; b = i; } }); tb.forEach((t, i) => t.classList.toggle('on', i === b)); } };
  let drag = null;
  addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (drag.t === 'pan') { if (Math.abs(dx) > 6) { drag.moved = true; C.pano.classList.add('dang-keo'); } if (drag.moved) { C.pano.style.transition = ''; C.dat(drag.px0 + dx / U.k); } }
    else if (drag.t === 'loc') {
      const r = C.pano.getBoundingClientRect(), x = Math.round(Math.min(97, Math.max(3, drag.p0[0] + dx / r.width * 100)) * 10) / 10, y = Math.round(Math.min(95, Math.max(5, drag.p0[1] + dy / r.height * 100)) * 10) / 10; drag.moved = true;
      drag.el.style.left = x + '%'; drag.el.style.top = y + '%'; (C.vat[C.hubKey()] = C.vat[C.hubKey()] || {})[drag.id] = [x, y];
    }
    else if (drag.t === 'mv' || drag.t === 'rs') {
      const v = drag.v, fx = dx / (U.k * C.W()), fy = dy / (U.k * H0 * (C.Z || 1)); drag.moved = true;
      if (drag.t === 'mv') { v.x = Math.round((drag.v0.x + fx) * 1000) / 1000; v.y = Math.round((drag.v0.y + fy) * 1000) / 1000; } else { v.w = Math.max(0.02, Math.round((drag.v0.w + fx) * 1000) / 1000); v.h = Math.max(0.02, Math.round((drag.v0.h + fy) * 1000) / 1000); }
      drag.el.style.left = v.x * 100 + '%'; drag.el.style.top = v.y * 100 + '%'; drag.el.style.width = v.w * 100 + '%'; drag.el.style.height = v.h * 100 + '%';
    }
  });
  addEventListener('pointerup', () => { if (!drag) return; const d = drag; drag = null; if (C.pano) C.pano.classList.remove('dang-keo'); if (d.moved) { C.chan = performance.now(); if (d.t !== 'pan') C.luuLocal(); if (d.t === 'loc') { C.sig = ''; U.ve(); } } });
  document.addEventListener('click', e => { if (C.chan && performance.now() - C.chan < 250) { e.stopPropagation(); e.preventDefault(); C.chan = 0; } }, true);

  // ---------- vẽ cảnh ----------
  const npcHtml = (ps, cc, trong) => {
    const MAXN = 5, show = ps.slice(0, MAXN), more = ps.slice(MAXN); let h = '';
    show.forEach((p, i) => {
      const n = show.length, x = 13 + 74 * (i + 0.5) / n + ((strHash('x' + p.id) % 9) - 4) * 0.8, t = 0.18 + 0.82 * (((p.id * 37 + i * 3 + 5) % 10) / 9), ht = trong ? 11 + 7 * t : 7 + 5 * t, feet = trong ? 66 + 20 * t : 84 + 12 * t, f = C.hinh(p);
      h += `<button class="u-npc${S.npc === p.id ? ' on' : ''}" data-np="${p.id}" style="left:${x}%;top:${feet - ht}%;height:${ht}%;aspect-ratio:${f.ratio.toFixed(3)};z-index:${Math.round(feet * 10)}" aria-label="${esc(p.ten)}"><span class="bong"></span>${f.src ? `<img src="${f.src}" alt="" draggable="false" style="${f.hue ? 'filter:hue-rotate(' + f.hue + 'deg) drop-shadow(0 2px 2px rgba(0,0,0,.35))' : ''}">` : ''}<span class="ten">${esc(p.ten)} · ${esc(p.cv || '')}</span></button>`;
    });
    if (more.length) h += `<button class="u-them" data-more="1" style="left:90%;top:${trong ? 90 : 97}%;z-index:2000">+${more.length} người khác</button>`;
    return h;
  };
  function hubHtml(cc) {
    if (window.HUB && HUB.ok(cc.k)) return HUB.html(cc, C);
    const NA = window.NenAPI, vis = cc.k.dia_diem.filter(ddLo).sort((a, b) => (a.nhom || '').localeCompare(b.nhom || '') || a.id.localeCompare(b.id)), pos = Object.assign(NA.layout(vis), C.vat[C.hubKey()] || {}); let svg = '', ic = '';
    const sz = vis.length > 26 ? 'xs' : vis.length > 14 ? 's' : '', an = vis.length > 14 ? ' an-nhan' : '';
    vis.forEach(d => { const p = pos[d.id]; svg += `<line x1="50" y1="52" x2="${p[0]}" y2="${p[1]}"/>`; });
    vis.forEach(d => {
      const p = pos[d.id], src = NA.locIcon(d), q = ddQuyen(d), nn = NA.npcAt(d.id).length;
      ic += `<button class="u-loc ${sz}${an}${q.ok ? '' : ' lock'}${U.st.sua ? ' sua' : ''}" data-dd="${esc(d.id)}" style="left:${p[0]}%;top:${p[1]}%" title="${q.ok ? '' : esc(q.lyDo.join('; '))}">${src ? `<img src="${src}" alt="" draggable="false">` : '<span class="nof">◈</span>'}<span class="lb">${q.ok ? '' : '🔒 '}${esc(d.ten)}</span>${nn ? `<i class="bg">${nn}</i>` : ''}</button>`;
    });
    return `<svg class="u-paths" viewBox="0 0 100 100" preserveAspectRatio="none">${svg}</svg>` + ic;
  }
  function vatHtml(cc, sua) {
    const L = C.vat[cc.skey] || [], list = L.map((v, i) => [v, i]).filter(([v]) => sua || vatCoHd(v, cc.cur)); let h = '';
    list.forEach(([v, i]) => { h += `<button class="u-vat hint${sua ? ' sua' : ''}" data-v="${i}" style="left:${v.x * 100}%;top:${v.y * 100}%;width:${v.w * 100}%;height:${v.h * 100}%" aria-label="${esc(v.ten)}"><span class="vn">${esc(v.ten)}</span>${sua ? '<span class="gc" data-gc="1"></span>' : ''}</button>`; });
    return { h, n: list.length, list: list.map(x => x[0]) };
  }
  C.ve = () => {
    const cc = cauCanh(), host = U.el.canh, trong = cc.kind === 'trong' && !!cc.src, sua = U.st.sua && trong, ps = npcsO(cc.loc);
    const vh = trong ? vatHtml(cc, sua) : { h: '', n: 0, list: [] };
    const key = S.node + '|' + S.dd, sig = [key, cc.src, ps.map(p => p.id).join(','), S.dd === 'hub' || cc.kind === 'vy' ? cc.k.dia_diem.filter(ddLo).map(d => d.id + (ddQuyen(d).ok ? '' : 'L') + window.NenAPI.npcAt(d.id).length).join(',') : vh.n + ':' + vh.list.map(v => v.id).join(','), sua, JSON.stringify(C.vat[cc.skey] || '').length, S.gio, S.bac, U.st.tab2 ? 1 : 0, (window.HUB && HUB.ok(cc.k)) ? 1 : 0, window.NC ? NC.sig(cc) : ''].join('#');
    document.querySelectorAll('.u-npc').forEach(e => e.classList.toggle('on', +e.dataset.np === S.npc));
    U.el.hd.style.display = cc.kind === 'hub' && !cc.k.dia_diem.length && false ? 'none' : '';
    if (sig === C.sig) return; C.sig = sig;
    const doi = key !== C.key; C.key = key; C.Z = trong && !document.documentElement.classList.contains('gd') ? ZIN : 1; const Wp = W0 * C.Z, Hp = H0 * C.Z; C.oy = trong ? -(Hp - H0) * 0.5 : 0;
    const bg = cc.src ? `background-image:url('${cc.src}')` : 'background:linear-gradient(#e9dfc8,#cbbd9a)';
    host.innerHTML = `<div class="u-pano${trong ? ' keo' : ''}${doi ? ' u-vao' : ''}" style="width:${Wp}px;height:${Hp}px;${bg}">${cc.kind === 'hub' || cc.kind === 'vy' ? hubHtml(cc) : ''}${vh.h}${npcHtml(ps, cc, trong)}</div>` +
      (trong ? '<button class="u-mt tr" aria-label="Sang trái">❮</button><button class="u-mt ph" aria-label="Sang phải">❯</button>' : '');
    if (window.NC) { const nh = NC.html(cc); if (nh) { host.insertAdjacentHTML('beforeend', nh); NC.gan(host, cc); } }
    C.pano = host.querySelector('.u-pano'); const cx = vh.list.length ? vh.list.reduce((t, v) => t + v.x, 0) / vh.list.length : 0.5; C.px = C.pans[C.key] !== undefined ? C.pans[C.key] : -(cx * Wp - W0 / 2); C.dat(C.px, false);
    // tab: khi vật thuộc ≥ 2 nhóm "tab"
    const tabs = {}; (vh.list || []).forEach(v => { if (v.tab) (tabs[v.tab] = tabs[v.tab] || []).push(v.x); });
    const tn = Object.keys(tabs); if (trong && tn.length >= 2 && !sua) { const t = document.createElement('div'); t.className = 'u-tabc'; t.innerHTML = tn.map(n => { const xs = tabs[n]; return `<button data-x="${xs.reduce((a, b) => a + b, 0) / xs.length}">${esc(n)}</button>`; }).join(''); host.appendChild(t); t.onclick = e => { const b = e.target.closest('button'); if (!b) return; C.pano.style.transition = 'transform .4s ease'; C.dat(-(+b.dataset.x * C.W() - W0 / 2)); setTimeout(() => C.pano && (C.pano.style.transition = ''), 420); }; }
    const lt = host.querySelector('.u-mt.tr'), rt = host.querySelector('.u-mt.ph'); if (lt) { lt.onclick = () => C.keo(-1); rt.onclick = () => C.keo(1); }
    C.mt(); C.gan(cc, ps);
  };
  C.gan = (cc, ps) => {
    const pano = C.pano; if (!pano) return;
    pano.addEventListener('pointerdown', e => {
      if (e.button) return; const gc = e.target.closest('[data-gc]'), vt = e.target.closest('.u-vat.sua');
      const lc = e.target.closest('.u-loc.sua');
      if (U.st.sua && lc && e.shiftKey && cc.kind === 'hub') { const p0 = [parseFloat(lc.style.left), parseFloat(lc.style.top)]; drag = { t: 'loc', x0: e.clientX, y0: e.clientY, id: lc.dataset.dd, p0, el: lc }; e.preventDefault(); return; }
      if (U.st.sua && vt && e.shiftKey) { const v = C.vat[cc.skey][+vt.dataset.v]; drag = { t: gc ? 'rs' : 'mv', x0: e.clientX, y0: e.clientY, v, v0: { x: v.x, y: v.y, w: v.w, h: v.h }, el: vt }; e.preventDefault(); return; }
      if (e.target.closest('.u-them')) return; if ((C.Z || 1) > 1) drag = { t: 'pan', x0: e.clientX, y0: e.clientY, px0: C.px };
    });
    pano.addEventListener('dragstart', e => e.preventDefault());
    pano.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t2) { U.st.tab2 = !U.st.tab2; C.sig = ''; return U.ve(); }
      if (b.dataset.dd) { if (U.st.sua) return; U.st.tab2 = false; return ddDi(b.dataset.dd); }
      if (b.dataset.np) return C.noi(+b.dataset.np);
      if (b.dataset.more) { const rest = ps.slice(5); const [x, y] = viTri(b); return C.pop(x, y + 6, 'Những người khác ở đây', rest.map(p => ({ label: p.ten, tip: p.cv || '', run: () => C.noi(p.id) }))); }
      if (b.dataset.v !== undefined) {
        const v = C.vat[cc.skey][+b.dataset.v]; if (U.st.sua) { if (C.suaPick) C.suaPick(+b.dataset.v); return; }
        const [x, y] = viTri(b); C.pop(x, y + b.offsetHeight * U.k / U.k * 0 + 10, v.ten, menuHd(cc.cur, v), b);
      }
    };
  };
  C.noi = id => { if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; } S.npc = id; S.chan = null; S.npcMsg = ''; U.st.npcAn = false; npcAct(id, 'chao'); };

  // ---------- chế độ sửa vị trí vật ----------
  C.hubKey = () => 'hub|' + S.node;   // vị trí địa điểm trong nút (Phố chính), theo từng nút
  C.luuLocal = () => { try { localStorage.setItem(KEYS, JSON.stringify(C.vat)); localStorage.setItem(KEYS + '_v2', '1'); } catch (e) { } };
  C.suaBat = on => {
    U.st.sua = on; const t = U.el.sua; t.classList.toggle('mo', on); C.sig = ''; if (!on) { U.ve(); return; }
    C.suaSel = null; C.suaPick = i => { C.suaSel = i; veSua(); };
    const cc = cauCanh(); if (cc.kind !== 'trong' && cc.kind !== 'hub') { U.toast('Vào Phố chính của một nút hoặc một địa điểm bên trong để sửa.', 'b'); }
    veSua(); U.ve();
  };
  // sửa vị trí các địa điểm ở Phố chính (lưu C.vat['hub|<nút>'], cùng vat.json với vật trong địa điểm)
  function veSuaHub() {
    const t = U.el.sua, k = C.hubKey(), n = Object.keys(C.vat[k] || {}).length;
    t.innerHTML = `<b>Sửa vị trí địa điểm: ${esc((NODE[S.node] || {}).ten || S.node)}</b><span class="m" style="color:#7a6648">Shift + kéo một địa điểm = dời${n ? ` · đã dời ${n}` : ''}</span>` +
      `<button class="u-btn" data-s="tudong">Xếp lại tự động</button><button class="u-btn son" data-s="luu">Tải vat.json</button><button class="u-btn" data-s="bo">Bỏ bản sửa</button><button class="u-btn" data-s="xong">Xong</button>`;
    t.onclick = e => {
      const b = e.target.closest('[data-s]'); if (!b) return; const a = b.dataset.s;
      if (a === 'tudong') { delete C.vat[k]; C.luuLocal(); U.toast('Nút này dùng lại bố cục tự động.', 'a'); }
      else if (a === 'luu') { C.luuLocal(); const j = JSON.stringify(C.vat, null, 1), l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([j], { type: 'application/json' })); l.download = 'vat.json'; l.click(); U.toast('Đã tải vat.json: chép đè demo/anh_nen/vat.json để giữ lâu.', 'a'); }
      else if (a === 'bo') { try { localStorage.removeItem(KEYS); } catch (e2) { } C.vat = JSON.parse(JSON.stringify(C.vatFile || {})); U.toast('Đã bỏ bản sửa cục bộ.', 'a'); }
      else if (a === 'xong') return C.suaBat(false);
      C.sig = ''; veSuaHub(); U.ve();
    };
  }
  function veSua() {
    if (cauCanh().kind === 'hub') return veSuaHub();
    const cc = cauCanh(), t = U.el.sua, L = C.vat[cc.skey] || [], v = C.suaSel != null ? L[C.suaSel] : null;
    t.innerHTML = `<b>Sửa vật: ${esc(cc.skey || '(chưa là cảnh bên trong)')}</b><span class="m" style="color:#7a6648">Shift + kéo = dời · Shift + kéo góc xanh = đổi cỡ</span>` +
      `<button class="u-btn" data-s="them">+ Thêm</button>${v ? `<span>«${esc(v.ten)}» [${esc(v.hanh_dong.join(','))}]</span><button class="u-btn" data-s="doi">Đổi tên/hành động</button><button class="u-btn" data-s="xoa">Xoá</button>` : ''}` +
      `<button class="u-btn son" data-s="luu">Tải vat.json</button><button class="u-btn" data-s="in">In console</button><button class="u-btn" data-s="bo">Bỏ bản sửa</button><button class="u-btn" data-s="xong">Xong</button>`;
    t.onclick = e => {
      const b = e.target.closest('[data-s]'); if (!b || !cc.skey) return; const a = b.dataset.s, arr = C.vat[cc.skey] = C.vat[cc.skey] || [];
      if (a === 'them') { arr.push({ id: 'vat' + (arr.length + 1), ten: 'Vật mới', x: 0.5, y: 0.5, w: 0.15, h: 0.15, hanh_dong: ['viec'] }); C.suaSel = arr.length - 1; C.luuLocal(); }
      else if (a === 'xoa' && v) { arr.splice(C.suaSel, 1); C.suaSel = null; C.luuLocal(); }
      else if (a === 'doi' && v) { const n = prompt('Tên vật', v.ten); if (n) v.ten = n; const h = prompt('Hành động (khoá DD_ACT, cách nhau dấu phẩy; có thể @do_hoi, @nghi, @yq)', v.hanh_dong.join(',')); if (h !== null) v.hanh_dong = h.split(',').map(s => s.trim()).filter(Boolean); const tb = prompt('Tab (để trống nếu không chia tab)', v.tab || ''); if (tb !== null) { if (tb) v.tab = tb; else delete v.tab; } C.luuLocal(); }
      else if (a === 'luu') { C.luuLocal(); const j = JSON.stringify(C.vat, null, 1), l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([j], { type: 'application/json' })); l.download = 'vat.json'; l.click(); U.toast('Đã tải vat.json: chép đè vào demo/anh_nen/vat.json', 'a'); }
      else if (a === 'in') { console.log(JSON.stringify(C.vat)); U.toast('Đã in vat.json ra console.', 'a'); }
      else if (a === 'bo') { try { localStorage.removeItem(KEYS); } catch (e2) { } C.vat = JSON.parse(JSON.stringify(C.vatFile || {})); C.suaSel = null; U.toast('Đã bỏ bản sửa cục bộ.', 'a'); }
      else if (a === 'xong') return C.suaBat(false);
      C.sig = ''; veSua(); U.ve();
    };
  }
  U.canh.sua = veSua;
})();
