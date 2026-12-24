// x34_sinh_luoi_m4.js: sinh bộ mẫu lưới có lời giải phủ kín cho trò M4 «Nối điểm màu» (the_gioi/185 §3.3), ghi vào tro.M4.mau / mau_thu của the_gioi/du_lieu/thu_thach.json.
// Cách sinh: đường đi qua mọi ô (xáo bằng «backbite») rồi cắt năm đoạn; mỗi đoạn ≥ 3 ô, hai đầu không nằm kề nhau, mẫu không trùng. Hạt cố định: chạy lại ra y như cũ.
// Mỗi mẫu là một chuỗi năm đường cách nhau bằng dấu cách, mỗi ký tự một ô (cơ số 36, ô = hàng × n + cột). Chạy: node tools/he/x34_sinh_luoi_m4.js rồi node tools/he/x01_xuat_data_he.js
'use strict';
const fs = require('fs'), path = require('path');
const F = path.resolve(__dirname, '../../the_gioi/du_lieu/thu_thach.json');
let v = 20261224; const r = () => { v = (v * 48271) % 2147483647; return v / 2147483647; }, ng = n => Math.floor(r() * n);
const ke = (a, b, n) => Math.abs((a % n) - (b % n)) + Math.abs(Math.floor(a / n) - Math.floor(b / n));
function duongKin(n) {
  const p = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p.push(i * n + (i % 2 ? n - 1 - j : j));
  for (let k = 0; k < 4000; k++) {
    if (r() < 0.5) p.reverse();
    const d = p[0], ds = [d - n, d + n, d % n ? d - 1 : -1, d % n < n - 1 ? d + 1 : -1].filter(x => x >= 0 && x < n * n && x !== p[1]);
    if (!ds.length) continue; const i = p.indexOf(ds[ng(ds.length)]); p.splice(0, i, ...p.slice(0, i).reverse());
  }
  return p;
}
function mau(n) {
  for (;;) {
    const p = duongKin(n), dai = [3, 3, 3, 3, 3]; for (let i = 15; i < n * n; i++) dai[ng(5)]++;
    let a = 0; const ds = dai.map(l => p.slice(a, (a += l)));
    if (ds.every(d => ke(d[0], d[d.length - 1], n) >= 2 && d.length <= n * n / 2)) return ds.map(d => d.map(x => x.toString(36)).join('')).join(' ');
  }
}
const da = new Set(), bo = (n, so) => { const L = []; while (L.length < so) { const m = mau(n); if (!da.has(m)) { da.add(m); L.push(m); } } return L; };
const kq = { mau: { 5: bo(5, 12), 6: bo(6, 8) }, mau_thu: { 5: bo(5, 2) } };
let s = fs.readFileSync(F, 'utf8'); const j = JSON.parse(s); Object.assign(j.tro.M4, kq);
// giữ nguyên cách trình bày của file: chỉ thay phần mẫu của M4
const dong = o => '{ ' + Object.keys(o).map(k => `"${k}": [\n        ` + o[k].map(x => JSON.stringify(x)).join(',\n        ') + ']').join(',\n      ') + ' }';
s = s.replace(/"mau": (\{[\s\S]*?\}|null),\s*"mau_thu": (\{[\s\S]*?\}|null)/, () => `"mau": ${dong(kq.mau)},\n      "mau_thu": ${dong(kq.mau_thu)}`);
JSON.parse(s); fs.writeFileSync(F, s); console.log('M4: 12 mẫu 5×5, 8 mẫu 6×6, 2 mẫu thử');
