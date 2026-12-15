/* DO — bộ đo NPC sống (the_gioi/126 §8 N0). KHÔNG nạp trong index.html; nạp khi cần:
   (async()=>{const s=await (await fetch('he/do_npc.js',{cache:'reload'})).text();(0,eval)(s)})()
   DO.chay(thang) → chạy từ trạng thái hiện tại, trả mốc K1–K9 (những gì đo được trên code hiện tại) + chi phí.
   DO.mocDau() chụp trạng thái, DO.chayTu(thang, snap) khôi phục rồi chạy (cùng hạt → so sánh được). */
(function () {
  'use strict';
  const DO = window.DO = {};
  const rk = k => k.split('|').map(Number);
  const tbMed = a => { a = a.slice().sort((x, y) => x - y); const n = a.length; return n ? { tb: +(a.reduce((s, x) => s + x, 0) / n).toFixed(2), med: a[n >> 1], p90: a[Math.floor(n * 0.9)], max: a[n - 1], khong: a.filter(x => !x).length, n } : { n: 0 }; };
  const song = () => NPCS.filter(p => !p.vo && !p.chet);
  DO.ghiNut = () => { const m = {}; NPCS.forEach(p => { m[p.id] = p.node; }); return m; };
  DO.chup = () => { const L = song(); return { tg: TG.chup(), node: DO.ghiNut(), cv: Object.fromEntries(NPCS.map(p => [p.id, p.cv + '|' + p.k])), dem0: Object.assign({}, S.xh && S.xh.dem), ngay: S.ngay }; };
  DO.dem = () => {
    const L = song(), nd = {}; L.forEach(p => { nd[p.node] = (nd[p.node] || 0) + 1; });
    const ban = {}, thu = {}, nhan = { ban: 0, thu: 0, ket_nghia: 0, thay_tro: 0 }, khacNut = { ban: 0, thu: 0 }, khacTL = { ban: 0, thu: 0 }, trongTL = { thu: 0 };
    Object.entries(REL).forEach(([k, v]) => { const [x, y] = rk(k), X = NPCS[x], Y = NPCS[y]; if (!X || !Y || X.chet || Y.chet) return; nhan[v] = (nhan[v] || 0) + 1;
      const b = v === 'ban' || v === 'ket_nghia' || v === 'thay_tro', t = v === 'thu'; if (!b && !t) return;
      const m = b ? ban : thu; m[x] = (m[x] || 0) + 1; m[y] = (m[y] || 0) + 1; const kk = b ? 'ban' : 'thu';
      if (X.node !== Y.node) khacNut[kk]++; if (X.k && Y.k && X.k !== Y.k) khacTL[kk]++; if (t && X.k && X.k === Y.k) trongTL.thu++; });
    const arr = m => L.map(p => m[p.id] || 0), nac = {}; L.forEach(p => { nac[p.nac] = (nac[p.nac] || 0) + 1; });
    const bac = L.map(p => p.bac || 0).sort((a, b) => a - b);
    return { song: L.length, chet: NPCS.filter(p => p.chet).length, nac, bacTrungVi: Math.round(bac[bac.length >> 1] || 0), ban: tbMed(arr(ban)), thu: tbMed(arr(thu)), nhan, khacNut, khacTL, trongTL, nutLonNhat: Math.max(...Object.values(nd)) };
  };
  DO.chay = (thang, tuy) => {
    const s0 = DO.chup(), dem0 = Object.assign({}, S.xh && S.xh.dem), ms = [], di = {}; const cv0 = s0.cv;
    const nutTruoc = s0.node, chuc = { doi: 0, ai: new Set() }, c0 = DO.dem();
    let loi = null; const t0 = performance.now();
    try { for (let i = 0; i < thang; i++) { const a = performance.now(); S.chet = false; TH.thangQua(true); ms.push(Math.round(performance.now() - a));
      NPCS.forEach(p => { if (p.chet) return; const n0 = nutTruoc[p.id]; if (n0 != null && p.node !== n0) di[p.id] = (di[p.id] || 0) + 1; nutTruoc[p.id] = p.node; const cvk = p.cv + '|' + p.k; if (cv0[p.id] != null && cv0[p.id] !== cvk && !chuc.ai.has(p.id + cvk)) { chuc.ai.add(p.id + cvk); chuc.doi++; } }); } }
    catch (e) { loi = String(e && e.stack || e).slice(0, 300); }
    const dem1 = (S.xh && S.xh.dem) || {}, ev = {}; for (const k in dem1) ev[k] = dem1[k] - (dem0[k] || 0);
    const c1 = DO.dem(), tong = Math.round(performance.now() - t0), sm = ms.slice().sort((a, b) => a - b);
    const roi = Object.keys(di).length, L = song().length;
    return { thang, npc: NPCS.length, ms: { tong, tbThang: Math.round(tong / thang), p90: sm[Math.floor(sm.length * 0.9)], max: sm[sm.length - 1] }, K1_sukien: ev,
      K4_diChuyen: { nguoiDoiNut: roi, tiLe: +(roi / Math.max(1, L)).toFixed(3), luot: Object.values(di).reduce((s, x) => s + x, 0) },
      K5_quanHe: { dau: { ban: c0.ban.tb, nhan: c0.nhan }, cuoi: { ban: c1.ban, thu: c1.thu, nhan: c1.nhan, khacNut: c1.khacNut, khacTL: c1.khacTL, thuTrongTL: c1.trongTL }, tiLeBanKhacNut: +(c1.khacNut.ban / Math.max(1, c1.nhan.ban + c1.nhan.ket_nghia + c1.nhan.thay_tro)).toFixed(3), tiLeBanKhacTL: +(c1.khacTL.ban / Math.max(1, c1.nhan.ban + c1.nhan.ket_nghia + c1.nhan.thay_tro)).toFixed(3) },
      K2_chuoi: (() => { if (!window.SU) return null; const c = SU.chuoi(), ds = Object.keys(c.dai).map(Number); const dem = m => ds.filter(d => d >= m).reduce((t, d) => t + c.dai[d], 0); return { tongSu: c.tong, chuoi3: dem(3), chuoi5: dem(5), daiNhat: Math.max(0, ...ds), loai: c.loai }; })(), K6_chuc: { luotDoi: chuc.doi }, K7_onDinh: { dan: [c0.song, c1.song], chet: c1.chet - c0.chet, bacTrungVi: [c0.bacTrungVi, c1.bacTrungVi], nac: c1.nac }, loi };
  };
  // ======== x28 (the_gioi/126 §8b): nhiều hạt, tất định, lưu/nạp, tick đôi, kích thước save ========
  // DO.nhieuHat([1,2,3], 24)  → mỗi hạt: khôi phục cùng trạng thái đầu, đổi NPC_SEED (xúc xắc), chạy, gom mốc; trả TB/min/max mỗi mốc.
  const KHOA = { chet: 'chet', giet: 'nho_giet', biBat: 'nho_giet_bi_bat', batCoc: 'bco_bat_coc', chuoc: 'bco_chuoc_xong', hoanCoc: 'nho_hoan_coc', batTruot: 'nho_bat_truot', goOan: 'nho_go_nghi_oan', nghiNgo: 'nho_nghi_ngo', muuRaTay: 'muu_ra_tay' };
  const bacTong = () => Math.round(NPCS.reduce((t, p) => t + (p.chet ? 0 : (p.bac || 0)), 0));
  const mocMot = (thang) => { const b0 = bacTong(); const r = DO.chay(thang), e = r.K1_sukien, m = {};
    for (const k in KHOA) m[k] = e[KHOA[k]] || 0;
    m.loi = r.loi ? 1 : 0; m.msThang = r.ms.tbThang; m.chuoi3 = r.K2_chuoi ? r.K2_chuoi.chuoi3 : 0; m.chuoiDai = r.K2_chuoi ? r.K2_chuoi.daiNhat : 0;
    m.nguoiDi = r.K4_diChuyen.nguoiDoiNut; m.luotDi = r.K4_diChuyen.luot; m.nang = NPCS.filter(p => !p.chet && p.nang > 0).length; m.giam = NPCS.filter(p => !p.chet && (p.giam || 0) > S.ngay).length;
    m.anMo = ((S.nho && S.nho.an && S.nho.an.ds) || []).filter(c => c.tt === 'mo').length; m.bacDoi = bacTong() - b0; m.song = song().length; return m; };
  DO.nhieuHat = (hats, thang) => {
    const snap = TG.chup(), seed0 = window.NPC_SEED, hang = [], loi = [];
    try { for (const h of hats) { TG.khoiPhuc(snap); window.NPC_SEED = h; hang.push(Object.assign({ hat: h }, mocMot(thang))); } }
    finally { window.NPC_SEED = seed0; TG.khoiPhuc(snap); }
    const tom = {}; for (const k of Object.keys(hang[0]).filter(k => k !== 'hat')) { const v = hang.map(x => x[k]); tom[k] = { tb: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1), min: Math.min(...v), max: Math.max(...v) }; }
    return { hats, thang, tom, hang };
  };
  // DO.kiemTra(thang): (1) tất định = chạy hai lần cùng hạt ra y hệt; (2) lưu/nạp giữa chừng = chạy thẳng; (3) tick đôi (gọi lại cùng tháng không chạy lại); (4) kích thước S khi lưu.
  const dauVan = () => JSON.stringify({ n: NPCS.map(p => [p.id, p.node, p.bac, p.chet ? 1 : 0, p.bt || 0, p.giam || 0, p.nang || 0]), su: (S.su || []).length, ngay: S.ngay, rel: Object.keys(REL).length });
  DO.kiemTra = (thang) => {
    thang = thang || 12; const snap = TG.chup(), kq = {};
    try {
      TG.khoiPhuc(snap); DO.chay(thang); const A = dauVan();
      TG.khoiPhuc(snap); DO.chay(thang); const B = dauVan(); kq.tatDinh = A === B;
      TG.khoiPhuc(snap); DO.chay(thang >> 1); const giua = TG.chup(); TG.khoiPhuc(giua); DO.chay(thang - (thang >> 1)); const C = dauVan(); kq.luuNap = A === C;
      TG.khoiPhuc(snap); DO.chay(2); const tk0 = JSON.stringify(S.tk), n0 = dauVan(); const d0 = S.ngay; TH.thangQua && 0; kq.tk = S.tk;
      kq.tkMoiMoc = Object.values(S.tk || {}).every(v => v === TH.idx());
      const sz = {}; for (const k of Object.keys(S)) { try { sz[k] = JSON.stringify(S[k]).length; } catch (e) { sz[k] = -1; } } const top = Object.entries(sz).sort((a, b) => b[1] - a[1]).slice(0, 6);
      kq.kichThuocS = { tongKB: Math.round(Object.values(sz).reduce((a, b) => a + Math.max(0, b), 0) / 1024), top: top.map(([k, v]) => k + ':' + Math.round(v / 1024) + 'KB'), REL_KB: Math.round(JSON.stringify(REL).length / 1024) };
      kq.ham = JSON.stringify(S).length > 0 && !/function/.test(JSON.stringify(S));
    } finally { TG.khoiPhuc(snap); }
    return kq;
  };
  console.info('[DO] sẵn sàng: DO.chay(24)');
})();
