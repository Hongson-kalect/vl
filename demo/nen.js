// Ảnh nền cảnh cho demo: bấm điểm (khu) -> nền lớn của điểm + ghim địa điểm; bấm địa điểm -> nền cảnh bên trong để NPC xuất hiện.
// Ảnh: anh_nen/<nut|thelucl|trong>/<khoá>.webp (xuất bởi tools/anh/t236_xuat_nen_demo.py); danh sách khoá ở anh_nen/index.js (window.NEN).
(function () {
  const NEN = window.NEN || { nut: [], thelucl: [], trong: [] };
  const has = (t, k) => (NEN[t] || []).indexOf(k) >= 0;
  const NEN2 = window.NEN2 || { ghim: { nut: [], tl: [], vy: [], bicanh: [], ditich: [] }, vy: [], vy_nhom: {}, bicanh: [], ditich: [] };
  // Ghim trên bản đồ: vùng yêu thú theo nhóm địa hình; nút thuộc tầng C0/C1 dùng ghim trụ sở thế lực; còn lại theo (khuôn, nước).
  window.mapGhim = function (n, cx, cy, all, here) {
    let f = null;
    if (n.tier === 'VY') { const g = NEN2.vy_nhom[n.id]; if (g && NEN2.ghim.vy.indexOf(g) >= 0) f = 'vy_' + g; }
    else {
      if (n.tang === 'C0' || n.tang === 'C1') { const t = (n.the_luc || []).find(x => /^C[01]-/.test(x) && NEN2.ghim.tl.indexOf(x) >= 0); if (t) f = 'tl_' + t; }
      if (!f) { const dd = DATA.dia_diem && DATA.dia_diem[n.id]; const k = dd && (dd.khuon + '_' + n.quoc_gia); if (k && NEN2.ghim.nut.indexOf(k) >= 0) f = 'nut_' + k; }
    }
    if (!f) return '';
    const base = { T1: 30, T2: 23, T3: 17, T4: 12, KDB: 21, VY: 26 }[n.tier] || 16, s = base * (all ? 0.75 : 1.1) * (here ? 1.35 : 1);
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
    if (has('trong', id)) return { tab: 'trong', key: id };
    let base = null;
    if (id.indexOf('dt:') === 0) { const s = id.slice(3).replace(/DP-[A-Z]{2}-\d+|c\d__?|c\d+__/g, ''); const r = RULES.find(x => x[0].test(s)); base = r ? r[1] : null; }
    if (!base || !has('trong', base)) base = NHOM_BASE[d.nhom];
    return base && has('trong', base) ? { tab: 'trong', key: base } : null;
  }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  window.drawScene = function () {
    const box = document.getElementById('scenebox'); if (!box) return;
    const n = NODE[S.node], k = ddKhu(); let src = null, cur = null;
    if (n.tier === 'VY') { if (NEN2.vy.indexOf(n.id) >= 0) src = 'anh_nen/vy/' + n.id + '.webp'; }
    else if (S.dd === 'hub' || !S.dd) { const key = nutKey(k.khuon, n.quoc_gia); if (key) src = 'anh_nen/nut/' + key + '.webp'; }
    else { cur = k.dia_diem.find(x => x.id === S.dd); const r = cur && locScene(cur); if (r) src = 'anh_nen/' + r.tab + '/' + r.key + '.webp'; }
    if (!src) { box.style.display = 'none'; return; }
    box.style.display = '';
    let h = `<h3>${cur ? esc(cur.ten) + ' <span class="m">· ' + esc(n.ten) + '</span>' : esc(n.ten) + (n.tier === 'VY' ? ' <span class="m">· vùng yêu thú</span>' : ' <span class="m">· Phố chính — bấm ghim để vào địa điểm</span>')}</h3><div class="scene" style="background-image:url('${src}')">`;
    if (!cur) {
      const vis = k.dia_diem.filter(d => ddLo(d)).slice(0, 18);
      vis.forEach((d, i) => { const x = 9 + (i % 6) * 16.5, y = 10 + Math.floor(i / 6) * 10.5, ok = ddQuyen(d).ok; h += `<button class="pin${ok ? '' : ' lock'}" data-dd="${esc(d.id)}" style="left:${x}%;top:${y}%" title="${esc(d.ten)}">${ok ? '' : '🔒 '}${esc(d.ten)}</button>`; });
    } else {
      h += '<button class="pin back" data-dd="hub" style="left:12%;top:4%">⟵ Phố chính</button>';
      const q = cur.npc || cur.npc_cs; if (q) h += `<span class="chip q" style="left:50%;top:66%">quầy: ${esc(q.chuc_vu || q)}</span>`;
    }
    const here = NPCS.filter(p => p.node === S.node).slice(0, 8);
    here.forEach((p, i) => { const x = 10 + (i % 4) * 26, y = 74 + Math.floor(i / 4) * 12; h += `<button class="chip" data-np="${p.id}" style="left:${x}%;top:${y}%" title="${esc(p.ten)} · ${esc(p.cv || '')}">${esc(p.ten)}</button>`; });
    document.getElementById('scene').innerHTML = h + '</div>';
  };
})();
