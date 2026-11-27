/* G9.1a Quan hệ từng cặp NPC (A#57 V38/V39; the_gioi/76 §4; bản cũ game/engine.js bondOf / traitCompat / socTick).
   - S.bond['a>b'] = { a: hảo cảm của a với b, h: thù hận, f: độ quen } (0–100, f 0–12). Tạo khi cần (gặp nhau / nhãn định sẵn),
     không tạo đủ mọi cặp (demo ~560 NPC).
   - Khởi tạo như bondOf: cùng thế lực a 8 f 4; nhãn định sẵn bạn / thầy trò a 55 f 8, thù h 55 f 8 (bản cũ 50×|r|+15, demo không có r → r = 0,8).
   - Độ hợp c0 = (thế lực + tính cách + thân phận) / 3 (chốt 2026-11-27: thêm thân phận). Thế lực: cùng thế lực 0,5, khác 0
     (tạm: demo chưa có phe đại cục / quan hệ thế lực). Tính cách: Σ hop_khac[x|y] × w_A(x) × w_B(y) theo tag_w, kẹp ±1.
   - Mỗi ngày, mỗi cặp cùng nút gặp nhau với xác suất pGap; mỗi chiều: c = c0 × min(1, f/6); f +1 (trần 12);
     c > 0: a += 2c, h −= 1,5c; c < 0: h −= 2,5c, a += c. Ái kỷ: đối phương cảnh giới cao hơn → h +1,5. Thù phai 0,6/ngày.
   - Nhãn REL đổi theo ngưỡng (chốt 2026-11-27, số tạm): hảo cảm hai chiều ≥ 55 và thù < 30 → bạn; thù một chiều ≥ 50 → thù;
     thù hết (< 15) → bỏ nhãn thù; bạn mà hảo cảm một chiều < 40 → bỏ nhãn bạn. Thầy trò giữ nguyên.
   Thay luật cứng cũ trong npcXH ("hai hiếu thắng → thù, còn lại thành bạn"). */
