/* ai_thang.js — ATG, bước 5.0 (the_gioi/181 §3.6, tầng T0 tạm): MỘT hàm chung «ai thắng» cho mọi trận NPC tính nhanh (NPC–NPC, NPC–thú, nhóm–nhóm).
   Người chơi không đi qua đây. Tắt: ?atg=0 (các nơi gọi về công thức riêng cũ). Nạp sau xa_hoi.js, uoc_luong.js. MỌI SỐ LÀ TẠM.
   - Khớp với CHIEN.danhThuan (chien.js): P(A thắng) = 1 / (1 + (sức B / sức A)^k). Sức = đường nấc NV.boi × mọi chỉ số (đói, đan, bệnh, thương) × bộ chiêu, chỉ số bị động, cải mệnh, pháp bảo (trọng số CF.w).
   - k và CF.w lấy bằng hồi quy: node tools/test/do_ai_thang.js --khop. Bước 7.6 khớp lại với trận 3D: thay số trong CF, KHÔNG sửa nơi gọi.
   - Nhóm: sức gộp = (Σ sức^vay)^(1/vay), vay đo ở trận 3D (một chọi hai, chọi ba); chien.js chỉ có một đấu một.
   - ATG.p / pNhom / pThu chỉ trả xác suất (để CN cân nhắc), ATG.thang / tran gieo đúng xác suất đó bằng RNG.bam. ATG.pNghi: theo điều A biết về B (uoc_luong.js).
   Thuần: không đụng S, không Math.random. Nhớ tạm phần tĩnh của từng người theo chữ ký (nấc, công pháp, đồ), xoá qua QUEN. */
