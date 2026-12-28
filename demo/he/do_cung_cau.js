/* T0 (the_gioi/200): đo cung cầu nguyên liệu, KHÔNG đổi luật game. KHÔNG nạp trong index.html.
   Trong trình duyệt (tab demo):
     (0,eval)(await (await fetch('he/do_cung_cau.js',{cache:'reload'})).text());
     DCC.chay([12, 31], { thang: 36, bo: 12 });     // chạy nền; đọc window._dcc  → { xong, kq: [...] }
   Số là trung bình mỗi tháng, tính sau `bo` tháng khởi động, gộp theo dải. */
(function () {
  'use strict';
  const doi = ms => new Promise(r => setTimeout(r, ms));
  const DCC = window.DCC = {};
  // chạy trong iframe: móc các đường hàng vào / ra chợ
  const GAN = () => {
    const D = window._d = { on: false, v: {}, chim: 0 };
    const nl = () => TN.nl;
    const cong = (ten, id, n) => { if (!D.on || !n) return; const d = (nl()[id] || {}).d || 0; const o = D.v[ten] || (D.v[ten] = {}); o[d] = (o[d] || 0) + n; };
    const chup = () => { const m = {}; for (const n in S.kho || {}) for (const id in S.kho[n]) m[n + '|' + id] = S.kho[n][id]; return m; };
    D.chup = chup;
    let trong = 0;
    const boc = (obj, fn, ten) => { const f0 = obj && obj[fn]; if (!f0) { (D.thieuMoc || (D.thieuMoc = [])).push(fn); return; }
      obj[fn] = function () { if (trong || !D.on) return f0.apply(this, arguments); const a = chup(); trong++; let r; try { r = f0.apply(this, arguments); } finally { trong--; }
        const b = chup(); for (const k in Object.assign({}, a, b)) { const x = (b[k] || 0) - (a[k] || 0); if (x) cong(ten, k.split('|')[1], x); }
        return r; }; };
    boc(GV, 'sinhThang', 'tu_sinh');
    boc(window.CHD, 'nhap', 'nguoi_ban');
    boc(GV, 'mua', 'npc_mua');
    boc(window.DAN, 'layDuoc', 'duoc_diem_lay');
  };
  DCC.mot = async (lang, op) => {
    const t0 = Date.now(), thang = op.thang || 36, bo = op.bo == null ? 12 : op.bo, fr = document.createElement('iframe'), kq = { lang, thang, bo };
    fr.style.cssText = 'position:fixed;left:-9999px;width:1200px;height:800px';
    fr.src = location.pathname.replace(/[^/]*$/, '') + 'index.html?dd=1&dol=' + lang + '&t=' + t0; document.body.appendChild(fr);
    try {
      await new Promise((ok, no) => { fr.onload = ok; setTimeout(() => no(new Error('iframe không nạp')), 60000); });
      const W = fr.contentWindow, E = x => W.eval(x), co = x => { try { return E(x); } catch (e) { return false; } };
      for (let n = 0; n < 150 && !(W.document.getElementById('st_go') && co('typeof DATA') === 'object' && co('typeof NPCS') === 'object'); n++) await doi(200);
      W.VAN.ep = { hat: 1, lang }; try { W.document.getElementById('st_go').click(); } finally { W.VAN.ep = null; }
      await doi(500); E('(' + GAN + ')()');
      const dau = {}, cuoi = {}, ket = {}; let ketThang = 0, soThang = 0;
      for (let m = 0; m < thang; m++) {
        E('_d.on=' + (m >= bo) + '; S.bac=Math.max(S.bac,500)');
        if (m === bo) Object.assign(dau, JSON.parse(E('JSON.stringify({kho:_d.chup(), chim:GV.chim, bac:NPCS.reduce((a,p)=>a+(p.chet||p.vo?0:p.bac||0),0)})')));
        E('TH.thangQua(true)');
        if (m >= bo) {
          soThang++;
          // NPC đang kẹt bình cảnh: trong tầm mua có món dùng được không, và có đủ tiền không
          const k = JSON.parse(E(`(function(){const r={}; if(!window.BNH) return '{}';
            const nac=p=>typeof dai==='function'?dai(p.nac):0;
            for(const p of NPCS){ if(p.vo||p.chet||(p.bt||0)>0) continue; const thieu=BNH.thieuNpc(p); if(!thieu.length) continue;
              const d=nac(p), o=r[d]||(r[d]={ket:0,khongCoHang:0,khongDuTien:0,muaDuoc:0}); o.ket++;
              let co=false, du=false; const tien=(p.bac||0)-(window.GC?GC.giu(p):0);
              for(const nd in S.kho||{}){ const h=NHO.hop(p.node,nd,4); if(h>3) continue; for(const id in S.kho[nd]){ if(!S.kho[nd][id]) continue; if(BNH.diem(id,p.nac+1,thieu)<=0) continue; co=true; if(GV.gia(id,nd)*(1+.25*h)<=tien){du=true;break;} } if(du) break; }
              if(!co) o.khongCoHang++; else if(!du) o.khongDuTien++; else o.muaDuoc++; }
            return JSON.stringify(r); })()`));
          for (const d in k) { const o = ket[d] || (ket[d] = { ket: 0, khongCoHang: 0, khongDuTien: 0, muaDuoc: 0 }); for (const x in k[d]) o[x] += k[d][x]; }
        }
        await doi(0);
      }
      Object.assign(cuoi, JSON.parse(E(`JSON.stringify({kho:_d.chup(), chim:GV.chim, bac:NPCS.reduce((a,p)=>a+(p.chet||p.vo?0:p.bac||0),0),
        npc:NPCS.filter(p=>!p.chet&&!p.vo).length, nut:Object.keys(S.kho||{}).length,
        khoTL:(function(){const o={}; for(const k in (S.tgx&&S.tgx.tl)||{}) for(const d in S.tgx.tl[k].kho||{}) o[d]=(o[d]||0)+S.tgx.tl[k].kho[d]; return o;})(),
        dai:(function(){const o={}; for(const id in TN.nl) o[id]=TN.nl[id].d; return o;})(), ddDem:(window.DAN&&DAN.dem)||{}, thieuMoc:_d.thieuMoc||[], v:_d.v})`)));
      const theoDai = m => { const o = {}; for (const k in m) { const d = cuoi.dai[k.split('|')[1]] || 0; o[d] = (o[d] || 0) + m[k]; } return o; };
      const tb = v => Math.round(v / soThang * 10) / 10, bang = {};
      const dat = (d, ten, v) => { (bang[d] || (bang[d] = {}))[ten] = v; };
      for (const ten in cuoi.v) for (const d in cuoi.v[ten]) dat(d, ten, tb(cuoi.v[ten][d]));
      const a = theoDai(dau.kho), b = theoDai(cuoi.kho);
      for (const d of new Set(Object.keys(a).concat(Object.keys(b), Object.keys(bang)))) {
        const x = bang[d] || {}, biet = (x.tu_sinh || 0) + (x.nguoi_ban || 0) + (x.npc_mua || 0) + (x.duoc_diem_lay || 0);
        dat(d, 'khac', Math.round((((b[d] || 0) - (a[d] || 0)) / soThang - biet) * 10) / 10); dat(d, 'ton_dau', a[d] || 0); dat(d, 'ton_cuoi', b[d] || 0);
      }
      for (const d in ket) for (const x in ket[d]) ket[d][x] = tb(ket[d][x]);
      Object.assign(kq, { npc: cuoi.npc, nut: cuoi.nut, bang, ket, khoTheLuc: cuoi.khoTL, bacChimThang: tb(cuoi.chim - dau.chim), bacNpcDau: Math.round(dau.bac), bacNpcCuoi: Math.round(cuoi.bac), duocDiem: cuoi.ddDem, thieuMoc: cuoi.thieuMoc });
    } catch (e) { kq.loi = String((e && e.stack) || e).slice(0, 600); }
    kq.giay = Math.round((Date.now() - t0) / 1000); fr.remove(); return kq;
  };
  DCC.chay = (ds, op) => { const R = window._dcc = { xong: false, kq: [] }; (async () => { for (const l of ds) R.kq.push(await DCC.mot(l, op || {})); R.xong = true; })(); return 'chạy nền ' + ds.length + ' làng; đọc window._dcc'; };
})();
