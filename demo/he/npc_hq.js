/* NHQ — hệ quả hành động NPC (G2.6) + NPC phát triển theo CÙNG LUẬT người chơi (G2.7a, the_gioi/77). Trước G2.6 p.hanh chỉ là nhãn (D§7).
   - G2.7e: p.td = TU VI tuyệt đối (DP.can), p.dk = đếm điều kiện nấc (DP.ghi), p.nacNgay = số ngày ở nấc. Hành động → việc (NHQ.EV) như người chơi.
   - tu_luyen: cộng tu vi như người chơi (DP.tuBuoi × ngộ tính × tình trạng), quy đổi: một hành động NPC
     = (thucGio / số hành động trong ngày) giờ = bấy nhiêu buổi 3 giờ của người chơi (33 §1: NPC 1–2 hành động/ngày, người chơi theo giờ).
     Đủ 100 và không bị thương thì tự thử đột phá với tỉ lệ DP.tiLeChung (nền theo nấc, ngộ tính, mức hiểu: có thế lực 2 / tự do 1);
     hỏng → mất tích luỹ như người chơi (DP.CF.mat) + bị thương; thành → lên nấc, "sung" 7 ngày (A#68).
   - Ngộ tính p.ngo 0–100: đa số thường, ít khá, rất ít thiên kiêu (chỉ chức vụ tinh anh / kế vị / thế gia) — 77 §3.1.
   - Tình trạng (A#68): bệnh ×0,8 / khoẻ ×1 / sung ×1,12; mỗi ngày 0,5% đổ bệnh, 4% khỏi.
   - lam_viec: + bạc theo đại cảnh giới; di_cho (đi chợ, buôn bán): người tham / cơ hội có lời, người khác tiêu;
     chua_thuong: − bạc, khỏi thương (36 §3.1). Bị thương: tag trạng thái bi_thuong → rảnh thì tự đến y quán.
   Mọi số tạm ở NHQ.CF. */
