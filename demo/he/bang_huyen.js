/* BHN — N9c (the_gioi/129 §6 Q4–Q5): bảng huyện nha + thương lượng giá + người chơi mua chợ / đan. Nạp sau binh_canh.js. Tắt: ?bhn=0. Số đều tạm (CF).
   - S.bang = [{id, ai:'ng'|idNPC, vat:mãNL, nguong, han:chỉ số tháng, node, chao:null|{ai,gia}}]. Phí đăng CF.phi·ngưỡng CHÌM (nha môn; N4 sẽ có chỗ nhận).
   - NPC đăng: kẹt bình cảnh, chợ không có vật phù hợp, đủ bạc. NPC nhận: có vật trong túi mà bản thân không cần, trong tầm CF.tam bước; đòi giá thị trường ×(1+CF.dam·tham−…);
     thương lượng: đòi ≤ ngưỡng → lấy đòi; đòi ≤ ngưỡng·(1+CF.noi) và người đăng đủ bạc → trung điểm; không thì thôi (tin vẫn treo tới hạn).
   - Giao: bạc người đăng → người nhận (không sinh bạc), vật vào túi người đăng, tin cho cả hai (SU 'bang_giao', người chơi → themTin), quan hệ nhích lên.
   - Người chơi: mua vật ở chợ nút đang đứng theo GV.gia; đăng tìm (phí, ngưỡng); nhận chào của NPC: chấp nhận / trả giá một lần (−CF.tra, NPC đồng ý nếu ≥ giá sàn của nó) / bỏ; mua đan tăng tốc (S.dan).
   - CHƯA: đấu giá, thuê / nhờ luyện đan (nghề phụ 127), người chơi nhận tin của NPC (đi hái giúp) → N9d. */
