/* DIO — bước 4.2 (the_gioi/173 O2: §4.2, §4.4, §4.6): người chơi đi từng ô trên lưới Đại Dực, tự đi tới đích, vào nút, sương mù theo ô.
   Chỉ có người chơi đi ô; NPC, đoàn hàng, tin vẫn chạy trên nút – cạnh. Cần OBD (o_ban_do.js), nên chỉ có ở ?dd=1; tắt: ?dio=0 (hoặc ?o=0). Màn hình: ui/ban_do_o.js.
   Giờ mỗi bước lấy từ OBD.buoc / gioO / boDo, ở đây không có công thức giờ nào khác.

   Trạng thái trong S (lưu, chụp như mọi thứ khác):
     S.o     = { o: ô đang đứng, tu: nút vừa rời, c: [b, k] | null }   chỉ có khi đang ở NGOÀI nút. c: đang theo cạnh tu → b, đã đi k bước. Ở trong nút thì không có S.o, ô = ô của S.node
               (nên bản lưu cũ, dịch chuyển, bị giải đi… đều tự đúng chỗ, không có hai nơi ghi vị trí).
     S.o_den = ô đích của chuyến đi dở         S.o_qua = { mã cạnh: 1 } trạm đã qua trong chuyến          S.os = chuỗi bit các ô đã từng thấy (6 ô một chữ)
   Khi ở ô hoang, S.node giữ NÚT VỪA RỜI, S.dd = 'hub', và DIO.ngoai() = true. Không dùng nút gần nhất (suong_mu.js sẽ ghi «đã đến» một nơi chưa tới, và các lớp bọc di() so S.node trước / sau
   để báo tin sẽ chạy sai lúc), không dùng nút giả (NPC tìm tới sẽ bị đặt vào đó, truy sát tưởng bạn đã đi xa). Cái giá là hệ khác tưởng bạn còn ở nút cũ, nên khoá ở đây:
     việc ở nơi, vào địa điểm, nói chuyện, mô phỏng; sổ chỗ (so_cho.js) coi như không ở nút nào; qua tháng thì người quen, khách, hẹn không tìm tới (dùng luật lúc bị giam S.giam_den), nhưng kẻ lần theo thì có (DIO.khoaNguoi, 4.3); ngủ ngoài trời.
   Hàm:
     DIO.ngoai()          đang ở ngoài nút                       DIO.o()        ô đang đứng
     DIO.nut(id) / nutO(i) = OBD.nut / nutO (gồm cả nút mở trong ván, 4.4)
     DIO.tim(den)         đường dự kiến theo những gì đã biết: { buoc: [{ o, canh, gio, mo }], gio, mo: qua ô chưa biết, chan: [...] } | null
     DIO.buoc(j, canh)    đi một bước sang ô kề → { ok, gio, nut, dung } hoặc { ly: 'khoa' | 'xa' | 'sau' | 'tac' | 'het' | 'cong' | 'tram' | 'phi' | 'lan_lui', t }
     DIO.dat(o), DIO.nhip()  đặt đích; đi một bước về đích       DIO.toiNgay(id)  đi thẳng tới nút trong một lượt (bot, mã cũ gọi di() lúc đang ở ngoài)
     DIO.lop()            Uint8Array sương mù: 0 chưa biết, 1 nhớ, 2 đang thấy
     DIO.moc              CHỖ MÓC cho 4.3–4.5: mảng hàm f({ tu, o, gio, canh, nut, duong }) gọi sau MỖI bước (theo thứ tự đăng ký); trả { t: 'chữ' } (hoặc true) thì chuyến tự đi dừng lại.
   Mọi số TẠM. */
