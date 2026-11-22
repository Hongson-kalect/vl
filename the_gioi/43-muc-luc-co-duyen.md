# Mục lục cơ duyên (sinh bởi t167, 2026-11-20)

> Để kiểm tra nhanh. **Mọi dữ liệu nằm ở `du_lieu/`**; chạy lại: `python tools/anh/t167_muc_luc_co_duyen.py`. Tài liệu thiết kế: `41-co-duyen.md`, `42-co-duyen-the-luc.md`, `40-he-thong-nhiem-vu.md`.

> **Từ 2026-11-20, cơ duyên thế lực nhỏ được tạo lúc bắt đầu ván (t169) từ 35 mẫu tham số** (`co_duyen_mau_the_luc.json`). Hai bộ cũ `co_duyen_the_luc_nho.json` (236) và `co_duyen_the_luc_viet_tay.json` (28) chỉ còn để tham khảo / so sánh, KHÔNG dùng trực tiếp. Tên nhiệm vụ chỉ theo thế lực, không theo tên người.

**Chế độ gán (chốt lai 2026-11-20):** `dieu_kien` (cơ duyên chung và 236 chuỗi mẫu tham số: chạy ở bất kỳ thế lực thoả điều kiện), `seed` (28 chuỗi viết tay: seed quyết định ván nào kích hoạt), `co_dinh` (dành cho chuyện trọng yếu sau này).

| Bộ | File dữ liệu | Số lượng | Sinh bởi |
|---|---|---|---|
| Lặp lại | `co_duyen.json` (`lap_lai`) | 95 | `t163`, `t163c` |
| Không lặp lại, không gắn thế lực | `co_duyen.json` (`khong_lap_lai`) | 80 | `t163`, `t163b`, `t163c` |
| Gắn thế lực nhỏ (mẫu) | `co_duyen_the_luc_nho.json` | 236 | `t165` |
| Gắn thế lực nhỏ (viết tay) | `co_duyen_the_luc_viet_tay.json` | 28 | `t166` |
| **Mẫu tham số thế lực nhỏ (dùng khi tạo ván)** | `co_duyen_mau_the_luc.json` | 35 mẫu (7 mẫu gốc + 28 mẫu từ chuỗi viết tay) | `t168`, `t168b`; tạo ván: `t169`; kiểm tra: `t170` → `44-kiem-tra-gan-co-duyen.md` |
| **Mẫu tham số cao tầng (thế lực C2, C1, C0)** | `co_duyen_mau_cao_tang.json` | 23 mẫu (12 thường, 8 đặc biệt, 3 đỉnh cao) | `t171`; tạo ván: `t169` (`bake_cao`) |
| **Chuỗi viết tay theo thế lực (co_dinh)** | `co_duyen_viet_tay_the_luc.json` | 47 (hiện chỉ Triều Đình Đại Dực C0-02) | `t172` |
| **Sự kiện thế giới (xuyên nước, co_dinh)** | `co_duyen_the_gioi.json` | 1 (Mệnh lệnh) | `t180` |
| NPC không nhân quả | `co_duyen.json` (`npc_khong_nhan_qua`), `npc_khong_nhan_qua_hinh.json` | 33 | `t163`, `t164` |

**Tổng: 439 cơ duyên (95 lặp lại, 344 chuỗi).**

## 1. Cơ duyên lặp lại (95)

