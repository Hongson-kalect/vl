// Kiểm kho lưu (demo/kho_luu.js) trong Edge / Chrome thật, không giao diện, hồ sơ tạm: nơi localStorage có giới hạn ≈ 5 triệu ký tự (khung trình duyệt của app thì không).
// Chạy: node tools/test/kho_luu_that.mjs   (tự mở server tạm cho demo/). Cần demo/hat/nam_10.json.
import { spawn } from 'node:child_process'; import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const GOC = path.resolve(import.meta.dirname, '../../demo'), NG = (process.env.TRINH_DUYET ? [process.env.TRINH_DUYET] : []).concat(['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium']).find(f => fs.existsSync(f));
if (!NG) { console.log('không thấy Chrome / Edge'); process.exit(2); }
const LOAI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const sv = http.createServer((q, r) => { const f = path.join(GOC, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': LOAI[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
await new Promise(ok => sv.listen(0, '127.0.0.1', ok)); const URL0 = `http://127.0.0.1:${sv.address().port}/index.html?dd=1`;
const hs = fs.mkdtempSync(path.join(os.tmpdir(), 'kho_')), td = spawn(NG, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + hs, 'about:blank'], { stdio: 'ignore' });
const cho = ms => new Promise(ok => setTimeout(ok, ms)), Y = []; const y = (ten, dat, co) => { Y.push(!!dat); console.log((dat ? '✓ ' : '✗ ') + ten + (co === undefined ? '' : ' · ' + JSON.stringify(co))); };
try {
  let cong; for (let i = 0; i < 100 && !cong; i++) { await cho(100); try { cong = fs.readFileSync(path.join(hs, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { } }
  const moTab = async () => {
    const t = await (await fetch(`http://127.0.0.1:${cong}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(ok => ws.onopen = ok);
    let id = 0; const doi = {}; let nap; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { doi[m.id](m); delete doi[m.id]; } else if (m.method === 'Page.loadEventFired' && nap) nap(); };
    const goi = (method, params) => new Promise(ok => { doi[++id] = ok; ws.send(JSON.stringify({ id, method, params })); }); await goi('Page.enable');
    return { di: async u => { const p = new Promise(ok => nap = ok); await goi('Page.navigate', { url: u }); await p; }, cho: () => new Promise(ok => nap = ok),
      js: async s => { const r = (await goi('Runtime.evaluate', { expression: `(async()=>{${s}})()`, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description); return r.result.value; } };
  };
  const A = await moTab(); await A.di(URL0);
  const cu = await A.js(`const j=JSON.stringify((await (await fetch('hat/nam_10.json')).json()).save); await KLU.san; const kq=[]; for(const s of ['auto','1','2']) try{localStorage.setItem(LUU.key(s),j);kq.push(1)}catch(e){kq.push(0)} return kq;`);
  y('cách cũ: 3 ô năm 10 không vừa localStorage', cu.join() === '1,1,0', cu);
  await A.di(URL0); let r = await A.js(`await KLU.san; return {lop:KLU.lop,chuyen:KLU.chuyen,ls:Object.keys(localStorage).filter(k=>k.includes('save')).length,ngay:['auto','1','2'].map(s=>(LUU.info(s)||{}).ngay||0)}`);
  y('mở lại trang: 2 ô cũ sang IndexedDB, localStorage trống', r.lop === 'indexedDB' && r.chuyen === 2 && r.ls === 0 && r.ngay.join() === '3601,3601,0', r);
  r = await A.js(`document.querySelector('#st_cont').click(); const kq=[]; for(const [s,b] of [['1',1111],['2',2222],['auto',3333]]){S.bac=b;kq.push(LUU.save(s));} await LUU.xong(); return kq`); y('ghi cả 3 ô năm 10', r.every(x => x), r);
  await A.di(URL0); r = await A.js(`await KLU.san; const kq=[]; for(const s of ['1','2','auto']){kq.push(LUU.load(s)&&S.bac)} return {kq,n:NPCS.length,ngay:S.ngay}`); y('mở lại trang, tải đúng từng ô', r.kq.join() === '1111,2222,3333', r);
  const B = await moTab(); await B.di(URL0); await B.js(`await KLU.san; return 1`); await A.js(`S.bac=4444;LUU.save('1');await LUU.xong();return 1`); await cho(1000);
  r = await B.js(`return JSON.parse(KLU.doc(LUU.key('1'))).S.bac`); y('tab thứ hai thấy bản tab kia vừa lưu', r === 4444, r);
  r = await A.js(`const p=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(){throw new DOMException('x','QuotaExceededError')};S.bac=9;LUU.save('1');await LUU.xong();IDBObjectStore.prototype.put=p;return {bac:JSON.parse(KLU.doc(LUU.key('1'))).S.bac,bao:document.getElementById('luu_msg').textContent}`); y('ghi hỏng: báo lỗi, giữ bản cũ', r.bac === 4444 && /Không lưu được/.test(r.bao), r);
  r = await A.js(`const db=await new Promise(ok=>{const q=indexedDB.open('thanhha_luu',1);q.onsuccess=()=>ok(q.result)});await new Promise(ok=>{const t=db.transaction('o','readwrite');t.objectStore('o').put({v:1,gz:new ArrayBuffer(9)},LUU.key('2'));t.oncomplete=ok});db.close();return 1`);
  await A.di(URL0); r = await A.js(`await KLU.san; return {i:LUU.info('2'),t:LUU.load('2'),o1:(LUU.info('1')||{}).ngay}`); y('ô hỏng trên đĩa: báo «hỏng», ô khác vẫn đọc được', r.i && r.i.bad === 'hỏng' && r.t === false && r.o1 === 3601, r);
  await A.js(`localStorage.setItem(LUU.key('2'),JSON.stringify({v:1,t:Date.now()+1e6,ngay:77,S:{},NPCS:[]}));localStorage.setItem(LUU.key('1'),JSON.stringify({v:1,t:1,ngay:5,S:{},NPCS:[]}));return 1`);
  await A.di(URL0); r = await A.js(`await KLU.san; return ['1','2'].map(s=>LUU.info(s).ngay).concat(!!localStorage.getItem(LUU.key('1')))`); y('ô cũ mới hơn thì thay, cũ hơn thì không đè', r.join() === '3601,77,true', r);
} finally { td.kill(); sv.close(); await cho(800); try { fs.rmSync(hs, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { } }
console.log(Y.every(Boolean) ? 'ĐẠT ' + Y.length + '/' + Y.length : 'TRƯỢT ' + Y.filter(x => !x).length); process.exit(Y.every(Boolean) ? 0 : 1);
