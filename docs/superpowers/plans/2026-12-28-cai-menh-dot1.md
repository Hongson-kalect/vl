# Cải mệnh đợt 1 (6 thẻ, bộ, gieo lại) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mỗi ranh người chơi thấy 6 thẻ chọn 1, thẻ có lưu phái và tính bộ, gieo lại được bằng Tẩy Mệnh Đan.

**Architecture:** Thêm lớp «phái» lên dữ liệu cải mệnh đang có; `CM.gieo` giữ nguyên chữ ký (NPC vẫn dùng), thêm `CM.raThe` cho bàn 6 thẻ của người chơi. Bộ cộng vào nguồn `cm` của bảng trần. Không động tới trận.

**Tech Stack:** JavaScript thường (biến toàn cục), dữ liệu JSON xuất bằng `tools/he/x01`, chữ qua `LOI.t`, ca kiểm `node tools/test/ca.js`.

**Spec:** `the_gioi/195-dac-ta-kho-cai-menh-luu-phai.md` (nền: `the_gioi/182`).

## Global Constraints

- Sáu phái, mã: `kim` (Kim Thân), `huyet` (Huyết Sát), `anh` (Phong Ảnh), `the` (Phá Thế), `noi` (Nội Tức), `ho` (Giang Hồ).
- 6 thẻ chọn 1; tối đa **4** ô phái, còn lại thẻ thường. Vẫn 5 ranh, chọn rồi không đổi.
- Gieo lại: tối đa **2** lần mỗi ranh, mỗi lần tốn 1 «Tẩy Mệnh Đan»; giá mua 600 bạc × ranh (tạm).
- Bộ tính theo số thẻ cùng phái đã lấy: 2 và 3. Phần trăm cùng loại **cộng**, không nhân.
- Thẻ trận tiếp tục ẩn (`CM.an`), đợi trận 3D. **Không sửa `chien.js`.**
- Gieo tất định bằng `RNG.bam`, không dùng `rnd()`.
- Chữ mới qua `LOI.t`, khoá trong `the_gioi/du_lieu/loi/vi/khung.json`, xuất bằng `node tools/he/x28_xuat_loi.js`.
- Không sửa tay `demo/data_he.js`: sửa JSON rồi `node tools/he/x01_xuat_data_he.js`.

## Chỗ kế hoạch quyết thêm ngoài 195 (cần người dùng gật)

1. **Thiếu thẻ phái thì bù thẻ thường cho đủ 6** (195 ghi «hiện ít hơn»). Lý do: trước đợt trận chỉ có đúng một thẻ phái nhìn thấy được (Ngộ Đạo), theo 195 thì bàn chỉ còn 3 thẻ.
2. **Trọng số «phái hợp binh khí ×1,5» chưa làm:** 195 chưa ghi binh khí nào hợp phái nào.
3. **Tẩy Mệnh Đan đợt này chỉ mua** (mục «Đan dược» ở y quán trong thành); luyện từ vật quý để sau.
4. Bộ đợt này chỉ có hai hiệu ứng ngoài trận: Nội Tức (2) `noi_cong` +20 %, Giang Hồ (2) `mi_luc` +8. Các bộ còn lại đếm và hiện, chưa có tác dụng.

## Review Focus

1. Bản lưu đang treo mục chờ 3 thẻ kiểu cũ: nạp lên vẫn chọn được, không mất thẻ (Task 1).
2. Đã lấy gần hết món: bàn hiện ít hơn 6, không lỗi, không trùng (Task 1).
3. Nạp lại bản lưu rồi gieo lại lần nữa: ra đúng bộ thẻ cũ, không «quay số» được (Task 3).
4. `?cm=0`: không bộ, không nút gieo lại, không nút mua đan (Task 3).
5. Mô phỏng (`CM.mp`): không gieo lại, không trừ đan của ván thật (Task 3).

---

### Task 1: Phái và bàn 6 thẻ

**Files:**
- Modify: `the_gioi/du_lieu/cai_menh.json` — thêm `so_o: 6`, `o_phai: 4`, `phai`, và trường `phai` cho món
- Modify: `demo/he/cai_menh.js` (`CM.gieo`, `CM.quaRanh`, `CM.htmlThe`)
- Modify: `the_gioi/du_lieu/loi/vi/khung.json` — `cm.phai.<mã>` (sáu tên)
- Test: `tools/test/ca.js` — thêm ca `dot195`; sửa ca `dot64`

Gán phái: `kim` b01 · `huyet` b06, b07 · `anh` b05 · `the` b02, b03, b04 · `noi` r1b · `ho` c01. Món khác không có phái.

**Interfaces:**
- Produces: `CM.gieo(ai, r, loai, lan, c, co, loc?)` — `loc(m) → bool` lọc thêm; không đưa thì như cũ (NPC không đổi).
- Produces: `CM.raThe(ai, r, c, co, lai) → [{ma, bac, lan, nangCap?}]` — tối đa `D.so_o` món, không trùng `ma`, không món nào `CM.an`; `lai` = đã gieo lại mấy lần (0, 1, 2), ô thứ j dùng `lan = lai*10 + j`.
- Produces: mục chờ `S.cm.cho[i] = { r, can_co, lua, lai }`.

