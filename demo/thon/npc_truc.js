/* NPC thôn chọn việc rảnh theo 13 trục + áp lực gạo / bạc (the_gioi/118 §20–21, bước 2). Nạp sau song.js.
   Thay CHON.chon trong npcBuoi (thon.js) khi có file này; xoá file / tắt NPC_TRUC.bat thì về cách cũ (tag).
   Tag vẫn «mở việc»: chỉ người có tag mới kiếm chuyện / trộm / can / kể chuyện. Trục quyết định nặng nhẹ.
   Chưa có: ham muốn tiêu theo việc, vết từ biến cố, phanh sợ hãi (bước 3). Mọi số là số thử. */
(function () {
  'use strict';
  const G = window, TL = G.TL, K = G.THON_TRUC, SONG = G.SONG; if (!TL || !K || !SONG) return;
  const N = TL.nb, D = N.D, T = () => N.T;
  const NT = G.NPC_TRUC = { bat: true };
  const CF = NT.CF = { thue: 4, thue_toi_da: 3, nen: { theo: 1.2, o_nha: 0.7, la_ca: 0.4, don_chuyen: 0.5, che_cho: 0.9, uc_hiep: -0.2, tay_may: 0.2 },
    mu: 2, san: 0.02, tung_theo: 0.4 };
  // việc mới: nơi làm được (thon.js, ui.js đọc D.npc.hanh[h].ten / .noi)
  Object.assign(D.npc.hanh, {
    mua_gao: { ten: 'đi chợ mua gạo', noi: ['cho'] }, lam_thue: { ten: 'đi kiếm việc làm thuê', noi: ['cho', 'cong'] },
    xin_gao: { ten: 'đi xin đỡ gạo', noi: ['cho'] }, luyen_vo: { ten: 'đang luyện võ', noi: ['vo'] } });
  const VO = D.song.vo, GIAU = id => D.song.nha[id][2] >= 11;
  const ghi = (id, s) => { const t = T(), l = t.dn[id] || (t.dn[id] = []); const x = `N${t.ngay}: ${s}`; if (l.includes(x)) return; l.unshift(x); if (l.length > 4) l.pop(); };

  // mức túng 0..1 từ gạo, bạc, đói (nk có sẵn từ song.js)
  NT.tung = id => { const x = T().nk[id]; if (!x) return 0; const gia = N.giaGao(); return x.doi > 0 || (x.gao === 0 && x.bac < gia) ? 1 : x.gao <= 1 && x.bac < 2 * gia ? 0.5 : 0; };
  // điểm từng việc cho một người; null = không được chọn
  NT.diem = id => {
    const b = K.nguoi[id], u = k => (b[k] || 0) / 100, x = T().nk[id], tung = NT.tung(id), gia = N.giaGao(), nen = CF.nen, p = Math.max;
    const o = {};
    if (T().thue_d !== T().ngay) { T().thue_d = T().ngay; T().thue_ngay = 0; }
    o.theo = nen.theo + 0.9 * u('cham') + CF.tung_theo * tung;
    o.o_nha = nen.o_nha - 0.5 * u('quan') - 0.4 * u('cham') - 0.3 * u('ky') - 0.5 * tung;
    o.la_ca = nen.la_ca + 0.9 * u('quan') - 0.4 * u('cham') - 0.6 * tung;
    if (N.coTag(id, 'nhieu_chuyen')) o.don_chuyen = nen.don_chuyen + 0.9 * u('ky') + 0.6 * u('quan') - 0.3 * tung;
    if (N.coTag(id, 'che_cho')) o.che_cho = nen.che_cho + 0.8 * u('tu') + 0.7 * u('nghia') + 0.5 * u('dam');
    if (N.coTag(id, 'uc_hiep')) o.uc_hiep = nen.uc_hiep - 0.8 * u('tu') + 0.6 * u('thang') - 0.6 * u('chinh') + 0.6 * tung * p(0, -u('chinh') - u('hao'));
    if (N.coTag(id, 'tay_may')) o.tay_may = nen.tay_may - 0.7 * u('chinh') - 0.6 * u('hao') - 0.3 * u('dam') + 1.0 * tung * p(0, -u('hao'));
    if (x) {
      const muon = GIAU(id) ? 5 : 2;   // sau bữa sáng người túng còn 1, người giàu còn 4: chỉ ra chợ khi đã vơi hơn thế
      if (id !== 'lao_ban_gao' && x.gao < muon - 1 && x.bac >= gia && T().kho > 0) o.mua_gao = (x.gao === 0 ? 1.8 : 1.0) + 0.3 * u('cham');
      if (tung > 0 && !GIAU(id) && (T().thue_ngay || 0) < CF.thue_toi_da) o.lam_thue = 1.5 * tung + 0.6 * u('cham') - 0.4 * u('thang');
      if (x.gao === 0 && x.bac < gia) o.xin_gao = 1.2 + 0.4 * u('quan') - 0.4 * u('thang');
    }
    if (VO.includes(id)) o.luyen_vo = 0.4 + 0.8 * u('thang') + 0.5 * u('dao') + 0.5 * u('cham') - 0.8 * tung;
    return o;
  };
  // roulette theo điểm^mu; r() là số ngẫu nhiên theo hạt ván
  NT.chon = (id, r) => {
    const d = NT.diem(id), ks = Object.keys(d), w = ks.map(k => Math.pow(Math.max(CF.san, d[k]), CF.mu)), tong = w.reduce((a, c) => a + c, 0);
    let v = r() * tong; for (let i = 0; i < ks.length; i++) { v -= w[i]; if (v <= 0) return ks[i]; }
    return ks[ks.length - 1];
  };
  // hệ quả của việc mới (việc cũ do thon.js xử lý như trước)
  NT.lam = (id, h) => {
    const t = T(), x = t.nk[id]; if (!x) return;
    if (h === 'mua_gao') { const gia = N.giaGao(); if (x.bac >= gia && t.kho > 0) { x.gao++; x.bac -= gia; t.kho--; ghi(id, 'ra chợ mua thêm gạo'); } }
    else if (h === 'lam_thue') { t.thue_ngay = (t.thue_ngay || 0) + 1; x.bac += CF.thue; ghi(id, 'đi làm thuê kiếm thêm ít bạc'); }
    else if (h === 'xin_gao') {
      const cho = Object.keys(D.song.nha).filter(j => j !== id && !N.vang(j) && t.nk[j] && t.nk[j].gao >= 3 && N.qh(id, j) >= 15).sort((a, c) => N.qh(id, c) - N.qh(id, a))[0];
      if (cho) { t.nk[cho].gao--; x.gao++; x.doi = 0; N.doiQH(id, cho, 3); ghi(cho, `cho ${N.ten(id)} xin đỡ gạo`); ghi(id, `được ${N.ten(cho)} cho gạo`); } else ghi(id, 'đi xin gạo mà không ai cho');
    } else if (h === 'luyen_vo') ghi(id, 'ra sân luyện võ');
  };
})();
