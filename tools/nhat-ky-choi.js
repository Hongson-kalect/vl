// Ghi lại CHI TIẾT một ván bot chơi theo "lộ trình trải nghiệm" thành file Markdown (từng việc, giờ, địa điểm, kết quả, sự kiện, mô phỏng, lý do).
// Cách chạy: node nhat-ky-choi.js <mã_xuất_thân> [seed] [tên_file]    ví dụ: node nhat-ky-choi.js dan_thuong 4
// Không truyền seed thì tự tìm seed đầu tiên có kết cục "Tốt" (với khất cái: kết cục "Sống sót").
const fs = require('fs'), path = require('path');
const E = require(__dirname + '/../game/engine.js'), W = E.W, A = E.A, R = require('./lo-trinh.js');
const ORG = process.argv[2] || 'dan_thuong';
const seedOf = i => i * 7919 + 13;
const GOODSET = new Set(['anh_hung', 'thanh_qua', 'vuot_gioi', 'dep_trai', 'phu_giap']);

function fmtH(t) { const x = Math.round(t * 60); return String(Math.floor(x / 60) % 24).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); }
const locName = id => (W.locations.find(l => l.id === id) || { name: id }).name;
function fmtInfo(key, val) {
  if (key.startsWith('mkt_')) { const p = E.mktParse(val); return `${p.up ? 'tăng vọt +' : 'sụt −'}${p.pct}% quanh ngày ${p.day} (bắt đầu từ ngày ${p.from})`; }
  if (key === 'secret_deal') return val ? 'CÓ thông đồng' : 'KHÔNG thông đồng'; if (key === 'informant') return W.npcs.find(n => n.id === val).name;
  if (key === 'boss_skill') return W.skills[val].name; if (key === 'boss_cond') return W.condNames[val]; return `khoảng ngày ${val}`;
}
function statusLine(s) {
  const m = s.main, R_ = W.realms[m.rk], need = m.rk >= W.cap ? R_.need : E.capOf(m);
  const sk = m.skills.map(k => `${W.skills[k].name} (tầng ${(m.lv || {})[k] || 0}/${E.skMax(k)}${m.equip.includes(k) ? ', đang trang bị' : E.roleOf(k) === 'main' ? '' : ', bị động'})`).join('; ') || 'chưa có';
  return `**${R_.name} — ${E.SUBN[m.sub || 0]}** (công lực ${Math.round(m.pw)}/${Math.round(need)}) · HP ${Math.round(m.hp)}/${Math.round(E.mainStats(s).maxhp)} · Bạc ${m.gold} · Tâm lực ${Math.round(E.mindNow(m))} · Thể lực ${Math.round(E.bodyNow(m))} · Thể hiện "${W.showNames[m.show || 0]}" · Đan dược ${E.potCount(m)} · Vũ khí ${E.wname(m.wtype, m.weapon)}\n  - Công pháp: ${sk}`;
}
const chips = d => [['Công lực', d.pw], ['Khí vận', d.luck], ['HP', d.hp], ['Bạc', d.gold], ['Đan dược', d.pot], ['Quặng', d.ore], ['Thuần thục', d.mas]].filter(x => x[1] && Math.abs(x[1]) >= 0.05).map(x => `${x[0]} ${x[1] > 0 ? '+' : ''}${Math.abs(x[1]) < 10 && x[1] % 1 ? x[1].toFixed(1) : Math.round(x[1])}`).join(', ');
const showLines = (lines) => lines.filter(l => l.kind !== 'upkeep' && l.kind !== 'flavor');

