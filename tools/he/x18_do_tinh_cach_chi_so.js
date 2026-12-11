// Đo thử mô hình tính cách chỉ số (the_gioi/118 §9–11). Chạy ở gốc repo: node tools/he/x18_do_tinh_cach_chi_so.js
// Mô phỏng rời, KHÔNG nạp vào game. Base sinh từ hồ sơ tag thật (TCG.hoSo). Mọi số là số thử.
const fs = require('fs'); global.window = global;
eval(fs.readFileSync('demo/data_he.js', 'utf8')); eval(fs.readFileSync('demo/he/tinh_cach.js', 'utf8'));
let seed = 1; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const T = ['cham', 'dam', 'nhan', 'dung', 'tu', 'chinh', 'nghia', 'quan', 'hao', 'thang', 'dao', 'ky', 'ngo'];
const TEN = ['Chăm', 'Can đảm', 'Nhẫn', 'Bao dung', 'Nhân từ', 'Chính trực', 'Trọng nghĩa', 'Hợp quần', 'Hào phóng', 'Hiếu thắng', 'Cầu đạo', 'Hiếu kỳ', 'Đa nghi'];
const TAG = { can_cu: ['cham', 1], phong_tung: ['cham', -1], dung_cam: ['dam', 1], nhat_gan: ['dam', -1], nhan_nai: ['nhan', 1], nong_nay: ['nhan', -1],
  hay_ghet: ['dung', -1], nhan_tu: ['tu', 1], tan_bao: ['tu', -1], chinh_truc: ['chinh', 1], ta_ac: ['chinh', -1], am_hiem: ['chinh', -1],
  trong_nghia: ['nghia', 1], trung_thanh: ['nghia', 1], co_hoi: ['nghia', -1], co_doc: ['quan', -1], hao_phong: ['hao', 1], tham: ['hao', -1],
  hieu_thang: ['thang', 1], cau_dao: ['dao', 1], tham_vo: ['dao', 1], to_mo: ['ky', 1], da_nghi: ['ngo', 1] };

// công thức §11.2: dương = cực đứng trước trong tên trục, âm = cực kia
const M = (d) => Object.entries(d).map(([t, c]) => [t, c]);
const NGAY = {
  lam_viec: M({ cham: 1, hao: -.5, nghia: .5, nhan: .5 }), tu_luyen: M({ dao: 1, nhan: .5, cham: .5, thang: .5, quan: -.5 }),
  luyen_vo: M({ thang: 1, dao: .5, dam: .5, cham: .5 }), tham_ngo: M({ dao: 1, ky: .5, nhan: .5, cham: .5 }),
  di_cho: M({ hao: -1, quan: .5, nghia: -.5, cham: -.5, ngo: -.5 }), tuan_tra: M({ nghia: 1, chinh: .5, dam: .5, cham: .5 }),
  nghi: M({ cham: -.5, dam: -.5, quan: -.5, dao: -.5 }), giao_du: M({ quan: 1, hao: .5, nghia: .5, tu: .5, ngo: -.5 }),
  di_xa: M({ ky: 1, cham: -.5, nghia: -.5, dam: .5 }), tham_hiem: M({ dam: 1, thang: .5, ky: .5, hao: -.5, dao: .5 })
};
const DOI = {
  giup: M({ tu: 1, hao: .5, nghia: .5 }), hoa: M({ dung: 1, nhan: .5, tu: .5 }), ket_nghia: M({ nghia: 1, quan: .5, ngo: -.5 }),
  ti_thi: M({ thang: 1, dam: .5 }), thach: M({ nhan: -1, thang: .5, dam: .5 }), che: M({ nhan: -.5, dung: -.5 }),
  ham: M({ dung: -1, chinh: -.5, nghia: -.5 }), muu: M({ tu: -1, chinh: -1, dung: -.5 }), trom: M({ hao: -1, chinh: -.5, nghia: -.5 })
};
const KHA = { giup: o => o.h < 25, hoa: o => o.h >= 30, ket_nghia: o => o.a >= 60 && o.h < 25 && !o.kn, ti_thi: o => o.h < 25,
  thach: o => o.h >= 36, che: o => o.h >= 20, ham: o => o.h >= 40, muu: o => o.h >= 68, trom: o => o.h >= 20 };

