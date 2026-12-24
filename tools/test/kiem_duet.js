// Chạy mọi ca kiểm (chức năng đúng / sai; số liệu cân bằng ghi riêng ở test_case/so_lieu_tinh_chinh.md) không cần trình duyệt (2026-12-22). Dùng: node tools/test/kiem_duet.js [--nhanh]
// Mỗi ca một tiến trình node sạch; chạy song song tối đa 6 ca, không quá nửa số nhân. In bảng tóm tắt và ghi tools/test/ket_qua.json.
'use strict';
const { spawn } = require('child_process'), path = require('path'), fs = require('fs'), os = require('os');
const NHANH = process.argv.includes('--nhanh');
const CA = [['dot69', '?dd=1', '0'], ['dot69', '', '3'], ['dot69tat', '?dd=1&cm=0&pb=0', '0'], ['chandung', '?dd=1', '0'], ['chandung', '', '12'], ['dot65b', '?dd=1', '0'], ['dot65b', '', '3'], ['dot65tat', '?dd=1&pb=0', '0'], ['dot67lang', '?dd=1', '2', '10'], ['dot67', '?dd=1', '0'], ['dot67', '', '3'], ['dot67', '?dd=1&mn=0', '0'], ['dot64', '?dd=1', '0'], ['dot64', '', '3'], ['dot64tat', '?dd=1&cm=0', '0'], ['dot63', '?dd=1', '0'], ['dot63', '', '3'], ['dot63tat', '?dd=1&dc=0', '0'], ['dot68', '?dd=1', '0'], ['dot68', '', '3'], ['dot68', '?dd=1&mo=0', '0'], ['dot62', '?dd=1', '0'], ['dot62', '', '3'], ['dot62tat', '?dd=1&mpt=0', '0'], ['dot310', '?dd=1', '0'], ['dot310', '', '3'], ['dot310', '?dd=1&st=0', '0'], ['dot66', '?dd=1', '0'], ['dot66', '', '3'], ['dot38', '?dd=1', '0'], ['dot38', '', '3'], ['dot38tat', '?dd=1&cp2=0', '0'], ['dot39', '?dd=1', '0'], ['dot39', '', '3'], ['dot39', '?dd=1&kin=0', '0'], ['dot61', '?dd=1', '0'], ['dot61', '', '3'], ['dot65', '?dd=1', '0'], ['dot65', '', '3'], ['dot65', '?dd=1&pb=1', '0'], ['dot37', '?dd=1', '0'], ['dot37', '', '3'], ['dot35', '?dd=1', '0'], ['dot35', '', '3'], ['dot36', '?dd=1', '0'], ['dot36', '', '3'], ['dot36tat', '?dd=1&mt=0&cong=0', '0'], ['dot34c', '?dd=1', '0'], ['dot34c', '', '3'], ['dot34b', '?dd=1', '0'], ['dot34b', '', '3'], ['dot34', '?dd=1', '0'], ['dot34', '', '3'], ['dot33', '?dd=1', '0'], ['dot33', '', '3'], ['dot32', '?dd=1', '0'], ['dot32', '', '3'], ['dot31', '?dd=1', '0'], ['dot31', '', '3'], ['dot23', '?dd=1', '0'], ['dot23', '', '3'], ['dot22', '?dd=1', '0'], ['dot22', '', '3'], ['dot21', '?dd=1', '0'], ['dot21', '', '3'], ['dot17', '?dd=1', '0'], ['dot17', '', '3'], ['dot16', '?dd=1', '0'], ['dot16', '', '3'], ['dot15', '?dd=1', '0'], ['dot15', '', '3'], ['dot14', '?dd=1', '0'], ['dot14', '', '3'], ['dot13', '?dd=1', '0'], ['dot13', '', '3'], ['viecthue', '?dd=1', '0'], ['viecthue', '', '3'], ['kiembac', '?dd=1', '0'], ['kiembac', '', '3'], ['dot12', '?dd=1', '0'], ['dot12', '', '3'], ['dot11', '?dd=1', '0'], ['dot11', '', '3'], ['dot08', '?dd=1', '0'], ['dot06', '?dd=1', '0'], ['dot05', '?dd=1', '0'], ['dot04', '?dd=1', '0'], ['dot03', '?dd=1', '0'], ['dot03', '?dd=1', '2'], ['nen', '?dd=1'], ['nen', ''], ['batbien', '?dd=1', '0', '24'], ['batbien', '', '12', '12'], ['ban_do'], ['ban_do_cu'], ['k3'], ['k3_dem'], ['k3b'], ['k3b_that'], ['w3a'], ['khuon'], ['luu3', '?dd=1', '0'], ['luu3', '', '12'], ['su_kien', '?dd=1', '0', 'dau', '0', '340', '8'], ['su_kien', '', '12', 'cuoi', '0', '340', '8'], ['chien', '?dd=1', '0', '6'], ['chien', '', '12', '9'], ['tu_hanh', '?dd=1', '0'], ['npc_ng', '?dd=1', '0'], ['npc_ng', '', '12'], ['cong', '?dd=1', '0'], ['cong', '', '12'], ['ts_tl', '?dd=1', '0'], ['ts_tl', '', '12'],
  ...(NHANH ? [['tatdinh', '?dd=1', '0']] : [0, 1, 2, 3].map(i => ['tatdinh', '?dd=1', String(i)]).concat([12, 31, 40, 5].map(i => ['tatdinh', '', String(i)])))];