function play(org, seed) {
  const s = E.newGame(org, seed), st = { sim: {}, chat: {} }, out = [], o = W.origins[org]; let lastDay = 0, g = 0, sims = 0, acts = 0;
  out.push(`# Nhật ký chơi mẫu: ${o.name} (mức ${o.diff})`);
  out.push(`\nBot chơi đúng theo **lộ trình trải nghiệm** (xem \`lo-trinh.md\`), seed \`${seed}\`. Mỗi việc ghi: giờ bắt đầu, địa điểm, việc làm, kết quả (kèm thay đổi chỉ số) và **lý do** bot chọn việc đó. Sự kiện bất ngờ ghi riêng, mô phỏng ghi kèm tin thu được và phần thưởng đã chọn.`);
  out.push(`\n**Xuất thân:** ${o.desc}\n\n**Thế giới ván này (chỉ để đối chiếu, người chơi không biết trước):** công thành ngày ${s.sched.assault}; ôn dịch ngày ${s.haz.dich}; côn đồ đòi tiền ngày ${s.haz.tong}; lâu la lùng sục ngày ${s.haz.laula}; thích khách đêm ngày ${s.haz.dem}; hỏa hoạn ngày ${s.haz.chay}; huyện lệnh ${s.bandit.deal || s.sched.dealRoll < 0.25 + (s.city.corruption - 35) / 100 ? 'có khả năng' : 'không'} thông đồng với sơn trại (thỏa thuận ngày ${s.sched.deal}).`);
  st.hook = h => {
    sims++; const rp = h.rp, rewards = rp.rewards.map((x, i) => `${i === h.rw.i ? '**→ ' : ''}${x.label}${i === h.rw.i ? '**' : ''}`).join(' | ');
    out.push(`- **MÔ PHỎNG** (hướng "${W.planList.find(p => p.id === h.plan).name}", sâu ${rp.depth} ngày, giá ${h.cost} bạc) — *Lý do: bot tự cân nhắc, giá trị ước tính của những tin chưa biết (né họa, đầu cơ, bán) khoảng ${h.ev} bạc so với giá ${h.cost} bạc, và còn đủ bạc dự phòng (${h.reserve} bạc) để né mối nguy; hướng ${h.plan === 'tham_do' ? 'dò la vì chưa biết đủ tin chính' : 'tu luyện vì đã biết các tin chính'}. Mô phỏng không tốn ngày, chỉ tốn bạc và không còn thưởng bạc.*`);
    out.push(`  - Diễn biến trong mô phỏng: ${rp.died ? '**nhân vật chết**' : `chạy ${rp.days} ngày`}${rp.vEnding ? `, kết cục ở trấn "${W.endings[rp.vEnding].title}"` : rp.ending ? `, kết thúc sớm "${W.endings[rp.ending].title}"` : ''}; cảnh giới ${W.realms[rp.summary.rk0].name} → ${W.realms[rp.summary.rk1].name}, công lực +${rp.summary.pw}, bạc ${rp.summary.gold >= 0 ? '+' : ''}${rp.summary.gold}.`);
    out.push(`  - Tin thu được (luôn đúng sự thật): ${rp.reveals.length ? rp.reveals.map(x => `${W.infoLabels[x.key]} = ${fmtInfo(x.key, x.val)}`).join('; ') : 'không nắm được tin chắc chắn nào lần này'}.`);
    out.push(`  - Các phần thưởng để chọn một: ${rewards}`);
  };
  const log = (d, t) => out.push(`- **${t.startsWith('THỂ HIỆN') ? 'Thể hiện thực lực' : 'Ghi chú'}:** ${t.replace(/^THỂ HIỆN: /, '')}`);
  out.push(`\n## Trạng thái ban đầu\n\n- ${statusLine(s)}`);
  while (!s.ended && g++ < 6000) {
    if (s.day !== lastDay) { out.push(`\n## Ngày ${s.day} (bắt đầu 06:00)\n\n- Trạng thái: ${statusLine(s)}`); lastDay = s.day; }
    if (s.pending) {
      const p = s.pending, opt = E.choose(s), lab = (p.options.find(x => x.id === opt) || {}).label;
      out.push(`- **SỰ KIỆN** (${p.id}): ${p.text}`); out.push(`  - Các lựa chọn: ${p.options.map(x => x.label).join(' | ')}`); out.push(`  - **Bot chọn:** ${lab}`);
      E.resolvePending(s, opt); for (const l of showLines(s.report.lines)) out.push(`  - ${l.kind === 'world' ? '(thế giới) ' : ''}${l.t}`); continue;
    }
    const p = R.route(s, st, log) || ['luyen_cong', '4', 'Không còn việc gấp: luyện công.'], t0 = s.t, loc0 = s.main.loc || 'nha', a = A[p[0]], name = a.name + (p[1] ? ' — ' + (a.argLabel ? a.argLabel(p[1], s) : p[1]) : '');
    const r = E.doAction(s, p[0], p[1]); if (r.err) { E.fallback(s); out.push(`- (không làm được "${name}": ${r.err}; bot chuyển sang nghỉ/luyện công)`); continue; }
    acts++; const rep = s.report, ch = chips(rep.delta || {});
    out.push(`- **${fmtH(t0)}** [${locName(loc0)}] **${name}** — *Lý do: ${p[2] || 'việc mặc định'}*`);
    for (const l of showLines(rep.lines)) out.push(`  - ${l.kind === 'world' ? '(thế giới) ' : l.kind === 'travel' ? '(đi lại) ' : ''}${l.t}`);
    if (ch) out.push(`  - *Thay đổi: ${ch}*`);
  }
  out.push(`\n---\n\n## Kết thúc ngày ${s.ended ? s.ended.day : s.day}\n\n**${s.ended ? s.ended.title : 'Chưa kết thúc'}** — ${s.ended ? s.ended.desc : ''}\n\n- Trạng thái cuối: ${statusLine(s)}\n- Tổng kết: ${acts} việc đã làm, ${sims} lần mô phỏng.`);
  return { md: out.join('\n') + '\n', ended: s.ended, s };
}

if (require.main === module) {
  let seed = process.argv[3] ? +process.argv[3] : null, res;
  if (seed == null) { const want = ORG === 'mo_coi' ? (id => id === 'binh_di') : (id => GOODSET.has(id)); for (let i = 1; i <= 80; i++) { const r = play(ORG, seedOf(i)); if (r.ended && want(r.ended.id) && r.ended.day >= 24) { seed = seedOf(i); res = r; break; } } if (!res) { seed = seedOf(1); res = play(ORG, seed); } } else res = play(ORG, seed);
  const dir = path.resolve(__dirname + '/../nhat-ky-choi-mau'); fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, (process.argv[4] || ({ dan_thuong: 'vua-con-tho-ren', hao_mon: 'de-hao-mon', mo_coi: 'kho-khat-cai' }[ORG] || ORG)) + '.md');
  fs.writeFileSync(file, res.md); console.log('Đã ghi', file, '| kết cục:', res.ended ? res.ended.title + ' (ngày ' + res.ended.day + ')' : '?', '| số dòng:', res.md.split('\n').length);
}
module.exports = { play };
