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
})();
