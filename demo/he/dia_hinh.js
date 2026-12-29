/* DHN — bước 4.4b (the_gioi/173 §4.9): địa hình hiểm đòi nấc. Phạt, không cấm: chưa đủ nấc vẫn vào được, đi chậm hơn (o_ban_do.js, OBD.CF.hiem[…].cham) và mất sức theo giờ ở đó (đây).
   Nạp ngay trước di_theo_o.js. Cần OBD, nên chỉ có ở ?dd=1. Tắt: ?dhn=0 (cùng công tắc với công thức giờ đi) hoặc ?o=0.
   - Mất gì, mỗi giờ bao nhiêu: OBD.CF.hiem (hp, nc = phần khí huyết, nội lực TỐI ĐA; doc, troi = khả năng). Tinh lực thì đã nằm trong giờ đi.
   - Nội lực là S.nc có sẵn. Chưa mở nội lực (Ngoại Luyện) hoặc đã cạn thì phần nội lực đánh thẳng vào khí huyết. Khí huyết về 0: chết qua TT.chet.
   - Trúng độc: cùng cách với bỏ độc (truy_sat.js): mất khí huyết, bị thương; Giải Độc Đan (DAN.khang) giảm. Độc không tự giết: còn ít nhất 1.
   - Trên đường (ô có đường ở đúng bước đó): đường cái, đường thuỷ không mất gì (có quán, có cầu, có thuyền); đèo chịu CF.deo phần. Ô của một nơi thì không mất gì. Nhờ vậy đi giữa các làng đầu game không bao giờ chết vì địa hình.
   - NPC chỉ đi theo cạnh nên chỉ gặp phần đèo: tính vào «nguy» khi cân nhắc chuyến đi (CN di_xa) và có thể bị thương nhẹ khi đi thật; không chết vì địa hình.
   Hàm: DHN.o(i, j, coDuong, loai, gio, ai) → { hp, nc, doc, troi } | null    DHN.buoc(i, j, r) người chơi vừa bước xong → chữ nếu nên dừng    DHN.sauCanh(a, b) bấm nút kề: hao cả chặng một lần
         DHN.uoc(p) → hao dự tính của đường p (DIO.tim), chỉ phần đã biết       DHN.chu(i) dòng chữ của ô       DHN.haiNpc / npcQua
   S.dhn = { h, n: phần lẻ chưa trừ, k: số lần đã xét độc, trôi }. Mọi số TẠM. */
