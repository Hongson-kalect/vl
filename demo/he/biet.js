/* G9.1b Quen ≠ biết tính cách; lời kể qua quan hệ; tiếng đồn (KE-HOACH §G9.1 ghi chú gộp 2026-11-26; the_gioi/29 §5.1, §5.6, §5.7).
   - "Quen" = tiếp xúc trực tiếp (S.quen, TCG.doQuen — G2.5). Đủ quen thì BIẾT thật (TCG.thay: biet / phu).
   - "Biết" gián tiếp: S.biet[id X][tag] = { c: độ chắc 0–1, n: nguồn (chữ), tin: id tin trong Sổ, ngay, sai: true khi đã bị bác }.
     Có thể biết mà không quen. Nguồn:
       · lời kể — hành động "Dò hỏi về người khác" ở hộp thoại NPC A (29 §5.6, kênh chính). A chịu kể tuỳ thái độ / độ quen với bạn
         + tính cách A (kín miệng khó hơn, cởi mở dễ hơn). A chỉ kể điều A biết trực tiếp về X: độ hiểu k theo độ quen cặp (S.bond A>X, G9.1a)
         và nhãn quan hệ; k đủ thì biết tag chính, cao nữa biết tag phụ. Độ chắc = k.
         Sai lệch: A ghét X → bôi xấu (thay nét tốt bằng nét xấu); A âm hiểm → cố nói sai; A ít quen X → kể nhầm vô tình (chốt 2026-11-27).
       · tiếng đồn — việc NPC làm mang dấu tính cách (npcXH: ẩu đả, cãi nhau, chăm sóc, chỉ điểm; G2.6: buôn bán có lời) ghi vào hàng đợi S.don;
         chỉ vào sổ khi bạn đang nghe ngóng / giao du ở nơi đó (trần donNgay mỗi ngày) hoặc tận mắt thấy. Đoán tag từ việc làm, có thể sai.
   - Hiển thị 3 mức: biết (thật) / nghe nói (theo ai, độ chắc; vào Sổ tin) / đoán (vẻ ngoài, thân phận). Khi đã biết trực tiếp:
     tin nghe nói sai bị gạch (tin st 'sai'), đúng thì nhập vào "biết".
   - Không có NPC tìm đến chỉ để kể tính cách (chốt); chiều NPC suy ra tính cách người chơi để G9.2 (chốt 2026-11-27). Lời kể chỉ 1 bước (A kể điều A biết trực tiếp). */
