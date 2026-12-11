// Ghép combo từ kho đòn đơn (kd_*) và đòn nối (kn_*). Chạy trong trang dựng xương (cần DONG, THE, tuThe, DUNG).
// Cách nối: so TƯ THẾ cuối đòn trước (mốc moc[1]) với tư thế đầu đòn sau (moc[0]); lệch nhiều thì tự chèn đòn đưa kiếm ra sau
// cho tổng độ lệch nhỏ nhất. Bàn chân trước được giữ yên khi chuyển, chân sau nhấc nhẹ nếu phải dời.
// Cho liền mạch (2026-12-10): đòn giữa chuỗi cắt bớt đoạn theo đà; đoạn không phát lực được nén theo quãng tư thế phải đi (nhipLai);
// kiểu êm dừng hẳn ở mốc ('ra', 'vao', 'muot', 've') đổi thành 'tron' để đà chảy tiếp.
//   ghepCombo('cb_x', 'Tên', ['kd_bo', 'kd_hat', ...])  → DONG.cb_x, kèm .doan = [{ten, tu, den}] để ghi nhãn
const NOI_KIEM = ['kn_vong_dau', 'kn_thu_hong', 'kn_ha_keo'];
const NGUONG_NOI = 215;                       // lệch dưới mức này thì chuyển thẳng
const THEO_DA = .07, TOC_CHUYEN = 880, NHANH_NOI = .72;   // NHANH_NOI: đòn nối trong chuỗi chạy nhanh hơn bản đứng riêng
//         // giây theo đà giữ lại sau chạm; tốc độ tư thế (độ/giây) của đoạn không phát lực

const lechGoc = (a, b) => Math.abs((((a - b) % 360) + 540) % 360 - 180);
function lechThe(p, q, tayKhong) {                     // tay không: so cả hai tay, không có hướng lưỡi
  const tay = tayKhong ? .45 * (lechGoc(p.au, q.au) + lechGoc(p.af, q.af) + lechGoc(p.bu, q.bu) + lechGoc(p.bf, q.bf))
    : lechGoc(p.af + p.sw, q.af + q.sw) + .6 * lechGoc(p.au, q.au) + .4 * lechGoc(p.af, q.af);
  return tay + 30 * Math.abs(p.xoay - q.xoay) + .2 * Math.abs(p.dx - q.dx) + .2 * Math.abs(p.dy - q.dy);
}
const trenKhong = p => (p.gy || 0) < -20 || (p.ny < 1118 && p.xy < 1118);

// đòn xoay (đổi mặt theo xoayVong / de): chạy đúng nhịp gốc, không nén; trong combo hình xoay lấy từ đòn gốc (doan.id, doan.a)
const laXoay = id => !!(DONG[id].xoayVong || DONG[id].de);

// THÔNG TIN NỐI của từng đòn (ghi trong dong_tac.json, thiếu thì tính mặc định):
//   noi_vao = giây bắt đầu khi đòn đứng sau đòn khác; noi_da = thời gian tối thiểu (s) đi từ tư thế trước vào đó (0 = tự tính);
//   noi_ra  = giây rời đòn khi còn đòn sau.
// Hai kiểu hay dùng: cắt lấy đà = {vao: moc[0], da: 0}; giữ đà = {vao: khung đầu của đoạn lấy đà, da: bằng chính số đó}.
function thongNoi(id) {
  const D = DONG[id], T = D.k[D.k.length - 1][0];
  const md = D.noi ? (D.tu === 'THE' ? [.06, Math.min(T - .1, D.moc[1] + .1)] : [.05, T])
    : D.moc ? [D.moc[0], Math.min(D.moc[1], D.cham[0] + THEO_DA)] : [0, D.cham[D.cham.length - 1] + .14];      // không khai moc: chiêu xoay có sẵn
  return { vao: D.noi_vao ?? md[0], da: D.noi_da ?? 0, ra: D.noi_ra ?? md[1] };
}
const kieuGiuDa = id => { const D = DONG[id], v = D.moc && !D.noi ? Math.min(D.moc[0], D.k[1][0]) : thongNoi(id).vao; return { vao: v, da: v }; };
const kieuCatDa = id => ({ vao: DONG[id].moc && !DONG[id].noi ? DONG[id].moc[0] : thongNoi(id).vao, da: 0 });

