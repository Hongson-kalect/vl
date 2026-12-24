/* G2.7e-2 — Hấp thụ thưởng mô phỏng + lĩnh hội công pháp tốn thời gian (the_gioi/77 §6, chốt 2026-11-26). MỌI SỐ LÀ TẠM, gom ở HT.CF.
   - S.hap = { muc: {nac, td} | null, kn: {id: {tang, td}}, mp } — kho thưởng mô phỏng = MỨC đạt được trong mô phỏng (tu vi / cảnh giới / thuần thục).
     Phần còn hấp thụ = mức − hiện tại (tính lại mỗi lần) → tự tu đạt mức đó thì kho TỰ XOÁ (người dùng 2026-11-26). Mô phỏng tiếp thì bỏ kho cũ.
     · Chủ động: "Tĩnh toạ hấp thụ" chọn số giờ (thời gian trôi, tốn tâm lực như tĩnh toạ, hiệu suất theo tâm lực / tâm phiền).
     · Bị động: mỗi lần tu vi tăng (tu luyện, luyện võ, trận…), lấy thêm từ kho hapBiDong × lượng đó; tu luyện kĩ năng có kho thuần thục cũng vậy.
     · Tốc độ ∝ hệ số tu luyện (DP.tuBuoi gồm tâm pháp ×T, ngộ tính). Kho cảnh giới (den): tu vi đầy thì CHẮC CHẮN lên nấc (không thử tỉ lệ, không đan — Q8).
   - S.kn_hoc = { id: { can, td, nguon, mp } } — công pháp đang lĩnh hội (MỌI nguồn: mua, thầy truyền, cơ duyên, mô phỏng). can = KN.diemHoc.
     Chỉ tiến khi "Tĩnh toạ hấp thụ / lĩnh hội" (chủ động); tốc độ / giờ = hapHoc × KN.tienDo(k, 1, 1, tư chất) × T × ngộ tính. Xong thì học thật (KN.hocNgay). */
