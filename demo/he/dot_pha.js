/* P5 — Đột phá thật (đặc tả: demo/he/dot_pha_dac_ta.md; KE-HOACH-THEM-HE-THONG.md P5). MỌI SỐ LÀ TẠM, gom ở CF.
   - S.dp = { td (0–100), biet (mức hiểu 0–3), hv: {loại hành động: số lần}, npc: {id NPC đã hỏi} }; reset khi lên nấc (NV.dam tạo lúc đầu, start.js go() xoá).
   - Tiến độ td tăng nhờ tu luyện / luyện tập / nghe giảng / việc vặt / thắng trận (bọc DD_ACT và battle). Đủ 100 + qua cổng chặn thì thử: DP.thu(dan).
   - Mức hiểu biet quyết định Sổ thiên cơ (tab Đạo tu) nói rõ tới đâu (htmlDaoTu). Mua thuốc đột phá: ngăn 'dpm' mở từ hành động địa điểm 'dp_mua'. */
(function () {
  const H = window.DATA_HE || {}, DK = H.dieu_kien_dot_pha || [], VP = H.vat_pham_tien_trinh || [];
  const CF = {
    tdCan: 100, tdTu: 6, hsNoiChon: 1.5, tdTran: 4, tdThua: 1, tdViec: 4, tdSuKien: 3, chamNac: 0.15, gioThu: 4,
    nen: [[4, 0.75], [7, 0.55], [11, 0.4], [99, 0.3]], daiMoi: -0.1, dan: 0.15, danMax: 2, noi: 0.1, hieu: 0.04, tuChatGoc: 30, tuChatChia: 400, san: 0.05, tran: 0.95, tran8: 0.9,
    mat: [[4, 0.3, -1], [9, 0.5, 1], [99, 0.6, 1]],   // [nấc kế tối đa, phần tiến độ mất, mức thương tối thiểu (-1: bị thương)]
    giaHs: 0.04, giaHiem: { pho_thong: 1, it_gap: 2, hiem: 4, rat_hiem: 8 }, bietToiDa: 3, bietNpc: 2,
    ngoGoc: 50, ngoChia: 500, ngoMin: 0.5, ngoMax: 2   // G2.7a: ngộ tính 0–100 → hệ số tích luỹ ngo/ngoGoc (kẹp), tỉ lệ đột phá +(ngo − ngoGoc)/ngoChia
  };
  const LOAI = { thuoc_chua: 'thuốc chữa', dan_ren: 'thuốc ngâm', dan_dot_pha: 'đan đột phá', nguyen_lieu: 'nguyên liệu', cam_ngo: 'vật cảm ngộ', bi_kip: 'bí kíp', ky_tran: 'kì trân' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const vp = id => VP.find(x => x.id === id);
  const tenNac = n => window.CG ? CG.ten(n) : 'nấc ' + n;
  const curDd = () => { try { return ddKhu().dia_diem.find(x => x.id === S.dd) || null; } catch (e) { return null; } };
  const pct = x => Math.round(x * 100);

  const DP = window.DP = {
    CF,
    // G2.7a ngộ tính (người chơi S.ngo, NPC p.ngo) — cùng luật cho mọi người
    hsNgo: ngo => Math.max(CF.ngoMin, Math.min(CF.ngoMax, (ngo == null ? CF.ngoGoc : ngo) / CF.ngoGoc)),
    heSoChamNac: nac => 1 / (1 + CF.chamNac * (nac - 1)),
    // tỉ lệ đột phá dùng chung: n = nấc đích; o = { dan: số món, khop, biet, tcTB (tư chất TB 3 cao nhất, null = bỏ qua), ngo, tacNghen }
    tiLeChung(n, o) {
      let p = CF.nen.find(x => n <= x[0])[1];
      if (window.CG && CG.dai(n) !== CG.dai(n - 1)) p += CF.daiMoi;
      p += CF.dan * (o.dan || 0); if (o.khop) p += CF.noi; p += CF.hieu * (o.biet || 0);
      if (o.tcTB != null) p += (o.tcTB - CF.tuChatGoc) / CF.tuChatChia;
      if (o.ngo != null) p += (o.ngo - CF.ngoGoc) / CF.ngoChia;
      if (o.tacNghen && window.TM) p -= TM.CF.tiLe;
      return Math.max(CF.san, Math.min(n < 8 ? CF.tran : CF.tran8, p));
    },
    CF, ui: { mo: false, chon: [] },
    dam() { if (!S.dp) S.dp = { td: 0, biet: 0, hv: {} }; if (!S.dp.hv) S.dp.hv = {}; return S.dp; },
    dk() { return DK.find(d => d.nac === S.nac + 1) || null; },
    // mã nơi chọn (bỏ 'nhờ_cao_thu' và mã không phải địa điểm)
    noiChon() { const d = DP.dk(); return d ? (d.noi_chon || []).filter(c => /^[a-z0-9_]+$/.test(c)) : []; },
    khop(d) { d = d || curDd(); if (!d) return false; const k = ddK(d); return DP.noiChon().some(c => k.includes(c)); },
    heSoCham: () => 1 / (1 + CF.chamNac * (S.nac - 1)),
    // cộng tiến độ g (đã nhân hệ số chậm theo nấc)
    cong(g) {
      const o = DP.dam(); if (!DP.dk() || g <= 0) return 0; const t0 = o.td; o.td = Math.min(CF.tdCan, o.td + g * DP.heSoCham() * DP.hsNgo(S.ngo));
      if (t0 < CF.tdCan && o.td >= CF.tdCan) log(`Tích luỹ đã đủ: bạn có thể thử đột phá lên ${tenNac(S.nac + 1)} (xem Hồ sơ, tab Cảnh giới).`, 'a');
      return o.td - t0;
    },
    // hành động địa điểm: k ∈ luyen, tap, hoc, viec
    hanhDong(k, d) {
      const o = DP.dam(); o.hv[k] = (o.hv[k] || 0) + 1; if (!DP.dk()) return;
      if (k === 'viec') { if (S.nac + 1 === 3 && /(lo_ren|tiem_ren|ben_tau)/.test(ddK(d))) DP.cong(CF.tdViec); return; }
      DP.cong(CF.tdTu * (DP.khop(d) ? CF.hsNoiChon : 1));
    },
    sauTran(r) {
      if (!r || !DP.dk()) return; const o = DP.dam(); o.hv.dau = (o.hv.dau || 0) + 1;
      DP.cong(r.win ? CF.tdTran * (1 + Math.max(0, (r.lv || 0) - S.nac)) : CF.tdThua);
    },
    // cổng chặn: mảng lý do (rỗng = được thử)
    chan() {
      const r = [], o = DP.dam(), dk = DP.dk(); if (!dk) return ['đã ở cảnh giới cao nhất'];
      if (o.td < CF.tdCan) r.push(`tích luỹ chưa đủ (${Math.floor(o.td)}/${CF.tdCan})`);
      const t = window.TT && TT.cur(); if (t) r.push(`đang có thương tích (${TT.nhan(t)})`);
      if (window.KN && KN.thucHai().loang < 1) r.push('thức hải quá tải (bớt kĩ năng đang vận)');
      if (S.dang) r.push('đang trong sự kiện');
      if (S.nac + 1 === 5 && !Object.keys(S.kn || {}).some(id => { const k = KN.get(id); return k && k.loai === 'tam_phap'; })) r.push('bắt buộc có tâm pháp nhập môn');
      return r;
    },
    // vật phẩm hỗ trợ của nấc kế đang có trong túi: [{id, ten, con}]
    danCo() { const d = DP.dk(); return d ? (d.vat_pham_ho_tro || []).map(vp).filter(it => it && (S.tui[it.ten] || 0) > 0).map(it => ({ id: it.id, ten: it.ten, con: S.tui[it.ten] })) : []; },
    danHopLe(dan) { const ten = DP.danCo().map(x => x.ten); return [...new Set(dan || [])].filter(t => ten.includes(t)).slice(0, CF.danMax); },
    // tỉ lệ thành công; dan = mảng tên vật phẩm dự định dùng
    tiLe(dan) {
      const tc = Object.values(S.tc || {}).sort((a, b) => b - a).slice(0, 3);
      return DP.tiLeChung(S.nac + 1, { dan: DP.danHopLe(dan).length, khop: DP.khop(), biet: DP.dam().biet, tcTB: tc.length ? tc.reduce((a, b) => a + b, 0) / tc.length : null, ngo: S.ngo, tacNghen: !!S.tac_nghen });
    },
    // thử đột phá, dùng các món `dan` đã chọn; trả true nếu thành
    thu(dan) {
      const ch = DP.chan(); if (ch.length) { log('Chưa thể đột phá: ' + ch.join('; ') + '.', 'b'); return false; }
      const dk = DP.dk(), n = S.nac + 1, dung = DP.danHopLe(dan), p = DP.tiLe(dung), dai0 = window.KN ? KN.daiNac(S.nac) : 0;
      dung.forEach(t => themVat(t, -1)); if (dung.length) log(`Dùng ${dung.join(', ')} hỗ trợ đột phá.`, 'm');
      const ok = rnd() < p; let td = S.dp.td;
      if (ok) {
        S.nac = n; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tl = mx('the_luc'); S.tam = mx('tam_luc'); S.dp = { td: 0, biet: 0, hv: {} };
        log(`ĐỘT PHÁ THÀNH CÔNG (${pct(p)}%): ${window.CG ? CG.nhan(n) : 'nấc ' + n}. Khí huyết, nội công, thể lực, tâm lực hồi đầy.`, 'a');
        const d = window.KN ? KN.daiNac(n) : 0; if (d !== dai0 && window.MK && MK.BANG[d]) log(`Mở khoá: ${MK.BANG[d].mo_ta.join('; ')}.`, 'a');
      } else {
        const m = CF.mat.find(x => n <= x[0]); S.dp.td = Math.round(td * (1 - m[1]));
        log(`ĐỘT PHÁ THẤT BẠI (${pct(p)}%): ${dk.rui_ro || 'phản phệ'}. Mất ${pct(m[1])}% tiến độ (còn ${S.dp.td}/${CF.tdCan}).`, 'b');
        if (window.TT) TT.nang('đột phá thất bại', m[2] < 0 ? undefined : m[2]);
        if (window.TM) TM.tacNghen(n);   // M3: xung mạch (nấc đích ≥ 8) có thể tắc nghẽn kinh mạch
      }
      if (typeof ddTroiGio === 'function') ddTroiGio(CF.gioThu); render(); return ok;
    },
    // ---- thuốc đột phá ----
    giaMua(it) { return Math.round(DATA.gia_base[dai(S.nac + 1)] * CF.giaHs * (CF.giaHiem[it.do_hiem] || 1)); },
    hangThuoc() {
      const n = S.nac + 1, ho = (DP.dk() || {}).vat_pham_ho_tro || [];
      return VP.filter(it => it.nac_tu <= n && n <= it.nac_den).map(it => Object.assign({ sao: ho.includes(it.id), gia: DP.giaMua(it) }, it)).sort((a, b) => b.sao - a.sao);
    },
    mua(id) {
      const it = vp(id); if (!it) return false; const c = DP.giaMua(it); if (S.bac < c) { log(`«${it.ten}» giá ${c} bạc, bạn có ${S.bac}.`, 'b'); return false; }
      S.bac -= c; themVat(it.ten, 1); log(`Mua ${it.ten} (${c} bạc).`, 'g'); return true;
    },
    // ---- giao diện ----
    tiLeChu(p, rõ) { return rõ ? pct(p) + '%' : p >= 0.7 ? 'khoảng cao' : p >= 0.45 ? 'khoảng vừa' : 'khoảng thấp'; },
    htmlDotPha() {
      const dk = DP.dk(), o = DP.dam(); if (!dk) return '<p class="m">Bạn đã ở cảnh giới cao nhất.</p>';
      const ch = DP.chan(), nk = tenNac(S.nac + 1);
      let h = `<div class="o3"><span>Tích luỹ</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:${Math.floor(o.td)}%;background:#7a1f12"></i></span><span class="m">${Math.floor(o.td)}/${CF.tdCan} → ${esc(nk)}</span></div>`;
      h += `<div class="row" style="margin:6px 0"><button class="u-btn son" id="dp_thu" data-dp="mo" ${ch.length ? 'disabled' : ''}>Đột phá lên ${esc(nk)}</button></div>`;
      if (ch.length) h += `<p class="m" style="color:#a02a2a">Chưa thể: ${esc(ch.join('; '))}.</p>`;
      else if (DP.ui.mo) {
        const co = DP.danCo(), chon = DP.danHopLe(DP.ui.chon), p = DP.tiLe(chon);
        h += `<div style="padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)"><b>Chuẩn bị đột phá</b> <span class="m">(tốn ${CF.gioThu} giờ; thất bại có thể bị thương)</span>`;
        h += co.length ? co.map(x => `<label class="row" style="gap:6px;align-items:center;margin:3px 0"><input type="checkbox" data-dpc="${esc(x.ten)}" ${chon.includes(x.ten) ? 'checked' : ''}> ${esc(x.ten)} <span class="m">×${x.con} (+${pct(CF.dan)}%, tối đa ${CF.danMax} món)</span></label>`).join('') : '<p class="m">Không có vật phẩm hỗ trợ trong túi (mua ở nơi bán thuốc/đan dược).</p>';
        h += `<p style="margin:4px 0">Tỉ lệ thành công: <b>${DP.tiLeChu(p, o.biet >= CF.bietToiDa)}</b></p><div class="row"><button class="u-btn son" id="dp_ok">Xác nhận đột phá</button><button class="u-btn" data-dp="x">Huỷ</button></div></div>`;
      }
      return h;
    },
    // Sổ thiên cơ — tab "Đạo tu": nói rõ tới đâu theo mức hiểu
    htmlDaoTu() {
      const dk = DP.dk(), o = DP.dam(), cgNow = window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac;
      if (!dk) return `<p>${esc(cgNow)}</p><p class="m">Bạn đã ở cảnh giới cao nhất.</p>`;
      const nk = tenNac(S.nac + 1), vat = (dk.vat_pham_ho_tro || []).map(vp).filter(Boolean), items = String(dk.hanh_vi || '').split(/,\s*/).filter(Boolean);
      let h = `<p>${esc(cgNow)} → <b>${esc(nk)}</b></p><div class="o3"><span>Tích luỹ</span><span class="bar" style="display:inline-block;width:120px;height:7px;background:#0002;vertical-align:middle"><i style="display:block;height:100%;width:${Math.floor(o.td)}%;background:#7a1f12"></i></span><span class="m">${Math.floor(o.td)}/${CF.tdCan}</span></div>`;
      h += `<p class="m">Mức hiểu: ${o.biet}/${CF.bietToiDa} (hỏi thầy, nghe ngóng, trò chuyện với cao nhân, mô phỏng thời gian để hiểu thêm).</p>`;
      if (S.ngo != null) h += `<p class="m">Ngộ tính: ${S.ngo} (${S.ngo >= 75 ? 'thiên kiêu' : S.ngo >= 55 ? 'khá' : S.ngo >= 35 ? 'thường' : 'kém'}) — tích luỹ ×${DP.hsNgo(S.ngo).toFixed(2)}.</p>`;
      if (o.biet <= 0) {
        h += `<p>Sổ thiên cơ: muốn lên ${esc(nk)} cần ${esc(items.slice(0, Math.max(1, Math.floor(items.length / 2))).join(', ') || 'rèn luyện thêm')}…${vat.length ? `; cần một loại ${esc(LOAI[vat[0].loai] || vat[0].loai)}` : ''}.</p>`;
      } else {
        h += `<p><b>Cần làm:</b> ${esc(dk.hanh_vi || '—')}.</p>`;
        h += `<p><b>Vật hỗ trợ:</b> ${vat.length ? vat.map(x => esc(x.ten)).join(', ') : 'không cần'}.</p>`;
        if (o.biet >= 2) { const dd = DP.noiChon(); h += `<p><b>Nơi chọn:</b> ${dd.length ? dd.map(c => esc((window.DATA && DATA.dd_ten_khuon && DATA.dd_ten_khuon[c]) || c)).join(', ') : 'không đòi hỏi nơi chốn'}.</p>`; }
        if (o.biet >= 3) h += `<p><b>Tỉ lệ hiện tại:</b> ${pct(DP.tiLe([]))}% (chưa dùng vật hỗ trợ) · <b>Rủi ro:</b> ${esc(dk.rui_ro || '—')}.</p>`;
      }
      return h + '<h3>Đột phá</h3>' + DP.htmlDotPha();
    },
    // gắn sự kiện cho nút trong ngăn (gọi từ ui/ngan_keo.js)
    gan(nt) {
      const U = window.UI, vl = () => { if (U && U.ngan) U.ngan.ve(); };
      nt.querySelectorAll('[data-dp]').forEach(b => b.onclick = () => { DP.ui.mo = b.dataset.dp === 'mo'; DP.ui.chon = []; vl(); });
      nt.querySelectorAll('[data-dpc]').forEach(c => c.onchange = () => { const s = new Set(DP.ui.chon); c.checked ? s.add(c.dataset.dpc) : s.delete(c.dataset.dpc); DP.ui.chon = DP.danHopLe([...s]); vl(); });
      const ok = nt.querySelector('#dp_ok'); if (ok) ok.onclick = () => { DP.thu(DP.ui.chon); DP.ui.mo = false; DP.ui.chon = []; vl(); };
    },
    // đăng ký ngăn "dpm" (mua thuốc đột phá) vào khung ngăn kéo
    dangKy(U) {
      const T = U.them = U.them || {};
      T.dpm = {
        tit: 'Thuốc đột phá',
        ve() {
          const dk = DP.dk(); if (!dk) return '<p class="m">Bạn đã ở cảnh giới cao nhất.</p>';
          let h = `<p class="m">Lên ${esc(tenNac(S.nac + 1))}: món có ★ hỗ trợ trực tiếp. Bạc ${S.bac}.</p>`;
          DP.hangThuoc().forEach(it => { h += `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)"><b>${it.sao ? '★ ' : ''}${esc(it.ten)}</b> <span class="m">${esc(LOAI[it.loai] || it.loai)} · ${esc(it.do_hiem)} · có ${S.tui[it.ten] || 0}</span><div class="m">${esc(it.tac_dung || '')}</div><div class="row" style="margin-top:4px"><button class="u-btn son" data-dpm="${it.id}" ${S.bac < it.gia ? 'disabled' : ''}>Mua ${it.gia} bạc</button></div></div>`; });
          return h;
        },
        gan(nt) { nt.querySelectorAll('[data-dpm]').forEach(b => b.onclick = () => { DP.mua(b.dataset.dpm); render(); U.ngan.ve(); }); }
      };
    }
  };

  // ---- móc vào hành động / hàm có sẵn ----
  const bocAct = k => { const a = typeof DD_ACT !== 'undefined' && DD_ACT.find(x => x.k === k); if (!a) return; const cu = a.run; a.run = function (d) { const r = cu.apply(this, arguments); DP.hanhDong(k, d); return r; }; };
  ['luyen', 'tap', 'hoc', 'viec'].forEach(bocAct);
  if (typeof DD_ACT !== 'undefined') {
    // nghe ngóng: "Mua tin" thật sự trả bạc → hiểu +1
    const tin = DD_ACT.find(x => x.k === 'tin');
    if (tin) { const cu = tin.run; tin.run = function () { const b0 = S.bac, r = cu.apply(this, arguments); if (S.bac < b0) { const o = DP.dam(); o.biet = Math.min(CF.bietToiDa, o.biet + 1); } return r; }; }
    DD_ACT.push({ k: 'dp_mua', ok: d => ddRe(d, /(dan_duoc|duoc|y_quan|y_duong|thuong_tai_chinh)/), label: 'Mua thuốc đột phá', tip: 'Thuốc ngâm, đan dược hỗ trợ đột phá cảnh giới kế (★ = hỗ trợ trực tiếp)', gio: 0, run: d => { if (window.UI && UI.st) { UI.st.dpm = { dd: d.id }; UI.mo('dpm'); } } });
  }
  // trải nghiệm: hoàn tất một sự kiện cũng tích luỹ (đi giang hồ cũng là tu hành)
  if (typeof finish === 'function') { const cf = window.finish; window.finish = function (ok) { const r = cf.apply(this, arguments); try { if (ok) DP.cong(CF.tdSuKien); } catch (e) { } return r; }; }
  if (typeof battle === 'function') { const cu = window.battle; window.battle = function () { const r = cu.apply(this, arguments); try { DP.sauTran(r); } catch (e) { } return r; }; }
  if (window.KN && KN.chiGiao) {
    const cu = KN.chiGiao;
    KN.chiGiao = function (p) { const da = !!(S.kn_thay && S.kn_thay[p.id]), r = cu.apply(this, arguments); if (da || (S.kn_thay && S.kn_thay[p.id])) { const o = DP.dam(); o.biet = Math.max(o.biet, 1); } return r; };
  }
  if (typeof npcAct === 'function') {
    const cu = window.npcAct;
    window.npcAct = function (id, a) {
      const p = NPCS[id], ok = p && p.node === S.node && !S.dang && (a === 'chao' || a === 'chuyen' || a === 'hoi') && p.nac > S.nac, r = cu.apply(this, arguments);
      if (ok) { const o = DP.dam(); o.npc = o.npc || {}; if (!o.npc[id]) { o.npc[id] = 1; if (o.biet < CF.bietNpc) o.biet++; } }
      return r;
    };
  }
  if (typeof moPhong === 'function') { const cu = window.moPhong; window.moPhong = function (n) { const r = cu.apply(this, arguments); if (n >= 7) DP.dam().biet = CF.bietToiDa; return r; }; }
})();
