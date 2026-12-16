# Prompt vẽ lại NỀN NÚT (Phố chính) — hình chữ nhật kín khung, 2026-11-28

> Sinh từ bảng mô tả đang dùng ở `t229_dia_diem_hinh.py` (KHUON, NUOC) và `t230_the_luc_lon_hinh.py` (TL) — cùng nội dung với nền hiện tại (`t235_nen_lon.py`), chỉ đổi khung: **chữ nhật 16:9, kín 4 cạnh, không viền giấy, không đảo hình thoi**.
> Cỡ: vẽ **1344×768** (hoặc lớn hơn cùng tỉ lệ 16:9); game hiện ở 1280×720. Tên file khi tải lên không quan trọng — chọn đúng nhóm ở tab **"Nền nút" / "Nền thế lực C0/C1"** của trang chọn ảnh (8767) rồi bấm "Áp dụng vào demo".
> **Ảnh tham chiếu style** (đúng nét thủy mặc đang dùng): `tools/anh/figure_lib/nen_lon/nut/<khoá>.png` (nền hiện tại của chính nút đó — dùng làm ảnh tham chiếu bố cục / kiến trúc), cảnh trong nhà kín khung để tham chiếu khung chữ nhật: `demo/anh_nen/trong/*.webp`. Bảng xem nhanh: `tools/anh/figure_lib/nen_lon/bang_nut.jpg`, `bang_thelucl.jpg`.
> **Lưu ý bố cục cho game:** để trống đường / sân / quảng trường rộng (biểu tượng địa điểm và NPC nhỏ được đặt lên trên; vị trí chỉnh được bằng "Sửa vị trí vật"); góc nhìn xiên 3/4 từ trên cao.

