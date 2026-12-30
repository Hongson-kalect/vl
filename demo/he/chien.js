/* Chiến đấu 5 Slot + Thế (the_gioi/96, 105 §2–4; thay mô hình E từ 105 bước 6a; đặc tả: demo/he/chien_dac_ta.md §0). MỌI SỐ LÀ TẠM, gom trong CF.
   - taNguoiChoi / taDich dựng "đấu thủ"; danhThuan(ta, dich, opt) là hàm THUẦN (không đụng S, không log, dùng opt.rnd);
   - danh(opt) dựng 2 bên từ S, đánh, ghi lại S.hp/nc/tl/tam, trừ vật phẩm đã dùng, cộng thuần thục (KN.tu, tắt dòng log "Tu luyện «…»"). */
(function () {
  const H = window.DATA_HE || {}, KF = H.ky_nang_khung || {}, L = H.ky_nang || [];
  const CF = {
    dichGoc: 0.9, tangDon: 0.6, nhipBuff: 4, conTT: 3, nguong: 0.35, vatToiDa: 4,
    // thời gian thực, mỗi lượt (gcd × nhịp binh khí) MỘT hành động: quét Slot 1 → n, không ra được thì đánh thường (chiêu võ kĩ × thuongHs). Hồi chiêu theo giây thật cdA×hs+cdB; hpTran = khí huyết trận ×k theo nấc ta (cả hai bên)
    dt: 0.05, tMax: 90, cdA: 2.5, cdB: 1, cdDauTi: 0.5, gcd: 0.9, thuongHs: 0.5, thuongTT: 0.5, tayKhong: 0.4, gopLog: 3, dotTick: 1, stun: 1, hoiNcGiay: 0.04, vatKhoa: 0.5,
    slot: [2, 3, 3, 4, 5, 5, 6],   // số Slot theo đại cảnh giới (Phàm Phu → Cực Cảnh)
    // binh khí (105 §3): sát thương, nhịp, Thế gây, Thế tự tốn; xg = xuyên giáp; cx / ne = hệ số chính xác / né
    bk: { quyen: { st: 0.82, nhip: 0.82, gay: 12, ton: 5, cx: 0.95 }, gay: { st: 1.0, nhip: 1.08, gay: 15, ton: 7 }, kiem: { st: 0.92, nhip: 0.92, gay: 10, ton: 5 },
      dao: { st: 1.3, nhip: 1.25, gay: 17, ton: 11, xg: 0.12 }, thuong: { st: 1.08, nhip: 1.1, gay: 13, ton: 7 }, chuy: { st: 1.2, nhip: 1.35, gay: 23, ton: 13, ne: 0.95 },
      doan: { st: 0.7, nhip: 0.74, gay: 7, ton: 3 }, khac: { st: 1, nhip: 1, gay: 12, ton: 6 } },
    // Thế: tối đa theMax×boi×(0,7+0,3·END), đầu trận batDau, hồi hoi/giây; chiêu: gây = Thế binh khí × chieu × hệ số, tự tốn = (hệ số − tonGoc) × tonK (kẹp tonMax)
    the: { max: 100, batDau: 0.7, hoi: 0.04, gayHs: 0.6, chieu: 1.5, tonGoc: 0.7, tonK: 40, tonMax: 45, taykhong: 0.6, apDao: 1.5, agiNhip: 0.25,
      brk: 2, brkSpr: 2, brkDai: 0.5, brkMin: 1, brkMax: 4, brkVe: 0.4, mien: 2, tran: 0.35, tranDai: 0.15,   // Break: giây khựng, Thế hồi tới brkVe trong lúc khựng, miễn Break, trần mất khí huyết một lần
      khien: 0.5, khienCao: 0.7, hoiNgay: 0.15, cuong: 1.1, nhu: 0.9,
      quyenBa: 1.5, gayDo: 0.8, kiemPhan: 1.3, daoBrk: 1.35, thuongMo: 1.5, thuongTruoc: 0.4, thuongSau: 8, thuongSauHs: 1.1, doanTT: 0.3, doanLoai: 'chay_mau' },
    // ám khí (105 §3): vật phẩm tiêu hao đặt vào Slot (id 'ak:<tên>'); không tốn nội lực, tốn ít Thế, không hưởng đặc trưng binh khí đang cầm; uy lực ×màu × 0,6^(dải thiếu) như vũ khí rèn. Số tạm
    // 105 §3 hướng binh khí: mở khi tư chất loại đó ≥ tc, đổi tự do ngoài trận, mỗi loại nhớ riêng (S.bk_huong). 105 §2 phần mở theo nấc. Số ngoài bảng 105 là tạm
    huongTc: 40, huong: {
      quyen: { A: ['Cương quyền', 'địch vỡ Thế do bạn khựng lâu hơn 25 %'], B: ['Cầm nã', 'đỡ trúng thì phản lại địch 40 % Thế vừa nhận'] },
      gay: { A: ['Trường côn', 'quét thêm 1 địch (chưa có tác dụng: trận mới một đối một)'], B: ['Thủ côn', 'sau khi vỡ Thế hồi Thế gấp rưỡi'] },
      kiem: { A: ['Khoái kiếm', 'mỗi đòn trúng liên tiếp nhịp nhanh 8 %, tối đa 3'], B: ['Ý kiếm', 'đòn kế sau khi đỡ chắc chí mạng'] },
      dao: { A: ['Bá đao', 'tích 3 đòn trúng, đòn kế chém ×1,8'], B: ['Khoái đao', 'Thế tự tốn −30 %, sát thương −10 %'] },
      thuong: { A: ['Phá trận', 'xuyên giáp +10 %'], B: ['Du long', 'địch vỡ Thế thì đòn mở màn lặp lại'] },
      chuy: { A: ['Trấn sơn', 'địch còn dưới 30 % Thế thì Thế gây ra +60 %'], B: ['Phá giáp', 'xuyên giáp +15 %, Thế tự tốn −20 %'] },
      doan: { A: ['Điểm huyệt', 'đòn gắn trạng thái xấu làm địch tốn thêm Thế'], B: ['Ảnh sát', 'đòn đầu sau khi né chắc chí mạng'] } },
    hs: { khuaBrk: 1.25, camNa: 0.4, thuCon: 1.5, khoaiKiem: 0.08, khoaiKiemMax: 3, baDaoN: 3, baDao: 1.8, daoTon: 0.7, daoSt: 0.9, phaTran: 0.1, tranSon: 1.6, tranSonNguong: 0.3, phaGiapXg: 0.15, phaGiapTon: 0.8, diemHuyet: 6 },
    mo: { noiLuc: 5, kinhLuc: 12, voY: 16 }, kinhLucHs: 0.15, voYHs: 0.5, npcTc: 0.7,   // nội lực hồi trong trận (theo SPR) · kình lực (+Thế gây theo STR) · võ ý (địch hồi Thế chậm theo SPR × tư chất binh khí). Tạm
    amKhi: { w: { id: 'khac', st: 1, gay: 7, ton: 3 } },
    nguongThe: 0.3, tinhLieu: ['dung_cam', 'nong_nay', 'hieu_thang'], tinhThan: ['nhat_gan', 'nhan_nai', 'da_nghi'], tinhLech: 0.3,
    hpTran: [[4, 2.0], [99, 1.8]],
    // «Thế đỡ máu» (opt.theDo, hiện chỉ thôn bật; số tạm): còn Thế thì đòn bị đỡ, Thế càng thấp càng dễ lọt: q = max(san, (1 − Thế/tối đa)^mu).
    // Đỡ: máu × ri, mất đủ Thế. Trúng: máu × trung (cùng đại cảnh giới trở xuống: trần tranDon máu tối đa mỗi đòn), Thế mất × theTrung. hp: thay hpTran.
    // Đòn thường tự tốn Thế × tuTon; Thế gây ra × (công / công đối phương)^theManh để bên mạnh hơn phá Thế nhanh hơn.
    // Trúng thẳng: đang vỡ Thế, hơn một đại cảnh giới, ám khí, đòn đầu đánh lén. Độc / chảy máu / cháy vốn không qua Thế. Đấu tập (opt.tap): bị đối phương đánh vỡ Thế là dừng (tự cạn Thế thì không).
    theDo: { mu: 3, san: 0.03, ri: 0.05, trung: 4, tranDon: 0.3, theTrung: 0.5, hp: 1, tuTon: 0.6, theManh: 0.5 },
    chiMang: 1.5, critScale: 0.5, ngauNhien: 0.1, khacManh: 1.3, khacYeu: 0.8, hop: 0.04, hopToiDa: 0.12,
    truotMin: 0.35, truotMax: 0.97, neHeSo: 0.5, hoiNcGiam: 0.3, thuLiemHs: 1.2, thuLiemSat: 0.85, thuLiemHp: 0.15, buffHeSo: 0.5, sanDebuff: 0.2,
    dotPhanTram: { thieu_dot: 0.04, nhiem_doc: 0.03, chay_mau: 0.03 }, dotTranAtk: 0.15, teLiet: 0.12,
    giam: { cham: { toc_do: 0.1 }, troi_buoc: { toc_do: 0.08, ne_tranh: 0.1 }, mu_toi: { chinh_xac: 0.1 }, choi_sang: { ne_tranh: 0.12 }, nut_giap: { phong_ngu: 0.1 }, suy_yeu: { tan_cong: 0.1 }, hoang_so: { hoi_tam: 0.15 } },
    // 105 §4 kình: vòng khắc Nhu → Cương → Âm → Dương → Nhu (Thế gây / nhận của Cương, Nhu chờ bước 6)
    kinh: { khac: { nhu: 'cuong', cuong: 'am', am: 'duong', duong: 'nhu' }, manh: 1.12, yeu: 0.92, duongSat: 1.05, duongNc: 1.1, amTT: 1.1 },
    vat: { 'Thuốc cầm máu': { hp: 0.25, nc: 0 }, 'Rượu Thuốc': { hp: 0.15, nc: 0.2 } }, ngoaiMacDinh: ['Thuốc cầm máu'],
    // M3 Thông Mạch (đại cảnh giới ≥ 3): Chu Thiên hồi mỗi lượt, Linh Giác (+né, +hội tâm, phát hiện phục kích), tắc nghẽn kinh mạch. MỌI SỐ LÀ TẠM.
    tm: { dai: 3, khHoi: 0.007, ncHoi: 0.03, lgGoc: 10, lgNac: 4, nac0: 8, lgNe: 1, lgHoiTam: 0.5, ncTac: 0.8 },
    thuanThuc: 0.5, thieuNcMin: 0.3, tauHoa: 0.06,   // thiếu nội công vẫn ra chiêu (uy lực ≥ 30%); xác suất tẩu hoả nhập ma mỗi lần tu (he/ky_nang.js)
    
    bac: {   // theo độ khó (§1)
      de: { ten: 'thường', n: 1, cp: [1, 1], tp: 0, vt: [0, 0], t: [1, 1], hs: 0.95 },
      vua: { ten: 'thường', n: 2, cp: [1, 1], tp: 0, vt: [0, 1], t: [1, 2], hs: 1.0 },
      kho: { ten: 'tinh anh', n: 3, cp: [2, 2], tp: 1, vt: [1, 2], t: [2, 3], hs: 1.08 },
      rat_kho: { ten: 'thủ lĩnh', n: 4, cp: [3, 4], tp: 1, vt: [-2, -1], t: [3, 99], hs: 1.15 }   // vt = vị trí phẩm trong dải (0 = phẩm thấp nhất có trong dải; âm = tính từ phẩm cao nhất)
    }
  };
  const CSX = ['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh', 'xuyen_giap', 'hut_mau'], CSMOD = ['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh'];
  const NT_TEN = (KF.nguyen_to || {}), TT_XAU = KF.trang_thai_xau || {};
  const tenHe = e => (NT_TEN[e] && NT_TEN[e].ten) || e || 'vô hệ';
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const hd0 = k => k && k.hieu_ung_chu_dong && k.hieu_ung_chu_dong[0];
  // 105 §2: uy lực công pháp theo nấc của tầng đang vận so với nấc người vận
  const rT = (x, f) => x.vat ? x.hs : KN.r(x.k, x.tang, f.nac || f.lv) * (x.mh || 1);   // mh: hệ số màu của bản (mau_ban.js)
  const laAk = id => String(id).slice(0, 3) === 'ak:';
  function kyAmKhi(id) {
    const v = window.CTC && CTC.amKhi(id.slice(3)); if (!v || v.con <= 0 || S.nac < v.nacDung) return null;
    return { id, k: { id, ten: v.ten, loai: 'am_khi', pham: 'ha', chi_so_bi_dong: {} }, hd: { ten: v.ten, he_so_sat_thuong: v.hs, muc_tieu: 'don', tieu_hao: {}, trang_thai_xau: v.tt }, tang: 1, so_tang: 1, cd: 1, vat: v.ten, con: v.con, hs: v.heSo };
  }
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const seedRnd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function mkKy(k, tang, ai) { const o = { id: k.id, k, hd: hd0(k), tang, so_tang: k.so_tang || 1, cd: 1 }; if (ai && window.MB) o.mh = MB.hs(ai, k.id); return o; }
  const daiN = n => window.KN ? KN.daiNac(n) : 0, soSlot = n => CF.slot[Math.max(0, Math.min(CF.slot.length - 1, daiN(n)))];
  const TI1 = { STR: 1, AGI: 1, VIT: 1, END: 1, PER: 1, SPR: 1 };   // NPC / địch: coi như đầy ngưỡng
  const tiTa = () => { if (!window.CS || !CS.dam()) return TI1; const F = CS.F(S.nac), o = {}; CS.BASE.forEach(b => o[b] = S.cs[b] / F); return o; };
  // ngưỡng an toàn Thế của NPC theo tính cách (96: liều lĩnh 0 · thường 0,3 · thận trọng 0,5); thú liều
  const nguongNpc = p => { const w = (p && p.tag_w) || {}, t = ds => ds.reduce((a, k) => a + (w[k] || 0), 0), d = t(CF.tinhLieu) - t(CF.tinhThan); return d > CF.tinhLech ? 0 : d < -CF.tinhLech ? 0.5 : CF.nguongThe; };
  const bkCua = x => (x && x.k.binh_khi && CF.bk[x.k.binh_khi] ? x.k.binh_khi : 'khac');
  const khacKinh = (a, d) => CF.kinh.khac[a] === d ? CF.kinh.manh : CF.kinh.khac[d] === a ? CF.kinh.yeu : 1;
  // Linh Giác theo nấc (0 nếu chưa tới đại cảnh giới Thông Mạch); Chu Thiên: có từ đại ≥ 3
  const lgNac = n => window.KN && KN.daiNac(n) >= CF.tm.dai ? CF.tm.lgGoc + CF.tm.lgNac * (n - CF.tm.nac0) : 0;
  const tr = k => (window.TRAN ? TRAN.cua(k) : 0), lgTa = () => Math.round(lgNac(S.nac) * (1 + tr('linh_giac')) * 10) / 10;   // người chơi: cải mệnh, pháp bảo… qua bảng trần (he/tran.js)
  const chuThienNguoi = () => !!(window.KN && KN.daiNac(S.nac) >= CF.tm.dai && !(S.tac_nghen && S.tac_nghen.ngay > 0));
  // kình theo tâm pháp chính (yêu thú: theo đòn của nó); f.he giữ cho giao diện trận
  const ketDauThu = f => { if (!f.kinh) { const x = f.ky.find(z => z.k.loai === 'tam_phap') || (f.thu ? f.ky[0] : null); f.kinh = x ? KN.kinh(x.k) || 'trung' : 'trung'; } f.he = f.kinh; return f; };

  // hướng binh khí đang dùng của người chơi ('kiem_A'…); chưa đủ tư chất hoặc chưa chọn: null
  const moHuong = bk => !!(CF.huong[bk] && S.tc && (S.tc[bk] || 0) >= CF.huongTc);
  const huongTa = bk => moHuong(bk) && S.bk_huong && S.bk_huong[bk] ? bk + '_' + S.bk_huong[bk] : null;
  const tonHuong = h => h === 'dao_B' ? CF.hs.daoTon : h === 'chuy_B' ? CF.hs.phaGiapTon : 1;
  function chonHuong(bk, h) {
    if (!moHuong(bk) || !CF.huong[bk][h]) return false; S.bk_huong = S.bk_huong || {}; if (S.bk_huong[bk] === h) return false; S.bk_huong[bk] = h;
    if (typeof log === 'function') log(`${(window.NV && NV.TEN_TC[bk]) || bk}: theo hướng «${CF.huong[bk][h][0]}».`, 'm'); return true;
  }

  // ---------- đấu thủ ----------
  function taNguoiChoi(opt) {
    opt = opt || {}; const c = NV.chiSo(), m = typeof mod === 'function' ? mod() : 1, cs = {};
    CSX.forEach(k => cs[k] = (c[k] || 0) * (CSMOD.includes(k) ? m : 1));
    const tang = k => (S.buff || []).reduce((a, b) => a + (b.chi_so === k && b.ti_le > 0 ? b.ti_le : 0), 0);   // buff dương (đan, sự kiện); buff âm đã nằm trong mod()
    cs.ne_tranh += cs.toc_do * tang('toc_do') * NV.NE_TOC;   // buff tốc độ kéo né theo
    CSX.forEach(k => cs[k] *= 1 + tang(k));
    if (window.DAN && DAN.hsBao) cs.tan_cong *= 1 + DAN.hsBao();   // Bạo Khí Đan: một trận
    const hpMax = Math.round(TT.hpMaxHd()), van = S.kn_van || [], uu = (S.kn_uu || []).filter(id => van.includes(id) || laAk(id));
    const th = KN.thucHai();
    let ids = uu.concat(van.filter(id => !uu.includes(id))).filter(id => laAk(id) || KN.get(id) && hd0(KN.get(id)) && S.kn[id]);
    ids = ids.filter(id => laAk(id) || th.tang[id]); const vk = ids.find(id => !laAk(id) && KN.get(id).loai === 'vo_ki'); ids = ids.filter(id => laAk(id) || KN.get(id).loai !== 'vo_ki' || id === vk);   // 1 ô võ kĩ = đánh thường
    ids = ids.filter(id => { if (laAk(id)) return true; const k = KN.get(id); return k.loai === 'vo_ki' || (window.MK ? MK.nhom(k) !== 'ngoai_cong' : true); });
    const tpC = KN.chinh();
    if (window.CTC && vk) { const f = CTC.hsVk(KN.get(vk)); if (f !== 1) cs.tan_cong = (cs.tan_cong || 0) * f; }   // G10.3: vũ khí cùng binh khí với võ kĩ
    const nguongThe = S.chuan_bi && S.chuan_bi.the != null ? S.chuan_bi.the : CF.nguongThe;
    const lg = lgNac(S.nac); cs.ne_tranh = (cs.ne_tranh || 0) + lg * CF.tm.lgNe;   // né từ tốc độ đã nằm trong NV.chiSo; phần Linh Giác được cộng thêm đã nằm trong TRAN
    cs.hoi_tam = (cs.hoi_tam || 0) + lg * CF.tm.lgHoiTam;
    const bkTa = bkCua(vk ? { k: KN.get(vk) } : null);
    return ketDauThu({ hoiNcHs: 1 + tang('noi_cong'), khang: window.DAN && DAN.khangTran ? DAN.khangTran() : null, huong: huongTa(bkTa), tcBk: Math.min(1, ((S.tc || {})[bkTa] || 0) / 100), theHs: tr('the_max'), theDau: tr('the_dau'), hoiNcThem: tr('hoi_nc'), chuan: tr('st_chuan'), khangThem: tr('khang'), kinhHs: tr('kinh'), nac: S.nac, lg: lgTa(), ti: tiTa(), nguongThe, soSlot: soSlot(S.nac), chuThien: chuThienNguoi(), ten: S.ten || 'Bạn', ben: 'ta', kinh: KN.kinhChinh(), khongNc: !!(window.MK && !MK.co('noi_luc')), hp: Math.min(S.hp, hpMax), hpMax, nc: S.nc, ncMax: NV.max('noi_cong'), tl: mx('tam_luc'), tam: mx('tam_luc'), cs, khi_van: S.khi_van, ky: ids.map(id => laAk(id) ? kyAmKhi(id) : Object.assign(mkKy(KN.get(id), th.tang[id], S), { hsPhu: KN.hsPhu(KN.get(id), tpC) })).filter(Boolean), tt: {}, buff: [], thanh: 0 });
  }

  // opt: {lv, kho, ten, theLuc, loai:'nguoi'|'yeu_thu', seed, ky:[id] (ép bộ kĩ năng, dùng khi mô phỏng), tang, tangTheo:{id: tầng} (tầng riêng từng món: bộ thật của NPC, ai_thang.js)}
  function taDich(opt) {
    const lv = Math.max(1, opt.lv || 1), b = CF.bac[opt.kho] || CF.bac.vua, ten = opt.ten || 'Địch', R = seedRnd(opt.seed !== undefined ? opt.seed : hash(ten + '|' + lv + '|' + opt.kho));
    const g = NV.goc(lv), f = { ten, lv, ben: 'dich', khongNc: !!(window.MK && KN.daiNac(lv) < 2), bac: b.ten, ky: [], tt: {}, buff: [], thanh: 0, khi_van: 50 }; let c = {};
    if (opt.loai === 'yeu_thu') {
      f.thu = true;
      const hes = Object.keys(NT_TEN).filter(x => x !== 'vo'), he = hes[Math.floor(R() * hes.length)];
      const cp = L.filter(k => k.loai === 'cong_phap' && k.nguyen_to === he && k.pham !== 'than' && k.kich_hoat !== false && hd0(k) && (k.nac_bat_dau || 1) <= lv), dt = cp.length ? Math.max(...cp.map(KN.dai)) : 0, PR = { ha: 0, trung: 1, thuong: 2, cuc: 3 }, mau = cp.filter(k => KN.dai(k) === dt).sort((x, y) => PR[x.pham] - PR[y.pham] || y.nac_bat_dau - x.nac_bat_dau)[0]; // yêu thú: đòn theo hệ, đúng dải, phẩm thấp nhất
      if (mau && !opt.daThu) f.ky.push(mkKy(Object.assign({}, mau, { ten: 'Đòn thú ' + tenHe(he).toLowerCase() }), 1));
    } else {
      let ds;
      if (opt.ky) ds = opt.ky.map(id => KN.get(id)).filter(Boolean);
      else {
        // 2 trục (chốt 2026-11-25): địch dùng kĩ năng ĐÚNG DẢI cảnh giới của mình (KN.daiNac); bậc địch (thường/tinh anh/thủ lĩnh) quyết định PHẨM trong dải.
        // Mô hình E: 1 võ kĩ (đánh thường) + công pháp theo bậc (thường 1, tinh anh 2, thủ lĩnh 3–4) + tâm pháp (tinh anh/thủ lĩnh); công pháp/tâm pháp chỉ khi địch đại ≥ 2.
        const co = (k, lo) => k.loai === lo && k.kich_hoat !== false && hd0(k) && k.pham !== 'than' && (k.nac_bat_dau || 1) <= lv && !(lo === 'tam_phap' && window.MK && MK.nhom(k) === 'ngoai_cong');
        const PH = ['ha', 'trung', 'thuong', 'cuc'], laiDai = lo => { let dai = KN.daiNac(lv); while (dai > 0 && !L.some(k => co(k, lo) && KN.dai(k) === dai)) dai--; return dai; };
        const lay = (lo, n) => {
          const dai = laiDai(lo); if (lo !== 'vo_ki' && dai < 2) return []; if (lo === 'vo_ki') f.dai = dai;
          const coPham = PH.filter(p => L.some(k => co(k, lo) && KN.dai(k) === dai && k.pham === p)), vt = i => coPham[Math.max(0, Math.min(coPham.length - 1, i < 0 ? coPham.length + i : i))], phamOk = [...new Set([vt(b.vt[0]), vt(b.vt[1])])];
          if (lo === 'vo_ki') f.pham = phamOk;
          const ok = (k, p) => co(k, lo) && KN.dai(k) === dai && (!p || phamOk.includes(k.pham));
          const nhom = p => [L.filter(k => opt.theLuc && k.the_luc === opt.theLuc && ok(k, p)), L.filter(k => k.nguon === 'pho_bien' && ok(k, p)), L.filter(k => ok(k, p))];   // thế lực mình → phổ biến → mọi nguồn cùng dải
          const pool1 = p => { const out = []; nhom(p).forEach(gr => { const cs = gr.slice().sort((x, y) => y.nac_bat_dau - x.nac_bat_dau || (R() - 0.5)).slice(0, 3 * n + 2); for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [cs[i], cs[j]] = [cs[j], cs[i]]; } cs.forEach(k => { if (!out.includes(k)) out.push(k); }); }); return out; };
          let pool = pool1(true); if (pool.length < n) pool = pool.concat(pool1(false).filter(k => !pool.includes(k)));   // thiếu đúng phẩm thì nới phẩm
          const r = pool.slice(0, n);
          if (lo === 'cong_phap' && r.length && !r.some(k => hd0(k).muc_tieu === 'don')) { const at = pool.find(k => hd0(k).muc_tieu === 'don'); if (at) r[0] = at; }
          return r;
        };
        const nCp = b.cp[0] + Math.floor(R() * (b.cp[1] - b.cp[0] + 1));
        ds = lay('vo_ki', 1).concat(lay('cong_phap', nCp), b.tp ? lay('tam_phap', b.tp) : []);
      }
      const hsO = k => (hd0(k).muc_tieu === 'don') * 1000 + (hd0(k).he_so_sat_thuong || 0), rk = k => k.loai === 'vo_ki' ? 0 : k.loai === 'cong_phap' ? 1 : 2;
      ds.sort((x, y) => rk(x) - rk(y) || hsO(y) - hsO(x));   // võ kĩ (đánh thường) → công pháp (đòn mạnh trước) → tâm pháp
      f.ky = ds.map(k => { const so = k.so_tang || 1, t0 = Math.min(b.t[0], so), t1 = Math.min(b.t[1], so), t = opt.tangTheo ? opt.tangTheo[k.id] || 1 : opt.tang || t0 + Math.floor(R() * (t1 - t0 + 1)); let tv = t; while (tv > 1 && KN.nacTang(k, tv) > lv) tv--; return mkKy(k, tv, opt.npc && opt.npc.kn ? opt.npc : null); });
      const tpD = (f.ky.find(x => x.k.loai === 'tam_phap') || {}).id;
      f.ky.forEach(x => { x.hsPhu = KN.hsPhu(x.k, tpD); const hs = rT(x, f) * x.hsPhu; Object.entries(x.k.chi_so_bi_dong || {}).forEach(([s, v]) => c[s] = (c[s] || 0) + v * hs); });
    }
    const dt = opt.npc && window.TUH && TUH.dtNpc ? TUH.dtNpc(opt.npc) : {}, hsb = CF.dichGoc * b.hs * (opt.daThu || 1), P = opt.npc && opt.npc !== S && window.TRAN && (opt.npc.cm || opt.npc.pb) ? opt.npc : null, tn = k => (P ? TRAN.cua(k, P) : 0),   // địch là NPC có tên: dòng chỉ số tĩnh của cải mệnh, pháp bảo NPC (bước 6.9)
      mu = k => (g[k] || 0) * hsb * (dt[k] || 1) * (1 + (c[k] || 0) + (k === 'ne_tranh' ? 0 : tn(k)));
    f.cs = {}; CSX.forEach(k => f.cs[k] = mu(k)); f.cs.ne_tranh += f.cs.toc_do * 0.8; f.cs.xuyen_giap = c.xuyen_giap || 0; f.cs.hut_mau = c.hut_mau || 0;
    f.lg = lgNac(lv); if (P) f.lg = Math.round(f.lg * (1 + tn('linh_giac')) * 10) / 10; f.chuThien = f.lg > 0; f.cs.ne_tranh += f.lg * CF.tm.lgNe; f.cs.hoi_tam += f.lg * CF.tm.lgHoiTam;
    if (P) { f.cs.ne_tranh *= 1 + tn('ne_tranh'); f.cs.xuyen_giap += tn('xuyen_giap'); f.cs.hut_mau += tn('hut_mau'); Object.assign(f, { theHs: tn('the_max'), theDau: tn('the_dau'), hoiNcThem: tn('hoi_nc'), chuan: tn('st_chuan'), khangThem: tn('khang'), kinhHs: tn('kinh') }); }
    f.hpMax = Math.round(mu('khi_huyet')); f.hp = f.hpMax; f.ncMax = Math.round(mu('noi_cong')); f.nc = f.ncMax; f.tl = Math.round(mu('the_luc')); f.tam = Math.round(mu('thuc_hai'));
    f.nac = lv; f.ti = TI1; f.soSlot = soSlot(lv); f.nguongThe = f.thu ? 0 : nguongNpc(opt.npc);
    return ketDauThu(f);
  }

  // ---------- chiến đấu (thuần): thời gian thực, mỗi lượt một hành động, 5 Slot + Thế ----------
  const clone = f => Object.assign({}, f, { cs: Object.assign({}, f.cs), ky: f.ky.map(x => Object.assign({}, x)), tt: JSON.parse(JSON.stringify(f.tt || {})), buff: (f.buff || []).map(x => Object.assign({}, x)) });
  function csHd(f, k) {   // chỉ số hiệu dụng sau buff/debuff
    let v = f.cs[k] || 0; if (k === 'xuyen_giap' || k === 'hut_mau') return v + f.buff.filter(b => b.cs === k).reduce((a, b) => a + b.v, 0);
    let m = 1 + f.buff.filter(b => b.cs === k).reduce((a, b) => a + b.v, 0);
    Object.keys(f.tt).forEach(id => { const gm = CF.giam[id]; if (gm && gm[k]) m -= gm[k] * f.tt[id].tang; });
    return v * Math.max(CF.sanDebuff, m);
  }
  const tang = (f, id) => (f.tt[id] && f.tt[id].tang) || 0;
  const hpTranNac = n => { for (const [m, h] of CF.hpTran) if (n <= m) return h; return CF.hpTran[CF.hpTran.length - 1][1]; };
  // hồi chiêu (giây thật): công pháp 2,5×hs+1; kĩ năng bản thân (tâm pháp) thoi_gian_nhip+2
  const cdGoc = hd => hd.muc_tieu === 'ban_than' ? (hd.thoi_gian_nhip || CF.nhipBuff) + 2 : CF.cdA * (hd.he_so_sat_thuong || 1) + CF.cdB;
  const cdGiay = hd => cdGoc(hd);
  const laThuong = x => x.k.loai === 'vo_ki';
  // kĩ năng bản thân: loại phòng ngự → khiên giảm Thế nhận trong thời gian hiệu lực ("đỡ"); loại khác → hồi Thế ngay
  const laKhien = k => ['phong_ngu', 'the_chat'].includes((k.rieng || {}).vai_tro) || !!(k.chi_so_bi_dong && (k.chi_so_bi_dong.phong_ngu || k.chi_so_bi_dong.ne_tranh));
  // Thế tự tốn của một đòn (số tuyệt đối): đánh thường theo binh khí; chiêu theo hệ số, cùng thang cảnh giới của tầng đang vận
  const theTon = (f, x, thuong) => {
    const T = CF.the, boi = NV.boi(f.nac), th = f.tonHs || 1; if (thuong) return f.w.ton * boi * th;
    if (x.vat) return CF.amKhi.w.ton * boi;
    if (x.hd.muc_tieu === 'ban_than') return 0;
    return kep(((x.hd.he_so_sat_thuong || 1) - T.tonGoc) * T.tonK, 0, T.tonMax) * boi * rT(x, f) * th;
  };

  // cho giao diện: Thế tự tốn của người chơi tính theo % thanh Thế
  const theTonPct = (k, tang) => { const T = CF.the, vk = (S.kn_van || []).map(id => window.KN && KN.get(id)).find(z => z && z.loai === 'vo_ki'), f = { nac: S.nac, tonHs: tonHuong(huongTa(vk && vk.binh_khi)) }, ti = tiTa(), thuong = k.loai === 'vo_ki', hd = hd0(k); const c = thuong ? CF.bk[CF.bk[k.binh_khi] ? k.binh_khi : 'khac'].ton * NV.boi(S.nac) * f.tonHs : theTon(f, mkKy(k, tang || 1, S), false); return Math.round(100 * c / (T.max * NV.boi(S.nac) * (0.7 + 0.3 * ti.END) * (1 + tr('the_max')))); };

  const theTonAk = () => Math.round(100 * CF.amKhi.w.ton / (CF.the.max * (0.7 + 0.3 * tiTa().END) * (1 + tr('the_max'))));

  function danhThuan(ta0, dich0, opt) {
    opt = opt || {}; const R = opt.rnd || Math.random, ta = clone(ta0), dich = clone(dich0), nhip = [], dungVat = [], dungKy = new Set(), dungAk = {}, T = CF.the;
    const ngoai = (opt.ngoai || []).map(x => Object.assign({}, x)), nguong = opt.nguong !== undefined ? opt.nguong : CF.nguong, thuLiem = !!opt.thuLiem;
    let thuLiemOk = false, l = 0, chuThien = 0, t = 0, buocT = 0;
    const TD = opt.theDo ? CF.theDo : null;
    let dungTap = null;   // đấu tập: bên vỡ Thế đầu tiên
    const nacTa = opt.nacTa || ta0.nac || dich0.lv || 1, mult = TD ? TD.hp : hpTranNac(nacTa), ben = [ta, dich];
    ben.forEach(f => {
      f.nac = f.nac || f.lv || nacTa; f.ti = f.ti || TI1; f.hpThat = f.hpMax; f.hp *= mult; f.hpMax *= mult;
      const g = NV.goc(f.nac) || {}, g1 = NV.goc(1) || {}; f.tocChuan = Math.max(1, g.toc_do || 1);
      f.w = Object.assign({ id: f.bk || bkCua(f.ky.find(laThuong)) }, CF.bk[f.bk || bkCua(f.ky.find(laThuong))] || CF.bk.khac);
      // chênh cảnh giới ảnh hưởng cả trúng / né / chí mạng: ba chỉ số này gốc tăng tuyến tính, nhân thêm cho theo đường sức mạnh cảnh giới
      const gN = NV.boi(f.nac) / Math.max(1e-6, (g.chinh_xac || 1) / (g1.chinh_xac || 1));
      f.cs.chinh_xac *= gN * (f.w.cx || 1); f.cs.ne_tranh *= gN * (f.w.ne || 1); f.cs.hoi_tam *= gN;
      f.cs.xuyen_giap = Math.max(0, (f.cs.xuyen_giap || 0) + (f.w.xg || 0) + 0.08 * (f.ti.STR - 1));
      const h = f.huong, H = CF.hs; f.tonHs = tonHuong(h); if (h === 'dao_B') f.w.st *= H.daoSt;
      f.cs.xuyen_giap += h === 'thuong_A' ? H.phaTran : h === 'chuy_B' ? H.phaGiapXg : 0; f.tich = 0; f.khoai = 0; f.chac = false;
      if (f.tcBk == null) f.tcBk = CF.npcTc;
      f.theMax = T.max * NV.boi(f.nac) * (0.7 + 0.3 * f.ti.END) * (1 + (f.theHs || 0)); f.the = Math.min(1, T.batDau + (f.theDau || 0)) * f.theMax; f.nguongThe = f.nguongThe != null ? f.nguongThe : CF.nguongThe;
      f.len = !!(TD && opt.tienCong && f === ta); f.stunT = 0; f.lock = 0; f.brkT = 0; f.mien = 0; f.brk = 0; f.capCon = 0; f.khien = null; f.chuoi = 0; f.phan = false; f.moMan = f.w.id === 'thuong'; f.dotAcc = 0; f.vat = 0; f.ctMoi = !!f.chuThien;
      const dau = opt.tienCong && f === ta ? 1 : CF.cdDauTi;   // phát hiện phục kích: ta bắt đầu với mọi hồi chiêu đã sẵn
      f.ky.forEach(x => { x.need = cdGoc(x.hd); x.prog = dau * x.need; });
      f.xThuong = f.ky.find(laThuong) || null; f.kns = f.ky.filter(x => !laThuong(x)).slice(0, f.soSlot != null ? f.soSlot : soSlot(f.nac));
      f.luot = (opt.tienCong && f === ta ? 0 : CF.cdDauTi * T.agiNhip) - (f.w.id === 'thuong' ? T.thuongTruoc : 0);
    });
    const hienHp = f => Math.max(0, Math.round(Math.max(0, f.hp) / f.hpMax * f.hpThat)), hien = d => Math.max(1, Math.round(d / mult));
    const hienThe = f => Math.max(0, Math.min(100, Math.round(100 * f.the / f.theMax)));
    const agg = { ta: null, dich: null };
    const ghiNhip = (f, e) => { if (f.ctMoi && e.ghi) { e.ghi = `${f.ten} vận Chu Thiên, hồi khí huyết và nội công. ` + e.ghi; f.ctMoi = false; } nhip.push(Object.assign({ l, t: +t.toFixed(2), ai: f.ben, don: null, dmg: 0, crit: false, truot: false, khac: null, tt: [], hpTa: hienHp(ta), hpDich: hienHp(dich), theTa: hienThe(ta), theDich: hienThe(dich), vo: null, ghi: '' }, e)); };
    const xa = () => { ['ta', 'dich'].forEach(b => { const a = agg[b]; if (!a) return; agg[b] = null; const f = b === 'ta' ? ta : dich, o = f === ta ? dich : ta; ghiNhip(f, { don: 'Đánh thường', dmg: a.d, do: a.do || 0, ghi: `${f.ten} đánh thường ${a.n} đòn${a.do ? `, ${o.ten} đỡ ${a.do}` : ''}${a.d ? `, ${o.ten} mất ${a.d} khí huyết` : ''}.` }); }); };
    const ghi = (f, e) => { xa(); ghiNhip(f, e); };
    const cong = f => agg[f.ben] || (agg[f.ben] = { n: 0, d: 0, t0: t });
    const nhan = (f, d) => { f.hp -= d; if (thuLiem && f === dich) f.hp = Math.max(1, f.hp); };
    const du = (f, hd) => { const c = hd.tieu_hao || {}; return (c.the_luc || 0) <= f.tl && ((c.tam_luc || 0) + (c.thuc_hai || 0)) <= f.tam && (c.khi_huyet || 0) < f.hp; };
    const ncCan = (f, x) => f.khongNc || x.vat ? 0 : KN.noiLuc(x.k, x.tang, (x.hd.tieu_hao || {}).noi_cong);
    // Ngưỡng an toàn: sau khi ra chiêu Thế phải còn ≥ ngưỡng; ngưỡng 0 = liều, chấp nhận tự vỡ Thế
    const anToan = (f, x) => { const c = theTon(f, x, false); return !c || (f.nguongThe > 0 ? f.the - c >= f.nguongThe * f.theMax : f.the > 0); };
    const nang = (f, x) => thuLiem && f === ta && x.hd.muc_tieu !== 'ban_than' && (x.hd.he_so_sat_thuong || 1) > CF.thuLiemHs;
    const lamChoang = o => { o.stunT = Math.max(o.stunT, CF.stun); };
    const chenhDai = (f, o) => daiN(f.nac) - daiN(o.nac);
    // vỡ Thế (Break): khựng N giây, mất khí huyết trong lần này có trần (yếu hơn từ 2 đại cảnh giới thì không còn trần)
    function vo(o, f) {
      const d = f ? Math.max(0, chenhDai(f, o)) : 0, N = kep(T.brk - T.brkSpr * (o.ti.SPR - 1) + T.brkDai * d, T.brkMin, T.brkMax) * (f && f.huong === 'quyen_A' ? CF.hs.khuaBrk : 1);
      if (f && f.huong === 'thuong_B') { f.moMan = true; f.luot = 0; }
      o.the = 0; o.brkT = N; o.brk = N; o.khien = null; o.chuoi = 0; o.capCon = o.hpMax * (TD || d >= 2 ? 1 : T.tran + T.tranDai * d);
      if (TD && opt.tap && f && !dungTap) dungTap = o;
      ghi(o, { vo: o.ben, ghi: `${o.ten} vỡ Thế, khựng ${N.toFixed(1).replace('.', ',')} giây.` });
    }
    // x = kĩ năng (null: tay không); thuong: đòn đánh thường (hs × thuongHs, xác suất trạng thái × thuongTT, không tốn nội lực)
    function ra(f, o, x, thuong) {
      const hd = x ? x.hd : null, vat = !!(x && x.vat), w = vat ? CF.amKhi.w : f.w;
      const hs0 = hd ? (hd.he_so_sat_thuong || 1) * rT(x, f) * (thuong ? CF.thuongHs : 1) : CF.tayKhong, hs = (thuong ? Math.max(CF.tayKhong, hs0) : hs0) * w.st;
      const ten = thuong ? 'Đánh thường' : (hd.ten || x.k.ten), moMan = !vat && f.moMan; if (!vat) f.moMan = false;
      if (f === ta) l++;
      const len = f.len; f.len = false;
      if (thuong) f.the = Math.max(Math.min(f.the, 1), f.the - theTon(f, x, true) * (TD ? TD.tuTon : 1));   // đánh thường không bao giờ tự làm vỡ Thế
      const gay = o.brkT > 0, atk = csHd(f, 'tan_cong'), p = gay ? 1 : kep(csHd(f, 'chinh_xac') / (csHd(f, 'chinh_xac') + csHd(o, 'ne_tranh') * CF.neHeSo), CF.truotMin, CF.truotMax);
      if (R() >= p) { f.chuoi = 0; f.khoai = 0; if (o.w.id === 'kiem') o.phan = true; if (o.huong === 'doan_B') o.chac = true; if (thuong) cong(f).n++; else ghi(f, { don: ten, truot: true, ghi: `${f.ten} ra «${ten}» nhưng ${o.ten} né được.` }); return; }
      f.chuoi++; if (f.huong === 'kiem_A') f.khoai = Math.min(CF.hs.khoaiKiemMax, f.khoai + 1);
      const kv = u => Math.max(0.5, 1 + (u.khi_van - 50) / 200), A = csHd(f, 'hoi_tam') * kv(f), D = csHd(o, 'hoi_tam') * kv(o);
      const crit = R() < (A + D > 0 ? A / (A + D) : 0.5) * CF.critScale || f.chac; f.chac = false;
      const def = Math.max(0, csHd(o, 'phong_ngu') * (1 - kep((hd ? hd.xuyen_giap || 0 : 0) + csHd(f, 'xuyen_giap'), 0, 1)));
      let d = atk * hs * (1 - CF.ngauNhien + 2 * CF.ngauNhien * R()) * ((1 - (f.chuan || 0)) * atk / (atk + def) + (f.chuan || 0)), khac = null;   // chuẩn: phần sát thương bỏ qua phòng ngự
      const kk = khacKinh(f.kinh, o.kinh); d *= kk * (f.kinh === 'duong' ? CF.kinh.duongSat : 1); khac = kk > 1 ? 'khac' : kk < 1 ? 'bi_khac' : null;
      if (crit) d *= Math.max(1, CF.chiMang + 0.3 * (f.ti.STR - 1)); if (thuLiem && f === ta) d *= CF.thuLiemSat;
      if (moMan) d *= T.thuongMo; if (f.phan) { d *= T.kiemPhan; f.phan = false; } if (gay && w.id === 'dao') d *= T.daoBrk;
      if (f.huong === 'dao_A') { if (f.tich >= CF.hs.baDaoN) { d *= CF.hs.baDao; f.tich = 0; } else f.tich++; }
      let dd = false;   // đòn bị đỡ
      if (TD) {
        const q = gay || vat || len || chenhDai(f, o) >= 1 ? 1 : Math.max(TD.san, Math.pow(1 - Math.max(0, o.the) / o.theMax, TD.mu));
        dd = R() >= q;
        if (dd) d *= TD.ri; else { d *= TD.trung; if (chenhDai(f, o) < 1) d = Math.min(d, TD.tranDon * o.hpMax); }
      } else if (gay) { d = Math.min(d, Math.max(0, o.capCon)); o.capCon -= d; }
      d = dd ? Math.round(d) : Math.max(!TD && gay && d <= 0 ? 0 : 1, Math.round(d)); nhan(o, d); const hut = csHd(f, 'hut_mau'); if (hut > 0) f.hp = Math.min(f.hpMax, f.hp + d * hut);
      const moi = [], khang = kep(0.25 * (o.ti.SPR - 1) + 0.15 * (o.ti.VIT - 1) + (o.khangThem || 0), -0.3, 0.5);
      const gan = (id, so) => {
        const def2 = TT_XAU[id]; if (!def2 || (o.khang && o.khang[id] && R() < o.khang[id])) return; moi.push(def2.ten);
        if (id === 'choang' || id === 'dong_bang') { lamChoang(o); return; }
        const tt = o.tt[id] || (o.tt[id] = { tang: 0, con: 0, src: atk }); tt.tang = Math.min(def2.toi_da_tang || 1, tt.tang + so); tt.con = CF.conTT; tt.src = atk;
        if (id === 'cham' && tt.tang >= 3) { delete o.tt.cham; lamChoang(o); moi.push(TT_XAU.dong_bang.ten); }
      };
      if (hd && !dd) (hd.trang_thai_xau || []).forEach(s => { if (R() < Math.min(1, s.xac_suat * (thuong ? CF.thuongTT : 1) * (f.kinh === 'am' ? CF.kinh.amTT : 1)) * (1 - khang)) gan(s.trang_thai, s.tang || 1); });
      if (!dd && w.id === 'doan' && R() < T.doanTT * (1 - khang)) gan(T.doanLoai, 1);
      const dong = TD ? !thuong || !dd : !thuong || crit || moi.length;
      if (!dong) { const a = cong(f); a.n++; if (dd) a.do = (a.do || 0) + 1; if (d) a.d += hien(d); }
      else if (dd) ghi(f, { don: ten, do: 1, ghi: `${f.ten} dùng «${ten}», ${o.ten} đỡ được.` });
      else ghi(f, { don: ten, dmg: hien(d), crit, khac, tt: moi, ghi: `${f.ten} ${thuong ? 'đánh thường' : 'dùng «' + ten + '»'}${crit ? ' chí mạng' : ''}${TD ? ' trúng đòn' : ''}, ${o.ten} mất ${hien(d)} khí huyết${khac === 'khac' ? ' (khắc kình)' : khac === 'bi_khac' ? ' (bị khắc kình)' : ''}${moi.length ? '; dính ' + [...new Set(moi)].join(', ') : ''}.` });
      if (gay || o.brkT > 0) return;
      // Thế gây ra
      let th = (!x ? w.gay * T.taykhong : thuong ? w.gay : w.gay * T.chieu * (hd.he_so_sat_thuong || 1) * rT(x, f)) * T.gayHs * NV.boi(f.nac) * (0.6 * f.ti.PER + 0.4 * f.ti.STR);
      th *= kk * (f.kinh === 'cuong' ? T.cuong : 1) * (o.kinh === 'nhu' ? T.nhu : 1) * Math.max(0.5, 1 - 0.3 * (o.ti.SPR - 1)) * Math.pow(T.apDao, Math.max(0, chenhDai(f, o)));
      if (w.id === 'quyen' && f.chuoi % 3 === 0) th *= T.quyenBa;
      if (f.nac >= CF.mo.kinhLuc) th *= 1 + CF.kinhLucHs * f.ti.STR * (1 + (f.kinhHs || 0));
      if (f.huong === 'chuy_A' && o.the < CF.hs.tranSonNguong * o.theMax) th *= CF.hs.tranSon;
      if (f.huong === 'doan_A' && moi.length) th += CF.hs.diemHuyet * moi.length * NV.boi(f.nac);
      if (o.w.id === 'thuong' && t > T.thuongSau) th *= T.thuongSauHs;
      if (TD) th *= (dd ? 1 : TD.theTrung) * kep(Math.pow(atk / Math.max(1, csHd(o, 'tan_cong')), TD.theManh), 0.6, 1.6);
      if (o.khien) {   // đỡ
        th *= 1 - o.khien.giam * (w.id === 'chuy' ? 0.5 : 1); if (o.w.id === 'gay') th *= T.gayDo; if (o.w.id === 'kiem') o.phan = true; if (o.huong === 'kiem_B') o.chac = true;
      }
      o.the -= th; if (o.the <= 0) { if (o.mien <= 0) vo(o, f); else o.the = 1; }
      if (o.khien && o.huong === 'quyen_B' && f.brkT <= 0) { f.the -= th * CF.hs.camNa; if (f.the <= 0) { if (f.mien <= 0) vo(f, o); else f.the = 1; } }
    }
    function thiTrien(f, o, x) {   // công pháp / tâm pháp trong Slot
      const hd = x.hd, c = hd.tieu_hao || {}, ten = hd.ten || x.k.ten, cost = theTon(f, x, false);
      f.nc = Math.max(0, f.nc - ncCan(f, x)); f.tl -= c.the_luc || 0; f.tam -= (c.tam_luc || 0) + (c.thuc_hai || 0); f.hp -= c.khi_huyet || 0; f.the -= cost;
      if (x.vat) { x.con--; if (f === ta) dungAk[x.vat] = (dungAk[x.vat] || 0) + 1; } else if (f === ta) dungKy.add(x.id);
      if (f.tt.te_liet && R() < CF.teLiet * f.tt.te_liet.tang) { if (f === ta) l++; ghi(f, { don: ten, truot: true, ghi: `${f.ten} ra «${ten}» nhưng bị tê liệt, hỏng đòn.` }); }
      else if (hd.muc_tieu === 'ban_than') {
        const hsT = rT(x, f), con = hd.thoi_gian_nhip || CF.nhipBuff; f.buff = f.buff.filter(b => b.src !== x.id);
        Object.entries(x.k.chi_so_bi_dong || {}).forEach(([cs, v]) => { if (CSX.includes(cs)) f.buff.push({ src: x.id, cs, v: v * CF.buffHeSo * hsT * (x.hsPhu || 1), con }); });
        let them;
        if (laKhien(x.k)) { const cao = ['thuong', 'cuc', 'than'].includes(x.k.pham), giam = cao ? T.khienCao : T.khien; f.khien = { giam, con }; them = `, Thế nhận −${Math.round(giam * 100)}% trong ${con} giây`; }
        else { f.the = Math.min(f.theMax, f.the + T.hoiNgay * f.theMax); them = ', ổn định lại Thế'; }
        if (f === ta) l++; ghi(f, { don: ten, ghi: `${f.ten} vận «${ten}»${them}.` });
      } else ra(f, o, x, false);
      if (cost > 0 && f.the <= 0 && f.brkT <= 0) vo(f, null);
    }
    function dungVatLuc(f) {   // ngoại vật: khí huyết dưới ngưỡng → dùng, khoá hành động vatKhoa giây
      if (f !== ta || f.hp >= nguong * f.hpMax || f.vat >= CF.vatToiDa) return false; const v = ngoai.find(z => z.con > 0); if (!v) return false;
      v.con--; f.vat++; dungVat.push(v.ten); f.hp = Math.min(f.hpMax, f.hp + (v.hp || 0) * f.hpMax); f.nc = Math.min(f.ncMax, f.nc + (v.nc || 0) * f.ncMax); f.lock = CF.vatKhoa;
      ghi(f, { don: v.ten, ghi: `${f.ten} dùng ${v.ten}.` }); return true;
    }
    // võ ý (nấc 16): đối thủ hồi Thế chậm đi
    const voY = o => o.nac >= CF.mo.voY ? Math.max(0, 1 - CF.voYHs * Math.min(1, o.ti.SPR) * o.tcBk) : 1;
    const nhipLuot = f => { const agi = f.ti.AGI, he = Math.max(0.5, csHd(f, 'toc_do') / (f.tocChuan * agi)); return CF.gcd * f.w.nhip * (1 - CF.hs.khoaiKiem * f.khoai) / (Math.max(0.5, 1 + T.agiNhip * (agi - 1)) * he); };
    while (t < CF.tMax - 1e-9 && ta.hp > 0 && dich.hp > 0) {
      buocT++; t = buocT * CF.dt; const dt = CF.dt;
      for (const f of ben) {   // hiệu ứng liên tục
        if (f.stunT > 0) f.stunT -= dt; f.lock -= dt; f.luot -= dt;
        f.dotAcc += dt; if (f.dotAcc >= CF.dotTick - 1e-9) { f.dotAcc -= CF.dotTick; Object.keys(CF.dotPhanTram).forEach(id => { const x = f.tt[id]; if (x) nhan(f, Math.min(CF.dotPhanTram[id] * f.hpMax, CF.dotTranAtk * x.src) * x.tang); }); }
        Object.keys(f.tt).forEach(id => { f.tt[id].con -= dt; if (f.tt[id].con <= 0) delete f.tt[id]; }); f.buff = f.buff.filter(b => (b.con -= dt) > 0);
        if (f.khien && (f.khien.con -= dt) <= 0) f.khien = null;
        if (f.brkT > 0) {   // đang khựng: Thế tự hồi nhanh dần từ 0 tới brkVe; hết khựng được miễn Break một lúc
          f.brkT -= dt; const q = Math.min(1, 1 - Math.max(0, f.brkT) / f.brk); f.the = T.brkVe * (f.huong === 'gay_B' ? CF.hs.thuCon : 1) * f.theMax * q * q; if (f.brkT <= 0) { f.brkT = 0; f.mien = T.mien; f.luot = 0; }
        } else { f.mien -= dt; f.the = Math.min(f.theMax, f.the + T.hoi * (0.5 + 0.5 * f.ti.END) * f.theMax * dt * voY(f === ta ? dich : ta)); }
        if (f.nac >= CF.mo.noiLuc) f.nc = Math.min(f.ncMax, f.nc + (f.hoiNcHs || 1) * (1 + (f.hoiNcThem || 0)) * CF.hoiNcGiay * (0.5 + 0.5 * f.ti.SPR) * (f.kinh === 'duong' ? CF.kinh.duongNc : 1) * f.ncMax * Math.max(0, 1 - CF.hoiNcGiam * (tang(f, 'nhiem_doc') + tang(f, 'noi_thuong'))) * dt);
        if (f.chuThien && f.hp > 0) { const h0 = f.hp; f.hp = Math.min(f.hpMax, f.hp + CF.tm.khHoi * f.hpMax / mult * dt); f.nc = Math.min(f.ncMax, f.nc + CF.tm.ncHoi * (f.kinh === 'duong' ? CF.kinh.duongNc : 1) * f.ncMax * dt); if (f === ta) chuThien += f.hp - h0; }   // Chu Thiên theo HP gốc (không nhân hpTran)
        f.ky.forEach(x => x.prog += dt);
      }
      if (ta.hp <= 0 || dich.hp <= 0) break;
      const thu = ta.luot <= dich.luot ? [ta, dich] : [dich, ta];
      for (const f of thu) {
        const o = f === ta ? dich : ta; if (f.luot > 0 || f.stunT > 0 || f.brkT > 0 || f.lock > 0 || f.hp <= 0 || o.hp <= 0) continue;
        if (!dungVatLuc(f)) {
          const x = f.kns.find(x => x.prog >= x.need && (!x.vat || x.con > 0) && du(f, x.hd) && !nang(f, x) && ncCan(f, x) <= f.nc + 1e-9 && anToan(f, x) && !(x.hd.muc_tieu === 'ban_than' && laKhien(x.k) && f.khien));
          if (x) { x.prog = 0; thiTrien(f, o, x); }
          else if (f.tt.te_liet && R() < CF.teLiet * f.tt.te_liet.tang) { if (f === ta) l++; cong(f).n++; }   // tê liệt: hỏng đòn
          else ra(f, o, f.xThuong, true);
        }
        f.luot = nhipLuot(f);
        if (agg[f.ben] && t - agg[f.ben].t0 >= CF.gopLog) xa();
        if (thuLiem && dich.hp <= CF.thuLiemHp * dich.hpMax) { thuLiemOk = true; break; }
        if (dungTap) break;
      }
      if (thuLiemOk || dungTap) break;
    }
    const win = thuLiemOk || (dungTap ? dungTap === dich : dich.hp <= 0 ? true : ta.hp <= 0 ? false : ta.hp / ta.hpMax > dich.hp / dich.hpMax);
    xa();
    const kt = dungTap ? { f: dungTap === dich ? ta : dich, ghi: `${dungTap.ten} vỡ Thế, hai bên dừng tay.` } : thuLiemOk ? { f: ta, ghi: `${ta.ten} thu liễm, dừng tay khi ${dich.ten} còn yếu.` } : dich.hp <= 0 ? { f: ta, ghi: `${dich.ten} gục.` } : ta.hp <= 0 ? { f: dich, ghi: `${ta.ten} gục.` } : { f: win ? ta : dich, ghi: `Hết ${CF.tMax} giây: so khí huyết còn lại, ${win ? ta.ten : dich.ten} hơn.` };
    ghiNhip(kt.f, { ghi: kt.ghi });
    ta.hp = Math.max(0, ta.hp);
    return {
      win, theDo: !!TD, theDau: Math.round(100 * T.batDau), lv: dich.lv, ten: dich.ten, nhip, luot: l, giay: +t.toFixed(1), hetGio: t >= CF.tMax - 1e-9, chuThien: Math.round(chuThien), thuLiem: thuLiemOk, dungVat, dungAk, dungKy: [...dungKy],
      ta: { huong: ta.huong ? CF.huong[ta.huong.split('_')[0]][ta.huong.split('_')[1]][0] : null, hp: Math.round(ta.hp / mult), hp0: Math.round(ta0.hp), hpMax: ta.hpThat, nc: Math.round(ta.nc), tl: Math.round(ta.tl), tam: Math.round(ta.tam), ten: ta.ten, bk: ta.w.id, nguongThe: ta.nguongThe, ky: ta.kns.map(x => x.k.ten), thuong: ta.xThuong ? ta.xThuong.k.ten : 'Tay không' },
      dich: { hp: Math.round(Math.max(0, dich.hp) / mult), hpMax: dich.hpThat, ten: dich.ten, he: dich.he, bac: dich.bac, bk: dich.w.id, nguongThe: dich.nguongThe, ky: dich.kns.map(x => x.k.ten), thuong: dich.xThuong ? dich.xThuong.k.ten : (dich.thu ? 'Vuốt, nanh' : 'Tay không') }
    };
  }


  // ---------- đánh từ trạng thái S ----------
  function thuanThuc(ids) {
    if (!window.KN || !KN.tu) return;
    const goc = window.log; window.log = (t, c) => { if (!/^Tu luyện «/.test(t)) goc(t, c); };   // KN.tu không trôi giờ nhưng log mỗi lần: lọc dòng đó
    try { ids.forEach(id => { if (S.kn[id]) KN.tu(id, CF.thuanThuc, 'thuc_chien'); }); } finally { window.log = goc; }
  }
  function danh(opt) {
    opt = opt || {}; const cb = S.chuan_bi || {}, ten = cb.ngoai || CF.ngoaiMacDinh;
    const nO = window.MK ? MK.cur().ngoai_vat : 4, vt = t => (window.CTC && CTC.vatTran(t)) || CF.vat[t] || {}, ngoai = ten.slice(0, nO).filter(Boolean).map(t => ({ ten: t, hp: vt(t).hp || 0, nc: vt(t).nc || 0, con: (S.tui && S.tui[t]) || 0 }));
    const ta = taNguoiChoi(opt), dich = taDich(opt); dich.lv = opt.lv;
    const kq = danhThuan(ta, dich, { rnd: typeof rnd === 'function' ? rnd : Math.random, thuLiem: opt.thuLiem, tienCong: opt.tienCong, ngoai, nguong: cb.nguong, nacTa: S.nac });
    kq.lv = opt.lv; S.hp = Math.max(1, kq.ta.hp);   // = % khí huyết trận còn lại × khí huyết thật S.nc = kq.ta.nc; S.tl = Math.max(0, kq.ta.tl); S.tam = Math.max(0, kq.ta.tam);
    kq.dungVat.forEach(t => { if (S.tui[t]) themVat(t, -1, window.HTR ? HTR.mauTot(t) : undefined); });   // G10.3: dùng viên màu cao nhất trước
    Object.entries(kq.dungAk).forEach(([t, n]) => { for (let i = 0; i < n && S.tui[t]; i++) themVat(t, -1, window.HTR ? HTR.mauTot(t) : undefined); });
    thuanThuc(kq.dungKy); if (window.DAN && DAN.sauTran) DAN.sauTran(); return kq;
  }

  window.CHIEN = { CF, moHuong, huongTa, chonHuong, theTonPct, theTonAk, laAk, cdGiay, hpTranNac, lgNac, lgTa, chuThienNguoi, soSlot, nguongNpc, laKhien, taNguoiChoi, taDich, danhThuan, danh };
})();
