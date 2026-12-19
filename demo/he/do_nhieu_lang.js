/* Kiểm tất định + nạp lưu nhiều làng một lệnh (T1, the_gioi/138). KHÔNG nạp trong index.html.
   Mỗi làng chạy trong một iframe mới (trang sạch: tránh bộ nhớ đệm / biến module rò rỉ giữa các làng), tuần tự.
   Dùng trong trình duyệt (tab demo, cổng 8810):
     (0,eval)(await (await fetch('he/do_nhieu_lang.js',{cache:'reload'})).text());
     DOL.chay([12, 31, 40, 5], { thang: 12 });          // chạy nền; kết quả vào window._dol
     // sau đó đọc: window._dol  → { xong, kq: [{ i, nut, tatDinh, luuNap, tkMoiMoc, ham, kb, loi, giay }] }
   Mỗi làng ~1 phút (DO.kiemTra). Nhớ tự nạp lại cache file JS vừa sửa: fetch(f,{cache:'reload'}) rồi location.reload() trước khi chạy. */
(function () {
  'use strict';
  const doi = ms => new Promise(r => setTimeout(r, ms));
  const DOL = window.DOL = {};
  DOL.mot = async (i, thang) => {
    const t0 = Date.now(), fr = document.createElement('iframe'), kq = { i };
    fr.style.cssText = 'position:fixed;left:-9999px;width:1200px;height:800px';
    fr.src = location.pathname.replace(/[^/]*$/, '') + 'index.html?dol=' + i + '&t=' + t0;
    document.body.appendChild(fr);
    try {
      await new Promise((ok, no) => { fr.onload = ok; setTimeout(() => no(new Error('iframe không nạp')), 60000); });
      const W = fr.contentWindow;
      const E = x => { try { return W.eval(x); } catch (e) { return undefined; } };   // const / let ở cấp script không nằm trên window → đọc bằng eval trong iframe
      for (let n = 0; n < 100 && !(W.document.getElementById('st_go') && E('typeof DATA') === 'object' && E('typeof TG') === 'object' && E('typeof NPCS') === 'object'); n++) await doi(200);
      const js = await (await fetch('he/do_npc.js', { cache: 'reload' })).text();
      W.eval(js);
      const nVill = E("DATA.ban_do.nut.filter(n => n.tier === 'T4' && DATA.dia_diem[n.id] && ADJ[n.id] && Object.keys(ADJ[n.id]).length).length");
      const r = W.Math.random; W.Math.random = () => (i + 0.5) / nVill;
      try { W.document.getElementById('st_go').click(); } finally { W.Math.random = r; }
      await doi(500); kq.nut = E('S.node'); kq.npc = E('NPCS.length');
      const loi = []; const bat = e => loi.push(String((e && e.message) || e).slice(0, 120));
      W.addEventListener('error', e => bat(e.error || e.message));
      await doi(50);
      const k = E('DO').kiemTra(thang || 12);   // đồng bộ ~1 phút trong iframe
      Object.assign(kq, { tatDinh: k.tatDinh, luuNap: k.luuNap, tkMoiMoc: k.tkMoiMoc, ham: k.ham, kb: k.kichThuocS && k.kichThuocS.tongKB, loi });
      kq.dem = E('JSON.stringify((S.gd && S.gd.dem) || {})');
      const bl = E('window.BOT_KQ && window.BOT_KQ.loi'); if (bl && bl.length) kq.loi = loi.concat(bl.slice(0, 3).map(String));
    } catch (e) { kq.loi = [String(e && e.message || e)]; }
    kq.giay = Math.round((Date.now() - t0) / 1000);
    fr.remove(); return kq;
  };
  // đo số liệu: chạy `thang` tháng ngầm ở làng i (một iframe sạch) rồi trả giá trị của biểu thức `bt` (JS, chạy trong iframe). Ví dụ DOL.do(12, 24, "JSON.stringify(S.xh.dem)").
  DOL.do = async (i, thang, bt) => {
    const fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;left:-9999px;width:1200px;height:800px';
    fr.src = location.pathname.replace(/[^/]*$/, '') + 'index.html?dol=' + i + '&t=' + Date.now(); document.body.appendChild(fr);
    try {
      await new Promise((ok, no) => { fr.onload = ok; setTimeout(() => no(new Error('iframe không nạp')), 60000); });
      const W = fr.contentWindow, E = x => { try { return W.eval(x); } catch (e) { return String(e); } };
      for (let n = 0; n < 100 && !(W.document.getElementById('st_go') && E('typeof DATA') === 'object' && E('typeof NPCS') === 'object'); n++) await doi(200);
      const nV = E("DATA.ban_do.nut.filter(n => n.tier === 'T4' && DATA.dia_diem[n.id] && ADJ[n.id] && Object.keys(ADJ[n.id]).length).length");
      const r = W.Math.random; W.Math.random = () => (i + 0.5) / nV; try { W.document.getElementById('st_go').click(); } finally { W.Math.random = r; }
      await doi(500); E('(function(){for(let m=0;m<' + thang + ';m++){S.bac=Math.max(S.bac,500);TH.thangQua(true);}})()');
      return E(bt);
    } finally { fr.remove(); }
  };
  DOL.chay = (ds, op) => {
    op = op || {}; const R = window._dol = { xong: false, kq: [], bat: Date.now() };
    (async () => { for (const i of ds) R.kq.push(await DOL.mot(i, op.thang || 12)); R.xong = true;
      R.dat = R.kq.every(x => x.tatDinh && x.luuNap && x.tkMoiMoc && x.ham && !(x.loi && x.loi.length)); })();
    return 'chạy nền ' + ds.length + ' làng; đọc window._dol';
  };
})();
