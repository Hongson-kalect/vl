/* Con nhỏ dạng BẢN GHI (the_gioi/132; chốt người dùng 2026-12-17: "có, chỉ bản ghi"). Tắt: ?tre_nho=0. Số tạm (TRE.CF).
   Ràng buộc cứng: con nhỏ KHÔNG phải nhân vật — không nằm trong NPCS, không chân dung, không ở nút, không cảnh,
   không hành động nào nhắm tới; không có gì làm hại được bản ghi. Tác dụng chỉ rơi lên cha mẹ. Đủ 18 tuổi mới thành NPC.
   Dữ liệu: S.gd.tre = [{ id, ten, gioi, sinh (tháng), cha, me ('nc' = người chơi), nut }]. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.GD || !window.QHN || !window.VD || /[?&]tre_nho=0(&|$)/.test(location.search)) return;
  const CF = { truongThanh: 18, meTu: 18, meDen: 40, conToiDa: 3, thaiThang: 9, xsThai: 0.35, songGan: 3, gianSinh: 24, xsThang: 0.03, duTien: 3, gocXs: [0.35, 0.4, 0.25], nuoi: 0.3, conNho: 10, xsGiu: 0.7, tran: 1.35, min: 1, cho: 1, thuTiep: 0.5 };   // tạm
  const TRE = window.TRE = { CF };
  const rb = (...a) => RNG.bam(['tre', TH.idx()].concat(a).join('|'));
  const h32 = (a, b) => RNG.bam(['treg', window.NPC_SEED || 1, a, b].join('|'));
  const dem = (k, n) => { const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const song = q => q && !q.chet;
  const ds = () => (S.gd && S.gd.tre) || [];
  const tuoi = c => Math.floor((TH.idx() - c.sinh) / 12);
  TRE.tuoi = tuoi;
  TRE.cua = id => ds().filter(c => c.cha === id || c.me === id);
  const soCon = id => TRE.cua(id).length + NPCS.filter(z => z.gd && (z.gd.cha === id || z.gd.me === id) && !z.chet).length;
  const dangSong = () => NPCS.filter(p => !p.chet).length;
  // dân số (người dùng 2026-12-18): MIN = số dân đầu ván × CF.min; MAX = × CF.tran (tính cả con đang lớn). Chết mà dưới MIN thì sinh một người 18 tuổi không gia phả; sinh đẻ thì bình thường nhưng chạm MAX là thôi
  TRE.min = () => Math.round(((S.gd && S.gd.danGoc) || 0) * CF.min); TRE.max = () => Math.round(((S.gd && S.gd.danGoc) || 0) * CF.tran);
  const nguoi = i => (i === 'nc' ? S : NPCS[i]);
  const ten = i => (i === 'nc' ? (S.ten || 'bạn') : NPCS[i] ? NPCS[i].ten : '?');

  const them = (cha, me, nut, sinh) => {
    const n = (S.gd.treSeq = (S.gd.treSeq || 0) + 1), gioi = h32(n, 'g') < 0.5 ? 'nam' : 'nu', qg = (NODE[nut] || {}).quoc_gia;
    let i = 0; const rg = () => h32(n, 't' + i++);
    const c = { id: n, ten: typeof taoTen === 'function' ? taoTen(rg, window.TEN_USED || new Set(), qg) : 'Con ' + n, gioi, sinh, cha, me, nut };
    S.gd.tre.push(c); return c;
  };
  // đôi vợ chồng: [cha, mẹ] (người chơi lấy giới ngược với bạn đời)
  const cacDoi = () => {
    const o = NPCS.filter(a => a.vc && a.gioi === 'nam' && song(a) && a.dl != null && song(NPCS[a.dl])).map(a => [a.id, a.dl]);
    const i = S.nm && S.nm.dl, q = i != null && NPCS[i]; if (song(q) && q.vc) o.push(q.gioi === 'nu' ? ['nc', q.id] : [q.id, 'nc']);
    return o;
  };
  const tuoiNg = i => (i === 'nc' ? null : VD.tuoi(NPCS[i]));

  // đầu ván: các đôi đã cưới có sẵn con đủ mọi tuổi (mẹ sinh từ 18 tuổi trở đi)
  TRE.dam = () => {
    GD.dam(); if (!S.gd || S.gd.tre) return;
    S.gd.tre = []; S.gd.danGoc = dangSong();
    for (const [cha, me] of cacDoi()) {
      const t = tuoiNg(me); if (t == null) continue; const max = Math.min(CF.truongThanh - 1, t - CF.meTu); if (max < 0) continue;
      let r = h32(me, 'so'), so = 0; for (const x of CF.gocXs) { if (r < x) break; r -= x; so++; }
      for (let k = 0; k < so; k++) them(cha, me, NPCS[me].node, TH.idx() - Math.floor(h32(me, 'tu' + k) * (max + 1) * 12) - 1);
    }
  };

  // đủ tuổi: thành nhân vật, mang một phần tính cách, mối thù và vốn của nhà
  const lon = c => {
    const pa = [c.cha, c.me].filter(i => i != null), song_ = pa.filter(i => i !== 'nc' && song(NPCS[i])).map(i => NPCS[i]);
    const nut = song_.length ? song_[0].node : c.nut, tl = song_.find(p => p.k);
    const cvs = tl && DATA.chuc_vu && DATA.chuc_vu[tl.k];
    const p = (TRE.sinhGoc || VD.sinh)({ k: cvs ? tl.k : null, cv: cvs ? cvs[cvs.length - 1] : 'Dân làng', node: nut, vo: false, qg: (NODE[c.nut] || {}).quoc_gia });
    p.ten = c.ten; p.gioi = c.gioi; if (window.NpcCD) { p.cd = null; NpcCD.gan(p, true); p.tuoi = 'lon'; }
    pa.forEach(i => { if (i === 'nc') { (p.gd || (p.gd = { cha: null, me: null, ae: [] }))[c.cha === 'nc' ? 'cha' : 'me'] = 'nc'; return; } if (NPCS[i]) GD.chaCon(NPCS[i], p); });
    NPCS.forEach(z => { if (z !== p && z.gd && ((c.cha != null && z.gd.cha === c.cha) || (c.me != null && z.gd.me === c.me)) && !p.gd.ae.includes(z.id)) { p.gd.ae.push(z.id); z.gd.ae.push(p.id); REL[relKey(p.id, z.id)] = REL[relKey(p.id, z.id)] || 'gia_dinh'; } });
    for (const pp of song_) {
      const top = Object.entries(pp.tag_w || {}).sort((x, y) => y[1] - x[1])[0]; if (top) { p.tag_w = p.tag_w || {}; p.tag_w[top[0]] = Math.max(p.tag_w[top[0]] || 0, top[1] * 0.7); }
      const cho = Math.min(Math.round(pp.bac || 0), Math.round(SK.luong(pp) * CF.cho)); pp.bac = (pp.bac || 0) - cho; p.bac = (p.bac || 0) + cho;
      const B = S.bond || {}, dau = pp.id + '>'; for (const k in B) { if (!k.startsWith(dau) || !(B[k].h >= 50)) continue; const X = NPCS[+k.slice(dau.length)]; if (song(X) && X !== p && window.QH) { const z = QH.cap(p, X); z.h = Math.max(z.h || 0, B[k].h * CF.thuTiep); } }
    }
    const pn = song_.find(x => x.nhaO && S.gd.nha && S.gd.nha[x.nhaO]) || null, hid = pn ? pn.nhaO : (pa.includes('nc') ? S.nhaO : null);
    if (hid && S.gd.nha && S.gd.nha[hid]) { S.gd.nha[hid].ds.push(p.id); p.nhaO = hid; }
    p.ho = song_[0] ? song_[0].ho : undefined;
    dem('lon'); if (window.XH && XH.ghi) XH.ghi(`${p.ten}, con nhà ${pa.map(ten).join(' và ')}, đã trưởng thành.`, nut);
  };

  TRE.thang = () => {
    TRE.dam(); if (!S.gd || !S.gd.tre) return; const t = TH.idx(); if (S.gd.treT === t) return; S.gd.treT = t;
    // lớn lên
    for (const c of ds().filter(x => tuoi(x) >= CF.truongThanh)) { S.gd.tre.splice(S.gd.tre.indexOf(c), 1); lon(c); }
    // nuôi: cha mẹ tốn thêm (không trả được thì thôi — không có gì xảy ra với con)
    for (const c of ds()) { const tra = [c.me, c.cha].map(nguoi).find(p => p && song(p) && (p.bac || 0) > 0); if (!tra) continue; const g = Math.min(tra.bac, Math.round(SK.gia(tra, 0) * CF.nuoi)); tra.bac -= g; if (window.LT && LT.thu) LT.thu(tra, g); dem('nuoi_con', g); }
    // sinh
    if (dangSong() + ds().length >= TRE.max()) { dem('chan_max'); return; }
    TRE.thaiNc(t);
    for (const [cha, me] of cacDoi()) {
      if (cha === 'nc' || me === 'nc') continue;   // người chơi: có thai theo tuỳ chọn + song tu (TRE.thaiNc), không sinh ngẫu nhiên
      const m = nguoi(me), b = nguoi(cha), nutM = me === 'nc' ? S.node : m.nha || m.node, nutB = cha === 'nc' ? S.node : b.nha || b.node; if (nutM !== nutB) continue;   // cùng quê (đang đi đâu đó vẫn tính)
      const tm = tuoiNg(me); if (tm != null && (tm < CF.meTu || tm > CF.meDen)) continue;
      if (!(m.nhaO || b.nhaO) || (m.bac || 0) + (b.bac || 0) < SK.luong(m === S ? b : m) * CF.duTien) continue;
      const id = me === 'nc' ? 'nc' : me; if (soCon(id) >= CF.conToiDa || TRE.cua(id).some(x => t - x.sinh < CF.gianSinh)) continue;
      if (rb('sinh', String(me)) >= CF.xsThang) continue;
      const c = them(cha, me, nutM, t); dem('sinh');
      if (cha === 'nc' || me === 'nc') log(`Nhà bạn có thêm một đứa con: ${c.ten}.`, 'm'); else if (window.XH && XH.ghi) XH.ghi(`Nhà ${ten(cha)} và ${ten(me)} có thêm con.`, nutM);
    }
  };
  // người chơi (chốt 2026-12-19): mang thai chỉ khi đã là vợ chồng + bật tuỳ chọn «có con» + có song tu gần đây; thai CF.thaiThang tháng rồi sinh (tối giản: tin vui, sinh)
  TRE.thaiNc = t => {
    const N = S.nm || {}, q = N.dl != null && NPCS[N.dl], g = S.gd; if (!g) return;
    if (g.thai) { if (!song(q) || !q.vc) { g.thai = null; return; } if (t - g.thai.t >= CF.thaiThang) { const c = them(g.thai.cha, g.thai.me, g.thai.nut, t); g.thai = null; dem('sinh'); dem('sinh_nc'); log(`Bạn có thêm một đứa con: ${c.ten}.`, 'm'); } return; }
    if (!N.coCon || !song(q) || !q.vc || N.songT == null || t - TH.idx(N.songT) > CF.songGan) return;
    const cha = q.gioi === 'nu' ? 'nc' : q.id, me = q.gioi === 'nu' ? q.id : 'nc', tm = tuoiNg(me); if (tm != null && (tm < CF.meTu || tm > CF.meDen)) return;
    if (q.node !== S.node || dangSong() + ds().length >= TRE.max() || soCon('nc') + soCon(q.id) >= CF.conToiDa * 2 || ds().some(x => (x.me === me || x.cha === cha) && t - x.sinh < CF.gianSinh)) return;
    if (rb('thai', q.id) >= CF.xsThai) return;
    g.thai = { t, cha, me, nut: S.node }; dem('co_thai'); log(me === 'nc' ? 'Bạn có tin vui: bạn đang mang thai.' : `${q.ten} báo tin vui: nàng đã có thai.`, 'm');
  };
  if (window.DV && DV.html) { const h0 = DV.html; DV.html = function () { let r = h0.apply(this, arguments); const th = S.gd && S.gd.thai; if (th) r += `<div class="m">thai kỳ tháng ${Math.min(9, TH.idx() - th.t + 1)}/9</div>`; return r; }; }
  // cha mẹ có con còn nhỏ: ít đi xa (di_chuyen.js)
  TRE.giuChan = p => ds().some(c => (c.cha === p.id || c.me === p.id) && tuoi(c) < CF.conNho) && rb('giu', p.id) < CF.xsGiu;
  // gia phả
  TRE.html = id => TRE.cua(id).map(c => `<div class="gp-dong"><span class="m">Con (đang lớn)</span> ${c.ten} <span class="m">${tuoi(c)} tuổi</span></div>`).join('');

  if (window.TH && TH.npcThang) { const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { TRE.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; }; }
  if (window.NV && NV.dam) { const d0 = NV.dam; NV.dam = function () { const r = d0.apply(this, arguments); TRE.dam(); return r; }; }
  // người thay người chết chỉ còn là dự phòng khi dân số tụt (chỗ buôn bán vẫn luôn lấp)
  TRE.sinhGoc = VD.sinh;
  VD.sinh = slot => { if (S.gd && S.gd.danGoc && !slot.vo && dangSong() >= TRE.min()) return null; const p = TRE.sinhGoc(slot); if (p && S.gd && S.gd.danGoc) dem(slot.vo ? 'thay_nguoi_vo' : 'thay_nguoi'); return p; };
  const h0 = GD.html; GD.html = p => h0(p) + TRE.html(p.id);
  const n0 = GD.htmlNC; GD.htmlNC = () => { TRE.dam(); return n0() + TRE.html('nc') + NPCS.filter(q => q.gd && (q.gd.cha === 'nc' || q.gd.me === 'nc')).map(q => `<div class="gp-dong" style="${q.chet ? 'opacity:.45' : ''}"><span class="m">Con</span> ${q.ten}${q.chet ? ' <span class="m">(đã mất)</span>' : ''}</div>`).join(''); };
  if (window.NM && NM.nut) { const m0 = NM.nut; NM.nut = function (p, b) { let h = m0.apply(this, arguments);
    if (p && !h.includes('▾ Gia phả') && TRE.cua(p.id).length && (window.TQ ? TQ.tq(p) : 0) >= GD.CF.xemTQ) h += `<details><summary class="u-btn">▾ Gia phả</summary><div class="xau" style="display:block">${GD.html(p)}</div></details>`; return h; }; }
  const k0 = QHN.keChuyen; QHN.keChuyen = p => { const s = k0(p); if (!s || !/"$/.test(s) || !s.includes('.') || !TRE.cua(p.id).length) return s; const tq = window.TQ ? TQ.tq(p) : 0; return tq >= 2 ? s.slice(0, -1) + ' Nhà còn đứa nhỏ đang lớn."' : s; };
})();
