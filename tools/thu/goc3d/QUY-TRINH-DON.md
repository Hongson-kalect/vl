# Quy trình dựng một đòn 3D theo clip mẫu

Đọc hết file này là đủ làm một đòn. Không cần đọc `BAN-GIAO.md`, `DOC.md`, `goc_que.js`, `mink_tay.py`. Việc cụ thể đang giao: `BAN-GIAO-KIEM08B.md`.

## 1. Các bước
1. **Đọc mẫu dày** (0,04 đến 0,045 giây một ô). Mô tả trong `DANH-SACH-HOC-SF.md` hay thiếu hoặc sai, tin ảnh hơn tin chữ.
2. **Ghi bảng mốc** `ep_mau/bo/mau/<id>.py`, chép từ `mau/kd_giau_dam.py`.
3. `bash lam.sh que <id> <mẫu>`: ra dáng que trong 10 giây. **Xem `que.jpg` cạnh ảnh mẫu, sửa bảng tới khi giống.** Sửa ở bước này rẻ nhất, đừng ghép khi que còn sai.
4. `bash lam.sh ghep <id> <mẫu>`: ghép bằng mink, đo, dựng video. Mất 4 đến 6 phút, chạy nền.
5. Xem `soi_to.jpg` (phóng to) và `mink/soi.jpg` (cạnh mẫu), so số đo với mục 4. Chưa đạt thì sửa bảng, làm lại từ bước 3.
6. Gửi video, ghi tài liệu, commit, push (mục 6).

Chạy trong `D:/Code/Game/tools/thu/goc3d/ep_mau/bo` bằng Git Bash. `<mẫu>` là tên thư mục trong `tools/thu/goc3d/tai/`, có `mau0.png`, `mau1.png`… và `mau.json`. Kết quả nằm ở `tai/<mẫu>/lam/`, video ở `tai/<mẫu>/<id>.mp4`. Thư mục `tai/` không vào git.

## 2. Bảng mốc
Mỗi dòng của `B` là một dáng:

`(giây, ngực, hông, mặt, bàn chân trái, bàn chân phải, hông(y, z), cổ(y, z so với hông), cổ chân phải, cổ chân trái, tay phải, hướng kiếm, tay trái)`

- **Đơn vị** là chiều dài chân (nhân với 0,823 ra mét). x dương là bên TRÁI nhân vật, y lên, z về phía địch.
- **Góc** tính bằng độ, dương là quay sang trái. Ngực 0 là nhìn thẳng địch, 180 là quay lưng lại địch. Quay liên tục thì góc cứ tăng tiếp, đừng nhảy từ 170 về -170. Góc bàn chân cũng vậy.
- **Cổ chân** `(x, z, độ cao so với lúc đặt đất)`: 0 là đặt đất; nhón gót khoảng .05 đến .10; nhấc bước khoảng .05 đến .15.
- **Tay phải, tay trái**: x là tuyệt đối, y là độ cao, z so với hông. Tay trái ở đoạn cầm hai tay chỉ cần ghi gần chuôi, máy tự đặt đúng.
- **Hướng kiếm**: vectơ từ chuôi ra mũi, không cần chuẩn hoá.
- **Thế thủ** là dòng đầu và dòng cuối của `kd_giau_dam.py`. Dòng cuối phải là thế thủ dời đi một đoạn. Mốc đầu dùng `.02`, KHÔNG dùng 0 (ra NaN).

Số thường gặp: hông thế thủ .775, tấn thấp .62 đến .70; cổ cách hông .697, nên thân nghiêng góc a thì cổ (y + .697·cos a, .697·sin a); tay với tối đa khoảng .69 tính từ vai; chân duỗi hết khoảng .98 từ hông tới cổ chân.

**Dưới bảng:**
- `GI`: đoạn kiếm hoặc thân quay nhanh thì giãn giờ khi dựng, `(từ, tới, hệ số)`. Video tự nén lại nên tốc độ thật không đổi. Dùng 1,3 đến 1,6 cho đoạn kiếm quay quá khoảng 22 độ mỗi khung (60 khung một giây).
- `traiTheo`: đoạn tay trái cầm chuôi. `vao` bắt đầu và xong lúc nắm, `ra` bắt đầu và xong lúc buông, tính bằng `round(G(giây)*60)`. `lui=.085`, `chat=.15`. Mỗi đòn chỉ có một đoạn nắm.
- `t0`: giây của clip mẫu ứng với giây 0 của đòn. `id`, `ten`, `goc`, `clip`, `T` (dài hơn mốc cuối .04) và tên file `.json` ở dòng cuối cũng phải đổi.
- `nom=dict(muon='kd_bo_rap', phai=1, …)`: giữ nguyên. `phai=1` là nhìn từ bên phải nhân vật.

