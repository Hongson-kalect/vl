/* Tầng quan hệ người chơi ↔ NPC + ân nghĩa / oán + phản bội / hoá giải (the_gioi/80 phần A; duyệt 2026-11-27). Số tạm ở TQ.CF.
   p.tq 0 xa lạ · 1 quen mặt · 2 bạn · 3 hảo hữu · 4 tri kỷ / thầy trò. Trần thực = min(100, trần nền + 0,5 × ân).
   Việc nhỏ đẩy hảo cảm tới hệ số × trần thực; việc lớn tới trần thực và cộng ân. p.an / p.oan 0–100, phai 1,5/tháng; p.qhL nhớ 8 việc.
   Sàn thù = 0,6 × oán. Phản bội: mất hảo cảm ×(1 + hc/50), ân /2, tụt tầng, oán +20. Hoá giải: việc lớn tốt khi đang oán → oán giảm. */
(function () {
  const CF = {
    tran: [20, 35, 55, 75, 100], ten: ['xa lạ', 'quen mặt', 'bạn', 'hảo hữu', 'tri kỷ'], anTran: 0.5,
    heSo: { chao: 0.4, chuyen: 0.6, giao_du: 0.6, tim_chat: 0.7, xin_loi: 0.5, qua: 0.85, nhan_qua: 0.85, dap_le: 0.9, ruou: 0.9, ti_thi: 0.9,
      chi_diem: 1, benh: 1, cam_on: 1, gioi_thieu: 0.8, nghe: 0.6, lan: 0.6, ngung_mo: 0.7 },
    lon: ['giup', 'thuoc', 'tha', 'hoa_giai', 'su_kien'],
    len: { quen1: 8, quen2: 18, hc2: 0.8, an3: 20, hc3: 50, an4: 50, hc4thay: 60 }, tutDuoi: 0.5,
    an: { giup: 15, chia: 8, thuoc: 10, tha: 20, benh: 8, hoa_giai: 15 }, oan: { dau: 10, giet_than: 40, phan_boi: 20 },
    hoaGiaiHs: 2, daNghi: 0.5, sanTh: 0.6, phai: 1.5, sanHc: 0.5, nho: 8, dauTut: 2
  };
  const TQ = window.TQ = { CF };
  const r1 = x => Math.round(x * 10) / 10, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const quen = p => window.TCG ? TCG.doQuen(p) : 0;
  const ghi = (p, viec) => { const L = p.qhL = p.qhL || []; L.push([S.ngay, viec]); if (L.length > CF.nho) L.shift(); };

  // đọc tầng không được để lại dấu «0»: trước 4.4h, chỉ vẽ hộp thoại đã ghi p.tq = 0 (ván nạp lại lệch ván chạy thẳng ở N58)
  TQ.tq = p => { if (p.tq == null) { p.tq = 0; TQ.capNhat(p); if (!p.tq) { delete p.tq; return 0; } } return p.tq; };
  TQ.tranThuc = p => Math.min(100, CF.tran[TQ.tq(p)] + CF.anTran * (p.an || 0));
  TQ.lon = loai => CF.lon.includes(loai);
  TQ.tran = (p, loai) => { const t = TQ.tranThuc(p); return TQ.lon(loai) ? t : (CF.heSo[loai] != null ? CF.heSo[loai] : 1) * t; };
  TQ.sanTh = p => Math.max(CF.sanTh * (p.oan || 0), p.huyet || 0);   // p.huyet: huyết thù (bạn giết người thân của họ), không phai theo thời gian, chỉ hoá giải mới giảm (chốt 2026-12-23)
  TQ.huyetThu = (p, v) => { if (!p || p.vo || !(v > 0)) return; p.huyet = r1(Math.min(100, Math.max(p.huyet || 0, v))); p.th = r1(Math.max(p.th || 0, p.huyet)); };
  // lên / tụt tầng theo điều kiện (gọi sau mỗi thay đổi)
  TQ.capNhat = p => {
    if (!p || p.vo) return; if (p.tq == null) p.tq = 0; const L = CF.len, hc = p.hc || 0, q = quen(p), an = p.an || 0;
    for (let k = 0; k < 4; k++) {
      const t = p.tq;
      if (t === 0 && q >= L.quen1) p.tq = 1;
      else if (t === 1 && q >= L.quen2 && hc >= L.hc2 * CF.tran[1]) p.tq = 2;
      else if (t === 2 && an >= L.an3 && hc >= L.hc3) p.tq = 3;
      else if (t === 3 && (an >= L.an4 || (S.kn_thay && S.kn_thay[p.id] != null && hc >= L.hc4thay))) p.tq = 4;
      if (p.tq === t) break;
    }
    while (p.tq > 0 && hc < CF.tutDuoi * CF.tran[p.tq - 1]) p.tq--;   // hảo cảm rơi quá thấp → tụt tầng
  };
  // ân nghĩa (việc lớn tốt). Đang oán → hoá giải: oán giảm hoaGiaiHs × v (người đa nghi lần đầu một nửa)
  TQ.an = (p, v, viec) => {
    if (!p || p.vo || !v) return;
    if ((p.oan || 0) > 0 || (p.huyet || 0) > 0) { let g = CF.hoaGiaiHs * v; if ((p.tag_w || {}).da_nghi && !p.daHoa) { g *= CF.daNghi; p.daHoa = 1; } p.oan = r1(Math.max(0, (p.oan || 0) - g)); if (p.huyet) { p.huyet = r1(Math.max(0, p.huyet - g)); if (!p.huyet) delete p.huyet; } p.th = r1(Math.max(TQ.sanTh(p), (p.th || 0) - g)); ghi(p, 'hoá giải: ' + viec); }
    else { p.an = r1(Math.min(100, (p.an || 0) + v)); ghi(p, viec); }
    TQ.capNhat(p);
  };
  TQ.oan = (p, v, viec) => { if (!p || p.vo || !v) return; p.oan = r1(Math.min(100, (p.oan || 0) + v)); p.th = r1(Math.max(p.th || 0, TQ.sanTh(p))); ghi(p, viec); TQ.capNhat(p); };
  // phản bội: hc0 = hảo cảm trước việc ác ý, mat = phần hảo cảm đã mất (âm)
  TQ.phanBoi = (p, hc0, viec, tut) => {
    if (!p || p.vo || !(hc0 > 0)) return;
    const mat = Math.min(0, (p.hc || 0) - hc0); p.hc = r1(cl(hc0 + mat * (1 + hc0 / 50), -100, 100));
    p.an = r1((p.an || 0) / 2); const t0 = TQ.tq(p); if (t0 >= 2) p.tq = Math.max(0, t0 - (tut || 1));
    TQ.oan(p, CF.oan.phan_boi, 'phản bội: ' + viec);
  };
  // MỖI THÁNG (gọi một lần mỗi tháng từ quan_he.js): ân / oán phai rất chậm; hảo cảm không phai dưới 0,5 × ân (chặn trong QH.ngay qua TQ.sanHc)
  TQ.sanHc = p => CF.sanHc * (p.an || 0);
  TQ.ngay = () => NPCS.forEach(p => { if (!p || p.vo || p.chet) return; if (p.an > 0) p.an = r1(Math.max(0, p.an - CF.phai)); if (p.oan > 0) p.oan = r1(Math.max(0, p.oan - CF.phai)); if (p.tq != null) TQ.capNhat(p); });

  // ---------- hiển thị ----------
  TQ.html = (p, esc) => {
    if (!p || p.vo) return ''; esc = esc || (s => s); const t = TQ.tq(p), L = (p.qhL || []).slice(-3).map(x => `${mocThang(x[0])}: ${x[1]}`).join('; ');
    return `<span class="tag" title="Trần hảo cảm của mối này ~${Math.round(TQ.tranThuc(p))}${L ? ' · ' + esc(L) : ''}">${CF.ten[t]}</span>`
      + ((p.an || 0) >= 5 ? '<span class="tag hero">mang ơn bạn</span>' : '') + ((p.oan || 0) >= 5 ? '<span class="tag bad">oán bạn</span>' : '');
  };
  (window.CHO_TQ || []).forEach(f => f()); window.CHO_TQ = null;   // file nạp trước mà bọc TQ (nhan_mach.js, dan2.js) gắn ở đây
})();
