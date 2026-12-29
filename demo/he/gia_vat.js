/* GV — N9a (the_gioi/126 C4 + 129): giá + kho nút + định giá theo nhu cầu / độ quý; cổng lợi–hại cho CHIA vật (đoàn) và CƯỚP vật (tranh_doat). Tắt: ?gv=0. Số đều tạm.
   - Kho nút S.kho[nút][mãNL] = số: mỗi tháng sinh từ điểm tài nguyên (TN.diem) + dược điếm (TN.dd) tại nút, hiếm thì ít, kỳ trân KHÔNG ra chợ (chỉ bí cảnh / cơ duyên / săn).
   - Giá chợ tại nút = giá KTE (BASE × hệ số hiếm) × thang cung–cầu theo kho: kho 0 → ×2, kho khoRef → ×1, đầy → ×giaMin. NPC mua = trừ kho, bạc CHÌM (chưa có người bán nhận; chậu tiêu của N4).
   - Giá trị với một người = giá × (1 + Σ nhu cầu): GV.nhuCau là danh sách hàm (p, mã) → số ≥ 0; N9b thêm "kẹt bình cảnh".
   - Chia vật đoàn (GV.chia) và cướp (GV.cuop): lợi so với hại (thù, sức đồng đoàn / người giữ, tiếng xấu, bạn của người giữ), tính cách lệch cân. Không dùng xúc xắc ở cổng. */