const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const XAU = ['thach', 'che', 'ham', 'muu', 'trom'], RUI = { thach: 1, muu: 1, trom: .6, ham: .4, che: .3 };
const BAT = { trom: [.3, 1], thach: [.25, 1], muu: [.55, 3] };
function nguoi(tp) {
  const h = TCG.hoSo(tp, R), b = {}; T.forEach(t => b[t] = (R() - .5) * 40);
  for (const k in h.w) { const m = TAG[k]; if (m) b[m[0]] = cl(b[m[0]] + m[1] * h.w[k] * 70, -95, 95); }
  const n = {}, v = {}; T.forEach(t => n[t] = v[t] = 0);
  return { b, n, v, suc: R(), vang: 0, chuc: R() < .2, ngheo: R() < .1, dem: {}, truoc: null };
}

function chay(o = {}) {
  const C = Object.assign({ N: 400, nam: 20, nhom: 8, viec: 6, gap: 6, cai: .03, chai: false, nheN: false, cach: 0, tran: 200, so: 0, hq: false, xa: false, du: false, vmax: 0, Hn: 2, Hv: 12, lam: 2, s: .5, k: .5, T: 15, khong: 20, chia: true, bk: true, seed: 7 }, o);
  seed = C.seed;
  const tps = Object.keys(DATA_HE.tinh_cach.than_phan), P = [...Array(C.N)].map(() => nguoi(tps[Math.floor(R() * tps.length)]));
  const gn = Math.LN2 / C.Hn, gv = Math.LN2 / C.Hv, bonds = {};
  const x = (p, t) => cl(p.b[t] + p.n[t] + p.v[t], -100, 100);
  const hoi = (d, g) => { const u = Math.exp(-g), y = Math.abs(d); return Math.sign(d) * y * u / (1 + C.lam / 100 * y * (1 - u)); };
  const scale = (p, t, d) => d * (1 + C.s * Math.sign(d) * p.b[t] / 100);
  // chai: biến cố cùng hướng lặp lại thì yếu dần; nheN: ▲ chỉ vào ham muốn, ▲▲ mới thành vết
  const day = (p, t, muc) => { if (!C.bk) return; if (C.chai) { const q = p.hab || (p.hab = {}), kh = t + Math.sign(muc), c = q[kh] || 0; q[kh] = c + 1; muc /= 1 + c; } if (C.nheN && Math.abs(muc) < 15) { p.n[t] += scale(p, t, muc); return; } let d = scale(p, t, muc); const cur = cl(p.b[t] + p.v[t], -100, 100); if (C.du && cur * d > 0) d *= Math.max(0, 1 - Math.abs(cur) / (C.du === true ? 100 : C.du)); if (C.vmax && p.v[t] * d > 0) d *= Math.max(0, 1 - Math.abs(p.v[t]) / C.vmax); p.v[t] = cl(p.v[t] + d, -C.tran, C.tran); };
  const diem = (p, f) => { let s = 0, m = 0; for (const [t, c] of f) { s += c * x(p, t); m += Math.abs(c); } return s / (C.chia ? m : 1.5); };
  const boc = ds => { const mx = Math.max(...ds.map(d => d[1])), w = ds.map(d => Math.exp((d[1] - mx) / C.T)); let r = R() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < ds.length; i++) { r -= w[i]; if (r <= 0) return ds[i][0]; } return ds[ds.length - 1][0]; };
  const tieu = (p, f, q) => { for (const [t, c] of f) { const y = x(p, t); if (c * y > 0) p.n[t] += scale(p, t, -C.k * Math.abs(c) * q * y); } };
  const bond = (i, j) => bonds[i + '>' + j] || (bonds[i + '>' + j] = { a: 0, h: 0 });
  const W = 10, XM = 25;   // ▲ / ▲▲
  const nam = []; let dem = {}, lapN = 0, tongN = 0;
  for (let th = 0; th < C.nam * 12; th++) {
    for (const p of P) {
      // vết hồi theo tháng
      for (const t of T) p.v[t] = hoi(p.v[t], gv);
      if (p.vang > 0) p.vang--;
      for (const kh in p.hab) p.hab[kh] *= .944;
      if (p.ngheo) day(p, 'hao', -3);
      for (let i = 0; i < C.viec; i++) {
        for (const t of T) p.n[t] = hoi(p.n[t], gn);
        const ds = Object.entries(NGAY).filter(([a]) => a !== 'tuan_tra' || p.chuc).map(([a, f]) => [a, diem(p, f)]), a = boc(ds);
        tieu(p, NGAY[a], 1); p.dem[a] = (p.dem[a] || 0) + 1; dem[a] = (dem[a] || 0) + 1; tongN++; if (p.truoc === a) lapN++; p.truoc = a;
        if ((a === 'tu_luyen' || a === 'tham_ngo') && R() < .02) { if (R() < .6) { day(p, 'dao', W); day(p, 'dam', W); } else { day(p, 'dam', -W); day(p, 'dao', Math.sign(p.b.dao || 1) * W); } }
      }
    }
    // gặp gỡ trong nhóm cùng nơi
    for (let i = 0; i < C.N; i++) for (let g = 0; g < C.gap; g++) {
      const goc = i - i % C.nhom; let j = goc + Math.floor(R() * C.nhom); if (j === i || j >= C.N || P[i].vang > 0) continue;
      const A = P[i], B = P[j], o = bond(i, j), ob = bond(j, i);
      let hop = 0; for (const t of T) hop += A.b[t] * B.b[t]; if (hop > 0) o.a = cl(o.a + 4, 0, 100); else o.h = cl(o.h + 4, 0, 100);
      if (R() < C.cai) { o.h = cl(o.h + 15, 0, 100); ob.h = cl(ob.h + 15, 0, 100); }   // va chạm tình cờ (tranh chấp)
      const ds = Object.entries(DOI).filter(([a]) => KHA[a](o) && !(['thach', 'che', 'ham', 'muu', 'trom'].includes(a) && th - (o.cd == null ? -99 : o.cd) < C.cach)).map(([a, f]) => [a, diem(A, f) - C.so * (RUI[a] || 0) * (1 - (x(A, 'dam') + 100) / 200) * cl(.5 + B.suc - A.suc, 0, 1.5)]); ds.push(['khong', C.khong]);
      const a = boc(ds); dem[a] = (dem[a] || 0) + 1; if (a === 'khong') continue;
      if (['thach', 'che', 'ham', 'muu', 'trom'].includes(a)) o.cd = th;
      tieu(A, DOI[a], 1); A.dem[a] = (A.dem[a] || 0) + 1;
      const thu = d => ob.h = cl(ob.h + d, 0, 100), than = d => { ob.a = cl(ob.a + d, 0, 100); };
      if (a === 'giup') { than(10); day(B, 'ngo', -W); day(B, 'tu', W); }
      else if (a === 'hoa') { o.h = cl(o.h - 18, 0, 100); thu(-14); day(A, 'dung', W); day(B, 'dung', W); }
      else if (a === 'ket_nghia') { o.kn = ob.kn = 1; than(15); for (const p of [A, B]) { day(p, 'nghia', W); day(p, 'quan', W); } }
      else if (a === 'ti_thi') than(4);
      else if (a === 'thach') { thu(12); const [thang, thua] = R() < .5 ? [A, B] : [B, A]; day(thang, 'thang', W); day(thang, 'dam', W); day(thua, 'dam', -W); day(thua, 'thang', Math.sign(thua.b.thang || 1) * W); }
      else if (a === 'che') { thu(6); day(B, 'nhan', -W); day(B, 'dung', -W); }
      else if (a === 'ham' || a === 'muu') { const than2 = ob.a >= 40, m = than2 ? XM : W; thu(20); day(B, 'ngo', m); day(B, 'dung', -m); if (than2) day(B, 'quan', -W); if (a === 'muu' && R() < .55) day(A, 'tu', -XM); }
      else if (a === 'trom') { thu(10); day(B, 'ngo', W); day(B, 'hao', -W); }
      if (XAU.includes(a)) {
        A.xau = A.xau || {}; A.xau[a] = (A.xau[a] || 0) + 1;
        if (C.xa) o.h = cl(o.h - (a === 'che' ? 5 : 15), 0, 100);   // trút được thì nguôi
        if (C.hq) {
          const phat = (p, thg) => { p.vang = Math.max(p.vang, thg); day(p, 'dam', -W); };
          if (a === 'thach') phat(R() < cl(.5 + A.suc - B.suc, .1, .9) ? B : A, 3);   // thua thì bị thương
          else if (a === 'che' && R() < .15 && B.suc > A.suc) phat(A, 2);   // chọc nhầm người mạnh
          else if (a === 'muu') { if (R() < .55) { const m = nguoi(tps[Math.floor(R() * tps.length)]); P[j] = m; for (let q = goc; q < goc + C.nhom; q++) { delete bonds[q + '>' + j]; delete bonds[j + '>' + q]; } } else phat(A, 4); }   // chết thì người mới thế chỗ
          if (BAT[a] && R() < BAT[a][0] * .6) phat(A, BAT[a][1]);   // bị bắt phạt (số như XH.CF.nha)
        }
      }
    }
    for (const k in bonds) { const o = bonds[k]; o.h = Math.max(0, o.h - 1); o.a = Math.max(0, o.a - .5); }
    if (th % 12 === 11) {
      const cuc = P.reduce((s, p) => s + T.filter(t => Math.abs(cl(p.b[t] + p.v[t], -100, 100)) >= 80).length, 0) / C.N;
      const av = P.reduce((s, p) => s + T.reduce((q, t) => q + Math.abs(p.v[t]), 0) / 13, 0) / C.N;
      const lech = T.map(t => P.reduce((s, p) => s + p.v[t], 0) / C.N);
      const xau = ['thach', 'che', 'ham', 'muu', 'trom'].reduce((s, a) => s + (dem[a] || 0), 0) / C.N;
      nam.push({ cuc, av, lech, xau, tot: ((dem.giup || 0) + (dem.hoa || 0)) / C.N, dem }); dem = {};
    }
  }
  // tương quan base ↔ tần suất việc có trục đó
  const tq = (a, t) => { const xs = P.map(p => p.b[t]), tong = P.map(p => Object.keys(NGAY).reduce((s, k) => s + (p.dem[k] || 0), 0)), ys = P.map((p, i) => (p.dem[a] || 0) / tong[i]);
    const mx = xs.reduce((s, v) => s + v, 0) / xs.length, my = ys.reduce((s, v) => s + v, 0) / ys.length; let c = 0, vx = 0, vy = 0; xs.forEach((v, i) => { c += (v - mx) * (ys[i] - my); vx += (v - mx) ** 2; vy += (ys[i] - my) ** 2; });
    const cao = ys.filter((_, i) => xs[i] > 40), thap = ys.filter((_, i) => xs[i] < -10), tb = l => l.length ? l.reduce((s, v) => s + v, 0) / l.length : 0;
    return { r: c / Math.sqrt(vx * vy || 1), cao: tb(cao), thap: tb(thap) }; };
  const b0 = T.map(t => P.reduce((s, p) => s + p.b[t], 0) / C.N);
  return { nam, lap: lapN / tongN, tq, b0, C, P };
}

