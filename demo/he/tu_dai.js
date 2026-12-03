/* Tu luyện / hấp thụ DÀI NGÀY (người dùng 2026-11-26): tránh bấm 8 giờ lặp lại. MỌI SỐ LÀ TẠM, gom ở TDN.CF.
   - Hành động "Tu luyện / hấp thụ dài ngày…" ở nhà / nơi tu mở ngăn có THANH KÉO: kéo theo SỐ NGÀY (hiện tu vi, lĩnh ngộ, lĩnh hội ước nhận)
     hoặc kéo theo LƯỢNG TU VI (hiện số ngày cần).
   - Hai chế độ: "Tu luyện thường" (mỗi ngày: tĩnh toạ, điều tức, tĩnh toạ, điều tức — tránh tâm phiền) · "Hấp thụ / lĩnh hội" (có kho thưởng mô phỏng
     hoặc công pháp đang lĩnh hội; mỗi ngày: hấp thụ 4 giờ, tĩnh toạ, điều tức, hấp thụ 4 giờ).
   - Ước tính = chạy thử MỘT ngày trên bản sao (TG.chup/ngầm) rồi nhân; thực hiện = chạy thật từng ngày, DỪNG khi có sự kiện, kẻ tìm tới, bị thương,
     tu vi đầy (bình cảnh), kho hết, hoặc đạt lượng đã kéo. */
