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
     OBD.hs(a, b, ai)     → hệ số nhân km cạnh để ra thời gian (cho DG.hs), chưa chia tốc độ người đi; không áp được → null
     OBD.ver              tăng mỗi khi có nút / cạnh mở hoặc mất: chỗ nào nhớ bảng tính từ OBD thì so số này
     OBD.tranh            hàm (i) → true: ô đã có thứ khác, đừng đặt nút mở trong ván vào (o_chua.js đặt)
   BƯỚC 4.4b (173 §4.9; tắt: ?dhn=0 → mọi thứ như 4.4, kể cả CF.rieng, bu, tuDo, boDo): MỘT công thức cho mọi ô, người chơi và NPC cùng dùng.
     giờ một bước = quãng đường × hệ số ô × mức thú ÷ tốc độ người đi. Hai ô của bước tính trung bình, nên đi xuôi hay ngược như nhau.
       hệ số ô    có đường ở đúng bước đó: theo loại đường (CF.duong), thêm phần đường mòn khi ở trong khu yêu thú (CF.khu); không có đường: theo địa hình (CF.ngoai), ô có sông thêm CF.hiem.song
       mức thú    1 + CF.thu.hs × khả năng gặp thú mỗi giờ của vùng quanh ô (GCH, tính lại mỗi tháng từ đàn thú thật; săn bớt thì tháng sau đi nhanh lại); đường thuỷ không tính
       tốc độ     OBD.toc(ai) = nấc × thân pháp × thú cưỡi. Nấc cao còn bớt phần chậm do địa hình và do thú (CF.giam). Địa hình đòi nấc mà chưa đủ (CF.hiem[…].can) thì chậm thêm; mất máu, nội lực… ở he/dia_hinh.js
     Tham số toc ở mọi hàm trên nay nhận: nhân vật (S hoặc NPC); một số = người vừa vào ván (nấc 2) nhanh gấp bấy nhiêu; bỏ trống = người vừa vào ván, đi bộ.
     OBD.toc(ai), OBD.heO(i, nac), OBD.thu(i), OBD.loaiB(i, j) loại đường của bước (null = không có đường), OBD.goc(i, j) giờ bước của người vừa vào ván khi không có thú (không đổi theo tháng), OBD.khoa(ai) khoá để nhớ bảng
   Mọi số TẠM. */
