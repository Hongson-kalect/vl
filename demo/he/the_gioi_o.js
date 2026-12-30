/* TGO — bước 4.5 (the_gioi/173 O4: §4.5, §4.5b): thấy thế giới chạy trên bản đồ ô. Nạp sau mau_ban.js, trước ui/ban_do_o.js. Chỉ có ở ?dd=1. Tắt: ?tgo=0 (NPC cũng thôi đi tắt, như 4.4).
   Hai lớp như cũ: mô phỏng chạy trên nút – cạnh – giờ của tháng; ở đây chỉ TÍNH người đang ở ô nào, không bao giờ đổi p.node, không cất vị trí. Nên lưu, nạp, chạy ngầm đều ra cùng một chỗ.

   A. Người đi đường: đoạn 'di_lai' đang chạy trong kế hoạch tháng (p.kh.seg, nhu_cau.js) = [việc, từ, tới, giờ đầu, giờ cuối, , 1 nếu đi tắt]; phần giờ đã qua → ô trên chuỗi ô của cạnh (OBD.viTri) hoặc của lối tắt.
   B. Việc ngoài đường: nơi NPC săn, hái giải quyết gộp đầu tháng, không có giờ. Chỗ đó gọi TGO.ghi → p.oV = { t: tháng, v: [[loại, nút, khoá, trưởng nhóm]] } (chỉ ghi, không ảnh hưởng kết quả).
      Giờ: một đoạn trong tháng mà kế hoạch để người đó ở đúng nút ấy (p.lg + p.kh), chọn bằng RNG.bam(người, việc, tháng). Hết đoạn thì dấu biến mất. Ô: điểm tài nguyên, ổ, tinh anh của đúng việc đó; không có thì ô địa hình hợp quanh nút.
   C. Lối tắt: mỗi cạnh có thể có một lối theo ô nhanh hơn con đường (băng đồng, đường mòn), theo nấc và tháng, cùng công thức giờ với người chơi. NPC cân nhắc qua CN 'di_tat': giờ đỡ được ↔ nguy thêm (thú, địa hình của chính lối đó).
   D. Gặp trên ô = gặp ở nút: TGO.trong chạy đúng hàm có sẵn (hộp thoại, npcAct, DOISAN…) như đang đứng cạnh người đó ở nút của họ.
   Hàm: TGO.viTri(p) → { loai: 'di' | 'viec', o, … } | null    TGO.ds() mọi người đang ngoài đường    TGO.thay(x) trong tầm nhìn    TGO.gapDuoc(p)    TGO.gap(id)    TGO.theo(id) đuổi, chặn đường    TGO.cung(id)    TGO.nhapDoi(id)
         TGO.tat(a, b, nấc)    TGO.tatCua(p, a, b) lối tắt người này chọn    TGO.dangTat(p, a, b) lối của chặng đang áp    TGO.dauThu() ô có dấu đàn thú    TGO.trai(n) nơi là sơn trại
   Để lại: đoàn hàng (chưa có thực thể nào trong mã), quân và vùng chiến (bước 5.1). Mọi số TẠM. */