const chay = a => new Promise(ok => {
  const t0 = Date.now(), p = spawn(process.execPath, [path.join(__dirname, 'ca.js'), ...a], { cwd: path.join(__dirname, '../..') });
  let o = ''; p.stdout.on('data', d => { o += d; }); p.stderr.on('data', () => {});
  const han = setTimeout(() => p.kill('SIGKILL'), 600000);
  p.on('close', () => { clearTimeout(han); const l = o.split('\n').find(x => x.startsWith('{')); let r; try { r = JSON.parse(l); } catch (e) { r = { ca: a.join(' '), dat: false, y: [], loi: ['không đọc được kết quả: ' + o.slice(0, 200)] }; } r.giay = Math.round((Date.now() - t0) / 1000); ok(r); });
});
(async () => {
  let cu = {}; try { cu = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(__dirname, 'ket_qua.json'), 'utf8')).kq.map(r => [r.ca, +r.giay || 0])); } catch (e) { /* chưa có lần chạy trước */ }
  const lau = a => { const g = cu[a.join(' ')]; return g == null ? 1e9 : g; }, kq = [], hang = CA.slice().sort((a, b) => lau(b) - lau(a)) /* ca lâu chạy trước để không phải chờ một ca dài ở cuối */, so = Math.max(1, Math.min(6, Math.floor(os.cpus().length / 2)));
  await Promise.all(Array.from({ length: so }, async () => { while (hang.length) { const a = hang.shift(); kq.push(await chay(a)); } }));
  kq.sort((a, b) => CA.findIndex(c => c.join(' ') === a.ca) - CA.findIndex(c => c.join(' ') === b.ca));
  for (const r of kq) {
    console.log(`${r.dat ? 'ĐẠT ' : 'LỖI '} ${r.ca} (${r.giay} s)`);
    for (const x of r.y) if (!x.dat || process.argv.includes('--du')) console.log(`   ${x.dat ? '✓' : '✗'} ${x.ten}${x.co !== undefined ? ': ' + x.co : ''}${x.can !== undefined ? ' (cần ' + x.can + ')' : ''}`);
    for (const l of r.loi) console.log('   ! ' + l.split('\n')[0]);
  }
  const dat = kq.filter(r => r.dat).length; console.log(`\n${dat}/${kq.length} ca đạt`);
  fs.writeFileSync(path.join(__dirname, 'ket_qua.json'), JSON.stringify({ luc: new Date().toISOString(), kq }, null, 1));
  const cc = require('./kiem_co_che')(); cc.loi.forEach(x => console.log('   ✗ ' + x)); console.log(cc.loi.length ? 'LỖI  CO-CHE-GAME.md chưa cập nhật (' + cc.loi.length + ')' : 'ĐẠT  CO-CHE-GAME.md');
  process.exit(dat === kq.length && !cc.loi.length ? 0 : 1);
})();
