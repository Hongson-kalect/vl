// Đo trận 3D không hình (the_gioi/181 Đ1): máy đấu máy theo cặp mức, và lối chơi mẫu (bấm phím như người) đấu với từng mức máy.
// Dùng: node tools/test/tran3d.js [--tran 100] [--vk quyen|kiem|gay] [--chi may|loi]   · ca kiểm: node tools/test/ca.js tran3d
'use strict';
const path = require('path');
const LTR = require(path.join(__dirname, '../../thu_tran_3d/xuong2n/may_tran.js')), MOC = require(path.join(__dirname, '../../thu_tran_3d/xuong2n/moc_dong_tac.js'));
LTR.datMoc(MOC);
const { CF } = LTR, MUC = ['thuong', 'kho', 'ratkho'], TEN = { thuong: 'thường', kho: 'khó', ratkho: 'rất khó' };
const ngau = h => { const T = { r: h | 0 }; return () => LTR.rd(T); };

// Lối chơi mẫu, bấm phím qua LTR.nhap / LTR.bam (theo tools/thu/bot_dau_tay.js): danh = chỉ đánh · do = lùi đỡ khi địch ra đòn rồi đánh ·
// doChieu = như do, rảnh tay thì tung chiêu · gioi = đỡ sát nhịp, né đòn vàng, dùng chiêu. Trả hàm gọi trước mỗi bước.
const LOI = { danh: 'chỉ đánh', do: 'lùi đỡ', doChieu: 'lùi đỡ + chiêu', gioi: 'đỡ né + chiêu' };
function loiChoi(i, kieu, hat) {
  const r = ngau(hat); let k = 0;
  const tap = (T, b) => { LTR.bam(T, i, b, true); LTR.bam(T, i, b, false); };
  return T => {
    const t = T.P[i]; if (t.het || T.dungHinh > 0) return; k++;
    const D = T.P.filter(o => LTR.ke_(t, o) && LTR.song(o)); if (!D.length) return;
    const xa = o => LTR.dai(t, o), m = D.sort((a, b) => xa(a) - xa(b))[0], d = xa(m);
    const toi = D.find(o => o.don && !o.don.da && xa(o) < o.don.C.tam + .3); let lui = null, neRa = false;
    if (toi && kieu !== 'danh') {
      const con = toi.don.luc - T.gio;
      if (toi.don.vang) { if (kieu === 'gioi' && con < .15) neRa = true; } else if (kieu !== 'gioi' || con < .16) lui = toi;
    }
    const s = (v, n) => (v > n ? 1 : v < -n ? -1 : 0), h = lui ? [s(t.x - lui.x, .2), s(t.z - lui.z, .2)] : d > 1.7 ? [s(m.x - t.x, .3), s(m.z - t.z, .3)] : [0, 0];
    LTR.nhap(T, i, { h });
    if (neRa && t.neHoi <= T.gio) tap(T, 'ne');
    if (lui || k % 6) return;
    if (kieu === 'gioi' || kieu === 'doChieu') for (const o of ['c1', 'c2', 'c3']) { const C = LTR.ky(t, o).C; if (t.hoi[o] <= 0 && d < (C.dung ? C.tam - .5 : 2) && r() < .25) return tap(T, o); }
    if (d < 2.4) tap(T, r() < .65 ? 'nhanh' : 'nang');
  };
}
const CHIEU = { chieu: ['khi', 'loc', 'lien'] };                            // bộ chiêu mặc định của trang trận cho người chơi
const HAN = 180;                                                           // giây trong trận: quá thì tính hoà
// một trận: ta, dich = { cap } (máy) hoặc { loi } (lối mẫu); doi: đổi chỗ đứng và thứ tự trong danh sách
function tran(hat, ta, dich, o = {}) {
  const ng = (d, phe) => ({ vk: o.vk || 'quyen', ...(d.loi && CHIEU), ...d, phe, dk: d.loi ? 'tay' : 'may' }), ds = o.doi ? [ng(dich, 1), ng(ta, 0)] : [ng(ta, 0), ng(dich, 1)];
  const T = LTR.taoTran({ hat, dauThu: ds }), bot = ds.map((d, i) => d.loi && loiChoi(i, d.loi, hat * 7919 + i)).filter(Boolean);
  return LTR.chayHet(T, HAN, bot.length ? () => bot.forEach(b => b(T)) : undefined);
}
function loat(n, ta, dich, o = {}) {
  let thang = 0, hoa = 0, giay = 0; const ds = [];
  for (let j = 0; j < n; j++) { const T = tran((o.goc || 1000) + j * 101, ta, dich, { ...o, doi: j % 2 }); ds.push(T.gio); giay += T.gio; if (!T.xong || T.xong.phe === null) hoa++; else if (T.xong.phe === 0) thang++; }
  ds.sort((a, b) => a - b);
  return { thang: Math.round(100 * thang / n), hoa: Math.round(100 * hoa / n), giay: Math.round(giay / n), p10: Math.round(ds[Math.floor(n * .1)]), p90: Math.round(ds[Math.floor(n * .9)]) };
}
const chu = r => `${String(r.thang).padStart(3)} %${r.hoa ? ` (hoà ${r.hoa})` : ''} · ${r.giay} s [${r.p10}–${r.p90}]`;

