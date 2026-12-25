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
  function gan() {
    const nt = U.el.ngan.querySelector('.nt'); if (!nt || U.st.ngan !== 'tui') return;
    nt.querySelectorAll('[data-nhom]').forEach(b => b.onclick = () => { U.st.gdLoc = b.dataset.nhom; U.ngan.ve(); });
    nt.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => {
      U.st.gdVat = b.dataset.kv;
      nt.querySelectorAll('[data-ov]').forEach(x => x.classList.toggle('on', x === b));
      nt.querySelectorAll('[data-ct]').forEach(x => x.hidden = x.dataset.ct !== b.dataset.ov);
    });
  }
})();
