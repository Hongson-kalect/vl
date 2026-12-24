# Bước 5.0: hàm chung «ai thắng» cho trận NPC tính nhanh (2026-12-24)

Nguồn: `KE-HOACH-CODE-EA.md` 5.0, `the_gioi/181` §3.6 (tầng T0) và §8 Q2. Tạm khớp `chien.js`; trận 3D khớp lại ở 7.6.

**Đã xong:** module, thay nơi gọi, script đo, ca `dot50`, `dot50tat`, đo thế giới. **Đang dở:** không. **Bước kế:** 7.6 khớp lại với trận 3D (cách làm ở cuối file).

## Cơ chế
- `demo/he/ai_thang.js` (`ATG`), nạp sau `uoc_luong.js`. `P(A thắng) = 1 / (1 + (sức B / sức A)^k)`, k = 22,4, sàn và trần 2 %.
- Sức = `NV.boi(nấc)` × đói, đan, bệnh, thương × hệ số bộ chiêu và đồ. Hệ số này lấy từ võ kĩ mạnh nhất, công pháp trong Slot, chỉ số bị động, chỉ số vĩnh viễn, cải mệnh, pháp bảo (`ATG.dac`, trọng số `CF.w`), nhớ tạm theo chữ ký và xoá qua `QUEN`.
- Thương nhân 0,8 / 0,7 / 0,5 (ba bậc của `thuong.js`), thay cho ×0,6 của `NHQ.hsTT`: con số đó là hiệu suất học.
- Nhóm: `(Σ sức^2,1)^(1/2,1)`. Số 2,1 suy từ trận 3D (một chọi hai, chọi ba), vì `chien.js` chỉ có một đấu một.
- Chỉ xác suất: `p`, `pThu`, `pSo`; theo điều A biết về B: `pNghi` (qua `UL.ro`, `UL.nac`). Có kết quả: `thang`, `tran`, `conMau`, `xay`. Tất định bằng `RNG.bam` hoặc số gieo của nơi gọi.
- `chien.js`: `taDich` nhận thêm `tangTheo` (tầng từng công pháp), không truyền thì như cũ. `ATG.tran` và `ATG.thang` chưa có nơi gọi trong demo, để sẵn cho bước sau.
- Tắt: `?atg=0`, mọi nơi gọi về công thức cũ.

## Bảng soát (số dòng theo commit gốc ee556d4)
| Chỗ | Công thức cũ | Làm gì |
|---|---|---|
| `xa_hoi.js:41` XH.danh | sức × (0,6–1,4) mỗi bên rồi so | thay |
| `nho.js` NHO.gt | sát thương chia theo tỉ lệ sức, nhiễu 0,8–1,2, trừ máu theo thương | thay phần sức (sức^4), giữ quyết định giữa trận |
| `nho.js:227, 242, 248` ước lượng ra tay | 0,5 + 0,6–0,7 × (chênh / tổng) | thay, theo điều đã biết |
| `to_doi.js:43`, `di_san.js:112, 141, 144`, `dau_o.js:30`, `thu_hoan.js:52, 54, 70, 93` | s² / (s² + b²) | thay; người chơi ước lượng và đi săn giữ cũ |
| `ta_dao.js:97`, `the_luc_them.js:83, 114` | s² / (s² + b²) | thay đúng dòng |
| `tl_quyet.js:261` muonGianh | tỉ lệ tổng sức hai phe | nhận P của hai người đấu thật; không có thì cách cũ |
| `tranh_chuc.js:112`, `su_kien_tg.js:139` | a² / (a² + b²) | thay; người chơi góp sức theo nấc như cũ |
| `tranh_doat.js:53`, `bi_canh.js:125` | nấc × số gieo (sucNpc) | thay ở chỗ NPC đấu NPC |
| `nha_h2.js` đối đầu | sức × (0,6–1,4) | thay khi kẻ đến là NPC thật; phía người chơi giữ cũ |
| `hau_qua.js:138` đánh úp | 0,35 + 0,4 × chênh nấc | thay: 0,75 × P có mai phục |
| `gia_vat.js:58`, `tu_tim.js:55` cướp | s / (s + 1,15 h) | thay: cân nhắc dùng `pNghi`, kết quả dùng `p` |
| `lao_cs.js:95` cướp ngục | a² / (a² + b²) | thay cho NPC, người chơi giữ cũ |
| `nho.js:206` bắt truy nã | tổng sức × 0,6 ≥ sức kẻ bị truy | để: điều kiện vây bắt, xét lại mỗi tháng, gieo theo P sẽ bắt gần như chắc |
| `nho.js` chạy thoát, đuổi | theo chênh nấc | để: chưa có mô hình chạy, chờ 7.6 |
| `ta_dao.js:60, 95`, `tra_dua.js:34, 71`, `bao_thu.js:47`, `hau_qua.js:57`, `chi_huong.js:90`, `suc_hut.js:15`, `gd_xau.js:172`, `gia_vat.js:51`, `su_kien_tg.js:120` | tỉ số sức | để: ngưỡng hoặc yếu tố lợi, hại, không phải kết quả trận |
| `canh_tranh.js:37`; `xsLan` ở đường, cổng chặn | tỉ số | để: không phải đánh nhau |
| `ho_ve.js:36`, `truy_sat.js` | riêng | để: thuộc trận của người chơi |

