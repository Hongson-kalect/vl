/* OBD — bước 4.1 (the_gioi/173 O1): lưới ô 25 km của Đại Dực và chuỗi ô của từng cạnh. Hai lớp, một luật: người chơi (từ 4.2) đi trên ô, thế giới chạy trên nút – cạnh;
   mỗi cạnh là một con đường vẽ bằng ô, thời gian cạnh = tổng thời gian các bước ô.
   Chỉ ĐỌC, không giữ trạng thái, không ghi vào S. Dữ liệu: dd/o_dd.js (sinh bởi tools/anh/t297_luoi_o.py). Chỉ chạy ở ?dd=1, cần DG (duong.js). Tắt: ?o=0.
   Thời gian nối vào game ở đúng MỘT chỗ: DG.hs (duong.js) hỏi OBD.hs. Mọi nơi tính giờ đi (di() của người chơi, kế hoạch tháng của NPC, hẹn hò) đều nhân DG.hs.

   Ô ghi bằng một số nguyên i = hàng × OBD.w + cột. Bước k của chuỗi (0 … n−1) là đi từ ô thứ k sang ô thứ k+1; thời gian bước tính cho ô bước vào.
     OBD.o, w, h          cạnh ô (km), số cột, số hàng
     OBD.so(cot, hang)    → i, ngoài lưới → −1            OBD.cot(i), OBD.hang(i)
     OBD.td(i)            → { x, y } tâm ô theo toạ độ bản đồ (như NODE.x, NODE.y)
     OBD.tai(x, y)        → i của ô chứa toạ độ bản đồ, ngoài lưới → −1
     OBD.nut(id)          → ô của nút, nút không có ô (khu ẩn mở trong ván) → null       OBD.nutO(i) → id nút ở ô, không có → null
     OBD.ke(i)            → các ô kề, tối đa 8, thứ tự cố định (đông, đông nam, … đông bắc)
     OBD.xa(i, j)         → km đường chim bay giữa hai tâm ô
     OBD.dia(i)           → { id: lớp địa hình (the_gioi/du_lieu/dia_hinh.json), nuoc: có sông / hồ trong ô }, ngoài lưới → null
     OBD.duong(i)         → các cạnh đi qua ô: [{ a, b, loai, vt }], vt = ô thứ mấy trên chuỗi tính từ a; ngoài đường → []
     OBD.loai(i)          → loại đường nhanh nhất ở ô: 'thuy' | 'bo' | 'deo', ngoài đường → null
     OBD.chuoi(a, b)      → [ô a, …, ô b] theo chiều đi, không có → null (mảng dùng chung: đừng sửa)
     OBD.gioO(a, b, toc)  → [giờ từng bước], dài hơn chuỗi một ô thì thiếu một (n ô có n−1 bước); toc = hệ số tốc độ (HTR.toc()), bỏ trống = đi bộ
     OBD.gio(a, b, toc)   → tổng giờ cạnh
     OBD.buoc(i, j, toc)  → giờ của một bước trên đường giữa hai ô kề (cạnh nhanh nhất có đúng bước này) hoặc null khi không có đường nối
     OBD.viTri(a, b, t)   → t = 0…1 phần THỜI GIAN đã đi → { o: ô đang đứng, k: bước đang đi, le: 0…1 trong bước, x, y: toạ độ bản đồ nội suy }
     OBD.hs(a, b)         → hệ số nhân km cạnh để ra thời gian (cho DG.hs), không áp được → null
   Mọi số TẠM. */
