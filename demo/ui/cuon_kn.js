/* Màn Công pháp kiểu cuộn tranh (giao diện mới): vòng ô vận quanh người ngồi thiền, thư khố bên phải, bấm một môn thì hiện chi tiết.
   Không viết lại cơ chế: lấy HTML của U.them.kn (he_ui.js) rồi sắp lại, nên nút vận / chú tâm / bình cảnh vẫn chạy mã cũ. */
(function () {
  const U = window.UI, T = U && U.them && U.them.kn;
  if (!T || !window.KN || !window.UI_MOI || !document.documentElement.classList.contains('gd')) return;
  const esc = U.esc, ic = n => `xem/truyen/ic_${n}.webp`, st = { loc: '', chon: '' };
  const LOC = [['', 'Tất cả'], ['vo_ki', 'Võ kĩ'], ['cong_phap', 'Công pháp'], ['tam_phap', 'Tâm pháp']];
  const hinh = k => ic(k.loai === 'tam_phap' ? 'tinh_than' : k.loai === 'cong_phap' ? 'cong_phap' : ['quyen', 'gay', 'kiem', 'dao', 'thuong', 'chuy'].includes(k.binh_khi) ? k.binh_khi : 'quyen');
  const ve0 = T.ve, gan0 = T.gan;
  T.ve = function () {
    const tam = document.createElement('div'); tam.innerHTML = ve0.apply(this, arguments);
    // từng môn: khối chứa nút «Vận»; khối đang lĩnh hội và phần đầu giữ nguyên chữ
    const mon = [...tam.querySelectorAll('[data-kv]')].map(b => ({ id: b.dataset.kv, el: b.closest('.row').parentElement }));
    mon.forEach(m => m.el.remove()); tam.querySelectorAll('h3').forEach(h => { if (/^(Võ kĩ|Công pháp|Tâm pháp) \(/.test(h.textContent)) h.remove(); });
    if (!mon.some(m => m.id === st.chon)) st.chon = mon.length ? mon[0].id : '';
    const mk = window.MK, th = KN.thucHai(), van = S.kn_van.filter(id => KN.get(id));
    const o = [];
    if (mk) mk.O.forEach(nh => {
      const max = mk.cur().o[nh] || 0, co = van.filter(id => mk.nhom(KN.get(id)) === nh);
      for (let i = 0; i < Math.max(max, co.length, 1); i++) o.push({ ten: mk.TEN_O[nh].replace(/ \(.*/, ''), id: co[i], khoa: !max && !co[i] });
    }); else van.forEach(id => o.push({ ten: KN.LOAI_TEN[KN.get(id).loai], id }));
    const N = o.length, vong = o.map((x, i) => {
      const g = -Math.PI / 2 + i * 2 * Math.PI / N, k = x.id && KN.get(x.id);
      return `<button class="kn-o${x.khoa ? ' khoa' : k ? '' : ' trong'}${x.id && x.id === st.chon ? ' on' : ''}" style="left:${50 + 39 * Math.cos(g)}%;top:${47 + 39 * Math.sin(g)}%"${k ? ` data-kn="${x.id}"` : ''} title="${esc(k ? k.ten : x.ten + (x.khoa ? ': chưa mở' : ': trống'))}">${k ? `<img src="${hinh(k)}" alt="">` : ''}<span>${esc(k ? k.ten : x.ten)}</span></button>`;
    }).join('');
    const ds = mon.filter(m => !st.loc || KN.get(m.id).loai === st.loc);
    const the = ds.map(m => { const k = KN.get(m.id), s = S.kn[m.id]; return `<button class="kn-the${m.id === st.chon ? ' on' : ''}" data-kn="${m.id}"><img src="${hinh(k)}" alt=""><span><b>${esc(k.ten)}</b><small>${KN.LOAI_TEN[k.loai]} · tầng ${s.tang}/${k.so_tang}${S.kn_van.includes(m.id) ? ' · đang vận' : ''}</small></span></button>`; }).join('');
    const ct = mon.find(m => m.id === st.chon);
    if (ct) { ct.el.removeAttribute('style'); ct.el.className = 'kn-ct'; }
    return `<div class="kn-man"><div class="kn-trai"><div class="kn-vong"><img class="kn-thien" src="ui/da/thien.webp" alt="">${vong}</div><div class="kn-hai">Thức hải ${th.dung}/${th.max} · kình ${KN.KINH_TEN[KN.kinhChinh()]}</div></div>
      <div class="kn-phai"><div class="gd-loc">${LOC.map(l => `<button data-kl="${l[0]}" class="${l[0] === st.loc ? 'on' : ''}">${l[1]}</button>`).join('')}</div>
        <div class="kn-ds">${the || '<p class="m">Chưa học môn nào trong mục này.</p>'}</div>${ct ? ct.el.outerHTML : ''}
        <details class="kn-them"${mon.length ? '' : ' open'}><summary>Ô vận, kình và cách tu</summary>${tam.innerHTML}</details></div></div>`;
  };
  T.gan = function (nt) {
    gan0.apply(this, arguments);
    nt.querySelectorAll('[data-kn]').forEach(b => b.onclick = () => { st.chon = b.dataset.kn; U.ngan.ve(); });
    nt.querySelectorAll('[data-kl]').forEach(b => b.onclick = () => { st.loc = b.dataset.kl; U.ngan.ve(); });
  };
})();
