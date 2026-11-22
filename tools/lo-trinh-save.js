// Bot dùng SAVE / LOAD: so sánh kết quả khi KHÔNG được tải lại với khi được tải lại (đúng luật của game: 5 điểm tự lưu gần nhất,
// 5 điểm lưu tay; bot lưu tay mỗi sáng). Cách chạy: node lo-trinh-save.js 100 [số_lần_tải_tối_đa]
// Lưu ý: game dùng số ngẫu nhiên theo ngày, nên tải lại rồi làm Y NHƯ CŨ sẽ ra Y KẾT QUẢ CŨ. Bot phải làm khác: đổi lựa chọn ở sự kiện đã giết nó,
// chạy mô phỏng sớm để biết mối nguy, giữ thêm bạc dự phòng.
const E = require(__dirname + '/../game/engine.js'), W = E.W, A = E.A, R = require('./lo-trinh.js');
const N = +process.argv[2] || 100, MAXL = +process.argv[3] || 10;
const GOOD = new Set(['anh_hung', 'thanh_qua', 'vuot_gioi', 'dep_trai', 'phu_giap']);

const deathKind = txt => /giấc ngủ|thích khách|đâm chết trong đêm/.test(txt) ? 'dem' : /ôn dịch|bệnh dịch/.test(txt) ? 'dich' : /hỏa hoạn/.test(txt) ? 'chay'
  : /Trương Đồ|Lý Tam Đao|đinh tuần|côn đồ|Quan Nhị|Mạc Phú|Lưu Bát/.test(txt) ? 'enc' : /thủ thành|truy binh|Quan Cuồng/.test(txt) ? 'assault' : /đói/.test(txt) ? 'doi' : 'other';

function choose(s, st) {   // lựa chọn mặc định của bot, nhưng bỏ những lựa chọn đã từng dẫn tới cái chết ở đúng sự kiện này
  const p = s.pending, key = `${p.id}:${p.enc || ''}:${s.day}`, def = E.choose(s), tried = st.avoid[key] || [];
  st.lastPend = { key, opt: def };
  if (!tried.includes(def)) return def;
  const alt = p.options.map(o => o.id).find(o => !tried.includes(o) && o !== 'tranh_sai'); st.lastPend.opt = alt || def; return alt || def;
}
const snap = (s, st) => ({ s: JSON.stringify(s), st: JSON.stringify(st) });
const restore = o => ({ s: JSON.parse(o.s), st: JSON.parse(o.st) });

function play(org, seed, maxLoads, chase) {
  let s = E.newGame(org, seed), st = { sim: {}, chat: {}, avoid: {} }; const auto = [], manual = []; let loads = 0, g = 0, lastDay = 0, chased = 0, deaths = 0; const kinds = {};
  const loadFor = deathDay => {   // chọn điểm lưu tay sớm hơn lúc chết ít nhất 2 ngày (để có thời gian chuẩn bị), không có thì điểm sớm nhất
    let pick = null; for (const o of manual) { if (o.day <= deathDay - 2) pick = o; } return pick || manual[0] || auto[0];
  };
  while (true) {
    while (!s.ended && g++ < 12000) {
      if (s.day !== lastDay) { lastDay = s.day; manual.push(Object.assign(snap(s, st), { day: s.day })); if (manual.length > 5) manual.shift(); }
      if (s.pending) { auto.push(Object.assign(snap(s, st), { day: s.day, pend: true })); if (auto.length > 5) auto.shift(); const o = choose(s, st); E.resolvePending(s, o); continue; }
      auto.push(Object.assign(snap(s, st), { day: s.day })); if (auto.length > 5) auto.shift();
      const p = R.route(s, st, () => {}) || ['luyen_cong', '4'], r = E.doAction(s, p[0], p[1]); if (r.err) E.fallback(s);
    }
    const id = s.ended ? s.ended.id : 'mac_dinh';
    if (id === 'chet') { deaths++; const kd = deathKind(s.log.filter(x => x.vis).slice(-1)[0].t); kinds[kd] = (kinds[kd] || 0) + 1; }
    const bad = id === 'chet' || (chase && !GOOD.has(id) && id !== 'binh_di' && id !== 'mac_dinh');
    if (!(bad || (chase && !GOOD.has(id))) || loads >= maxLoads) return { s, loads, id, deaths, kinds };
    // --- thua: tải lại và làm khác
    const last = s.log.filter(x => x.vis).slice(-1)[0].t, kind = id === 'chet' ? deathKind(last) : 'assault', deathDay = s.day, lp = st.lastPend;
    const stOld = st;
    const o = id === 'chet' ? loadFor(deathDay) : (auto.slice().reverse().find(a => a.pend) || loadFor(deathDay));
    if (!o) return { s, loads, id, deaths, kinds };
    ({ s, st } = restore(o)); loads++; g = 0; lastDay = 0;
    st.avoid = stOld.avoid;   // bot nhớ những lựa chọn đã thử (người chơi nhớ chuyện đã xảy ra)
    if ((kind === 'enc' || kind === 'assault' || id !== 'chet') && lp) (st.avoid[lp.key] = st.avoid[lp.key] || []).push(lp.opt);
    st.forceSim = true;                        // biết trước mối nguy bằng mô phỏng
    st.reserve = Math.min(120, (st.reserve || 0) + 40);   // giữ thêm bạc để né họa
    manual.length = 0; auto.length = 0;
  }
}

