/* G3.0 + G3.2 — Lịch sự kiện thế giới (doc 70 §2–3) + Bí cảnh định kỳ BC-01 (70 §4.3, §11.5, §11.8; C§6.3). MỌI SỐ LÀ TẠM, gom ở BC.CF.
   Lịch (G3.0, khung chung): S.sktg = { v, lich: [sự kiện] } — dự trữ từ đầu ván theo hạt thế giới (cùng ván → cùng lịch), mỗi sự kiện đi theo pha
     dự trữ → dấu hiệu (công bố: TIN LAN theo người, he/tin_lan.js) → xuất hiện / ghi danh → diễn ra → đóng → hậu quả. Bản đầu chỉ mẫu BC-01; DH / CT / CD thêm sau.
   BC-01 (chốt): xuất hiện → 3 ngày chờ, đến theo thứ tự giữ SUẤT (số người tối đa CỨNG) → người chưa có suất KHIÊU CHIẾN người có suất (tỉ thí, không chết)
     → mở cửa N ngày, người có suất tiến vào; bên trong 3 tầng (vùng ngoài, vùng sâu, di tích; khó dần), VẬT ĐỘC NHẤT ở di tích
     → đóng cửa: ai còn bên trong bị KẸT (mất vật lấy trong bí cảnh + trọng thương; đã trọng thương thì chết) → hậu quả: người giữ vật bị truy (tin có chu/vat → tranh đoạt).
   Người chơi biết cửa chỉ khi có tin (bắt gặp / nghe chuyện / dò tin). NPC biết tin + đủ nấc + tính cách (tò mò, tham, hiếu thắng, ham võ) → hành động "den_bi_canh".
   NPC trong bí cảnh: bị thương theo tầng, có thể lấy vật độc nhất; NPC chưa chết (vòng đời 33 §3 chưa làm — ghi chú). */
