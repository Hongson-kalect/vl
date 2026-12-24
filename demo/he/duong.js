/* DG — W3a (the_gioi/152 §3.1–3.2, duyệt 2026-12-21): đường có loại, thời gian đi, bên kiểm soát, phí, tắc theo mùa; quyền qua cạnh dùng chung cho người chơi và NPC.
   - Loại suy từ nút (chốt 152 §9 câu 1): thuỷ nếu hai đầu đều là nút có nước (bến tàu, sông, hồ, bờ biển, đảo); đèo nếu hai đầu đều là núi / tuyết / băng; còn lại đường bộ.
     Sửa tay: DG.TAY['NODE_a|NODE_b'] = 'thuy' | 'deo' | 'bo'. Thời gian đi nhân DG.CF.hs[loại] (bộ 1).
   - Kiểm soát: bên chi phối ở mỗi đầu (SHU.chi). Hai đầu khác chủ thì mỗi bên thu nửa của mình. Thành viên, quan lại / quan nhân không phải trả.
   - Phí (chốt 152 §9 câu 2): mỗi thế lực tự cân nhắc mức phí qua CN mỗi 3 tháng (tl_phi_mien / thap / cao), lưu S.tgx.tl[k].phi. Phí vào ngân khố (STL.thu).
     Đếm người qua trong quý (S.tgx.tl[k].lu, .lf) để thế lực ước tiền thu. Mặc định miễn phí cho tới khi thế lực quyết.
   - Tắc theo mùa: đường thuỷ tháng 6–8 (bão), đèo tháng 11–1 (tuyết), xác suất tạm theo hạt, tất định, không lưu.
   - Quyền qua (L7): cổng nút vẫn do cong_chan.js xét; DG xét phần cạnh trước (bọc CC.npcDiDoan cho NPC, bọc di() cho người chơi).
     NPC tự cân nhắc trả phí / lẻn (dùng lại cg_lan) / quay lại. Người chơi chọn trong bảng «Trạm thu phí».
   Tắt: ?w3=0 hoặc sessionStorage.w30 = 1. Mọi số TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof ADJ === 'undefined' || typeof NODE === 'undefined' || /[?&]w3=0(&|$)/.test(location.search) || (window.sessionStorage && sessionStorage.getItem('w30'))) return;
  const DG = window.DG = { dem: {}, TAY: {} };
  const CF = DG.CF = {
    hs: { bo: 1, thuy: 0.67, deo: 1.6 },                    // nhân thời gian đi (bộ 40 km/ngày, thuỷ 60, đèo 25: tạm)
    muc: [0, 1, 3],                                          // phí theo mức: miễn / thấp / cao (× phí gốc)
    giam: [0, 0.1, 0.4],                                     // phần người qua dự kiến đi đường khác khi phí cao (thế lực ước)
    oan: [0, 0.15, 0.6], an: 0.2,                            // × M: dân, khách oán khi phí cao / mến khi miễn
    tac: { thuy: { thang: [6, 7, 8], p: 0.15, ly: 'bão' }, deo: { thang: [11, 12, 1], p: 0.15, ly: 'tuyết lấp đèo' } },
    gac: { T1: 10, T2: 8, T3: 6, T4: 4, KDB: 7, VY: 5 },     // nấc người giữ trạm (tạm, theo tầng nút)
    lanNguy: 0.25, phat: 2,
  };
  const dem = k => { DG.dem[k] = (DG.dem[k] || 0) + 1; };
  const thang = () => (window.TH ? TH.idx() : Math.floor(((S.ngay || 1) - 1) / 30));
  const thangNam = () => thang() % 12 + 1;
  const ngam = () => !!(window.TG && TG.ngam);
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const id = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
  DG.id = id;

  // ----- loại đường -----
  const LOAI = new Map();
  const moi = n => (NODE[n] && NODE[n].moi_truong) || [];
  const ben = n => { const d = typeof DATA !== 'undefined' && DATA.dia_diem && DATA.dia_diem[n]; return !!(d && (d.dia_diem || []).some(x => /ben_tau/.test(x.id))); };
  // bước 7a (the_gioi/162): nút có dữ liệu sông (NODE.song, từ dd/dia_hinh_dd.js) thì nước = bến tàu / sông / biển, hồ đứng riêng không tính; hai đầu phải cùng hệ sông
  const H7 = () => window.DD_DIA_HINH && window.DD && DD.on && !/[?&]dh=0(&|$)/.test(location.search) ? window.DD_DIA_HINH : null;
  const heSong = n => { const h = H7(), s = NODE[n] && NODE[n].song; return h && s ? (h.he || {})[s] || s : null; };
  const coNuoc = n => ben(n) || (H7() ? !!heSong(n) || moi(n).some(m => /biển|đảo/.test(m)) : moi(n).some(m => /sông|hồ|biển|đảo/.test(m)));
  const cungNuoc = (a, b) => coNuoc(a) && coNuoc(b) && (!heSong(a) || !heSong(b) || heSong(a) === heSong(b));
  const coNui = n => moi(n).some(m => /núi|tuyết|băng/.test(m));
  DG.loai = (a, b) => { const k = id(a, b); if (DG.TAY[k]) return DG.TAY[k]; let v = LOAI.get(k); if (!v) LOAI.set(k, v = cungNuoc(a, b) ? 'thuy' : coNui(a) && coNui(b) ? 'deo' : 'bo'); return v; };
  // hệ số nhân km của cạnh ra thời gian: chỗ DUY NHẤT người chơi, NPC, đoàn hàng cùng dùng. Bản thử có lưới ô (4.1, o_ban_do.js) thì lấy từ tổng ô của con đường
  DG.hs = (a, b, ai) => (ADJ[a] && ADJ[a][b] ? (window.OBD && OBD.hs(a, b, ai || S)) || CF.hs[DG.loai(a, b)] || 1 : 1);
  DG.kmDi = (a, b, ai) => ((ADJ[a] && ADJ[a][b]) || 0) * DG.hs(a, b, ai);   // km quy về đường bộ thường, đưa vào gioDi / chuDuong để ra giờ đúng
  // 4.4b: giờ NPC p đi cạnh a → b, theo nấc, thân pháp của chính người đó (người chơi: gioDi(DG.kmDi(a, b))). Cùng công thức, xem o_ban_do.js. Tắt ?dhn=0 hoặc không có lưới ô: ai cũng như nhau
  DG.gio = (p, a, b) => DG.kmDi(a, b, p) / ((window.TH && TH.CF.kmGio) || 40) / (window.OBD && OBD.dh ? OBD.toc(p) : 1);
  DG.TEN = { bo: 'đường bộ', thuy: 'đường thuỷ', deo: 'đường đèo' };

  // ----- tắc theo mùa (tất định, không lưu) -----
  DG.tac = (a, b, m) => {
    const l = DG.loai(a, b), t = CF.tac[l]; if (!t) return null; m = m == null ? thang() : m;
    if (!t.thang.includes(m % 12 + 1)) return null;
    return window.RNG && RNG.bam(['dgtac', id(a, b), Math.floor(m / 12), m % 12].join('|')) < t.p ? t.ly : null;
  };

  // ----- kiểm soát + phí -----
  const so = k => (window.STL && STL.so ? STL.so(k) : null);
  const phiGoc = nac => Math.max(10, Math.round(DATA.gia_base[dai(nac || 1)] * 0.001));   // cùng cỡ phí cổng (cong_chan.js)
  const mien = (ai, k) => (ai === S ? !!(S.thanh_vien && S.thanh_vien[k]) : ai.k === k || ai.tp === 'quan_lai' || ai.tp === 'quan_nhan');
  // các khoản phải trả khi đi a → b: [{ k, phi, goc }]; mỗi thế lực tính một lần
  DG.phi = (ai, a, b, n) => {
    n = n || 1; const ds = [], da = new Set();
    for (const nut of [a, b]) {
      const k = window.SHU && SHU.chi ? SHU.chi(nut) : null; if (!k || da.has(k)) continue; da.add(k);
      const s = S.tgx && S.tgx.tl && S.tgx.tl[k], muc = (s && s.phi) || 0, goc = phiGoc(ai.nac) * n;
      ds.push({ k, nut, muc, goc, phi: mien(ai, k) ? 0 : Math.round(goc * CF.muc[muc] * (window.CSN ? CSN.heThue(nut) : 1)) });
    }
    return ds;
  };
  const ghiLuot = (ds, ai) => { for (const x of ds) { if (mien(ai, x.k)) continue; const s = so(x.k); if (!s) continue; s.lu = (s.lu || 0) + 1; s.lf = (s.lf || 0) + x.goc; } };
  const tra = (ai, ds) => { let t = 0; for (const x of ds) if (x.phi > 0) { t += x.phi; if (window.STL) STL.thu(x.k, x.phi); } if (ai === S) S.bac -= t; else ai.bac = (ai.bac || 0) - t; return t; };
  const tong = ds => ds.reduce((s, x) => s + x.phi, 0);
  const xsLan = (ai, nut) => { const L = (window.CC && CC.CF && CC.CF.lan) || { p: 0.55, nac: 0.05, min: 0.05, max: 0.9 }; return cl(L.p + L.nac * ((ai.nac || 1) - (CF.gac[(NODE[nut] || {}).tier] || 5)), L.min, L.max); };
  DG.xsLan = xsLan;

  // ----- NPC: cạnh trước, cổng sau -----
  DG.npcQua = (m, to, chu) => {
    const p = chu || m.slice().sort((x, y) => (y.nac || 0) - (x.nac || 0) || x.id - y.id)[0], a = p.node;
    if (!ADJ[a] || !ADJ[a][to]) return true;
    const ly = DG.tac(a, to); if (ly) { dem('npc_tac'); return false; }
    const ds = DG.phi(p, a, to, m.length), t = tong(ds); ghiLuot(ds, p);
    if (!t) return true;
    if (!window.CN || !CN.hd.cg_lan || !CN.hd.dg_tra_phi) { if ((p.bac || 0) >= t) { tra(p, ds); dem('npc_tra'); return true; } dem('npc_lui'); return false; }
    const coTien = (p.bac || 0) >= t, kh = 'dg|' + id(a, to) + '|' + thang();
    const c = CN.quyet(p, coTien ? ['dg_tra_phi', 'cg_lan'] : ['cg_lan'], { can: 1, so: t, nguy: CF.lanNguy, khoa: kh });
    if (!c.id || c.diem <= 0) { dem('npc_lui'); return false; }
    if (c.id === 'dg_tra_phi') { tra(p, ds); dem('npc_tra'); return true; }
    if (window.RNG && RNG.bam(['dglan', p.id, id(a, to), thang()].join('|')) < xsLan(p, to)) { dem('npc_lan'); return true; }
    const phat = t * CF.phat; if ((p.bac || 0) >= phat) { ds.forEach(x => x.phi *= CF.phat); tra(p, ds); dem('npc_lan_phat'); return true; }
    dem('npc_lan_lui'); return false;
  };
  if (window.CC && CC.npcDiDoan) {
    const d0 = CC.npcDiDoan;
    CC.npcDiDoan = function (ds, to, chu) {
      const m = (ds || []).filter(p => p && !p.vo && !p.chet);
      if (m.length && !m.every(p => p.node === to)) { try { if (!DG.npcQua(m, to, chu || (ds.length === 1 ? ds[0] : null))) return false; } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } }
      return d0.apply(this, arguments);
    };
  }

  // ----- người chơi -----
  if (typeof window.di === 'function') {
    const di0 = window.di;
    window.di = function (to) {
      const a = S.node; if (S.dang || (window.DIO && DIO.vao) || !ADJ[a] || !ADJ[a][to]) return di0.apply(this, arguments);   // DIO.vao (4.2): tới nơi bằng ô, giờ, trạm, tắc đã tính từng bước
      const k = id(a, to), m = thang(), ve = () => { if (typeof render === 'function') render(); };
      const ly = DG.tac(a, to); if (ly) { log(`${DG.TEN[DG.loai(a, to)]} ${NODE[a].ten} → ${NODE[to].ten} đang tắc vì ${ly} (tháng này). Hãy đi đường khác hoặc chờ.`, 'b'); dem('nc_tac'); return ve(); }
      const ok = S.dgQua && S.dgQua.k === k && S.dgQua.m === m && S.dgQua.tu === a;
      if (!ok) {
        const ds = DG.phi(S, a, to), t = tong(ds);
        if (t > 0) {
          if (ngam() || !(window.UI && UI.ve)) { if (S.bac >= t) { ghiLuot(ds, S); tra(S, ds); log(`Trạm thu phí đường: −${t} bạc.`, 'm'); } else { log(`Trạm thu phí đòi ${t} bạc, bạn không đủ.`, 'b'); return ve(); } }
          else { S.dgCho = { tu: a, to, k, m }; return ve(); }
        } else ghiLuot(ds, S);
      }
      S.dgQua = null;
      const g0 = window.gioDi, hs = DG.hs(a, to);
      if (typeof g0 === 'function' && hs !== 1) window.gioDi = function (km) { return g0.call(this, km) * hs; };
      try { return di0.apply(this, arguments); } finally { if (window.gioDi !== g0) window.gioDi = g0; }
    };
  }
  // cho đi từng ô (di_theo_o.js): ghi lượt qua, nộp phí, lẻn — cùng luật với bảng trạm bên dưới; k = mã cạnh
  DG.quaTram = (ds, cach, k, to) => {   // → true: được qua; false: bị giữ lại
    const t = tong(ds); ghiLuot(ds, S);
    if (cach === 'tra') { if (S.bac < t) return false; if (t > 0) { tra(S, ds); log(`Nộp phí qua đường: −${t} bạc.`, 'm'); dem('nc_tra'); } return true; }
    const xs = xsLan(S, to), r = window.RNG ? RNG.bam(['dglan', 'nc', k, S.ngay].join('|')) : Math.random();
    if (r < xs) { log('Bạn lẻn qua trạm thu phí, không ai hay.', 'g'); dem('nc_lan'); return true; }
    if (S.bac >= t * CF.phat) { ds.forEach(x => x.phi *= CF.phat); const p = tra(S, ds); log(`Bị bắt khi lẻn qua trạm: nộp phạt ${p} bạc rồi mới được đi.`, 'b'); dem('nc_lan_phat'); return true; }
    log('Bị bắt khi lẻn qua trạm, không đủ bạc nộp phạt: bị đuổi lui.', 'b'); dem('nc_lan_lui'); return false;
  };
  DG.tong = tong;
  const dungCho = c => (c.o != null ? !!window.DIO && DIO.o() === c.o : c.tu === S.node);   // c.o: đang đứng ở ô trước trạm (4.2)
  // chọn trong bảng trạm thu phí
  DG.lam = cach => {
    const c = S.dgCho; if (!c || !dungCho(c)) { S.dgCho = null; return; }
    const ds = DG.phi(S, c.tu, c.to), t = tong(ds), toi = (window.UI && UI.di) || window.di;
    if (cach === 'lui') { S.dgCho = null; log('Bạn quay lại, không qua trạm.', 'm'); dem('nc_lui'); if (typeof render === 'function') render(); return; }
    if (cach === 'tra' && S.bac < t) return;
    if (!DG.quaTram(ds, cach === 'tra' ? 'tra' : 'lan', c.k, c.to)) { S.dgCho = null; if (typeof render === 'function') render(); return; }
    if (c.o != null) { S.dgCho = null; return DIO.sauTram(c); }
    S.dgCho = null; S.dgQua = { k: c.k, m: c.m, tu: c.tu }; toi(c.to);
  };
  const U = window.UI;
  if (U && U.ve) {
    const css = document.createElement('style');
    css.textContent = '#u-duong{position:absolute;inset:46px 0 0 0;z-index:25;display:none;align-items:center;justify-content:center;background:rgba(20,16,10,.55)}#u-duong.mo{display:flex}' +
      '#u-duong .h{width:480px;max-width:92%;padding:16px 20px;border-radius:8px;background:#efe4c8;color:#2c2314;box-shadow:0 8px 30px rgba(0,0,0,.45)}#u-duong h4{margin:0 0 6px;font-size:18px;color:#7a1f12}' +
      '#u-duong p{margin:4px 0 10px;font-size:13px}#u-duong .u-btn{display:block;width:100%;text-align:left;margin:5px 0;padding:6px 12px}#u-duong small{display:block;font-size:11.5px;font-weight:400;opacity:.85}';
    document.head.appendChild(css);
    let el = null;
    const tenK = k => (typeof FACT === 'function' ? FACT(k) : k);
    const ve = () => {
      const c = S.dgCho, hien = !!(c && dungCho(c) && !S.dang && !S.chet);
      if (!el) { const goc = document.getElementById('u-hoi'); if (!goc) return; el = document.createElement('div'); el.id = 'u-duong'; goc.parentNode.appendChild(el); el.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; DG.lam(b.dataset.dg); }; }
      el.classList.toggle('mo', hien); if (!hien) { el.innerHTML = ''; return; }
      const ds = DG.phi(S, c.tu, c.to).filter(x => x.phi > 0), t = tong(ds), xs = Math.round(xsLan(S, c.to) * 100), esc = U.esc || (s => String(s));
      el.innerHTML = `<div class="h"><h4>Trạm thu phí · ${esc(NODE[c.tu].ten)} → ${esc(NODE[c.to].ten)}</h4><p>${esc(DG.TEN[DG.loai(c.tu, c.to)])}. Người giữ trạm: ${ds.map(x => esc(tenK(x.k)) + ' (' + x.phi + ' bạc)').join(', ')}.</p>` +
        `<button class="u-btn son" data-dg="tra" ${S.bac < t ? 'disabled' : ''}>Nộp ${t} bạc<small>${S.bac < t ? 'bạn có ' + S.bac + ' bạc' : 'tiền vào ngân khố thế lực giữ trạm'}</small></button>` +
        `<button class="u-btn" data-dg="lan">Lẻn qua<small>khoảng ${xs}% không bị phát hiện; bị bắt thì nộp phạt gấp ${CF.phat}, không đủ thì bị đuổi lui</small></button>` +
        '<button class="u-btn" data-dg="lui">Thôi, quay lại</button></div>';
    };
    const v0 = U.ve; U.ve = function () { const r = v0.apply(this, arguments); try { ve(); } catch (e) { console.error('UI.ve duong', e); } return r; };
  }

  // ----- thế lực cân nhắc mức phí mỗi 3 tháng -----
  const daDK = () => {
    if (!window.CN || !CN.dangKyHD) return;
    if (!CN.hd.dg_tra_phi) CN.dangKyHD('dg_tra_phi', { nhu: 'qua_cong', loi: ['can_qua'], hai: [['giu_tien', 0.5]] });   // nộp phí đường là hợp lệ: không có nguy như hối lộ
    if (!CN.hd.tl_phi_cao) {   // dùng lại yếu tố cấp thế lực của tl_quyet.js
      CN.dangKyHD('tl_phi_mien', { loi: ['tl_an_dan'], hai: [] });
      CN.dangKyHD('tl_phi_thap', { loi: ['tl_thu'], hai: ['tl_dan_oan'] });
      CN.dangKyHD('tl_phi_cao', { loi: ['tl_thu'], hai: ['tl_dan_oan'] });
    }
  };
  document.addEventListener('DOMContentLoaded', daDK); daDK();
  DG.quyet = () => {
    if (!window.CN || !CN.hd.tl_phi_cao || !window.TLQY || !S.tgx || !S.tgx.tl) return;
    const T = S.tgx.tl;
    for (const k of Object.keys(T).sort()) {
      const s = T[k]; if (!s || !(s.lu > 0 || s.phi > 0)) continue;
      if (!s.m) { delete s.lu; delete s.lf; continue; }   // chưa có sổ thu chi (như tl_quyet.js): không cân nhắc
      const M = s.m, f = s.lu ? s.lf / s.lu : 0, a = TLQY.nguoi(k);
      const ban = ['tl_phi_mien', 'tl_phi_thap', 'tl_phi_cao'].map((h, i) => {
        const ctx = i ? { thu: (s.lu || 0) * f * CF.muc[i] * (1 - CF.giam[i]), oan: M * CF.oan[i] } : { an: M * CF.an };
        return Object.assign(CN.xet(a, h, Object.assign({ khoa: 'dgphi:' + k + ':' + thang() }, ctx)), { i });
      }).filter(x => x.diem != null).sort((x, y) => y.diem - x.diem);
      const muc = ban.length ? ban[0].i : 0;
      if (muc !== (s.phi || 0)) { if (muc) s.phi = muc; else delete s.phi; dem('tl_phi_' + muc); if (!ngam() && typeof log === 'function' && (SHU.chi(S.node) === k)) log(`${typeof FACT === 'function' ? FACT(k) : k} ${muc === 0 ? 'bỏ trạm thu phí đường' : muc === 1 ? 'đặt trạm thu phí đường (mức thấp)' : 'thu phí đường cao'} quanh đây.`, 'm'); }
      delete s.lu; delete s.lf;
    }
  };
  if (window.TH && TH.npcThang) { const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); try { if (thang() % 3 === 0) DG.quyet(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; }; }
})();
