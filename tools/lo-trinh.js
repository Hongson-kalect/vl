// "Lộ trình trải nghiệm" (bot làm theo đúng các bước mà người chơi sẽ làm): chạy thống kê và dùng lại cho tools/nhat-ky-choi.js.
// Cách chạy: node lo-trinh.js 100 [mã_xuất_thân] [ngan]      (STANCE=0/1 để đổi cách thể hiện mặc định)
const E = require(__dirname + '/../game/engine.js'), W = E.W, A = E.A;
if (process.env.NOTAGS) { W.tagFx = {}; W.tagRel = {}; }   // thử nghiệm: tắt hiệu ứng thân phận
if (process.env.PW) W.pace.pw = +process.env.PW; if (process.env.GOLD) W.pace.gold = +process.env.GOLD;
if (process.env.ASSAULT) Object.assign(W.assault, JSON.parse(process.env.ASSAULT)); if (process.env.PACE) Object.assign(W.pace, JSON.parse(process.env.PACE));
const STANCE = process.env.STANCE != null ? +process.env.STANCE : 0;

function pickReward(s, rp, cost) {   // chọn thưởng mô phỏng: công pháp > bình cảnh > tu vi
  const m = s.main, R = rp.rewards; let i = -1;
  i = R.findIndex(x => x.type === 'skill'); if (i < 0) i = R.findIndex(x => x.type === 'canh_gioi'); if (i < 0) i = R.findIndex(x => x.type === 'pw'); if (i < 0) i = 0;
  E.claimSimReward(s, rp, i); return { i, r: R[i] };
}
// ĐẦU CƠ NHỎ DẦN (thị trường là nguồn kiếm bạc): chỉ mua khi đã biết tin giá tăng, mỗi ngày một lô nhỏ (tổng dưới 100 bạc để khỏi bị để ý và bị nâng giá),
// bán dần từ trước đỉnh một ngày, mỗi ngày tối đa 12 đơn vị; bán sạch trước ngày công thành. Giá giảm thì thôi, hàng đang giữ bán dần.
function speculate(s, st, log) {
  const m = s.main; if (!m || s.ended) return; st.bought = st.bought || {}; st.sold = st.sold || {};
  for (const it of W.market.items) {
    const id = it.id, kn = m.known['mkt_' + id], have = (m.stock || {})[id] || 0;
    if (have > 0 && s.day >= s.sched.assault - 2) { const r = E.trade(s, id, -have); if (r.ok) log(s.day, 'ĐẦU CƠ (bán sạch trước công thành): ' + r.text); continue; }
    if (!kn) continue;
    const p = E.mktParse(kn.val), price = E.mktPrice(s, id); if (!p.day) continue;
    if (!p.up) { if (have > 0 && !st.sold[id + s.day]) { st.sold[id + s.day] = 1; const r = E.trade(s, id, -Math.min(have, 12)); if (r.ok) log(s.day, 'ĐẦU CƠ (tin giá sụt, bán dần): ' + r.text); } continue; }
    if (s.day <= p.day - 2 && have < 40 && m.gold > 50 + price * 3 && !st.bought[id + s.day]) {
      st.bought[id + s.day] = 1; const q = Math.max(1, Math.floor(70 / price)), r = E.trade(s, id, q); if (r.ok) log(s.day, 'ĐẦU CƠ (biết giá sẽ tăng, mua nhỏ): ' + r.text);
    }
    if (s.day >= p.day - 1 && have > 0 && !st.sold[id + s.day]) { st.sold[id + s.day] = 1; const r = E.trade(s, id, -Math.min(have, 12)); if (r.ok) log(s.day, 'ĐẦU CƠ (gần đỉnh giá, bán dần): ' + r.text); }
  }
}
// QUYẾT ĐỊNH CÓ MÔ PHỎNG KHÔNG: mô phỏng tốn bạc và không còn thưởng bạc. Bot ước lượng giá trị của những tin CHƯA BIẾT (dùng để né họa, dùng để đầu cơ, hoặc bán được)
// nhân xác suất nắm được (khoảng 45% mỗi tin), so với giá, và phải còn đủ bạc dự phòng để né các mối nguy đã biết.
const SIMV = { assault_day: 100, secret_deal: 90, informant: 70, haz_dich: 55, haz_tong: 55, haz_laula: 45, haz_dem: 55, haz_chay: 55, mkt_gao: 60, mkt_thuoc: 60, mkt_sat: 60 };
function simValue(s) {
  const k = s.main.known; let ev = 0;
  for (const key in SIMV) {
    if (k[key]) continue;
    const when = key === 'assault_day' ? s.sched.assault : key.startsWith('haz_') ? s.haz[key.slice(4)] : null; if (when != null && when < s.day) continue;   // chuyện đã qua thì vô nghĩa
    ev += SIMV[key] * 0.45;
  }
  // Giá trị TĂNG TRƯỞNG: mỗi lần mô phỏng cho công lực (khoảng 15–26% ngưỡng cảnh giới, giảm dần ×0.8 mỗi lần), thuần thục/lĩnh ngộ công pháp.
  // Mạnh hơn thì kiếm tiền dễ hơn, thắng kẻ địch lấy được của, sống sót tốt hơn, nên bot tính vào giá trị.
  ev += 85 * Math.pow(0.8, s.main.simPw || 0) + 30;
  return ev * Math.max(0.25, Math.min(1, (E.daoOf(s.main) - 30) / 30));   // đạo tâm đã thấp thì nhìn thêm thiên cơ là tự hại mình
}
function reserveFor(s) {   // bạc phải giữ để né những mối nguy đã biết ngày
  const k = s.main.known, d = s.day; let r = 40;
  for (const [key, c] of [['haz_dem', 20], ['haz_chay', 15], ['haz_dich', 30]]) if (k[key] && s.haz[key.slice(4)] >= d) r += c;
  if (k.haz_tong && s.haz.tong3 >= d) r += 60;
  return r;
}
// BÁN TIN NHỎ GIỌT: mỗi ngày một tin, chọn người mua cho giá tốt mà ít gây nghi nhất (người thiện chí hoặc cùng thân phận thì ít nghi, kẻ ác thì nhiều).
function chooseSale(s) {
  const m = s.main; let best = null;
  for (const key of Object.keys(m.known)) {
    if (!W.infoPrice[key] || (m.sold || {})[key]) continue; if (key.startsWith('mkt_') && m.gold >= 100) continue;   // tin giá: giữ lại để tự đầu cơ nếu còn vốn
    for (const b of W.infoBuyers) {
      const n = s.npcs[b]; if (!n.alive || n.aff <= -15) continue;
      const pr = E.infoPriceFor(s, b, key), att = E.infoAttitude(s, n), susp = (att > 0.3 ? 0.4 : att < -0.1 ? 2.2 : 1) * ((key === 'secret_deal' || key === 'informant') ? 1.6 : 1) * E.tagFxMul(m, 'watchInfo');
      const spy = (b === 'su_gia' || b === 'tlh_dau') ? 40 : 0, v = pr - 45 * susp - spy; if (!best || v > best.v) best = { b, k: key, v, pr, att };
    }
  }
  return best && best.v > 5 ? best : null;
}
// Trả về [mã việc, đối số, lý do]. st.hook (nếu có) được gọi khi chạy mô phỏng để ghi chi tiết.
function route(s, st, log) {
  const m = s.main, k = m.known, d = s.day, ok = (id, a) => !A[id].ok(s, a), res0 = () => st.reserve || 0;
  const fits = (id, a) => { const ac = A[id], tr = E.travelInfo(s, E.locOf(s, ac, a)); return E.durOf(ac, a) + tr.h <= 24 - (s.t == null ? 6 : s.t) - 0.01; };   // việc phải vừa số giờ còn lại trong ngày
  if (!m.fast && m.dan > 0 && (m.hungry > 0 || m.gold < W.misc.mealCost) && ok('dung_dan', 'tichcoc')) return ['dung_dan', 'tichcoc', 'Hết tiền ăn: dùng Tích cốc đan (không còn tự dùng).'];
  // thể hiện thực lực: mặc định Phô trương (kẻ khinh người không còn bắt nạt); lúc đi điều tra huyện nha thì ẨN MÌNH để sư gia không đánh hơi và cử thích khách
  const want = (d >= 13 || m.evidence >= 1) && !s.flags.exposed && m.evidence >= 1 ? -1 : STANCE;
  if (m.show !== want && m.showDay !== d) { const old = m.show; E.setShow(s, want); log(d, `THỂ HIỆN: đổi từ "${W.showNames[old || 0]}" sang "${W.showNames[want]}" ${want === -2 ? '(đang điều tra huyện nha, không để sư gia đánh hơi)' : '(để kẻ khinh người không bắt nạt)'}`); }
  if (st.specDay !== d) { st.specDay = d; speculate(s, st, log); }
  // 1. Mô phỏng: bot tự cân nhắc (giá trị tin chưa biết so với giá), chỉ khi còn đủ bạc dự phòng
  if (m.simsToday < 1 && d < s.sched.assault - 2 && (!st.sim['d' + d] || st.forceSim)) {
    const cost = E.simCost(s), ev = simValue(s), reserve = reserveFor(s), force = st.forceSim;
    if ((ev >= cost * (process.env.SIMK ? +process.env.SIMK : 1) && m.gold >= cost + reserve) || (force && m.gold >= cost)) {
      st.sim['d' + d] = 1; st.forceSim = false; const plan = !k.assault_day || !k.secret_deal ? 'tham_do' : 'tu_luyen', known0 = Object.keys(k), rp = E.runSim(s, plan, E.maxDepth(s));
      if (!rp.err) { const rw = pickReward(s, rp, cost); st.sims = (st.sims || 0) + 1; if (st.hook) st.hook({ d, plan, cost, rp, rw, known0, ev: Math.round(ev), reserve }); else log(d, 'MÔ PHỎNG (' + W.planList.find(p => p.id === plan).name + '), ' + rp.reveals.length + ' tin, giá ' + cost + ' bạc, ước lượng giá trị ' + Math.round(ev)); }
    } else if (st.hook && st.hook.skip && !st.skipLogged) { st.skipLogged = d; }
  }
  // bán tin nhỏ giọt khi cần bạc (mỗi ngày một tin); vay bạc nếu là công tử / thương nhân khi túng
  if (m.soldDay !== d && m.gold < 160 && !st.noSell) { const sale = chooseSale(s); if (sale && ok('ban_tin', sale.b + ':' + sale.k)) return ['ban_tin', sale.b + ':' + sale.k, 'Cần bạc (đang ' + m.gold + '): bán nhỏ giọt tin 「' + W.infoLabels[sale.k] + '」 cho ' + s.npcs[sale.b].name + ' (' + sale.pr + ' bạc, mỗi ngày một tin, mỗi tin một lần).']; }
  if (d <= 18 && m.gold < 90 && (m.debt || 0) < 150 && E.loanMax(m) - (m.debt || 0) >= 100 && ok('vay_bac', '100')) return ['vay_bac', '100', 'Túng bạc nhưng là ' + E.playerTags(m).map(x => W.tagNames[x]).join('/') + ' nên vay được lãi thấp: vay 100 bạc để chạy mô phỏng và né họa.'];
  if ((m.debt || 0) > 0 && d >= s.sched.assault - 3 && m.gold > m.debt + 60 && ok('tra_no', 'het')) return ['tra_no', 'het', 'Gần ngày công thành: trả hết nợ.'];
  const res = st.reserve || 0, rich = m.gold >= res;
  if (E.potCount(m) < 3 && m.gold >= 30 && ok('mua_dan', 'tieu')) return ['mua_dan', 'tieu', 'Đan dược dưới 3 viên: mua thêm Tiểu hồi huyết đan để có máu dự phòng.'];
  if (E.daoOf(m) < 40 && ok('dieu_tuc')) return ['dieu_tuc', null, 'Đạo tâm lung lay (dưới 40): điều tức tĩnh tâm để hồi.'];
  if (E.tiredNow(s)) return ['dieu_tuc', null, 'Tâm lực hoặc thể lực sắp cạn: điều tức để hồi cả hai.'];
  // 2. dùng tin: báo bổ đầu đúng ngày công thành
  if (k.assault_day && !s.flags.warned) {
    if (s.npcs.bo_dau.aff < 10 && m.gold >= 10 && rich && ok('ket_giao', 'bo_dau')) return ['ket_giao', 'bo_dau', 'Đã biết ngày công thành nhưng bổ đầu chưa đủ tin (cần thiện cảm 10): kết giao trước.'];
    if (ok('canh_bao')) return ['canh_bao', null, 'Báo bổ đầu đúng ngày công thành để tăng phòng thủ thành.'];
  }
  // chỉ điều tra và vạch tội từ ngày 13 (thỏa thuận ngầm hình thành ngày 7–12; vạch sớm hơn là vu cáo bị phạt), và chỉ vạch một lần
  if (d >= 13 && !s.flags.exposed && !st.accused) {
    if (m.evidence < 3 && d - (st.lastInv == null ? -9 : st.lastInv) >= 4 && ok('tham_nha_mon')) { st.lastInv = d; return ['tham_nha_mon', null, 'Từ ngày 13 thỏa thuận ngầm (nếu có) đã hình thành: lẻn dò hồ sơ thu bằng chứng (cần 3 lần).']; }
    if (m.evidence >= 3 && k.secret_deal && k.secret_deal.val === true && ok('vach_tran')) { st.accused = 1; return ['vach_tran', null, 'Đủ 3 bằng chứng và tin xác nhận huyện lệnh thông đồng: dâng cáo trạng (chỉ một lần).']; }
  }
  // 3a. làm quen người ở chợ (3 bạc, 1 giờ)
  if (d >= 2 && d <= 9 && s.t < 20) for (const id of ['hang_thit', 'chuot', 'ba_lang']) {
    const n = s.npcs[id]; if (n.aff < 30 && (n.met || 0) < 5 && st.chat[id + d] == null && m.gold >= 10 && rich && ok('ghe_cho', id)) {
      st.chat[id + d] = 1;
      return ['ghe_cho', id, { hang_thit: 'Làm quen hàng thịt Trương Đồ để hắn bớt gây sự (người lạ mặt hay bị hắn kiếm chuyện).', chuot: 'Làm quen Thằng Chuột: khi thân sẽ bán cho bạn tin về mối nguy.', ba_lang: 'Làm quen Bà lang Hà: khi thân bà báo ôn dịch và tặng Tụ linh đan.' }[id]];
    }
  }
  const STRAT = process.env.STRAT || 'mix';
  if (STRAT === 'realm' || STRAT === 'skill' || STRAT === 'passive') {
    // đủ công lực thì đột phá trước (ưu tiên cao nhất của mọi chiến lược chuyên biệt)
    { const bp = E.pillPlan(s); if (bp && ok(bp[0], bp[1]) && !(bp[0] === 'mua_dan' && m.gold < Math.max(res0(), 60) + 60)) return [bp[0], bp[1], 'Chiến lược ' + STRAT + ': đủ công lực nên cố gắng đột phá.']; }
    if (STRAT === 'skill') {   // công pháp võ kỹ chính tham ngộ tới giới hạn cảnh giới (hoặc đại thành), rồi quay lại tu vi
      const mk0 = m.equip[0] || m.skills.find(x => E.roleOf(x) === 'main');
      if (mk0 && ok('tham_ngo', mk0)) return ['tham_ngo', mk0, 'Chiến lược công pháp chuyên sâu: tham ngộ 【' + W.skills[mk0].name + '】 tới giới hạn cảnh giới.'];
      const pk = m.skills.find(x => ok('tham_ngo', x)); if (pk) return ['tham_ngo', pk, 'Chiến lược công pháp chuyên sâu: tham ngộ công pháp còn dư địa.'];
    }
    if (STRAT === 'passive') {   // học thêm công pháp bị động cho tới khi đủ điểm chứa
      const cap = E.tamHai(m.rk), used = E.passiveWeight(m.skills);
      if (m.skills.filter(x => E.roleOf(x) !== 'main').length < 4 && used < cap - 0.3) {
        let tg = m.learn && E.learnable(s, m.learn) && E.roleOf(m.learn) !== 'main' ? m.learn : null;
        if (!tg) tg = Object.keys(W.skills).filter(k => E.learnable(s, k) && E.roleOf(k) !== 'main' && used + E.wOf(k) <= cap + 0.3).sort((a, b) => E.diffOf(a) - E.diffOf(b))[0];
        if (tg) { for (const id of E.TEACH) if (s.npcs[id].alive && s.npcs[id].aff >= 15 && E.teachPower(s, s.npcs[id], tg) > 0 && m.learn === tg && ok('hoc_thay', id)) return ['hoc_thay', id, 'Chiến lược công pháp bị động: xin ' + s.npcs[id].name + ' chỉ điểm.']; if (ok('tu_hoc', tg)) return ['tu_hoc', tg, 'Chiến lược công pháp bị động: tự học 【' + W.skills[tg].name + '】 cho đủ điểm chứa.']; }
      }
    }
    // còn lại: luyện công (tu vi), rồi tuần tự các việc sinh tồn bên dưới
    if (STRAT !== 'mix' && !(d >= 1 && d <= 1)) { if (m.gold < Math.max(60, res0()) && ok('lam_thue', '4')) return ['lam_thue', '4', 'Túng bạc: làm thuê.']; return ['luyen_cong', '8', 'Chiến lược ' + STRAT + ': luyện công 8 giờ tăng tu vi.']; }
  }
  // 2b. CHUẨN BỊ THỦ THÀNH: mỗi việc làm hằng ngày góp cho một mặt thành phòng (binh khí, quân lương, y dược, dân binh); bot đầu tư đều theo thời gian, ưu tiên mặt đang yếu nhất, và quyên góp khi dư bạc.
  { const df = E.defOf(s), tot = df.khi + df.luong + df.duoc + df.dan, target = (process.env.PREP ? +process.env.PREP : 60) * Math.min(1, Math.max(0, (d - 3) / Math.max(1, s.sched.assault - 6)));
    const order = Object.keys(df).sort((a, b) => df[a] - df[b]);
    if (d >= 4 && d < s.sched.assault - 1 && tot < target && rich && !E.tiredNow(s)) {
      const JOB = { khi: [['tho_ren'], ['dao_mo']], luong: [['san_thu'], ['ho_tong'], ['lam_thue', '4']], duoc: [['phu_y']], dan: [['tuan_tra'], ['day_vo'], ['hoc_vo']] };
      for (const k of order) for (const [id, arg] of JOB[k]) if (ok(id, arg) && fits(id, arg)) return [id, arg == null ? null : arg, 'Chuẩn bị thủ thành: mặt ' + E.DEF_N[k].toLowerCase() + ' đang yếu nhất (' + Math.round(df[k]) + '/100), làm việc góp vào mặt này.'];
    }
    if (d >= 6 && d < s.sched.assault - 1 && m.gold >= 260 + res && df[order[0]] < 60 && ok('quyen_gop', order[0])) return ['quyen_gop', order[0], 'Dư bạc: quyên góp cho thành phòng (' + E.DEF_N[order[0]].toLowerCase() + ').'];
  }
  // 3. xây nền: phụ việc y quán 4 buổi (Dưỡng Sinh Quyết + đan dược), học võ 3 buổi (Thái Tổ Trường Quyền, có học phí nhỏ)
  if (d >= 2 && d <= 14 && m.study.yq < 4 && ok('phu_y')) return ['phu_y', null, `Phụ việc y quán (buổi ${m.study.yq + 1}/4): nút việc ghi rõ Bạch Hồi Xuân hứa truyền Dưỡng Sinh Quyết (công pháp bị động tăng máu) sau 4 buổi, mỗi buổi tặng 1 đan dược.`];
  if (d >= 3 && d <= 16 && m.study.vq < 3 && ok('hoc_vo')) return ['hoc_vo', null, `Học võ ở võ quán (buổi ${m.study.vq + 1}/3, có học phí nhỏ): nút việc ghi Lôi Chấn Sơn truyền Thái Tổ Trường Quyền sau buổi 3.`];
  // 3b. đủ công lực thì cố gắng đột phá (dùng đan nếu có, đủ tiền thì mua đan, không thì tự thử theo tư chất)
  { const bp = E.pillPlan(s); if (bp && ok(bp[0], bp[1]) && !(bp[0] === 'mua_dan' && m.gold < Math.max(res, 60) + 60)) return [bp[0], bp[1], 'Công lực đã đầy, vướng bình cảnh: ' + (bp[0] === 'dot_pha' ? 'cố gắng đột phá 4 giờ (tỉ lệ theo tư chất, dùng đan nếu có).' : 'mua đan để chắc chắn đột phá.')]; }
  // 4. túng bạc thì làm thuê, còn lại luyện công
  if (m.gold < Math.max(60, res) && ok('lam_thue', '4')) return ['lam_thue', '4', 'Bạc dưới 60: làm thuê 4 giờ kiếm tiền dự phòng (mô phỏng, né họa đều tốn bạc, mô phỏng không còn thưởng bạc).'];
  return ['luyen_cong', '4', 'Không còn việc gấp: luyện công 4 giờ để tăng tu vi và thuần thục công pháp.'];
}
module.exports = { route, pickReward, speculate, simValue, reserveFor, chooseSale, STANCE };

