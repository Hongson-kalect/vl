/* phap_bao_npc.js — PBN, bước 6.9 (the_gioi/184 §3.7, đợt P5a–P5b): NPC có pháp bảo, đeo, mua, bán, đổi kho, đặt rèn, mất vào tay người khác.
   - Đang đeo: p.pb = "R040.3,R101.0" (mã công thức bỏ CT-, số màu 0–4 = trắng … đỏ); hộ thân p.ht = "R062.1.1" (mã, màu, lần còn). '' = không có.
   - Không đeo: chỉ nằm trong p.bau, mục { ten, so: 1, nguon, ngay, mau }, KHÔNG đếm trong p.tui. PBN.la(b) nhận ra mục này.
   - Gán một lần cho người chưa từng có trường p.pb (vào ván, người mới sinh, bản lưu cũ): số món theo cảnh giới, màu theo tầng thế lực và túi tiền. Bị lục hết đồ thì là '', nạp lại không có thêm.
   - Đeo món nào: luật (kết quả rõ, chạy cho cả nghìn người): món có hệ số sức cao nhất, tính nết hợp thì +20 %, một món kích, đủ nấc. Không đeo món nghề (Thiết Thủ Ấn, Dược Hương Nang), món ẩn (CTC.an).
   - Mua: mỗi người xét ba tháng một lần (chia theo id cho nhẹ), tự cân nhắc bằng CN «mua_pb» (suc_tran, th_tien_do so với giu_tien) giữa tiệm (dải 1–2, trấn trở lên), kho thế lực (điểm cống hiến), thợ rèn NPC gần đó.
   - Bán món không đeo khi túng: kiem_bac.js, cùng kb_ban. Mất đồ: tranh đoạt, thừa kế, di vật, tà đạo, kết liễu (các tệp đó gọi PBN.coi, PBN.la, PBN.choToi).
   - Hộ thân: cứu gục một lần mỗi trận có ý giết, sau Bất khuất, hết lần thì vỡ. Người chơi chưa có (chờ hệ trận mới, bước 7.5).
   Tắt: ?pb=0 (không gán, không mua, món có sẵn không có tác dụng). Nạp sau cai_menh_npc.js. MỌI SỐ LÀ TẠM: phap_bao.json «npc», «loai[].npc_hs». */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.PB || !PB.MON || !window.TRAN) return;
  const C = PB.D.npc, CH = PB.D.chung, MON = PB.MON, MAUS = HTR.MAUS, PH = HTR.PH, PBN = window.PBN = { CF: C, dem: {} }, nho = new Map(), RONG = [];
  const dem = (k, n) => { PBN.dem[k] = (PBN.dem[k] || 0) + (n || 1); }, daiN = n => KN.daiNac(n || 1), bam = (...a) => RNG.bam([window.NPC_SEED || 1, 'pb'].concat(a).join('|')), kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const MA = {}; Object.values(CTC.BY).forEach(c => { if (MON[c.ten]) MA[c.ten] = c.id.replace(/^CT-/, ''); });
  const tenMa = ma => (CTC.BY['CT-' + ma] || {}).ten;
  PBN.la = b => !!(b && b.mau && MON[b.ten]);
  const dung = m => m && !m.ht && m.x && m.x.npc_hs != null && !CTC.an(m.c);   // loại món NPC chịu đeo

  // ---- đọc, viết ----
  const doc = (s, f) => { let o = nho.get(s); if (!o) { o = s.split(',').map(f).filter(x => MON[x.ten]); nho.set(s, o); } return o; };
  const doc1 = x => { const a = x.split('.'); return { ten: tenMa(a[0]), mau: MAUS[+a[1]] }; };
  PBN.ds = p => (PB.bat && p && p.pb ? doc(p.pb, doc1) : RONG);
  PBN.ht = p => { if (!PB.bat || !p || !p.ht) return null; const a = p.ht.split('.'), ten = tenMa(a[0]); return MON[ten] ? { ten, mau: MAUS[+a[1]], con: +a[2] } : null; };
  const viet = ds => ds.map(e => MA[e.ten] + '.' + MAUS.indexOf(e.mau)).join(','), vietHt = e => (e ? MA[e.ten] + '.' + MAUS.indexOf(e.mau) + '.' + e.con : '');

  // ---- hệ số sức ----
  const giam = (m, nac) => Math.pow(CH.giam_dai, Math.max(0, daiN(nac) - m.dai));
  const dongChinh = m => (m.x.chinh.dieu_kien ? null : m.x.chinh.cs);
  // cả bộ → các mục cho TRAN.nhanMuc. Hai món cùng dòng chính: món sau một nửa
  const mucDs = (ds, nac) => {
    const thay = {}; return ds.map(e => ({ e, m: MON[e.ten] })).filter(x => dung(x.m)).map(x => Object.assign(x, { t: (x.m.x.npc_hs - 1) * PH[x.e.mau] * giam(x.m, nac) })).sort((a, b) => b.t - a.t)
      .map(({ e, m, t }) => { const k = dongChinh(m), h = k && thay[k] ? CH.luat_nua : 1; if (k) thay[k] = 1; const o = PB.dong([e], nac), v = {}; for (const z in o) if (z !== 'am') v[z] = o[z] * h; return { he: 'pb', hs: 1 + t * h, v }; });
  };
  PBN.muc = p => { const ds = PBN.ds(p); return ds.length ? mucDs(ds, p.nac) : RONG; };
  TRAN.dangKyNpc('pb', PBN.muc);
  PB.dongNpc = p => { const ds = PBN.ds(p); return ds.length ? PB.dong(ds, p.nac) : null; };

  // ---- hộ thân ----
  TRAN.dangKyCuu('pb', 2, p => {
    const e = PBN.ht(p), m = e && MON[e.ten]; if (!e || !(e.con > 0)) return null; const g = PB.giuMau(m, e.mau, p.nac); if (!(g > 0)) return null;
    return { con: g + (((PB.D.ho_than.theo_mau[e.mau] || {}).hoi_them) || 0), dung: () => { e.con--; p.ht = e.con > 0 ? vietHt(e) : ''; dem('ho_than_dung'); } };
  });

  // ---- chọn đeo (luật) ----
  const hopTinh = (p, kieu) => (kieu ? CN.tg(p, ...C.tinh[kieu]) >= C.tinh_nguong : false);
  const diem = (p, e) => { const m = MON[e.ten], x = m.x; return ((x.npc_hs - 1) * 100 + (x.npc_pt || 0)) * PH[e.mau] * giam(m, p.nac) * (hopTinh(p, x.npc) ? 1 + C.hop_tinh : 1); };
  PBN.soO = p => CH.o_phap_bao[Math.max(0, daiN(p.nac) - 1)] || 0;   // bảng bắt đầu từ Ngoại Luyện
  PBN.chonBo = (p, ds) => {
    const L = ds.filter(e => dung(MON[e.ten]) && MON[e.ten].nac <= p.nac).map((e, i) => ({ e, i, d: diem(p, e) })), n = PBN.soO(p), ra = [], co = {}; let kich = false;
    while (ra.length < n) {   // mỗi lượt lấy món đáng nhất, món trùng dòng chính với món đã chọn chỉ còn một nửa
      let t = null; for (const x of L) { if (ra.includes(x)) continue; const m = MON[x.e.ten]; if (m.kich && kich) continue; const k = dongChinh(m), v = x.d * (k && co[k] ? CH.luat_nua : 1); if (!t || v > t.v + 1e-9) t = { x, v, m, k }; }
      if (!t || !(t.v > 0)) break; ra.push(t.x); if (t.k) co[t.k] = 1; if (t.m.kich) kich = true;
    }
    return ra.sort((a, b) => a.i - b.i).map(x => x.e);
  };
  const cat = (p, e, nguon) => { (p.bau = p.bau || []).push({ ten: e.ten, so: 1, nguon: nguon || 'pb', ngay: S.ngay, mau: e.mau }); };
  // xét lại đồ đang đeo với món trong p.bau; gọi khi đồ đổi và cuối tháng
  PBN.deo = p => {
    if (!PB.bat || p.pb === undefined || !(p.bau || []).some(PBN.la)) return false; const dang = PBN.ds(p), bau = p.bau.filter(PBN.la); let doi = false;
    const bo = PBN.chonBo(p, dang.concat(bau)); if (bo.some(e => !dang.includes(e))) { p.bau = p.bau.filter(b => !bo.includes(b)); dang.filter(e => !bo.includes(e)).forEach(e => cat(p, e)); p.pb = viet(bo); doi = true; dem('doi_do'); }
    if (!p.ht) { const h = bau.filter(b => MON[b.ten].ht && MON[b.ten].nac <= p.nac).map(b => ({ b, g: PB.giuMau(MON[b.ten], b.mau, p.nac) })).filter(x => x.g > 0).sort((a, b) => b.g - a.g)[0]; if (h) { p.bau = p.bau.filter(b => b !== h.b); p.ht = vietHt({ ten: h.b.ten, mau: h.b.mau, con: MON[h.b.ten].lan }); doi = true; } }
    return doi;
  };
  PBN.nhan = (p, ten, mau, nguon) => { cat(p, { ten, mau }, nguon); PBN.deo(p); };
  // cởi hết vào p.bau (chết, bị lột): hộ thân đã dùng thì vỡ
  PBN.coi = p => { if (!PB.bat || !p) return; PBN.ds(p).forEach(e => cat(p, e)); const h = PBN.ht(p); if (h && h.con >= MON[h.ten].lan) cat(p, h); if (p.pb) p.pb = ''; if (p.ht) p.ht = ''; };
  // đưa một món trong bảo cho người chơi; vàng, đỏ vào cả S.bau để tin lan và kẻ cướp với tới
  // NPB (nguon_phap_bao.js) tự khớp S.bau mỗi lần món vào / ra túi: có nó thì không ghi, không gỡ lần hai
  PBN.goBau = (ten, mau) => { if (window.NPB && NPB.bat) return; const i = (S.bau || []).findIndex(b => b.ten === ten && b.mau === mau); if (i >= 0) S.bau.splice(i, 1); };
  PBN.choToi = b => { const n = themVat(b.ten, 1, b.mau); if (n && (b.q && !PBN.la(b) || !(window.NPB && NPB.bat) && MAUS.indexOf(b.mau) >= 3)) (S.bau = S.bau || []).push(Object.assign({ ten: b.ten, so: 1, nguon: b.nguon, ngay: S.ngay, mau: b.mau }, b.q ? { q: 1 } : null)); return n; };
  // kết liễu: lấy hết, kể cả đồ đang đeo. Trả danh sách tên
  PBN.lucSoat = p => { PBN.coi(p); const L = (p.bau || []).filter(b => PBN.la(b) || b.q); if (!L.length) return []; p.bau = p.bau.filter(b => !L.includes(b)); const ra = L.filter(PBN.choToi).map(b => `${b.ten} (${HTR.TEN_MAU[b.mau]})`); dem('luc_soat', ra.length); return ra; };

  // ---- gán ----
  const LOAI = {}, HTH = {}; Object.keys(MON).sort().forEach(ten => { const m = MON[ten]; if (m.ht) HTH[m.dai] = ten; else if (dung(m)) (LOAI[m.dai] = LOAI[m.dai] || []).push(ten); });
  const tang = p => (p.k && ((DATA.thu_the_luc || {})[p.k] || {}).tang) || 'C4', giau = p => (p.bac || 0) > C.giau_thang * SK.gia(p, 0);
  const mauGan = (p, u) => { const w = C.mau[tang(p)] || C.mau.C4; u = Math.min(0.9999, u + (giau(p) ? C.giau_them : 0)); for (let i = 0; i < 5; i++) { u -= w[i]; if (u < 0) return MAUS[i]; } return MAUS[w.reduce((a, x, i) => (x > 0 ? i : a), 0)]; };
  PBN.gan = p => {
    p.pb = ''; p.ht = ''; const d = daiN(p.nac), [a, b] = C.so_mon[d] || [0, 0], n = a + (bam(p.id, 'so') < 0.5 ? 0 : b - a), ds = [];
    for (let o = 0; o < n; o++) {
      const u = []; for (let j = 0; j < C.ung_vien; j++) { const dm = d > 2 && bam(p.id, o, j, 'd') < C.kem_dai ? d - 1 : d, L = LOAI[Math.min(5, dm)] || RONG, ten = L[Math.floor(bam(p.id, o, j, 'm') * L.length)]; if (ten && MON[ten].nac <= p.nac) u.push({ ten, mau: mauGan(p, bam(p.id, o, 'mau')) }); }
      let t = null; for (const e of u) { if (ds.some(x => MON[x.ten].x === MON[e.ten].x)) continue; const bo = PBN.chonBo(p, ds.concat([e])); if (bo.length > ds.length && (!t || diem(p, e) > t.d)) t = { e, d: diem(p, e) }; } if (t) ds.push(t.e);
    }
    p.pb = viet(ds); const h = HTH[Math.min(5, d)]; if (h && MON[h].nac <= p.nac && bam(p.id, 'ht') < (d >= 3 ? C.ho_than[1] : d >= 1 ? C.ho_than[0] : 0)) p.ht = vietHt({ ten: h, mau: mauGan(p, bam(p.id, 'htm')), con: MON[h].lan });
    if (p.pb) dem('gan');
  };

  // ---- mua ----
  const themDuoc = (p, e) => {   // đeo thêm món này thì được gì: { suc, pt, kieu }
    const dang = PBN.ds(p), bo = PBN.chonBo(p, dang.concat([e])); if (!bo.includes(e)) return null; const cm = window.CMN ? TRAN.mucCua('cm', p) : RONG, hs = ds => TRAN.nhanMuc(cm.concat(mucDs(ds, p.nac))), pt = ds => ds.reduce((a, x) => a + (MON[x.ten].x.npc_pt || 0) * PH[x.mau] * giam(MON[x.ten], p.nac), 0);
    return { suc: Math.max(0, (hs(bo) / hs(dang) - 1) * 100), pt: Math.max(0, pt(bo) - pt(dang)), kieu: MON[e.ten].x.npc };
  };
  const tiem = n => ['T1', 'T2', 'T3'].includes((NODE[n] || {}).tier);
  let tho = null;   // thợ rèn đủ bậc, tính một lần mỗi lượt tháng
  const timTho = (p, d) => { let t = null; for (const q of tho) { if (q.p === p || q.don || q.p.chet || q.p.bt > 0 || q.b < d || NHO.hop(p.node, q.p.node) > 1) continue; if (!t || q.b > t.b) t = q; } return t; };
  // các đường có được một món: [{ duong, e, gia (bạc thật), so (bạc quy đổi để cân nhắc), lay() }]
  PBN.duong = p => {
    const d = Math.min(5, daiN(p.nac)), t = TH.idx(), ra = [], loai = (k, dd) => { const L = LOAI[dd] || RONG; return Array.from({ length: C.xem }, (_, j) => L[Math.floor(bam(p.id, t, k, j) * L.length)]).filter((x, i, a) => x && a.indexOf(x) === i && MON[x].nac <= p.nac); };
    if (d <= C.tiem_dai && tiem(p.node)) for (const ten of loai('tiem', d)) { const mau = bam(p.id, t, 'tm') < 0.5 ? 'trang' : 'xanh', gia = KTE.gia('phap_bao', d, mau); ra.push({ duong: 'tiem', e: { ten, mau }, gia, so: gia, lay: () => { p.bac -= gia; } }); }
    if (p.k && window.TLV && TLV.suatP(p) > 0) { const dk = Math.min(d, TLV.tran(p.k)), mau = MAUS[C.mau[tang(p)].findIndex(x => x > 0)], gia = KTE.gia('phap_bao', dk, mau), c = TLV.diem(p.nac, gia); if ((p.diemCH || 0) >= c && TLV.coHang(p.k, gia, dk)) for (const ten of loai('kho', dk)) ra.push({ duong: 'kho', e: { ten, mau }, gia: 0, so: gia * C.kho_quy, lay: () => { p.diemCH -= c; TLV.truSuatP(p); TLV.xuat(p.k, gia, dk); } }); }
    const th = tho && timTho(p, d); if (th) { const m = C.tho_mau[th.b] || C.tho_mau[2], mau = bam(th.p.id, p.id, t, 'tho') < 0.5 ? m[0] : m[1], gia = Math.round(KTE.gia('phap_bao', d, m[0]) * C.tho_cong); for (const ten of loai('tho', d)) ra.push({ duong: 'tho', e: { ten, mau: m[0] }, gia, so: gia, lay: x => { if (!NGHE.muaKhoang(th.p, d, p)) return false; th.don = 1; p.bac -= gia; th.p.bac = (th.p.bac || 0) + gia; NGHE.them(th.p, 'ren', NGHE.CF.ca); x.mau = mau; } }); }
    return ra;
  };
  PBN.mua = p => {
    if (p.bt > 0 || (p.giam || 0) > S.ngay || !PBN.soO(p)) return; const du = (p.bac || 0) - GC.giu(p), L = PBN.duong(p).filter(x => x.gia <= Math.max(0, du)); let t = null;
    for (const x of L) { const c = themDuoc(p, x.e); if (!c) continue; const v = CN.xet(p, 'mua_pb', Object.assign(c, { so: x.so, khoa: TH.idx() + x.duong + x.e.ten })).diem; if (v > 0 && (!t || v > t.v)) t = { x, v }; }
    if (!t) return; if (t.x.lay(t.x.e) === false) { dem('het_khoang'); return; } dem('mua_' + t.x.duong); PBN.nhan(p, t.x.e.ten, t.x.e.mau, t.x.duong);
  };
  PBN.thang = () => {
    const t = TH.idx(); tho = window.NGHE && NGHE.CF.bat ? NPCS.filter(q => q && !q.vo && !q.chet && NGHE.bac(q, 'ren') >= NGHE.CF.nhanNghe).map(q => ({ p: q, b: NGHE.bac(q, 'ren') })) : [];
    for (const p of NPCS) { if (!p || p.vo || p.chet) continue; if (p.pb === undefined) PBN.gan(p); if ((p.id + t) % C.xet_thang === 0) PBN.mua(p); PBN.deo(p); } tho = null;
  };
  PBN.quet = () => { for (const p of NPCS) if (p && !p.vo && !p.chet && p.pb === undefined) PBN.gan(p); };

  // ---- thẻ NPC (184 §3.9, 182 §3.10): cải mệnh và đồ đang đeo hiện khi đủ quen hoặc đã giao đấu ----
  PBN.biet = p => !!p.gdNc || !!(window.TCG && TCG.doQuen(p) >= TCG.CF.nguong.chinh);
  PBN.htmlThe = (p, esc) => {
    if (!p || p.vo || !(p.nac > 4) || !(CM.bat || PB.bat)) return ''; esc = esc || (s => s); const o = (t, y) => `<span class="tag"${y ? ` title="${esc(y)}"` : ''}>${esc(t)}</span>`;
    if (!PBN.biet(p)) return o(LOI.t('pb.npc.chua_ro'), LOI.t('pb.npc.chua_ro_y'));
    const h = PBN.ht(p); return (window.CMN ? CMN.ds(p) : []).map(x => o(LOI.t('pb.npc.cm', { ten: CM.ten(x.ma) }), CM.moTa(x.ma, x.bac, x.r))).join('') + PBN.ds(p).map(e => o(LOI.t('pb.npc.deo', { ten: e.ten, mau: HTR.TEN_MAU[e.mau] }), PB.moTa(e.ten, e.mau))).join('') + (h ? o(LOI.t('pb.npc.ht', { ten: h.ten, n: h.con })) : '');
  };
  if (window.TCG && TCG.htmlThay) { const g0 = TCG.htmlThay; TCG.htmlThay = (p, esc) => g0(p, esc) + PBN.htmlThe(p, esc); }
  if ((CM.bat || PB.bat) && typeof battle === 'function') { const b0 = window.battle; window.battle = battle = function (kho, ten, lv, o) { const p = o && o.npc != null ? NPCS[o.npc] : null; if (p) p.gdNc = 1; return b0.apply(this, arguments); }; }

  if (!PB.bat) return;
  const thu = f => { try { f(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } };
  if (window.VAN && VAN.vao) { const v0 = VAN.vao; VAN.vao = function () { const r = v0.apply(this, arguments); S.pbV = 1; thu(PBN.quet); return r; }; }
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); thu(PBN.thang); return r; };
  PBN.bu = () => { if (S.pbV) return; S.pbV = 1; thu(PBN.quet); };   // luu.js gọi lúc nạp: bản lưu trước bước 6.9
})();
