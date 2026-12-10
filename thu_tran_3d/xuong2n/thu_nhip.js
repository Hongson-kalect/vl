// BẢN THỬ nhịp theo ví dụ Stickman Fighter của Sinew (2026-12-08) — chỉ nhịp thời gian, không chép mốc của họ. Chưa áp vào game.
// Nạp trong console xuong2.html?ngang: await import('/xuong2n/thu_nhip.js')  → thêm DONG.chem_khung, chem_dam, do_nhich.
const sao = o => JSON.parse(JSON.stringify(o));
const KHUNG = .07;                                   // khựng ở đỉnh lấy đà (~2 khung 30 fps)
// Chém vòng: lấy đà → KHỰNG → chém (giữ nguyên tốc độ), các mốc sau lùi theo
const khung_ = sao(DONG.chem);
khung_.ten = 'Chém + khựng';
khung_.k.splice(2, 0, [khung_.k[1][0], sao(khung_.k[1][1]), 'tron']);
for (let i = 2; i < khung_.k.length; i++) khung_.k[i][0] = Math.round((khung_.k[i][0] + KHUNG) * 100) / 100;
DONG.chem_khung = khung_;
// thêm: nhấc cao chân trước lúc lấy đà, dậm xuống cùng lúc chém
const dam = sao(khung_);
dam.ten = 'Chém + khựng + dậm chân';
for (const i of [1, 2]) Object.assign(dam.k[i][1], { xx: khoa(dam.k[i][1]).xx - 25, xy: 1020, xa: -18 });
DONG.chem_dam = dam;
// Đỡ: nhích ngược một chút (0,07s) rồi mới bật vào thế
const nhich = sao(DONG.do_);
nhich.ten = 'Đỡ có nhích ngược';
const dau = khoa(nhich.k[0][1]), the = khoa(nhich.k[1][1]), lui = { ...dau };
for (const q of ['au', 'af', 'sw', 'bu', 'bf', 'sp', 'hd', 'dx']) lui[q] = Math.round(dau[q] - .22 * (the[q] - dau[q]));
lui.dy = dau.dy - 6;
nhich.k.splice(1, 0, [.07, lui, 'tron']);
DONG.do_nhich = nhich;