const pc = v => (v * 100).toFixed(1);
const A = chay();
const cuoi = A.nam[A.nam.length - 1];
const ds = Object.keys(NGAY), tongViec = ds.reduce((s, a) => s + (cuoi.dem[a] || 0), 0);
console.log('== bản mặc định (400 người, 20 năm; ham muốn nửa đời 2 việc, vết nửa đời 12 tháng, λ=2, s=0.5)');
console.log('việc hằng ngày %:', ds.map(a => a + ' ' + pc((cuoi.dem[a] || 0) / tongViec) + '(' + NGAY[a].length + ' trục)').join(', '));
console.log('làm lại ngay việc vừa làm:', pc(A.lap) + '%');
console.log('tương tác /người/năm (năm cuối):', Object.keys(DOI).concat('khong').map(a => a + ' ' + ((cuoi.dem[a] || 0) / 400).toFixed(2)).join(', '));
console.log('base → tần suất (r; % khi base>40 / base<-10):', [['lam_viec', 'cham'], ['tu_luyen', 'dao'], ['giao_du', 'quan'], ['di_xa', 'ky'], ['tham_hiem', 'dam'], ['luyen_vo', 'thang']].map(([a, t]) => { const q = A.tq(a, t); return a + '~' + t + ' ' + q.r.toFixed(2) + ' (' + pc(q.cao) + '/' + pc(q.thap) + ')'; }).join('; '));
console.log('== trôi theo năm: |vết| TB / số trục cực đoan (|b+v|≥80) mỗi người / việc xấu / việc tốt mỗi người');
for (const i of [0, 1, 4, 9, 19]) { const n = A.nam[i]; console.log(' năm', i + 1, n.av.toFixed(1), n.cuc.toFixed(2), n.xau.toFixed(2), n.tot.toFixed(2)); }
console.log('vết TB năm 20 theo trục (|≥3|):', TEN.map((t, i) => [t, cuoi.lech[i]]).filter(x => Math.abs(x[1]) >= 3).map(x => x[0] + ' ' + x[1].toFixed(0)).join(', '));
console.log('base TB theo trục (|≥8|):', TEN.map((t, i) => [t, A.b0[i]]).filter(x => Math.abs(x[1]) >= 8).map(x => x[0] + ' ' + x[1].toFixed(0)).join(', '));

