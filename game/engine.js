// BỘ MÁY MÔ PHỎNG — Bước 4 (NPC chạy theo ngày, ảnh hưởng lan truyền, mô phỏng nhánh, chiến đấu tự động)
(function (root) {
  'use strict';
  const W = (typeof module !== 'undefined' && module.exports) ? require('./data.js') : root.WORLD;
  const CAP = W.cap, TM = W.pace.tm || 1;
  const clone = o => JSON.parse(JSON.stringify(o));
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const sc = rk => Math.pow(1.5, rk);
  // ĐẠO TÂM (người chơi và NPC, 0–100): tinh thần vững hay lung lay. Thua trận, bị chế giễu, nhìn thiên cơ thì giảm; nghỉ ngơi, thắng lợi thì hồi lại khá nhanh. Thấp thì tu luyện, đột phá, khí thế kém đi; NPC thấp thì ngã lòng, không dám gây sự.
  const daoOf = o => o.dao == null ? W.daoFx.base : o.dao;
  const daoAdd = (o, v) => { if (o) o.dao = clamp(daoOf(o) + v, 0, 100); };
  const daoF = o => { const d = daoOf(o); return d >= 85 ? 1.05 : clamp(0.7 + 0.3 * d / 85, 0.7, 1); };
  const daoBase = n => !n.traits ? W.daoFx.base : clamp(65 + 8 * (trW(n, 'hieu_thang') + trW(n, 'ai_ky') + trW(n, 'khinh_nguoi')) - 15 * trW(n, 'nhat_gan'), 40, 85);
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0);

  // ---------- RNG xác định, lưu trong state (tải lại bản lưu không "quay" lại kết quả)
  // Số ngẫu nhiên theo từng ngày: cùng ván, cùng ngày, cùng thứ tự gieo thì ra cùng kết quả.
  // Trong mô phỏng, mỗi số có xác suất s.div được thay bằng số của riêng lần mô phỏng; s.div tăng theo đường parabol khí vận (ngày đầu = 0).
  const hash3 = (a, b, c) => { let t = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(c + 0x7f4a7c15, 0xc2b2ae35)) >>> 0; t = Math.imul(t ^ (t >>> 16), 0x45d9f3b) >>> 0; t = Math.imul(t ^ (t >>> 16), 0x45d9f3b) >>> 0; return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
  function rnd(s) {
    if (s.rc !== undefined) {
      if (s.rcDay !== s.day) { s.rcDay = s.day; s.rc = 0; s.rcs = 0; }
      const c = s.side ? (s.rcs = (s.rcs || 0) + 1) : s.rc++, d = s.side ? s.day + 50000 : s.day;   // dãy riêng cho các bước chỉ có trong mô phỏng, để không làm lệch dãy số chung
      if (s.sim && s.div > 0 && hash3(s.simSeed, d + 7777, c) < s.div) return hash3(s.simSeed, d, c);
      return hash3(s.rng, d, c);
    }
    s.rng = (s.rng + 0x6D2B79F5) >>> 0;
    let t = s.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // ---------- KHÍ VẬN: một chỉ số duy nhất thay cho tỉ lệ cố định của từng hành động
  // Khí vận 50 = bình thường. Mỗi 25 điểm lệch dịch tỉ lệ thành công đi một bậc logit (từ 50% còn khoảng 27% hoặc lên khoảng 73%).
  const lg = p => Math.log(p / (1 - p)), sig = x => 1 / (1 + Math.exp(-x));
  const luckOf = s => { const m = s.main; if (!m) return 50; const L0 = m.luck == null ? 50 : m.luck; return clamp(s.sim ? Math.min(L0, s.luckCap == null ? 100 : s.luckCap) - (s.luckPen || 0) - (s.outDrain || 0) : L0, 0, 100); };   // trong mô phỏng khí vận chỉ giảm: kỳ ngộ/giúp người không nâng nó vượt mức lúc bắt đầu
  const lrnd = s => { const u = Math.min(0.9999, Math.max(0.0001, rnd(s))); return s.main ? sig(lg(u) - (luckOf(s) - 50) / 25) : u; };   // số ngẫu nhiên thiên về nhỏ khi may mắn: dùng cho "rnd < p" là việc tốt
  const goodU = s => 1 - lrnd(s);                                                      // dùng cho số lượng/phần thưởng: lớn là tốt
  const badRoll = (s, p) => rnd(s) < sig(lg(Math.min(0.999, Math.max(0.001, p))) + (50 - luckOf(s)) / 25);   // việc xấu: xui thì dễ xảy ra
  const luckWord = v => v < 30 ? 'xui xẻo' : v < 45 ? 'kém' : v < 60 ? 'bình thường' : v < 75 ? 'tốt' : 'rất tốt';
  const ADJ = {};
  const RELS = {};
  for (const [a, b, ty, w] of W.rels) {
    (ADJ[a] = ADJ[a] || []).push([b, w]); (ADJ[b] = ADJ[b] || []).push([a, w]);
    (RELS[a] = RELS[a] || []).push({ o: b, t: ty, w }); (RELS[b] = RELS[b] || []).push({ o: a, t: ty, w });
  }
  const CONDF = { benh: 0.8, khoe: 1, sung: 1.12 };           // tình trạng scale trực tiếp lên máu và công
  const condF = c => CONDF[c] || 1;
  const schAff = (u, k) => (u.sch && u.sch[W.skills[k].sch]) || 1;   // tư chất theo hệ công pháp
  const addMas = (m, k, pts) => { m.mastery[k] = Math.min(maxMas(m, k), (m.mastery[k] || 0) + pts * schAff(m, k) * synMul(m, k) * W.pace.mas * (m.dao == null ? 1 : daoF(m))); if (m.lv) checkLv(m); };

  // ---------- CHIẾN ĐẤU TỰ ĐỘNG
  // CÔNG PHÁP: võ kỹ chủ động (role 'main') chiếm ô trang bị (ban đầu 2 ô, thêm theo cảnh giới; ô đầu phát huy đủ, ô sau 60%).
  // Công pháp bị động (role 'body') luôn kích hoạt, không cần ô nhưng chiếm "điểm chứa" (tâm hải); vượt sức chứa thì tất cả công pháp bị động yếu đi.
  // Mỗi công pháp thuộc một hệ. Quan hệ hệ (W.schRel): hợp, trung tính, khắc. Cùng trang bị thì khắc làm cả hai yếu đi, hợp thì mạnh thêm, trung tính thì cộng thẳng.
  // Những gì đã học (điểm nhiễm hệ) ảnh hưởng tốc độ học công pháp mới: hợp thì nhanh, khắc thì chậm.
  const MAIN_SLOTS = 1;
  const equipSlots = rk => 2 + Math.floor((rk || 0) / 3);
  const slotsOf = equipSlots;
  const tamHai = rk => (W.capBase || 4) + Math.floor((rk || 0) / 2);
  const roleOf = id => W.skills[id].role || 'main';
  const wOf = id => W.skills[id].w || 1;
  const ptsOf = id => W.skills[id].pts || 100;
  const skMax = id => W.skills[id].max != null ? W.skills[id].max : 4;   // tầng lĩnh ngộ tối đa (4 = Cửu phẩm). Quá đó thì không thể lĩnh ngộ tiếp.
  const affOf = (id, wt) => { const a = W.skills[id].aff; return a ? (a[wt || 'quyen'] != null ? a[wt || 'quyen'] : 0.6) : 1; };
  const capTier = (rk, id) => Math.min(skMax(id), Math.max(1, (rk || 0) - (W.skills[id].g || 1) + 1));   // tầng tối đa đạt được ở cảnh giới rk (tầng t cần cảnh giới ≥ g + t − 1)
  const lvCap = (m, id) => capTier(m.rk, id);
  const maxMas = (m, id) => 100 * capTier(m.rk, id) / skMax(id);   // trần độ thuần thục theo cảnh giới
  const lvThr = (lv, id) => 100 * (lv + 1) / (id ? skMax(id) : 4);   // tầng chỉ là nhãn hiển thị: mỗi tầng ứng với 100/số tầng % thuần thục
  function checkLv(m) {
    m.lv = m.lv || {};
    for (const id of m.skills) {
      const prev = m.lv[id]; let lv = prev || 0; const cap = lvCap(m, id); while (lv < cap && (m.mastery[id] || 0) >= lvThr(lv, id) - 1e-9) lv++; m.lv[id] = lv;
      if (prev != null && lv > prev) { m._tierUp = (m._tierUp || 0) + (lv - prev); m.mind = Math.min(mindMax(m), mindNow(m) + 30); m.body = Math.min(bodyMax(m), bodyNow(m) + 30); }   // đột phá công pháp: tinh thần và thân thể thông suốt, hồi 30
    }
  }
  const relOf = (a, b) => { if (a === b) return 0.5; const R = W.schRel || {}, v = R[a + '|' + b] != null ? R[a + '|' + b] : R[b + '|' + a]; return v || 0; };
  const profileOf = (m, skip) => { const A = {}; for (const k of m.skills) { if (k === skip) continue; const sc = W.skills[k].sch; A[sc] = (A[sc] || 0) + ptsOf(k) * (1 + ((m.lv || {})[k] || 0)); } return A; };
  function synMul(m, id) {   // tốc độ học công pháp theo những hệ đã nhiễm: hợp nhanh, khắc chậm (0.5 → 1.5)
    const A = profileOf(m, id), sc = W.skills[id].sch; let tot = 0, syn = 0;
    for (const h in A) { tot += A[h]; syn += A[h] * relOf(sc, h); }
    return tot ? clamp(1 + 0.5 * syn / tot, 0.5, 1.5) : 1;
  }
  function normEquip(list, wt, rk, byAff) {   // võ kỹ chủ động tối đa theo số ô; công pháp bị động luôn bật
    const act = [], pas = [];
    for (const id of list || []) { if (roleOf(id) === 'main') { if (!act.includes(id)) act.push(id); } else if (!pas.includes(id)) pas.push(id); }
    if (byAff) act.sort((a, b) => affOf(b, wt) - affOf(a, wt));
    return act.slice(0, equipSlots(rk)).concat(pas);
  }
  const passiveWeight = (list) => (list || []).filter(id => roleOf(id) !== 'main').reduce((a, id) => a + wOf(id), 0);
  function skillPotency(u, id) {   // sức mạnh công pháp theo cảnh giới hiệu dụng e = g − 1 + (tổng các tầng đã đạt, mỗi tầng sau kém dần)
    const sk = W.skills[id], mx = skMax(id), g = sk.g || 1, capT = capTier(u.rk, id);
    const x = Math.min(u.mastery ? (u.mastery[id] || 0) / 100 : 1, capT / mx), tau = x * mx, d = W.tierDecay == null ? 0.8 : W.tierDecay, full = Math.floor(tau + 1e-9);
    let dim = 0; for (let i = 0; i < full; i++) dim += Math.pow(d, i); dim += (tau - full) * Math.pow(d, full);
    const e = g - 1 + dim;
    return (W.skillScale == null ? 1 : W.skillScale) * (W.skillBase == null ? 0.6 : W.skillBase) * Math.pow(W.gradeGrow == null ? 1.3 : W.gradeGrow, e - 1);
  }
  function skillPower(u, id) {   // lực chiến của công pháp: tăng liên tục theo % lĩnh ngộ, trần theo cảnh giới, tầng sau kém dần, công pháp gốc cao mạnh hơn
    return (u.pf || 1) * skillPotency(u, id) * (roleOf(id) === 'main' ? affOf(id, u.wtype) : 1);
  }
  function interList(m) {   // các cặp đang tương tác giữa những công pháp đang kích hoạt
    const sk = normEquip(m.equip.concat(m.skills.filter(k => roleOf(k) !== 'main')), m.wtype, m.rk, false), out = [];
    for (let i = 0; i < sk.length; i++) for (let j = i + 1; j < sk.length; j++) { const r = relOf(W.skills[sk[i]].sch, W.skills[sk[j]].sch); if (r) out.push([sk[i], sk[j], r]); }
    return out;
  }
  function skTau(u, id) { const mx = skMax(id), capT = capTier(u.rk, id), x = Math.min(u.mastery ? (u.mastery[id] || 0) / 100 : 1, capT / mx); return x * mx; }
  function statsOf(u) {
    const R = W.realms[u.rk];
    const m = { hp: 0, atk: 0, def: 0, crit: 0, pen: 0, spd: 0, ls: 0, nc: 0, acc: 0, eva: 0 };   // crit = sắc bén; ls = hút máu (hiệu ứng của công pháp)
    const sk = normEquip(u.skills, u.wtype, u.rk, !u.keepOrder);
    const pw = passiveWeight(sk), capF = pw > 0 ? Math.min(1, tamHai(u.rk) / pw) : 1;
    const wsch = u.wsch !== undefined ? u.wsch : (W.weapons[u.weapon || 0].sch || null);
    const interF = id => { let v = 0; for (const j of sk) if (j !== id) { const r = relOf(W.skills[id].sch, W.skills[j].sch); v += r > 0 ? 0.07 * r : 0.15 * r; } return clamp(1 + v, 0.4, 1.4); };
    let ai = 0, aoe = 0, aoeF = 0.5; const fx = [];
    for (const id of sk) {
      const isA = roleOf(id) === 'main', f = skillPower(u, id) * interF(id) * (isA ? (ai++ === 0 ? 1 : 0.6) * (wsch ? 1 + 0.1 * relOf(wsch, W.skills[id].sch) : 1) : capF);
      for (const k in W.skills[id].mod) if (k in m) m[k] += W.skills[id].mod[k] * f;
      if (W.skills[id].fx && f > 0.2) { const kk = 0.5 + 0.5 * Math.min(1, skTau(u, id) / skMax(id)); for (const e of W.skills[id].fx) fx.push(Object.assign({ id, k: kk }, e)); }   // hiệu ứng công pháp mạnh dần theo lĩnh ngộ
      { const ao = W.skills[id].aoe; if (isA && ao && f > 0.2 && ao.n > aoe) { aoe = ao.n; aoeF = ao.f; } }
    }
    for (const c of W.combos) if (c.need.every(x => sk.includes(x))) { const f = Math.min(1, ...c.need.map(x => skillPower(u, x))); for (const k in c.mod) if (k in m) m[k] += c.mod[k] * f; }
    const wb = W.weapons[u.weapon || 0].atk, RX = W.realmX || { hp: 1, atk: 1, def: 1 }, C = W.combat;
    const sp = (W.subPow || [1, 1, 1])[u.sub == null ? 1 : u.sub] * (u.full ? (W.fullBonus || 1) : 1);   // tiểu cảnh giới và công lực đầy: sức mạnh nhân lên (chia đều cho máu, công, thủ)
    const st = {
      maxhp: R.hp * Math.pow(RX.hp, u.rk) * sp * (1 + m.hp), atk: R.atk * Math.pow(RX.atk, u.rk) * sp * (1 + m.atk) * (1 + wb), def: R.def * Math.pow(RX.def, u.rk) * sp * (1 + m.def),
      pen: Math.min(0.8, m.pen), ls: m.ls, aoe, aoeF, fx,
      nc: C.ncBase * Math.pow(C.ncG, u.rk) * (1 + m.nc), ncK: Math.pow(C.ncG, u.rk), spd: C.spdBase * Math.pow(C.spdG, u.rk) * Math.max(0.4, 1 + m.spd),
      acc: C.accBase * Math.pow(C.accG, u.rk) * (1 + m.acc), eva: C.evaBase * Math.pow(C.accG, u.rk) * (1 + m.eva) * Math.sqrt(Math.max(0.4, 1 + m.spd)),
      sharp: 1 + 5 * m.crit, critd: C.critd
    };
    st.crit = clamp(C.critBase + C.critPer * (st.sharp - 1), 0, 0.65);
    const hf = u.hf || 1; st.maxhp *= hf; st.atk *= hf * (u.af || 1);
    if (u.pad) { st.maxhp *= u.pad; st.atk *= u.pad; }   // biên an toàn: đối thủ có thể mạnh hơn mình biết
    st.hp = u.hp == null ? st.maxhp : Math.min(u.hp, st.maxhp);
    return st;
  }
  // TÂM PHÁP: tổng sức mạnh các công pháp đang bật sau khi tương sinh / tương khắc, nhân trọng số và độ thuần thục, chuẩn hóa theo sức chứa.
  // Quyết định tốc độ hấp thụ tu vi. mode 'tinh' (tĩnh tọa, tham ngộ): không nhân độ hợp vũ khí của võ kỹ; mode 'vo' (luyện võ): có nhân độ hợp vũ khí.
  function xinFa(m, mode) {
    const u = uOfMain(m), sk = normEquip(u.skills, u.wtype, u.rk, !u.keepOrder);
    const pw = passiveWeight(sk), capF = pw > 0 ? Math.min(1, tamHai(u.rk) / pw) : 1;
    const interF = id => { let v = 0; for (const j of sk) if (j !== id) { const r = relOf(W.skills[id].sch, W.skills[j].sch); v += r > 0 ? 0.07 * r : 0.15 * r; } return clamp(1 + v, 0.4, 1.4); };
    let ai = 0, S = 0; const rows = [], lb = W.lvBase == null ? 0.35 : W.lvBase;
    for (const id of sk) {
      const isA = roleOf(id) === 'main';
      const mx_ = skMax(id), capT = capTier(u.rk, id), x = u.mastery ? Math.min(1, (u.mastery[id] || 0) / 100) : 1, p = lb + (1 - lb) * Math.min(1, x / (capT / mx_));   // theo mức lấp đầy trần cảnh giới hiện tại
      const af = isA && mode === 'vo' ? affOf(id, u.wtype) : 1, inter = clamp(1 + 1.8 * (interF(id) - 1), 0.3, 1.8), slot = isA ? (ai++ === 0 ? 1 : 0.6) : capF, c = wOf(id) * p * af * inter * slot;
      S += c; rows.push({ id, c, p, af, inter, slot, w: wOf(id) });
    }
    const ref = tamHai(u.rk) + 1.5, T = clamp((W.xinFa ? W.xinFa.min : 0.8) + (W.xinFa ? W.xinFa.span : 1.2) * S / ref, W.xinFa ? W.xinFa.min : 0.7, W.xinFa ? W.xinFa.max : 2.6);
    return { T, S, ref, rows };
  }
  const wname = (type, tier) => type === 'quyen' && !tier ? 'Tay không' : `${W.weaponTypes[type || 'quyen']} ${W.weapons[tier || 0].name.toLowerCase()}`;
  const uOfMain = (m, extra) => Object.assign({ af: bodyAtkF(m), rk: m.rk, sub: m.sub || 0, full: m.rk < CAP ? (m.pw >= W.realms[m.rk].need * ((m.sub || 0) + 1) / 3 - 0.5) : m.pw >= W.realms[m.rk].need - 0.5, skills: m.equip.concat(m.skills.filter(k => roleOf(k) !== 'main')), keepOrder: true, weapon: m.weapon, wtype: m.wtype, lv: m.lv, mastery: m.mastery, hf: condF(m.cond) }, extra);
  // ---------- CHIẾN ĐẤU (đa đấu): chỉ số Tấn công, Phòng ngự, HP, Nội công, Tốc độ, Chính xác (so với Né tránh của địch), Sắc bén (tỉ lệ chí mạng, sát thương chí mạng cố định), Xuyên giáp.
  // Tốc độ ra đòn tính THEO CẶP: hai bên cùng nhanh thì nhịp chung nhanh hơn hai bên cùng chậm (có trần), rồi chia theo chênh lệch tốc độ. Mỗi đòn nhắm kẻ địch đầu tiên còn sống; công pháp phạm vi trúng thêm vài kẻ kế tiếp.
  // Nội công: công pháp tự thi triển khi đủ nội công (ra đòn: tăng sát thương, xuyên giáp, gây suy yếu / thiêu đốt có tầng và thời gian; bị đánh: giảm sát thương). Nội công tự hồi dần.
  const hitRate = (x, y) => clamp(x.acc / (x.acc + y.eva), 0.1, 0.97);
  function teamFight(A, B, t) {
    const C = W.combat, U = []; let time = 0, g = 0;
    for (const [arr, side] of [[A, 0], [B, 1]]) for (const x of arr) U.push({ s: Object.assign({}, x), side, nc: x.nc || 0, t: 0, db: [], dots: [] });
    for (const u of U) u.t = 0.4 + 0.2 * rnd(t);   // ai ra đòn trước là ngẫu nhiên
    const alive = side => U.filter(u => u.side === side && u.s.hp > 0);
    const ef = (u, key) => { let f = 1; for (const d of u.db) if (d.stat === key && d.until > time) f += d.pct * d.stacks; return Math.max(0.25, f); };
    const cost = (u, e) => e.cost * (u.s.ncK || 1);
    const addDb = (v, sp, k) => { let d = v.db.find(x => x.stat === sp.stat); if (!d) { d = { stat: sp.stat, pct: sp.pct * k, stacks: 0, until: 0 }; v.db.push(d); } d.stacks = Math.min(sp.max, (d.until > time ? d.stacks : 0) + 1); d.until = time + sp.dur; };
    const addDot = (v, sp, k) => { let d = v.dots[0]; if (!d) { d = { pct: sp.pct * k, stacks: 0, until: 0 }; v.dots.push(d); } d.stacks = Math.min(sp.max, (d.until > time ? d.stacks : 0) + 1); d.until = time + sp.dur; };
    const adv = nt => { const dt = nt - time; if (dt <= 0) return; for (const v of U) { if (v.s.hp <= 0) continue; v.nc = Math.min(v.s.nc || 0, v.nc + (v.s.nc || 0) * C.ncRegen * dt); for (const d of v.dots) { const to = Math.min(nt, d.until); if (to > time) v.s.hp -= v.s.maxhp * d.pct * d.stacks * (to - time); } } time = nt; };
    const strike = (u, v, mult, trig) => {
      if (rnd(t) >= clamp(u.s.acc * ef(u, 'acc') / (u.s.acc * ef(u, 'acc') + v.s.eva * ef(v, 'eva')), 0.1, 0.97)) return;
      let atk = u.s.atk * ef(u, 'atk') * mult, pen = u.s.pen; for (const e of trig) { atk *= 1 + (e.dmg || 0) * e.k; pen += (e.pen || 0) * e.k; }
      if (rnd(t) < u.s.crit) atk *= u.s.critd;
      let d = Math.max(1, atk - v.s.def * ef(v, 'def') * (1 - Math.min(0.85, pen)));
      for (const e of v.s.fx || []) if (e.on === 'def' && v.nc >= cost(v, e)) { v.nc -= cost(v, e); d *= 1 - (e.red || 0) * e.k; }
      d = Math.max(1, d); v.s.hp -= d; u.s.hp = Math.min(u.s.maxhp, u.s.hp + d * u.s.ls);
      for (const e of trig) { if (e.debuff) addDb(v, e.debuff, e.k); if (e.dot) addDot(v, e.dot, e.k); }
    };
    while (alive(0).length && alive(1).length && time < 500 && g++ < 8000) {
      let u = null; for (const x of U) if (x.s.hp > 0 && (!u || x.t < u.t)) u = x;
      adv(u.t); if (!alive(0).length || !alive(1).length) break; if (u.s.hp <= 0) continue;
      const foes = alive(1 - u.side), v0 = foes[0], trig = [];
      for (const e of u.s.fx || []) if (e.on === 'atk' && u.nc >= cost(u, e)) { u.nc -= cost(u, e); trig.push(e); }
      const targets = foes.slice(0, Math.max(1, u.s.aoe || 1)); targets.forEach((v, i) => strike(u, v, i ? (u.s.aoeF || 0.5) : 1, trig));
      const Su = u.s.spd * ef(u, 'spd'), Sv = v0.s.spd * ef(v0, 'spd'), S = (Su + Sv) / 2, T = C.tempoCap * S / (S + C.tempoK);
      u.t += 1 / Math.max(0.05, T * clamp(Su / S, 0.4, 2.5));
    }
    const a0 = alive(0).length, b0 = alive(1).length; let win = a0 && !b0 ? 'a' : b0 && !a0 ? 'b' : 'b';
    if (a0 && b0) { const ra = U.filter(u => u.side === 0).reduce((p, u) => p + Math.max(0, u.s.hp), 0) / U.filter(u => u.side === 0).reduce((p, u) => p + u.s.maxhp, 0), rb = U.filter(u => u.side === 1).reduce((p, u) => p + Math.max(0, u.s.hp), 0) / U.filter(u => u.side === 1).reduce((p, u) => p + u.s.maxhp, 0); win = ra >= rb ? 'a' : 'b'; }
    return { win, a: U.filter(u => u.side === 0).map(u => Math.max(0, u.s.hp)), b: U.filter(u => u.side === 1).map(u => Math.max(0, u.s.hp)) };
  }
  function fight(a, b, t) { const r = teamFight([a], [b], t); return { win: r.win, a: r.a[0], b: r.b[0], maxa: a.maxhp, maxb: b.maxhp }; }
  const potCount = m => sum(m.potions);
  function autoPotion(m) {   // dùng đan dược đến khi đầy máu
    let used = 0; if (m.autoPot === false) return 0;
    const max = statsOf(uOfMain(m)).maxhp;
    while (m.hp < max - 0.01) {
      const miss = max - m.hp;
      const av = W.potions.filter(p => m.potions[p.id] > 0).sort((x, y) => x.heal - y.heal);
      if (!av.length) break;
      const pick = av.find(p => p.heal >= miss) || av[av.length - 1];
      m.potions[pick.id]--; m.hp = Math.min(max, m.hp + pick.heal); used++;
    }
    return used;
  }

  // ---------- TRẠNG THÁI
  function newGame(originId, seed, plan) {
    const s = {
      day: 1, t: 6, rng: (seed >>> 0) || 1, rc: 0, rcDay: 1, div: 0, npcs: {}, city: { order: 65, corruption: 45, prosperity: 60 },
      bandit: { food: 90, members: 60, grudge: 0, deal: false, lastRaid: 0 },
      flags: {}, sched: {}, log: [], chain: [], main: null, ended: null, pending: null, seen: {}, sim: false, cityResult: null
    };
    for (const n of W.npcs) s.npcs[n.id] = Object.assign(clone(n), { pw: rnd(s) * W.realms[n.rk].need * 0.5, aff: 0, aff0: 0, morale: 1, alive: true, condD: 0 });
    s.sched.deal = (7 + Math.floor(rnd(s) * 6)) * TM; s.sched.dealRoll = rnd(s);
    s.sched.assault = (24 + Math.floor(rnd(s) * 7)) * TM;
    s.sched.extort = (11 + Math.floor(rnd(s) * 4)) * TM;
    s.sched.mkt = (rnd(s) * 4e9) >>> 0;
    s.sched.mktCfg = { gao: { up: rnd(s) < 0.37, amp: 0.6 + rnd(s) * 0.5 }, sat: { up: rnd(s) < 0.39, amp: 0.5 + rnd(s) * 0.5 }, thuoc: { up: true, amp: 0.8 + rnd(s) * 1.0 } };
    for (const id in s.sched.mktCfg) s.sched.mktCfg[id].trend = rnd(s) < 0.5 ? 1 : -1;   // tổng lượng hàng chợ có xu hướng tăng hoặc giảm dần
    s.haz = { dich: (8 + Math.floor(rnd(s) * 5)) * TM, tong: (9 + Math.floor(rnd(s) * 5)) * TM, tong2: 0, tong3: 0, laula: (12 + Math.floor(rnd(s) * 6)) * TM, dem: (14 + Math.floor(rnd(s) * 6)) * TM, chay: (18 + Math.floor(rnd(s) * 6)) * TM };   s.enc = {}; s.encDay = {}; for (const e of ENC) s.encDay[e.id] = (e.min + Math.floor(rnd(s) * 8)) * TM;
    s.haz.tong2 = s.haz.tong + 6 * TM; s.haz.tong3 = s.haz.tong + 11 * TM;   // mối nguy định sẵn: ôn dịch, côn đồ đòi tiền (hai đợt), lâu la lùng sục
    if (originId) {
      const o = W.origins[originId];
      s.main = { origin: originId, rk: o.rk, pw: 0, hp: 0, gold: o.gold, potions: Object.assign({}, o.potions), weapon: o.weapon,
        skills: [...o.skills], equip: [], ore: 0, exp: 0, known: {}, study: { vq: 0, yq: 0, lr: 0, tr: 0 }, evidence: 0,
        simsToday: 0, simsTotal: 0, job: null, kills: 0, joined: false, mined: 0, mastery: {}, pwTotal: 0, hungry: 0, fast: 0, dan: 0, income: o.inc[1], streak: 0, cond: 'khoe', condD: 0, luck: o.luck || 50, luckBase: o.luck || 50, rel: {}, sch: {}, teach: 0, lastTeach: -99, sub: 0, tulinh: 0, phac: 0, opp: 0, heaven: 0, goldToday: 0, loc: 'nha', plan: plan || 'tu_luyen', inv: {}, wtype: o.wt || 'quyen', lv: {}, show: 0, showDay: 0, notice: 0, shamed: 0, stock: {}, stockCost: {}, sold: {}, soldMkt: {}, salesDays: [], debt: 0, tradedToday: 0, talent: Math.round(o.tal[0] + rnd(s) * (o.tal[1] - o.tal[0])) };
      s.main.sub = o.sub || 0; s.main.pw = W.realms[o.rk].need * (o.sub || 0) / 3;   // khởi đầu ở tiểu cảnh giới khác nhau theo độ khó
      for (const k of s.main.skills) s.main.mastery[k] = 30;
      checkLv(s.main); refreshEquip(s.main);
      s.main.hp = mainStats(s).maxhp; s.main.mind = mindMax(s.main); s.main.body = bodyMax(s.main);
      for (const id in o.aff) { s.npcs[id].aff = o.aff[id]; s.npcs[id].aff0 = o.aff[id] * 0.7; }
      for (const [id, ty] of o.rel || []) s.main.rel[id] = ty;
      for (const k in W.schools) s.main.sch[k] = +(0.7 + rnd(s) * 0.6 + ((o.schBonus && o.schBonus[k]) || 0)).toFixed(2);
      L(s, `Bạn là 【${o.name}】. Thanh Hà Thành vào xuân, tin đồn sơn tặc Hắc Phong Trại ngày một ngông cuồng.`);
    }
    socInit(s);
    return s;
  }
  const GOSSIP = /^Chủ tửu lâu Âu Dương Tú đuổi|^Nghe vài chuyện phiếm|^Khách đến lò rèn chỉ bàn|^Đám lính gác nhận tiền nhưng|^Hôm nay không có tin gì/;
  function L(s, t, vis, kind) {
    if (GOSSIP.test(t)) {   // tin phiếm lặp lại trong cùng một ngày thì gộp thành một dòng có hệ số ×n
      for (let i = s.log.length - 1; i >= 0 && s.log[i].d === s.day; i--) { const e = s.log[i]; if (e.base === t) { e.cnt++; e.t = `${t} (×${e.cnt})`; if (s.report) { const ln = s.report.lines.find(x => x.base === t); if (ln) { ln.t = e.t; } else s.report.lines.push({ t: e.t, kind: kind || 'act', base: t }); } return; } }
      s.log.push({ d: s.day, h: s._eod ? W.day.wake : s.t, loc: s.main ? s.main.loc : undefined, t, base: t, cnt: 1, vis: vis !== false, kind: kind || 'act' }); if (s.report && vis !== false) s.report.lines.push({ t, kind: kind || 'act', base: t }); return;
    }
    s.log.push({ d: s.day, h: s._eod ? W.day.wake : s.t, loc: s.main ? s.main.loc : undefined, t, vis: vis !== false, kind: kind || 'act' }); if (s.log.length > 400) s.log.shift(); if (s.report && vis !== false) { s.report.lines.push({ t, kind: kind || 'act' }); if (kind === 'world') s.report.events++; } }
  function refreshEquip(m) {   // chỉ võ kỹ chủ động cần ô trang bị; công pháp bị động luôn bật
    m.lv = m.lv || {};
    const cap = equipSlots(m.rk);
    const eq = (m.equip || []).filter(x => m.skills.includes(x) && roleOf(x) === 'main');
    const rest = m.skills.filter(k => roleOf(k) === 'main' && !eq.includes(k)).sort((a, b) => affOf(b, m.wtype) - affOf(a, m.wtype));
    for (const k of rest) { if (eq.length >= cap) break; eq.push(k); }
    m.equip = eq.slice(0, cap);
  }
  const mainStats = s => statsOf(uOfMain(s.main, { hp: s.main.hp }));
  const vigF = x => 0.75 + 0.25 * clamp(x / 0.6, 0, 1);   // đủ từ 60% thanh trở lên; cạn thì còn 75%
  function combatStats(s) {   // chỉ số lúc chiến đấu: thể lực scale công, thủ, tốc độ; tâm lực scale nội công, chính xác, sắc bén
    const m = s.main, st = mainStats(s), bf = vigF(bodyNow(m) / bodyMax(m)), mf = vigF(mindNow(m) / mindMax(m));
    st.atk *= bf; st.def *= bf; st.spd *= 0.8 + 0.2 * bf; st.nc *= mf; st.acc *= 0.85 + 0.15 * mf; st.sharp = 1 + (st.sharp - 1) * mf; st.crit = clamp(W.combat.critBase + W.combat.critPer * (st.sharp - 1), 0, 0.65); return st;
  }
  // Công pháp k hiện đang cộng bao nhiêu chỉ số: so sánh chỉ số có và không có nó (công pháp chính chưa trang bị thì chưa có tác dụng)
  function fxText(k) {   // mô tả hiệu ứng nội công của công pháp
    return (W.skills[k].fx || []).map(e => {
      const ds = []; if (e.dmg) ds.push('+' + Math.round(e.dmg * 100) + '% sát thương'); if (e.pen) ds.push('+' + Math.round(e.pen * 100) + '% xuyên giáp'); if (e.red) ds.push('giảm ' + Math.round(e.red * 100) + '% sát thương nhận');
      if (e.debuff) ds.push((e.debuff.pct < 0 ? 'giảm ' : 'tăng ') + Math.round(Math.abs(e.debuff.pct) * 100) + '% ' + ({ spd: 'tốc độ', def: 'phòng ngự', atk: 'tấn công', acc: 'chính xác' }[e.debuff.stat] || e.debuff.stat) + ' kẻ địch mỗi tầng (tối đa ' + e.debuff.max + ' tầng, kéo dài ' + e.debuff.dur + ')'); if (e.dot) ds.push('thiêu đốt ' + (e.dot.pct * 100).toFixed(1) + '% máu mỗi nhịp mỗi tầng (tối đa ' + e.dot.max + ' tầng)');
      return (e.on === 'atk' ? 'Khi ra đòn, tiêu ' + e.cost + ' nội công' : 'Khi bị đánh, tiêu ' + e.cost + ' nội công') + ': ' + ds.join(', ');
    });
  }
  function skillEffect(m, k) {
    const on = roleOf(k) !== 'main' || m.equip.includes(k); if (!m.skills.includes(k) || !on) return { on: false, rows: [] };
    const m2 = Object.assign({}, m, { skills: m.skills.filter(x => x !== k), equip: m.equip.filter(x => x !== k) });
    const a = statsOf(uOfMain(m)), b = statsOf(uOfMain(m2)), rows = [];
    const P = (lab, key, pct) => { const d = a[key] - b[key]; if (Math.abs(d) < 1e-6) return; rows.push([lab, pct ? (d >= 0 ? '+' : '') + Math.round(d * 1000) / 10 + ' điểm %' : (d >= 0 ? '+' : '') + Math.round(d * 10) / 10 + (b[key] > 0 ? ' (' + (d >= 0 ? '+' : '') + Math.round(d / b[key] * 1000) / 10 + '%)' : ''), d]); };
    P('Máu tối đa', 'maxhp'); P('Công', 'atk'); P('Thủ', 'def'); P('Nội công', 'nc'); P('Tốc độ', 'spd'); P('Chính xác', 'acc'); P('Né tránh', 'eva'); P('Sắc bén (tỉ lệ chí mạng)', 'crit', true); P('Xuyên giáp', 'pen', true); P('Hút máu', 'ls', true);
    const fxr = fxText(k); return { on: true, rows, fx: fxr };
  }
  const charmOf = m => (W.origins[m.origin].charm || 40) + 3 * m.rk;
  function learn(s, id) {
    const m = s.main; if (m.skills.includes(id)) return false;
    const sm = synMul(m, id), mem = m.mem && m.mem[id]; m.skills.push(id); m.mastery[id] = m.mastery[id] || Math.round(5 * schAff(m, id)); if (mem) m.mastery[id] = Math.max(m.mastery[id], Math.round(mem.mas * 0.6)); m.lv = m.lv || {}; if (m.lv[id] == null) m.lv[id] = 0; checkLv(m); refreshEquip(m);
    L(s, `Lĩnh ngộ công pháp 【${W.skills[id].name}】.` + (mem ? ' Nhờ từng học qua, bạn nhớ lại một phần.' : '') + (sm < 0.9 ? ' Hệ này xung khắc với những gì bạn đã học nên tiến bộ chậm hơn.' : sm > 1.1 ? ' Hệ này hợp với những gì bạn đã học nên tiến bộ nhanh hơn.' : '')); return true;
  }
  // ---------- TIỂU CẢNH GIỚI (Sơ/Trung/Hậu kỳ) và BÌNH CẢNH
  const SUBN = ['Sơ kỳ', 'Trung kỳ', 'Hậu kỳ'];
  const tthr = (rk, sub) => 40 + 6 * rk + 8 * sub;                 // thiên tư đủ cao thì tự qua tiểu bình cảnh
  const capOf = m => W.realms[m.rk].need * ((m.sub || 0) + 1) / 3;   // công lực tối đa khi chưa qua bình cảnh
  const priceOf = (s, a) => Math.round(priceOf0(s, a) * ((a === 'tieu' || a === 'dai' || a === 'linh') ? tagFxMul(s.main, 'potMul') : 1));
  const pillName = (k, rk) => { const P_ = W.misc.pillTier; if (!P_) return W.misc[k].name; const i = clamp(rk == null ? 1 : rk, 0, P_[k].length - 1); return P_[k][i] + ' (' + P_.grade[i] + ')'; };
  const priceOf0 = (s, a) => a === 'tichcoc' ? W.misc.tichcoc.price : a === 'tulinh' ? Math.round(24 * Math.pow(1.5, s.main.rk)) : a === 'phacanh' ? Math.round(80 * Math.pow(1.8, s.main.rk)) : (W.potions.find(x => x.id === a) || {}).price;
  const trialFoe = s => ({ rk: s.main.rk, skills: [], weapon: Math.max(0, s.main.weapon - 1), pad: 1.15 });
  // ĐỘT PHÁ: đủ công lực thì dừng ở bình cảnh, người chơi phải chọn "Cố gắng đột phá" (tỉ lệ theo tư chất và số giờ chọn),
  // hoặc dùng đan / cơ duyên để chắc chắn. Không còn việc tự đột phá khi đạt mức công lực hay mỗi ngày gặp cơ duyên.
  const chanceBreak = (m, h) => {
    const dai = (m.sub || 0) >= 2, tal = clamp(m.talent == null ? 50 : m.talent, 0, 100);
    const base = (0.10 + 0.32 * tal / 100) * (dai ? 0.55 : 1 - 0.1 * (m.sub || 0));   // theo tư chất; đại cảnh giới khó hơn
    return clamp(base * (+h || 4) / 4 * (m.dao == null ? 1 : 0.8 + 0.2 * m.dao / 100), 0.02, 0.92);   // tỉ lệ tăng theo số giờ chọn (4 giờ = tỉ lệ gốc)
  };
  // CHÚ Ý THEO TỪNG NPC (n.att 0–100): đột phá cảnh giới gây chú ý nhiều, lĩnh ngộ công pháp lên tầng chỉ gây chú ý ít. Người ở gần, người quen, người tinh ý chú ý nhiều hơn;
  // tăng tiến dồn dập (nhiều lần trong 12 ngày) làm chú ý nhân lên; thể hiện càng lộ liễu càng bị chú ý. Chú ý phai dần, càng cao càng phai chậm, tùy tính cách.
  const ATT_GAIN = { tinh_mat: 1.5, hay_ghet: 1.2, tham: 1.2, hieu_thang: 1.3, ai_ky: 1.3, am_hiem: 1.2, nhan_tu: 0.8, da_nghi: 0.8, nong_nay: 0.9 };
  const ATT_SLOW = { hay_ghet: 0.5, tinh_mat: 0.55, tham: 0.6, hieu_thang: 0.6, am_hiem: 0.55, ai_ky: 0.65, nong_nay: 1.6, da_nghi: 1.5, khinh_nguoi: 1.4, hao_phong: 1.3 };
  function attend(s, amount, plain) {   // plain: chú ý nền hằng ngày do thể hiện thực lực, không tính là một bước tăng tiến
    const m = s.main; if (!m || !(amount > 0)) return;
    let recent = 0; if (!plain) { m.paceLog = (m.paceLog || []).filter(x => s.day - x.d <= 12); recent = m.paceLog.length; m.paceLog.push({ d: s.day, a: amount }); }
    const eff = effDelta(s), stanceK = eff <= -1 ? 0.3 : 1 + 0.3 * Math.max(0, eff), rush = 1 + 0.35 * Math.min(4, recent);
    for (const id in s.npcs) {
      const nn = s.npcs[id]; if (!nn.alive) continue;
      const near = npcWhere(s, id) === m.loc, known = nn.aff >= 25 || (m.rel && m.rel[id]) || (m.seen && m.seen[id]);
      const rel = near ? 1 : known ? 0.7 : nn.fac === 'trai' ? 0.15 : 0.4; let tg = 1; for (const k in ATT_GAIN) if (hasT(nn, k)) tg *= ATT_GAIN[k];
      nn.att = clamp((nn.att || 0) + amount * stanceK * rush * rel * Math.min(2, tg), 0, 100);
    }
  }
  function attDecay(s) {   // mỗi ngày phai bớt: chú ý càng cao phai càng chậm; tính cách quyết định độ dai
    for (const id in s.npcs) { const nn = s.npcs[id]; if (!nn.alive || !(nn.att > 0)) continue; let slow = 1; for (const k in ATT_SLOW) if (hasT(nn, k)) slow *= ATT_SLOW[k]; nn.att = Math.max(0, nn.att - 0.9 * clamp(slow, 0.25, 2.5) / (1 + nn.att / 25)); }
  }
  // CẢNH GIỚI THỂ HIỆN (m.shown): cái người khác biết về bạn. Chỉ tăng khi thực lực bị lộ: chủ động phát lực, giao thủ lúc đang phát lực, tin đồn từ người đã biết, khoe, thú thật. Không bao giờ giảm.
  const typicalStr = (rk, sub) => strongOf(statsOf({ rk, sub, skills: [], weapon: 0, hf: 1 }));
  function revealPower(s, why) {
    const m = s.main; if (!m) return; const sh = m.shown || (m.shown = { rk: m.rk, sub: m.sub || 0 }), before = sh.rk + sh.sub / 3, now = m.rk + (m.sub || 0) / 3;
    if (now <= before + 1e-9) return; const gap = now - before; if (sh.rk < m.rk) { sh.rk = m.rk; sh.sub = m.sub || 0; } else sh.sub = Math.max(sh.sub, m.sub || 0);
    const exceed = clamp(strengthOf(s) / typicalStr(m.rk, m.sub || 0), 1, 4);   // càng vượt trội so với người cùng cảnh giới (công pháp, vũ khí) thì lan truyền và chú ý càng mạnh
    attend(s, clamp(5 * (0.5 + gap * 3) * exceed, 3, 40), true); m.notice = clamp((m.notice || 0) + 3 * exceed, 0, 100);
    L(s, `Thực lực của bạn bị lộ (${why}): người trong thành xì xào bạn đã là ${W.realms[sh.rk].name}${m.rk < W.cap ? ', ' + SUBN[sh.sub].toLowerCase() : ''}.`, true, 'world');
  }
  function breakAttention(s, dai) {
    const m = s.main, eff = effDelta(s), hide = eff <= -1;
    for (const id in s.npcs) { const x = s.npcs[id]; if (!x.alive || x.svc) continue; if ((x.met || 0) >= 2 || x.aff >= 25) { const f = (hide ? 0.25 : 1) * (0.5 + trSum(x, 'tham', 'co_hoi', 'ai_ky', 'tinh_mat')); x.covX = (x.covX || 0) + (dai ? 12 : 5) * f; x.susX = (x.susX || 0) + (dai ? 8 : 3) * f; } }   // người đã quen biết bạn dễ nhận ra bạn đang tiến nhanh: thèm muốn và nghi ngờ tăng
    if (eff >= 1) { revealPower(s, 'đột phá'); return; }
    attend(s, (dai ? 6 : 2.5) * (hide ? 0.25 : 1), true);   // thu liễm hoặc bình thường: chỉ có động tĩnh chung, không ai biết bạn đã tới cảnh giới nào
    m.notice = clamp((m.notice || 0) + Math.round((dai ? 3 : 1) * (hide ? 0.25 : 1)), 0, 100);
    if (!hide) L(s, dai ? 'Trong thành có chút động tĩnh lạ, người tinh ý nghi có cao nhân vừa tiến bộ.' : 'Có chút khí tức lạ thoáng qua, ít ai để ý.', true, 'world');
  }
  function breakAttentionOld(s, dai) {
    const m = s.main, eff = effDelta(s), hide = eff <= -1;
    attend(s, dai ? 18 : 7);
    m.notice = clamp((m.notice || 0) + Math.round((dai ? 5 : 2) * (hide ? 0.25 : 1 + 0.4 * Math.max(0, eff))), 0, 100);   // thanh "bị để ý" chung chỉ còn là tín hiệu phụ
    if (!hide) L(s, dai ? 'Khí tức của bạn đổi hẳn: nhiều người trong thành bắt đầu để mắt tới bạn.' : 'Khí tức của bạn thay đổi, những người tinh ý bắt đầu chú ý.', true, 'world');
    const top = Object.values(s.npcs).filter(x => x.alive && (x.att || 0) >= 40 && (COVET_T.some(tt => hasT(x, tt)) || CHAL_T.some(tt => hasT(x, tt)))).length;
    if (top >= 2 && !hide) L(s, 'Bạn tiến bộ quá nhanh: vài người đã chú ý bạn rất kỹ, hãy giãn nhịp hoặc che giấu thực lực.', true, 'world');
  }
  function doBreak(s, how, kind) {   // kind: 'self' (tự nhờ năng lực) | 'pill' (đan) | 'opp' (cơ duyên)
    const m = s.main; m.sub = m.sub || 0; const dai = m.sub >= 2;
    if (s.sim) (s.brk = s.brk || []).push({ kind, rk0: m.rk, sub0: m.sub, day: s.day });
    if (!dai) {
      const oldHp = mainStats(s).maxhp; m.sub++;
      m.pw = Math.max(m.pw, W.realms[m.rk].need * m.sub / 3);
      m.mind = Math.min(mindMax(m), mindNow(m) + mindMax(m) / 3); m.body = Math.min(bodyMax(m), bodyNow(m) + bodyMax(m) / 3);   // đột phá tiểu cảnh giới: hồi 1/3 các thanh (đại cảnh giới thì đầy)
      { const ms = mainStats(s).maxhp; m.hp = Math.min(ms, m.hp + (ms - oldHp) + ms / 3); }
      L(s, `Qua bình cảnh nhỏ (${how}). Tiến vào 【${W.realms[m.rk].name} — ${SUBN[m.sub]}】.`, true, 'world');
    } else {
      const old = mainStats(s).maxhp; m.pw = 0; m.rk++; m.sub = 0; m.simPw = 0;
      if ((m.tulinh || 0) + (m.phac || 0) > 0) { m.junkPills = (m.junkPills || 0) + (m.tulinh || 0) + (m.phac || 0); m.tulinh = 0; m.phac = 0; L(s, 'Đan đột phá của cảnh giới cũ không còn đủ dược lực với cảnh giới mới (cần loại đan khác).', true, 'world'); } checkLv(m); refreshEquip(m);
      m.cond = 'sung'; m.condD = 6; m.hp += mainStats(s).maxhp - old;
      m.mind = mindMax(m); m.body = bodyMax(m);   // đột phá đại cảnh giới: tinh thần và thể chất xung mãn
      L(s, `Đột phá (${how})! Nay đạt 【${W.realms[m.rk].name}】.`, true, 'world');
    }
    breakAttention(s, dai);
  }
  function gates(s) {
    const m = s.main; m.sub = m.sub || 0;
    if (m.rk >= CAP) { m.pw = Math.min(m.pw, W.realms[m.rk].need); return; }
    const cap = capOf(m); if (m.pw < cap - 1e-9) return;
    m.pw = cap;
    if (m.blkDay !== s.day) { m.blkDay = s.day; L(s, `Công lực đã đầy (${SUBN[m.sub]}): hãy chọn "Cố gắng đột phá" (tỉ lệ theo tư chất và số giờ bạn dành ra), hoặc dùng ${m.sub < 2 ? pillName('tulinh', m.rk) : pillName('phacanh', m.rk)} để chắc chắn.`, true, 'world'); }
  }
  function gainPw(s, amt, raw, mode) {   // mode: 'tinh' (tĩnh tọa) | 'vo' (luyện võ) | khác: nguồn phụ
    const m = s.main;
    if (m.hungry > 0 && !raw) amt *= 0.6;
    if (!raw) {
      amt *= W.pace.pw * daoF(m);
      const x = xinFa(m, mode === 'vo' ? 'vo' : 'tinh').T;   // tâm pháp quyết định tốc độ hấp thụ tu vi
      amt *= mode === 'tinh' ? x : mode === 'vo' ? x * (1 + 0.8 * W.weapons[m.weapon || 0].atk) : Math.sqrt(x);   // luyện võ còn scale theo vũ khí đang dùng
      if (mode === 'vo' && m.skills.length) for (const k of m.skills) addMas(m, k, 3.6 / m.skills.length);   // luyện võ tăng thuần thục đều cho mọi công pháp nhưng dàn trải
    }
    m.pwTotal += amt; m.pw += amt; gates(s, true);
  }
  function stuckText(s) {
    const m = s.main; if (m.rk >= CAP || m.pw < capOf(m) - 0.5) return '';
    return (m.sub || 0) < 2 ? ' (đang vướng bình cảnh nhỏ: công lực không tăng thêm cho đến khi qua)' : ' (chạm bình cảnh đại cảnh giới: cần cơ duyên / Phá cảnh đan)';
  }
  // ---------- THIÊN ĐẠO: kẻ đi quá nhanh sẽ bị nhắm tới
  const HOSTILE = ['boss', 'nhi_dau', 'quan_su', 'tlh_bang', 'tlh_dau', 'tieu_dau'];
  function strengthOf(s) {
    const m = s.main, R = W.realms[m.rk], st = mainStats(s), f = Math.min(1, m.pw / R.need);
    return Math.sqrt(st.maxhp * st.atk) * (1 + 0.5 * f);
  }
  // Trong mô phỏng: số ngày trôi qua và việc bạn mạnh lên so với lúc bắt đầu chỉ làm KHÍ VẬN tụt dần (-1 mỗi ngày, -50 × mức mạnh lên). Không đụng tới NPC hay thông tin.
  // Khí vận thấp làm mọi việc cần may rủi kém thành công hơn và dễ bị phục kích hơn.
  function heavenTick(s) { if (!s.sim) return; s.side = true; try { heavenTick0(s); } finally { s.side = false; } }
  function heavenTick0(s) {
    const m = s.main; if (!m || s.ended || !s.sim || !s.baseStr) return;
    const A = Math.max(0, strengthOf(s) / s.baseStr - 1.15);
    s.heavenPeak = Math.max(s.heavenPeak || 0, A);
    const rel = Math.max(0, s.day - (s.simDay0 || s.day)), pmax = 0.5 * (55 - 3 * (s.simRk || 0));   // parabol: càng về cuối càng tụt nhanh; cảnh giới cao thì nới (độ sâu tối đa dài hơn)
    const G = 3, dm = Math.max(1, (s.simDmax || 18) - G), rg = Math.max(0, rel - G);   // 3 ngày đầu của mô phỏng luôn khớp thực tại: chưa trừ khí vận, chưa xáo trộn
    s.luckPen = rel <= G ? 0 : Math.min(pmax + 10, pmax * Math.pow(rg / dm, 2) + 25 * A);
    s.div = 0.5 * Math.pow(clamp(s.luckPen / (pmax + 10), 0, 1), 2);   // mức xáo trộn so với thực tại bám theo đường parabol khí vận
    if (s.div > 0) for (const id in s.npcs) { const n = s.npcs[id]; if (n.alive) { n.pw *= 1 + (rnd(s) - 0.5) * 0.1 * s.div; n.morale = clamp(n.morale * (1 + (rnd(s) - 0.5) * 0.08 * s.div), 0.6, 1.4); } }
    if (luckOf(s) < 50) {   // xui thì dễ gây thù chuốc oán
      for (const id in s.npcs) { const n = s.npcs[id]; if (n.alive) n.aff = clamp(n.aff - (50 - luckOf(s)) * 0.02, -100, 100); }
      for (const id of HOSTILE) { const n = s.npcs[id]; if (n && n.alive) n.morale = Math.min(1.4, n.morale + (50 - luckOf(s)) * 0.002); }
    }
    if (badRoll(s, (0.005 + 0.05 * A) * clamp(1 + 0.25 * effDelta(s), 0.4, 1.6))) {
      const strong = rnd(s) < Math.min(0.5, A * 0.6), foe = { rk: Math.max(0, Math.min(m.rk + (strong ? (A > 0.9 ? 1 : 0) : -1), 11)), skills: [], weapon: m.rk >= 3 ? 1 : 0, pad: 1 + A * 0.2 };
      L(s, 'Vận rủi dồn dập: một toán sát thủ lạ mặt phục kích bạn giữa đường.', true, 'world');
      const r = duel(s, foe, true);
      if (r.win) { m.hp = Math.max(m.hp, 0.5 * mainStats(s).maxhp); L(s, 'Bạn đánh lui bọn chúng, nhưng không ai biết ai thuê chúng.', true, 'world'); }
      else die(s, 'Bạn chết trong một cuộc phục kích không rõ lai lịch, như thể trời cao không dung kẻ nhìn thấy quá nhiều.');
    }
  }

  function setKnown(s, key, val, truth, conf) {   // cập nhật trực tiếp; nếu giá trị đổi thì giữ lại giá trị cũ trong "prev"
    const o = s.main.known[key], e = { val, truth, conf, day: s.day, h: s._eod ? W.day.wake : s.t, st: 'now' };
    if (o && String(o.val) !== String(val)) e.prev = (o.prev || []).concat([{ val: o.val, day: o.day }]).slice(-3);
    s.main.known[key] = e;
  }
  // Ngày xảy ra của một tin (null nếu không gắn ngày)
  function knownWhen(k, v) { if (k.startsWith('hunt_')) return +v; if (k.startsWith('stash_')) { const p = String(v).split('|'); return +p[3] || (+p[1] + 4); } if (k === 'assault_day' || k.startsWith('haz_') || k.startsWith('enc_')) return +v; if (k.startsWith('mkt_')) { const p = mktParse(v); return p.day || p.from + 10; } return null; }
  // "Tin hiện tại": qua ngày hoặc sau mô phỏng thì rà lại. Tin quá ngày → 'past'; mối hiềm khích nguôi → 'gone'. Tin cũ không bị xóa, chỉ chuyển sang vùng "đã qua / không còn đúng".
  function refreshKnown(s) {
    const m = s.main; if (!m || s.sim) return;
    for (const k in m.known) {
      const e = m.known[k]; if (e.st === 'gone' || e.st === 'past') continue;
      if (k.startsWith('enc_')) { const st = s.enc[k.slice(4)]; if (st && st.st === 'done' && st.gone) { e.st = 'gone'; e.od = s.day; e.why = 'mối hiềm khích đã nguôi, chuyện không xảy ra'; continue; } }
      const w = knownWhen(k, e.val); if (w != null && w < s.day) { e.st = 'past'; e.od = s.day; }
    }
  }
  function noteSeen(s, key, val, vis) { if (s.sim) s.seen[key] = { val, vis, d: s.day, h: s._eod ? W.day.wake : s.t }; }

  // ---------- THÂN PHẬN (tags) và tương tác giữa các thân phận
  const playerTags = m => { const t = (W.origins[m.origin].tags || []).slice(); if (m.job && !t.includes('quan_lai')) t.push('quan_lai'); if (m.joined && !t.includes('son_tac')) t.push('son_tac'); if (m.rk >= 3 && !t.includes('vo_nhan')) t.push('vo_nhan'); return t; };
  const tagFxMul = (m, key) => playerTags(m).reduce((a, tg) => a * (((W.tagFx[tg] || {})[key]) != null ? W.tagFx[tg][key] : 1), 1);
  const tagFxSum = (m, key) => playerTags(m).reduce((a, tg) => a + (((W.tagFx[tg] || {})[key]) || 0), 0);
  const tagRelPair = (a, b) => { const R = W.tagRel, v = R[a + '|' + b] != null ? R[a + '|' + b] : R[b + '|' + a]; return v || 0; };
  const tagRel = (A_, B_) => { let v = 0; for (const a of A_ || []) for (const b of B_ || []) v += tagRelPair(a, b); return clamp(v, -1, 1); };
  const tagRelMain = (s, n) => (s.main && n) ? tagRel(playerTags(s.main), n.tags || []) : 0;   // dương: thân phận hợp nhau, âm: khắc nhau
  const loanMax = m => Math.max(0, 60 + tagFxSum(m, 'loan'));
  const loanRate = m => { let r = W.market.loanRate; for (const tg of playerTags(m)) { const x = (W.tagFx[tg] || {}).loanRate; if (x != null) r = Math.min(r, x); } return r; };
  function mktLimit(s, id) {   // lượng hàng chợ bán được cho bạn mỗi ngày: giá cao thì hàng khan, có xu hướng tăng hoặc giảm dần theo ngày; đã bán tin giá cho người khác thì họ cạnh tranh
    const cf = s.sched.mktCfg[id], base = W.market.supply[id] || 80, mult = mktMult(s, id, s.day), trend = 1 + (cf.trend || 0) * 0.015 * s.day;
    let v = base / Math.max(0.6, mult) * Math.max(0.4, trend); if ((s.main.soldMkt || {})[id]) v *= 0.7;
    return Math.max(2, Math.round(v));
  }
  // ---------- LAN TRUYỀN ẢNH HƯỞNG (3 bước, suy giảm)
  function impact(s, src, mag, label) {
    if (s.main && s.npcs[src]) s.npcs[src].met = (s.npcs[src].met || 0) + 1;
    const sneak = s.main && s.main.origin === 'mo_coi' ? 0.7 : 1;
    if (s.main) { const cf = 0.7 + 0.6 * charmOf(s.main) / 100; mag = mag > 0 ? mag * cf : mag / cf; }
    { const lf = 0.75 + 0.5 * luckOf(s) / 100; mag = mag > 0 ? mag * lf : mag / lf; }
    if (s.main && mag > 0) mag *= 1 + 0.08 * effDelta(s);   // thể hiện mạnh thì dễ được nể trọng, tỏ ra yếu thì bị xem nhẹ
    const seen = { [src]: 1 }; let fr = [[src, mag * sneak]]; const changes = [];
    for (let h = 0; h < 3; h++) {
      const nx = [];
      for (const [id, m] of fr) {
        const n = s.npcs[id]; if (!n || !n.alive) continue;
        let dl = m * 10; if (h === 0 && dl > 0 && hasT(n, 'ai_ky')) dl *= 1.3;
        { const tr = tagRelMain(s, n); if (h === 0 && s.main && tr) dl *= dl > 0 ? 1 + 0.25 * tr : 1 - 0.25 * tr; }   // thân phận hợp nhau thì dễ thân, khắc nhau thì khó
        if (h === 0 && dl > 0) { if (hasT(n, 'da_nghi')) dl *= 0.6; if (hasT(n, 'hao_phong')) dl *= 1.15; if (hasT(n, 'trong_nghia') && /Giúp/.test(label || '')) dl *= 1.5; }
        if (dl > 0) { const a = n.affD && n.affD.d === s.day ? n.affD.v : 0; dl = Math.min(dl, Math.max(0, 15 - a)); n.affD = { d: s.day, v: a + dl }; }
        n.aff = clamp(n.aff + dl, -100, 100); n.morale = clamp(n.morale + m * 0.08, 0.6, 1.4);
        if (h > 0) changes.push([id, m]);
        for (const [j, w] of ADJ[id] || []) { const mm = m * 0.5 * w * (0.8 + 0.4 * ((s.npcs[id] && s.npcs[id].charm) || 50) / 100) * (1 + 0.3 * tagRel((s.npcs[id] || {}).tags, (s.npcs[j] || {}).tags)); if (Math.abs(mm) > 0.12 && !seen[j]) { seen[j] = 1; nx.push([j, mm]); } }
      }
      fr = nx;
    }
    changes.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    for (const [id, m] of changes.slice(0, 2)) if (Math.abs(m) >= 0.2) s.chain.push({ d: s.day, t: `${label} → ${s.npcs[id].name} ${m > 0 ? 'có thiện cảm hơn' : 'bực bội hơn'} (lan ${m > 0 ? '+' : ''}${m.toFixed(2)})` });
  }

  // ---------- HÀNH ĐỘNG THỰC TẠI
  const A = {};
  const def = (id, loc, name, ok, run, more) => { A[id] = Object.assign({ id, loc, name, ok, run }, more || {}); };
  const need = s => W.realms[s.main.rk].need;
  const isDaolu = s => !!(s.main.rel && s.main.rel.y_nu === 'daolu' && s.npcs.y_nu.alive);
  const unitOf = (s, id) => {
    const n = s.npcs[id], mas = {}; for (const k of n.skills) mas[k] = clamp(55 + 12 * n.rk + 40 * (schAff(n, k) - 1), 30, 100);   // NPC cảnh giới càng cao càng lĩnh ngộ sâu
    const lvm = {}; for (const k of n.skills) lvm[k] = Math.min(skMax(k), n.rk);
    return { npcId: id, rk: n.rk, skills: n.skills, wtype: n.wt || 'quyen', pf: n.pf || 1, lv: lvm, weapon: n.wpn != null ? n.wpn : (n.rk >= 4 ? 3 : n.rk >= 3 ? 2 : n.rk >= 2 ? 1 : 0), hf: condF(n.cond), mastery: mas };
  };
  // Nhìn khí thế đối thủ trước khi quyết định đánh hay không: thấy cảnh giới và mức mạnh yếu tương đối so với bạn (không thấy công pháp)
  function foeBrief(s, foe, who) {
    const a = mainStats(s), b = statsOf(foe), r = Math.sqrt(b.maxhp * b.atk) / Math.max(1, Math.sqrt(a.maxhp * a.atk));
    const w = r < 0.6 ? 'yếu hơn bạn nhiều' : r < 0.9 ? 'yếu hơn bạn' : r < 1.15 ? 'ngang sức bạn' : r < 1.6 ? 'mạnh hơn bạn' : 'mạnh hơn bạn rất nhiều';
    return ` [Nhìn khí thế ${who}: ${W.realms[foe.rk].name}, ${w}.]`;
  }
  const shareSkill = (s, n) => n.aff >= 70 && (hasT(n, 'chinh_truc') || hasT(n, 'nhan_tu') || hasT(n, 'trong_nghia') || hasT(n, 'hao_phong') || hasT(n, 'thuong_de_tu'));   // chỉ người rất thân và tính cách cởi mở mới báo cho bạn biết họ học được công pháp mới
  const markSeen = s => { const m = s.main; if (!m) return; m.seen = m.seen || {}; for (const id in W.routes) { const n = s.npcs[id]; if (n && n.alive && npcWhere(s, id) === m.loc) { const o = m.seen[id] || {}; o.rk = n.rk; o.day = s.day; m.seen[id] = o; } } };
  const markFought = (s, id) => { const m = s.main, n = s.npcs[id]; if (!n) return; m.seen = m.seen || {}; const st = statsOf(unitOf(s, id)), o = m.seen[id] || {}; o.rk = n.rk; o.day = s.day; o.skills = n.skills.slice(); o.fightDay = s.day; o.st = { maxhp: Math.round(st.maxhp), atk: Math.round(st.atk * 10) / 10, def: Math.round(st.def * 10) / 10, spd: Math.round(st.spd * 100) / 100 }; m.seen[id] = o; };
  const mk = (rk, skills, weapon) => ({ rk, skills: skills || [], weapon: weapon || 0 });

  function learnPower(s, id) {   // giao thủ với bạn mà còn sống thì biết thực lực thật; bạn đang phát lực thì lộ ra ngoài, còn không thì họ có thể đồn
    const m = s.main, x = s.npcs[id]; if (!m || !x || !x.alive || s.sim === undefined) return; x.knowRk = Math.max(x.knowRk == null ? -1 : x.knowRk, m.rk);
    if (effDelta(s) >= 1) revealPower(s, 'giao thủ với ' + x.name); else if ((m.shown || { rk: m.rk }).rk < m.rk) x.leak = true;
  }
  function duel(s, foe, lethal, foeId, o) {
    const sp = o && o.spar ? 0.3 : 1;
    const m = s.main;
    if (lethal) autoPotion(m);
    const a = combatStats(s), b = statsOf(foe); a.crit = Math.min(0.75, Math.max(0, a.crit + (luckOf(s) - 50) / 400 + 0.04 * Math.max(0, -effDelta(s)))); const r = fight(a, b, s);
    if (foeId === 'boss') noteSeen(s, 'boss_skill', 'kim_chung', 0.9);
    if (foe.npcId && !s.sim) markFought(s, foe.npcId);   // giao thủ rồi mới biết công pháp và chỉ số của họ
    const ratio = clamp(Math.sqrt(b.maxhp * b.atk) / Math.max(1, Math.sqrt(a.maxhp * a.atk)), 0.4, 2.5);   // đối thủ càng mạnh thì tăng thuần thục càng nhiều
    const trainMas = pts => { if (!m.equip.length) return; const before = m.equip.map(k => m.mastery[k] || 0); for (const k of m.equip) addMas(m, k, pts); const k0 = m.equip[0], d0 = Math.round((m.mastery[k0] || 0) - before[0]); if (d0 >= 1) L(s, 'Chiến đấu giúp bạn thuần thục hơn: 【' + W.skills[k0].name + '】 +' + d0 + '%.'); };
    if (r.win === 'a') { m.hp = r.a; const used = autoPotion(m); trainMas(1.2 + 1.8 * ratio); daoAdd(m, sp * (1 + 2 * Math.min(1.5, ratio))); if (foe.npcId) { daoAdd(s.npcs[foe.npcId], -5 * sp); learnPower(s, foe.npcId); } return { win: true, used }; }
    if (lethal) { m.hp = 0; return { win: false }; }
    trainMas(1 * ratio); m.hp = Math.max(1, Math.round(m.hp * 0.3)); daoAdd(m, -7 * sp); if (foe.npcId) { daoAdd(s.npcs[foe.npcId], 3 * sp); learnPower(s, foe.npcId); } return { win: false, fled: true };
  }

  def('luyen_cong', 'nha', 'Tĩnh tọa luyện công', () => null, (s, arg) => {
    const m = s.main, h = +(arg || 4), tired = Math.max(0.3, s.curEf || 1), song = isDaolu(s) ? 1.1 : 1, g = need(s) / 20 * (h / 16) * (0.7 + 0.6 * goodU(s)) * (0.6 + (m.talent || 60) / 150) * song * condF(m.cond) * tired;
    gainPw(s, g, false, 'tinh'); for (const k of m.equip) addMas(m, k, h / 7);   // công pháp thành thục nhanh hơn
    return `Luyện công ${h} giờ, công lực +${g.toFixed(1)}${m.hungry > 0 ? ' (đang đói nên kém hiệu quả)' : ''}${tired < 1 ? ' (đã hơi mệt, hiệu quả giảm)' : ''}${song > 1 ? ' (song tu cùng đạo lữ)' : ''}${m.cond === 'benh' ? ' (đang bệnh)' : ''}.${stuckText(s)}`;
  }, { args: ['2', '4', '8'], argLabel: a => a + ' giờ' });
  def('dieu_tuc', 'nha', 'Điều tức, tĩnh dưỡng tâm cảnh (làm được ở bất cứ đâu)', () => null, s => {
    const m = s.main; gainPw(s, need(s) / 60 * 0.25, false, 'tinh'); for (const k of m.equip) addMas(m, k, 0.5); daoAdd(m, W.daoFx.rest);
    return 'Điều tức vài giờ: tâm cảnh bình ổn, thân thể thư giãn. Tâm lực và thể lực đều hồi lại một phần.';
  }, { anywhere: true });
  def('lam_thue', 'cho', 'Làm thuê khuân vác', () => null, (s, arg) => {
    const m = s.main, h = +(arg || 4), g = gm(s, (9 + goodU(s) * 8 + m.rk * 2.6) * W.pace.gold * (h / 16) * (s.curEf || 1), 'lam_thue'); m.gold += g; return `Làm thuê ở chợ ${h} giờ, được ${g} bạc.`;
  }, { args: ['2', '4', '8'], argLabel: a => a + ' giờ' });
  def('dung_dan', 'nha', 'Dùng đan dược trong túi đồ', (s, a) => {
    const m = s.main;
    if (a === 'tichcoc') return !(m.dan > 0) ? 'Không có ' + W.misc.tichcoc.name : m.fast > 0 ? 'Đang tích cốc rồi' : null;
    const p = W.potions.find(x => x.id === a); if (!p) return 'Sai loại';
    if (!(m.potions[a] > 0)) return 'Không có ' + p.name;
    return m.hp >= mainStats(s).maxhp - 0.5 ? 'Máu đang đầy' : null;
  }, (s, a) => {
    const m = s.main;
    if (a === 'tichcoc') { m.dan--; m.fast = W.misc.tichcoc.days; m.hungry = 0; return `Bạn nuốt ${W.misc.tichcoc.name}: ${W.misc.tichcoc.days} ngày không cần ăn uống.`; }
    const p = W.potions.find(x => x.id === a), mx = mainStats(s).maxhp; m.potions[a]--; const h0 = m.hp; m.hp = Math.min(mx, m.hp + p.heal);
    return `Bạn dùng ${p.name}, hồi ${Math.round(m.hp - h0)} máu (${Math.round(m.hp)}/${Math.round(mx)}).`;
  }, { args: ['tieu', 'dai', 'linh', 'tichcoc'], argLabel: (a, s) => a === 'tichcoc' ? W.misc.tichcoc.name + (s ? ' (còn ' + (s.main.dan || 0) + ')' : '') : (() => { const p = W.potions.find(x => x.id === a); return p.name + (s ? ' (còn ' + (s.main.potions[a] || 0) + ', hồi ' + p.heal + ')' : ''); })(), anywhere: true });
  def('qua_dem', 'nha', 'Nghỉ qua đêm (sang ngày mới)', () => null, s => { s.main.streak = 0; return 'Bạn đi nghỉ. Một ngày nữa trôi qua.'; }, { rest: true });
  const BUYKEY = ['tichcoc', 'tulinh', 'phacanh'];
  def('mua_dan', 'cho', 'Mua đan dược', (s, arg) => {
    const m = s.main;
    if ((arg === 'tulinh' || arg === 'phacanh') && m.rk >= CAP) return 'Đã tới giới hạn vùng, không cần';
    const pr = priceOf(s, arg); return pr == null ? 'Sai loại' : m.gold < pr ? `Thiếu ${pr} bạc` : null;
  }, (s, arg) => {
    const m = s.main, pr = priceOf(s, arg), q = s.qty || null, nbuy = Math.max(1, Math.min(q || 1, Math.floor(m.gold / pr)));   // q: số lượng người chơi nhập; không nhập thì mua như cũ
    if (arg === 'tichcoc') { m.gold -= pr * nbuy; m.dan += nbuy; return `Mua ${nbuy} ${W.misc.tichcoc.name} (mỗi viên đủ ${W.misc.tichcoc.days} ngày không cần ăn).`; }
    if (arg === 'tulinh') { m.gold -= pr * nbuy; m.tulinh += nbuy; gates(s, false); return `Mua ${nbuy} ${pillName('tulinh', m.rk)} (giúp qua bình cảnh nhỏ ở cảnh giới này).`; }
    if (arg === 'phacanh') { m.gold -= pr * nbuy; m.phac += nbuy; gates(s, false); return `Mua ${nbuy} ${pillName('phacanh', m.rk)} (giúp qua bình cảnh đại cảnh giới).`; }
    const p = W.potions.find(x => x.id === arg); const cnt = Math.min(q || (arg === 'tieu' ? 3 : 1), Math.floor(m.gold / p.price));
    m.gold -= cnt * p.price; m.potions[arg] += cnt; return `Mua ${cnt} ${p.name}.`;
  }, { qty: true, args: [...W.potions.map(p => p.id), ...BUYKEY], argLabel: (a, s) => { const pr = s ? priceOf(s, a) : '?'; if (BUYKEY.includes(a)) return `${s && a !== 'tichcoc' ? pillName(a, s.main.rk) : W.misc[a].name} (${pr} bạc${a === 'tichcoc' ? ', đủ ' + W.misc.tichcoc.days + ' ngày không cần ăn' : ''})`; const p = W.potions.find(x => x.id === a); return `${p.name} (${p.price} bạc)`; } });
  def('thu_thach', 'vo_quan', 'Thử luyện sinh tử (tìm cơ duyên để đột phá đại cảnh giới)', s => {
    const m = s.main;
    if (m.rk >= CAP) return 'Đã tới giới hạn vùng';
    if ((m.sub || 0) < 2 || m.pw < capOf(m) - 0.5) return 'Chỉ khi chạm bình cảnh đại cảnh giới (Hậu kỳ, công lực đầy)';
    if (m.opp > 0) return 'Đã nắm cơ duyên rồi'; return null;
  }, s => {
    const m = s.main, r = duel(s, trialFoe(s), false);
    if (r.win) { m.opp++; gates(s, false); return 'Vượt qua thử luyện sinh tử, ngộ ra cơ duyên.'; }
    return 'Thất bại trong thử luyện, bị thương nặng và rút lui.';
  });
  def('dot_pha', 'nha', 'Cố gắng đột phá', s => {
    const m = s.main; if (m.rk >= CAP) return 'Đã tới giới hạn vùng';
    if (m.pw < capOf(m) - 0.5) return 'Công lực chưa đầy, chưa thể đột phá'; return null;
  }, (s, arg) => {
    const m = s.main, h = +(arg || 4), dai = (m.sub || 0) >= 2; let kind = null, how = null;
    if (!dai && m.tulinh > 0) { m.tulinh--; kind = 'pill'; how = `dùng ${pillName('tulinh', m.rk)}`; }
    else if (dai && m.opp > 0) { m.opp--; kind = 'opp'; how = 'nhờ cơ duyên'; }
    else if (dai && m.phac > 0) { m.phac--; kind = 'pill'; how = `dùng ${pillName('phacanh', m.rk)}`; }
    else if (lrnd(s) < chanceBreak(m, h)) { kind = 'self'; how = 'tự đột phá nhờ nỗ lực và tư chất'; }
    if (!how) return `Bạn tĩnh tọa cố gắng đột phá ${h} giờ nhưng chưa thành (tỉ lệ mỗi lần khoảng ${Math.round(chanceBreak(m, h) * 100)}%). Hãy thử lại.`;
    doBreak(s, how, kind); return '';
  }, { args: ['2', '4', '8'], argLabel: (a, s) => { const m = s && s.main; if (!m) return a + ' giờ'; const sure = (m.sub || 0) < 2 ? m.tulinh > 0 : (m.opp > 0 || m.phac > 0); return a + ' giờ' + (sure ? ' (dùng đan/cơ duyên: chắc chắn)' : ' (tỉ lệ ~' + Math.round(chanceBreak(m, +a) * 100) + '%)'); } });
  def('buon_hang', 'cho', 'Buôn hàng nhỏ (vốn 100 bạc)', s => s.main.gold < 100 ? 'Thiếu 100 bạc vốn' : null, s => {
    const m = s.main, g = gm(s, 100 * (0.1 + 0.3 * goodU(s) * (s.city.prosperity / 60)) * W.pace.gold, 'buon_hang'); m.gold += g;
    return `Buôn một chuyến hàng nhỏ, lãi ${g} bạc.`;
  });
  const hocvoFee = s => 10 + 4 * s.main.rk;   // học phí mỗi buổi ở võ quán
  def('hoc_vo', 'vo_quan', 'Học võ ở võ quán', s => s.main.rk >= 3 ? 'Võ quán không còn gì dạy được bạn' : s.main.gold < hocvoFee(s) ? `Thiếu ${hocvoFee(s)} bạc học phí` : null, s => {
    const m = s.main, ef = Math.max(0.4, s.curEf || 1), fee = hocvoFee(s); m.gold -= fee; m.study.vq++;
    // công lực mỗi buổi (6 giờ) khoảng gấp rưỡi luyện công cùng số giờ (đổi lại phải mất học phí)
    const p0 = m.pwTotal; gainPw(s, need(s) / 20 * (6 / 16) * (0.7 + 0.6 * goodU(s)) * (0.6 + (m.talent || 60) / 150) * condF(m.cond) * ef, false, 'vo'); const g = m.pwTotal - p0;   // luyện võ: tu vi nhân tâm pháp (có độ hợp vũ khí) và vũ khí đang dùng
    s.npcs.vo_quan_chu.aff += 4;
    let t = `Học võ cùng Lôi Chấn Sơn (buổi ${m.study.vq}), học phí ${fee} bạc, công lực +${g.toFixed(1)}.`;
    if (m.study.vq === 3) learn(s, 'tho_quyen'); if (m.study.vq === 7) learn(s, 'thiet_bo');
    impact(s, 'vo_quan_chu', 0.3, 'Siêng học ở võ quán'); return t;
  });
  def('ti_thi', 'vo_quan', 'Tỉ thí với Lôi Tiểu Hổ', s => s.main.rk < 1 ? 'Cần cường tráng trở lên' : null, s => {
    const r = duel(s, unitOf(s, 'de_tu'), false, null, { spar: 1 }), m = s.main;
    if (r.win) { gainPw(s, need(s) / 20 / 16 * 8 * 1.3, false, 'vo'); m.gold += 10 * W.pace.gold; return 'Tỉ thí thắng Tiểu Hổ, được chỉ điểm thêm.'; }
    return 'Thua Tiểu Hổ, bị thương và rút lui.';
  });
  def('phu_y', 'y_quan', 'Phụ việc ở y quán', () => null, s => {
    const m = s.main; m.study.yq++; m.potions.tieu++; s.npcs.y_su.aff += 4; impact(s, 'y_su', 0.3, 'Giúp việc y quán');
    if (m.study.yq === 4) learn(s, 'duong_sinh'); return 'Giã thuốc cả ngày, được tặng 1 viên Tiểu hồi huyết đan.';
  });
  def('tho_ren', 'lo_ren', 'Phụ việc đập sắt', () => null, s => {
    const m = s.main, g = gm(s, (9 + 2 * m.rk) * W.pace.gold * (s.curEf || 1), 'tho_ren'); m.gold += g; m.study.lr++; s.npcs.tho_ren.aff += 5;
    if (m.study.lr === 4) learn(s, 'pha_giap'); return `Đập sắt cùng Cố Thiết Chùy, kiếm ${g} bạc.` + (m.study.lr === 4 ? ' Lão truyền cho Phá Giáp Thương.' : '');
  });
  def('cam_vu_khi', 'nha', 'Cầm vũ khí khác trong túi', (s, a) => a === s.main.wtype ? 'Đang cầm loại này' : armsOf(s.main)[a] == null ? 'Bạn không có loại này' : null, (s, a) => {
    const m = s.main; m.arms = Object.assign(m.arms || {}, { [m.wtype || 'quyen']: m.weapon }); m.wtype = a; m.weapon = m.arms[a] || 0; refreshEquip(m); const mk_ = m.equip.find(k => roleOf(k) === 'main');
    return `Bạn cầm 【${wname(a, m.weapon)}】.${mk_ ? ` Độ hợp với 【${W.skills[mk_].name}】: ${Math.round(affOf(mk_, a) * 100)}%.` : ''}`;
  }, { anywhere: true, args: [], argsFn: s => Object.keys(armsOf(s.main)).filter(x => x !== s.main.wtype), argLabel: a => W.weaponTypes[a] });
  def('ren_vu_khi', 'lo_ren', 'Rèn/nâng cấp vũ khí', s => {
    const m = s.main; if (m.weapon >= 4) return 'Đã tối đa'; const c = W.weapons[m.weapon + 1].cost, gd = Math.round(c.gold * tagFxMul(m, 'weaponMul'));
    return m.gold < gd ? `Thiếu ${gd} bạc` : m.ore < c.ore ? `Thiếu ${c.ore} quặng` : null;
  }, s => { const m = s.main, c = W.weapons[m.weapon + 1].cost; m.gold -= Math.round(c.gold * tagFxMul(m, 'weaponMul')); m.ore -= c.ore; m.weapon++; return `Nhận 【${wname(m.wtype, m.weapon)}】.`; });
  def('dao_mo', 'mo', 'Đào quặng ở mỏ cũ', s => s.main.rk < 1 ? 'Cần cường tráng trở lên' : null, s => {
    const m = s.main; const g = Math.max(1, Math.round((1 + (lrnd(s) < 0.5 ? 1 : 0)) * 2 * (s.curEf || 1))); m.ore += g; m.mined++; let t = `Đào được ${g} quặng.`;
    if (badRoll(s, 0.25)) {
      const r = duel(s, mk(2, []), false);
      if (r.win) { m.kills++; s.bandit.members--; s.bandit.grudge++; const lg = Math.round(lootOf(s, { rk: 2, greed: 0.5 }) * 0.5); m.gold += lg; t += ` Gặp lâu la thám mỏ, hạ gục và lục được ${lg} bạc.`; impact(s, 'boss', -0.3, 'Hạ lâu la ở mỏ'); s.npcs.boss.gp = Math.max(0, (s.npcs.boss.gp || 0) - 8); }
      else t += ' Gặp lâu la thám mỏ, bị đánh chạy.';
    }
    if (m.mined >= 6 && !m.skills.includes('huyet_ma') && lrnd(s) < 0.06) { learn(s, 'huyet_ma'); t += ' Phát hiện di tích cổ trong hang.'; }
    return t;
  });
  def('ho_tong', 'cho', 'Hộ tống thương đội ra khỏi thành (cần Có chút võ nghệ)', s => s.main.rk < 2 ? 'Cần Có chút võ nghệ trở lên' : null, s => {
    const m = s.main, rk = clamp(m.rk, 2, 4); let g = gm(s, (14 + 7 * rk) * W.pace.gold * (s.curEf || 1), 'ho_tong'), t;
    if (badRoll(s, 0.3)) { const r = duel(s, scaleFoe(s, mk(rk, [])), false); if (r.win) { const b = Math.round(g * 0.4); g += b; m.kills++; t = `Gặp cướp đường, bạn đánh lui và được thưởng thêm ${b} bạc.`; } else { g = Math.round(g * 0.3); t = 'Bị cướp đường đánh bại, chỉ nhận được một phần tiền công.'; } }
    m.gold += g; return `Hộ tống thương đội, tiền công ${g} bạc.${t ? ' ' + t : ''}`;
  });
  def('day_vo', 'vo_quan', 'Dạy võ cho đệ tử võ quán (cần Vô phẩm)', s => s.main.rk < 3 ? 'Cần Vô phẩm trở lên' : null, s => {
    const m = s.main, g = gm(s, (6 + 5 * m.rk) * W.pace.gold * (s.curEf || 1), 'day_vo'); m.gold += g; s.npcs.vo_quan_chu.aff += 2; for (const k of m.equip) addMas(m, k, 0.8);
    return `Dạy võ cho đệ tử võ quán 6 giờ, nhận ${g} bạc, thuần thục công pháp cũng nhờ đó vững hơn.`;
  });
  def('san_thu', 'rung', 'Đi săn trong rừng', s => s.main.rk < 1 ? 'Cần cường tráng trở lên' : null, s => {
    const m = s.main, rk = clamp(m.rk, 1, 3), r = duel(s, mk(rk, []), false);
    if (r.win) { const g = gm(s, (10 + rk * 8) * W.pace.gold * (s.curEf || 1), 'san_thu'); m.gold += g; gainPw(s, need(s) / 20 / 16 * 12 * 1.2, false, 'vo'); let t = `Săn được thú dữ, bán được ${g} bạc.`; if (lrnd(s) < 0.25) { m.potions.tieu++; t += ' Nhặt thêm một viên đan.'; } return t; }
    return 'Bị thú dữ đánh trọng thương, rút lui.';
  });
  def('tham_trai', 'rung', 'Thám thính sơn trại từ xa', s => s.main.rk < 2 ? 'Cần có chút võ nghệ' : null, s => {
    const m = s.main, p = (0.35 + 0.08 * m.rk + (m.origin === 'mo_coi' ? 0.15 : 0));
    if (lrnd(s) < p) { setKnown(s, 'boss_skill', 'kim_chung', true, 'rõ'); setKnown(s, 'boss_cond', s.npcs.boss.cond, true, 'rõ'); return `Thấy trại chủ luyện công: người cứng như đồng, chắc là Kim Chung Tráo. Trông hắn ${W.condNames[s.npcs.boss.cond].toLowerCase()}.`; }
    const r = duel(s, mk(2, []), false); s.bandit.grudge++;
    return r.win ? 'Bị lâu la tuần canh phát hiện, đánh lui chúng.' : 'Bị lâu la phát hiện và đuổi đánh.';
  });
  const HAZTXT = { haz_dich: d => `Y quán xì xào: sắp có ôn dịch quanh ngày ${d}.`, haz_tong: d => `Có người nói Thanh Long Hội định đi thu "phí bảo kê" quanh ngày ${d}.`, haz_dem: d => `Có tin đồn sắp có kẻ lạ mặt đột nhập nhà dân trong đêm quanh ngày ${d}.`, haz_chay: d => `Thợ rèn và bà lang đều nói sắp có hỏa hoạn lớn ở khu phố quanh ngày ${d}.`, haz_laula: d => `Lâu la sẽ lùng sục rừng và mỏ cũ từ khoảng ngày ${d} trong vài ngày.` };
  // TẦM NHÌN CỦA TIN ĐỒN: tin đồn chỉ nói về chuyện sắp xảy ra trong vài ngày tới (W.rumor); xa hơn chưa ai biết, chỉ mô phỏng (tốn bạc) mới nhìn xa được.
  const RUM = W.rumor || { assault: 10, hazard: 7, market: 6 };
  function rumorDay(s, k) {
    if (k === 'assault_day') return [s.sched.assault, RUM.assault];
    if (k === 'secret_deal') return [s.sched.deal, 0];
    if (k.startsWith('haz_')) return [s.haz[k.slice(4)], RUM.hazard];
    if (k.startsWith('mkt_')) return [mktParse(mktInfo(s, k.slice(4))).from, RUM.market];
    return null;
  }
  const rumorOK = (s, k) => { const r = rumorDay(s, k); return !r || r[0] - s.day <= r[1]; };
  function revealHazard(s) {
    const m = s.main, keys = Object.keys(HAZTXT).filter(k => !m.known[k] && rumorOK(s, k));
    for (const e of ENC) if (e.kind === 'bad' && !m.known['enc_' + e.id] && encForecast(s, e) != null) keys.push('enc_' + e.id);
    if (!keys.length) return null;
    const k = keys[Math.floor(rnd(s) * keys.length)];
    if (k.startsWith('enc_')) { const e = ENC.find(x => 'enc_' + x.id === k), d = encForecast(s, e); setKnown(s, k, d, true, 'rõ'); return `Có người đồn: ${e.label.toLowerCase()} quanh ngày ${d}.`; }
    const d = s.haz[k.slice(4)]; setKnown(s, k, d, true, 'rõ'); return HAZTXT[k](d);
  }
  // ---------- TIN TỨC THEO XUẤT THÂN: mỗi xuất thân có mạng lưới tin riêng (khất cái = Cái Bang biết nhiều nhất)
  const INTEL_POOL = {
    mo_coi: ['assault_day', 'secret_deal', 'informant', 'boss_skill', 'boss_cond', 'haz_dich', 'haz_tong', 'haz_laula', 'haz_dem', 'haz_chay', '*enc', 'mkt_gao', 'mkt_thuoc'],
    hao_mon: ['secret_deal', 'assault_day', 'informant', 'haz_tong', 'haz_dem', 'mkt_gao', 'mkt_thuoc', 'mkt_sat'],
    dan_thuong: ['boss_skill', 'assault_day', 'haz_laula', 'haz_tong', 'haz_dich', 'haz_chay', 'mkt_sat', 'mkt_thuoc']
  };
  const INTEL_SRC = { mo_coi: 'Cái Bang truyền tin', hao_mon: 'Qua bữa tiệc và lời đồn chốn quan trường', dan_thuong: 'Khách quen của lò rèn kể' };
  function infoText(s, k, v) {
    if (k === 'assault_day') return `Hắc Phong Trại sẽ xuống núi quanh ngày ${v}`;
    if (k === 'secret_deal') return v ? 'huyện lệnh đang ngầm thông đồng với sơn trại' : 'huyện lệnh dù tham nhưng chưa thông đồng với sơn trại';
    if (k === 'informant') return 'sư gia Tiền Bất Nhị là nội gián của sơn trại';
    if (k === 'boss_skill') return `trại chủ luyện 【${W.skills[v].name}】`;
    if (k.startsWith('mkt_')) { const p = mktParse(v); if (!p.day) return `${W.infoLabels[k].toLowerCase()} bắt đầu ${p.up ? 'tăng' : 'giảm'} mạnh từ ngày ${p.from} (chưa rõ đỉnh)`; return `${W.infoLabels[k].toLowerCase()} sẽ ${p.up ? 'tăng vọt tới +' : 'sụt tới −'}${p.pct}% quanh ngày ${p.day} (bắt đầu từ ngày ${p.from})`; }
    if (k === 'boss_cond') return `trại chủ đang ${W.condNames[v].toLowerCase()}`;
    if (k.startsWith('haz_')) return HAZTXT[k](v).replace(/\.$/, '');
    if (k.startsWith('enc_')) return `${W.infoLabels[k].toLowerCase()} quanh ngày ${v}`;
    if (k.startsWith('hunt_')) return `có kẻ phái người hại bạn quanh ngày ${v}`;
    if (k.startsWith('stash_')) { const p = String(v).split('|'), sp = W.stashSpots[p[0]]; return `${p[2]} lén chôn một bọc đồ ở ${sp ? sp.name : p[0]} vào đêm ngày ${p[1]}${p[3] ? ', quay lại lấy vào ngày ' + p[3] : ''}`; }
    return String(v);
  }
  function revealFrom(s, pool, dry) {
    const m = s.main, keys = [];
    for (const k of pool) {
      if (k === '*enc') { for (const e of ENC) if (e.kind === 'bad' && !m.known['enc_' + e.id] && encForecast(s, e) != null) keys.push('enc_' + e.id); }
      else if (!m.known[k] && actual(s, k) != null && rumorOK(s, k)) keys.push(k);
    }
    if (!keys.length) return null;
    if (dry) { rnd(s); return true; }
    const k = keys[Math.floor(rnd(s) * keys.length)], v = actual(s, k); setKnown(s, k, v, true, 'rõ'); return infoText(s, k, v);
  }
  function originIntel(s) {
    const m = s.main; if (!m) return;
    const p = (m.origin === 'mo_coi' ? 0.26 : 0.08) * tagFxMul(m, 'intel');
    if (s.sim) { if (lrnd(s) < p && revealFrom(s, INTEL_POOL[m.origin] || [], true) && s.report) s.report.events++; return; }   // trong mô phỏng không nhận tin từ nguồn xuất thân, nhưng vẫn gieo đúng số lần để dãy số khớp thực tại
    if (lrnd(s) < p) { const t = revealFrom(s, INTEL_POOL[m.origin] || []); if (t) L(s, `${INTEL_SRC[m.origin]}: ${t}.`, true, 'world'); }
  }
  def('xin_an', 'mieu', 'Xin ăn và nghe Cái Bang kể chuyện', s => s.main.origin !== 'mo_coi' ? 'Chỉ dành cho khất cái' : null, s => {
    const g = gm(s, (2.6 + goodU(s) * 5.2) * W.pace.gold, 'xin_an'), m = s.main; m.gold += g; const t = revealFrom(s, INTEL_POOL.mo_coi);
    return `Bạn ngồi xin ăn cả ngày, được ${g} bạc.` + (t ? ` Anh em Cái Bang kháo nhau: ${t}.` : ' Hôm nay không có tin gì mới.');
  });
  def('hoi_lo', 'nha_mon', 'Đút lót lính gác nha môn để hỏi tin (40 bạc)', s => s.main.origin !== 'hao_mon' ? 'Chỉ dành cho thiếu gia họ Triệu' : s.main.gold < 40 ? 'Thiếu 40 bạc' : null, s => {
    s.main.gold -= 40; const t = revealFrom(s, ['secret_deal', 'assault_day', 'informant', 'haz_tong']);
    return t ? `Đám lính gác nhận tiền rồi hạ giọng: ${t}.` : 'Đám lính gác nhận tiền nhưng cũng chẳng biết thêm gì mới.';
  });
  def('khach_lo_ren', 'lo_ren', 'Nghe khách lò rèn bàn chuyện', s => s.main.origin !== 'dan_thuong' ? 'Chỉ dành cho con thợ rèn' : null, s => {
    const t = revealFrom(s, ['boss_skill', 'haz_laula', 'haz_tong', 'assault_day', 'haz_dich']); s.npcs.tho_ren.aff += 2;
    return t ? `Binh lính và thương nhân đến lò rèn bàn chuyện, bạn nghe được: ${t}.` : 'Khách đến lò rèn chỉ bàn chuyện giá sắt.';
  });
  def('nghe_ngong', 'tuu_lau', 'Nghe ngóng tin đồn (5 bạc)', s => s.main.gold < 5 ? 'Thiếu 5 bạc' : null, s => {
    const m = s.main; m.gold -= 5;
    if (s.npcs.tuu_lau.aff <= -15 && lrnd(s) < 0.6) return 'Chủ tửu lâu Âu Dương Tú đuổi bạn như đuổi chó vì không ưa bạn. Mất 5 bạc mà chẳng nghe được gì.';
    const r = lrnd(s);
    if (r < 0.28 && rumorOK(s, 'assault_day')) { const err = rnd(s) < 0.3 && !s.sim, v = s.sched.assault + (err ? (rnd(s) < 0.5 ? -3 : 3) : 0); setKnown(s, 'assault_day', v, !err, 'mờ'); return `Có người đồn Hắc Phong Trại sẽ xuống núi quanh ngày ${v}.`; }
    if (r < 0.45 && s.bandit.deal) { setKnown(s, 'secret_deal', true, true, 'mờ'); return 'Có người rỉ tai: huyện lệnh thường tiếp khách lạ lúc đêm khuya.'; }
    if (r < 0.52 && !s.sim) { setKnown(s, 'boss_skill', 'han_bang', false, 'mờ'); return 'Tin đồn: trại chủ họ Quan luyện Hàn Băng Chưởng.'; }
    if (r < 0.8) { const hz = revealHazard(s); if (hz) return hz; }
    return 'Nghe vài chuyện phiếm về giá gạo và vợ chồng nhà họ Lý.';
  });
  const befriend = (s, id) => { const m = s.main, n = s.npcs[id]; if (!m.rel[id] && n.aff >= 55) { m.rel[id] = 'haohuu'; n.aff0 = Math.max(n.aff0 || 0, n.aff * 0.6); L(s, `Bạn và ${n.name} đã thành hảo hữu.`, true, 'world'); } };
  const FRIENDS = ['bo_dau', 'do_dau', 'tieu_dau', 'cai_cai', 'vo_quan_chu'];
  const nameOf = a => W.npcs.find(n => n.id === a).name;
  def('ket_giao', 'tuu_lau', 'Kết giao, mời rượu (10 bạc)', (s, a) => s.main.gold < 10 ? 'Thiếu 10 bạc' : null, (s, a) => {
    s.main.gold -= 10; impact(s, a, 0.5, `Kết giao với ${s.npcs[a].name}`); befriend(s, a); return `Mời ${s.npcs[a].name} chén rượu.`;
  }, { args: FRIENDS, argLabel: nameOf, npcArg: true });
  def('ket_nghia', 'tuu_lau', 'Kết nghĩa kim lan (20 bạc)', (s, a) => {
    const m = s.main, n = s.npcs[a]; if (!n.alive) return 'Đã mất'; if (m.rel[a] === 'ketnghia') return 'Đã kết nghĩa';
    if (m.rel[a] !== 'haohuu') return 'Cần là hảo hữu trước (thiện cảm ≥55 qua kết giao)'; if (n.aff < 70) return 'Thiện cảm chưa đủ 70'; return m.gold < 20 ? 'Thiếu 20 bạc' : null;
  }, (s, a) => { const m = s.main, n = s.npcs[a]; m.gold -= 20; m.rel[a] = 'ketnghia'; n.aff0 = Math.max(n.aff0 || 0, 60); impact(s, a, 0.3, `Kết nghĩa với ${n.name}`); return `Bạn và ${n.name} kết nghĩa kim lan.`; }, { args: FRIENDS, argLabel: nameOf, npcArg: true });
  const MASTERS = ['vo_quan_chu', 'bo_dau', 'cai_cai', 'y_su', 'tho_ren'];
  const masterOf = s => Object.keys(s.main.rel).find(id => s.main.rel[id] === 'thaytro');
  def('bai_su', 'tuu_lau', 'Bái sư (lễ 30 bạc)', (s, a) => {
    const m = s.main, n = s.npcs[a]; if (masterOf(s)) return 'Đã có sư phụ'; if (!n.alive) return 'Đã mất'; if (n.rk <= m.rk) return 'Người này không hơn bạn đủ để làm thầy';
    if (affV(s, a) < 50) return 'Thiện cảm chưa đủ 50 (thể hiện thực lực cao hơn giúp được nể trọng)'; return m.gold < 30 ? 'Thiếu 30 bạc' : null;
  }, (s, a) => { const m = s.main, n = s.npcs[a]; m.gold -= 30; m.rel[a] = 'thaytro'; n.aff0 = Math.max(n.aff0 || 0, 50); impact(s, a, 0.3, `Bái ${n.name} làm sư phụ`); return `Bạn bái ${n.name} làm sư phụ.`; }, { args: MASTERS, argLabel: nameOf, npcArg: true });
  def('thinh_giao', 'nha', 'Thỉnh giáo sư phụ', s => {
    const id = masterOf(s); if (!id) return 'Chưa có sư phụ'; if (!s.npcs[id].alive) return 'Sư phụ đã mất'; return s.day - s.main.lastTeach < 5 ? 'Sư phụ dặn mỗi 5 ngày hãy đến một lần' : null;
  }, s => {
    const m = s.main, id = masterOf(s), n = s.npcs[id]; m.lastTeach = s.day; m.teach++;
    const cand = n.skills.find(k => !m.skills.includes(k) && (W.skills[k].req || 0) <= m.rk);
    if (cand && rnd(s) < Math.min(0.9, 0.4 * schAff(m, cand) * synMul(m, cand) * (0.6 + (m.talent || 60) / 150))) { learn(s, cand); return `${n.name} truyền cho bạn 【${W.skills[cand].name}】.`; }
    const k = m.equip[0]; if (k) addMas(m, k, 6); gainPw(s, need(s) / 20 / 16 * 3 * 1.5);
    return `${n.name} chỉ điểm về tu vi${k ? ` và 【${W.skills[k].name}】` : ''}.`;
  });
  // Gặp gỡ ai đó mà người ấy đang có chuyện muốn nói (kỳ ngộ tốt đã báo trước) thì chuyện diễn ra ngay lúc gặp, không phải chờ sang ngày.
  const meetHook = (s, a) => { const e = ENC.find(x => x.kind === 'good' && x.npc === a && s.enc[x.id] && s.enc[x.id].st === 'tell'); if (e && !s.pending) { s.enc[e.id].st = 'fire'; s.pending = { id: 'enc', enc: e.id, text: e.text, options: encOptions(e, s) }; } };
  def('noi_chuyen', 'nha', 'Trò chuyện với người ở đây', (s, a) => { const n = s.npcs[a]; if (!n || !n.alive) return 'Đã mất'; return npcWhere(s, a) === ((s.main && s.main.loc) || 'nha') ? null : 'Người này không có ở đây lúc này'; }, (s, a) => {
    const n = s.npcs[a]; impact(s, a, 0.5, 'Trò chuyện với ' + n.name); befriend(s, a); meetHook(s, a);
    return 'Bạn dừng lại trò chuyện với ' + n.name + (s.pending ? ': ' + n.name + ' có chuyện muốn nói riêng với bạn.' : ' một lúc, hỏi han chuyện thường ngày.');
  }, { args: Object.keys(W.routes).filter(id => !['boss', 'nhi_dau', 'quan_su'].includes(id)), argLabel: (a, s) => nameOf(a) + (s && s.enc && ENC.some(x => x.kind === 'good' && x.npc === a && s.enc[x.id] && s.enc[x.id].st === 'tell') ? ' (có chuyện muốn nói với bạn)' : ''), anywhere: true });
  def('ket_duyen', 'y_quan', 'Ngỏ lời kết đạo lữ với Linh Nhi (sính lễ 50 bạc)', s => {
    const m = s.main, n = s.npcs.y_nu; if (!n.alive) return 'Đã mất'; if (m.rel.y_nu === 'daolu') return 'Đã là đạo lữ';
    if (n.aff < 70) return 'Thiện cảm chưa đủ 70'; if (charmOf(m) < 50) return 'Mị lực chưa đủ 50'; return m.gold < 50 ? 'Thiếu 50 bạc' : null;
  }, s => { const m = s.main, n = s.npcs.y_nu; m.gold -= 50; m.rel.y_nu = 'daolu'; n.aff0 = Math.max(n.aff0 || 0, 70); return 'Linh Nhi nhận lời. Từ nay hai người cùng tu luyện, song tu tăng tốc độ tiến bộ.'; });
  def('tri_benh', 'y_quan', 'Chữa bệnh (25 bạc)', s => s.main.cond !== 'benh' ? 'Bạn không bệnh' : s.main.gold < 25 ? 'Thiếu 25 bạc' : null, s => {
    const m = s.main; m.gold -= 25; m.cond = 'khoe'; m.plague = 0; return 'Y sư bốc thuốc, bạn khỏe lại.';
  });
  const HELP = ['bo_dau', 'do_dau', 'tieu_dau', 'cai_cai', 'vo_quan_chu', 'y_su', 'tho_ren', 'tuu_lau', 'chuot', 'ba_lang'];
  const MARKET = ['hang_thit', 'lao_ban_gao', 'chuot', 'ba_lang'];
  def('ghe_cho', 'cho', 'Ghé chợ trò chuyện (3 bạc)', (s, a) => !s.npcs[a].alive ? 'Đã mất' : s.main.gold < 3 ? 'Thiếu 3 bạc' : null, (s, a) => {
    const n = s.npcs[a]; s.main.gold -= 3; impact(s, a, 0.5, `Trò chuyện với ${n.name}`); befriend(s, a); meetHook(s, a);
    return `Bạn dừng lại hỏi han ${n.name}, mua vài thứ lặt vặt.`;
  }, { args: MARKET, argLabel: nameOf, npcArg: true });
  def('giup_viec', 'tuu_lau', 'Giúp một việc riêng (20 bạc)', (s, a) => {
    const n = s.npcs[a]; if (!n.alive) return 'Đã mất'; if (s.day - (n.helpD || -99) < 5) return 'Vừa giúp gần đây'; return s.main.gold < 20 ? 'Thiếu 20 bạc' : null;
  }, (s, a) => {
    const n = s.npcs[a]; s.main.gold -= 20; s.main.luck = Math.min(80, (s.main.luck == null ? 50 : s.main.luck) + 2); n.helpD = s.day; n.gp = (n.gp || 0) + 25; impact(s, a, 0.6, `Giúp ${n.name} việc riêng`);
    return `Bạn giúp ${n.name} một việc liên quan đến mục tiêu "${W.goals[n.goal]}" của họ.`;
  }, { args: HELP, argLabel: nameOf, npcArg: true });
  def('cai_bang', 'mieu', 'Cùng khất cái dò la tin tức', () => null, s => {
    const m = s.main, k = m.origin === 'mo_coi' ? 2 : 1, r = lrnd(s);
    if (r < 0.15 * k) { setKnown(s, 'informant', 'su_gia', true, 'mờ'); return 'Khất cái thấy sư gia hay gặp một người lạ mặt lạnh lẽo ở cổng sau.'; }
    if (r < 0.32 * k && rumorOK(s, 'assault_day')) { const v = s.sched.assault + (!s.sim && rnd(s) < 0.2 ? 3 : 0); setKnown(s, 'assault_day', v, v === s.sched.assault, 'mờ'); return `Khất cái nghe lâu la nói ngày ${v} là ngày lành.`; }
    if (r < 0.5 * k) { const hz = revealHazard(s); if (hz) return 'Khất cái xì xào: ' + hz; }
    return 'Lang thang cả ngày, chỉ nhận được ít cơm thừa.';
  });
  def('tham_nha_mon', 'nha_mon', 'Lẻn dò xét hồ sơ huyện nha', s => s.main.rk < 1 ? 'Cần cường tráng trở lên' : null, s => {
    const m = s.main, N = s.npcs, p = 0.42 + 0.06 * m.rk;
    { m.invLog = (m.invLog || []).filter(d => s.day - d <= 4); const k = 1 + 0.6 * m.invLog.length; m.invLog.push(s.day); N.su_gia.att = clamp((N.su_gia.att || 0) + 9 * k, 0, 100); N.huyen_lenh.att = clamp((N.huyen_lenh.att || 0) + 4 * k, 0, 100); }   // mỗi lần dò xét làm sư gia chú ý thêm; dò dồn dập thì chú ý nhân lên
    if (lrnd(s) < p) {
      m.evidence++; let t = `Tìm được manh mối lạ trong sổ sách (bằng chứng ${m.evidence}/3).`;
      if (m.evidence >= 2) setKnown(s, 'informant', 'su_gia', true, 'rõ');
      if (m.evidence >= 3) { setKnown(s, 'secret_deal', s.bandit.deal, true, 'rõ'); t += s.bandit.deal ? ' Có dấu hiệu huyện lệnh nhận bạc của sơn trại.' : ' Sổ sách sạch hơn dự đoán.'; }
      return t;
    }
    m.gold = Math.max(0, m.gold - 20); N.huyen_lenh.aff -= 6; impact(s, 'su_gia', -0.6, 'Bị bắt gặp lảng vảng ở huyện nha');
    return 'Bị tuần đinh phát hiện, mất 20 bạc để êm chuyện.';
  });
  def('nhap_nha_mon', 'nha_mon', 'Xin làm bổ khoái', s => s.main.job ? 'Đã có việc' : s.main.rk < 2 ? 'Cần có chút võ nghệ' : s.main.joined ? 'Đã theo sơn trại' : null, s => {
    s.main.job = 'bokhoai'; s.npcs.bo_dau.aff += 10; impact(s, 'bo_dau', 0.6, 'Vào huyện nha làm bổ khoái'); return `Được nhận làm bổ khoái, lương ${Math.round((5 + 3 * s.main.rk) * W.pace.gold)} bạc/ngày (phát vào cuối ngày, tăng theo cảnh giới).`;
  });
  def('tuan_tra', 'nha_mon', 'Tuần tra phố phường', s => s.main.job ? null : 'Chưa là bổ khoái', s => {
    const m = s.main, r = duel(s, mk(2, []), false);
    if (r.win) { const g = gm(s, (12 + 6 * m.rk) * W.pace.gold * (s.curEf || 1), 'tuan_tra'); m.gold += g; s.city.order = Math.min(100, s.city.order + 1); gainPw(s, need(s) / 20 / 16 * 10 * 1.2, false, 'vo'); impact(s, 'bo_dau', 0.3, 'Tuần tra giữ trị an'); return `Bắt được kẻ gây rối, được thưởng ${g} bạc.`; }
    return 'Giao thủ với côn đồ, bị đánh bại.';
  });
  def('canh_bao', 'nha_mon', 'Báo bổ đầu ngày sơn tặc công thành', s => {
    const k = s.main.known.assault_day; if (!k) return 'Chưa nắm ngày công thành'; if (s.flags.warned) return 'Đã cảnh báo';
    return affV(s, 'bo_dau') < 10 ? 'Bổ đầu chưa đủ tin bạn (cần thiện cảm 10; thể hiện thực lực cao hơn giúp được nể trọng)' : null;
  }, s => {
    const k = s.main.known.assault_day; s.flags.warned = Math.abs(k.val - s.sched.assault) <= 2 ? 'dung' : 'sai'; if (s.flags.warned === 'dung') addWatch(s, 3); impact(s, 'bo_dau', 0.5, 'Báo tin ngày công thành');
    return s.flags.warned === 'dung' ? 'Tần Thiết Hổ tin lời bạn, cho tăng cường canh phòng quanh ngày ấy.' : 'Bổ đầu cho tăng canh phòng nhưng sai ngày; sơn tặc đến lúc thành lơ là.';
  });
  def('du_yen', 'trieu_phu', 'Dự yến ở Triệu phủ (30 bạc)', s => s.main.origin !== 'hao_mon' ? 'Chỉ dành cho thiếu gia họ Triệu' : s.main.gold < 30 ? 'Thiếu 30 bạc' : null, s => {
    const m = s.main; m.gold -= 30; impact(s, 'trieu_van_kim', 0.3, 'Dự yến ở Triệu phủ');
    if (s.bandit.deal && lrnd(s) < 0.5) { setKnown(s, 'secret_deal', true, true, 'mờ'); return 'Trong yến tiệc, bạn thấy huyện lệnh thì thầm với một khách lạ.'; }
    return 'Yến tiệc xa hoa, toàn lời xã giao.';
  });
  def('tap_kich_trai', 'trai', 'Đột nhập Hắc Phong Trại ám sát trại chủ', s => powerRk(s) < 3 ? 'Cần sức mạnh tương đương Vô phẩm trở lên' : s.flags.killedBoss ? 'Trại chủ đã chết' : null, s => {
    const m = s.main; autoEquipS(s);
    let r = duel(s, unitOf(s, 'nhi_dau'), true, 'nhi_dau');
    if (!r.win) return 'Bại dưới tay Quan Nhị trước khi chạm tới trại chủ.';
    s.npcs.nhi_dau.alive = false; slain(s, 'nhi_dau');
    r = duel(s, unitOf(s, 'boss'), true, 'boss');
    if (!r.win) return 'Giao thủ với Quan Cuồng, bị đánh trọng thương và tử trận.';
    s.flags.killedBoss = true; s.npcs.boss.alive = false; s.bandit.members = Math.round(s.bandit.members * 0.4);
    L(s, 'Quan Cuồng bị hạ. Hắc Phong Trại hỗn loạn.'); finish(s, 'dep_trai'); return 'Bạn đã giết trại chủ Hắc Phong Trại.';
  });
  def('quy_phuc', 'trai', 'Dâng lễ xin gia nhập Hắc Phong Trại (50 bạc)', s => s.main.joined ? 'Đã gia nhập' : s.main.rk < 2 ? 'Cần có chút võ nghệ' : s.main.gold < 50 ? 'Thiếu 50 bạc' : null, s => {
    const m = s.main; m.gold -= 50;
    if (lrnd(s) < 0.55 + 0.05 * m.rk + 0.06 * effDelta(s)) { m.joined = true; s.npcs.boss.aff += 15; impact(s, 'boss', 0.8, 'Gia nhập Hắc Phong Trại'); impact(s, 'bo_dau', -0.6, 'Theo sơn tặc'); return 'Được thu nhận làm lâu la nhập môn.'; }
    return 'Bị từ chối, mất lễ vật.';
  });
  def('hoc_cong_trai', 'trai', 'Học công pháp trong trại', s => !s.main.joined ? 'Chưa gia nhập' : s.main.rk >= 3 ? 'Quân sư không còn gì dạy được bạn' : null, s => {
    const m = s.main; m.study.tr++; gainPw(s, need(s) / 20 / 16 * 6 * 1.5, false, 'vo');
    if (m.study.tr === 3) learn(s, 'liet_hoa'); if (m.study.tr === 6) learn(s, 'han_bang'); return `Theo quân sư Mạc Tiên Sinh học võ (buổi ${m.study.tr}).`;
  });
  def('vach_tran', 'nha_mon', 'Dâng cáo trạng vạch tội huyện lệnh', s => {
    const k = s.main.known.secret_deal;
    if (!k || !k.val) return 'Chưa nắm tin huyện lệnh thông đồng'; if (s.main.evidence < 3) return 'Chưa đủ bằng chứng (3)'; if (s.flags.exposed) return 'Đã vạch trần'; return null;
  }, s => {
    const m = s.main;
    if (s.bandit.deal) {
      s.flags.exposed = true; s.bandit.deal = false; s.npcs.huyen_lenh.alive = false; slain(s, 'huyen_lenh', true); s.city.corruption = Math.max(0, s.city.corruption - 25); s.city.order += 5;
      impact(s, 'bo_dau', 0.8, 'Vạch tội huyện lệnh'); return 'Huyện lệnh bị áp giải về phủ. Thỏa thuận ngầm với sơn trại đổ vỡ — và thành mất người mạnh nhất.';
    }
    m.gold = Math.max(0, m.gold - 100); s.npcs.huyen_lenh.aff -= 40; s.flags.slander = true; impact(s, 'huyen_lenh', -1, 'Vu cáo huyện lệnh');
    return 'Cáo trạng sai sự thật! Bị phạt 100 bạc, huyện lệnh ghi hận.';
  });
  def('roi_thanh', 'cong_thanh', 'Rời thành tìm đường mới', s => s.main.rk < CAP ? 'Cần đạt Bát phẩm' : null, s => { finish(s, 'vuot_gioi'); return 'Bạn bước qua cổng thành.'; });

  // gợi ý hiển thị trên nút việc: người thầy hứa truyền công pháp sau bao nhiêu buổi
  A.phu_y.hint = s => { const k = s.main.study.yq; return k >= 4 ? 'Bạch Hồi Xuân đã truyền Dưỡng Sinh Quyết cho bạn' : `buổi ${k + 1}/4: giúp đủ 4 buổi, Bạch Hồi Xuân sẽ truyền Dưỡng Sinh Quyết; mỗi buổi tặng 1 đan dược`; };
  A.hoc_vo.hint = s => { const k = s.main.study.vq; return k >= 7 ? 'Lôi Chấn Sơn đã truyền hết những gì ông dạy được' : `buổi ${k + 1}: Lôi Chấn Sơn truyền Thái Tổ Trường Quyền sau buổi 3, Thiết Bố Sam sau buổi 7`; };
  A.tho_ren.hint = s => { const k = s.main.study.lr; return k >= 4 ? 'Cố Thiết Chùy đã truyền Phá Giáp Thương' : `buổi ${k + 1}/4: giúp đủ 4 buổi, Cố Thiết Chùy sẽ truyền Phá Giáp Thương`; };
  A.hoc_cong_trai.hint = s => { const k = s.main.study.tr; return `buổi ${k + 1}: quân sư truyền Liệt Hỏa Đao sau buổi 3, Hàn Băng Chưởng sau buổi 6`; };
  function listActions(s) {
    const out = [];
    for (const id in A) {
      const a = A[id];
      const args = a.argsFn ? a.argsFn(s) : (a.args || [null]);
      for (const arg of args) { const lc = a.rest ? ((s.main && s.main.loc) || 'nha') : locOf(s, a, arg); out.push({ id, arg, loc: lc, name: a.name + (arg ? ` — ${a.argLabel(arg, s)}` : ''), why: a.ok(s, arg) || hazardWhy(s, a), hint: a.hint ? a.hint(s) : '', qty: !!a.qty, h: a.rest ? 0 : durOf(a, arg), mind: a.rest ? 0 : Math.round(profOf(id, s, arg).mind * durOf(a, arg)), body: a.rest ? 0 : Math.round(profOf(id, s, arg).body * durOf(a, arg)), tr: a.rest ? { h: 0, rideH: 0, cost: 0, d: 0 } : travelInfo(s, lc), rest: !!a.rest }); }
    }
    return out;
  }

  // ---------- THẾ GIỚI CHẠY MỖI NGÀY
  function worldTick(s) {
    const d = s.day, b = s.bandit, c = s.city, N = s.npcs;
    for (const id in N) {
      const n = N[id]; if (!n.alive) continue;
      n.morale += (1 - n.morale) * 0.02;
      traitDrift(s, n);
      n.aff += ((n.aff0 || 0) - n.aff) * 0.01;
      if (s.main && hasT(n, 'ai_ky') && s.main.rk > n.rk) n.aff = clamp(n.aff - 0.3, -100, 100);   // ái kỷ ghen ghét kẻ vượt mặt mình
      if (s.main && n.hates) for (const h of n.hates) { const o = N[h]; if (o && o.alive && o.aff >= 30) n.aff = clamp(n.aff - 0.4, -100, 100); }   // ghét ai thì ghét luôn bạn của kẻ đó                 // hảo cảm trôi rất chậm về mức khởi đầu
      if (n.condD > 0) { n.condD--; if (n.condD === 0 && n.cond === 'sung') n.cond = 'khoe'; }
      if (n.cond === 'benh') { if (rnd(s) < 0.08 * (N.y_su && N.y_su.alive ? 1.3 : 1)) n.cond = 'khoe'; }
      else if (n.cond === 'khoe' && rnd(s) < 0.012) n.cond = 'benh';
      npcMind(s, n);
      if (n.rk < CAP) { const R = W.realms[n.rk]; n.pw += R.need / 110 / TM * ((n.talent || 55) / 55) * (n.cond === 'benh' ? 0.5 : 1) * studyBoost(n) * (n.goal === 'tu_luyen' ? 1.05 : 1) * pathMul(n) * mentorBoost(s, n); if (n.pw >= R.need && rnd(s) < 0.08) { n.rk++; n.pw = 0; n.cond = 'sung'; n.condD = 7; L(s, `${n.name} vừa đột phá lên 【${W.realms[n.rk].name}】.`, true, 'world'); } }
    }
    for (const r of W.rels) if (r[2] === 'thaytro') {     // thầy truyền công pháp cho trò
      const A_ = N[r[0]], B_ = N[r[1]]; if (!A_ || !B_ || !A_.alive || !B_.alive) continue;
      const cand = A_.skills.find(k => !B_.skills.includes(k) && (W.skills[k].req || 0) <= B_.rk);
      if (cand && rnd(s) < 0.014 / TM * ((B_.talent || 55) / 55) * schAff(B_, cand)) { B_.skills.push(cand); if (shareSkill(s, B_)) L(s, `${B_.name} được ${A_.name} truyền thụ 【${W.skills[cand].name}】, và kể cho bạn nghe.`, true, 'world'); }
    }
    if (s.main && s.main.rel && d % (5 * TM) === 0) for (const id in s.main.rel) {   // người thân tiếp tế
      const n = N[id], R = W.relTypes[s.main.rel[id]]; if (!n || !n.alive || !R || R.share <= 0 || n.aff < 30) continue;
      if (rnd(s) < R.share * 0.6) { const g = Math.round(6 + rnd(s) * 10); s.main.gold += g; L(s, `${n.name} (${R.name}) ngầm tiếp tế ${g} bạc.`, true, 'world'); }
    }
    b.food -= 2.2 / TM;
    if (!b.deal && b.food < 55 && d - b.lastRaid >= 4 * TM && rnd(s) < 0.4) {
      b.food += 28; b.lastRaid = d; c.prosperity -= 3; c.order -= 3; L(s, 'Sơn tặc cướp thương đội trên đường núi.', true, 'world');
    }
    if (d === s.sched.deal && c.corruption >= 35 && (s.sched.dealRoll == null ? rnd(s) : s.sched.dealRoll) < 0.25 + (c.corruption - 35) / 100) {
      b.deal = true; c.corruption += 8; L(s, 'Huyện lệnh và Hắc Phong Trại ngầm thỏa thuận.', false); noteSeen(s, 'secret_deal', true, 0.35);
    }
    if (d % (4 * TM) === 0) { c.prosperity -= 1; c.order -= 1; }
    c.order = clamp(c.order + (60 - c.order) * 0.01, 0, 100);
    if (s.main && s.haz && (d === s.haz.tong || d === s.haz.tong2 || d === s.haz.tong3) && !s.pending) {
      const m = s.main, second = d !== s.haz.tong, pr = Math.round(W.origins[m.origin].extort * (d === s.haz.tong3 ? 2.2 : second ? 1.5 : 1) * clamp(1 - 0.15 * effDelta(s), 0.6, 1.3)), warned = !!m.known.haz_tong; noteSeen(s, 'haz_tong', s.haz.tong, 0.9);
      const who = m.origin === 'hao_mon' ? 'chặn đường thiếu gia họ Triệu' : m.origin === 'dan_thuong' ? 'tìm đến lò rèn nhà bạn' : 'đuổi khất cái ra khỏi địa bàn của chúng';
      let skip = false; { const tl = N.tlh_dau, Pt = perceivedBy(s, tl); if (Pt > tl.rk && rnd(s) < 0.35 * (Pt - tl.rk) + (hasT(tl, 'nhat_gan') ? 0.3 : 0)) { L(s, 'Côn đồ Thanh Long Hội thấy bạn có vẻ không dễ chọc, lẳng lặng bỏ đi.', true, 'world'); skip = true; } }
      if (!skip) s.pending = { id: 'extort', price: pr, text: `Thanh Long Hội ${second ? 'lại' : ''} ${who}, đòi tiền "bảo kê" (${pr} bạc).${warned ? ' Bạn đã biết trước chuyện này.' : ''}` + foeBrief(s, scaleFoe(s, mk(2, [])), 'bọn côn đồ'),
        options: [{ id: 'tra_tien', label: `Nộp ${pr} bạc cho yên chuyện` }, { id: 'phan_khang', label: 'Phản kháng, đánh nhau (có thể mất mạng)' }, { id: 'bo_chay', label: 'Bỏ chạy (có thể thoát, có thể bị bắt kịp)' }].concat(shownRk(s) > 2 ? [{ id: 'uy_hiep', label: 'Lộ khí thế uy hiếp (thực lực của bạn nhỉnh hơn bọn chúng; khoảng ' + Math.round(uyChance(s, 2) * 100) + '% chúng rút lui, nếu không chúng ra tay)' }] : []).concat(warned ? [{ id: 'tranh', label: 'Đi đường vòng tránh mặt (bạn đã biết trước)' }] : []) };
    }
    if (s.main && s.haz && d === s.haz.dich) dichEvent(s);
    if (s.main && s.haz && d === s.haz.laula) noteSeen(s, 'haz_laula', d, 0.8);
    if (s.main && s.haz && d === s.haz.dem) demEvent(s);
    if (s.main && s.haz && d === s.haz.chay) chayEvent(s);
    encTick(s); originIntel(s); socTick(s); visitTick(s); huntTick(s);
    if (s.sim) for (const it of W.market.items) { const inf = mktInfo(s, it.id); if (d === mktParse(inf).day) noteSeen(s, 'mkt_' + it.id, inf, 0.9); }
    if (s.main && s.main.job) { const w = Math.round((5 + 3 * s.main.rk) * W.pace.gold); s.main.gold += w; L(s, `Lương bổ khoái phát cuối ngày: +${w} bạc.`, true, 'upkeep'); }
    // (đã bỏ cơ duyên ngẫu nhiên mỗi ngày: đột phá giờ do người chơi chủ động "Cố gắng đột phá")
  }

  const FLAVOR = ['Giá gạo ở chợ Đông nhích lên vài đồng.', 'Mưa phùn cả buổi chiều, phố xá vắng người.', 'Tiếng rao hàng và tiếng búa lò rèn vang đến tận tối.',
    'Có đoàn thương nhân lạ đi qua cổng thành.', 'Bọn trẻ trong thành đồn có ma ở mỏ cũ Hồng Sơn.', 'Tửu lâu đông khách, ai cũng bàn chuyện sơn tặc.', 'Lính gác cổng điểm danh buổi tối như thường lệ.'];
  const FLAVOR_ORIGIN = {
    mo_coi: ['Đám khất cái ngoài miếu tranh nhau miếng bánh bao thiu.', 'Cửu Chỉ Cái ngồi hút thuốc lào ngoài miếu, mắt lim dim như nghe hết chuyện thiên hạ.', 'Bọn trẻ khất cái chia nhau tin đồn nghe lỏm được ở cổng thành.'],
    hao_mon: ['Người hầu trong Triệu phủ bàn tán chuyện làm ăn của lão gia.', 'Cha bạn lại tiếp khách quan lại trong thư phòng đến khuya.', 'Cơm canh ở Triệu phủ vẫn dư dả như mọi ngày.'],
    dan_thuong: ['Lò rèn đỏ lửa suốt buổi, tiếng búa của cha vang đến tận chợ.', 'Có người lính ghé lò rèn đặt mấy cây thương, trả giá rất kỹ.', 'Mùi than và mồ hôi đã thành mùi quen thuộc của nhà bạn.']
  };
  function upkeep(s) {
    const m = s.main; if (!m) return;
    const meal = W.misc.mealCost;
    if (m.fast > 0) { m.fast--; m.hungry = 0; L(s, `Tích cốc đan còn tác dụng ${m.fast} ngày, không cần ăn.`, true, 'upkeep'); }
    else if (m.gold >= meal) { m.gold -= meal; m.hungry = 0; L(s, `Ăn uống trong ngày: -${meal} bạc.`, true, 'upkeep'); }
    else {   // không còn tự dùng tích cốc đan: người chơi chủ động dùng ở túi đồ
      m.hungry++; L(s, `Bạn đói meo (đã ${m.hungry} ngày). Luyện công kém hiệu quả.`, true, 'world');
      if (m.hungry >= 3) { const mh = mainStats(s).maxhp * 0.06; m.hp -= mh; L(s, 'Đói lả, mất sức.', true, 'world'); if (m.hp <= 0) die(s, 'Bạn chết đói.'); }
    }
    if (!s.ended && (W.origins[m.origin].incEvery || 1) > 1 && s.day % W.origins[m.origin].incEvery !== 0) { /* chưa tới kỳ nhận (thu nhập thụ động trả theo tuần) */ }
    else if (!s.ended) { const o = W.origins[m.origin]; let g = o.inc[0]; if (o.inc[1] > o.inc[0]) g = Math.round(o.inc[0] + rnd(s) * (o.inc[1] - o.inc[0])); g = Math.round(g * (W.pace.inc || 1)); m.gold += g; L(s, g > 0 ? `${o.incomeText}: +${g} bạc.` : 'Hôm nay không kiếm được đồng nào.', true, 'upkeep'); }
  }
  // ---------- TÂM TRÍ NPC: tham ngộ công pháp + mục tiêu
  const studyBoost = n => n.study ? 0.95 + 0.1 * schAff(n, n.study.k) : 1;
  const npcLvMap = n => { const o = {}; for (const k of n.skills) o[k] = Math.min(skMax(k), n.rk); return o; };
  const npcSyn = (n, k) => synMul({ skills: n.skills, lv: npcLvMap(n) }, k);   // NPC cũng học nhanh hay chậm theo hệ đã nhiễm
  function npcLearn(s, n, k) {
    n.skills.push(k);
    // quá sức chứa bị động thì bỏ bớt công pháp bị động kém hợp nhất (tư chất hệ thấp, xung khắc với các công pháp còn lại, tốn nhiều điểm chứa)
    let guard = 0;
    while (passiveWeight(n.skills) > tamHai(n.rk) + 1e-9 && guard++ < 6) {
      const pas = n.skills.filter(id => roleOf(id) !== 'main'); if (pas.length <= 1) break;
      let worst = null, wv = Infinity;
      for (const id of pas) { const v = schAff(n, id) * npcSyn(n, id) / wOf(id); if (v < wv) { wv = v; worst = id; } }
      n.skills = n.skills.filter(id => id !== worst);
    }
    while (n.skills.length > 6) { let wi = 0, wa = Infinity; n.skills.forEach((id, i) => { const v = schAff(n, id) * npcSyn(n, id); if (v < wa) { wa = v; wi = i; } }); n.skills.splice(wi, 1); }
    if (n.skills.includes(k) && shareSkill(s, n)) L(s, `${n.name} lĩnh ngộ 【${W.skills[k].name}】, và kể cho bạn nghe.`, true, 'world');
  }
  function goalDone(s, n) {
    const c = s.city, b = s.bandit, m = s.main;
    if (n.goal === 'tien') {
      if (n.fac === 'nha' || n.fac === 'trieu') c.corruption += 0.5;
      if (m && n.aff >= 40) { const g = Math.round(15 + rnd(s) * 15); m.gold += g; L(s, `${n.name} làm ăn khấm khá, chia cho bạn ${g} bạc.`, true, 'world'); }
    } else if (n.goal === 'quyen') { c.corruption += 1; n.morale = Math.min(1.4, n.morale + 0.03); }
    else if (n.goal === 'bao_ve') { c.order = Math.min(100, c.order + 2); c.corruption = Math.max(0, c.corruption - 1); }
    else if (n.goal === 'tu_luyen') { if (n.rk < CAP) n.pw += W.realms[n.rk].need * 0.15; }
    else if (n.goal === 'mo_rong') {
      if (n.fac === 'trai') { b.members = Math.min(90, b.members + 0.5); L(s, 'Hắc Phong Trại chiêu mộ thêm lâu la.', true, 'world'); }
      else { c.prosperity -= 1; c.order -= 1; }
    }
  }
  function npcMind(s, n) {
    if (!n.study) {
      if (rnd(s) < 0.07 / TM) {
        const acc = (W.access[n.fac] || []).filter(k => !n.skills.includes(k) && (W.skills[k].req || 0) <= n.rk);
        if (acc.length) {
          const ws = acc.map(k => Math.pow(schAff(n, k) * npcSyn(n, k), 2) * (roleOf(k) !== 'main' && passiveWeight(n.skills) + wOf(k) > tamHai(n.rk) ? 0.3 : 1)); let r = rnd(s) * ws.reduce((a, b) => a + b, 0), i = 0;
          while (r > ws[i] && i < acc.length - 1) { r -= ws[i]; i++; }
          n.study = { k: acc[i], p: 0 };
        }
      }
    } else {
      n.study.p += ((n.talent || 55) / 55) * schAff(n, n.study.k) * npcSyn(n, n.study.k) * (n.cond === 'benh' ? 0.5 : 1) / (20 * TM);
      if (n.study.p >= 1) { const k = n.study.k; n.study = null; npcLearn(s, n, k); }
    }
    if (n.goal) { n.gp = (n.gp || 0) + 6.5 / TM * (0.5 + (n.ambition || 0.5)) * (n.cond === 'benh' ? 0.5 : 1); if (n.gp >= 100) { n.gp = 0; goalDone(s, n); } }
  }
  function dichEvent(s) {
    const m = s.main, warned = !!m.known.haz_dich, mx = mainStats(s).maxhp; noteSeen(s, 'haz_dich', s.day, 0.9);
    L(s, 'Ôn dịch lan khắp Thanh Hà Thành.', true, 'world');
    if (warned && m.gold >= 30) { addWatch(s, 2); m.gold -= 30; L(s, 'Nhờ được báo trước, bạn mua thuốc phòng dịch kịp lúc (-30 bạc).', true, 'world'); return; }
    const dmg = mx * (warned ? 0.2 : (0.7 + 0.3 * rnd(s)) * dng(s));
    m.hp -= dmg; m.cond = 'benh'; if (!warned) m.plague = 5;
    if (m.hp <= 0) autoPotion(m);
    if (m.hp <= 0) return die(s, 'Bạn không qua khỏi cơn ôn dịch.');
    L(s, `Bạn nhiễm bệnh, mất ${Math.round(dmg)} máu${m.gold < 15 ? ' (không có tiền chạy thuốc)' : ''}.`, true, 'world');
  }
  function demEvent(s) {   // thích khách đột nhập lúc nửa đêm: thực lực và trang bị quyết định, hoặc biết trước thì tránh
    const m = s.main, warned = !!m.known.haz_dem; noteSeen(s, 'haz_dem', s.day, 0.9);
    if (warned && m.gold >= 20) { addWatch(s, 2); m.gold -= 20; L(s, 'Đêm nay bạn trả 20 bạc xin ngủ nhờ nhà người quen, kẻ đột nhập vồ hụt.', true, 'world'); return; }
    if (warned) L(s, 'Bạn biết trước nhưng không có 20 bạc xin ngủ nhờ, đành ở lại canh chừng.', true, 'world');
    L(s, 'Nửa đêm, một kẻ lạ mặt bịt mặt đột nhập chỗ bạn ngủ.', true, 'world');
    const r = duel(s, scaleFoe(s, { rk: Math.max(2, m.rk + 1 + (effDelta(s) > 0 && (m.notice || 0) >= 20 ? 1 : effDelta(s) < 0 ? -1 : 0)), skills: [], weapon: 3, pad: warned ? 0.9 : 1.2 }), true);
    if (r.win) L(s, 'Bạn giật mình tỉnh dậy và đánh lui kẻ lạ mặt.', true, 'world'); else die(s, 'Bạn bị giết trong giấc ngủ, không biết ai thuê hung thủ.');
  }
  function chayEvent(s) {   // hỏa hoạn lan khắp dãy phố
    const m = s.main, warned = !!m.known.haz_chay, mx = mainStats(s).maxhp; noteSeen(s, 'haz_chay', s.day, 0.9);
    L(s, 'Hỏa hoạn bùng lên ở dãy phố nơi bạn ở.', true, 'world');
    if (warned && m.gold >= 15) { addWatch(s, 2); m.gold -= 15; L(s, 'Bạn trả 15 bạc thuê người khiêng đồ và dọn sang chỗ khác kịp lúc, chỉ hơi bỏng tay.', true, 'world'); m.hp -= mx * 0.08; return; }
    const lost = Math.round(m.gold * 0.3); m.gold -= lost; for (const k in (m.stock || {})) m.stock[k] = Math.floor(m.stock[k] * 0.7); m.hp -= mx * (warned ? 0.45 : 0.85 + 0.3 * rnd(s)) * dng(s);
    if (m.hp <= 0) autoPotion(m);
    if (m.hp <= 0) return die(s, 'Bạn chết trong trận hỏa hoạn.');
    L(s, `Bạn thoát ra được nhưng bị bỏng nặng, mất ${lost} bạc.`, true, 'world');
  }
  const dng = s => ((s.main && W.origins[s.main.origin].danger) || 1);                 // độ khó: mối nguy hung hiểm hơn ở xuất thân nghèo
  const scaleFoe = (s, f) => Object.assign({}, f, { pad: (f.pad || 1) * dng(s) * (1 + 0.08 * effDelta(s)) });
  const hazardWhy = (s, a) => (a.loc === 'rung' || a.loc === 'mo') && s.haz && s.main.known.haz_laula && s.day >= s.haz.laula && s.day <= s.haz.laula + 3 ? 'Lâu la đang lùng sục rừng và mỏ, quá nguy hiểm (bạn đã biết tin)' : null;
  // ---------- TÍNH CÁCH VÀ XU HƯỚNG PHÁT TRIỂN
  const hasT = (n, k) => !!(n && n.traits && n.traits.includes(k));

  // ---------- THỰC LỰC THẬT vs THỰC LỰC THỂ HIỆN
  // m.show: -2 ẩn mình … +2 uy hiếp (số bậc cảnh giới bạn cố tỏ ra thấp / cao hơn thật). m.shamed: bị lật tẩy, mọi người coi bạn yếu hơn.
  // m.notice (0-100): mức bị để ý. Phô trương làm nó tăng, giấu mình làm nó giảm.
  // m.show (PHÁT LỰC): 0 bình thường, 1 phát lực, 2 uy áp. Không còn giả cảnh giới (ẩn mình / phô trương) nên cũng không còn bị lật tẩy; chỉ là mức độ hổ báo.
  const effDelta = s => { const m = s.main; return m ? clamp(m.show || 0, -1, 2) : 0; };   // -1 thu liễm, 0 bình thường, 1 phát lực, 2 uy áp
  const seesTrue = (s, n) => ((hasT(n, 'tinh_mat') || hasT(n, 'am_hiem')) && n.rk >= s.main.rk - 1) || n.rk >= s.main.rk + 3;   // người tinh mắt, hoặc cao hơn bạn nhiều, nhìn thấu cảnh giới thật
  const perceivedBy = (s, n) => { const m = s.main; if (!m) return n.rk; if (seesTrue(s, n)) return m.rk; return Math.max((m.shown || { rk: m.rk }).rk, n.knowRk == null ? -1 : n.knowRk); };   // người khác chỉ thấy CẢNH GIỚI THỂ HIỆN của bạn (không thể giảm), trừ người đã giao thủ hoặc nhìn thấu
  const BULLY = ['khinh_nguoi', 'ta_ac', 'hay_ghet'];
  function menace(s, n) {   // dương = NPC dịu đi (nể, sợ), âm = NPC hung hăng hơn
    if (!s.main || !n) return 0;
    const P = perceivedBy(s, n); let v = 0;
    if (hasT(n, 'nhat_gan') && P >= n.rk) v += 25;
    else if (P > n.rk) v += Math.min(24, 8 * (P - n.rk));
    else if (P < n.rk && BULLY.some(t => hasT(n, t))) v -= Math.min(12, 4 * (n.rk - P));
    if (hasT(n, 'nong_nay')) v -= 10;
    { const Lp = effDelta(s); if (Lp > 0) v += Math.min(24, 10 * Lp) * (n.rk > s.main.rk + 1 ? 0.4 : 1); }   // phát lực khiến người yếu hơn hoặc ngang bạn nể sợ
    return v;
  }
  const affH = (s, id) => s.npcs[id].aff + menace(s, s.npcs[id]);
  const affV = (s, id) => { const n = s.npcs[id]; return n.aff + 4 * (perceivedBy(s, n) - s.main.rk); };
  const moneyMul = s => 1 + 0.07 * effDelta(s);   // người ta trả công hậu hơn cho kẻ có vẻ mạnh
  const powerMul = s => 1 + 0.35 * clamp(Math.log2(Math.max(1, strengthOf(s)) / 12.7) - 1, 0, 5);   // sức mạnh thật (cảnh giới, tiểu cảnh giới, công pháp, vũ khí) càng cao thì làm việc càng hiệu quả   // mạnh hơn thì làm thuê, săn thú, tuần tra, đòi nợ... được trả hậu hơn
  // THU NHẬP THEO TỪNG CÔNG VIỆC: mỗi việc scale theo bộ chỉ số riêng so với người cùng cảnh giới "tay không" (không công pháp, không vũ khí).
  // Chỉ số: Công (atk), Phòng ngự (def), Sinh lực (hp), Nhanh nhẹn (spd), Mị lực (charm), Phong thái (bear: cảnh giới + phát lực + mị lực), Tư chất (tal), Tâm pháp (xin); luôn nhân thêm Khí vận.
  const JOBS = {
    lam_thue: { w: { atk: 0.5, def: 0.45 }, label: 'Công, Phòng ngự' },
    tho_ren: { w: { atk: 0.55, tal: 0.35 }, label: 'Công, Tư chất' },
    tuan_tra: { w: { atk: 0.3, def: 0.3, bear: 0.4 }, label: 'Công, Phòng ngự, Phong thái' },
    san_thu: { w: { atk: 0.4, spd: 0.5 }, label: 'Công, Nhanh nhẹn' },
    ho_tong: { w: { def: 0.35, atk: 0.25, bear: 0.35 }, label: 'Phòng ngự, Công, Phong thái' },
    day_vo: { w: { tal: 0.4, bear: 0.45, xin: 0.3 }, label: 'Tư chất, Phong thái, Tâm pháp' },
    buon_hang: { w: { charm: 0.55, tal: 0.5 }, label: 'Mị lực, Tư chất' },
    xin_an: { w: { charm: 0.7, spd: 0.25 }, label: 'Mị lực, Nhanh nhẹn' }
  };
  const soft = x => x <= 1 ? Math.max(0.5, x) : 1 + 0.85 * Math.log2(x);   // nén bớt chỉ số quá lớn để thu nhập không phình
  function jobRatios(s) {
    const m = s.main, st = mainStats(s), b = statsOf({ rk: m.rk, sub: m.sub || 0, skills: [], weapon: 0, wtype: m.wtype, hf: 1 }), L_ = effDelta(s), chm = charmOf(m);
    return {
      atk: soft(st.atk / b.atk), def: soft(st.def / b.def), hp: soft(st.maxhp / b.maxhp), spd: soft(st.spd / b.spd),
      charm: clamp(chm / (40 + 3 * m.rk), 0.6, 1.8), tal: clamp((m.talent == null ? 55 : m.talent) / 55, 0.6, 1.8),
      bear: (40 + 8 * m.rk + 12 * L_ + 0.25 * (chm - 40 - 3 * m.rk)) / (40 + 8 * m.rk), xin: clamp(Math.sqrt(xinFa(m, 'tinh').T), 0.7, 2.5),
      luck: clamp(1 + (luckOf(s) - 50) / 250, 0.8, 1.2), base: b
    };
  }
  const realmMul = (s, r) => 1 + 0.35 * clamp(Math.log2(Math.max(1, Math.sqrt(r.base.maxhp * r.base.atk)) / 12.7) - 1, 0, 5);   // việc tốt hơn khi cảnh giới cao hơn (chưa tính công pháp)
  function jobMul(s, job) {
    const r = jobRatios(s), J = JOBS[job]; if (!J) return powerMul(s);
    let v = 1; for (const k in J.w) v *= Math.pow(r[k], J.w[k]);
    { const e = effDelta(s), att = e < 0 ? 0.3 : e === 0 ? 0.6 : 1; v = Math.pow(v, att); }   // chỉ dùng cảnh giới thể hiện: không lộ sức mạnh thì không hưởng trọn buff bạc
    v *= r.luck;
    return realmMul(s, r) * clamp(v, 0.5, 4);
  }
  function jobFatigue(s, job) {   // làm đi làm lại cùng một việc thì chán, thu nhập giảm dần (tối đa −40%); đổi việc là hết
    const m = s.main; if (!m) return 1; const jr = m.jobRun && m.jobRun.id === job && s.day - m.jobRun.day <= 1 ? m.jobRun : { id: job, n: 0, day: s.day }; jr.n++; jr.day = s.day; m.jobRun = jr; return Math.max(0.6, 1 - 0.07 * (jr.n - 1));
  }
  const gm = (s, g, job) => Math.max(1, Math.round(g * moneyMul(s) * (job && JOBS[job] ? jobMul(s, job) : powerMul(s)) * (job ? jobFatigue(s, job) : 1)));
  const stanceName = d => W.showNames[String(d)];
  const shownRk = s => (s.main.shown || { rk: s.main.rk }).rk + (effDelta(s) >= 1 ? 0.5 : 0);   // phát lực khiến bạn đủ sức dọa cả người cùng cảnh giới
  const uyChance = (s, fr) => clamp(0.4 + 0.2 * ((s.main.shown || { rk: s.main.rk }).rk - fr - 1) + 0.14 * effDelta(s) + 0.003 * (daoOf(s.main) - 70), 0.05, 0.9);   // tỉ lệ dọa lui đối thủ cảnh giới fr
  function setShow(s, d) {
    const m = s.main; d = clamp(Math.round(d), -1, 2);
    if (!m || s.ended) return { err: 'Không thể đổi' };
    if (m.show === d) return { ok: true };
    m.show = d; m.showDay = s.day; if (d >= 1) revealPower(s, 'chủ động phát lực'); L(s, d === -1 ? 'Bạn thu liễm toàn bộ khí tức, che giấu thực lực.' : d === 0 ? 'Bạn trở lại bình thường, không cố che giấu cũng không phô bày.' : `Bạn ${d === 1 ? 'phát lực' : 'toát ra uy áp'}: khí thế ép người (cảnh giới thật vẫn là ${W.realms[m.rk].name}).`);
    return { ok: true };
  }
  function expose(s, why) {   // bị lật tẩy: phô trương mà không có thực lực
    const m = s.main; m.shamed = 8; m.notice = Math.max(0, (m.notice || 0) - 15);
    for (const id in s.npcs) { const n = s.npcs[id]; if (n.alive) n.aff = clamp(n.aff - (hasT(n, 'chinh_truc') ? 12 : 8), -100, 100); }
    L(s, `${why} Chuyện bạn khoác lác lan khắp thành. Trong 8 ngày mọi người coi bạn yếu hơn thật và quý bạn kém đi.`, true, 'world');
  }
  function traitDrift(s, n) {   // tác dụng hằng ngày của tính cách lên thái độ với bạn
    const m = s.main; if (!m || !n.traits || !n.traits.length) return;
    const d = effDelta(s), P = perceivedBy(s, n); let v = 0;
    if (hasT(n, 'mo_cuong') && P >= n.rk) v += 0.2;
    if (hasT(n, 'khinh_nguoi') && P < n.rk) v -= 0.18;
    if (hasT(n, 'hu_vinh') && d > 0) v += 0.15 * d;
    if (hasT(n, 'tinh_mat') && d > 0) v -= 0.15;
    if (hasT(n, 'nhat_gan') && P > n.rk) v += 0.12;
    if (hasT(n, 'co_hoi')) v += P >= n.rk ? 0.15 : -0.12;
    if (v) n.aff = clamp(n.aff + v, -100, 100);
    if (hasT(n, 'nhan_tu') && m.hungry > 0 && n.aff >= 10 && s.day - (n.giftD || -99) >= 3) { n.giftD = s.day; const g = Math.round(4 * W.pace.gold); m.gold += g; L(s, `${n.name} thấy bạn đói, lén cho ${g} bạc.`, true, 'world'); }
  }
  function stanceTick(s) {
    const m = s.main; if (!m || s.ended) return;
    if ((m.shamed || 0) > 0) m.shamed--;
    m.covet = Math.max(0, (m.covet || 0) - 1.2); m.watch = Math.max(0, (m.watch || 0) - 1.5);
    attDecay(s); if (m._tierUp) { attend(s, 2.2 * m._tierUp); m._tierUp = 0; }
    { const d0 = effDelta(s); if (d0 > 0) { attend(s, 0.35 * d0, true); revealPower(s, 'đang phát lực'); } }
    for (const id in s.npcs) { const x = s.npcs[id]; if (x.alive && x.leak && trSum(x, 'co_hoi', 'hao_phong', 'hu_vinh') >= 0.3 && hr(s, 'leak', s.day, id) < 0.25) { x.leak = false; revealPower(s, 'tin đồn từ ' + x.name); } }
    if (!s.pending && s.day >= 3 && !s.flags.assaultDone) {   // chú ý cao ở người hiếu thắng / tham lam thì họ ra tay
      let bc = null, bt = null; for (const id in s.npcs) { const x = s.npcs[id]; if (!x.alive || x.fac === 'trai') continue; if ((x.att || 0) >= 40 && daoOf(x) >= 30 && CHAL_T.some(tt => hasT(x, tt)) && x.rk >= m.rk && x.rk <= Math.min(4, clamp(m.rk + effDelta(s), 0, CAP)) && (!bc || x.att > s.npcs[bc].att)) bc = id; if ((x.att || 0) >= 45 && COVET_T.some(tt => hasT(x, tt)) && (x.greed || 0) >= 0.45 && (!bt || x.att > s.npcs[bt].att)) bt = id; }
      if (bt && rnd(s) < Math.min(0.3, (s.npcs[bt].att - 35) / 200)) { covetEvent(s, bt); }
      else if (bc && (m.shamed || 0) <= 0 && rnd(s) < Math.min(0.25, (s.npcs[bc].att - 35) / 250)) { challenge(s, bc); }
    }
    if ((m.covet || 0) >= 30 && !s.pending && s.day >= 3 && !s.flags.assaultDone && rnd(s) < Math.min(0.3, (m.covet - 20) / 250)) covetEvent(s);
    const d = effDelta(s);
    m.notice = clamp((m.notice || 0) + (d > 0 ? 4 * d : d < 0 ? -5 : -3), 0, 100);
    if (d > 0 && (m.shamed || 0) <= 0 && !s.pending && s.day >= 3 && (m.notice || 0) >= 25 && !s.flags.assaultDone && s.day < s.sched.assault - 1 && rnd(s) < Math.min(0.2, (m.notice - 20) / 450)) challenge(s);
  }
  const CHAL_T = ['hieu_thang', 'khinh_nguoi', 'hay_ghet', 'ta_ac', 'ai_ky', 'nong_nay'];
  const challengePrice = s => Math.round(14 * (s.main.rk + 1) * W.pace.gold);
  function challenge(s, forceId) {
    const m = s.main, P = clamp(m.rk + (effDelta(s) >= 1 ? 1 : 0), 0, CAP), c = [];
    if (forceId) c.push([forceId, 1]);
    if (!forceId) for (const id in s.npcs) { const n = s.npcs[id]; if (!n.alive || n.fac === 'trai' || daoOf(n) < 30 || hasT(n, 'nhat_gan') || n.rk < m.rk || n.rk > P || n.rk > 4) continue; const w = CHAL_T.reduce((a, t) => a + (hasT(n, t) ? (t === 'hieu_thang' ? 3 : 1) : 0), 0); if (w) c.push([id, w]); }
    if (!c.length) return;
    let r = rnd(s) * c.reduce((a, x) => a + x[1], 0), id = c[0][0]; for (const x of c) { if (r < x[1]) { id = x[0]; break; } r -= x[1]; }
    const n = s.npcs[id], pr = challengePrice(s);
    s.pending = { id: 'challenge', npc: id, price: pr, text: `${n.name} (${W.realms[n.rk].name}) thấy bạn phát lực ép người, tự cho mình là cao thủ, bước ra chặn đường thách đấu: "Cho tôi mở mang tầm mắt xem nào!" Người xung quanh kéo ra xem.` + foeBrief(s, unitOf(s, id), n.name),
      options: [{ id: 'nhan', label: 'Nhận lời tỉ thí (bị thương nếu thua' + (effDelta(s) > 0 ? ', thua thì mất mặt' : '') + ')' }, { id: 'nhun', label: `Chắp tay nhường nhịn, tặng ${pr} bạc cho đỡ mất mặt` }, { id: 'tu_choi', label: 'Từ chối thẳng thừng' }] };
  }
  function challengeResolve(s, opt) {
    const p = s.pending0, m = s.main, n = s.npcs[p.npc], d = effDelta(s);
    if (opt === 'nhun' && m.gold >= p.price) { m.gold -= p.price; n.aff += 3; m.notice = Math.max(0, m.notice - 8); L(s, `Bạn nhường nhịn ${n.name}, tặng ${p.price} bạc. Đám đông tản đi, chẳng ai lấy làm lạ.`, true, 'world'); return; }
    if (opt === 'tu_choi' || opt === 'nhun') {
      n.aff = clamp(n.aff - (d > 0 ? 6 : 3), -100, 100); if (d > 0) m.notice = Math.max(0, (m.notice || 0) - 3);
      if (d > 0) { L(s, `Bạn phát lực ép người mà lại không dám nhận lời thách đấu của ${n.name}. Người xung quanh cười chê.`, true, 'world'); return; } L(s, `Bạn từ chối ${n.name}. Họ nhếch mép bỏ đi.`, true, 'world'); return;
    }
    const r = duel(s, unitOf(s, p.npc), false);
    if (r.win) { n.aff = clamp(n.aff + 10, -100, 100); m.notice = Math.max(0, m.notice - 15); L(s, `Bạn thắng ${n.name} trước mắt mọi người. Uy danh nổi lên, ${n.name} phục.`, true, 'world'); return; }
    n.aff = clamp(n.aff - (d > 0 ? 5 : 1), -100, 100); L(s, d > 0 ? `Bạn thua ${n.name} ngay giữa phố khi đang phát lực ép người, mất mặt không ít.` : `Bạn thua ${n.name}, bị thương nhưng cũng không mất mặt.`, true, 'world');
  }

  // ---------- THỊ TRƯỜNG ĐẦU CƠ: giá chạy theo biến cố định sẵn (ôn dịch, hỏa hoạn, ngày công thành). Biết trước nhờ mô phỏng thì có lời.
  const ramp = (d, a, b) => d <= a ? 0 : d >= b ? 1 : (d - a) / (b - a);
  const bell = (d, c, w) => Math.exp(-Math.pow((d - c) / w, 2));
  const mktItem = id => W.market.items.find(i => i.id === id);
  function mktMult(s, id, d) {
    const a = s.sched.assault, hz = s.haz || {}, cf = s.sched.mktCfg[id];
    if (id === 'thuoc') return 1 + cf.amp * bell(d, (hz.dich || 10) + 1, 2.2) + 0.25 * ramp(d, a - 8, a - 2);
    const r = id === 'gao' ? ramp(d, a - 9, a - 2) : ramp(d, a - 12, a - 2);
    const fire = id === 'gao' ? 0.3 * bell(d, (hz.chay || 20) + 1, 2.5) : 0.45 * bell(d, (hz.chay || 20) + 2, 2.5);
    return cf.up ? 1 + cf.amp * r + fire : 1 - 0.45 * r + fire;
  }
  function mktNoise(s, id, d) { let x = ((s.sched.mkt || 1) ^ Math.imul(d * 31 + id.charCodeAt(0) * 7, 2654435761)) >>> 0; x = Math.imul(x ^ (x >>> 15), 2246822519) >>> 0; x ^= x >>> 13; x = Math.imul(x, 3266489917) >>> 0; const u = ((x ^ (x >>> 16)) >>> 0) / 4294967296; let v = u * 0.3 - 0.15; const sh = (x >>> 5) % 100; if (sh < 7) v += (x >>> 13) % 2 ? 0.2 : -0.18; return v; }   // nhiễu ±15%, thỉnh thoảng có cú sốc giá ngoài dự báo
  const mktPrice = (s, id, d) => Math.max(1, Math.round(mktItem(id).base * mktMult(s, id, d == null ? s.day : d) * (1 + mktNoise(s, id, d == null ? s.day : d))));
  function mktInfo(s, id) {   // 'up:ngày_cực_trị:phần_trăm:ngày_bắt_đầu_thấy'
    const a = s.sched.assault, cf = s.sched.mktCfg[id]; let best = 1, bd = 1, lo = 1, ld = 1;
    for (let d = 1; d <= a; d++) { const v = mktMult(s, id, d); if (v > best) { best = v; bd = d; } if (v < lo) { lo = v; ld = d; } }
    const hz = s.haz || {}, from = id === 'thuoc' ? (hz.dich || 10) - 1 : id === 'gao' ? a - 9 : a - 12;
    return cf.up || best - 1 >= 1 - lo ? `up:${bd}:${Math.round((best - 1) * 100)}:${Math.max(1, from)}` : `down:${ld}:${Math.round((1 - lo) * 100)}:${Math.max(1, from)}`;
  }
  const mktParse = v => { const p = String(v).split(':'); return { up: p[0] === 'up', day: +p[1], pct: +p[2], from: +p[3] }; };
  const stockValue = s => { let v = 0; for (const it of W.market.items) v += ((s.main.stock || {})[it.id] || 0) * mktPrice(s, it.id); return v; };
  const wealthOf = s => s.main.gold + Math.round(stockValue(s) * 0.96) - (s.main.debt || 0);
  function trade(s, id, qty) {   // qty > 0 mua, < 0 bán. Không tốn ngày. Chênh lệch mua-bán, kho, hạn mức tiền, LƯỢNG HÀNG CHỢ CÓ MỖI NGÀY, và bị cạnh tranh nếu đã bán tin giá này cho người khác.
    const m = s.main, it = mktItem(id); if (!m || !it || s.ended) return { err: 'Không giao dịch được' };
    m.stock = m.stock || {}; m.stockCost = m.stockCost || {};
    const have = m.stock[id] || 0, d = effDelta(s), p = mktPrice(s, id), rv0 = (m.soldMkt || {})[id], rv = rv0 && s.npcs[rv0.buyer] && s.npcs[rv0.buyer].alive ? rv0 : null;
    const noteRival = () => { if (rv && !s.sim && badRoll(s, 0.5)) { const n = s.npcs[rv.buyer]; n.aff = clamp(n.aff - 4, -100, 100); L(s, `${n.name} đang đầu cơ theo chính tin bạn đã bán, giành hàng và đẩy giá. Họ bắt đầu ghét bạn.`, true, 'world'); } };
    if (qty > 0) {
      const lim = mktLimit(s, id), got = m.boughtDay && m.boughtDay.d === s.day ? (m.boughtDay.u[id] || 0) : 0, holdCap = W.market.hold + tagFxSum(m, 'hold');
      const q = Math.min(qty, holdCap - have, lim - got);
      const unit = Math.max(1, Math.round(p * (1 + W.market.spread - 0.015 * d + 0.1 * (m.watch || 0) / 100) * tagFxMul(m, 'buyMul') * (rv ? 1.08 : 1) * (1 + 0.008 * (got + q / 2))));   // bị để ý hoặc bị cạnh tranh thì người bán nâng giá; mua nhiều trong ngày thì trượt giá
      if (lim - got <= 0) return { err: `Hôm nay chợ đã hết ${it.name} bán cho bạn (mỗi ngày chợ chỉ có khoảng ${lim} đơn vị)` };
      if (q <= 0) return { err: 'Kho đã đầy (tối đa ' + holdCap + ' mỗi loại)' };
      const cost = unit * q; if (m.gold < cost) return { err: `Thiếu ${cost} bạc` };
      if ((m.tradedToday || 0) + cost > W.market.dailyCap) return { err: `Hạn mức giao dịch mỗi ngày là ${W.market.dailyCap} bạc` };
      if (q >= 7) addWatch(s, Math.min(30, q * 1.2) * tagFxMul(m, 'tradeWatch'));   // mua số lượng lớn thì có người để ý (tính theo số đơn vị, không theo giá trị)
      m.gold -= cost; m.stock[id] = have + q; m.stockCost[id] = (m.stockCost[id] || 0) + cost; m.tradedToday = (m.tradedToday || 0) + cost;
      m.boughtDay = { d: s.day, u: Object.assign({}, m.boughtDay && m.boughtDay.d === s.day ? m.boughtDay.u : {}, { [id]: got + q }) };
      noteRival();
      return { ok: true, text: `Mua ${q} ${it.name} giá ${unit}/đơn vị, hết ${cost} bạc.${q < qty ? ` (chợ chỉ còn đủ ${q} đơn vị hôm nay)` : ''}` };
    }
    const q = Math.min(-qty, have); if (q <= 0) return { err: 'Bạn không có hàng để bán' };
    const soldU = m.sellDay && m.sellDay.d === s.day ? m.sellDay.u : 0;
    const unit = Math.max(1, Math.round(p * (1 - W.market.spread + 0.015 * d) * tagFxMul(m, 'sellMul') * (rv ? 0.96 : 1) * Math.max(0.5, 1 - 0.008 * (soldU + q / 2)))), gain = unit * q;   // bán nhiều trong ngày thì giá tụt
    m.sellDay = { d: s.day, u: soldU + q };
    const avg = (m.stockCost[id] || 0) / have; m.stockCost[id] = Math.max(0, (m.stockCost[id] || 0) - avg * q);
    m.gold += gain; m.stock[id] = have - q; if (gain - avg * q > 60) addCovet(s, Math.min(30, (gain - avg * q) / 18 * (1 + (m.watch || 0) / 60)));
    noteRival();
    return { ok: true, text: `Bán ${q} ${it.name} giá ${unit}/đơn vị, thu ${gain} bạc (${gain - Math.round(avg * q) >= 0 ? 'lãi' : 'lỗ'} ${Math.abs(gain - Math.round(avg * q))}).` };
  }

  const PATHMUL = { vo_dao: 1.15, quyen_muu: 0.95, gia_dinh: 1.0, tai_loc: 0.9 };
  const pathMul = n => PATHMUL[n.path] || 1;
  const mentorBoost = (s, n) => { for (const r of W.rels) if (r[2] === 'thaytro' && r[1] === n.id && s.npcs[r[0]].alive && hasT(s.npcs[r[0]], 'thuong_de_tu')) return 1.15; return 1; };
  const ALIGN = { canh_bao: 1, vach_tran: 1, tuan_tra: 0.5, nhap_nha_mon: 0.5, giup_viec: 0.3, quy_phuc: -1, hoi_lo: -0.6 };
  function moralApply(s, id) {   // người chính trực quý việc nghĩa, kẻ tà ác quý việc ác
    const al = ALIGN[id]; if (!al) return;
    for (const nid in s.npcs) { const n = s.npcs[nid]; if (!n.alive || !n.traits) continue; let dl = 0; if (hasT(n, 'chinh_truc')) dl += al * 4; if (hasT(n, 'ta_ac')) dl -= al * 3; if (dl) n.aff = clamp(n.aff + dl, -100, 100); }
  }
  // ---------- KỲ NGỘ DO NPC SINH RA (cần đủ điều kiện hảo cảm / gặp mặt / sự kiện; có dấu hiệu báo trước, có thể né nếu biết tin)
  const met = (s, id) => s.npcs[id].met || 0;
  const goodAff = (id, a, mt) => s => s.npcs[id].alive && s.npcs[id].aff >= a && met(s, id) >= (mt || 0);
  const NAMED_ENC = new Set(['hang_thit', 'tlh_dau', 'tuan_dinh', 'boss_truy', 'chu_com']);   // kỳ ngộ xấu mà chính NPC đó ra mặt (thắng thì được chọn cách xử trí)
  const ENC = [];   // ĐÃ BỎ kỳ ngộ riêng từng nhân vật: ra tay ác (huntTick) và chỉ điểm / báo tin (visitTick) giờ tự sinh theo tu vi, tính cách, chú ý, nghi ngờ, thèm muốn
  ENC.forEach(e => { W.infoLabels['enc_' + e.id] = e.label; });
  const encForecast = (s, e) => { const d = encForecast0(s, e); return d != null && d - s.day <= (W.rumor || { hazard: 7 }).hazard ? d : null; };   // tin đồn chỉ nhìn được vài ngày tới
  const encForecast0 = (s, e) => { const st = s.enc[e.id]; if (st) return st.st === 'tell' ? st.due : null; return e.cond(s) && s.day <= s.encDay[e.id] + 6 * TM ? Math.max(s.encDay[e.id], s.day, e.min * TM) + (e.kind === 'bad' ? 2 : 1) : null; };
  function encOptions(e, s) {
    if (e.kind === 'good') return [{ id: 'nhan', label: 'Đón nhận' }];
    const o = [{ id: 'doi_pho', label: e.lethal === false ? 'Đánh trả' : 'Liều mạng đối phó (có thể mất mạng)' }, { id: 'chay', label: 'Bỏ chạy (có thể thoát)' }];
    if (e.pay) o.unshift({ id: 'hoa_giai', label: `Nhượng bộ, tặng ${e.pay} bạc để dàn hòa` });
    { const fr = e.foe(s).rk; if (shownRk(s) > fr) o.unshift({ id: 'uy_hiep', label: `Lộ khí thế uy hiếp (thực lực thật: ${W.realms[s.main.rk].name}${effDelta(s) > 0 ? ', đang phát lực' : ''}; khoảng ${Math.round(uyChance(s, fr) * 100)}% chúng lùi, nếu không chúng ra tay)` }); }
    if (s.main.known['enc_' + e.id] && s.main.gold >= 20) o.unshift({ id: 'tranh', label: 'Đã biết trước, trả 20 bạc nhờ người dẫn lối khác tránh mặt' });
    return o;
  }
  function encTick(s) {
    const m = s.main; if (!m || s.ended || s.pending || !s.encDay) return;
    for (const e of ENC) {
      const st = s.enc[e.id];
      if (!st) {
        if (s.day >= s.encDay[e.id] && s.day >= e.min * TM && e.cond(s)) { s.enc[e.id] = { st: 'tell', due: s.day + (e.kind === 'bad' ? 2 : 1) }; L(s, e.tell, true, 'world'); noteSeen(s, 'enc_' + e.id, s.enc[e.id].due, 0.85); }
      } else if (st.st === 'tell' && s.day >= st.due) {
        if (e.kind === 'bad' && !e.cond(s)) { st.st = 'done'; st.gone = true; L(s, 'Mối hiềm khích đã nguôi, chuyện không xảy ra.', true, 'world'); continue; }
        st.st = 'fire'; s.pending = { id: 'enc', enc: e.id, text: e.text + (e.kind === 'bad' ? foeBrief(s, scaleFoe(s, e.foe(s)), s.npcs[e.npc].name) : ''), options: encOptions(e, s) }; return;
      }
    }
  }
  // ---------- THẮNG KẺ ĐỊCH: giết và lục soát, tha và đòi bồi thường, hoặc tha không đòi gì. Mỗi lựa chọn kéo theo thù hận hoặc hậu quả khác nhau.
  function lootOf(s, n) { return Math.max(5, Math.round((10 + 14 * n.rk) * (0.6 + (n.greed || 0.5)) * W.pace.gold * (0.7 + 0.6 * goodU(s)))); }   // của cải kẻ địch mang theo, theo cảnh giới và độ tham
  function victory(s, id, ctx) {
    const n = s.npcs[id], L0 = lootOf(s, n), comp = Math.round(L0 * 1.2), proud = hasT(n, 'hieu_thang') || hasT(n, 'ai_ky') || hasT(n, 'hay_ghet') || hasT(n, 'nong_nay');
    // KẺ BẠI TỰ QUYẾT ĐỊNH thái độ: kẻ kiêu hãnh thà chết không van xin; kẻ tham sống thì xin tha và dâng bạc; còn lại chỉ quỳ xin tha.
    const plea = proud ? 'defy' : (hasT(n, 'tham') || (n.greed || 0) >= 0.6) ? 'pay' : 'beg';
    const GI = { id: 'giet', label: 'Kết liễu rồi lục soát (lấy khoảng ' + Math.round(L0 * 1.5) + ' bạc, nhưng người thân và phe của hắn sẽ tìm bạn trả thù)' };
    const opts = plea === 'defy' ? [GI, { id: 'tha', label: 'Tha cho hắn (hắn coi là sỉ nhục, hận bạn hơn; chỉ người chính trực mới nể)' }]
      : plea === 'pay' ? [{ id: 'boi_thuong', label: 'Nhận ' + comp + ' bạc bồi thường rồi tha (hắn ghi hận nhẹ)' }, { id: 'tha', label: 'Tha, không nhận gì' }, GI]
      : [{ id: 'tha', label: 'Tha mạng cho hắn (hắn biết ơn, hảo cảm tăng nhẹ)' }, GI];
    const txt = plea === 'defy' ? 'Hắn nghiến răng nhìn bạn: "Muốn giết thì giết, ta không van xin!"' : plea === 'pay' ? 'Hắn run rẩy dâng túi bạc: "Tha cho tôi, tôi xin bồi thường ' + comp + ' bạc!"' : 'Hắn quỳ sụp xuống, van xin tha mạng.';
    s.pending = { id: 'victory', npc: id, ctx, loot: L0, comp, plea, text: 'Bạn đánh bại ' + n.name + '. ' + txt + ' Bạn xử trí thế nào?', options: opts };
  }
  function victoryResolve(s, opt) {
    const p = s.pending0, m = s.main, n = s.npcs[p.npc], proud = hasT(n, 'hieu_thang') || hasT(n, 'ai_ky') || hasT(n, 'hay_ghet') || hasT(n, 'nong_nay'), honor = hasT(n, 'chinh_truc') || hasT(n, 'trung_dung') || hasT(n, 'trong_nghia');
    if (opt === 'giet') {
      n.alive = false; m.kills++; const g = Math.round(p.loot * 1.5); m.gold += g; let t = `Bạn kết liễu ${n.name} và lục soát được ${g} bạc.`;
      if (lrnd(s) < 0.35) { m.potions.tieu++; t += ' Trong người hắn còn một viên Tiểu hồi huyết đan.'; }
      L(s, t, true, 'world'); slain(s, p.npc, (n.just || 0) < -0.3);   // kẻ ác bị giết thì người tốt ít trách, người thân vẫn thề báo thù
      if (n.fac === 'nha') { s.npcs.bo_dau.aff = clamp(s.npcs.bo_dau.aff - 35, -100, 100); s.npcs.huyen_lenh.aff = clamp(s.npcs.huyen_lenh.aff - 25, -100, 100); addWatch(s, 25); L(s, 'Giết người của nha môn: bổ đầu và huyện lệnh ghi hận bạn.', true, 'world'); }
      else if (n.fac === 'tlh') { s.npcs.tlh_bang.aff = clamp(s.npcs.tlh_bang.aff - 40, -100, 100); L(s, 'Thanh Long Hội thề lấy đầu kẻ đã giết người của chúng.', true, 'world'); }
      else addWatch(s, 8);
    } else if (opt === 'boi_thuong') {
      m.gold += p.comp; n.aff = clamp(n.aff - (proud ? 14 : 5), -100, 100); n.morale = clamp(n.morale - 0.05, 0.6, 1.4);
      L(s, `${n.name} nhăn nhó móc ${p.comp} bạc bồi thường rồi lủi đi.${proud ? ' Mối hận này sẽ không dễ phai.' : ''}`, true, 'world');
    } else {
      n.aff = clamp(n.aff + (honor ? 10 : proud ? -8 : 4), -100, 100);
      L(s, `Bạn tha cho ${n.name}. ${honor ? 'Hắn cúi đầu, từ nay nể trọng bạn.' : proud ? 'Hắn coi đó là sự sỉ nhục.' : 'Hắn lặng lẽ bỏ đi.'}`, true, 'world');
    }
  }
  function encResolve(s, opt) {
    const p = s.pending0, e = ENC.find(x => x.id === p.enc), m = s.main, n = s.npcs[e.npc]; s.enc[e.id].st = 'done';
    if (e.kind === 'good') { L(s, e.good(s), true, 'world'); n.aff = Math.min(100, n.aff + 5); return; }
    if (opt === 'tranh') { addWatch(s, 2); m.gold -= 20; L(s, 'Bạn đi lối khác, họ không tìm thấy bạn (-20 bạc).', true, 'world'); return; }
    if (opt === 'uy_hiep') { if (lrnd(s) < uyChance(s, e.foe(s).rk)) { n.aff = clamp(n.aff - 2, -100, 100); m.notice = clamp((m.notice || 0) + 2, 0, 100); L(s, `${n.name} thấy khí thế của bạn, tái mặt rồi lùi bước.`, true, 'world'); return; } L(s, `${n.name} không tin khí thế của bạn, vẫn ra tay.`, true, 'world'); }
    if (opt === 'hoa_giai' && m.gold >= e.pay) { m.gold -= e.pay; if (lrnd(s) < 0.55) { n.aff += 25; L(s, `${n.name} nhận quà, nguôi giận.`, true, 'world'); return; } L(s, `${n.name} nhận quà rồi vẫn trở mặt ra tay.`, true, 'world'); }
    if (opt === 'chay' && lrnd(s) < (e.esc || 0.3) + 0.08 * m.rk) { L(s, 'Bạn chạy thoát trong gang tấc.', true, 'world'); return; }
    if (opt === 'hoa_giai') L(s, 'Bạn không đủ tiền, họ không buồn nghe.', true, 'world');
    if (opt === 'chay') L(s, 'Bạn bị bắt kịp.', true, 'world');
    const r = duel(s, scaleFoe(s, hasT(n, 'am_hiem') ? Object.assign({}, e.foe(s), { pad: (e.foe(s).pad || 1) * 1.15 }) : e.foe(s)), e.lethal !== false);
    if (r.win) {
      if (NAMED_ENC.has(e.id)) { L(s, `Bạn đánh bại ${n.name}.`, true, 'world'); return victory(s, e.npc, 'enc'); }
      const g = Math.round(lootOf(s, n) * 0.4); m.gold += g; m.kills++; L(s, `Bạn đánh lui bọn côn đồ do ${n.name} sai tới và lục túi chúng được ${g} bạc.`, true, 'world'); n.aff -= 5; return;
    }
    if (e.lethal === false) { const lost = Math.round(m.gold * (e.loss || 0.3)); m.gold -= lost; L(s, `Bạn bị đánh và mất ${lost} bạc.`, true, 'world'); return; }
    die(s, e.die);
  }
  function condTick(s) {
    const m = s.main; if (!m || s.ended) return;
    m.luck += ((m.luckBase || 50) - m.luck) * 0.03;
    { const b = m.daoBase || W.daoFx.base, d = daoOf(m); m.dao = clamp(d < b ? Math.min(b, d + W.daoFx.rec + W.daoFx.recPct * (b - d)) : Math.max(b, d - 0.7), 0, 100);
      if (d < W.daoFx.low && rnd(s) < 0.25) { m.mind = Math.max(0, mindNow(m) - 12); L(s, 'Đạo tâm lung lay: tâm thần bất ổn, ý chí mỏi mệt (tâm lực −12).', true, 'world'); } }
    if (m.condD > 0) { m.condD--; if (m.condD === 0 && m.cond === 'sung') m.cond = 'khoe'; }
    if (m.plague > 0) {   // bệnh dịch hoành hành: mất máu mỗi ngày cho tới khi chữa hoặc hết đợt
      m.plague--; m.hp -= mainStats(s).maxhp * 0.12 * dng(s);
      if (m.hp < mainStats(s).maxhp * 0.4) autoPotion(m);
      if (m.hp <= 0) return die(s, 'Bạn chết vì bệnh dịch.');
      L(s, 'Bệnh dịch hành hạ, bạn mất sức.', true, 'world');
    }
    if (m.hungry >= 2 && m.cond !== 'benh') { m.cond = 'benh'; L(s, 'Đói lả làm bạn đổ bệnh: sức chiến đấu giảm.', true, 'world'); }
    else if (m.cond === 'benh' && m.hungry === 0 && rnd(s) < 0.05) { m.cond = 'khoe'; L(s, 'Bệnh đã khỏi.', true, 'world'); }
    else if (m.cond === 'khoe' && rnd(s) < 0.004) { m.cond = 'benh'; L(s, 'Trúng gió độc, đổ bệnh: sức chiến đấu giảm.', true, 'world'); }
    const mx = mainStats(s).maxhp; if (m.hp > mx) m.hp = mx;
  }
  function slain(s, id, justified) {   // người thân của kẻ bị hại thề báo thù
    for (const r of RELS[id] || []) {
      const R = W.relTypes[r.t], n = s.npcs[r.o]; if (!R || R.revenge <= 0 || !n || !n.alive || (justified && n.just > 0.3)) continue;
      n.aff = clamp(n.aff - 45 * R.revenge * (hasT(n, 'thuong_gia_dinh') ? 1.5 : 1), -100, 100); n.morale = clamp(n.morale + 0.12 * R.revenge, 0.6, 1.4);
      L(s, `${n.name} (${R.name} của ${s.npcs[id].name}) căm hận bạn.`, true, 'world');
    }
  }
  function endDay(s) { s._eod = 1; try { return endDay0(s); } finally { s._eod = 0; } }
  function endDay0(s) {
    if (s.epi) return;
    s.day++; refreshKnown(s);
    if (s.main) { s.main.simsToday = 0; s.main.goldToday = 0; s.main.tradedToday = 0; }
    upkeep(s); if (s.ended) return;
    if (s.main && s.main.debt > 0) { const m_ = s.main; m_.debt = Math.round(m_.debt * (1 + loanRate(m_))); if (s.day >= 18 && m_.debt > 150) s.npcs.tuu_lau.aff = clamp(s.npcs.tuu_lau.aff - 1, -100, 100); }   // nợ chồng lãi; nợ lớn kéo dài thì chủ nợ ghét
    if (s.main) { const mm = s.main; const k_ = mm.hungry > 0 || mm.cond === 'benh' ? 0.7 : 1; const wk = W.vigor.wake == null ? 1 : W.vigor.wake; mm.mind = Math.min(mindMax(mm), mindNow(mm) + mindMax(mm) * wk * k_); mm.body = Math.min(bodyMax(mm), bodyNow(mm) + bodyMax(mm) * wk * k_); }   // ngủ dậy chỉ hồi khoảng một nửa (đói hoặc bệnh thì chỉ hồi 70% mức đó)
    worldTick(s); heavenTick(s); condTick(s); if (s.ended) return;
    stanceTick(s);
    if (s.report && s.report.events === 0 && !s.ended) { const pool = FLAVOR.concat(s.main ? (FLAVOR_ORIGIN[s.main.origin] || []) : []); L(s, pool[Math.floor(rnd(s) * pool.length)] + ' Không có gì mới.', true, 'flavor'); }
    if (!s.ended && !s.pending && s.day >= s.sched.assault && !s.flags.assaultDone) startAssault(s);
    if (!s.ended && !s.pending && s.day > 45 * TM) finish(s, s.main ? 'binh_di' : 'mac_dinh');
  }
  function finish(s, id) {
    if (s.ended) return;
    if (s.sim && !s.epi && s.main && s.main.hp > 0 && id !== 'chet' && id !== 'mac_dinh') return enterEpi(s, id);
    s.ended = Object.assign({ id, day: s.day }, W.endings[id]); s.pending = null;
  }
  function die(s, msg) { if (s.main) s.main.hp = 0; L(s, msg); finish(s, 'chet'); }

  // ---------- HẬU KỲ NGOÀI TRẤN (chỉ trong mô phỏng, mơ hồ): thực tại kết thúc khoảng ngày 30, mô phỏng vẫn chạy tiếp
  const OUT_SKILL = { tong_mon: 'thanh_van' };
  const defaultPath = planId => planId === 'roi_thanh' ? 'du_dao' : planId === 'phu_ho' ? 'buon' : 'tong_mon';
  const VAGUE = {
    tong_mon: ['Bạn theo các sư huynh luyện công trên núi, ngày ngày chẳng nghe tin tức thành cũ.', 'Tông môn giao việc vặt, bạn vừa làm vừa tìm cách lĩnh hội thêm.', 'Có đại nhân vật qua lại tông môn, bạn đứng xa nhìn theo.'],
    buon: ['Bạn theo thương đội đi qua mấy trấn lạ, giá hàng mỗi nơi một khác.', 'Trên đường có kẻ dòm ngó hàng hóa, bạn phải cẩn thận từng bước.', 'Một mối làm ăn mới được mở ở trạm kế tiếp.'],
    an_nhan: ['Bạn thuê một căn nhà nhỏ nơi vùng quê, ngày ngày trồng rau, đọc sách.', 'Tin tức bên ngoài đến chậm, bạn nghe mà chẳng thấy liên quan.', 'Lâu lâu có khách lạ ghé nhà, bạn khéo léo tiếp rồi tiễn đi.'],
    du_dao: ['Bạn đi từ vùng này sang vùng khác, không có nơi nào quen thuộc.', 'Có lúc ngủ nhờ chùa hoang, có lúc ngủ giữa rừng.', 'Giang hồ rộng lớn, kẻ mạnh hơn bạn nhiều lần ở khắp nơi.']
  };
  function enterEpi(s, id) {
    const m = s.main; s.vEnding = id; s.pending = null;
    const kind = ['vuot_gioi', 'that_thu', 'phan_do'].includes(id) ? 'out' : ['hac_dao', 'bong_toi'].includes(id) ? 'purge' : 'stay';
    s.epi = { kind, day0: s.day, path: s.simPath || 'tong_mon', wanted: id === 'phan_do', hero: ['anh_hung', 'thanh_quan', 'dep_trai'].includes(id) };
    L(s, `【ngoài trấn】 Thực tại tới đây khép lại (${W.endings[id].title}). Mô phỏng vẫn tiếp tục, nhưng những gì xảy ra sau đây chỉ là phỏng đoán mơ hồ.`, true, 'world');
    if (kind === 'out') outInit(s);
  }
  function outInit(s) {
    const e = s.epi; e.kind = 'out'; e.k0 = s.day; e.decided = false;
    L(s, `【ngoài trấn】 Bạn rời Thanh Hà Thành${e.wanted ? ', mang tiếng kẻ phản loạn nên bị truy nã' : ''}.`, true, 'world');
  }
  const outLevel = s => 4 + Math.max(0, s.day - 30) / 10;   // thế giới bên ngoài nguy hiểm hơn nhiều so với một trấn nhỏ, càng về sau càng nguy hiểm
  function epiDay(s) {
    const m = s.main, e = s.epi; s.day++; s.t = W.day.wake; const k = s.day - e.day0;
    if (m.fast > 0) m.fast--; else if (m.gold >= W.misc.mealCost) { m.gold -= W.misc.mealCost; m.hungry = 0; } else if (m.dan > 0 && s.sim) { m.dan--; m.fast = W.misc.tichcoc.days - 1; m.hungry = 0; }
    else { m.hungry++; if (m.hungry >= 3) { m.hp -= mainStats(s).maxhp * 0.06; if (m.hp <= 0) return die(s, '【ngoài trấn】 Bạn chết đói nơi đất khách.'); } }
    if (e.kind === 'out') outTick(s, s.day - e.k0); else if (e.kind === 'purge') purgeTick(s, k); else stayTick(s, k);
    if (s.ended) return;
    heavenTick(s); condTick(s);
  }
  function quietGain(s, f) {
    const m = s.main, g = need(s) / 20 * f * (0.7 + 0.6 * goodU(s)) * (0.6 + (m.talent || 60) / 150) * condF(m.cond);
    gainPw(s, g); for (const sk of m.equip) addMas(m, sk, f / 16 * 8);
  }
  function stayTick(s, k) {   // thành giữ được: cuộc sống tiếp diễn, người có công thì được quan phủ để ý
    const e = s.epi; quietGain(s, 0.8);
    if (s.day === W.epi.purge && !e.noted) { e.noted = true; if (e.hero) { s.main.gold += 60; L(s, '【ngoài trấn】 Quan phủ nghe danh bạn, mời vào làm việc và ban thưởng 60 bạc.', true, 'world'); } else L(s, '【ngoài trấn】 Tin từ bên trên: quan phủ đã dẹp xong tàn dư sơn tặc quanh vùng. Thành bình yên, đời sống bạn vẫn như cũ.', true, 'world'); }
    else if (k % 10 === 0) L(s, '【ngoài trấn】 Thanh Hà Thành sống yên ổn, bạn lặng lẽ tu luyện.', true, 'world');
  }
  function purgeTick(s, k) {   // thành rơi vào tay sơn tặc: bên trên sẽ diệt cả thành, ai ở lại thì chết
    const m = s.main, e = s.epi; quietGain(s, 0.6);
    if (s.day === W.epi.purge - 3) {
      L(s, '【ngoài trấn】 Có tin quân phủ sắp kéo tới dẹp loạn thành bị sơn tặc chiếm.', true, 'world');
      if (lrnd(s) < clamp(0.25 + 0.12 * m.rk, 0.25, 0.85)) { e.wanted = true; L(s, '【ngoài trấn】 Bạn nhanh chân bỏ trốn khỏi thành, từ nay mang tiếng kẻ theo phản loạn.', true, 'world'); outInit(s); return; }
    }
    if (s.day >= W.epi.purge) die(s, '【ngoài trấn】 Quân phủ tiến vào, cả Thanh Hà Thành bị diệt. Bạn không kịp chạy.');
  }
  function outTick(s, k) {
    const m = s.main, e = s.epi, R = W.realms[m.rk], P = e.path;
    if (!e.decided && k >= 3) {
      e.decided = true;
      // tông môn xét CẢ tư chất lẫn cảnh giới: thiếu một trong hai là bị từ chối. Người có công, có người đỡ đầu thì được châm chước, kẻ bị truy nã thì bị nghi ngờ.
      const bonus = (e.hero ? 8 : 0) + (s.npcs.bo_dau && s.npcs.bo_dau.aff >= 40 ? 4 : 0) + (masterOf(s) ? 5 : 0) - (e.wanted ? 25 : 0), tal = (m.talent || 50) + bonus, rkOk = m.rk + (bonus >= 10 ? 0.5 : 0);
      const talOk = tal >= 55, rkGood = rkOk >= 3;
      e.why = talOk && rkGood ? 'ok' : !talOk && !rkGood ? 'both' : !talOk ? 'talent' : 'realm';
      e.score = Math.round(tal);
      if (P === 'tong_mon') {
        if (talOk && rkGood) { e.accepted = true; e.valued = tal >= 72 && rkOk >= 4; L(s, e.valued ? '【ngoài trấn】 Tông môn nhìn ra tư chất của bạn, nhận làm đệ tử nội môn và đặc biệt trọng dụng.' : '【ngoài trấn】 Bạn được nhận làm đệ tử ngoại môn, ít ai để mắt tới.', true, 'world'); }
        else { e.path = 'du_dao'; L(s, e.why === 'talent' ? '【ngoài trấn】 Tông môn từ chối: cảnh giới tạm được nhưng tư chất bình thường, không đáng bồi dưỡng. Bạn đành đi dạo du khắp nơi.' : e.why === 'realm' ? '【ngoài trấn】 Tông môn từ chối: tư chất không tệ nhưng cảnh giới còn quá thấp, chưa đủ sức theo kịp đệ tử trong môn. Bạn đành đi dạo du khắp nơi.' : '【ngoài trấn】 Tông môn từ chối vì cả tư chất lẫn cảnh giới đều chưa đạt. Bạn đành đi dạo du khắp nơi.', true, 'world'); }
      } else if (P === 'buon') {
        if (m.gold >= 150) L(s, '【ngoài trấn】 Bạn gom vốn nhập hội thương đội.', true, 'world'); else { e.path = 'du_dao'; L(s, '【ngoài trấn】 Vốn quá ít, không ai cho theo thương đội. Bạn đành đi dạo du.', true, 'world'); }
      }
    }
    const p2 = e.path, a = e.accepted;
    // khí vận hao mòn: không được trọng dụng thì vận xui tăng dần
    const drain = (p2 === 'tong_mon' ? (e.valued ? 0.1 : 0.35) : p2 === 'buon' ? 0.6 : p2 === 'an_nhan' ? 0.25 : 0.9) + (e.wanted ? 0.5 : 0);
    s.outDrain = Math.min(40, (s.outDrain || 0) + drain);
    // gặp nạn: kẻ mạnh bên ngoài
    const base = { tong_mon: 0.03, buon: 0.07, an_nhan: 0.015, du_dao: 0.1 }[p2] + (e.wanted ? 0.08 : 0);
    if (badRoll(s, base * (1 + Math.max(0, s.day - 30) / 40))) {
      const fr = clamp(Math.max(m.rk + 1, Math.round(outLevel(s))) - (e.valued ? 1 : 0), 0, 11);
      if (fr > m.rk + 1 && lrnd(s) < 0.15 + 0.06 * m.rk) { L(s, '【ngoài trấn】 Bạn gặp một kẻ mạnh hơn mình quá nhiều, may mà trốn kịp.', true, 'world'); s.outDrain += 3; }
      else {
        const r = duel(s, { rk: fr, skills: [], weapon: fr >= 4 ? 2 : 1, pad: 1 + (e.wanted ? 0.2 : 0) }, true);
        if (r.win) { const g = Math.round(15 * (fr - m.rk + 1) * W.pace.gold); m.gold += g; L(s, `【ngoài trấn】 Bạn vượt qua một trận sinh tử với kẻ ${W.realms[fr].name}, lục được ${g} bạc.`, true, 'world'); }
        else return die(s, `【ngoài trấn】 Bạn bỏ mạng dưới tay kẻ ${W.realms[fr].name}, không ai biết tên.`);
      }
    }
    // tiến triển theo hướng đi
    if (p2 === 'tong_mon') { quietGain(s, e.valued ? 0.9 : 0.5); if (k === 10 && !m.skills.includes('thanh_van')) { learn(s, 'thanh_van'); } if (e.valued && k === 25 && !m.skills.includes('huyen_quy')) learn(s, 'huyen_quy'); m.gold += 3; }
    else if (p2 === 'buon') { quietGain(s, 0.15); const g = Math.max(2, Math.round(Math.min(m.gold, 600) * 0.02 * (0.5 + goodU(s)))); m.gold += g; }
    else if (p2 === 'an_nhan') quietGain(s, 0.5);
    else { quietGain(s, 0.3); if (lrnd(s) < 0.03) { if (!m.skills.includes('du_long')) { learn(s, 'du_long'); L(s, '【ngoài trấn】 Trong một lần dạo du, bạn nhặt được một bộ thân pháp lạ.', true, 'world'); } else { gainPw(s, need(s) * 0.25, true); L(s, '【ngoài trấn】 Một lần gặp kỳ ngộ, bạn ngộ ra điều gì đó về cảnh giới.', true, 'world'); } } }
    if (k % 10 === 0) { const pool = VAGUE[p2]; L(s, '【ngoài trấn】 ' + pool[Math.floor(k / 10) % pool.length], true, 'world'); }
  }

  // ---------- BỊ THÈM MUỐN: biết trước quá nhiều thì bị đồn là có cơ duyên, kẻ tham nổi lòng
  // Hai chỉ số ẨN (không hiện trong giao diện): CHÚ Ý (m.watch) tăng khi mua lượng lớn vật tư hoặc làm việc lộ liễu; THÈM MUỐN (m.covet) chỉ sinh ra khi bán được lãi đậm, và nhân lên theo mức bị chú ý.
  const addCovet = (s, v) => { const m = s.main; if (m) m.covet = clamp((m.covet || 0) + v, 0, 100); };
  const addWatch = (s, v) => { const m = s.main; if (m) m.watch = clamp((m.watch || 0) + v, 0, 100); };
  const COVET_T = ['tham', 'ta_ac', 'am_hiem', 'ai_ky', 'co_hoi'];
  const covetPrice = s => Math.max(30, Math.round(s.main.gold * 0.3));
  function covetEvent(s, forceId) {
    const m = s.main, c = [];
    if (forceId) c.push([forceId, 1]);
    else for (const id in s.npcs) { const n = s.npcs[id]; if (!n.alive || n.fac === 'trai' || (n.rk < m.rk - 1) || !COVET_T.some(t => hasT(n, t)) || (n.greed || 0) < 0.45) continue; c.push([id, 0.3 + n.greed + (hasT(n, 'tham') ? 0.5 : 0) + (hasT(n, 'am_hiem') ? 0.3 : 0)]); }
    if (!c.length) return;
    let r = rnd(s) * c.reduce((x, y) => x + y[1], 0), id = c[0][0]; for (const x of c) { if (r < x[1]) { id = x[0]; break; } r -= x[1]; }
    const n = s.npcs[id], pr = covetPrice(s);
    s.pending = { id: 'covet', npc: id, price: pr, text: `Gần đây bạn mua bán lời lớn đến lạ, lại làm gì cũng đúng lúc, như biết trước chuyện chưa xảy ra. ${n.name} cho rằng bạn chắc chắn nắm được cơ duyên nào đó và nổi lòng tham, chặn bạn lại: "Chia cho ta một phần, hoặc nói ta nghe ngươi biết được từ đâu."` + foeBrief(s, unitOf(s, id), n.name),
      options: [{ id: 'dang_cua', label: `Dâng ${pr} bạc cho yên chuyện` }, { id: 'giau_nghe', label: 'Giả ngây, nói chỉ là may mắn' }, { id: 'doi_pho', label: 'Không chịu, ra tay (có thể mất mạng)' }, { id: 'chay', label: 'Bỏ chạy' }] };
  }
  function covetResolve(s, opt) {
    const p = s.pending0, m = s.main, n = s.npcs[p.npc];
    const fight = () => {
      const lethal = hasT(n, 'ta_ac') || hasT(n, 'am_hiem'), r = duel(s, scaleFoe(s, unitOf(s, p.npc)), lethal);
      if (r.win) { addCovet(s, -10); L(s, `Bạn đánh lui ${n.name}. Từ đó không ai dám tùy tiện chặn bạn.`, true, 'world'); return victory(s, p.npc, 'covet'); }
      if (lethal) return die(s, `Bạn bị ${n.name} giết để đoạt "cơ duyên", mà bạn chẳng có cơ duyên nào.`);
      const lost = Math.round(m.gold * 0.4); m.gold -= lost; L(s, `Bạn bị ${n.name} đánh và cướp mất ${lost} bạc.`, true, 'world');
    };
    if (opt === 'dang_cua' && m.gold >= p.price) { m.gold -= p.price; addCovet(s, -18); n.aff = clamp(n.aff + 3, -100, 100); L(s, `Bạn dâng ${p.price} bạc, ${n.name} cười nhạt rồi bỏ đi.`, true, 'world'); return; }
    if (opt === 'giau_nghe') { if (lrnd(s) < clamp(0.3 + 0.004 * charmOf(m) - (hasT(n, 'tinh_mat') || hasT(n, 'am_hiem') ? 0.25 : 0), 0.05, 0.8)) { addCovet(s, -12); L(s, `${n.name} nửa tin nửa ngờ, đành bỏ qua.`, true, 'world'); return; } L(s, `${n.name} không tin lời bạn.`, true, 'world'); }
    if (opt === 'chay' && lrnd(s) < 0.3 + 0.08 * m.rk) { addCovet(s, -5); L(s, 'Bạn chạy thoát được.', true, 'world'); return; }
    if (opt === 'chay') L(s, 'Bạn bị chặn lại.', true, 'world');
    fight();
  }

  // ---------- CÔNG THÀNH (hạn chót cốt truyện)
  function forceScores(s) {
    const N = s.npcs, b = s.bandit, c = s.city, w = id => (N[id] && N[id].alive ? sc(N[id].rk) * N[id].morale * condF(N[id].cond) : 0);
    const A_ = w('boss') + w('nhi_dau') + w('quan_su') + b.members * 0.35;
    let D = w('huyen_lenh') + w('bo_dau') + w('do_dau') + 30 * 0.3 + 4 * 0.5; for (const x of allyList(s)) D += x.p;   // đồng minh sát cánh (hảo cảm với bạn cao thì họ đứng về phía thành)
    if (s.flags.exposed) D *= 1.3;   // huyện lệnh sa lưới: bổ đầu và binh doanh đoàn kết, nha môn trong sạch hơn
    D *= W.assault.dBase * ((s.main && W.origins[s.main.origin].assaultD) || 1) * prepMul(s) * (1 - c.corruption / 220) * (0.8 + c.order / 250) * (s.flags.warned === 'dung' ? 1.22 : s.flags.warned === 'sai' ? 1.03 : 1);
    return { A: A_, D };
  }
  // cảnh giới tương đương theo sức mạnh thật (công pháp, vũ khí) — để thành tích không chỉ phụ thuộc vào cảnh giới tu vi
  const powerRk = s => Math.max(s.main.rk, Math.floor(Math.log(Math.max(1, strengthOf(s)) / 12.7) / Math.log(2) + 1e-9));
  const mainPower = s => { const m = s.main, st = mainStats(s); return sc(m.rk) * (1 + W.weapons[m.weapon].atk) * (1 + (st.atk / W.realms[m.rk].atk / (1 + W.weapons[m.weapon].atk) - 1) * 0.5); };
  function startAssault(s) {
    const b = s.bandit, m = s.main; s.flags.assaultDone = true;
    noteSeen(s, 'assault_day', s.day, 0.9);
    if (b.deal && !s.flags.exposed) {
      L(s, 'Hắc Phong Trại kéo đến chân thành, cổng thành lặng lẽ mở ra: huyện lệnh nộp "lễ cống".');
      s.flags.subjugated = true; s.city.prosperity -= 15; s.city.order -= 10; s.cityResult = 'subjugated';
      return finish(s, m ? (m.joined && (m.rk >= 3 || s.npcs.boss.aff >= 40) ? 'hac_dao' : m.joined ? 'phan_do' : 'bong_toi') : 'mac_dinh');
    }
    if (m && m.joined) return resolveAssault(s, 'tan_cong');
    if (m) {
      s.pending = { id: 'assault', text: 'Hắc Phong Trại công thành! Tiếng trống trận vang khắp Thanh Hà.', options: [
        { id: 'thu', label: 'Thủ thành cùng quan quân' }, { id: 'thach_dau', label: 'Thách đấu đơn với trại chủ Quan Cuồng' }, { id: 'chay', label: 'Bỏ chạy khỏi thành' }] };
      return;
    }
    resolveAssault(s, 'none');
  }
  const PHU = 1800;
  function resolveAssault(s, role) {
    const m = s.main, N = s.npcs; let { A: a, D: d } = forceScores(s);
    if (role === 'thu') d += mainPower(s) * (W.assault.pW || 1) * prepMul(s);   // thành phòng đầy thì sức của cả người thủ thành cũng mạnh lên
    if (m) { const al = allyList(s).filter(x => x.w >= 0.4); if (al.length) L(s, `Những người sát cánh bảo vệ thành: ${al.map(x => s.npcs[x.id].name).join(', ')}.`, true, 'world'); const df = defOf(s); L(s, `Thành phòng: binh khí ${Math.round(df.khi)}, quân lương ${Math.round(df.luong)}, y dược ${Math.round(df.duoc)}, dân binh ${Math.round(df.dan)}.`, true, 'world'); }
    if (role === 'tan_cong') a += mainPower(s) * 0.3;
    if (role === 'thach_dau') {
      const r = duel(s, unitOf(s, 'boss'), true, 'boss');
      if (!r.win) return die(s, 'Bạn bại dưới tay Quan Cuồng trước cổng thành.');
      s.flags.killedBoss = true; N.boss.alive = false; a = (a - sc(5)) * 0.45; L(s, 'Bạn hạ trại chủ ngay trước hàng ngũ sơn tặc!');
    }
    const ratio = a / Math.max(0.1, d) * (0.85 + 0.3 * rnd(s));
    const res = ratio >= 1.05 ? 'fall' : ratio < 0.75 ? 'rout' : 'hold';
    s.cityResult = res; s.assaultRatio = ratio;
    L(s, res === 'fall' ? 'Thành bị phá!' : res === 'rout' ? 'Sơn tặc đại bại, tháo chạy.' : 'Giữ được thành sau trận huyết chiến.');
    if (res === 'fall') { s.city.fallen = true; s.city.prosperity = 10; }
    else s.city.prosperity -= 10;
    if (!m) return finish(s, 'mac_dinh');
    if (m.joined) {
      if (res !== 'fall') return finish(s, 'phan_do');
      // làm tay sai vô danh thì chỉ là bia đỡ đạn; phải có thực lực hoặc được trại chủ tin dùng mới xưng vương
      const rise = powerRk(s) >= 3 || s.npcs.boss.aff >= 40 || rnd(s) < 0.08 + 0.12 * m.rk;
      if (rise) return finish(s, 'hac_dao');
      return m.rk <= 1 ? die(s, 'Bạn chết dưới loạn đao trong đợt công thành, chỉ là một lâu la vô danh.') : finish(s, 'bong_toi');
    }
    if (res === 'fall') { if (role === 'thu' && rnd(s) < clamp(0.65 - 0.1 * powerRk(s), 0.1, 0.6)) return die(s, 'Bạn tử trận thủ thành.'); return finish(s, 'that_thu'); }
    if (s.flags.killedBoss) return finish(s, 'dep_trai');
    if (s.flags.exposed) return finish(s, 'thanh_quan');
    if (role === 'thu' && powerRk(s) >= 3 && (res === 'rout' || powerRk(s) >= 4)) return finish(s, 'anh_hung');
    if (wealthOf(s) >= PHU) return finish(s, 'phu_giap');
    return finish(s, 'binh_di');
  }
  function resolvePending(s, opt) {
    const p = s.pending; if (!p) return; s.pending = null; s.pending0 = p; const m = s.main; s.report = { day: s.day, lines: [], delta: {}, events: 0 };
    if (p.id === 'enc') { encResolve(s, opt); return; }
    if (p.id === 'witness' || p.id === 'visit') { socResolve(s, p, opt); return; }
    if (p.id === 'hunt') { huntResolve(s, opt); return; }
    if (p.id === 'party') { partyResolve(s, opt); return; }
    if (p.id === 'challenge') { challengeResolve(s, opt); return; }
    if (p.id === 'covet') { covetResolve(s, opt); return; }
    if (p.id === 'victory') { victoryResolve(s, opt); return; }
    if (p.id === 'extort') {
      const pr = p.price || W.origins[m.origin].extort;
      if (opt === 'tranh') { addWatch(s, 2); L(s, 'Bạn đi đường vòng, bọn côn đồ không tìm thấy bạn.'); return; }
      if (opt === 'uy_hiep') { if (lrnd(s) < uyChance(s, 2)) { m.notice = clamp((m.notice || 0) + 2, 0, 100); L(s, 'Bọn côn đồ thấy khí thế của bạn, lẳng lặng rút lui.'); return; } L(s, 'Bọn côn đồ không tin khí thế của bạn và ra tay.'); }
      if (opt === 'bo_chay') {
        if (lrnd(s) < 0.3 + 0.08 * m.rk) { L(s, 'Bạn chạy thoát được, tim đập thình thịch.'); return; }
        L(s, 'Bạn bị bắt kịp, chúng đánh đòn đau.'); const r1 = duel(s, mk(2, []), true); if (r1.win) L(s, 'Bạn trở tay đánh ngã cả bọn.'); if (m.hp <= 0) die(s, 'Bạn bị côn đồ đánh chết.'); return;
      }
      if (opt === 'tra_tien' && m.gold >= pr) { m.gold -= pr; L(s, `Nộp ${pr} bạc, bọn côn đồ cười hềnh hệch bỏ đi.`); }
      else {
        if (opt === 'tra_tien') L(s, 'Bạn không đủ tiền nộp, chúng ra tay.');
        const r = duel(s, scaleFoe(s, mk(2, [])), true);
        if (r.win) { const g = Math.round(lootOf(s, { rk: 2, greed: 0.5 }) * 0.5); m.gold += g; m.kills++; L(s, `Đánh lui bọn côn đồ Thanh Long Hội và lục túi chúng được ${g} bạc.`); impact(s, 'tlh_dau', -0.5, 'Đánh côn đồ Thanh Long Hội'); }
      }
      if (m.hp <= 0) die(s, 'Bạn bị côn đồ đánh chết.');
      return;
    }
    if (p.id === 'assault') {
      if (opt === 'chay') { L(s, 'Bạn bỏ chạy khỏi thành.'); const mm = s.main; s.main = null; resolveAssault(s, 'none'); s.main = mm; s.ended = null; const res = s.cityResult; if (res === 'fall' && rnd(s) < clamp(0.4 - 0.1 * mm.rk, 0.05, 0.4)) { s.main = mm; die(s, 'Bạn chạy không kịp, bị truy binh sơn tặc chém chết giữa đường.'); return; } finish(s, res === 'fall' ? 'that_thu' : (mm.gold >= PHU ? 'phu_giap' : 'binh_di')); return; }
      resolveAssault(s, opt);
    }
  }
  // ---------- THỜI GIAN VÀ DI CHUYỂN
  const LOCS = {}; W.locations.forEach(l => { LOCS[l.id] = l; });
  const wspeed = m => W.travel.speed * (1 + W.travel.rkBonus * m.rk);
  const r2 = x => Math.round(x * 100) / 100;
  function travelInfo(s, to) {
    const m = s.main, from = m.loc || 'nha'; if (!to || from === to || !LOCS[from] || !LOCS[to]) return { h: 0, rideH: 0, cost: 0, d: 0 };
    const d = Math.hypot(LOCS[from].x - LOCS[to].x, LOCS[from].y - LOCS[to].y) * W.travel.detour, v = wspeed(m);
    return { h: r2(Math.max(0.1, d / v)), rideH: r2(Math.max(0.1, d / (v * W.travel.rideMul))), cost: Math.max(1, Math.ceil(d * W.travel.rideCost)), d };
  }
  const periodOf = h => h < 12 ? 0 : h < 18 ? 1 : 2;
  const npcWhere = (s, id) => { const n = s.npcs[id], r = W.routes[id]; if (!n || !n.alive || !r) return null; if (n.jail && n.jail > s.day) return 'nha_mon'; return r[periodOf(s.t == null ? 6 : s.t)]; };
  const locOf = (s, a, arg) => a.stashArg && arg ? (((socS(s).stashes || []).find(x => x.id === arg) || {}).loc || (((s.main.known['stash_' + arg] || {}).val || '').split('|')[0] && (W.stashSpots[s.main.known['stash_' + arg].val.split('|')[0]] || {}).loc) || a.loc) : a.anywhere ? ((s.main && s.main.loc) || 'nha') : a.npcArg && arg ? (npcWhere(s, String(arg).split(':')[0]) || a.loc) : a.loc;
  const durOf = (a, arg) => (a.id === 'luyen_cong' || a.id === 'lam_thue' || a.id === 'dot_pha') ? +(arg || W.dur[a.id]) : (W.dur[a.id] != null ? W.dur[a.id] : 3);
  const fmtH = h => { const x = Math.round(h * 60), hh = Math.floor(x / 60), mm = x % 60; return hh ? `${hh} giờ${mm ? ' ' + mm + ' phút' : ''}` : `${mm} phút`; };
  const fmtClock = tt => { const x = Math.round(tt * 60), hh = Math.floor(x / 60) % 24, mm = x % 60; return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); };

  // ---------- TÂM LỰC (tinh thần) và THỂ LỰC (thể chất): hai thanh khác nhau, đều là năng lượng của cả ngày.
  // Việc chân tay tốn thể lực nhưng làm tinh thần thư thái (tăng tâm lực). Việc dùng đầu óc (tham ngộ, tu luyện, tự học) tốn tâm lực nhưng thân thể được nghỉ (tăng thể lực). Điều tức hồi cả hai, ngủ hồi đầy.
  // Thanh liên quan cạn thì hiệu suất của việc đó giảm tỉ lệ (tối thiểu 30%). Thể lực dưới nửa còn làm đánh yếu đi.
  const VIGK = {};
  const vigK = m => { const key = m.rk + '_' + (m.sub || 0); if (VIGK[key] == null) VIGK[key] = typicalStr(m.rk, m.sub || 0) / typicalStr(1, 1); return VIGK[key]; };   // tỉ lệ lực chiến theo cảnh giới so với Có chút võ nghệ - trung kỳ
  const vigMax = (m, key) => Math.round((W.vigor.max[key] || 100) * vigK(m));   // tối đa tỉ lệ thuận lực chiến: lên tiểu cảnh giới và đại cảnh giới đều tăng
  const battlePower = s => Math.round(strongOf(mainStats(s)));   // LỰC CHIẾN hiển thị
  const mindMax = m => vigMax(m, 'mind'), bodyMax = m => vigMax(m, 'body');
  const mindNow = m => m.mind == null ? mindMax(m) : m.mind;
  const bodyNow = m => m.body == null ? bodyMax(m) : m.body;
  const HE_MULT = { tham_ngo: 1, tu_hoc: 0.9, hoc_thay: 0.5, luyen_cong: 0.3 };
  function profOf(id, s, arg) {
    SHOWV = s && s.main ? (s.main.show < 0 ? 0.8 : s.main.show > 0 ? 1.1 : 1) : 1; VCS = s && s.main ? clamp(Math.sqrt(vigK(s.main)), 0.85, 3) : 1;   // mỗi công pháp tốn thể lực hay tinh thần khác nhau theo hệ: nội công tốn thần, ngoại công tốn sức, quyền / binh khí tốn cả hai...
    if (HE_MULT[id] != null && s && s.main) {
      const m = s.main, k = id === 'hoc_thay' ? m.learn : id === 'luyen_cong' ? (m.equip && m.equip[0]) : arg;
      if (k && W.skills[k]) { const b = W.vigor.he[W.skills[k].sch]; if (b) { const mu = HE_MULT[id], mi = b.mind * mu, bo = b.body * mu; return vscale({ mind: mi, body: bo, eff: mi < 0 && bo < 0 ? 'both' : mi < 0 ? 'mind' : bo < 0 ? 'body' : null }, id); } }
    }
    return vscale(W.vigor.profile[id] || W.vigor.default, id);
  }
  let SHOWV = 1, VCS = 1;   // VCS: tiêu hao tăng theo căn bậc hai lực chiến (thanh tối đa tăng tỉ lệ thuận, nên việc nặng vẫn tốn tương xứng)   // thu liễm: tiêu hao tâm lực và thể lực ít hơn; phát lực: nhiều hơn
  function vscale(p, id) {   // tiêu hao nhân costMul; điều tức hồi nhân restMul
    const sv = (typeof SHOWV === 'number' ? SHOWV : 1) * VCS, c = (W.vigor.costMul || 1) * sv, cb = (W.vigor.costMulBody || W.vigor.costMul || 1) * sv, r = id === 'dieu_tuc' ? (W.vigor.restMul || 1) : 1;
    const bo = id === 'luyen_cong' ? Math.max(0, p.body) : p.body;   // tĩnh tọa luyện công không tốn thể lực
    return { mind: p.mind < 0 ? p.mind * c : p.mind * r, body: bo < 0 ? bo * cb : bo * r, eff: p.eff };
  }
  const mindPer = (id, s, arg) => Math.max(0, -profOf(id, s, arg).mind);
  function vigorNeed(s, id, h, arg) {   // cần ít nhất nửa lượng thanh liên quan mới bắt đầu được
    const m = s.main, p = profOf(id, s, arg);
    if (p.mind < 0 && mindNow(m) < 0.5 * -p.mind * h) return 'Tâm lực không đủ, hãy điều tức hoặc nghỉ';
    if (p.body < 0 && bodyNow(m) < 0.5 * -p.body * h) return 'Thể lực không đủ, hãy điều tức hoặc nghỉ';
    return null;
  }
  function vigorEf(s, id, h, arg) {   // hiệu suất theo thanh liên quan (0.3 đến 1): không đủ lượng cần trừ thì giảm theo tỉ lệ
    const m = s.main, p = profOf(id, s, arg), dm = p.mind * h, db = p.body * h; let ef = 1;
    if ((p.eff === 'mind' || p.eff === 'both') && dm < 0) ef = Math.min(ef, mindNow(m) / -dm);
    if ((p.eff === 'body' || p.eff === 'both') && db < 0) ef = Math.min(ef, bodyNow(m) / -db);
    return Math.max(0.3, Math.min(1, ef));
  }
  function applyVigor(s, id, h, arg) { const m = s.main, p = profOf(id, s, arg); m.mind = clamp(mindNow(m) + p.mind * h, 0, mindMax(m)); m.body = clamp(bodyNow(m) + p.body * h, 0, bodyMax(m)); }
  const bodyAtkF = m => 1;   // thể lực giờ scale ở combatStats   // thể lực dưới nửa thì đánh yếu đi, thấp nhất còn 80% công
  const tiredNow = s => mindNow(s.main) < 18 || bodyNow(s.main) < 18;

  // ---------- HỌC CÔNG PHÁP: tự học (tốn thời gian và tâm lực, không mất bạc), nhờ người chỉ điểm (nhanh hơn), hoặc mua bí tịch (mất bạc). Công pháp thường lấy từ mô phỏng.
  const learnable = (s, k) => { const m = s.main, sk = W.skills[k]; return !m.skills.includes(k) && sk.town !== false && (sk.req || 0) <= m.rk; };
  const diffOf = k => W.skills[k].dif || 2;
  const learnProg = (m, k) => (m.prog && m.prog[k]) || 0;
  function addProg(s, k, amt) {
    const m = s.main; m.prog = m.prog || {}; m.prog[k] = (m.prog[k] || 0) + amt; m.learn = k;
    if (m.prog[k] >= 1) { delete m.prog[k]; m.learn = null; learn(s, k); return true; }
    return false;
  }
  function teachPower(s, n, k) {   // 1: người này biết đúng công pháp; 0.5: cảnh giới cao hơn bạn và có công pháp hợp hệ hoặc cùng hệ nên chỉ điểm được; 0: không giúp gì
    const m = s.main; if (!n.alive) return 0; if (n.skills.includes(k)) return 1;
    if (n.rk > m.rk && n.skills.some(j => relOf(W.skills[j].sch, W.skills[k].sch) > 0)) return 0.5;
    return 0;
  }
  const TEACH = W.npcs.filter(n => n.skills.length && n.fac !== 'trai').map(n => n.id);
  def('tu_hoc', 'nha', 'Tự học tiếp một công pháp đã có nguồn (không mất bạc, tốn sức tùy hệ công pháp)', (s, k) => s.main.skills.includes(k) ? 'Bạn đã có công pháp này' : !((s.main.prog || {})[k] > 0) ? 'Chưa có nguồn để tự học: hãy mua bí tịch ở chợ hoặc nhờ người giảng pháp' : W.skills[k].town === false ? 'Không tự học được trong trấn (cần cơ duyên ngoài trấn)' : (W.skills[k].req || 0) > s.main.rk ? 'Cảnh giới chưa đủ' : vigorNeed(s, 'tu_hoc', 4, k), (s, k) => {
    const m = s.main, ef = s.curEf || 1, sm = synMul(m, k);
    const rate = 1 / (6 * diffOf(k)) * ((m.talent || 55) / 55) * schAff(m, k) * sm * ef * (m.hungry > 0 ? 0.6 : 1);
    if (addProg(s, k, rate)) return `Bạn miệt mài tự suy ngẫm, cuối cùng đã lĩnh hội trọn 【${W.skills[k].name}】.`;
    return `Bạn tự suy ngẫm 【${W.skills[k].name}】 bốn giờ, tiến độ ${Math.round(learnProg(m, k) * 100)}%${sm < 0.9 ? ' (hệ này xung khắc với những gì đã học nên chậm)' : sm > 1.1 ? ' (hệ này hợp nên nhanh hơn)' : ''}${ef < 0.99 ? ' (tâm lực cạn nên kém hiệu quả)' : ''}.`;
  }, { args: Object.keys(W.skills), argsFn: s => Object.keys(s.main.prog || {}).filter(k => s.main.prog[k] > 0 && W.skills[k] && !s.main.skills.includes(k)), argLabel: k => `${W.skills[k].name} (độ khó ${diffOf(k)})` });
  // XIN GIẢNG PHÁP: người thân / sư phụ giảng miễn phí nhưng hỏi dồn dập (quá 2 lần trong 7 ngày) thì giảm thiện cảm; người khác thì phải trả bạc (không mất thiện cảm,
  // người tham lam nhận bạc còn quý bạn hơn).
  const askInfo = (s, a) => {
    const m = s.main, n = s.npcs[a], kind = m.rel && m.rel[a], fam = ['huyet', 'thaytro', 'vochong', 'daolu', 'ketnghia'].includes(kind) || masterOf(s) === a;
    const recent = (n.asks || []).filter(d => s.day - d < 7).length;
    return { fam, cost: fam ? 0 : 12 + 6 * n.rk, greedy: hasT(n, 'tham') || (n.greed || 0) >= 0.6, annoy: fam && recent >= 2, recent };
  };
  const askTarget = (s, n) => { const m = s.main, k = m.learn; if (k && teachPower(s, n, k) > 0) return { k, learn: true }; { const c = n.skills.filter(x => learnable(s, x) && teachPower(s, n, x) > 0).sort((a, b) => synMul(m, b) / diffOf(b) - synMul(m, a) / diffOf(a))[0]; if (c && !k) return { k: c, learn: true }; } const mk = m.skills.find(x => n.skills.includes(x) && ((m.lv || {})[x] || 0) < lvCap(m, x)); return mk ? { k: mk, learn: false } : null; };
  def('hoc_thay', 'tuu_lau', 'Xin người giảng pháp, chỉ điểm công pháp', (s, a) => {
    const m = s.main, n = s.npcs[a], info = askInfo(s, a);
    if (!n.alive) return 'Đã mất'; if (n.aff < (info.fam ? 0 : 15)) return info.fam ? 'Họ đang giận bạn, không chịu giảng' : 'Thiện cảm chưa đủ 15 để họ chịu chỉ điểm';
    if (!askTarget(s, n)) return m.learn ? `Người này không giúp được gì cho 【${W.skills[m.learn].name}】` : 'Người này không có gì để dạy bạn (công pháp của họ bạn đã có hoặc chưa đủ cảnh giới học)';
    if (m.gold < info.cost) return `Thiếu ${info.cost} bạc (tiền xin giảng)`;
    return vigorNeed(s, 'hoc_thay', 3, a);
  }, (s, a) => {
    const m = s.main, n = s.npcs[a], info = askInfo(s, a), tg = askTarget(s, n), k = tg.k, ef = s.curEf || 1; let t, extra = '';
    if (info.cost) { m.gold -= info.cost; extra = ` Bạn biếu ${info.cost} bạc.`; if (info.greedy) { n.aff = clamp(n.aff + 3, -100, 100); extra += ` ${n.name} nhận bạc rất vui, quý bạn hơn.`; } }
    n.asks = (n.asks || []).filter(d => s.day - d < 7); n.asks.push(s.day);
    if (info.annoy) { const loss = 3 * (n.asks.length - 2); n.aff = clamp(n.aff - loss, -100, 100); extra += ` ${n.name} hơi phiền vì bạn hỏi dồn dập (thiện cảm −${loss}).`; }
    impact(s, a, 0.3, `Thỉnh giáo ${n.name}`);
    if (tg.learn) {
      const tp = teachPower(s, n, k), rate = 1 / (2.5 * diffOf(k)) * tp * ((m.talent || 55) / 55) * synMul(m, k) * (1 + n.aff / 200) * ef;
      t = addProg(s, k, rate) ? `${n.name} chỉ điểm tận tình, bạn lĩnh hội trọn 【${W.skills[k].name}】.` : `${n.name} ${tp >= 1 ? 'dạy trực tiếp' : 'chỉ điểm theo công pháp cùng hệ của mình'}, tiến độ 【${W.skills[k].name}】 lên ${Math.round(learnProg(m, k) * 100)}%.`;
    } else { addMas(m, k, 6 * ef * (1 + n.aff / 200)); t = `${n.name} giảng giải về 【${W.skills[k].name}】, độ thuần thục của bạn tăng lên ${Math.round(m.mastery[k] || 0)}%.`; }
    return t + extra;
  }, { args: TEACH, argLabel: (a, s) => { if (!s) return nameOf(a); const i = askInfo(s, a); return nameOf(a) + (i.fam ? (i.annoy ? ' (miễn phí, nhưng hỏi nhiều sẽ giảm thiện cảm)' : ' (người thân/sư phụ, miễn phí)') : ` (biếu ~${i.cost} bạc${i.greedy ? ', người tham nhận bạc thì quý bạn' : ''})`); }, npcArg: true });
  def('mua_bi_tich', 'cho', 'Mua bí tịch công pháp', (s, k) => s.main.skills.includes(k) ? 'Bạn đã có công pháp này' : (W.skills[k].req || 0) > s.main.rk ? 'Cảnh giới chưa đủ' : s.main.gold < W.skills[k].price ? `Thiếu ${W.skills[k].price} bạc` : null, (s, k) => {
    s.main.gold -= W.skills[k].price; learn(s, k); s.main.mastery[k] = Math.max(s.main.mastery[k] || 0, 10); checkLv(s.main);
    return `Bạn bỏ ${W.skills[k].price} bạc mua bí tịch 【${W.skills[k].name}】.`;
  }, { args: Object.keys(W.skills).filter(k => W.skills[k].price), argLabel: k => `${W.skills[k].name} (${W.skills[k].price} bạc)` });
  // ---------- BÁN TIN (tin từ mô phỏng hoặc ngoài đời), VAY BẠC
  const INFO_KEYS = Object.keys(W.infoPrice), BUYERS = W.infoBuyers;
  const infoAttitude = (s, n) => (n.just || 0) + 0.4 * tagRelMain(s, n);   // thiện chí của người mua với bạn: tính cách chính tà cộng thân phận hợp nhau
  const recentSales = (s, m) => (m.salesDays || []).filter(d => s.day - d <= 3).length;
  function infoPriceFor(s, b, k) {
    const m = s.main, kn = m.known[k]; if (!kn) return 0;
    const stale = Math.max(0.35, 1 - 0.04 * Math.max(0, s.day - (kn.day || s.day))), conf = kn.conf === 'mờ' ? 0.5 : 1, drip = Math.pow(0.85, recentSales(s, m));   // tin cũ rẻ, tin mờ rẻ, bán dồn dập thì giá giảm
    return Math.max(1, Math.round((W.infoPrice[k] || 30) * W.buyerPay[b] * stale * conf * drip * tagFxMul(m, 'infoPrice')));
  }
  def('ban_tin', 'tuu_lau', 'Bán tin', (s, a) => {
    const [b, k] = String(a).split(':'), m = s.main, n = s.npcs[b];
    if (!n || !n.alive) return 'Đã mất'; if (!m.known[k]) return 'Bạn chưa biết tin này'; if ((m.sold || {})[k]) return 'Tin này đã bán rồi (mỗi tin chỉ bán một lần)';
    if (k === 'informant' && b === 'su_gia') return 'Bán tin "sư gia là nội gián" cho chính sư gia thì quá vô lý';
    if (k === 'secret_deal' && (b === 'su_gia' || b === 'quan_su' || b === 'huyen_lenh')) return 'Người này nằm trong thỏa thuận ngầm, bán tin đó cho họ là tự tìm đường chết';
    if (m.soldDay === s.day) return 'Hôm nay bạn đã bán một tin rồi. Bán nhỏ giọt mới khỏi bị nghi.'; if (n.aff <= -15) return 'Người này không muốn mua tin của bạn'; return null;
  }, (s, a) => {
    const [b, k] = String(a).split(':'), m = s.main, n = s.npcs[b], pr = Math.round(infoPriceFor(s, b, k) * (0.9 + 0.2 * goodU(s))), att = infoAttitude(s, n);
    const secret = k === 'secret_deal' || k === 'informant', susp = (att > 0.3 ? 0.4 : att < -0.1 ? 2.2 : 1) * (secret ? 1.6 : 1) * tagFxMul(m, 'watchInfo');
    m.gold += pr; m.sold = m.sold || {}; m.sold[k] = { buyer: b, day: s.day }; m.soldDay = s.day; m.salesDays = (m.salesDays || []).concat([s.day]).slice(-8);
    addWatch(s, 4 * susp); if (att < -0.1) addCovet(s, 3 * susp);
    n.aff = clamp(n.aff + (att > 0.3 ? 4 : att < -0.1 ? -2 : 1), -100, 100);
    let t = `Bán tin 「${W.infoLabels[k]}」 cho ${n.name}, được ${pr} bạc.${att > 0.3 ? ` ${n.name} quý bạn thêm.` : att < -0.1 ? ` ${n.name} nhìn bạn đầy dò xét: sao bạn biết nhiều thế?` : ''}`;
    if (k.startsWith('mkt_')) { m.soldMkt = m.soldMkt || {}; m.soldMkt[k.slice(4)] = { buyer: b, day: s.day }; t += ' Họ sẽ biết cách làm giàu từ tin này: nếu bạn tự đầu cơ theo, họ sẽ cạnh tranh.'; }
    if (secret && att < 0.3 && !s.sim && badRoll(s, 0.35)) { impact(s, 'su_gia', -0.6, 'Tin bán đi bị rò rỉ tới sư gia'); t += ' Nhưng tin bị rò rỉ: sư gia đã đánh hơi thấy bạn.'; }
    return t;
  }, { npcArg: true, args: BUYERS.flatMap(b => INFO_KEYS.map(k => b + ':' + k)), argLabel: (a, s) => { const [b, k] = a.split(':'); return `${nameOf(b)} ← ${W.infoLabels[k]}${s && s.main.known[k] && !(s.main.sold || {})[k] ? ` (khoảng ${infoPriceFor(s, b, k)} bạc)` : ''}`; } });
  def('vay_bac', 'tuu_lau', 'Vay bạc (qua Âu Dương Tú)', (s, a) => {
    const m = s.main, amt = +a, mx = loanMax(m); if (mx <= 0) return 'Không ai cho khất cái vay bạc'; if ((m.debt || 0) + amt > mx) return `Hạn mức vay của bạn là ${mx} bạc (đang nợ ${m.debt || 0})`;
    return s.npcs.tuu_lau.aff <= -15 ? 'Chủ tửu lâu không muốn cho bạn vay' : null;
  }, (s, a) => { const m = s.main, amt = +a; m.gold += amt; m.debt = (m.debt || 0) + amt; return `Bạn vay ${amt} bạc, lãi ${Math.round(loanRate(m) * 1000) / 10}% mỗi ngày. Nợ hiện tại ${m.debt}.`; }, { args: ['50', '100', '200', '400'], argLabel: a => a + ' bạc' });
  def('tra_no', 'tuu_lau', 'Trả nợ', (s, a) => !(s.main.debt > 0) ? 'Bạn không có nợ' : s.main.gold < Math.min(+a || 1, s.main.debt) ? 'Không đủ bạc' : null, (s, a) => {
    const m = s.main, pay = Math.min(a === 'het' ? m.debt : +a, m.debt, m.gold); m.gold -= pay; m.debt -= pay; return `Bạn trả ${pay} bạc. Nợ còn ${m.debt}.`;
  }, { args: ['50', '100', 'het'], argLabel: a => a === 'het' ? 'trả hết' : a + ' bạc' });
  def('quen_cong_phap', 'nha', 'Quên một công pháp', (s, k) => !s.main.skills.includes(k) ? 'Bạn chưa có công pháp này' : null, (s, k) => {
    const m = s.main; m.mem = m.mem || {}; m.mem[k] = { lv: (m.lv || {})[k] || 0, mas: m.mastery[k] || 0 };
    m.skills = m.skills.filter(x => x !== k); m.equip = m.equip.filter(x => x !== k); delete m.lv[k]; delete m.mastery[k]; refreshEquip(m);
    return `Bạn chủ động quên 【${W.skills[k].name}】, giữ lại một phần ký ức (học lại sẽ nhanh hơn).`;
  }, { args: Object.keys(W.skills), argLabel: k => W.skills[k].name });
  const wcost = s => 25 * (s.main.weapon + 1);
  const armsOf = m => Object.assign({}, m.arms || {}, { [m.wtype || 'quyen']: m.weapon || 0 });   // túi vũ khí: mỗi loại một món, kèm bậc
  def('doi_loai', 'lo_ren', 'Đúc thêm một loại vũ khí', (s, a) => a === s.main.wtype ? 'Đang dùng loại này' : armsOf(s.main)[a] != null ? 'Bạn đã có loại này trong túi, hãy cầm lên' : s.main.gold < wcost(s) ? `Thiếu ${wcost(s)} bạc` : null, (s, a) => {
    const m = s.main; m.arms = Object.assign(m.arms || {}, { [m.wtype || 'quyen']: m.weapon }); m.gold -= wcost(s); m.wtype = a; m.arms[a] = m.weapon; refreshEquip(m); const mk_ = m.equip.find(k => roleOf(k) === 'main');
    return `Thợ rèn đúc thêm 【${wname(a, m.weapon)}】 và bạn cầm nó (vũ khí cũ vẫn cất trong túi).${mk_ ? ` Độ hợp với 【${W.skills[mk_].name}】: ${Math.round(affOf(mk_, a) * 100)}%.` : ''}`;
  }, { args: Object.keys(W.weaponTypes), argLabel: a => W.weaponTypes[a] });

  // ---------- VIỆC DÙNG CHO HƯỚNG RIÊNG: tham ngộ một công pháp, điều tra / gặp một người
  const TALK = Object.keys(W.routes).filter(id => !['boss', 'nhi_dau', 'quan_su'].includes(id));
  def('tham_ngo', 'nha', 'Tham ngộ một công pháp', (s, k) => !s.main.skills.includes(k) ? 'Bạn chưa có công pháp này' : (s.main.mastery[k] || 0) >= 100 ? 'Đã đại thành' : ((s.main.lv || {})[k] || 0) >= lvCap(s.main, k) ? 'Đã chạm giới hạn cảnh giới: hãy tăng công lực và đột phá mới lĩnh ngộ tiếp được' : vigorNeed(s, 'tham_ngo', 4, k), (s, k) => {
    const m = s.main, ef = s.curEf || 1; addMas(m, k, 4.5 * ef); gainPw(s, need(s) / 60 * 0.25, false, 'tinh'); const lv = m.lv[k] || 0, mx = skMax(k);
    return `Bạn ngồi tham ngộ 【${W.skills[k].name}】 bốn giờ, thuần thục ${Math.round(m.mastery[k])}%, tầng ${lv}/${mx}` + (m.mastery[k] >= 100 ? ' (đã đại thành).' : lv >= lvCap(m, k) ? ' (đã chạm giới hạn cảnh giới, lên cảnh giới mới lĩnh ngộ tiếp được).' : '.');
  }, { args: Object.keys(W.skills), argLabel: k => W.skills[k].name });
  def('gap_go', 'tuu_lau', 'Tìm gặp một người', (s, a) => !s.npcs[a].alive ? 'Đã mất' : null, (s, a) => {
    const n = s.npcs[a]; impact(s, a, 0.4, `Gặp gỡ ${n.name}`); befriend(s, a); meetHook(s, a); return `Bạn tìm gặp ${n.name} trò chuyện một lúc.${s.pending ? ' ' + n.name + ' có chuyện muốn nói riêng với bạn.' : ''}`;
  }, { args: TALK, argLabel: nameOf, npcArg: true });
  def('dieu_tra', 'tuu_lau', 'Điều tra một người (15 bạc)', (s, a) => !s.npcs[a].alive ? 'Đã mất' : (s.main.inv || {})[a] ? 'Đã điều tra rồi' : s.main.gold < 15 ? 'Thiếu 15 bạc' : null, (s, a) => {
    const m = s.main, n = s.npcs[a]; m.gold -= 15; m.inv = m.inv || {}; m.inv[a] = true; { m.seen = m.seen || {}; const o = m.seen[a] || {}; o.rk = n.rk; o.day = s.day; o.skills = n.skills.slice(); o.probeDay = s.day; m.seen[a] = o; }
    let t = `Bạn dò hỏi về ${n.name}: ${W.realms[n.rk].name}, mục tiêu "${W.goals[n.goal] || '?'}", tính cách ${(n.traits || []).map(x => W.traitNames[x]).join(', ') || 'chưa rõ'}.`;
    if (lrnd(s) < 0.2) { n.aff = clamp(n.aff - 4, -100, 100); t += ' Nhưng có người báo lại, họ không vui.'; }
    return t;
  }, { args: TALK, argLabel: nameOf, npcArg: true });

  function travelTo(s, to, ride) {   // giao diện: bấm "Đến" rồi chọn đi bộ hay xe ngựa; tới nơi mới làm việc ở đó
    if (s.ended) return { err: 'ended' }; if (s.pending) return { err: 'pending' };
    const m = s.main; if (s.t == null) s.t = W.day.wake; if (!m.loc) m.loc = 'nha';
    if (!LOCS[to]) return { err: 'Không có nơi này' }; if (m.loc === to) return { err: 'Bạn đang ở đây rồi' };
    const tr = travelInfo(s, to), th = ride ? tr.rideH : tr.h, tc = ride ? tr.cost : 0;
    if (ride && m.gold < tc) return { err: `Thiếu ${tc} bạc để thuê xe ngựa` };
    if (s.t + th > W.day.end + 1e-6) return { err: 'Không đủ giờ để đi tới đó trong hôm nay. Hãy nghỉ qua đêm.' };
    s.report = { day: s.day, lines: [], delta: {}, events: 0 }; const g0 = m.gold;
    L(s, `Đi từ ${LOCS[m.loc].name} đến ${LOCS[to].name} bằng ${ride ? 'xe ngựa' : 'đi bộ'}, mất ${fmtH(th)}${ride ? ` (${tc} bạc)` : ''}.`, true, 'travel');
    m.gold -= tc; applyVigor(s, ride ? 'ride' : 'walk', th); s.t += th; m.loc = to; m.arrive = ride ? 'ride' : 'walk'; markSeen(s);
    if (!s.ended && !s.epi && (s.t >= W.day.sleepAt || W.day.end - s.t < 0.5)) { endDay(s); if (!s.ended) { s.t = W.day.wake; s.main.loc = 'nha'; s.main.arrive = null; } }
    s.report.day2 = s.day; s.report.delta = { gold: m.gold - g0 };
    return { ok: true };
  }
  // ===================== XÃ HỘI NPC (Vòng 38) =====================
  // NPC có tính cách CHỦ ĐẠO, hảo cảm + thù hận riêng giữa từng cặp NPC, rương đồ, bí mật, nhu cầu; NPC gặp nhau theo buổi, có thể ti thí, thách đấu, ám sát, hãm hại, trộm, giúp đỡ, kết nghĩa; tìm đến người chơi; hộp tương tác.
  W.infoLabels = new Proxy(W.infoLabels, { get: (o, k) => (typeof k === 'string' && o[k] === undefined && (k.startsWith('stash_') || k.startsWith('hunt_'))) ? (k.startsWith('hunt_') ? 'Có kẻ muốn hãm hại bạn' : 'Kho giấu bí mật') : o[k] });
  const EX = id => (W.npcExtra || {})[id] || {};
  const coreOf = n => (n && (n.core || (n.traits && n.traits[0]))) || null;
  const trW = (n, t) => n && n.traits && n.traits.includes(t) ? (coreOf(n) === t ? 1 : 0.45) : 0;   // chủ đạo 1.0, phụ 0.45
  const trSum = (n, ...ts) => ts.reduce((a, t) => a + trW(n, t), 0);
  const isVital = id => !!EX(id).vital || ENC.some(e => e.npc === id);
  const facCompat = (a, b) => { const R = W.facRel || {}; return a === b ? 0.5 : (R[a + '|' + b] != null ? R[a + '|' + b] : (R[b + '|' + a] || 0)); };
  function traitCompat(A, B) {
    const R = W.traitRel || {}; let v = 0;
    for (const x of A.traits || []) for (const y of B.traits || []) { const k = R[x + '|' + y] != null ? R[x + '|' + y] : R[y + '|' + x]; if (k != null) v += k * trW(A, x) * trW(B, y); }
    if (trW(A, 'trung_dung') || trW(B, 'trung_dung')) v += 0.1;
    return clamp(v, -1, 1);
  }
  function hr(s, ...ks) {   // ngẫu nhiên xác định theo (hạt giống thế giới, các khóa): không dùng chung dòng rng nên mô phỏng khớp thực tại
    let h = (((s.sched && s.sched.soc) || 1) ^ 0x9e3779b9) >>> 0;
    for (const x of ks) { const t = String(x); for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 2654435761) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; }
    h ^= h >>> 13; h = Math.imul(h, 3266489917) >>> 0; h ^= h >>> 16; return (h >>> 0) / 4294967296;
  }
  const socS = s => s.soc || (s.soc = { b: {}, hist: [], plots: [], cd: {}, rel: {}, last: -9, n: 0 });
  const symKey = (a, b) => a < b ? a + '|' + b : b + '|' + a;
  function bondOf(s, a, b) {   // cảm tình (a) và thù hận (h) của a đối với b, khởi tạo theo thế lực, tính cách, quan hệ định sẵn
    const S0 = socS(s), k = a + '>' + b; let o = S0.b[k]; if (o) return o;
    const A = s.npcs[a], B = s.npcs[b]; let aff = A.fac === B.fac ? 8 : 0, hate = 0, fam = A.fac === B.fac ? 4 : 0;   // chỉ biết nhau qua quan hệ công khai và đồng nghiệp; phe phái và tính cách chỉ lộ ra dần khi gặp nhau nhiều (f = độ quen)
    for (const r of W.rels) if ((r[0] === a && r[1] === b) || (r[0] === b && r[1] === a)) { fam = Math.max(fam, 8); if (r[2] === 'thu') hate += 50 * Math.abs(r[3]) + 15; else if (r[2] === 'cap') aff += 12 * r[3]; else aff += 55 * r[3]; }
    if ((A.hates || []).includes(b)) { hate += 45; fam = Math.max(fam, 6); }
    return (S0.b[k] = { a: clamp(Math.round(aff), 0, 100), h: clamp(Math.round(hate), 0, 100), f: fam });
  }
  const invOf = m => m.items || (m.items = {});
  const addItem = (o, k, n) => { if (!n) return; o[k] = (o[k] || 0) + n; if (o[k] <= 0) delete o[k]; };
  const itemName = k => k === 'bac' ? 'bạc' : (W.itemDefs[k] || { name: k }).name;
  const chestOf = n => n.chest || (n.chest = { gold: 0, items: {} });
  const sumItems = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
  const remember = (s, n, k) => { n.mem = (n.mem || []).concat([{ d: s.day, k }]).slice(-8); };
  const memLine = n => (n.mem || []).slice(-3).map(x => `ngày ${x.d}: ${x.k}`).join('; ');
  function likeOf(n, k) {   // món n thích (+) hay ghét (−), kể cả theo tính cách
    const ex = EX(n.id); let v = 0;
    if ((ex.likes || []).includes(k)) v += 1; if ((ex.dislikes || []).includes(k)) v -= 1;
    for (const t of n.traits || []) if (((W.traitLike || {})[t] || []).includes(k)) v += 0.8 * trW(n, t);
    return v;
  }
  const famePlus = (s, n, v) => { const m = s.main; if (!m || !n) return; m.fame = m.fame || {}; m.fame[n.fac] = clamp((m.fame[n.fac] || 0) + v, -100, 100); };
  function socEnsure(s) {   // khởi tạo (hoặc bổ sung cho bản lưu cũ) các trường xã hội; chạy nhiều lần vẫn an toàn
    for (const id in s.npcs) { const n = s.npcs[id], ex = EX(id); if (!n.core) n.core = ex.core || (n.traits && n.traits[0]) || null; if (!n.chest) n.chest = { gold: (ex.chest && ex.chest.gold) || 0, items: Object.assign({}, (ex.chest && ex.chest.items) || {}) }; if (n.trust == null) n.trust = 0; if (n.fear == null) n.fear = 0; if (!n.mem) n.mem = []; if (n.dao == null) n.dao = daoBase(n); if (n.shop && !n.stock) n.stock = Object.assign({}, n.shop.sell); }
    const m = s.main; if (m) { if (m.dao == null) { m.dao = W.origins[m.origin].dao || W.daoFx.base; m.daoBase = m.dao; } if (!m.shown) m.shown = { rk: m.rk, sub: m.sub || 0 }; m.items = m.items || {}; if (m.rep == null) m.rep = 0; m.fame = m.fame || {}; m.secrets = m.secrets || {}; m.needKnown = m.needKnown || {}; m.pref = m.pref || {}; m.chestSeen = m.chestSeen || {}; }
    socS(s);
  }
  function socInit(s) { s.sched.soc = (rnd(s) * 4e9) >>> 0; socEnsure(s); }
  // ---- sổ tin đồn giữa các NPC (hist): người chơi biết khi chứng kiến, được kể, hoặc nghe ngóng
  function emit(s, o) {
    const S0 = socS(s), m = s.main; o.d = s.day; o.id = ++S0.n; const A = s.npcs[o.a], B = o.b && s.npcs[o.b]; let known = false, how = '';
    if (m) { if (o.pub) { known = true; how = 'pub'; } else if (m.loc && o.loc && m.loc === o.loc && hr(s, 'saw', o.id) < 0.5) { known = true; how = 'saw'; } else { const f = Math.max(A ? A.aff : -100, B ? B.aff : -100); if (f >= 40 && hr(s, 'know', o.id) < 0.65) { known = true; how = 'told'; } } }
    o.known = known; S0.hist.push(o); if (S0.hist.length > 60) S0.hist.shift();
    if (known) L(s, (how === 'told' ? 'Nghe tin: ' : how === 'saw' ? 'Bạn chứng kiến: ' : '') + o.t, true, 'world');
    return o;
  }
  function tellRumor(s, n, force) {   // NPC kể cho bạn một chuyện bạn chưa biết
    const S0 = socS(s), m = s.main; if (!m) return '';
    const p = 0.25 + 0.25 * trSum(n, 'co_hoi', 'hao_phong', 'hu_vinh') + n.aff / 300 - 0.25 * trSum(n, 'da_nghi', 'nhat_gan');
    if (!force && rnd(s) > p) return '';
    const c = S0.hist.filter(x => !x.known && s.day - x.d <= 14); if (!c.length) return '';
    const o = c[c.length - 1]; o.known = true; return ` ${n.name} thì thầm: "${o.t}"`;
  }
  function npcDie(s, id, by) {
    const n = s.npcs[id]; n.alive = false; n.deathD = s.day;
    if (by && s.npcs[by]) { const ch = chestOf(s.npcs[by]), vc = chestOf(n), g = Math.round(vc.gold * 0.6); ch.gold += g; vc.gold -= g; }
    for (const r of RELS[id] || []) { const R = W.relTypes[r.t], k = s.npcs[r.o]; if (!R || R.revenge <= 0 || !k || !k.alive || !by || r.o === by) continue; const o = bondOf(s, r.o, by); o.h = clamp(o.h + 45 * R.revenge * (trW(k, 'thuong_gia_dinh') ? 1.5 : 1), 0, 100); o.a = Math.max(0, o.a - 30); }
    if (n.fac === 'nha') s.city.order = clamp(s.city.order - 3, 0, 100);
    if (s.main && s.main.rel && s.main.rel[id]) L(s, `${n.name}, người ${W.relTypes[s.main.rel[id]].name.toLowerCase()} của bạn, đã qua đời.`, true, 'world');
  }
  const hurt = (n, days) => { n.cond = 'benh'; n.condD = days || 4; };
  function npcDuel(s, a, b, key, o) {
    const ua = unitOf(s, a), ub = unitOf(s, b); if (o && o.sneak) ua.pf = (ua.pf || 1) * 1.18; if (o && o.aid) ua.pf = (ua.pf || 1) * 1.3;
    return fight(statsOf(ua), statsOf(ub), { rng: ((hr(s, key) * 4294967295) >>> 0) || 7 }).win;
  }
  // ---- các vụ giữa NPC với nhau
  function actPlot(s, a, b, loc) {
    const S0 = socS(s), A = s.npcs[a], B = s.npcs[b], pl = { id: 'p' + (++S0.n), a, b, strike: s.day + 2, loc, foiled: false, help: false }; S0.plots.push(pl);
    bondOf(s, b, a).h = clamp(bondOf(s, b, a).h + 10, 0, 100);
    const aff = s.main ? [A.aff, B.aff] : [-100, -100];
    if (s.main && !s.pending && (aff[0] >= 40 || aff[1] >= 30) && hr(s, 'plotk', pl.id) < 0.75) {
      const viaB = aff[1] >= 30, nm = viaB ? B.name : A.name;
      s.pending = { id: 'witness', kind: 'plot', plot: pl.id, npc: b, text: `Một lời đồn tới tai bạn: ${A.name} (${W.traitNames[coreOf(A)]}) đang âm mưu ra tay ám sát ${B.name}, có thể ngay trong ${2} ngày tới. ${viaB ? nm + ' có vẻ đã linh cảm điều chẳng lành.' : nm + ' vô tình để lộ ý đồ với bạn.'}`,
        options: [{ id: 'bao_b', label: `Báo cho ${B.name} đề phòng` }, { id: 'bao_quan', label: 'Báo bổ đầu để nha môn ngăn lại' }, { id: 'giup_a', label: `Ngầm giúp ${A.name} một tay (nhận chút bạc, mang tiếng xấu)` }, { id: 'mac_ke', label: 'Mặc kệ, đó không phải chuyện của bạn' }] };
    } else emit(s, { k: 'am_muu', a, b, loc, t: `${A.name} âm thầm bàn mưu hại ${B.name}.` });
  }
  function strikeResolve(s, pl) {
    const A = s.npcs[pl.a], B = s.npcs[pl.b]; if (!A.alive || !B.alive) return;
    if (pl.foiled) { emit(s, { k: 'am_sat', a: pl.a, b: pl.b, loc: pl.loc, pub: true, t: `Âm mưu ám sát ${B.name} của ${A.name} bị lộ nên đổ bể.` }); bondOf(s, pl.a, pl.b).h = Math.max(0, bondOf(s, pl.a, pl.b).h - 12); return; }
    const w = npcDuel(s, pl.a, pl.b, 'strike' + pl.id, { sneak: 1, aid: pl.help }); daoAdd(A, w === 'a' ? 6 : -12); daoAdd(B, w === 'a' ? -6 : 3); const done = () => policeCheck(s, pl.a, 'plot', pl.loc, !B.alive);
    if (w === 'a') {
      if (!isVital(pl.b) && hr(s, 'kill', pl.id) < 0.55) { npcDie(s, pl.b, pl.a); emit(s, { k: 'am_sat', a: pl.a, b: pl.b, loc: pl.loc, pub: true, t: `${B.name} bị ${A.name} ám sát, đã chết.` }); done(); }
      else { hurt(B, 6); bondOf(s, pl.b, pl.a).h = clamp(bondOf(s, pl.b, pl.a).h + 20, 0, 100); emit(s, { k: 'am_sat', a: pl.a, b: pl.b, loc: pl.loc, pub: true, t: `${B.name} bị ${A.name} ám toán, trọng thương nhưng giữ được mạng.` }); done(); }
    } else {
      if (!isVital(pl.a) && hr(s, 'kill2', pl.id) < 0.35) { npcDie(s, pl.a, pl.b); emit(s, { k: 'am_sat', a: pl.a, b: pl.b, loc: pl.loc, pub: true, t: `${A.name} định ám sát ${B.name} nhưng bị phản đòn, bỏ mạng.` }); }
      else { hurt(A, 5); emit(s, { k: 'am_sat', a: pl.a, b: pl.b, loc: pl.loc, pub: true, t: `${A.name} ám sát ${B.name} bất thành, bị thương bỏ chạy.` }); done(); }
    }
  }
  const NO_ARREST = ['huyen_lenh', 'su_gia', 'bo_dau', 'do_dau'];
  function policeCheck(s, id, kind, loc, killed) {   // nha môn phát hiện thì bắt giam, phạt bạc; càng trật tự, càng nơi đông người, càng dễ bị phát hiện
    const n = s.npcs[id]; if (!n || !n.alive || NO_ARREST.includes(id) || n.fac === 'trai' || n.jail > s.day) return false;
    const base = { trom: 0.3, thach: 0.25, plot: 0.55, kill: 0.85 }[killed ? 'kill' : kind] || 0.3, pub = ['cho', 'tuu_lau', 'nha_mon', 'cong_thanh', 'nha'].includes(loc) ? 1.2 : 0.8;
    const p = clamp(base * pub * (s.city.order / 65) * (s.npcs.bo_dau && s.npcs.bo_dau.alive ? 1 : 0.6) * (n.fac === 'nha' ? 0.6 : 1), 0, 0.95);
    if (hr(s, 'police', s.day, id, kind) >= p) return false;
    const days = killed ? 8 : kind === 'plot' ? 5 : 2, fine = Math.round(chestOf(n).gold * 0.3); n.jail = s.day + days; daoAdd(n, -12); chestOf(n).gold -= fine; s.city.order = clamp(s.city.order + 1, 0, 100);
    emit(s, { k: 'bat', a: id, loc: 'nha_mon', pub: true, t: `${n.name} bị nha môn bắt giam ${days} ngày ${killed ? 'vì tội giết người' : kind === 'trom' ? 'vì tội trộm cắp' : kind === 'plot' ? 'vì mưu hại người khác' : 'vì gây rối đánh nhau'}, bị phạt ${fine} bạc.` });
    return true;
  }
  function playerCrime(s, n, p0) {   // người chơi gây án cũng có thể bị quan binh bắt gặp
    const m = s.main; if (rnd(s) >= p0 * s.city.order / 65) return ''; const fine = Math.min(m.gold, Math.round(40 * W.pace.gold * (1 + 0.3 * m.rk)));
    m.gold -= fine; m.rep = clamp((m.rep || 0) - 5, -100, 100); addWatch(s, 10); famePlus(s, { fac: 'nha' }, -4); return ` Quan binh đi tuần bắt gặp, bạn bị phạt ${fine} bạc.`;
  }
  function actTrom(s, a, b, loc) {
    const A = s.npcs[a], B = s.npcs[b], cb = chestOf(B), ca = chestOf(A);
    const p = clamp(0.55 + 0.1 * (A.rk - B.rk) - 0.25 * (trSum(B, 'tinh_mat', 'da_nghi') > 0.4 ? 1 : 0), 0.15, 0.85);
    if (hr(s, 'trom', s.day, a, b) < p) {
      const g = Math.min(cb.gold, Math.round(cb.gold * 0.3)); cb.gold -= g; ca.gold += g; let it = '';
      const ks = Object.keys(cb.items); if (ks.length && hr(s, 'tromit', s.day, a, b) < 0.5) { const k = ks[Math.floor(hr(s, 'tromk', s.day, a, b) * ks.length)]; addItem(cb.items, k, -1); addItem(ca.items, k, 1); it = ` và ${itemName(k)}`; }
      const sus = hr(s, 'sus', s.day, a, b) < 0.6; if (sus) { const o = bondOf(s, b, a); o.h = clamp(o.h + 28, 0, 100); }
      emit(s, { k: 'trom', a, b, loc, t: `${B.name} mất ${g} bạc${it}, ${sus ? 'nghi ngờ do ' + A.name + ' ra tay' : 'không biết kẻ nào đã lấy'}.` }); policeCheck(s, a, 'trom', loc);
      if (s.main && !s.pending && B.aff >= 35 && hr(s, 'thk', s.day, b) < 0.6) s.pending = { id: 'witness', kind: 'theft', npc: b, thief: a, loot: g, text: `${B.name} tìm bạn than thở vì vừa mất ${g} bạc${it}, nhờ bạn dò xem ai là thủ phạm.`, options: [{ id: 'tim', label: 'Giúp dò la (tốn 10 bạc, mong tìm ra kẻ trộm)' }, { id: 'an_ui', label: 'Chỉ an ủi vài câu' }, { id: 'mac_ke', label: 'Không dây vào' }] };
    } else { const o = bondOf(s, b, a); o.h = clamp(o.h + 30, 0, 100); emit(s, { k: 'trom', a, b, loc, t: `${A.name} định lẻn trộm đồ của ${B.name} nhưng bị bắt quả tang.` }); daoAdd(A, -8); policeCheck(s, a, 'trom', loc);
      { const kd = theftReaction(s, b, a, npcStrength(s, b) / Math.max(1, npcStrength(s, a))); let rt = '';
        if (kd === 'tha') { o.h = Math.max(0, o.h - 15); rt = `${B.name} nhìn ${A.name} rồi lắc đầu, tha cho lần này.`; }
        else if (kd === 'lang_ma') { daoAdd(A, -6); rt = `${B.name} mắng nhiếc ${A.name} giữa đám đông.`; }
        else if (kd === 'nen_gian') { o.h = clamp(o.h + 15, 0, 100); rt = `${B.name} nén giận, nhưng đã ghi sổ.`; }
        else { const w2 = npcDuel(s, b, a, 'tr2' + s.day + a + b), lz = w2 === 'a' ? A : B; hurt(lz, 3); daoAdd(lz, -5); rt = `${B.name} lao vào đánh ${A.name}; ${lz.name} bị thương.`; }
        emit(s, { k: 'trom2', a: b, b: a, loc, t: rt }); } }
  }
  function actThach(s, a, b, loc) {
    const A = s.npcs[a], B = s.npcs[b], tf = npcTeamFight(s, a, b, loc, 'thach' + s.day + a + b), w = tf.win, W_ = w === 'a' ? a : b, L_ = w === 'a' ? b : a, nl = s.npcs[L_];
    for (const id of (w === 'a' ? tf.sb : tf.sa).slice(1)) if (s.npcs[id].alive) hurt(s.npcs[id], 2);
    let t = `${A.name} khiêu chiến ${B.name} ở ${(W.locations.find(l => l.id === loc) || { name: loc }).name}; ${s.npcs[W_].name} thắng.${tf.sa.length > 1 ? ` (${A.name} có ${namesOf(s, tf.sa.slice(1))} trợ chiến)` : ''}${tf.sb.length > 1 ? ` (${B.name} có ${namesOf(s, tf.sb.slice(1))} nghe hô hoán chạy tới giúp)` : ''}`;
    if (trW(A, 'ta_ac') && !isVital(L_) && hr(s, 'tl', s.day, a, b) < 0.05 && W_ === a) { npcDie(s, L_, W_); t += ` ${nl.name} bị đánh chết.`; }
    else { hurt(nl, 3); t += ` ${nl.name} bị thương.`; }
    daoAdd(s.npcs[L_], -10); daoAdd(s.npcs[W_], 4); const o = bondOf(s, L_, W_); o.h = clamp(o.h + 12, 0, 100); const o2 = bondOf(s, W_, L_); o2.h = Math.max(0, o2.h - 8);
    if (trW(s.npcs[L_], 'mo_cuong') && nl.alive) { o.a = clamp(o.a + 10, 0, 100); }
    emit(s, { k: 'thach', a, b, loc, t }); policeCheck(s, a, 'thach', loc, !nl.alive);
  }
  function actHam(s, a, b, loc) {
    const A = s.npcs[a], B = s.npcs[b]; let c = 0;
    for (const id in s.npcs) { const X = s.npcs[id]; if (!X.alive || id === a || id === b) continue; if (X.fac === B.fac || bondOf(s, id, b).a >= 40) { const o = bondOf(s, id, b); o.a = Math.max(0, o.a - 8); c++; } }
    const o = bondOf(s, b, a); o.h = clamp(o.h + 10, 0, 100); B.morale = clamp(B.morale - 0.08, 0.6, 1.4); daoAdd(B, -5);
    emit(s, { k: 'ham', a, b, loc, t: `${A.name} đi rải lời xấu về ${B.name} khắp nơi, ${c} người đã nghe và dè chừng ${B.name}.` });
  }
  function actGiup(s, a, b, loc) {
    const A = s.npcs[a], B = s.npcs[b], ca = chestOf(A), cb = chestOf(B); let t;
    const ks = Object.keys(ca.items).filter(k => likeOf(B, k) >= 0);
    if (ks.length && hr(s, 'gk', s.day, a, b) < 0.5) { const k = ks[0]; addItem(ca.items, k, -1); addItem(cb.items, k, 1); t = `${A.name} tặng ${B.name} ${itemName(k)}.`; }
    else { const g = Math.min(ca.gold, 12 + Math.round(hr(s, 'gg', s.day, a, b) * 20)); if (g < 5) return; ca.gold -= g; cb.gold += g; t = `${A.name} giúp ${B.name} ${g} bạc lúc túng thiếu.`; }
    const o = bondOf(s, b, a); o.a = clamp(o.a + 10, 0, 100); o.h = Math.max(0, o.h - 5); emit(s, { k: 'giup', a, b, loc, t });
  }
  function actTiThi(s, a, b, loc) {
    const A = s.npcs[a], B = s.npcs[b], w = npcDuel(s, a, b, 'tt' + s.day + a + b);
    for (const id of [a, b]) { const n = s.npcs[id]; if (n.rk < CAP) n.pw += W.realms[n.rk].need / 40; }
    bondOf(s, a, b).a = clamp(bondOf(s, a, b).a + 6, 0, 100); bondOf(s, b, a).a = clamp(bondOf(s, b, a).a + 6, 0, 100);
    emit(s, { k: 'tithi', a, b, loc, t: `${A.name} và ${B.name} tỉ thí thân thiện, ${w === 'a' ? A.name : B.name} nhỉnh hơn một chút; cả hai đều thấy tiến bộ.` });
  }
  function actKetNghia(s, a, b, loc) {
    const S0 = socS(s); S0.rel[symKey(a, b)] = 'ketnghia'; bondOf(s, a, b).a = 100; bondOf(s, b, a).a = 100; bondOf(s, a, b).h = 0; bondOf(s, b, a).h = 0;
    emit(s, { k: 'kn', a, b, loc, t: `${s.npcs[a].name} và ${s.npcs[b].name} kết nghĩa kim lan, từ nay vào sinh ra tử có nhau.` });
  }
  function actHoaGiai(s, a, b, loc) {
    const o = bondOf(s, a, b), o2 = bondOf(s, b, a); o.h = Math.max(0, o.h - 18); o2.h = Math.max(0, o2.h - 14);
    emit(s, { k: 'hoa', a, b, loc, t: `${s.npcs[a].name} chủ động hòa giải với ${s.npcs[b].name}, mối hiềm khích dịu bớt.` });
  }
  function dispute(s, a, b, loc) {
    const m = s.main, A = s.npcs[a], B = s.npcs[b]; if (!m || s.pending || s.day - (socS(s).dispD || -99) < 5) return false;
    if (Math.max(A.aff, B.aff) < 15) return false; socS(s).dispD = s.day;
    s.pending = { id: 'witness', kind: 'dispute', npc: a, other: b, text: `${A.name} và ${B.name} cãi nhau gay gắt vì chuyện ${(A.goal === 'tien' || B.goal === 'tien') ? 'làm ăn' : 'thể diện'}, cả hai cùng nhờ bạn phân xử.`,
      options: [{ id: 'ben_a', label: `Bênh ${A.name}` }, { id: 'ben_b', label: `Bênh ${B.name}` }, { id: 'hoa_giai', label: 'Khuyên cả hai hòa giải (chi 15 bạc làm lễ)' }, { id: 'mac_ke', label: 'Không xen vào' }] };
    return true;
  }
  function socAct(s, a, b, loc, p) {
    const A = s.npcs[a], B = s.npcs[b], S0 = socS(s), d = s.day, ab = bondOf(s, a, b), ba = bondOf(s, b, a); if ((S0.cd[a + '>' + b] || -99) > d - 4 || (ab.f || 0) < 3) return;
    const tie = S0.rel[symKey(a, b)], R = k => hr(s, 'act', k, d, p, a, b), closeRk = Math.abs(A.rk - B.rk) <= 1, hostOk = S0.last < d - 1 && !tie && daoOf(A) >= 35, cd = () => { S0.cd[a + '>' + b] = d; }, cdF = () => { S0.cd[a + '>' + b] = d + 4; };
    if (hostOk && ab.h >= 25 && trSum(A, 'tham', 'co_hoi') >= 0.45 && chestOf(B).gold >= 30 && R('trom') < 0.1) { cd(); return actTrom(s, a, b, loc); }
    if (hostOk && ab.h >= 68 && trSum(A, 'ta_ac', 'am_hiem') >= 0.45 && !isVital(b) && !S0.plots.some(x => x.b === b) && R('ams') < 0.12) { cd(); S0.last = d; return actPlot(s, a, b, loc); }
    if (hostOk && ab.h >= 36 && trSum(A, 'nong_nay', 'hieu_thang', 'khinh_nguoi') >= 0.45 && closeRk && R('thach') < 0.3) { cd(); S0.last = d; return actThach(s, a, b, loc); }
    if (hostOk && ab.h >= 40 && trSum(A, 'am_hiem', 'hay_ghet', 'co_hoi', 'ai_ky') >= 0.45 && R('ham') < 0.3) { cd(); S0.last = d; return actHam(s, a, b, loc); }
    if (ab.h >= 20 && trSum(A, 'khinh_nguoi', 'hay_ghet') >= 0.45 && daoOf(A) >= 35 && R('che') < 0.2) { cd(); bondOf(s, b, a).h = clamp(bondOf(s, b, a).h + 6, 0, 100); daoAdd(B, -6 * (1 + 0.5 * trSum(B, 'hu_vinh', 'ai_ky'))); return emit(s, { k: 'che', a, b, loc, t: `${A.name} buông lời châm chọc ${B.name} giữa đám đông, ${B.name} mất mặt.` }); }
    if (ab.h >= 35 && ab.h < 62 && R('disp') < 0.12 && dispute(s, a, b, loc)) { cd(); return; }
    if (ab.h >= 30 && ab.h < 60 && trSum(A, 'nhan_tu', 'trong_nghia', 'chinh_truc') >= 0.45 && R('hoa') < 0.1) { cdF(); return actHoaGiai(s, a, b, loc); }
    if (ab.a >= 45 && ab.h < 25) {
      if (trSum(A, 'nhan_tu', 'hao_phong', 'trong_nghia', 'thuong_gia_dinh') >= 0.45 && R('giup') < 0.08) { cdF(); return actGiup(s, a, b, loc); }
      if (trSum(A, 'hieu_thang', 'mo_cuong') >= 0.45 && closeRk && R('tithi') < 0.1) { cdF(); return actTiThi(s, a, b, loc); }
      if (ab.a >= 80 && ba.a >= 70 && !tie && trSum(A, 'trong_nghia', 'hao_phong', 'nhan_tu') >= 0.45 && R('kn') < 0.2) { cdF(); return actKetNghia(s, a, b, loc); }
    }
  }
  function socTick(s) {
    if (s.ended || !s.sched) return; socEnsure(s); const S0 = socS(s), d = s.day;
    for (const k in S0.b) { const o = S0.b[k]; o.h = Math.max(0, o.h - 0.6); }
    S0.plots = S0.plots.filter(pl => { if (d < pl.strike) return true; strikeResolve(s, pl); return false; });
    const ids = Object.keys(s.npcs).filter(id => s.npcs[id].alive && W.routes[id] && s.npcs[id].fac !== 'trai' && !s.npcs[id].svc && !(s.npcs[id].jail > d));
    for (const id in s.npcs) { const n = s.npcs[id]; if (n.shop && n.alive) n.stock = Object.assign({}, n.shop.sell); }
    for (const id of ids) { const n = s.npcs[id], c = chestOf(n); c.gold += 0.4 + (n.goal === 'tien' ? 0.8 : 0) + 0.15 * n.rk; { const b = daoBase(n), d = daoOf(n); n.dao = d < b ? Math.min(b, d + 2 + 0.08 * (b - d)) : Math.max(b, d - 0.5); } if (s.main && s.main.fame && s.main.fame[n.fac]) n.aff = clamp(n.aff + s.main.fame[n.fac] * 0.01, -100, 100); if ((n.trust || 0) > 0) n.trust = Math.max(0, n.trust - 0.2); if ((n.fear || 0) > 0) n.fear = Math.max(0, n.fear - 0.6); }
    if (!S0.init) { S0.init = 1; for (const a of ids) for (const b of ids) if (a !== b) bondOf(s, a, b); }
    for (const k in S0.b) { const o = S0.b[k]; if (o.h >= 60 && hr(s, 'seek', d, k) < 0.1) { const [a, b] = k.split('>'); if (s.npcs[a].alive && s.npcs[b].alive && W.routes[a] && W.routes[b] && s.npcs[a].fac !== 'trai' && s.npcs[b].fac !== 'trai') socAct(s, a, b, W.routes[b][1], 1); } }
    for (let p = 0; p < 3; p++) {
      const g = {}; for (const id of ids) (g[W.routes[id][p]] = g[W.routes[id][p]] || []).push(id);
      for (const loc in g) { const mem = g[loc];
        for (let i = 0; i < mem.length; i++) for (let j = i + 1; j < mem.length; j++) {
          const a = mem[i], b = mem[j]; if (hr(s, 'enc', d, p, a, b) > 0.3) continue;
          const A = s.npcs[a], B = s.npcs[b], c0 = (facCompat(A.fac, B.fac) + traitCompat(A, B)) / 2;
          for (const [x, y, X, Y] of [[a, b, A, B], [b, a, B, A]]) { const o = bondOf(s, x, y), c = c0 * Math.min(1, (o.f || 0) / 6); o.f = Math.min(12, (o.f || 0) + 1); if (c > 0) { o.a = clamp(o.a + 2 * c, 0, 100); o.h = Math.max(0, o.h - 1.5 * c); } else { o.h = clamp(o.h - 2.5 * c, 0, 100); o.a = Math.max(0, o.a + c); }
            if (X.goal === Y.goal && X.goal === 'tien') o.h = clamp(o.h + 0.6, 0, 100); if (trW(X, 'ai_ky') && Y.rk > X.rk) o.h = clamp(o.h + 1.5, 0, 100); }
          socAct(s, a, b, loc, p); socAct(s, b, a, loc, p);
        } }
    }
    stashTick(s);
  }
  // ---- NPC chủ động tìm đến người chơi
  function visitTick(s) {
    const m = s.main; if (!m || s.pending || s.ended || s.epi || s.day < 2 || (s.flags && s.flags.assaultDone)) return;
    const S0 = socS(s); if (S0.visitD === s.day) return;
    const unknown = S0.hist.filter(x => !x.known && s.day - x.d <= 12), cands = [];
    const open = n => 0.3 + trSum(n, 'hao_phong', 'nhan_tu', 'trong_nghia', 'co_hoi', 'hu_vinh') - trSum(n, 'da_nghi', 'nhat_gan');
    for (const id in s.npcs) {
      const n = s.npcs[id]; if (!n.alive || !W.routes[id] || n.fac === 'trai' || n.svc || n.jail > s.day || (n.visitD || -99) > s.day - 4) continue;
      const aff = n.aff + 0.2 * ((m.fame || {})[n.fac] || 0), ch = 0.5 + charmOf(m) / 100, ex = EX(id), w = {}, cst = chestOf(n);
      if (aff >= 15) w.chat = (aff / 100) * ch * Math.max(0.1, open(n));
      if (aff >= 40 && trSum(n, 'hao_phong', 'nhan_tu', 'hu_vinh', 'trong_nghia') >= 0.45 && (cst.gold >= 15 || sumItems(cst.items) > 0)) w.gift = (aff / 100) * 0.7 * ch;
      if (aff >= 45 && (n.trust || 0) >= 25 && unknown.length) w.warn = (aff / 100) * 0.6;
      if (ex.need && !n.needDone && aff >= -10 && (trSum(n, 'tham') >= 0.45 || (n.greed || 0) >= 0.6 || ex.need.k === 'bac')) w.ask = 0.35;
      if (aff >= -10 && trSum(n, 'hieu_thang', 'mo_cuong', 'nong_nay') >= 0.45 && (n.att || 0) >= 12 && n.rk >= 1 && daoOf(n) >= 35) w.spar = 0.25 + (n.att || 0) / 200;
      if (aff >= 30 && trSum(n, 'hao_phong', 'trong_nghia') >= 0.45) w.drink = 0.3;
      if (aff >= 10 && met(s, id) >= 1 && daoOf(n) >= 35 && (n.guideD || -99) < s.day - 6 && (n.rk - m.rk >= 2 || n.skills.some(k => learnable(s, k)) || n.skills.some(k => m.skills.includes(k) && (unitOf(s, id).mastery[k] || 0) > (m.mastery[k] || 0) + 12)) && (trSum(n, 'nhan_tu', 'trong_nghia', 'hao_phong', 'thuong_de_tu', 'chinh_truc') >= 0.3 || aff >= 40)) w.guide = 0.3 + 0.1 * Math.max(0, Math.min(4, n.rk - m.rk));
      if (aff >= 35 && (n.trust || 0) >= 20 && (EX(id).knows || []).some(k => !m.known[k] && rumorOK(s, k))) w.tip = 0.5;
      { const sus = susOf(s, n); if (sus >= 38 && (n.suspD || -99) < s.day - 4 && daoOf(n) >= 30 && aff > -40 && n.rk >= 1) w.nghi = 0.3 + sus / 150; }
      if (aff <= -25 && trSum(n, 'ta_ac', 'hay_ghet', 'nong_nay', 'khinh_nguoi') >= 0.45 && (n.fear || 0) < 50 && n.rk >= 1 && daoOf(n) >= 35) w.threat = 0.4 + (-aff) / 150;
      if (aff <= -5 && trSum(n, 'khinh_nguoi', 'hay_ghet', 'ai_ky') >= 0.45 && daoOf(n) >= 45 && n.rk >= 1) w.taunt = 0.3 + (-aff) / 200;
      const tot = Object.values(w).reduce((a, b) => a + b, 0); if (tot <= 0) continue;
      if (hr(s, 'visit', s.day, id) < clamp(0.05 * tot, 0, 0.2)) { let r = hr(s, 'vk', s.day, id) * tot, kind = Object.keys(w)[0]; for (const k in w) { if (r < w[k]) { kind = k; break; } r -= w[k]; } cands.push([id, kind]); }
    }
    if (!cands.length) return;
    const [id, kind] = cands[Math.floor(hr(s, 'vpick', s.day) * cands.length)], n = s.npcs[id], ex = EX(id), cst = chestOf(n); n.visitD = s.day; S0.visitD = s.day;
    const nm = n.name, core = W.traitNames[coreOf(n)];
    if (kind === 'chat') {
      n.aff = clamp(n.aff + 3, -100, 100); n.trust = clamp((n.trust || 0) + 2, 0, 100); remember(s, n, 'ghé thăm bạn'); let t = `${nm} (${core}) ghé tìm bạn trò chuyện, hỏi han chuyện thường ngày.` + tellRumor(s, n, true);
      if (n.aff >= 70 && (n.trust || 0) >= 45 && !m.secrets[id] && ex.secret) { m.secrets[id] = 1; t += ` Hôm nay họ còn tin tưởng kể cho bạn một bí mật: "${ex.secret}"`; }
      L(s, t, true, 'world');
    } else if (kind === 'gift') {
      const ks = Object.keys(cst.items); let t;
      if (ks.length && hr(s, 'vg', s.day, id) < 0.6) { const k = ks[0]; addItem(cst.items, k, -1); addItem(invOf(m), k, 1); t = `${nm} mang tới biếu bạn ${itemName(k)} như một chút lòng thành.`; }
      else { const g = Math.min(Math.floor(cst.gold), 12 + Math.round(hr(s, 'vgg', s.day, id) * 14)); cst.gold -= g; m.gold += g; t = `${nm} dúi cho bạn ${g} bạc, bảo "để bạn lúc cần dùng".`; }
      n.aff = clamp(n.aff + 1, -100, 100); n.trust = clamp((n.trust || 0) + 3, 0, 100); remember(s, n, 'tặng quà bạn'); L(s, t, true, 'world');
    } else if (kind === 'warn') {
      const t = tellRumor(s, n, true); n.trust = clamp((n.trust || 0) + 3, 0, 100); remember(s, n, 'báo tin cho bạn'); L(s, `${nm} lo lắng tìm bạn báo tin.` + t, true, 'world');
    } else if (kind === 'ask') {
      const need = ex.need, amt = need.k === 'bac' ? (need.n || 40) : 0;
      s.pending = { id: 'visit', kind, npc: id, need: need.k, amt, text: `${nm} (${core}) tìm đến bạn, ngập ngừng nhờ vả: "${need.t}"` + (amt ? ` Họ muốn mượn ${amt} bạc.` : ` Họ hy vọng bạn có ${itemName(need.k)}.`),
        options: [{ id: 'cho', label: amt ? `Cho ${amt} bạc` : `Đưa ${itemName(need.k)} (nếu bạn có)` }, { id: 'chia', label: amt ? `Cho nửa số, ${Math.round(amt / 2)} bạc` : 'Hứa sẽ tìm giúp' }, { id: 'tu_choi', label: 'Khéo từ chối' }] };
    } else if (kind === 'spar') {
      s.pending = { id: 'visit', kind, npc: id, text: `${nm} (${W.realms[n.rk].name}, ${core}) tìm bạn: "Nghe nói bạn tiến bộ nhanh, cho tôi thử vài chiêu thân thiện nhé!"`, options: [{ id: 'nhan', label: 'Nhận lời tỉ thí (điểm tới là dừng, thua thì bị thương nhẹ)' }, { id: 'tu_choi', label: 'Từ chối khéo' }] };
    } else if (kind === 'drink') {
      s.pending = { id: 'visit', kind, npc: id, text: `${nm} (${core}) vỗ vai bạn: "Hôm nay rảnh, cùng uống chén rượu cho thân tình!"`, options: [{ id: 'di', label: 'Đi uống rượu cùng (tốn 10 bạc)' }, { id: 'tu_choi', label: 'Khất lần sau' }] };
    } else if (kind === 'nghi') {
      n.suspD = s.day; const why = (m.surge || 0) > SURGE_THR ? 'tu vi của bạn tăng nhanh quá' : m.gold > 250 ? 'bạc của bạn nhiều lên lạ' : 'bạn làm gì cũng đúng lúc như biết trước';
      s.pending = { id: 'visit', kind, npc: id, text: `${nm} (${core}) kéo bạn sang một bên, nheo mắt dò hỏi: "Dạo này thấy ${why}. Cậu có giấu gì không?"`, options: [{ id: 'lap_liem', label: 'Lấp liếm cho qua (dựa vào mị lực, thân tình và đạo tâm)' }, { id: 'thu_that', label: 'Thú thật một phần (họ biết thực lực thật của bạn)' }, { id: 'khoe', label: 'Khoe luôn thực lực để họ nể (lộ ra ngoài, không thể rút lại)' }] };
    } else if (kind === 'guide') { guideVisit(s, id);
    } else if (kind === 'tip') { tipVisit(s, id);
    } else if (kind === 'taunt') {
      s.pending = { id: 'visit', kind, npc: id, text: `${nm} (${core}) chặn bạn giữa phố, cười khẩy buông lời châm chọc về xuất thân và thực lực của bạn trước mặt mọi người.`, options: [{ id: 'nuot', label: 'Nuốt giận bỏ đi (đạo tâm giảm)' }, { id: 'cai', label: 'Đáp trả sắc sảo (dựa vào mị lực và đạo tâm của bạn)' }, { id: 'thach', label: 'Nhận lời thách đấu để rửa nhục (không đến mức sinh tử)' }] };
    } else if (kind === 'threat') {
      const pr = Math.round(14 * (m.rk + 1) * W.pace.gold);
      s.pending = { id: 'visit', kind, npc: id, price: pr, text: `${nm} (${W.realms[n.rk].name}, ${core}) chặn bạn lại, mặt đầy sát khí: "Thằng nhãi, hôm nay phải để lại chút gì cho ta!"`, options: [{ id: 'tra', label: `Nộp ${pr} bạc cho yên chuyện` }, { id: 'uy_hiep', label: 'Dùng khí thế dọa lui' }, { id: 'danh', label: 'Ra tay (không đến mức đánh chết)' }] };
    }
  }
  function socChoose(s, p) {
    const m = s.main, n = s.npcs[p.npc];
    if (p.id === 'witness') {
      if (p.kind === 'plot') return n.aff >= 25 ? 'bao_b' : 'mac_ke';
      if (p.kind === 'dispute') return m.gold >= 30 ? 'hoa_giai' : 'mac_ke';
      return 'mac_ke';
    }
    if (p.kind === 'ask') return p.amt && m.gold >= p.amt * 3 && n.aff >= 10 ? 'cho' : 'tu_choi';
    if (p.kind === 'spar') return winProb(s, unitOf(s, p.npc)) >= 0.6 ? 'nhan' : 'tu_choi';
    if (p.kind === 'drink') return m.gold >= 40 ? 'di' : 'tu_choi';
    if (p.kind === 'nghi') return n.aff >= 50 ? 'thu_that' : 'lap_liem';
    if (p.kind === 'taunt') return winProb(s, unitOf(s, p.npc)) >= 0.6 ? 'thach' : daoOf(m) >= 50 ? 'cai' : 'nuot';
    if (p.kind === 'threat') { if (winProb(s, unitOf(s, p.npc)) >= 0.6) return 'danh'; return m.gold >= p.price ? 'tra' : 'uy_hiep'; }
    return p.options[0].id;
  }
  function socResolve(s, p, opt) {
    const m = s.main, n = s.npcs[p.npc], ex = EX(p.npc);
    if (p.id === 'witness') {
      if (p.kind === 'plot') {
        const pl = socS(s).plots.find(x => x.id === p.plot), A = pl && s.npcs[pl.a]; if (!pl) return;
        if (opt === 'bao_b') { if (hr(s, 'warn', pl.id) < 0.8) pl.foiled = true; n.aff = clamp(n.aff + 12, -100, 100); n.trust = clamp((n.trust || 0) + 15, 0, 100); A.aff = clamp(A.aff - 10, -100, 100); remember(s, n, 'được bạn báo trước mối nguy'); L(s, `Bạn báo cho ${n.name}. Họ cảm kích và cảnh giác hơn hẳn.`, true, 'world'); }
        else if (opt === 'bao_quan') { pl.foiled = true; if (!NO_ARREST.includes(pl.a)) A.jail = s.day + 3; A.aff = clamp(A.aff - 15, -100, 100); if (s.npcs.bo_dau) s.npcs.bo_dau.aff = clamp(s.npcs.bo_dau.aff + 5, -100, 100); s.city.order = clamp(s.city.order + 2, 0, 100); famePlus(s, { fac: 'nha' }, 4); L(s, `Bạn báo bổ đầu. Nha môn bắt giữ ${A.name} ít ngày, hắn ghi hận kẻ tố giác.`, true, 'world'); }
        else if (opt === 'giup_a') { pl.help = true; const g = Math.round(25 * W.pace.gold); m.gold += g; A.aff = clamp(A.aff + 15, -100, 100); n.aff = clamp(n.aff - 8, -100, 100); m.rep = clamp((m.rep || 0) - 8, -100, 100); remember(s, n, 'bạn tiếp tay cho kẻ muốn hại họ'); L(s, `Bạn ngầm giúp ${A.name} (nhận ${g} bạc). Nếu chuyện vỡ lở, bạn sẽ mang tiếng xấu.`, true, 'world'); }
        else L(s, 'Bạn lờ đi như không nghe thấy gì.', true, 'world');
      } else if (p.kind === 'theft') {
        if (opt === 'tim' && m.gold >= 10) { m.gold -= 10; const th = s.npcs[p.thief]; if (hr(s, 'find', s.day, p.thief) < 0.7) { const g = Math.min(chestOf(th).gold, p.loot), c = chestOf(th); c.gold -= g; chestOf(n).gold += g; n.aff = clamp(n.aff + 15, -100, 100); n.trust = clamp((n.trust || 0) + 12, 0, 100); th.aff = clamp(th.aff - 12, -100, 100); bondOf(s, p.npc, p.thief).h = clamp(bondOf(s, p.npc, p.thief).h + 15, 0, 100); remember(s, n, 'bạn giúp tìm ra kẻ trộm'); L(s, `Bạn lần ra ${th.name} là kẻ trộm và đòi lại ${g} bạc cho ${n.name}. ${n.name} cảm kích, ${th.name} ghi hận bạn.`, true, 'world'); } else L(s, 'Bạn dò la một lúc nhưng không ra manh mối nào.', true, 'world'); }
        else if (opt === 'an_ui') { n.aff = clamp(n.aff + 3, -100, 100); L(s, `Bạn an ủi ${n.name}, họ thấy nhẹ lòng hơn.`, true, 'world'); }
        else L(s, 'Bạn không dây vào chuyện của người khác.', true, 'world');
      } else if (p.kind === 'dispute') {
        const a = s.npcs[p.npc], b = s.npcs[p.other], oa = bondOf(s, p.npc, p.other), ob = bondOf(s, p.other, p.npc);
        if (opt === 'ben_a' || opt === 'ben_b') { const w = opt === 'ben_a' ? a : b, l = opt === 'ben_a' ? b : a; w.aff = clamp(w.aff + 10, -100, 100); l.aff = clamp(l.aff - 8, -100, 100); remember(s, w, 'bạn bênh vực họ'); remember(s, l, 'bạn xử ép họ'); (opt === 'ben_a' ? ob : oa).h = clamp((opt === 'ben_a' ? ob : oa).h + 10, 0, 100); L(s, `Bạn đứng về phía ${w.name}. ${l.name} tỏ ra bất mãn.`, true, 'world'); }
        else if (opt === 'hoa_giai' && m.gold >= 15) { m.gold -= 15; oa.h = Math.max(0, oa.h - 22); ob.h = Math.max(0, ob.h - 22); a.aff = clamp(a.aff + 4, -100, 100); b.aff = clamp(b.aff + 4, -100, 100); n.trust = clamp((n.trust || 0) + 5, 0, 100); L(s, `Bạn dàn xếp êm đẹp, ${a.name} và ${b.name} bắt tay làm hòa. Cả hai đều nể bạn thêm.`, true, 'world'); }
        else L(s, 'Bạn không xen vào chuyện của họ.', true, 'world');
      }
      return;
    }
    // visit
    if (p.kind === 'ask') {
      if (opt === 'cho' || opt === 'chia') {
        const full = opt === 'cho'; let ok = true;
        if (p.amt) { const g = full ? p.amt : Math.round(p.amt / 2); if (m.gold < g) { L(s, 'Bạn không đủ bạc để giúp.', true, 'world'); return; } m.gold -= g; chestOf(n).gold += g; }
        else if (full) { if ((invOf(m)[p.need] || 0) > 0) { addItem(invOf(m), p.need, -1); addItem(chestOf(n).items, p.need, 1); } else ok = false; }
        if (ok) { n.needDone = s.day; n.aff = clamp(n.aff + (full ? 14 : 7), -100, 100); n.trust = clamp((n.trust || 0) + (full ? 18 : 8), 0, 100); remember(s, n, 'bạn giúp lúc họ khó khăn'); if (full && ex.secret) m.secrets[p.npc] = 1; famePlus(s, n, 2); L(s, `Bạn giúp ${n.name}. Họ rất biết ơn${full && ex.secret ? ' và nói thật một bí mật với bạn' : ''}.`, true, 'world'); }
        else L(s, `Bạn không có thứ ${n.name} cần, đành xin lỗi.`, true, 'world');
      } else { n.aff = clamp(n.aff - (trW(n, 'tham') ? 6 : 3), -100, 100); remember(s, n, 'bạn từ chối giúp'); L(s, `Bạn từ chối ${n.name}${p.amt ? ', không cho mượn ' + p.amt + ' bạc' : p.need ? ', không đưa ' + itemName(p.need) : ''}. Họ cười gượng rồi bỏ đi.`, true, 'world'); }
    } else if (p.kind === 'spar') {
      if (opt === 'nhan') { const r = duel(s, unitOf(s, p.npc), false, p.npc, { spar: 1 }); n.aff = clamp(n.aff + (r.win ? (trW(n, 'mo_cuong') ? 10 : 5) : 5), -100, 100); n.att = clamp((n.att || 0) - 12, 0, 100); remember(s, n, r.win ? 'thua bạn trong một cuộc tỉ thí' : 'thắng bạn trong một cuộc tỉ thí'); L(s, r.win ? `Bạn thắng ${n.name} trong cuộc tỉ thí. Họ phục bạn.` : `Bạn thua ${n.name}, bị thương nhẹ nhưng học được vài chiêu.`, true, 'world'); }
      else { n.aff = clamp(n.aff - (trW(n, 'hieu_thang') ? 5 : 2), -100, 100); L(s, `Bạn từ chối tỉ thí. ${n.name} có vẻ thất vọng.`, true, 'world'); }
    } else if (p.kind === 'nghi') {
      const host = trSum(n, ...HUNT_T); n.suspD = s.day;
      if (opt === 'lap_liem') {
        const pr = clamp(0.3 + 0.35 * n.aff / 100 + (charmOf(m) - 40) / 150 + (daoOf(m) - 70) / 250 - 0.3 * trSum(n, 'tinh_mat', 'da_nghi', 'am_hiem') + (n.trust || 0) / 250 - (effDelta(s) >= 1 ? 0.15 : 0), 0.08, 0.9);
        if (lrnd(s) < pr) { n.att = Math.round((n.att || 0) * 0.55); n.susX = Math.max(-20, (n.susX || 0) - 18); n.trust = clamp((n.trust || 0) + 2, 0, 100); L(s, `Bạn lấp liếm rất khéo. ${n.name} gật gù, vẻ nghi ngờ vơi đi nhiều.`, true, 'world'); }
        else { n.susX = (n.susX || 0) + 22; n.att = clamp((n.att || 0) + 8, 0, 100); daoAdd(m, -2); L(s, `Lời lấp liếm của bạn có sơ hở. ${n.name} mỉm cười khó đoán: "Ừ, tôi tin." Nhưng ánh mắt thì không.`, true, 'world'); }
      } else if (opt === 'thu_that') {
        n.knowRk = Math.max(n.knowRk == null ? -1 : n.knowRk, m.rk); n.leak = true;
        if (host >= 0.45 && n.aff < 50) { n.covX = (n.covX || 0) + 25; n.susX = (n.susX || 0) + 10; L(s, `${n.name} nghe xong, mắt sáng lên một thoáng rồi cười nhạt: "Ra là vậy." Bạn thấy lạnh gáy.`, true, 'world'); }
        else { n.aff = clamp(n.aff + 8, -100, 100); n.trust = clamp((n.trust || 0) + 5, 0, 100); n.susX = -25; L(s, `${n.name} vui mừng ra mặt chúc mừng bạn, hứa sẽ giữ kín. Họ quý bạn hơn hẳn.`, true, 'world'); }
      } else {
        n.knowRk = Math.max(n.knowRk == null ? -1 : n.knowRk, m.rk); revealPower(s, 'bạn tự khoe'); n.aff = clamp(n.aff + (trSum(n, 'hu_vinh', 'mo_cuong') ? 6 : 0) - (trSum(n, 'ai_ky', 'hay_ghet') ? 6 : 0), -100, 100); L(s, `Bạn khoe thực lực. ${n.name} há hốc miệng, rồi nhìn bạn bằng con mắt khác.`, true, 'world');
      }
      if (susOf(s, n) >= 60 && host >= 0.45 && n.aff < 50) { huntS(s).vend[p.npc] = { n: 1, next: s.day + 2 }; }   // nghi ngờ đủ mức, tính cách xấu: họ ra tay
    } else if (p.kind === 'taunt') {
      if (opt === 'nuot') { daoAdd(m, -6); n.aff = clamp(n.aff - 1, -100, 100); L(s, `Bạn nuốt giận bỏ đi. Lời của ${n.name} còn văng vẳng bên tai.`, true, 'world'); }
      else if (opt === 'cai') { if (lrnd(s) < clamp(0.35 + (charmOf(m) - 40) / 120 + (daoOf(m) - 70) / 200, 0.1, 0.85)) { daoAdd(n, -7); daoAdd(m, 3); n.aff = clamp(n.aff - 3, -100, 100); L(s, `Bạn đáp trả một câu khiến ${n.name} cứng họng, đám đông bật cười.`, true, 'world'); } else { daoAdd(m, -8); L(s, `Bạn đáp trả vụng về, ${n.name} cười càng to. Bạn mất mặt.`, true, 'world'); } }
      else { const r = duel(s, unitOf(s, p.npc), false, p.npc); n.aff = clamp(n.aff + (r.win ? 3 : -2), -100, 100); L(s, r.win ? `Bạn thắng ${n.name}, rửa sạch nhục. Họ không dám hó hé nữa.` : `Bạn thua ${n.name}, mất mặt lẫn bị thương.`, true, 'world'); }
    } else if (p.kind === 'drink') {
      if (opt === 'di' && m.gold >= 10) { m.gold -= 10; n.aff = clamp(n.aff + 6, -100, 100); n.trust = clamp((n.trust || 0) + 6, 0, 100); remember(s, n, 'cùng bạn uống rượu'); L(s, `Bạn cùng ${n.name} uống rượu tâm tình.` + tellRumor(s, n, true), true, 'world'); }
      else { n.aff = clamp(n.aff - 1, -100, 100); L(s, `Bạn khất lần sau.`, true, 'world'); }
    } else if (p.kind === 'threat') {
      const pr = p.price;
      if (opt === 'tra' && m.gold >= pr) { m.gold -= pr; chestOf(n).gold += pr; n.fear = Math.max(0, (n.fear || 0) - 5); L(s, `Bạn nộp ${pr} bạc. ${n.name} cười khẩy bỏ đi, chắc sẽ còn quay lại.`, true, 'world'); }
      else if (opt === 'uy_hiep' && lrnd(s) < uyChance(s, n.rk)) { n.fear = clamp((n.fear || 0) + 20, 0, 100); m.notice = clamp((m.notice || 0) + 2, 0, 100); L(s, `${n.name} thấy khí thế của bạn, tái mặt rồi lùi bước.`, true, 'world'); }
      else { if (opt === 'uy_hiep') L(s, `${n.name} không tin khí thế của bạn, ra tay.`, true, 'world'); const r = duel(s, unitOf(s, p.npc), false, p.npc); if (r.win) { n.fear = clamp((n.fear || 0) + 25, 0, 100); n.aff = clamp(n.aff - 8, -100, 100); const g = Math.round(lootOf(s, n) * 0.3); m.gold += g; L(s, `Bạn đánh lui ${n.name} và lấy lại ${g} bạc tiền đền.`, true, 'world'); } else { const lost = Math.min(m.gold, pr); m.gold -= lost; L(s, `Bạn thua, bị ${n.name} đánh và lấy ${lost} bạc.`, true, 'world'); } }
    }
  }
  // ---- tặng quà, nhu cầu, rương đồ, trộm, xin, tấn công, tỉ thí, dò bí mật (các hành động tương tác)
  function whyNpc(s, id) {
    const n = s.npcs[id]; if (!n || !n.alive) return 'Người này đã mất'; const w = npcWhere(s, id); if (!w) return 'Không tìm được họ';
    if (w === 'trai' && !s.main.joined) return 'Họ ở sơn trại, ngoài tầm với của bạn'; return null;
  }
  const argId = a => String(a).split(':')[0];
  def('tt_phiem', 'nha', 'Nói chuyện phiếm', (s, a) => whyNpc(s, argId(a)), (s, a) => {
    const n = s.npcs[a]; impact(s, a, 0.5, 'Trò chuyện với ' + n.name); befriend(s, a); meetHook(s, a); n.trust = clamp((n.trust || 0) + 1.5, 0, 100); remember(s, n, 'trò chuyện cùng bạn');
    const tr = tellRumor(s, n); return 'Bạn dừng lại trò chuyện với ' + n.name + (s.pending ? ': ' + n.name + ' có chuyện muốn nói riêng với bạn.' : ' một lúc, hỏi han chuyện thường ngày.') + tr;
  }, { npcArg: true, args: [] });
  const giftParse = a => { const p = String(a).split(':'); return { id: p[0], k: p[1], n: +p[2] || 0 }; };
  def('tt_tang', 'nha', 'Tặng quà', (s, a) => { const g = giftParse(a), m = s.main, w = whyNpc(s, g.id); if (w) return w; if (g.k === 'bac') return m.gold < g.n ? 'Không đủ bạc' : null; return (invOf(m)[g.k] || 0) > 0 ? null : 'Bạn không có món này'; }, (s, a) => {
    const g = giftParse(a), n = s.npcs[g.id], m = s.main, ex = EX(g.id), ch = chestOf(n); let like, price;
    if (g.k === 'bac') { m.gold -= g.n; ch.gold += g.n; price = g.n; like = 0.6 * trSum(n, 'tham') + ((n.greed || 0.4) - 0.4); } else { addItem(invOf(m), g.k, -1); addItem(ch.items, g.k, 1); price = W.itemDefs[g.k].price; like = likeOf(n, g.k); }
    let d = (2 + Math.min(10, price / 6)) * (1 + 0.55 * like); const gd = n.giftIn && n.giftIn.d === s.day ? n.giftIn.c : 0; n.giftIn = { d: s.day, c: gd + 1 }; if (gd) d *= 0.3;
    const needHit = ex.need && !n.needDone && (ex.need.k === g.k || (ex.need.k === 'bac' && g.k === 'bac' && g.n >= (ex.need.n || 30) * 0.7));
    let t = `Bạn tặng ${n.name} ${g.k === 'bac' ? g.n + ' bạc' : itemName(g.k)}.`;
    if (like <= -0.8) { d = -2 - Math.abs(d) * 0.3; t += ` ${n.name} tỏ vẻ không ưa món này.`; }
    else if (trW(n, 'chinh_truc') >= 0.45 && price >= 25 && n.aff < 40 && !needHit) { d = -4; t += ` ${n.name} cho rằng bạn đang đút lót nên khó chịu.`; }
    else if (like >= 0.8) t += ` ${n.name} rất thích.`;
    if (needHit) { d += 14; n.needDone = s.day; n.trust = clamp((n.trust || 0) + 18, 0, 100); m.needKnown[g.id] = 1; if (ex.secret) { m.secrets[g.id] = 1; t += ' Đúng thứ họ đang cần, họ xúc động và tiết lộ một bí mật với bạn.'; } else t += ' Đúng thứ họ đang cần.'; }
    n.aff = clamp(n.aff + d, -100, 100); n.trust = clamp((n.trust || 0) + (d > 0 ? 3 : -2), 0, 100); remember(s, n, 'nhận quà ' + (g.k === 'bac' ? 'bạc' : itemName(g.k)) + ' từ bạn');
    if (g.k !== 'bac') m.pref[g.id + ':' + g.k] = like >= 0.8 ? 1 : like <= -0.8 ? -1 : 0; impact(s, g.id, 0.1, 'Tặng quà ' + n.name); famePlus(s, n, 1); return t;
  }, { npcArg: true, args: [] });
  def('tt_titthi', 'nha', 'Tỉ thí thân thiện', (s, a) => { const w = whyNpc(s, a); if (w) return w; const n = s.npcs[a]; if (n.aff < -20) return 'Họ đang ghét bạn, không chịu tỉ thí'; if (n.rk > s.main.rk + 1) return 'Chênh lệch cảnh giới quá lớn'; if (n.rk < s.main.rk - 2) return 'Họ quá yếu so với bạn'; return null; }, (s, a) => {
    const n = s.npcs[a], r = duel(s, unitOf(s, a), false, a, { spar: 1 }); n.att = clamp((n.att || 0) - 8, 0, 100); remember(s, n, r.win ? 'thua bạn khi tỉ thí' : 'thắng bạn khi tỉ thí');
    if (r.win) { n.aff = clamp(n.aff + (trW(n, 'mo_cuong') ? 9 : trSum(n, 'ai_ky', 'hieu_thang') >= 0.45 ? -2 : 5), -100, 100); n.fear = clamp((n.fear || 0) + 3, 0, 100); gainPw(s, need(s) / 40, false, 'vo'); return `Bạn thắng ${n.name} trong cuộc tỉ thí, học hỏi được ít nhiều.`; }
    n.aff = clamp(n.aff + 3, -100, 100); gainPw(s, need(s) / 50, false, 'vo'); return `Bạn thua ${n.name} nhưng được chỉ điểm vài chiêu, bị thương nhẹ.`;
  }, { npcArg: true, args: [] });
  def('tt_xin', 'nha', 'Xin đồ', (s, a) => { const w = whyNpc(s, a); if (w) return w; const n = s.npcs[a], c = chestOf(n); if ((n.askItemD || -99) > s.day - 3) return 'Vừa xin gần đây, đừng xin dồn dập'; if (n.giftIn && n.giftIn.d >= s.day - 1) return 'Vừa nhận quà của bạn, xin lại thì kỳ cục'; return c.gold < 5 && !sumItems(c.items) ? 'Họ cũng chẳng có gì để cho' : null; }, (s, a) => {
    const n = s.npcs[a], m = s.main, c = chestOf(n); n.askItemD = s.day;
    const p = clamp(0.15 + n.aff / 160 + (n.trust || 0) / 300 + 0.12 * trSum(n, 'hao_phong', 'nhan_tu') - 0.15 * trSum(n, 'tham') - 0.1 * trSum(n, 'da_nghi') + (m.origin === 'mo_coi' ? 0.1 : 0), 0.05, 0.9);
    if (lrnd(s) < p) { const ks = Object.keys(c.items); let t; if (ks.length && rnd(s) < 0.6) { const k = ks[0]; addItem(c.items, k, -1); addItem(invOf(m), k, 1); t = `${n.name} cho bạn ${itemName(k)}.`; } else { const g = Math.min(Math.floor(c.gold), 6 + Math.round(rnd(s) * 8)); if (g < 1) return `${n.name} xin lỗi, hôm nay họ không có gì để cho.`; c.gold -= g; m.gold += g; t = `${n.name} cho bạn ${g} bạc.`; } n.aff = clamp(n.aff - (trSum(n, 'nhan_tu', 'hao_phong') ? 0 : 1), -100, 100); remember(s, n, 'bạn xin đồ và họ cho'); return t; }
    n.aff = clamp(n.aff - (trSum(n, 'khinh_nguoi', 'tham') ? 6 : 3), -100, 100); remember(s, n, 'bạn xin đồ nhưng bị từ chối'); return `${n.name} từ chối, có vẻ không vui vì bị xin.`;
  }, { npcArg: true, args: [] });
  def('tt_trom', 'nha', 'Trộm cắp', (s, a) => { const w = whyNpc(s, a); if (w) return w; const n = s.npcs[a]; if ((n.stolenD || -99) > s.day - 2) return 'Vừa ra tay với họ, chờ ít hôm'; return null; }, (s, a) => {
    const n = s.npcs[a], m = s.main, c = chestOf(n); n.stolenD = s.day; m.chestSeen[a] = s.day;
    const sk = clamp(0.3 + 0.06 * (m.rk - n.rk) + 0.15 * (luckOf(s) - 50) / 50 + (m.origin === 'mo_coi' ? 0.12 : 0) + 0.0015 * (charmOf(m) - 40) - 0.15 * trSum(n, 'tinh_mat', 'da_nghi') - ((n.att || 0) >= 30 ? 0.1 : 0), 0.1, 0.85);
    if (lrnd(s) < sk) {
      const g = Math.min(Math.floor(c.gold), 8 + Math.round(c.gold * 0.25)); c.gold -= g; m.gold += g; const ks = Object.keys(c.items); let it = ''; if (ks.length && rnd(s) < 0.5) { const k = ks[Math.floor(rnd(s) * ks.length)]; addItem(c.items, k, -1); addItem(invOf(m), k, 1); it = ` và ${itemName(k)}`; }
      n.trust = clamp((n.trust || 0) - 3, 0, 100); if (rnd(s) < 0.35) { n.aff = clamp(n.aff - 10, -100, 100); remember(s, n, 'phát hiện mất đồ, nghi bạn'); n.suspect = s.day; } return `Bạn lén lấy ${g} bạc${it} của ${n.name} mà không bị phát hiện. Bạn cũng thoáng thấy trong rương nhà họ còn ${Math.floor(c.gold)} bạc.`;
    }
    if (n.fac === 'nha') { n.aff = clamp(n.aff - 22, -100, 100); n.trust = 0; m.rep = clamp((m.rep || 0) - 6, -100, 100); addWatch(s, 10); famePlus(s, n, -5); const f = Math.min(m.gold, 40); m.gold -= f; duel(s, unitOf(s, a), false, a); return `Bạn bị ${n.name} bắt quả tang, bị đánh và phạt ${f} bạc.`; }
    return mainTheftCaught(s, n, a);
  }, { npcArg: true, args: [] });
  def('tt_bimat', 'nha', 'Dò bí mật và nhu cầu', (s, a) => { const w = whyNpc(s, a); if (w) return w; const n = s.npcs[a]; if (n.aff < 20 && !(s.main.inv || {})[a]) return 'Cần thân hơn (hảo cảm ≥ 20) hoặc đã điều tra họ'; if ((n.probeD || -99) > s.day - 3) return 'Vừa dò hỏi gần đây'; return n.aff >= 50 || s.main.gold >= 20 ? null : 'Thiếu 20 bạc tiền lót'; }, (s, a) => {
    const n = s.npcs[a], m = s.main, ex = EX(a); n.probeD = s.day; if (n.aff < 50) m.gold -= 20;
    const p = clamp(0.2 + n.aff / 150 + (n.trust || 0) / 200 + 0.1 * trSum(n, 'hao_phong', 'co_hoi') - 0.2 * trSum(n, 'da_nghi', 'tinh_mat'), 0.1, 0.9);
    if (lrnd(s) < p) {
      let t = `Bạn dò hỏi về ${n.name} và biết thêm: `, got = [];
      if (ex.need) { m.needKnown[a] = 1; got.push(`họ đang cần: ${ex.need.t}`); }
      for (const k of [...(ex.likes || []), ...(ex.dislikes || [])]) if (W.itemDefs[k]) m.pref[a + ':' + k] = (ex.likes || []).includes(k) ? 1 : -1;
      if (n.aff >= 45 && (n.trust || 0) >= 30 && ex.secret) { m.secrets[a] = 1; got.push(`bí mật: ${ex.secret}`); }
      return t + (got.join('; ') || 'những món họ thích và ghét') + '.';
    }
    n.aff = clamp(n.aff - 3, -100, 100); return `${n.name} cảnh giác trước câu hỏi của bạn và không nói gì.`;
  }, { npcArg: true, args: [] });
  def('tt_che', 'nha', 'Chế giễu, nhục mạ', (s, a) => { const w = whyNpc(s, a); if (w) return w; const n = s.npcs[a]; return (n.mockD || -99) > s.day - 2 ? 'Vừa chế giễu họ gần đây' : null; }, (s, a) => {
    const n = s.npcs[a], m = s.main; n.mockD = s.day; const mul = 1 + 0.5 * trSum(n, 'hu_vinh', 'ai_ky', 'hieu_thang') - 0.4 * trSum(n, 'trung_dung', 'nhan_tu'); daoAdd(n, -8 * mul); n.aff = clamp(n.aff - 12 * (1 + 0.3 * trSum(n, 'hay_ghet', 'ai_ky')), -100, 100); n.trust = Math.max(0, (n.trust || 0) - 10); remember(s, n, 'bạn chế giễu, nhục mạ họ'); if ((n.just || 0) > 0.3) m.rep = clamp((m.rep || 0) - 3, -100, 100);
    let t = `Bạn buông lời chế giễu ${n.name}. Họ tái mặt${daoOf(n) < 35 ? ', ngã lòng thấy rõ' : ''}.`;
    if (daoOf(n) >= 35 && n.rk >= m.rk && trSum(n, 'hieu_thang', 'nong_nay', 'hay_ghet') >= 0.45 && lrnd(s) < 0.45) { const r = duel(s, unitOf(s, a), false, a); t += r.win ? ' Họ nổi giận lao vào đánh, bạn đánh trả và thắng.' : ' Họ nổi giận lao vào đánh, bạn bị đánh một trận.'; }
    return t;
  }, { npcArg: true, args: [] });
  def('tt_tancong', 'nha', 'Tấn công (sinh tử)', (s, a) => { const w = whyNpc(s, a); if (w) return w; const n = s.npcs[a]; if (a === 'boss' || a === 'huyen_lenh') return 'Không thể ra tay với người này lúc này'; if (n.rk > s.main.rk + 2) return 'Chênh lệch quá lớn, ra tay là tự sát'; return null; }, (s, a) => {
    const n = s.npcs[a], m = s.main; remember(s, n, 'bạn ra tay tấn công'); n.aff = clamp(n.aff - 30, -100, 100); n.trust = 0; n.fear = clamp((n.fear || 0) + 20, 0, 100); addWatch(s, 12); famePlus(s, n, -8); if ((n.just || 0) > 0) m.rep = clamp((m.rep || 0) - 10, -100, 100);
    const loc = npcWhere(s, a), defs = [a].concat(assistants(s, a, loc, { key: 'def', shout: true })), allies = assistants(s, 'main', m.loc, { exclude: defs, key: 'atk' });
    if (allies.length) { s.pending = { id: 'party', npc: a, defs, allies, text: `Bạn sắp ra tay với ${n.name}${defs.length > 1 ? ', bên đó còn có ' + namesOf(s, defs.slice(1)) + ' sẵn sàng giúp hắn' : ''}. Ở đây có người thân thiết với bạn: ${namesOf(s, allies)}. Họ sẽ tự quyết định có nhập cuộc hay không nếu bạn nhờ.`, options: [{ id: 'cung_nhau', label: 'Nhờ họ cùng ra tay (họ có thể bị thương, và mang ơn hoặc mang hận)' }, { id: 'mot_minh', label: 'Một mình, không dính dáng ai' }] }; return ''; }
    return partyFight(s, a, defs, []);
  }, { npcArg: true, args: [] });
  // chuyện phiếm ở quán rượu kèm tin đồn giữa NPC
  for (const id of ['nghe_ngong']) { const o = A[id].run; A[id].run = (s, a) => { const t = o(s, a), S0 = socS(s), c = S0.hist.filter(x => !x.known && s.day - x.d <= 14).slice(-2); if (!c.length) return t; for (const x of c) x.known = true; return t + ' Ngoài ra còn nghe được: ' + c.map(x => x.t).join(' ') ; }; }
  // ---- mức độ người chơi hiểu về một NPC: tính cách, phe phái, công pháp không công khai, chỉ mở dần khi đủ thân
  function knowLv(s, id) {
    const m = s.main, n = s.npcs[id]; if (!n || !m) return 0; const kin = m.rel && m.rel[id]; let lv = 0;
    if (n.aff >= 15 || (n.met || 0) >= 2 || kin || (m.seen || {})[id]) lv = 1;
    if (n.aff >= 35 || (n.trust || 0) >= 25 || (m.inv || {})[id] || ['haohuu', 'ketnghia', 'thaytro', 'daolu', 'huyet', 'vochong'].includes(kin)) lv = 2;
    if ((n.aff >= 60 && (n.trust || 0) >= 40) || ['ketnghia', 'thaytro', 'daolu', 'vochong', 'huyet'].includes(kin)) lv = 3;
    return lv;
  }
  // ---- NPC buôn bán: mua và bán vật phẩm với người chơi
  const shopBuy = (s, n, k) => Math.max(1, Math.round(W.itemDefs[k].price * 1.15 * tagFxMul(s.main, 'buyMul') * (1 - Math.min(0.15, n.aff / 700))));
  const shopSell = (s, n, k) => Math.max(1, Math.round(W.itemDefs[k].price * 0.5 * tagFxMul(s.main, 'sellMul') * (1 + Math.min(0.15, n.aff / 700))));
  def('tt_mua', 'nha', 'Mua bán', (s, a) => {
    const [id, k, mode] = String(a).split(':'), w = whyNpc(s, id); if (w) return w; const n = s.npcs[id], m = s.main; if (!n.shop) return 'Họ không buôn bán';
    if (mode === 'buy') { if (!n.shop.sell[k]) return 'Họ không bán món này'; if (!((n.stock || {})[k] > 0)) return 'Hôm nay đã hết hàng'; return m.gold >= shopBuy(s, n, k) ? null : 'Không đủ bạc'; }
    if (mode === 'sell') { if (!n.shop.buy) return 'Họ không thu mua'; return (invOf(m)[k] || 0) > 0 ? null : 'Bạn không có món này'; } return 'Không hợp lệ';
  }, (s, a) => {
    const [id, k, mode] = String(a).split(':'), n = s.npcs[id], m = s.main;
    if (mode === 'buy') { const p = shopBuy(s, n, k); m.gold -= p; addItem(invOf(m), k, 1); n.stock[k]--; chestOf(n).gold += p; return `Bạn mua ${itemName(k)} của ${n.name} với giá ${p} bạc.`; }
    const p = shopSell(s, n, k); m.gold += p; addItem(invOf(m), k, -1); return `Bạn bán ${itemName(k)} cho ${n.name} được ${p} bạc.`;
  }, { npcArg: true, args: [] });
  // ---- kho giấu bí mật: NPC chôn của vào ban đêm ở điểm ngoài bản đồ. Ở thực tại người chơi không thấy; mô phỏng cho biết thì mới mở khóa hành động tìm kho
  const STASH_WHO = { tlh: 'một tên đàn em của Thanh Long Hội', trieu: 'một gia nhân họ Triệu', cho: 'một kẻ buôn bán ở chợ', cai: 'một gã ăn mày lặng lẽ', nha: 'một tên lính nha môn tham lam' };
  const stashWho = n => STASH_WHO[n.fac] || 'một kẻ lén lút';
  function stashTick(s) {
    const S0 = socS(s), d = s.day; S0.stashes = (S0.stashes || []).filter(x => !x.taken || d - x.day < 12);
    for (const st of S0.stashes) if (!st.taken && d >= st.retrieve) { const o = s.npcs[st.owner]; if (o && o.alive) { const c = chestOf(o); c.gold += st.gold; for (const k in st.items) addItem(c.items, k, st.items[k]); } st.taken = 'owner';
      if (s.sim && st.who) { L(s, `${st.who} quay lại đào bọc bạc đã chôn từ đêm ngày ${st.day} ở ${W.stashSpots[st.spot].name}.`, true, 'world'); noteSeen(s, 'stash_' + st.id, `${st.spot}|${st.day}|${st.who}|${st.retrieve}`, 0.95); } }
    if (S0.stashes.filter(x => !x.taken).length >= 2) return;
    for (const id of Object.keys(s.npcs).sort()) {
      const n = s.npcs[id]; if (!n.alive || n.svc || n.fac === 'trai' || !W.routes[id] || n.jail > d) continue;
      if (!(trSum(n, 'tham', 'co_hoi', 'ta_ac') >= 0.45 || n.fac === 'tlh')) continue; const c = chestOf(n); if (c.gold < 40) continue;
      if (S0.stashes.some(x => x.owner === id && d - x.day < 8) || hr(s, 'stash', d, id) >= 0.02) continue;
      const spots = Object.keys(W.stashSpots), spot = spots[Math.floor(hr(s, 'sspot', d, id) * spots.length)], gold = Math.round(c.gold * 0.45); c.gold -= gold;
      const st = { id: d + '_' + id, owner: id, who: stashWho(n), simSeen: !!s.sim, spot, loc: W.stashSpots[spot].loc, gold, items: {}, day: d, retrieve: d + 2 + Math.floor(hr(s, 'sret', d, id) * 3) };
      const ks = Object.keys(c.items); if (ks.length && hr(s, 'sit', d, id) < 0.5) { addItem(c.items, ks[0], -1); st.items[ks[0]] = 1; }
      if (hr(s, 'sskill', d, id) < 0.3) { const acc = (W.access[n.fac] || []).filter(k => W.skills[k]); const k = acc[Math.floor(hr(s, 'sk', d, id) * acc.length)]; if (k) st.skill = k; }
      S0.stashes.push(st);
      break;   // tối đa một kho mỗi đêm
    }
  }
  const stashHere = s => { const m = s.main, out = []; for (const k in m.known) { if (!k.startsWith('stash_') || m.known[k].st !== 'now') continue; const [spot, day, who, ret] = String(m.known[k].val).split('|'), sp = W.stashSpots[spot]; if (sp && sp.loc === m.loc) out.push({ id: k.slice(6), spot: sp.name, who, day: +day, ret: +ret }); } return out; };
  def('tim_kho', 'mieu', 'Đào tìm kho giấu bí mật', (s, a) => {
    const m = s.main, e = m.known['stash_' + a]; if (!e || e.st !== 'now') return 'Bạn không biết chỗ nào có kho giấu';
    const st = (socS(s).stashes || []).find(x => x.id === a); if (!st) return 'Chưa có gì được chôn ở đó, hãy quay lại sau';
    if (st.taken) return 'Kho này đã bị lấy mất'; return null;
  }, (s, a) => {
    const m = s.main, st = socS(s).stashes.find(x => x.id === a), o = s.npcs[st.owner]; st.taken = 'player'; m.gold += st.gold; let t = `Bạn đào được bọc đồ giấu kín trước khi chủ nhân kịp quay lại: ${st.gold} bạc`;
    for (const k in st.items) { addItem(invOf(m), k, st.items[k]); t += `, ${itemName(k)}`; }
    if (st.skill) { const ok = addProg(s, st.skill, 0.6); t += `, kèm trang bí tịch 【${W.skills[st.skill].name}】${ok ? ' (bạn lĩnh hội trọn)' : ' (bạn học được một phần)'}`; }
    t += '.'; const kn = m.known['stash_' + a]; if (kn) { kn.st = 'gone'; kn.od = s.day; kn.why = 'bạn đã lấy'; }
    if (o && o.alive && rnd(s) < 0.45) { o.aff = clamp(o.aff - 15, -100, 100); o.suspect = s.day; famePlus(s, o, -3); remember(s, o, 'mất của chôn, nghi bạn lấy'); t += ' Linh cảm cho bạn biết chủ của nó sẽ không bỏ qua.'; }
    return t;
  }, { stashArg: true, args: [] });
  // ===================== THÀNH PHÒNG, PHÂN HÓA VIỆC LÀM, CÁI GIÁ MÔ PHỎNG (Vòng 40) =====================
  // Mỗi việc làm hằng ngày đóng góp cho một trong bốn mặt thành phòng; ngày công thành, thành phòng + đồng minh + sức mạnh của bạn quyết định thành giữ hay mất.
  const DEF_N = { khi: 'Binh khí', luong: 'Quân lương', duoc: 'Y dược', dan: 'Dân binh' };
  const defOf = s => s.city.def || (s.city.def = { khi: 0, luong: 0, duoc: 0, dan: 0 });
  const defAdd = (s, k, v) => { const d = defOf(s); d[k] = clamp(d[k] + v, 0, 100); };
  const PREP = [   // [việc, mặt thành phòng, điểm cho mỗi lần làm, chỉ tính khi việc thành công (bạc / đan tăng)]
    ['tho_ren', 'khi', 5, 'gold'], ['dao_mo', 'khi', 3, 'ore'], ['san_thu', 'luong', 6, 'gold'], ['ho_tong', 'luong', 5, 'gold'], ['buon_hang', 'luong', 3, 'gold'], ['lam_thue', 'luong', 1.5, 'gold'],
    ['phu_y', 'duoc', 6, 'pot'], ['day_vo', 'dan', 5, 'gold'], ['tuan_tra', 'dan', 4, 'gold'], ['hoc_vo', 'dan', 2, 'always'], ['ti_thi', 'dan', 1.5, 'gold']
  ];
  for (const [id, k, v, cond] of PREP) {
    const o = A[id].run;
    { const h0 = A[id].hint; A[id].hint = s => (h0 ? h0(s) + ' · ' : '') + 'Góp thành phòng: ' + DEF_N[k].toLowerCase() + '.'; }
    A[id].run = (s, a) => {
      const m = s.main, g0 = m.gold, o0 = m.ore, p0 = potCount(m), t = o(s, a);
      const okc = cond === 'always' || (cond === 'gold' && m.gold > g0) || (cond === 'ore' && m.ore > o0) || (cond === 'pot' && potCount(m) > p0);
      if (!okc) return t; const add = v * (s.curEf || 1); defAdd(s, k, add);
      return t + ` (Thành phòng: ${DEF_N[k]} +${add.toFixed(1)})`;
    };
  }
  def('quyen_gop', 'nha_mon', 'Quyên góp cho thành phòng', (s, a) => { const c = quyenCost(s); return s.main.gold < c ? `Thiếu ${c} bạc` : defOf(s)[a] >= 100 ? 'Mặt này đã đầy' : null; }, (s, a) => {
    const c = quyenCost(s); s.main.gold -= c; defAdd(s, a, 5); impact(s, 'bo_dau', 0.2, 'Quyên góp thành phòng'); famePlus(s, { fac: 'nha' }, 1); return `Bạn quyên ${c} bạc cho ${DEF_N[a].toLowerCase()} của thành (+5).`;
  }, { args: ['khi', 'luong', 'duoc', 'dan'], argLabel: a => DEF_N[a] });
  const quyenCost = s => Math.round(22 * W.pace.gold * (1 + 0.2 * s.main.rk));
  // đồng minh sát cánh khi công thành: người thân thiết với bạn (hảo cảm cao) đứng về phía thành
  const ALLY_IDS = ['vo_quan_chu', 'ho_tam', 'de_tu', 'tieu_dau', 'cai_cai', 'tho_ren', 'y_su'], ALLY_BASE = { vo_quan_chu: 0.25, ho_tam: 0.25 };
  function allyList(s) {
    const out = [];
    for (const id of ALLY_IDS) { const n = s.npcs[id]; if (!n || !n.alive || n.jail > s.day) continue; const base = ALLY_BASE[id] || 0, w = n.aff >= 30 ? clamp((n.aff - 20) / 50, 0.2, 1) : base; if (w > 0) out.push({ id, w, p: sc(n.rk) * n.morale * condF(n.cond) * w * (0.6 + 0.4 * daoOf(n) / 100) * (W.assault.allyW || 1) }); }
    return out;
  }
  function prepMul(s) { const d = defOf(s); return 1 + (W.assault.prepW || 0.9) * (d.khi + d.luong + d.duoc + d.dan) / 400; }
  // cái giá của mô phỏng: liên tiếp trong vài ngày càng đắt; và làm hao tổn Khí vận thật và tâm lực
  const simRecent = s => ((s.main.simDays || []).filter(d => s.day - d < 4)).length;
  // ===================== TRUY ĐUỔI DỒN DẬP (Vòng 43) =====================
  // Tu vi tăng quá nhanh làm người xung quanh chú ý (công pháp thì ít hơn), chú ý + của cải + tiếng tăm = "độ nóng". Độ nóng cao thì có kẻ phái người tới hại bạn; né được một đợt thì kẻ đó đổi cách, đổi người, mạnh hơn, đợt sau dồn dập hơn cho tới khi bạn dẹp được hắn, hòa giải, nhờ nha môn bắt hắn, hoặc hắn ngã lòng.
  const SURGE_THR = 0.07;   // tu vi tăng mỗi ngày quá bấy nhiêu phần ngưỡng cảnh giới thì gây chú ý
  const huntS = s => s.hunt || (s.hunt = { waves: [], n: 0, last: -9, vend: {} });
  const HUNT_T = ['ta_ac', 'am_hiem', 'hay_ghet', 'tham', 'hieu_thang', 'nong_nay', 'khinh_nguoi', 'ai_ky'];
  function heatOf(s) {
    const m = s.main, top = [];
    for (const id in s.npcs) { const n = s.npcs[id]; if (!n.alive || n.svc || n.jail > s.day || n.aff > 25) continue; top.push((n.att || 0) * (0.5 + 0.5 * clamp((20 - n.aff) / 60, 0, 1.5))); }
    top.sort((a, b) => b - a); const att = (top[0] || 0) * 0.5 + (top[1] || 0) * 0.3 + (top[2] || 0) * 0.2;
    const surge = 40 * Math.max(0, (m.surge || 0) / SURGE_THR - 1), rich = clamp((m.gold - 150) / 35, 0, 18), prot = (s.npcs.bo_dau && s.npcs.bo_dau.alive && s.npcs.bo_dau.aff >= 30) ? 8 : 0;
    return clamp(att + 0.6 * surge + rich + 0.2 * (m.notice || 0) + 0.2 * (m.watch || 0) + 0.15 * (m.covet || 0) + Math.min(14, s.day * 0.5) - prot, 0, 100);
  }
  function pickSponsor(s) {
    const m = s.main, c = [];
    for (const id in s.npcs) {
      const n = s.npcs[id]; if (!n.alive || n.svc || n.jail > s.day || daoOf(n) < 35 || !W.routes[id]) continue;
      if (n.fac === 'trai' && !(s.bandit.grudge >= 2 || m.kills >= 2)) continue;
      const host = trSum(n, ...HUNT_T), sus = susOf(s, n), cov = covOf(s, n), pr = clamp(Math.pow(powerRatio(s, id), 0.7), 0.4, 1.8);   // kẻ mạnh hơn bạn thì dám ra tay hơn
      if (host < 0.3 && cov < 25 && (n.att || 0) < 40) continue;
      const drive = (n.att || 0) * 0.03 + sus * 0.015 + cov * 0.03 + Math.max(0, -n.aff) / 40 + host * 0.5 + (n.fac === 'trai' ? 0.3 : 0), restraint = Math.max(0, n.aff) / 45 + (n.trust || 0) / 200;   // hảo cảm và tin tưởng phải át chế được ác ý, nếu không thì họ vẫn ra tay
      if (drive - restraint < 0.15) continue; c.push([id, (drive - restraint) * pr]);
    }
    if (!c.length) return null; let r = hr(s, 'sp', s.day) * c.reduce((a, x) => a + x[1], 0);
    for (const x of c) { if (r < x[1]) return x[0]; r -= x[1]; } return c[0][0];
  }
  const HUNT_TELL = { sat_thu: 'Có kẻ lạ mặt dò hỏi chỗ ngủ của bạn khắp xóm.', chan_duong: 'Có người nói thấy ai đó đang thề sẽ cho bạn biết tay.', cuop: 'Mấy gã lạ mặt cứ lảng vảng nhìn túi bạc của bạn.', vu_oan: 'Có tin nha môn nhận được một lá thư nặc danh nhắc tới tên bạn.', doc: 'Lạ thay, có người lặng lẽ dò hỏi thức ăn nước uống hằng ngày của bạn.', do_xet: 'Có người hỏi han những ai hay lui tới chỗ bạn ở, và bạn thường cất gì trong nhà.', bao_ke: 'Nghe nói có kẻ đang đi gom tiền "bảo kê" của những người mới nổi trong khu.', uy_hiep: 'Có người nói thấy ai đó nhìn bạn đầy khó chịu, tuyên bố sẽ "dằn mặt" kẻ mới nổi.' };
  function huntPlan(s, id, chain) {
    const m = s.main, H = huntS(s), n = s.npcs[id], d = s.day, vn = (H.vend[id] || { n: 0 }).n, heat = m.heat || heatOf(s);
    let type = trSum(n, 'ta_ac', 'am_hiem') >= 0.45 ? (vn % 2 === 0 ? 'sat_thu' : hr(s, 'ty', d, id) < 0.5 ? 'doc' : 'vu_oan') : trSum(n, 'tham') >= 0.45 ? 'cuop' : trSum(n, 'hieu_thang', 'nong_nay', 'khinh_nguoi', 'ai_ky') >= 0.45 ? 'chan_duong' : 'vu_oan';
    if (vn >= 2 && type === 'cuop') type = 'sat_thu';
    if (vn >= 2 && type === 'chan_duong') type = 'sat_thu';
    if (vn === 0) { const cov = covOf(s, n), pr = powerRatio(s, id);   // thèm muốn → rò xét bảo vật; mạnh hơn → đòi bảo kê hoặc uy hiếp
      if (cov >= 25 && !(n.probeD2 > d - 8) && trSum(n, 'tham', 'co_hoi', 'tinh_mat', 'am_hiem') >= 0.45 && hr(s, 'tdx', d, id) < 0.5) type = 'do_xet';
      else if (trSum(n, 'hay_ghet', 'ta_ac', 'tham', 'khinh_nguoi') >= 0.45 && pr >= 0.6 && !(m.protect && m.protect.until >= d) && hr(s, 'tbk', d, id) < 0.4) type = 'bao_ke';
      else if (trSum(n, 'hieu_thang', 'khinh_nguoi', 'nong_nay') >= 0.45 && pr >= 0.7 && hr(s, 'tuh', d, id) < 0.4) type = 'uy_hiep'; }
    const rk = clamp(Math.max(m.rk, powerRk(s) - 1) + (vn >= 1 ? 1 : 0) + (heat > 45 ? 1 : 0) + (heat > 75 ? 1 : 0) + (n.fac === 'trai' ? 1 : 0) - (n.rk < m.rk - 1 ? 1 : 0), 1, 7);
    const w = { id: 'h' + (++H.n), sp: id, type, tier: vn, rk, pad: (1.1 + 0.18 * vn) * (W.origins[m.origin].huntPad || 1), due: d + 1, state: 'tell' }; H.waves.push(w); H.last = d;
    const tell = HUNT_TELL[type] + (chain ? ' Chuyện này chưa xong.' : ''); L(s, tell, true, 'world'); noteSeen(s, 'hunt_' + w.id, w.due, 0.9);
  }
  function huntOptions(s, w) {
    const m = s.main, o = [], H = huntS(s), n = s.npcs[w.sp], pay = Math.round(40 * (1 + w.tier) * W.pace.gold);
    if (w.type === 'do_xet') o.push({ id: 'cho_xem', label: 'Cho xem sơ qua cho họ yên tâm (họ biết bạn có gì)' }, { id: 'tu_choi', label: 'Từ chối thẳng thừng (họ càng nghi)' }, { id: 'lua', label: 'Nói khéo, giấu đồ thật (dựa vào mị lực và đạo tâm)' }, { id: 'duoi', label: 'Đuổi họ ra khỏi cửa (không đến mức sinh tử)' });
    else if (w.type === 'bao_ke') o.push({ id: 'nop_phi', label: `Nộp phí bảo kê ${Math.round(30 * W.pace.gold * (1 + 0.2 * m.rk))} bạc, được yên bảy ngày` }, { id: 'tu_choi', label: 'Từ chối, ra tay nếu họ làm khó (không đến mức sinh tử)' }, { id: 'thuong_luong', label: 'Thương lượng giảm giá (dựa vào mị lực)' });
    else if (w.type === 'uy_hiep') o.push({ id: 'nhun', label: 'Nhún nhường, biếu chút bạc (đạo tâm giảm)' }, { id: 'cung_lai', label: 'Dùng khí thế dọa ngược lại' }, { id: 'danh', label: 'Nhận lời thách, ra tay (không đến mức sinh tử)' });
    else if (w.type === 'sat_thu') o.push({ id: 'danh', label: 'Đối đầu, liều một phen (có thể mất mạng)' }, { id: 'uy_hiep', label: 'Dùng khí thế dọa lui' });
    else if (w.type === 'chan_duong') o.push({ id: 'danh', label: `Nhận đòn thách đấu của ${n.name} (không đến mức sinh tử)` });
    else if (w.type === 'cuop') o.push({ id: 'danh', label: 'Ra tay bảo vệ túi bạc' }, { id: 'uy_hiep', label: 'Dùng khí thế dọa lui' });
    else if (w.type === 'vu_oan') o.push({ id: 'bien_ho', label: 'Biện hộ trước nha môn (dựa vào mị lực và đạo tâm)' }, { id: 'nop_phat', label: `Nộp phạt ${pay} bạc cho xong chuyện` });
    else if (w.type === 'doc') o.push({ id: 'giai_doc', label: 'Nhờ y quán nghiệm thức ăn và giải độc (25 bạc)' }, { id: 'chiu', label: 'Cứ ăn uống như thường, tự dựa vào thể chất' });
    if (m.known['hunt_' + w.id] && m.gold >= Math.round(20 * (1 + w.tier))) o.unshift({ id: 'tranh', label: `Đã biết trước, trả ${Math.round(20 * (1 + w.tier))} bạc nhờ người che giấu hành tung (chưa chắc thoát)` });
    if (w.type !== 'vu_oan' && w.type !== 'doc' && !['do_xet', 'bao_ke', 'uy_hiep'].includes(w.type)) o.push({ id: 'chay', label: 'Bỏ chạy' });
    if (pay && w.type !== 'vu_oan' && !['do_xet', 'bao_ke', 'uy_hiep'].includes(w.type)) o.push({ id: 'hoa_giai', label: `Hòa giải, dâng ${pay} bạc (chưa chắc ăn thua)` });
    if (s.npcs.bo_dau && s.npcs.bo_dau.alive && s.npcs.bo_dau.aff >= 20) o.push({ id: 'bao_quan', label: 'Báo bổ đầu để nha môn bắt kẻ đứng sau' });
    return o;
  }
  const HUNT_TXT = { sat_thu: 'Nửa đêm, một kẻ bịt mặt, tay cầm đoản kiếm, đột nhập chỗ bạn ngủ: có người đã thuê hắn lấy mạng bạn.', chan_duong: null, cuop: 'Mấy gã côn đồ lạ mặt chặn bạn lại, đòi lấy túi bạc: có kẻ đã sai chúng tới.', vu_oan: 'Quan binh gõ cửa: có người tố cáo bạn tội danh nặng, gọi bạn lên nha môn trình diện.', doc: 'Bạn thấy bụng dạ cồn cào bất thường: dường như đồ ăn thức uống của bạn đã bị ai đó bỏ độc.', do_xet: 'NAME ghé thăm bạn, mắt liếc quanh chỗ ở, vừa cười vừa hỏi dò: "Dạo này làm ăn thế nào mà khấm khá vậy? Có gì quý cho tôi mở mang không?" Rõ ràng họ muốn dò xem bạn giữ bảo vật gì.', bao_ke: 'NAME chặn bạn giữa phố, nhếch mép: "Mới nổi mà không biết quy củ à? Khu này do tao trông, mỗi tuần nộp phí bảo kê."', uy_hiep: 'NAME bước tới sát mặt bạn, giọng đầy đe dọa: "Dạo này thấy mày vênh váo quá. Tao cho mày biết ai mới là người đáng nể ở đây."' };
  function huntFire(s, w) {
    const n = s.npcs[w.sp]; w.state = 'fire';
    if (!n.alive || n.jail > s.day) { w.state = 'done'; delete huntS(s).vend[w.sp]; return; }
    const txt = w.type === 'chan_duong' ? `${n.name} (${W.realms[n.rk].name}) chặn bạn giữa đường: "Bấy lâu tao nhịn mày đủ rồi. Hôm nay phân cao thấp!"` : HUNT_TXT[w.type] + (w.type === 'sat_thu' || w.type === 'cuop' ? foeBrief(s, { rk: w.rk, skills: w.rk >= 3 ? ['liet_hoa'] : [], weapon: Math.min(3, 1 + (w.rk >= 3 ? 1 : 0)) }, 'kẻ này') : '');
    s.pending = { id: 'hunt', wave: w.id, npc: w.sp, text: (w.tier ? `[Đợt ${w.tier + 1}] ` : '') + txt.replace('NAME', n.name), options: huntOptions(s, w) };
  }
  function huntTick(s) {
    const m = s.main; if (!m || s.ended || s.epi || (s.flags && s.flags.assaultDone)) return;
    const H = huntS(s), d = s.day, need0 = W.realms[m.rk].need;
    { const g = m.pwPrev == null ? 0 : Math.max(0, (m.pwTotal - m.pwPrev) / need0); m.pwPrev = m.pwTotal; m.surge = 0.55 * (m.surge || 0) + 0.45 * g; if (g > SURGE_THR) attend(s, 90 * (g - SURGE_THR), true); }   // tu vi nhích quá nhanh thì ai cũng thấy
    if (s.pending) return;
    const due = H.waves.find(w => w.state === 'tell' && d >= w.due); if (due) return huntFire(s, due);
    H.waves = H.waves.filter(w => w.state !== 'done' || d - w.due < 10);
    if (H.waves.some(w => w.state === 'tell' || w.state === 'fire') || d - H.last < 2 || d < 3) return;
    const heat = m.heat = heatOf(s); let sp = null, chain = false;
    for (const id in H.vend) { const v = H.vend[id], n = s.npcs[id]; if (v.n >= 1 && v.n < 4 && d >= v.next && n && n.alive && !(n.jail > d) && daoOf(n) >= 30 && n.aff < 15) { sp = id; chain = true; break; } }
    if (!sp) { if (hr(s, 'hunt', d) >= clamp((heat - 8) / 80 * (W.origins[m.origin].huntMul || 1), 0, 0.7)) return; sp = pickSponsor(s); }
    if (sp) huntPlan(s, sp, chain);
  }
  function huntChoose(s, p) {
    const m = s.main, o = p.options.map(x => x.id), w = huntS(s).waves.find(x => x.id === p.wave), n = s.npcs[p.npc];
    if (o.includes('tranh') && w.tier < 2) return 'tranh';
    if (w.type === 'do_xet') return trSum(n, 'tinh_mat', 'da_nghi') >= 0.45 || m.gold > 300 ? 'cho_xem' : 'lua';
    if (w.type === 'bao_ke') return m.gold >= 100 ? 'nop_phi' : 'thuong_luong';
    if (w.type === 'uy_hiep') return winProb(s, unitOf(s, p.npc)) >= 0.6 ? 'danh' : (uyChance(s, n.rk) >= 0.5 ? 'cung_lai' : 'nhun');
    if (w.type === 'vu_oan') return o.includes('bao_quan') ? 'bao_quan' : (m.gold >= 60 ? 'nop_phat' : 'bien_ho');
    if (w.type === 'doc') return m.gold >= 25 ? 'giai_doc' : 'chiu';
    const foe = w.type === 'chan_duong' ? unitOf(s, p.npc) : { rk: w.rk, skills: w.rk >= 3 ? ['liet_hoa'] : [], weapon: Math.min(3, 1 + (w.rk >= 3 ? 1 : 0)), pad: w.pad };
    if (winProb(s, foe) >= 0.6) return 'danh';
    if (o.includes('bao_quan')) return 'bao_quan';
    if (o.includes('hoa_giai') && m.gold >= Math.round(40 * (1 + w.tier) * W.pace.gold) * 2) return 'hoa_giai';
    if (w.type === 'chan_duong') return 'danh';
    return o.includes('uy_hiep') && uyChance(s, w.rk) >= 0.5 ? 'uy_hiep' : (winProb(s, foe) >= 0.35 ? 'danh' : 'chay');
  }
  function huntResolve(s, opt) {
    const p = s.pending0, m = s.main, H = huntS(s), w = H.waves.find(x => x.id === p.wave), n = s.npcs[w.sp]; w.state = 'done';
    const pay = Math.round(40 * (1 + w.tier) * W.pace.gold);
    const again = () => { const v = H.vend[w.sp] || (H.vend[w.sp] = { n: 0, next: 0 }); v.n++; v.next = s.day + 2 + Math.floor(hr(s, 'vn', s.day, w.sp) * 2); daoAdd(n, -4); };   // né được thì kẻ đó đổi cách, mạnh hơn, quay lại sớm hơn
    const end = () => { delete H.vend[w.sp]; };
    if (opt === 'tranh') { m.gold -= Math.round(20 * (1 + w.tier)); addWatch(s, 2); if (lrnd(s) < clamp(0.8 - 0.12 * w.tier - (w.type === 'sat_thu' ? 0.1 : 0), 0.3, 0.9)) { L(s, 'Bạn nhờ người che giấu hành tung, kẻ đối đầu vồ hụt. Nhưng chuyện này chưa kết thúc.', true, 'world'); return again(); } L(s, 'Bạn đã cố trốn nhưng kẻ đối đầu vẫn lần ra chỗ bạn. Dù sao bạn cũng đã chuẩn bị trước.', true, 'world'); w.pad *= 0.9; }
    if (opt === 'bao_quan') {
      if (!NO_ARREST.includes(w.sp) && hr(s, 'bq', s.day, w.sp) < clamp(0.3 + ((m.inv || {})[w.sp] ? 0.25 : 0) + (w.type === 'chan_duong' ? 0.3 : 0) + (n.aff < -20 ? 0.1 : 0), 0.2, 0.85)) { n.jail = s.day + 4; daoAdd(n, -10); end(); L(s, `Bổ đầu nghe lời bạn, sai người bắt giữ kẻ đứng sau vụ này. ${w.type === 'chan_duong' || (s.npcs.bo_dau.aff >= 40) ? n.name + ' bị giam bốn ngày.' : 'Một người bị giam bốn ngày, bạn đoán được là ai.'}`, true, 'world'); s.npcs.bo_dau.aff = clamp(s.npcs.bo_dau.aff + 3, -100, 100); return; }
      L(s, 'Bổ đầu nhận lời nhưng không tìm được bằng chứng để bắt ai.', true, 'world'); return again();
    }
    if (w.type === 'do_xet') {   // rò xét bảo vật: họ biết bạn có gì thì thèm muốn thêm (hoặc yên tâm đi nếu bạn khéo léo)
      n.probeD2 = s.day;
      if (opt === 'cho_xem') { n.covX = (n.covX || 0) + 20; n.susX = Math.max(0, (n.susX || 0) - 10); n.aff = clamp(n.aff + 2, -100, 100); L(s, `Bạn để ${n.name} nhìn sơ qua cho họ yên tâm. Mắt họ sáng lên một thoáng rất nhanh: họ đã biết bạn giữ thứ gì.`, true, 'world'); return again(); }
      if (opt === 'lua') {
        if (lrnd(s) < clamp(0.35 + (charmOf(m) - 40) / 120 + (daoOf(m) - 70) / 200 - 0.25 * trSum(n, 'tinh_mat', 'da_nghi'), 0.1, 0.85)) { n.covX = Math.max(-20, (n.covX || 0) - 15); n.susX = Math.max(0, (n.susX || 0) - 8); daoAdd(m, 2); L(s, `Bạn nói khéo, kể toàn chuyện vặt vãnh. ${n.name} gật gù bỏ đi, có vẻ không còn để ý nữa.`, true, 'world'); return end(); }
        n.susX = (n.susX || 0) + 20; n.aff = clamp(n.aff - 6, -100, 100); L(s, `${n.name} nghe ra sơ hở trong lời bạn và nheo mắt: "Cậu đang giấu gì đó."`, true, 'world'); return again();
      }
      if (opt === 'tu_choi') { n.susX = (n.susX || 0) + 12; n.aff = clamp(n.aff - 4, -100, 100); L(s, `Bạn từ chối thẳng. ${n.name} cười nhạt: "Vậy càng đáng để ý."`, true, 'world'); return again(); }
      if (opt === 'duoi') { const r = duel(s, unitOf(s, w.sp), false, w.sp); if (r.win) { n.fear = clamp((n.fear || 0) + 15, 0, 100); L(s, `Bạn đuổi ${n.name} ra khỏi cửa. Họ nghiến răng bỏ đi.`, true, 'world'); } else { const lost = Math.round(m.gold * 0.15); m.gold -= lost; L(s, `${n.name} không chịu đi, đánh bạn một trận và tiện tay lấy ${lost} bạc.`, true, 'world'); } return again(); }
      return again();
    }
    if (w.type === 'bao_ke') {
      const fee = Math.round(30 * W.pace.gold * (1 + 0.2 * m.rk));
      if (opt === 'nop_phi') { if (m.gold >= fee) { m.gold -= fee; chestOf(n).gold += fee; m.protect = { sp: w.sp, until: s.day + 7 }; daoAdd(m, -2); L(s, `Bạn nộp ${fee} bạc phí bảo kê. ${n.name} gật đầu: bảy ngày tới ở khu này không ai dám đụng bạn.`, true, 'world'); return end(); } L(s, 'Bạn không đủ bạc, họ nhăn mặt bỏ đi.', true, 'world'); return again(); }
      if (opt === 'thuong_luong') { const ok = lrnd(s) < clamp(0.4 + (charmOf(m) - 40) / 100, 0.15, 0.8), f2 = ok ? Math.round(fee * 0.5) : Math.round(fee * 1.3); if (m.gold >= f2) { m.gold -= f2; chestOf(n).gold += f2; m.protect = { sp: w.sp, until: s.day + 7 }; L(s, ok ? `Bạn khéo miệng, ${n.name} giảm một nửa: ${f2} bạc. Bảy ngày yên ổn.` : `${n.name} chê bạn mặc cả, đòi thêm: bạn nộp ${f2} bạc.`, true, 'world'); return end(); } return again(); }
      const r = duel(s, unitOf(s, w.sp), false, w.sp);
      if (r.win) { n.fear = clamp((n.fear || 0) + 25, 0, 100); daoAdd(n, -6); L(s, `Bạn không chịu nộp và đánh trả. ${n.name} lùi bước: "Cậu cứng đấy, tôi nhớ mặt cậu."`, true, 'world'); return again(); }
      const f2 = Math.min(m.gold, fee * 2); m.gold -= f2; chestOf(n).gold += f2; m.protect = { sp: w.sp, until: s.day + 7 }; L(s, `Bạn bị đánh ngã và phải nộp gấp đôi: ${f2} bạc.`, true, 'world'); return end();
    }
    if (w.type === 'uy_hiep') {
      if (opt === 'nhun') { const g = Math.min(m.gold, Math.round(20 * W.pace.gold)); m.gold -= g; chestOf(n).gold += g; daoAdd(m, -5); n.aff = clamp(n.aff + 3, -100, 100); L(s, `Bạn biếu ${n.name} ${g} bạc và nhún nhường. Họ hả hê bỏ đi, nhưng bạn thấy bứt rứt khó chịu.`, true, 'world'); return again(); }
      if (opt === 'cung_lai') { if (lrnd(s) < uyChance(s, n.rk)) { daoAdd(n, -8); n.fear = clamp((n.fear || 0) + 20, 0, 100); daoAdd(m, 3); L(s, `Bạn nhìn thẳng ${n.name}, khí thế bức người. Họ khựng lại, ấp úng rồi lùi.`, true, 'world'); return again(); } daoAdd(m, -5); L(s, `${n.name} cười lớn, không coi khí thế của bạn ra gì. Bạn mất mặt.`, true, 'world'); return again(); }
      const r = duel(s, unitOf(s, w.sp), false, w.sp); if (r.win) { n.fear = clamp((n.fear || 0) + 25, 0, 100); L(s, `Bạn thắng ${n.name} ngay giữa phố. Họ không dám ngẩng mặt nhìn bạn nữa.`, true, 'world'); return victory(s, w.sp, 'hunt'); }
      const lost = Math.round(m.gold * 0.2); m.gold -= lost; L(s, `Bạn thua ${n.name}, mất ${lost} bạc và bị cười chê.`, true, 'world'); return again();
    }
    if (opt === 'hoa_giai') {
      if (m.gold >= pay && lrnd(s) < clamp(0.55 - 0.1 * w.tier + (trW(n, 'tham') ? 0.2 : 0), 0.15, 0.8)) { m.gold -= pay; chestOf(n).gold += pay; n.aff = clamp(n.aff + 25, -100, 100); end(); L(s, `Bạn dâng ${pay} bạc nhờ người chuyển lời. ${n.name} nguôi giận, tạm ngừng ra tay.`, true, 'world'); return; }
      L(s, m.gold >= pay ? 'Lời hòa giải bị từ chối.' : 'Bạn không đủ bạc để hòa giải.', true, 'world'); if (w.type === 'vu_oan') return;
    }
    if (opt === 'chay' && lrnd(s) < 0.3 + 0.08 * m.rk) { L(s, 'Bạn chạy thoát trong gang tấc.', true, 'world'); return again(); }
    if (opt === 'chay') L(s, 'Bạn bị đuổi kịp.', true, 'world');
    if (opt === 'uy_hiep' && w.type !== 'chan_duong') { if (lrnd(s) < uyChance(s, w.rk)) { L(s, 'Kẻ ra tay thấy khí thế của bạn, run sợ rút lui. Kẻ đứng sau vẫn chưa bỏ cuộc.', true, 'world'); m.notice = clamp((m.notice || 0) + 2, 0, 100); return again(); } L(s, 'Hắn không tin khí thế của bạn, ra tay.', true, 'world'); }
    if (w.type === 'vu_oan') {
      const fine = Math.min(m.gold, pay); const ok = opt === 'bien_ho' && lrnd(s) < clamp(0.35 + (charmOf(m) - 40) / 120 + (daoOf(m) - 70) / 200 + (s.npcs.bo_dau.aff >= 20 ? 0.25 : 0), 0.1, 0.9);
      if (ok) { daoAdd(n, -8); daoAdd(m, 3); L(s, 'Bạn biện hộ trôi chảy, nha môn thấy lời tố cáo vô căn cứ và cảnh cáo kẻ tố giác.', true, 'world'); return again(); }
      m.gold -= fine; m.rep = clamp((m.rep || 0) - 3, -100, 100); daoAdd(m, -6); addWatch(s, 8); L(s, `Bạn bị nha môn phạt ${fine} bạc, mang tiếng oan khó gỡ.`, true, 'world'); return again();
    }
    if (w.type === 'doc') {
      if (opt === 'giai_doc' && m.gold >= 25) { m.gold -= 25; L(s, 'Thầy lang phát hiện và giải độc kịp thời. Bạn vẫn thấy rờn rợn.', true, 'world'); daoAdd(m, -2); return again(); }
      const dmg = Math.round(mainStats(s).maxhp * 0.35); m.hp = Math.max(1, m.hp - dmg); m.cond = 'benh'; m.condD = 5; m.mind = Math.max(0, mindNow(m) - 20); daoAdd(m, -5);
      if (m.hp <= 1 && lrnd(s) < 0.4) return die(s, 'Bạn chết vì ngộ độc, không ai biết kẻ nào bỏ độc.');
      L(s, `Bạn trúng độc: mất ${dmg} máu, đổ bệnh, tâm lực sụt. Bạn nhớ mãi mùi vị lạ đó.`, true, 'world'); return again();
    }
    if (w.type === 'chan_duong') {
      const uu = unitOf(s, w.sp); uu.pf = (uu.pf || 1) * (1.15 + 0.1 * w.tier);
      const fol = assistants(s, w.sp, m.loc, { exclude: ['main'], key: 'hc' + w.id }), al = assistants(s, 'main', m.loc, { exclude: [w.sp].concat(fol), key: 'hm' + w.id, shout: true });
      const r2 = teamFight([combatStats(s)].concat(al.map(id => unitStats(s, id))), [statsOf(uu)].concat(fol.map(id => unitStats(s, id))), s); m.hp = Math.max(1, Math.round(r2.a[0] || mainStats(s).maxhp * 0.2));
      if (fol.length || al.length) L(s, `${fol.length ? namesOf(s, fol) + ' đứng về phía ' + n.name + '. ' : ''}${al.length ? namesOf(s, al) + ' đứng về phía bạn.' : ''}`.trim(), true, 'world');
      const r = { win: r2.win === 'a' && r2.a[0] > 0 }; if (r.win) { L(s, `Bạn thắng ${n.name} trước mắt mọi người.`, true, 'world'); end(); return victory(s, w.sp, 'hunt'); }
      const lost = Math.round(m.gold * 0.3); m.gold -= lost; L(s, `Bạn thua ${n.name}, bị thương và mất ${lost} bạc. Hắn chưa hết hung hăng.`, true, 'world'); return again();
    }
    const foe = scaleFoe(s, { rk: w.rk, skills: w.rk >= 3 ? ['liet_hoa'] : [], weapon: Math.min(3, 1 + (w.rk >= 3 ? 1 : 0)), pad: w.pad });
    if (w.type === 'cuop') {
      const r = duel(s, foe, false); if (r.win) { const g = Math.round(lootOf(s, { rk: w.rk, greed: 0.5 }) * 0.5); m.gold += g; m.kills++; L(s, `Bạn đánh lui bọn côn đồ và lục túi chúng được ${g} bạc. Chúng nói lại có người trả thêm tiền.`, true, 'world'); return again(); }
      const lost = Math.round(m.gold * 0.5); m.gold -= lost; L(s, `Bạn bị đánh ngã, mất ${lost} bạc.`, true, 'world'); return again();
    }
    const nF = 1 + (w.tier >= 2 ? 1 : 0) + (w.tier >= 3 ? 1 : 0), fs_ = []; for (let i = 0; i < nF; i++) fs_.push(statsOf(Object.assign({}, foe, { pad: (foe.pad || 1) * (i ? 0.85 : 1) })));
    const alh = assistants(s, 'main', m.loc, { key: 'hs' + w.id, shout: true }); autoPotion(m);
    const r3 = teamFight([combatStats(s)].concat(alh.map(id => unitStats(s, id))), fs_, s); m.hp = r3.a[0]; for (let i = 0; i < alh.length; i++) if (r3.a[i + 1] <= 0) hurt(s.npcs[alh[i]], 3);
    if (alh.length) L(s, `${namesOf(s, alh)} nghe động chạy ra giúp bạn.`, true, 'world');
    const r = { win: r3.win === 'a' && r3.a[0] > 0 };
    if (r.win) { L(s, 'Bạn đánh lui kẻ lạ mặt, nhưng không ai biết ai thuê hắn. Nếu không dẹp được kẻ đứng sau, hắn sẽ thuê tay khác mạnh hơn.', true, 'world'); return again(); }
    die(s, 'Bạn bị thích khách đâm chết, một đợt trong chuỗi truy sát mà bạn không dập được.');
  }
  // ===================== ÁC Ý TỰ SINH, CHỈ ĐIỂM TỰ SINH, ĐA ĐẤU (Vòng 44) =====================
  // Không còn kỳ ngộ theo từng nhân vật: NPC tự quyết định ra tay (giết, rò xét bảo vật, đòi bảo kê, uy hiếp...) hoặc chỉ điểm dựa trên tu vi, tính cách, chú ý, nghi ngờ và thèm muốn.
  const strongOf = st => Math.sqrt(st.maxhp * st.atk);
  const npcStrength = (s, id) => strongOf(statsOf(unitOf(s, id)));
  const powerRatio = (s, id) => npcStrength(s, id) / Math.max(1, strengthOf(s));   // >1: NPC mạnh hơn bạn
  function susOf(s, n) {   // NGHI NGỜ: thấy bạn biết quá nhiều, làm gì cũng đúng lúc (nhiều người tinh ý, đa nghi, hiểm độc càng nghi)
    const m = s.main, v = 0.3 * (m.watch || 0) + 0.25 * (n.att || 0) + 0.15 * (m.notice || 0) + 2 * (m.salesDays || []).filter(d => s.day - d <= 6).length + (n.susX || 0);
    return clamp(v * (1 + 0.6 * trSum(n, 'tinh_mat', 'da_nghi', 'am_hiem')) * (1 + 0.05 * Math.min(8, n.met || 0)), 0, 100);   // càng quen biết càng nhìn ra
  }
  function covOf(s, n) {   // THÈM MUỐN: bạn giàu, có bảo vật, yếu hơn mình mà mình lại tham
    const m = s.main; let items = 0; for (const k in (m.items || {})) items += (W.itemDefs[k] ? W.itemDefs[k].price : 5) * m.items[k];
    const wealth = clamp((m.gold - 120) / 20, 0, 25) + clamp(items / 30, 0, 15) + 0.5 * (m.covet || 0) + (n.covX || 0);
    return clamp((wealth + 0.15 * (n.att || 0)) * (0.6 + 0.9 * trSum(n, 'tham', 'co_hoi') + 0.7 * (n.greed || 0.4)) * clamp(1 / Math.max(0.5, powerRatio(s, n.id)), 0.6, 1.5) * (1 + 0.05 * Math.min(8, n.met || 0)), 0, 100);
  }
  // ---- NPC chỉ điểm (thay các kỳ ngộ chỉ điểm riêng từng người)
  function guideVisit(s, id) {
    const m = s.main, n = s.npcs[id], nm = n.name, gap = n.rk - m.rk; n.guideD = s.day; n.visitD = s.day; socS(s).visitD = s.day;
    const shared = n.skills.filter(k => m.skills.includes(k)), uMas = unitOf(s, id).mastery;
    const better = shared.filter(k => (uMas[k] || 0) > (m.mastery[k] || 0) + 12).sort((a, b) => (uMas[b] - m.mastery[b]) - (uMas[a] - m.mastery[a]))[0];
    const learnK = n.skills.filter(k => learnable(s, k)).sort((a, b) => synMul(m, b) / diffOf(b) - synMul(m, a) / diffOf(a))[0];
    let t;
    if (learnK && (n.skills.length && hr(s, 'gk', s.day, id) < 0.5)) { m.learn = learnK; const done = addProg(s, learnK, 0.35 + 0.05 * Math.max(0, gap)); t = done ? `${nm} gọi bạn lại chỉ điểm tận tình, bạn lĩnh hội trọn 【${W.skills[learnK].name}】.` : `${nm} gọi bạn lại chỉ điểm 【${W.skills[learnK].name}】: tiến độ tự học đạt ${Math.round(learnProg(m, learnK) * 100)}%.`; }
    else if (better) { addMas(m, better, 6 + Math.min(10, (uMas[better] - (m.mastery[better] || 0)) / 4)); t = `${nm} thấy bạn luyện 【${W.skills[better].name}】 còn vụng, đứng ra chỉ điểm vì hiểu sâu hơn bạn; thuần thục tăng lên ${Math.round(m.mastery[better] || 0)}%.`; }
    else { gainPw(s, need(s) / 22 * (1 + 0.25 * Math.min(4, gap)), false, 'tinh'); t = `${nm} (${W.realms[n.rk].name}) thấy bạn còn non, tiện tay chỉ cho vài điều về vận khí, công lực của bạn nhích lên.`; }
    n.aff = clamp(n.aff + 4, -100, 100); n.trust = clamp((n.trust || 0) + 3, 0, 100); daoAdd(m, 2); remember(s, n, 'chỉ điểm cho bạn'); L(s, t, true, 'world');
  }
  function tipVisit(s, id) {   // người biết chuyện (nhờ vị trí, nghề nghiệp) chủ động báo cho bạn khi đủ thân
    const m = s.main, n = s.npcs[id], ks = (EX(id).knows || []).filter(k => !m.known[k] && rumorOK(s, k) && (k !== 'secret_deal' || s.day >= s.sched.deal)); n.visitD = s.day; socS(s).visitD = s.day; if (!ks.length) return;
    for (const k of ks) setKnown(s, k, actual(s, k), true, 'rõ');
    let t = `${n.name} tìm bạn, hạ giọng báo cho bạn biết: ${ks.map(k => W.infoLabels[k]).join(', ')}.`;
    if (ks.includes('assault_day') && !s.flags.warned) s.flags.warned = 'dung';
    if (id === 'ba_lang') { m.tulinh++; t += ' Bà còn cho bạn một viên Tụ linh đan.'; } if (id === 'y_su') { m.potions.dai++; t += ' Ông còn cho bạn một viên Đại đan.'; }
    n.trust = clamp((n.trust || 0) + 3, 0, 100); remember(s, n, 'báo tin cho bạn'); L(s, t, true, 'world');
  }
  // người sẵn lòng trợ chiến cho leader ('main' hoặc id NPC) ở nơi loc: người thân thiết tự cân nhắc theo tính cách; hô hoán (shout) thì cả người ít thân, nhưng chỉ ai có bản tính nghĩa hiệp mới tự nguyện
  function assistants(s, leader, loc, o) {
    o = o || {}; const out = [];
    for (const id in s.npcs) {
      const n = s.npcs[id]; if (id === leader || !n.alive || n.svc || n.jail > s.day || !W.routes[id] || n.fac === 'trai' || npcWhere(s, id) !== loc || (o.exclude || []).includes(id) || daoOf(n) < 35 || n.rk < 1) continue;
      const a = leader === 'main' ? n.aff : bondOf(s, id, leader).a, close = a >= 50; if (!close && !o.shout) continue;
      let p = 0.15 + a / 200 + 0.3 * trSum(n, 'trong_nghia', 'thuong_gia_dinh', 'hao_phong', 'nhan_tu') + 0.15 * trSum(n, 'chinh_truc', 'thuong_de_tu') - 0.45 * trW(n, 'nhat_gan') - 0.2 * trW(n, 'da_nghi');
      if (!close) p = (p - 0.3) * 0.6;
      if (hr(s, 'assist', s.day, id, leader, o.key || '') < clamp(p, 0, 0.9)) out.push(id);
    }
    return out.slice(0, 3);
  }
  const unitStats = (s, id) => statsOf(unitOf(s, id));
  function npcTeamFight(s, a, b, loc, key) {   // NPC với NPC: mỗi bên có thể có người trợ chiến (thân thiết hoặc nghe hô hoán)
    const sa = [a].concat(assistants(s, a, loc, { exclude: [b], key: key + 'a' })), sb = [b].concat(assistants(s, b, loc, { exclude: sa, key: key + 'b', shout: true }));
    const r = teamFight(sa.map(id => unitStats(s, id)), sb.map(id => unitStats(s, id)), { rng: ((hr(s, 'tf' + key) * 4294967295) >>> 0) || 7 });
    return { win: r.win, sa, sb, r };
  }
  const namesOf = (s, ids) => ids.map(id => s.npcs[id].name).join(', ');
  // ---- trộm bị bắt quả tang: người bị trộm tự quyết định phản ứng theo tính cách và thế lực: tha, công kích, nén giận (ghi hận, sau này quay lại), hoặc lăng mạ
  function theftReaction(s, vid, thief, power) {   // power: tỉ số sức mạnh nạn nhân / kẻ trộm
    const v = s.npcs[vid], w = {};
    w.tha = 0.3 + 0.8 * trSum(v, 'nhan_tu', 'trong_nghia', 'hao_phong') + (power < 0.8 ? 0.4 : 0) - 0.5 * trSum(v, 'ta_ac', 'hay_ghet');
    w.cong_kich = 0.2 + 0.9 * trSum(v, 'hieu_thang', 'nong_nay', 'ta_ac', 'hay_ghet') + (power > 1.1 ? 0.5 : -0.3);
    w.nen_gian = 0.2 + 0.9 * trSum(v, 'da_nghi', 'am_hiem', 'ai_ky', 'tinh_mat') + (daoOf(v) < 45 ? 0.3 : 0);
    w.lang_ma = 0.2 + 0.9 * trSum(v, 'khinh_nguoi', 'hu_vinh', 'hay_ghet');
    let sum = 0; for (const k in w) { w[k] = Math.max(0.02, w[k]); sum += w[k]; }
    let r = (typeof thief === 'string' ? hr(s, 'thr', s.day, vid, thief) : rnd(s)) * sum; for (const k in w) { if (r < w[k]) return k; r -= w[k]; } return 'tha';
  }
  function mainTheftCaught(s, n, a) {   // người chơi bị bắt quả tang: trả về đoạn văn kết quả
    const m = s.main, pw = powerRatio(s, a), kind = theftReaction(s, a, 'main', pw), nm = n.name;
    m.rep = clamp((m.rep || 0) - 4, -100, 100); addWatch(s, 8); famePlus(s, n, -4); n.trust = clamp((n.trust || 0) - 25, 0, 100); remember(s, n, 'bắt quả tang bạn trộm đồ, họ ' + { tha: 'tha cho bạn', cong_kich: 'ra tay đánh bạn', nen_gian: 'nén giận, ghi nhớ', lang_ma: 'lăng mạ bạn' }[kind]);
    if (kind === 'tha') { n.aff = clamp(n.aff - 6, -100, 100); daoAdd(m, -2); return `Bạn bị ${nm} bắt quả tang. ${nm} nhìn bạn rất lâu rồi thở dài: "Lần này ta tha, đừng có lần sau." Bạn xấu hổ lui đi.`; }
    if (kind === 'lang_ma') { n.aff = clamp(n.aff - 14, -100, 100); daoAdd(m, -9); famePlus(s, n, -3); return `Bạn bị ${nm} bắt quả tang. Họ lăng mạ bạn giữa chỗ đông người, ai nghe cũng biết bạn là kẻ trộm. Đạo tâm của bạn tụt mạnh.`; }
    if (kind === 'nen_gian') { n.aff = clamp(n.aff - 18, -100, 100); const H = huntS(s); H.vend[a] = { n: 1, next: s.day + 3 }; return `Bạn bị ${nm} bắt quả tang. Họ không nói gì, chỉ nhìn bạn rất lâu, đôi mắt lạnh đi. Bạn biết chuyện này chưa xong.`; }
    n.aff = clamp(n.aff - 22, -100, 100); const r = duel(s, unitOf(s, a), false, a, { spar: 0 }); const pc = playerCrime(s, n, 0.4);
    return `Bạn bị ${nm} bắt quả tang và bị họ ra tay.` + (r.win ? ' Bạn đánh ngã họ để thoát thân.' : ' Bạn bị đánh một trận.') + pc;
  }
  // người chơi tấn công NPC: bên đó có người tới giúp (thân thiết hoặc nghe hô hoán); bạn có thể nhờ người thân đang ở đó cùng ra tay, họ tự quyết định
  function partyFight(s, a, defs, allyIds) {
    const m = s.main, n = s.npcs[a]; autoPotion(m);
    const r = teamFight([combatStats(s)].concat(allyIds.map(id => unitStats(s, id))), defs.map(id => unitStats(s, id)), s);
    m.hp = r.a[0];
    for (let i = 0; i < allyIds.length; i++) { const h = s.npcs[allyIds[i]]; if (r.a[i + 1] <= 0) hurt(h, 4); h.aff = clamp(h.aff + (r.win === 'a' ? 5 : -3), -100, 100); remember(s, h, 'cùng bạn ra tay với ' + n.name); }
    for (const id of defs.slice(1)) { const h = s.npcs[id]; h.aff = clamp(h.aff - 15, -100, 100); remember(s, h, 'giúp ' + n.name + ' chống lại bạn'); if (r.win === 'a') hurt(h, 3); }
    if (m.hp <= 0 || r.win !== 'a') return die(s, `Bạn ra tay với ${n.name}${defs.length > 1 ? ' và đồng bọn' : ''} nhưng bị đánh chết.`);
    L(s, `Bạn${allyIds.length ? ' cùng ' + namesOf(s, allyIds) : ''} đánh bại ${namesOf(s, defs)}.`, true, 'world'); { const pc = playerCrime(s, n, 0.5); if (pc) L(s, pc.trim(), true, 'world'); }
    victory(s, a, 'attack'); return '';
  }
  function partyResolve(s, opt) { const p = s.pending0; partyFight(s, p.npc, p.defs, opt === 'cung_nhau' ? p.allies : []); }
  // ---- giao diện: hộp tương tác
  const peopleHere = s => { const m = s.main, out = []; for (const id in s.npcs) { const n = s.npcs[id]; if (n.alive && npcWhere(s, id) === m.loc && (n.fac !== 'trai' || m.joined)) out.push(id); } return out; };
  function chestAccess(s, n) { const m = s.main; if ((m.chestSeen || {})[n.id] != null && s.day - m.chestSeen[n.id] <= 4) return 2; if (n.aff >= 60 && (n.trust || 0) >= 40 && trW(n, 'da_nghi') < 0.4) return 2; return n.aff >= 30 ? 1 : 0; }
  function chestView(s, n) {
    const acc = chestAccess(s, n), c = chestOf(n); if (acc === 2) return { full: true, gold: Math.floor(c.gold), items: Object.assign({}, c.items) };
    if (acc === 1) return { full: false, vague: c.gold >= 100 ? 'khá giả' : c.gold >= 35 ? 'tạm đủ sống' : 'túng thiếu' };
    return null;
  }
  function interactMenu(s, id) {
    socEnsure(s); const m = s.main, n = s.npcs[id]; if (!n || !n.alive) return null; const ex = EX(id), where = npcWhere(s, id);
    const prefs = [], pk = m.pref || {}; for (const k in pk) { const [i, it] = k.split(':'); if (i === id) prefs.push([it, pk[k]]); }
    const lv = knowLv(s, id), info = { lv, id, name: n.name, aff: Math.round(n.aff), trust: Math.round(n.trust || 0), fear: Math.round(n.fear || 0), dao: Math.round(daoOf(n)), core: lv >= 2 ? coreOf(n) : null, where, here: where === m.loc, mem: (n.mem || []).slice(-3), chest: chestView(s, n), secret: (m.secrets || {})[id] && ex.secret ? ex.secret : null, need: (m.needKnown || {})[id] && ex.need ? ex.need.t : null, prefs };
    const V = [], mk = (vid, label, act, arg, extra) => { const a = A[act], why = a ? (a.ok(s, arg) || hazardWhy(s, a)) : 'Không khả dụng'; V.push(Object.assign({ id: vid, label, act, arg, why, h: a ? durOf(a, arg) : 0 }, extra || {})); };
    if (n.shop) { const sh = []; for (const k in n.shop.sell) sh.push({ arg: `${id}:${k}:buy`, label: `Mua ${itemName(k)} — ${shopBuy(s, n, k)} bạc (còn ${(n.stock || {})[k] || 0})`, why: A.tt_mua.ok(s, `${id}:${k}:buy`) }); if (n.shop.buy) for (const k in invOf(m)) sh.push({ arg: `${id}:${k}:sell`, label: `Bán ${itemName(k)} — ${shopSell(s, n, k)} bạc (bạn có ${invOf(m)[k]})`, why: A.tt_mua.ok(s, `${id}:${k}:sell`) }); mk('mua_ban', 'Mua bán', 'tt_mua', `${id}:x:buy`, { sub: sh, why: sh.length ? null : 'Không có gì để mua bán' }); }
    mk('phiem', 'Nói chuyện phiếm', 'tt_phiem', id);
    const gifts = []; for (const k in invOf(m)) gifts.push({ arg: `${id}:${k}:1`, label: `${itemName(k)} ×${invOf(m)[k]}`, why: A.tt_tang.ok(s, `${id}:${k}:1`) }); for (const g of [10, 30, 60]) gifts.push({ arg: `${id}:bac:${g}`, label: `${g} bạc`, why: A.tt_tang.ok(s, `${id}:bac:${g}`) });
    mk('tang', 'Tặng quà', 'tt_tang', `${id}:bac:10`, { sub: gifts });
    mk('titthi', 'Tỉ thí thân thiện', 'tt_titthi', id); mk('ket_giao', 'Kết giao, mời rượu (10 bạc)', 'ket_giao', id);
    mk('ket_nghia', 'Kết nghĩa kim lan (20 bạc)', 'ket_nghia', id); mk('bai_su', 'Kết bái, bái sư (lễ 30 bạc)', 'bai_su', id);
    if (id === 'y_nu') mk('ket_duyen', 'Ngỏ lời kết đạo lữ (sính lễ 50 bạc)', 'ket_duyen', null);
    mk('giup_viec', 'Giúp một việc riêng (20 bạc)', 'giup_viec', id); mk('hoc_thay', 'Xin giảng pháp, chỉ điểm công pháp', 'hoc_thay', id);
    const sells = []; for (const k in m.known) if (A.ban_tin && !k.startsWith('stash_') && W.infoLabels[k] && !(m.sold || {})[k]) sells.push({ arg: `${id}:${k}`, label: `${W.infoLabels[k]} (khoảng ${infoPriceFor(s, id, k)} bạc)`, why: A.ban_tin.ok(s, `${id}:${k}`) });
    mk('ban_tin', 'Bán tin', 'ban_tin', `${id}:x`, { sub: sells, why: sells.length ? null : 'Bạn chưa có tin nào để bán' });
    mk('dieu_tra', 'Điều tra (15 bạc)', 'dieu_tra', id); mk('bimat', 'Dò bí mật và nhu cầu', 'tt_bimat', id); mk('xin', 'Xin đồ', 'tt_xin', id);
    mk('che', 'Chế giễu, nhục mạ (làm họ ngã lòng, dễ sinh thù)', 'tt_che', id, { risk: 3 }); mk('trom', 'Trộm cắp (rủi ro)', 'tt_trom', id, { risk: 1 }); mk('tancong', 'Tấn công (sinh tử)', 'tt_tancong', id, { risk: 2 });
    return { info, verbs: V };
  }
  const histKnown = s => socS(s).hist.filter(x => x.known).slice(-12).reverse();
  const allyEnemy = (s, id) => { const out = { ally: [], foe: [] }; for (const o in s.npcs) { if (o === id || !s.npcs[o].alive) continue; const b = bondOf(s, id, o); if (b.a >= 55 && b.h < 25) out.ally.push(s.npcs[o].name); if (b.h >= 50) out.foe.push(s.npcs[o].name); } return out; };
  function doAction(s, id, arg, opt) {
    if (s.ended) return { err: 'ended' }; if (s.pending) return { err: 'pending' };
    const a = A[id]; if (!a) return { err: 'unknown' };
    const m0 = s.main; if (s.t == null) s.t = W.day.wake; if (!m0.loc) m0.loc = 'nha';
    const why = a.ok(s, arg) || hazardWhy(s, a); if (why) return { err: why };
    const to = a.rest || a.anywhere ? m0.loc : locOf(s, a, arg), tr = travelInfo(s, to), ride = !!(opt && opt.ride) && tr.h > 0, th = ride ? tr.rideH : tr.h, tc = ride ? tr.cost : 0, dur = a.rest ? Math.max(0, W.day.end - s.t) : durOf(a, arg);
    if (ride && m0.gold < tc) return { err: `Thiếu ${tc} bạc để thuê xe` };
    if (!a.rest && s.t + th + dur > W.day.end + 1e-6) return { err: `Không đủ giờ: cần ${fmtH(th + dur)}, chỉ còn ${fmtH(W.day.end - s.t)} tới nửa đêm. Hãy nghỉ qua đêm.` };
    const lv0 = Object.assign({}, m0.lv || {});
    const before = { luck: luckOf(s), pw: m0.pwTotal, hp: m0.hp, gold: m0.gold, pot: potCount(m0), ore: m0.ore, mas: sum(m0.mastery) };
    s.report = { day: s.day, lines: [], delta: {}, events: 0 };
    if (th > 0) { L(s, `Đi từ ${LOCS[m0.loc].name} đến ${LOCS[to].name} mất ${fmtH(th)}${ride ? ` (thuê xe, ${tc} bạc)` : ''}.`, true, 'travel'); m0.gold -= tc; s.t += th; m0.arrive = ride ? 'ride' : 'walk'; }
    m0.loc = to; markSeen(s);
    if ((a.loc === 'rung' || a.loc === 'mo') && s.haz && s.day >= s.haz.laula && s.day <= s.haz.laula + 3) {   // bất ngờ gặp toán lâu la đang lùng sục
      L(s, 'Toán lâu la đang lùng sục bắt gặp bạn!', true, 'world');
      const r0 = duel(s, scaleFoe(s, { rk: 3, skills: [], weapon: 1 }), true);
      if (!r0.win) { die(s, 'Bạn chết dưới đao lâu la khi lạc vào vùng chúng đang lùng sục.'); s.report.day2 = s.day; return { ok: true, text: '' }; }
    }
    s.qty = opt && opt.qty != null ? Math.max(1, Math.floor(+opt.qty) || 1) : null;
    s.curEf = a.rest ? 1 : vigorEf(s, id, dur, arg);
    const text = a.run(s, arg); if (text) L(s, text); moralApply(s, id);
    for (const k in (m0.lv || {})) if ((m0.lv[k] || 0) > (lv0[k] || 0)) L(s, `Lĩnh ngộ tầng ${m0.lv[k]}/${skMax(k)} của 【${W.skills[k].name}】.`, true, 'world');
    s.t += dur;
    if (!a.rest) applyVigor(s, id, dur, arg);
    { const m_ = s.main, lowM = mindNow(m_) < mindMax(m_) * 0.2, lowB = bodyNow(m_) < bodyMax(m_) * 0.2;   // báo khi tinh thần / thể lực sắp cạn
      if (lowM && !m_.lowMind) L(s, 'Tâm lực của bạn sắp cạn: tu luyện, tham ngộ sẽ kém hiệu quả. Nên điều tức hoặc nghỉ ngơi.', true, 'world'); if (lowB && !m_.lowBody) L(s, 'Thể lực của bạn sắp cạn: làm việc chân tay sẽ kém hiệu quả. Nên nghỉ ngơi.', true, 'world'); m_.lowMind = lowM; m_.lowBody = lowB; }
    if (id === 'luyen_cong') s.main.streak = (s.main.streak || 0) + dur / 8; else if (dur >= 2) s.main.streak = 0;
    if (!s.ended && s.main.hp <= 0) die(s, 'Bạn đã gục ngã.');
    if (!s.ended && !s.epi && (a.rest || s.t >= W.day.sleepAt || W.day.end - s.t < 0.5)) { endDay(s); if (!s.ended) { s.t = W.day.wake; s.main.loc = 'nha'; s.main.arrive = null; } }
    const m1 = s.main; s.report.day2 = s.day;
    s.report.delta = { luck: luckOf(s) - before.luck, pw: m1.pwTotal - before.pw, hp: m1.hp - before.hp, gold: m1.gold - before.gold, pot: potCount(m1) - before.pot, ore: m1.ore - before.ore, mas: sum(m1.mastery) - before.mas };
    return { ok: true, text };
  }
  function fallback(s) { let r = doAction(s, 'luyen_cong', '2'); if (r.err && r.err !== 'ended' && r.err !== 'pending') r = doAction(s, 'qua_dem'); return r; }   // không còn việc nào vừa giờ thì nghỉ qua đêm

  // ---------- TRANG BỊ THEO THÔNG TIN (tin sai → trang bị sai)
  const believedBoss = m => { const k = m.known.boss_skill, c = m.known.boss_cond; return { rk: 4, skills: k ? [k.val, 'liet_hoa'] : ['kim_chung', 'liet_hoa'], weapon: 3, hf: c ? condF(c.val) : 1 }; };
  function autoEquipS(s) {   // chọn bộ võ kỹ chủ động tốt nhất cho các ô trang bị; công pháp bị động luôn bật
    const m = s.main; if (!m.skills.length) return;
    const mains = m.skills.filter(k => roleOf(k) === 'main'), pas = m.skills.filter(k => roleOf(k) !== 'main'), need = Math.min(equipSlots(m.rk), mains.length), combos = [];
    (function rec(i, cur) { if (cur.length === need) { combos.push(cur.slice()); return; } if (i >= mains.length) return; cur.push(mains[i]); rec(i + 1, cur); cur.pop(); rec(i + 1, cur); })(0, []);
    const foes = [[believedBoss(m), 2], [{ rk: Math.min(CAP, m.rk + 1), skills: [], weapon: 1 }, 1]];
    let best = null, bs = -1e9;
    for (const c0 of combos) {
      const c = c0.slice().sort((a, b) => affOf(b, m.wtype) - affOf(a, m.wtype)); let v = 0;
      for (const [f, w] of foes) { const t = { rng: 12345 }, me = statsOf(uOfMain(m, { skills: c.concat(pas), hf: 1 })), fo = statsOf(f), r = fight(me, fo, t); v += w * (r.win === 'a' ? 1 + r.a / me.maxhp : -1 - r.b / fo.maxhp); }
      if (v > bs) { bs = v; best = c; }
    }
    if (best) m.equip = best;
  }
  function winProb(s, foe, n) {
    const m = s.main, me = combatStats(s); const heal = W.potions.reduce((a, p) => a + p.heal * m.potions[p.id], 0); me.hp = Math.min(me.maxhp, me.hp + heal);
    let w = 0; n = n || 12; for (let i = 0; i < n; i++) { const t = { rng: s.rng + i * 977 }; if (fight(me, statsOf(foe), t).win === 'a') w++; } return w / n;
  }

  // ---------- MÔ PHỎNG (nhánh thế giới, tốn bạc, giới hạn theo vũ khí, thông tin che mờ)
    const simCost = s => Math.round(28 * Math.pow(1.55, s.main.rk) * (W.origins[s.main.origin].simMul || 1));   // chỉ tăng theo đại cảnh giới, không theo tiểu cảnh giới hay tần suất dùng
  const maxDepth = s => Math.round(20 * Math.pow(1.55, s.main.rk));   // số ngày tối đa theo cảnh giới (đủ để nhìn qua cả thực tại 30 ngày lẫn hậu kỳ ngoài trấn)
  const actual = (s, k) => k === 'assault_day' ? s.sched.assault : k === 'secret_deal' ? !!(s.bandit.deal || (s.sched.dealRoll != null && s.day < s.sched.deal && s.city.corruption >= 35 && s.sched.dealRoll < 0.25 + (s.city.corruption - 35) / 100)) : k === 'boss_skill' ? 'kim_chung' : k === 'informant' ? 'su_gia' : k === 'boss_cond' ? s.npcs.boss.cond : k.startsWith('mkt_') ? mktInfo(s, k.slice(4)) : k.startsWith('haz_') ? s.haz[k.slice(4)] : k.startsWith('enc_') ? encForecast(s, ENC.find(e => 'enc_' + e.id === k)) : null;
  function runSim(s, planId, depth, showOverride, focus, outPath) {
    const m = s.main; planId = planId || m.plan || 'tu_luyen'; depth = Math.min(depth, maxDepth(s));
    if (m.simsToday >= W.maxSimsPerDay) return { err: 'Hôm nay đã mô phỏng đủ số lần' };
    const cost = simCost(s); if (m.gold < cost) return { err: `Thiếu ${cost} bạc` };
    const f = clone(s); if (showOverride != null) { f.main.show = clamp(Math.round(showOverride), 0, 2); f.main.shamed = 0; } f.luckCap = luckOf(s); f.simPath = outPath || defaultPath(planId); f.outDrain = 0; f.sim = true; f.baseStr = strengthOf(s); f.simDay0 = s.day; f.luckPen = 0; f.simDmax = maxDepth(s); f.simRk = m.rk; f.seen = {}; f.log = []; f.chain = []; const g0 = f.main.gold, hp0 = f.main.hp; f.simSeed = (s.rng ^ Math.imul(m.simsTotal + 1, 2654435761)) >>> 0; f.div = 0;
    m.gold -= cost; m.simsToday++; m.simsTotal++; { const fr = clamp(depth / maxDepth(s), 0, 1); m.simDays = (m.simDays || []).filter(d => s.day - d < 4).concat([s.day]); daoAdd(m, -(W.simFx.dao0 + W.simFx.dao1 * fr)); m.mind = Math.max(0, mindNow(m) - W.simFx.mind * mindMax(m)); }   // nhìn trộm thiên cơ hao tổn đạo tâm và tâm lực (Khí vận thật không bị trừ)
    const startKnown = clone(m.known), day0 = f.day, snapStep = depth > 60 ? 15 : 10, timeline = []; let guard = 0, nextSnap = snapStep;
    while (!f.ended && f.day - day0 < depth && guard++ < 4000) {
      if (f.epi) { epiDay(f); while (f.day - day0 >= nextSnap) { timeline.push({ rel: nextSnap, rk: f.main.rk, sub: f.main.sub || 0, pw: Math.round(f.main.pwTotal - m.pwTotal), gold: Math.round(f.main.gold - g0), hp: Math.round(f.main.hp), luck: Math.round(luckOf(f)) }); nextSnap += snapStep; } continue; }
      if (f.pending) { const p_ = f.pending, o_ = choose(f), lab_ = (p_.options.find(x => x.id === o_) || {}).label; L(f, String(p_.text).replace(/\s*\[Nhìn khí thế[^\]]*\]/, ''), true, 'world'); if (lab_) L(f, 'Bạn chọn: ' + lab_ + '.', true, 'world'); resolvePending(f, o_); continue; }
      const pk = focusPick(f, focus) || PLANS[planId].pick(f), r = doAction(f, pk[0], pk[1]); if (r.err) fallback(f);
      while (f.day - day0 >= nextSnap) { timeline.push({ rel: nextSnap, rk: f.main.rk, sub: f.main.sub || 0, pw: Math.round(f.main.pwTotal - m.pwTotal), gold: Math.round(f.main.gold - g0), hp: Math.round(f.main.hp), luck: Math.round(luckOf(f)) }); nextSnap += snapStep; }
    }
    const rep = { plan: planId, depth, days: f.day - day0, cost, ending: f.ended ? f.ended.id : null, died: !!(f.ended && f.ended.id === 'chet'), notes: [], reveals: [], skills: [], vEnding: f.vEnding || null, epi: f.epi ? { kind: f.epi.kind, path: f.epi.path, accepted: !!f.epi.accepted, valued: !!f.epi.valued, wanted: !!f.epi.wanted, score: f.epi.score, why: f.epi.why, days: f.day - f.epi.day0 } : null };
    rep.hungry = f.main.hungry || 0; rep.show = f.main.show; rep.notice0 = m.notice || 0; rep.notice = f.main.notice || 0; rep.shamed = (f.main.shamed || 0) > 0; rep.surge = Math.max(0, strengthOf(f) / f.baseStr - 1); rep.heaven = f.heavenPeak || 0; rep.luck0 = luckOf(s); rep.luck = luckOf(f);
    const SKIP = /^(Luyện công cả ngày|Điều tức cả ngày)/;
    const DETAIL = 7, KEY = /quay lại đào|lén chôn|ngoài trấn|Đột phá|Qua bình cảnh|[Ll]ĩnh ngộ|Kỳ ngộ|Ôn dịch|Hỏa hoạn|công thành|Thành bị|Giữ được thành|chết|Bạn đã gục|lật tẩy|truy sát|phục kích|thông đồng|[Vv]ạch|thách đấu|kết nghĩa|hảo hữu|đạo lữ|sư phụ|Chạm bình cảnh|Vướng bình cảnh/;
    rep.detailDays = DETAIL; rep.timeline = timeline;
    // gộp các việc lặp lại (luyện công, điều tức, làm thuê, đi lại) thành một dòng tóm tắt; trong ngày đầu gộp theo từng ngày, về sau gộp cả đoạn dài
    const ROUT = [['luyen', /^Luyện công (\d+) giờ, công lực \+(\d+(?:\.\d+)?)/], ['tuc', /^Điều tức vài giờ/], ['thue', /^Làm thuê ở chợ (\d+) giờ, được (\d+) bạc/], ['travel', /^Đi từ .* mất (?:(\d+) giờ)?\s*(?:(\d+) phút)?/]];
    const out = []; let bk = null;
    const fh = h => h >= 1 ? (Math.round(h * 10) / 10) + ' giờ' : Math.round(h * 60) + ' phút';
    const flush = () => {
      if (!bk) return; const p = [];
      if (bk.luyen.n) p.push(`luyện công ${fh(bk.luyen.h)} (${bk.luyen.n} lần, công lực +${bk.luyen.pw.toFixed(1)})`);
      if (bk.tuc.n) p.push(`điều tức ${bk.tuc.n} lần`);
      if (bk.thue.n) p.push(`làm thuê ${fh(bk.thue.h)} (+${bk.thue.g} bạc)`);
      const r0 = bk.d0 - day0, r1 = bk.d1 - day0;
      if (!bk.luyen.n && !bk.thue.n && bk.tuc.n < 2) { bk = null; return; }   // điều tức lẻ tẻ thì bỏ qua; việc đi lại không ghi
      out.push({ d: bk.d0, rel: r0, h: bk.h0, loc: bk.loc0, t: (r0 === r1 ? (r0 >= DETAIL ? '' : 'Tóm tắt trong ngày: ') : `Tóm tắt từ ngày ${r0 + 1} đến ngày ${r1 + 1} của mô phỏng: `) + p.join(', ') + '.', merged: true }); bk = null;
    };
    for (const x of f.log) {
      if (!x.vis || x.kind === 'upkeep' || x.kind === 'flavor') continue;
      let hit = null; for (const [k, re] of ROUT) { const mt = x.t.match(re); if (mt) { hit = [k, mt]; break; } }
      if (hit && hit[0] === 'travel') continue;   // bỏ qua phần di chuyển
      if (!hit) { flush(); if (!SKIP.test(x.t)) out.push({ d: x.d, rel: x.d - day0, h: x.h, loc: x.loc, t: x.t }); continue; }
      if (bk && x.d !== bk.d1 && bk.d1 - day0 < DETAIL) flush();
      if (!bk) bk = { d0: x.d, h0: x.h, loc0: x.loc, d1: x.d, luyen: { n: 0, h: 0, pw: 0 }, tuc: { n: 0 }, thue: { n: 0, h: 0, g: 0 }, travel: { n: 0, h: 0 } };
      bk.d1 = x.d; const [k, mt] = hit;
      if (k === 'luyen') { bk.luyen.n++; bk.luyen.h += +mt[1]; bk.luyen.pw += +mt[2]; }
      else if (k === 'tuc') bk.tuc.n++;
      else if (k === 'thue') { bk.thue.n++; bk.thue.h += +mt[1]; bk.thue.g += +mt[2]; }
    }
    flush();
    rep.notes = out.filter(x => x.merged || x.rel < DETAIL || KEY.test(x.t)).filter((x, i, a) => x.merged || x.rel < DETAIL || a.findIndex(y => y.t === x.t && y.rel >= DETAIL) === i);   // vài ngày đầu ghi chi tiết; sau đó chỉ việc quan trọng và bản tóm tắt
    for (const st of (f.soc && f.soc.stashes) || []) if (st.simSeen && !st.taken && st.who) { f.seen['stash_' + st.id] = { val: `${st.spot}|${st.day}|${st.who}|`, vis: 0.95, d: st.day, h: W.day.wake }; rep.notes.push({ d: st.day, rel: st.day - day0, h: W.day.wake, t: `Đêm ngày ${st.day}, ${st.who} lén chôn một bọc bạc ở ${W.stashSpots[st.spot].name}.` }); }   // sim kết thúc trước ngày chủ nhân quay lại lấy: bỏ dữ kiện ngày lấy, ghi nhận vào ngày chôn
    for (const it of W.market.items) { const p = mktParse(mktInfo(s, it.id)); if (p.from <= f.day && f.day < p.day && p.day > day0) f.seen['mkt_' + it.id] = { val: `${p.up ? 'up' : 'down'}:0:0:${p.from}`, vis: 0.9, d: Math.max(p.from, day0), h: W.day.wake }; }   // sim kết thúc trước ngày đỉnh: bỏ dữ kiện đỉnh, ghi nhận từ ngày bắt đầu
    { const KEEP = /Lĩnh ngộ|Đột phá|Qua bình cảnh|chết|gục|ngoài trấn|công thành|Thành bị|Giữ được thành|NHÂN VẬT|Kết cục|Đêm ngày \d+, .* lén chôn|quay lại đào bọc|tin đồn|truy sát|bị lộ|Thực lực/, seen = {}, outN = [];   // dòng giống nhau TRONG CÙNG MỘT NGÀY gộp thành một dòng kèm số lần
      for (const x of rep.notes) { x.imp = /Lĩnh ngộ|Đột phá|Qua bình cảnh|chết|gục|ngoài trấn|công thành|Thành bị|Giữ được thành|NHÂN VẬT|Kết cục|lén chôn|quay lại đào|truy sát|bị lộ|Thực lực|Ôn dịch|Hỏa hoạn|ám sát|thích khách/.test(x.t); if (KEEP.test(x.t)) { outN.push(x); continue; } const key = x.rel + '|' + x.t.replace(/^Tóm tắt (?:trong ngày|từ ngày[^:]*): /, '').replace(/\d+(?:[.,]\d+)?/g, '#'), prev = seen[key]; if (prev) { prev.cnt = (prev.cnt || 1) + 1; continue; } seen[key] = Object.assign({}, x); outN.push(seen[key]); }
      for (const x of outN) if (x.cnt > 1) x.t += ` (lặp ${x.cnt} lần trong ngày)`; rep.notes = outN; }
    if (f.ended && !rep.notes.some(x => /chết|gục/.test(x.t) && x.rel >= (f.ended.day || f.day) - day0 - 1)) rep.notes.push({ d: f.ended.day || f.day, rel: (f.ended.day || f.day) - day0, t: `${f.ended.id === 'chet' ? 'NHÂN VẬT CHẾT trong mô phỏng' : 'Kết cục trong mô phỏng: ' + f.ended.title}: ${f.ended.desc}`, key: true });   // cái chết luôn được ghi, kể cả ngày xa
    rep.summary = { rk0: m.rk, rk1: f.main.rk, sub1: f.main.sub || 0, pw: Math.round(f.main.pwTotal - m.pwTotal), gold: Math.round(f.main.gold - g0), hp: Math.round(f.main.hp - hp0) };
    const cand = Object.assign({}, f.seen);
    for (const k in f.main.known) { const kn = f.main.known[k]; if (!startKnown[k] || String(startKnown[k].val) !== String(kn.val)) cand[k] = { val: kn.val, vis: 0.9, d: kn.day, h: kn.h }; }
    const insight = Math.floor(m.exp / 10), fid = Math.min(0.92, 0.5 + 0.03 * insight + 0.02 * m.rk + (W.origins[m.origin].fidBonus || 0));
    for (const k in cand) {   // tin mô phỏng luôn đúng sự thật; độ nhạy chỉ quyết định có nắm được hay không
      const c = cand[k], r = rnd(s), rel = (c.d != null ? c.d : day0) - day0;
      // mô phỏng ghi gì thì người chơi nhận đúng như vậy: mọi tin trong diễn biến đều vào sổ (không tung xác suất)
      const val = (k.startsWith('stash_') || k.startsWith('hunt_') || (k.startsWith('mkt_') && String(c.val).split(':')[1] === '0')) ? c.val : actual(s, k); if (val == null) continue;
      setKnown(s, k, val, true, 'rõ'); rep.reveals.push({ key: k, val, conf: 'rõ', rel, h: c.h });
    }
    rep.notes.sort((a, b) => a.rel - b.rel || (a.h == null ? 0 : a.h) - (b.h == null ? 0 : b.h));   // trong cùng một ngày xếp theo giờ
    for (const k in m.known) {   // đối chiếu tin cũ với mô phỏng mới: mối hiềm khích nguôi, hoặc mô phỏng đã chạy qua ngày đó mà chuyện không hề xảy ra → tin cũ không còn đúng (tự gạch)
      const e = m.known[k]; if (e.st === 'gone' || e.st === 'past' || !k.startsWith('enc_')) continue;
      const fs_ = f.enc[k.slice(4)], due = +e.val, why = fs_ && fs_.st === 'done' && fs_.gone ? 'mối hiềm khích nguôi' : (!fs_ && f.day > due && !rep.reveals.some(x => x.key === k)) ? 'mô phỏng chạy qua ngày ' + due + ' mà chuyện này không xảy ra' : null;
      if (why) { e.st = 'gone'; e.od = s.day; e.why = 'mô phỏng mới (ngày ' + s.day + '): ' + why; }
    }
    refreshKnown(s);
    (m.simLog = m.simLog || []).push({ n: (m.simsTotal || 0), day: s.day, plan: planId, depth, days: rep.days, died: rep.died, ending: rep.ending, cost, notes: rep.notes.slice(0, 80).map(x => ({ rel: x.rel, d: x.d, h: x.h, loc: x.loc, t: x.t })), reveals: rep.reveals.map(x => ({ key: x.key, val: x.val, rel: x.rel })) });
    if (m.simLog.length > 12) m.simLog.shift();
    // thưởng sau mô phỏng: chọn MỘT trong ba loại
    rep.rewards = [];
    for (const sk of f.main.skills) if (!m.skills.includes(sk)) rep.rewards.push({ type: 'skill', skill: sk, label: `Công pháp: lĩnh ngộ 【${W.skills[sk].name}】` });
    const pwGain = f.main.pwTotal - m.pwTotal, R0 = W.realms[m.rk];
    const dim = Math.max(0.6, Math.pow(0.93, m.simPw || 0));   // nhận tu vi từ mô phỏng nhiều lần trong cùng cảnh giới thì giảm dần
    const room = m.rk >= CAP ? 1e9 : Math.max(0, Math.floor(capOf(m) - m.pw));   // tu vi nhận từ mô phỏng không vượt quá thời điểm đột phá
    const Tx = xinFa(m, 'tinh').T, amt = Math.min(room, Math.max(1, Math.round(Math.max(pwGain * 0.3, depth * R0.need / 400) * dim * Tx)));   // thưởng tu vi nhân tâm pháp (công pháp ổn thì tu vi nhận nhiều hơn)   // thưởng theo công lực mô phỏng tích được (chênh lệch thời gian), giảm dần khi nhận nhiều
    if (amt >= 1 || m.rk >= CAP) rep.rewards.push({ type: 'pw', amt, label: `Cảnh giới tu vi: +${amt} công lực (${m.rk >= CAP ? 'đã tới giới hạn vùng' : `đang ${m.pw.toFixed(0)}/${R0.need}`})${dim < 0.99 ? ' — hiệu quả đang giảm vì đã nhận nhiều' : ''}` });
    let best = null, bg = 0;
    const open_ = k => ((m.lv || {})[k] || 0) < lvCap(m, k);   // công pháp đã chạm giới hạn cảnh giới thì thuần thục thêm cũng chưa lĩnh ngộ được
    for (const k of f.main.skills) { const g = (f.main.mastery[k] || 0) - (m.mastery[k] || 0); if (m.skills.includes(k) && open_(k) && g > bg) { bg = g; best = k; } }
    if (!best && m.skills.length) { const c_ = m.skills.filter(open_); if (c_.length) { best = c_.includes(m.equip[0]) ? m.equip[0] : c_[0]; bg = Math.max(4, Math.round(depth / 3)); } }
    if (best) {
      const pts = Math.max(3, Math.round(bg)), b0 = Math.round(m.mastery[best] || 0), b1 = Math.min(Math.round(maxMas(m, best)), Math.round((m.mastery[best] || 0) + pts)),   // nhận đủ phần lĩnh ngộ đạt được trong mô phỏng (tới trần cảnh giới)
       mx_ = skMax(best), lv0 = (m.lv || {})[best] || 0; let lv1 = lv0; while (lv1 < lvCap(m, best) && b1 >= lvThr(lv1, best) - 1e-9) lv1++;
      const m2 = Object.assign({}, m, { mastery: Object.assign({}, m.mastery, { [best]: b1 }), lv: Object.assign({}, m.lv) }); checkLv(m2); const T0 = xinFa(m, 'tinh').T, T1 = xinFa(m2, 'tinh').T;
      rep.rewards.push({ type: 'mastery', skill: best, pts, label: `Thuần thục 【${W.skills[best].name}】: ${b0}% → ${b1}% (+${b1 - b0}%), tầng ${lv0}/${mx_}${lv1 > lv0 ? ` → lĩnh ngộ lên tầng ${lv1}/${mx_}` : ''} · tâm pháp ${T0.toFixed(2)} → ${T1.toFixed(2)}${T1 > T0 + 0.004 ? ' (tu vi hấp thụ nhanh hơn)' : ''}` });
    }
    { const bl = f.brk || []; let rk_ = m.rk, sub_ = m.sub || 0, st_ = 0, cost = 0;   // mọi bước đột phá trong mô phỏng (tự đột phá, cơ duyên, dùng đan) đều có thể nhận thẳng, tối đa 1 bước mỗi lần nhận; bước dùng đan thì bạn trả tiền đan thật
      if (bl.some(b => b.kind !== 'pill') && rk_ < CAP) { if (sub_ < 2) sub_++; else { rk_++; sub_ = 0; } st_ = 1; }   // tự đột phá hoặc nhờ cơ duyên thì nhận được; dùng đan thì không
      if (st_ > 0) rep.rewards.push({ type: 'canh_gioi', steps: st_, cost, label: `Cảnh giới: đột phá thẳng lên 【${W.realms[rk_].name}${rk_ < CAP ? ' — ' + SUBN[sub_] : ''}】 (${st_} bước${cost ? '; bạn trả ' + cost + ' bạc tiền đan' : ''})` }); }
    if (!best) { const rw = rep.rewards.find(x => x.type === 'pw'); if (rw && m.rk < CAP) { const room2 = Math.max(0, Math.floor(capOf(m) - m.pw)); rw.amt = Math.min(room2, Math.round(rw.amt * 1.25)); rw.label = `Cảnh giới tu vi: +${rw.amt} công lực (tâm pháp ×${xinFa(m, 'tinh').T.toFixed(2)}, không còn công pháp nào để rèn thêm nên thưởng tu vi nhiều hơn; đang ${m.pw.toFixed(0)}/${capOf(m).toFixed(0)})`; } }
    if (rep.rewards.some(x => x.type === 'canh_gioi')) rep.rewards = rep.rewards.filter(x => x.type !== 'pw');   // đã được đột phá thẳng thì không thêm thưởng tu vi
    m.exp += depth * 0.6;
    return rep;
  }

  function claimSimReward(s, rep, idx) {
    if (!rep || rep.claimed) return false; const r = rep.rewards[idx]; if (!r) return false; const m = s.main;

    if (r.type === 'canh_gioi' && m.gold < (r.cost || 0)) { rep.claimErr = `Thiếu ${r.cost} bạc tiền đan để nhận cảnh giới này`; return false; }
    rep.claimed = true; rep.claimErr = null;
    if (r.type === 'skill') learn(s, r.skill);
    else if (r.type === 'pw') { m.simPw = (m.simPw || 0) + 1; gainPw(s, r.amt, true); L(s, `Mô phỏng giúp bạn tích lũy tu vi (+${r.amt}).`); }
    else if (r.type === 'gold') { m.gold += r.amt; m.goldToday = (m.goldToday || 0) + 1; L(s, `Bán thông tin từ mô phỏng được ${r.amt} bạc.`); }
    else if (r.type === 'canh_gioi') { m.gold -= r.cost || 0; for (let i = 0; i < (r.steps || 1); i++) if (m.rk < CAP) doBreak(s, 'nhờ cảm ngộ từ mô phỏng', 'self'); }
    else if (r.type === 'mastery') { const mb = m.mastery[r.skill] || 0; m.mastery[r.skill] = Math.min(maxMas(m, r.skill), mb + r.pts); checkLv(m); L(s, `Công pháp 【${W.skills[r.skill].name}】 thuần thục ${Math.round(mb)}% → ${Math.round(m.mastery[r.skill])}%, tầng ${(m.lv || {})[r.skill] || 0}/${skMax(r.skill)}.`); }
    return true;
  }

  // ---------- KẾ HOẠCH (dùng cho mô phỏng và cho bot)
  const P = (s, id, arg) => (A[id].ok(s, arg) ? null : [id, arg]);
  const first = (...xs) => xs.find(x => x) || null;
  function pillPlan(s) {   // đủ công lực: có đan / cơ duyên thì dùng, đủ tiền thì mua đan, không thì tự cố gắng đột phá
    const m = s.main; if (m.rk >= CAP || m.pw < capOf(m) - 0.5) return null;
    const sure = (m.sub || 0) < 2 ? m.tulinh > 0 : (m.opp > 0 || m.phac > 0);
    if (sure) return P(s, 'dot_pha', '4');
    if ((m.sub || 0) < 2) { const p = priceOf(s, 'tulinh'); if (m.gold >= p + 80 && m.gold >= 150) { const q = P(s, 'mua_dan', 'tulinh'); if (q) return q; } return P(s, 'dot_pha', '4'); }
    if (winProb(s, Object.assign({}, trialFoe(s), { pad: 1.1 })) >= 0.75) { const q = P(s, 'thu_thach'); if (q) return q; }
    const p = priceOf(s, 'phacanh'); if (m.gold >= p + 80) { const q = P(s, 'mua_dan', 'phacanh'); if (q) return q; }
    return P(s, 'dot_pha', '4');
  }
  function prep(s) {
    const m = s.main; const pl = pillPlan(s); if (pl) return pl;
    { const mk_ = m.equip.find(k => roleOf(k) === 'main'); if (mk_) { const cur = affOf(mk_, m.wtype); let bt = null, ba = cur + 0.25; for (const ty in W.weaponTypes) { const a = affOf(mk_, ty); if (a > ba) { ba = a; bt = ty; } } if (bt && m.gold >= wcost(s) + 15) { const q = P(s, 'doi_loai', bt); if (q) return q; } } }
    if (potCount(m) >= 3) return null;
    if (m.rk >= 3 && m.gold >= 28) return P(s, 'mua_dan', 'dai');
    return m.gold >= 8 ? P(s, 'mua_dan', 'tieu') : null;
  }
  function weaponTo(s, target) {
    const m = s.main; if (m.weapon >= target) return null; const c = W.weapons[m.weapon + 1].cost;
    if (m.ore >= c.ore && m.gold >= c.gold) return P(s, 'ren_vu_khi');
    if (m.ore < c.ore && m.rk >= 1 && m.gold >= c.gold * 0.5) return P(s, 'dao_mo');
    return null;
  }
  function basePick(s) {
    const m = s.main; autoEquipS(s);
    const k = m.known.boss_skill;
    return first(prep(s),
      k && k.val === 'kim_chung' && !m.skills.includes('pha_giap') && m.study.lr < 4 ? P(s, 'tho_ren') : null,
      m.study.vq < 7 && m.gold >= 30 ? P(s, 'hoc_vo') : null,
      weaponTo(s, 2),
      m.gold < 45 ? P(s, 'lam_thue') : null,
      tiredNow(s) ? P(s, 'dieu_tuc') : null,
      P(s, 'luyen_cong'));
  }
  const needInvest = s => { const m = s.main, k = m.known.secret_deal; return !s.flags.exposed && s.day >= 5 && m.rk >= 1 && (m.evidence < 3 || !k || (k.val === false && s.day - k.day >= 3)); };
  const PLANS = {
    tu_luyen: { pick(s) { const m = s.main; autoEquipS(s); const broke = m.hungry > 0 && m.gold < W.misc.mealCost && !m.dan && !m.fast; return first(broke ? P(s, 'lam_thue') : null, pillPlan(s), tiredNow(s) ? P(s, 'dieu_tuc') : null, P(s, 'luyen_cong')); } },
    vo_quan: { pick(s) { const m = s.main; autoEquipS(s); return first(prep(s), m.study.vq < 7 && m.gold >= 30 ? P(s, 'hoc_vo') : null, m.rk >= 2 && !m.job ? P(s, 'nhap_nha_mon') : null, m.job ? P(s, 'tuan_tra') : null, m.rk >= 1 && m.rk < 3 ? P(s, 'ti_thi') : null, m.study.yq < 4 ? P(s, 'phu_y') : null, m.gold < 40 ? P(s, 'lam_thue') : null, P(s, 'luyen_cong')); } },
    tham_do: { pick(s) { const m = s.main; return first(prep(s), s.day % 2 === 0 && m.gold >= 5 ? P(s, 'nghe_ngong') : null, m.rk >= 2 ? P(s, 'tham_trai') : null, m.evidence < 3 ? P(s, 'tham_nha_mon') : null, P(s, 'cai_bang'), basePick(s)); } },
    dep_trai: { pick(s) { const m = s.main; if (m.rk >= 3 && potCount(m) >= 3) { autoEquipS(s); if (winProb(s, Object.assign({}, believedBoss(m), { pad: 1.2 })) >= 0.7) return first(P(s, 'tap_kich_trai')); } if (m.rk >= 2 && !m.known.boss_skill && s.day % 3 === 0) return first(P(s, 'tham_trai'), basePick(s)); return basePick(s); } },
    quy_phuc: { pick(s) { const m = s.main; return first(prep(s), m.rk < 2 ? P(s, 'luyen_cong') : null, !m.joined && m.gold < 50 ? P(s, 'lam_thue') : null, P(s, 'quy_phuc'), m.joined ? P(s, 'hoc_cong_trai') : null, P(s, 'luyen_cong')); } },
    vach_tran: { pick(s) { const m = s.main; return first(prep(s), P(s, 'vach_tran'), needInvest(s) ? P(s, 'tham_nha_mon') : null, basePick(s)); } },
    phu_ho: { pick(s) { const m = s.main; return first(m.gold >= 100 ? P(s, 'buon_hang') : null, prep(s), P(s, 'lam_thue')); } },
    roi_thanh: { pick(s) { const m = s.main; return first(P(s, 'roi_thanh'), prep(s), m.gold >= 30 && m.rk < CAP ? P(s, 'hoc_vo') : null, m.gold < 30 ? P(s, 'lam_thue') : null, P(s, 'luyen_cong')); } },
    hoc_cong_phap: { pick(s) {   // tự học và nhờ chỉ điểm các công pháp hợp hệ, giữ tâm lực bằng điều tức
      const m = s.main; let tg = m.learn && learnable(s, m.learn) ? m.learn : null;
      if (!tg) { let bv = -1; for (const k in W.skills) { if (!learnable(s, k) || (m.prog && m.prog[k] == null && W.skills[k].dif > 2)) continue; const v = synMul(m, k) * (roleOf(k) === 'main' ? affOf(k, m.wtype) : 1) / diffOf(k); if (v > bv) { bv = v; tg = k; } } }
      if (mindNow(m) < 25 || bodyNow(m) < 20) return first(P(s, 'dieu_tuc'));
      let tch = null; if (tg) for (const id of TEACH) { const n_ = s.npcs[id]; if (n_.alive && n_.aff >= 15 && teachPower(s, n_, tg) > 0) { tch = id; break; } }
      return first(prep(s), tg && tch ? P(s, 'hoc_thay', tch) : null, tg ? P(s, 'tu_hoc', tg) : null, basePick(s));
    } },
    thong_minh: { pick(s) {  // dùng thông tin đã biết để chọn hướng
      const m = s.main, k = m.known; autoEquipS(s);
      if (k.assault_day && !s.flags.warned) { if (s.npcs.bo_dau.aff < 10 && m.gold >= 10) return first(P(s, 'ket_giao', 'bo_dau')); const w = P(s, 'canh_bao'); if (w) return w; }
      if (!k.assault_day && s.day % 2 === 0) return first(P(s, 'cai_bang'));
      if (k.secret_deal && k.secret_deal.val === true && !s.flags.exposed) return first(m.evidence < 3 ? P(s, 'tham_nha_mon') : P(s, 'vach_tran'), basePick(s));
      if (m.rk >= 3 && potCount(m) >= 4 && m.weapon >= 2 && winProb(s, Object.assign({}, believedBoss(m), { pad: 1.2 })) >= 0.85) return first(P(s, 'tap_kich_trai'), basePick(s));
      return basePick(s);
    } }
  };
  // ---------- BỘ CÔNG PHÁP: đánh giá, quên bớt công pháp làm yếu, đổi vũ khí cho hợp (dùng cho bot và có thể làm gợi ý cho người chơi)
  let HK_ON = true;
  function evalSkills(m, skills) {
    const mains = skills.filter(k => roleOf(k) === 'main').sort((a, b) => affOf(b, m.wtype) - affOf(a, m.wtype)).slice(0, equipSlots(m.rk)), pas = skills.filter(k => roleOf(k) !== 'main');
    const foes = [[{ rk: 4, skills: ['kim_chung'], weapon: 3, hf: 1 }, 2], [{ rk: Math.min(CAP, m.rk + 1), skills: [], weapon: 1 }, 1]];
    let v = 0;
    for (const [fo0, w] of foes) {   // so sánh mượt: tỉ lệ thời gian sống / thời gian hạ gục đối thủ (logarit), có tính tốc đánh, chí mạng, xuyên giáp, hút máu
      const me = statsOf(uOfMain(m, { skills: mains.concat(pas), hf: 1, hp: undefined })), fo = statsOf(fo0);
      const fxB = x => (x.fx || []).reduce((a, e) => a + (e.on === 'atk' && e.dmg ? e.dmg * e.k * 0.4 : 0), 0), fxD = y => (y.fx || []).reduce((a, e) => a + (e.on === 'def' && e.red ? e.red * e.k * 0.4 : 0), 0);
      const dps = (x, y) => Math.max(1, x.atk * (1 + fxB(x)) * (1 + x.crit * (x.critd - 1)) - y.def * (1 - x.pen)) * hitRate(x, y) * (x.spd / 100) * (1 - fxD(y));
      const dm = dps(me, fo), df = Math.max(0.2 * dps(fo, me), dps(fo, me) - me.ls * dm);   // hút máu của mình giảm sát thương ròng nhận vào
      v += w * Math.log((me.maxhp / df) / (fo.maxhp / dm));
    }
    return v;
  }
  function bestForget(s) {   // công pháp mà quên đi thì bộ còn lại mạnh hơn rõ rệt (xung khắc hoặc quá sức chứa)
    const m = s.main; if (m.skills.length < 2) return null;
    const cur = evalSkills(m, m.skills); let best = null, bv = cur + 0.04;
    for (const k of m.skills) { const rest = m.skills.filter(x => x !== k); if (roleOf(k) === 'main' && !rest.some(x => roleOf(x) === 'main')) continue; const v = evalSkills(m, rest); if (v > bv) { bv = v; best = k; } }
    return best;
  }
  const process_env_nofood = () => typeof process !== 'undefined' && process.env && process.env.NOFOOD === '1';
  function housekeeping(s) {
    const m = s.main; if (!m) return null;
    if (!s.pending && !m.fast && m.dan > 0 && (m.hungry > 0 || m.gold < W.misc.mealCost)) { const q = P(s, 'dung_dan', 'tichcoc'); if (q) return q; }   // hết tiền ăn thì dùng tích cốc đan
    if (!s.pending && !m.fast && !m.dan && m.gold < W.misc.mealCost * 4 && !process_env_nofood()) { const q = first(m.origin === 'mo_coi' ? P(s, 'xin_an') : null, P(s, 'lam_thue'), P(s, 'tho_ren'), P(s, 'xin_an')); if (q) return q; }   // sắp hết tiền ăn thì đi kiếm tiền trước, không để chết đói
    if (tiredNow(s) && !s.pending) { const q = P(s, 'dieu_tuc'); if (q) return q; }   // một trong hai thanh cạn thì nghỉ
    if (!s.pending && m.rk < CAP && m.pw >= capOf(m) - 0.5) { const q = pillPlan(s); if (q) return q; }   // đủ công lực thì cố gắng đột phá
    if (!HK_ON) return null;
    const sig = m.skills.join() + '|' + m.rk + '|' + m.wtype + '|' + m.weapon;
    if (m.hk === sig) return null;
    const mk_ = m.equip[0];
    if (mk_) { const cur = affOf(mk_, m.wtype); let bt = null, ba = cur + 0.25; for (const ty in W.weaponTypes) { const a = affOf(mk_, ty); if (a > ba) { ba = a; bt = ty; } } if (bt) { if (m.gold >= wcost(s) + 15) { const q = P(s, 'doi_loai', bt); if (q) return q; } return null; } }
    const k = bestForget(s); if (k) return P(s, 'quen_cong_phap', k);
    m.hk = sig; return null;
  }
  for (const id in PLANS) { const o = PLANS[id].pick; PLANS[id].pick = s => housekeeping(s) || o(s); }

  function focusPick(s, focus) {   // hướng riêng trong mô phỏng: tham ngộ một công pháp, hoặc điều tra / gặp một người
    if (!focus || !s.main) return null; const m = s.main;
    if (focus.type === 'skill') { if (m.skills.includes(focus.id) && (m.mastery[focus.id] || 0) < 100) return P(s, 'tham_ngo', focus.id); return null; }
    if (focus.type === 'npc') { if (!(m.inv || {})[focus.id]) return P(s, 'dieu_tra', focus.id) || P(s, 'gap_go', focus.id); return s.day % 2 === 0 ? P(s, 'gap_go', focus.id) : null; }
    return null;
  }
  function choose(s) {
    const p = s.pending, m = s.main;
    if (p.id === 'witness' || p.id === 'visit') return socChoose(s, p);
    if (p.id === 'hunt') return huntChoose(s, p);
    if (p.id === 'party') return 'cung_nhau';
    if (p.id === 'enc') { const e = ENC.find(x => x.id === p.enc); if (e.kind === 'good') return 'nhan'; const o = p.options.map(x => x.id); if (o.includes('uy_hiep') && uyChance(s, e.foe(s).rk) >= 0.6) return 'uy_hiep'; if (o.includes('tranh') && w.tier < 2) return 'tranh'; if (o.includes('hoa_giai') && m.gold >= e.pay + 5) return 'hoa_giai'; return m.rk >= 3 ? 'doi_pho' : 'chay'; }
    if (p.id === 'victory') { const n = s.npcs[p.npc]; if (n.aff <= -30 && (n.just || 0) < -0.3 && n.fac !== 'nha' && n.fac !== 'tlh' && !(RELS[p.npc] || []).some(r => r.t === 'huyet')) return 'giet'; if (p.plea === 'pay') return 'boi_thuong'; return 'tha'; }
    if (p.id === 'covet') { if (winProb(s, unitOf(s, p.npc)) >= 0.6) return 'doi_pho'; return m.gold >= p.price ? 'dang_cua' : 'giau_nghe'; }
    if (p.id === 'challenge') { const n = s.npcs[p.npc]; if (winProb(s, unitOf(s, p.npc)) >= 0.6) return 'nhan'; if (effDelta(s) > 0 && m.gold >= p.price) return 'nhun'; return effDelta(s) > 0 ? 'nhun' : 'tu_choi'; }
    if (p.id === 'extort') { if (p.options.some(o => o.id === 'uy_hiep') && uyChance(s, 2) >= 0.6) return 'uy_hiep'; if (p.options.some(o => o.id === 'tranh')) return 'tranh'; return m.gold >= (p.price || 80) ? 'tra_tien' : (m.rk >= 3 ? 'phan_khang' : 'bo_chay'); }
    if (p.id === 'assault') {
      if (powerRk(s) >= 3) { autoEquipS(s); if (winProb(s, Object.assign({}, believedBoss(m), { pad: 1.2 })) >= 0.6) return 'thach_dau'; return 'thu'; }
      return powerRk(s) >= 2 ? 'thu' : 'chay';
    }
  }

  for (const id in JOBS) { const o0 = A[id].hint; A[id].hint = s => { const r = jobRatios(s), J = JOBS[id], mul = jobMul(s, id), det = Object.keys(J.w).map(k => ({ atk: 'Công', def: 'Phòng ngự', spd: 'Nhanh nhẹn', charm: 'Mị lực', tal: 'Tư chất', bear: 'Phong thái', xin: 'Tâm pháp' })[k] + ' ×' + r[k].toFixed(2)).join(', '); return (o0 ? o0(s) + ' · ' : '') + 'Thu nhập theo ' + J.label + ' và Khí vận (' + det + '; Khí vận ×' + r.luck.toFixed(2) + '): hiện ×' + mul.toFixed(2) + ' so với mức gốc.'; }; }
  const E = { battlePower, armsOf, vigK, revealPower, combatStats, hitRate, fxText, teamFight, assistants, susOf, covOf, powerRatio, heatOf, SURGE_THR, huntS, defOf, DEF_N, allyList, prepMul, simRecent, quyenCost, knowLv, stashHere, interactMenu, peopleHere, coreOf, socS, bondOf, EX, itemName, chestView, isVital, trW, likeOf, memLine, daoOf, daoAdd, daoF, daoBase, histKnown, allyEnemy, socEnsure, invOf, facCompat, traitCompat, jobMul, jobRatios, JOBS, attend, skillPotency, capTier, maxMas, xinFa, pillName, shownRk, uyChance, pillPlan, chanceBreak, skillEffect, playerTags, tagFxMul, tagFxSum, tagRel, tagRelMain, loanMax, loanRate, mktLimit, infoPriceFor, infoAttitude, travelTo, vigorNeed, mindMax, mindNow, mindPer, bodyMax, bodyNow, vigorEf, applyVigor, profOf, tiredNow, learnable, diffOf, learnProg, teachPower, TEACH, evalSkills, bestForget, housekeeping, npcSyn, setHousekeeping: v => { HK_ON = !!v; }, powerRk, wname, roleOf, affOf, skMax, lvCap, lvThr, checkLv, skillPower, normEquip, wcost, MAIN_SLOTS, equipSlots, tamHai, wOf, relOf, synMul, profileOf, interList, passiveWeight, addCovet, defaultPath, simCost, fallback, focusPick, travelInfo, npcWhere, locOf, durOf, fmtH, fmtClock, effDelta, setShow, perceivedBy, menace, trade, mktPrice, mktInfo, mktParse, stockValue, wealthOf, stanceName, challengePrice, luckOf, luckWord, RELS, condF, charmOf, schAff, SUBN, capOf, tthr, priceOf, strengthOf, claimSimReward, W, newGame, listActions, doAction, resolvePending, choose, runSim, simCost, maxDepth, PLANS, A, statsOf, mainStats, fight, autoEquipS, refreshEquip, winProb, believedBoss, potCount, slotsOf, rnd, clone, forceScores, finish, endDay, startAssault, unitOf, learn };
  if (typeof module !== 'undefined' && module.exports) module.exports = E; else root.Engine = E;
})(typeof globalThis !== 'undefined' ? globalThis : this);