(function () {
  'use strict';
  if (!window.DP || !window.TG) return;
  return;   // B0.4 (the_gioi/91 §3): bỏ tu luyện dài ngày — Sang tháng chính là tu dài (tinh lực dư → nội công)
  const CF = { ngayMax: 60, lich: { tu: ['tinh', 'dieu', 'tinh', 'dieu'], hap: ['hap4', 'tinh', 'dieu', 'hap4'] } };
  const TDN = window.TDN = { CF };
  const tich = () => { let t = DP.dam().td; for (let n = 2; n <= S.nac; n++) t += DP.can(n); return t; };
  const knTong = () => Object.values(S.kn || {}).reduce((s, x) => s + (x.tang || 0) * 100 + (x.td || 0), 0);
  const hocTong = () => Object.values(S.kn_hoc || {}).reduce((s, x) => s + (x.td || 0), 0) + Object.keys(S.kn || {}).length * 1000;
  const noiNha = () => { const d = (ddKhu().dia_diem || []).find(x => x.id === S.dd); return d || { id: 'nha_rieng', ten: 'Nhà', nhom: 'dv' }; };
  const okNoi = d => d && (d.id === 'nha_rieng' || ((d.nhom === 'tu' || d.id === 'khu_de_tu') && ddRe(d, /(khu_de_tu|noi_tu_luyen|kiem_trung|hoa_son|ham_bang|da_lang|cu_nham|tinh_xa|dat_ma)/)));
  // một việc trong lịch ngày
  const lam = (k, d) => {
    if (k === 'tinh') { const a = DD_ACT.find(x => x.k === (d.id === 'nha_rieng' ? 'luyen_nha' : 'luyen')); if (a) a.run(d); ddTroiGio(3); }
    else if (k === 'dieu') { const a = DD_ACT.find(x => x.k === 'dieu_tuc'); if (a) a.run(d); ddTroiGio(1); }
    else if (k === 'hap4') { if (window.HT && HT.coViec()) HT.chuDong(4); ddTroiGio(4); }
  };
  const dungLai = () => S.chet ? 'tử vong' : S.dang ? 'có sự kiện' : S.ay ? 'có người tìm tới' : (window.TT && TT.cur()) ? 'bị thương' : '';
  // chạy một ngày (từ sáng); trả lý do dừng giữa chừng
  const motNgay = (mode, d) => {
    if (S.gio > 8) ddTroiGio(24 - S.gio + 6); else if (S.gio < 6) ddTroiGio(6 - S.gio);
    for (const k of CF.lich[mode]) { const ly = dungLai(); if (ly) return ly; if (mode === 'tu' && DP.du()) return 'tu vi đã đầy (bình cảnh)'; if (mode === 'hap' && !(window.HT && HT.coViec())) return 'đã hấp thụ hết'; lam(k, d); }
    return dungLai();
  };
  // ước tính một ngày (bản sao, không đổi thực tại)
  TDN.uoc = mode => {
    const k = [mode, S.ngay, S.nac, Math.round(DP.dam().td), S.hap && S.hap.muc ? S.hap.muc.nac + ':' + S.hap.muc.td : '', Object.keys(S.kn_hoc || {}).length].join('|');
    if (TDN._u && TDN._u.k === k) return TDN._u;
    const c = TG.chup(), t0 = tich(), k0 = knTong(), h0 = hocTong(); let ly = '';
    TG.batNgam(); try { ly = motNgay(mode, noiNha()); } catch (e) { ly = 'lỗi'; }
    const r = { k, tv: tich() - t0, kn: knTong() - k0, hoc: hocTong() - h0, ly };
    TG.tatNgam(); TG.khoiPhuc(c); TDN._u = r; return r;
  };
  TDN.tranTv = mode => mode === 'hap' ? (window.HT ? Math.round(HT.conTv()) : 0) : Math.max(0, Math.round(DP.can(S.nac + 1) - DP.dam().td));
  // chạy thật
  TDN.chay = (mode, soNgay, tvMuon) => {
    const d = noiNha(); if (!okNoi(d)) { log('Phải ở nhà hoặc nơi tu luyện.', 'b'); return; }
    const t0 = tich(), k0 = knTong(), n0 = S.ngay; let ly = '', n = 0;
    const r0 = window.render; window.render = () => { };
    try {
      for (; n < soNgay; n++) {
        ly = motNgay(mode, d); if (ly) break;
        if (tvMuon && tich() - t0 >= tvMuon) { ly = 'đạt lượng tu vi đã định'; n++; break; }
        if (mode === 'tu' && DP.du()) { ly = 'tu vi đã đầy (bình cảnh)'; n++; break; }
        if (mode === 'hap' && !(window.HT && HT.coViec())) { ly = 'đã hấp thụ hết'; n++; break; }
        if (n < soNgay - 1) ddTroiGio(24 - S.gio + 6);
      }
    } finally { window.render = r0; }
    log(`${mode === 'hap' ? 'Bế quan hấp thụ' : 'Bế quan tu luyện'} ${S.ngay - n0 + 1} ngày: tu vi +${Math.round(tich() - t0)}${knTong() - k0 > 0 ? `, lĩnh ngộ +${Math.round(knTong() - k0)}% tầng` : ''}${ly ? ' — dừng: ' + ly : ''}.`, ly && !/đạt|đầy|hết/.test(ly) ? 'b' : 'a');
    render();
  };
  // ---------- ngăn ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const st = () => { const u = UI.st; if (!u.tdn) u.tdn = { mode: 'tu', theo: 'ngay', v: 7 }; if (u.tdn.mode === 'hap' && !(window.HT && HT.coViec())) u.tdn.mode = 'tu'; return u.tdn; };
  const tinh = o => {
    const u = TDN.uoc(o.mode), tran = TDN.tranTv(o.mode), per = Math.max(1, u.tv);
    let ngay, tv;
    if (o.theo === 'ngay') { ngay = o.v; tv = Math.min(tran || Infinity, per * ngay); if (tran && per * ngay > tran) ngay = Math.ceil(tran / per); }
    else { tv = Math.min(o.v, tran); ngay = Math.ceil(tv / per); }
    return { u, tran, per, ngay: Math.max(1, Math.min(CF.ngayMax, ngay)), tv: Math.round(tv), kn: Math.round(u.kn * ngay), hoc: Math.round(u.hoc * ngay) };
  };
  const moTa = o => { const x = tinh(o); return `≈ <b>${x.ngay} ngày</b> · tu vi <b>+${x.tv.toLocaleString('vi-VN')}</b>${x.kn ? ` · lĩnh ngộ +${x.kn}% tầng` : ''}${x.hoc > 0 && x.hoc < 1e5 ? ` · lĩnh hội công pháp +${x.hoc}` : ''}<br><span class="m">Mỗi ngày ≈ ${Math.round(x.per).toLocaleString('vi-VN')} tu vi${x.tran ? ` · còn tối đa ${x.tran.toLocaleString('vi-VN')} (${o.mode === 'hap' ? 'kho' : 'tới bình cảnh'})` : ''}${x.u.ly ? ` · ngày thử bị dừng: ${esc(x.u.ly)}` : ''}. Sự kiện, kẻ tìm tới, bị thương sẽ làm dừng giữa chừng.</span>`; };
  TDN.ngan = {
    tit: 'Tu luyện / hấp thụ dài ngày',
    ve() {
      const o = st(), coHap = window.HT && HT.coViec(), tran = TDN.tranTv(o.mode);
      const max = o.theo === 'ngay' ? CF.ngayMax : Math.max(1, tran), step = o.theo === 'ngay' ? 1 : Math.max(1, Math.round(max / 100));
      if (o.v > max) o.v = max; if (o.v < 1) o.v = 1;
      let h = `<div class="row" style="gap:4px;flex-wrap:wrap"><button class="u-btn${o.mode === 'tu' ? ' son' : ''}" data-tdm="tu">Tu luyện thường</button>${coHap ? `<button class="u-btn${o.mode === 'hap' ? ' son' : ''}" data-tdm="hap">Hấp thụ / lĩnh hội</button>` : ''}</div>`;
      h += `<p class="m">${o.mode === 'hap' ? 'Mỗi ngày: hấp thụ 4 giờ, tĩnh toạ 3 giờ, điều tức 1 giờ, hấp thụ 4 giờ.' : 'Mỗi ngày: tĩnh toạ 3 giờ, điều tức, tĩnh toạ 3 giờ, điều tức (không sinh tâm phiền).'}</p>`;
      h += `<div class="row" style="gap:4px"><button class="u-btn${o.theo === 'ngay' ? ' son' : ''}" data-tdt="ngay">Kéo theo số ngày</button><button class="u-btn${o.theo === 'tv' ? ' son' : ''}" data-tdt="tv">Kéo theo tu vi</button></div>`;
      h += `<div style="margin:8px 0"><input type="range" id="tdn_v" min="1" max="${max}" step="${step}" value="${o.v}" style="width:100%"><div class="m" style="text-align:right">${o.theo === 'ngay' ? '<span id="tdn_n">' + o.v + '</span> ngày' : 'tu vi <span id="tdn_n">' + o.v.toLocaleString('vi-VN') + '</span>'}</div></div>`;
      h += `<p id="tdn_mo" style="margin:4px 0">${moTa(o)}</p><div class="row"><button class="u-btn son" id="tdn_ok">Bắt đầu</button></div>`;
      return h;
    },
    gan(nt) {
      const o = st(), ve = () => UI.ngan.ve();
      nt.querySelectorAll('[data-tdm]').forEach(b => b.onclick = () => { o.mode = b.dataset.tdm; ve(); });
      nt.querySelectorAll('[data-tdt]').forEach(b => b.onclick = () => { o.theo = b.dataset.tdt; o.v = o.theo === 'ngay' ? 7 : Math.max(1, Math.round(TDN.tranTv(o.mode) / 2)); ve(); });
      const r = nt.querySelector('#tdn_v'); if (r) r.oninput = () => { o.v = +r.value; nt.querySelector('#tdn_n').textContent = o.theo === 'ngay' ? o.v : o.v.toLocaleString('vi-VN'); nt.querySelector('#tdn_mo').innerHTML = moTa(o); };
      const ok = nt.querySelector('#tdn_ok'); if (ok) ok.onclick = () => { const x = tinh(o); UI.ngan.dong(); TDN.chay(o.mode, x.ngay, o.theo === 'tv' ? o.v : 0); };
    }
  };
  if (typeof DD_ACT !== 'undefined') DD_ACT.push({ k: 'tu_dai', ok: okNoi, label: 'Tu luyện / hấp thụ dài ngày…', tip: 'Chọn số ngày hoặc lượng tu vi bằng thanh kéo; tự dừng khi có chuyện', gio: 0,
    run: () => { if (window.UI && UI.st) { UI.them = UI.them || {}; UI.them.tdn = TDN.ngan; UI.mo('tdn'); } } });
})();