(function () {
  'use strict';
  if (!window.TN || !window.KTE || !window.NHO || !window.TH || typeof NPCS === 'undefined') return;
  const CF = { bat: !/[?&]gv=0(&|$)/.test(location.search), sinh: 0.9, diem: 0.8, hiem: { pho_thong: 1, it_gap: 0.5, hiem: 0.12, ky_tran: 0 }, khoMax: 8, khoRef: 3, giaMin: 0.6, giaMax: 2.5,
    thuongHai: 0.3, thuHai: 0.25, tiengHai: 0.3, banHai: 0.12, giaMacDinh: 40, cauHeal: 0.5 };
  const GV = window.GV = { CF, dem: {}, nhuCau: [] };
  // bạc chìm cộng dồn: giữ trong S (lưu / nạp, TG.chup mang theo) vì nv_canh lấy phần tăng làm quỹ việc công; trước để ngoài S nên ván tải lệch ván chạy thẳng (ca luu3, 2026-12-22)
  Object.defineProperty(GV, 'chim', { get: () => S.gv_chim || 0, set: v => { S.gv_chim = v; }, enumerable: true });
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const dem = k => { GV.dem[k] = (GV.dem[k] || 0) + 1; };
  const { tg, bd, luong } = NHO, sm = p => XH.sm(p);
  const kho = () => S.kho || (S.kho = {});
  const NL = TN.nl, HS = (window.DATA_HE && DATA_HE.gia && DATA_HE.gia.HE_SO) || {};
  const loaiGia = n => 'nguyen_lieu_' + n.h;
  GV.goc = id => { const n = NL[id]; if (!n) return 0; return KTE.gia(HS[loaiGia(n)] != null ? loaiGia(n) : 'nguyen_lieu_pho_thong', n.d); };   // giá gốc chưa tính cung–cầu
  GV.gia = (id, node) => { const g = GV.goc(id); if (!g) return 0; const so = ((kho()[node] || {})[id]) || 0; return Math.max(1, Math.round(g * cl(Math.sqrt((CF.khoRef + 1) / (so + 1)), CF.giaMin, CF.giaMax) * (window.CSN ? CSN.heGia(node) : 1))); };
  // giá một vật trong bảo (S.bau / p.bau): công pháp theo dải, vật theo tên (nguyên liệu), còn lại giá mặc định theo lương
  GV.giaBau = (b, p) => {
    if (b && b.kn && window.KN && KN.get(b.kn)) { const k = KN.get(b.kn); return KTE.gia('cong_phap', dai(k.nac_bat_dau || 1)) * (k.pham === 'than' ? 3 : 1); }
    if (window.PBN && PBN.la(b)) { const m = PB.MON[b.ten], g = KTE.gia('phap_bao' + (m.ht ? '_ho_than' : ''), m.dai, b.mau); return g; }
    if (b && b.q && window.VQ) return VQ.gia(b);
    const id = b && Object.keys(NL).find(i => NL[i].t === b.ten); if (id) return GV.goc(id) * (b.so || 1);
    return CF.giaMacDinh * luong(p || { nac: 1 });
  };
  GV.giaTri = (g, p, id) => g * (1 + GV.nhuCau.reduce((s, f) => s + Math.max(0, f(p, id) || 0), 0));
  GV.nhuCau.push((p, id) => (p.bt > 0 && id && NL[id] && NL[id].g === 'duoc_lieu') ? CF.cauHeal : 0);
  // tháng: sinh kho
  const rb = (...a) => RNG.bam(['gv'].concat(a).join('|'));
  GV.sinhThang = () => {
    const t = TH.idx(), K = kho(); if (window.CHD) CHD.don();
    const them = (node, id, x, tag) => { const n = NL[id], mx = window.CHD ? CHD.max(node, id) : CF.khoMax; if (!n || (!mx && !window.KC)) return; x *= CF.hiem[n.h] != null ? CF.hiem[n.h] : 0; if (window.KC && KC.heDan) x *= KC.heDan(id); if (!(x > 0)) return; const L = window.LO ? LO.so(id) : 1, u = Math.floor(x * L + rb(node, id, t, tag)) / L; if (!u) return;
      const o = K[node] || (K[node] = {}), moi = (o[id] || 0) + u; if (window.KC && moi > mx) KC.vao(id, mx ? moi - mx : u, node); if (mx) o[id] = Math.min(mx, moi); };
    TN.diem.forEach(d => (d.nl || []).forEach(([id, w]) => them(d.n, id, d.q * w * CF.sinh, d.id)));
    (TN.dd || []).forEach(d => (d.nl || []).forEach(([id, w]) => them(d.n, id, (d.ns || 0.5) * w * CF.diem * 3, 'dd')));
  };
  // NPC mua (N9b dùng): trừ kho + bạc, vào p.tui; trả số mua được
  GV.mua = (p, id, so, node, phu) => {
    node = node || p.node; const o = kho()[node], co = o && o[id] || 0; if (!(co > 1e-6) || !NL[id]) return 0; let n = 0;
    const can = Math.min(so || 1, co);   // mua đúng số cần, lẻ tới món
    while (can - n > 1e-6) { const t = Math.min(1, can - n), g = Math.round(GV.gia(id, node) * (phu || 1) * t * 100) / 100; if ((p.bac || 0) < g + (window.GC ? GC.giu(p) : 0)) break; p.bac -= g; if (window.QT) QT.thu(node, g); else GV.chim += g; o[id] -= t; p.tui = p.tui || {}; p.tui[NL[id].t] = (p.tui[NL[id].t] || 0) + t; n += t; }
    if (o && !(o[id] > 1e-6)) delete o[id]; if (n) dem('mua'); return n;
  };
  GV.idTheoTen = ten => Object.keys(NL).find(i => NL[i].t === ten) || null;
  // ---- chia vật đoàn: giữ chia đủ / chia thiếu (trả theo bạc có) / ăn chặn ----
  GV.chia = (p, kia, gia) => {
    const k = kia.length, phan = gia / (k + 1), can = Math.floor(phan) * k, tham = tg(p, 'tham', 'ta_ac', 'co_hoi'), nghia = tg(p, 'trong_nghia', 'chinh_truc', 'nhan_tu');
    const loi = phan * k * (0.6 + 0.8 * tham);
    let hai = 0; kia.forEach(q => { const s = sm(q), t = s / (s + sm(p)); hai += phan * (0.4 + 0.8 * t) * (1 + (bd(q, p) || { a: 0 }).a / 100); });
    hai = hai * (0.5 + 0.9 * nghia + 0.3) + gia * CF.tiengHai * (0.3 + nghia);
    if (loi <= hai) return (p.bac || 0) >= can ? { kieu: 'chia', tra: Math.floor(phan), loi, hai } : { kieu: 'chia_thieu', tra: Math.floor((p.bac || 0) / k), loi, hai };
    return { kieu: 'an_chan', tra: 0, loi, hai };
  };
  // ---- cướp: NPC p nhắm vật (giá g, nhu cầu theo p) đang giữ bởi h ----
  GV.cuop = (p, h, v) => {
    const g = v.reduce((s, b) => s + GV.giaBau(b, p), 0), gt = GV.giaTri(g, p, null), sp = sm(p), sh = window.UL ? UL.sm(p, h) : sm(h), P = window.ATG ? ATG.pNghi(p, h) : sp / (sp + sh * 1.15);
    const tham = tg(p, 'tham', 'hieu_thang', 'ham_vo'), nghia = tg(p, 'trong_nghia', 'chinh_truc', 'nhan_tu');
    let ban = 0; NPCS.forEach(q => { if (q === h || q === p || q.chet || q.vo || q.node !== h.node) return; if ((bd(q, h) || { a: 0 }).a >= 50 && (bd(q, p) || { a: 0 }).a < 50) ban++; });
    const loi = gt * P * (0.6 + 0.9 * tham);
    const hai = (1 - P) * g * CF.thuongHai * 3 + g * CF.thuHai * P + g * CF.tiengHai * (0.3 + nghia) * P + g * CF.banHai * ban;
    return { ok: loi > hai, loi, hai, P };
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () { if (CF.bat) { try { GV.sinhThang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return t0.apply(this, arguments); };
})();
