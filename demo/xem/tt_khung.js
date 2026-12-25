/* Trang trí + hiệu ứng (190 bản 24): khung ngoài: tab, nút góc, thanh chỉ số, sang tháng, chuyển trang. Chỉ file này lo mảng đó; tắt để so: &tt=0.
   Mọi hoạt ảnh chạy MỘT lần theo thao tác, không có vòng lặp vô hạn. window.TTK = { chiSo, thang } để thử từ ngoài. */
(function () {
  if (/[?&]tt=0/.test(location.search)) return;
  const $ = s => document.querySelector(s), TINH = matchMedia('(prefers-reduced-motion:reduce)'), dong = () => !TINH.matches && !document.hidden;
  const svg = (w, h, d, them = '') => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}' ${them}>${d}</svg>`)}")`;
  const net = (d, m = '#1d1610', r = 2) => `<path d='${d}' fill='none' stroke='${m}' stroke-width='${r}' stroke-linecap='round' stroke-linejoin='round'/>`;
  // hoa văn: hồi văn góc, vân mây như ý, vệt cọ, mũi tên cọ
  const HOI = 'M3 24V3H24M8 20V8H20V16H13V12.5', MAY = 'M2 34H62M8 34C1 32 1 23 8 22C8 13 20 10 24 18C28 6 46 7 46 20C53 17 60 22 58 28C57 32 52 32 51 28.500C51 26 54 26 54 28M24 18C27 24 20 28 17 24.500C15.500 21.500 19 20 20 22.500M46 20C46 28 35 30 33 24C32 19 39 17.500 40 22C40 24 37 24.500 37 22.500';
  const V = { hoi: svg(26, 26, net(HOI)), may: svg(64, 36, net(MAY)),
    co: svg(100, 10, `<path d='M0 4.500C22 1.500 60 2.500 97 .8L91 3L100 3.600L88 5.400L95 6.600C62 6.600 34 7.600 5 9.400L9 7.400L1 7.200Z' fill='#c2341f'/>`, `preserveAspectRatio='none'`),
    ten: svg(34, 14, `<path d='M0 7.600C8 5.600 16 5.400 23 5.800L19 1L34 7.200L19 13.500L22.500 9C15 8.600 8 9 2 10.200L6 8.400Z' fill='#1d1610'/>`),
    goc: svg(24, 24, `<path d='M0 0H24L0 24Z' fill='#fbf4e2'/><path d='M24 0L0 24' stroke='#1d1610' stroke-width='2'/>` + net('M3 14V3H14M7 9.500V7H9.500', '#1d1610', 1.6)) };

  const st = document.createElement('style'); st.id = 'tt_khung'; st.textContent = `
/* nhấn: mọi nút lún đúng vào bóng cứng của nó */
#thang#thang,.mo3,.mv,.ph1,#mat,#nho,#ic button,#tuy button,#khu .kv button,#khu .noi1 .ten,#khu .vao1,#khu .dg3{transition:translate .09s ease-out}
#thang#thang:active,#khu .ph1:active{translate:2px 2px;box-shadow:none}
.mo3:active{translate:2px 2px;box-shadow:none}.mv:active{translate:3px 3px;box-shadow:0 0 0 2px var(--muc)}#mat:active{translate:4px 4px;box-shadow:none}#nho:active{translate:2px 2px}
#khu .dg3:active{translate:2px 2px;box-shadow:none}#khu .kv button:active{translate:0 2px}#khu .noi1:active .ten{translate:2px 2px;box-shadow:none}
/* vùng bấm rộng hơn hình, không đổi hình */
#ic button::after,#tuy button::after{content:"";display:block;position:absolute;inset:-5px;background:none;border:0;filter:none;transform:none}#khu .dg3::after{content:"";position:absolute;inset:-6px -6px -10px -10px}
/* tab: ô mực trên một vệt cọ son */
#khu .kv>button.on{box-shadow:none}#khu .kv>button.on::after{display:block;left:-5px;right:-7px;bottom:-7px;height:9px;background:${V.co} 0 0/100% 100% no-repeat;filter:none;transform-origin:0 50%;pointer-events:none}
/* biển tên treo bằng hai đoạn dây dưới mái */
#khu .noi1 .ten::before,#khu .noi1 .ten::after{content:"";position:absolute;top:-7px;height:6px;width:1.5px;background:var(--muc);transform:skewX(8deg);pointer-events:none}#khu .noi1 .ten::before{left:22%}#khu .noi1 .ten::after{right:22%}#khu .noi1.on .ten{box-shadow:2px 2px 0 var(--son)}
/* số người: thẻ mực nghiêng như các khung khác */
#khu .so1{background:none;box-shadow:none;border-radius:0}#khu .so1::before{content:"";position:absolute;inset:0;z-index:-1;background:#1d1610e6;box-shadow:0 0 0 1.5px #fbf4e2;transform:skewX(-8deg)}#khu .so1.v0::before{background:#fbf4e2;box-shadow:0 0 0 1.5px #1d161099}
/* mũi tên trang */
#khu .luot b{font-size:0;width:34px;height:14px;flex:none;background:${V.ten} 50%/contain no-repeat}#khu .luot .tr1 b{transform:scaleX(-1)}#khu .luot .mt3{opacity:.85;font-weight:600}#khu .luot u{border-top:2px dashed;opacity:.3}#khu .luot .mt3 b{transition:translate .12s ease-out}#khu .luot .ph3:hover b,#khu .luot .ph3:active b{translate:5px 0}#khu .luot .tr1:hover b,#khu .luot .tr1:active b{translate:-5px 0}
/* bản đồ nhỏ: hai góc giấy cài ảnh */
#tk_nho{position:fixed;zoom:var(--z,1);left:13px;top:12px;width:140px;height:93px;z-index:2;pointer-events:none;background:${V.goc} 2px 2px/24px no-repeat}#tk_nho::after{content:"";position:absolute;inset:0;background:${V.goc} 2px 2px/24px no-repeat;transform:rotate(180deg)}#nho[style*="none"]~#tk_nho{display:none}#nho:active~#tk_nho{translate:2px 2px}
/* bảng nơi chốn */
#khu .bang{background:${V.hoi} 5px 5px/22px no-repeat,var(--cham),var(--gy)!important}#khu .bang .ct3{background:${V.may} 100% 100%/58px no-repeat}#khu .bang .ct3:has(.vao1){background:none}#khu .bang h2{padding-right:26px;position:relative}#khu .bang .ct2 p{margin-top:6px}
#khu .bang .ct2 h2::after{content:"";position:absolute;left:-3px;bottom:-6px;width:74px;height:6px;background:${V.co} 0 0/100% 100% no-repeat}
#khu .v{position:relative}#khu .v::before{content:"";position:absolute;left:0;top:4px;bottom:4px;width:4px;background:var(--son);transform:scaleY(0);transition:transform .12s ease-out}#khu .v:hover:not(:disabled)::before,#khu .v:active:not(:disabled)::before{transform:none}#khu .v:active:not(:disabled) .ict{translate:3px 0}
/* thanh chỉ số */
#nv .cs .th>.ton{position:absolute;inset:0;height:100%;background:#fff3cf;border-radius:0;box-shadow:none;transform-origin:0 50%;transform:scaleX(0)}#nv .cs .th>i{position:relative;transform-origin:0 50%}#nv .cs{position:relative}
#nv .cs .th>.bao{position:absolute;inset:-4px;border:2px solid var(--son);opacity:0;height:auto;background:none;box-shadow:none;border-radius:0}#nv .cs.thap .th>.bao{opacity:1}
.tk_so{position:absolute;left:calc(100% + 24px);bottom:3px;font:700 16px/1 var(--cs,Cambria),serif;font-style:normal;color:var(--son);text-shadow:-1.5px 0 #fbf4e2,1.5px 0 #fbf4e2,0 -1.5px #fbf4e2,0 1.5px #fbf4e2;pointer-events:none;opacity:0;white-space:nowrap}.tk_so.len{color:#2f6b3a}
#nv .so .bac{position:relative}
/* tờ lịch lật khi sang tháng */
#thang .tk_to{position:absolute;inset:-2px;display:flex;align-items:center;justify-content:center;gap:4px;background:var(--gy);border:2px solid var(--muc);transform-origin:50% 0;backface-visibility:hidden;pointer-events:none;box-sizing:border-box}#thang .tk_to>span{transform:skewX(7deg)}#thang .tk_to>span>span{display:block;font-size:11px;color:#5d4c35}
@media(max-height:500px){#tk_nho{left:9px;top:9px;width:108px;height:72px;background-size:18px}#tk_nho::after{background-size:18px}#khu .bang{background:var(--cham),var(--gy)!important}#khu .bang .ct3{background:${V.may} 100% 100%/46px no-repeat,var(--gy)}#khu .bang .ct3:has(.vao1){background:var(--gy)}#khu .bang .ct2 p{margin-top:7px}#khu .noi1 .ten::before,#khu .noi1 .ten::after{top:-5px;height:4px}#khu .kv>button.on::after{bottom:-6px;height:7px}#khu .luot b{width:28px;height:12px}.tk_so{font-size:14px;left:auto;right:6px;bottom:calc(100% + 5px)}#thang .tk_to>span>span{font-size:9.5px}}
@media(prefers-reduced-motion:reduce){#thang#thang,.mo3,.mv,#mat,#nho,#ic button,#tuy button,#khu .kv button,#khu .noi1 .ten,#khu .vao1,#khu .dg3,#khu .v::before,#khu .luot .mt3 b{transition:none}}`;
  document.head.append(st);
  const gn = document.createElement('i'); gn.id = 'tk_nho'; $('#nho').after(gn);

  const chay = (e, K, o) => e && dong() ? e.animate(K, { easing: 'ease-out', ...o }) : null;
  const nay = (e, tre = 0) => chay(e, [{ scale: 0, translate: '0 0' }, { scale: 1.35, translate: '0 -5px', offset: .45 }, { scale: .9, translate: '0 1px', offset: .75 }, { scale: 1, translate: '0 0' }], { duration: 380, delay: tre, fill: 'backwards' });

  // màn nơi chốn vẽ lại cả khối mỗi lần bấm: chỉ diễn phần vừa đổi
  const KHU = $('#khu'); let tabCu = null, noiCu = null, ghimCu = null;
  const xemKhu = () => {
    const on = KHU.querySelector('.kv button.on'); if (!on || KHU.style.display === 'none') { tabCu = noiCu = null; return; }
    const tab = on.dataset.tab1, B = KHU.querySelector('.bang'), noi = B ? B.querySelector('h2')?.firstChild?.textContent.trim() : null, G = B?.querySelector('.ghim'), ghim = !!G?.classList.contains('on');
    if (tab !== tabCu) {
      chay(on, [{ scale: .9 }, { scale: 1.05, offset: .6 }, { scale: 1 }], { duration: 160 }); chay(on, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 200, delay: 60, fill: 'backwards', pseudoElement: '::after' });
      KHU.querySelectorAll('.noi1 .ten q').forEach((q, i) => i < 8 && nay(q, 120 + i * 45));
      const m = KHU.querySelector('.luot .ph3 b'); chay(m, [{ translate: '0 0' }, { translate: '9px 0', offset: .5 }, { translate: '0 0' }], { duration: 420, delay: 420 });
    }
    if (B && noi !== noiCu) {
      const n = KHU.querySelector('.noi1.on'), a = B.getBoundingClientRect(), b = n && n.getBoundingClientRect(), y = b ? Math.max(0, Math.min(100, (b.top + b.height / 2 - a.top) / a.height * 100)) : 30; B.style.transformOrigin = `${b && b.left > a.left ? 100 : 0}% ${y}%`;
      chay(B, noiCu ? [{ translate: '10px 0', opacity: .4 }, { translate: '0 0', opacity: 1 }] : [{ scale: .82, rotate: '-2.5deg', opacity: 0 }, { scale: 1.025, rotate: '.5deg', opacity: 1, offset: .65 }, { scale: 1, rotate: '0deg', opacity: 1 }], { duration: noiCu ? 130 : 220 });
      chay(n?.querySelector('.ten'), [{ rotate: '0deg' }, { rotate: '-4deg', offset: .3 }, { rotate: '3deg', offset: .65 }, { rotate: '0deg' }], { duration: 300 });
    } else if (B && ghim && !ghimCu) chay(G.querySelector('.ict'), [{ scale: 2, opacity: 0 }, { scale: .85, opacity: 1, offset: .6 }, { scale: 1 }], { duration: 220 });
    tabCu = tab; noiCu = noi; ghimCu = ghim;
  };
  new MutationObserver(xemKhu).observe(KHU, { childList: true, attributes: true, attributeFilter: ['style'] }); xemKhu();
  nay($('#nguoi.nut .mo3 q'), 300);

  // chỉ số: phần mất còn lại vệt giấy rồi rút; phần hồi thì thanh dâng lên; số chạy và một con số bật ra
  const TEN = ['khi_huyet', 'tinh_luc', 'noi_luc'], hang = i => $('#nv .so').querySelectorAll('.cs')[i], doc = i => hang(i).querySelector('.th s').textContent.split('/').map(Number), hen = {};
  const bat = (e, d) => { if (!dong()) return; e.querySelector('.tk_so')?.remove(); const s = document.createElement('i'); s.className = 'tk_so' + (d > 0 ? ' len' : ''); s.textContent = (d > 0 ? '+' : '−') + Math.abs(d); e.append(s); chay(s, [{ translate: '0 6px', scale: .6, opacity: 0 }, { translate: '0 -3px', scale: 1.2, opacity: 1, offset: .18 }, { translate: '0 -4px', scale: 1, opacity: 1, offset: .7 }, { translate: '0 -10px', opacity: 0 }], { duration: 1000 }).finished.catch(() => {}).then(() => s.remove()); };
  const dem = (k, a, b, ghi) => { cancelAnimationFrame(hen[k]); if (!dong()) return ghi(b); const t0 = performance.now(), f = t => { const p = Math.max(0, Math.min(1, (t - t0) / 420)); ghi(Math.round(a + (b - a) * (1 - (1 - p) ** 3))); if (p < 1) hen[k] = requestAnimationFrame(f); }; hen[k] = requestAnimationFrame(f); };
  const GT = {};
  const chiSo = (ten, moi) => {
    if (ten === 'bac') { const E = $('#nv .bac'), T = [...E.childNodes].find(n => n.nodeType === 3), cu = GT.bac ?? +T.data; if (!T || moi === cu) return; GT.bac = moi; dem('bac', cu, moi, v => { T.data = v; }); bat(E, moi - cu); chay(E.querySelector('.ict'), [{ translate: '0 0' }, { translate: '0 -5px', offset: .4 }, { translate: '0 0' }], { duration: 260 }); return; }
    const i = TEN.indexOf(ten), e = hang(i); if (!e) return; const [v0, max] = doc(i), cu = GT[ten] ?? v0, th = e.querySelector('.th'), I = th.querySelector('i:not(.ton):not(.bao)'), S = th.querySelector('s'); moi = Math.max(0, Math.min(max, moi)); if (moi === cu) return; GT[ten] = moi;
    let ton = th.querySelector('.ton'), bao = th.querySelector('.bao'); if (!ton) { ton = document.createElement('i'); ton.className = 'ton'; th.prepend(ton); bao = document.createElement('i'); bao.className = 'bao'; th.append(bao); }
    const a = cu / max, b = moi / max; I.style.width = b * 100 + '%'; e.title = e.title.replace(/\d+\/\d+$/, moi + '/' + max); dem(ten, cu, moi, v => { S.textContent = v + '/' + max; }); bat(e, moi - cu);
    if (b < a) chay(ton, [{ transform: `scaleX(${a})` }, { transform: `scaleX(${a})`, offset: .35 }, { transform: `scaleX(${b})` }], { duration: 650 });
    else { chay(ton, [{ transform: `scaleX(${b})` }, { transform: `scaleX(${b})` }], { duration: 420 }); if (b) chay(I, [{ transform: `scaleX(${a / b})` }, { transform: 'scaleX(1)' }], { duration: 420 }); }
    if (!i && b < a) chay($('#mat'), [{ translate: '0 0' }, { translate: '-4px 1px' }, { translate: '3px -1px' }, { translate: '0 0' }], { duration: 170 });
    const thap = b < .25; e.classList.toggle('thap', thap);
    if (thap) { chay(bao, [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 520, iterations: 4, easing: 'ease-in-out' }); chay(e.querySelector('.ict'), [{ scale: 1 }, { scale: 1.22 }, { scale: 1 }], { duration: 520, iterations: 4, easing: 'ease-in-out' }); }
  };

  // sang tháng (mẫu, số giả theo vòng 4 tháng): tờ lịch cũ lật lên trong đúng khung nút
  const NUT = $('#thang'), VONG = [[298, 130, 96, 48], [84, 41, 149, 72], [251, 118, 120, 65], [383, 94, 113, 60]]; let n = 0;
  const thang = () => {
    const G = $('#gio'), m = /(\d+)\D+(\d+)/.exec(G.textContent); if (!m) return; const cu = NUT.innerHTML.replace(/<i class="tk_to".*$/, '').replace(/ id="gio"/, ''); NUT.querySelector('.tk_to')?.remove();
    const t = +m[1] % 12 + 1; G.textContent = `Tháng ${t}, năm ${+m[2] + (t === 1 ? 1 : 0)}`;
    if (dong()) { const e = document.createElement('i'); e.className = 'tk_to'; e.style.fontStyle = 'normal'; e.innerHTML = cu; NUT.append(e); chay(e, [{ transform: 'perspective(260px) rotateX(0deg)' }, { transform: 'perspective(260px) rotateX(88deg)' }], { duration: 260, easing: 'ease-in' }).finished.catch(() => {}).then(() => e.remove()); }
    const s = VONG[n++ % 4]; TEN.forEach((k, i) => chiSo(k, s[i])); chiSo('bac', s[3]);
  };
  NUT.addEventListener('click', thang);
  window.TTK = { chiSo, thang };
})();
