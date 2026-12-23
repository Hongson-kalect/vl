/* LƯƠNG THỰC (the_gioi/134 §10, đợt 1 + 2) — lương / thịt / rượu theo quốc gia. Người chơi và NPC cùng luật.
   Nguồn: dân làng làm ruộng (lương), thợ săn / sơn tặc săn bắn hái lượm (thịt, ít lương), quầy rượu, thương nhân, thợ thủ công ủ rượu (ăn lương),
   nhà có người ở tự trồng / nuôi / ủ khi vùng đang thiếu (tính cả lứa đang lớn), một ít lương chở từ ngoài vào.
   Chia công bằng: khi hàng ít hơn cầu, mỗi người mỗi tháng rút thăm riêng từng món. Số tạm (CF). Tắt: ?lt=0. Nạp sau sinh_ke.js. */
(function () {
  'use strict';
  if (!window.SK || !window.TH || typeof NPCS === 'undefined' || /[?&]lt=0(&|$)/.test(location.search)) return;
  const CF = {
    mon: ['luong', 'thit', 'ruou'], ten: { luong: 'lương', thit: 'thịt', ruou: 'rượu' },
    an: [{ luong: 1 }, { luong: 1, thit: 0.5 }, { luong: 1, thit: 1, ruou: 1 }, { luong: 2, thit: 2, ruou: 2 }],   // một tháng ăn ở mức 0–3
    nong: 11, san: { thit: 8, luong: 1 }, u: 8, ngoai: 0.3,                 // mỗi người làm / tháng; ngoai: lương chở vào / người ăn
    dao: 0.15,                                                             // được / mất mùa ±
    tru: { luong: 4, thit: 2, ruou: 8 },                                   // tích được tối đa bấy nhiêu tháng cầu (thịt hỏng nhanh, rượu để lâu)
    nha: { luong: { thang: 4, sl: 30, vao: 8, gia: 6 }, thit: { thang: 6, sl: 18, vao: 20, gia: 20 }, ruou: { thang: 8, sl: 18, vao: 20, gia: 20 } },   // lứa của một nhà: thời gian, sản lượng, lương bỏ vào (chủ trả theo giá lương), bạc / đơn vị
    trai: 360, tho: 3,                                                     // bạc dựng trại; có người làm thì quy mô × tho
    cho: 0.2, mu: 1.5,                                                     // trại cùng món: chợ nhận chừng cho × cầu mỗi tháng; vượt thì giá bán giảm (sức / số)^mu
    du: 3,                                                                 // nhà chỉ bắt đầu lứa khi (tồn + đang lớn) < cầu × du tháng
    he: [0.15, 0.3, 0.6, 1.2],                                             // giá bữa theo lương đại cảnh giới (khi hàng vừa đủ)
    giaDu: 1.5, giaMin: 0.8, giaMax: 2,                                    // giá theo khan hiếm: tồn = cầu × giaDu thì ×1
    buon: 12, buonLai: 0.3, xa: 3, gan: 1, du2: 1.3,                       // mỗi thương nhân chở mỗi tháng; phần lãi; tháng đi đường xa / láng giềng; chỉ bán phần vượt cầu × du2
    chia: 0.25                                                             // phần tiền ăn trả cho người làm ra lương thực, thịt, rượu
  };
  SK.CF.he = CF.he;
  const LT = window.LT = { CF, dem: {} };
  const dem = (k, n) => { LT.dem[k] = (LT.dem[k] || 0) + (n || 1); };
  // vùng = quốc gia của nút; nút không thuộc nước nào thì tính vào nước đông dân nhất
  let chinhQ = null; QUEN.push(() => { chinhQ = null; });
  const chinh = () => chinhQ || (chinhQ = (() => { const c = {}; NPCS.forEach(p => { const q = (NODE[p.node] || {}).quoc_gia; if (!p.vo && q && q !== 'vo_chu') c[q] = (c[q] || 0) + 1; }); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || 'chung'; })());
  const vungNut = n => { const q = (NODE[n] || {}).quoc_gia; return q && q !== 'vo_chu' ? q : chinh(); };
  const vung = ai => vungNut(ai.node);
  const song = p => !p.chet && !!NODE[p.node] && !(p.giam > S.ngay);
  const nguoiVung = v => NPCS.filter(p => !p.vo && song(p) && vung(p) === v);
  const dan = v => nguoiVung(v).length + (vung(S) === v ? 1 : 0);
  const mua = (v, m, t) => 1 - CF.dao + 2 * CF.dao * RNG.bam(['lt', v, m, t].join('|'));
  const khuon = n => ((DATA.dia_diem || {})[n] || {}).khuon;
  // người làm ra hàng
  const nong = p => (p.cv === 'Dân làng' || p.tp === 'binh_dan') && ['thon', 'tran'].includes(khuon(p.node));
  const san = p => p.tp === 'tho_san' || p.tp === 'son_tac';
  const tuu = p => /Quầy|Tiểu Nhị/.test(p.cv || '') || p.tp === 'thuong_nhan' || p.tp === 'thu_cong';
  LT.nguon = v => { const L = nguoiVung(v), dv = L.filter(p => p.dv).length, k = L.length > dv ? L.length / (L.length - dv) : 1; const r = { nong: L.filter(nong).reduce((s, p) => s + (window.TAI ? TAI.heMua(p.node) : 1), 0), san: L.filter(p => !p.dv && san(p)).length, tuu: L.filter(p => !p.dv && tuu(p)).length }; if (dv) for (const x in r) r[x] *= k; return r; };   // người đứng đầu, cán bộ sinh thêm (nguoi_dau.js) có tá điền vô danh: giữ đúng tỉ lệ người làm ra lương
  const dam = () => { const D = S.lt2 || (S.lt2 = { kho: {}, cau: {}, xin: {}, ti: {}, t: null }); D.quy || (D.quy = {}); D.gia || (D.gia = {}); D.duong || (D.duong = []); return D; };
  // giá theo khan hiếm: tính một lần mỗi tháng, giữ nguyên trong tháng
  const heMon = (v, m) => (dam().gia[v] || {})[m] || 1;
  const giaNV = (v, m) => CF.nha[m].gia * heMon(v, m);
  const cauCua = v => { const c = dam().cau[v]; if (c) return c; const d = dan(v); return { luong: d, thit: d * 0.9, ruou: d * 0.9 }; };
  LT.kho = v => { const K = dam().kho; if (!K[v]) { const c = cauCua(v); K[v] = { luong: Math.round(c.luong * 2), thit: Math.round(c.thit), ruou: Math.round(c.ruou) }; } return K[v]; };
  const cong = (k, m, n) => { k[m] = Math.round(k[m] + n); dem('sinh_' + m, Math.round(n)); };
  // ----- nhà tự trồng / nuôi / ủ -----
  const chuNha = h => { const i = h.ds.find(x => x === 'nc' || (NPCS[x] && !NPCS[x].vo && song(NPCS[x]))); return i == null ? null : i === 'nc' ? S : NPCS[i]; };
  const nhaVung = () => { const o = {}; Object.values((S.gd && S.gd.nha) || {}).forEach(h => { if (h.ds.length && chuNha(h)) (o[vungNut(h.nut)] || (o[vungNut(h.nut)] = [])).push(h); }); return o; };
  const nhaSinh = (v, L, t) => {
    const k = LT.kho(v), c = cauCua(v), lon = {}; CF.mon.forEach(m => lon[m] = 0);
    L.forEach(h => { const x = h.nong; if (!x) return; if (x.xong > t) { lon[x.mon] += x.sl; return; }
      const chu = chuNha(h), tien = Math.round(x.sl * giaNV(v, x.mon) * canhTrai(v, x.mon, soTrai(v, x.mon, h))); cong(k, x.mon, x.sl); chu.bac = (chu.bac || 0) + tien; h.thuKy = (h.thuKy || 0) + tien; dem('nha_thu'); dem('nha_bac', tien); delete h.nong;
      const thue = window.NHA && NHA.CF2 && NHA.CF2.thueKD.trai; if (thue) { const t2 = Math.min(Math.max(0, chu.bac), thue[khuon(h.nut)] || thue.tran); chu.bac -= t2; (S.quy || (S.quy = {}))[h.nut] = (S.quy[h.nut] || 0) + t2; dem('nha_thue', t2); }
      // hai lứa liền lỗ thì NPC đóng trại (mở lại theo moLai như cơ sở khác)
      const lai = tien - (x.von || 0) - ((thue && (thue[khuon(h.nut)] || thue.tran)) || 0);
      h.loTrai = lai <= 0 ? (h.loTrai || 0) + 1 : 0; if (lai <= 0) dem('nha_lo'); if (h.loTrai >= 2 && chu !== S) { (h.dong || (h.dong = {})).trai = 1; h.loTrai = 0; dem('nha_dong'); }
      if (chu === S) log(`Nhà bạn thu được ${x.sl} ${CF.ten[x.mon]}, bán được ${tien} bạc.`, 'g'); });
    dam().duong.forEach(d => { if (d.v === v) lon[d.m] += d.n; });   // hàng đang trên đường cũng tính
    L.forEach(h => { if (h.nong || !(h.ct && h.ct.trai) || (h.dong && h.dong.trai) || !coTay(h)) return;
      const chon = h.ds.includes('nc') ? h.ltChon || 'tu' : 'tu'; if (chon === 'nghi') return;
      const qm = coTho(h) ? CF.tho : 1, von = m => Math.round(CF.nha[m].vao * qm * giaNV(v, 'luong')), lam = m => duLuong(k, c, m, qm) && (chuNha(h).bac || 0) >= von(m);
      let mon = chon === 'tu' ? LT.uoc(h, qm, lon).mon : chon; if (mon && !lam(mon)) mon = null;
      if (!mon) return; const x = CF.nha[mon], sl = Math.max(1, Math.round(x.sl * qm * mua(v, mon + h.nut, t) * (window.TAI && mon === 'luong' ? TAI.heMua(h.nut) : 1)));
      const chu = chuNha(h), tienVon = von(mon); chu.bac = (chu.bac || 0) - tienVon; dem('nha_von', tienVon); if (chu === S && tienVon) log(`Trại nhà bạn bỏ ${tienVon} bạc mua lương thực để ${mon === 'thit' ? 'nuôi' : 'ủ rượu'}.`, 'm');
      if (mon !== 'luong') k.luong -= x.vao * qm; h.nong = { mon, sl, xong: t + x.thang, von: tienVon }; lon[mon] += sl; dem('nha_gieo_' + mon); });
  };
  // người trông trại: người làm, hoặc một người trong nhà đang ở nút đó
  const coTho = h => !!(NPCS[h.lam] && song(NPCS[h.lam]));
  const coTay = h => { const w = NPCS[h.lam]; return !!(w && song(w)) || h.ds.some(i => (i === 'nc' ? S.node === h.nut : NPCS[i] && song(NPCS[i]) && NPCS[i].node === h.nut)); };
  // kho một món so với sức mua một tháng của vùng (1 = đủ một tháng); chỉ đọc, chưa có sổ thì coi như đủ
  LT.muc = (nut, m) => { const v = vungNut(nut), k = S.lt2 && S.lt2.kho[v]; return k ? k[m] / Math.max(1, cauCua(v)[m]) : 1; };
  LT.thieu = nut => { const v = vungNut(nut), k = LT.kho(v), c = cauCua(v); return CF.mon.some(m => k[m] < c[m] * CF.du); };
  // ----- tiền ăn về tay người làm ra, theo giá trị họ làm -----
  LT.thu = (ai, tien) => { const D = dam(), v = vung(ai); D.quy[v] = (D.quy[v] || 0) + tien * CF.chia; };
  const traCong = v => { const D = dam(), tien = D.quy[v] || 0; if (tien < 1) return;
    const g = m => CF.nha[m].gia, w = p => (nong(p) ? CF.nong * g('luong') : 0) + (san(p) ? CF.san.thit * g('thit') + CF.san.luong * g('luong') : 0) + (tuu(p) ? CF.u * g('ruou') : 0);
    const L = nguoiVung(v).map(p => [p, w(p)]).filter(x => x[1] > 0), tong = L.reduce((s, x) => s + x[1], 0); if (!tong) return;
    L.forEach(([p, x]) => p.bac = (p.bac || 0) + Math.floor(tien * x / tong)); D.quy[v] = 0; dem('cong_tra', Math.round(tien)); };
  // ----- cạnh tranh giữa các trại cùng món trong vùng (n: số trại cùng làm, kể cả trại đang xét) -----
  const canhTrai = (v, m, n) => { const x = CF.nha[m], suc = Math.max(2, Math.round(cauCua(v)[m] * CF.cho / (x.sl / x.thang))); return n <= suc ? 1 : Math.pow(suc / n, CF.mu); };
  const soTrai = (v, m, h) => Object.values((S.gd && S.gd.nha) || {}).filter(y => y !== h && y.nong && y.nong.mon === m && vungNut(y.nut) === v).length + 1;
  LT.canh = canhTrai;
  // nuôi, ủ chỉ lấy lương dư (chừa đủ ăn một tháng); trồng lúa dùng giống nhà nên không cần kho vùng
  const duLuong = (k, c, m, qm) => m === 'luong' || k.luong - CF.nha[m].vao * qm >= c.luong;
  // ----- món trại lãi nhất trong các món đang thiếu (lãi / tháng, đã trừ vốn và thuế) -----
  LT.uoc = (h, qm, lon) => { const v = vungNut(h.nut), k = LT.kho(v), c = cauCua(v), thue = ((window.NHA && NHA.CF2 && NHA.CF2.thueKD.trai) || {}), t = thue[khuon(h.nut)] || thue.tran || 0; let mon = null, lai = 0;
    CF.mon.forEach(m => { const x = CF.nha[m]; if ((k[m] + ((lon && lon[m]) || 0)) >= c[m] * CF.du || !duLuong(k, c, m, qm)) return; const l = (x.sl * qm * giaNV(v, m) * canhTrai(v, m, soTrai(v, m, h)) - x.vao * qm * giaNV(v, 'luong') - t) / x.thang; if (l > lai) { lai = l; mon = m; } });
    return { mon, lai }; };
  // ----- thương nhân chở hàng giữa các nước -----
  let keCache = null;
  const lang = (a, b) => { if (!keCache) { keCache = {}; for (const x in ADJ) for (const y in ADJ[x]) { const p = (NODE[x] || {}).quoc_gia, q = (NODE[y] || {}).quoc_gia; if (p && q && p !== q) keCache[p + '|' + q] = keCache[q + '|' + p] = 1; } } return !!keCache[a + '|' + b]; };
  const buon = (vs, t) => {
    const thuong = {}; vs.forEach(v => thuong[v] = nguoiVung(v).filter(p => p.tp === 'thuong_nhan'));
    vs.forEach(a => { let suc = thuong[a].length * CF.buon; if (!suc) return; const k = LT.kho(a), c = cauCua(a);
      vs.filter(b => b !== a).sort((x, y) => lang(a, y) - lang(a, x)).forEach(b => { const kb = LT.kho(b), cb = cauCua(b);
        CF.mon.forEach(m => { const toi = dam().duong.reduce((s, d) => s + (d.v === b && d.m === m ? d.n : 0), 0);
          const n = Math.floor(Math.min(suc, k[m] - c[m] * CF.du2, cb[m] - kb[m] - toi)); if (n <= 0) return;
          k[m] -= n; suc -= n; dam().duong.push({ v: b, m, n, den: t + (lang(a, b) ? CF.gan : CF.xa) }); dem('buon_' + m, n);
          const lai = Math.round(n * giaNV(b, m) * CF.buonLai); thuong[a].forEach(p => p.bac = (p.bac || 0) + lai / thuong[a].length); dem('buon_lai', lai); }); }); });
  };
  // ----- mỗi tháng -----
  LT.sinhThang = () => { const D = dam(), t = TH.idx(); if (D.t === t) return; D.t = t;
    const vs = [...new Set(NPCS.filter(p => !p.vo && song(p)).map(vung))], nha = nhaVung();
    D.duong = D.duong.filter(d => { if (d.den > t) return true; const k = LT.kho(d.v); k[d.m] = Math.round(k[d.m] + d.n); return false; });   // hàng tới nơi
    vs.forEach(v => { const k = LT.kho(v); if (D.xin[v]) { const cu = D.cau[v]; if (cu) CF.mon.forEach(x => D.xin[v][x] = Math.round(cu[x] * 0.7 + D.xin[v][x] * 0.3)); D.cau[v] = D.xin[v]; D.xin[v] = null; }   // cầu làm mượt (NPC ở xa tính dồn vài tháng một lần)
      const n = LT.nguon(v), c = cauCua(v);
      traCong(v);
      cong(k, 'luong', (n.nong * CF.nong + n.san * CF.san.luong + CF.ngoai * dan(v)) * mua(v, 'luong', t));
      cong(k, 'thit', n.san * CF.san.thit * mua(v, 'thit', t));
      const u = Math.min(Math.round(n.tuu * CF.u * mua(v, 'ruou', t)), Math.max(0, k.luong - Math.round(c.luong))); k.luong -= u; cong(k, 'ruou', u);   // quầy chỉ ủ bằng lương dư
      nhaSinh(v, nha[v] || [], t);
      CF.mon.forEach(m => k[m] = Math.min(Math.round(Math.max(c[m], dan(v) * 0.7) * CF.tru[m]), k[m]));
    });
    buon(vs, t);
    vs.forEach(v => { const k = LT.kho(v), c = cauCua(v), ti = D.ti[v] = {}, g = D.gia[v] = {};
      CF.mon.forEach(m => { ti[m] = Math.min(1, k[m] / Math.max(1, c[m])); g[m] = Math.max(CF.giaMin, Math.min(CF.giaMax, Math.sqrt((c[m] * CF.giaDu + 1) / (k[m] + 1)))); }); }); };
  LT.heGia = (ai, muc) => { const v = vung(ai), e = Object.entries(CF.an[muc]), tong = e.reduce((s, [, n]) => s + n, 0); return e.reduce((s, [m, n]) => s + n * heMon(v, m), 0) / tong; };
  const gia0 = SK.gia;
  SK.gia = (ai, k) => Math.max(1, Math.round(gia0(ai, k) * LT.heGia(ai, k)));
  // ----- ăn -----
  // ghi cầu (mức muốn ăn) để tính tỉ lệ chia và để nhà biết nên làm gì
  LT.xin = (ai, muc) => { const D = dam(), v = vung(ai), o = D.xin[v] || (D.xin[v] = { luong: 0, thit: 0, ruou: 0 }); Object.entries(CF.an[muc]).forEach(([m, n]) => o[m] += n); };
  const trung = (ai, m) => { const ti = (dam().ti[vung(ai)] || {})[m]; return ti == null || ti >= 1 || RNG.bam(['ltc', TH.idx(), ai === S ? 'S' : ai.id, m].join('|')) < ti; };   // rút thăm tháng này
  LT.du = (ai, muc) => { const k = LT.kho(vung(ai)), nua = ai !== S && ai.id >= 78 ? 'sau' : 'dau'; return Object.entries(CF.an[muc]).every(([m, n]) => { if (!trung(ai, m)) { dem('tham_' + nua); return false; } if (k[m] < n) { dem('can_' + nua); return false; } return true; }); };
  LT.an = (ai, muc) => { const k = LT.kho(vung(ai)); Object.entries(CF.an[muc]).forEach(([m, n]) => { const x = Math.min(k[m], n); k[m] -= x; dem('an_' + m, x); }); };
  LT.lay = (ai, m, n) => { const k = LT.kho(vung(ai)); if (k[m] < n || !trung(ai, m)) { dem('het_' + m); return false; } k[m] -= n; dem('an_' + m, n); return true; };
  LT.html = () => { const v = vung(S), k = LT.kho(v), c = cauCua(v); return `<p class="m">Nguồn trong vùng (so với sức mua một tháng): ${CF.mon.map(m => `${CF.ten[m]} ${k[m] < c[m] * 0.2 ? '<b>cạn</b>' : k[m] < c[m] ? 'khan' : 'đủ'}`).join(' · ')}. Hàng ít thì chia theo lượt, có tháng bạn chỉ ăn được mức thấp hơn. Giá bữa: ${SK.CF.ten.map((t, i) => `${t} ${SK.gia(S, i)}`).join(' · ')} bạc.</p>`; };
  // ----- người chơi: trại trong nhà -----
  const nhaNg = () => S.nhaO != null && S.gd && S.gd.nha && S.gd.nha[S.nhaO];
  if (window.NHA && NHA.lam) {
    const l0 = NHA.lam, m0 = NHA.html, CHON = { tu: 'tự chọn món thiếu', luong: 'trồng lúa', thit: 'chăn nuôi', ruou: 'ủ rượu', nghi: 'nghỉ' };
    const giaTrai = () => CF.trai;
    NHA.lam = lenh => {
      const [k, x] = lenh.split(':'), h = nhaNg();
      if (k !== 'ltxay' && k !== 'ltchon') return l0(lenh);
      if (!h) return; if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b');
      if (k === 'ltxay') { const g = giaTrai(); h.ct || (h.ct = {}); if (h.ct.trai || S.bac < g) return log('Chưa dựng được trại (cần ' + g + ' bạc).', 'b'); S.bac -= g; h.von = NHA.von(h) + g; h.ct.trai = 1; log(`Dựng trại: ${g} bạc.`, 'g'); }
      else if (CHON[x]) { h.ltChon = x; log(`Trại: ${CHON[x]} (áp dụng từ lứa sau).`, 'm'); }
      if (typeof render === 'function') render();
    };
    const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
    NHA.html = () => {
      let r = m0(); const h = nhaNg(); if (!h) return r; const tai = S.node === h.nut, x = h.nong, ch = h.ltChon || 'tu';
      if (!(h.ct && h.ct.trai)) { if (tai) r += `<div class="m" style="margin-top:6px">Trại (trồng lúa, chăn nuôi, ủ rượu) cần người làm hoặc bạn ở nhà; có người làm thì làm được gấp ${CF.tho}.</div>` + nut('ltxay', `Dựng trại (${giaTrai()} bạc)`); return r; }
      r += `<div class="m" style="margin-top:6px">Trại: ${x ? `đang ${x.mon === 'luong' ? 'trồng lúa' : x.mon === 'thit' ? 'chăn nuôi' : 'ủ rượu'}, còn ${Math.max(0, x.xong - TH.idx())} tháng được ${x.sl} ${CF.ten[x.mon]}` : 'đang trống'} · đã chọn: ${CHON[ch]}${coTay(h) ? '' : ' · <b>không ai trông: thuê người làm hoặc ở nhà</b>'}</div>`;
      if (tai) r += `<div class="row">${Object.keys(CHON).filter(c => c !== ch).map(c => nut('ltchon:' + c, CHON[c])).join('')}</div>`;
      return r;
    };
  }
  const t0 = TH.npcThang;
  TH.npcThang = function () { try { LT.sinhThang(); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); } return t0.apply(this, arguments); };
})();
