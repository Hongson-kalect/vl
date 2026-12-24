/* HL — bước 4.4c (người dùng 2026-12-24): chỗ hái lẻ theo địa hình ở ô ngoài đường, và việc ở các điểm địa hình 7a (the_gioi/162). Cần DIO nên chỉ có ở ?dd=1; phần 7a cần OCH. Tắt: ?hl=0. Chữ: khoá hl.*
   A. Hái lẻ. Ô nào có, có món gì: tính từ hạt ván + số ô, không lưu. Chỉ lưu ô đã hái và tháng hái (S.hl.o), quá CF.moc tháng thì mọc lại và bị dọn khỏi bản lưu.
      Món: chỉ món phổ thông mà các điểm tài nguyên Đại Dực có sẵn (TN), bậc theo dải nền của vùng (DN). Thấy khi ô đang trong tầm nhìn. NPC không hái lẻ: mỗi tháng phải xét ô quanh vài trăm người,
      mà NPC chỉ đi trên nút – cạnh; phần hái của họ đã nằm ở điểm tài nguyên (TNKT).
   B. Điểm 7a: mỗi loại một việc, dùng hệ sẵn có (KN.tu, DP.hanhDong, HT.chuDong, túi đồ), mỗi điểm có hạn lượt mỗi tháng (S.hl.v). Suối nóng giữ việc ngâm cũ (o_chua.js).
     HL.tai(o)   → { o, id, n: số món, d: bậc, kieu } hoặc null (kể cả khi đã hái)      HL.cho(o) → còn mấy tháng mới mọc lại, 0 = hái được
     HL.thay(o)  người chơi thấy, còn hái được      HL.hai() hái ở ô đang đứng → { ok, t }      HL.off(x) lý do chưa hái được
     HL.viec7a(x) → [{ k, gio, nhan, off, lam, tai: 1 }] cho OCH.viec / OCH.lam (tai: làm ngay tại ô, không trừ giờ đi vì việc này không có ở nút)
   Mọi số TẠM. */