Luật ô: tối đa `D.o_phai` ô lấy từ món có `phai`, hợp ranh, không ẩn, trọng số `trong × (rieng ? rieng_he : 1) × 2^(số thẻ cùng phái đã lấy)`; bậc gieo như `CM.gieo`. Phần còn lại lấy luân phiên loại A rồi C trong món **không** phái.

- [ ] **Step 1: Viết ca hỏng** — trong `ca.js`, ca `dot195` dựng như `dot64` (`ve`, `lay`):

```js
{ ve(4); S.nac = 5; CM.lenNac(4); const e = S.cm.cho[0], ma = e.lua.map(x => x.ma);
  y('sáu thẻ, không trùng, không thẻ ẩn', ma.length === 6 && new Set(ma).size === 6 && e.lua.every(x => !CM.an(x)), J(e.lua));
  y('tối đa 4 thẻ phái', e.lua.filter(x => CM.MON[x.ma].phai).length <= 4);
  y('cùng ván cùng thẻ', J(CM.raThe(S, 1, e.can_co, {}, 0)) === J(e.lua)); }
{ CM.hienTran = true; const a = CM.raThe(S, 2, 50, {}, 0); CM.hienTran = false;
  y('hiện thẻ trận thì đủ 4 ô phái', a.filter(x => CM.MON[x.ma].phai).length === 4, J(a)); }
{ const het = {}; D.mon.forEach(m => { if (!['a01', 'a02'].includes(m.ma)) het[m.ma] = 2; }); const a = CM.raThe(S, 3, 50, het, 0);
  y('gần hết món: ít hơn 6, không trùng', a.length === 2 && a[0].ma !== a[1].ma, J(a)); }
{ ve(4); S.cm = { ds: [], qua: { 1: 1 }, cho: [{ r: 1, can_co: 50, lua: [{ ma: 'a01', bac: 0, lan: 0 }, { ma: 'b02', bac: 0, lan: 0 }, { ma: 'c02', bac: 0, lan: 0 }] }] };
  y('mục chờ 3 thẻ kiểu cũ vẫn chọn được', CM.chon(1, 0) && S.cm.ds[0].ma === 'a01'); }
```

- [ ] **Step 2: Chạy** `node tools/test/ca.js dot195 '?dd=1' 0` — Expected: `"dat":false` (`CM.raThe is not a function`).
- [ ] **Step 3: Sửa JSON, xuất data_he, viết `CM.raThe`, cho `CM.quaRanh` gọi nó; thẻ hiện thêm tên phái** (`CM.htmlThe`: dòng đầu là «phái · bậc», không phái thì như cũ).
- [ ] **Step 4: Sửa ca `dot64`** — mục «ba thẻ, mỗi loại một» đổi thành «sáu thẻ, đủ căn cơ»; các mục khác trong `dot64` dựa vào chỉ số ô thì chỉ lại theo `ma`.
- [ ] **Step 5: Chạy** `dot195`, `dot64`, `dot64tat`, `dot69` — Expected: cả bốn `"dat":true`.
- [ ] **Step 6: Commit** «Cải mệnh: phái và bàn sáu thẻ (195 đợt 1)».

### Task 2: Bộ

**Files:**
- Modify: `the_gioi/du_lieu/cai_menh.json` — `phai.noi.bo = {"2": {"noi_cong": 0.2}}`, `phai.ho.bo = {"2": {"mi_luc": 8}}`, bốn phái kia `bo: {}`
- Modify: `demo/he/cai_menh.js` (hàm đăng ký `TRAN.dangKy('cm', …)`, `CM.htmlHoSo`, `CM.htmlThe`)
- Modify: `khung.json` — `cm.bo.dong` = «{ten} {n}/3», `cm.bo.noi.2`, `cm.bo.ho.2`, `cm.bo.cho` = «chờ trận mới»
- Test: `tools/test/ca.js` ca `dot195`

**Interfaces:**
- Consumes: trường `phai` của món (Task 1).
- Produces: `CM.demPhai(ds) → { [mã phái]: số }`; `CM.boCong(ds) → { [khoá trần]: số }` (cộng dồn mốc 2 rồi mốc 3).

- [ ] **Step 1: Viết mục hỏng**

```js
{ ve(9); const c0 = mx('noi_cong'), mi0 = MD.mi();
  S.cm = { ds: [{ r: 1, ma: 'r1b', bac: 0 }, { r: 2, ma: 'b01', bac: 1 }], cho: [], qua: { 1: 1, 2: 1 } };
  y('một thẻ mỗi phái: chưa có bộ', JSON.stringify(CM.boCong(S.cm.ds)) === '{}');
  y('đếm phái', CM.demPhai(S.cm.ds).noi === 1);
  CM.MON.c02.phai = 'noi'; S.cm.ds.push({ r: 3, ma: 'c02', bac: 0 });
  y('đủ 2 Nội Tức: nội lực +20 %', CM.boCong(S.cm.ds).noi_cong === 0.2 && mx('noi_cong') > c0); delete CM.MON.c02.phai;
  y('Hồ sơ ghi bộ', /Nội Tức/.test(CM.htmlHoSo())); }
```

