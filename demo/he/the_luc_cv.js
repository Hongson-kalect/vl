/* Bước 4a (G10.5 / P10 giai đoạn 1): cấp 7 → 4 trong thế lực, uy tín, thăng cấp, nấc giữ cấp, lương tháng, nhiệm vụ thành viên theo vai trò.
   Nguồn: the_gioi/20 §2–3 (ĐÃ DUYỆT), 19 §2 (cấp × vai trò × lĩnh vực), 36 §4.1–4.2 (tiền theo bên); dữ liệu DATA_HE.giai_doan_1, chuc_vu_tl / chuc_vu_mau.
   Chốt người dùng 2026-11-28:
   - Vai trò CHỌN khi gia nhập (trong các vai trò thế lực đó có; phân đà dùng mẫu chức vụ theo lĩnh vực); đổi được khi thăng cấp.
     Tên chức vụ = chức cùng vai trò ở cấp hiện tại, không có thì "Thành viên cấp N".
   - Lương tháng = 2 × hệ số tầng × hệ số cấp, đơn vị "2 bạc" của thiết kế = 1 ngày công dải 1 của demo (CF.donVi = 20 → C4 cấp 7 = 40 bạc).
     Thưởng nhiệm vụ (bac của bảng) cùng đơn vị. Trả bằng cống hiến ở tông môn / thế lực lớn, bằng bạc ở quan phủ và nơi khác (KTE).
   - Số 20 §2, đã hạ theo chốt 2026-11-28 (câu mở B§1.2): uy tín 20 / 85 / 230, ngày ở cấp 7 / 20 / 45 (giai_doan_1.json); GIỮ nấc giữ cấp theo tầng, người giới thiệu cấp ≥ 4 / ≥ 3, 1 nhiệm vụ khó;
     số cũ 30 / 140 / 380 và 15 / 45 / 100 làm lên cấp 4 mất ≥ 160 ngày.
   - Nhiệm vụ thành viên: trôi đủ số ngày; P(thất bại) = 0,12 + 0,13 × (độ khó tương đối + nấc tối thiểu cấp − nấc người chơi), kẹp 0,05–0,9;
     thất bại: nửa uy tín, bị thương; chênh ≥ 3 thì 4% chết.
   Số tạm ở TLC.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.DATA_HE || !DATA_HE.giai_doan_1) return;
  const G = DATA_HE.giai_doan_1, CVT = DATA_HE.chuc_vu_tl || {}, CVM = DATA_HE.chuc_vu_mau || {};
  const CF = { donVi: 20, thang: 30, gioiThieuHc: 20, pMin: 0.05, pMax: 0.9, chetChenh: 3, pChet: 0.04, capMax: 4, coChuc: 5 };
  const TLC = window.TLC = { CF };
  const TENV = { chien_dau: 'Chiến đấu', chi_huy: 'Chỉ huy', hau_can: 'Hậu cần', chap_phap: 'Chấp pháp', giao_hoc: 'Giáo học', y_duoc: 'Y dược', che_tac: 'Chế tác', tai_chinh: 'Tài chính', tinh_bao: 'Tình báo', ngoai_giao: 'Ngoại giao', van_chuyen: 'Vận chuyển', nghi_le: 'Nghi lễ', chinh_tri: 'Chính trị' };
  TLC.TENV = TENV;
  const ttl = k => (DATA.thu_the_luc || {})[k] || {};
  TLC.ds = k => CVT[k] || CVM[ttl(k).linh_vuc] || [];
  const tang = k => ttl(k).tang || 'C4';
  const dam = () => (S.cv = S.cv || {});
  TLC.st = k => { const C = dam(); if (S.thanh_vien[k] && !C[k]) C[k] = { cap: 7, vai: null, tu: S.ngay, ut: 0, kho: 0, luong: S.ngay }; return C[k] || null; };
  TLC.vaiCo = k => { const L = TLC.ds(k), capMax = v => Math.max(...L.filter(c => c.vai === v).map(c => c.cap)); const v = [...new Set(L.map(c => c.vai).filter(x => G.nhiem_vu[x]))].sort((a, b) => capMax(b) - capMax(a)); return v.length ? v : ['chien_dau']; };   // vai có ở cấp thấp xếp trước
  TLC.nacMin = (k, cap) => { const L = G.nac_toi_thieu_giu_cap[tang(k)] || G.nac_toi_thieu_giu_cap.C4; return L[Math.max(0, Math.min(3, 7 - cap))]; };
  TLC.tenCv = k => {
    const s = TLC.st(k); if (!s) return ''; const L = TLC.ds(k);
    const c = L.find(x => x.vai === s.vai && x.cap === s.cap) || L.find(x => x.cap === s.cap && !s.vai) || L.filter(x => x.vai === s.vai && x.cap > s.cap).sort((a, b) => a.cap - b.cap)[0];
    return c ? c.ten : `Thành viên cấp ${s.cap}`;
  };
  TLC.capNpc = p => { const c = p && p.k && TLC.ds(p.k).find(x => x.ten === p.cv); return c ? c.cap : 7; };
  const hcEff = p => typeof window.hcEff === 'function' ? window.hcEff(p) : (p.hc || 0) - (p.th || 0);
  TLC.gioiThieu = (k, capToi) => NPCS.filter(p => !p.chet && !p.vo && p.k === k && TLC.capNpc(p) <= capToi && hcEff(p) >= CF.gioiThieuHc).sort((a, b) => hcEff(b) - hcEff(a))[0] || null;
  TLC.coChuc = (k, capToi) => { const s = k ? TLC.st(k) : Object.keys(dam()).map(TLC.st).filter(Boolean).sort((a, b) => a.cap - b.cap)[0]; return !!s && s.cap <= (capToi || CF.coChuc); };

  // ---- tiền theo bên (36 §4.1) ----
  const laTongMon = k => { const t = ttl(k); return ['C0', 'C1', 'C2', 'C3'].includes(t.tang) && t.linh_vuc !== 'quan_phu'; };
  TLC.tra = (k, v, lyDo) => {
    v = Math.max(1, Math.round(v));
    if (laTongMon(k) && window.KTE) { const c = Math.max(1, Math.round(v / KTE.chQuy())); S.ch[k] = (S.ch[k] || 0) + c; return `${c} cống hiến`; }
    S.bac += v; return `${v} bạc`;
  };
  TLC.luong = k => { const s = TLC.st(k); return 2 * (G.luong_thang.nhan_theo_tang[tang(k)] || 1) * (G.luong_thang.nhan_theo_cap[s.cap] || 1) * CF.donVi; };

  // ---- nhiệm vụ thành viên (20 §3) ----
  TLC.nv = k => { const s = TLC.st(k); return s && s.vai ? (G.nhiem_vu[s.vai] || []) : []; };
  TLC.pHong = (k, nv) => { const s = TLC.st(k); return Math.max(CF.pMin, Math.min(CF.pMax, 0.12 + 0.13 * ((nv.do_kho_tuong_doi || 0) + TLC.nacMin(k, s.cap) - S.nac))); };
  TLC.lam = (k, i) => {
    const s = TLC.st(k), nv = TLC.nv(k)[i]; if (!s || !nv) return false;
    if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất trước.', 'b'); return false; }
    if (window.TT && TT.bac() >= 1) { log('Đang trọng thương: chưa nhận việc được.', 'b'); return false; }
    const p = TLC.pHong(k, nv), chenh = (nv.do_kho_tuong_doi || 0) + TLC.nacMin(k, s.cap) - S.nac, ten = typeof FACT === 'function' ? FACT(k) : k;
    log(`Nhận việc «${nv.ten}» cho ${ten} (${soThang(nv.ngay)} tháng).`, 'm');
    ngayQua(hanThang(nv.ngay));
    if (S.chet) return false;
    const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 };
    if (rnd() < p) {
      const ut = Math.floor(nv.uy_tin / 2); s.ut += ut;
      if (chenh >= CF.chetChenh && rnd() < CF.pChet && window.TT && TT.chet) { TT.chet(`Bạn bỏ mạng khi làm «${nv.ten}» — việc quá sức.`); return false; }
      if (window.TT) TT.nang(`hỏng việc «${nv.ten}»`);
      log(`Việc «${nv.ten}» không thành: chỉ được ${ut} uy tín, bị thương.`, 'b'); return false;
    }
    s.ut += nv.uy_tin; if (i === 2) s.kho++; q.hc += 1;
    const tien = TLC.tra(k, nv.bac * CF.donVi);
    log(`Xong việc «${nv.ten}»: uy tín +${nv.uy_tin} (${s.ut}), ${tien}.`, 'g');
    if (typeof themViec === 'function') themViec({ ma: 'nv_the_luc', mo_ta: `làm «${nv.ten}» cho ${ten}`, cuc: null, k, ten_ev: '' });
    return true;
  };

  // ---- thăng cấp (20 §2) ----
  const BUOC = { 7: '7->6', 6: '6->5', 5: '5->4' }, GT = { 6: 4, 5: 3 };
  // the_gioi/82 §2 (chốt 2026-11-28): danh vọng bù uy tín tới 25% ngưỡng bước, × 0,5, khi danh tiếng với thế lực ≥ 0
  TLC.dvBu = (k, can) => { if (!window.DV || !DV.tong) return 0; const rep = typeof repScore === 'function' ? (repScore()[k] || 0) : 0; if (rep < 0) return 0; return Math.floor(Math.min(0.25 * can, DV.tong() * 0.5)); };
  TLC.dk = k => {
    const s = TLC.st(k); if (!s || s.cap <= CF.capMax) return null; const b = G.thang_cap[BUOC[s.cap]], r = [];
    const dv = TLC.dvBu(k, b.uy_tin); r.push([s.ut + dv >= b.uy_tin, `uy tín ${s.ut}${dv ? ` (+${dv} nhờ danh vọng)` : ''}/${b.uy_tin}`]);
    r.push([S.ngay - s.tu >= hanThang(b.ngay_toi_thieu), `ở cấp ${Math.floor((S.ngay - s.tu) / 30)}/${soThang(b.ngay_toi_thieu)} tháng`]);
    const nm = TLC.nacMin(k, s.cap - 1); r.push([S.nac >= nm, `nấc ${S.nac}/${nm}`]);
    if (GT[s.cap]) { const g = TLC.gioiThieu(k, GT[s.cap]); r.push([!!g, g ? `người giới thiệu: ${g.ten} (${g.cv})` : `cần người giới thiệu cấp ${GT[s.cap]} trở lên (hảo cảm ≥ ${CF.gioiThieuHc})`]); }
    if (s.cap === 5) r.push([s.kho >= 1, `nhiệm vụ khó ${s.kho}/1`]);
    return r;
  };
  TLC.thang = k => {
    const s = TLC.st(k), d = TLC.dk(k); if (!d) return false;
    const thieu = d.filter(x => !x[0]).map(x => x[1]); if (thieu.length) { log(`Chưa đủ điều kiện thăng cấp: ${thieu.join('; ')}.`, 'b'); return false; }
    s.cap--; s.tu = S.ngay; s.doiVai = true;
    log(`Được thăng lên cấp ${s.cap} ở ${FACT(k)}: ${TLC.tenCv(k)}.`, 'a');
    if (window.TL) TL.tao({ t: `${S.ten || 'Người chơi'} được thăng ${TLC.tenCv(k)} ở ${FACT(k)}.`, node: S.node, nong: 0.05, loai: 'thang_cap', ncBiet: true });
    if (typeof ddTroiGio === 'function') ddTroiGio(1); return true;
  };
  TLC.chonVai = (k, v) => { const s = TLC.st(k); if (!s || !(s.vai == null || s.doiVai) || !TLC.vaiCo(k).includes(v)) return false; s.vai = v; s.doiVai = false; log(`Vai trò ở ${FACT(k)}: ${TENV[v] || v} — ${TLC.tenCv(k)}.`, 'g'); return true; };

  // ---- lương mỗi 30 ngày ----
  if (typeof ngayQua === 'function') {
    const n0 = window.ngayQua;
    window.ngayQua = function () {
      const r = n0.apply(this, arguments);
      try { Object.keys(S.thanh_vien || {}).forEach(k => { if (!S.thanh_vien[k]) return; const s = TLC.st(k); while (S.ngay - s.luong >= CF.thang) { s.luong += CF.thang; const t = TLC.tra(k, TLC.luong(k)); if (!(window.TG && TG.ngam)) log(`Lương tháng ở ${FACT(k)} (${TLC.tenCv(k)}): ${t}.`, 'g'); } }); } catch (e) { console.error(e); }
      return r;
    };
  }

  // ---- hành động: việc trong môn ----
  if (typeof DD_ACT !== 'undefined') {
    DD_ACT.push({ k: 'tlc', ok: d => { const k = ddTL(d); return !!k && !!S.thanh_vien[k]; }, label: d => `Việc trong môn: ${TLC.tenCv(ddTL(d)) || 'thành viên'}`, tip: 'Cấp, uy tín, nhiệm vụ theo vai trò, xin thăng cấp', gio: 0,
      run: d => { if (window.UI && UI.st) { UI.st.tlc = { k: ddTL(d) }; UI.mo ? UI.mo('tlc') : UI.ngan.mo('tlc'); } } });
    const g = DD_ACT.find(x => x.k === 'gia_nhap');
    if (g) { const cu = g.run; g.run = function (d) { const r = cu.apply(this, arguments); const k = ddTL(d); if (k && S.thanh_vien[k]) { TLC.st(k); if (window.UI && UI.st) { UI.st.tlc = { k }; UI.mo ? UI.mo('tlc') : UI.ngan.mo('tlc'); } } return r; }; }
  }

  // ---- giao diện ----
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hop = x => `<div style="margin:5px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)">${x}</div>`;
  TLC.dangKy = U => {
    (U.them = U.them || {}).tlc = {
      tit: 'Trong thế lực',
      ve() {
        const k = (U.st.tlc || {}).k, s = k && TLC.st(k); if (!s) return '<p class="m">Bạn không phải thành viên ở đây.</p>';
        let h = `<p><b>${esc(FACT(k))}</b> <span class="m">· tầng ${tang(k)}</span><br>${esc(TLC.tenCv(k))} · cấp ${s.cap} · uy tín ${s.ut} · nhiệm vụ khó ${s.kho} · lương ${esc(laTongMon(k) && window.KTE ? Math.max(1, Math.round(TLC.luong(k) / KTE.chQuy())) + ' cống hiến' : TLC.luong(k) + ' bạc')} / tháng${S.ch[k] ? ' · cống hiến ' + S.ch[k] : ''}</p>`;
        if (s.vai == null || s.doiVai) h += hop(`<b>${s.vai == null ? 'Chọn vai trò' : 'Đổi vai trò (sau thăng cấp)'}</b><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">${TLC.vaiCo(k).map(v => `<button class="u-btn${v === s.vai ? ' son' : ''}" data-tlc-vai="${v}">${esc(TENV[v] || v)}</button>`).join('')}${s.vai ? '<button class="u-btn" data-tlc-vai="__giu">Giữ</button>' : ''}</div>`);
        if (s.vai) { h += '<h3>Nhiệm vụ theo vai trò</h3>'; TLC.nv(k).forEach((nv, i) => { h += hop(`<b>${esc(nv.ten)}</b> <span class="m">${['dễ', 'vừa', 'khó'][i]} · ${soThang(nv.ngay)} tháng · uy tín ${nv.uy_tin} · thưởng ~${nv.bac * CF.donVi} bạc · thất bại ${Math.round(TLC.pHong(k, nv) * 100)}%</span> <button class="u-btn" data-tlc-nv="${i}">Nhận</button>`); }); }
        const d = TLC.dk(k);
        h += '<h3>Thăng cấp</h3>' + (d ? hop(d.map(([ok, t]) => `<div style="color:${ok ? '#2f6a2f' : '#a33'}">${ok ? '✓' : '✗'} ${esc(t)}</div>`).join('') + `<button class="u-btn" data-tlc-thang="1" style="margin-top:4px">Xin thăng cấp ${s.cap - 1}</button>`) : '<p class="m">Giai đoạn này chỉ tới cấp 4.</p>');
        return h;
      },
      gan(nt) {
        const k = (U.st.tlc || {}).k, ve = () => { render(); U.ngan.ve(); };
        nt.querySelectorAll('[data-tlc-vai]').forEach(b => b.onclick = () => { const v = b.dataset.tlcVai; if (v === '__giu') TLC.st(k).doiVai = false; else TLC.chonVai(k, v); ve(); });
        nt.querySelectorAll('[data-tlc-nv]').forEach(b => b.onclick = () => { TLC.lam(k, +b.dataset.tlcNv); ve(); });
        nt.querySelectorAll('[data-tlc-thang]').forEach(b => b.onclick = () => { TLC.thang(k); ve(); });
      }
    };
  };
})();
