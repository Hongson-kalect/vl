// Môi trường chạy demo trong Node, không trình duyệt (2026-12-22). Giả DOM tối thiểu: mọi phần tử là một proxy không làm gì.
// Dùng: const M = require('./moi_truong'); M.nap({ search: '?dd=1' }); rồi gọi hàm game. Mỗi lần chạy một tiến trình node riêng.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DEMO = path.resolve(__dirname, '../../demo');

function phanTu(ten) {
  const o = { tagName: (ten || 'div').toUpperCase(), style: {}, dataset: {}, children: [], childNodes: [], classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    innerHTML: '', textContent: '', value: '', checked: false, disabled: false, hidden: false, scrollTop: 0, offsetWidth: 800, offsetHeight: 600, clientWidth: 800, clientHeight: 600 };
  const q = {};
  const ham = { appendChild: c => { o.children.push(c); return c; }, removeChild: c => c, insertBefore: c => c, replaceChildren() {}, append() {}, prepend() {}, remove() {}, before() {}, after() {},
    setAttribute() {}, getAttribute() { return null; }, insertAdjacentHTML() {}, insertAdjacentElement: c => c, insertAdjacentText() {}, replaceWith() {}, toggleAttribute() {}, removeAttribute() {}, hasAttribute() { return false; }, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
    querySelector: k => q[k] || (q[k] = phanTu('div')), querySelectorAll: () => [], getElementsByTagName: () => [], getElementsByClassName: () => [], closest: () => null, matches: () => false, contains: () => false,
    getBoundingClientRect: () => ({ x: 0, y: 0, top: 0, left: 0, width: 800, height: 600, right: 800, bottom: 600 }), focus() {}, blur() {}, click() {}, scrollIntoView() {}, cloneNode() { return phanTu(ten); },
    getContext: () => new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => ({ data: [] })), set: (t, k, v) => { t[k] = v; return true; } }), toDataURL: () => 'data:,', play() { return Promise.resolve(); }, pause() {} };
  Object.assign(o, ham);
  let cha = null; Object.defineProperty(o, 'parentNode', { get: () => cha || (cha = phanTu('div')), set: v => { cha = v; } });
  Object.defineProperty(o, 'parentElement', { get: () => o.parentNode });
  o.firstChild = null; o.lastChild = null; o.nextSibling = null; o.previousSibling = null; o.firstElementChild = null; o.lastElementChild = null;
  return o;
}
const cache = {};
function nap(opt) {
  opt = opt || {};
  const g = globalThis, loi = [];
  const ls = {}; g.localStorage = { getItem: k => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; }, clear() { for (const k in ls) delete ls[k]; }, key: i => Object.keys(ls)[i], get length() { return Object.keys(ls).length; } };
  g.sessionStorage = g.localStorage;
  g.window = g; g.self = g; g.top = g; g.parent = g;
  // bộ kiểm: không ghi dd thì là bản 7 nước như trước khi Đại Dực thành mặc định (2026-12-30)
  { const q = opt.search || ''; opt = Object.assign({}, opt, { search: /[?&]dd=/.test(q) ? q : q ? q + '&dd=0' : '?dd=0' }); }
  g.location = { search: opt.search || '', hash: opt.hash || '', href: 'http://local/demo/index.html' + (opt.search || ''), pathname: '/demo/index.html', reload() {}, replace() {} };
  g.history = { replaceState() {}, pushState() {} };
  Object.defineProperty(g, 'navigator', { configurable: true, value: { userAgent: 'node', language: 'vi', clipboard: { writeText: () => Promise.resolve() } } });
  const byId = {};
  const sanSang = [];   // hàm chờ DOMContentLoaded: chạy sau khi nạp hết script, đúng như trình duyệt (trước 2026-12-23 bị bỏ qua, nên NPC không mua vật, không thuê phòng tu khi đo bằng Node)
  g.document = { readyState: 'loading', body: phanTu('body'), head: phanTu('head'), documentElement: phanTu('html'), title: '',
    getElementById: id => byId[id] || (byId[id] = phanTu('div')),
    _byId: byId, createElement: t => phanTu(t), createElementNS: (n, t) => phanTu(t), createTextNode: () => phanTu('text'), createDocumentFragment: () => phanTu('frag'),
    querySelector: () => phanTu('div'), querySelectorAll: () => [], getElementsByTagName: () => [], getElementsByClassName: () => [], addEventListener: (t, f) => { if (t === 'DOMContentLoaded') sanSang.push(f); }, removeEventListener() {}, hidden: false, fonts: { ready: Promise.resolve() } };
  g.addEventListener = (t, f) => { if (t === 'DOMContentLoaded') sanSang.push(f); }; g.removeEventListener = () => {}; g.postMessage = () => {}; g.dispatchEvent = () => true;
  g.requestAnimationFrame = () => 0; g.cancelAnimationFrame = () => {}; g.getComputedStyle = () => ({ getPropertyValue: () => '' });
  g.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
  g.Image = function () { return phanTu('img'); }; g.Audio = function () { return phanTu('audio'); };
  g.alert = () => {}; g.confirm = () => true; g.prompt = () => null; g.innerWidth = 1280; g.innerHeight = 800; g.devicePixelRatio = 1;
  g.ResizeObserver = g.MutationObserver = g.IntersectionObserver = function () { return { observe() {}, disconnect() {}, unobserve() {} }; };
  g.fetch = f => Promise.resolve({ ok: true, json: () => Promise.resolve({}), text: () => Promise.resolve('') });
  g.NodeFilter = { SHOW_TEXT: 4, SHOW_ELEMENT: 1, SHOW_ALL: 0xFFFFFFFF, FILTER_ACCEPT: 1, FILTER_REJECT: 2, FILTER_SKIP: 3 };
  g.document.createTreeWalker = () => ({ nextNode: () => null, currentNode: null });
  g.HTMLElement = function () {}; g.Element = g.HTMLElement; g.Node = g.HTMLElement; g.Event = function (t) { this.type = t; }; g.CustomEvent = g.Event;
  // hẹn giờ: chạy đồng bộ khi gọi M.xa(); mặc định giữ lại không chạy
  const hen = []; g.setTimeout = (f, ms) => { hen.push(f); return hen.length; }; g.clearTimeout = () => {}; g.setInterval = () => 0; g.clearInterval = () => {};
  const html = fs.readFileSync(path.join(DEMO, 'index.html'), 'utf8');
  // mọi thẻ <script> theo thứ tự trang: có src thì nạp file, không có thì chạy chữ bên trong (bỏ dòng document.write nạp bot)
  const the = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].map(m => { const sm = m[1].match(/src="([^"]+)"/); return sm ? { f: sm[1] } : { f: '(nội tuyến)', code: m[2] }; })
    .filter(t => !(opt.bo || []).some(r => r.test(t.f)) && !(t.code && /document\.write/.test(t.code)));
  for (const t of the) {
    let code = t.code;
    if (!code) { const p = path.join(DEMO, t.f.split('?')[0]); if (!fs.existsSync(p)) { loi.push({ f: t.f, e: 'không có file' }); continue; } code = cache[p] || (cache[p] = fs.readFileSync(p, 'utf8')); }
    if (opt.vet) process.stderr.write('> ' + t.f + '\n');
    try { vm.runInThisContext(code, { filename: t.f, timeout: opt.han || 20000 }); } catch (e) { loi.push({ f: t.f, e: String(e && e.message || e).slice(0, 200) }); }
  }
  if (!opt.khongSanSang) for (const f of sanSang) { try { f(new g.Event('DOMContentLoaded')); } catch (e) { loi.push({ f: 'DOMContentLoaded', e: String(e && e.message || e).slice(0, 200) }); } }
  return { loi, xa(n) { let k = 0; while (hen.length && k < (n || 1e4)) { const f = hen.shift(); try { f(); } catch (e) { loi.push({ f: 'hẹn', e: String(e.message || e).slice(0, 200) }); } k++; } return k; }, hen };
}
// Bắt đầu ván như bấm «Bắt đầu» ở màn chọn nhân vật; i = thứ tự làng (như DOL), null = làng theo hạt; hat = hạt ván, mặc định 1: đúng thế giới dựng sẵn, để mọi ca so được với số cũ.
function batDau(i, hat, xt, mn) {
  const ov = document.body.children.find(c => c.id === 'start');
  if (!ov) throw new Error('không thấy màn bắt đầu');
  VAN.ep = { hat: hat || 1, lang: i === null ? null : i || 0, xt, mn };
  try { ov.querySelector('#st_go').onclick(); } finally { VAN.ep = null; }
  return S.node;
}
module.exports = { nap, phanTu, batDau };
