/* Thu thập tài nguyên theo phân bổ (the_gioi/102; dữ liệu window.TN sinh bởi tools/he/x14 từ x08 / the_gioi/97).
   Mọi con số đều "tạm". Không thêm cơ chế: dùng lại điểm tài nguyên (vùng dược / địa bảo / bãi thú / vùng khoáng) đã phân bổ.
   - 'ngoai' (hái thuốc / săn thú) và 'tham_hiem': GIỮ nguyên hàm cũ (để các hệ bọc quanh vẫn chạy), chỉ chuyển hướng ddLoot sang tung theo điểm.
   - Mới: tn_tim_khoang, tn_leo_nui, khai_mo, tn_hoi_san_vat.
   Tung: mỗi lần thử, w = phủ × cường độ × mùa × (1 − áp lực) × dải × quý; P(ra) = 1 − e^(−0.9·Σw); chọn món theo w. Hạt: rK('thu_thap', nút, kiểu, lần).
   Vùng KHÔNG cạn: mỗi món lấy tăng "áp lực" (+0.06, tối đa 0.9, phục hồi ×0,4/tháng). Mỏ có trữ lượng hữu hạn, mỏ vơi thì ra ít, hồi chậm. */
(function () {
  if (!window.TN || typeof DD_ACT === 'undefined') return;
  const TH = window.THUTHAP = {};
  const DIEM = () => (TN.diemNoi ? TN.diemNoi() : TN.diem), NL = TN.nl;
  const NHOM_LOAI = { duoc_lieu: ['vung_duoc'], yeu_thu: ['bai_thu'], khoang: ['mo'], tai_dia_bao: ['dia_bao'] };
  const ST = () => (S.tn = S.tn || { ap: {}, mo: {} });
  const mon = () => Math.floor(((S.ngay - 1) / 30) % 12), mua = () => Math.floor(mon() / 3);   // 0 xuân 1 hạ 2 thu 3 đông
  const DINH = { moc: 0, thuy: 0, hoa: 1, quang: 1, loi: 1, phong: 2, tho: 2, am: 3, bang: 3 };   // tạm: mùa sung của nguyên tố
  const muaHs = nl => { if (!(nl.g === 'duoc_lieu' || nl.g === 'tai_dia_bao') || !(nl.e in DINH)) return 1; const k = Math.abs(DINH[nl.e] - mua()); return k === 0 ? 1 : (k === 2 ? 0.5 : 0.75); };
  const QUY = nl => nl.d >= 4 && (nl.h === 'hiem' || nl.h === 'ky_tran');
  const daiNg = () => { const z = NODE[S.node]; return z.tier === 'VY' ? Math.min(5, Math.max(1, z.bac || 1)) : dai(S.nac); };
  const CFT = { apPhuc: 0.4, moHoi: 0.09 };   // THÁNG (tạm): áp lực phục hồi ×0,4 mỗi tháng (trước 0,97/ngày); mỏ hồi 9% trữ lượng mỗi tháng (trước 0,3%/ngày)
  const thangCach = ng => Math.max(0, S.ngay - ng) / (window.TH && TH.CF ? TH.CF.ngayThang : 30);
  const ap = pid => { const o = ST().ap[pid]; if (!o) return 0; return Math.min(0.9, o[0] * Math.pow(CFT.apPhuc, thangCach(o[1]))); };
  const apTang = (pid, n) => { const t = ST(); t.ap[pid] = [Math.min(0.9, ap(pid) + 0.06 * n), S.ngay]; };
  // mỏ: còn lại / trữ lượng. Hồi chậm 9% trữ lượng mỗi tháng (tạm, để mỏ không chết hẳn trong ván); mỏ mới sinh do mô phỏng NPC (x09), chưa nối vào game.
  const moCon = p => { const t = ST(); const m = t.mo[p.id] || (t.mo[p.id] = { c: p.tl, ngay: S.ngay }); if (S.ngay > m.ngay) { m.c = Math.min(p.tl, m.c + p.tl * CFT.moHoi * thangCach(m.ngay)); m.ngay = S.ngay; } return m.c / p.tl; };
  const moLay = (p, n) => { const m = ST().mo[p.id]; if (m) m.c = Math.max(0, m.c - n * 20); };   // 1 đơn vị người chơi = 20 đơn vị trữ lượng (tạm)
  TH.con = p => { if (p.l !== 'mo') return 1 - ap(p.id); const m = ((S.tn || {}).mo || {})[p.id]; return m ? Math.min(1, m.c / p.tl + CFT.moHoi * thangCach(m.ngay)) : 1; };   // còn bao nhiêu phần (0–1), chỉ xem, không ghi gì
  const phu = (z, p) => Math.max(0, 1 - Math.hypot(z.x - p.x, z.y - p.y) / (p.r * 1.5));
  TH.gan = (loai, z, tamXa) => DIEM().filter(p => loai.includes(p.l)).map(p => ({ p, d: Math.hypot(z.x - p.x, z.y - p.y) })).filter(o => o.d <= (tamXa || 60)).sort((a, b) => a.d - b.d);

  // tung nhiều lần; trả về mảng {ten, n, mau}
  TH.tung = (kieu, loai, lan, opt) => {
    opt = opt || {}; const z = NODE[S.node], dn = daiNg(), ra = [];
    const cands = [];
    DIEM().forEach(p => { if (!loai.includes(p.l)) return; const f = phu(z, p); if (f <= 0) return; if (p.l === 'mo' && !opt.moNho) { /* mỏ vơi → ít */ }
      const ton = p.l === 'mo' ? Math.sqrt(moCon(p)) : 1 - ap(p.id);
      p.nl.forEach(([id, cd]) => { const nl = NL[id]; if (!nl) return; const quy = QUY(nl) ? (opt.quy ? 1 : 0.15) : 1; const w = f * cd * muaHs(nl) * ton * (nl.d <= dn + 1 ? 1 : 0.2) * quy * (opt.heSo || 1); if (w > 0.0005) cands.push({ p, id, nl, f, cd, w }); }); });
    const tong = cands.reduce((s, c) => s + c.w, 0);
    if (!tong) return ra;
    for (let i = 0; i < lan; i++) {
      if (rK('thu_thap', S.node, kieu, 'p', i) >= 1 - Math.exp(-0.9 * tong)) continue;
      let u = rK('thu_thap', S.node, kieu, 'm', i) * tong, c = cands[cands.length - 1]; for (const x of cands) { u -= x.w; if (u <= 0) { c = x; break; } }
      const n = c.p.l === 'mo' ? rKint('thu_thap', 2, 4, S.node, kieu, 'n', i) : rKint('thu_thap', 1, 3, S.node, kieu, 'n', i);
      const nChot = c.p.l === 'mo' ? Math.max(1, Math.round(n * Math.sqrt(moCon(c.p)))) : n;
      const x = Math.max(0, Math.min(1, c.f * (0.3 + 0.4 * Math.min(1, c.cd)))), u2 = rK('thu_thap', S.node, kieu, 'q', i), ms = c.nl.m && c.nl.m.length ? c.nl.m : ['trang'];
      const mau = u2 < (1 - x) * (1 - x) ? ms[0] : (u2 < 1 - x * x ? ms[Math.min(1, ms.length - 1)] : ms[ms.length - 1]);
      ra.push({ ten: c.nl.t, n: nChot, mau, p: c.p });
      if (c.p.l === 'mo') moLay(c.p, nChot); else apTang(c.p.id, nChot);
    }
    return ra;
  };
  const nhan = (ra, ghi) => {
    if (!ra.length) return log(`${ghi}: tìm cả buổi không thấy gì đáng kể.`, 'm');
    const gop = {}; ra.forEach(r => { const k = r.ten + '|' + r.mau; (gop[k] = gop[k] || { ten: r.ten, mau: r.mau, n: 0 }).n += r.n; });
    Object.values(gop).forEach(g => { g.n = slCan(g.ten, g.n, 'thu|' + S.ngay + '|' + S.tam); themVat(g.ten, g.n, g.mau); log(`${ghi}: nhận ${g.ten} x${slMon(g.ten, g.n)}${window.HTR && HTR.laNL(g.ten) ? ' (' + HTR.tenMau(g.ten, g.mau) + ')' : ''}.`, 'g'); });
  };
  TH.nhan = nhan;

  // ---- chuyển hướng ddLoot trong 'ngoai' / 'tham_hiem' ----
  let chuyen = null;
  const ddLootCu = window.ddLoot;
  window.ddLoot = function (nhom, ghi) {
    if (!chuyen || !NHOM_LOAI[nhom]) return ddLootCu.apply(this, arguments);
    const loai = chuyen.loai || NHOM_LOAI[nhom];
    return nhan(TH.tung(chuyen.kieu, loai, chuyen.lan, { quy: chuyen.quy }), ghi || 'Thu hoạch');
  };
  const boc = (k, cfg) => { const a = DD_ACT.find(x => x.k === k); if (!a) return; const cu = a.run; a.run = function () { const t = chuyen; chuyen = cfg; try { return cu.apply(this, arguments); } finally { chuyen = t; } }; };
  boc('ngoai', { kieu: 'ngoai', lan: 3 });
  boc('tham_hiem', { kieu: 'tham_hiem', lan: 2, quy: true });
  const ng = DD_ACT.find(x => x.k === 'ngoai'); if (ng) ng.tip = 'Hái thuốc / săn thú ở vùng quanh nút: món ra theo vùng dược / bãi thú gần đây (vùng không cạn, hái nhiều thì ra ít dần); có thể gặp thú nhỏ';

  // ---- hành động mới ----
  const moiTruong = (...ts) => (NODE[S.node].moi_truong || []).some(m => ts.includes(m));
  const HQ = /(bai_ngoai|diem_thu_thap|vung_ngoai|hau_son)/;
  const them = a => { if (!DD_ACT.some(x => x.k === a.k)) DD_ACT.push(a); };
  them({ k: 'tn_tim_khoang', ok: d => ddRe(d, HQ) && TH.gan(['mo'], NODE[S.node], 14).length > 0, label: 'Tìm khoáng lộ thiên (4 giờ)', gio: 4,
    tip: 'Nhặt khoáng lộ thiên ở vùng khoáng gần nút (ít hơn khai mỏ); có thể gặp thú nhỏ',
    run: () => { if (rK('thu_thap', S.node, 'tk', 'thu') < 0.2) { const r = ddTranThu('de', 'thú nhỏ chặn đường'); if (!r || !r.win) return; } nhan(TH.tung('tim_khoang', ['mo'], 2, { heSo: 0.7 }), 'Tìm khoáng'); } });
  them({ k: 'khai_mo', ok: d => ddRe(d, /^mo$/) || d.id === 'mo', label: 'Khai khoáng (4 giờ)', gio: 4, tip: 'Khai mỏ trong vùng khoáng: ra nhiều hơn nhặt lộ thiên, ra ít khi mỏ vơi (trữ lượng hữu hạn, hồi rất chậm); có thể gặp thú / sụp hầm',
    run: () => { const z = NODE[S.node], g = TH.gan(['mo'], z, 14)[0]; if (!g) return log('Quanh đây không có mỏ nào đáng khai.', 'm');
      const con = moCon(g.p); if (con < 0.05) return log('Mỏ này gần cạn: chờ nó hồi hoặc tìm mỏ khác.', 'm');
      const u = rK('thu_thap', S.node, 'km', 'rr'); if (u < 0.15) { const r = ddTranThu('vua', 'thú trong hầm'); if (!r || !r.win) return; } else if (u < 0.22) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * 0.1)); log('Sụp hầm nhẹ: mất 10% khí huyết.', 'b'); }
      nhan(TH.tung('khai_mo', ['mo'], 4, { heSo: 1.6 }), 'Khai mỏ'); if (con < 0.35) log('Mỏ đã vơi nhiều, mạch ra thưa dần.', 'm'); } });
  them({ k: 'tn_leo_nui', ok: d => ddRe(d, /(hau_son|vung_sau|bai_ngoai|vung_ngoai)/) && moiTruong('núi', 'hang', 'tuyết', 'núi lửa'), label: 'Leo núi tìm báu (6 giờ)', gio: 6,
    tip: 'Leo vùng cao tìm địa bảo / dược hiếm; mất sức, có thể trượt chân',
    run: () => { if (!ddHP()) return log('Khí huyết dưới 50%: không nên liều leo núi.', 'b');
      if (rK('thu_thap', S.node, 'ln', 'rr') < 0.2) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * 0.1)); log('Trượt chân trên vách đá: mất 10% khí huyết.', 'b'); }
      nhan(TH.tung('leo_nui', ['dia_bao', 'vung_duoc'], 3, { quy: true, heSo: 1 }), 'Leo núi'); } });
  const HUONG = (dx, dy) => { const g = Math.atan2(-dy, dx) * 180 / Math.PI, t = ['Đông', 'Đông Bắc', 'Bắc', 'Tây Bắc', 'Tây', 'Tây Nam', 'Nam', 'Đông Nam']; return t[Math.round(((g + 360) % 360) / 45) % 8]; };
  const TEN_LOAI = { vung_duoc: 'vùng dược liệu', dia_bao: 'chỗ có địa bảo', mo: 'vùng khoáng', bai_thu: 'bãi thú' };
  them({ k: 'tn_hoi_san_vat', ok: d => ddRe(d, /(quan_tro|tuu_lau|quay_tin)/), label: 'Hỏi thăm sản vật quanh vùng', gio: 0.5, cd: true, tip: 'Biết vùng dược / bãi thú / mỏ gần nhất và hướng đi (không tốn bạc)',
    run: () => { const z = NODE[S.node], ds = []; ['vung_duoc', 'bai_thu', 'mo', 'dia_bao'].forEach(l => { const g = TH.gan([l], z, 60)[0]; if (g) ds.push({ l, g }); });
      if (!ds.length) return log('Hỏi mãi: quanh đây chẳng ai biết chỗ nào có sản vật đáng kể.', 'm');
      ds.forEach(o => { const p = o.g.p; if (window.OCH) OCH.nghe('tn:' + p.id);   /* 4.4: hiện trên bản đồ ô */ const top = p.nl.slice().sort((a, b) => b[1] - a[1]).slice(0, 2).map(t => NL[t[0]] && NL[t[0]].t).filter(Boolean).join(', '), nn = NODE[p.n];
        themTin({ t: `${TEN_LOAI[o.l][0].toUpperCase() + TEN_LOAI[o.l].slice(1)} gần nhất: quanh ${nn ? nn.ten : p.n}, hướng ${HUONG(p.x - z.x, p.y - z.y)}, cách khoảng ${Math.round(o.g.d)} (có ${top}).`, nguon: 'hoi_san_vat' }); }); log('Hỏi thăm được vài chỗ có sản vật; xem trong tin tức.', 'a'); } });
})();
