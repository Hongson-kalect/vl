/* BNH — N9b (the_gioi/129 §6, 126 N9): bình cảnh + thiên tài địa bảo + đan tăng tốc. Nạp sau gia_vat.js. Tắt: ?bnh=0. Số đều tạm (CF).
   - Đột phá lên nấc đích ≥ CF.nac0 (5) phải MỞ BÌNH CẢNH: tu vi / chỉ số chỉ lên được tới `dau` (85 %) mức đủ, phần còn lại (dải bình cảnh) chỉ vật mở được.
   - Vật mở = nguyên liệu hiếm (ít gặp / hiếm / kỳ trân; thiên tài địa bảo ×1,5) dải ≥ dải nấc đích (dải thấp hơn 1 bậc ×0,4). Mỗi món có HỒ SƠ 1–3 chỉ số (nguyên tố + băm theo mã);
     món khớp chỉ số mình thiếu thì đóng góp trọn, lệch thì ×0,4. Đủ điểm CF.can[dải] (+đại cảnh giới) → mở xong, mới đột phá được.
   - NPC: không có chỉ số riêng → "thiếu" 2 chỉ số theo băm (id, nấc); mua ở chợ nút mình / nút kề (×1,25) bằng GV.mua, hoặc dùng vật đã có trong túi.
   - Người chơi: S.cs của chỉ số cần cho nấc hiện tại (DP.csCong) không vượt `dau`·F cho tới khi mở; dùng vật bằng BNH.dung(tên) (nút trong tab Đạo tu).
   - Đan tăng tốc: NPC dư bạc mua đan (sink), tu vi ×(1+he) một tháng; rèn / nâng cấp binh khí: CHƯA (NPC chưa có trạng thái binh khí → N9e). */
