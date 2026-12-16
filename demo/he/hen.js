/* HEN — hàng đợi người tìm tới (N14, chốt 2026-12-16). Lời mời (TIM + XH.moNC, S.ay loai 'tim') xếp hàng trong S.hen, hiện lần lượt hết người này đến người kia.
   • Tối đa n người (S.henN, chỉnh ở Menu, mặc định 5); quá thì người ưu tiên thấp nhất là "không gặp được" (không tính là từ chối, không phạt).
     Ưu tiên: độ thân (tầng quen) > quan hệ (hảo cảm) > khoảng cách (số chặng).
   • Còn chờ mà người chơi Sang tháng, hoặc quá CF.han ngày → cũng là không gặp được.
   • Người của sự kiện (gây sự, truy sát, tranh suất, sau trận…) không xếp hàng: luôn hiện ngay, lời mời đang mở lùi về hàng rồi hiện lại sau.
   • Đang mô phỏng (TG.ngam): không xếp hàng, đáp theo tính cách như cũ. Nạp sau cùng (bọc ngayQua ngoài cùng). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TIM) return;
  const CF = { n: 5, han: 30, max: 20 };
  const H = window.HEN = { CF };
  const ds = () => S.hen || (S.hen = []);
  const n = () => S.henN != null ? S.henN : CF.n;
  H.datN = v => { S.henN = Math.max(1, Math.min(CF.max, v | 0)); cat(); };
  H.n = n;
  H.co = id => ds().some(o => o.npc === id);
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const khoa = o => { const p = NPCS[o.npc]; return [window.TCG ? TCG.doQuen(p) : 0, typeof hcEff === 'function' ? hcEff(p) : (p.hc || 0) - (p.th || 0), -(window.TL && TL.hop ? Math.min(99, TL.hop(p.node, S.node, 99)) : 0)]; };
  const truoc = (a, b) => { const x = khoa(a), y = khoa(b); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2] || a.hid - b.hid; };
  const hut = o => { const p = NPCS[o.npc]; S.henHut = (S.henHut || 0) + 1; if (p && !p.chet) log(`${p.ten} tìm bạn nhưng không gặp được.`, 'm'); };
  const bo = hid => { const L = ds(), i = L.findIndex(o => o.hid === hid); if (i >= 0) L.splice(i, 1); };
  const cat = () => { const L = ds(); while (L.length > n()) { const thap = L.slice().sort(truoc).pop(); bo(thap.hid); if (S.ay && S.ay.hid === thap.hid) S.ay = null; hut(thap); } };
  H.them = o => { o.hid = S.henId = (S.henId || 0) + 1; ds().push(o); cat(); if (!trongNgay && !(window.TH && TH._loop)) H.mo(); };   // giữa lúc qua ngày thì đợi sự kiện trong ngày chạy xong
  let trongNgay = false;
  // người đang mở lùi về hàng (để sự kiện dùng chỗ)
  H.nhuong = () => { if (S.ay && S.ay.hid) S.ay = null; };
  H.mo = truocDo => {
    if (S.ay || S.dang || S.chet) return false;
    const L = ds(); for (const o of L.slice()) { const p = NPCS[o.npc]; if (!p || p.chet) bo(o.hid); else if (o.k !== 'am_muu' && o.k !== 'mat_trom' && o.k !== 'phan_xu' && p.node !== S.node) { bo(o.hid); hut(o); } }   // người tới tận nơi mà bạn đã đi
    if (!L.length) return false;
    const o = L.slice().sort(truoc)[0], p = NPCS[o.npc]; S.ay = o; S.npc = p.id; S.chan = null;
    S.npcMsg = (truocDo ? `<i>${truocDo}</i><br>` : '') + `<b>${esc(o.txt)}</b>` + (L.length > 1 ? ` <span class="m">(còn ${L.length - 1} người đang đợi)</span>` : '');
    log(`${p.ten} tìm tới bạn.`, 'm'); if (window.UI && UI.st) UI.st.npcAn = false; return true;
  };
  const g0 = TIM.giai; TIM.giai = function (id) {
    const a = S.ay, hid = a && a.hid; g0.apply(this, arguments);
    if (!hid) return; bo(hid);
    if (!(window.TG && TG.ngam) && !(window.TH && TH._loop) && H.mo(S.npcMsg) && typeof render === 'function') render();
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function (k, nosim) {
    for (let i = 0; i < (k || 0); i++) {
      if (window.TG && TG.ngam) { nq(1, nosim); continue; }
      H.nhuong(); trongNgay = true; try { nq(1, nosim); } finally { trongNgay = false; }
      for (const o of ds().slice()) if (S.ngay - o.ngay > CF.han) { bo(o.hid); hut(o); }
      if (!(window.TH && TH._loop)) H.mo();
    }
  };
  if (window.TH && TH.thangQua) { const t0 = TH.thangQua; TH.thangQua = function (ngam) {
    if (ngam || (window.TG && TG.ngam)) return t0.apply(this, arguments);
    H.nhuong(); for (const o of ds().slice()) { bo(o.hid); hut(o); }   // sang tháng: ai chưa gặp thì thôi
    const r = t0.apply(this, arguments); if (H.mo() && typeof render === 'function') render(); return r;
  }; }
})();