## Phần style chung (dán trước mỗi prompt)

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature.
```

## Nút bản đồ (51)

### `cam_dia_dai_duc` — Cấm địa · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a forbidden wild place with ruined stone gate, jagged rocks, twisted old trees, mist and a dark cave mouth. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `cam_dia_tuyet_son` — Cấm địa · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a forbidden wild place with ruined stone gate, jagged rocks, twisted old trees, mist and a dark cave mouth. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `cam_dia_van_diep` — Cấm địa · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a forbidden wild place with ruined stone gate, jagged rocks, twisted old trees, mist and a dark cave mouth. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `cam_dia_vung_dem` — Cấm địa · Vùng đệm

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a forbidden wild place with ruined stone gate, jagged rocks, twisted old trees, mist and a dark cave mouth. neutral borderland style: weathered ruins and rough stone, wind-swept wilderness. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `can_cu_dai_duc` — Căn cứ · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a hidden rough hideout in a wild ravine with a few crude huts or tents half hidden by rocks and dead trees, faint smoke. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `can_cu_thiet_lan` — Căn cứ · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a hidden rough hideout in a wild ravine with a few crude huts or tents half hidden by rocks and dead trees, faint smoke. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `can_cu_van_thuy` — Căn cứ · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a hidden rough hideout in a wild ravine with a few crude huts or tents half hidden by rocks and dead trees, faint smoke. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `hac_thi_dai_duc` — Hắc thị · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a secret black market hidden in narrow alleys with covered stalls, dim hanging lanterns and a concealed entrance. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `hac_thi_sa_da` — Hắc thị · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a secret black market hidden in narrow alleys with covered stalls, dim hanging lanterns and a concealed entrance. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_dai_duc` — Thành · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_phu_hai` — Thành · Phù Hải

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_sa_da` — Thành · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_thiet_lan` — Thành · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_tuyet_son` — Thành · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_van_diep` — Thành · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thanh_van_thuy` — Thành · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large walled city with a gate tower, rows of tiled roofs and a tall watchtower. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_dai_duc` — Thế gia · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_phu_hai` — Thế gia · Phù Hải

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_sa_da` — Thế gia · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_thiet_lan` — Thế gia · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_tuyet_son` — Thế gia · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_van_diep` — Thế gia · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `the_gia_van_thuy` — Thế gia · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large noble family estate compound with high walls, a grand gate and several courtyard buildings. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_dai_duc` — Thôn · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_phu_hai` — Thôn · Phù Hải

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_sa_da` — Thôn · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_thiet_lan` — Thôn · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_tuyet_son` — Thôn · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_van_diep` — Thôn · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `thon_van_thuy` — Thôn · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a small humble village of a dozen simple houses around a dirt lane, a well, a few trees and farm plots, no wall. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_dai_duc` — Sơn môn / tông môn · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_phu_hai` — Sơn môn / tông môn · Phù Hải

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_sa_da` — Sơn môn / tông môn · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_thiet_lan` — Sơn môn / tông môn · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_tuyet_son` — Sơn môn / tông môn · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_van_diep` — Sơn môn / tông môn · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tong_mon_van_thuy` — Sơn môn / tông môn · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a martial sect mountain gate on a steep rocky mountain with a long stone staircase, a gate arch and tiered halls among pines and mist. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_dai_duc` — Trấn · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_phu_hai` — Trấn · Phù Hải

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_sa_da` — Trấn · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_thiet_lan` — Trấn · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_tuyet_son` — Trấn · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_van_diep` — Trấn · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `tran_van_thuy` — Trấn · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mid-sized market town with a modest low wall or palisade, a main street with shops, a few two-story buildings and a gate. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_dai_duc` — Kinh đô / trung tâm · Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. Han Chinese architecture: grey brick, black tiled upturned eaves, red gate pillars. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_phu_hai` — Kinh đô / trung tâm · Phù Hải

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. island port style: dark wooden buildings with layered pagoda roofs and curved eaves, stone lanterns, small harbor with boats, pine trees on rocky coast. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_sa_da` — Kinh đô / trung tâm · Sa Đà

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. desert oasis style: flat-roofed sand-colored mud-brick houses with domes and arches, palm trees, a small oasis pond, sand. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_thiet_lan` — Kinh đô / trung tâm · Thiết Lân

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. northern steppe style: round felt tents, rough timber palisade and watchtowers, banners and horse posts, dry grass. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_tuyet_son` — Kinh đô / trung tâm · Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. snowy highland style: thick stone buildings with flat snow-covered roofs, prayer flags, yak, snow and pine, Tibetan-like monastery shapes. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_van_diep` — Kinh đô / trung tâm · Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. tropical southern style: thatched stilt houses of bamboo and wood, banana and palm trees, rice terraces, lush jungle. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

### `trung_tam_van_thuy` — Kinh đô / trung tâm · Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand capital city with massive double city walls, a huge gate tower, a palace complex and tall pagodas in the center. southern river-town architecture: white walls with dark roofs, stilt buildings over water, canals with small boats, bamboo and willows. Shown larger, filling the whole rectangular frame edge to edge, the town continuing beyond the frame edges. Include wide open paved streets, plazas and clear open ground between the buildings where small figures could stand and where markers can be placed.
```

## Thế lực C0 / C1 (20)

