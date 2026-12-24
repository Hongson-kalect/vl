/* Lưu / tải game tối thiểu (S07 bản nhỏ): 1 ô tự lưu (mỗi lần qua ngày) + 2 ô tay. Phiên bản v:1. Chỗ ghi thật ở kho_luu.js (IndexedDB nén).
   Lưu: S, NPCS (kèm chân dung cd), REL, seed, R.v, TEN_USED, khu ẩn đã mở (node + cạnh + địa điểm). Save hỏng / khác phiên bản: báo trên thanh trạng thái, không treo. */
(function () {
  const V = 1, KEY = s => (/[?&]bot=/.test(location.search) ? 'bot' + location.search + '_' : /[?&]canh=/.test(location.search) ? 'canh_' + location.search.match(/[?&]canh=(\w*)/)[1] + '_' : /[?&]hat=/.test(location.search) ? 'hat_' : /[?&]dol=/.test(location.search) ? 'dol_' : /[?&]hatvan=/.test(location.search) ? 'hatvan_' : '') + 'thanhha_dd_save_' + (window.DD && DD.on ? 'daiduc_' : '') + s, SLOTS = ['auto', '1', '2'];
  const bar = document.createElement('div'); bar.id = 'luu_bar';
  bar.style.cssText = 'position:fixed;right:8px;top:6px;z-index:50;display:none;gap:4px;align-items:center;font-size:12px;color:#ddd';
  bar.innerHTML = '<span id="luu_msg" style="margin-right:6px"></span>' + ['1', '2'].map(s => `<button class="btn" data-l="save:${s}">Lưu ${s}</button><button class="btn" data-l="load:${s}">Tải ${s}</button>`).join('') + '<button class="btn" data-l="load:auto">Tải tự lưu</button>';
  document.body.appendChild(bar);
  const say = t => { const m = document.getElementById('luu_msg'); m.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => m.textContent = '', 4000); };
  const get = s => { try { return KLU.doc(KEY(s)); } catch (e) { return null; } };
  KLU.mo(SLOTS.map(KEY));
  // DATA lúc vừa nạp trang (sau luu.js không file nào sửa DATA lúc khởi động): tải giữa ván thì cắt về đây trước, để giống hệt tải sau khi mở lại trang
  // (bí cảnh, khu ẩn, nhà thêm địa điểm lúc chạy — nếu giữ lại thì ván tải lệch ván chạy thẳng; tìm ra ở ca luu3, 2026-12-22)
  const GOC = (() => { const dd = {}; Object.keys(DATA.dia_diem).forEach(k => { const v = DATA.dia_diem[k]; dd[k] = v && v.dia_diem ? v.dia_diem.slice() : null; });
    return { dd, nut: DATA.ban_do.nut.slice(), canh: DATA.ban_do.canh.length, node: new Set(Object.keys(NODE)), adj: JSON.stringify(ADJ) }; })();
  function veGoc() {
    QUEN.forEach(f => f());   // bộ nhớ tạm của ván trước (he/rng.js)
    DATA.ban_do.nut.length = 0; GOC.nut.forEach(n => DATA.ban_do.nut.push(n)); DATA.ban_do.canh.length = GOC.canh;
    Object.keys(NODE).forEach(k => { if (!GOC.node.has(k)) delete NODE[k]; }); GOC.nut.forEach(n => { NODE[n.id] = n; });
    const a = JSON.parse(GOC.adj); Object.keys(ADJ).forEach(k => delete ADJ[k]); Object.assign(ADJ, a); window.ADJ_V = (window.ADJ_V || 0) + 1;
    Object.keys(DATA.dia_diem).forEach(k => { if (!(k in GOC.dd)) delete DATA.dia_diem[k]; else if (GOC.dd[k]) { const l = DATA.dia_diem[k].dia_diem; l.length = 0; GOC.dd[k].forEach(d => l.push(d)); } });
  }
  function snap() {
    const khu = Object.values(S.khu_an || {}).filter(k => k.mo).map(k => k.id), set = new Set(khu);
    return { v: V, t: Date.now(), ngay: S.ngay, node: S.node, R: R.v, seed: window.NPC_SEED || 1, S, NPCS, REL, TEN: [...(window.TEN_USED || [])], khu: khu.map(id => ({ id, dd: DATA.dia_diem[id] })), khuCanh: DATA.ban_do.canh.filter(e => set.has(e.a) || set.has(e.b)) };
  }
  function save(slot) {
    if (window.TG && TG.ngam) return false;      // đang chạy bản sao / chế độ ngầm (he/the_gioi.js): không ghi ô nào
    if (slot !== 'auto' && window.THT && THT.khoaLuu()) { say(LOI.t('tht.khoa_luu')); return false; }   // giữa một thử thách: chỉ ô tự lưu được ghi (he/thu_thach.js)
    if (!S.hero && !S.fog) { say('Chưa vào ván: không có gì để lưu'); return false; }
    const hong = e => say('Không lưu được: ' + (e && e.name === 'QuotaExceededError' ? 'bộ nhớ trình duyệt đầy' : e));
    try {      // true = đã nhận; «Đã lưu» chỉ hiện khi đã ghi xuống đĩa
      const moc = mocThang(S.ngay), p = KLU.dat(KEY(slot), JSON.stringify(snap()));
      if (slot !== 'auto' && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });      // xin trình duyệt đừng tự dọn bản lưu
      p.then(r => { if (!r.ok) hong(r.loi); else if (slot !== 'auto') say(`Đã lưu ô ${slot} (${moc})`); }); return true;
    } catch (e) { hong(e); return false; }
  }
  function info(slot) { const j = get(slot); if (!j) return null; try { const d = JSON.parse(j); return d.v === V ? { ngay: d.ngay, t: d.t } : { bad: 'khác phiên bản (v' + d.v + ')' }; } catch (e) { return { bad: 'hỏng' }; } }
  function load(slot) {
    const j = get(slot); if (!j && KLU.cho) { say('Đang đọc bản lưu, bấm lại sau giây lát'); return false; } if (!j) { say('Ô ' + slot + ' trống'); return false; }
    let d; try { d = JSON.parse(j); } catch (e) { say('Save hỏng (không đọc được), giữ nguyên ván hiện tại'); return false; }
    if (!d || d.v !== V || !d.S || !Array.isArray(d.NPCS)) { say('Save khác phiên bản hoặc thiếu dữ liệu, giữ nguyên ván hiện tại'); return false; }
    try {
      Object.keys(S).forEach(k => delete S[k]); Object.assign(S, d.S); if (typeof tinChuan === 'function') tinChuan();   // save cũ: tin dạng chuỗi → đối tượng
      d.NPCS.forEach(p => { if (p && p.th != null && typeof p.th !== 'number') { if (typeof p.th === 'object' && !p.thn) p.thn = p.th; p.th = 0; } });   // save 12-20 → 12-23: tiến độ tu hành đè lên thù hận p.th → trả về p.thn (số thù cũ đã mất, về 0)
      NPCS.length = 0; d.NPCS.forEach(p => NPCS.push(p)); Object.keys(REL).forEach(k => delete REL[k]); Object.assign(REL, d.REL);
      R.v = d.R; window.NPC_SEED = d.seed; window.TEN_USED = new Set(d.TEN);
      veGoc();
      if (S.dang && S.dang.ev) { const o = S.dang.ev; S.dang.id = S.dang.id || o.id; S.dang.tien_do = S.dang.tien_do != null ? S.dang.tien_do : (o.tien_do || 0); S.dang.qh_gan = S.dang.qh_gan || o.qh_gan || []; delete S.dang.ev; }   // save cũ: S.dang.ev (bản rời) → id + tien_do/qh_gan trong S.dang
      d.khu.forEach(k => { const n = S.khu_an[k.id]; if (!n || NODE[n.id]) return; DATA.ban_do.nut.push(n); NODE[n.id] = n; DATA.dia_diem[n.id] = k.dd; });
      d.khuCanh.forEach(e => { if (DATA.ban_do.canh.some(x => x.a === e.a && x.b === e.b)) return; DATA.ban_do.canh.push(e); (ADJ[e.a] = ADJ[e.a] || {})[e.b] = e.km; (ADJ[e.b] = ADJ[e.b] || {})[e.a] = e.km; }); window.ADJ_V = (window.ADJ_V || 0) + 1;
      const st = document.getElementById('start'); if (st) st.style.display = 'none'; bar.style.display = 'flex';
      if (window.SH) SH.bomNha();
      if (window.CMN && CMN.bu) CMN.bu(); if (window.PBN && PBN.bu) PBN.bu();   // NPC của bản lưu trước bước 6.9
      if (window.CM) CM.bu();   // bản lưu trước khi có cải mệnh, đã qua đại cảnh giới
      if (window.THT) THT.sauNap();   // nạp lại giữa bài: tính Hỏng
      render(); say(`Đã tải ô ${slot}: ${mocThang(S.ngay)}`); return true;
    } catch (e) { console.error(e); say('Tải lỗi: ' + e.message + ' (nên tải lại trang)'); return false; }
  }
  bar.onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; const [a, s] = b.dataset.l.split(':'); (a === 'save' ? save : load)(s); };
  // tự lưu mỗi lần qua ngày; trong vòng Sang tháng / đi nhiều ngày thì hoãn tới cuối (lưu 30 lần mỗi tháng tốn ≈ nửa thời gian — the_gioi/106 §9)
  // các hệ nạp sau file này gọi từng ngày một (giam 30 ngày = 30 lượt) → gộp thành MỘT lần, sau khi cả lượt chạy xong; nhờ vậy bản lưu cũng có phần xử lý sau ngày cuối (thả ra, trừ nợ)
  let hen = 0; const henLuu = () => { if (hen || (window.TG && TG.ngam)) return; hen = setTimeout(() => { hen = 0; save('auto'); }, 0); };
  if (typeof ngayQua === 'function') { const o = ngayQua; window.ngayQua = ngayQua = function () { const r = o.apply(this, arguments); if (!(window.TH && (TH._loop || TH._chuaCuoi))) henLuu(); return r; }; }
  window.LUU = { save, load, info, snap, key: KEY, san: () => KLU.san, xong: KLU.xong, veGoc, show: () => { bar.style.display = 'flex'; } };
})();
