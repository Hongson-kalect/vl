/* BAI — bãi tài nguyên có tồn (the_gioi/193 §7, người dùng 2026-12-28): vật mọc theo tháng, bị yêu thú ăn, héo; hái thì mất.
   Bãi = điểm vùng dược / địa bảo trong TN.diem. Mỏ giữ trữ lượng, bãi thú theo đàn (không đổi).
   M = bậc thú cao nhất ở nút chủ, c = cường độ yêu thú ở nút chủ. Mức sinh q × (1 + a × M). Vật thường bậc 3 cần M ≥ 1; hiếm / kỳ trân bậc 4 cần 2, bậc 5 cần 3.
   Vật thường: một con số tồn (bị ăn theo tỉ lệ, héo, có trần). Vật quý: từng vật có tháng mọc, sống CF.tho tháng, không bị ăn.
     S.bai = { t: tháng đã tính, d: { mã điểm: [tồn thường, [[mã vật, tháng mọc], …]] } }
     BAI.co(d)  BAI.ton(d) số vật lấy được   BAI.lay(d, n) → [{ id, n }]   BAI.du(x) đủ để hiện dấu   BAI.mon(d) món đang sinh được
   NPC và người chơi dùng chung tồn qua TNKT.con / TNKT.lay. Cần OCH (?dd=1); tắt: ?bai=0. Mọi số TẠM. */