// đoạn lõi của một đòn: [từ, đến] giây; q = thông tin nối đè riêng cho một bước
function loiDon(id, dau, cuoi, q) {
  const D = DONG[id], T = D.k[D.k.length - 1][0], N = { ...thongNoi(id), ...q };
  let a = dau ? 0 : Math.max(0, N.vao), b = cuoi ? T : Math.min(T, N.ra);
  if (D.moc && !D.noi) {
    if (!dau && trenKhong(tuThe(id, a))) a = Math.min(.1, a);            // đòn nhảy: giữ cả đoạn bật lên
    while (!cuoi && b < T && trenKhong(tuThe(id, b))) b += .03;          // và đoạn đáp đất
  }
  return [a, b];
}
function catDoan(id, a, b) {
  const D = DONG[id], day = p => ({ ...THE, ...p });
  const giua = D.k.filter(k => k[0] > a + .005 && k[0] < b - .005).map(([t, p, em]) => [t, day(p), em || 'thang']);
  const keSau = D.k.find(k => k[0] >= b - .005);
  return [[a, day(tuThe(id, a)), 'tron'], ...giua, [b, day(tuThe(id, b)), (keSau && keSau[2]) || 'thang']].map(k => [...k, lopTai(id, k[0])]);
}
function chonNoi(truoc, sau) {                                          // trả id đòn nối nên chèn, hoặc null
  if (DONG[truoc].tay_khong) return null;                 // găng: tay thu về nhanh, không cần đòn đưa tay (đòn nối đổi thân thì tự ghi vào chuỗi)
  const A = tuThe(truoc, loiDon(truoc)[1]), B = tuThe(sau, loiDon(sau)[0]), thang = lechThe(A, B);
  if (thang < NGUONG_NOI || DONG[truoc].noi || DONG[sau].noi) return null;
  let tot = null, nho = thang * .75;                                    // phải đỡ được ít nhất một phần tư mới đáng chèn
  const tien = DONG[truoc].vk ? DONG[truoc].vk + '_' : '';             // đao, đoản có bộ đòn nối riêng: dao_kn_..., doan_kn_...
  for (const n of NOI_KIEM.map(x => tien + x).filter(x => DONG[x])) {
    if (!DONG[n]) continue;
    const [a, b] = loiDon(n), c = Math.max(lechThe(A, tuThe(n, a)), lechThe(tuThe(n, b), B));
    if (c < nho) { nho = c; tot = n; }
  }
  return tot;
}
// ds: mỗi bước là id, hoặc {id, vao, da, ra} để đè thông tin nối; chon.tuNoi = false: không tự chèn đòn đưa kiếm
function ghepCombo(ten, chu, ds, chon) {
  const day = [], de = [], ids = ds.map(b => typeof b === 'string' ? b : b.id);
  let noiCu = null;                                                       // không dùng cùng một đòn nối hai lần liền: lần sau chuyển thẳng
  ids.forEach((id, i) => {
    if (i && chon?.tuNoi !== false) { let n = chonNoi(ids[i - 1], id); if (n && n === noiCu && lechThe(tuThe(ids[i - 1], loiDon(ids[i - 1])[1]), tuThe(id, loiDon(id)[0])) < 380) n = null; if (n) { day.push(n); de.push({}); } noiCu = n; }
    day.push(id); de.push(typeof ds[i] === 'string' ? {} : ds[i]);
  });
  const ra = [], cham = [], doan = [], quet = [], nenDs = [], tenDs = [], tayDs = []; let t = 0, truoc = null, bong = false;
  day.forEach((id, i) => {
    const D = DONG[id], N = { ...thongNoi(id), ...de[i] }, [a, b] = loiDon(id, i === 0, i === day.length - 1, de[i]), ks = catDoan(id, a, b), p0 = ks[0][1];
    let noi = 0, lech = -(p0.gx || 0);
    if (truoc) {
      // giữ yên một bàn chân: chọn chân nào khiến hông phải đi ít hơn (đỡ giật, trọng tâm nằm trên chân trụ)
      const hongCu = truoc.gx + truoc.dx, theo = c => truoc.gx + truoc[c] - (p0.gx || 0) - p0[c];
      lech = [theo('xx'), theo('nx')].sort((m, n) => Math.abs((p0.gx || 0) + m + p0.dx - hongCu) - Math.abs((p0.gx || 0) + n + p0.dx - hongCu))[0];
      if (trenKhong(p0) || trenKhong(truoc)) lech = truoc.gx - (p0.gx || 0);
      const hong = Math.abs((p0.gx || 0) + lech + p0.dx - truoc.gx - truoc.dx);   // hông phải đi xa thì cho thêm thời gian, tránh giật
      noi = Math.max(.05, Math.min(.22, Math.max(lechThe(truoc, p0, D.tay_khong) / 1500, hong / 850)));
    }
    const bu = {};
    if (truoc) for (const c of ['au', 'af', 'bu', 'bf']) bu[c] = 360 * Math.round((truoc[c] - p0[c]) / 360);
    if (truoc) noi = Math.max(noi, Math.min(.6, N.da));                   // giữ đà: đủ thời gian lấy đà, đi thẳng từ tư thế đang đứng
    const giuDa = D.moc && !D.noi && (N.da > 0 || a < D.moc[0] - .005);
    const t0 = t + noi;
    const xoay = laXoay(id), he = D.noi && !xoay ? NHANH_NOI : 1;
    ks.forEach(([tk, p, em, lop], j) => {
      const q = { ...p, gx: (p.gx || 0) + lech };
      for (const c in bu) q[c] += bu[c];
      let tm = Math.round((t0 + (tk - a) * he) * 1000) / 1000;
      if (ra.length && tm <= ra[ra.length - 1][0]) tm = ra[ra.length - 1][0] + .001;
      if (j === 0 && truoc) {                                           // chân sau phải dời xa: nhấc lên giữa quãng
        const dich = Math.abs(q.gx + q.nx - truoc.gx - truoc.nx);
        const dichTruoc = Math.abs(q.gx + q.xx - truoc.gx - truoc.xx);
        if (Math.max(dich, dichTruoc) > 28 && !trenKhong(truoc) && !trenKhong(q)) {
          const g = {}; for (const c in q) g[c] = typeof q[c] === 'number' && typeof truoc[c] === 'number' ? (truoc[c] + q[c]) / 2 : q[c];
          g[dich > dichTruoc ? 'ny' : 'xy'] = 1095; g.vet = 0;
          ra.push([ra[ra.length - 1][0] + noi / 2, g, 'thang']);
        }
        q.vet = Math.min(q.vet || 0, truoc.vet || 0);
      }
      ra.push([tm, q, j === 0 ? 'tron' : em, lop]);
      if (xoay || D.nen) giuNguyen.add(q);
      if (giuDa && tk <= D.moc[0] + .005) giuDaKhung.add(q);
      truoc = q;
    });
    t = ra[ra.length - 1][0];
    for (const c of D.cham || []) if (c >= a && c <= b) { cham.push(Math.round((t0 + (c - a) * he) * 1000) / 1000); if (D.quet) quet.push(cham[cham.length - 1]); }
    bong = bong || !!D.luong_bong;
    if (D.nen) nenDs.push({ kieu: D.nen, luc: t0 + (D.cham[0] - a) * he });
    for (const [ds, goc_] of [[tenDs, D.muiTen], [tayDs, D.muiTay]]) for (const l of goc_ || []) ds.push([t0 + (Math.max(a, l[0]) - a) * he, t0 + (Math.min(b, l[1]) - a) * he]);
    doan.push({ ten: D.ten, noi: !!D.noi, tu: t0, den: t, ...(xoay ? { id, a } : {}) });
  });
  // trọng tâm lạc khỏi hai bàn chân ở khung nào thì kéo hông về
  for (const [, p] of ra) {
    if (trenKhong(p) || giuNguyen.has(p)) continue;
    const S = NV.tinh(p, 0), com = ap(S.G, ap(S.B.chau, KHOP.chau))[0] * .6 + ap(S.G, ap(S.B.lung, KHOP.co))[0] * .4;
    const lo = Math.min(p.nx, p.xx) + p.gx - 50, hi = Math.max(p.nx, p.xx) + p.gx + 70;
    if (com < lo) p.dx += lo - com; else if (com > hi) p.dx -= com - hi;
  }
  const doi = nhipLai(ra, cham);
  for (const d of doan) { d.tu = doi(d.tu); d.den = doi(d.den); }
  cham.forEach((c, i) => cham[i] = doi(c)); quet.forEach((c, i) => quet[i] = doi(c));
  for (const n of nenDs) n.luc = doi(n.luc);
  for (const l of [...tenDs, ...tayDs]) { l[0] = doi(l[0]); l[1] = doi(l[1]); }
  t = ra[ra.length - 1][0];
  DONG[ten] = { ten: chu, tien: true, ...(DONG[day[0]].vk ? { vk: DONG[day[0]].vk } : {}), k: ra, cham, doan, an: true, ...(day.every(i_ => DONG[i_].tay_khong) ? { tay_khong: true } : {}), ...(quet.length ? { quet } : {}), ...(bong ? { luong_bong: true } : {}), ...(nenDs.length ? { nenDs } : {}), ...(tenDs.length ? { tenDs } : {}), ...(tayDs.length ? { tayDs } : {}) };
  return { dai: t, cham: cham.length, day };
}