| Mã | Tên | Nấc | Khu | Thời điểm | Xác suất | Kiểu | Hại |
|---|---|---|---|---|---|---|---|
| KD-L001 | Thần thú đi qua | 5–18 | môi trường chiến trường,rừng,núi; vùng thú * | sau_tran | 4% | co_dinh | — |
| KD-L002 | Suối linh trong rừng | 1–11 | môi trường rừng,núi | vao_khu | 6% | co_dinh | — |
| KD-L003 | Lão thợ săn băng bó | 1–6 | tầng T4,T3; môi trường rừng,núi | vao_khu | 8% | co_dinh | — |
| KD-L004 | Nước thanh tâm của sư lão | 3–14 | lĩnh vực phat_mon | vao_khu | 6% | co_dinh | — |
| KD-L005 | Đạo đồng đưa đan hạ | 3–14 | lĩnh vực dao_mon | vao_khu | 6% | co_dinh | — |
| KD-L006 | Mưa xuân thấm đất | 1–18 | môi trường rừng,núi,đồng bằng,bờ sông | moi_ngay | 5% | co_dinh | — |
| KD-L007 | Bà bán trà mời nghỉ chân | 1–7 | tầng T4,T3 | vao_khu | 10% | co_dinh | — |
| KD-L008 | Cây thuốc dại ven đường | 1–8 | môi trường đồng bằng,rừng,núi | duong_di | 7% | co_dinh | — |
| KD-L009 | Chim ưng dẫn đường tới hang trú | 4–12 | môi trường núi,đồi | dang_bi_thuong | 4% | co_dinh | — |
| KD-L010 | Thương nhân tặng thuốc cầm máu | 1–6 | mọi nơi | duong_di | 8% | co_dinh | — |
| KD-L011 | Thầy thuốc dạo chẩn mạch | 1–11 | tầng T3,T4 | vao_khu | 5% | co_dinh | — |
| KD-L012 | Mới thoát chết, được người cứu | 1–18 | mọi nơi | sau_tran | 12% | co_dinh | — |
| KD-L013 | Gió thuận | 1–18 | mọi nơi | duong_di | 6% | co_dinh | — |
| KD-L014 | Ráng chiều linh khí | 5–11 | môi trường núi,đỉnh núi | vao_khu | 4% | co_dinh | — |
| KD-L015 | Vết kiếm trên đá | 3–12 | nút Sơn Môn Võ Phái | vao_khu | 4% | co_dinh | — |
| KD-L016 | Hạc bay qua, tâm tĩnh | 1–18 | môi trường hồ,núi,rừng,bờ sông | vao_khu | 5% | co_dinh | — |
| KD-L017 | Thác nước rửa tâm | 2–11 | môi trường núi,rừng | vao_khu | 4% | co_dinh | — |
| KD-L018 | Tiếng đàn từ xa | 1–18 | mọi nơi | vao_khu | 4% | co_dinh | — |
| KD-L019 | Lửa trại, thịt nướng chia nhau | 1–8 | môi trường rừng,núi,đường | duong_di | 7% | co_dinh | — |
| KD-L020 | Sương mù linh đảo | 4–13 | môi trường biển,đảo,sông | vao_khu | 4% | co_dinh | — |
| KD-L021 | Sau thắng trận huyết nhiệt | 1–18 | mọi nơi | sau_tran | 10% | co_dinh | — |
| KD-L022 | Trăng tròn linh khí thịnh | 3–15 | môi trường núi,rừng,hồ | moi_ngay | 5% | co_dinh | — |
| KD-L023 | Sét đánh gần | 5–14 | môi trường núi,đồng bằng | vao_khu | 2% | co_dinh | — |
| KD-L024 | Khoáng thạch lộ thiên | 1–6 | tầng T4; nút Căn Cứ Ngầm & Vùng Hoang Dã | moi_ngay | 2% | co_dinh | — |
| KD-L025 | Đá chạm sấm sét | 8–15 | nút Căn Cứ Ngầm & Vùng Hoang Dã; môi trường núi,vực | moi_ngay | 1.5% | co_dinh | — |
| KD-L026 | Ngộ ra khi nhìn thác | 4–14 | môi trường núi | moi_ngay | 1.5% | co_dinh | — |
| KD-L027 | Rèn thể bên suối băng | 3–12 | môi trường tuyết,núi | moi_ngay | 2% | co_dinh | — |
| KD-L028 | Theo bước hươu rừng | 1–7 | môi trường rừng | moi_ngay | 2.5% | co_dinh | — |
| KD-L029 | Mắt ưng bổ nhào | 2–9 | môi trường núi,vách đá | moi_ngay | 2.5% | co_dinh | — |
| KD-L030 | Đứng trụ giữa bão cát | 3–12 | môi trường sa mạc | moi_ngay | 2% | co_dinh | — |
| KD-L031 | Sao băng | 1–18 | mọi nơi | moi_ngay | 1% | co_dinh | — |
| KD-L032 | Rương cổ bên đường | 1–12 | mọi nơi | duong_di | 4% | lua_chon | thương tích, mất vật |
| KD-L033 | Hồ nước kỳ lạ | 4–14 | môi trường hồ,núi | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L034 | Quả đỏ lạ | 1–9 | môi trường rừng,núi | vao_khu | 4% | lua_chon | mất vật |
| KD-L035 | Ông lão đánh cờ thách đấu | 2–13 | tầng T3,T2 | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L036 | Tượng đá lạ | 3–12 | môi trường rừng,núi,hang | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L037 | Hang tối | 3–12 | môi trường hang,núi | vao_khu | 4% | lua_chon | thương tích, mất vật |
| KD-L038 | Cầu gỗ mục | 1–8 | môi trường sông,khe núi | duong_di | 4% | lua_chon | mất vật |
| KD-L039 | Chim nói tiếng người | 1–9 | môi trường rừng,làng | vao_khu | 3% | lua_chon | mất vật |
| KD-L040 | Lá bùa dán trên cây | 2–11 | môi trường rừng,hang,núi | vao_khu | 3% | lua_chon | mất vật |
| KD-L041 | Tảng băng trôi có vật lạ | 4–12 | môi trường tuyết,sông băng | vao_khu | 2% | lua_chon | thương tích, mất vật |
| KD-L042 | Giếng cổ nghi ngút hắc khí | 5–14 | nút Căn Cứ Ngầm & Vùng Hoang Dã; lĩnh vực ma_giao_sat_thu | vao_khu | 2% | lua_chon | thương tích, mất vật |
| KD-L043 | Bóng người ném thử | 4–14 | môi trường đường,rừng | duong_di | 3% | lua_chon | thương tích, mất vật |
| KD-L044 | Cổ thụ ngàn năm treo quả | 5–15 | môi trường rừng,núi | vao_khu | 2% | lua_chon | thương tích, mất vật |
| KD-L045 | Kiếm khách lạ chỉ điểm một chiêu | 2–14 | mọi nơi | vao_khu | 3% | co_dinh | — |
| KD-L046 | Ăn mày xin cơm | 1–9 | tầng T3,T2,T4 | vao_khu | 6% | lua_chon | mất vật |
| KD-L047 | Đạo sĩ bói quẻ | 2–14 | tầng T3,T4 | vao_khu | 4% | lua_chon | thương tích, mất vật |
| KD-L048 | Thương nhân lạc đường | 1–8 | mọi nơi | duong_di | 5% | lua_chon | mất vật |
| KD-L049 | Câu cá cùng ngư ông | 1–12 | môi trường hồ,sông,biển | vao_khu | 4% | co_dinh | — |
| KD-L050 | Tiều phu hỏi đường | 1–5 | môi trường rừng | duong_di | 5% | co_dinh | — |
| KD-L051 | Thợ rèn già dạy mẹo | 3–12 | tầng T3,T2,T4 | vao_khu | 3% | co_dinh | — |
| KD-L052 | Đan sư du phương cho nếm mẫu | 3–12 | tầng T3,T2; lĩnh vực dan_duoc | vao_khu | 3% | co_dinh | — |
| KD-L053 | Thiếu nữ hái thuốc chỉ chỗ | 1–8 | môi trường rừng,núi | vao_khu | 5% | co_dinh | — |
| KD-L054 | Võ sĩ bị thương nhờ giúp | 3–12 | mọi nơi | duong_di | 3% | lua_chon | — |
| KD-L055 | Bà lão bán rau đưa quả | 1–6 | tầng T4,T3 | vao_khu | 5% | co_dinh | — |
| KD-L056 | Kẻ lạ nhét vật trong chợ | 3–14 | lĩnh vực ma_giao_sat_thu | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L057 | Nghe kinh buổi tối | 1–14 | lĩnh vực phat_mon | vao_khu | 5% | co_dinh | — |
| KD-L058 | Xem đạo sĩ luyện kiếm buổi sớm | 3–14 | lĩnh vực dao_mon,kiem_dao_phai | vao_khu | 4% | co_dinh | — |
| KD-L059 | Dược sư mời thử thuốc | 5–14 | lĩnh vực dan_duoc | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L060 | Bổ đầu nghi ngờ nhầm | 1–10 | tầng T3,T2; lĩnh vực quan_phu | vao_khu | 3% | lua_chon | mất vật |
| KD-L061 | Đi nhờ thuyền hải tặc | 3–11 | môi trường sông,biển; lĩnh vực hai_tac_thuy_phi | duong_di | 3% | co_dinh | — |
| KD-L062 | Tiêu cục chia rượu | 2–11 | lĩnh vực tieu_cuc | duong_di | 4% | co_dinh | — |
| KD-L063 | Cái bang kể tin vặt | 1–10 | lĩnh vực khat_cai_bang | vao_khu | 5% | co_dinh | — |
| KD-L064 | Thổ phỉ chặn đường | 1–10 | lĩnh vực tho_phi | duong_di | 4% | lua_chon | mất vật |
| KD-L065 | Cơ quan tự phát | 4–13 | lĩnh vực co_quan | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L066 | Thú nhỏ theo bước chân | 2–9 | lĩnh vực ngu_thu | vao_khu | 4% | co_dinh | — |
| KD-L067 | Cổ trùng đậu vai | 4–13 | lĩnh vực doc_co_vu | vao_khu | 3% | lua_chon | thương tích, mất vật |
| KD-L068 | Lò rèn bỏ lửa | 3–12 | lĩnh vực ren_binh_khi | vao_khu | 3% | co_dinh | — |
| KD-L069 | Bị bỏ lại giữa đường | 1–12 | mọi nơi | sau_tran | 10% | co_dinh | — |
| KD-L070 | Cơn bão cát che mắt | 3–12 | môi trường sa mạc | duong_di | 4% | lua_chon | thương tích, mất vật |
| KD-L071 | Kẻ lạ phục kích trên đường | 1–8 | môi trường đường,rừng | duong_di | 2.5% | co_dinh | phục kích |
| KD-L072 | Rắn độc trong bụi cỏ | 1–9 | môi trường rừng,đồng bằng,đầm | vao_khu | 3% | co_dinh | thương tích |
| KD-L073 | Đá lăn trên đèo | 2–10 | môi trường núi,đèo | duong_di | 2.5% | co_dinh | thương tích |
| KD-L074 | Mưa đá bất ngờ | 1–12 | môi trường núi,đồng bằng,thảo nguyên | duong_di | 3% | co_dinh | — |
| KD-L075 | Nước suối có độc | 3–11 | môi trường rừng,núi,đầm | vao_khu | 2.5% | co_dinh | — |
| KD-L076 | Móc túi giữa chợ | 1–9 | tầng T2,T3,T1 | vao_khu | 4% | co_dinh | mất vật |
| KD-L077 | Thức ăn ôi | 1–6 | tầng T4,T3 | vao_khu | 3% | co_dinh | — |
| KD-L078 | Cơn sốt rừng | 2–10 | môi trường rừng,đầm | moi_ngay | 2.5% | co_dinh | — |
| KD-L079 | Đầm lầy nuốt chân | 2–9 | môi trường đầm | duong_di | 3% | co_dinh | mất vật |
| KD-L080 | Bẫy thú bỏ lại | 1–8 | môi trường rừng,núi | duong_di | 3% | co_dinh | thương tích |
| KD-L081 | Gió độc từ hang | 5–13 | môi trường hang,núi | vao_khu | 2% | co_dinh | — |
| KD-L082 | Kẻ lừa bán hàng giả | 1–8 | tầng T3,T2 | vao_khu | 3% | co_dinh | mất vật |
| KD-L083 | Lũ quét ven sông | 4–12 | môi trường sông,đồng bằng,khe núi | duong_di | 1.5% | co_dinh | mất vật |
| KD-L084 | Sét đánh trúng | 8–15 | môi trường núi,đồng bằng | duong_di | 1% | co_dinh | thương tích |
| KD-L085 | Ong độc tấn công | 1–8 | môi trường rừng | vao_khu | 3% | co_dinh | — |
| KD-L086 | Lạc đường mất một ngày | 1–10 | môi trường rừng,núi,sa mạc | duong_di | 4% | co_dinh | — |
| KD-L087 | Dư âm cổ trận | 8–14 | môi trường chiến trường,di tích | vao_khu | 1.5% | co_dinh | — |
| KD-L088 | Tà khí cổ mộ | 8–15 | môi trường hang,di tích,cổ mộ | vao_khu | 1.2% | co_dinh | thương tích |
| KD-L089 | Chướng khí đầm độc | 6–14 | môi trường đầm,rừng | vao_khu | 2% | co_dinh | — |
| KD-L090 | Băng nứt dưới chân | 4–13 | môi trường tuyết,sông băng,hồ | duong_di | 2% | co_dinh | thương tích, mất vật |
| KD-L091 | Rượu pha mê dược | 3–11 | tầng T3,T2,T4 | vao_khu | 2% | co_dinh | mất vật |
| KD-L092 | Kẻ báo thù nhận nhầm người | 4–12 | mọi nơi | duong_di | 1.5% | co_dinh | phục kích |
| KD-L093 | Tập kích khi ẩn thân | 4–15 | mọi nơi | vao_khu | 2% | co_dinh | phục kích, mất ẩn thân |
| KD-L094 | Thú dữ bất ngờ | 1–6 | môi trường rừng,núi | duong_di | 3% | co_dinh | phục kích |
| KD-L095 | Cầu mục sập | 3–10 | môi trường sông,khe núi | duong_di | 2% | co_dinh | thương tích, mất vật |

