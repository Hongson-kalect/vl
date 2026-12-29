/* NVC — việc theo cảnh giới (yêu cầu 2026-12-20, the_gioi/150): thu nhập tu luyện đến từ đây, công việc vặt trả cố định. Tiền trả từ quỹ chợ (bạc tu sĩ đã tiêu) rồi tới ngân khố thế lực giữ nút. Tắt: ?gc=0. Số TẠM. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.GC || !window.CN) return;
  const NVC = window.NVC = { dem: {} };
  const CF = NVC.CF = {
    // tra: × thước giá T(đại cảnh giới); nop: số dược liệu người chơi phải nộp (NPC: phải còn bãi dược trong tầm và mất một lượt bãi); p: khả năng xong; thuong / chet: khả năng bị thương / chết
    viec: {
      hai_thuoc: { ten: 'hái thảo dược', dai: 1, nop: 12, tra: 0.5, p: 1, thuong: 0.01, chet: 0 },
      san_thu: { ten: 'đánh yêu thú', dai: 1, tra: 0.65, p: 0.95, thuong: 0.04, chet: 0.0006, dich: 'Yêu thú' },
      ho_ve: { ten: 'hộ vệ', dai: 1, tra: 0.6, p: 1, thuong: 0.025, chet: 0.0004, dich: 'Cướp đường' },
      loi_dai: { ten: 'lôi đài', dai: 1, tra: 2, phi: 0.2, p: 0.25, thuong: 0.04, chet: 0, dich: 'Đối thủ lôi đài' },
      ap_tieu: { ten: 'áp tiêu', dai: 2, tra: 0.9, p: 0.95, thuong: 0.05, chet: 0.0012, dich: 'Bọn cướp tiêu' },
      bat_nguoi: { ten: 'bắt người', dai: 2, tra: 1, p: 0.85, thuong: 0.06, chet: 0.0016, dich: 'Kẻ bị truy nã' },
      giai_cuu: { ten: 'giải cứu', dai: 2, tra: 1, p: 0.85, thuong: 0.06, chet: 0.0016, dich: 'Bọn bắt cóc' },
      san_trum: { ten: 'săn yêu thú trùm', dai: 2, tra: 2.4, p: 0.45, thuong: 0.18, chet: 0.006, dich: 'Yêu thú trùm' },
    },
    suat: { T1: 16, T2: 10, T3: 6, T4: 3, khac: 4 },   // số suất việc mỗi nút mỗi tháng
    btThuong: 3,                                        // vết thương khi làm việc = thương thường (CTH coi bt ≥ 6 là trọng thương)
    tuLui: 0.85, nguyMang: 20, nguyThuong: 2,           // tháng làm việc tu chậm; giá của mạng / một lần bị thương (× T)
    quyTran: 3e6,
  };
  const dai = p => GC.dai(p.nac);
  const rk = (k, id) => window.RNG && RNG.bam ? RNG.bam(['nvc', TH.idx(), k, id].join('|')) : Math.random();
  const Q = () => S.nvc || (S.nvc = { quy: 0, chim: (window.GV && GV.chim) || 0, m: -1, da: {} });
  const dauThang = () => {
    const q = Q(), c = (window.GV && GV.chim) || 0; if (q.m === TH.idx()) return q;
    if (c < q.chim) q.chim = c;   // bản lưu cũ không có S.gv_chim: lấy mốc mới, không để quỹ đứng im
    q.quy = Math.min(CF.quyTran, q.quy + Math.max(0, c - q.chim)); q.chim = c; q.m = TH.idx(); q.da = {}; return q;
  };
  const chiNut = n => window.SHU && SHU.chi(n);
  const coTien = (n, v) => window.QT ? QT.coViec(n, v) : Q().quy >= v || (window.STL && chiNut(n) && STL.so(chiNut(n)).bac >= v);
  const chi = (n, v) => { if (window.QT) return QT.traViec(n, v); const q = Q(), a = Math.min(q.quy, v); q.quy -= a; return a + (window.STL && chiNut(n) ? STL.lay(chiNut(n), v - a) : 0); };
  NVC.chi = chi; NVC.coTien = coTien;   // tinh_hinh.js: bảo kê trả cùng quỹ
  const conSuat = n => { const t = (NODE[n] || {}).tier; return (dauThang().da[n] || 0) < Math.ceil((CF.suat[t] || CF.suat.khac) * (window.QT ? QT.heSuat(n) : 1)); };
  NVC.tien = (nac, k, n) => Math.round(GC.T(GC.dai(nac)) * CF.viec[k].tra * (window.QT ? QT.heTra(n || S.node) : 1));

  CN.dangKyYT('viec_cong', { tinh: c => c.tien || 0, nhay: { tang: ['tham', 'co_hoi'], giam: ['phong_tung'] }, ghi: 'tiền công một việc (đã nhân khả năng xong)' });
  CN.dangKyYT('viec_nguy', { tinh: c => c.nguy || 0, nhay: { tang: ['nhat_gan', 'da_nghi'], giam: ['dung_cam', 'mo_cuong', 'hieu_thang'] }, ghi: 'nguy bị thương / mất mạng khi đi làm việc' });
  CN.dangKyHD('di_viec', { loi: ['viec_cong'], hai: ['viec_nguy'] });

  const baiDuoc = p => { const o = window.VIEC && VIEC.diemGan(p).find(o => o.n.g === 'duoc_lieu'); return o && o.d; };
  const lam = p => {
    if (p.bt > 0 || !conSuat(p.node)) return;
    const d = dai(p), T = GC.T(d);
    const ds = Object.entries(CF.viec).filter(([, v]) => v.dai <= d).map(([k, v]) => {
      const tien = Math.round(T * v.tra * (window.QT ? QT.heTra(p.node) : 1)), phi = Math.round(T * (v.phi || 0));
      if ((p.bac || 0) < phi + GC.giu(p) * (phi ? 1 : 0) || !coTien(p.node, tien) || (v.nop && !baiDuoc(p))) return { id: k, diem: null };
      return { id: k, diem: CN.xet(p, 'di_viec', { tien: tien * v.p - phi, nguy: T * (v.thuong * CF.nguyThuong + v.chet * CF.nguyMang), khoa: k }).diem };
    });
    const c = CN.chon(ds); if (!c || !(c.diem > 0)) return;
    const v = CF.viec[c.id], q = dauThang();
    q.da[p.node] = (q.da[p.node] || 0) + 1; NVC.dem[c.id] = (NVC.dem[c.id] || 0) + 1; p.viecThang = TH.idx();
    if (v.nop) TNKT.lay(baiDuoc(p));
    if (v.phi) { const f = Math.round(T * v.phi); p.bac -= f; if (window.QT) QT.thu(p.node, f); else q.quy += f; }
    if (rk('xong', p.id) < v.p) p.bac = (p.bac || 0) + chi(p.node, Math.round(T * v.tra * (window.QT ? QT.heTra(p.node) : 1)));
    const r = rk('hai', p.id);
    if (r < v.chet && window.KT && KT.choChet) { NVC.dem.chet = (NVC.dem.chet || 0) + 1; KT.choChet(p, 'viec'); }
    else if (r < v.chet + v.thuong) { p.bt = Math.max(p.bt || 0, CF.btThuong); NVC.dem.thuong = (NVC.dem.thuong || 0) + 1; }
  };
  const h0 = SK.hsTu; SK.hsTu = ai => h0(ai) * (ai && window.TH && GC.thangNay(ai, ai.viecThang) ? CF.tuLui : 1);
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); for (const p of NPCS) if (!p.chet && !p.dead && !p.vo) lam(p); return r; };

  // ----- người chơi: cùng danh sách, cùng tiền; làm ở bảng nhiệm vụ, mỗi loại một lần mỗi tháng -----
  // việc người chơi còn nhận được tháng này ở nút đang đứng (kiem_bac.js cân nhắc)
  NVC.conNg = () => { const d = GC.dai(S.nac), da = S.nvcNg && S.nvcNg.m === TH.idx() ? S.nvcNg.k : {}; return conSuat(S.node) ? Object.keys(CF.viec).filter(k => CF.viec[k].dai <= d && !da[k] && coTien(S.node, NVC.tien(S.nac, k))) : []; };
  // dược liệu đúng dải trở lên trong túi, món rẻ nộp trước, món còn dùng để phá cảnh nộp sau cùng
  NVC.duoc = giu => {
    const d = GC.dai(S.nac), g = window.KB && KB.canGiu ? KB.canGiu() : new Set(), L = Object.keys(S.tui).filter(t => { const v = S.tui[t] > 0 && KTE.vat(t); return v && v.nhom === 'duoc_lieu' && v.d >= d && !(giu && g.has(t)); });
    return L.sort((a, b) => g.has(a) - g.has(b) || KTE.giaVat(a) - KTE.giaVat(b));
  };
  const canNop = v => Math.round(v.nop * (0.65 + 0.7 * RNG.bam(['nop', S.node, TH.idx(), v.ten].join('|'))) * 20) / 20;   // mỗi tháng, mỗi nơi một con số
  const monNop = n => n * (window.LO ? LO.CF.so : 1);   // việc nộp dược liệu đếm theo đơn vị: hiện ra theo món
  NVC.soDuoc = giu => NVC.duoc(giu).reduce((s, t) => s + S.tui[t], 0);
  NVC.tran = k => { const tr = k === 'san_trum'; return { kho: tr ? 'kho' : 'vua', ten: CF.viec[k].dich, lv: Math.min(18, S.nac + (tr ? 1 : 0)), loai: k === 'san_thu' || tr ? 'yeu_thu' : 'nguoi' }; };
  NVC.lamNg = k => {
    const v = CF.viec[k], d = GC.dai(S.nac); if (!v || v.dai > d) return false;
    const da = S.nvcNg && S.nvcNg.m === TH.idx() ? S.nvcNg : (S.nvcNg = { m: TH.idx(), k: {} });
    if (da.k[k] || !conSuat(S.node)) { log('Tháng này không còn việc đó.', 'b'); return false; }
    const tien = NVC.tien(S.nac, k), phi = Math.round(GC.T(d) * (v.phi || 0));
    if (S.bac < phi) { log('Không đủ bạc đóng phí (' + phi + ').', 'b'); return false; }
    if (v.nop && NVC.soDuoc() < canNop(v) - 1e-6) { log(LOI.t('bang.hai.thieu', { viec: v.ten, so: monNop(canNop(v)), co: monNop(NVC.soDuoc()) }), 'b'); return false; }
    if (!coTien(S.node, tien)) { log('Người thuê ở đây hết tiền trả.', 'b'); return false; }
    if (v.dich && typeof ddHP === 'function' && !ddHP()) { log('Khí huyết dưới 50%: không nên liều.', 'b'); return false; }
    da.k[k] = 1; const q = dauThang(); q.da[S.node] = (q.da[S.node] || 0) + 1; S.viecThang = TH.idx();
    if (phi) { S.bac -= phi; if (window.QT) QT.thu(S.node, phi); else q.quy += phi; }
    if (v.nop) { let c = canNop(v); const ds = []; for (const t of NVC.duoc()) { const n = Math.min(c, S.tui[t]); if (!(n > 1e-6)) break; themVat(t, -n); c -= n; ds.push(t + ' x' + slMon(t, n)); } log(LOI.t('bang.hai.nop', { ds: ds.join(', ') }), 'm'); }
    let thang = true;
    if (v.dich) { const z = NVC.tran(k), r = battle(z.kho, z.ten, z.lv, { loai: z.loai }); thang = !!(r && r.win); }
    if (thang) { const x = chi(S.node, tien); S.bac += x; if (typeof ddLoot === 'function' && (k === 'san_thu' || k === 'san_trum')) ddLoot('yeu_thu', 'Xẻ ' + v.dich.toLowerCase()); log('Xong việc «' + v.ten + '»: +' + x + ' bạc.', 'g'); }
    else log('Việc «' + v.ten + '» không thành.', 'b');
    if (typeof ddTroiGio === 'function') ddTroiGio(1); if (typeof render === 'function') render(); return true;
  };
  NVC.html = () => {
    const d = GC.dai(S.nac), da = S.nvcNg && S.nvcNg.m === TH.idx() ? S.nvcNg.k : {};
    return '<h3>Việc theo cảnh giới</h3>' + Object.entries(CF.viec).filter(([, v]) => v.dai <= d).map(([k, v]) =>
      '<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px"><b>' + v.ten + '</b> <span class="m">~' + NVC.tien(S.nac, k) + ' bạc' + (v.phi ? ', phí ' + Math.round(GC.T(d) * v.phi) : '') + (v.chet ? ', nguy hiểm tính mạng' : '') + (v.nop ? ', ' + LOI.t('bang.hai.can', { so: monNop(canNop(v)), co: monNop(NVC.soDuoc()) }) : '') + '</span> ' +
      (da[k] ? '<span class="m">— đã làm tháng này</span>' : '<button class="u-btn" data-nvc="' + k + '">Làm</button>') + '</div>').join('');
  };
  const boc = b => {
    if (!b || b.nvc) return; b.nvc = 1; const ve0 = b.ve, gan0 = b.gan;
    b.ve = function () { return ve0.apply(this, arguments) + NVC.html(); };
    b.gan = function (nt) { if (gan0) gan0.apply(this, arguments); nt.querySelectorAll('[data-nvc]').forEach(x => x.onclick = () => { NVC.lamNg(x.dataset.nvc); if (window.UI && UI.ngan) UI.ngan.ve(); }); };
  };
  if (window.NVB) { const dk = NVB.dangKy; if (dk) NVB.dangKy = U => { dk(U); boc((U.them || {}).nvb); }; if (window.UI && UI.them) boc(UI.them.nvb); }
})();
