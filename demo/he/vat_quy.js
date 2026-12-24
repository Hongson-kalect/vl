/* VQ — vật quý là món có thật (the_gioi/188 §3–§6; bước 4.4e0, Đ1 + Đ2). Nạp sau hai_le.js. Tắt: ?vq=0 (về cách cũ: mua bằng bạc). Dữ liệu: du_lieu/vat_quy.json. MỌI SỐ LÀ TẠM (CF).
   - Vật quý: nguyên liệu quý (món chính để luyện đan căn cốt, vật ngộ tính), món lõi, pháp bảo tốt. Nguồn không ra thẳng viên đan: phải luyện (dan_tu.js; người dùng chốt 2026-12-24). Phẩm lam < tím < vàng < đỏ. Không mua thẳng bằng bạc được nữa; chỉ ra từ nguồn thật: thú đầu đàn, điểm quý dải 4–5, bí cảnh, cơ duyên lớn.
   - NPC giữ: mục { ten, so: 1, mau, q: 1, nguon, ngay } CHỈ trong p.bau, không đếm trong p.tui (như pháp bảo; pháp bảo thì giao cho phap_bao_npc.js). Người chơi: túi có màu (S.tui, S.tuiMau) và S.bau.
     Kho thế lực: S.tgx.tl[k].quy, ghi tên từng món. Điểm vô chủ: S.vqCho[điểm]. Đấu giá riêng: S.dgq (món, màu, người bán).
   - Mỗi tháng: người có món tự cân nhắc (dùng, giữ, nộp kho, bán); người đứng đầu cân nhắc từng món trong kho (ban đổi cống hiến, giữ cho mình, bán, để đó). Món mới vào kho được giữ một tháng rồi mới xét, để ai cũng kịp xin.
   - Tổng số món toàn thế giới có trần CF.tran; quá thì món lam cũ nhất bị bán vào hàng thường. */
