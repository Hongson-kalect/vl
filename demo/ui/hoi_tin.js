/* Thông tin người đứng quầy trả lời: ai đứng ở loại địa điểm nào, mỗi người biết những gì, và hàm tính câu trả lời theo vùng, theo tình hình quanh nút.
   Chỉ ĐỌC dữ liệu đang chạy, không đổi thế giới. Câu chữ ở the_gioi/du_lieu/loi/vi/hoi_tham.json. Khung hiển thị ở hoi_tham.js. */
(function () {
  'use strict';
  if (!window.LOI) return;
  const t = (k, b) => LOI.t('ht.' + k, b);
  const tenNac = n => (window.CG ? CG.nhan(n) : 'nấc ' + n);
  const noi = id => (NODE[id] || {}).ten || id;
  const ke = () => Object.keys(ADJ[S.node] || {}).sort((a, b) => ADJ[S.node][a] - ADJ[S.node][b]);
  const quanh = () => [S.node, ...ke()];
  const ds = (mang, rong, cau) => (mang.length ? t(cau, { ds: mang.join('; ') }) : t(rong));

  // ---------- dải nấc của vùng ----------
  const daiVung = () => {
    const d = window.DN && DN.cua(S.node); if (d) return d;
    const x = window.TUH && TUH.CF.dai.find(y => S.nac >= y.tu && S.nac <= y.toi); return x ? [x.tu, x.toi] : [S.nac, S.nac];
  };
  // đại cảnh giới đem ra trả lời: của người hỏi nếu vùng có dải đó, không thì dải thấp nhất của vùng
  const chang = () => {
    if (!window.TUH) return null; const [a, b] = daiVung(), D = TUH.CF.dai;
    const cua = n => D.find(y => n >= y.tu && n <= y.toi);
    return (S.nac >= a && S.nac <= b && cua(S.nac)) || cua(Math.max(2, a)) || cua(S.nac) || D[0];
  };
  const thanhCua = c => Object.keys((TUH.CF.chang.find(x => c.toi <= x[0]) || TUH.CF.chang[TUH.CF.chang.length - 1])[1]);

  // ---------- sản vật quanh nút: id nguyên liệu -> nơi gần nhất ----------
  const sanVat = () => {
    const r = new Map(); if (!window.TN) return r;
    quanh().forEach(n => TN.diem.forEach(d => { if (d.n === n) (d.nl || []).forEach(([id]) => { if (!r.has(id)) r.set(id, n); }); }));
    return r;
  };
  const nl = id => (TN.nl || {})[id] || {};
  const sanTheo = (nhom, cau, rong) => () => {
    const r = [...sanVat()].filter(([id]) => nhom.includes(nl(id).g)).slice(0, 7).map(([id, n]) => nl(id).t + ' (' + noi(n) + ')');
    return r.length ? t(cau, { ds: r.join(', ') }) : t(rong);
  };

  // ---------- tình hình một nút: loạn lạc, phiên chợ, lễ hội… ----------
  const tinh = n => { try { return (window.THI && THI.tom(n)) || ''; } catch (e) { return ''; } };

  // ---------- câu về vùng (v:) ----------
  const VUNG = {
    suc: () => { const [a, b] = daiVung(); return t('a.suc', { thap: tenNac(a), cao: tenNac(b) }); },
    luyen: () => {
      const c = chang(); if (!c) return t('khong_ro');
      const cach = window.CTU && CTU.DS ? CTU.DS.filter(x => x.nac[0] <= c.toi && x.nac[1] >= c.tu).map(x => LOI.t(x.ten).toLowerCase()) : [];
      return t('a.luyen', { chang: c.ten, thanh: thanhCua(c).join(', '), cach: cach.length ? t('a.luyen_cach', { ds: cach.join(', ') }) : t('a.luyen_so') });
    },
    nguyen: () => {
      const c = chang(); if (!c) return t('khong_ro');
      const vat = thanhCua(c).map(th => { const v = (TUH.CF.vat[th] || [])[0]; if (!v) return ''; const ten = Array.isArray(v) ? v[0] : v; return t('a.nguyen_mot', { thanh: th, ten, noi: TUH.nguon(ten) }); }).filter(Boolean);
      const gan = [...sanVat()].slice(0, 6).map(([id, n]) => nl(id).t + ' (' + noi(n) + ')');
      return (vat.length ? t('a.nguyen', { vat: vat.join('; ') }) + ' ' : '') + (gan.length ? t('a.nguyen_gan', { ds: gan.join(', ') }) : t('a.nguyen_trong'));
    },
    can: () => {
      const c = chang(), V = window.DATA_HE && DATA_HE.vat_tu_hanh; if (!c || !V || !window.TN) return t('khong_ro');
      const x = V.can_cot.find(y => y.dai === TUH.CF.dai.indexOf(c) + 1); if (!x) return t('khong_ro');
      const co = sanVat(), gan = x.nl.filter(id => co.has(id)).map(id => t('a.can_noi', { ten: nl(id).t, noi: noi(co.get(id)) }));
      return t('a.can', { chang: c.ten, dan: x.ten, nl: x.nl.map(id => nl(id).t || id).join(', '), phu: x.phu.join(', ') }) + ' ' + (gan.length ? t('a.can_gan', { ds: gan.join(', ') }) : t('a.can_xa'));
    },
    ket: () => {
      const c = chang(); let r = t('a.ket');
      if (c && S.nac >= c.tu && S.nac <= c.toi) r += ' ' + t('a.ket_ban', { ds: thanhCua(c).map(th => t('a.ket_mot', { thanh: th, pt: Math.round(TUH.binhCanh(th)) })).join(', ') });
      return r;
    },
    thu: () => {
      if (!window.DSAN) return t('khong_ro');
      const Y = DSAN.dan(), gan = quanh();
      return ds(Object.keys(Y).map(k => k.split('|')).filter(([n, l]) => gan.includes(n) && Y[n + '|' + l][0] > 0)
        .sort((a, b) => gan.indexOf(a[0]) - gan.indexOf(b[0])).slice(0, 5).map(([n, l]) => t('a.thu_mot', { loai: l, noi: noi(n), nac: tenNac(DSAN.nacYt(n, l)) })), 'a.thu_trong', 'a.thu');
    },
    the_luc: () => {
      const n = NODE[S.node], co = (n.the_luc || []).map(k => FACT(k)), chu = (n.chu_nut || []).join(', ') || t('khong_ai');
      return co.length ? t('a.the_luc', { chu, ds: co.join(', ') }) : t('a.the_luc_trong');
    },
    tinh_hinh: () => {
      const day = tinh(S.node), ben = ke().map(n => [n, tinh(n)]).filter(x => x[1]).slice(0, 3).map(([n, v]) => noi(n) + ' đang ' + v);
      return (day ? t('a.tinh_day', { tin: day }) : t('a.tinh_yen')) + ' ' + ds(ben, 'a.tinh_ben_yen', 'a.tinh_ben');
    },
    duong: () => ds(ke().slice(0, 5).map(n => t('a.duong_mot', { noi: noi(n), km: ADJ[S.node][n] }) + (tinh(n) ? ' (' + tinh(n) + ')' : '')), 'a.duong_trong', 'a.duong'),
    cho: () => {
      if (!window.THI) return t('khong_ro');
      const phien = quanh().filter(n => { try { return THI.phien(n); } catch (e) { return false; } }).map(noi), hoi = quanh().filter(n => { try { return THI.hoi(n); } catch (e) { return false; } }).map(noi);
      return (phien.length ? t('a.cho_phien', { ds: phien.join(', ') }) : t('a.cho_khong')) + ' ' + (hoi.length ? t('a.cho_hoi', { ds: hoi.join(', ') }) : t('a.hoi_khong'));
    },
    // hàng đang bày ở các nơi trong nút, đọc đúng từ nút «Mua …» (tên, giá, còn mấy)
    gia: () => {
      const r = new Map();
      ddKhu().dia_diem.filter(ddLo).forEach(d => { let v = []; try { v = UI.canh.viec(d) || []; } catch (e) { } v.forEach(m => { const x = /^Mua (.+?) · (\d+) bạc\/cái \(còn (\d+)\)/.exec(m.label); if (x) r.set(x[1], t('a.gia_mot', { ten: x[1], gia: x[2], so: x[3] })); }); });
      return ds([...r.values()].slice(0, 6), 'a.gia_trong', 'a.gia');
    },
    khoang: sanTheo(['khoang'], 'a.khoang', 'a.khoang_trong'),
    thao: sanTheo(['duoc_lieu', 'phu_lieu'], 'a.thao', 'a.thao_trong'),
    san_thu: sanTheo(['yeu_thu'], 'a.san_thu', 'a.san_thu_trong'),
    cao_thu: () => {
      const r = NPCS.filter(p => !p.vo && !p.chet && p.nac && quanh().includes(p.node)).sort((a, b) => b.nac - a.nac).slice(0, 3);
      return ds(r.map(p => t('a.cao_thu_mot', { ten: p.ten, noi: noi(p.node), nac: tenNac(p.nac) })), 'a.cao_thu_trong', 'a.cao_thu');
    },
    bi_canh: () => {
      const r = (window.BC && BC.ds ? BC.ds() : []).filter(b => quanh().includes(b.node) && ['dau_hieu', 'xuat_hien', 'mo_cua'].includes(BC.pha(b)));
      return ds(r.map(b => t('a.bi_canh_' + (BC.pha(b) === 'mo_cua' ? 'mo' : 'sap'), { ten: b.ten, noi: noi(b.node) })), 'a.bi_canh_trong', 'a.bi_canh');
    },
    viec: () => {
      const r = [];
      ddKhu().dia_diem.filter(ddLo).forEach(d => { let v = []; try { v = UI.canh.viec(d) || []; } catch (e) { } v.forEach(m => { if (/^Làm thuê/.test(m.label)) r.push(m.label.replace(/^Làm thuê: /, '').replace(/ \(.*$/, '') + ' ở ' + d.ten); }); });
      return ds([...new Set(r)].slice(0, 5), 'a.viec_trong', 'a.viec');
    },
    phong: () => (window.THI && THI.giaPhong ? t('a.phong', { bac: THI.giaPhong() }) : t('khong_ro'))
  };

  // ---------- câu giải thích cơ chế (c:) — giống nhau mọi vùng ----------
  const CHUNG_BIEN = { bac: () => (window.TUH ? { ds: TUH.CF.dai.map(d => d.ten).join(', ') } : undefined) };

  // ---------- ai đứng ở đâu, biết gì ----------
  const CO_BAN = ['can', 'ket', 'bac', 'manh'];   // ai cũng trả lời được
  const AI = {   // [câu chung riêng, câu về vùng]
    tieu_nhi: [['suc', 'bac_kiem', 'thuong'], ['tinh_hinh', 'viec', 'phong', 'cao_thu', 'bi_canh', 'the_luc', 'suc']],
    chu_sap: [['bac_kiem', 'mau'], ['gia', 'thao', 'khoang', 'cho', 'duong', 'tinh_hinh']],
    thay_thuoc: [['thuong', 'dan', 'suc'], ['can', 'thao', 'nguyen', 'ket']],
    tho_ren: [['pb', 'mau', 'thu'], ['khoang', 'san_thu', 'thu', 'gia']],
    linh_gac: [['cua', 'thu'], ['the_luc', 'tinh_hinh', 'duong', 'thu', 'suc']],
    thu_lai: [['cua', 'phai', 'bac_kiem'], ['the_luc', 'tinh_hinh', 'viec', 'cho']],
    chap_su: [['phai', 'cp', 'cua'], ['the_luc', 'viec', 'cao_thu', 'suc']],
    giao_dau: [['cp', 'thuong', 'thu'], ['suc', 'luyen', 'ket', 'cao_thu', 'thu']],
    thu_cac: [['cp', 'mau'], ['luyen', 'nguyen', 'cao_thu']],
    chuong_quy: [['mau', 'pb', 'dan'], ['gia', 'bi_canh', 'can']],
    ong_tu: [['suc', 'thu', 'thuong'], ['bi_canh', 'tinh_hinh', 'the_luc']],
    dau_moi: [['bac_kiem', 'mau'], ['cao_thu', 'bi_canh', 'gia', 'tinh_hinh']],
    de_tu_gac: [['phai', 'cua'], ['the_luc', 'suc', 'cao_thu']],
    giu_tran: [['cua', 'thu'], ['duong', 'tinh_hinh', 'bi_canh']],
    cang_vu: [['bac_kiem', 'thu'], ['duong', 'tinh_hinh', 'cho']],
    quan_kho: [['mau', 'dan'], ['gia', 'khoang', 'thao', 'thu']]
  };
  // loại địa điểm -> người đứng đón; xét theo thứ tự, mục hẹp đứng trước. Nơi đã có người thật đứng đầu (trưởng thôn, quán chủ võ quán) thì không có.
  const O = [
    [/^quan_tro/, 'tieu_nhi'], [/cho_den|hac_thi/, 'dau_moi'], [/^phuong_thi|^cho_|hoi_cho/, 'chu_sap'],
    [/^y_quan|^y_duong|duoc_duong|duoc_vuong|duoc_vien/, 'thay_thuoc'], [/tiem_ren|^xuong|lo_ren|lo_duc/, 'tho_ren'],
    [/cong_phap|tang_kinh/, 'thu_cac'], [/tran_bao/, 'chuong_quy'], [/cong_gia_toc|son_mon/, 'de_tu_gac'], [/^cong$/, 'linh_gac'],
    [/nha_mon|noi_cac/, 'thu_lai'], [/nhiem_vu_duong/, 'chap_su'], [/vo_duong|dien_vo|bai_tap|bai_dat|dau_truong/, 'giao_dau'],
    [/^mieu/, 'ong_tu'], [/tran_truyen_tong/, 'giu_tran'], [/ben_tau/, 'cang_vu'], [/^kho_|^kho$|^mo$/, 'quan_kho']
  ];
  // văn phòng thế lực (vp:…) xét theo mã và tên
  const vanPhong = d => (/y quán|dược|đan/i.test(d.ten) ? 'thay_thuoc' : /rèn|lò đúc/i.test(d.ten) ? 'tho_ren' : /vp:C0/.test(d.id) ? 'thu_lai' : 'chap_su');
  const aiO = d => (/^vp:/.test(d.id) ? vanPhong(d) : (O.find(a => a[0].test(d.id.replace(/^dt:/, ''))) || [])[1]);

  window.HOITIN = {
    AI, CO_BAN, VUNG, ai: aiO,
    // danh sách câu của một người: chung ở trên, vùng ở dưới
    ds(ai) {
      const [rieng, vung] = AI[ai] || [[], []], chung = [...new Set([...CO_BAN, ...rieng])];
      return chung.map(id => ['c:' + id, t('c.' + id)]).concat(vung.map(id => ['v:' + id, t('q.' + id, id === 'luyen' ? { chang: (chang() || {}).ten || '' } : undefined)]));
    },
    hoi(k) {
      const [nhom, id] = k.split(':');
      try {
        if (nhom === 'v') return { q: t('q.' + id, id === 'luyen' ? { chang: (chang() || {}).ten || '' } : undefined), a: VUNG[id]() };
        return { q: t('c.' + id), a: t('c.' + id + '_a', CHUNG_BIEN[id] && CHUNG_BIEN[id]()) };
      } catch (e) { console.error('hoi_tin', k, e); return { q: '', a: t('khong_ro') }; }
    }
  };
})();
