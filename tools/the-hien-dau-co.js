// Đo hai hệ thống mới: (1) thể hiện thực lực (ẩn mình … uy hiếp), (2) đầu cơ thị trường dựa trên tin mô phỏng.
// Cách chạy: node the-hien-dau-co.js 80
const E = require(__dirname + '/../game/engine.js');
const W = E.W, N = +process.argv[2] || 80;
const GOOD = new Set(['anh_hung', 'thanh_qua', 'vuot_gioi', 'dep_trai', 'phu_giap']);

// kế hoạch đầu cơ: có tin thì mua trước đợt tăng, bán ở gần đỉnh. Không tin thì không chơi (hoặc 'mù' thì mua gạo và giữ).
function speculate(s, mode) {
  const m = s.main; if (!m) return;
  for (const it of W.market.items) {
    const id = it.id, k = m.known['mkt_' + id], have = (m.stock || {})[id] || 0;
    if (mode === 'mu') {   // không tin tức: mua gạo + sắt ngày 3-5, bán ngày 24
      if (s.day >= 3 && s.day <= 5 && have < 30 && m.gold > 150) E.trade(s, id, 10);
      if (s.day >= 22 && have > 0) E.trade(s, id, -have);
      continue;
    }
    if (k) {
      const p = E.mktParse(k.val);
      if (p.up) {
        if (s.day <= p.day - 2 && have < W.market.hold && m.gold > 200) E.trade(s, id, Math.min(W.market.lot * 2, Math.floor((m.gold - 150) / E.mktPrice(s, id))));
        if (s.day >= p.day - 1 && have > 0) E.trade(s, id, -have);
      } else if (have > 0) E.trade(s, id, -have);
    }
    // hết hạn: bán sạch trước khi công thành
    if (have > 0 && s.day >= s.sched.assault - 2) E.trade(s, id, -have);
  }
}
function smart(opts) {
  return (s, stats) => {
    const m = s.main, A = E.A;
    if (opts.show != null && m.show !== opts.show) E.setShow(s, opts.show);
    if (opts.spec) speculate(s, opts.spec);
    if (m.simsToday < 1 && s.day % 3 === 1 && s.day < s.sched.assault - 3) {
      const dep = E.maxDepth(s), cost = E.simCost(s), reserve = 40 + (m.rk >= 3 ? 60 : 0);
      if (m.gold >= cost + reserve) {
        const k = m.known, plan = !k.assault_day || !k.secret_deal ? 'tham_do' : 'tu_luyen';
        const rp = E.runSim(s, plan, dep, opts.simShow);
        if (!rp.err) {
          stats.sims++; const R = rp.rewards; let i = -1;
          const gi = R.findIndex(x => x.type === 'gold'); if (gi >= 0 && R[gi].amt >= cost * 0.9 && m.gold < cost * 2.5 + 60) i = gi;
          if (i < 0) i = R.findIndex(x => x.type === 'skill'); if (i < 0) i = R.findIndex(x => x.type === 'canh_gioi'); if (i < 0) i = R.findIndex(x => x.type === 'pw'); if (i < 0) i = 0;
          E.claimSimReward(s, rp, i);
        }
      }
    }
    // bán tin khi túng
    if (opts.sell && m.gold < 60) for (const key of Object.keys(W.infoPrice)) if (!A.ban_tin.ok(s, key)) return ['ban_tin', key];
    const ok = (id, a) => !A[id].ok(s, a), k = m.known;
    if (k.assault_day && !s.flags.warned) { if (s.npcs.bo_dau.aff < 10 && m.gold >= 10 && ok('ket_giao', 'bo_dau')) return ['ket_giao', 'bo_dau']; if (ok('canh_bao')) return ['canh_bao']; }
    if (k.secret_deal && k.secret_deal.val === true && !s.flags.exposed) { if (m.evidence < 3 && ok('tham_nha_mon')) return ['tham_nha_mon']; if (ok('vach_tran')) return ['vach_tran']; }
    if (E.potCount(m) < 2 && m.gold >= 60 && ok('mua_dan', 'tieu')) return ['mua_dan', 'tieu'];
    return E.PLANS.tu_luyen.pick(s) || ['luyen_cong'];
  };
}
const variants = {
  'Thật (0), không đầu cơ': smart({ show: 0 }),
  'Ẩn mình (-2)': smart({ show: -2 }),
  'Kín tiếng (-1)': smart({ show: -1 }),
  'Phô trương (+1)': smart({ show: 1 }),
  'Uy hiếp (+2)': smart({ show: 2 }),
  'Thật + bán tin khi túng': smart({ show: 0, sell: true }),
  'Thật + đầu cơ MÙ (không tin)': smart({ show: 0, spec: 'mu' }),
  'Thật + đầu cơ theo tin mô phỏng': smart({ show: 0, spec: 'tin' }),
  'Thật + đầu cơ + bán tin': smart({ show: 0, spec: 'tin', sell: true })
};
const diffs = [['hao_mon', 'DỄ'], ['dan_thuong', 'VỪA'], ['mo_coi', 'KHÓ']];
for (const [org, dn] of diffs) {
  console.log('\n===== ' + dn + ' — ' + W.origins[org].name + ' (' + N + ' ván/kiểu) =====');
  for (const [name, pol] of Object.entries(variants)) {
    let good = 0, dead = 0, rk = 0, gold = 0, wealth = 0, notice = 0, shamed = 0, chal = 0; const stats = { sims: 0 };
    for (let i = 1; i <= N; i++) {
      const s = E.newGame(org, i * 7919 + 13); let k = 0, sh = false;
      while (!s.ended && k++ < 6000) {
        if (s.pending) { if (s.pending.id === 'challenge') chal++; E.resolvePending(s, E.choose(s)); continue; }
        const p = pol(s, stats) || ['luyen_cong']; const r = E.doAction(s, p[0], p[1]); if (r.err) E.fallback(s);
        if (s.main.shamed > 0) sh = true;
      }
      const id = s.ended ? s.ended.id : 'mac_dinh'; if (GOOD.has(id)) good++; if (id === 'chet') dead++;
      rk += s.main.rk; gold += s.main.gold; wealth += E.wealthOf(s); notice += s.main.notice || 0; if (sh) shamed++;
    }
    const pc = x => String(Math.round(x / N * 100) + '%').padEnd(4);
    console.log(name.padEnd(36), '| Tốt', pc(good), 'Chết', pc(dead), '| cảnh giới', (rk / N).toFixed(1), '| bạc cuối', String(Math.round(gold / N)).padStart(5), '| bị lật tẩy', pc(shamed), '| thách đấu/ván', (chal / N).toFixed(2), '| mô phỏng/ván', (stats.sims / N).toFixed(1));
  }
}
