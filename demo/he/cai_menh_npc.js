/* cai_menh_npc.js — CMN, bước 6.9 (the_gioi/182 §3.7–3.9, đợt Đ4): NPC qua một đại cảnh giới cũng được ba thẻ cải mệnh và tự chọn một.
   - Thẻ gieo bằng CM.gieo (cùng luật, cùng tỉ lệ với người chơi, theo căn cơ của NPC). Chọn bằng CN (hành động cm_chon): lợi suc_tran (mạnh lên khi giao đấu), th_tien_do (tiến nhanh hơn), lay_duoc (bạc).
   - Lợi chỉ tính phần thêm so với bản đang có và phần còn lại sau khi bị trần cắt.
   - Khi nào xét: lúc NPC lên nấc (tu_hanh.js lenNpc), cuối mỗi tháng (đường lên nấc khác, người mới sinh, người đứng đầu mới), lúc vào ván mới, và một lần khi nạp bản lưu cũ (cờ S.cmV).
   - Tác dụng: hệ số sức NPC (TRAN.hsNpc, tran.js) khi NPC đánh nhau; dòng chỉ số tĩnh vào địch có tên trong trận với người chơi (chien.js taDich); ngộ tính, mài bình cảnh, lĩnh hội, dễ chữa thương.
     Chưa có tác dụng với NPC: nghề đan / rèn (NPC không có phép thành bại), mị lực, tâm lực, thức hải, tắc nghẽn, trần dược.
   - Bất khuất (b01): cứu gục một lần mỗi trận có ý giết (TRAN.cuuGuc).
   Lưu: p.cm = "1a01t.3b02h" (ranh + mã + bậc: t thường, h hiếm, q quý). Tắt: ?cm=0. Nạp sau van_moi.js.
   MỌI SỐ LÀ TẠM: cai_menh.json «npc» (hệ số), «uoc» (ước lợi của món C). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.CM || !window.TRAN) return;
  const D = CM.CF, MON = CM.MON, CHU = 'thq', CMN = window.CMN = { dem: {} }, nho = new Map(), RONG = [];
  const dem = k => { CMN.dem[k] = (CMN.dem[k] || 0) + 1; };

  // ---- đọc ----
  CMN.ds = p => {
    if (!CM.bat || !p || !p.cm) return RONG; let o = nho.get(p.cm); if (o) return o;
    o = p.cm.split('.').map(x => ({ r: +x[0], ma: x.slice(1, -1), bac: CHU.indexOf(x.slice(-1)) })).filter(x => MON[x.ma] && x.bac >= 0); nho.set(p.cm, o); return o;
  };
  const viet = ds => ds.map(x => x.r + x.ma + CHU[x.bac]).join('.');
  // hệ số sức của một món (182 §3.5); quý không ghi riêng thì hiếm + npc_quy_them
  CMN.hs = (ma, bac) => { const n = MON[ma].npc; return !n ? 1 : n[bac] != null ? n[bac] : bac === 2 && n[1] != null ? n[1] + D.npc_quy_them : 1; };
  const giaTri = x => { const m = MON[x.ma], o = {}; for (const k of Object.keys(m.gia || {}).concat(Object.keys(m.cho || {}))) o[k] = CM.gia(m, k, x.bac, x.r); return o; };
  const muc = x => ({ he: 'cm', hs: CMN.hs(x.ma, x.bac), v: x.v || (x.v = giaTri(x)), ma: x.ma });
  TRAN.dangKyNpc('cm', (p, o) => CMN.ds(p).filter(x => !(o && o.trongGt && x.ma === 'b01')).map(muc));
  TRAN.dangKyCuu('cm', 1, p => { const x = CMN.ds(p).find(y => y.ma === 'b01'); return x ? { con: CM.gia(MON.b01, 'con_mau', x.bac, x.r) } : null; });

  // ---- cân nhắc ----
  const boThem = (ds, x) => ds.filter(y => y.ma !== x.ma).concat([x]);
  // lợi của một thẻ với NPC này: { suc, kieu, pt, g }
  CMN.ctx = function (p, x) {
    const m = MON[x.ma], ds = CMN.ds(p), cu = ds.find(y => y.ma === x.ma), pb = window.PBN ? PBN.muc(p) : [];
    const suc = (TRAN.nhanMuc(boThem(ds, x).map(muc).concat(pb)) / TRAN.nhanMuc(ds.map(muc).concat(pb)) - 1) * 100, c = { suc, kieu: m.kieu, pt: 0, g: 0, khoa: x.r + x.ma + x.bac };
    const u = m.uoc; if (!u) return c;
    const lay = b => { const v = u.v[b] != null ? u.v[b] : u.v[1] * D.quy_he; return v; }, them = lay(x.bac) - (cu ? lay(cu.bac) : 0);
    if (u.loai === 'pt') c.pt = them; else if (u.loai === 'suc') c.suc += them;
    else if (u.loai === 'g' && (!u.nghe || (window.NGHE && NGHE.bac(p, u.nghe) > 0))) c.g = them / 100 * 12 * CN.L(p) * (window.CHH && CHH.co(p, 'lam_giau') ? 1.3 : 1);
    return c;
  };
  CMN.chon = function (p, the) {
    const ban = the.map((x, i) => { const k = CN.xet(p, 'cm_chon', CMN.ctx(p, x)); return { id: i, diem: k.diem }; }), c = CN.chon(ban); return c ? the[c.id] : the[0];
  };

  // ---- qua ranh ----
  CMN.canXet = p => { if (!(p.nac > D.ranh[0])) return false; const ds = CMN.ds(p), r0 = ds.reduce((a, x) => Math.max(a, x.r), 0); return D.ranh.some((n, i) => i + 1 > r0 && p.nac > n); };
  CMN.xet = function (p) {
    if (!CM.bat || !p || p.vo || p.chet || !CMN.canXet(p)) return 0; let ds = CMN.ds(p).slice(), so = 0; const r0 = ds.reduce((a, x) => Math.max(a, x.r), 0);
    D.ranh.forEach((n, i) => {
      const r = i + 1; if (r <= r0 || p.nac <= n) return;
      const co = {}; ds.forEach(x => { co[x.ma] = x.bac; }); const c = CM.canCo(p, r), the = ['A', 'B', 'C'].map(l => CM.gieo(p, r, l, 0, c, co)).filter(Boolean).map(t => ({ r, ma: t.ma, bac: t.bac })); if (!the.length) return;
      const x = CMN.chon(p, the), cu = ds.find(y => y.ma === x.ma), m = MON[x.ma];
      if (m.gia && m.gia.ngo) { const v = CM.gia(m, 'ngo', x.bac, r) - (cu ? CM.gia(m, 'ngo', cu.bac, cu.r) : 0); if (p.ngo == null) NHQ.dam(p); p.ngo = Math.min(TUH.CF.ngoMax, (p.ngo == null ? 50 : p.ngo) + v); }   // cộng một lần, như lên đại cảnh giới
      ds = boThem(ds, x); p.cm = viet(ds); so++; dem('chon'); dem('loai_' + m.loai);
    });
    return so;
  };
  CMN.quet = () => { if (CM.bat) for (const p of NPCS) if (p && !p.vo && !p.chet) CMN.xet(p); };
  if (!CM.bat) return;

  // ---- móc ----
  const thu = f => { try { f(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } };
  if (window.VAN && VAN.vao) { const v0 = VAN.vao; VAN.vao = function () { const r = v0.apply(this, arguments); S.cmV = 1; thu(CMN.quet); return r; }; }
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments); thu(CMN.quet); return r; };
  CMN.bu = () => { if (S.cmV) return; S.cmV = 1; thu(CMN.quet); };   // luu.js gọi lúc nạp: bản lưu trước bước 6.9
})();
