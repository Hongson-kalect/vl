// Đấu tự điều khiển (tran_vo_hiep.html?dau) — the_gioi/122. Nhìn chéo từ trên, đi tự do, một người đấu nhiều địch.
// Luật đấu tính trên mặt đất (mét); bộ xương 2D chỉ để vẽ dáng từng người, quay mặt trái / phải. Mọi số là TẠM, gom trong CF.
// ?dau&n=3&a=quyen&b=quyen&mau=1&luc=1&giap=1&ten=Tráng đinh&chieu=hoa,loi,bo&nt=xich&ntd=thiet&cs=1.5&cd=phap   (n: số địch · mau: máu còn của bạn 0..1 · luc / giap: công bạn / công địch)
// WASD đi · chuột trái đòn ngang · chuột phải đòn nặng (bổ / đâm) · giữ chuột: gồng · nháy đúp hướng: lướt · lùi ra xa là đỡ · Space né · Q E R chiêu · 1 2 vật phẩm.
// Lối «theo phim» (2026-12-14): đỡ và giao thủ chủ yếu bào Thế; trúng người thì đau; cạn Thế khi đỡ / giao thủ thì loạng choạng hở người.
// Đòn XANH (chiêu) có giáp khi vận, đỡ được nhưng loạng choạng. Đòn VÀNG (gồng, một số chiêu) không đỡ được. Gồng chịu được đòn trắng.
async function dauTay() {
  const q = new URLSearchParams(location.search), so = (k, m) => (q.has(k) ? +q.get(k) : m);
  const CF = {
    mau: 350, the: 150, nl: 100, hoiThe: 12, hoiNl: 3, kyHe: 1.8, neMien: [0, .42], neHoi: 2, neTon: 15,
    gat: { bat: false, cua: .25, hut: .4, hoi: .5, cungLuc: .2, khung: .5, the: 40, day: 1, tam: 3.5 },   // gạt: khoảng ăn · hụt thì đứng · hồi · người bị gạt khựng (vẫn được che) · mất Thế · bị đẩy · quá xa thì chỉ đỡ được
    di: 4.4, diDo: .4, neXa: 2.2, neGiay: .22, luotXa: 6, luotGiay: .25, chieuLao: { gong: .35 },          // chiêu lướt: tụ lực rồi mới phóng (tạm)
    luot: { xa: 3, giay: .16, hoi: .9, nhay: .28, may: { de: .25, thuong: .5, kho: .65, ratkho: .8 } },   // nháy đúp hướng: lướt (tạm)
    gan: 1, buocDanh: .25, day: .35,
    dich: { hp: 1, di: 3.3, mauNhom: .65, heNhom: .55, cho: 2.6, heVk: 1.25 },        // nhiều địch: mỗi tên máu ít, đánh nhẹ
    baoTruoc: .5,
    doThuong: .1, doChieu: .25,                                            // đỡ: phần sát thương còn nhận
    doThe: .6,                                                              // đỡ tụt Thế bằng ngần này một lần giao thủ
    // khựng khi đòn chạm (giây): trung = người đánh trúng · doDanh / doThu = đánh / đỡ đòn thường · doChieu = đỡ chiêu (loạng choạng) · giao = giao thủ
    khung: { trung: .03, bi: .03, hinh: .025, hinhChieu: .15, doDanh: .18, doThu: .12, doChieu: .45, giao: .08, ket: .4 },   // đang khựng vì đỡ / giao thủ / sau nhát kết mà bị đánh: chỉ tính như giao thủ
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
    // nhịp của BẠN (giây thật): ra = bấm → chạm · thuDon = thu sau khi chạm · noiSom = sau khi chạm bao lâu thì nối đòn mới
    ra: { nhanh: .23, nang: .35, gong: .34, c1: .5, c2: .6, c3: .75 }, thuDon: .38, thuThuong: .2, noiSom: .09, hetChuoi: .2,
    nho: .5, dungHinh: .025, diDanh: .5,
    xanh: { raDich: .8 },                                                  // chiêu của địch: ít nhất bấy lâu mới chạm
    // ba mức máy. do: đỡ · dap: đánh đáp (giao thủ) · ne: né · xanh: trước chiêu · nghi: nghỉ giữa hai lượt
    // gong: tỉ lệ gồng thay vì đánh · pha: bạn gồng thì tìm cách phá · mau: máu địch · chieu: tỉ lệ ra chiêu · nhip: tốc độ ra đòn · he: lực · phat: chộp lúc bạn thu đòn
    cap: {
      de: { ep: .5, gong: .04, pha: .2, mau: .85, do: .12, dap: .3, ne: .15, xanh: { do: .15, ne: .2 }, nghi: [.7, .8], chieu: .18, nhip: .9, he: .8, phat: 0, gat: .05, boi: .05, boiNghi: 8, huyNe: 0, raDich: .85 },
      thuong: { ep: .8, gong: .12, pha: .5, mau: 1, do: .4, dap: .6, ne: .15, xanh: { do: .35, ne: .35 }, nghi: [.1, .3], chieu: .3, nhip: 1.25, he: 1, phat: .45, gat: .15, boi: .12, boiNghi: 6, huyNe: .25, raDich: .75 },
      kho: { ep: .9, gong: .18, pha: .75, mau: 1, do: .45, dap: .7, ne: .15, xanh: { do: .4, ne: .55 }, nghi: [.05, .15], chieu: .4, nhip: 1.25, he: 1, phat: .9, gat: .3, boi: .25, boiNghi: 4.5, huyNe: .6, raDich: .6 },
      // khó / rất khó: chỉ số như «thường», chỉ khôn hơn. boi: đánh thường trúng rồi nối chiêu · huyNe: bỏ đòn đang đánh để né chiêu của bạn · raDich: chiêu ra nhanh cỡ nào
      ratkho: { ep: 1, gong: .2, pha: 1, mau: 1, do: .45, dap: .7, ne: .15, xanh: { do: .3, ne: .7 }, nghi: [.05, .12], chieu: .55, nhip: 1.25, he: 1, phat: 1, gat: .45, boi: .3, boiNghi: 5, huyNe: 1, raDich: .5 }
    },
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
  const nho = (k, m) => { try { return localStorage.getItem(k) || m; } catch (e) { return m; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let CAP = q.get('cap') || nho('dau_cap', 'thuong'); if (!CF.cap[CAP]) CAP = 'thuong';
  const THAY = { toc: 'theo tốc độ', luon: 'luôn', tat: 'tắt' };
  let goiY = nho('dau_thay', 'toc'); if (!THAY[goiY]) goiY = 'toc';
  const luc = so('luc', 1), giap = so('giap', 1), tenDich = (q.get('ten') || 'Tráng đinh').replace(/</g, '');
  const theThu = k => k === 'kiem' ? 'thu' : 'thu_' + k;
  const chonVk = k => k === 'kiem' || (CF.bo[k] && DONG[theThu(k)]) ? k : 'quyen';   // 'thu' dựng từ THE, không có trong DONG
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
  const PHAP = Object.keys(CF.ky).filter(k => !CF.ky[k].vo);
  const san = await san3D(), BK = san.BK - .2;

  // ---------- đấu sĩ. Ảnh riêng mỗi người: cN thu nhỏ làm chỗ vẽ tạm
  const W = 512, H = 384, AX = 256, AY = 330, SC = S_ * .55, PXM = 128;
  cN.width = W; cN.height = H; cN.style.transform = '';
  let kinh = [];                                                              // vệt kình khí đang bay
  let P = [], ta, xong = null, bao = [], gio_ = 0, rung = 0, dungHinh = 0;
  const giu = {}, chuot = { x: 0, y: 0, co: false };
  let sttPhim = 0;
  const dai = (a, b) => Math.hypot(b.x - a.x, b.z - a.z);
  const huong = (a, b) => { const l = dai(a, b) || 1; return [(b.x - a.x) / l, (b.z - a.z) / l]; };
  const song = p => !p.het;
  function tao(phe, x, z) {
    const vk = VK[phe], anh = document.createElement('canvas'); anh.width = W; anh.height = H;
    const p = {
      phe, x, z, vk, thu: theThu(vk), nv: NV[phe], anh, g: anh.getContext('2d'), mat: phe ? -1 : 1, aim: [phe ? -1 : 1, 0],
      ten: '', t: 0, tuDau: null, tgNoi: 1, cuoi: null,
      mauMax: Math.round(CF.mau * (phe ? CF.cap[CAP].mau * CF.dich.hp * (soDich > 1 ? CF.dich.mauNhom : 1) : 1)), the: CF.the, hoiSau: 0, nl: CF.nl, giap: 0, hoi: { c1: 0, c2: 0, c3: 0 }, vat: CF.vat.map(v => v.so),
      don: null, gong: null, cho: null, noi: false, tra: false, che: false, luotHoi: 0, luotDen: 0, choangThe: 0, thuSau: 0, danhToi: 0, gatTu: -9, gatHoi: 0, nghiTrang: 0, choang: 0, neHoi: 0, chay: null, lam: 0, chuoi: 0, hetChuoi: 0, do_: false, doTu: -9, neTu: -9, khoa: 0, ke: 0, dung: 0, mv: [0, 0], luot: null, het: false, chop: 0, ai: { nghi: .2 + Math.random() * .4, ben: Math.random() < .5 ? -1 : 1, doi: 0 }
    };
    const c = CF.nt[phe ? CHON.ntd : CHON.nt].cs;
    p.cs = phe ? 1 : CHON.cs;                                             // chênh chỉ số (cảnh giới): nhân công, thủ, máu và lực đánh Thế
    p.cong = (1 + (c.tan_cong || 0)) * p.cs; p.chiu = (1 + (c.phong_ngu || 0)) * p.cs; p.toc = p.cs * (1 + (c.toc_do || 0));
    p.hoiC = 1 + (c.noi_cong || 0); p.hoiN = 1 + (c.ne_tranh || 0); p.mauMax = Math.round(p.mauMax * (1 + (c.khi_huyet || 0)) * p.cs);
    p.chieu = !phe ? CHON.chieu : CHON.cd === 'phap' ? ['luot', ...PHAP.slice().sort(() => Math.random() - .5).slice(0, 2)] : ['luot', 'xoay', 'bo', 'khi', 'lien', 'loc'].sort(() => Math.random() - .5).slice(0, 3);
    p.mau = p.mauMax; p.hinh = san.nguoi(anh, W, H, AX, AY, PXM, phe ? 0xa3372a : 0x2f6f66);
    dat(p, 'thu'); return p;
  }
  function dat(p, ten) {
    const d = p.thu, t = ten === 'thu' ? d : DONG[ten].vk || d === 'thu' ? ten : doiTay(ten, d);
    p.tuDau = p.cuoi; p.tgNoi = 0; p.ten = t; p.t = 0;
  }
  const nhan = (p, chu, mau, y = 0) => bao.push({ p, chu, mau, y, tuoi: 0 });
  const ranh = p => !xong && song(p) && !p.don && p.khoa <= 0 && gio_ >= p.ke;
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const tocR = p => kep(p.toc / (p.phe ? ta.toc : (P[1] || p).toc), CF.tocKep[0], CF.tocKep[1]);   // nhanh hơn đối thủ bao nhiêu
  const thayDon = () => goiY === 'luon' || (goiY === 'toc' && tocR(ta) >= CF.thayTu);
  function moi() {
    P.forEach(p => p.hinh.bo()); gio_ = 0; xong = null; kinh = []; bao = []; rung = 0;
    for (const k in giu) giu[k] = false;
    const ket = document.getElementById('ket'); if (ket) ket.innerHTML = '';
    ta = tao(0, 0, 1.5); ta.mau = Math.round(ta.mauMax * so('mau', 1)); P = [ta];
    for (let i = 0; i < soDich; i++) { const a = -Math.PI / 2 + (i - (soDich - 1) / 2) * .62; P.push(tao(1, Math.cos(a) * 4, 1.5 + Math.sin(a) * 4)); }
    san.lamLai();
  }

  // ---------- hành động
  // chạm đòn đủ lâu thì được cắt phần thu để nối tiếp (địch: khi đang đà ép)
  const conNhat = n => (n.dem && n.dem.length) || (n.tiep && n.tiep.length);   // chiêu còn nhát sau
  const catDuoc = p => p.don && !conNhat(p.don) && p.don.da && !p.don.cuoiChuoi && gio_ - p.don.luc >= CF.noiSom && (p === ta || p.noi);
  const batDauDuoc = p => !xong && song(p) && p.khoa <= 0 && gio_ >= p.ke && gio_ >= p.nghiTrang && !p.gong && (!p.don || catDuoc(p));
  const benNgau = () => (Math.random() < .65 ? 'nhanh' : 'nang');
  const anhGong = (p, ben) => CF.bo[p.vk].gong[ben];
  function batGong(p, ben) { p.don = null; p.do_ = false; p.gong = { ben, tu: gio_, du: CF.gong.day + Math.random() * .4 }; dat(p, anhGong(p, ben)); }
  function thaGong(p, aim) {                                               // thả nút: đủ lâu thì ra đòn gồng, chưa đủ thì đòn thường
    const G = p.gong; if (!G) return; p.gong = null;
    const lau = gio_ - G.tu; ra(p, lau >= CF.gong.day ? 'gong' : G.ben, aim, G.ben, lau);
  }
  const cauDon = (p, loai) => ({ ...CF.don[loai], ...((CF.donVk[p.vk] || {})[loai]) });
  const ky = (p, o) => { const K = CF.ky[p.chieu[+o[1] - 1]]; return K.vo ? { C: cauDon(p, K.vo), anim: CF.bo[p.vk][K.vo][0], ten: CF.bo[p.vk][K.vo][1] } : { C: K, anim: K.anim, ten: K.ten }; };
  // loai: nhanh (ngang) · nang (bổ / đâm) · gong · c1..c3 · da: thời gian đã giữ nút (trừ vào phần vung)
  function ra(p, loai, aim, ben, da = 0) {
    const chieu = loai[0] === 'c', gong = loai === 'gong';
    const uuTien = chieu && p.don;                              // chiêu được ưu tiên: ngắt đòn thường, bồi ngay cả khi hết chuỗi
    if (xong || !song(p) || p.khoa > 0 || gio_ < p.ke || (p.don && !uuTien && !catDuoc(p))) return false;
    if (!chieu && gio_ < p.nghiTrang) return false;
    const Y = chieu ? ky(p, loai) : null, C = Y ? Y.C : cauDon(p, gong ? ben : loai);
    const B = Y ? [Y.anim, Y.ten] : gong ? [anhGong(p, ben)] : CF.bo[p.vk][loai];
    if (C.hoi && (p.hoi[loai] > 0 || p.nl < C.nl)) return false;
    p.do_ = false; p.gong = null; p.noi = false; p.thuSau = 0;                // tự ra đòn / chiêu thì bỏ thế đỡ
    let ten = B[0];
    if (!chieu && !gong) { if (gio_ > p.hetChuoi) p.chuoi = 0; ten = B[p.chuoi % B.length]; p.chuoi++; }
    if (!DONG[ten]) return false;
    if (aim) quay_(p, aim);
    const vang = gong || !!C.vang;
    if (C.hoi) { p.hoi[loai] = C.hoi / p.hoiC; p.nl -= C.nl; p.giap = vang ? 0 : p.mauMax * CF.giapChieu / (p.phe ? CF.dich.hp : 1); }
    p.don = null; dat(p, ten);
    const cham = chamCua(ten)[0];
    let toi = !p.phe ? C.ra || CF.ra[loai] : chieu ? Math.max(cham / CF.cap[CAP].nhip, CF.cap[CAP].raDich) : (C.ra || CF.ra[loai]) * 1.25 / CF.cap[CAP].nhip;   // đòn thường / gồng: cùng nhịp với bạn (máy thường)
    toi = Math.max(.08, toi / tocR(p) * (p.lam > 0 ? 1.3 : 1) - (chieu || gong ? 0 : da));
    const thu = gong ? CF.gong.tre : C.thu || (chieu ? CF.thuDon : CF.thuThuong);
    p.don = { loai, tu: chieu, gong, vang, C, cham, da: false, toc: cham / toi, luc: gio_ + toi, het: p.phe && chieu ? gio_ + Math.min(dai_dong(p.ten), cham + .32) + (toi - cham) : gio_ + toi + thu };
    if (C.nhieu) { const m = chamCua(ten); if (m.length > 1) p.don.dem = m.slice(1).map((t, i) => (t - m[i]) / p.don.toc); }
    if (C.chuoi) p.don.tiep = C.chuoi.slice(1).map(a => [a, .2]);
    if (p.don.dem) p.don.het += p.don.dem.reduce((a, b) => a + b, 0);
    if (p.don.tiep) p.don.het += p.don.tiep.length * .26;
    if (gong) { p.don.cuoiChuoi = true; p.don.het += CF.hetChuoi; p.nghiTrang = p.don.luc + CF.nghiChuoi; p.chuoi = 0; }
    p.hetChuoi = p.don.het + .35;
    p.danhToi = chieu ? 0 : p.don.het + CF.giao.conDanh;                  // tới lúc này vẫn tính là đang tấn công
    const lao = chieu && C.lao;
    let xa = CF.buocDanh;                                                 // mỗi đòn nhích tới một bước
    if (lao) {                                                            // chiêu lướt / nhảy: tụ lực tại chỗ rồi mới phóng tới (tới nơi là chém)
      const g = Math.min(toi, CF.luotGiay), tu = CF.chieuLao.gong;
      p.don.luc += tu; p.don.het += tu; p.don.gongLao = p.don.luc - g; p.luot = { cho: g };
      nhan(p, B[1], vang ? '190,130,0' : '90,60,30');
      return true;
    } else if (C.dung || P.some(o => o.phe !== p.phe && song(o) && trongCung(p, o, 1.1, C.cung))) xa = 0;
    const g = .12;
    if (gio_ >= p.luotDen) p.luot = xa > 0 ? { x: p.aim[0] * xa / g, z: p.aim[1] * xa / g, con: g } : null;   // đang lướt thì đánh theo đà
    if (chieu && (!p.phe || thayDon() || vang)) nhan(p, B[1], vang ? '190,130,0' : '90,60,30');
    return true;
  }
  const quay_ = (p, aim) => { p.aim = aim; if (Math.abs(aim[0]) > .15) p.mat = aim[0] > 0 ? 1 : -1; };
  const trongCung = (a, b, r, cung) => { const d = dai(a, b); if (d > r) return false; const u = huong(a, b); return d < .5 || u[0] * a.aim[0] + u[1] * a.aim[1] >= Math.cos(cung * Math.PI / 360); };
  // kình khí bay thẳng: trúng theo bề ngang của lưỡi trăng (±0,9 m), không theo góc quét
  const trongKinh = (a, b, C) => { const x = b.x - a.x, z = b.z - a.z, toi = x * a.aim[0] + z * a.aim[1]; return toi > -.3 && toi <= C.tam && Math.abs(x * a.aim[1] - z * a.aim[0]) <= .9; };
  // gạt (parry): bấm đúng lúc đòn sắp chạm. Trúng thì không mất gì, người đánh khựng và mất Thế; hụt thì đứng trơ một nhịp
  function gat(p) {
    if (!CF.gat.bat || xong || !song(p) || p.khoa > 0 || gio_ < p.ke || gio_ < p.gatHoi || (p !== ta && p.don && !p.don.da)) return false;   // bạn: gạt ngắt được cả đòn / chiêu đang ra
    p.don = null; p.danhToi = 0; p.luot = null; if (p === ta) { p.cho = null; p.nho = null; } p.gong = null; p.do_ = false; p.gatTu = gio_; p.gatHoi = gio_ + CF.gat.hoi; p.khoa = CF.gat.hut; p.dung = gio_ + CF.gat.hut;
    dat(p, p.vk === 'kiem' ? 'kd_gat' : 'do_'); return true;
  }
  function ne(p) {
    const duoc = p === ta || p.huy ? !xong && song(p) && p.khoa <= 0 && gio_ >= p.ke : ranh(p);
    if (!duoc || gio_ < p.neHoi) return false;
    if (p.don) { if (p.nl < CF.neTon) return false; p.nl -= CF.neTon; }   // né giữa lúc đang đánh: tốn nội lực
    p.don = null; p.gong = null; p.danhToi = 0; p.thuSau = 0; p.neTu = gio_; p.neHoi = gio_ + CF.neHoi / p.hoiN / tocR(p); p.do_ = false; p.khoa = p === ta ? .26 : .4; dat(p, 'ne');
    const l = Math.hypot(...p.mv), h = l > .1 ? [p.mv[0] / l, p.mv[1] / l] : [-p.aim[0], -p.aim[1]];    // không bấm hướng: bật lui
    p.luot = { x: h[0] * CF.neXa / CF.neGiay, z: h[1] * CF.neXa / CF.neGiay, con: CF.neGiay };
    return true;
  }
  function luot(p, h) {                                                    // lướt nhanh, không né được đòn
    if (xong || !song(p) || p.khoa > 0 || gio_ < p.ke || gio_ < p.luotHoi || (p.don && !p.don.da) || p.gong) return false;
    const l = Math.hypot(...h); if (l < .1) return false;
    const L = CF.luot; p.don = null; p.noi = false; p.do_ = false; p.danhToi = 0; p.thuSau = 0;
    p.luotHoi = gio_ + L.hoi; p.luotDen = gio_ + L.giay; dat(p, 'ne');
    p.luot = { x: h[0] / l * L.xa / L.giay, z: h[1] / l * L.xa / L.giay, con: L.giay };
    return true;
  }
  function datDo(p, co) {
    if (co && gio_ >= p.ke && catDuoc(p)) p.don = null;
    if (co && !p.do_ && !p.gong && ranh(p)) { p.do_ = true; p.doTu = gio_; dat(p, 'do_'); }
    else if (!co && p.do_) { p.do_ = false; dat(p, 'thu'); }
  }
  function dungVat(p, k) {
    const o = CF.vat[k]; if (!ranh(p) || p.do_ || p.vat[k] <= 0) return;
    p.vat[k]--; p.khoa = CF.dungVat;                                       // đang dùng: không đánh, không đỡ được
    if (o.mau) { p.mau = Math.min(p.mauMax, p.mau + o.mau); nhan(p, '+' + o.mau, '60,120,70'); }
    if (o.nl) { p.nl = Math.min(CF.nl, p.nl + o.nl); nhan(p, '+' + o.nl + ' nội lực', '60,100,140'); }
  }
  function loai_(p) {                                                     // ra khỏi trận: nằm xuống
    p.het = true; p.don = null; p.gong = null; p.do_ = false; p.luot = null; dat(p, 'nga');
    if (!xong && (p === ta || P.every(o => !o.phe || o.het))) { xong = { thang: p !== ta }; setTimeout(hienKet, 600); }
  }
  const day = (p, u, m) => { p.luot = { x: u[0] * m / .1, z: u[1] * m / .1, con: .1 }; };

  // khựng: chưa làm gì được; `hinh` = đứng hình luôn (cảm giác chạm đòn)
  function khung(p, giay, hinh) { p.ke = Math.max(p.ke, gio_ + giay); p.che = true; if (hinh) p.dung = Math.max(p.dung, gio_ + giay); }

  // đánh bật: mất đòn, lùi lại, một lúc không ra đòn được
  function bat(p, giay) { p.don = null; p.gong = null; p.do_ = false; p.noi = false; p.che = false; p.ke = p.dung = 0; dat(p, 'trung'); p.khoa = Math.max(p.khoa, giay); day(p, [-p.aim[0], -p.aim[1]], CF.day * 1.4); }
  const heSo = a => a.phe ? giap * (soDich > 1 ? CF.dich.heNhom : 1) * (a.vk === 'quyen' ? 1 : CF.dich.heVk) * CF.cap[CAP].he : luc;
  const satThuong = (a, b, C) => Math.max(1, Math.round(C.mau * (C.nl ? CF.kyHe : 1) * heSo(a) * a.cong / b.chiu));   // C.nl: là chiêu
  function tru_(p, mau, chu) { p.mau -= mau; nhan(p, chu || '−' + mau, '170,40,30'); if (p.mau <= 0) { p.mau = 0; loai_(p); } }

  const botThe = (b, a, luong) => { if (b.choangThe) return; b.the = Math.max(0, b.the - luong * a.cs / b.cs); b.hoiSau = gio_ + CF.giao.ngungHoi; };
  const khongNgat = p => CF.giao.vangKhongNgat && p.don && p.don.vang && (!p.don.da || conNhat(p.don));   // đòn vàng: chỉ tự mình huỷ được
  function batNhau(a, b, xa = CF.giao.lui, khung_ = CF.giao.luiKhung) {      // hai đòn cùng loại đụng nhau: huỷ cả hai, cùng bật lùi, không ai mất gì
    const u = huong(b, a); rung = 1; dungHinh = .1; tiaLua(a, b); nhan(a, 'BẬT NHAU', '150,100,20', 1.5);
    for (const [p, h] of [[a, u], [b, [-u[0], -u[1]]]]) {
      p.don = null; p.gong = null; p.noi = false; p.tra = false; p.do_ = false; p.danhToi = 0; p.chop = .14; p.dung = 0; dat(p, 'trung');
      p.khoa = Math.max(p.khoa, khung_); p.ke = gio_ + khung_; p.che = true; day(p, h, xa);
    }
  }
  function canThe(b) { if (song(b) && !b.choangThe && b.the <= 0 && !khongNgat(b)) { bat(b, CF.giao.khung); b.the = 0; b.choangThe = gio_ + CF.giao.khung; b.danhToi = 0; nhan(b, 'LOẠNG CHOẠNG', '170,40,30', 1); } }
  const tiaLua = (a, b) => {
    const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
    bao.push({ p: { x, z }, chu: '✹', mau: '255,196,40', y: -3, tuoi: .55, co: 46, no: 1 });
    for (let i = 0; i < 7; i++) { const g = i * .9 + Math.random(), v = 2.2 + Math.random() * 1.8; bao.push({ p: { x, z }, chu: '✦', mau: i % 2 ? '255,230,150' : '235,130,20', y: -3 - Math.random(), tuoi: .5, co: 14 + Math.random() * 10, vx: Math.cos(g) * v, vz: Math.sin(g) * v }); }
  };

  // ---------- hiệu ứng đòn và chiêu (nút «Hiệu ứng» bật / tắt; ?fx=0 / 1). Chỉ là hình, không đổi luật đấu.
  // Gắn vào tay / binh khí: gió quét theo đường đánh, chiêu có lửa · điện · băng · gió. Vẽ lên ảnh riêng của người (fxDon). Vòng hitbox dưới đất KHÔNG phải hiệu ứng.
  let fxBat = q.has('fx') ? q.get('fx') !== '0' : nho('dau_fx', '1') !== '0';
  const rgb_ = h => `${h >> 16 & 255},${h >> 8 & 255},${h & 255}`, rd = () => Math.random();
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
    for (const p of P) {
      if (!song(p)) continue; p.fxT = (p.fxT || 0) - dt; if (p.fxT > 0) continue; p.fxT = .13;
      if (p.chay && p.chay.con > 0) hat(p.x, p.z, () => rd() * 6.28, .8, 1, ['✹', '•'], '255,130,30', 14, .8);
      if (p.lam > 0) hat(p.x, p.z, () => rd() * 6.28, 1.2, 1, ['✻', '•'], '150,220,255', 14, .8);
      if (p.choang > gio_) hat(p.x, p.z, () => rd() * 6.28, 3, 1, ['ϟ'], '170,120,255', 16, .5);
    }
  }

  const FXM = { thuong: [255, 255, 255], nang: [255, 250, 235], gong: [255, 150, 50], vang: [255, 210, 70], khi: [190, 240, 255], hoa: [255, 130, 40], loi: [170, 130, 255], bang: [150, 225, 255], phong: [130, 230, 170] };
  const FXKH = { [0xff7a22]: 'hoa', [0x9a6cff]: 'loi', [0x7fd8ff]: 'bang', [0x66cc99]: 'phong' };
  function fxDon(p, S, coKiem) {
    if (!fxBat) { p.fxH = null; p.fxP = null; return; }
    const g = p.g, d0 = p.don, T = gio_, kep01 = v => Math.max(0, Math.min(1, v));
    const phoi = v => [(p.mat < 0 ? -v[0] : v[0]) * SC + AX - SC * GIUA * p.mat, v[1] * SC + AY - DAT * SC];
    const tay = (b, k) => phoi(ap(S.G, ap(S.B[b], KHOP[k].nam)));
    const pts = coKiem ? [phoi(S.mui), phoi(S.giua), phoi(ap(S.G, ap(S.B.gan3, KHOP.gan.cam)))] : [tay('gan3', 'gan'), tay('xa3', 'xa')];
    const kind = !d0 ? null : d0.gong ? 'gong' : d0.vang ? 'vang' : d0.tu ? (FXKH[d0.C.to] || 'khi') : (d0.loai === 'nang' ? 'nang' : 'thuong');
    const skill = kind && kind !== 'thuong' && kind !== 'nang';
    p.fxH = p.fxH || []; p.fxP = p.fxP || [];
    const dt = p.fxG === undefined ? 0 : Math.min(.05, Math.max(0, T - p.fxG));
    if (p.fxG !== T) { p.fxH.push({ t: T, pts, kind }); p.fxG = T; }
    while (p.fxH.length && T - p.fxH[0].t > .16) p.fxH.shift();
    const H = p.fxH;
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
        if (kind === 'hoa') for (let k = rate(150); k > 0; k--) p.fxP.push({ x: e[0] + (rd() - .5) * 12, y: e[1] + (rd() - .5) * 12, vx: (rd() - .5) * 50, vy: -60 - rd() * 110, l: .3 + rd() * .3, r: 9 + rd() * 10, kind });
        else if (kind === 'bang') for (let k = rate(80); k > 0; k--) p.fxP.push({ x: e[0] + (rd() - .5) * 20, y: e[1] + (rd() - .5) * 14, vx: (rd() - .5) * 70, vy: 10 + rd() * 40, l: .4 + rd() * .3, r: 4 + rd() * 4, kind });
        else if (kind !== 'loi' && kind !== 'phong') for (let k = rate(50); k > 0; k--) p.fxP.push({ x: e[0], y: e[1], vx: (rd() - .5) * 130, vy: -30 - rd() * 80, l: .25 + rd() * .25, r: 2.5 + rd() * 2.5, kind });
        if (kind === 'loi') for (let k = 0; k < 3; k++) {                  // tia điện giật tứ phía
          let x = e[0], y = e[1], a = rd() * 6.28; const pt = [[x, y]];
          for (let j = 0; j < 6; j++) { a += (rd() - .5) * 1.6; x += Math.cos(a) * (12 + rd() * 12); y += Math.sin(a) * (12 + rd() * 12); pt.push([x, y]); }
          for (const [w, c] of [[4, 'rgba(150,100,255,.55)'], [1.6, 'rgba(255,255,255,.95)']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pt.forEach(([u, v], j) => j ? g.lineTo(u, v) : g.moveTo(u, v)); g.stroke(); }
        }
        if (kind === 'phong') for (let j = 0; j < 3; j++) { g.strokeStyle = `rgba(${col},${.75 - j * .18})`; g.lineWidth = 3; g.beginPath(); g.arc(e[0], e[1], 22 + j * 12, T * 14 + j * 2.1, T * 14 + j * 2.1 + 2); g.stroke(); }
      }
    }
    // 3) hạt (tàn lửa, mảnh băng, tia lửa)
    p.fxP = p.fxP.filter(z => (z.l -= dt) > 0);
    for (const z of p.fxP) {
      z.x += z.vx * dt; z.y += z.vy * dt; const k = kep01(z.l / .4);
      if (z.kind === 'hoa') { const r = z.r * (.4 + k * .6), gr = g.createRadialGradient(z.x, z.y, 0, z.x, z.y, r); gr.addColorStop(0, `rgba(255,235,130,${.95 * k})`); gr.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = gr; g.beginPath(); g.arc(z.x, z.y, r, 0, 6.28); g.fill(); }
      else if (z.kind === 'bang') { g.fillStyle = `rgba(190,235,255,${.9 * k})`; g.strokeStyle = `rgba(255,255,255,${k})`; g.lineWidth = 1; g.beginPath(); g.moveTo(z.x, z.y - z.r * 1.6); g.lineTo(z.x + z.r, z.y); g.lineTo(z.x, z.y + z.r * 1.6); g.lineTo(z.x - z.r, z.y); g.closePath(); g.fill(); g.stroke(); }
      else { g.fillStyle = `rgba(${FXM[z.kind]},${k})`; g.beginPath(); g.arc(z.x, z.y, z.r * k + .5, 0, 6.28); g.fill(); }
    }
    g.restore();
  }

  // hai đòn gặp nhau: hai bên bám nhau, cùng bào Thế; ai cạn trước thì loạng choạng
  function giaoThu(a, b) {
    const A = a.don, B = b.don || { C: cauDon(b, 'nhanh'), da: true }, ben = [[b, a, A], [a, b, B]].map(([nhanDon, raDon, d]) => [nhanDon, raDon, Math.max(1, Math.round(satThuong(raDon, nhanDon, d.C) * (d.tu ? CF.doChieu : CF.giao.mau))), d.tu ? CF.giao.theChieu : CF.giao.theGiao]);
    if (!B.da) { B.da = true; B.luc = gio_; } rung = 1; dungHinh = .09; a.chop = b.chop = .14; nhan(a, 'GIAO THỦ', '150,100,20', 1.5); tiaLua(a, b);
    const het = A.cuoiChuoi || B.cuoiChuoi;
    for (const [p, raDon, mau, the] of ben) { botThe(p, raDon, the); p.chop = .1; tru_(p, mau); }
    for (const [p, o] of ben) if (song(p)) {
      if (p.the <= 0) canThe(p);
      else { khung(p, CF.khung.giao, true); if (p.phe) p.noi = Math.random() < .9; if (het) day(p, huong(o, p), CF.day); }     // hết chuỗi mà chưa ai thua: tách ra lấy nhịp
    }
  }

  // đến lúc chạm: mọi địch trong tầm và góc quét đều chịu; mỗi người tự né / gồng chịu / giao thủ / đỡ / trúng
  function giai(a) {
    const d0 = a.don, C = d0.C, chieu = !!d0.tu, vang = d0.vang, trang = !chieu && !vang; let biChan = false;
    const ep = () => { if (a.phe) a.noi = Math.random() < CF.cap[CAP].ep; };
    // quét từ người gần nhất: đòn thường bị đỡ hoặc giao thủ thì dừng ở đó, không trúng người phía sau (chiêu và gồng vẫn quét tiếp)
    for (const b of [...P].sort((x, y) => dai(a, x) - dai(a, y))) {
      if (a.don !== d0) break;                                             // vừa bị đánh bật thì đòn dừng
      if (b.phe === a.phe || !song(b) || !(C.khi ? trongKinh(a, b, C) : trongCung(a, b, C.tam, C.cung))) continue;
      const tre = gio_ - b.neTu, ve_ = huong(b, a), m = b.don;
      if (tre >= CF.neMien[0] && tre <= CF.neMien[1]) { nhan(b, 'né', '60,110,80'); continue; }
      if (chieu && !vang && gio_ - b.gatTu <= CF.gat.cua && b.aim[0] * ve_[0] + b.aim[1] * ve_[1] > -.2) {   // gạt chỉ ăn đòn xanh: gặp đòn trắng hay vàng thì ăn trọn
        nhan(b, 'GẠT', '190,130,10', 1.4); tiaLua(a, b); rung = 1; dungHinh = .12; b.khoa = 0; b.dung = 0; b.gatTu = -9; b.gatHoi = gio_ + .35;
        if (dai(a, b) <= CF.gat.tam) {                                     // người đánh bật tay: khựng, mất Thế, đang khựng thì được che
          botThe(a, b, CF.gat.the); a.don = null; a.gong = null; a.noi = false; a.tra = false; dat(a, 'trung'); a.khoa = CF.gat.khung; a.ke = gio_ + CF.gat.khung; a.che = true;
          day(a, ve_, CF.gat.day); canThe(a);
        }
        continue;
      }
      dungHinh = CF.dungHinh;
      const heGong = d0.gong ? CF.gong.he : 1, mau = Math.max(1, Math.round(satThuong(a, b, C) * heGong));
      const theMat = chieu ? CF.giao.theChieu * (C.theHe || 1) : CF.giao.the * (d0.gong ? 1.5 : 1);
      const lot = () => Math.max(1, Math.round(mau * (chieu ? CF.doChieu : CF.doThuong)));
      if (!chieu && !vang && (b.gong || (m && m.gong && !m.da))) {          // đang gồng: chịu đòn trắng như đỡ, không khựng
        const chip = lot(); botThe(b, a, theMat * CF.doThe); b.chop = .1; khung(a, CF.khung.trung, true); tru_(b, chip, 'gồng −' + chip); canThe(b); ep(); continue;
      }
      if (m && !m.da && !!m.tu === chieu && !!m.vang === vang && !(vang && CF.giao.vangKhongNgat) && m.luc - gio_ <= CF.giao.cua && trongCung(b, a, m.C.tam, m.C.cung)) {
        if (chieu && !vang && CF.giao.luiChieu) { batNhau(a, b); break; }
        if (trang && CF.giao.luiTrang) { batNhau(a, b, CF.giao.luiTrang, CF.giao.luiTrangKhung); break; }
        giaoThu(a, b); if (trang) break; continue;
      }
      if (trang && !d0.gong && gio_ < b.danhToi && b.khoa <= 0 && !(m && m.tu) && b.aim[0] * ve_[0] + b.aim[1] * ve_[1] > -.17) {
        if (CF.giao.luiTrang) batNhau(a, b, CF.giao.luiTrang, CF.giao.luiTrangKhung); else giaoThu(a, b);
        break;
      }
      if (gio_ < b.ke && b.che) {                                           // vừa đỡ / giao thủ / ăn nhát kết: chỉ tính như giao thủ
        const chip = trang ? Math.max(1, Math.round(mau * CF.giao.mau)) : lot(); b.chop = .1; botThe(b, a, trang && !d0.gong ? CF.giao.theGiao : theMat); khung(a, CF.khung.trung, true); tru_(b, chip); canThe(b); ep(); if (trang) break; continue;
      }
      // đỡ: bạn đang đi lùi khỏi người đánh · địch giơ đỡ, chắn phía trước (±100°). Đòn vàng không đỡ được
      const lui = b.mv[0] * ve_[0] + b.mv[1] * ve_[1] < -.35 * Math.hypot(...b.mv) && Math.hypot(...b.mv) > .1;
      const dangDo = !m && !b.gong && b.khoa <= 0 && (gio_ < b.thuSau || (b === ta ? lui : b.do_ && b.aim[0] * ve_[0] + b.aim[1] * ve_[1] > -.17));
      if (d0.gong && dangDo) {                                              // gồng đánh vào đỡ: phá thế đỡ, máu chỉ lọt như đỡ
        const chip = lot(); botThe(b, a, theMat); tru_(b, chip, 'phá đỡ −' + chip); nhan(b, 'PHÁ ĐỠ', '190,90,20', 1); tiaLua(a, b); b.chop = .1;
        b.do_ = false; dat(b, 'trung'); day(b, [-ve_[0], -ve_[1]], CF.gong.day2); khung(a, CF.khung.trung, true); khung(b, CF.gong.khungDo, true); canThe(b); ep();
        if (b.phe) { b.ai.nha = 0; b.ai.nghi = 0; }
        continue;
      }
      const chan = !vang && dangDo;
      if (chan) {
        const chip = lot(); botThe(b, a, theMat * CF.doThe); tru_(b, chip, 'đỡ −' + chip); tiaLua(a, b);
        if (chieu) {                                                        // đỡ chiêu: không khựng, giá trả bằng Thế
          khung(a, CF.khung.trung, true); day(b, [-ve_[0], -ve_[1]], CF.day * (C.nhieu || C.chuoi ? .25 : 1.2));
        } else { day(b, [-ve_[0], -ve_[1]], CF.day * .6); khung(a, CF.khung.doDanh, true); khung(b, CF.khung.doThu, true); biChan = true; }
        canThe(b); ep();
        if (b.phe) { b.ai.nha = Math.max(b.ke, gio_ + .2) + .08; b.ai.nghi = 0; }
        if (a.phe) a.ai.biDo = true;
        if (trang) break;
        continue;
      }
      if (m && m.tu && !m.vang && !m.da) {                                  // đang vận chiêu xanh: giáp đỡ thay
        b.giap -= mau;
        if (b.giap > 0) { b.chop = .1; const chip = Math.max(1, Math.round(mau * CF.doThuong)); tru_(b, chip, 'giáp −' + chip); ep(); continue; }
        nhan(b, 'VỠ GIÁP', '170,40,30', 1);                                 // hết giáp: ăn đủ và bị ngắt
      }
      b.chop = .14; rung = a.phe ? .5 : .35;
      botThe(b, a, theMat);
      tru_(b, mau); fxTrung(a, b, d0); khung(a, CF.khung.trung, true); ep();
      if (!song(b)) continue;
      const H = C.hieu || {};
      if (H.chay) b.chay = { dps: H.chay[0] * heSo(a) * a.cong / b.chiu, con: H.chay[1] };
      if (H.lam) b.lam = H.lam;
      // đòn thường: mất máu và Thế nhưng KHÔNG khựng — đánh trả ngay thì hai bên vào giao thủ. Gồng và chiêu mới làm khựng
      if (khongNgat(b)) { dungHinh = CF.khung.hinh; continue; }             // đang ra đòn vàng: ăn đủ nhưng không bị cắt, không khựng, không lùi
      const ket = d0.cuoiChuoi && !d0.gong && !chieu, lau = d0.gong ? CF.gong.khung : chieu ? (conNhat(d0) ? .25 : b.phe ? .55 : .3) : 0;
      day(b, [-ve_[0], -ve_[1]], d0.gong ? CF.gong.day2 : ket ? CF.day * 1.6 : C.day || CF.day * (chieu ? 2.5 : .5));
      b.don = null; b.gong = null; b.do_ = false; b.noi = false; b.danhToi = 0; dat(b, 'trung');     // đang vung dở thì bị cắt, nhưng bấm lại được ngay
      if (lau) { b.khoa = Math.max(b.khoa, lau); b.ke = gio_ + lau; b.che = false; b.dung = 0; if (chieu && !vang && !d0.gong && b.the > 0) b.thuSau = gio_ + lau + CF.giao.thuSauChieu; }   // ăn chiêu xanh: hết khựng tự đỡ một nhịp, địch không nối chiêu an toàn
      else { b.ke = gio_ + CF.khung.bi; b.che = false; b.dung = 0; if (b.phe) b.tra = Math.random() < CF.cap[CAP].ep; }   // khựng rất ngắn cho ra cảm giác trúng đòn; bấm sớm thì được nhớ
      dungHinh = chieu ? (conNhat(d0) ? .03 : CF.khung.hinhChieu) : CF.khung.hinh;               // cả màn đứng một chớp (chiêu lâu hơn)
      if (chieu) rung = .9;
      if (d0.gong) nhan(b, 'NẶNG', '190,90,20', 1);
      if (H.te) { b.khoa = Math.max(b.khoa, H.te); b.choang = gio_ + H.te; nhan(b, 'tê liệt', '110,70,190', 1); }
      canThe(b);                                                           // trúng thẳng làm cạn Thế cũng loạng choạng
    }
    if (biChan && a.don === d0 && song(a)) { a.don = null; a.danhToi = 0; }                     // đòn thường bị đỡ: bỏ phần thu đòn, thay bằng khựng
  }

  // ---------- máy điều khiển địch
  const chonChieu = (p, d) => {                                            // một chiêu đang dùng được và với tới
    const co = ['c1', 'c2', 'c3'].filter(o => { const C = ky(p, o).C; return p.hoi[o] <= 0 && p.nl >= C.nl && d < (C.lao ? CF.luotXa : C.tam - .2); });
    return ((ta.do_ || p.ai.biDo) && co.find(o => ky(p, o).C.vang)) || co[Math.floor(Math.random() * co.length)];
  };
  function may_(p, dt) {
    const S = p.ai; S.nghi -= dt;
    const neRa = () => {                                                   // bật chéo ra khỏi hướng đòn
      const u = huong(ta, p), b = S.ben; p.mv = [u[0] * .5 - u[1] * b, u[1] * .5 + u[0] * b]; const ok = ne(p); if (ok) S.nghi = .15; return ok;
    };
    if (gio_ < p.thuSau) {                                                  // vừa hết choáng: giữ đỡ ít nhất .6 s, lâu hơn nếu bạn đang đánh
      if (p.thuSau - gio_ > .4 || ta.don) { datDo(p, true); quay_(p, huong(p, ta)); S.nha = gio_ + .1; return; }
      p.thuSau = 0;
    }
    if (p.do_ && (!ta.don || gio_ > S.nha)) datDo(p, false);
    const L = CF.cap[CAP], nghi = () => L.nghi[0] + Math.random() * L.nghi[1];
    // bạn tung chiêu nhắm vào mình: né (bỏ cả đòn đang đánh nếu đủ khôn) hoặc đỡ. Chiêu vàng thì xử ở dưới
    const q = ta.don;
    if (q && q.tu && !q.vang && !q.da && q !== S.thayChieu && (q.C.khi ? trongKinh(ta, p, q.C) : trongCung(ta, p, q.C.tam + (q.C.lao ? CF.luotXa : .4), q.C.cung + 30))) {
      S.thayChieu = q; const r = Math.random(), M = L.xanh;
      S.puC = CF.gat.bat && Math.random() < L.gat ? { luc: q.luc - .1, gat: true } : r < M.ne ? { luc: q.luc - .14, ne: true } : r < M.ne + M.do ? { luc: q.luc - .2 } : null;
    }
    if (S.puC && gio_ >= S.puC.luc) {
      const k = S.puC; S.puC = null;
      if (k.gat) { quay_(p, huong(p, ta)); if (gat(p)) return; }
      p.huy = !!p.don && Math.random() < L.huyNe;
      const duoc = k.ne && neRa(); p.huy = false;
      if (duoc) return;
      if (ranh(p)) { datDo(p, true); S.nha = gio_ + .45; return; }
    }
    // đòn thường vừa chạm: nối luôn chiêu (bạn đang đỡ thì ưu tiên chiêu vàng)
    const n = p.don;
    if (n && !n.tu && n.da && n !== S.boiDon && !p.do_ && gio_ >= p.ke && p.khoa <= 0) {
      S.boiDon = n;
      if (gio_ >= (S.boiSau || 0) && Math.random() < L.boi) {
        const o = chonChieu(p, dai(p, ta));
        if (o && ra(p, o, huong(p, ta))) { S.nghi = nghi(); S.boiSau = gio_ + L.boiNghi; return; }
      }
    }
    if (p.gong) {                                                           // đang gồng: áp sát, đủ lâu thì thả
      const u = huong(p, ta), d = dai(p, ta), lau = gio_ - p.gong.tu; quay_(p, u);
      if (d > 1.4) p.mv = u;
      if ((lau >= p.gong.du && d < 2.2) || lau > 1.8) { thaGong(p, u); S.nghi = nghi(); }
      return;
    }
    if (p.noi && catDuoc(p) && !p.do_) {                                     // đang đà: nối nhát tiếp
      const u = huong(p, ta); if (dai(p, ta) < cauDon(p, 'nang').tam + .1) ra(p, benNgau(), u); else p.noi = false; return;   // ra() tự xoá `noi` sau khi đã cắt phần thu
    }
    if (p.tra && ranh(p) && !p.do_) { p.tra = false; const u = huong(p, ta); if (dai(p, ta) < cauDon(p, 'nang').tam + .1) { ra(p, benNgau(), u); return; } }
    if (p.don) S.vuaDanh = p.don;
    if (!ranh(p) || p.do_ || gio_ < p.luotDen) return;
    const d = dai(p, ta), u = huong(p, ta), ng = [-u[1] * S.ben, u[0] * S.ben], tam = cauDon(p, 'nhanh').tam;
    quay_(p, u);
    if (ta.don && ta.don.da && ta.don !== S.chop && d < tam + .5) { S.chop = ta.don; if (Math.random() < CF.cap[CAP].phat) S.nghi = 0; }   // chộp lúc bạn đang thu đòn
    // phản ứng khi bạn ra đòn nhắm vào mình: chọn một lần cho mỗi đòn
    if (ta.don && (!ta.don.tu || ta.don.vang) && ta.don !== S.thay && !ta.don.da && trongCung(ta, p, ta.don.C.tam + .2, ta.don.C.cung)) {
      S.thay = ta.don; const r = Math.random(), c = ta.don.luc;
      const M = ta.don.gong ? { do: 0, dap: 0, ne: .6 } : ta.don.vang ? (CF.giao.vangKhongNgat ? { do: 0, dap: 0, ne: .8 } : { do: 0, dap: .5, ne: .4 }) : ta.don.tu ? { do: L.xanh.do, dap: 0, ne: L.xanh.ne } : L;
      S.pu = r < M.do ? { luc: c - .2, kieu: 'do' } : r < M.do + M.dap ? { luc: gio_, kieu: 'dap' } : r < M.do + M.dap + M.ne ? { luc: c - .12, kieu: 'ne' } : null;
    }
    if (S.pu && gio_ >= S.pu.luc) {
      const k = S.pu.kieu; S.pu = null;
      if (k === 'dap') {
        const con = ta.don ? ta.don.luc - gio_ : 0;
        if (ta.don && ta.don.vang) { if (d < tam + .2) ra(p, 'nhanh', u); }          // chiêu vàng: đánh chặn cho ngắt
        else if (con >= .12 && d < tam + .2 && ra(p, benNgau(), u)) { p.don.luc = ta.don.luc; p.don.toc = p.don.cham / con; p.don.het = p.don.luc + .2; S.nghi = .2; }   // đánh đáp: hai đòn chạm cùng lúc
      } else if (k === 'do' || !neRa()) { datDo(p, true); S.nha = gio_ + .45; }
      return;
    }
    if (ta.gong && ta.gong !== S.thayGong && d < 2.8) {                       // bạn gồng: phá bằng chiêu, không có thì né ra
      S.thayGong = ta.gong;
      if (Math.random() < L.pha) {
        const c = ['c1', 'c2', 'c3'].find(o => { const C = ky(p, o).C; return p.hoi[o] <= 0 && p.nl >= C.nl && d < (C.lao ? CF.luotXa : C.tam - .2); });
        if (c) { ra(p, c, u); S.nghi = nghi(); } else neRa();
        return;
      }
    }
    if ((S.doi -= dt) <= 0) { S.doi = .8 + Math.random() * 1.6; S.ben = Math.random() < .5 ? -1 : 1; }
    const hayRa = CF.luot.may[CAP];
    if (S.vuaDanh && !p.don) { S.vuaDanh = null; if (d < 2.6 && Math.random() < hayRa && luot(p, [-u[0] + ng[0] * .5, -u[1] + ng[1] * .5])) { S.nghi = .45; return; } }   // đánh xong rút ra
    if (p.the < 50 && d < 2.5 && Math.random() < dt * hayRa * 3 && luot(p, [-u[0], -u[1]])) return;
    if (d > 4 && Math.random() < dt * hayRa * 4) { luot(p, u); return; }     // xa quá: lướt áp vào
    const dangDanh = P.filter(o => o.phe && (o.don || o.gong)).length, duocDanh = S.nghi <= 0 && dangDanh < (soDich > 3 ? 2 : 1);      // cùng lúc chỉ một tên ra đòn (đông hơn 3: hai)
    if (p.the < 33) { if (d < CF.dich.cho) p.mv = [-u[0], -u[1]]; return; }
    if (!duocDanh) {                                                       // chờ lượt: đứng vòng ngoài, lượn quanh
      const lech = d - CF.dich.cho;
      p.mv = lech > .4 ? u : lech < -.4 ? [-u[0] + ng[0] * .4, -u[1] + ng[1] * .4] : [ng[0] * .55, ng[1] * .55];
      return;
    }
    const sanCo = ['c1', 'c2', 'c3'].filter(o => { const C = ky(p, o).C; if (p.hoi[o] > 0 || p.nl < C.nl) return false; return C.lao ? d > 2.2 && d < CF.luotXa : d < C.tam - .4; });
    if (sanCo.length && Math.random() < (d > tam - .3 ? dt * L.chieu * 4 : L.chieu)) { ra(p, (S.biDo && sanCo.find(o => ky(p, o).C.vang)) || sanCo[Math.floor(Math.random() * sanCo.length)], u); S.nghi = nghi(); return; }
    if (d > tam - .3) { p.mv = [u[0] + ng[0] * .2, u[1] + ng[1] * .2]; return; }
    if (CF.gong.bat && Math.random() < L.gong && gio_ >= p.nghiTrang) { batGong(p, benNgau()); S.nghi = nghi(); return; }
    ra(p, benNgau(), u); S.nghi = nghi();
  }

  // ---------- một khung
  const huongCon = () => {                                                // hướng ngắm của bạn: con trỏ, không có chuột thì địch gần nhất
    const t = chuot.co && san.chiDat(chuot.x, chuot.y);
    if (t) { const l = Math.hypot(t[0] - ta.x, t[1] - ta.z); if (l > .2) return [(t[0] - ta.x) / l, (t[1] - ta.z) / l]; }
    const m = P.filter(o => o.phe && song(o)).sort((a, b) => dai(ta, a) - dai(ta, b))[0];
    return m ? huong(ta, m) : ta.aim;
  };
  const ngam = (tam = 3) => {                                                    // hỗ trợ ngắm: địch gần lệch dưới 40° thì quay đúng vào nó
    const u = huongCon(), c = Math.cos(40 * Math.PI / 180);
    const m = P.filter(o => { if (!o.phe || !song(o) || dai(ta, o) > tam) return false; const v = huong(ta, o); return v[0] * u[0] + v[1] * u[1] > c; }).sort((a, b) => dai(ta, a) - dai(ta, b))[0];
    return m ? huong(ta, m) : u;
  };
  const hai = (duong, am) => Math.sign((giu[duong] || 0) - (giu[am] || 0));   // giữ lại thứ tự bấm: hai phím đối nhau thì phím sau thắng
  const huongGiu = () => [hai('d', 'a'), hai('s', 'w')];
  function buoc(dt) {
    gio_ += dt; rung = Math.max(0, rung - dt * 4);
    if (!xong) {
      P.forEach(p => { p.mv = [0, 0]; });
      ta.mv = huongGiu();
      if (ranh(ta)) quay_(ta, huongCon());
      const gan = P.filter(o => o.phe && song(o) && dai(ta, o) < 3.6 && ((o.don && !o.don.da) || o.gong)).sort((a, b) => dai(ta, a) - dai(ta, b))[0];
      const lui = !!gan && !ta.gong && (() => { const u = huong(ta, gan), l = Math.hypot(...ta.mv); return l > .1 && (ta.mv[0] * u[0] + ta.mv[1] * u[1]) < -.35 * l; })();
      datDo(ta, lui || (gio_ < ta.thuSau && !ta.don));                                                       // đang bị đánh mà lùi ra xa: vào thế đỡ (lúc khác đi bình thường)
      if (ta.gong) quay_(ta, huongCon());
      const n = ta.nho;                                                    // lệnh bấm sớm: làm ngay khi được
      if (n && (gio_ > n.han || thu_(n.k))) ta.nho = null;
      const c = ta.cho;                                                    // nút đánh: còn giữ thì gồng, đã nhả thì đánh
      if (c) {
        if (batDauDuoc(ta)) { ta.cho = null; if (c.nha || !CF.gong.bat) ra(ta, c.ben, ngam(), c.ben, c.nha); else { batGong(ta, c.ben); ta.gong.tu = c.tu; } }
        else if (c.nha && gio_ > c.han) ta.cho = null;
      }
      P.forEach(p => { if (p.phe && song(p)) may_(p, dt); });
    }
    for (const p of P) {
      const dungH = gio_ < p.dung;                                          // đứng hình: hoạt ảnh và phần thu đòn dừng lại
      if (dungH && p.don) { p.don.het += dt; if (!p.don.da) { p.don.luc += dt; if (p.don.gongLao) p.don.gongLao += dt; } }
      p.t += dungH ? 0 : dt * (p.don && !(p.phe && p.don.da && p.don.tu) ? p.don.toc : 1); p.tgNoi += dt; p.khoa -= dt; p.chop -= dt;
      for (const k in p.hoi) p.hoi[k] -= dt;
      p.lam -= dt;
      if (p.het) continue;
      if (p.chay && !xong) { p.mau -= p.chay.dps * dt; if ((p.chay.con -= dt) <= 0) p.chay = null; if (p.mau <= 0) { p.mau = 0; p.chay = null; loai_(p); continue; } }
      if (p.choangThe) { if (gio_ >= p.choangThe) { p.choangThe = 0; p.the = CF.giao.sauKhung; p.thuSau = gio_ + CF.giao.thuSau; if (p === ta) { p.nho = null; p.cho = null; } } } else if (gio_ >= p.hoiSau) p.the = Math.min(CF.the, p.the + CF.hoiThe * dt); p.nl = Math.min(CF.nl, p.nl + CF.hoiNl * dt);
      if (p.do_) { const g = [].concat(DONG.do_.cham)[0]; if (p.t > g) p.t = g; }
      if (p.don && gio_ < p.don.gongLao) { const g = chamCua(p.ten)[0] * .35; if (p.t > g) p.t = g; }   // giữ thế tụ
      if (p.gong) { const g = chamCua(p.ten)[0] * .45; if (p.t > g) p.t = g; }     // giữ tư thế vung
      if (p.don) {
        const n = p.don;
        if (n.da && conNhat(n) && gio_ - n.luc >= .04) {                    // sang nhát kế của chiêu
          if (n.dem && n.dem.length) n.luc += n.dem.shift();
          else { const [a, giay] = n.tiep.shift(); dat(p, a); n.toc = chamCua(a)[0] / giay; n.luc = gio_ + giay; }
          n.da = false;
        }
        if (!n.da && gio_ >= n.luc) { n.da = true; if (n.C.khi) kinh.push({ x: p.x, z: p.z, ux: p.aim[0], uz: p.aim[1], tam: n.C.tam, tuoi: 0 }); giai(p); }
        if (p.don === n && gio_ >= n.het) { p.don = null; p.hetChuoi = gio_ + .35; dat(p, 'thu'); }
      }
      // đi
      const l = Math.hypot(...p.mv), di = !xong && !p.don && p.khoa <= 0 && gio_ >= p.ke && gio_ >= p.luotDen && l > .1, dangDi = p.ten === 'di' || p.ten.startsWith('di__');
      if (di) {
        const toc = (p.phe ? CF.dich.di : CF.di) * (p.do_ ? CF.diDo : 1) * (p.gong ? CF.gong.di : 1) * tocR(p) * (p.lam > 0 ? .5 : 1) * Math.min(1, l) / l * dt;
        p.x += p.mv[0] * toc; p.z += p.mv[1] * toc;
        if (p === ta && !p.do_ && !p.gong && !chuot.co) quay_(p, [p.mv[0] / l, p.mv[1] / l]);
        if (!p.do_ && !p.gong) { if (!dangDi) dat(p, 'di'); if (p.mv[0] * p.mat < -.3 * l) p.t = Math.max(0, p.t - 2 * dt) || dai_dong(p.ten) - dt; }    // lùi: chạy ngược bước
      } else if (dangDi) dat(p, 'thu');
      else if (l > .1 && p === ta && p.don && p.don.loai === 'nhanh') { const toc = CF.di * CF.diDanh / Math.max(1, l) * dt; p.x += p.mv[0] * toc; p.z += p.mv[1] * toc; }
    }
    for (const p of P) {
      if (p.luot && p.luot.cho !== undefined) {                              // hết tụ: chốt hướng rồi phóng
        if (!p.don) p.luot = null;
        else if (gio_ >= p.don.gongLao) {
          quay_(p, p.phe ? huong(p, ta) : ngam());
          const m = P.filter(o => o.phe !== p.phe && song(o) && trongCung(p, o, CF.luotXa + 1, 60)).sort((a, b) => dai(p, a) - dai(p, b))[0];
          const xa = m ? Math.max(0, Math.min(CF.luotXa, dai(p, m) - 1)) : CF.luotXa, g = p.luot.cho;
          p.luot = { x: p.aim[0] * xa / g, z: p.aim[1] * xa / g, con: g };
        }
      }
      if (p.luot && p.luot.cho === undefined) { const u = Math.min(dt, p.luot.con); p.x += p.luot.x * u; p.z += p.luot.z * u; if ((p.luot.con -= u) <= 0) p.luot = null; }
      const M = DONG[p.ten]; if (!p.het && M && !M.giu && !M.lap && !p.don && p.khoa <= 0 && gio_ >= p.dung && !p.do_ && !p.gong && p.t > dai_dong(p.ten)) dat(p, 'thu');
    }
    // không lồng vào nhau, không ra ngoài sân
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j]; if (a.het || b.het) continue;
      const l = dai(a, b); if (l >= CF.gan) continue;
      const u = l > .01 ? huong(a, b) : [1, 0], m = (CF.gan - l) / 2; a.x -= u[0] * m; a.z -= u[1] * m; b.x += u[0] * m; b.z += u[1] * m;
    }
    for (const p of P) { const r = Math.hypot(p.x, p.z); if (r > BK) { p.x *= BK / r; p.z *= BK / r; } }
    bao.forEach(z => z.tuoi += dt); bao = bao.filter(z => z.tuoi < .9); fxTrang(dt);
    kinh.forEach(z => z.tuoi += dt); kinh = kinh.filter(z => z.tuoi < .34);
  }

  // ---------- vẽ một người vào ảnh riêng
  function veNguoi(p) {
    const M = DONG[p.ten];
    let T = p.t; if (p.het && M) T = Math.min(T, M.k[M.k.length - 1][0]);
    let s = tuThe(p.ten, T);
    s = { ...s, gx: 0 };                                                   // chỗ đứng do sân quyết, không theo bước lao trong động tác
    const tn = p.don ? .08 : .14;
    if (p.tuDau && p.tgNoi < tn) s = noi(p.tuDau, s, EM.muot(p.tgNoi / tn));
    p.cuoi = s;
    p.nv.chanNgang = null; p.nv.vuKhi = (M || {}).vk || (DONG[p.thu] || {}).vk; p.nv.doiTay = p.mat < 0;
    const S = p.nv.tinh(s, 0); S.lop = lopTai(p.ten, T);
    ve.bat({ s: SC, ox: AX - SC * GIUA * p.mat, oy: AY - DAT * SC, lat: p.mat < 0 }, false);
    const xoay = xoayMat(p.ten, T, s);
    if (xoay && p.nv.coMat(xoay.ten)) p.nv.veMat(S, xoay.ten, xoay.rong, { kiem: true, nhay: s.nhay, chan: xoay.chan, khung: xoay.khung, w: xoay.w });
    else p.nv.ve(S, { kiem: p.vk !== 'quyen' && !(M || {}).tay_khong, nhay: s.nhay });
    p.g.clearRect(0, 0, W, H); p.g.drawImage(cN, 0, 0);
    fxDon(p, S, p.vk !== 'quyen' && !(M || {}).tay_khong);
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
  const TEN_CAP = { de: 'dễ', thuong: 'thường', kho: 'khó', ratkho: 'rất khó' };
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
  const thu_ = k => k === 'gat' ? (quay_(ta, ngam()), gat(ta)) : k === 'ne' ? (ta.mv = huongGiu(), ne(ta)) : ra(ta, k, ngam(k[0] === 'c' ? Math.max(3, ky(ta, k).C.tam) : 3));
  const lenh = k => { ta.nho = thu_(k) ? null : { k, han: gio_ + CF.nho }; };
  const nhanLuc = {};
  const bam = (k, co) => {
    if ('wasd'.includes(k)) {
      giu[k] = co ? ++sttPhim : 0;
      if (co) { const nho = ta.bamTruoc || (ta.bamTruoc = {}); if (gio_ - (nho[k] ?? -9) <= CF.luot.nhay && luot(ta, huongGiu())) nho[k] = -9; else nho[k] = gio_; }   // nhớ theo người: đánh lại là quên
    }
    else if (k === 'nhanh' || k === 'nang') {                             // nhấn: chờ đánh · giữ: gồng · nhả: ra đòn
      giu[k] = co;
      const kia = k === 'nhanh' ? 'nang' : 'nhanh';
      if (CF.gat.bat && co && giu[kia] && gio_ - (nhanLuc[kia] ?? -9) <= CF.gat.cungLuc) { ta.cho = null; lenh('gat'); return; }   // hai chuột cùng lúc: gạt
      if (co) nhanLuc[k] = gio_;
      if (co) { if (!ta.gong) ta.cho = { ben: k, tu: gio_, nha: 0, han: gio_ + CF.nho }; }
      else if (ta.gong && ta.gong.ben === k) thaGong(ta, ngam());
      else if (ta.cho && ta.cho.ben === k) { ta.cho.nha = Math.max(.001, gio_ - ta.cho.tu); ta.cho.han = gio_ + CF.nho; }
    }
    else if (co && k[0] === 'v') dungVat(ta, +k[1]); else if (co) lenh(k);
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
  addEventListener('blur', () => { for (const k in giu) giu[k] = false; if (ta) { ta.gong = ta.cho = null; dat(ta, 'thu'); } });
  function hienKet() {
    if (!xong) return;
    const o = $('#ket');
    o.innerHTML = `<div>${xong.thang ? 'Bạn thắng' : 'Bạn thua'}</div>`;
    const nut = (chu, f) => { const b = document.createElement('button'); b.textContent = chu; b.onclick = f; o.appendChild(b); };
    nut('Đấu lại', moi);
    if (parent !== window) nut('Về thôn', () => parent.postMessage({ kieu: 'dau_tay', thang: xong.thang, mau: ta.mau / ta.mauMax }, '*'));
    else for (const n of [1, 3, 5]) nut(`Đấu ${n} địch`, () => { soDich = n; moi(); });
  }

  // ---------- dựng hình một khung
  const thanhDau = [], chuDiv = [];
  const lay = (ds, i, cha, tao_) => ds[i] || (ds[i] = $(cha).appendChild(tao_()));
  const div = (lop, html = '') => () => { const e = document.createElement('div'); e.className = lop; e.innerHTML = html; return e; };
  const QUAT = Math.PI / 180;
  function dung3D(dt) {
    san.batDau(); san.theo(ta.x, ta.z, rung, dt);
    kinh.forEach(z => {                                                    // trăng khuyết lao đi, kéo vệt mờ
      for (let i = 0; i < 4; i++) { const d = Math.min(z.tam, z.tuoi / .26 * z.tam) - i * .55; if (d < 0) continue; san.vung(z.x + z.ux * (d - 1.3), z.z + z.uz * (d - 1.3), z.ux, z.uz, 1.3, 1.7 - i * .2, i ? 0x8fd8ff : 0xf2fdff, (.85 - i * .2) * Math.min(1, (.34 - z.tuoi) / .1)); }
    });
    bao.forEach(z => { if (z.no && z.tuoi < .75) { const u = (z.tuoi - .55) / .2; san.vung(z.p.x, z.p.z, 1, 0, .35 + u * 1.3, 6.28, 0xffc640, .7 * (1 - u)); } });   // vòng nổ lúc giao thủ
    if (song(ta)) san.vung(ta.x, ta.z, ta.aim[0], ta.aim[1], .95, .7, 0x2f6f66, .5);             // mũi ngắm
    let nb = 0, nc = 0;
    for (const p of P) {
      veNguoi(p);
      const n = p.don, xanh = !!(n && n.tu && !n.vang && !n.da), vang = !!(n && n.vang && !n.da), lau = p.gong ? gio_ - p.gong.tu : 0;
      p.hinh.cap(p.x, p.z, p.chop > 0 ? [2.2, 1, .9] : p.het ? [.6, .6, .6] : (vang && n.gong) || lau >= CF.gong.day ? [2.4, 1, .2] : vang ? [2.3, 1.7, .25] : lau > .15 ? [1.5, 1.15, .7] : xanh ? [.7, 1.3, 2.6] : [1, 1, 1], !p.het);
      if (p.gong && !p.het) san.vung(p.x, p.z, p.aim[0], p.aim[1], .4 + .5 * Math.min(1, lau / CF.gong.day), 6.28, 0xe0661a, .45);
      if (vang) san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, n.gong ? 0xe0661a : 0xe0a300, .4);    // gồng (cam) và chiêu vàng: luôn thấy
      else if (xanh && thayDon()) {
        san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0x2f7fd0, p.phe ? .45 : .2);
        if (p.phe) san.vung(p.x, p.z, p.aim[0], p.aim[1], .75, 6.28, 0x58b4ff, .4);
      }
      if (n && n.C.to && (n.da ? gio_ - n.luc < .28 : true)) {              // công pháp: màu nguyên tố dưới đất
        const f = n.da ? 1 - (gio_ - n.luc) / .28 : 0;
        if (n.da) san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, n.C.to, .7 * f);
        else san.vung(p.x, p.z, p.aim[0], p.aim[1], .6, 6.28, n.C.to, .55);
      }
      if (n && p.phe && !n.da && !n.tu && !n.vang && thayDon()) {                                            // vùng đỏ: đòn địch sắp quét, đầy dần tới lúc chạm
        const f = 1 - Math.max(0, n.luc - gio_) / Math.max(.01, n.cham / n.toc);
        san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0xa8321f, .14); san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam * Math.max(.05, f), n.C.cung * QUAT, 0xa8321f, .26);
      } else if (n && !p.phe && n.da && gio_ - n.luc < .16) san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0xfff6dc, .55 * (1 - (gio_ - n.luc) / .16));   // vệt quét đòn của bạn
      if (!p.phe || p.het) continue;
      const e = lay(thanhDau, nb++, '#tren_dau', div('dau', '<b></b><div class="thanh"><i></i></div><div class="thanh t"><i></i></div><div class="thanh g"><i></i></div>')), [sx, sy] = san.chieu(p.x, 2.15, p.z);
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
    $('.tren b').textContent = `${tenDich}: còn ${P.filter(p => p.phe && !p.het).length} / ${soDich}`;
    ['c1', 'c2', 'c3'].forEach(k => { const e = $(`[data-k="${k}"]`), h = ta.hoi[k]; const K = ky(ta, k); e.disabled = h > 0 || ta.nl < K.C.nl; e.firstChild.textContent = K.ten; e.querySelector('small').textContent = h > 0 ? h.toFixed(1) + 's' : PHIMC[k]; });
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
  window.DAU = { ra,  CF, san, dung: false, get P() { return P; }, get ta() { return ta; }, get xong() { return xong; }, get gio() { return gio_; }, bam, buoc, ve: dung3D, moi: n => { if (n) soDich = n; moi(); }, doiVk, doiCap, doiGoi, doiChon, CHON, chuot };
  batDau = () => {};
  let truoc_ = 0;
  vong = function vongDau(luc_) {                                         // thay vòng lặp của trang xương
    const dt = Math.min(.05, (luc_ - truoc_) / 1000 || 0); truoc_ = luc_;
    if (!window.DAU.dung) { if (dungHinh > 0) dungHinh -= dt; else buoc(dt); dung3D(dt || .016); }
    requestAnimationFrame(vongDau);
  };
  window.focus();
}