console.log('== biến thể (năm 20): làm lại ngay | r làm việc~chăm | r tu luyện~cầu đạo | |vết| | trục cực đoan | việc xấu');
const dong = (ten, o) => { const r = chay(o), n = r.nam[r.nam.length - 1]; console.log(ten.padEnd(36), pc(r.lap) + '%', r.tq('lam_viec', 'cham').r.toFixed(2), r.tq('tu_luyen', 'dao').r.toFixed(2), n.av.toFixed(1), n.cuc.toFixed(2), n.xau.toFixed(2)); };
dong('mặc định', {});
dong('không tiêu (k=0)', { k: 0 });
dong('ham muốn nửa đời 0.3 việc (~vài ngày)', { Hn: .3 });
dong('ham muốn nửa đời 8 việc', { Hn: 8 });
dong('không có vết (biến cố tắt)', { bk: false });
dong('vết nửa đời 60 tháng', { Hv: 60 });
dong('vết kéo thường (λ=0)', { lam: 0 });
dong('vết λ=0, nửa đời 60', { lam: 0, Hv: 60 });
dong('không scale base (s=0)', { s: 0 });
dong('không chia tổng hệ số', { chia: false });
dong('hạt khác', { seed: 123 });
dong('chai dần khi lặp', { chai: true });
dong('▲ chỉ vào ham muốn, ▲▲ mới vào vết', { nheN: true });
dong('ít va chạm (cai 0)', { cai: 0 });
dong('nhiều va chạm (cai 0.1)', { cai: .1 });
dong('giãn cách 3 tháng mỗi cặp', { cach: 3 });
dong('trần vết ±40', { tran: 40 });
dong('giãn cách 3 + chai dần', { cach: 3, chai: true });
dong('chai dần, 100 năm', { chai: true, nam: 100, N: 200 });
console.log('== vết TB năm 20 theo trục (|≥5|)');
for (const [ten, o] of [['mặc định', {}], ['chai dần', { chai: true }], ['▲ vào ham muốn', { nheN: true }]]) { const r = chay(o), n = r.nam[r.nam.length - 1]; console.log(ten.padEnd(18), TEN.map((t, i) => [t, n.lech[i]]).filter(x => Math.abs(x[1]) >= 5).map(x => x[0] + ' ' + x[1].toFixed(0)).join(', ') || 'không'); }

