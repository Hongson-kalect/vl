/* TIN — kho tin về Hắc Phong Trại (the_gioi/120 §14–16, bước P1). Nạp sau thon.js, trước ui.js.
   T.trai = SỰ THẬT của trại, sinh theo hạt ván (người chơi không thấy trực tiếp).
   T.tin  = điều người chơi BIẾT: { do: 1 nghe đồn | 2 chắc, gt: giá trị họ tin (có thể sai), nguon: [...], ngay, ver }.
   T.canh_gac = trại cảnh giác 0..canh_tran; mỗi lần tăng thì giờ gác đổi (T.trai.ver++), tin lịch cũ thành «đã cũ».
   Điều kiện sự kiện:  tin: { N4: 2, "!N7": 1 }  (có tin N4 còn hạn độ ≥ 2, chưa có N7)  ·  canh: [lo, hi]
   Hệ quả sự kiện:     tin: { N3: "ruou" }  (nhận tin N3 từ nguồn «ruou»)  ·  canh: +1
   Mô phỏng chép T bằng JSON nên mọi thay đổi trong đó (kể cả cảnh giác) mất khi tỉnh lại: không «đánh rắn động cỏ». */
(function () {
  'use strict';
  const G = window, TL = G.TL, K = G.THON_TIN; if (!TL || !K) return;
  const N = TL.nb, T = () => N.T, CF = K.cf, ids = Object.keys(K.tin);
  const TRUC = ['cham', 'dam', 'nhan', 'dung', 'tu', 'chinh', 'nghia', 'quan', 'hao', 'thang', 'dao', 'ky', 'ngo'];
  const TIN = G.TIN = { CF, K };
  const rb = s => N.bam(s), pick = (a, s) => a[Math.floor(rb(s) * a.length) % a.length];
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  function sinhGt(id, ver) {
    const d = K.tin[id], k = `tin ${id} ${ver}`;
    if (d.gia_tri === 'ngay') { const [a, b] = CF.cua_so; return a + Math.floor(rb(k) * (b - a + 1)); }
    if (d.gia_tri === 'lau_la_gac') return pick(['gac_ca1', 'gac_ca2'], k);
    return pick(d.gia_tri, k);
  }
  function ensure() {
    const t = T(); if (!t) return null;
    if (!t.tin) t.tin = {};
    if (t.canh_gac == null) t.canh_gac = 0;
    if (!t.trai) {
      t.trai = { ver: 0, gt: {}, lau_la: {} };
      ids.forEach(id => t.trai.gt[id] = sinhGt(id, 0));
      if (t.trai.gt.N9 === t.trai.gt.N5) t.trai.gt.N9 = t.trai.gt.N5 >= CF.cua_so[1] ? t.trai.gt.N5 - 1 : t.trai.gt.N5 + 1;
      K.lau_la.forEach(l => {
        const b = {}; TRUC.forEach(k => b[k] = Math.max(-90, Math.min(90, Math.round((rb(`ll ${l.id} ${k}`) - 0.5) * 100 + ((l.lech || {})[k] || 0)))));
        t.trai.lau_la[l.id] = { ten: l.ten, vai: l.vai, truc: b };
      });
    }
    return t;
  }
  // giá trị sai nhưng hợp lệ (người chơi nghe nhầm / bị mách sai), xác định theo hạt
  function sai(id, truth, k) {
    const d = K.tin[id];
    if (d.gia_tri === 'ngay') { const [a, b] = CF.cua_so; const dl = 1 + Math.floor(rb(k + ' d') * 3), s = rb(k + ' s') < 0.5 ? -1 : 1; let v = truth + s * dl; if (v < a || v > b) v = truth - s * dl; return Math.max(a, Math.min(b, v)) === truth ? truth + 1 : Math.max(a, Math.min(b, v)); }
    if (d.gia_tri === 'lau_la_gac') return truth === 'gac_ca1' ? 'gac_ca2' : 'gac_ca1';
    const ds = d.gia_tri.filter(v => v !== truth); return ds.length ? pick(ds, k) : truth;
  }
  const loiNoi = (id, gt) => {
    const d = K.tin[id], t = ensure();
    if (d.gia_tri === 'ngay') return d.text['*'].replace('{v}', gt);
    if (d.gia_tri === 'lau_la_gac') { const l = t.trai.lau_la[gt]; return d.text['*'].replace('{ten}', l.ten).replace('{vai}', l.vai); }
    return d.text[String(gt)];
  };
  const cu = id => {
    const t = ensure(), e = t.tin[id], d = K.tin[id]; if (!e) return false;
    if (d.han === 'canh') return e.ver < t.trai.ver;
    if (d.han === 'ngay') return t.ngay > e.gt;
    return false;
  };
  const co = (id, doMin) => { const e = ensure().tin[id]; return !!e && e.do >= (doMin || 1) && !cu(id); };
  const dung = id => { const t = ensure(), e = t.tin[id]; return !!e && !cu(id) && e.gt === t.trai.gt[id]; };

  // người chơi nhận một mẩu tin từ một nguồn. Đúng hay sai quyết định theo hạt + nguồn + ngày (hỏi lại cùng ngày ra cùng kết quả).
  function nhan(id, nguon) {
    const t = ensure(), d = K.tin[id], p = CF.do_dung[nguon]; if (!d || p == null) return null;
    const truth = t.trai.gt[id], k = `nhan ${id} ${nguon} ${t.ngay}`;
    const gt = d.loai === 'co_dinh' || rb(k) < p ? truth : sai(id, truth, k);
    const moi = { do: CF.do_tin[nguon], gt, nguon: [nguon], ngay: t.ngay, ver: t.trai.ver }, c = t.tin[id];
    if (c && !cu(id)) {
      if (c.nguon.includes(nguon)) return c;   // hỏi lại cùng một nguồn không thêm gì: chắc phải do hai nguồn KHÁC nhau
      if (c.gt === gt) { moi.do = 2; moi.nguon = c.nguon.includes(nguon) ? c.nguon : c.nguon.concat(nguon); }   // hai nguồn khớp → chắc
      else if (c.do > moi.do) { c.xung = gt; return c; }                                                          // nguồn mạnh hơn giữ chỗ, ghi điều trái ngược
      else { moi.xung = c.gt; }
    }
    t.tin[id] = moi; return moi;
  }
  // trại cảnh giác thêm n bậc: mỗi bậc đổi giờ gác (sự thật về ca, tiếng hiệu, người gác lơ đổi) → tin cũ thành «đã cũ»
  function canh(n, doi) {
    const t = ensure(), cu0 = t.canh_gac; t.canh_gac = Math.max(0, Math.min(CF.canh_tran, t.canh_gac + n));
    for (let i = cu0; i < t.canh_gac; i++) { t.trai.ver++; ids.filter(x => K.tin[x].han === 'canh').forEach(x => t.trai.gt[x] = sinhGt(x, t.trai.ver)); }
    if (t.canh_gac > cu0 && doi) doi.push('Trại siết gác: giờ gác đã đổi');
    return t.canh_gac;
  }
  TIN.ensure = ensure; TIN.nhan = nhan; TIN.canh = canh; TIN.co = co; TIN.cu = cu; TIN.dung = dung; TIN.loi = loiNoi;
  TIN.gt = id => ensure().trai.gt[id];
  TIN.dk = v => Object.entries(v || {}).every(([id, m]) => id[0] === '!' ? !co(id.slice(1), 1) : co(id, m));
  TIN.dkCanh = v => { const c = (ensure().canh_gac); return c >= v[0] && c <= v[1]; };
  TIN.ap = (h, doi) => {
    Object.entries(h.tin || {}).forEach(([id, nguon]) => { const e = nhan(id, nguon); if (e && doi) doi.push(`biết thêm về trại: ${K.tin[id].ten.toLowerCase()}`); });
    if (h.canh) canh(h.canh, doi);
  };
  TIN.chuDK = v => 'cần biết thêm về trại';

  const CANH = ['trại còn yên', 'trại hơi để ý', 'trại đang soi kỹ', 'trại siết hết cỡ'];
  TIN.html = () => {
    const t = ensure(), ds = Object.keys(t.tin); if (!ds.length) return '';
    const li = ds.map(id => {
      const e = t.tin[id], d = K.tin[id], c = cu(id);
      const nhan = c ? 'đã cũ' : e.do >= 2 ? 'biết chắc' : 'nghe đồn', ng = e.nguon.map(x => K.nguon[x]).join(' + ');
      return `<li class="${c ? 'mo' : ''}"><b>${esc(d.ten)}</b> · ${nhan}${e.xung != null ? ' · <span class="moi">hai nguồn nói khác nhau</span>' : ''}<br>${esc(loiNoi(id, e.gt))}<br><span class="mo">Nguồn: ${esc(ng)}${e.xung != null ? `. Có người lại nói: ${esc(loiNoi(id, e.xung))}` : ''}</span></li>`;
    }).join('');
    return `<h4>Điều đã biết về Hắc Phong Trại</h4><ul class="tran">${li}</ul>`;
  };
  // ---------- việc rò la (the_gioi/120 §16.3) ----------
  const RL = CF.rl, nb = N;
  Object.entries(K.viec || {}).forEach(([noi, ds]) => { const D = TL.D; D.viec[noi] = (D.viec[noi] || []).concat(ds); });
  Object.entries(K.ban_do || {}).forEach(([id, b]) => { TL.D.o[id] = b.o; TL.D.anh[id] = b.anh; });   // Hắc Phong Trại lên bản đồ thôn
  TL.CF.gia_cuu_chi = RL.gia_cuu_chi; TL.CF.gia_ruou = RL.gia_ruou;
  const chua = ids => ids.filter(i => !co(i, 1));
  // chọn tin người ta lỡ miệng: ưu tiên điều mình chưa biết (hoặc đã cũ); biết hết thì nghe lại để đối chiếu
  const chonTin = (ds, k) => { const c = chua(ds); return pick(c.length ? c : ds, k); };
  const doiTin = (id, nguon, doi) => { const e = nhan(id, nguon); if (e && doi) doi.push(`biết thêm về trại: ${K.tin[id].ten.toLowerCase()}`); return e; };
  let this_tin = "";
  const rel = cs => Math.min(1, (nb.T.cs[cs] || 0) / nb.F(nb.T.nac));
  TIN.lam = (noi, v) => {
    const t = ensure(); t.rl = t.rl || { n: 0, ghet: -99, chat: -1, ruou: 0 };
    let cn = 0; const r = t.rl, doi = [], k = `rl ${v.id} ${t.ngay} ${t.buoi} ${r.n++}`, x = () => rb(k + " " + cn++), L = (m, e) => { this_tin = e ? loiNoi(e.id, e.gt) : ""; return (m || []).map(l => [l[0], l[1].replace("{tin}", this_tin)]); };
    const g = v.gia ? nb.CF[v.gia] : 0; let lines, e = null, phut = 0;
    const lay = (ds, ng) => { const id = chonTin(ds, k + " t"), en = doiTin(id, ng, doi); return en && Object.assign({ id }, en); };
    const ll = id => t.trai.lau_la[id];
    if (v.id === "dot_nhap") return nb.T.mp ? null : TIN.batDot();   // cảnh đột nhập: dot_nhap.js
    switch (v.id) {
      case "hoi_cuu_chi": if (g) { nb.T.bac -= g; doi.push(`−${g} bạc`); } e = lay(["N0"], "cuu_chi"); lines = L([["", "Bạn đặt hũ rượu xuống trước mặt lão. Lão gõ bát ba tiếng, lâu mới mở mắt."], ["cai_cai", "{tin}"], ["cai_cai", "Muốn nó thì đi đêm, không có đường nào khác. Còn đi thế nào thì tự ngươi dò."]], e); break;
      case "tram_chat": {
        const ghet = t.ngay - r.ghet <= RL.ghet_ngay && x() < RL.ghet_he || t.canh_gac >= 2;
        r.chat = t.ngay;
        if (ghet) lines = L(v.loi.ghet);
        else if (x() < RL.chat_goc + RL.chat_ngo * rel("PER")) { e = lay(["N4", "N8", "N3"], "tram_ngoai"); lines = L(v.loi.ok, e); }
        else lines = L(v.loi.duoi);
        break;
      }
      case "tram_nan": {
        const quen = r.chat === t.ngay, p = x();
        if (!quen || t.canh_gac >= 2) lines = L(v.loi.chui);
        else if (p < RL.danh_goc * (1 - RL.nan_tin) + RL.danh_dam * (t.canh_gac ? 1 : 0)) { r.ghet = t.ngay; const h = Math.min(0.2, Math.max(0, nb.T.hp - 0.3)); nb.apDung({ hp: -h }, doi); lines = L(v.loi.danh); }
        else if (x() < RL.nan_tin + 0.2) { e = lay(["N7", "N4", "N8"], "tram_ngoai"); lines = L(v.loi.tin, e); }
        else lines = L(v.loi.chui);
        break;
      }
      case "chuoc_ruou": {
        const co_ = x() < 0.6; if (T().suat) T().suat[v.id] = (T().suat[v.id] || 0) + 1;
        if (!co_) { lines = [["", "Góc quán của Bàn Ba hôm nay trống. Bạn ngồi nhắm nháp một mình tới hết buổi."]]; break; }
        const bb = ll("hay_uong"); if (g) { nb.T.bac -= g; doi.push(`−${g} bạc`); }
        const nghi = RL.nghi_goc + RL.nghi_ngo * Math.min(1, r.ruou / 3) + 0.15 * (bb.truc.tu / 100); r.ruou++;
        if (x() < nghi) lines = L(v.loi.nghi);
        else { e = lay(["N3", "N6", "N8", "N9", "N1", "N2"], "ruou"); lines = L(v.loi.ok, e); }
        break;
      }
      case "rinh_canh": {
        const lo = Math.max(0.05, RL.lo_goc - RL.lo_agi * rel("AGI")), thay = RL.thay_goc * Math.min(1, rel("PER") / RL.thay_per), p = x();
        if (p < lo) { const h = Math.min(0.1, Math.max(0, nb.T.hp - 0.3)); nb.apDung({ hp: -h }, doi); canh(1, doi); lines = L(v.loi.lo); }
        else if (x() < thay) { e = lay(["N4", "N7", "N8", "N1"], "rinh"); lines = L(v.loi.ok, e); }
        else lines = L(v.loi.mu);
        if (v.cs) nb.apDung({ cs: v.cs }, doi, nb.CF.he_buoi);
        break;
      }
      case "doc_dau": {
        if (x() < RL.doc_goc + RL.doc_per * rel("PER")) { e = lay(["N9", "N5"], "doc_dau"); lines = L(v.loi.ok, e); if (!nb.T.co.bang_xe) { nb.apDung({ co: ["bang_xe"], manh: "Dấu xe: sắt chở lên trại mang dấu lò nhà họ Trịnh ở Trấn." }, doi); lines.push(["", "Trên một thanh sắt rơi lại bạn thấy dấu lò nhà họ Trịnh ở Trấn. Bạn chép lại dấu ấy: đây là bằng chứng ai cung sắt cho trại."]); } } else lines = L(v.loi.mu);
        break;
      }
      default: lines = [["", "..."]];
    }
    nb.nhat(v.ten + "."); nb.tiepBuoi();
    return { ten: v.ten, lines, doi, tran: null };
  };
  // lý trưởng minh oan mà người chơi đã có tâm pháp (từ trại): ông cho bạc, không cho khẩu quyết nữa, vẫn hộ pháp (the_gioi/120 §22)
  RL.ly_bac = RL.ly_bac || 60;
  TIN.lyDaCo = (lines, doi) => {
    nb.apDung({ bac: RL.ly_bac }, doi);
    return lines.map(l => /khẩu quyết/.test(l[1]) ? ["huyen_lenh", "Ngươi đã có đường tu trong người rồi, ta chẳng cho thêm khẩu quyết. Cầm lấy ít bạc. Tối tối sang đây, ta hộ pháp cho ngươi vận cho vững. Ta cần một người đủ sức cùng lên đó."] : l);
  };
  const m0 = TL.moiVan; TL.moiVan = function () { const r = m0.apply(this, arguments); ensure(); return r; };
})();
