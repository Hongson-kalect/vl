/* Màn nút bằng 3D (the_gioi/204 C10). Mặc định bật (chốt 2026-12-29); ?3d=0 về phố cũ (nhớ lại), ?3d=1 bật lại.
   Máy không có WebGL2, hoặc khung 3D không nạp được (mở bằng file://), thì tự ở lại phố cũ. File này chỉ VẼ: danh sách nơi, việc, đường đi vẫn của gd_pho.js;
   hình nằm trong khung thanh_3d.html?nut=1 (tách riêng để không đụng tên biến của game). Bấm một nơi → GDPHO.chon(id) → bảng việc như cũ. */
(function () {
  'use strict';
  const q = /[?&]3d=([01])/.exec(location.search);
  if (q) try { localStorage.setItem('nut3d', q[1]); } catch (e) { }
  let bat = q ? q[1] === '1' : true;
  if (!q) try { bat = localStorage.getItem('nut3d') !== '0'; } catch (e) { }
  try { bat = bat && !!document.createElement('canvas').getContext('webgl2'); } catch (e) { bat = false; }
  if (!bat || !window.GDPHO) return;
  const G = document.getElementById('gdpho'), F = document.createElement('iframe');
  F.id = 'nut3d'; F.src = 'thanh_3d.html?nut=1'; F.hidden = true; G.parentNode.insertBefore(F, G);
  const css = document.createElement('style');
  css.textContent = '#bang-dat{position:absolute;inset:0;z-index:35;background:#2a201688;display:flex;align-items:center;justify-content:center}#bang-dat[hidden]{display:none}#bang-dat .to{width:min(560px,92%);max-height:82%;overflow:auto;background:#f7f1e0;border:2px solid #8a6a2e;border-radius:10px;padding:14px 20px;font:14px Alegreya,serif;color:#2a2016}#bang-dat h3,#bang-dat h4{margin:8px 0 6px}#bang-dat button{font:inherit;margin:3px 6px 3px 0;padding:5px 12px;border:1px solid #6b4a1e;border-radius:7px;background:#fff9ea;cursor:pointer;color:inherit}#bang-dat button.on{background:#e8c56b}#bang-dat .dat-dong{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #2a201622}#bang-dat .dat-dong p{width:100%;margin:2px 0}#bang-dat .cdp{width:44px;height:44px}#nut-dat{position:absolute;left:50%;translate:-50% 0;bottom:16px;z-index:6;padding:9px 18px;border:1px solid #6b4a1e;border-radius:8px;background:#f7f1e0;font:700 14px Alegreya,serif;color:#2a2016;cursor:pointer}#nut-dat[hidden]{display:none}#xay3d{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:40;background:#e9dfc8}#xay3d[hidden]{display:none}#nut3d{position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4}#nut3d[hidden]{display:none}html.gd3d #gdpho{background:none!important;pointer-events:none}html.gd3d #gdpho button,html.gd3d #gdpho .bang,html.gd3d #gdpho .mo-nen,html.gd3d #gdpho .dai,html.gd3d #gdpho .tabs{pointer-events:auto}html.gd3d #gdpho .nhin,html.gd3d #gdpho .mt{display:none}html.gd3d #gdpho .tabs{left:196px;right:auto;max-width:calc(100% - 330px);background:#f7f1e0e6;border-radius:8px;padding:3px 10px}';
  document.head.appendChild(css);
  // màn xây đất riêng: khung thứ hai, chỉ nạp khi mở
  let X = null, cho = null, dl = null;
  const nut = document.createElement('button'); nut.id = 'nut-dat'; nut.hidden = true; document.getElementById('u-khung').appendChild(nut);
  const moXay = () => { const W = X && X.contentWindow; if (dl && W && W.XAY3D) W.XAY3D.mo(dl); };
  const moKhungXay = () => {
    dl = DATR.xay();
    if (!X) { X = document.createElement('iframe'); X.id = 'xay3d'; X.src = 'thanh_3d.html?xay=1'; G.parentNode.appendChild(X); }
    X.hidden = false; moXay();
  };
  // bảng của lô (người làm, kho); chữ và luật ở he/dat_rieng.js
  const B = document.createElement('div'); B.id = 'bang-dat'; B.hidden = true; document.getElementById('u-khung').appendChild(B);
  const veBang = () => { B.innerHTML = '<div class="to">' + DATR.html() + '</div>'; B.hidden = false; };
  B.onclick = ev => {
    const b = ev.target.closest('button'), l = b && b.dataset.dat;
    if (ev.target === B || l === 'dong') { B.hidden = true; return UI.ve(); }
    if (!l) return;
    if (l === 'xay') { B.hidden = true; return moKhungXay(); }
    DATR.lenh(l); UI.ve(); veBang();
  };
  nut.onclick = () => {
    const moi_ = !S.dat; if (!window.DATR || !DATR.vao()) return UI.ve();
    UI.ve(); return moi_ ? moKhungXay() : veBang();
  };
  const gui = () => { const W = F.contentWindow; if (cho && W && W.NUT3D) W.NUT3D.dat(cho); };
  window.NUT3DG = {
    san: () => { NUT3DG.ok = true; setTimeout(() => { GDPHO.ve(); gui(); }, 0); },   // khung 3D nạp xong mới thay phố
    lo() { nut.onclick(); },
    sanXay: () => setTimeout(moXay, 0),
    dong() { if (X) X.hidden = true; UI.canh.sig = ''; UI.ve(); veBang(); },
    ve(d) { const L = typeof S !== 'undefined' && S.dat;   // lô của bạn đứng ngay trên bản đồ nút
      if (L && L.nut === d.node) d = Object.assign({}, d, { ds: d.ds.concat({ id: 'dat_cua_ban', ten: LOI.t('dat.vao'), tab: 'dan', so: 0, lo: { ds: L.ds.map(o => ({ id: o.id, x: o.x, z: o.z, xong: o.xong <= TH.idx() + 1 })), duong: L.duong } }) });
      cho = d; F.hidden = false; const t = window.DATR && DATR.nhan(); nut.hidden = !t; nut.textContent = t || ''; document.documentElement.classList.add('gd3d'); gui(); },
    an() { F.hidden = true; nut.hidden = true; B.hidden = true; if (X) X.hidden = true; document.documentElement.classList.remove('gd3d'); }
  };
  GDPHO.ve();
})();
