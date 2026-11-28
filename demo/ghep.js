/* Bộ ghép chân dung độc lập (port từ tools/anh/web/index.html: compose, outfitHtml, headK, outfitFit, hairFit, skinFit).
   Cần window.CD (chan_dung/goi.js). Dùng:
     await Ghep.ve({face:'f01_tron', eyes:id, brows:id, nose:id, mouth:id, hairBack:id|null, hairFront:id|null, outfit:id, beard:id|null, hairColor:'#9aa0a8'|null})
       -> canvas toàn khung (chưa cắt)    ;   Ghep.khung(canvas_meta, 'bust'|'full') -> canvas đã cắt
     Ghep.chanDung(spec, 'bust'|'full')  -> Promise<canvas> (có nhớ đệm theo khoá spec)
*/
(function () {
  const CD = window.CD; if (!CD) { console.warn('Ghep: thiếu window.CD'); return; }
  const BASE = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^/]*$/, '') : '') + 'chan_dung/';
  const FACE = {}, DET = {};
  CD.faces.forEach(f => FACE[f.code] = f); for (const t in CD.d) for (const d of CD.d[t]) { d.t = t; DET[d.id] = d; }
  const P = CD.params, WAIST_K = CD.waistK || 1.45, FEATS = ['brows', 'eyes', 'nose', 'mouth'];
  const imgs = new Map();
  function load(p) { if (!imgs.has(p)) imgs.set(p, new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = BASE + p; })); return imgs.get(p); }
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const slot = (f, s) => f.slots[s] ? { x: f.slots[s].x, y: f.slots[s].y } : null;
  const slotScale = (f, s) => f.slots[s] && f.slots[s].s !== undefined ? f.slots[s].s : 1;
  const slotGap = (f, s) => f.slots[s] && f.slots[s].g !== undefined ? f.slots[s].g : null;

  // ---- đổi màu tóc: bản canvas của SVG filter hairTint (độ sáng -> bảng 9 mức theo màu) ----
  const tintCache = new Map();
  function tintRamp(hex) { const c = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255), N = 9, out = [[], [], []];
    for (let t = 0; t < N; t++) { const L = Math.pow(t / (N - 1), 0.55); for (let k = 0; k < 3; k++) out[k].push(L < 0.5 ? c[k] * (0.12 + 0.88 * (L / 0.5)) : c[k] + (1 - c[k]) * ((L - 0.5) / 0.5) * 0.75); } return out; }
  function tinted(im, key, hex) {
    const k = key + '|' + hex; if (tintCache.has(k)) return tintCache.get(k);
    const c = mk(im.naturalWidth, im.naturalHeight), x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const id = x.getImageData(0, 0, c.width, c.height), p = id.data, R = tintRamp(hex), N = 8, lut = [0, 1, 2].map(ch => { const a = new Uint8ClampedArray(256); for (let v = 0; v < 256; v++) { const t = v / 255 * N, i = Math.min(N - 1, Math.floor(t)), f = t - i; a[v] = (R[ch][i] + (R[ch][i + 1] - R[ch][i]) * f) * 255; } return a; });
    for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const L = Math.round(0.213 * p[i] + 0.715 * p[i + 1] + 0.072 * p[i + 2]); p[i] = lut[0][L]; p[i + 1] = lut[1][L]; p[i + 2] = lut[2][L]; }
    x.putImageData(id, 0, 0); tintCache.set(k, c); return c;
  }

  function hairFit(d, f, kind) {
    const pts = d.pts; if (!pts) return null;
    const T = slot(f, 'hair_top'), L = slot(f, 'hair_left'), R = slot(f, 'hair_right'), B = slot(f, kind === 'hair_back' ? 'hair_back_bottom' : 'brow_furrow'); if (!(T && L && R && B)) return null;
    const sx = (R.x - L.x) / Math.max(1, pts.right[0] - pts.left[0]), sy = (B.y - T.y) / Math.max(1, pts.bottom[1] - pts.top[1]);
    return { sx, sy, x: L.x - pts.left[0] * sx, y: T.y - pts.top[1] * sy };
  }
  function outfitFit(d, f) {
    const pts = d.pts; if (!pts || !pts.top || !pts.left || !pts.right) return null; const N = slot(f, 'outfit_neck'); if (!N) return null;
    const s = (f.hw * WAIST_K / Math.max(1, pts.right[0] - pts.left[0])) * (d.sc ?? 1) * slotScale(f, 'outfit_neck'); return { s, x: N.x - pts.top[0] * s, y: N.y - pts.top[1] * s };
  }
  function skinFit(d, f) {
    const pts = d.pts; if (!pts || !pts.left || !pts.right) return null; const Lf = slot(f, 'skin_cheek_l'), Rf = slot(f, 'skin_cheek_r'); if (!(Lf && Rf)) return null;
    const s = Math.hypot(Rf.x - Lf.x, Rf.y - Lf.y) / Math.max(1, Math.hypot(pts.right[0] - pts.left[0], pts.right[1] - pts.left[1]));
    return { s, x: (Lf.x + Rf.x) / 2 - (pts.left[0] + pts.right[0]) / 2 * s, y: (Lf.y + Rf.y) / 2 - (pts.left[1] + pts.right[1]) / 2 * s };
  }
  function outfitMasked(img, d, f, k, hk) {      // trang phục: kẹp từ đường cằm xuống + mờ dọc + chỉ mờ giữa cổ (bản canvas của outfitHtml)
    const dw = d.w * k.s, dh = d.h * k.s, c = mk(dw, dh), x = c.getContext('2d');
    const chinY = hk ? hk.N.y - (hk.N.y - f.chin) * hk.fs : f.chin, hs_ = (f.chin - f.ht) * (hk ? hk.fs : 1);
    const cy = Math.max(0, chinY - P.outfitLift * hs_ - k.y), fade = P.outfitFade * hs_;
    x.drawImage(img, 0, 0, dw, dh);
    const m = mk(dw, dh), mx = m.getContext('2d'), y0 = cy + fade * P.outfitFadeT, y1 = cy + fade;
    const g = mx.createLinearGradient(0, y0, 0, Math.max(y1, y0 + 0.01)); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
    mx.fillStyle = g; mx.fillRect(0, cy, dw, dh - cy + 1);
    const sw = f.nsw, NN = slot(f, 'outfit_neck');
    if (sw > 0 && NN) {
      const hw = f.hw * (hk ? hk.fs : 1), nx = NN.x - k.x, e_ = 0.1 * hw, a = nx - sw * hw, b = nx + sw * hw;
      const st = v => Math.min(1, Math.max(0, v / dw)), gh = mx.createLinearGradient(0, 0, dw, 0);
      gh.addColorStop(0, 'rgba(0,0,0,1)'); gh.addColorStop(st(a - e_), 'rgba(0,0,0,1)'); gh.addColorStop(st(a), 'rgba(0,0,0,0)'); gh.addColorStop(st(b), 'rgba(0,0,0,0)'); gh.addColorStop(st(b + e_), 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,1)');
      mx.fillStyle = gh; mx.fillRect(0, cy, dw, dh - cy + 1);
    }
    x.globalCompositeOperation = 'destination-in'; x.drawImage(m, 0, 0);
    return c;
  }

  // Tông da: 0 = da chuẩn của gói (#f7e8dc, rất sáng); 1-5 nhân thêm màu (multiply) lên lớp mặt + cổ
  const DA = ['#f7e8dc', '#f0d6bf', '#e3bd98', '#cf9f76', '#b57f58', '#96623f'], DA_TEN = ['Trắng sứ', 'Ngà', 'Vàng nhạt', 'Rám nắng', 'Nâu mật', 'Nâu đồng'];
  // Bảng tông da có thể chỉnh ở trang tools/anh/web (lưu demo/chan_dung/da.json); không có / lỗi thì dùng bảng trên
  try { fetch('chan_dung/da.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.da) && j.da.length === 6 && j.da.every(c => /^#[0-9a-f]{6}$/i.test(c))) { DA.splice(0, 6, ...j.da); if (Array.isArray(j.ten) && j.ten.length === 6) DA_TEN.splice(0, 6, ...j.ten); daCache.clear(); } }).catch(() => {}); } catch (e) {}
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const daCache = new Map();
  function daFace(im, key, da) {
    if (!da || !DA[da]) return im; const k = key + '|' + da; if (daCache.has(k)) return daCache.get(k);
    const b = rgb(DA[0]), t = rgb(DA[da]), c = mk(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0);
    x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${t.map((v, i) => Math.min(255, Math.round(v / b[i] * 255))).join(',')})`; x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0); daCache.set(k, c); return c;
  }
  // spec: {face, eyes, brows, nose, mouth, hairBack, hairFront, outfit, beard, hairColor, da}
  async function ve(spec) {
    const f = FACE[spec.face]; if (!f) throw new Error('mặt ' + spec.face);
    const O = spec.outfit != null ? DET[spec.outfit] : null, ok = O && outfitFit(O, f), hk0 = ok ? slot(f, 'outfit_neck') : null;
    const hk = hk0 && Math.abs(f.hs - 1) > 1e-3 ? { fs: f.hs, N: hk0 } : null;
    const need = { face: f.img }; ['eyes', 'brows', 'nose', 'mouth', 'hairBack', 'hairFront', 'outfit', 'beard'].forEach(k => { if (spec[k] != null && DET[spec[k]]) need[k] = DET[spec[k]]; });
    const skinD = CD.d.cheek_tint[0];
    const L = {};
    await Promise.all([load(f.img).then(i => L.face = i), ...Object.entries(need).filter(([k]) => k !== 'face').map(([k, d]) => load(d.img).then(i => L[k] = i)), ...FEATS.map(t => { const d = DET[spec[t]]; return d && d.sh ? load(d.sh).then(i => L[t + 'Sh'] = i) : 0; }), skinD ? load(skinD.img).then(i => L.skin = i) : 0]);
    if (spec.da && L.face) L.face = daFace(L.face, f.img, spec.da);
    const oBottom = ok ? slot(f, 'outfit_neck') && outfitFit(O, f).y + O.h * outfitFit(O, f).s : 0;
    // hộp bao thật của tóc (sau co đầu) + trang phục: mở canvas để tóc cao / tóc gió / tóc dài không bị cắt
    const tf = (x, y) => hk ? [hk.N.x + (x - hk.N.x) * hk.fs, hk.N.y + (y - hk.N.y) * hk.fs] : [x, y];
    let hx0 = Infinity, hy0 = Infinity, hx1 = -Infinity, hy1 = -Infinity;
    [['hairBack', 'hair_back'], ['hairFront', 'hair_front']].forEach(([k, kind]) => { const d = spec[k] != null && DET[spec[k]], t = d && hairFit(d, f, kind); if (!t) return; const p0 = tf(t.x, t.y), p1 = tf(t.x + d.w * t.sx, t.y + d.h * t.sy); hx0 = Math.min(hx0, p0[0]); hy0 = Math.min(hy0, p0[1]); hx1 = Math.max(hx1, p1[0]); hy1 = Math.max(hy1, p1[1]); });
    const ofk = ok && slot(f, 'outfit_neck') ? outfitFit(O, f) : null, oX0 = ofk ? ofk.x : Infinity, oX1 = ofk ? ofk.x + O.w * ofk.s : -Infinity;      // hộp ngang trang phục: tay khoanh / tay áo rộng không bị cắt
    const lX0 = Math.min(hx0, oX0), lX1 = Math.max(hx1, oX1);
    const hasHair = hx0 < Infinity, PAD = 4, ox = Math.ceil(Math.max(0, -Math.min(0, lX0)) + (lX0 < 0 ? PAD : 0)), oy = Math.ceil(Math.max(0, -Math.min(0, hy0)) + (hy0 < 0 ? PAD : 0));
    const W = Math.ceil(Math.max(f.w, lX1 > -Infinity ? lX1 : 0) + ox), H = Math.ceil(Math.max(f.h, oBottom, hasHair ? hy1 : 0) + oy), cv = mk(W, H), cx = cv.getContext('2d'); cx.translate(ox, oy);
    const withHead = (fn) => { cx.save(); if (hk) { cx.translate(hk.N.x, hk.N.y); cx.scale(hk.fs, hk.fs); cx.translate(-hk.N.x, -hk.N.y); } fn(); cx.restore(); };
    const hairDraw = (d, kind, im) => { const t = hairFit(d, f, kind); if (!t || !im) return; let src = im; if (spec.hairColor) src = tinted(im, d.id, spec.hairColor); cx.drawImage(src, t.x, t.y, d.w * t.sx, d.h * t.sy); };
    // --- dưới trang phục (trong co đầu) ---
    withHead(() => {
      if (spec.hairBack != null && L.hairBack) hairDraw(DET[spec.hairBack], 'hair_back', L.hairBack);
      if (L.face) {
        if (ok) {
          const clipY = f.chin + P.neckLen * (f.chin - f.ht), fb = P.neckFade * (f.chin - f.ht);
          // dải mờ: gradient phải phủ đúng đoạn [clipY-fb, clipY]; phần dưới clipY bị xoá
          const c2 = mk(f.w, f.h), x2 = c2.getContext('2d'); x2.drawImage(L.face, 0, 0, f.w, f.h); x2.globalCompositeOperation = 'destination-in';
          const m = mk(f.w, f.h), mx = m.getContext('2d'); mx.fillStyle = '#000'; mx.fillRect(0, 0, f.w, clipY - fb);
          if (fb > 0.5) { const g2 = mx.createLinearGradient(0, clipY - fb, 0, clipY); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); mx.fillStyle = g2; mx.fillRect(0, clipY - fb, f.w, fb); } else mx.fillRect(0, 0, f.w, clipY);
          x2.drawImage(m, 0, 0); cx.drawImage(c2, 0, 0);
        } else cx.drawImage(L.face, 0, 0, f.w, f.h);
      }
      if (L.skin && f.gender !== 'nam') { /* nam: không má hồng */ const k = skinFit(skinD, f); if (k) { cx.globalAlpha = skinD.op ?? 1; cx.drawImage(L.skin, k.x, k.y, skinD.w * k.s, skinD.h * k.s); cx.globalAlpha = 1; } }
    });
    // --- trang phục ---
    if (ok && L.outfit) { const k = outfitFit(O, f); cx.drawImage(outfitMasked(L.outfit, O, f, k, hk), k.x, k.y); }
    // --- trên trang phục: mày/mắt/mũi/miệng, râu, tóc trước ---
    withHead(() => {
      for (const t of FEATS) {
        const d = DET[spec[t]]; if (!d || !L[t]) continue; const p = slot(f, t); if (!p) continue;
        const s = (d.shw ? f.hw / d.shw : 1) * (d.sc ?? 1) * slotScale(f, t), gp = slotGap(f, t), nat = d.sides ? Math.abs(d.sides[1][0] - d.sides[0][0]) / 2 * s : null;
        const L0 = p.x - d.ax * s, T0 = p.y - d.ay * s, dw = d.w * s, dh = d.h * s, ims = [L[t + 'Sh'], L[t]].filter(Boolean);
        if (gp != null && nat != null && d.scx != null && d.rx0 != null) {
          const dl = gp - nat, lx = (d.scx - d.rx0) * s;
          for (const im of ims) { const iw = im.naturalWidth, ih = im.naturalHeight, sxp = iw / dw;
            cx.drawImage(im, 0, 0, lx * sxp, ih, L0 - dl, T0, lx, dh); cx.drawImage(im, lx * sxp, 0, iw - lx * sxp, ih, L0 + lx + dl, T0, dw - lx, dh); }
        } else for (const im of ims) cx.drawImage(im, L0, T0, dw, dh);
      }
      if (spec.beard != null && L.beard) {
        const d = DET[spec.beard];
        for (const kk of (d.slots && d.slots.length ? d.slots : [1])) { const code = kk === 1 ? 'face_beard' : 'face_beard_' + kk, p = slot(f, code); if (!p) continue;
          const s = (d.shw ? f.hw / d.shw : 1) * (d.sc ?? 1) * slotScale(f, code); cx.drawImage(L.beard, p.x - d.ax * s, p.y - d.ay * s, d.w * s, d.h * s); }
      }
      if (spec.hairFront != null && L.hairFront) hairDraw(DET[spec.hairFront], 'hair_front', L.hairFront);
    });
    const hs = hk ? hk.fs : 1, N = slot(f, 'outfit_neck') || { x: f.cx, y: f.chin };
    const tY = hk ? N.y - (N.y - f.ht) * hs : f.ht, cY = hk ? N.y - (N.y - f.chin) * hs : f.chin;
    return { canvas: cv, f, headTop: tY + oy, chin: cY + oy, cx: (hk ? N.x - (N.x - f.cx) * hs : f.cx) + ox, hw: f.hw * hs, bottom: (oBottom || f.h) + oy, hairTop: hasHair ? hy0 + oy : null, hairL: hasHair ? hx0 + ox : null, hairR: hasHair ? hx1 + ox : null, oL: ofk ? oX0 + ox : null, oR: ofk ? oX1 + ox : null, W, H };
  }

  // cắt khung: bust = đầu + vai (thẻ), full = cả người (hộp thoại)
  function khung(r, kieu, outW) {
    const hw = r.hw, h = r.chin - r.headTop; let w = (kieu === 'full' ? 2.9 : 2.3) * hw, y0 = r.headTop - h * 0.1, y1;
    if (r.hairTop != null) y0 = Math.min(y0, r.hairTop - h * 0.04);      // đỉnh tóc thật + chút lề, không kẹp ở 0
    if (kieu === 'full' && r.hairL != null) w = Math.max(w, 2 * Math.max(r.cx - r.hairL, r.hairR - r.cx) + hw * 0.1);
    if (kieu === 'full' && r.oL != null) w = Math.max(w, 2 * Math.max(r.cx - r.oL, r.oR - r.cx) + hw * 0.06);      // đủ rộng cho cả trang phục (tay)
    y0 = Math.max(0, y0); y1 = kieu === 'full' ? r.bottom : Math.min(r.bottom, r.chin + h * 0.95); const x0 = r.cx - w / 2, hh = y1 - y0;
    const sc = (outW || 256) / w, c = mk(w * sc, hh * sc), x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    x.drawImage(r.canvas, x0, y0, w, hh, 0, 0, w * sc, hh * sc); return c;
  }
  const cache = new Map();
  function chanDung(spec, kieu, outW) {
    const key = JSON.stringify(spec) + '|' + kieu + '|' + (outW || 256);
    if (!cache.has(key)) cache.set(key, ve(spec).then(r => khung(r, kieu, outW)));
    return cache.get(key);
  }
  window.Ghep = { ve, khung, chanDung, FACE, DET, CD, DA, DA_TEN };
})();
