/* DTU — đan tu hành (người dùng chốt 2026-12-24; the_gioi/188 §3b). Nạp sau hai_le.js, trước vat_quy.js. Tắt: ?dtu=0. Mọi số TẠM (CF).
   - Đan phá bình cảnh, đan căn cốt, vật ngộ tính đều LUYỆN từ món chính + phụ liệu; nguyên liệu không ăn thẳng được, đan không tự rơi (trừ nội đan của yêu thú, dau_o.js).
   - Món chính: nguyên liệu trong bảng (vat_tu_hanh.json: dan, can_cot.nl, ngo.nl), hoặc phần quý của chính con thú đầu đàn (VQ.phanThu). Đan bình cảnh: một món chính một viên.
     Đan căn cốt, ngộ tính: một món QUÝ (VQ, mục có q) một viên; hàng thường cùng tên phải đủ CF.can[dải] món cùng phẩm. Đan giữ phẩm của món chính.
   - Ai luyện: thầy đan đủ bậc nghề (nghe_phu.js), dược điếm tới dải CF.tiemDai, đan phòng của thế lực mình nếu kho thế lực với tới dải đó. Phí trả cho người luyện. Người chơi đủ nghề, đứng ở nơi có lò thì tự luyện.
   - Thành bại theo hạt; hỏng thì mất món chính và phụ liệu. */
