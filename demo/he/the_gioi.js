/* TG — chụp / khôi phục toàn bộ thế giới trong bộ nhớ (G0.1, KE-HOACH-AP-THIET-KE.md).
   Dùng cho mô phỏng chạy trên BẢN SAO: chụp → chạy N ngày trên chính S/NPCS/REL → khôi phục y như cũ.
   Trạng thái được chụp: S, NPCS, REL, R.v, NPC_SEED, TEN_USED; phần DATA bị sửa lúc chạy (khu ẩn mở: DATA.ban_do.nut/canh, NODE, ADJ,
   DATA.dia_diem; địa điểm thêm vào khu: SH.bomNha); sự kiện gốc trong TOAN chỉ đọc (trạng thái chạy nằm trong S.dang — G0.3), nên không cần chụp.
   Không chạm DOM, không chạm localStorage. Giữ nguyên danh tính đối tượng S / NPCS / REL / ADJ / NODE (các file khác giữ tham chiếu). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined') return;
  const TG = window.TG = {};
  const sao = o => JSON.parse(JSON.stringify(o));

  TG.chup = () => {
    const dd = {};   // độ dài danh sách địa điểm mỗi khu (bắt SH.bomNha / khu mới)
    Object.keys(DATA.dia_diem).forEach(k => { const v = DATA.dia_diem[k]; dd[k] = v && v.dia_diem ? v.dia_diem.length : -1; });
    return {
      S: sao(S), NPCS: sao(NPCS), REL: sao(REL), R: R.v, seed: window.NPC_SEED, TEN: [...(window.TEN_USED || [])],
      nut: DATA.ban_do.nut.length, canh: DATA.ban_do.canh.length, node: Object.keys(NODE), adj: sao(ADJ), dd
    };
  };

  TG.khoiPhuc = c => {
    Object.keys(S).forEach(k => delete S[k]); Object.assign(S, sao(c.S));
    NPCS.length = 0; sao(c.NPCS).forEach(p => NPCS.push(p));
    Object.keys(REL).forEach(k => delete REL[k]); Object.assign(REL, sao(c.REL));
    R.v = c.R; window.NPC_SEED = c.seed; window.TEN_USED = new Set(c.TEN);
    // DATA: cắt phần thêm vào sau lúc chụp
    DATA.ban_do.nut.length = c.nut; DATA.ban_do.canh.length = c.canh;
    const giu = new Set(c.node); Object.keys(NODE).forEach(k => { if (!giu.has(k)) delete NODE[k]; });
    Object.keys(ADJ).forEach(k => delete ADJ[k]); Object.assign(ADJ, sao(c.adj)); window.ADJ_V = (window.ADJ_V || 0) + 1;
    Object.keys(DATA.dia_diem).forEach(k => { if (!(k in c.dd)) delete DATA.dia_diem[k]; else if (c.dd[k] >= 0 && DATA.dia_diem[k].dia_diem.length > c.dd[k]) DATA.dia_diem[k].dia_diem.length = c.dd[k]; });
    // khu ẩn đã mở: nút trong DATA trỏ lại đúng đối tượng trong S.khu_an (mo, toạ độ…)
    DATA.ban_do.nut.forEach((n, i) => { const k = S.khu_an && S.khu_an[n.id]; if (k && k !== n) { DATA.ban_do.nut[i] = k; NODE[n.id] = k; } });
    (window.QUEN || []).forEach(f => f());   // bộ nhớ tạm ngoài S (thầy đan, ổ thú…): thế giới vừa thay thì dựng lại
  };

  // ---------- G0.2 chế độ ngầm: chạy logic mà không chạm màn hình, không tự lưu ----------
  // Bật: render() không làm gì, log() ghi vào TG.buf (không toast), TT.chet không dựng lớp phủ, luu.js không ghi ô (kiểm TG.ngam).
  TG.ngam = false; TG.buf = [];
  let goc = null, tang = 0;
  TG.batNgam = () => {
    if (tang++) return; TG.buf = [];
    goc = { render: window.render, log: window.log };
    window.render = render = function () { };
    window.log = log = function (t, c) { TG.buf.push({ n: S.ngay, g: S.gio, t: String(t), c: c || '', node: S.node, dd: S.dd }); };
    TG.ngam = true;
  };
  TG.tatNgam = () => {
    if (!tang || --tang) return;
    window.render = render = goc.render; window.log = log = goc.log; goc = null; TG.ngam = false;
  };
  // chạy fn trong chế độ ngầm, trả về nhật ký đã ghi
  TG.chayNgam = fn => { TG.batNgam(); let kq; try { kq = fn(); } finally { TG.tatNgam(); } return { kq, nk: TG.buf.slice() }; };
  if (window.TT && TT.chet) { const c0 = TT.chet; TT.chet = function (ly) { if (TG.ngam) { S.chet = true; TG.lyChet = ly || 'Đại thương kéo dài quá 3 tháng: bạn đã chết.'; if (!TG.buf.length || TG.buf[TG.buf.length - 1].t !== TG.lyChet) log(TG.lyChet, 'b'); return; } return c0.apply(this, arguments); }; }

  // dấu vân tay để kiểm: giống nhau ⇔ thế giới giống nhau
  TG.van = () => JSON.stringify({ S, NPCS, REL, R: R.v, seed: window.NPC_SEED, TEN: [...(window.TEN_USED || [])], nut: DATA.ban_do.nut.length, canh: DATA.ban_do.canh.length, node: Object.keys(NODE).length, adj: ADJ, dd: Object.keys(DATA.dia_diem).map(k => k + ':' + ((DATA.dia_diem[k] || {}).dia_diem || []).length).join(',') });
})();
