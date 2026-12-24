/* BT1 — K3 (the_gioi/150 §3.5 + §5 câu 1, chốt người dùng 2026-12-21): bí tịch dùng một lần, thầy dạy trực tiếp.
   - Giá bí tịch theo bảng 150 §3.1: hạ 2T · trung 4T · thượng 12T · cực 36T, T = thước giá của dải chứa nấc bắt đầu của sách (GC.T).
     Sách nhập môn của trưởng thôn giữ giá cũ (nửa giá cũ) để bước dẫn đầu game không gãy (người chơi khởi đầu 60 bạc).
   - Dùng sách (mua xong là dùng) hoặc được thầy dạy: thanh lĩnh hội nhảy trước một phần (CF.phanSach / CF.phanThay), sách mất.
     Phần còn lại lĩnh hội như cũ (người chơi: Tĩnh toạ hấp thụ / lĩnh hội; NPC: tham ngộ). Đầy thanh mới thành công pháp, vận được trong trận.
   - Thầy dạy tiếp: mỗi tháng một lần, thầy (cùng nút, còn biết món đó) thêm CF.phanThay cho món trò đang lĩnh hội từ mình.
     NPC: tự động mỗi tháng (kết quả quá rõ: thầy đã nhận dạy món này). Người chơi: xin thầy lần nữa ở tháng sau.
   - NPC: sách bản môn không còn miễn phí — đổi bằng điểm cống hiến (p.diemCH, thước TLV.diem như vật tu hành), thiếu điểm thì trả bạc vào
     ngân khố thế lực; sách phổ biến trả bạc. Trả bạc phải chừa 3 tháng cơm (GC.giu). Thầy dạy không mất gì.
   - K3b: người chơi trong môn đổi sách ở cơ sở thế lực mình bằng cống hiến theo cùng thước NPC (TLV.diem), thấy cả sách bản môn không công khai; thiếu điểm thì trả bạc vào ngân khố.
   Tắt: ?bt1=0 hoặc sessionStorage.bt10 = 1 (cho iframe đo). Số TẠM. Code móc: npc_hq.js (NHQ.traTL / coTra / tra), truyen_thu.js, tim_den.js. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.KN || !window.NHQ || /[?&]bt1=0(&|$)/.test(location.search) || (window.sessionStorage && sessionStorage.getItem('bt10'))) return;
  const BT = window.BT1 = { dem: {} };
  const CF = BT.CF = {
    pham: { ha: 2, trung: 4, thuong: 12, cuc: 36, than: 36 },   // số tháng thu nhập của dải (150 §3.1)
    hsGia: 1,                                                     // nhân chung để chỉnh khi đo (tạm)
    phanSach: 0.3, phanThay: 0.3,                                 // phần thanh lĩnh hội sách / một lần thầy dạy cho sẵn (tạm, bằng chỉ điểm 30 %)
    T: [150, 270, 480, 870, 1575],                                // dự phòng khi tắt gia_chuan.js
  };
  const dem = k => { BT.dem[k] = (BT.dem[k] || 0) + 1; };
  const thang = () => (window.TH ? TH.idx() : 0);
  const kep = d => Math.max(1, Math.min(5, d || 1));
  const Tgia = d => (window.GC ? GC.T(kep(d)) : CF.T[kep(d) - 1]);
  const song = p => p && !p.chet && !p.dead && !p.vo;

  // ----- giá: một bảng -----
  const gia0 = KN.gia;
  BT.giaCu = gia0;
  KN.gia = k => Math.max(10, Math.round(Tgia(KN.daiNac(k.nac_bat_dau || 1)) * (CF.pham[k.pham] || CF.pham.trung) * CF.hsGia));
  KN.giaNoi = function (k) { const c = window.UI && UI.st && UI.st.cpc; return c && c.chi === 'tan_thu' ? Math.max(5, Math.round(gia0(k) * 0.5)) : KN.gia(k); };

  // ----- người chơi: sách / thầy cho sẵn một phần thanh lĩnh hội -----
  const hoc0 = KN.hoc;
  KN.hoc = function (id) {
    const r = hoc0.apply(this, arguments);
    const o = r && S.kn_hoc && S.kn_hoc[id], k = KN.get(id);
    if (o && !o.mp && !o.td && (BT._thay || BT._sach) && k) {
      const phan = BT._thay ? CF.phanThay : CF.phanSach;
      o.td = Math.min(o.can - 1, Math.round(o.can * phan));
      if (BT._thay) { o.thay = BT._thay.id; o.tT = thang(); dem('nc_thay'); } else dem('nc_sach');
      log(BT._thay ? `${BT._thay.ten} giảng phần đầu «${k.ten}»: lĩnh hội ${o.td}/${o.can}. Tháng sau có thể xin giảng tiếp.` : `Đọc bí tịch «${k.ten}»: lĩnh hội ${o.td}/${o.can}; sách dùng một lần, đã mất.`, 'a');
    }
    return r;
  };
  const mua0 = KN.mua;
  const cg0 = KN.chiGiao;
  KN.chiGiao = function (p) {
    const id = p && Object.keys(S.kn_hoc || {}).find(i => S.kn_hoc[i].thay === p.id);
    if (id) {
      const o = S.kn_hoc[id], k = KN.get(id), m = thang();
      if (!p.vo) NHQ.dam(p);
      if (!k || !(p.vo || (p.kn && p.kn[id]))) return cg0.apply(this, arguments);   // thầy không còn biết món này
      if (o.tT === m) return `"Tháng này ta giảng rồi. Về mà lĩnh hội cho thấu." <span class="m">(«${k.ten}» ${Math.floor(o.td)}/${o.can})</span>`;
      o.tT = m; const v = Math.round(o.can * CF.phanThay); o.td = Math.min(o.can, o.td + v); dem('nc_thay_tiep');
      if (o.td >= o.can) { delete S.kn_hoc[id]; KN.hocNgay(id, o.nguon); if (o.m != null && S.kn[id]) S.kn[id].m = o.m; }
      if (typeof ddTroiGio === 'function') ddTroiGio(2);
      return `"Nhìn cho kỹ." ${p.ten} giảng tiếp «${k.ten}»: lĩnh hội +${v}${S.kn_hoc[id] ? ` (${Math.floor(o.td)}/${o.can})` : ', đã lĩnh hội xong'}. <span class="m">(2 giờ)</span>`;
    }
    BT._thay = p; try { return cg0.apply(this, arguments); } finally { BT._thay = null; }
  };

  // ----- K3b (the_gioi/151 §8–9): người chơi trong môn đổi sách ở cơ sở của thế lực mình bằng cống hiến, cùng tỉ giá NPC (TLV.diem); thiếu điểm thì trả bạc vào ngân khố -----
  // chủ của nơi giữ sách: `the_luc` ghi ở địa điểm; tàng kinh các / truyền công đường… trong sơn môn không ghi thì là của bên chi phối nút (SHU.chi).
  // Công Pháp Các (cong_phap_cac) là nơi bán công khai, không thuộc môn nào, trừ khi địa điểm ghi rõ the_luc. (sửa 2026-12-23: trước đó 11/12 nơi ở bản thử không nhận ra chủ)
  BT.chuNoi = d => { if (!d || !d.id || d.id === 'hub') return null; if (d.the_luc) return d.the_luc; return /(tang_kinh|truyen_cong|bat_nha|mac_mon_truong|truong_lao_truong)/.test(d.id) && window.SHU && SHU.chi ? SHU.chi(S.node) || null : null; };
  const tlNoi = () => { const c = window.UI && UI.st && UI.st.cpc; if (c && c.chi) return null; const k = BT.chuNoi(window.KTE && KTE.dd ? KTE.dd() : null); return k && S.thanh_vien && S.thanh_vien[k] ? k : null; };
  // người trong môn ở cơ sở môn mình: không xét cửa cảnh giới dành cho khách mua (NPC trong môn cũng không bị), chỉ còn thù hận với chính môn đó
  const chan0 = KN.chanMua;
  KN.chanMua = function () { const tl = tlNoi(); if (!tl) return chan0.apply(this, arguments); const q = S.qh && S.qh[tl], max = window.KTE && KTE.CF && KTE.CF.thuMax != null ? KTE.CF.thuMax : 10; return q && q.th > max ? `thù hận với ${typeof FACT === 'function' ? FACT(tl) : tl} quá cao (${q.th} > ${max})` : ''; };
  BT.tlNoi = tlNoi;
  const giaTl = BT.giaTl = (k, tl) => (window.MB ? MB.gia(KN.gia(k), MB.thuVien(tl, k)) : KN.gia(k));   // giá theo màu bản trong tàng thư (mau_ban.js)
  const diemNc = BT.diemNc = (k, tl) => (window.TLV && TLV.diem ? TLV.diem(S.nac, giaTl(k, tl)) : Infinity);
  BT.cachTraNc = (k, tl) => (((S.ch || {})[tl] || 0) >= diemNc(k, tl) ? 'diem' : S.bac >= giaTl(k, tl) ? 'bac' : null);
  BT.traNc = (k, tl, c, gia) => { const g = gia != null ? gia : giaTl(k, tl); if (c === 'diem') S.ch[tl] -= TLV.diem(S.nac, g); else { S.bac -= g; if (window.STL) STL.thu(tl, g); } };
  const hang0 = KN.hang;
  KN.hang = function () {
    const r = hang0.apply(this, arguments), tl = tlNoi(); if (!tl) return r;
    const co = new Set(r.map(x => x.id)), cap = Math.max(KN.tranNac(), S.nac || 1);   // sách trong kho của môn, không theo tầm hàng của khu: văn phòng ở trấn nhỏ vẫn đổi được cuốn vừa sức mình (1.2)
    const them = Object.values(KN.BY).filter(x => x.the_luc === tl && x.kich_hoat !== false && x.pham !== 'than' && (x.nac_bat_dau || 1) <= cap && !co.has(x.id));
    // sách bản môn lên đầu, cuốn học được ngay trước: ngăn Bí tịch chỉ vẽ 60 cuốn đầu, xếp theo nấc thì sách môn bị đẩy ra ngoài
    const hang = new Map(r.concat(them).map(x => [x, x.the_luc === tl ? (KN.lyDoKhongHoc(x).length ? 1 : 0) : 2]));
    return [...hang.keys()].sort((a, b) => hang.get(a) - hang.get(b) || a.nac_bat_dau - b.nac_bat_dau || a.loai.localeCompare(b.loai));
  };
  KN.mua = function (id) {
    const tl = tlNoi(), k = KN.get(id); if (!tl || !k) { BT._sach = true; try { return mua0.apply(this, arguments); } finally { BT._sach = false; } }
    const ch = KN.chanMua(); if (ch) { log('Không bán: ' + ch + '.', 'b'); return; }
    const r = KN.lyDoKhongHoc(k); if (r.length) { log(`Chưa học được «${k.ten}»: ${r.join('; ')}.`, 'b'); return; }
    const c = BT.cachTraNc(k, tl), g = giaTl(k, tl), d = diemNc(k, tl);
    if (!c) { log(`«${k.ten}»: cần ${d} cống hiến (có ${(S.ch || {})[tl] || 0}) hoặc ${g} bạc (có ${S.bac}).`, 'b'); return; }
    BT.traNc(k, tl, c);
    log(`Đổi bí tịch «${k.ten}» ở ${typeof FACT === 'function' ? FACT(tl) : tl} (${c === 'diem' ? d + ' cống hiến' : g + ' bạc vào ngân khố'}).`, 'g'); dem(c === 'diem' ? 'nc_sach_diem' : 'nc_sach_tl_bac');
    BT._sach = true; try { KN.hoc(id, 'tàng kinh ' + (typeof FACT === 'function' ? FACT(tl) : tl)); } finally { BT._sach = false; }
    if (typeof ddTroiGio === 'function') ddTroiGio(1);
  };
  // nút trong ngăn Bí tịch: ghi giá cống hiến, bật nút khi đủ điểm dù thiếu bạc
  const ngan = window.UI && UI.them && UI.them.cpc;
  if (ngan && ngan.ve) { const ve0 = ngan.ve; ngan.ve = function () {
    const h = ve0.apply(this, arguments), tl = tlNoi(); if (!tl || typeof h !== 'string') return h;
    const dau = `<p class="m">Tàng thư của ${typeof FACT === 'function' ? FACT(tl) : tl}: người trong môn đổi bằng cống hiến (có ${(S.ch || {})[tl] || 0}), thiếu thì trả bạc vào ngân khố.</p>`;
    return dau + h.replace(/<button class="u-btn son" data-km="([^"]+)" ([^>]*)>Mua (\d+) bạc<\/button>(<span[^>]*>)(thiếu bạc)?/g, (m, id, at, gia, span, thieu) => {
      const k = KN.get(id); if (!k) return m; const co = !!S.kn[id], ly = KN.lyDoKhongHoc(k).length, c = BT.cachTraNc(k, tl), tat = co || ly || KN.chanMua() || !c;
      return `<button class="u-btn son" data-km="${id}" ${tat ? 'disabled' : ''}>${c === 'bac' ? 'Mua ' + giaTl(k, tl) + ' bạc' : 'Đổi ' + diemNc(k, tl) + ' cống hiến'}</button>${span}${thieu && !c ? 'thiếu cống hiến và bạc' : ''}`;
    });
  }; }

  // ----- NPC: phải có sách (trả) hoặc có thầy -----
  const giu = p => (window.GC ? GC.giu(p) : 0);
  const diemSach = (p, g) => (window.TLV && TLV.diem ? TLV.diem(p.nac, g) : Infinity);
  const giaNpc = BT.giaNpc = (p, k, tra) => (window.MB ? MB.gia(KN.gia(k), MB.nguonNpc(p, k, tra)) : KN.gia(k));
  const cachTra = (p, k, tra, gia) => {   // gia: giá đã định sẵn (đổi bản màu cao hơn chỉ bù phần chênh)
    const g = gia != null ? gia : giaNpc(p, k, tra);
    if (tra === 'tl' && (p.diemCH || 0) >= diemSach(p, g)) return 'diem';
    return (p.bac || 0) >= g + giu(p) ? 'bac' : null;
  };
  BT.cachTra = cachTra;
  const thayDay = (p, k) => { const th = window.NHO && NHO.thayCua ? NHO.thayCua(p) : null; return song(th) && th.node === p.node && th.kn && th.kn[k.id] ? th : null; };
  // khởi đầu thanh lĩnh hội cho NPC (dùng chung: tự tìm học, thầy chủ động truyền)
  BT.batDau = (p, k, th, phan) => {
    const can = KN.diemHoc(k), o = { id: k.id, td: Math.round(can * phan), can };
    if (th) { o.thay = th.id; o.tT = thang(); if (window.MB && MB.cua(th, k.id) != null) o.m = MB.cua(th, k.id); }
    return o;
  };
  NHQ.traTL = true;
  NHQ.coTra = (p, k, tra) => !!cachTra(p, k, tra);
  // (khoá nhớ theo tiền NHQ.khoaThem bỏ 2026-12-22: npc_hq.js nhớ danh sách ứng viên và xét «trả nổi» qua NHQ.coTra mỗi lần gọi)
  // trả giá một cuốn: 'diem' | 'bac' | null (không trả nổi)
  BT.traNpc = (p, k, tra, gia) => { const c = cachTra(p, k, tra, gia), g = gia != null ? gia : giaNpc(p, k, tra); if (c === 'diem') p.diemCH -= diemSach(p, g); else if (c) { p.bac -= g; if (tra === 'tl' && p.k && window.STL) STL.thu(p.k, g); } return c; };
  NHQ.tra = (p, t) => {
    const k = t.k; let o;
    if (t.tra) {
      const c = BT.traNpc(p, k, t.tra); if (!c) { dem('npc_thieu'); return null; }
      dem(c === 'diem' ? 'npc_sach_diem' : t.tra === 'tl' ? 'npc_sach_tl_bac' : 'npc_sach_pb');
      o = BT.batDau(p, k, null, CF.phanSach);
    } else { const th = thayDay(p, k); o = BT.batDau(p, k, th, th ? CF.phanThay : 0); dem(th ? 'npc_thay' : 'npc_thay_vang'); }
    if (t.bo) o.bo = t.bo;
    return o;
  };
  // thầy dạy tiếp mỗi tháng
  BT.dayTiep = () => {
    const m = thang();
    for (const p of NPCS) {
      const h = p && p.hoc; if (!h || h.thay == null || h.tT === m || !song(p)) continue;
      const th = NPCS[h.thay]; if (!song(th) || th.node !== p.node || !(th.kn && th.kn[h.id])) continue;
      h.tT = m; h.td = Math.min(h.can, h.td + h.can * CF.phanThay); dem('npc_thay_tiep');
    }
  };
  if (window.TH && TH.npcThang) { const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { BT.dayTiep(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; }; }
})();
