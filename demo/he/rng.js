/* Số ngẫu nhiên theo kênh (G0.4; thiet-ke.md Vòng 19b/19c).
   Vì sao file riêng nạp ngay sau demo.js: demo.js chỉ gọi rK lúc chạy (không lúc nạp), còn S/NPC_SEED đã có đủ khi gọi.
   rK(kenh, ...khoa) = băm(NPC_SEED, S.ngay, kênh, khoá phụ, thứ tự gieo của (kênh, khoá phụ) trong ngày) -> [0,1).
   → Hệ thế giới ra cùng kết quả trong cùng ngày bất kể người chơi làm gì; không đụng dãy chung rnd()/R.v của hành động người chơi.
   Bộ đếm nằm trong S._rk = {ngay, c:{khoá:n}, side} nên lưu/tải và TG.chup/khoiPhuc mang theo; thiếu (save cũ) thì tự khởi tạo.
   Đếm theo (kênh + khoá phụ) chứ không theo mỗi kênh: người chơi ở chỗ khác thì NPC khác vẫn giữ đúng số của mình. */
// Sổ «quên»: bộ nhớ tạm của từng file (nằm ngoài S) mà khoá không gồm hạt ván thì đăng ký hàm xoá ở đây; LUU.veGoc gọi hết khi vào ván mới hoặc nạp bản lưu.
window.QUEN = [];
// Hệ sinh thêm người hoặc dữ liệu ngay sau taoNpc, dựa vào NPCS hoặc hạt ván: đăng ký hàm ở đây để ván mới (he/van_moi.js) sinh lại; lúc gọi thì S đã sạch, NPCS đã theo hạt mới.
window.SAU_TAO = [];
(function () {
  const RNG = window.RNG = { lech: 0, hatLech: 0 };   // lech/hatLech: móc cho G1.2, mặc định 0 = không đổi gì
  // băm = mở (trộn từng ký tự) + kết; tách ra để nơi gọi rất dày băm sẵn phần đầu chuỗi (RNG.mo), mỗi lần chỉ băm thêm đuôi
  const mo = (h, s) => { for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h; };
  const ket = h => { h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const bam = s => ket(mo(2166136261, s));
  RNG.mo = mo; RNG.ket = ket;
  RNG.bam = bam;
  // băm theo khoá tự đặt, có «lệch» của mô phỏng như rK (Sổ thiên cơ không đoán trúng chắc kết quả ở ván thật); không đụng dãy chung
  RNG.lechBam = k => RNG.lech > 0 && bam(k + '|L') < RNG.lech ? bam(RNG.hatLech + '|' + k) : bam(k);
  const dem = () => { let r = S._rk; if (!r || typeof r !== 'object') r = S._rk = { ngay: S.ngay, c: {} }; if (r.ngay !== S.ngay || !r.c) { r.ngay = S.ngay; r.c = {}; } return r; };
  // rK('npc', id) ... ; khoá phụ là mọi giá trị nối được thành chuỗi
  window.rK = function (kenh, ...khoa) {
    const r = dem(), k = kenh + '|' + khoa.join('|'), n = r.c[k] = (r.c[k] || 0) + 1, seed = window.NPC_SEED || 1;
    const u = bam(seed + '|' + S.ngay + '|' + k + '|' + n);
    if (RNG.lech > 0 && bam(seed + '|' + S.ngay + '|' + k + '|' + n + '|L') < RNG.lech) return bam(RNG.hatLech + '|' + seed + '|' + S.ngay + '|' + k + '|' + n);   // Vòng 19b: thay bằng số riêng của lần mô phỏng
    return u;
  };
  const rkint = (kenh, a, b, ...khoa) => a + Math.floor(rK(kenh, ...khoa) * (b - a + 1));
  const rkpick = (kenh, arr, ...khoa) => arr[Math.floor(rK(kenh, ...khoa) * arr.length)];
  window.rKint = rkint; window.rKpick = rkpick;
  // dãy riêng cho bước chỉ có trong mô phỏng (thiên đạo phục kích, xáo NPC): không làm lệch dãy chung. Trạng thái trong S._rk.side.
  window.rS = function () { const r = dem(); if (r.side == null) r.side = ((window.NPC_SEED || 1) ^ (RNG.hatLech || 0) ^ 0x9e3779b9) >>> 0; r.side = (r.side * 1664525 + 1013904223) % 4294967296; return r.side / 4294967296; };
})();
