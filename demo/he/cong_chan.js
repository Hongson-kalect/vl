/* Cổng chặn vào / ra (the_gioi/94; chốt người dùng 2026-12-03). MỌI SỐ LÀ TẠM, gom ở CC.CF.
   - Cổng nút: nút có địa điểm cong / son_mon / cong_gia_toc / cua_vao_an / ben_tau (lấy cái đầu theo thứ tự đó). Tới nút bị chặn = đứng NGOÀI cổng:
     không vào được địa điểm nào, vẫn đi tiếp được trên đường. Cổng địa điểm: văn phòng thế lực (vp:*) và nha môn.
   - Chặn vào: lần đầu (mỗi cổng nhớ riêng, S.da_qua) · ẩn thân · bị truy nã / thù hận · không đủ điều kiện (quyen_vao).
     Chặn ra: ẩn thân · bị truy nã / thù hận · đang áp giải người của chủ cổng.
   - Thành viên của thế lực chủ cổng qua thẳng (trừ ẩn thân, truy nã). Người quen / danh vọng chỉ giải lần đầu và điều kiện quen biết.
   - Tấn công = trận thật; thế lực chủ cổng tăng thù, treo thưởng khi đủ thù (S.cc_truy, he/nhiem_vu.js), tin lan. Chỉ người chơi bị chặn (NPC để sau).
   - Chưa có trong demo nên chưa xét: tang vật / hàng cấm / bí kíp lấy trộm, thư giới thiệu dạng vật phẩm, giới nghiêm, ban đêm,
     công pháp thân pháp / ẩn thân (lẻn hiện chỉ mở khi cải trang), xin gia nhập tại cổng, phản đồ.
   Trạng thái: S.cong = {key, node, dd, huong: 'vao'|'ra', tu, den}; S.da_qua[key]; S.cc_qua[key] (đã được cho qua, còn hiệu lực khi chưa rời nút);
   S.cc_thu[key|cách] = tháng đã thử; S.cc_truy[thế lực] = 1. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.DATA_HE || !DATA_HE.cong_chan) return;
  const D = DATA_HE.cong_chan, CC = window.CC = {};
  const CF = CC.CF = {
    truyTh: 40, thuTh: 30,                       // truy nã / thù hận (khớp NVB ttTh, ddQuyen thu_han)
    dvThuyet: 20,                                // danh vọng đủ để thuyết phục
    gacNac: { T1: 14, T2: 10, T3: 6, T4: 3, KDB: 10 },   // nấc người gác khi không có NPC thật
    gacTran: 4,                                  // NPC thật hơn mức này quá 4 nấc thì không phải người đứng gác
    gio: { thuyet_phuc: 1, hoi_lo: 1, lan: 4, thach_dau: 4, tan_cong: 4 },
    hoiLo: { goc: 1, thu: 2, truy: 3, p: 0.65, tham: 0.2, chinh: 0.35, truyTru: 0.15, min: 0.1, max: 0.95, thuFail: 5, nguy: 0.2, nguyTruy: 0.5 },
    lan: { p: 0.55, nac: 0.05, che: 0.1, thau: 0.35, min: 0.05, max: 0.9, thuFail: 8 },
    tanCong: { hp: 0.5, thThang: 25, thThua: 10 },
    tinNong: 0.08
  };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const ngam = () => !!(window.TG && TG.ngam);
  const rr = (...x) => typeof rK === 'function' ? rK('cg', ...x) : Math.random();
  const thang = () => window.TH ? TH.idx() : Math.floor((S.ngay - 1) / 30);
  const o = k => S[k] || (S[k] = {});
  const quanPhu = k => ((DATA.thu_the_luc || {})[k] || {}).linh_vuc === 'quan_phu';
  const tenK = k => k ? (typeof FACT === 'function' ? FACT(k) : k) : 'chủ cổng';
  const TRIEU = { dai_duc: 'C0-02', van_thuy: 'C0-03', thiet_lan: 'C0-04', sa_da: 'C0-05', tuyet_son: 'C0-06', van_diep: 'C0-07', phu_hai: 'C0-08' };   // cổng quan phủ ở nút không ghi quan phủ: triều đình nước đó
  const quanNut = node => (NODE[node].the_luc || []).find(quanPhu) || TRIEU[NODE[node].quoc_gia] || null;
  const dsDd = node => ((DATA.dia_diem || {})[node] || {}).dia_diem || [];

  // ---------- cổng ----------
  const NUT = D.loai_cong.filter(l => !l.trong);
  const loaiTrong = id => D.loai_cong.find(l => l.trong && (l.dia_diem === 'vp:' ? id.indexOf('vp:') === 0 : id === l.dia_diem));
  const chu = (node, L, d) => {
    if (d && d.id.indexOf('vp:') === 0) return d.the_luc || d.id.slice(3);
    const ds = NODE[node].the_luc || []; if (d && d.the_luc) return d.the_luc;
    const ten = k => ((DATA.thu_the_luc || {})[k] || {}).ten || '';
    const khopTen = ds.find(k => ten(k) && NODE[node].ten.indexOf(ten(k)) >= 0);
    // W0: chủ cổng = thế lực chi phối; không ai chi phối thì nơi mang tên mình → nha sở của cơ quan quan phủ → quan phủ → như cũ (hắc thị, khu đặc biệt)
    if (!L.quan && window.SHU) { const c = SHU.chi(node); if (c) return c; const doi = S.tgx && S.tgx.chi && node in S.tgx.chi; const nhaQuan = ds.find(k => quanPhu(k) && ((((window.DATA_HE || {}).tl_goc || {})[k] || {}).nha || []).includes(node)); return (!doi && (khopTen || nhaQuan)) || SHU.hc(node) || ds.find(k => !quanPhu(k)) || ds[0] || null; }
    return (L.quan ? quanNut(node) : khopTen || ds.find(k => !quanPhu(k))) || ds[0] || null;
  };
  CC.congNut = node => {
    for (const L of NUT) { const d = dsDd(node).find(x => x.id === L.dia_diem); if (d) return { key: 'n:' + node, node, L, d, k: chu(node, L, d), trong: false }; }
    return null;
  };
  CC.congDd = (node, id) => {
    const d = dsDd(node).find(x => x.id === id), L = d && loaiTrong(id);
    return L ? { key: 'd:' + node + ':' + id, node, L, d, k: chu(node, L, d), trong: true } : null;
  };
  const cua = c => c.dd ? CC.congDd(c.node, c.dd) : CC.congNut(c.node);
  const thuCua = g => ((S.qh[g.k] || {}).th) || 0;
  // chính sách cửa của nơi (chinh_sach.js), chỉ tính ở cổng vào nút: null = không có
  const cuaNut = g => (!g.trong && window.CSN ? CSN.cua(g.node) : null);
  const doiTh = g => { const v = cuaNut(g); return v == null ? 0 : (50 - v) * CSN.CF.cuaTh; };   // cửa gắt thì thù ít cũng bị chặn, cửa dễ thì bỏ qua nhiều hơn
  const nhaToi = n => !!(S.nhaO && S.gd && S.gd.nha && (S.gd.nha[S.nhaO] || {}).nut === n);
  const biTruy = g => thuCua(g) >= CF.truyTh + doiTh(g) || (!!g.L.quan && (NODE[g.node].the_luc || []).concat(quanNut(g.node) || []).some(k => quanPhu(k) && ((S.qh[k] || {}).th || 0) >= CF.truyTh));
  CC.biTruyO = node => { const g = CC.congNut(node); return !!g && biTruy(g); };
  const laTv = g => !!(g.k && S.thanh_vien[g.k]);
  // tội tịch không giấy: từ mức cửa này coi như cửa đóng, không miễn vì đã qua (nhà mình thì vẫn về được)
  const toiGat = (ai, v) => !!(window.TP && TP.toi && TP.toi(ai)) && v != null && v >= TP.CF.toi.cua;
  CC.lyDo = (g, huong) => {
    const r = [], an = S.tag.includes('an_than'), truy = biTruy(g);
    if (an) r.push('an_than');
    if (truy) r.push('truy_na'); else if (thuCua(g) >= CF.thuTh + doiTh(g)) r.push('thu_han');
    if (huong === 'vao') {
      if (!laTv(g)) {
        const giay = !!(window.LAO && !g.trong && LAO.coGiay(S, g.k));   // giấy thông hành (lao_cs.js)
        const v = cuaNut(g), da = o('da_qua')[g.key];   // bỏ ngỏ: không hỏi; gắt: lâu không tới phải khai lại; đóng: người lạ không được vào
        if (giay) { /* có giấy: khỏi khai báo, cửa đóng cũng vào được */ }
        else if (toiGat(S, v) && !nhaToi(g.node) && S.nha !== g.node) r.push('cua_dong');
        else if (v != null && v >= 80 && !da && !nhaToi(g.node)) r.push('cua_dong');
        else if (v == null || v >= 20) { if (!da || (v != null && v >= 60 && !nhaToi(g.node) && S.ngay - da > 30 * CSN.CF.cuaNho)) r.push('lan_dau'); }
        if (g.d.quyen_vao.split('|').every(x => !/thu_han|tra_phi/.test(x)) && !quyenGoc(g.d).ok) r.push('thieu');
      }
    } else if (window.NVB && S.nv && S.nv.giu) { const p = NPCS[S.nv.giu.pid]; if (p && p.k === g.k) r.push('tu_nhan'); }
    return r;
  };
  const quyenGoc = d => { CC._goc = 1; try { return ddQuyen(d); } finally { CC._goc = 0; } };
  CC.daQua = d => { if (CC._goc || !S.cc_qua) return false; const g = CC.congNut(S.node); return !!(S.cc_qua['d:' + S.node + ':' + d.id] || (g && g.d.id === d.id && S.cc_qua[g.key])); };

  // ---------- người gác ----------
  CC.npcCua = (p, g, huong, m) => npcCua(p, g, huong, m || [p]);
  CC.gac = g => {
    const tran = (CF.gacNac[NODE[g.node].tier] || 6), co = p => p && !p.vo && !p.chet && !(window.TLC && p.k && TLC.capNpc(p) <= 3) /* trưởng lão trở lên không đứng gác */ && !((p.giam || 0) > S.ngay) && p.node === g.node && (p.nac || 1) <= tran + CF.gacTran;
    let ds = NPCS.filter(p => co(p) && window.npcLoc && npcLoc(p) === g.d.id);
    if (!ds.length) ds = NPCS.filter(p => co(p) && p.k === g.k);
    if (ds.length) { const m = thang(); return ds.slice().sort((a, b) => rr('gac', g.key, m, a.id) - rr('gac', g.key, m, b.id))[0]; }
    return { ao: true, ten: g.d.npc_cs || g.L.gac, cv: g.L.gac, k: g.k, nac: Math.max(1, tran - 2), tinh: [], tag_w: {}, bac: 0 };
  };
  const thau = p => window.CY && CY.thau ? CY.thau(p) : false;
  const nhanRaToi = p => !S.tag.includes('an_than') || thau(p);
  const tw = (p, t) => (p.tag_w || {})[t] || ((p.tinh || []).includes(t) ? 1 : 0);

  // ---------- chặn ----------
  const tenCong = g => g.trong ? g.d.ten : `${g.d.ten} · ${NODE[g.node].ten}`;
  const moTa = ds => ds.map(x => D.ly_do[x] || x).join(', ');
  const dung = (g, huong, them) => {
    const ly = CC.lyDo(g, huong);
    S.cong = Object.assign({ key: g.key, node: g.node, dd: g.trong ? g.d.id : null, huong }, them);
    S.npc = null; S.npcMsg = '';
    log(`${CC.gac(g).ten} chặn bạn lại ở ${tenCong(g)} (${huong === 'vao' ? 'lối vào' : 'lối ra'}): ${moTa(ly)}.`, 'b');
    if (ngam()) CC.tuXu();
  };
  CC.ngoai = () => !!(S.cong && S.cong.huong === 'vao' && !S.cong.dd && S.cong.node === S.node);
  const chanRaDd = den => {   // rời một cổng địa điểm đang đứng bên trong
    if (!S.dd || S.dd === 'hub') return false;
    const g = CC.congDd(S.node, S.dd); if (!g || o('cc_qua')['r:' + g.key] || !CC.lyDo(g, 'ra').length) return false;
    dung(g, 'ra', { den }); return !!S.cong;
  };
  // gọi trước khi rời nút (U.di và di() đều hỏi, nên không đổi trạng thái khi cho đi); true = bị giữ lại
  CC.chanRa = to => {
    if (!ADJ[S.node] || !ADJ[S.node][to] || CC.ngoai()) return false;
    if (chanRaDd({ nut: to })) return true;
    const g = CC.congNut(S.node);
    if (g && !o('cc_qua')['r:' + g.key] && CC.lyDo(g, 'ra').length) { dung(g, 'ra', { den: { nut: to } }); return !!S.cong; }
    return false;
  };
  // gọi trong di() ngay trước khi đổi nút
  CC.roi = () => { const g = !CC.ngoai() && CC.congNut(S.node); if (g) o('da_qua')[g.key] = S.ngay; S.cong = null; S.cc_qua = {}; };
  // gọi trong di() sau khi tới nút; true = đang đứng ngoài cổng
  CC.toiNut = tu => {
    const g = CC.congNut(S.node); if (!g) return false;
    if (!CC.lyDo(g, 'vao').length) { o('da_qua')[g.key] = S.da_qua[g.key] || S.ngay; return false; }
    dung(g, 'vao', { tu }); return CC.ngoai();
  };
  // gọi trong ddDi(); true = bị giữ lại
  CC.chanDd = id => {
    if (CC.ngoai()) { log('Bạn đang đứng ngoài cổng: phải qua cổng trước.', 'b'); render(); return true; }
    S.cong = null;
    if (id === S.dd) return false;
    if (chanRaDd({ dd: id })) { render(); return true; }
    const cu = 'd:' + S.node + ':' + S.dd, g = id !== 'hub' && CC.congDd(S.node, id);
    delete o('cc_qua')[cu]; delete o('cc_qua')['r:d:' + S.node + ':' + id];
    if (!g || o('cc_qua')[g.key]) return false;
    if (!CC.lyDo(g, 'vao').length) { o('da_qua')[g.key] = o('da_qua')[g.key] || S.ngay; return false; }
    dung(g, 'vao', {}); render(); return true;
  };

  // đứng ngoài cổng thì không làm việc gì trong khu (nút «Hành động ở đây» nằm trên lớp cổng)
  if (typeof ddChay === 'function') { const a0 = window.ddChay; window.ddChay = ddChay = function () { if (CC.ngoai()) { log('Bạn đang đứng ngoài cổng: phải qua cổng trước.', 'b'); return render(); } return a0.apply(this, arguments); }; }

  // ---------- cho qua ----------
  CC.qua = (ghiSo = true) => {
    const c = S.cong; if (!c) return; S.cong = null;
    if (c.huong === 'vao') {
      o('cc_qua')[c.key] = S.ngay; if (ghiSo) o('da_qua')[c.key] = S.ngay;
      if (c.dd) { if (!ngam()) ddDi(c.dd); else S.dd = c.dd; }
      else { log(`Bạn vào ${NODE[S.node].ten}.`, 'm'); if (!S.dang && !thuTrigger('vao_khu')) { nhanRa(); chanDuong(); } }
    } else {
      o('cc_qua')['r:' + c.key] = S.ngay;
      if (c.den && c.den.o != null && !ngam() && window.DIO) DIO.sauCong(c.den.o);   // đang đi từng ô (4.2)
      else if (c.den && c.den.nut && !ngam()) (window.UI && UI.di ? UI.di : di)(c.den.nut);
      else if (c.den && c.den.dd && !ngam()) ddDi(c.den.dd);
    }
    if (typeof render === 'function') render();
  };

  // ---------- tuỳ chọn ----------
  const phiCong = CC.phiCong = g => Math.max(1, Math.round(ddPhi() * (cuaNut(g) != null ? CSN.heThue(g.node) : 1)));
  const phi = (g, ly) => Math.round(ddPhi() * CF.hoiLo.goc * (ly.includes('truy_na') ? CF.hoiLo.truy : ly.includes('thu_han') ? CF.hoiLo.thu : 1));
  /* NHÓM 7 (the_gioi/139): lính gác có nhận hối lộ hay không do CN cân nhắc (lợi = bạc, hại = lương tâm + nguy bị phát hiện; tham / chính trực làm đổi hệ số), không còn xác suất p + tham − chính trực. Người chơi không thấy trước; chỉ thấy gợi ý. */
  // NPC chưa đặt bạc (p.bac lười, NHQ.dam): đặt trước, không thì gợi ý ở «Hối lộ» tính theo bạc 0 còn lúc làm (sau khi trôi giờ) lại theo bạc thật, gợi ý «dễ nói chuyện» mà bị hô hoán (ca cong, 2026-12-22)
  const gacNhan = (g, p, ly, f) => { if (!p.ao && p.bac == null && window.NHQ && NHQ.dam) NHQ.dam(p); return CN.xet(p, 'nhan_hoi_lo', { g: f, nguy: f * (ly.includes('truy_na') ? CF.hoiLo.nguyTruy : CF.hoiLo.nguy), khoa: 'cg|' + g.key + '|' + S.ngay }).diem > 0; };
  const xsLan = p => cl(CF.lan.p + CF.lan.nac * (S.nac - (p.nac || 1)) + (S.tag.includes('an_than') ? CF.lan.che : 0) - (thau(p) ? CF.lan.thau : 0), CF.lan.min, CF.lan.max);
  // danh sách cách đang dùng được: [{t, ten, sub, off}]
  CC.cach = () => {
    const c = S.cong; if (!c) return []; const g = cua(c); if (!g) return [];
    const ly = CC.lyDo(g, c.huong), p = CC.gac(g);
    if (!ly.length) return [{ t: { id: 'di_qua' }, ten: 'Người gác gật đầu cho qua', sub: '', off: '' }];
    const out = [];
    D.tuy_chon.forEach(t => {
      if (!t.huong.includes(c.huong) || (t.loai && !t.loai.includes(g.L.id))) return;
      if (t.giai && !ly.every(x => t.giai.includes(x))) return;
      if (t.id === 'bo_cai_trang' && !ly.includes('an_than')) return;
      let sub = '', off = '', ten = t.ten;
      const gio = CF.gio[t.id];
      if (t.id === 'khai_bao') { const f = g.L.phi ? phiCong(g) : 0; ten = f ? t.ten : 'Khai báo danh tính'; sub = f ? `phí ${f} bạc` : 'xưng tên, ghi sổ'; if (S.bac < f) off = 'không đủ bạc'; }
      if (t.id === 'thuyet_phuc') { const quen = ddQuen(), dv = window.DV ? DV.tong() : 0; sub = quen ? 'có người quen ở đây' : `danh vọng ${Math.round(dv)} / ${CF.dvThuyet}`; if (!quen && dv < CF.dvThuyet) off = 'cần người quen ở đây hoặc danh vọng ' + CF.dvThuyet; if (ly.includes('thieu') && !g.d.quyen_vao.includes('quen')) off = 'nơi này chỉ nhận người trong môn'; }
      if (t.id === 'thach_dau') sub = `thắng ${p.ten} (nấc ${p.nac}) thì được vào; thua thì bị mời về`;
      if (t.id === 'hoi_lo') { const f = phi(g, ly); sub = `${f} bạc · ${gacNhan(g, p, ly, f) ? 'gác có vẻ dễ nói chuyện' : 'gác có vẻ cứng'}`; if (S.bac < f) off = 'không đủ bạc (' + f + ')'; }
      if (t.id === 'lan') { sub = `${Math.round(100 * xsLan(p))}%${thau(p) ? ' · người gác tinh mắt' : ''}`; if (!S.tag.includes('an_than')) off = 'cần cải trang (ẩn thân)'; }
      if (t.id === 'tan_cong') { sub = `trận thật với ${p.ten} (nấc ${p.nac}); ${tenK(g.k)} sẽ truy`; if (S.hp < mx('khi_huyet') * CF.tanCong.hp) off = 'khí huyết dưới một nửa'; }
      if (t.id === 'bo_cai_trang') sub = 'lộ mặt rồi nói chuyện tiếp';
      if (gio && window.TH) sub += `${sub ? ' · ' : ''}${TH.nhan(gio)}`;
      if (!off && gio && window.TH && !TH.du(gio)) off = 'không đủ tinh lực';
      if (!off && /hoi_lo|lan|thach_dau|tan_cong/.test(t.id) && o('cc_thu')[c.key + '|' + t.id] === thang()) off = 'tháng này đã thử';
      out.push({ t, ten, sub, off });
    });
    return out;
  };
  const tin = (g, t) => { if (window.TL) TL.tao({ t, node: g.node, nong: CF.tinNong, loai: 'cong' }); };
  const thu = (g, v) => { if (!g.k) return; const q = S.qh[g.k] || (S.qh[g.k] = { hc: 0, th: 0 }); q.th += v; log(`Thù hận với ${tenK(g.k)} +${v}.`, 'b'); };
  const batGiu = (g, p) => { if (window.VD && VD.bat) { S.cong = null; S.cc_qua = {}; VD.bat(p, g.k); return true; } return false; };
  CC.lam = id => {
    const c = S.cong; if (!c || S.chet) return; const m = CC.cach().find(x => x.t.id === id); if (!m || m.off) return;
    const g = cua(c), ly = CC.lyDo(g, c.huong), p = CC.gac(g);
    if (id === 'di_qua') return CC.qua();
    if (id === 'bo_cai_trang') { S.tag = S.tag.filter(x => x !== 'an_than'); log('Bạn gỡ khăn che mặt.', 'm'); return render(); }
    if (id === 'cho') { if (window.TH) TH.thangQua(); else ngayQua(30); log('Bạn đợi tới khi người gác đổi ca.', 'm'); return render(); }
    if (/hoi_lo|lan|thach_dau|tan_cong/.test(id)) o('cc_thu')[c.key + '|' + id] = thang();
    if (CF.gio[id]) ddTroiGio(CF.gio[id]);
    if (S.cong !== c) return render();   // sang tháng giữa chừng làm đổi tình thế
    if (id === 'khai_bao') { const f = g.L.phi ? phiCong(g) : 0; S.bac -= f; log(`${p.ten} ghi tên bạn vào sổ${f ? `, thu ${f} bạc` : ''}.`, 'm'); return CC.qua(); }
    if (id === 'thuyet_phuc') { log(`${p.ten} nghe lời bảo lãnh, cho bạn qua.`, 'a'); return CC.qua(); }
    if (id === 'hoi_lo') {
      const f = phi(g, ly);
      if (gacNhan(g, p, ly, f)) { S.bac -= f; p.bac = (p.bac || 0) + f; log(`${p.ten} nhận ${f} bạc rồi quay mặt đi.`, 'a'); return CC.qua(false); }
      const mat = Math.round(f / 2); S.bac -= mat; log(`${p.ten} đút túi ${mat} bạc nhưng hô hoán: kẻ này định hối lộ!`, 'b'); thu(g, CF.hoiLo.thuFail); tin(g, `Có kẻ định hối lộ người gác ở ${tenCong(g)}.`);
      if (ly.includes('truy_na') && g.L.quan) batGiu(g, p);
      return render();
    }
    if (id === 'lan') {
      if (rr(c.key, id, S.ngay) < xsLan(p)) { log('Bạn luồn qua được, không ai hay.', 'a'); return CC.qua(false); }
      log(`${p.ten} phát hiện bạn đang lẻn qua!`, 'b'); if (nhanRaToi(p)) thu(g, CF.lan.thuFail); tin(g, `Có kẻ lẻn qua ${tenCong(g)} bị phát hiện.`);
      if (ly.includes('truy_na') && g.L.quan) batGiu(g, p);
      return render();
    }
    // thach_dau / tan_cong: trận thật
    const danh = id === 'tan_cong', ro = nhanRaToi(p), vb = S.vua_bat;   // vua_bat đổi = trận đã kết thúc bằng bắt giam (he/vong_doi.js)
    const r = battle('vua', p.ten, Math.max(1, p.nac || 1), { theLuc: g.k, npc: p.ao ? null : p.id, tienCong: danh });
    if (S.chet) return;
    if (danh) {
      if (ro) { if (S.vua_bat === vb) thu(g, r.win ? CF.tanCong.thThang : CF.tanCong.thThua); if (g.k) o('cc_truy')[g.k] = 1; if (typeof themViec === 'function') themViec({ ma: 'tan_cong_cong', mo_ta: `đánh người gác ${tenCong(g)}`, cuc: 'tan_nhan', k: g.k, ten_ev: '' }); }
      tin(g, `${ro ? (S.ten || 'Một kẻ') : 'Một kẻ bịt mặt'} đánh người gác ở ${tenCong(g)}${r.win ? ' rồi xông qua' : ''}.`);
    }
    if (r.win) { log(danh ? 'Bạn mở đường qua cổng.' : `${p.ten} chắp tay nhường lối.`, 'a'); return CC.qua(!danh); }
    if (S.vua_bat !== vb) { S.cong = null; S.cc_qua = {}; } else if (danh && g.L.quan) batGiu(g, p); else log(`Bạn bị ${p.ten} đuổi lui.`, 'b');
    render();
  };
  CC.lui = () => { const c = S.cong; if (!c) return; if (CC.ngoai()) { if (c.tu && ADJ[S.node][c.tu]) (window.UI && UI.di ? UI.di : di)(c.tu); return; } S.cong = null; render(); };
  // mô phỏng (bản sao): tự xử bằng cách ít gây chuyện nhất; không được thì đứng yên
  CC.tuXu = () => {
    for (const id of ['di_qua', 'khai_bao', 'thuyet_phuc', 'hoi_lo', 'lan']) { if (!S.cong) return; const m = CC.cach().find(x => x.t.id === id); if (m && !m.off) CC.lam(id); }
  };

  // ---------- giao diện (tạm) ----------
  const U = window.UI;
  if (U && U.ve) {
    const css = document.createElement('style');
    css.textContent = '#u-cong{position:absolute;inset:46px 0 0 0;z-index:25;display:none;align-items:center;justify-content:center;background:rgba(20,16,10,.55)}#u-cong.mo{display:flex}' +
      '#u-cong .h{width:520px;max-width:92%;max-height:92%;overflow:auto;padding:16px 20px;border-radius:8px;background:#efe4c8;color:#2c2314;box-shadow:0 8px 30px rgba(0,0,0,.45)}' +
      '#u-cong h4{margin:0 0 6px;font-size:18px;color:#7a1f12}#u-cong p{margin:4px 0 10px;font-size:13px}#u-cong .u-btn{display:block;width:100%;text-align:left;margin:5px 0;padding:6px 12px}#u-cong small{display:block;font-size:11.5px;font-weight:400;opacity:.85}';
    document.head.appendChild(css);
    let el = null;
    const ve = () => {
      const c = S.cong, hien = !!(c && S.hero && !S.dang && !S.ay && !S.chet && c.node === S.node);
      if (!el) { const goc = document.getElementById('u-hoi'); if (!goc) return; el = document.createElement('div'); el.id = 'u-cong'; goc.parentNode.appendChild(el); el.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.cg) CC.lam(b.dataset.cg); else if (b.dataset.lui) CC.lui(); else if (b.dataset.bd) U.bd.mo(); }; }
      el.classList.toggle('mo', hien); if (!hien) { el.innerHTML = ''; return; }
      const g = cua(c), p = CC.gac(g), ly = CC.lyDo(g, c.huong), ng = CC.ngoai(), tu = ng && c.tu && ADJ[S.node][c.tu];
      el.innerHTML = `<div class="h"><h4>${esc(tenCong(g))} · ${c.huong === 'vao' ? 'bị chặn khi vào' : 'bị giữ khi ra'}</h4>` +
        `<p><b>${esc(p.ten)}</b> (${p.cv && p.cv !== p.ten ? esc(p.cv) + ', ' : ''}nấc ${p.nac}) · chủ cổng: ${esc(tenK(g.k))}<br>${ly.length ? 'Lý do: ' + esc(moTa(ly)) + '.' : 'Không còn lý do để giữ bạn lại.'}</p>` +
        CC.cach().map(m => `<button class="u-btn${m.off ? '' : ' son'}" data-cg="${m.t.id}" ${m.off ? 'disabled' : ''}>${esc(m.ten)}<small>${esc(m.off ? m.off + (m.sub ? ' · ' + m.sub : '') : m.sub)}</small></button>`).join('') +
        (ng ? (tu ? `<button class="u-btn" data-lui="1">Quay về ${esc(NODE[c.tu].ten)}</button>` : '') + '<button class="u-btn" data-bd="1">Mở bản đồ, đi nơi khác</button>'
          : `<button class="u-btn" data-lui="1">${c.huong === 'ra' ? 'Thôi, ở lại' : 'Thôi, quay lại'}</button>`) + '</div>';
    };
    const v0 = U.ve; U.ve = function () { const r = v0.apply(this, arguments); try { ve(); } catch (e) { console.error('UI.ve cong', e); } return r; };
    const di0 = U.di; U.di = function (to) { if (!S.dang && CC.chanRa(to)) return render(); return di0.apply(this, arguments); };
  }
  /* ---------- NPC bị chặn cùng luật (the_gioi/94 §11; người dùng 2026-12-20). Tắt: ?ccn=0 ----------
     Lý do với NPC: truy nã / bị treo thưởng (cổng quan phủ, cả vào lẫn ra) · thế lực mình thù nặng với thế lực chủ cổng (quan hệ ≤ -2) · lần đầu (khai báo, nộp phí nếu cổng thu; thành viên qua thẳng).
     Bị chặn vì truy nã / thù, hoặc không đủ phí: tự cân nhắc (CN 'qua_cong') hối lộ / lẻn / quay lại. NPC không đánh cổng. Đếm ở S.ccn. */
  const npcBat = !/[?&]ccn=0(&|$)/.test(location.search);
  const demN = k => { const d = S.ccn || (S.ccn = {}); d[k] = (d[k] || 0) + 1; };
  // m = cả đoàn (một người = [p]); p = người đứng tên (chủ hoặc người mạnh nhất đoàn): truy nã / thù xét theo p; lẻn theo người mạnh nhất; có thành viên thế lực chủ cổng hộ tống thì cả đoàn qua thẳng
  const npcCua = (p, g, huong, m) => {
    const cs = cuaNut(g), nha = m.some(x => x.nha === g.node), quanSu = p.tp === 'quan_lai' || p.tp === 'quan_nhan';
    const vao = huong === 'vao', tv = !!(g.k && m.some(x => x.k === g.k)), manh = Math.max(...m.map(x => x.nac || 1));
    const T = p.giuCT != null && NPCS[p.giuCT], giu = !vao && !!(T && T.bcoc && T.bcoc.ke === p.id && g.k && T.k === g.k);   // đang giữ con tin người của chủ cổng (bắt cóc)
    const truy = giu || (!!g.L.quan && (p.truyNa != null || !!(S.treo && S.treo[p.id])));
    const thu = !!(!tv && p.k && g.k && window.TLQ && TLQ.diem(p.k, g.k) <= (cs == null ? -2 : cs >= 60 ? -1 : cs < 20 ? -3 : -2));
    const quen = !!(p.qc && p.qc[g.key]), toi = vao && !tv && !nha && m.some(x => toiGat(x, cs));
    let giay = !!(window.LAO && LAO.coGiay(p, g.k));
    if (toi && !giay && !truy && !thu && window.LAO && LAO.npcGiay(p, g, Math.max(1, Math.round(Math.max(10, DATA.gia_base[dai(p.nac || 1)] * 0.001) * CSN.heThue(g.node))))) giay = true;
    const dong = vao && !giay && !tv && !nha && !quanSu && (toi || (cs != null && cs >= 80 && !quen));   // cửa đóng: người lạ phải hối lộ, lẻn hoặc quay lại
    const dau = vao && !giay && !tv && !(cs != null && cs < 20) && (!quen || (cs != null && cs >= 60 && !nha)), f = Math.max(1, Math.round(Math.max(10, DATA.gia_base[dai(p.nac || 1)] * 0.001) * (cs != null ? CSN.heThue(g.node) : 1)));
    const ghi = () => { if (vao) m.forEach(x => (x.qc || (x.qc = {}))[g.key] = 1); };
    let thieu = false;
    if (!truy && !thu && !dong) {
      if (!dau) return true;
      if (!g.L.phi || p.tp === 'quan_lai' || p.tp === 'quan_nhan') { ghi(); demN('khai_bao'); return true; }
      if (cs != null && cs >= 60 && window.LAO && LAO.npcGiay(p, g, f)) { ghi(); return true; }
      if ((p.bac || 0) >= f * m.length) { p.bac -= f * m.length; (S.quy || (S.quy = {}))[g.node] = (S.quy[g.node] || 0) + f * m.length; ghi(); demN('nop_phi'); return true; }
      thieu = true;
    }
    demN(truy ? 'ly_truy_na' : thu ? 'ly_thu' : dong ? 'ly_cua_dong' : 'ly_thieu_phi'); if (toi && dong) demN('ly_toi_tich');
    if (!window.CN || !CN.hd.cg_lan) return !truy;
    const gia = Math.round(f * (truy ? CF.hoiLo.truy : thu || dong ? CF.hoiLo.thu : 1));
    const nguy = truy ? 1 : thu ? 0.5 : 0.25, kh = 'cgn|' + g.key + '|' + thang();
    const c = CN.quyet(p, thieu ? ['cg_lan'] : ['cg_hoi_lo', 'cg_lan'], { can: 1, so: gia, nguy, khoa: kh });
    if (!c.id || c.diem <= 0 || (c.id === 'cg_hoi_lo' && (p.bac || 0) < gia)) { demN('quay_lai'); return false; }
    const gac = CC.gac(g);
    if (c.id === 'cg_hoi_lo') {
      if (gacNhan(g, gac, truy ? ['truy_na'] : ['thu_han'], gia)) { p.bac -= gia; gac.bac = (gac.bac || 0) + gia; demN('hoi_lo'); return true; }
      demN('hoi_lo_hut');
    } else {
      const xs = cl(CF.lan.p + CF.lan.nac * (manh - (gac.nac || 1)), CF.lan.min, CF.lan.max);
      if (rr('npclan', g.key, p.id) < xs) { demN('lan'); return true; }
      demN('lan_hut');
    }
    if (truy && window.XH && XH.bat && XH.bat(p, 'giet', g.node)) { p.truyNa = null; demN('bi_bat'); }
    return false;
  };
  // gọi trong nhu_cau.js khi NPC đổi nút: true = đi được
  CC.npcDi = (p, to) => CC.npcDiDoan([p], to);
  // đoàn (chủ = người đứng tên, không có thì người mạnh nhất): cả đoàn cùng qua hoặc cùng ở lại
  CC.npcDiDoan = (ds, to, chu) => {
    const m = ds.filter(p => p && !p.vo && !p.chet); chu = chu || (ds.length === 1 ? ds[0] : null);
    m.slice().forEach(x => { const v = x.hv != null && NPCS[x.hv]; if (v && !v.vo && !v.chet && m.indexOf(v) < 0) m.push(v); });   // hộ vệ đi cùng: thêm sức, thêm thế lực hộ tống
    if (!npcBat || !m.length || m.every(p => p.node === to)) return true;
    const p = chu || m.slice().sort((a, b) => (b.nac || 0) - (a.nac || 0) || a.id - b.id)[0];
    const ra = p.node !== to && CC.congNut(p.node); if (ra && !npcCua(p, ra, 'ra', m)) return false;
    const vao = CC.congNut(to); return !vao || npcCua(p, vao, 'vao', m);
  };
  // quyền vào nơi bên trong nút cho NPC (khớp ddQuyen; tra phí / người quen / công khai coi như được). Người làm việc tại chính nơi đó không qua hàm này.
  CC.npcVao = (p, d) => !npcBat || !d.quyen_vao || d.quyen_vao.split('|').some(nhom => nhom.split('+').every(q => {
    const k = d.the_luc || (d.npc && d.npc.the_luc) || (d.id.indexOf('vp:') === 0 ? d.id.slice(3) : null);
    if (q === 'thanh_vien') return k ? p.k === k : !!p.k;
    if (q === 'chuc_vu') { const L = (DATA.chuc_vu || {})[k] || [], i = L.indexOf(p.cv); return p.k === k && i >= 0 && i < Math.ceil(L.length / 2); }   // tạm: nửa trên bậc chức
    if (q === 'canh_gioi') return (p.nac || 1) >= 5;
    if (q === 'thu_han') { const c = k || (NODE[p.node].the_luc || [])[0]; return !(p.k && c && window.TLQ && TLQ.diem(p.k, c) <= -2); }
    return true;
  }));
})();
