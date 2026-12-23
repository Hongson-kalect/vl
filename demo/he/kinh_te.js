/* G10.1 Kinh tế giá cố định (the_gioi/36 §2.1, §2.1b, §2.2, §4.1; bảng the_gioi/du_lieu/gia_tam.json = DATA_HE.gia). Chốt người dùng 2026-11-27:
   - Giá = BASE[dải] × hệ số loại × hệ số màu (gia_tam) × THANG. THANG giữ thang tiền demo (công 40 bạc/ngày ở dải 1): 1/30 — khớp giá công pháp
     đang có (0,05 = 1,5 / 30). Tỉ lệ giữa các món theo đúng bảng. Không dao động theo ngày, không đắt hơn khi bị chú ý (Q1).
   - Thu mua: mọi điểm bán mua mọi thứ có giá, trong tầm khu (dải món ≤ dải tối đa của khu); 50% giá; ngoài chuyên môn của cơ sở ×0,9;
     đồ yêu thú không giảm. Phường thị / chợ (gộp quán) coi như đủ chuyên môn.
   - Điều kiện mua (36 §2.2): thù với thế lực quản lý khu ≤ thuMax; cảnh giới THỂ HIỆN của người mua ≥ mức tối thiểu của khu (tạm theo tầng nút).
   - Tiền theo bên (36 §4.1): cơ sở của tông môn / thế lực lớn (địa điểm ghi thế lực, tầng C0–C3, không phải quan phủ) bán cho người trong môn
     bằng điểm cống hiến (S.ch), người ngoài không mua được; nơi khác dùng bạc. 1 cống hiến ≈ lương 1 ngày làm việc / 3 (làm việc: +3 cống hiến).
   Số tạm ở KTE.CF. */
