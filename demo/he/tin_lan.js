/* G2.7c-2 (A) + G4.2 — Tin thế giới lan theo NGƯỜI + NGUỒN TIN có độ tin / độ trễ (the_gioi/77 §18, 11 §4, doc 70 §2, §4.4; A#20, A#24). MỌI SỐ LÀ TẠM, gom ở TL.CF.
   Nguyên tắc (70 §1.2, người dùng 2026-11-26): không ai tự nhiên biết — kể cả người chơi và nhân vật trong bản sao mô phỏng.
   - S.tin_tg = { id: { id, t, ngay, node, nong, loai, ref, chu, vat, biet: {npcId: ngày}, nc, cach, ncSai, mp } }.
   - Tạo tin (TL.tao): người tại nút lúc xảy ra biết ngay (chứng kiến); người chơi ở đó = TẬN MẮT.
   - Mỗi ngày (TL.ngay): người biết kể cho người cùng nút / cùng thế lực, nguội dần; người chơi nghe chuyện phiếm ở nút mình; NGƯỜI QUEN đủ thân tự ghé báo
     (A#20 tipVisit); Thiên Nhĩ Các bán tin về vật người chơi giữ cho kẻ tham ở gần (11 §4).
   - G4.2 nguồn (11 §4): tận mắt (đúng) · chuyện phiếm / người qua đường / dò ở quán (theo nút, trễ thấp, có thể sai) · Khất Hành Bang (rộng 2 nút, rẻ,
     thô: nhiều tin, hay sai, trễ ≥ 2 ngày) · Thiên Nhĩ Các (đắt, khắp nước, chính xác) · người quen (theo thân thiết). Tin SAI: lệch ngày ±1–3 hoặc nhầm người (A#24).
     Mô phỏng: tin luôn đúng (A#24); nghe bản đúng sau đó (tận mắt, Thiên Nhĩ, mô phỏng) thì tin sai cũ bị gạch "SAI" trong Sổ. */
