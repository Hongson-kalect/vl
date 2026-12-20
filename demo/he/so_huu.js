/* SHU — W0 (the_gioi/147; 146 §5.2): ba lớp quyền ở nơi chốn + khung trạng thái thế giới S.tgx. Tắt: ?sh=0.
   Suy LÚC CHẠY (sau mọi bước sửa bản đồ, kể cả ?dd=1), không sinh lại data.js:
   - hành chính: triều đình nước sở tại; vùng yêu thú, khu đặc biệt, vùng đệm: không có.
   - chi phối: chủ trong chu_nut không phải quan phủ; nhiều chủ → nút mang tên thế lực đó, rồi ai có nút nhà ở đây, tầng cao hơn, quân số; không ai → không ai.
   - hiện diện: the_luc (bỏ lặp) trừ hai lớp trên.
   Chỉ ghi S.tgx.chi[nút] khi chi phối đã đổi so với suy ban đầu (null = không còn ai). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NODE === 'undefined' || /[?&]sh=0(&|$)/.test(location.search)) return;
  const TRIEU = { dai_duc: 'C0-02', van_thuy: 'C0-03', thiet_lan: 'C0-04', sa_da: 'C0-05', tuyet_son: 'C0-06', van_diep: 'C0-07', phu_hai: 'C0-08' };
  const SHU = window.SHU = { TRIEU };
  const tl = k => (DATA.thu_the_luc || {})[k] || {};
  const goc = k => ((window.DATA_HE || {}).tl_goc || {})[k] || {};
  const laQuan = k => tl(k).linh_vuc === 'quan_phu';
  const hang = k => { const m = /^C(\d)/.exec(goc(k).tang || tl(k).tang || ''); return m ? +m[1] : 9; };   // số nhỏ = tầng cao

  // bỏ mã lặp tại chỗ (chạy sau demo.js nên không đổi cách chia NPC đầu ván)
  SHU.don = () => { for (const n of DATA.ban_do.nut) if (n.the_luc && new Set(n.the_luc).size < n.the_luc.length) n.the_luc = [...new Set(n.the_luc)]; };
  SHU.don();

  const tgx = () => S.tgx || (S.tgx = { v: 1, chi: {}, tl: {}, nut: {}, tin: {}, thoa: [] });
  SHU.tgx = tgx;

  SHU.hc = id => { const n = NODE[id]; return !n || n.tier === 'VY' || n.tier === 'KDB' ? null : TRIEU[n.quoc_gia] || null; };

  // suy ban đầu (nhớ theo đối tượng nút: khôi phục / nạp ván không làm sai vì chỉ phụ thuộc dữ liệu bản đồ)
  const nho = new WeakMap();
  SHU.chiGoc = id => {
    const n = NODE[id]; if (!n) return null;
    if (nho.has(n)) return nho.get(n);
    const ds = n.the_luc || [];
    let c = (n.chu_nut || []).map(t => ds.find(k => tl(k).ten === t)).filter(k => k && !laQuan(k));
    if (!c.length && (n.tier === 'T3' || n.tier === 'T4')) c = ds.filter(k => /^DP-/.test(k)).slice(0, 1);   // ?dd=1 gộp làng: chủ ghi ở nút không còn
    const mang = k => (n.ten.indexOf(tl(k).ten) >= 0 ? 0 : 1);
    if (c.length > 1) c = c.filter(k => !mang(k) || (goc(k).nha || []).includes(id)).sort((a, b) => mang(a) - mang(b) || hang(a) - hang(b) || (goc(b).quan_so || 0) - (goc(a).quan_so || 0));
    const r = c[0] || null; nho.set(n, r); return r;
  };
  SHU.chi = id => { const d = S.tgx && S.tgx.chi; return d && id in d ? d[id] : SHU.chiGoc(id); };
  SHU.doiChi = (id, k) => { const d = tgx().chi; if (k === SHU.chiGoc(id)) delete d[id]; else d[id] = k || null; };
  SHU.hien = id => { const a = SHU.hc(id), b = SHU.chi(id); return ((NODE[id] || {}).the_luc || []).filter(k => k !== a && k !== b); };

  // tóm tắt cho hộp thông tin trên bản đồ (ui/ban_do_moi.js, ui/ngan_keo.js)
  SHU.tom = id => {
    const a = SHU.hc(id), b = SHU.chi(id), n = SHU.hien(id).length, ten = k => String(FACT(k)).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const d = [b ? `Chi phối: ${ten(b)}` : (NODE[id] || {}).tier === 'VY' ? '' : 'Không ai chi phối', a ? `Cai quản: ${ten(a)}` : '', n ? `${n} thế lực khác có mặt` : ''];
    return d.filter(Boolean).map(x => `<span class="m">${x}</span>`).join('');
  };
  // bảng thông tin nút cho giao diện cũ (demo.js drawHere)
  SHU.html = id => {
    const the = k => `<span class="tag cx">${FACT(k)}</span>`, trong = c => `<span class="m">${c}</span>`;
    const a = SHU.hc(id), b = SHU.chi(id), h = SHU.hien(id);
    return `<div>Cai quản: ${a ? the(a) : trong('không có')}</div><div>Chi phối: ${b ? the(b) : trong('không ai')}</div>` +
      (h.length ? `<div>Có mặt: ${h.map(the).join('')}</div>` : '');
  };
})();
