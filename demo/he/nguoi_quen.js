/* NQ — người quen tìm tới người chơi (N14c–e, the_gioi/138 «Chốt N14a»). Nạp sau hen.js. Số đều tạm (NQ.CF).
   N14d (đáp ơn): NPC mang ơn người chơi (p.an ≥ anDap: ơn do TQ.an ghi khi người chơi giúp, hoặc xong việc họ nhờ ở nho_toi.js) tự tìm tới tạ ơn bằng quà (lời mời 'dap_on', xếp hàng ở HEN).
     Nhận quà → ân giảm anTra (đã đáp một phần), hảo cảm nhích lên; khéo từ chối → họ nể hơn (hảo cảm + ít). Mỗi người cách nhau cach tháng. Không thêm biến module: mọi bộ nhớ ở S.nq. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TIM || !window.NTD || typeof NPCS === 'undefined' || /[?&]nq=0(&|$)/.test(location.search)) return;
  const CF = { anDap: 15, cach: 4, w: 0.35, quaLuong: [0.4, 1.0], bacTran: 0.5, anTra: 8, hcNhan: 2, hcTu: 1, luongMin: 1.5 };
  const NQ = window.NQ = { CF };
  const D = () => S.nq || (S.nq = { dap: {} });
  const luong = p => window.NHQ ? NHQ.luong(p) : 10;
  const tag = (p, ...t) => t.reduce((a, x) => Math.max(a, (p.tag_w || {})[x] || 0), 0);
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  const hc = (p, d, l) => { if (!d) return; if (window.TP) TP.tang(p, d, l || 'nhan_qua'); else p.hc = (p.hc || 0) + d; if (window.QH && QH.gapNC) QH.gapNC(p); };
  // quà tạ ơn: theo lương và độ ơn, không quá bacTran số bạc họ có
  NQ.qua = p => Math.max(1, Math.min(Math.round((p.bac || 0) * CF.bacTran), Math.round(luong(p) * (CF.quaLuong[0] + (CF.quaLuong[1] - CF.quaLuong[0]) * Math.min(1, (p.an || 0) / 100)))));
  NQ.canDap = p => (p.an || 0) >= CF.anDap && (p.bac || 0) >= luong(p) * CF.luongMin && S.ngay - (D().dap[p.id] ?? -1e9) >= SU.MO(CF.cach);

  const t0 = NTD.them;
  NTD.them = function (p, w) {
    t0.apply(this, arguments);
    if (NQ.canDap(p)) w.dap_on = CF.w * ((p.an || 0) / 100) * (1 + tag(p, 'trong_nghia', 'nhan_tu', 'hao_phong'));
  };
  TIM.loiThem = Object.assign(TIM.loiThem || {}, {
    dap_on: (p, o) => { o.qua = NQ.qua(p);
      return [`${p.ten} tìm tới, chắp tay: «Ơn bạn lần trước ta chưa quên. Chút quà mọn ${o.qua} bạc, mong bạn nhận cho.»`, [opt('nhan', 'Nhận và cảm tạ', `+${o.qua} bạc`), opt('tu_choi', 'Khéo từ chối', 'không cần đền đáp')]]; }
  });
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, { dap_on: () => ((S.tag_w || {}).chinh_truc || 0) > 0.4 ? 'tu_choi' : 'nhan' });
  TIM.giaiThem = Object.assign(TIM.giaiThem || {}, {
    dap_on: (id, p, a) => {
      D().dap[p.id] = S.ngay;
      if (id !== 'nhan') { hc(p, CF.hcTu); return `Bạn khéo từ chối. ${p.ten} càng nể người trọng nghĩa như bạn.`; }
      const g = Math.min(a.qua || NQ.qua(p), Math.round(p.bac || 0)); p.bac = (p.bac || 0) - g; S.bac += g;
      p.an = Math.max(0, Math.round(((p.an || 0) - CF.anTra) * 10) / 10); hc(p, CF.hcNhan); if (window.TQ && TQ.capNhat) TQ.capNhat(p);
      return `Bạn nhận ${g} bạc ${p.ten} gửi tạ ơn. Hai bên đều nhẹ lòng.`;
    }
  });
  if (window.HEN && HEN.CF) { HEN.CF.trong.dap_on = 1.5; HEN.CF.tran.dap_on = 1; }
})();