console.log("== phanh ngoài đời (không chai dần trừ khi ghi): việc xấu/người/năm ở năm 1,2,5,10,20 | % người ghim cực Thù dai | tương quan base↔hiện tại trục đó | % người đang vắng mặt");
const kq = {};
for (const [ten, o] of [["không phanh", {}], ["chỉ sợ hãi", { so: 60 }], ["chỉ hậu quả", { hq: true }], ["chỉ hả giận", { xa: true }], ["sợ + hậu quả + hả giận", { so: 60, hq: true, xa: true }], ["ba phanh + chai dần", { so: 60, hq: true, xa: true, chai: true }], ["ba phanh, 60 năm", { so: 60, hq: true, xa: true, nam: 60, N: 240 }]]) {
  const r = kq[ten] = chay(o), P = r.P, cur = P.map(p => cl(p.b.dung + p.v.dung, -100, 100)), base = P.map(p => p.b.dung);
  const tb = l => l.reduce((a, b) => a + b, 0) / l.length, mx = tb(base), my = tb(cur); let c = 0, vx = 0, vy = 0; base.forEach((v, i) => { c += (v - mx) * (cur[i] - my); vx += (v - mx) ** 2; vy += (cur[i] - my) ** 2; });
  console.log(ten.padEnd(26), [0, 1, 4, 9, r.nam.length - 1].map(i => r.nam[i].xau.toFixed(1)).join(" "), "|", pc(cur.filter(v => v <= -95).length / P.length) + "%", "|", (c / Math.sqrt(vx * vy || 1)).toFixed(2), "|", pc(P.filter(p => p.vang > 0).length / P.length) + "%");
}
console.log("== người base thù dai (<-15): kiểu ra tay, nhát (base<-10) so gan (base>25), % trong tổng việc xấu của họ");
for (const ten of ["không phanh", "sợ + hậu quả + hả giận"]) for (const [nhom, loc] of [["nhát", p => p.b.dam < -10], ["gan", p => p.b.dam > 25]]) {
  const ds = kq[ten].P.filter(p => p.b.dung < -15 && loc(p)), t = {}; ds.forEach(p => XAU.forEach(a => t[a] = (t[a] || 0) + ((p.xau || {})[a] || 0))); const tong = XAU.reduce((s, a) => s + t[a], 0) || 1;
  console.log((ten + " / " + nhom).padEnd(34), "n=" + ds.length, XAU.map(a => a + " " + pc(t[a] / tong)).join(", "), "| tổng/người", (tong / (ds.length || 1)).toFixed(0));
}

