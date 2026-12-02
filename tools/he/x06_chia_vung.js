// Chia VÙNG cho bản đồ thế giới (người dùng 2026-12-02: "chưa có vùng thì chia vùng cho các quốc gia"). Dữ liệu gốc chưa có vùng.
// Cách chia: k-means theo toạ độ các nút (trừ vùng yêu thú) trong từng quốc gia, khởi tạo k-means++ có hạt cố định (kết quả lặp lại được);
// vùng yêu thú / nút vô chủ gán vào vùng của nút thường gần nhất. Tên vùng = "Vùng " + tên nút lớn nhất trong vùng (bỏ hậu tố chung) — ĐỔI TÊN trong JSON rồi chạy lại với --giu-ten nếu muốn giữ tên tay.
// Sinh: the_gioi/du_lieu/vung_ban_do.json  và  demo/xem/data_vung.js (window.VUNG).
// Chạy: node tools/he/x06_chia_vung.js        (tên đã đổi tay trong JSON: node tools/he/x06_chia_vung.js --giu-ten)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), F = path.join(ROOT, 'the_gioi', 'du_lieu', 'vung_ban_do.json');
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', 'data.js'), 'utf8') + ';this.D=DATA', ctx);
const nut = ctx.D.ban_do.nut, K = { dai_duc: 5, van_thuy: 4, thiet_lan: 3, sa_da: 3, tuyet_son: 3, van_diep: 3, phu_hai: 3 };   // số vùng mỗi nước (tạm, theo số nút)
const TEN_NUOC = { dai_duc: 'Đại Dực', van_thuy: 'Vân Thủy', thiet_lan: 'Thiết Lân', sa_da: 'Sa Đà', tuyet_son: 'Tuyết Sơn', van_diep: 'Vạn Diệp', phu_hai: 'Phù Hải' };
const HANG = { T1: 0, T2: 1, KDB: 3, T3: 2, T4: 4 }, HAU_TO = /\s+(Hoàng Thành|Đô Thành|Cổ Thành|Thành|Trấn|Thôn|Bến|Trại|Am|Bản|Điếm|Lũy|Dịch Trạm|Thủy Trại|Võ Phái)$/;
const giuTen = process.argv.includes('--giu-ten') && fs.existsSync(F) ? Object.fromEntries(JSON.parse(fs.readFileSync(F, 'utf8')).vung.map(v => [v.id, v.ten])) : {};
let seed = 20261202; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const d2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
function kmeans(P, k) {
  let best = null;
  for (let t = 0; t < 40; t++) {
    const C = [P[Math.floor(rnd() * P.length)]].map(p => ({ x: p.x, y: p.y }));
    while (C.length < k) { const w = P.map(p => Math.min(...C.map(c => d2(p, c)))), s = w.reduce((a, b) => a + b, 0); let r = rnd() * s, i = 0; for (; i < P.length - 1; i++) { r -= w[i]; if (r <= 0) break; } C.push({ x: P[i].x, y: P[i].y }); }
    let as = [];
    for (let it = 0; it < 60; it++) {
      as = P.map(p => C.reduce((b, c, i) => d2(p, c) < d2(p, C[b]) ? i : b, 0));
      C.forEach((c, i) => { const m = P.filter((_, j) => as[j] === i); if (m.length) { c.x = m.reduce((s, p) => s + p.x, 0) / m.length; c.y = m.reduce((s, p) => s + p.y, 0) / m.length; } });
    }
    const inertia = P.reduce((s, p, j) => s + d2(p, C[as[j]]), 0);
    if (!best || inertia < best.inertia) best = { inertia, as: as.slice(), C: C.map(c => ({ ...c })) };
  }
  return best;
}
const vung = [], nutVung = {}, loi = [];
for (const [q, k] of Object.entries(K)) {
  const P = nut.filter(n => n.quoc_gia === q && n.tier !== 'VY'); let res = kmeans(P, k), kk = k;
  while (kk > 2 && res.C.some((c, i) => res.as.filter(a => a === i).length < 4)) { kk--; res = kmeans(P, kk); }      // không để vùng quá nhỏ (< 4 nút thường)
  // sắp vùng theo kinh độ rồi vĩ độ để id ổn định
  const idx = res.C.map((c, i) => i).sort((a, b) => res.C[a].x - res.C[b].x || res.C[a].y - res.C[b].y);
  idx.forEach((ci, n) => {
    const mem = P.filter((_, j) => res.as[j] === ci); if (!mem.length) { loi.push(`${q}: vùng rỗng`); return; }
    const id = `V-${q}-${n + 1}`, t1 = mem.find(m => m.tier === 'T1' && m.loai === 'Thành Trì'); let ten = t1 ? 'Vùng ' + t1.ten.replace(HAU_TO, '') : null; if (giuTen[id]) ten = giuTen[id];
    vung.push({ id, ten, quoc_gia: q, nut: mem.map(m => m.id), tam: [Math.round(res.C[ci].x * 10) / 10, Math.round(res.C[ci].y * 10) / 10] });
    mem.forEach(m => nutVung[m.id] = id);
  });
}
const HUONG = ['Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc', 'Bắc', 'Đông Bắc'];
for (const q of Object.keys(K)) {
  const vs = vung.filter(v => v.quoc_gia === q), cx = vs.reduce((s, v) => s + v.tam[0], 0) / vs.length, cy = vs.reduce((s, v) => s + v.tam[1], 0) / vs.length, sp = Math.max(...vs.map(v => Math.hypot(v.tam[0] - cx, v.tam[1] - cy))) || 1;
  vs.forEach(v => { if (v.ten) return; const dx = v.tam[0] - cx, dy = v.tam[1] - cy; v.ten = Math.hypot(dx, dy) < sp * 0.35 ? 'Trung ' + TEN_NUOC[q] : HUONG[((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8] + ' ' + TEN_NUOC[q]; });
}
// tên trùng -> thêm tên nước
const dem = {}; vung.forEach(v => dem[v.ten] = (dem[v.ten] || 0) + 1); const dd = {}; vung.forEach(v => { if (dem[v.ten] > 1) { dd[v.ten] = (dd[v.ten] || 0) + 1; v.ten += ' ' + dd[v.ten.replace(/ \d+$/, '')] ; } });
// nút còn lại (vùng yêu thú, vô chủ, vùng đệm): vùng của nút thường gần nhất
nut.filter(n => !nutVung[n.id]).forEach(n => {
  let b = null, bd = 1e9; nut.forEach(m => { if (nutVung[m.id] && m.tier !== 'VY') { const d = d2(n, m); if (d < bd) { bd = d; b = m; } } });
  if (b) { nutVung[n.id] = nutVung[b.id]; vung.find(v => v.id === nutVung[b.id]).nut.push(n.id); } else loi.push('nút không gán được: ' + n.id);
});
const vt = vung.map(v => { const m = v.nut.map(i => nut.find(n => n.id === i)); return { ...v, so_nut: v.nut.length, bbox: [Math.min(...m.map(n => n.x)), Math.min(...m.map(n => n.y)), Math.max(...m.map(n => n.x)), Math.max(...m.map(n => n.y))].map(x => Math.round(x * 10) / 10) }; });
const out = { ghi_chu: 'Vùng chia tự động (k-means theo toạ độ, hạt 20261202) — ĐỀ XUẤT, chưa duyệt. Sửa tên trong file này rồi chạy lại: node tools/he/x06_chia_vung.js --giu-ten', quoc_gia: TEN_NUOC, vung: vt, nut_vung: nutVung };
if (nut.length !== Object.keys(nutVung).length) loi.push(`nút ${nut.length} ≠ đã gán ${Object.keys(nutVung).length}`);
fs.writeFileSync(F, JSON.stringify(out, null, 1) + '\n');
fs.mkdirSync(path.join(ROOT, 'demo', 'xem'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'demo', 'xem', 'data_vung.js'), '/* SINH TỰ ĐỘNG bởi tools/he/x06_chia_vung.js (du_lieu/vung_ban_do.json) */\nwindow.VUNG = ' + JSON.stringify(out) + ';\n');
console.log('vùng', vt.length, vt.map(v => `${v.ten}:${v.so_nut}`).join(' | '));
console.log('LỖI', loi.length); loi.forEach(x => console.log(' -', x));
process.exit(loi.length ? 1 : 0);
