/* Giao diện mới A4b: ngăn phủ cả màn, cột mục bên trái, túi đồ dạng lưới ô (mẫu demo/xem đã duyệt).
   Chỉ đổi phần vẽ: nút vẫn mang data-* cũ nên việc đeo / tháo / dùng chạy qua mã cũ. */
(function () {
  const U = window.UI;
  if (!window.UI_MOI || !U || !document.documentElement.classList.contains('gd')) return;
  const GDN = window.GDN = {}, esc = U.esc, ic = n => `xem/truyen/${n}.webp`;
  // một menu lớn cho cả nhân vật và hệ thống; nút «Hệ thống» ngoài màn mở đúng menu này ở mục Hệ thống (Thiên cơ, Mô phỏng)
  const MUC = [['Nhân vật', 'ic_nhan_vat', 'hs', 'chi_so'], ['Chỉ số', 'ic_suc_manh', 'hs', 'cs'], ['Quan hệ', 'ic_quan_he', 'hs', 'qh'], ['Nhà, tiền', 'ic_nha_tien', 'hs', 'nha'], ['Túi đồ', 'ic_tui_do', 'tui'], ['Công pháp', 'ic_cong_phap', 'kn'], ['Hệ thống', 'ic_nhat_ky', 'so'], ['Tuỳ chọn', 'ic_cai_dat', 'menu']];
  const dang = () => { const k = U.st.ngan === 'mp' ? 'so' : U.st.ngan; return MUC.findIndex(m => m[2] === k && (k !== 'hs' || m[3] === (['qh', 'nha'].includes(U.st.tabHs) ? U.st.tabHs : dangTab() === 'cs' ? 'cs' : 'chi_so'))); };
  const PHU = [['so', 'Thiên cơ'], ['mp', 'Mô phỏng']];
  function ray() {
    const hop = U.el.ngan.querySelector('.hop'); if (!hop) return;
    let r = hop.querySelector('.gd-ray');
    if (!r) {
      r = document.createElement('nav'); r.className = 'gd-ray';
      r.innerHTML = MUC.map((m, i) => `<button data-muc="${i}"><img src="${ic(m[1])}" alt="">${m[0]}</button>`).join('');
      hop.appendChild(r);
      r.onclick = e => {
        const b = e.target.closest('[data-muc]'); if (!b) return; const m = MUC[+b.dataset.muc];
        if (m[2] === 'hs') { U.st.gdHs = m[3] === 'cs' ? 'cs' : 'tq'; U.st.tabHs = m[3] === 'cs' ? 'chi_so' : m[3]; } 
        if (U.st.ngan === m[2]) U.ngan.ve(); else U.mo(m[2]);
        const nt = U.el.ngan.querySelector('.nt'); if (nt) nt.scrollTop = 0;
      };
    }
    const nt = hop.querySelector('.nt'), cu = hop.querySelector('.gd-phu'), ht = U.st.ngan === 'so' || U.st.ngan === 'mp';
    if (cu) cu.remove();
    if (ht && nt) {
      const p = document.createElement('div'); p.className = 'gd-phu';
      p.innerHTML = PHU.map(x => `<button data-phu="${x[0]}" class="${x[0] === U.st.ngan ? 'on' : ''}">${x[1]}</button>`).join('');
      p.onclick = e => { const b = e.target.closest('[data-phu]'); if (b && b.dataset.phu !== U.st.ngan) U.mo(b.dataset.phu); };
      nt.prepend(p);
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
  const TAB = [['tq', 'Tổng quan'], ['canh_gioi', 'Cảnh giới'], ['dau_an', 'Dấu ấn'], ['danh', 'Danh tiếng'], ['gp', 'Gia phả']];
  const dangTab = () => { const h = U.st.tabHs; return h === 'chi_so' || h === 'tu_chat' ? (U.st.gdHs || 'tq') : h; };
  const nhomO = (ten, ds, cot) => ds.length ? `<section style="--cot:${cot}"><h4>${ten}</h4><div>${ds.join('')}</div></section>` : '';
  function tongQuan() {
    const tv = Object.keys(S.thanh_vien || {}).filter(k => S.thanh_vien[k]), la = [];
    if (window.TP) la.push(o('ic_nguoi', esc(TP.ds().map(TP.ten).join(', ') || '—'), 'Thân phận'));
    la.push(o('ic_quyen', tv.length ? esc(tv.map(k => (DATA.thu_the_luc[k] || {}).ten || k).join(', ')) : 'Chưa theo ai', 'Thế lực'));
    if (S.dv && window.DV) la.push(o('ic_sach', esc(DV.nhan(S.dv.tong)), 'Danh tiếng · ' + Math.round(S.dv.tong)));
    if (window.MD) {
      la.push(o('ic_hoa', `${Math.round(MD.mi())}, ${esc(MD.nhanMi(MD.mi()))}`, 'Mị lực'));
      const dt = MD.dt(); la.push(o('ic_tim', `${Math.round(dt)}/${MD.CF.dt.goc}, ${esc(MD.nhanDt(dt))}`, `Đạo tâm · tu ×${MD.f(dt).toFixed(2)}`, `đột phá ×${MD.dpHs(dt).toFixed(2)}`));
    }
    if (window.CY) la.push(o('ic_khi_van', esc(CY.TEN[CY.eff()]), 'Thể hiện'));
    const tag = S.thuong.map(t => `<span class="tag bad">${TT.nhan(t)}</span>`).join('') + S.buff.map(b => `<span class="tag ${b.ti_le > 0 ? 'hero' : 'bad'}">${STATN[b.chi_so]} ${b.ti_le > 0 ? '+' : ''}${Math.round(b.ti_le * 100)}% (${b.luot})</span>`).join('');
    // dòng phụ của danh vọng (tiếng xấu, sát khí, thai kỳ…) và lời đồn: giữ nguyên chữ của hệ, bỏ dòng danh vọng đã thành ô
    const tam = document.createElement('div'); tam.innerHTML = (window.DV ? DV.html() : '') + (window.TIM ? TIM.html() : '');
    const dong = [...tam.querySelectorAll('.m')].map(x => x.textContent.trim()).filter(t => t && !/^danh vọng/.test(t));
    return `<div class="gd-tq"><section><h4>${esc(S.ten || S.vai || 'Nhân vật')}</h4><div class="gd-luoi3">${la.join('')}</div></section>
      <section><h4>Trạng thái</h4><div>${tag || '<span class="m">Không có thương tích, không có hiệu ứng.</span>'}</div>${dong.map(t => `<p class="gd-dong">${esc(t)}</p>`).join('')}</section></div>`;
  }
  const HANH = { kim: 'ic_kim', moc: 'ic_moc', thuy: 'ic_thuy', hoa: 'ic_hoa', tho: 'ic_tho', phong: 'ic_phong', loi: 'ic_loi', bang: 'ic_bang' };
  const BKI = k => 'ic_' + k;
  function chiSo() {
    NV.dam(); const c = NV.chiSo(), so = v => Math.round(v), cg = [];
    const can = window.CS && S.cs && CS.dam() ? [['STR', 'Sức mạnh', 'ic_suc_manh'], ['AGI', 'Thân pháp', 'ic_than_phap'], ['VIT', 'Thể chất', 'ic_the_chat'], ['END', 'Bền bỉ', 'ic_ben_bi'], ['PER', 'Cảm giác', 'ic_cam_giac'], ['SPR', 'Tinh thần', 'ic_tinh_than']].map(x => o(x[2], Math.floor(S.cs[x[0]]), x[1])) : [];
    const chien = [o('ic_khi_huyet', Math.floor(S.hp) + '/' + mx('khi_huyet'), 'Khí huyết'), o('ic_noi_luc', NV.max('noi_cong'), 'Nội lực'), o('ic_tan_cong', so(atk()), 'Tấn công'), o('ic_phong_ngu', so(def()), 'Phòng ngự'),
      o('ic_toc_do', so(c.toc_do), 'Tốc độ'), o('ic_hoi_tam', so(c.hoi_tam), 'Hội tâm'), o('ic_chinh_xac', so(c.chinh_xac), 'Chính xác'), o('ic_ne_tranh', so(c.ne_tranh), 'Né tránh')];
    const th = window.KN ? KN.thucHai() : null, ngo = window.TUH ? TUH.ngo() : S.ngo;
    const tu = [o('ic_tinh_luc', Math.floor(S.tam) + '/' + mx('tam_luc'), 'Tinh lực')];
    if (ngo != null) tu.push(o('ic_ngo_tinh', ngo >= 75 ? 'thiên kiêu' : ngo >= 55 ? 'khá' : ngo >= 35 ? 'thường' : 'kém', 'Ngộ tính · ' + ngo));
    tu.push(o('ic_khi_van', S.khi_van, 'Khí vận'));
    if (th) tu.push(o('ic_thuc_hai', th.dung + '/' + th.max, 'Thức hải'));
    if (window.TM) tu.push(o('ic_linh_giac', TM.co() ? TM.lg() : 'chưa mở', 'Linh giác'));
    tu.push(o('ic_sat_khi', Math.round(S.sk || 0), 'Sát khí'));
    const nghe = window.NGHE ? [['y', 'Y thuật', 'ic_y_thuat'], ['dan', 'Luyện đan', 'ic_luyen_dan'], ['ren', 'Rèn đúc', 'ic_ren_duc']].map(x => { const b = NGHE.bac(S, x[0]); return o(x[2], b ? 'bậc ' + b : 'chưa', x[1]); }) : [];
    const tc = (k, icon) => o(icon, S.tc[k], NV.TEN_TC[k] || k, 'tư chất, trần ' + NV.tran());
    return `<div class="gd-cs">${nhomO('Căn bản', can, 3)}${nhomO('Chiến đấu', chien, 4)}${nhomO('Tu hành', tu, 3)}${nhomO('Nghề', nghe, 3)}${nhomO('Hành', NV.NT.map(k => tc(k, HANH[k] || 'ic_an')), NV.NT.length)}${nhomO('Binh khí', NV.BK.map(k => tc(k, BKI(k))), 7)}</div>`;
  }
  GDN.ho = (hangNut, chiTiet) => {
    const p = pct(), t = dangTab(), rieng = t === 'qh' || t === 'nha';
    if (rieng) { const d = document.createElement('div'); d.innerHTML = chiTiet; return `<div class="gd-nd gd-rong"><div class="gd-than gd-ct2">${d.lastElementChild ? d.lastElementChild.innerHTML : chiTiet}</div></div>`; }
    if (t === 'cs') return `<div class="gd-nd gd-rong"><div class="gd-than">${chiSo()}</div></div>`;
    const the = `<aside class="gd-the"><div class="cd">${S.hero && window.cdFull ? cdFull(S.hero) : ''}</div><b>${esc(window.CG ? CG.dai(S.nac) : 'Cảnh giới')}</b><small>${esc(window.CG ? CG.ten(S.nac) : 'nấc ' + S.nac)}</small>${p == null ? '' : `<s class="gd-pct"><i style="width:${p}%"></i><em>${p}%</em></s>`}</aside>`;
    let than;
    if (t === 'tq') than = tongQuan();
    else { const d = document.createElement('div'); d.innerHTML = chiTiet; than = `<div class="gd-ct2">${d.lastElementChild ? d.lastElementChild.innerHTML : chiTiet}</div>`; }
    const tabs = rieng ? '' : `<div class="gd-tabs">${TAB.map(x => `<button class="${x[0] === t ? 'on' : ''}" ${x[0] === 'tq' ? `data-gd="${x[0]}"` : `data-hs="${x[0]}"`}>${x[1]}</button>`).join('')}</div>`;
    return `${the}<div class="gd-nd">${tabs}<div class="gd-than">${than}</div>${t === 'tq' ? hangNut : ''}</div>`;
  };
  function ganHs(nt) {
    nt.querySelectorAll('[data-gd]').forEach(b => b.onclick = () => { U.st.gdHs = b.dataset.gd; U.st.tabHs = 'chi_so'; U.ngan.ve(); nt.scrollTop = 0; });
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