## 3. Cách đọc mẫu cho đúng
- Mẫu quay ngang, đi sang phải, máy ở bên PHẢI nhân vật. **Thấy ngực thì thân đang quay phải (góc âm), thấy lưng thì đang quay trái (góc dương).**
- Kiếm khuất sau thân tức là nằm phía xa máy (bên trái nhân vật).
- Kiếm ngắn lại trong ảnh tức là đang chĩa vào máy hoặc ra xa máy, không phải thu lại.
- Nhân vật mình luôn chém tay PHẢI. Người mẫu có khi chém tay trái (thấy ở lúc buông một tay): tìm nắm tay không cầm gì, xem nó ở phía gần máy hay xa máy. Gặp vậy thì lật gương cả đòn, hoặc giữ thân và chân rồi đổi tay nếu còn phải nối với đòn khác; hỏi người dùng nếu chưa chốt.
- Vòng xoay: đọc lần lượt lưng, mặt sau, ngực, mặt trước. Thấy đủ cả bốn là xoay TRỌN vòng, không phải quay ra rồi quay về. Kiếm đi theo thân lúc xoay thường là lấy đà, không phải một nhát.
- Đo khoảng cách bằng chiều dài thân (hông tới cổ = .697), đừng ước bằng mắt.
- Soi kĩ dáng ngay trước và ngay sau nhát chém. Người dùng đã dặn riêng điều này.

## 4. Thế nào là đạt
| Dòng in ra | Đạt |
|---|---|
| kiếm lệch que | giữa dưới 5, nhất dưới 40 |
| tay trái cách chuôi | dưới 2 cm |
| trục nắm lệch chuôi | giữa dưới 25 độ |
| đổi góc mỗi khung | dưới 35 độ; tay trái dưới 30 |
| lún | không có, hoặc dưới 2,5 cm |

Số đạt rồi vẫn phải nhìn ảnh phóng to: tay có vặn, khuỷu có thắt, tay có chui qua người, chân trụ có trượt, gối có trùng lúc đáp, hông có tụt không.

`soat_delta` trên QUE báo khuỷu NHANH hoặc GAI là bình thường, mink tự lo phần tay. Chỉ cần sửa khi nó báo gối, hông hoặc thân.

## 5. Lỗi hay gặp
| Thấy | Làm |
|---|---|
| Cẳng tay chui qua bụng | Đưa tay ra trước, z của tay ít nhất .30 khi thân đang xoay |
| Kiếm xoay chệch hẳn hướng ở một đoạn | Hướng kiếm giữa hai mốc đi qua điểm không với tới: thêm mốc giữa, cho kiếm vòng phía ngoài thân |
| Tay đổi góc quá nhanh | Giãn thêm bằng `GI`, hoặc thêm mốc trung gian |
| Gối sau trùng khi thân lao tới | Dời hông hoặc cổ chân cho khoảng cách gần .95 |
| Chân trụ trượt | Hai mốc liền nhau phải cùng toạ độ cổ chân; nhấc lên rồi mới dời |
| mink ra dáng lạ dù que đúng | Chạy lại; vẫn lạ thì ghi rõ khung nào, đừng sửa `mink_tay.py` |

Mẫu ở clip khác thì chụp bằng `chup_mau.js` (dán vào trang YouTube trong trình duyệt của app, viewport 1280x900). Chụp màn hình được lưu sẵn trong thư mục `tool-results` của phiên; cắt phần bảng ra `mau0.png`…, ghi `mau.json` theo mẫu `tai/kiem08b/mau.json` (mỗi tệp: giây đầu, bước giây, rộng ô, cao ô).

## 6. Xong một đòn
- Gửi video bằng `SendUserFile`. Người dùng hay xem bằng điện thoại, nên tin cuối phải đủ ý, bằng tiếng Việt, nói thẳng chỗ còn hở.
- Ghi: `ep_mau/bo/the_don.json` (mục `thu_tu`), `DANH-SACH-HOC-SF.md` (sửa mô tả nếu sai), `BAN-GIAO.md` (một dòng cuối), `TODO.md` ở gốc (một dòng cuối), lỗi mới thì thêm vào `KINH-NGHIEM.md`.
- Commit đúng các file mình đổi rồi push `main`.

## 7. Không được
- Không đụng `QWEN.md`, `start_server.bat`, `.claude/worktrees/`, các file chưa theo dõi có sẵn trong `thu_tran_3d/`, màn 2D `demo/xem/`, thư mục `thu_tran_3d/nan/luu/`.
- Không đưa nhân vật vào game, không ghi vào kho động tác (`thu_tran_3d/nan/`, `goc_ep.js`) khi người dùng chưa bảo.
- Không tiêu điểm Tripo, không mua gì, không tải thêm gì khi chưa hỏi.
- Không gọi agent phụ để soát, tự xem ảnh. Không đọc cả `TODO.md` hay `BAN-GIAO.md`.
- Chỉ dừng tiến trình do mình mở. Không đụng các thẻ trình duyệt đang mở của người dùng.
