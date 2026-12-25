/* Trang trí + hiệu ứng (190 bản 24): bên trong địa điểm, bản đồ, trận. Chỉ file này lo mảng đó; tắt để so: &tt=0.
   Hình trong_*.webp, trong_v_*.webp sinh bằng tools/anh/t314_nen_trong.py. */
(function () {
  if (/[?&]tt=0/.test(location.search)) return;
  const $ = s => document.querySelector(s), M = window.CANH, U = 'xem/truyen/', ic = window.ICT, TRONG = $('#trong'), TRAN = $('#tran'), im0 = matchMedia('(prefers-reduced-motion:reduce)'), it = () => im0.matches;
  const tao = (c, h = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; return e; };

  document.head.append(Object.assign(document.createElement('style'), { textContent: `
/* trong địa điểm */
#trong{overflow:hidden;background:var(--gd)}#trong .nen{filter:none;background-position:50% 62%}
#trong .cua{position:absolute;top:-2%;bottom:-2%;width:62%;background:var(--cham),var(--gd);opacity:0;pointer-events:none}#trong .cua.t{left:-6%;border-right:4px solid var(--muc)}#trong .cua.p{right:-6%;border-left:4px solid var(--muc)}
#trong.tt_vao .cua.t{animation:tt_ct .42s cubic-bezier(.5,0,.8,.6) both}#trong.tt_vao .cua.p{animation:tt_cp .42s cubic-bezier(.5,0,.8,.6) both}#trong.tt_vao .nen{animation:tt_nen .6s ease-out both}#trong.tt_vao .giua{animation:tt_bang .3s .2s cubic-bezier(.2,1.3,.5,1) both}
@keyframes tt_ct{0%{opacity:1;transform:skewX(-7deg)}99%{opacity:1}100%{opacity:0;transform:translateX(-108%) skewX(-7deg)}}
@keyframes tt_cp{0%{opacity:1;transform:skewX(-7deg)}99%{opacity:1}100%{opacity:0;transform:translateX(108%) skewX(-7deg)}}
@keyframes tt_nen{from{transform:scale(1.07)}to{transform:none}}
@keyframes tt_bang{from{opacity:0;transform:translate(-50%,-44%) scale(.94)}to{opacity:1;transform:translate(-50%,-50%)}}
.tt_ra{position:fixed;inset:0;z-index:1;pointer-events:none;background:50% 62%/cover no-repeat;animation:tt_ra .24s ease-in both}@keyframes tt_ra{to{opacity:0;transform:scale(1.05)}}
#trong .giua small{color:#6b573c}#trong .giua button:not(:disabled):active{translate:2px 2px;box-shadow:none}#trong .giua button:disabled{opacity:.55;box-shadow:none}
/* bản đồ */
.nh,.nh.duoi{background:var(--gy);color:var(--muc);border:2px solid var(--muc);border-image:none;box-shadow:var(--b2);padding:0 9px 1px;font-weight:700;font-family:var(--ch,serif);transform:translate(-50%,3px) skewX(-7deg)}.nh.duoi:hover{background:#ffe0a0;z-index:3}.nh.moi::after{background:var(--son)}
#toado{background:var(--gy);color:var(--muc);border:2px solid var(--muc);box-shadow:var(--b2);font-weight:700}
.tt_ghim{position:fixed;width:0;height:0;pointer-events:none}.tt_ghim i{position:absolute;left:-9px;top:-36px;width:18px;height:14px;background:var(--muc);clip-path:polygon(0 0,100% 0,50% 100%);animation:tt_ghim 1.1s ease-in-out infinite alternate}.tt_ghim i::after{content:"";position:absolute;inset:0;background:var(--son);clip-path:polygon(16% 14%,84% 14%,50% 80%)}@keyframes tt_ghim{to{transform:translateY(-6px)}}
/* trận */
#tran{zoom:var(--z,1);background:var(--cham),var(--gy);border:2.5px solid var(--muc);border-bottom:0;border-image:none;box-shadow:none;padding:7px 14px 8px;gap:16px}
#tran .cs{display:flex;align-items:center;gap:4px}#tran .cs .ict{width:24px;height:24px;margin:-3px 0}#tran .th,#boss .th{height:15px;margin:0;background:#d9c8a2;border:2px solid var(--muc);border-radius:0;box-sizing:border-box}#tran .th i,#boss .th i{border-radius:0;box-shadow:inset 0 4px 0 #fff5}
#tran .th s,#boss .th s{position:absolute;inset:0;text-align:center;text-decoration:none;line-height:11px;font-size:11.5px;font-weight:700;color:#fff;text-shadow:-1px 0 #1d1610,1px 0 #1d1610,0 -1px #1d1610,0 1px #1d1610}
#tran .nh2{gap:8px;margin-top:7px}#tran .k,#tran .k.t{width:36px;height:34px;border:2px solid var(--muc);border-image:none;border-radius:0;background:#fffaf0;box-shadow:var(--b2);filter:none;transform:skewX(-7deg);overflow:visible;padding:0;font:inherit;color:var(--muc);box-sizing:border-box}
#tran .k .ict{width:32px;height:32px;transform:skewX(7deg);position:relative}#tran .k.trong_o{background:#1d161012;border-color:#1d161055;box-shadow:none}#tran .k.t{background:#ffe9b8;cursor:pointer}#tran .k.t:hover{background:#ffd98a}#tran .k.t:active{translate:2px 2px;box-shadow:none}
#tran .k small{right:-3px;bottom:-4px;font-size:11px;line-height:1;font-weight:700;background:var(--muc);color:var(--gy);padding:1px 4px}#tran .k u{position:absolute;inset:0;background:#1d1610a8;transform-origin:50% 100%;transform:scaleY(0);pointer-events:none}#tran .k.hoi u{animation:tt_hoi 3s linear both}@keyframes tt_hoi{from{transform:scaleY(1)}to{transform:scaleY(0)}}
#boss{zoom:var(--z,1);top:10px;text-shadow:none;color:var(--muc);padding-top:15px}#boss .bten{position:absolute;left:-8px;top:0;z-index:1;background:var(--muc);color:var(--gy);font:700 15px/1.25 var(--ch,serif);padding:0 11px 2px;transform:skewX(-7deg)}#boss .th{height:19px;border-width:2.5px;box-shadow:var(--b2);transform:skewX(-7deg)}#boss .th s{line-height:14px;transform:skewX(7deg)}
#cho.len{flex-direction:column;top:64px;right:auto;width:auto}#cho.len button,#cho.len span{text-align:left;align-self:stretch}
.tt_fx{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden}.tt_no{position:absolute;width:0;height:0}.tt_no svg{position:absolute;left:-80px;top:-60px;width:160px;height:120px;overflow:visible;animation:tt_no .62s cubic-bezier(.2,1.5,.4,1) both}@keyframes tt_no{0%{opacity:0;transform:scale(.4) rotate(-9deg)}22%{opacity:1;transform:scale(1.06) rotate(-5deg)}70%{opacity:1;transform:rotate(-5deg)}100%{opacity:0;transform:translateY(-10px) rotate(-5deg)}}
.tt_no text{font:800 30px var(--ch,serif);fill:var(--son);stroke:#fffaf0;stroke-width:6px;paint-order:stroke;text-anchor:middle}
.tt_dai{position:absolute;left:-4%;right:-4%;top:50%;height:92px;margin-top:-46px;border:solid var(--muc);border-width:4px 0;background:repeating-linear-gradient(90deg,#fff3cf 0 26px,#f3cd7c 26px 31px,#fff3cf 31px 78px,#f3cd7c 78px 80px);display:grid;place-items:center;font:800 40px var(--ch,serif);color:var(--muc);animation:tt_dai 1s both}.tt_dai b{-webkit-text-stroke:7px var(--gy);paint-order:stroke;transform:skewX(-7deg)}@keyframes tt_dai{0%{transform:translateX(-100%) rotate(-3deg)}20%,72%{opacity:1;transform:rotate(-3deg)}100%{opacity:0;transform:translateX(30%) rotate(-3deg)}}
@media(max-height:500px){#tran{padding:5px 10px 6px;gap:12px}#tran .nh2{margin-top:5px}.nh,.nh.duoi{font-size:12px;border-width:1.5px;padding:0 7px}.tt_dai{height:62px;margin-top:-31px;font-size:27px;border-width:3px 0}.tt_no svg{scale:.8}#boss .bten{font-size:13px}}
@media(prefers-reduced-motion:reduce){#trong .cua{display:none}#trong *,.tt_ghim i,#tran .k u{animation:none!important}}
.tt_ngu *{animation-play-state:paused!important}` }));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('tt_ngu', document.hidden));

  // ---- nền trong nhà theo loại nơi chốn; chợ, ruộng, trạm ngựa ở ngoài trời nên dùng nền phố, nền đồng có sẵn ----
  const NEN = {}; Object.entries({ quan: 'Quán trọ,Thanh lâu,Kim Long tửu lâu,Trà quán,Sòng bạc,Vọng Nguyệt trọ', ren: 'Tiệm rèn,Thần Binh phường,Lò rèn họ Tôn', y: 'Y quán,Hồi Xuân y quán,Đan phường,Bách Thảo đường', vo: 'Võ quán,Kiếm Các,Thiết Quyền võ quán,Trấn Viễn tiêu cục,Doanh trại', tien: 'Tiền trang,Vạn Bảo tiền trang,Thông Bảo tiền trang,Đại Dực thương hội,Đấu giá hội,Hắc thị', sach: 'Tàng thư các', chua: 'Đình làng,Chùa Vân Cư', cong: 'Nha môn,Hoàng thành,Phủ Triệu gia,Phủ Lâm gia', nha: 'Nhà trưởng thôn,Nhà của bạn,Nhà trọ rẻ', '#pho': 'Chợ làng,Chợ đông,Chợ tây,Chợ dược,Trạm ngựa', '#dat': 'Ruộng thuốc,Vườn dược quan,Ruộng ngoại thành,Bãi đất trống' }).forEach(([k, t]) => t.split(',').forEach(a => { NEN[a] = k; }));
  const LOAI = { quan_tro: 'quan', tiem_ren: 'ren', y_quan: 'y', vo_quan: 'vo', tien_trang: 'tien', dinh: 'chua', phu: 'cong', cho: '#pho', duoc_vien: '#dat', dat_trong: '#dat' };   // nơi chưa có tên ở trên: theo loại lô, cuối cùng là nhà dân
  const nenCua = t => { const n = M.nhan.find(q => q.lo && q.lo[0] === t), k = NEN[t] || LOAI[n && n.lot && n.lot.k] || 'nha'; return k[0] === '#' ? `nen_${M.che === 'thanh' ? 'thanh' : 'thon'}_${k.slice(1)}` : 'trong_' + k; };
  let dangO = null;
  new MutationObserver(() => {
    const mo = TRONG.style.display === 'block', nen = TRONG.querySelector('.nen');
    if (!mo) { if (dangO && !it() && !document.hidden && !canh()) { const g = tao('tt_ra'); g.style.backgroundImage = dangO[1]; g.onanimationend = () => g.remove(); setTimeout(() => g.remove(), 600); TRONG.before(g); } dangO = null; TRONG.classList.remove('tt_vao'); return; }
    if (!nen || nen.dataset.tt) return; const t = TRONG.querySelector('h2').textContent, u = `url(${U}${nenCua(t)}.webp)`; nen.dataset.tt = 1; nen.style.backgroundImage = u;
    const moi = !dangO || dangO[0] !== t; dangO = [t, u]; if (!moi) return;   // đổi cỡ màn: dựng lại y nguyên, không diễn lại
    nen.after(tao('cua t'), tao('cua p')); TRONG.classList.add('tt_vao'); setTimeout(() => { TRONG.classList.remove('tt_vao'); TRONG.querySelectorAll('.cua').forEach(e => e.remove()); }, 700);
  }).observe(TRONG, { childList: true, attributes: true, attributeFilter: ['style'] });

  // ---- tranh bản đồ và trận: mau_2d.js vẽ bằng hình màu nước; tráo hình, màu đất, màu sông ngay lúc vẽ ra khung ----
  const C = $('#c'), x = C.getContext('2d'), P = CanvasRenderingContext2D.prototype, HV = {}, thu = document.createElement('canvas').getContext('2d'), mau = m => { thu.strokeStyle = m; return thu.strokeStyle; };
  const VAT = 'nui1 nui2 nui3 rung1 rung2 co thon tran thanh trai hang mieu soi bao heo chua_soi tung_1 tre_2 cum_da_1 cum_da_2 da_lon_1 kho_1 co_cao_1 kiem.nam.dung_im kiem.nam.tan_cong tay_khong.nu.dung_im'.split(' '); let nap = 0;
  const canVat = () => { if (!nap++) VAT.forEach(k => { HV[k] = Object.assign(new Image(), { src: `${U}trong_v_${k}.webp`, onload: () => M.che !== 'tran' && M.ve() }); }); };
  const canh = () => M.che === 'bando' || M.che === 'tran';
  x.drawImage = function (i, ...a) {
    if (canh() && a.length === 4 && i.src) { if (i.tt === undefined) i.tt = i.src.split('/').pop().replace(/^HD\.|\.webp$/g, '').replace(/\.webp$/, ''); const v = HV[i.tt]; if (v && v.naturalWidth) { let [X, Y, w, h] = a; const r = v.naturalWidth / v.naturalHeight, nguoi = i.tt.includes('.'), W = nguoi ? h * r : Math.min(w, h * (i.tt === 'chua_soi' ? 1 : 1.25) * r), H = W / r; return P.drawImage.call(this, v, X + (w - W) / 2, Y + h - H, W, H); } }
    return P.drawImage.call(this, i, ...a);
  };
  const o1 = document.createElement('canvas'), dat = {}; o1.width = o1.height = 240;
  const matDat = k => { if (dat[k]) return dat[k]; if (k === 'tran' && window.SUA_B) return dat[k] = x.createPattern(giayMuc(), 'repeat'); const g = o1.getContext('2d'); g.fillStyle = k === 'tran' ? '#cddba0' : '#e3e8bf'; g.fillRect(0, 0, 240, 240); g.fillStyle = k === 'tran' ? '#a9c07a' : '#c9d49c'; 
    if (k === 'tran') { g.strokeStyle = '#5f7a3f'; g.lineWidth = 2; g.lineCap = 'round'; for (const [a, b] of [[40, 60], [150, 30], [200, 130], [90, 170], [30, 220]]) for (const d of [-6, 0, 6]) { g.beginPath(); g.moveTo(a + d * .5, b); g.quadraticCurveTo(a + d * .7, b - 6, a + d * 1.3, b - 9 + Math.abs(d) * .5); g.stroke(); } } return dat[k] = x.createPattern(o1, 'repeat'); };
  // nền trận thủy mặc (nhóm B): giấy ngà, mảng mực loang, cỏ nét bút; ô 768 px, lặp liền mép
  const giayMuc = () => { const c = document.createElement('canvas'), S = 768; c.width = c.height = S; const g = c.getContext('2d'); let h = 7; const r = () => (h = (h * 48271) % 2147483647) / 2147483647, lap = f => { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { g.save(); g.translate(dx, dy); f(); g.restore(); } };
    g.fillStyle = '#e6e1cc'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 34; i++) { const X = r() * S, Y = r() * S, R = 40 + r() * 120, m = i % 3 ? '122,134,104' : '96,100,88'; lap(() => { const q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, `rgba(${m},${.10 + (i % 4) * .025})`); q.addColorStop(1, `rgba(${m},0)`); g.fillStyle = q; g.beginPath(); g.ellipse(X, Y, R, R * .55, 0, 0, 7); g.fill(); }); }
    g.lineCap = 'round';
    for (let i = 0; i < 46; i++) { const X = r() * S, Y = r() * S, cao = 7 + r() * 11, mo = .25 + r() * .3, la = 3 + (r() * 3 | 0), ng = Array.from({ length: la }, () => r() - .5); lap(() => { g.strokeStyle = `rgba(62,72,50,${mo})`; ng.forEach((n, j) => { const d = (j - (la - 1) / 2) * 3; g.lineWidth = 1 + (j % 2) * .8; g.beginPath(); g.moveTo(X + d * .4, Y); g.quadraticCurveTo(X + d, Y - cao * .5, X + d * 1.8 + n * 8, Y - cao * (.7 + Math.abs(n))); g.stroke(); }); }); }
    for (let i = 0; i < 260; i++) { const X = r() * S, Y = r() * S, R = .6 + r() * 1.6; g.fillStyle = `rgba(60,55,40,${.08 + r() * .18})`; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); }
    return c; };
  const NM = { nen: mau('#0008'), noi: mau('#cbb98a55') };
  x.fillRect = function (a, b, w, h) {
    if (canh()) { const f = this.fillStyle; if (f === NM.noi) return;      // ô nền vuông sau thành trấn: lộ góc, bỏ
      if (f instanceof CanvasPattern) { const p = matDat(M.che), g = f; p.setTransform(new DOMMatrix().scale(1 / M.nhin.z)); this.fillStyle = p; P.fillRect.call(this, a, b, w, h); this.fillStyle = g; return; }
      if (h === .07) { if (f === '#6f9a57' && this.nen) { const [na, nb, nw] = this.nen, cx = na + nw / 2; M.trumVe = false; this.fillStyle = '#1d1610'; P.fillRect.call(this, na - .08, nb - .19, nw + .16, .3); this.fillStyle = '#d9c8a2'; P.fillRect.call(this, na, nb - .11, nw, .14); this.fillStyle = '#4f9a3a'; P.fillRect.call(this, a, nb - .11, w, .14); this.fillStyle = '#1d1610'; this.beginPath(); this.moveTo(cx - .2, nb - .52); this.lineTo(cx + .2, nb - .52); this.lineTo(cx, nb - .25); this.fill(); this.fillStyle = f; return; } if (f === NM.nen) this.nen = [a, b, w]; if (w > 2 || (M.trumVe && f !== NM.nen)) { M.trumVe = f === NM.nen; return; } if (f === NM.nen) { this.fillStyle = '#1d1610'; P.fillRect.call(this, a - .05, b - .1, w + .1, .22); this.fillStyle = '#d9c8a2'; P.fillRect.call(this, a, b - .05, w, .12); this.fillStyle = f; return; } this.fillStyle = f === '#6f9a57' ? '#5fa83c' : '#d8402c'; P.fillRect.call(this, a, b - .05, w, .12); this.fillStyle = f; return; } }
    P.fillRect.call(this, a, b, w, h);
  };
  const NET = Object.fromEntries([['#7f9aa055', '#5d7478', 1.16], ['#9db7bb', '#7cc4dc', 1.12], ['#b9cccb', '#b4e2ec', .34], ['#8d7b5a66', '#8a7652', .3], ['#dccdaa', '#f4dba0', .25], ['#a8321f', '#c2341f']].map(a => [mau(a[0]), a]));   // màu cũ -> màu mới, bề rộng mới (ô): sông và đường có viền mực
  x.stroke = function (...a) { const n = M.che === 'bando' && NET[this.strokeStyle]; if (!n) return P.stroke.apply(this, a); const s = this.strokeStyle, w = this.lineWidth; this.strokeStyle = n[1]; if (n[2]) this.lineWidth = n[2]; P.stroke.apply(this, a); this.strokeStyle = s; this.lineWidth = w; };
  const CHU = '700 13.5px "Alegreya Sans",sans-serif'; for (const k of ['fillText', 'strokeText']) x[k] = function (...a) { if (canh()) this.font = CHU; return P[k].apply(this, a); };

  // ---- trận: thanh dưới và thanh con trùm dùng khung chung; đánh trúng thì nổ chữ ngắn cạnh người, không phủ màn hình ----
  const th = (k, a, b, m) => `<div class="cs">${ic(k)}<span class="th"><i style="width:${a / b * 100}%;background:${m}"></i><s>${a}/${b}</s></span></div>`, mon = (k, n) => k ? `<div class="k">${ic(k)}<small>${n}</small></div>` : '<div class="k trong_o"></div>', chieu = (k, t) => `<button class="k t" title="${t}" aria-label="${t}">${ic(k)}<em>${t}</em><u></u><i></i></button>`, HP = +new URLSearchParams(location.search).get('hp') || 276, NGUY = HP < 383 / 4;
  TRAN.innerHTML = `<div class="${NGUY ? 'nguy' : ''}">${NGUY ? '<b class="bao1">Máu thấp: uống thuốc</b>' : ''}${th('khi_huyet', HP, 383, '#d8402c')}<div class="nh2">${mon('thuoc', 3)}${mon('dan', 2)}${mon()}${mon()}</div></div><div>${th('noi_luc', 113, 149, '#3f86c4')}<div class="nh2">${chieu('hoa', 'Hoả chưởng')}${chieu('phong', 'Toàn phong kiếm')}${chieu('loi', 'Lôi trảm')}${chieu('ne_tranh', 'Né')}</div></div>`;
  $('#boss').innerHTML = '<b class="bten">Lang Vương</b><span class="th"><i style="width:78.6%;background:#c2341f"></i><s>1474/1875</s></span>';
  const FX = tao('tt_fx'); FX.style.display = 'none'; document.body.append(FX); let hen = 0;
  const no = (chu, X, Y) => {   // chùm vạch tốc độ quanh chữ, 0,6 giây
    if (it() || document.hidden || M.che !== 'tran') return; const v = M.nhin, D = Math.sin(.72); let g = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + .2, r = i % 2 ? 74 : 62, c = Math.cos(a), s = Math.sin(a) * .68; g += `M${c * 40 - s * 3} ${s * 40 + c * 3}L${c * r} ${s * r}L${c * 40 + s * 3} ${s * 40 - c * 3}Z`; }
    const e = tao('tt_no', `<svg viewBox="-80 -60 160 120"><path d="${g}" fill="#1d1610"/><text y="10">${chu}</text></svg>`); e.style.left = (X - v.x) * v.z + innerWidth / 2 + 'px'; e.style.top = (Y - v.y) * D * v.z + innerHeight / 2 + 'px'; FX.append(e); setTimeout(() => e.remove(), 700);
  };
  const nhip = () => { clearTimeout(hen); if (M.che !== 'tran') return; hen = setTimeout(() => { no('Chém!', 10.6, 6.9); nhip(); }, 4200); };
  TRAN.onclick = e => { const b = e.target.closest('.k.t'); if (!b || b.classList.contains('hoi')) return; b.classList.add('hoi'); const d = b.querySelector('i'); let g = 3; d.textContent = g; const dem = setInterval(() => { d.textContent = --g || ''; if (!g) { clearInterval(dem); b.classList.remove('hoi'); } }, 1000); no({ 'Né': 'Vút!', 'Hoả chưởng': 'Bùng!', 'Lôi trảm': 'Đoàng!' }[b.title] || 'Xoẹt!', b.title === 'Né' ? 8.2 : 10.8, 6.9); nhip(); };

  // ---- vào bản đồ, vào trận ----
  let cu = null; const ghim = tao('tt_ghim', '<i></i>');
  const sau = () => {
    const k = M.che, moi = k !== cu; cu = k; FX.style.display = k === 'tran' ? '' : 'none'; if (!canh()) { clearTimeout(hen); FX.innerHTML = ''; return; }
    canVat(); if (k === 'bando') { $('#nhan').append(ghim); M.nhan.push({ x: 7.5, y: 6.75, e: ghim }); } M.ve(); if (!moi) return; FX.innerHTML = ''; nhip(); if (it()) return;
    C.animate([{ transform: 'scale(1.06)' }, { transform: 'none' }], { duration: 280, easing: 'ease-out' }); if (k === 'tran') { const d = tao('tt_dai', '<b>Lang Vương xuất hiện!</b>'); FX.append(d); setTimeout(() => d.remove(), 1050); }
  };
  const dung0 = M.dung; M.dung = k => { dung0(k); queueMicrotask(sau); }; sau();
})();