// quãng tư thế giữa hai khung (độ quy đổi): tay, lưỡi, hông, hai bàn chân
const quangThe = (p, q) => lechGoc(p.au, q.au) + lechGoc(p.af, q.af) + .7 * lechGoc(p.af + p.sw, q.af + q.sw) + .35 * Math.abs(q.gx + q.dx - p.gx - p.dx)
  + .35 * Math.abs(q.dy - p.dy) + .35 * Math.abs(q.gy - p.gy) + .2 * Math.abs(q.gx + q.nx - p.gx - p.nx) + .2 * Math.abs(q.gx + q.xx - p.gx - p.xx);
// nén nhịp: đoạn phát lực (đang có vệt, hoặc ngay trước mốc chạm) và đoạn trên không giữ nguyên; đoạn còn lại chỉ dài bằng thời gian
// cần để đi hết quãng tư thế ở TOC_CHUYEN. Trả hàm đổi giây cũ → giây mới.
const giuNguyen = new WeakSet();           // khung của đòn xoay
const giuDaKhung = new WeakSet();          // khung lấy đà được giữ nguyên nhịp (giuDa)
function nhipLai(ra, cham) {
  const cu = ra.map(k => k[0]), moi = [cu[0]];
  for (let i = 1; i < ra.length; i++) {
    const dt = cu[i] - cu[i - 1], p = ra[i - 1][1], q = ra[i][1];
    const luc = giuNguyen.has(q) || giuDaKhung.has(q) || cham.some(c => cu[i] > c - .11 && cu[i] <= c + .035) || (p.vet > .02 && q.vet > .02) || trenKhong(p) || trenKhong(q);
    const moiDt = luc ? dt : Math.min(dt, Math.max(.022, quangThe(p, q) / TOC_CHUYEN));
    moi.push(moi[i - 1] + moiDt);
    if (!luc && ['ra', 'vao', 'muot', 've'].includes(ra[i][2])) ra[i][2] = 'tron';
  }
  ra.forEach((k, i) => k[0] = Math.round(moi[i] * 1000) / 1000);
  return t => { let i = 1; while (i < cu.length - 1 && cu[i] < t) i++; const a = cu[i - 1], b = cu[i]; return Math.round((moi[i - 1] + (moi[i] - moi[i - 1]) * Math.max(0, Math.min(1, (t - a) / ((b - a) || 1)))) * 1000) / 1000; };
}

