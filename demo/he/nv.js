/* P1 — Nhân vật: chỉ số + tư chất + thức hải (the_gioi/25 §2–§3, CHỐT hướng; SỐ LÀ TẠM để chơi thử).
   - Chỉ số gốc theo nấc (giữ công thức cũ của demo cho 4 thanh, tấn công, phòng ngự) + cộng từ kĩ năng đang vận (P3) + S.pv cũ.
   - Thức hải = tối đa tâm lực = sức chứa kĩ năng đang vận. Tổng chi phí vượt thức hải thì mọi bị động nhân thức_hải/tổng (loãng, không cấm).
   - Thể lực ≥60% không giảm; cạn còn 75% (scale tấn công, phòng ngự; tốc độ nhẹ). Tâm lực scale nội công, chính xác (nhẹ), hội tâm.
   - Tư chất: 10 nguyên tố + 7 binh khí + 2 nghề (dan, ren_duc), 0–100, trần = 30 + 4 × nấc; gốc theo xuất thân (xuat_than.json «tu_chat»). */
(function () {
  const H = window.DATA_HE || {}, KF = H.ky_nang_khung || {};
  const NT = Object.keys(KF.nguyen_to || {}), BK = Object.keys(KF.binh_khi || {}), NGHE = ['dan', 'ren_duc'];
  const TEN_TC = Object.assign({}, ...NT.map(k => ({ [k]: KF.nguyen_to[k].ten })), ...BK.map(k => ({ [k]: KF.binh_khi[k].replace(/ \(mới\)/, '') })), { dan: 'Luyện đan', ren_duc: 'Rèn đúc', y: 'Y thuật' });
  const MUC = { thap: 10, vua: 30, cao: 55 };            // tư chất tối thiểu để học theo tu_chat_can.muc (tạm)
  const CS = ['khi_huyet', 'noi_cong', 'the_luc', 'thuc_hai', 'tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac', 'ne_tranh', 'xuyen_giap', 'hut_mau'];
  const tr = k => (window.TRAN ? TRAN.cua(k) : 0);   // cải mệnh, pháp bảo, nhánh võ đạo: đã kẹp trần (he/tran.js)
  const NV = window.NV = {
    NE_TOC: 0.8,   // né tránh sinh từ tốc độ
    NT, BK, NGHE, TEN_TC, MUC, CS,
    dam() {     // bảo đảm S có trường mới (ván mới / save cũ)
      if (!S.tc) {
        const g = XT.cua('tu_chat'); S.tc = {};
        [...NT, ...BK, ...NGHE].forEach(k => S.tc[k] = g[k] !== undefined ? g[k] : 5 + Math.floor(rnd() * 16));
        if (g.y !== undefined) S.tc.y = g.y;   // tư chất y chỉ xuất thân có ghi (nghề y đọc; không có thì coi là 15)
      }
      else if (!('chuy' in S.tc)) { S.tc.chuy = 5 + Math.floor(rnd() * 16); S.tc.doan = 5 + Math.floor(rnd() * 16); }   // ván cũ: thêm Chùy, Đoản binh (105 §3)
      if (!S.dp) S.dp = { v: 2, td: 0, dk: {}, biet: 0, hv: {} };   // P5 — tiến độ đột phá (he/dot_pha.js)
      if (!S.kn) S.kn = {}; if (!S.kn_van) S.kn_van = []; if (S.kn_tu === undefined) S.kn_tu = null;
      if (window.MK && MK.diTru) MK.diTru();   // ván cũ có >1 võ kĩ đang vận
    },
    tran: () => 30 + 4 * S.nac,
    themTc(k, d, lyDo) { NV.dam(); if (!(k in S.tc)) return 0; const o = S.tc[k]; S.tc[k] = Math.max(0, Math.min(NV.tran(), o + d)); if (S.tc[k] !== o && lyDo !== false) log(`Tư chất ${TEN_TC[k] || k} ${o} → ${S.tc[k]}${S.tc[k] >= NV.tran() ? ' (chạm trần cảnh giới)' : ''}.`, 'g'); return S.tc[k] - o; },
    mucTc(v) { return v >= MUC.cao ? 'cao' : v >= MUC.vua ? 'vừa' : v >= MUC.thap ? 'thấp' : 'kém'; },
    // chỉ số gốc theo nấc (tạm, giữ nhịp demo cũ)
    // Đường cong cảnh giới (chốt 2026-11-25): ĐẠI cảnh giới là bước nhảy. Khí huyết/tấn công/phòng ngự nhân BUOC.tieu mỗi tiểu cảnh giới, BUOC.dai khi sang đại cảnh giới mới
    // (lực chiến ≈ bình phương hệ số: tiểu ≈ ×1,5, đại ≈ ×2,6). Các chỉ số tỉ lệ đối kháng (tốc độ, hội tâm, chính xác) và thanh tài nguyên (nội công, thể lực, thức hải) vẫn tuyến tính.
    BUOC: { tieu: 1.2, dai: 1.6 },
    boi(n) { const C = (window.DATA_HE || {}).canh_gioi || []; let b = 1; for (let i = 2; i <= Math.min(19, n); i++) b *= C[i - 1] && C[i - 2] && C[i - 1].dai_canh_gioi !== C[i - 2].dai_canh_gioi ? NV.BUOC.dai : NV.BUOC.tieu; return b; },
    goc(n) {
      const b = NV.boi(n);
      return { khi_huyet: 290 * b, noi_cong: 140 * b, the_luc: 100 + 6 * n, thuc_hai: 105 * Math.pow(b, 0.9), tan_cong: 32 * b, phong_ngu: 18 * b, toc_do: 10 + 3 * n, hoi_tam: 10 + 3 * n, chinh_xac: 60 + 6 * n, ne_tranh: 0, xuyen_giap: 0, hut_mau: 0 };
    },
    // phần cộng (tỉ lệ) từ kĩ năng đang vận, đã tính loãng thức hải
    cong() { return window.KN ? KN.congBiDong() : {}; },
    // tối đa thanh (thay mx cũ)
    // G2.7e T2: Đại Viên Mãn (nấc cuối đại cảnh giới, tu vi đầy) mạnh hơn 10% — khí huyết, tấn công, phòng ngự
    gocTa() { const g = NV.goc(S.nac), v = window.DP && DP.hsVM ? DP.hsVM(S) : 1; if (v !== 1) ['khi_huyet', 'tan_cong', 'phong_ngu'].forEach(k => g[k] *= v); return g; },
    // 105 §2: tinh lực (khoá 'tam_luc') tách khỏi thức hải, giữ 80 + 25·nấc, không ăn phần cộng thức hải; thức hải lấy theo KN.xep
    max(k) { if (k === 'tam_luc') return Math.round((80 + 25 * S.nac) * (1 + ((S.pv && S.pv.tam_luc) || 0) + tr('tam_luc'))); if (k === 'thuc_hai' && window.KN) return KN.thucHai().max; const g = NV.gocTa(), c = NV.cong(); return Math.round((g[k] || 0) * (1 + (c[k] || 0) + (S.pv[k] || 0) + tr(k))); },
    toc() { return NV.gocTa().toc_do * (1 + (NV.cong().toc_do || 0) + (S.pv.toc_do || 0) + tr('toc_do')); },
    // chỉ số chiến đấu đầy đủ (đã nhân thể lực/tâm lực, chưa nhân thương thế/buff — atk()/def() làm việc đó)
    chiSo() {
      const g = NV.gocTa(), c = NV.cong(), o = {};
      CS.forEach(k => o[k] = (g[k] || 0) * (1 + (c[k] || 0) + (S.pv[k] || 0) + (g[k] ? tr(k) : 0)));
      const htl = 1, htm = 1;   // the_gioi/91 §7 câu 2: tinh lực tháng không ảnh hưởng trận (trận dùng nội lực riêng)
      o.tan_cong *= htl; o.phong_ngu *= htl; o.toc_do *= 0.8 + 0.2 * htl;
      o.chinh_xac *= 0.85 + 0.15 * htm; o.hoi_tam *= htm;
      o.ne_tranh = (o.ne_tranh + o.toc_do * NV.NE_TOC) * (1 + tr('ne_tranh')); o.xuyen_giap = (c.xuyen_giap || 0) + tr('xuyen_giap'); o.hut_mau = (c.hut_mau || 0) + tr('hut_mau');   // né từ tốc độ chỉ cộng ở đây, chien.js không cộng lại (182 V9)
      o.st_chuan = tr('st_chuan'); o.khang = tr('khang'); o.the_dau = tr('the_dau');   // điểm cộng thẳng
      o.he_so_the_luc = htl; o.he_so_tam_luc = htm; return o;
    },
    // HTML tab "Chỉ số" và "Tư chất" trong Hồ sơ
    htmlChiSo() {
      const o = NV.chiSo(), c = NV.cong(), cg = window.CG && CG.of(S.nac), th = window.KN ? KN.thucHai() : { dung: 0, max: Math.round(NV.gocTa().thuc_hai) };
      const r = (k, v, pct) => `<div class="o3"><span>${STATN[k] || k}</span><b>${pct ? Math.round(v * 100) + '%' : Math.round(v)}</b><span class="m">${[c[k] ? '+' + Math.round(c[k] * 100) + '% từ kĩ năng' : '', window.TRAN ? TRAN.chu(k) : ''].filter(Boolean).join(' · ')}</span></div>`;
      let h = cg ? `<p class="m" style="margin:2px 0 8px">${U_esc(cg.ban_chat || '')}</p>` : '';
      h += r('tan_cong', o.tan_cong) + r('phong_ngu', o.phong_ngu) + r('toc_do', o.toc_do) + r('hoi_tam', o.hoi_tam) + r('chinh_xac', o.chinh_xac) + r('ne_tranh', o.ne_tranh) + (o.xuyen_giap ? r('xuyen_giap', o.xuyen_giap, 1) : '') + (o.hut_mau ? r('hut_mau', o.hut_mau, 1) : '');
      ['the_max', 'khang', 'st_chuan', 'the_dau', 'kinh'].forEach(k => { const v = tr(k); if (v) h += `<div class="o3"><span>${TRAN.ten(k)}</span><b>+${TRAN.so(k, v)}</b><span class="m">${TRAN.chu(k)}</span></div>`; });
      h += `<div class="o3"><span>Thức hải</span><b>${th.dung}/${th.max}</b><span class="m">điểm chứa kĩ năng đang vận (ô sau không vừa thì tự hạ tầng)</span></div>`;
      h += `<div class="o3"><span>Nội lực tối đa</span><b>${NV.max('noi_cong')}</b><span class="m">${window.TRAN ? TRAN.chu('noi_cong') : ''}</span></div>`;
      h += `<div class="o3"><span>Khí vận</span><b>${S.khi_van}</b><span class="m">ảnh hưởng chí mạng, vận may</span></div>`;
      if (o.he_so_the_luc < 1 || o.he_so_tam_luc < 1) h += `<p class="m" style="color:#a02a2a">Thể lực/tâm lực thấp: công thủ ×${o.he_so_the_luc.toFixed(2)}, hội tâm ×${o.he_so_tam_luc.toFixed(2)}.</p>`;
      return h;
    },
    htmlTuChat() {
      NV.dam(); const t = NV.tran(), row = k => { const v = S.tc[k]; return `<div class="o3"><span>${TEN_TC[k]}</span><span class="bar" style="display:inline-block;width:90px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:${Math.round(100 * v / 100)}%;background:#7a1f12"></i></span><span class="m">${v} · ${NV.mucTc(v)}</span></div>`; };
      return `<p class="m">Trần ở cảnh giới hiện tại: <b>${t}</b>. Tăng bằng tu luyện, làm nghề, cơ duyên, vật phẩm.</p><h3>Nguyên tố</h3>${NT.map(row).join('')}<h3>Binh khí</h3>${BK.map(row).join('')}<h3>Nghề</h3>${NGHE.map(row).join('')}`;
    }
  };
  const U_esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
})();
