/* TTR — thị trường hàng hoá để đầu cơ (lấy từ game/engine.js cũ: mktMult, mktNoise, mktPrice, mktLimit, trade, mktInfo).
   - Mỗi vùng (quốc gia) có sóng giá riêng cho từng mặt hàng: giá dâng dần tới đỉnh (hoặc sụt tới đáy) rồi trở lại; thêm nhiễu ±12% và cú sốc ngoài dự báo.
   - Vùng khác nhau sóng khác nhau → có thể mua chỗ rẻ, chở đi bán chỗ đắt.
   - Chợ chỉ bán số lượng có hạn mỗi ngày (giá cao thì hàng khan); mua/bán nhiều trong ngày thì trượt giá; có chênh lệch mua–bán; bị chú ý thì người bán nâng giá.
   - Nghe ngóng có thể được "tin giá" (sắp tăng/giảm quanh ngày nào). Lãi đậm → kẻ tham thèm muốn; lãi đúng tin đã biết → kẻ đa nghi nghi ngờ (AY).
   - Hàng chứa ở S.hang {id:{n, von}}; sức chứa có hạn (ở nhà riêng chứa nhiều hơn).
   Số tạm ở TTR.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof DD_ACT === 'undefined') return;
  const TTR = window.TTR = {};
  const HANG = [
    { id: 'gao', ten: 'Gạo', gia: 4, cung: 60 },
    { id: 'sat', ten: 'Sắt thô', gia: 11, cung: 30 },
    { id: 'thuoc', ten: 'Dược thảo khô', gia: 8, cung: 36 },
    { id: 'muoi', ten: 'Muối', gia: 3, cung: 70 }
  ];
  const CF = {
    tier: { T1: 1.35, T2: 1.2, KDB: 1.25, T3: 1.1, T4: 1, VY: 1.5 },
    chuKy: 26, songMin: 5, songMax: 11, tang: [0.5, 1.3], giam: [0.3, 0.5], xsGiam: 0.35,   // mỗi chu kỳ một sóng: dâng (hoặc sụt) trong songMin–songMax ngày rồi rút
    nhieu: 0.12, soc: 0.07, socBien: 0.22,
    chenh: 0.08, truot: 0.006, chuYGia: 0.1,          // chênh lệch mua/bán; trượt giá mỗi đơn vị trong ngày; bị chú ý +10% giá mua
    chua: 80, chuaNha: 300,                            // sức chứa (đơn vị) khi ở ngoài / ở nhà riêng
    muaChuY: 25, laiThem: 6, laiNghi: 10,              // mua > muaChuY bạc/lần thì bị để ý; lãi > laiThem×quaGia thì thèm muốn; lãi đúng tin giá > laiNghi×quaGia thì nghi ngờ
    tinXs: 0.35, tinSai: 2                             // nghe ngóng: xác suất được tin giá; tin lệch tối đa tinSai ngày
  };
  TTR.CF = CF; TTR.HANG = HANG;
  const hh = (...a) => { let h = 2166136261; const s = a.join('|') + '|' + (window.NPC_SEED || 1); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 2246822519); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const vung = node => (NODE[node] && NODE[node].quoc_gia) || 'vo_chu';
  const hOf = id => HANG.find(x => x.id === id);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));

  // sóng giá của chu kỳ k: { tu, dinh, het, amp }
  TTR.song = (vg, id, k) => {
    const L = CF.songMin + Math.floor(hh('L', vg, id, k) * (CF.songMax - CF.songMin + 1)), tu = k * CF.chuKy + 2 + Math.floor(hh('t', vg, id, k) * (CF.chuKy - 2 * L - 2));
    const giam = hh('g', vg, id, k) < CF.xsGiam, r = hh('a', vg, id, k), amp = giam ? -(CF.giam[0] + r * (CF.giam[1] - CF.giam[0])) : CF.tang[0] + r * (CF.tang[1] - CF.tang[0]);
    return { tu, dinh: tu + L, het: tu + 2 * L, amp };
  };
  TTR.heSo = (vg, id, d) => {
    const k = Math.floor(d / CF.chuKy); let m = 1;
    [k - 1, k].forEach(kk => { if (kk < 0) return; const w = TTR.song(vg, id, kk); if (d > w.tu && d < w.het) { const x = d <= w.dinh ? (d - w.tu) / (w.dinh - w.tu) : (w.het - d) / (w.het - w.dinh); m *= 1 + w.amp * Math.sin(x * Math.PI / 2); } });
    return Math.max(0.3, m);
  };
  const nhieu = (node, id, d) => { const u = hh('n', node, id, d); let v = (u * 2 - 1) * CF.nhieu; if (hh('s', node, id, d) < CF.soc) v += hh('sd', node, id, d) < 0.5 ? CF.socBien : -CF.socBien * 0.8; return v; };
  TTR.gia = (id, node, d) => { node = node || S.node; d = d == null ? S.ngay : d; const h = hOf(id), t = CF.tier[(NODE[node] || {}).tier] || 1; return Math.max(1, Math.round(h.gia * t * TTR.heSo(vung(node), id, d) * (1 + nhieu(node, id, d)) * 10) / 10); };
  const hom = () => { const k = S.node + '|' + S.ngay; if (!S.tt_ngay || S.tt_ngay.k !== k) S.tt_ngay = { k, mua: {}, ban: {} }; return S.tt_ngay; };
  TTR.cung = id => { const h = hOf(id), m = TTR.heSo(vung(S.node), id, S.ngay); return Math.max(0, Math.round(h.cung / Math.max(0.6, m)) - (hom().mua[id] || 0)); };
  TTR.chua = () => S.node === S.nha ? CF.chuaNha : CF.chua;
  TTR.dangChua = () => Object.values(S.hang || {}).reduce((a, x) => a + x.n, 0);
  const giaMua = (id, q) => { const p = TTR.gia(id), da = hom().mua[id] || 0; return p * (1 + CF.chenh) * (1 + CF.chuYGia * Math.min(1, (S.chu_y || 0) / 60)) * (1 + CF.truot * (da + q / 2)); };
  const giaBan = (id, q) => { const p = TTR.gia(id), da = hom().ban[id] || 0; return p * (1 - CF.chenh) * Math.max(0.5, 1 - CF.truot * (da + q / 2)); };
  TTR.muaDuoc = id => { const p = giaMua(id, 1); return Math.max(0, Math.min(TTR.cung(id), TTR.chua() - TTR.dangChua(), Math.floor(S.bac / p))); };

  TTR.mua = (id, q) => {
    const h = hOf(id); q = Math.min(q, TTR.cung(id), TTR.chua() - TTR.dangChua());
    if (q <= 0) { log(TTR.cung(id) <= 0 ? `Hôm nay chợ hết ${h.ten}.` : 'Kho đầy, không chứa thêm được.', 'b'); return 0; }
    let tien = Math.round(giaMua(id, q) * q); while (q > 0 && tien > S.bac) { q--; tien = Math.round(giaMua(id, q) * q); }
    if (q <= 0) { log('Không đủ bạc.', 'b'); return 0; }
    S.bac -= tien; S.hang = S.hang || {}; const x = S.hang[id] = S.hang[id] || { n: 0, von: 0 }; x.n += q; x.von += tien; hom().mua[id] = (hom().mua[id] || 0) + q;
    if (tien > CF.muaChuY && window.SH) { SH.chuY(Math.min(15, tien / CF.muaChuY)); if (window.AY) AY.lanTruyen(Math.min(8, tien / CF.muaChuY / 2), 0, 0); }
    log(`Mua ${q} ${h.ten} (${tien} bạc, ${Math.round(tien / q * 10) / 10}/đv).`, 'g'); return q;
  };
  TTR.ban = (id, q) => {
    const h = hOf(id), x = (S.hang || {})[id]; if (!x || !x.n) { log(`Không có ${h.ten} để bán.`, 'm'); return 0; }
    q = Math.min(q || x.n, x.n); const thu = Math.round(giaBan(id, q) * q), von = Math.round(x.von * q / x.n), lai = thu - von;
    x.n -= q; x.von -= von; if (!x.n) delete S.hang[id]; S.bac += thu; hom().ban[id] = (hom().ban[id] || 0) + q;
    log(`Bán ${q} ${h.ten}: +${thu} bạc (${lai >= 0 ? 'lãi' : 'lỗ'} ${Math.abs(lai)}).`, lai >= 0 ? 'g' : 'b');
    if (lai > 0) {
      const qg = quaGia(); if (window.SH && lai > qg * CF.laiThem) SH.themLai(lai);
      if (window.AY && lai > qg * CF.laiThem) AY.lanTruyen(0, 0, Math.min(25, (lai - qg * CF.laiThem) / qg));
      const tin = (S.tt_tin || []).find(t => t.id === id && t.vg === vung(S.node) && Math.abs(S.ngay - t.d) <= 4);
      if (tin && window.AY && lai > qg * CF.laiNghi) AY.lanTruyen(3, Math.min(25, lai / qg), 0, 'Có người lẩm bẩm: sao hắn biết trước giá mà ôm hàng đúng lúc vậy?');
    }
    return q;
  };
  // tin giá cho nghe ngóng (hướng mô phỏng và hỏi chuyện)
  TTR.tinGia = () => {
    if (rK("tt", S.node) > CF.tinXs) return null;
    const vg = vung(S.node), h = HANG[Math.floor(rK("tt", S.node) * HANG.length)], k = Math.floor(S.ngay / CF.chuKy);
    const w = [k, k + 1].map(kk => TTR.song(vg, h.id, kk)).find(w => w.dinh > S.ngay); if (!w) return null;
    const lech = Math.round((rK("tt", S.node) * 2 - 1) * CF.tinSai), d = w.dinh + lech, pct = Math.round(Math.abs(w.amp) * 100 / 5) * 5;
    S.tt_tin = (S.tt_tin || []).filter(t => t.d >= S.ngay - 5).concat([{ id: h.id, vg, d, up: w.amp > 0, pct }]);
    const t = `Tin giá: ${h.ten} ở vùng này sẽ ${w.amp > 0 ? 'tăng vọt' : 'sụt'} khoảng ${pct}% quanh ngày ${d} (bắt đầu từ ngày ${w.tu}).`;
    themTin({ t, nguon: 'nghe_ngong', ro: false, ve: d, khoa: 'gia:' + vg + ':' + h.id, node: S.node }); return t;
  };
  TTR.xu = id => { const a = TTR.gia(id), b = TTR.gia(id, S.node, S.ngay - 3); return a > b * 1.06 ? '↑' : a < b * 0.94 ? '↓' : '→'; };

  // ---------- hành động ở chợ ----------
  const CHO = /(phuong_thi|^cho_|cho_thuc_pham|cho_doc_thao|hac_thi|ben_tau|cau_ben|thuyen_ben|hac_do_hoi_ben|hang_dau_gia|bao_cat_cho)/;
  const lo = id => { const n = TTR.muaDuoc(id); return Math.max(0, Math.min(n, Math.max(5, Math.round(n * 0.5)))); };
  HANG.forEach(h => {
    DD_ACT.push(
      { k: 'tt_mua_' + h.id, ok: d => ddRe(d, CHO), label: () => { const n = lo(h.id); return `Buôn ${h.ten} ${TTR.xu(h.id)} · mua ${n} (~${Math.round(giaMua(h.id, n) * 10) / 10}/đv, chợ còn ${TTR.cung(h.id)})`; }, tip: 'Đầu cơ: mua lúc rẻ, bán lúc đắt hoặc chở sang vùng khác. Mua nhiều trong ngày thì trượt giá.', gio: 0.25, run: () => { TTR.mua(h.id, lo(h.id)); } },
      { k: 'tt_ban_' + h.id, ok: d => ddRe(d, CHO) && ((S.hang || {})[h.id] || {}).n > 0, label: () => { const x = S.hang[h.id], p = giaBan(h.id, x.n), lai = Math.round(p * x.n - x.von); return `Bán ${x.n} ${h.ten} (~${Math.round(p * 10) / 10}/đv, ${lai >= 0 ? 'lãi' : 'lỗ'} ${Math.abs(lai)})`; }, tip: 'Bán hết số đang giữ; bán nhiều trong ngày thì giá tụt', gio: 0.25, run: () => { TTR.ban(h.id); } }
    );
  });
  // hỏi chuyện ở quán / chợ cũng có thể nghe được tin giá
  const tinA = DD_ACT.find(a => a.k === 'tin'); if (tinA) { const r0 = tinA.run; tinA.run = function () { const b0 = S.bac, r = r0.apply(this, arguments); if (S.bac < b0) { const t = TTR.tinGia(); if (t) log(t, 'a'); } return r; }; }
  DD_ACT.push({ k: 'tt_hoi', ok: d => ddRe(d, /(quan_tro|tuu_lau|tra_quan)/) || ddRe(d, CHO), label: () => `Nghe ngóng giá cả (${quaGia()} bạc tiền trà)`, tip: 'Hỏi khách buôn: có thể biết trước hàng nào sắp lên/xuống giá', gio: 1, cd: true,
    run: () => { const c = quaGia(); if (S.bac < c) return log(`Cần ${c} bạc.`, 'b'); S.bac -= c; const t = TTR.tinGia(); log(t || 'Khách buôn chỉ than giá cả thất thường, chẳng ai nói rõ.', t ? 'a' : 'm'); } });
  TTR.moTa = () => Object.keys(S.hang || {}).map(id => `${hOf(id).ten} ×${S.hang[id].n}`).join(', ');
})();