(function () {
  'use strict';
  const OBD = window.OBD, OCH = window.OCH, TNKT = window.TNKT;
  if (!OBD || !OCH || !window.TN || !window.THUTHAP || !window.RNG || typeof S === 'undefined' || /[?&]bai=0(&|$)/.test(location.search)) return;
  const BAI = window.BAI = {};
  const CF = BAI.CF = {
    tang: 1,               // mỗi bậc thú thêm chừng này lần mức sinh (tạm)
    an: [0.25, 0.25, 0.1], // bị ăn mỗi tháng × cường độ, theo bậc vật 1, 2, 3 trở lên (tạm)
    heo: 1 / 12,           // vật thường héo mỗi tháng (tạm)
    tran: 6, tranMin: 3,   // trần = q × tran (tạm)
    quy: { 4: m => (m - 1) / 24, 5: () => 1 / 60 }, quyMax: 2, tho: 24,   // nhịp sinh mỗi tháng, tối đa mỗi nguồn, số tháng sống của vật quý (tạm)
    gio: 2, luot: 2,       // hái một lượt: giờ thu hoạch (chưa kể đi), số vật (tạm)
    hien: 3,               // tồn từ chừng này mới hiện dấu trên bản đồ (người dùng)
    dau: 12,               // đầu ván coi như đã mọc chừng này tháng (tạm)
  };
  const NL = TN.nl, QUY = id => NL[id].h === 'hiem' || NL[id].h === 'ky_tran';
  const nguong = id => (NL[id].d <= 2 ? 0 : NL[id].d - 2);
  const DS = TN.diem.filter(d => (d.l === 'vung_duoc' || d.l === 'dia_bao') && OBD.nut(d.n) != null), THEO = new Map(DS.map(d => [d.id, d]));
  BAI.co = d => !!d && THEO.has(d.id);

  // bậc thú từng nút, tính lại mỗi tháng
  let BAC = null, bacT = -1; (window.QUEN = window.QUEN || []).push(() => { BAC = null; });   // tổng thú theo tháng: thế giới vừa thay thì tính lại
  const bac = n => {
    const t = TH.idx(); if (!BAC || bacT !== t) { BAC = {}; bacT = t; const D = window.DSAN, Y = D && D.dan ? D.dan() : {}; for (const k in Y) { if (!(Y[k][0] > 0)) continue; const i = k.indexOf('|'), m = k.slice(0, i); BAC[m] = Math.max(BAC[m] || 0, D.bacYt(m, k.slice(i + 1))); } }
    return BAC[n] || 0;
  };
  const cuong = n => (window.YTO && YTO.muc ? Math.min(1, YTO.muc(n)) : 0);
  BAI.nguy = d => 0.5 + cuong(d.n);   // nhân vào khả năng bị thương khi hái ở bãi: nơi nhiều thú thì nguy hơn (tạm)
  BAI.mon = d => d.nl.filter(([id]) => NL[id] && bac(d.n) >= nguong(id));
  const thuong = d => BAI.mon(d).filter(([id]) => !QUY(id));

  const moc = (d, x, t) => {   // một tháng
    const M = bac(d.n), c = cuong(d.n), th = thuong(d);
    if (th.length) { const tong = th.reduce((a, z) => a + z[1], 0), k = th.reduce((a, [id, w]) => a + w * CF.an[Math.min(3, NL[id].d) - 1], 0) / tong;
      x[0] = Math.min(Math.max(CF.tranMin, Math.round(CF.tran * d.q)), (x[0] + d.q * (1 + CF.tang * M)) * (1 - k * c) * (1 - CF.heo)); }
    else x[0] *= 1 - CF.heo;
    x[1] = x[1].filter(z => t - z[1] < CF.tho);
    for (const [id] of BAI.mon(d)) { if (!QUY(id) || x[1].filter(z => z[0] === id).length >= CF.quyMax) continue; const f = CF.quy[Math.min(5, Math.max(4, NL[id].d))]; if (RNG.bam(['bai', window.NPC_SEED || 1, d.id, id, t].join('|')) < f(M)) x[1].push([id, t]); }
  };
  const so = () => {   // tính bù tới tháng này
    const nay = TH.idx(); let s = S.bai;
    if (!s) { s = S.bai = { t: nay - CF.dau, d: {} }; for (const d of DS) s.d[d.id] = [0, []]; }
    while (s.t < nay) { s.t++; for (const d of DS) moc(d, s.d[d.id] || (s.d[d.id] = [0, []]), s.t); }
    return s;
  };
  const cua = d => so().d[d.id] || (so().d[d.id] = [0, []]);
  BAI.ton = d => { const x = cua(d); return Math.floor(x[0]) + x[1].length; };
  // hiện ra màn: phần thường tính theo món (202), vật quý đếm cái
  BAI.tonMon = d => { const x = cua(d), n = (d.nl || [])[0]; return Math.floor(x[0] * (n ? slMon(TN.nl[n[0]].t, 1) : 1) + 1e-6) + x[1].length; };
  BAI.quy = d => cua(d)[1].map(([id, t]) => ({ id, con: CF.tho - (TH.idx() - t) }));
  BAI.du = x => !x || (x.loai !== 'duoc' && x.loai !== 'bao') || !BAI.co(x.v) || BAI.ton(x.v) >= CF.hien;

  // lấy tối đa n vật: vật quý trước, rồi vật thường theo tỉ lệ cường độ
  BAI.tranTru = d => Math.max(CF.tranMin, Math.round(CF.tran * d.q));
  // ai: n là sức mang (trọng số), món quá giai người thì bỏ qua; không ai: n là số vật
  BAI.lay = (d, n, ai) => {
    const x = cua(d), gop = {}; let con = ai ? n : n || CF.luot; const L = id => (ai && window.LO ? LO.so(id) : 1), nang = id => (ai ? VIEC.nang(id) / L(id) : 1), duoc = id => !ai || VIEC.hsGiai(ai, NL[id].d) > 0;
    for (let i = 0; i < x[1].length;) { const id = x[1][i][0]; if (duoc(id) && con >= nang(id)) { x[1].splice(i, 1); gop[id] = (gop[id] || 0) + 1; con -= nang(id); } else i++; }
    const th = thuong(d).filter(z => duoc(z[0])), tong = th.reduce((a, z) => a + z[1], 0);
    for (let i = 0; con > 1e-9 && x[0] > 1e-9 && th.length; i++) { let u = RNG.bam(['bai_lay', window.NPC_SEED || 1, d.id, TH.idx(), Math.ceil(x[0]), i].join('|')) * tong, c = th[th.length - 1][0]; for (const [id, w] of th) { u -= w; if (u <= 0) { c = id; break; } } if (con < nang(c) || x[0] < 1 / L(c) - 1e-9) break; con -= nang(c); gop[c] = (gop[c] || 0) + 1; x[0] = Math.max(0, x[0] - 1 / L(c)); }
    return Object.entries(gop).map(([id, so_]) => ({ id, n: so_ }));
  };

  // NPC (viec.js, tu_tim.js…) thấy số lượt theo tồn
  const con0 = TNKT && TNKT.con, lay0 = TNKT && TNKT.lay;
  if (TNKT) { TNKT.con = d => (BAI.co(d) ? Math.ceil(BAI.ton(d) / CF.luot) : con0(d)); TNKT.lay = d => (BAI.co(d) ? BAI.lay(d, CF.luot).reduce((a, z) => a + z.n, 0) / CF.luot : lay0(d)); }   // bãi: trả phần lấy được so với một lượt đủ

  // hái theo món: trả số đơn vị trọn để bỏ vào túi, phần dư để túi lẻ
  BAI.vaoTui = ({ id, n }) => { if (!window.LO || LO.so(id) === 1) return { id, n }; const bo = LO.dong(S, NL[id].t, n); if (!(window.TG && TG.ngam)) log(`Hái được ${n} ${NL[id].t}.`, 'g'); return { id, n: bo }; };

  // người chơi hái một lượt: 0..trần theo sức mình (the_gioi/202)
  BAI.luongNg = d => Math.floor(RNG.bam(['hai_ng', window.NPC_SEED || 1, d.id, S.ngay, Math.round(S.tam)].join('|')) * (VIEC.tran(S, d) + 1));

  // người chơi hái ở ô: hành động cũ vẫn chạy (chủ điểm, thú, tiến độ), chỉ phần thu lấy từ tồn
  const tung0 = THUTHAP.tung;
  THUTHAP.tung = function (kieu, loai, lan, opt) {
    const d = OCH.tai; if (!BAI.co(d)) return tung0.apply(this, arguments);
    return BAI.lay(d, BAI.luongNg(d), S).map(z => BAI.vaoTui(z)).filter(z => z.n > 0).map(({ id, n }) => ({ ten: NL[id].t, n, mau: (NL[id].m || [])[0] || 'trang', p: d }));
  };

  // không còn hái, đào trong nơi: bốn việc này chỉ chạy khi đang làm ở ô
  for (const k of ['ngoai', 'tn_tim_khoang', 'tn_leo_nui', 'khai_mo']) { const a = DD_ACT.find(z => z.k === k); if (!a) continue; a.okGoc = a.ok; a.ok = function (d) { return !!OCH.tai && a.okGoc.apply(this, arguments); }; }
  // thảo dược lẻ ngẫu nhiên bỏ: vật chỉ có ở bãi (193 §2.1)
  if (window.HL) HL.tai = () => null;

  const nq = window.ngayQua; if (nq) window.ngayQua = ngayQua = function (n) { const r = nq.apply(this, arguments); if (window.TH && TH._buoc && n === TH._buoc) so(); return r; };
})();
