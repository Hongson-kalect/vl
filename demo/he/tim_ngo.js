/* TNGO — NPC tự tìm cách qua bình cảnh công pháp, kho thế lực nghiêng theo chủ tu (the_gioi/177 CP2 §3.5, 176 §15.2; bước 3.8, 2026-12-23). Nạp sau thu_hoan.js. Tắt: ?cp2=0. Số TẠM (CF).
   - Mỗi tháng, người đang kẹt (đầy thanh mà chưa đủ đường) so các cách qua CN rồi chọn cách lợi nhất: ngo_san (săn đúng hệ, hoặc thú đủ mạnh để tính là một trận thắng),
     ngo_thay (tới chỗ thầy, bạn thân hay đồng môn biết môn đó), ngo_noi (tới nơi hợp hệ để luyện), ngo_mua (tới chợ có món ngộ). Không cách nào đáng thì mài như cũ.
   - Săn trong tầm một bước đường thì làm ngay trong tháng, cùng luật đánh thật và cái giá của di_san.js. Các cách kia là chuyến đi thật (di_chuyen.js, lý do 'ngo'), tới nơi thì binh_canh_cp.js lo phần còn lại.
   - Trạng thái ở NPC: p.ngoDi = { den, l, id, t, di } chuyến đang tính đi (di: đã lên đường), p.ngoT = tháng lên đường gần nhất.
   - Kho: món ngộ hợp chủ tu (NTL.chuTu) thì hết hàng kho vẫn đặt mua thêm được bằng ngân khố; lệch hệ thì chỉ lấy được phần đang có thật trong kho; vô hệ như thường. Người chơi và NPC cùng một hàm. */
