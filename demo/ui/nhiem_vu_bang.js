/* Bảng «Nhiệm vụ» trên bản đồ (the_gioi/194 U3; người dùng 2026-12-28: như Quỷ Cốc Bát Hoang).
   Việc chính tự có: đột phá nấc kế. Việc khác gom từ thứ đang có: nợ tiền trang, việc đã nhận ở bảng treo. Chọn một việc thì chỉ đường trên bản đồ và ghi đường ngay trong bảng.
   Không thêm cơ chế: chỉ đọc. Tắt: ?nvb=0. */
(function () {
  'use strict';
  const U = window.UI, BDO = window.BDO;
  if (!U || !BDO || !window.LOI || !window.DIO || /[?&]nvb=0(&|$)/.test(location.search)) return;
  const t = (k, b) => LOI.t('nv.bang.' + k, b), esc = U.esc, NVU = window.NHIEMVU = {};

  const css = document.createElement('style');
  css.textContent = `#u-nvu{position:absolute;left:8px;top:72px;width:232px;max-height:calc(100% - 200px);overflow:auto;z-index:19;font-size:13px;line-height:1.35;color:#2a2016;background:linear-gradient(#f8f0daf2,#eee0bdf2);border:2px solid #4a3820;border-radius:6px;box-shadow:0 4px 12px rgba(20,14,6,.35);scrollbar-width:none}
#u-nvu h4{margin:0;padding:5px 10px;background:#322619;color:#f8ecc8;font-size:15px;cursor:pointer;display:flex;justify-content:space-between}
#u-nvu button{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:none;border:0;border-top:1px solid #4a382033;padding:6px 10px;cursor:pointer}
#u-nvu button:hover{background:#fffaec}#u-nvu button.on{background:#fff4d2;box-shadow:inset 3px 0 0 var(--son,#8f2a19)}
#u-nvu button b{display:block;font-size:14px}#u-nvu button.chinh b{color:#8a2a18}
#u-nvu i{display:block;font-style:normal;color:#5b4c36}#u-nvu i.canh{color:#a02a2a}#u-nvu i.duong{color:#1f5f93;font-weight:700}`;
  document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'u-nvu'; el.hidden = true; U.el.khung.appendChild(el);

  const tenNoi = id => (window.SM && SM.tt(id) >= 1) || id === S.node ? NODE[id].ten : LOI.t('o.ui.noi_la');
  const gan = ds => ds.slice().sort((a, b) => OBD.xa(a.o, DIO.o()) - OBD.xa(b.o, DIO.o()))[0];
  const noiDich = id => (id && DIO.nut(id) != null ? { nut: id, o: DIO.nut(id) } : null);

  // việc chính: đột phá nấc kế
  function dotPha() {
    if (!window.TUH || S.nac >= 19 || !S.th) return null;
    const x = TUH.trang(), dong = [];
    x.ds.forEach(k => dong.push({ t: t('thanh', { ten: (window.NV && NV.TEN_TC[k]) || k, so: Math.min(100, Math.floor(x.tien[k] || 0)), can: Math.floor(x.nguong) }), ok: (x.tien[k] || 0) >= x.nguong }));
    if (x.quan && !TUH.duDieuKien()) dong.push({ t: t('can.' + S.nac), canh: true });
    else if (x.quan && x.day) dong.push({ t: t(x.banBo ? 'ban_bo' : 'pha_quan') });
    return { id: 'dp', chinh: true, ten: t('dot_pha', { canh: window.CG ? CG.nhan(S.nac + 1) : S.nac + 1 }), dong: dong.filter(z => !z.ok).slice(0, 3), mo: 'dao_tu' };
  }
  function no() {
    const v = S.vayT; if (!v || !window.TTR) return null;
    const con = Math.max(0, TTR.CF.han - (TH.idx() - v.t)), n = Math.ceil(v.no);
    const ds = Object.keys(NODE).filter(id => TTR.co(id) && (SM.tt(id) >= 1 || id === S.node) && DIO.nut(id) != null).map(id => ({ nut: id, o: DIO.nut(id) }));
    return { id: 'no', ten: t('no', { so: n }), dong: [{ t: t('han', { con }), canh: con <= 3 }, { t: t('co_bac', { co: Math.floor(S.bac), n }), canh: S.bac < n }], dich: gan(ds) };
  }
  function viecBang() {
    if (!window.NVB || !S.nv) return [];
    return NVB.dang().map(m => {
      const dong = []; let dich = null;
      if (m.han < Infinity) { const con = Math.max(0, Math.ceil((m.han - S.ngay) / 30)); dong.push({ t: t('han', { con }), canh: con <= 1 }); }
      if (m.tt === 'xong' || NVB.duGom(m)) { dong.push({ t: t('ve_tra', { noi: tenNoi(m.node) }) }); dich = noiDich(m.node); }
      else if (m.loai === 'yeu_thu') { dong.push({ t: t('don_o') }); dich = noiDich(m.vy); }
      else if (m.loai === 'bat') { const p = NPCS[m.muc]; dong.push({ t: t('o_noi', { noi: m.noi || '?' }) }); const id = p && Object.keys(NODE).find(k => NODE[k].ten === m.noi); dich = noiDich(id); }
      else {
        dong.push({ t: t('gom', { mon: m.nl, co: window.LO ? LO.dem(m.nl, S.tui[m.nl] || 0) : S.tui[m.nl] || 0, so: window.LO ? m.so * LO.so(m.nl) : m.so }) });
        const nl = window.TN && Object.keys(TN.nl).find(k => TN.nl[k].t === m.nl);
        if (nl && window.BAI && window.OCH) dich = gan(OCH.ds().filter(x => OCH.thay(x) && BAI.co(x.v) && BAI.mon(x.v).some(z => z[0] === nl)));
        if (!dich) dong.push({ t: t('chua_biet_cho') });
      }
      return { id: 'nv:' + m.id, ten: m.ten, dong, dich };
    });
  }
  NVU.ds = () => [dotPha(), no()].concat(viecBang()).filter(Boolean);

  // đường tới đích của việc đang theo
  function duong(v) {
    if (!v.dich) return '';
    if (v.dich.o === DIO.o()) return t('toi_noi');
    const kh = DIO.tim(v.dich.o);
    return kh && kh.buoc ? LOI.t('o.the.di', { buoc: kh.buoc.length, can: Math.max(1, Math.round(TH.chi(kh.gio))), con: Math.floor(S.tam) }) : LOI.t('o.dung.khong_duong');
  }
  const anDi = () => !S.node || !S.hero || S.chet || S.ay || S.cong || S.dang || U.st.ngan || U.st.bando || !!document.querySelector('#st_go') || !BDO.dangMo();   // trong nơi thì ẩn: che thẻ của nơi đó
  NVU.ve = () => {
    if (anDi()) { el.hidden = true; return; }
    const ds = NVU.ds(); el.hidden = !ds.length; if (el.hidden) return;
    const h = `<h4 data-thu="1"><span>${esc(t('tieu_de'))}</span><span>${S.nvThu ? '▸' : '▾'} ${ds.length}</span></h4>`;
    const than = S.nvThu ? '' : ds.map(v => {
      const theo = S.theoNv === v.id, d = theo ? duong(v) : '';
      return `<button data-nv="${v.id}" class="${v.chinh ? 'chinh ' : ''}${theo ? 'on' : ''}"><b>${esc(v.ten)}</b>${v.dong.map(z => `<i class="${z.canh ? 'canh' : ''}">${esc(z.t)}</i>`).join('')}${d ? `<i class="duong">${esc(d)}</i>` : ''}</button>`;
    }).join('');
    if (el._h !== h + than) { el._h = h + than; el.innerHTML = el._h; }
  };
  NVU.chon = id => {
    const v = NVU.ds().find(z => z.id === id); if (!v) return;
    S.theoNv = id;
    if (v.mo) { U.st.tabHs = v.mo; U.mo('hs'); }
    else if (v.dich) { if (v.dich.nut) BDO.mo(v.dich.nut); else { BDO.mo(); BDO.chon(v.dich.o); } }
    NVU.ve();
  };
  el.addEventListener('click', e => {
    e.stopPropagation();
    if (e.target.closest('[data-thu]')) { S.nvThu = !S.nvThu; NVU.ve(); return; }
    const b = e.target.closest('[data-nv]'); if (b) NVU.chon(b.dataset.nv);
  });
  // vẽ lại sau mỗi lần màn đổi
  const moc = (o, k) => { const f = o && o[k]; if (!f) return; o[k] = function () { const r = f.apply(this, arguments); try { NVU.ve(); } catch (e) { console.error('nhiem_vu_bang', e); } return r; }; };
  moc(U, 've'); moc(U.ngan, 'mo'); moc(U.ngan, 'dong'); moc(U.ngan, 've'); moc(BDO, 've'); moc(BDO, 'mo');
})();
