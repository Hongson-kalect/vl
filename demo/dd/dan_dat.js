/* THIÊN CƠ — tuyến dẫn dắt của RIÊNG người chơi ở bản thử Đại Dực (the_gioi/112). Chỉ ?dd=1.
   Người dùng chốt 2026-12-04: tách khỏi đại kiếp; không đổi thế giới, không đụng quan hệ NPC; làm được ở mọi nơi trong Đại Dực
   bằng địa điểm ngoại vi sẵn có; mục đích: người chơi luôn biết làm gì và mạnh lên thế nào. Mọi số: tạm (DT.CF).
   Hai lớp: tuyến chính (chương, bước) + mục tiêu rèn luyện (khi tuyến chính phải chờ cảnh giới).
   Cảnh truyện chạy bằng engine sự kiện sẵn có nhưng có finish / tiep / bo riêng: không ký ức, không dấu ấn, không lan tin.
   Nạp: sau dd/*.js, TRƯỚC UI.khoi(). */
(function () {
  'use strict';
  if (!window.DD || !DD.on || !window.UI || typeof DD_ACT === 'undefined') return;
  const CF = {
    gio: 1,                                       // giờ cho một cảnh truyện
    dich: { '1c': 2, '2b': 3, '3b': 4, '4a': 5 },    // nấc địch CỐ ĐỊNH mỗi trận truyện: luyện thêm thì dễ hơn
    phu: [                                        // mục tiêu rèn luyện: thưởng bạc = bac × (nấc − 1)
      { k: 'thang', so: 3, ten: 'Thắng 3 trận', cach: 'Săn ở bãi ngoài, đấu tập ở võ quán, hoặc làm việc thanh trừng.', bac: 40 },
      { k: 'viec', so: 2, ten: 'Làm 2 việc kiếm bạc', cach: 'Làm thuê ở quán trọ, y quán, tiệm rèn… (mỗi tháng một việc), hoặc nhận việc ở bảng nhiệm vụ.', bac: 30 },
      { k: 'noi', so: 2, ten: 'Đặt chân tới 2 nơi chưa từng tới', cach: 'Mở bản đồ (M), chọn nơi còn lạ.', bac: 50 },
    ],
  };
  const DT = window.DT = { CF };
  const esc = s => UI.esc(s);
  const ngam = () => !!(window.TG && TG.ngam);
  const nutTen = ten => (DATA.ban_do.nut.find(n => n.ten.startsWith(ten)) || {}).id;

  // ---------- loại nơi ----------
  const NGOAI = /^(bai_ngoai|diem_thu_thap|ruong_vuon|mieu|mieu_hoang|bai_dat|nghia_dia|vung_ngoai)/;
  const BAI = /^(bai_ngoai|diem_thu_thap|vung_ngoai|o_thu)/;
  const MIEU = /^(mieu|mieu_hoang|nghia_dia|bai_ngoai)/;
  const THUOC = /^(y_quan|y_duong|duoc_duong|vu_y)/;
  const TRO = /^(quan_tro|tuu_lau|mieu|mieu_hoang)/;

  // ---------- cảnh truyện: đoạn = chữ | {chon:[[nhãn, đáp]]} | {tran:độ khó, chữ} ----------
  const CANH = {};
  const canh = (id, ten, doan) => {
    const buoc = [];
    doan.forEach(d => {
      const i = buoc.length, b = { id: 'b' + i };
      if (typeof d === 'string') Object.assign(b, { loai: 'thoai', mo_ta: d });
      else if (d.tran) Object.assign(b, { loai: 'chien_dau', mo_ta: `${d.chu} <span class="m">(địch nấc ${CF.dich[id]})</span>`, yeu_cau: { do_kho: d.tran, thuc_the_nhiem_vu: d.dich } });
      else {
        Object.assign(b, { loai: 'lua_chon', mo_ta: d.chu, yeu_cau: { lua_chon: d.chon.map((c, j) => ({ nhan: c[0], thuong: [], tiep: 'b' + i + 'd' + j })) } });
        buoc.push(b);
        d.chon.forEach((c, j) => buoc.push({ id: 'b' + i + 'd' + j, loai: 'thoai', mo_ta: c[1], re: i }));
        return;
      }
      buoc.push(b);
    });
    // nối tiếp: bước sau bước đáp của lựa chọn là bước chung kế
    buoc.forEach((b, i) => { let n = i + 1; if (b.re !== undefined) while (buoc[n] && buoc[n].re === b.re) n++; b.tiep = buoc[n] ? buoc[n].id : null; });
    const ev = { id: 'TC-' + id, ten: 'Thiên Cơ · ' + ten, rieng: id, loai: 'rieng', buoc, the_luc: null };
    Object.defineProperty(ev, 'nac', { get: () => [S.nac, S.nac] });
    TOAN_ID.set(ev.id, ev); CANH[id] = ev;
  };

  canh('0a', 'Trang giấy tự viết', [
    'Bạn ngồi nghỉ, quyển sổ cũ trong ngực bỗng nóng lên. Trang giấy trắng tự hiện mực: «Ta là chút ý thức còn sót của trời đất này. Ngươi đọc được, tức là còn kịp».',
    { chu: 'Mực đọng lại, chờ bạn.', chon: [
      ['«Ngươi là ai?»', '«Gọi ta là Thiên Cơ. Ta thấy được nhân quả, nhưng không cầm được kiếm. Ngươi thì cầm được».'],
      ['«Ta được gì?»', '«Được mạnh lên. Được nhìn trước một đoạn đường. Còn cái giá, đi rồi sẽ rõ».']] },
    '«Tay không thì chẳng đi được đâu. Trước hết hãy học lấy một bộ võ. Chút bạc rơi dưới gốc cây kia, ta tính là vốn cho ngươi».',
  ]);
  canh('1a', 'Cái xác không còn máu', [
    'Gần chỗ bạn đứng có người nằm sấp trong cỏ. Da trắng như giấy, không một vết đao, quanh xác không giọt máu.',
    { chu: 'Quyển sổ nóng lên: «Không phải thú, cũng không phải bệnh».', chon: [
      ['Lật xác xem kỹ', 'Sau gáy có một chấm đỏ nhỏ như đầu kim. Bạn ghi nhớ hình dạng ấy.'],
      ['Đắp chiếu, tìm dấu chân', 'Dấu chân rất nông, bước dài gần gấp đôi người thường. Kẻ ấy khinh công cao.']] },
    '«Với sức ngươi bây giờ, gặp hắn chỉ thêm một cái xác. Đột phá đã».',
  ]);
  canh('1b', 'Bà lang áo trắng', [
    'Một bà lang áo trắng ghé y quán bốc thuốc. Nghe bạn tả chấm đỏ sau gáy, tay bà khựng lại.',
    '«Ta từng thấy ở nơi khác. Người ta gọi là rỗng máu. Kẻ làm ra nó hay quay lại chỗ cũ để xem còn sót ai». Bà đưa bạn hai gói thuốc rồi đi.',
  ]);
  canh('1c', 'Kẻ quay lại', [
    'Chiều xuống, cỏ ngoài bãi rạp thành một đường. Một bóng người gầy đứng quay lưng, đang hít mùi gió.',
    { tran: 'de', dich: 'kẻ gom máu', chu: '«Ngươi đã thấy gáy xác ấy». Hắn quay lại.' },
    'Hắn ngã xuống, trong tay áo có ống kim bạc và một mảnh thẻ khắc nửa chữ «Thu». Quyển sổ viết: «Hắn chỉ là kẻ đi gom. Muốn biết gom cho ai, phải có tai mắt».',
  ]);
  canh('2a', 'Lão ăn mày chín ngón', [
    'Ở góc quán, một lão ăn mày chín ngón gõ bát. Lão không xin bạc, chỉ nhìn mảnh thẻ lộ ra ở thắt lưng bạn.',
    { chu: '«Cất đi. Thứ đó mua được mạng ngươi đấy».', chon: [
      ['Mời lão một bữa', 'Ăn xong lão mới nói: «Tin của lão không bán. Nhưng người tự nuôi được thân thì lão mới dám giao việc».'],
      ['Hỏi thẳng về chữ «Thu»', '«Gấp thế thì chết sớm». Lão cười. «Đi làm vài việc tử tế đã, để người quanh đây quen mặt».']] },
  ]);
  canh('2b', 'Ổ gom người', [
    'Theo lời lão, bạn mò tới bãi vắng. Có hai chiếc xe phủ bạt và một tên canh.',
    { tran: 'vua', dich: 'tên canh xe', chu: 'Tên canh rút đao, không hỏi nửa lời.' },
    'Dưới bạt là lương khô cho nhiều người và một tờ đường: đích cuối ghi «Hạc Tuyền». Bạn còn yếu để theo ngay; hãy nâng cảnh giới trước.',
  ]);
  canh('3a', 'Quyển kinh dưới lá', [
    'Một tăng già quét lá. Lá rơi quanh ông mà không chiếc nào đậu lên áo.',
    '«Thí chủ mang theo một quyển sổ biết viết. Bần tăng mang một quyển kinh không dám đọc». Ông mở một trang: «Khi mây mưa đổi dòng, nhân gian bị gặt như lúa».',
    'Thiên Cơ im rất lâu rồi viết: «Đúng. Ta đã mong ngươi biết muộn hơn».',
  ]);
  canh('3b', 'Kẻ đòi kinh', [
    'Đêm ấy có người áo đen chặn đường, đòi đúng trang kinh bạn vừa chép.',
    { tran: 'vua', dich: 'sát thủ áo đen', chu: '«Để lại tờ giấy, giữ lại cái mạng».' },
    'Trên người hắn là lệnh bài đóng ấn ở kinh thành. Mọi dấu vết đều chỉ về Dực Kinh.',
  ]);
  canh('4a', 'Ngoài thành Dực Kinh', [
    'Dưới chân thành, bạn gặp đúng loại xe phủ bạt đã thấy. Lần này người áp xe đeo ấn bạc.',
    { tran: 'kho', dich: 'người áp xe', chu: '«Một con kiến theo tới tận đây».' },
    '«Ngươi thắng một kẻ áp xe. Kẻ ngồi sau còn ở rất cao». Mực loang dần: «Phần sau chưa tới lúc viết».',
  ]);

  // ---------- chương ----------
  const V = (id, ten, cach, x) => Object.assign({ id, ten, cach }, x);
  // xuất thân không sống bằng đánh nhau (183 §3.5): bước «thắng trận» đầu và mục tiêu rèn luyện «thắng trận» đổi thành «làm việc kiếm bạc»
  const theoViec = () => !!(window.XT && XT.cua('dd_viec'));
  const dsPhu = () => (theoViec() ? CF.phu.filter(d => d.k !== 'thang') : CF.phu);
  function thangHayViec(x) {
    const a = DEM('0c', 'thang', 2, 'Thắng 2 trận', 'Đấu tập ở võ quán / bãi tập, hoặc «Hái thuốc / săn thú» ngoài bãi. Giữ khí huyết trên 50%.', x), v = CF.phu.find(d => d.k === 'viec'), b = DEM('0c', 'viec', v.so, v.ten, v.cach, x);
    const r = V('0c', '', '', x);
    ['ten', 'cach', 'dk'].forEach(k => Object.defineProperty(r, k, { get: () => (theoViec() ? b : a)[k], enumerable: true }));
    return r;
  }
  const CANHB = (id, ten, cach, o, x) => V(id, ten, cach, Object.assign({ canh: id, o }, x));
  const coVoKi = () => (S.kn_van || []).some(i => window.KN && window.MK && MK.nhom(KN.get(i)) === 'vo_ki');
  const dem = k => Math.max(0, (st().dem[k] || 0) - (st().moc[k] || 0));
  const DEM = (id, k, so, ten, cach, x) => V(id, ten, cach, Object.assign({ dk: () => [Math.min(so, dem(k)), so] }, x));
  const NAC = (id, n, x) => V(id, `Đạt nấc ${n}`, 'Tu luyện để đầy tu vi, rồi vào Hồ sơ (C) → Cảnh giới → Đột phá (xem còn thiếu điều kiện gì).', Object.assign({ dk: () => [Math.min(n, S.nac), n], nhan: 'nấc' }, x));
  const O_ = (id, ten, cach, ok, x) => V(id, ten, cach, Object.assign({ dk: () => [ok() ? 1 : 0, 1] }, x));

  // học võ kĩ gồm hai việc: mua bí tịch ở võ đường, rồi lĩnh hội ở nhà → cách làm và nơi tới đổi theo việc đang dở
  const dangHoc = () => Object.keys(S.kn_hoc || {}).find(i => window.KN && KN.get(i) && KN.get(i).loai === 'vo_ki');
  function hocVoKi(x) {
    const b = O_('0b', 'Học và vận một võ kĩ', '', coVoKi, x);
    Object.defineProperty(b, 'o', { get: () => (dangHoc() ? /^nha_rieng/ : /^(nha_truong_thon|vo_quan|vo_duong)/) });
    Object.defineProperty(b, 'cach', { get: () => {
      const i = dangHoc(); if (i) { const h = S.kn_hoc[i]; return `Đang lĩnh hội «${KN.get(i).ten}» (${Math.floor(h.td)}/${h.can}): về Nhà của bạn, bấm «Tĩnh toạ hấp thụ / lĩnh hội».`; }
      const co = Object.keys(S.kn || {}).some(k => window.KN && KN.get(k) && KN.get(k).loai === 'vo_ki');
      return co ? 'Mở Kĩ năng (K) và vận võ kĩ đã học.' : 'Mua một bí tịch võ kĩ: nhà trưởng thôn → «Xin bí kíp nhập môn» (nửa giá), hoặc võ quán → «Võ học phổ thông».';
    } });
    return b;
  }

  const CHUONG = DT.CHUONG = [
    { ten: 'Tiếng nói trong sổ', nac: 2, buoc: [
      CANHB('0a', 'Tìm chỗ vắng mà ngồi', 'Ra ruộng, bãi ngoài, miếu hay chỗ hái thuốc, bấm hành động ◆ Thiên Cơ.', NGOAI, { thuong: { bac: 120 } }),
      hocVoKi({ thuong: { thuoc: 2 } }),
      thangHayViec({ thuong: { bac: 80 } }),
      DEM('0d', 'thang_san', 2, 'Thắng 2 trận ở bãi săn', 'Bãi săn là vùng thú vòng đỏ nhạt gần làng; ở đó chọn được con mồi. Nguyên liệu lột được đem bán.', { vung: true, thuong: { bac: 150, vinh: 'tan_cong' } }),
    ] },
    { ten: 'Người rỗng máu', nac: 2, buoc: [
      CANHB('1a', 'Xem chỗ có mùi lạ', 'Miếu, nghĩa địa hoặc bãi ngoài ở bất kỳ nơi nào.', MIEU, { thuong: { bac: 60 } }),
      NAC('1n', 3, { thuong: { bac: 100, thuoc: 1 } }),
      CANHB('1b', 'Hỏi người biết thuốc', 'Y quán ở bất kỳ nơi nào.', THUOC, { thuong: { thuoc: 2 } }),
      CANHB('1c', 'Đợi kẻ quay lại', `Bãi ngoài, chỗ hái thuốc hoặc vùng ngoài của bãi săn. Có trận (địch nấc ${CF.dich['1c']}): hồi đầy máu trước.`, BAI, { thuong: { bac: 200, vinh: 'phong_ngu' } }),
    ] },
    { ten: 'Đường dây ăn mày', nac: 4, buoc: [
      O_('2n', 'Tới một trấn', 'Mở bản đồ (M), đi tới một trấn.', () => (NODE[S.node] || {}).tier === 'T3', { tier: 'T3', thuong: { bac: 80 } }),
      CANHB('2a', 'Tìm kẻ gõ bát', 'Quán trọ, tửu lâu hoặc miếu ở một trấn.', TRO, { tier: 'T3', thuong: { bac: 60 } }),
      DEM('2v', 'viec', 2, 'Làm 2 việc cho người ta quen mặt', 'Làm thuê ở quán trọ, y quán, tiệm rèn… (mỗi tháng một việc), hoặc nhận việc ở bảng nhiệm vụ.', { thuong: { bac: 150 } }),
      CANHB('2b', 'Mò tới ổ gom người', `Bãi ngoài hoặc bãi săn bất kỳ. Có trận (địch nấc ${CF.dich['2b']}).`, BAI, { thuong: { bac: 300, vinh: 'tan_cong' } }),
    ] },
    { ten: 'Kinh cổ', nac: 6, buoc: [
      CANHB('3a', 'Tìm người quét lá ở Hạc Tuyền', 'Hạc Tuyền Trấn: miếu, quán trọ hoặc bãi ngoài.', /^(mieu|mieu_hoang|quan_tro|bai_ngoai|tuu_lau)/, { nut: 'Hạc Tuyền', thuong: { vinh: 'hoi_tam', bac: 200 } }),
      DEM('3t', 'thang', 3, 'Thắng 3 trận để quen tay', 'Săn, đấu tập hoặc làm việc thanh trừng.', { thuong: { bac: 200 } }),
      CANHB('3b', 'Giữ lấy trang kinh', `Bãi ngoài hoặc miếu ở bất kỳ đâu. Có trận (địch nấc ${CF.dich['3b']}).`, MIEU, { thuong: { bac: 400, vinh: 'phong_ngu' } }),
    ] },
    { ten: 'Dực Kinh', nac: 8, buoc: [
      CANHB('4a', 'Chặn xe dưới chân thành', `Dực Kinh Hoàng Thành, khu Ngoại thành: bãi ngoài hoặc nghĩa địa. Có trận (địch nấc ${CF.dich['4a']}).`, /^(bai_ngoai|nghia_dia|cong)/, { nut: 'Dực Kinh', thuong: { bac: 800, vinh: 'tan_cong' } }),
    ] },
  ];

  // ---------- trạng thái ----------
  const st = () => { const T = S.mt = S.mt || { c: 0, b: 0, dem: {}, moc: {}, den: {}, phu: null, lan: 0, gon: window.innerWidth < 760 || (document.documentElement.classList.contains('gd') && window.innerHeight <= 500) }; return T; };
  const chuong = () => CHUONG[st().c] || null;
  const buoc = () => { const c = chuong(); return c ? c.buoc[st().b] : null; };
  const cho = () => { const c = chuong(); return !!c && st().b === 0 && S.nac < c.nac; };   // chương kế chưa mở vì cảnh giới
  DT.buoc = () => (cho() ? null : buoc());
  const cong = (k, n) => { const T = st(); T.dem[k] = (T.dem[k] || 0) + (n || 1); };

  function thuong(t) {
    if (!t) return [];
    const ra = [];
    if (t.bac) { S.bac += t.bac; ra.push(t.bac + ' bạc'); }
    if (t.thuoc) { themVat('Thuốc cầm máu', t.thuoc); ra.push(`Thuốc cầm máu x${t.thuoc}`); }
    if (t.vinh) ap({ loai: 'tang_vinh_vien', chi_so: t.vinh, ti_le: 0.005 }, null);
    return ra;
  }
  function xongBuoc() {
    const T = st(), b = buoc(), c = chuong(); if (!b) return;
    const ra = thuong(b.thuong);
    log(`◆ Xong mục tiêu: ${b.ten}${ra.length ? ' — nhận ' + ra.join(', ') : ''}.`, 'g');
    T.b++; T.moc = Object.assign({}, T.dem);
    if (T.b >= c.buoc.length) { T.c++; T.b = 0; log(`◆ Hết chương «${c.ten}».${CHUONG[T.c] ? ` Chương kế: «${CHUONG[T.c].ten}»${S.nac < CHUONG[T.c].nac ? ` (cần nấc ${CHUONG[T.c].nac})` : ''}.` : ' Phần sau chưa viết.'}`, 'a'); }
  }

  // ---------- mục tiêu rèn luyện ----------
  function phu() {
    const T = st();
    if (!(cho() || !chuong() || (buoc() && buoc().nhan === 'nấc'))) return null;
    const ds = dsPhu(); if (!T.phu) { const i = T.lan % ds.length; T.phu = { i, moc: T.dem[ds[i].k] || 0 }; }
    const d = ds[T.phu.i];
    return { d, co: Math.min(d.so, (T.dem[d.k] || 0) - T.phu.moc) };
  }

  // ---------- kiểm điều kiện ----------
  let dangXet = false;
  DT.xet = () => {
    if (dangXet || ngam() || S.dang || !S.node || !S.ngay) return;
    const o = document.getElementById('start'); if (o && o.style.display !== 'none') return;
    dangXet = true;
    try {
      const T = st(); if (!T.den[S.node]) { if (Object.keys(T.den).length) cong('noi'); T.den[S.node] = 1; }
      for (let g = 0; g < 4; g++) { const b = DT.buoc(); if (!b || !b.dk) break; const [co, can] = b.dk(); if (co < can) break; xongBuoc(); }
      const p = phu(); if (p && p.co >= p.d.so) { const bac = p.d.bac * Math.max(1, S.nac - 1); S.bac += bac; T.lan++; T.phu = null; log(`◆ Xong mục tiêu rèn luyện: ${p.d.ten} — nhận ${bac} bạc.`, 'g'); }
    } finally { dangXet = false; }
  };

  // ---------- đếm ----------
  const battle0 = window.battle;
  window.battle = battle = function () {
    const a = Array.from(arguments), t = S.dang && evDang(); if (t && t.rieng && CF.dich[t.rieng]) a[2] = CF.dich[t.rieng];
    const r = battle0.apply(this, a);
    try {
      if (r && r.win) { cong('thang'); const n = NODE[S.node]; if (n && n.san) cong('thang_san'); }
      const ev = S.dang && evDang(); if (ev && ev.rieng && r && !r.win) st().thua = true;
    } catch (e) { console.error(e); }
    return r;
  };
  DD_ACT.filter(a => a.k === 'viec').forEach(a => { const r0 = a.run; a.run = function () { const b0 = S.bac, r = r0.apply(this, arguments); if (S.bac > b0) cong('viec'); return r; }; });
  if (window.NVC) { const l0 = NVC.lamNg; NVC.lamNg = function () { const b0 = S.bac, r = l0.apply(this, arguments); if (r && S.bac > b0) cong('viec'); return r; }; }

  // ---------- chạy cảnh: kết / tiếp / bỏ riêng (không lan tin, không dấu ấn) ----------
  const tiep0 = window.tiep, finish0 = window.finish, bo0 = window.bo;
  const rieng = () => { const ev = S.dang && evDang(); return ev && ev.rieng ? ev : null; };
  const dong = ev => { delete S.su_kien[ev.id]; S.dang = null; };
  window.tiep = tiep = function (next) {
    const ev = rieng(); if (ev && st().thua) { st().thua = false; dong(ev); log('◆ Thua trận. Dưỡng thương, luyện thêm rồi quay lại thử.', 'b'); return render(); }
    return tiep0.apply(this, arguments);
  };
  window.finish = finish = function (ok) {
    const ev = rieng(); if (!ev) return finish0.apply(this, arguments);
    dong(ev); const b = DT.buoc(); if (ok && b && b.canh === ev.rieng) xongBuoc(); render();
  };
  window.bo = bo = function () {
    const ev = rieng(); if (!ev) return bo0.apply(this, arguments);
    st().thua = false; dong(ev); log('◆ Tạm gác cảnh này; quay lại lúc nào cũng được.', 'm'); render();
  };

  // ---------- hành động tại địa điểm ----------
  const dungNut = (b, id) => { const n = NODE[id]; return !!n && (!b.nut || id === nutTen(b.nut)) && (!b.tier || n.tier === b.tier); };
  const dungNoi = (b, d) => !b.o || ddRe(d, b.o);
  DD_ACT.push({
    k: 'tc_canh', gio: CF.gio,
    ok: d => { const b = DT.buoc(); return !!b && !!b.canh && dungNut(b, S.node) && dungNoi(b, d); },
    label: () => '◆ Thiên Cơ: ' + (DT.buoc() || {}).ten,
    tip: 'Mục tiêu của riêng bạn. Không ảnh hưởng tới người khác.',
    run: () => { const b = DT.buoc(); if (!b) return; st().thua = false; startEvent(CANH[b.canh]); },
  });

  // ---------- tìm nơi gần nhất ----------
  function duong(a) {
    const d = { [a]: 0 }, pv = {}, xong = new Set(), thay = [];
    for (;;) { let u = null; for (const i in d) if (!xong.has(i) && (u === null || d[i] < d[u])) u = i; if (u === null) break; xong.add(u); thay.push(u);
      for (const v in (ADJ[u] || {})) { const nd = d[u] + ADJ[u][v]; if (d[v] == null || nd < d[v]) { d[v] = nd; pv[v] = u; } } }
    return { thay, d, path: to => { const p = [to]; while (p[0] !== a && pv[p[0]]) p.unshift(pv[p[0]]); return p; } };
  }
  const noiO = (b, id) => ((DATA.dia_diem[id] || {}).dia_diem || []).filter(x => dungNoi(b, x));
  DT.dich = () => {                               // { nut, dd, km, path } của mục tiêu đang làm
    const b = DT.buoc(); if (!b || !(b.canh || b.o || b.tier || b.vung)) return null;
    const D = duong(S.node);
    const hop = id => dungNut(b, id) && (b.vung ? !!NODE[id].san : b.o ? noiO(b, id).length > 0 : true);
    const id = D.thay.find(hop); if (!id) return null;
    const ds = b.o ? noiO(b, id) : [];
    const d = id === S.node ? (ds.find(x => x.id === S.dd) || ds.find(x => ddLo(x) && ddQuyen(x).ok) || ds[0]) : ds[0];
    return { nut: id, dd: d && d.id, km: D.d[id], path: D.path(id) };
  };
  DT.di = () => {
    if (S.dang) return;
    const t = DT.dich(); if (!t) return;
    if (window.DIO && DIO.ngoai()) return UI.di(t.nut);   // 4.2: đang ở ô hoang thì đi bằng ô, kể cả khi đích là nơi vừa rời
    if (t.nut !== S.node) {
      const biet = t.path.every((p, i) => !i || !window.SM || SM.canh(t.path[i - 1], p));
      if (!biet) { if (UI.bd.moi) UI.bd.moi.sel = t.nut; log('Chưa biết hết đường tới đó: đi dần tới nơi kề bên.', 'm'); return UI.bd.mo(); }
      if (t.path.length === 2) return UI.di(t.nut);
      return UI.bd.diXa ? UI.bd.diXa(t.path) : UI.bd.mo();
    }
    if (t.dd && S.dd !== t.dd) return ddDi(t.dd);
    if (t.dd && DT.buoc().canh) ddChay('tc_canh');
  };

  // ---------- bảng mục tiêu ----------
  const css = document.createElement('style');
  css.textContent = '#u-tc{position:absolute;right:12px;top:56px;width:268px;z-index:12;background:rgba(244,239,228,.96);border:2px solid #7a5a2a;border-radius:10px;padding:8px 10px;color:#2b2620;font-size:13px;line-height:1.35;box-shadow:0 3px 10px rgba(0,0,0,.35)}' +
    '#u-tc[hidden]{display:none}#u-tc.gon{width:auto;padding:4px 10px;cursor:pointer}#u-tc .dau{display:flex;justify-content:space-between;gap:8px;align-items:center}#u-tc .ch{font-size:11.5px;color:#8a5a20;font-weight:700;text-transform:uppercase}' +
    '#u-tc b.mt{display:block;font-size:14.5px;margin:3px 0}#u-tc .c{color:#5b5046}#u-tc .noi{margin-top:4px;color:#7a2a1a}#u-tc button{border:1px solid #5a4328;border-radius:6px;background:#e0a458;color:#2b2620;padding:4px 12px;margin-top:6px;cursor:pointer;font-size:13px}#u-tc .dau button{background:none;border:0;margin:0;padding:0 4px;font-size:16px}' +
    '#u-khung:has(#u-tc:not([hidden]):not(.gon)) .u-t2btn{right:296px}' +   // bảng này từng che kín nút «Ngoại vi & nơi khác» (đường về nhà), bấm thử 2026-12-23
    '#u-tc .phu{border-top:1px dashed #a08a66;margin-top:8px;padding-top:6px}' +
    '.bm-n.tc-dich circle:last-of-type{stroke:#d8231b!important;stroke-width:4px!important;vector-effect:non-scaling-stroke}.bm-n.tc-dich text{fill:#b3160f!important;font-weight:700}';
  document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'u-tc'; el.hidden = true; UI.el.khung.appendChild(el);
  el.onclick = e => {
    const T = st();
    if (T.gon) { T.gon = false; return DT.ve(); }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tc === 'gon') { T.gon = true; return DT.ve(); }
    if (b.dataset.tc === 'di') DT.di();
  };
  DT.html = () => {
    const T = st(), c = chuong(), b = DT.buoc();
    let h = `<div class="dau"><span class="ch">◆ ${c ? 'Chương ' + T.c + ' · ' + esc(c.ten) : 'Thiên Cơ'}</span><button data-tc="gon" title="Thu gọn">–</button></div>`;
    if (b) {
      h += `<b class="mt">${esc(b.ten)}</b><div class="c">${esc(b.cach)}</div>`;
      if (b.canh && CF.dich[b.canh]) h += '<div class="c">Thua thì làm lại được: học thêm võ, đột phá rồi quay lại.</div>';
      if (b.dk) { const [co, can] = b.dk(); h += `<div class="c">Tiến độ: <b>${b.nhan === 'nấc' ? 'nấc ' + co : co}/${can}</b></div>`; }
      const t = DT.dich();
      if (t) {
        const here = t.nut === S.node, dung = here && S.dd === t.dd;
        if (b.o || !here) h += `<div class="noi">📍 ${here ? (dung ? 'Ngay tại đây' : esc(ddTen(t.dd))) : esc(NODE[t.nut].ten) + ` · ${t.km} km, ${chuDuong(window.DG ? t.path.slice(1).reduce((s, b, i) => s + DG.kmDi(t.path[i], b), 0) : t.km)}`}</div>`;
        if (!here || b.canh || (b.o && !dung)) h += `<button data-tc="di">${dung ? 'Bắt đầu' : 'Đến đó'}</button>`;
      }
    } else if (c) h += `<b class="mt">Chờ đủ sức</b><div class="c">Chương «${esc(c.ten)}» mở ở nấc ${c.nac} (đang nấc ${S.nac}). Tu luyện rồi đột phá ở Hồ sơ (C) → Cảnh giới.</div>`;
    else h += '<b class="mt">Hết phần đã viết</b><div class="c">Tiếp tục rèn luyện và đi khắp Đại Dực.</div>';
    const p = phu();
    if (p) h += `<div class="phu"><span class="ch">Rèn luyện</span><b class="mt">${esc(p.d.ten)} (${p.co}/${p.d.so})</b><div class="c">${esc(p.d.cach)} Thưởng ${p.d.bac * Math.max(1, S.nac - 1)} bạc.</div></div>`;
    if (window.MNG) MNG.sap().forEach(s => { h += `<div class="phu c">${esc(s)}</div>`; });   // «Sắp có chuyện» (183 §3.9)
    return h;
  };
  DT.ve = () => {
    const o = document.getElementById('start');
    const an = !S.node || !S.ngay || (o && o.style.display !== 'none') || S.dang || UI.st.ngan || UI.st.bando || UI.st.pop || (UI.hoi && UI.hoi.dangMo && UI.hoi.dangMo());
    el.hidden = !!an; if (an) return;
    const T = st(); el.className = T.gon ? 'gon' : ''; const bb = DT.buoc();
    const h = T.gon ? `<span class="ch">◆ ${bb ? esc(bb.ten) : 'Mục tiêu'}</span>` : DT.html();
    if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
  };
  const ve0 = UI.ve;
  UI.ve = function () {
    try { DT.xet(); } catch (e) { console.error(e); }
    const r = ve0.apply(this, arguments);
    try {
      DT.ve();
      if (UI.st.bando) { const t = DT.dich(); document.querySelectorAll('.bm-n').forEach(g => g.classList.toggle('tc-dich', !!t && g.dataset.id === t.nut)); }
    } catch (e) { console.error(e); }
    return r;
  };
  if (UI.bd && UI.bd.ve) { const bv = UI.bd.ve; UI.bd.ve = function () { const r = bv.apply(this, arguments); try { DT.ve(); const t = DT.dich(); document.querySelectorAll('.bm-n').forEach(g => g.classList.toggle('tc-dich', !!t && g.dataset.id === t.nut)); } catch (e) { console.error(e); } return r; }; }
})();