(function () {
  'use strict';
  const OBD = window.OBD, DIO = window.DIO;
  if (!OBD || !DIO || !window.TN || !window.LOI || !window.RNG || typeof S === 'undefined' || /[?&]hl=0(&|$)/.test(location.search)) return;
  const HL = window.HL = {}, CF = HL.CF = {
    gio: 1, moc: 6,                    // hái một chỗ: 1 giờ; 6 tháng mới mọc lại (tạm)
    cao: 0.25, thap: 0.35, hai: 0.2,   // khả năng là món bậc cao nhất của vùng, là món bậc 1 (vùng nào cũng mọc, để người mới có cái hái), còn lại là bậc thấp nhất của vùng; khả năng được 2 món thay vì 1 (tạm)
    // khả năng một ô có chỗ hái, phần là khoáng (còn lại là cây thuốc), hành ưu tiên (tạm)
    dia: {
      rung: [0.1, 0, ['moc']], rung_ram: [0.12, 0, ['moc', 'tho']], nui: [0.1, 0.5, ['tho', 'hoa']], dam_lay: [0.1, 0, ['thuy', 'tho']], nui_lua: [0.08, 0.6, ['hoa']],
      thao_nguyen: [0.04, 0, ['moc', 'tho']], dong_bang: [0.03, 0, ['moc', 'tho']], oc_dao: [0.06, 0, ['thuy', 'moc']], hoang_mac: [0.04, 1, []], sa_mac: [0.03, 1, []],
    },
    nuoc: [0.08, 0, ['thuy', 'moc']],  // ô có sông, không phải rừng núi (tạm)
    // ----- việc ở điểm 7a: gio, luot mỗi tháng, he = nhân thêm vào phần luyện (tạm) -----
    viec: {
      han_dam: { gio: 3, luot: 3, he: 1.1 }, dia_hoa: { gio: 3, luot: 3, he: 1.1 },   // công pháp hợp kình: đã sẵn ×1,5 của «nơi hợp» (KN.tu)
      thac: { gio: 3, luot: 3, he: 1.25 },                                            // võ kĩ
      linh_moc: { gio: 3, luot: 3, he: 1.25 },                                        // lĩnh hội, không có gì đang lĩnh hội thì ngộ môn đang chú tâm
      linh_tho: { gio: 3, luot: 1, n: [2, 3], truot: 0.1, mau: 0.08 },                // leo vách tìm dược liệu: trượt chân mất 8 % khí huyết
      mo: { gio: 4, luot: 1, n: [3, 5] },                                             // đào vỉa lộ thiên
    },
    quang: { 'Mỏ đồng Kim Đài': 'NL-K002', 'Mỏ sắt Thạch Hành': 'NL-K001', 'Mỏ đá Tùng Trung': 'NL-K003' },   // vỉa nào ra món nấy (món có sẵn)
  };
  const t = (k, b) => LOI.t('hl.' + k, b), idx = () => TH.idx(), NL = TN.nl, ngam = () => !!(window.TG && TG.ngam);
  const hat = () => window.NPC_SEED || 1, bam = (...k) => RNG.bam(['hl', hat()].concat(k).join('|'));

  // ---------- A. chỗ hái lẻ ----------
  let CO = null;   // món phổ thông có ở các điểm tài nguyên trong lưới: nhóm → bậc → [mã]
  const coSan = () => { if (CO) return CO; const g = { duoc_lieu: {}, khoang: {} }, da = new Set(); for (const p of TN.diem) { if (OBD.nut(p.n) == null) continue; for (const [id] of p.nl) { const n = NL[id]; if (!n || da.has(id) || n.h !== 'pho_thong' || !g[n.g]) continue; da.add(id); (g[n.g][n.d] = g[n.g][n.d] || []).push(id); } } for (const x of Object.values(g)) for (const l of Object.values(x)) l.sort(); return CO = g; };
  const GAN = new Map(), daiO = o => {   // [bậc thấp, bậc cao] của vùng quanh ô: dải nền của nơi gần nhất
    let r = GAN.get(o); if (!r) { let d0 = 1e9, d = null; for (const n of DATA.ban_do.nut) { const i = OBD.nut(n.id), v = i != null && window.DN && DN.cua(n.id); if (!v) continue; const x = OBD.xa(i, o); if (x < d0) { d0 = x; d = v; } } GAN.set(o, r = d ? [dai(d[0]), dai(d[1])] : [1, 1]); } return r; };
  const mon = (g, d, he, u) => { const G = coSan()[g]; for (; d >= 1; d--) { const l = G[d]; if (!l) continue; const h = l.filter(id => he.includes(NL[id].e)), c = h.length ? h : l; return c[Math.floor(u * c.length)]; } return null; };
  const bac = (o, a, b) => { const u = bam('d', o); return u < CF.cao ? b : u < CF.cao + CF.thap ? 1 : a; };
  let NHO = { k: '' }; const dat = o => {
    const d = OBD.dia(o); if (!d || d.id === 'ho' || OBD.nutO(o) || OBD.duong(o).length || (OBD.tranh && OBD.tranh(o))) return null;
    let c = CF.dia[d.id]; if (d.nuoc && (!c || c[0] < CF.nuoc[0])) c = CF.nuoc; if (!c || bam('co', o) >= c[0]) return null;
    const [a, b] = daiO(o), g = bam('g', o) < c[1] ? 'khoang' : 'duoc_lieu', id = mon(g, bac(o, a, b), c[2], bam('m', o)); if (!id) return null;
    return { o, id, d: NL[id].d, n: bam('n', o) < CF.hai ? 2 : 1, kieu: g };
  };
  HL.tai = o => { const k = hat() + '|' + OBD.ver; if (NHO.k !== k) NHO = { k, m: new Map() }; if (!NHO.m.has(o)) NHO.m.set(o, dat(o)); const x = NHO.m.get(o); return x && window.OCH && OCH.tai1(o) ? null : x; };   // cửa bí cảnh mở trúng ô thì nhường
  HL.cho = o => { const v = S.hl && S.hl.o && S.hl.o[o]; return v == null ? 0 : Math.max(0, v + CF.moc - idx()); };
  HL.thay = o => DIO.lop()[o] === 2 && !!HL.tai(o) && !HL.cho(o);
  const so = () => { const h = S.hl || (S.hl = {}); h.o = h.o || {}; h.v = h.v || {}; return h; };
  const don = () => { const h = so(), m = idx(); for (const k in h.o) if (m - h.o[k] >= CF.moc) delete h.o[k]; for (const k in h.v) if (h.v[k][0] !== m) delete h.v[k]; };
  HL.don = don;
  const tl = g => Math.max(1, Math.round(TH.chi(g))), thieu = g => (TH.du(g) ? '' : LOI.t('och.thieu', { can: tl(g), con: Math.floor(S.tam) }));
  HL.tl = () => tl(CF.gio); HL.ten = x => NL[x.id].t;
  HL.off = x => (x.d > dai(S.nac) ? t('cao', { bac: x.d }) : thieu(CF.gio));
  HL.hai = () => {
    const kh = DIO.chan(); if (kh) return { t: kh }; const o = DIO.o(), x = DIO.ngoai() && !ngam() && HL.thay(o) ? HL.tai(o) : null; if (!x) return { t: t('khong') };
    const f = HL.off(x); if (f) return { t: f }; S.tam = Math.max(0, S.tam - TH.chi(CF.gio)); don(); S.hl.o[o] = idx(); const c = t('duoc', { mon: HL.ten(x), n: x.n }); themVat(HL.ten(x), x.n, (NL[x.id].m || ['trang'])[0]); log(c, 'g'); TH.dongBo(); if (typeof render === 'function') render(); return { ok: true, t: c };
  };

  // ---------- B. việc ở điểm 7a ----------
  let dang = null, he = 1;   // chỉ khác không trong lúc đang chạy một việc 7a
  const hanh = x => { for (const l of Object.values((window.DD_DIA_HINH && DD_DIA_HINH.diem) || {})) for (const v of l) if (v.ten === x.v.ten) return v.hanh; return null; };
  const hop = (k, loai, h) => {   // cùng cách xét «hợp nơi» theo kình của KN.hopNoi: kình của các hệ hợp nơi này (BCP.HE_NOI) hoặc hành của điểm
    const kk = KN.kinh(k), KC = DATA_HE.ky_nang_khung.kinh_cua || {}; if (!kk || kk === 'trung') return false; const H = (window.BCP && BCP.HE_NOI) || {};
    return Object.keys(H).some(e => H[e].includes(loai) && KC[e] === kk) || (!!h && KC[h] === kk);
  };
  if (window.KN) { const h0 = KN.hopNoi, l0 = KN.hsLinh; KN.hopNoi = function (k) { return dang ? hop(k, dang.loai, dang.hanh) : h0.apply(this, arguments); }; KN.hsLinh = function () { return l0.apply(this, arguments) * he; }; }
  if (window.HT) { const h0 = HT.tocHoc; HT.tocHoc = function () { return h0.apply(this, arguments) * he; }; }
  if (window.BCP && BCP.hopNoi) { const h0 = BCP.hopNoi; BCP.hopNoi = function (k) { return h0.apply(this, arguments) || !!(dang && (BCP.HE_NOI[k.nguyen_to] || []).includes(dang.loai)); }; }
  const luyenDuoc = (id, loai) => { const k = KN.get(id), s = (S.kn || {})[id]; if (!k || !s || s.tang >= k.so_tang || KN.thieuCs(k, s.tang + 1).length) return false; const r = window.BCP && BCP.xet(S, id); return !(r && r.day && !r.du) || (r.loai === 'noi' && !r.tl && (BCP.HE_NOI[k.nguyen_to] || []).includes(loai)); };   // kẹt bình cảnh loại «luyện ở nơi hợp» thì tới đây để tích đủ ngày
  const monDo = (f, loai) => [...new Set([S.kn_tu].concat(S.kn_van || [], Object.keys(S.kn || {})))].find(id => id && luyenDuoc(id, loai) && f(KN.get(id))) || null;   // môn đang chú tâm trước, rồi môn đang vận
  // luyện như ở võ quán (cùng giờ, cùng phần tu vi), khác ở chỗ hợp nơi và hệ số
  const luyen = (x, C, id, cach, hd) => () => {
    dang = { loai: x.v.loai, hanh: hanh(x) }; he = C.he; const tr = { tam: S.tam }, d = { id: '7a_' + x.v.loai, ten: x.v.ten, nhom: 'tu' };
    try { KN.tu(id, C.gio, cach, d.id); if (window.DP && DP.hanhDong) { DP._truoc = tr; try { DP.hanhDong(hd, d); } finally { DP._truoc = null; } } } finally { dang = null; he = 1; }
  };
  const cachHop = k => (['tinh_toa', 'luyen_tap'].find(c => (k.hinh_thuc_tu_luyen || []).includes(c)) || 'tinh_toa');
  const nhat = (id, n) => { themVat(NL[id].t, n, (NL[id].m || ['trang'])[0]); log(t('duoc', { mon: NL[id].t, n }), 'g'); };
  const rut = (x, C) => C.n[0] + Math.floor(bam('sl', x.id, idx()) * (C.n[1] - C.n[0] + 1));
  const VIEC = {
    han_dam: (x, C) => { const id = monDo(k => k.loai !== 'vo_ki' && hop(k, x.v.loai, hanh(x)), x.v.loai); return id ? { nhan: t('v.tu', { mon: KN.get(id).ten }), lam: luyen(x, C, id, cachHop(KN.get(id)), 'luyen') } : { nhan: t('v.tu_trong'), off: t('khong_hop') }; },
    thac: (x, C) => { const id = monDo(k => k.loai === 'vo_ki'); return id ? { nhan: t('v.vo', { mon: KN.get(id).ten }), lam: luyen(x, C, id, 'luyen_tap', 'tap') } : { nhan: t('v.vo_trong'), off: t('khong_vo') }; },
    linh_moc: (x, C) => {
      const cho = Object.keys(S.kn_hoc || {})[0]; if (cho && window.HT) return { nhan: t('v.linh', { mon: KN.get(cho).ten }), lam: () => { he = C.he; try { HT.chuDong(C.gio); } finally { he = 1; } } };
      const id = monDo(k => k.loai !== 'vo_ki', x.v.loai); return id ? { nhan: t('v.ngo', { mon: KN.get(id).ten }), lam: luyen(x, C, id, cachHop(KN.get(id)), 'luyen') } : { nhan: t('v.linh_trong'), off: t('khong_linh') };
    },
    linh_tho: (x, C) => ({ nhan: t('v.leo'), off: S.hp < mx('khi_huyet') * 0.5 ? t('yeu') : '', lam: () => {
      if (bam('truot', x.id, idx()) < C.truot) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * C.mau)); log(t('truot', { pt: Math.round(C.mau * 100) }), 'b'); }
      const b = Math.min(dai(S.nac), daiO(x.o)[1]), m = mon('duoc_lieu', b, ['tho', 'moc'], bam('leo', x.id, idx())); if (m) nhat(m, rut(x, C)); } }),
    mo: (x, C) => ({ nhan: t('v.dao', { mon: NL[CF.quang[x.v.ten] || 'NL-K001'].t }), lam: () => nhat(CF.quang[x.v.ten] || 'NL-K001', rut(x, C)) }),
  };
  VIEC.dia_hoa = VIEC.han_dam;
  const da = x => { const v = S.hl && S.hl.v && S.hl.v[x.id]; return v && v[0] === idx() ? v[1] : 0; };
  HL.viec7a = x => {
    const C = CF.viec[x.v.loai], f = VIEC[x.v.loai]; if (!C || !f || !window.KN) return []; const v = f(x, C), con = C.luot - da(x);
    return [{ k: 'hl_' + x.v.loai, gio: C.gio, dd: 'hub', tai: 1, nhan: v.nhan, off: con > 0 ? v.off || '' : t('het_luot'), lam: () => { S.tam = Math.max(0, S.tam - TH.chi(C.gio)); don(); S.hl.v[x.id] = [idx(), da(x) + 1]; v.lam(); } }];
  };
  HL.moTa7a = x => { const C = CF.viec[x.v.loai]; return C ? [{ t: t('7a.' + x.v.loai) + ' ' + t('luot', { con: Math.max(0, C.luot - da(x)) }) }] : []; };
  (window.QUEN = window.QUEN || []).push(() => { NHO = { k: '' }; GAN.clear(); CO = null; });
})();
