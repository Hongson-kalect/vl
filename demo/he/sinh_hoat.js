/* SH — sinh hoạt, nơi chốn, mô phỏng theo hướng.
   Áp từ bản Thanh Hà Thành cũ (game/engine.js, thiet-ke.md Vòng 19–28): ăn ở hằng ngày (upkeep), đồng hồ trong ngày, chọn hướng cho mô phỏng (planList),
   chi phí đi kèm hướng, chán việc lặp lại (jobFatigue), thị trường nguyên liệu theo ngày (mktNoise + giới hạn hàng chợ), báo cáo mô phỏng có dòng thời gian.
   Thêm: nhà riêng (S.nha), bãi tập võ ở thôn, tịnh thất ở trấn, mua/bán nguyên liệu, rèn đồ, sửa tên văn phòng thế lực lộ mã.
   Mọi con số tạm nằm trong CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof DATA === 'undefined' || typeof DD_ACT === 'undefined') return;
  const SH = window.SH = {};
  const CF = {
    an: 0.003, anMin: 2, nhaGiam: 0.5, phong: 2,             // ăn ở/ngày = gia_base×an (tối thiểu anMin); ở nhà riêng ×nhaGiam; thuê phòng khách điếm = ăn ở × phong
    doiNgay: 2, doiHp: 0.06, doiSan: 0.12,                  // đói ≥ doiNgay ngày thì mất doiHp khí huyết/ngày, không xuống dưới doiSan
    chan: 0.15, chanTran: 0.35, chanNgay: 5,                // chán việc: mỗi lần làm trong chanNgay ngày gần nhất trừ chan thu nhập, thu nhập không dưới chanTran
    nl: 0.006, nlBan: 0.55, nlGioiHan: 6, nlDao: 0.15,       // giá nguyên liệu = gia_base×nl×(0,85–1,15 theo ngày); bán lại nlBan; chợ chỉ bán nlGioiHan/loại/ngày
    ren: 0.055, renVa: 0.6, renNL: 2,                       // rèn: thu gia_base×ren (thợ rèn ×1, người khác ×renVa), tốn renNL khoáng
    viecSim: 0.8, nhaTu: 1, ngoaiTu: 0.6,                    // mô phỏng làm việc kiếm 80% một buổi thật/ngày; tĩnh toạ ngoài nhà/nơi tu luyện chỉ ×0,6
    thuNgay: 0.12, thuHp: 0.08, nghiHp: 0.1,                // hái thuốc: 12%/ngày gặp thú nhỏ mất 8% khí huyết; dưỡng thương hồi thêm 10%/ngày
    tinChi: 2, tinXs: 0.45,                                  // nghe ngóng: chi quaGia×tinChi/ngày... (đặt hệ số), 45%/ngày ra tin
    dungHp: 0.3,                                             // mô phỏng tự dừng khi khí huyết dưới 30% (trừ hướng dưỡng thương, trừ chế độ "đến khi gục")
    // --- mô phỏng: phí một lần + áp lực sinh tồn (thiet-ke.md Vòng 10–11, 22b) ---
    phiHs: 6, phiNac: 0.12, toiDa: 120,                      // phí một lần = quaGia×phiHs×(1+phiNac×(nấc−1)); chế độ "đến khi gục" tối đa toiDa ngày
    sauCoBan: 14, sauDai: 4, kvBase: 55, kvHoi: 2,           // độ sâu = sauCoBan + sauDai×đại cảnh giới; khí vận gốc; ngoài mô phỏng hồi kvHoi/ngày
    pmaxA: 36, pmaxB: 3,                                     // khí vận tụt tối đa pmax = pmaxA − pmaxB×đại; trừ = pmax×(ngày/độ sâu)², trần pmax+10
    pk: 0.004, pkF: 0.07, pkChuY: 0.03, pkThu: 0.02,         // xác suất phục kích/ngày = pk + pkF×f² + chú ý/100×pkChuY + thù hận cao nhất/100×pkThu (f = khí vận tụt/trần)
    chet: 0.3, chetF: 0.35, kvChet: 8,                       // thua phục kích: chết với xác suất chet+chetF×f; chết thì mô phỏng dừng, GIỮ NGUYÊN thành quả, mất kvChet khí vận
    tagManh: 1.4, chan4: 0.25, ngauNhien: 0.6, canNghi: 2.5, // mô phỏng theo tag: điểm việc = nền tính cách (+tagManh cho hướng đã chọn) − chan4×số lần làm trong 4 ngày + ngẫu nhiên; khí huyết <45% thì dưỡng thương +canNghi
    thuHan: 0.3, thuHanF: 1.5,                               // thù hận với thế lực nơi đang ở: +thuHan+thuHanF×f mỗi ngày mô phỏng
    chuY: 0.5, chuYF: 1.2, chuYHao: 1.5, themHao: 1.2,       // thiên đạo chú ý trong mô phỏng/ngày; hao chú ý, hao thèm muốn/ngày
    chuMua: 12, themLai: 6, themNguong: 30, themXs: 0.12     // mua nhiều → chú ý; lãi đậm → thèm muốn; từ themNguong bị chặn đường với xác suất themXs/ngày
  };
  SH.CF = CF;
  const gb = () => DATA.gia_base[dai(S.nac)];
  const tim = k => DD_ACT.find(a => a.k === k);
  const ddList = () => ((DATA.dia_diem && DATA.dia_diem[S.node]) || { dia_diem: [] }).dia_diem.filter(d => d.hien !== 'an' || (S.dd_lo && S.dd_lo[S.node + ':' + d.id]));
  const coAct = k => { const a = tim(k); return a ? ddList().find(d => a.ok(d)) : null; };
  const hh = (ngay, node, k) => { let h = 2166136261; const s = ngay + '|' + node + '|' + k; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const chuTam = () => { if (window.NV) NV.dam(); return S.kn_tu && S.kn && S.kn[S.kn_tu] ? S.kn_tu : ((S.kn_van || [])[0] || Object.keys(S.kn || {})[0] || null); };

  // ---------- dữ liệu: sửa tên lộ mã, thêm nơi chốn ----------
  SH.bomDuLieu = () => {
    if (SH._b) return; SH._b = true;
    Object.keys(DATA.dia_diem || {}).forEach(id => {
      const k = DATA.dia_diem[id]; if (!k || !k.dia_diem) return; const ids = k.dia_diem.map(d => d.id);
      k.dia_diem.forEach(d => { if (d.id.indexOf('vp:') === 0 && /[A-Z]{1,2}\d?-?\d/.test(d.ten)) { const f = DATA.thu_the_luc[d.id.slice(3)]; if (f && f.ten) d.ten = 'Văn phòng ' + f.ten; } });
      if (k.khuon === 'thon' && ids.indexOf('bai_tap') < 0) k.dia_diem.push({ id: 'bai_tap', ten: 'Bãi tập võ', nhom: 'tu', chuc_nang: 'Sân đất trống của làng: tập đòn, đấu tập với người trong làng', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.25 });
      if (k.khuon === 'thon' && ids.indexOf('phuong_thi') < 0) k.dia_diem.push({ id: 'phuong_thi', ten: 'Chợ làng', nhom: 'dv', chuc_nang: 'Mua bán nhỏ: dược liệu, khoáng liệu, thuốc cầm máu', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.2 });
      if (k.khuon === 'tran' && !ids.some(i => /noi_tu_luyen/.test(i))) k.dia_diem.push({ id: 'noi_tu_luyen', ten: 'Tịnh thất ngoại thành', nhom: 'tu', chuc_nang: 'Nơi yên tĩnh để tĩnh toạ', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.5 });
    });
  };
  SH.bomNha = () => {
    if (!S.nha && S.hero) S.nha = S.node; if (!S.nha || !DATA.dia_diem[S.nha]) return; const l = DATA.dia_diem[S.nha].dia_diem;
    if (S.vai === 'Thợ rèn' && !l.some(d => d.id === 'tiem_ren')) l.push({ id: 'tiem_ren', ten: 'Lò rèn của bạn', nhom: 'dv', chuc_nang: 'Lò rèn nhà bạn: rèn đồ sắt, mua khoáng liệu', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.1 });
    if (!l.some(d => d.id === 'nha_rieng')) l.push({ id: 'nha_rieng', ten: 'Nhà của bạn', nhom: 'dv', chuc_nang: 'Nghỉ miễn phí, ăn ở rẻ, tĩnh toạ', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.1 });
  };
  SH.bomDuLieu();

  // ---------- ăn ở hằng ngày (từ upkeep của bản cũ) ----------
  SH.sum = { an: 0, doi: 0 };
  SH.an = () => Math.max(CF.anMin, Math.round(gb() * CF.an));
  SH.anNgay = () => S.node === S.nha ? Math.max(1, Math.round(SH.an() * CF.nhaGiam)) : SH.an();
  // chú ý (m.watch) và thèm muốn (m.covet) của bản cũ, ẩn khỏi giao diện: S.chu_y, S.them
  SH.chuY = d => { S.chu_y = Math.max(0, Math.min(100, (S.chu_y || 0) + d)); };
  SH.them = d => { S.them = Math.max(0, Math.min(100, (S.them || 0) + d)); };
  SH.heSoGia = () => 1 + 0.1 * Math.min(1, (S.chu_y || 0) / 60);      // người bán nâng giá tới 10% khi bị chú ý
  SH.themLai = lai => { const q = quaGia(); if (lai > q * CF.themLai) SH.them(Math.min(30, (lai - q * CF.themLai) / (q * 1.8) * (1 + (S.chu_y || 0) / 60))); };
  SH.chanDuong = () => {      // kẻ tham chặn đường khi thèm muốn cao
    log('Có kẻ tham thấy bạn làm ăn lãi lớn nên chặn đường đòi chia.', 'b');
    const b = battle('de', 'kẻ chặn đường', Math.max(1, S.nac));
    if (b.win) { SH.them(-15); log('Đánh lui kẻ chặn đường.', 'g'); } else { const m = Math.round(S.bac * 0.2); S.bac -= m; SH.them(-20); log(`Thua, bị lấy ${m} bạc.`, 'b'); }
  };
  SH.sinhHoat = () => {
    if (!S.hero || SH.mp) return;             // đang mô phỏng thì chỉ tính phí một lần lúc bắt đầu
    if ((S.khi_van || 0) < CF.kvBase) S.khi_van = Math.min(CF.kvBase, (S.khi_van || 0) + CF.kvHoi);
    SH.chuY(-CF.chuYHao); SH.them(-CF.themHao);
    if (!window.AY && (S.them || 0) >= CF.themNguong && rK("sh_them") < CF.themXs && !S.dang) SH.chanDuong();   // có AY thì kẻ tham tự ra tay theo tính cách (he/an_y.js)
    const c = SH.anNgay();
    if (S.bac >= c) { S.bac -= c; S.doi = 0; SH.sum.an += c; log(`Ăn ở trong ngày: −${c} bạc${S.node === S.nha ? ' (ở nhà)' : ''}.`, 'm'); return; }
    S.doi = (S.doi || 0) + 1; SH.sum.doi++; const m = mx('khi_huyet');
    if (S.bac > 0) { SH.sum.an += S.bac; S.bac = 0; }
    log(`Bạn không còn bạc để ăn (đói ${S.doi} ngày).`, 'b');
    if (S.doi >= CF.doiNgay) { S.hp = Math.max(Math.round(m * CF.doiSan), S.hp - Math.round(m * CF.doiHp)); log('Đói lả, mất sức.', 'b'); }
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { for (let i = 0; i < n; i++) { nq(1, nosim); SH.sinhHoat(); } };

  // ---------- chán việc lặp lại (jobFatigue) ----------
  SH.met = k => { const l = (S.vlog || []).filter(x => x.k === k && S.ngay - x.n < CF.chanNgay).length; return Math.max(CF.chanTran, 1 - CF.chan * l); };
  SH.ghiViec = k => { S.vlog = (S.vlog || []).filter(x => S.ngay - x.n < 10).concat([{ k, n: S.ngay }]); };
  const canMet = k => { const a = tim(k); if (!a) return; const r0 = a.run; a.run = function (d) { const b0 = S.bac, r = r0.apply(this, arguments), dl = S.bac - b0; if (dl > 0) { const m = SH.met(k); if (m < 1) { S.bac = b0 + Math.round(dl * m); log(`Làm mãi một việc nên chán: thu giảm ${Math.round((1 - m) * 100)}%.`, 'm'); } SH.ghiViec(k); } return r; }; };

  // ---------- thị trường nguyên liệu ----------
  const NLN = { duoc_lieu: 'dược liệu', khoang: 'khoáng liệu' };
  SH.chao = nhom => {
    const d = dai(S.nac), ds = DATA.nguyen_lieu[nhom + '|' + d] || [], h = hh(S.ngay, S.node, nhom), ten = ds.length ? ds[Math.floor(h * ds.length) % ds.length] : 'Nguyên liệu lạ';
    const gia = Math.max(2, Math.round(gb() * CF.nl * (0.85 + 0.3 * hh(S.ngay, S.node, nhom + 'g')) * SH.heSoGia())), da = (S.cho && S.cho[S.node + '|' + nhom + '|' + S.ngay]) || 0;
    return { ten, gia, con: Math.max(0, CF.nlGioiHan - da) };
  };
  SH.mua = (nhom, sl) => {
    const o = SH.chao(nhom); let n = Math.min(sl || 1, o.con); if (n <= 0) { log('Hôm nay chợ hết hàng loại này.', 'b'); return 0; } n = Math.min(n, Math.floor(S.bac / o.gia)); if (n <= 0) { log(`Không đủ bạc (${o.gia} bạc/cái).`, 'b'); return 0; }
    S.bac -= n * o.gia; SH.chuY(Math.min(30, n * o.gia / CF.chuMua)); themVat(o.ten, n); S.cho = S.cho || {}; const k = S.node + '|' + nhom + '|' + S.ngay; S.cho[k] = (S.cho[k] || 0) + n; log(`Mua ${o.ten} x${n} (${n * o.gia} bạc).`, 'g'); return n;
  };
  const gtri = ten => { for (const k of Object.keys(DATA.nguyen_lieu)) { if (DATA.nguyen_lieu[k].indexOf(ten) >= 0) { const d = +k.split('|')[1]; return Math.round(DATA.gia_base[d] * CF.nl * CF.nlBan); } } return 0; };
  SH.laNL = ten => gtri(ten) > 0;
  SH.ban = () => { let t = 0, n = 0; Object.keys(S.tui).forEach(k => { const v = gtri(k); if (v > 0) { t += v * S.tui[k]; n += S.tui[k]; delete S.tui[k]; } }); if (!n) { log('Trong túi không có nguyên liệu để bán.', 'm'); return 0; } S.bac += t; SH.themLai(t); log(`Bán ${n} nguyên liệu: +${t} bạc.`, 'g'); return t; };
  SH.soKhoang = () => Object.keys(S.tui).filter(k => (DATA.nguyen_lieu['khoang|1'].concat(DATA.nguyen_lieu['khoang|2'] || [], DATA.nguyen_lieu['khoang|3'] || [], DATA.nguyen_lieu['khoang|4'] || [], DATA.nguyen_lieu['khoang|5'] || [])).indexOf(k) >= 0);
  SH.demKhoang = () => SH.soKhoang().reduce((t, k) => t + S.tui[k], 0);
  SH.dungKhoang = n => { let c = n; SH.soKhoang().forEach(k => { while (c > 0 && S.tui[k] > 0) { themVat(k, -1); c--; } }); };
  SH.ren = () => {
    if (SH.demKhoang() < CF.renNL) { log(`Cần ${CF.renNL} khoáng liệu để rèn (mua ở tiệm rèn hoặc chợ).`, 'b'); return false; }
    SH.dungKhoang(CF.renNL); const v = Math.round(gb() * CF.ren * (S.vai === 'Thợ rèn' ? 1 : CF.renVa)); S.bac += v; SH.themLai(v); log(`Rèn xong một mẻ đồ sắt, bán được ${v} bạc.`, 'g'); return true;
  };

  // ---------- hành động địa điểm ----------
  const tapOk = tim('tap'); if (tapOk) { const o = tapOk.ok; tapOk.ok = d => o(d) || ddRe(d, /^bai_tap/); }
  const nghiA = tim('nghi'); if (nghiA) { const r0 = nghiA.run; nghiA.label = 'Nghỉ 1 ngày (thuê phòng)'; nghiA.run = function () { const c = SH.an() * CF.phong; const t = Math.min(S.bac, c); S.bac -= t; if (t) log(`Tiền phòng: −${t} bạc.`, 'm'); return r0.apply(this, arguments); }; }
  canMet('viec');
  DD_ACT.push(
    { k: 'nghi_nha', ok: d => d.id === 'nha_rieng', label: 'Ngủ một đêm ở nhà', tip: 'Miễn tiền phòng, ăn ở rẻ một nửa, hồi thêm 4% khí huyết', gio: 0, run: () => { nghi(1); S.hp += Math.round(mx('khi_huyet') * 0.04); clampS(); render(); } },
    { k: 'luyen_nha', ok: d => d.id === 'nha_rieng', label: 'Tĩnh toạ tại nhà (3 giờ)', tip: 'Tu kĩ năng đang chú tâm (tĩnh toạ), hồi nội lực', gio: 3, cd: true, run: () => { const a = tim('luyen'); if (a) a.run({ id: 'noi_tu_luyen', ten: 'Nhà', nhom: 'tu' }); } },
    { k: 'mua_duoc', ok: d => ddRe(d, /(duoc_cac|phuong_thi|^cho_|duoc_vien|duoc_vuong)/), label: () => { const o = SH.chao('duoc_lieu'); return `Mua ${o.ten} · ${o.gia} bạc/cái (còn ${o.con})`; }, tip: 'Dược liệu theo giá ngày; chợ chỉ bán số lượng có hạn mỗi ngày', gio: 0.25, run: () => SH.mua('duoc_lieu', 1) },
    { k: 'mua_khoang', ok: d => ddRe(d, /(tiem_ren|phuong_thi|^cho_|kho_khoang|lo_duc|xuong_che_tac)/), label: () => { const o = SH.chao('khoang'); return `Mua ${o.ten} · ${o.gia} bạc/cái (còn ${o.con})`; }, tip: 'Khoáng liệu để rèn đồ; giá theo ngày', gio: 0.25, run: () => SH.mua('khoang', 1) },
    { k: 'mua_khoang3', ok: d => ddRe(d, /(tiem_ren|kho_khoang|lo_duc|xuong_che_tac)/), label: 'Mua 3 khoáng liệu hôm nay', tip: 'Mua gom 3 cái', gio: 0.25, run: () => SH.mua('khoang', 3) },
    { k: 'ban_nl', ok: d => ddRe(d, /(duoc_cac|phuong_thi|^cho_|duoc_vien|tiem_ren|kho_khoang|hac_thi)/), label: 'Bán nguyên liệu trong túi', tip: 'Thu lại khoảng nửa giá chợ', gio: 0.25, run: () => SH.ban() },
    { k: 'ren', ok: d => ddRe(d, /(tiem_ren|lo_duc|lo_ren)/), label: () => `Rèn đồ sắt (4 giờ) · cần ${CF.renNL} khoáng, có ${SH.demKhoang()}`, tip: 'Biến khoáng liệu thành đồ sắt bán cho tiệm; thợ rèn kiếm hơn người ngoài', gio: 4, cd: true, run: () => { SH.ren(); } }
  );
  canMet('ren');

  // ---------- hướng mô phỏng (planList của bản cũ, rút gọn cho demo) ----------
  const bacBuoc = f => { const b0 = S.bac; f(); return S.bac - b0; };
  const HUONG = [
    { id: 'tu_luyen', ten: 'Tĩnh toạ tu luyện', mo: 'Ngồi thiền tu kĩ năng đang chú tâm, hồi nội lực, tích luỹ đột phá. Không kiếm bạc.',
      ok: () => ({ ok: true }), chi: () => 0, thu: () => 'không',
      ngay: () => { const a = tim('luyen'), dd = coAct('luyen'), tot = !!dd || S.node === S.nha; if (!a) return 'không có chỗ tu';
        const d = dd || { id: 'noi_tu_luyen', ten: 'Nhà', nhom: 'tu' }; a.run(d); if (tot) a.run(d); return tot ? 'ngồi thiền hết ngày' : 'ngồi thiền ngoài trời (chỉ được nửa ngày, không nơi yên tĩnh)'; } },
    { id: 'hai_thuoc', ten: 'Hái thuốc, thu nguyên liệu', mo: 'Vào bãi ngoài hái dược liệu, thu nguyên liệu mang về (bán ở chợ). Có thể gặp thú nhỏ.',
      ok: () => coAct('ngoai') ? { ok: true } : { ok: false, ly: 'nơi này không có bãi để thu nguyên liệu' }, chi: () => 0, thu: () => 'nguyên liệu (bán lại ~55% giá)',
      ngay: () => { const n = 1 + (rnd() < 0.5 ? 1 : 0); for (let i = 0; i < n; i++) ddLoot(pick(['duoc_lieu', 'duoc_lieu', 'khoang']), 'Thu hoạch'); let s = `thu ${n} nguyên liệu`; if (rnd() < CF.thuNgay) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * CF.thuHp)); s += '; gặp thú nhỏ, bị thương nhẹ'; log('Gặp thú nhỏ ở bãi ngoài, bị thương nhẹ.', 'b'); } return s; } },
    { id: 'hoc_vo', ten: 'Luyện võ, học hỏi', mo: 'Tập đòn ở bãi tập/võ quán, nghe giảng: tu kĩ năng đang chú tâm (tốn thể lực).',
      ok: () => !chuTam() ? { ok: false, ly: 'chưa có kĩ năng chú tâm (xin bí kíp ở nhà trưởng thôn / võ quán)' } : (coAct('tap') || coAct('hoc')) ? { ok: true } : { ok: false, ly: 'nơi này không có bãi tập hay thầy giảng' }, chi: () => 0, thu: () => 'tầng kĩ năng',
      ngay: () => { const t = coAct('tap'), h = coAct('hoc'); if (t && S.tl >= mx('the_luc') * 0.3) { tim('tap').run(t); return 'luyện tập ở ' + t.ten; } if (h) { tim('hoc').run(h); return 'nghe giảng'; } S.tl = Math.min(mx('the_luc'), S.tl + Math.round(mx('the_luc') * 0.15)); return 'thể lực cạn, nghỉ lấy sức'; } },
    { id: 'nghi_duong', ten: 'Dưỡng thương, nghỉ ngơi', mo: 'Nằm nghỉ dưỡng sức, hồi khí huyết nhanh và rút ngắn thương thế. Ăn ở rẻ nếu ở nhà.',
      ok: () => ({ ok: true }), chi: () => 0, thu: () => 'hồi sức',
      ngay: () => { S.hp += Math.round(mx('khi_huyet') * CF.nghiHp); S.nc += Math.round(mx('noi_cong') * 0.1); S.tam += Math.round(mx('tam_luc') * 0.1); clampS(); ap({ loai: 'giam_thuong_the', ngay: 1 }, null); return 'nghỉ dưỡng'; } },
    { id: 'nghe_ngong', ten: 'Nghe ngóng tin tức', mo: 'Đi quán, chợ hỏi chuyện: lộ nơi kín, biết thêm người trong vùng. Tốn bạc mỗi ngày.',
      ok: () => ({ ok: true }), chi: () => quaGia() * CF.tinChi / 4, thu: () => 'tin tức',
      ngay: () => { const c = Math.round(quaGia() * CF.tinChi / 4); S.bac = Math.max(0, S.bac - c); let s = `nghe ngóng (−${c} bạc)`; const tg = window.TTR && TTR.tinGia(); if (tg) { log(tg, 'a'); s += '; ' + tg.replace(/^Tin giá: /, 'tin giá: '); } else if (rnd() < CF.tinXs) { const an = ddList().filter(x => x.hien === 'an' && !S.dd_lo[S.node + ':' + x.id]); if (an.length) { const x = pick(an); S.dd_lo[S.node + ':' + x.id] = true; themTin({ t: `Nghe nói có nơi kín: ${x.ten}.`, nguon: 'nghe_ngong', ro: true, node: S.node }); log(`Nghe ngóng: có nơi kín tên ${x.ten}.`, 'a'); s += '; lộ nơi kín ' + x.ten; } else { const p = pick(NPCS.filter(q => !q.vo && q.node === S.node)); if (p) { themTin({ t: `Ở đây: ${p.ten} (${p.cv}) đáng để ý.`, nguon: 'nghe_ngong', ro: true, node: S.node }); s += '; biết thêm về ' + p.ten; } } } return s; } },
    { id: 'giao_du', ten: 'Giao du, kết bạn', mo: 'Trò chuyện, uống trà với người trong vùng: tăng hảo cảm, quen mặt (người quen cũng dễ nhận ra bạn tiến nhanh).',
      ok: () => NPCS.some(q => !q.vo && q.node === S.node && !q.bt) ? { ok: true } : { ok: false, ly: 'ở đây không có ai để giao du' }, chi: () => 0, thu: () => 'hảo cảm',
      ngay: () => { const ps = NPCS.filter(q => !q.vo && q.node === S.node && !q.bt); if (!ps.length) return 'không gặp ai'; const p = pick(ps), tc = S.tinh_cach || [];
        const d = 1 + (tc.includes('trong_nghia') || tc.includes('nhan_tu') ? 1 : 0) + (p.tinh.includes('da_nghi') ? -1 : 0); p.hc += Math.max(0, d); p.gap = (p.gap || 0) + 1;
        let s = `trò chuyện với ${p.ten} (${p.cv})`; if (rnd() < 0.2) { const o = NPCS.filter(q => !q.vo && q.node === p.node && q.id !== p.id); const x = o.length ? pick(o) : null; if (x) { themTin({ t: `${p.ten} kể về ${x.ten}: ${REL_T[relOf(p, x)] || 'xa lạ'}.`, nguon: 'npc', ro: true, node: S.node }); s += '; nghe chuyện về ' + x.ten; } } return s; } },
    // --- hướng đặc biệt: KHÔNG đặt tag, nhân vật đi theo mạch riêng ---
    { id: 'su_kien', dacBiet: true, ten: 'Theo sự kiện đang diễn ra', mo: 'Tự đi tiếp các bước của sự kiện; gặp lựa chọn thì tự chọn theo tính cách. Dừng khi xong, thua trận hoặc thiếu vật phẩm.',
      ok: () => S.dang ? { ok: true } : { ok: false, ly: 'không có sự kiện đang diễn ra' }, chi: () => 0, thu: () => 'tiến độ sự kiện', ngay: () => SH.evNgay() },
    { id: 'bi_canh', dacBiet: true, khongNguoi: true, ten: 'Thâm nhập bí cảnh, nơi hiểm', mo: 'Vào sâu nơi hiểm trong vùng mỗi ngày: đánh hung thú, nhặt nguyên liệu quý; thấp máu thì dùng thuốc hoặc nghỉ trong hang. Không ai tìm tới được.',
      ok: () => coAct('tham_hiem') ? { ok: true } : { ok: false, ly: 'nơi này không có bí cảnh / chỗ hiểm để thâm nhập' }, chi: () => 0, thu: () => 'nguyên liệu quý',
      ngay: () => { const d = coAct('tham_hiem'), a = tim('tham_hiem'), r = []; for (let i = 0; i < 2; i++) { if (S.hp < mx('khi_huyet') * 0.5) { if (S.tui['Thuốc cầm máu']) { dung('Thuốc cầm máu'); r.push('dùng thuốc cầm máu'); } else { S.hp += Math.round(mx('khi_huyet') * 0.1); clampS(); r.push('nghỉ lấy sức trong hang'); break; } } a.run(d); r.push('thám hiểm ' + d.ten); } return r.join(', '); } }
  ];
  SH.HUONG = HUONG;
  // nền tính cách cho từng việc (như p.nen của NPC); tính cách người chơi S.tinh_cach chỉnh thêm; hướng đã chọn = một tag mạnh
  const NEN = { tu_luyen: 0.8, hoc_vo: 0.7, hai_thuoc: 0.5, nghi_duong: 0.3, nghe_ngong: 0.35, giao_du: 0.45 };
  const TC = { chinh_truc: { tu_luyen: 0.2 }, tham_lam: { hai_thuoc: 0.35 }, nhat_gan: { nghi_duong: 0.3, hai_thuoc: -0.2 }, trong_nghia: { giao_du: 0.3 }, da_nghi: { giao_du: -0.25, nghe_ngong: 0.2 }, hieu_chien: { hoc_vo: 0.4 }, nhan_tu: { giao_du: 0.25 }, to_mo: { nghe_ngong: 0.35, hai_thuoc: 0.15 } };
  SH.nen = huong => { const o = Object.assign({}, NEN); (S.tinh_cach || []).forEach(t => Object.keys(TC[t] || {}).forEach(k => o[k] += TC[t][k])); if (o[huong] != null) o[huong] += CF.tagManh; return o; };
  SH.chonViec = st => {   // như npcSim: điểm = nền + ngẫu nhiên − chán; máu thấp thì dưỡng thương
    const nen = SH.nen(st.h.id), gan = st.lich.slice(-4); let best = null, bv = -1e9;
    HUONG.forEach(h => { if (h.dacBiet || nen[h.id] == null || !h.ok().ok) return; let v = nen[h.id] + rnd() * CF.ngauNhien - CF.chan4 * gan.filter(x => x === h.id).length; if (h.id === 'nghi_duong' && S.hp < mx('khi_huyet') * 0.45) v += CF.canNghi; if (v > bv) { bv = v; best = h; } });
    return best || HUONG.find(h => h.id === 'nghi_duong');
  };
  // sự kiện: đi tiếp các bước như "Tua nhanh"; lựa chọn tự chọn theo tính cách
  SH.chonLC = ops => {
    const tc = S.tinh_cach || [], c = t => tc.includes(t) ? 1 : 0; let best = ops[0], bv = -1e9;
    ops.forEach(o => {
      const t = String(o.nhan || '').toLowerCase(); let v = rnd() * 0.3;
      if (o.an_toan) v += c('nhat_gan') + 0.5 * c('da_nghi');
      if (o.kiem_tra_khi_van || o.xac_suat_co_so !== undefined) v += 0.8 * c('hieu_chien') + 0.5 * c('to_mo') + 0.4 * c('tham_lam') - 0.8 * c('nhat_gan');
      if (/giúp|cứu|tha |tha$|che chở|bảo vệ/.test(t)) v += 0.8 * (c('nhan_tu') + c('trong_nghia'));
      if (/giết|cướp|đoạt|lấy hết|chiếm/.test(t)) v += 0.6 * c('tham_lam') - 0.8 * (c('chinh_truc') + c('nhan_tu'));
      if (/đánh|chiến|thách|xông/.test(t)) v += 0.7 * c('hieu_chien') - 0.5 * c('nhat_gan');
      if (/bỏ đi|rời|từ chối|lánh/.test(t)) v += 0.5 * c('nhat_gan') + 0.3 * c('da_nghi');
      if (/hỏi|dò|xem|điều tra/.test(t)) v += 0.5 * c('to_mo');
      if (v > bv) { bv = v; best = o; }
    });
    return best;
  };
  SH.evNgay = () => {
    const ng0 = S.ngay, r = [], st = SH.mp; let g = 0;
    while (S.dang && S.ngay === ng0 && g++ < 30) {
      const dd = S.dang;
      if (dd.bat) { if (!dd.bat.win) { st.stop = 'thua trận trong sự kiện'; break; } const nx = dd.bat.next; dd.bat = null; if (dd.bat_kind === 'pk') { dd.bat_kind = null; continue; } tiep(nx); continue; }
      if (dd.step === '__lap') { const kq = evCua(dd).ket_qua; if (kq.kieu === 'co_dinh') apAll(kq.thuong, evCua(dd)); else { const o = SH.chonLC(kq.lua_chon || []); if (o) { r.push('chọn «' + o.nhan + '»'); apAll(chay(o), evCua(dd)); resolvePk(); } } finish(true); break; }
      const s = stepOf(evCua(dd), dd.step); if (!s) break;
      if (s.loai === 'lua_chon' && s.yeu_cau && s.yeu_cau.lua_chon) { const o = SH.chonLC(s.yeu_cau.lua_chon); r.push('chọn «' + o.nhan + '»'); log(`Tự chọn theo tính cách: ${o.nhan}.`, 'a'); apAll(chay(o), evCua(dd)); resolvePk(); tiep(o.tiep !== undefined ? o.tiep : s.tiep); continue; }
      if (s.loai === 'nop_vat') { const vt = vatTen(s.yeu_cau.vat_pham); if ((S.tui[vt] || 0) >= s.yeu_cau.so) { themVat(vt, -s.yeu_cau.so); apAll(s.thuong_buoc, evCua(dd)); tiep(s.tiep); continue; } st.stop = 'thiếu ' + vt; break; }
      if (s.loai === 'chien_dau') { apAll(s.thuong_buoc, evCua(dd)); const b = battle(s.yeu_cau.do_kho, 'kẻ địch'); r.push(b.win ? 'thắng trận' : 'thua trận'); if (!b.win) { dd.bat = b; dd.bat.next = s.tiep; st.stop = 'thua trận trong sự kiện'; break; } tiep(s.tiep); continue; }
      if (s.loai === 'mo_khu') moKhu(s.yeu_cau && s.yeu_cau.khu_do_su_kien);
      apAll(s.thuong_buoc, evCua(dd));
      if (s.loai === 'den_vi_tri') { r.push('đi tới nơi'); ngayQua(Math.max(1, Math.round((s.vi_tri && s.vi_tri.ban_kinh_km || 4) / 4)), true); }
      if (s.loai === 'cho') { r.push('chờ'); ngayQua(s.thoi_gian_ngay || 1, true); }
      if (s.loai === 'ket_thuc') { tiep(null); break; }
      tiep(s.tiep);
    }
    if (!S.dang) { r.push('sự kiện kết thúc'); if (!st.stop) st.stop = 'sự kiện đã xong'; }
    return r.join(', ') || 'theo sự kiện';
  };
  const hOf = id => HUONG.find(h => h.id === id) || HUONG[0];

  // ---------- chạy mô phỏng ----------
  let bao = null; SH.bao = () => bao;
  SH.phi = () => Math.round(quaGia() * CF.phiHs * (1 + CF.phiNac * (S.nac - 1)));     // phí một lần, tăng theo cảnh giới
  SH.sau = () => CF.sauCoBan + CF.sauDai * dai(S.nac);                                  // độ sâu: số ngày để khí vận tụt tới trần
  SH.pmax = () => Math.max(8, CF.pmaxA - CF.pmaxB * dai(S.nac));
  // n = 0: "đến khi gục" (chạy tới khi bạn dừng hoặc chết, tối đa toiDa ngày, không tự dừng vì khí huyết thấp)
  SH.bat = (n, hid) => {
    const h = hOf(hid), k = h.ok(); if (S.dang && h.id !== 'su_kien') return { err: 'Đang trong sự kiện: chọn hướng «Theo sự kiện», hoặc hoàn tất / bỏ sự kiện.' }; if (!k.ok) return { err: k.ly };
    if (S.ay && window.AY) return { err: 'Có người đang tìm bạn: hãy giải quyết trước.' };
    if (window.AY) AY.bom();
    const phi = SH.phi(); if (S.bac < phi) return { err: `Mô phỏng tốn ${phi} bạc một lần, bạn chưa đủ.` };
    const lieu = !n; if (lieu) n = CF.toiDa;
    const id = chuTam(), s = id && S.kn && S.kn[id], th0 = {};
    ((NODE[S.node] && NODE[S.node].the_luc) || []).forEach(f => { const q = S.qh[f]; th0[f] = q ? q.th : 0; });
    S.huong = h.id; SH.sum = { an: 0, doi: 0 }; const bac0 = S.bac; S.bac -= phi;
    const st = { h, n, lieu, phi, kv0: S.khi_van, th0, cy0: S.chu_y || 0, i: 0, ngay0: S.ngay, bac0, hp0: S.hp, td0: S.dp ? S.dp.td : 0, kn: id, tang0: s ? s.tang : 0, ktd0: s ? Math.round(s.td) : 0, tui0: Object.assign({}, S.tui), tin0: tinChuan().length, thu: 0, chiKhac: 0, ds: [], buf: [], stop: '', log0: null, nhat: [], chet: false, pk: 0, lich: [], dem: {}, tc: (S.tinh_cach || []).slice() };
    log(`Phí mô phỏng: −${phi} bạc (một lần).`, 'm'); SH.mp = st; return st;
  };
  const ghiBuf = st => { st.log0 = window.log; const f = function (t, c) { st.buf.push({ n: S.ngay, t, c: c || '' }); }; window.log = log = f; };
  const traLog = st => { if (st.log0) { window.log = log = st.log0; st.log0 = null; } };
  // áp lực sinh tồn của một ngày mô phỏng: khí vận tụt theo parabol, thù hận với thế lực nơi ở tăng dần, thiên đạo chú ý, phục kích, có thể chết
  SH.apLuc = st => {
    const D = SH.sau(), pm = SH.pmax(), pen = Math.min(pm + 10, pm * Math.pow(st.i / D, 2)), f = pen / (pm + 10), ghi = [];
    S.khi_van = Math.max(0, Math.round(st.kv0 - pen));
    SH.chuY(CF.chuY + CF.chuYF * f);
    let thMax = 0;
    ((NODE[S.node] && NODE[S.node].the_luc) || []).forEach(k => {
      const r = CF.thuHan + CF.thuHanF * f, d = Math.floor(r) + (rS() < r - Math.floor(r) ? 1 : 0), q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 };
      q.th += d; thMax = Math.max(thMax, q.th);
    });
    const p = CF.pk + CF.pkF * f * f + (S.chu_y || 0) / 100 * CF.pkChuY + thMax / 100 * CF.pkThu;
    if (rS() < p) {
      st.pk++; const b = battle(f > 0.6 ? 'kho' : 'vua', 'kẻ phục kích', Math.max(1, S.nac + (f > 0.5 ? 1 : 0)));
      if (b.win) ghi.push('đánh lui phục kích');
      else if (rS() < CF.chet + CF.chetF * f) { st.chet = true; ghi.push('bị phục kích, gục ngã'); log('Bị phục kích, không còn sức chống đỡ… bạn gục xuống.', 'b'); }
      else ghi.push('thua phục kích, thoát thân');
    }
    return ghi.join('; ');
  };
  SH.ngay = st => {     // chạy một ngày; trả false khi hết/ngừng
    if (st.i >= st.n || st.stop) return false;
    ghiBuf(st); let mo = '';
    try {
      const b0 = S.bac, bn0 = SH.sum.an, ng0 = S.ngay;
      // hướng thường: tự chọn việc theo tag (hướng = tag mạnh); hướng đặc biệt (sự kiện, bí cảnh): đi theo mạch riêng
      const v = st.h.dacBiet ? st.h : SH.chonViec(st); st.lich.push(v.id); st.dem[v.id] = (st.dem[v.id] || 0) + 1;
      mo = (st.h.dacBiet ? '' : v.ten + ': ') + (v.ngay() || ''); const dl = S.bac - b0; if (dl > 0) st.thu += dl; else st.chiKhac -= dl;
      if (S.ngay === ng0) ngayQua(1, true); st.i += Math.max(1, S.ngay - ng0); const an = SH.sum.an - bn0;
      const ap = SH.apLuc(st); if (ap) mo += ' · ' + ap; if (st.ayGhi && st.ayGhi.length) { mo += ' · ' + st.ayGhi.join('; '); st.ayGhi = []; }
      st.ds.push({ d: S.ngay, mo, thu: Math.max(0, dl), chi: Math.max(0, -dl) + an, an, hp: Math.round(100 * S.hp / mx('khi_huyet')), bac: S.bac, kv: S.khi_van });
      if (st.chet) st.stop = 'tử vong'; else if (st.stop) { }
      else if (!st.lieu && st.h.id !== 'nghi_duong' && S.hp < mx('khi_huyet') * CF.dungHp) st.stop = 'khí huyết còn quá thấp';
      else if (S.dang && st.h.id !== 'su_kien') st.stop = 'có sự kiện chen vào';
    } finally { traLog(st); }
    return st.i < st.n && !st.stop;
  };
  SH.xong = st => {
    traLog(st); SH.mp = null;
    // chết trong mô phỏng: mô phỏng dừng, thành quả GIỮ NGUYÊN (không giảm thưởng); chỉ còn một hơi và mất chút khí vận
    if (st.chet) {
      S.hp = Math.max(1, Math.round(mx('khi_huyet') * 0.1)); S.khi_van = Math.max(0, S.khi_van - CF.kvChet); clampS();
      log(`Bạn gục ngã giữa chừng: mô phỏng dừng, thành quả vẫn giữ; khí huyết còn một hơi, khí vận −${CF.kvChet}.`, 'b');
    }
    // không thể kiếm bạc từ mô phỏng: bạc cuối không vượt bạc lúc bắt đầu trừ phí
    { const tran = st.bac0 - st.phi; st.bacBo = Math.max(0, S.bac - tran); if (st.bacBo) { S.bac = tran; log(`Bạc kiếm được trong mô phỏng (${st.bacBo}) không mang ra được.`, 'm'); } }
    const r = { hid: st.h.id, ten: st.h.ten, n: st.n, chay: st.i, tu: st.ngay0 + 1, den: S.ngay, bac0: st.bac0, bac1: S.bac, hp0: st.hp0, hp1: S.hp, thu: st.thu, an: SH.sum.an, chiKhac: st.chiKhac, stop: st.stop, ds: st.ds, vat: {}, tin: [], dung: !!st.dung, phi: st.phi, chet: st.chet, lieu: st.lieu, pk: st.pk, kv0: st.kv0, kv1: S.khi_van, cy: Math.round(S.chu_y || 0), th: {}, dem: st.dem, tc: st.tc, dacBiet: !!st.h.dacBiet, bacBo: st.bacBo || 0 };
    Object.keys(st.th0).forEach(k => { const d = (S.qh[k] ? S.qh[k].th : 0) - st.th0[k]; if (d) r.th[k] = d; });
    Object.keys(S.tui).forEach(k => { const d = S.tui[k] - (st.tui0[k] || 0); if (d !== 0) r.vat[k] = d; });
    Object.keys(st.tui0).forEach(k => { if (!(k in S.tui)) r.vat[k] = -st.tui0[k]; });
    r.tin = tinChuan().map(tinChu).slice(0, Math.max(0, S.tin.length - st.tin0) || 0).slice(0, 4);
    const s = st.kn && S.kn && S.kn[st.kn]; if (s) r.kn = { id: st.kn, tang0: st.tang0, tang1: s.tang, td0: st.ktd0, td1: Math.round(s.td) };
    r.dp = S.dp ? Math.round((S.dp.td - st.td0) * 10) / 10 : 0;
    st.buf.filter(x => x.c === 'a' || x.c === 'b').forEach(x => log(x.t, x.c));      // chuyện đáng chú ý ghi vào nhật ký thật
    log(`⏩ Mô phỏng ${st.i} ngày (${st.h.ten}): bạc ${st.bac0} → ${S.bac}, khí huyết ${st.hp0} → ${S.hp}, khí vận ${st.kv0} → ${S.khi_van}${st.stop ? '; dừng vì ' + st.stop : ''}.`, 'a');
    bao = r; return r;
  };
  // chạy tức thì (bot, DEMO, mã khác)
  SH.chay = (n, hid) => { const st = SH.bat(n, hid || S.huong || 'tu_luyen'); if (st.err) { log(st.err, 'b'); return null; } while (SH.ngay(st)); return SH.xong(st); };
  const mp0 = window.moPhong; window.moPhong = moPhong = function (n, hid) { if (S.dang) { log('Đang trong sự kiện: dùng "Tua nhanh tới lựa chọn".', 'b'); return; } SH.chay(n, hid || S.huong || 'tu_luyen'); render(); };
  if (window.DEMO) DEMO.moPhong = moPhong;

  // ---------- giao diện: ngăn Mô phỏng + lớp phủ đang chạy ----------
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const U = () => window.UI;
  const PH = ['Sáng sớm', 'Buổi sáng', 'Buổi chiều', 'Chiều tối'], GIO = ['06:00', '10:00', '14:00', '18:00'];
  SH.html = () => {
    const u = U(); const st = u && u.st || {}, hid = st.mph || S.huong || 'tu_luyen', nn = st.mpn === undefined ? 7 : st.mpn, h = hOf(hid), phi = SH.phi();
    let o = `<p class="m">Cho ngày tháng trôi theo một hướng đi. Chỉ trả <b>một lần ${phi} bạc</b> lúc bắt đầu (cảnh giới càng cao càng đắt), không tính ăn ở từng ngày. Trong mô phỏng <b>không có lựa chọn</b>: nhân vật tự làm việc theo tính cách như NPC (<b>${esc(window.AY ? AY.tenTinh() : '')}</b>); hướng bạn chọn thành <b>một tag mạnh</b> (trừ hướng sự kiện và bí cảnh — đi theo mạch riêng). Ai tìm tới gây sự cũng tự xử theo tính cách. Ở lâu thì <b>khí vận tụt dần</b> (hiện ${S.khi_van}), thù hận với thế lực nơi này tăng, dễ bị phục kích, có thể <b>gục</b> (mô phỏng dừng, thành quả vẫn giữ). <b>Không mang bạc kiếm được ra khỏi mô phỏng.</b></p>`;
    o += '<div class="mph">' + HUONG.map(x => { const k = x.ok(); return `<button class="mp-h${x.id === hid ? ' on' : ''}${k.ok ? '' : ' khoa'}" data-mph="${x.id}"><b>${esc(x.ten)}</b><small>${esc(x.mo)}</small><em>${k.ok ? (x.dacBiet ? 'Mạch riêng · ' : 'Tag mạnh · ') + 'Thu: ' + esc(x.thu()) : '🔒 ' + esc(k.ly)}</em></button>`; }).join('') + '</div>';
    if (window.MP) {   // G1.1: mô phỏng chạy trên bản sao (he/mo_phong.js); nút số ngày / báo cáo cũ gỡ ở G1.7
      const p = MP.phi(), e = MP.kiem(hid);
      o = `<p class="m">Nghe "radio tương lai": thế giới được <b>nhân bản</b>, nhân vật trong bản sao tự sống theo hướng bạn chọn (một tag mạnh) <b>theo từng giờ</b>, sự kiện vẫn xảy ra; chạy tới khi gục. Thực tại <b>không đổi</b>, chỉ trả <b>${p.bac} bạc + ${p.tam} tâm lực</b>. Khi game cần bạn chọn, mô phỏng dừng lại.</p>`;
      o += '<div class="mph">' + HUONG.map(x => { const k = x.ok(); return `<button class="mp-h${x.id === hid ? ' on' : ''}${k.ok ? '' : ' khoa'}" data-mph="${x.id}"><b>${esc(x.ten)}</b><small>${esc(x.mo)}</small><em>${k.ok ? (x.dacBiet ? 'Mạch riêng' : 'Tag mạnh') : '🔒 ' + esc(k.ly)}</em></button>`; }).join('') + '</div>';
      o += `<p class="m">Bạc ${S.bac} · tâm lực ${Math.round(S.tam)}/${mx('tam_luc')}.${e ? ' <b style="color:#a02a2a">' + esc(e) + '</b>' : ''}</p>`;
      o += `<div class="ou"><button class="u-btn son" data-mpgo="1"${e ? ' disabled' : ''}>Bắt đầu mô phỏng (−${p.bac} bạc, −${p.tam} tâm lực)</button></div>`;
      return o + MP.html();
    }
    o += `<div class="row"><span class="m">Số ngày:</span>${[3, 7, 14, 30].map(d => `<button class="u-btn${d === nn ? ' son' : ''}" data-mpn="${d}">${d}</button>`).join('')}<button class="u-btn${nn === 0 ? ' son' : ''}" data-mpn="0" title="Chạy tới khi bạn bấm dừng hoặc gục ngã">Đến khi gục</button></div>`;
    o += `<p class="m">Bạc hiện có ${S.bac}${S.bac < phi ? ' <b style="color:#a02a2a">(chưa đủ phí)</b>' : ''}. Khí vận ${S.khi_van}/${CF.kvBase}${(S.chu_y || 0) >= 20 ? ' · đang bị chú ý' : ''}.</p>`;
    o += `<div class="ou"><button class="u-btn son" data-mpgo="1"${h.ok().ok && S.bac >= phi ? '' : ' disabled'}>${nn === 0 ? 'Bắt đầu, chạy đến khi gục' : 'Bắt đầu mô phỏng ' + nn + ' ngày'} (−${phi} bạc)</button></div>`;
    if (bao) {
      const r = bao, d = r.bac1 - r.bac0;
      o += `<h3>Kết quả: ${esc(r.ten)} · ${r.lieu ? r.chay : r.chay + '/' + r.n} ngày (ngày ${r.tu} → ${r.den})</h3>${r.stop ? `<p style="color:#a02a2a;margin:2px 0">Dừng giữa chừng: ${esc(r.stop)}.</p>` : ''}`;
      o += `<div class="mp-bk"><span>Bạc <b>${r.bac0} → ${r.bac1}</b> (${d >= 0 ? '+' : ''}${d})</span><span>Phí <b>−${r.phi}</b></span>${r.bacBo ? `<span>Bạc kiếm được bỏ lại <b>${r.bacBo}</b></span>` : ''}${r.an ? `<span>Ăn ở <b>−${r.an}</b></span>` : ''}${r.chiKhac ? `<span>Chi khác <b>−${r.chiKhac}</b></span>` : ''}<span>Khí huyết <b>${r.hp0} → ${r.hp1}</b></span></div>`;
      if (r.chet) o += `<p style="color:#a02a2a;margin:3px 0"><b>Bạn đã gục ngã.</b> Mô phỏng dừng, thành quả vẫn giữ; khí huyết còn một hơi, khí vận −${CF.kvChet}.</p>`;
      if (!r.dacBiet && r.dem) o += `<p style="margin:3px 0">Tự làm theo tính cách (${esc((r.tc || []).map(t => TINH[t] || t).join(', '))}): ${Object.keys(r.dem).map(k => `${esc(hOf(k).ten)} ×${r.dem[k]}`).join(' · ')}</p>`;
      o += `<p style="margin:3px 0">Khí vận <b>${r.kv0} → ${r.kv1}</b>${r.pk ? ` · phục kích ${r.pk} lần` : ''}${Object.keys(r.th).length ? ' · thù hận ' + Object.keys(r.th).map(k => `${esc(FACT(k))} +${r.th[k]}`).join(', ') : ''}${r.cy >= 20 ? ' · <b>thiên đạo đang chú ý</b>' : ''}</p>`;
      if (r.kn) { const k = window.KN && KN.get ? KN.get(r.kn.id) : null; o += `<p style="margin:3px 0">Kĩ năng «${esc(k ? k.ten : r.kn.id)}»: tầng ${r.kn.tang0} → ${r.kn.tang1} (${r.kn.td0}% → ${r.kn.td1}%)</p>`; }
      if (r.dp) o += `<p style="margin:3px 0">Tích luỹ đột phá: ${r.dp > 0 ? '+' : ''}${r.dp}</p>`;
      const vs = Object.keys(r.vat); if (vs.length) o += `<p style="margin:3px 0">Vật phẩm: ${vs.map(k => `${esc(k)} ${r.vat[k] > 0 ? '+' : ''}${r.vat[k]}`).join(', ')}</p>`;
      if (r.tin.length) o += `<p style="margin:3px 0">Tin mới: ${r.tin.map(esc).join(' · ')}</p>`;
      o += '<div class="tl">' + r.ds.map(x => `<div class="ng"><b>Ngày ${x.d}</b><p class="m">${esc(x.mo)} · +${x.thu} −${x.chi} bạc (còn ${x.bac}) · khí huyết ${x.hp}%</p></div>`).join('') + '</div>';
    }
    return o;
  };
  SH.gan = nt => {
    const u = U(); const on = (s, f) => nt.querySelectorAll(s).forEach(f);
    on('[data-mph]', e => e.onclick = () => { u.st.mph = e.dataset.mph; u.ngan.ve(); });
    on('[data-mpn]', e => e.onclick = () => { u.st.mpn = +e.dataset.mpn; u.ngan.ve(); });
    on('[data-mpth]', e => e.onclick = () => { if (window.MP) MP.nhan(e.dataset.mpth); u.ngan.ve(); render(); });
    on('[data-mpgo]', e => e.onclick = () => { if (!window.MP) return SH.chayDong(u.st.mpn === undefined ? 7 : u.st.mpn, u.st.mph || S.huong || 'tu_luyen'); const r = MP.chay(u.st.mph || S.huong || 'tu_luyen'); if (r.err) { u.ngan.ve(); render(); return; } u.ngan.dong(); MP.nghe(r, () => { u.st.ngan = 'mp'; u.ngan.ve(); render(); }); });
  };
  let ov = null, dangChay = null;
  SH.chayDong = (n, hid) => {
    const u = U(); if (!u || dangChay) return; const st = SH.bat(n, hid); if (st.err) { log(st.err, 'b'); render(); return; }
    u.ngan.dong(); u.im = true; dangChay = st; st.nhanh = false;
    if (!ov) { ov = document.createElement('div'); ov.id = 'u-sim'; u.el.khung.appendChild(ov); }
    const ve = (ph, mo) => {
      const gio = GIO[ph] || '22:00', pc = Math.round(100 * (st.i + ph / 4) / st.n);
      ov.innerHTML = `<div class="sim-the u-giay"><h3>Đang mô phỏng · ${esc(st.h.ten)}</h3><div class="sim-d">Ngày ${Math.min(st.i + 1, st.n)} / ${st.n} <span>· ${PH[ph] || 'Đêm'} · ${gio}</span></div><div class="sim-b"><i style="width:${pc}%"></i></div><div class="sim-s">◆ Bạc <b>${S.bac}</b> · ♥ Khí huyết <b>${Math.round(S.hp)}/${mx('khi_huyet')}</b></div><div class="sim-m">${esc(mo || '…')}</div><div class="ou"><button class="u-btn" id="sim_n">${st.nhanh ? 'Chậm lại' : 'Nhanh hơn'}</button><button class="u-btn" id="sim_d">Dừng</button></div></div>`;
      ov.querySelector('#sim_d').onclick = () => { st.dung = true; st.stop = st.stop || 'bạn dừng lại'; }; ov.querySelector('#sim_n').onclick = () => { st.nhanh = !st.nhanh; ov.querySelector('#sim_n').textContent = st.nhanh ? 'Chậm lại' : 'Nhanh hơn'; };
    };
    ov.classList.add('mo'); let ph = 0, mo = 'Bắt đầu…'; ve(0, mo);
    const buoc = () => {
      if (st.dung && !st.stop) st.stop = 'bạn dừng lại';
      if (ph === 0) { const tiep = !st.stop && st.i < st.n; if (!tiep) return ketThuc(); const dg = SH.ngay(st); mo = (st.ds[st.ds.length - 1] || {}).mo || ''; st.tiep = dg; }
      ve(ph, mo); ph++;
      if (ph >= 4) { ph = 0; if (st.stop || !st.tiep) { setTimeout(ketThuc, st.nhanh ? 30 : 200); return; } }
      setTimeout(buoc, st.nhanh ? 35 : 170);
    };
    const ketThuc = () => { SH.xong(st); dangChay = null; ov.classList.remove('mo'); ov.innerHTML = ''; u.im = false; u.st.ngan = 'mp'; if (u.ngan.ve) u.ngan.ve(); render(); };
    setTimeout(buoc, 120);
  };
  SH.dangChay = () => !!dangChay;

  // ---------- đảm bảo ván cũ có nhà ----------
  SH.bomNha();
})();
