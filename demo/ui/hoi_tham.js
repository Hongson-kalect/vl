/* Người đứng quầy ở một địa điểm (ai, biết gì: hoi_tin.js) (góc phải dưới, thay chỗ hàng nút HUD: nửa người sát đáy, lời thoại bên trái, nút hỏi đè chân hình).
   «Hỏi thăm»: danh sách câu ở trên đầu; chọn một câu thì danh sách ẩn, đáp từng phần («Tiếp»), «Xong» thì quay lại danh sách.
   Nơi có người trông là người thật (he/cap_noi.js) thì hiện chân dung người đó, thêm nút «Tương tác» mở menu người; nơi «của bạn» không có ai đứng.
   Không có người trông thì dùng người vẽ sẵn: không phải NPC của thế giới, không chỉ số, không tên riêng. Hỏi không tốn bạc, tinh lực.
   Câu chữ ở the_gioi/du_lieu/loi/vi/hoi_tham.json; số và tên món đọc từ dữ liệu đang chạy, không chép tay. File này chỉ ĐỌC, không đổi thế giới. */
(function () {
  'use strict';
  if (!window.LOI || !window.HOITIN || /[?&](gd|pho)=cu/.test(location.search) || /[?&]hoi=0(&|$)/.test(location.search)) return;
  const U = window.UI, esc = (U && U.esc) || (s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'));
  const t = (k, b) => LOI.t('ht.' + k, b), HINH = 'xem/npc_quay/';
  const st = { nut: '', noi: '', mo: false, q: '' }, hoi = k => HOITIN.hoi(k);

  // cả người (đầu tới gối) của người thật, lấy từ bộ ghép lớp; vẽ xong mới đặt vào, đổi người giữa chừng thì bỏ
  const than = new Map();
  async function veThan(p) {
    $('.hinh').innerHTML = '';
    if (!p.cd && window.NpcCD) NpcCD.gan(p);
    const k = p.id + '|' + JSON.stringify(p.cd && p.cd.spec);
    if (!than.has(k)) than.set(k, (await Ghep2.ve(p, 'toan')).toDataURL('image/webp', 0.9));
    if (chu === p) $('.hinh').innerHTML = `<img src="${than.get(k)}" alt="" draggable="false">`;
  }

  // khung riêng ngoài #gdpho: lớp phủ phải che được cả các nút góc màn, và không mất khi phố vẽ lại
  const R = document.createElement('div'); R.id = 'hoi-tham'; R.hidden = true;
  R.innerHTML = '<div class="phu"></div><aside class="ds" aria-label="Chuyện muốn hỏi"></aside><div class="nguoi"><div class="loi"></div><div class="than"><div class="hinh"></div><div class="nut"><button class="hoi gap" data-hoi="gap"></button><button class="hoi" data-hoi="mo"></button></div></div></div>';
  document.getElementById('u-khung').appendChild(R);
  const $ = c => R.querySelector(c);
  let ai = '', chu = null;   // chu = người thật đang trông nơi này (he/cap_noi.js: ND.o), không có thì người đứng quầy vẽ sẵn
  const trong = q => { const o = window.ND && ND.o(S.node, q.d.id), p = o && o.ng != null ? NPCS[o.ng] : null; return p && !p.chet && !p.dead && p.node === S.node ? p : null; };
  // câu trả lời dài thì cắt ở cuối câu / dấu «;», gom lại thành từng phần vừa khung
  const chia = (s, dai) => {
    const r = [];
    s.split(/(?<=[.!?;])\s+/).forEach(c => { if (r.length && (r[r.length - 1] + ' ' + c).length <= dai) r[r.length - 1] += ' ' + c; else r.push(c); });
    return r;
  };
  // ba trạng thái: chào · hỏi (lời «cần hỏi gì» + danh sách) · đáp (danh sách ẩn, từng phần, «Tiếp» rồi «Xong»)
  function ve() {
    let than;
    if (st.q) {
      const x = st.tl, n = x.phan.length, cuoi = st.i >= n - 1;
      than = `<p><em>${esc(x.q)}</em>${esc(x.phan[st.i])}</p><div class="chan">${n > 1 ? `<i>${st.i + 1}/${n}</i>` : ''}<button data-hoi="${cuoi ? 'xong' : 'tiep'}">${esc(t(cuoi ? 'xong' : 'tiep'))}</button></div>`;
    } else than = `<p>${esc(st.mo ? t('moi_hoi') : LOI.t('ht.' + ai + '.chao'))}</p>`;
    const vai = LOI.t('ht.' + ai + '.ten');
    $('.loi').innerHTML = `<b>${esc(chu ? chu.ten + ' · ' + vai.toLowerCase() : vai)}</b>${than}`;
    R.classList.toggle('mo', st.mo); R.classList.toggle('dap', !!st.q); $('.ds').inert = !st.mo || !!st.q;
  }
  // một danh sách: chuyện chung ở trên, chuyện vùng ở dưới
  function veDs() {
    $('.ds').innerHTML = `<div class="cuon">${HOITIN.ds(ai).map(([k, chu]) => `<button data-hoi="${k}">${esc(chu)}</button>`).join('')}</div>`;
  }
  const dong = () => { st.mo = false; st.q = ''; ve(); };
  const hep = () => matchMedia('(max-height:500px)').matches;
  R.onclick = e => {
    e.stopPropagation();
    if (e.target.closest('.phu')) return dong();
    const b = e.target.closest('button[data-hoi]'); if (!b) return; const k = b.dataset.hoi;
    if (k === 'gap') { const id = chu.id; dong(); return (window.XEMNG ? XEMNG.mo(id) : GDPHO.gap(id)); }
    if (k === 'mo') { st.mo = true; st.q = ''; veDs(); }
    else if (k === 'tiep') st.i++;
    else if (k === 'xong') st.q = '';
    else { const x = hoi(k); st.q = k; st.i = 0; st.tl = { q: x.q, phan: chia(x.a, hep() ? 130 : 170) }; }
    ve();
  };
  addEventListener('keydown', e => { if (e.key === 'Escape' && st.mo && !R.hidden) { e.stopPropagation(); dong(); } }, true);
  const kh = document.getElementById('u-khung');
  new MutationObserver(() => { if (st.mo && kh.querySelector(':scope>:is(#u-ngan,#u-hoi,#u-bando,#u-nguoi,#u-pop).mo')) dong(); }).observe(kh, { attributes: true, attributeFilter: ['class'], subtree: true });
  window.HOITHAM = {
    // phố gọi mỗi lần vẽ lại; q = nơi đang mở bảng (null là đóng)
    dat(q) {
      const co = q && !q.ho && !q.khoa && q.d && !/của bạn/i.test(q.ten), nguoi = co ? trong(q) : null;
      // võ quán đã có người thật đứng đầu nên không vẽ sẵn ai; có người trông thì mới hỏi được
      const moi = co && (HOITIN.ai(q.d) || (nguoi && /^vo_quan/.test(q.id) ? 'giao_dau' : ''));
      if (!moi) { st.noi = ''; R.hidden = true; R.classList.remove('mo'); return; }
      const doi = st.nut !== S.node || st.noi !== q.id || R.hidden || ai !== moi || chu !== nguoi;
      if (doi) {
        Object.assign(st, { nut: S.node, noi: q.id, mo: false, q: '' }); ai = moi; chu = nguoi;
        if (chu && window.Ghep2) veThan(chu); else $('.hinh').innerHTML = `<img src="${HINH}${ai}.webp" alt="" draggable="false">`;
        $('.gap').hidden = !chu; $('.gap').textContent = t('tuong_tac');
        $('[data-hoi="mo"]').textContent = t('nut');
      }
      R.hidden = false; ve();
    }
  };
})();
