/* G2.7e-2 — Hấp thụ thưởng mô phỏng + lĩnh hội công pháp tốn thời gian (the_gioi/77 §6, chốt 2026-11-26). MỌI SỐ LÀ TẠM, gom ở HT.CF.
   - S.hap = { tv, den, kn: {id: % tầng}, mp } — kho thưởng mô phỏng chờ hấp thụ (tu vi / cảnh giới / thuần thục). Mô phỏng tiếp thì bỏ kho cũ.
     · Chủ động: "Tĩnh toạ hấp thụ" chọn số giờ (thời gian trôi, tốn tâm lực như tĩnh toạ, hiệu suất theo tâm lực / tâm phiền).
     · Bị động: mỗi lần tu vi tăng (tu luyện, luyện võ, trận…), lấy thêm từ kho hapBiDong × lượng đó; tu luyện kĩ năng có kho thuần thục cũng vậy.
     · Tốc độ ∝ hệ số tu luyện (DP.tuBuoi gồm tâm pháp ×T, ngộ tính). Kho cảnh giới (den): tu vi đầy thì CHẮC CHẮN lên nấc (không thử tỉ lệ, không đan — Q8).
   - S.kn_hoc = { id: { can, td, nguon, mp } } — công pháp đang lĩnh hội (MỌI nguồn: mua, thầy truyền, cơ duyên, mô phỏng). can = KN.diemHoc.
     Chỉ tiến khi "Tĩnh toạ hấp thụ / lĩnh hội" (chủ động); tốc độ / giờ = hapHoc × KN.tienDo(k, 1, 1, tư chất) × T × ngộ tính. Xong thì học thật (KN.hocNgay). */
