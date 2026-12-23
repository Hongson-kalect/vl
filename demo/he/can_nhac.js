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
  // HỆ SỐ CÁ NHÂN của một yếu tố với người quyết định = 1 + Σ quy tắc (có thể ÂM → hại hoá lợi, vd chiến binh coi tà tu là cơ hội luyện / lấy thưởng):
  //   nhay {tang, giam}: kiểu cũ (+0,8·tag, −0,6·tag) · quy: [{tag:[…], k}] (k·tag mạnh nhất) | [{fn:(a,ctx)=>delta}] (tu vi, đồ mang theo, nghề, chí hướng…) · gioiHan [min,max] (mặc định [0,25 ; 2,5] khi chỉ có nhay, [−1 ; 3] khi có quy).
  CN.manh = (a, muc) => CN.kep(((a.nac || 1) - muc) / 3, -1, 1);          // sức mình so mức nguy: +1 hơn hẳn, −1 kém hẳn
  CN.co = (a, loai) => Math.min(1, ((a.vat || {})[loai] || 0) / 2);        // có đồ phòng thân (p.vat: thuốc / bùa / độc) 0–1
  const tgA = (p, ts) => { if (!ts || !ts.length) return 0; const w = p.tag_w; if (w) { let m = 0; for (let i = 0; i < ts.length; i++) { const v = w[ts[i]]; if (v > m) m = v; } return m; } return CN.tg(p, ...ts); };
  const nhayHe = (a, nh, y, ctx) => {
    let h = 1;
    if (nh) h += CF.tang * tgA(a, nh.tang) - CF.giam * tgA(a, nh.giam);
    const q = y && y.quy;
    if (q) for (let i = 0; i < q.length; i++) { const r = q[i]; h += r.fn ? (r.fn(a, ctx) || 0) : (r.k || 0) * tgA(a, r.tag); }
    const gh = (y && y.gioiHan) || (q ? G3 : G2); const lo = gh[0], hi = gh[1]; return h < lo ? lo : h > hi ? hi : h;
  };
  const G2 = [0.25, 2.5], G3 = [-1, 3];
  // biên dịch hành động → mảng phẳng [yếu tố, hệ số, dấu] (tra YT một lần; tự biên dịch lại khi danh sách loi / hai đổi, vd chèn thêm yếu tố lúc chạy)
  const bien = d => {
    const n = (d.loi ? d.loi.length : 0) + (d.hai ? d.hai.length : 0), nY = Object.keys(YT).length;
    if (d._c && d._n === n && d._ny === nY) return d._c;
    const c = []; for (const [ds, dau] of [[d.loi, 1], [d.hai, -1]]) for (const it of ds || []) { const yid = Array.isArray(it) ? it[0] : it, y = YT[yid]; if (y) c.push({ yid, y, k: Array.isArray(it) ? it[1] : 1, dau }); }
    d._c = c; d._n = n; d._ny = nY; return c;
  };
  CN.xet = (a, id, ctx) => {
    const d = HD[id]; if (!d) return { id, diem: null, loi: 0, hai: 0, ct: [] }; ctx = ctx || {}; ctx.a = a; ctx.hd = d;   /* hd: khai báo của hành động đang xét (yếu tố đọc được tham số riêng của hành động, vd giamTag) */
    if (d.khaThi && !d.khaThi(ctx)) return { id, diem: null, loi: 0, hai: 0, ct: [] };
    const c = bien(d), ghi = ctx.ct, ct = ghi ? [] : null; let tong = 0, loi = 0, hai = 0;
    for (let i = 0; i < c.length; i++) {
      const e = c[i], y = e.y; let goc = y.tinh(ctx) || 0; if (goc < 0) goc = 0; const he0 = nhayHe(a, y.nhay, y, ctx);
      for (let f = 0; f < LOC.length; f++) goc = LOC[f](a, e.yid, goc, ctx);
      const gt = e.dau * e.k * he0 * goc; tong += gt; if (e.dau > 0) loi += gt; else hai -= gt;
      if (ghi) ct.push({ yt: e.yid, dau: e.dau, goc, he: he0, gt });
    }
    const co = d.nhieu ? d.nhieu(ctx) : 0; if (co) tong += CN.nhieu('hd|' + id + '|' + a.id + '|' + (ctx.khoa || ''), co);
    return { id, diem: tong, loi, hai, ct: ct || [] };
  };
  CN.quyet = (a, ids, ctx) => { const cx = ctx || {}, ban = ids.map(id => CN.xet(a, id, cx)); const c = CN.chon(ban); return c ? Object.assign({ ban }, c) : { id: null, diem: null, hon: 0, ban }; };
  CN.giai = (a, ids, ctx) => CN.giaiThich(CN.quyet(a, ids, Object.assign({ ct: true }, ctx)));
  CN.giaiThich = kq => (kq.ban || [kq]).map(b => `${b.id}: ${b.diem == null ? 'không làm được' : b.diem.toFixed(1)}` + (b.ct.length ? ' (' + b.ct.map(c => `${c.dau > 0 ? '+' : '−'}${c.yt} ${c.gt.toFixed(1)}`).join(', ') + ')' : '')).join(' | ');
})();
