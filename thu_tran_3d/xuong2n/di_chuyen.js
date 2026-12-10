// Loạt di chuyển của nhân vật ngang (công thức ở xuong2_dong.js diChuyen). Nạp sau cau_hinh.js.
// di (đi thường) và di_hung (hùng hổ) là hai kiểu người dùng chọn 2026-12-08 (A2, A5); chay là kiểu R4. Đi thong thả / Đi gấp / Chạy chậm đã bỏ 2026-12-09
// mem: gối duỗi mềm · go: lúc bắt đầu nhấc gót · giuaN/X: tâm bước của chân gần / xa
// T: giây một chu kỳ · buoc: độ dài bước · chong: phần chu kỳ chân chạm đất · nang: nhấc chân · got/mui/gotX: kiễng gót, chúc mũi, đáp gót
// dy: [độ cao hông, nhấp nhô] · kiem / xa: tay kiếm / tay tự do = [bắp, biên, cẳng, biên] · lui: đi lùi · thu: giữ thế thủ
CH.loat = {
  di:        { ten: 'Đi', T: 1.15, buoc: 400, nang: 22, chong: .6, got: 34, mui: 22, gotX: 14, da: .8, mem: 1, go: .76, giuaN: 640, giuaX: 655, xoay: .35, sw: -74, dy: [-38, 16], dx: 20, than: 3, sp: 4, hd: -6, kiem: [97, 10, 90, 10], xa: [93, 19, 72, 17] },
  di_hung:   { ten: 'Đi hùng hổ', T: .92, buoc: 390, nang: 30, chong: .6, got: 38, mui: 28, gotX: 14, da: .8, mem: 1, go: .76, giuaN: 640, giuaX: 655, xoay: .35, sw: -74, dy: [-34, 16], dx: 28, than: 5, sp: 8, hd: -10, kiem: [98, -13, 89, -12], xa: [94, -24, 68, -20] },
  chay:      { ten: 'Chạy', T: .62, buoc: 420, chong: .4, nang: 180, som: .7, got: 36, mui: 40, gotX: 6, da: .45, bay: true, cao: 40, mem: 1, go: .6, giuaN: 650, giuaX: 665, dy: [-6, 18], dx: 58, than: 11, sp: 22, hd: -24, xoay: .6, kiem: [108, 28, 62, 24], sw: -48, xa: [104, 42, 42, 36] },
  thu_tien:  { ten: 'Tiến thủ thế', T: .8, buoc: 85, chong: .68, nang: 14, got: 9, mui: 8, gotX: 4, giuaN: 560, giuaX: 748, dy: [-13, 2], dx: 0, than: 5, sp: 7, hd: -9, xoay: .15, thu: true, kiem: [102, 3, 34, 4], sw: -72, xa: [102, 6, 62, 6] },
  thu_lui:   { ten: 'Lùi thủ thế', T: .8, buoc: 85, chong: .68, nang: 14, got: 9, mui: 8, gotX: 4, giuaN: 560, giuaX: 748, dy: [-13, 2], dx: -6, than: 4, sp: 6, hd: -8, xoay: .15, thu: true, lui: true, kiem: [102, 3, 34, 4], sw: -72, xa: [102, 6, 62, 6] },
};
