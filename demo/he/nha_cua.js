/* Nhà cửa bước H1: nền nhà theo nút, mua nhà, kho (the_gioi/132; chốt người dùng 2026-12-17). Tắt: ?nha=0. Số tạm (NHA.CF).
   - Mỗi nút có số nền và mức nhà tối đa theo loại khu; nền đánh số, không toạ độ. H1 chỉ bán nhà mức 1.
   - Đầu ván mỗi hộ gia đình có một nhà; người chơi giữ căn nhà sẵn có (S.nha). NPC dư bạc thì mua.
   - Kho chung của nhà: lương thực (1 phần = 1 tháng cơm nhà) và bạc cất. Người nhà đang ở nút có nhà thì ăn từ kho trước; người dư bạc mua thêm vào kho.
   Dữ liệu: S.gd.nha[id] = { nut, so, muc, ds: [id NPC | 'nc'], kho: { an, bac } }; p.nhaO / S.nhaO = id. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || /[?&]nha=0(&|$)/.test(location.search)) return;
  const CF = { nen: { thon: [8, 1], tran: [20, 2], thanh: [40, 3], trung_tam: [40, 3], the_gia: [8, 3], hac_thi: [8, 1], can_cu: [8, 1] },
    heGia: 24, banLai: 0.75, si: 0.85, muaNha: 2, xsMua: 0.1, duTru: 3, giuAn: 3, catTren: 12, rutDuoi: 6, buocBac: 100 };   // tạm
  const NHA = window.NHA = { CF };
  const rb = (...a) => RNG.bam(['nha', TH.idx()].concat(a).join('|'));
  const dem = (k, n) => { const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const loai = nut => ((DATA.dia_diem || {})[nut] || {}).khuon;
  NHA.gioiHan = nut => CF.nen[loai(nut)] || [0, 0];
  NHA.gia = () => Math.round((window.SK ? SK.luong({ nac: 1 }) : 30) * CF.heGia);
  const ds = () => (S.gd && S.gd.nha) || {};
  const cua = ai => ds()[ai.nhaO] || null;
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const conSong = h => h.ds.filter(i => i === 'nc' || (NPCS[i] && !NPCS[i].chet));
  NHA.oNut = nut => Object.values(ds()).filter(h => h.nut === nut);
  NHA.trong = nut => NHA.gioiHan(nut)[0] - NHA.oNut(nut).length;
  /* Nhà là thực thể riêng (chốt 2026-12-17): không còn ai thì thành nhà bỏ trống, giữ nguyên mức, công trình; người sau mua lại đúng hiện trạng. */
  NHA.von = h => h.von || NHA.gia();   // tổng vốn đã bỏ vào (mua + nâng + xây)
  NHA.bo = nut => NHA.oNut(nut).filter(h => !h.ds.length).sort((a, b) => NHA.von(a) - NHA.von(b))[0] || null;
  NHA.giaO = nut => { const b = NHA.bo(nut); return b ? NHA.von(b) : NHA.gia(); };   // giá phải trả để có nhà ở nút này
  NHA.conCho = nut => !!NHA.bo(nut) || NHA.trong(nut) > 0;
  const lap = (nut, ng) => {
    const b = NHA.bo(nut);
    if (b) { const id = Object.keys(ds()).find(k => ds()[k] === b); b.ds = ng.slice(); ng.forEach(i => nguoi(i).nhaO = id); dem('mua_nha_cu'); return b; }
    if (NHA.trong(nut) <= 0) return null;
    const co = new Set(NHA.oNut(nut).map(h => h.so)); let so = 1; while (co.has(so)) so++;
    const id = 'n' + (S.gd.seq = (S.gd.seq || 0) + 1);
    S.gd.nha[id] = { nut, so, muc: 1, ds: ng.slice(), kho: { an: 0, bac: 0 } }; ng.forEach(i => nguoi(i).nhaO = id); return S.gd.nha[id];
  };
  const trongNha = h => { h.ds = []; if (h.kho.bac) (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + h.kho.bac; h.kho = { an: 0, bac: 0 }; delete h.dong; };
  NHA.trongNha = trongNha;
  const roi = (ai, i) => { const h = cua(ai); if (!h) return; h.ds = h.ds.filter(x => x !== i); delete ai.nhaO; if (!conSong(h).length) trongNha(h); };

  NHA.dam = () => {
    if (!S.gd || S.gd.nha) return;
    S.gd.nha = {};
    if (S.nha && !lap(S.nha, ['nc'])) { const id = 'n' + (S.gd.seq = (S.gd.seq || 0) + 1); S.gd.nha[id] = { nut: S.nha, so: 1, muc: 1, ds: ['nc'], kho: { an: 0, bac: 0 } }; S.nhaO = id; }
    Object.values(S.gd.ho).forEach(ho => { const ng = ho.ds.filter(i => NPCS[i] && !NPCS[i].chet && NPCS[i].nhaO == null); if (ng.length) lap(NPCS[ng[0]].node, ng); });
  };

  NHA.lap = lap; NHA.cua = cua;
  // ăn từ kho (sinh_ke gọi cho cả NPC và người chơi)
  NHA.anKho = ai => { const h = S.gd && cua(ai); if (!h || h.kho.an < 1 || (ai === S ? S.node : ai.node) !== h.nut) return false; h.kho.an--; dem('an_kho'); return true; };

  // mỗi tháng của một NPC: vào nhà người thân / mua nhà / trữ lương, cất bạc
  NHA.thang = (p, giaAn) => {
    NHA.dam(); if (!S.gd) return;
    let h = cua(p);
    if (!h) {
      delete p.nhaO;
      if (p.dl != null || p.gd || p.ho) { const q = GD.than(p).filter(z => z.vai !== 'Người yêu').map(z => z.q).find(x => !x.chet && cua(x)); if (q) { h = cua(q); h.ds.push(p.id); p.nhaO = q.nhaO; dem('vao_nha'); } }
      /* Mua nhà theo lời lỗ: tiền phòng đỡ tốn + lãi trại làm được, trong hoanVon tháng, phải bù được phần mất khi bán lại; mua xong còn đủ vài tháng thu nhập. */
      if (!h && rb('mua', p.id) < CF.xsMua) { const gia = NHA.giaO(p.node), c2 = NHA.CF2 || {}, loi = (c2.phiDiem || 0) + (window.LT && LT.uoc ? LT.uoc({ nut: p.node }, 1).lai : 0);
        if ((p.bac || 0) >= gia + SK.luong(p) * (c2.muaDu || CF.muaNha) && loi * (c2.hoanVon || 24) >= gia * (1 - CF.banLai) && lap(p.node, [p.id])) { p.bac -= gia; h = cua(p); dem('mua_nha'); } }
    }
    if (!h) return;
    if (p.node !== h.nut) return;   // kho chỉ mở được khi đang ở nhà
    const lg = SK.luong(p);
    if (h.kho.bac > 0 && (p.bac || 0) < lg * CF.rutDuoi) { const r = Math.min(h.kho.bac, Math.round(lg * CF.rutDuoi - (p.bac || 0))); h.kho.bac -= r; p.bac = (p.bac || 0) + r; dem('rut', r); const g = h.gop || (h.gop = {}); g[p.id] = (g[p.id] || 0) - r; }
    const can = conSong(h).length * CF.duTru - h.kho.an, du = Math.floor((p.bac || 0) / giaAn) - CF.giuAn, mua = Math.max(0, Math.min(can, du));
    if (mua) { const si = conSong(h).length >= 2; p.bac -= Math.round(mua * giaAn * (si ? CF.si : 1)); if (si) dem('tk_si', Math.round(mua * giaAn * (1 - CF.si))); h.kho.an += mua; dem('mua_kho', mua); }
    if ((p.bac || 0) > lg * CF.catTren) { const c = Math.round(p.bac - lg * CF.catTren); h.kho.bac += c; p.bac -= c; dem('cat', c); const g = h.gop || (h.gop = {}); g[p.id] = (g[p.id] || 0) + c; }
  };

  // nhà không còn ai: bạc trong kho sung quỹ nút
  if (window.KT && KT.choChet) { const c0 = KT.choChet; KT.choChet = function (p) {
    const r = c0.apply(this, arguments);
    const h = p && p.chet && S.gd && cua(p); if (h && !conSong(h).length) { trongNha(h); delete p.nhaO; }
    return r; }; }

  // ---------- người chơi ----------
  const giaAnNC = () => SK.gia(S, 0);
  NHA.lam = lenh => {
    const [k, n] = lenh.split(':'), h = cua(S), o = h && S.node === h.nut, x = +n;
    if (k === 'an' && o) { const c = giaAnNC() * x; if (S.bac < c) return log('Không đủ bạc mua lương.', 'b'); S.bac -= c; h.kho.an += x; log(`Mua ${x} phần lương cất vào kho (−${c} bạc).`, 'm'); }
    else if (k === 'cat' && o) { const c = Math.min(S.bac, x); S.bac -= c; h.kho.bac += c; }
    else if (k === 'rut' && o) { const c = Math.min(h.kho.bac, x); h.kho.bac -= c; S.bac += c; }
    else if (k === 'mua') {
      const gia = NHA.giaO(S.node) - (h ? Math.round(NHA.von(h) * CF.banLai) : 0);
      if ((h && S.node === h.nut) || !NHA.conCho(S.node) || S.bac < gia) return log('Không mua được nhà ở đây.', 'b');
      const kho = h ? h.kho : { an: 0, bac: 0 }, cu = S.nha; if (h) roi(S, 'nc');
      const moi = lap(S.node, ['nc']); moi.kho.bac = kho.bac; S.bac -= gia; S.nha = S.node;
      if (cu && DATA.dia_diem[cu]) { const l = DATA.dia_diem[cu].dia_diem, i = l.findIndex(d => d.id === 'nha_rieng'); if (i >= 0) l.splice(i, 1); }
      if (window.SH && SH.bomNha) SH.bomNha();
      log(`Bạn mua nhà ở ${NODE[S.node].ten} (nền số ${moi.so}), tốn ${gia} bạc.`, 'm');
    }
    if (typeof render === 'function') render();
  };
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  NHA.html = () => {
    GD.dam(); NHA.dam(); if (!S.gd) return '<span class="m">—</span>';
    const h = cua(S), tai = NODE[S.node].ten, [so, muc] = NHA.gioiHan(S.node); let r = '';
    if (!h) r += '<div class="m">Bạn chưa có nhà.</div>';
    else {
      const ng = conSong(h).filter(i => i !== 'nc').map(i => NPCS[i].ten);
      r += `<div><b>Nhà ở ${e(NODE[h.nut].ten)}</b> <span class="m">nền số ${h.so} · mức ${h.muc}/${NHA.gioiHan(h.nut)[1] || 1}</span></div><div class="m">Người cùng nhà: ${ng.length ? e(ng.join(', ')) : 'chỉ mình bạn'}</div><div>Kho: <b>${h.kho.an}</b> phần lương · <b>${h.kho.bac}</b> bạc</div>`;
      if (S.node === h.nut) r += `<div class="row">${nut('an:1', `Mua 1 phần lương (${giaAnNC()})`)}${nut('an:3', 'Mua 3 phần')}${nut('cat:' + CF.buocBac, `Cất ${CF.buocBac} bạc`)}${nut('rut:' + CF.buocBac, `Rút ${CF.buocBac}`)}</div>`;
      else r += '<div class="m">Về tới nơi mới mở được kho.</div>';
    }
    if (!h || h.nut !== S.node) {
      const gia = NHA.giaO(S.node) - (h ? Math.round(NHA.von(h) * CF.banLai) : 0), con = NHA.trong(S.node) + (NHA.bo(S.node) ? 1 : 0);
      r += so ? `<div style="margin-top:6px" class="m">${e(tai)}: còn ${Math.max(0, con)}/${so} nền, nhà tối đa mức ${muc}.</div>` + (con > 0 ? nut('mua', `${h ? 'Chuyển nhà đến đây' : 'Mua nhà'} (${gia} bạc${h ? ', đã trừ tiền bán nhà cũ' : ''})`) : '') : `<div class="m">${e(tai)} không có nền nhà để bán.</div>`;
    }
    return r;
  };
  if (window.NV && NV.dam) { const d0 = NV.dam; NV.dam = function () { const r = d0.apply(this, arguments); NHA.dam(); return r; }; }
})();