// bốn combo thử
const COMBO_THU = [
  ['cb_luu_thuy', 'Lưu thuỷ (chém liền)', ['kd_cheo_xuong', 'kd_hat', 'kd_bo', 'kd_cheo_len', 'kd_cheo_xuong']],
  ['cb_lien_thich', 'Liên thích (đâm dồn)', ['kd_gat', 'kd_dam_giua', 'kd_dam_cao', 'kd_dam_thap', 'kd_thuc_chuoi', 'kd_dam_giua']],
  ['cb_ha_ban', 'Hạ bàn (lướt, hụp, quét)', ['kn_luot', 'kd_quet_giua', 'kn_hup', 'kd_quet_thap', 'kd_hat', 'kd_quet_cao']],
  ['cb_phi_yen', 'Phi yến (lên không)', ['kd_lui_chem', 'kn_luot', 'kd_nhay_hat', 'kd_nhay_bo', 'kd_xoay', 'kd_bo_dat']],
  ['cb_toan_phong', 'Toàn phong (ba kiểu xoay)', ['kd_hat', 'xoay_toi', 'kd_cheo_xuong', 'thanh_phong', 'phi_xoay_dam']],
];

// ba combo găng thử (đòn nối đổi thân của kiếm được đổi tay bằng doi_tay.js: id 'kn_x__quyen')
const COMBO_GANG = [
  ['cg_lien_quyen', 'Liên hoàn quyền', ['gd_dam_truoc', 'gd_dam_sau', 'gd_moc_ngang', 'gd_dam_thap', 'gd_moc_len']],
  ['cg_ap_sat', 'Áp sát (chỏ, gối, chưởng)', ['kn_luot__quyen', 'gd_cho_ngang', 'gd_goi', 'gd_cho_len', 'gd_song_chuong']],
  ['cg_pha_the', 'Phá thế (đạp, xoay, nhảy)', ['gd_da_thang', 'gd_xoay_lung', 'gd_bo', 'kn_hup__quyen', 'gd_nhay_bo', 'gd_dam_dat']],
];
