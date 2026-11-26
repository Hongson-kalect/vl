/* G2.7c-2 (A) — Tin thế giới lan theo NGƯỜI (the_gioi/77 §18, doc 70 §2 "công bố — tin lan theo độ quen", §4.4). MỌI SỐ LÀ TẠM, gom ở TL.CF.
   Nguyên tắc (70 §1.2, người dùng 2026-11-26): không ai tự nhiên biết — kể cả người chơi và nhân vật trong bản sao mô phỏng.
   - S.tin_tg = { id: { id, t, ngay, node, nong, loai, ref, biet: {npcId: ngày}, nc: ngày người chơi biết | null, cach, mp } }.
   - Tạo tin (TL.tao): người tại nút lúc xảy ra biết ngay (chứng kiến); người chơi ở đó = BẮT GẶP.
   - Mỗi ngày (TL.ngay): người biết kể cho người cùng nút (cung_noi) / cùng thế lực (the_luc), xác suất × độ nóng, nguội dần; quá hạn thì thôi lan.
   - Người chơi biết khi: bắt gặp · CHUYỆN PHIẾM ở nơi mình ở (mỗi ngày, theo số người biết ở nút) · ĐI ĐƯỜNG tới nút mới (nghe người qua đường) ·
     DÒ TIN (Mua tin / Nghe ngóng chuyện giang hồ ở quán trọ, chợ: chọn tin nóng nhất có người biết ở nút).
   - Bản sao mô phỏng chạy đúng luật này; chỉ tin nhân vật bản sao đã nghe (cờ mp) mới mang ra Sổ thiên cơ. */