(function () {
  'use strict';
  if (!window.BCP || !window.CN || !window.DCH || !window.DSAN || !window.KB || !window.GV || !window.NHO || /[?&]cp2=0(&|$)/.test(location.search)) return;
  const TNGO = window.TNGO = { dem: {} };
  const CF = TNGO.CF = { pt: BCP.CF.giaTang,      // qua một bình cảnh đáng bao nhiêu % tiến độ (cùng mức với mua món ngộ)
    hop: 4, cach: 6,                               // đi xa nhất (bước đường); hai chuyến cách nhau (tháng)
    vang: 0.3, matTu: 0.3,                         // vắng nhà một chuyến, mất buổi tu vì đi săn (× lương tháng)
    duHang: 2 };                                   // chợ xa phải còn gấp ngần này số cần mới đáng đi (người khác cũng mua)
  const dem = TNGO.ghi = k => { TNGO.dem[k] = (TNGO.dem[k] || 0) + 1; }, idx = () => TH.idx(), t = (k, b) => LOI.t('tngo.' + k, b);
  const song = p => p && !p.vo && !p.chet, L = p => CN.L(p), hoan = p => !!(window.NKH && NKH.hoan && NKH.hoan(p));

  BCP.demDu = true;   // đếm ngày luyện đủ cả khi giữa tháng mới tới mốc (lưu rồi nạp ra như chạy thẳng)

  // ================= kho theo chủ tu =================
  const he = k => (k.loai === 'vo_ki' ? k.binh_khi : k.nguyen_to || 'vo');
  TNGO.hopKho = (tl, k) => { const c = window.NTL ? NTL.chuTu(tl) : [], h = he(k); return !c.length || !h || (h === 'vo' && !c.includes('vo')) ? 'thuong' : c.includes(h) ? 'hop' : 'lech'; };
  // món ngộ rẻ nhất mà kho thế lực tl cấp được cho ai (S hoặc NPC); null nếu không
  TNGO.kho = (ai, tl, k) => {
    if (!window.TLV || !window.GC || !TLV.suatP || !tl) return null; const ds = BCP.dsMon(k, ai), d = BCP.CF.dai[k.pham] || 1, s = S.tgx && S.tgx.tl[tl]; if (!ds.length || !s || d > dai(ai.nac)) return null;
    const m = ds.map(x => ({ m: x, g: GV.goc(x.id) * x.so })).sort((a, b) => a.g - b.g)[0], loai = TNGO.hopKho(tl, k), diem = TLV.diem(ai.nac, m.g);
    const co = loai === 'lech' ? d <= TLV.tran(tl) && ((s.kho || {})[d] || 0) >= m.g : TLV.coHang(tl, m.g, d);
    const suat = ai === S ? TLV.suat(tl) : TLV.suatP(ai), vi = !co ? 'het' : !(suat > 0) ? 'suat' : ((ai === S ? (S.ch || {})[tl] : ai.diemCH) || 0) < diem ? 'diem' : '';
    return { tl, m: m.m, g: m.g, d, diem, loai, vi };
  };
  TNGO.layKho = (ai, x) => { if (ai === S) { S.ch[x.tl] -= x.diem; TLV.truSuat(); } else { ai.diemCH -= x.diem; TLV.truSuatP(ai); } TLV.xuat(x.tl, x.g, x.d); dem((ai === S ? 'nc_' : '') + 'kho_' + x.loai); };
  BCP.khoNgo = (p, k) => { const x = TNGO.kho(p, p.k, k); if (!x || x.vi) return false; TNGO.layKho(p, x); return true; };
  // người chơi: cách đổi tốt nhất trong các thế lực mình theo
  const khoTa = k => Object.keys(S.thanh_vien || {}).filter(x => S.thanh_vien[x]).map(x => TNGO.kho(S, x, k)).filter(Boolean).sort((a, b) => (a.vi ? 1 : 0) - (b.vi ? 1 : 0) || a.diem - b.diem)[0] || null;
  TNGO.doiNg = id => {
    const r = BCP.xet(S, id), x = r && r.ke && !r.tn && !r.loi && !r.het ? khoTa(r.k) : null; if (!x || x.vi) return false;
    TNGO.layKho(S, x); themVat(x.m.ten, x.m.so); log(t('doi_xong', { so: x.diem, mon: `${x.m.ten} ×${slMon(x.m.ten, x.m.so)}`, tl: FACT(x.tl) }), 'g'); return true;
  };
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  BCP.htmlKho = r => { if (r.tn || r.loi || r.het) return ''; const x = khoTa(r.k); if (!x) return ''; const vi = x.vi === 'suat' ? LOI.t('kho.vi.suat') : x.vi === 'diem' ? LOI.t('kho.vi.diem', { so: x.diem }) : x.vi ? t('het_' + (x.loai === 'lech' ? 'lech' : 'hop')) : '';
    return ` · <button class="u-btn" data-bck="${esc(r.k.id)}" ${vi || !r.ke ? 'disabled' : ''}>${esc(t('nut', { mon: `${x.m.ten} ×${slMon(x.m.ten, x.m.so)}`, so: x.diem }))}</button> <span class="m">${esc([x.loai === 'thuong' ? '' : t(x.loai), vi].filter(Boolean).join(' '))}</span>`; };
  const g0 = BCP.gan; BCP.gan = (nt, ve) => { g0(nt, ve); nt.querySelectorAll('[data-bck]').forEach(b => { b.onclick = () => { TNGO.doiNg(b.getAttribute('data-bck')); ve(); }; }); };
  if (window.TLV && window.NTL) { const d0 = TLV.dong; TLV.dong = k => { const r = d0(k), c = NTL.chuTu(k); return r && c.length ? r + ' ' + t('dong', { he: c.map(x => (x === 'vo' ? t('vo') : NV.TEN_TC[x] || x)).join(', ') }) : r; }; }

  // ================= NPC cân nhắc =================
  const nh = c => L(c.a) * KB.CF.nhieu, H = CN.dangKyHD;
  H('ngo_san', { nhu: 'ngo_cp', loi: ['th_tien_do', 'muon_thu'], hai: ['viec_nguy', 'do_duong'], nhieu: nh });
  H('ngo_thay', { nhu: 'ngo_cp', loi: ['th_tien_do'], hai: ['do_duong'], nhieu: nh });
  H('ngo_noi', { nhu: 'ngo_cp', loi: ['th_tien_do'], hai: ['do_duong'], nhieu: nh });
  H('ngo_mua', { nhu: 'ngo_cp', loi: ['th_tien_do'], hai: ['giu_tien', 'do_duong'], nhieu: nh });
  const ranh = p => song(p) && p.kn && !(p.bt > 0) && !((p.giam || 0) > S.ngay) && p.chu == null && !hoan(p);
  const diDuoc = p => !p.di && !p.ngoDi && p.gdinh == null && !(p.nhin > 0) && p.lanh == null && !(window.TRE && TRE.giuChan(p)) && (p.ngoT == null || idx() - p.ngoT >= CF.cach);
  TNGO.ket = p => Object.keys(p.kn).map(id => BCP.xet(p, id)).filter(r => r && r.day && !r.du && !r.het);
  const VUI = ['dung_cam', 'hieu_thang', 'mo_cuong'];
  const NLL = {}; const nlCua = l => { if (!(l in NLL)) NLL[l] = Object.keys(TN.nl).find(i => TN.nl[i].g === 'yeu_thu' && TN.nl[i].t.includes(l)) || null; return NLL[l]; };
  // thú trong tầm một bước đường của nơi n (nhớ trong một lượt tháng)
  const thuQuanh = (n, nho) => nho.thu[n] || (nho.thu[n] = nho.nut.filter(v => NHO.hop(n, v) <= 1).flatMap(v => nho.dan[v].concat(nho.daThu(v))));
  const moiThu = () => { const nho = { thu: {}, dan: {}, dt: {} }, Y = DSAN.dan();
    for (const key in Y) { if (Y[key][0] < 1) continue; const i = key.indexOf('|'), n = key.slice(0, i), l = key.slice(i + 1), nac = DSAN.nacYt(n, l), e = BCP.THU[l]; (nho.dan[n] = nho.dan[n] || []).push({ n, l, nac, x: e ? { e: e.e, d: window.OT ? dai(nac) : e.d } : null }); }
    nho.daThu = v => nho.dt[v] || (nho.dt[v] = DSAN.conO(v).filter(c => c.du && DSAN.ti(v, c) > 0.05).map(c => ({ n: v, c, l: c.ten, nac: c.nac, x: null })));
    nho.nut = Object.keys(NODE).filter(n => n !== '__chet__'); nho.nut.forEach(n => { nho.dan[n] = nho.dan[n] || []; }); return nho; };
  // các cách của p tháng này: [{ hd, diem, ... }]
  TNGO.cach = (p, ket, nho) => {
    const ra = [], lg = L(p), m = idx(), pt = r => CF.pt / Math.max(1, r.can - r.so), xet = (hd, c) => CN.xet(p, hd, Object.assign({ khoa: m + '|' + (c.k || '') }, c)).diem, duong = n => lg * KB.CF.duong * n;
    // săn
    const tt = (r, l) => r.loai === 'thu_thach' && BCP.ttTim(r.k, r.s.bc).includes(l);   // thử thách riêng của thần công (than_cong.js)
    const san = ket.filter(r => !r.tl && (r.loai === 'thu' || r.loai === 'thang' || tt(r, 'thu')));
    if (san.length && p.sanT !== m) for (const o of thuQuanh(p.node, nho)) {
      let g = 0; for (const r of san) { if (r.loai === 'thu_thach' ? !!o.x && o.x.d >= BCP.ttDaiThu() : r.loai === 'thu' ? BCP.hopThu(r.k, r.m, o.x) : o.nac >= p.nac - BCP.CF.nacKem) g += pt(r) / (r.loai === 'thu' ? 1 : r.loai === 'thu_thach' ? 3 : BCP.CF.tran); } if (!g) continue;
      if (o.n !== p.node && window.CC && CC.npcDi && !CC.npcDi(p, o.n)) continue;
      const doi = [p].concat(!o.c && window.DOISAN && nlCua(o.l) ? DOISAN.ru(p, nlCua(o.l), m).filter(ranh) : []), u = o.c ? DSAN.uocThu(p, o.n, o.c) : DSAN.uocDoi(doi, o.n, o.l), K = KB.CF, k = o.n === p.node ? 0 : 1;
      const diem = xet('ngo_san', { k: o.n + o.l, pt: g * u.gap * u.thang, vui: K.vui * lg, vuiTag: VUI, nguy: lg * u.gap * (1 - u.thang) * (K.nguyThuong * u.bt + K.nguyMang * u.chet), do: duong(k) + (p.thatNghiep ? 0 : lg * CF.matTu) });
      ra.push({ hd: 'ngo_san', diem, o, doi });
    }
    if (!diDuoc(p)) return ra;
    const xa = (hd, den, r, g, c) => { const h = NHO.hop(p.node, den); if (h < 1 || h > CF.hop) return; ra.push({ hd, den, id: r.k.id, diem: xet(hd, Object.assign({ k: den + r.k.id, pt: g, do: duong(2 * h) + lg * CF.vang }, c)) }); };
    // thầy, đồng môn, bạn thân ở nơi khác (cùng luật quen biết như khi ở cùng chỗ)
    const cd = ket.filter(r => !r.cd); if (cd.length) { const th = NHO.thayCua ? NHO.thayCua(p) : null, B = S.bond || {};
      for (const q of nho.song) { const cung = !!p.k && q.k === p.k; if (q === p || q.node === p.node || q.di || q.bt > 0 || (q.giam || 0) > S.ngay || !(q === th || cung || ((B[q.id + '>' + p.id] || {}).a || 0) >= BCP.CF.than)) continue;
        const r = cd.find(r => BCP.bietDu(q, r.k, r.m, cung, p.nac)); if (r) xa('ngo_thay', q.node, r, pt(r)); } }
    // nơi hợp hệ
    const noi = ket.filter(r => !r.tl && (r.loai === 'noi' || tt(r, 'noi'))), hop = (r, n) => (r.loai === 'thu_thach' ? BCP.ttHopNoi(r.k, n) : BCP.hopNoi(r.k, n)); if (noi.length) for (const n of nho.nut) { const r = noi.filter(r => hop(r, n)); if (r.length && !hop(r[0], p.node)) xa('ngo_noi', n, r[0], r.reduce((a, x) => a + pt(x), 0)); }
    // chợ nơi khác có món ngộ
    const mua = ket.filter(r => !r.tn && !r.loi); if (mua.length) { const tien = (p.bac || 0) - (window.GC ? GC.giu(p) : 0); for (const r of mua) for (const x of BCP.dsMon(r.k, p)) for (const n in S.kho || {}) { if (n === p.node || (S.kho[n][x.id] || 0) < x.so * CF.duHang) continue; const g = GV.gia(x.id, n) * x.so; if (g <= tien) xa('ngo_mua', n, r, pt(r), { so: g }); } }
    return ra;
  };
  const lam = (p, c) => {
    if (c.hd !== 'ngo_san') { p.ngoDi = { den: c.den, l: c.hd, id: c.id, t: idx() }; p.ngoT = idx(); return dem(c.hd); }
    const { o, doi } = c; dem('ngo_san'); doi.forEach(q => { q.sanT = idx(); if (!q.thatNghiep) q.banHai = idx() + 1; });
    const kq = o.c ? DSAN.motChuyen(doi, o.n, o.c) : DSAN.danhYt(doi, o.n, o.l); dem(kq ? 'san_ha' : kq === null ? 'san_khong_gap' : 'san_thua');
  };
  // chuyến đang tính đi: xong khi đường ấy đã đủ; về rồi mà chưa xong thì thôi
  const soat = p => { const d = p.ngoDi, r = BCP.xet(p, d.id), x = { ngo_thay: 'cd', ngo_noi: 'tl', ngo_mua: 'tn' }[d.l]; if (!r || !r.day || r[x]) { dem(d.l + '_xong'); delete p.ngoDi; } else if (p.di && p.di.ly === 'ngo') { if (!d.di) d.diT = idx(); d.di = 1; } else if (idx() > d.t) { dem(d.l + (d.di ? '_hut' : '_bo')); if (!d.di) delete p.ngoT; delete p.ngoDi; } };
  TNGO.den = p => (p.ngoDi && (!p.ngoDi.di || (!p.di && p.ngoDi.diT === idx())) && NODE[p.ngoDi.den] ? p.ngoDi.den : null);   // di_chuyen.js hỏi: có chuyến đi tìm cách ngộ không. Tháng vừa lên đường mà lập lại kế hoạch (NKH.lap trả p.di về đầu tháng) thì cho đi lại, nếu không chuyến mất
  TNGO.thang = () => {
    let nho = null; for (const p of NPCS) {
      if (p.chet) continue; if (p.ngoDi && !hoan(p)) soat(p); if (!ranh(p)) continue; const ket = TNGO.ket(p); if (!ket.length) continue;
      if (!nho) { nho = moiThu(); nho.song = NPCS.filter(q => song(q) && q.kn); }
      const tot = TNGO.cach(p, ket, nho).reduce((a, x) => (x.diem > 0 && (!a || x.diem > a.diem) ? x : a), null); if (tot) lam(p, tot); else dem('mai');
    }
  };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); try { TNGO.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