(function () {
  'use strict';
  const OBD = window.OBD;
  if (!OBD || !window.DG || !window.TH || !window.SM || typeof S === 'undefined' || /[?&]dio=0(&|$)/.test(location.search)) return;
  const DIO = window.DIO = { moc: [], vao: null };
  const CF = DIO.CF = {
    nhin: { thuong: 4, nui: 6 },     // tầm nhìn (ô 12,5 km): 50 km, trên núi 75 km — đúng km của 173 §4.4 (2 và 3 ô 25 km) (tạm)
    cho: 2.5,                        // ô chưa biết: đoán chậm gấp 2,5 đường bộ khi tìm đường (tạm)
    tramGan: 1,                      // băng ngoài đường trong 1 ô quanh trạm thu phí = lẻn (tạm)
    tranh: 200,                      // đi an toàn: vòng xa thêm tới bấy nhiêu giờ để khỏi qua một ô hiểm (tạm)
    doBot: 0.25,                     // đường an toàn phải đỡ ít nhất bấy nhiêu phần máu mất thì mới đưa ra cho chọn (tạm)
    lanRa: 0.6,                      // qua tháng ngoài đường: khả năng kẻ đang lần theo tìm ra bạn (tạm)
    thangMax: 12,                    // toiNgay: chờ qua tối đa bấy nhiêu tháng (tạm)
  };
  const t = (k, b) => LOI.t('o.' + k, b), ngam = () => !!(window.TG && TG.ngam), ve = () => { if (typeof render === 'function') render(); };
  const toc = () => (OBD.dh ? S : window.HTR ? HTR.toc() : 1), soToc = () => OBD.toc(toc()), N = OBD.w * OBD.h, NUI = { nui: 1, nui_tuyet: 1, nui_lua: 1 };
  const DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1];

  // ---------- vị trí ----------
  DIO.ngoai = () => !!(S.o && S.o.tu === S.node && !S.phu);
  DIO.nut = OBD.nut; DIO.nutO = OBD.nutO;
  DIO.o = () => (DIO.ngoai() ? S.o.o : DIO.nut(S.node));

  // ---------- sương mù ----------
  const CHU = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', SO = Object.fromEntries([...CHU].map((c, i) => [c, i]));
  const doc = s => { const a = new Uint8Array(N); for (let i = 0; i < s.length; i++) { const v = SO[s[i]] || 0; for (let b = 0; b < 6; b++) if (v >> b & 1 && i * 6 + b < N) a[i * 6 + b] = 1; } return a; };
  const viet = a => { let s = ''; for (let i = 0; i < N; i += 6) { let v = 0; for (let b = 0; b < 6; b++) if (a[i + b]) v |= 1 << b; s += CHU[v]; } return s.replace(/A+$/, ''); };
  const vung = (i, f) => { const d = OBD.dia(i); if (!d) return; const r = NUI[d.id] ? CF.nhin.nui : CF.nhin.thuong, c = OBD.cot(i), h = OBD.hang(i); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (x * x + y * y > r * r + 1) continue; const j = OBD.so(c + x, h + y); if (j >= 0) f(j); } };
  let nho = null, lop = null;   // bản giải mã của S.os; lớp đang dùng (theo khoá, tính lại được)
  const goc = () => {           // đã từng thấy: S.os, cộng quanh các nút đã đặt chân (bản lưu cũ, dịch chuyển)
    const den = Object.keys(S.sm || {}).filter(id => S.sm[id] === 3), k = (S.os || '') + '|' + den.join() + '|' + S.node; if (nho && nho.k === k) return nho.a;
    const a = doc(S.os || ''); den.concat(S.node).forEach(id => { const i = DIO.nut(id); if (i != null) vung(i, j => { a[j] = 1; }); }); nho = { k, a }; return a;
  };
  DIO.lop = () => {
    const a = goc(), o = DIO.o(), k = nho.k + '|' + o + '|' + SM.moHet(); if (lop && lop.k === k) return lop.a;
    const b = SM.moHet() ? new Uint8Array(N).fill(2) : a.slice(); if (o != null) vung(o, j => { b[j] = 2; }); lop = { k, a: b }; return b;
  };
  DIO.nhin = ds => { if (ngam()) return; const a = goc().slice(); ds.forEach(i => { if (i != null) vung(i, j => { a[j] = 1; }); }); S.os = viet(a); };

  // ---------- bảng bước (đọc một lần từ OBD) ----------
  let B = null;
  const bang = () => {
    if (B && B.ver === OBD.ver) { if (OBD.dh) B.gio = OBD.bangGio(S); return B; } const gio = OBD.dh ? OBD.bangGio(S) : new Float64Array(N * 8).fill(Infinity), canh = new Map(), tram = new Map(), gan = new Map();
    for (let i = 0; i < N; i++) for (let h = 0; h < 8; h++) {
      const j = OBD.so(OBD.cot(i) + DX[h], OBD.hang(i) + DY[h]); if (j < 0) continue; if (!OBD.dh) { const g = OBD.buoc(i, j, 1); if (g != null) gio[i * 8 + h] = g; }
      const di = OBD.duong(i), dj = di.length ? OBD.duong(j) : di, chung = di.filter(x => dj.some(z => z.a === x.a && z.b === x.b && Math.abs(z.vt - x.vt) === 1)); if (chung.length) canh.set(i + '>' + j, chung.map(x => ({ a: x.a, b: x.b, id: DG.id(x.a, x.b) })));
    }
    DATA.ban_do.canh.forEach(e => { const i = DIO.tram(e.a, e.b); if (i == null) return; const E = { a: e.a, b: e.b, id: DG.id(e.a, e.b) }, vao = (m, x) => { if (!m.has(x)) m.set(x, []); m.get(x).push(E); }; vao(tram, i);
      for (let y = -CF.tramGan; y <= CF.tramGan; y++) for (let x = -CF.tramGan; x <= CF.tramGan; x++) { const j = OBD.so(OBD.cot(i) + x, OBD.hang(i) + y); if (j >= 0) vao(gan, j); } });
    return B = { ver: OBD.ver, gio, canh, tram, gan };
  };
  // trạm thu phí của cạnh: ô giữa con đường, cùng một ô khi đi từ hai đầu
  DIO.tram = (a, b) => { const c = a < b ? OBD.chuoi(a, b) : OBD.chuoi(b, a); return c ? c[Math.ceil((c.length - 1) / 2)] : null; };
  const chuoi = (a, b) => (ADJ[a] && ADJ[a][b] && OBD.hs(a, b) != null ? OBD.chuoi(a, b) : null);   // cạnh tạm, cạnh đổi km thì không phải con đường này
  const canhO = (i, j) => bang().canh.get(i + '>' + j) || [];

  // ---------- một bước tốn bao nhiêu (không đổi gì) ----------
  // c = [b, k] đang theo cạnh a → b. Rẽ sang cạnh khác cùng xuất phát thì trả phần chênh; rời hẳn thì bù OBD.boDo.
  const truoc = (a, b, k) => OBD.gioO(a, b, toc()).slice(0, k).reduce((s, x) => s + x, 0);
  const tinh = (i, j, a, c, uu) => {
    const v = toc(); if (!OBD.ke(i).includes(j)) return { ly: 'xa' };
    if (c) { const ch = chuoi(a, c[0]); if (ch) { if (ch[c[1] + 1] === j) return { gio: OBD.buoc(i, j, v, [a, c[0]]), c: [c[0], c[1] + 1], canh: [a, c[0]] }; if (ch[c[1] - 1] === j) return { gio: OBD.buoc(i, j, v, [a, c[0]]), c: [c[0], c[1] - 1], canh: [a, c[0]] }; } }
    if (a && (c || DIO.nut(a) === i)) {   // rời nút, hoặc rẽ sang cạnh khác mà tới giờ vẫn chung đường
      const k = c ? c[1] : 0, cu = c && chuoi(a, c[0]);
      const ds = Object.keys(ADJ[a] || {}).sort().filter(x => { const ch = chuoi(a, x); return ch && ch[k + 1] === j && (!k || (cu && ch.slice(0, k + 1).every((z, n) => z === cu[n]))) && !DG.tac(a, x); }).map(x => [x, OBD.buoc(i, j, v, [a, x])]).sort((x, y) => x[1] - y[1]);
      const x = ds.find(z => uu && uu[0] === a && uu[1] === z[0]) || ds[0];
      if (x) return { gio: x[1] + (k ? Math.max(0, truoc(a, x[0], k) - truoc(a, c[0], k)) : 0), c: [x[0], k + 1], canh: [a, x[0]] };
    }
    const E = canhO(i, j); if (E.length && E.every(e => DG.tac(e.a, e.b))) return { ly: 'tac', canh: E[0] };
    const g = OBD.buoc(i, j, v); if (g == null) return { ly: 'sau' };
    return { gio: g + (c ? OBD.boDo(a, c[0], c[1], v) : 0), c: null, canh: null, duong: E.length > 0 };
  };
  // trạm gặp ở bước này: [{ a, b, id, lan }]; lan = né ngoài đường
  const tramO = (i, j, a, r) => {
    const chua = e => !(S.o_qua && S.o_qua[e.id]);
    if (r.canh) { const [x, y] = r.canh, ch = chuoi(x, y), m = ch.indexOf(DIO.tram(x, y)); return r.c[1] >= m ? [{ a: x, b: y, id: DG.id(x, y) }].filter(chua) : []; }
    if (r.duong) return (bang().tram.get(j) || []).filter(e => canhO(i, j).some(z => z.id === e.id) && chua(e));
    return OBD.duong(j).length ? [] : (bang().gan.get(j) || []).filter(chua).map(e => Object.assign({ lan: 1 }, e));
  };

  // ---------- tìm đường (chỉ dùng những gì người chơi biết) ----------
  const timTho = (den, boTac, an) => {   // an: tránh ô hiểm (mỗi ô hiểm coi như xa thêm CF.tranh giờ)
    const { gio } = bang(), kn = DIO.lop(), v = toc(), vs = soToc(), s = DIO.o(), ng = DIO.ngoai(), a = S.node, c = ng ? S.o.c : null; if (s == null || !(den >= 0 && den < N)) return null;
    const mc = {}, biet = e => { const z = mc[e.id] || (mc[e.id] = { b: SM.canh(e.a, e.b), t: !boTac && !!DG.tac(e.a, e.b) }); return z; };
    // đang theo cạnh dở thì điểm xuất phát là đỉnh riêng N: đi hết cạnh rồi quay lại qua chính ô này là một trạng thái khác (hết nợ phần bù); gộp làm một thì lượn qua lượn lại mãi
    const s0 = c ? N : s, d = new Float64Array(N + 1).fill(Infinity), tr = new Int32Array(N + 1).fill(-1), kieu = new Map(), xong = new Uint8Array(N + 1), H = [];
    const nhoHon = (x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
    const day = (g, i) => { let n = H.push([g, i]) - 1; while (n) { const p = (n - 1) >> 1; if (!nhoHon(H[n], H[p])) break; [H[n], H[p]] = [H[p], H[n]]; n = p; } };
    const lay = () => { const r = H[0], l = H.pop(); if (H.length) { H[0] = l; let n = 0; for (;;) { let k = 2 * n + 1; if (k >= H.length) break; if (k + 1 < H.length && nhoHon(H[k + 1], H[k])) k++; if (!nhoHon(H[k], H[n])) break; [H[n], H[k]] = [H[k], H[n]]; n = k; } } return r; };
    const hiem = (u, w, co) => (an && window.DHN && DHN.o(u, w, co, OBD.loaiB(u, w), 1, S) ? CF.tranh : 0);
    const noi = (u, w, g, k) => { if (d[u] + g < d[w] - 1e-12) { d[w] = d[u] + g; tr[w] = u; if (k) kieu.set(w, k); else kieu.delete(w); day(d[w], w); } };
    const hiemC = ch => ch.reduce((z, o, k) => z + (k ? hiem(ch[k - 1], o, true) : 0), 0);
    d[s0] = 0; day(0, s0);
    while (H.length) {
      const x0 = lay()[1]; if (xong[x0]) continue; xong[x0] = 1; if (x0 === den) break; const u = x0 === N ? s : x0;
      const roi = x0 === N ? OBD.boDo(a, c[0], c[1], v) : 0;
      for (let h = 0; h < 8; h++) {
        const w = OBD.so(OBD.cot(u) + DX[h], OBD.hang(u) + DY[h]); if (w < 0 || xong[w]) continue; const E = canhO(u, w), ro = kn[u] && kn[w];
        if (E.length && (ro || E.some(e => biet(e).b))) { if (!E.every(e => biet(e).t)) noi(x0, w, gio[u * 8 + h] / vs + roi + hiem(u, w, true)); continue; }
        if (ro || (kn[w] && gio[w * 8 + (h + 4) % 8] === Infinity && gio[u * 8 + h] === Infinity)) { if (gio[u * 8 + h] < Infinity) noi(x0, w, gio[u * 8 + h] / vs + roi + hiem(u, w, false)); continue; }
        noi(x0, w, OBD.o * (h % 2 ? Math.SQRT2 : 1) * CF.cho / TH.CF.kmGio / vs + roi, { mo: 1 });
      }
      const n = DIO.nutO(u); if (n) for (const x of Object.keys(ADJ[n] || {}).sort()) { const ch = chuoi(n, x); if (ch && biet({ a: n, b: x, id: DG.id(n, x) }).b && !biet({ a: n, b: x, id: DG.id(n, x) }).t) noi(x0, OBD.nut(x), OBD.gio(n, x, v) + (an ? hiemC(ch) : 0), { a: n, b: x, ch }); }
      if (x0 === N) { const ch = chuoi(a, c[0]), g = OBD.gioO(a, c[0], v); if (ch) { noi(x0, ch[ch.length - 1], g.slice(c[1]).reduce((z, y) => z + y, 0) + (an ? hiemC(ch.slice(c[1])) : 0), { a, b: c[0], ch: ch.slice(c[1]) }); noi(x0, ch[0], g.slice(0, c[1]).reduce((z, y) => z + y, 0) + (an ? hiemC(ch.slice(0, c[1] + 1)) : 0), { a, b: c[0], ch: ch.slice(0, c[1] + 1).reverse() }); } }
    }
    if (d[den] === Infinity) return null;
    const ra = []; for (let w = den; w !== s0; w = tr[w]) { const k = kieu.get(w); if (k && k.ch) for (let n = k.ch.length - 1; n > 0; n--) ra.push({ o: k.ch[n], canh: [k.a, k.b], mo: false }); else ra.push({ o: w, canh: null, mo: !!(k && k.mo) }); }
    return { buoc: ra.reverse(), tho: d[den] };
  };
  // giờ ghi trên màn = chạy thử từng bước bằng đúng hàm tinh() lúc đi thật; ô chưa biết thì lấy số đoán, không lộ địa hình
  const gioThat = p => {
    let i = DIO.o(), a = S.node, c = DIO.ngoai() ? S.o.c : null, g = 0; const v = toc(), vs = soToc(), chan = [], gap = new Set();
    for (const b of p.buoc) {
      const r = b.mo ? { ly: 'mo' } : tinh(i, b.o, a, c, b.canh); b.gio = r.gio != null ? r.gio : OBD.xa(i, b.o) * CF.cho / TH.CF.kmGio / vs + (c ? OBD.boDo(a, c[0], c[1], v) : 0); b.duong = !!(r.canh || r.duong); g += b.gio;
      if (r.gio != null) for (const e of tramO(i, b.o, a, r)) { if (gap.has(e.id)) continue; gap.add(e.id); const phi = DG.tong(DG.phi(S, e.a, e.b)); if (phi > 0) chan.push({ loai: e.lan ? 'lan' : 'tram', a: e.a, b: e.b, phi, o: b.o }); }
      c = r.c || null; const n = DIO.nutO(b.o); if (n) { a = n; c = null; } else if (!c && r.gio == null) c = null; i = b.o; if (!c && !n) a = null;
    }
    p.gio = g; p.mo = p.buoc.some(b => b.mo); p.chan = chan; if (window.DHN) p.hao = DHN.uoc(p); return p;
  };
  DIO.tim = (den, an) => {
    const p = timTho(den, false, an), th = TH.idx(); if (p) gioThat(p);
    // có cạnh tắc trong tháng: báo nếu vì nó mà phải đi vòng hoặc không tới được
    if (DATA.ban_do.canh.some(e => SM.canh(e.a, e.b) && DG.tac(e.a, e.b, th))) { const q = timTho(den, true, an); if (q && (!p || q.tho < p.tho - 1e-9)) { const ds = [], co = new Set(); let i = DIO.o(); for (const b of q.buoc) { const E = b.canh ? [{ a: b.canh[0], b: b.canh[1], id: DG.id(b.canh[0], b.canh[1]) }] : canhO(i, b.o); i = b.o; if (E.length && E.every(e => DG.tac(e.a, e.b)) && !co.has(E[0].id)) { co.add(E[0].id); ds.push({ loai: 'tac', a: E[0].a, b: E[0].b, vi: DG.tac(E[0].a, E[0].b) }); } } if (!p) return { buoc: null, gio: null, mo: false, chan: ds }; p.chan = ds.concat(p.chan); } }
    if (p && !DIO.ngoai() && window.CC && !CC.ngoai()) { const g = CC.congNut(S.node); if (g && !(S.cc_qua || {})['r:' + g.key] && CC.lyDo(g, 'ra').length) p.chan.unshift({ loai: 'cong', ten: g.d.ten }); }
    return p;
  };

  // 4.4b: đường nhanh nhất mà mất máu thì tìm thêm đường an toàn; null = không có, hoặc không đỡ hơn. Gọi khi vẽ bảng đường dự kiến
  DIO.timAn = (den, nhanh) => { if (!window.DHN || !nhanh || !nhanh.buoc || !(nhanh.hao.mau > 0)) return null; const p = DIO.tim(den, true); return p && p.buoc && p.hao.mau <= nhanh.hao.mau * (1 - CF.doBot) ? p : null; };

  // ---------- đi ----------
  DIO.chan = () => (S.chet ? t('khoa.chet') : S.dang ? t('khoa.su_kien') : S.ay ? t('khoa.co_nguoi') : S.phu || (S.giam_den || 0) > S.ngay ? t('khoa.bi_giu') : S.bc_trong ? t('khoa.bi_canh') : S.dgCho ? t('khoa.tram') : S.gchCho ? t('khoa.gap') : S.cong && window.CC && !CC.ngoai() ? t('khoa.cong') : '');
  let giu = 0; const don = () => { if (DIO.ngoai() && !S.dang && S.dd !== 'hub') S.dd = 'hub'; if (S.o && S.o.gd && !giu) { delete S.o.gd; delete S.giam_den; } if (S.o && !DIO.ngoai()) { delete S.o; delete S.o_qua; } if (S.o_an && S.o_den == null) delete S.o_an; if (S.dgCho && S.dgCho.o != null && S.dgCho.o !== DIO.o()) S.dgCho = null; if (S.gchCho && (!window.GCH || !GCH.dung(S.gchCho))) delete S.gchCho; };
  const quaTram = e => { (S.o_qua || (S.o_qua = {}))[e.id] = 1; };
  DIO.buoc = (j, uu) => {
    don(); const kh = DIO.chan(); if (kh) return { ly: 'khoa', t: kh };
    const i = DIO.o(), ng = DIO.ngoai(), tu = S.node; if (i == null) return { ly: 'xa' };
    const r = tinh(i, j, tu, ng ? S.o.c : null, uu); if (r.ly) return r;
    if (!TH.du(r.gio) && TH.chi(r.gio) <= mx('tam_luc')) return { ly: 'het', gio: r.gio };
    if (!ng && window.CC) { const to = r.canh ? r.canh[1] : Object.keys(ADJ[tu] || {}).sort()[0]; if (to && CC.chanRa(to)) { if (S.cong) S.cong.den = { o: j }; ve(); return { ly: 'cong' }; } }
    for (const e of tramO(i, j, tu, r)) {
      const ds = DG.phi(S, e.a, e.b), phi = DG.tong(ds), den = r.canh ? r.canh[1] : e.b;
      if (e.lan) { if (phi > 0) { if (!DG.quaTram(ds, 'lan', e.id, den)) return { ly: 'lan_lui' }; quaTram(e); } continue; }
      if (phi > 0 && !(ngam() || !(window.UI && UI.ve))) { S.dgCho = { tu: e.a, to: e.b, k: e.id, m: TH.idx(), o: i, j, uu: r.canh }; ve(); return { ly: 'tram' }; }
      if (!DG.quaTram(ds, 'tra', e.id, den)) { log(`Trạm thu phí đòi ${phi} bạc, bạn không đủ.`, 'b'); return { ly: 'phi' }; }
      quaTram(e);
    }
    if (window.GCH && !GCH.im) { const v = GCH.truoc(i, j, r, uu); if (v) { ve(); return { ly: 'gap', t: v === 'cho' ? t('dung.gap') : v === 'lai' ? t('dung.lui') : '' }; } }   // 4.3: gặp chuyện trước khi bước
    // qua hết rồi: đi
    const to = DIO.nutO(j), kq = { ok: 1, gio: r.gio, nut: to, dung: null };
    if (!ng && window.CC) CC.roi();
    if (to) {
      DIO.vao = { g: r.gio, lai: to === tu }; try { di1.call(window, to); } finally { DIO.vao = null; }
      if (S.node !== to || S.o) return { ly: 'khoa', t: DIO.chan() };
      delete S.o_qua; if (S.o_den === j) delete S.o_den; DIO.nhin([i, j]);
    } else {
      if (!ng) log(t('log.roi', { noi: NODE[tu].ten }), 'm');
      S.o = { o: j, tu, c: r.c }; S.dd = 'hub'; S.npc = null; S.npcMsg = ''; if (S.o_den === j) delete S.o_den;
      DIO.nhin([i, j]); ddTroiGio(r.gio); if (window.DHN) { const v = DHN.buoc(i, j, r); if (v) kq.dung = v; if (S.chet) return kq; }
    }
    for (const f of DIO.moc) { let z = null; try { z = f({ tu: i, o: j, gio: r.gio, canh: r.canh, nut: to, duong: OBD.loai(j) }); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } if (z) { kq.dung = kq.dung || z.t || t('dung.chuyen'); break; } }
    return kq;
  };
  let lo = null;   // đường đang theo, tính lại được từ S
  DIO.dat = (o, an) => { lo = null; if (o == null) delete S.o_den; else S.o_den = o; if (o != null && an) S.o_an = 1; else delete S.o_an; };   // an: đi đường an toàn
  const khoaLo = () => (OBD.dh ? TH.idx() + '|' + S.nac + '|' + soToc() : '');   // sang tháng, lên nấc, đổi thú cưỡi thì giờ đổi
  DIO.lo = () => { if (S.o_den == null) return null; if (!lo || lo.den !== S.o_den || lo.o !== DIO.o() || lo.n !== S.node || lo.t !== khoaLo()) { const p = DIO.tim(S.o_den, !!S.o_an); lo = p && Object.assign(p, { den: S.o_den, o: DIO.o(), n: S.node, t: khoaLo() }); } return lo; };
  DIO.nhip = () => {
    don(); if (S.o_den == null) return { ly: 'xong' }; if (S.o_den === DIO.o()) { delete S.o_den; return { ly: 'xong' }; }
    for (let lan = 0; ; lan++) {
      const p = DIO.lo(); if (!p || !p.buoc || !p.buoc.length) return { ly: 'khong_duong' };
      const b = p.buoc[0], r = DIO.buoc(b.o, b.canh);
      if (r.ok) { if (p.mo || S.o_den == null) lo = null; else { p.buoc.shift(); p.gio -= b.gio; p.o = DIO.o(); p.n = S.node; p.chan = p.chan.filter(x => x.o == null || p.buoc.some(z => z.o === x.o)); if (window.DHN) p.hao = DHN.uoc(p); } return r; }
      lo = null; if (lan || !['sau', 'tac'].includes(r.ly)) return r;   // vừa thấy là không qua được: tìm lại một lần
    }
  };
  const tiep = (j, uu) => { const r = DIO.buoc(j, uu); if (r.ok) lo = null; if (DIO.sauBuoc) DIO.sauBuoc(r); ve(); return r; };
  DIO.sauTram = c => { quaTram({ id: c.k }); return tiep(c.j, c.uu); };   // duong.js: đã nộp hoặc lẻn qua trạm
  DIO.sauGap = c => tiep(c.j, c.uu);                                         // gap_chuyen.js: gặp chuyện đã xong, bước tiếp
  DIO.sauCong = j => tiep(j, null);                                         // cong_chan.js: cổng cho ra
  DIO.toiNgay = id => {
    const den = DIO.nut(id); if (den == null) return; DIO.dat(den);
    for (let n = 0, th = 0; n < 900 && !(S.node === id && !DIO.ngoai()); n++) { const r = DIO.nhip(); if (r.ok) continue; if (r.ly === 'het' && th++ < CF.thangMax) { TH.thangQua(true); continue; } break; }
    ve();
  };

  // ---------- móc vào hệ có sẵn (file này nạp cuối nên là lớp ngoài cùng) ----------
  const di1 = window.di;
  window.di = function (to) {   // cách đi cũ: từ nút thì y như trước; đang ở ngoài thì đi tiếp bằng ô
    don(); if (DIO.ngoai()) return S.dang || DIO.chan() ? undefined : DIO.toiNgay(to);
    const tu = S.node, r = di1.apply(this, arguments);
    if (S.node !== tu && S.node === to) { delete S.o; delete S.o_den; delete S.o_qua; lo = null; DIO.nhin(OBD.chuoi(tu, to) || [DIO.nut(tu), DIO.nut(to)]); }
    return r;
  };
  // 4.3: ở ngoài đường, ai đang lần theo bạn vẫn có thể tới (truy sát, truy nã, đòi nợ máu, trừ ma); người quen, khách, hẹn thì không. Mỗi tháng mỗi mối một lần: lần ra hay không
  const mo43 = () => !!window.GCH && !GCH.im;
  DIO.khoaNguoi = khoa => (S.giam_den || 0) > S.ngay && !(mo43() && S.o && S.o.gd && DIO.ngoai() && RNG.bam(['dio', 'lan_ra', window.NPC_SEED || 1, TH.idx(), khoa].join('|')) < CF.lanRa);
  const khoa = (ham, bao) => { const f0 = window[ham]; if (typeof f0 !== 'function') return; window[ham] = function () { if (!DIO.ngoai()) return f0.apply(this, arguments); if (bao) { log(t('khoa.ngoai'), 'b'); ve(); } return false; }; if (window.DEMO && DEMO[ham]) DEMO[ham] = window[ham]; };
  khoa('ddChay', 1); khoa('ddDi', 1); khoa('npcAct', 1); 
  // sự kiện của nút không nổ ở ô hoang; sang tháng giữa đường thì có thể gặp sự kiện dọc đường (4.3)
  const tt0 = window.thuTrigger; window.thuTrigger = thuTrigger = function (kich) { if (!DIO.ngoai()) return tt0.apply(this, arguments); return mo43() && kich === 'moi_ngay' && !S.ay && !S.gchCho ? tt0.call(this, 'duong_di') : false; };
  // qua tháng ở ô hoang: người thường không tìm tới, như lúc bị giam. S.o.gd đánh dấu để dọn nếu bản tự lưu rơi đúng giữa chừng
  const nq0 = window.ngayQua; window.ngayQua = ngayQua = function (n) {
    don(); if (!DIO.ngoai() || (S.giam_den || 0) > S.ngay) return nq0.apply(this, arguments);
    const m = S.giam_den = S.ngay + (n || 0) + 31; S.o.gd = 1; giu++; const th0 = TH.idx();
    try { return nq0.apply(this, arguments); } finally { giu--; if (S.o) { delete S.o.gd; if (TH.idx() > th0) S.o.ngu = TH.idx(); } if (S.giam_den === m) delete S.giam_den; }
  };
  if (window.VD && VD.bat) { const b0 = VD.bat; VD.bat = function () { delete S.o; delete S.o_den; delete S.o_qua; return b0.apply(this, arguments); }; }
  if (window.MP && MP.kiem) { const k0 = MP.kiem; MP.kiem = function () { return (S.hero && DIO.ngoai() ? t('khoa.mo_phong') : '') || k0.apply(this, arguments); }; }
  (window.QUEN = window.QUEN || []).push(() => { lo = null; nho = null; lop = null; });
})();