## 2. Chuỗi không lặp lại, không gắn thế lực (80)

| Mã | Tên | Nấc | Khu | Bước | Nhánh | Hại | Dấu ấn |
|---|---|---|---|---|---|---|---|
| KD-N01 | Lão ăn mày và bình rượu | 2–7 | tầng T3,T4 | 4 | 1 | — | — |
| KD-N02 | Thầy thuốc trọng thương trong rừng | 4–10 | tầng T3,T4; môi trường rừng,núi | 4 | 0 | — | — |
| KD-N03 | Di cốt kiếm khách | 8–14 | nút Sơn Môn Võ Phái; lĩnh vực kiem_dao_phai,dao_mon | 3 | 0 | thương tích, mất vật | — |
| KD-N04 | Linh thú mẹ bị thương | 10–17 | vùng thú VY-04,VY-09,VY-13,VY-20 | 4 | 0 | — | — |
| KD-N05 | Cổ mộ tiền nhân | 8–13 | tầng T2,T1; nút Thành Trì | 4 | 0 | thương tích, mất vật | — |
| KD-N06 | Bản đồ kho báu của thương nhân | 5–12 | mọi nơi | 4 | 0 | — | — |
| KD-N07 | Đạo sĩ luận đạo | 6–13 | lĩnh vực dao_mon | 3 | 0 | thương tích, mất vật | — |
| KD-N08 | Quan thanh liêm bị vu oan | 4–11 | tầng T2,T3; lĩnh vực quan_phu | 4 | 0 | — | — |
| KD-N09 | Tàng kinh các ba câu hỏi | 3–10 | lĩnh vực phat_mon | 3 | 0 | mất vật | — |
| KD-N10 | Thợ rèn lão và mẻ thép đặc biệt | 5–12 | tầng T2,T3; lĩnh vực ren_binh_khi | 4 | 1 | — | — |
| KD-N11 | Thôn ẩn trong núi | 3–9 | nút Căn Cứ Ngầm & Vùng Hoang Dã; môi trường núi,rừng | 4 | 0 | — | — |
| KD-N12 | Thần công vô chủ: ba phép thử | 10–17 | vùng thú VY-04,VY-08,VY-09,VY-13 | 4 | 0 | thương tích, mất vật | — |
| KD-N13 | Hồ ly thương nhân | 6–14 | tầng T2,T1 | 4 | 0 | thương tích, mất vật | — |
| KD-N14 | Chiếc rương gửi một đêm | 5–13 | tầng T1; lĩnh vực quan_phu | 4 | 0 | — | — |
| KD-N15 | Tiếng sáo trên kênh đào | 1–6 | nước dai_chu; môi trường bờ sông,đồng bằng | 4 | 0 | — | — |
| KD-N16 | Mảnh trường thành sập | 4–9 | nước dai_chu; môi trường núi,vách đá | 5 | 0 | — | — |
| KD-N17 | Học trò viễn hành | 2–8 | nước dai_chu; môi trường đường,đồng bằng | 4 | 0 | — | — |
| KD-N18 | Cổ tháp chuông đồng | 8–13 | nước dai_chu; môi trường đồi,núi | 5 | 0 | thương tích, mất vật | — |
| KD-N19 | Kẻ trộm mồ lạc lối | 10–15 | nước dai_chu; môi trường đồi,đồng bằng | 4 | 0 | — | — |
| KD-N20 | Sao rơi trên đỉnh núi | 14–18 | nước dai_chu; môi trường núi,đỉnh núi | 4 | 0 | thương tích, mất vật | — |
| KD-N21 | Chợ đêm bán bóng | 2–8 | nước nam_so; môi trường đô thị,bờ sông | 4 | 0 | mất vật | — |
| KD-N22 | Người lái buôn bị bỏ rơi | 4–9 | nước nam_so; môi trường rừng,sông | 4 | 0 | — | — |
| KD-N23 | Cổ thuyền giữa đầm | 7–12 | nước nam_so; môi trường đầm,hồ | 4 | 0 | — | — |
| KD-N24 | Rừng mưa nuốt tiếng | 9–14 | nước nam_so; môi trường rừng,rừng mưa | 4 | 0 | thương tích, mất vật | — |
| KD-N25 | Bến sông không tên | 12–16 | nước nam_so; môi trường sông,bờ sông | 5 | 1 | — | — |
| KD-N26 | Cây cầu mười hai nhịp | 15–18 | nước nam_so; môi trường sông,núi | 4 | 0 | thương tích, mất vật | — |
| KD-N27 | Đàn ngựa lạc | 1–7 | nước thiet_lan; môi trường thảo nguyên | 4 | 0 | — | — |
| KD-N28 | Mỏ sắt có tiếng khóc | 5–10 | nước thiet_lan; môi trường núi,mỏ | 4 | 0 | mất vật | — |
| KD-N29 | Tù trưởng bị rắn cắn | 7–12 | nước thiet_lan; môi trường thảo nguyên,sa mạc | 4 | 0 | — | — |
| KD-N30 | Chiến trường không thi thể | 10–15 | nước thiet_lan; môi trường chiến trường,thảo nguyên | 4 | 0 | — | — |
| KD-N31 | Gió bão đưa tin | 12–17 | nước thiet_lan; môi trường thảo nguyên,núi | 4 | 0 | thương tích, mất vật | — |
| KD-N32 | Mạch thép dưới đáy sông băng | 15–18 | nước thiet_lan; môi trường tuyết,sông băng | 4 | 0 | — | — |
| KD-N33 | Ốc đảo biến mất | 2–8 | nước sa_da; môi trường sa mạc | 4 | 0 | — | — |
| KD-N34 | Thành cát nửa đêm | 6–11 | nước sa_da; môi trường sa mạc | 4 | 0 | mất vật | — |
| KD-N35 | Hầm nước cổ | 9–14 | nước sa_da; môi trường sa mạc,hang | 4 | 0 | — | — |
| KD-N36 | Lạc đà hóa đá | 11–15 | nước sa_da; môi trường sa mạc | 4 | 0 | thương tích, mất vật | — |
| KD-N37 | Kim tự tháp không đáy | 13–17 | nước sa_da; môi trường sa mạc,di tích | 4 | 0 | thương tích, mất vật | — |
| KD-N38 | Cơn lốc hồn | 16–18 | nước sa_da; môi trường sa mạc | 4 | 0 | thương tích, mất vật | — |
| KD-N39 | Đèo gió thét | 3–9 | nước tuyet_son; môi trường tuyết,núi | 4 | 1 | — | — |
| KD-N40 | Hang băng tiếng đàn | 6–12 | nước tuyet_son; môi trường hang,tuyết | 4 | 0 | thương tích, mất vật | — |
| KD-N41 | Hồ băng nứt | 9–14 | nước tuyet_son; môi trường tuyết,hồ | 4 | 0 | thương tích, mất vật | — |
| KD-N42 | Sư lão bị bão giữ | 11–16 | nước tuyet_son; môi trường tuyết,núi | 4 | 0 | — | — |
| KD-N43 | Giếng trời đóng băng | 13–17 | nước tuyet_son; môi trường tuyết,hang | 4 | 0 | — | — |
| KD-N44 | Người đi tìm bình minh | 16–18 | nước tuyet_son; môi trường tuyết,đỉnh núi | 5 | 0 | thương tích, mất vật | — |
| KD-N45 | Con trăn khóc | 1–6 | nước bach_viet; môi trường rừng,đầm | 4 | 0 | — | — |
| KD-N46 | Làng nghe tiếng trống | 4–9 | nước bach_viet; môi trường rừng | 4 | 0 | — | — |
| KD-N47 | Cổ vật dưới bùn | 8–12 | nước bach_viet; môi trường đầm,rừng | 4 | 0 | — | — |
| KD-N48 | Hoa nở một đêm | 10–15 | nước bach_viet; môi trường rừng | 4 | 0 | — | — |
| KD-N49 | Giọng nói trong sương | 13–17 | nước bach_viet; môi trường rừng,núi | 4 | 0 | thương tích, mất vật | — |
| KD-N50 | Cây cổ thụ biết nói | 15–18 | nước bach_viet; môi trường rừng | 4 | 0 | thương tích, mất vật | — |
| KD-N51 | Con sóng mang chai | 1–6 | nước dong_doanh; môi trường biển,bờ biển | 4 | 0 | — | — |
| KD-N52 | Thuyền ma trong sương | 5–10 | nước dong_doanh; môi trường biển,đảo | 4 | 0 | — | — |
| KD-N53 | Đảo thở | 8–13 | nước dong_doanh; môi trường đảo,biển | 4 | 0 | thương tích, mất vật | — |
| KD-N54 | Tiếng ca dưới sóng | 11–16 | nước dong_doanh; môi trường biển,bờ biển | 4 | 0 | thương tích, mất vật | — |
| KD-N55 | Hải đồ của kẻ đắm tàu | 13–17 | nước dong_doanh; môi trường biển,đảo | 4 | 0 | — | — |
| KD-N56 | Sóng thần và con cá khổng lồ | 16–18 | nước dong_doanh; môi trường biển | 4 | 0 | thương tích, mất vật | — |
| KD-N57 | Bức thư chưa gửi | 1–5 | nước dai_chu; môi trường đường,đồng bằng | 4 | 0 | — | có |
| KD-N58 | Bữa cơm cuối của lão nông | 1–5 | nước dai_chu; môi trường đồng bằng | 5 | 1 | — | có |
| KD-N59 | Người mẹ đợi ở cổng làng | 1–6 | nước tuyet_son; môi trường làng,đường | 4 | 0 | — | có |
| KD-N60 | Con chó già bên mộ | 1–6 | nước sa_da; môi trường sa mạc,đường | 3 | 0 | — | có |
| KD-N61 | Cô nương mù và vò rượu | 1–7 | nước nam_so; môi trường đô thị,bờ sông | 4 | 0 | — | có |
| KD-N62 | Bữa cháo thí | 1–5 | nước dong_doanh; môi trường đô thị,bờ biển | 4 | 1 | — | có |
| KD-N63 | Họa sĩ vẽ người đã khuất | 1–7 | nước thiet_lan; môi trường thảo nguyên,đô thị | 4 | 0 | — | có |
| KD-N64 | Bài hát ru đêm mưa | 1–6 | nước bach_viet; môi trường làng,rừng | 3 | 0 | — | có |
| KD-N65 | Người thợ rèn trao búa | 3–8 | nước dai_chu; môi trường làng,đô thị | 4 | 0 | — | có |
| KD-N66 | Đứa bạn thời quân ngũ | 2–8 | nước thiet_lan; môi trường đường,thảo nguyên | 4 | 1 | — | có |
| KD-N67 | Nụ cười cuối của thầy lang | 2–9 | nước tuyet_son; môi trường làng,tuyết | 4 | 0 | — | có |
| KD-N68 | Vị hiệp sĩ hào sảng | 2–8 | nước dai_chu; môi trường làng,đường | 4 | 0 | thương tích | có |
| KD-N69 | Hai làng tranh nước | 3–9 | nước nam_so; môi trường rừng,sông | 4 | 0 | — | có |
| KD-N70 | Người bị truy đuổi | 3–9 | nước thiet_lan; môi trường thảo nguyên,đường | 4 | 0 | phục kích | có |
| KD-N71 | Kẻ trộm thuốc | 2–8 | nước sa_da; môi trường đô thị,đồng bằng | 4 | 0 | — | có |
| KD-N72 | Lời nhờ của kẻ bại trận | 5–11 | nước dong_doanh; môi trường đường,biển | 4 | 0 | — | có |
| KD-N73 | Hướng dẫn viên tốt bụng | 4–10 | nước bach_viet; môi trường rừng,làng | 4 | 0 | phục kích | có |
| KD-N74 | Món nợ ân tình | 5–11 | nước dai_chu; môi trường đô thị,làng | 4 | 0 | phục kích | có |
| KD-N75 | Đám đông đuổi ăn mày | 2–7 | nước tuyet_son; môi trường làng,đô thị | 3 | 0 | phục kích | có |
| KD-N76 | Ngọn lửa nhà kho | 4–10 | nước nam_so; môi trường đô thị,bờ sông | 3 | 0 | thương tích | có |
| KD-N77 | Người sống sót tìm đến | 6–14 | nước nam_so; môi trường đường,làng | 4 | 0 | phục kích | có |
| KD-N78 | Người được cứu trở lại | 5–14 | nước dai_chu; môi trường làng,đô thị | 3 | 0 | — | có |
| KD-N79 | Lời nhắn từ người đã khuất | 3–12 | nước tuyet_son; môi trường đường,làng | 2 | 0 | — | có |
| KD-N80 | Gia đình của người vô tội | 8–15 | nước dong_doanh; môi trường đô thị,đường | 3 | 0 | phục kích | có |

