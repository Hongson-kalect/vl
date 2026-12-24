/* OBD — bước 4.1 (the_gioi/173 O1): lưới ô của Đại Dực (cỡ ô đọc từ dữ liệu, OBD.o; hiện 12,5 km) và chuỗi ô của từng cạnh. Hai lớp, một luật: người chơi (từ 4.2) đi trên ô, thế giới chạy trên nút – cạnh;
   mỗi cạnh là một con đường vẽ bằng ô, thời gian cạnh = tổng thời gian các bước ô.
   Chỉ ĐỌC, không giữ trạng thái, không ghi vào S. Nút mở TRONG VÁN (khu ẩn, moKhu) cũng có ô và chuỗi ô (4.4): dò từ DATA.ban_do mỗi khi danh sách đổi, tất định theo toạ độ, OBD.ver tăng. Dữ liệu: dd/o_dd.js (sinh bởi tools/anh/t297_luoi_o.py). Chỉ chạy ở ?dd=1, cần DG (duong.js). Tắt: ?o=0.
   Thời gian nối vào game ở đúng MỘT chỗ: DG.hs (duong.js) hỏi OBD.hs. Mọi nơi tính giờ đi (di() của người chơi, kế hoạch tháng của NPC, hẹn hò) đều nhân DG.hs.

   Ô ghi bằng một số nguyên i = hàng × OBD.w + cột. Bước k của chuỗi (0 … n−1) là đi từ ô thứ k sang ô thứ k+1; thời gian bước tính cho ô bước vào.
     OBD.o, w, h          cạnh ô (km), số cột, số hàng
     OBD.so(cot, hang)    → i, ngoài lưới → −1            OBD.cot(i), OBD.hang(i)
     OBD.td(i)            → { x, y } tâm ô theo toạ độ bản đồ (như NODE.x, NODE.y)
     OBD.tai(x, y)        → i của ô chứa toạ độ bản đồ, ngoài lưới → −1
     OBD.nut(id)          → ô của nút, nút không có → null       OBD.nutO(i) → id nút ở ô, không có → null
     OBD.ke(i)            → các ô kề, tối đa 8, thứ tự cố định (đông, đông nam, … đông bắc)
     OBD.xa(i, j)         → km đường chim bay giữa hai tâm ô
     OBD.dia(i)           → { id: lớp địa hình (the_gioi/du_lieu/dia_hinh.json), nuoc: có sông / hồ trong ô }, ngoài lưới → null
     OBD.duong(i)         → các cạnh đi qua ô: [{ a, b, loai, vt }], vt = ô thứ mấy trên chuỗi tính từ a; ngoài đường → []
     OBD.loai(i)          → loại đường nhanh nhất ở ô: 'thuy' | 'bo' | 'deo', ngoài đường → null
     OBD.chuoi(a, b)      → [ô a, …, ô b] theo chiều đi, không có → null (mảng dùng chung: đừng sửa)
     OBD.gioO(a, b, toc)  → [giờ từng bước], dài hơn chuỗi một ô thì thiếu một (n ô có n−1 bước); toc = hệ số tốc độ (HTR.toc()), bỏ trống = đi bộ
     OBD.gio(a, b, toc)   → tổng giờ cạnh
     OBD.buoc(i, j, toc, canh) → giờ của MỘT BƯỚC của người chơi giữa hai ô kề, không đi được → null
                            canh = [a, b]: đang đi theo cạnh đó và bước này nằm trên chuỗi của nó → giờ của cạnh (đúng bằng NPC);
                            bỏ trống, hoặc bước không nằm trên chuỗi → bước tự do: trên đường lấy cạnh CHẬM nhất có bước này × CF.tuDo, ngoài đường theo địa hình (CF.ngoai); nước sâu không qua được nếu không có đường
     OBD.boDo(a, b, k, toc) → giờ phải bù khi đang theo cạnh a → b mà rời đường sau k bước (k < số bước): phần đã đi tính lại như bước tự do. Không có phần này thì đi nhờ
                            đoạn nhanh của một cạnh rồi rẽ ra sẽ nhanh hơn NPC. «Theo cạnh» = xuất phát từ ô nút đầu cạnh và chưa rời chuỗi. Tới nút cuối thì không bù.
     OBD.viTri(a, b, t)   → t = 0…1 phần THỜI GIAN đã đi → { o: ô đang đứng, k: bước đang đi, le: 0…1 trong bước, x, y: toạ độ bản đồ nội suy }
     OBD.hs(a, b)         → hệ số nhân km cạnh để ra thời gian (cho DG.hs), không áp được → null
     OBD.ver              tăng mỗi khi có nút / cạnh mở hoặc mất: chỗ nào nhớ bảng tính từ OBD thì so số này
     OBD.tranh            hàm (i) → true: ô đã có thứ khác, đừng đặt nút mở trong ván vào (o_chua.js đặt)
   Mọi số TẠM. */
