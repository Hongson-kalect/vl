/* DCH — NPC di chuyển có đích (the_gioi/126 N2). Nạp sau nhu_cau.js.
   Mỗi NPC có nhà `p.nha`; mỗi tháng có xác suất đi một chuyến `p.di = { den, ly, pha, t0, ve }`:
     ly = hoc (nút có võ quán / sơn môn khi còn yếu hay thiếu công pháp) · cho (túng, nút nhà không có chợ) · thu (có kẻ thù ≥ XH.CF.tim.h ở nút khác trong tầm → tới đó, gặp nhau xét như thường; thay cú dịch chuyển tức thời cũ) · du (tò mò, nút kề) · ve (về nhà).
   pha = di (đang đi, mỗi hạt = một đoạn di_lai trong NKH.lap) → o (ở đích CF.o tháng, hành động được nhấc theo lý do) → di về.
   Số đều tạm (CF), chỉnh sau khi đo. */
(function () {
  'use strict';
  if (!window.NKH || !window.DM || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]dich=0(&|$)/.test(location.search), xs: 0.14, xsThanPhan: 0.4, hop: 3, hopDu: 2, hopThu: 2, o: [1, 2], boi: { lanh: {}, bao_thu: {}, hop_dong: {}, bang: {}, chua: {}, hoc: { hoc_vo: 3, tu_luyen: 1.5 }, cho: { di_cho: 3, lam_viec: 1.5 }, thu: {}, du: { giao_du: 1.5, di_cho: 1.5 } }, hanThang: 3, loi: { hoc: 1.5, cp: 2, cho: 1.5, luyen: 0.5, ban: 0.4, banMax: 4, thu: 0.8, quanTinh: 0.6, nguong: 0.5 }, tran: 1.6, yeu: 0.25, ngheo: 0.35, nghiVe: 1 };
  const DCH = window.DCH = { CF, dem: { di: 0, hoc: 0, cho: 0, thu: 0, du: 0, ve: 0, huy: 0, dinhCu: 0, lanh: 0, hop_dong: 0, bang: 0, chua: 0, bao_thu: 0 }, goc: {} };
  const idx = () => TH.idx();
  const lan = n => Object.keys(ADJ[n] || {}).filter(v => NODE[v]);
  const duong = (node, ok, hop) => {   // BFS ≤ hop bước; trả mảng nút kế tiếp (rỗng nếu đã thoả; null nếu không có)
    if (ok(node)) return [];
    const trc = { [node]: null }; let tang = [node];
    for (let h = 0; h < hop; h++) { const kt = []; for (const u of tang) for (const v of lan(u)) { if (v in trc) continue; trc[v] = u; if (ok(v)) { const d = []; for (let x = v; x !== node; x = trc[x]) d.unshift(x); return d; } kt.push(v); } tang = kt; }
    return null;
  };
  DCH.duong = duong;
  // nơi theo id địa điểm của nút (DM.coNoi chỉ có cho chữa thương; học võ / chợ không gắn chỗ)
  const RE = { hoc: /vo_quan|vo_duong|son_mon|dien_vo_truong|luan_kiem_dai|kiem_trung|truyen_cong_duong|dau_truong/, cho: /phuong_thi|hac_thi|cho_den_an|tran_bao_cac/ };
  const coNoi = (n, id) => { const k = DATA.dia_diem && DATA.dia_diem[n], re = RE[id === 'hoc_vo' ? 'hoc' : 'cho']; return !!(k && k.dia_diem && k.dia_diem.some(d => re.test(String(d.id)))); };
  // chỉ mục thù theo người (dựng một lần mỗi tháng)
  let tI = null, tIt = -1;
  const thuIdx = () => { const t = idx(); if (tIt === t && tI) return tI; tI = {}; tIt = t; const b = S.bond || {}; for (const k in b) { const o = b[k]; if (o.h < XH.CF.tim.h) continue; const i = k.indexOf('>'); const x = +k.slice(0, i), y = +k.slice(i + 1); (tI[x] = tI[x] || []).push({ y, h: o.h }); } return tI; };
  // chọn chuyến mới cho NPC đang ở nhà (gọi tối đa một lần mỗi tháng)
  const chonChuyen = (p, node, r, nc) => {
    const u = nc.u || {}, thanPhan = window.CHON && CHON.thanPhan(p);
    // hợp đồng (NHO): người đã nhận việc đi tới nút của đích; người rảnh nghề đi tới nút có bảng treo thưởng
    if (window.BTH) { const d1 = BTH.den(p); if (d1 && d1 !== node && NODE[d1]) { const d = duong(node, n => n === d1, 8); if (d && d.length) return { ly: 'bao_thu', den: d1, w: 99 }; } }
    if (window.CTH) { const d0 = CTH.den(p); if (d0 && d0 !== node && NODE[d0]) { const d = duong(node, n => n === d0, 8); if (d && d.length) return { ly: 'chua', den: d0, w: 99 }; } }
    if (window.NHO) { const T = NHO.muc(p); if (T) { if (T.node !== node && NODE[T.node]) { const d = duong(node, n => n === T.node, 8); if (d && d.length) return { ly: 'hop_dong', den: T.node, w: 99 }; } } else { const b = NHO.timViec(p); if (b && b !== node) { const d = duong(node, n => n === b, 6); if (d && d.length) return { ly: 'bang', den: b, w: 99 }; } } }
    if (p.lanh == null && r() >= CF.xs * (thanPhan ? CF.xsThanPhan : 1)) return null;
    const ds = [];
    // hoc: yếu so với nút, hoặc thiếu công pháp; nút này chưa có nơi học
    if (!p.vo && ((u.yeu || 0) > CF.yeu || (u.thieu_cong_phap || 0) > CF.yeu) && !coNoi(node, 'hoc_vo')) { const d = duong(node, n => coNoi(n, 'hoc_vo'), CF.hop); if (d && d.length) ds.push({ ly: 'hoc', den: d[d.length - 1], w: 1 + 2 * Math.max(u.yeu || 0, u.thieu_cong_phap || 0) }); }
    // cho: túng, nút này không có chợ
    if ((u.ngheo || 0) > CF.ngheo && !coNoi(node, 'di_cho')) { const d = duong(node, n => coNoi(n, 'di_cho'), CF.hop); if (d && d.length) ds.push({ ly: 'cho', den: d[d.length - 1], w: 1 + 2 * u.ngheo }); }
    // thu: có kẻ thù ở nút khác trong tầm
    let thu = null;
    for (const e of (thuIdx()[p.id] || [])) { const B = NPCS[e.y]; if (!B || B.chet || B.vo || B.node === node || !NODE[B.node]) continue; const d = duong(node, n => n === B.node, CF.hopThu); if (d && d.length && (!thu || e.h > thu.h)) thu = { ly: 'thu', den: B.node, w: 1 + e.h / 40, h: e.h, ke: B.id }; }
    if (thu) ds.push(thu);
    // lanh: HQ (thang xử lý thù) đánh dấu p.lanh = id kẻ mạnh hơn ở cùng nút → đi tới nút gần nhất không có kẻ đó (rồi định cư theo lợi: thù ở nhà cũ làm lợi nhà cũ tụt)
    if (p.lanh != null) { const K = NPCS[p.lanh]; p.lanh = null; if (K && !K.chet) { const d = duong(node, n => n !== node && n !== K.node && !/^VY/.test(n), CF.hop); if (d && d.length) return { ly: 'lanh', den: d[d.length - 1], w: 99 }; } }
    // du: tò mò, nút kề
    const kề = lan(node).filter(v => !/^VY/.test(v)); if (kề.length) ds.push({ ly: 'du', den: kề[Math.floor(r() * kề.length)], w: 0.6 });
    if (!ds.length) return null;
    let tong = ds.reduce((s, x) => s + x.w, 0), x = r() * tong, c = ds[0]; for (const e of ds) { x -= e.w; if (x <= 0) { c = e; break; } }
    return c;
  };
  // định cư theo LỢI, không theo xác suất (chốt 2026-12-15): đổi nhà chỉ khi nút đích có lợi hơn nhà hiện tại ít nhất CF.nguongLoi
  // lợi(nút) = chỗ học (cần yếu / thiếu công pháp) + công pháp các (thiếu công pháp) + chợ (túng) + chỗ tu luyện + bạn thân ở đó − thù ở đó; nhà hiện tại được cộng quán tính.
  RE.cp = /cong_phap_cac|tang_kinh/; RE.luyen = /tinh_that|huyen_cuc_quan|truyen_cong_duong|khu_de_tu|luyen/;
  const coRe = (n, k) => { const x = DATA.dia_diem && DATA.dia_diem[n]; return !!(x && x.dia_diem && x.dia_diem.some(d => RE[k].test(String(d.id)))); };
  const quanHeTai = (p, n) => { let ban = 0, thu = 0; const b = S.bond || {}; for (const q of NPCS) { if (q === p || q.chet || q.vo || (q.nha || q.node) !== n) continue; const o = b[p.id + '>' + q.id]; if (!o) continue; if (o.a >= 55) ban++; if (o.h >= 60) thu++; } return { ban, thu }; };
  const loiTai = (p, n, u) => {
    const L = CF.loi, q = quanHeTai(p, n); let x = 0;
    if (coRe(n, 'hoc')) x += L.hoc * Math.max(u.yeu || 0, u.thieu_cong_phap || 0);
    if (coRe(n, 'cp')) x += L.cp * (u.thieu_cong_phap || 0);
    if (coRe(n, 'cho')) x += L.cho * (u.ngheo || 0);
    if (!p.vo && coRe(n, 'luyen')) x += L.luyen;
    x += L.ban * Math.min(q.ban, L.banMax) - L.thu * q.thu;
    return x;
  };
  DCH.loiTai = loiTai;
  const goc = () => (S.dch && S.dch.goc) || {};
  const dan = n => NPCS.reduce((c, q) => c + (!q.chet && !q.vo && (q.nha || q.node) === n ? 1 : 0), 0);
  const ninhCu = (p, d) => {
    const u = NKH.nhuCau(p), lo = loiTai(p, d.den, u), lc = loiTai(p, p.nha, u) + CF.loi.quanTinh;
    if (lo - lc < CF.loi.nguong) return false;
    if (dan(d.den) >= Math.max(3, goc()[d.den] || 0) * CF.tran) return false;
    const cu = p.nha; p.nha = d.den; p.nhaCu = cu; p.nhaNgay = S.ngay; DCH.dem.dinhCu++; if (window.SU) SU.ghi('dinh_cu', p, null, d.den, { tu: cu, lo: +lo.toFixed(2), lc: +lc.toFixed(2) }); return true;
  };
  // gọi trong NKH.lap mỗi vòng: trả nút kế tiếp cần bước tới, hoặc null (làm việc bình thường tại chỗ)
  NKH.dich = (p, node, r, nc) => {
    if (!CF.bat || p.vo || p.chet) return null;
    if ((p.giam || 0) > S.ngay) { if (p.di) p.di = null; return null; }   // đang bị giam / làm con tin: không lập chuyến, bỏ chuyến dở
    if (!S.dch || !S.dch.xong) { S.dch = { xong: 1, goc: {} }; NPCS.forEach(q => { if (q.nha == null && !q.chet) q.nha = q.node; }); NPCS.forEach(q => { if (!q.chet && !q.vo) S.dch.goc[q.nha] = (S.dch.goc[q.nha] || 0) + 1; }); }
    if (p.nha == null) p.nha = p.node;
    const t = idx();
    let d = p.di;
    if (!d) {
      if (node !== p.nha && NODE[p.nha]) { p.di = d = { den: p.nha, ly: 've', pha: 'di', t0: t }; DCH.dem.ve++; }   // lạc xa nhà (đi lẻ) → về
      else if (p.diXet !== t) { p.diXet = t; const c = chonChuyen(p, node, r, nc); if (c) { p.di = d = { den: c.den, ly: c.ly, pha: 'di', t0: t, ke: c.ke }; DCH.dem.di++; DCH.dem[c.ly]++; if (window.SU) SU.ghi('di_' + c.ly, p, c.ke != null ? NPCS[c.ke] : null, p.node, c.den); } else return null; }
      else return null;
    }
    if (d.pha === 'di') {
      if (node === d.den) {   // đã tới
        if (d.ly === 've') { p.di = null; return null; }
        d.pha = 'o'; d.ve = t + CF.o[0] + Math.floor(r() * (CF.o[1] - CF.o[0] + 1)); return null;
      }
      if (t - d.t0 > CF.hanThang) { p.di = null; DCH.dem.huy++; return null; }
      const h = duong(node, n => n === d.den, 8); if (!h || !h.length) { p.di = null; DCH.dem.huy++; return null; }
      return h[0];
    }
    if (d.pha === 'o') {
      if (t >= d.ve && node === d.den && node !== p.nha && ninhCu(p, d)) { p.di = null; return null; }
      if (t >= d.ve || node !== d.den) { p.di = { den: p.nha, ly: 've', pha: 'di', t0: t }; DCH.dem.ve++; return NKH.dich(p, node, r, nc); } return null; }
    return null;
  };
  // nhấc hành động theo lý do khi đang ở đích
  NKH.boiDi = p => { const d = p.di; return CF.bat && d && d.pha === 'o' ? CF.boi[d.ly] || null : null; };
  // thay "kẻ thù tìm tới" dịch chuyển tức thời bằng chuyến đi thật
  if (CF.bat && window.XH && XH.CF) XH.CF.tim.xs = 0;
})();
