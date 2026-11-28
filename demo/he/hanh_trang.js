/* G10.2 (P6) Hành trang: túi 10 ô, nhẫn trữ vật, thú cưỡi, Trân Bảo Các bán (the_gioi/39 §2–4, B§7). Chốt người dùng 2026-11-28:
   - Túi gốc 10 ô (DATA_HE.nhan_tru_vat.tui_goc_o); bạc không chiếm ô. Một LOẠI vật = 1 ô, chồng tối đa 9999 (quá 9999 sang ô mới);
     riêng công pháp, vũ khí, pháp bảo, thú cưỡi, nhẫn, trang phục KHÔNG chồng: mỗi món 1 ô. Đồ đang đeo / cưỡi nằm ở ô trang bị, không tính vào túi.
   - Hai ô trang bị ngoài trận (39 §4): ô thú cưỡi, ô nhẫn trữ vật; mỗi ô 1 món; không dùng chung 4 ô ngoại vật.
   - Nhẫn: mọi dải +30 ô (so_o_them, để test); cần nấc ≥ nac_toi_thieu để đeo (39 §3 ĐX). Tháo nhẫn khi túi còn > 10 ô thì không cho.
   - Thú cưỡi: chỉ để đi đường; cần nấc ≥ 1/5/8/12/16, nhân tốc 1,5/2/2,5/3/4 (39 §2 ĐX, thu_cuoi.json). Đi đường tính theo GIỜ
     (km / 80 × 24 ÷ hệ số tốc độ, demo.js gioDi) — chốt người dùng 2026-11-28.
   - Trân Bảo Các (địa điểm tran_bao_cac): bán thú cưỡi + nhẫn có dải ≤ dải tối đa hàng của khu (KTE tranNac), dải 5 thú cưỡi chỉ qua sự kiện;
     giá KTE.gia('thu_cuoi' | 'nhan_tru_vat', dải). Điều kiện mua + tiền theo bên như G10.1 (KTE.tra).
   - Túi đầy: vật nhận thêm bị bỏ lại (ghi nhật ký); mua khi túi đầy thì không trả tiền.
   Số tạm ở HTR.CF. */