(function () {
  'use strict';
  const CF = { cungNoi: 0.12, theLuc: 0.04, nguoi: 0.97, het: 45, nho: 150,   // het: thôi lan sau N ngày; nho: người biết còn kể khi được hỏi / dò trong N ngày
    phiem: 0.05, duong: 0.1, doTin: 0.7, ngongGia: 0.25, nongMin: 0.01 };
  const TL = window.TL = { CF };
  const dam = () => S.tin_tg || (S.tin_tg = {});
  const TEN_CACH = { bat_gap: 'Tận mắt', phiem: 'Nghe chuyện phiếm', duong: 'Nghe người qua đường kể', do: 'Dò ra tin' };
  TL.tao = o => {
    const L = dam(), id = o.id || ('t' + S.ngay + '_' + Object.keys(L).length);
    const x = L[id] = { id, t: o.t, ngay: o.ngay != null ? o.ngay : S.ngay, node: o.node, nong: o.nong || 0.05, loai: o.loai || 'chung', ref: o.ref || null, chu: o.chu != null ? o.chu : null, vat: o.vat || null, biet: {}, nc: null };   // chu/vat: người đang giữ vật (NPC id hoặc 'nc') — cho tranh đoạt
    NPCS.forEach((p, i) => { if (!p.vo && p.node === o.node) x.biet[i] = x.ngay; });
    (o.biet || []).forEach(i => x.biet[i] = x.ngay);
    if (o.node === S.node) TL.nghe(id, 'bat_gap');
    return id;
  };
  TL.nghe = (id, cach) => {
    const x = dam()[id]; if (!x || x.nc != null) return false; x.nc = S.ngay; x.cach = cach; if (window.TG && TG.ngam) x.mp = true;
    if (typeof themTin === 'function') themTin({ t: `${TEN_CACH[cach] || 'Nghe'}: ${x.t}${cach === 'bat_gap' ? '' : ` (chuyện ngày ${x.ngay})`}`, nguon: cach === 'bat_gap' ? 'chung_kien' : 'nghe_ngong', ro: true, node: x.node, khoa: 'tl_' + id });
    if (!(window.TG && TG.ngam) && typeof log === 'function') log(`${TEN_CACH[cach] || 'Nghe'}: ${x.t}`, 'a');
    return true;
  };
  const nongNay = x => x.nong * Math.pow(CF.nguoi, S.ngay - x.ngay);
  const dangLan = x => S.ngay - x.ngay <= CF.het && nongNay(x) > CF.nongMin;
  const conNho = x => S.ngay - x.ngay <= CF.nho;
  TL.demNut = (x, node) => { let k = 0; for (const i in x.biet) { const p = NPCS[i]; if (p && p.node === node) k++; } return k; };
  // mỗi ngày: lan giữa NPC + người chơi nghe chuyện phiếm ở nút mình
  TL.ngay = () => {
    const L = dam(), rr = (...k) => typeof rK === 'function' ? rK('tl', ...k) : Math.random();
    Object.values(L).forEach(x => {
      if (!dangLan(x)) return; const p0 = nongNay(x), nut = {}, tl = {};
      for (const i in x.biet) { const p = NPCS[i]; if (!p) continue; nut[p.node] = (nut[p.node] || 0) + 1; if (p.k) tl[p.k] = (tl[p.k] || 0) + 1; }
      NPCS.forEach((p, i) => {
        if (p.vo || x.biet[i] != null) return; const a = nut[p.node] || 0, b = (p.k && tl[p.k]) || 0; if (!a && !b) return;
        const q = 1 - Math.pow(1 - p0 * CF.cungNoi * 10, a) * Math.pow(1 - p0 * CF.theLuc * 10, b);
        if (rr(x.id, i) < q) x.biet[i] = S.ngay;
      });
      if (x.nc == null) { const k = nut[S.node] || 0; if (k && rr(x.id, 'nc') < 1 - Math.pow(1 - CF.phiem * p0 * 10, k)) TL.nghe(x.id, 'phiem'); }
    });
  };
  // tới nút mới: nghe người qua đường
  TL.den = () => {
    Object.values(dam()).forEach(x => { if (x.nc != null || !conNho(x)) return; const k = TL.demNut(x, S.node); if (k && (typeof rK === 'function' ? rK('tl_duong', x.id, S.node) : Math.random()) < 1 - Math.pow(1 - CF.duong * Math.max(x.nong / 3, nongNay(x)) * 10, k)) TL.nghe(x.id, 'duong'); });
  };
  // dò tin: tin nóng nhất (chưa biết) có người biết ở nút này
  const x0 = x => x.nong * TL.demNut(x, S.node) / (1 + (S.ngay - x.ngay) / 30);   // tin quý, nhiều người biết, còn mới thì dễ dò ra
  TL.do = (xs) => {
    const ds = Object.values(dam()).filter(x => x.nc == null && conNho(x) && TL.demNut(x, S.node) > 0).sort((a, b) => x0(b) - x0(a));
    if (ds.length && (typeof rnd === 'function' ? rnd() : Math.random()) < (xs || CF.doTin)) { TL.nghe(ds[0].id, 'do'); return ds[0]; }
    return null;
  };
  // NPC p có biết tin không (dùng cho tranh đoạt, sự kiện thế giới)
  TL.biet = (id, i) => { const x = dam()[id]; return !!(x && x.biet[i] != null); };
  // ---- móc ----
  if (typeof npcSim === 'function') { const cu = window.npcSim; window.npcSim = function () { const r = cu.apply(this, arguments); try { TL.ngay(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); } return r; }; }
  if (typeof di === 'function') { const cu = window.di; window.di = function () { const n0 = S.node, r = cu.apply(this, arguments); try { if (S.node !== n0) TL.den(); } catch (e) { } return r; }; }
  if (typeof DD_ACT !== 'undefined') {
    const tin = DD_ACT.find(x => x.k === 'tin'); if (tin) { const cu = tin.run; tin.run = function () { const b0 = S.bac, r = cu.apply(this, arguments); if (S.bac < b0) TL.do(1); return r; }; }
    DD_ACT.push({ k: 'ngong', ok: d => ddRe(d, /(quan_tro|khach_dien|phuong_thi|^cho_)/), label: () => `Nghe ngóng chuyện giang hồ (2 giờ) · ${Math.max(1, Math.round(quaGia() * CF.ngongGia))} bạc`, tip: 'Ngồi quán, mời rượu, hỏi chuyện: có thể biết tin người ở đây đang bàn (cơ duyên, bí cảnh, biến cố…)', gio: 2, cd: true,
      run: () => { const c = Math.max(1, Math.round(quaGia() * CF.ngongGia)); if (S.bac < c) { log(`Cần ${c} bạc để mời rượu.`, 'b'); return; } S.bac -= c; if (!TL.do()) log(`Nghe ngóng (−${c} bạc): toàn chuyện vặt, không có gì đáng kể.`, 'm'); } });
  }
})();
