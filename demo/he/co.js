/* CO (phần tính) — bước 1.1 (the_gioi/165 §3.1, §3.6): cờ của nút, địa lý, mùa, người, đọc từ thế giới. CHỈ ĐỌC, không ai đặt tay, không lưu vào S, không dùng ngẫu nhiên.
   CO.nut(id) → { cờ: true } của một nút (nhớ trong tháng) · CO.nguoi(ai, tên) → giá trị cờ người · CO.co(tên, { nut, ai, noi }) → một cờ
   CO.xet(biểu thức, { nut, ai, noi }) → đúng / sai hoặc số · CO.bang(id) → danh sách cờ đang bật
   Hệ làm sau (chính sách 1.5, tình hình nơi 1.4, sự kiện 3.2…) gắn vào bằng CO.nguon(tên hoặc họ «ghet:», (tên, ctx) => giá trị). Số TẠM ở CO.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NODE === 'undefined' || !window.CO || !CO.TU) return;
  const CF = CO.CF = { an: { yen: 65, batOn: 45, loan: 25 }, pt: { giau: 65, ngheo: 40 }, luongCan: 0.2, vu: [9, 10], tung: 2 };   // tung: dưới chừng này tháng tiền ăn
  const thangNam = () => (window.TH ? TH.idx() : Math.floor(((S.ngay || 1) - 1) / 30)) % 12 + 1;
  const DIA = { 'đô thị': 'do_thi', 'làng': 'lang', 'đồng bằng': 'dong_bang', 'thảo nguyên': 'thao_nguyen', 'rừng': 'rung', 'núi': 'nui', 'núi lửa': 'nui_lua', hang: 'hang', 'hoang mạc': 'hoang_mac', 'sa mạc': 'hoang_mac', 'ốc đảo': 'oc_dao', 'tuyết': 'tuyet', 'băng': 'tuyet',
    'sông': 'song', 'hồ': 'ho', 'đầm lầy': 'dam', 'bờ biển': 'bien', 'đảo': 'bien', 'đường': 'duong_lon', 'chiến trường': 'chien_truong', 'mỏ': 'mo' };
  CO.DIA = DIA;

  // địa lý không đổi trong ván
  const nhoDia = new Map(), coMo = id => ((DATA.dia_diem[id] || {}).dia_diem || []).some(d => d.id === 'mo');
  const dia = id => {
    let o = nhoDia.get(id); if (o) return o; o = {}; const n = NODE[id] || {};
    (n.moi_truong || []).forEach(m => { if (DIA[m]) o[DIA[m]] = true; }); if (n.song) o.song = true;
    (n.dia_hinh || []).forEach(x => { if (CO.TU[x.loai]) o[x.loai] = true; });
    nhoDia.set(id, o); return o;
  };
  CO.dia = id => { const o = dia(id); return !o.mo && coMo(id) ? Object.assign({ mo: true }, o) : o; };   // chỉ phần địa lý cố định: đọc được bất cứ lúc nào, không nạp bộ nhớ cờ theo tháng
  const mua = (id, o) => {
    const t = thangNam(); o[['xuan', 'ha', 'thu', 'dong'][Math.floor((t - 1) / 3)]] = true; if (CF.vu.includes(t)) o.mua_vu = true;
    if (window.DG && DG.tac) for (const b in ADJ[id] || {}) { const l = DG.tac(id, b); if (l) { o.tac = true; if (l === 'bão') o.bao = true; } }
  };
  const tinhNut = id => {
    const o = Object.assign({}, CO.dia(id)); mua(id, o);
    const s = window.DS && DS.xem ? DS.xem(id) : null;
    if (s) {
      if (s.an > CF.an.yen) o.yen = true; else if (s.an < CF.an.loan) o.hon_loan = true; else if (s.an < CF.an.batOn) o.bat_on = true;
      if (s.pt >= CF.pt.giau) o.giau = true; else if (s.pt < CF.pt.ngheo) o.ngheo = true;
      if (window.LT && LT.muc && LT.muc(id, 'luong') < CF.luongCan) o.doi_kem = true;
    }
    return o;
  };
  // nhớ theo tháng; thế giới bị chụp / khôi phục (mô phỏng, tải ván) thì bỏ hết
  let nho = new Map(), nhoT = null;
  CO.quen = () => { nho = new Map(); };
  (window.QUEN = window.QUEN || []).push(CO.quen);   // tải ván (LUU.load) không đi qua TG.khoiPhuc (bọc ở dưới): phải đăng ký QUEN
  CO.nut = id => { const t = thangNam() + '|' + (window.TH ? TH.idx() : 0); if (nhoT !== t) { nhoT = t; nho = new Map(); } let o = nho.get(id); if (!o) nho.set(id, o = tinhNut(id)); return o; };
  if (window.TG) ['khoiPhuc', 'batNgam', 'tatNgam'].forEach(k => { const f = TG[k]; if (f) TG[k] = function () { const r = f.apply(this, arguments); CO.quen(); return r; }; });

  // ---- người ----
  const NGUOI = {
    bac: a => a.bac || 0, nac: a => a.nac || 1,
    bi_thuong: a => (a === S ? !!(window.TT && TT.cur && TT.cur()) : a.bt > 0),
    tung_tung: a => !!(window.SK && SK.gia) && (a.bac || 0) < SK.gia(a, 0) * CF.tung,
    truy_na: a => (a === S ? !!(window.CC && CC.biTruyO && CC.biTruyO(S.node)) : a.truyNa != null || !!(S.treo && S.treo[a.id])),
    gia_phong: () => (window.CN && CN.G ? CN.G() : 0)
  };
  CO.nguoi = (a, t) => (t.startsWith('than_phan:') ? (a === S ? !!(S.thanh_vien && S.thanh_vien[t.slice(10)]) : a.k === t.slice(10)) : NGUOI[t] ? NGUOI[t](a) : undefined);

  // ---- đăng ký thêm + tra ----
  const THEM = CO._them = {};
  CO.nguon = (t, f) => { if (!CO.TU[t]) throw new Error('CO.nguon: cờ lạ ' + t); THEM[t] = f; };
  CO.co = (t, c) => {
    c = c || {}; const k = CO.khoa(t); if (!k) throw new Error('cờ lạ ' + t); const nut = c.nut || (c.ai || S).node;
    if (THEM[k]) { const v = THEM[k](t, { nut, ai: c.ai || S, noi: c.noi || null, tl: c.tl || null, tl2: c.tl2 || null }); return v == null ? false : v; }
    const v = CO.TU[k][0] === 'nguoi' ? CO.nguoi(c.ai || S, t) : CO.nut(nut)[t];
    return v == null ? (CO.laSo(t) ? 0 : false) : v;
  };
  CO.xet = (bt, c) => CO.dich(bt).f(t => CO.co(t, c));
  CO.bang = (id, c) => Object.keys(CO.TU).filter(t => !t.endsWith(':') && CO.TU[t][0] !== 'nguoi' && CO.co(t, Object.assign({ nut: id }, c)));
})();
