// Sinh đòn đơn / đòn nối cho vũ khí một tay (đao, đoản) từ kho kiếm. Chạy trong trang xem_bo: await sinhVK(w) → { DONG, muc }
// Giữ nguyên dáng đánh và chân; đầu / cuối = thế thủ của vũ khí đó; hông kéo về nếu trọng tâm lạc khỏi hai chân; đao lấy đà chậm hơn, đoản nhanh hơn.
window.sinhVK = async w => {
  const goc = await fetch('xuong2n/dong_tac.json', { cache: 'reload' }).then(r => r.json());
  const noi = ['kn_vong_dau', 'kn_thu_hong', 'kn_ha_keo', 'kn_xoay_da', 'kn_luot', 'kn_hup', 'kn_nga', 'kn_nhay'];
  // theoThe: chân theo độ rộng thế thủ riêng; ha: người hạ thấp hơn kiếm
  const LO = {
    dao: { ten: 'Đao', da: 1.15, chung: 1, don: ['bo', 'hat', 'cheo_xuong', 'cheo_len', 'quet_cao', 'quet_giua', 'quet_thap', 'xoay', 'nhay_hat', 'nhay_bo', 'bo_dat', 'luot_chem', 'lui_chem', 'gat', 'dam_giua'] },
    doan: { ten: 'Đoản', da: 1, chung: .85, theoThe: true, ha: 40, don: ['dam_cao', 'dam_giua', 'dam_thap', 'dam_cam', 'dam_khong', 'cheo_xuong', 'cheo_len', 'quet_giua', 'hat', 'thuc_chuoi', 'luot_chem', 'lui_chem', 'xoay', 'gat'] },
  };
  const DONG = {}, muc = {};
  for (const [vk, L] of Object.entries(LO)) {
    const G = w.eval(`({ ...THE, ...tuThe('thu_${vk}', 0) })`), THE = w.eval('({ ...THE })');
    muc[vk] = { don: [], noi: [] };
    for (const [nguon, id, nhom] of [...L.don.map(x => ['kd_' + x, vk + '_' + x, 'don']), ...noi.map(x => [x, vk + '_' + x, 'noi'])]) {
      const M = JSON.parse(JSON.stringify(goc.DONG[nguon])), moc0 = M.moc[0];
      const gio = t => Math.round((t <= moc0 ? t * L.da : t + moc0 * (L.da - 1)) * L.chung * 1000) / 1000;
      M.k = M.k.map(([t, p, ...con], i) => {
        let q = { ...THE, ...p };
        if (i === 0 || i === M.k.length - 1) q = { ...G, gx: q.gx || 0, vet: 0 };
        else if (L.theoThe) {                                    // dời đều cả đòn nên chân trụ không trượt; chân chạm đất đặt đúng sàn của thế thủ
          const dat = (q.gy || 0) >= -8;
          q.nx += G.nx - THE.nx; q.xx += G.xx - THE.xx;
          if (q.ny > 1136) q.ny += G.ny - THE.ny;
          if (q.xy > 1136) q.xy += G.xy - THE.xy;
          if (dat) q.dy += L.ha;
        }
        if (!((q.gy || 0) < -8 || (q.ny < 1118 && q.xy < 1118))) {              // đứng trên đất: giữ trọng tâm trên hai bàn chân
          const c = w.eval(`(p => { const S = NV.tinh(p, 0); return ap(S.G, ap(S.B.chau, KHOP.chau))[0] * .6 + ap(S.G, ap(S.B.lung, KHOP.co))[0] * .4; })`)(q);
          const x = [[q.nx, q.ny], [q.xx, q.xy]].filter(f_ => f_[1] > 1136).map(f_ => f_[0] + q.gx);
          if (x.length) { const lo = Math.min(...x) - 55, hi = Math.max(...x) + 75; if (c < lo) q.dx += lo - c; else if (c > hi) q.dx -= c - hi; }
        }
        return [gio(t), q, ...con];
      });
      for (const i of [M.k.length - 1, 1]) {                    // vào / ra thế thủ: bàn chân phải dời thì nhấc lên
        const [ta, p] = M.k[i - 1], [tb, q] = M.k[i], dich = c => Math.abs(q[c] + q.gx - p[c] - p.gx);
        const c = dich('xx') >= dich('nx') ? 'xx' : 'nx';
        if (dich(c) <= 60 || p.gy < -8 || q.gy < -8) continue;
        const g = {}; for (const k_ in q) g[k_] = typeof q[k_] === 'number' && typeof p[k_] === 'number' ? (p[k_] + q[k_]) / 2 : q[k_];
        g[c === 'xx' ? 'xy' : 'ny'] = 1100; g.vet = 0;
        M.k.splice(i, 0, [Math.round((ta + tb) * 500) / 1000, g, 'thang']);
      }
      for (const c of ['cham', 'moc']) M[c] = M[c].map(gio);
      for (const c of ['noi_vao', 'noi_da', 'noi_ra']) if (M[c] !== undefined) M[c] = gio(M[c]);
      if (M.xoayVong) M.xoayVong = [gio(M.xoayVong[0]), gio(M.xoayVong[1]), ...M.xoayVong.slice(2)];
      M.vk = vk; M.sua = true;
      DONG[id] = M; muc[vk][nhom].push({ id, ten: M.ten, loai: 'don' });
    }
  }
  for (const id in DONG) if ((goc.DONG[id] || {}).chinh_tay) delete DONG[id];   // người dùng đã sửa tay: không đè
  return { DONG, muc };
};