console.log("== bảo đảm không ghim (năm 20): ghim ≥95 mọi trục (% người) | rất cao ≥80 (trục/người) | tương quan base↔hiện tại Thù dai | |vết| Thù dai TB | việc xấu");
const ba = { so: 60, hq: true, xa: true };
for (const [ten, o] of [["ba phanh", ba], ["+ dư địa (càng gần cực càng yếu)", { ...ba, du: true }], ["+ vết tối đa 60", { ...ba, vmax: 60 }], ["+ vết tối đa 40", { ...ba, vmax: 40 }], ["+ dư địa + vết tối đa 60", { ...ba, du: true, vmax: 60 }], ["dư địa, không phanh nào", { du: true }], ["+ dư địa, 60 năm", { ...ba, du: true, nam: 60, N: 240 }]]) {
  const r = chay(o), P = r.P, cur = P.map(p => cl(p.b.dung + p.v.dung, -100, 100)), base = P.map(p => p.b.dung);
  const tb = l => l.reduce((a, b) => a + b, 0) / l.length, mx = tb(base), my = tb(cur); let c = 0, vx = 0, vy = 0; base.forEach((v, i) => { c += (v - mx) * (cur[i] - my); vx += (v - mx) ** 2; vy += (cur[i] - my) ** 2; });
  const ghim = P.filter(p => T.some(t => Math.abs(p.b[t] + p.v[t]) >= 95)).length / P.length, cao = tb(P.map(p => T.filter(t => Math.abs(p.b[t] + p.v[t]) >= 80).length));
  console.log(ten.padEnd(34), pc(ghim) + "%", "|", cao.toFixed(2), "|", (c / Math.sqrt(vx * vy || 1)).toFixed(2), "|", tb(P.map(p => Math.abs(p.v.dung))).toFixed(0), "|", r.nam[r.nam.length - 1].xau.toFixed(1));
}
// đối chiếu: bao nhiêu người sinh ra đã ở ≥95
{ const P = chay({ nam: 1 }).P; console.log('sinh ra đã ≥95 ở trục nào đó:', pc(P.filter(p => T.some(t => Math.abs(p.b[t]) >= 95)).length / P.length) + '%'); }
// trần trải nghiệm 90: không trải nghiệm nào đẩy ai quá 90 (người sinh ra đã quá thì giữ như sinh ra)
for (const vmax of [0, 60]) { const r = chay({ so: 60, hq: true, xa: true, du: 90, vmax }), P = r.P; console.log('trần 90, vết tối đa ' + (vmax || 'không') + ': bị trải nghiệm đẩy quá 90 = ' + P.filter(p => T.some(t => Math.abs(p.b[t] + p.v[t]) > Math.max(90, Math.abs(p.b[t])) + 1e-9)).length + ' người; việc xấu ' + r.nam[r.nam.length - 1].xau.toFixed(1)); }