(function () {
  'use strict';
  const D = (window.DATA_HE || {}).vat_quy;
  if (!D || typeof S === 'undefined' || !window.CN || !window.TUH || !window.HTR || !window.GC || !window.TLV || !window.TLQY || !window.PBN || !window.DTU || /[?&]vq=0(&|$)/.test(location.search)) return;
  const VQ = window.VQ = { D, dem: { ra: {}, mau: {}, huong: {}, dung: {} } };
  const CF = VQ.CF = { tran: 300, doan: { nguoi: 3, p: 0.045, pMax: 0.4, ton: 0.2, lau: 3 },   // đoàn đi xa: ít nhất mấy người, khả năng được theo mỗi người, trần, bạc (× T dải), mấy tháng
   
    cot: { trang: 3, xanh: 2, tim: 3, vang: 4, do: 5 }, sanThap: 3,         // căn cốt mỗi viên; dải 1–2 không thấp hơn mức cũ
    ngo: { trang: 5, xanh: 3, tim: 5, vang: 6, do: 8 },
    gia: { trang: 0.5, xanh: 0.8, tim: 1.6, vang: 3.2, do: 6.4 },           // × T(dải)
    diem: { trang: 12, xanh: 18, tim: 30, vang: 48, do: 66 },               // cống hiến để đổi ở kho (trần 72)
    khai: { tam: 1, xet: 8, nguy: 0.12, thuong: 2, tamNg: 60 },              // điểm vô chủ: trong mấy chặng, xét mấy người, khả năng bị thương, mấy tháng, tinh lực người chơi
    khoi: 0.45, phi: 0.05, tamDg: 6, tien: 0.7, bot: 0.8, e: 3,             // đấu giá: khởi điểm, phí, mấy chặng, phần túi dám bỏ, ế thì bớt giá, ế mấy lần thì trả lại
    kho: { dk: 0.12, uy: 0.05, cho: 0.03, cu: 12 }, thoi: 0.45, nhieu: 0.05 };
  const MAUS = HTR.MAUS, M4 = MAUS.slice(1), t = (k, b) => LOI.t('vq.' + k, b), idx = () => TH.idx(), ngam = () => !!(window.TG && TG.ngam), tenNut = n => (NODE[n] || {}).ten || n;
  const rb = (...a) => RNG.bam(['vq', window.NPC_SEED || 1].concat(a).join('|')), song = p => !!p && !p.vo && !p.chet, L = p => CN.L(p), tenK = k => (typeof FACT === 'function' && FACT(k)) || k;
  const cong = (o, k) => { o[k] = (o[k] || 0) + 1; }, dem = k => cong(VQ.dem, k), chonW = (w, u) => { const s = w.reduce((a, x) => a + x, 0); u *= s; for (let i = 0; i < w.length; i++) { u -= w[i]; if (u < 0) return i; } return w.length - 1; };
  const NLT = {}; DATA_HE.nguyen_lieu.forEach(n => { NLT[n.ten] = n; });
  const LOIM = {}; for (const he in D.loi) for (const d in D.loi[he]) D.loi[he][d].forEach(x => { LOIM[x] = [he, +d]; });
  // phần thân của loài thú trong bảng rơi: món chính cho đan căn cốt hoặc vật ngộ tính, theo hướng của loài (không tính nội đan: nội đan là thú đan, rơi thẳng ở dau_o.js)
  const PHAN = {}, PT = {}; DATA_HE.nguyen_lieu.forEach(n => { if (n.nhom !== 'yeu_thu' || n.id.startsWith('NL-DAN')) return; const l = Object.keys(D.thu).find(x => n.ten.includes(x)); if (!l) return; const h = D.thu[l].find(x => x === 'cot' || x === 'ngo'); if (!h) return; PT[n.ten] = [h, h === 'ngo' ? Math.max(3, n.dai) : n.dai]; (PHAN[l] = PHAN[l] || []).push(n); });
  VQ.phanThu = ten => { const x = PT[ten]; if (!x) return []; const c = DTU.ctCua(x[0], x[1]); return c && !c.nl.some(id => (TN.nl[id] || {}).t === ten) ? [{ ten: c.ten, chinh: ten, phu: c.phu, dai: x[1], loai: x[0], bac: 'rat_hiem' }] : []; };

  // ---------- món ----------
  VQ.la = b => !!(b && b.q);
  VQ.daiMon = ten => (NLT[ten] || {}).dai || (PB.MON[ten] || {}).dai || (LOIM[ten] || [])[1] || 1;
  VQ.themLoi = (ten, d) => { LOIM[ten] = ['moi', d]; };                         // than_cong.js: món thay mọi hệ
  VQ.heLoi = ten => (LOIM[ten] || [])[0] || null;
  VQ.gia = b => (PB.MON[b.ten] ? CTC.gia(b.ten, b.mau) : Math.round(GC.T(VQ.daiMon(b.ten)) * CF.gia[b.mau || 'trang']));
  VQ.ten = b => t('ten', { ten: b.ten, mau: HTR.TEN_MAU[b.mau] });
  VQ.chanMua = d => d >= 3;                                                    // tu_hanh.js: căn cốt dải này không mua bằng bạc được
  VQ.themCot = (d, mau) => (d < 3 ? Math.max(CF.sanThap, CF.cot[mau] || 3) : CF.cot[mau] || 3);
  VQ.themNgo = mau => CF.ngo[mau] || 5;
  const dungMau = (ten, mau) => { const c = (NLT[ten] || {}).mau_co_the_co; if (!c || c.includes(mau)) return mau; const i = MAUS.indexOf(mau); return c.slice().sort((a, b) => Math.abs(MAUS.indexOf(a) - i) - Math.abs(MAUS.indexOf(b) - i))[0]; };
  const PBD = {}; Object.keys(PB.MON).sort().forEach(ten => { const m = PB.MON[ten]; if (!m.ht && m.x && m.x.npc && !CTC.an(m.c)) (PBD[m.dai] = PBD[m.dai] || []).push(ten); });
  // o: { nguon, huong, dai, mau: tỉ lệ bốn màu, he, khoa }
  VQ.tao = o => {
    let h = o.huong || Object.keys(D.huong)[chonW(Object.values(D.huong), rb('h', o.khoa))], d = Math.max(1, Math.min(5, o.dai)); const mau = M4[chonW(o.mau, rb('m', o.khoa))], u = rb('t', o.khoa); let ten;
    if (h === 'cot' || h === 'ngo') { const P = o.loai && PHAN[o.loai], ds = P ? P.filter(n => Math.abs(n.dai - d) === Math.min(...P.map(z => Math.abs(z.dai - d)))).map(n => n.ten) : DTU.chinhCua(h, h === 'ngo' ? Math.max(3, d) : d); ten = ds[Math.floor(u * ds.length)]; } else if (h === 'pb') { const ds = PBD[Math.max(2, d)] || PBD[2]; ten = ds[Math.floor(u * ds.length)]; }
    else { const he = D.loi[o.he] ? o.he : Object.keys(D.loi)[Math.floor(rb('he', o.khoa) * Object.keys(D.loi).length)], ds = D.loi[he][Math.max(3, d)]; ten = ds[Math.floor(u * ds.length)]; }
    const b = { ten, so: 1, mau: PT[ten] && o.loai ? mau : dungMau(ten, mau), q: 1, nguon: o.nguon, ngay: S.ngay }; cong(VQ.dem.ra, o.nguon); cong(VQ.dem.mau, b.mau); cong(VQ.dem.huong, h); return b;
  };
  // đưa món cho NPC p hoặc người chơi (S). o.im: không báo; o.node, o.biet: cho tin (tranh_quy.js)
  VQ.trao = (ai, b, o) => {
    o = o || {}; const node = o.node || ai.node;
    if (ai === S) { if (HTR.cho(b.ten, b.mau) < 1) HTR.dat(b.ten, 1, b.mau); else themVat(b.ten, 1, b.mau);   /* túi đầy vẫn cầm được món quý, không để rơi mất */ if (!(PB.MON[b.ten] && window.NPB && NPB.bat)) (S.bau = S.bau || []).push({ ten: b.ten, so: 1, nguon: b.nguon, ngay: S.ngay, mau: b.mau, q: 1 }); if (!o.im) log(t('duoc', { mon: VQ.ten(b) }), 'g'); }
    else if (PB.MON[b.ten]) PBN.nhan(ai, b.ten, b.mau, b.nguon); else (ai.bau = ai.bau || []).push({ ten: b.ten, so: 1, mau: b.mau, q: 1, nguon: b.nguon, ngay: S.ngay });
    if (window.TRQ) TRQ.lo(ai, b, node, o.biet); return true;
  };
  VQ.khoCua = k => { const s = k && S.tgx && S.tgx.tl[k]; return s ? s.quy || (s.quy = []) : null; };
  VQ.vaoKho = (k, b) => { const q = VQ.khoCua(k); if (!q) return false; q.push(Object.assign({}, b, { ngay: S.ngay, t: idx() })); dem('vao_kho'); if (!ngam() && S.thanh_vien && S.thanh_vien[k]) log(t('kho_moi', { the_luc: tenK(k), mon: VQ.ten(b) }), 'a'); return true; };

  // ---------- món này lợi gì cho p: { pt: % tu hành quy đổi (đã nhân số nấc còn hưởng), c: công thức đan, m: mặt căn cốt, ngo } ----------
  const conHuong = nac => { const d = TUH.CF.dai[TUH.daiCot(nac) - 1]; return d ? d.toi - nac + 2 : 1; };
  const loiCt = (p, c, mau) => {
    if (c.loai === 'cot') { if (TUH.daiCot(p.nac) !== c.dai) return null; const m = TUH.matNpc(p, VQ.themCot(c.dai, mau)).sort((x, y) => y.pt - x.pt)[0]; return m && m.pt > 0 ? { pt: m.pt * conHuong(p.nac), m, c } : null; }
    const ng = p.ngo == null ? 50 : p.ngo; if ((p.ngo_vat || {})[c.ten] || ng >= TUH.CF.ngoMax || TUH.daiCot(p.nac) < 2) return null; const x = Math.min(VQ.themNgo(mau), TUH.CF.ngoMax - ng); return { pt: x * 0.8 * Math.min(4, conHuong(p.nac)), ngo: x, c };
  };
  VQ.loi = (p, b) => {
    let tot = null; for (const c of DTU.ctQuy(b.ten)) { const x = loiCt(p, c, b.mau); if (x && (!tot || x.pt > tot.pt)) tot = x; }
    if (LOIM[b.ten] && VQ.canLoi) { const x = VQ.canLoi(p, b); if (x && (!tot || x.pt > tot.pt)) tot = x; }   // 4.4f: người đang kẹt mốc thần công
    return tot;
  };
  VQ.dang = (p, b) => { const x = VQ.loi(p, b); return x ? x.pt * GC.T(GC.dai(p.nac)) * TUH.CF.giaTri : 0; };   // đáng bao nhiêu bạc với p
  const giaTB = b => VQ.gia(b) * CF.khoi * 1.3;                                // bán được chừng này
  const boMon = (p, b) => { p.bau = p.bau.filter(x => x !== b); };
  VQ.bo = boMon;
  // luyện rồi dùng: true nếu món đã mất (thành hoặc hỏng); false: chưa ai luyện cho
  VQ.dung = (p, b) => {
    const x = VQ.loi(p, b); if (!x || !x.c) return false; const r = DTU.luyenNpc(p, x.c); if (!r) return false; boMon(p, b); if (r === 'hong') { dem('hong'); return true; } cong(VQ.dem.dung, x.c.loai);
    if (x.m) TUH.tangNpc(p, x.m); else { (p.ngo_vat || (p.ngo_vat = {}))[x.c.ten] = 1; p.ngo = (p.ngo == null ? 50 : p.ngo) + x.ngo; TUH.dem.ngo++; } return true;
  };

  // ---------- nguồn ----------
  // thú đầu đàn bị hạ: loai nguồn 'tinh_anh' | 'thu_linh' | 'thu_vuong'; ds: đội hạ được (S hoặc NPC, người đầu dẫn đội)
  const nguoiHop = (ds, b) => (ds.includes(S) ? S : ds.map((p, i) => ({ p, i, v: VQ.dang(p, b) })).sort((x, y) => y.v - x.v || x.i - y.i)[0].p);
  VQ.tuThu = (nguon, ds, node, loai, nac, tuoi) => {   // tuoi: 0–1, tinh anh già dễ ra món hơn, nhiều tím hơn (188 §8b)
    const N = D.nguon[nguon], H = D.thu[loai]; if (!N || !H) return []; const kh = [nguon, idx(), node, loai].join('/'), g = tuoi || 0, p = N.pGia ? N.p + (N.pGia - N.p) * g : N.p, mau = N.mauGia ? N.mau.map((v, i) => v + (N.mauGia[i] - v) * g) : N.mau; if (rb('co', kh) >= p) return [];
    const n = N.hai && rb('hai', kh) < N.hai ? 2 : 1, ra = [];
    for (let i = 0; i < n; i++) { const b = VQ.tao({ nguon, huong: H[1] && rb('phu', kh, i) < D.phu ? H[1] : H[0], he: D.he_thu[loai], loai, dai: GC.dai(nac), mau, khoa: kh + i }); VQ.trao(nguoiHop(ds, b), b, { node, biet: ds.filter(x => x !== S).map(x => x.id) }); ra.push(b); }
    return ra;
  };
  const diemQuy = () => ((window.TN && TN.diem) || []).filter(d => (d.nl || []).some(([id]) => TN.nl[id] && TN.nl[id].d >= 4));
  VQ.diemQuy = diemQuy;
  const sinhDiem = () => {
    const N = D.nguon.diem, T = idx();
    for (const d of diemQuy()) {
      if ((T + Math.floor(rb('pha', d.id) * N.cach)) % N.cach) continue; const c = S.chuDiem && S.chuDiem[d.id], cho = S.vqCho || (S.vqCho = {}); if (!(c && c.k) && cho[d.id]) continue;
      const nl = d.nl[Math.floor(rb('nl', d.id, T) * d.nl.length)][0], b = VQ.tao({ nguon: 'diem', dai: 3 + chonW(D.diem.dai, rb('dai', d.id, T)), mau: N.mau, he: (NLT[TN.nl[nl].t] || {}).nguyen_to, khoa: d.id + '/' + T });
      if (!(c && c.k && VQ.vaoKho(c.k, b))) { b.n = d.n; cho[d.id] = b; dem('vo_chu'); if (window.TL) TL.tao({ id: 'vqd_' + d.id + '_' + T, t: t('tin_diem', { noi: tenNut(d.n) }), node: d.n, nong: 0.12, loai: 'vat_quy_dat' }); }
    }
  };
  CN.dangKyHD('vq_khai', { nhu: 'kiem_bac', loi: ['lay_duoc', 'th_tien_do'], hai: ['viec_nguy', 'do_duong'], nhieu: c => L(c.a) * CF.nhieu });
  const ranh = p => song(p) && !(p.bt > 0) && !((p.giam || 0) > S.ngay);
  const khai = () => {
    for (const id in S.vqCho || {}) {
      const b = S.vqCho[id]; if (!NODE[b.n]) { delete S.vqCho[id]; continue; } if (S.ngay === b.ngay) continue; const biet = Object.values(S.tin_tg || {}).filter(x => x.id.startsWith('vqd_' + id + '_')); let tot = null;
      const ung = NPCS.filter(p => ranh(p) && NHO.hop(p.node, b.n) <= CF.khai.tam && (p.node === b.n || biet.some(x => x.biet[p.id] != null))).sort((x, y) => XH.sm(y) - XH.sm(x) || x.id - y.id).slice(0, CF.khai.xet);
      for (const p of ung) { const x = VQ.loi(p, b), r = CN.xet(p, 'vq_khai', { khoa: idx() + id, g: giaTB(b), pt: x ? x.pt : 0, nguy: L(p) * CF.khai.nguy * 2, do: p.node === b.n ? 0 : L(p) * KB.CF.duong }).diem; if (r > 0 && (!tot || r > tot.r)) tot = { p, r }; }
      if (!tot) continue; delete S.vqCho[id]; dem('khai'); if (rb('kn', id, idx()) < CF.khai.nguy) tot.p.bt = Math.max(tot.p.bt || 0, CF.khai.thuong); VQ.trao(tot.p, b, { node: b.n });
    }
  };
  VQ.khaiNg = id => {
    const b = (S.vqCho || {})[id]; if (!b || b.n !== S.node) return false; if ((S.tam || 0) < CF.khai.tamNg) return log(t('het_suc'), 'b'), false; if (HTR.dayRoi(b.ten, b.mau)) return false;
    S.tam -= CF.khai.tamNg; delete S.vqCho[id]; dem('khai_ng'); VQ.trao(S, b); return true;
  };
  // bí cảnh đóng: người mang vật chính ra còn được một món quý. Cơ duyên lớn của NPC và người chơi: cũng vậy
  const tuBiCanh = (ai, nac, khoa, node) => { if (!ai || (ai !== S && !song(ai))) return; VQ.trao(ai, VQ.tao({ nguon: 'bi_canh', dai: Math.max(3, GC.dai(nac)), mau: D.nguon.bi_canh.mau, khoa }), { node }); };
  VQ.coDuyenS = id => tuBiCanh(S, S.nac, 'cd' + id, S.node);   // than_cong.js gọi khi người chơi xong cơ duyên lớn
  if (window.BC && BC.dong) { const d0 = BC.dong; BC.dong = function (b) { const r = d0.apply(this, arguments); if (b.vatChu != null) tuBiCanh(b.vatChu === 'nc' ? S : NPCS[b.vatChu], b.nac[1], 'bc' + b.id, b.node); return r; }; }
  if (window.CD && CD.apNpc && CD.quy) { const a0 = CD.apNpc; CD.apNpc = function (p, ev) { const r = a0.apply(this, arguments); const e = ev; if (e && e.id && CD.quy(e)) tuBiCanh(p, p.nac, 'cd' + e.id, p.node); return r; }; }

  // ---------- NPC đang giữ món ----------
  const H = CN.dangKyHD, nhieu = c => L(c.a) * CF.nhieu;
  H('vq_dung', { loi: ['th_tien_do'], hai: [], nhieu });
  H('vq_ban', { loi: ['lay_duoc'], hai: [], nhieu });
  H('vq_nop', { loi: ['lay_duoc', 'nghia_vu'], hai: [], nhieu });
  H('vq_giu', { loi: ['hy_vong'], hai: ['viec_nguy'], nhieu });   // nguy: tin đã lộ, lo bị cướp (tranh_quy.js)
  // sau này dùng được không: món của đan dải kế; món lõi thì 4.4f thêm
  VQ.sau = (p, b) => { const d = TUH.daiCot(p.nac), l = VQ.sauLoi && LOIM[b.ten] ? VQ.sauLoi(p, b) : 0; return Math.max(l, DTU.ctQuy(b.ten).some(c => c.loai === 'cot' && c.dai === d + 1) ? Math.max(0.1, 1 - 0.3 * (TUH.CF.dai[d - 1] ? TUH.CF.dai[d - 1].toi - p.nac : 1)) : 0); };
  VQ.can = (p, b) => {
    const x = VQ.loi(p, b), g = VQ.gia(b), khoa = idx() + b.ten + b.mau, ban = [], dc = !!(x && x.c) && DTU.duoc(p, x.c);
    if (dc) ban.push({ id: 'vq_dung', diem: CN.xet(p, 'vq_dung', { khoa, pt: x.pt }).diem });
    ban.push({ id: 'vq_ban', diem: CN.xet(p, 'vq_ban', { khoa, g: giaTB(b) * 0.9 }).diem });
    if (p.k && VQ.khoCua(p.k)) ban.push({ id: 'vq_nop', diem: CN.xet(p, 'vq_nop', { khoa, g: Math.min(1, Math.max(0, (72 - (p.diemCH || 0)) / 72)) * g * 0.6, nv: b.mau === 'vang' || b.mau === 'do' }).diem });
    const hv = VQ.sau(p, b); if (hv || (x && !dc)) ban.push({ id: 'vq_giu', diem: CN.xet(p, 'vq_giu', { khoa, val: x ? x.pt * GC.T(GC.dai(p.nac)) * TUH.CF.giaTri : g, hv: x ? 0.8 : hv, nguy: window.TRQ ? TRQ.noiLo(p, b) : 0 }).diem });
    return CN.chon(ban);
  };
  const guiDg = (b, ban, nut) => { const L = S.dgq || (S.dgq = []); L.push({ id: S.dgqId = (S.dgqId || 0) + 1, b: { ten: b.ten, mau: b.mau, nguon: b.nguon }, ban, nut, khoi: Math.max(1, Math.round(VQ.gia(b) * CF.khoi)), t: idx(), e: 0, ng: 0 }); dem('dg_gui'); };
  VQ.nguoiGiu = () => {
    for (const p of NPCS) {
      if (!song(p) || !p.bau || !p.bau.some(VQ.la)) continue;
      for (const b of p.bau.filter(VQ.la)) {
        if (b.ngay === S.ngay) continue;   // món mới về tay: tháng sau mới quyết (tin kịp lan)
        const c = VQ.can(p, b); if (!c) continue;
        if (c.id === 'vq_dung') VQ.dung(p, b); else if (c.id === 'vq_ban') { boMon(p, b); guiDg(b, { p: p.id }, p.node); }
        else if (c.id === 'vq_nop') { boMon(p, b); p.diemCH = Math.min(72, (p.diemCH || 0) + Math.round(CF.diem[b.mau] * 0.7)); VQ.vaoKho(p.k, b); dem('nop'); } else { dem('giu'); if (window.TRQ) TRQ.phong(p, b); }
      }
    }
  };

  // ---------- người đứng đầu xét kho ----------
  H('vq_kho_doi', { loi: ['tl_doan_ket', 'tl_suc'], hai: ['tl_ton'], nhieu: c => c.M * 0.03 });
  H('vq_kho_rieng', { loi: ['tl_suc'], hai: ['tl_doan_ket'], nhieu: c => c.M * 0.03 });
  H('vq_kho_ban', { loi: ['tl_thu'], hai: ['tl_doan_ket'], nhieu: c => c.M * 0.03 });
  H('vq_kho_de', { loi: ['tl_uy'], hai: ['tl_ngoi_yen'], nhieu: c => c.M * 0.03 });
  VQ.xetKho = (k, b, trong) => {
    const s = S.tgx.tl[k], M = Math.max(50, s.m || 50), a = TLQY.nguoi(k), dau = TLQY.thuLinh(k), g = VQ.gia(b), c = CF.diem[b.mau], khoa = k + idx() + b.ten + b.mau, thieu = s.am ? 1 : CN.kep(1 - s.bac / (3 * M), 0, 1), cu = (idx() - b.t) / CF.kho.cu;
    const can = trong.filter(p => p !== dau && ranh(p)).map(p => ({ p, v: VQ.dang(p, b) })).filter(x => x.v > 0), du = can.filter(x => (x.p.diemCH || 0) >= c).sort((x, y) => y.v * (1 + (y.p.diemCH || 0) / 72) - x.v * (1 + (x.p.diemCH || 0) / 72) || x.p.id - y.p.id)[0];
    const vd = song(dau) ? VQ.dang(dau, b) : 0, ban = [{ id: 'vq_kho_de', diem: CN.xet(a, 'vq_kho_de', { M, khoa, uy: M * CF.kho.uy, cho: M * CF.kho.cho * (1 + 3 * cu) }).diem }];
    if (du) ban.push({ id: 'vq_kho_doi', p: du.p, diem: CN.xet(a, 'vq_kho_doi', { M, khoa, dk: M * CF.kho.dk + g * 0.3, suc: du.v, ton: g * 0.2 * (1 + thieu) }).diem });
    if (vd > 0) ban.push({ id: 'vq_kho_rieng', p: dau, diem: CN.xet(a, 'vq_kho_rieng', { M, khoa, suc: vd, dk: can.length ? M * CF.kho.dk : 0 }).diem });
    ban.push({ id: 'vq_kho_ban', diem: CN.xet(a, 'vq_kho_ban', { M, khoa, thu: giaTB(b) * (0.5 + thieu + Math.min(1, cu)), dk: can.length ? M * CF.kho.dk : 0 }).diem });
    return ban.sort((x, y) => y.diem - x.diem)[0];
  };
  VQ.kho = () => {
    const nha = {}; let co = false; for (const k in S.tgx.tl) if ((S.tgx.tl[k].quy || []).length) { nha[k] = []; co = true; } if (!co) return; NPCS.forEach(p => { if (song(p) && nha[p.k]) nha[p.k].push(p); });
    for (const k of Object.keys(nha).sort()) for (const b of S.tgx.tl[k].quy.slice()) {
      if (idx() <= b.t) continue; const x = VQ.xetKho(k, b, nha[k]); if (x.id === 'vq_kho_de') continue; const s = S.tgx.tl[k]; s.quy.splice(s.quy.indexOf(b), 1); dem(x.id);
      if (x.id === 'vq_kho_ban') guiDg(b, { k }, (nha[k][0] || {}).node || S.node); else { if (x.id === 'vq_kho_doi') x.p.diemCH -= CF.diem[b.mau]; if (window.SU) SU.ghi('ban_vat_quy', TLQY.thuLinh(k).node ? TLQY.thuLinh(k) : null, x.p, x.p.node, { k, ten: b.ten, mau: b.mau }); VQ.trao(x.p, b); }
    }
  };
  VQ.diemDoi = b => CF.diem[b.mau];
  VQ.doiKho = (k, i) => {
    const q = VQ.khoCua(k), b = q && q[i], c = b && CF.diem[b.mau]; if (!b || !(S.thanh_vien || {})[k]) return false; if (((S.ch || {})[k] || 0) < c) return log(t('thieu_diem', { can: c, con: Math.floor((S.ch || {})[k] || 0) }), 'b'), false; if (HTR.dayRoi(b.ten, b.mau)) return false;
    S.ch[k] -= c; q.splice(i, 1); dem('doi_ng'); return VQ.trao(S, b);
  };

  // ---------- đấu giá vật quý ----------
  const traGia = (q, b) => Math.min((q.bac || 0) * CF.tien, VQ.dang(q, b) * (1 + 0.3 * CN.tg(q, 'tham', 'ham_vo')));
  VQ.chotDg = () => {
    const con = []; for (const e of S.dgq || []) {
      if (e.t >= idx()) { con.push(e); continue; }
      const ban = e.ban.p != null ? NPCS[e.ban.p] : null, gia = NPCS.filter(q => song(q) && q !== ban && NHO.hop(q.node, e.nut) <= CF.tamDg).map(q => ({ q, g: traGia(q, e.b) })).filter(x => x.g >= e.khoi); if (e.ng >= e.khoi && S.bac >= e.ng && !e.ban.nc) gia.push({ q: S, g: e.ng });
      gia.sort((a, b) => b.g - a.g);
      if (!gia.length) { e.e++; if (e.e < CF.e) { e.khoi = Math.max(1, Math.round(e.khoi * CF.bot)); e.t = idx(); con.push(e); continue; } dem('dg_e');
        // ế hẳn: bán lại làm hàng thường, người bán nhận nửa giá khởi điểm
        const x = Math.round(e.khoi * 0.5); if (ban && song(ban)) ban.bac = (ban.bac || 0) + x; else if (e.ban.k) STL.thu(e.ban.k, x); else if (e.ban.nc) S.bac += x; continue; }
      const w = gia[0], g = Math.round(Math.max(e.khoi, gia.length > 1 ? Math.min(w.g, gia[1].g + 1) : e.khoi)), b = Object.assign({ so: 1, q: 1 }, e.b);
      if (w.q === S && HTR.cho(b.ten, b.mau) < 1) { log(t('tui_day', { mon: VQ.ten(b) }), 'b'); con.push(Object.assign(e, { ng: 0, t: idx() })); continue; }
      w.q.bac -= g; const nhan = Math.round(g * (1 - CF.phi)); if (window.GV) GV.chim += g - nhan; if (ban && song(ban)) ban.bac = (ban.bac || 0) + nhan; else if (e.ban.k) STL.thu(e.ban.k, nhan); else if (e.ban.nc) { S.bac += nhan; log(t('ban_duoc', { mon: VQ.ten(b), bac: nhan }), 'g'); }
      dem(w.q === S ? 'dg_ng' : 'dg_ban'); if (w.q === S) log(t('trung', { mon: VQ.ten(b), bac: g }), 'g'); else if (e.ng) log(t('truot', { mon: VQ.ten(b), bac: g }), 'm'); VQ.trao(w.q, b, { im: 1 });
    }
    S.dgq = con;
  };
  VQ.raGia = (id, g) => { const e = (S.dgq || []).find(x => x.id === id); if (!e || e.ban.nc || g < e.khoi || S.bac < g) { log(t('thieu_bac'), 'b'); return false; } e.ng = g; log(t('da_ra', { mon: VQ.ten(e.b), bac: g }), 'm'); return true; };
  VQ.banNg = (ten, mau) => { if (!((HTR.bk(ten) || {})[mau] > 0)) return false; themVat(ten, -1, mau); goS(ten, mau); guiDg({ ten, mau, nguon: 'nguoi_choi' }, { nc: 1 }, S.node); log(t('da_gui', { mon: t('ten', { ten, mau: HTR.TEN_MAU[mau] }) }), 'm'); return true; };
  const goS = (ten, mau) => { const i = (S.bau || []).findIndex(b => b.q && b.ten === ten && b.mau === mau); if (i >= 0) S.bau.splice(i, 1); };
  VQ.goS = goS;
  const khopS = () => { if (!(S.bau || []).some(b => b.q)) return; const con = {}; S.bau = S.bau.filter(b => { if (!b.q) return true; const k = b.ten + b.mau; if (con[k] == null) con[k] = (HTR.bk(b.ten) || {})[b.mau] || 0; return con[k]-- > 0; }); };

  // ---------- trần ----------
  VQ.tatCa = () => { const r = []; NPCS.forEach(p => { if (song(p)) (p.bau || []).forEach(b => { if (b.q) r.push({ b, p }); }); }); for (const k in S.tgx.tl) (S.tgx.tl[k].quy || []).forEach(b => r.push({ b, k })); return r; };
  const giuTran = () => { const L = VQ.tatCa(); let du = L.length - CF.tran; if (du <= 0) return; for (const x of L.filter(x => x.b.mau === 'xanh').sort((a, c) => a.b.ngay - c.b.ngay)) { if (du-- <= 0) break; const g = Math.round(VQ.gia(x.b) * 0.5); if (x.p) { boMon(x.p, x.b); x.p.bac = (x.p.bac || 0) + g; } else { const q = S.tgx.tl[x.k].quy; q.splice(q.indexOf(x.b), 1); STL.thu(x.k, g); } dem('qua_tran'); } };

  // «Bán nguyên liệu» bán sạch túi: món quý thì để lại, muốn bán thì gửi đấu giá
  if (window.SH && SH.ban) { const b0 = SH.ban; SH.ban = function () { const L = (S.bau || []).filter(b => b.q && !PB.MON[b.ten] && ((HTR.bk(b.ten) || {})[b.mau] || 0) > 0); L.forEach(b => HTR.dat(b.ten, -1, b.mau)); try { return b0.apply(this, arguments); } finally { L.forEach(b => HTR.dat(b.ten, 1, b.mau)); } }; }

  // thế lực cử đoàn đi xa tìm vật quý (188 §8b điểm 1): người đứng đầu cân nhắc mỗi năm một lần; càng đông người càng dễ được, tốn bạc theo dải, đi CF.doan.lau tháng
  CN.dangKyHD('vq_doan', { loi: ['tl_suc'], hai: ['tl_ton'], nhieu: c => c.M * 0.03 });
  VQ.doan = () => {
    const T = idx(), C = CF.doan, dem0 = {}; NPCS.forEach(p => { if (song(p) && p.k) dem0[p.k] = (dem0[p.k] || 0) + 1; });
    for (const k of Object.keys(S.tgx.tl).sort()) {
      const s = S.tgx.tl[k], x = s.doanXa; if (x) { if (T < x.t) continue; delete s.doanXa; if (rb('dve', k, x.t) < x.p) { VQ.vaoKho(k, VQ.tao({ nguon: 'doan', dai: x.d, mau: D.nguon.doan.mau, khoa: 'doan' + k + x.t })); dem('doan_duoc'); } else dem('doan_khong'); continue; }
      if (s.am || (T + Math.floor(rb('dpha', k) * 12)) % 12) continue; const dau = TLQY.thuLinh(k), n = dem0[k] || 0; if (!song(dau) || n < C.nguoi) continue;
      const M = Math.max(50, s.m || 50), d = Math.max(2, Math.min(5, GC.dai(dau.nac))), p = Math.min(C.pMax, C.p * n), ton = Math.round(GC.T(d) * C.ton); if ((s.bac || 0) < ton + M * 0.5) continue;
      if (CN.xet(dau, 'vq_doan', { M, khoa: k + T, suc: p * GC.T(d) * CF.gia.tim, ton }).diem <= 0) continue; s.bac -= ton; if (window.GV) GV.chim += ton; s.doanXa = { t: T + C.lau, d, p }; dem('doan_di');
    }
  };
  VQ.thang = () => { if (!S.tgx || !S.tgx.tl) return; khopS(); VQ.chotDg(); khai(); sinhDiem(); VQ.doan(); if (window.TRQ) TRQ.thang(); VQ.nguoiGiu(); VQ.kho(); giuTran(); };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); try { VQ.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };

  // ---------- màn hình: mục Vật quý ở Tu hành ----------
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  VQ.html = () => {
    const r = [], p = s => r.push('<p class="m">' + s + '</p>'), nut = (k, v, chu, off) => ` <button class="u-btn" data-vq="${k}" data-v="${esc(v)}"${off ? ' disabled' : ''}>${esc(chu)}</button>`;
    for (const id in S.vqCho || {}) if (S.vqCho[id].n === S.node) p(esc(t('ui.cho', { mon: VQ.ten(S.vqCho[id]) })) + nut('khai', id, t('ui.khai', { tam: CF.khai.tamNg })));
    for (const k in S.thanh_vien || {}) if (S.thanh_vien[k]) (VQ.khoCua(k) || []).forEach((b, i) => p(esc(t('ui.kho', { the_luc: tenK(k), mon: VQ.ten(b) })) + nut('doi', k + '|' + i, t('ui.doi', { diem: CF.diem[b.mau] }), ((S.ch || {})[k] || 0) < CF.diem[b.mau])));
    (S.dgq || []).slice(0, 12).forEach(e => { const g = Math.round(Math.max(e.khoi, e.ng * 1.2)); p(esc(t(e.ban.nc ? 'ui.dg_minh' : e.ng ? 'ui.dg_ra' : 'ui.dg', { mon: VQ.ten(e.b), khoi: e.khoi, ng: e.ng })) + (e.ban.nc ? '' : [g, Math.round(g * 1.6)].map(x => nut('ra', e.id + '|' + x, t('ui.ra', { bac: x }), S.bac < x)).join(''))); });
    (S.bau || []).filter(b => b.q && S.tui[b.ten] > 0).forEach(b => p(esc(t('ui.co', { mon: VQ.ten(b) })) + nut('ban', b.ten + '|' + b.mau, t('ui.ban'))));
    return '<h3>' + esc(t('ui.tieu_de')) + '</h3>' + (r.length ? r.join('') : '<p class="m">' + esc(t('ui.trong')) + '</p>');
  };
  VQ.bam = (k, v) => { const a = v.split('|'); if (k === 'khai') VQ.khaiNg(v); else if (k === 'doi') VQ.doiKho(a[0], +a[1]); else if (k === 'ra') VQ.raGia(+a[0], +a[1]); else if (k === 'ban') VQ.banNg(a[0], a[1]); };
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { return h0.apply(this, arguments) + VQ.html(); };
    if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); nt.querySelectorAll('[data-vq]').forEach(b => b.onclick = () => { VQ.bam(b.dataset.vq, b.dataset.v); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; }
  }
})();
