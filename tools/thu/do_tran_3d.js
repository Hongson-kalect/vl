/* Đo bản thử trận 3D không giao diện: 3 lối đánh × 3 binh khí × 3 thú. node tools/thu/do_tran_3d.js [số trận] */
'use strict';
const L = require('../../thu_tran_3d/luat.js');
const N = +process.argv[2] || 60;
const quay = (h, a) => ({ x: h.x * Math.cos(a) - h.y * Math.sin(a), y: h.x * Math.sin(a) + h.y * Math.cos(a) });
// chọn hướng thoát: ra khỏi vùng nguy hiểm, không đâm vào đá / mép sân
function thoat(s, xa) {
  const p = s.p, b = s.b, h0 = L.huong(b, p); let tot = null;
  for (const a of [1.57, -1.57, 0.8, -0.8, 2.3, -2.3, 0, 3.14]) {
    const h = quay(h0, a), q = { x: p.x + h.x * xa, y: p.y + h.y * xa, r: p.r };
    const xau = (b.gong && L.trongVung(b.gong, q) ? 10 : 0) + (L.biChan(q.x, q.y, p.r) ? 3 : 0) + (Math.abs(q.x) > 11 || Math.abs(q.y) > 7 ? 4 : 0) + (L.trongDam(q) ? 1 : 0);
    if (!tot || xau < tot.xau) tot = { q, xau };
  }
  return tot.q;
}
const LOI = {
  // đứng đánh: chỉ áp sát và đánh thường + chiêu binh khí
  dung(s) { L.lenh(s, { k: 'danh', theo: 1 }); if (!L.dungDuoc(s, 'chieu') && L.kc(s.p, s.b) < s.V.chieu.tam + s.b.r) L.lenh(s, { k: 'ky', id: 'chieu' }); },
  // khéo: tránh vùng đỏ, trói / làm chậm đúng lúc, tiêu khi xa; phản xạ trễ 0,2 s
  kheo(s) {
    const p = s.p, b = s.b, g = b.gong, xa = L.kc(p, b) - b.r, co = id => !L.dungDuoc(s, id);
    if (g && g.t > 0.2 && L.trongVung(g, p)) {
      if (s.vkId === 'thuong' && co('chieu') && xa < s.V.chieu.tam) return L.lenh(s, { k: 'ky', id: 'chieu' });
      if (g.d.kieu === 'lao' && co('troi')) return L.lenh(s, { k: 'ky', id: 'troi' });
      const q = thoat(s, 3.2); if (co('ne') && g.d.gong - g.t < 0.45) return L.lenh(s, { k: 'ky', id: 'ne', x: q.x, y: q.y });
      return L.lenh(s, { k: 'di', x: q.x, y: q.y });
    }
    if (g && L.trongVung(g, p)) return;
    if (b.lao && L.kc(p, b) < 3 && co('ne')) { const q = thoat(s, 3.2); return L.lenh(s, { k: 'ky', id: 'ne', x: q.x, y: q.y }); }
    if (co('chieu') && s.vkId !== 'thuong' && xa < s.V.chieu.tam && !g) return L.lenh(s, { k: 'ky', id: 'chieu' });
    if (xa > 3.5 && xa < 8 && co('cham') && !b.cham) return L.lenh(s, { k: 'ky', id: 'cham' });
    if (xa > 3.5 && xa < 8.5 && co('tieu')) return L.lenh(s, { k: 'ky', id: 'tieu' });
    if (!p.lenh.theo) L.lenh(s, { k: 'danh', theo: 1 });
  },
  // thả diều: giữ xa, chỉ ném; hết tiêu mới vào đánh
  dieu(s) {
    const p = s.p, b = s.b, g = b.gong, xa = L.kc(p, b) - b.r, co = id => !L.dungDuoc(s, id);
    if (p.tieuCon <= 0) return LOI.kheo(s);
    if (g && g.t > 0.2 && L.trongVung(g, p)) { const q = thoat(s, 3.2); return co('ne') ? L.lenh(s, { k: 'ky', id: 'ne', x: q.x, y: q.y }) : L.lenh(s, { k: 'di', x: q.x, y: q.y }); }
    if (co('troi') && xa < 6.5) return L.lenh(s, { k: 'ky', id: 'troi' });
    if (co('cham') && xa < 7.5) return L.lenh(s, { k: 'ky', id: 'cham' });
    if (co('tieu') && xa < 8.5) L.lenh(s, { k: 'ky', id: 'tieu' });
    if (xa < 5) { const q = thoat(s, 4); L.lenh(s, { k: 'di', x: q.x, y: q.y }); } else if (xa > 8) L.lenh(s, { k: 'danh', theo: 1 }); else L.lenh(s, { k: 'di', x: p.x, y: p.y });
  },
};
function tran(o, loi) {
  const s = L.tao(o); let i = 0;
  while (!s.xong) { if (i++ % 6 === 0) LOI[loi](s); L.buoc(s); s.ev.length = 0; s.p.x += 0; }
  return s;
}
console.log('thu | binh khi | loi | thang% | giay | khi huyet con% (khi thang) | thu mau con% (khi thua) | dam da | ngat | da chan');
for (const thu of ['soi', 'lon', 'gau']) for (const vk of ['tay_khong', 'kiem', 'thuong']) for (const loi of ['dung', 'kheo', 'dieu']) {
  let w = 0, t = 0, hp = 0, bhp = 0, thua = 0, da = 0, ng = 0, ch = 0;
  for (let n = 0; n < N; n++) {
    const s0 = { thu, vk, hat: n + 1 }, s = L.tao(s0); s.p.y += (n % 7 - 3) * 0.5; s.b.y += (n % 5 - 2) * 1.1; s.b.x -= (n % 3) * 0.8;
    let i = 0; while (!s.xong) { if (i++ % 6 === 0) LOI[loi](s); L.buoc(s); s.ev.length = 0; }
    t += s.t; if (s.xong === 'thang') { w++; hp += s.p.hp / s.p.hpMax; } else { thua++; bhp += s.b.hp / s.b.hpMax; } da += s.so.hucDa; ng += s.so.ngat; ch += s.so.chan;
  }
  console.log([thu, vk, loi, Math.round(100 * w / N), (t / N).toFixed(1), w ? Math.round(100 * hp / w) : '-', thua ? Math.round(100 * bhp / thua) : '-', (da / N).toFixed(1), (ng / N).toFixed(1), (ch / N).toFixed(1)].join(' | '));
}