(function () {
  if (!window.TCG) return;
  const CF = {
    ke: { hcCan: 10, quenCan: 8, kinMieng: 20, coiMo: -10, gioiHan: 3, lapLai: 10, soUngVien: 6 },   // A chịu kể: hcEff ≥ hcCan hoặc quen ≥ quenCan; kín miệng cần thêm, cởi mở bớt; ≤ 3 lần/ngày/A; cùng X cách 10 ngày
    kinMieng: ['da_nghi', 'tinh_mat', 'co_doc', 'am_hiem'], coiMo: ['phong_tung', 'hao_phong', 'to_mo', 'hu_vinh'],
    hieu: { fDu: 12, ban: 0.9, thay_tro: 0.95, thu: 0.7, dongLieu: 0.55, chinh: 0.4, phu: 0.8, fMin: 3 },   // k = max(f/fDu, theo nhãn); k ≥ chinh biết tag chính, ≥ phu biết tag phụ
    soKe: 2, cKeMax: 0.9,   // lời người khác kể không bao giờ chắc tuyệt đối
    boiXau: 0.75, amHiem: 0.5, nham: 0.4,     // xác suất: ghét → bôi xấu mỗi nét tốt; âm hiểm × trọng số → nói sai 1 nét; nhầm = nham × (1 − k)
    tot: ['chinh_truc', 'trong_nghia', 'nhan_tu', 'dung_cam', 'nhan_nai', 'hao_phong', 'trung_thanh', 'can_cu', 'thuong_de_tu', 'thuong_gia_dinh', 'cau_dao'],
    xau: ['tham', 'am_hiem', 'ta_ac', 'nong_nay', 'hay_ghet', 'khinh_nguoi', 'tan_bao', 'co_hoi', 'nhat_gan'],
    cDon: 0.3, cThay: 0.45, donNgay: 2, donGiu: 5, donMax: 200,
    goi: { au_da: ['hieu_thang', 'nong_nay', 'tan_bao'], cai: ['nong_nay', 'hay_ghet'], cham_soc: ['nhan_tu', 'trong_nghia'], chi_diem: ['thuong_de_tu'], buon_lai: ['tham', 'co_hoi'] },
    viec: { au_da: 'xông vào ẩu đả', cai: 'cãi nhau gay gắt', cham_soc: 'chăm sóc người bị thương', chi_diem: 'chỉ điểm công phu cho người khác', buon_lai: 'buôn bán có lời' }
  };
  const BIET = window.BIET = { CF };
  const r2 = x => Math.round(x * 100) / 100;
  const tw = p => p.tag_w || {}, co = (p, t) => (tw(p)[t] || 0) > 0;
  const kho = () => S.biet || (S.biet = {});
  const ten = t => TCG.ten[t] || t;
  const rd = () => (typeof rnd === 'function' ? rnd() : Math.random());

  // ghi một mẩu "nghe nói"; gộp độ chắc nhiều nguồn: 1 − Π(1 − c)
  BIET.them = (X, t, c, n, tin) => {
    const B = kho(), o = B[X.id] = B[X.id] || {}, e = o[t];
    if (e && !e.sai) { e.c = r2(1 - (1 - e.c) * (1 - c)); e.n = n; e.ngay = S.ngay; if (tin) e.tin = tin; }
    else o[t] = { c: r2(c), n, tin, ngay: S.ngay };
  };

  // ---------- A hiểu X tới đâu ----------
  BIET.hieu = (A, X) => {
    const H = CF.hieu, o = S.bond && S.bond[A.id + '>' + X.id], r = typeof REL !== 'undefined' ? REL[relKey(A.id, X.id)] : null;
    let k = o && o.f >= H.fMin ? o.f / H.fDu : 0;
    if (r === 'ban') k = Math.max(k, H.ban); else if (r === 'thay_tro' || r === 'gia_dinh' || r === 'dao_lu') k = Math.max(k, H.thay_tro); else if (r === 'thu') k = Math.max(k, H.thu);
    if (A.k && A.k === X.k) k = Math.max(k, H.dongLieu);
    return Math.min(1, k);
  };
  const ghet = (A, X) => { const o = S.bond && S.bond[A.id + '>' + X.id], r = typeof REL !== 'undefined' ? REL[relKey(A.id, X.id)] : null; return r === 'thu' || (o && o.h >= 50); };
  // ứng viên để hỏi A: người A hiểu ít nhất mức tag chính; ưu tiên người cùng nơi bạn đứng / bạn đã quen / A hiểu sâu
  BIET.ungVien = A => NPCS.filter(X => X && X !== A && !X.vo && !X.chet && BIET.hieu(A, X) >= CF.hieu.chinh)
    .map(X => [X, (X.node === S.node ? 2 : 0) + (TCG.doQuen(X) > 0 ? 1 : 0) + BIET.hieu(A, X)]).sort((a, b) => b[1] - a[1]).slice(0, CF.ke.soUngVien).map(x => x[0]);
  const chiuKe = A => {
    const K = CF.ke; let can = K.hcCan; if (CF.kinMieng.some(t => co(A, t))) can += K.kinMieng; if (CF.coiMo.some(t => co(A, t))) can += K.coiMo;
    return (typeof hcEff === 'function' ? hcEff(A) : A.hc || 0) >= can || TCG.doQuen(A) >= K.quenCan + (CF.kinMieng.some(t => co(A, t)) ? 6 : 0);
  };
  // A kể về X: trả về [{t, sai}] — t là tag được kể, sai = không đúng với X
  BIET.ke = (A, X) => {
    const k = BIET.hieu(A, X), w = tw(X), ch = (X.tinh || []).slice(), phu = Object.keys(w).filter(t => !ch.includes(t)).sort((a, b) => w[b] - w[a]);
    let L = ch.concat(k >= CF.hieu.phu ? phu : []).slice(0, CF.soKe); const out = [];
    const khac = (ds) => { const c = ds.filter(t => !w[t] && !out.some(o => o.t === t)); return c.length ? c[Math.floor(rd() * c.length)] : null; };
    const xau = ghet(A, X), amH = tw(A).am_hiem || 0;
    L.forEach(t => {
      let k2 = t, ly = '';
      if (xau && CF.tot.includes(t) && rd() < CF.boiXau) { k2 = khac(CF.xau) || t; ly = 'boi_xau'; }
      else if (amH && rd() < CF.amHiem * amH) { k2 = khac(TCG.TAG.map(x => x.khoa)) || t; ly = 'am_hiem'; }
      else if (rd() < CF.nham * (1 - k)) { k2 = khac(TCG.TAG.map(x => x.khoa)) || t; ly = 'nham'; }
      out.push({ t: k2, sai: !w[k2], ly });
    });
    return { k, ds: out };
  };

  // ---------- hành động "Dò hỏi về người khác" (bọc npcAct) ----------
  const goc = window.npcAct;
  if (typeof goc === 'function') {
    window.npcAct = function (id, a) {
      if (a !== 'do_hoi' && !(typeof a === 'string' && a.startsWith('dh:'))) return goc.apply(this, arguments);
      const A = NPCS[id]; if (!A || A.vo || A.node !== S.node || S.dang) return;
      let m;
      if (!chiuKe(A)) m = `"Chuyện người khác, ta không tiện nói." <span class="m">(${esc0(A.ten)} chưa đủ tin bạn để kể chuyện người khác)</span>`;
      else if (a === 'do_hoi') {
        const uv = BIET.ungVien(A);
        m = uv.length ? `"Ngài muốn hỏi về ai?"<div class="chon" style="margin-top:6px">${uv.map(X => `<button class="u-btn" data-na="dh:${X.id}">${esc0(X.ten)}<small>${esc0(X.cv || '')}${X.node === S.node ? ' · ở đây' : ''}</small></button>`).join('')}</div>`
          : '"Ta chẳng hiểu ai đủ rõ để kể với ngài."';
      } else {
        const X = NPCS[+a.slice(3)], dem = A.keD && A.keD.d === S.ngay ? A.keD.n : 0, cu = (A.keX || {})[X && X.id];
        if (!X || X.chet) m = '"Người đó…"';
        else if (dem >= CF.ke.gioiHan) m = '"Hôm nay ta nói nhiều rồi, để khi khác."';
        else if (cu != null && S.ngay - cu < CF.ke.lapLai) m = `"Chuyện ${esc0(X.ten)} ta kể với ngài rồi mà."`;
        else {
          A.keD = { d: S.ngay, n: dem + 1 }; (A.keX = A.keX || {})[X.id] = S.ngay;
          const r = BIET.ke(A, X);
          if (!r.ds.length) m = `"${esc0(X.ten)} à? Người ấy chẳng có gì đặc biệt."`;
          else {
            const ds = r.ds.map(x => ten(x.t)).join(', '), tin = themTin({ t: `${A.ten} kể: ${X.ten} (${X.cv || ''}) là người ${ds}.`, nguon: 'npc', ro: false, node: S.node, khoa: 'tc:' + X.id + ':' + A.id }) ;
            const tinId = S.tin_id;
            r.ds.forEach(x => BIET.them(X, x.t, Math.min(CF.cKeMax, r.k), `${A.ten} kể`, tinId));
            m = `"${esc0(X.ten)}? ${r.k >= 0.8 ? 'Ta hiểu người ấy lắm' : r.k >= 0.55 ? 'Cũng biết đôi chút' : 'Ta chỉ biết sơ sơ'}: là người ${esc0(ds)}." <span class="m">(ghi vào Sổ tin; độ chắc ~${Math.round(Math.min(CF.cKeMax, r.k) * 100)}%)</span>`;
            if (window.TCG) TCG.themQuen(A.id, 1);
          }
        }
      }
      S.npcMsg = m; S.chan = null; if (typeof render === 'function') render();
    };
    if (window.DEMO) DEMO.npcAct = window.npcAct;
  }
  function esc0(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

  // ---------- tiếng đồn ----------
  // ghi việc NPC làm vào hàng đợi (gọi từ npcXH, NHQ.ap). Tận mắt (bạn ở cùng nơi) → vào "nghe nói" ngay với độ chắc cThay.
  BIET.su = (X, loai, xs) => {
    if (!X || X.vo || X.chet || !CF.goi[loai] || (xs != null && rK('don', X.id) >= xs)) return;
    const goi = CF.goi[loai], t = goi.find(g => co(X, g)) || goi[0];   // đoán nét từ việc làm: có thật thì đúng, không thì đoán sai
    if (X.node === S.node && xs == null) { BIET.them(X, t, CF.cThay, 'tận mắt thấy ' + CF.viec[loai]); return; }
    const D = S.don = S.don || []; D.push({ id: X.id, node: X.node, t, loai, ngay: S.ngay }); if (D.length > CF.donMax) D.splice(0, D.length - CF.donMax);
  };
  // nghe ngóng / giao du ở nút: nhặt ≤ donNgay mẩu đồn gần đây tại nút đó
  BIET.nghe = (node, n) => {
    const D = S.don || []; S.don = D.filter(x => S.ngay - x.ngay <= CF.donGiu);
    const L = S.don.filter(x => x.node === node && !x.da).slice(-(n || CF.donNgay)); let s = 0;
    L.forEach(x => { x.da = 1; const X = NPCS[x.id]; if (!X || X.chet) return;
      themTin({ t: `Nghe đồn ${X.ten} (${X.cv || ''}) ${CF.viec[x.loai]} — chắc là người ${ten(x.t)}.`, nguon: 'nghe_ngong', ro: false, node, khoa: 'don:' + X.id + ':' + x.t });
      BIET.them(X, x.t, CF.cDon, 'nghe đồn', S.tin_id); s++; });
    return s;
  };

  // ---------- hiển thị: chen "nghe nói" giữa biết và đoán; đối chiếu khi đã biết trực tiếp ----------
  const tinSai = id => { if (!id || typeof tinChuan !== 'function') return; const y = tinChuan().find(z => z.id === id); if (y) y.st = 'sai'; };
  BIET.doiChieu = (X, x) => {
    const o = (S.biet || {})[X.id]; if (!o) return;
    const w = tw(X), daBiet = x.biet.concat(x.phu), hetCa = x.quen >= TCG.CF.nguong.phu;   // đủ quen tới nét phụ = biết hết con người X
    for (const t in o) { const e = o[t]; if (e.sai) continue;
      if (daBiet.includes(t)) { delete o[t]; continue; }                 // đúng → nhập vào "biết"
      if (hetCa && !w[t]) { e.sai = true; tinSai(e.tin); }               // biết hết mà không có nét này → sai, gạch tin trong sổ
    }
  };
  const thay0 = TCG.thay;
  TCG.thay = p => {
    const x = thay0(p); if (p.vo) return x; BIET.doiChieu(p, x);
    const o = (S.biet || {})[p.id] || {}; x.nghe = Object.keys(o).filter(t => !o[t].sai).map(t => ({ t, c: o[t].c, n: o[t].n })).sort((a, b) => b.c - a.c);
    if (x.nghe.length && !x.biet.length) x.doan = [];
    return x;
  };
  const html0 = TCG.htmlThay;
  TCG.htmlThay = (p, esc) => {
    const h = html0(p, esc), x = TCG.thay(p); if (!x.nghe || !x.nghe.length) return h; esc = esc || (s => s);
    const ng = x.nghe.slice(0, 3).map(e => `<span class="tag" title="Nghe nói (${esc(e.n)}), độ chắc ~${Math.round(e.c * 100)}%: có thể sai">nghe nói: ${esc(ten(e.t))}${e.c < 0.6 ? '?' : ''}</span>`).join('');
    return (x.biet.length || x.du) ? h + ng : ng;
  };

  // ---------- nơi kín (the_gioi/158 §3.1, §3.4) và một sổ biết chung (165 §3.1b). Tắt: ?kin=0 ----------
  // Mức biết: 0 chưa biết · 1 nghe nói (có thể sai) · 2 biết rõ. Độ kín của nơi: DATA_HE.noi_kin (x32), chỉ Đại Dực; nút khác giữ luật cũ theo hien.
  // Người chơi: biết rõ lưu ở S.dd_lo (ván cũ đọc được), nghe nói lưu ở S.biet.noi. NPC: suy bằng luật, chỉ ghi p.bietKin khi được kể hoặc tự tìm ra.
  // Loại 'hd' (hành động ẩn) dùng chung sổ; hiện mới có API, chưa nơi nào gọi.
  const NK = window.DATA_HE && DATA_HE.noi_kin, NUT = new Set(NK && !/[?&]kin=0(&|$)/.test(location.search) ? NK.nut : []);
  CF.noi = {   // mọi số TẠM
    chac: 0.75, cNghe: 0.45, cKe: 0.8,   // độ chắc: NPC coi là biết rõ từ 'chac'; tin đồn; người kể
    capKin: 5,                            // cấp trong thế lực đủ để biết nơi kín 2 (1 cao nhất)
    xsNghe: 0.5,                          // mỗi lần nghe ngóng: xác suất nghe nói thêm một nơi
    nghe: [[/cho_den/, ['thuong_nhan', 'son_tac', 'ma_dao', 'sat_thu', 'hai_tac', 'giang_ho']], [/quay_tin/, ['thuong_nhan', 'giang_ho', 'sat_thu', 'tai_mat']], [/di_tich/, ['tho_san']]],
    vaiNghe: /Thợ săn|Thương|Trộm/,       // vai người chơi được tính là trong nghề
    giau: /cho_den|dia_dao|loi_thoat|mat_that/, hoi: 0.5, giauBat: 0.6, giauNguy: 0.5,   // chỗ giấu; kẻ trốn hỏi được; hệ số bị bắt, nguy ở cổng khi có chỗ giấu
    cuop: ['son_tac', 'ma_dao', 'hai_tac', 'sat_thu']
  };
  const ddN = n => ((DATA.dia_diem || {})[n] || {}).dia_diem || [], obj = (n, x) => (typeof x === 'string' ? ddN(n).find(d => d.id === x) : x);
  const thang = () => (window.TH ? TH.idx() : 0);
  BIET.co = nut => NUT.has(nut);
  BIET.kin = (nut, noi) => { const d = obj(nut, noi); if (!d) return 0; const k = nut + ':' + d.id; return BIET.co(nut) && k in NK.kin ? NK.kin[k] : d.hien === 'an' ? 1 : 0; };
  BIET.chuNoi = (nut, noi) => { const d = obj(nut, noi); return (NK && NK.chu[nut + ':' + d.id]) || d.the_luc || (window.SHU && (SHU.chi(nut) || SHU.hc(nut))) || ((NODE[nut] || {}).the_luc || [])[0] || null; };
  BIET.vaiKhu = nut => (NK && NK.vai_khu[nut]) || null;
  // một sổ chung: so(ai, 'noi' | 'hd'); tao = false thì chỉ đọc
  const so = (ai, loai, tao) => { let g = ai === S ? S.biet : ai.bietKin; if (!g) { if (!tao) return {}; g = ai === S ? (S.biet = {}) : (ai.bietKin = {}); } return g[loai] || (tao ? (g[loai] = {}) : {}); };
  BIET.so = (ai, loai) => so(ai, loai, false);
  BIET.ghi = (ai, loai, khoa, n, c) => { const o = so(ai, loai, true), e = o[khoa]; c = c == null ? CF.noi.cKe : c;
    if (e && !e.sai) { e.c = r2(1 - (1 - e.c) * (1 - c)); e.n = n; e.t = thang(); } else o[khoa] = { c: r2(c), n, t: thang() }; return o[khoa]; };
  BIET.muc = (ai, loai, khoa) => { const e = so(ai, loai)[khoa]; return !e || e.sai ? 0 : e.c >= CF.noi.chac && ai !== S ? 2 : 1; };
  BIET.ghiNoi = (ai, nut, noi, n, c) => BIET.ghi(ai, 'noi', nut + ':' + obj(nut, noi).id, n, c);
  const laNguoiNha = (ai, k, v) => (ai === S ? (v < 2 ? !!(S.thanh_vien && S.thanh_vien[k]) : !!(window.TLC && TLC.coChuc(k, CF.noi.capKin)))
    : ai.k === k && (v < 2 || !window.TLC || TLC.capNpc(ai) <= CF.noi.capKin));
  const trongNghe = (ai, d) => { const x = CF.noi.nghe.find(x => x[0].test(d.id)); if (!x) return false; if (ai === S) return CF.noi.vaiNghe.test(S.vai || '');
    return x[1].includes(ai.tp) || (/cho_den/.test(d.id) && !!(window.XH && XH.tienAn && XH.tienAn(ai) > 0)); };
  BIET.noi = (ai, nut, noi) => {
    const d = obj(nut, noi); if (!d) return 0; const k = nut + ':' + d.id;
    if (!BIET.co(nut)) return ai !== S || d.hien !== 'an' || (S.dd_lo && S.dd_lo[k]) ? 2 : 0;   // ngoài Đại Dực hoặc ?kin=0: như cũ
    const v = BIET.kin(nut, d); if (!v) return 2;
    if (ai === S && S.dd_lo && S.dd_lo[k]) return 2;
    const ch = BIET.chuNoi(nut, d); if (ch && laNguoiNha(ai, ch, v)) return 2;
    if (v === 1 && (ai === S ? S.node : ai.node) === nut && trongNghe(ai, d)) return 2;
    return BIET.muc(ai, 'noi', k);
  };
  BIET.thayNoi = (ai, nut, d) => BIET.noi(ai, nut, d) === 2;
  BIET.hd = (ai, khoa) => BIET.muc(ai, 'hd', khoa);
  BIET.ghiHd = (ai, khoa, n, c) => BIET.ghi(ai, 'hd', khoa, n, c);

  // ---- người chơi ----
  BIET.tenKin = d => String(d.ten).replace(/\s*\(ẩn\)\s*$/, '');
  const dong = (nut, d) => !!(window.ND && ND.dong(nut, d.id));
  BIET.chuaBiet = nut => ddN(nut).filter(d => !BIET.thayNoi(S, nut, d));
  BIET.dsNghe = nut => (BIET.co(nut) ? ddN(nut).filter(d => BIET.noi(S, nut, d) === 1) : []);
  // có người chỉ, khai, bán tin về một nơi: nơi còn mở thì biết rõ; nơi đã đóng thì chỉ ghi "nghe nói" (tới nơi mới biết tin sai)
  BIET.loNoi = (d, n) => { const nut = S.node, k = nut + ':' + d.id;
    if (BIET.co(nut) && dong(nut, d)) { BIET.ghiNoi(S, nut, d, n); return false; }
    (S.dd_lo || (S.dd_lo = {}))[k] = true; const o = so(S, 'noi'); delete o[k]; return true; };
  // nghe đồn một nơi kín 1 ở nút đang đứng (kín 2 không lan qua tin đồn chung: §6). Trả nơi vừa nghe, hoặc null
  BIET.ngheDon = (nut, chac) => {
    if (!BIET.co(nut)) return null;
    const L = ddN(nut).filter(d => BIET.kin(nut, d) === 1 && BIET.noi(S, nut, d) === 0); if (!L.length) return null;
    const khoa = 'noi_don|' + nut + '|' + S.ngay; if (!chac && RNG.bam(khoa) >= CF.noi.xsNghe) return null;
    const d = L[Math.floor(RNG.bam(khoa + '|noi') * L.length)]; BIET.ghiNoi(S, nut, d, 'don', CF.noi.cNghe);
    if (!(window.TG && TG.ngam) && window.LOI) { const t = LOI.t('kin.nghe', { ten: BIET.tenKin(d) }); log(t, 'a'); if (typeof themTin === 'function') themTin({ t, nguon: 'nghe_ngong', ro: false, node: nut, khoa: 'noi:' + nut + ':' + d.id }); }
    return d;
  };
  // tới tìm một nơi mới nghe nói
  BIET.timNoi = id => {
    const nut = S.node, d = obj(nut, id); if (!d) return false; const k = nut + ':' + d.id, o = so(S, 'noi', true);
    if (dong(nut, d)) { if (o[k]) o[k].sai = true; log(LOI.t('kin.sai', { ten: BIET.tenKin(d) }), 'b'); }
    else { (S.dd_lo || (S.dd_lo = {}))[k] = true; delete o[k]; log(LOI.t('kin.thay', { ten: BIET.tenKin(d) }), 'a'); }
    ddTroiGio(0.5); render(); return !o[k];
  };

  // ---- NPC ----
  BIET.choGiau = (p, nut) => BIET.co(nut) && ddN(nut).some(d => CF.noi.giau.test(d.id) && BIET.kin(nut, d) > 0 && !dong(nut, d) && BIET.noi(p, nut, d) === 2);
  BIET.choDen = (p, nut) => BIET.co(nut) && ddN(nut).some(d => /cho_den/.test(d.id) && !dong(nut, d) && BIET.noi(p, nut, d) === 2);
  // NPC có dùng được việc này không: việc chỉ làm được ở nơi kín thì phải biết một nơi. null trong bảng nhớ = có nơi công khai, khỏi xét
  const AN_VIEC = {};
  BIET.npcDung = (p, nut, rec) => { if (!BIET.co(nut) || rec.noi.includes('hub')) return true;
    const k = rec.id + '|' + nut + '|' + ddN(nut).length + '|' + rec.noi.join();
    if (!(k in AN_VIEC)) { const L = ddN(nut).filter(x => rec.noi.some(z => z[0] !== '#' && HDC.khop(x, z))); AN_VIEC[k] = L.length && L.every(x => BIET.kin(nut, x) > 0) ? L : null; }
    return !AN_VIEC[k] || AN_VIEC[k].some(x => BIET.thayNoi(p, nut, x)); };
})();
