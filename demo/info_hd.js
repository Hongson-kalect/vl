// Tab Info: kiểm tra tài sản hình hành động nhân vật (HD, sinh bởi tools/anh/t210_manifest_hinh_dong.py).
// Xem từng ID, ghép thử tóc sau / màu mắt / màu tóc, đánh dấu lỗi (lưu trong trình duyệt) để sửa lại ảnh AI vẽ hỏng.
(function () {
  const KEY = 'hd_loi', LS = { get() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }, set(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } } };
  const F = { vk: '', gioi: '', tt: '', loi: false }; let sel = null, ui = { toc: 'khong', mat: '#c0392b', matOn: false, tocMau: '#1c181a', nen: '#e8e0ce', neo: false };
  const cache = {}; const img = id => cache[id] || (cache[id] = (() => { const i = new Image(); i.src = HD.ids.find(x => x.id === id).file; i.onload = () => { if (sel === id) ve(); }; return i; })());

  function tocSau(c, w, h, neo, kieu, col) {  // cùng thuật toán với t209.toc_sau (hướng -1: gáy bên trái)
    if (kieu === 'khong' || !neo) return; const ex = neo.mat[0], ey = neo.mat[1], r = neo.r, top = neo.dinh, hu = -1, cx = ex + hu * r * 0.55, hy = (top + ey) / 2;
    c.fillStyle = col; c.beginPath();
    if (kieu === 'bun') { c.arc(cx + hu * r * 0.1, top + r * 0.12, r * 0.4, 0, 7); c.fill(); return; }
    const n = 14, L = r * 3.6, w0 = r * 0.85, lf = [], rt = [];
    for (let i = 0; i <= n; i++) { const t = i / n, yy = hy + t * L, sw = hu * r * 0.35 * Math.sin(t * 2.2), ww = w0 * Math.pow(1 - t, 0.7) * (1 + 0.15 * Math.sin(t * 9)) + r * 0.04, xc = cx + hu * r * 0.25 + sw; lf.push([xc - ww, yy]); rt.push([xc + ww, yy]); }
    lf.concat(rt.reverse()).forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill();
    c.beginPath(); c.ellipse((cx - r * 0.95 + cx + r * 0.75) / 2, (top + r * 0.05 + ey + r * 0.6) / 2, r * 0.85, (ey + r * 0.55 - top) / 2, 0, 0, 7); c.fill();
  }
  function ve() {
    const cv = document.getElementById('hd_cv'); if (!cv || !sel) return; const a = HD.ids.find(x => x.id === sel), im = img(sel); if (!im.complete || !im.naturalWidth) return;
    const w = a.w || im.naturalWidth, h = a.h || im.naturalHeight; cv.width = w; cv.height = h; cv.style.height = Math.min(520, h) + 'px'; const c = cv.getContext('2d'); c.fillStyle = ui.nen; c.fillRect(0, 0, w, h);
    tocSau(c, w, h, a.neo, ui.toc, ui.tocMau);
    const t = document.createElement('canvas'); t.width = w; t.height = h; const tc = t.getContext('2d'); tc.drawImage(im, 0, 0, w, h);
    if (ui.matOn) {  // đổi màu mắt: điểm đỏ bão hoà -> màu mới giữ độ sáng
      const d = tc.getImageData(0, 0, w, h), p = d.data, m = parseInt(ui.mat.slice(1), 16), R = m >> 16, G = (m >> 8) & 255, B = m & 255;
      for (let i = 0; i < p.length; i += 4) { const r = p[i], g = p[i + 1], b = p[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (p[i + 3] > 80 && r === mx && mx > 128 && (mx - mn) / mx > 0.6 && g < r * 0.5 && b < r * 0.5) { const k = Math.min(1.1, Math.max(0.5, mx / 230)); p[i] = R * k; p[i + 1] = G * k; p[i + 2] = B * k; } }
      tc.putImageData(d, 0, 0);
    }
    c.drawImage(t, 0, 0);
    if (ui.neo && a.neo) { c.strokeStyle = '#00a'; c.lineWidth = 2; c.beginPath(); c.arc(a.neo.mat[0], a.neo.mat[1], 6, 0, 7); c.stroke(); c.strokeStyle = '#0a0'; c.strokeRect(a.neo.mat[0] - a.neo.r, a.neo.dinh, a.neo.r * 2, (a.neo.mat[1] - a.neo.dinh) * 2); }
  }
  function chiTiet() {
    const el = document.getElementById('hd_ct'); if (!sel) { el.innerHTML = '<span class="m">Bấm một ô để xem chi tiết, thử tóc sau và màu mắt.</span>'; return; }
    const a = HD.ids.find(x => x.id === sel), loi = LS.get(), L = loi[sel] || { on: false, note: '' }, op = (v, t, cur) => `<option value="${v}"${cur === v ? ' selected' : ''}>${t}</option>`;
    el.innerHTML = `<div style="display:flex;gap:10px;flex-wrap:wrap"><canvas id="hd_cv" style="max-width:100%;border:1px solid var(--line)"></canvas><div style="font-size:12px;line-height:1.55;min-width:230px;flex:1">
      <div><b>${a.id}</b> ${L.on ? '<span class="tag bad">LỖI</span>' : ''}</div>
      <div class="m">${HD.vk_ten[a.vk]} · ${a.gioi === 'nam' ? 'nam' : 'nữ'} · ${HD.tt_ten[a.tt]} · seed ${a.seed}</div>
      <div class="m">Ảnh gốc: ${a.goc}<br>Ảnh dùng: demo/${a.file}<br>Đo: áo khoá ${(a.kt.ao * 100).toFixed(0)}%, điểm mắt đỏ ${a.kt.mat_do}${a.neo ? `, neo mắt (${a.neo.mat}), đỉnh đầu y=${a.neo.dinh}, r=${a.neo.r}` : ''}</div>
      <div>Dùng cho kiểu: <span class="m">${a.dung_cho.join(', ') || '—'}</span></div>
      ${a.canh_bao.length ? `<div style="color:var(--bad)">Cảnh báo tự động: ${a.canh_bao.join('; ')}</div>` : ''}
      <hr style="border:0;border-top:1px solid var(--line)">
      <div>Tóc sau <select id="hd_toc">${op('khong', 'không', ui.toc)}${op('bun', 'búi cao', ui.toc)}${op('xoa', 'thả xuống', ui.toc)}</select> màu <input type="color" id="hd_tm" value="${ui.tocMau}"></div>
      <div><label><input type="checkbox" id="hd_mo"${ui.matOn ? ' checked' : ''}> đổi màu mắt</label> <input type="color" id="hd_m" value="${ui.mat}"> nền <input type="color" id="hd_n" value="${ui.nen}"> <label><input type="checkbox" id="hd_neo"${ui.neo ? ' checked' : ''}> neo đầu</label></div>
      <hr style="border:0;border-top:1px solid var(--line)">
      <div><label><input type="checkbox" id="hd_l"${L.on ? ' checked' : ''}> đánh dấu ảnh lỗi cần vẽ lại</label></div>
      <textarea id="hd_note" rows="2" style="width:100%" placeholder="lỗi gì (kiếm kép, há miệng, bóng đất, sai tay...)">${L.note || ''}</textarea>
      <div class="m" style="word-break:break-all">Vẽ lại: <code>${a.lenh}</code></div></div></div>`;
    const set = (id, f) => { const e = document.getElementById(id); e.onchange = e.oninput = () => { f(e); ve(); }; };
    set('hd_toc', e => ui.toc = e.value); set('hd_tm', e => ui.tocMau = e.value); set('hd_mo', e => ui.matOn = e.checked); set('hd_m', e => { ui.mat = e.value; ui.matOn = true; document.getElementById('hd_mo').checked = true; });
    set('hd_n', e => ui.nen = e.value); set('hd_neo', e => ui.neo = e.checked);
    const sv = () => { const o = LS.get(); o[sel] = { on: document.getElementById('hd_l').checked, note: document.getElementById('hd_note').value }; if (!o[sel].on && !o[sel].note) delete o[sel]; LS.set(o); luoi(); };
    document.getElementById('hd_l').onchange = () => { sv(); chiTiet(); ve(); }; document.getElementById('hd_note').onchange = sv; ve();
  }
  function luoi() {
    const loi = LS.get(), ds = HD.ids.filter(a => (!F.vk || a.vk === F.vk) && (!F.gioi || a.gioi === F.gioi) && (!F.tt || a.tt === F.tt) && (!F.loi || (loi[a.id] && loi[a.id].on) || a.canh_bao.length));
    document.getElementById('hd_gr').innerHTML = ds.map(a => { const l = loi[a.id] && loi[a.id].on; return `<div class="hdc" data-id="${a.id}" style="width:74px;border:2px solid ${a.id === sel ? 'var(--acc)' : l ? 'var(--bad)' : 'var(--line)'};border-radius:5px;cursor:pointer;font-size:9px;text-align:center;background:#e8e0ce22"><img src="${a.file}" loading="lazy" style="height:92px;max-width:70px;object-fit:contain;display:block;margin:2px auto"><div style="word-break:break-all;line-height:1.1">${a.id.slice(3)}${a.canh_bao.length ? ' ⚠' : ''}</div></div>`; }).join('') || '<span class="m">Không có tài sản khớp bộ lọc.</span>';
    document.getElementById('hd_cnt').textContent = `${ds.length}/${HD.ids.length} tài sản, ${Object.values(loi).filter(x => x.on).length} đánh dấu lỗi, ${HD.ids.filter(a => a.canh_bao.length).length} cảnh báo tự động`;
    document.querySelectorAll('.hdc').forEach(e => e.onclick = () => { sel = e.dataset.id; luoi(); chiTiet(); });
  }
  window.drawInfoHD = function (el) {
    if (typeof HD === 'undefined') { el.innerHTML = '<span class="m">Chưa có hinh_dong.js (chạy tools/anh/t210_manifest_hinh_dong.py).</span>'; return; }
    const op = (o, cur) => Object.keys(o).map(k => `<option value="${k}"${cur === k ? ' selected' : ''}>${o[k]}</option>`).join('');
    el.innerHTML = `<div style="font-size:12px"><b>Info: tài sản hình hành động (HD)</b> <span class="m">ID = HD.vũ khí.giới.tư thế</span><br>
      <select id="fv"><option value="">mọi vũ khí</option>${op(HD.vk_ten, F.vk)}</select> <select id="fg"><option value="">cả hai giới</option><option value="nam"${F.gioi === 'nam' ? ' selected' : ''}>nam</option><option value="nu"${F.gioi === 'nu' ? ' selected' : ''}>nữ</option></select>
      <select id="ft"><option value="">mọi tư thế</option>${op(HD.tt_ten, F.tt)}</select> <label><input type="checkbox" id="fl"${F.loi ? ' checked' : ''}> chỉ lỗi/cảnh báo</label>
      <button class="btn" id="fcp">Sao chép danh sách lỗi</button><div class="m" id="hd_cnt"></div></div>
      <div id="hd_gr" style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0;max-height:300px;overflow:auto"></div><div id="hd_ct"></div>`;
    const bind = (i, f) => document.getElementById(i).onchange = e => { f(e.target); luoi(); };
    bind('fv', e => F.vk = e.value); bind('fg', e => F.gioi = e.value); bind('ft', e => F.tt = e.value); bind('fl', e => F.loi = e.checked);
    document.getElementById('fcp').onclick = () => { const o = LS.get(), t = Object.keys(o).filter(k => o[k].on).map(k => { const a = HD.ids.find(x => x.id === k); return `${k}\t${o[k].note || ''}\t${a ? a.lenh : ''}`; }).join('\n') || '(chưa đánh dấu)'; try { navigator.clipboard.writeText(t); } catch (e) { } alert(t); };
    luoi(); chiTiet();
  };
})();
