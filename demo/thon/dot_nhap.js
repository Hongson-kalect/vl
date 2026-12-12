/* DOT — cảnh đột nhập Hắc Phong Trại trộm tâm pháp (the_gioi/120 §14.6–14.7, bước P3). Nạp sau tin.js, trước ui.js.
   Cả cảnh XÁC ĐỊNH (không xúc xắc): kết quả = lựa chọn của người chơi so với SỰ THẬT của trại (T.trai) + chỉ số.
   Biết tin đúng → lựa chọn tốt; tin sai → trượt; không biết → vẫn làm được nhưng tính xấu nhất ("mù một bước đắt một bước").
   Lộ (lo) tích dần: ≥ CF.lo_bat thì bị bắt gặp, thất bại trượt dốc, không chết. State: T.dot = { b, lo, vao, gay, ... }. T.cho = 'dot'. */
(function () {
  'use strict';
  const G = window, TL = G.TL, TIN = G.TIN; if (!TL || !TIN) return;
  const N = TL.nb, T = () => N.T, K = TIN.K;
  const CF = TIN.CF.dn = { lo_bat: 4, gia_loan: 6, hp_bi_bat: 0.3, bac_bi_bat: 0.6, hp_nuoc: 0.08, nhi_tuan: 0.5,
    lo_canh: [0, 0, 1, 3], ngay_mat_tp: -1, ngay_bi_bat: -1,   // lộ khởi đầu theo cảnh giác 0–3 (siết hết cỡ chỉ còn 1 chỗ sai); dời đêm công khi trại biết mất đồ / có kẻ lẻn vào
    can: { nuoc_de: 0.35, nuoc_kho: 0.8, vach_de: 0.45, vach_kho: 0.85, nin: 0.4, rut: 0.35, ruong_sat: 0.35 } };
  const TEN = { gian_da: 'gian đá sau sân luyện công', nha_go: 'nhà gỗ trên dốc', hang_kho: 'hang cạnh kho thóc', ruong_sat: 'rương sắt dưới giường', hoc_da: 'hộc đá sau tường', tui_treo: 'túi da treo trên xà',
    go_dong: 'gò phía đông', khe_tay: 'khe phía tây', bai_nam: 'bãi phía nam', cu_meo: 'cú mèo', gio_bac: 'gió bấc', mua_rao: 'mưa rào', trang_non: 'trăng non', suong_muoi: 'sương muối' };
  TL.D.cong.doi_ngay.mat_tp = CF.ngay_mat_tp; TL.D.cong.doi_ngay.trai_biet = CF.ngay_bi_bat;   // đẩy ngày đêm công (kẹp 28–39 như các cờ khác)
  const rel = cs => Math.min(1, (T().cs[cs] || 0) / N.F(T().nac));
  const tin = id => { const e = TIN.ensure().tin[id]; return e && !TIN.cu(id) ? e : null; };   // tin còn dùng được
  const biet = id => { const e = tin(id); return e ? e.gt : null; };                         // điều người chơi TIN (có thể sai)
  const that = id => TIN.ensure().trai.gt[id];                                                // sự thật
  const dem = () => { const g = T().ngay; return g === that('N5') ? 'vang' : g === that('N9') ? 'tiec' : 'thuong'; };
  const gac = () => TIN.ensure().trai.lau_la[that('N8')];
  const L = (...a) => a.map(s => ['', s]);

  // ---------- vào cảnh ----------
  function bat() {
    const t = T(), lo0 = CF.lo_canh[Math.min(3, t.canh_gac || 0)]; t.dot = { b: 'vao', lo: lo0, vao: null, gay: false, gio: null, ly: [], da_nhan: false };
    if (lo0) t.dot.ly.push('trại siết gác');
    t.cho = 'dot';
    return { ten: 'Đột nhập Hắc Phong Trại', lines: L('Không trăng. Bạn để lại đèn, buộc chặt ống quần rồi đi xuống triền núi một mình. Từ chỗ này đã nghe được tiếng mõ gác.'), doi: [] };
  }
  TIN.batDot = bat;

  // ---------- mô tả từng nhịp ----------
  function tinCo() {
    const ds = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'N9'].filter(tin).map(i => TIN.loi(i, tin(i).gt));
    return ds.length ? 'Bạn mang trong đầu: ' + ds.join(' · ') : 'Bạn chẳng biết gì cụ thể về trại ngoài lời đồn có bộ tâm pháp.';
  }
  function canh() {
    const t = T(), d = t.dot; if (!d) return null; let lines = [], chon = [];
    const mo = (k, ten, ghi, ok) => chon.push({ k, ten, ghi: ghi || '', mo: ok !== false });
    const theo = (id, v) => tin(id) && tin(id).gt === v ? ' · theo tin bạn có' : '';
    if (d.b === 'vao') {
      lines = L(tinCo());
      if (d.lo) lines.push(['', d.lo >= 3 ? 'Trại đang siết hết cỡ: tuần dày, đuốc thắp thêm, mỗi bước chân đều có người nghe. Bạn bắt đầu với một chân đã ở trong bẫy.' : 'Trại đã để ý có kẻ dò: gác chặt hơn thường lệ. Bạn bắt đầu đêm nay với ít chỗ để sai.']);
      const n5 = tin('N5'), n9 = tin('N9');
      if (n5 || n9) lines.push(['', `Hôm nay là ngày ${t.ngay}.` + (n5 ? ` Tin bạn có: đêm ngày ${n5.gt} trại chủ vắng.` : '') + (n9 ? ` Đêm ngày ${n9.gt} có tiệc.` : '')]);
      mo('nuoc', 'Cống nước sau khe', 'Thân pháp, nín thở lội' + theo('N3', 'cong_nuoc'));
      mo('vach', 'Leo vách sau bếp', 'cần dây và Thân pháp tốt; bếp có thể còn người thức' + theo('N3', 'vach_bep'));
      mo('chinh', 'Cổng chính, lúc đổi ca', 'cần đúng giờ đổi ca và đúng tiếng hiệu' + theo('N3', 'cong_chinh'));
      mo('loan', 'Bắn tên lửa vào kho thóc, dụ người rồi lẻn vào', `${CF.gia_loan} bạc tên và dầu · cần biết chỗ bắn · trại thiếu lương, đánh làng sớm 2 ngày`, !!tin('N6') && t.bac >= CF.gia_loan);
    } else if (d.b === 'gio') {
      lines = L('Cổng chính chỉ có hai gác, đuốc cắm hai bên. Bạn nép sau gốc cây, chờ.');
      [1, 2, 3].forEach(c => mo('gio' + c, `Tiến lên vào canh ${['một', 'hai', 'ba'][c - 1]}`, 'đợi tới lúc ấy mới bước' + (tin('N4') && tin('N4').gt === c ? ' · theo tin bạn có' : '')));
    } else if (d.b === 'hieu') {
      lines = L('Hai gác xúc động ngay, một người hỏi vọng ra bằng giọng đã khản: «Tiếng gì?»');
      K.tin.N7.gia_tri.forEach(w => mo('hieu_' + w, `«${TEN[w]}»`, tin('N7') && tin('N7').gt === w ? 'tiếng hiệu bạn nghe được' : ''));
    } else if (d.b === 'san') {
      lines = L(d.gay ? 'Phía kho thóc lửa đã bốc, tiếng gõ mõ báo động vang từng hồi. Lâu la chạy dọc sân với thùng nước.' : 'Qua cổng là sân luyện công, đá lát lõm theo vết chân. Bốn đống đuốc, hai chòi canh.');
      mo('tuong', 'Men theo chân tường tối', d.gay || dem() === 'tiec' ? 'đêm nay người xô bồ, khó thấy' : 'đuốc rọi lâu, dễ bị thấy');
      mo('lola', gac() ? `Lách qua chỗ ${gac().ten} gác` : 'Lách qua chỗ người gác lơ là', 'theo tin bạn có: hay ngủ gật', !!tin('N8'));
    } else if (d.b === 'gian') {
      lines = L('Trước mặt là ba nơi có thể là chỗ ngủ của trại chủ.');
      mo('tim', tin('N1') ? 'Tới nơi tin chỉ: ' + TEN[tin('N1').gt] : 'Chưa biết hắn ngủ đâu', tin('N1') ? 'đi thẳng' : 'không thể chọn', !!tin('N1'));
      mo('luc', 'Lục từng nơi một', 'lâu, dễ để lại dấu');
    } else if (d.b === 'an') {
      lines = L('Trong gian có tiếng thở nặng. Quan Cuồng nằm quay mặt vào vách, bàn tay đặt trên cán đao.');
      mo('nin', 'Nín thở nép dưới gầm giường, chờ hắn ngủ say', 'Thân pháp; không có đường đánh (hắn là đại trại chủ)');
      mo('lui', 'Lui ra', 'bỏ cuộc đêm nay');
    } else if (d.b === 'ruong') {
      lines = L(d.vang ? 'Gian trống, chăn còn nguội. Chủ nhân đi vắng.' : d.an_xong ? 'Hơi thở của hắn đều lại. Bạn trườn ra.' : 'Gian chỉ có bạn.');
      mo('cay', tin('N2') ? 'Tìm ở ' + TEN[tin('N2').gt] : 'Chưa biết cất ở đâu', tin('N2') ? 'theo tin bạn có' : 'không thể chọn', !!tin('N2'));
      mo('lung', 'Lục khắp gian', 'lâu, dễ để lại dấu');
    } else if (d.b === 'rut') {
      lines = L(d.co_tp ? 'Cuốn sách mỏng áp vào ngực, nặng hơn bạn tưởng. Còn phải ra khỏi đây.' : 'Không còn gì để tìm. Còn phải ra khỏi đây.');
      mo('khac', 'Rút bằng đường khác đường vào', 'Thân pháp');
      mo('cu', 'Rút theo đường cũ', 'quen đường nhưng chỗ ấy đã có người để ý');
    }
    return { ten: 'Đột nhập Hắc Phong Trại · lộ ' + d.lo + '/' + CF.lo_bat, lines, chon, lo: d.lo };
  }

  // ---------- áp dụng một lựa chọn ----------
  const them = (d, n, why) => { d.lo += n; d.ly.push(why); };
  function chon(k) {
    const t = T(), d = t.dot; if (!d || t.cho !== 'dot') return null;
    const c = canh().chon.find(x => x.k === k); if (!c || !c.mo) return null;
    const doi = [], ln = []; let ten = c.ten;
    const noi = s => ln.push(['', s]);
    const hp = x => N.apDung({ hp: -Math.min(x, Math.max(0, t.hp - 0.25)) }, doi);
    // ----- vào -----
    if (d.b === 'vao') {
      d.vao = k;
      if (k === 'nuoc') {
        const de = that('N3') === 'cong_nuoc', ok = rel('AGI') >= (de ? CF.can.nuoc_de : CF.can.nuoc_kho);
        noi(de ? 'Cống nước rộng, nước lạnh tới ngực, gác ở đây đã bỏ đi uống rượu.' : 'Cống hẹp, lưới sắt gỉ chắn một nửa, nước xiết.');
        if (ok) noi('Bạn lội qua, rũ nước, lọt vào sau bếp.'); else { them(d, 1, 'tiếng nước'); noi('Lưới sắt kêu một tiếng. Trên tường có người nghiêng đầu nghe.'); }
        hp(CF.hp_nuoc); d.b = 'san';
      } else if (k === 'vach') {
        const de = that('N3') === 'vach_bep', ok = rel('AGI') >= (de ? CF.can.vach_de : CF.can.vach_kho);
        noi(de ? 'Vách sau bếp ít đuốc, đá nhấp nhô có chỗ gá tay.' : 'Vách trơn, chỗ gá tay ít.');
        if (ok) noi('Bạn leo lên trong im lặng.'); else { them(d, 1, 'đá rơi'); noi('Một viên đá lăn xuống đáy khe, tiếng vang tới tận chòi canh.'); }
        if (dem() === 'tiec') { them(d, 1, 'bếp thức'); noi('Đêm có tiệc: bếp còn người thức, một bà đứng múc nước nhìn thẳng vào bạn.'); }
        d.b = 'san';
      } else if (k === 'chinh') { d.b = 'gio'; noi('Bạn đi vòng ra con đường chính, cách cổng một tầm tên.'); }
      else if (k === 'loan') {
        N.apDung({ bac: -CF.gia_loan }, doi); const dung = tin('N6').gt === that('N6');
        TIN.canh(1, doi); N.apDung({ co: ['kho_chay'] }, doi);
        if (dung) { d.gay = true; noi(`Mũi tên tẩm dầu bay từ ${TEN[tin('N6').gt]}. Rạ bắt lửa như đã chờ sẵn, gió đẩy thẳng vào kho. Tiếng mõ báo động vang khắp triền.`); noi('Bạn vòng ra cổng sau trong lúc cả trại chạy về phía lửa.'); }
        else { them(d, 1, 'bắn trượt'); noi(`Mũi tên cắm vào mái nhà bếp chứ không phải kho: hướng gió không như bạn nghe. Một tên lâu la ngẩng lên ngó về ${TEN[tin('N6').gt]}.`); }
        d.b = 'san';
      }
    } else if (d.b === 'gio') {
      const c0 = Number(k.slice(3)), ok = c0 === that('N4'); d.gio = c0;
      if (ok) { noi('Gác cũ rút vào, gác mới chưa ra. Trong khoảng hở bằng một nén nhang bạn tới sát cổng.'); d.b = 'hieu'; }
      else { them(d, 2, 'gác chưa đổi'); noi(`Canh ${['một', 'hai', 'ba'][c0 - 1]}: ${c0 < that('N4') ? 'gác còn đứng nguyên, đuốc sáng' : 'ca mới đã đứng chắc, người gác quen mặt'}. Một gác giơ giáo chỉ vào bạn.`); d.b = 'hieu'; }
    } else if (d.b === 'hieu') {
      const w = k.slice(5), ok = w === that('N7');
      if (ok) { noi('Bạn đáp trơn tru. Gác phẩy tay cho qua, chẳng buồn nhìn mặt.'); d.b = 'san'; }
      else { them(d, 2, 'sai tiếng hiệu'); noi('Gác nheo mắt, bàn tay đặt lên cán giáo. «Tiếng hiệu hôm nay không phải thế».'); d.b = 'san'; }
    // ----- sân -----
    } else if (d.b === 'san') {
      if (k === 'tuong') { if (d.gay || dem() === 'tiec') noi('Người đông, xô bồ, không ai ngoái. Bạn trườn dọc chân tường.'); else { them(d, 1, 'đuốc rọi'); noi('Đuốc rọi một vòng khi bạn còn giữa sân, bạn ép sát đất chờ ánh sáng đi qua. Tim đập thình thịch.'); } }
      else if (k === 'lola') {
        const ok = tin('N8').gt === that('N8');
        if (ok) noi(`Quả nhiên ${gac().ten} đang gục đầu bên cột, mắt nhắm nghiền. Bạn đi qua cách hắn một sải tay.`); else { them(d, 1, 'gác không ngủ'); noi('Chỗ gác ấy không ngủ gật: người đứng đó vừa nhìn lên.'); }
      }
      const nhi = N.bam(`nhi_tuan ${t.ngay}`) < CF.nhi_tuan && !d.gay;
      if (nhi) { if (TL.tang('nhi_dau') >= 2) noi('Quan Nhị đi tuần ngang, thấy bạn, dừng một nhịp rồi quay mặt đi như chưa thấy gì.'); else { them(d, 1, 'Quan Nhị'); noi('Quan Nhị đi tuần ngang qua và nhìn thẳng vào chỗ bạn nấp.'); } }
      d.b = 'gian';
    // ----- gian đá -----
    } else if (d.b === 'gian') {
      const dung = k === 'tim' && tin('N1').gt === that('N1');
      if (k === 'tim' && !dung) { them(d, 1, 'sai chỗ'); noi(`Bạn tới ${TEN[tin('N1').gt]}: không phải. Mất công lục sang chỗ khác.`); }
      else if (k === 'luc') { them(d, 1, 'lục'); noi('Bạn lần từng cửa, từng hang. Đến nơi thì đã quá nửa đêm.'); }
      else noi(`Đúng như tin: Quan Cuồng ở ${TEN[that('N1')]}.`);
      d.vang = dem() === 'vang' || (d.gay && that('N1') === 'hang_kho');   // trại chủ đi vắng, hoặc ra chữa cháy kho thóc
      if (d.gay && that('N1') === 'hang_kho') noi('Hang cạnh kho thóc trống: trại chủ đã chạy ra đám cháy.');
      d.b = d.vang ? 'ruong' : 'an';
    } else if (d.b === 'an') {
      if (k === 'lui') { return ketThuc('lui', ten, ln, doi); }
      if (rel('AGI') >= CF.can.nin) { noi('Bạn trườn xuống gầm giường, đếm từng nhịp thở của hắn. Tới canh bốn hơi thở hắn mới đều.'); d.an_xong = true; }
      else { them(d, 1, 'hắn tỉnh'); noi('Ván giường kẹt một tiếng. Quan Cuồng chưa mở mắt nhưng bàn tay trên cán đao đã siết.'); d.an_xong = true; }
      d.b = 'ruong';
    // ----- tìm tâm pháp -----
    } else if (d.b === 'ruong') {
      const truth = that('N2');
      if (truth === 'tui_treo' && d.vang) { noi('Cái xà trống không. Túi da hắn mang theo khi đi vắng.'); return ketThuc('khong', ten, ln, doi); }
      if (k === 'cay' && tin('N2').gt !== truth) { them(d, 1, 'sai chỗ cất'); noi(`Bạn lần tới ${TEN[tin('N2').gt]}: không có gì. Mất thêm một lượt lục.`); }
      else if (k === 'lung') { them(d, 1, 'lục'); noi('Bạn lục khắp, bới từng chỗ có thể giấu.'); }
      if (truth === 'ruong_sat' && rel('STR') < CF.can.ruong_sat) { them(d, 1, 'cạy khoá'); noi('Khoá rèn cứng đầu. Bạn nạy mãi, thanh sắt kêu lách cách.'); }
      noi(`Bạn tìm thấy: ${TEN[truth]}. Một cuốn sách mỏng gáy vải, chữ viết tay đã mờ.`);
      d.co_tp = true; d.b = 'rut';
    } else if (d.b === 'rut') {
      if (k === 'khac') { if (rel('AGI') >= CF.can.rut) noi('Bạn rút bằng đường khác lối vào, không để lại dấu chân.'); else { them(d, 1, 'rút vụng'); noi('Bạn trượt chân ở khúc cua, đá lăn ào xuống.'); } }
      else { them(d, 1, 'đường cũ'); noi('Đường cũ đã có người đứng chờ ở đầu dốc: bạn phải lách qua.'); }
      return ketThuc(d.lo >= CF.lo_bat ? 'bi_bat' : 'xong', ten, ln, doi);
    }
    if (d.lo >= CF.lo_bat) return ketThuc('bi_bat', ten, ln, doi);
    return { ten, lines: ln, doi };
  }

  // ---------- kết ----------
  function ketThuc(loai, ten, ln, doi) {
    const t = T(), d = t.dot; const noi = s => ln.push(['', s]);
    const co = d.co_tp && loai === 'xong';
    if (loai === 'bi_bat') {
      noi('Tiếng mõ nổi thành loạt. Đuốc dồn từ bốn phía.');
      const hp = Math.min(TIN.CF.dn.hp_bi_bat, Math.max(0, t.hp - 0.1)); N.apDung({ hp: -hp, bac_ti_le: -CF.bac_bi_bat }, doi);
      TIN.canh(2, doi); N.apDung({ co: ['trai_biet'] }, doi); noi(d.co_tp ? 'Bạn thoát được mạng nhưng cuốn sách bị giật lại trước cổng. Bạn nằm giữa bãi cỏ với những vết bầm và cái túi rỗng.' : 'Bạn bị đạp ngã, lột túi, ném ra ngoài cổng trại như ném bao rác.');
    } else if (loai === 'lui') {
      noi('Bạn lùi từng bước ra khỏi gian. Tim chưa hết đập tới tận sáng.');
      if (d.lo) TIN.canh(1, doi);
    } else if (loai === 'khong') {
      noi('Bạn ra về tay không. Biết được thêm một điều: tin không phải lúc nào cũng dùng được vào ngày nào cũng được.');
      if (d.lo) TIN.canh(1, doi);
    } else {
      N.apDung({ tp: 'tp_vo_the_chat_1', co: ['dot_xong'] }, doi);
      noi(d.lo === 0 ? 'Sáng ra, trại vẫn chưa biết mình mất gì.' : 'Sáng ra, Quan Cuồng mở rương: lâu la bị lôi ra từng người. Trại siết gác và nuốt giận: hắn muốn xuống thôn sớm hơn.');
      if (d.lo) { TIN.canh(1, doi); N.apDung({ co: ['mat_tp'] }, doi); }
    }
    N.nhat('Đột nhập Hắc Phong Trại: ' + loai + '.');
    N.ghiBC && N.ghiBC('Đột nhập Hắc Phong Trại', ten, null, doi);
    t.sk = t.sk || {}; t.sk.dot_nhap = loai; t.dot = null; t.cho = null;
    N.tiepBuoi();   // hết đêm
    return { ten, lines: ln, doi, ket: loai };
  }

  TIN.canhDot = canh; TIN.chonDot = chon;
})();