(function () {
  'use strict';
  const OBD = window.OBD; if (!OBD || !OBD.dh || !window.TT || !window.RNG || typeof S === 'undefined') return;
  const DHN = window.DHN = { dem: {} }, H = OBD.CF.hiem;
  const CF = DHN.CF = {
    deo: 0.3,                          // đường đèo: chịu bấy nhiêu phần (tạm)
    doc: 0.1,                          // trúng độc: mất phần khí huyết tối đa (tạm)
    dung: 0.35,                        // khí huyết vừa tụt dưới mức này vì địa hình thì chuyến tự đi dừng lại (tạm)
    npc: { p: 0.5, max: 0.25 },        // NPC qua đèo hiểm: khả năng bị thương nhẹ = phần khí huyết sẽ mất × p (tạm)
  };
  const t = (k, b) => LOI.t('dh.' + k, b), dem = k => { DHN.dem[k] = (DHN.dem[k] || 0) + 1; }, KHO = { hp: 0, nc: 0, doc: 0, troi: 0 };
  const coNl = ai => (ai.nac || 1) >= 5, SAU = { ho: 1, hai: 1, san_ho: 1 };   // nội lực mở từ Nội Tức (mo_khoa.js)

  // những thứ ô i bắt người nấc n chịu khi không có đường: [bản ghi trong CF.hiem]
  const cuaO = i => { const d = OBD.dia(i); if (!d) return []; const ra = []; if (SAU[d.id]) ra.push('sau'); else { if (H[d.id]) ra.push(d.id); if (d.nuoc) ra.push('song'); } return ra; };
  DHN.cua = cuaO;
  DHN.o = (i, j, coDuong, loai, gio, ai) => {
    if (OBD.nutO(j)) return null; const n = (ai && ai.nac) || 1, he = coDuong ? (loai === 'deo' ? CF.deo : 0) : 1; if (!he) return null;
    let r = null; for (const k of cuaO(j)) { const h = H[k]; if ((k !== 'sau' && n >= h.can) || (coDuong && (k === 'song' || k === 'sau'))) continue; r = r || Object.assign({}, KHO); for (const x in KHO) if (h[x]) r[x] += h[x] * he * (x === 'doc' || x === 'troi' ? 1 : gio); if (h.doc) r.doc = 1 - Math.exp(-h.doc * he * gio); if (h.troi) r.troi = 1 - Math.exp(-h.troi * gio); }
    return r;
  };
  // nội lực còn n (phần của tối đa) thì mất nc: phần thiếu thành khí huyết → [hp, nc]
  const doi = (hp, nc, con) => { const l = Math.min(nc, Math.max(0, con)); return [hp + nc - l, l]; };
  const conNc = () => (coNl(S) ? S.nc / Math.max(1, mx('noi_cong')) : 0);

  // trừ thật; phần lẻ để dành (S.dhn) nên chia nhỏ bao nhiêu bước tổng cũng như nhau
  const tru = r => {
    const D = S.dhn || (S.dhn = { h: 0, n: 0, k: 0 }), [hp, nc] = doi(r.hp, r.nc, conNc()), M = mx('khi_huyet'), cu = S.hp / M;
    D.h += hp * M; D.n += nc * mx('noi_cong'); const h = Math.floor(D.h + 1e-9), n = Math.floor(D.n + 1e-9); D.h = +(D.h - h).toFixed(6); D.n = +(D.n - n).toFixed(6);
    S.hp = Math.max(0, S.hp - h); S.nc = Math.max(0, S.nc - n); return { h, n, cu, moi: S.hp / M };
  };
  const chet = i => { dem('nc_chet'); const ly = t('chet', { dia: LOI.t('o.dia.' + OBD.dia(i).id).toLowerCase() }); log(ly, 'b'); TT.chet(ly); return ly; };
  DHN.buoc = (i, j, r) => {   // DIO.buoc gọi sau khi đã đổi ô và trừ giờ
    if (S.chet) return ''; const x = DHN.o(i, j, !!(r.canh || r.duong), OBD.loaiB(i, j), r.gio, S); if (!x) return ''; let bao = '';
    const k = tru(x); if (S.hp <= 0) return chet(j);
    if (x.doc || x.troi) {
      const D = S.dhn, kh = ['dhn', window.NPC_SEED || 1, D.k = (D.k || 0) + 1, i, j].join('|');
      if (RNG.bam(kh + '|doc') < x.doc) { const m = Math.min(S.hp - 1, Math.round(mx('khi_huyet') * CF.doc * (1 - (window.DAN && DAN.khang ? DAN.khang(S, 'giai_doc') : 0)))); S.hp -= Math.max(0, m); dem('nc_doc'); bao = t('doc', { hp: Math.max(0, m) }); log(bao, 'b'); if (TT.bac() < 0) TT.nang(t('doc_ly'), 0); }
      if (RNG.bam(kh + '|troi') < x.troi) { const ds = Object.keys(S.tui || {}).filter(v => S.tui[v] > 0 && window.HTR && HTR.laNL(v)).sort(); if (ds.length) { const v = ds[Math.floor(RNG.bam(kh + '|gi') * ds.length)]; themVat(v, -Math.min(slCan(v, 1, 'troi|' + S.ngay), S.tui[v])); dem('nc_troi'); bao = t('troi', { vat: v }); log(bao, 'b'); } }
    }
    if (k.cu >= CF.dung && S.hp / mx('khi_huyet') < CF.dung) bao = t('kiet', { hp: S.hp });
    return bao;
  };
  // ---------- cả cạnh (đi theo đường) ----------
  const canh = (a, b, ai, T) => { const c = T ? T.o : OBD.chuoi(a, b), g = T ? T.g.map(v => v / OBD.toc(ai)) : c && OBD.hs(a, b, ai) != null && OBD.gioO(a, b, ai); if (!g) return null; let r = null, o = null; g.forEach((v, k) => { const x = DHN.o(c[k], c[k + 1], !T || !!OBD.loaiB(c[k], c[k + 1]), OBD.loaiB(c[k], c[k + 1]), v, ai); if (x) { o = c[k + 1]; r = r || Object.assign({}, KHO); r.hp += x.hp; r.nc += x.nc; r.doc = 1 - (1 - r.doc) * (1 - x.doc); } }); return r && Object.assign(r, { i: o }); };
  DHN.canh = canh;
  DHN.sauCanh = (a, b) => { if (S.chet || (ADJ[a] || {})[b] === 1) return; const c = OBD.chuoi(a, b), g = c && OBD.hs(a, b, S) != null && OBD.gioO(a, b, S); if (g) for (let k = 0; k < g.length && !S.chet; k++) DHN.buoc(c[k], c[k + 1], { canh: 1, gio: g[k] }); };

  // ---------- dự tính cho đường dự kiến ----------
  // p.buoc: [{ o, mo, gio, duong }] (di_theo_o.js đã ghi gio, duong) → { hp, nc: điểm sẽ mất, doc, troi: khả năng, chet: có thể mất mạng, mo: có đoạn chưa biết }
  DHN.uoc = p => {
    let i = DIO.o(), hp = 0, nc = 0, doc = 0, troi = 0, mo = false; const n0 = conNc();
    for (const b of p.buoc) { if (b.mo) mo = true; else { const x = DHN.o(i, b.o, b.duong, OBD.loaiB(i, b.o), b.gio, S); if (x) { const [h, n] = doi(x.hp, x.nc, n0 - nc); hp += h; nc += n; doc = 1 - (1 - doc) * (1 - x.doc); troi = 1 - (1 - troi) * (1 - x.troi); } } i = b.o; }
    const M = mx('khi_huyet'), L = S.dhn || KHO; return { hp: Math.floor(hp * M + (hp ? L.h || 0 : 0) + 1e-6), nc: Math.floor(nc * mx('noi_cong') + (nc ? L.n || 0 : 0) + 1e-6), doc, troi, mo, chet: hp * M >= S.hp, mau: hp + doc * CF.doc };
  };
  DHN.dongUoc = u => {   // các dòng chữ của dự tính
    const ra = [], pt = x => Math.max(1, Math.round(100 * x)); if (u.hp || u.nc) ra.push(t(u.hp && u.nc ? 'uoc.ca_hai' : u.hp ? 'uoc.hp' : 'uoc.nc', { hp: u.hp, nc: u.nc })); if (u.chet) ra.push(t('uoc.chet')); if (u.doc) ra.push(t('uoc.doc', { p: pt(u.doc) })); if (u.troi) ra.push(t('uoc.troi', { p: pt(u.troi) }));
    if (u.mo) ra.push(t('uoc.mo')); return ra;
  };
  // cùng lời cho lối bấm nút kề: ds = [nơi, nơi, …]
  DHN.cau = ds => { let hp = 0, nc = 0; const c = conNc(); for (let k = 1; k < ds.length; k++) { const r = canh(ds[k - 1], ds[k], S); if (r) { const [h, n] = doi(r.hp, r.nc, c - nc); hp += h; nc += n; } } const u = { hp: Math.floor(hp * mx('khi_huyet')), nc: Math.floor(nc * mx('noi_cong')), chet: hp * mx('khi_huyet') >= S.hp }; return u.hp || u.nc ? DHN.dongUoc(u).join(' ') : ''; };
  // ô này đòi gì (ô đã thấy)
  DHN.chu = i => (OBD.nutO(i) ? [] : cuaO(i).map(k => ({ t: t((S.nac >= H[k].can ? 'du.' : 'can.') + k, { cg: CG.dai(H[k].can), nac: H[k].can }), canh: S.nac < H[k].can })));

  // ---------- NPC ----------
  let NHO = new WeakMap(); (window.QUEN = window.QUEN || []).push(() => { NHO = new WeakMap(); });   // theo bản mức thú của tháng
  const matNpc = (p, a, b, T0) => {   // khả năng bị thương nhẹ khi qua cạnh; giờ đi lệch theo thân pháp thì bỏ qua (theo nấc là đủ)
    const v = OBD.khoa(p); let T = NHO.get(v); if (!T || T.ver !== OBD.ver) NHO.set(v, T = { ver: OBD.ver, c: {} }); const n = p.nac || 1, k = n + '|' + a + '|' + b + (T0 ? '|t' : ''); if (T.c[k] != null) return T.c[k];
    const r = canh(a, b, { nac: n, vo: 1 }, T0); return T.c[k] = r ? Math.min(CF.npc.max, CF.npc.p * doi(r.hp + r.doc * CF.doc, r.nc, coNl(p) ? 1 : 0)[0]) : 0;
  };
  DHN.haiNpc = (p, a, b, T) => { const x = matNpc(p, a, b, T); return x ? x * KB.CF.nguyThuong : 0; };   // cùng đơn vị với nguy trên đường (gap_chuyen.js): tháng thu nhập
  DHN.npcQua = (m, a, b, T) => { for (const p of m) { const x = matNpc(p, a, b, T); if (x && RNG.bam(['dhn', window.NPC_SEED || 1, TH.idx(), p.id, a, b, (p.kh && p.kh.i) || 0].join('|')) < x) { p.bt = Math.max(p.bt || 0, DSAN.CF.thuong); dem('npc_thuong'); } } };
})();
