/* CHH — chí hướng + sở nguyện của NPC (the_gioi/128 phụ lục AG; chốt 2026-12-17). SỐ LÀ TẠM, gom ở CHH.CF. Tắt: ?chh=0.
   - p.ch = một chí hướng lớn { id, tu }: báo thù · lên chức · cầu đạo · che chở · an cư · ngao du · kết giao · vào thế lực (chọn theo tính cách + hoàn cảnh; đổi khi đạt / mất lý do / có thù mới).
   - p.sn = tối đa hai sở nguyện nhỏ: bồi dưỡng đệ tử · tìm đạo lữ · thám hiểm bí cảnh · sát sinh · diệt yêu thú.
   - Tác dụng: nhân trọng số hành động (p.chf, tính một lần mỗi tháng), chuyến đi (ngao du, săn yêu thú), và các hệ sẵn có hỏi CHH.hs(p, khoá).
   - Chí hướng cần mạnh (báo thù, lên chức): thiếu vừa thì tập dồn, thiếu quá xa thì đổi cách (giao du, nhờ người), đủ rồi thì thôi. Sức đối phương theo UL (ước lượng). */
(function () {
  'use strict';
  if (!window.TH || !window.CHON || !window.NHO || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]chh=0(&|$)/.test(location.search), snToi: 2, xaQua: 0.5, du: 1.2, tapGap: 1.8, tapXa: 1.1, nhoXa: 1.6,
    vaoXs: 0.1, vaoNac: 2, vaoTieng: 30, dlXs: 0.25, dlA: 55, kgA: 4,
    boi: { cau_dao: { tu_luyen: 1.8, tham_ngo: 1.4, giao_du: 0.8 }, len_chuc: { lam_viec: 1.3, giao_du: 1.3 }, che_cho: { tu_luyen: 1.3, hoc_vo: 1.3 }, an_cu: { tu_luyen: 0.5, hoc_vo: 0.5, lam_viec: 1.3, di_cho: 1.3, nghi: 1.3, giao_du: 1.2 },
      ngao_du: { di_lai: 2.5, giao_du: 1.3, tu_luyen: 0.8 }, ket_giao: { giao_du: 2.2, tu_luyen: 0.9 }, vao_the_luc: { hoc_vo: 1.5, tu_luyen: 1.3, giao_du: 1.3 }, diet_yeu: { tham_hiem: 4 }, bi_canh: { tham_hiem: 2 }, dao_lu: { giao_du: 1.3 } },
    hs: { boi_duong: { thu: 3 }, bi_canh: { doan: 2.5 }, sat_sinh: { hung: 2 }, len_chuc: { chuc: 0.3 } },
    canManh: { bao_thu: 2, len_chuc: 1.5, cau_dao: 2, che_cho: 1.5, vao_the_luc: 1.5, an_cu: 0.5 } };
  const TEN = { bao_thu: 'báo thù', len_chuc: 'lên chức', cau_dao: 'cầu đạo', che_cho: 'che chở người thân', an_cu: 'an cư làm ăn', ngao_du: 'ngao du', ket_giao: 'kết giao bằng hữu', vao_the_luc: 'vào thế lực',
    boi_duong: 'bồi dưỡng đệ tử', dao_lu: 'tìm đạo lữ', bi_canh: 'thám hiểm bí cảnh', sat_sinh: 'sát phạt', diet_yeu: 'diệt yêu thú' };
  const CHH = window.CHH = { CF, TEN, dem: {} };
  const dem = k => { CHH.dem[k] = (CHH.dem[k] || 0) + 1; };
  const tg = (p, ...k) => NHO.tg(p, ...k), rb = (...a) => RNG.bam(['chh'].concat(a).join('|')), song = p => p && !p.chet && !p.vo && p.node !== '__chet__';
  const L = k => (DATA.chuc_vu || {})[k] || [];
  const co = (p, id) => !!((p.ch && p.ch.id === id) || (p.sn && p.sn.includes(id)));
  CHH.co = co;
  // các hệ khác hỏi: hệ số của một khoá theo chí hướng / sở nguyện
  CHH.hs = (p, khoa, macDinh) => {
    if (!CF.bat || !p.ch) return macDinh == null ? 1 : macDinh;
    if (khoa === 'bai') return CF.canManh[p.ch.id] || 1;
    for (const id of [p.ch.id].concat(p.sn || [])) { const v = (CF.hs[id] || {})[khoa]; if (v != null) return v; }
    return macDinh == null ? 1 : macDinh;
  };
  const coTro = p => (window.NHO && NHO.troCua(p).length > 0) || NHO.thayCua(p) || p.dl != null;
  // chí hướng theo hoàn cảnh + tính cách
  const chon = (p, t) => {
    if (p.mt && p.mt.loai === 'bao_thu') return 'bao_thu';
    const l = L(p.k), ds = [['an_cu', 0.5 + tg(p, 'nhat_gan', 'can_cu')], ['cau_dao', 0.3 + 1.5 * tg(p, 'cau_dao') + tg(p, 'tham_vo', 'nhan_nai')],
      ['ngao_du', (0.15 + tg(p, 'to_mo', 'phong_tung')) * (p.k ? 0.4 : 1)], ['ket_giao', 0.2 + tg(p, 'hao_phong', 'hu_vinh') + 0.5 * tg(p, 'trong_nghia')]];
    if (l.indexOf(p.cv) > 0) ds.push(['len_chuc', 0.3 + tg(p, 'hieu_thang', 'tham', 'mo_cuong', 'ai_ky')]);
    if (coTro(p)) ds.push(['che_cho', 0.2 + tg(p, 'trung_thanh', 'thuong_de_tu', 'thuong_gia_dinh', 'trong_nghia')]);
    if (!p.k) ds.push(['vao_the_luc', 0.4 + tg(p, 'tham_vo', 'mo_cuong') + 0.5 * tg(p, 'tham')]);
    let x = rb('ch', p.id, t) * ds.reduce((s, a) => s + a[1], 0);
    for (const a of ds) { x -= a[1]; if (x <= 0) return a[0]; }
    return 'an_cu';
  };
  const nguyen = (p, t) => {
    const ds = [['boi_duong', (p.nac || 1) >= 5 ? 0.1 + 0.6 * tg(p, 'thuong_de_tu') : 0], ['dao_lu', p.dl == null && p.dlCua == null ? 0.2 + 0.2 * tg(p, 'thuong_gia_dinh') - 0.15 * tg(p, 'co_doc') : 0],
      ['bi_canh', 0.05 + 0.4 * tg(p, 'to_mo', 'tham', 'mo_cuong')], ['sat_sinh', 0.6 * tg(p, 'ta_ac', 'tan_bao')], ['diet_yeu', 0.05 + 0.35 * tg(p, 'dung_cam', 'hieu_thang', 'chinh_truc', 'trong_nghia')]];
    return ds.filter(([id, v]) => rb('sn', p.id, id) < v).sort((a, b) => b[1] - a[1]).slice(0, CF.snToi).map(a => a[0]);
  };
  const hetLyDo = p => { const c = p.ch.id;
    return (c === 'bao_thu' && !(p.mt && p.mt.loai === 'bao_thu')) || (c === 'vao_the_luc' && p.k) || (c === 'len_chuc' && !(L(p.k).indexOf(p.cv) > 0)) || (c === 'che_cho' && !coTro(p)); };
  // hệ số tập theo khoảng cách sức tới người phải vượt
  const khoang = (p, dich) => {
    if (!dich || !window.XH) return { tap: 1, nho: 1 };
    const r = XH.sm(p) / Math.max(1e-9, window.UL ? UL.sm(p, dich) : XH.sm(dich));
    return r >= CF.du ? { tap: 1, nho: 1 } : r < CF.xaQua ? { tap: CF.tapXa, nho: CF.nhoXa } : { tap: CF.tapGap, nho: 1 };
  };
  const tinhBoi = (p, tren) => {
    const o = {}, nhan = m => { for (const a in m) o[a] = (o[a] || 1) * m[a]; };
    for (const id of [p.ch.id].concat(p.sn || [])) nhan(CF.boi[id] || {});
    const dich = p.ch.id === 'bao_thu' ? NPCS[p.mt && p.mt.tieu] : p.ch.id === 'len_chuc' ? tren[p.k + '|' + (L(p.k).indexOf(p.cv) - 1)] : null;
    if (p.ch.id === 'bao_thu' || p.ch.id === 'len_chuc') { const g = khoang(p, dich && !dich.chet ? dich : null); nhan({ tu_luyen: g.tap, hoc_vo: g.tap, giao_du: g.nho }); }
    return o;
  };
  // vào thế lực: thế lực có người cùng nơi, chọn nơi mình thân nhất; nhận từ chức thấp nhất
  const vao = (p, tai, t) => {
    if (p.k || (p.nac || 1) < CF.vaoNac || (p.tieng || 0) >= CF.vaoTieng || rb('vao', p.id, t) >= CF.vaoXs) return;
    let best = null, v0 = -Infinity;
    for (const q of (tai[p.node] || [])) { if (!q.k || !L(q.k).length) continue; const v = ((S.bond && S.bond[q.id + '>' + p.id]) || {}).a || 0; if (v > v0) { v0 = v; best = q.k; } }
    if (!best) return;
    const l = L(best); p.k = best; p.cv = l[l.length - 1]; if (window.TCG && TCG.thanPhan) p.tp = TCG.thanPhan({ cv: p.cv, k: p.k, vo: p.vo });
    dem('vao_the_luc'); if (window.SU) SU.ghi('vao_tl', p, null, p.node, { k: best });
  };
  const than = (p, q, a) => { const x = QH.cap(p, q), y = QH.cap(q, p); x.a = Math.min(100, x.a + a); y.a = Math.min(100, y.a + a / 2); x.f = (x.f || 0) + 1; y.f = (y.f || 0) + 1; x.d = y.d = S.ngay; };
  const hopDoi = (p, q) => q !== p && q.gioi !== p.gioi && q.dl == null && q.dlCua == null && !REL[relKey(p.id, q.id)];
  // kết giao và tìm đạo lữ: chủ động làm thân người cùng nơi
  const lamThan = (p, tai, t) => {
    const o = tai[p.node] || []; if (!o.length) return;
    if (co(p, 'ket_giao')) for (let i = 0; i < 2; i++) { const q = o[Math.floor(rb('kg', p.id, t, i) * o.length)]; if (q !== p && ((((S.bond && S.bond[p.id + '>' + q.id]) || {}).h) || 0) < 30) than(p, q, CF.kgA); }
    if (!co(p, 'dao_lu') || p.dl != null) return;
    let best = null, v0 = -Infinity;
    for (const q of o) { if (!hopDoi(p, q)) continue; const x = (S.bond && S.bond[p.id + '>' + q.id]) || {}; if ((x.h || 0) >= 20) continue; const v = (x.a || 0) + QH.hop(p, q) * 20 + rb('dl', p.id, q.id); if (v > v0) { v0 = v; best = q; } }
    if (!best) return;
    than(p, best, CF.kgA);
    const x = QH.cap(p, best), y = QH.cap(best, p);
    if (x.a >= CF.dlA && y.a >= CF.dlA && (y.h || 0) < 20 && rb('ket', p.id, t) < CF.dlXs) {
      REL[relKey(p.id, best.id)] = 'dao_lu'; p.dl = best.id; best.dl = p.id; x.a = Math.min(100, x.a + 20); y.a = Math.min(100, y.a + 20);
      [p, best].forEach(z => { z.sn = (z.sn || []).filter(s => s !== 'dao_lu'); });
      dem('dao_lu'); if (window.SU) SU.ghi('dao_lu', p, best, p.node, {});
    }
  };
  CHH.thang = () => {
    if (!CF.bat) return; const t = TH.idx(), tai = {}, tren = {};
    for (const p of NPCS) { if (!song(p)) continue; (tai[p.node] = tai[p.node] || []).push(p); const i = L(p.k).indexOf(p.cv); if (i >= 0) tren[p.k + '|' + i] = p; }
    for (const p of NPCS) {
      if (!song(p)) continue;
      if (p.dl != null && (!NPCS[p.dl] || NPCS[p.dl].chet)) delete p.dl;
      const thuMoi = p.mt && p.mt.loai === 'bao_thu' && p.ch && p.ch.id !== 'bao_thu';
      if (!p.ch || thuMoi || hetLyDo(p)) { if (p.ch) dem('doi_chi'); p.ch = { id: chon(p, t), tu: t }; }
      if (!p.sn) p.sn = nguyen(p, t);
      if (p.ch.id === 'vao_the_luc') vao(p, tai, t);
      lamThan(p, tai, t);
      p.chf = tinhBoi(p, tren);
    }
  };
  // chuyến đi theo chí hướng (di_chuyen.js gọi khi lập danh sách chuyến thường)
  CHH.hsDi = p => (CF.bat && co(p, 'ngao_du') ? 2 : CF.bat && co(p, 'diet_yeu') ? 1.4 : 1);
  CHH.chuyen = (p, node, ds, duong) => {
    if (!CF.bat || p.vo) return;
    if (co(p, 'ngao_du')) { const d = duong(node, n => n !== node && n !== p.nha && !/^VY/.test(n), 4); if (d && d.length) ds.push({ ly: 'ngao_du', den: d[d.length - 1], w: 3 }); }
    if (co(p, 'diet_yeu') && window.CD) { const d = duong(node, n => n !== node && CD.coHiem(n), 4); if (d && d.length) ds.push({ ly: 'san_yeu', den: d[d.length - 1], w: 2 }); }
  };
  const b0 = CHON.boiNpc;
  CHON.boiNpc = p => { const o = b0(p); if (!CF.bat || p.vo || !p.chf) return o; const m = Object.assign({}, o); for (const a in p.chf) m[a] = (m[a] == null ? 1 : m[a]) * p.chf[a]; return m; };
  const t0 = TH.npcThang;
  TH.npcThang = function () { try { CHH.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return t0.apply(this, arguments); };
})();
