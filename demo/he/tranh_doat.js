/* G2.7c-3 (C) — Cướp / tranh đoạt VẬT (E2 chốt 2026-11-26; doc 70 §4.3–4.4 "người nắm vật bị truy sát", 27 §2c thần công). MỌI SỐ LÀ TẠM, gom ở TD.CF.
   - Chỉ VẬT cướp được: nguyên liệu, vật phẩm, thú cưỡi, nhẫn trữ vật (p.bau / S.bau), thần công của NPC (thua thì "ép dâng / tự phế": mất công pháp).
     Không cướp được: chỉ số đã tăng, tư chất, công thức đã học, quan hệ.
   - Ai biết: chỉ người đã biết tin (he/tin_lan.js) "X giữ vật" (tin có chu/vat). NPC biết + tính cách tham / hiếu thắng / ham võ (hành động tranh_doat,
     chỉ có khi có mục tiêu ở cùng nút hoặc nút kề, mục tiêu không quá mạnh) → trận NPC–NPC (công thức), thắng lấy một vật, thua bị thương; thù hận; tin mới lan.
     Mỗi tin tối đa 40 lần tranh đoạt (70 §4.4).
   - Người chơi: biết tin + đứng cùng chỗ người giữ → nút "Đoạt «vật»" trong hộp thoại NPC → trận thật; thắng lấy vật (thần công phải lĩnh hội), thù hận như hành hung.
   - Người chơi giữ vật (hoàn tất cơ duyên có vật quý, hoặc đoạt được) → tin lan; NPC biết tin + tham / hiếu thắng ở gần → thèm muốn tăng → tìm tới
     (kẻ tìm tới an_y.js, loại "thèm muốn"); thua trận ở đó thì mất vật. Thần công của người chơi: chưa bị đoạt (để sau). */