## 3. Chuỗi gắn thế lực nhỏ, viết tay (28)

| Mã | Tên | Kiểu | Thế lực | Loại | Nấc | Gán |
|---|---|---|---|---|---|---|
| KD-V001 | Hành khất bên cổng Nam Viên | thu_long | C3-08 Nam Viên Thiền Tự | chi_ngoai | 15–18 | seed 75% |
| KD-V002 | Sư thái bị thương giữa tuyết | thu_long | C3-30 Hàn Mai Kiếm Tông | chi_ngoai | 15–18 | seed 75% |
| KD-V003 | Con thú bị trói | thu_long | C3-17 Phù Dung Ngự Thú Các | chi_ngoai | 13–17 | seed 75% |
| KD-V004 | Cửa thử của Mặc Lũy | thu_long | C3-11 Thạch Hành Mặc Môn Lũy | bat_ky | 14–18 | seed 75% |
| KD-V005 | Chưởng quản kho tạm của Khang Lạc | khach_khanh | C3-04 Khang Lạc Tiền Trang | chi_thanh_vien | 13–17 | seed 75% |
| KD-V006 | Bảo tiêu khách khanh Tứ Hải | khach_khanh | C3-37 Tứ Hải Ngân Hào | chi_ngoai | 13–17 | seed 75% |
| KD-V007 | Đúc sư trưởng khách khanh | khach_khanh | C3-03 Hà Bình Thẩm Gia Lò Đúc | chi_ngoai | 14–18 | seed 75% |
| KD-V008 | Dược Vương Hộ Vệ | khach_khanh | C3-23 Kim Sa Dược Vương Các | chi_thanh_vien | 14–18 | seed 75% |
| KD-V009 | Cờ nhờ của Hắc Hổ | bi_loi_dung | C3-06 Hạc Dương Hắc Hổ Phái ↔ C3-07 | bat_ky | 13–17 | seed 75% |
| KD-V010 | Lệnh phong Thiết Cốt | bi_loi_dung | C3-21 Thiết Cốt Cự Nham Môn | chi_thanh_vien | 14–18 | seed 75% |
| KD-V011 | Thánh vật trong ngôi miếu cũ | bi_loi_dung | C3-31 Âm Quỷ Tông | bat_ky | 14–18 | seed 75% |
| KD-V012 | Đơn đặt hàng máu của Huyết Đao | bi_loi_dung | C3-02 Huyết Đao Môn | chi_thanh_vien | 16–18 | seed 75% |
| KD-V013 | Võ quán và vị khách lớn | ke_yeu_nhin | C4-02 Lạc Nhạn Võ Quán | bat_ky | 7–12 | seed 75% |
| KD-V014 | Phí che chở | ke_yeu_nhin | C4-06 Vân Lăng Ngô Đao Môn | bat_ky | 8–13 | seed 75% |
| KD-V015 | Trại tiêu tặc quỳ lạy | ke_yeu_nhin | C4-04 Tử Vong Hác Tiêu Tặc Trại | bat_ky | 8–13 | seed 75% |
| KD-V016 | Treo cờ dưới tên bạn | ke_yeu_nhin | C4-13 Hắc Thạch Lạc Đà Bang | bat_ky | 7–12 | seed 75% |
| KD-V017 | Hai môn phái Hạc Dương | hoa_giai | C3-07 Hạc Dương Kim Đao Môn ↔ C3-06 | bat_ky | 12–16 | seed 75% |
| KD-V018 | Kỵ đao và huyết lang | hoa_giai | C3-19 Hãn Hải Kỵ Đao Lũy ↔ C3-20 | bat_ky | 13–17 | seed 75% |
| KD-V019 | Huyết Kiếm và Kim Sa | hoa_giai | C3-24 Sa Lạc Huyết Kiếm Môn ↔ C3-25 | bat_ky | 13–17 | seed 75% |
| KD-V020 | Hai bang thủy | hoa_giai | C4-03 Trường Hà Thủy Hầu Bang ↔ C4-07 | bat_ky | 6–11 | seed 75% |
| KD-V021 | Chiếc đàn của Yến Gia | an_oan_cu | C3-14 Cô Lam Yến Gia | bat_ky | 15–18 | seed 75% |
| KD-V022 | Hai thanh đao một lời thề | an_oan_cu | C3-16 Lĩnh Nam Phách Đao Môn | bat_ky | 14–18 | seed 75% |
| KD-V023 | Chiếc áo vũ của người cũ | an_oan_cu | C3-12 Tùng Trung Ám Vũ Môn | bat_ky | 16–18 | seed 75% |
| KD-V024 | Lời nguyền trên mai rùa | an_oan_cu | C3-35 Bích Hải Thần Quy Môn | bat_ky | 14–18 | seed 75% |
| KD-V025 | Dược Hiệu sắp đóng cửa | cau_vien | C4-01 Bách Thảo Dược Hiệu | chi_ngoai | 6–11 | seed 75% |
| KD-V026 | Dệt phường mất thợ | cau_vien | C4-09 Tố Sa Dệt Phường | bat_ky | 6–11 | seed 75% |
| KD-V027 | San hô đang chết | cau_vien | C4-24 Triều Tịch San Hô Phường | bat_ky | 6–11 | seed 75% |
| KD-V028 | Hội khổ hành lạc đường | cau_vien | C4-18 Nguyệt Nha Khổ Hành Hội | bat_ky | 7–12 | seed 75% |

