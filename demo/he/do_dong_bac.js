/* Đo dòng bạc (the_gioi/200 §11): bạc sinh và huỷ ở dòng mã nào. KHÔNG đổi luật, KHÔNG nạp trong index.html.
   Trong trình duyệt (tab demo):
     (0,eval)(await (await fetch('he/do_dong_bac.js',{cache:'reload'})).text());
     DDB.chay([12, 31], { thang: 36, bo: 12 });     // chạy nền; đọc window._ddb
   Gắn getter/setter vào mọi túi giữ bạc; mỗi lần số dư đổi thì cộng vào «file:dòng» gây ra. Chuyển khoản tự triệt tiêu.
   `lech` = phần đổi tổng không ghi được (túi mới tạo giữa tháng, vật bị thay cả cục). */
(function () {
  'use strict';
  const doi = ms => new Promise(r => setTimeout(r, ms));
  const DDB = window.DDB = {};
  const GAN = () => {
    const D = window._b = { on: false, net: {}, vao: {}, ra: {} };
    const noi = () => { const s = new Error().stack.split('\n'); for (let i = 1; i < s.length; i++) { const m = /([a-z0-9_]+\.js)[^:\s]*:(\d+):\d+/.exec(s[i]); if (!m || /^do_/.test(m[1]) || (m[1] === 'so_tl.js' && (m[2] === '21' || m[2] === '22'))) continue; return m[1] + ':' + m[2]; } return 'khong_ro'; };
    const ghi = (loai, d) => { if (!D.on || !d || !isFinite(d)) return; const k = loai + '|' + noi(); D.net[k] = (D.net[k] || 0) + d; };
    const moc = new WeakMap();
    const gan = (o, k, loai) => { if (!o || typeof o !== 'object') return; let s = moc.get(o); if (!s) moc.set(o, s = {}); if (s[k]) return; s[k] = 1; let v = o[k] || 0;
      Object.defineProperty(o, k, { enumerable: true, configurable: true, get: () => v, set: x => { ghi(loai, (x || 0) - (v || 0)); v = x; } }); };
    const tuDien = (cha, k, loai) => { if (!cha) return; const g = cha[k] || {}; if (g.__ddb) return; const p = new Proxy(g, { set: (t, key, x) => { if (typeof x === 'number') ghi(loai, x - (t[key] || 0)); t[key] = x; return true; }, get: (t, key) => key === '__ddb' ? true : t[key] }); cha[k] = p; };
    D.ganHet = () => {
      NPCS.forEach(p => { gan(p, 'bac', 'npc'); p.tk || (p.tk = {}); gan(p.tk, 'gui', 'tien_gui'); });
      gan(S, 'bac', 'nguoi_choi');
      for (const k in (S.tgx && S.tgx.tl) || {}) gan(S.tgx.tl[k], 'bac', 'the_luc');
      tuDien(S, 'quy', 'quy_noi');
      if (S.lt2) tuDien(S.lt2, 'quy', 'quy_luong');
      for (const id in (S.gd && S.gd.nha) || {}) gan(S.gd.nha[id].kho, 'bac', 'kho_nha');
      if (S.nvc) gan(S.nvc, 'quy', 'quy_viec_cong');
      for (const i in S.treo || {}) gan(S.treo[i], 'bac', 'treo_thuong');
      ((S.nho && S.nho.ds) || []).forEach(h => h && h.gui != null && gan(h, 'gui', 'coc_nho'));
    };
    D.tong = () => { const t = { npc: 0, npc_chet: 0, nguoi_choi: S.bac || 0, tien_gui: 0, the_luc: 0, quy_noi: 0, quy_luong: 0, kho_nha: 0, quy_viec_cong: (S.nvc && S.nvc.quy) || 0, treo_thuong: 0, coc_nho: 0 };
      NPCS.forEach(p => { t[p.chet || p.vo ? 'npc_chet' : 'npc'] += p.bac || 0; t.tien_gui += (p.tk && p.tk.gui) || 0; });
      for (const k in (S.tgx && S.tgx.tl) || {}) t.the_luc += S.tgx.tl[k].bac || 0;
      for (const k in S.quy || {}) t.quy_noi += S.quy[k] || 0;
      for (const k in (S.lt2 && S.lt2.quy) || {}) t.quy_luong += S.lt2.quy[k] || 0;
      for (const id in (S.gd && S.gd.nha) || {}) t.kho_nha += (S.gd.nha[id].kho || {}).bac || 0;
      for (const i in S.treo || {}) t.treo_thuong += S.treo[i].bac || 0;
      ((S.nho && S.nho.ds) || []).forEach(h => { if (h) t.coc_nho += h.gui || 0; });
      return t; };
    D.nvcChim = () => (window.GV ? GV.chim : 0);
  };
  DDB.mot = async (lang, op) => {
    const t0 = Date.now(), thang = op.thang || 36, bo = op.bo == null ? 12 : op.bo, fr = document.createElement('iframe'), kq = { lang, thang, bo };
    fr.style.cssText = 'position:fixed;left:-9999px;width:1200px;height:800px';
    fr.src = location.pathname.replace(/[^/]*$/, '') + 'index.html?dd=1&dol=' + lang + '&t=' + t0; document.body.appendChild(fr);
    try {
      await new Promise((ok, no) => { fr.onload = ok; setTimeout(() => no(new Error('iframe không nạp')), 60000); });
      const W = fr.contentWindow, E = x => W.eval(x), co = x => { try { return E(x); } catch (e) { return false; } };
      for (let n = 0; n < 150 && !(W.document.getElementById('st_go') && co('typeof DATA') === 'object' && co('typeof NPCS') === 'object'); n++) await doi(200);
      E('Error.stackTraceLimit=12');
      W.VAN.ep = { hat: 1, lang }; try { W.document.getElementById('st_go').click(); } finally { W.VAN.ep = null; }
      await doi(500); E('(' + GAN + ')()');
      let dau = null, chim0 = 0;
      for (let m = 0; m < thang; m++) {
        E('S.bac=Math.max(S.bac,500); _b.ganHet(); _b.on=' + (m >= bo));
        if (m === bo) { dau = JSON.parse(E('JSON.stringify(_b.tong())')); chim0 = E('_b.nvcChim()'); }
        E('TH.thangQua(true); _b.on=false');
        await doi(0);
      }
      const cuoi = JSON.parse(E('JSON.stringify(_b.tong())')), net = JSON.parse(E('JSON.stringify(_b.net)')), n = thang - bo;
      const tong = t => Object.values(t).reduce((a, x) => a + x, 0), tb = v => Math.round(v / n);
      const dong = {}, tui = {};
      for (const k in net) { const [loai, cho] = k.split('|'); dong[cho] = (dong[cho] || 0) + net[k]; tui[loai] = (tui[loai] || 0) + net[k]; }
      const file = {}; for (const c in dong) { const f = c.split(':')[0]; file[f] = (file[f] || 0) + dong[c]; }
      const ds = o => Object.entries(o).map(([k, v]) => [k, tb(v)]).filter(x => x[1]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
      const ghiDuoc = Object.values(dong).reduce((a, x) => a + x, 0);
      Object.assign(kq, { dau, cuoi, doiThang: tb(tong(cuoi) - tong(dau)), ghiThang: tb(ghiDuoc), lech: tb(tong(cuoi) - tong(dau) - ghiDuoc),
        lechTui: Object.fromEntries(Object.keys(cuoi).map(k => [k, tb(cuoi[k] - dau[k] - (tui[k] || 0))]).filter(x => x[1])),
        sinhTheoDong: tb(Object.values(dong).filter(v => v > 0).reduce((a, x) => a + x, 0)), huyTheoDong: tb(Object.values(dong).filter(v => v < 0).reduce((a, x) => a + x, 0)),
        file: ds(file), dong: ds(dong).slice(0, 60), bacChim: tb(E('_b.nvcChim()') - chim0) });
    } catch (e) { kq.loi = String((e && e.stack) || e).slice(0, 600); }
    kq.giay = Math.round((Date.now() - t0) / 1000); fr.remove(); return kq;
  };
  DDB.chay = (ds, op) => { const R = window._ddb = { xong: false, kq: [] }; (async () => { for (const l of ds) R.kq.push(await DDB.mot(l, op || {})); R.xong = true; })(); return 'chạy nền ' + ds.length + ' làng; đọc window._ddb'; };
})();
