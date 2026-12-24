/* M1 — Khung mở khoá theo ĐẠI cảnh giới (đặc tả: demo/he/dot_pha_dac_ta.md; KE-HOACH-MO-KHOA-DAI-CANH-GIOI.md §6–7). MỌI SỐ LÀ TẠM, gom ở BANG.
   - BANG[d] (d = KN.daiNac): số ô vận theo nhóm (vo_ki, ngoai_cong, cong_phap, tam_phap), số ô ngoại vật, có nội lực không, và những thứ "sắp có" (chỉ ghi mô tả).
   - nhom(k): kĩ năng thuộc nhóm ô nào. Luật học/vận ở he/ky_nang.js; nội lực/ngoại vật ở he/chien.js; giao diện ở ui/ngan_keo.js, ui/he_ui.js, ui/tran_ui.js. */
(function () {
  const TEN_O = { vo_ki: 'Võ kĩ (đánh thường)', ngoai_cong: 'Ngoại công', cong_phap: 'Công pháp', tam_phap: 'Tâm pháp' };
  const O = ['vo_ki', 'ngoai_cong', 'cong_phap', 'tam_phap'];
  const mk = (vo_ki, ngoai_cong, cong_phap, tam_phap, ngoai_vat, noi_luc, khac) => ({ o: { vo_ki, ngoai_cong, cong_phap, tam_phap }, ngoai_vat, noi_luc, khac });
  const BANG = [
    mk(1, 0, 0, 0, 1, false, ['Trận: đánh thường bằng võ kĩ (1 ô) và ngoại công bị động; Slot kĩ năng chủ động tăng dần theo cảnh giới']),
    mk(1, 3, 0, 0, 2, false, ['Ám thương, ô dược dục (sắp có)']),
    mk(1, 3, 2, 4, 4, true, ['Công pháp và tâm pháp chủ động đặt vào Slot (mỗi lượt một hành động)', 'Nấc 5: nội lực hồi dần trong trận (theo Linh)', 'Tương sinh tương khắc, tẩu hoả nhập ma']),
    mk(1, 3, 3, 4, 4, true, ['Chu Thiên: mỗi giây trong trận hồi khí huyết + nội công; ngoài bản đồ tự hồi mỗi giờ khi không thương', 'Linh Giác: tăng né tránh, hội tâm, có thể phát hiện kẻ phục kích (hiện ở tab Chỉ số)', 'Tắc nghẽn kinh mạch: đột phá xung mạch thất bại có thể tắt Chu Thiên một thời gian']),
    mk(1, 3, 4, 4, 4, true, ['Nấc 12: kình lực, đòn gây thêm Thế (theo Lực)', 'Uy Áp, điều tức, dung hợp (sắp có)']),
    mk(1, 3, 5, 4, 4, true, ['Nấc 16: võ ý, địch hồi Thế chậm (theo Linh × tư chất binh khí)', 'Cảm Thiên, Vạn Pháp Quy Tông (sắp có)']),
    mk(1, 3, 6, 5, 4, true, [])
  ];
  // mo_ta[d]: những gì MỞ THÊM ở đại d so với đại trước (dựng từ chênh lệch + ghi chú)
  BANG.forEach((b, d) => {
    const p = d ? BANG[d - 1] : null, r = [];
    O.forEach(k => { const t = b.o[k], c = p ? p.o[k] : 0; if (t > c) r.push(`${TEN_O[k]} ${t} ô${k === 'ngoai_cong' && t === 3 ? ' (1 chính + 2 phụ)' : ''}`); });
    if (b.noi_luc && !(p && p.noi_luc)) r.push('Nội lực (thanh nội công, chiêu tốn nội công)');
    { const P = (window.DATA_HE || {}).phap_bao, tatPb = /[?&]pb=0(&|$)/.test(location.search), so = x => (P && !tatPb && x > 0 ? P.chung.o_phap_bao[x - 1] || 0 : 0); b.phap_bao = so(d); if (so(d) > so(d - 1)) r.push(`Pháp bảo ${so(d)} ô`); }
    if (b.ngoai_vat > (p ? p.ngoai_vat : 0)) r.push(`Ngoại vật ${b.ngoai_vat} ô`);
    b.mo_ta = r.concat(b.khac);
  });

  const MK = window.MK = {
    BANG, TEN_O, O,
    dai: () => window.KN ? KN.daiNac(S.nac) : 0,
    cur: () => BANG[Math.max(0, Math.min(BANG.length - 1, MK.dai()))],
    co(key) { const c = MK.cur(); return key in c.o ? c.o[key] > 0 : !!c[key]; },
    // nhóm ô của kĩ năng
    nhom(k) {
      if (!k) return null; if (k.loai === 'vo_ki') return 'vo_ki'; if (k.loai === 'cong_phap') return 'cong_phap';
      if (k.loai === 'tam_phap') return k.nguyen_to === 'vo' && ['the_chat', 'phong_ngu'].includes((k.rieng || {}).vai_tro) ? 'ngoai_cong' : 'tam_phap';
      return null;
    },
    // di trú ván cũ (trận mô hình E: 1 ô võ kĩ): đang vận >1 võ kĩ thì giữ cái đầu trong kn_uu/kn_van, thôi vận phần còn lại
    diTru() {
      const van = S.kn_van; if (!van || !window.KN) return; const vk = id => KN.get(id) && KN.get(id).loai === 'vo_ki', ds = van.filter(vk); if (ds.length <= 1) return;
      const uu = (S.kn_uu || []).find(id => ds.includes(id)), giu = uu || ds[0]; S.kn_van = van.filter(id => !vk(id) || id === giu);
      if (S.kn_uu) S.kn_uu = S.kn_uu.filter(id => S.kn_van.includes(id) || id.slice(0, 3) === 'ak:');
      if (window.log) log(`Ô võ kĩ nay chỉ còn 1 (đánh thường): giữ «${KN.get(giu).ten}», thôi vận ${ds.length - 1} võ kĩ còn lại.`, 'm');
    },
    // số kĩ năng đang vận trong nhóm (bỏ qua id nếu có)
    dung(nhom, boQua) { return (S.kn_van || []).filter(id => id !== boQua && MK.nhom(KN.get(id)) === nhom).length; },
    // còn chỗ vận kĩ năng k không? trả { ok, nhom, dung, max }
    oTrong(k) { const nh = MK.nhom(k), max = nh ? MK.cur().o[nh] : 99, dung = nh ? MK.dung(nh, k && k.id) : 0; return { ok: dung < max, nhom: nh, dung, max }; },
    // ---- giao diện (HTML cho tab "Cảnh giới" của Hồ sơ) ----
    html() {
      const d = MK.dai(), c = MK.cur(), tenDai = KN.DAI_TEN[d] || '', n = window.CG ? CG.ten(S.nac) : '';
      let h = `<p class="m" style="margin:2px 0 8px">Đại cảnh giới: <b>${tenDai.replace(/^\d+\.\s*/, '')}</b> · tiểu cảnh giới: <b>${n}</b> (nấc ${S.nac})</p>`;
      h += '<h3>Ô kĩ năng</h3>' + O.map(k => `<div class="o3"><span>${TEN_O[k]}</span><b>${c.o[k] ? MK.dung(k) + '/' + c.o[k] : '—'}</b><span class="m">${c.o[k] ? 'đang vận / tối đa' : 'chưa mở'}</span></div>`).join('');
      if (window.CHIEN) h += `<div class="o3"><span>Slot kĩ năng</span><b>${CHIEN.soSlot(S.nac)}</b><span class="m">kĩ năng chủ động ra trong trận</span></div>`;
      h += `<div class="o3"><span>Ngoại vật</span><b>${c.ngoai_vat}</b><span class="m">ô dùng trong trận</span></div><div class="o3"><span>Nội lực</span><b>${c.noi_luc ? 'có' : '—'}</b><span class="m">${c.noi_luc ? '' : 'chưa mở (mở ở Nội Tức)'}</span></div>`;
      const daMo = []; for (let i = 0; i <= d; i++) BANG[i].mo_ta.forEach(s => daMo.push(s));
      h += `<h3>Đã mở</h3><ul style="margin:2px 0 6px 18px;padding:0">${daMo.map(s => `<li>${s}</li>`).join('')}</ul>`;
      if (BANG[d + 1]) h += `<h3>Đại cảnh giới kế: ${(KN.DAI_TEN[d + 1] || '').replace(/^\d+\.\s*/, '')}</h3><ul style="margin:2px 0 6px 18px;padding:0">${BANG[d + 1].mo_ta.map(s => `<li>${s}</li>`).join('')}</ul>`;
      if (window.DP) h += '<h3>Đột phá</h3>' + DP.htmlDotPha();
      return h;
    }
  };
})();
