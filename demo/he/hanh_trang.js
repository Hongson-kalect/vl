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

  HTR.loai = ten => THU_T[ten] ? 'thu_cuoi' : NHAN_T[ten] ? 'nhan_tru_vat' : ((window.KTE && KTE.vat(ten)) || {}).loai || null;
  HTR.khongChong = ten => CF.khongChong.includes(HTR.loai(ten));
  const oCua = (ten, n) => n <= 0 ? 0 : HTR.khongChong(ten) ? n : Math.ceil(n / CF.chong);
  HTR.soO = () => { let o = 0; for (const k in S.tui) o += oCua(k, S.tui[k]); return o; };
  HTR.themO = () => { const n = tb().nhan && NHAN_T[tb().nhan]; return n ? n.so_o_them || 0 : 0; };
  HTR.sucChua = () => CF.goc + HTR.themO();
  // số đơn vị của `ten` còn nhét vừa túi
  HTR.cho = ten => {
    const trong = Math.max(0, HTR.sucChua() - HTR.soO());
    if (HTR.khongChong(ten)) return trong;
    const co = S.tui[ten] || 0, du = co % CF.chong;
    return (co > 0 && du > 0 ? CF.chong - du : 0) + trong * CF.chong;
  };
  HTR.toc = () => { const t = tb().thu_cuoi && THU_T[tb().thu_cuoi]; return t ? t.he_so_toc_do || 1 : 1; };

  // ---- giới hạn túi: mọi vật vào túi đều qua themVat ----
  const goc = window.themVat;
  window.themVat = function (ten, n) {
    n = n == null ? 1 : n;
    if (n > 0) {
      const m = Math.min(n, HTR.cho(ten));
      if (m < n && !(window.TG && TG.ngam)) { log(`Túi đầy (${HTR.soO()}/${HTR.sucChua()} ô): bỏ lại ${ten} x${n - m}.`, 'b'); }
      if (m <= 0) return 0; goc(ten, m); return m;
    }
    goc(ten, n); return n;
  };
  const dayRoi = ten => { if (HTR.cho(ten) > 0) return false; log(`Túi đầy (${HTR.soO()}/${HTR.sucChua()} ô): không còn chỗ cho ${ten}.`, 'b'); return true; };
  HTR.dayRoi = dayRoi;
  // mua khi túi đầy thì không trả tiền
  if (window.SH && SH.mua) { const cu = SH.mua; SH.mua = function (nhom, sl) { const o = SH.chao(nhom); if (dayRoi(o.ten)) return 0; return cu.call(this, nhom, Math.min(sl || 1, HTR.cho(o.ten))); }; }
  if (window.DP && DP.mua) { const cu = DP.mua; DP.mua = function (id) { const it = (DP.hangThuoc() || []).find(x => x.id === id); if (it && dayRoi(it.ten)) return false; return cu.apply(this, arguments); }; }
  if (typeof DD_ACT !== 'undefined') { const a = DD_ACT.find(x => x.k === 'mua'); if (a) { const cu = a.run; a.run = function () { if (dayRoi('Thuốc cầm máu')) return; return cu.apply(this, arguments); }; } }

  // ---- ô trang bị: đeo nhẫn / cưỡi thú ----
  const oCuaVat = ten => THU_T[ten] ? 'thu_cuoi' : NHAN_T[ten] ? 'nhan' : null;
  const nacCan = ten => THU_T[ten] ? THU_T[ten].nac_toi_thieu_nguoi_cuoi || 1 : NHAN_T[ten] ? NHAN_T[ten].nac_toi_thieu || 1 : 1;
  HTR.nacCan = nacCan;
  HTR.deo = ten => {
    const o = oCuaVat(ten); if (!o || !(S.tui[ten] > 0)) return false;
    if (S.nac < nacCan(ten)) { log(`Cần ${window.CG ? CG.nhan(nacCan(ten)) : 'nấc ' + nacCan(ten)} trở lên mới ${o === 'nhan' ? 'đeo' : 'cưỡi'} được ${ten}.`, 'b'); return false; }
    const cu = tb()[o];
    if (cu && o === 'nhan') {   // đổi nhẫn: túi sau khi đổi phải vừa
      const sau = HTR.soO() - 1 + 1, cho = CF.goc + (NHAN_T[ten].so_o_them || 0);
      if (sau > cho) { log(`Đổi nhẫn thì túi quá đầy (${sau}/${cho} ô).`, 'b'); return false; }
    }
    goc(ten, -1); tb()[o] = ten; if (cu) goc(cu, 1);
    log(o === 'nhan' ? `Đeo ${ten}: túi ${HTR.sucChua()} ô.` : `Cưỡi ${ten}: đi đường nhanh ×${String(HTR.toc()).replace('.', ',')}.`, 'g'); return true;
  };
  HTR.thao = o => {
    const cu = tb()[o]; if (!cu) return false;
    const sau = HTR.soO() + 1, cho = o === 'nhan' ? CF.goc : HTR.sucChua();
    if (sau > cho) { log(`Tháo ${cu} thì túi quá đầy (${sau}/${cho} ô): bỏ bớt đồ trước.`, 'b'); return false; }
    tb()[o] = null; goc(cu, 1); log(`Tháo ${cu} cất vào túi.`, 'm'); return true;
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
    goc(ten, 1); log(`Mua ${ten} ở Trân Bảo Các (${window.KTE ? KTE.nhanGia(x.gia) : x.gia + ' bạc'}).`, 'g');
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
    const t = tb(), dong = (o, nhan) => `<div class="qty"><span>${nhan}: <b>${t[o] ? esc(t[o]) : '—'}</b>${t[o] ? ` <span class="m">${o === 'nhan' ? '+' + HTR.themO() + ' ô' : 'tốc ×' + so(HTR.toc())}</span>` : ''}</span>${t[o] ? `<button class="u-btn" data-htr-thao="${o}">Tháo</button>` : '<span class="m">trống</span>'}</div>`;
    return `<div class="qty"><span>◇ Túi</span><b>${HTR.soO()}/${HTR.sucChua()} ô</b></div>` + dong('thu_cuoi', 'Thú cưỡi') + dong('nhan', 'Nhẫn trữ vật');
  };
  HTR.nutVat = ten => oCuaVat(ten) ? `<button class="u-btn" data-htr-deo="${esc(ten)}">${oCuaVat(ten) === 'nhan' ? 'Đeo' : 'Cưỡi'}${S.nac < nacCan(ten) ? ` (cần ${esc(tenNac(nacCan(ten)))})` : ''}</button>` : '';
  HTR.gan = nt => {
    nt.querySelectorAll('[data-htr-deo]').forEach(b => b.onclick = () => { HTR.deo(b.dataset.htrDeo); render(); UI.ngan.ve(); });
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
