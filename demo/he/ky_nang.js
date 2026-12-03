/* P3 — Kĩ năng: học, vận (lắp theo thức hải), tu luyện tầng (the_gioi/25, 25a, 26a, 27, 36 §2). SỐ LÀ TẠM để chơi thử.
   Nguồn học bản đầu (người dùng chốt 2026-11-25): Công Pháp Các (mua), thầy truyền (NPC), cơ duyên (sự kiện hoc_than_cong).
   Giá Công Pháp Các đã HẠ (chốt): BASE[dải nấc bắt đầu] × 0,05 × hệ số màu (gia_tam.MAU), thay cho 1,5 × BASE.
   Hàng bán theo địa tầng: T4 tới nấc 5, T3 tới 8, T2 tới 11, T1 tới 15, KDB tới 19; phẩm tối đa thượng (màu tím).
   S.kn = { id: { tang, td } } (td = tiến độ 0..100 trong tầng), S.kn_van = [id đang vận], S.kn_tu = id đang chú tâm tu luyện. */
(function () {
  const H = window.DATA_HE || {}, L = H.ky_nang || [], BY = Object.fromEntries(L.map(k => [k.id, k]));
  const PHAM_MAU = { ha: 'trang', trung: 'xanh', thuong: 'tim', cuc: 'vang', than: 'do' }, MAU_TEN = { trang: 'trắng', xanh: 'xanh', tim: 'tím', vang: 'vàng', do: 'đỏ' };
  const LOAI_TEN = { vo_ki: 'Võ kĩ', cong_phap: 'Công pháp', tam_phap: 'Tâm pháp' };
  const TRAN_TANG = { T4: 5, T3: 8, T2: 11, T1: 15, KDB: 19, VY: 5 };
  const HE_SO_GIA = 0.05;
  const KN = window.KN = {
    BY, LOAI_TEN, PHAM_MAU, MAU_TEN,
    get: id => BY[id],
    // trục 1 — dải = ĐẠI cảnh giới chứa nấc bắt đầu của kĩ năng (nấc = tiểu cảnh giới; 19 nấc / 7 đại: Phàm Phu 1, Ngoại Luyện 2–4, Nội Tức 5–7, Thông Mạch 8–11, Hóa Kình 12–15, Đại Tông Sư 16–18, Cực Cảnh 19). Trục 2 — phẩm (màu) trong dải.
    DAI_TEN: [...new Set((H.canh_gioi || []).map(c => c.dai_canh_gioi))],
    daiNac: n => { const c = (H.canh_gioi || [])[Math.max(1, Math.min(19, n)) - 1]; return c ? KN.DAI_TEN.indexOf(c.dai_canh_gioi) : 0; },
    dai: k => KN.daiNac(k.nac_bat_dau || 1),
    mau: k => PHAM_MAU[k.pham] || 'trang',
    tenMau: k => MAU_TEN[KN.mau(k)],
    // G2.7b/e: điểm lĩnh ngộ cần để HỌC một công pháp (đơn vị như tiến độ tầng, 100 = một tầng). Công pháp có diem_linh_ngo riêng thì dùng, không thì suy từ phẩm + nấc bắt đầu + độ khó (tạm)
    DIEM_PHAM: { ha: 40, trung: 70, thuong: 110, cuc: 170, than: 260 },
    diemHoc: k => k.diem_linh_ngo || Math.round((KN.DIEM_PHAM[k.pham] || 80) * (1 + 0.15 * ((k.nac_bat_dau || 1) - 1)) * (k.do_kho_hoc === 'rat_cao' ? 2 : 1)),
    // tiến độ tầng một lần luyện / tham ngộ (cùng công thức KN.tu của người chơi, bỏ phần nơi hợp / cách luyện)
    tienDo: (k, tang, gio, tc) => gio * 5 * (0.5 + tc / 50) / (1 + 0.15 * ((k.nac_bat_dau || 1) - 1)) / (1 + 0.25 * (tang - 1)),
    chiPhi: k => Math.round((k.trong_so_thuc_hai || 1) * (40 + 8 * (k.nac_bat_dau || 1))),
    // ---- bị động ----
    heSoTang(k, s) { const n = Math.max(1, k.so_tang || 1); return n === 1 ? 1 : 0.4 * Math.pow(2.5, (s.tang - 1) / (n - 1)) /* tầng lĩnh ngộ theo cấp số nhân: 0,4 → 1, tầng sau tăng nhiều hơn tầng trước */; },
    heSoCanhGioi(k) { if (k.duong_cong === 'keo_dai' || S.nac <= (k.nac_toi_da || 99)) return 1; return Math.max(0.4, 1 - 0.12 * (S.nac - k.nac_toi_da)); },
    congTho() { const o = {}; (S.kn_van || []).forEach(id => { const k = BY[id], s = S.kn && S.kn[id]; if (!k || !s) return; const f = KN.heSoTang(k, s) * KN.heSoCanhGioi(k); Object.entries(k.chi_so_bi_dong || {}).forEach(([c, v]) => o[c] = (o[c] || 0) + v * f); }); return o; },
    thucHai() { const raw = KN.congTho(), max = Math.round((80 + 25 * S.nac) * (1 + (raw.thuc_hai || 0) + ((S.pv && S.pv.thuc_hai) || 0))), dung = (S.kn_van || []).reduce((a, id) => a + (BY[id] ? KN.chiPhi(BY[id]) : 0), 0); return { max, dung, loang: dung > max ? max / dung : 1 }; },
    congBiDong() { const raw = KN.congTho(), l = KN.thucHai().loang, o = {}; Object.keys(raw).forEach(c => o[c] = raw[c] * l); return o; },
    // ---- học ----
    lyDoKhongHoc(k, bo) {
      const r = []; if (!k) return ['không có kĩ năng này']; if (S.kn && S.kn[k.id]) r.push('đã học'); if (k.kich_hoat === false) r.push('chưa dùng được (' + (k.ly_do_tat || 'tắt') + ')');
      if (!bo && S.nac < (k.nac_bat_dau || 1)) r.push(`cần cảnh giới nấc ${k.nac_bat_dau}`);
      const tc = k.tu_chat_can; if (!bo && tc && tc.khoa && S.tc && S.tc[tc.khoa] !== undefined && S.tc[tc.khoa] < (NV.MUC[tc.muc] || 0)) r.push(`tư chất ${NV.TEN_TC[tc.khoa] || tc.khoa} cần ${NV.MUC[tc.muc]} (có ${S.tc[tc.khoa]})`);
      if (!bo && window.MK) {   // M2.1: luật mở khoá theo đại cảnh giới
        const d = MK.dai(), nh = MK.nhom(k);
        if (k.loai === 'cong_phap' && d < 2) r.push('cần Nội Tức mới học được công pháp nội kình');
        else if (nh === 'ngoai_cong' && d < 1) r.push('cần Ngoại Luyện');
        else if (nh === 'tam_phap' && d < 2 && !(k.nguyen_to === 'vo' && S.nac >= 4)) r.push('cần Nội Tức để vận tâm pháp');
      }
      return r;
    },
    hoc(id, nguon, boDieuKien) {
      NV.dam(); const k = BY[id], r = KN.lyDoKhongHoc(k, boDieuKien); if (r.length) { log(`Không học được ${k ? k.ten : id}: ${r.join('; ')}.`, 'b'); return false; }
      S.kn[id] = { tang: 1, td: 0, ngay: S.ngay, nguon }; log(`Học được ${LOAI_TEN[k.loai]} «${k.ten}» (${KN.tenMau(k)}, ${k.so_tang} tầng) — ${nguon}.`, 'a');
      const th = KN.thucHai(); if (th.dung + KN.chiPhi(k) <= th.max && (!window.MK || MK.oTrong(k).ok)) { S.kn_van.push(id); log(`Vận «${k.ten}»: chiếm ${KN.chiPhi(k)} thức hải.`, 'm'); }
      if (!S.kn_tu) S.kn_tu = id; return true;
    },
    // M2.2: vận phải còn ô cùng nhóm (MK.cur().o); thức hải vẫn loãng như cũ. Trả true nếu đang vận sau lệnh.
    van(id, on) {
      NV.dam(); const i = S.kn_van.indexOf(id);
      if (on && i < 0 && S.kn[id]) { const o = window.MK ? MK.oTrong(BY[id]) : { ok: true }; if (!o.ok) { log(`Ô ${MK.TEN_O[o.nhom]} đã đầy (${o.dung}/${o.max}).`, 'b'); return false; } S.kn_van.push(id); }
      if (!on && i >= 0) S.kn_van.splice(i, 1);
      return S.kn_van.includes(id);
    },
    // M2.5: cặp khắc nhau giữa tâm pháp và công pháp đang vận → danh sách [tên a, tên b]
    xungKhac() {
      if (!window.MK || MK.dai() < 2) return [];
      const KH = new Set(((H.ky_nang_khung || {}).khac || []).map(x => x.manh + '>' + x.yeu)), v = (S.kn_van || []).map(id => BY[id]).filter(Boolean), out = [];
      v.filter(k => k.loai === 'tam_phap' && k.nguyen_to && k.nguyen_to !== 'vo').forEach(a => v.filter(k => k.loai === 'cong_phap' && k.nguyen_to && k.nguyen_to !== 'vo').forEach(b => { if (KH.has(a.nguyen_to + '>' + b.nguyen_to) || KH.has(b.nguyen_to + '>' + a.nguyen_to)) out.push([a.ten, b.ten]); }));
      return out;
    },
    // ---- tu luyện ----
    hopNoi(k, ddId) { const nt = (H.ky_nang_khung.nguyen_to || {})[k.nguyen_to]; if (!nt) return false; const ks = (nt.noi_tu_luyen_hop || []).map(x => x.split('_')[0]); return ks.some(x => (ddId || '').includes(x)); },
    tu(id, gio, cach, ddId) {
      const k = BY[id], s = S.kn && S.kn[id]; if (!k || !s) return 0; if (s.tang >= k.so_tang) { log(`«${k.ten}» đã viên mãn ${k.so_tang} tầng.`, 'm'); return 0; }
      const tc = k.tu_chat_can && S.tc ? (S.tc[k.tu_chat_can.khoa] || 10) : 20, hop = KN.hopNoi(k, ddId), hopCach = (k.hinh_thuc_tu_luyen || []).includes(cach);
      const he = window.TH && cach !== 'thuc_chien' && cach !== 'chi_diem' ? TH.CF.gioTu : 1;   // luyện theo giờ: thước giờ tu chung với NPC
      const g = gio * he * 5 * (0.5 + tc / 50) * (hop ? 1.5 : 1) * (hopCach ? 1.2 : 0.7) * (cach === 'thay_chi_diem' ? 1.5 : 1) / (1 + 0.15 * ((k.nac_bat_dau || 1) - 1)) / (1 + 0.25 * (s.tang - 1));
      s.td += g; let len = 0; while (s.td >= 100 && s.tang < k.so_tang) { s.td -= 100; s.tang++; len++; }
      if (s.tang >= k.so_tang) s.td = 0;
      if (cach !== 'thuc_chien' && KN.xungKhac().length) {   // M2.5: tẩu hoả nhập ma (không tính thuần thục trong trận)
        const pr = (window.CHIEN && CHIEN.CF.tauHoa) || 0.06; if (rnd() < pr) { const [a, b] = KN.xungKhac()[0]; log(`Tẩu hoả nhập ma! «${a}» và «${b}» xung khắc, chân khí nghịch loạn.`, 'b'); if (window.TT) TT.nang('tẩu hoả nhập ma', 1); }
      }
      log(`Tu luyện «${k.ten}» ${gio} giờ${hop ? ' (nơi hợp ' + (H.ky_nang_khung.nguyen_to[k.nguyen_to] || {}).ten + ')' : ''}: +${Math.round(g)}% tầng.`, 'g');
      if (len) { log(`«${k.ten}» lên tầng ${s.tang}/${k.so_tang}.`, 'a'); if (k.tu_chat_can && k.tu_chat_can.khoa) NV.themTc(k.tu_chat_can.khoa, len); }
      return g;
    },
    // ---- Công Pháp Các ----
    quocGia: () => (NODE[S.node] && NODE[S.node].quoc_gia) || 'dai_duc',
    tranNac: () => TRAN_TANG[(NODE[S.node] || {}).tier] || 5,
    hang() {
      const n = NODE[S.node] || {}, qg = KN.quocGia(), tl = n.the_luc || [], cap = KN.tranNac();
      return L.filter(k => k.kich_hoat !== false && (k.nac_bat_dau || 1) <= cap && ['ha', 'trung', 'thuong'].includes(k.pham) &&
        (k.nguon === 'pho_bien' || k.quoc_gia === qg || (k.nguon === 'van_hoa' && (k.quoc_gia_ap_dung || []).includes(qg)) || (k.nguon === 'the_luc' && k.ban_cong_khai && tl.includes(k.the_luc))))
        .sort((a, b) => a.nac_bat_dau - b.nac_bat_dau || a.loai.localeCompare(b.loai));
    },
    // trưởng thôn (nhà trưởng thôn ở làng): 4 bí kíp tân thủ, phổ biến, hạ phẩm nấc ≤ 2 — 3 võ kĩ (binh khí khác nhau) + 1 ngoại công (tâm pháp Vô thể chất/phòng ngự); giá ×0,5
    tanThu(ddId) {
      const h0 = [...String(S.node) + (ddId || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), pool = L.filter(k => k.kich_hoat !== false && k.nguon === 'pho_bien' && k.pham === 'ha' && (k.nac_bat_dau || 1) <= 2);
      const lay = (ds, n) => ds.length ? ds[(h0 >>> n) % ds.length] : null, ra = [], dungBk = new Set();
      const vk = pool.filter(k => k.loai === 'vo_ki'), bks = [...new Set(vk.map(k => k.binh_khi))].sort();
      for (let i = 0; i < 3 && bks.length; i++) { const free = bks.filter(b => !dungBk.has(b)); if (!free.length) break; const b = free[((h0 >>> (5 * i)) % free.length)]; dungBk.add(b); ra.push(lay(vk.filter(k => k.binh_khi === b), 5 * i + 2)); }
      ra.push(lay(pool.filter(k => k.loai === 'tam_phap' && k.nguyen_to === 'vo' && ['the_chat', 'phong_ngu'].includes((k.rieng || {}).vai_tro)), 15));
      return ra.filter(Boolean);
    },
    giaNoi(k) { const c = window.UI && UI.st && UI.st.cpc; return c && c.chi === 'tan_thu' ? Math.max(5, Math.round(KN.gia(k) * 0.5)) : KN.gia(k); },
    gia(k) { const G = H.gia || {}, B = (G.BASE || {})[dai(k.nac_bat_dau || 1)] || DATA.gia_base[dai(k.nac_bat_dau || 1)], m = (G.MAU || {})[KN.mau(k)] || 1; return Math.max(10, Math.round(B * HE_SO_GIA * m)); },
    chanMua() { if (window.KTE) return KTE.chan(); const n = NODE[S.node] || {}, chu = (n.the_luc || [])[0], q = chu && S.qh[chu]; return q && q.th > 10 ? `thù hận với ${FACT(chu)} quá cao (${q.th} > 10)` : ''; },
    mua(id) {
      const k = BY[id]; if (!k) return; const c = KN.giaNoi(k), ch = KN.chanMua(); if (ch) { log('Không bán: ' + ch + '.', 'b'); return; }
      const r = KN.lyDoKhongHoc(k); if (r.length) { log(`Chưa học được «${k.ten}»: ${r.join('; ')}.`, 'b'); return; }
      if (window.KTE) { const ly = KTE.tra(c); if (ly) { log(`Không mua được «${k.ten}»: ${ly}.`, 'b'); return; } }   // G10.1: điều kiện mua + bạc / cống hiến
      else { if (S.bac < c) { log(`«${k.ten}» giá ${c} bạc, bạn có ${S.bac}.`, 'b'); return; } S.bac -= c; }
      const ch2 = window.UI && UI.st.cpc && UI.st.cpc.chi, noi = ch2 === 'pho_bien' ? 'võ quán' : ch2 === 'tan_thu' ? 'nhà trưởng thôn' : 'Công Pháp Các'; log(`Mua bí tịch «${k.ten}» ở ${noi} (${c} bạc).`, 'g'); KN.hoc(id, noi); ddTroiGio(1);
    },
    // ---- thầy truyền ----
    THAY: /(chưởng môn|chưởng giáo|giáo chủ|sư huynh|đệ tử|hộ pháp|trưởng lão|đường chủ|võ sư|đại sư phụ|tiêu đầu|tiêu sư|thủ tọa|võ tăng|võ sĩ|kiếm|đao khách|quốc sư|thống lĩnh|tộc lão|giáo chúng)/i, KHONG_THAY: /(dược|đan sư|chưởng quỹ|chưởng quầy|chưởng quản|mật thám|thẩm định|luyện kim|cơ quan|khôi lỗi|ngoại vụ|quân sư|mưu sĩ|tượng sư|thương nhân|tổng quản)/i,
    laThay: p => p && !p.vo && KN.THAY.test(p.cv || '') && !KN.KHONG_THAY.test(p.cv || ''),
    cuaNpc(p) {
      if (window.NHQ && !p.vo) { NHQ.dam(p); const co = Object.keys(p.kn || {}).map(id => BY[id]).filter(Boolean); if (co.length) return co; }   // G2.7b: thầy truyền đúng công pháp mình có
      const n = NODE[p.node] || {}, cap = TRAN_TANG[n.tier] || 5, h = (p.id * 2654435761) >>> 0;
      let pool = L.filter(k => k.kich_hoat !== false && k.the_luc && k.the_luc === p.k && (k.nac_bat_dau || 1) <= cap && k.pham !== 'than');
      if (pool.length < 2) pool = pool.concat(L.filter(k => k.nguon === 'pho_bien' && (k.nac_bat_dau || 1) <= cap));
      return [pool[h % pool.length], pool[(h >>> 7) % pool.length]].filter((k, i, a) => k && a.indexOf(k) === i);
    },
    chiGiao(p) {
      S.kn_thay = S.kn_thay || {}; const td = thaiDo(p);
      if (S.kn_thay[p.id]) return `"Ta đã truyền cho ngươi rồi. Về mà luyện cho thuần."`;
      const ds = KN.cuaNpc(p).filter(k => !S.kn[k.id]); if (!ds.length) return `"Những gì ta biết, ngươi đều đã học."`;
      const k = ds.find(x => !KN.lyDoKhongHoc(x).length) || ds[0], kin = k.do_kin || k.ban_mon, can = kin ? 'tin_can' : 'than_thien';
      if (!(td === 'tin_can' || (can === 'than_thien' && td === 'than_thien'))) return `"${kin ? 'Võ học bản môn không truyền cho người ngoài' : 'Ta với ngươi chưa thân đến mức ấy'}." <span class="m">(cần ${can === 'tin_can' ? 'tin cẩn' : 'thân thiện'}; ${p.ten} biết «${k.ten}»)</span>`;
      const r = KN.lyDoKhongHoc(k); if (r.length) return `"«${k.ten}» ngươi chưa học nổi: ${r.join('; ')}."`;
      S.kn_thay[p.id] = S.ngay; KN.hoc(k.id, `${p.ten} truyền`); ddTroiGio(2); return `"Nhìn cho kỹ." ${p.ten} truyền cho bạn «${k.ten}». <span class="m">(2 giờ)</span>`;
    }
  };
})();