const mode = (org, maxLoads, chase) => {
  const c = {}, kindsAll = {}, dist = { '0': 0, '1': 0, '2': 0, '3-5': 0, '6+': 0 }, dd = { '0': 0, '1': 0, '2': 0, '3+': 0 }; let loads = 0, deaths = 0, maxL = 0;
  for (let i = 1; i <= N; i++) {
    const r = play(org, i * 7919 + 13, maxLoads, chase), g = GOOD.has(r.id) ? 'Tốt' : r.id === 'chet' ? 'Chết' : r.id === 'binh_di' ? 'Sống sót' : 'Khác';
    c[g] = (c[g] || 0) + 1; loads += r.loads; deaths += r.deaths; maxL = Math.max(maxL, r.loads);
    dist[r.loads === 0 ? '0' : r.loads === 1 ? '1' : r.loads === 2 ? '2' : r.loads <= 5 ? '3-5' : '6+']++; dd[r.deaths >= 3 ? '3+' : String(r.deaths)]++;
    for (const k in r.kinds) kindsAll[k] = (kindsAll[k] || 0) + r.kinds[k];
  }
  const pc = x => String(Math.round((c[x] || 0) / N * 100) + '%').padEnd(4), pd = (o, k) => Math.round(o[k] / N * 100) + '%';
  return `Kết cục cuối: Tốt ${pc('Tốt')} Sống sót ${pc('Sống sót')} Khác ${pc('Khác')} Chết ${pc('Chết')}
      Số lần chết ở thực tại: tổng ${deaths} (TB ${(deaths / N).toFixed(2)}/ván) | ván chết 0 lần ${pd(dd, '0')}, 1 lần ${pd(dd, '1')}, 2 lần ${pd(dd, '2')}, 3+ lần ${pd(dd, '3+')}
      Số lần load: tổng ${loads} (TB ${(loads / N).toFixed(2)}/ván, nhiều nhất ${maxL}) | ván load 0 lần ${pd(dist, '0')}, 1 ${pd(dist, '1')}, 2 ${pd(dist, '2')}, 3-5 ${pd(dist, '3-5')}, 6+ ${pd(dist, '6+')}
      Chết do: ${Object.entries(kindsAll).sort((x, y) => y[1] - x[1]).map(([k, v]) => ({ dem: 'thích khách đêm', dich: 'ôn dịch', chay: 'hỏa hoạn', enc: 'bị NPC ra tay', assault: 'công thành', doi: 'đói', other: 'khác' }[k] || k) + ' ' + v).join(', ') || 'không'}`;
};
console.log(`Bot lộ trình (Phô trương, mô phỏng mỗi 3 ngày), ${N} ván mỗi ô. Tải lại tối đa ${MAXL} lần mỗi ván.`);
const ONLY = process.argv[4], NOCHASE = process.argv[5] === 'khong-chase';
for (const [org, dn] of [['hao_mon', 'DỄ  '], ['dan_thuong', 'VỪA '], ['mo_coi', 'KHÓ ']]) {
  if (ONLY && ONLY !== org) continue;
  console.log(`\n${dn}${W.origins[org].name}`);
  console.log('  Không tải lại                    | ' + mode(org, 0, false));
  console.log(`  Tải lại khi chết (tối đa ${String(MAXL).padEnd(2)})     | ` + mode(org, MAXL, false));
  if (!NOCHASE) console.log(`  Tải lại cả khi kết cục không tốt | ` + mode(org, MAXL, true));
}
