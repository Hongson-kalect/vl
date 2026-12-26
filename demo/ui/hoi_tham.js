/* Người đón khách ở một địa điểm (góc phải dưới, thay chỗ hàng nút HUD: thoại trên đầu, nút hỏi dưới thân) và bảng «Hỏi thăm».
   Người này không phải NPC của thế giới: không chỉ số, không tên riêng, chỉ để hỏi đáp. Hỏi không tốn bạc, tinh lực.
   Câu chữ ở the_gioi/du_lieu/loi/vi/hoi_tham.json; số và tên món đọc từ dữ liệu đang chạy, không chép tay. File này chỉ ĐỌC, không đổi thế giới. */
(function () {
  'use strict';
  if (!window.LOI || /[?&](gd|pho)=cu/.test(location.search) || /[?&]hoi=0(&|$)/.test(location.search)) return;
  const U = window.UI, esc = (U && U.esc) || (s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'));
  // loại địa điểm -> người đón khách (thử trước ở khách điếm)
  const AI = [[/^quan_tro/, 'tieu_nhi']];
  const t = (k, b) => LOI.t('ht.' + k, b);
  const st = { nut: '', noi: '', mo: false, q: '' };

  const tenNac = n => (window.CG ? CG.nhan(n) : 'nấc ' + n);
  const noi = id => (NODE[id] || {}).ten || id;
  const quanh = () => [S.node, ...Object.keys(ADJ[S.node] || {})];
  // dải nấc của vùng; không có dữ liệu vùng thì lấy đại cảnh giới của người hỏi
  const daiVung = () => {
    const d = window.DN && DN.cua(S.node); if (d) return d;
    const x = window.TUH && TUH.CF.dai.find(y => S.nac >= y.tu && S.nac <= y.toi); return x ? [x.tu, x.toi] : [S.nac, S.nac];
  };
  // đại cảnh giới đem ra trả lời: của người hỏi nếu vùng có dải đó, không thì dải thấp nhất của vùng
  const chang = () => {
    if (!window.TUH) return null; const [a, b] = daiVung(), D = TUH.CF.dai;
    const cua = n => D.find(y => n >= y.tu && n <= y.toi);
    return (S.nac >= a && S.nac <= b && cua(S.nac)) || cua(Math.max(2, a)) || cua(S.nac) || D[0];
  };
  const thanhCua = c => Object.keys((TUH.CF.chang.find(x => c.toi <= x[0]) || TUH.CF.chang[TUH.CF.chang.length - 1])[1]);
  // món có quanh đây: id nguyên liệu -> tên nơi gần nhất
  const sanVat = () => {
    const r = new Map(); if (!window.TN) return r;
    quanh().forEach(n => TN.diem.forEach(d => { if (d.n === n) (d.nl || []).forEach(([id]) => { if (!r.has(id)) r.set(id, noi(n)); }); }));
    return r;
  };
  const tenNl = id => ((TN.nl || {})[id] || {}).t || id;

  const VUNG = [
    ['suc', () => { const [a, b] = daiVung(); return t('a.suc', { thap: tenNac(a), cao: tenNac(b) }); }],
    ['luyen', () => {
      const c = chang(); if (!c) return t('khong_ro');
      const ds = window.CTU && CTU.DS ? CTU.DS.filter(x => x.nac[0] <= c.toi && x.nac[1] >= c.tu).map(x => LOI.t(x.ten).toLowerCase()) : [];
      return t('a.luyen', { chang: c.ten, thanh: thanhCua(c).join(', '), cach: ds.length ? t('a.luyen_cach', { ds: ds.join(', ') }) : t('a.luyen_so') });
    }, () => ({ chang: (chang() || {}).ten || '' })],
    ['nguyen', () => {
      const c = chang(); if (!c) return t('khong_ro');
      const vat = thanhCua(c).map(th => { const v = (TUH.CF.vat[th] || [])[0]; if (!v) return ''; const ten = Array.isArray(v) ? v[0] : v; return t('a.nguyen_mot', { thanh: th, ten, noi: TUH.nguon(ten) }); }).filter(Boolean);
      const gan = [...sanVat()].slice(0, 6).map(([id, n]) => tenNl(id) + ' (' + n + ')');
      return (vat.length ? t('a.nguyen', { vat: vat.join('; ') }) + ' ' : '') + (gan.length ? t('a.nguyen_gan', { ds: gan.join(', ') }) : t('a.nguyen_trong'));
    }],
    ['can', () => {
      const c = chang(), V = window.DATA_HE && DATA_HE.vat_tu_hanh; if (!c || !V || !window.TN) return t('khong_ro');
      const x = V.can_cot.find(y => y.dai === TUH.CF.dai.indexOf(c) + 1); if (!x) return t('khong_ro');
      const S_ = sanVat(), gan = x.nl.filter(id => S_.has(id)).map(id => t('a.can_noi', { ten: tenNl(id), noi: S_.get(id) }));
      return t('a.can', { chang: c.ten, dan: x.ten, nl: x.nl.map(tenNl).join(', '), phu: x.phu.join(', ') }) + ' ' + (gan.length ? t('a.can_gan', { ds: gan.join(', ') }) : t('a.can_xa'));
    }],
    ['ket', () => {
      const c = chang(); let r = t('a.ket');
      if (c && S.nac >= c.tu && S.nac <= c.toi) r += ' ' + t('a.ket_ban', { ds: thanhCua(c).map(th => t('a.ket_mot', { thanh: th, pt: Math.round(TUH.binhCanh(th)) })).join(', ') });
      return r;
    }],
    ['thu', () => {
      if (!window.DSAN) return t('khong_ro');
      const Y = DSAN.dan(), gan = quanh(), ds = Object.keys(Y).map(k => k.split('|')).filter(([n, l]) => gan.includes(n) && Y[n + '|' + l][0] > 0)
        .sort((a, b) => gan.indexOf(a[0]) - gan.indexOf(b[0])).slice(0, 5).map(([n, l]) => t('a.thu_mot', { loai: l, noi: noi(n), nac: tenNac(DSAN.nacYt(n, l)) }));
      return ds.length ? t('a.thu', { ds: ds.join('; ') }) : t('a.thu_trong');
    }],
    ['the_luc', () => {
      const n = NODE[S.node], ds = (n.the_luc || []).map(k => FACT(k)), chu = (n.chu_nut || []).join(', ') || t('khong_ai');
      return ds.length ? t('a.the_luc', { chu, ds: ds.join(', ') }) : t('a.the_luc_trong');
    }]
  ];
  const CHUNG = ['can', 'ket', 'bac', 'manh', 'cp', 'thu', 'suc', 'thuong', 'bac_kiem'];
  const hoi = k => {
    const [nhom, id] = k.split(':');
    try {
      if (nhom === 'v') { const m = VUNG.find(x => x[0] === id); return { q: t('q.' + id, m[2] ? m[2]() : undefined), a: m[1]() }; }
      return { q: t('c.' + id), a: t('c.' + id + '_a', id === 'bac' && window.TUH ? { ds: TUH.CF.dai.map(d => d.ten).join(', ') } : undefined) };
    } catch (e) { console.error('hoi_tham', k, e); return { q: '', a: t('khong_ro') }; }
  };

  const loai = id => (AI.find(a => a[0].test(id)) || [])[1];
  function trong(ai) {
    const tl = st.q ? hoi(st.q) : null;
    const loi = tl ? `<em>${esc(tl.q)}</em>${esc(tl.a)}` : esc(st.mo ? t('moi_hoi') : LOI.t('ht.' + ai + '.chao'));
    const nut = (k, chu) => `<button data-hoi="${k}">${esc(chu)}</button>`;
    // thoại (và danh sách câu hỏi) ở trên đầu, nút ở dưới thân
    const ds = st.mo && !st.q ? `<div class="ds"><h4>${esc(t('nhom.vung'))}</h4>${VUNG.map(([id, , b]) => nut('v:' + id, t('q.' + id, b ? b() : undefined))).join('')}<h4>${esc(t('nhom.chung'))}</h4>${CHUNG.map(id => nut('c:' + id, t('c.' + id))).join('')}</div>` : '';
    const [k, chu] = !st.mo ? ['mo', t('nut')] : st.q ? ['lui', t('lui')] : ['thoi', t('thoi')];
    const x = st.q ? `<button class="thoi" data-hoi="thoi">${esc(t('thoi'))}</button>` : '';
    const p = { id: 'don_' + ai, ten: LOI.t('ht.' + ai + '.ten'), cv: 'tiểu nhị', gioi: 'nam', tuoi: 'lon', coDinh: true };
    return `<div class="hop"><b>${esc(p.ten)}</b>${x}<p>${loi}</p>${ds}</div><div class="hinh">${window.cdFull ? cdFull(p) : ''}</div><button class="chinh" data-hoi="${k}">${esc(chu)}</button>`;
  }
  window.HOITHAM = {
    // gọi mỗi lần bảng phố vẽ lại; q = nơi đang mở (null là đóng)
    html(q) {
      const ai = q && !q.ho && !q.khoa && loai(q.id);
      if (!ai) { st.noi = ''; return ''; }
      if (st.nut !== S.node || st.noi !== q.id) Object.assign(st, { nut: S.node, noi: q.id, mo: false, q: '' });
      return `<aside class="don${st.mo ? ' mo' : ''}" data-ai="${ai}">${trong(ai)}</aside>`;
    },
    gan(E) {
      const A = E.querySelector('.don'); if (!A) return;
      A.onclick = e => {
        e.stopPropagation();   // bấm trong khung này không tính là «bấm ra ngoài»
        const b = e.target.closest('button[data-hoi]'); if (!b) return; const k = b.dataset.hoi;
        if (k === 'mo') st.mo = true; else if (k === 'lui') st.q = ''; else if (k === 'thoi') { st.mo = false; st.q = ''; } else st.q = k;
        A.classList.toggle('mo', st.mo);
        // thay thoại và nút, giữ hình để khỏi nháy
        const M = new DOMParser().parseFromString(trong(A.dataset.ai), 'text/html');
        ['.hop', '.chinh'].forEach(c => { A.querySelector(c).outerHTML = M.querySelector(c).outerHTML; });
      };
    }
  };
})();