(function () {
  'use strict';
  if (typeof NPCS === 'undefined' || !window.CHON) return;
  const NHQ = window.NHQ = {};
  const CF = NHQ.CF = { thucGio: 16, gioBuoi: 3, cauDao: 0.5, nacMax: 19, bietTheLuc: 2, bietTuDo: 1, thuongHong: [3, 7],
    ngo: { thuong: [35, 55], kha: [55, 70], kem: [25, 35], thienKieu: [75, 95], pKha: 0.25, pKem: 0.07, pThienKieu: 1 },
    THIEN_KIEU: /(Tinh Anh|Thủ Tịch|Thánh Nữ|Thánh Tử|Đại Sư Huynh|Thái Tử|Thiếu Chủ|Gia Chủ|Đệ Tử Nội Môn|Đệ Tử Độc Môn|Đệ Tử Tám Túi|Tinh Nhuệ|Dũng Sĩ Dạ Hành|Dũng Sĩ Cự Cốt|Kim Bài Bộ Đầu|Thần Bộ|Kỵ Binh Thiết Lân|Cẩm Y Lực Sĩ)/, THE_GIA: ['hoang_toc', 'cong_tu'],   // thế gia: hoàng tộc, công tử; hào tộc chỉ người đứng đầu (Gia Chủ)
    // ngộ của NHÂN VẬT theo xuất thân: xuat_than.json «ngo»; mặc định ≈ hơn nửa người ngộ thường (35–55)
    thuongHq: 0.6,
    tt: { benh: 0.8, khoe: 1, sung: 1.12, pBenh: 0.005, pKhoi: 0.04, ngaySung: 7 },
    luongDai: [10, 18, 32, 58, 105],   /* N4: lương theo việc của từng đại cảnh giới, tăng < ×2 */ choTieu: 0.4, buonTham: 0.7, buonCoHoi: 0.4, chuaGia: 3, bacDau: 20 };
  const HD = (window.DATA_HE || {}).hanh_dong || {}, BT = (HD.tag_trang_thai || {}).bi_thuong || { w: 3 };
  const bam = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const daiN = n => typeof dai === 'function' ? dai(n) : Math.ceil(n / 4);
  const keo = (r, u) => Math.round(r[0] + (r[1] - r[0]) * u);
  // ngộ tính: thiên kiêu chỉ ở chức vụ tinh anh / kế vị hoặc thân phận thế gia
  NHQ.ngoNpc = p => {
    const k = (window.NPC_SEED || 1) + '|ngo|' + p.id, u = bam(k), v = bam(k + 'v'), N = CF.ngo;
    if ((CF.THIEN_KIEU.test(p.cv || '') || CF.THE_GIA.includes(p.tp)) && u < N.pThienKieu) return keo(N.thienKieu, v);
    if (u > 1 - N.pKem) return keo(N.kem, v);
    if (u > 1 - N.pKem - N.pKha) return keo(N.kha, v);
    return keo(N.thuong, v);
  };
  CF.ngoSaveCu = 1 / 3;   // chỉ để chuyển save cũ (ngộ ghi theo thang trước 2026-11-26)
  NHQ.ngoNguoiChoi = (vai, rng) => Math.max(1, keo(XT.cua('ngo', vai), rng()));
  NHQ.hsTT = p => (CF.tt[p.tt] || 1) * (p.bt > 0 ? CF.thuongHq : 1);   // bị thương: mỗi giờ tu / học hiệu quả thấp hơn (thuongHq tạm)
  // tình trạng mỗi ngày (A#68)
  NHQ.ngay = (p, r) => {
    const M = window.TH_M || 1, pm = x => 1 - Math.pow(1 - x, M);   // B0.5: bước tháng = M ngày gộp
    NHQ.dam(p); p.nacNgay += M; NHQ.qua(p);
    if (p.tt === 'sung') { p.sung -= M; if (p.sung <= 0) p.tt = 'khoe'; }
    else if (p.tt === 'benh') { if (r() < pm(CF.tt.pKhoi)) p.tt = 'khoe'; }
    else if (r() < pm(CF.tt.pBenh)) p.tt = 'benh';
  };
  // một lần tu luyện của NPC = bao nhiêu buổi 3 giờ của người chơi
  NHQ.buoi = p => CF.thucGio / CHON.soHd(p) / CF.gioBuoi;
  // 105 §5b: trước bước sang đại cảnh giới NPC ở đại viên mãn nền × 50 / ngộ tháng (thiên kiêu ×0,5); số tạm
  Object.assign(CF, { vmNen: { 5: 4, 8: 6, 12: 12, 16: 24, 19: 36 }, vmTk: 0.5, tkNac: [8, 12, 16, 19], tkCan: 3 });
  NHQ.laThienKieu = p => !!p && !p.vo && (p.ngo != null ? p.ngo : NHQ.ngoNpc(p)) >= CF.ngo.thienKieu[0];
  NHQ.vmCho = p => { const b = CF.vmNen[p.nac + 1]; return b ? b * 50 / Math.max(1, p.ngo) * (NHQ.laThienKieu(p) ? CF.vmTk : 1) : 0; };
  // thế hệ mới: người chơi đứng ngay dưới một bước đại thì phải có ≥ tkCan thiên kiêu từ nấc đó; thiếu thì một thiên kiêu trẻ xuất thế
  NHQ.theHeMoi = () => {
    if (typeof NPCS === 'undefined' || !CF.tkNac.includes(S.nac + 1)) return;
    const song = NPCS.filter(p => p && !p.chet && !p.vo), co = song.filter(p => p.nac >= S.nac && NHQ.laThienKieu(p)).length; if (co >= CF.tkCan) return;
    const ds = song.filter(p => p.nac < S.nac && !NHQ.laThienKieu(p) && CF.THIEN_KIEU.test(p.cv || '')).sort((a, b) => b.nac - a.nac || a.id - b.id);
    const p = ds[0] || song.filter(x => x.nac < S.nac && !NHQ.laThienKieu(x)).sort((a, b) => b.nac - a.nac || a.id - b.id)[0]; if (!p) return;
    NHQ.dam(p); const u = bam((window.NPC_SEED || 1) + '|tk|' + p.id + '|' + S.ngay);
    p.ngo = keo(CF.ngo.thienKieu, u); p.nac = S.nac; p.td = 0; p.dk = {}; p.nacNgay = 0; delete p.vmTu;
    if (typeof ghiTin === 'function') ghiTin(`Thiên kiêu trẻ ${p.ten} (${p.cv}) xuất thế, đã đạt ${window.CG ? CG.nhan(p.nac) : 'nấc ' + p.nac}.`, p.node);
  };
  NHQ.thuDotPha = (p, r) => {
    const n = p.nac + 1; if (n > CF.nacMax || p.bt > 0 || !window.DP) return;
    if (CF.vmNen[n] && DP.du(p)) { if (p.vmTu == null) p.vmTu = S.ngay; if (S.ngay - p.vmTu < NHQ.vmCho(p) * 30) return; }
    if (n === 5 && p.kn && !coTamPhap(p)) return;   // như người chơi: lên Nội Tức bắt buộc có tâm pháp (G2.7b)
    if (!DP.du(p) || (!CF.boDk && !DP.dkDu(p))) return;   // G2.7e: đủ tu vi (+ điều kiện nấc — người dùng 2026-11-26: NPC bỏ qua, CF.boDk)
    const tl = DP.tiLeChung(n, { biet: p.k ? CF.bietTheLuc : CF.bietTuDo, ngo: p.ngo, hoPhap: !!p.k || !!(window.QHN && QHN.hoPhap(p)), dt: window.MD ? MD.dt(p) : null, vuot: window.NCS && NCS.CF.bat ? NCS.vuot(p) : 0, dpNpc: window.DAN ? DAN.dpSo(p) : 0 });
    if (r() < tl) {
      const d0 = daiN(p.nac); p.nac = n; p.td = 0; p.dk = {}; p.nacNgay = 0; delete p.vmTu; p.tt = 'sung'; p.sung = CF.tt.ngaySung;
      const ten = window.CG ? CG.nhan(p.nac) : 'nấc ' + p.nac;
      if (typeof ghiTin === 'function' && (daiN(p.nac) !== d0 || p.node === S.node)) ghiTin(`${p.ten} (${p.cv}) đột phá lên ${ten}.`, p.node);
    } else {
      const m = DP.CF.mat.find(x => n <= x[0]); p.td = Math.round(p.td * (1 - m[1]));
      p.bt = Math.max(p.bt || 0, CF.thuongHong[0] + Math.floor(r() * (CF.thuongHong[1] - CF.thuongHong[0] + 1)));
      if (typeof ghiTin === 'function' && p.node === S.node) ghiTin(`${p.ten} (${p.cv}) đột phá thất bại, bị thương.`, p.node);
    }
  };
  // ---------- G2.7b công pháp NPC thật (A#69; the_gioi/77 §3.3) ----------
  Object.assign(CF, { oTam: 4, knToiDa: 6, knDau: [1, 4], tcNgo: 0.7, tcLech: 20, hon: 1.25, traPhat: 0.8, gioLuyen: 8, hocNgoai: 0.25 });
  const KL = () => ((window.DATA_HE || {}).ky_nang || []).filter(k => k.kich_hoat !== false && k.pham !== 'than');
  const knOf = id => window.KN && KN.get ? KN.get(id) : KL().find(k => k.id === id);
  // tư chất NPC theo từng loại: nền theo ngộ tính, lệch riêng từng loại (suy từ hạt, không lưu); người chơi dùng S.tc
  // băm / chi phí là hàm thuần (chỉ phụ thuộc hạt, người, loại) → nhớ lại, gọi hàng trăm nghìn lần mỗi tháng
  const TCL = new Map(), CPM = new Map(), GTM = new WeakMap();
  NHQ.tcNpc = (p, k) => {
    const nen = p.ngo * CF.tcNgo, khoa = k && k.tu_chat_can && k.tu_chat_can.khoa; if (!khoa) return nen;
    const key = (window.NPC_SEED || 1) + '|tc|' + p.id + '|' + khoa; let u = TCL.get(key); if (u === undefined) TCL.set(key, u = bam(key));
    return Math.max(1, Math.min(100, nen + (u - 0.5) * 2 * CF.tcLech));
  };
  const thucHaiMax = n => window.KN ? KN.thChuan(n) : 105, chiPhi = (k, p) => { if (!window.KN) return 40; const nac = p ? p.nac : 1, key = k.id + '|' + nac; let v = CPM.get(key); if (v === undefined) CPM.set(key, v = KN.chiPhi(k, 1, nac)); return v; };
  const coTamPhap = p => Object.keys(p.kn || {}).some(id => { const k = knOf(id); return k && k.loai === 'tam_phap'; });
  // nguồn: thế lực mình → sư phụ (quan hệ thầy trò) → phổ biến (mua bằng bạc)
  let POOL = null;
  const pool = () => { if (!POOL) { POOL = { pb: [], tl: {} }; KL().forEach(k => { if (k.nguon === 'pho_bien') POOL.pb.push(k); if (k.the_luc) (POOL.tl[k.the_luc] = POOL.tl[k.the_luc] || []).push(k); }); } return POOL; };
  let THAY = null; QUEN.push(() => { THAY = null; });   // id NPC → danh sách thầy; lập lại mỗi tháng (NHQ.lapThay)
  NHQ.lapThay = () => { THAY = {}; if (window.NHO && NHO.thayCua) { for (const p of NPCS) { const h = NHO.thayCua(p); if (h) (THAY[p.id] = THAY[p.id] || []).push(h.id); } return; } if (typeof REL === 'undefined') return; /* N10b: nguồn thật là S.thay (thầy → trò), không phải REL */ Object.keys(REL).forEach(k => { if (REL[k] !== 'thay_tro') return; const [a, b] = k.split('|').map(Number); (THAY[a] = THAY[a] || []).push(b); (THAY[b] = THAY[b] || []).push(a); }); };
  const nguon = p => {
    if (!THAY) NHQ.lapThay();
    const thay = []; (THAY[p.id] || []).forEach(i => { const q = NPCS[i]; if (q && q.kn && !q.chet && q.nac > p.nac && q.node === p.node) Object.keys(q.kn).forEach(id => { const k = knOf(id); if (k && k.pham !== 'than') thay.push(k); }); });
    return [[(p.k && pool().tl[p.k]) || [], NHQ.traTL ? 'tl' : false], [thay, false], [pool().pb, true]];   // K3 (150): sách bản môn không còn miễn phí khi có bi_tich.js
  };
  // giá trị một công pháp với người này: bị động + chiêu, nhân độ hợp tư chất, giảm khi đã quá cảnh giới của nó
  NHQ.giaTri = (p, k, m) => {   // m: màu của bản đang xét; không ghi thì lấy bản đang có
    let goc = GTM.get(k); if (goc === undefined) GTM.set(k, goc = Object.values(k.chi_so_bi_dong || {}).reduce((a, v) => a + v, 0) + 0.3 * (k.hieu_ung_chu_dong || []).reduce((a, e) => Math.max(a, e.he_so_sat_thuong || 0), 0));
    const cu = window.KN ? Math.max(0.1, Math.min(1.5, KN.r(k, (p.kn && p.kn[k.id] && p.kn[k.id].tang) || k.so_tang || 1, p.nac))) : 1;   // 105: bộ thấp nấc kém giá trị
    return goc * (0.5 + NHQ.tcNpc(p, k) / 50) * cu * (window.MB ? MB.hsM(m != null ? m : MB.cua(p, k.id)) : 1);
  };
  const duTc = (p, k) => !(k.gioi && window.BCP && BCP.cam(k, p)) && (!k.tu_chat_can || !k.tu_chat_can.khoa || !window.NV || NHQ.tcNpc(p, k) >= (NV.MUC[k.tu_chat_can.muc] || 0));   // cùng luật tư chất như người chơi
  // tìm bộ đáng học nhất: còn chỗ (ô + thức hải) thì học thêm; hết chỗ thì tìm bộ HƠN HẲN (×hon) bộ yếu nhất để thay
  // Nhớ kết quả theo người: chỉ tìm lại khi một thứ nó phụ thuộc đổi (nấc, thế lực, bộ đang / đã học, sách của thầy cùng nút; tiền xét riêng mỗi lần gọi). WeakMap: không vào save.
  const NHOHOC = new WeakMap();
  const khoaHoc = p => {
    if (!THAY) NHQ.lapThay();
    const mb = window.MB; let s = (window.NPC_SEED || 1) + ';' + p.id + ';' + p.nac + ';' + p.ngo + ';' + (p.k || '') + ';' + (mb ? p.node + Math.floor(TH.idx() / mb.CF.thang) + ';' : '');   // 2026-12-22: tiền không vào khoá; «trả nổi» xét mỗi lần gọi (NHQ.timHoc)
    for (const id in p.kn) s += id + ':' + p.kn[id].tang + (p.kn[id].m == null ? '' : 'm' + p.kn[id].m) + ',';
    if (p.kn_cu) for (const id in p.kn_cu) s += '-' + id;
    for (const j of THAY[p.id] || []) { const q = NPCS[j]; if (q && q.kn && !q.chet && q.nac > p.nac && q.node === p.node) s += '|' + (mb ? Object.keys(q.kn).map(i => i + mb.cua(q, i)) : Object.keys(q.kn)).join(','); }
    return s;
  };
  // Nhớ danh sách ứng viên đã xếp theo lợi (không phụ thuộc tiền); mỗi lần gọi lấy ứng viên đầu tiên trả nổi. Ra đúng kết quả như tính lại từ đầu,
  // nên chạy thẳng và lưu / nạp giữa chừng khớp nhau, và không phải tính lại mỗi khi bạc / cống hiến đổi (sửa 2026-12-22, đo ở tools/test).
  const traNoi = (p, c) => !c.tra || (NHQ.coTra ? NHQ.coTra(p, c.k, c.tra) : (p.bac || 0) >= (window.KN ? KN.gia(c.k) : 50));
  NHQ.timHoc = p => { const s = khoaHoc(p); let c = NHOHOC.get(p); if (!c || c.s !== s) NHOHOC.set(p, c = { s, ds: timHocMoi(p) }); for (const x of c.ds) if (traNoi(p, x)) return x; return null; };
  const timHocMoi = p => {
    TAM_D.p = null; TAM_D.on = true;
    const ids = Object.keys(p.kn || {}), n = ids.length, max = thucHaiMax(p.nac), tam = ids.filter(id => { const k = knOf(id); return k && k.loai === 'tam_phap'; });
    let dung = 0, yeu = null; const ds0 = [];
    ids.forEach(id => { const k = knOf(id); if (!k) return; dung += chiPhi(k, p); const o = { id, k, v: NHQ.giaTri(p, k) }; ds0.push(o); if (k.loai !== 'tam_phap' && (!yeu || o.v < yeu.v)) yeu = o; });
    ds0.sort((a, b) => a.v - b.v);
    const canTam = p.nac >= 4 && !tam.length; const ung = [];
    for (const [ds, tra] of nguon(p)) for (const k of ds) {
      if (p.kn[k.id] || (p.kn_cu && p.kn_cu[k.id]) || (k.nac_bat_dau || 1) > p.nac + 1 || (canTam && k.loai !== 'tam_phap') || !duTc(p, k)) continue;
      const cp = chiPhi(k, p), v = NHQ.giaTri(p, k, window.MB ? MB.nguonNpc(p, k, tra) : null); let loi, bo = null;
      let g = 0;   // tâm pháp: phần tốc độ tu được thêm (âm = chậm đi → không đổi)
      const thay = !(n < CF.knToiDa && dung + cp <= max);
      if (k.loai === 'tam_phap' && window.DP && DP.TKn && window.KN) {
        const bos = []; let con = dung, so = n;
        const day = tam.length >= CF.oTam;
        if (day) { const y = tam.map(id => ({ id, k: knOf(id), g: themTam(p, k, [id]) })).sort((a, b) => b.g - a.g)[0]; bos.push(y.id); /* bỏ bộ nào thì ghép mới lợi nhất */ con -= chiPhi(y.k, p); so--; }
        let voCon = ds0.filter(o => o.k.loai !== 'tam_phap').length;   // luôn giữ ít nhất một công pháp đánh
        for (const o of ds0) { if (so < CF.knToiDa && con + cp <= max) break; if (bos.length >= 3 || o.k.loai === 'tam_phap' || voCon <= 1) continue; bos.push(o.id); con -= chiPhi(o.k, p); so--; voCon--; }
        if (!(so < CF.knToiDa && con + cp <= max)) continue;
        g = themTam(p, k, bos); if (g < CF.gToiThieu && !canTam) continue;   // tăng quá ít thì ngó lơ
        loi = bos.length ? v - Math.max(...bos.map(x => NHQ.giaTri(p, knOf(x)))) : v; if (bos.length) bo = bos;
      } else if (!thay) loi = v;
      else {
        if (!yeu || v <= yeu.v * CF.hon || dung - chiPhi(yeu.k, p) + cp > max) continue;
        loi = v - yeu.v; bo = yeu.id;
      }
      loi += CF.giaToc * Math.max(0, g);
      if (tra) loi *= CF.traPhat;
      ung.push({ k, tra, bo, loi });
    }
    TAM_D.on = false; TAM_D.p = null;
    return ung.sort((a, b) => b.loi - a.loi);   // sort ổn định: bằng lợi thì giữ thứ tự duyệt, như «loi > best.loi» cũ
  };
  NHQ.chonHoc = p => {
    const t = NHQ.timHoc(p); if (!t) return null;
    if (NHQ.tra) return NHQ.tra(p, t);   // K3 (bi_tich.js): trả bằng cống hiến / bạc, sách hoặc thầy cho sẵn một phần thanh lĩnh hội
    if (t.tra) p.bac -= window.KN ? KN.gia(t.k) : 50;
    return { id: t.k.id, td: 0, can: window.KN ? KN.diemHoc(t.k) : 100, bo: t.bo || undefined };
  };  // công pháp sẵn có lúc tạo: theo nấc, từ thế lực / phổ biến; đã qua nấc 5 thì có tâm pháp
  const knDau = p => {
    p.kn = {}; const h = k => bam((window.NPC_SEED || 1) + '|kn|' + p.id + '|' + k), soKn = Math.min(CF.knToiDa, CF.knDau[0] + Math.floor(p.nac / 3));
    const pool = KL().filter(k => (k.nac_bat_dau || 1) <= p.nac && ((p.k && k.the_luc === p.k) || k.nguon === 'pho_bien') && !(k.gioi && window.BCP && BCP.cam(k, p)));
    const lay = (ds, i) => { if (!ds.length) return; const k = ds[Math.floor(h(i) * ds.length)]; if (p.kn[k.id]) return; p.kn[k.id] = { tang: 1 + Math.floor(h(i + 'tang') * Math.max(1, Math.ceil((k.so_tang || 1) / 2))), td: 0 }; };
    if (p.nac >= 5) lay(pool.filter(k => k.loai === 'tam_phap'), 'tam');
    for (let i = 0; Object.keys(p.kn).length < soKn && i < soKn * 3; i++) lay(pool, i);
  };
  // luyện tầng: công pháp có tầng thấp nhất chưa viên mãn (tu luyện ưu tiên tâm pháp — như người chơi luyện kĩ năng chú tâm)
  const luyenTang = (p, gio, uuTam) => {
    if (window.BCP) BCP.luyenNpc(p, gio);   // đếm ngày luyện cho bình cảnh công pháp
    let best = null; Object.keys(p.kn).forEach(id => { const k = knOf(id), s = p.kn[id]; if (!k || s.tang >= (k.so_tang || 1) || !KN.duTang(k, s.tang + 1, p)) return; const v = s.tang - (uuTam && k.loai === 'tam_phap' ? 10 : 0); if (!best || v < best.v) best = { id, k, s, v }; });
    if (!best) return false; const s = best.s, noiHop = (((typeof DATA !== 'undefined' && DATA.dia_diem) || {})[p.node] || { dia_diem: [] }).dia_diem.some(d => KN.hopNoi(best.k, d.id, p.node));   // nơi hợp kình ×1,5 như người chơi
    s.td += KN.tienDo(best.k, s.tang, gio, NHQ.tcNpc(p, best.k), p) * (noiHop ? 1.5 : 1) * NHQ.hsTT(p);
    while (s.td >= 100 && s.tang < (best.k.so_tang || 1) && KN.duTang(best.k, s.tang + 1, p)) { s.td -= 100; s.tang++; }
    if (s.tang >= (best.k.so_tang || 1)) s.td = 0; else s.td = Math.min(s.td, 99); return true;
  };
  NHQ.coTamPhap = coTamPhap; NHQ.luyenTang = luyenTang;
  // đáng bỏ tinh lực học tâm pháp không, hay để dành tu vi: số tháng hoàn vốn so với tầm nhìn (người tham võ nhìn xa hơn). Trả 0–1; null = việc đang tính không phải tâm pháp
  // phần tốc độ tu được thêm khi có bộ này (chưa tới Nội Tức thì tính trước cho lúc tới)
  const voi = (k, nac) => { let t = 1; while (t < (k.so_tang || 1) && KN.nacTang(k, t + 1) <= nac + CF.nhinTang) t++; return t; };
  const TAM_D = { p: null, v: null, on: false };
  // DP.TKn của NPC là hàm thuần của (nấc, các bộ tâm pháp + tầng): nhớ chung cho mọi NPC (hàng nghìn lần / tháng: so ứng viên tâm pháp × bộ bị thay). Người chơi không qua đây.
  const caiTkm = () => {   // lazy: dot_pha.js nạp SAU file này
    if (!(window.DP && DP.TKn) || DP._tkm) return;
    DP._tkm = new Map(); DP._tkmOff = /[?&]tkm=0(&|$)/.test(location.search); const tk0 = DP.TKn, LT = new Map(), tam = id => { let v = LT.get(id); if (v === undefined) { const k = knOf(id); LT.set(id, v = !!k && k.loai === 'tam_phap'); } return v; };
    DP.TKn = function (ai, kn) {
      if (ai === S || !ai || !kn || DP._tkmOff) return tk0.apply(this, arguments);
      let key = ai.nac + '|'; for (const id in kn) if (tam(id)) key += id + ':' + kn[id].tang + ',';
      let v = DP._tkm.get(key); if (v === undefined) { if (DP._tkm.size > 40000) DP._tkm.clear(); DP._tkm.set(key, v = tk0.apply(this, arguments)); DP._tkmMoi = (DP._tkmMoi || 0) + 1; } else DP._tkmHit = (DP._tkmHit || 0) + 1;
      return v;
    };
  };
  const themTam = (p, k, bo) => {
    caiTkm();
    const nac = Math.max(5, p.nac), q = { nac }, moi = {}, bos = bo && bo.length ? [].concat(bo) : [];
    let cu = TAM_D.on && TAM_D.p === p ? TAM_D.cu : null;   // bộ đang giữ (đã nâng tầng với tới) chỉ phụ thuộc người → dựng một lần cho cả lượt tìm học
    if (!cu) { cu = {}; for (const id in p.kn) { const x = knOf(id); cu[id] = x && x.loai === 'tam_phap' ? { tang: Math.max(p.kn[id].tang, voi(x, nac)) } : p.kn[id]; } }
    for (const id in cu) if (!bos.includes(id)) moi[id] = cu[id];
    moi[k.id] = { tang: voi(k, nac) };
    let d0 = TAM_D.on && TAM_D.p === p ? TAM_D.v : null; if (d0 == null) { d0 = DP.TKn(q, cu); if (TAM_D.on) { TAM_D.p = p; TAM_D.v = d0; TAM_D.cu = cu; } }   // mẫu số (bộ đang giữ) chỉ phụ thuộc người → tính một lần cho cả lượt tìm học
    return DP.TKn(q, moi) / d0 - 1;
  };
  Object.assign(CF, { giaToc: 2, gToiThieu: 0.2,   // gToiThieu: thêm ít hơn mức này thì ngó lơ
     tamNhin: 24, tuThang: 12, nhinTang: 3 /* đánh giá bộ tâm pháp theo tầng với tới được khi lên thêm 3 nấc (tạm) */, hamVo: { cau_dao: 0.5, can_cu: 0.3, hieu_thang: 0.3, tham_vo: 0.4, phong_tung: -0.5 } });
  NHQ.loiTam = (p, t) => {
    if (!window.DP || !DP.TKn || !window.KN || !window.TH) return null;
    const k = p.hoc ? knOf(p.hoc.id) : t && t.k; if (!k || k.loai !== 'tam_phap') return null;
    if (p.nac >= 4 && !coTamPhap(p)) return 1;   // bắt buộc để lên Nội Tức
    const g = themTam(p, k, p.hoc ? p.hoc.bo : t.bo); if (g < CF.gToiThieu) return 0;
    const moiGio = KN.tienDo(k, 1, TH.CF.gioTu, NHQ.tcNpc(p, k), p) * NHQ.hsTT(p); if (!(moiGio > 0)) return 0;
    const gio = (p.hoc ? p.hoc.can - p.hoc.td : KN.diemHoc(k)) / moiGio, hoanVon = gio / (g * CF.tuThang);   // tinh lực tốn / (phần được thêm × tinh lực dành tu mỗi tháng)
    let ham = 0; for (const x in CF.hamVo) ham += CF.hamVo[x] * ((p.tag_w && p.tag_w[x]) || 0);
    return Math.min(1, g) * Math.max(0, Math.min(1, 1 - hoanVon / (CF.tamNhin * (1 + Math.max(-0.5, Math.min(1, ham))))));   // ưu tiên theo mức tăng thêm
  };
  NHQ.luong = p => CF.luongDai[Math.max(0, Math.min(4, daiN(p.nac) - 1))];
  NHQ.dam = p => {
    if (p.ngo == null) p.ngo = NHQ.ngoNpc(p);
    if (p.td == null) p.td = 0;
    if (p.tdV !== 3 && window.DP) { p.td = Math.round(p.td / (p.tdV === 2 ? DP.canCu(p.nac + 1) : 100) * DP.can(p.nac + 1)) || 0; p.tdV = 3; }   // G2.7e: 0–100 → tu vi
    if (!p.dk) p.dk = {}; if (p.nacNgay == null) p.nacNgay = 0;
    if (p.tt == null) p.tt = 'khoe';
    if (!p.kn && window.KN && !p.vo) knDau(p);
    delete p.tv; delete p.tran;   // G2.6 tạm (tu vi + trần riêng) → G2.7a tích luỹ đột phá theo luật người chơi
    if (p.bac == null) p.bac = NHQ.luong(p) * CF.bacDau;
    return p;
  };
  NHQ.giaChua = p => NHQ.luong(p) * CF.chuaGia;
  // thêm vào bộ chọn của NPC: tag trạng thái + hành động được phép (gọi từ CHON.npcNgay)
  NHQ.wThem = p => p.bt > 0 ? { bi_thuong: BT.w } : null;
  NHQ.dsThem = p => {
    if (p.vo) return []; NHQ.dam(p); const o = [];
    if (DM.ds.chua_thuong.npc.can(p)) o.push('chua_thuong');
    if (p.kn && window.KN && (p.hoc || p.doiKn || Object.keys(p.kn).length < CF.knToiDa || Object.keys(p.kn).some(id => { const k = knOf(id); return k && p.kn[id].tang < (k.so_tang || 1); }))) o.push('tham_ngo');
    return o;
  };

  // áp hệ quả một hành động
  NHQ.ap = (p, a, r) => {
    if (p.vo) return; NHQ.dam(p);
    if (a === 'lam_viec') p.bac += NHQ.luong(p) * (window.TH_B || 1);
    else if (a === 'di_cho') { const w = p.tag_w || {}, d = Math.round(NHQ.luong(p) * (window.TH_B || 1) * (CF.buonTham * (w.tham || 0) + CF.buonCoHoi * (w.co_hoi || 0) - CF.choTieu)); p.bac = Math.max(0, p.bac + d); if (d > 0 && window.BIET) BIET.su(p, 'buon_lai', 0.15); }   // buôn bán: tham/cơ hội có lời, người khác tiêu
    else if (a === 'tham_ngo' && p.kn && window.KN) {
      const rr = r || Math.random, gio = CF.thucGio / CHON.soHd(p);
      if (!p.hoc) p.hoc = NHQ.chonHoc(p, rr);
      if (p.hoc) {
        const k = knOf(p.hoc.id); p.hoc.td += k ? KN.tienDo(k, 1, gio, NHQ.tcNpc(p, k), p) * NHQ.hsTT(p) : 100;
        if (p.hoc.td >= p.hoc.can) { [].concat(p.hoc.bo || []).forEach(x => { if (p.kn[x]) { (p.kn_cu = p.kn_cu || {})[x] = p.kn[x].tang; delete p.kn[x]; } }); p.kn[p.hoc.id] = p.hoc.m != null ? { tang: 1, td: 0, m: p.hoc.m } : { tang: 1, td: 0 }; if (k && typeof ghiTin === 'function' && p.node === S.node && (k.pham === 'cuc' || k.pham === 'than')) ghiTin(`${p.ten} lĩnh ngộ được «${k.ten}».`, p.node); p.hoc = null; }
      } else luyenTang(p, gio, false);
    }
    const dm = DM.ds[a]; if (dm && dm.npc.ap) dm.npc.ap(p, r);   // việc đã vào danh mục chung (danh_muc.js)
    if (a === 'lam_viec' && NHQ.deTu(p) && p.kn && window.KN) luyenTang(p, CF.thucGio / CHON.soHd(p) * CF.deTuLuyen, false);
    NHQ.tuVi(p, a, r || Math.random);
  };
  // G2.7e: hành động NPC → việc đếm điều kiện (cùng tên với người chơi) + tu vi (tu chung: tu_luyen, hoc_vo; việc khác chỉ khi đúng đạo)
  Object.assign(CF, { hocVo: 0.7, pThang: 0.5, pBang: 0.3, pTren: 0.1, pBienCo: 0.1, pKep: 0.5, pDai: 0.4, boDk: true, deTuLuyen: 0.5,
    DE_TU: /(Đệ Tử|Đệ tử|Môn Đồ|Môn đồ|Học Trò|Tăng Chúng|Đạo Đồng|Võ Sinh|Tinh Anh|Thủ Tịch|Đại Sư Huynh|Thánh Nữ|Thánh Tử|Chân Truyền|Hộ Pháp|Trưởng Lão|Võ Sư|Chân Nhân|Thủ Tọa|Đạo Sĩ|Chưởng Giáo|Truyền Công)/ });
  // đệ tử / người tu trong môn phái: "làm việc" (chức phận) một phần là luyện công theo môn quy
  NHQ.deTu = p => !!(p.k && !p.vo && CF.DE_TU.test(p.cv || ''));
  // B (A#106, người dùng 2026-11-26): tâm lực / thể lực trong ngày của NPC (0–1), hồi qua đêm; tâm phiền nhiều ngày — cùng số với người chơi (DP.CF)
  NHQ.qua = p => {
    const C = window.DP && DP.CF; if (!C) return; const g = p._ng;
    if (g) { p.tphien = DP.tpMoi(p.tphien || 0, g.tinh, g.khac); p._tam = Math.min(1, g.tam + C.hoiDem.tam); p._tl = Math.min(1, g.tl + C.hoiDem.tl); }
    p._ng = { tam: p._tam == null ? 1 : p._tam, tl: p._tl == null ? 1 : p._tl, tinh: 0, khac: 0 };
  };
  NHQ.EV = (p, a, r) => {
    if (a === 'tu_luyen') { const e = ['luyen']; if (window.DP && DP.coTP(p)) e.push('van_tp'); if (p.nac >= 7) e.push('xung'); if (r() < CF.pKep) e.push('ngay_kep'); if (r() < CF.pDai) e.push('ngay_dai'); return e; }
    if (a === 'hoc_vo') return ['tap'];
    if (a === 'lam_viec') return NHQ.deTu(p) ? ['viec', 'tap'] : ['viec'];
    if (a === 'tham_ngo') return ['hoc'];
    if (a === 'hai_thuoc') return ['ngoai'];
    if (a === 'tham_hiem') return ['tham_hiem', 'tran'];
    if (a === 'di_lai') return r() < CF.pBienCo ? ['su_kien'] : [];
    if (a === 'tuan_tra') { const e = ['tran']; if (r() < CF.pThang) e.push('thang'); if (r() < CF.pBang) e.push('thang_bang'); if (r() < CF.pTren) e.push('thang_tren'); return e; }
    return [];
  };
  NHQ.tuVi = (p, a, r) => {
    if (!window.DP || p.nac >= CF.nacMax) return;
    const khop = NHQ.EV(p, a, r).map(e => DP.ghi(e, null, p)).some(Boolean), C = DP.CF, gio = CF.thucGio / CHON.soHd(p);
    if (!p._ng) NHQ.qua(p); const g0 = p._ng;
    let buoi = 0, hs = 1;
    const dm = DM.ds[a], rieng = dm && dm.npc.tuVi ? dm.npc.tuVi(p, g0) : null;
    if (rieng) { buoi = rieng.buoi; hs = rieng.hs; }
    else if (a === 'tham_hiem') { buoi = window.CD ? CD.CF.tuVi : 0.5; hs = DP.hsThanh(g0.tl); g0.tl = Math.max(0, g0.tl - C.tlGio * gio); g0.khac++; }   // G2.7c: thực chiến nơi hiểm
    else if (a === 'lam_viec' && NHQ.deTu(p)) { buoi = CF.deTuLuyen; hs = DP.hsThanh(g0.tl); g0.tl = Math.max(0, g0.tl - C.tlGio * gio * CF.deTuLuyen); g0.khac++; }
    else { if (khop) buoi = DP.CF.buoiViec; if (a !== 'nghi') g0.khac++; }
    if (buoi > 0) {
      DP.tuTang(p, buoi * hs * NHQ.buoi(p));
      const g = buoi * hs * NHQ.buoi(p) * DP.tuBuoi(p.nac, p) * DP.hsNgo(p.ngo) * NHQ.hsTT(p) * (khop ? DP.CF.hsDungDao : 1) * (1 + CF.cauDao * ((p.tag_w && p.tag_w.cau_dao) || 0));
      p.td = Math.min(DP.can(p.nac + 1), p.td + g);
    }
    if (DP.du(p)) NHQ.thuDotPha(p, r);
  };
})();
