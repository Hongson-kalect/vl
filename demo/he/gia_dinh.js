/* Gia đình bước 1: gia phả + hộ + huyết thống (the_gioi/132; chốt người dùng 2026-12-17).
   - Đầu ván ~1/3 NPC có người thân: đạo lữ, cha mẹ – con (đều đã trưởng thành, cách ≥ 20 tuổi, 33 §3), anh chị em.
   - Người mất vẫn nằm trong gia phả (hiện xám). Người chơi: cả cha mẹ đều đã mất.
   - Người thân gắn bó sẵn (a cao) nên NHO.than tính là "người thân". Tác dụng riêng (nuôi, thừa kế…) và người mới là con trong nhà: bước sau.
   Dữ liệu: p.gd = { cha, me, ae: [] }; đạo lữ dùng p.dl; hộ: p.ho → S.gd.ho[id] = { nut, ds }. Số tạm ở GD.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const CF = { tiLe: 0.33, cach: 20, lechDoi: 15, aDoi: 70, aThan: 60, f: 8, duNuoi: 3, thuThuaKe: 50, thuGiu: 0.7, thanThu: 50, xemTQ: 1, kieu: { doi: 0.35, doi_con: 0.25, con: 0.2, ae: 0.2 } };   // tạm
  const GD = window.GD = { CF };
  const h32 = (a, b) => { let x = (Math.imul(a ^ 0x5bd1e995, 2654435761) ^ Math.imul(b + 11, 1597334677)) >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  const tuoi = p => window.VD ? VD.tuoi(p) : 30;
  const gd = p => p.gd || (p.gd = { cha: null, me: null, ae: [] });
  const N = id => (id == null ? null : NPCS[id]);
  const than = (a, b, muc) => { if (!window.QH) return; [[a, b], [b, a]].forEach(([x, y]) => { const z = QH.cap(x, y); z.a = Math.max(z.a || 0, muc); z.f = Math.max(z.f || 0, CF.f); }); };
  const nhaMoi = ds => { const id = 'h' + ds[0].id; S.gd.ho[id] = { nut: ds[0].node, ds: ds.map(p => p.id) }; ds.forEach(p => p.ho = id); };
  const doi = (a, b) => { a.dl = b.id; b.dl = a.id; a.vc = b.vc = true; REL[relKey(a.id, b.id)] = 'dao_lu'; than(a, b, CF.aDoi); };
  const chaCon = GD.chaCon = (pa, c) => { gd(pa); gd(c)[pa.gioi === 'nu' ? 'me' : 'cha'] = pa.id; REL[relKey(pa.id, c.id)] = 'gia_dinh'; than(pa, c, CF.aThan); };
  const anhEm = (a, b) => { gd(a).ae.push(b.id); gd(b).ae.push(a.id); REL[relKey(a.id, b.id)] = 'gia_dinh'; than(a, b, CF.aThan); };

  GD.huyet = (a, b) => {
    const x = a.gd, y = b.gd;
    if (x && (x.cha === b.id || x.me === b.id || x.ae.includes(b.id))) return true;
    if (y && (y.cha === a.id || y.me === a.id)) return true;
    return !!(x && y && ((x.cha != null && x.cha === y.cha) || (x.me != null && x.me === y.me)));
  };

  // ---------- dựng lúc đầu ván (một lần) ----------
  GD.dam = () => {
    if (S.gd || !NPCS.length || NPCS.some(p => !p.vo && !p.gioi)) return;
    S.gd = { ho: {} };
    const seed = window.NPC_SEED || 1, rd = (p, k) => h32(p.id * 7 + k, seed);
    const tai = {}; NPCS.forEach(p => { if (!p.chet && !p.vo && p.gioi) (tai[p.node] || (tai[p.node] = [])).push(p); });
    const nuts = Object.keys(tai).sort(), tong = nuts.reduce((s, n) => s + tai[n].length, 0);
    let co = 0;
    const roi = p => !p.ho && p.dl == null && p.dlCua == null;
    const tuDo = (a, b) => !REL[relKey(a.id, b.id)];
    for (let luot = 0; luot < 3 && co < tong * CF.tiLe; luot++) for (const n of nuts) {
      if (co >= tong * CF.tiLe) break;
      const o = tai[n].filter(roi).sort((a, b) => rd(a, luot) - rd(b, luot)); if (o.length < 2) continue;
      let r = rd(o[0], 40 + luot), kieu = 'ae'; for (const k in CF.kieu) { if (r < CF.kieu[k]) { kieu = k; break; } r -= CF.kieu[k]; }
      const cap = (ok) => { for (const a of o) for (const b of o) if (a !== b && tuDo(a, b) && ok(a, b)) return [a, b]; return null; };
      const conCua = ds => o.find(c => !ds.includes(c) && ds.every(p => tuDo(p, c) && tuoi(p) - tuoi(c) >= CF.cach));
      let nha = null;
      if (kieu === 'doi' || kieu === 'doi_con') {
        const c = cap((a, b) => a.gioi === 'nam' && b.gioi === 'nu' && Math.abs(tuoi(a) - tuoi(b)) <= CF.lechDoi);
        if (c) { doi(c[0], c[1]); nha = c; const con = kieu === 'doi_con' && conCua(c); if (con) { c.forEach(p => chaCon(p, con)); nha = [...c, con]; } }
      }
      if (!nha && (kieu === 'con' || kieu === 'doi_con')) { const c = cap((a, b) => tuoi(a) - tuoi(b) >= CF.cach); if (c) { chaCon(c[0], c[1]); nha = c; } }
      if (!nha) { const c = cap((a, b) => Math.abs(tuoi(a) - tuoi(b)) <= CF.lechDoi); if (c) { anhEm(c[0], c[1]); nha = c; } }
      if (nha) { nhaMoi(nha); co += nha.length; }
    }
    // người chơi: cha mẹ đều đã mất
    const rg = (() => { let i = 0; return () => h32(1000 + i++, seed); })(), qg = (NODE[S.node] || {}).quoc_gia, ten = () => typeof taoTen === 'function' ? taoTen(rg, new Set(), qg) : '(không rõ)';
    S.gd.nc = [{ vai: 'Cha', ten: ten(), mat: true }, { vai: 'Mẹ', ten: ten(), mat: true }];
  };

  // ---------- tác dụng: người nhà, nuôi, thừa kế ----------
  const bat = !/[?&]gd=0(&|$)/.test(location.search);
  GD.nguoiNha = (a, b) => !!a && !!b && a !== b && (a.dl === b.id || GD.huyet(a, b));
  const dem = (k, n) => { if (!S.gd) return; const d = S.gd.dem || (S.gd.dem = {}); d[k] = (d[k] || 0) + (n || 1); };
  const coNha = GD.coNha = p => !!(p.gd || p.dl != null || p.ho);
  // túng không đủ ăn: người nhà cùng nơi, còn dư, đưa đủ tiền ăn
  GD.nuoi = (p, can) => {
    if (!bat || !coNha(p)) return false;
    const x = GD.than(p).map(z => z.q).find(q => !q.chet && q.node === p.node && (q.bac || 0) >= can * CF.duNuoi); if (!x) return false;
    x.bac -= can; p.bac = (p.bac || 0) + can; dem('nuoi'); return true;
  };
  // chết: bạc, đồ, thù về người nhà còn sống (đạo lữ → con → cha mẹ → anh chị em)
  GD.thuaKe = p => {
    const ds = GD.than(p).filter(z => !z.q.chet && !(z.q.tuMat || []).includes(p.id)), hang = [/^(Vợ|Chồng)$/, /^Con/, /^(Cha|Mẹ)$/, /^(Anh|Chị|Em)/];
    let ke = []; for (const re of hang) { ke = ds.filter(z => re.test(z.vai)).map(z => z.q); if (ke.length) break; }
    if (!ke.length) return false;
    const phan = Math.floor((p.bac || 0) / ke.length); ke.forEach(q => q.bac = (q.bac || 0) + phan); dem('thua_ke_bac', phan * ke.length); p.bac = 0;
    const k0 = ke[0];
    for (const x in (p.tui || {})) { if (!(p.tui[x] > 0)) continue; k0.tui = k0.tui || {}; k0.tui[x] = (k0.tui[x] || 0) + p.tui[x]; delete p.tui[x]; }
    if (window.PBN) PBN.coi(p);   // pháp bảo đang đeo cũng để lại
    if (p.bau && p.bau.length) { k0.bau = (k0.bau || []).concat(p.bau); p.bau = []; }
    const B = S.bond || {}, dau = p.id + '>';
    for (const key in B) { if (!key.startsWith(dau) || !(B[key].h >= CF.thuThuaKe)) continue; const X = NPCS[+key.slice(dau.length)]; if (!X || X.chet) continue;
      ke.forEach(q => { if (q === X || GD.nguoiNha(q, X) || !window.QH) return; const z = QH.cap(q, X); z.h = Math.max(z.h || 0, B[key].h * CF.thuGiu); dem('thua_ke_thu'); }); }
    dem('thua_ke'); return true;
  };
  if (bat && window.KT && KT.choChet) { const c0 = KT.choChet; KT.choChet = function (p) {
    if (p && !p.chet && coNha(p)) { try { GD.thuaKe(p); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } } return c0.apply(this, arguments); }; }
  // người nhà luôn là "người thân" (báo thù, chuộc, chữa) trừ khi đã thù sâu
  if (bat && window.NHO && NHO.than) { const t0 = NHO.than; NHO.than = (f, T) => { if (GD.nguoiNha(f, T)) { const b = (S.bond || {})[f.id + '>' + T.id]; if (!b || !(b.h >= CF.thanThu)) return true; } return t0(f, T); }; }

  // ---------- gia phả ----------
  GD.than = p => {
    const r = [], g = p.gd || { ae: [] }, them = (vai, q) => { if (q) r.push({ vai, q }); };
    [['Cha', g.cha], ['Mẹ', g.me]].forEach(([v, id]) => them(v, N(id)));
    const vc = N(p.dl); if (vc) them(!p.vc ? 'Người yêu' : vc.gioi === 'nu' ? 'Vợ' : 'Chồng', vc);
    (p.cuu || []).forEach(id => { const q = N(id); if (q) them(q.gioi === 'nu' ? 'Vợ trước' : 'Chồng trước', q); });
    (g.ae || []).forEach(id => { const q = N(id); if (q) them(tuoi(q) >= tuoi(p) ? (q.gioi === 'nu' ? 'Chị' : 'Anh') : (q.gioi === 'nu' ? 'Em gái' : 'Em trai'), q); });
    NPCS.forEach(q => { if (q.gd && (q.gd.cha === p.id || q.gd.me === p.id)) them(q.gioi === 'nu' ? 'Con gái' : 'Con trai', q); });
    return r;
  };
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dong = (vai, ten, mat, them) => `<div class="gp-dong" style="${mat ? 'opacity:.45;filter:grayscale(1)' : ''}"><span class="m">${vai}</span> ${e(ten)}${mat ? ' <span class="m">(đã mất)</span>' : them ? ` <span class="m">${e(them)}</span>` : ''}</div>`;
  GD.html = p => { const ds = GD.than(p); return ds.length ? ds.map(x => dong(x.vai, x.q.ten, x.q.chet, x.q.cv)).join('') : '<span class="m">Không còn ai thân thích được biết.</span>'; };
  GD.htmlNC = () => {
    GD.dam(); if (!S.gd) return '<span class="m">—</span>';
    let h = (S.gd.nc || []).map(x => dong(x.vai, x.ten, x.mat)).join('');
    const dl = S.nm && N(S.nm.dl); const q = dl || NPCS.find(p => p.dlCua === 'nc'); if (q) h += dong(!q.vc ? 'Người yêu' : q.gioi === 'nu' ? 'Vợ' : 'Chồng', q.ten, q.chet, q.cv);
    return h;
  };

  if (window.NM && NM.nut) { const n0 = NM.nut; NM.nut = function (p, b) {
    let h = n0.apply(this, arguments); if (!p || (p.vo && !p.gd)) return h; GD.dam();
    if ((window.TQ ? TQ.tq(p) : 0) >= CF.xemTQ && GD.than(p).length) h += `<details><summary class="u-btn">▾ Gia phả</summary><div class="xau" style="display:block">${GD.html(p)}</div></details>`;
    return h; }; }
  if (typeof REL_T === 'object') REL_T.gia_dinh = 'người nhà';
  if (window.NV && NV.dam) { const d0 = NV.dam; NV.dam = function () { const r = d0.apply(this, arguments); GD.dam(); return r; }; }
  if (typeof ngayQua === 'function') { const n0 = window.ngayQua; window.ngayQua = function () { GD.dam(); return n0.apply(this, arguments); }; }
})();