## 4. Chuỗi gắn thế lực nhỏ, mẫu theo lĩnh vực (236, 4 chuỗi mỗi thế lực)

| Thế lực | Tầng | Nước | Thành viên | Ngoài | Bất kỳ | Vượt vùng (kiểu) | Nấc vượt |
|---|---|---|---|---|---|---|---|
| C3-01 Dực Kinh Thôi Thị | C3 | dai_chu | KD-T001 | KD-T002 | KD-T003 | KD-T004 (C) | 14–18 |
| C3-02 Huyết Đao Môn | C3 | dai_chu | KD-T005 | KD-T006 | KD-T007 | KD-T008 (A) | 16–18 |
| C3-03 Hà Bình Thẩm Gia Lò Đúc | C3 | dai_chu | KD-T009 | KD-T010 | KD-T011 | KD-T012 (B) | 14–18 |
| C3-04 Khang Lạc Tiền Trang | C3 | dai_chu | KD-T013 | KD-T014 | KD-T015 | KD-T016 (C) | 13–17 |
| C3-05 Long Môn Tiêu Cục | C3 | dai_chu | KD-T017 | KD-T018 | KD-T019 | KD-T020 (A) | 15–18 |
| C3-06 Hạc Dương Hắc Hổ Phái | C3 | dai_chu | KD-T021 | KD-T022 | KD-T023 | KD-T024 (B) | 13–17 |
| C3-07 Hạc Dương Kim Đao Môn | C3 | dai_chu | KD-T025 | KD-T026 | KD-T027 | KD-T028 (C) | 12–16 |
| C3-08 Nam Viên Thiền Tự | C3 | dai_chu | KD-T029 | KD-T030 | KD-T031 | KD-T032 (A) | 15–18 |
| C3-09 Thanh Loan Phái | C3 | dai_chu | KD-T033 | KD-T034 | KD-T035 | KD-T036 (B) | 15–18 |
| C3-10 Thanh Long Trại Thổ Phỉ | C3 | dai_chu | KD-T037 | KD-T038 | KD-T039 | KD-T040 (C) | 11–15 |
| C3-11 Thạch Hành Mặc Môn Lũy | C3 | dai_chu | KD-T041 | KD-T042 | KD-T043 | KD-T044 (A) | 14–18 |
| C3-12 Tùng Trung Ám Vũ Môn | C3 | dai_chu | KD-T045 | KD-T046 | KD-T047 | KD-T048 (B) | 16–18 |
| C3-14 Cô Lam Yến Gia | C3 | nam_so | KD-T049 | KD-T050 | KD-T051 | KD-T052 (A) | 15–18 |
| C3-15 Giang Nam Thẩm Thị Hào Tộc | C3 | nam_so | KD-T053 | KD-T054 | KD-T055 | KD-T056 (B) | 14–18 |
| C3-16 Lĩnh Nam Phách Đao Môn | C3 | nam_so | KD-T057 | KD-T058 | KD-T059 | KD-T060 (C) | 14–18 |
| C3-17 Phù Dung Ngự Thú Các | C3 | nam_so | KD-T061 | KD-T062 | KD-T063 | KD-T064 (A) | 13–17 |
| C3-18 Phúc Oai Tiêu Cục | C3 | nam_so | KD-T065 | KD-T066 | KD-T067 | KD-T068 (B) | 10–14 |
| C3-19 Hãn Hải Kỵ Đao Lũy | C3 | thiet_lan | KD-T069 | KD-T070 | KD-T071 | KD-T072 (C) | 13–17 |
| C3-20 Khắc Liệt Huyết Lang Tộc | C3 | thiet_lan | KD-T073 | KD-T074 | KD-T075 | KD-T076 (A) | 14–18 |
| C3-21 Thiết Cốt Cự Nham Môn | C3 | thiet_lan | KD-T077 | KD-T078 | KD-T079 | KD-T080 (B) | 14–18 |
| C3-23 Kim Sa Dược Vương Các | C3 | sa_da | KD-T081 | KD-T082 | KD-T083 | KD-T084 (A) | 14–18 |
| C3-24 Sa Lạc Huyết Kiếm Môn | C3 | sa_da | KD-T085 | KD-T086 | KD-T087 | KD-T088 (B) | 13–17 |
| C3-25 Sa Đà Kim Sa Tộc | C3 | sa_da | KD-T089 | KD-T090 | KD-T091 | KD-T092 (C) | 14–18 |
| C3-26 Tây Cương Hỏa Diệm Cơ Quan Lũy | C3 | sa_da | KD-T093 | KD-T094 | KD-T095 | KD-T096 (A) | 14–18 |
| C3-27 Băng Phách Luyện Khí Trang | C3 | tuyet_son | KD-T097 | KD-T098 | KD-T099 | KD-T100 (B) | 14–18 |
| C3-28 Băng Tâm Đan Các | C3 | tuyet_son | KD-T101 | KD-T102 | KD-T103 | KD-T104 (C) | 12–16 |
| C3-29 Cực Bắc Ngự Hùng Môn | C3 | tuyet_son | KD-T105 | KD-T106 | KD-T107 | KD-T108 (A) | 13–17 |
| C3-30 Hàn Mai Kiếm Tông | C3 | tuyet_son | KD-T109 | KD-T110 | KD-T111 | KD-T112 (B) | 15–18 |
| C3-31 Âm Quỷ Tông | C3 | tuyet_son | KD-T113 | KD-T114 | KD-T115 | KD-T116 (C) | 14–18 |
| C3-32 Hắc Mãng Độc Xà Trại | C3 | bach_viet | KD-T117 | KD-T118 | KD-T119 | KD-T120 (A) | 13–17 |
| C3-35 Bích Hải Thần Quy Môn | C3 | dong_doanh | KD-T121 | KD-T122 | KD-T123 | KD-T124 (A) | 14–18 |
| C3-37 Tứ Hải Ngân Hào | C3 | dong_doanh | KD-T125 | KD-T126 | KD-T127 | KD-T128 (C) | 13–17 |
| C3-38 U Minh Giáo Phân Đà | C3 | dong_doanh | KD-T129 | KD-T130 | KD-T131 | KD-T132 (A) | 14–18 |
| C3-39 Tử Vong Cốc Tuyệt Mệnh Trại | C3 | vung_dem | KD-T133 | KD-T134 | KD-T135 | KD-T136 (B) | 14–18 |
| C4-01 Bách Thảo Dược Hiệu | C4 | dai_chu | KD-T137 | KD-T138 | KD-T139 | KD-T140 (C) | 6–10 |
| C4-02 Lạc Nhạn Võ Quán | C4 | dai_chu | KD-T141 | KD-T142 | KD-T143 | KD-T144 (A) | 7–11 |
| C4-03 Trường Hà Thủy Hầu Bang | C4 | dai_chu | KD-T145 | KD-T146 | KD-T147 | KD-T148 (B) | 6–10 |
| C4-04 Tử Vong Hác Tiêu Tặc Trại | C4 | dai_chu | KD-T149 | KD-T150 | KD-T151 | KD-T152 (C) | 8–12 |
| C4-05 Xích Phong Thảo Khấu | C4 | dai_chu | KD-T153 | KD-T154 | KD-T155 | KD-T156 (A) | 7–11 |
| C4-06 Vân Lăng Ngô Đao Môn | C4 | nam_so | KD-T157 | KD-T158 | KD-T159 | KD-T160 (B) | 8–12 |
| C4-07 Phong Cầu Ngư Bá Bang | C4 | nam_so | KD-T161 | KD-T162 | KD-T163 | KD-T164 (C) | 7–11 |
| C4-08 Bích Hồ Thủy Tặc Doanh | C4 | nam_so | KD-T165 | KD-T166 | KD-T167 | KD-T168 (A) | 7–11 |
| C4-09 Tố Sa Dệt Phường | C4 | nam_so | KD-T169 | KD-T170 | KD-T171 | KD-T172 (B) | 6–10 |
| C4-10 Cương Thiết Lò Rèn | C4 | thiet_lan | KD-T173 | KD-T174 | KD-T175 | KD-T176 (C) | 7–11 |
| C4-11 Huyết Nhận Mã Tặc Lũy | C4 | thiet_lan | KD-T177 | KD-T178 | KD-T179 | KD-T180 (A) | 7–11 |
| C4-12 Hắc Nham Thú Liệp Doanh | C4 | thiet_lan | KD-T181 | KD-T182 | KD-T183 | KD-T184 (B) | 8–12 |
| C4-13 Hắc Thạch Lạc Đà Bang | C4 | sa_da | KD-T185 | KD-T186 | KD-T187 | KD-T188 (C) | 7–11 |
| C4-14 Thổ Hỏa La Quyền Quán | C4 | sa_da | KD-T189 | KD-T190 | KD-T191 | KD-T192 (A) | 6–10 |
| C4-15 Độc Hạt Sa Đạo Trại | C4 | sa_da | KD-T193 | KD-T194 | KD-T195 | KD-T196 (B) | 8–12 |
| C4-16 Bạch Lang Thú Săn Lũy | C4 | tuyet_son | KD-T197 | KD-T198 | KD-T199 | KD-T200 (C) | 8–12 |
| C4-17 Hàn Băng Thảo Dược Phường | C4 | tuyet_son | KD-T201 | KD-T202 | KD-T203 | KD-T204 (A) | 7–11 |
| C4-18 Nguyệt Nha Khổ Hành Hội | C4 | tuyet_son | KD-T205 | KD-T206 | KD-T207 | KD-T208 (B) | 7–11 |
| C4-19 Hắc Miêu Độc Trùng Trại | C4 | bach_viet | KD-T209 | KD-T210 | KD-T211 | KD-T212 (C) | 8–12 |
| C4-20 Mộc Miên Dược Thương Điếm | C4 | bach_viet | KD-T213 | KD-T214 | KD-T215 | KD-T216 (A) | 6–10 |
| C4-21 Vong Mạng Độc Đầm Bang | C4 | bach_viet | KD-T217 | KD-T218 | KD-T219 | KD-T220 (B) | 7–11 |
| C4-22 Đằng Cáp Thú Liệp Phường | C4 | bach_viet | KD-T221 | KD-T222 | KD-T223 | KD-T224 (C) | 7–11 |
| C4-23 Hắc Phàm Thủy Phỉ Đội | C4 | dong_doanh | KD-T225 | KD-T226 | KD-T227 | KD-T228 (A) | 7–11 |
| C4-24 Triều Tịch San Hô Phường | C4 | dong_doanh | KD-T229 | KD-T230 | KD-T231 | KD-T232 (B) | 6–10 |
| C4-25 Xích Tiêu Lãng Nhân Quán | C4 | dong_doanh | KD-T233 | KD-T234 | KD-T235 | KD-T236 (C) | 8–12 |

