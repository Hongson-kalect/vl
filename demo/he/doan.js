/* DOAN — N8 (the_gioi/126 C5 + C7): đoàn + bí cảnh với NPC theo THÁNG. Nạp sau nhu_cau.js / tin_npc.js / tang_npc.js. Tắt bằng ?doan=0.
   N8.1 sửa móc tháng: từ khi nhu_cau.js thay TH.npcThang = NKH.thang (2026-12-03), bước tháng KHÔNG còn qua npcSim nên BC.ngay (bí cảnh: tin, suất, vào, đóng cửa)
   và TL.ngay (tin thế giới lan) không chạy → NPC không bao giờ biết / vào bí cảnh. Ở đây gọi BC.ngay một lần mỗi tháng (cửa mở / đóng đúng ranh tháng, xem BC.taoLich)
   và TL.lanNpc (chỉ phần tin lan giữa NPC). Hành động 'den_bi_canh' của NKH không dùng được nữa (kế hoạch lập tháng này, áp tháng sau, lúc đó cửa đã sang pha khác) → bí cảnh
   với NPC được GIẢI QUYẾT GỘP theo tháng (người dùng chốt 2026-12-16): mỗi tháng cửa hiện / mở, người biết tin + đủ nấc + ở gần + tính cách hợp thì quyết đi (DOAN.ve).
   N8.2 đoàn ≤ 4 (S.doan, p.doan): người đi rủ bạn (a ≥ 50) cũng đi; đoàn giữ suất cho nhau, bên trong ít bị thương hơn. Chia vật độc nhất (N8.3): người giữ bù bạc theo giá cho
   đồng đoàn (chuyển, không sinh tiền); kẻ tham / không đủ bạc không trả → thù trong đoàn. Không có người chơi trong đoàn ở bản này (N8.4). Số đều tạm. */