(function () {
  'use strict';
  const D = window.DD_O;
  if (!D || !window.DG || !window.DD || !DD.on || typeof ADJ === 'undefined' || typeof NODE === 'undefined' || /[?&]o=0(&|$)/.test(location.search)) return;
  const OBD = window.OBD = { o: D.o, w: D.w, h: D.h };
  const CF = OBD.CF = {
    // đường vẽ bằng ô dài hơn đường thật vài phần trăm (đi theo 8 hướng, vòng tránh địa hình): bù theo loại (tạm)
    bu: { bo: 0.93, thuy: 0.82, deo: 0.93 },
    // bước tự do (không theo cạnh nào): trên đường = cạnh chậm nhất có bước đó × tuDo; ngoài đường = đường bộ × ngoai[địa hình].
    // Hai bộ số này chỉnh cùng nhau để không lối theo ô nào nhanh hơn NPC đi cạnh quá 2 % (ca dot41); 173 §4.2 ghi tạm 1,5 / 2 / 3 thì còn 9 cạnh bị vượt (tạm)
    tuDo: 1.35,
    ngoai: { dong_bang: 2, thao_nguyen: 2, ven_bien: 2, dao: 2, oc_dao: 2, hoang_mac: 2, sa_mac: 2.5, rung: 2.5, rung_ram: 2.5, nui: 3, nui_tuyet: 3, bang_nguyen: 3, nui_lua: 3, dam_lay: 3 },
    // cạnh có km trong dữ liệu không khớp vị trí hai nút trên bản đồ (hoặc sông vòng xa): hệ số riêng, để thời gian như hiện nay (tạm). > 1: đường xấu, quanh co; < 1: đường tắt, xuôi dòng
    rieng: {
      'NODE_01|NODE_02': 0.52,          // Dực Kinh – Lạc Nhạn (thuỷ): sông vòng xuống gần Nguyệt Lý rồi ngược Nguyệt Giang, 937 km ô so với 404 km ghi. Người dùng để tạm, giờ giữ như cũ (2026-12-24)
      'NODE_40|VY-12': 1.36,            // Hạc Dương – Hẻm Nham Hỏa
      'NODE_01|PL-DR-T4-003': 1.92,     // Dực Kinh – Nhạn Đài Thôn
      'NODE_41|PL-DR-T3-001': 1.88,     // Hà Bình – Phong Bình
      'NODE_41|PL-DR-T4-023': 2.49,     // Hà Bình – Thanh Lý (thuỷ)
      // vùng săn đầu game còn lệch: không có chỗ nào cùng địa hình mà gần đủ mọi làng đã ghi
      'PL-DR-T4-023|VY-DD1': 0.42, 'PL-DR-T3-001|VY-DD1': 0.53,
      'PL-DR-T4-028|VY-DD2': 0.53, 'PL-DR-T4-003|VY-DD4': 0.78,
    },
  };
  const DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1], C2 = Math.SQRT2;
  const trong = (c, r) => c >= 0 && r >= 0 && c < D.w && r < D.h, hop = i => Number.isInteger(i) && i >= 0 && i < D.w * D.h;
  OBD.so = (c, r) => (trong(c, r) ? r * D.w + c : -1);
  OBD.cot = i => i % D.w; OBD.hang = i => Math.floor(i / D.w);
  OBD.td = i => ({ x: D.x0 + (OBD.cot(i) + 0.5) * D.u, y: D.y0 + (OBD.hang(i) + 0.5) * D.u });
  OBD.tai = (x, y) => OBD.so(Math.floor((x - D.x0) / D.u), Math.floor((y - D.y0) / D.u));
  OBD.xa = (i, j) => Math.hypot(OBD.cot(i) - OBD.cot(j), OBD.hang(i) - OBD.hang(j)) * D.o;
  OBD.ke = i => { const ra = []; if (hop(i)) for (let h = 0; h < 8; h++) { const j = OBD.so(OBD.cot(i) + DX[h], OBD.hang(i) + DY[h]); if (j >= 0) ra.push(j); } return ra; };
  OBD.dia = i => { if (!hop(i)) return null; const c = D.nen[OBD.hang(i)][OBD.cot(i)], t = c.toLowerCase(); return { id: D.lop[t], nuoc: c !== t }; };

  const NUT = new Map(), O2N = new Map();
  for (const id in D.nut) { const i = OBD.so(D.nut[id][0], D.nut[id][1]); NUT.set(id, i); O2N.set(i, id); }
  OBD.nut = id => { dongBo(); return NUT.has(id) ? NUT.get(id) : null; };
  OBD.nutO = i => { dongBo(); return O2N.get(i) || null; };

  // cạnh: xuôi (a → b như trong dữ liệu) và ngược dùng chung một bản ghi E
  const CANH = new Map(), O2C = new Map(), BUOC = new Map();
  const kb = (i, j) => (i < j ? i + '|' + j : j + '|' + i);
  const ghiCanh = (a, b, km, o, them) => {
    const dai = o.slice(1).map((x, k) => D.o * (OBD.cot(x) !== OBD.cot(o[k]) && OBD.hang(x) !== OBD.hang(o[k]) ? C2 : 1));
    const E = { a, b, km, them, tong: dai.reduce((x, y) => x + y, 0) };
    CANH.set(a + '>' + b, { E, o, dai }); CANH.set(b + '>' + a, { E, o: o.slice().reverse(), dai: dai.slice().reverse() });
    o.forEach((x, vt) => { if (!O2C.has(x)) O2C.set(x, []); O2C.get(x).push({ E, vt }); });
    dai.forEach((d, k) => { const x = kb(o[k], o[k + 1]); if (!BUOC.has(x)) BUOC.set(x, []); BUOC.get(x).push({ E, d }); });
  };
  D.canh.forEach(([a, b, km, s]) => { let i = NUT.get(a); const o = [i]; for (const h of s) { i = OBD.so(OBD.cot(i) + DX[h], OBD.hang(i) + DY[h]); o.push(i); } ghiCanh(a, b, km, o); });

  // ---------- nút, cạnh mở trong ván (khu ẩn) ----------
  OBD.ver = 0; OBD.tranh = null;
  const nuocSau = i => CF.ngoai[OBD.dia(i).id] == null;
  const choNut = n => {   // ô đất trống, ngoài đường, gần toạ độ nhất
    const kep = (v, m) => Math.max(0, Math.min(m - 1, v)), P = OBD.so(kep(Math.floor((n.x - D.x0) / D.u), D.w), kep(Math.floor((n.y - D.y0) / D.u), D.h)); let tot = null;
    for (let i = 0; i < D.w * D.h; i++) { const d = OBD.xa(P, i); if (tot && d >= tot[0]) continue; if (O2N.has(i) || O2C.has(i) || nuocSau(i) || (OBD.tranh && OBD.tranh(i))) continue; tot = [d, i]; }
    return tot && tot[1];
  };
  OBD.choNut = choNut;
  const moDuong = (s, den) => {   // con đường rẻ nhất theo địa hình; không qua nơi khác, không đi trùng bước của đường có sẵn (để giờ của đường cũ không đổi); nước sâu chỉ khi không còn lối
    const N = D.w * D.h, d = new Float64Array(N).fill(Infinity), tr = new Int32Array(N).fill(-1), xong = new Uint8Array(N), H = [[0, s]]; d[s] = 0;
    while (H.length) {
      let m = 0; for (let k = 1; k < H.length; k++) if (H[k][0] < H[m][0] || (H[k][0] === H[m][0] && H[k][1] < H[m][1])) m = k;
      const u = H[m][1]; H[m] = H[H.length - 1]; H.pop(); if (xong[u]) continue; xong[u] = 1; if (u === den) break;
      for (const w of OBD.ke(u)) { if (xong[w] || (w !== den && O2N.has(w)) || BUOC.has(kb(u, w))) continue;
        const g = d[u] + OBD.xa(u, w) * (nuocSau(w) ? 40 : CF.ngoai[OBD.dia(w).id]) * (O2C.has(w) && w !== den ? 1.5 : 1); if (g < d[w] - 1e-9) { d[w] = g; tr[w] = u; H.push([g, w]); } }
    }
    if (d[den] === Infinity) return null; const ra = [den]; while (ra[0] !== s) ra.unshift(tr[ra[0]]); return ra;
  };
  let dau = '', nN = -1, nC = -1, cuoi = null, dangLam = false; const themNut = [], themCanh = [], NHO = new Map();
  const dongBo = () => {
    const ns = DATA.ban_do.nut, cs = DATA.ban_do.canh; if (dangLam || (ns.length === nN && cs.length === nC && ns[ns.length - 1] === cuoi)) return;
    nN = ns.length; nC = cs.length; cuoi = ns[nN - 1]; const ds = ns.filter(n => !D.nut[n.id] && NODE[n.id]), la = new Set(ds.map(n => n.id)), es = ds.length ? cs.filter(e => la.has(e.a) || la.has(e.b)) : [];
    const k = ds.map(n => n.id + ',' + n.x + ',' + n.y).join('|') + '#' + es.map(e => e.a + ',' + e.b + ',' + e.km).join('|'); if (k === dau || (!dau && k === '#')) return;
    dangLam = true; dau = k; OBD.ver++;
    try {
      themNut.splice(0).forEach(id => { O2N.delete(NUT.get(id)); NUT.delete(id); });
      themCanh.splice(0).forEach(([a, b]) => { CANH.delete(a + '>' + b); CANH.delete(b + '>' + a); }); for (const m of [O2C, BUOC]) for (const [x, l] of m) { if (!l.some(z => z.E.them)) continue; const c = l.filter(z => !z.E.them); if (c.length) m.set(x, c); else m.delete(x); }
      let v = NHO.get(k); if (!v) { v = { nut: [], canh: [] }; if (NHO.size > 20) NHO.clear(); NHO.set(k, v); }
      const moi = !v.nut.length;
      if (moi) for (const n of ds) { const i = choNut(n); if (i == null) continue; v.nut.push([n.id, i]); O2N.set(i, n.id); }
      v.nut.forEach(([id, i]) => { NUT.set(id, i); O2N.set(i, id); themNut.push(id); });
      if (moi) for (const e of es) { if (!NUT.has(e.a) || !NUT.has(e.b)) continue; const o = moDuong(NUT.get(e.a), NUT.get(e.b)); if (o) { v.canh.push([e.a, e.b, e.km, o]); ghiCanh(e.a, e.b, e.km, o, 1); } } else v.canh.forEach(c => ghiCanh(c[0], c[1], c[2], c[3], 1));
      v.canh.forEach(c => themCanh.push(c));
    } finally { dangLam = false; }
  };
  (window.QUEN = window.QUEN || []).push(() => { nN = -1; });
  const lay = (a, b) => { dongBo(); return CANH.get(a + '>' + b) || null; };
  // thời gian đi 1 km đường ô của cạnh so với 1 km đường bộ thường: loại đường (W3a) × bù × hệ số riêng
  // cạnh mở trong ván: chuỗi ô co giãn cho khớp km ghi, nên giờ đi bằng ô = giờ bấm nút
  const he = E => { const l = DG.loai(E.a, E.b); if (E.them) return (DG.CF.hs[l] || 1) * E.km / E.tong; return (DG.CF.hs[l] || 1) * (CF.bu[l] || 1) * (CF.rieng[DG.id(E.a, E.b)] || 1); };
  const kmGio = toc => ((window.TH && TH.CF && TH.CF.kmGio) || 40) * (toc || 1);

  OBD.duong = i => (dongBo(), O2C.get(i) || []).map(({ E, vt }) => ({ a: E.a, b: E.b, loai: DG.loai(E.a, E.b), vt }));
  OBD.loai = i => { dongBo(); let n = null; for (const { E } of O2C.get(i) || []) { const l = DG.loai(E.a, E.b); if (!n || (DG.CF.hs[l] || 1) < (DG.CF.hs[n] || 1)) n = l; } return n; };
  OBD.chuoi = (a, b) => { const c = lay(a, b); return c && c.o; };
  OBD.gioO = (a, b, toc) => { const c = lay(a, b); if (!c) return null; const f = he(c.E) / kmGio(toc); return c.dai.map(d => d * f); };
  OBD.gio = (a, b, toc) => { const c = lay(a, b); return c ? c.E.tong * he(c.E) / kmGio(toc) : null; };
  const sau = i => { const d = OBD.dia(i); return !d || CF.ngoai[d.id] == null; };   // nước sâu
  const tuDo = (i, j) => {   // km quy đổi của bước tự do
    const ds = BUOC.get(kb(i, j)); if (ds) return Math.max(...ds.map(x => x.d * he(x.E))) * CF.tuDo;
    const dc = Math.abs(OBD.cot(i) - OBD.cot(j)), dh = Math.abs(OBD.hang(i) - OBD.hang(j)); if (!hop(i) || !hop(j) || dc > 1 || dh > 1 || dc + dh === 0 || sau(j)) return null;
    if (dc && dh && sau(OBD.so(OBD.cot(j), OBD.hang(i))) && sau(OBD.so(OBD.cot(i), OBD.hang(j)))) return null;   // không lách chéo qua sông
    const fj = CF.ngoai[OBD.dia(j).id], fi = sau(i) ? fj : CF.ngoai[OBD.dia(i).id];
    return D.o * (dc && dh ? C2 : 1) * (fi + fj) / 2;
  };
  OBD.buoc = (i, j, toc, canh) => {
    dongBo(); const c = canh && lay(canh[0], canh[1]), x = c && (BUOC.get(kb(i, j)) || []).find(z => z.E === c.E), v = x ? x.d * he(x.E) : tuDo(i, j);
    return v == null ? null : v / kmGio(toc);
  };
  OBD.boDo = (a, b, k, toc) => { const c = lay(a, b); if (!c || k >= c.dai.length) return 0; let t = 0; for (let n = 0; n < k; n++) t += tuDo(c.o[n], c.o[n + 1]) - c.dai[n] * he(c.E); return Math.max(0, t) / kmGio(toc); };
  OBD.viTri = (a, b, t) => {
    const c = lay(a, b); if (!c) return null;
    let d = Math.max(0, Math.min(1, +t || 0)) * c.E.tong, k = 0; while (k < c.dai.length - 1 && d >= c.dai[k]) d -= c.dai[k++];   // hệ số như nhau trên cả cạnh nên phần thời gian = phần đường
    const le = Math.min(1, d / c.dai[k]), p = OBD.td(c.o[k]), q = OBD.td(c.o[k + 1]);
    return { o: c.o[le < 0.5 ? k : k + 1], k, le, x: p.x + (q.x - p.x) * le, y: p.y + (q.y - p.y) * le };
  };
  // km hiện tại khác km lúc sinh lưới (cạnh tạm của trận truyền tống) thì không phải con đường này: để DG dùng luật cũ
  OBD.hs = (a, b) => { const c = lay(a, b); return c && c.E.tong && ADJ[a] && ADJ[a][b] === c.E.km ? c.E.tong * he(c.E) / c.E.km : null; };
})();
