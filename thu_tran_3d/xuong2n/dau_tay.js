// Đấu tự điều khiển (tran_vo_hiep.html?dau) — the_gioi/122. Nhìn chéo từ trên, đi tự do, một người đấu nhiều địch.
// Luật đấu tính trên mặt đất (mét); bộ xương 2D chỉ để vẽ dáng từng người, quay mặt trái / phải. Mọi số là TẠM, gom trong CF.
// ?dau&n=3&a=quyen&b=quyen&mau=1&luc=1&giap=1&ten=Tráng đinh&chieu=hoa,loi,bo&nt=xich&ntd=thiet&cs=1.5&cd=phap   (n: số địch · mau: máu còn của bạn 0..1 · luc / giap: công bạn / công địch)
// WASD đi · chuột trái đánh (giữ: đánh liền) · chuột phải đỡ · Space né · Q E R chiêu · 1 2 vật phẩm.
// Luật (2026-12-13): đỡ nhận 25 % (chiêu 35 %) · hai bên cùng đánh thì GIAO THỦ (mỗi bên 25 %, trừ Thế; hết Thế trước bị đánh bật)
// · trúng đòn không đỡ thì mất cả máu lẫn Thế (Thế cạn chỉ bị bật ở lần giao thủ sau) · vận chiêu có giáp · nhanh hơn thì thấy đòn.
async function dauTay() {
  const q = new URLSearchParams(location.search), so = (k, m) => (q.has(k) ? +q.get(k) : m);
  const CF = {
    mau: 100, the: 100, nl: 100, hoiThe: 12, hoiNl: 6, neMien: [0, .42], neHoi: 1,
    di: 3.4, diDo: .35, neXa: 2.2, neGiay: .22, luotXa: 3.6, luotGiay: .22, gan: 1, buocDanh: .25, day: .35,
    dich: { di: 2.5, mauNhom: .65, heNhom: .55, cho: 2.6, heVk: 1.25 },        // nhiều địch: mỗi tên máu ít, đánh nhẹ
    baoTruoc: .5,
    doThuong: .25, doChieu: .35,                                           // đỡ: phần sát thương còn nhận (không đánh bật)
    doThe: .5,                                                              // đỡ cũng tụt Thế: bằng ngần này một lần giao thủ; cạn thì người đỡ bị bật
    biDo: .35,                                                              // đòn thường bị đỡ: thôi thu đòn (đỡ / né được ngay) nhưng chừng này giây chưa đánh lại
    giao: { cua: .15, the: 34, theChieu: 60, khung: .25, sauKhung: 60, ngungHoi: 2 },    // giao thủ: hai đòn cùng loại chạm lệch dưới `cua` giây · the: Thế mất mỗi lần giao thủ hoặc trúng đòn · ngungHoi: sau đó Thế ngừng hồi
    giapChieu: .25, tocKep: [.8, 1.25], thayTu: 1.15,                       // giáp khi vận chiêu (× máu tối đa) · kẹp tỉ số tốc · tỉ số từ đó thấy đòn
    // mau: máu khi trúng · nl: nội lực tốn · hoi: hồi (giây) · tam: tầm (m) · cung: góc quét (độ)
    don: {
      nhanh: { mau: 12, tam: 1.5, cung: 120 }, c1: { nl: 30, mau: 32, hoi: 8, tam: 1.8, cung: 110, lao: 1 },
      c2: { nl: 30, mau: 30, hoi: 9, tam: 1.9, cung: 100 }, c3: { nl: 40, mau: 38, hoi: 12, tam: 2.3, cung: 210 }
    },
    // nhịp của BẠN (giây thật): ra = bấm → chạm · thuDon = thu sau khi chạm · noiSom = sau khi chạm bao lâu thì nối đòn mới
    ra: { nhanh: .22, c1: .32, c2: .38, c3: .46 }, thuDon: .22, noiSom: .08, hetChuoi: .15,   // hetChuoi: nhát cuối chuỗi thu lâu thêm, không nối
    nho: .35, dungHinh: .055, diDanh: .35,
    xanh: { raDich: .55 },                                                  // chiêu của địch: ít nhất bấy lâu mới chạm
    tru: { trong: 1 },                                                     // địch ăn liền nhiều nhát trong `trong` giây thì trụ vững (số nhát theo mức)
    // ba mức máy. do: đỡ · dap: đánh đáp (giao thủ) · ne: né · xanh: trước chiêu · nghi: nghỉ giữa hai lượt
    // mau: máu địch · tru: ăn liền quá mấy nhát thì trụ vững · chieu: tỉ lệ ra chiêu · nhip: tốc độ ra đòn · he: lực · phat: chộp lúc bạn thu đòn
    cap: {
      de: { doLai: .4, mau: .85, tru: 3, do: .12, dap: .1, ne: .15, xanh: { do: .15, ne: .2 }, nghi: [1.1, 1.2], chieu: .18, nhip: .9, he: .8, phat: 0 },
      thuong: { doLai: .7, mau: 1, tru: 2, do: .2, dap: .3, ne: .2, xanh: { do: .35, ne: .35 }, nghi: [.45, .6], chieu: .3, nhip: 1.25, he: 1, phat: .45 },
      kho: { doLai: .9, mau: 1.3, tru: 1, do: .25, dap: .45, ne: .25, xanh: { do: .45, ne: .4 }, nghi: [.2, .35], chieu: .4, nhip: 1.4, he: 1.3, phat: .9 }
    },
    // chiêu chọn được (3 ô Q E R). vo: chiêu võ theo binh khí (số ở don / donVk) · còn lại là công pháp (the_gioi/25a), đứng tại chỗ
    // hieu: chay [máu mỗi giây, giây] · te: tê liệt (giây) · lam: chậm (giây) · day: hất lùi (m)
    ky: {
      luot: { vo: 'c1' }, xoay: { vo: 'c2' }, bo: { vo: 'c3' },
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
    donVk: { kiem: { nhanh: { tam: 1.8, mau: 13 }, c2: { cung: 360, tam: 2.1, mau: 28 }, c3: { tam: 1.9, cung: 150, mau: 40, lao: 1 } } },
    vat: [{ ten: 'Kim sang dược', mau: 25, so: 2 }, { ten: 'Hồi khí tán', nl: 50, so: 2 }], dungVat: .6,
    bo: {
      quyen: { nhanh: ['gd_dam_truoc', 'gd_dam_sau', 'gd_moc_ngang'], c1: ['gd_luot_dam', 'Lướt đấm'], c2: ['gd_da_thang', 'Đạp phá thế'], c3: ['gd_bo', 'Bổ sơn'] },
      kiem: { nhanh: ['kd_cheo_xuong', 'kd_cheo_len', 'kd_dam_giua'], c1: ['kd_luot_chem', 'Lướt chém'], c2: ['kd_xoay', 'Xoay người chém'], c3: ['kd_nhay_bo', 'Nhảy bổ'] },
      gay: { nhanh: ['gay_diem_cao', 'gay_thuc', 'gay_quet_giua'], c1: ['gay_luot', 'Lướt côn'], c2: ['gay_xoay', 'Múa côn'], c3: ['gay_bo', 'Bổ côn'] }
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
  const CHON = { chieu: ['luot', 'xoay', 'bo'], nt: 'khong', ntd: 'khong', cs: 1, cd: 'vo' };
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
      mauMax: Math.round(CF.mau * (phe ? CF.cap[CAP].mau * (soDich > 1 ? CF.dich.mauNhom : 1) : 1)), the: CF.the, hoiSau: 0, nl: CF.nl, giap: 0, hoi: { c1: 0, c2: 0, c3: 0 }, vat: CF.vat.map(v => v.so),
      don: null, choang: 0, neHoi: 0, lien: 0, hanLien: 0, chay: null, lam: 0, chuoi: 0, hetChuoi: 0, do_: false, doTu: -9, neTu: -9, khoa: 0, chanDanh: 0, mv: [0, 0], luot: null, het: false, chop: 0, ai: { nghi: .6 + Math.random(), ben: Math.random() < .5 ? -1 : 1, doi: 0 }
    };
    const c = CF.nt[phe ? CHON.ntd : CHON.nt].cs;
    p.cs = phe ? 1 : CHON.cs;                                             // chênh chỉ số (cảnh giới): nhân công, thủ, máu và lực đánh Thế
    p.cong = (1 + (c.tan_cong || 0)) * p.cs; p.chiu = (1 + (c.phong_ngu || 0)) * p.cs; p.toc = p.cs * (1 + (c.toc_do || 0));
    p.hoiC = 1 + (c.noi_cong || 0); p.hoiN = 1 + (c.ne_tranh || 0); p.mauMax = Math.round(p.mauMax * (1 + (c.khi_huyet || 0)) * p.cs);
    p.chieu = !phe ? CHON.chieu : CHON.cd === 'phap' ? ['luot', ...PHAP.slice().sort(() => Math.random() - .5).slice(0, 2)] : ['luot', 'xoay', 'bo'];
    p.mau = p.mauMax; p.hinh = san.nguoi(anh, W, H, AX, AY, PXM, phe ? 0xa3372a : 0x2f6f66);
    dat(p, 'thu'); return p;
  }
  function dat(p, ten) {
    const d = p.thu, t = ten === 'thu' ? d : DONG[ten].vk || d === 'thu' ? ten : doiTay(ten, d);
    p.tuDau = p.cuoi; p.tgNoi = 0; p.ten = t; p.t = 0;
  }
  const nhan = (p, chu, mau, y = 0) => bao.push({ p, chu, mau, y, tuoi: 0 });
  const ranh = p => !xong && song(p) && !p.don && p.khoa <= 0;
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const tocR = p => kep(p.toc / (p.phe ? ta.toc : (P[1] || p).toc), CF.tocKep[0], CF.tocKep[1]);   // nhanh hơn đối thủ bao nhiêu
  const thayDon = () => goiY === 'luon' || (goiY === 'toc' && tocR(ta) >= CF.thayTu);
  function moi() {
    P.forEach(p => p.hinh.bo()); gio_ = 0; xong = null; bao = []; rung = 0;
    for (const k in giu) giu[k] = false;
    const ket = document.getElementById('ket'); if (ket) ket.innerHTML = '';
    ta = tao(0, 0, 1.5); ta.mau = Math.round(ta.mauMax * so('mau', 1)); P = [ta];
    for (let i = 0; i < soDich; i++) { const a = -Math.PI / 2 + (i - (soDich - 1) / 2) * .62; P.push(tao(1, Math.cos(a) * 4, 1.5 + Math.sin(a) * 4)); }
    san.lamLai();
  }

  // ---------- hành động
  // bạn đã chạm đòn đủ lâu thì được cắt phần thu để ra việc khác
  const catDuoc = p => p === ta && p.don && p.don.da && !p.don.cuoiChuoi && gio_ - p.don.luc >= CF.noiSom;
  const cauDon = (p, loai) => ({ ...CF.don[loai], ...((CF.donVk[p.vk] || {})[loai]) });
  const ky = (p, o) => { const K = CF.ky[p.chieu[+o[1] - 1]]; return K.vo ? { C: cauDon(p, K.vo), anim: CF.bo[p.vk][K.vo][0], ten: CF.bo[p.vk][K.vo][1] } : { C: K, anim: K.anim, ten: K.ten }; };
  function ra(p, loai, aim) {
    const ngatThuong = p === ta && loai !== 'nhanh' && p.don && p.don.loai === 'nhanh';   // chiêu được ưu tiên: ngắt đòn thường
    if (xong || !song(p) || p.khoa > 0 || gio_ < p.chanDanh || (p.don && !ngatThuong && !catDuoc(p))) return false;
    const Y = loai === 'nhanh' ? null : ky(p, loai), C = Y ? Y.C : cauDon(p, loai), B = Y ? [Y.anim, Y.ten] : CF.bo[p.vk][loai];
    if (C.hoi && (p.hoi[loai] > 0 || p.nl < C.nl)) return false;
    if (p.do_) { if (p !== ta) return false; p.do_ = false; }
    let ten = B[0];
    if (loai === 'nhanh') { if (gio_ > p.hetChuoi) p.chuoi = 0; ten = B[p.chuoi % B.length]; p.chuoi++; }
    if (!DONG[ten]) return false;
    if (aim) quay_(p, aim);
    if (C.hoi) { p.hoi[loai] = C.hoi / p.hoiC; p.nl -= C.nl; p.giap = p.mauMax * CF.giapChieu; }
    p.don = null; dat(p, ten);
    const xanh = loai !== 'nhanh', cham = chamCua(ten)[0];
    const toi = (p.phe ? Math.max(cham / CF.cap[CAP].nhip, xanh ? CF.xanh.raDich : 0) : CF.ra[loai]) / tocR(p) * (p.lam > 0 ? 1.3 : 1);     // bao lâu nữa thì chạm
    p.don = { loai, tu: xanh, C, cham, da: false, toc: cham / toi, luc: gio_ + toi, het: p.phe ? gio_ + Math.min(dai_dong(p.ten), cham + .32) + (toi - cham) : gio_ + toi + CF.thuDon };
    if (loai === 'nhanh' && !p.phe && p.chuoi % B.length === 0) { p.don.cuoiChuoi = true; p.don.het += CF.hetChuoi; }
    p.hetChuoi = p.don.het + .35;
    const lao = xanh && C.lao;
    let xa = CF.buocDanh;                                                 // mỗi đòn nhích tới một bước
    if (lao) {                                                            // chiêu lướt / nhảy: lao tới mục tiêu trước mặt rồi đánh
      const m = P.filter(o => o.phe !== p.phe && song(o) && trongCung(p, o, CF.luotXa + 1, 60)).sort((a, b) => dai(p, a) - dai(p, b))[0];
      xa = m ? Math.max(0, Math.min(CF.luotXa, dai(p, m) - 1)) : CF.luotXa;
    } else if (C.dung || P.some(o => o.phe !== p.phe && song(o) && trongCung(p, o, 1.1, C.cung))) xa = 0;
    const g = lao ? (p.phe ? CF.luotGiay : toi) : .12;
    p.luot = xa > 0 ? { x: p.aim[0] * xa / g, z: p.aim[1] * xa / g, con: g } : null;
    if (C.hoi && (!p.phe || thayDon())) nhan(p, B[1], '90,60,30');
    return true;
  }
  const quay_ = (p, aim) => { p.aim = aim; if (Math.abs(aim[0]) > .15) p.mat = aim[0] > 0 ? 1 : -1; };
  const trongCung = (a, b, r, cung) => { const d = dai(a, b); if (d > r) return false; const u = huong(a, b); return d < .5 || u[0] * a.aim[0] + u[1] * a.aim[1] >= Math.cos(cung * Math.PI / 360); };
  function ne(p) {
    const duoc = p === ta ? !xong && song(p) && p.khoa <= 0 : ranh(p);
    if (!duoc || gio_ < p.neHoi) return false;
    p.don = null; p.neTu = gio_; p.neHoi = gio_ + CF.neHoi / p.hoiN / tocR(p); p.do_ = false; p.khoa = p === ta ? .26 : .4; dat(p, 'ne');
    const l = Math.hypot(...p.mv), h = l > .1 ? [p.mv[0] / l, p.mv[1] / l] : [-p.aim[0], -p.aim[1]];    // không bấm hướng: bật lui
    p.luot = { x: h[0] * CF.neXa / CF.neGiay, z: h[1] * CF.neXa / CF.neGiay, con: CF.neGiay };
    return true;
  }
  function datDo(p, co) {
    if (co && (catDuoc(p) || (p === ta && p.khoa <= 0 && p.don && p.don.loai === 'nhanh' && !p.don.da))) p.don = null;   // đỡ cắt được đòn thường của mình
    if (co && !p.do_ && ranh(p)) { p.do_ = true; p.doTu = gio_; dat(p, 'do_'); }
    else if (!co && p.do_) { p.do_ = false; dat(p, 'thu'); }
  }
  function dungVat(p, k) {
    const o = CF.vat[k]; if (!ranh(p) || p.do_ || p.vat[k] <= 0) return;
    p.vat[k]--; p.khoa = CF.dungVat;                                       // đang dùng: không đánh, không đỡ được
    if (o.mau) { p.mau = Math.min(p.mauMax, p.mau + o.mau); nhan(p, '+' + o.mau, '60,120,70'); }
    if (o.nl) { p.nl = Math.min(CF.nl, p.nl + o.nl); nhan(p, '+' + o.nl + ' nội lực', '60,100,140'); }
  }
  function loai_(p) {                                                     // ra khỏi trận: nằm xuống
    p.het = true; p.don = null; p.do_ = false; p.luot = null; dat(p, 'nga');
    if (!xong && (p === ta || P.every(o => !o.phe || o.het))) { xong = { thang: p !== ta }; setTimeout(hienKet, 600); }
  }
  const day = (p, u, m) => { p.luot = { x: u[0] * m / .1, z: u[1] * m / .1, con: .1 }; };

  // đánh bật: mất đòn, lùi lại, một lúc không ra đòn được
  function bat(p, giay) { p.don = null; p.do_ = false; dat(p, 'trung'); p.khoa = Math.max(p.khoa, giay); day(p, [-p.aim[0], -p.aim[1]], CF.day * 1.4); }
  const heSo = a => a.phe ? giap * (soDich > 1 ? CF.dich.heNhom : 1) * (a.vk === 'quyen' ? 1 : CF.dich.heVk) * CF.cap[CAP].he : luc;
  const satThuong = (a, b, C) => Math.max(1, Math.round(C.mau * heSo(a) * a.cong / b.chiu));
  function tru_(p, mau, chu) { p.mau -= mau; nhan(p, chu || '−' + mau, '170,40,30'); if (p.mau <= 0) { p.mau = 0; loai_(p); } }

  // hai đòn cùng loại gặp nhau: mỗi bên nhận như đỡ và mất Thế; ai hết Thế thì bị đánh bật
  function giaoThu(a, b) {
    const A = a.don, B = b.don, ben = [[b, a, A], [a, b, B]].map(([nhanDon, raDon, d]) => [nhanDon, Math.max(1, Math.round(satThuong(raDon, nhanDon, d.C) * (d.tu ? CF.doChieu : CF.doThuong))), (d.tu ? CF.giao.theChieu : CF.giao.the) * raDon.cs / nhanDon.cs]);
    B.da = true; B.luc = gio_; rung = .6; dungHinh = .08; nhan(a, 'GIAO THỦ', '150,100,20', 1.5);
    for (const [p, mau, the] of ben) { p.the -= the; p.hoiSau = gio_ + CF.giao.ngungHoi; p.chop = .1; tru_(p, mau); }
    for (const [p] of ben) if (song(p)) {
      if (p.the <= 0) { bat(p, CF.giao.khung); p.the = CF.giao.sauKhung; nhan(p, 'BẬT', '170,40,30', 1); }
      else { const o = p === a ? b : a, u = huong(o, p); day(p, u, CF.day * .5); }
    }
  }

  // đến lúc chạm: mọi địch trong tầm và góc quét đều chịu; mỗi người tự né / giao thủ / đỡ / trúng
  function giai(a) {
    const d0 = a.don, C = d0.C, chieu = !!d0.tu; let biChan = false;
    for (const b of P) {
      if (a.don !== d0) break;                                             // vừa bị đánh bật thì đòn dừng
      if (b.phe === a.phe || !song(b) || !trongCung(a, b, C.tam, C.cung)) continue;
      const tre = gio_ - b.neTu, ve_ = huong(b, a), m = b.don;
      if (tre >= CF.neMien[0] && tre <= CF.neMien[1]) { nhan(b, 'né', '60,110,80'); continue; }
      dungHinh = CF.dungHinh;
      if (m && !m.da && !!m.tu === chieu && m.luc - gio_ <= CF.giao.cua && trongCung(b, a, m.C.tam, m.C.cung)) { giaoThu(a, b); continue; }
      const mau = satThuong(a, b, C), truoc = b.aim[0] * ve_[0] + b.aim[1] * ve_[1] > -.17;   // đỡ chỉ chắn phía trước (±100°)
      if (truoc && b.do_) {
        const chip = Math.max(1, Math.round(mau * (chieu ? CF.doChieu : CF.doThuong))); biChan = biChan || !chieu;
        day(b, [-ve_[0], -ve_[1]], CF.day * .6); b.the = Math.max(0, b.the - (chieu ? CF.giao.theChieu : CF.giao.the) * CF.doThe * a.cs / b.cs); b.hoiSau = gio_ + CF.giao.ngungHoi; tru_(b, chip, 'đỡ −' + chip);
        if (song(b) && b.the <= 0) { bat(b, CF.giao.khung); b.the = CF.giao.sauKhung; nhan(b, 'BẬT', '170,40,30', 1); }   // đỡ tới cạn Thế: bị bật
        if (b.phe) { b.ai.nha = gio_ + .08; b.ai.nghi = 0; }                 // đỡ được thì đánh trả ngay
        continue;
      }
      if (m && m.tu && !m.da) {                                             // đang vận chiêu: giáp đỡ thay, chỉ nhận như đỡ
        b.giap -= mau;
        if (b.giap > 0) { b.chop = .1; const chip = Math.max(1, Math.round(mau * CF.doThuong)); tru_(b, chip, 'giáp −' + chip); continue; }
        nhan(b, 'VỠ GIÁP', '170,40,30', 1);                                 // hết giáp: ăn đủ và bị ngắt
      }
      b.chop = .14; rung = a.phe ? .5 : .35;
      b.the = Math.max(0, b.the - (chieu ? CF.giao.theChieu : CF.giao.the) * a.cs / b.cs); b.hoiSau = gio_ + CF.giao.ngungHoi;   // ăn đòn trọn: tụt Thế như thua một lần giao thủ
      tru_(b, mau);
      if (!song(b)) continue;
      const H = C.hieu || {};
      if (H.chay) b.chay = { dps: H.chay[0] * heSo(a) * a.cong / b.chiu, con: H.chay[1] };
      if (H.lam) b.lam = H.lam;
      if (gio_ > b.hanLien) b.lien = 0; b.lien++; b.hanLien = gio_ + CF.tru.trong;
      const soTru = CF.cap[CAP].tru, tru = b.phe && b.lien > soTru && !chieu && gio_ > b.choang;   // trụ vững: phản công ngay
      if (tru && b.lien === soTru + 1) { b.khoa = 0; b.ai.nghi = 0; nhan(b, 'trụ vững', '110,80,40', 1); }
      if (tru) continue;
      day(b, [-ve_[0], -ve_[1]], C.day || CF.day);
      b.don = null; b.do_ = false; dat(b, 'trung'); b.khoa = Math.max(b.khoa, b.phe ? .38 : .18);
      if (H.te) { b.khoa = Math.max(b.khoa, H.te); b.choang = gio_ + H.te; nhan(b, 'tê liệt', '110,70,190', 1); }
    }
    if (biChan && a.don === d0 && song(a)) { a.don = null; a.chanDanh = gio_ + CF.biDo; dat(a, 'thu'); }   // bị đỡ: thu tay ngay, chưa đánh lại được
  }

  // ---------- máy điều khiển địch
  function may_(p, dt) {
    const S = p.ai; S.nghi -= dt;
    const neRa = () => {                                                   // bật chéo ra khỏi hướng đòn
      const u = huong(ta, p), b = S.ben; p.mv = [u[0] * .5 - u[1] * b, u[1] * .5 + u[0] * b]; const ok = ne(p); if (ok) S.nghi = .15; return ok;
    };
    if (p.do_ && (!ta.don || gio_ > S.nha)) datDo(p, false);
    if (!ranh(p) || p.do_) return;
    const d = dai(p, ta), u = huong(p, ta), ng = [-u[1] * S.ben, u[0] * S.ben], tam = cauDon(p, 'nhanh').tam;
    quay_(p, u);
    if (ta.don && ta.don.da && ta.don !== S.chop && d < tam + .5) { S.chop = ta.don; if (Math.random() < CF.cap[CAP].phat) S.nghi = 0; }   // chộp lúc bạn đang thu đòn
    // phản ứng khi bạn ra đòn nhắm vào mình: chọn một lần cho mỗi đòn
    if (ta.don && ta.don !== S.thay && !ta.don.da && trongCung(ta, p, ta.don.C.tam + .2, ta.don.C.cung)) {
      S.thay = ta.don; const r = Math.random(), c = ta.don.luc, L = CF.cap[CAP];
      const M = ta.don.tu ? { do: L.xanh.do, dap: 0, ne: L.xanh.ne } : gio_ < p.chanDanh ? { do: L.doLai, dap: 0, ne: (1 - L.doLai) / 2 } : L;
      S.pu = r < M.do ? { luc: c - .2, kieu: 'do' } : r < M.do + M.dap ? { luc: gio_, kieu: 'dap' } : r < M.do + M.dap + M.ne ? { luc: c - .12, kieu: 'ne' } : null;
    }
    if (S.pu && gio_ >= S.pu.luc) {
      const k = S.pu.kieu; S.pu = null;
      if (k === 'dap') {                                                    // đánh đáp: canh cho hai đòn chạm cùng lúc
        const con = ta.don ? ta.don.luc - gio_ : 0;
        if (con >= .12 && d < tam + .2 && ra(p, 'nhanh', u)) { p.don.luc = ta.don.luc; p.don.toc = p.don.cham / con; p.don.het = p.don.luc + .2; S.nghi = .2; }
      } else if (k === 'do' || !neRa()) { datDo(p, true); S.nha = gio_ + .45; }
      return;
    }
    if ((S.doi -= dt) <= 0) { S.doi = .8 + Math.random() * 1.6; S.ben = Math.random() < .5 ? -1 : 1; }
    const dangDanh = P.filter(o => o.phe && o.don).length, duocDanh = S.nghi <= 0 && dangDanh < (soDich > 3 ? 2 : 1);      // cùng lúc chỉ một tên ra đòn (đông hơn 3: hai)
    if (p.the < 22) { if (d < CF.dich.cho) p.mv = [-u[0], -u[1]]; return; }
    if (!duocDanh) {                                                       // chờ lượt: đứng vòng ngoài, lượn quanh
      const lech = d - CF.dich.cho;
      p.mv = lech > .4 ? u : lech < -.4 ? [-u[0] + ng[0] * .4, -u[1] + ng[1] * .4] : [ng[0] * .55, ng[1] * .55];
      return;
    }
    const L = CF.cap[CAP], nghi = () => L.nghi[0] + Math.random() * L.nghi[1];
    const sanCo = ['c1', 'c2', 'c3'].filter(o => { const C = ky(p, o).C; if (p.hoi[o] > 0 || p.nl < C.nl) return false; return C.lao ? d > 2.2 && d < CF.luotXa : d < C.tam - .4; });
    if (sanCo.length && Math.random() < (d > tam - .3 ? dt * L.chieu * 4 : L.chieu)) { ra(p, sanCo[Math.floor(Math.random() * sanCo.length)], u); S.nghi = nghi(); return; }
    if (d > tam - .3) { p.mv = [u[0] + ng[0] * .2, u[1] + ng[1] * .2]; return; }
    ra(p, 'nhanh', u); S.nghi = p.chuoi % 3 ? .15 : nghi();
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
      datDo(ta, !!giu.do_);
      const n = ta.nho;                                                    // lệnh bấm sớm: làm ngay khi được
      if (n && (gio_ > n.han || thu_(n.k))) ta.nho = null;
      if (giu.nhanh && !giu.do_ && (!ta.don || catDuoc(ta))) ra(ta, 'nhanh', ngam());   // giữ chuột trái: đánh liền
      P.forEach(p => { if (p.phe && song(p)) may_(p, dt); });
    }
    for (const p of P) {
      p.t += dt * (p.don && !(p.phe && p.don.da) ? p.don.toc : 1); p.tgNoi += dt; p.khoa -= dt; p.chop -= dt;
      for (const k in p.hoi) p.hoi[k] -= dt;
      p.lam -= dt;
      if (p.het) continue;
      if (p.chay && !xong) { p.mau -= p.chay.dps * dt; if ((p.chay.con -= dt) <= 0) p.chay = null; if (p.mau <= 0) { p.mau = 0; p.chay = null; loai_(p); continue; } }
      if (gio_ >= p.hoiSau) p.the = Math.min(CF.the, p.the + CF.hoiThe * dt); p.nl = Math.min(CF.nl, p.nl + CF.hoiNl * dt);
      if (p.do_) { const g = [].concat(DONG.do_.cham)[0]; if (p.t > g) p.t = g; }
      if (p.don) {
        const n = p.don;
        if (!n.da && gio_ >= n.luc) { n.da = true; giai(p); }
        if (p.don === n && gio_ >= n.het) { p.don = null; p.hetChuoi = gio_ + .35; dat(p, 'thu'); }
      }
      // đi
      const l = Math.hypot(...p.mv), di = !xong && !p.don && p.khoa <= 0 && l > .1, dangDi = p.ten === 'di' || p.ten.startsWith('di__');
      if (di) {
        const toc = (p.phe ? CF.dich.di : CF.di) * (p.do_ ? CF.diDo : 1) * tocR(p) * (p.lam > 0 ? .5 : 1) * Math.min(1, l) / l * dt;
        p.x += p.mv[0] * toc; p.z += p.mv[1] * toc;
        if (p === ta && !p.do_ && !chuot.co) quay_(p, [p.mv[0] / l, p.mv[1] / l]);
        if (!p.do_) { if (!dangDi) dat(p, 'di'); if (p.mv[0] * p.mat < -.3 * l) p.t = Math.max(0, p.t - 2 * dt) || dai_dong(p.ten) - dt; }    // lùi: chạy ngược bước
      } else if (dangDi) dat(p, 'thu');
      else if (l > .1 && p === ta && p.don && p.don.loai === 'nhanh') { const toc = CF.di * CF.diDanh / Math.max(1, l) * dt; p.x += p.mv[0] * toc; p.z += p.mv[1] * toc; }
    }
    for (const p of P) {
      if (p.luot) { const u = Math.min(dt, p.luot.con); p.x += p.luot.x * u; p.z += p.luot.z * u; if ((p.luot.con -= u) <= 0) p.luot = null; }
      const M = DONG[p.ten]; if (!p.het && M && !M.giu && !M.lap && !p.don && p.khoa <= 0 && !p.do_ && p.t > dai_dong(p.ten)) dat(p, 'thu');
    }
    // không lồng vào nhau, không ra ngoài sân
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j]; if (a.het || b.het) continue;
      const l = dai(a, b); if (l >= CF.gan) continue;
      const u = l > .01 ? huong(a, b) : [1, 0], m = (CF.gan - l) / 2; a.x -= u[0] * m; a.z -= u[1] * m; b.x += u[0] * m; b.z += u[1] * m;
    }
    for (const p of P) { const r = Math.hypot(p.x, p.z); if (r > BK) { p.x *= BK / r; p.z *= BK / r; } }
    bao.forEach(z => z.tuoi += dt); bao = bao.filter(z => z.tuoi < .9);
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
  const TEN_CAP = { de: 'dễ', thuong: 'thường', kho: 'khó' };
  const TEN_VK = { quyen: 'tay không', kiem: 'kiếm', gay: 'gậy' };
  const nutH = (k, chu, phim) => `<button data-k="${k}">${chu}<small>${phim}</small></button>`;
  const PHIMC = { c1: 'Q', c2: 'E', c3: 'R' };
  hud.innerHTML = `<div id="tren_dau"></div><div id="chu"></div><div class="o tren"><b></b><small class="goi">cùng đánh thì giao thủ · ăn đòn thì tụt Thế · cạn Thế khi đỡ hoặc giao thủ thì bị bật</small>
    <div class="vk">Máy: ${Object.keys(TEN_CAP).map(k => `<button data-cap="${k}">${TEN_CAP[k]}</button>`).join('')} <button data-goi></button> <button data-mo>Chiêu &amp; nội tại</button></div>
    ${parent === window ? '<div class="vk">Địch cầm: ' + Object.keys(TEN_VK).filter(k => chonVk(k) === k).map(k => `<button data-vk="${k}">${TEN_VK[k]}</button>`).join('') + '</div>' : ''}</div>
    <div class="di"><span></span>${nutH('w', '▲', 'W')}<span></span>${nutH('a', '◀', 'A')}${nutH('s', '▼', 'S')}${nutH('d', '▶', 'D')}</div>
    <div class="o duoi"><div class="mau"><div><span></span><div class="thanh"><i></i></div></div><div><span></span><div class="thanh t"><i></i></div></div><div><span></span><div class="thanh n"><i></i></div></div></div>
      <div class="hang">${nutH('nhanh', 'Đánh', 'chuột trái')}${nutH('do_', 'Đỡ', 'chuột phải')}${nutH('ne', 'Né', 'Space')}
      ${['c1', 'c2', 'c3'].map(k => nutH(k, '…', PHIMC[k])).join('')}
      ${CF.vat.map((v, k) => nutH('v' + k, v.ten, String(k + 1))).join('')}</div></div><div id="ket" class="o"></div><div id="chon" class="o" hidden></div>`;
  document.body.appendChild(hud);
  const $ = s => hud.querySelector(s);
  const thu_ = k => k === 'ne' ? (ta.mv = huongGiu(), ne(ta)) : ra(ta, k, ngam(k[0] === 'c' ? Math.max(3, ky(ta, k).C.tam) : 3));
  const lenh = k => { if (k === 'nhanh' && ta.nho && ta.nho.k !== 'nhanh') return; ta.nho = thu_(k) ? null : { k, han: gio_ + CF.nho }; };
  const bam = (k, co) => {
    if ('wasd'.includes(k)) giu[k] = co ? ++sttPhim : 0;
    else if (k === 'do_') giu.do_ = co;
    else if (k === 'nhanh') {
      giu.nhanh = co;
      if (co) lenh(k);
    }
    else if (co && k[0] === 'v') dungVat(ta, +k[1]); else if (co) lenh(k);
    const b = $(`[data-k="${k}"]`); if (b) b.classList.toggle('giu', co);
  };
  hud.querySelectorAll('button[data-k]').forEach(b => {
    b.onpointerdown = e => { e.preventDefault(); if (e.pointerType === 'touch') chuot.co = false; b.setPointerCapture(e.pointerId); bam(b.dataset.k, true); };
    b.onpointerup = b.onpointercancel = () => bam(b.dataset.k, false);
  });
  // đọc theo vị trí phím (e.code) để bộ gõ tiếng Việt không làm sai phím
  const PHIM = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', ArrowUp: 'w', ArrowLeft: 'a', ArrowDown: 's', ArrowRight: 'd', Space: 'ne', KeyQ: 'c1', KeyE: 'c2', KeyR: 'c3', Digit1: 'v0', Digit2: 'v1' };
  addEventListener('keydown', e => { const k = PHIM[e.code]; if (k && !e.ctrlKey && !e.metaKey) { e.preventDefault(); if (!e.repeat) bam(k, true); } });
  addEventListener('keyup', e => { const k = PHIM[e.code]; if (k) bam(k, false); });
  addEventListener('contextmenu', e => e.preventDefault());
  const CHUOT = { 0: 'nhanh', 2: 'do_' }, nhoChuot = e => { if (e.target.id === 'san3d') { chuot.x = e.clientX; chuot.y = e.clientY; chuot.co = true; } };
  addEventListener('mousemove', nhoChuot);
  addEventListener('mousedown', e => { if (e.target.id === 'san3d' && CHUOT[e.button]) { e.preventDefault(); window.focus(); nhoChuot(e); bam(CHUOT[e.button], true); } });
  addEventListener('mouseup', e => { if (CHUOT[e.button] && giu[CHUOT[e.button]]) bam(CHUOT[e.button], false); });
  addEventListener('blur', () => { for (const k in giu) giu[k] = false; });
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
    if (song(ta)) san.vung(ta.x, ta.z, ta.aim[0], ta.aim[1], .95, .7, 0x2f6f66, .5);             // mũi ngắm
    let nb = 0, nc = 0;
    for (const p of P) {
      veNguoi(p);
      const n = p.don, xanh = !!(n && n.tu && !n.da);
      p.hinh.cap(p.x, p.z, p.chop > 0 ? [2.2, 1, .9] : p.het ? [.6, .6, .6] : xanh ? [.7, 1.3, 2.6] : [1, 1, 1], !p.het);
      if (xanh && thayDon()) {                                                   // chiêu xanh: vệt báo vùng quét, phản được
        san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0x2f7fd0, p.phe ? .45 : .2);
        if (p.phe) san.vung(p.x, p.z, p.aim[0], p.aim[1], .75, 6.28, 0x58b4ff, .4);
      }
      if (n && n.C.to && (n.da ? gio_ - n.luc < .28 : true)) {              // công pháp: màu nguyên tố dưới đất
        const f = n.da ? 1 - (gio_ - n.luc) / .28 : 0;
        if (n.da) san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, n.C.to, .7 * f);
        else san.vung(p.x, p.z, p.aim[0], p.aim[1], .6, 6.28, n.C.to, .55);
      }
      if (n && p.phe && !n.da && !n.tu && thayDon()) {                                            // vùng đỏ: đòn địch sắp quét, đầy dần tới lúc chạm
        const f = 1 - Math.max(0, n.luc - gio_) / Math.max(.01, n.cham / n.toc);
        san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0xa8321f, .14); san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam * Math.max(.05, f), n.C.cung * QUAT, 0xa8321f, .26);
      } else if (n && !p.phe && n.da && gio_ - n.luc < .16) san.vung(p.x, p.z, p.aim[0], p.aim[1], n.C.tam, n.C.cung * QUAT, 0xfff6dc, .55 * (1 - (gio_ - n.luc) / .16));   // vệt quét đòn của bạn
      if (!p.phe || p.het) continue;
      const e = lay(thanhDau, nb++, '#tren_dau', div('dau', '<b></b><div class="thanh"><i></i></div><div class="thanh t"><i></i></div><div class="thanh g"><i></i></div>')), [sx, sy] = san.chieu(p.x, 2.15, p.z);
      e.style.display = ''; e.style.left = sx + 'px'; e.style.top = sy + 'px';
      e.children[1].firstChild.style.width = 100 * p.mau / p.mauMax + '%'; e.children[2].firstChild.style.width = Math.max(0, p.the) + '%';
      e.children[3].style.display = xanh ? '' : 'none'; e.children[3].firstChild.style.width = Math.max(0, 100 * p.giap / (p.mauMax * CF.giapChieu)) + '%';
      e.firstChild.textContent = thayDon() && n && !n.da && n.luc - gio_ < CF.baoTruoc ? '!' : '';
    }
    for (let i = nb; i < thanhDau.length; i++) thanhDau[i].style.display = 'none';
    bao.forEach(z => {
      const e = lay(chuDiv, nc++, '#chu', div('chu')), [sx, sy] = san.chieu(z.p.x, 2.3 + z.tuoi * .8 + z.y * .4, z.p.z);
      e.style.display = ''; e.textContent = z.chu; e.style.color = `rgb(${z.mau})`; e.style.opacity = Math.min(1, (.9 - z.tuoi) / .3); e.style.left = sx + 'px'; e.style.top = sy + 'px';
    });
    for (let i = nc; i < chuDiv.length; i++) chuDiv[i].style.display = 'none';
    san.ve();
    const [a, b, c] = $('.mau').children;
    c.firstChild.textContent = `Nội lực ${Math.round(ta.nl)}`; c.lastChild.firstChild.style.width = Math.max(0, ta.nl) + '%';
    a.firstChild.textContent = `Máu ${Math.round(Math.max(0, ta.mau))} / ${ta.mauMax}` + (ta.don && ta.don.tu && !ta.don.da ? ` · giáp ${Math.round(Math.max(0, ta.giap))}` : ''); a.lastChild.firstChild.style.width = Math.max(0, 100 * ta.mau / ta.mauMax) + '%';
    b.firstChild.textContent = `Thế (giao thủ) ${Math.round(Math.max(0, ta.the))}`; b.lastChild.firstChild.style.width = Math.max(0, ta.the) + '%';
    $('.tren b').textContent = `${tenDich}: còn ${P.filter(p => p.phe && !p.het).length} / ${soDich}`;
    ['c1', 'c2', 'c3'].forEach(k => { const e = $(`[data-k="${k}"]`), h = ta.hoi[k]; const K = ky(ta, k); e.disabled = h > 0 || ta.nl < K.C.nl; e.firstChild.textContent = K.ten; e.querySelector('small').textContent = h > 0 ? h.toFixed(1) + 's' : PHIMC[k]; });
    { const e = $('[data-k="ne"]'), h = ta.neHoi - gio_; e.disabled = h > 0; e.querySelector('small').textContent = h > 0 ? h.toFixed(1) + 's' : 'Space'; }
    CF.vat.forEach((o, k) => { const e = $(`[data-k="v${k}"]`); e.disabled = ta.vat[k] <= 0; e.querySelector('small').textContent = `${k + 1} · còn ${ta.vat[k]}`; });
  }

  const veNut = () => {
    hud.querySelectorAll('[data-cap]').forEach(b => b.classList.toggle('giu', b.dataset.cap === CAP));
    $('[data-goi]').textContent = `Thấy đòn: ${THAY[goiY]}`; $('.goi').style.display = goiY === 'tat' ? 'none' : '';
  };
  const doiCap = k => { if (!CF.cap[k]) return; CAP = k; ghi('dau_cap', k); veNut(); moi(); };
  const doiGoi = k => { if (!THAY[k]) return; goiY = k; ghi('dau_thay', k); veNut(); };
  hud.querySelectorAll('[data-cap]').forEach(b => { b.onclick = () => { doiCap(b.dataset.cap); b.blur(); }; });
  $('[data-goi]').onclick = e => { const k = Object.keys(THAY); doiGoi(k[(k.indexOf(goiY) + 1) % k.length]); e.target.blur(); };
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
  window.DAU = { CF, san, dung: false, get P() { return P; }, get ta() { return ta; }, get xong() { return xong; }, get gio() { return gio_; }, bam, buoc, ve: dung3D, moi: n => { if (n) soDich = n; moi(); }, doiVk, doiCap, doiGoi, doiChon, CHON, chuot };
  batDau = () => {};
  let truoc_ = 0;
  vong = function vongDau(luc_) {                                         // thay vòng lặp của trang xương
    const dt = Math.min(.05, (luc_ - truoc_) / 1000 || 0); truoc_ = luc_;
    if (!window.DAU.dung) { if (dungHinh > 0) dungHinh -= dt; else buoc(dt); dung3D(dt || .016); }
    requestAnimationFrame(vongDau);
  };
  window.focus();
}