(function () {
  'use strict';
  if (!window.BNH || !window.GV || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]bhn=0(&|$)/.test(location.search), phi: 0.05, han: 4, tam: 3, ngMax: 2, dam: 0.3, noi: 0.3, toiDa: 40, daoGia: 1.2, tra: 0.15, danGia: 6 };
  const BHN = window.BHN = { CF, dem: {} };
  const dem = k => { BHN.dem[k] = (BHN.dem[k] || 0) + 1; };
  const NL = TN.nl, { tg, luong } = NHO;
  const bang = () => S.bang || (S.bang = []);
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const idx = () => TH.idx();
  const hopN = (a, b) => (a === b ? 0 : NHO.hop(a, b));
  const co = (p, ten) => (p.tui && p.tui[ten]) || 0;
  const sanNpc = (q, id) => Math.round(GV.goc(id) * (1.2 + CF.dam * (tg(q, 'tham', 'ta_ac', 'co_hoi') - tg(q, 'trong_nghia', 'chinh_truc', 'nhan_tu'))));   // giá NPC nhận đòi (≥ ~1× gốc)
  const THUONG = /Thương|Thầy lang|Dược|thu hái|Chưởng Quầy/;
  // trung gian: thương nhân / thầy lang mua hộ ở chợ nút trong tầm; trả {nd, phu, cp} hoặc null
  const nguonHo = (q, id) => { if (!THUONG.test(q.cv || '')) return null; let tot = null; Object.keys(S.kho || {}).forEach(nd => { if (!(S.kho[nd] || {})[id]) return; const d = hopN(q.node, nd); if (d > CF.tam) return; const phu = 1 + BNH.CF.xa * d, cp = Math.round(GV.gia(id, nd) * phu); if (!tot || cp < tot.cp) tot = { nd, phu, cp }; }); return tot && (q.bac || 0) >= tot.cp ? tot : null; };
  const layVat = (q, id) => { const ten = NL[id].t; if (co(q, ten)) return true; const o = nguonHo(q, id); return !!(o && GV.mua(q, id, 1, o.nd, o.phu)); };
  BHN.dang = (ai, id, nguong, node, bac) => {   // ai 'ng' | NPC; trả tin hoặc null
    const L = bang(); if (L.length >= CF.toiDa || !NL[id]) return null; const phi = Math.max(1, Math.round(nguong * CF.phi));
    if (bac < nguong + phi) return null; const e = { id: S.bangId = (S.bangId || 0) + 1, ai: ai === 'ng' ? 'ng' : ai.id, vat: id, nguong: Math.round(nguong), han: idx() + CF.han, node, chao: null };
    if (ai === 'ng') S.bac -= phi; else ai.bac -= phi; GV.chim += phi; L.push(e); dem('dang'); return e; };
  // thương lượng: trả giá chốt hoặc 0
  const chot = (dong, nguong, bacDang) => { if (dong <= nguong) return dong <= bacDang ? dong : 0; if (dong <= nguong * (1 + CF.noi)) { const g = Math.round((dong + nguong) / 2); return g <= bacDang ? g : 0; } return 0; };
  const giao = (e, q, gia) => {   // q NPC người nhận
    const A = e.ai === 'ng' ? null : NPCS[e.ai], ten = NL[e.vat].t; if (!layVat(q, e.vat)) return false; if (q.tui[ten] > 0) q.tui[ten]--; if (!(q.tui[ten] > 1e-6)) delete q.tui[ten]; q.bac = (q.bac || 0) + gia;
    if (A) { A.bac -= gia; A.tui = A.tui || {}; A.tui[ten] = (A.tui[ten] || 0) + 1; NHO.on(A, q, 6, 'bang_giao'); NHO.on(q, A, 3, 'bang_giao'); } else { S.bac -= gia; themVat(ten, 1); if (typeof themTin === 'function') themTin({ t: `${q.ten} giao «${ten}» theo tin bạn đăng ở bảng huyện nha, giá ${gia} bạc.`, nguon: 'chung_kien', ro: true, node: e.node, khoa: 'bhn_' + e.id }); }
    if (window.SU) SU.ghi('bang_giao', A, q, e.node, { vat: e.vat, gia }); e.xong = true; dem('giao'); return true; };
  BHN.npcDang = p => {
    if (!BNH.khoa(p) || bang().some(e => e.ai === p.id && !e.xong)) return;
    const n = p.nac + 1, th = BNH.thieuNpc(p, n); let tot = null;
    for (const id in NL) { const d = BNH.diem(id, n, th); if (d <= 0) continue; const g = GV.goc(id); if (!g) continue; const v = d / g; if (!tot || v > tot.v) tot = { id, g, v }; }
    if (!tot) return; const nguong = Math.min((p.bac || 0) * 0.6, tot.g * CF.ngMax); if (nguong < tot.g * 0.9) return; BHN.dang(p, tot.id, nguong, p.node, p.bac || 0);
  };
  BHN.xet = () => {
    const L = bang(), t = idx();
    for (const e of L) {
      if (e.xong || e.han < t) { e.het = e.han < t && !e.xong; continue; } const ten = NL[e.vat].t, A = e.ai === 'ng' ? null : NPCS[e.ai]; if (A && (A.chet || A.vo)) { e.het = true; continue; }
      if (e.chao) continue;   // đang chờ người chơi
      for (let i = 0; i < NPCS.length; i++) { const q = NPCS[i]; if (!q || q === A || q.chet || q.vo || hopN(q.node, e.node) > CF.tam || (!co(q, ten) && !nguonHo(q, e.vat))) continue;   // xét khoảng cách trước (rẻ)
        if (BNH.khoa(q) && BNH.diem(e.vat, q.nac + 1, BNH.thieuNpc(q, q.nac + 1)) > 0) continue;   // tự cần
        const ho = co(q, ten) ? null : nguonHo(q, e.vat), dong = Math.max(sanNpc(q, e.vat), ho ? Math.round(ho.cp * 1.2) : 0);
        if (e.ai === 'ng') { if (dong <= e.nguong * (1 + CF.noi) && S.bac >= Math.min(dong, e.nguong)) { e.chao = { ai: q.id, gia: dong }; dem('chao'); if (typeof themTin === 'function') themTin({ t: `${q.ten} chào bán «${ten}» cho tin bạn đăng: ${dong} bạc (ngưỡng ${e.nguong}). Mở tab Đạo tu để thương lượng.`, nguon: 'chung_kien', ro: true, node: e.node, khoa: 'bhc_' + e.id }); break; } else { dem('lech_gia'); continue; } }
        const g = chot(dong, e.nguong, A ? A.bac || 0 : 0); if (g && giao(e, q, g)) break; dem('lech_gia'); }
    }
    S.bang = L.filter(e => !e.xong && !e.het);
  };
  BHN.thang = () => { for (const p of NPCS) { if (p.vo || p.chet || (p.bt || 0) > 0) continue; BHN.npcDang(p); } BHN.xet(); };
  // ----- người chơi -----
  BHN.mua = (id, nut) => { nut = nut || S.node; const g = GV.gia(id, nut), o = (S.kho || {})[nut]; if (!o || !(o[id] >= 1) || S.bac < g) return false; S.bac -= g; if (window.QT) QT.thu(nut, g); else GV.chim += g; o[id]--; if (!o[id]) delete o[id]; themVat(NL[id].t, 1); dem('ng_mua'); return true; };
  BHN.dangNg = (ten, nguong) => { const id = GV.idTheoTen(ten); return id ? !!BHN.dang('ng', id, nguong, S.node, S.bac) : false; };
  BHN.dongY = tid => { const e = bang().find(z => z.id === tid); if (!e || !e.chao) return false; const q = NPCS[e.chao.ai]; if (!q || S.bac < e.chao.gia || (!co(q, NL[e.vat].t) && !nguonHo(q, e.vat))) { e.chao = null; return false; } if (!giao(e, q, e.chao.gia)) { e.chao = null; return false; } S.bang = bang().filter(z => !z.xong); return true; };
  BHN.traGia = tid => { const e = bang().find(z => z.id === tid); if (!e || !e.chao || e.tra) return false; const q = NPCS[e.chao.ai], g = Math.round(e.chao.gia * (1 - CF.tra)); e.tra = true;
    if (q && g >= GV.goc(e.vat) * 1.05 && S.bac >= g) { e.chao.gia = g; log(`${q.ten} bớt còn ${g} bạc.`, 'g'); return true; } log(`${q ? q.ten : 'Người bán'} lắc đầu, giữ giá ${e.chao.gia}.`, 'b'); return false; };
  BHN.giaoNg = tid => { const e = bang().find(z => z.id === tid); if (!e || e.ai === 'ng' || e.xong) return false; const A = NPCS[e.ai], ten = NL[e.vat].t; if (!A || A.chet || !(S.tui[ten] > 0)) return false; const gia = Math.min(e.nguong, Math.round(A.bac || 0)); if (gia <= 0) return false;
    themVat(ten, -1); A.tui = A.tui || {}; A.tui[ten] = (A.tui[ten] || 0) + 1; A.bac -= gia; S.bac += gia; if (typeof A.hc === 'number') A.hc += 3; e.xong = true; S.bang = bang().filter(z => !z.xong); dem('ng_giao'); log(`Bạn giao «${ten}» cho ${A.ten}, nhận ${gia} bạc.`, 'g'); return true; };
  BHN.bo = tid => { const e = bang().find(z => z.id === tid); if (e) { e.chao = null; e.het = true; } S.bang = bang().filter(z => !z.het); };
  const dh = DP.htmlDaoTu; if (dh) DP.htmlDaoTu = function () {
    let r = dh.apply(this, arguments); if (!CF.bat) return r;
    const o = (S.kho || {})[S.node] || {}, ds = Object.keys(o).filter(id => BNH.diem(id, S.nac + 1) > 0 || (NL[id].g === 'duoc_lieu' && (S.bt || 0) > 0));
    r += `<h3>Chợ nút này</h3>` + (ds.length ? ds.slice(0, 12).map(id => `<button data-bhm="${id}">${esc(NL[id].t)} · ${GV.gia(id, S.node)} bạc / ${slMon(NL[id].t, 1)} món (còn ${slMon(NL[id].t, Math.floor(o[id] + 1e-6))})</button>`).join(' ') : '<p class="m">Hôm nay chợ không có vật hợp bình cảnh.</p>');
    const L = bang(), mine = L.filter(e => e.ai === 'ng'), khac = L.filter(e => e.ai !== 'ng' && !e.het);
    r += `<h3>Bảng huyện nha</h3>` + (mine.length ? mine.map(e => `<p>Tin của bạn: ${esc(NL[e.vat].t)}, ngưỡng ${e.nguong} bạc, hạn ${Math.max(0, e.han - idx())} tháng.${e.chao ? ` <b>${esc(NPCS[e.chao.ai].ten)} chào ${e.chao.gia} bạc.</b> <button data-bhy="${e.id}">Đồng ý</button> ${e.tra ? '' : `<button data-bht="${e.id}">Trả giá</button> `}<button data-bhb="${e.id}">Bỏ</button>` : ''}</p>`).join('') : '<p class="m">Bạn chưa đăng tin.</p>');
    const tui = Object.keys(S.tui || {}).filter(t => GV.idTheoTen(t) && BNH.diem(GV.idTheoTen(t), S.nac + 1) > 0 || false);
    const want = Object.keys(NL).filter(id => BNH.diem(id, S.nac + 1) > 0).sort((a, b) => GV.goc(a) - GV.goc(b)).slice(0, 5);
    r += `<p class="m">Đăng tìm (phí ${Math.round(CF.phi * 100)}% ngưỡng):</p>` + want.map(id => { const ng = Math.round(GV.goc(id) * 1.3); return `<button data-bhg="${id}|${ng}">${esc(NL[id].t)} ≤ ${ng}</button>`; }).join(' ');
    r += '<p class="m">Tin của người khác:</p>' + (khac.length ? khac.slice(0, 8).map(e => { const A = NPCS[e.ai], ten = NL[e.vat].t; return `<p class="m">${esc(A ? A.ten : '?')} tìm ${esc(ten)} (≤ ${e.nguong} bạc)${(S.tui[ten] > 0) ? ` <button data-bhgi="${e.id}">Giao lấy ${Math.min(e.nguong, Math.round((A && A.bac) || 0))}</button>` : ''}</p>`; }).join('') : '<p class="m">chưa có.</p>');
    return r;
  };
  if (DP.gan) { const g0 = DP.gan; DP.gan = function (nt) { g0.apply(this, arguments); const ve = () => { if (window.UI && UI.ngan) UI.ngan.ve(); };
    nt.querySelectorAll('[data-bhm]').forEach(b => b.onclick = () => { BHN.mua(b.dataset.bhm); ve(); });
    nt.querySelectorAll('[data-bhy]').forEach(b => b.onclick = () => { BHN.dongY(+b.dataset.bhy); ve(); });
    nt.querySelectorAll('[data-bht]').forEach(b => b.onclick = () => { BHN.traGia(+b.dataset.bht); ve(); });
    nt.querySelectorAll('[data-bhb]').forEach(b => b.onclick = () => { BHN.bo(+b.dataset.bhb); ve(); });
    nt.querySelectorAll('[data-bhgi]').forEach(b => b.onclick = () => { BHN.giaoNg(+b.dataset.bhgi); ve(); });
    nt.querySelectorAll('[data-bhg]').forEach(b => b.onclick = () => { const [id, ng] = b.dataset.bhg.split('|'); BHN.dang('ng', id, +ng, S.node, S.bac); ve(); }); }; }
  const t0 = TH.npcThang;
  TH.npcThang = function () { const r = t0.apply(this, arguments); if (CF.bat) { try { BHN.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return r; };
})();
