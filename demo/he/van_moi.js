/* VAN — vào ván mới theo hạt (the_gioi/183 §3.2, đợt X1). Nạp cuối trang; start.js gọi VAN.vao khi bấm «Bắt đầu».
   - Hạt ván (S.hat) quyết định: làng đầu, NPC, khu do sự kiện sinh, lịch bí cảnh, dãy số rnd(). Hạt 1 = đúng thế giới dựng sẵn lúc nạp trang (thế giới của mọi ván trước 2026-12-23, bộ ca kiểm dùng hạt này).
   - Lấy hạt theo thứ tự: VAN.ep.hat (bộ kiểm, bot đặt trước khi bấm) → URL ?hatvan=SỐ → tham số hat của VAN.vao → đồng hồ lúc bấm. (?hat=TÊN là chuyện khác: bản lưu dựng sẵn, nap_hat.js.)
   - Xuất thân: VAN.ep.xt → URL ?xt=MÃ → tham số xt (thẻ đang chọn) → thợ rèn. Mã sai hoặc chưa chơi được thì bỏ qua.
   - Mọi trạng thái S về như lúc vừa nạp trang rồi mới dựng ván, nên vào ván lần hai trong cùng một trang không dính ván trước.
   - Hệ nào sinh thêm lúc nạp trang, dựa vào NPCS hoặc hạt, thì đăng ký vào SAU_TAO; bộ nhớ tạm ngoài S thì đăng ký vào QUEN (cả hai ở he/rng.js). */
