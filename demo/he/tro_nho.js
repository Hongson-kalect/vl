/* tro_nho.js — TRO, bước 6.11 (the_gioi/185 đợt T2): khung LUẬT của các trò nhỏ ở thử thách tu hành. Không vẽ, không đụng S, không đụng đồng hồ máy: chạy được trong Node.
   Mỗi trò một file demo/he/tro/<mã>.js gọi TRO.dangKy('M1', { ... }); phần vẽ ở demo/ui/tro/<mã>.js (ui/thu_thach_ui.js). Thông số: the_gioi/du_lieu/thu_thach.json. Cách thêm trò: tools/test/ghi_611.md.
   Một trò gồm:
     taoDe(c)            → đề, đối tượng thuần (JSON được). c = { r, ts, he, k, nac, cho, thu }: r() số ngẫu nhiên tất định [0,1); ts thông số đã gộp theo nấc; he hệ số vùng đúng; phải đặt de.han (ms)
     batDau(de)          → trạng thái đầu, đối tượng thuần. Khung ghi thêm tt.t (ms đầu bước đang tính) và đọc tt.xong (đặt true để hết bài sớm)
     buoc(tt, dt, nhap, de) tính một bước cố định dt ms; nhap = các sự kiện { t, kieu, x, y } rơi trong bước này, theo thứ tự
     diem(tt, de)        → độ khớp 0–100, gọi được bất cứ lúc nào (hết giờ thì chấm trạng thái lúc đó)
     vung(de)            → một số đo «vùng đúng rộng bao nhiêu»: độ chắc lớn hơn thì phải lớn hơn (ca kiểm dùng)
     mau(tt, de)         → người chơi giả hoàn hảo: [{ kieu, x, y, t }] muốn làm trong bước này (t bỏ trống = đầu bước), hoặc null (ca kiểm dùng)
     giuTruoc: true      → ngón đã đặt sẵn lúc đếm chuẩn bị thì tính là chạm ngay khi vào bài
   Sự kiện: kieu 'cham' (đặt ngón) · 'keo' (kéo khi đang giữ) · 'nha' (nhấc ngón). x, y chuẩn hoá 0–1 theo khung chơi (rộng : cao = D.ti_le); t là ms từ đầu bài.
   Cùng đề + cùng chuỗi nhập = cùng điểm: luật chỉ thấy bước cố định và t của sự kiện, không thấy khung hình. Tắt: ?tro=0; bot không mở trò. */
(function () {
  'use strict';
  if (!window.DATA_HE || !DATA_HE.thu_thach || !window.RNG) return;
  const D = DATA_HE.thu_thach, DS = {};
  const TRO = window.TRO = { D, DS, bat: !/[?&]tro=0(&|$)/.test(location.search) && !/[?&]bot=/.test(location.search) };
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));
  TRO.kep = kep;
  TRO.muot = u => { u = kep(u, 0, 1); return u * u * (3 - 2 * u); };                         // 0 → 1, êm hai đầu
  TRO.cach = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) / D.ti_le);                         // khoảng cách hai điểm, đơn vị bề rộng khung (so với D.cham_min)
  TRO.dangKy = (ma, luat) => { ['taoDe', 'batDau', 'buoc', 'diem', 'vung', 'mau'].forEach(f => { if (typeof luat[f] !== 'function') throw new Error('trò ' + ma + ' thiếu ' + f); }); DS[ma] = luat; };

  TRO.he = k => D.vung.san + D.vung.he * k;
  TRO.bac = diem => (diem >= D.moc.vien ? 'vien' : diem >= D.moc.dat ? 'dat' : 'hong');
  // trò gán cho một chỗ (185 §3.3); null nếu không có hoặc chưa có mã
  TRO.gan = (nac, cho) => { const g = nac >= 2 && D.gan.find(x => nac <= x.toi), ma = g && g[cho]; return ma && DS[ma] ? ma : null; };
  TRO.thong = function (ma, nac, cho) {
    const o = D.tro[ma], n = (o.nac || []).find(x => nac <= x[0]) || (o.nac || []).slice(-1)[0];
    return Object.assign({}, o.goc, n && n[1], cho === 'pq' ? o.pq : null);
  };
  // nấc của bài thử tay: nấc thấp nhất dùng trò này, cùng biến thể (ts.bien) với bài thật
  TRO.nacThu = function (ma, nac, cho) {
    const b = TRO.thong(ma, nac, cho).bien;
    for (let n = 2; n < nac; n++) { const g = D.gan.find(x => n <= x.toi); if (['ng', 'ngq', 'pq'].some(c => g[c] === ma) && TRO.thong(ma, n, 'ng').bien === b) return n; }
    return nac;
  };
  // đề tất định theo chuỗi băm «hat»; thu: bài thử tay (trò có bộ mẫu thì lấy bộ luyện riêng)
  TRO.taoDe = function (ma, hat, nac, k, cho, thu) {
    let n = 0; const r = () => RNG.bam(hat + '|' + ma + '|' + n++);
    const de = DS[ma].taoDe({ r, ts: TRO.thong(ma, nac, cho), he: TRO.he(k), k, nac, cho, thu: !!thu });
    de.ma = ma; de.han = Math.min(D.han, Math.ceil(de.han)); if (!(de.han > 0)) throw new Error('trò ' + ma + ': đề không có han'); return de;
  };

  // một lượt chơi: nhap(e) xếp hàng sự kiện, toi(ms) tính tới thời điểm ấy. nhat = chuỗi nhập đã nhận, chơi lại ra đúng điểm này
  TRO.mo = function (de) {
    const L = DS[de.ma], B = D.buoc, tt = L.batDau(de), hang = []; tt.t = 0; let giu = false;
    const p = { ma: de.ma, de, tt, nhat: [], xong: false };
    p.nhap = function (e) {
      if (p.xong) return false;
      if (e.kieu === 'cham' ? giu : !giu) return false;             // một ngón: đang giữ thì bỏ ngón thứ hai; chưa giữ thì bỏ kéo / nhả
      if (e.kieu !== 'keo') giu = e.kieu === 'cham';
      const cuoi = p.nhat.length ? p.nhat[p.nhat.length - 1].t : 0;
      const s = { t: Math.max(tt.t, cuoi, +e.t || 0), kieu: e.kieu, x: kep(+e.x || 0, 0, 1), y: kep(+e.y || 0, 0, 1) };   // tới trễ (bước ấy đã tính) thì tính từ bước kế
      p.nhat.push(s); hang.push(s); return true;
    };
    p.toi = function (ms) {
      while (!p.xong && tt.t + B <= ms) {
        const den = tt.t + B, ds = []; while (hang.length && hang[0].t < den) ds.push(hang.shift());
        L.buoc(tt, B, ds, de); tt.t = den; if (tt.xong || den >= de.han) p.xong = true;
      }
      return p.xong;
    };
    p.diem = () => Math.round(kep(L.diem(tt, de) || 0, 0, 100));
    return p;
  };
  // chơi cả bài từ chuỗi nhập có sẵn
  TRO.choi = function (de, nhat) { const p = TRO.mo(de); nhat.forEach(e => p.nhap(e)); p.toi(de.han); return p; };
  // chơi bằng người chơi giả hoàn hảo của trò
  TRO.choiMau = function (de) {
    const p = TRO.mo(de), L = DS[de.ma];
    while (!p.xong) { (L.mau(p.tt, de) || []).forEach(e => p.nhap(Object.assign({ t: p.tt.t, x: 0.5, y: 0.5 }, e))); p.toi(p.tt.t + D.buoc); }
    return p;
  };
})();
