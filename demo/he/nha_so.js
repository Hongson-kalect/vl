/* HỒ SƠ NHÀ (2026-12-17) — nhà là thực thể: liệt kê phòng, hiện trạng (ô trồng, lứa nuôi, người làm, kho) và thuế.
   Hiện ở bảng nhà của mình và khi xem mua một căn đang bỏ trống. Nạp sau luong_thuc.js. */
(function () {
  'use strict';
  if (!window.NHA || !NHA.lam || !window.TH) return;
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const loai = nut => ((DATA.dia_diem || {})[nut] || {}).khuon;
  const thueCua = (h, k) => { const b = (NHA.CF2 && NHA.CF2.thueKD[k]) || null; return b ? b[loai(h.nut)] || b.tran : 0; };
  const LUA = { luong: 'trồng lúa', thit: 'chăn nuôi', ruou: 'ủ rượu' }, MON = { luong: 'lương', thit: 'thịt', ruou: 'rượu' };
  const NGUOI = { lam: 'người làm', vien: 'hộ viện', hau: 'người hầu', hau2: 'người hầu', hau3: 'người hầu', su: 'gia sư', tt: 'tuỳ tùng' };
  NHA.hoSo = h => {
    const ct = h.ct || {}, dong = k => (h.dong && h.dong[k] ? ' · <b>đang đóng vì lỗ</b>' : ''), r = [];
    r.push(`Nhà chính mức ${h.muc || 1}`);
    if (ct.vuon) { const o = (h.o || []).filter(Boolean), so = window.VUON ? VUON.soO(h) : o.length; r.push(`Vườn: ${so} ô, đang trồng ${o.length}${o.length ? ` (${[...new Set(o.map(x => (TN.nl[x.id] || {}).t || x.id))].join(', ')})` : ''} — thuế ${thueCua(h, 'vuon')} bạc mỗi lần thu lô${dong('vuon')}`); }
    if (ct.trai) { const x = h.nong; r.push(`Trại: ${x ? `đang ${LUA[x.mon]}, ${x.sl} ${MON[x.mon]}, còn ${Math.max(0, x.xong - TH.idx())} tháng` : 'đang trống'} — thuế ${thueCua(h, 'trai')} bạc mỗi lứa${dong('trai')}`); }
    if (ct.xuong) r.push(`Xưởng${typeof ct.xuong === 'number' && ct.xuong > 1 ? ' ×' + ct.xuong : ''} — thuế ${thueCua(h, 'xuong')} bạc/tháng${dong('xuong')}`);
    if (ct.tro) r.push(`Nhà trọ: ${NHA.capPhong ? NHA.capPhong(h) : (h.muc || 1) * NHA.CF2.phongMuc} chỗ, đang có ${h.khach || 0} khách — thuế ${thueCua(h, 'tro')} bạc/tháng${dong('tro')}`);
    if (ct.gac) r.push('Phòng gác');
    const ng = Object.keys(NGUOI).filter(k => h[k] != null && NPCS[h[k]]).map(k => `${NGUOI[k]} ${NPCS[h[k]].ten}`);
    r.push(`Gia đinh: ${ng.length ? e(ng.join(', ')) : 'không'}`);
    const kho = h.kho || { an: 0, bac: 0 }, duoc = Object.values(h.duoc || {}).reduce((a, n) => a + n, 0);
    r.push(`Kho: ${kho.an} phần lương, ${kho.bac} bạc${duoc ? `, ${duoc} dược` : ''}`);
    r.push('Không có thuế đất, chỉ thuế kinh doanh.');
    return `<div class="m" style="margin-top:6px">${r.map(x => '· ' + x).join('<br>')}</div>`;
  };
  const m0 = NHA.html;
  NHA.html = () => {
    let r = m0(); const h = S.nhaO != null && S.gd && S.gd.nha[S.nhaO];
    if (h) r += `<div style="margin-top:6px"><b>Hồ sơ nhà</b></div>` + NHA.hoSo(h);
    if ((!h || h.nut !== S.node) && NHA.gioiHan(S.node)[0]) { const b = NHA.bo(S.node);
      r += b ? `<div style="margin-top:6px"><b>Căn đang bỏ trống ở đây (mua sẽ nhận nguyên hiện trạng)</b></div>` + NHA.hoSo(b) : `<div class="m" style="margin-top:6px">Mua ở đây là nhà mới mức 1, chưa có phòng nào; chỉ thuế khi mở kinh doanh.</div>`; }
    return r;
  };
  const l0 = NHA.lam;
  NHA.lam = lenh => { const cu = S.nhaO, r = l0(lenh); if (lenh === 'mua' && S.nhaO != null && S.nhaO !== cu) { const h = S.gd.nha[S.nhaO]; log(`Hồ sơ nhà: ${NHA.hoSo(h).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '')}`, 'm'); } return r; };
})();
