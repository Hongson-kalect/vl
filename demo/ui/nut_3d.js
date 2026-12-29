/* Màn nút bằng 3D (the_gioi/204 C10). Bật: ?3d=1 (nhớ lại), tắt: ?3d=0. File này chỉ VẼ: danh sách nơi, việc, đường đi vẫn của gd_pho.js;
   hình nằm trong khung thanh_3d.html?nut=1 (tách riêng để không đụng tên biến của game). Bấm một nơi → GDPHO.chon(id) → bảng việc như cũ. */
(function () {
  'use strict';
  const q = /[?&]3d=([01])/.exec(location.search);
  if (q) try { localStorage.setItem('nut3d', q[1]); } catch (e) { }
  let bat = q ? q[1] === '1' : false;
  if (!q) try { bat = localStorage.getItem('nut3d') === '1'; } catch (e) { }
  if (!bat || !window.GDPHO) return;
  const G = document.getElementById('gdpho'), F = document.createElement('iframe');
  F.id = 'nut3d'; F.src = 'thanh_3d.html?nut=1'; F.hidden = true; G.parentNode.insertBefore(F, G);
  const css = document.createElement('style');
  css.textContent = '#nut-dat{position:absolute;left:50%;translate:-50% 0;bottom:16px;z-index:6;padding:9px 18px;border:1px solid #6b4a1e;border-radius:8px;background:#f7f1e0;font:700 14px Alegreya,serif;color:#2a2016;cursor:pointer}#nut-dat[hidden]{display:none}#xay3d{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:40;background:#e9dfc8}#xay3d[hidden]{display:none}#nut3d{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4}#nut3d[hidden]{display:none}html.gd3d #gdpho{background:none!important;pointer-events:none}html.gd3d #gdpho button,html.gd3d #gdpho .bang,html.gd3d #gdpho .mo-nen,html.gd3d #gdpho .dai,html.gd3d #gdpho .tabs{pointer-events:auto}html.gd3d #gdpho .nhin,html.gd3d #gdpho .mt{display:none}html.gd3d #gdpho .tabs{left:196px;right:auto;max-width:calc(100% - 330px);background:#f7f1e0e6;border-radius:8px;padding:3px 10px}';
  document.head.appendChild(css);
  // màn xây đất riêng: khung thứ hai, chỉ nạp khi mở
  let X = null, cho = null, dl = null;
  const nut = document.createElement('button'); nut.id = 'nut-dat'; nut.hidden = true; document.getElementById('u-khung').appendChild(nut);
  const moXay = () => { const W = X && X.contentWindow; if (dl && W && W.XAY3D) W.XAY3D.mo(dl); };
  nut.onclick = () => {
    dl = window.DATR && DATR.mo(); UI.ve(); if (!dl) return;
    if (!X) { X = document.createElement('iframe'); X.id = 'xay3d'; X.src = 'thanh_3d.html?xay=1'; G.parentNode.appendChild(X); }
    X.hidden = false; moXay();
  };
  const gui = () => { const W = F.contentWindow; if (cho && W && W.NUT3D) W.NUT3D.dat(cho); };
  window.NUT3DG = {
    san: () => setTimeout(gui, 0),
    sanXay: () => setTimeout(moXay, 0),
    dong() { if (X) X.hidden = true; UI.canh.sig = ''; UI.ve(); },
    ve(d) { cho = d; F.hidden = false; const t = window.DATR && DATR.nhan(); nut.hidden = !t; nut.textContent = t || ''; document.documentElement.classList.add('gd3d'); gui(); },
    an() { F.hidden = true; nut.hidden = true; document.documentElement.classList.remove('gd3d'); }
  };
  GDPHO.ve();
})();
