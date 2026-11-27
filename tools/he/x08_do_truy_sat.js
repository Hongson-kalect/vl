// Harness đo truy sát / tăng tiến trong demo (bản sao ngầm). Cách dùng: vào ván (#st_go), dán NGUYÊN file vào console / javascript_tool, rồi CHAY(ten, o). Mỗi lệnh ≤ 3 hạt (~15 s). Kết quả cộng dồn sessionStorage KQ.
// Harness đo truy sát / tăng tiến. Dán nguyên file vào javascript_tool SAU KHI đã vào ván (#st_go). Định nghĩa window.CHAY(ten, o).
// o: { the: mức thể hiện 1 phát lực / 2 uy áp, lam: mỗi ngày làm việc 1 buổi, so: số hạt, s0: hạt bắt đầu, ngay: số ngày, mp: hấp thụ +1 nấc mỗi N ngày, thu: thu liễm, cp: số công pháp học thêm để luyện xen kẽ }
window.DO_TS = function (o) {
  const c0 = TG.chup(), seed0 = window.NPC_SEED; const out = [];
  const winP = (lv, kho) => { const c = TG.chup(); let w = 0; for (let i = 0; i < 4; i++) { R.v = 1000 + i * 77; if (battle(kho, 'thử', lv).win) w++; TG.khoiPhuc(c); } return w / 4; };
  const chonKhon = () => { const a = S.ay, w = S.ts.w.find(x => x.id === a.w), ids = a.opts.map(x => x.id), p = NPCS[w.sp];
    if (ids.includes('tranh') && w.tier < 2) return 'tranh';
    const K = Math.pow(1.55, dai(S.nac) - 1), L = w.loai;
    if (L === 'do_xet') return CY.tr(p, 'tinh_mat', 'da_nghi') >= 0.45 || S.bac > 300 * K ? 'cho_xem' : 'lua';
    if (L === 'bao_ke') return S.bac >= 100 * K ? 'nop_phi' : 'thuong_luong';
    if (L === 'uy_hiep') return winP(p.nac || 1, 'vua') >= 0.6 ? 'danh' : 'nhun';
    if (L === 'vu_oan') return ids.includes('bao_quan') ? 'bao_quan' : S.bac >= 60 * K ? 'nop_phat' : 'bien_ho';
    if (L === 'doc') return S.bac >= 25 * K ? 'giai_doc' : 'chiu';
    const wp = w.loai === 'chan_duong' ? winP(p.nac || 1, 'vua') : w.loai === 'cuop' ? winP(w.lv, 'vua') : winP(Math.min(w.lv + (w.tier >= 2 ? 1 : 0), S.nac + 2), 'kho');
    if (wp >= 0.6) return 'danh'; if (ids.includes('bao_quan')) return 'bao_quan';
    if (ids.includes('hoa_giai') && S.bac >= 2 * Math.round(TS.CF.hoa * (1 + w.tier) * Math.pow(1.55, dai(S.nac) - 1))) return 'hoa_giai';
    if (w.loai === 'chan_duong') return 'danh'; return wp >= 0.35 ? 'danh' : 'chay'; };
  try {
  for (let s = 0; s < o.so; s++) {
    TG.khoiPhuc(c0); window.NPC_SEED = seed0 + 7919 * ((o.s0 || 0) + s + 1); TG.batNgam();
    { const vill = DATA.ban_do.nut.filter(n => n.tier === 'T4' && DATA.dia_diem[n.id] && ADJ[n.id] && Object.keys(ADJ[n.id]).length); const v = vill[(((o.s0 || 0) + s) * 37 + 11) % vill.length]; S.node = v.id; S.nha = v.id; S.dd = 'hub'; }
    // ↑ làng cố định theo hạt (start.js chọn làng ngẫu nhiên → các lần đo không so được)
    S.the_hien = 0; if (o.thu) CY.thuLiem(true); if (o.the) CY.datTheHien(o.the);
    const tp = DATA_HE.ky_nang.find(k => k.loai === 'tam_phap' && (k.nac_bat_dau || 1) <= 3); if (tp && !S.kn[tp.id]) KN.hoc(tp.id, 'thử', true);
    const cps = []; if (o.cp) { DATA_HE.ky_nang.filter(k => k.loai !== 'tam_phap' && (k.nac_bat_dau || 1) <= S.nac && k.so_tang > 1 && !S.kn[k.id]).slice(0, o.cp).forEach(k => { KN.hoc(k.id, 'thử', true); if (S.kn[k.id]) cps.push(k.id); }); }
    const tang0 = cps.reduce((a, id) => a + (S.kn[id] ? S.kn[id].tang : 0), 0);
    const d0 = S.ngay, nac0 = S.nac; let kieu = {}, dot = 0, chuoi = 0, chetTS = false, chetKhac = false, ngayChet = null, attMax = 0, nongMax = 0, buoi = 0, lo = 0;
    const hap = DD_ACT.find(x => x.k === 'hap8'), luyen = DD_ACT.find(x => x.k === 'luyen'), nha = { id: 'noi_tu_luyen', ten: 'Nhà', nhom: 'tu' };
    const lo0 = CY.lo; CY.lo = function () { const k = lo0.apply(this, arguments); if (k) lo++; return k; };
    let buoc = 0;
    while (S.ngay < d0 + o.ngay && !S.chet && buoc++ < 20000) {
      if (S.dang) { S.dang = null; continue; }
      if (S.ay) { const a = S.ay; if (a.loai === 'ts') { const w = S.ts.w.find(x => x.id === a.w); dot++; if (!w.tier) chuoi++; kieu[w.loai] = (kieu[w.loai] || 0) + 1; AY.giai(chonKhon()); if (S.chet) { chetTS = true; ngayChet = S.ngay; } } else { AY.giai((a.opts.find(x => x.id === 'chay' || x.id === 'tu_choi' || x.id === 'nhuong') || a.opts[0]).id); } continue; }
      if (o.mp && (S.ngay - d0) % o.mp === 0 && S.ngay - d0 > 0 && S._mpd !== S.ngay && !(S.hap && S.hap.muc)) { S._mpd = S.ngay; HT.nhan({ id: 'cg', den: S.nac + 1 }, { id: 'x', truoc: { nac: S.nac, td: 0 } }); }
      if (S.gio > 16) { ddTroiGio(24 - S.gio); attMax = Math.max(attMax, ...NPCS.map(p => p.att || 0)); nongMax = Math.max(nongMax, CY.nong()); continue; }
      if (S.hap && S.hap.muc) { hap.run(nha); ddTroiGio(8); continue; }
      if (o.lam && S._lamd !== S.ngay) { S._lamd = S.ngay; S.bac += Math.round(DATA.gia_base[dai(CY.loNac())] * 0.04 * CY.luong()); ddTroiGio(3); continue; }   // o.lam: mỗi ngày làm việc 1 buổi (công như hành động 'viec' demo.js, theo cảnh giới thể hiện)
      const od = DP.dam(); if (od.td >= DP.can(S.nac + 1) && !DP.chan().length) DP.thu([]);
      const cpCon = cps.filter(id => S.kn[id] && S.kn[id].tang < (DATA_HE.ky_nang.find(k => k.id === id) || {}).so_tang);
      if (cpCon.length && (buoi++ % 2 === 1)) { const id = cpCon.sort((a, b) => S.kn[a].tang - S.kn[b].tang)[0], k = DATA_HE.ky_nang.find(x => x.id === id); KN.tu(id, 3, (k.hinh_thuc_tu_luyen || [])[0], 'noi_tu_luyen'); ddTroiGio(3); }
      else { luyen.run(nha); ddTroiGio(3); }
    }
    CY.lo = lo0;
    if (S.chet && !chetTS) { chetKhac = true; ngayChet = S.ngay; }
    const tang1 = cps.reduce((a, id) => a + (S.kn[id] ? S.kn[id].tang : 0), 0);
    out.push({ kieu: JSON.stringify(kieu), bac: S.bac, nac: nac0 + '→' + S.nac, lo: S.lo, tangCP: tang0 + '→' + tang1, dot, chuoi, chetTS, chetKhac, ngayChet: ngayChet != null ? ngayChet - d0 : null, attMax: Math.round(attMax), nongMax: Math.round(nongMax), lo_lan: lo, thuong: (S.thuong || []).length });
    TG.tatNgam();
  } } finally { if (TG.ngam) TG.tatNgam(); TG.khoiPhuc(c0); window.NPC_SEED = seed0; }
  return out;
};
window.KQ = JSON.parse(sessionStorage.getItem('KQ') || '{}');
window.CHAY = (ten, o) => { const r = DO_TS(o); (KQ[ten] = KQ[ten] || []).push(...r); sessionStorage.setItem('KQ', JSON.stringify(KQ)); return r; };
'harness ok';