- [ ] **Step 2: Chạy** `dot195` — Expected: FAIL (`CM.boCong is not a function`).
- [ ] **Step 3: Viết hai hàm; nguồn `cm` của trần trả `cong(l)` cộng `CM.boCong(l)` (người chơi; NPC đợt 5); Hồ sơ hiện mỗi phái đang có một dòng; thẻ đang xem ghi «chọn thì thành 2/3».**
- [ ] **Step 4: Chạy** `dot195`, `dot64`, `dot69` — Expected: `"dat":true`.
- [ ] **Step 5: Commit** «Cải mệnh: bộ theo phái».

### Task 3: Gieo lại và Tẩy Mệnh Đan

**Files:**
- Modify: `the_gioi/du_lieu/cai_menh.json` — `"gieo_lai": {"toi_da": 2, "vat": "Tẩy Mệnh Đan", "gia": 600}`
- Modify: `demo/he/cai_menh.js` (`CM.html`, `CM.bam`)
- Modify: `demo/he/dan.js` — nút mua trong mục «Đan dược» (khoảng dòng 133)
- Modify: `khung.json` — `cm.nut.gieo_lai` = «Gieo lại (còn {n})», `cm.nut.mua_dan` = «Mua Tẩy Mệnh Đan · {gia} bạc», `cm.log.tay`, `cm.log.mua_dan`
- Modify: `demo/canh_thu.js` (cảnh `cai_menh`: thêm 2 Tẩy Mệnh Đan vào túi), `CO-CHE-GAME.md`, `test_case/tu_hanh.md`, `TODO.md`, `the_gioi/195` §7 (bù thẻ thường)
- Test: `tools/test/ca.js` ca `dot195`

**Interfaces:**
- Consumes: `CM.raThe(..., lai)`.
- Produces: `CM.gieoLai(r) → bool`; `CM.giaDan() → số bạc` (600 × ranh đang chờ nhỏ nhất, không có mục chờ thì ranh kế); `CM.muaDan() → bool` (trong thành: trừ bạc, `themVat`).

- [ ] **Step 1: Viết mục hỏng**

```js
{ ve(4); S.nac = 5; CM.lenNac(4); const a = J(S.cm.cho[0].lua);
  y('không có đan thì không gieo được', !CM.gieoLai(1) && J(S.cm.cho[0].lua) === a);
  S.tui['Tẩy Mệnh Đan'] = 3; y('gieo lại: tốn 1 đan, thẻ đổi', CM.gieoLai(1) && S.tui['Tẩy Mệnh Đan'] === 2 && J(S.cm.cho[0].lua) !== a);
  y('tối đa 2 lần', CM.gieoLai(1) && !CM.gieoLai(1) && S.tui['Tẩy Mệnh Đan'] === 1); }
{ ve(4); S.nac = 5; CM.lenNac(4); S.tui['Tẩy Mệnh Đan'] = 1; LUU.save('1'); const mot = () => { LUU.load('1'); CM.gieoLai(1); return J(S.cm.cho[0].lua); };
  y('nạp lại rồi gieo lại: cùng thẻ', mot() === mot()); }
{ ve(4); S.nac = 5; CM.lenNac(4); S.tui['Tẩy Mệnh Đan'] = 1; CM.mp = true; const g = G('TG'); g.ngam = true; const ok = CM.gieoLai(1); g.ngam = false; CM.mp = false;
  y('mô phỏng không gieo lại', !ok && S.tui['Tẩy Mệnh Đan'] === 1); }
{ ve(4); S.bac = 100; y('thiếu bạc không mua được', !CM.muaDan() && !S.tui['Tẩy Mệnh Đan']); }
```

Thêm vào ca `dot64tat`: `y('?cm=0: không gieo lại, không mua đan', !CM.gieoLai(1) && !CM.muaDan())`.

- [ ] **Step 2: Chạy** `dot195` — Expected: FAIL (`CM.gieoLai is not a function`).
- [ ] **Step 3: Viết `gieoLai`, `giaDan`, `muaDan`; nút «Gieo lại» trong hộp (mờ khi hết lượt hoặc không có đan); nút mua trong mục Đan dược, chỉ hiện ở nút thành và khi đã qua ít nhất nấc 4.** Hộp xác nhận chung (`ui/xac_nhan.js`) tự hỏi trước khi mua vì giá ≥ 100.
- [ ] **Step 4: Chạy** `dot195`, `dot64`, `dot64tat`, `dot69`, `canh_thu`, rồi `node tools/test/kiem_co_che.js` — Expected: `"dat":true`, `ĐẠT`.
- [ ] **Step 5: Thử tay** trên `demo/thu.html` cảnh `cai_menh`: thấy 6 thẻ ở 1024×768 không phải cuộn ngang, gieo lại đổi thẻ, chọn một, Hồ sơ ghi phái. Đọc console: không lỗi.
- [ ] **Step 6: Ghi test case, CO-CHE, TODO; commit** «Cải mệnh: gieo lại bằng Tẩy Mệnh Đan».
