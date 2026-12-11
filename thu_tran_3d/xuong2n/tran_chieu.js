// Chế độ ?tuyet của tran_vo_hiep.html: hai người đấu bằng công pháp (cp_*) và tuyệt chiêu vũ khí (tc_*).
// ?tuyet&a=kiem&b=dao&ha=loi:cp_chi&hb=hoa:cp_an  (a, b: vũ khí; ha, hb: hệ:dạng công pháp)
// Hiệu ứng dùng chung với hai trang thử: he_chieu.js (công pháp), tuyet.js (tuyệt chiêu). Không khựng khi chạm.
async function tranChieu(D) {
  const q = new URLSearchParams(location.search), SI = .29, F = S_ / SI;       // F: 1 đơn vị khung hiệu ứng = F px sân
  const gM_ = document.getElementById('may').getContext('2d');
  const nguon = await Promise.all(['xuong2n/he_chieu.js', 'xuong2n/tuyet.js'].map(u => fetch(u, { cache: 'reload' }).then(r => r.text())));
  const kep = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  // khung hiệu ứng riêng: mặt đất ở 502, vẽ thẳng lên canvas máy quay
  const X = new Function('g', 'SAN', 'kep', nguon.join('\n') + '\nreturn { HE, TEN_CP, DANG_TD, anPhap, CHIEU, TEN_NUT, RIENG, dungTuyet };')(gM_, 502, kep);
  const vk = [q.get('a') || 'kiem', q.get('b') || 'dao'].map(k => X.CHIEU[k] ? k : 'kiem');
  const phap = [q.get('ha') || 'loi:cp_chi', q.get('hb') || 'hoa:cp_an'].map(s => { const [he, dang] = s.split(':'); return { he: X.HE[he] ? he : 'hoa', dang: DONG[dang] ? dang : 'cp_an' }; });
  for (const k of new Set(vk)) { X.dungTuyet(k, X.CHIEU[k], DONG, ghepCombo, tai); MAU_CHIEU['tc_' + k] = X.CHIEU[k].mau; BUI['tc_' + k] = DONG['tc_' + k].cham.map(c => [c, p => p.xx, .9]); }

  D.forEach((d, i) => { d.thu = vk[i] === 'kiem' ? null : 'thu_' + vk[i]; d.vk = vk[i] === 'kiem' || vk[i] === 'quyen' ? undefined : DONG['thu_' + vk[i]].vk; });
  // đổi động tác chung (dựng cho kiếm) sang vũ khí người đó cầm
  const doi = (d, ten) => {
    if (!d.thu || !DONG[ten] || /^(tc_|cp_|thu_)/.test(ten)) return ten;
    if (ten === 'thu') return d.thu;
    return DONG[ten].vk ? ten : doiTay(ten, d.thu);
  };
  const anVK = (d, i) => !!(DONG[d.ten] || {}).tay_khong && !(d.ten === 'cp_chuong_mot' && i === 0);

  // ---------- kịch bản
  const EV = [], dai_ = id => DONG[id].k[DONG[id].k.length - 1][0];
  KICH.length = 0; CHAM.length = 0;
  let t = .6;
  const congPhap = (ai) => {
    const { he, dang } = phap[ai], H = X.HE[he], cham = DONG[dang].cham[0], trung = cham + H.bayLau;
    lenh(t, ai, dang); lenh(t + trung - TRUOC.trung, 1 - ai, 'trung');
    EV.push({ kieu: 'cp', t0: t, ai, he, dang, cham, trung, het: trung + 1.4 });
    t += Math.max(dai_(dang), trung + .9) + .35;
  };
  const tuyet = (ai, ket) => {
    const k = vk[ai], C = X.CHIEU[k], id = 'tc_' + k, M = DONG[id], n = M.cham.length;
    if (!C.xa) { nhay(t, ai, 'du_than_tien', { cho: id }); t += .9; }
    const dap = M.cham.map((c, j) => j === n - 1 ? ket : j % 2 ? 'trung' : 'do_');
    const truoc = CHAM.length;
    danh(t, ai, id, dap);
    if (C.xa) for (const c of CHAM.slice(truoc)) c[5] = true;           // đánh xa: không kéo người bắn vào sát
    EV.push({ kieu: 'tc', t0: t, ai, k, het: M.cham[n - 1] + 1.3 });
    t += dai_(id) + .45;
  };
  congPhap(0); congPhap(1);
  tuyet(1, 'trung'); nhay(t, 0, 'bat_lui'); nhay(t + .1, 1, 'bat_lui'); t += 1.5;
  tuyet(0, 'bay'); lenh(t + .5, 1, 'day_ngua');
  KICH.sort((a, b) => a[0] - b[0]); CHAM.sort((a, b) => a[0] - b[0]);
  HET = t + 2.2;

  // ---------- hiệu ứng
  let T = { s: 1, ox: 0, oy: 0 };
  const ve_ = (h, ta) => gM_.setTransform(h * F * T.s, 0, 0, F * T.s, T.ox + (h > 0 ? 0 : 2 * ta * F * T.s), T.oy + (SAN - 502 * F) * T.s);
  const nhin = (e) => {                                                 // toạ độ khung hiệu ứng, đã lật để chiêu luôn hướng sang phải
    const a = D[e.ai], b = D[1 - e.ai], h = a.huong, ta = hipX(a) / F, lat = x => h > 0 ? x : 2 * ta - x;
    const R = a.nv.tinh(a.cuoi, 0), diem = p => { const m = man(a, p); return [lat(m[0] / F), 502 + (m[1] - SAN) / F]; };
    return { a, b, h, ta, lat, R, diem, ex: lat(hipX(b) / F) };
  };
  const dangDien = () => EV.filter(e => gio >= e.t0 && gio < e.t0 + e.het && D[e.ai].cuoi);

  function nhip(dt) {
    for (const e of EV) if (e.kieu === 'cp') {
      const luc = e.t0 + e.trung;
      if (dt && luc <= gio && luc > gio - dt) { const b = D[1 - e.ai]; if (!X.HE[e.he].dong) b.day = 110; rung = 2.4; bui.push({ x: hipX(b), co: 1.8, tuoi: 0 }); }
    }
  }
  // lớp SAU người: tối trời, quầng khí lúc gồng
  function sau(T_) {
    T = T_;
    const g = gM_;
    for (const e of dangDien()) {
      const t = gio - e.t0, V = nhin(e);
      let toi, mauToi, quang, a, gongDen, muc;
      if (e.kieu === 'tc') {
        const C = X.CHIEU[e.k], M = DONG['tc_' + e.k], s_ = t - M.cham[M.cham.length - 1];
        muc = C.toiMuc || .55; mauToi = C.toi; quang = C.mau; gongDen = C.gongDen;
        toi = t < gongDen ? kep(t / gongDen * 1.6) * muc : s_ < .35 ? muc : kep(1 - (s_ - .35) / .45) * muc;
        a = t < gongDen + .12 ? kep((t - .08) / (gongDen - .25)) * (t < gongDen ? 1 : 1 - (t - gongDen) / .12) : 0;
      } else {
        const H = X.HE[e.he]; muc = H.nenToi || .5; mauToi = H.toi; quang = H.quang;
        toi = t < e.cham ? kep(t / e.cham * 1.5) * muc : kep(1 - (t - e.trung - .15) / .5) * muc;
        a = t < e.cham + .15 ? kep(t / e.cham * 1.3) * (t < e.cham ? 1 : 1 - (t - e.cham) / .15) : 0;
      }
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(${mauToi},${toi})`; g.fillRect(0, 0, 800, 640);
      if (a > 0) {
        ve_(V.h, V.ta); g.save(); g.translate(V.ta, 502); g.scale(1, .16);
        const m = g.createRadialGradient(0, 0, 0, 0, 0, 90 + 90 * a); m.addColorStop(0, `rgba(${quang},${.85 * a})`); m.addColorStop(1, `rgba(${quang},0)`);
        g.fillStyle = m; g.beginPath(); g.arc(0, 0, 90 + 90 * a, 0, 7); g.fill(); g.restore();
        if (e.kieu === 'tc') { const C = X.CHIEU[e.k]; g.save(); X.RIENG[C.ket].gong(a, V.ta, V.ta, gio, C, V.diem(V.R.mui)); g.restore(); }
      }
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
  }
  // lớp TRƯỚC người: tụ khí ở tay, đạn, nổ, hiệu ứng kết, tên chiêu
  function truoc(T_) {
    T = T_;
    const g = gM_;
    for (const e of dangDien()) {
      const t = gio - e.t0, V = nhin(e); let ten, mau;
      if (e.kieu === 'tc') {
        const C = X.CHIEU[e.k], M = DONG['tc_' + e.k], s_ = t - M.cham[M.cham.length - 1];
        ten = C.ten; mau = `rgb(${C.mau})`;
        if (s_ >= -.02) {
          if (e.ex === undefined) e.ex = hipX(V.b) / F;
          ve_(V.h, V.ta); g.save(); X.RIENG[C.ket].ket(Math.max(0, s_), V.lat(e.ex), V.ta, gio, C, V.ex); g.restore();
          if (s_ < .09 && s_ >= 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(255,255,255,${.7 * (1 - s_ / .09)})`; g.fillRect(0, 0, 800, 640); }
        }
      } else {
        const H = X.HE[e.he], D_ = DONG[e.dang], phong = t - e.cham, s_ = t - e.trung;
        ten = X.TEN_CP[e.he][X.DANG_TD[e.dang]] || `${H.ten} ${X.DANG_TD[e.dang]}`; mau = H.mau;
        const gan = V.diem(ap(V.R.G, ap(V.R.B.gan3, KHOP.gan.cam))), xa = V.diem(ap(V.R.G, ap(V.R.B.xa3, KHOP.xa.nam)));
        const tay = D_.tayChieu === 'gan' ? gan : D_.tayChieu === 'xa' ? xa : [(gan[0] + xa[0]) / 2, (gan[1] + xa[1]) / 2];
        if (phong <= 0 || !e.A) e.A = [V.h > 0 ? tay[0] : 2 * V.ta - tay[0], tay[1]];         // chỗ phóng: giữ lại theo sân
        const A = [V.lat(e.A[0]), e.A[1]], B = [V.ex - 28, 502 - 195];
        ve_(V.h, V.ta);
        if (e.dang === 'cp_an' && t > .3 && t < e.cham + .3) { const u = kep(phong / .3); X.anPhap(A[0] + 34 + 150 * u, A[1] - 6, (34 + 62 * kep((t - .3) / .8)) * (1 + .7 * u), kep((t - .3) / .5) * (1 - u), gio, H); }
        if (t > .12 && t < e.cham) {
          g.save(); if (e.dang === 'cp_chi') { g.translate(tay[0], tay[1]); g.scale(.55, .55); g.translate(-tay[0], -tay[1]); }
          H.tu(kep((t - .12) / (e.cham - .2)), tay[0], tay[1], gio); g.restore();
        }
        if (phong >= 0 && phong < .22) { const u = phong / .22; g.strokeStyle = `rgba(${H.quang},${1 - u})`; g.lineWidth = 9 * (1 - u) + 1; g.beginPath(); g.ellipse(A[0], A[1], 14 + 40 * u, 26 + 90 * u, 0, 0, 7); g.stroke(); }
        if (phong >= 0 && t < e.trung) { g.save(); H.bay(phong / H.bayLau, A, B, gio); g.restore(); }
        if (s_ >= 0 && s_ < .55) { const u = s_ / .55; g.save(); H.no(u, 1 - Math.pow(1 - u, 3), B, gio); g.restore(); }
        if (s_ >= 0) { g.save(); H.dau(s_, V.ex, gio); g.restore(); }
        if (s_ >= 0 && s_ < .07) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .6 * (1 - s_ / .07); g.fillStyle = H.mau; g.fillRect(0, 0, 800, 640); g.globalAlpha = 1; }
      }
      const hien = Math.min(1, t / .18, (e.kieu === 'tc' ? X.CHIEU[e.k].gongDen + .6 - t : e.trung + .5 - t) / .3);
      if (hien > 0) {
        g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalAlpha = hien; g.font = 'bold 38px serif'; g.textAlign = 'center'; g.lineWidth = 7; g.lineJoin = 'round';
        g.strokeStyle = '#120a04'; g.fillStyle = mau; g.strokeText(ten, 400, 96); g.fillText(ten, 400, 96); g.restore();
      }
    }
    // cung: dây và mũi tên; chiêu nện: vết nứt đất
    D.forEach(a => {
      if (!a.cuoi || !DONG[a.ten]) return;
      const v = xem(a), h = a.huong, ta = hipX(a) / F, ox = h > 0 ? v.ox / F : 2 * ta - v.ox / F, M = DONG[a.ten];
      a.nv.vuKhi = M.vk || a.vk;
      const NVcu = window.NV; window.NV = a.nv;
      ve_(h, ta); g.save();
      if (a.nv.vuKhi === 'cung') veCung(g, window, a.ten, M, Math.min(a.t, dai_(a.ten)), ox, 502 + (v.oy - SAN) / F, SI);
      veNenDat(g, window, a.ten, M, Math.min(a.t, dai_(a.ten)), ox, SI, 502);
      g.restore(); window.NV = NVcu;
    });
    g.setTransform(1, 0, 0, 1, 0, 0);
  }
  // thanh chọn
  const bar = document.createElement('div'); bar.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:5;display:flex;gap:8px;flex-wrap:wrap;font:14px sans-serif;background:#e9e2d1;padding:6px;border:1px solid #8d7d60';
  const chon = (nhan, khoa_, ds, nay) => {
    const l = document.createElement('label'); l.textContent = nhan + ' ';
    const s = document.createElement('select'); for (const [v, chu] of ds) s.add(new Option(chu, v, false, v === nay));
    s.onchange = () => { const p = new URLSearchParams(location.search); p.set(khoa_, s.value); location.search = p.toString(); };
    l.append(s); bar.append(l);
  };
  const dsVK = Object.entries(X.TEN_NUT), dsCP = [];
  for (const [he, H] of Object.entries(X.HE)) for (const [dang, d] of Object.entries(X.DANG_TD)) if (X.TEN_CP[he][d] && dang !== 'cp_chuong_mot') dsCP.push([he + ':' + dang, `${X.TEN_CP[he][d]} (${H.ten})`]);
  chon('Trái cầm', 'a', dsVK, vk[0]); chon('pháp', 'ha', dsCP, phap[0].he + ':' + phap[0].dang);
  chon('Phải cầm', 'b', dsVK, vk[1]); chon('pháp', 'hb', dsCP, phap[1].he + ':' + phap[1].dang);
  document.body.append(bar);

  return { doi, anVK, nhip, sau, truoc, EV };
}
