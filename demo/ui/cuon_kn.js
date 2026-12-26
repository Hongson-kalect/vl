/* Màn Công pháp (giao diện mới): giữa người ngồi thiền là ô võ kĩ; mở tab nào thì quanh người chỉ hiện các ô của tab đó (số ô theo đại cảnh giới).
   Bên phải là kệ môn đã học của tab; bấm một môn hoặc một ô thì bật popup. Không viết lại cơ chế: lấy HTML của U.them.kn (he_ui.js) rồi sắp lại,
   nên nút vận / chú tâm / bình cảnh vẫn chạy mã cũ. */
(function () {
  const U = window.UI, T = U && U.them && U.them.kn;
  if (!T || !window.KN || !window.MK || !window.UI_MOI || !document.documentElement.classList.contains('gd')) return;
  const esc = U.esc, ic = n => `xem/truyen/ic_${n}.webp`, st = { tab: 'vo_ki', mo: '' };
  const TAB = [['vo_ki', 'Võ kĩ'], ['ngoai_cong', 'Ngoại công'], ['cong_phap', 'Công pháp'], ['tam_phap', 'Tâm pháp']];
  const hinh = k => ic(k.loai === 'tam_phap' ? 'tinh_than' : k.loai === 'cong_phap' ? 'cong_phap' : ['quyen', 'gay', 'kiem', 'dao', 'thuong', 'chuy'].includes(k.binh_khi) ? k.binh_khi : 'quyen');
  const ve0 = T.ve, gan0 = T.gan;
  T.ve = function () {
    const tam = document.createElement('div'); tam.innerHTML = ve0.apply(this, arguments);
    // từng môn: khối chứa nút «Vận»; phần còn lại (đang lĩnh hội, ghi chú ô và cách tu) dồn vào popup «Thêm»
    const mon = [...tam.querySelectorAll('[data-kv]')].map(b => ({ id: b.dataset.kv, el: b.closest('.row').parentElement }));
    mon.forEach(m => m.el.remove()); tam.querySelectorAll('h3').forEach(h => { if (/^(Võ kĩ|Công pháp|Tâm pháp) \(/.test(h.textContent)) h.remove(); });
    const mk = window.MK, max = mk.cur().o, th = KN.thucHai(), van = S.kn_van.filter(id => KN.get(id));
    const nhom = id => mk.nhom(KN.get(id)), cua = k => van.filter(id => nhom(id) === k);
    const o = (id, ten, kieu, style) => { const k = id && KN.get(id); return `<button class="kn-o ${kieu}${k ? '' : ' trong'}" style="${style}"${k ? ` data-kn="${id}"` : ''} title="${esc(k ? k.ten : ten + ': trống')}">${k ? `<img src="${hinh(k)}" alt="">` : ''}<span>${esc(k ? k.ten : ten)}</span></button>`; };
    const tenTab = TAB.find(t => t[0] === st.tab)[1], n = st.tab === 'vo_ki' ? 0 : Math.max(max[st.tab] || 0, cua(st.tab).length);
    const vong = Array.from({ length: n }, (_, i) => { const g = -Math.PI / 2 + i * 2 * Math.PI / n; return o(cua(st.tab)[i], tenTab, '', `left:${50 + 39 * Math.cos(g)}%;top:${48 + 39 * Math.sin(g)}%`); }).join('');
    const giua = o(cua('vo_ki')[0], 'Võ kĩ', 'giua', 'left:50%;top:48%');
    const ds = mon.filter(m => nhom(m.id) === st.tab);
    const the = ds.map(m => { const k = KN.get(m.id), s = S.kn[m.id]; return `<button class="kn-the" data-kn="${m.id}"><img src="${hinh(k)}" alt=""><span><b>${esc(k.ten)}</b><small>tầng ${s.tang}/${k.so_tang}</small></span>${S.kn_van.includes(m.id) ? '<i>vận</i>' : ''}</button>`; }).join('');
    let pop = '';
    const ct = st.mo && st.mo !== '+' && mon.find(m => m.id === st.mo);
    if (ct) {
      const k = KN.get(ct.id), s = S.kn[ct.id], d = ct.el.cloneNode(true), nut = d.querySelector(':scope>.row'); nut.remove();
      const dau = d.querySelector(':scope>span'), cd = [...d.querySelectorAll(':scope>.m')].find(x => /^Chủ động/.test(x.textContent));
      const lam = cd ? cd.textContent.replace(/^Chủ động:\s*/, '') : ''; if (cd) cd.remove();
      d.querySelector(':scope>b').remove(); if (dau) dau.remove();
      pop = `<div class="kn-pop"><div class="kn-hop kn-ct" role="dialog"><button class="kn-dong" data-kx aria-label="Đóng">✕</button>
        <div class="kn-dau"><img src="${hinh(k)}" alt=""><span><b>${esc(k.ten)}</b>${dau ? dau.outerHTML : ''}</span></div>
        <div class="kn-tang"><i style="width:${s.tang < k.so_tang ? Math.round(s.td) : 100}%"></i><span>Tầng ${s.tang}/${k.so_tang}</span></div>
        ${lam ? `<p class="kn-lam">${esc(lam)}</p>` : ''}${nut.outerHTML}<details><summary>Chi tiết</summary>${d.innerHTML}</details></div></div>`;
    } else if (st.mo === '+') pop = `<div class="kn-pop"><div class="kn-hop" role="dialog"><button class="kn-dong" data-kx aria-label="Đóng">✕</button>${tam.innerHTML}</div></div>`;
    const dem = k => mon.filter(m => nhom(m.id) === k).length;
    return `<div class="kn-man"><div class="kn-trai"><div class="kn-vong"><img class="kn-thien" src="ui/da/thien.webp" alt="">${vong}${giua}</div>
        <div class="kn-hai" title="Thức hải">Thức hải ${th.dung}/${th.max}</div>${st.tab !== 'vo_ki' && !n ? '<p class="kn-chua">Cảnh giới này chưa mở ô</p>' : ''}</div>
      <div class="kn-phai"><div class="kn-tab">${TAB.map(t => `<button data-kl="${t[0]}" class="${t[0] === st.tab ? 'on' : ''}">${t[1]}${dem(t[0]) ? `<i>${dem(t[0])}</i>` : ''}</button>`).join('')}</div>
        <div class="kn-ds">${the || '<p class="m">Chưa học môn nào.</p>'}</div><button class="kn-them" data-kx="+">Thêm</button></div>${pop}</div>`;
  };
  T.gan = function (nt) {
    gan0.apply(this, arguments);
    nt.querySelectorAll('[data-kn]').forEach(b => b.onclick = () => { st.mo = b.dataset.kn; U.ngan.ve(); });
    nt.querySelectorAll('[data-kl]').forEach(b => b.onclick = () => { st.tab = b.dataset.kl; U.ngan.ve(); });
    nt.querySelectorAll('[data-kx]').forEach(b => b.onclick = () => { st.mo = b.dataset.kx; U.ngan.ve(); });
    const p = nt.querySelector('.kn-pop'); if (p) p.addEventListener('click', e => { if (e.target === p) { st.mo = ''; U.ngan.ve(); } });
  };
  const dong0 = U.ngan.dong; U.ngan.dong = function () { st.mo = ''; return dong0.apply(this, arguments); };
})();
