/* CẢNH THỬ (chỉ nạp khi URL có ?canh=MÃ): dựng sẵn tình huống để người dùng thử thẳng một cơ chế, khỏi chơi từ đầu. Danh sách bấm chọn: demo/thu.html.
   Khác ?hat=TÊN (bản lưu đông cứng, nap_hat.js): cảnh được dựng lại bằng code mỗi lần mở, nên code đổi thì cảnh không cũ.
   - Lưu vào khoá riêng canh_MÃ_ (luu.js), không đè ván thật. ?moi=1: dựng mới; không có thì nạp tiếp bản tự lưu của cảnh (F5 giữa chừng vẫn thử được).
   - Thêm cảnh: thêm một mục vào DS { ma, nhom, ten, lam: [việc cần thử], mong: [mong đợi], ep: tham số VAN.ep, dung(): dựng, kiem(): đúng tình huống chưa, mo(): bảng mở sẵn }.
     Rồi chạy: node tools/test/ca.js canh_thu '?dd=1' 0. Bước mới nào có cái để bấm thì thêm cảnh cho bước đó. */
(function () {
  'use strict';
  const C = window.CANH = { dang: null }, KQ = 'thanhha_canh_thu';
  const day = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); };
  // như người đã luyện tới nấc n: chỉ số gốc đầy ngưỡng, thanh của nấc ở pt %, có một tâm pháp, không thương tích
  const nac = (n, pt) => {
    S.nac = n; if (window.CS && S.cs) CS.BASE.forEach(b => { S.cs[b] = CS.F(n); });
    S.th = { tien: {}, nac: n }; TUH.thanhNac(n).forEach(t => { S.th.tien[t] = pt || 0; }); delete S.tht; S.thuong = []; S.tac_nghen = null; S.ay = null; S.dang = null; S.bac = 5000;
    const tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap'); S.kn[tp.id] = { tang: tp.so_tang || 1, td: 0 }; day();
  };
  const cho = (ten, mau, so) => themVat(ten, so || 1, mau), song = p => p && !p.vo && !p.chet;
  const tho = b => { const p = NPCS.find(q => song(q) && !(q.bt > 0) && thaiDo(q) !== 'thu_dich' && ((DATA.dia_diem[q.node] || {}).dia_diem || []).some(d => /(tiem_ren|xuong_che_tac)/.test(d.id))); NPCS.forEach(q => { if (q !== p && q.node === p.node) (q.ng = q.ng || {}).ren = 0; }); (p.ng = p.ng || {}).ren = NGHE.CF.nguong[b]; return p; };
  const noi = f => { for (const n of Object.keys(NODE)) for (const d of (DATA.dia_diem[n] || {}).dia_diem || []) { S.node = n; S.dd = d.id; if (f(d)) return d; } throw new Error('không tìm được nơi hợp'); };
  const viec = (k, d) => { const a = DD_ACT.find(x => x.k === k); a.run(d || (DATA.dia_diem[S.node].dia_diem || []).find(x => x.id === S.dd)); };
  const daoTu = () => { if (window.UI && UI.mo) { UI.st.tabHs = 'dao_tu'; if (UI.st.ngan !== 'hs') UI.mo('hs'); } };
  const thang = n => { for (let i = 0; i < n; i++) { S.dang = null; TH.thangQua(true); } S.dang = null; day(); };
  const quen = p => { TCG.themQuen(p.id, 100); };
  const N3 = 'PL-DR-T3-003', KH = 'Huyết Ngọc Bội (Trung)';

  // ngưỡng 50 %: mỗi trò một nấc
  const nguong = (ma, ten, n, them) => ({ ma: 'tro_' + ma.toLowerCase(), nhom: 'Trò nhỏ tu hành (6.11)', ten: `${ten} — ngưỡng 50 %, nấc ${n}`, lam: ['Bấm «Thử tay» chơi thử một lượt (không mất gì), rồi bấm «Vận công».', 'Thử cố ý chơi hỏng một lần. Bấm «Dựng lại» để chơi lại từ đầu.'].concat(them || []),
    mong: ['Khớp từ 90 % là Viên, từ 60 % là Đạt, dưới 60 % là Hỏng (mất 10 % ở thanh đang dừng).', 'Tay chạm chuẩn, chữ dễ hiểu, không quá khó hay quá dễ.'], dung() { nac(n, 50); }, mo() { THT.moi(); }, kiem: () => TUH.choNguong() && THT.troCua('ng') === ma });

  C.DS = [
    nguong('M1', 'Vòng sáng', 3, ['Đang chơi dở thì bấm F5: mở lại phải bị tính là Hỏng.']), nguong('M2', 'Kéo theo đường', 9, ['Thử đi tắt, vẽ bậy: phải bị đứt hoặc điểm thấp.']), nguong('M3', 'Giữ và nhả', 6), nguong('M5', 'Đánh tan hạt', 17), nguong('M6', 'Vẽ lại nét', 19),
    { ma: 'tro_m4', nhom: 'Trò nhỏ tu hành (6.11)', ten: 'Nối điểm màu — phá quan, nấc 15', lam: ['Bấm «Thử tay», nối từng cặp cùng hành, không cắt nhau, cố phủ kín lưới.', 'Rồi bấm «Vận công».'], mong: ['Nối đủ năm cặp là qua; phủ kín lưới thêm 30 điểm; xoá vẽ lại trừ 5.'], dung() { nac(15, 100); S.th.mg = true; S.tht = { dang: { cho: 'pq', nac: 15, lan: 0, pha: 'cho', k: THT.k(S, 'pq', {}), dan: '' } }; }, mo() { THT.ve(); }, kiem: () => !!THT.dang() && THT.troCua('pq') === 'M4' },
    { ma: 'luyen_hoa', nhom: 'Trò nhỏ tu hành (6.11)', ten: 'Luyện hoá vật, «Luôn tự vận»', lam: ['Trong Đạo tu, bấm luyện hoá một vật: ra bảng «Đánh tan hạt».', 'Bật ô «Luôn tự vận» cho luyện hoá, luyện vật thứ hai.'], mong: ['Tự vận nạp đủ, không rủi ro. Vận công: Hỏng nạp 70 %, Viên nạp 120 %. Mỗi lần mất đúng một vật.', 'Bật ô rồi thì không hỏi nữa.'], dung() { nac(3, 0); const v = TUH.dsVat(TUH.thanhNac(3)[0]).find(x => x.nap); S.tui[v.it.ten] = 6; }, mo: daoTu, kiem: () => TUH.dsVat(TUH.thanhNac(3)[0]).some(x => x.co && x.nap) },
    { ma: 'linh_ngo', nhom: 'Trò nhỏ tu hành (6.11)', ten: 'Lĩnh ngộ công pháp (vẽ lại nét)', lam: ['Bảng lĩnh ngộ đang chờ: thử tay rồi Vận công hoặc Tự vận.'], mong: ['Tự vận: lên tầng ngay. Vận công Hỏng: chưa lên, thanh lĩnh hội còn 90 %. Viên: tầng sau có sẵn 10 %.'], dung() { nac(3, 0); THT.nguoi = true; for (const k of Object.values(KN.BY)) { if (!((k.so_tang || 1) > 2 && KN.duTang(k, 2)) || S.kn[k.id]) continue; S.kn[k.id] = { tang: 1, td: 100 }; KN.leo(k, S.kn[k.id]); if (THT.phu()) return; delete S.kn[k.id]; } throw new Error('không có công pháp hợp'); }, mo() { THT.ve(); }, kiem: () => !!THT.phu() },
    { ma: 'pha_quan', nhom: 'Tu hành', ten: 'Phá quan 4 → 5 rồi chọn cải mệnh', lam: ['Trong Đạo tu, bấm «Phá quan», qua bảng thử thách.', 'Thành bán bộ thì tu tiếp (có sẵn vật) tới khi lên Nội Tức; chọn một trong ba thẻ cải mệnh.'], mong: ['Bế quan mất đúng một tháng rồi mới hiện bảng.', 'Hỏng thì bị thương, thử lại được.'], dung() { nac(4, 100); S.th.mg = true; TUH.thanhNac(4).concat(TUH.CF.quan[4].thanh).forEach(t => TUH.dsVat(t).filter(x => x.nap).slice(0, 1).forEach(x => { S.tui[x.it.ten] = 12; })); }, mo: daoTu, kiem: () => S.nac === 4 && !!TUH.duDieuKien() },
    { ma: 'cai_menh', nhom: 'Tu hành', ten: 'Chọn thẻ cải mệnh', lam: ['Đọc ba thẻ, chọn một. Thử «Để sau» rồi mở lại từ Đạo tu.', 'Xem bảng trần trong Hồ sơ → Chỉ số.'], mong: ['Bấm chọn xong phải hỏi chắc chắn, chọn rồi không đổi được.', 'Chỉ số tăng đúng như thẻ ghi.'], dung() { nac(5, 0); delete S.cm; CM.lenNac(4); }, mo() { CM.moHop(); }, kiem: () => CM.soCho() === 1 },

    { ma: 'pb_deo', nhom: 'Pháp bảo (6.5, 6.10)', ten: 'Đeo, tháo, so sánh pháp bảo', lam: ['Trong Túi, bấm «Xem» ở từng món, đeo, tháo, thay món đang đeo.', 'So khí huyết, chỉ số ở Hồ sơ trước và sau khi đeo.'], mong: ['Nấc 9 có hai ô. Đeo tốn 1 giờ tinh lực, tháo không tốn.', 'Bảng so sánh ghi đúng số trước → sau.'], dung() { nac(9, 0); S.tui = {}; S.tuiMau = {}; S.bau = []; [[KH, 'do'], [KH, 'trang'], ['Hổ Phách Hoàn (Trung)', 'vang'], ['Phản Chấn Kính (Trung)', 'tim'], ['Huyết Ngọc Bội (Sơ)', 'xanh']].forEach(x => { if (PB.cua(x[0])) cho(x[0], x[1]); }); }, mo() { UI.mo('tui'); }, kiem: () => PB.soO() === 2 && Object.keys(S.tui).filter(t => PB.cua(t)).length >= 3 },
    { ma: 'pb_tiem', nhom: 'Pháp bảo (6.5, 6.10)', ten: 'Mua pháp bảo ở tiệm rèn', lam: ['Mua một món, xem túi. Đóng, mở lại bảng.', 'Sang tháng rồi xem lại hàng.'], mong: ['Trừ đúng giá; món đã mua hết trong tháng; tháng sau đổi hàng.'], dung() { nac(9, 0); S.bac = 20000; noi(d => NPB.hangTiem(d).length && !KTE.chan(d) && !KTE.ddCH(d)); }, mo() { viec('mua_pb'); }, kiem: () => DD_ACT.find(a => a.k === 'mua_pb').ok(DATA.dia_diem[S.node].dia_diem.find(d => d.id === S.dd)) },
    { ma: 'pb_kho', nhom: 'Pháp bảo (6.5, 6.10)', ten: 'Đổi pháp bảo, công thức ở kho thế lực', lam: ['Đổi một món, đổi một công thức bằng cống hiến.'], mong: ['Trừ đúng cống hiến; hết suất tháng thì nút khoá, có ghi lý do.'], dung() { thang(1); nac(12, 0); const k = Object.keys(DATA.thu_the_luc).find(k => { if (!S.tgx.tl[k]) return false; S.thanh_vien = { [k]: true }; return NPB.hangCT(k).length && NPB.hangKho(k).some(x => x.con > 0); }); TLC.st(k).cap = 5; S.tgx.tl[k].bac = 1e6; S.ch[k] = 1000; C.k = k; }, mo() { NPB.moKho(C.k || Object.keys(S.thanh_vien)[0]); }, kiem: () => NPB.hangKho(C.k).some(x => x.con > 0) },
    { ma: 'pb_tho', nhom: 'Pháp bảo (6.5, 6.10)', ten: 'Thuê thợ rèn làm pháp bảo', lam: ['Thuê làm một món (đã có đủ nguyên liệu).'], mong: ['Nhận món ngay, mất nguyên liệu và tiền công. Thợ bậc 4 ra màu xanh hoặc tím.'], dung() { nac(9, 0); S.bac = 50000; const p = tho(4), c = CTC.SP[KH], NL = {}; DATA_HE.nguyen_lieu.forEach(n => { NL[n.id] = n.ten; }); S.node = p.node; S.dd = DATA.dia_diem[p.node].dia_diem.find(d => /(tiem_ren|xuong_che_tac)/.test(d.id)).id; cho(NL[c.nguyen_lieu_chinh], 'xanh', 6); c.nguyen_lieu_phu.forEach(z => cho(NL[z], undefined, 4)); }, mo() { viec('thue_pb'); }, kiem: () => DD_ACT.find(a => a.k === 'thue_pb').ok(DATA.dia_diem[S.node].dia_diem.find(d => d.id === S.dd)) },
    { ma: 'pb_dau_gia', nhom: 'Pháp bảo (6.5, 6.10)', ten: 'Đấu giá pháp bảo', lam: ['Ra giá ba món ở ba mức khác nhau, rồi sang tháng.'], mong: ['Bạc bị giữ khi ra giá. Sang tháng: thắng thì nhận món, trả không quá giá đã ra; thua thì nhận lại đủ bạc.'], dung() { nac(12, 0); S.bac = 1e6; const a = DD_ACT.find(x => x.k === 'dg_pb'); noi(d => a.ok(d) && !KTE.chan(d)); }, mo() { viec('dg_pb'); }, kiem: () => NPB.daugia().length > 0 },
    { ma: 'npc_do', nhom: 'NPC (6.9)', ten: 'NPC có cải mệnh, pháp bảo', lam: ['Mở thẻ người được nêu trong nhật ký: xem cải mệnh, đồ đang đeo.', 'Giao đấu với họ; muốn thì kết liễu để lấy đồ.'], mong: ['Đã quen thì thấy đủ, người lạ thì ghi «chưa rõ».', 'Kết liễu lấy được cả món đang đeo, đúng màu.'], dung() { nac(16, 0); const p = NPCS.find(q => song(q) && q.pb && q.cm && q.nac <= 11 && NODE[q.node] && (DATA.dia_diem[q.node] || {}).dia_diem); S.node = p.node; S.dd = npcLoc(p); quen(p); C.ghi = `Người cần xem: ${p.ten} (${p.cv}).`; C.p = p.id; }, mo() { UI.canh.noi(C.p); }, kiem: () => PBN.biet(NPCS[C.p]) && NPCS[C.p].node === S.node },

    ...[['tho_ren', 'Thợ rèn làng: giấy nợ lò'], ['duoc_dong', 'Dược đồng: thuế nặng'], ['toi_day', 'Con nhà tội đày: bắt phu']].map(([xt, ten]) => ({ ma: 'dau_van_' + xt, nhom: 'Đầu ván, thế giới', ten, ep: { hat: 12, xt, mn: true, du: true }, lam: ['Đang ở tháng 5. Đọc «Sắp có chuyện», rồi bấm sang tháng 6.', 'Thử từng cách giải quyết («Dựng lại» để thử cách khác).'], mong: ['Tháng 6 mối nguy xảy ra đúng như đã báo; mỗi cách có hậu quả riêng.'], dung() { thang(4); S.bac = Math.max(S.bac, 400); }, kiem: () => !!(S.mng && S.mng.m1) && S.xt === xt })),
    { ma: 'thu_hoan', nhom: 'Đầu ván, thế giới', ten: 'Thú hoạn', lam: ['Bấm «Hành động ở đây», tìm việc dẹp thú; thử đánh, làm rào, bán thuốc.'], mong: ['Mỗi việc tốn đúng công ghi trên nút; đánh thì đàn thú bớt đi.'], dung() { nac(9, 0); thang(1); S.node = N3; S.dd = 'hub'; const o = OT.O.filter(z => OT.bac(z.nut, N3, z.loai) !== null)[0]; S.yt[N3 + '|' + o.loai] = [6, o.nut]; OT.ver++; const e = SKT.gieo('BD-05', 'thu:' + N3, N3, 1); e.pha = 'dien_ra'; e.tp = TH.idx(); CO.quen(); S.tui[Object.keys(S.tui)[0]] = 3; }, kiem: () => !!THO.o(N3) },
    { ma: 'thien_tai', nhom: 'Đầu ván, thế giới', ten: 'Lũ lụt', lam: ['Bấm «Hành động ở đây», tìm việc cứu tế: phát gạo, góp công.'], mong: ['Trừ đúng bạc, tinh lực; mỗi việc một lần mỗi tháng.'], dung() { nac(9, 0); thang(1); S.node = N3; S.dd = 'hub'; const e = TAI.gieo('lu', N3, [N3, 'NODE_02']); e.pha = 'dien_ra'; e.tp = TH.idx(); CO.quen(); }, kiem: () => CO.co('thien_tai', { nut: N3 }) },
  ];
  C.tim = ma => C.DS.find(x => x.ma === ma);
  C.dung = ma => {   // dựng cảnh trên ván mới; trả true nếu đúng tình huống
    const c = C.tim(ma); if (!c) throw new Error('không có cảnh ' + ma); C.dang = c; C.ghi = ''; C.k = null; C.p = null;
    const giu = VAN.ep; VAN.ep = Object.assign({ hat: 1, lang: 0 }, c.ep && Object.assign({ lang: undefined }, c.ep)); try { VAN.vao({ hero: { id: 'hero', cv: 'Thợ rèn', gioi: 'nam', tuoi: 'lon', cdSeed: 0 } }); } finally { VAN.ep = giu; }
    AY.bom && AY.bom(); S.ay = null; S.dang = null; c.dung(); if (window.CO && CO.quen) CO.quen(); return !!c.kiem();
  };

  // ---------- phần chỉ chạy trong trang ----------
  const ma = (location.search.match(/[?&]canh=([a-z0-9_]+)/i) || [])[1]; if (!ma) return;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'), doc = () => { try { return JSON.parse(localStorage.getItem(KQ)) || {}; } catch (e) { return {}; } };
  const ghi = o => { const d = doc(); d[ma] = Object.assign({}, d[ma], o, { luc: Date.now() }); localStorage.setItem(KQ, JSON.stringify(d)); };
  let gon = false;
  const hop = document.createElement('div'); hop.id = 'canh_thu'; hop.style.cssText = 'position:fixed;left:8px;top:44px;z-index:1500;width:min(290px,44vw);max-height:calc(50vh - 50px);overflow:auto;background:#fffbe9;color:#2a2016;border:2px solid #a8321f;border-radius:8px;padding:8px 10px;font:14px/1.4 system-ui,sans-serif';
  const ve = () => {
    const c = C.tim(ma), k = doc()[ma] || {}, nut = (v, t) => `<button data-c="${v}" style="min-height:34px;padding:2px 10px;margin:2px 4px 2px 0;border:1px solid #8a7a5c;border-radius:6px;background:${k.kq === v ? '#e0a458' : '#fff'};color:#2a2016;cursor:pointer">${t}</button>`;
    hop.style.width = gon ? 'auto' : 'min(290px,44vw)';
    hop.innerHTML = gon ? nut('gon', 'Cảnh thử ▾') : `<div style="position:sticky;top:-8px;background:#fffbe9;padding:2px 0">${nut('gon', 'Thu nhỏ')}${nut('lai', 'Dựng lại')}${nut('ds', 'Danh sách')}</div><b>${esc(c.ten)}</b>${C.ghi ? `<p style="margin:4px 0">${esc(C.ghi)}</p>` : ''}<div style="margin-top:4px"><b>Làm</b><ol style="margin:2px 0;padding-left:20px">${c.lam.map(x => `<li>${esc(x)}</li>`).join('')}</ol><b>Mong đợi</b><ul style="margin:2px 0;padding-left:20px">${c.mong.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      ${nut('dat', 'Đạt')}${nut('loi', 'Có lỗi')}<br><textarea rows="2" placeholder="Ghi chú (tự lưu)" style="width:100%;box-sizing:border-box;font:inherit">${esc(k.ghi || '')}</textarea>`;
    const t = hop.querySelector('textarea'); if (t) { t.oninput = () => ghi({ ghi: t.value }); t.onkeydown = e => e.stopPropagation(); }
  };
  hop.onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const v = b.dataset.c; if (v === 'gon') gon = !gon; else if (v === 'lai') return moi(); else if (v === 'ds') { location.href = 'thu.html'; return; } else ghi({ kq: v }); ve(); };
  const url = m => { const u = new URL(location.href); if (m) u.searchParams.set('moi', '1'); else u.searchParams.delete('moi'); return u.href; };
  const moi = () => { location.href = url(true); };
  const bao = t => { document.body.insertAdjacentHTML('beforeend', `<div style="position:fixed;inset:auto 8px 8px 8px;z-index:4000;background:#a8321f;color:#fff;padding:8px;font:14px system-ui">${esc(t)}</div>`); };
  Promise.resolve(window.KLU && KLU.san).then(() => {
    const c = C.tim(ma); if (!c) return bao('Không có cảnh «' + ma + '».'); if (!(window.DD && DD.on)) return bao('Cảnh thử cần mở với ?dd=1.');
    try {
      if (!/[?&]moi=1(&|$)/.test(location.search) && LUU.info('auto') && !LUU.info('auto').bad) { C.dang = c; LUU.load('auto'); }
      else { const ok = C.dung(ma); document.getElementById('start').style.display = 'none'; LUU.show(); render(); LUU.save('auto'); history.replaceState(null, '', url(false)); if (!ok) bao('Cảnh dựng chưa đúng tình huống, báo Claude mã cảnh: ' + ma); if (C.ghi) log(C.ghi, 'a'); if (c.mo) c.mo(); render(); }
    } catch (e) { console.error(e); bao('Dựng cảnh lỗi: ' + e.message); }
    document.body.appendChild(hop); ve();
  });
})();