(function () {
  'use strict';
  const V = (window.DATA_HE || {}).vat_tu_hanh;
  if (!V || !V.dan || typeof S === 'undefined' || !window.TUH || !window.GC || !window.NGHE || !window.GV || !window.TN || /[?&]dtu=0(&|$)/.test(location.search)) return;
  const DTU = window.DTU = { dem: {} };
  const CF = DTU.CF = { can: { 1: 2, 2: 3, 3: 5, 4: 5, 5: 5 },   // hàng thường: mấy món cùng phẩm một viên căn cốt, ngộ tính
    phi: { bc: 0.12, cot: 0.25, ngo: 0.25 }, phuGia: 1.2,        // phí: phần giá món (GC); thầy bỏ phụ liệu thì ×
    tam: 1, tamTiem: 3, tiemDai: 3, slPhu: 1,                      // NPC tìm thầy, dược điếm trong mấy chặng; phụ liệu mỗi thứ
    p: { thay: 0.92, mon: 0.92, tiem: 0.88, tu: [0.6, 0.1, 0.95] }, tamLuc: 45 };   // khả năng thành; tự luyện: gốc + mỗi bậc nghề hơn dải, trần; tinh lực
  const NLI = {}; DATA_HE.nguyen_lieu.forEach(n => { NLI[n.id] = n.ten; });
  const t = (k, b) => LOI.t('dtu.' + k, b), idx = () => TH.idx(), dem = k => { DTU.dem[k] = (DTU.dem[k] || 0) + 1; }, dai = n => GC.dai(n), song = p => !!p && !p.vo && !p.chet, rb = (...a) => RNG.bam(['dtu', window.NPC_SEED || 1].concat(a).join('|'));
  // ---------- công thức: { ten: đan, chinh, phu: [tên], dai, loai: 'bc' | 'cot' | 'ngo', bac } ----------
  const BC = {}, QUY = {};
  for (const k in V.vat) for (const [ten, bac] of V.vat[k]) if (V.dan[ten]) { const d = V.dai[k], x = BC[ten]; if (!x) BC[ten] = { ten: V.dan[ten][0], chinh: ten, phu: [V.dan[ten][1]], dai: d, loai: 'bc', bac }; else if (d > x.dai) x.dai = d; }
  for (const [loai, L] of [['cot', V.can_cot], ['ngo', V.ngo]]) for (const x of L) for (const id of x.nl) (QUY[NLI[id]] = QUY[NLI[id]] || []).push({ ten: x.ten, chinh: NLI[id], phu: x.phu, dai: x.dai, loai, bac: 'rat_hiem' });
  DTU.ctBc = ten => BC[ten] || null;
  DTU.ctQuy = ten => (QUY[ten] || []).concat(window.VQ ? VQ.phanThu(ten) : []);
  DTU.ct = ten => (BC[ten] ? [BC[ten]] : []).concat(DTU.ctQuy(ten));
  DTU.ctCua = (loai, d) => (loai === 'cot' ? V.can_cot : V.ngo).find(x => x.dai === d);
  DTU.chinhCua = (loai, d) => DTU.ctCua(loai, d).nl.map(id => NLI[id]);
  // ---------- ai luyện được ----------
  const phi = c => Math.max(1, Math.round(GC.T(c.dai) * GC.CF.vat[c.bac] * CF.phi[c.loai] * (c.loai === 'bc' ? 1 : 0.35)));
  DTU.phi = phi;
  let NH = null;   // thầy đan theo nút, dựng một lần mỗi tháng
  const thayO = () => { const k = idx() + '|' + (window.NPC_SEED || 1); if (!NH || NH.k !== k) { const m = []; NPCS.forEach(q => { if (!song(q)) return; const b = NGHE.bac(q, 'dan'); if (b >= NGHE.CF.nhanNghe) m.push({ q, b }); }); NH = { k, m }; } return NH.m; };
  (window.QUEN = window.QUEN || []).push(() => { NH = null; });
  // ds nơi luyện cho ai (S hoặc NPC): [{ kieu, p?: thầy, k?: thế lực, phi }], rẻ trước
  DTU.noi = (ai, c) => {
    const ng = ai === S, tam = ng ? 0 : CF.tam, g = phi(c), r = [];
    if (!ng && NGHE.bac(ai, 'dan') >= Math.max(NGHE.CF.nhanNghe, c.dai)) r.push({ kieu: 'thay', p: ai, phi: 0 });
    for (const { q, b } of thayO()) if (q !== ai && b >= c.dai && !(q.bt > 0) && song(q) && NHO.hop(ai.node, q.node) <= tam) { r.push({ kieu: 'thay', p: q, phi: g }); break; }
    const ks = ng ? Object.keys(S.thanh_vien || {}).filter(k => S.thanh_vien[k]) : ai.k ? [ai.k] : [];
    for (const k of ks) if (window.TLV && S.tgx && S.tgx.tl[k] && TLV.tran(k) >= 4 && c.dai <= 5) { r.push({ kieu: 'mon', k, phi: Math.round(g * 0.7) }); break; }
    if (c.dai <= CF.tiemDai && (TN.dd || []).some(d => NHO.hop(ai.node, d.n) <= (ng ? 0 : CF.tamTiem))) r.push({ kieu: 'tiem', phi: g });
    return r.sort((a, b) => a.phi - b.phi);
  };
  const traPhi = (ai, x, g) => { ai.bac = (ai.bac || 0) - g; if (x.p) { if (x.p !== ai) x.p.bac = (x.p.bac || 0) + g; NGHE.them(x.p, 'dan', NGHE.CF.ca); } else if (x.k) STL.thu(x.k, g); else GV.chim += g; };
  // ---------- NPC ----------
  const noiNpc = (p, c) => { const du = (p.bac || 0) - GC.giu(p); return DTU.noi(p, c).map(x => Object.assign(x, { g: Math.round(x.phi * CF.phuGia) })).find(x => x.g <= du) || null; };
  DTU.duoc = (p, c) => !!(c && noiNpc(p, c));
  DTU.luyenNpc = (p, c) => {   // 'xong' | 'hong' | null (không ai luyện cho, hoặc không đủ phí)
    const x = c && noiNpc(p, c); if (!x) { dem('npc_cho'); return null; }
    traPhi(p, x, x.g); const i = p.dtN = (p.dtN || 0) + 1, ok = rb(p.id, i, c.ten) < CF.p[x.kieu]; dem(ok ? 'npc_' + c.loai : 'npc_hong'); dem('o_' + x.kieu); return ok ? 'xong' : 'hong';
  };
  // binh_canh.js: phí luyện cộng vào khi NPC mua nguyên liệu ở chợ; null = mua về cũng không luyện được
  DTU.phiMua = (p, ten) => { const c = BC[ten]; if (!c) return 0; const x = noiNpc(p, c); return x ? x.g : null; };
  // ---------- người chơi ----------
  const soQuy = (ten, mau) => (S.bau || []).filter(b => b.q && b.ten === ten && b.mau === mau).length;
  // cần mấy món: { n, q } | null khi chưa đủ
  const canMon = (c, mau) => { const co = (HTR.bk(c.chinh) || {})[mau] || 0; if (!co) return null; if (c.loai === 'bc') return co - soQuy(c.chinh, mau) > 0 ? { n: 1 } : { n: 1, q: 1 }; if (soQuy(c.chinh, mau) > 0) return { n: 1, q: 1 }; if (window.LO && LO.so(c.chinh) > 1) { const n = LO.le(c.chinh, LO.CF.can[c.dai] / LO.CF.so, c.ten); return co >= n - 1e-6 ? { n, mon: LO.dem(c.chinh, n) } : null; } return co >= CF.can[c.dai] ? { n: CF.can[c.dai] } : null; };
  DTU.canMon = canMon;
  const thieuPhu = c => c.phu.filter(x => (S.tui[x] || 0) < slCan(x, CF.slPhu, c.ten) + (x === c.chinh ? slCan(x, 1, c.ten) : 0) - 1e-6);
  const coLo = () => { try { const o = ddKhu().dia_diem.find(x => x.id === S.dd), l = o && CTC.lo(o); return !!(l && l.nghe === 'dan'); } catch (e) { return false; } };
  const pTu = c => { const [a, b, m] = CF.p.tu; return Math.min(m, a + b * (NGHE.bac(S, 'dan') - c.dai)); };
  // cách luyện: { tu: khả năng } hoặc { noi, phi }. Thiếu phụ liệu thì thầy bỏ ra, phí cao hơn; tự luyện thì phải có đủ
  DTU.cach = c => { const r = [], th = thieuPhu(c), x = DTU.noi(S, c)[0]; if (coLo() && NGHE.bac(S, 'dan') >= c.dai) r.push({ tu: pTu(c), thieu: th }); if (x) r.push({ noi: x, phi: Math.round(x.phi * (th.length ? CF.phuGia : 1)), thieu: [] }); return r; };
  DTU.luyen = (chinh, mau, ten, tu) => {
    const c = DTU.ct(chinh).find(x => x.ten === ten), m = c && canMon(c, mau), y = c && DTU.cach(c).find(x => (tu ? x.tu : x.noi)); if (!m || !y) return log(t('khong_duoc'), 'b'), false;
    if (y.thieu.length) return log(t('thieu_phu', { ds: y.thieu.join(', ') }), 'b'), false; if (tu && (S.tam || 0) < TH.tam(CF.tamLuc)) return log(t('het_suc'), 'b'), false; if (y.noi && S.bac < y.phi) return log(t('thieu_bac', { bac: y.phi }), 'b'), false; if (HTR.dayRoi(c.ten, mau)) return false;
    if (tu) S.tam -= TH.tam(CF.tamLuc); else traPhi(S, y.noi, y.phi); const phuCo = !thieuPhu(c).length; themVat(chinh, -m.n, mau); if (m.q && window.VQ) VQ.goS(chinh, mau); if (phuCo) c.phu.forEach(x => themVat(x, -slCan(x, CF.slPhu, c.ten))); if (tu) NGHE.them(S, 'dan', 1);
    const i = S.dtN = (S.dtN || 0) + 1, ok = rb('nc', i, c.ten) < (tu ? y.tu : CF.p[y.noi.kieu]); dem(ok ? 'ng_xong' : 'ng_hong'); if (ok) themVat(c.ten, 1, mau);
    log(t(ok ? 'xong' : 'hong', { ten: c.ten, mau: HTR.TEN_MAU[mau], chinh }), ok ? 'g' : 'b'); return ok;
  };
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  DTU.html = () => {
    const d = dai(S.nac), r = []; let them = 0;
    for (const ten of Object.keys(S.tui || {})) if (S.tui[ten] > 0) for (const c of DTU.ct(ten)) {
      if (Math.abs(c.dai - d) > 1) continue; const b = HTR.bk(ten); for (const mau in b) { if (!(b[mau] > 0)) continue; if (r.length >= 12) { them++; continue; }
        const m = canMon(c, mau), v = esc([ten, mau, c.ten].join('|')); let nut = '';
        if (m) DTU.cach(c).forEach(y => { nut += ` <button class="u-btn" data-dtu="${y.tu ? 1 : 0}" data-v="${v}">${esc(y.tu ? t('nut_tu', { p: Math.round(y.tu * 100) }) : t('nut_nho', { bac: y.phi }))}</button>`; });
        r.push(`<p class="m">${esc(t('dong', { chinh: ten, mau: HTR.TEN_MAU[mau], ten: c.ten, phu: c.phu.join(', ') }))}${m ? nut || ' ' + esc(t('khong_noi')) : ' ' + esc(t('can', window.LO && LO.so(c.chinh) > 1 ? { n: LO.dem(c.chinh, LO.le(c.chinh, LO.CF.can[c.dai] / LO.CF.so, c.ten)), co: LO.co(c.chinh, mau) } : { n: CF.can[c.dai], co: b[mau] }))}</p>`); }
    }
    return `<h3>${esc(t('tieu_de'))}</h3>` + (r.join('') || `<p class="m">${esc(t('trong'))}</p>`) + (them ? `<p class="m">${esc(t('con_nua', { n: them }))}</p>` : '');
  };
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () { return h0.apply(this, arguments) + DTU.html(); };
    if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); nt.querySelectorAll('[data-dtu]').forEach(b => b.onclick = () => { const a = b.dataset.v.split('|'); DTU.luyen(a[0], a[1], a[2], b.dataset.dtu === '1'); if (window.UI && UI.ngan) UI.ngan.ve(); render(); }); }; }
  }
})();
