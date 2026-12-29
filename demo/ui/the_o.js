/* Thẻ thông tin ô bản đồ (the_gioi/194 U1): rê chuột vào ô thì hiện đất, tài nguyên, thú, người, tâm lực đi tới. Chỉ chuột; chạm thì vẫn dùng bảng góc trái.
   Chỉ nói điều người chơi đã biết: cùng điều kiện với bảng khi bấm chọn ô. Tắt: ?the=0. */
(function () {
  'use strict';
  const BDO = window.BDO, U = window.UI, OBD = window.OBD;
  if (!BDO || !BDO.oTai || /[?&]the=0(&|$)/.test(location.search)) return;
  const esc = U.esc, t = (k, b) => LOI.t('o.the.' + k, b), THE = window.THE = { CF: { cho: 160 } };

  const css = document.createElement('style');
  css.textContent = `#u-odo .ro{position:absolute;pointer-events:none;border:2px solid #fff6dc;box-shadow:0 0 0 1px #3a2a14,0 0 10px rgba(255,240,190,.8);border-radius:3px;box-sizing:border-box}
#u-odo .to{position:absolute;pointer-events:none;width:270px;padding:0 0 8px;background:linear-gradient(#f8f0da,#eee0bd);border:2px solid #4a3820;border-radius:6px;box-shadow:0 6px 18px rgba(20,14,6,.45);font-size:14px;line-height:1.4;color:#2a2016;z-index:2}
#u-odo .to h5{margin:0;padding:6px 12px;background:#322619;color:#f8ecc8;font-size:17px;border-radius:3px 3px 0 0;letter-spacing:.02em}
#u-odo .to .dat{padding:4px 12px;font-size:13px;color:#6a593e;border-bottom:1px solid #4a382044}
#u-odo .to section{padding:5px 12px 0}#u-odo .to h6{margin:0 0 2px;font-size:12px;font-weight:700;color:#8a2a18}
#u-odo .to p{margin:1px 0}#u-odo .to .canh{color:#a02a2a}
#u-odo .to .mon{display:flex;flex-wrap:wrap;gap:4px}#u-odo .to .mon span{width:58px;text-align:center;font-size:11px;line-height:1.2}
#u-odo .to .mon img{width:40px;height:40px;display:block;margin:0 auto;background:#fffaec;border:1px solid #4a382066;border-radius:6px;object-fit:contain}
#u-odo .to .mon .quy img{border-color:#b8860b;box-shadow:0 0 6px #d8a62088}
#u-odo .to .di{margin-top:6px;padding:5px 12px 0;border-top:1px solid #4a382044;font-weight:700}`;
  document.head.appendChild(css);
  const lop = document.querySelector('#u-odo .l'), cv = lop.querySelector('canvas');
  const ro = document.createElement('div'); ro.className = 'ro'; ro.hidden = true;
  const the = document.createElement('div'); the.className = 'to'; the.hidden = true;
  lop.append(ro, the);

  const muc = (ten, than) => (than ? `<section><h6>${esc(t(ten))}</h6>${than}</section>` : '');
  const dong = (d, canh) => `<p class="${canh ? 'canh' : ''}">${esc(d)}</p>`;
  const oMon = (id, quy, chu) => { const ten = TN.nl[id].t, i = window.GDN && GDN.iconVat && GDN.iconVat(ten); return `<span class="${quy ? 'quy' : ''}">${i ? `<img src="${i}" alt="" onerror="this.remove()">` : ''}${esc(ten)}${chu ? `<br>${esc(chu)}` : ''}</span>`; };

  function noiDung(o) {
    const L = DIO.lop(), id = DIO.nutO(o), biet = id && (SM.tt(id) >= 2 || id === S.node), x = window.OCH && OCH.tai1(o), co = x && OCH.thay(x);
    const ten = !L[o] && !biet && !co ? LOI.t('o.ui.chua_biet') : co ? OCH.ten(x) : biet ? NODE[id].ten : id && L[o] ? LOI.t('o.ui.noi_la') : LOI.t('o.dia.' + OBD.dia(o).id);
    const dat = [];
    if (biet && NODE[id].loai) dat.push(NODE[id].loai);
    if (L[o]) { dat.push(LOI.t('o.dia.' + OBD.dia(o).id)); if (OBD.dia(o).nuoc) dat.push(LOI.t('o.ui.nuoc')); const l = OBD.loai(o); if (l) dat.push(LOI.t('o.ui.tren', { duong: DG.TEN[l] })); }
    let h = `<h5>${esc(ten)}</h5>` + (dat.length ? `<div class="dat">${esc(dat.join(' · '))}</div>` : '');
    if (co) {
      const d = x.v, bai = window.BAI && BAI.co(d);
      if (bai) {
        const quy = BAI.quy(d), thuong = BAI.mon(d).filter(([m]) => !['hiem', 'ky_tran'].includes(TN.nl[m].h)).sort((a, b) => b[1] - a[1]).slice(0, 4);
        h += muc('tai_nguyen', dong(LOI.t('bai.ton', { con: BAI.tonMon(d) })) + `<div class="mon">${quy.slice(0, 4).map(q => oMon(q.id, true, t('con', { con: q.con }))).join('')}${thuong.map(([m]) => oMon(m)).join('')}</div>`);
        const n = BAI.nguy(d) - 0.5; h += muc('nguy', dong(t('nguy.' + (n > 0.55 ? 2 : n > 0.2 ? 1 : 0)), n > 0.55));
        h += muc('chu', OCH.moTa(x).slice(1, 2).map(z => dong(z.t, z.canh)).join(''));
      } else h += muc('o_day', OCH.moTa(x).map(z => dong(z.t, z.canh)).join(''));
    }
    if (L[o] && window.DHN) h += muc('duong', DHN.chu(o).map(z => dong(z.t, z.canh)).join(''));
    if (window.TGO) {
      const thu = TGO.chuThu(o); h += muc('thu', thu ? dong(thu, true) : '');
      const ng = TGO.o(o); h += muc('nguoi', ng.slice(0, 3).map(p => dong(TGO.chu(p))).join('') + (ng.length > 3 ? dong(LOI.t('tgo.con', { n: ng.length - 3 })) : ''));
    }
    const day = DIO.o();
    if (o === day) h += `<div class="di">${esc(t('dang_o'))}</div>`;
    else { const kh = DIO.tim(o); h += `<div class="di${kh && kh.buoc ? '' : ' canh'}">${esc(kh && kh.buoc ? t('di', { buoc: kh.buoc.length, can: Math.max(1, Math.round(TH.chi(kh.gio))), con: Math.floor(S.tam) }) : LOI.t('o.dung.khong_duong'))}</div>`; }
    return h;
  }

  let o0 = -1, hen = 0;
  const an = THE.an = () => { o0 = -1; clearTimeout(hen); ro.hidden = the.hidden = true; };
  THE.hien = (o, x, y) => {
    const [a, b, s] = BDO.khung(o);
    Object.assign(ro.style, { left: a - s / 2 + 'px', top: b - s / 2 + 'px', width: s + 'px', height: s + 'px' }); ro.hidden = false;
    the.innerHTML = noiDung(o); the.hidden = false; the.style.left = the.style.top = '0px';
    const w = cv.clientWidth, h = cv.clientHeight, W = the.offsetWidth, H = the.offsetHeight, du = x + 22 + W <= w;
    the.style.left = Math.max(4, du ? x + 22 : x - 22 - W) + 'px';
    the.style.top = Math.max(4, Math.min(h - H - 4, y - 30)) + 'px';
  };
  cv.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons) return an();
    const [x, y] = BDO.diem(e), o = BDO.oTai(x, y);
    if (o === o0) return;
    an(); if (o < 0) return; o0 = o;
    hen = setTimeout(() => { if (BDO.dangMo() && o0 === o) THE.hien(o, x, y); }, THE.CF.cho);
  });
  for (const k of ['pointerleave', 'pointerdown', 'wheel']) cv.addEventListener(k, an, { passive: true });
  window.addEventListener('keydown', an, true);
})();