(function () {
  'use strict';
  const CF = { cungNoi: 0.12, theLuc: 0.04, nguoi: 0.4, het: 1.5, nho: 5,   // THÁNG (tạm): nguoi = độ nóng còn lại sau mỗi tháng (trước 0,97/ngày); het: thôi lan sau N tháng (trước 45 ngày); nho: người biết còn kể khi được hỏi / dò trong N tháng (trước 150 ngày)
    phiem: 0.05, duong: 0.1, doTin: 0.7, ngongGia: 0.25, nongMin: 0.01,
    tin: { bat_gap: 1, phiem: 0.8, duong: 0.75, quan: 0.85, khat: 0.65, thien_nhi: 1, quen_tin_can: 1, quen_than_thien: 0.9 },   // độ tin từng nguồn
    tre: { khat: 2 }, khatGia: 0.15, khatSo: 3, khatHop: 2, tnGia: 3, tip: 0.12, tipNong: 0.08, tnBan: 0.3, tnBanSo: 2, tnBiet: 5 };
  const TL = window.TL = { CF };
  const dam = () => S.tin_tg || (S.tin_tg = {});
  const NG = {
    bat_gap: ['Tận mắt', 'chung_kien'], phiem: ['Nghe chuyện phiếm', 'nghe_ngong'], duong: ['Nghe người qua đường kể', 'nghe_ngong'], do: ['Dò ra tin', 'nghe_ngong'],
    quan: ['Dò ở quán', 'nghe_ngong'], khat: ['Khất Hành Bang kể', 'khat'], thien_nhi: ['Thiên Nhĩ Các bán tin', 'thien_nhi'], quen: ['Người quen ghé báo', 'nguoi_quen']
  };
  const rr = (...k) => typeof rK === 'function' ? rK('tl', ...k) : Math.random();
  // khoảng cách theo số chặng: tính một lần cho mỗi nút xuất phát rồi nhớ; đường đổi (thêm / bỏ nút) → window.ADJ_V tăng → tính lại
  let kc = {}, kcV = 0;
  const tuNut = a => { const seen = { [a]: 0 }, q = [a]; for (let i = 0; i < q.length; i++) { const u = q[i]; for (const v in (ADJ[u] || {})) if (seen[v] == null) { seen[v] = seen[u] + 1; q.push(v); } } return seen; };
  const hop = (a, b, max) => { if (a === b) return 0; if (kcV !== (window.ADJ_V || 0)) { kc = {}; kcV = window.ADJ_V || 0; } const d = (kc[a] || (kc[a] = tuNut(a)))[b]; return d == null || d > max ? Infinity : d; };
  TL.hop = hop;
  // bản sai lệch (A#24): lệch các con số ngày ±1–3, hoặc nhầm người nói tới
  const saiHoa = (x, cach) => {
    let t = x.t, doi = false;
    if (/tháng \d+/.test(t)) { t = t.replace(/tháng (\d+)/g, (m, n) => { const d = 1 + Math.floor(rr(x.id, 'sai_d', cach, n) * 2); doi = true; return 'tháng ' + ((+n - 1 + (rr(x.id, 'sai_s', cach, n) < 0.5 ? 12 - d : d)) % 12 + 1); }); }
    else { const m = t.match(/^([^(]{3,40}?) \(/); if (m) { const ds = NPCS.filter(p => !p.vo && p.ten !== m[1]); const p = ds[Math.floor(rr(x.id, 'sai_p', cach) * ds.length)]; if (p) { t = p.ten + ' (' + p.cv + ')' + t.slice(t.indexOf(')') + 1); doi = true; } } }
    return doi ? t : null;
  };
  TL.tao = o => {
    const L = dam(), id = o.id || ('t' + S.ngay + '_' + Object.keys(L).length);
    const x = L[id] = { id, t: o.t, ngay: o.ngay != null ? o.ngay : S.ngay, node: o.node, nong: o.nong || 0.05, loai: o.loai || 'chung', ref: o.ref || null, chu: o.chu != null ? o.chu : null, vat: o.vat || null, biet: {}, nc: null };   // chu/vat: người đang giữ vật (NPC id hoặc 'nc') — cho tranh đoạt
    NPCS.forEach((p, i) => { if (!p.vo && p.node === o.node) x.biet[i] = x.ngay; });
    (o.biet || []).forEach(i => x.biet[i] = x.ngay);
    if (o.ncBiet) x.nc = x.ngay; else if (o.node === S.node) TL.nghe(id, 'bat_gap');   // ncBiet: người chơi đã biết (chuyện của chính mình)
    return id;
  };
  // người chơi nghe tin id qua nguồn cach (o.tin: độ tin riêng, o.ai: người kể). Đã nghe bản SAI mà nay nghe từ nguồn đúng → đính chính.
  TL.nghe = (id, cach, o) => {
    o = o || {}; const x = dam()[id]; if (!x) return false; const ngam = !!(window.TG && TG.ngam);
    const doTin = ngam ? 1 : (o.tin != null ? o.tin : (CF.tin[cach] != null ? CF.tin[cach] : 0.8));
    let dc = false; if (x.nc != null) { if (!(x.ncSai && doTin >= 1)) return false; dc = true; }
    const sai = doTin < 1 && rr(x.id, 'sai', cach, S.ngay) > doTin ? saiHoa(x, cach) : null;
    x.nc = S.ngay; x.cach = cach; x.ncSai = !!sai; if (ngam) x.mp = true;
    const t = sai || x.t, ten = (NG[cach] || ['Nghe'])[0] + (o.ai ? ` (${o.ai.ten})` : '');
    if (typeof themTin === 'function') themTin({ t: `${ten}: ${t}${cach === 'bat_gap' ? '' : ` (chuyện ${mocThang(x.ngay)})`}`, nguon: (NG[cach] || [0, 'nghe_ngong'])[1], ro: !sai && doTin >= 0.85, node: x.node, khoa: 'tl_' + id });
    if (dc && typeof tinChuan === 'function') { const moi = tinChuan()[0]; tinChuan().forEach(y => { if (y !== moi && y.khoa === 'tl_' + id && y.st !== 'sai') { y.st = 'sai'; y.t += ` — sai, đã rõ nhờ ${(NG[cach] || [cach])[0]}`; } }); }
    if (!ngam && typeof log === 'function') log(`${ten}: ${t}`, 'a');
    return true;
  };
  // đính chính: các mục Sổ thiên cơ của tin id đang sai → gạch SAI (G4.1 st 'sai')
  TL.dinhChinh = (id, boi) => {
    const x = dam()[id]; if (!x || !x.ncSai) return; x.ncSai = false;
    if (typeof tinChuan === 'function') tinChuan().forEach(y => { if (y.khoa === 'tl_' + id && y.nguon !== 'mo_phong' && y.st !== 'sai') { y.st = 'sai'; y.t += ` — sai, đã rõ nhờ ${boi || 'nguồn chắc chắn'}`; } });
  };
  const tuoiT = x => (S.ngay - x.ngay) / (window.TH && TH.CF ? TH.CF.ngayThang : 30);   // tuổi tin tính bằng THÁNG
  const nongNay = x => x.nong * Math.pow(CF.nguoi, tuoiT(x));
  const nongGiua = x => x.nong * Math.pow(CF.nguoi, Math.max(0, tuoiT(x) - (TH.K ? TH.K() : 1) / 60));   // độ nóng giữa kỳ gộp (lượt tháng lấy tuổi trung bình của kỳ)
  const dangLan = x => tuoiT(x) <= CF.het && nongNay(x) > CF.nongMin;
  const conNho = x => tuoiT(x) <= CF.nho;
  TL.demNut = (x, node) => { let k = 0; for (const i in x.biet) { const p = NPCS[i]; if (p && p.node === node) k++; } return k; };
  const lienQuan = x => x.nong >= CF.tipNong || ['bi_canh', 'co_duyen', 'doat'].includes(x.loai) || hop(x.node, S.node, 1) <= 1;
  // mỗi ngày: lan giữa NPC + người chơi nghe chuyện phiếm ở nút mình + người quen ghé báo + Thiên Nhĩ Các bán tin người chơi
  // lan giữa NPC (tách riêng để bước THÁNG gọi được: từ nhu_cau.js, TH.npcThang không còn qua npcSim nên TL.ngay / BC.ngay không chạy — he/doan.js gọi lại mỗi tháng)
  TL.lanNpc = () => {
    Object.values(dam()).forEach(x => {
      if (!dangLan(x)) return; const p0 = nongGiua(x), nut = {}, tl = {};
      for (const i in x.biet) { const p = NPCS[i]; if (!p) continue; nut[p.node] = (nut[p.node] || 0) + 1; if (p.k) tl[p.k] = (tl[p.k] || 0) + 1; }
      NPCS.forEach((p, i) => {
        if (p.vo || x.biet[i] != null) return; const a = nut[p.node] || 0, b = (p.k && tl[p.k]) || 0; if (!a && !b) return;
        const q = 1 - Math.pow(1 - p0 * CF.cungNoi * 10, a) * Math.pow(1 - p0 * CF.theLuc * 10, b);
        if (rr(x.id, i) < 1 - Math.pow(1 - q, TH.K ? TH.K() : 1)) x.biet[i] = S.ngay;   // q theo ngày → gộp K ngày
      });
    });
  };
  TL.ngay = () => {
    const L = dam(); TL.lanNpc();
    Object.values(L).forEach(x => {
      if (!dangLan(x)) return; const p0 = nongGiua(x), nut = {};
      for (const i in x.biet) { const p = NPCS[i]; if (!p) continue; nut[p.node] = (nut[p.node] || 0) + 1; }
      if (x.nc == null) { const k = nut[S.node] || 0; if (k && rr(x.id, 'nc') < 1 - Math.pow(1 - CF.phiem * p0 * 10, k * (TH.K ? TH.K() : 1))) TL.nghe(x.id, 'phiem'); }
    });
    TL.quen(); TL.tnBan();
  };
  // A#20 tipVisit: người quen đủ thân ở cùng nút tự ghé báo một tin liên quan (tối đa 1 mỗi ngày)
  TL.quen = () => {
    if (typeof thaiDo !== 'function') return;
    const tins = Object.values(dam()).filter(x => x.nc == null && conNho(x) && lienQuan(x)); if (!tins.length) return;
    for (const p of NPCS) {
      if (p.vo || p.node !== S.node) continue; const td = thaiDo(p); if (td !== 'tin_can' && td !== 'than_thien') continue;
      const x = tins.find(t => t.biet[p.id] != null); if (!x) continue;
      if (rr('quen', p.id, x.id) < (TH.xs ? TH.xs(CF.tip * (td === 'tin_can' ? 2 : 1)) : CF.tip * (td === 'tin_can' ? 2 : 1))) { TL.nghe(x.id, 'quen', { ai: p, tin: CF.tin['quen_' + td] }); return; }
    }
  };
  // Thiên Nhĩ Các bán tin về vật người chơi đang giữ (tin có chu 'nc', đủ nhiều người biết) cho kẻ tham / hiếu thắng ở gần
  TL.tnBan = () => {
    Object.values(dam()).forEach(x => {
      if (x.chu !== 'nc' || !x.vat || !(S.bau || []).some(b => x.vat.includes(b.ten) && (S.tui[b.ten] || 0) > 0)) return;
      if (Object.keys(x.biet).length < CF.tnBiet || rr('tn', x.id) >= CF.tnBan) return;
      const mua = NPCS.filter((p, i) => !p.vo && x.biet[i] == null && ((p.tag_w && (p.tag_w.tham || p.tag_w.hieu_thang)) || (p.tinh || []).includes('tham')) && hop(p.node, S.node, 2) <= 2).slice(0, CF.tnBanSo);
      mua.forEach(p => x.biet[p.id] = S.ngay);
    });
  };
  // tới nút mới: nghe người qua đường
  TL.den = () => {
    Object.values(dam()).forEach(x => { if (x.nc != null || !conNho(x)) return; const k = TL.demNut(x, S.node); if (k && (typeof rK === 'function' ? rK('tl_duong', x.id, S.node) : Math.random()) < 1 - Math.pow(1 - CF.duong * Math.max(x.nong / 3, nongNay(x)) * 10, k)) TL.nghe(x.id, 'duong'); });
  };
  // dò tin: o.cach nguồn, o.so số tin, o.hop phạm vi theo nút (null = người biết ở nút này), o.qg = khắp nước; tin quý, nhiều người biết, còn mới thì dễ dò ra
  const diem = (x, o) => x.nong * (o.hop != null || o.qg ? Object.keys(x.biet).length : TL.demNut(x, S.node)) / (1 + (S.ngay - x.ngay) / 30);
  TL.do = (xs, o) => {
    o = o || {}; const cach = o.cach || 'do', tre = CF.tre[cach] || 0, qg = (NODE[S.node] || {}).quoc_gia || 'dai_duc';
    const ds = Object.values(dam()).filter(x => (x.nc == null || (x.ncSai && (CF.tin[cach] || 0) >= 1)) && conNho(x) && S.ngay - x.ngay >= tre &&
      (o.qg ? ((NODE[x.node] || {}).quoc_gia || 'dai_duc') === qg : o.hop != null ? hop(x.node, S.node, o.hop) <= o.hop : TL.demNut(x, S.node) > 0)).sort((a, b) => diem(b, o) - diem(a, o));
    const ra = []; for (const x of ds.slice(0, o.so || 1)) if ((typeof rnd === 'function' ? rnd() : Math.random()) < (xs || CF.doTin)) { TL.nghe(x.id, cach); ra.push(x); }
    return o.so ? ra : (ra[0] || null);
  };
  // NPC p có biết tin không (dùng cho tranh đoạt, sự kiện thế giới)
  TL.biet = (id, i) => { const x = dam()[id]; return !!(x && x.biet[i] != null); };
  // ---- móc ----
  if (typeof npcSim === 'function') { const cu = window.npcSim; window.npcSim = function () { const r = cu.apply(this, arguments); try { TL.ngay(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); } return r; }; }
  if (typeof di === 'function') { const cu = window.di; window.di = function () { const n0 = S.node, r = cu.apply(this, arguments); try { if (S.node !== n0) TL.den(); } catch (e) { } return r; }; }
  if (typeof DD_ACT !== 'undefined') {
    const laTN = d => ddRe(d, /(C1-04|thien_nhi)/), laKhat = d => ddRe(d, /(C2-03|khat_hanh)/);
    const tin = DD_ACT.find(x => x.k === 'tin'); if (tin) { const cu = tin.run; tin.run = function (d) { const b0 = S.bac, r = cu.apply(this, arguments); if (S.bac < b0) TL.do(1, d && laTN(d) ? { cach: 'thien_nhi', qg: true } : { cach: 'quan' }); return r; }; }
    DD_ACT.push(
      { k: 'ngong', ok: d => ddRe(d, /(quan_tro|khach_dien|phuong_thi|^cho_|dich_tram)/), label: () => `Nghe ngóng chuyện giang hồ (2 giờ) · ${Math.max(1, Math.round(quaGia() * CF.ngongGia))} bạc`, tip: 'Ngồi quán, mời rượu, hỏi chuyện: tin người ở đây đang bàn (cơ duyên, bí cảnh, biến cố…); có khi sai', gio: 2, cd: true,
        run: () => { const c = Math.max(1, Math.round(quaGia() * CF.ngongGia)); if (S.bac < c) { log(`Cần ${c} bạc để mời rượu.`, 'b'); return 'hut'; } S.bac -= c; if (!TL.do(CF.doTin, { cach: 'quan' })) log(`Nghe ngóng (−${c} bạc): toàn chuyện vặt, không có gì đáng kể.`, 'm'); } },
      { k: 'hoi_khat', ok: laKhat, label: () => `Hỏi tin Khất Hành Bang (1 giờ) · ${Math.max(1, Math.round(quaGia() * CF.khatGia))} bạc`, tip: 'Rẻ, rộng (các vùng quanh đây), nhiều tin nhưng thô và chậm; hay sai', gio: 1, cd: true,
        run: () => { const c = Math.max(1, Math.round(quaGia() * CF.khatGia)); if (S.bac < c) { log(`Cần ${c} bạc.`, 'b'); return; } S.bac -= c; const ra = TL.do(1, { cach: 'khat', so: CF.khatSo, hop: CF.khatHop }); if (!ra.length) log(`Khất cái (−${c} bạc): "Dạo này yên ắng lắm."`, 'm'); } },
      { k: 'tn_mua', ok: laTN, label: () => `Mua tin Thiên Nhĩ Các · ${Math.round(quaGia() * CF.tnGia)} bạc`, tip: 'Đắt, chính xác, tin khắp nước. Thiên Nhĩ Các cũng bán tin về bạn cho kẻ khác', gio: 0.5, cd: true,
        run: () => { const c = Math.round(quaGia() * CF.tnGia); if (S.bac < c) { log(`Thiên Nhĩ Các đòi ${c} bạc.`, 'b'); return 'hut'; } S.bac -= c; if (!TL.do(1, { cach: 'thien_nhi', qg: true })) log(`Thiên Nhĩ Các (−${c} bạc): "Hiện không có tin nào đáng giá với khách."`, 'm'); } }
    );
  }
})();
