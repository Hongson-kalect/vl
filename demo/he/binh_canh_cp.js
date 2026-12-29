/* BCP — bình cảnh công pháp + công pháp theo giới (the_gioi/177 CP1, bước 2.2, 2026-12-23). Nạp sau cap_noi.js. Tắt: ?bcp=0. Số TẠM (CF).
   - Mốc: trước tầng 3 («tiểu thành») và trước tầng cuối («viên mãn»); thần công 12–15 tầng: tầng 4, 8 và tầng cuối. Đầy thanh mà chưa qua thì đứng ở 99 %, không mất gì.
   - Qua bằng 2 trong 3 đường: món ngộ (DATA_HE.thang.ngo_cp, x29), tích luỹ (theo loại), chỉ điểm. Viên mãn của phẩm thượng trở lên cần cả 3.
   - Sổ đếm nằm trên bản ghi kĩ năng: s.bc = { t: mốc, d0: đại cảnh giới lúc mở sổ, tn, cd, n: đếm chính, m: việc lớn đã đạt, st: số trận sinh tử }. Người chơi và NPC cùng luật, cùng hàm.
   - Chặn ở một chỗ: KN.duTang (mọi đường lên tầng đều hỏi nó). Khoản này thay cho việc viết lại từng vòng lên tầng.
   - Luyện: 1 tháng tinh lực = 30 ngày luyện. Người chơi đếm bộ đang chú tâm và các bộ đang vận.
   - Người chỉ điểm: biết chính môn này tới tầng đó; hoặc người trên trong cùng thế lực, giỏi môn cùng hệ (thay cho thủ toạ phong của 176 §14.3 tới khi có phong).
   - Giới (k.gioi, x01): chi:nam / chi:nu khác giới không học được; nghieng:… khác giới chậm ×0,5 và dừng ở tiểu thành.
   - NPC tự nghĩ cách tìm đường (đi săn đúng hệ, tới nơi hợp hệ, tìm thầy) ở tim_ngo.js; ở đây NPC chỉ dùng thứ có sẵn quanh mình: món trong túi, chợ, kho thế lực, thầy cùng chỗ. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.KN || !window.NHQ || !window.TH || !window.TN || !window.LOI || !(window.DATA_HE && DATA_HE.thang && DATA_HE.thang.ngo_cp) || /[?&]bcp=0(&|$)/.test(location.search)) return;
  const CF = { day: 99, so: { pho_thong: 3, it_gap: 2, hiem: 1, ky_tran: 1 }, dai: { ha: 1, trung: 2, thuong: 3, cuc: 4, than: 5 }, tran: 5, nacKem: 1, sinhTu: 3, hpSinhTu: 0.3, ngayNoi: 10, ngayLuyen: 30, hon: 2, tangHe: 3, than: 55, cham: 0.5, vm: 0.1, giaTang: 20 };
  const BCP = window.BCP = { CF, dem: {} };
  const dem = k => { BCP.dem[k] = (BCP.dem[k] || 0) + 1; };
  const NL = TN.nl, NGO = DATA_HE.thang.ngo_cp, KINH = DATA_HE.ky_nang_khung.kinh_cua, NT = DATA_HE.ky_nang_khung.nguyen_to, t = (k, b) => LOI.t('bccp.' + k, b), idx = () => TH.idx();
  const gioi = ai => (ai === S ? (S.hero || {}).gioi : ai.gioi);
  // ---------- giới ----------
  const tach = k => (k && k.gioi ? k.gioi.split(':') : null);
  const nghich = (k, ai) => { const g = tach(k), x = g && gioi(ai || S); return !!x && x !== g[1]; };
  BCP.cam = (k, ai) => !!k.gioi && tach(k)[0] === 'chi' && nghich(k, ai);           // không lĩnh hội được
  BCP.cham = (k, ai) => !!k.gioi && tach(k)[0] === 'nghieng' && nghich(k, ai);      // chậm, dừng ở tiểu thành
  BCP.nhanGioi = k => (k.gioi ? t('gioi.' + k.gioi.replace(':', '_')) : '');
  // ---------- mốc và loại điều kiện ----------
  const MOC = new Map();
  const moc = BCP.moc = k => { let m = MOC.get(k.id); if (!m) { const n = k.so_tang || 1; m = n < 3 ? [] : n >= 12 ? [4, 8, n] : [3, n]; MOC.set(k.id, m = [...new Set(m)]); } return m; };
  const cuoi = (k, m) => m === moc(k)[moc(k).length - 1];
  const coHe = k => k.nguyen_to && k.nguyen_to !== 'vo';
  BCP.loi = () => null;   // than_cong.js: món lõi bắt buộc ở mốc này
  BCP.loai = (k, m) => (BCP.ttCo && cuoi(k, m) && BCP.ttCo(k) ? 'thu_thach' : k.loai === 'tam_phap' ? (cuoi(k, m) ? 'tam_canh' : 'nac') : k.loai === 'vo_ki' ? (cuoi(k, m) ? 'binh_khi' : 'thang') : coHe(k) ? (cuoi(k, m) ? 'thu' : 'noi') : cuoi(k, m) ? 'ti_vo' : 'luyen');
  const TOI = { thang: CF.tran, noi: CF.ngayNoi, luyen: CF.ngayLuyen };
  const canMay = (k, m) => (cuoi(k, m) && ['thuong', 'cuc', 'than'].includes(k.pham) ? 3 : 2);
  // mốc kế của một bản ghi; bc có thể chưa mở sổ
  const xem = (ai, k, s) => { const m = s && s.tang ? moc(k).find(x => x > s.tang) : 0; return m ? { k, s, m, bc: s.bc && s.bc.t === m ? s.bc : null } : null; };
  // mở sổ (chỉ gọi ở chỗ ghi, không gọi khi vẽ)
  const mo = (ai, id) => { const k = KN.get(id), s = (ai.kn || {})[id], o = k && xem(ai, k, s); if (s && s.bc && (!o || s.bc.t !== o.m)) { if (s.tang >= s.bc.t) dem((ai === S ? 'nc' : 'npc') + '_qua'); delete s.bc; } if (o && !o.bc) o.bc = s.bc = { t: o.m, d0: KN.daiNac(ai.nac) }; return o; };
  const tichDu = (ai, o) => { const b = o.bc || {}, l = BCP.loai(o.k, o.m);
    if (l === 'thu_thach') return BCP.ttDu(o.k, b);
    if (l === 'nac') return ai.nac >= KN.nacTang(o.k, o.m);
    if (l === 'tam_canh') return !!b.m || (b.d0 != null && KN.daiNac(ai.nac) > b.d0);
    if (l === 'binh_khi') return !!b.m || (b.st || 0) >= CF.sinhTu;
    if (l === 'thu' || l === 'ti_vo') return !!b.m;
    return (b.n || 0) >= TOI[l]; };
  BCP.xet = (ai, id) => { const k = KN.get(id), o = k && xem(ai, k, (ai.kn || {})[id]); if (!o) return null; const b = o.bc || {}, r = { k, s: o.s, m: o.m, vm: cuoi(k, o.m), loai: BCP.loai(k, o.m), tn: !!b.tn, tl: tichDu(ai, o), cd: !!b.cd, can: canMay(k, o.m), n: b.n || 0, st: b.st || 0, het: cuoi(k, o.m) && BCP.cham(k, ai) }; r.loi = BCP.loi(k, o.m); r.so = r.tn + r.tl + r.cd; r.du = !r.het && r.so >= r.can && (!r.loi || r.tn); r.ke = o.s.tang === o.m - 1; r.day = r.ke && (o.s.td || 0) >= CF.day; return r; };
  // ---------- chặn lên tầng ----------
  const du0 = KN.duTang;
  KN.duTang = (k, m, ai) => {
    if (!du0(k, m, ai)) return false; ai = ai || S; if (k.gioi && BCP.cam(k, ai)) return false;
    const s = (ai.kn || {})[k.id]; if (!s || s.tang !== m - 1 || (s.td || 0) < CF.day || !moc(k).includes(m)) return true;   // chưa đầy thanh thì cứ luyện tiếp
    return BCP.xet(ai, k.id).du;
  };
  const hl0 = KN.hsLinh; KN.hsLinh = (k, tang, ai) => hl0(k, tang, ai) * (k.gioi && ai && BCP.cham(k, ai) ? CF.cham : 1);
  const ly0 = KN.lyDoKhongHoc; KN.lyDoKhongHoc = function (k) { const r = ly0.apply(this, arguments); if (k && BCP.cam(k, S)) r.push(t('gioi.cam', { nhan: BCP.nhanGioi(k) })); return r; };
  // đủ đường và đã đầy thanh thì lên tầng ngay
  const len = (ai, id) => {
    const r = BCP.xet(ai, id); if (!r || !r.day || !r.du || !KN.duTang(r.k, r.m, ai)) return false; const s = r.s, ta = ai === S;
    ['tn', 'tl', 'cd'].forEach(x => { if (r[x]) dem((ta ? 'nc_' : 'npc_') + x); }); dem((ta ? 'nc' : 'npc') + '_qua'); s.tang = r.m; s.td = 0; delete s.bc;
    if (ta) { log(t('qua', { ten: r.k.ten, moc: t(r.vm ? 'vien_man' : 'tieu_thanh'), tang: `${s.tang}/${r.k.so_tang}` }), 'a'); if (r.k.tu_chat_can && r.k.tu_chat_can.khoa) NV.themTc(r.k.tu_chat_can.khoa, 1); }
    return true;
  };
  BCP.len = len;
  const cua = ai => (ai === S ? [...new Set([S.kn_tu].concat(S.kn_van || []))].filter(id => id && S.kn && S.kn[id]) : Object.keys(ai.kn || {}));
  // ghi một việc vào sổ của mọi môn hợp; f(o, loại, sổ) trả true nếu có đổi
  const ghi = (ai, f, ds) => { (ds || cua(ai)).forEach(id => { const o = mo(ai, id); if (o && f(o, BCP.loai(o.k, o.m), o.bc)) { if (ai === S && !(o.bc._b) && tichDu(ai, o)) { o.bc._b = 1; log(t('tich_xong', { ten: o.k.ten }), 'g'); } len(ai, id); } }); };
  // ---------- tích luỹ ----------
  const HE_NOI = { hoa: ['dia_hoa', 'nui_lua', 'suoi_nong'], thuy: ['song', 'ho', 'bien', 'thac'], loi: ['nui', 'bao'], am: ['hang', 'dam', 'chien_truong'], quang: ['dong_bang', 'thao_nguyen', 'hoang_mac'], phong: ['nui', 'thao_nguyen', 'bien'], bang: ['han_dam', 'tuyet'], tho: ['mo', 'nui', 'hang'], moc: ['rung', 'linh_moc'] };   // cờ địa lý (165 §3.1)
  BCP.HE_NOI = HE_NOI;
  BCP.hopNoi = (k, nut, dd) => coHe(k) && ((HE_NOI[k.nguyen_to] || []).some(c => (c === 'bao' ? CO.co(c, { nut }) : CO.dia(nut)[c])) || (!!dd && KN.hopNt(k.nguyen_to, dd, nut)));
  // luyện: gio = giờ tinh lực (24 = một tháng)
  const luyen = (ai, gio, nut, dd, ds) => { const ng = gio * 30 / 24; if (!(ng > 0)) return; ghi(ai, (o, l, b) => { if (l === 'thu_thach') return BCP.ttGhi(ai, o.k, b, { nut, ng }); if (l !== 'luyen' && !(l === 'noi' && BCP.hopNoi(o.k, nut, dd))) return false; b.n = Math.round(((b.n || 0) + ng) * 10) / 10; return true; }, ds); };
  BCP.luyenNpc = (p, gioTu) => { if (!BCP.demDu && NHOHD.has(p) && !NHOHD.get(p)) return; luyen(p, gioTu / TH.CF.gioTu, p.node); };
  const NHOHD = new WeakMap();   // NPC không có môn nào cần đếm ngày thì bỏ qua cả tháng (lập ở BCP.thang). Cờ này không nằm trong bản lưu và cũ đi khi giữa tháng có môn mới tới mốc, nên nạp ván xong đếm khác chạy thẳng: tim_ngo.js đặt BCP.demDu để luôn đếm
  // thắng một trận: ds = môn đã dùng (NPC: mọi môn); L = { nac, bk: [binh khí], nguoi, st }
  const thang = (ai, L, ds) => ghi(ai, (o, l, b) => {
    let d = false; if (l === 'thu_thach') return BCP.ttGhi(ai, o.k, b, { L });
    if (l === 'thang' && L.nac >= ai.nac - CF.nacKem) { b.n = (b.n || 0) + 1; d = true; }
    if (l === 'binh_khi') { if (L.nguoi && L.nac > ai.nac && L.bk.includes(o.k.binh_khi)) { b.m = 1; d = true; } if (L.st) { b.st = (b.st || 0) + 1; d = true; } }
    if (l === 'tam_canh' && L.st) { b.m = 1; d = true; }
    if (l === 'ti_vo' && L.nguoi && L.nac >= ai.nac) { b.m = 1; d = true; }
    return d;
  }, ds);
  const bkNpc = p => Object.keys(p.kn || {}).map(id => KN.get(id)).filter(k => k && k.loai === 'vo_ki').map(k => k.binh_khi);
  // hai NPC đánh nhau; st: trận sinh tử (người thua mà còn sống cũng qua một biến cố tâm cảnh)
  BCP.thangNpc = (W, L, st) => { if (!W || !L) return; if (W.kn && !W.chet) thang(W, { nac: L.nac || 1, bk: bkNpc(L), nguoi: true, st }); if (st && L.kn && !L.chet) ghi(L, (o, l, b) => { if (l !== 'tam_canh') return false; b.m = 1; return true; }); };
  // hạ thú: ten = tên con thú hoặc tên món rớt; công pháp có hệ cần thú cùng hệ hoặc cùng kình
  const LOAI = {}; if (window.DSAN) Object.keys(DSAN.LOAI).forEach(l => { const n = Object.values(NL).find(x => x.g === 'yeu_thu' && x.t.includes(l)); if (n) LOAI[l] = { e: n.e, d: n.d }; });
  BCP.THU = LOAI;
  const cungHe = (k, e) => e === k.nguyen_to || (KINH[e] === KINH[k.nguyen_to] && e !== 'vo'), daiThu = (k, m) => Math.max(1, dai(KN.nacTang(k, m)) - 1);
  const hopThu = (k, m, x) => !!x && x.d >= daiThu(k, m) && cungHe(k, x.e);
  BCP.haThu = (ai, ten, nac) => {
    const l = Object.keys(LOAI).find(x => String(ten).includes(x)), x = l && (window.OT && nac ? { e: LOAI[l].e, d: dai(nac) } : LOAI[l]);
    if (x) ghi(ai, (o, loai, b) => { if (loai === 'thu_thach') return BCP.ttGhi(ai, o.k, b, { thu: x.d }); if (loai !== 'thu' || !hopThu(o.k, o.m, x)) return false; b.m = 1; return true; });
    if (ai !== S) thang(ai, { nac: nac || (x ? (x.d - 1) * 4 + 1 : 1), bk: [], nguoi: false });
  };
  // người chơi: trận
  const b0 = window.battle;
  if (typeof b0 === 'function') window.battle = battle = function (kho, ten, lv, o) {
    const r = b0.apply(this, arguments);
    if (r && r.win && r.kq && S.kn) { const kq = r.kq, nguoi = !(o && o.loai && o.loai !== 'nguoi'), st = r.lv > S.nac || kq.ta.hp <= CF.hpSinhTu * kq.ta.hpMax, dung = new Set(kq.dungKy || []);
      thang(S, { nac: r.lv, bk: [kq.dich.bk], nguoi, st }, cua(S).filter(id => dung.has(id) || KN.get(id).loai === 'tam_phap' || !coHe(KN.get(id)))); if (!nguoi) BCP.haThu(S, ten, window.OT ? r.lv : undefined); }
    return r;
  };
  // người chơi: luyện
  const tu0 = KN.tu;
  KN.tu = function (id, gio, cach, dd) {
    const k = KN.get(id), s = S.kn && S.kn[id]; if (!k || !s) return tu0.apply(this, arguments);
    if (cach !== 'thuc_chien' && cach !== 'chi_diem') luyen(S, gio, S.node, dd, [id]);
    const r = BCP.xet(S, id); if (r && r.day && !r.du) { if (cach !== 'thuc_chien') log(t('ket', { ten: k.ten, moc: t(r.vm ? 'vien_man' : 'tieu_thanh') }), 'b'); return 0; }
    const v = tu0.apply(this, arguments), x = BCP.xet(S, id); if (x && x.day && !x.du) log(t('gap', { ten: k.ten, moc: t(x.vm ? 'vien_man' : 'tieu_thanh') }), 'b'); return v;
  };
  // mất người thân: một biến cố tâm cảnh
  if (window.SU) { const h0 = SU.hook; SU.hook = function (loai, A, B) {
    const r = h0 ? h0.apply(this, arguments) : undefined;
    if (/^chet/.test(loai) && B && window.GD && GD.than) { const f = (o, l, b) => { if (l !== 'tam_canh') return false; b.m = 1; return true; };
      GD.than(B).forEach(z => { if (z.q && z.q.id != null && NPCS[z.q.id] === z.q && !z.q.chet && z.q.kn) ghi(z.q, f); });
      const nm = S.nm || {}, g = B.gd || {}; if (S.kn && (nm.dl === B.id || nm.su === B.id || g.cha === 'nc' || g.me === 'nc')) ghi(S, f); }
    return r; }; }
  // ---------- món ngộ ----------
  const COMON = new Set(TN.diem.concat(window.OT ? OT.diemO() : []).flatMap(d => (d.nl || []).map(x => x[0])));   // món có trên bản đồ của ván này
  const idMon = k => { const o = NGO[CF.dai[k.pham] || 1] || {}, ds = o[k.loai === 'vo_ki' ? 'khoang' : k.nguyen_to || 'vo'] || []; return ds.some(id => COMON.has(id)) ? ds : ds.concat(o.vo || []); };   // hệ này không có món nào trên bản đồ: nhận thêm món vô hệ
  const dsMon = BCP.dsMon = (k, ai) => idMon(k).map(id => ({ id, ten: NL[id].t, so: slCan(NL[id].t, window.MB ? MB.soMon(CF.so[NL[id].h] || 1, k, ai) : CF.so[NL[id].h] || 1, 'bcp|' + k.id) }));   // ai: bản màu cao tốn nhiều hơn (mau_ban.js)
  BCP.dungMon = (id, ten) => {   // người chơi dùng món ngộ, hoặc hấp thụ vật rớt của yêu thú cùng hệ (đường tích luỹ)
    const r = BCP.xet(S, id); if (!r || !r.ke || r.het) return false; if (r.loi) { const c = !r.tn && BCP.dungLoi(r, ten); if (!c) return false; mo(S, id).bc.tn = 1; log(t('mon_xong', { mon: c, ten: r.k.ten }), 'g'); len(S, id); return true; } const o = mo(S, id), m = dsMon(r.k, S).find(x => x.ten === ten);
    if (!m || r.tn || (S.tui[ten] || 0) < m.so) return false;
    themVat(ten, -m.so); o.bc.tn = 1; log(t('mon_xong', { mon: `${ten} ×${slMon(ten, m.so)}`, ten: r.k.ten }), 'g'); len(S, id); return true;
  };
  BCP.vatThu = k => { const o = xem(S, k, S.kn[k.id]); return o && BCP.loai(k, o.m) === 'thu' ? Object.keys(S.tui || {}).filter(x => { const l = S.tui[x] > 0 && Object.keys(LOAI).find(y => x.includes(y)); return l && hopThu(k, o.m, LOAI[l]); }) : []; };
  BCP.hapVat = (id, ten) => { const k = KN.get(id), r = BCP.xet(S, id); if (!r || r.tl || r.het || !BCP.vatThu(k).includes(ten) || !duMon(ten, 'bcp')) return false; themVat(ten, -slCan(ten, 1, 'bcp')); mo(S, id).bc.m = 1; log(t('hap_xong', { mon: ten, ten: k.ten }), 'g'); len(S, id); return true; };
  // ---------- chỉ điểm ----------
  const nhomHe = k => (k.loai === 'vo_ki' ? 'bk:' + k.binh_khi : coHe(k) ? 'he:' + k.nguyen_to : k.loai);
  const bietDu = (q, k, m, cungTl, nac) => { const kn = q.kn || {}; if (kn[k.id] && kn[k.id].tang >= m) return true; if (!cungTl || (q.nac || 1) < nac + CF.hon) return false; for (const id in kn) { const x = KN.get(id); if (x && kn[id].tang >= CF.tangHe && nhomHe(x) === nhomHe(k)) return true; } return false; };
  BCP.bietDu = bietDu; BCP.hopThu = hopThu;
  const canCd = ai => cua(ai).map(id => BCP.xet(ai, id)).filter(r => r && r.ke && !r.cd && !r.het);
  // người chơi: p dạy được môn nào đang trước bình cảnh
  BCP.monCd = p => { if (!p || p.vo) return null; NHQ.dam(p); const cung = !!(p.k && S.thanh_vien && S.thanh_vien[p.k]); return canCd(S).find(r => bietDu(p, r.k, r.m, cung, S.nac)) || null; };
  BCP.chiDiemNg = p => { const r = BCP.monCd(p); if (!r || p.cpT === idx()) return ''; p.cpT = idx(); mo(S, r.k.id).bc.cd = 1; const m = t('cd_xong', { ai: p.ten, ten: r.k.ten }); log(m, 'a'); len(S, r.k.id); return m; };
  const cg0 = KN.chiGiao; KN.chiGiao = function (p) {
    const r = BCP.monCd(p); if (!r) return cg0.apply(this, arguments);
    const td = thaiDo(p), quen = td === 'tin_can' || td === 'than_thien' || (S.nm && S.nm.su === p.id) || (p.k && S.thanh_vien && S.thanh_vien[p.k]);
    if (!quen) return t('cd_la', { ten: r.k.ten }); if (p.cpT === idx()) return t('cd_roi');
    const m = BCP.chiDiemNg(p); if (typeof ddTroiGio === 'function') ddTroiGio(2); return m;
  };
  if (window.NM && NM.thinhGiao) { const g0 = NM.thinhGiao; NM.thinhGiao = p => { const N = S.nm || {}, tg = N.tg, r = g0(p); if (S.nm && S.nm.tg !== tg && S.nm.su === p.id) { const m = BCP.chiDiemNg(p); if (m) return r + ' ' + m; } return r; }; }
  // NPC: người trên chỉ điểm người dưới đúng môn đang kẹt (tim_den.js gọi)
  BCP.chiDiemNpc = (x, y) => { const r = canCd(y).find(r => r.day && bietDu(x, r.k, r.m, !!y.k && x.k === y.k, y.nac)); if (!r) return false; mo(y, r.k.id).bc.cd = 1; len(y, r.k.id); return true; };
  // ---------- NPC mỗi tháng ----------
  // số món ngộ id còn dùng cho các công pháp đang tu (khai_hiem.js giữ lại khi đi hái)
  BCP.canMon = (p, id) => cua(p).reduce((a, k) => { const r = BCP.xet(p, k); if (!r || r.het || r.loi) return a; const m = dsMon(r.k, p).find(x => x.id === id); return m ? Math.max(a, m.so) : a; }, 0);
  const monNpc = (p, r) => { if (r.loi) return BCP.dungLoiNpc(p, r) ? 'loi' : null;
    const ds = dsMon(r.k, p), tui = p.tui || {}, co = ds.find(m => (tui[m.ten] || 0) >= m.so);
    if (co) { tui[co.ten] -= co.so; if (!tui[co.ten]) delete tui[co.ten]; return 'tui'; }
    const kho = (S.kho || {})[p.node] || {}, tien = (p.bac || 0) - (window.GC ? GC.giu(p) : 0), xet = gia => !window.CN || !CN.hd.bcp_mon || CN.xet(p, 'bcp_mon', { pt: CF.giaTang, so: gia, khoa: r.k.id }).diem > 0; let tot = null;
    ds.forEach(m => { if ((kho[m.id] || 0) < m.so) return; const g = GV.gia(m.id, p.node) * m.so; if (!tot || g < tot.g) tot = { m, g }; });
    if (tot && tot.g <= tien && xet(tot.g) && GV.mua(p, tot.m.id, tot.m.so, p.node)) { p.tui[tot.m.ten] -= tot.m.so; if (!p.tui[tot.m.ten]) delete p.tui[tot.m.ten]; return 'cho'; }
    if (BCP.khoNgo) return p.k && BCP.khoNgo(p, r.k) ? 'kho' : null;   // kho theo chủ tu (tim_ngo.js)
    const d = CF.dai[r.k.pham] || 1; if (window.TLV && p.k && window.GC && ds.length && d <= dai(p.nac)) { const g = Math.min(...ds.map(m => GV.goc(m.id) * m.so)); if (TLV.co(p, g) && TLV.coHang(p.k, g, d)) { TLV.lay(p, g); return 'kho'; } }
    return null;
  };
  BCP.thang = () => {
    const m = idx(), tai = {}; cua(S).forEach(id => { mo(S, id); len(S, id); });
    const song = NPCS.filter(p => !p.vo && !p.chet && p.kn); song.forEach(p => (tai[p.node] = tai[p.node] || []).push(p));
    for (const p of song) {
      let ng = false;
      for (const id in p.kn) {
        const o = mo(p, id); if (!o) continue; const l = BCP.loai(o.k, o.m); if (l === 'luyen' || l === 'noi' || l === 'thu_thach') ng = true;
        const r = BCP.xet(p, id); if (!r.day || r.het || p.bt > 0) continue; if (r.du) { len(p, id); continue; }
        if (!r.cd) { const th = window.NHO && NHO.thayCua ? NHO.thayCua(p) : null;
          const q = (tai[p.node] || []).find(q => q !== p && q.cpT !== m && (q === th || (p.k && q.k === p.k) || (((S.bond || {})[q.id + '>' + p.id] || {}).a || 0) >= CF.than) && bietDu(q, r.k, r.m, !!p.k && q.k === p.k, p.nac));
          if (q) { q.cpT = m; o.bc.cd = 1; dem('cd_npc'); } }
        if (!o.bc.tn) { const c = monNpc(p, r); if (c) { o.bc.tn = 1; dem('mon_' + c); } }
        if (!len(p, id)) dem('cho');
      }
      NHOHD.set(p, ng);
    }
  };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); try { BCP.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
  if (window.CN && CN.dangKyHD) document.addEventListener('DOMContentLoaded', () => { if (CN.yt.th_tien_do) CN.dangKyHD('bcp_mon', { loi: ['th_tien_do'], hai: ['giu_tien'] }); });   // món ngộ: cùng yếu tố với vật tu hành
  // ---------- giao diện (ngăn Kĩ năng gọi) ----------
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), so = v => (Math.floor(v * 10) / 10).toLocaleString('vi-VN');
  const tenHe = k => (NT[k.nguyen_to] || {}).ten || '';
  BCP.html = id => {
    const r = BCP.xet(S, id); if (!r) return ''; const k = r.k, ten = t(r.vm ? 'vien_man' : 'tieu_thanh'); if (r.het) return `<div class="m">${esc(t('dung_tt', { nhan: BCP.nhanGioi(k) }))}</div>`;
    const dong = (ok, h) => `<div class="m">${ok ? '✓' : '○'} ${h}</div>`, l = r.loai;
    const tl = l === 'thu_thach' ? esc(BCP.ttChu(k, (r.s.bc || {}).t === r.m ? r.s.bc : null)) : esc(t('tl.' + l, { so: so(Math.min(r.n, TOI[l] || r.n)), can: TOI[l] || 1, nac: KN.nacTang(k, r.m), st: r.st, canSt: CF.sinhTu, bk: NV.TEN_TC[k.binh_khi] || k.binh_khi || '', he: tenHe(k), kinh: KN.KINH_TEN[KN.kinh(k)] || '', dai: daiThu(k, r.m), noi: (HE_NOI[k.nguyen_to] || []).map(c => CO.TU[c][1]).join(', ') })) + (l === 'noi' ? ' ' + esc(t(BCP.hopNoi(k, S.node, S.dd) ? 'noi_hop' : 'noi_khong')) : '');
    const mon = dsMon(k, S), co = mon.filter(m => (S.tui[m.ten] || 0) >= m.so), nut = (at, x, chu, tat) => `<button class="u-btn" ${at}="${esc(id + '|' + x)}" ${tat ? 'disabled' : ''}>${esc(chu)}</button>`;
    const thayNhau = mon.slice(0, 4).map(m => `<span title="${esc(window.TUH && TUH.nguon ? TUH.nguon(m.ten) : '')}">${esc(m.ten)} ×${slMon(m.ten, m.so)}</span>`).join(', ') + (mon.length > 4 ? '…' : '');
    return `<div style="margin-top:4px;padding-left:8px;border-left:2px solid #b39a68"><div><b>${esc(t('dau', { moc: ten, so: r.so, can: r.can }))}</b>${r.day ? '' : ` <span class="m">${esc(t('truoc', { tang: r.m }))}</span>`}</div>` +
      dong(r.tn, r.loi ? (r.tn ? esc(LOI.t('tco.xong')) : BCP.htmlLoi(r)) : r.tn ? esc(t('tn_xong')) : esc(t('tn')) + ' ' + thayNhau + (co.length ? ' ' + co.slice(0, 3).map(m => nut('data-bcm', m.ten, t('nut_mon', { mon: m.ten }), !r.ke)).join(' ') : ` · ${esc(t('tn_thieu'))}`) + (BCP.htmlKho ? BCP.htmlKho(r) : '')) +
      dong(r.tl, tl + (r.tl ? '' : BCP.vatThu(k).slice(0, 2).map(x => ' ' + nut('data-bch', x, t('nut_hap', { mon: x }))).join(''))) +
      dong(r.cd, esc(t(r.cd ? 'cd_co' : 'cd_chua'))) + '</div>';
  };
  BCP.gan = (nt, ve) => { [['data-bcm', 'dungMon'], ['data-bch', 'hapVat']].forEach(([a, f]) => nt.querySelectorAll(`[${a}]`).forEach(b => { b.onclick = () => { const x = b.getAttribute(a), i = x.indexOf('|'); BCP[f](x.slice(0, i), x.slice(i + 1)); ve(); }; })); };
})();