(function () {
  if (typeof S === 'undefined' || typeof themVat !== 'function') return;
  const H = window.DATA_HE || {}, NH = H.nhan_tru_vat || [], NHAN = Array.isArray(NH) ? NH : (NH.nhan_tru_vat || []), THU = H.thu_cuoi || [];
  const CF = {
    goc: H.tui_goc_o || NH.tui_goc_o || 10,   // nhan_tru_vat.json tui_goc_o (x01 xuất)
    chong: 9999,
    khongChong: ['thu_cuoi', 'nhan_tru_vat', 'vu_khi', 'phap_bao', 'phap_bao_ho_than', 'cong_phap', 'trang_phuc_an_than', 'trang_phuc'],
    dai5SuKien: true   // thú cưỡi dải 5 chỉ qua sự kiện (39 §2)
  };
  const THU_T = {}, NHAN_T = {}; THU.forEach(x => THU_T[x.ten] = x); NHAN.forEach(x => NHAN_T[x.ten] = x);
  const HTR = window.HTR = { CF, THU, NHAN };
  const tb = HTR.tb = () => (S.tb = S.tb || { thu_cuoi: null, nhan: null });

  // ---- màu vật (G10.3, the_gioi/81 §1): S.tui[ten] = tổng mọi màu; S.tuiMau[ten] = { mau: số } — khác màu = loại riêng, ô riêng ----
  const MAUS = HTR.MAUS = ['trang', 'xanh', 'tim', 'vang', 'do'];
  HTR.TEN_MAU = { trang: 'Trắng', xanh: 'Xanh', tim: 'Tím', vang: 'Vàng', do: 'Đỏ' };
  HTR.TEN_GIAI = { trang: 'Nhất giai', xanh: 'Nhị giai', tim: 'Tam giai', vang: 'Tứ giai', do: 'Ngũ giai' };
  HTR.NEN = { trang: '#ece6d8', xanh: '#cfe3c6', tim: '#ddd0ec', vang: '#f3e2a6', do: '#f1c4bc' };
  HTR.PH = { trang: 0.6, xanh: 0.7, tim: 0.8, vang: 0.9, do: 1 };
  const NLT = {}; (H.nguyen_lieu || []).forEach(n => NLT[n.ten] = n);
  HTR.laNL = ten => !!NLT[ten];
  HTR.mauGoc = ten => (NLT[ten] && (NLT[ten].mau_co_the_co || [])[0]) || 'trang';
  HTR.tenMau = (ten, m) => HTR.laNL(ten) ? HTR.TEN_GIAI[m] : HTR.TEN_MAU[m];
  const mm = () => (S.tuiMau = S.tuiMau || {});
  // hoà khớp với S.tui (code cũ sửa thẳng S.tui): thiếu thì bù màu gốc, thừa thì bớt từ màu thấp
  HTR.bk = ten => {
    const T = mm(), tong = S.tui[ten] || 0; if (tong <= 0) { delete T[ten]; return {}; }
    const b = T[ten] || (T[ten] = {}); let s = 0; for (const m in b) s += b[m];
    if (s < tong) { const g = HTR.mauGoc(ten); b[g] = (b[g] || 0) + tong - s; }
    else if (s > tong) { let du = s - tong; for (const m of MAUS) { if (!du) break; const k = Math.min(du, b[m] || 0); b[m] -= k; du -= k; if (b[m] <= 0) delete b[m]; } }
    return b;
  };
  HTR.mauTot = ten => { const b = HTR.bk(ten); for (let i = MAUS.length - 1; i >= 0; i--) if (b[MAUS[i]] > 0) return MAUS[i]; return null; };
  HTR.tungMau = ten => { const L = (NLT[ten] || {}).mau_co_the_co || ['trang'], r = typeof rnd === 'function' ? rnd() : Math.random(); return L[r < 0.7 ? 0 : r < 0.95 ? Math.min(1, L.length - 1) : L.length - 1]; };

  HTR.loai = ten => THU_T[ten] ? 'thu_cuoi' : NHAN_T[ten] ? 'nhan_tru_vat' : ((window.CTC && CTC.loai(ten)) || ((window.KTE && KTE.vat(ten)) || {}).loai || null);
  HTR.khongChong = ten => CF.khongChong.includes(HTR.loai(ten));
  const oCua = (ten, n) => n <= 0 ? 0 : HTR.khongChong(ten) ? n : Math.ceil(n / CF.chong);
  HTR.soO = () => { let o = 0; for (const k in S.tui) { const b = HTR.bk(k); for (const m in b) o += oCua(k, b[m]); } return o; };
  HTR.themO = () => { const n = tb().nhan && NHAN_T[tb().nhan]; return n ? n.so_o_them || 0 : 0; };
  HTR.sucChua = () => CF.goc + HTR.themO();
  // số đơn vị của `ten` (màu `mau`) còn nhét vừa túi
  HTR.cho = (ten, mau) => {
    const trong = Math.max(0, HTR.sucChua() - HTR.soO());
    if (HTR.khongChong(ten)) return trong;
    const co = HTR.bk(ten)[mau || HTR.mauGoc(ten)] || 0, du = co % CF.chong;
    return (co > 0 && du > 0 ? CF.chong - du : 0) + trong * CF.chong;
  };
  HTR.toc = () => { const t = tb().thu_cuoi && THU_T[tb().thu_cuoi]; return t ? t.he_so_toc_do || 1 : 1; };

  // ---- giới hạn túi: mọi vật vào túi đều qua themVat(ten, n, mau) ----
  const goc = window.themVat;
  const dat = HTR.dat = (ten, n, mau) => {   // không xét sức chứa
    HTR.bk(ten);
    if (n > 0) { goc(ten, n); const T = mm(), b = T[ten] || (T[ten] = {}); b[mau] = (b[mau] || 0) + n; return n; }
    let can = -n; const b = mm()[ten] || {};
    const thu = m => { const k = Math.min(can, b[m] || 0); b[m] = (b[m] || 0) - k; can -= k; if (b[m] <= 0) delete b[m]; };
    if (mau) thu(mau); for (const m of MAUS) if (can > 0) thu(m);
    goc(ten, n); HTR.bk(ten); return n;
  };
  window.themVat = function (ten, n, mau) {
    n = n == null ? 1 : n;
    if (n > 0) {
      mau = mau || (HTR.tung && HTR.laNL(ten) ? HTR.tungMau(ten) : HTR.mauGoc(ten));
      const m = Math.min(n, HTR.cho(ten, mau));
      if (m < n && !(window.TG && TG.ngam)) { log(`Túi đầy (${HTR.soO()}/${HTR.sucChua()} ô): bỏ lại ${ten} x${n - m}.`, 'b'); }
      if (m <= 0) return 0; return dat(ten, m, mau);
    }
    return dat(ten, n, mau);
  };
  // nhặt / săn / thu hái: tung giai nguyên liệu (81 §1)
  if (typeof ddLoot === 'function') { const cu = window.ddLoot; window.ddLoot = function () { HTR.tung = true; try { return cu.apply(this, arguments); } finally { HTR.tung = false; } }; }
  const dayRoi = (ten, mau) => { if (HTR.cho(ten, mau) > 0) return false; log(`Túi đầy (${HTR.soO()}/${HTR.sucChua()} ô): không còn chỗ cho ${ten}.`, 'b'); return true; };
  HTR.dayRoi = dayRoi;
  // mua khi túi đầy thì không trả tiền
  if (window.SH && SH.mua) { const cu = SH.mua; SH.mua = function (nhom, sl) { const o = SH.chao(nhom); if (dayRoi(o.ten)) return 0; return cu.call(this, nhom, Math.min(sl || 1, HTR.cho(o.ten))); }; }
  if (window.DP && DP.mua) { const cu = DP.mua; DP.mua = function (id) { const it = (DP.hangThuoc() || []).find(x => x.id === id); if (it && dayRoi(it.ten)) return false; return cu.apply(this, arguments); }; }
  if (typeof DD_ACT !== 'undefined') { const a = DD_ACT.find(x => x.k === 'mua'); if (a) { const cu = a.run; a.run = function () { if (dayRoi('Thuốc cầm máu')) return; return cu.apply(this, arguments); }; } }

  // bán nguyên liệu: giá theo giai (so với giai thấp nhất của loại)
  if (window.SH && SH.ban && window.KTE) {
    const cu = SH.ban, MAU = ((H.gia || {}).MAU) || {};
    SH.ban = function () {
      let them = 0; Object.keys(S.tui).forEach(k => { const v = KTE.thuMua(k); if (!(v > 0)) return; const b = HTR.bk(k), g = MAU[HTR.mauGoc(k)] || 1; for (const m in b) them += v * b[m] * ((MAU[m] || 1) / g - 1); });
      const t = cu.apply(this, arguments); them = Math.round(them);
      if (t > 0 && them > 0) { S.bac += them; if (SH.themLai) SH.themLai(them); log(`Nguyên liệu giai cao: +${them} bạc.`, 'g'); }
      Object.keys(mm()).forEach(k => HTR.bk(k)); return t + (t > 0 ? them : 0);
    };
  }

  // ---- ô trang bị: đeo nhẫn / cưỡi thú / cầm vũ khí ----
  const oCuaVat = ten => THU_T[ten] ? 'thu_cuoi' : NHAN_T[ten] ? 'nhan' : HTR.loai(ten) === 'vu_khi' ? 'vu_khi' : null;
  const nacCan = ten => THU_T[ten] ? THU_T[ten].nac_toi_thieu_nguoi_cuoi || 1 : NHAN_T[ten] ? NHAN_T[ten].nac_toi_thieu || 1 : (window.CTC && CTC.nacDung(ten)) || 1;
  HTR.nacCan = nacCan; HTR.oCuaVat = oCuaVat;
  const DONG = { nhan: 'đeo', thu_cuoi: 'cưỡi', vu_khi: 'cầm' };
  HTR.deo = (ten, mau) => {
    const o = oCuaVat(ten); if (!o || !(S.tui[ten] > 0)) return false;
    mau = mau && HTR.bk(ten)[mau] > 0 ? mau : HTR.mauTot(ten);
    if (S.nac < nacCan(ten)) { log(`Cần ${window.CG ? CG.nhan(nacCan(ten)) : 'nấc ' + nacCan(ten)} trở lên mới ${DONG[o]} được ${ten}.`, 'b'); return false; }
    const cu = tb()[o], cuMau = tb()[o + '_mau'] || 'trang';
    if (cu && o === 'nhan') {   // đổi nhẫn: túi sau khi đổi phải vừa
      const sau = HTR.soO(), cho = CF.goc + (NHAN_T[ten].so_o_them || 0);
      if (sau > cho) { log(`Đổi nhẫn thì túi quá đầy (${sau}/${cho} ô).`, 'b'); return false; }
    }
    dat(ten, -1, mau); tb()[o] = ten; tb()[o + '_mau'] = mau; if (cu) dat(cu, 1, cuMau);
    log(o === 'nhan' ? `Đeo ${ten}: túi ${HTR.sucChua()} ô.` : o === 'thu_cuoi' ? `Cưỡi ${ten}: đi đường nhanh ×${String(HTR.toc()).replace('.', ',')}.` : `Cầm ${ten} (${HTR.TEN_MAU[mau]}).`, 'g'); return true;
  };
  HTR.thao = o => {
    const cu = tb()[o]; if (!cu) return false;
    const sau = HTR.soO() + 1, cho = o === 'nhan' ? CF.goc : HTR.sucChua();
    if (sau > cho) { log(`Tháo ${cu} thì túi quá đầy (${sau}/${cho} ô): bỏ bớt đồ trước.`, 'b'); return false; }
    tb()[o] = null; dat(cu, 1, tb()[o + '_mau'] || 'trang'); delete tb()[o + '_mau']; log(`Tháo ${cu} cất vào túi.`, 'm'); return true;
  };

  // ---- Trân Bảo Các: bán thú cưỡi + nhẫn ----
  const daiKhu = () => { const t = (NODE[S.node] || {}).tier || 'T4', tn = window.KTE ? KTE.CF.tranNac[t] || 5 : 5; return dai(tn); };
  HTR.gia = x => window.KTE ? KTE.gia(THU_T[x.ten] ? 'thu_cuoi' : 'nhan_tru_vat', x.dai, x.mau) : 0;
  HTR.hang = () => {
    const d = daiKhu();
    return THU.filter(x => x.dai <= d && !(CF.dai5SuKien && x.dai >= 5) && (x.nguon || []).includes('tran_bao_cac'))
      .concat(NHAN.filter(x => x.dai <= d && (x.nguon || []).includes('tran_bao_cac')))
      .map(x => Object.assign({ gia: HTR.gia(x), nac: nacCan(x.ten) }, x));
  };
  HTR.mua = ten => {
    const x = HTR.hang().find(y => y.ten === ten); if (!x) return false;
    if (dayRoi(ten)) return false;
    const ly = window.KTE ? KTE.tra(x.gia) : (S.bac < x.gia ? `giá ${x.gia} bạc, bạn có ${S.bac}` : (S.bac -= x.gia, ''));
    if (ly) { log(`Không mua được ${ten}: ${ly}.`, 'b'); return false; }
    dat(ten, 1, 'trang'); log(`Mua ${ten} ở Trân Bảo Các (${window.KTE ? KTE.nhanGia(x.gia) : x.gia + ' bạc'}).`, 'g');
    const o = oCuaVat(ten); if (!tb()[o] && S.nac >= nacCan(ten)) HTR.deo(ten);
    if (typeof ddTroiGio === 'function') ddTroiGio(0.5); return true;
  };
  if (typeof DD_ACT !== 'undefined') DD_ACT.push({ k: 'tbc', ok: d => ddRe(d, /tran_bao/), label: 'Xem thú cưỡi, nhẫn trữ vật', tip: 'Trân Bảo Các: thú cưỡi (đi đường nhanh) và nhẫn trữ vật (+30 ô túi)', gio: 0,
    run: d => { if (window.UI && UI.st) { UI.st.tbc = { dd: d && d.id }; UI.mo ? UI.mo('tbc') : (UI.ngan && UI.ngan.mo('tbc')); } } });

  // ---- giao diện ----
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const so = x => String(x).replace('.', ',');
  const tenNac = n => window.CG ? CG.nhan(n) : 'nấc ' + n;
  HTR.htmlTb = () => {
    const t = tb(), phu = o => o === 'nhan' ? '+' + HTR.themO() + ' ô' : o === 'thu_cuoi' ? 'tốc ×' + so(HTR.toc()) : HTR.TEN_MAU[t.vu_khi_mau || 'trang'] + (window.CTC ? ' · ' + CTC.moTaVk() : '');
    const dong = (o, nhan) => `<div class="qty"${t[o] && o === 'vu_khi' ? ` style="background:${HTR.NEN[t.vu_khi_mau || 'trang']}"` : ''}><span>${nhan}: <b>${t[o] ? esc(t[o]) : '—'}</b>${t[o] ? ` <span class="m">${esc(phu(o))}</span>` : ''}</span>${t[o] ? `<button class="u-btn" data-htr-thao="${o}">Tháo</button>` : '<span class="m">trống</span>'}</div>`;
    return `<div class="qty"><span>◇ Túi</span><b>${HTR.soO()}/${HTR.sucChua()} ô</b></div>` + dong('vu_khi', 'Vũ khí') + dong('thu_cuoi', 'Thú cưỡi') + dong('nhan', 'Nhẫn trữ vật');
  };
  HTR.nutVat = (ten, mau) => { const o = oCuaVat(ten); return o ? `<button class="u-btn" data-htr-deo="${esc(ten)}" data-htr-mau="${mau || ''}">${{ nhan: 'Đeo', thu_cuoi: 'Cưỡi', vu_khi: 'Cầm' }[o]}${S.nac < nacCan(ten) ? ` (cần ${esc(tenNac(nacCan(ten)))})` : ''}</button>` : ''; };
  // danh sách túi: mỗi (vật, màu) một dòng, nền theo màu; nguyên liệu ghi giai
  HTR.htmlTui = (nutKhac) => {
    const rows = [];
    Object.keys(S.tui).forEach(k => { const b = HTR.bk(k), ms = HTR.MAUS.filter(m => b[m] > 0), coMau = HTR.laNL(k) || (window.CTC && CTC.laSp(k)) || ms.some(m => m !== 'trang');
      ms.forEach(m => rows.push(`<div class="qty" style="background:${coMau ? HTR.NEN[m] : 'transparent'};border-radius:5px;padding-left:4px"><span>${esc(k)}${coMau ? ` <span class="m">· ${esc(HTR.tenMau(k, m))}</span>` : ''} <b>x${b[m]}</b></span>${(nutKhac && nutKhac(k, m)) || HTR.nutVat(k, m) || '<span class="m">vật phẩm</span>'}</div>`)); });
    return rows.join('') || '<p class="m">Túi trống.</p>';
  };
  HTR.gan = nt => {
    nt.querySelectorAll('[data-htr-deo]').forEach(b => b.onclick = () => { HTR.deo(b.dataset.htrDeo, b.dataset.htrMau || null); render(); UI.ngan.ve(); });
    nt.querySelectorAll('[data-htr-thao]').forEach(b => b.onclick = () => { HTR.thao(b.dataset.htrThao); render(); UI.ngan.ve(); });
    nt.querySelectorAll('[data-htr-mua]').forEach(b => b.onclick = () => { HTR.mua(b.dataset.htrMua); render(); UI.ngan.ve(); });
  };
  HTR.dangKy = U => {
    const T = U.them = U.them || {};
    T.tbc = {
      tit: 'Trân Bảo Các',
      ve() {
        const ch = window.KTE ? KTE.chan() : '';
        let h = `<p class="m">Thú cưỡi chỉ để đi đường (không vào trận). Nhẫn trữ vật thêm ô túi. Bạc ${S.bac} · túi ${HTR.soO()}/${HTR.sucChua()} ô.${ch ? ' <b>Không bán: ' + esc(ch) + '.</b>' : ''}</p>`;
        const L = HTR.hang(); if (!L.length) return h + '<p class="m">Hôm nay không có hàng.</p>';
        L.forEach(x => {
          const thu = !!THU_T[x.ten], co = (S.tui[x.ten] || 0) + (tb()[thu ? 'thu_cuoi' : 'nhan'] === x.ten ? 1 : 0);
          h += `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)"><b>${esc(x.ten)}</b> <span class="m">${thu ? 'thú cưỡi · tốc ×' + so(x.he_so_toc_do) : 'nhẫn · +' + x.so_o_them + ' ô'} · dải ${x.dai} · cần ${esc(tenNac(x.nac))}${co ? ' · đang có ' + co : ''}</span>${x.mo_ta ? `<div class="m">${esc(x.mo_ta)}</div>` : ''}<div style="margin-top:4px"><button class="u-btn" data-htr-mua="${esc(x.ten)}">Mua · ${esc(window.KTE ? KTE.nhanGia(x.gia) : x.gia + ' bạc')}</button></div></div>`;
        });
        return h;
      },
      gan(nt) { HTR.gan(nt); }
    };
  };
})();
