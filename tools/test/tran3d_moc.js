// Mốc thời gian của động tác cho luật trận 3D (the_gioi/181 Đ1). Nạp kho động tác thật (xuong2_dong.js + dong_tac.json) trong Node bằng DOM giả,
// rút ra { cham, dai, giu, lap } rồi ghi thu_tran_3d/xuong2n/moc_dong_tac.js. Trang trận trong trình duyệt đọc thẳng DONG, không dùng file này.
// Sửa động tác xong thì chạy lại: node tools/test/tran3d_moc.js   (ca «tran3d» báo khi file cũ hơn kho động tác)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const GOC = path.join(__dirname, '../../thu_tran_3d'), RA = path.join(GOC, 'xuong2n/moc_dong_tac.js');
// vật giả: gọi gì, đọc gì cũng được
const gia = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () { for (let i = 0; i < 4; i++) yield gia(); } : k === 'then' ? undefined : k in t ? t[k] : (t[k] = gia()), set: (t, k, v) => { t[k] = v; return true; }, apply: () => gia(), construct: () => gia() });
function khoDong(them) {
  const c = { console, Math, JSON, Object, document: gia(), location: { search: '' }, localStorage: { getItem: () => null, setItem() {} }, addEventListener() {}, URLSearchParams,
    XMLHttpRequest: class { open(m, u) { this.u = u; } send() { this.status = 200; this.responseText = fs.readFileSync(path.join(GOC, this.u), 'utf8'); } } };
  c.window = c; vm.createContext(c);
  for (const f of ['xuong2n/cau_hinh.js', 'xuong2n/di_chuyen.js', 'xuong2n/lop.js', 'xuong2n/chieu_kiem.js', 'xuong2n/vu_khi.js', 'xuong2.js', 'xuong2_dong.js', 'xuong2n/doi_tay.js']) vm.runInContext(fs.readFileSync(path.join(GOC, f), 'utf8'), c, { filename: f });
  // hai hàm nằm trong trang tran_vo_hiep.html
  const html = fs.readFileSync(path.join(GOC, 'tran_vo_hiep.html'), 'utf8');
  vm.runInContext(html.match(/^const lucCham = .*$/m)[0] + '\n' + html.match(/^const chamCua = .*$/m)[0], c);
  if (them) them(c, (f, m) => vm.runInContext(m || fs.readFileSync(path.join(GOC, f), 'utf8'), c, { filename: f }));
  return vm.runInContext('({ DONG, dai_dong, chamCua, doiTay })', c);
}
function bang() {
  const K = khoDong(), LTR = require(path.join(GOC, 'xuong2n/luat_tran.js'));
  return LTR.rutMoc(K.DONG, K.chamCua, K.dai_dong);
}
// nạp cả trang trận (dau_tay.js) bằng DOM giả: trả { DAU, khung(giây) } để bấm phím, chạy vòng lặp như trình duyệt; sân Three.js là vật giả
async function trang(search) {
  let c0, hen = null, luc = 0;
  khoDong((c, chay) => {
    c0 = c; c.location.search = search; c.parent = c; c.setTimeout = f => { f(); return 0; }; c.requestAnimationFrame = f => { hen = f; }; c.performance = { now: () => luc }; c.focus = () => {}; c.gia = gia;
    c.san3D = async () => ({ BK: 14, nguoi: () => ({ bo() {}, cap() {} }), lamLai() {}, chiDat: () => null, batDau() {}, theo() {}, vung() {}, chieu: () => [0, 0], ve() {} });
    chay('gia', "var S_=.36,GIUA=645,cN=gia(),ve=gia(),D=[{nv:gia()},{nv:gia()}],vong,batDau;");
    for (const f of ['luat_tran', 'may_tran', 'dau_tay']) chay('xuong2n/' + f + '.js');
  });
  await c0.dauTay(); hen = null; vm.runInContext('vong', c0)(0);
  return { DAU: c0.DAU, khung: s => { luc += s * 1000; const f = hen; f(luc); } };
}
const viet = b => '// SINH TỰ ĐỘNG bằng node tools/test/tran3d_moc.js — đừng sửa tay. Mốc chạm, độ dài động tác cho luật trận chạy trong Node.\n'
  + 'if (typeof module !== \'undefined\') module.exports = {\n' + Object.keys(b).map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(b[k])}`).join(',\n') + '\n};\n';
module.exports = { khoDong, trang, bang, viet, RA };
// nạp trang bằng DOM giả, chạy cùng một trận ở nhịp khung 30 / 60 / 144, bấm phím, nạp lại giữa trận, đổi mức, đổi số địch. In JSON { ketQua: [...], loi }
async function thuTrang() {
  const r = { ketQua: [], bam: null, loi: null };
  try {
    for (const nhip of [30, 60, 144]) {
      const X = await trang('?dau&n=2&a=kiem&b=quyen&hat=11'), D = X.DAU; D.doiCap('thuong'); D.doiGoi('luon');
      for (let k = 0; k < 200 * nhip && !D.xong; k++) X.khung(1 / nhip);
      r.ketQua.push(JSON.stringify([D.T.xong, D.P.map(p => [p.mau, p.the, p.nl, p.soDat])]));
    }
    const X = await trang('?dau&n=1&a=quyen&b=gay&hat=6&cd=phap'), D = X.DAU; D.bam('d', true); D.bam('d', false);
    for (let k = 1; k < 4000 && !D.xong; k++) { X.khung(1 / 60); if (k % 9 === 0) { D.bam('nhanh', true); D.bam('nhanh', false); } if (k % 200 === 0) D.bam('c' + (1 + k / 200 % 3), true); if (k === 150) D.bam('v0', true); if (k === 300 && !D.nap(JSON.parse(JSON.stringify(D.luu())))) throw new Error('không nạp lại được'); }
    r.bam = D.gio; D.moi(5); for (let k = 0; k < 60; k++) X.khung(1 / 60); D.doiCap('ratkho'); D.doiVk('kiem'); D.doiChon('nt', 'xich'); for (let k = 0; k < 60; k++) X.khung(1 / 60);
  } catch (e) { r.loi = String(e.stack || e).slice(0, 400); }
  return r;
}
module.exports.thuTrang = thuTrang;
if (require.main === module) {
  if (process.argv.includes('--trang')) thuTrang().then(r => { process.stdout.write(JSON.stringify(r) + '\n'); process.exit(0); });
  else { const b = bang(); fs.writeFileSync(RA, viet(b)); console.log('ghi', path.relative(process.cwd(), RA), Object.keys(b).length, 'động tác'); }
}
