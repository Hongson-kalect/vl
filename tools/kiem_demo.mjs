// Kiểm demo không cần trình duyệt có giao diện: node tools/kiem_demo.mjs ["query"] ["biểu thức JS"] [giây]
// Mặc định chạy bot và in window.BOT_KQ. In thêm mọi lỗi JS. Mã thoát 1 nếu có lỗi hoặc hết giờ.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { spawn } from 'node:child_process';
const query = process.argv[2] || 'bot=7&kieu=khon&ngay=60&buoc=1200&tre=1';
const expr = process.argv[3] || 'window.BOT_KQ', giay = +(process.argv[4] || 240);
const root = path.resolve(import.meta.dirname, '../demo');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(f => fs.existsSync(f));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kiem-'));
const br = spawn(exe, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', 'about:blank']);
const wsUrl = await new Promise(ok => br.stderr.on('data', d => { const m = String(d).match(/ws:\/\/\S+/); if (m) ok(m[0]); }));
const ws = new WebSocket(wsUrl); await new Promise(ok => ws.onopen = ok);
let id = 0; const cho = new Map(), loi = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id) { cho.get(m.id)?.(m.result || {}); return; }
  if (m.method === 'Runtime.exceptionThrown') loi.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') loi.push(m.params.args.map(a => a.value || a.description).join(' '));
};
const goi = (method, params = {}, sessionId) => new Promise(ok => { cho.set(++id, ok); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const { targetId } = await goi('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await goi('Target.attachToTarget', { targetId, flatten: true });
await goi('Runtime.enable', {}, sessionId); await goi('Page.enable', {}, sessionId);
await goi('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/index.html?${query}` }, sessionId);
let kq; const t0 = Date.now();
while (Date.now() - t0 < giay * 1000) {
  await new Promise(ok => setTimeout(ok, 2000));
  const r = await goi('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId);
  if (r.result?.value !== undefined && r.result.value !== null) { kq = r.result.value; break; }
}
console.log('KET_QUA', (JSON.stringify(kq) ?? 'HET_GIO').slice(0, 3000));
console.log('LOI_JS', loi.length, loi.slice(0, 8).join('\n').slice(0, 2000));
br.kill(); srv.close(); process.exit(kq === undefined || loi.length || kq?.loi?.length ? 1 : 0);
