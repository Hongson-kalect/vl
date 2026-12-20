# Thế giới & thế lực (W0, W1, W2)

Chạy: cấu hình `demo` (`demo/index.html`), vào ván. Tắt để so: `?sh=0` (ba lớp quyền), `?w1=0` (dân, an ninh).

| Làm gì | Mong đợi | Đã kiểm |
|---|---|---|
| Mở bản đồ (M), bấm nơi đang đứng | Chi phối, cai quản, số thế lực khác, rồi «An ninh · Đời sống · Nắm» | ◐ Claude kiểm chữ, người dùng chưa bấm thử |
| Đi sang nơi khác, mở bản đồ, bấm nơi vừa rời | «Lần ghé trước…: …» | ✅ |
| Bấm nơi chưa từng tới | Không có dòng an ninh | ✅ |
| Qua cổng có thế lực giữ | Chủ cổng là thế lực chi phối | ◐ (W0: 9/103 cổng đổi chủ) |
| Chuyện giết / cướp / bắt cóc ở nơi đang đứng rồi mở hộp | An ninh tụt (một vụ: −0,8; dồn nhiều mới đổi chữ) | ◐ kiểm bằng lệnh, chưa gặp khi chơi |
| Lưu rồi nạp; `DOL.chay([12,31,40,5],{thang:12})` | Giống chạy thẳng | ✅ |

| Góp vốn (Sổ thiên cơ / đạo tu), chờ tới hạn khi bên rao kèo cạn quỹ | Nhận ít hơn, có dòng «cạn quỹ» | ◐ kiểm bằng lệnh |
| Lương / thưởng bằng bạc khi thế lực cạn quỹ | «… bạc (quỹ cạn, hẹn …)» | ◐ kiểm bằng lệnh |
| Chạy 30 năm | Ngân khố ngang ~1,6 triệu; 7/238 thế lực âm quỹ quá 12 tháng | ✅ |

| Sang tháng nhiều lần ở nơi có thế lực chi phối, mở hộp thông tin | Có dòng «…: mới tăng phí / cho người tuần tra…» | ◐ kiểm bằng lệnh |
| Thế lực hành động ở nơi đang đứng | Có dòng nhật ký | ◐ |
| 30 năm (`TLQY.dem`) | Nhiều loại việc, không loại nào quá nửa; người đứng đầu «tham» tăng phí nhiều hơn «nhân từ» (26 % so 11 %) | ✅ |
| Ép thiếu quỹ (`am`) | Cắt chi, bỏ cứ điểm, bán điểm, vay đều xảy ra | ✅ bằng lệnh |

| 20 năm, so nấc NPC trước / sau W2b | Chậm không quá 15 % | ✅ 14,53 → 13,00 |
| Người trong thế lực giàu vs người tự do | Người tự do chậm hẳn (6,3 → 3,2) | ✅ đo |

| Là thành viên, có cống hiến, mở mục Tu hành | Nút «Đổi N cống hiến» cạnh nút mua; bấm thì trừ điểm, được vật | ◐ kiểm bằng lệnh |
| Ngăn «Trong thế lực» khi thế lực vừa tuần tra / giữ / mở cơ sở / giành điểm | Mục «Việc đang cần người», hạn 3 tháng; tới nơi mới có nút «Làm» (mất 1 tháng) | ◐ kiểm bằng lệnh |
| Làm việc thành công | Uy tín +8, cống hiến +6, lương một tháng từ ngân khố | ◐ kiểm bằng lệnh |

Tắt W2: `?w2=0`.

## Lỗi / hạn chế đã biết
- Đoàn kết hầu như luôn 100 (tự hồi +1 mỗi tháng) nên «thưởng» và «bất ổn» ít khi có tác dụng — số tạm.
- Thế lực gần như không lâm nạn trong chạy thường, nên bậc thang khủng hoảng hiếm khi thấy.
- Tiền gửi tiền trang của NPC vẫn phình (85 triệu sau 30 năm, do lãi 0,3 %/tháng) — có sẵn từ trước, để bước riêng sau W2.
- Thế lực nhỏ chỉ ở một nơi gần như luôn «chắc» (nhân lực 10 % dân, nhu cầu dân/10) — số tạm, chỉnh sau.
- Một vụ đơn lẻ hiếm khi đổi được chữ an ninh.

## Chưa làm
- Đổi chủ khi mất kiểm soát (W5); di dân.