(function () {
  'use strict';
  if (!window.KN || !window.DP) return;
  const CF = { heThuong: 12 /* hệ thống tinh luyện: tu vi thu trong mô phỏng ×heThuong (bù DP.CF.heCan; tạm) */, hapTv: 480, hapKn: 40, hapHoc: 1, hapBiDong: 24, hapBiDongKn: 2 /* kĩ năng không bị làm chậm */, tamHap: 0.5, gio: [3, 8] };   // người dùng 2026-11-26: chủ động ×2 (3→6), bị động 0,5→2   // tamHap: tâm lực mỗi giờ hấp thụ = tamHap × tĩnh toạ
  const HT = window.HT = { CF };
  const kGet = id => KN.get(id);
  const tcK = k => k.tu_chat_can && S.tc ? (S.tc[k.tu_chat_can.khoa] || 10) : 20;
  const tenNac = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // tu vi tích tuyệt đối: Σ thanh các nấc đã qua + tu vi trong nấc
  const tich = (nac, td) => { let t = td || 0; for (let n = 2; n <= nac; n++) t += DP.can(n); return t; };
  HT.dam = () => {
    if (!S.hap) S.hap = { muc: null, kn: {} }; const h = S.hap; if (!h.kn) h.kn = {}; if (!S.kn_hoc) S.kn_hoc = {};
    if (h.tv != null) { const o = DP.dam(); h.muc = h.tv > 0.5 ? (h.den ? { nac: h.den, td: 0 } : { nac: S.nac, td: Math.min(DP.can(S.nac + 1), o.td + h.tv) }) : null; delete h.tv; delete h.den; }   // save bản đầu
    Object.keys(h.kn).forEach(id => { if (typeof h.kn[id] === 'number') { const s = S.kn[id]; if (!s) { delete h.kn[id]; return; } const t = s.tang * 100 + s.td + h.kn[id]; h.kn[id] = { tang: Math.floor(t / 100), td: t % 100 }; } });
    return h;
  };
  HT.conTv = () => { const h = HT.dam(); return h.muc ? Math.max(0, tich(h.muc.nac, h.muc.td) - tich(S.nac, DP.dam().td)) : 0; };
  HT.conKn = id => { const h = HT.dam(), m = h.kn[id], s = S.kn[id]; return m && s ? Math.max(0, (m.tang - s.tang) * 100 + m.td - s.td) : 0; };
  HT.tenMuc = () => { const m = HT.dam().muc; if (!m) return ''; return m.td > 0 ? `tu vi ${Math.round(m.td)}/${DP.can(m.nac + 1)} ở ${tenNac(m.nac)}` : tenNac(m.nac); };
  // tự xoá khi thực tại đã đạt mức (tự tu, đột phá…)
  const dangCho = id => !!(S.tht && S.tht.ln && S.tht.ln[id]);
  HT.don = () => {
    const h = HT.dam();
    if (h.muc && HT.conTv() < 0.5 && S.nac < h.muc.nac && !HT._dang) { DP.dam().td = DP.can(S.nac + 1); lenNac(); }   // sai số lẻ: còn < 0,5 mà chưa lên nấc
    if (h.muc && HT.conTv() < 0.5) { if (!HT._dang) log(`Bạn đã tự đạt mức mô phỏng (${HT.tenMuc()}): kho tu vi tự xoá.`, 'm'); h.muc = null; }
    Object.keys(h.kn).forEach(id => { const k = kGet(id), s = S.kn[id]; if (!dangCho(id) && (!s || HT.conKn(id) < 0.5 || (k && s.tang >= k.so_tang))) { if (!HT._dang && k) log(`«${k.ten}» đã tự đạt mức mô phỏng: kho lĩnh ngộ tự xoá.`, 'm'); delete h.kn[id]; } });
  };
  HT.coKho = () => { HT.don(); const h = HT.dam(); return !!h.muc || Object.keys(h.kn).length > 0; };
  HT.coMp = () => HT.coKho() || Object.values(S.kn_hoc || {}).some(x => x.mp);
  HT.bo = lyDo => {
    const h = HT.dam(), mp = Object.keys(S.kn_hoc).filter(id => S.kn_hoc[id].mp);
    if (!HT.coMp()) return; S.hap = { muc: null, kn: {} }; mp.forEach(id => delete S.kn_hoc[id]);
    log(`Bỏ thưởng mô phỏng chưa hấp thụ (${lyDo}).`, 'm');
  };
  // tốc độ (mỗi giờ, hiệu suất đầy)
  HT.tocTv = () => CF.hapTv * DP.tuBuoi(S.nac, S) / DP.CF.gioBuoi;   // hệ thống ban cho: không phụ thuộc ngộ tính (người chơi phế vật vẫn hấp thụ đủ)
  HT.tocKn = id => { const k = kGet(id), s = S.kn[id]; return k && s ? CF.hapKn * KN.tienDo(k, s.tang, 1, tcK(k), S) : 0; };
  HT.tocHoc = id => { const k = kGet(id); return k ? CF.hapHoc * (window.TH ? TH.CF.gioTu : 1) * KN.tienDo(k, 1, 1, tcK(k), S) * DP.hsNgo(S.ngo) * (1 + (window.TRAN ? TRAN.cua('linh_hoi') : 0)) : 0; };
  // lên nấc chắc chắn (kho cảnh giới)
  const lenNac = () => {
    const n = S.nac + 1, d0 = KN.daiNac(S.nac), n0 = S.nac; S.nac = n; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.dp = DP.moi();
    log(`HẤP THỤ XONG MỘT TẦNG CẢNH GIỚI: lên ${tenNac(n)} (chắc chắn thành, không cần đan).`, 'a');
    const d = KN.daiNac(n); if (d !== d0 && window.MK && MK.BANG[d]) log(`Mở khoá: ${MK.BANG[d].mo_ta.join('; ')}.`, 'a');
    if (window.AY && AY.dotPha) AY.dotPha(n0);
  };
  // đổ lượng tu vi x từ kho vào thanh; trả lượng đã dùng
  HT.doTv = x => {
    const h = HT.dam(); if (!h.muc) return 0; let dung = 0; x = Math.min(x, HT.conTv()); HT._dang = true;
    while (x > 0.01 && h.muc) {
      const o = DP.dam(), c = DP.can(S.nac + 1); if (!isFinite(c)) break; const cho = c - o.td;
      if (cho <= 0) { if (S.nac < h.muc.nac) { lenNac(); continue; } break; }
      const v = Math.min(cho, x); o.td += v; x -= v; dung += v;
      if (o.td >= c - 0.5 && S.nac < h.muc.nac) { o.td = c; lenNac(); }   // sai số lẻ: thiếu < 0,5 coi như đầy (trước đây kho báo xong mà không lên nấc)
    }
    if (h.muc && HT.conTv() < 0.5 && S.nac < h.muc.nac) { DP.dam().td = DP.can(S.nac + 1); lenNac(); }
    if (h.muc && HT.conTv() < 0.5) { log(`Hấp thụ xong thưởng mô phỏng (${HT.tenMuc()}).`, 'a'); h.muc = null; }
    HT._dang = false; return dung;
  };
  HT.doKn = (id, x) => {
    const h = HT.dam(), k = kGet(id), s = S.kn[id]; if (!k || !s || !h.kn[id]) return 0; x = Math.min(x, HT.conKn(id));
    if (s.tang >= k.so_tang || x <= 0) { delete h.kn[id]; return 0; }
    if (!KN.duTang(k, s.tang + 1)) return 0;   // 105 §7: thiếu chỉ số / tư chất thì không lĩnh ngộ tiếp
    s.td += x; const len = KN.leo(k, s);
    if (!dangCho(id) && (HT.conKn(id) < 0.5 || s.tang >= k.so_tang)) delete h.kn[id];   // còn chờ trò lĩnh ngộ thì giữ kho: hỏng thì thanh tụt, phải hấp thụ lại
    if (len) { log(`Hấp thụ lĩnh ngộ: «${k.ten}» lên tầng ${s.tang}/${k.so_tang}.`, 'a'); if (k.tu_chat_can && k.tu_chat_can.khoa) NV.themTc(k.tu_chat_can.khoa, len); }
    return x;
  };
  // ---- nhận thưởng mô phỏng vào kho (gọi từ MP.nhan) ----
  HT.nhan = (t, r) => {
    const h = HT.dam(); S.hap = h; h.mp = r.id;
    const ghi = ' Mức này ghi theo mô phỏng: tự tu đạt tới thì kho tự xoá.';
    if (t.id === 'cg') {
      h.muc = { nac: t.den, td: 0 };
      log(`Thưởng mô phỏng vào kho hấp thụ: cảnh giới tới ${tenNac(t.den)} (còn ${Math.round(HT.conTv())} tu vi, ≈ ${HT.uocGio(HT.conTv() / HT.tocTv())} tĩnh toạ hấp thụ; tu luyện thường hấp thụ thêm ×${CF.hapBiDong}). Hấp thụ xong chắc chắn lên.${ghi}`, 'a');
    } else if (t.id === 'td') {
      h.muc = { nac: r.truoc.nac, td: Math.min(DP.can(r.truoc.nac + 1), (r.truoc.td || 0) + t.g) };
      log(`Thưởng mô phỏng vào kho hấp thụ: ${HT.tenMuc()} (còn ${Math.round(HT.conTv())}, ≈ ${HT.uocGio(HT.conTv() / HT.tocTv())} tĩnh toạ hấp thụ).${ghi}`, 'a');
    } else if (t.id === 'kn') {
      t.kn.forEach(x => { const s = S.kn[x.id]; if (s && (x.tang > s.tang || x.tang === s.tang && x.td > s.td)) h.kn[x.id] = { tang: x.tang, td: x.td }; });
      log(`Thưởng mô phỏng vào kho hấp thụ: thuần thục — ${t.mo}.${ghi}`, 'a');
    }
    HT.don();
  };
  HT.uocGio = g => !isFinite(g) ? "—" : `${Math.max(1, Math.round(g))} giờ`;
  // ---- chủ động: tĩnh toạ hấp thụ / lĩnh hội h giờ (gọi trong hành động địa điểm; thời gian do ddChay cộng) ----
  HT.chuDong = gio => {
    const h = HT.dam(); let tv = 0, kn = 0, hoc = 0; const xong = [];
    for (let i = 0; i < gio; i++) {
      const hs = DP.hsThanh(S.tam / mx('tam_luc')) * DP.hsPhien(S.tphien); S.tam = Math.max(0, S.tam - Math.round(CF.tamHap * DP.CF.tamGio * mx('tam_luc')));
      HT.don();
      if (h.muc) { tv += HT.doTv(HT.tocTv() * hs); continue; }
      const idk = Object.keys(h.kn).find(id => HT.conKn(id) > 0.5 && S.kn[id] && KN.duTang(kGet(id), S.kn[id].tang + 1)); if (idk) { kn += HT.doKn(idk, HT.tocKn(idk) * hs); continue; }
      const idh = Object.keys(S.kn_hoc)[0]; if (idh) { const o = S.kn_hoc[idh]; const v = HT.tocHoc(idh) * hs; o.td += v; hoc += v; if (o.td >= o.can) { delete S.kn_hoc[idh]; KN.hocNgay(idh, o.nguon); if (o.m != null && S.kn[idh]) S.kn[idh].m = o.m; xong.push(idh); } continue; }
      break;
    }
    const L = DP.ngayTa(); L.luyen += CF.tamHap * gio / DP.CF.gioBuoi;   // tính vào tĩnh toạ trong ngày (tâm phiền)
    const p = []; if (tv) p.push(`tu vi +${Math.round(tv)}`); if (kn) p.push(`lĩnh ngộ +${Math.round(kn)}% tầng`); if (hoc) p.push(`lĩnh hội công pháp +${Math.round(hoc)}`);
    log(p.length ? `Tĩnh toạ hấp thụ ${gio} giờ: ${p.join(', ')}.` : `Tĩnh toạ ${gio} giờ: không còn gì để hấp thụ.`, p.length ? 'g' : 'm');
    return { tv, kn, hoc, xong };
  };
  HT.coViec = () => HT.coKho() || Object.keys(S.kn_hoc || {}).length > 0;
  // ---- bị động: tu vi tăng → hấp thụ thêm ----
  const cong0 = DP.cong; DP.cong = function () { const g = cong0.apply(this, arguments); try { const h = HT.dam(); if (g > 0 && h.muc) HT.doTv(g * CF.hapBiDong); HT.don(); } catch (e) { } return g; };
  const tu0 = KN.tu; KN.tu = function (id) { const g = tu0.apply(this, arguments); try { const h = HT.dam(); if (g > 0 && h.kn[id]) HT.doKn(id, g * CF.hapBiDongKn); HT.don(); } catch (e) { } return g; };
  const thu0 = DP.thu; DP.thu = function () { const r = thu0.apply(this, arguments); try { HT.don(); } catch (e) { } return r; };
  // ---- học công pháp: mọi nguồn vào lĩnh hội (tốn thời gian) ----
  KN.hocNgay = KN.hoc;
  KN.hoc = function (id, nguon, bo, ngay) {
    if (ngay || (window.TG && TG.ngam)) return KN.hocNgay(id, nguon, bo);   // bản sao mô phỏng: học ngay; ra thực tại thì thưởng "Học X" phải lĩnh hội
    NV.dam(); HT.dam(); const k = kGet(id), r = KN.lyDoKhongHoc(k, bo);
    if (!r.length && S.kn_hoc[id]) r.push('đang lĩnh hội');
    if (r.length) { log(`Không học được ${k ? k.ten : id}: ${r.join('; ')}.`, 'b'); return false; }
    const can = KN.diemHoc(k); S.kn_hoc[id] = { can, td: 0, nguon, mp: /mô phỏng/.test(nguon || '') };
    log(`Có được ${KN.LOAI_TEN[k.loai]} «${k.ten}» (${nguon}) — cần lĩnh hội ${can} điểm ≈ ${HT.uocGio(can / HT.tocHoc(id))} tĩnh toạ (Tĩnh toạ hấp thụ / lĩnh hội).`, 'a');
    return true;
  };
  const ly0 = KN.lyDoKhongHoc; KN.lyDoKhongHoc = function (k) { const r = ly0.apply(this, arguments); if (k && S.kn_hoc && S.kn_hoc[k.id] && !r.includes('đang lĩnh hội')) r.push('đang lĩnh hội'); return r; };
  // ---- hành động địa điểm ----
  if (typeof DD_ACT !== 'undefined') {
    const ok = d => HT.coViec && HT.coViec() && (d.id === 'nha_rieng' || ((d.nhom === 'tu' || d.id === 'khu_de_tu') && ddRe(d, /(khu_de_tu|noi_tu_luyen|kiem_trung|hoa_son|ham_bang|da_lang|cu_nham|tinh_xa|dat_ma)/)));
    CF.gio.forEach(g => DD_ACT.push({ k: 'hap' + g, ok, label: `Tĩnh toạ hấp thụ / lĩnh hội (${g} giờ)`, tip: 'Hấp thụ thưởng mô phỏng, lĩnh hội công pháp mới; tốn tâm lực như tĩnh toạ', gio: g, run: () => HT.chuDong(g) }));
  }
  // ---- mô phỏng: chạy mới thì bỏ kho cũ; nhận thưởng vào kho ----
  if (window.MP) {
    const chay0 = MP.chay; MP.chay = function (hid, o) { if (!MP.kiem(hid || S.huong || 'tu_luyen') && HT.coMp()) HT.bo('mô phỏng lần mới'); return chay0.apply(this, arguments); };
  }
  if (window.SH && SH.html) {
    const h0 = SH.html; SH.html = function () { let o = h0.apply(this, arguments); if (HT.coMp()) o = o.replace('<div class="ou">', `<p class="m" style="color:#a02a2a"><b>Lưu ý:</b> mô phỏng mới sẽ BỎ thưởng mô phỏng chưa hấp thụ (${HT.moTa()}).</p><div class="ou">`); return o; };
  }
  HT.moTa = () => {
    const h = HT.dam(), p = [];
    if (h.muc) p.push(`tới ${HT.tenMuc()} (còn ${Math.round(HT.conTv())} tu vi)`);
    Object.keys(h.kn).forEach(id => { const k = kGet(id); if (k) p.push(`«${k.ten}» tới tầng ${h.kn[id].tang} (${Math.round(h.kn[id].td)}%)`); });
    Object.keys(S.kn_hoc || {}).filter(id => S.kn_hoc[id].mp).forEach(id => { const k = kGet(id); if (k) p.push(`lĩnh hội «${k.ten}»`); });
    return p.join('; ');
  };
  // ---- giao diện: Đạo tu ----
  HT.html = () => {
    if (!HT.coViec()) return ''; const h = HT.dam(), ds = Object.keys(S.kn_hoc || {});
    let o = '<h3>Hấp thụ / lĩnh hội</h3>';
    if (h.muc) o += `<div class="o3"><span>Kho tu vi</span><b>tới ${esc(HT.tenMuc())}</b><span class="m">còn ${Math.round(HT.conTv())} tu vi${h.muc.td === 0 ? ' · lên cảnh giới chắc chắn' : ''} · ≈ ${HT.uocGio(HT.conTv() / HT.tocTv())} tĩnh toạ hấp thụ</span></div>`;
    Object.keys(h.kn).forEach(id => { const k = kGet(id); if (k) o += `<div class="o3"><span>Lĩnh ngộ</span><b>«${esc(k.ten)}» tới tầng ${h.kn[id].tang} (${Math.round(h.kn[id].td)}%)</b><span class="m">còn ${Math.round(HT.conKn(id))}% tầng · ≈ ${HT.uocGio(HT.conKn(id) / HT.tocKn(id))}</span></div>`; });
    ds.forEach(id => { const k = kGet(id), x = S.kn_hoc[id]; if (k) o += `<div class="o3"><span>Lĩnh hội</span><b>«${k.ten}»</b><span class="m">${Math.floor(x.td)}/${x.can} · còn ≈ ${HT.uocGio((x.can - x.td) / HT.tocHoc(id))}${x.mp ? ' · từ mô phỏng' : ''}</span></div>`; });
    return o + `<p class="m">Tĩnh toạ hấp thụ ở nhà / nơi tu (chọn ${CF.gio.join(' hoặc ')} giờ). Tu luyện thường hấp thụ thêm ×${CF.hapBiDong} lượng tu vi / lĩnh ngộ nhận được. Kho ghi <b>mức đạt trong mô phỏng</b>: tự tu tới mức đó thì kho tự xoá. Công pháp mới chỉ lĩnh hội khi tĩnh toạ hấp thụ.</p>`;
  };
  const dt0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { const o = dt0.apply(this, arguments), x = HT.html(); return x ? o.replace('<h3>Đột phá</h3>', x + '<h3>Đột phá</h3>') : o; };
})();
