// Đợt sửa 2 (2026-12-08): Đỡ = E1 (gót chân sau nhấc, chỉ gập mũi), thêm "khựng", sửa chân mốc lấy đà.
// Chạy MỘT lần trên bản chưa sửa: await import('/xuong2n/ap_dot2.js') → window.CU / window.MOI (chưa lưu).
const sao = o => JSON.parse(JSON.stringify(o));
const chiGx = o => Object.keys(o).every(k => k === 'gx');                  // mốc "về dáng đứng": không đụng
const TEN_DS = ['do_', 'dam_kiem', 'bo', 'phi_than', 'cuoc', 'quyen'];
const CU = Object.fromEntries(TEN_DS.map(n => [n, sao(DONG[n])]));
const MOI = sao(CU);
MOI.e1 = sao(DONG.e1);
const tron = v => Math.round(v * 100) / 100;

// 1) mốc không ghi chân sẽ lấy chân của Dáng thủ đã lưu (chân đỏ ở trước) → ghi rõ: xanh trước, đỏ sau
for (const n of ['dam_kiem', 'bo', 'phi_than', 'cuoc', 'quyen'])
  for (const [, o] of MOI[n].k) {
    if (chiGx(o)) continue;
    for (const [q, v] of Object.entries({ nx: 490, ny: 1148, na: 0, xx: n === 'cuoc' ? 800 : 825, xy: 1148, xa: 0 }))
      if (!(q in o)) o[q] = v;
  }

// 2) khựng: nhân đôi mốc đỉnh lấy đà, các mốc sau lùi theo
const khung = (D, i, giay) => {
  D.k.splice(i + 1, 0, [D.k[i][0], sao(D.k[i][1]), 'tron']);
  for (let j = i + 1; j < D.k.length; j++) D.k[j][0] = tron(D.k[j][0] + giay);
};
khung(MOI.dam_kiem, 1, .07);
khung(MOI.bo, 2, .07);
khung(MOI.phi_than, 3, .05);
khung(MOI.cuoc, 2, .05);
// Bổ xuống: thêm nhấc chân trước lúc giơ kiếm, dậm xuống cùng lúc bổ
for (const [i, y] of [[1, 1080], [2, 1020], [3, 1020]]) Object.assign(MOI.bo.k[i][1], { xy: y, xa: -14 });

// 3) chân sau của thế E1: nhấc gót, bàn thẳng theo ống chân, chỉ mũi gập xuống đất
const GOT = { na: 35, nt: -35, ny: 1127 };
for (const [, o] of MOI.e1.k) if (o.nx <= 380) Object.assign(o, GOT);
const T = { ...khoa(MOI.e1.k[3][1]), ...GOT, gx: 0 }, C = { ...khoa(MOI.e1.k[5][1]), ...GOT };
const pha = (k, them) => {                                   // giữa Dáng đứng và thế thủ E1
  const p = {};
  for (const q in DUNG) p[q] = tron(DUNG[q] + (T[q] - DUNG[q]) * k);
  return { ...p, ...them };
};
// Đỡ: giữ nhịp bản cũ (chạm ở 0,24s) để cảnh đấu không lệch
MOI.do_ = { ten: 'Đỡ', cham: .24, k: [[0, {}],
  [.07, pha(.4, { nx: 440, ny: 1095, na: 12, nt: 0, xx: DUNG.xx, xy: DUNG.xy }), 'tron'],
  [.13, pha(.8, { nx: 370, ...GOT, xx: 850, xy: 1110 }), 'tron'],
  [.18, T, 'tron'],
  [.25, { ...C, gx: -24, nhay: .35 }, 'tron'],
  [.36, { ...C, dx: -12, gx: -32 }, 'tron'],
  [.66, { ...C, gx: -34 }, 'tron'],
  [.82, { ...T, gx: -24 }, 'tron'],
  [.93, pha(.7, { nx: 370, ...GOT, xx: 800, xy: 1110, gx: -16 }), 'tron'],
  [1.03, pha(.35, { nx: 450, ny: 1095, na: 12, nt: 0, xx: DUNG.xx, xy: DUNG.xy, gx: -6 }), 'tron'],
  [1.15, {}, 'tron']] };
window.CU = CU; window.MOI = MOI;
