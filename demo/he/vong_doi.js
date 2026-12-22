/* Vòng đời NPC + kế vị + bắt giam người chơi (bước 3 sau G9; the_gioi/33 §3, 37 §1.3 + §3.1). Chốt người dùng 2026-11-28:
   - Tuổi + thọ nguyên theo đại cảnh giới (dải nấc 1–4 / 5–7 / 8–11 / 12–15 / 16–18): 90 / 120 / 160 / 220 / 300 năm, nấc 19 thêm 200;
     mỗi NPC lệch ±8 năm (ẩn). Tuổi đầu: chân dung "lão" 56–78, còn lại 18–50, luôn dưới thọ. 365 ngày = 1 tuổi. Đủ thọ → chết già.
     Không có trẻ em (33 §3): NPC mới xuất hiện ở tuổi 18, cùng nước với người chết. Người chơi chưa có thọ nguyên (ngoài thiết kế).
   - Kế vị (37 §3.1, 33 §3) kéo CHUỖI theo cấp: cấp = thứ tự trong danh sách chức vụ của thế lực (DATA.chuc_vu[k], cao → thấp).
     Chức vụ trống → người cùng thế lực ở cấp thấp hơn gần nhất (nấc cao nhất, ưu tiên cùng nút) lên thay, chỗ của họ trống → kéo xuống tiếp.
     Không còn ai cấp dưới → NPC tự do cùng nước (Dân làng, điểm = nấc; demo không có cống hiến NPC — tạm) được gán thân phận.
     Chỗ trống cuối chuỗi: sinh NPC 18 tuổi cùng nước, cùng nút. Tính cách giữ nguyên, chỉ đổi thân phận (p.tp).
   - Bắt giam (37 §1.3 CHỐT): thua lính tuần tra / quan lại / quân nhân khi thù với chính quyền khu ≥ CF.batTh → bị bắt, giải về nha môn,
     giam 2 ngày (thời gian trôi, không thao tác), ra ở trạng thái trọng thương; thù với chính quyền hạ về mức thấp. Treo thưởng: bước 4.
   - NPC kẹt trong bí cảnh khi cửa đóng: đang bị thương thì chết (như người chơi), không thì trọng thương (ghi để sau 2026-11-26).
   Số tạm ở VD.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const CF = {
    tho: [90, 120, 160, 220, 300], tho19: 200, lech: 8,
    tuoiLao: [56, 78], tuoiLon: [18, 50], tuoiMoi: 18, nacMoi: [1, 3], nam: 365,
    batTh: 30, giam: 30, thSauGiam: 5, batTp: ['quan_lai', 'quan_nhan']
  };
  const VD = window.VD = { CF };
  const ngam = () => !!(window.TG && TG.ngam);
  const h32 = (a, b) => { let x = (Math.imul(a ^ 0x9e3779b9, 2654435761) ^ Math.imul(b + 7, 1597334677)) >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  const daiN = n => n >= 16 ? 5 : n >= 12 ? 4 : n >= 8 ? 3 : n >= 5 ? 2 : 1;

  // ---- tuổi, thọ ----
  VD.dam = p => {
    if (p.sinh != null) return;
    const seed = window.NPC_SEED || 1, r = h32(p.id, seed), r2 = h32(p.id * 3 + 1, seed);
    p.thoLech = Math.round((r2 * 2 - 1) * CF.lech);
    const [a, b] = p.tuoi === 'lao' ? CF.tuoiLao : CF.tuoiLon;
    const tuoi = Math.min(a + Math.floor(r * (b - a + 1)), VD.tho(p) - 1);
    p.sinh = (S.ngay || 1) - tuoi * CF.nam - Math.floor(r2 * CF.nam);
  };
  VD.tho = p => CF.tho[daiN(p.nac || 1) - 1] + ((p.nac || 0) >= 19 ? CF.tho19 : 0) + (p.thoLech || 0);
  VD.tuoi = p => { VD.dam(p); return Math.floor((S.ngay - p.sinh) / CF.nam); };

  // ---- chết + kế vị ----
  const tinTL = (t, node, loai, ref) => { if (window.TL && TL.tao) TL.tao({ t, node, nong: 0.05, loai, ref, ncBiet: true }); };
  VD.chetGia = p => {
    const node = p.node; if (window.KT && KT.choChet) KT.choChet(p, 'gia'); else { p.chet = true; p.node = '__chet__'; }
    if (!ngam()) tinTL(`${p.ten} (${p.cv || ''}) qua đời, thọ ${VD.tuoi(p)} tuổi.`, node, 'chet_gia', p.id);
  };
  const cvList = k => (k && DATA.chuc_vu && DATA.chuc_vu[k]) || null;
  const qg = node => (NODE[node] || {}).quoc_gia;
  const songDuoc = o => o && !o.chet && !o.vo;
  const doiThanPhan = (o, cv, k) => { o.cv = cv; o.k = k; if (window.TCG && TCG.thanPhan) o.tp = TCG.thanPhan({ cv, k, vo: o.vo }); };
  // điền một chỗ trống { k, cv, node }: trả về chuỗi tên để ghi tin
  VD.dien = (slot, chuoi, sau) => {
    sau = sau || 0; chuoi = chuoi || [];
    const L = cvList(slot.k);
    // N11 (tranh_chuc.js): không tự đôn người lên — người mới vào chức thấp nhất, ghế trống để trong thế lực giành
    if (window.TCHUC && TCHUC.CF.bat && L && L.indexOf(slot.cv) >= 0 && L.indexOf(slot.cv) < L.length - 1) slot = Object.assign({}, slot, { cv: L[L.length - 1] });
    else if (L && L.indexOf(slot.cv) >= 0 && sau < 12) {   // chức không nằm trong thang của thế lực (Dân làng…): sinh người mới luôn
      const i = L.indexOf(slot.cv);
      let ung = null, cap = Infinity;
      NPCS.forEach(o => { if (!songDuoc(o) || o.k !== slot.k || (o.giam || 0) > S.ngay) return; const j = L.indexOf(o.cv); if (j <= i) return;
        const tot = !ung || j < cap || (j === cap && ((o.nac || 0) > (ung.nac || 0) || ((o.nac || 0) === (ung.nac || 0) && o.node === slot.node && ung.node !== slot.node)));
        if (tot) { ung = o; cap = j; } });
      if (ung) { const cu = { k: ung.k, cv: ung.cv, node: ung.node }; doiThanPhan(ung, slot.cv, slot.k); chuoi.push(`${ung.ten} lên ${slot.cv}`); return VD.dien(cu, chuoi, sau + 1); }
      // không còn cấp dưới: NPC tự do cùng nước
      const q = qg(slot.node); let tu = null;
      NPCS.forEach(o => { if (!songDuoc(o) || o.k || o.cv !== 'Dân làng' || qg(o.node) !== q || (o.giam || 0) > S.ngay) return;
        if (!tu || (o.nac || 0) > (tu.nac || 0) || ((o.nac || 0) === (tu.nac || 0) && o.node === slot.node)) tu = o; });
      if (tu) { const cu = { k: null, cv: tu.cv, node: tu.node }; doiThanPhan(tu, slot.cv, slot.k); chuoi.push(`${tu.ten} (dân tự do) nhận ${slot.cv}`); return VD.dien(cu, chuoi, sau + 1); }
    }
    const moi = VD.sinh(slot); if (moi) chuoi.push(`người mới ${moi.ten} (${moi.cv})`); return chuoi;   // tre_nho.js: đủ dân thì không sinh người thay
  };
  VD.sinh = slot => {
    const node = NODE[slot.node] ? slot.node : (NPCS.find(o => !o.chet && qg(o.node) === slot.qg) || {}).node || S.node;
    const used = window.TEN_USED || new Set(), rg = () => rK('vd_sinh', NPCS.length), vo = !!slot.vo   /* số theo ngày, không đụng dãy của người chơi */, cv = slot.cv || 'Dân làng', k = slot.k || null;
    const hs = window.TCG ? TCG.hoSo(TCG.thanPhan({ cv, k, vo }), rg) : { chinh: [], w: {} };
    const tuan = /Kỳ|Hộ|Binh|Võ|Bộ|Thị|Bổ|Vệ|Quân/.test(cv), nac = CF.nacMoi[0] + Math.floor(rg() * (CF.nacMoi[1] - CF.nacMoi[0] + 1));
    const p = { id: NPCS.length, ten: taoTen(rg, used, qg(node)), cv, k, node, vo, tinh: hs.chinh, tag_w: hs.w, tp: hs.tp, hc: 0, th: 0, bt: 0, biet: {},
      ap: { lam_viec: 0, tu_luyen: 0, di_cho: 0, tuan_tra: 0, nghi: 0, di_lai: 0 },
      nen: { lam_viec: 1.2, tu_luyen: vo ? 0.2 : 0.7 + rg() * 0.8, di_cho: 0.5 + rg() * 0.6, tuan_tra: tuan ? 1.3 : 0.2, nghi: 0.6, di_lai: vo ? 0.02 : 0.15 + rg() * 0.25 },
      hanh: '', c: 0, qua: 0, nac, tuoi: 'lon', sinh: S.ngay - CF.tuoiMoi * CF.nam, thoLech: Math.round((rg() * 2 - 1) * CF.lech), moi_ngay: S.ngay };
    NPCS.push(p); if (window.NpcCD) { NpcCD.gan(p); p.tuoi = 'lon'; }
    return p;
  };
  // mọi cái chết NPC đi qua KT.choChet → kế vị
  if (window.KT && KT.choChet) {
    const c0 = KT.choChet;
    KT.choChet = function (p) {
      if (!p || p.chet) return c0.apply(this, arguments);
      const slot = { k: p.k, cv: p.cv, node: p.node, vo: p.vo, qg: qg(p.node) };
      const r = c0.apply(this, arguments);
      try { const ch = VD.dien(slot); if (!ngam() && ch.length) { const t = `Sau cái chết của ${p.ten}: ${ch.join('; ')}.`; tinTL(t, slot.node, 'ke_vi', p.id); if (p.k) log(t, 'm'); } } catch (e) { console.error(e); }
      return r;
    };
  }
  // mỗi ngày: chết già
  if (typeof ngayQua === 'function') {
    const n0 = window.ngayQua;
    window.ngayQua = function () {
      const r = n0.apply(this, arguments);
      try { NPCS.forEach(p => { if (p.chet) return; VD.dam(p); if ((S.ngay - p.sinh) / CF.nam >= VD.tho(p)) VD.chetGia(p); }); } catch (e) { console.error(e); }
      return r;
    };
  }

  // ---- bắt giam người chơi (37 §1.3) ----
  const laQuan = p => CF.batTp.includes(p.tp) || p.hanh === 'tuan_tra' || p.hanh2 === 'tuan_tra';
  VD.batDuoc = p => { if (!p || !p.k || !laQuan(p)) return false; const q = S.qh[p.k]; return !!q && (q.th || 0) >= CF.batTh; };
  VD.bat = (p, k) => {   // k: thế lực ra lệnh bắt (mặc định thế lực của người bắt; thợ săn treo thưởng truyền vào — he/nhiem_vu.js)
    k = k || p.k; const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; S.vua_bat = S.ngay;
    if (window.TT) TT.nang(`bị ${p.ten} bắt`, 1);
    let ddLao = null; try { ddLao = (ddKhu().dia_diem || []).find(d => /(nha_lao|nha_mon)/.test(d.id) || /(nha_lao|nha_mon)/.test(d.dong_vai || '')); } catch (e) { }
    const noi = ddLao ? ddLao.ten : 'nha môn';
    if (!ngam()) log(`Bạn gục trước ${p.ten} (${p.cv}) và bị trói giải về ${noi}. Bị giam ${soThang(CF.giam)} tháng.`, 'b');
    S.npc = null; S.chan = null; S.ay = null; if (ddLao) S.dd = ddLao.id;
    S.giam_den = S.ngay + CF.giam;   // đang bị giam (người dùng chốt 2026-12-22): trong lúc giam không ai tìm tới, ra tay, đòi nợ, hẹn (an_y, tim_den, truy_sat, the_luc_them, nhiem_vu, ta_dao, bi_canh, hen)
    ngayQua(CF.giam);
    delete S.giam_den;
    q.th = Math.min(q.th, CF.thSauGiam);
    if (typeof themViec === 'function') themViec({ ma: 'bi_giam', mo_ta: `bị ${typeof FACT === 'function' ? FACT(k) : k} giam ${soThang(CF.giam)} tháng`, cuc: null, k, ten_ev: '' });
    if (!ngam()) { log(`Mãn hạn giam: bạn được thả, còn trọng thương. Nợ cũ với ${typeof FACT === 'function' ? FACT(k) : k} coi như đã trả (thù hận còn ${q.th}).`, 'a'); if (window.TL) TL.tao({ t: `Có kẻ bị ${p.ten} bắt giải về ${noi}.`, node: S.node, nong: 0.05, loai: 'bi_giam', ref: p.id, ncBiet: true }); }
  };
  if (window.KT && KT.thua) { const t0 = KT.thua; KT.thua = function (p) { if (VD.batDuoc(p)) return VD.bat(p); return t0.apply(this, arguments); }; }

  // ---- NPC kẹt bí cảnh: đang bị thương thì chết ----
  VD.ketBiCanh = p => { if ((p.bt || 0) > 0 && window.KT && KT.choChet) { KT.choChet(p, 'bi_canh'); return true; } p.bt = Math.max(p.bt || 0, 7); return false; };
})();
