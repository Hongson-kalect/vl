// Kiểm tra cơ chế công pháp theo hệ, sức chứa, ô trang bị: NPC có học hợp lý không, bot có dùng đúng không.
// Cách chạy: node kiem-tra-cong-huong.js 100      (so với bản cũ: node kiem-tra-cong-huong.js 100 ../backup/ban-truoc-he-cong-huong/game/engine.js)
const path = process.argv[3] ? require('path').resolve(process.argv[3]) : __dirname + '/../game/engine.js';
const E = require(path), W = E.W, N = +process.argv[2] || 100;
const has = !!E.tamHai;   // bản có cơ chế sức chứa

// ---------- A. NPC: thế giới chạy không có người chơi
{
  const res = { fall: 0, hold: 0, rout: 0, other: 0 }; let npcs = 0, sk = 0, over = 0, clash = 0, learned = 0, skills0 = 0, withSkill = 0;
  for (let i = 1; i <= N; i++) {
    const s = E.newGame(null, i * 7919 + 13); let g = 0;
    if (i === 1) for (const id in s.npcs) skills0 += s.npcs[id].skills.length;
    while (!s.ended && g++ < 200) E.endDay(s);
    res[s.cityResult === 'fall' || s.cityResult === 'subjugated' ? 'fall' : s.cityResult === 'hold' ? 'hold' : s.cityResult === 'rout' ? 'rout' : 'other']++;
    for (const id in s.npcs) {
      const n = s.npcs[id]; if (!n.alive || n.fac === 'trai' && false) continue; npcs++; sk += n.skills.length; if (n.skills.length) withSkill++;
      if (has) {
        const pw = n.skills.filter(k => E.roleOf(k) !== 'main').reduce((a, k) => a + E.wOf(k), 0); if (pw > E.tamHai(n.rk) + 1e-9) over++;
        let c = 0; for (let a = 0; a < n.skills.length; a++) for (let b = a + 1; b < n.skills.length; b++) if (E.relOf(W.skills[n.skills[a]].sch, W.skills[n.skills[b]].sch) < 0) c++;
        if (c) clash++;
      }
    }
  }
  console.log('== A. NPC (' + N + ' thế giới không có người chơi, bản ' + (has ? 'mới' : 'cũ') + ')');
  console.log('   Kết cục thành: thất thủ/quy phục ' + Math.round(res.fall / N * 100) + '% | giữ thành ' + Math.round(res.hold / N * 100) + '% | sơn tặc đại bại ' + Math.round(res.rout / N * 100) + '%');
  console.log('   Số công pháp TB mỗi NPC lúc đầu ván: ' + (skills0 / Object.keys(W.npcs).length).toFixed(2) + ' → cuối ván: ' + (sk / npcs).toFixed(2));
  if (has) console.log('   NPC bị quá sức chứa bị động: ' + (over / npcs * 100).toFixed(1) + '% | NPC có cặp công pháp xung khắc: ' + (clash / npcs * 100).toFixed(1) + '%');
}

