/* Thử nghiệm "sự kiện sinh vai" (the_gioi/104 §5). MỌI SỐ LÀ TẠM, gom ở SV.CF; tắt bằng SV.CF.bat = 0.
   Cơ duyên không lặp lại của người chơi bắt đầu → có xác suất SINH một đối thủ: NPC thật ở quanh đó, chọn theo tính cách (tham, tà ác, hiếu thắng…)
   và nấc gần người chơi. Hoàn tất cơ duyên thì đối thủ chặn lại (hộp "kẻ tìm tới" — S.ay loai 'sv_cuop'). Hậu quả lưu vào NPC thật
   (thương, thù, hảo cảm, của cướp được) và thành tin thế giới. Truy đuổi / truy sát đã chọn NPC thật sẵn (he/truy_sat.js). */
(function () {
  'use strict';
  if (typeof startEvent !== 'function' || typeof finish !== 'function' || !window.AY || !window.CD) return;
  const CF = { bat: 1, p: 0.3, pQuy: 0.25, duoi: 2, tren: 3, chiaBase: 0.2, thoat: 0.5, matBac: 0.3, thuongBai: 30,
    tinh: { tham: 3, ta_ac: 2.5, am_hiem: 2, hieu_thang: 1.5, da_nghi: 0.3, nhan_tu: -3, chinh_truc: -2, trong_nghia: -1 } };
  const SV = window.SV = { CF };
  const nut = n => (NODE[n] || {}).ten || n;
  const esc = t => String(t).replace(/</g, '&lt;');
  const gia = () => Math.max(1, Math.round(DATA.gia_base[dai(Math.max(1, S.nac))] * CF.chiaBase));
  const vatTuEv = ev => { const o = []; CD.thuong(ev).forEach(t => { const ten = t.loai === 'vat_pham' ? vatTen(t.id) : t.loai === 'thu_cuoi' ? 'Thú cưỡi ' + t.id : t.loai === 'nhan_tru_vat' ? 'Nhẫn trữ vật ' + t.id : null; if (ten && (S.tui[ten] || 0) > 0) o.push(ten); }); return o; };

  // chọn NPC thật ở nút hiện tại / nút kề, nấc gần người chơi, tính cách hợp vai cướp
  SV.ung = () => {
    const gan = new Set([S.node].concat(Object.keys(ADJ[S.node] || {})));
    return NPCS.map(p => {
      if (p.vo || p.chet || p.bt > 0 || (p.giam || 0) > S.ngay || !gan.has(p.node) || (p.hc || 0) >= 20) return null;
      const n = p.nac || 1; if (n < S.nac - CF.duoi || n > S.nac + CF.tren) return null;
      let d = (p.tinh || []).reduce((a, t) => a + (CF.tinh[t] || 0), 0); if (d <= 0) return null;
      if (p.node === S.node) d *= 1.5;
      return { p, d };
    }).filter(Boolean);
  };
  SV.chon = id => {
    const U = SV.ung(); if (!U.length) return null;
    let r = rK('sinh_vai', id, 'ai') * U.reduce((a, u) => a + u.d, 0);
    for (const u of U) { r -= u.d; if (r <= 0) return u.p; }
    return U[U.length - 1].p;
  };

  const se0 = window.startEvent;
  window.startEvent = startEvent = function (ev) {
    const r = se0.apply(this, arguments);
    try {
      if (CF.bat && ev && ev.loai === 'khong_lap_lai' && S.dang && S.dang.id === ev.id && rK('sinh_vai', ev.id, 'co') < CF.p + (CD.quy(ev) ? CF.pQuy : 0)) {
        const p = SV.chon(ev.id);
        if (p) { S.dang.doiThu = p.id; if (!(window.TG && TG.ngam)) log('Bạn có cảm giác không chỉ mình mình để mắt tới chuyện này.', 'm'); render(); }
      }
    } catch (e) { if (window.BOT_LOI) BOT_LOI(e); console.error(e); }
    return r;
  };

  SV.mo = (p, ev) => {
    const c = gia(), lv = p.nac || 1;
    const txt = `${p.ten} (${p.cv}) chặn bạn lại: «${ev.ten}» để lại thứ gì, chia cho ta.`;
    p.ay_d = S.ngay; S.ay_last = S.ngay;
    S.ay = { npc: p.id, loai: 'sv_cuop', ngay: S.ngay, ev: ev.id, c, txt, opts: [{ id: 'danh', nhan: 'Ra tay', sub: `nấc ~${lv} · thua thì mất của` }, { id: 'chia', nhan: `Chia ${c} bạc`, sub: 'họ bỏ đi, không kết thù' }, { id: 'chay', nhan: 'Bỏ chạy', sub: `${Math.round(CF.thoat * 100)}% thoát, họ ghi hận` }] };
    p.node = S.node; p.ay_loc = { loc: S.dd || 'hub', node: S.node, ngay: S.ngay }; S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${esc(txt)}</b>`; log(`${p.ten} tìm tới bạn.`, 'b');
    if (window.UI && UI.st) UI.st.npcAn = false; render();
  };
  SV.giai = k => {
    const a = S.ay, p = NPCS[a.npc], ev = TOAN_ID.get(a.ev); S.ay = null; let m = '';
    if (k === 'chia' && S.bac >= a.c) { S.bac -= a.c; p.bac = (p.bac || 0) + a.c; p.hc = (p.hc || 0) + 3; m = `Bạn chia ${a.c} bạc. ${p.ten} chắp tay rời đi.`; }
    else if (k === 'chay' && rnd() < CF.thoat) { p.th = (p.th || 0) + 5; m = `Bạn cắt đuôi được ${p.ten}. Họ ghi hận.`; }
    else {
      const b = battle('vua', p.ten, p.nac || 1, { theLuc: p.k, npc: p.id });
      if (b && b.win) { p.bt = Math.max(p.bt || 0, CF.thuongBai); p.th = (p.th || 0) + 10; m = `Bạn đánh lui ${p.ten}. Họ mang thương rời đi.`; }
      else {
        const l = Math.round(S.bac * CF.matBac); S.bac -= l; p.bac = (p.bac || 0) + l;
        const v = ev ? vatTuEv(ev)[0] : null;
        if (v && window.PBN && PB.cua(v)) { const mau = HTR.mauTot(v), i = (S.bau || []).findIndex(b => b.ten === v && b.mau === mau); themVat(v, -1, mau); if (i >= 0) S.bau.splice(i, 1); PBN.nhan(p, v, mau, a.ev); }
        else if (v) { themVat(v, -1); p.tui = p.tui || {}; p.tui[v] = (p.tui[v] || 0) + 1; (p.bau = p.bau || []).push({ ten: v, so: 1, nguon: a.ev, ngay: S.ngay }); }
        m = `${p.ten} cướp của bạn ${l} bạc${v ? ` và «${v}»` : ''}.`;
        if (window.TL) TL.tao({ t: `${p.ten} (${p.cv}) chặn cướp một kẻ vừa được cơ duyên ở ${nut(S.node)}${v ? `, lấy «${v}»` : ''}.`, node: S.node, nong: 0.1, chu: v ? p.id : null, vat: v ? [v] : null });
      }
    }
    (SV.ls = SV.ls || []).push([a.ev, p.id, k]);
    if (!S.chet) { log(m, 'b'); S.npc = p.id; S.npcMsg = esc(m); }
    render();
  };

  const f0 = window.finish;
  window.finish = finish = function (ok) {
    const d = S.dang, id = d && d.doiThu, ev = d && evCua(d), r = f0.apply(this, arguments);
    try { const p = id != null ? NPCS[id] : null; if (ok && p && !p.chet && !p.bt && (!S.ay || S.ay.hid) && !S.chet) { if (window.HEN) HEN.nhuong(); SV.mo(p, ev); } } catch (e) { if (window.BOT_LOI) BOT_LOI(e); console.error(e); }
    return r;
  };
  const g0 = AY.giai; AY.giai = function (k) { if (S.ay && S.ay.loai === 'sv_cuop') return SV.giai(k); return g0.apply(this, arguments); };
  const t0 = AY.tuChon;
  AY.tuChon = function () {
    const a = S.ay; if (!a || a.loai !== 'sv_cuop') return t0.apply(this, arguments);
    const p = NPCS[a.npc], tc = S.tinh_cach || [];
    if ((p.nac || 1) <= S.nac || tc.includes('hieu_thang')) return 'danh';
    return S.bac >= a.c && !tc.includes('tham') ? 'chia' : 'chay';
  };
})();
