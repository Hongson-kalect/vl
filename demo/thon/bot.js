/* Bot chặng thôn: 'bua' chọn bừa · 'khon' sinh hoạt hợp lý, không mô phỏng · 'mp' như khôn và mô phỏng mỗi khi đủ bạc.
   Chạy trong trang (?bot=1&van=40&kieu=mp) hoặc node (tools/he/x17_do_thon.js). */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  function van(hat, kieu, dem) {
    const TL = G.TL, D = TL.D; let a = hat * 2654435761 >>> 0;
    const R = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }, boc = ds => ds[Math.floor(R() * ds.length)];
    TL.CF.doan_tran = 14;   // đánh giá trước trận thô hơn cho bot chạy nhanh
    TL.moiVan(hat);
    const khon = kieu !== 'bua', chuoiKieu = /^chuoi/.test(kieu);
    const MUON = ['duong_tat', 'ruou_me', 'kho_chay', 'nhi_quay', 'ke_vo', 'lytruong_theo'];
    // xử lý chuyện đang chờ / một sự kiện đang mở; false nếu không chọn được gì
    function chon(id, thuc) {
      const T = TL.T;
      if (id === 'dem') { const c = TL.canhDem().chon; TL.chonDem(khon ? (c.find(x => x.nguoi && !x.nguoi.length) || boc(c)).vi : boc(c).vi); return true; }
      if (id === 'khach') { const c = G.SONG.canhKhach(), m = c.chon.filter(x => x.mo), x = khon ? m[0] : boc(m); if (thuc) { const k = c.loai + ':' + x.k; dem.khach[k] = (dem.khach[k] || 0) + 1; } if (!G.SONG.chonKhach(x.k)) { dem.loi.push('khách: không chọn được ' + x.k); T.khach = null; T.cho = null; } return true; }
      if (id === 'gay') {
        const cg = TL.canhGay(), c = cg.chon.filter(x => x.mo), lay = k => c.find(x => x.k === k), tot = x => x && !/yếu thế|không có cửa|thua là chết/.test(x.ghi), g = T.xm.cur;
        const v = !khon ? boc(c) : (g.vn < 2 && lay('ne')) || lay('giai') || (tot(lay('danh')) && lay('danh')) || lay('bao') || (T.bac >= 50 && lay('hoa')) || lay('bien') || lay('phat') || lay('nop') || lay('chiu') || lay('chay') || c[0];
        if (thuc) { const k = g.kieu + ':' + v.k; dem.gay[k] = (dem.gay[k] || 0) + 1; }
        if (!TL.chonGay(v.k)) { dem.loi.push('gây sự: không chọn được ' + v.k); T.xm.cur = null; T.cho = null; }
        return true;
      }
      if (id === 'cong') {
        const c = TL.canhCong().chon.filter(x => x.mo), tot = x => x && !/yếu thế|không có cửa|chưa đủ/.test(x.ghi);
        const v = khon ? [c.find(x => x.vi === 'ha'), c.find(x => x.vi === 'giu')].find(tot) || c.find(x => x.vi === 'chay') || c.find(x => x.vi === 'nop') : boc(c);
        if (thuc) { dem.diem.push(TL.lucThon().diem); dem.cong[v.vi] = (dem.cong[v.vi] || 0) + 1; }
        TL.chonCong(v.vi); return true;
      }
      const c = TL.canhSK(id), mo = c.chon.filter(x => x.mo);
      if (!mo.length) { if (T.cho === id) { dem.loi.push(`${id}: không lựa chọn nào mở`); T.sk[id] = 'khong'; T.cho = null; return true; } return false; }
      let x;
      if (khon) {
        const biet = mo.find(x => /Đã biết trước/.test(x.ten)), tot = mo.filter(x => !/yếu thế|không có cửa|thua là chết/.test(x.tran));
        const chuoi = mo.find(x => D.sk[id].chon[x.i].hq.tp) || (chuoiKieu && (id === 'C4' ? null : id === 'H14' || id === 'N11' || id === 'N13' ? mo[0] : id === 'H12' ? mo[0] : null));
        const muon = chuoiKieu && tot.find(x => (D.sk[id].chon[x.i].co || []).some(f => MUON.includes(f)));
        x = chuoi || muon || biet || (/^Z_thu/.test(id) && tot.find(x => /chắc tay|nhỉnh/.test(x.tran))) || boc(tot.length ? tot : mo);
      } else x = boc(mo);
      const tr = D.sk[id].chon[x.i].hq.tran, r = TL.chonSK(id, x.i);
      if (!r) { dem.loi.push(`${id}: chọn ${x.i} không được`); T.sk[id] = 'khong'; T.cho = null; return true; }
      if (tr && thuc && r.tran) { const k = id + ' ' + tr.ten; dem.tran[k] = dem.tran[k] || [0, 0]; dem.tran[k][0] += r.tran.win ? 1 : 0; dem.tran[k][1]++; }
      return true;
    }
    function moPhong() {
      if (!TL.moMP(chuoiKieu ? boc(['hoc_vo', 'tu_luyen']) : TL.T.biet.cong ? 'hoc_vo' : boc(['hoc_vo', 'tu_luyen', 'nghe_ngong']))) return;
      dem.mp++;
      for (let i = 0; i < 150; i++) {
        const r = TL.chayMP(); if (r.loai === 'het') break;
        if (r.id === 'trai') { const c = TL.canhTrai(); if (c && c.ok && !/yếu thế|không có cửa/.test(c.tran)) TL.danhTrai(); else TL.boQua('trai'); continue; }
        if (!chon(r.id, false) || r.tuy) TL.boQua(r.id);
      }
      if (TL.T.chet) dem.mp_chet++;
      const k = TL.ketMP(), t = k.thuong.find(x => x.k === 'nac') || k.thuong.find(x => x.k.startsWith('kn:')) || k.thuong.find(x => x.k !== 'khong');
      if (!TL.nhanMP(t && t.k)) dem.loi.push('nhận thưởng hỏng');
    }
    // bot chuyên đi chuỗi tâm pháp → nấc 5 → đánh trại
    function diChuoi() {
      const T = TL.T, F = TL.F(T.nac), lam = (n, v) => !!TL.lamViec(n, v);
      ['ba_lang', 'ta_tap_hoa', 'chuot', 'vo_quan_chu', 'lao_phuong', 'ho_tam'].forEach(i => { if (TL.oDau(i) && !T.da_noi[i]) TL.noiChuyen(i); });
      if (T.vat.thit > (T.nac === 2 ? 1 : 0)) lam('cho', 'ban_thit');
      if (T.gao < 3) lam('cho', 'mua_gao');
      const dp = TL.dotPhaCan(); if (dp && dp.ok && T.hp > 0.5) { TL.dotPha(); return; }
      // đói là chết: hết đường mua gạo thì đi làm lấy công trước cả dưỡng thương
      if (T.gao < 2 && T.bac < 2 * TL.giaGao() && [['trieu', 'lam_thue'], ['mo', 'dao_quang'], ['ren', 'quai_bua'], ['cho', 'khuan_vac'], ['lytruong', 'chep_so'], ['thuoc', 'gia_thuoc']].some(([n, v]) => lam(n, v))) return;
      if (T.hp < 0.6) { if (T.bac > 20 && lam('thuoc', 'chua')) return; if (lam('nha', 'nghi')) return; }
      if (T.nac < 4 && !T.vat.cao && !(T.nac === 2 && T.vat.thit) && T.bac >= TL.CF.gia_cao + 8) lam('thuoc', 'mua_cao');
      if (!T.kns.length && lam('ren', 'hoc_thuong')) return;
      if (T.tp && lam('lytruong', 'ho_phap')) return;
      // chấm từng việc: bù đúng chỗ còn thiếu để đột phá / mở cửa hầm, thiếu bạc hay gạo thì thêm điểm công
      const can = {}; ['STR', 'VIT', 'END'].forEach(s => can[s] = Math.max(0.05, 0.96 * F - T.cs[s]));
      if (!T.tp && !T.sk.C4) { can.AGI = Math.max(0, 0.97 * F - T.cs.AGI); can.PER = Math.max(0, 0.92 * F - T.cs.PER); }
      const thieuBac = T.bac < (T.nac < 4 && !T.vat.cao ? TL.CF.gia_cao + 8 : 25) || T.gao < 2;
      const diem = ([n, v]) => Object.entries(v.cs || {}).reduce((a, [s, x]) => a + x * Math.min(1.5, can[s] || 0), 0) * Math.pow(TL.CF.lap, T.lap[v.id] || 0) + (v.bac || 0) / (thieuBac ? 8 : 60) + (T.gao < 2 && v.bac ? 5 : 0);
      const ds = []; Object.keys(TL.D.viec).forEach(n => TL.dsViec(n).forEach(v => { if (!v.khong_gio && !v.hp && !v.tran && !TL.khongLam(n, v) && !(TL.D.noi[n].loai === 'ngoai' && (T.hp < 0.8 || T.ngay > 19))) ds.push([n, v]); }));
      ds.sort((a, b) => diem(b) - diem(a));
      if (T.nac === 2 && !T.vat.thit && !T.vat.cao && T.hp > 0.7 && T.ngay < 9 && lam('rung', 'san')) return;
      if (ds.length && lam(ds[0][0], ds[0][1].id)) return;
      TL.cho();
    }
    for (let b = 0; b < 1200; b++) {
      const T = TL.T; if (T.chet || T.het) break;
      if ((kieu === 'mp' || kieu === 'chuoimp') && !TL.khongMP() && T.bac >= TL.giaMP() + 14) { moPhong(); continue; }
      if (T.cho) { chon(T.cho, true); continue; }
      if (!khon && T.buoi === 4 && R() < 0.7) { TL.ngu(); continue; }
      if (chuoiKieu && T.buoi === 4) { TL.ngu(); continue; }
      if (TL.canhUC()) { const m = TL.moTaCanh(), k = !khon ? boc(['noi', 'danh', null, null]) : /có người nghe/.test(m.noi) ? 'noi' : /chắc tay/.test(m.danh) && T.hp > 0.7 ? 'danh' : null; if (k) { TL.canThiep(k); dem.can = (dem.can || 0) + 1; continue; } T.canh = null; }
      // bot đi chuỗi biết trước ai oan: chưa đủ bằng cớ gỡ tội thì để đó
      const sk = TL.dangMo().filter(id => TL.canhSK(id).chon.some(x => x.mo && (!chuoiKieu || id !== 'C4' || D.sk[id].chon[x.i].hq.tp)));
      if (sk.length && (khon || R() < 0.5)) { chon(boc(sk), true); continue; }
      if (chuoiKieu) { const c = TL.canhTrai(); if (c && c.ok && T.hp > 0.8 && !/yếu thế|không có cửa/.test(c.tran)) { TL.danhTrai(); dem.trai = (dem.trai || 0) + 1; continue; } diChuoi(); continue; }
      if (khon) { TL.tuKhon(T.ngay % 5 === 0 ? 'tin' : 'luyen'); continue; }
      if (T.gao < 2) TL.lamViec('cho', 'mua_gao');
      const ds = []; Object.keys(D.viec).forEach(n => TL.dsViec(n).forEach(v => { if (!v.khong_gio && !TL.khongLam(n, v)) ds.push([n, v.id]); }));
      if (ds.length && R() < 0.9) { const [n, v] = boc(ds); TL.lamViec(n, v); } else TL.cho();
    }
    return TL.T;
  }
  function chay(n, kieu, goc) {

    const TL = G.TL, doanCu = TL.CF.doan_tran, dem = { khach: {}, doi: 0, om: 0, gay: {}, loi: [], tran: {}, sk: {}, nac: {}, chet: [], ket: {}, cong: {}, diem: [], mat: {}, ngay: 0, bac: 0, mp: 0, mp_chet: 0 };
    for (let i = 0; i < n; i++) {
      let T; try { T = van((goc || 1) + i, kieu, dem); TL.tongKet(); } catch (e) { dem.loi.push(`ván ${(goc || 1) + i}: ${e.stack || e}`); continue; }
      if (!T.chet && !T.het) dem.loi.push(`ván ${(goc || 1) + i}: kẹt ở ngày ${T.ngay} buổi ${T.buoi} cho=${T.cho}`);
      Object.entries(T.sk).forEach(([k, v]) => { const o = dem.sk[k] = dem.sk[k] || {}; o[v] = (o[v] || 0) + 1; });
      dem.nac[T.nac] = (dem.nac[T.nac] || 0) + 1; if (T.chet) dem.chet.push([T.ngay, T.chet]);
      if (T.het) dem.ket[T.het.ket] = (dem.ket[T.het.ket] || 0) + 1;
      const c = dem.chuoi = dem.chuoi || { to_nham: 0, minh_oan: 0, tp: 0, nac4: 0, nac5: 0, cuu_con: 0, g_con: 0, g_bac: 0, bat_gap: 0 }; ['to_nham', 'minh_oan', 'cuu_con', 'g_con', 'g_bac', 'bat_gap'].forEach(f => { if (T.co[f]) c[f]++; }); if (T.tp) c.tp++; if (T.nac >= 4) c.nac4++; if (T.nac >= 5) c.nac5++; (dem.ngay_cong = dem.ngay_cong || {})[T.ngay_cong] = (dem.ngay_cong[T.ngay_cong] || 0) + 1;
      Object.entries(T.mat).forEach(([k, v]) => dem.mat[k + ':' + v] = (dem.mat[k + ':' + v] || 0) + 1);
      dem.ngay += T.ngay / n; dem.bac += T.bac / n;
    }
    dem.loi = dem.loi.slice(0, 12); TL.CF.doan_tran = doanCu;
    return dem;
  }
  G.THON_BOT = { van, chay };
})();