(function () {
  'use strict';
  if (typeof NPCS === 'undefined' || !window.TL) return;
  const CF = { soBC: 5, ngayDau: 30, cach: 90, lech: 30, dauHieu: 30, xuatHien: 30, han: [1, 2], cho: 24, nac: [5, 14], nong: 0.25, tranTheoDuoi: 40, hop: 5, hut: 4,   // hop: đi tối đa N nút để tới; hut: bối cảnh ưu tiên hành động den_bi_canh (sự kiện lớn hút người)
   
    pVat: { npc: 0.02, nc: 0.35 }, ngayMoiTang: 1, pThuongNpc: [0.03, 0.08, 0.15], tuViBuoi: [1.5, 2.5, 3.5], gioTham: 4 };
  const BC = window.BC = { CF };
  const TEN = ['Vân Vụ Cốc', 'Huyết Nguyệt Động Thiên', 'Cổ Kiếm Trủng', 'Hàn Ngọc Uyên', 'Lôi Trạch Bí Cảnh', 'Thanh Đồng Cổ Điện', 'Vạn Độc Đầm'];
  const TANG = [{ k: 'ngoai', ten: 'Vùng ngoài', kho: 'vua' }, { k: 'sau', ten: 'Vùng sâu', kho: 'kho' }, { k: 'tich', ten: 'Di tích', kho: 'kho' }];
  const bam = s => (window.RNG && RNG.bam) ? RNG.bam(String(s)) : Math.random();
  const nut = n => (NODE[n] || {}).ten || n;
  const tg = () => S.sktg || null;
  BC.ds = () => (tg() ? tg().lich : []).filter(x => x.mau === 'BC-01');
  BC.get = id => BC.ds().find(x => x.id === id);
  const pha = b => S.ngay < b.ngayDau ? 'du_tru' : S.ngay < b.ngayXH ? 'dau_hieu' : S.ngay < b.ngayMo ? 'xuat_hien' : S.ngay < b.ngayDong ? 'mo_cua' : S.ngay < b.ngayDong + 30 ? 'hau_qua' : 'het';
  BC.pha = pha;
  // ---------- lịch (G3.0) ----------
  BC.taoLich = () => {
    const sd = window.NPC_SEED || 1, nodes = DATA.ban_do.nut.filter(n => (n.quoc_gia || 'dai_duc') === 'dai_duc' && (n.tier === 'VY' || (n.moi_truong || []).some(m => /núi|rừng|vách|đầm|tuyết/.test(m))));
    const lich = [], dung = new Set();
    for (let i = 0; i < CF.soBC; i++) {
      const mo = hanThang(CF.ngayDau + CF.dauHieu + i * CF.cach + Math.floor(bam(sd + '|bc|ngay|' + i) * CF.lech)) + 1, han = 30 * (CF.han[0] + Math.floor(bam(sd + '|bc|han|' + i) * (CF.han[1] - CF.han[0] + 1)));   // mở / đóng đúng đầu tháng, mở 1–2 tháng
      let n = null; for (let t = 0; t < 20 && (!n || dung.has(n.id)); t++) n = nodes[Math.floor(bam(sd + '|bc|nut|' + i + '|' + t) * nodes.length)]; if (!n) continue; dung.add(n.id);
      const kn = ((window.DATA_HE || {}).ky_nang || []).filter(k => k.kich_hoat !== false && k.pham === 'cuc' && (k.nac_bat_dau || 1) >= CF.nac[0] && (k.nac_bat_dau || 1) <= CF.nac[1]);
      const k = kn.length ? kn[Math.floor(bam(sd + '|bc|vat|' + i) * kn.length)] : null;
      lich.push({ id: 'BC' + (i + 1), mau: 'BC-01', ten: (() => { let t = TEN[Math.floor(bam(sd + '|bc|ten|' + i) * TEN.length) % TEN.length]; const n = lich.filter(x => x.ten.startsWith(t)).length; return n ? t + ' (lần ' + (n + 1) + ')' : t; })(), node: n.id,
        ngayDau: mo - CF.dauHieu, ngayXH: mo - CF.xuatHien, ngayMo: mo, ngayDong: mo + han, cho: CF.cho, nac: CF.nac.slice(), vat: k ? { ten: 'Bí tịch ' + k.ten, kn: k.id } : { ten: 'Ngọc tủy ngàn năm' },
        suat: [], trong: [], ra: [], vatChu: null, theoDuoi: 0, tb: {} });
    }
    lich.sort((a, b) => a.ngayMo - b.ngayMo);
    // đảm bảo không quá 3 mở cùng lúc (doc 70): đẩy lùi
    for (let i = 3; i < lich.length; i++) { const t = lich[i - 3]; if (lich[i].ngayMo < t.ngayDong) { const d = hanThang(t.ngayDong - lich[i].ngayMo + 1); ['ngayDau', 'ngayXH', 'ngayMo', 'ngayDong'].forEach(k => lich[i][k] += d); } }
    return lich;
  };
  BC.dam = () => {
    if (!S.sktg || S.sktg.v !== 1) S.sktg = { v: 1, lich: BC.taoLich(), bd: S.ngay };
    BC.ds().forEach(b => BC.datNoi(b));
    return S.sktg;
  };
  // địa điểm: cửa (ẩn — lộ khi người chơi biết tin) + 3 tầng (ẩn — lộ khi đang ở trong). Thêm cố định theo thứ tự lịch (TG.chup / tải lại giữ đúng).
  BC.ddId = (b, k) => 'bc_' + k + '_' + b.id;
  BC.datNoi = b => {
    const k = DATA.dia_diem && DATA.dia_diem[b.node]; if (!k) return; const co = id => k.dia_diem.some(d => d.id === id);
    if (!co(BC.ddId(b, 'cua'))) k.dia_diem.push({ id: BC.ddId(b, 'cua'), ten: `Cửa bí cảnh «${b.ten}»`, nhom: 'hd', chuc_nang: 'Cửa bí cảnh mở theo thiên tượng: giữ suất, khiêu chiến giành suất, tiến vào', quyen_vao: 'cong_khai', hien: 'an', gio: 1, bc: b.id });
    TANG.forEach((t, i) => { if (!co(BC.ddId(b, t.k))) k.dia_diem.push({ id: BC.ddId(b, t.k), ten: `${b.ten} · ${t.ten}`, nhom: 'hd', chuc_nang: `Bên trong bí cảnh, tầng ${i + 1}`, quyen_vao: 'cong_khai', hien: 'an', gio: 0.5 + i * 0.5, bc: b.id, tang: i }); });
  };
  const lo = (b, k, on) => { S.dd_lo = S.dd_lo || {}; const key = b.node + ':' + BC.ddId(b, k); if (on) S.dd_lo[key] = true; else delete S.dd_lo[key]; };
  BC.biet = b => { const x = S.tin_tg && S.tin_tg['bc_' + b.id]; return !!(x && x.nc != null); };
  // ---------- mỗi ngày ----------
  BC.ngay = () => {
    BC.dam();
    BC.ds().forEach(b => {
      const ph = pha(b);
      if (ph !== 'du_tru' && !(S.tin_tg && S.tin_tg['bc_' + b.id])) TL.tao({ id: 'bc_' + b.id, t: `Thiên tượng lạ trên ${nut(b.node)}: người ta đồn cửa bí cảnh «${b.ten}» sắp mở — cửa hiện ${mocThang(b.ngayXH)}, mở ${mocThang(b.ngayMo)}, đóng ${mocThang(b.ngayDong)}; ${b.cho} suất, nấc ${b.nac[0]}–${b.nac[1]}.`, node: b.node, ngay: b.ngayDau, nong: CF.nong, loai: 'bi_canh', ref: b.id });
      if (BC.biet(b) && ['xuat_hien', 'mo_cua'].includes(ph)) lo(b, 'cua', true);
      if (ph === 'mo_cua') BC.npcTrong(b);
      if (S.ngay === b.ngayDong && !b.dong) BC.dong(b);
      if (ph === 'het') { lo(b, 'cua', false); TANG.forEach(t => lo(b, t.k, false)); }
    });
  };
  // NPC có suất: ngày mở thì vào; bên trong: bị thương theo tầng, có thể lấy vật độc nhất
  BC.npcTrong = b => {
    const rr = (...k) => typeof rK === 'function' ? rK('bc', b.id, ...k) : Math.random();
    b.suat.forEach(id => { if (id === 'nc' || b.trong.includes(id) || b.ra.includes(id)) return; const p = NPCS[id]; if (p && p.node === b.node && !(p.bt > 0)) b.trong.push(id); });
    b.trong.slice().forEach(id => {
      if (id === 'nc') return; const p = NPCS[id]; if (!p) return; const tang = Math.min(2, b.tb[id] = Math.min(2, (b.tb[id] == null ? 0 : b.tb[id] + (rr(id, 't') < 0.4 ? 1 : 0))));
      const yeu = Math.max(0, b.nac[0] + tang * 3 - p.nac) * 0.03;
      if (rr(id, 'th') < CF.pThuongNpc[tang] + yeu) { p.bt = Math.max(p.bt || 0, 3 + tang * 2); b.trong = b.trong.filter(x => x !== id); b.ra.push(id); return; }
      if (window.DP) p.td = Math.min(DP.can(p.nac + 1), (p.td || 0) + CF.tuViBuoi[tang] * DP.tuBuoi(p.nac, p) * DP.hsNgo(p.ngo));
      if (tang === 2 && !b.vatChu && rr(id, 'vat') < CF.pVat.npc * (1 + Math.max(0, p.nac - b.nac[0]) * 0.1)) {
        b.vatChu = id; if (window.CHH && CHH.trai) CHH.trai(p, 'duoc_vat'); (p.bau = p.bau || []).push(Object.assign({ ten: b.vat.ten, kn: b.vat.kn || null, nguon: b.id, ngay: S.ngay }, b.vat.mau ? { mau: b.vat.mau } : null)); if (window.PBN && PBN.la(b.vat)) PBN.deo(p); else if (b.vat.kn) { p.kn = p.kn || {}; p.kn[b.vat.kn] = { tang: 1, td: 0 }; } else { p.tui = p.tui || {}; p.tui[b.vat.ten] = (p.tui[b.vat.ten] || 0) + 1; }
      }
    });
  };
  BC.dong = b => {
    b.dong = true;
    b.trong.forEach(id => { if (id === 'nc') return; const p = NPCS[id]; if (p) { if (window.VD ? !VD.ketBiCanh(p) : (p.bt = Math.max(p.bt || 0, 7), true)) b.ra.push(id); } });   // NPC kẹt: đang bị thương thì chết (he/vong_doi.js), không thì trọng thương
    const coNC = b.trong.includes('nc'); b.trong = [];
    if (coNC && S.bc_trong === b.id) BC.ket(b);
    if (b.vatChu != null && b.vatChu !== 'nc') { const p = NPCS[b.vatChu]; if (p) TL.tao({ id: 'bcv_' + b.id, t: `${p.ten} (${p.cv}) mang «${b.vat.ten}» ra khỏi bí cảnh «${b.ten}».`, node: b.node, nong: CF.nong, loai: 'doat', chu: p.id, vat: [b.vat.ten], biet: [p.id].concat(b.ra.filter(x => x !== 'nc')) }); }
    if (b.vatChu === 'nc') TL.tao({ id: 'bcv_' + b.id, t: `Có ${(S.vai || 'kẻ lạ').toLowerCase()} lạ mặt mang «${b.vat.ten}» ra khỏi bí cảnh «${b.ten}».`, node: b.node, nong: CF.nong, loai: 'doat', chu: 'nc', vat: [b.vat.ten], biet: b.ra.filter(x => x !== 'nc') });
  };
  // người chơi kẹt khi đóng cửa: mất vật lấy trong bí cảnh + trọng thương; đã trọng thương trở lên thì chết (bí cảnh có thể chết — chốt 2026-11-21)
  BC.ket = b => {
    S.bc_trong = null; TANG.forEach(t => lo(b, t.k, false)); S.dd = 'hub';
    const mat = (S.bau || []).filter(x => x.nguon === b.id);
    mat.forEach(x => { if (x.kn) { if (S.kn_hoc) delete S.kn_hoc[x.kn]; if (S.kn) delete S.kn[x.kn]; } else themVat(x.ten, -(x.so || 1)); });
    S.bau = (S.bau || []).filter(x => x.nguon !== b.id); if (b.vatChu === 'nc') b.vatChu = null;
    log(`Cửa bí cảnh «${b.ten}» khép lại khi bạn còn bên trong!${mat.length ? ' Mất: ' + mat.map(x => x.ten).join(', ') + '.' : ''}`, 'b');
    if (window.TT) { if (TT.bac() >= 1 && TT.chet) TT.chet(); else TT.nang('kẹt trong bí cảnh', 1); }
  };
  // ---------- NPC: đến bí cảnh (biết tin, đủ nấc, ở gần) ----------
  const hop = (a, b) => { if (a === b) return 0; const seen = { [a]: 0 }, q = [a]; while (q.length) { const u = q.shift(); if (seen[u] >= CF.hop) continue; for (const v in (ADJ[u] || {})) if (seen[v] == null) { seen[v] = seen[u] + 1; if (v === b) return seen[v]; q.push(v); } } return Infinity; };
  BC.muc = p => {
    if (p.vo || p.bt > 0) return null;
    for (const b of BC.ds()) {
      const ph = pha(b); if (!['dau_hieu', 'xuat_hien'].includes(ph) || b.suat.includes(p.id) || p.nac < b.nac[0] || p.nac > b.nac[1] || b.theoDuoi >= CF.tranTheoDuoi) continue;
      if (!TL.biet('bc_' + b.id, p.id)) continue; if (hop(p.node, b.node) > CF.hop) continue; return b;
    }
    return null;
  };
  const sucNpc = (p, r) => (window.NV ? NV.boi(p.nac) : p.nac) * (window.TUH && TUH.heNpc ? TUH.heNpc(p) : 1) * (1 + Object.values(p.pv || {}).reduce((s, v) => s + v, 0)) * (window.TRAN ? TRAN.hsNpc(p) : 1) * (0.6 + 0.8 * r());
  if (window.NHQ) {
    const ds0 = NHQ.dsThem; NHQ.dsThem = p => { const o = ds0(p); const b = BC.muc(p); if (b && coSuat(b) && b.suat.length >= b.cho) o.push('den_bi_canh'); return o; };   /* NPC giữ suất / vào đoàn: doan.js theo tháng */
    if (window.CHON) { const b0 = CHON.boiNpc; CHON.boiNpc = p => { const o = b0(p); const bb = !(p.bt > 0) && BC.muc(p); if (bb && coSuat(bb) && bb.suat.length >= bb.cho) o.den_bi_canh = CF.hut; return o; }; }
    const ap0 = NHQ.ap;
    NHQ.ap = function (p, a, r) {
      const res = ap0.apply(this, arguments); if (a !== 'den_bi_canh') return res; const b = BC.muc(p); if (!b) return res; const rr = r || Math.random;
      if (window.CC && CC.npcDi && !CC.npcDi(p, b.node)) return res;
      p.node = b.node; if (!p.bc) { p.bc = b.id; b.theoDuoi++; }
      if (pha(b) !== 'xuat_hien') return res;   // tới nơi, chờ cửa hiện
      if (b.suat.length < b.cho) { b.suat.push(p.id); return res; }
      // hết suất: khiêu chiến người có suất yếu nhất (tỉ thí, không chết) — kể cả người chơi (BC.khieuNC)
      const ds = b.suat.filter(x => x !== 'nc').map(x => NPCS[x]).filter(Boolean).sort((x, y) => x.nac - y.nac); const d = ds[0];
      if (coSuat(b) && (!d || S.nac <= d.nac) && p.nac >= S.nac - 1 && !(p.ay_d != null && S.ngay - p.ay_d < 2)) { BC.khieuNC(p, b); return res; }
      if (!d) return res;
      if (window.ATG ? rr() < ATG.p(p, d) : sucNpc(p, rr) > sucNpc(d, rr)) { b.suat[b.suat.indexOf(d.id)] = p.id; d.bt = Math.max(d.bt || 0, 2); } else p.bt = Math.max(p.bt || 0, 2);
      return res;
    };
  }
  // ---------- người chơi ----------
  const bCua = d => d && d.bc && BC.get(d.bc);
  const coSuat = b => b.suat.includes('nc');
  if (typeof DD_ACT !== 'undefined') {
    DD_ACT.push(
      { k: 'bc_xem', ok: d => !!bCua(d) && d.id.startsWith('bc_cua_'), label: d => { const b = bCua(d); return `Xem cửa bí cảnh (${b.suat.length}/${b.cho} suất · mở ${mocThang(b.ngayMo)}, đóng ${mocThang(b.ngayDong)})`; }, tip: 'Xem tình hình suất và người chờ', gio: 0,
        run: d => { const b = bCua(d); const ten = b.suat.slice(0, 12).map(x => x === 'nc' ? 'bạn' : NPCS[x] ? `${NPCS[x].ten} (nấc ${NPCS[x].nac})` : '').filter(Boolean); log(`«${b.ten}»: ${b.suat.length}/${b.cho} suất${coSuat(b) ? ' (bạn có suất)' : ''}. Người giữ suất: ${ten.join(', ') || 'chưa ai'}${b.suat.length > 12 ? '…' : ''}. Pha: ${({ dau_hieu: 'dấu hiệu', xuat_hien: 'cửa đã hiện, đang giữ suất', mo_cua: 'đang mở', hau_qua: 'đã đóng', het: 'đã đóng' })[pha(b)] || pha(b)}.`, 'm'); } },
      { k: 'bc_suat', ok: d => { const b = bCua(d); return !!b && d.id.startsWith('bc_cua_') && ['xuat_hien', 'mo_cua'].includes(pha(b)) && !coSuat(b) && b.suat.length < b.cho; }, label: 'Giữ một suất vào bí cảnh', tip: 'Đến trước được suất trước; cần đủ nấc', gio: 0.5,
        run: d => { const b = bCua(d); if (S.nac < b.nac[0] || S.nac > b.nac[1]) return log(`Bí cảnh chỉ cho nấc ${b.nac[0]}–${b.nac[1]}.`, 'b'); if (b.suat.length >= b.cho || coSuat(b)) return log('Hết suất — phải khiêu chiến giành suất.', 'b'); b.suat.push('nc'); log(`Bạn giữ được suất thứ ${b.suat.length}/${b.cho} vào «${b.ten}».`, 'a'); } },
      { k: 'bc_khieu', ok: d => { const b = bCua(d); return !!b && d.id.startsWith('bc_cua_') && ['xuat_hien', 'mo_cua'].includes(pha(b)) && !coSuat(b) && b.suat.length >= b.cho; }, label: 'Khiêu chiến giành suất (tỉ thí)', tip: 'Hết suất: thách người giữ suất yếu nhất; tỉ thí không chết', gio: 1,
        run: d => { const b = bCua(d); if (S.nac < b.nac[0] || S.nac > b.nac[1]) return log(`Bí cảnh chỉ cho nấc ${b.nac[0]}–${b.nac[1]}.`, 'b'); const ds = b.suat.filter(x => x !== 'nc').map(x => NPCS[x]).filter(Boolean).sort((x, y) => x.nac - y.nac), p = ds[0]; if (!p) return;
          const kq = battle('vua', p.ten, p.nac, { theLuc: p.k, npc: p.id }); if (kq && kq.win) { b.suat[b.suat.indexOf(p.id)] = 'nc'; p.bt = Math.max(p.bt || 0, 2); log(`Bạn thắng ${p.ten} trong tỉ thí, giành được suất vào «${b.ten}».`, 'a'); } else log(`Bạn thua ${p.ten}, không giành được suất.`, 'b'); } },
      { k: 'bc_vao', ok: d => { const b = bCua(d); return !!b && d.id.startsWith('bc_cua_') && pha(b) === 'mo_cua' && coSuat(b) && !b.trong.includes('nc'); }, label: 'Tiến vào bí cảnh', tip: 'Ra trước khi cửa đóng, kẹt lại thì mất vật và có thể chết', gio: 1,
        run: d => { const b = bCua(d); if (b.ra.includes('nc')) return log('Bạn đã ra khỏi bí cảnh này, cửa không cho vào lần nữa.', 'b'); b.trong.push('nc'); S.bc_trong = b.id; TANG.forEach(t => lo(b, t.k, true)); S.dd = BC.ddId(b, 'ngoai'); log(`Bạn bước qua cửa «${b.ten}». Cửa sẽ đóng ${mocThang(b.ngayDong)}.`, 'a'); } },
      { k: 'bc_tham', ok: d => !!bCua(d) && d.tang != null && S.bc_trong === d.bc, label: d => `Thám hiểm ${TANG[d.tang].ten.toLowerCase()} (${CF.gioTham} giờ)`, tip: 'Đánh thú / cơ quan; tầng sâu càng khó càng quý; di tích giữ vật độc nhất', gio: CF.gioTham,
        run: d => {
          const b = bCua(d), t = TANG[d.tang], lv = Math.max(1, Math.min(18, b.nac[0] + d.tang * 3)); const kq = battle(t.kho, d.tang === 2 ? 'thủ vệ di tích' : 'hung thú bí cảnh', lv, { loai: 'yeu_thu' });
          if (!kq || !kq.win) { if (d.tang === 2 && window.TT && TT.bac() >= 2 && TT.chet) TT.chet(); return; }
          if (window.DP) DP.cong(CF.tuViBuoi[d.tang]);
          if (d.tang === 0) ddLoot('yeu_thu', 'Thu được trong bí cảnh');
          if (d.tang === 1) { ddLoot('tai_dia_bao', 'Thu được trong bí cảnh'); if (window.NV && rnd() < 0.3) { const k = Object.keys(S.tc || {})[Math.floor(rnd() * Object.keys(S.tc || {}).length)]; if (k) NV.themTc(k, 1); } }
          if (d.tang === 2 && b.vatChu == null && rnd() < CF.pVat.nc) {
            b.vatChu = 'nc'; (S.bau = S.bau || []).push({ ten: b.vat.ten, kn: b.vat.kn || null, nguon: b.id, ngay: S.ngay });
            if (b.vat.kn) KN.hoc(b.vat.kn, `bí cảnh «${b.ten}»`, true); else themVat(b.vat.ten, 1);
            log(`Trong di tích, bạn tìm được ${b.vat.ten} — vật độc nhất của «${b.ten}»!`, 'a');
          } else if (d.tang === 2 && b.vatChu != null && b.vatChu !== 'nc') log('Di tích đã bị người khác vét trước.', 'm');
        } },
      { k: 'bc_ra', ok: d => !!bCua(d) && d.tang != null && S.bc_trong === d.bc, label: 'Rút ra khỏi bí cảnh', tip: 'Ra rồi không vào lại được', gio: 1,
        run: d => { const b = bCua(d); b.trong = b.trong.filter(x => x !== 'nc'); b.ra.push('nc'); S.bc_trong = null; TANG.forEach(t => lo(b, t.k, false)); S.dd = BC.ddId(b, 'cua'); log(`Bạn rút ra khỏi «${b.ten}».`, 'm'); } }
    );
  }
  // ---------- G3.3: bí cảnh trong bản sao mô phỏng ----------
  // Nhân vật bản sao đi theo luật như người chơi; lựa chọn quan trọng (đi hay không, vào hay không, đi sâu / rút ra, cửa sắp đóng) DỪNG hỏi người chơi
  // (doc 70 §1.3, 55 §3) qua cơ chế G3.1 (d.ap). Việc không cần quyết thì tự làm: đi đường, giữ suất / khiêu chiến suất, chờ cửa, thám hiểm tầng.
  const ddCua = b => (DATA.dia_diem[b.node].dia_diem || []).find(d => d.id === BC.ddId(b, 'cua'));
  const ddTang = (b, i) => (DATA.dia_diem[b.node].dia_diem || []).find(d => d.id === BC.ddId(b, TANG[i].k));
  const chay = (k, d) => { const a = DD_ACT.find(x => x.k === k); if (a && a.ok(d)) { a.run(d); if (a.gio) ddTroiGio(a.gio); return true; } return false; };
  const buocToi = (tu, den) => { if (tu === den) return null; const truoc = { [tu]: null }, q = [tu]; while (q.length) { const u = q.shift(); if (u === den) break; for (const v in (ADJ[u] || {})) if (!(v in truoc)) { truoc[v] = u; q.push(v); } } if (!(den in truoc)) return null; let v = den; while (truoc[v] !== tu) v = truoc[v]; return v; };
  BC.mpBuoc = viec => {
    if (!(window.TG && TG.ngam) || S.chet || S.dang || S.ay) return null;
    const m = S.bc_mp;
    if (S.bc_trong) {
      const b = BC.get(S.bc_trong); if (!b || !m) return null;
      if (window.TT && TT.bac() >= 1 && m.hoiTT !== TT.bac()) return { loai: 'bi_canh', ly: `bị trọng thương trong bí cảnh «${b.ten}»`, mo: `Bạn trọng thương ở ${TANG[m.tang].ten.toLowerCase()} «${b.ten}». Thua thêm ở di tích khi đã trọng thương thì có thể chết.`, ops: ['Rút ra', 'Liều đi tiếp'], mac: 0,
        ap: i => { m.hoiTT = TT.bac(); if (i === 0) { chay('bc_ra', ddTang(b, m.tang)); S.bc_mp = null; } } };
      if (S.ngay >= b.ngayDong - 30 && !m.hoiDong) return { loai: 'bi_canh', ly: `cửa bí cảnh «${b.ten}» sắp đóng`, mo: `Cửa «${b.ten}» sắp khép (${mocThang(b.ngayDong)}). Còn ở trong thì kẹt: mất vật lấy được, có thể chết.`, ops: ['Rút ra', 'Liều ở lại thêm'], mac: 0,
        ap: i => { m.hoiDong = true; if (i === 0) { chay('bc_ra', ddTang(b, m.tang)); S.bc_mp = null; } } };
      if (m.ngayTang >= CF.ngayMoiTang && m.hoi !== S.ngay) return { loai: 'bi_canh', ly: `đang ở ${TANG[m.tang].ten.toLowerCase()} bí cảnh «${b.ten}»`, mo: `Đã thăm dò ${m.ngayTang} lượt ở ${TANG[m.tang].ten.toLowerCase()} «${b.ten}» (cửa đóng ${mocThang(b.ngayDong)}).`,
        ops: m.tang < 2 ? [`Đi sâu hơn (${TANG[m.tang + 1].ten.toLowerCase()})`, 'Ở lại tầng này', 'Rút ra'] : ['Ở lại di tích', 'Rút ra'], mac: m.tang < 2 ? 0 : (b.vatChu != null ? 1 : 0),
        ap: i => { m.hoi = S.ngay; const ra = m.tang < 2 ? i === 2 : i === 1; if (ra) { chay('bc_ra', ddTang(b, m.tang)); S.bc_mp = null; return; } if (m.tang < 2 && i === 0) { m.tang++; m.ngayTang = 0; S.dd = BC.ddId(b, TANG[m.tang].k); } else m.ngayTang = 0; } };
      if (S.gio + CF.gioTham > 22) { TH.thangQua(); m.ngayTang++; return 'tiep'; }
      const d = ddTang(b, m.tang); S.dd = d.id; DD_ACT.find(x => x.k === 'bc_tham').run(d); ddTroiGio(CF.gioTham); return 'tiep';
    }
    if (m && m.b) {
      const b = BC.get(m.b), ph = b && pha(b); if (!b || !['dau_hieu', 'xuat_hien', 'mo_cua'].includes(ph) || b.ra.includes('nc')) { S.bc_mp = null; return null; }
      if (S.node !== b.node) { const v = buocToi(S.node, b.node); if (!v) { S.bc_mp = null; return null; } di(v); return 'tiep'; }
      const cua = ddCua(b); S.dd = cua.id;
      if (ph === 'dau_hieu') { TH.thangQua(); return 'tiep'; }   // tới nơi, chờ cửa hiện
      if (!coSuat(b)) { if (b.suat.length < b.cho) chay('bc_suat', cua); else if (!m.khieu || m.khieu < S.ngay) { m.khieu = S.ngay; chay('bc_khieu', cua); } else TH.thangQua(); if (!coSuat(b) && ph === 'mo_cua' && S.ngay >= b.ngayMo + 2) S.bc_mp = null; return 'tiep'; }
      if (ph === 'xuat_hien') { TH.thangQua(); return 'tiep'; }   // có suất, chờ ngày mở
      if (!m.hoiVao) return { loai: 'bi_canh', ly: `cửa bí cảnh «${b.ten}» đã mở`, mo: `Bạn giữ một suất. Cửa «${b.ten}» mở tới ${mocThang(b.ngayDong)}, ${b.suat.length} người có suất. Bí cảnh có thể chết.`, ops: ['Tiến vào', 'Không vào'], mac: 0,
        ap: i => { m.hoiVao = true; if (i === 0) { chay('bc_vao', cua); m.tang = 0; m.ngayTang = 0; } else S.bc_mp = null; } };
      return null;
    }
    for (const b of BC.ds()) {
      const ph = pha(b); if (!['dau_hieu', 'xuat_hien'].includes(ph) || !BC.biet(b) || S.nac < b.nac[0] || S.nac > b.nac[1] || (S.bc_mpDa && S.bc_mpDa[b.id])) continue;
      return { loai: 'bi_canh', ly: `nghe tin bí cảnh «${b.ten}»`, mo: `Bí cảnh «${b.ten}» ở ${nut(b.node)}: cửa hiện ${mocThang(b.ngayXH)}, mở ${mocThang(b.ngayMo)}, đóng ${mocThang(b.ngayDong)}; ${b.cho} suất (đang có ${b.suat.length}).`, ops: ['Đi giành suất', 'Bỏ qua'], mac: 0,
        ap: i => { (S.bc_mpDa = S.bc_mpDa || {})[b.id] = 1; if (i === 0) S.bc_mp = { b: b.id, tang: 0, ngayTang: 0 }; } };
    }
    return null;
  };
  // ---------- NPC khiêu chiến suất của người chơi ----------
  // NPC hết suất, người chơi là người giữ suất yếu nhất (theo nấc) → người chơi có mặt ở nút: NPC tìm tới (hộp thoại: nhận tỉ thí / nhường suất);
  // vắng mặt: mất suất (tin vào Sổ thiên cơ). Tỉ thí không chết.
  BC.khieuNC = (p, b) => {
    if (S.node !== b.node || S.bc_trong) { b.suat[b.suat.indexOf('nc')] = p.id; if (typeof themTin === 'function') themTin({ t: `Suất vào bí cảnh «${b.ten}» của bạn bị ${p.ten} (${p.cv}) giành mất vì bạn không có mặt ở cửa.`, nguon: 'chung_kien', ro: true, node: b.node, khoa: 'bcs_' + b.id }); return; }
    if (window.HEN) HEN.nhuong();   // người của sự kiện đi trước
    if (S.ay || S.dang || (S.giam_den || 0) > S.ngay) return;
    p.ay_d = S.ngay; S.ay_last = S.ngay;
    S.ay = { npc: p.id, loai: 'bc_suat', ngay: S.ngay, bc: b.id, opts: [{ id: 'nhan', nhan: 'Nhận tỉ thí', sub: 'thắng giữ suất, thua mất suất' }, { id: 'nhuong', nhan: 'Nhường suất' }], txt: `${p.ten} (${p.cv}) chặn bạn trước cửa «${b.ten}»: "Hết suất rồi. Đấu một trận, ai thắng người ấy vào."` };
    S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${S.ay.txt}</b>`; log(`${p.ten} khiêu chiến giành suất bí cảnh của bạn.`, 'b');
  };
  if (window.AY && AY.giai) {
    const g0 = AY.giai;
    AY.giai = function (k) {
      const a = S.ay; if (!a || a.loai !== 'bc_suat') return g0.apply(this, arguments);
      const p = NPCS[a.npc], b = BC.get(a.bc); S.ay = null; let m;
      if (!b || !coSuat(b)) m = 'Chuyện suất đã xong.';
      else if (k === 'nhan') { const kq = battle('vua', p.ten, p.nac, { theLuc: p.k, npc: p.id }); if (kq && kq.win) { p.bt = Math.max(p.bt || 0, 2); m = `Bạn thắng ${p.ten}, giữ được suất vào «${b.ten}».`; } else { b.suat[b.suat.indexOf('nc')] = p.id; m = `Bạn thua ${p.ten}, mất suất vào «${b.ten}».`; } }
      else { b.suat[b.suat.indexOf('nc')] = p.id; p.hc = (p.hc || 0) + 2; m = `Bạn nhường suất vào «${b.ten}» cho ${p.ten}.`; }
      log(m, 'b'); S.npc = p.id; S.npcMsg = m; render();
    };
  }
  // đang ở trong bí cảnh thì không đi xa được
  if (typeof di === 'function') { const cu = window.di; window.di = function () { if (S.bc_trong) { log('Bạn đang ở trong bí cảnh: phải rút ra trước.', 'b'); return; } return cu.apply(this, arguments); }; }
  // ---------- móc ngày ----------
  if (typeof npcSim === 'function') { const cu = window.npcSim; window.npcSim = function () { try { BC.ngay(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); } return cu.apply(this, arguments); }; }
  BC.dangKy = () => { try { if (S && S.ngay != null) BC.dam(); } catch (e) { } };
  document.addEventListener('DOMContentLoaded', BC.dangKy);
  document.addEventListener('DOMContentLoaded', () => { if (window.LUU && LUU.load) { const l0 = LUU.load; LUU.load = function () { const r = l0.apply(this, arguments); try { if (S.sktg) BC.ds().forEach(b => BC.datNoi(b)); } catch (e) { } return r; }; } });   // tải save (luu.js nạp sau): dựng lại địa điểm bí cảnh
})();