(function () {
  'use strict';
  const VAN = window.VAN = { ep: null };
  const S0 = JSON.stringify(S), so = v => { const n = Math.floor(+v); return v != null && v !== '' && n >= 1 && n <= 4294967295 ? n : null; };
  const url = k => { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } };
  // trộn để hai hạt liền nhau ra hai dãy số khác hẳn (dãy nhân cộng của taoNpc cho số đầu gần như bằng nhau nếu hạt sát nhau); giữ 1 → 1
  VAN.tron = n => { if (n === 1) return 1; let h = (n ^ 0x9e3779b9) >>> 0; h = Math.imul(h ^ h >>> 16, 0x85ebca6b); h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); return ((h ^ h >>> 16) >>> 0) || 2; };
  VAN.hatMoi = () => 2 + Math.floor(RNG.bam('van|' + Date.now() + '|' + (window.performance ? performance.now() : 0)) * 999999997);
  VAN.dsLang = xt => { const noi = XT.DS[xt].noi || XT.MAC_DINH.noi; return DATA.ban_do.nut.filter(n => n.tier === noi.loai && DATA.dia_diem[n.id] && ADJ[n.id] && Object.keys(ADJ[n.id]).length && (noi.can || []).every(l => DATA.dia_diem[n.id].dia_diem.some(d => d.id === l))); };
  // Con nhà tội đày (183 §3.4): một phần dân làng đầu cũng mang tội tịch, chỉ đổi người thân phận thường dân (quan, thầy thuốc… giữ nguyên)
  VAN.ganToi = (nut, ti) => {
    const dan = NPCS.filter(p => !p.vo && !p.chet && p.node === nut), tp = p => p.tp || TCG.thanPhan(p), an = p => p.truyNa != null || p.giam > S.ngay;
    const ds = dan.filter(p => ['binh_dan', 'thu_cong', 'tho_san'].includes(tp(p))).sort((a, b) => an(b) - an(a) || RNG.bam('toi|' + S.hat + '|' + a.id) - RNG.bam('toi|' + S.hat + '|' + b.id));
    ds.slice(0, Math.max(1, Math.round(dan.length * ti))).forEach(p => { p.tp = 'toi_dan'; });
  };
  // trấn gần làng đầu nhất (theo số chặng) có cổng: đặt cửa gắt lúc tạo ván; người đứng đầu vẫn đổi mỗi quý (chinh_sach.js)
  VAN.tranKe = nut => { if (!window.CSN) return null; const da = new Set([nut]); let lop = [nut];
    while (lop.length) { const tr = lop.filter(n => (NODE[n] || {}).tier === 'T3' && CSN.co(n) && CSN.coCong(n)).sort(); if (tr.length) return tr[0];
      lop = lop.flatMap(n => Object.keys(ADJ[n] || {})).filter(n => !da.has(n) && (da.add(n), true)); }
    return null; };
  VAN.cuaTranKe = (nut, v) => { const tr = VAN.tranKe(nut); if (tr) CSN.tao(tr).v.cua = v; };
  // o: { hat, xt, hero, du }. VAN.ep: { hat, xt, lang, du, mn }; lang = thứ tự trong danh sách làng, chỉ bộ kiểm dùng
  VAN.vao = o => {
    const ep = VAN.ep || {}, hat = so(ep.hat) || so(url('hatvan')) || so(o.hat) || VAN.hatMoi(), sd = VAN.tron(hat), xt = [ep.xt, url('xt'), o.xt, 'tho_ren'].find(XT.choiDuoc), X = XT.DS[xt], cua = k => JSON.parse(JSON.stringify(XT.cua(k, X.vai)));
    LUU.veGoc(); Object.keys(S).forEach(k => delete S[k]); Object.assign(S, JSON.parse(S0));
    R.v = sd; taoNpc(sd); S.khu_an = {}; taoKhuAn(sd);
    const ds = VAN.dsLang(xt), n0 = ds[ep.lang != null ? ep.lang % ds.length : Math.floor(RNG.bam('lang|' + sd) * ds.length)];
    let n = n0;
    Object.assign(S, { hat, xt, node: n.id, dd: 'hub', ngay: 1, nac: window.DD && DD.on ? DD.CF.nacMin : 3, bac: cua('bac'), tui: cua('tui'), khi_van: Array.isArray(cua('khi_van')) ? XT.MAC_DINH.khi_van : cua('khi_van'), tb: { thu_cuoi: null, nhan: null, vu_khi: null }, tuiMau: {}, ct: {}, log: [], tin: [], viec: [], dang: null, npc: null, npcMsg: '', fog: true, seen: {}, mapAll: false, zoomR: 20, vai: X.vai, nha: n.id, doi: 0, vlog: [], cho: {}, huong: 'tu_luyen', hero: Object.assign(JSON.parse(JSON.stringify(o.hero)), { cv: X.vai }),
      tc: null, kn: {}, kn_van: [], kn_tu: null, kn_thay: {}, kn_uu: [], chuan_bi: null, dp: null, tac_nghen: null, tinh_cach: null, tag_w: null, quen: {}, ngo: null, dp_ngay: null, ay: null, ay_last: null, hang: {}, tt_tin: [], tt_ngay: null, chu_y: 0, them: 0 });
    if (window.BC) BC.dam(); SAU_TAO.forEach(f => f());
    // mối nguy đầu ván (moi_nguy.js): bộ kiểm đặt VAN.ep mà không ghi mn thì không gieo, để số của các ca cũ không đổi; bot và ván thật thì có
    const nguy = window.MNG && (!VAN.ep || ep.mn || (window.BOT && ep.mn !== false));
    if (nguy && ep.lang == null && !MNG.hopLang(n.id)) {   // làng này khó có mối nguy tháng 6: chọn lại trong các làng hợp (người dùng chốt 2026-12-24)
      const L = ds.filter(x => MNG.hopLang(x.id)); if (L.length) { n = L[Math.floor(RNG.bam('lang2|' + sd) * L.length)]; S.node = S.nha = n.id; }
    }
    if (window.NV) NV.dam();
    if (X.cong_thuc) { S.ct = S.ct || {}; X.cong_thuc.forEach(id => { S.ct[id] = true; }); }   // công thức gia truyền: lò của cha phải rèn được món thật
    if (X.nghe_phu && window.NGHE) for (const k in X.nghe_phu) NGHE.them(S, k, NGHE.CF.nguong[X.nghe_phu[k]]);
    if (Array.isArray(X.ngo_th)) Object.assign(S, { ngo: XT.ngoTH(), ngoV: 2, ngoTH: true });
    if (window.TP && TP.batToi) { if (X.dan_toi) VAN.ganToi(n.id, X.dan_toi); if (X.cua_tran_ke) VAN.cuaTranKe(n.id, X.cua_tran_ke); }
    S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
    VAN.moDau = null;
    if (!nguy) log(LOI.t(X.mo_dau_khoa, { noi: n.ten }), 'a');
    if (window.DD && DD.thonDau) DD.thonDau(n.id);
    if (window.SH) SH.bomNha();
    if (nguy) { MNG.gieo(n.id); VAN.moDau = MNG.moDau(X); VAN.moDau.slice().reverse().forEach(c => log(c, 'a')); }   // nhật ký xếp mới trước: ghi ngược để đọc xuôi
    // mở dần giao diện (183 §3.6): bộ kiểm (VAN.ep không ghi du) và bot coi như đã chơi rồi, không đặt S.hd
    const du = VAN.ep ? ep.du : window.BOT ? undefined : !!o.du;
    if (du !== undefined && window.MODAN) MODAN.dat(du);
    return n.id;
  };
})();
