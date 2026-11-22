"""t197: một lần — vá demo.js cho (1) vùng yêu thú (khu loại VY), (2) khu do sự kiện sinh theo cách mới (mo_khu), (3) hiệu ứng tru_bac của sự kiện địa phương. Chạy lại an toàn."""
P = r'D:\Code\Game\demo\demo.js'
s = open(P, encoding='utf8').read()
if 'taoKhuAn' in s:
    print('đã vá'); raise SystemExit

def rep(old, new, count=1):
    global s
    assert old in s, old[:80]
    s = s.replace(old, new, count)

rep("(s.yeu_cau.thuc_the_nhiem_vu || 'kẻ địch')", "(({ yeu_thu: 'hung thú', npc_truy_sat: 'kẻ truy sát', kiem_khach: 'kiếm khách' })[s.yeu_cau.thuc_the_nhiem_vu] || s.yeu_cau.thuc_the_nhiem_vu || 'kẻ địch')")  # TEN_DICH
# ---- hiệu ứng mới: trừ bạc theo giá nền ----
rep("    case 'bac_theo_dai': {", "    case 'tru_bac': { const v = Math.round(DATA.gia_base[dai(S.nac)] * (t.he_so || 0.1)); const pay = Math.min(S.bac, v); S.bac -= pay; L.push(['b', `Chi ${pay} bạc`]); break; }\n    case 'bac_theo_dai': {")

# ---- taoNpc: bỏ qua vùng thú; lưu bộ tên đã dùng ----
rep("used = new Set(), TK = Object.keys(TINH); let id = 0;", "used = (window.TEN_USED = new Set()), TK = Object.keys(TINH); let id = 0;")
rep("  nodes.forEach((n, ni) => {\n    for (let j = 0; j < 4; j++) {", "  nodes.forEach((n, ni) => {\n    if (n.tier === 'VY') return;   // vùng yêu thú: không có NPC cư dân\n    for (let j = 0; j < 4; j++) {")
rep("if (ni % 4 === 0 && ni + 1 < nodes.length) REL[", "if (ni % 4 === 0 && ni + 1 < nodes.length && nodes[ni + 1].tier !== 'VY') REL[")

# ---- TANG, eligible: vùng yêu thú ----
rep("const TANG = { 'Trấn': ['T3'],", "const TANG = { 'Vùng yêu thú': ['KDB'], 'Trấn': ['T3'],")
rep("    if (k.vung_yeu_thu) return false;", "    if (k.vung_yeu_thu) { if (!(n.tier === 'VY' && (k.vung_yeu_thu.includes('*') || k.vung_yeu_thu.includes(n.vy)))) return false; }\n    else if (n.tier === 'VY' && (k.loai_nut || k.dia_tang)) return false;")

# ---- trận đánh / chiến lợi theo thú của vùng ----
old = s[s.index("function ddTranThu(kho, ten) {"):s.index("const DD_ACT = [")]
new = '''function ddTranThu(kho, ten) {
  if (!ddHP()) { log('Khí huyết dưới 50%: không nên liều (hãy chữa thương hoặc nghỉ).', 'b'); return null; }
  const z = NODE[S.node]; let lv;
  if (z.tier === 'VY') { const sp = pick(z.loai_thu); ten = sp.ten; const f = { de: 0.75, vua: 1, kho: 1.1, rat_kho: 1.25 }[kho] || 1; lv = Math.max(1, Math.round(sp.nac * f)); log(`Gặp ${sp.ten} (bậc ${sp.bac}, tương đương nấc ${sp.nac}).`, 'm'); }
  const r = battle(kho, ten, lv); S.hp = Math.round(S.hp); return r;
}
'''
s = s.replace(old, new)
rep("function ddLoot(nhom, ghi) { const dd = dai(S.nac);", "function ddLoot(nhom, ghi) { const z = NODE[S.node]; const dd = z.tier === 'VY' ? Math.min(5, Math.max(1, z.bac || 1)) : dai(S.nac);")