## 4b. Chuỗi viết tay theo thế lực, co_dinh (47)

| Mã | Tên | Thế lực | Loại | Nấc | Bước | Lựa chọn |
|---|---|---|---|---|---|---|
| VT-C0-02-01 | Cung biến của Triều Đình Đại Dực | C0-02 Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | chi_thanh_vien | 10–16 | 25 | 23 |
| VT-C0-02-02 | Thư tay vượt khỏi Triều Đình Đại Dực | C0-02 Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | chi_ngoai | 10–16 | 7 | 6 |
| VT-C0-02-03 | Người trong Thiên Lao của Triều Đình Đại Dực | C0-02 Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | bat_ky | 12–17 | 7 | 5 |
| VT-C0-02-04 | Ấn tín của Triều Đình Đại Dực | C0-02 Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | chi_thanh_vien | 14–16 | 9 | 9 |
| VT-C0-02-05 | Thuế lương nặng của Triều Đình Đại Dực | C0-02 Triều Đình Đại Dực (Lục Bộ & Cấm Quân) | bat_ky | 8–12 | 9 | 7 |
| VT-C0-01-01 | Lệnh trên của Huyền Ảnh Vệ & Ngân Hình Môn | C0-01 Huyền Ảnh Vệ & Ngân Hình Môn | chi_thanh_vien | 10–15 | 17 | 16 |
| VT-C0-01-02 | Án oan nơi Chiếu Ngục | C0-01 Huyền Ảnh Vệ & Ngân Hình Môn | chi_thanh_vien | 8–12 | 9 | 9 |
| VT-C0-01-03 | Lệnh truy nã của Ngân Hình Môn | C0-01 Huyền Ảnh Vệ & Ngân Hình Môn | bat_ky | 6–11 | 6 | 4 |
| VT-C0-01-04 | Mật thám trá hình của Huyền Ảnh Vệ & Ngân Hình Môn | C0-01 Huyền Ảnh Vệ & Ngân Hình Môn | chi_ngoai | 12–15 | 7 | 7 |
| VT-C0-01-05 | Thần Bộ tách môn khỏi Huyền Ảnh Vệ & Ngân Hình Môn | C0-01 Huyền Ảnh Vệ & Ngân Hình Môn | chi_thanh_vien | 14–16 | 12 | 9 |
| VT-C0-01-06 | Lá thư của người lính Huyền Ảnh Vệ | C0-01 Huyền Ảnh Vệ & Ngân Hình Môn | bat_ky | 3–7 | 6 | 3 |
| VT-C0-07-01 | Cửa vào Hội Tù Trưởng Vạn Diệp | C0-07 Hội Tù Trưởng Vạn Diệp | chi_ngoai | 10–15 | 12 | 15 |
| VT-C0-07-02 | Hội Tù Trưởng Vạn Diệp vỡ đôi | C0-07 Hội Tù Trưởng Vạn Diệp | chi_thanh_vien | 10–16 | 16 | 15 |
| VT-C0-07-03 | Lễ Tạ Rừng của Hội Tù Trưởng Vạn Diệp | C0-07 Hội Tù Trưởng Vạn Diệp | bat_ky | 4–9 | 8 | 6 |
| VT-C0-07-04 | Bệnh lạ ở Hội Tù Trưởng Vạn Diệp | C0-07 Hội Tù Trưởng Vạn Diệp | bat_ky | 8–12 | 13 | 9 |
| VT-C0-07-05 | Thú Vương nổi giận trong Hội Tù Trưởng Vạn Diệp | C0-07 Hội Tù Trưởng Vạn Diệp | chi_thanh_vien | 13–16 | 13 | 11 |
| VT-C0-07-06 | Người nắm trận chướng khí của Hội Tù Trưởng Vạn Diệp | C0-07 Hội Tù Trưởng Vạn Diệp | chi_thanh_vien | 15–17 | 14 | 11 |
| VT-C0-03-01 | Hợp đồng hai phe của Hội Đồng Thành Bang Vân Thủy | C0-03 Hội Đồng Thành Bang Vân Thủy | chi_thanh_vien | 8–14 | 15 | 14 |
| VT-C0-03-02 | Phiên tòa Thương Pháp của Hội Đồng Thành Bang Vân Thủy | C0-03 Hội Đồng Thành Bang Vân Thủy | bat_ky | 5–10 | 6 | 5 |
| VT-C0-03-03 | Hải lộ Đông của Hội Đồng Thành Bang Vân Thủy | C0-03 Hội Đồng Thành Bang Vân Thủy | chi_ngoai | 10–15 | 12 | 9 |
| VT-C0-03-04 | Kho bạc thiếu một ngăn của Hội Đồng Thành Bang Vân Thủy | C0-03 Hội Đồng Thành Bang Vân Thủy | chi_thanh_vien | 8–12 | 11 | 10 |
| VT-C0-03-05 | Mười hai thành bang của Hội Đồng Thành Bang Vân Thủy | C0-03 Hội Đồng Thành Bang Vân Thủy | chi_thanh_vien | 14–16 | 12 | 10 |
| VT-C0-03-06 | Bữa tiệc của Đại Thương Gia ở Hội Đồng Thành Bang Vân Thủy | C0-03 Hội Đồng Thành Bang Vân Thủy | bat_ky | 4–8 | 6 | 6 |
| VT-C0-04-01 | Đại Hội bầu Đại Hãn của Vương Đình Thiết Lân | C0-04 Vương Đình Đại Hãn (Thiết Lân) | chi_thanh_vien | 10–16 | 20 | 22 |
| VT-C0-04-02 | Lương thảo mùa đông của Vương Đình Thiết Lân | C0-04 Vương Đình Đại Hãn (Thiết Lân) | bat_ky | 6–11 | 12 | 11 |
| VT-C0-04-03 | Tro cốt chiến hữu của Vương Đình Thiết Lân | C0-04 Vương Đình Đại Hãn (Thiết Lân) | bat_ky | 3–8 | 7 | 3 |
| VT-C0-04-04 | Vàng của kẻ lạ trên thảo nguyên Thiết Lân | C0-04 Vương Đình Đại Hãn (Thiết Lân) | chi_ngoai | 10–15 | 11 | 8 |
| VT-C0-04-05 | Kỵ binh xuống Khuyết Môn của Vương Đình Thiết Lân | C0-04 Vương Đình Đại Hãn (Thiết Lân) | chi_thanh_vien | 13–16 | 10 | 8 |
| VT-C0-04-06 | Lang Thần lên tiếng ở Vương Đình Thiết Lân | C0-04 Vương Đình Đại Hãn (Thiết Lân) | chi_thanh_vien | 16–18 | 13 | 14 |
| VT-C0-05-01 | Nước đổi lấy người của Sa Hoàng Minh Chủ Phủ | C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà) | chi_thanh_vien | 10–15 | 19 | 16 |
| VT-C0-05-02 | Hạn hán ở Vân Tuyền của Sa Hoàng Minh Chủ Phủ | C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà) | bat_ky | 4–9 | 8 | 9 |
| VT-C0-05-03 | Hội Kỵ Mã và Đao Khách của Sa Hoàng Minh Chủ Phủ | C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà) | chi_thanh_vien | 10–14 | 12 | 12 |
| VT-C0-05-04 | Thánh Nữ trốn khỏi Kim Luân của Sa Hoàng Minh Chủ Phủ | C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà) | chi_ngoai | 10–15 | 11 | 5 |
| VT-C0-05-05 | Bão cát Hắc Thị của Sa Hoàng Minh Chủ Phủ | C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà) | bat_ky | 8–12 | 13 | 7 |
| VT-C0-05-06 | Sa Hoàng Minh Chủ không còn tự quyết | C0-05 Sa Hoàng Minh Chủ Phủ (Sa Đà) | chi_thanh_vien | 15–17 | 13 | 13 |
| VT-C0-06-01 | Viện Tăng Già hiệp thương của Tuyết Sơn | C0-06 Viện Tăng Già Tuyết Sơn | chi_thanh_vien | 10–16 | 18 | 19 |
| VT-C0-06-02 | Khách lạc trên Thiên Lôn của Viện Tăng Già Tuyết Sơn | C0-06 Viện Tăng Già Tuyết Sơn | bat_ky | 3–8 | 7 | 3 |
| VT-C0-06-03 | Giới luật và một lỗi nhỏ của Viện Tăng Già Tuyết Sơn | C0-06 Viện Tăng Già Tuyết Sơn | chi_thanh_vien | 8–12 | 6 | 6 |
| VT-C0-06-04 | Người ngoài xin tị nạn ở Viện Tăng Già Tuyết Sơn | C0-06 Viện Tăng Già Tuyết Sơn | chi_ngoai | 10–15 | 13 | 8 |
| VT-C0-06-05 | Băng Phong Cổ Huyệt thức giấc ở Tuyết Sơn | C0-06 Viện Tăng Già Tuyết Sơn | bat_ky | 10–14 | 12 | 12 |
| VT-C0-06-06 | Hoạt Phật nhập định không tỉnh của Tuyết Sơn | C0-06 Viện Tăng Già Tuyết Sơn | chi_thanh_vien | 16–18 | 14 | 14 |
| VT-C0-08-01 | Chư hầu theo kẻ mạnh của Huyền Phủ Võ Sĩ Đoàn | C0-08 Huyền Phủ Võ Sĩ Đoàn | chi_thanh_vien | 10–15 | 14 | 15 |
| VT-C0-08-02 | Lời thề của gia thần ở Huyền Phủ Võ Sĩ Đoàn | C0-08 Huyền Phủ Võ Sĩ Đoàn | chi_thanh_vien | 8–12 | 10 | 8 |
| VT-C0-08-03 | Mùa đánh cá ở Nguyệt Giản Cảng của Huyền Phủ Võ Sĩ Đoàn | C0-08 Huyền Phủ Võ Sĩ Đoàn | bat_ky | 3–8 | 6 | 3 |
| VT-C0-08-04 | Hải tặc phản của Huyền Phủ Võ Sĩ Đoàn | C0-08 Huyền Phủ Võ Sĩ Đoàn | chi_ngoai | 10–15 | 13 | 11 |
| VT-C0-08-05 | Kiếm cổ giữ cửa của Huyền Phủ Võ Sĩ Đoàn | C0-08 Huyền Phủ Võ Sĩ Đoàn | bat_ky | 13–16 | 14 | 9 |
| VT-C0-08-06 | Chinh Di Đại Tướng Quân nhận lệnh ở Huyền Phủ Võ Sĩ Đoàn | C0-08 Huyền Phủ Võ Sĩ Đoàn | chi_thanh_vien | 15–17 | 16 | 18 |

