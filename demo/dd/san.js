/* SAN — vùng săn đầu game của bản Đại Dực (the_gioi/106 §3). Vùng có `node.san`: thú gặp theo nơi, dã thú bậc 0 yếu hơn người cùng nấc,
   thêm hành động chọn con mồi. Dùng lại trận / thương tích / bán nguyên liệu sẵn có. Mọi số: tạm. Nạp sau dd/khu.js. */
(function () {
  'use strict';
  if (!window.DD || !DD.on || typeof DD_ACT === 'undefined') return;
  const SAN = window.SAN = { gio: 4 };
  if (window.KTE) Object.assign(KTE.CF.nlLoai, { da_thu: 'da_thu', da_thu_quy: 'da_thu_quy' });
  const vung = () => { const z = NODE[S.node]; return z && z.san ? z : null; };
  SAN.thuO = (z, dd) => z.loai_thu.filter(t => (t.o || []).includes(dd));
  const roi = sp => {
    if (!sp.roi) { const ds = (DATA.nguyen_lieu['yeu_thu|1'] || []).filter(t => t.includes(sp.ten)), ra = ds.length ? ds : [nlName('yeu_thu', 1)]; const sl = ra.map(t => { const n = slCan(t, 1, 'san|' + S.ngay); themVat(t, n); return t + ' x' + slMon(t, n); }); return log(`Lột được ${sl.join(', ')}.`, 'g'); }
    const ra = []; sp.roi.forEach(([ten, chac, them]) => { const n = chac + (them && rnd() < 0.5 ? 1 : 0); if (n) { const sl = slCan(ten, n, 'san|' + S.ngay); themVat(ten, sl); ra.push(ten + ' x' + slMon(ten, sl)); } }); log(`Lột được ${ra.join(', ')}.`, 'g');
  };
  SAN.danh = (sp, kho) => {
    log(`Gặp ${sp.ten} (${sp.da ? 'dã thú' : 'hung thú bậc ' + sp.bac}, nấc ${sp.nac}).`, 'm');
    if (sp.da && window.DSAN && !DSAN.gapDaThu(sp.ten)) return null;   // đàn đã bị săn vơi thì khó gặp (di_san.js)
    const r = battle(sp.da ? 'de' : kho || 'vua', sp.ten, sp.nac, { loai: 'yeu_thu', daThu: sp.da ? sp.hs : undefined }); S.hp = Math.round(S.hp); return r;
  };
  // trận gặp trong «Hái thuốc / săn thú», «Thám hiểm»: chọn thú theo nơi đang đứng
  const tran0 = ddTranThu;
  window.ddTranThu = function (kho, ten) {
    const z = vung(); if (!z) return tran0.apply(this, arguments);
    if (!ddHP()) { log('Khí huyết dưới 50%: không nên liều (hãy chữa thương hoặc nghỉ).', 'b'); return null; }
    const ds = SAN.thuO(z, S.dd); return SAN.danh(ds.length ? pick(ds) : z.loai_thu[0], kho);
  };
  // hành động chọn con mồi
  const ten = [...new Set([].concat(DD.CF.daThu.map(t => t.ten), DD.CF.thuSau))];
  ten.forEach((t, i) => DD_ACT.push({
    k: 'san_' + i, gio: SAN.gio,
    ok: d => { const z = vung(); return !!z && SAN.thuO(z, d.id).some(x => x.ten === t); },
    label: () => { const sp = vung().loai_thu.find(x => x.ten === t); return `Săn ${t} (nấc ${sp.nac}${sp.da ? '' : ', nguy hiểm'})`; },
    tip: 'Chắc chắn giao chiến; thắng thì lột nguyên liệu, thua thì bị thương. Cần khí huyết trên 50%.',
    run: () => { if (!ddHP()) return log('Khí huyết dưới 50%: không nên liều (hãy chữa thương hoặc nghỉ).', 'b'); const sp = vung().loai_thu.find(x => x.ten === t), r = SAN.danh(sp); if (r && r.win) roi(sp); }
  }));
})();