# ---- khu do sự kiện sinh (mo_khu) ----
KHU = r'''
// ---------- Khu do sự kiện sinh: dự trữ từ đầu ván, mở khi sự kiện đạt bước mo_khu (60, 68) ----------
S.khu_an = {};
function taoKhuAn(seed) {
  let sv = (((seed >>> 0) || 1) ^ 0x9e3779b9) >>> 0; const rg = () => { sv = (sv * 1664525 + 1013904223) % 4294967296; return sv / 4294967296; };
  const chon = [];
  (DATA.khu_do_su_kien || []).forEach(k => {
    const cells = k.o_hop_le_dai_chu.slice(); let o = null;
    for (let i = 0; i < 400 && !o; i++) { const c = cells[Math.floor(rg() * cells.length)]; if (chon.every(p => Math.hypot(p[0] - c[0], p[1] - c[1]) >= k.quy_tac_vi_tri.cach_khu_moi)) o = c; }
    chon.push(o); S.khu_an[k.id] = { id: k.id, ten: k.ten, loai: 'Thôn', x: o[0], y: o[1], tang: 'C4', chu_nut: [], thu_linh: null, moi_truong: ['đồng bằng', 'rừng'], the_luc: [],
      tuong_tac: 'Làng dựng bởi dân tị nạn; quán, nhà trưởng thôn, ruộng và bãi quanh.', tier: 'T4', quoc_gia: k.quoc_gia, su_kien: k.su_kien, mo: false };
  });
}
function taoNpcNut(n) {
  const chv = DATA.chuc_vu, TK = Object.keys(TINH), used = window.TEN_USED || new Set(), ni = DATA.ban_do.nut.length; let id = NPCS.length;
  for (let j = 0; j < 4; j++) {
    const vo = j === 3, cv = vo ? VO[ni % VO.length] : 'Dân làng'; const tinh = []; while (tinh.length < 2) { const t = pick(TK); if (!tinh.includes(t)) tinh.push(t); }
    NPCS.push({ id: id++, ten: taoTen(rnd, used, n.quoc_gia), cv, k: null, node: n.id, vo, tinh, hc: 0, th: 0, bt: 0, biet: {}, ap: { lam_viec: 0, tu_luyen: 0, di_cho: 0, tuan_tra: 0, nghi: 0, di_lai: 0 },
      nen: { lam_viec: 1.2, tu_luyen: vo ? 0.2 : 0.7 + rnd() * 0.8, di_cho: 0.5 + rnd() * 0.6, tuan_tra: 0.2, nghi: 0.6, di_lai: vo ? 0.02 : 0.15 + rnd() * 0.25 }, hanh: '', c: 0, qua: 0, nac: 3 + (ni % 9) });
  }
  const a = NPCS[NPCS.length - 4], b = NPCS[NPCS.length - 3]; REL[relKey(a.id, b.id)] = 'ban';
}
function moKhu(id) {
  const n = S.khu_an[id]; if (!n || n.mo) return; n.mo = true;
  const ds = DATA.ban_do.nut.filter(m => m.id !== n.id && m.tier !== 'VY').sort((a, b) => Math.hypot(a.x - n.x, a.y - n.y) - Math.hypot(b.x - n.x, b.y - n.y)).slice(0, 2);
  DATA.ban_do.nut.push(n); NODE[n.id] = n;
  ds.forEach(m => { const km = Math.max(40, Math.round(Math.hypot(m.x - n.x, m.y - n.y) * 30)); DATA.ban_do.canh.push({ a: n.id, b: m.id, km }); (ADJ[n.id] = ADJ[n.id] || {})[m.id] = km; (ADJ[m.id] = ADJ[m.id] || {})[n.id] = km; });
  DATA.dia_diem[n.id] = { khuon: 'thon', dia_diem: JSON.parse(JSON.stringify(DATA.khuon_thon)), canh: [] }; taoNpcNut(n);
  log(`Một khu mới hiện ra trên bản đồ: ${n.ten} (nối với ${ds.map(m => m.ten).join(', ')}).`, 'a');
}
taoKhuAn(1);
'''
rep("taoNpc(1);\n", "taoNpc(1);\n" + KHU, 1)
rep("if (s.loai === 'ket_thuc') return tiep(null); tiep(s.tiep); };", "if (s.loai === 'mo_khu') moKhu(s.yeu_cau && s.yeu_cau.khu_do_su_kien); if (s.loai === 'ket_thuc') return tiep(null); tiep(s.tiep); };")
rep("    apAll(s.thuong_buoc, dd.ev); if (s.loai === 'den_vi_tri')", "    if (s.loai === 'mo_khu') moKhu(s.yeu_cau && s.yeu_cau.khu_do_su_kien);\n    apAll(s.thuong_buoc, dd.ev); if (s.loai === 'den_vi_tri')")

