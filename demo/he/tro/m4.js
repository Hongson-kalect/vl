/* M4 «Nối điểm màu» — LUẬT (185 §3.3). Lưới n × n, năm cặp điểm theo ngũ hành; đặt ngón ở một điểm rồi kéo qua ô kề tới điểm cùng hành. Đường không cắt nhau.
   Độ khớp = moi_cap mỗi cặp nối được + phu_kin khi nối đủ và phủ kín lưới − xoa mỗi lần xoá vẽ lại. Lùi ngay trong đường đang kéo không tính là xoá; đặt ngón ở ô cuối đường dở thì vẽ tiếp.
   Gợi ý theo hệ số vùng: dưới goi[0] không; tới goi[1] một đường vẽ sẵn; trên goi[1] hai đường (đường vẽ sẵn tính là đã nối, không xoá được). Giờ = giay × hệ số.
   ts: luoi cạnh lưới · giay ms · moi_cap, phu_kin, xoa điểm · goi hai mốc hệ số. Bộ mẫu: DATA_HE.thu_thach.tro.M4.mau / mau_thu (sinh bằng tools/he/x34_sinh_luoi_m4.js). */
(function () {
  'use strict'; if (!window.TRO) return;
  const HANH = ['kim', 'moc', 'thuy', 'hoa', 'tho'];
  const doc = m => m.split(' ').map(d => d.split('').map(c => parseInt(c, 36)));
  // lật rồi xoay một ô trên lưới n
  const bien = (o, n, lat, xoay) => { let h = Math.floor(o / n), c = o % n; if (lat) c = n - 1 - c; for (let i = 0; i < xoay; i++) { const t = h; h = c; c = n - 1 - t; } return h * n + c; };
  // hình lưới trong khung: cạnh ô và góc trên trái, đơn vị bề rộng khung
  const hinh = de => { const o = 1 / de.n; return { o, x: 0, y: (1 / TRO.D.ti_le - 1) / 2 }; };
  const oTai = (de, X, Y) => { const g = hinh(de), c = Math.floor((X - g.x) / g.o), h = Math.floor((Y - g.y) / g.o); return c >= 0 && h >= 0 && c < de.n && h < de.n ? h * de.n + c : -1; };
  const tamO = (de, o) => { const g = hinh(de); return { x: g.x + (o % de.n + 0.5) * g.o, y: (g.y + (Math.floor(o / de.n) + 0.5) * g.o) * TRO.D.ti_le }; };
  const dau = (de, i) => de.duong[i][0], cuoi = (de, i) => de.duong[i][de.duong[i].length - 1];
  const laDau = (de, i, o) => o === dau(de, i) || o === cuoi(de, i);
  const noi = (de, tt, i) => { const d = tt.d[i]; return d.length > 1 && laDau(de, i, d[0]) && laDau(de, i, d[d.length - 1]) && d[0] !== d[d.length - 1]; };
  const soNoi = (de, tt) => de.duong.reduce((a, x, i) => a + (noi(de, tt, i) ? 1 : 0), 0);
  const phuKin = (de, tt) => soNoi(de, tt) === 5 && tt.d.reduce((a, d) => a + d.length, 0) === de.n * de.n;
  const chu = (tt, o) => tt.d.findIndex(d => d.includes(o));

  // kéo sang ô kề o của đường i đang vẽ; false = bị chặn
  function buocO(de, tt, i, o) {
    const d = tt.d[i], k = d.indexOf(o);
    if (k >= 0) { d.length = k + 1; return true; }                                   // lùi lại
    if (noi(de, tt, i) || (chu(tt, o) >= 0)) return false;
    if (de.duong.some((x, j) => j !== i && laDau(de, j, o))) return false;
    d.push(o); return true;
  }
  // ngón tới (X, Y): đi từng quãng nhỏ theo đường ngón, để kéo nhanh không nhảy ô
  function keo(de, tt, X, Y) {
    const i = tt.ve, [X0, Y0] = tt.vt, g = hinh(de), so = Math.max(1, Math.ceil(Math.hypot(X - X0, Y - Y0) / (g.o / 4)));
    for (let s = 1; s <= so; s++) {
      const dich = oTai(de, X0 + (X - X0) * s / so, Y0 + (Y - Y0) * s / so); if (dich < 0) continue;
      for (let dem = 0; dem < 2 * de.n; dem++) {
        const d = tt.d[i], o = d[d.length - 1]; if (o === dich) break;
        const dh = Math.floor(dich / de.n) - Math.floor(o / de.n), dc = dich % de.n - o % de.n;
        const ngang = Math.sign(dc), doc = Math.sign(dh) * de.n, thu = Math.abs(dc) >= Math.abs(dh) ? [ngang, doc] : [doc, ngang];
        if (!thu.some(b => b && buocO(de, tt, i, o + b))) break;
      }
    }
    tt.vt = [X, Y];
  }
  function cham(de, tt, X, Y) {
    tt.ve = -1; const o = oTai(de, X, Y); if (o < 0) return;
    let i = de.duong.findIndex((x, j) => laDau(de, j, o)); if (i < 0) i = chu(tt, o);
    if (i < 0 || de.goi.includes(i)) return;
    const d = tt.d[i];
    if (d.length && d[d.length - 1] === o && !noi(de, tt, i)) { /* vẽ tiếp từ ô cuối */ }
    else {
      if (d.length > 1) tt.xoa++;                                                      // bỏ nét đã vẽ
      if (laDau(de, i, o)) tt.d[i] = [o]; else d.length = d.indexOf(o) + 1;
    }
    tt.ve = i; tt.vt = [X, Y];
  }

  TRO.dangKy('M4', {
    HANH, hinh, tamO, oTai, noi, soNoi, phuKin, doc,
    taoDe(c) {
      const s = c.ts, n = s.luoi, M = TRO.D.tro.M4, L = (c.thu && M.mau_thu[n]) || M.mau[n];
      const xao = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(c.r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
      const goc = doc(L[Math.floor(c.r() * L.length)]), lat = c.r() < 0.5, xoay = Math.floor(c.r() * 4);
      const duong = xao(goc).map(d => d.map(o => bien(o, n, lat, xoay)));                // xáo thứ tự = đổi màu
      const so = c.he < s.goi[0] ? 0 : c.he <= s.goi[1] ? 1 : 2;
      return { n, duong, goi: xao([0, 1, 2, 3, 4]).slice(0, so), moi_cap: s.moi_cap, phu_kin: s.phu_kin, tru: s.xoa, han: s.giay * c.he };
    },
    batDau: de => ({ d: de.duong.map((x, i) => (de.goi.includes(i) ? x.slice() : [])), ve: -1, vt: [0, 0], xoa: 0 }),
    buoc(tt, dt, nhap, de) {
      for (const e of nhap) {
        const X = e.x, Y = e.y / TRO.D.ti_le;
        if (e.kieu === 'cham') cham(de, tt, X, Y);
        else if (tt.ve >= 0) { keo(de, tt, X, Y); if (e.kieu === 'nha') tt.ve = -1; }
        if (phuKin(de, tt)) { tt.xong = true; break; }
      }
    },
    diem: (tt, de) => soNoi(de, tt) * de.moi_cap + (phuKin(de, tt) ? de.phu_kin : 0) - tt.xoa * de.tru,
    vung: de => de.han,
    // người chơi giả: cứ 80 ms đi một ô theo lời giải
    mau(tt, de) {
      if (tt.t % 80) return null;
      const i = de.duong.findIndex((x, j) => !noi(de, tt, j)); if (i < 0) return null;
      const x = de.duong[i], d = tt.d[i];
      if (tt.ve !== i) return [Object.assign({ kieu: 'cham' }, tamO(de, x[0]))];
      const k = d.length, e = [Object.assign({ kieu: 'keo' }, tamO(de, x[k]))];
      if (k === x.length - 1) e.push(Object.assign({ kieu: 'nha' }, tamO(de, x[k])));
      return e;
    }
  });
})();
