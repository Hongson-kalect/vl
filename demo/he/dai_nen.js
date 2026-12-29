/* DN — dải nền theo vùng (the_gioi/172 B1, bước 3.1). Nạp trước nhiem_vu.js, di_san.js. Tắt: ?dn=0.
   Mỗi nút của bản thử Đại Dực có `n.dai = [nấc thấp, nấc cao]`, `n.lop` (loi / trung_du / bien); cạnh chạm dải biên có `e.bien`. Gán ở dd/dai_duc.js từ du_lieu/dai_nen.json.
   Dải nền là sức của hoang dã, thú tự do, người vô danh, băng C5, tài nguyên thường gặp ở đó. KHÔNG kẹp người có tên và thế lực lớn.
   Nút không có dải (bản đồ đầy đủ) thì không có trần, mọi thứ như cũ. Ai đọc: di_san.js (đàn lan), nhiem_vu.js (bảng việc), thú và đồ nhặt ngoài hoang dã (dưới đây). */
(function () {
  'use strict';
  const DN = window.DN = { on: !/[?&]dn=0(&|$)/.test(location.search) };
  DN.cua = id => (DN.on && typeof NODE !== 'undefined' && NODE[id] && NODE[id].dai) || null;
  DN.lop = id => (DN.cua(id) ? NODE[id].lop : null);
  DN.tran = id => { const d = DN.cua(id); return d ? d[1] : Infinity; };           // trần nấc: ổ thú, thủ lĩnh băng C5 (khi có băng, the_gioi/09 §6), địch của việc treo thưởng
  DN.tranDai = id => { const d = DN.cua(id); return d ? dai(d[1]) : 5; };          // dải tài nguyên thường gặp cao nhất
  DN.vao = (id, nac) => nac <= DN.tran(id);                                        // thú nấc này lan tới đó được không
  // ngưỡng nấc của bảng việc: giữ bậc thang theo tầng khu, ép sao cho mọi độ khó (thap … cao so với ngưỡng) nằm trong dải
  DN.ep = (id, ng, thap, cao) => { const d = DN.cua(id); return d ? Math.max(d[0] - thap, Math.min(d[1] - cao, ng)) : ng; };
  if (typeof window.ddTranThu !== 'function' || typeof window.ddLoot !== 'function') return;
  // thú gặp dọc đường ngoài vùng yêu thú: trước đây theo nấc người chơi, nay không quá trần của vùng (đấu tập ở võ quán là người thật, không kẹp)
  const THU = /^(thú nhỏ chặn đường|hung thú nơi hiểm|thú trong hầm)$/, NHAT = /^(Thu hoạch|Chiến lợi)$/;
  const hoang = () => NODE[S.node] && NODE[S.node].tier !== 'VY' && DN.cua(S.node);
  const t0 = window.ddTranThu; window.ddTranThu = function (kho, ten) {
    const lv = Math.max(1, Math.round(S.nac * (KHO[kho] || 1) / 1.2));             // cùng công thức với battle() khi không truyền nấc
    const d = DN.cua(S.node), kep = d && Math.max(window.GCH ? d[0] : 1, Math.min(d[1], lv));   // 4.3: áp cả sàn của dải (người yếu vào biên thì gặp thứ mạnh)
    if (!hoang() || !THU.test(ten || '') || kep === lv) return t0.apply(this, arguments);
    if (!ddHP()) return t0.apply(this, arguments);
    const r = battle(kho, ten, kep, null); S.hp = Math.round(S.hp); return r;
  };
  // đồ hái, nhặt ngoài hoang dã: không quá dải thường gặp của vùng (món trong bí cảnh, món của việc được thuê không kẹp)
  const l0 = window.ddLoot; window.ddLoot = function (nhom, ghi) {
    const d = DN.tranDai(S.node); if (!hoang() || !NHAT.test(ghi || '') || dai(S.nac) <= d) return l0.apply(this, arguments);
    const nm = nlName(nhom, d); themVat(nm, slCan(nm, 1 + (rnd() < 0.4 ? 1 : 0), 'loot|' + S.ngay + '|' + S.tam)); log(`${ghi}: nhận ${nm}.`, 'g');
  };
})();