(function () {
  'use strict';
  if (!window.GV || !window.DP || !window.NHQ || !window.TN || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]bnh=0(&|$)/.test(location.search), nac0: 5, dau: 0.85, pts: { it_gap: 0.3, hiem: 0.7, ky_tran: 1.5 }, tdb: 1.5, thap: 0.4, lech: 0.4, can: { 2: 1, 3: 1.5, 4: 2, 5: 3 }, dai: 0.5,
    chi: 0.7, xa: 0.25, tam: 3, dan: { nguong: 6, gia: 6, he: 0.4, nac0: 2 } };
  const BNH = window.BNH = { CF, dem: {} };
  const dem = k => { BNH.dem[k] = (BNH.dem[k] || 0) + 1; };
  const NL = TN.nl, { luong } = NHO, ST = ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'];
  const NT = { moc: 'VIT', thuy: 'END', hoa: 'STR', quang: 'PER', loi: 'AGI', phong: 'AGI', tho: 'VIT', am: 'SPR', bang: 'END', vo: 'STR' };
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tenNac = n => window.CG ? CG.ten(n) : 'nấc ' + n;
  const h = (...a) => RNG.bam(['bnh'].concat(a).join('|'));
  const dN = n => dai(Math.max(1, Math.min(19, n)));   /* số 1–5 (CG.dai trả TÊN đại cảnh giới → so sánh số hỏng, sửa 2026-12-16) */
  const laDai = n => dN(n) !== dN(n - 1);
  BNH.can = n => (CF.can[dN(n)] || 1) + (laDai(n) ? CF.dai : 0);
  const HSM = new Map(), THM = new Map();   // hồ sơ vật / chỉ số thiếu chỉ phụ thuộc hạt + mã → nhớ lại (trả bản sao)
  const hoSo = id => { const key = (window.NPC_SEED || 1) + '|' + id; let v = HSM.get(key); if (v) return v; const n = NL[id]; if (!n) return []; const so = n.h === 'ky_tran' ? 3 : (n.g === 'tai_dia_bao' || n.h === 'hiem') ? 2 : 1, r = [NT[n.e] || 'SPR'];
    for (let i = 0; r.length < so && i < 12; i++) { const c = ST[Math.floor(h('hs', id, i) * 6)]; if (!r.includes(c)) r.push(c); } HSM.set(key, r); return r; };
  BNH.hoSo = id => hoSo(id).slice();
  // điểm của một món cho nấc đích n (0 = không dùng được); thieu: mảng chỉ số đang thiếu (không có = khớp trọn)
  BNH.diem = (id, n, thieu) => { const m = NL[id]; if (!m) return 0; let p = CF.pts[m.h] || 0; if (!p) return 0; if (m.g === 'tai_dia_bao') p *= CF.tdb;
    const d = dN(n); if (m.d < d - 1) return 0; if (m.d === d - 1) p *= CF.thap;
    if (thieu && thieu.length) { const hs = hoSo(id), k = hs.filter(x => thieu.includes(x)).length; p *= CF.lech + (1 - CF.lech) * k / Math.min(thieu.length, hs.length); }
    return p; };
  // ----- NPC -----
  BNH.thieuNpc = (p, n) => { const key = (window.NPC_SEED || 1) + '|' + p.id + '|' + n; let v = THM.get(key); if (!v) { v = []; for (let i = 0; v.length < 2 && i < 12; i++) { const c = ST[Math.floor(h('th', p.id, n, i) * 6)]; if (!v.includes(c)) v.push(c); } THM.set(key, v); } return v.slice(); };
  BNH.khoa = p => { const n = p.nac + 1; return CF.bat && n >= CF.nac0 && n <= 19 && !(p.bnh && p.bnh.n === n && p.bnh.ok); };
  const capTd = p => { const c = DP.can(p.nac + 1) * CF.dau; if (p.td > c) p.td = c; };
  const xet = (p, id, so) => { const n = p.nac + 1; return BNH.diem(id, n, BNH.thieuNpc(p, n)) * so; };
  const nap = (p, id) => { const n = p.nac + 1; const o = p.bnh && p.bnh.n === n ? p.bnh : (p.bnh = { n, d: 0, ok: false }); o.d += xet(p, id, 1); if (window.NCS && NCS.CF.bat) NCS.them(p, BNH.hoSo(id).filter(x => NCS.csCong(p).includes(x))); if (o.d >= BNH.can(n)) o.ok = true; dem('dung'); return o.ok; };
  BNH.muaDung = p => {
    const n = p.nac + 1;
    // vật có sẵn trong túi
    for (const t of Object.keys(p.tui || {})) { const id = GV.idTheoTen(t); if (id && xet(p, id, 1) > 0 && p.tui[t] > 0) { p.tui[t]--; if (!p.tui[t]) delete p.tui[t]; if (nap(p, id)) return true; } }
    // mua: nút mình rồi nút kề (×xa), chọn điểm/giá cao nhất mua nổi
    const nuts = Object.keys(S.kho || {}).map(nd => [nd, 1 + CF.xa * NHO.hop(p.node, nd, CF.tam + 1)]).filter(([nd, f]) => f <= 1 + CF.xa * CF.tam);   // thương nhân chở tới: càng xa càng đắt
    for (let vong = 0; vong < 4 && !(p.bnh && p.bnh.ok); vong++) {
      let tot = null; nuts.forEach(([nd, phu]) => { const o = (S.kho || {})[nd]; if (!o) return; for (const id in o) { const d = xet(p, id, 1); if (d <= 0) continue; const g = GV.gia(id, nd) * phu; if (g > (p.bac || 0) * CF.chi) continue; const v = d / g; if (!tot || v > tot.v) tot = { id, nd, phu, v }; } });
      if (!tot) { dem('khong_co_vat'); break; }
      if (!GV.mua(p, tot.id, 1, tot.nd, tot.phu)) break; const t = NL[tot.id].t; p.tui[t]--; if (!p.tui[t]) delete p.tui[t]; nap(p, tot.id);
    }
    return !!(p.bnh && p.bnh.n === n && p.bnh.ok);
  };
  // đan tăng tốc
  const idx = () => TH.idx();
  BNH.danNpc = p => {
    if (p.nac < CF.dan.nac0 || (p.dan && p.dan.den >= idx())) return;
    const gia = KTE.gia('dan_hoi_hp', dai(p.nac)) * CF.dan.gia; if ((p.bac || 0) < luong(p) * CF.dan.nguong + gia + (window.GC ? GC.giu(p) : 0)) return;
    p.bac -= gia; GV.chim += gia; p.dan = { den: idx() + 1, he: CF.dan.he }; dem('dan');
  };
  const tu0 = DP.tuBuoi; DP.tuBuoi = (nac, ai) => { const r = tu0(nac, ai); return ai && ai.dan && ai.dan.den >= idx() ? r * (1 + ai.dan.he) : r; };
  const dp0 = NHQ.thuDotPha; NHQ.thuDotPha = function (p, r) { if (BNH.khoa(p)) { capTd(p); dem('chan'); return; } return dp0.apply(this, arguments); };
  BNH.thang = () => {
    for (const p of NPCS) {
      if (p.vo || p.chet || (p.bt || 0) > 0) continue;
      if (BNH.khoa(p)) { capTd(p); if (p.td >= DP.can(p.nac + 1) * CF.dau - 1) BNH.muaDung(p); }
      BNH.danNpc(p);
    }
  };
  // ----- người chơi -----
  BNH.khoaNg = () => CF.bat && S.nac + 1 >= CF.nac0 && S.nac + 1 <= 19 && !(S.bnh && S.bnh.n === S.nac + 1 && S.bnh.ok);
  BNH.dung = ten => {
    const id = GV.idTheoTen(ten), n = S.nac + 1; if (!id || !BNH.khoaNg() || !(S.tui[ten] > 0)) return false;
    const ds = window.CS && CS.dam() ? DP.csCong(S.nac) : [], d = BNH.diem(id, n, ds); if (d <= 0) { log(`«${ten}» không đủ phẩm để mở bình cảnh ${tenNac(n)}.`, 'b'); return false; }
    themVat(ten, -1); const o = S.bnh && S.bnh.n === n ? S.bnh : (S.bnh = { n, d: 0, ok: false }); o.d += d;
    if (window.CS && CS.dam()) { const F = CS.F(S.nac); BNH.hoSo(id).forEach(b => { if (ds.includes(b)) S.cs[b] = Math.max(S.cs[b], Math.min(CS.tran(S.nac), S.cs[b] + 0.08 * F)); }); }
    if (o.d >= BNH.can(n)) { o.ok = true; log(`Bình cảnh đã mở: dải chỉ số trước ${tenNac(n)} không còn chặn.`, 'a'); } else log(`«${ten}» thấm vào thân (${o.d.toFixed(2)}/${BNH.can(n)}).`, 'g');
    return true;
  };
  if (window.CS && CS.heTang) { const ht = CS.heTang; CS.heTang = (x, n) => { if (BNH.khoaNg() && n === S.nac && window.DP && DP.csCong(n).length && x >= CF.dau * CS.F(n)) return 0; return ht(x, n); }; }
  const dh = DP.htmlDaoTu; if (dh) DP.htmlDaoTu = function () {
    let r = dh.apply(this, arguments); if (!BNH.khoaNg() || !CF.bat) return r;
    const n = S.nac + 1, o = S.bnh && S.bnh.n === n ? S.bnh : { d: 0 }, mo = Object.keys(S.tui).filter(t => (S.tui[t] > 0) && GV.idTheoTen(t) && BNH.diem(GV.idTheoTen(t), n) > 0);
    return r + `<h3>Bình cảnh</h3><p class="m">Chỉ số / tu vi chạm dải bình cảnh trước ${esc(tenNac(n))}: cần thiên tài địa bảo (hoặc dược liệu hiếm). Đã thấm ${o.d.toFixed(2)}/${BNH.can(n)}.</p>` + (mo.length ? mo.map(t => `<button data-bnh="${esc(t)}">Dùng ${esc(t)} (×${S.tui[t]})</button>`).join(' ') : '<p class="m">Chưa có vật phù hợp trong túi.</p>');
  };
  if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); nt.querySelectorAll('[data-bnh]').forEach(b => b.onclick = () => { BNH.dung(b.dataset.bnh); if (window.UI && UI.ngan) UI.ngan.ve(); }); }; }
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); if (CF.bat) { try { BNH.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return r; };
})();
