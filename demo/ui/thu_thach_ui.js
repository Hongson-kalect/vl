/* thu_thach_ui.js — TROUI, bước 6.11 (the_gioi/185 đợt T2): khung canvas chung cho các trò nhỏ: đồng hồ, nhận ngón / chuột, đếm chuẩn bị, vẽ. KHÔNG chấm điểm, không biết luật (luật: he/tro_nho.js, he/tro/*.js).
   Mỗi trò một hàm vẽ ở demo/ui/tro/<mã>.js: TROUI.dangKy('M1', (g, W, H, p) => { ... }). g: bút canvas đã theo px màn hình; W, H cỡ khung (px); p: lượt chơi của TRO.mo (p.de đề, p.tt trạng thái, p.tt.t ms; chỉ đọc). Hàm vẽ được gọi mỗi khung hình trên nền đã xoá.
   Hình là bản tạm, màu lấy ở TROUI.MAU; thay hình chỉ sửa file trong ui/tro/.
   Một ngón: ngón thứ hai bị bỏ qua. Đồng hồ bài tính bằng thời gian các khung hình, mỗi khung tối đa 100 ms: ẩn tab hay máy khựng thì bài đứng chờ, không trôi mất. */
(function () {
  'use strict';
  if (!window.TRO) return;
  const VE = {}, D = TRO.D, KHUNG_MAX = 100, NGHI_CUOI = 700;
  const UI = window.TROUI = { VE, dang: null, MAU: { giay: '#f1e6cb', muc: '#2a2016', nhat: '#a89876', son: '#a8321f', vang: '#e0a458', dung: '#4d7a4a' } };
  UI.dangKy = (ma, f) => { VE[ma] = f; };
  // điểm chạm trên màn → toạ độ 0–1 của khung chơi (chạm ngoài khung thì kẹp về mép: «chạm bất kỳ đâu» vẫn tính)
  const toaDo = (o, e) => { const b = o.cv.getBoundingClientRect(); return { x: TRO.kep((e.clientX - b.left) / b.width, 0, 1), y: TRO.kep((e.clientY - b.top) / b.height, 0, 1) }; };

  function dungKhung(o) {
    const el = o.el = document.createElement('div'); el.id = 'u-tro';
    el.style.cssText = 'position:fixed;inset:0;z-index:3000;background:#17120dee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;touch-action:none;overscroll-behavior:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;color:' + UI.MAU.giay;
    const dau = document.createElement('div'); dau.style.cssText = 'text-align:center;max-width:420px;padding:0 12px;font-size:14px'; dau.innerHTML = '<b style="font-size:18px">' + o.ten + '</b><br>' + o.hd; el.appendChild(dau);
    const gio = document.createElement('div'); gio.style.cssText = 'height:6px;background:#ffffff33;border-radius:3px;overflow:hidden'; o.gio = document.createElement('div'); o.gio.style.cssText = 'height:100%;width:100%;background:' + UI.MAU.vang; gio.appendChild(o.gio); const giua = document.createElement('div'); giua.style.cssText = 'display:flex;flex-direction:column;gap:6px'; el.appendChild(giua); giua.appendChild(gio);
    const cv = o.cv = document.createElement('canvas'); cv.style.cssText = 'display:block;border-radius:6px;background:' + UI.MAU.giay + ';touch-action:none'; giua.appendChild(cv);
    const chan = document.createElement('div'); el.appendChild(chan);
    if (o.thu) { const b = document.createElement('button'); b.className = 'u-btn'; b.style.cssText = 'min-height:44px;min-width:120px;color:' + UI.MAU.muc; b.textContent = LOI.t('tht.nut.thoi'); b.onclick = () => ket(o, true); b.onpointerdown = e => e.stopPropagation(); chan.appendChild(b); }
    o.co = () => {
      const ngang = innerWidth > innerHeight && innerHeight < 620;   // điện thoại nằm ngang: chữ bên trái, nút bên phải, khung chiếm hết chiều cao
      el.style.flexDirection = ngang ? 'row' : 'column'; dau.style.width = ngang ? '190px' : ''; chan.style.cssText = ngang ? 'width:190px;text-align:center' : 'height:44px';
      const w = Math.max(200, Math.floor(Math.min(innerWidth - (ngang ? 400 : 16), 420, (innerHeight - (ngang ? 30 : 170)) * D.ti_le))), h = Math.round(w / D.ti_le), dpr = Math.min(3, window.devicePixelRatio || 1);
      o.W = w; o.H = h; o.dpr = dpr; cv.style.width = gio.style.width = w + 'px'; cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    };
    o.co(); document.body.appendChild(el);
    const gui = (kieu, e) => { if (o.pha !== 'choi') return; const lech = e.timeStamp > 0 && o.moc ? TRO.kep(e.timeStamp - o.moc, 0, KHUNG_MAX) : 0; o.phien.nhap(Object.assign({ t: o.t + lech, kieu }, toaDo(o, e))); };
    el.addEventListener('pointerdown', e => { e.preventDefault(); if (o.ngon != null || e.button > 0) return; o.ngon = e.pointerId; o.cuoi = e; try { el.setPointerCapture(e.pointerId); } catch (x) { } gui('cham', e); });
    el.addEventListener('pointermove', e => { if (e.pointerId !== o.ngon) return; o.cuoi = e; gui('keo', e); });
    const nha = e => { if (e.pointerId !== o.ngon) return; o.ngon = null; gui('nha', e); };
    el.addEventListener('pointerup', nha); el.addEventListener('pointercancel', nha); el.addEventListener('lostpointercapture', nha);
    ['contextmenu', 'wheel', 'touchmove'].forEach(k => el.addEventListener(k, e => e.preventDefault(), { passive: false }));   // không cuộn trang, giữ lâu không ra trình đơn
    o.phim = e => { if (!e.ctrlKey && !e.metaKey && !e.altKey && !/^F\d/.test(e.key)) { e.stopPropagation(); if (/^(Tab|Enter| |Arrow)/.test(e.key)) e.preventDefault(); } };   // phím tắt mở bảng không chạy khi đang trong bài
    window.addEventListener('keydown', o.phim, true); window.addEventListener('resize', o.co);
  }

  function khungHinh(o, now) {
    if (UI.dang !== o) return;
    const dt = o.moc ? TRO.kep(now - o.moc, 0, KHUNG_MAX) : 0; o.moc = now;
    try {
      const p = o.phien, g = o.cv.getContext('2d');
      if (o.pha === 'cho') { o.cho -= dt; if (o.cho <= 0) { o.pha = 'choi'; if (o.ngon != null && TRO.DS[p.ma].giuTruoc) p.nhap(Object.assign({ t: 0, kieu: 'cham' }, toaDo(o, o.cuoi))); } }
      else if (o.pha === 'choi') { o.t += dt; if (p.toi(o.t)) o.pha = 'xong'; }
      else { o.nghi += dt; if (o.nghi >= NGHI_CUOI) return ket(o); }
      g.setTransform(o.dpr, 0, 0, o.dpr, 0, 0); g.clearRect(0, 0, o.W, o.H); g.globalAlpha = 1; VE[p.ma](g, o.W, o.H, p);
      o.gio.style.width = 100 * (1 - p.tt.t / p.de.han) + '%';
      if (o.pha !== 'choi') { g.globalAlpha = 1; g.fillStyle = UI.MAU.muc; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 26px Cambria,serif'; g.fillText(o.pha === 'cho' ? LOI.t('tht.chuan_bi') : LOI.t('tht.khop', { diem: p.diem() }), o.W / 2, 28); }
    } catch (e) { console.error('trò ' + o.phien.ma, e); return ket(o, false, true); }
    requestAnimationFrame(t => khungHinh(o, t));
  }
  // đóng khung rồi mới báo kết quả
  function ket(o, thoi, hong) { if (UI.dang !== o) return; UI.dong(); if (hong) return o.loi && o.loi(); if (thoi) return o.thoi && o.thoi(); o.xong({ diem: o.phien.diem(), nhat: o.phien.nhat }); }

  // mở một bài. o: { de, ten, hd, thu (có nút Thôi), xong({ diem, nhat }), thoi(), loi() khi phần vẽ hỏng }
  UI.mo = function (o) {
    UI.dong(); o = UI.dang = Object.assign({ pha: 'cho', cho: D.chuan_bi, t: 0, moc: 0, nghi: 0, ngon: null }, o, { phien: TRO.mo(o.de) });
    dungKhung(o); requestAnimationFrame(t => khungHinh(o, t)); return o;
  };
  // kết thúc ngay ở trạng thái hiện tại (ca kiểm dùng thay cho vòng khung hình)
  UI.ketThuc = () => { if (UI.dang) ket(UI.dang); };
  // đóng, không báo gì
  UI.dong = function () { const o = UI.dang; if (!o) return; UI.dang = null; window.removeEventListener('keydown', o.phim, true); window.removeEventListener('resize', o.co); o.el.remove(); };
})();
