# Nguồn động tác quay từ người thật
| File | Gốc | Giấy phép |
|---|---|---|
| `da_truoc`, `da_vong`, `da_ngang`, `dam_thang` | Open Motion Project by ACCAD / The Ohio State University (`Male2_bvh.zip`: G2_FrontKick, G9_RoundhouseRight, G1_SidekickLeadingLeft, E4_CrossRight), https://accad.osu.edu/research/motion-lab/mocap-system-and-data | CC BY 3.0: dùng thương mại được, **phải ghi tên nguồn và nói đã chỉnh sửa** |
| `di_kiem` | Open Motion Project by ACCAD / The Ohio State University (`Male2_bvh.zip`: B3_Walk, B5_WalkBackwards, C3_Run, D3_RunToReady, D6_ReadyToRun, E3_Advance, E4_QuickAdvance, E5_Retreat, E6_QuickRetreat, E9_SideStepLeft, E10_SideStepRight), cùng nguồn trên | CC BY 3.0: dùng thương mại được, phải ghi nguồn trong game |
| `kiem_1`, `kiem_2` | CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), đoạn 02_08, 02_09; bản BVH của Bruce Hahne, lấy qua github.com/sfd158/cmu-mocap | README bản BVH: CMU không hạn chế, dùng thương mại được. Trang CMU gốc không mở được ngày 2026-12-25 nên **chưa đọc tận gốc** |
| `ual_combo`, `ual_a`, `ual_b`, `ual_c`, `ual_lao` | Universal Animation Library 2 [Standard] của Quaternius (`Sword_Regular_Combo/A/B/C`, `Sword_Dash_RM`); `ual_van` (`Hit_Knockback_RM`), `ual_day` (`LayToIdle`), https://opengameart.org/content/universal-animation-library-2 | CC0 1.0 (ghi trên trang tải và `License.txt` trong gói): dùng thương mại được, không bắt buộc ghi tên. Động tác do hoạ sĩ dựng, không phải người thật quay |

Đã chỉnh sửa: cắt đoạn, 30 hoặc 60 khung/giây, đổi tỉ lệ theo chiều dài chân, quay mặt về trước (`tools/thu/goc3d/bvh_doc.py`).