(function () {
  'use strict';
  if (!window.NHQ || !window.TL) return;
  const CF = { tran: 40, nguongNac: 1, thuong: [3, 7], tmNguoiChoi: 70, nongQuy: 0.25, nongThuong: 0.06, thMat: 15 };
  const TD = window.TDO = { CF };   // (TD toàn cục là bảng thái độ trong demo.js)
  const co = (p, t) => !!(p.tag_w && p.tag_w[t]) || (p.tinh || []).includes(t);
  const nut = n => (NODE[n] || {}).ten || n;
  const ke = (a, b) => a === b || !!(ADJ[a] && ADJ[a][b]);
  const sucNpc = (p, r) => (window.NV ? NV.boi(p.nac) : p.nac) * (window.TUH && TUH.heNpc ? TUH.heNpc(p) : 1) * (1 + Object.values(p.pv || {}).reduce((s, v) => s + v, 0)) * (NHQ.hsTT ? NHQ.hsTT(p) : 1) * (window.TRAN ? TRAN.hsNpc(p) : 1) * (0.6 + 0.8 * r());
  const laPb = b => !!(b && b.q || window.PBN && PBN.la(b));   // b.q: vật quý (vat_quy.js), cũng chỉ nằm trong p.bau.   // pháp bảo không đeo của NPC: chỉ nằm trong p.bau, kèm màu (phap_bao_npc.js)
  // vật quý một người đang giữ, khớp danh sách tin
  const conVat = (chu, vat) => {
    if (chu === 'nc') return (S.bau || []).filter(b => vat.includes(b.ten) && (S.tui[b.ten] || 0) > 0);
    const h = NPCS[chu]; if (!h || h.chet) return [];
    return (h.bau || []).filter(b => vat.includes(b.ten) && (laPb(b) || (b.kn ? !!(h.kn && h.kn[b.kn]) : (h.tui && h.tui[b.ten] > 0))));
  };
  const tinGiu = () => Object.values(S.tin_tg || {}).filter(x => x.chu != null && x.vat && x.vat.length && (x.doat || 0) < CF.tran);
  // mục tiêu của NPC p (biết tin, ở gần, không quá mạnh)
  TD.muc = p => {
    if (p.vo || p.bt > 0) return null;
    for (const x of tinGiu()) {
      if (x.biet[p.id] == null || x.chu === p.id) continue; const v = conVat(x.chu, x.vat); if (!v.length) continue;
      if (x.chu === 'nc') { if (ke(p.node, S.node) && (co(p, 'tham') || co(p, 'hieu_thang')) && p.nac >= S.nac - CF.nguongNac) return { x, v }; continue; }
      const h = NPCS[x.chu]; if (window.TRQ && v.every(b => b.q)) continue;   /* vật quý giữa NPC: tranh_quy.js lo */ if (h && ke(p.node, h.node) && p.nac >= (window.UL ? UL.nac(p, h) : h.nac) - CF.nguongNac) { if (window.GV && GV.CF.bat && !GV.cuop(p, h, v).ok) continue; return { x, v }; }
    }
    return null;
  };
  const ds0 = NHQ.dsThem; NHQ.dsThem = p => { const o = ds0(p); if (TD.muc(p)) o.push('tranh_doat'); return o; };
  const doiVat = (tu, den, b) => {   // chuyển một vật b từ NPC tu → NPC den (thần công: tu mất, den có)
    if (b.kn) { const m = window.MB ? MB.cua(tu, b.kn) : null; delete tu.kn[b.kn]; den.kn = den.kn || {}; den.kn[b.kn] = Object.assign({ tang: 1, td: 0 }, m != null && { m }); }
    else if (!laPb(b)) { tu.tui[b.ten] -= (b.so || 1); if (tu.tui[b.ten] <= 0) delete tu.tui[b.ten]; den.tui = den.tui || {}; den.tui[b.ten] = (den.tui[b.ten] || 0) + (b.so || 1); }
    tu.bau = (tu.bau || []).filter(y => y !== b); (den.bau = den.bau || []).push(Object.assign({}, b, { ngay: S.ngay }));
  };
  TD.tinDoat = (a, ten, h, node, quy, biet) => TL.tao({ t: `${a.ten}${a.cv ? ' (' + a.cv + ')' : ''} đoạt «${ten}» từ tay ${h} ở ${nut(node)}.`, node, nong: quy ? CF.nongQuy : CF.nongThuong, loai: 'doat', chu: a === S ? 'nc' : a.id, vat: [ten], biet });
  const thu = (a, b) => { if (window.QH) return QH.datThu(a, b); if (typeof REL !== 'undefined' && typeof relKey === 'function') REL[relKey(a.id, b.id)] = 'thu'; };
  // NPC hành động tranh đoạt
  const ap0 = NHQ.ap;
  NHQ.ap = function (p, a, r) {
    const res = ap0.apply(this, arguments); if (a !== 'tranh_doat') return res; const rr = r || Math.random, m = TD.muc(p); if (!m) return res;
    m.x.doat = (m.x.doat || 0) + 1;
    if (window.CC && CC.npcDi && !CC.npcDi(p, m.x.chu === 'nc' ? S.node : NPCS[m.x.chu].node)) return res;   // cổng chặn (vài sự kiện đặc biệt sẽ bàn ở phần thế giới)
    if (m.x.chu === 'nc') { p.node = S.node; p.tm = Math.max(p.tm || 0, CF.tmNguoiChoi); p._doat = m.x.id; return res; }   // tìm tới người chơi: an_y "thèm muốn"
    const h = NPCS[m.x.chu]; p.node = h.node;
    const thang = window.ATG ? rr() < ATG.p(p, h) : sucNpc(p, rr) > sucNpc(h, rr), b = m.v.find(y => y.kn) || m.v[0];
    if (thang) { doiVat(h, p, b); if (window.TNP && TNP.tieng) TNP.tieng(p, 'cuop', h.node); h.bt = Math.max(h.bt || 0, CF.thuong[0] + Math.floor(rr() * (CF.thuong[1] - CF.thuong[0] + 1))); TD.tinDoat(p, b.ten, `${h.ten} (${h.cv})`, h.node, !!b.kn || /Thú cưỡi|Nhẫn/.test(b.ten), [p.id, h.id]); }
    else p.bt = Math.max(p.bt || 0, CF.thuong[0] + Math.floor(rr() * (CF.thuong[1] - CF.thuong[0] + 1)));
    h.th = (h.th || 0); thu(p, h);
    return res;
  };
  // ---- người chơi đoạt vật của NPC ----
  TD.choNguoiChoi = p => { for (const x of tinGiu()) { if (x.nc == null || x.chu !== p.id) continue; const v = conVat(x.chu, x.vat); if (v.length) return { x, v }; } return null; };
  if (typeof npcAct === 'function') {
    const goc = window.npcAct;
    window.npcAct = function (id, a) {
      if (a !== 'doat') return goc.apply(this, arguments);
      const p = NPCS[id]; if (!p || p.node !== S.node || S.dang) return; const m = TD.choNguoiChoi(p); if (!m) return;
      const b = m.v.find(y => y.kn) || m.v[0], lv = Math.max(1, Math.min(18, p.nac + (co(p, 'hieu_thang') ? 1 : 0)));
      m.x.doat = (m.x.doat || 0) + 1; const kq = battle('vua', p.ten, lv, { theLuc: p.k, npc: p.id }); let msg;
      p.th = (p.th || 0) + CF.thMat; p.hc = (p.hc || 0) - 20; if (typeof banCua === 'function') banCua(p).forEach(o => o.th = (o.th || 0) + 5);
      if (kq && kq.win) {
        p.bt = 7; p.bau = (p.bau || []).filter(y => y !== b);
        if (b.kn) { const m = window.MB ? MB.cua(p, b.kn) : null, hoc = () => KN.hoc(b.kn, `đoạt từ ${p.ten}`, true); delete p.kn[b.kn]; if (window.MB) MB.voi(m, hoc); else hoc(); msg = `Bạn đánh bại ${p.ten}, ép họ giao ra «${b.ten}» (họ tự phế công pháp). Cần lĩnh hội mới dùng được.`; }
        else if (laPb(b)) { PBN.choToi(b); msg = `Bạn đánh bại ${p.ten}, đoạt được «${b.ten}».`; }
        else { p.tui[b.ten] -= (b.so || 1); if (p.tui[b.ten] <= 0) delete p.tui[b.ten]; themVat(b.ten, b.so || 1); (S.bau = S.bau || []).push({ ten: b.ten, so: b.so || 1, nguon: b.nguon, ngay: S.ngay }); msg = `Bạn đánh bại ${p.ten}, đoạt được «${b.ten}».`; }
        TD.tinDoat({ ten: 'Một ' + (S.vai || 'kẻ lạ').toLowerCase(), cv: '' , id: 'nc' }, b.ten, `${p.ten} (${p.cv})`, S.node, true, []);
        if (typeof themViec === 'function') themViec({ ma: 'doat_vat', mo_ta: `đoạt «${b.ten}» của ${p.ten}`, cuc: 'tan_nhan', k: p.k, ten_ev: '' });
      } else msg = `Bạn ra tay đoạt «${b.ten}» nhưng không địch nổi ${p.ten}.`;
      log(msg, kq && kq.win ? 'a' : 'b'); S.npc = p.id; S.npcMsg = msg; render();
    };
    const obs = new MutationObserver(() => {
      const p = S.npc !== null && S.npc !== undefined && NPCS[S.npc]; if (!p || p.vo) return; const m = TD.choNguoiChoi(p); if (!m) return;
      document.querySelectorAll('.chon').forEach(c => { if (c.querySelector('[data-na="doat"]') || !c.querySelector('[data-na="chao"]')) return;
        const b = document.createElement('button'); b.className = 'u-btn son'; b.dataset.na = 'doat'; b.innerHTML = `▸ Đoạt «${(m.v.find(y => y.kn) || m.v[0]).ten}»<small>ra tay cướp · thù hận như hành hung</small>`; b.onclick = () => npcAct(p.id, 'doat'); c.appendChild(b); });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  // ---- người chơi giữ vật quý từ cơ duyên → tin lan, bị nhắm ----
  if (typeof finish === 'function' && window.CD) {
    const cu = window.finish;
    window.finish = function (ok) {
      const d = S.dang, ev = d && evCua(d), r = cu.apply(this, arguments);
      try {
        if (ok && ev && ev.loai === 'khong_lap_lai') {
          const vat = []; CD.thuong(ev).forEach(t => { const ten = t.loai === 'vat_pham' ? vatTen(t.id) : t.loai === 'thu_cuoi' ? 'Thú cưỡi ' + t.id : t.loai === 'nhan_tru_vat' ? 'Nhẫn trữ vật ' + t.id : null; if (ten) { vat.push(ten); if (t.loai !== 'vat_pham') themVat(ten, 1); (S.bau = S.bau || []).push({ ten, so: t.so || 1, nguon: ev.id, ngay: S.ngay }); } });
          if (vat.length) TL.tao({ t: `Có ${(S.vai || 'kẻ lạ').toLowerCase()} lạ mặt có được cơ duyên «${ev.ten}» ở ${nut(S.node)} — ${vat.join(', ')}.`, node: S.node, nong: CD.quy(ev) ? CF.nongQuy : CF.nongThuong, loai: 'co_duyen_nc', chu: 'nc', vat });
        }
      } catch (e) { if (window.BOT_LOI) BOT_LOI(e); }
      return r;
    };
  }
  // thua trận khi kẻ "thèm muốn" (đi tranh đoạt) tìm tới → mất vật
  if (window.AY && AY.giai && typeof battle === 'function') {
    const g0 = AY.giai;
    AY.giai = function (k) {
      const a = S.ay, p = a && NPCS[a.npc], la = p && a.loai === 'them' && p._doat; let thua = false;
      const b0 = window.battle; if (la) window.battle = function () { const r = b0.apply(this, arguments); if (r && !r.win) thua = true; return r; };
      try { return g0.apply(this, arguments); }
      finally {
        window.battle = b0;
        if (la) { const x = (S.tin_tg || {})[p._doat], v = x ? conVat('nc', x.vat) : []; p._doat = null;
          if (thua && v.length) { const b0_ = v[0], b = window.PB && PB.cua(b0_.ten) ? Object.assign({}, b0_, { so: 1, mau: b0_.mau || HTR.mauTot(b0_.ten) }) : b0_; themVat(b.ten, -(b.so || 1), b.mau); S.bau = (S.bau || []).filter(y => y !== b0_); if (!laPb(b)) { p.tui = p.tui || {}; p.tui[b.ten] = (p.tui[b.ten] || 0) + (b.so || 1); } (p.bau = p.bau || []).push(Object.assign({}, b, { ngay: S.ngay }));
            log(`${p.ten} đoạt mất «${b.ten}» của bạn.`, 'b'); TD.tinDoat(p, b.ten, 'một ' + (S.vai || 'kẻ lạ').toLowerCase(), S.node, true, [p.id]); } }
      }
    };
  }
})();