(function () {
  'use strict';
  const D = window.DD_O;
  if (!D || !window.DG || !window.DD || !DD.on || typeof ADJ === 'undefined' || typeof NODE === 'undefined' || /[?&]o=0(&|$)/.test(location.search)) return;
  const OBD = window.OBD = { o: D.o, w: D.w, h: D.h };
  OBD.dh = !/[?&]dhn=0(&|$)/.test(location.search);
  const CF = OBD.CF = {
    // ----- 4.4b, mọi số tạm -----
    duong: { bo: 0.93, thuy: 0.55, deo: 1.49 },              // so với 1 km đường ô ở đồng bằng không đường = ngoai.dong_bang; đã gồm phần bù vì đường ô gấp khúc (0,93 / 0,82) nên cạnh thường giữ giờ cũ
    nhap: 0.01,                                              // hai lối hơn kém quá 1 % thì đường nhập vào lối nhanh
    khu: { xa: 3, hs: 1.25 },                                // trong 3 ô quanh vùng yêu thú chỉ có đường mòn
    thu: { hs: 5, max: 0.6 },                                // mức thú: khả năng gặp thú mỗi giờ × hs, chậm nhất thêm 60 %
    toc: { goc: 2, nac: 0.05, cs: 0.5, moc: 0.8, min: 0.9, max: 1.3 },   // nấc 2 = 1, mỗi nấc +5 %; thân pháp so với người cùng nấc: mốc 0,8 = người vừa vào ván
    giam: { tu: 4, nac: 0.05, max: 0.7 },                    // từ nấc 5, mỗi nấc bớt 5 % phần chậm do địa hình và thú
    // địa hình đòi nấc: can = nấc cần có; cham = chậm thêm khi chưa đủ; phần còn lại dia_hinh.js đọc (mỗi giờ ở đó): hp, nc = phần khí huyết, nội lực tối đa; doc, troi = khả năng trúng độc, trôi đồ
    hiem: {
      nui_tuyet: { can: 8, cham: 1.15, nc: 0.08 }, bang_nguyen: { can: 8, cham: 1.15, nc: 0.08 },
      nui_lua: { can: 12, cham: 1.15, hp: 0.05, nc: 0.08 }, sa_mac: { can: 5, cham: 1.4, hp: 0.03 }, dam_lay: { can: 5, cham: 1.6, doc: 0.08 },
      song: { can: 5, hs: 1, cham: 1.5, troi: 0.12 },        // hs: lội sông thêm bấy nhiêu vào hệ số địa hình
      sau: { can: 16, hs: 2, nc: 0.05 },                     // hồ, biển: dưới nấc này không qua được (chưa có thuyền riêng); từ nấc này lướt qua, tốn nội lực
    },
    // ----- 4.1–4.4, chỉ dùng khi ?dhn=0 (riêng ngoai dùng chung) -----
    // đường vẽ bằng ô dài hơn đường thật vài phần trăm (đi theo 8 hướng, vòng tránh địa hình): bù theo loại (tạm)
    bu: { bo: 0.93, thuy: 0.82, deo: 0.93 },
    // bước tự do (không theo cạnh nào): trên đường = cạnh chậm nhất có bước đó × tuDo; ngoài đường = đường bộ × ngoai[địa hình].
    // Hai bộ số này chỉnh cùng nhau để không lối theo ô nào nhanh hơn NPC đi cạnh quá 2 % (ca dot41); 173 §4.2 ghi tạm 1,5 / 2 / 3 thì còn 9 cạnh bị vượt (tạm)
    tuDo: 1.35,
    ngoai: { dong_bang: 2, thao_nguyen: 2, ven_bien: 2, dao: 2, oc_dao: 2, hoang_mac: 2, sa_mac: 2.5, rung: 2.5, rung_ram: 2.5, nui: 3, nui_tuyet: 3, bang_nguyen: 3, nui_lua: 3, dam_lay: 3 },
    // cạnh có km trong dữ liệu không khớp vị trí hai nút trên bản đồ (hoặc sông vòng xa): hệ số riêng, để thời gian như hiện nay (tạm). > 1: đường xấu, quanh co; < 1: đường tắt, xuôi dòng
    rieng: {
      'NODE_01|NODE_02': 1.139,         // Dực Kinh – Lạc Nhạn (thuỷ): từ 4.4c là kênh đào gần thẳng 428 km ô (trước vòng 937 km, 0,52); giờ giữ như cũ
      'NODE_38|NODE_42': 0.803, 'NODE_06|NODE_43': 0.986,   // 4.4c vẽ lại, nhập vào đường có sẵn; giờ giữ như cũ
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
  const saus = { ho: 1, hai: 1, san_ho: 1 };
  const nuocSau = i => CF.ngoai[OBD.dia(i).id] == null;
  const choNut = n => {   // ô đất trống, ngoài đường, gần toạ độ nhất
    const kep = (v, m) => Math.max(0, Math.min(m - 1, v)), P = OBD.so(kep(Math.floor((n.x - D.x0) / D.u), D.w), kep(Math.floor((n.y - D.y0) / D.u), D.h)); let tot = null;
    for (let i = 0; i < D.w * D.h; i++) { const d = OBD.xa(P, i); if (tot && d >= tot[0]) continue; if (O2N.has(i) || O2C.has(i) || nuocSau(i) || (OBD.tranh && OBD.tranh(i))) continue; tot = [d, i]; }
    return tot && tot[1];
  };
  OBD.choNut = choNut;
  // khổ đất một nơi chiếm (ô ngang × ô cao) theo cỡ thế lực; tranh trên bản đồ vẽ gọn trong khổ này.
  // Thứ nằm NGOÀI nơi (tài nguyên, ổ thú, nơi kín, cửa bí cảnh) không đặt trong khổ (người dùng 2026-12-28; số tạm)
  OBD.KHO = { T1: [8, 6], T2: [7, 5], KDB: [3, 2], T3: [5, 4], T4: [4, 3], VY: [2, 2], trai: [3, 2] };
  OBD.kho = n => (/trại/i.test((n || {}).ten || '') ? OBD.KHO.trai : OBD.KHO[(n || {}).tier] || OBD.KHO.T4);
  OBD.trongKho = (o, goc, n) => { const [w, h] = OBD.kho(n); return Math.abs(OBD.cot(o) - OBD.cot(goc)) <= w >> 1 && Math.abs(OBD.hang(o) - OBD.hang(goc)) <= h >> 1; };
  let VUNG = null, vver = -1;
  OBD.vung = o => {   // ô này thuộc khổ đất của nơi nào; không → null
    dongBo(); if (vver !== OBD.ver || !VUNG) {
      vver = OBD.ver; VUNG = new Map(); const theo = new Map(DATA.ban_do.nut.map(u => [u.id, u]));
      for (const [N, id] of O2N) { const [w, h] = OBD.kho(theo.get(id) || NODE[id]); for (let y = -(h >> 1); y <= h >> 1; y++) for (let x = -(w >> 1); x <= w >> 1; x++) { const j = OBD.so(OBD.cot(N) + x, OBD.hang(N) + y); if (j >= 0) VUNG.set(j, id); } }
    }
    return VUNG.get(o) || null;
  };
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
  // 4.4b: con đường của cạnh đi theo lối nhanh nhất trên MẠNG ĐƯỜNG có sẵn (không băng đồng, không qua nơi khác). Có lối ghép nhanh hơn thì nhập vào lối đó, phần đường riêng cũ bỏ.
  // Nhờ vậy bấm nút kề, NPC đi cạnh và tự đi từng ô tốn cùng giờ. Tính một lần, chỉ theo loại đường (nấc gốc, không thú). Loại đường của từng bước giữ như lúc chưa nhập (LOAI0).
  const LOAI0 = new Map(); let daNhap = !OBD.dh; OBD.nhap = [];
  const nhapDuong = () => {
    daNhap = true; for (const [k, ds] of BUOC) { let n = null; for (const { E } of ds) { const l = DG.loai(E.a, E.b); if (!n || CF.duong[l] < CF.duong[n]) n = l; } LOAI0.set(k, n); }
    const KE = new Map(), noi = (u, w, g) => { if (!KE.has(u)) KE.set(u, []); KE.get(u).push([w, g]); };
    for (const [k, l] of LOAI0) { const [i, j] = k.split('|').map(Number), g = OBD.xa(i, j) * CF.duong[l]; noi(i, j, g); noi(j, i, g); } for (const l of KE.values()) l.sort((a, b) => a[0] - b[0]);
    const doi = []; for (const e of D.canh) {
      const s = NUT.get(e[0]), t = NUT.get(e[1]), d = new Map([[s, 0]]), tr = new Map(), xong = new Set(), H = [[0, s]];
      while (H.length) { let m = 0; for (let k = 1; k < H.length; k++) if (H[k][0] < H[m][0] || (H[k][0] === H[m][0] && H[k][1] < H[m][1])) m = k; const u = H[m][1]; H[m] = H[H.length - 1]; H.pop(); if (xong.has(u)) continue; xong.add(u); if (u === t) break; for (const [w, g] of KE.get(u) || []) { if (w !== t && O2N.has(w)) continue; const v = d.get(u) + g; if (!(d.get(w) <= v + 1e-9)) { d.set(w, v); tr.set(w, u); H.push([v, w]); } } }
      const E = CANH.get(e[0] + '>' + e[1]), cu = E.dai.reduce((z, x, k) => z + x * CF.duong[LOAI0.get(kb(E.o[k], E.o[k + 1]))], 0); if (d.get(t) < cu * (1 - CF.nhap)) { const o = [t]; while (o[0] !== s) o.unshift(tr.get(o[0])); doi.push([e, o, cu, d.get(t)]); }
    }
    for (const [e, o, cu, moi] of doi) { const E = CANH.get(e[0] + '>' + e[1]).E; for (const m of [O2C, BUOC]) for (const [x, l] of m) { const c = l.filter(z => z.E !== E); if (c.length === l.length) continue; if (c.length) m.set(x, c); else m.delete(x); } ghiCanh(e[0], e[1], e[2], o); OBD.nhap.push([e[0], e[1], +(moi / cu).toFixed(3)]); }
  };
  let dau = '', nN = -1, nC = -1, cuoi = null, dangLam = false; const themNut = [], themCanh = [], NHO = new Map();
  const dongBo = () => {
    if (!daNhap) nhapDuong();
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
    } finally { dangLam = false; OBD.ver++; }   // lúc đang dựng, OBD.tranh có thể gọi loaiB / quanh() và nhớ bảng còn thiếu đường mới: đổi số bản để tính lại (mở lại trang rồi tải thì gặp)
  };
  (window.QUEN = window.QUEN || []).push(() => { nN = -1; BO = new WeakMap(); });
  const lay = (a, b) => { dongBo(); return CANH.get(a + '>' + b) || null; };
  // thời gian đi 1 km đường ô của cạnh so với 1 km đường bộ thường: loại đường (W3a) × bù × hệ số riêng
  // cạnh mở trong ván: chuỗi ô co giãn cho khớp km ghi, nên giờ đi bằng ô = giờ bấm nút
  const he = E => { const l = DG.loai(E.a, E.b); if (E.them) return (DG.CF.hs[l] || 1) * E.km / E.tong; return (DG.CF.hs[l] || 1) * (CF.bu[l] || 1) * (CF.rieng[DG.id(E.a, E.b)] || 1); };
  const kmGio = toc => ((window.TH && TH.CF && TH.CF.kmGio) || 40) * (toc || 1);

  // ---------- 4.4b: một công thức ----------
  const nguoi = t => (t && typeof t === 'object' ? t : null), nacO = t => { const p = nguoi(t); return p ? Math.max(1, Math.min(19, p.nac || 1)) : CF.toc.goc; };
  // thân pháp so với người đầy ngưỡng cùng nấc
  const ti = p => (p.chuan ? CF.toc.moc : p === S ? (window.NV && NV.toc ? NV.toc() / NV.goc(p.nac).toc_do : 1) : window.NCS && window.CS ? NCS.cs(p, 'AGI') / CS.F(p.nac || 1) : 1);
  OBD.toc = p => {
    if (!nguoi(p)) return p || 1; const C = CF.toc, x = Math.max(C.min, Math.min(C.max, 1 + C.cs * (ti(p) - C.moc)));
    return (1 + C.nac * Math.max(0, (p.nac || 1) - C.goc)) * Math.round(x * 50) / 50 * (p === S && window.HTR ? HTR.toc() : 1);
  };
  const giamN = n => 1 - Math.min(CF.giam.max, CF.giam.nac * Math.max(0, n - CF.giam.tu)), bot = (h, g) => (h > 1 ? 1 + (h - 1) * g : h);
  const N0 = D.w * D.h; let GANN = null, KHU = null;
  const ganN = () => {   // nơi có dải nền gần nhất của mỗi ô (như GCH.noiGan); ô trong khu yêu thú
    if (GANN && GANN.ver === OBD.ver) return GANN; const ds = DATA.ban_do.nut.filter(n => NUT.has(n.id) && window.DN && DN.cua(n.id)).map(n => [n.id, NUT.get(n.id)]), a = new Array(N0); KHU = new Uint8Array(N0);
    for (let i = 0; i < N0; i++) { let d0 = 1e9; for (const [id, o] of ds) { const d = OBD.xa(i, o); if (d < d0) { d0 = d; a[i] = id; } if (d <= CF.khu.xa * D.o + 1e-6 && NODE[id].tier === 'VY') KHU[i] = 1; } } return GANN = { ver: OBD.ver, a };
  };
  const vThu = () => (window.GCH && GCH.v ? GCH.v() : null);   // { nơi: [thú, cướp] mỗi giờ } của tháng này; không có GCH thì không tính mức thú
  let BO = new WeakMap(); const KHONG = {};                    // bảng nhớ theo tháng (bản v của tháng) → theo nấc
  const bang = n => {
    dongBo(); const v = vThu() || KHONG; let T = BO.get(v); if (!T || T.ver !== OBD.ver) BO.set(v, T = { ver: OBD.ver, n: {}, m: null });
    if (!T.m) { const g = ganN().a; T.m = Float64Array.from({ length: N0 }, (_, i) => (v[g[i]] ? Math.min(CF.thu.max, CF.thu.hs * v[g[i]][0]) : 0)); }
    let B = T.n[n]; if (!B) { const g = giamN(n); B = T.n[n] = { g, he: Float64Array.from({ length: N0 }, (_, i) => heDat(i, n, g) * (1 + T.m[i] * g)), m: T.m, c: new Map() }; } return B;
  };
  const heDat = (i, n, g) => {   // hệ số ô khi không có đường
    const d = OBD.dia(i), H = CF.hiem; if (saus[d.id]) return n >= H.sau.can ? 1 + H.sau.hs * g : Infinity;
    const h = H[d.id], so = d.nuoc ? H.song : null; return bot(CF.ngoai[d.id] + (so ? so.hs : 0), g) * (h && n < h.can ? h.cham : 1) * (so && n < so.can ? so.cham : 1);
  };
  OBD.heO = (i, n) => bang(n || CF.toc.goc).he[i]; OBD.thu = i => 1 + bang(CF.toc.goc).m[i];
  const heB = (l, i, B) => { const h = CF.duong[l] || CF.duong.bo; return l === 'thuy' ? h : bot(h, B.g) * bot(KHU[i] ? CF.khu.hs : 1, B.g) * (1 + B.m[i] * B.g); };
  // km quy đổi của bước i → j theo đường loại l (không có l: không có đường), người nấc n
  const kmB = (i, j, d, l, B) => (l ? d * (heB(l, i, B) + heB(l, j, B)) / 2 : d * (B.he[i] + B.he[j]) / 2);
  const cuaE = (E, B) => { let x = B.c.get(E); if (!x) { const o = CANH.get(E.a + '>' + E.b), k = o.dai.map((d, z) => kmB(o.o[z], o.o[z + 1], d, OBD.loaiB(o.o[z], o.o[z + 1]), B)); const t = k.reduce((a, b) => a + b, 0); B.c.set(E, x = { k, t, nguoc: k.slice().reverse() }); } return x; };
  const cuaC = (c, a, B) => { const x = cuaE(c.E, B); return a === c.E.a ? x.k : x.nguoc; };
  OBD.khoa = p => vThu() || KHONG;
  OBD.goc = (i, j) => {   // không thú, nấc gốc: để đặt chỗ cố định (o_chua.js)
    dongBo(); if (!OBD.dh) return OBD.buoc(i, j, 1); const d = kc(i, j); if (d == null) return null; if (!GOC) GOC = { g: 1, he: Float64Array.from({ length: N0 }, (_, z) => heDat(z, CF.toc.goc, 1)), m: new Float64Array(N0) }; ganN();
    const l = OBD.loaiB(i, j), v = kmB(i, j, d, l, GOC); return v < Infinity ? v / kmGio(1) : null;
  };
  let GOC = null;
  const kc = (i, j) => { if (!hop(i) || !hop(j)) return null; const dc = Math.abs(OBD.cot(i) - OBD.cot(j)), dh = Math.abs(OBD.hang(i) - OBD.hang(j)); return dc > 1 || dh > 1 || dc + dh === 0 ? null : D.o * (dc && dh ? C2 : 1); };
  let LB = null; const loaiMap = () => { dongBo(); if (LB && LB.ver === OBD.ver) return LB.m; const m = new Map(); for (const [k, ds] of BUOC) { let n = LOAI0.get(k) || null; if (!n) for (const { E } of ds) { const l = DG.loai(E.a, E.b); if (!n || CF.duong[l] < CF.duong[n]) n = l; } const [i, j] = k.split('|').map(Number); m.set(i * N0 + j, n); m.set(j * N0 + i, n); } LB = { ver: OBD.ver, m }; return m; };
  OBD.loaiB = (i, j) => loaiMap().get(i * N0 + j) || null;   // đường nhanh nhất ở đúng bước đó
  // giờ mọi bước của lưới cho người nấc này đi bộ (chưa chia OBD.toc): [i × 8 + hướng], Infinity = không đi được. Mảng dùng chung: đừng sửa
  OBD.bangGio = ai => {
    dongBo(); const B = bang(nacO(ai)); if (B.gio) return B.gio; const g = B.gio = new Float64Array(N0 * 8).fill(Infinity), v = kmGio(1), he = B.he, m = loaiMap();
    for (let r = 0, i = 0; r < D.h; r++) for (let c = 0; c < D.w; c++, i++) for (let h = 0; h < 8; h++) { if (!trong(c + DX[h], r + DY[h])) continue; const j = i + DX[h] + DY[h] * D.w;
      if (he[j] === Infinity || he[i] === Infinity || m.has(i * N0 + j)) { const x = OBD.buoc(i, j, { nac: nacO(ai), chuan: 1 }); if (x != null) g[i * 8 + h] = x * OBD.toc({ nac: nacO(ai), chuan: 1 }); continue; }
      if (h % 2 && he[i + DX[h]] === Infinity && he[i + DY[h] * D.w] === Infinity) continue; g[i * 8 + h] = D.o * (h % 2 ? C2 : 1) * (he[i] + he[j]) / 2 / v; }
    return g;
  };

  OBD.duong = i => (dongBo(), O2C.get(i) || []).map(({ E, vt }) => ({ a: E.a, b: E.b, loai: DG.loai(E.a, E.b), vt }));
  OBD.loai = i => { dongBo(); let n = null; for (const { E } of O2C.get(i) || []) { const l = DG.loai(E.a, E.b); if (!n || (DG.CF.hs[l] || 1) < (DG.CF.hs[n] || 1)) n = l; } return n; };
  OBD.chuoi = (a, b) => { const c = lay(a, b); return c && c.o; };
  OBD.gioO = (a, b, toc) => { const c = lay(a, b); if (!c) return null; if (OBD.dh) { const v = kmGio(OBD.toc(toc)); return cuaC(c, a, bang(nacO(toc))).map(x => x / v); } const f = he(c.E) / kmGio(toc); return c.dai.map(d => d * f); };
  OBD.gio = (a, b, toc) => { const c = lay(a, b); if (c && OBD.dh) return cuaE(c.E, bang(nacO(toc))).t / kmGio(OBD.toc(toc)); return c ? c.E.tong * he(c.E) / kmGio(toc) : null; };
  const sau = i => { const d = OBD.dia(i); return !d || CF.ngoai[d.id] == null; };   // nước sâu
  const tuDo = (i, j) => {   // km quy đổi của bước tự do
    const ds = BUOC.get(kb(i, j)); if (ds) return Math.max(...ds.map(x => x.d * he(x.E))) * CF.tuDo;
    const dc = Math.abs(OBD.cot(i) - OBD.cot(j)), dh = Math.abs(OBD.hang(i) - OBD.hang(j)); if (!hop(i) || !hop(j) || dc > 1 || dh > 1 || dc + dh === 0 || sau(j)) return null;
    if (dc && dh && sau(OBD.so(OBD.cot(j), OBD.hang(i))) && sau(OBD.so(OBD.cot(i), OBD.hang(j)))) return null;   // không lách chéo qua sông
    const fj = CF.ngoai[OBD.dia(j).id], fi = sau(i) ? fj : CF.ngoai[OBD.dia(i).id];
    return D.o * (dc && dh ? C2 : 1) * (fi + fj) / 2;
  };
  OBD.buoc = (i, j, toc, canh) => {
    dongBo(); if (OBD.dh) {
      const B = bang(nacO(toc)), t = kmGio(OBD.toc(toc)), d = kc(i, j); if (d == null) return null;   // không cần biết đang theo cạnh nào: cùng một bước thì cùng một giờ
      const l = OBD.loaiB(i, j), sau = q => saus[OBD.dia(q).id] && B.he[q] === Infinity; if (!l && d > D.o && sau(OBD.so(OBD.cot(j), OBD.hang(i))) && sau(OBD.so(OBD.cot(i), OBD.hang(j)))) return null;   // không lách chéo qua nước sâu
      if (!l && sau(i) && !sau(j) && !O2C.has(i)) return d * B.he[j] / t;   // giữa nước sâu mà không có đường (bản lưu cũ): cho lên bờ. Còn đang trên thuyền thì chỉ lên ở bến, như lúc xuống
      const v = kmB(i, j, d, l, B); return v < Infinity ? v / t : null;
    }
    const c = canh && lay(canh[0], canh[1]), x = c && (BUOC.get(kb(i, j)) || []).find(z => z.E === c.E), v = x ? x.d * he(x.E) : tuDo(i, j);
    return v == null ? null : v / kmGio(toc);
  };
  OBD.boDo = (a, b, k, toc) => { if (OBD.dh) return 0; const c = lay(a, b); if (!c || k >= c.dai.length) return 0; let t = 0; for (let n = 0; n < k; n++) t += tuDo(c.o[n], c.o[n + 1]) - c.dai[n] * he(c.E); return Math.max(0, t) / kmGio(toc); };
  OBD.viTri = (a, b, t) => {
    const c = lay(a, b); if (!c) return null;
    if (OBD.dh) {   // hệ số mỗi bước một khác: tính theo giờ thật của người vừa vào ván (nấc khác lệch không đáng kể)
      const g = cuaC(c, a, bang(CF.toc.goc)); let v = Math.max(0, Math.min(1, +t || 0)) * g.reduce((x, y) => x + y, 0), k = 0; while (k < g.length - 1 && v >= g[k]) v -= g[k++];
      const le = Math.min(1, v / g[k]), p = OBD.td(c.o[k]), q = OBD.td(c.o[k + 1]); return { o: c.o[le < 0.5 ? k : k + 1], k, le, x: p.x + (q.x - p.x) * le, y: p.y + (q.y - p.y) * le };
    }
    let d = Math.max(0, Math.min(1, +t || 0)) * c.E.tong, k = 0; while (k < c.dai.length - 1 && d >= c.dai[k]) d -= c.dai[k++];   // hệ số như nhau trên cả cạnh nên phần thời gian = phần đường
    const le = Math.min(1, d / c.dai[k]), p = OBD.td(c.o[k]), q = OBD.td(c.o[k + 1]);
    return { o: c.o[le < 0.5 ? k : k + 1], k, le, x: p.x + (q.x - p.x) * le, y: p.y + (q.y - p.y) * le };
  };
  // km hiện tại khác km lúc sinh lưới (cạnh tạm của trận truyền tống) thì không phải con đường này: để DG dùng luật cũ
  OBD.hs = (a, b, ai) => { const c = lay(a, b); return c && c.E.tong && ADJ[a] && ADJ[a][b] === c.E.km ? OBD.dh ? cuaE(c.E, bang(nacO(ai))).t / c.E.km : c.E.tong * he(c.E) / c.E.km : null; };
})();