(function () {
  'use strict';
  if (/[?&]atg=0(&|$)/.test(location.search) || !window.CHIEN || !window.KN || !window.NV || !window.XH) return;
  const CF = {
    k: 22.4,                                 // đo 2026-12-24, 2.400 cặp × 40 trận, làng 0; trận 3D máy đấu máy cùng cỡ (21–26)
    // trọng số ln sức của từng đặc trưng (ATG.dac): bị động + cải mệnh + pháp bảo từng dòng; the = Thế tối đa, chuan = sát thương chuẩn, vo = uy lực võ kĩ, chieu = sát thương thêm mỗi giây của công pháp trong Slot
    w: { khi_huyet: 0.268, tan_cong: 0.518, phong_ngu: 0.127, toc_do: 0.284, hoi_tam: 0.11, chinh_xac: 0.091, ne_tranh: -0.018, xuyen_giap: 0.046, hut_mau: 0.123, the: 0.265, chuan: -0.016, vo: 0.284, chieu: 0.059, coChieu: 0.009 },
    bk: { quyen: -0.063, gay: -0.089, kiem: -0.015, dao: -0.025, thuong: -0.055, chuy: -0.108, doan: 0.105, khac: 0 },   // binh khí của võ kĩ đang dùng
    thu: -0.056, nguoi: 0.119,               // yêu thú, người thường không rõ bộ chiêu (lính, người lạ): ln sức cộng thêm
    vay: 2.1,                                // số mũ gộp sức nhóm
    san: 0.02,                               // sàn và trần xác suất
    thuong: [[0, 1], [3, 0.8], [999, 0.7]], nang: 0.5,   // thương thế p.bt → hệ số mọi chỉ số, cùng ba bậc với người chơi (thuong.js); nang: đang trọng thương (p.nang)
    mai: 1.4,                                // đánh lén: cộng vào logit; đo từ NHO.gt (đòn đầu ×1,6)
    gt: 4,                                   // NHO.gt: sát thương mỗi hiệp chia theo sức^gt; đo cả bỏ chạy, xin tha giữa trận: ngang nấc 43 %, hơn một nấc 85 %, kém một nấc 9 % (P: 50 / 91 / 10)
    hao: { a: 0.24, b: 0.085, r: 0.2, bt: 0.2 },   // bên thắng còn a + b × logit(P) ± r phần khí huyết; dưới bt thì bị thương (thuong.js: dưới 20 % là lên bậc)
  };
  const ATG = window.ATG = { CF, dem: {} };
  const C = CHIEN.CF, KNL = (window.DATA_HE || {}).ky_nang || [], STS = ['khi_huyet', 'tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'chinh_xac'];
  const hd0 = k => k && k.hieu_ung_chu_dong && k.hieu_ung_chu_dong[0], bkCua = k => (k && k.binh_khi && C.bk[k.binh_khi] ? k.binh_khi : 'khac');
  let nho = new Map(), nen = {}; if (window.QUEN) QUEN.push(() => { nho = new Map(); nen = {}; });

  // ---------- bộ chiêu ra trận của NPC: từ công pháp thật (p.kn) ----------
  // một võ kĩ mạnh nhất; từ đại cảnh giới 2 thêm công pháp rồi tâm pháp. Không biết võ kĩ nào: đánh bằng võ kĩ phổ biến phẩm thấp nhất đúng dải, tầng 1
  const voNen = (n, id) => {
    let o = nen[n]; if (!o) { const co = KNL.filter(k => k.loai === 'vo_ki' && k.nguon === 'pho_bien' && k.kich_hoat !== false && hd0(k) && (k.nac_bat_dau || 1) <= n), d = Math.max(-1, ...co.map(KN.dai)), c = co.filter(k => KN.dai(k) === d), ph = ['ha', 'trung', 'thuong', 'cuc'].find(x => c.some(k => k.pham === x)); o = nen[n] = c.filter(k => k.pham === ph); }
    return o.length ? o[Math.abs(id || 0) % o.length] : null;
  };
  const mau = (p, k) => (window.MB ? MB.hs(p, k.id) : 1), uy = (p, k, t, n) => (hd0(k).he_so_sat_thuong || 1) * KN.r(k, t, n) * mau(p, k);   // màu của bản (mau_ban.js); không có trong sổ thì ×1
  ATG.bo = (p, nac) => {
    const n = nac || p.nac || 1, tang = {}, vo = [], cp = [], tp = [];
    for (const id in p.kn || {}) { const k = KN.get(id); if (!k || k.kich_hoat === false || !hd0(k) || (k.nac_bat_dau || 1) > n) continue; let t = p.kn[id].tang || 1; while (t > 1 && KN.nacTang(k, t) > n) t--; tang[id] = t; (k.loai === 'vo_ki' ? vo : k.loai === 'cong_phap' ? cp : tp).push(k); }
    const u = k => uy(p, k, tang[k.id], n) * C.bk[bkCua(k)].st / C.bk[bkCua(k)].nhip, v2 = k => uy(p, k, tang[k.id], n);
    let v = vo.sort((a, b) => u(b) - u(a))[0] || null; if (!v) { v = voNen(n, p.id); if (v) tang[v.id] = 1; }
    const len = KN.daiNac(n) >= 2; return { vo: v, cp: len ? cp.sort((a, b) => v2(b) - v2(a)) : [], tp: len ? tp : [], tang };
  };
  // đấu thủ cho CHIEN.danhThuan: để hiệu chỉnh, kiểm. o: { nac, hs: nhân mọi chỉ số }
  ATG.dung = (p, o) => {
    const n = (o && o.nac) || p.nac || 1, b = ATG.bo(p, n);
    return CHIEN.taDich({ lv: n, kho: 'vua', ten: p.ten || 'NPC', seed: 1, ky: [b.vo, ...b.cp, ...b.tp].filter(Boolean).map(k => k.id), tangTheo: b.tang, npc: p.id >= 0 ? p : null, daThu: ((o && o.hs) || 1) * (window.TUH && TUH.heTienDo && p.id >= 0 ? TUH.heTienDo(p) : 1) });
  };

  // ---------- đặc trưng của bộ chiêu và đồ (ln so với người cùng nấc không có gì) ----------
  ATG.dac = (p, nac) => {
    const n = nac || p.nac || 1, b = ATG.bo(p, n), c = {}, x = {}, tr = k => (window.TRAN && p.id >= 0 && (p.cm || p.pb) ? TRAN.cua(k, p) : 0), chinh = (b.tp[0] || {}).id;
    [b.vo, ...b.cp, ...b.tp].forEach(k => { if (!k) return; const f = KN.r(k, b.tang[k.id], n) * mau(p, k) * KN.hsPhu(k, chinh), o = k.chi_so_bi_dong || {}; for (const s in o) c[s] = (c[s] || 0) + o[s] * f; });
    const pv = p.pv || {}; STS.concat('ne_tranh', 'xuyen_giap', 'hut_mau').forEach(s => { c[s] = (c[s] || 0) + (pv[s] || 0); });
    STS.forEach(s => { x[s] = Math.log(Math.max(0.1, 1 + c[s] + tr(s))); });
    // né: phần riêng của ne_tranh, tốc độ đã kéo né theo qua dòng tốc độ
    x.ne_tranh = Math.log(1 + Math.max(-0.5, c.ne_tranh)) + Math.log(1 + tr('ne_tranh')); x.xuyen_giap = c.xuyen_giap + tr('xuyen_giap'); x.hut_mau = c.hut_mau + tr('hut_mau');
    x.the = Math.log(1 + tr('the_max')); x.chuan = tr('st_chuan');
    const vd = Math.max(C.tayKhong, b.vo ? uy(p, b.vo, b.tang[b.vo.id], n) * C.thuongHs : 0); x.vo = Math.log(vd / C.thuongHs);
    let d = 0; b.cp.concat(b.tp).slice(0, CHIEN.soSlot(n)).forEach(k => { const h = hd0(k); if (h.muc_tieu === 'ban_than') return; const hs = h.he_so_sat_thuong || 1; d += Math.max(0, uy(p, k, b.tang[k.id], n) - vd) / (C.cdA * hs + C.cdB + C.gcd); });
    x.chieu = d; x.coChieu = d > 0 ? 1 : 0; x.bk = b.vo ? bkCua(b.vo) : 'khac'; return x;
  };
  const lnBo = x => { let s = CF.bk[x.bk] || 0; for (const k in CF.w) s += CF.w[k] * (x[k] || 0); return s; };
  const chuKy = p => { let s = (p.nac || 1) + '|' + (p.cm || '') + '|' + (p.pb || '') + '|'; for (const k in p.pv || {}) s += k + p.pv[k] + ','; for (const id in p.kn || {}) s += id + ':' + (p.kn[id].tang || 1) + (p.kn[id].m == null ? '' : 'm' + p.kn[id].m) + ','; return s; };
  // hệ số bộ chiêu + đồ của một người; người không có sổ công pháp (dân nền, kẻ lạ chỉ có nấc) tính như người thường
  ATG.hsBo = p => {
    if (!p || !p.kn) return Math.exp(CF.nguoi); if (!(p.id >= 0)) return Math.exp(lnBo(ATG.dac(p)));
    const s = chuKy(p); let o = nho.get(p.id); if (!o || o.s !== s) nho.set(p.id, o = { s, v: Math.exp(lnBo(ATG.dac(p))) }); return o.v;
  };

  // ---------- sức ----------
  ATG.hsThuong = p => { if (p.nang) return CF.nang; const b = p.bt || 0; for (const [m, h] of CF.thuong) if (b <= m) return h; return 1; };
  const chung = p => (window.SK ? SK.hsTran(p) : 1) * (window.DAN && DAN.hsTran ? DAN.hsTran(p) : 1) * (window.NHQ && NHQ.CF.tt ? NHQ.CF.tt[p.tt] || 1 : 1) * ATG.hsThuong(p);
  ATG.suc = p => NV.boi(p.nac || 1) * (window.TUH && TUH.heNpc ? TUH.heNpc(p) : 1) * chung(p) * ATG.hsBo(p) * (window.NGHE && p.id >= 0 ? Math.pow(NGHE.hsVk(p), CF.w.tan_cong || 1) : 1);   // vũ khí rèn chỉ nhân tấn công
  ATG.sucNguoi = b => b * Math.exp(CF.nguoi);   // sức thang NV.boi của người không rõ mặt (lính, kẻ lạ)
  ATG.sucThu = b => b * Math.exp(CF.thu);       // sức thang NV.boi của thú, bầy thú (DSAN.quai, đã nhân bầy)
  ATG.gop = ds => (ds.length === 1 ? ds[0] : Math.pow(ds.reduce((a, s) => a + Math.pow(s, CF.vay), 0), 1 / CF.vay));
  ATG.sucNhom = L => (L.length ? ATG.gop(L.map(ATG.suc)) : 0);

  // ---------- xác suất ----------
  // a, b: sức đã gộp; o.mai: A đánh lén
  ATG.pSo = (a, b, o) => { if (!(a > 0)) return CF.san; if (!(b > 0)) return 1 - CF.san; const z = CF.k * Math.log(a / b) + (o && o.mai ? CF.mai : 0); return Math.max(CF.san, Math.min(1 - CF.san, 1 / (1 + Math.exp(-z)))); };
  ATG.p = (A, B, o) => ATG.pSo(Array.isArray(A) ? ATG.sucNhom(A) : ATG.suc(A), Array.isArray(B) ? ATG.sucNhom(B) : ATG.suc(B), o);
  // cả đội (thêm toán lính sức li) đánh thú sức b, đều theo thang NV.boi
  ATG.pThu = (doi, b, li) => ATG.pSo(ATG.gop(doi.map(ATG.suc).concat(li > 0 ? [ATG.sucNguoi(li)] : [])), ATG.sucThu(b));
  // theo điều A biết về B: biết rõ thì đúng số thật (nấc có thể đã cũ), người lạ thì coi như bộ chiêu thường
  ATG.sucNghi = (A, B) => { if (!window.UL || !UL.ro || A === B) return ATG.suc(B); const n = UL.nac(A, B); return UL.ro(A, B) ? ATG.suc(B) * NV.boi(n) / NV.boi(B.nac || 1) : ATG.sucNguoi(NV.boi(n)) * ATG.hsThuong(B); };
  ATG.pNghi = (A, B, o) => ATG.pSo(ATG.suc(A), ATG.sucNghi(A, B), o);
  // hai phe cử người mạnh nhất ra đấu
  ATG.dau = L => (L || []).slice().sort((x, y) => ATG.suc(y) - ATG.suc(x) || x.id - y.id)[0] || null;

  // ---------- kết quả ----------
  ATG.thang = (A, B, khoa, o) => RNG.bam('atg|' + khoa) < ATG.p(A, B, o);
  // bên thắng còn bao nhiêu phần khí huyết: thắng càng dễ (P cao) còn càng nhiều. u: số gieo 0–1
  ATG.conMau = (P, u) => { const h = CF.hao; return Math.max(0.02, Math.min(1, h.a + h.b * Math.max(0, Math.log(P / (1 - P))) + h.r * (2 * u - 1))); };
  // thắng mà vẫn bị thương
  ATG.xay = (P, u) => ATG.conMau(P, u) < CF.hao.bt;
  /* một trận trọn vẹn: { thang: 'A' | 'B', p, con: khí huyết còn của bên thắng, thuongThang, chet: bên thua có mất mạng (o.chet = khả năng chết khi thua) } */
  ATG.tran = (A, B, khoa, o) => {
    const p = ATG.p(A, B, o), t = RNG.bam('atg|' + khoa) < p, con = ATG.conMau(t ? p : 1 - p, RNG.bam('atg|con|' + khoa));
    return { thang: t ? 'A' : 'B', p, con, thuongThang: con < CF.hao.bt, chet: RNG.bam('atg|chet|' + khoa) < ((o && o.chet) || 0) };
  };
})();
