/* MB — màu theo từng bản công pháp (the_gioi/189, người dùng chốt 2026-12-24). Nạp sau than_cong.js. Tắt: ?mb=0. MỌI SỐ TẠM (CF).
   - Hai trục: PHẨM theo tên công pháp (hạ, trung, thượng, cực, thần) định khung uy lực và loại món ngộ; MÀU theo từng bản chép (trắng, xanh, tím, vàng, đỏ) là độ trọn vẹn của bản đó.
   - Màu nhân uy lực (chiêu và bị động) ×0,9…×1,1, nhân giá sách và số món ngộ. Không đổi tốc độ tu, thức hải, điểm lĩnh hội. Thần công chỉ có bản đỏ.
   - Màu ghi ở bản ghi kĩ năng: rec.m (0–4), cả lúc đang lĩnh hội (S.kn_hoc[id].m, p.hoc.m). Thiếu rec.m (ván cũ, NPC lúc tạo): người chơi là tím (×1, như trước), NPC suy từ hạt ván nên không cần lưu.
   - Nơi bán giữ một bản mỗi cuốn, sáu tháng thay một lần; tàng thư của môn giữ một bản cố định; học từ người thì được đúng màu của người đó.
   - Có bản tốt hơn thì nâng màu, giữ nguyên tầng, chỉ trả phần giá chênh giữa hai màu. NPC học của thầy nếu thầy có bản tốt hơn; muốn mua thì tự cân nhắc (CN 'mb_nang'). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.KN || !window.NHQ || !window.BT1 || !window.TH || !window.LOI || /[?&]mb=0(&|$)/.test(location.search)) return;
  const MB = window.MB = { dem: {} }, M = MB.M = ['trang', 'xanh', 'tim', 'vang', 'do'];
  const CF = MB.CF = { hs: [0.9, 0.95, 1, 1.05, 1.1], gia: [0.6, 0.8, 1, 1.3, 1.7], mon: [0.5, 0.75, 1, 1.5, 2], thang: 6,
    // tỉ lệ màu theo nguồn
    w: { cho: [35, 35, 20, 8, 2], thon: [70, 30, 0, 0, 0], mon: [5, 20, 40, 25, 10], npc: [15, 25, 30, 20, 10], duyen: [0, 10, 35, 35, 20] } };
  const dem = k => { MB.dem[k] = (MB.dem[k] || 0) + 1; }, t = (k, b) => LOI.t('mb.' + k, b), idx = () => TH.idx(), than = k => !!k && k.pham === 'than';
  const bam = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  let NHO_ = new Map(); if (window.QUEN) QUEN.push(() => { NHO_ = new Map(); });
  const rut = (loai, khoa) => { const key = (window.NPC_SEED || 1) + '|mb|' + loai + '|' + khoa; let v = NHO_.get(key); if (v === undefined) { if (NHO_.size > 60000) NHO_.clear(); const w = CF.w[loai]; let u = bam(key) * w.reduce((a, b) => a + b, 0); v = 0; while (v < 4 && u >= w[v]) u -= w[v++]; NHO_.set(key, v); } return v; };
  // ---------- màu của bản đang có ----------
  MB.cua = (ai, id) => { const k = KN.get(id), r = ai && ai.kn && ai.kn[id]; if (!k || !r) return null; if (than(k)) return 4; if (r.m != null) return r.m; return ai === S ? 2 : rut('npc', ai.id + '|' + id); };
  MB.hsM = m => (m == null ? 1 : CF.hs[m]);
  MB.hs = (ai, id) => MB.hsM(MB.cua(ai, id));
  MB.ten = m => KN.MAU_TEN[M[m]];
  MB.gia = (g, m) => (m == null ? g : Math.max(5, Math.round(g * CF.gia[m])));
  MB.giaBu = (g, m, c) => Math.max(5, Math.round(g * (CF.gia[m] - CF.gia[c])));   // g: giá gốc (bản tím)
  MB.soMon = (so, k, ai) => { const m = ai && MB.cua(ai, k.id); return m == null ? so : Math.max(1, Math.round(so * CF.mon[m])); };
  // ---------- màu của bản ở từng nguồn ----------
  MB.cho = (nut, k) => (than(k) ? 4 : rut('cho', nut + '|' + k.id + '|' + Math.floor(idx() / CF.thang)));
  MB.thuVien = (tl, k) => (than(k) ? 4 : rut('mon', tl + '|' + k.id));
  MB.duyen = (k, khoa) => (than(k) ? 4 : rut('duyen', khoa + '|' + k.id));
  // bản đang bày ở ngăn Bí tịch người chơi mở
  MB.hang = k => { const tl = BT1.tlNoi(); if (tl) return MB.thuVien(tl, k); const c = window.UI && UI.st && UI.st.cpc; return c && c.chi === 'tan_thu' ? (than(k) ? 4 : rut('thon', S.node + '|' + k.id)) : MB.cho(S.node, k); };
  // tra: 'tl' (tàng thư môn mình) | true (chợ) | false (thầy)
  MB.nguonNpc = (p, k, tra) => { if (tra === 'tl') return MB.thuVien(p.k, k); if (tra) return MB.cho(p.node, k); const th = window.NHO && NHO.thayCua ? NHO.thayCua(p) : null; return th && !th.chet && th.node === p.node ? MB.cua(th, k.id) : null; };

  // ---------- người chơi: học được bản màu gì ----------
  let _m = null; const voi = (m, f) => { const c = _m; _m = m; try { return f(); } finally { _m = c; } };
  MB.voi = voi;
  const hoc0 = KN.hoc;
  KN.hoc = function (id, nguon) {
    const r = hoc0.apply(this, arguments), k = KN.get(id), o = r && ((S.kn_hoc && S.kn_hoc[id]) || (S.kn && S.kn[id]));
    if (o && o.m == null) { o.m = than(k) ? 4 : typeof _m === 'function' ? _m(id) : _m != null ? _m : MB.duyen(k, 'nc' + S.ngay); if (o.m == null) o.m = 2; log(t('duoc', { ten: k.ten, mau: MB.ten(o.m) }), 'm'); }
    return r;
  };
  const mua0 = KN.mua; KN.mua = function (id) { const k = KN.get(id); return k ? voi(MB.hang(k), () => mua0.apply(this, arguments)) : mua0.apply(this, arguments); };
  const gn0 = KN.giaNoi; KN.giaNoi = function (k) { return MB.gia(gn0.apply(this, arguments), MB.hang(k)); };
  if (window.NM && NM.thinhGiao) { const g0 = NM.thinhGiao; NM.thinhGiao = function (p) { return voi(id => MB.cua(p, id), () => g0.apply(this, arguments)); }; }
  // ---------- nâng màu ----------
  const nang = MB.nang = (ai, id, m) => { const c = MB.cua(ai, id); if (c == null || m == null || m <= c) return false; ai.kn[id].m = m; if (ai === S) log(t('nang', { ten: KN.get(id).ten, cu: MB.ten(c), mau: MB.ten(m) }), 'a'); return true; };
  // nút «Đổi bản» ở ngăn Bí tịch cho cuốn đã học; '' nếu bản ở đây không hơn
  const giaDoi = (k, m) => { const tl = BT1.tlNoi(), g = MB.giaBu(tl ? KN.gia(k) : gn0.call(KN, k), m, MB.cua(S, k.id)), d = tl && window.TLV && TLV.diem ? TLV.diem(S.nac, g) : Infinity; return { tl, g, d, c: tl && ((S.ch || {})[tl] || 0) >= d ? 'diem' : S.bac >= g ? 'bac' : null }; };
  MB.nut = k => { const m = MB.hang(k), c = MB.cua(S, k.id); if (c == null || m <= c) return ''; const x = giaDoi(k, m), gia = x.c === 'diem' || (x.tl && !x.c) ? t('gia_diem', { so: x.d }) : t('gia_bac', { so: x.g });
    return `<button class="u-btn son" data-mb="${k.id}" ${x.c && !KN.chanMua() ? '' : 'disabled'}>${t('nut', { mau: MB.ten(m), gia })}</button><span class="m" style="align-self:center">${t('dang', { mau: MB.ten(c) })}${x.c ? '' : ' ' + t('thieu')}</span>`; };
  MB.mua = id => {
    const k = KN.get(id), m = k && MB.hang(k), c = MB.cua(S, id); if (c == null || m <= c) return false; const ch = KN.chanMua(); if (ch) { log(ch, 'b'); return false; }
    const x = giaDoi(k, m); if (!x.c) return false;
    if (x.tl) BT1.traNc(k, x.tl, x.c, x.g); else if (window.KTE) { const ly = KTE.tra(x.g); if (ly) { log(ly, 'b'); return false; } } else S.bac -= x.g;
    nang(S, id, m); dem('nc_mua'); if (typeof ddTroiGio === 'function') ddTroiGio(1); return true;
  };
  // thầy có bản tốt hơn môn mình đã học: cùng điều kiện thân như truyền công. Đang có việc khác với thầy (giảng tiếp, chỉ điểm) thì việc đó trước
  const cg0 = KN.chiGiao;
  KN.chiGiao = function (p) {
    if (p && !p.vo && S.kn && !Object.values(S.kn_hoc || {}).some(o => o.thay === p.id) && !(window.BCP && BCP.monCd && BCP.monCd(p))) {
      NHQ.dam(p); const td = thaiDo(p), id = Object.keys(p.kn || {}).filter(i => S.kn[i] && MB.cua(p, i) > MB.cua(S, i) && !than(KN.get(i))).sort((a, b) => (MB.cua(p, b) - MB.cua(S, b)) - (MB.cua(p, a) - MB.cua(S, a)))[0], k = id && KN.get(id);
      if (k && (td === 'tin_can' || (td === 'than_thien' && !(k.do_kin || k.ban_mon)))) { nang(S, id, MB.cua(p, id)); dem('nc_thay'); if (typeof ddTroiGio === 'function') ddTroiGio(2); return t('thay', { ai: p.ten, ten: k.ten, mau: MB.ten(MB.cua(S, id)) }); }
    }
    return voi(id => (p && !p.vo ? MB.cua(p, id) : null), () => cg0.apply(this, arguments));
  };

  // ---------- NPC ----------
  const tra0 = NHQ.tra; NHQ.tra = function (p, x) { const m = MB.nguonNpc(p, x.k, x.tra), o = tra0.apply(this, arguments); if (o && m != null) o.m = m; return o; };
  if (window.CN && CN.dangKyHD) CN.dangKyHD('mb_nang', { loi: ['suc_tran'], hai: ['giu_tien'], nhieu: c => (c.so || 0) * 0.05 });
  // đổi môn id sang bản màu m thì mạnh thêm bao nhiêu % khi giao đấu (hàm sức chung; môn không dùng ra trận thì 0). Tính ở tầng với tới được khi lên thêm vài nấc như lúc chọn tâm pháp (NHQ.CF.nhinTang), vì bản chép dùng lâu dài
  const themSuc = MB.themSuc = (p, id, m) => { if (!window.ATG) return (CF.hs[m] / MB.hs(p, id) - 1) * 50; const r = p.kn[id], cu = r.m, t0 = r.tang, k = KN.get(id); let x = Math.max(1, t0); while (x < (k.so_tang || 1) && KN.nacTang(k, x + 1) <= p.nac + (NHQ.CF.nhinTang || 0)) x++; r.tang = x; const a = ATG.hsBo(p); r.m = m; const b = ATG.hsBo(p); r.tang = t0; if (cu == null) delete r.m; else r.m = cu; return Math.max(0, (b / a - 1) * 100); };
  // mỗi người sáu tháng xem một lần
  MB.thang = () => {
    const T = idx();
    for (const p of NPCS) {
      if (!p || p.vo || p.chet || !p.kn || p.bt > 0 || (T + p.id) % CF.thang) continue; let tot = null; const th = window.NHO && NHO.thayCua ? NHO.thayCua(p) : null, gan = th && !th.chet && th.node === p.node && th.kn;
      for (const id in p.kn) {
        const k = KN.get(id), c = MB.cua(p, id); if (!k || c >= 4) continue;
        if (gan && th.kn[id] && nang(p, id, MB.cua(th, id))) { dem('npc_thay'); continue; }   // thầy ở ngay cạnh, không mất gì: quá rõ, không cần cân nhắc
        for (const tra of [k.the_luc && k.the_luc === p.k ? 'tl' : null, k.nguon === 'pho_bien' ? true : null]) {
          if (!tra) continue; const m = MB.nguonNpc(p, k, tra); if (!(m > MB.cua(p, id))) continue; const g = MB.giaBu(KN.gia(k), m, MB.cua(p, id)); if (!BT1.cachTra(p, k, tra, g)) continue;
          const v = CN.xet(p, 'mb_nang', { suc: themSuc(p, id, m), so: g, khoa: T + '|' + id }).diem; if (v > 0 && (!tot || v > tot.v)) tot = { id, k, m, tra, v, g };
        }
      }
      if (tot && BT1.traNpc(p, tot.k, tot.tra, tot.g) && nang(p, tot.id, tot.m)) dem('npc_mua');
    }
  };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); try { MB.thang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return r; };
})();
