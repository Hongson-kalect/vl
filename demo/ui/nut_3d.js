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
  css.textContent = '#nut3d{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4}#nut3d[hidden]{display:none}html.gd3d #gdpho{background:none!important;pointer-events:none}html.gd3d #gdpho button,html.gd3d #gdpho .bang,html.gd3d #gdpho .mo-nen,html.gd3d #gdpho .dai,html.gd3d #gdpho .tabs{pointer-events:auto}html.gd3d #gdpho .nhin,html.gd3d #gdpho .mt{display:none}html.gd3d #gdpho .tabs{left:196px;right:auto;max-width:calc(100% - 330px);background:#f7f1e0e6;border-radius:8px;padding:3px 10px}';
  document.head.appendChild(css);
  let cho = null;
  const gui = () => { const W = F.contentWindow; if (cho && W && W.NUT3D) W.NUT3D.dat(cho); };
  window.NUT3DG = {
    san: () => setTimeout(gui, 0),
    ve(d) { cho = d; F.hidden = false; document.documentElement.classList.add('gd3d'); gui(); },
    an() { F.hidden = true; document.documentElement.classList.remove('gd3d'); }
  };
  GDPHO.ve();
})();
