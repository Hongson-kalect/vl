// BOT KIỂM THỬ — Bước 5 (ending theo từng luồng) và Bước 7 (nhặt sạn)
// Chạy: node bot.js [số ván mỗi ô]
const E = require('./engine.js');
const W = E.W;
const N = parseInt(process.argv[2] || '150', 10);

function play(origin, plan, seed, useSim) {
  const s = E.newGame(origin, seed); let guard = 0;
  while (!s.ended && guard++ < 700) {
    if (s.pending) { E.resolvePending(s, E.choose(s)); continue; }
    const m = s.main;
    if (useSim && s.day % 6 === 1 && m.simsToday < 1) {
      const depth = E.maxDepth(s);
      if (depth >= 10 && m.gold >= E.simCost(s) + 8) { const rp = E.runSim(s, 'tham_do', depth); if (!rp.err) { let i = rp.rewards.findIndex(x => x.type === 'skill'); if (i < 0) i = rp.rewards.findIndex(x => x.type === 'pw'); E.claimSimReward(s, rp, i); } }
    }
    const pick = E.PLANS[plan].pick(s) || ['luyen_cong'];
    const r = E.doAction(s, pick[0], pick[1]);
    if (r.err) E.doAction(s, 'luyen_cong');
  }
  return s;
}

const origins = Object.keys(W.origins);
const plans = Object.keys(E.PLANS);
const endIds = Object.keys(W.endings).filter(x => x !== 'mac_dinh');
const pad = (x, n) => String(x).padEnd(n);

// 1) Dòng mặc định không có main
{
  const cnt = {}; let dealN = 0;
  for (let i = 1; i <= 500; i++) {
    const s = E.newGame(null, i * 7919); let g = 0;
    while (!s.ended && g++ < 300) E.endDay(s);
    cnt[s.cityResult || 'none'] = (cnt[s.cityResult || 'none'] || 0) + 1; if (s.bandit.deal) dealN++;
  }
  console.log('== DÒNG MẶC ĐỊNH (không có main), 500 seed ==');
  for (const k in cnt) console.log(`  ${pad(k, 12)} ${(cnt[k] / 5).toFixed(0)}%`);
  console.log(`  thỏa thuận ngầm huyện lệnh–sơn trại: ${(dealN / 5).toFixed(0)}%\n`);
}

// 2) Ma trận xuất thân x kế hoạch
const reach = {}; endIds.forEach(e => reach[e] = 0);
const summary = [];
for (const o of origins) {
  console.log(`== Xuất thân: ${W.origins[o].name} [${W.origins[o].diff}] — ${N} ván/ô ==`);
  console.log(pad('kế hoạch', 12) + endIds.map(e => pad(e.slice(0, 9), 10)).join('') + 'ngày chết TB');
  for (const p of [...plans, 'thong_minh+sim']) {
    const useSim = p.endsWith('+sim'), pl = useSim ? 'thong_minh' : p;
    const c = {}; let deathDay = 0, deaths = 0, tmpRk = 0;
    for (let i = 1; i <= N; i++) {
      const s = play(o, pl, i * 104729, useSim); const id = s.ended ? s.ended.id : 'none';
      c[id] = (c[id] || 0) + 1; reach[id] = (reach[id] || 0) + 1; if (id === 'chet') { deaths++; deathDay += s.day; } tmpRk += s.main.rk;
    }
    console.log(pad(p, 12) + endIds.map(e => pad(((c[e] || 0) / N * 100).toFixed(0) + '%', 10)).join('') + (deaths ? (deathDay / deaths).toFixed(0) : '-') + `  (rk TB ${(tmpRk / N).toFixed(1)})`);
    summary.push({ o, p, c });
  }
  console.log('');
}
console.log('== ENDING KHÔNG BAO GIỜ ĐẠT TRONG BOT ==');
const never = endIds.filter(e => !reach[e]); console.log(never.length ? never.join(', ') : '(không có)');