# ---- giao diện vùng yêu thú ----
rep("function nhanRa() {\n  const n = NODE[S.node];", "function nhanRa() {\n  const n = NODE[S.node];\n  if (n.tier === 'VY') { const kn = n.nac_khuyen_nghi; log(`Vùng yêu thú (bậc ${n.bac}): ${n.loai_thu.map(t => t.ten).join(', ')}. Khuyến nghị nấc ${kn}+.${S.nac < kn - 2 ? ' Dấu hiệu rất nguy hiểm (xương thú, dấu vuốt): bạn còn yếu, nên lùi.' : S.nac < kn ? ' Hãy cẩn thận.' : ''}`, S.nac < kn - 2 ? 'b' : 'a'); }")
rep("  const n = NODE[S.node]; let h = `<h3>${n.ten}</h3><div class=\"m\">${n.loai} · tầng chủ nút", "  const n = NODE[S.node]; let h = n.tier === 'VY' ? `<h3>${n.ten}</h3><div class=\"m\">Vùng yêu thú · ${n.loai_vung === 'vo_chu' ? 'vô chủ' : 'trong nước'} · bậc ${n.bac} · khuyến nghị nấc ${n.nac_khuyen_nghi}+</div><p>${(n.loai_thu || []).map(t => `<b>${t.ten}</b> (bậc ${t.bac}): ${t.canh_bao}`).join('<br>')}</p>` : `<h3>${n.ten}</h3><div class=\"m\">${n.loai} · tầng chủ nút")
# nhãn + vẽ vùng
rep("nds.forEach(n => { const here = n.id === S.node, adj = !!(ADJ[S.node] && ADJ[S.node][n.id]); h += `<g class=\"node${here ? ' here' : ''}${adj ? ' adj' : ''}\" data-id=\"${n.id}\">",
    "nds.forEach(n => { if (n.tier === 'VY') h += `<circle class=\"vyr\" cx=\"${sx(n.x)}\" cy=\"${sy(n.y)}\" r=\"${(n.r || 3) * 360 / (x1 - x0)}\"/>`; });\n  nds.forEach(n => { const here = n.id === S.node, adj = !!(ADJ[S.node] && ADJ[S.node][n.id]); h += `<g class=\"node${here ? ' here' : ''}${adj ? ' adj' : ''}${n.tier === 'VY' ? ' vy' : ''}\" data-id=\"${n.id}\">")
open(P, 'w', encoding='utf8').write(s)

H = r'D:\Code\Game\demo\index.html'
t = open(H, encoding='utf8').read()
if '.vyr' not in t:
    t = t.replace('.dd .btn{padding:2px 7px;font-size:12px}', '.dd .btn{padding:2px 7px;font-size:12px}\n.vyr{fill:rgba(201,96,79,.10);stroke:rgba(201,96,79,.35);stroke-dasharray:3 3}.node.vy circle{fill:#5a2a22;stroke:#c9604f}', 1)
    open(H, 'w', encoding='utf8').write(t)
print('đã vá demo.js + index.html')
