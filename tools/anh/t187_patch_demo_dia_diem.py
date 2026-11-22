"""t187: một lần — thêm "đi trong khu" (địa điểm con, doc 59-62) vào demo/demo.js. An toàn chạy lại (bỏ qua nếu đã vá)."""
P = r'D:\Code\Game\demo\demo.js'
s = open(P, encoding='utf8').read()
if 'ddHtml' in s:
    print('đã vá'); raise SystemExit

JS = r'''
// ---------- Đi trong khu: địa điểm con (59, 61, 62) ----------
S.gio = 0; S.dd = 'hub'; S.dd_lo = {};
const DD_NHOM = { dv: 'dịch vụ', cq: 'chính quyền', tl: 'thế lực', tu: 'tu luyện', ct: 'chế tác', dc: 'di chuyển', hd: 'hoang dã' };
const ddKhu = () => (DATA.dia_diem && DATA.dia_diem[S.node]) || { khuon: '', dia_diem: [], canh: [] };
const ddKey = d => S.node + ':' + d.id;
const ddLo = d => d.hien !== 'an' || S.dd_lo[ddKey(d)];
const ddPhi = () => Math.max(10, Math.round(DATA.gia_base[dai(S.nac)] * 0.001));
function ddQuen() { return NPCS.some(p => !p.vo && p.node === S.node && (thaiDo(p) === 'tin_can' || thaiDo(p) === 'than_thien')); }
// Quyền vào: 'a|b' = một trong; 'a+b' = đủ cả; mỗi phần: cong_khai, thu_han, canh_gioi, thanh_vien, chuc_vu, tra_phi, quen, khong_gioi_han
function ddQuyen(d) {
  const lyDo = [];
  const part = p => {
    switch (p) {
      case 'cong_khai': case 'khong_gioi_han': return true;
      case 'thu_han': { const k = d.the_luc || (NODE[S.node].the_luc[0]); const q = k && S.qh[k]; if (q && q.th >= 30) { lyDo.push('thù hận quá cao với thế lực chủ'); return false; } return true; }
      case 'canh_gioi': if (S.nac < 5) { lyDo.push('cảnh giới chưa đủ (cần nấc 5+)'); return false; } return true;
      case 'thanh_vien': { const k = d.the_luc || (d.npc && d.npc.the_luc); const ok = k ? !!S.thanh_vien[k] : Object.keys(S.thanh_vien).length > 0; if (!ok) lyDo.push('cần là thành viên ' + (k ? FACT(k) : 'thế lực')); return ok; }
      case 'chuc_vu': lyDo.push('cần chức vụ trong thế lực (demo chưa có chức vụ)'); return false;
      case 'quen': { const ok = ddQuen(); if (!ok) lyDo.push('cần người quen dẫn vào (làm thân với một NPC ở đây)'); return ok; }
      case 'tra_phi': { const ok = S.bac >= ddPhi(); if (!ok) lyDo.push('không đủ bạc (' + ddPhi() + ')'); return ok; }
      default: return true;
    }
  };
  const ok = d.quyen_vao.split('|').some(g => { const sub = []; const r = g.split('+').every(p => part(p)); return r; });
  return { ok, lyDo: ok ? [] : [...new Set(lyDo)] };
}
function ddPath(tu, den) {
  const k = ddKhu(), g = {}; const add = (a, b, w) => { (g[a] = g[a] || {})[b] = Math.min(w, (g[a] || {})[b] || 1e9); (g[b] = g[b] || {})[a] = Math.min(w, (g[b] || {})[a] || 1e9); };
  k.dia_diem.forEach(d => add('hub', d.id, d.gio)); k.canh.forEach(c => add(c.a, c.b, c.gio));
  const dist = { [tu]: 0 }, seen = {}; for (;;) { let u = null; for (const x in dist) if (!seen[x] && (u === null || dist[x] < dist[u])) u = x; if (u === null || u === den) break; seen[u] = 1; for (const v in (g[u] || {})) if (dist[v] === undefined || dist[u] + g[u][v] < dist[v]) dist[v] = dist[u] + g[u][v]; }
  return dist[den] === undefined ? null : dist[den];
}
function ddTroiGio(h) {
  S.gio += h; let ngay = 0; while (S.gio >= 24) { S.gio -= 24; ngay++; }
  if (ngay) { ngayQua(ngay); log(`Hết ngày: sang ngày ${S.ngay}.`, 'm'); if (!S.dang) thuTrigger('moi_ngay') || thuTrigger('dang_bi_thuong'); }
}
function ddDi(id) {
  if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; }
  const k = ddKhu(), d = id === 'hub' ? { id: 'hub', ten: 'Phố chính', quyen_vao: 'cong_khai', hien: 'cong_khai' } : k.dia_diem.find(x => x.id === id); if (!d) return;
  const q = ddQuyen(d); if (!q.ok) { log(`Không vào được ${d.ten}: ${q.lyDo.join('; ')}.`, 'b'); render(); return; }
  const h = ddPath(S.dd, id); if (h === null) { log('Không có đường tới đó.', 'b'); return; }
  if (/(^|\|)tra_phi/.test(d.quyen_vao) && !/cong_khai|thanh_vien/.test(d.quyen_vao.split('|').find(g => g.includes('tra_phi')) || '') && id !== 'hub') { S.bac -= ddPhi(); log(`Trả ${ddPhi()} bạc để vào ${d.ten}.`, 'm'); }
  log(`Đi trong khu: ${S.dd === 'hub' ? 'Phố chính' : (k.dia_diem.find(x => x.id === S.dd) || {}).ten} → ${d.ten} (${h.toFixed(2).replace(/\.?0+$/, '')} giờ).`, 'm');
  S.dd = id; ddTroiGio(h); render();
}
function ddDoHoi() {
  const an = ddKhu().dia_diem.filter(d => d.hien === 'an' && !S.dd_lo[ddKey(d)]);
  if (!an.length) { log('Không còn gì để dò hỏi ở đây.', 'm'); return; }
  if (!ddQuen()) { log('Chưa ai ở đây đủ quen để chỉ cho bạn nơi kín (làm thân với một NPC trước).', 'b'); render(); return; }
  const d = an[Math.floor(rnd() * an.length)]; S.dd_lo[ddKey(d)] = true; ddTroiGio(0.5); log(`Người quen hé lộ một nơi kín: ${d.ten}.`, 'a'); render();
}
function ddHtml() {
  const k = ddKhu(); if (!k.dia_diem.length) return '';
  const cur = S.dd === 'hub' ? null : k.dia_diem.find(x => x.id === S.dd);
  let h = `<h3 style="margin-top:8px">Trong khu <span class="m">${DATA.dd_ten_khuon[k.khuon] || ''} · ${cur ? cur.ten : 'Phố chính'} · giờ ${S.gio.toFixed(1).replace('.0', '')}/24</span></h3>`;
  const vis = k.dia_diem.filter(ddLo).sort((a, b) => ({ cong_khai: 0, lo_khoa: 1, an: 2 }[a.hien] - { cong_khai: 0, lo_khoa: 1, an: 2 }[b.hien]) || 0);
  h += '<div class="row">' + (cur ? `<button class="btn" data-dd="hub">⟵ Phố chính <span class="m">${ddPath(S.dd, 'hub').toFixed(1).replace('.0', '')} giờ</span></button>` : '') +
    vis.filter(d => d.id !== S.dd).map(d => { const q = ddQuyen(d), gh = ddPath(S.dd, d.id); return `<button class="btn${d.hien === 'an' ? ' pri' : ''}" data-dd="${d.id}" title="${(d.chuc_nang || '').replace(/"/g, '&quot;')}${q.ok ? '' : ' — ' + q.lyDo.join('; ')}" ${q.ok ? '' : 'style="opacity:.55"'}>${q.ok ? '' : '🔒 '}${d.ten} <span class="m">${gh === null ? '?' : gh.toFixed(1).replace('.0', '')}h</span></button>`; }).join('') + '</div>';
  if (cur) {
    const q = ddQuyen(cur); const npc = cur.npc || cur.npc_cs; const act = [];
    if (/^(y_quan|y_duong|vu_y)/.test(cur.id.replace('dt:', '')) || /y_quan|y_duong|vu_y_vien|vu_y_duong/.test(cur.id)) act.push('<button class="btn" id="dd_yq">Chữa thương</button>');
    if (/quan_tro/.test(cur.id)) act.push('<button class="btn" id="dd_ng">Nghỉ 1 ngày</button>');
    if (/phuong_thi|duoc_cac|hac_thi|cho_ngua|cho_doc_thao|chua_nho/.test(cur.id)) act.push('<button class="btn" id="dd_mua">Mua thuốc cầm máu</button>');
    h += `<div class="m" style="margin-top:6px"><b style="color:var(--acc)">${cur.ten}</b> · ${DD_NHOM[cur.nhom] || cur.nhom}${npc ? ' · quầy: ' + npc.chuc_vu : ''}${cur.the_luc ? ' · ' + FACT(cur.the_luc) : ''}</div><div style="font-size:12.5px">${cur.chuc_nang || ''}</div>` +
      `<div class="m">Quyền vào: ${cur.quyen_vao}${cur.hien === 'an' ? ' · <span style="color:var(--acc)">địa điểm ẩn đã lộ</span>' : ''}</div>` + (act.length ? '<div class="row" style="margin-top:4px">' + act.join('') + '</div>' : '<div class="m">(chức năng chưa nối vào demo)</div>');
  }
  if (k.dia_diem.some(d => d.hien === 'an' && !S.dd_lo[ddKey(d)])) h += '<div class="row" style="margin-top:6px"><button class="btn" id="dd_hoi">Dò hỏi nơi kín (cần người quen) · 0,5 giờ</button></div>';
  return h;
}
function ddBind() {
  document.querySelectorAll('[data-dd]').forEach(b => b.onclick = () => ddDi(b.dataset.dd));
  const f = (id, fn) => { const e = $('#' + id); if (e) e.onclick = fn; };
  f('dd_hoi', ddDoHoi); f('dd_yq', yQuan); f('dd_ng', () => nghi(1));
  f('dd_mua', () => { const c = Math.round(DATA.gia_base[dai(S.nac)] * 0.01) + 5; if (S.bac < c) { log('Không đủ bạc.', 'b'); return render(); } S.bac -= c; themVat('Thuốc cầm máu', 1); log(`Mua Thuốc cầm máu (${c} bạc).`, 'g'); ddTroiGio(0.25); render(); });
}
'''
a = s.index('function drawHere() {')
s = s[:a] + JS.lstrip('\n') + s[a:]
# gắn vào drawHere: sau dòng thế lực, và bind sau innerHTML
s = s.replace("""  h += `<h3 style="margin-top:8px">Đi tới</h3>""", """  h += ddHtml();\n  h += `<h3 style="margin-top:8px">Đi tới</h3>""", 1)
s = s.replace("$('#here').innerHTML = h;", "$('#here').innerHTML = h; ddBind();", 1)
# đổi nút: reset địa điểm khi sang nút khác
s = s.replace("S.node = to; S.npc = null; S.npcMsg = '';", "S.node = to; S.dd = 'hub'; S.npc = null; S.npcMsg = '';", 1)
open(P, 'w', encoding='utf8').write(s)
print('đã vá demo.js')
