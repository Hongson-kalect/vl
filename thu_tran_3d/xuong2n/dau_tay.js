// Đấu tự điều khiển (tran_vo_hiep.html?dau) — the_gioi/122, tách lõi ở 181 Đ1. File này chỉ còn: nhập phím / chuột / ngón, vẽ, giao diện.
// Luật trận ở luat_tran.js, máy điều khiển ở may_tran.js (LTR); đừng viết luật ở đây. Trận chạy theo bước cố định LTR.DT, phần vẽ nội suy giữa hai bước.
// ?dau&n=3&a=quyen&b=quyen&mau=1&luc=1&giap=1&ten=Tráng đinh&chieu=hoa,loi,bo&nt=xich&ntd=thiet&cs=1.5&cd=phap&hat=7   (n: số địch · mau: máu còn của bạn 0..1 · luc / giap: công bạn / công địch · maud: máu đầu trận của địch 0..1 · hat: hạt trận)
// WASD đi · chuột trái đòn ngang · chuột phải đòn nặng (bổ / đâm) · giữ chuột: gồng · nháy đúp hướng: lướt · lùi ra xa là đỡ · Space né · Q E R chiêu · 1 2 vật phẩm.
// Lối «theo phim» (2026-12-14): đỡ và giao thủ chủ yếu bào Thế; trúng người thì đau; cạn Thế khi đỡ / giao thủ thì loạng choạng hở người.
// Đòn XANH (chiêu) có giáp khi vận, đỡ được nhưng loạng choạng. Đòn VÀNG (gồng, một số chiêu) không đỡ được. Gồng chịu được đòn trắng.
async function dauTay() {
  const q = new URLSearchParams(location.search), so = (k, m) => (q.has(k) ? +q.get(k) : m);
  const CF = LTR.CF; LTR.datMoc(LTR.rutMoc(DONG, chamCua, dai_dong));
  const nho = (k, m) => { try { return localStorage.getItem(k) || m; } catch (e) { return m; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let CAP = q.get('cap') || nho('dau_cap', 'thuong'); if (!CF.cap[CAP]) CAP = 'thuong';
  const THAY = { toc: 'theo tốc độ', luon: 'luôn', tat: 'tắt' };
  let goiY = nho('dau_thay', 'toc'); if (!THAY[goiY]) goiY = 'toc';
  const luc = so('luc', 1), giap = so('giap', 1), tenDich = (q.get('ten') || 'Tráng đinh').replace(/</g, '');
  const chonVk = k => LTR.coVk(k) ? k : 'quyen';
  const VK = [chonVk(q.get('a') || 'kiem'), chonVk(q.get('b') || 'quyen')];
  let soDich = Math.max(1, Math.min(8, so('n', 3)));
  const NV = [D[0].nv, D[1].nv];
  // lựa chọn của người chơi (nhớ trong trình duyệt; địa chỉ trang đè lên). Vào từ thôn thì chỉ số luôn ×1
  const CHON = { chieu: ['khi', 'loc', 'lien'], nt: 'khong', ntd: 'khong', cs: 1, cd: 'vo' };
  try { Object.assign(CHON, JSON.parse(nho('dau_chon', '{}'))); } catch (e) {}
  if (q.has('chieu')) CHON.chieu = q.get('chieu').split(',');
  for (const k of ['nt', 'ntd', 'cd']) if (q.has(k)) CHON[k] = q.get(k);
  if (q.has('cs')) CHON.cs = so('cs', 1); else if (parent !== window) CHON.cs = 1;
  CHON.chieu = [...new Set([...CHON.chieu.filter(k => CF.ky[k]), 'luot', 'xoay', 'bo'])].slice(0, 3);
  for (const k of ['nt', 'ntd']) if (!CF.nt[CHON[k]]) CHON[k] = 'khong';
  const san = await san3D();

  // ---------- trận (dữ liệu của LTR) và phần hình của từng người. Ảnh riêng mỗi người: cN thu nhỏ làm chỗ vẽ tạm
  const W = 512, H = 384, AX = 256, AY = 330, SC = S_ * .55, PXM = 128;
  cN.width = W; cN.height = H; cN.style.transform = '';
  let T = null, ta = null, V = [];                                            // V[i]: hình của T.P[i]; v.x, v.z, v.t: chỗ đứng, giờ động tác đã nội suy
  let kinh = [], bao = [], rung = 0, gio_ = 0, daKet = false;                 // kinh: vệt kình khí đang bay · gio_: giờ trận đã nội suy
  const dh = { du: 0 };                                                       // phần lẻ của bước
  const giu = {}, chuot = { x: 0, y: 0, co: false };
  let sttPhim = 0;
  const song = LTR.song, dich = p => p.phe !== ta.phe, rd = () => Math.random();       // rd: chỉ cho hiệu ứng hình
  const thayDon = () => goiY === 'luon' || (goiY === 'toc' && LTR.tocR(T, ta) >= CF.thayTu);
  function dungTran(t) {                                                      // vào một trận (mới, hoặc nạp từ LTR.luu)
    V.forEach(v => v.hinh.bo()); T = t; T.sk = []; ta = T.P.find(p => p.dk === 'tay') || T.P[0];
    kinh = []; bao = []; rung = 0; gio_ = T.gio; daKet = false; dh.du = 0; bamTruoc = {}; for (const k in giu) giu[k] = false;
    const ket = document.getElementById('ket'); if (ket) ket.innerHTML = '';
    V = T.P.map(p => { const anh = document.createElement('canvas'); anh.width = W; anh.height = H; return { i: p.i, anh, g: anh.getContext('2d'), nv: NV[dich(p) ? 1 : 0], hinh: san.nguoi(anh, W, H, AX, AY, PXM, dich(p) ? 0xa3372a : 0x2f6f66), tuDau: null, cuoi: null, soDat: p.soDat, x: p.x, z: p.z, t: p.t }; });
    chup(); san.lamLai();
  }
  const hatMoi = () => q.has('hat') ? so('hat') : Math.floor(Math.random() * 2 ** 31);
  function moi() {
    const ds = [{ phe: 0, dk: 'tay', x: 0, z: 1.5, vk: VK[0], nt: CHON.nt, cs: CHON.cs, luc, mau: so('mau', 1), chieu: CHON.chieu }];
    for (let i = 0; i < soDich; i++) { const a = -Math.PI / 2 + (i - (soDich - 1) / 2) * .62; ds.push({ phe: 1, dk: 'may', cap: CAP, x: Math.cos(a) * 4, z: 1.5 + Math.sin(a) * 4, vk: VK[1], nt: CHON.ntd, luc: giap, mau: so('maud', 1), chieu: CHON.cd === 'phap' ? 'phap' : null }); }
    dungTran(LTR.taoTran({ hat: hatMoi(), bk: san.BK - .2, dauThu: ds }));
  }
  // nội suy: nhớ trạng thái trước mỗi bước, vẽ ở giữa hai bước theo phần lẻ
  let gio0 = 0;
  function chup() { gio0 = T.gio; for (const v of V) { const p = T.P[v.i]; v.x0 = p.x; v.z0 = p.z; v.t0 = p.t; v.dat0 = p.soDat; } }
  function noiSuy(a) {
    const g = gio_; gio_ = gio0 + (T.gio - gio0) * a;
    for (const v of V) { const p = T.P[v.i]; v.x = v.x0 + (p.x - v.x0) * a; v.z = v.z0 + (p.z - v.z0) * a; v.t = v.dat0 === p.soDat && p.t >= v.t0 ? v.t0 + (p.t - v.t0) * a : p.t; }
    return Math.max(0, gio_ - g);
  }
  // việc xảy ra trong luật (T.sk) → chữ nổi, tia lửa, rung. [chữ, màu, cao thêm]
  const DO = '170,40,30', CHU = {
    mat: [n => '−' + n, DO], gongChiu: [n => 'gồng −' + n, DO], phaDo: [n => 'phá đỡ −' + n, DO], do: [n => 'đỡ −' + n, DO], giap: [n => 'giáp −' + n, DO],
    hoiMau: [n => '+' + n, '60,120,70'], hoiNl: [n => '+' + n + ' nội lực', '60,100,140'], ne: [() => 'né', '60,110,80'], gat: [() => 'GẠT', '190,130,10', 1.4],
    batNhau: [() => 'BẬT NHAU', '150,100,20', 1.5], giaoThu: [() => 'GIAO THỦ', '150,100,20', 1.5], loangChoang: [() => 'LOẠNG CHOẠNG', DO, 1], voGiap: [() => 'VỠ GIÁP', DO, 1],
    nang: [() => 'NẶNG', '190,90,20', 1], te: [() => 'tê liệt', '110,70,190', 1]
  };
  const nhan = (v, chu, mau, y = 0) => bao.push({ p: v, chu, mau, y, tuoi: 0 });
  function nhanSuKien() {
    for (const e of T.sk) {
      const a = T.P[e.a], b = T.P[e.b];
      if (e.k === 'chu') { const [f, mau, y] = CHU[e.m]; nhan(V[e.i], f(e.so), mau, y); if (e.m === 'phaDo') nhan(V[e.i], 'PHÁ ĐỠ', '190,90,20', 1); }
      else if (e.k === 'chieu') { if (e.lao || e.vang || T.P[e.i] === ta || thayDon()) nhan(V[e.i], e.ten, e.vang ? '190,130,0' : '90,60,30'); }
      else if (e.k === 'tia') tiaLua(a, b);
      else if (e.k === 'trung') fxTrung(a, b, e.don);
      else if (e.k === 'rung') rung = Math.max(rung, e.v);
      else if (e.k === 'kinh') kinh.push({ ...e, tuoi: 0 });
    }
    T.sk.length = 0;
  }
  const tiaLua = (a, b) => {
    const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
    bao.push({ p: { x, z }, chu: '✹', mau: '255,196,40', y: -3, tuoi: .55, co: 46, no: 1 });
    for (let i = 0; i < 7; i++) { const g = i * .9 + Math.random(), v = 2.2 + Math.random() * 1.8; bao.push({ p: { x, z }, chu: '✦', mau: i % 2 ? '255,230,150' : '235,130,20', y: -3 - Math.random(), tuoi: .5, co: 14 + Math.random() * 10, vx: Math.cos(g) * v, vz: Math.sin(g) * v }); }
  };

  // ---------- hiệu ứng đòn và chiêu (nút «Hiệu ứng» bật / tắt; ?fx=0 / 1). Chỉ là hình, không đổi luật đấu.
  // Gắn vào tay / binh khí: gió quét theo đường đánh, chiêu có lửa · điện · băng · gió. Vẽ lên ảnh riêng của người (fxDon). Vòng hitbox dưới đất KHÔNG phải hiệu ứng.
  let fxBat = q.has('fx') ? q.get('fx') !== '0' : nho('dau_fx', '1') !== '0';
  const rgb_ = h => `${h >> 16 & 255},${h >> 8 & 255},${h & 255}`;
  const mauDon = d0 => d0.C.to || (d0.gong ? 0xe0661a : d0.vang ? 0xe0a300 : d0.tu ? 0x8fd8ff : 0xfff2d0);
  const hat = (x, z, ang, v, n, chu, mau, co, y = 0) => { for (let i = 0; i < n; i++) { const g = ang(i), s = v * (.6 + rd() * .8); bao.push({ p: { x, z }, chu: chu[i % chu.length], mau: Array.isArray(mau) ? mau[i % mau.length] : mau, y: -3 - rd() * 1.5 + y, tuoi: .45, co: co * (.7 + rd() * .6), vx: Math.cos(g) * s, vz: Math.sin(g) * s }); } };
  function fxTrung(a, b, d0) {                                             // lúc trúng người: tóe tia, vòng nổ; chiêu / gồng nặng hơn; hiệu ứng nguyên tố
    if (!fxBat) return;
    const C = d0.C, to = mauDon(d0), rgb = rgb_(to), nang = d0.tu || d0.gong || d0.vang, g0 = Math.atan2(b.z - a.z, b.x - a.x);
    hat(b.x, b.z, () => g0 + (rd() - .5) * 2.4, nang ? 6.5 : 4.5, nang ? 13 : 7, ['✦', '✧', '✹'], [rgb, '255,245,220'], nang ? 22 : 15);
    bao.push({ p: { x: b.x, z: b.z }, chu: '✹', mau: rgb, y: -3, tuoi: .6, co: nang ? 56 : 34 });
    const H = C.hieu || {};
    if (H.chay) hat(b.x, b.z, () => rd() * 6.28, 2, 6, ['✹', '•'], '255,120,30', 18);
    if (H.te) hat(b.x, b.z, () => rd() * 6.28, 5, 8, ['ϟ', '✦'], '160,110,255', 20);
    if (H.lam) hat(b.x, b.z, () => rd() * 6.28, 3, 7, ['✻', '❋'], '150,220,255', 20);
    if (C.day) hat(b.x, b.z, () => g0 + (rd() - .5) * 1.2, 7, 6, ['≈', '〜'], '120,210,160', 22);
  }
  function fxTrang(dt) {                                                   // trạng thái đang chịu: cháy, tê, chậm
    if (!fxBat) return;
    for (const v of V) {
      const p = T.P[v.i]; if (!song(p)) continue; v.fxT = (v.fxT || 0) - dt; if (v.fxT > 0) continue; v.fxT = .13;
      if (p.chay && p.chay.con > 0) hat(p.x, p.z, () => rd() * 6.28, .8, 1, ['✹', '•'], '255,130,30', 14, .8);
      if (p.lam > 0) hat(p.x, p.z, () => rd() * 6.28, 1.2, 1, ['✻', '•'], '150,220,255', 14, .8);
      if (p.choang > gio_) hat(p.x, p.z, () => rd() * 6.28, 3, 1, ['ϟ'], '170,120,255', 16, .5);
    }
  }

  const FXM = { thuong: [255, 255, 255], nang: [255, 250, 235], gong: [255, 150, 50], vang: [255, 210, 70], khi: [190, 240, 255], hoa: [255, 130, 40], loi: [170, 130, 255], bang: [150, 225, 255], phong: [130, 230, 170] };
  const FXKH = { [0xff7a22]: 'hoa', [0x9a6cff]: 'loi', [0x7fd8ff]: 'bang', [0x66cc99]: 'phong' };
  function fxDon(v, p, S, coKiem) {
    if (!fxBat) { v.fxH = null; v.fxP = null; return; }
    const g = v.g, d0 = p.don, T = gio_, kep01 = v => Math.max(0, Math.min(1, v));
    const phoi = u => [(p.mat < 0 ? -u[0] : u[0]) * SC + AX - SC * GIUA * p.mat, u[1] * SC + AY - DAT * SC];
    const tay = (b, k) => phoi(ap(S.G, ap(S.B[b], KHOP[k].nam)));
    const pts = coKiem ? [phoi(S.mui), phoi(S.giua), phoi(ap(S.G, ap(S.B.gan3, KHOP.gan.cam)))] : [tay('gan3', 'gan'), tay('xa3', 'xa')];
    const kind = !d0 ? null : d0.gong ? 'gong' : d0.vang ? 'vang' : d0.tu ? (FXKH[d0.C.to] || 'khi') : (d0.loai === 'nang' ? 'nang' : 'thuong');
    const skill = kind && kind !== 'thuong' && kind !== 'nang';
    v.fxH = v.fxH || []; v.fxP = v.fxP || [];
    const dt = v.fxG === undefined ? 0 : Math.min(.05, Math.max(0, T - v.fxG));
    if (v.fxG !== T) { v.fxH.push({ t: T, pts, kind }); v.fxG = T; }
    while (v.fxH.length && T - v.fxH[0].t > .16) v.fxH.shift();
    const H = v.fxH;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    // 1) gió quét: vệt theo đường đi của mũi / nắm đấm, mờ dần; chỉ hiện khi đủ nhanh
    for (let i = 1; i < H.length; i++) {
      const a = H[i - 1], b = H[i]; if (!b.kind) continue;
      const sk = b.kind !== 'thuong' && b.kind !== 'nang', col = FXM[b.kind], age = 1 - (T - b.t) / .16;
      const sp = Math.hypot(b.pts[0][0] - a.pts[0][0], b.pts[0][1] - a.pts[0][1]) / Math.max(.004, b.t - a.t);
      const al = kep01((sp - 250) / 600) * age * (sk ? .85 : b.kind === 'nang' ? .7 : .6);
      if (al < .02) continue;
      if (coKiem) {
        g.fillStyle = `rgba(${col},${al})`; g.beginPath(); g.moveTo(a.pts[1][0], a.pts[1][1]); g.lineTo(a.pts[0][0], a.pts[0][1]); g.lineTo(b.pts[0][0], b.pts[0][1]); g.lineTo(b.pts[1][0], b.pts[1][1]); g.fill();
      } else for (let h = 0; h < 2; h++) {
        g.strokeStyle = `rgba(${col},${al})`; g.lineWidth = (sk ? 12 : 8) * age; g.beginPath(); g.moveTo(a.pts[h][0], a.pts[h][1]); g.lineTo(b.pts[h][0], b.pts[h][1]); g.stroke();
        if (i === H.length - 1 && sp > 500) for (let k = -1; k <= 1; k++) {            // vài sợi gió kéo phía sau nắm đấm
          const dx = a.pts[h][0] - b.pts[h][0], dy = a.pts[h][1] - b.pts[h][1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, L = 38 + k * 12 + (h ? 10 : 0);
          g.strokeStyle = `rgba(${col},${al * .8})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(b.pts[h][0] - uy * k * 9, b.pts[h][1] + ux * k * 9); g.lineTo(b.pts[h][0] - uy * k * 9 + ux * L, b.pts[h][1] + ux * k * 9 + uy * L); g.stroke();
        }
      }
    }
    // 2) chiêu / gồng: phát ra từ tay (đấm) hoặc mũi + giữa lưỡi (cầm binh khí)
    const em = coKiem ? [pts[0], pts[1]] : pts, rate = n => { const x = n * dt; return Math.floor(x) + (Math.random() < x % 1 ? 1 : 0); };
    if (d0 && skill) {
      const col = FXM[kind], pul = .75 + .25 * Math.sin(T * 40);
      for (const e of em) {                                                // quầng sáng
        const r = kind === 'phong' ? 24 : 36, gr = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], r);
        gr.addColorStop(0, `rgba(255,255,255,${.5 * pul})`); gr.addColorStop(.35, `rgba(${col},${.45 * pul})`); gr.addColorStop(1, `rgba(${col},0)`);
        g.fillStyle = gr; g.beginPath(); g.arc(e[0], e[1], r, 0, 6.28); g.fill();
        if (kind === 'hoa') for (let k = rate(150); k > 0; k--) v.fxP.push({ x: e[0] + (rd() - .5) * 12, y: e[1] + (rd() - .5) * 12, vx: (rd() - .5) * 50, vy: -60 - rd() * 110, l: .3 + rd() * .3, r: 9 + rd() * 10, kind });
        else if (kind === 'bang') for (let k = rate(80); k > 0; k--) v.fxP.push({ x: e[0] + (rd() - .5) * 20, y: e[1] + (rd() - .5) * 14, vx: (rd() - .5) * 70, vy: 10 + rd() * 40, l: .4 + rd() * .3, r: 4 + rd() * 4, kind });
        else if (kind !== 'loi' && kind !== 'phong') for (let k = rate(50); k > 0; k--) v.fxP.push({ x: e[0], y: e[1], vx: (rd() - .5) * 130, vy: -30 - rd() * 80, l: .25 + rd() * .25, r: 2.5 + rd() * 2.5, kind });
        if (kind === 'loi') for (let k = 0; k < 3; k++) {                  // tia điện giật tứ phía
          let x = e[0], y = e[1], a = rd() * 6.28; const pt = [[x, y]];
          for (let j = 0; j < 6; j++) { a += (rd() - .5) * 1.6; x += Math.cos(a) * (12 + rd() * 12); y += Math.sin(a) * (12 + rd() * 12); pt.push([x, y]); }
          for (const [w, c] of [[4, 'rgba(150,100,255,.55)'], [1.6, 'rgba(255,255,255,.95)']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pt.forEach(([u, v], j) => j ? g.lineTo(u, v) : g.moveTo(u, v)); g.stroke(); }
        }
        if (kind === 'phong') for (let j = 0; j < 3; j++) { g.strokeStyle = `rgba(${col},${.75 - j * .18})`; g.lineWidth = 3; g.beginPath(); g.arc(e[0], e[1], 22 + j * 12, T * 14 + j * 2.1, T * 14 + j * 2.1 + 2); g.stroke(); }
      }
    }
    // 3) hạt (tàn lửa, mảnh băng, tia lửa)
    v.fxP = v.fxP.filter(z => (z.l -= dt) > 0);
    for (const z of v.fxP) {
      z.x += z.vx * dt; z.y += z.vy * dt; const k = kep01(z.l / .4);
      if (z.kind === 'hoa') { const r = z.r * (.4 + k * .6), gr = g.createRadialGradient(z.x, z.y, 0, z.x, z.y, r); gr.addColorStop(0, `rgba(255,235,130,${.95 * k})`); gr.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = gr; g.beginPath(); g.arc(z.x, z.y, r, 0, 6.28); g.fill(); }
      else if (z.kind === 'bang') { g.fillStyle = `rgba(190,235,255,${.9 * k})`; g.strokeStyle = `rgba(255,255,255,${k})`; g.lineWidth = 1; g.beginPath(); g.moveTo(z.x, z.y - z.r * 1.6); g.lineTo(z.x + z.r, z.y); g.lineTo(z.x, z.y + z.r * 1.6); g.lineTo(z.x - z.r, z.y); g.closePath(); g.fill(); g.stroke(); }
      else { g.fillStyle = `rgba(${FXM[z.kind]},${k})`; g.beginPath(); g.arc(z.x, z.y, z.r * k + .5, 0, 6.28); g.fill(); }
    }
    g.restore();
  }

  // ---------- người bấm
  const hai = (duong, am) => Math.sign((giu[duong] || 0) - (giu[am] || 0));   // giữ lại thứ tự bấm: hai phím đối nhau thì phím sau thắng
  const huongGiu = () => [hai('d', 'a'), hai('s', 'w')];
  const dua = () => LTR.nhap(T, ta.i, { h: huongGiu(), ngam: (chuot.co && san.chiDat(chuot.x, chuot.y)) || null });      // hướng đi, chỗ con trỏ trên đất: đưa cho luật trước mỗi khung và mỗi lần bấm

  // ---------- vẽ một người vào ảnh riêng
  function veNguoi(v, p) {
    if (!DONG[p.ten] && p.ten.includes('__')) doiTay(p.ten.slice(0, p.ten.lastIndexOf('__')), p.thu);      // động tác đổi thân: dựng khi cần
    if (v.soDat !== p.soDat) { v.soDat = p.soDat; v.tuDau = v.cuoi; }
    const M = DONG[p.ten], nv = v.nv;
    let T = v.t; if (p.het && M) T = Math.min(T, M.k[M.k.length - 1][0]);
    let s = tuThe(p.ten, T);
    s = { ...s, gx: 0 };                                                   // chỗ đứng do sân quyết, không theo bước lao trong động tác
    const tn = p.don ? .08 : .14;
    if (v.tuDau && p.tgNoi < tn) s = noi(v.tuDau, s, EM.muot(p.tgNoi / tn));
    v.cuoi = s;
    nv.chanNgang = null; nv.vuKhi = (M || {}).vk || (DONG[p.thu] || {}).vk; nv.doiTay = p.mat < 0;
    const S = nv.tinh(s, 0); S.lop = lopTai(p.ten, T);
    ve.bat({ s: SC, ox: AX - SC * GIUA * p.mat, oy: AY - DAT * SC, lat: p.mat < 0 }, false);
    const xoay = xoayMat(p.ten, T, s);
    if (xoay && nv.coMat(xoay.ten)) nv.veMat(S, xoay.ten, xoay.rong, { kiem: true, nhay: s.nhay, chan: xoay.chan, khung: xoay.khung, w: xoay.w });
    else nv.ve(S, { kiem: p.vk !== 'quyen' && !(M || {}).tay_khong, nhay: s.nhay });
    v.g.clearRect(0, 0, W, H); v.g.drawImage(cN, 0, 0);
    fxDon(v, p, S, p.vk !== 'quyen' && !(M || {}).tay_khong);
  }

  // ---------- giao diện
  const hud = document.createElement('div'); hud.id = 'hud';
  const css = document.createElement('style');
  css.textContent = `html,body{margin:0;height:100%;overflow:hidden}#may{display:none}
  #san3d{position:fixed;inset:0;z-index:1;width:100%;height:100%;display:block;cursor:crosshair;touch-action:none}
  #hud{position:fixed;inset:0;z-index:2;pointer-events:none;user-select:none;font:14px system-ui;color:#2c2318;overflow:hidden}
  #hud .o{background:rgba(244,239,228,.9);border:2px solid #7a6a52;border-radius:10px}
  #hud .tren{position:absolute;top:8px;left:50%;transform:translateX(-50%);padding:3px 14px;white-space:nowrap;text-align:center}#hud .tren small{font-size:11px}#hud [data-k=c1],#hud [data-k=c2],#hud [data-k=c3]{border-color:#2f7fd0;border-width:2.5px}#hud .vk{font-size:12px;pointer-events:auto;margin-top:2px}#hud .vk button{width:auto;height:auto;padding:2px 9px;margin-left:4px}
  #hud .duoi{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);padding:6px;pointer-events:auto;white-space:nowrap}
  #hud .mau{display:flex;gap:10px;margin-bottom:5px;font-size:12px}#hud .mau>div{flex:1}
  #hud .thanh{background:#0002;border-radius:5px;overflow:hidden;height:9px}#hud .thanh i{display:block;height:100%;background:#b4432f}#hud .thanh.t i{background:#3f6f8f}
  #hud .hang{display:flex;gap:5px}
  #hud .di{position:absolute;left:8px;bottom:110px;display:grid;grid-template-columns:repeat(3,50px);gap:4px;pointer-events:auto}
  #hud button{width:70px;height:46px;padding:2px;border:1.5px solid #7a6a52;border-radius:8px;background:#fbf7ec;font:600 11.5px/1.15 system-ui;color:inherit;cursor:pointer;touch-action:none;white-space:normal}
  #hud .di button{width:50px;height:42px}
  #hud button.giu{background:#e0a458}#hud button:disabled{opacity:.45}#hud small{display:block;font-weight:400;opacity:.65;font-size:10.5px}
  #hud .dau{position:absolute;transform:translate(-50%,-100%);width:42px}#hud .dau b{display:block;text-align:center;color:#a4271a;font-size:20px;line-height:18px;text-shadow:0 0 4px #fff}
  #hud .dau .thanh{height:4px;margin-top:2px;background:#0007}#hud .dau .thanh.g i{background:#58b4ff}#hud .thanh.n i{background:#7a5bb0}
  #hud .chu{position:absolute;transform:translate(-50%,-50%);font:700 17px "Times New Roman",serif;white-space:nowrap;text-shadow:0 0 3px #f4efe4,0 0 5px #f4efe4}
  #ket{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);padding:14px 24px;text-align:center;font:700 24px serif;pointer-events:auto;white-space:nowrap}
  #ket:empty{display:none}#chon{position:absolute;left:8px;top:96px;max-width:min(330px,94vw);max-height:calc(100% - 200px);overflow:auto;padding:6px 8px;pointer-events:auto;font-size:12px}#chon[hidden]{display:none}#chon p{margin:6px 0 2px;font-weight:700}#chon button{width:auto;height:auto;padding:3px 8px;margin:0 3px 3px 0}#ket button{width:auto;height:auto;padding:8px 18px;margin:6px 3px 0;font-size:14px}
  @media (pointer:fine){#hud .di{display:none}}
  @media (max-width:640px){#hud button{width:10vw;font-size:10px}#hud .hang{gap:3px}#hud .duoi{padding:4px}#hud button small{font-size:9px}}`;
  document.head.appendChild(css);
  const TEN_CAP = { thuong: 'thường', kho: 'khó', ratkho: 'rất khó' };
  const TEN_VK = { quyen: 'tay không', kiem: 'kiếm', gay: 'gậy' };
  const nutH = (k, chu, phim) => `<button data-k="${k}">${chu}<small>${phim}</small></button>`;
  const PHIMC = { c1: 'Q', c2: 'E', c3: 'R' };
  hud.innerHTML = `<div id="tren_dau"></div><div id="chu"></div><div class="o tren"><b></b><small class="goi">nháy đúp hướng: lướt · lùi ra xa là đỡ · né lúc đang đánh tốn nội lực · trúng đòn vẫn đánh trả được: thành giao thủ · cạn Thế thì loạng choạng</small>
    <div class="vk">Máy: ${Object.keys(TEN_CAP).map(k => `<button data-cap="${k}">${TEN_CAP[k]}</button>`).join('')} <button data-goi></button> <button data-fx></button> <button data-mo>Chiêu &amp; nội tại</button></div>
    ${parent === window ? '<div class="vk">Địch cầm: ' + Object.keys(TEN_VK).filter(k => chonVk(k) === k).map(k => `<button data-vk="${k}">${TEN_VK[k]}</button>`).join('') + '</div>' : ''}</div>
    <div class="di"><span></span>${nutH('w', '▲', 'W')}<span></span>${nutH('a', '◀', 'A')}${nutH('s', '▼', 'S')}${nutH('d', '▶', 'D')}</div>
    <div class="o duoi"><div class="mau"><div><span></span><div class="thanh"><i></i></div></div><div><span></span><div class="thanh t"><i></i></div></div><div><span></span><div class="thanh n"><i></i></div></div></div>
      <div class="hang">${nutH('nhanh', 'Ngang', 'chuột trái')}${nutH('nang', 'Bổ / đâm', 'chuột phải')}${CF.gat.bat ? nutH('gat', 'Gạt', 'F / 2 chuột') : ''}${nutH('ne', 'Né', 'Space')}
      ${['c1', 'c2', 'c3'].map(k => nutH(k, '…', PHIMC[k])).join('')}
      ${CF.vat.map((v, k) => nutH('v' + k, v.ten, String(k + 1))).join('')}</div></div><div id="ket" class="o"></div><div id="chon" class="o" hidden></div>`;
  document.body.appendChild(hud);
  const $ = s => hud.querySelector(s);
  let bamTruoc = {};                                                        // lần bấm hướng trước, để nhận nháy đúp
  const bam = (k, co) => {
    if ('wasd'.includes(k)) {
      giu[k] = co ? ++sttPhim : 0; dua();
      if (co) { if (T.gio - (bamTruoc[k] ?? -9) <= CF.luot.nhay && LTR.luotTay(T, ta.i, huongGiu())) bamTruoc[k] = -9; else bamTruoc[k] = T.gio; }
    } else {
      if (k === 'nhanh' || k === 'nang') giu[k] = co;
      dua(); LTR.bam(T, ta.i, k, co);
    }
    const b = $(`[data-k="${k}"]`); if (b) b.classList.toggle('giu', co);
  };
  hud.querySelectorAll('button[data-k]').forEach(b => {
    b.onpointerdown = e => { e.preventDefault(); if (e.pointerType === 'touch') chuot.co = false; b.setPointerCapture(e.pointerId); bam(b.dataset.k, true); };
    b.onpointerup = b.onpointercancel = () => bam(b.dataset.k, false);
  });
  // đọc theo vị trí phím (e.code) để bộ gõ tiếng Việt không làm sai phím
  const PHIM = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', ArrowUp: 'w', ArrowLeft: 'a', ArrowDown: 's', ArrowRight: 'd', Space: 'ne', KeyF: 'gat', KeyQ: 'c1', KeyE: 'c2', KeyR: 'c3', Digit1: 'v0', Digit2: 'v1' };
  // Bộ gõ tiếng Việt kiểu Telex nuốt phím W rồi gửi ký tự «ư» / «w» (e.code rỗng): nhận theo ký tự, nhả theo phím thật
  addEventListener('keydown', e => { const k = PHIM[e.code] || (/^[wư]$/i.test(e.key) ? 'w' : null); if (k && !e.ctrlKey && !e.metaKey) { e.preventDefault(); if (!e.repeat) bam(k, true); } });
  addEventListener('keyup', e => { const k = PHIM[e.code]; if (k) bam(k, false); });
  addEventListener('contextmenu', e => e.preventDefault());
  const CHUOT = { 0: 'nhanh', 2: 'nang' }, nhoChuot = e => { if (e.target.id === 'san3d') { chuot.x = e.clientX; chuot.y = e.clientY; chuot.co = true; } };
  addEventListener('mousemove', nhoChuot);
  addEventListener('mousedown', e => { if (e.target.id === 'san3d' && CHUOT[e.button]) { e.preventDefault(); window.focus(); nhoChuot(e); bam(CHUOT[e.button], true); } });
  addEventListener('mouseup', e => { if (CHUOT[e.button] && giu[CHUOT[e.button]]) bam(CHUOT[e.button], false); });
  addEventListener('blur', () => { for (const k in giu) giu[k] = false; if (T) LTR.thaHet(T, ta.i); });
  function hienKet() {
    if (!T.xong) return; const thang = T.xong.phe === ta.phe;
    const o = $('#ket');
    o.innerHTML = `<div>${thang ? 'Bạn thắng' : 'Bạn thua'}</div>`;
    const nut = (chu, f) => { const b = document.createElement('button'); b.textContent = chu; b.onclick = f; o.appendChild(b); };
    nut('Đấu lại', moi);
    if (parent !== window) nut('Về thôn', () => parent.postMessage({ kieu: 'dau_tay', thang, mau: ta.mau / ta.mauMax }, '*'));
    else for (const n of [1, 3, 5]) nut(`Đấu ${n} địch`, () => { soDich = n; moi(); });
  }

  // ---------- dựng hình một khung
  const thanhDau = [], chuDiv = [];
  const lay = (ds, i, cha, tao_) => ds[i] || (ds[i] = $(cha).appendChild(tao_()));
  const div = (lop, html = '') => () => { const e = document.createElement('div'); e.className = lop; e.innerHTML = html; return e; };
  const QUAT = Math.PI / 180;
  function dung3D(dt) {
    san.batDau(); { const v = V[ta.i]; san.theo(v.x, v.z, rung, dt); }
    kinh.forEach(z => {                                                    // trăng khuyết lao đi, kéo vệt mờ
      for (let i = 0; i < 4; i++) { const d = Math.min(z.tam, z.tuoi / .26 * z.tam) - i * .55; if (d < 0) continue; san.vung(z.x + z.ux * (d - 1.3), z.z + z.uz * (d - 1.3), z.ux, z.uz, 1.3, 1.7 - i * .2, i ? 0x8fd8ff : 0xf2fdff, (.85 - i * .2) * Math.min(1, (.34 - z.tuoi) / .1)); }
    });
    bao.forEach(z => { if (z.no && z.tuoi < .75) { const u = (z.tuoi - .55) / .2; san.vung(z.p.x, z.p.z, 1, 0, .35 + u * 1.3, 6.28, 0xffc640, .7 * (1 - u)); } });   // vòng nổ lúc giao thủ
    if (song(ta)) san.vung(V[ta.i].x, V[ta.i].z, ta.aim[0], ta.aim[1], .95, .7, 0x2f6f66, .5);             // mũi ngắm
    let nb = 0, nc = 0;
    for (const v of V) {
      const p = T.P[v.i]; veNguoi(v, p);
      const n = p.don, xanh = !!(n && n.tu && !n.vang && !n.da), vang = !!(n && n.vang && !n.da), lau = p.gong ? gio_ - p.gong.tu : 0;
      v.hinh.cap(v.x, v.z, p.chop > 0 ? [2.2, 1, .9] : p.het ? [.6, .6, .6] : (vang && n.gong) || lau >= CF.gong.day ? [2.4, 1, .2] : vang ? [2.3, 1.7, .25] : lau > .15 ? [1.5, 1.15, .7] : xanh ? [.7, 1.3, 2.6] : [1, 1, 1], !p.het);
      if (p.gong && !p.het) san.vung(v.x, v.z, p.aim[0], p.aim[1], .4 + .5 * Math.min(1, lau / CF.gong.day), 6.28, 0xe0661a, .45);
      if (vang) san.vung(v.x, v.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, n.gong ? 0xe0661a : 0xe0a300, .4);    // gồng (cam) và chiêu vàng: luôn thấy
      else if (xanh && thayDon()) {
        san.vung(v.x, v.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0x2f7fd0, dich(p) ? .45 : .2);
        if (dich(p)) san.vung(v.x, v.z, p.aim[0], p.aim[1], .75, 6.28, 0x58b4ff, .4);
      }
      if (n && n.C.to && (n.da ? gio_ - n.luc < .28 : true)) {              // công pháp: màu nguyên tố dưới đất
        const f = n.da ? 1 - (gio_ - n.luc) / .28 : 0;
        if (n.da) san.vung(v.x, v.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, n.C.to, .7 * f);
        else san.vung(v.x, v.z, p.aim[0], p.aim[1], .6, 6.28, n.C.to, .55);
      }
      if (n && dich(p) && !n.da && !n.tu && !n.vang && thayDon()) {                                            // vùng đỏ: đòn địch sắp quét, đầy dần tới lúc chạm
        const f = 1 - Math.max(0, n.luc - gio_) / Math.max(.01, n.cham / n.toc);
        san.vung(v.x, v.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0xa8321f, .14); san.vung(v.x, v.z, p.aim[0], p.aim[1], n.C.tam * Math.max(.05, f), n.C.cung * QUAT, 0xa8321f, .26);
      } else if (n && !dich(p) && n.da && gio_ - n.luc < .16) san.vung(v.x, v.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0xfff6dc, .55 * (1 - (gio_ - n.luc) / .16));   // vệt quét đòn của bạn
      if (p === ta || p.het) continue;
      const e = lay(thanhDau, nb++, '#tren_dau', div('dau', '<b></b><div class="thanh"><i></i></div><div class="thanh t"><i></i></div><div class="thanh g"><i></i></div>')), [sx, sy] = san.chieu(v.x, 2.15, v.z);
      e.style.display = ''; e.style.left = sx + 'px'; e.style.top = sy + 'px';
      e.children[1].firstChild.style.width = 100 * p.mau / p.mauMax + '%'; e.children[2].firstChild.style.width = Math.max(0, 100 * p.the / CF.the) + '%';
      e.children[3].style.display = xanh ? '' : 'none'; e.children[3].firstChild.style.width = Math.max(0, 100 * p.giap / (p.mauMax * CF.giapChieu)) + '%';
      e.firstChild.textContent = thayDon() && n && !n.da && n.luc - gio_ < CF.baoTruoc ? '!' : '';
    }
    for (let i = nb; i < thanhDau.length; i++) thanhDau[i].style.display = 'none';
    bao.forEach(z => {
      const e = lay(chuDiv, nc++, '#chu', div('chu')), tg = z.tuoi - (z.vx ? .5 : 0), [sx, sy] = san.chieu(z.p.x + (z.vx || 0) * tg, 2.3 + z.tuoi * .8 + z.y * .4, z.p.z + (z.vz || 0) * tg);
      e.style.display = ''; e.style.fontSize = z.co ? z.co + 'px' : ''; e.textContent = z.chu; e.style.color = `rgb(${z.mau})`; e.style.opacity = Math.min(1, (.9 - z.tuoi) / .3); e.style.left = sx + 'px'; e.style.top = sy + 'px';
    });
    for (let i = nc; i < chuDiv.length; i++) chuDiv[i].style.display = 'none';
    san.ve();
    const [a, b, c] = $('.mau').children;
    c.firstChild.textContent = `Nội lực ${Math.round(ta.nl)}`; c.lastChild.firstChild.style.width = Math.max(0, ta.nl) + '%';
    a.firstChild.textContent = `Máu ${Math.round(Math.max(0, ta.mau))} / ${ta.mauMax}` + (ta.don && ta.don.tu && !ta.don.vang && !ta.don.da ? ` · giáp ${Math.round(Math.max(0, ta.giap))}` : ''); a.lastChild.firstChild.style.width = Math.max(0, 100 * ta.mau / ta.mauMax) + '%';
    b.firstChild.textContent = `Thế ${Math.round(Math.max(0, ta.the))}`; b.lastChild.firstChild.style.width = Math.max(0, ta.the) + '%';
    $('.tren b').textContent = `${tenDich}: còn ${T.P.filter(p => dich(p) && !p.het).length} / ${T.P.filter(dich).length}`;
    ['c1', 'c2', 'c3'].forEach(k => { const e = $(`[data-k="${k}"]`), h = ta.hoi[k], K = LTR.ky(ta, k); e.disabled = h > 0 || ta.nl < K.C.nl; e.firstChild.textContent = K.ten; e.querySelector('small').textContent = h > 0 ? h.toFixed(1) + 's' : PHIMC[k]; });
    for (const k of ['nhanh', 'nang']) $(`[data-k="${k}"]`).disabled = gio_ < ta.ke || gio_ < ta.nghiTrang;    // đang khựng / hết chuỗi
    if (CF.gat.bat) { const e = $('[data-k="gat"]'), h = ta.gatHoi - gio_; e.disabled = h > 0; e.querySelector('small').textContent = h > 0 ? h.toFixed(1) + 's' : 'F / 2 chuột'; }
    { const e = $('[data-k="ne"]'), h = ta.neHoi - gio_; e.disabled = h > 0; e.querySelector('small').textContent = h > 0 ? h.toFixed(1) + 's' : 'Space'; }
    CF.vat.forEach((o, k) => { const e = $(`[data-k="v${k}"]`); e.disabled = ta.vat[k] <= 0; e.querySelector('small').textContent = `${k + 1} · còn ${ta.vat[k]}`; });
  }

  const veNut = () => {
    hud.querySelectorAll('[data-cap]').forEach(b => b.classList.toggle('giu', b.dataset.cap === CAP));
    $('[data-goi]').textContent = `Thấy đòn: ${THAY[goiY]}`; $('.goi').style.display = goiY === 'tat' ? 'none' : '';
    $('[data-fx]').textContent = `Hiệu ứng: ${fxBat ? 'bật' : 'tắt'}`; $('[data-fx]').classList.toggle('giu', fxBat);
  };
  const doiCap = k => { if (!CF.cap[k]) return; CAP = k; ghi('dau_cap', k); veNut(); moi(); };
  const doiGoi = k => { if (!THAY[k]) return; goiY = k; ghi('dau_thay', k); veNut(); };
  hud.querySelectorAll('[data-cap]').forEach(b => { b.onclick = () => { doiCap(b.dataset.cap); b.blur(); }; });
  $('[data-goi]').onclick = e => { const k = Object.keys(THAY); doiGoi(k[(k.indexOf(goiY) + 1) % k.length]); e.target.blur(); };
  $('[data-fx]').onclick = e => { fxBat = !fxBat; ghi('dau_fx', fxBat ? '1' : '0'); veNut(); e.target.blur(); };
  veNut();
  const veChon = () => {
    const nhom = (ten, ds) => `<p>${ten}</p>` + ds.map(([k, v, chu, on]) => `<button data-c="${k}" data-v="${v}" class="${on ? 'giu' : ''}">${chu}</button>`).join('');
    const tenKy = k => { const K = CF.ky[k]; return K.vo ? CF.bo[VK[0]][K.vo][1] : K.ten; };
    $('#chon').innerHTML = nhom('Chiêu của bạn (3 ô Q E R)', Object.keys(CF.ky).map(k => { const i = CHON.chieu.indexOf(k); return ['chieu', k, (i < 0 ? '' : 'QER'[i] + ' · ') + tenKy(k), i >= 0]; }))
      + nhom('Nội tại của bạn', Object.entries(CF.nt).map(([k, v]) => ['nt', k, v.ten, CHON.nt === k]))
      + nhom('Nội tại của địch', Object.entries(CF.nt).map(([k, v]) => ['ntd', k, v.ten, CHON.ntd === k]))
      + nhom('Chiêu của địch', [['cd', 'vo', 'võ', CHON.cd === 'vo'], ['cd', 'phap', 'có công pháp', CHON.cd === 'phap']])
      + (parent === window ? nhom('Chỉ số của bạn so với địch', [.7, 1, 1.5, 2].map(v => ['cs', v, '×' + v, CHON.cs === v])) : '');
    $('#chon').querySelectorAll('button').forEach(b => { b.onclick = () => doiChon(b.dataset.c, b.dataset.v); });
  };
  const doiChon = (k, v) => {
    if (k === 'chieu') { if (!CHON.chieu.includes(v)) CHON.chieu = [...CHON.chieu.slice(1), v]; }
    else CHON[k] = k === 'cs' ? +v : v;
    ghi('dau_chon', JSON.stringify(CHON)); veChon(); if (ta) moi();
  };
  $('[data-mo]').onclick = e => { $('#chon').hidden = !$('#chon').hidden; e.target.blur(); };
  const doiVk = k => { VK[1] = chonVk(k); hud.querySelectorAll('[data-vk]').forEach(b => b.classList.toggle('giu', b.dataset.vk === VK[1])); moi(); };
  hud.querySelectorAll('[data-vk]').forEach(b => { b.onclick = () => { doiVk(b.dataset.vk); b.blur(); }; });
  doiVk(VK[1]);
  veChon();
  window.DAU = { CF, san, dung: false, get T() { return T; }, get P() { return T.P; }, get ta() { return ta; }, get xong() { return T.xong && { thang: T.xong.phe === ta.phe }; }, get gio() { return T.gio; }, bam,
    buoc: () => { chup(); dua(); LTR.buoc(T); nhanSuKien(); noiSuy(1); }, ve: dung3D, moi: n => { if (n) soDich = n; moi(); }, luu: () => LTR.luu(T), nap: o => { const t = LTR.nap(o); if (t) dungTran(t); return !!t; }, doiVk, doiCap, doiGoi, doiChon, CHON, chuot };
  batDau = () => {};
  let truoc_ = 0;
  vong = function vongDau(luc_) {                                         // thay vòng lặp của trang xương
    const dt = Math.min(.05, (luc_ - truoc_) / 1000 || 0); truoc_ = luc_;
    if (!window.DAU.dung) {
      dua(); const le = LTR.tien(T, dh, dt, chup, nhanSuKien), troi = noiSuy(le);      // troi: giờ trận đã qua trong khung này (0 lúc đứng hình)
      rung = Math.max(0, rung - troi * 4);
      bao.forEach(z => z.tuoi += troi); bao = bao.filter(z => z.tuoi < .9); fxTrang(troi);
      kinh.forEach(z => z.tuoi += troi); kinh = kinh.filter(z => z.tuoi < .34);
      if (T.xong && !daKet) { daKet = true; const t = T; setTimeout(() => { if (T === t) hienKet(); }, 600); }
      dung3D(dt || .016);
    }
    requestAnimationFrame(vongDau);
  };
  window.focus();
}
