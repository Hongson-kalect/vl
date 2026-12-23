/* LOI — chữ và lời theo mã khoá, kiểu i18n (the_gioi/166 §3; chốt 2026-12-23: dựng khung trước, câu chữ kĩ để sau).
   - LOI.t(khoa, bien): chữ giao diện, nhãn, dòng nhật ký. Khoá có nghĩa, phân cấp bằng dấu chấm: 'thue.khoa.het_suat'.
   - LOI.noi(khoa, { p, bien }): lời nhân vật p. Lọc mục khớp `khi`, lấy mục khớp nhiều mẩu nhất, chọn biến thể theo hạt, tránh câu vừa nói; không có thì lùi khoá cha.
   - LOI.xung(p): cặp tự xưng / gọi người chơi theo bảng xưng hô.
   Thiếu khoá: trả chính mã khoá (nhìn thấy là biết thiếu) và ghi vào LOI.thieu. Dữ liệu: demo/data_loi.js, sinh bằng tools/he/x28_xuat_loi.js. */
(function () {
  'use strict';
  const D = window.DATA_LOI || { chu: {}, muc: {}, xung: [] }, LOI = window.LOI = { thieu: {} };
  const TD = ['thu_dich', 'lanh_nhat', 'trung_lap', 'than_thien', 'tin_can'], co1 = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const thieu = k => { LOI.thieu[k] = (LOI.thieu[k] || 0) + 1; return k; };
  // biến thiếu → null (câu đó không dùng được)
  const thay = (c, b) => { let du = true; const r = String(c).replace(/\{([A-Za-z_]+)\}/g, (_, k) => { if (b && b[k] != null) return b[k]; du = false; return '{' + k + '}'; }); return { r, du }; };
  LOI.co = k => co1(D.chu, k) || co1(D.muc, k);
  LOI.t = (k, b) => { if (!co1(D.chu, k)) return thieu(k); const z = thay(D.chu[k], b); if (!z.du) thieu(k + ' (thiếu biến)'); return z.r; };

  // ---- điều kiện `khi` (loi_thoai/00-quy-uoc-chung.md §3) ----
  const mau = (a, p, x) => {
    let m; const td = x.td || (p && typeof thaiDo === 'function' ? thaiDo(p) : 'trung_lap');
    if ((m = a.match(/^td(==|>=|<=)(\w+)$/))) { const i = TD.indexOf(td), j = TD.indexOf(m[2]); return m[1] === '==' ? i === j : m[1] === '>=' ? i >= j : i <= j; }
    if ((m = a.match(/^ta\.(than_phan|gioi|tuoi|nghe)==(\w+)$/))) return !!p && String(m[1] === 'than_phan' ? p.tp : p[m[1]]) === m[2];
    if (a === 'ta.thu_linh') return !!p && !!(DATA.thu_the_luc && p.cv && window.TLQ && TLQ.dau && TLQ.dau(p));
    if ((m = a.match(/^ta\.(\w+)$/))) return !!p && ((p.tag_w || {})[m[1]] || 0) > 0;
    if ((m = a.match(/^quan_he==(\w+)$/))) return x.quan_he === m[1];
    if ((m = a.match(/^mua==(\w+)$/))) return x.mua ? x.mua === m[1] : !!window.CO && !!CO.co(m[1]);
    if ((m = a.match(/^nghe\.(\w+)$/))) {
      const k = m[1]; if (x.nghe && k in x.nghe) return !!x.nghe[k];
      if (k === 'truy_na') return !!window.CO && !!CO.co('truy_na');
      if (k === 'cung_mon') return !!p && !!p.k && !!(S.thanh_vien || {})[p.k];
      if (k === 'nac_cao') return !!p && S.nac >= p.nac + 3; if (k === 'nac_thap') return !!p && S.nac <= p.nac - 3;
      return false;
    }
    if ((m = a.match(/^co\.(\w+)$/))) { try { return !!window.CO && !!CO.co(m[1]); } catch (e) { return false; } }
    return false;
  };
  // { ok, so }: có khớp không và khớp mấy mẩu (để chọn mục sát nhất). Biểu thức chỉ còn 0 / 1 và phép logic khi tính.
  const xet = (khi, p, x) => {
    if (!khi) return { ok: true, so: 0 }; let so = 0;
    const s = khi.replace(/[A-Za-z_.]+(?:(?:==|>=|<=)\w+)?/g, a => { const v = mau(a, p, x); if (v) so++; return v ? '1' : '0'; });
    if (!/^[01&|!()\s]+$/.test(s)) return { ok: false, so: 0 };
    return { ok: !!Function('return (' + s + ')')(), so };
  };
  LOI.xet = (khi, p, x) => xet(khi, p, x || {}).ok;
  LOI.xung = (p, x) => {
    const l = (D.xung || []).find(l => xet(l.khi, p, x || {}).ok) || { toi: 'ta', ban: 'ngươi' }, hon = !!p && p.nac >= S.nac;
    // bảng có thể rẽ theo vai trên / dưới (so cảnh giới), giới, tuổi người nghe
    const lay = (v, gioi, tren, tre) => { while (v && typeof v === 'object') v = v[tren ? 'lon_hon' : 'nho_hon'] || v[gioi] || (tre && v.tre) || v.khac || Object.values(v)[0]; return v; };
    return { toi: lay(l.toi, p && p.gioi === 'nu' ? 'nu' : 'nam', hon), ban: lay(l.ban, (S.hero || {}).gioi === 'nu' ? 'nu' : 'nam', !hon, (S.hero || {}).tuoi !== 'lao') };
  };
  const Hoa = s => s.charAt(0).toUpperCase() + s.slice(1), vua = {};
  LOI.noi = (khoa, nc) => {
    nc = nc || {}; const p = nc.p || null, z = LOI.xung(p, nc), b = Object.assign({ toi: z.toi, ban: z.ban, Toi: Hoa(z.toi), Ban: Hoa(z.ban), ten: p && p.ten }, nc.bien);
    for (let k = khoa; k; k = k.includes('.') ? k.slice(0, k.lastIndexOf('.')) : '') {
      const ds = (D.muc[k] || []).map(m => { const v = xet(m.khi, p, nc); return v.ok && { so: v.so, cau: m.cau.map(c => thay(c, b)).filter(c => c.du).map(c => c.r) }; }).filter(m => m && m.cau.length);
      if (!ds.length) continue; const cao = Math.max(...ds.map(m => m.so)); let L = ds.filter(m => m.so === cao).flatMap(m => m.cau);
      const ai = (p ? p.id : 'x') + '|' + k; if (L.length > 1) L = L.filter(c => c !== vua[ai]);
      const h = window.RNG && RNG.bam ? RNG.bam(['loi', ai, S.ngay, S.gio || 0].join('|')) : 0; return (vua[ai] = L[Math.floor(h * L.length) % L.length]);
    }
    return thieu(khoa);
  };
})();