### `C0-01` — Huyền Ảnh Vệ & Ngân Hình Môn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grim imperial secret police headquarters of black brick walls, an iron-studded red lacquer gate, a watchtower, long black banners with a fierce emblem, Han Chinese style. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-02` — Triều Đình Đại Dực

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand imperial palace complex with yellow glazed tile roofs, vermilion walls, white marble terraces, a great hall with stacked roofs, ministry halls and a guarded gate, Han Chinese style. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-03` — Hội Đồng Thành Bang Vân Thủy

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand council hall on a river island among canals, white walls and dark roofs, banners of many city-states, stone bridges and a wharf with merchant ships. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-04` — Vương Đình Đại Hãn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a huge golden royal felt tent surrounded by many smaller round tents, wolf banners, a timber palisade and a horse herd on the steppe. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-05` — Sa Hoàng Minh Chủ Phủ

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a sand-colored fortress palace with domes and minarets, an arched gate, an oasis pond with palm trees and camels. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-06` — Viện Tăng Già Tuyết Sơn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a huge snow-mountain monastery with white walls and gold-roofed temples climbing a cliff by stone stairs, prayer flags, deep snow. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-07` — Hội Tù Trưởng Vạn Diệp

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a large dark-wood stilt longhouse council hall with a high thatched roof, totem poles, bronze drums and a jungle village around it. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C0-08` — Huyền Phủ Võ Sĩ Đoàn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of an island harbor castle with a multi-tier white-walled keep with dark curved roofs on a stone base, a moat, samurai banners and pine trees. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-01` — Càn Khôn Đạo Minh

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a taoist temple complex on a mountain with an octagonal bagua hall, a tall pagoda, incense smoke and yin-yang symbols. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-02` — Thiên Cơ Khôi Lỗi Các

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a desert workshop fortress with giant brass gears, wooden puppet figures standing guard, steam pipes and sand-colored walls. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-03` — Thiên Ngoại Lâu

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a dark assassin tower: a tall black multi-story pagoda with no windows in a deadly narrow canyon, black banners, red lanterns and mist. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-04` — Thiên Nhĩ Các

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a spy pavilion: an elegant riverside tea-house tower with many small paper lanterns, carrier pigeon lofts and a bridge over a canal. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-05` — Cửu Châu Thương Minh

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a great merchant guild headquarters with gold-trimmed roofs, abacus emblem banners, warehouses and a wharf with many cargo ships. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-06` — Thiên Lang Minh

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a wolf-clan war camp with a wolf-head totem gate, a bone-and-timber palisade, felt tents and wolf banners. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-07` — Hắc Thiên Ma Giáo

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a demon cult temple of black stone with glowing red runes, skull motifs and black flags under dark storm clouds in a desert canyon. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-08` — Vạn Thảo Đan Minh

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a grand alchemist alliance hall: a large white-stone multi-story pavilion with green glazed tiles at the center of a mountain valley, four big bronze alchemy cauldrons with green smoke rising in the courtyard, terraced herb gardens in front, a stone stairway and a snowy peak behind. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-09` — Cổ Thần Minh

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a shaman cult village built in a giant ancient tree with serpent and insect totems, bone wind chimes and a mossy stone altar in jungle mist. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-10` — Thất Tinh Hải Minh

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a pirate free port town: dozens of rickety wooden stilt buildings and taverns crowded on a rocky bay, a large central warehouse flying a black flag with seven stars, several black-sailed warships moored at wooden docks, hanging lanterns. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-11` — Trấn Hải Bát Phương Tiêu Cục

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of an escort agency fortress compound at a harbor: a large gate house with a big banner and an eight-direction compass emblem, tiled roofs of a main hall and warehouses, a courtyard stacked with cargo crates and loaded carts with flags, a stone quay with a cargo ship. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```

### `C1-12` — Vạn Lực Dung Binh Binh Đoàn

```
traditional Chinese ink wash painting with thin black ink brush outlines and soft muted watercolor washes on cream paper, dry brush texture, ancient Chinese wuxia setting, rectangular 16:9 full-bleed scene, the painted landscape fills the entire frame to all four edges, NO blank paper border, NO floating diamond-shaped island, NO isometric tile cut-out, surroundings (fields, hills, rivers, trees, roads) continue past every edge of the picture, completely deserted, not a single person or animal anywhere, no text, no seal, no signature. A wide three-quarter aerial establishing view of a mercenary company fortress: a palisade-walled barracks compound with a tall central watchtower, rows of timber barracks and a tiled-roof command hall, a big training yard with weapon racks and straw dummies, many different colorful flags on poles. Shown larger, filling the whole rectangular frame edge to edge, the grounds continuing beyond the frame edges, with wide open courtyards and clear open ground where small figures could stand and where markers can be placed.
```
