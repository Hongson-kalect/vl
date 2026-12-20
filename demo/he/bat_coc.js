/* BCO — bắt cóc tống tiền (the_gioi/126 mở rộng C11, người dùng yêu cầu thử 2026-12-15). Tắt bằng ?bco=0.
   • Kẻ bắt (hắc nghề, tham / tàn / thâm hiểm, ít trọng nghĩa, túng hoặc tham) chọn con tin cùng nút có người thân giàu (tiền chuộc khả thi), đủ sức (cùng đồng bọn) —
     theo dõi 1 tháng, rồi chọn ca (khu / lịch) mà không bị người hộ thân hô hoán (dùng NHO.danhGia, như ám sát). Bị giữ chân → hoãn / bỏ.
   • Con tin bị giữ (`p.giam` = không tự do; cờ `p.bcoc` để hệ khác phân biệt với tù nha môn) `p.bcoc = {ke, tien, han, tra}`. Người thân (bạn a ≥ 50) cân nhắc: góp tiền chuộc (đủ → thả) / giải cứu trực tiếp nếu mạnh hơn kẻ bắt cùng nút / bỏ mặc.
   • Hết hạn (2 tháng) không chuộc: kẻ bắt thả (nhân hậu) hay giết (tàn bạo, không phải người đứng đầu). Chuộc được thì thả, con tin thù kẻ bắt (+40), ơn người góp.
   • Mở án (NHO.moAn) → nha môn điều tra, truy nã; kẻ bắt bị giam thì con tin được thả. */
