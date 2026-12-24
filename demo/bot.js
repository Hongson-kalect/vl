/* Bot chơi thử demo (chỉ nạp khi URL có ?bot=SEED). Bấm nút như người chơi (chỉ nút nhìn thấy và không bị che),
   ghi lỗi JS, ảnh hỏng, kẹt màn, chữ NaN/undefined, và số liệu độ khó. Kết quả: window.BOT_KQ + localStorage 'bot_kq_<seed>'.
   Tham số: bot=SEED, buoc=1500 (số lần bấm), ngay=120 (dừng khi tới ngày), kieu=khon|ngau, dp=0|1 (cho phép nút "Đột phá thử").
   Save của bot dùng khoá riêng (luu.js đổi tiền tố khi window.BOT) nên không đè save của người chơi. */
(function () {
  const Q = new URLSearchParams(location.search), SEED = +Q.get('bot') || 1, BUOC = +Q.get('buoc') || 1500, MAXNGAY = +Q.get('ngay') || 120;
  const KIEU = Q.get('kieu') || 'khon', DP = Q.get('dp') === '1', TRE = +Q.get('tre') || 4;
  let rv = SEED * 7919 + 13; const r = () => { rv = (rv * 1103515245 + 12345) % 2147483648; return rv / 2147483648; };
  const K = { seed: SEED, kieu: KIEU, buoc: 0, loi: [], anh_hong: {}, ket: [], chu_xau: [], bat_bien: [], tran: { thang: 0, thua: 0, nac: [] }, van_may: { thang: 0, bai: 0 },
    su_kien: { bat_dau: 0, xong: 0, bo: 0, ten: {} }, thuong: 0, trong_thuong: 0, di: 0, nghi: 0, luu: 0, tai: 0, hp_thap: 0, hp_min: 1, bam: {}, nhat: [], xong: false, mau: [], bac_nguon: {} };
  const PFX = 'bot' + location.search + '_', donLuu = () => { try { Object.keys(localStorage).filter(k => k.startsWith(PFX)).forEach(k => localStorage.removeItem(k)); if (window.KLU) KLU.xoaDau(PFX).catch(() => { }); } catch (e) { } };
  donLuu();
  const loi = (loai, m) => { const s = String(m).slice(0, 300); if (K.loi.length < 60 && !K.loi.some(x => x.m === s)) K.loi.push({ loai, m: s, ngay: typeof S !== 'undefined' && S.ngay, buoc: K.buoc, bam: K.nhat.slice(-4) }); };
  addEventListener('error', e => { if (e.target && e.target !== window && (e.target.src || e.target.href)) { const u = (e.target.src || e.target.href).replace(location.origin, ''); K.anh_hong[u] = (K.anh_hong[u] || 0) + 1; return; } loi('js', (e.message || e) + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno); }, true);
  addEventListener('unhandledrejection', e => loi('promise', e.reason && (e.reason.stack || e.reason)));
  const ce = console.error; console.error = function () { loi('console', [...arguments].map(x => x && x.stack || x).join(' ')); return ce.apply(console, arguments); };
  window.confirm = () => true; window.prompt = () => null; window.alert = m => loi('alert', m);

  // Hẹn giờ không bị trình duyệt hãm khi tab ẩn (setTimeout ở tab nền bị kéo dài tới 1 s - 1 phút)
  const mc = new MessageChannel(), hang = []; mc.port1.onmessage = () => { const t = performance.now(); for (let i = hang.length - 1; i >= 0; i--) if (hang[i][1] <= t) { const f = hang[i][0]; hang.splice(i, 1); f(); } if (hang.length) mc.port2.postMessage(0); };
  const hen = (f, ms) => { hang.push([f, performance.now() + ms]); if (hang.length === 1) mc.port2.postMessage(0); };
  // Bot: hẹn giờ của game cũng chạy qua 'hen' để tab ẩn không làm chậm (chuyển cảnh đi đường 1,15 s...)
  let hid = 1e6; const huy = new Set(), st0 = window.setTimeout.bind(window), ct0 = window.clearTimeout.bind(window);
  window.setTimeout = (f, ms, ...a) => { if (typeof f !== 'function' || (ms || 0) > 5000) return st0(f, ms, ...a); const id = ++hid; hen(() => { if (!huy.delete(id)) f(...a); }, ms || 0); return id; };
  window.clearTimeout = id => id > 1e6 ? huy.add(id) : ct0(id);
  // ---- bọc hàm game để đếm ----
  const boc = (ten, f) => { const o = window[ten]; if (typeof o !== 'function') { loi('bot', 'không thấy hàm ' + ten); return; } window[ten] = function () { return f(o, this, arguments); }; };
  boc('battle', (o, t, a) => { const hp0 = Math.round(100 * S.hp / mx('khi_huyet')), b = o.apply(t, a); b.win ? K.tran.thang++ : K.tran.thua++; K.tran.nac.push([S.nac, b.lv, b.win ? 1 : 0, a[0] || '', hp0, S.thuong.length]); return b; });
  boc('startEvent', (o, t, a) => { K.su_kien.bat_dau++; const n = a[0] && (a[0].ten || a[0].id); K.su_kien.ten[n] = (K.su_kien.ten[n] || 0) + 1; return o.apply(t, a); });
  boc('finish', (o, t, a) => { K.su_kien.xong++; return o.apply(t, a); });
  boc('bo', (o, t, a) => { if (S.dang) K.su_kien.bo++; return o.apply(t, a); });
  boc('di', (o, t, a) => { K.di++; return o.apply(t, a); });
  boc('nghi', (o, t, a) => { K.nghi++; return o.apply(t, a); });
  K.bac_thuong = [0, 0, 0]; if (window.TT) { const o = TT.nang; TT.nang = function () { const r = o.apply(this, arguments); const i = TT.bac(); if (i >= 0) K.bac_thuong[i]++; i >= 1 ? K.trong_thuong++ : K.thuong++; return r; }; const ch = TT.chet; TT.chet = function () { K.chet = (K.chet || 0) + 1; return ch.apply(this, arguments); }; const yq = TT.yQuan; TT.yQuan = function () { K.yq = (K.yq || 0) + 1; return yq.apply(this, arguments); }; }
  boc('chay', (o, t, a) => { const n = S.log.length, kq = o.apply(t, a); const l = S.log[0]; if (S.log.length > n && l && /Thử vận may/.test(l.t)) /THẮNG/.test(l.t) ? K.van_may.thang++ : K.van_may.bai++; return kq; });

  // ---- chọn nút ----
  const CAM = /^(m_moi|m_sua|st_old|st_re|mu|s_tv)$/, CAM_CHU = /Xoá|Sửa vị trí|Bản thử cũ|Ván mới|Giao diện cũ|Đổi ngẫu nhiên/i;
  function thay(el) {
    if (el.disabled || el.closest('[hidden]')) return false;
    const rs = (el instanceof SVGElement && el.querySelector('circle') || el).getClientRects(); if (!rs.length) return false; const b = rs[0]; if (b.width < 2 || b.height < 2) return false;
    const x = b.left + b.width / 2, y = b.top + b.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
    const h = document.elementFromPoint(x, y); return !!h && (h === el || el.contains(h) || h.closest('button,.node,.bm-n,[data-np],[data-dd]') === el || (el instanceof SVGElement && h.closest('.node') === el));
  }
  function ungVien() {
    const els = [...document.querySelectorAll('button, .node, .bm-n, [data-np], [data-dd], [data-lc], [data-da], [data-na]')];
    const out = new Set(); els.forEach(e => { const t = e.closest('button') || e; if (!out.has(t) && !CAM.test(t.id || '') && !CAM_CHU.test(t.textContent || '') && !(t.id === 'b_dp' && !DP) && thay(t)) out.add(t); });
    return [...out];
  }
  const ten = e => (e.id ? '#' + e.id : '') + (e.dataset && Object.keys(e.dataset).length ? '[' + Object.entries(e.dataset).map(([k, v]) => k + '=' + v).join(',').slice(0, 40) + ']' : '') + ' ' + (e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30);
  function trongSo(e) {
    if (KIEU === 'ngau') return 1;
    const t = (e.textContent || '').trim(), id = e.id || '', ds = e.dataset || {}, hp = S.hp / mx('khi_huyet');
    if (S.dang) {
      if (/^(st_tiep|st_nop|bt_tiep|lap_ok)$/.test(id) || ds.lc !== undefined) return 12;
      if (e.classList.contains('dong') && /✕/.test(t) && (UI.st.ngan || UI.st.bando)) return 10;
      if (/Sự kiện đang diễn ra/.test(t)) return 12; if (ds.go) return 0.2;
      if (id === 'b_bo') return 0.3; if (id === 'b_fast') return 1;
    }
    if (/Chưa có tác dụng/.test(t)) return 0.05; if (ds.sub !== undefined || ds.subb !== undefined || ds.sa !== undefined || ds.t2 !== undefined) return 0.2;   // nút giao diện mới (tab nội bộ thế lực, Tab 2, hành động chưa có tác dụng): ít bấm để bot không tốn bước
    if (hp < 0.4) { if (/Nghỉ|Y quán|Chữa|nghỉ/i.test(t) || /dd_ng|dd_yq/.test(id)) return 14; if (ds.use) return 10; }
    if (id === 'dp_thu' || id === 'dp_ok' || id === 'dp_bao') return 10;
    if (e.classList.contains('bm-n')) return (ADJ[S.node] || {})[ds.id] ? 3 : 0.03; if (ds.bmgo) return 8; if (ds.tp !== undefined || ds.a === 'test') return 0;   // bản đồ mới; không bật chế độ thử nghiệm
    if (ds.km) return 8; if (ds.na === 'chi_giao') return 4; if (ds.kt || ds.kv) return 0.5; if (/Luyện tập|Tu luyện|Nghe giảng/.test(t)) return (typeof S !== 'undefined' && S.dp && window.DP && !window.DP.du()) ? 7 : 4; if (/Xem bí tịch|Võ học phổ thông|Xin bí kíp/.test(t)) return 4;
    if (ds.mp !== undefined || ds.mpgo !== undefined) return 0.25; if (ds.mph !== undefined || ds.mpn !== undefined) return 0.4; if (ds.mpth !== undefined) return ds.mpth === "bo" ? 0.05 : 0.6; if (ds.sv !== undefined || ds.ld !== undefined || ds.l) return 0.08;
    if (e.classList.contains('x') || /Đóng|✕/.test(t)) return 0.6;
    if (ds.go) return 8; if (e.classList.contains('node')) return e.classList.contains('adj') ? 3 : e.classList.contains('here') ? 0.2 : 0.03; if (ds.dd) return /vo_quan|vo_duong|cong_phap|tang_kinh|noi_tu|truyen_cong/.test(ds.dd) ? 7 : 2.5; if (id === 'u-hd') return S.dd !== 'hub' ? 4 : 1.5; if (ds.np) return 1.5; if (ds.na) return 1.5; if (ds.da) return 2;
    if (e.classList.contains('u-vat')) return 2.5; if (/u-mt/.test(e.className)) return 0.7;
    return 1;
  }
  function chon(l) { const w = l.map(trongSo), s = w.reduce((a, b) => a + b, 0); let x = r() * s; for (let i = 0; i < l.length; i++) { x -= w[i]; if (x <= 0) return l[i]; } return l[l.length - 1]; }

  // ---- kiểm bất biến ----
  let sig0 = '', lap = 0, ngayTruoc = 0, bacTruoc = null, mocNgay = 1;
  function kiem() {
    if (typeof S === 'undefined' || !S.hero) return;
    ['hp', 'nc', 'tam', 'bac', 'ngay', 'nac', 'khi_van'].forEach(k => { if (typeof S[k] !== 'number' || !isFinite(S[k])) bb(`S.${k} = ${S[k]}`); });
    if (S.bac < 0) bb('bạc âm ' + S.bac); if (S.hp > mx('khi_huyet') + 1) bb('khí huyết vượt trần'); if (!NODE[S.node]) bb('node không tồn tại ' + S.node);
    if (S.ngay < ngayTruoc && !/data-ld|\[ld=|\[l=load/.test(K.nhat[K.nhat.length - 1] || '')) bb(`ngày lùi ${ngayTruoc}→${S.ngay}`); ngayTruoc = S.ngay;
    if (bacTruoc !== null && S.bac !== bacTruoc) { const g = (K.nhat[K.nhat.length - 1] || '?').replace(/\d+/g, '#').replace(/\[[^\]]*\]/, '').trim().slice(0, 30) || '?', o = K.bac_nguon[g] = K.bac_nguon[g] || [0, 0]; S.bac > bacTruoc ? o[0] += S.bac - bacTruoc : o[1] += bacTruoc - S.bac; } bacTruoc = S.bac;
    if (S.ngay >= mocNgay) { K.mau.push([S.ngay, S.bac, Math.round(100 * S.hp / mx('khi_huyet')), S.nac, Object.values(S.tui).reduce((a, b) => a + b, 0), S.thuong.length]); mocNgay = S.ngay + 10; }
    const hp = S.hp / mx('khi_huyet'); K.hp_min = Math.min(K.hp_min, hp); if (hp < 0.2) K.hp_thap++;
    const txt = document.body.innerText; const m = txt.match(/.{0,40}\b(NaN|undefined|null|\[object Object\])\b.{0,40}/);
    if (m && K.chu_xau.length < 15 && !K.chu_xau.includes(m[0])) K.chu_xau.push(m[0].replace(/\s+/g, ' '));
    const sig = [S.ngay, S.node, S.dd, S.dang && S.dang.id, S.dang && S.dang.step, S.npc, Math.round(S.hp)].join('|');
    if (sig === sig0) lap++; else { K.ket.forEach(x => { if (x.sau === null) x.sau = lap; }); lap = 0; sig0 = sig; }   // sau: số lượt bấm đứng yên trước khi đi tiếp (null = kẹt tới hết ván)
    if (lap === 80) K.ket.push({ sau: null, ngay: S.ngay, node: S.node, dd: S.dd, ev: S.dang && evDang().ten, step: S.dang && S.dang.step, bam: K.nhat.slice(-10), cand: ungVien().slice(0, 14).map(ten), hoi: (document.getElementById('u-hoi') || {}).className, evAn: window.UI && UI.st.evAn, ngan: window.UI && UI.st.ngan, bd: window.UI && UI.st.bando });
  }
  function bb(m) { if (K.bat_bien.length < 30 && !K.bat_bien.some(x => x.m === m)) K.bat_bien.push({ m, ngay: S.ngay, bam: K.nhat.slice(-4) }); }

  function ket() {
    donLuu(); K.xong = true; Object.assign(K, { ngay: S.ngay, nac: S.nac, bac: S.bac, hp: Math.round(100 * S.hp / mx('khi_huyet')), node: S.node, da_di: Object.keys(S.seen || {}).length, dau_an: S.dau_an.length, tui: S.tui, kn: Object.entries(S.kn || {}).map(([id, v]) => id + ':' + v.tang), tc: S.tc && Object.values(S.tc).reduce((a, b) => a + b, 0) });
    K.su_kien.ten = Object.entries(K.su_kien.ten).sort((a, b) => b[1] - a[1]).slice(0, 15);
    delete K._rong; K.bac_nguon = Object.entries(K.bac_nguon).sort((a, b) => (b[1][0] + b[1][1]) - (a[1][0] + a[1][1])).slice(0, 15); K.bam = Object.entries(K.bam).sort((a, b) => b[1] - a[1]).slice(0, 25); delete K.nhat;
    window.BOT_KQ = K; try { parent !== window && parent.postMessage({ bot: K }, '*'); } catch (e) { } try { localStorage.setItem('bot_kq_' + SEED + '_' + KIEU, JSON.stringify(K)); } catch (e) { }
    console.log('BOT_KQ', JSON.stringify(K));
  }
  function buoc() {
    try {
      K.buoc++; kiem();
      if (K.buoc > BUOC || (S.hero && S.ngay >= MAXNGAY)) return ket();
      if (window.PB && PB.bat) for (const ten of Object.keys(S.tui || {})) if (PB.cua(ten) && !PB.chan(ten) && (PB.cua(ten).ht ? !(S.tb && S.tb.ht) : PB.ds().length < PB.soO()) && PB.deo(ten)) K.pb = (K.pb || 0) + 1;   // có pháp bảo thì đeo vào ô trống
      const l = ungVien(); if (!l.length) { K._rong = (K._rong || 0) + 1; if (K._rong === 60) { K.ket.push({ ngay: S.ngay, loai: 'không có nút nào bấm được >12 s', bam: K.nhat.slice(-6) }); return ket(); } K.buoc--; return hen(buoc, 200); } K._rong = 0;
      const e = chon(l), n = ten(e); K.nhat.push(n); if (K.nhat.length > 30) K.nhat.shift();
      const g = n.replace(/\d+/g, '#').slice(0, 34); K.bam[g] = (K.bam[g] || 0) + 1;
      if (e.dataset && e.dataset.sv) K.luu++; if (e.dataset && e.dataset.ld) K.tai++;
      if (typeof e.click === 'function') e.click(); else e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    } catch (err) { loi('bot-click', err && err.stack || err); }
    hen(buoc, TRE);
  }
  // Seed vị trí bắt đầu theo hạt ván = SEED của bot, trừ khi có ?hatvan=; ?xt= chọn xuất thân (he/van_moi.js)
  const mr = Math.random; Math.random = r; window.BOT_MR = mr;
  window.addEventListener('load', () => setTimeout(() => { if (window.VAN && !Q.get('hatvan')) VAN.ep = { hat: SEED, mn: true }; const g = document.getElementById('st_go'); if (g) g.click(); hen(buoc, 300); }, 400));
})();
