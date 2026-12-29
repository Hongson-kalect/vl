/* CHỢ_ĐỒ — the_gioi/200 §10, T7: sách và vũ khí, pháp bảo quay lại chợ.
   Sách: học thì mất. Sách phổ biến có số bản trong chợ, mỗi tháng chép thêm; mua cất, bán lại được. Công pháp thế lực chỉ bán lại cho thế lực ấy.
   Đồ cũ: vũ khí, pháp bảo bán đi nằm lại nơi bán, người chơi và NPC mua được. Tắt: ?chodo=0. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.KN || !window.QT || !window.HTR || !window.CTC || /[?&]chodo=0(&|$)/.test(location.search)) return;
  const D = window.CHODO = { dem: {} };
  const CF = D.CF = { sach: { ton: 12, chep: 6, thu: 0.4 }, cu: { toiDa: 8, han: 12 } };   // số TẠM
  const dem = (k, n) => (D.dem[k] = (D.dem[k] || 0) + (n || 1)), t = (k, p) => LOI.t('cho.' + k, p), r2 = x => Math.round(x * 100) / 100;

  // ---------- số bản sách phổ biến ----------
  const pho = D.pho = k => !!k && k.nguon === 'pho_bien' && !k.the_luc;
  const kho = () => (S.sachKho || (S.sachKho = {}));
  D.con = id => { const c = (S.sachKho || {})[id]; return c == null ? CF.sach.ton : c; };
  const doi = (id, n) => { const x = Math.max(0, D.con(id) + n); if (x === CF.sach.ton) delete kho()[id]; else kho()[id] = x; };
  D.chep = () => { for (const id in S.sachKho || {}) if (S.sachKho[id] < CF.sach.ton) doi(id, Math.min(CF.sach.chep, CF.sach.ton - S.sachKho[id])); };

  if (window.NHQ && NHQ.tra) {
    const co0 = NHQ.coTra; NHQ.coTra = (p, k, tra) => { if (tra === true && pho(k) && D.con(k.id) < 1) { dem('het'); return false; } return co0(p, k, tra); };
    const tra0 = NHQ.tra; NHQ.tra = (p, x) => { const gioi = x.tra === true && pho(x.k); if (gioi && D.con(x.k.id) < 1) { dem('het'); return null; } const r = tra0(p, x); if (r && gioi) doi(x.k.id, -1); return r; };
  }
  const biet = id => !!(S.kn[id] || (S.kn_hoc || {})[id]);
  const mua0 = KN.mua; KN.mua = function (id) {
    const k = KN.get(id); if (!pho(k)) return mua0.apply(this, arguments);
    if (D.con(id) < 1) return log(t('sach_het', { ten: k.ten }), 'b');
    const co = biet(id), r = mua0.apply(this, arguments); if (!co && biet(id)) doi(id, -1); return r;
  };

  // ---------- sách cất trong người ----------
  D.cua = () => S.sachTui || (S.sachTui = []);
  D.gia = k => KN.gia(k);
  // tl: thế lực mà nơi đang đứng là tàng thư của nó (null: ở chợ)
  D.muaSach = (id, tl) => {
    const k = KN.get(id); if (!k) return false;
    if (k.the_luc) {
      if (k.the_luc !== tl || !(S.thanh_vien || {})[tl]) return false;
      const g = BT1.giaTl(k, tl), c = BT1.cachTraNc(k, tl); if (!c) { log(t('sach_thieu', { ten: k.ten }), 'b'); return false; }
      D.cua().push({ id, tl, tra: c, gia: c === 'diem' ? BT1.diemNc(k, tl) : g }); BT1.traNc(k, tl, c);
    } else {
      if (!pho(k)) return false;
      if (D.con(id) < 1) { log(t('sach_het', { ten: k.ten }), 'b'); return false; }
      const g = D.gia(k); if (S.bac < g) { log(t('sach_thieu', { ten: k.ten }), 'b'); return false; }
      S.bac = r2(S.bac - g); QT.thu(S.node, g); doi(id, -1); D.cua().push({ id, tra: 'bac', gia: g });
    }
    dem('mua_sach'); log(t('sach_cat', { ten: k.ten }), 'g'); return true;
  };
  D.doc = i => {
    const e = D.cua()[i], k = e && KN.get(e.id); if (!k) return false;
    const ly = KN.lyDoKhongHoc(k); if (ly.length) { log(t('sach_chua', { ten: k.ten, ly: ly.join('; ') }), 'b'); return false; }
    const bt = window.BT1; if (bt) bt._sach = true;
    try { KN.hoc(e.id, t('sach_nguon')); } finally { if (bt) bt._sach = false; }
    if (!biet(e.id)) return false;
    D.cua().splice(i, 1); dem('doc'); return true;
  };
  // giá thu lại: phổ biến trả bạc theo giá hôm nay; sách môn trả lại đúng thứ đã đổi
  D.giaThu = e => { const k = KN.get(e.id); return e.tl ? Math.floor(e.gia * CF.sach.thu) : r2(D.gia(k) * CF.sach.thu); };
  D.banSach = (i, tl) => {
    const e = D.cua()[i]; if (!e || (e.tl && e.tl !== tl)) return false; const k = KN.get(e.id), v = D.giaThu(e);
    if (!e.tl) { const nhan = QT.tra(S.node, v); if (!(nhan > 0)) { log(t('sach_khong_thu'), 'b'); return false; } S.bac = r2(S.bac + nhan); doi(e.id, 1); log(t('sach_ban', { ten: k.ten, gia: LO.tien(nhan) }), 'g'); }
    else if (e.tra === 'diem') { S.ch = S.ch || {}; S.ch[e.tl] = (S.ch[e.tl] || 0) + v; log(t('sach_tra_diem', { ten: k.ten, so: v }), 'g'); }
    else { const nhan = window.STL ? STL.lay(e.tl, v) : 0; if (!(nhan > 0)) { log(t('sach_khong_thu'), 'b'); return false; } S.bac = r2(S.bac + nhan); log(t('sach_ban', { ten: k.ten, gia: LO.tien(nhan) }), 'g'); }
    D.cua().splice(i, 1); dem('ban_sach'); return true;
  };

  // ---------- đồ cũ: vũ khí, pháp bảo ----------
  const laDo = ten => /^(vu_khi|phap_bao|phap_bao_ho_than)$/.test(CTC.loai(ten) || '');
  D.doCu = () => S.doCu || (S.doCu = []);
  D.dua = (ten, mau, nut) => {
    const L = D.doCu(); L.push({ ten, mau, nut, t: TH.idx() }); dem('vao');
    const o = L.filter(e => e.nut === nut); if (o.length > CF.cu.toiDa) L.splice(L.indexOf(o[0]), 1);
  };
  const dem_ = () => { const r = {}; for (const ten in S.tui) if (laDo(ten)) r[ten] = Object.assign({}, HTR.bk(ten)); return r; };
  const ban1 = CTC.ban; CTC.ban = (ten, mau) => { const ok = ban1(ten, mau); if (ok && laDo(ten)) D.dua(ten, mau, S.node); return ok; };
  if (window.SH && SH.ban) {
    const ban2 = SH.ban; SH.ban = function () {
      const a = dem_(), r = ban2.apply(this, arguments), b = dem_();
      for (const ten in a) for (const mau in a[ten]) for (let n = Math.round(a[ten][mau] - ((b[ten] || {})[mau] || 0)); n > 0; n--) D.dua(ten, mau, S.node);
      return r;
    };
  }
  D.giaCu = e => CTC.gia(e.ten, e.mau);
  D.tai = n => D.doCu().filter(e => e.nut === n);
  const bo = e => { const L = D.doCu(), i = L.indexOf(e); if (i < 0) return false; L.splice(i, 1); return true; };
  D.muaCu = e => {
    if (!e || e.nut !== S.node) return false; const g = D.giaCu(e);
    if (S.bac < g || HTR.cho(e.ten, e.mau) < 1) { log(t('cu_khong', { ten: e.ten }), 'b'); return false; }
    if (!bo(e)) return false; S.bac = r2(S.bac - g); QT.thu(e.nut, g); themVat(e.ten, 1, e.mau); dem('ng_mua'); log(t('cu_mua', { ten: e.ten, gia: LO.tien(g) }), 'g'); return true;
  };
  // NPC: đồ cũ ở nút là thêm một đường mua pháp bảo, cân nhắc như các đường khác (CN mua_pb)
  if (window.PBN && PBN.duong && window.PB) {
    const d0 = PBN.duong; PBN.duong = function (p) {
      const ra = d0.apply(this, arguments);
      for (const e of D.tai(p.node)) { if (!PB.cua(e.ten) || PB.cua(e.ten).nac > p.nac) continue; const g = D.giaCu(e); ra.push({ duong: 'cu', e: { ten: e.ten, mau: e.mau }, gia: g, so: g, lay: () => { if (!bo(e)) return false; p.bac -= g; QT.thu(e.nut, g); dem('npc_mua'); } }); }
      return ra;
    };
  }
  // cuối tháng: chép thêm sách, bỏ đồ cũ quá hạn
  const th0 = TH.npcThang; TH.npcThang = function () {
    const r = th0.apply(this, arguments);
    try { D.chep(); if (S.doCu) S.doCu = S.doCu.filter(e => TH.idx() - e.t < CF.cu.han); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    return r;
  };
})();