(function () {
  'use strict';
  if (!window.NHO || !window.XH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]bco=0(&|$)/.test(location.search), nghe: { sat_thu: 1, ma_dao: 1, son_tac: 1, hai_tac: 1, giang_ho: 0.5 }, tui: 6, tran: 25, han: 2, nghiCho: 6,   /* tháng */ dong: 2, goi: 0.6, hoat: 0.7 };
  const BCO = window.BCO = { CF, dem: {} };
  const dem = k => { BCO.dem[k] = (BCO.dem[k] || 0) + 1; const d = S.xh && S.xh.dem; if (d) d['bco_' + k] = (d['bco_' + k] || 0) + 1; };
  const { tg, bd, luong } = NHO, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const sm = p => XH.sm(p), laQuan = p => p.tp === 'quan_lai' || p.tp === 'quan_nhan';
  const nguoiThan = T => { const o = []; for (const f of NPCS) { if (f === T || f.vo || f.chet || f.id === T.id) continue; const b = bd(f, T); if (b && NHO.than(f, T)) o.push({ f, a: b.a }); } return o.sort((x, y) => y.a - x.a); };
  const dongBon = k => NPCS.filter(p => !p.vo && !p.chet && p !== k && p.node === k.node && p.k && p.k === k.k && (bd(p, k) || { a: 0 }).a >= 40 && tg(p, 'tham', 'ta_ac', 'tan_bao') >= 0.3).slice(0, CF.dong);
  const sucNhom = k => sm(k) + dongBon(k).reduce((t, p) => t + 0.6 * sm(p), 0);
  const thaCon = (T, ly) => { if (T.bcoc && (T.giam || 0) <= T.bcoc.han) T.giam = 0; T.bcoc = null; dem('tha_' + ly); };   // chỉ gỡ giam nếu vẫn là hạn giữ của kẻ bắt (người chơi bắt đè lên thì giữ)
  BCO.thang = () => {
    // 1) con tin đang bị giữ
    for (const T of NPCS) { if (T.vo || T.chet || !T.bcoc) continue; const c = T.bcoc, K = NPCS[c.ke];
      if (!K || K.chet || (K.giam || 0) > S.ngay) { thaCon(T, 'kẻ_bắt_mất'); continue; }
      const than = nguoiThan(T);
      // giải cứu: người thân mạnh hơn nhóm bắt, cùng nút với kẻ bắt
      const luc = K.node === c.noi ? sucNhom(K) : 0.4 * sm(K);   /* kẻ bắt đi vắng: chỉ còn đồng bọn canh */
      const cuu = !c.da && than.find(o => o.f.node === c.noi && sm(o.f) >= luc * 1.1 && (o.f.bt || 0) <= 0);   /* chỉ 1 lần/vụ, cùng nút nơi giữ */
      if (cuu) { c.da = 1; const kq = NHO.gt(cuu.f, K, { loai: 'danh', node: K.node, X: cuu.f }); if (kq.thang === cuu.f) { const q = QH.cap(T, cuu.f); q.a = cl(q.a + 20, 0, 100); thaCon(T, 'giai_cuu'); if (window.SU) SU.ghi('giai_cuu', cuu.f, K, K.node, { tin: T.id }); continue; } }
      // góp tiền chuộc: chỉ trả khi ĐỦ cả (không đủ thì không ai mất tiền)
      const gop = []; let co = 0; for (const o of than) { if (co >= c.tien) break; const sanSang = Math.min(c.tien - co, Math.floor((o.f.bac || 0) * CF.goi)); if (sanSang < luong(o.f) * 0.5) continue; if (o.a < 50 + 20 * (1 - tg(o.f, 'trong_nghia', 'thuong_gia_dinh'))) continue; gop.push([o, sanSang]); co += sanSang; }
      if (co >= c.tien) { for (const [o, sv] of gop) { o.f.bac -= sv; NHO.on(T, o.f, 15, 'chuoc'); } K.bac = (K.bac || 0) + co; const q = QH.cap(T, K); q.h = cl(q.h + 40, 0, 100); q.a = Math.max(0, q.a - 30); thaCon(T, 'tra_chuoc'); dem('chuoc_xong'); if (window.SU) SU.ghi('chuoc_coc', K, T, K.node, { tien: co }); continue; }
      if (S.ngay >= c.han) {
        if (!XH.vital(T) && tg(K, 'ta_ac', 'tan_bao') >= 0.6 && tg(K, 'nhan_tu') < 0.4) { XH.chet(T, K, 'bị bắt cóc, không ai chuộc, bị giết'); dem('giet_con_tin'); }
        else { T.bt = Math.max(T.bt || 0, 3); thaCon(T, 'het_han'); const q = QH.cap(T, K); q.h = cl(q.h + 30, 0, 100); }
      } }
    // 2) kẻ muốn bắt cóc
    for (const k of NPCS) {
      if (k.vo || k.chet || !CF.nghe[k.tp] || (k.giam || 0) > S.ngay || k.bt > 0 || k.hd != null || (k.bcT != null && TH.idx() - TH.idx(k.bcT) < CF.nghiCho)) continue;
      if (tg(k, 'tham', 'ta_ac', 'tan_bao', 'am_hiem') < 0.4 || tg(k, 'trong_nghia', 'chinh_truc', 'nhan_tu') >= 0.5) continue;
      if (!((k.bac || 0) < luong(k) * CF.tui || tg(k, 'tham') >= 0.6)) continue;
      if (k.bcMuc && NPCS[k.bcMuc] && (NPCS[k.bcMuc].chet || NPCS[k.bcMuc].node !== k.node)) k.bcMuc = null;
      if (!k.bcMuc) { let best = null; const luc = sucNhom(k);
        for (const T of NPCS) { if (T === k || T.vo || T.chet || T.bcoc || T.node !== k.node || laQuan(T) || XH.vital(T) || (T.giam || 0) > S.ngay) continue; if (T.k && T.k === k.k) continue; const b = bd(k, T); if (b && b.a >= 45) continue;
          if (sm(T) > luc * 1.1) continue; const tien = Math.min(Math.floor(nguoiThan(T).reduce((t, o) => t + (o.f.bac || 0) * CF.goi, 0)), CF.tran * luong(k)); if (tien < luong(k) * 4) continue; const sc = tien / Math.max(1, sm(T)); if (!best || sc > best.sc) best = { T, tien, sc }; }
        if (!best) continue; k.bcMuc = best.T.id; k.bcTien = best.tien; dem('chon_muc'); }
      const T = NPCS[k.bcMuc]; if (!T || T.chet) { k.bcMuc = null; continue; }
      if (!k.theo || k.theo.tieu !== T.id) { k.theo = { tieu: T.id, ngay: S.ngay }; dem('theo_doi'); continue; }
      if (TH.idx() - TH.idx(k.theo.ngay) < 1) continue;   // theo dõi đủ 1 tháng
      let best = null; for (let s = 0; s < 21; s++) { const e = NHO.danhGia(k, T, s, false); if (!best || e.diem < best.diem) best = e; }
      if (best.hong) { k.bcLan = (k.bcLan || 0) + 1; dem('bi_giu_chan'); if (k.bcLan >= 3) { k.bcMuc = null; k.bcLan = 0; k.bcT = S.ngay; } continue; }
      const node = T.node, khu = NHO.khuDs(node)[best.kT] || '', nhom = dongBon(k), pick = (R, kenh, a, b) => { let z0 = 'lo', bs = -9; for (const z in R) { const x = R[z] + 0.1 * rK(kenh, a, b, z); if (x > bs) { bs = x; z0 = z; } } return z0; };
      const nghi = (ly) => { dem(ly); k.bcMuc = null; k.bcT = S.ngay; k.theo = null; };
      const hanK = (v) => { const q = QH.cap(T, k); q.h = cl(q.h + v, 0, 100); q.a = Math.max(0, q.a - 20); };
      const an = (biet) => NHO.moAn({ q: k, T, node, khu, an: false, thay: best.thay, mem: best.mem, chet: false, mo: true, biet: biet || best.thay.length > 0 });
      /* A. đích có phát hiện kẻ theo dõi? Nhu cầu (an toàn) → khả thi → chọn: đánh trước / báo quan / tránh (đổi lịch, theo dõi lại) / làm ngơ */
      let canh = false;
      if (rK('bco_pho', k.id, T.id, TH.idx()) < cl(NHO.perc(T) - NHO.steal(k) + 0.3, 0.05, 0.9)) {
        dem('bi_phat_hien'); canh = true; const suc = sucNhom(k);
        const R = { danh: 0.2 + 1.0 * tg(T, 'dung_cam', 'hieu_thang', 'tan_bao') + 0.8 * (sm(T) / Math.max(1, suc) - 1) - ((T.bt || 0) > 0 ? 0.8 : 0),
          quan: XH.coQuan(node) ? 0.2 + 0.9 * tg(T, 'chinh_truc', 'can_cu') : -9, tranh: 0.3 + 0.8 * tg(T, 'so_hai', 'nhat_gan', 'tinh_mat'), lo: 0.1 };
        const z = pick(R, 'bco_pc', T.id, k.id); dem('t_' + z);
        if (z === 'danh') { const r = NHO.gt(T, k, { loai: 'danh', node, X: T }); nghi('t_danh_truoc'); if (r.thang === T) hanK(10); continue; }
        if (z === 'quan') { nghi('t_bao_quan'); hanK(10); if (window.XH && XH.ghi) XH.ghi(`${T.ten} tố có kẻ rình rập mình, quan phủ cảnh cáo ${k.ten}.`, node); continue; }
        if (z === 'tranh') { k.theo = null; k.bcLan = (k.bcLan || 0) + 1; if (k.bcLan >= 3) { k.bcMuc = null; k.bcLan = 0; k.bcT = S.ngay; } continue; }
      }
      /* B. ra tay: người hộ thân có mặt (không đủ ngăn) giao đấu trước — đồng bọn đỡ cho kẻ bắt, không có đồng bọn thì kẻ bắt tự đỡ */
      const ho = best.mem.filter(w => w !== k && !nhom.includes(w) && (w.bt || 0) <= 0 && NHO.hoThan(w, T, k) >= 0.5).sort((a, b) => sm(b) - sm(a))[0], dB = nhom[0];
      if (ho) { const a = dB || k, r0 = NHO.gt(a, ho, { loai: 'danh', node, X: a, mai: !canh }); dem('ho_ve_giao_tranh');
        if (r0.thang !== a || r0.hoa) { nghi('bi_ho_ve_chan'); hanK(8); an(true); continue; } }
      /* C. giao tranh bắt: đích là một bên (đánh, chạy, xin, thuốc, bùa… theo NHO.gt); thắng thì bị giữ */
      const r = NHO.gt(k, T, { loai: 'bat_coc', node, X: k, mai: !canh && !(ho && !dB) });
      if (!r.batCoc) { nghi(r.thang === T ? 'bat_thua' : r.chay === T ? 'bat_con_tin_thoat' : r.hoa ? 'bat_hoa' : 'bat_truot'); hanK(25); an(true); continue; }
      T.bcoc = { ke: k.id, noi: node, tien: k.bcTien, ngay: S.ngay, han: S.ngay + SU.MO(CF.han), da: 0 }; T.giam = S.ngay + SU.MO(CF.han); k.giuCT = T.id; k.bcMuc = null; k.bcT = S.ngay; k.theo = null; dem('bat_coc');
      if (window.SU) SU.ghi('bat_coc', k, T, node, { tien: k.bcTien }); if (window.XH && XH.ghi) XH.ghi(`${T.ten} bị bắt cóc, kẻ bắt đòi ${k.bcTien} bạc chuộc.`, node);
      for (const w of best.thay) { const x = QH.cap(w, k); x.h = cl(x.h + 12, 0, 100); }
      an(false);
    } };
  const tr0 = QH.truoc; QH.truoc = function () { const t = TH.idx(), tk = S.tk || (S.tk = {}); if (CF.bat && t !== tk.bco) { tk.bco = t; BCO.thang(); } return tr0 && tr0.apply(this, arguments); };
})();