(function () {
  'use strict';
  const D = window.DD_O;
  if (!D || !window.DG || !window.DD || !DD.on || typeof ADJ === 'undefined' || typeof NODE === 'undefined' || /[?&]o=0(&|$)/.test(location.search)) return;
  const OBD = window.OBD = { o: D.o, w: D.w, h: D.h };
  const CF = OBD.CF = {
    // đường vẽ bằng ô dài hơn đường thật vài phần trăm (đi theo 8 hướng, vòng tránh địa hình): bù theo loại (tạm)
    bu: { bo: 0.93, thuy: 0.88, deo: 0.94 },
    // cạnh có km trong dữ liệu không khớp vị trí hai nút trên bản đồ (hoặc sông vòng xa): hệ số riêng, để thời gian như hiện nay (tạm). > 1: đường xấu, quanh co; < 1: đường tắt, xuôi dòng
    rieng: {
      'NODE_01|NODE_02': 0.50,          // Dực Kinh – Lạc Nhạn (thuỷ): sông vòng xuống Nguyệt Lý rồi ngược Nguyệt Giang, dài gấp đôi km dữ liệu
      'NODE_40|VY-12': 1.31,            // Hạc Dương – Hẻm Nham Hỏa
      'NODE_01|PL-DR-T4-003': 1.73,     // Dực Kinh – Nhạn Đài Thôn
      'NODE_41|PL-DR-T3-001': 1.88,     // Hà Bình – Phong Bình
      'NODE_41|PL-DR-T4-023': 1.77,     // Hà Bình – Thanh Lý (thuỷ)
      'NODE_38|VY-01': 1.82,            // Khuyết Môn – cổ chiến trường
      // bốn vùng săn đầu game: km đặt tay trong dai_duc.js (vungSan) ngắn hơn nhiều so với chỗ đứng trên bản đồ
      'PL-DR-T4-023|VY-DD1': 0.52, 'PL-DR-T3-001|VY-DD1': 0.52,
      'PL-DR-T4-028|VY-DD2': 0.50, 'PL-DR-T3-002|VY-DD2': 0.81,
      'PL-DR-T4-004|VY-DD3': 0.61, 'NODE_42|VY-DD3': 0.53,
      'PL-DR-T4-003|VY-DD4': 0.61, 'NODE_01|VY-DD4': 0.71,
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
  OBD.nut = id => (NUT.has(id) ? NUT.get(id) : null);
  OBD.nutO = i => O2N.get(i) || null;

  // cạnh: xuôi (a → b như trong dữ liệu) và ngược dùng chung một bản ghi E
  const CANH = new Map(), O2C = new Map(), BUOC = new Map();
  const kb = (i, j) => (i < j ? i + '|' + j : j + '|' + i);
  D.canh.forEach(([a, b, km, s]) => {
    let i = NUT.get(a); const o = [i], dai = [];
    for (const h of s) { i = OBD.so(OBD.cot(i) + DX[h], OBD.hang(i) + DY[h]); o.push(i); dai.push(D.o * (h % 2 ? C2 : 1)); }
    const E = { a, b, km, tong: dai.reduce((x, y) => x + y, 0) };
    CANH.set(a + '>' + b, { E, o, dai }); CANH.set(b + '>' + a, { E, o: o.slice().reverse(), dai: dai.slice().reverse() });
    o.forEach((x, vt) => { if (!O2C.has(x)) O2C.set(x, []); O2C.get(x).push({ E, vt }); });
    dai.forEach((d, k) => { const x = kb(o[k], o[k + 1]); if (!BUOC.has(x)) BUOC.set(x, []); BUOC.get(x).push({ E, d }); });
  });
  const lay = (a, b) => CANH.get(a + '>' + b) || null;
  // thời gian đi 1 km đường ô của cạnh so với 1 km đường bộ thường: loại đường (W3a) × bù × hệ số riêng
  const he = E => { const l = DG.loai(E.a, E.b); return (DG.CF.hs[l] || 1) * (CF.bu[l] || 1) * (CF.rieng[DG.id(E.a, E.b)] || 1); };
  const kmGio = toc => ((window.TH && TH.CF && TH.CF.kmGio) || 40) * (toc || 1);

  OBD.duong = i => (O2C.get(i) || []).map(({ E, vt }) => ({ a: E.a, b: E.b, loai: DG.loai(E.a, E.b), vt }));
  OBD.loai = i => { let n = null; for (const { E } of O2C.get(i) || []) { const l = DG.loai(E.a, E.b); if (!n || (DG.CF.hs[l] || 1) < (DG.CF.hs[n] || 1)) n = l; } return n; };
  OBD.chuoi = (a, b) => { const c = lay(a, b); return c && c.o; };
  OBD.gioO = (a, b, toc) => { const c = lay(a, b); if (!c) return null; const f = he(c.E) / kmGio(toc); return c.dai.map(d => d * f); };
  OBD.gio = (a, b, toc) => { const c = lay(a, b); return c ? c.E.tong * he(c.E) / kmGio(toc) : null; };
  OBD.buoc = (i, j, toc) => { const ds = BUOC.get(kb(i, j)); return ds ? Math.min(...ds.map(x => x.d * he(x.E))) / kmGio(toc) : null; };
  OBD.viTri = (a, b, t) => {
    const c = lay(a, b); if (!c) return null;
    let d = Math.max(0, Math.min(1, +t || 0)) * c.E.tong, k = 0; while (k < c.dai.length - 1 && d >= c.dai[k]) d -= c.dai[k++];   // hệ số như nhau trên cả cạnh nên phần thời gian = phần đường
    const le = Math.min(1, d / c.dai[k]), p = OBD.td(c.o[k]), q = OBD.td(c.o[k + 1]);
    return { o: c.o[le < 0.5 ? k : k + 1], k, le, x: p.x + (q.x - p.x) * le, y: p.y + (q.y - p.y) * le };
  };
  // km hiện tại khác km lúc sinh lưới (cạnh tạm của trận truyền tống, cạnh mở trong ván) thì không phải con đường này: để DG dùng luật cũ
  OBD.hs = (a, b) => { const c = lay(a, b); return c && ADJ[a] && ADJ[a][b] === c.E.km ? c.E.tong * he(c.E) / c.E.km : null; };
})();
