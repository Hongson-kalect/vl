/* LUẬT — bản thử trận nền 3D (the_gioi/107). Chỉ tính vị trí trên mặt phẳng, không biết gì về hình ảnh:
   dùng chung cho trang chơi (ve.js) và bài đo không giao diện (tools/thu/do_tran_3d.js). Mọi số: tạm.
   Toạ độ: x ngang, y sâu (mét). Bước thời gian cố định LUAT.DT. */
(function (root) {
  'use strict';
  const CF = {
    san: { w: 24, h: 16 },
    da: [{ x: -4, y: -2.5, r: 1.1 }, { x: 4.5, y: 1.5, r: 1.3 }, { x: -1, y: 4.2, r: 0.8 }, { x: 7.5, y: -4.5, r: 0.9 }],
    dam: [{ x: -7, y: 3, r: 2.6 }, { x: 2, y: -4.8, r: 2.0 }], damCham: 0.6,
    nguoi: { hp: 420, nl: 100, nlHoi: 5, the: 100, theDau: 70, theHoi: 6, theCho: 2, toc: 4.2, r: 0.4 },
    vo: 2.0, voThem: 1.4,                       // vỡ Thế: khựng 2 s, chịu thêm 40 %
    vk: {
      tay_khong: { ten: 'Quyền', tam: 1.3, st: 26, nhip: 0.7, the: 8, chieu: { ten: 'Liên Quyền', mo: '3 đòn liền, phá Thế mạnh', kieu: 'lien', tam: 1.5, st: 30, the: 16, lan: 3, cd: 7, nl: 25 } },
      kiem: { ten: 'Kiếm', tam: 2.0, st: 34, nhip: 0.95, the: 9, chieu: { ten: 'Đột Kiếm', mo: 'lao tới 4 m rồi đâm', kieu: 'dot', tam: 4.5, st: 80, the: 20, cd: 6, nl: 25 } },
      thuong: { ten: 'Thương', tam: 3.0, st: 31, nhip: 1.15, the: 11, chieu: { ten: 'Quét Thương', mo: 'quét vòng, đẩy lùi 2,5 m, ngắt chiêu đang gồng', kieu: 'quet', tam: 3.2, st: 55, the: 28, day: 2.5, cd: 8, nl: 30 } },
    },
    ky: {
      tieu: { ten: 'Phi Tiêu', mo: 'ném thẳng 9 m, đá chắn được', cd: 1.2, nl: 0, so: 10, v: 15, tam: 9, st: 38, the: 6 },
      troi: { ten: 'Trói Thú Sách', mo: 'trúng thì thú đứng yên 2,5 s', cd: 12, nl: 15, v: 12, tam: 7, st: 0, the: 6, troi: 2.5 },
      cham: { ten: 'Hàn Châm', mo: 'chậm 50 % trong 4 s', cd: 9, nl: 12, v: 17, tam: 8, st: 14, the: 4, cham: 4 },
      ne: { ten: 'Né', mo: 'lướt 3,2 m, không trúng đòn trong 0,35 s', cd: 3.2, nl: 10, xa: 3.2, t: 0.22, mien: 0.35 },
    },
    thu: {
      soi: { ten: 'Sói Xám', hp: 520, the: 90, toc: 4.7, r: 0.55, cao: 1.5, don: [
        { id: 'can', ten: 'Cắn', kieu: 'quat', tam: 1.7, goc: 1.6, gong: 0.5, st: 36, the: 14, cd: 1.5, nghi: 0.45 },
        { id: 'vo', ten: 'Vồ', kieu: 'lao', tu: 2.5, den: 7, dai: 7, rong: 1.2, gong: 0.7, v: 13, st: 62, the: 28, cd: 6, nghi: 0.8, nang: 1 }] },
      lon: { ten: 'Lợn Lòi', hp: 760, the: 130, toc: 3.4, r: 0.75, cao: 1.7, don: [
        { id: 'hat', ten: 'Hất nanh', kieu: 'quat', tam: 1.8, goc: 1.9, gong: 0.6, st: 44, the: 18, cd: 1.9, nghi: 0.5 },
        { id: 'huc', ten: 'Húc', kieu: 'lao', tu: 3, den: 14, dai: 13, rong: 1.6, gong: 1.0, v: 13, st: 96, the: 45, cd: 6.5, nghi: 1.0, nang: 1 }] },
      gau: { ten: 'Thiết Bì Hắc Hùng', hp: 1000, the: 160, toc: 3.0, r: 0.95, cao: 2.5, don: [
        { id: 'tat', ten: 'Tát', kieu: 'quat', tam: 2.3, goc: 2.1, gong: 0.75, st: 54, the: 20, cd: 2.3, nghi: 0.8 },
        { id: 'dap', ten: 'Đập đất', kieu: 'tron', tam: 3.4, den: 3.0, gong: 1.3, st: 100, the: 45, cd: 8, nghi: 1.2, nang: 1 },
        { id: 'nem', ten: 'Ném đá', kieu: 'nem', tu: 5, den: 16, gong: 0.9, v: 12, st: 58, the: 26, cd: 4.5, nghi: 0.5, nang: 1 }] },
    },
  };
  const DT = 1 / 60;
  const kc = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const huong = (a, b) => { const d = kc(a, b) || 1; return { x: (b.x - a.x) / d, y: (b.y - a.y) / d }; };
  const lech = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  function tao(o) {
    o = o || {}; const T = CF.thu[o.thu || 'soi'], N = CF.nguoi, V = CF.vk[o.vk || 'kiem'];
    const s = { t: 0, rnd: rng(o.hat || 1), vkId: o.vk || 'kiem', V, T, thuId: o.thu || 'soi', xong: null, ev: [], dan: [],
      p: { x: -7, y: -1, r: N.r, hp: N.hp, hpMax: N.hp, nl: N.nl, nlMax: N.nl, the: N.theDau, theMax: N.the, mat: 1, cd: { chieu: 0, tieu: 0, troi: 0, cham: 0, ne: 0 }, tieuCon: CF.ky.tieu.so, lenh: { k: 'danh' }, cho: null, nhip: 0.4, khung: 0, mien: 0, luot: null, trung: -9, pose: 'dung_im', poseT: 0, di: false },
      b: { x: 7, y: 0, r: T.r, hp: T.hp, hpMax: T.hp, the: T.the, theMax: T.the, mat: -1, cd: {}, troi: 0, cham: 0, khung: 0, nghi: 0.8, gong: null, lao: null, trung: -9, pose: 'dung_im', poseT: 0, di: false, vong: 1 },
      so: { trung: 0, bi: 0, ne: 0, chan: 0, hucDa: 0, ngat: 0 } };
    T.don.forEach(d => s.b.cd[d.id] = d.nang ? 2 : 0);
    return s;
  }

  const trongDam = u => CF.dam.some(z => kc(u, z) < z.r);
  const biChan = (x, y, r) => CF.da.find(z => Math.hypot(x - z.x, y - z.y) < z.r + r);
  function dat(u, x, y) {                          // đặt vị trí, đẩy ra khỏi đá, giữ trong sân
    const W = CF.san.w / 2 - u.r, H = CF.san.h / 2 - u.r; x = kep(x, -W, W); y = kep(y, -H, H);
    CF.da.forEach(z => { const d = Math.hypot(x - z.x, y - z.y), m = z.r + u.r; if (d < m) { const k = m / (d || 0.001); x = z.x + (x - z.x || 0.001) * k; y = z.y + (y - z.y) * k; } });
    u.x = kep(x, -W, W); u.y = kep(y, -H, H);
  }
  function di(s, u, dich, toc, dt) {               // đi về phía đích, lách quanh đá
    let h = huong(u, dich);
    for (const z of CF.da) {
      const dx = z.x - u.x, dy = z.y - u.y, truoc = dx * h.x + dy * h.y, ngang = dx * -h.y + dy * h.x, m = z.r + u.r + 0.2;
      if (truoc > 0 && truoc < m + 1.2 && Math.abs(ngang) < m && kc(u, dich) > truoc) { const b = ngang > 0 ? -1 : 1, nx = -h.y * b, ny = h.x * b, w = 1 - Math.abs(ngang) / m * 0.5; const x = h.x + nx * w * 1.6, y = h.y + ny * w * 1.6, l = Math.hypot(x, y); h = { x: x / l, y: y / l }; break; }
    }
    const v = toc * (trongDam(u) ? CF.damCham : 1) * dt, d = Math.min(v, kc(u, dich));
    dat(u, u.x + h.x * d, u.y + h.y * d); u.di = d > 0.001; if (Math.abs(h.x) > 0.15) u.mat = h.x > 0 ? 1 : -1;
  }
  const ev = (s, k, o) => s.ev.push(Object.assign({ k, t: s.t }, o || {}));
  const pose = (u, p, t) => { u.pose = p; u.poseT = t; };

  function thuBi(s, st, the, nguon) {
    const b = s.b; if (s.xong) return; if (b.khung > 0) st *= CF.voThem;
    st = Math.round(st); b.hp -= st; b.trung = s.t; s.so.trung++; ev(s, 'trung', { ai: 'b', st, nguon });
    if (b.khung <= 0) { b.the -= the; if (b.the <= 0) { b.the = 0; b.khung = CF.vo; b.gong = null; b.lao = null; ev(s, 'vo', { ai: 'b' }); } }
    if (b.hp <= 0) { b.hp = 0; s.xong = 'thang'; ev(s, 'xong', { kq: 'thang' }); }
  }
  function nguoiBi(s, st, the, ten) {
    const p = s.p; if (s.xong) return false; if (p.mien > 0) { s.so.ne++; ev(s, 'ne', { ten }); return false; }
    if (p.khung > 0) st *= CF.voThem; st = Math.round(st); p.hp -= st; p.trung = s.t; s.so.bi++; ev(s, 'trung', { ai: 'p', st, nguon: ten });
    if (p.khung <= 0) { p.the -= the; if (p.the <= 0) { p.the = 0; p.khung = CF.vo; p.luot = null; ev(s, 'vo', { ai: 'p' }); } }
    if (p.hp <= 0) { p.hp = 0; s.xong = 'thua'; ev(s, 'xong', { kq: 'thua' }); }
    return true;
  }

  // lệnh của người chơi: {k:'di',x,y} | {k:'danh'} | {k:'huong',x,y} (giữ phím) | {k:'ky', id:'chieu'|'tieu'|'troi'|'cham'|'ne', x, y}
  function lenh(s, l) { if (s.xong) return; if (l.k === 'ky') s.p.cho = l; else s.p.lenh = l; }
  function dungDuoc(s, id) {
    const p = s.p, k = id === 'chieu' ? s.V.chieu : CF.ky[id];
    if (p.cd[id] > 0) return 'đang hồi'; if (p.nl < (k.nl || 0)) return 'thiếu nội lực'; if (id === 'tieu' && p.tieuCon <= 0) return 'hết phi tiêu'; if (p.khung > 0) return 'vỡ Thế'; return '';
  }
  function raKy(s, l) {
    const p = s.p, b = s.b, id = l.id, k = id === 'chieu' ? s.V.chieu : CF.ky[id], ly = dungDuoc(s, id);
    if (ly) return ev(s, 'khong', { ly, ten: k.ten });
    const dich = l.x == null ? { x: b.x, y: b.y } : { x: l.x, y: l.y };
    if (id === 'chieu' && k.kieu !== 'dot' && kc(p, b) > k.tam + b.r) return ev(s, 'khong', { ly: 'ngoài tầm', ten: k.ten });
    if (id === 'chieu' && k.kieu === 'dot' && kc(p, b) > k.tam + b.r + 0.5) return ev(s, 'khong', { ly: 'ngoài tầm', ten: k.ten });
    if (id !== 'chieu' && id !== 'ne' && l.x == null && kc(p, b) - b.r > k.tam) return ev(s, 'khong', { ly: `thú ngoài tầm ${k.tam} m`, ten: k.ten });
    p.cd[id] = k.cd; p.nl -= k.nl || 0; ev(s, 'ky', { id, ten: k.ten });
    if (id === 'ne') { let h = huong(p, dich); if (kc(p, dich) < 0.1) h = huong(b, p); p.luot = { hx: h.x, hy: h.y, v: k.xa / k.t, t: k.t }; p.mien = k.mien; p.lenh = { k: 'danh' }; return; }
    if (Math.abs(dich.x - p.x) > 0.1) p.mat = dich.x > p.x ? 1 : -1; pose(p, 'tan_cong', 0.35);
    if (id === 'chieu') {
      p.mat = b.x > p.x ? 1 : -1; p.nhip = 0.5;
      if (k.kieu === 'dot') { const h = huong(p, b), xa = Math.max(0, kc(p, b) - b.r - 1.2); p.luot = { hx: h.x, hy: h.y, v: 18, t: xa / 18, sau: () => { if (kc(p, b) <= 2.2 + b.r) thuBi(s, k.st, k.the, k.ten); } }; p.mien = 0.15; }
      else if (k.kieu === 'lien') { for (let i = 0; i < k.lan; i++) thuBi(s, k.st, k.the, k.ten); }
      else { thuBi(s, k.st, k.the, k.ten); if (b.gong) { s.so.ngat++; ev(s, 'ngat', { ten: b.gong.d.ten }); b.gong = null; b.nghi = 0.6; } b.lao = null; const h = huong(p, b); dat(b, b.x + h.x * k.day, b.y + h.y * k.day); }
      return;
    }
    const h = huong(p, dich); if (id === 'tieu') p.tieuCon--;
    s.dan.push({ cua: 'p', id, x: p.x + h.x * 0.5, y: p.y + h.y * 0.5, hx: h.x, hy: h.y, v: k.v, con: k.tam });
  }

  function buocNguoi(s, dt) {
    const p = s.p, b = s.b, N = CF.nguoi, V = s.V; p.di = false;
    for (const k in p.cd) p.cd[k] = Math.max(0, p.cd[k] - dt);
    p.nl = Math.min(p.nlMax, p.nl + N.nlHoi * dt); p.mien = Math.max(0, p.mien - dt); p.nhip = Math.max(0, p.nhip - dt);
    if (p.poseT > 0) { p.poseT -= dt; if (p.poseT <= 0) p.pose = 'dung_im'; }
    if (p.khung > 0) { p.khung -= dt; p.cho = null; if (p.khung <= 0) p.the = p.theMax * 0.5; return; }
    if (s.t - p.trung > N.theCho) p.the = Math.min(p.theMax, p.the + N.theHoi * dt);
    if (p.cho && !p.luot) { const l = p.cho; p.cho = null; raKy(s, l); }
    if (p.luot) { const L = p.luot, d = Math.min(dt, L.t); dat(p, p.x + L.hx * L.v * d, p.y + L.hy * L.v * d); L.t -= d; if (L.t <= 1e-6) { p.luot = null; if (L.sau) L.sau(); } return; }
    const l = p.lenh;
    if (l.k === 'di') { di(s, p, l, N.toc, dt); if (kc(p, l) < 0.12) p.lenh = { k: 'danh' }; return; }
    if (l.k === 'huong') { if (l.x || l.y) { const n = Math.hypot(l.x, l.y); di(s, p, { x: p.x + l.x / n * 3, y: p.y + l.y / n * 3 }, N.toc, dt); return; } }
    const xa = kc(p, b) - b.r;
    if (l.k === 'danh' && l.theo && xa > V.tam) return di(s, p, b, N.toc, dt);
    if (xa <= V.tam && p.nhip <= 0 && !s.xong) { p.nhip = V.nhip; p.mat = b.x > p.x ? 1 : -1; pose(p, 'tan_cong', Math.min(0.35, V.nhip * 0.5)); ev(s, 'danh', { ai: 'p' }); thuBi(s, V.st, V.the, 'đánh thường'); }
  }

  // vùng nguy hiểm của đòn đang gồng có trùm lên u không
  function trongVung(g, u) {
    const d = g.d, dx = u.x - g.x, dy = u.y - g.y, k = Math.hypot(dx, dy);
    if (d.kieu === 'quat') return k <= d.tam + g.r + u.r && (k < g.r + u.r || lech(Math.atan2(dy, dx), g.goc) <= d.goc / 2);
    if (d.kieu === 'tron') return k <= d.tam + u.r;
    if (d.kieu === 'lao') { const c = Math.cos(g.goc), s = Math.sin(g.goc), truoc = dx * c + dy * s, ngang = -dx * s + dy * c; return truoc > -g.r && truoc < d.dai + g.r && Math.abs(ngang) < d.rong / 2 + u.r; }
    if (d.kieu === 'nem') { const c = Math.cos(g.goc), s = Math.sin(g.goc), truoc = dx * c + dy * s, ngang = -dx * s + dy * c; return truoc > 0 && Math.abs(ngang) < 0.6 + u.r; }
    return false;
  }

  function buocThu(s, dt) {
    const b = s.b, p = s.p, T = s.T; b.di = false;
    const cham = b.cham > 0; b.cham = Math.max(0, b.cham - dt); const troi = b.troi > 0; b.troi = Math.max(0, b.troi - dt);
    for (const k in b.cd) b.cd[k] = Math.max(0, b.cd[k] - dt);
    if (b.poseT > 0) b.poseT -= dt;
    if (b.khung > 0) { b.khung -= dt; if (b.khung <= 0) b.the = b.theMax * 0.6; return; }
    if (s.t - b.trung > 2.5) b.the = Math.min(b.theMax, b.the + 7 * dt);
    if (b.lao) {
      const L = b.lao, d = L.d, v = d.v * (cham ? 0.65 : 1), buoc = Math.min(v * dt, L.con);
      if (troi) { b.lao = null; b.nghi = d.nghi; return; }
      const nx = b.x + L.hx * buoc, ny = b.y + L.hy * buoc, da = biChan(nx, ny, b.r * 0.8);
      if (da) { b.lao = null; s.so.hucDa++; b.khung = CF.vo + 0.5; b.the = 0; ev(s, 'huc_da', {}); thuBi(s, T.hp * 0.05, 0, 'đâm vào đá'); return; }
      const cu = { x: b.x, y: b.y }; dat(b, nx, ny); L.con -= buoc; b.di = true;
      if (!L.trung && kc(b, p) < b.r + p.r + 0.25) { L.trung = 1; if (nguoiBi(s, d.st, d.the, d.ten)) dat(p, p.x - L.hy * 1.1, p.y + L.hx * 1.1); }
      if (L.con <= 0.01 || kc(cu, b) < buoc * 0.3) { b.lao = null; b.nghi = d.nghi; }
      return;
    }
    if (b.gong) {
      const g = b.gong; g.t += dt * (cham ? 0.75 : 1);
      if (troi && g.d.kieu === 'lao') { b.gong = null; b.nghi = 0.4; s.so.ngat++; ev(s, 'ngat', { ten: g.d.ten }); return; }
      if (g.t < g.d.gong) return;
      const d = g.d; b.gong = null; pose(b, 'tan_cong', 0.3); ev(s, 'ra_don', { id: d.id, ten: d.ten });
      if (d.kieu === 'lao') b.lao = { d, hx: Math.cos(g.goc), hy: Math.sin(g.goc), con: d.dai };
      else if (d.kieu === 'nem') s.dan.push({ cua: 'b', id: 'da', x: b.x + Math.cos(g.goc) * b.r, y: b.y + Math.sin(g.goc) * b.r, hx: Math.cos(g.goc), hy: Math.sin(g.goc), v: d.v, con: d.den, d });
      else if (trongVung(g, p)) nguoiBi(s, d.st, d.the, d.ten); else { s.so.ne++; ev(s, 'ne', { ten: d.ten }); }
      if (d.kieu !== 'lao') b.nghi = d.nghi;
      return;
    }
    if (b.nghi > 0) { b.nghi -= dt; return; }
    b.mat = p.x > b.x ? 1 : -1;
    const xa = kc(b, p), thay = !CF.da.some(z => { const h = huong(b, p), dx = z.x - b.x, dy = z.y - b.y, tr = dx * h.x + dy * h.y; return tr > 0 && tr < xa && Math.abs(dx * -h.y + dy * h.x) < z.r; });
    const duoc = T.don.filter(d => {
      if (b.cd[d.id] > 0) return false;
      if (d.kieu === 'quat') return xa <= d.tam * 0.85 + b.r + p.r;
      if (d.kieu === 'tron') return xa <= d.den + b.r;
      if (d.kieu === 'lao') return !troi && thay && xa >= d.tu && xa <= d.den;
      return thay && xa >= d.tu && xa <= d.den;
    });
    if (duoc.length) {
      const d = duoc.find(x => x.nang) || duoc[0], goc = Math.atan2(p.y - b.y, p.x - b.x);
      b.cd[d.id] = d.cd * (0.85 + 0.3 * s.rnd()); b.gong = { d, t: 0, x: b.x, y: b.y, r: b.r, goc }; ev(s, 'gong', { id: d.id, ten: d.ten, nang: !!d.nang });
      return;
    }
    if (troi) return;
    if (xa > b.r + p.r + 0.5) di(s, b, p, T.toc * (cham ? 0.5 : 1), dt);
  }

  function buocDan(s, dt) {
    s.dan = s.dan.filter(o => {
      const buoc = Math.min(o.v * dt, o.con); o.x += o.hx * buoc; o.y += o.hy * buoc; o.con -= buoc;
      if (biChan(o.x, o.y, 0.1)) { s.so.chan++; ev(s, 'chan', { x: o.x, y: o.y }); return false; }
      if (o.cua === 'p') {
        if (kc(o, s.b) < s.b.r + 0.2) { const k = CF.ky[o.id]; if (k.troi) { s.b.troi = k.troi; ev(s, 'troi', {}); } if (k.cham) { s.b.cham = k.cham; ev(s, 'cham', {}); } thuBi(s, k.st, k.the, k.ten); return false; }
      } else if (kc(o, s.p) < s.p.r + 0.35) { if (nguoiBi(s, o.d.st, o.d.the, o.d.ten)) return false; }
      return o.con > 0.01 && Math.abs(o.x) < CF.san.w / 2 && Math.abs(o.y) < CF.san.h / 2;
    });
  }

  function buoc(s) {
    if (s.xong) return; s.t += DT;
    buocNguoi(s, DT); if (!s.xong) buocThu(s, DT); if (!s.xong) buocDan(s, DT);
    const p = s.p, b = s.b, d = kc(p, b), m = p.r + b.r;                 // không chồng lên nhau
    if (d < m && !b.lao && !p.luot) { const h = huong(b, p); dat(p, p.x + h.x * (m - d), p.y + h.y * (m - d)); }
    if (s.t > 180) { s.xong = 'hoa'; ev(s, 'xong', { kq: 'hoa' }); }
  }

  const LUAT = { CF, DT, tao, buoc, lenh, dungDuoc, trongVung, kc, huong, trongDam, biChan };
  if (typeof module !== 'undefined' && module.exports) module.exports = LUAT; else root.LUAT = LUAT;
})(typeof window !== 'undefined' ? window : globalThis);
