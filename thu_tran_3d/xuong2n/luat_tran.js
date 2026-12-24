// LUẬT TRẬN 3D (the_gioi/181 Đ1, luật chơi ở the_gioi/122). Tính trên mặt đất (mét), mọi số TẠM gom trong LTR.CF.
// Không đụng DOM, canvas, Three.js; không Math.random; bước cố định LTR.DT. Dùng chung cho trang trận (dau_tay.js), Node, máy đấu máy.
// Trận T là dữ liệu thuần (LTR.luu / LTR.nap). Hai phe cùng một luật; khác nhau chỉ ở chỉ số từng người và ai điều khiển (p.dk: 'tay' | 'may').
// Máy điều khiển ở may_tran.js. Cách gọi: tools/test/ghi_71.md §2.
//   LTR.datMoc(bảng mốc động tác) một lần · T = LTR.taoTran({ hat, dauThu: [...] }) · LTR.buoc(T) tới khi T.xong
//   người bấm: LTR.nhap(T, i, { h, ngam }) mỗi khung · LTR.bam(T, i, phím, xuống) · LTR.luot(T, i, hướng)
const LTR = (() => {
  const CF = {
    mau: 350, the: 150, nl: 100, hoiThe: 12, hoiNl: 3, kyHe: 1.8, neMien: [0, .42], neHoi: 2, neTon: 15, neKhoa: .26,
    gat: { bat: false, cua: .25, hut: .4, hoi: .5, cungLuc: .2, khung: .5, the: 40, day: 1, tam: 3.5 },   // gạt: khoảng ăn · hụt thì đứng · hồi · người bị gạt khựng (vẫn được che) · mất Thế · bị đẩy · quá xa thì chỉ đỡ được
    di: 4.4, diDo: .4, neXa: 2.2, neGiay: .22, luotXa: 6, luotGiay: .25, chieuLao: { gong: .35 },          // chiêu lướt: tụ lực rồi mới phóng (tạm)
    luot: { xa: 3, giay: .16, hoi: .9, nhay: .28 },   // nháy đúp hướng: lướt (tạm)
    gan: 1, buocDanh: .25, day: .35,
    baoTruoc: .5,
    doThuong: .1, doChieu: .25,                                            // đỡ: phần sát thương còn nhận
    doThe: .6,                                                              // đỡ tụt Thế bằng ngần này một lần giao thủ
    // khựng khi đòn chạm (giây): trung = người đánh trúng · doDanh / doThu = đánh / đỡ đòn thường · doChieu = đỡ chiêu (loạng choạng) · giao = giao thủ
    khung: { trung: .03, bi: .03, hinh: .025, hinhChieu: .15, doDanh: .18, doThu: .12, anChieu: .3, giao: .08 },   // đang khựng vì đỡ / giao thủ / sau nhát kết mà bị đánh: chỉ tính như giao thủ
    giao: { conDanh: .15, cua: .45, mau: .06, theGiao: 7, the: 10, theChieu: 60, luiChieu: true, lui: 2.4, luiKhung: .35, luiTrang: 0, thuSauChieu: .5, luiTrangKhung: .25, vangKhongNgat: true, khung: 1.2, thuSau: 1, sauKhung: 90, ngungHoi: 2 },    // the: Thế mất mỗi lần giao thủ hoặc trúng đòn · khung: cạn Thế thì loạng choạng
    gong: { bat: false, day: .6, di: 0, he: 1.15, day2: .35, khung: .3, khungDo: .25, tre: .45 },      // giữ bao lâu thì đầy · đi chậm · lực · đẩy (m) · trúng thẳng: đối thủ khựng · phá đỡ: khựng · thu đòn
    nghiChuoi: .7,                                                         // hết chuỗi 3 nhát: chừng này giây không đánh thường được (chiêu vẫn bồi được)
    giapChieu: .115, tocKep: [.8, 1.25], thayTu: 1.15,                       // giáp khi vận chiêu (× máu tối đa) · kẹp tỉ số tốc · tỉ số từ đó thấy đòn
    // mau: máu khi trúng · nl: nội lực tốn · hoi: hồi (giây) · tam: tầm (m) · cung: góc quét (độ)
    don: {
      nhanh: { mau: 10, tam: 2.1, cung: 120 }, nang: { mau: 15, tam: 2.4, cung: 70 }, c1: { nl: 30, mau: 36, hoi: 8, tam: 2.4, cung: 110, lao: 1 },
      c2: { nl: 30, mau: 32, hoi: 9, tam: 2.4, cung: 100 }, c3: { nl: 40, mau: 45, hoi: 12, tam: 2.8, cung: 210, vang: 1 },
      // c4 kình bay xa · c5 nhiều nhát · c6 xoay quét quanh. nhieu: mỗi mốc chạm của động tác là một nhát · theHe: phần Thế mỗi nhát
      c4: { nl: 30, mau: 30, hoi: 8, tam: 7, cung: 26, khi: 1, ra: .45, thu: .3 },
      c5: { nl: 35, mau: 5, hoi: 11, tam: 2.8, cung: 110, lao: 1, nhieu: 1, theHe: .18, day: .1, ra: .35, thu: .3 },
      c6: { nl: 40, mau: 16, hoi: 12, tam: 2.8, cung: 360, lao: 1, nhieu: 1, theHe: .5, day: .2, ra: .42, thu: .35 }
    },
    // nhịp mọi người (giây thật): ra = bấm → chạm · thuDon = thu sau khi chạm · noiSom = sau khi chạm bao lâu thì nối đòn mới
    ra: { nhanh: .23, nang: .35, gong: .34, c1: .5, c2: .6, c3: .75 }, thuDon: .38, thuThuong: .2, noiSom: .09, hetChuoi: .2,
    nho: .5, dungHinh: .025, diDanh: .5,
    // ba mức máy: chỉ khác hành vi, không khác máu / lực / nhịp / tốc đi (181 §3.1)
    // phanXa: giây từ lúc địch bắt đầu ra đòn tới lúc máy «thấy» (±20 %) · do: đỡ · dap: đánh đáp (giao thủ) · ne: né · xanh: trước chiêu xanh · vang: né chiêu vàng · nghi: nghỉ giữa hai lượt [ít nhất, thêm]
    // ep: đánh dồn · chieu: tỉ lệ ra chiêu · phat: chộp lúc địch thu đòn · boi: đánh thường trúng rồi nối chiêu · boiNghi: nghỉ giữa hai lần bồi · huyNe: bỏ đòn đang đánh để né chiêu · luot: lướt vào / rút ra
    cap: {
      thuong: { phanXa: .25, ep: .8, do: .4, dap: .6, ne: .15, xanh: { do: .15, ne: .15 }, vang: .8, nghi: [.1, .3], chieu: .2, phat: .25, boi: .08, boiNghi: 6, huyNe: .25, luot: .5, phaDo: .7, giuThe: .1, gong: .12, pha: .5, gat: .15 },
      kho: { phanXa: .18, ep: .9, do: .45, dap: .7, ne: .15, xanh: { do: .2, ne: .1 }, vang: .8, nghi: [.05, .15], chieu: .28, phat: .4, boi: .12, boiNghi: 4.5, huyNe: .6, luot: .65, phaDo: .9, giuThe: .2, gong: .18, pha: .75, gat: .3 },
      ratkho: { phanXa: .12, ep: 1, do: .45, dap: .7, ne: .15, xanh: { do: .25, ne: .25 }, vang: .8, nghi: [.05, .12], chieu: .4, phat: .7, boi: .2, boiNghi: 5, huyNe: 1, luot: .8, phaDo: 1, giuThe: .5, gong: .2, pha: 1, gat: .45 }
    },
    phaDo: { xanh: { do: .6, ne: .4 }, phanXa: .12, phat: 1, giuThe: 1 },
    may: { cho: 2.6, luon: .41, thu: 33, rut: 50, sapCan: 25, doi: 1, som: .05, biDo: 2, quenDo: .35, thayDo: .5, nhanDo: 1.2 },               // máy: đứng chờ lượt cách mấy mét · lượn nhanh cỡ nào · Thế dưới ngần này thì lùi hẳn / lướt ra · đổi mục tiêu xét lại mỗi giây
    // chiêu chọn được (3 ô Q E R). vo: chiêu võ theo binh khí (số ở don / donVk) · còn lại là công pháp (the_gioi/25a), đứng tại chỗ
    // hieu: chay [máu mỗi giây, giây] · te: tê liệt (giây) · lam: chậm (giây) · day: hất lùi (m)
    ky: {
      luot: { vo: 'c1' }, xoay: { vo: 'c2' }, bo: { vo: 'c3' }, khi: { vo: 'c4' }, lien: { vo: 'c5' }, loc: { vo: 'c6' },
      hoa: { ten: 'Hỏa Diễm Chưởng', anim: 'cp_chuong_mot', nl: 30, mau: 26, hoi: 9, tam: 4, cung: 60, dung: 1, to: 0xff7a22, hieu: { chay: [5, 3] } },
      loi: { ten: 'Dẫn Lôi Chỉ', anim: 'cp_chi', nl: 35, mau: 30, hoi: 10, tam: 6.5, cung: 24, dung: 1, to: 0x9a6cff, hieu: { te: .9 } },
      bang: { ten: 'Hàn Sương Chưởng', anim: 'cp_chuong_mot', nl: 25, mau: 24, hoi: 10, tam: 3.4, cung: 110, dung: 1, to: 0x7fd8ff, hieu: { lam: 3 } },
      phong: { ten: 'Phong Nhận Chưởng', anim: 'cp_an', nl: 35, mau: 24, hoi: 11, tam: 2.8, cung: 360, dung: 1, to: 0x66cc99, day: 1.6, hieu: { chay: [3, 3] } }
    },
    // nội tại (tâm pháp, chi_so_bi_dong trong du_lieu/ky_nang_pho_bien.json). noi_cong tính vào hồi chiêu, ne_tranh vào hồi né (tạm)
    nt: {
      khong: { ten: 'không', cs: {} },
      xich: { ten: 'Xích Dương (công)', cs: { tan_cong: .3, noi_cong: .1 } },
      thiet: { ten: 'Thiết Bố Sam (thủ)', cs: { phong_ngu: .5, khi_huyet: .15, noi_cong: .1 } },
      duong: { ten: 'Dưỡng Sinh (máu)', cs: { khi_huyet: .45, noi_cong: .35 } },
      dubo: { ten: 'Du Bộ (nhanh)', cs: { toc_do: .3, ne_tranh: .2 } },
      tukhi: { ten: 'Tụ Khí (hồi chiêu)', cs: { noi_cong: .45 } }
    },
    donVk: { quyen: { c1: { ra: .34, thu: .22 }, c2: { ra: .4, thu: .22 }, c3: { ra: .52, thu: .25 }, c5: { chuoi: ['gd_dam_truoc', 'gd_dam_sau', 'gd_moc_ngang', 'gd_moc_len', 'gd_song_chuong'], nhieu: 0, mau: 9, theHe: .3, ra: .28 }, c6: { chuoi: ['gd_xoay_lung', 'gd_da_thang', 'gd_nhay_bo'], nhieu: 0, mau: 16, ra: .4 } },
      gay: { c5: { chuoi: ['gay_quet_giua', 'gay_diem_cao', 'gay_thuc', 'gay_bo'], nhieu: 0, mau: 11, theHe: .3, ra: .3 }, c6: { nhieu: 0, mau: 40, theHe: 1 } },
      kiem: { nhanh: { tam: 2.5, mau: 11 }, nang: { tam: 3, mau: 16 }, c2: { cung: 360, tam: 2.7, mau: 30 }, c3: { tam: 2.6, cung: 150, mau: 45, lao: 1, vang: 1 } } },
    vat: [{ ten: 'Kim sang dược', mau: 60, so: 2 }, { ten: 'Hồi khí tán', nl: 50, so: 2 }], dungVat: .6,
    bo: {
      quyen: { nhanh: ['gd_dam_truoc', 'gd_dam_sau', 'gd_moc_ngang', 'gd_dam_thap', 'gd_moc_len', 'gd_cho_ngang'], nang: ['gd_cho_len', 'gd_goi', 'gd_da_thang', 'gd_xoay_lung', 'gd_bo', 'gd_song_chuong'], gong: { nhanh: 'gd_cho_ngang', nang: 'gd_chuong' }, c1: ['gd_luot_dam', 'Lướt đấm'], c2: ['gd_da_thang', 'Đạp phá thế'], c3: ['gd_bo', 'Bổ sơn'], c4: ['gd_song_chuong', 'Phách không chưởng'], c5: ['gd_dam_truoc', 'Liên hoàn quyền'], c6: ['gd_xoay_lung', 'Toàn phong cước'] },
      kiem: { nhanh: ['kd_quet_giua', 'kd_quet_cao', 'kd_quet_thap', 'kd_cheo_xuong', 'kd_hat', 'kd_bo'], nang: ['kd_gat', 'kd_dam_giua', 'kd_dam_cao', 'kd_dam_thap', 'kd_thuc_chuoi', 'kd_dam_giua'], gong: { nhanh: 'kd_quet_giua', nang: 'kd_dam_giua' }, c1: ['kd_luot_chem', 'Lướt chém'], c2: ['kd_xoay', 'Xoay người chém'], c3: ['kd_nhay_bo', 'Nhảy bổ'], c4: ['kk_nhe', 'Bổ kiếm khí'], c5: ['cuu_cung', 'Cửu Cung kiếm'], c6: ['thanh_phong', 'Thanh Phong kiếm'] },
      gay: { nhanh: ['gay_quet_giua', 'gay_quet_cao', 'gay_quet_thap', 'gay_diem_cao', 'gay_quet_giua', 'gay_thuc'], nang: ['gay_diem_cao', 'gay_thuc', 'gay_bo', 'gay_quet_cao', 'gay_diem', 'gay_bo'], gong: { nhanh: 'gay_quet_giua', nang: 'gay_diem' }, c1: ['gay_luot', 'Lướt côn'], c2: ['gay_xoay', 'Múa côn'], c3: ['gay_bo', 'Bổ côn'], c4: ['gay_diem', 'Côn phong'], c5: ['gay_quet_giua', 'Liên hoàn côn'], c6: ['gay_xoay', 'Toàn phong côn'] }
    }
  };
  // nhận ra đối thủ cứ lùi đỡ thì mức nào cũng đánh chặt hơn ở đúng mấy chỗ này
  for (const k in CF.cap) CF.cap[k].phaDoL = { ...CF.cap[k], ...CF.phaDo };
  const DT = 1 / 60, PB = 1, QUAT = Math.PI / 180;

  // ---------- mốc động tác: { tên: { c: [giây chạm], d: dài, g: giữ, l: lặp, v: có vũ khí riêng } }
  let MOC = {};
  const datMoc = b => { MOC = b; };
  function rutMoc(DONG, chamCua, dai_dong) {                               // rút từ kho động tác của trang xương
    const r = {}, tron = v => Math.round(v * 1e4) / 1e4;
    for (const k of Object.keys(DONG)) {
      if (k.includes('__') || DONG[k].the) continue;
      const M = DONG[k], o = { d: tron(dai_dong(k)) };
      if (k === 'do_') o.c = [tron([].concat(M.cham)[0])]; else try { o.c = chamCua(k).map(tron); } catch (e) { /* động tác không phải đòn */ }
      if (M.giu) o.g = 1; if (M.lap) o.l = 1; if (M.vk) o.v = 1; r[k] = o;
    }
    return r;
  }
  const moc = ten => { const i = ten.lastIndexOf('__'); return MOC[i < 0 ? ten : ten.slice(0, i)]; };
  const theThu = vk => vk === 'kiem' ? 'thu' : 'thu_' + vk;
  // động tác dựng cho kiếm thì đổi thân sang binh khí khác: «tên__binh khí» (doi_tay.js dựng hình, luật chỉ cần tên)
  const tenDong = (ten, thu) => ten === 'thu' ? thu : MOC[ten].v || thu === 'thu' ? ten : ten + '__' + thu.slice(4);
  const coVk = vk => !!CF.bo[vk] && (vk === 'kiem' || !!MOC[theThu(vk)]);

  // ---------- việc vặt
  const rd = T => { T.r = (T.r + 0x6D2B79F5) | 0; let t = Math.imul(T.r ^ (T.r >>> 15), 1 | T.r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const tron = (T, ds) => { const a = ds.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rd(T) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cd = (x, z) => Math.sqrt(x * x + z * z);
  const dai = (a, b) => cd(b.x - a.x, b.z - a.z);
  const huong = (a, b) => { const l = dai(a, b) || 1; return [(b.x - a.x) / l, (b.z - a.z) / l]; };
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const song = p => !p.het, ke_ = (a, b) => a.phe !== b.phe;
  const bao = (T, k, o) => { if (T.sk) T.sk.push({ k, ...o }); };          // báo cho phần vẽ; Node không nghe thì bỏ
  const chu = (T, p, m, so) => bao(T, 'chu', { i: p.i, m, so });
  const ranh = (T, p) => !T.xong && song(p) && !p.don && p.khoa <= 0 && T.gio >= p.ke;
  const ganNhat = (T, p, loc) => { let r = null, d = 1e9; for (const o of T.P) if (ke_(p, o) && song(o) && (!loc || loc(o))) { const l = dai(p, o); if (l < d) { d = l; r = o; } } return r; };
  const mucCua = (T, p) => { const o = T.P[p.muc]; return o && song(o) && ke_(p, o) ? o : null; };
  const tiSo = (a, b) => kep(a.toc / b.toc, CF.tocKep[0], CF.tocKep[1]);    // a nhanh hơn b bao nhiêu
  const tocR = (T, p) => { const o = T.P[p.muc]; return o ? tiSo(p, o) : 1; };
  const quay = (p, u) => { p.aim = u; if (Math.abs(u[0]) > .15) p.mat = u[0] > 0 ? 1 : -1; };
  const trongCung = (a, b, r, cung) => { const d = dai(a, b); if (d > r) return false; const u = huong(a, b); return d < .5 || u[0] * a.aim[0] + u[1] * a.aim[1] >= Math.cos(cung * QUAT / 2); };
  // kình khí bay thẳng: trúng theo bề ngang của lưỡi trăng (±0,9 m), không theo góc quét
  const trongKinh = (a, b, C) => { const x = b.x - a.x, z = b.z - a.z, toi = x * a.aim[0] + z * a.aim[1]; return toi > -.3 && toi <= C.tam && Math.abs(x * a.aim[1] - z * a.aim[0]) <= .9; };
  const chan = (b, a) => { const v = huong(b, a); return b.aim[0] * v[0] + b.aim[1] * v[1] > -.17; };       // b quay về phía a (±100°)
  function dat(p, ten) { p.ten = tenDong(ten, p.thu); p.t = 0; p.tgNoi = 0; p.soDat++; }

  // ---------- dựng trận. dauThu: [{ phe, x, z, vk, nt, cs, luc, mau (phần còn 0..1), chieu: [3] | 'phap' (có công pháp), dk: 'may' | 'tay', cap }] — thiếu gì lấy mặc định
  function taoTran(o) {
    const T = { pb: PB, hat: o.hat | 0, r: o.hat | 0, n: 0, gio: 0, bk: o.bk || 13.8, dungHinh: 0, soDon: 0, xong: null, P: [], sk: null };
    const ds = o.dauThu, phe = [...new Set(ds.map(d => d.phe))];
    ds.forEach((d, i) => {
      const k = phe.indexOf(d.phe), nhom = ds.filter(e => e.phe === d.phe), j = nhom.indexOf(d) - (nhom.length - 1) / 2, g = Math.PI * 2 * k / phe.length;
      T.P.push(taoNguoi(T, i, d, d.x ?? Math.cos(g) * -2 - Math.sin(g) * j * 1.6, d.z ?? Math.sin(g) * -2 + Math.cos(g) * j * 1.6));
    });
    for (const p of T.P) {                                                 // lúc đầu nhắm người gần nhất; cách đều thì gieo, không ưu tiên người đứng trước trong danh sách
      let m = null, d = 1e9; for (const o of T.P) if (ke_(p, o)) { const l = dai(p, o) + .3 * rd(T); if (l < d) { d = l; m = o; } }
      if (m) { p.muc = m.i; quay(p, huong(p, m)); }
    }
    return T;
  }
  function taoNguoi(T, i, d, x, z) {
    const vk = coVk(d.vk) ? d.vk : 'quyen', c = (CF.nt[d.nt] || CF.nt.khong).cs, cs = d.cs || 1;
    const p = {
      i, phe: d.phe, dk: d.dk || 'may', cap: CF.cap[d.cap] ? d.cap : 'thuong', x, z, vk, thu: theThu(vk), mat: 1, aim: [1, 0], muc: -1,
      ten: '', t: 0, tgNoi: 1, soDat: 0,
      cs, luc: d.luc || 1, cong: (1 + (c.tan_cong || 0)) * cs, chiu: (1 + (c.phong_ngu || 0)) * cs, toc: cs * (1 + (c.toc_do || 0)),
      hoiC: 1 + (c.noi_cong || 0), hoiN: 1 + (c.ne_tranh || 0), mauMax: Math.round(CF.mau * (1 + (c.khi_huyet || 0)) * cs), mau: 0, the: CF.the, nl: CF.nl,
      hoiSau: 0, giap: 0, hoi: { c1: 0, c2: 0, c3: 0 }, vat: CF.vat.map(v => v.so), chieu: Array.isArray(d.chieu) ? d.chieu.slice(0, 3) : chieuNgau(T, d.chieu === 'phap'),
      don: null, gong: null, cho: null, nho: null, noi: false, tra: false, che: false, luotHoi: 0, luotDen: 0, choangThe: 0, thuSau: 0, danhToi: 0, gatTu: -9, gatHoi: 0, nghiTrang: 0,
      choang: 0, neHoi: 0, chay: null, lam: 0, chuoi: 0, hetChuoi: 0, do_: false, doTu: -9, neTu: -9, khoa: 0, ke: 0, dung: 0, mv: [0, 0], luot: null, het: false, chop: 0,
      nhap: { h: [0, 0], ngam: null }, nut: { nhanh: 0, nang: 0, luc: -9 },
      ai: { nghi: .2 + rd(T) * .4, ben: rd(T) < .5 ? -1 : 1, doi: 0, biDo: 0 }
    };
    p.mau = Math.max(1, Math.round(p.mauMax * (d.mau ?? 1))); dat(p, 'thu'); p.tgNoi = 1; return p;
  }
  // ba chiêu ngẫu nhiên theo hạt trận: võ, hoặc lướt + hai công pháp
  const VO = Object.keys(CF.ky).filter(k => CF.ky[k].vo), PHAP = Object.keys(CF.ky).filter(k => !CF.ky[k].vo);
  const chieuNgau = (T, phap) => phap ? ['luot', ...tron(T, PHAP).slice(0, 2)] : tron(T, VO).slice(0, 3);

  // ---------- hành động
  const conNhat = n => !!((n.dem && n.dem.length) || (n.tiep && n.tiep.length));   // chiêu còn nhát sau
  // chạm đòn đủ lâu thì được cắt phần thu để nối tiếp
  const catDuoc = (T, p) => !!p.don && !conNhat(p.don) && p.don.da && !p.don.cuoiChuoi && T.gio - p.don.luc >= CF.noiSom;
  const batDauDuoc = (T, p) => !T.xong && song(p) && p.khoa <= 0 && T.gio >= p.ke && T.gio >= p.nghiTrang && !p.gong && (!p.don || catDuoc(T, p));
  const anhGong = (p, ben) => CF.bo[p.vk].gong[ben];
  function batGong(T, p, ben, du) { p.don = null; p.do_ = false; p.gong = { ben, tu: T.gio, du: du || CF.gong.day }; dat(p, anhGong(p, ben)); }
  function thaGong(T, p, aim) {                                            // thả nút: đủ lâu thì ra đòn gồng, chưa đủ thì đòn thường
    const G = p.gong; if (!G) return; p.gong = null;
    const lau = T.gio - G.tu; ra(T, p, lau >= CF.gong.day ? 'gong' : G.ben, aim, G.ben, lau);
  }
  const cauDon = (p, loai) => ({ ...CF.don[loai], ...((CF.donVk[p.vk] || {})[loai]) });
  const ky = (p, o) => { const K = CF.ky[p.chieu[+o[1] - 1]]; return K.vo ? { C: cauDon(p, K.vo), anim: CF.bo[p.vk][K.vo][0], ten: CF.bo[p.vk][K.vo][1] } : { C: K, anim: K.anim, ten: K.ten }; };
  // loai: nhanh (ngang) · nang (bổ / đâm) · gong · c1..c3 · da: thời gian đã giữ nút (trừ vào phần vung)
  function ra(T, p, loai, aim, ben, da = 0) {
    const chieu = loai[0] === 'c', gong = loai === 'gong', gio = T.gio;
    const uuTien = chieu && p.don;                                         // chiêu được ưu tiên: ngắt đòn thường, bồi ngay cả khi hết chuỗi
    if (T.xong || !song(p) || p.khoa > 0 || gio < p.ke || (p.don && !uuTien && !catDuoc(T, p))) return false;
    if (!chieu && gio < p.nghiTrang) return false;
    const Y = chieu ? ky(p, loai) : null, C = Y ? Y.C : cauDon(p, gong ? ben : loai);
    const B = Y ? [Y.anim] : gong ? [anhGong(p, ben)] : CF.bo[p.vk][loai];
    if (C.hoi && (p.hoi[loai] > 0 || p.nl < C.nl)) return false;
    p.do_ = false; p.gong = null; p.noi = false; p.thuSau = 0;             // tự ra đòn / chiêu thì bỏ thế đỡ
    let ten = B[0];
    if (!chieu && !gong) { if (gio > p.hetChuoi) p.chuoi = 0; ten = B[p.chuoi % B.length]; p.chuoi++; }
    if (!MOC[ten]) return false;
    if (aim) quay(p, aim);
    const vang = gong || !!C.vang;
    if (C.hoi) { p.hoi[loai] = C.hoi / p.hoiC; p.nl -= C.nl; p.giap = vang ? 0 : p.mauMax * CF.giapChieu; }
    p.don = null; dat(p, ten);
    const mc = MOC[ten].c, cham = mc[0];
    const toi = Math.max(.08, (C.ra || CF.ra[loai]) / tocR(T, p) * (p.lam > 0 ? 1.3 : 1) - (chieu || gong ? 0 : da));
    const thu = gong ? CF.gong.tre : C.thu || (chieu ? CF.thuDon : CF.thuThuong);
    p.don = { so: ++T.soDon, bd: gio, loai, tu: chieu, gong, vang, C: { ...C }, cham, da: false, toc: cham / toi, luc: gio + toi, het: gio + toi + thu };
    if (C.nhieu && mc.length > 1) p.don.dem = mc.slice(1).map((t, i) => (t - mc[i]) / p.don.toc);
    if (C.chuoi) p.don.tiep = C.chuoi.slice(1).map(a => [a, .2]);
    if (p.don.dem) p.don.het += p.don.dem.reduce((a, b) => a + b, 0);
    if (p.don.tiep) p.don.het += p.don.tiep.length * .26;
    if (gong) { p.don.cuoiChuoi = true; p.don.het += CF.hetChuoi; p.nghiTrang = p.don.luc + CF.nghiChuoi; p.chuoi = 0; }
    p.hetChuoi = p.don.het + .35;
    p.danhToi = chieu ? 0 : p.don.het + CF.giao.conDanh;                   // tới lúc này vẫn tính là đang tấn công
    if (chieu) bao(T, 'chieu', { i: p.i, ten: Y.ten, vang, lao: !!C.lao });
    let xa = CF.buocDanh;                                                  // mỗi đòn nhích tới một bước
    if (chieu && C.lao) {                                                  // chiêu lướt / nhảy: tụ lực tại chỗ rồi mới phóng tới (tới nơi là chém)
      const g = Math.min(toi, CF.luotGiay), tu = CF.chieuLao.gong;
      p.don.luc += tu; p.don.het += tu; p.don.gongLao = p.don.luc - g; p.luot = { cho: g };
      return true;
    }
    if (C.dung || T.P.some(o => ke_(p, o) && song(o) && trongCung(p, o, 1.1, C.cung))) xa = 0;
    const g = .12;
    if (gio >= p.luotDen) p.luot = xa > 0 ? { x: p.aim[0] * xa / g, z: p.aim[1] * xa / g, con: g } : null;   // đang lướt thì đánh theo đà
    return true;
  }
  // gạt (parry, đang tắt ở CF.gat.bat): bấm đúng lúc đòn sắp chạm. Trúng thì không mất gì, người đánh khựng và mất Thế; hụt thì đứng trơ một nhịp
  function gat(T, p) {
    if (!CF.gat.bat || T.xong || !song(p) || p.khoa > 0 || T.gio < p.ke || T.gio < p.gatHoi) return false;
    p.don = null; p.danhToi = 0; p.luot = null; p.cho = null; p.nho = null; p.gong = null; p.do_ = false; p.gatTu = T.gio; p.gatHoi = T.gio + CF.gat.hoi; p.khoa = CF.gat.hut; p.dung = T.gio + CF.gat.hut;
    dat(p, p.vk === 'kiem' ? 'kd_gat' : 'do_'); return true;
  }
  function ne(T, p) {
    if (T.xong || !song(p) || p.khoa > 0 || T.gio < p.ke || T.gio < p.neHoi) return false;
    if (p.don) { if (p.nl < CF.neTon) return false; p.nl -= CF.neTon; }    // né giữa lúc đang đánh: tốn nội lực
    p.don = null; p.gong = null; p.danhToi = 0; p.thuSau = 0; p.neTu = T.gio; p.neHoi = T.gio + CF.neHoi / p.hoiN / tocR(T, p); p.do_ = false; p.khoa = CF.neKhoa; dat(p, 'ne');
    const l = cd(...p.mv), h = l > .1 ? [p.mv[0] / l, p.mv[1] / l] : [-p.aim[0], -p.aim[1]];    // không bấm hướng: bật lui
    p.luot = { x: h[0] * CF.neXa / CF.neGiay, z: h[1] * CF.neXa / CF.neGiay, con: CF.neGiay };
    return true;
  }
  function luot(T, p, h) {                                                 // lướt nhanh, không né được đòn
    if (T.xong || !song(p) || p.khoa > 0 || T.gio < p.ke || T.gio < p.luotHoi || (p.don && !p.don.da) || p.gong) return false;
    const l = cd(...h); if (l < .1) return false;
    const L = CF.luot; p.don = null; p.noi = false; p.do_ = false; p.danhToi = 0; p.thuSau = 0;
    p.luotHoi = T.gio + L.hoi; p.luotDen = T.gio + L.giay; dat(p, 'ne');
    p.luot = { x: h[0] / l * L.xa / L.giay, z: h[1] / l * L.xa / L.giay, con: L.giay };
    return true;
  }
  function datDo(T, p, co) {
    if (co && T.gio >= p.ke && catDuoc(T, p)) p.don = null;
    if (co && !p.do_ && !p.gong && ranh(T, p)) { p.do_ = true; p.doTu = T.gio; dat(p, 'do_'); }
    else if (!co && p.do_) { p.do_ = false; dat(p, 'thu'); }
  }
  function dungVat(T, p, k) {
    const o = CF.vat[k]; if (!o || !ranh(T, p) || p.do_ || p.vat[k] <= 0) return false;
    p.vat[k]--; p.khoa = CF.dungVat;                                       // đang dùng: không đánh, không đỡ được
    if (o.mau) { p.mau = Math.min(p.mauMax, p.mau + o.mau); chu(T, p, 'hoiMau', o.mau); }
    if (o.nl) { p.nl = Math.min(CF.nl, p.nl + o.nl); chu(T, p, 'hoiNl', o.nl); }
    return true;
  }
  function loai_(T, p) {                                                   // ra khỏi trận: nằm xuống. Trận xong khi chỉ còn một phe đứng (hoặc không còn ai: phe null)
    p.het = true; p.don = null; p.gong = null; p.do_ = false; p.luot = null; dat(p, 'nga');
    const con = new Set(T.P.filter(song).map(o => o.phe));
    if (con.size <= 1) T.xong = { phe: con.size ? [...con][0] : null, luc: T.gio };
  }
  const day = (p, u, m) => { p.luot = { x: u[0] * m / .1, z: u[1] * m / .1, con: .1 }; };
  // khựng: chưa làm gì được; `hinh` = đứng hình luôn (cảm giác chạm đòn)
  function khung(T, p, giay, hinh) { p.ke = Math.max(p.ke, T.gio + giay); p.che = true; if (hinh) p.dung = Math.max(p.dung, T.gio + giay); }
  // đánh bật: mất đòn, lùi lại, một lúc không ra đòn được
  function bat(p, giay) { p.don = null; p.gong = null; p.do_ = false; p.noi = false; p.che = false; p.ke = p.dung = 0; dat(p, 'trung'); p.khoa = Math.max(p.khoa, giay); day(p, [-p.aim[0], -p.aim[1]], CF.day * 1.4); }
  const satThuong = (a, b, C) => Math.max(1, Math.round(C.mau * (C.nl ? CF.kyHe : 1) * a.luc * a.cong / b.chiu));   // C.nl: là chiêu
  function tru(T, p, mau, m) { p.mau -= mau; chu(T, p, m || 'mat', mau); if (p.mau <= 0) { p.mau = 0; loai_(T, p); } }
  const botThe = (T, b, a, luong) => { if (b.choangThe) return; b.the = Math.max(0, b.the - luong * a.cs / b.cs); b.hoiSau = T.gio + CF.giao.ngungHoi; };
  const khongNgat = p => CF.giao.vangKhongNgat && p.don && p.don.vang && (!p.don.da || conNhat(p.don));   // đòn vàng: chỉ tự mình huỷ được
  function batNhau(T, a, b, xa = CF.giao.lui, khung_ = CF.giao.luiKhung) {  // hai đòn cùng loại đụng nhau: huỷ cả hai, cùng bật lùi, không ai mất gì
    const u = huong(b, a); bao(T, 'rung', { v: 1 }); T.dungHinh = .1; bao(T, 'tia', { a: a.i, b: b.i }); chu(T, a, 'batNhau');
    for (const [p, h] of [[a, u], [b, [-u[0], -u[1]]]]) {
      p.don = null; p.gong = null; p.noi = false; p.tra = false; p.do_ = false; p.danhToi = 0; p.chop = .14; p.dung = 0; dat(p, 'trung');
      p.khoa = Math.max(p.khoa, khung_); p.ke = T.gio + khung_; p.che = true; day(p, h, xa);
    }
  }
  function canThe(T, b) { if (song(b) && !b.choangThe && b.the <= 0 && !khongNgat(b)) { bat(b, CF.giao.khung); b.the = 0; b.choangThe = T.gio + CF.giao.khung; b.danhToi = 0; chu(T, b, 'loangChoang'); } }
  const daEp = (T, a) => { if (a.dk === 'may') a.noi = rd(T) < CF.cap[a.cap].ep; };       // máy: đòn vừa chạm thì có đánh dồn tiếp không

  // hai đòn gặp nhau: hai bên bám nhau, cùng bào Thế; ai cạn trước thì loạng choạng
  function giaoThu(T, a, b) {
    const A = a.don, B = b.don || { C: cauDon(b, 'nhanh'), da: true }, ben = [[b, a, A], [a, b, B]].map(([nhan, danh, d]) => [nhan, danh, Math.max(1, Math.round(satThuong(danh, nhan, d.C) * (d.tu ? CF.doChieu : CF.giao.mau))), d.tu ? CF.giao.theChieu : CF.giao.theGiao]);
    if (!B.da) { B.da = true; B.luc = T.gio; } bao(T, 'rung', { v: 1 }); T.dungHinh = .09; chu(T, a, 'giaoThu'); bao(T, 'tia', { a: a.i, b: b.i });
    const het = A.cuoiChuoi || B.cuoiChuoi;
    for (const [p, danh, mau, the] of ben) { botThe(T, p, danh, the); p.chop = .1; tru(T, p, mau); }
    for (const [p, o] of ben) if (song(p)) {
      if (p.the <= 0) canThe(T, p);
      else { khung(T, p, CF.khung.giao, true); if (p.dk === 'may') p.noi = rd(T) < .9; if (het) day(p, huong(o, p), CF.day); }     // hết chuỗi mà chưa ai thua: tách ra lấy nhịp
    }
  }

  // đến lúc chạm: mọi địch trong tầm và góc quét đều chịu; mỗi người tự né / gồng chịu / giao thủ / đỡ / trúng
  function giai(T, a) {
    const gio = T.gio, d0 = a.don, C = d0.C, chieu = !!d0.tu, vang = d0.vang, trang = !chieu && !vang; let biChan = false;
    // quét từ người gần nhất: đòn thường bị đỡ hoặc giao thủ thì dừng ở đó, không trúng người phía sau (chiêu và gồng vẫn quét tiếp)
    for (const b of T.P.slice().sort((x, y) => dai(a, x) - dai(a, y))) {
      if (a.don !== d0) break;                                             // vừa bị đánh bật thì đòn dừng
      if (!ke_(a, b) || !song(b) || !(C.khi ? trongKinh(a, b, C) : trongCung(a, b, C.tam, C.cung))) continue;
      const tre = gio - b.neTu, ve = huong(b, a), lui = [-ve[0], -ve[1]], m = b.don;
      if (tre >= CF.neMien[0] && tre <= CF.neMien[1]) { chu(T, b, 'ne'); continue; }
      if (chieu && !vang && gio - b.gatTu <= CF.gat.cua && chan(b, a)) {   // gạt chỉ ăn đòn xanh: gặp đòn trắng hay vàng thì ăn trọn
        chu(T, b, 'gat'); bao(T, 'tia', { a: a.i, b: b.i }); bao(T, 'rung', { v: 1 }); T.dungHinh = .12; b.khoa = 0; b.dung = 0; b.gatTu = -9; b.gatHoi = gio + .35;
        if (dai(a, b) <= CF.gat.tam) {                                     // người đánh bật tay: khựng, mất Thế, đang khựng thì được che
          botThe(T, a, b, CF.gat.the); a.don = null; a.gong = null; a.noi = false; a.tra = false; dat(a, 'trung'); a.khoa = CF.gat.khung; a.ke = gio + CF.gat.khung; a.che = true;
          day(a, ve, CF.gat.day); canThe(T, a);
        }
        continue;
      }
      T.dungHinh = CF.dungHinh;
      const mau = Math.max(1, Math.round(satThuong(a, b, C) * (d0.gong ? CF.gong.he : 1)));
      const theMat = chieu ? CF.giao.theChieu * (C.theHe || 1) : CF.giao.the * (d0.gong ? 1.5 : 1);
      const lot = Math.max(1, Math.round(mau * (chieu ? CF.doChieu : CF.doThuong)));
      if (!chieu && !vang && (b.gong || (m && m.gong && !m.da))) {         // đang gồng: chịu đòn trắng như đỡ, không khựng
        botThe(T, b, a, theMat * CF.doThe); b.chop = .1; khung(T, a, CF.khung.trung, true); tru(T, b, lot, 'gongChiu'); canThe(T, b); daEp(T, a); continue;
      }
      if (m && !m.da && !!m.tu === chieu && !!m.vang === vang && !(vang && CF.giao.vangKhongNgat) && m.luc - gio <= CF.giao.cua && trongCung(b, a, m.C.tam, m.C.cung)) {
        if (chieu && !vang && CF.giao.luiChieu) { batNhau(T, a, b); break; }
        if (trang && CF.giao.luiTrang) { batNhau(T, a, b, CF.giao.luiTrang, CF.giao.luiTrangKhung); break; }
        giaoThu(T, a, b); if (trang) break; continue;
      }
      if (trang && !d0.gong && gio < b.danhToi && b.khoa <= 0 && !(m && m.tu) && chan(b, a)) {
        if (CF.giao.luiTrang) batNhau(T, a, b, CF.giao.luiTrang, CF.giao.luiTrangKhung); else giaoThu(T, a, b);
        break;
      }
      if (gio < b.ke && b.che) {                                           // vừa đỡ / giao thủ / ăn nhát kết: chỉ tính như giao thủ
        b.chop = .1; botThe(T, b, a, trang && !d0.gong ? CF.giao.theGiao : theMat); khung(T, a, CF.khung.trung, true); tru(T, b, trang ? Math.max(1, Math.round(mau * CF.giao.mau)) : lot); canThe(T, b); daEp(T, a); if (trang) break; continue;
      }
      // đỡ: đang giơ thế đỡ và quay về phía người đánh, hoặc vừa hết choáng (mọi hướng). Đòn vàng không đỡ được
      const dangDo = !m && !b.gong && b.khoa <= 0 && (gio < b.thuSau || (b.do_ && chan(b, a)));
      if (d0.gong && dangDo) {                                             // gồng đánh vào đỡ: phá thế đỡ, máu chỉ lọt như đỡ
        botThe(T, b, a, theMat); tru(T, b, lot, 'phaDo'); bao(T, 'tia', { a: a.i, b: b.i }); b.chop = .1;
        b.do_ = false; if (song(b)) dat(b, 'trung'); day(b, lui, CF.gong.day2); khung(T, a, CF.khung.trung, true); khung(T, b, CF.gong.khungDo, true); canThe(T, b); daEp(T, a);
        b.ai.nha = 0; b.ai.nghi = 0; continue;
      }
      if (!vang && dangDo) {
        botThe(T, b, a, theMat * CF.doThe); tru(T, b, lot, 'do'); bao(T, 'tia', { a: a.i, b: b.i });
        if (chieu) { khung(T, a, CF.khung.trung, true); day(b, lui, CF.day * (C.nhieu || C.chuoi ? .25 : 1.2)); }       // đỡ chiêu: không khựng, giá trả bằng Thế
        else { day(b, lui, CF.day * .6); khung(T, a, CF.khung.doDanh, true); khung(T, b, CF.khung.doThu, true); biChan = true; }
        canThe(T, b); daEp(T, a);
        b.ai.nha = Math.max(b.ke, gio + .2) + .08; b.ai.nghi = 0; a.ai.biDo = Math.min(4, a.ai.biDo + 1); bao(T, 'biDo', { a: a.i, b: b.i });
        if (trang) break;
        continue;
      }
      if (m && m.tu && !m.vang && !m.da) {                                 // đang vận chiêu xanh: giáp đỡ thay
        b.giap -= mau;
        if (b.giap > 0) { b.chop = .1; tru(T, b, Math.max(1, Math.round(mau * CF.doThuong)), 'giap'); daEp(T, a); continue; }
        chu(T, b, 'voGiap');                                               // hết giáp: ăn đủ và bị ngắt
      }
      b.chop = .14; bao(T, 'rung', { v: .5 });
      botThe(T, b, a, theMat);
      tru(T, b, mau); bao(T, 'trung', { a: a.i, b: b.i, don: d0 }); khung(T, a, CF.khung.trung, true); daEp(T, a); a.ai.biDo = Math.max(0, a.ai.biDo - CF.may.quenDo);
      if (!song(b)) continue;
      const H = C.hieu || {};
      if (H.chay) b.chay = { dps: H.chay[0] * a.luc * a.cong / b.chiu, con: H.chay[1] };
      if (H.lam) b.lam = H.lam;
      // đòn thường: mất máu và Thế nhưng KHÔNG khựng — đánh trả ngay thì hai bên vào giao thủ. Gồng và chiêu mới làm khựng
      if (khongNgat(b)) { T.dungHinh = CF.khung.hinh; continue; }          // đang ra đòn vàng: ăn đủ nhưng không bị cắt, không khựng, không lùi
      const ket = d0.cuoiChuoi && !d0.gong && !chieu, lau = d0.gong ? CF.gong.khung : chieu ? (conNhat(d0) ? .25 : CF.khung.anChieu) : 0;
      day(b, lui, d0.gong ? CF.gong.day2 : ket ? CF.day * 1.6 : C.day || CF.day * (chieu ? 2.5 : .5));
      b.don = null; b.gong = null; b.do_ = false; b.noi = false; b.danhToi = 0; dat(b, 'trung');     // đang vung dở thì bị cắt, nhưng bấm lại được ngay
      if (lau) { b.khoa = Math.max(b.khoa, lau); b.ke = gio + lau; b.che = false; b.dung = 0; if (chieu && !vang && !d0.gong && b.the > 0) b.thuSau = gio + lau + CF.giao.thuSauChieu; }   // ăn chiêu xanh: hết khựng tự đỡ một nhịp, địch không nối chiêu an toàn
      else { b.ke = gio + CF.khung.bi; b.che = false; b.dung = 0; if (b.dk === 'may') b.tra = rd(T) < CF.cap[b.cap].ep; }   // khựng rất ngắn cho ra cảm giác trúng đòn; bấm sớm thì được nhớ
      T.dungHinh = chieu ? (conNhat(d0) ? .03 : CF.khung.hinhChieu) : CF.khung.hinh;             // cả màn đứng một chớp (chiêu lâu hơn)
      if (chieu) bao(T, 'rung', { v: .9 });
      if (d0.gong) chu(T, b, 'nang');
      if (H.te) { b.khoa = Math.max(b.khoa, H.te); b.choang = gio + H.te; chu(T, b, 'te'); }
      canThe(T, b);                                                        // trúng thẳng làm cạn Thế cũng loạng choạng
    }
    if (biChan && a.don === d0 && song(a)) { a.don = null; a.danhToi = 0; }                     // đòn thường bị đỡ: bỏ phần thu đòn, thay bằng khựng
  }

  // ---------- người bấm (dk 'tay'): phím và chỗ ngắm ghi vào p.nhap / p.nut, luật đọc ở đầu mỗi bước
  const huongCon = (T, p) => {                                             // hướng ngắm: con trỏ, không có chuột thì địch gần nhất
    const t = p.nhap.ngam;
    if (t) { const l = cd(t[0] - p.x, t[1] - p.z); if (l > .2) return [(t[0] - p.x) / l, (t[1] - p.z) / l]; }
    const m = ganNhat(T, p); return m ? huong(p, m) : p.aim;
  };
  const ngam = (T, p, tam = 3) => {                                        // hỗ trợ ngắm: địch gần lệch dưới 40° thì quay đúng vào nó
    const u = huongCon(T, p), c = Math.cos(40 * QUAT);
    const m = ganNhat(T, p, o => { if (dai(p, o) > tam) return false; const v = huong(p, o); return v[0] * u[0] + v[1] * u[1] > c; });
    return m ? huong(p, m) : u;
  };
  const thu = (T, p, k) => k === 'gat' ? (quay(p, ngam(T, p)), gat(T, p)) : k === 'ne' ? (p.mv = p.nhap.h.slice(), ne(T, p)) : ra(T, p, k, ngam(T, p, k[0] === 'c' ? Math.max(3, ky(p, k).C.tam) : 3));
  const lenh = (T, p, k) => { p.nho = thu(T, p, k) ? null : { k, han: T.gio + CF.nho }; };      // bấm sớm: nhớ, làm ngay khi được
  function nhap(T, i, o) { const n = T.P[i].nhap; if (o.h) n.h = [o.h[0], o.h[1]]; if (o.ngam !== undefined) n.ngam = o.ngam && [o.ngam[0], o.ngam[1]]; }
  function bam(T, i, k, co) {                                              // k: nhanh nang ne gat c1..c3 v0 v1
    const p = T.P[i];
    if (k === 'nhanh' || k === 'nang') {                                   // nhấn: chờ đánh · giữ: gồng · nhả: ra đòn
      const kia = k === 'nhanh' ? 'nang' : 'nhanh', n = p.nut; n[k] = co ? 1 : 0;
      if (CF.gat.bat && co && n[kia] && T.gio - n.luc <= CF.gat.cungLuc) { p.cho = null; lenh(T, p, 'gat'); return; }   // hai chuột cùng lúc: gạt
      if (co) n.luc = T.gio;
      if (co) { if (!p.gong) p.cho = { ben: k, tu: T.gio, nha: 0, han: T.gio + CF.nho }; }
      else if (p.gong && p.gong.ben === k) thaGong(T, p, ngam(T, p));
      else if (p.cho && p.cho.ben === k) { p.cho.nha = Math.max(.001, T.gio - p.cho.tu); p.cho.han = T.gio + CF.nho; }
    } else if (co && k[0] === 'v') dungVat(T, p, +k[1]); else if (co) lenh(T, p, k);
  }
  function thaHet(T, i) { const p = T.P[i]; p.nut.nhanh = p.nut.nang = 0; p.nhap.h = [0, 0]; p.gong = p.cho = null; if (song(p)) dat(p, 'thu'); }   // mất nét trang: thả mọi nút
  function buocTay(T, p) {
    const gio = T.gio, o = mucCua(T, p), m = ganNhat(T, p); if (m && (!o || dai(p, m) < dai(p, o) - .5)) p.muc = m.i;
    p.mv = p.nhap.h.slice(); if (ranh(T, p)) quay(p, huongCon(T, p));
    const gan = p.gong ? null : ganNhat(T, p, e => dai(p, e) < 3.6 && ((e.don && !e.don.da) || e.gong)), l = cd(...p.mv), u = gan && huong(p, gan);
    const lui = !!gan && l > .1 && p.mv[0] * u[0] + p.mv[1] * u[1] < -.35 * l;
    if (lui && ranh(T, p)) quay(p, u);                                     // đang bị đánh mà lùi ra xa: quay về phía đòn, vào thế đỡ (lúc khác đi bình thường)
    datDo(T, p, lui || (gio < p.thuSau && !p.don));
    if (p.gong) quay(p, huongCon(T, p));
    const n = p.nho; if (n && (gio > n.han || thu(T, p, n.k))) p.nho = null;
    const c = p.cho;                                                       // nút đánh: còn giữ thì gồng, đã nhả thì đánh
    if (c) {
      if (batDauDuoc(T, p)) { p.cho = null; if (c.nha || !CF.gong.bat) ra(T, p, c.ben, ngam(T, p), c.ben, c.nha); else { batGong(T, p, c.ben); p.gong.tu = c.tu; } }
      else if (c.nha && gio > c.han) p.cho = null;
    }
  }

  // ---------- một bước cố định (LTR.DT giây)
  function buoc(T) {
    const dt = DT, P = T.P, N = P.length, lech = T.n++;
    if (T.dungHinh > 0) { T.dungHinh -= dt; return; }                      // cả trận đứng một chớp khi trúng đòn
    const gio = T.gio += dt, lan = []; for (let i = 0; i < N; i++) lan.push(P[(i + lech) % N]);   // đổi người đi trước mỗi bước: không ai được lợi vì đứng đầu danh sách
    if (!T.xong) {
      for (const p of P) p.mv = [0, 0];
      for (const p of lan) if (song(p)) { if (p.dk === 'tay') buocTay(T, p); else LTR.may(T, p); }
    }
    for (const p of lan) {
      const dungH = gio < p.dung;                                          // đứng hình: hoạt ảnh và phần thu đòn dừng lại
      if (dungH && p.don) { p.don.het += dt; if (!p.don.da) { p.don.luc += dt; if (p.don.gongLao) p.don.gongLao += dt; } }
      p.t += dungH ? 0 : dt * (p.don ? p.don.toc : 1); p.tgNoi += dt; p.khoa -= dt; p.chop -= dt;
      for (const k in p.hoi) p.hoi[k] -= dt;
      p.lam -= dt;
      if (p.het) continue;
      if (p.chay && !T.xong) { p.mau -= p.chay.dps * dt; if ((p.chay.con -= dt) <= 0) p.chay = null; if (p.mau <= 0) { p.mau = 0; p.chay = null; loai_(T, p); continue; } }
      if (p.choangThe) { if (gio >= p.choangThe) { p.choangThe = 0; p.the = CF.giao.sauKhung; p.thuSau = gio + CF.giao.thuSau; p.nho = null; p.cho = null; } } else if (gio >= p.hoiSau) p.the = Math.min(CF.the, p.the + CF.hoiThe * dt);
      p.nl = Math.min(CF.nl, p.nl + CF.hoiNl * dt);
      if (p.do_) p.t = Math.min(p.t, MOC.do_.c[0]);
      if (p.don && gio < p.don.gongLao) p.t = Math.min(p.t, moc(p.ten).c[0] * .35);     // giữ thế tụ
      if (p.gong) p.t = Math.min(p.t, moc(p.ten).c[0] * .45);              // giữ tư thế vung
      if (p.don) {
        const n = p.don;
        if (n.da && conNhat(n) && gio - n.luc >= .04) {                    // sang nhát kế của chiêu
          if (n.dem && n.dem.length) n.luc += n.dem.shift();
          else { const [a, giay] = n.tiep.shift(); dat(p, a); n.toc = moc(a).c[0] / giay; n.luc = gio + giay; }
          n.da = false;
        }
        if (!n.da && gio >= n.luc) { n.da = true; if (n.C.khi) bao(T, 'kinh', { x: p.x, z: p.z, ux: p.aim[0], uz: p.aim[1], tam: n.C.tam }); giai(T, p); }
        if (p.don === n && gio >= n.het) { p.don = null; p.hetChuoi = gio + .35; dat(p, 'thu'); }
      }
      if (p.het) continue;
      // đi
      const l = cd(...p.mv), di = !T.xong && !p.don && p.khoa <= 0 && gio >= p.ke && gio >= p.luotDen && l > .1, dangDi = p.ten === 'di' || p.ten.startsWith('di__');
      if (di) {
        const toc = CF.di * (p.do_ ? CF.diDo : 1) * (p.gong ? CF.gong.di : 1) * tocR(T, p) * (p.lam > 0 ? .5 : 1) * Math.min(1, l) / l * dt;
        p.x += p.mv[0] * toc; p.z += p.mv[1] * toc;
        if (p.dk === 'tay' && !p.do_ && !p.gong && !p.nhap.ngam) quay(p, [p.mv[0] / l, p.mv[1] / l]);
        if (!p.do_ && !p.gong) { if (!dangDi) dat(p, 'di'); if (p.mv[0] * p.mat < -.3 * l) p.t = Math.max(0, p.t - 2 * dt) || moc(p.ten).d - dt; }    // lùi: chạy ngược bước
      } else if (dangDi) dat(p, 'thu');
      else if (l > .1 && p.don && p.don.loai === 'nhanh') { const toc = CF.di * CF.diDanh / Math.max(1, l) * dt; p.x += p.mv[0] * toc; p.z += p.mv[1] * toc; }
    }
    for (const p of lan) {
      if (p.luot && p.luot.cho !== undefined) {                            // hết tụ: chốt hướng rồi phóng
        if (!p.don) p.luot = null;
        else if (gio >= p.don.gongLao) {
          const o = mucCua(T, p); quay(p, p.dk === 'tay' ? ngam(T, p) : o ? huong(p, o) : p.aim);
          const m = ganNhat(T, p, e => trongCung(p, e, CF.luotXa + 1, 60));
          const xa = m ? kep(dai(p, m) - 1, 0, CF.luotXa) : CF.luotXa, g = p.luot.cho;
          p.luot = { x: p.aim[0] * xa / g, z: p.aim[1] * xa / g, con: g };
        }
      }
      if (p.luot && p.luot.cho === undefined) { const u = Math.min(dt, p.luot.con); p.x += p.luot.x * u; p.z += p.luot.z * u; if ((p.luot.con -= u) <= 0) p.luot = null; }
      const M = moc(p.ten); if (!p.het && M && !M.g && !M.l && !p.don && p.khoa <= 0 && gio >= p.dung && !p.do_ && !p.gong && p.t > M.d) dat(p, 'thu');
    }
    // không lồng vào nhau, không ra ngoài sân
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = P[i], b = P[j]; if (a.het || b.het) continue;
      const l = dai(a, b); if (l >= CF.gan) continue;
      const u = l > .01 ? huong(a, b) : [1, 0], m = (CF.gan - l) / 2; a.x -= u[0] * m; a.z -= u[1] * m; b.x += u[0] * m; b.z += u[1] * m;
    }
    for (const p of P) { const r = cd(p.x, p.z); if (r > T.bk) { p.x *= T.bk / r; p.z *= T.bk / r; } }
  }

  // chạy theo giờ thật: đủ số bước cố định, phần lẻ để lại trong dh.du (0..1 bước, dùng để nội suy lúc vẽ). truoc / sau: gọi quanh mỗi bước
  function tien(T, dh, giay, truoc, sau) { dh.du += giay / DT; while (dh.du >= 1) { dh.du--; if (truoc) truoc(T); buoc(T); if (sau) sau(T); } return dh.du; }
  // chạy một trận không hình tới khi xong hoặc hết giờ (giây trong trận). truoc(T): chỗ cho lối chơi mẫu bấm phím
  function chayHet(T, han = 240, truoc) { while (!T.xong && T.gio < han) { if (truoc) truoc(T); buoc(T); } return T; }
  const luu = T => JSON.parse(JSON.stringify({ ...T, sk: null }));
  const nap = o => { if (!o || o.pb !== PB) return null; return JSON.parse(JSON.stringify(o)); };       // bản lưu khác phiên bản luật: không nạp

  return { CF, DT, QUAT, datMoc, rutMoc, moc, coVk, theThu, taoTran, buoc, tien, chayHet, luu, nap, nhap, bam, thaHet, chieuNgau, may: null,
    luotTay: (T, i, h) => luot(T, T.P[i], h), rd, dai, huong, song, ke_, ganNhat, mucCua, tiSo, tocR, trongCung, trongKinh, quay, ranh, catDuoc, cauDon, ky, ra, ne, gat, luot, datDo, batGong, thaGong };
})();
if (typeof window !== 'undefined') window.LTR = LTR;
if (typeof module !== 'undefined') module.exports = LTR;