if (require.main === module) {
  const N = +process.argv[2] || 100, ORG = process.argv[3] || 'dan_thuong';
  const GROUP = { anh_hung: 'Tốt', thanh_quan: 'Tốt', vuot_gioi: 'Tốt', dep_trai: 'Tốt', phu_giap: 'Tốt', binh_di: 'Sống sót', bong_toi: 'Lép vế', hac_dao: 'Hắc đạo', phan_do: 'Phản đồ', that_thu: 'Thành phá', chet: 'Chết' };
  const why = {}, cnt = {}; let rk = 0, days = 0;
  for (let i = 1; i <= N; i++) {
    const s = E.newGame(ORG, i * 7919 + 13), st = { sim: {}, chat: {} }; let g = 0;
    while (!s.ended && g++ < 6000) {
      if (s.pending) { E.resolvePending(s, E.choose(s)); continue; }
      const p = route(s, st, () => {}) || ['luyen_cong', '4'], r = E.doAction(s, p[0], p[1]); if (r.err) E.fallback(s);
    }
    const id = s.ended ? s.ended.id : 'mac_dinh'; if (id === 'chet') { const l = s.log.filter(x => x.vis).slice(-1)[0].t.slice(0, 55); why[l] = (why[l] || 0) + 1; }
    cnt[GROUP[id] || id] = (cnt[GROUP[id] || id] || 0) + 1; rk += s.main.rk; days += s.day;
  }
  const pc = x => Math.round((cnt[x] || 0) / N * 100) + '%';
  console.log(`Lộ trình mức ${ORG} (${N} ván): Tốt ${pc('Tốt')} | Sống sót ${pc('Sống sót')} | Lép vế ${pc('Lép vế')} | Hắc đạo/Phản đồ ${pc('Hắc đạo')}/${pc('Phản đồ')} | Thành phá ${pc('Thành phá')} | Chết ${pc('Chết')} | cảnh giới TB ${(rk / N).toFixed(1)} | ngày TB ${(days / N).toFixed(0)}`);
  console.log('Nguyên nhân chết:', Object.entries(why).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => v + '× ' + k).join(' | '));
}
