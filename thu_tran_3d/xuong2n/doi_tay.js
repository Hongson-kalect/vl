// Dùng một đòn nối ĐỔI THÂN (dựng cho kiếm) với vũ khí khác: chân / hông / lưng giữ nguyên,
// tay = thế thủ của vũ khí đó + phần lệch của đòn so với thế thủ kiếm. doiTay('kn_hup', 'thu_dao') → id động tác mới.
function doiTay(ten, the) {
  const G = DONG[the].k[0][1], D = DONG[ten], id = ten + '__' + the.replace('thu_', '');
  const k = D.k.map(([t, p, ...con]) => {
    const q = { ...THE, ...p };
    for (const c of ['au', 'af', 'sw', 'bu', 'bf']) q[c] = (G[c] ?? THE[c]) + (q[c] - THE[c]);
    for (const c of ['aw', 'bw', 'ku', 'kf', 'bku', 'bkf', 'ngan', 'hai', 'kn', 'vn']) q[c] = G[c] ?? THE[c];
    return [t, q, ...con];
  });
  const { vk, tay_khong } = DONG[the];
  DONG[id] = { ...D, ten: D.ten + ' (' + DONG[the].ten + ')', k, vk, tay_khong, an: true };
  return id;
}
