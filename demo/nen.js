// Ảnh nền cảnh cho demo.
//  - Bản đồ thế giới: ảnh nền giảm sáng (anh_nen/ban_do_the_gioi.webp) + ghim (mapGhim).
//  - Bấm điểm -> "bản đồ bên trong điểm": nền lớn của điểm + icon các địa điểm đặt quanh Phố chính, đường chấm nối, số NPC ở từng nơi.
//  - Bấm địa điểm -> cảnh bên trong (nền) + NPC thuộc địa điểm đó (NPC tính theo ĐỊA ĐIỂM NHỎ, không phải cả điểm lớn).
// Ảnh do tools/anh/t236_xuat_nen_demo.py và t239_xuat_ghim_demo.py xuất; danh sách khoá ở anh_nen/index.js (NEN) và index2.js (NEN2).
(function () {
  const NEN = window.NEN || { nut: [], thelucl: [], trong: [] };
  const NEN2 = window.NEN2 || { ghim: { nut: [], tl: [], vy: [], bicanh: [], ditich: [] }, vy: [], vy_nhom: {}, bicanh: [], ditich: [], dd: [] };
  const has = (t, k) => (NEN[t] || []).indexOf(k) >= 0;
  // Ghim trên bản đồ: vùng yêu thú theo nhóm địa hình; nút thuộc tầng C0/C1 dùng ghim trụ sở thế lực; còn lại theo (khuôn, nước).
  window.mapGhim = function (n, cx, cy, all, here) {
    let f = null;
    if (n.tier === 'VY') { const g = NEN2.vy_nhom[n.id]; if (g && NEN2.ghim.vy.indexOf(g) >= 0) f = 'vy_' + g; }
    else {
      if (n.tang === 'C0' || n.tang === 'C1') { const t = (n.the_luc || []).find(x => /^C[01]-/.test(x) && NEN2.ghim.tl.indexOf(x) >= 0); if (t) f = 'tl_' + t; }
      if (!f) { const dd = DATA.dia_diem && DATA.dia_diem[n.id]; const k = dd && (dd.khuon + '_' + n.quoc_gia); if (k && NEN2.ghim.nut.indexOf(k) >= 0) f = 'nut_' + k; }
    }
    if (!f) return '';
    const base = { T1: 24, T2: 17, T3: 12, T4: 8, KDB: 16, VY: 20 }[n.tier] || 12, s = base * (all ? 0.7 : 1) * (here ? 1.3 : 1);
    return `<image href="anh_nen/ghim/${f}.webp" x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" style="pointer-events:none"/>`;
  };
  const NHOM_BASE = { dv: 'phuong_thi', cq: 'nha_mon', tl: 'dai_sanh', tu: 'noi_tu_luyen', ct: 'xuong_che_tac', dc: 'ben_tau', hd: 'vung_ngoai' };
  // Địa điểm đặc thù (id 'dt:...') -> loại cảnh chung; thứ tự = ưu tiên
  const RULES = [
    [/cho_|quay_tin|dau_gia|tien_trang|kho_tieu|kho_tien|kho_van_bao|bao_cat_cho_den/, 'phuong_thi'],
    [/nha_lao|chieu_nguc|^lao|gam_lao/, 'nha_lao'],
    [/lo_duc|lo_rien/, 'tiem_ren'],
    [/xuong|dan_phong|lo_dan|duoc_vuong_cac|doc_co_vien|hoa_luyen|noi_ngu_doc/, 'xuong_che_tac'],
    [/dia_pha_mo|kho_khoang|mo_ngoc|^mo_/, 'mo'],
    [/^kho|_kho|kho_/, 'kho_vat_tu'],
    [/ben_|thuyen|hoa_tieu|ham_doi|cau_ben|hai_quan|thuy_|hac_do/, 'ben_tau'],
    [/luan_kiem|dai_vo|la_han_tran|mac_mon|kiem_ho/, 'dien_vo_truong'],
    [/vo_duong|van_kiem|bat_nha|la_han_duong/, 'vo_duong'],
    [/duoc_duong|vu_y|duoc_vien|cung_duong/, 'y_duong'],
    [/tang_kinh|tang_gia|kho_ho_so|kiem_trung/, 'tang_kinh_cac'],
    [/dia_dao|loi_thoat|cong_bang_phach|ham_am|ham_bang|ham_dam|ham_tru/, 'cua_vao_an'],
    [/cu_nham|da_lang|hoa_son|cot_than|dat_ma/, 'noi_tu_luyen'],
    [/thap_lam|bai_chien|huyet_quan|hang_dong|luong_son/, 'vung_ngoai'],
    [/leu|dai_truong|doanh|vuong_dinh|quan_su|muu_si|chuong_lang/, 'sanh_chinh'],
    [/hoang_cung|vuong_phu|thai_tu|huyen_anh_ve_phu|dai_sanh|chinh_dien|chuong_mon|ho_son|phuong_truong|giao_chu|ma_than|ho_phap|dien|sanh|phu_|_phu$|tong_da|truyen_cong|tri_su|bat_dai|trang_vien|hang_o|hoi_dong|thanh_nu|dai_vu_su|te_ty|lang_do|cung_phu/, 'dai_sanh'],
  ];
  function nutKey(khuon, quoc) {
    const k = khuon + '_' + quoc; if (has('nut', k)) return k;
    return (NEN.nut || []).find(x => x.indexOf(khuon + '_') === 0) || null;
  }
  function locScene(d) {
    const id = d.id;
    if (id.indexOf('vp:') === 0) { const f = id.slice(3); if (has('thelucl', f)) return { tab: 'thelucl', key: f }; return has('trong', 'van_phong_the_luc') ? { tab: 'trong', key: 'van_phong_the_luc' } : null; }
    if (id === 'nha_rieng') return has('trong', 'khu_de_tu') ? { tab: 'trong', key: 'khu_de_tu' } : null;
    if (has('trong', id)) return { tab: 'trong', key: id };
    const AL = { tuu_lau: 'quan_tro', bai_dat: 'bai_tap', dau_truong: 'dien_vo_truong', cho_den_an: 'hac_thi', mieu: 'di_tich', nha_dan: 'nha_truong_thon', nghia_dia: 'di_tich', ruong_vuon: 'diem_thu_thap', ben_nuoc: 'ben_tau' };   // loại mới (84 §9.3) chưa có ảnh riêng: mượn ảnh loại gần nhất
    if (AL[id] && has('trong', AL[id])) return { tab: 'trong', key: AL[id] };
    let base = null;
    if (id.indexOf('dt:') === 0) { const s = id.slice(3).replace(/DP-[A-Z]{2}-\d+|c\d__?|c\d+__/g, ''); const r = RULES.find(x => x[0].test(s)); base = r ? r[1] : null; }
    if (!base || !has('trong', base)) base = NHOM_BASE[d.nhom];
    return base && has('trong', base) ? { tab: 'trong', key: base } : null;
  }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const bd = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  // Icon (ghim) của một địa điểm bên trong: văn phòng thế lực -> ghim trụ sở; còn lại theo loại cảnh chung
  function locIcon(d) {
    if (d.id === 'hub') return (NEN2.dd || []).indexOf('hub') >= 0 ? 'anh_nen/dd/hub.webp' : null;
    if (d.id.indexOf('vp:') === 0) { const f = d.id.slice(3); if (NEN2.ghim.tl.indexOf(f) >= 0) return 'anh_nen/ghim/tl_' + f + '.webp'; }
    const r = locScene(d); return r && r.tab === 'trong' && (NEN2.dd || []).indexOf(r.key) >= 0 ? 'anh_nen/dd/' + r.key + '.webp' : null;
  }
  // NPC thuộc ĐỊA ĐIỂM NHỎ: trùng chức vụ quầy -> theo từ khoá chức vụ -> nơi công cộng (ổn định theo id)
  const KW = [[/truong thon|ly truong/, ['nha_truong_thon']], [/thuong|ban hang|chu quan|hang rong|tap hoa|chu tiem/, ['phuong_thi', 'quan_tro']], [/y su|thay thuoc|duoc/, ['y_quan', 'duoc_cac', 'y_duong', 'duoc_vien']], [/tho ren|ren |luyen/, ['tiem_ren', 'xuong_che_tac']],
    [/linh|binh|ho ve|bo dau|nha dich|cam quan|gac/, ['cong', 'nha_mon', 'diem_nhiem_vu']], [/tri huyen|huyen lenh|quan |thu phu|thong phan/, ['nha_mon', 'diem_nhiem_vu']],
    [/de tu|vo su|chuong mon|truong lao|vo quan|giao dau/, ['vo_quan', 'vo_duong', 'dien_chinh', 'khu_de_tu', 'dien_vo_truong']], [/tang|kinh|thu sinh|van nhan/, ['tang_kinh_cac', 'cong_phap_cac']],
    [/thuyen|ben |hoa tieu/, ['ben_tau']], [/tho san|thu cung|tho moc|nong/, ['bai_ngoai', 'diem_thu_thap']]];
  window.npcLoc = function (p) {
    if (p.__loc && p.__ln === p.node && p.__lk === (p.k || '')) return p.__loc;
    const k = DATA.dia_diem && DATA.dia_diem[p.node], ds = ((k && k.dia_diem) || []).filter(d => (window.BIET && BIET.co && BIET.co(p.node) ? BIET.thayNoi(p, p.node, d) : d.hien !== 'an')); let id = 'hub';
    if (ds.length) {
      const cv = bd(p.cv), q = ds.find(d => { const x = d.npc || d.npc_cs; const c = x && (x.chuc_vu || x); return c && cv && bd(c) === cv; });
      if (q) id = q.id;
      else {
        const rule = KW.find(r => r[0].test(cv + ' ')); const hit = rule && rule[1].map(t => ds.find(d => d.id === t || d.id.replace(/^dt:/, '') === t || d.dong_vai === t || (d.gop || []).indexOf(t) >= 0)).find(d => d && (!window.CC || !CC.npcVao || CC.npcVao(p, d)));
        if (hit) id = hit.id;
        else { const pub = ['hub', 'quan_tro', 'phuong_thi', 'bai_ngoai', 'cong', 'dai_sanh', 'sanh_chinh'].filter(t => t === 'hub' || ds.some(d => d.id === t && (!window.CC || !CC.npcVao || CC.npcVao(p, d)))); id = pub[(p.id * 7 + 3) % pub.length]; }
      }
    }
    p.__loc = id; p.__ln = p.node; p.__lk = p.k || ''; return id;
  };
  const vangO = p => !!(window.TGO && TGO.vang(p)),   // 4.5: đang ở ngoài đường quanh nơi này thì không hiện trong nơi
    npcAt = id => { const k = DATA.dia_diem && DATA.dia_diem[S.node], gan = (k && k.gan) || {}; return NPCS.filter(p => p.node === S.node && !vangO(p) && (npcLoc(p) === id || gan[npcLoc(p)] === id)); };   // thế lực gắn vào dịch vụ: người đứng ở nơi chủ (dd/)
  // Bố cục địa điểm quanh Phố chính (vòng elip), cùng nhóm đứng gần nhau
  function layout(list) {
    const m = list.length, c1 = Math.min(6, m), c2 = Math.min(12, m - c1), c3 = m - c1 - c2, rings = [[22, 19, c1, 0], [34, 30, c2, 12], [43, 38, c3, 6]], pos = {}; let i = 0;
    rings.forEach(([rx, ry, c, off]) => { for (let j = 0; j < c; j++) { const a = (-90 + off + 360 * (j + 0.5) / c) * Math.PI / 180; pos[list[i++].id] = [Math.min(92, Math.max(8, 50 + rx * Math.cos(a))), Math.min(87, Math.max(14, 52 + ry * Math.sin(a)))]; } });
    pos.hub = [50, 52]; return pos;
  }
  function innerMap(n, k, src) {
    const vis = k.dia_diem.filter(ddLo).sort((a, b) => (a.nhom || '').localeCompare(b.nhom || '') || a.id.localeCompare(b.id)), pos = layout(vis);
    const all = [{ id: 'hub', ten: 'Phố chính', nhom: '' }].concat(vis); let svg = '', ic = '';
    vis.forEach(d => { const p = pos[d.id]; svg += `<line x1="50" y1="52" x2="${p[0]}" y2="${p[1]}"/>`; });
    (k.canh || []).forEach(c => { if (c.a === 'hub' || c.b === 'hub' || !pos[c.a] || !pos[c.b]) return; svg += `<line x1="${pos[c.a][0]}" y1="${pos[c.a][1]}" x2="${pos[c.b][0]}" y2="${pos[c.b][1]}" class="ph"/>`; });
    all.forEach(d => {
      const p = pos[d.id], src2 = locIcon(d), q = d.id === 'hub' ? { ok: true } : ddQuyen(d), nn = npcAt(d.id).length, big = d.id === 'hub';
      ic += `<button class="loc${big ? ' big' : ''}${S.dd === d.id ? ' cur' : ''}${q.ok ? '' : ' lock'}" data-dd="${esc(d.id)}" style="left:${p[0]}%;top:${p[1]}%" title="${esc(d.ten)}">${src2 ? `<img src="${src2}">` : '<span class="nof">◈</span>'}<span class="lb">${q.ok ? '' : '🔒 '}${esc(d.ten)}</span>${nn ? `<i class="bg">${nn}</i>` : ''}</button>`;
    });
    const sz = vis.length > 26 ? 'xs' : vis.length > 14 ? 'sm' : 'md';
    return `<div class="scene sz-${sz}" style="background-image:url('${src}')"><svg class="paths" viewBox="0 0 100 100" preserveAspectRatio="none">${svg}</svg>${ic}</div>`;
  }
  window.drawScene = function () {
    const box = document.getElementById('scenebox'); if (!box) return;
    const n = NODE[S.node], k = ddKhu(); let src = null, cur = null;
    if (n.tier === 'VY') { if (NEN2.vy.indexOf(n.id) >= 0) src = 'anh_nen/vy/' + n.id + '.webp'; }
    else if (S.dd === 'hub' || !S.dd) { const key = nutKey(k.khuon, n.quoc_gia); if (key) src = 'anh_nen/nut/' + key + '.webp'; }
    else { cur = k.dia_diem.find(x => x.id === S.dd); const r = cur && locScene(cur); if (r) src = 'anh_nen/' + r.tab + '/' + r.key + '.webp'; }
    if (!src) { box.style.display = 'none'; return; }
    box.style.display = '';
    const tit = cur ? esc(cur.ten) + ' <span class="m">· ' + esc(n.ten) + '</span>' : esc(n.ten) + (n.tier === 'VY' ? ' <span class="m">· vùng yêu thú</span>' : ' <span class="m">· bản đồ bên trong — bấm một địa điểm để vào</span>');
    let h = `<h3>${tit}</h3>`;
    if (window.avatarNpc) { const hubv = !cur, ls = hubv ? NPCS.filter(p => p.node === S.node && !vangO(p)) : npcAt(S.dd); const lname = p => { const l = npcLoc(p); const d = k.dia_diem.find(x => x.id === l); return d ? d.ten : 'Phố chính'; }; if (ls.length) h += '<div class="npcstrip">' + ls.map(p => `<button class="av${S.npc === p.id ? ' on' : ''}" data-np="${p.id}" title="${esc(p.ten)} · ${esc(p.cv || '')}"><span class="pic">${avatarNpc(p)}</span><b>${esc(p.ten)}</b><small>${esc(hubv ? lname(p) : (p.cv || ''))}</small></button>`).join('') + '</div>'; }
    if (!cur && k.dia_diem.length) h += innerMap(n, k, src);
    else {
      h += `<div class="scene" style="background-image:url('${src}')">`;
      if (cur) h += '<button class="pin back" data-dd="hub" style="left:12%;top:4%">⟵ Phố chính</button>';
      const q = cur && (cur.npc || cur.npc_cs); if (q) h += `<span class="chip q" style="left:50%;top:66%">quầy: ${esc(q.chuc_vu || q)}</span>`;
      if (window.cdFull && window.Ghep) npcAt(S.dd || 'hub').slice(0, 5).forEach((p, i) => { h += `<button class="stand${S.npc === p.id ? ' on' : ''}" data-np="${p.id}" style="left:${6 + i * 18}%" title="${esc(p.ten)} · ${esc(p.cv || '')}">${cdFull(p)}<small>${esc(p.ten)}</small></button>`; });
      else npcAt(S.dd || 'hub').slice(0, 8).forEach((p, i) => { const x = 10 + (i % 4) * 26, y = 74 + Math.floor(i / 4) * 12; h += `<button class="chip" data-np="${p.id}" style="left:${x}%;top:${y}%" title="${esc(p.ten)} · ${esc(p.cv || '')}">${esc(p.ten)}</button>`; });
      h += '</div>';
    }
    document.getElementById('scene').innerHTML = h;
  };
  window.NenAPI = { nutKey, locScene, locIcon, layout, npcAt, esc }; // cho giao diện point&click (demo/ui/canh.js)
})();
