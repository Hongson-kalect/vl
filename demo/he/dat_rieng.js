/* ĐẤT RIÊNG, bản thử X1 (the_gioi/204 §5–§8, §15). Chỉ có việc khi người chơi đã thuê lô (S.dat); chưa thuê thì ván không đổi.
   Thuê lô bậc Nghèo ở trấn / thành. Xây ở thanh_3d.html?xay=1 (ui/nut_3d.js mở). Người làm: treo bảng, sang tháng NPC quanh đó TỰ CÂN NHẮC
   (CN «xin_viec_nha_lam», như bảng tuyển thue_bang.js). Vườn dược (phẩm 1–2) và Ruộng ra hàng vào KHO LÔ; muốn ra bạc phải bán ở chợ. Số tạm (DATR.CF).
   Dữ liệu: S.dat = { nut, cap, ds: [{k,id,x,z,xong,dg,tho,cay,con,no}], duong, treo, don, kho: { mãNL | 'luong': số } }. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.TH || !window.LOI) return;
  const CF = { coc: 150, to: 30, tang: ['T1', 'T2', 'T3'], cong: 68 /* 0,45 L */, muc: [68, 100, 150, 220] /* mức chủ chọn khi treo bảng */, lam: ['vuon', 'ruong'], o: 4, pham: 2,
    ruong: { thang: 4, sl: 90, giong: 144 }, kho: 180 /* đủ một lứa vườn + một lứa ruộng */, khoThem: 200, cho: 40, noToiDa: 2, hien: 5, gio: 3 /* chỗ ở mỗi nhà */ };
  const moi = () => ({ cap: 0, ds: [], duong: [], o: 2, kho: {}, don: [] });
  const ghi = (k, b, c) => { if (typeof log === 'function') log(LOI.t(k, b), c || 'b'); };
  const NL = () => (window.TN && TN.nl) || {};
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const thang = () => TH.idx() + 1;                                   // cùng cách đánh số với màn xây
  const xong = o => o.xong <= thang();
  const hoatDong = o => CF.lam.includes(o.id) && xong(o) && o.dg;
  const tenHang = k => (k === 'luong' ? LOI.t('dat.luong_thuc') : (NL()[k] || {}).t || k);
  const suc = d => CF.kho + CF.khoThem * d.ds.filter(o => o.id === 'kho' && xong(o) && o.dg).length;
  const trongKho = d => Object.values(d.kho).reduce((s, n) => s + n, 0);
  const choO = d => CF.gio * d.ds.filter(o => o.id === 'nhao' && xong(o) && o.dg).length;
  const oXa = d => d.ds.filter(o => o.tho != null && NPCS[o.tho] && NPCS[o.tho].datXa).length;

  // ---------- cây của vườn: dược liệu phẩm 1–2 ở quanh nút ----------
  const cay = (d, o) => {
    const tho = o.tho != null ? o.tho : null;
    let ds = [];
    try { if (window.VUON) ds = VUON.giong({ nut: d.nut, ds: [], lam: tho }).filter(id => NL()[id] && NL()[id].d <= CF.pham && NL()[id].h === 'pho_thong'); } catch (e) { if (window.BOT_LOI) BOT_LOI(e); }
    if (!ds.length) ds = Object.keys(NL()).filter(id => NL()[id].g === 'duoc_lieu' && NL()[id].d === 1 && NL()[id].h === 'pho_thong').slice(0, 2);
    return ds.sort((a, b) => giaGiong(d, a) - giaGiong(d, b) || (a < b ? -1 : 1)).slice(0, 4);   // giống rẻ đứng trước, là mặc định
  };
  const luaThang = id => (window.VUON ? VUON.CF.tg[NL()[id].d] : 3);
  const luaSl = id => CF.o * (window.VUON ? VUON.CF.sl[NL()[id].d] : 20);
  const giaGiong = (d, id) => CF.o * (window.VUON ? VUON.giaGiong({ nut: d.nut }, id) : 25);

  // ---------- người làm ----------
  const cho = d => d.ds.filter(o => CF.lam.includes(o.id) && xong(o) && o.dg && o.tho == null);
  const thoiViec = (d, o) => { const p = NPCS[o.tho]; if (p) { if (p.gdinh === 'dat') { delete p.gdinh; if (p.datNha) p.nha = p.datNha; } delete p.datXa; delete p.datNha; } delete o.tho; delete o.no; };
  const hoVe = p => Object.values(S.hv || {}).some(c => c && c.id === p.id);   // đang làm hộ vệ của bạn
  const muon = (d, p, cong) => {
    if (!window.CN || !CN.hd || !CN.hd.xin_viec_nha_lam || !window.TBANG) return null;
    const r = CN.xet(p, 'xin_viec_nha_lam', { khoa: TH.idx() + '|dat', aff: typeof hcEff === 'function' ? hcEff(p) : p.hc || 0, chu: S, chuNac: S.nac || 1, than: false, cong, xa: p.node !== d.nut, rui: 0, hopNghe: !!(p.ng && Object.keys(p.ng).length) });
    return r.diem > TBANG.CF.nhieu * CN.G() ? r.diem : null;
  };
  const nopDon = d => {
    d.don = [];
    if (!d.treo || !cho(d).length) return;
    const gan = new Set(window.NHA && NHA.tb ? NHA.tb.quanh(d.nut) : [d.nut]); gan.add(d.nut);
    const conCho = choO(d) - oXa(d), o = [];
    for (const p of NPCS) {
      if (!song(p) || p.di || p.gdinh != null || p.chu != null || hoVe(p) || !gan.has(p.node) || (p.node !== d.nut && conCho <= 0)) continue;
      const diem = muon(d, p, d.cong || CF.cong); if (diem != null) o.push([diem, p.id]);
    }
    d.don = o.sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, CF.hien).map(x => x[1]);
  };
  const nhan = (d, id) => {
    const o = cho(d)[0], p = NPCS[id];
    if (!o) return ghi('dat.het_cho');
    if (!song(p) || p.di || p.gdinh != null || p.chu != null || hoVe(p)) return;
    if (p.node !== d.nut && choO(d) - oXa(d) <= 0) return ghi('dat.can_nha');   // bảng đơn dựng từ đầu tháng: chỗ ở có thể đã hết
    o.tho = p.id; o.cong = d.cong || CF.cong; p.gdinh = 'dat';
    if (p.node !== d.nut) p.datXa = 1;
    const goc = p.nha || p.node; if (goc !== d.nut) p.datNha = goc;   // như gia đinh: ở nút của lô, nếu không di_chuyen.js cho đi "về nhà" mỗi tháng
    p.node = p.nha = d.nut; p.di = null;
    d.don = d.don.filter(i => i !== id); if (!cho(d).length) { d.treo = false; d.don = []; }
    ghi('dat.da_nhan', { ten: p.ten, cong: o.cong }, 'g');
  };

  // ---------- một tháng ----------
  const lamViec = d => {
    let tra = 0, day = false;
    for (const o of d.ds) {
      if (o.tho == null) continue;
      const p = NPCS[o.tho];
      if (!song(p) || p.gdinh !== 'dat') { ghi('dat.mat', { ten: p ? p.ten : '?' }); thoiViec(d, o); continue; }
      p.node = p.nha = d.nut;
      if (!hoatDong(o)) continue;
      const cong = o.cong || CF.cong;
      if (S.bac < cong) {
        o.no = (o.no || 0) + 1;
        if (o.no >= CF.noToiDa) { ghi('dat.bo', { ten: p.ten }); thoiViec(d, o); } else ghi('dat.thieu_cong', { ten: p.ten });
        continue;
      }
      S.bac -= cong; p.bac = (p.bac || 0) + cong; tra += cong; delete o.no;
      if (trongKho(d) >= suc(d)) { day = true; continue; }
      if (o.con == null) {                                            // chưa gieo: mua giống
        let ma, gia, tg;
        if (o.id === 'ruong') { ma = 'luong'; gia = CF.ruong.giong; tg = CF.ruong.thang; }
        else { const ds = cay(d, o); ma = ds.includes(o.cay) ? o.cay : ds[0]; if (!ma) continue; o.cay = ma; gia = giaGiong(d, ma); tg = luaThang(ma); }
        if (S.bac < gia) { ghi('dat.thieu_giong', { gia }); continue; }
        S.bac -= gia; o.con = tg; o.ra = ma;
      }
      if (--o.con <= 0) {
        const so = Math.min(o.ra === 'luong' ? CF.ruong.sl : luaSl(o.ra), suc(d) - trongKho(d));
        d.kho[o.ra] = (d.kho[o.ra] || 0) + so; ghi('dat.thu_hoach', { so, ten: tenHang(o.ra) }, 'g');
        delete o.con; delete o.ra;
      }
    }
    if (tra) ghi('dat.tra_cong', { bac: tra });
    if (day) ghi('dat.kho_day');
  };
  const t0 = TH.npcThang;
  TH.npcThang = function () {
    const r = t0.apply(this, arguments), d = S.dat;
    if (d) try {
      if (S.bac >= CF.to) { S.bac -= CF.to; ghi('dat.to', { to: CF.to }); } else { d.no = (d.no || 0) + CF.to; ghi('dat.no', { no: d.no }); }
      lamViec(d); nopDon(d);
    } catch (e) { if (window.BOT_LOI) BOT_LOI(e); else console.error(e); }
    return r;
  };

  // ---------- bán, lấy ----------
  const vungQ = n => (NODE[n] || {}).quoc_gia;
  const giaLuong = d => { const g = window.LT ? LT.CF.nha.luong.gia : 6, v = S.lt2 && S.lt2.gia && S.lt2.gia[vungQ(d.nut)]; return Math.max(1, Math.round(g * ((v && v.luong) || 1))); };
  const khoCho = d => ((S.kho || (S.kho = {}))[d.nut] || (S.kho[d.nut] = {}));
  const gia = (d, k) => (k === 'luong' ? giaLuong(d) : window.GV ? GV.gia(k, d.nut) : 1);
  const ban = (d, k) => {
    let so = 0, bac = 0;
    if (k === 'luong') {
      so = d.kho[k] || 0; bac = so * giaLuong(d);
      if (window.LT) { const v = vungQ(d.nut); if (v && v !== 'vo_chu') LT.kho(v).luong += so; }
    } else {
      const kc = khoCho(d);                                            // mỗi phần bán ra làm chợ đầy thêm nên giá hạ dần; chợ chỉ mua tới CF.cho
      while (so < (d.kho[k] || 0) && (kc[k] || 0) < CF.cho) { bac += gia(d, k); kc[k] = (kc[k] || 0) + 1; so++; }
    }
    if (!so) return ghi('dat.cho_day', { ten: tenHang(k) });
    d.kho[k] -= so; if (d.kho[k] <= 0) delete d.kho[k];
    S.bac += bac; ghi('dat.da_ban', { so, ten: tenHang(k), bac }, 'g');
  };
  const lay = (d, k) => {
    if (k === 'luong' || !NL()[k] || !(d.kho[k] > 0) || typeof themVat !== 'function') return;
    const t = NL()[k].t, truoc = S.tui[t] || 0; themVat(t, d.kho[k]);
    d.kho[k] -= (S.tui[t] || 0) - truoc; if (d.kho[k] <= 0) delete d.kho[k];   // túi đầy: phần không vào được vẫn nằm trong kho
  };

  // ---------- bảng của lô ----------
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nut = (l, t) => `<button data-dat="${l}">${e(t)}</button>`;
  const html = () => {
    const d = S.dat, ds = d.ds.filter(o => CF.lam.includes(o.id));
    let h = `<h3>${e(LOI.t('dat.vao'))} · ${e((NODE[d.nut] || {}).ten || '')}</h3><p class="dat-nut">${nut('xay', LOI.t('dat.xay'))}${nut('dong', LOI.t('dat.dong'))}</p><h4>${e(LOI.t('dat.cong_trinh'))}</h4>`;
    if (!ds.length) h += `<p>${e(LOI.t('dat.chua_co'))}</p>`;
    for (const o of ds) {
      const p = o.tho != null && NPCS[o.tho];
      const tt = !xong(o) ? LOI.t('dat.dang_dung') : !o.dg ? LOI.t('dat.chua_duong') : !p ? LOI.t('dat.chua_nguoi') : LOI.t('dat.nguoi_lam', { ten: p.ten, cong: o.cong || CF.cong });
      const lua = o.con != null ? LOI.t('dat.lua', { thang: o.con }) : p && xong(o) && o.dg ? LOI.t('dat.cho_gieo') : '';
      h += `<div class="dat-dong"><b>${e((o.id === 'vuon' ? 'Vườn dược' : 'Ruộng'))}</b><span>${e(tt)}${lua ? ' · ' + e(lua) : ''}</span>${p ? nut('thoi:' + o.k, LOI.t('dat.cho_thoi')) : ''}`;
      if (o.id === 'vuon' && xong(o)) { const c = cay(d, o), chon = c.includes(o.cay) ? o.cay : c[0]; h += `<p>${c.map(id => `<button data-dat="trong:${o.k}:${e(id)}" class="${id === chon ? 'on' : ''}">${e(LOI.t('dat.trong', { ten: NL()[id].t, gia: giaGiong(d, id) }))}</button>`).join('')}</p>`; }
      h += '</div>';
    }
    if (cho(d).length) {
      h += `<p>${d.treo ? e(LOI.t('dat.dang_treo', { cong: d.cong || CF.cong })) + ' ' + nut('gobang', LOI.t('dat.go_bang')) : e(LOI.t('dat.treo')) + ' ' + CF.muc.map(m => nut('treo:' + m, LOI.t('dat.muc', { cong: m }))).join('')}</p>`;
      if (d.treo) h += d.don.length ? d.don.filter(i => song(NPCS[i])).map(i => `<div class="dat-dong"><span class="cdp" data-cd="${i}" data-k="bust"></span><b>${e(NPCS[i].ten)}</b>${nut('nhan:' + i, LOI.t('dat.nhan'))}</div>`).join('') : `<p>${e(LOI.t(d.choDon === TH.idx() ? 'dat.cho_don' : 'dat.khong_don'))}${choO(d) - oXa(d) <= 0 ? ' ' + e(LOI.t('dat.can_nha')) : ''}</p>`;
    }
    h += `<h4>${e(LOI.t('dat.kho', { co: trongKho(d), suc: suc(d) }))}</h4>`;
    const kho = Object.keys(d.kho);
    if (!kho.length) h += `<p>${e(LOI.t('dat.kho_trong'))}</p>`;
    for (const k of kho) h += `<div class="dat-dong"><b>${e(tenHang(k))}</b><span>${d.kho[k]}</span>${nut('ban:' + k, LOI.t('dat.ban', { gia: gia(d, k) }))}${k === 'luong' ? '' : nut('lay:' + k, LOI.t('dat.lay'))}</div>`;
    return h;
  };
  const lenh = l => {
    const d = S.dat; if (!d) return;
    const [c, a, b] = l.split(':'), o = d.ds.find(x => x.k === +a);
    if (c === 'treo') { d.cong = +a || CF.cong; d.treo = true; d.don = []; d.choDon = TH.idx(); }
    else if (c === 'gobang') { d.treo = false; d.don = []; }
    else if (c === 'nhan') nhan(d, +a);
    else if (c === 'thoi' && o) thoiViec(d, o);
    else if (c === 'trong' && o) o.cay = b;
    else if (c === 'ban') ban(d, a);
    else if (c === 'lay') lay(d, a);
  };

  let bacXay = 0;   // bạc màn xây đang cầm (ảnh chụp lúc mở)
  window.DATR = {
    CF, html, lenh,
    // nhãn nút ở màn nút hiện tại; rỗng = không có nút
    nhan() {
      if (window.CC && CC.ngoai()) return '';   // đang đứng ngoài cổng: chưa vào được khu thì không chào thuê đất
      if (S.dat) return S.dat.nut === S.node ? LOI.t('dat.vao') : '';
      return NODE[S.node] && CF.tang.includes(NODE[S.node].tier) ? LOI.t('dat.thue', CF) : '';
    },
    // thuê nếu chưa thuê, trả nợ tô; true = vào được
    vao() {
      if (!S.dat) {
        if (!this.nhan()) return false;
        if (S.bac < CF.coc) { ghi('dat.thieu_coc', CF); return false; }
        S.bac -= CF.coc; S.dat = Object.assign(moi(), { nut: S.node, tu: TH.idx() }); ghi('dat.da_thue', CF);
      }
      const d = S.dat; d.kho = d.kho || {}; d.don = d.don || [];
      if (d.no) { if (S.bac < d.no) { ghi('dat.con_no', { no: d.no }); return false; } S.bac -= d.no; ghi('dat.tra_no', { no: d.no }); d.no = 0; }
      return true;
    },
    // dữ liệu cho màn xây
    xay() { bacXay = S.bac; return JSON.parse(JSON.stringify(Object.assign({}, S.dat, { bac: S.bac, thang: thang(), tho: S.dat.ds.filter(o => o.tho != null).map(o => o.k) }))); },
    // màn xây bấm «Áp dụng»: công trình bị phá thì người làm ở đó nghỉ
    luu(x) {
      const d = S.dat; if (!d) return;
      const con = new Set(x.ds.map(o => o.k));
      d.ds.filter(o => !con.has(o.k) && o.tho != null).forEach(o => thoiViec(d, o));
      const cu = new Map(d.ds.map(o => [o.k, o]));
      d.ds = x.ds.map(o => Object.assign({}, cu.get(o.k) || {}, { k: o.k, id: o.id, x: o.x, z: o.z, xong: o.xong, dg: o.dg }));
      d.duong = x.duong;
      S.bac += x.bac - bacXay; bacXay = x.bac;   // chỉ trừ / hoàn phần màn xây tiêu, không ghi đè bạc đã đổi từ lúc mở
    }
  };
})();