// ---------- ca kiểm «tran3d» (gọi từ ca.js). y(tên, đạt, có, cần)
function ca(y) {
  const goc = path.join(__dirname, '../../thu_tran_3d/xuong2n'), J = JSON.stringify, fs = require('fs');
  // luật không đụng DOM, không ngẫu nhiên ngoài hạt
  for (const f of ['luat_tran.js', 'may_tran.js']) { const m = fs.readFileSync(path.join(goc, f), 'utf8').replace(/\/\/.*$/gm, '').match(/Math\.random|Date\b|document|localStorage|setTimeout|performance|process\.|THREE|canvas/g); y(f + ': không DOM, không Math.random, không đồng hồ thật', !m, m && m.join()); }
  const rdCu = Math.random; Math.random = () => { throw new Error('luật gọi Math.random'); };
  // bốn trận mẫu; người bấm thì ghi lại từng lần bấm theo bước để phát lại
  const MAU = [
    ['máy – máy', [{ phe: 0, cap: 'kho', vk: 'kiem' }, { phe: 1, vk: 'gay', cs: 1.1 }]], ['3 – 3', [0, 0, 0, 1, 1, 1].map((phe, i) => ({ phe, vk: ['quyen', 'kiem', 'gay'][i % 3], cap: MUC[i % 3], chieu: i % 2 ? 'phap' : null, nt: ['khong', 'xich', 'dubo'][i % 3] }))],
    ['ba phe', [0, 1, 2].map(phe => ({ phe, cap: 'ratkho' }))], ['người bấm – 2 máy', [{ phe: 0, dk: 'tay', cs: 1.4, chieu: ['bo', 'loi', 'lien'] }, { phe: 1 }, { phe: 1, cap: 'kho' }]]];
  for (const [ten, ds] of MAU) {
    const tao = () => LTR.taoTran({ hat: 4242, dauThu: ds }), nk = {}, ghi = (T, k, a) => (nk[T.n] = nk[T.n] || []).push([k, a]);
    let bot = null;
    if (ds.some(d => d.dk === 'tay')) {                                     // chạy một lần có lối mẫu bấm, ghi nhật kí phím; các lần sau chỉ phát lại
      const l = loiChoi(0, 'gioi', 5), n0 = LTR.nhap, b0 = LTR.bam;
      LTR.nhap = (T, i, o) => { ghi(T, 'nhap', [i, o]); n0(T, i, o); }; LTR.bam = (T, i, k, c) => { ghi(T, 'bam', [i, k, c]); b0(T, i, k, c); };
      LTR.chayHet(tao(), HAN, l); LTR.nhap = n0; LTR.bam = b0; bot = T => (nk[T.n] || []).forEach(([k, a]) => LTR[k](T, ...a));
    }
    const A = LTR.chayHet(tao(), HAN, bot), a = J(LTR.luu(A));
    y(ten + ': chạy tới khi xong', !!A.xong, A.gio.toFixed(1) + ' s');
    y(ten + ': cùng hạt thì giống hệt', J(LTR.luu(LTR.chayHet(tao(), HAN, bot))) === a);
    y(ten + ': khác hạt thì khác', J(LTR.luu(LTR.chayHet(LTR.taoTran({ hat: 4243, dauThu: ds }), HAN, bot))) !== a);
    // nhịp khung, có quãng dừng (0 giây) xen giữa
    for (const [t, nhip] of [['30', () => 1 / 30], ['60', () => 1 / 60], ['144', () => 1 / 144], ['thất thường, có dừng', k => k % 50 < 10 ? 0 : (k * 7 % 13) / 260]]) {
      const T = tao(), dh = { du: 0 }; let k = 0, cuoi = null; while (!cuoi && k < 1e5) LTR.tien(T, dh, nhip(k++), cuoi ? null : bot, () => { if (T.xong && !cuoi) cuoi = J(LTR.luu(T)); });
      y(ten + ': nhịp khung ' + t + ' ra cùng kết quả', cuoi === a);
    }
    // lưu ra chuỗi rồi nạp lại ở nhiều chỗ, kể cả giữa lúc đứng hình
    const N = A.n; let lech = 0; for (let j = 1; j <= 12; j++) { let T = tao(); const m = Math.floor(N * j / 13); while (T.n < m) { if (bot) bot(T); LTR.buoc(T); } T = LTR.nap(JSON.parse(J(LTR.luu(T)))); if (J(LTR.luu(LTR.chayHet(T, HAN, bot))) !== a) lech++; }
    y(ten + ': lưu nạp ở 12 chỗ rồi chạy tiếp y hệt', !lech, lech, 0);
  }
  y('bản lưu khác phiên bản luật thì không nạp', LTR.nap({ ...LTR.luu(tran(1, {}, {})), pb: 0 }) === null);
  // trong lúc chạy: không NaN, không ra khỏi sân, máu Thế nội lực trong khoảng
  const xau = o => typeof o === 'number' ? !Number.isFinite(o) : !!o && typeof o === 'object' && Object.values(o).some(xau);
  let hong = 0, treo = 0, lau = 0, soTran = 0, thua = 0, mot = 0;
  for (const ds of [[0, 1, 1, 1], [0, 0, 0, 1, 1, 1], [0, 1, 2, 3], [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]]) for (let j = 0; j < 25; j++) {
    const T = LTR.taoTran({ hat: j * 37 + ds.length, dauThu: ds.map((phe, i) => ({ phe, vk: ['quyen', 'kiem', 'gay'][(i + j) % 3], cap: ds.length === 4 && ds[2] === 1 ? 'thuong' : MUC[(i + j) % 3], chieu: (i + j) % 4 ? null : 'phap' })) });
    while (!T.xong && T.gio < HAN) { LTR.buoc(T); if (T.n % 20 === 0) for (const p of T.P) if (xau(p) || p.x * p.x + p.z * p.z > (T.bk + .01) ** 2 || p.mau < 0 || p.mau > p.mauMax || p.the < 0 || p.the > CF.the || p.nl < 0 || p.nl > CF.nl) hong++; }
    soTran++; if (!T.xong) treo++; lau = Math.max(lau, T.gio); if (ds.length === 4 && ds[2] === 1) { mot++; if (T.xong && T.xong.phe === 1) thua++; }
  }
  y('nhiều người: không trận nào treo', !treo, treo + '/' + soTran, 0); y('nhiều người: không NaN, không tràn sân, chỉ số trong khoảng', !hong, hong, 0);
  y('nhiều người: trận dài nhất (s)', lau <= 180, Math.round(lau), '≤ 180'); y('một chọi ba cùng mức «thường»: thua', thua / mot >= .8, thua + '/' + mot, '≥ 80 %');
  // hai phe như nhau
  const { P } = LTR.taoTran({ hat: 1, dauThu: [{ phe: 0, dk: 'tay' }, { phe: 1, cap: 'ratkho' }] }); y('người bấm và máy cùng chỉ số', ['mauMax', 'luc', 'cong', 'chiu', 'toc', 'cs', 'the', 'nl'].every(k => P[0][k] === P[1][k]));
  for (const cap of MUC) { let dau = 0, n = 500; for (let j = 0; j < n; j++) { const T = LTR.chayHet(LTR.taoTran({ hat: j * 13 + 1, dauThu: [{ phe: 0, cap }, { phe: 1, cap }] }), HAN); if (T.xong && T.xong.phe === 0) dau++; } const v = 100 * dau / n; y('cùng mức ' + TEN[cap] + ': bên đứng trước thắng (%)', Math.abs(v - 50) <= 7, v, '43–57'); }
  { const a = { chieu: ['bo', 'khi', 'lien'], vk: 'kiem' }, b = { chieu: ['luot', 'loc', 'xoay'], vk: 'gay' }, d = [0, 0]; for (let j = 0; j < 600; j++) { const doi = j % 2, T = tran(j * 17 + 3, a, b, { doi }); if (T.xong && T.xong.phe === 0) d[doi]++; } const [x, z] = d.map(v => v / 3); y('hai người khác nhau: đổi chỗ thì tỉ lệ thắng không đổi (điểm lệch)', Math.abs(x - z) <= 12, x.toFixed(0) + ' / ' + z.toFixed(0), 'lệch ≤ 12'); }
  { const w = [0, 0, 0, 0]; for (let j = 0; j < 200; j++) { const T = LTR.chayHet(LTR.taoTran({ hat: j * 31 + 7, dauThu: [0, 1, 2, 3].map(phe => ({ phe })) }), HAN); if (T.xong && T.xong.phe !== null) w[T.xong.phe]++; } y('bốn phe như nhau: không phe nào lợi vì thứ tự', w.every(v => v >= 30 && v <= 72), w.join(' / '), 'mỗi phe 30–72 trên 200'); }
  // mức máy
  const kt = loat(200, { cap: 'kho' }, { cap: 'thuong' }).thang, rt = loat(200, { cap: 'ratkho' }, { cap: 'thuong' }).thang; y('khó hơn thường', kt > 52, kt, '> 52'); y('rất khó hơn thường', rt > 62, rt, '> 62');
  // lối lùi đỡ: bản cũ đo cùng lối 93 / 77 / 63 (có chiêu)
  const doC = MUC.map(cap => loat(200, { loi: 'doChieu' }, { cap }).thang), doT = MUC.map(cap => loat(100, { loi: 'do' }, { cap }).thang), gioi = MUC.map(cap => loat(200, { loi: 'gioi' }, { cap }).thang);
  y('lùi đỡ thắng máy (%)', doT.every(v => v <= 20), doT.join(' / '), '≤ 20'); y('lùi đỡ + chiêu thắng máy (%)', doC[0] <= 62 && doC[1] <= 48 && doC[2] <= 32, doC.join(' / '), '≤ 62 / 48 / 32');
  y('đỡ né + chiêu thắng máy (%), giảm dần theo mức', gioi[0] > gioi[1] && gioi[1] > gioi[2] && gioi[0] >= 45, gioi.join(' / '));
  Math.random = rdCu;
  // mốc động tác khớp kho; trang trận nạp và chạy được bằng DOM giả
  const M = require('./tran3d_moc'); y('moc_dong_tac.js khớp kho động tác', M.viet(M.bang()) === fs.readFileSync(M.RA, 'utf8').replace(/\r/g, ''));
  const r = JSON.parse(require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'tran3d_moc.js'), '--trang'], { encoding: 'utf8' }).stdout.trim().split('\n').pop());
  y('trang trận chạy bằng DOM giả, không lỗi', !r.loi, r.loi || undefined); y('trang trận: nhịp khung 30 / 60 / 144 ra cùng kết quả', r.ketQua.length === 3 && new Set(r.ketQua).size === 1);
}
module.exports = { LTR, CF, MOC, MUC, LOI, tran, loat, loiChoi, ca };

if (require.main === module) {
  const a = process.argv, lay = (k, m) => { const i = a.indexOf('--' + k); return i < 0 ? m : a[i + 1]; }, n = +lay('tran', 100), vk = lay('vk', 'quyen'), chi = lay('chi', ''), t0 = Date.now();
  console.log(`${n} trận mỗi ô, 1–1, cùng chỉ số, ${vk}, chiêu ngẫu nhiên. Ghi: % bên trái thắng · giây trung bình [p10–p90]`);
  if (chi !== 'loi') { console.log('\nMÁY ĐẤU MÁY'); for (const x of MUC) for (const z of MUC) if (MUC.indexOf(x) >= MUC.indexOf(z)) console.log(`  ${TEN[x]} – ${TEN[z]}: ${chu(loat(n, { cap: x }, { cap: z }, { vk }))}`); }
  if (chi !== 'may') { console.log('\nLỐI CHƠI MẪU đấu với máy'); for (const l in LOI) for (const z of MUC) console.log(`  ${LOI[l]} – máy ${TEN[z]}: ${chu(loat(n, { loi: l }, { cap: z }, { vk }))}`); }
  console.log(`\n${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
