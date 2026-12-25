/* Trang trí + hiệu ứng (190 bản 24): cảnh nơi chốn: không khí, chuyển động nền, nhà. Chỉ file này lo mảng đó; tắt để so: &tt=0.
   Nền được dời sang lớp .nc nằm NGAY DƯỚI #khu (dưới mọi nhà, nhãn, nút); mọi thứ bay đều ở lớp đó. Không đổi vị trí hay cỡ khối nào của mau_khu.js. */
(function () {
  if (/[?&]tt=0/.test(location.search)) return;
  const E = document.getElementById('khu'); if (!E) return;
  const LANG = matchMedia('(prefers-reduced-motion: reduce)'), RONG = 1600, CAO = 736;   // cỡ gốc của ảnh nền
  const svg = (w, h, t) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${t}</svg>`, uri = s => `url("data:image/svg+xml,${encodeURIComponent(s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}")`;
  // ba nét nhấn vót nhọn, toả ra từ góc mái
  const VACH = uri(svg(40, 40, '<g fill="#1d1610"><path d="M36 25 3 17 34 32Z"/><path d="M37 19 11 1 31 24.5Z"/><path d="M40 16 31 0 34.5 18.5Z"/></g>'));
  const CUM = 'M6 24C1 23 1 16 6 15 5 9 12 6 15 10 18 4 27 6 26 12 32 12 33 21 27 22 25 27 18 27 16 24 13 27 8 27 6 24Z';

  // ===== nhà: ống khói {x, y theo phần hình}, lửa lò {x, y, rộng} =====
  const KHOI = { ren: [[.235, .01]], ton: [[.19, .17]], binh: [[.365, .02], [.49, 0], [.615, .02]] };
  const LUA = { ren: [[.34, .7, .2]], binh: [[.235, .86, .13], [.49, .82, .18], [.75, .86, .13]] };
  const KHONG_BONG = /^(ben_do|ben_tau|bai_cat)$/;   // ở mép nước, không đổ bóng xuống đất

  // ===== không khí từng tab, toạ độ theo ảnh nền 1600×736 =====
  // la: thứ rơi từ cành ở góc phải; nuoc: ánh nước; chim: đôi chim xa
  const KHI = {
    thon_tat: { la: 'dao', nuoc: [[520, 318], [760, 338], [980, 322], [1180, 336]] },
    thanh_tat: { la: 'dao', chim: [[610, 112], [560, 134]] },
    thon_pho: {}, thanh_pho: {},
    thon_quan: { la: 'da', trai: 1 },
    thanh_quan: { chim: [[430, 92], [380, 110], [462, 122]] },
    thon_dan: { la: 'tre' },
    thanh_dan: { la: 'tre' },
    thon_dat: { la: 'lieu', nuoc: [[120, 230], [300, 262], [470, 214], [210, 300]] },
    thanh_dat: { la: 'lieu', nuoc: [[160, 226], [420, 250], [700, 206], [980, 190], [260, 282]] }
  };
  const LA = {   // [rộng, cao, nét]
    dao: [22, 20, '<path d="M4 17C0 11 3 3 11 2 18 2 21 7 19 12 16 18 9 19 4 17Z" fill="#f0a6a6" stroke="#1d1610" stroke-width="2"/><path d="M5 16 12 8" stroke="#1d1610" stroke-width="1" fill="none"/>'],
    tre: [34, 12, '<path d="M2 7C10 1 22 1 32 5 22 11 10 12 2 7Z" fill="#7f9c62" stroke="#1d1610" stroke-width="2"/><path d="M6 7 24 5.6" stroke="#1d1610" stroke-width="1" fill="none"/>'],
    lieu: [28, 10, '<path d="M2 6C9 1 18 1 26 4 18 9 9 10 2 6Z" fill="#b3b866" stroke="#1d1610" stroke-width="1.8"/>'],
    da: [24, 18, '<path d="M2 14C3 5 12 1 22 3 21 13 12 18 2 14Z" fill="#8a9a58" stroke="#1d1610" stroke-width="2"/><path d="M4 13 17 6" stroke="#1d1610" stroke-width="1" fill="none"/>']
  };

  document.head.insertAdjacentHTML('beforeend', `<style id="ttc">
#khu{background-image:none!important}
.nc{position:fixed;inset:0;overflow:hidden;pointer-events:none;background:#e6dcc3}
.nc1,.nc2{position:absolute;left:0;top:0}.nc1{inset:0}.nc1.vao{animation:ttc-mo .24s ease-out backwards}
.nc2{width:${RONG}px;height:${CAO}px;transform-origin:0 0;background:0 0/100% 100% no-repeat}.nc2>*{position:absolute}
.nct{position:absolute;inset:0}.nct.truot{transition:transform .32s ease-out}
.nc svg{display:block;overflow:visible}
.nc .la{animation:ttc-roi var(--d) linear infinite both}.nc .la svg{scale:var(--n,1);animation:ttc-dua 3.4s ease-in-out infinite alternate}
.nc .nuoc{width:64px;height:9px;border:solid #3f6d78;border-width:2.6px 0 0;border-radius:50%;animation:ttc-nuoc 4.2s ease-in-out infinite both}
.nc .chim{animation:ttc-bay 46s linear infinite both}.nc .chim svg{animation:ttc-canh 1.1s ease-in-out infinite alternate}
.kh{position:absolute;width:0;height:0;pointer-events:none}.kh svg{position:absolute;left:-.8em;bottom:0;width:1.6em;height:1.4em;transform-origin:50% 100%;animation:ttc-khoi var(--d,5.4s) linear infinite both}
#khu .noi1 .nen1{isolation:isolate}#khu .noi1 .ten{z-index:2}
.nen1>.bd{position:absolute;z-index:-1;left:2%;right:-2%;bottom:-3px;height:clamp(7px,6%,13px);background:#1d1610;opacity:.36;transform:skewX(-48deg);transform-origin:0 100%}
.nen1>.lo{position:absolute;aspect-ratio:1;translate:-50% -50%;background:radial-gradient(#ffd45ecc 0 22%,#ff8a2b88 45%,#ff8a2b00 70%);animation:ttc-lua 1.5s steps(1) infinite;pointer-events:none}
.nen1>.vn{position:absolute;top:-15px;width:32px;height:32px;background:${VACH} 0 0/100% 100% no-repeat;opacity:0;transform:scale(.5);transform-origin:100% 100%;transition:transform .13s ease-out,opacity .08s;pointer-events:none}
.nen1>.vn.t{right:calc(100% - 12px)}.nen1>.vn.p{left:calc(100% - 12px);scale:-1 1}
#khu .noi1 .mt{transform-origin:50% 100%;transition:transform .13s ease-out}
#khu .noi1:not(.bo) .mt{filter:none}
#khu .noi1.on .mt{transform:scale(1.035)}#khu .noi1.on .vn{opacity:1;transform:none}
@media(hover:hover){#khu .noi1:hover .mt{transform:scale(1.035)}#khu .noi1:hover .vn{opacity:1;transform:none}}
#khu .noi1:active .mt{transform:scale(.97)}
#khu .noi1.nay .mt{animation:ttc-nay .3s ease-out}
.canh1.hien .noi1{animation:ttc-hien .17s ease-out var(--tre,0ms) backwards}
#khu .canh2{transform-origin:100% 0;animation:ttc-lay var(--d,7s) ease-in-out infinite}
.tt-ngh .nc *,.tt-ngh #khu .canh2,.tt-ngh #khu .kh svg,.tt-ngh #khu .lo{animation-play-state:paused!important}
@keyframes ttc-mo{from{opacity:0}}
@keyframes ttc-hien{from{opacity:0;transform:translateY(12px) scale(.95)}}
@keyframes ttc-nay{0%{scale:1}30%{scale:1.05 .94}65%{scale:.98 1.05}100%{scale:1}}
@keyframes ttc-lay{0%,50%,100%{transform:translateX(5px) rotate(0)}25%{transform:translateX(5px) rotate(var(--g,.8deg))}75%{transform:translateX(5px) rotate(calc(var(--g,.8deg)*-1))}}
@keyframes ttc-khoi{0%{transform:translate(0,.2em) scale(.3);opacity:0}14%{opacity:.95}60%{opacity:.8}100%{transform:translate(1.1em,-2.3em) scale(1.05);opacity:0}}
@keyframes ttc-lua{0%,100%{opacity:.75}22%{opacity:.3}40%{opacity:.6}58%{opacity:.2}80%{opacity:.5}}
@keyframes ttc-roi{0%{transform:translate(0,0);opacity:0}6%{opacity:.9}84%{opacity:.9}100%{transform:translate(var(--x),var(--y));opacity:0}}
@keyframes ttc-dua{from{transform:translateX(-16px) rotate(-38deg)}to{transform:translateX(16px) rotate(34deg)}}
@keyframes ttc-nuoc{0%,100%{opacity:0;transform:scaleX(.5)}50%{opacity:.6;transform:none}}
@keyframes ttc-bay{0%{transform:translate(-120px,26px);opacity:0}8%,90%{opacity:.75}100%{transform:translate(620px,-34px);opacity:0}}
@keyframes ttc-canh{from{transform:scaleY(1)}to{transform:scaleY(.45)}}
@media(max-height:500px){.nen1>.vn{width:21px;height:21px;top:-10px}.nen1>.vn.t{right:calc(100% - 8px)}.nen1>.vn.p{left:calc(100% - 8px)}.nen1>.bd{bottom:-2px;height:clamp(5px,6%,8px)}}
@media(prefers-reduced-motion:reduce){.nc *,#khu .canh2,#khu .noi1,#khu .noi1 .mt,#khu .kh svg,#khu .lo{animation:none!important;transition:none!important}.nc .la,.nc .chim,.nc .nuoc,.kh{display:none}.nct{transform:none!important}}
</style>`);

  // nhịp theo đồng hồ chung: vẽ lại màn (bấm một nơi) thì khói, cành vẫn chạy tiếp chứ không giật về đầu
  const nhip = (d, l = 0) => `-${((performance.now() / 1000 + l) % d).toFixed(2)}s`;
  const khoi = (n, d) => Array.from({ length: n }, (_, i) => `<svg viewBox="0 0 34 30" style="--d:${d}s;animation-delay:${nhip(d, d * i / n)}"><path d="${CUM}" fill="#f4efe2" stroke="#1d1610" stroke-width="2.2" stroke-linejoin="round"/></svg>`).join('');

  // ===== lớp nền =====
  const NC = document.createElement('div'); NC.className = 'nc'; NC.style.display = 'none'; NC.innerHTML = '<div class="nct"></div>'; E.before(NC); const TR = NC.firstChild; let nenCu = '';
  const le = () => innerHeight < 500 ? 14 : 26;   // phần nền chừa ra hai bên để trôi
  function khung(o) {   // phủ kín như background: 50% 0/cover, thêm lề trôi
    const p = le(), w = innerWidth + p * 2, h = innerHeight, k = Math.max(w / RONG, h / CAO), x = (innerWidth - RONG * k) / 2; o.style.transform = `translate(${x}px,0) scale(${k})`; o.style.setProperty('--n', Math.min(1, .95 / k).toFixed(2)); o.style.setProperty('--ph', Math.min(RONG, (innerWidth - x) / k) + 'px'); o.style.setProperty('--tr', Math.max(0, -x / k) + 'px');
  }
  function bay(kh) {
    const a = KHI[kh]; if (!a) return ''; let s = '';
    (a.nuoc || []).forEach(([x, y], i) => { s += `<i class="nuoc" style="left:${x}px;top:${y}px;animation-delay:${-i * 1.3}s"></i>`; });
    (a.chim || []).forEach(([x, y], i) => { s += `<div class="chim" style="left:${x}px;top:${y}px;animation-delay:-14s"><svg viewBox="0 0 26 12" width="${22 - i * 3}" height="10" style="animation-delay:${-i * .4}s"><path d="M1 3C6 1 10 4 13 9 16 4 20 1 25 3" fill="none" stroke="#1d1610" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`; });
    if (a.la) { const [w, h, t] = LA[a.la]; [[70, 60, -560, 560, 17], [250, 110, -430, 470, 21], [150, 20, -760, 600, 25], [360, 40, -620, 520, 19]].forEach(([x, y, dx, dy, d], i) => { s += `<div class="la" style="left:calc(${a.trai ? `var(--tr) + ${x + 40}px` : `var(--ph) - ${x}px`});top:${y + 60}px;--x:${a.trai ? -dx * .7 : dx}px;--y:${dy}px;--d:${d}s;animation-delay:${-(i * 5.3 + 2)}s">${svg(w, h, t).replace('<svg ', `<svg style="animation-delay:${-i * .9}s" `)}</div>`; }); }
    return s;
  }
  function nen() {
    const anh = E.style.backgroundImage, mo = getComputedStyle(E).display !== 'none' && !!E.firstChild && !!anh; NC.style.display = mo ? '' : 'none'; if (!mo) { nenCu = ''; TR.innerHTML = ''; return; } if (anh === nenCu) return;
    const kh = (anh.match(/nen_(\w+?)\.webp/) || [])[1], o = document.createElement('div'), n = document.createElement('div'); o.className = 'nc1' + (nenCu ? ' vao' : ''); n.className = 'nc2'; n.style.backgroundImage = anh; n.innerHTML = bay(kh); khung(n); o.append(n); nenCu = anh; const bo = [...TR.children]; TR.append(o); setTimeout(() => bo.forEach(b => b.remove()), bo.length ? 260 : 0);
  }
  function troi(I) {   // vuốt sang trang: nền đi theo cùng chiều nhưng chậm hơn nhiều
    const m = /translate\((-?[\d.e-]+)px/.exec(I.style.transform), W = parseFloat(I.style.width) || 0, n = Math.max(0, Math.round(W / Math.max(1, I.parentNode.clientWidth)) - 1), p = Math.min(le(), 10 * n);
    TR.classList.toggle('truot', I.classList.contains('truot')); const t = n && m ? Math.max(0, Math.min(1, -m[1] / (I.parentNode.clientWidth * n))) : .5; TR.style.transform = `translateX(${(p * (1 - 2 * t)).toFixed(1)}px)`;
  }

  // ===== nhà =====
  let khoaCu = '', onCu = '', hen = 0;
  function trangTri() {
    const I = E.querySelector('.canh1'), c2 = E.querySelector('.canh2');
    if (c2 && !c2.dataset.tt) { c2.dataset.tt = 1; const pho = /canh_pho/.test(c2.src), d = pho ? 5.6 : 8; c2.style.cssText += `;--d:${d}s;--g:${pho ? 1.3 : .8}deg;animation-delay:${nhip(d)}`; }
    if (!I) { khoaCu = E.style.backgroundImage; TR.style.transform = ''; return; }
    const N = [...I.querySelectorAll('.noi1:not([data-tt])')]; if (!N.length) return;
    N.forEach(b => {
      b.dataset.tt = 1; const g = b.querySelector('.nen1'), m = b.querySelector('.mt'), h = (/(\w+)\.webp/.exec(m.src) || [])[1], cao = parseFloat(m.style.height) || 80; let s = KHONG_BONG.test(h) ? '' : '<i class="bd"></i>';
      (LUA[h] || []).forEach(([x, y, r], i) => { s += `<i class="lo" style="left:${x * 100}%;top:${y * 100}%;width:${r * 100}%;animation-delay:${-i * .47}s"></i>`; });
      (KHOI[h] || []).forEach(([x, y], i) => { s += `<span class="kh" style="left:${x * 100}%;top:${y * 100}%;font-size:${Math.max(7, Math.min(20, cao * .13)).toFixed(1)}px">${khoi(3, 4.8 + i * .7)}</span>`; });
      g.insertAdjacentHTML('beforeend', s + '<i class="vn t"></i><i class="vn p"></i>');
    });
    const on = I.querySelector('.noi1.on'), t = on ? on.dataset.t : ''; if (t && t !== onCu) on.classList.add('nay'); onCu = t;
    const kh = E.style.backgroundImage; if (kh !== khoaCu) {   // đổi tab: nhà lớn ở giữa ra trước, lan dần ra hai bên, cả lượt dưới 350 ms
      khoaCu = kh; const g = innerWidth / 2; N.forEach(b => { const r = b.getBoundingClientRect(), x = Math.min(1, Math.abs(r.left + r.width / 2 - g) / g); b.style.setProperty('--tre', Math.round(x * 150) + 'ms'); }); I.classList.add('hien'); clearTimeout(hen); hen = setTimeout(() => I.classList.remove('hien'), 340);
    }
    canhI.disconnect(); canhI.observe(I, { attributes: true, attributeFilter: ['style'] }); troi(I);
  }
  const canhI = new MutationObserver(r => troi(r[0].target));
  const lam = () => { nen(); trangTri(); };
  new MutationObserver(lam).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  addEventListener('resize', () => TR.querySelectorAll('.nc2').forEach(khung));
  // nghỉ khi tab ẩn, hoặc có màn khác che lên (trong nhà, menu)
  const CHE = ['trong', 'mo2', 'man'].map(i => document.getElementById(i)).filter(Boolean), nghi = () => document.documentElement.classList.toggle('tt-ngh', document.hidden || CHE.some(e => getComputedStyle(e).display !== 'none'));
  document.addEventListener('visibilitychange', nghi); const oc = new MutationObserver(nghi); CHE.forEach(e => oc.observe(e, { attributes: true })); oc.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  LANG.addEventListener && LANG.addEventListener('change', lam); lam(); nghi();
})();
