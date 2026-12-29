/* SH — sinh hoạt, nơi chốn, mô phỏng theo hướng.
   Áp từ bản Thanh Hà Thành cũ (game/engine.js, thiet-ke.md Vòng 19–28): ăn ở hằng ngày (upkeep), đồng hồ trong ngày, hướng cho mô phỏng (planList) + chọn việc theo tag,
   chán việc lặp lại (jobFatigue), chợ nguyên liệu. Mô phỏng chạy ở he/mo_phong.js (G1.7 gỡ bản chạy thật cũ).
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
    haiLan: [2, 4],                                          // mô phỏng: số lần thu được trong một buổi hái (8 giờ), gần bằng tự tay hái
    ren: 0.055, renVa: 0.6, renNL: 2,                       // rèn: thu gia_base×ren (thợ rèn ×1, người khác ×renVa), tốn renNL khoáng
    thuNgay: 0.12, thuHp: 0.08, nghiHp: 0.1,                // hái thuốc: 12%/ngày gặp thú nhỏ mất 8% khí huyết; dưỡng thương hồi thêm 10%/ngày
    tinChi: 2, tinXs: 0.45,                                  // nghe ngóng: chi quaGia×tinChi/ngày... (đặt hệ số), 45%/ngày ra tin
    kvBase: 55, kvHoi: 2,                                    // khí vận gốc; hồi kvHoi/ngày khi dưới gốc
    tagManh: 2.5, hpThap: 0.45, boiNghi: 6,                  // mô phỏng theo tag (he/chon.js): hướng đã chọn +tagManh vào nền; khí huyết <45% hoặc có thương tích thì nghỉ dưỡng ×boiNghi
    chuYHao: 1.5, themHao: 1.2,                              // hao chú ý, hao thèm muốn/ngày
    chuMua: 12, themLai: 6, themNguong: 30, themXs: 0.12     // mua nhiều → chú ý; lãi đậm → thèm muốn; từ themNguong bị chặn đường với xác suất themXs/ngày
  };
  SH.CF = CF;
  const gb = () => DATA.gia_base[dai(S.nac)];
  const tim = k => DD_ACT.find(a => a.k === k);
  const ddList = () => ((DATA.dia_diem && DATA.dia_diem[S.node]) || { dia_diem: [] }).dia_diem.filter(d => ddLo(d));
  const coAct = SH.coAct = k => { const a = tim(k); return a ? ddList().find(d => a.ok(d)) : null; };
  const hh = (ngay, node, k) => { let h = 2166136261; const s = ngay + '|' + node + '|' + k; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const chuTam = () => { if (window.NV) NV.dam(); return S.kn_tu && S.kn && S.kn[S.kn_tu] ? S.kn_tu : ((S.kn_van || [])[0] || Object.keys(S.kn || {})[0] || null); };

  // ---------- dữ liệu: sửa tên lộ mã, thêm nơi chốn ----------
  SH.bomDuLieu = () => {
    if (SH._b) return; SH._b = true;
    Object.keys(DATA.dia_diem || {}).forEach(id => {
      const k = DATA.dia_diem[id]; if (!k || !k.dia_diem) return; const ids = k.dia_diem.map(d => d.id);
      k.dia_diem.forEach(d => { if (d.id.indexOf('vp:') === 0 && /[A-Z]{1,2}\d?-?\d/.test(d.ten)) { const f = DATA.thu_the_luc[d.id.slice(3)]; if (f && f.ten) d.ten = 'Văn phòng ' + f.ten; } });
      if (k.khuon === 'thon' && ids.indexOf('bai_tap') < 0 && ids.indexOf('bai_dat') < 0) k.dia_diem.push({ id: 'bai_tap', ten: 'Bãi tập võ', nhom: 'tu', chuc_nang: 'Sân đất trống của làng: tập đòn, đấu tập với người trong làng', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.25 });
      if (k.khuon === 'thon' && ids.indexOf('phuong_thi') < 0) k.dia_diem.push({ id: 'phuong_thi', ten: 'Chợ làng', nhom: 'dv', chuc_nang: 'Mua bán nhỏ: dược liệu, khoáng liệu, thuốc cầm máu', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.2 });
      if (k.khuon === 'tran' && !ids.some(i => /noi_tu_luyen/.test(i))) k.dia_diem.push({ id: 'noi_tu_luyen', ten: 'Tịnh thất ngoại thành', nhom: 'tu', chuc_nang: 'Nơi yên tĩnh để tĩnh toạ', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.5 });
    });
  };
  SH.bomNha = () => {
    if (!S.nha && S.hero) S.nha = S.node; if (!S.nha || !DATA.dia_diem[S.nha]) return; const l = DATA.dia_diem[S.nha].dia_diem;
    if (XT.nhaCo('tiem_ren') && !l.some(d => d.id === 'tiem_ren')) l.push({ id: 'tiem_ren', ten: 'Lò rèn của bạn', nhom: 'dv', chuc_nang: 'Lò rèn nhà bạn: rèn đồ sắt, mua khoáng liệu', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.1 });
    if (XT.nhaCo('tu_thuoc') && !l.some(d => d.id === 'tu_thuoc')) l.push({ id: 'tu_thuoc', ten: LOI.t('xt.tu_thuoc.ten'), nhom: 'dv', chuc_nang: LOI.t('xt.tu_thuoc.mo'), quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.1 });
    if (!l.some(d => d.id === 'nha_rieng')) l.push({ id: 'nha_rieng', ten: 'Nhà của bạn', nhom: 'dv', chuc_nang: 'Nghỉ miễn phí, ăn ở rẻ, tĩnh toạ', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.1 });
  };
  SH.bomDuLieu();

  // ---------- ăn ở hằng ngày (từ upkeep của bản cũ) ----------
  SH.sum = { an: 0, doi: 0 };
  SH.an = () => Math.max(CF.anMin, Math.round(gb() * CF.an));
  SH.anNgay = () => S.node === S.nha && !(window.DIO && DIO.ngoai()) ? Math.max(1, Math.round(SH.an() * CF.nhaGiam)) : SH.an();
  // chú ý (m.watch) và thèm muốn (m.covet) của bản cũ, ẩn khỏi giao diện: S.chu_y, S.them
  SH.chuY = d => { S.chu_y = Math.max(0, Math.min(100, (S.chu_y || 0) + d)); };
  SH.them = d => { S.them = Math.max(0, Math.min(100, (S.them || 0) + d)); };
  SH.heSoGia = () => 1;   // G10.1 (chốt 2026-11-27): bỏ "bán đắt 10% khi bị chú ý" — giá cố định
  SH.themLai = lai => { const q = quaGia(); if (lai > q * CF.themLai) SH.them(Math.min(30, (lai - q * CF.themLai) / (q * 1.8) * (1 + (S.chu_y || 0) / 60))); };
  SH.chanDuong = () => {      // kẻ tham chặn đường khi thèm muốn cao
    log('Có kẻ tham thấy bạn làm ăn lãi lớn nên chặn đường đòi chia.', 'b');
    const b = (window.gaySu || battle)('de', 'kẻ chặn đường', Math.max(1, S.nac));
    if (b.win) { SH.them(-15); log('Đánh lui kẻ chặn đường.', 'g'); } else { const m = Math.round(S.bac * 0.2); S.bac -= m; SH.them(-20); log(`Thua, bị lấy ${m} bạc.`, 'b'); }
  };
  SH.sinhHoat = () => {
    if (!S.hero) return;
    const K = window.TH && TH.K ? TH.K() : 1;   // số ngày gộp
    const kvGoc = S.kv0 != null ? S.kv0 : CF.kvBase;   // khí vận gốc theo xuất thân (moi_nguy.js)
    if ((S.khi_van || 0) < kvGoc) S.khi_van = Math.min(kvGoc, (S.khi_van || 0) + CF.kvHoi * K);
    SH.chuY(-CF.chuYHao * K); SH.them(-CF.themHao * K);
    if (!window.AY && (S.them || 0) >= CF.themNguong && rK("sh_them") < (window.TH && TH.xs ? TH.xs(CF.themXs) : CF.themXs) && !S.dang) SH.chanDuong();   // có AY thì kẻ tham tự ra tay theo tính cách (he/an_y.js)
    if (window.SK) return;   // N4: ăn uống theo tháng ở he/sinh_ke.js
    const c = SH.anNgay();
    if (S.bac >= c) { S.bac -= c; S.doi = 0; SH.sum.an += c; log(`Ăn ở lẻ: −${c} bạc${S.node === S.nha ? ' (ở nhà)' : ''}.`, 'm'); return; }
    S.doi = (S.doi || 0) + 1; SH.sum.doi++; const m = mx('khi_huyet');
    if (S.bac > 0) { SH.sum.an += S.bac; S.bac = 0; }
    log(`Bạn không còn bạc để ăn (đang đói).`, 'b');
    if (S.doi >= CF.doiNgay) { S.hp = Math.max(Math.round(m * CF.doiSan), S.hp - Math.round(m * CF.doiHp)); log('Đói lả, mất sức.', 'b'); }
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (n, nosim) { if (window.TH && TH._buoc && n === TH._buoc) { nq(n, nosim); SH.sinhHoat(); return; } for (let i = 0; i < n; i++) { nq(1, nosim); SH.sinhHoat(); } };

  // ---------- chán việc lặp lại (jobFatigue) ----------
  SH.met = k => { const l = (S.vlog || []).filter(x => x.k === k && S.ngay - x.n < CF.chanNgay).length; return Math.max(CF.chanTran, 1 - CF.chan * l); };
  SH.ghiViec = k => { S.vlog = (S.vlog || []).filter(x => S.ngay - x.n < 10).concat([{ k, n: S.ngay }]); };
  const canMet = k => { const a = tim(k); if (!a) return; const r0 = a.run; a.run = function (d) { const b0 = S.bac, r = r0.apply(this, arguments), dl = S.bac - b0; if (dl > 0) { const m = SH.met(k); if (m < 1) { S.bac = b0 + Math.round(dl * m); log(`Làm mãi một việc nên chán: thu giảm ${Math.round((1 - m) * 100)}%.`, 'm'); } SH.ghiViec(k); } return r; }; };

  // ---------- thị trường nguyên liệu ----------
  const NLN = { duoc_lieu: 'dược liệu', khoang: 'khoáng liệu' };
  SH.chao = nhom => {
    const d = dai(S.nac), ds = DATA.nguyen_lieu[nhom + '|' + d] || [], h = hh(S.ngay, S.node, nhom), ten = ds.length ? ds[Math.floor(h * ds.length) % ds.length] : 'Nguyên liệu lạ';
    const gia = window.KTE ? Math.max(1, Math.round(KTE.gia(KTE.CF.nlLoai[nhom], d) * KTE.hsNl(nhom, d) * (window.TP ? TP.fx('buyMul') : 1))) : Math.max(2, Math.round(gb() * CF.nl * (window.TP ? TP.fx('buyMul') : 1))), da = (S.muaNgay && S.muaNgay[S.node + '|' + nhom + '|' + S.ngay]) || 0;
    return { ten, gia, con: Math.max(0, CF.nlGioiHan - da) };
  };
  SH.mua = (nhom, sl) => {
    const o = SH.chao(nhom); let n = Math.min(sl || 1, Math.floor(o.con + 1e-6)); if (n <= 0) { log('Hôm nay chợ hết hàng loại này.', 'b'); return 0; } { const ly = window.KTE ? KTE.chan() : ''; if (ly) { log('Không bán: ' + ly + '.', 'b'); return 0; } } n = Math.min(n, Math.floor(S.bac / o.gia)); if (n <= 0) { log(`Không đủ bạc (${o.gia} bạc/cái).`, 'b'); return 0; }
    S.bac -= n * o.gia; SH.chuY(Math.min(30, n * o.gia / CF.chuMua) * (window.TP ? TP.fx('tradeWatch') : 1)); themVat(o.ten, n); S.muaNgay = S.muaNgay || {}; const k = S.node + '|' + nhom + '|' + S.ngay; S.muaNgay[k] = (S.muaNgay[k] || 0) + n; log(`Mua ${o.ten} x${n * soMon(o.ten)} (${tien(n * o.gia)}).`, 'g'); return n;
  };
  // mua lẻ: n món của loại chợ đang bán, giá theo món
  const soMon = ten => (window.LO ? LO.so(ten) : 1), tien = x => (window.LO ? LO.tien(x) : x + ' bạc');
  SH.muaLe = (nhom, so) => {
    const o = SH.chao(nhom), L = soMon(o.ten); if (L === 1) return SH.mua(nhom, so);
    const gia = LO.tron(o.gia / L * so); if (o.con * L < so - 1e-6) { log('Hôm nay chợ hết hàng loại này.', 'b'); return 0; } if (window.HTR && ((S.le || {})[o.ten] || 0) + so >= L && HTR.cho(o.ten) < 1) { log('Túi đã đầy.', 'b'); return 0; } if (S.bac < gia) { log(`Không đủ bạc (${tien(gia)}).`, 'b'); return 0; } { const ly = window.KTE ? KTE.chan() : ''; if (ly) { log('Không bán: ' + ly + '.', 'b'); return 0; } }
    S.bac = LO.tron(S.bac - gia); SH.chuY(Math.min(30, gia / CF.chuMua) * (window.TP ? TP.fx('tradeWatch') : 1)); S.muaNgay = S.muaNgay || {}; { const k = S.node + '|' + nhom + '|' + S.ngay; S.muaNgay[k] = (S.muaNgay[k] || 0) + so / L; } const bo = LO.dong(S, o.ten, so); if (bo) themVat(o.ten, bo); log(`Mua ${o.ten} x${so} (${tien(gia)}).`, 'g'); return so;
  };
  const gtri = SH.gtri = ten => { for (const k of Object.keys(DATA.nguyen_lieu)) { if (DATA.nguyen_lieu[k].indexOf(ten) >= 0) { const d = +k.split('|')[1]; return Math.round(DATA.gia_base[d] * CF.nl * CF.nlBan); } } return 0; };
  SH.laNL = ten => gtri(ten) > 0;
  SH.ban = () => { let t = 0, n = 0; Object.keys(S.tui).forEach(k => { const v = window.KTE ? KTE.thuMua(k) : gtri(k); if (v > 0) { t += v * S.tui[k]; n += S.tui[k]; delete S.tui[k]; } }); if (!n) { if (!SH._le) log('Trong túi không có nguyên liệu để bán.', 'm'); return 0; } if (window.TP) t = Math.round(t * TP.fx('sellMul')); S.bac += t; SH.themLai(t); log(`Bán nguyên liệu trong túi: +${tien(t)}.`, 'g'); return t; };
  SH.soKhoang = () => Object.keys(S.tui).filter(k => (DATA.nguyen_lieu['khoang|1'].concat(DATA.nguyen_lieu['khoang|2'] || [], DATA.nguyen_lieu['khoang|3'] || [], DATA.nguyen_lieu['khoang|4'] || [], DATA.nguyen_lieu['khoang|5'] || [])).indexOf(k) >= 0);
  SH.demKhoang = () => SH.soKhoang().reduce((t, k) => t + S.tui[k], 0);
  SH.dungKhoang = n => { let c = n; SH.soKhoang().forEach(k => { while (c > 0 && S.tui[k] > 0) { themVat(k, -1); c--; } }); };
  SH.ren = () => {
    if (SH.demKhoang() < CF.renNL) { log(`Cần ${CF.renNL} khoáng liệu để rèn (mua ở tiệm rèn hoặc chợ).`, 'b'); return false; }
    SH.dungKhoang(CF.renNL); const v = Math.round(DATA.gia_base[dai(window.CY ? CY.loNac() : S.nac)] * CF.ren * (XT.nhaCo('tiem_ren') ? 1 : CF.renVa) * (window.CY ? CY.luong() : 1)); S.bac += v; SH.themLai(v); log(`Rèn xong một mẻ đồ sắt, bán được ${v} bạc.`, 'g'); return true;
  };

  // ---------- hành động địa điểm ----------
  const tapOk = tim('tap'); if (tapOk) { const o = tapOk.ok; tapOk.ok = d => o(d) || ddRe(d, /^bai_(tap|dat)/); }
  const nghiA = tim('nghi'); if (nghiA) { const r0 = nghiA.run; nghiA.label = 'Nghỉ trọ (sang tháng)'; nghiA.run = function () { const c = SH.an() * CF.phong; const t = Math.min(S.bac, c); S.bac -= t; if (t) log(`Tiền phòng: −${t} bạc.`, 'm'); return r0.apply(this, arguments); }; }
  canMet('viec');
  DD_ACT.push(
    { k: 'nghi_nha', ok: d => d.id === 'nha_rieng', label: 'Nghỉ ở nhà (sang tháng)', tip: 'Miễn tiền phòng, ăn ở rẻ một nửa, hồi thêm 4% khí huyết', gio: 0, run: () => { nghi(1); S.hp += Math.round(mx('khi_huyet') * 0.04); clampS(); render(); } },
    { k: 'luyen_nha', ok: d => d.id === 'nha_rieng', label: 'Tĩnh toạ tại nhà (3 giờ)', tip: 'Tu kĩ năng đang chú tâm (tĩnh toạ), hồi nội lực', gio: 3, cd: true, run: () => { const a = tim('luyen'); if (a) a.run({ id: 'noi_tu_luyen', ten: 'Nhà', nhom: 'tu' }); } },
    { k: 'mua_duoc', ok: d => ddRe(d, /(duoc_cac|phuong_thi|^cho_|duoc_vien|duoc_vuong|tu_thuoc)/), label: () => { const o = SH.chao('duoc_lieu'), L = soMon(o.ten); return `Mua ${L} ${o.ten} · ${tien(o.gia)} (còn ${o.con * L})`; }, tip: 'Dược liệu giá thay đổi; chợ chỉ bán số lượng có hạn', gio: 0.25, run: () => SH.mua('duoc_lieu', 1) },
    { k: 'mua_khoang', ok: d => ddRe(d, /(tiem_ren|phuong_thi|^cho_|kho_khoang|lo_duc|xuong_che_tac)/), label: () => { const o = SH.chao('khoang'), L = soMon(o.ten); return `Mua ${L} ${o.ten} · ${tien(o.gia)} (còn ${o.con * L})`; }, tip: 'Khoáng liệu để rèn đồ; giá thay đổi', gio: 0.25, run: () => SH.mua('khoang', 1) },
    { k: 'mua_khoang3', ok: d => ddRe(d, /(tiem_ren|kho_khoang|lo_duc|xuong_che_tac)/), label: () => `Mua ${3 * soMon(SH.chao('khoang').ten)} khoáng liệu`, tip: 'Mua gom', gio: 0.25, run: () => SH.mua('khoang', 3) },
    ...['duoc_lieu', 'khoang'].map(nhom => ({ k: 'le_' + nhom, ok: d => ddRe(d, nhom === 'khoang' ? /(tiem_ren|phuong_thi|^cho_|kho_khoang|lo_duc|xuong_che_tac)/ : /(duoc_cac|phuong_thi|^cho_|duoc_vien|duoc_vuong|tu_thuoc)/) && soMon(SH.chao(nhom).ten) > 1,
      label: () => { const o = SH.chao(nhom); return `Mua 1 ${o.ten} · ${tien(LO.tron(o.gia / soMon(o.ten)))}`; }, tip: 'Mua lẻ từng món', gio: 0.05, run: () => SH.muaLe(nhom, 1) })),
    { k: 'ban_nl', ok: d => ddRe(d, /(duoc_cac|phuong_thi|^cho_|duoc_vien|tiem_ren|kho_khoang|hac_thi|tu_thuoc)/), label: 'Bán nguyên liệu trong túi', tip: 'Thu lại khoảng nửa giá chợ', gio: 0.25, run: () => SH.ban() },
    { k: 'ren', ok: d => ddRe(d, /(tiem_ren|lo_duc|lo_ren)/), label: () => { const L = soMon(SH.chao('khoang').ten); return `Rèn đồ sắt (4 giờ) · cần ${CF.renNL * L} khoáng, có ${SH.demKhoang() * L}`; }, tip: 'Biến khoáng liệu thành đồ sắt bán cho tiệm; thợ rèn kiếm hơn người ngoài', gio: 4, cd: true, run: () => { SH.ren(); } }
  );
  canMet('ren');

  // ---------- hướng mô phỏng (planList của bản cũ, rút gọn cho demo) ----------
  const bacBuoc = f => { const b0 = S.bac; f(); return S.bac - b0; };
  const HUONG = [
    { id: 'tu_luyen', ten: 'Tĩnh toạ tu luyện', mo: 'Ngồi thiền tu kĩ năng đang chú tâm, hồi nội lực, tích luỹ đột phá. Không kiếm bạc.',
      ok: () => ({ ok: true }), chi: () => 0, thu: () => 'không',
      ngay: () => { const a = tim('luyen'), dd = coAct('luyen'), tot = !!dd || S.node === S.nha; if (!a) return 'không có chỗ tu';
        const d = dd || { id: 'noi_tu_luyen', ten: 'Nhà', nhom: 'tu' }; a.run(d); if (tot) a.run(d); return tot ? 'ngồi thiền trọn buổi' : 'ngồi thiền ngoài trời (hiệu quả một nửa, không nơi yên tĩnh)'; } },
    { id: 'hai_thuoc', ten: 'Hái thuốc, thu nguyên liệu', mo: 'Vào bãi ngoài hái dược liệu, thu nguyên liệu mang về (bán ở chợ). Có thể gặp thú nhỏ.',
      ok: () => coAct('ngoai') ? { ok: true } : { ok: false, ly: 'nơi này không có bãi để thu nguyên liệu' }, chi: () => 0, thu: () => 'nguyên liệu (bán lại ~55% giá)',
      ngay: () => { const n = CF.haiLan[0] + Math.floor(rnd() * (CF.haiLan[1] - CF.haiLan[0] + 1)); for (let i = 0; i < n; i++) ddLoot(pick(['duoc_lieu', 'duoc_lieu', 'khoang']), 'Thu hoạch'); let s = `thu ${n} nguyên liệu`; if (rnd() < CF.thuNgay) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * CF.thuHp)); s += '; gặp thú nhỏ, bị thương nhẹ'; log('Gặp thú nhỏ ở bãi ngoài, bị thương nhẹ.', 'b'); } return s; } },
    { id: 'hoc_vo', ten: 'Luyện võ, học hỏi', mo: 'Tập đòn ở bãi tập/võ quán, nghe giảng: tu kĩ năng đang chú tâm (tốn thể lực).',
      ok: () => !chuTam() ? { ok: false, ly: 'chưa có kĩ năng chú tâm (xin bí kíp ở nhà trưởng thôn / võ quán)' } : (coAct('tap') || coAct('hoc')) ? { ok: true } : { ok: false, ly: 'nơi này không có bãi tập hay thầy giảng' }, chi: () => 0, thu: () => 'tầng kĩ năng',
      ngay: () => { const t = coAct('tap'), h = coAct('hoc'); if (t && S.tam >= mx('tam_luc') * 0.3) { tim('tap').run(t); return 'luyện tập ở ' + t.ten; } if (h) { tim('hoc').run(h); return 'nghe giảng'; } return 'tinh lực cạn, nghỉ lấy sức'; } },
    { id: 'nghi_duong', ten: 'Dưỡng thương, nghỉ ngơi', mo: 'Nằm nghỉ dưỡng sức, hồi khí huyết nhanh và rút ngắn thương thế. Ăn ở rẻ nếu ở nhà.',
      ok: () => ({ ok: true }), chi: () => 0, thu: () => 'hồi sức',
      ngay: () => { S.hp += Math.round(mx('khi_huyet') * CF.nghiHp); S.nc += Math.round(mx('noi_cong') * 0.1); clampS(); ap({ loai: 'giam_thuong_the' }, null); return 'nghỉ dưỡng'; } },
    { id: 'nghe_ngong', ten: 'Nghe ngóng tin tức', mo: 'Đi quán, chợ hỏi chuyện: lộ nơi kín, biết thêm người trong vùng. Tốn bạc mỗi lượt.',
      ok: () => ({ ok: true }), chi: () => quaGia() * CF.tinChi / 4, thu: () => 'tin tức',
      ngay: () => { const c = Math.round(quaGia() * CF.tinChi / 4); S.bac = Math.max(0, S.bac - c); let s = `nghe ngóng (−${c} bạc)`; if (window.BIET) { const k = BIET.nghe(S.node); if (k) s += `; nghe đồn ${k} chuyện về người trong vùng`; } if (rnd() < CF.tinXs) { const kn = !!(window.BIET && BIET.co && BIET.co(S.node)), nd = kn && BIET.ngheDon(S.node, true); const an = kn ? [] : ((DATA.dia_diem[S.node] || {}).dia_diem || []).filter(x => !ddLo(x)); if (nd) s += '; ' + LOI.t('kin.nut', { ten: nd.ten }); else if (an.length) { const x = pick(an); S.dd_lo[S.node + ':' + x.id] = true; themTin({ t: `Nghe nói có nơi kín: ${x.ten}.`, nguon: 'nghe_ngong', ro: true, node: S.node }); log(`Nghe ngóng: có nơi kín tên ${x.ten}.`, 'a'); s += '; lộ nơi kín ' + x.ten; } else { const p = pick(NPCS.filter(q => !q.vo && q.node === S.node)); if (p) { themTin({ t: `Ở đây: ${p.ten} (${p.cv}) đáng để ý.`, nguon: 'nghe_ngong', ro: true, node: S.node }); if (window.TCG) TCG.themQuen(p.id, 'nghe_ngong'); s += '; biết thêm về ' + p.ten; } } } return s; } },
    { id: 'giao_du', ten: 'Giao du, kết bạn', mo: 'Trò chuyện, uống trà với người trong vùng: tăng hảo cảm, quen mặt (người quen cũng dễ nhận ra bạn tiến nhanh).',
      ok: () => NPCS.some(q => !q.vo && q.node === S.node && !q.bt) ? { ok: true } : { ok: false, ly: 'ở đây không có ai để giao du' }, chi: () => 0, thu: () => 'hảo cảm',
      ngay: () => { const gn = window.SC ? SC.gapNC() : null, ps = gn ? gn.filter(([q]) => !q.bt) : NPCS.filter(q => !q.vo && q.node === S.node && !q.bt).map(q => [q, 1]); if (!ps.length) return 'không gặp ai'; let w = rnd() * ps.reduce((t, e) => t + e[1], 0), p = ps[ps.length - 1][0]; for (const [q, h] of ps) { if ((w -= h) <= 0) { p = q; break; } }   /* chọn người theo giờ trùng với mình trong tháng (sổ chỗ B1b), không có sổ thì người cùng nút lúc này */ const tc = S.tinh_cach || [];
        const d = 1 + (tc.includes('trong_nghia') || tc.includes('nhan_tu') ? 1 : 0) + (p.tinh.includes('da_nghi') ? -1 : 0); if (window.TP) TP.tang(p, Math.max(0, d), 'giao_du'); else p.hc += Math.max(0, d); p.gap = (p.gap || 0) + 1; if (window.QH) QH.gapNC(p); if (window.TCG) TCG.themQuen(p.id, 'giao_du');
        let s = `trò chuyện với ${p.ten} (${p.cv})`; if (window.BIET) { const k = BIET.nghe(S.node, 1); if (k) s += '; nghe kể một chuyện về người trong vùng'; } if (rnd() < 0.2) { const o = NPCS.filter(q => !q.vo && q.node === p.node && q.id !== p.id); const x = o.length ? pick(o) : null; if (x) { themTin({ t: `${p.ten} kể về ${x.ten}: ${REL_T[relOf(p, x)] || 'xa lạ'}.`, nguon: 'npc', ro: true, node: S.node }); if (window.TCG) TCG.themQuen(x.id, 'nghe_ke'); s += '; nghe chuyện về ' + x.ten; } } return s; } },
    // --- hướng đặc biệt: KHÔNG đặt tag, nhân vật đi theo mạch riêng ---
    { id: 'su_kien', dacBiet: true, ten: 'Theo sự kiện đang diễn ra', mo: 'Tự đi tiếp các bước của sự kiện; gặp lựa chọn thì tự chọn theo tính cách. Dừng khi xong, thua trận hoặc thiếu vật phẩm.',
      ok: () => S.dang ? { ok: true } : { ok: false, ly: 'không có sự kiện đang diễn ra' }, chi: () => 0, thu: () => 'tiến độ sự kiện', ngay: () => 'theo sự kiện' },
    { id: 'bi_canh', khongNguoi: true, ten: 'Thâm nhập bí cảnh, nơi hiểm', mo: 'Vào sâu nơi hiểm trong vùng: đánh hung thú, nhặt nguyên liệu quý; thấp máu thì dùng thuốc hoặc nghỉ trong hang. Không ai tìm tới được.',
      ok: () => coAct('tham_hiem') ? { ok: true } : { ok: false, ly: 'nơi này không có bí cảnh / chỗ hiểm để thâm nhập' }, chi: () => 0, thu: () => 'nguyên liệu quý',
      ngay: () => { const d = coAct('tham_hiem'), a = tim('tham_hiem'), r = []; for (let i = 0; i < 2; i++) { if (S.hp < mx('khi_huyet') * 0.5) { if (S.tui['Thuốc cầm máu']) { dung('Thuốc cầm máu'); r.push('dùng thuốc cầm máu'); } else { S.hp += Math.round(mx('khi_huyet') * 0.1); clampS(); r.push('nghỉ lấy sức trong hang'); break; } } a.run(d); r.push('thám hiểm ' + d.ten); } return r.join(', '); } }
  ];
  SH.HUONG = HUONG;
  // G2.3 (cách A): việc của nhân vật mô phỏng = hành động trong du_lieu/hanh_dong.json, chọn bằng cùng bộ chọn với NPC (he/chon.js).
  // Trọng số tag = tính cách theo xuất thân (S.tag_w) + tag nhu cầu + G2.4: tag mô phỏng của hướng đã chọn (preset, 31 §2) với trọng số tag mạnh; áp lực tag ở S.x_tag.
  const MAP_HD = { nghi_duong: 'nghi', bi_canh: 'tham_hiem' };   // id việc (HUONG) → id hành động (du_lieu/hanh_dong.json)
  const HDD = (window.DATA_HE || {}).hanh_dong || {}, TMP = HDD.tag_mo_phong || { tags: [], tag_manh: CF.tagManh };
  SH.TAG_MP = TMP.tags; SH.PRESET = Object.fromEntries((HDD.huong || []).map(h => [h.id, h.tags]));
  SH.tagHuong = huong => { const o = {}; (SH.PRESET[huong] || []).forEach(t => o[t] = TMP.tag_manh); return o; };
  SH.tenTag = t => (TMP.tags.find(x => x.khoa === t) || { ten: t }).ten;
  SH.ct = () => { const o = {}; HUONG.forEach(h => { const c = window.CHON && CHON.CT[MAP_HD[h.id] || h.id]; if (c) o[h.id] = c; }); return o; };
  // bối cảnh át áp lực: máu thấp hoặc đang có thương tích thì dưỡng thương, tránh việc nguy hiểm
  SH.boi = () => { const thap = S.hp < mx('khi_huyet') * CF.hpThap, tt = !!(window.TT && TT.cur && TT.cur()); return thap || tt ? { nghi_duong: CF.boiNghi, hai_thuoc: 0.3, hoc_vo: 0.5, giao_du: 0.6, nghe_ngong: 0.7 } : null; };
  SH.chonViec = st => {
    const ct = SH.ct(), ds = HUONG.filter(h => !h.dacBiet && h.ok().ok && (!h.coViec || h.coViec()) && ct[h.id]).map(h => h.id);
    S.x_tag = S.x_tag || {};
    const id = window.CHON ? CHON.chon({ ds, w: CHON.wCua(S.tag_w, SH.tagHuong(st.h.id)), x: S.x_tag, ct, boi: SH.boi(st.h.id), r: rnd }) : null;
    return HUONG.find(h => h.id === id) || HUONG.find(h => h.id === 'nghi_duong');
  };

  // sự kiện: đi tiếp các bước như "Tua nhanh"; lựa chọn tự chọn theo tính cách
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const U = () => window.UI;
  SH.html = () => {   // ngăn Mô phỏng: chọn hướng + bắt đầu; chạy và báo cáo ở he/mo_phong.js
    const u = U(), st = u && u.st || {}, hid = st.mph || S.huong || 'tu_luyen';
    if (!window.MP) return '<p class="m">Chưa nạp he/mo_phong.js.</p>';
    const p = MP.phi(), e = MP.kiem(hid);
    let o = `<p class="m">Nghe "radio tương lai": thế giới được <b>nhân bản</b>, nhân vật trong bản sao tự sống theo hướng bạn chọn (một tag mạnh), sự kiện vẫn xảy ra. ${esc(MP.gioiThieu())} Thực tại <b>không đổi</b>, chỉ trả <b>${p.bac} bạc + ${p.tam} tinh lực</b>, tối đa 1 lần mỗi tháng. ${S.mp_tc ? 'Gặp chuyện cần chọn, nhân vật <b>tự quyết theo tính cách</b>.' : 'Khi game cần bạn chọn, mô phỏng <b>dừng lại hỏi</b>.'} Xong thì chọn <b>một</b> phần thưởng.</p>`;
    o += '<div class="mph">' + HUONG.map(x => { const k = x.ok(); return `<button class="mp-h${x.id === hid ? ' on' : ''}${k.ok ? '' : ' khoa'}" data-mph="${x.id}"><b>${esc(x.ten)}</b><small>${esc(x.mo)}</small><em>${k.ok ? (x.dacBiet ? 'Mạch riêng' : 'Tag: ' + esc((SH.PRESET[x.id] || []).map(SH.tenTag).join(', '))) : '🔒 ' + esc(k.ly)}</em></button>`; }).join('') + '</div>';
    if (MP.tuQuyet) o += `<div class="ou"><span class="m">Khi gặp lựa chọn:</span> <button class="u-btn${S.mp_tc ? '' : ' son'}" data-mptc="0">Dừng hỏi tôi</button><button class="u-btn${S.mp_tc ? ' son' : ''}" data-mptc="1">Tự quyết theo tính cách</button></div>`;
    o += `<p class="m">Bạc ${S.bac} · tâm lực ${Math.round(S.tam)}/${mx('tam_luc')}.${e ? ' <b style="color:#a02a2a">' + esc(e) + '</b>' : ''}</p>`;
    o += `<div class="ou"><button class="u-btn son" data-mpgo="1"${e ? ' disabled' : ''}>Bắt đầu mô phỏng (−${p.bac} bạc, −${p.tam} tâm lực)</button></div>`;
    return o + MP.html();
  };
  SH.gan = nt => {
    const u = U(); const on = (s, f) => nt.querySelectorAll(s).forEach(f);
    on('[data-mph]', e => e.onclick = () => { u.st.mph = e.dataset.mph; u.ngan.ve(); });
    on('[data-mptc]', e => e.onclick = () => { S.mp_tc = e.dataset.mptc === '1'; u.ngan.ve(); });
    on('[data-mpth]', e => e.onclick = () => { if (window.MP) MP.nhan(e.dataset.mpth); u.ngan.ve(); render(); });
    on('[data-mptiep]', e => e.onclick = () => { if (!window.MP) return; const cu = S.mp_bao, r = MP.tiep(+e.dataset.mptiep); if (r.err) { u.ngan.ve(); render(); return; } u.ngan.dong(); MP.nghe(S.mp_bao, () => { u.st.ngan = 'mp'; u.ngan.ve(); render(); }, cu); });   // G3.1 nghe tiếp: chỉ phát phần sau chỗ vừa chọn
    on('[data-mpgo]', e => e.onclick = () => { if (!window.MP) return; const r = MP.chay(u.st.mph || S.huong || 'tu_luyen'); if (r.err) { u.ngan.ve(); render(); return; } u.ngan.dong(); MP.nghe(r, () => { u.st.ngan = 'mp'; u.ngan.ve(); render(); }); });
  };

  // ---------- đảm bảo ván cũ có nhà ----------
  SH.bomNha();
})();
