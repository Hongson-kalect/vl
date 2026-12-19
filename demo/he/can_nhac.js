/* CN — lõi CÂN NHẮC dùng chung (the_gioi/139, chốt 2026-12-19: bot tự cân nhắc lợi−hại theo tính cách, luật chỉ để test / khi có lý do).
   Đơn vị: BẠC quy đổi. Mỗi hành động khai báo lợi và hại; tính cách khuếch đại hoặc làm nhẹ từng khoản qua CN.he. Nhiễu nhỏ TẤT ĐỊNH (RNG.bam), không xúc xắc.
   CN.he(p, tăng[], giảm[]) = hệ số 0,25–2,5 theo tag (1 + 0,8·max tag tăng − 0,6·max tag giảm) · CN.nhieu(khoá, cỡ) ∈ [−cỡ, +cỡ] · CN.w(điểm) = trọng số lời nhờ (điểm ≤ 0 → 0).
   CN.G() = giá một tháng chỗ ngủ an toàn (phí trọ) — số đo "đời sống" làm mốc; CN.L(p) = thước tài lực (SK.luong). Số tạm ở CN.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined') return;
  const CF = { tang: 0.8, giam: 0.6, nhieu: 0.06, wK: 0.3, wMax: 1 };
  const CN = window.CN = { CF };
  const tg = (p, ts) => { if (!ts || !ts.length) return 0; if (window.NHO && NHO.tg) return NHO.tg(p, ...ts); let m = 0; for (const t of ts) m = Math.max(m, (p.tag_w || {})[t] || 0); return m; };
  CN.tg = (p, ...ts) => tg(p, ts);
  CN.he = (p, tang, giam) => Math.max(0.25, Math.min(2.5, 1 + CF.tang * tg(p, tang) - CF.giam * tg(p, giam)));
  CN.nhieu = (khoa, co) => (RNG.bam(['cn', khoa].join('|')) - 0.5) * 2 * (co == null ? CF.nhieu : co);
  CN.G = () => (window.NHA && NHA.CF2 && NHA.CF2.phiTro) || 15;
  CN.L = p => (window.SK && SK.luong ? SK.luong(p) : 100);
  CN.w = diem => diem > 0 ? Math.min(CF.wMax, CF.wK * diem / CN.G()) : 0;
  CN.kep = (x, a, b) => Math.max(a, Math.min(b, x));
  // chọn phương án điểm cao nhất; ds = [{id, diem}] (diem = null: không khả thi); trả {id, diem, hon} (hon = hơn phương án thứ hai bao nhiêu)
  CN.chon = ds => { const L = ds.filter(x => x && x.diem != null).sort((a, b) => b.diem - a.diem); return L.length ? { id: L[0].id, diem: L[0].diem, hon: L.length > 1 ? L[0].diem - L[1].diem : L[0].diem } : null; };

  // ====== MÔ-ĐUN CÂN NHẮC TỔNG QUÁT (thử nghiệm 2026-12-19) ======
  // YẾU TỐ (CN.yt): một khoản lợi hoặc hại của thế giới, đăng ký MỘT LẦN. tinh(ctx) → độ lớn ≥ 0 bằng bạc quy đổi; nhay = {tang:[tag], giam:[tag]} (tính cách khuếch đại / làm nhẹ).
  // HÀNH ĐỘNG (CN.hd): chỉ KHAI BÁO dữ liệu: nhu (nhu cầu để so với nhau), loi / hai = danh sách yếu tố [id, hệ số] (hoặc id), khaThi(ctx) (cơ học: có làm được không), nhieu(ctx) (cỡ nhiễu).
  // BỘ LỌC NGƯỜI QUYẾT ĐỊNH (CN.loc): hàm (a, idYT, giaTri, ctx) → giaTri mới — xu hướng / chí hướng / hảo cảm… tác động lên mọi yếu tố mà không sửa công thức.
  // CN.xet(a, idHD, ctx) → { id, diem, ct:[{yt, dau, goc, he, gt}] }; CN.quyet(a, [idHD…], ctx) → { id, diem, hon, ban:[…] }; CN.giaiThich(kq) → chuỗi cho gỡ lỗi / giao diện.
  const YT = CN.yt = {}, HD = CN.hd = {}, LOC = CN.loc = [];
  CN.dangKyYT = (id, d) => { YT[id] = d; return d; };
  CN.dangKyHD = (id, d) => { HD[id] = d; return d; };
  const nhayHe = (a, nh) => nh ? CN.he(a, nh.tang, nh.giam) : 1;
  CN.xet = (a, id, ctx) => {
    const d = HD[id]; if (!d) return { id, diem: null, ct: [] }; ctx = ctx || {}; ctx.a = a;
    if (d.khaThi && !d.khaThi(ctx)) return { id, diem: null, ct: [] };
    let tong = 0; const ct = [];
    for (const [ds, dau] of [[d.loi, 1], [d.hai, -1]]) for (const it of ds || []) {
      const [yid, k] = Array.isArray(it) ? it : [it, 1], y = YT[yid]; if (!y) continue;
      let goc = Math.max(0, y.tinh(ctx) || 0); const he0 = nhayHe(a, y.nhay);
      for (const f of LOC) goc = f(a, yid, goc, ctx);
      const gt = dau * k * he0 * goc; tong += gt; ct.push({ yt: yid, dau, goc, he: he0, gt });
    }
    const co = d.nhieu ? d.nhieu(ctx) : 0; if (co) tong += CN.nhieu(['hd', id, a.id, ctx.khoa || ''].join('|'), co);
    return { id, diem: tong, ct };
  };
  CN.quyet = (a, ids, ctx) => { const ban = ids.map(id => CN.xet(a, id, Object.assign({}, ctx))); const c = CN.chon(ban); return c ? Object.assign({ ban }, c) : { id: null, diem: null, hon: 0, ban }; };
  CN.giaiThich = kq => (kq.ban || [kq]).map(b => `${b.id}: ${b.diem == null ? 'không làm được' : b.diem.toFixed(1)}` + (b.ct.length ? ' (' + b.ct.map(c => `${c.dau > 0 ? '+' : '−'}${c.yt} ${c.gt.toFixed(1)}`).join(', ') + ')' : '')).join(' | ');
})();
