/* NPC -> bộ chân dung (spec cho Ghep). Cần chan_dung/goi.js + ghep.js + chan_dung/cv_role.json (nạp qua chan_dung/cv_role.js).
   NpcCD.gan(p): đặt p.gioi, p.tuoi ('lon'|'lao'), p.cd = {spec, lui} cố định theo hash(id, seed). NPC: ô nhớ hiển thị, không vào bản lưu và trạng thái thế giới (dựng lại y hệt); nhân vật chính thì lưu.
   NpcCD.thongKe(list) -> số NPC phải lùi role. Giao diện: <span class="cdp" data-cd="<id|nv>" data-k="bust|full|toan"> tự được thay bằng ảnh ghép (MutationObserver). */
(function () {
  const CD = window.CD, CR = window.CV_ROLE; if (!CD || !CR) { console.warn('NpcCD: thiếu gói chân dung / cv_role'); return; }
  const strHash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const mkRng = (a) => { let s = a >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const pickOf = (r, a) => a[Math.floor(r() * a.length)];
  const NU = /(^|[\s\/(])(bà|cô|nữ)([\s\/)]|$)|phi tần|cung nữ|ni cô|nha hoàn|phu nhân|tiểu thư|quý phi|thánh nữ/i;
  const NAM = /thái giám|tăng|phương trượng|hoạt phật|sa di|huynh|hãn|vương gia|thái tử|hoàng đế|tiêu đầu|đại sư phụ/i;
  const LAO = /trưởng lão|tộc lão|gia lão|đại tế|thái thượng|phương trượng|hoạt phật|đại sư phụ|tù trưởng|tộc trưởng|chưởng môn|giáo chủ|bang chủ|chân nhân|danh y|đại vu|pháp vương|đại hãn/i;
  const HOI = /hòa thượng|tăng|sa di|hành giả|phương trượng|trụ trì|ni cô|thủ tọa|hoạt phật/i;      // đầu trọc
  const STY = { nam: { b: ['khoi_cao', 'duoi_ngua_cao', 'duoi_ngua_dai', 'duoi_ngua_lech', 'duoi_thap', 'cot_thap', 'thang_dai', 'tang', 'thang_vai', 'bay'], f: ['chia73', 'hotran', 'hotran_gon', 'toc_xoa', 'mai_xeo', 'user9', 'user10'] },
                nu: { b: null, f: null } };      // nữ: dùng hết (trừ kiểu thuần nam không cần loại)
  const byRole = {}, ofGT = {}; CD.d.outfit.forEach(o => { const t = o.tags, g = t.gioi, a = t.tuoi === 'lao' ? 'lao' : 'lon'; (byRole[t.role + '|' + g + '|' + a] = byRole[t.role + '|' + g + '|' + a] || []).push(o); (ofGT[g + '|' + a] = ofGT[g + '|' + a] || []).push(o); });
  const nhomOf = {}; CR.nhom.forEach(g => g.forEach(r => nhomOf[r] = g));
  const roleOf = cv => (CR.map[cv] || { role: 'dan_thuong' }).role;
  function gioiTuoi(p, r) {
    const cv = p.cv || '', gioi = p.gioi || (NU.test(cv) ? 'nu' : NAM.test(cv) ? 'nam' : r() < 0.36 ? 'nu' : 'nam'), tuoi = p.tuoi || (LAO.test(cv) ? (r() < 0.75 ? 'lao' : 'lon') : r() < 0.08 ? 'lao' : 'lon');
    return { gioi, tuoi };
  }
  function chonOutfit(role, g, a, r) {
    const tries = [[role, 0]]; (nhomOf[role] || []).forEach(x => x !== role && tries.push([x, 1])); if (role !== 'dan_thuong') tries.push(['dan_thuong', 2]);
    for (const [ro, lv] of tries) { const L = byRole[ro + '|' + g + '|' + a]; if (L && L.length) return [pick2(L, r), lv]; }
    const L = ofGT[g + '|' + a]; if (L && L.length) return [pick2(L, r), 3];
    const L2 = ofGT[g + '|' + (a === 'lao' ? 'lon' : 'lao')]; return [pick2(L2 || CD.d.outfit, r), 4];
  }
  const pick2 = (L, r) => { const w = L.map(o => (o.tags.pose === 'khoanh_tay' || o.tags.pose === 'tay_buong') ? 3 : 1), tot = w.reduce((a, b) => a + b, 0); let x = r() * tot; for (let i = 0; i < L.length; i++) { x -= w[i]; if (x <= 0) return L[i]; } return L[L.length - 1]; };
  function lap(p, g, t, r) {
    const role = roleOf(p.cv || ''), faces = CD.faces.filter(f => f.gender === g && (t === 'lao' ? f.age === 'lao' : f.age !== 'lao')), f = pickOf(r, faces.length ? faces : CD.faces.filter(f => f.gender === g));
    const [o, lv] = chonOutfit(role, g, t, r), pk = k => { const L = CD.d[k], F = L.filter(d => !d.gh || d.gh.includes(g)); return pickOf(r, F.length ? F : L).id; }, hairs = (k, ty) => { const L = CD.d[k], s = STY[g] && STY[g][ty === 'hair_back' ? 'b' : 'f'], F0 = L.filter(d => !d.gh || d.gh.includes(g)), F1 = s ? F0.filter(d => s.includes(d.style)) : F0, F = F1.length ? F1 : (s ? L.filter(d => s.includes(d.style)) : L); return pickOf(r, F.length ? F : L).id; };
    const hoi = HOI.test(p.cv || '') || role === 'hoa_thuong' || role === 'ni_co';
    const spec = { face: f.code, eyes: pk('eyes'), brows: pk('brows'), nose: pk('nose'), mouth: pk('mouth'), hairBack: hoi ? null : hairs('hair_back', 'hair_back'), hairFront: hoi ? null : hairs('hair_front', 'hair_front'), outfit: o.id, beard: null, hairColor: t === 'lao' ? (r() < 0.5 ? '#9aa0a8' : '#e8e8e8') : null };
    if (g === 'nam' && CD.d.face_beard.length && r() < (t === 'lao' ? 0.4 : 0.25)) spec.beard = pk('face_beard');
    { const dr = r(), W = o.tags.role && /(tho_|dan_thuong|ngu_dan|tho_san|thuy_thu|binh_linh|khat_cai|du_muc|tieu_nhi|phu$|tieu_su|vo_si|bo_toc)/.test(o.tags.role) ? [0.3, 1, 2, 3, 3, 1.6] : /(hoang_toc|thai_giam|ni_co|dao_si|thu_sinh|giao_do|doc_su|quan_van|quan_lai|y_su)/.test(o.tags.role || '') ? [1.2, 3, 3, 1.5, 0.6, 0.2] : [0.5, 2, 3, 3, 1.8, 0.7]; let x = dr * W.reduce((a, b) => a + b, 0), da = 0; for (let i = 0; i < W.length; i++) { x -= W[i]; if (x <= 0) { da = i; break; } } spec.da = da; }
    return { spec, lui: lv, role: o.tags.role };
  }
  function gan(p, lai) {
    const r = mkRng(strHash(p.id) ^ Math.imul((p.coDinh ? 1 : window.NPC_SEED || 1) + (p.cdSeed || 0) * 7919, 2654435761)), gt = gioiTuoi(p, r); p.gioi = gt.gioi; p.tuoi = gt.tuoi;
    if (!p.cd || lai) { const cd = lap(p, p.gioi, p.tuoi, r); if (typeof NPCS !== 'undefined' && NPCS[p.id] === p) Object.defineProperty(p, 'cd', { value: cd, writable: true, configurable: true, enumerable: false }); else p.cd = cd; } return p.cd;
  }
  function thongKe(list) { const c = [0, 0, 0, 0, 0]; list.forEach(p => c[(p.cd || gan(p)).lui]++); return { tong: list.length, dung: c[0], lui_nhom: c[1], lui_dan_thuong: c[2], lui_cung_gioi_tuoi: c[3], lui_khac_tuoi: c[4] }; }

  // ---- thay SVG dự phòng bằng ảnh ghép ----
  const url = new Map(), extra = {};      // extra: đối tượng giả (nhân vật chính, thẻ chọn nhân vật) đăng ký bằng NpcCD.reg
  const reg = p => { const k = 'x' + p.id; extra[k] = p; if (!p.cd) gan(p); return k; };
  async function fill(el) {
    if (el.dataset.ok || !window.Ghep) return; el.dataset.ok = '1'; const id = el.dataset.cd, k = el.dataset.k || 'bust', npc = extra[id] || (typeof NPCS !== 'undefined' && NPCS.find(p => String(p.id) === id)); if (!npc) return;
    const cd = npc.cd || gan(npc), key = id + '|' + JSON.stringify(window.Ghep2 ? Ghep2.chon(npc) : cd.spec) + '|' + k;   let u = url.get(key);   // khoá đệm theo đúng bộ lớp sẽ vẽ
    if (!u) { const cv = window.Ghep2 ? await Ghep2.ve(npc, k) : await Ghep.chanDung(cd.spec, k, k === 'full' ? 300 : 180); u = cv.toDataURL('image/webp', 0.9); url.set(key, u); }
    // ảnh liền khối (Ghep2 .lien) người nhỏ hơn bộ ghép trong cùng khung: đánh dấu để khung thoại phóng lên (ui/cuon.css)
    el.classList.toggle('lien', k === 'toan' && !!(window.Ghep2 && Ghep2.chon(npc).lien));
    // «toan» (cả người): hiện trọn trong khung, đứng sát đáy; chân dung thì lấp đầy khung
    el.innerHTML = `<img src="${u}" alt="" style="width:100%;height:100%;object-fit:${k === 'toan' ? 'contain;object-position:50% 100%' : 'cover;object-position:50% 0'};display:block">`;
  }
  const scan = root => (root.querySelectorAll ? root.querySelectorAll('.cdp:not([data-ok])') : []).forEach(fill);
  new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.classList && n.classList.contains('cdp')) fill(n); scan(n); } }); }).observe(document.documentElement, { childList: true, subtree: true });
  window.NpcCD = { reg, gan, thongKe, scan, roleOf, lap, mkRng, strHash };
})();