(function () {
  const D = window.DATA_HE && DATA_HE.tinh_cach;
  const CF = {
    pGap: 0.9,                       // bản cũ: 3 buổi × 30% gặp ≈ 0,9 lần/ngày; demo gộp 1 lượt/ngày
    thuPhai: 0.6, fMax: 12, fDu: 6,
    tang: { a: 2, hGiam: 1.5, hTang: 2.5 }, aiKy: 1.5, trungDung: 0.1,
    goc: { dongLieu: [8, 0, 4], ban: [55, 0, 8], thay_tro: [55, 0, 10], thu: [0, 55, 8] },   // [a, h, f]
    nhan: { ban: 55, banThu: 30, thu: 50, hetThu: 15, hetBan: 40 },
    facCung: 0.5
  };
  const QH = window.QH = { CF };
  const keo = (x, a, b) => Math.max(a, Math.min(b, x)), r1 = x => Math.round(x * 10) / 10;
  const B = () => S.bond || (S.bond = {});
  const w = (p, t) => { const tw = p.tag_w; if (tw) return tw[t] || 0; const i = (p.tinh || []).indexOf(t); return i < 0 ? 0 : i ? 0.45 : 1; };
  const tags = p => p.tag_w ? Object.keys(p.tag_w) : (p.tinh || []);

  QH.tinhCach = (A, X) => {
    const R = (D && D.hop_khac) || {}; let v = 0;
    for (const x of tags(A)) for (const y of tags(X)) { const k = R[x + '|' + y] != null ? R[x + '|' + y] : R[y + '|' + x]; if (k != null) v += k * w(A, x) * w(X, y); }
    if (w(A, 'trung_dung') || w(X, 'trung_dung')) v += CF.trungDung;
    return keo(v, -1, 1);
  };
  QH.theLuc = (A, X) => A.k && A.k === X.k ? CF.facCung : 0;
  QH.thanPhan = (A, X) => window.TP ? TP.rel(TP.ds(A), TP.ds(X)) : 0;
  QH.hop = (A, X) => (QH.theLuc(A, X) + QH.tinhCach(A, X) + QH.thanPhan(A, X)) / 3;

  QH.cap = (A, X) => {
    const k = A.id + '>' + X.id, b = B(); let o = b[k]; if (o) return o;
    let [a, h, f] = A.k && A.k === X.k ? CF.goc.dongLieu : [0, 0, 0];
    const r = typeof REL !== 'undefined' && REL[relKey(A.id, X.id)];
    if (r && CF.goc[r]) { const g = CF.goc[r]; a = Math.max(a, g[0]); h = Math.max(h, g[1]); f = Math.max(f, g[2]); }
    return (b[k] = { a, h, f });
  };
  // đặt thù từ bên ngoài (tranh đoạt, giết người thân…): giữ nhãn và chỉ số khớp nhau
  QH.datThu = (A, X, h) => { for (const [x, y] of [[A, X], [X, A]]) { const o = QH.cap(x, y); o.h = Math.max(o.h, h || CF.goc.thu[1]); o.f = Math.max(o.f, CF.goc.thu[2]); } REL[relKey(A.id, X.id)] = 'thu'; };

  const gap = (X, Y, c0) => {
    for (const [A, Z] of [[X, Y], [Y, X]]) {
      const o = QH.cap(A, Z), c = c0 * Math.min(1, (o.f || 0) / CF.fDu); o.f = Math.min(CF.fMax, (o.f || 0) + 1);
      if (c > 0) { o.a = keo(o.a + CF.tang.a * c, 0, 100); o.h = Math.max(0, o.h - CF.tang.hGiam * c); }
      else if (c < 0) { o.h = keo(o.h - CF.tang.hTang * c, 0, 100); o.a = Math.max(0, o.a + c); }
      if (w(A, 'ai_ky') && (Z.nac || 0) > (A.nac || 0)) o.h = keo(o.h + CF.aiKy * w(A, 'ai_ky'), 0, 100);
      o.a = r1(o.a); o.h = r1(o.h);
    }
  };
  // nhãn theo ngưỡng; trả về câu tin nếu đổi
  QH.nhan = (X, Y) => {
    const k = relKey(X.id, Y.id), r = REL[k], b = B(), o1 = b[X.id + '>' + Y.id], o2 = b[Y.id + '>' + X.id]; if (!o1 || !o2 || r === 'thay_tro') return null;
    const N = CF.nhan, hMax = Math.max(o1.h, o2.h), aMin = Math.min(o1.a, o2.a);
    if (r !== 'thu' && hMax >= N.thu) { REL[k] = 'thu'; return `${X.ten} và ${Y.ten} trở mặt thành thù.`; }
    if (r === 'thu' && hMax < N.hetThu) { delete REL[k]; return `${X.ten} và ${Y.ten} đã nguôi hiềm khích.`; }
    if (r !== 'ban' && r !== 'thu' && aMin >= N.ban && hMax < N.banThu) { REL[k] = 'ban'; return `${X.ten} và ${Y.ten} qua lại nhiều, thành bạn thân.`; }
    if (r === 'ban' && aMin < N.hetBan) { delete REL[k]; return `${X.ten} và ${Y.ten} dần xa cách.`; }
    return null;
  };
  // gọi đầu npcXH: g = { nút: [NPC] }
  QH.ngay = g => {
    const b = B(); for (const k in b) { const o = b[k]; if (o.h > 0) o.h = r1(Math.max(0, o.h - CF.thuPhai)); }
    // thù phai hết → bỏ nhãn thù dù không gặp lại
    for (const k in REL) if (REL[k] === 'thu') { const [x, y] = k.split('|').map(Number), o1 = b[x + '>' + y], o2 = b[y + '>' + x]; if (o1 && o2 && Math.max(o1.h, o2.h) < CF.nhan.hetThu) { delete REL[k]; const X = NPCS[x], Y = NPCS[y]; if (X && Y && !X.chet && !Y.chet && typeof ghiTin === 'function') ghiTin(`${X.ten} và ${Y.ten} đã nguôi hiềm khích.`, X.node); } }
    Object.keys(g).forEach(nd => {
      const a = g[nd]; if (a.length < 2) return;
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
        if (rK('qh', nd) >= CF.pGap) continue;
        const X = a[i], Y = a[j]; if (X.chet || Y.chet) continue;
        gap(X, Y, QH.hop(X, Y));
        const m = QH.nhan(X, Y); if (m && typeof ghiTin === 'function') ghiTin(m, nd);
      }
    });
  };
  QH.xem = (A, X) => { const o = S.bond && S.bond[A.id + '>' + X.id]; return o ? { a: o.a, h: o.h, f: o.f } : null; };
})();