(function () {
  'use strict';
  if (!window.TH || !window.BC || !window.TL || !window.NHO || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]doan=0(&|$)/.test(location.search), ti: 0.5, hop: 5, buoc: 8, doanMax: 4, banA: 50, giamThuong: 0.5, giaVat: 40, hetTh: 3, don: 0.5, donHop: 2 };
  const DOAN = window.DOAN = { CF, dem: {} };
  const dem = k => { DOAN.dem[k] = (DOAN.dem[k] || 0) + 1; const d = S.xh && S.xh.dem; if (d) d['doan_' + k] = (d['doan_' + k] || 0) + 1; };
  const { tg, bd, luong } = NHO, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const D = () => S.doan || (S.doan = { n: 1, ds: [] });
  const sm = p => XH.sm(p);
  const hopK = (a, b) => (window.TL && TL.hop ? TL.hop(a, b, CF.hop) : 0);
  const idx = () => TH.idx();
  // người này muốn đi bí cảnh b không? (biết tin, đủ nấc, ở gần, khoẻ, chưa ở đâu khác; tò mò / tham / hiếu thắng / ham võ)
  const dung = (p, b) => !p.vo && !p.chet && !(p.bt > 0) && (p.giam || 0) <= S.ngay && p.bc == null && !p.hd && p.nac >= b.nac[0] && p.nac <= b.nac[1] && TL.biet('bc_' + b.id, p.id) && hopK(p.node, b.node) <= CF.hop;
  const muon = (p, b) => RNG.bam(['doan', b.id, p.id].join('|')) < CF.ti * (0.3 + 0.9 * tg(p, 'to_mo', 'tham', 'hieu_thang', 'ham_vo', 'mo_cuong')) * (1 - 0.6 * tg(p, 'nhat_gan', 'so_hai')) * (window.CHH ? CHH.hs(p, 'doan') : 1);
  // lập đoàn từ những người đã quyết đi: người mạnh nhất mỗi vòng rủ bạn (a ≥ banA, hai chiều) cùng đi, tối đa doanMax
  const lapDoan = (go, b) => {
    const left = new Set(go.map(p => p.id)), out = [];
    for (const p of go.slice().sort((x, y) => sm(y) - sm(x))) { if (!left.has(p.id)) continue; left.delete(p.id);
      const ban = go.filter(q => left.has(q.id) && (bd(p, q) || { a: 0 }).a >= CF.banA && (bd(q, p) || { a: 0 }).a >= CF.banA).sort((x, y) => (bd(p, y).a - bd(p, x).a)).filter(q => !window.TNP || !TNP.muc || !TNP.muc(q, p, 'gian_tham')).slice(0, CF.doanMax - 1);
      ban.forEach(q => left.delete(q.id));
      if (ban.length) { const d = { id: D().n++, bc: b.id, ds: [p.id].concat(ban.map(q => q.id)), t: idx() }; D().ds.push(d); [p].concat(ban).forEach(m => { m.doan = d.id; }); dem('lap_doan'); out.push(d); } }
    return out;
  };
  const doanCua = p => p.doan != null ? D().ds.find(d => d.id === p.doan) : null;
  // quyết đi + giữ suất (một lần mỗi tháng cho mỗi cửa còn mở)
  DOAN.ve = () => {
    for (const b of BC.ds()) {
      const ph = BC.pha(b);
      if (ph === 'hau_qua' || ph === 'het') { NPCS.forEach(p => { if (p.bc === b.id) { delete p.bc; delete p.doan; } }); continue; }
      const tin = S.tin_tg && S.tin_tg['bc_' + b.id];
      if (tin && ph !== 'du_tru') NPCS.forEach((p, i) => { if (p.vo || p.chet || tin.biet[i] != null) return; const h = hopK(p.node, b.node); if (h <= CF.donHop && RNG.bam(['doan_dn', b.id, p.id, idx()].join('|')) < CF.don / (1 + h)) tin.biet[i] = S.ngay; });   /* thiên tượng lạ: dân quanh vùng nghe đồn */
      if ((ph !== 'xuat_hien' && ph !== 'mo_cua') || b.dong) continue;
      const cho = b.cho - b.suat.length; if (cho <= 0) continue;
      const go = NPCS.filter(p => dung(p, b) && muon(p, b)); if (!go.length) continue;
      lapDoan(go, b);
      // suất: đoàn giữ cho nhau (cả đoàn hoặc không), còn lại theo sức; hết suất thì người yếu hơn không vào được (trọng thương nhẹ như tỉ thí)
      const don = go.filter(p => p.doan == null), nhom = {}; go.filter(p => p.doan != null).forEach(p => (nhom[p.doan] = nhom[p.doan] || []).push(p));
      const hang = Object.values(nhom).map(m => ({ m, s: m.reduce((t, p) => t + sm(p), 0) / m.length + 1 })).concat(don.map(p => ({ m: [p], s: sm(p) }))).sort((x, y) => y.s - x.s);
      let con = cho;
      for (const h of hang) { if (h.m.length > con) { h.m.forEach(p => { p.bt = Math.max(p.bt || 0, 2); if (p.doan != null) delete p.doan; }); dem('khong_du_suat'); continue; }
        if (window.CC && CC.npcDiDoan && !CC.npcDiDoan(h.m, b.node)) { h.m.forEach(p => { if (p.doan != null) delete p.doan; }); dem('ket_cong'); continue; }
        if (window.GCH && b.node !== h.m[0].node && !GCH.npcQua(h.m, b.node)) { h.m.forEach(p => { if (p.doan != null) delete p.doan; }); dem('ket_duong'); continue; }   // 4.3: gặp chuyện trên đường, quay lại
        h.m.forEach(p => { p.node = b.node; p.bc = b.id; b.suat.push(p.id); b.theoDuoi++; }); con -= h.m.length; dem('giu_suat'); }
    }
  };
  // bên trong (mỗi tháng gấp CF.buoc bước nhỏ; đoàn bớt bị thương), chia vật độc nhất khi có người giữ
  const pT0 = BC.CF.pThuongNpc.slice();
  DOAN.trong = b => {
    if (BC.pha(b) !== 'mo_cua' || b.dong) return;
    const hs = p => { const d = doanCua(p); return d && d.ds.filter(i => NPCS[i] && !NPCS[i].chet).length > 1 ? CF.giamThuong : 1; };
    const dn = NPCS.filter(p => b.suat.includes(p.id) && p.doan != null).length;
    for (let k = 0; k < CF.buoc; k++) { if (dn) BC.CF.pThuongNpc = pT0.map(x => x * CF.giamThuong); try { BC.npcTrong(b); } finally { BC.CF.pThuongNpc = pT0.slice(); } }
    if (b.vatChu != null && b.vatChu !== 'nc' && !b.tb.chia) { b.tb.chia = 1; chiaVat(b); }
  };
  const chiaVat = b => {
    const p = NPCS[b.vatChu], d = p && doanCua(p); if (!p || !d) return;
    const kia = d.ds.map(i => NPCS[i]).filter(q => q && q !== p && !q.chet && !q.vo); if (d.nc) kia.push(ngChoi()); if (!kia.length) return;
    let gia = CF.giaVat * luong(p), kieu, tra;
    if (window.GV && GV.CF.bat) { gia = GV.giaBau({ ten: b.vat && b.vat.ten, kn: b.vat && b.vat.kn }, p); const r = GV.chia(p, kia, gia); kieu = r.kieu; tra = r.tra; }
    else { const phan = Math.floor(gia / (kia.length + 1)), tham = tg(p, 'tham', 'ta_ac', 'co_hoi'); tra = phan; kieu = ((p.bac || 0) >= phan * kia.length && tham < 0.6 && phan > 0) ? 'chia' : 'an_chan'; }
    if (kieu === 'chia' || kieu === 'chia_thieu') { const tong = tra * kia.length; p.bac = Math.max(0, (p.bac || 0) - tong); kia.forEach(q => { if (q.id === 'nc') { S.bac += tra; log(`${p.ten} chia cho bạn ${tra} bạc phần «${b.vat.ten}».`, 'g'); return; } q.bac = (q.bac || 0) + tra; NHO.on(q, p, kieu === 'chia' ? 8 : 2, 'chia_vat'); }); dem(kieu === 'chia' ? 'chia_vat' : 'chia_thieu'); if (window.SU) SU.ghi('doan_chia', p, null, p.node, { bc: b.id, phan: tra }); }
    else { if (d.nc) log(`${p.ten} giữ riêng «${b.vat.ten}», không chia cho bạn.`, 'b'); kia.forEach(q => { if (q.id === 'nc') return; const x = QH.cap(q, p); x.h = cl(x.h + 30, 0, 100); x.a = Math.max(0, x.a - 25); }); dem('an_chan'); if (window.SU) SU.ghi('doan_an_chan', p, null, p.node, { bc: b.id }); if (window.TNP && TNP.tieng) TNP.tieng(p, 'an_chan', p.node); }
  };
  // ---------- N8.4: người chơi trong đoàn (xin đi cùng / được rủ); đoàn giữ chung số suất, cứu nhau, chia vật ----------
  const ngChoi = () => ({ id: 'nc', nac: S.nac, bac: 0, pv: {}, tui: {}, tag_w: {}, tinh: [] });
  const moCua = b => b && ['xuat_hien', 'mo_cua'].includes(BC.pha(b)) && !b.dong && !b.ra.includes('nc');
  const song = p => p && !p.chet && !p.vo;
  DOAN.doanNc = bid => D().ds.find(d => d.nc && d.bc === bid) || null;
  const thanhVien = d => d.ds.map(i => NPCS[i]).filter(song);
  // vì sao chưa đi cùng được (null = đi được)
  DOAN.can = (p, moi) => {
    const b = p && p.bc != null && BC.get(p.bc); if (!CF.bat || !song(p) || !moCua(b)) return 'khong';
    if (DOAN.doanNc(b.id)) return 'da_co'; if (S.nac < b.nac[0] || S.nac > b.nac[1]) return 'nac';
    const d = doanCua(p); if (d && thanhVien(d).length >= CF.doanMax) return 'day';
    if (!b.suat.includes('nc') && b.suat.length >= b.cho) return 'het_suat';
    if (window.TNP && TNP.muc && TNP.muc(p, { id: 'nc' }, 'gian_tham') > 0) return 'gian_tham';
    const td = thaiDo(p); return moi || td === 'tin_can' || td === 'than_thien' ? null : 'chua_than';
  };
  const LY = { gian_tham: 'Nghe nói ngươi chia chác không sòng phẳng. Thôi.', nac: 'Cảnh giới ngươi không vào được nơi đó.', day: 'Đoàn đủ người rồi.', het_suat: 'Bọn ta không còn suất dư.', chua_than: 'Ta chưa tin ngươi tới mức ấy.', da_co: 'Ngươi đã có đoàn rồi.', khong: 'Chuyện đã qua.' };
  DOAN.vao = p => {
    const moi = (S.doan_moi || {})[p.bc] === p.id, k = DOAN.can(p, moi); if (k) return `"${LY[k]}"`;
    const b = BC.get(p.bc); let d = doanCua(p); if (!d) { d = { id: D().n++, bc: b.id, ds: [p.id], t: idx() }; D().ds.push(d); p.doan = d.id; }
    d.nc = 1; if (!b.suat.includes('nc')) b.suat.push('nc'); dem('nc_vao');
    log(`Bạn nhập đoàn ${p.ten} đi «${b.ten}» (${thanhVien(d).length + 1} người), được một suất.`, 'a');
    return `"Được, cùng đi. Vào trong chiếu ứng nhau, được vật thì chia."`;
  };
  // bạn tin cậy đang giữ suất, ở trong tầm → rủ (một lần mỗi cửa)
  DOAN.ru = () => {
    const m = S.doan_moi || (S.doan_moi = {});
    for (const b of BC.ds()) {
      if (!moCua(b) || m[b.id] != null || DOAN.doanNc(b.id) || b.suat.includes('nc') || hopK(S.node, b.node) > CF.hop) continue;
      const p = NPCS.find(q => song(q) && q.bc === b.id && thaiDo(q) === 'tin_can' && !DOAN.can(q, true)); if (!p) continue;
      m[b.id] = p.id; dem('ru_nc'); const t = `${p.ten} nhắn bạn: «${b.ten}» sắp mở, đoàn còn chỗ, tới nơi thì đi cùng.`; log(t, 'a'); if (typeof themTin === 'function') themTin({ t, nguon: 'người quen', tin: 1 });
    }
  };
  // chia vật khi người chơi giữ: trả bằng bạc; không trả (hoặc đã rời bí cảnh tới tháng sau) = ăn chặn
  DOAN.phan = b => { const d = DOAN.doanNc(b.id); if (!d || b.vatChu !== 'nc' || d.chiaNc) return null; const kia = thanhVien(d); if (!kia.length) return null;
    const gia = window.GV ? GV.giaBau({ ten: b.vat.ten, kn: b.vat.kn }, ngChoi()) : CF.giaVat * 50; return { d, kia, phan: Math.floor(gia / (kia.length + 1)) }; };
  DOAN.chiaNc = b => { const x = DOAN.phan(b); if (!x) return; const tra = Math.min(x.phan, Math.floor(S.bac / x.kia.length)); if (tra <= 0) return log('Bạn không đủ bạc để chia phần.', 'b');
    S.bac -= tra * x.kia.length; x.d.chiaNc = 1; x.kia.forEach(q => { q.bac = (q.bac || 0) + tra; q.hc = (q.hc || 0) + (tra >= x.phan ? 8 : 2); }); dem('nc_chia'); log(`Bạn chia cho mỗi người ${tra} bạc${tra < x.phan ? ' (thiếu so với phần đáng được)' : ''}.`, 'g'); };
  DOAN.nuot = b => { const x = DOAN.phan(b); if (!x || S.bc_trong === b.id) return; x.d.chiaNc = 1; x.kia.forEach(q => { q.th = (q.th || 0) + 30; q.hc = (q.hc || 0) - 25; }); dem('nc_an_chan'); if (window.TNP && TNP.tieng) TNP.tieng({ id: 'nc' }, 'an_chan', S.node); log(`Đoàn đi «${b.ten}» thấy bạn giữ riêng «${b.vat.ten}», ghi hận trong lòng.`, 'b'); };
  // có đồng đoàn ở trong: thua ở di tích có cơ hội được cứu (cùng tỉ lệ đoàn NPC bớt bị thương)
  DOAN.cuu = b => { const d = DOAN.doanNc(b.id); return !!d && thanhVien(d).some(q => b.trong.includes(q.id) && !(q.bt > 0)); };
  if (typeof DD_ACT !== 'undefined') {
    const bCua = dd => dd && dd.bc && BC.get(dd.bc), cua = dd => String(dd.id).startsWith('bc_cua_');
    const nguoiRu = b => { const id = (S.doan_moi || {})[b.id]; return id != null && NPCS[id] && !DOAN.can(NPCS[id], true) ? NPCS[id] : null; };
    DD_ACT.push(
      { k: 'bc_doan', ok: dd => { const b = bCua(dd); return !!b && cua(dd) && !!nguoiRu(b); }, label: dd => `Đi cùng đoàn ${nguoiRu(bCua(dd)).ten} (họ rủ bạn)`, tip: 'Giữ suất chung, vào trong chiếu ứng nhau, được vật thì chia', gio: 0, run: dd => { DOAN.vao(nguoiRu(bCua(dd))); } },
      { k: 'bc_chia', ok: dd => { const b = bCua(dd); return !!b && !!DOAN.phan(b); }, label: dd => { const x = DOAN.phan(bCua(dd)); return `Chia phần cho đoàn (${x.phan} bạc × ${x.kia.length})`; }, tip: 'Không chia mà rời đi thì đồng đoàn ghi hận', gio: 0, run: dd => DOAN.chiaNc(bCua(dd)) }
    );
    const th = DD_ACT.find(a => a.k === 'bc_tham');
    if (th) { const r0 = th.run; th.run = function (dd) { const b = bCua(dd), c0 = window.TT && TT.chet;
      if (!b || !c0 || !DOAN.cuu(b)) return r0.apply(this, arguments);
      TT.chet = function () { if (rnd() < CF.giamThuong) { dem('nc_duoc_cuu'); return log('Đồng đoàn kéo bạn ra khỏi chỗ chết.', 'a'); } return c0.apply(this, arguments); };
      try { return r0.apply(this, arguments); } finally { TT.chet = c0; } }; }
  }
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const p = S.npc != null && NPCS[S.npc]; if (!p || p.vo || p.bc == null) return;
    const k = DOAN.can(p, (S.doan_moi || {})[p.bc] === p.id); if (k && k !== 'chua_than' && k !== 'het_suat' && k !== 'day') return;
    document.querySelectorAll('.chon').forEach(c => { if (c.querySelector('[data-na="doan"]') || !c.querySelector('[data-na="chao"]')) return; const b = BC.get(p.bc);
      const e = document.createElement('button'); e.className = 'u-btn'; e.dataset.na = 'doan'; e.innerHTML = `▸ Xin đi cùng «${b.ten}»<small>đoàn giữ chung suất, chiếu ứng nhau, chia vật</small>`; e.onclick = () => { S.npc = p.id; S.npcMsg = DOAN.vao(p); render(); }; c.appendChild(e); });
  }).observe(document.body, { childList: true, subtree: true });

  const t0 = TH.npcThang;
  TH.npcThang = function () {
    if (CF.bat) { try { BC.ngay(); TL.ngay(); DOAN.ve();   /* TL.ngay = lan giữa NPC + phiếm / người quen / Thiên Nhĩ Các cho người chơi (khôi phục 2026-12-16, L26) */  BC.ds().forEach(DOAN.trong); DOAN.ru(); BC.ds().forEach(DOAN.nuot); D().ds = D().ds.filter(d => { const b = BC.get(d.bc); return b && BC.pha(b) !== 'het'; }); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } }
    return t0.apply(this, arguments);
  };
})();