// ---------- B. Bot dùng cơ chế mới
if (has) {
  const A = E.A, GOOD = new Set(['anh_hung', 'thanh_qua', 'vuot_gioi', 'dep_trai', 'phu_giap']);
  function smart(s, st, mode) {
    const m = s.main;
    if (mode !== 'quy_phuc' && m.simsToday < 1 && s.day % 3 === 1 && s.day < s.sched.assault - 3) {
      const dep = E.maxDepth(s), cost = E.simCost(s), reserve = 40 + (m.rk >= 3 ? 60 : 0);
      if (m.gold >= cost + reserve) {
        const k = m.known, plan = !k.assault_day || !k.secret_deal ? 'tham_do' : 'tu_luyen', rp = E.runSim(s, plan, dep);
        if (!rp.err) { st.sims++; const R = rp.rewards; let i = -1; const gi = R.findIndex(x => x.type === 'gold'); if (gi >= 0 && R[gi].amt >= cost * 0.9 && m.gold < cost * 2.5 + 60) i = gi; if (i < 0) i = R.findIndex(x => x.type === 'skill'); if (i < 0) i = R.findIndex(x => x.type === 'canh_gioi'); if (i < 0) i = R.findIndex(x => x.type === 'pw'); if (i < 0) i = 0; E.claimSimReward(s, rp, i); }
      }
    }
    const ok = (id, a) => !A[id].ok(s, a), k = m.known;
    if (mode === 'quy_phuc') return E.PLANS.quy_phuc.pick(s) || ['luyen_cong'];
    if (k.assault_day && !s.flags.warned) { if (s.npcs.bo_dau.aff < 10 && m.gold >= 10 && ok('ket_giao', 'bo_dau')) return ['ket_giao', 'bo_dau']; if (ok('canh_bao')) return ['canh_bao']; }
    if (k.secret_deal && k.secret_deal.val === true && !s.flags.exposed) { if (m.evidence < 3 && ok('tham_nha_mon')) return ['tham_nha_mon']; if (ok('vach_tran')) return ['vach_tran']; }
    if (E.potCount(m) < 2 && m.gold >= 60 && ok('mua_dan', 'tieu')) return ['mua_dan', 'tieu'];
    if (mode === 'hoc' && s.day <= s.sched.assault - 6) return E.PLANS.hoc_cong_phap.pick(s) || ['luyen_cong'];   // tự học, nhờ chỉ điểm, giữ tâm lực
    return E.PLANS.tu_luyen.pick(s) || ['luyen_cong'];
  }
  const MODES = [['giỏi (không đi học thêm)', 'khong'], ['giỏi + tự học / nhờ chỉ điểm công pháp', 'hoc'], ['quy phục sơn trại (học Liệt Hỏa, Hàn Băng)', 'quy_phuc']];
  console.log('\n== B. Bot so sánh KHÔNG / CÓ tự quản lý công pháp (quên công pháp làm yếu bộ, đổi vũ khí hợp) — ' + N + ' ván mỗi ô');
  for (const [org, dn] of [['hao_mon', 'DỄ'], ['dan_thuong', 'VỪA'], ['mo_coi', 'KHÓ']]) {
    for (const [mn, mode] of MODES) {
      for (const hk of [false, true]) {
        E.setHousekeeping(hk);
        let good = 0, dead = 0, forgets = 0, overRuns = 0, sw = 0, nsk = 0, rk = 0, clashRuns = 0; const st = { sims: 0 };
        for (let i = 1; i <= N; i++) {
          const s = E.newGame(org, i * 7919 + 13), w0 = s.main.wtype; let g = 0;
          while (!s.ended && g++ < 6000) { if (s.pending) { E.resolvePending(s, E.choose(s)); continue; } const p = smart(s, st, mode) || ['luyen_cong'], r = E.doAction(s, p[0], p[1]); if (r.err) E.fallback(s); }
          const id = s.ended ? s.ended.id : 'mac_dinh'; if (GOOD.has(id)) good++; if (id === 'chet') dead++;
          const m = s.main; forgets += Object.keys(m.mem || {}).length; if (E.passiveWeight(m.skills) > E.tamHai(m.rk) + 1e-9) overRuns++; if (m.wtype !== w0) sw++; nsk += m.skills.length + Object.keys(m.mem || {}).length * 0; rk += m.rk;
          if (E.interList(m).some(x => x[2] < 0)) clashRuns++;
        }
        const pc = x => String(Math.round(x / N * 100) + '%').padEnd(4);
        console.log('   ' + dn.padEnd(5) + mn.padEnd(42) + (hk ? 'CÓ   ' : 'KHÔNG') + ' | Tốt ' + pc(good) + 'Chết ' + pc(dead) + '| cảnh giới ' + (rk / N).toFixed(1) + ' | công pháp ' + (nsk / N).toFixed(1) + ' | quên TB ' + (forgets / N).toFixed(2) + ' | quá sức chứa ' + pc(overRuns) + '| xung khắc ' + pc(clashRuns) + '| đổi vũ khí ' + pc(sw));
      }
    }
  }
  E.setHousekeeping(true);
}