(function () {
  'use strict';
  const OBD = window.OBD, DIO = window.DIO;
  if (!OBD || !DIO || !window.GCH || !window.OCH || !window.NKH || !window.CN || typeof S === 'undefined' || /[?&]tgo=0(&|$)/.test(location.search)) return;
  const TGO = window.TGO = { dem: {} };
  const CF = TGO.CF = {
    tatIt: 0.02,                      // lối tắt phải nhanh hơn đường ít nhất 2 % thì mới đáng kể (tạm)
    gan: 1,                           // người đi đường: cách trong 1 ô là gặp được (tạm)
    viec: 3,                          // giữ tối đa mấy việc ngoài đường mỗi tháng (tạm)
    don: 5,                           // đuổi: chia đôi mấy lượt để tìm chỗ chặn (tạm)
    thu: { xa: 2, moi: 2, max: 6 },   // dấu thú: trong 2 ô quanh nút; mỗi phần đàn đầy ổ hiện 2 ô; tối đa 6 ô một nơi (tạm)
    trai: 5,                          // nơi có từ 5 thổ phỉ thì ghi là sơn trại (tạm)
  };
  const t = (k, b) => LOI.t('tgo.' + k, b), idx = () => TH.idx(), dem = k => { TGO.dem[k] = (TGO.dem[k] || 0) + 1; }, ngam = () => !!(window.TG && TG.ngam), tenNut = n => (NODE[n] || {}).ten || n;
  const hat = () => window.NPC_SEED || 1, bam = (...a) => RNG.bam(['tgo', hat()].concat(a).join('|')), song = p => p && !p.vo && !p.chet && !p.dead && !((p.giam || 0) > S.ngay);
  const biet = n => n === S.node || SM.tt(n) >= 1;

  // ---------- C. lối tắt ----------
  const DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1], N0 = OBD.w * OBD.h;
  let TAT = new WeakMap(), NUT = null, luot = 0;   // mảng dùng lại giữa các lần tìm (chạy hằng tháng cho mọi cạnh, mọi nấc có người): D giờ tới ô, C ô trước, L lượt ghi, X lượt đã xong
  const D = new Float64Array(N0), C = new Int32Array(N0), L0 = new Int32Array(N0), X = new Int32Array(N0), HG = [], HO = [], buocH = DX.map((x, h) => x + DY[h] * OBD.w);
  const day = (g, o) => { let n = HG.length; HG.push(g); HO.push(o); while (n) { const p = (n - 1) >> 1; if (!(g < HG[p] || (g === HG[p] && o < HO[p]))) break; HG[n] = HG[p]; HO[n] = HO[p]; n = p; } HG[n] = g; HO[n] = o; };
  const bo = () => { const g = HG.pop(), o = HO.pop(), m = HG.length; if (!m) return; let n = 0; for (;;) { let k = 2 * n + 1; if (k >= m) break; if (k + 1 < m && (HG[k + 1] < HG[k] || (HG[k + 1] === HG[k] && HO[k + 1] < HO[k]))) k++; if (!(HG[k] < g || (HG[k] === g && HO[k] < o))) break; HG[n] = HG[k]; HO[n] = HO[k]; n = k; } HG[n] = g; HO[n] = o; };
  const tinhTat = (a, b, nac, G) => {
    const s = OBD.nut(a), d = OBD.nut(b), ai = { nac, chuan: 1 }; if (s == null || d == null || OBD.hs(a, b, ai) == null) return null;
    const duong = OBD.gio(a, b, ai) * OBD.toc(ai), tran = duong * (1 - CF.tatIt), W = OBD.w, KM = OBD.o / TH.CF.kmGio * 0.54, dc = d % W, dh = (d - dc) / W;   // 0,54: dưới hệ số nhanh nhất của mọi loại đường (thuỷ 0,55), để bỏ sớm ô quá xa
    luot++; HG.length = HO.length = 0; D[s] = 0; L0[s] = luot; day(0, s);
    while (HG.length) {
      const x = HG[0], u = HO[0]; bo(); if (X[u] === luot) continue; X[u] = luot; if (u === d) break; const c = u % W;
      for (let h = 0; h < 8; h++) { const q = G[u * 8 + h]; if (q === Infinity) continue; const cw = c + DX[h]; if (cw < 0 || cw >= W) continue; const w = u + buocH[h], y = x + q; if (X[w] === luot || (L0[w] === luot && D[w] <= y) || (w !== d && NUT.a[w])) continue; if (y + Math.max(Math.abs(cw - dc), Math.abs((w - cw) / W - dh)) * KM >= tran) continue; D[w] = y; C[w] = u; L0[w] = luot; day(y, w); }
    }
    if (X[d] !== luot) return null; const o = [d]; while (o[0] !== s) o.unshift(C[o[0]]);
    const tg = D[d], gi = o.slice(1).map((j, k) => D[j] - D[o[k]]), r = [0, 0]; gi.forEach((x, k) => { const z = GCH.buoc(o[k], o[k + 1], { canh: null, duong: !!OBD.loaiB(o[k], o[k + 1]) }).r; r[0] += z[0] * x / tg; r[1] += z[1] * x / tg; });
    return { a, b, o, g: gi, t: tg, duong, r };   // g, t, duong: giờ chưa chia tốc độ người đi; r: [thú, cướp] mỗi giờ, trung bình cả lối
  };
  // mọi lối tắt của người nấc nac trong tháng này: nơi → nơi kề → lối (phần lớn cạnh không có)
  const bangTat = nac => {
    const v = OBD.khoa(S); let T = TAT.get(v); if (!T || T.ver !== OBD.ver || T.nC !== DATA.ban_do.canh.length) { OBD.nut(S.node); TAT.set(v, T = { ver: OBD.ver, nC: DATA.ban_do.canh.length, n: [] }); }
    let z = T.n[nac]; if (z) return z; if (!NUT || NUT.ver !== T.ver) { NUT = { ver: T.ver, a: new Uint8Array(N0) }; for (const n of DATA.ban_do.nut) { const o = OBD.nut(n.id); if (o != null) NUT.a[o] = 1; } }
    z = {}; const G = OBD.bangGio({ nac, chuan: 1 }); for (const e of DATA.ban_do.canh) { if (!ADJ[e.a] || !ADJ[e.a][e.b]) continue; const x = tinhTat(e.a, e.b, nac, G); if (!x) continue; (z[e.a] = z[e.a] || {})[e.b] = x; (z[e.b] = z[e.b] || {})[e.a] = { a: e.b, b: e.a, o: x.o.slice().reverse(), g: x.g.slice().reverse(), t: x.t, duong: x.duong, r: x.r }; }
    return T.n[nac] = z;
  };
  // lối tắt của cạnh a → b cho người nấc nac trong tháng này; null = không có lối nào nhanh hơn đường. Đi ngược thì vẫn lối đó
  TGO.tat = (a, b, nac) => { if (!OBD.dh) return null; const z = bangTat(Math.max(1, Math.min(19, nac || 1)))[a]; return (z && z[b]) || null; };
  TGO.gioTat = (T, p) => { const n = Math.max(1, Math.min(19, p.nac || 1)); const G = OBD.bangGio({ nac: n, chuan: 1 }); let g = 0; for (let k = 1; k < T.o.length; k++) g += G[T.o[k - 1] * 8 + huong(T.o[k - 1], T.o[k])]; return g / OBD.toc(p); };
  const huong = (i, j) => { const x = j % OBD.w - i % OBD.w, y = Math.floor(j / OBD.w) - Math.floor(i / OBD.w); for (let h = 0; h < 8; h++) if (DX[h] === x && DY[h] === y) return h; return 0; };
  if (!CN.hd.di_tat) CN.dangKyHD('di_tat', { nhu: 'di_duong', loi: ['can_qua'], hai: ['nguy_cong'] });   // cùng hai yếu tố với 'di_xa': cần đi (ở đây là giờ đỡ được) ↔ nguy trên đường
  const gio0 = DG.gio; DG.gio0 = gio0;
  // giờ đỡ được quy ra phần của tháng, nguy bằng tháng thu nhập: cùng cách đổi với GCH.duongNpc
  TGO.can = (p, a, b, T) => { const d = (gio0(p, a, b) - TGO.gioTat(T, p)) / TH.CF.gioThang, n = GCH.haiNpc(p, a, b, undefined, T) - GCH.haiNpc(p, a, b, undefined, null); return CN.xet(p, 'di_tat', { can: d + Math.max(0, -n), nguy: Math.max(0, n) }); };
  TGO.tatCua = (p, a, b) => { if (!p || p === S || p.vo) return null; const T = TGO.tat(a, b, p.nac); return T && TGO.can(p, a, b, T).diem > 0 ? T : null; };
  DG.gio = function (p, a, b) { const T = TGO.tatCua(p, a, b); return T ? TGO.gioTat(T, p) : gio0.apply(this, arguments); };
  // chặng đang áp (nhu_cau.js ap → GCH.npcQua): theo đúng lựa chọn lúc lập kế hoạch; đi theo cách khác (đoàn…) thì chọn tại chỗ
  TGO.dangTat = (p, a, b) => { const s = p.kh && p.kh.seg[p.kh.i], T = s && s[0] === 'di_lai' && s[1] === a && s[2] === b ? (s[6] ? TGO.tat(a, b, p.nac) : null) : TGO.tatCua(p, a, b); dem(T ? 'qua_tat' : 'qua_duong'); return T; };

  // ---------- B. sổ việc ngoài đường ----------
  TGO.ghi = (doi, loai, n, khoa) => { const T = idx(); for (const p of doi) { if (!p || p === S || p.id == null) continue; const x = p.oV && p.oV.t === T ? p.oV : (p.oV = { t: T, v: [] }); if (x.v.length < CF.viec) x.v.push([loai, n, khoa, doi[0].id]); } };
  const doan = (p, T) => {   // các đoạn của tháng T mà kế hoạch để p ở một nút: đã qua (p.lg) + còn lại (p.kh)
    const ra = p.lg && p.lg.th === T ? p.lg.s.map(s => ({ n: s[0], a: s[1], b: s[2], v: s[3] })) : [], kh = p.kh; if (kh && kh.th === T) for (let i = kh.i; i < kh.seg.length; i++) { const s = kh.seg[i]; if (s[0] !== 'di_lai' && s[5] == null) ra.push({ n: s[1], a: s[3], b: s[4], v: s[0] }); } return ra; };
  const NGHI = { nghi: 1, chua_thuong: 1 };
  TGO.khung = (p, k) => {   // đoạn giờ dành cho việc thứ k của tháng; null = không có đoạn nào ở đúng nút
    const x = p.oV, v = x && x.v[k]; if (!v) return null; let L = doan(p, x.t).filter(s => s.n === v[1] && s.b - s.a > 0.3); if (L.some(s => !NGHI[s.v])) L = L.filter(s => !NGHI[s.v]); let tot = null; for (const s of L) { const h = bam(p.id, v[0], v[2], k, x.t, s.a); if (!tot || h > tot[0]) tot = [h, s]; } return tot && tot[1]; };
  const LON = { yt: 1, du: 1, vat: 1 };   // thú dữ, yêu thú: có giao chiến
  let CHO = null; const oViec = (p, v, T) => {
    const [l, n, k, ch] = v, kh = [hat(), OBD.ver, T, OCH.khoaCho()].join('#'); if (!CHO || CHO.kh !== kh) CHO = { kh, m: new Map() };
    if (l === 'hai') { const x = OCH.lay('tn:' + k); if (x) return x.o; }
    if (l === 'vat') { const x = OCH.ds().find(z => z.loai === 'bai' && z.n === n && (z.v.nl || []).some(y => y[0] === k)); if (x) return x.o; }
    if (l === 'yt' && window.YTO) { const o = YTO.oCua(n, k); if (o != null) return o; const x = OCH.lay('o:' + n + '|' + k); if (x) return x.o; }
    const id = 'tgo|' + [hat(), ch, l, k, T].join('|') + '|' + n; if (!CHO.m.has(id)) CHO.m.set(id, OCH.cho(id, n, () => false)); return CHO.m.get(id);
  };

  // ---------- A. ai đang ở ô nào ----------
  const gioNay = () => S.gio || 0;
  TGO.viTri = (p, luc) => {
    if (!song(p) || (NKH.hoan && NKH.hoan(p))) return null; const kh = p.kh, g = luc == null ? gioNay() : luc; if (!kh || kh.th !== idx()) return null;
    const s = kh.seg.find((x, i) => i >= kh.i && x[3] <= g + 1e-9 && g < x[4] - 1e-9); if (!s) return null;
    if (s[0] === 'di_lai') {
      if (s[1] === s[2] || (luc == null && p.node !== s[1])) return null; const f = Math.max(0, Math.min(1, (g - s[3]) / Math.max(1e-9, s[4] - s[3]))), T = s[6] ? TGO.tat(s[1], s[2], p.nac) : null, z = T ? tren(T, f) : OBD.chuoi(s[1], s[2]) && OBD.viTri(s[1], s[2], f); if (!z) return null;
      let o = z.o, k = z.k; const c = T ? T.o : OBD.chuoi(s[1], s[2]); if (o === c[0]) return null; if (OBD.nutO(o)) o = c[c.length - 2] === c[0] ? null : c[c.length - 2]; if (o == null) return null;   // còn trong nơi thì chưa hiện; tới sát nơi đến thì đứng ở ô ngoài cùng tới khi vào
      return { loai: 'di', p, o, k, a: s[1], b: s[2], f, tat: !!T, s };
    }
    if (p.bt > 0 || !p.oV || p.oV.t !== kh.th) return null;
    for (let i = 0; i < p.oV.v.length; i++) { const v = p.oV.v[i], w = v[1] === p.node && TGO.khung(p, i); if (!w || !(w.a <= g + 1e-9 && g < w.b - 1e-9)) continue; const o = oViec(p, v, kh.th); if (o != null) return { loai: 'viec', p, o, v: v[0], n: v[1], khoa: v[2], ch: v[3], danh: !!LON[v[0]], a0: w.a, b0: w.b }; }
    return null;
  };
  const tren = (T, f) => { let x = f * T.t, k = 0; while (k < T.g.length - 1 && x > T.g[k]) { x -= T.g[k]; k++; } const le = Math.max(0, Math.min(1, x / T.g[k])); return { o: T.o[le < 0.5 ? k : k + 1], k, le }; };
  TGO.ds = () => { const ra = []; if (S.node && !ngam()) for (const p of NPCS) { const x = TGO.viTri(p); if (x) ra.push(x); } return ra; };
  TGO.thay = x => !!x && DIO.lop()[x.o] === 2;
  TGO.o = o => (DIO.lop()[o] === 2 ? TGO.ds().filter(x => x.o === o) : []);
  TGO.vang = p => !ngam() && !(S.ay && S.ay.npc === p.id) && !!TGO.viTri(p);
  const canh = (i, j) => Math.max(Math.abs(OBD.cot(i) - OBD.cot(j)), Math.abs(OBD.hang(i) - OBD.hang(j)));
  TGO.gapDuoc = p => { if (!DIO.ngoai() || !song(p)) return false; if (S.ay && S.ay.npc === p.id) return true; const x = TGO.viTri(p); return !!x && canh(x.o, DIO.o()) <= (x.loai === 'di' ? CF.gan : 0); };
  TGO.quanhDay = () => (DIO.ngoai() ? TGO.ds().filter(x => canh(x.o, DIO.o()) <= (x.loai === 'di' ? CF.gan : 0)) : []);

  // ---------- thú, sơn trại ----------
  let THU = null; TGO.dauThu = () => {   // đàn đã lan khỏi ổ gốc, và nơi đang thú hoạn: [{ o, n, l, hoan }], càng đông càng nhiều ô
    if (!window.DSAN || !S.node) return []; const Y = DSAN.dan(), kh = [hat(), OBD.ver, idx(), OT ? OT.ver : 0].join('#'); if (THU && THU.kh === kh && THU.Y === Y) return THU.ds; const nut = {}, ds = [], da = new Set();
    for (const k of Object.keys(Y).sort()) { if (Y[k][0] < 1) continue; const i = k.indexOf('|'), n = k.slice(0, i), l = k.slice(i + 1), h = !!(window.THO && THO.o(n)); if (!h && Y[k][1] === n) continue; if (OBD.nut(n) == null) continue; (nut[n] = nut[n] || []).push([l, DSAN.dayL(n, l), h]); }
    for (const n in nut) { const N = OBD.nut(n), O = []; for (let y = -CF.thu.xa; y <= CF.thu.xa; y++) for (let x = -CF.thu.xa; x <= CF.thu.xa; x++) { const j = OBD.so(OBD.cot(N) + x, OBD.hang(N) + y); if (j < 0 || OBD.nutO(j) || OCH.tai1(j) || OBD.CF.ngoai[OBD.dia(j).id] == null) continue; O.push(j); }
      let con = CF.thu.max; for (const [l, d, h] of nut[n]) { const c = Math.min(con, Math.max(1, Math.round(d * CF.thu.moi * (h ? 2 : 1)))); O.filter(j => !da.has(j)).map(j => [bam('thu', n, l, idx(), j), j]).sort((a, b) => a[0] - b[0]).slice(0, c).forEach(([, j]) => { da.add(j); ds.push({ o: j, n, l, hoan: h }); con--; }); if (con <= 0) break; } }
    THU = { kh, Y, ds }; return ds;
  }; const OT = window.OT;
  // sơn trại = nơi từ CF.trai thổ phỉ sống trở lên lấy làm chỗ ở (đi vắng một chuyến không mất trại) (người thật trong mô phỏng; dẹp hết thì hết là trại)
  let TR = null; TGO.trai = n => { const k = idx() + '|' + hat(); if (!TR || TR.k !== k || TR.n0 !== NPCS[0]) { TR = { k, n0: NPCS[0], c: {} }; for (const p of NPCS) if (song(p) && /^(son_tac|hai_tac)$/.test(p.tp)) { const o = p.nha || p.node; TR.c[o] = (TR.c[o] || 0) + 1; } } return (TR.c[n] || 0) >= CF.trai; };

  // ---------- D. gặp ----------
  // chạy f như đang đứng cạnh p ở nút của p; vẽ lại một lần sau khi đã trả ô (cùng cách với OCH.trongNut)
  TGO.trong = (p, f) => {
    const o = S.o, n = p.node, r0 = window.render, t0 = window.thuTrigger; if (!o) return f(); p.gapO = idx(); delete S.o; S.node = n; S.dd = (window.npcLoc && npcLoc(p)) || 'hub'; window.render = () => {}; window.thuTrigger = () => false;
    try { return f(); } finally { window.render = r0; window.thuTrigger = t0; if (S.node === n && !S.phu && !((S.giam_den || 0) > S.ngay)) { S.node = o.tu; S.o = o; S.dd = 'hub'; } else delete S.o_den; if (typeof render === 'function') render(); }
  };
  TGO.gap = id => { const p = NPCS[id]; if (!p || !TGO.gapDuoc(p) || DIO.chan()) return false; S.npc = p.id; S.npcMsg = ''; if (window.UI && UI.st) UI.st.npcAn = false; dem('gap'); return true; };
  const act0 = window.npcAct; window.npcAct = function (id) { const p = NPCS[id], th = this, ar = arguments; return p && DIO.ngoai() && TGO.gapDuoc(p) ? TGO.trong(p, () => act0.apply(th, ar)) : act0.apply(th, ar); }; if (window.DEMO && DEMO.npcAct) DEMO.npcAct = window.npcAct;
  // nút do lớp khác gắn thêm vào hộp thoại (đoạt vật, rủ đi săn…) gọi thẳng hàm của nó: bấm lúc ở ngoài đường thì cũng chạy trong bối cảnh này
  const hoi = window.UI && UI.el && UI.el.hoi; if (hoi && hoi.addEventListener) hoi.addEventListener('click', e => { const b = !e.cancelBubble && DIO.ngoai() && S.npc != null && e.target.closest && e.target.closest('[data-na]'), p = b && NPCS[S.npc]; if (!p || !b.onclick || !TGO.gapDuoc(p)) return; e.stopImmediatePropagation(); e.preventDefault(); TGO.trong(p, () => b.onclick.call(b, e)); }, true);
  // vừa nói chuyện với người chơi ngoài đường (hảo cảm đổi bậc làm kế hoạch lập lại): đi hết chặng, làm hết đoạn đang dở rồi mới lập lại, không thì họ biến về nơi xuất phát ngay trước mắt
  TGO.giuDoan = (p, s, luc) => p.gapO === idx() && s[3] < luc - 1e-9 && s[4] > luc + 1e-9 && p.node === s[1] && !(p.bt > 0) && !((p.giam || 0) > S.ngay);
  // nhập đội đang săn: cùng luật với «Rủ đi săn» ở nút (DOISAN.moi). Vào đội rồi: đánh thủ lĩnh ở ô (DAUO) thì thú yếu đi theo đội; loài mà nơi đó có điểm săn thì săn cả đội (DOISAN.san, chia phần như cũ)
  TGO.nhapDoi = id => { const p = NPCS[id]; if (!p || !window.DOISAN || !TGO.gapDuoc(p)) return null; dem('nhap_doi'); return TGO.trong(p, () => String(DOISAN.moi(p))); };
  const monSan = x => (window.DOISAN && DOISAN.quaiO ? DOISAN.quaiO(x.n).find(id => (x.v === 'vat' ? id === x.khoa : TN.nl[id].t.includes(x.khoa))) : null) || null;
  TGO.sanDoi = id => { const p = NPCS[id], x = p && TGO.viTri(p), m = x && x.danh && TGO.trongDoi(p) && TGO.gapDuoc(p) && monSan(x); if (!m) return null; const l0 = window.log, chu = []; window.log = function (s) { chu.push(String(s).replace(/<[^>]*>/g, '')); return l0.apply(this, arguments); }; try { TGO.trong(p, () => DOISAN.san(m)); } finally { window.log = l0; } TH.dongBo(); return chu.slice(-2).join(' '); };
  TGO.trongDoi = p => !!(window.DOISAN && DOISAN.doiNc && DOISAN.doiNc().includes(p));

  // ---------- đuổi theo, chặn đường, đi cùng ----------
  // ô nên tới để chặn p: chỗ p sẽ đứng khi mình tới nơi; p tới nút trước thì tới nút đó
  TGO.don = p => {
    const x = TGO.viTri(p); if (!x) return OBD.nut(p.node); if (x.loai === 'viec') return x.o; const g0 = gioNay(), het = x.s[4], den = OBD.nut(x.s[2]), o0 = DIO.o();
    const thua = g => { const z = TGO.viTri(p, g), o = z ? z.o : den, r = o === o0 ? { gio: 0 } : DIO.tim(o); return [o, r && r.gio != null ? r.gio - (g - g0) : Infinity]; };   // > 0: tới đó thì họ đã đi qua
    if (thua(het)[1] > 0) return den === o0 ? x.o : den; let a = g0, b = het, o = den; for (let i = 0; i < CF.don; i++) { const m = (a + b) / 2, r = thua(m); if (r[1] > 0) a = m; else { b = m; o = r[0]; } }
    return o === o0 ? x.o : o;   // họ sắp qua đúng chỗ mình đứng: đi ngược lại phía họ
  };
  const maDoan = p => { const x = TGO.viTri(p); return x ? [x.loai, x.o === undefined ? '' : x.loai === 'di' ? x.b + x.s[3] : x.o].join('|') : 'o|' + p.node; };   // còn đi đúng đoạn đó thì chỗ chặn đã tính vẫn đúng
  TGO.theo = id => { const p = NPCS[id]; if (!song(p)) return null; const o = TGO.don(p); if (o == null || o === DIO.o()) return null; S.oTheo = { id: p.id, d: o, m: maDoan(p) }; DIO.dat(o); dem('theo'); return o; };
  TGO.dangTheo = () => (S.oTheo && S.o_den === S.oTheo.d ? NPCS[S.oTheo.id] : null);
  DIO.moc.push(r => {
    const h = S.oTheo; if (!h) return null; const p = NPCS[h.id], thoi = (k, n) => { delete S.oTheo; if (S.o_den === h.d || S.o_den == null) DIO.dat(null); return { t: t(k, { ten: p ? p.ten : '', noi: n ? tenNut(n) : p ? tenNut(p.node) : '' }) }; };
    if (S.o_den != null && S.o_den !== h.d) { delete S.oTheo; return null; }   // người chơi đã chọn đích khác
    if (!song(p)) return thoi('mat_dau'); if (TGO.gapDuoc(p)) { dem('kip'); return thoi('kip'); } if (r.nut && r.nut === p.node && !TGO.viTri(p)) return thoi('da_vao');
    { const x = r.nut && TGO.viTri(p); if (x && x.loai === 'di' && x.b === r.nut) return thoi('toi_truoc', r.nut); }
    if (h.m === maDoan(p) && S.o_den === h.d) return null; h.m = maDoan(p); const o = TGO.don(p); if (o == null || o === DIO.o()) return thoi('mat_dau'); if (S.o_den !== o) { h.d = o; DIO.dat(o); } return null;
  });
  TGO.cung = id => { const p = NPCS[id], x = p && TGO.viTri(p); if (!x || x.loai !== 'di') return null; const o = OBD.nut(x.b); DIO.dat(o); return o; };

  // ---------- chữ ----------
  const loaiThu = x => (x.v === 'vat' ? ((window.TN && TN.nl[x.khoa]) || {}).t : x.khoa);
  TGO.chu = x => { const b = { ten: x.p.ten, cv: x.p.cv || t('vo_danh') }; if (x.loai === 'di') return t(x.tat ? 'di_tat' : 'di', Object.assign(b, { noi: biet(x.b) ? tenNut(x.b) : LOI.t('o.ui.noi_la') })); if (x.v === 'hai') return t('hai', b); return t(x.v === 'vat' ? 'san_vat' : 'san', Object.assign(b, { loai: loaiThu(x) })); };
  TGO.chuThu = o => { if (DIO.lop()[o] !== 2) return ''; const z = TGO.dauThu().find(x => x.o === o); return z ? t(z.hoan ? 'thu_hoan' : 'thu_lan', { loai: z.l }) : ''; };
  // việc làm được với người ở ô o: [{ k, id, nhan }]
  TGO.viec = o => {
    const ra = [], day = DIO.ngoai() && o === DIO.o();
    if (day) for (const x of TGO.quanhDay().slice(0, 4)) { ra.push({ k: 'gap', id: x.p.id, nhan: t('v.gap', { ten: x.p.ten }) }); if (x.loai === 'di') ra.push({ k: 'cung', id: x.p.id, nhan: t('v.cung', { noi: biet(x.b) ? tenNut(x.b) : LOI.t('o.ui.noi_la') }) }); else if (x.danh && window.DOISAN) { if (!TGO.trongDoi(x.p)) ra.push({ k: 'doi', id: x.p.id, nhan: t('v.doi', { ten: x.p.ten }) }); else if (monSan(x)) ra.push({ k: 'san', id: x.p.id, nhan: LOI.t('och.nut', { ten: t('v.san', { ten: x.p.ten }), tl: Math.round(NTT.CF.tamNg * (window.NHA && NHA.heTam ? NHA.heTam() : 1)) }) }); } }
    else for (const x of TGO.o(o).filter(z => z.loai === 'di').slice(0, 3)) ra.push({ k: 'theo', id: x.p.id, nhan: t('v.theo', { ten: x.p.ten }) });
    return ra;
  };
  (window.QUEN = window.QUEN || []).push(() => { TAT = new WeakMap(); CHO = null; THU = null; TR = null; });
})();
