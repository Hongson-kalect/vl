/* Giao diện mới A4b: ngăn phủ cả màn, cột mục bên trái, túi đồ dạng lưới ô (mẫu demo/xem đã duyệt).
   Chỉ đổi phần vẽ: nút vẫn mang data-* cũ nên việc đeo / tháo / dùng chạy qua mã cũ. */
(function () {
  const U = window.UI;
  if (!window.UI_MOI || !U || !document.documentElement.classList.contains('gd')) return;
  const GDN = window.GDN = {}, esc = U.esc, ic = n => `xem/truyen/${n}.webp`;
  const MUC = [
    ['Nhân vật', 'ic_nhan_vat', 'hs', 'chi_so'], ['Quan hệ', 'ic_quan_he', 'hs', 'qh'], ['Nhà, tiền', 'ic_nha_tien', 'hs', 'nha'],
    ['Túi đồ', 'ic_tui_do', 'tui'], ['Công pháp', 'ic_cong_phap', 'kn'],
    ['Nhật ký', 'ic_nhat_ky', 'so', 'nk'], ['Đạo tu', 'ic_nhiem_vu', 'so', 'dao_tu'], ['Mô phỏng', 'ic_mo_phong', 'mp'], ['Tuỳ chọn', 'ic_cai_dat', 'menu']];
  const dang = () => { const k = U.st.ngan; return MUC.findIndex(m => m[2] === k && (k === 'hs' ? m[3] === (['qh', 'nha'].includes(U.st.tabHs) ? U.st.tabHs : 'chi_so') : k === 'so' ? m[3] === (U.st.tabSo === 'dao_tu' ? 'dao_tu' : 'nk') : true)); };

  function ray() {
    const hop = U.el.ngan.querySelector('.hop'); if (!hop) return;
    let r = hop.querySelector('.gd-ray');
    if (!r) {
      r = document.createElement('nav'); r.className = 'gd-ray';
      r.innerHTML = MUC.map((m, i) => `<button data-muc="${i}"><img src="${ic(m[1])}" alt="">${m[0]}</button>`).join('');
      hop.appendChild(r);
      r.onclick = e => {
        const b = e.target.closest('[data-muc]'); if (!b) return; const m = MUC[+b.dataset.muc];
        if (m[2] === 'hs') U.st.tabHs = m[3]; if (m[2] === 'so') U.st.tabSo = m[3];
        if (U.st.ngan === m[2]) U.ngan.ve(); else U.mo(m[2]);
        const nt = U.el.ngan.querySelector('.nt'); if (nt) nt.scrollTop = 0;
      };
    }
    const i = dang(); r.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
  }
  const ve0 = U.ngan.ve; U.ngan.ve = function () { const x = ve0.apply(this, arguments); if (U.st.ngan) { ray(); gan(); } return x; };

  // ---------- túi ----------
  const NHOM = [['', 'Tất cả'], ['mac', 'Đồ mặc'], ['thuoc', 'Thuốc'], ['lieu', 'Liệu'], ['khac', 'Khác']];
  const ICON = { mac: 'ic_kiem', thuoc: 'd_thuoc', lieu: 'd_co', sach: 'd_sach', khac: 'd_hom' };
  const nhomCua = k => HTR.oCuaVat(k) ? 'mac' : /đan|thuốc|tán$|hoàn$/i.test(k) ? 'thuoc' : HTR.laNL(k) ? 'lieu' : /bí kíp|sách|quyển/i.test(k) ? 'sach' : 'khac';
  GDN.tui = nutKhac => {
    const vat = [];
    Object.keys(S.tui).forEach(k => { const b = HTR.bk(k); HTR.MAUS.forEach((m, i) => { if (b[m] > 0) vat.push({ k, m, bac: i + 1, so: b[m], nhom: nhomCua(k) }); }); });
    const loc = U.st.gdLoc || '', hien = vat.filter(v => !loc || v.nhom === loc || (loc === 'khac' && v.nhom === 'sach'));
    let chon = hien.findIndex(v => v.k + '|' + v.m === U.st.gdVat); if (chon < 0) chon = 0;
    const coMau = v => v.m !== 'trang' || HTR.laNL(v.k);
    const o = hien.map((v, i) => `<button class="gd-vat${i === chon ? ' on' : ''}" data-ov="${i}" data-kv="${esc(v.k + '|' + v.m)}" title="${esc(v.k)}" style="${coMau(v) ? 'background-color:' + HTR.NEN[v.m] : ''}"><img src="${ic(ICON[v.nhom])}" alt=""><i>${coMau(v) ? '•'.repeat(v.bac) : ''}</i><em>${esc(v.k)}</em>${v.so > 1 ? `<b>${v.so}</b>` : ''}</button>`).join('');
    const trong = '<span class="gd-vat rong"></span>'.repeat(Math.max(0, Math.min(HTR.sucChua(), 18) - hien.length));
    const ct = hien.map((v, i) => `<div class="gd-ct" data-ct="${i}"${i === chon ? '' : ' hidden'}><span><b>${esc(v.k)}</b>${coMau(v) ? ` <span class="m">· ${esc(HTR.tenMau(v.k, v.m))}</span>` : ''} <b>x${v.so}</b></span>${(nutKhac && nutKhac(v.k, v.m)) || HTR.nutVat(v.k, v.m) || '<span class="m">vật phẩm</span>'}</div>`).join('');
    return `<div class="gd-tl"><div class="cd">${S.hero && window.cdFull ? cdFull(S.hero) : ''}</div><div class="gd-o">${HTR.htmlTb()}</div></div>
      <div class="gd-tp"><div class="gd-loc">${NHOM.map(n => `<button data-nhom="${n[0]}" class="${n[0] === loc ? 'on' : ''}">${n[1]}</button>`).join('')}<span>${HTR.soO()}/${HTR.sucChua()} ô · ${S.bac} bạc</span></div>
      <div class="gd-luoi">${o}${trong}</div>${ct || '<p class="m">Không có món nào trong mục này.</p>'}</div>`;
  };
  // ---------- hồ sơ dạng ô ----------
  const pct = () => { if (!window.TUH || !S.th || !S.th.tien) return null; const t = TUH.thanhNac(S.nac); if (!t || !t.length) return null; return Math.round(t.reduce((a, k) => a + Math.min(100, S.th.tien[k] || 0), 0) / t.length); };
  const o = (icon, gt, nhan, tip) => `<div class="gd-oc"${tip ? ` title="${esc(tip)}"` : ''}><img src="${ic(icon)}" alt=""><span><b>${gt}</b><small>${nhan}</small></span></div>`;
  const thanh = (nhan, k, mau) => `<div class="gd-th"><span>${nhan}</span><s><i style="width:${Math.round(100 * Math.min(1, (k === 'khi_huyet' ? S.hp : S.tam) / mx(k)))}%;background:${mau}"></i></s><em>${Math.floor(k === 'khi_huyet' ? S.hp : S.tam)}/${mx(k)}</em></div>`;
  GDN.ho = (hangNut, chiTiet) => {
    const p = pct(), tv = Object.keys(S.thanh_vien || {}).filter(k => S.thanh_vien[k]);
    const la = [];
    if (window.TP) la.push(o('ic_nguoi', esc(TP.ds().map(TP.ten).join(', ') || '—'), 'Thân phận'));
    la.push(o('ic_quyen', tv.length ? esc(tv.map(k => (DATA.thu_the_luc[k] || {}).ten || k).join(', ')) : 'Chưa theo ai', 'Thế lực'));
    if (S.dv && window.DV) la.push(o('ic_sach', esc(DV.nhan(S.dv.tong)), 'Danh tiếng · ' + Math.round(S.dv.tong)));
    if (window.MD) {
      la.push(o('ic_hoa', `${Math.round(MD.mi())}, ${esc(MD.nhanMi(MD.mi()))}`, 'Mị lực'));
      const dt = MD.dt(); la.push(o('ic_tim', `${Math.round(dt)}/${MD.CF.dt.goc}, ${esc(MD.nhanDt(dt))}`, `Đạo tâm · tu ×${MD.f(dt).toFixed(2)}`, `đột phá ×${MD.dpHs(dt).toFixed(2)}`));
    }
    if (window.CY) la.push(o('ic_khi_van', esc(CY.TEN[CY.eff()]), 'Thể hiện'));
    const tag = S.thuong.map(t => `<span class="tag bad">${TT.nhan(t)}</span>`).join('') + S.buff.map(b => `<span class="tag ${b.ti_le > 0 ? 'hero' : 'bad'}">${STATN[b.chi_so]} ${b.ti_le > 0 ? '+' : ''}${Math.round(b.ti_le * 100)}% (${b.het - S.ngay}n)</span>`).join('');
    // dòng phụ của danh vọng (tiếng xấu, sát khí, thai kỳ…) và lời đồn: giữ nguyên chữ của hệ, bỏ dòng danh vọng đã thành ô
    const tam = document.createElement('div'); tam.innerHTML = (window.DV ? DV.html() : '') + (window.TIM ? TIM.html() : '');
    const dong = [...tam.querySelectorAll('.m')].map(x => x.textContent.trim()).filter(t => t && !/^danh vọng/.test(t));
    const cs = window.CS && S.cs && CS.dam() ? (() => { const bk = CS.chinhBK(); return [['STR', 'Sức mạnh', 'ic_suc_manh'], ['AGI', 'Thân pháp', 'ic_than_phap'], ['VIT', 'Thể chất', 'ic_the_chat'], ['END', 'Bền bỉ', 'ic_ben_bi'], ['PER', 'Cảm giác', 'ic_cam_giac'], ['SPR', 'Tinh thần', 'ic_tinh_than']].map(x => o(x[2], Math.floor(S.cs[x[0]]), x[1])).join(''); })() : '';
    const them = [o('ic_tan_cong', Math.round(atk()), 'Công'), o('ic_giap_tam', Math.round(def()), 'Thủ'), o('ic_khi_van', S.khi_van, 'Khí vận'), o('ic_khi_huyet', Math.floor(S.hp) + '/' + mx('khi_huyet'), 'Khí huyết'), o('ic_tinh_luc', Math.floor(S.tam) + '/' + mx('tam_luc'), 'Tinh lực')].join('');
    return `<aside class="gd-the"><div class="cd">${S.hero && window.cdFull ? cdFull(S.hero) : ''}</div><b>${esc(S.vai || 'Nhân vật')}</b><small>${window.CG ? CG.nhan(S.nac) : 'nấc ' + S.nac}</small>${p == null ? '' : `<s class="gd-pct"><i style="width:${p}%"></i><em>${p}%</em></s>`}</aside>
      <div class="gd-nd"><h4>Ta là ai</h4><div class="gd-luoi3">${la.join('')}</div>
      <h4>Trạng thái</h4><div>${tag || '<span class="m">Không có thương tích, không có hiệu ứng.</span>'}</div>${dong.map(t => `<p class="gd-dong">${esc(t)}</p>`).join('')}
      <h4>Căn bản</h4><div class="gd-luoi3">${cs}${them}</div><div class="gd-ct2">${chiTiet}</div>${hangNut}</div>`;
  };
  function ganHs(nt) {
    const hang = nt.querySelector('#b_at') && nt.querySelector('#b_at').closest('.row'); if (!hang || hang.querySelector('.gd-chon')) return;
    const them = (nhan, ds, dang, chon) => { const s = document.createElement('select'); s.className = 'gd-chon'; s.setAttribute('aria-label', nhan); s.innerHTML = ds.map(x => `<option value="${x[0]}"${x[0] === dang ? ' selected' : ''}>${esc(nhan === 'Tu' ? 'Tu: ' + x[1] : x[1])}</option>`).join(''); s.onchange = () => chon(s.value); hang.appendChild(s); };
    if (window.CS && window.NV && S.cs && CS.dam()) them('Tu', ['quyen', 'gay', 'kiem', 'dao', 'thuong', 'chuy', 'doan'].map(k => [k, NV.TEN_TC[k] || k]), CS.chinhBK(), k => { CS.chon(k); U.ngan.ve(); });
    const the = [...hang.querySelectorAll('[data-the]')];
    if (the.length) them('Thể hiện', the.map(b => [b.dataset.the, b.textContent]), String(CY.eff()), v => the.find(b => b.dataset.the === v).click());
  }
  function gan() {
    const nt = U.el.ngan.querySelector('.nt'); if (nt && U.st.ngan === 'hs') return ganHs(nt); if (!nt || U.st.ngan !== 'tui') return;
    nt.querySelectorAll('[data-nhom]').forEach(b => b.onclick = () => { U.st.gdLoc = b.dataset.nhom; U.ngan.ve(); });
    nt.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => {
      U.st.gdVat = b.dataset.kv;
      nt.querySelectorAll('[data-ov]').forEach(x => x.classList.toggle('on', x === b));
      nt.querySelectorAll('[data-ct]').forEach(x => x.hidden = x.dataset.ct !== b.dataset.ov);
    });
  }
})();