## 5. Mã dấu ấn đang dùng

an_tien_ke_yeu, bao_cao_dong_mon, bao_dong_ngan_cuop, bao_ve_lang_chong_the_luc_minh, bao_ve_nguoi_yeu, bat_nguoi_gia_yeu, bat_nguoi_vi_cuu_vo, bo_chay_khoi_toi_loi, bo_mac_hai_ben, bo_xac_cuu_nguoi_song, buoc_bo_hang_cam, che_cho_nguoi_bi_truy, chia_deu, chia_ky_vat, chia_thuoc_vi_tinh, chiem_hang_cam, cho_muon_danh, cho_vay_nguoi_ngay_that, cho_vay_vi_ap_luc, choi_bo_loi_lam, chon_ben_manh, chon_ben_yeu, chon_cung_nguoi_mat, chon_dan_cung_mo, chon_dao, chon_nghe_hon_cua, chon_tai_cho, chon_the_luc_biet_ro, chuyen_thu_cho_cha, cuop_kho_luong_lang, cuop_thuoc_ca_lang, cuu_cua_truoc_nguoi, cuu_lay_co_phan, cuu_mien_phi, cuu_nguoi_truoc, cuu_thu_bi_trói, dan_cho_ve_lang, dat_chen_ruou_cho_nguoi_chet, day_het_long, de_vat_o_lai, do_loi_cho_menh_lenh, doi_chat_nguoi_an, doi_chung_cu, doi_hoa_giai, doi_phan_thuong_qua_cao, dua_thay_thuoc_den_cuoi, dung_nhin_bat_cong, giai_tan_trai_cuop, giao_ke_pha_ran, giao_nguoi_vo_toi, giau_su_that, giet_nguoi_theo_danh_sach, giet_nguoi_tot_theo_lenh, giu_bi_quyet, giu_dan_nguoi_chet, giu_dung_loi_hua_voi_khach, giu_ky_niem, giu_loi_hua_voi_nguoi_chet, giup_ke_manh_hon, giup_nguoi_nguy_cap, gop_suc_cho_nguoi_ngheo, hat_cung_nguoi_mat_con, hoa_giai, hoan_thue_cho_dan, hoi_chu_truoc, hoi_ky_truoc_khi_lam, hoi_thang_than_phan, hua_theo_dam_dong, im_lang_truoc_nguoi_bi_hai, ke_chuyen_nguoi_da_khuat, khoe_manh_voi_ke_yeu, khong_cho_muon_danh, khong_cuu_the_luc_yeu, khong_giet_nguoi_vo_toi, khong_nhan_bao_dap, khong_tham, kiem_chung_truoc_khi_quyet, lam_cong_bang_cho_hai_ben, lam_ngo_chuyen_hang_den, lam_ngo_danh_sach, lam_ngo_hang_cam, lay_ngoc_cuu_nguoi, lieu_mang_cuu_ca_hai, mang_xac_ve, mo_thu_nguoi_chet, ngan_cuop_tham_lang, ngoi_ben_nguoi_hap_hoi, nguoi_mang_tin_buon, nhan_bua_than_tho_ren, nhan_hoi_lo, nhan_lam_chu_trai_cuop, nhan_on_nguoi_duoc_cuu, nhan_thanh_vat_cua_lang, nhan_toi_voi_goa_phu, noi_lai_nguoi_cu, noi_su_that_thu_oan, o_lai_lang_nghe, o_lai_nghe_hat_ru, pha_thanh_vat, phan_doi_menh_lenh, rut_tay_bao_nguoi_bi_hai, tha_ca_trai_cuop, tha_ke_pha_ran, tham_cua_cai, thanh_ke_cuoc_cho_ke_manh, thu_long_lanh_nhat, thu_long_manh_tay, thu_long_tu_bi, thu_thue_oan, thuong_loai_vat, tin_nguoi_yeu_the, to_giac_chuyen_hang, to_giac_hang_cam, tra_bia_cho_lang, tra_dan, tra_tien_thay, tra_vat_cho_nguoi_than, tranh_thu_cua_nguoi, tu_do_cho_tho, ung_ho_chu, ung_ho_nguoi_bi_boi_uoc, ung_ho_the_luc_manh, xin_loi_nguoi_bi_hai, xu_ly_riêng