(function () {
  if (typeof S === 'undefined') return;
  const G = (window.DATA_HE && DATA_HE.gia) || {};
  const CF = {
    thang: 1 / 30, thuMua: (G.thu_mua != null ? G.thu_mua : 0.5), ngoai: 0.9, thuMax: 10,
    nlLoai: { duoc_lieu: 'nguyen_lieu_pho_thong', khoang: 'nguyen_lieu_pho_thong', phu_lieu: 'nguyen_lieu_pho_thong', yeu_thu: 'nguyen_lieu_it_gap', tai_dia_bao: 'nguyen_lieu_hiem' },
    chuyen: [ // cơ sở → nhóm hàng chuyên môn (nhóm: duoc_lieu, khoang, yeu_thu, tai_dia_bao, phu_lieu, dan)
      [/(duoc_cac|duoc_vien|duoc_vuong|duoc_duong|dan_duoc|y_quan|y_duong)/, ['duoc_lieu', 'dan', 'phu_lieu']],
      [/(tiem_ren|lo_duc|lo_ren|kho_khoang|xuong_che_tac)/, ['khoang', 'phu_lieu']],
      [/(tran_bao|hac_thi|kho_chien_loi|kho_van_bao)/, ['yeu_thu', 'tai_dia_bao', 'dan']],
      [/(phuong_thi|^cho_|^kho$|tien_trang|hub)/, '*']
    ],
    minNac: { T4: 1, VY: 1, T3: 3, T2: 5, T1: 8, KDB: 12 },   // tạm: cảnh giới tối thiểu để mua ở khu
    tranNac: { T4: 5, T3: 8, T2: 11, T1: 15, KDB: 19, VY: 5 }, // như KN TRAN_TANG: nấc tối đa hàng của khu
    chTang: ['C0', 'C1', 'C2', 'C3'], chKhong: ['quan_phu'], chNgay: 3
  };
  const KTE = window.KTE = { CF };
  const BASE = G.BASE || DATA.gia_base, HS = G.HE_SO || {}, MAU = G.MAU || {};
  KTE.gia = (loai, d, mau) => Math.max(1, Math.round((BASE[d] || BASE[1]) * (HS[loai] != null ? HS[loai] : 1) * (MAU[mau || 'trang'] || 1) * CF.thang));

  // món trong túi → { nhom, d, loai }
  let TRA = null;
  const traNL = () => { if (TRA) return TRA; TRA = {}; for (const k in DATA.nguyen_lieu) { const [nhom, d] = k.split('|'); DATA.nguyen_lieu[k].forEach(ten => { TRA[ten] = { nhom, d: +d, loai: CF.nlLoai[nhom] || 'nguyen_lieu_pho_thong' }; }); } TRA['Thuốc cầm máu'] = { nhom: 'dan', d: 1, loai: 'dan_hoi_hp' }; return TRA; };
  KTE.vat = ten => traNL()[ten] || null;
  KTE.giaVat = ten => { const v = KTE.vat(ten); return v ? Math.round(KTE.gia(v.loai, v.d) * KTE.hsNl(v.nhom, v.d)) : 0; };
  KTE.hsNl = () => 1;   // hệ số theo nhóm nguyên liệu và dải: gia_chuan.js đặt để người chơi và NPC cùng một bảng giá

  // địa điểm hiện tại
  KTE.dd = () => { if (!S.dd || S.dd === 'hub') return { id: 'hub', ten: 'Phố chính' }; try { return (ddKhu().dia_diem || []).find(x => x.id === S.dd) || { id: S.dd }; } catch (e) { return { id: S.dd }; } };
  const tier = () => (NODE[S.node] || {}).tier || 'T4';
  const chuyenMon = (d, nhom) => { for (const [re, ds] of CF.chuyen) if (re.test(d.id)) return ds === '*' || ds.includes(nhom); return true; };
  KTE.thuMua = (ten, d) => {
    const v = KTE.vat(ten); if (!v) return 0; d = d || KTE.dd();
    if (v.d > dai(CF.tranNac[tier()] || 5)) return 0;   // ngoài tầm khu
    const ngoai = v.nhom !== 'yeu_thu' && !chuyenMon(d, v.nhom);
    return Math.max(1, Math.round(KTE.giaVat(ten) * CF.thuMua * (ngoai ? CF.ngoai : 1)));
  };

  // điều kiện mua + tiền theo bên
  const quanLy = d => (d && d.the_luc) || ((NODE[S.node] || {}).the_luc || [])[0] || null;
  KTE.chan = d => {
    d = d || KTE.dd(); const k = quanLy(d), q = k && S.qh[k];
    if (q && q.th > CF.thuMax) return `thù hận với ${typeof FACT === 'function' ? FACT(k) : k} quá cao (${q.th} > ${CF.thuMax})`;
    const nac = window.CY ? CY.loNac() : S.nac, mn = CF.minNac[tier()] || 1;
    if (nac < mn) return `nơi này chỉ bán cho người từ ${window.CG ? CG.nhan(mn) : 'nấc ' + mn} trở lên`;
    return '';
  };
  KTE.ddCH = d => { const k = d && d.the_luc, t = k && DATA.thu_the_luc[k]; return t && CF.chTang.includes(t.tang) && !CF.chKhong.includes(t.linh_vuc) ? k : null; };
  KTE.chQuy = () => Math.max(1, DATA.gia_base[dai(S.nac)] * 0.04 / CF.chNgay);   // bạc ↔ cống hiến
  KTE.nhanGia = (bac, d) => { const k = KTE.ddCH(d || KTE.dd()); return k ? `${Math.ceil(bac / KTE.chQuy())} cống hiến` : `${bac} bạc`; };
  // trả tiền: trả về '' nếu xong, hoặc lý do không mua được
  KTE.tra = (bac, d) => {
    d = d || KTE.dd(); const ch = KTE.chan(d); if (ch) return ch;
    const k = KTE.ddCH(d);
    if (k) { if (!S.thanh_vien[k]) return `cơ sở của ${FACT(k)} chỉ đổi cho người trong môn (bằng cống hiến)`; const c = Math.ceil(bac / KTE.chQuy()); if ((S.ch[k] || 0) < c) return `cần ${c} cống hiến, bạn có ${S.ch[k] || 0}`; S.ch[k] -= c; return ''; }
    if (S.bac < bac) return `giá ${bac} bạc, bạn có ${S.bac}`; S.bac -= bac; return '';
  };
})();
