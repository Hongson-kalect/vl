/* STL — W1b (the_gioi/148 §5–6): sổ thế lực S.tgx.tl[k] = { bac: ngân khố, ty: phần nhân lực còn lại 0–1, dk: đoàn kết, am: số tháng thiếu liên tiếp }.
   Dân là nguồn sinh và chỗ huỷ bạc duy nhất của hệ: thu do dân làm ra, tiền nuôi người trả về dân. Không dùng ngẫu nhiên, mọi số TẠM. Tắt: ?w1=0. */
(function () {
  'use strict';
  if (!window.DS) return;
  const T = window.STL = {};
  const CF = T.CF = { thue: 1, baoKe: 0.6, diem: 60, nghe: 7, vat: 80, vatTran: 6, congNo: 3, congDu: 3, congThu: -0.05, nuoi: 4, giu: 3, dau: 6, tran: 24, hao: 0.95, hoi: 0.05, tyMin: 0.2 };
  const TRIEU = () => Object.values(SHU.TRIEU);
  const coSo = (k, cu) => DS.coSo(k, cu);
  const chiPhi = (c, ty, x) => {
    let giu = 0; for (const id in c.o) giu += CF.giu;
    return c.nl * ty * ((x && x.mr) || 1) * CF.nuoi * (x && x.cat > TH.idx() ? 0.8 : 1) + giu;
  };
  T.so = k => {
    const o = SHU.tgx().tl; if (o[k]) return o[k];
    const c = coSo(k, DS.cuDiem().cu);
    return (o[k] = { bac: Math.round(CF.dau * chiPhi(c, 1)), ty: 1, dk: 60, am: 0 });
  };
  // điểm tài nguyên cho dải nào: phần theo sức của từng món; dải 5 và kỳ trân không vào kho thường (155 §3.2c)
  T.daiDiem = d => { if (!d.nl || !d.nl.length) return [[1, 1]]; const o = {}; let t = 0; for (const [id, w] of d.nl) { const n = TN.nl[id]; if (!n) continue; t += w; if (n.d < 5 && n.h !== 'ky_tran') o[n.d] = (o[n.d] || 0) + w; } return Object.keys(o).map(x => [+x, o[x] / t]); };
  T.thu = (k, v) => { if (k && v > 0) { const s = T.so(k); s.bac = Math.round((s.bac + v) * 100) / 100; } };
  T.lay = (k, v) => { if (!k || !(v > 0)) return 0; const s = T.so(k), x = Math.max(0, Math.min(Math.round(v * 100) / 100, Math.floor(s.bac * 100) / 100)); s.bac = Math.round((s.bac - x) * 100) / 100; return x; };

  T.thang = () => {
    const t = SHU.tgx(), thang = TH.idx(); if (t.tlT === thang) return; t.tlT = thang;
    const nut = DS.tao(), ks = DS.k || DS.kiemSoat(), { cu } = DS.cuDiem(), trieu = TRIEU(), thu = {}, them = (k, v) => { if (k) thu[k] = (thu[k] || 0) + v; };
    const ds = new Set([...Object.keys(cu), ...trieu, ...Object.keys(t.tl)]);
    const muc = k => 1 + 0.25 * ((t.tl[k] && t.tl[k].th) || 0);   // W2a: mức thuế, phí
    const C = window.CSN;   // chính sách của nơi (chinh_sach.js): thuế, người đi tuần
    for (const id in nut) { const a = SHU.hc(id), b = SHU.chi(id), hoan = (window.THO ? THO.heThu(id) : 1) * (window.TAI ? TAI.heThu(id) : 1); them(a, hoan * nut[id].d * CF.thue * ks[id][0] * muc(a) * (C && !b && C.co(id) ? C.heThue(id) : 1)); them(b, hoan * nut[id].d * CF.baoKe * ks[id][1] * (C && C.co(id) ? C.heThue(id) : muc(b))); if (C && C.co(id)) them(b || C.chu(id), -C.tienTuan(id)); }
    if (window.TN && TN.diem) for (const d of TN.diem) { const c = S.chuDiem && S.chuDiem[d.id]; if (c) { them(c.k, CF.diem * (d.q || 1)); const s = T.so(c.k), kho = s.kho || (s.kho = {}); for (const [x, w] of T.daiDiem(d)) kho[x] = Math.round((kho[x] || 0) + CF.vat * (d.q || 1) * w * (window.GC ? GC.T(x) / GC.T(1) : 1)); } }   // điểm cho cả bạc lẫn vật tu hành
    // thuế, phí NPC nộp ở nút có triều đình → vào ngân khố triều đình
    for (const id in S.quy || {}) { const k = SHU.hc(id); if (k && S.quy[id] > 0) { them(k, S.quy[id]); S.quy[id] = 0; } }
    for (const k of ds) {
      const s = T.so(k), c = coSo(k, cu);
      let tw = 0; for (const id in c.o) tw += c.o[id];
      if (!trieu.includes(k)) for (const id in c.o) them(k, c.nl * s.ty * (s.mr || 1) * c.o[id] / tw * CF.nghe * (nut[id] ? nut[id].pt : 50) / 100 * (s.cs && s.cs.includes(id) ? 1.5 : 1));   // nghề nuôi người theo nơi đóng
      const chi = chiPhi(c, s.ty, s), co = s.bac + (thu[k] || 0);
      s.v = Math.round(thu[k] || 0); s.m = Math.round(chi);
      if (s.vat != null) { const v = s.vat; delete s.vat; if (v) { s.kho = s.kho || {}; for (const d of [1, 2, 3]) s.kho[d] = Math.round((s.kho[d] || 0) + v / 3); } }   // ván lưu trước 2.1: kho một số, chia đều dải 1–3
      for (const d in s.kho || {}) if (s.kho[d] > CF.vatTran * chi * (window.GC ? GC.T(d) / GC.T(1) : 1)) s.kho[d] = Math.round(CF.vatTran * chi * (window.GC ? GC.T(d) / GC.T(1) : 1));
      if (co < chi) { s.bac = 0; s.am++; s.ty = +Math.max(CF.tyMin, s.ty * CF.hao).toFixed(3); s.dk = Math.max(0, s.dk - 3); }
      else { s.bac = Math.round(Math.min(co - chi, CF.tran * chi)); s.am = 0; s.ty = +Math.min(1, s.ty + CF.hoi).toFixed(3); s.dk = Math.min(100, s.dk + 1); }
    }
  };
  /* 156 §3.7 (bước 3.6): thế lực phụ thuộc nộp cống. s.chu = thế lực chủ, s.cong = phần thu tháng phải nộp, s.noC = nợ cống. Bạc thật chuyển từ bên này sang bên kia, không sinh thêm.
     Thiếu thì ghi nợ, dư quá congDu tháng chi thì trả dần; nợ quá congNo tháng cống thì hai bên xấu đi mỗi tháng. Vào, ra phụ thuộc: W5 (168). Tắt: ?cong=0 */
  const coCong = !!window.NTL && !/[?&]cong=0(&|$)/.test(location.search);
  T.dem = { cong: 0, thieu: 0 };
  T.congNap = () => {
    if (!coCong) return; const L = SHU.tgx().tl;
    for (const p of NTL.D.phu_thuoc) { const s = L[p.id]; if (s && s.chu === undefined) { s.chu = p.chu; s.cong = p.cong; } }
    for (const k of Object.keys(L).sort()) {
      const s = L[k]; if (!s.chu) continue; const c = T.so(s.chu), phai = Math.round((s.v || 0) * (s.cong || 0)), no = s.noC || 0;
      let tra = Math.min(phai, s.bac); const du = Math.floor(s.bac - tra - CF.congDu * (s.m || 1)), them = no > 0 && du > 0 ? Math.min(no, du) : 0; tra += them;
      s.bac -= tra; c.bac += tra; T.dem.cong += tra; const con = no + phai - tra; if (con > 0) s.noC = con; else delete s.noC;
      if (con > no) T.dem.thieu++;
      if (con > CF.congNo * Math.max(1, phai) && window.TLQ && TLQ.doi) TLQ.doi(k, s.chu, CF.congThu);
    }
  };
  const t0 = TH.npcThang; TH.npcThang = function () { const r = t0.apply(this, arguments), th = SHU.tgx().tlT; T.thang(); if (SHU.tgx().tlT !== th) T.congNap(); return r; };

  // lương, thưởng nhiệm vụ trả bằng bạc: trừ ngân khố thế lực (cống hiến không phải bạc)
  if (window.TLC && TLC.tra) {
    const tra0 = TLC.tra; TLC.tra = function (k) {
      const b0 = S.bac, r = tra0.apply(this, arguments), v = S.bac - b0;
      if (!k || v <= 0) return r;
      const x = T.lay(k, v); S.bac = b0 + x; return x < v ? `${x} bạc (quỹ cạn, hẹn ${v})` : r;
    };
  }
})();