## Đo với chien.js
`node tools/test/do_ai_thang.js` (thêm `--khop` để hồi quy). Khớp trên làng 0 sau 6 tháng (2.400 cặp), kiểm trên làng 1 sau 36 tháng và làng 3 sau 12 tháng, mỗi làng 2.600 cặp × 40 trận.

| Nhóm (bên nấc cao thắng, %) | Làng 1: chien / ATG | Làng 3: chien / ATG |
|---|---|---|
| Ngang nấc | 54 / 53 | 53 / 52 |
| Hơn 1 nấc, cùng đại | 81 / 80 | 79 / 80 |
| Hơn 1 nấc, khác đại | 98 / 95 | 99 / 97 |
| Hơn 2 nấc, cùng đại | 96 / 95 | 96 / 96 |
| Ngang nấc, có công pháp đánh với không | 69 / 67 | 60 / 59 |
| Ngang nấc, võ kĩ hơn ≥ 20 % | 73 / 71 | 70 / 72 |
| Ngang nấc, cải mệnh và pháp bảo hơn ≥ 3 % | 61 / 59 | 51 / 51 |
| Người với thú: hơn 1 / ngang / kém 1 / kém 2 | 97, 78, 41, 13 / 95, 78, 39, 16 | 96, 71, 33, 9 / 92, 69, 33, 9 |

- Các nhóm trên lệch tối đa 3,3 điểm (mục tiêu ≤ 8). Chia theo mức P dự đoán thì có nhóm chạm 8,0 và 8,1 (25–40 % ở làng 1, 60–75 % ở làng 3).
- Từng cặp riêng: lệch trung bình 6,5 điểm, 82–83 % số cặp lệch ≤ 8. **Cặp gần ngang sức lệch trung bình cỡ 30 điểm:** `chien.js` nghiêng hẳn theo cách ghép chiêu, một con số sức không diễn tả hết.
- Tốc độ: khoảng 3–8 µs một lần tính.

NHO.gt (240 trận, cùng bộ chiêu): ngang 43 %, hơn một nấc 85 %, kém một nấc 9 % (P: 50 / 91 / 10); bỏ chạy, xin tha làm phẳng bớt. Có mai phục khi ám sát: 73 / 93 / 34 % (P: 74 / 96 / 19), kém một nấc vẫn dễ thắng hơn P.

## Trận 3D mức thường, 300 trận mỗi ô (bên có `cs` cao thắng, %)
| Chênh `cs` | 1 | 1,05 | 1,1 | ≥ 1,2 |
|---|---|---|---|---|
| Quyền | 49 | 74 | 92 | 100 |
| Kiếm | 47 | 74 | 92 | 100 |
| Gậy | 46 | 75 | 90 | 100 |
| ATG (k 22,4) | 50 | 75 | 89 | 98 |