(function () {
  'use strict';
  if (!window.KN || !window.DP) return;
  const CF = { hapTv: 3, hapKn: 3, hapHoc: 1, hapBiDong: 0.5, tamHap: 0.5, gio: [3, 8] };   // tamHap: tâm lực mỗi giờ hấp thụ = tamHap × tĩnh toạ
  const HT = window.HT = { CF };
  const kGet = id => KN.get(id);
  const tcK = k => k.tu_chat_can && S.tc ? (S.tc[k.tu_chat_can.khoa] || 10) : 20;
  const tenNac = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  HT.dam = () => { if (!S.hap) S.hap = { tv: 0, den: null, kn: {} }; if (!S.hap.kn) S.hap.kn = {}; if (!S.kn_hoc) S.kn_hoc = {}; return S.hap; };
  HT.coKho = () => { const h = HT.dam(); return h.tv > 0.5 || Object.keys(h.kn).some(id => h.kn[id] > 0.5); };
  HT.coMp = () => HT.coKho() || Object.values(S.kn_hoc || {}).some(x => x.mp);
  HT.bo = lyDo => {
    const h = HT.dam(), mp = Object.keys(S.kn_hoc).filter(id => S.kn_hoc[id].mp);
    if (!HT.coMp()) return; S.hap = { tv: 0, den: null, kn: {} }; mp.forEach(id => delete S.kn_hoc[id]);
    log(`Bỏ thưởng mô phỏng chưa hấp thụ (${lyDo}).`, 'm');
  };
  // tốc độ (mỗi giờ, hiệu suất đầy)
  HT.tocTv = () => CF.hapTv * DP.tuBuoi(S.nac, S) / DP.CF.gioBuoi * DP.hsNgo(S.ngo);
  HT.tocKn = id => { const k = kGet(id), s = S.kn[id]; return k && s ? CF.hapKn * KN.tienDo(k, s.tang, 1, tcK(k)) * DP.T(S) : 0; };
  HT.tocHoc = id => { const k = kGet(id); return k ? CF.hapHoc * KN.tienDo(k, 1, 1, tcK(k)) * DP.T(S) * DP.hsNgo(S.ngo) : 0; };
  // lên nấc chắc chắn (kho cảnh giới)
  const lenNac = () => {
    const n = S.nac + 1, d0 = KN.daiNac(S.nac), n0 = S.nac; S.nac = n; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tl = mx('the_luc'); S.tam = mx('tam_luc'); S.dp = DP.moi();
    log(`HẤP THỤ XONG MỘT TẦNG CẢNH GIỚI: lên ${tenNac(n)} (chắc chắn thành, không cần đan).`, 'a');
    const d = KN.daiNac(n); if (d !== d0 && window.MK && MK.BANG[d]) log(`Mở khoá: ${MK.BANG[d].mo_ta.join('; ')}.`, 'a');
    if (window.AY && AY.dotPha) AY.dotPha(n0);
  };
  // đổ lượng tu vi x từ kho vào thanh; trả lượng đã dùng
  HT.doTv = x => {
    const h = HT.dam(); let dung = 0; x = Math.min(x, h.tv);
    while (x > 0.01) {
      const o = DP.dam(), c = DP.can(S.nac + 1); if (!isFinite(c)) break; const cho = c - o.td;
      if (cho <= 0) { if (h.den && S.nac < h.den) { lenNac(); continue; } break; }
      const v = Math.min(cho, x); o.td += v; x -= v; dung += v; h.tv -= v;
      if (o.td >= c && h.den && S.nac < h.den) lenNac();
    }
    if (h.tv < 0.5) { h.tv = 0; if (h.den) { if (S.nac < h.den && DP.du() ) lenNac(); h.den = null; } }
    return dung;
  };
  HT.doKn = (id, x) => {
    const h = HT.dam(), k = kGet(id), s = S.kn[id]; if (!k || !s || !(h.kn[id] > 0)) return 0; x = Math.min(x, h.kn[id]);
    if (s.tang >= k.so_tang) { delete h.kn[id]; return 0; }
    s.td += x; h.kn[id] -= x; let len = 0; while (s.td >= 100 && s.tang < k.so_tang) { s.td -= 100; s.tang++; len++; } if (s.tang >= k.so_tang) { s.td = 0; delete h.kn[id]; }
    if (h.kn[id] != null && h.kn[id] < 0.5) delete h.kn[id];
    if (len) { log(`Hấp thụ lĩnh ngộ: «${k.ten}» lên tầng ${s.tang}/${k.so_tang}.`, 'a'); if (k.tu_chat_can && k.tu_chat_can.khoa) NV.themTc(k.tu_chat_can.khoa, len); }
    return x;
  };
  // ---- nhận thưởng mô phỏng vào kho (gọi từ MP.nhan) ----
  HT.nhan = (t, r) => {
    const h = HT.dam(); S.hap = h; h.mp = r.id;
    if (t.id === 'cg') {
      let tong = -DP.dam().td; for (let n = S.nac + 1; n <= t.den; n++) tong += DP.can(n);
      h.tv = Math.max(0, tong); h.den = t.den;
      log(`Thưởng mô phỏng vào kho hấp thụ: cảnh giới → ${tenNac(t.den)} (${Math.round(h.tv)} tu vi, ≈ ${HT.uocGio(h.tv / HT.tocTv())} tĩnh toạ hấp thụ; tu luyện thường cũng hấp thụ dần). Hấp thụ xong chắc chắn lên.`, 'a');
    } else if (t.id === 'td') {
      h.tv = t.g; h.den = null; log(`Thưởng mô phỏng vào kho hấp thụ: tu vi +${t.g} (≈ ${HT.uocGio(t.g / HT.tocTv())} tĩnh toạ hấp thụ).`, 'a');
    } else if (t.id === 'kn') {
      t.kn.forEach(x => { const s = S.kn[x.id]; if (!s) return; const d = (x.tang - s.tang) * 100 + (x.td - s.td); if (d > 0) h.kn[x.id] = (h.kn[x.id] || 0) + d; });
      log(`Thưởng mô phỏng vào kho hấp thụ: thuần thục — ${t.mo}.`, 'a');
    }
  };
  HT.uocGio = g => !isFinite(g) ? "—" : `${Math.max(1, Math.round(g))} giờ`;
  // ---- chủ động: tĩnh toạ hấp thụ / lĩnh hội h giờ (gọi trong hành động địa điểm; thời gian do ddChay cộng) ----
  HT.chuDong = gio => {
    const h = HT.dam(); let tv = 0, kn = 0, hoc = 0; const xong = [];
    for (let i = 0; i < gio; i++) {
      const hs = DP.hsThanh(S.tam / mx('tam_luc')) * DP.hsPhien(S.tphien); S.tam = Math.max(0, S.tam - Math.round(CF.tamHap * DP.CF.tamGio * mx('tam_luc')));
      if (h.tv > 0.5) { tv += HT.doTv(HT.tocTv() * hs); continue; }
      const idk = Object.keys(h.kn).find(id => h.kn[id] > 0.5); if (idk) { kn += HT.doKn(idk, HT.tocKn(idk) * hs); continue; }
      const idh = Object.keys(S.kn_hoc)[0]; if (idh) { const o = S.kn_hoc[idh]; const v = HT.tocHoc(idh) * hs; o.td += v; hoc += v; if (o.td >= o.can) { delete S.kn_hoc[idh]; KN.hocNgay(idh, o.nguon); xong.push(idh); } continue; }
      break;
    }
    const L = DP.ngayTa(); L.luyen += CF.tamHap * gio / DP.CF.gioBuoi;   // tính vào tĩnh toạ trong ngày (tâm phiền)
    const p = []; if (tv) p.push(`tu vi +${Math.round(tv)}`); if (kn) p.push(`lĩnh ngộ +${Math.round(kn)}% tầng`); if (hoc) p.push(`lĩnh hội công pháp +${Math.round(hoc)}`);
    log(p.length ? `Tĩnh toạ hấp thụ ${gio} giờ: ${p.join(', ')}.` : `Tĩnh toạ ${gio} giờ: không còn gì để hấp thụ.`, p.length ? 'g' : 'm');
    return { tv, kn, hoc, xong };
  };
  HT.coViec = () => HT.coKho() || Object.keys(S.kn_hoc || {}).length > 0;
  // ---- bị động: tu vi tăng → hấp thụ thêm ----
  const cong0 = DP.cong; DP.cong = function () { const g = cong0.apply(this, arguments); try { const h = HT.dam(); if (g > 0 && h.tv > 0.5) HT.doTv(g * CF.hapBiDong); } catch (e) { } return g; };
  const tu0 = KN.tu; KN.tu = function (id) { const g = tu0.apply(this, arguments); try { const h = HT.dam(); if (g > 0 && h.kn[id] > 0.5) HT.doKn(id, g * CF.hapBiDong); } catch (e) { } return g; };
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
    const ok = d => HT.coViec && HT.coViec() && (d.id === 'nha_rieng' || (d.nhom === 'tu' && ddRe(d, /(noi_tu_luyen|kiem_trung|hoa_son|ham_bang|da_lang|cu_nham|tinh_xa|dat_ma)/)));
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
    if (h.tv > 0.5) p.push(`${h.den ? 'cảnh giới → ' + tenNac(h.den) + ', ' : ''}${Math.round(h.tv)} tu vi`);
    Object.keys(h.kn).forEach(id => { const k = kGet(id); if (k && h.kn[id] > 0.5) p.push(`«${k.ten}» ${Math.round(h.kn[id])}% tầng`); });
    Object.keys(S.kn_hoc || {}).filter(id => S.kn_hoc[id].mp).forEach(id => { const k = kGet(id); if (k) p.push(`lĩnh hội «${k.ten}»`); });
    return p.join('; ');
  };
  // ---- giao diện: Đạo tu ----
  HT.html = () => {
    const h = HT.dam(), ds = Object.keys(S.kn_hoc || {}); if (!HT.coViec()) return '';
    let o = '<h3>Hấp thụ / lĩnh hội</h3>';
    if (h.tv > 0.5) o += `<div class="o3"><span>Kho tu vi</span><b>${Math.round(h.tv)}</b><span class="m">${h.den ? 'cảnh giới → ' + tenNac(h.den) + ' (chắc chắn lên) · ' : ''}≈ ${HT.uocGio(h.tv / HT.tocTv())} tĩnh toạ hấp thụ</span></div>`;
    Object.keys(h.kn).forEach(id => { const k = kGet(id); if (k && h.kn[id] > 0.5) o += `<div class="o3"><span>Lĩnh ngộ</span><b>«${k.ten}»</b><span class="m">${Math.round(h.kn[id])}% tầng · ≈ ${HT.uocGio(h.kn[id] / HT.tocKn(id))}</span></div>`; });
    ds.forEach(id => { const k = kGet(id), x = S.kn_hoc[id]; if (k) o += `<div class="o3"><span>Lĩnh hội</span><b>«${k.ten}»</b><span class="m">${Math.floor(x.td)}/${x.can} · còn ≈ ${HT.uocGio((x.can - x.td) / HT.tocHoc(id))}${x.mp ? ' · từ mô phỏng' : ''}</span></div>`; });
    return o + `<p class="m">Tĩnh toạ hấp thụ ở nhà / nơi tu (chọn ${CF.gio.join(' hoặc ')} giờ). Tu luyện thường cũng hấp thụ dần kho tu vi (×${CF.hapBiDong}); công pháp mới chỉ lĩnh hội khi tĩnh toạ hấp thụ.</p>`;
  };
  const dt0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { const o = dt0.apply(this, arguments), x = HT.html(); return x ? o.replace('<h3>Đột phá</h3>', x + '<h3>Đột phá</h3>') : o; };
})();
