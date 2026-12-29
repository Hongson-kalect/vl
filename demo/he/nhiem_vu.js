/* Bước 4b (G10.5 / P10): bảng nhiệm vụ thường xuyên (the_gioi/40 §0, §1, §2, §4) + treo thưởng (37 §1) + NPC thợ săn.
   Chốt người dùng 2026-11-28:
   - Thưởng bạc = BASE[dải nấc địch] × {dễ 0,1, vừa 0,2, khó 0,4, rất khó 0,8} × 0,4 (cùng đơn vị lương 4a: dễ dải 1 = 40 bạc); trả bằng cống hiến ở
     tông môn / thế lực lớn, bạc nơi khác (TLC.tra); + hảo cảm thế lực treo. Nấc địch = ngưỡng vùng + {−1, 0, +1, +2} (ngưỡng tạm = giữa minNac và tranNac của tầng khu, ép vào dải nền của vùng: dai_nen.js).
   - Loại 1 thanh trừng yêu thú: nhận việc thì SINH NÚT VÙNG YÊU THÚ THẬT kề nút treo (đàn 2/3/4/5 con theo độ khó, loài cùng bậc lấy từ các vùng yêu thú có sẵn);
     dọn hết đàn rồi về bảng trả việc; nút biến mất khi trả / hết hạn (chỉ gỡ ở thời gian thật; tải ván thì dựng lại từ S.nv).
   - Loại 2 bắt / giết (treo thưởng): treo ở nha môn cho NPC phạm tội nặng (giết / mưu hại) mà nha môn chưa bắt được (XH.bat trượt), cùng nước.
     Nhận việc: biết địa danh mục tiêu lúc nhận, mục tiêu thù +40, bạn bè mục tiêu thù +5. Thắng mục tiêu → thêm lựa chọn "bắt trói": giữ ≤ 2 ngày,
     giao ở bảng (mục tiêu bị giam 2 ngày, trọng thương; bạn được thưởng + hảo cảm khu); quá hạn giao (hết tháng) thì mục tiêu thoát. Giết: thưởng ×0,5.
     Mục tiêu chết / bị bắt bởi người khác → hết hạn, không thưởng.
   - Loại 4 kiếm nguyên liệu: nhận trước gom sau; thưởng ≈ giá × số × 1,2 + hảo cảm.
   - Treo thưởng người chơi: thù với thế lực quan phủ ≥ 40 → treo thưởng; mỗi ngày NPC cân nhắc nhận (tham / chính trực / hiếu thắng, nấc ≥ cảnh giới
     thể hiện của bạn, không phải bạn bè); thợ săn tìm tới sau 1–2 ngày: ra tay / chịu trói / đút lót (thợ săn tham) / bỏ chạy.
     Thua hoặc chịu trói → bị giải về nha môn như bước 3 (giam 2 ngày, trọng thương, thù hạ còn 5).
   Loại 3, 5, 6 để sau. Số tạm ở NVB.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.DATA_HE) return;
  const CF = {
    capBang: { C4: 2, C3: 3, C2: 4, C1: 5, C0: 5 }, hanTreo: 30, hanNhan: { de: 30, vua: 30, kho: 60, rat_kho: 60 }, hanNL: 60, hanBat: 60,   /* B0.7: hạn theo tháng */
    hsKho: { de: 0.1, vua: 0.2, kho: 0.4, rat_kho: 0.8 }, nacKho: { de: -1, vua: 0, kho: 1, rat_kho: 2 }, con: { de: 2, vua: 3, kho: 4, rat_kho: 5 },
    tyLe: 0.4, nl: 1.2, nlSo: [3, 8], wKho: [['de', 0.35], ['vua', 0.35], ['kho', 0.2], ['rat_kho', 0.1]], pYeuThu: 0.6,
    batTh: 40, banTh: 5, giu: 30, giamGiao: 30, gietHs: 0.5, hcThuong: 1, hcGiao: 2,
    ttTh: 40, pSan: 0.15, sanW: 0.45, sanCd: 30, sanBan: 30, hoiLo: 0.6, chayP: 0.5
  };
  const NVB = window.NVB = { CF };
  const BASE = (DATA_HE.gia || {}).BASE || DATA.gia_base;
  const ngam = () => !!(window.TG && TG.ngam);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const st = () => (S.nv = S.nv || { b: {}, m: {}, id: 0, ttNpc: {}, tt: {}, san: null, sanCd: 0, giu: null });
  const tr = (p, ...ts) => window.CY ? CY.tr(p, ...ts) : 0;
  const tang = k => ((DATA.thu_the_luc || {})[k] || {}).tang || 'C4';
  const laQuanPhu = k => ((DATA.thu_the_luc || {})[k] || {}).linh_vuc === 'quan_phu';
  const tenK = k => k ? (typeof FACT === 'function' ? FACT(k) : k) : 'dân trong vùng';
  const pickW = L => { let r = rnd() * L.reduce((a, x) => a + x[1], 0); for (const [v, w] of L) { if ((r -= w) <= 0) return v; } return L[0][0]; };
  const nguong = node => { const t = (NODE[node] || {}).tier || 'T4', K = window.KTE ? KTE.CF : { minNac: {}, tranNac: {} }; const ng = Math.round(((K.minNac[t] || 1) + (K.tranNac[t] || 5)) / 2); return window.DN ? DN.ep(node, ng, CF.nacKho.de, CF.nacKho.rat_kho) : ng; };   // 3.1: nằm trong dải nền của vùng
  NVB.bac = (nac, kho) => Math.max(1, Math.round((BASE[dai(nac)] || BASE[1]) * CF.hsKho[kho] * CF.tyLe));
  const tra = (k, v) => window.TLC ? TLC.tra(k, v) : (S.bac += Math.round(v), `${Math.round(v)} bạc`);

  // ---- bảng ----
  const RE_BANG = /(nhiem_vu_duong|diem_nhiem_vu|nha_mon|bo_dau_dai_sanh|bang_hac_nhiem|sanh_chinh|noi_cac|hoi_dong|nha_truong_thon|tu_truong_hoi|thuong_lo_phu)/, RE_QUAN = /(nha_mon|bo_dau_dai_sanh)/;
  const kBang = d => (typeof ddTL === 'function' && ddTL(d)) || ((NODE[S.node] || {}).the_luc || [])[0] || null;
  const khoa = d => S.node + '|' + (d && d.id);
  const THU = (() => { const L = []; DATA.ban_do.nut.forEach(n => (n.loai_thu || []).forEach(t => { if (!L.some(x => x.ten === t.ten)) L.push({ ten: t.ten, bac: t.bac, nac: t.nac }); })); return L; })();
  const loaiThu = nac => { const b = dai(nac), L = THU.filter(t => t.bac === b); const D = L.length ? L : THU.slice().sort((a, c) => Math.abs(a.bac - b) - Math.abs(c.bac - b)).slice(0, 3); return D[Math.floor(rnd() * D.length)]; };
  const taoNV = (d, k) => {
    const N = st(), id = 'M' + (++N.id), kho = pickW(CF.wKho), nac = Math.max(1, Math.min(18, nguong(S.node) + CF.nacKho[kho]));
    let m;
    if (rnd() < CF.pYeuThu) { const sp = loaiThu(nac); m = { loai: 'yeu_thu', kho, lv: nac, sp, con: CF.con[kho], ten: `Thanh trừng ${sp.ten} (${CF.con[kho]} con)`, bac: NVB.bac(nac, kho) }; }
    else {
      const t = (NODE[S.node] || {}).tier || 'T4', dk = Math.min(dai(window.KTE ? KTE.CF.tranNac[t] || 5 : 5), window.DN ? DN.tranDai(S.node) : 5), ks = Object.keys(DATA.nguyen_lieu).filter(x => /^(duoc_lieu|khoang|yeu_thu)\|/.test(x) && +x.split('|')[1] <= dk);
      const nh = ks[Math.floor(rnd() * ks.length)], L = DATA.nguyen_lieu[nh], ten = L[Math.floor(rnd() * L.length)], so = CF.nlSo[0] + Math.floor(rnd() * (CF.nlSo[1] - CF.nlSo[0] + 1));
      m = { loai: 'nguyen_lieu', kho: 'de', nl: ten, so, ten: `Gom ${slMon(ten, so)} ${ten}`, bac: Math.max(1, Math.round((window.KTE ? KTE.giaVat(ten) : 2) * so * CF.nl)) };
    }
    Object.assign(m, { id, k, node: S.node, dd: d.id, tt: 'treo', han: S.ngay + CF.hanTreo });
    N.m[id] = m; return id;
  };
  NVB.bang = d => {
    const N = st(), key = khoa(d), k = kBang(d), b = N.b[key] = N.b[key] || { ngay: -1, ds: [] };
    if (b.ngay !== S.ngay) {
      b.ngay = S.ngay; b.ds = b.ds.filter(id => N.m[id] && !(N.m[id].tt === 'treo' && N.m[id].han < S.ngay));
      const cap = CF.capBang[tang(k)] || 2; while (b.ds.filter(id => N.m[id].tt === 'treo' && N.m[id].loai !== 'bat').length < cap) b.ds.push(taoNV(d, k));
    }
    let L = b.ds.map(id => N.m[id]).filter(Boolean);
    if (ddRe(d, RE_QUAN)) L = L.concat(NVB.treoThuong(d));   // nha môn: treo thưởng NPC phạm tội cùng nước
    return L;
  };
  // ---- treo thưởng NPC phạm tội (XH.bat trượt với tội giết / mưu hại) ----
  if (window.XH && XH.bat) { const b0 = XH.bat; XH.bat = function (A, loai, node) { const r = b0.apply(this, arguments); if (!r && A && !A.chet && (loai === 'giet' || loai === 'muu')) A.toiNV = { loai, ngay: S.ngay, node }; return r; }; }
  NVB.treoThuong = d => {
    const N = st(), q = (NODE[S.node] || {}).quoc_gia, k = kBang(d), out = [];
    NPCS.forEach(p => {
      if (!p.toiNV || p.chet || (NODE[p.toiNV.node] || {}).quoc_gia !== q) return;
      let id = N.ttNpc[p.id]; if (!id || !N.m[id]) { const kho = p.toiNV.loai === 'giet' ? 'kho' : 'vua'; id = 'M' + (++N.id); N.ttNpc[p.id] = id; N.m[id] = { id, loai: 'bat', kho, muc: p.id, toi: p.toiNV.loai, ten: `Truy bắt ${p.ten} (${p.toiNV.loai === 'giet' ? 'giết người' : p.toiNV.loai === 'phu' ? 'trốn phu' : 'mưu hại'})`, bac: NVB.bac(Math.max(1, p.nac || 1), kho), k, node: S.node, dd: d.id, tt: 'treo', han: Infinity }; }
      out.push(N.m[id]);
    });
    return out;
  };

  // ---- nút vùng yêu thú tạm (loại 1) ----
  const lienKet = (n, m, km) => { DATA.ban_do.canh.push({ a: n.id, b: m.id, km, nv: true }); (ADJ[n.id] = ADJ[n.id] || {})[m.id] = km; (ADJ[m.id] = ADJ[m.id] || {})[n.id] = km; window.ADJ_V = (window.ADJ_V || 0) + 1; };
  const dungNut = m => {
    if (NODE[m.vy]) return; const g = NODE[m.node]; if (!g) return;
    const n = m.vyNut; DATA.ban_do.nut.push(n); NODE[n.id] = n; lienKet(n, g, m.vyKm);
    DATA.dia_diem[n.id] = { khuon: 'vung_yeu_thu', dia_diem: [{ id: 'o_thu_nv', ten: 'Ổ thú', nhom: 'hd', chuc_nang: 'Đàn thú nhiệm vụ: truy diệt từng con', quyen_vao: 'cong_khai', hien: 'cong_khai', gio: 0.5 }], canh: [] };
  };
  const goNut = m => {
    if (ngam() || !m.vy || !NODE[m.vy]) return; const id = m.vy;
    if (S.node === id) { S.node = m.node; S.dd = 'hub'; log('Vùng nhiệm vụ tan đi: bạn quay về ' + (NODE[m.node] || {}).ten + '.', 'm'); }
    const i = DATA.ban_do.nut.findIndex(n => n.id === id); if (i >= 0) DATA.ban_do.nut.splice(i, 1);
    for (let j = DATA.ban_do.canh.length - 1; j >= 0; j--) { const e = DATA.ban_do.canh[j]; if (e.a === id || e.b === id) DATA.ban_do.canh.splice(j, 1); }
    Object.keys(ADJ[id] || {}).forEach(o => { if (ADJ[o]) delete ADJ[o][id]; }); delete ADJ[id]; window.ADJ_V = (window.ADJ_V || 0) + 1; delete NODE[id]; delete DATA.dia_diem[id]; m.vy = null;
  };
  const taoVung = m => {
    const g = NODE[m.node], id = 'NVY-' + m.id, a = rnd() * Math.PI * 2, r = 2 + rnd() * 2;
    m.vyNut = { id, ten: `Ổ ${m.sp.ten}`, loai: 'Vùng yêu thú', vy: 'NVY', x: +(g.x + Math.cos(a) * r).toFixed(1), y: +(g.y + Math.sin(a) * r).toFixed(1), r: 1.2, tang: '—', chu_nut: [], thu_linh: null, moi_truong: g.moi_truong || [], the_luc: [], tuong_tac: `Một đàn ${m.sp.ten} quấy nhiễu quanh ${g.ten}.`, tier: 'VY', bac: dai(m.lv), nac_khuyen_nghi: m.lv, loai_thu: [{ ten: m.sp.ten, bac: m.sp.bac, nac: m.lv }], quoc_gia: g.quoc_gia, nv: m.id, dai: g.dai, lop: g.lop };
    m.vyKm = Math.round(40 + rnd() * 40); m.vy = id; dungNut(m);
  };
  // tải ván: dựng lại nút vùng nhiệm vụ đang nhận
  const bocLuu = () => { if (!window.LUU || !LUU.load || LUU.load._nv) return; const l0 = LUU.load; LUU.load = function () { const r = l0.apply(this, arguments); try { if (r) Object.values(st().m).forEach(m => { if (m.vy && (m.tt === 'nhan' || m.tt === 'xong')) { m.vy = m.vyNut.id; delete NODE[m.vy]; dungNut(m); } }); if (r && typeof render === 'function') render(); } catch (e) { console.error(e); } return r; }; LUU.load._nv = true; };
  if (window.LUU) bocLuu(); else window.addEventListener('load', bocLuu);   // luu.js nạp sau file này

  // ---- nhận / làm / trả ----
  NVB.dang = () => Object.values(st().m).filter(m => m.tt === 'nhan' || m.tt === 'xong');
  NVB.nhan = id => {
    const m = st().m[id]; if (!m || m.tt !== 'treo') return false;
    if (m.loai === 'bat') { const p = NPCS[m.muc]; if (!p || p.chet) { m.tt = 'het'; return false; } m.noi = (NODE[p.node] || {}).ten || p.node; p.th = (p.th || 0) + CF.batTh; (typeof banCua === 'function' ? banCua(p) : []).forEach(o => { if (o && !o.chet) o.th = (o.th || 0) + CF.banTh; }); m.han = S.ngay + CF.hanBat; }
    else if (m.loai === 'yeu_thu') { m.han = S.ngay + CF.hanNhan[m.kho]; taoVung(m); }
    else m.han = S.ngay + CF.hanNL;
    m.tt = 'nhan';
    log(`Nhận việc «${m.ten}» (hạn hết tháng thứ ${Math.ceil(m.han / 30)}).${m.loai === 'bat' ? ` Lúc nhận việc, ${NPCS[m.muc].ten} đang ở ${m.noi}.` : m.loai === 'yeu_thu' ? ` Ổ thú hiện ra cạnh ${(NODE[m.node] || {}).ten}.` : ''}`, 'a');
    if (typeof ddTroiGio === 'function') ddTroiGio(0.25); return true;
  };
  NVB.huy = id => { const m = st().m[id]; if (!m || m.tt !== 'nhan') return; m.tt = 'het'; goNut(m); const q = m.k && (S.qh[m.k] = S.qh[m.k] || { hc: 0, th: 0 }); if (q) q.hc -= 1; log(`Bỏ việc «${m.ten}»: ${tenK(m.k)} hơi phật ý.`, 'b'); };
  NVB.duGom = m => m.loai === 'nguyen_lieu' && (S.tui[m.nl] || 0) >= m.so;
  NVB.tra = id => {
    const m = st().m[id]; if (!m) return false;
    if (m.loai === 'nguyen_lieu') { if (m.tt !== 'nhan' || !NVB.duGom(m)) { log(`Chưa đủ ${m.nl} (${slTui(m.nl)}/${slMon(m.nl, m.so)}).`, 'b'); return false; } themVat(m.nl, -m.so); }
    else if (m.tt !== 'xong') return false;
    const v = m.loai === 'bat' && m.giet ? m.bac * CF.gietHs : m.bac, q = m.k && (S.qh[m.k] = S.qh[m.k] || { hc: 0, th: 0 });
    if (q) q.hc += m.loai === 'bat' && !m.giet ? CF.hcGiao : CF.hcThuong;
    if (m.loai === 'bat' && !m.giet) { const p = NPCS[m.muc], G = st().giu; if (p) { p.giam = S.ngay + CF.giamGiao; p.bt = Math.max(p.bt || 0, 7); delete p.toiNV; } if (G && G.mid === m.id) st().giu = null; }
    if (m.loai === 'bat') { delete NPCS[m.muc].toiNV; }
    m.tt = 'tra'; goNut(m);
    log(`Trả việc «${m.ten}»: ${tra(m.k, v)}${q ? ', hảo cảm với ' + tenK(m.k) + ' tăng' : ''}.`, 'g');
    if (typeof themViec === 'function') themViec({ ma: 'nv_bang', mo_ta: `xong việc «${m.ten}»`, cuc: m.loai === 'bat' ? 'nhan_hau' : null, k: m.k, ten_ev: '' });
    if (typeof ddTroiGio === 'function') ddTroiGio(0.25); return true;
  };
  // truy diệt đàn ở nút nhiệm vụ
  NVB.danh = () => {
    const m = Object.values(st().m).find(x => x.vy === S.node && x.tt === 'nhan' && x.loai === 'yeu_thu'); if (!m) return;
    if (typeof ddHP === 'function' && !ddHP()) { log('Khí huyết dưới 50%: không nên liều.', 'b'); return; }
    const r = battle(m.kho === 'rat_kho' ? 'kho' : 'vua', m.sp.ten, m.lv, { loai: 'yeu_thu' });
    if (r && r.win) { m.con--; if (typeof ddLoot === 'function') ddLoot('yeu_thu', `Hạ một con ${m.sp.ten}`); if (m.con <= 0) { m.tt = 'xong'; log(`Đã dọn sạch đàn ${m.sp.ten}. Về bảng ở ${(NODE[m.node] || {}).ten} trả việc.`, 'a'); } else log(`Còn ${m.con} con.`, 'm'); }
    if (typeof ddTroiGio === 'function') ddTroiGio(1); if (typeof render === 'function') render();
  };
  // bắt / giết mục tiêu: thêm lựa chọn bắt trói khi thắng (bọc KT)
  const sanMuc = p => p && Object.values(st().m).find(m => m.loai === 'bat' && m.tt === 'nhan' && m.muc === p.id);
  if (window.KT && KT.thang && KT.giai) {
    const t0 = KT.thang; KT.thang = function (p) { const r = t0.apply(this, arguments); const m = sanMuc(p); if (m && S.ay && S.ay.loai === 'ket_tran') S.ay.opts.unshift({ id: 'kt_bat', nhan: 'Trói lại giải về nha môn', sub: `việc «${m.ten}»: giao ở bảng trong tháng này` }); return r; };
    const g0 = KT.giai; KT.giai = function (id) {
      const a = S.ay, p = a && NPCS[a.npc], m = sanMuc(p);
      if (id === 'kt_bat' && m) { S.ay = null; st().giu = { pid: p.id, mid: m.id, han: S.ngay + CF.giu }; p.giam = S.ngay + 99; p.bt = Math.max(p.bt || 0, 7); m.tt = 'xong'; const t = `Bạn trói ${p.ten} lại. Phải giao ở bảng ${(NODE[m.node] || {}).ten} trong tháng này.`; log(t, 'a'); S.npc = null; if (typeof render === 'function') render(); return; }
      const r = g0.apply(this, arguments); if (m && p.chet) { m.tt = 'xong'; m.giet = true; log(`Việc «${m.ten}»: mục tiêu đã chết — về bảng nhận nửa thưởng.`, 'm'); } return r;
    };
  }

  // ---- treo thưởng người chơi + thợ săn ----
  const dsTT = () => Object.keys(S.qh || {}).filter(k => (laQuanPhu(k) || (S.cc_truy || {})[k]) && (S.qh[k].th || 0) >= CF.ttTh);   // cc_truy: đã đánh cổng của họ (the_gioi/94)
  NVB.ngay = () => {
    const N = st();
    // hạn việc, mục tiêu chết / bị bắt, giữ người quá hạn
    Object.values(N.m).forEach(m => {
      if (m.tt === 'nhan' && m.han < S.ngay) { m.tt = 'het'; goNut(m); if (!ngam()) log(`Việc «${m.ten}» quá hạn.`, 'b'); }
      if (m.loai === 'bat' && (m.tt === 'treo' || m.tt === 'nhan')) { const p = NPCS[m.muc]; if (!p || p.chet || ((p.giam || 0) > S.ngay && !p.bcoc && !(N.giu && N.giu.pid === p.id))) { m.tt = 'het'; if (p) delete p.toiNV; } }
    });
    if (N.giu && S.ngay > N.giu.han) { const p = NPCS[N.giu.pid], m = N.m[N.giu.mid]; if (p) p.giam = 0; if (m) m.tt = 'nhan'; N.giu = null; if (!ngam() && p) log(`${p.ten} thừa lúc sơ hở trốn mất (vẫn trọng thương).`, 'b'); }
    if (ngam()) return;
    const tt = dsTT(); Object.keys(N.tt).forEach(k => { if (!tt.includes(k)) delete N.tt[k]; }); tt.forEach(k => { if (!N.tt[k]) { N.tt[k] = { ngay: S.ngay }; log(`${tenK(k)} treo thưởng truy bắt bạn.`, 'b'); if (window.TL) TL.tao({ t: `${tenK(k)} treo thưởng bắt ${S.ten || 'một kẻ'}.`, node: S.node, nong: 0.2, loai: 'treo_thuong', ncBiet: true }); } });
    if (N.san) { const h = NPCS[N.san.pid]; if (!h || h.chet || (h.giam || 0) > S.ngay || !N.tt[N.san.k]) N.san = null; }
    if (!N.san && tt.length && S.ngay >= (N.sanCd || 0) && rnd() < CF.pSan) {
      const q = (NODE[S.node] || {}).quoc_gia, nac = window.CY ? CY.loNac() : S.nac, hcE = p => typeof hcEff === 'function' ? hcEff(p) : 0;
      const ung = NPCS.filter(p => !p.vo && !p.chet && !((p.giam || 0) > S.ngay) && !(p.bt > 0) && (NODE[p.node] || {}).quoc_gia === q && (p.nac || 1) >= nac && hcE(p) < CF.sanBan && tr(p, 'tham', 'chinh_truc', 'hieu_thang') >= CF.sanW);
      if (ung.length) { const h = ung.sort((a, b) => (b.nac || 0) - (a.nac || 0))[Math.floor(rnd() * Math.min(3, ung.length))]; N.san = { pid: h.id, k: tt[0], den: S.ngay + 30 }; }
    }
    if (N.san && S.ngay >= N.san.den && !S.dang && !S.ay && !S.chet && !(window.DIO && DIO.khoaNguoi ? DIO.khoaNguoi('san') : (S.giam_den || 0) > S.ngay)) NVB.thoSanToi();
  };
  NVB.thoSanToi = () => {
    const N = st(), h = NPCS[N.san.pid], k = N.san.k; h.node = S.node; const tham = tr(h, 'tham') >= 0.45, c = Math.max(5, Math.round(NVB.bac(Math.max(1, S.nac), 'kho') * CF.hoiLo));
    const txt = `${h.ten} (${h.cv}) chặn bạn lại, giơ tờ cáo thị của ${tenK(k)}: "Có lệnh truy bắt ngươi. Theo ta về nha môn!"`;
    const opts = [{ id: 'ths_danh', nhan: 'Ra tay', sub: 'thua thì bị giải đi' }, { id: 'ths_chiu', nhan: 'Chịu trói', sub: 'giam 1 tháng, nợ cũ coi như trả' }].concat(tham ? [{ id: 'ths_lo', nhan: `Đút lót ${c} bạc`, sub: 'hắn tham, có thể làm ngơ' }] : [], [{ id: 'ths_chay', nhan: 'Bỏ chạy', sub: `${Math.round(CF.chayP * 100)}% thoát` }]);
    S.ay = { npc: h.id, loai: 'tho_san', k, c, txt, opts }; S.npc = h.id; S.npcMsg = `<b class="warn">${esc(txt)}</b>`; if (window.UI && UI.st) UI.st.npcAn = false; log(`${h.ten} tìm tới để bắt bạn lĩnh thưởng.`, 'b');
  };
  NVB.giaiSan = id => {
    const a = S.ay, N = st(), h = NPCS[a.npc], k = a.k; S.ay = null;
    const bat = () => { if (window.VD && VD.bat) VD.bat(h, k); h.bac = (h.bac || 0) + NVB.bac(Math.max(1, S.nac), 'kho'); N.san = null; N.sanCd = S.ngay + CF.sanCd; };
    if (id === 'ths_chiu') return bat();
    if (id === 'ths_lo' && S.bac >= a.c) { S.bac -= a.c; h.bac = (h.bac || 0) + a.c; N.san = null; N.sanCd = S.ngay + CF.sanCd; log(`${h.ten} nhận ${a.c} bạc, giả như chưa từng gặp bạn.`, 'm'); S.npc = null; return; }
    if (id === 'ths_chay' && rnd() < CF.chayP) { N.san.den = S.ngay + 30; log(`Bạn cắt đuôi được ${h.ten}. Hắn sẽ còn tìm tới.`, 'm'); S.npc = null; return; }
    N.dangSan = true; const r = battle('vua', h.ten, Math.max(1, h.nac || 1), { theLuc: h.k, npc: h.id }); N.dangSan = false;
    if (r && r.win) { N.san = null; N.sanCd = S.ngay + CF.sanCd; }
  };
  // thợ săn thắng: giải về nha môn (bọc VD: thua thợ săn = bị bắt theo lệnh của thế lực treo thưởng)
  if (window.VD && VD.batDuoc) { const b0 = VD.batDuoc; VD.batDuoc = p => { const N = st(); return (N.dangSan && N.san && N.san.pid === p.id) || b0(p); }; }
  if (window.VD && VD.bat) { const b0 = VD.bat; VD.bat = (p, k) => { const N = st(); if (!k && N.dangSan && N.san && N.san.pid === p.id) { const kk = N.san.k; p.bac = (p.bac || 0) + NVB.bac(Math.max(1, S.nac), 'kho'); N.san = null; N.sanCd = S.ngay + CF.sanCd; return b0(p, kk); } return b0(p, k); }; }
  if (window.AY && AY.giai) { const g0 = AY.giai; AY.giai = function (id) { const a = S.ay; if (a && a.loai === 'tho_san') { NVB.giaiSan(/^ths_/.test(id) ? id : 'ths_danh'); if (typeof render === 'function') render(); return; } return g0.apply(this, arguments); }; }
  if (typeof ngayQua === 'function') { const n0 = window.ngayQua; window.ngayQua = function () { const r = n0.apply(this, arguments); try { NVB.ngay(); } catch (e) { console.error(e); } return r; }; }

  // ---- hành động + giao diện ----
  if (typeof DD_ACT !== 'undefined') {
    DD_ACT.push({ k: 'nv_bang', ok: d => RE_BANG.test(d.id) || ddRe(d, RE_BANG), label: d => `Bảng nhiệm vụ${ddRe(d, RE_QUAN) ? ' / treo thưởng' : ''}`, tip: 'Thanh trừng yêu thú, gom nguyên liệu, truy bắt kẻ có tội', gio: 0,
      run: d => { if (window.UI && UI.st) { UI.st.nvb = { dd: d.id }; UI.mo ? UI.mo('nvb') : UI.ngan.mo('nvb'); } } });
    DD_ACT.push({ k: 'nv_danh', ok: d => d.id === 'o_thu_nv', label: () => { const m = Object.values(st().m).find(x => x.vy === S.node && x.tt === 'nhan'); return m ? `Truy diệt đàn ${m.sp.ten} (còn ${m.con})` : 'Ổ thú đã sạch'; }, tip: 'Mỗi lần đánh một con, 1 giờ', gio: 0, run: () => NVB.danh() });
  }
  const hop = x => `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)">${x}</div>`;
  const KHO = { de: 'dễ', vua: 'vừa', kho: 'khó', rat_kho: 'rất khó' };
  const moTa = m => {
    const tien = m.loai === 'bat' ? `~${m.bac} (bắt) / ~${Math.round(m.bac * CF.gietHs)} (giết)` : `~${m.bac}`;
    let t = `<b>${esc(m.ten)}</b> <span class="m">${KHO[m.kho] || ''} · ${esc(tenK(m.k))} · thưởng ${tien} bạc (tông môn trả cống hiến)${m.tt === 'treo' && m.han !== Infinity ? ' · gỡ tháng thứ ' + Math.ceil(m.han / 30) : m.tt !== 'treo' ? ' · hạn tháng thứ ' + Math.ceil(m.han / 30) : ''}</span>`;
    if (m.loai === 'yeu_thu') t += `<div class="m">${m.tt === 'treo' ? `Đàn ${m.sp.ten} (tương đương nấc ${m.lv}).` : m.tt === 'xong' ? 'Đã dọn sạch — trả việc.' : `Ổ thú cạnh ${esc((NODE[m.node] || {}).ten || '')}: còn ${m.con} con.`}</div>`;
    if (m.loai === 'nguyen_lieu') t += `<div class="m">Trong túi: ${slTui(m.nl)}/${slMon(m.nl, m.so)}.</div>`;
    if (m.loai === 'bat') { const p = NPCS[m.muc]; t += `<div class="m">${m.tt === 'treo' ? `Tương đương nấc ${p ? p.nac : '?'}. Nhận việc thì hắn sẽ thù bạn.` : m.tt === 'xong' ? (m.giet ? 'Mục tiêu đã chết.' : `Đang trói ${esc(p.ten)} — giao trước tháng thứ ${Math.ceil(((st().giu || {}).han || 0) / 30)}.`) : `Lúc nhận việc hắn ở ${esc(m.noi || '?')}.`}</div>`; }
    return t;
  };
  NVB.dangKy = U => {
    (U.them = U.them || {}).nvb = {
      tit: 'Bảng nhiệm vụ',
      ve() {
        let d; try { d = ddKhu().dia_diem.find(x => x.id === (U.st.nvb || {}).dd); } catch (e) { }
        let h = ''; const dang = NVB.dang();
        if (dang.length) { h += '<h3>Việc đang nhận</h3>'; dang.forEach(m => { const o = m.node === S.node && d && m.dd === d.id; h += hop(moTa(m) + `<div style="margin-top:4px">${o && (m.tt === 'xong' || NVB.duGom(m)) ? `<button class="u-btn" data-nv-tra="${m.id}">Trả việc</button>` : o ? '' : '<span class="m">trả ở bảng đã nhận · </span>'}${m.tt === 'nhan' ? `<button class="u-btn" data-nv-huy="${m.id}">Bỏ</button>` : ''}</div>`); }); }
        const tt = Object.keys(st().tt); if (tt.length) h += `<p class="warn">Bạn đang bị treo thưởng: ${tt.map(k => esc(tenK(k))).join(', ')}.</p>`;
        if (!d) return h || '<p class="m">Không có bảng ở đây.</p>';
        const L = NVB.bang(d).filter(m => m.tt === 'treo');
        h += '<h3>Đang treo</h3>' + (L.length ? L.map(m => hop(moTa(m) + `<div style="margin-top:4px"><button class="u-btn" data-nv-nhan="${m.id}">Nhận</button></div>`)).join('') : '<p class="m">Bảng trống.</p>');
        return h;
      },
      gan(nt) {
        const ve = () => { render(); U.ngan.ve(); };
        nt.querySelectorAll('[data-nv-nhan]').forEach(b => b.onclick = () => { NVB.nhan(b.dataset.nvNhan); ve(); });
        nt.querySelectorAll('[data-nv-tra]').forEach(b => b.onclick = () => { NVB.tra(b.dataset.nvTra); ve(); });
        nt.querySelectorAll('[data-nv-huy]').forEach(b => b.onclick = () => { NVB.huy(b.dataset.nvHuy); ve(); });
      }
    };
  };
})();