Độ dốc khoảng 21–25, gần `chien.js`. Một chọi hai (kiếm): cs 1 → 0 %, 1,5 → 73 %, 2 → 100 %. Một chọi ba: 1,5 → 18 %, 2 → 98 %. Ba chọi ba: 1,05 → 75 %, 1,1 → 96 %.

## Thế giới 10 năm (`do_the_gioi.js 10 "?dd=1"`), trước → sau, 0 lỗi JS
| | Làng 0 | Làng 1 |
|---|---|---|
| Chết cộng năm 1 / 5 / 10 | 11/62/112 → 16/94/170 | 17/68/145 → 17/93/169 |
| Nấc trung bình năm 10 | 8,5 → 8,13 | 8,34 → 8,1 |
| Nấc người gốc (còn sống) | 10,78 (125) → 10,77 (120) | 11,07 (119) → 11,15 (111) |
| Dân | 13.948 → 13.896 | 13.933 → 13.918 |
| An ninh | 79,8 → 79 | 78,3 → 78 |
| Thế lực ở trần / thiếu quỹ | 4/53, 6 → 6/53, 6 | 8/53, 6 → 8/53, 6 |
| Tiền gửi | 318.581 → 227.909 | 266.278 → 248.710 |
| Thời gian chạy | 80 → 81 s | 81 → 79 s |

Số chết 10 năm bốn làng 0–3: 112, 145, 164, 137 (TB 139,5) → 170, 169, 154, 141 (TB 158,5), **tăng 14 %**. Làng 0 lệch nhất vì bản gốc ở đó thấp nhất trong bốn làng. Theo nguyên nhân, cộng bốn làng: đấu sinh tử 13 → 37, «chết không rõ nguyên do» (ám sát kín) 222 → 266, bị đánh chết 7 → 21; thú giết 23 → 17. Lí do hợp với số đo: công thức cũ gần như không phạt kẻ yếu, giờ trận ngã ngũ rõ hơn nên người thua trong trận sống mái chết thật. Không chỉnh thêm số nào để kéo về.

## Đàn thú sau khi có ATG (thêm lúc gộp)
Người săn thua ít hơn (năm năm, mỗi làng: 370 → 205 lượt) nên đàn thưa đi một phần ba, thú hoạn gần hết; `dot34` trượt. Tăng `DSAN.CF.ytSinh` 0,34 → 0,5 khi có ATG (tạm). Bốn làng 0–3, cũ → mới: thú cuối năm 5: 58/52/57/52 → 57/56/61/57; vụ thú tấn công 20/25/23/24 → 19/15/20/22; thú hoạn 1/2/2/2 → 1/0/1/1.

## Test case
| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| `ca.js dot50 "?dd=1" 0`, làng 2, và `"" 3` | 24/24 | ✅ |
| `ca.js dot50tat "?dd=1&atg=0" 0` | 3/3 | ✅ |
| tatdinh (0, 1, 12), batbien, chien, npc_ng, su_kien (mỗi ca hai cấu hình), dot69 (0, 3) + bản tắt, canh_thu | đạt | ✅ |
| Trọn `kiem_duet.js` | đạt | ⬜ chưa chạy, theo yêu cầu |
| Chơi thử trong trình duyệt | không lỗi | ⬜ |

## Chỗ hở
- Cặp gần ngang sức lệch nhiều (xem trên). Muốn sát hơn phải thêm yếu tố ghép cặp (khắc hệ, nhịp chiêu), hợp hơn khi khớp 3D.
- Pháp bảo, cải mệnh có điều kiện (đầu trận, máu thấp) không vào sức, giống `chien.js`.
- Người chơi và NPC cùng tranh một việc vẫn dùng hai công thức khác nhau (săn, nhà bị trộm, nội loạn).
- Nhóm: 2,1 đo từ vài mốc 3D, chưa đo nhóm chênh nấc lớn trong nhóm.

## Khớp lại ở 7.6
Thay thân hàm `danh()` trong `do_ai_thang.js` bằng trận 3D, chạy `--khop`, chép k, `w`, `bk`, `thu`, `nguoi` vào `ATG.CF`; đo lại `vay`, `hao`, `mai`, `gt`. Nơi gọi không phải sửa.
