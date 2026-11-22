// DỮ LIỆU THẾ GIỚI — Bước 1, 2, 3
// Thành nhỏ "Thanh Hà Thành", võ hiệp. Giới hạn thế giới: Bát phẩm (huyện lệnh và trại chủ sơn tặc là trần).
(function (root) {
  const realmNames = [
    'Dân thường', 'Cường tráng', 'Có chút võ nghệ', 'Vô phẩm', 'Cửu phẩm (nhập lưu)', 'Bát phẩm',
    'Thất phẩm', 'Lục phẩm', 'Ngũ phẩm', 'Tứ phẩm', 'Tam phẩm', 'Nhị phẩm', 'Nhất phẩm', 'Tiên thiên'
  ];
  const realms = realmNames.map((n, i) => ({
    id: i, name: n,
    hp: Math.round(28 * Math.pow(1.55, i)),
    atk: +(4 * Math.pow(1.5, i)).toFixed(1),
    def: +(1 * Math.pow(1.5, i)).toFixed(1),
    need: Math.round(30 * Math.pow(1.8, i))   // công lực để đột phá lên cảnh giới kế
  }));

  const WORLD = {
    name: 'Thanh Hà Thành',
    cap: 5,                       // trần cảnh giới trong vùng: Bát phẩm
    maxSimsPerDay: 2,
    // ---- TÂM LỰC (tinh thần) và THỂ LỰC (thể chất): hai thanh khác nhau. profile[việc] = thay đổi mỗi giờ (âm là tốn, dương là hồi); eff: thanh quyết định hiệu suất của việc đó.
    // Việc chân tay tốn thể lực, tăng tâm lực. Việc đầu óc tốn tâm lực, tăng thể lực. Điều tức hồi cả hai. Ngủ hồi đầy.
    vigor: { max: { mind: 100, body: 100 }, costMul: 2.2, costMulBody: 1.1, restMul: 2.3, wake: 0.5,   // costMul: nhân mọi tiêu hao; restMul: nhân mức hồi của điều tức; wake: qua ngày hồi bấy nhiêu phần của mức tối đa
      // chi phí mỗi giờ khi tham ngộ / tự học / luyện công MỘT CÔNG PHÁP, theo hệ của nó (âm là tốn, dương là hồi). Nhân với cường độ của việc (tham ngộ 1, tự học 0.9, nhờ chỉ điểm 0.5, luyện công 0.3).
      he: { noi: { mind: -10, body: 1.5 }, ngoai: { mind: -3, body: -6 }, quyen: { mind: -6, body: -4 }, binh: { mind: -6, body: -4 }, nhiet: { mind: -8, body: -2 }, han: { mind: -8, body: -1 }, ma: { mind: -7, body: -4 } }, default: { mind: -0.8, body: -1.0, eff: null },
      profile: {
        luyen_cong: { mind: -2.5, body: 1.5, eff: 'mind' }, dot_pha: { mind: -3, body: 0.5, eff: 'mind' }, tham_ngo: { mind: -10, body: 1.5, eff: 'mind' }, tu_hoc: { mind: -9, body: 1, eff: 'mind' }, hoc_thay: { mind: -5, body: 0.5, eff: 'mind' }, thinh_giao: { mind: -5, body: 0, eff: 'mind' },
        hoc_vo: { mind: -3, body: -1.5, eff: 'both' }, dieu_tuc: { mind: 8, body: 6, eff: null },
        lam_thue: { mind: 1.5, body: -4, eff: 'body' }, tho_ren: { mind: 1, body: -4, eff: 'body' }, phu_y: { mind: 0.5, body: -2, eff: 'body' }, dao_mo: { mind: 1, body: -5, eff: 'body' }, san_thu: { mind: 1, body: -5, eff: 'body' },
        tuan_tra: { mind: 0.5, body: -3, eff: 'body' }, ho_tong: { mind: 0.5, body: -3.5, eff: 'body' }, day_vo: { mind: -1.5, body: -2, eff: 'both' }, xin_an: { mind: 0.5, body: -2, eff: 'body' }, ti_thi: { mind: 0, body: -4, eff: 'body' }, buon_hang: { mind: -0.5, body: -2, eff: null },
        nghe_ngong: { mind: -1.5, body: -0.5, eff: null }, tham_nha_mon: { mind: -2, body: -1.5, eff: null }, cai_bang: { mind: -1, body: -1.5, eff: null },
        mua_dan: { mind: 0, body: 0, eff: null },
        walk: { mind: 0.5, body: -2.5, eff: null }, ride: { mind: 0, body: 0, eff: null }, ban_tin: { mind: 0, body: 0, eff: null }, ren_vu_khi: { mind: 0, body: -1, eff: null }
      } },
    // ---- THỜI GIAN: một ngày 24 giờ, thức dậy 6h, tự đi ngủ khi tới 22h (hoặc bấm nghỉ qua đêm)
    day: { wake: 6, sleepAt: 22, end: 24 },
    // di chuyển: tốc độ đi bộ km/giờ, mỗi cảnh giới nhanh thêm một phần; thuê xe nhanh gấp rideMul lần, tốn rideCost bạc mỗi km
    travel: { speed: 4, rkBonus: 0.18, detour: 1.3, rideMul: 3, rideCost: 1.6 },
    // thời lượng (giờ) của từng việc. luyen_cong và lam_thue chọn số giờ khi làm.
    dur: { ho_tong: 12, day_vo: 6, dung_dan: 0.1, luyen_cong: 4, dieu_tuc: 4, lam_thue: 4, mua_dan: 0.3, thu_thach: 3, buon_hang: 10, hoc_vo: 6, ti_thi: 8, phu_y: 6, tho_ren: 6, ren_vu_khi: 1.5, dao_mo: 12, san_thu: 12, tham_trai: 12, xin_an: 10,
      hoi_lo: 2, khach_lo_ren: 4, nghe_ngong: 2, ket_giao: 2, ket_nghia: 1.5, bai_su: 1, thinh_giao: 3, tro_chuyen: 2, ket_duyen: 2, tri_benh: 3, ghe_cho: 1, giup_viec: 4, cai_bang: 8, tham_nha_mon: 8,
      nhap_nha_mon: 1, tuan_tra: 10, canh_bao: 1, du_yen: 4, tap_kich_trai: 8, quy_phuc: 3, hoc_cong_trai: 6, vach_tran: 2, roi_thanh: 0.5, ban_tin: 0.5, tham_ngo: 4, gap_go: 2, dieu_tra: 3, qua_dem: 0, doi_loai: 1.5, quen_cong_phap: 0.5, tu_hoc: 4, hoc_thay: 3, mua_bi_tich: 0.5, tt_phiem: 1.5, tt_tang: 0.5, tt_titthi: 2, tt_xin: 1, tt_trom: 1.5, tt_bimat: 2, tt_tancong: 1, cam_vu_khi: 0.1, tt_che: 0.3, quyen_gop: 1, tt_mua: 0.5, tim_kho: 2 },
    // lịch di chuyển của NPC: [sáng 6-12h, chiều 12-18h, tối 18-22h]
    routes: {
      huyen_lenh: ['nha_mon', 'nha_mon', 'tuu_lau'], su_gia: ['nha_mon', 'nha_mon', 'tuu_lau'], bo_dau: ['nha_mon', 'cong_thanh', 'tuu_lau'], do_dau: ['cong_thanh', 'cong_thanh', 'tuu_lau'],
      vo_quan_chu: ['vo_quan', 'vo_quan', 'vo_quan'], de_tu: ['vo_quan', 'vo_quan', 'cho'], y_su: ['y_quan', 'y_quan', 'y_quan'], y_nu: ['y_quan', 'cho', 'y_quan'],
      hang_thit: ['cho', 'cho', 'tuu_lau'], lao_ban_gao: ['cho', 'cho', 'cho'], chuot: ['cho', 'cho', 'mieu'], ba_lang: ['cho', 'cho', 'y_quan'], chu_com: ['mieu', 'mieu', 'mieu'], tuan_dinh: ['cho', 'cong_thanh', 'tuu_lau'],
      trieu_van_kim: ['trieu_phu', 'trieu_phu', 'tuu_lau'], ho_tam: ['trieu_phu', 'trieu_phu', 'trieu_phu'], cai_cai: ['mieu', 'mieu', 'mieu'], tho_ren: ['lo_ren', 'lo_ren', 'lo_ren'], tuu_lau: ['tuu_lau', 'tuu_lau', 'tuu_lau'],
      tieu_dau: ['cong_thanh', 'cho', 'tuu_lau'], tlh_bang: ['cho', 'tuu_lau', 'tuu_lau'], tlh_dau: ['cho', 'cho', 'tuu_lau'], ta_tap_hoa: ['cho', 'cho', 'cho'], ba_sau: ['cho', 'tuu_lau', 'tuu_lau'], lao_phuong: ['y_quan', 'cho', 'y_quan'], co_lan: ['cho', 'cho', 'tuu_lau'], boss: ['trai', 'trai', 'trai'], nhi_dau: ['trai', 'trai', 'trai'], quan_su: ['trai', 'trai', 'trai']
    },

    // BẢN THỬ NGHIỆM NÉN: ván khoảng 30 ngày. Nhân tốc độ tu luyện, bạc và độ thuần thục.
    // tm: hệ số giãn thời gian của cả thế giới (lịch biến cố, tốc độ NPC). pw: tốc độ tu luyện của main (thấp để đột phá phải mất cả tháng).
    common: [   // thông tin công khai ai trong trấn cũng biết (hiện sẵn cho người chơi, không cần mô phỏng)
      { loc: 'y_quan', t: 'Phụ việc ở Hồi Xuân Y quán đủ 4 buổi, thầy lang Bạch Hồi Xuân sẽ truyền Dưỡng Sinh Quyết; mỗi buổi được tặng 1 Tiểu hồi huyết đan.' },
      { loc: 'vo_quan', t: 'Học võ ở võ quán: sau buổi 3 Lôi Chấn Sơn truyền Thái Tổ Trường Quyền, sau buổi 7 truyền Thiết Bố Sam (chỉ dạy tới cảnh giới Có chút võ nghệ).' },
      { loc: 'lo_ren', t: 'Phụ việc đập sắt đủ 4 buổi, Cố Thiết Chùy sẽ truyền Phá Giáp Thương; mỗi buổi kiếm bạc.' },
      { loc: 'cho', t: 'Giá gạo, thuốc, sắt biến động mỗi ngày; mua nhiều bị trượt giá và chợ có giới hạn hàng.' },
      { loc: 'tuu_lau', t: 'Túy Tiên Lâu, chợ, nha môn và vài người khác mua tin tức; mỗi ngày bán một tin cho khỏi bị nghi.' },
      { loc: 'trai', t: 'Gia nhập sơn trại: quân sư Mạc Tiên Sinh truyền Liệt Hỏa Đao sau buổi 3 và Hàn Băng Chưởng sau buổi 6.' }
    ],
    // SỨC MẠNH THEO CẢNH GIỚI: mỗi đại cảnh giới mạnh gấp ~2 lần cảnh giới trước (sức mạnh = căn bậc hai của máu × công); trong một cảnh giới:
    // sơ kỳ ×1, trung kỳ ×1.2, hậu kỳ ×1.4; công lực đã đầy mà chưa qua bình cảnh thì thêm ~7%.
    // TÂM PHÁP (tốc độ hấp thụ tu vi) = min + span × (tổng công pháp / sức chứa): khởi đầu ≈ 1, công pháp đầy ≈ 6, cộng hưởng tới ≈ 10
    xinFa: { min: 0.5, span: 5.5, max: 10 },
    realmX: { hp: 1.15, atk: 1.5, def: 1.5 }, subPow: [1, 1.2, 1.4], fullBonus: 1.07,
    // CÔNG THÀNH: dBase = sức quan quân so với sơn tặc (dưới 1 thì thành không tự giữ được); prepW = tối đa tăng bao nhiêu nhờ thành phòng đầy; allyW = hệ số sức đồng minh; pW = hệ số sức bản thân khi thủ thành
    // CÁI GIÁ MÔ PHỎNG (ngoài bạc): escal = mỗi mô phỏng trong 4 ngày gần đây làm lần sau đắt thêm bấy nhiêu; luck0 + luck1 × (độ sâu / tối đa) = Khí vận THẬT bị trừ; mind = tỉ lệ tâm lực bị trừ
    // ĐẠO TÂM: base = mức gốc; mỗi ngày hồi rec + recPct × (gốc − hiện tại); rest = điều tức; low = dưới mức này tâm thần bất ổn
    daoFx: { base: 70, rec: 2, recPct: 0.1, rest: 7, low: 25 },
    simFx: { dao0: 4, dao1: 8, mind: 0.2 },
    assault: { dBase: 0.6, prepW: 2, allyW: 1.0, pW: 0.35 },
    pace: { pw: 1.0, gold: 2, mas: 2, tm: 1, inc: 1 },
    realms,

    // CHIẾN ĐẤU: nội công (pool), hồi nội công mỗi nhịp, chính xác / né tránh (tỉ lệ trúng), tốc độ (nhịp đòn theo cặp), sắc bén (tỉ lệ chí mạng), sát thương chí mạng cố định
    combat: { ncBase: 30, ncG: 1.28, ncRegen: 0.05, accBase: 100, evaBase: 18, accG: 1.3, spdBase: 100, spdG: 1.05, tempoCap: 2.2, tempoK: 120, critBase: 0.05, critPer: 0.2, critd: 2.0 },
    // ---- BƯỚC 3: công pháp (mod là hệ số cộng thêm; fx là hiệu ứng nội công của công pháp)
    skills: {
      // ---- VÕ KỸ CHÍNH (1 ô): sức mạnh nhân theo độ hợp với loại vũ khí đang cầm (aff). Tầng lĩnh ngộ tối đa 'max' (4 = Cửu phẩm), không thể lĩnh ngộ tiếp quá đó.
      da_cau:    { aoe: { n: 2, f: 0.45 }, g: 2, name: 'Đả Cẩu Bổng Pháp', dif: 2, w: 1, pts: 100, role: 'main', sch: 'binh', max: 4, aff: { gay: 1.2, thuong: 1.0, dao: 0.9, kiem: 0.7, quyen: 0.6 }, mod: { atk: 0.50, def: 0.10 }, fx: [{ on: 'atk', cost: 4, debuff: { stat: 'spd', pct: -0.08, max: 3, dur: 6 } }], src: 'Cái Bang (Cửu Chỉ Cái)' },
      tho_quyen: { g: 1, name: 'Thái Tổ Trường Quyền', dif: 1, price: 80, w: 1, pts: 100, role: 'main', sch: 'quyen', max: 4, aff: { quyen: 1.2, gay: 0.8, dao: 0.8, kiem: 0.7, thuong: 0.7 }, mod: { atk: 0.60 }, src: 'Võ quán Thiết Quyền' },
      truy_phong:{ g: 2, name: 'Truy Phong Kiếm', dif: 1.5, price: 160, w: 1, pts: 100, role: 'main', sch: 'binh', max: 4, aff: { kiem: 1.2, dao: 0.8, thuong: 0.9, gay: 0.6, quyen: 0.5 }, mod: { atk: 0.50, spd: 0.20, crit: 0.12, acc: 0.10 }, src: 'Bổ đầu Tần Thiết Hổ' },
      pha_giap:  { g: 2, name: 'Phá Giáp Thương', dif: 1.5, price: 160, w: 1, pts: 100, role: 'main', sch: 'binh', max: 4, aff: { thuong: 1.2, gay: 0.9, kiem: 0.7, dao: 0.7, quyen: 0.5 }, mod: { pen: 0.40, atk: 0.40 }, fx: [{ on: 'atk', cost: 7, dmg: 0.30, pen: 0.15, debuff: { stat: 'def', pct: -0.06, max: 3, dur: 8 } }], src: 'Lò rèn Cố Thiết Chùy' },
      liet_hoa:  { aoe: { n: 3, f: 0.55 }, g: 3, name: 'Liệt Hỏa Đao', dif: 2.5, w: 2, pts: 150, role: 'main', sch: 'nhiet', max: 5, aff: { dao: 1.2, kiem: 0.9, thuong: 0.7, gay: 0.7, quyen: 0.6 }, mod: { atk: 0.50, crit: 0.20 }, fx: [{ on: 'atk', cost: 9, dmg: 0.30, dot: { pct: 0.012, max: 3, dur: 6 } }], req: 3, src: 'Hắc Phong Trại' },
      han_bang:  { aoe: { n: 2, f: 0.6 }, g: 3, name: 'Hàn Băng Chưởng', dif: 2.5, w: 2, pts: 150, role: 'main', sch: 'han', max: 5, aff: { quyen: 1.2, kiem: 0.8, dao: 0.6, gay: 0.6, thuong: 0.6 }, mod: { atk: 0.40, acc: 0.10 }, fx: [{ on: 'atk', cost: 6, debuff: { stat: 'spd', pct: -0.10, max: 4, dur: 8 } }], req: 3, src: 'Hắc Phong Trại (quân sư)' },
      thanh_van: { aoe: { n: 2, f: 0.5 }, g: 4, name: 'Thanh Vân Kiếm Quyết', dif: 3, town: false, w: 3, pts: 200, role: 'main', sch: 'binh', max: 5, aff: { kiem: 1.2, dao: 0.8, thuong: 0.8, gay: 0.6, quyen: 0.5 }, mod: { atk: 0.80, crit: 0.12, acc: 0.10 }, fx: [{ on: 'atk', cost: 10, dmg: 0.40 }], req: 3, src: 'Tông môn bên ngoài' },
      // ---- CÔNG PHÁP BUFF TOÀN THÂN (3 ô): không phụ thuộc vũ khí
      thiet_bo:  { g: 1, name: 'Thiết Bố Sam', dif: 1.2, price: 90, w: 1, pts: 100, role: 'body', sch: 'ngoai', max: 4, mod: { def: 0.50, hp: 0.15, nc: 0.10 }, src: 'Võ quán Thiết Quyền' },
      duong_sinh:{ g: 1, name: 'Dưỡng Sinh Quyết', dif: 1, price: 70, w: 1, pts: 100, role: 'body', sch: 'noi', max: 4, mod: { hp: 0.45, nc: 0.35 }, src: 'Hồi Xuân Y quán' },
      kim_chung: { g: 3, name: 'Kim Chung Tráo', dif: 2.5, w: 2, pts: 150, role: 'body', sch: 'ngoai', max: 5, mod: { def: 0.90, spd: -0.15, nc: 0.20 }, fx: [{ on: 'def', cost: 9, red: 0.40 }], req: 3, src: 'Trại chủ / Võ quán chủ' },
      huyet_ma:  { g: 3, name: 'Huyết Ma Công', dif: 2.5, town: false, w: 2, pts: 150, role: 'body', sch: 'ma', max: 4, mod: { ls: 0.20, atk: 0.15, nc: 0.15 }, src: 'Di tích mỏ Hồng Sơn' },
      huyen_quy: { g: 4, name: 'Huyền Quy Công', dif: 3, town: false, w: 2.5, pts: 150, role: 'body', sch: 'noi', max: 5, mod: { hp: 0.50, def: 0.20, nc: 0.50 }, fx: [{ on: 'def', cost: 8, red: 0.25 }], req: 3, src: 'Tông môn bên ngoài' },
      du_long:   { g: 2, name: 'Du Long Bộ', dif: 2, town: false, w: 1, pts: 100, role: 'body', sch: 'quyen', max: 4, mod: { spd: 0.30, crit: 0.08, eva: 0.30 }, req: 2, src: 'Kỳ ngộ khi dạo du' }
    },
    // CÔNG PHÁP có cảnh giới gốc g (cảnh giới mà tầng 1 thuộc về). Tầng t chỉ đạt được khi cảnh giới ≥ g + t − 1 (trần theo cảnh giới). Các tầng sau hiệu quả kém dần (tierDecay),
    // nên công pháp gốc cao hơn mạnh hơn công pháp gốc thấp dù đã lên tầng. Sức mạnh = skillScale × skillBase × gradeGrow^(cảnh giới hiệu dụng − 1).
    tierDecay: 0.8, gradeGrow: 1.3, skillBase: 0.6, skillScale: 2.0,
    lvBase: 0.5,   // sức mạnh của công pháp ở tầng 0 so với tầng tối đa
    // ---- THÂN PHẬN (tags): mỗi người có vài thẻ thân phận. Thẻ cho lợi thế riêng (tagFx) và tương tác với thẻ của người khác (tagRel: dương hợp, âm khắc).
    tagNames: { khat_cai: 'Khất cái', thuong_nhan: 'Thương nhân', cong_tu: 'Công tử', phu_quy: 'Phú quý', thu_cong: 'Thợ thủ công', binh_dan: 'Bình dân', vo_nhan: 'Võ nhân', quan_lai: 'Quan lại', y_gia: 'Y gia', giang_ho: 'Giang hồ', son_tac: 'Sơn tặc', tai_mat: 'Tai mắt (buôn tin)', vo_danh: 'Vô danh' },
    tagDesc: {
      khat_cai: 'Làm việc với tin tức rất giỏi: ít bị nghi ngờ khi bán tin (chú ý chỉ 40%), bán được giá hơn 15%, nghe ngóng nhanh hơn. Không ai cho vay bạc. Quan lại và nhà giàu coi thường.',
      thuong_nhan: 'Mua đồ rẻ hơn 8%, bán hơn 4%, chứa được nhiều hàng hơn, ít bị chú ý khi mua bán, vay bạc dễ vừa phải. Hợp với thương nhân, người phú quý; kỵ giang hồ bảo kê.',
      cong_tu: 'Vay bạc dễ và lãi thấp (nhờ nhà). Hợp người phú quý, quan lại; bị giang hồ nhòm ngó, khinh bởi khất cái.',
      phu_quy: 'Nhà giàu: hạn mức vay cao hơn, được thương nhân và quan lại nể.',
      thu_cong: 'Rèn vũ khí rẻ hơn 20%. Hợp võ nhân và bình dân.',
      binh_dan: 'Dân thường: dễ thân với người cùng cảnh, ít được quan lại để mắt.',
      vo_nhan: 'Người luyện võ: hợp võ nhân và quan lại; kỵ sơn tặc. Cảnh giới 3 trở lên tự có.',
      quan_lai: 'Người của nha môn (làm bổ khoái cũng có): kỵ sơn tặc, giang hồ; nể người phú quý. Ít bị nghi khi bán tin.',
      y_gia: 'Người làm nghề thuốc: mua đan dược rẻ hơn 15%, được đa số quý mến.',
      giang_ho: 'Địa đầu xà, bảo kê chợ búa: hợp sơn tặc, kỵ quan lại và thương nhân.',
      son_tac: 'Người của Hắc Phong Trại: quan lại và võ nhân căm ghét (kể cả khi bạn quy phục).',
      tai_mat: 'Buôn tin tức: trả giá cao cho tin, giao thiệp rộng.',
      vo_danh: 'Vô danh tiểu tốt: ít ai để ý, ít bị chú ý khi mua bán và bán tin.'
    },
    // hiệu ứng: *Mul nhân, các khóa khác cộng dồn (hold, loan). watchInfo / tradeWatch: nhân lượng chú ý sinh ra khi bán tin / mua bán.
    tagFx: {
      khat_cai: { watchInfo: 0.4, infoPrice: 1.15, intel: 1.4, tradeWatch: 0.7, loan: -9999 },
      thuong_nhan: { buyMul: 0.92, sellMul: 1.04, hold: 30, tradeWatch: 0.7, loan: 190, loanRate: 0.02, potMul: 0.92 },
      cong_tu: { loan: 300, loanRate: 0.01 }, phu_quy: { loan: 150 },
      thu_cong: { weaponMul: 0.8 }, y_gia: { potMul: 0.85 }, quan_lai: { watchInfo: 0.7 },
      tai_mat: { infoPrice: 1.25, intel: 1.3 }, vo_danh: { tradeWatch: 0.8, watchInfo: 0.8 }
    },
    tagRel: {
      'khat_cai|khat_cai': 1, 'khat_cai|tai_mat': 0.5, 'khat_cai|quan_lai': -0.6, 'khat_cai|thuong_nhan': -0.3, 'khat_cai|phu_quy': -0.4, 'khat_cai|y_gia': 0.3, 'khat_cai|binh_dan': 0.2, 'khat_cai|giang_ho': 0.1,
      'thuong_nhan|thuong_nhan': 0.7, 'thuong_nhan|phu_quy': 0.5, 'thuong_nhan|quan_lai': 0.3, 'thuong_nhan|giang_ho': -0.4, 'thuong_nhan|tai_mat': 0.3, 'thuong_nhan|cong_tu': 0.4, 'thuong_nhan|son_tac': -0.5,
      'cong_tu|phu_quy': 0.8, 'cong_tu|quan_lai': 0.5, 'cong_tu|giang_ho': -0.5, 'cong_tu|son_tac': -0.3,
      'phu_quy|quan_lai': 0.3, 'phu_quy|phu_quy': 0.5, 'phu_quy|giang_ho': -0.3,
      'thu_cong|vo_nhan': 0.5, 'thu_cong|thuong_nhan': 0.3, 'thu_cong|binh_dan': 0.6, 'thu_cong|thu_cong': 0.6,
      'vo_nhan|vo_nhan': 0.6, 'vo_nhan|quan_lai': 0.4, 'vo_nhan|son_tac': -0.7, 'vo_nhan|giang_ho': -0.2,
      'quan_lai|quan_lai': 0.3, 'quan_lai|son_tac': -0.8, 'quan_lai|giang_ho': -0.3, 'quan_lai|binh_dan': -0.1,
      'giang_ho|son_tac': 0.5, 'giang_ho|tai_mat': 0.2, 'binh_dan|binh_dan': 0.5, 'y_gia|binh_dan': 0.3, 'y_gia|y_gia': 0.5, 'y_gia|vo_nhan': 0.2
    },
    // ---- BÁN TIN: tin từ mô phỏng hoặc ngoài đời đều bán được, mỗi tin một lần. Giá gốc theo loại tin, nhân hệ số người mua. Bán nhỏ giọt (mỗi ngày một tin) thì ít bị nghi.
    infoBuyers: ['tuu_lau', 'chuot', 'bo_dau', 'lao_ban_gao', 'cai_cai', 'tlh_dau', 'su_gia'],
    buyerPay: { tuu_lau: 1.0, chuot: 0.55, bo_dau: 0.3, lao_ban_gao: 0.9, cai_cai: 0.45, tlh_dau: 1.15, su_gia: 1.25 },
    // ---- TIN ĐỒN: chỉ biết được những chuyện sắp xảy ra trong số ngày này (xa hơn thì phải dùng mô phỏng). Thỏa thuận ngầm chỉ nghe được sau khi đã hình thành.
    rumor: { assault: 10, hazard: 7, market: 6 },
    // ---- HỆ CÔNG PHÁP: quan hệ giữa các hệ, sức chứa bị động
    capBase: 4,   // điểm chứa công pháp bị động ban đầu (tăng 1 mỗi 2 cảnh giới); ô trang bị võ kỹ: 2 + 1 mỗi 3 cảnh giới
    schRel: { 'quyen|ngoai': 1, 'noi|ngoai': 1, 'binh|nhiet': 1, 'noi|han': 1, 'ma|ngoai': 1, 'nhiet|ma': 1, 'nhiet|han': -1, 'noi|ma': -1, 'han|ngoai': -0.5 },
    weaponTypes: { quyen: 'Quyền thủ', gay: 'Gậy', kiem: 'Kiếm', dao: 'Đao', thuong: 'Thương' },
    // hợp lực công pháp
    combos: [
      { need: ['thiet_bo', 'tho_quyen'], name: 'Ngoại Công Hợp Nhất', mod: { hp: 0.10, def: 0.10 } },
      { need: ['huyet_ma', 'kim_chung'], name: 'Bất Tử Huyết Thân', mod: { ls: 0.10, hp: 0.15 } },
      { need: ['liet_hoa', 'kim_chung'], name: 'Hỏa Thân Kim Cương', mod: { atk: 0.12, def: 0.12 } },
      { need: ['truy_phong', 'du_long'], name: 'Phong Ảnh Song Hành', mod: { spd: 0.12, crit: 0.08 } },
      { need: ['duong_sinh', 'thiet_bo'], name: 'Thể Phách Cường Hóa', mod: { hp: 0.12, def: 0.08 } }
    ],
    weapons: [
      { name: 'Thô sơ', atk: 0, depth: 10, cost: { gold: 0, ore: 0 } },
      { name: 'Sắt', atk: 0.12, depth: 20, cost: { gold: 30, ore: 0 } },
      { name: 'Thép luyện', atk: 0.25, depth: 35, cost: { gold: 120, ore: 3 } },
      { name: 'Hàn thiết', sch: 'han', atk: 0.40, depth: 55, cost: { gold: 400, ore: 8 } },
      { name: 'Danh khí', atk: 0.60, depth: 80, cost: { gold: 1200, ore: 15 } }
    ],
    misc: { mealCost: 2, tichcoc: { name: 'Tích cốc đan', price: 18, days: 10 }, tulinh: { name: 'Tụ linh đan' }, phacanh: { name: 'Phá cảnh đan' },
    // đan đột phá đổi tên theo cảnh giới (tạm đặt phẩm từ Ngũ đến Nhất)
    pillTier: { tulinh: ['Tụ khí tán', 'Tụ linh đan', 'Ngưng nguyên đan', 'Hóa cương đan', 'Dưỡng thần đan', 'Thông huyền đan'], phacanh: ['Phá chướng đan', 'Phá cảnh đan', 'Phá khiếu đan', 'Phá cương đan', 'Phá thiên đan', 'Phá hư đan'], grade: ['Ngũ phẩm', 'Tứ phẩm', 'Tam phẩm', 'Nhị phẩm', 'Nhất phẩm', 'Nhất phẩm'] } },
    potions: [
      { id: 'tieu', name: 'Tiểu hồi huyết đan', heal: 40, price: 8 },
      { id: 'dai', name: 'Đại hồi huyết đan', heal: 150, price: 28 },
      { id: 'linh', name: 'Linh dược', heal: 500, price: 100 }
    ],

    // ---- BƯỚC 1: địa lý
    locations: [
      { id: 'nha', name: 'Chỗ ở', out: false, x: 0, y: 0 },
      { id: 'cho', name: 'Chợ Đông', out: false, x: 1, y: 0 },
      { id: 'tuu_lau', name: 'Túy Tiên Lâu', out: false, x: 1.2, y: 0.3 },
      { id: 'y_quan', name: 'Hồi Xuân Y quán', out: false, x: -0.8, y: 0.6 },
      { id: 'vo_quan', name: 'Thiết Quyền Võ quán', out: false, x: 0.2, y: -1 },
      { id: 'lo_ren', name: 'Lò rèn Lão Cố', out: false, x: 1.4, y: -0.8 },
      { id: 'nha_mon', name: 'Huyện nha', out: false, x: 0.6, y: 1 },
      { id: 'trieu_phu', name: 'Triệu phủ', out: false, x: -1, y: -0.6 },
      { id: 'mieu', name: 'Miếu Thổ Địa (khất cái)', out: false, x: -1.6, y: 0.2 },
      { id: 'cong_thanh', name: 'Cổng thành', out: false, x: 2.2, y: 0.2 },
      { id: 'rung', name: 'Rừng Thanh Phong', out: true, x: 5.5, y: 1.2 },
      { id: 'mo', name: 'Mỏ cũ Hồng Sơn', out: true, x: 4.5, y: -3.5 },
      { id: 'trai', name: 'Hắc Phong Trại', out: true, x: 10, y: 0 }
    ],

    // ---- BƯỚC 2: thế lực
    factions: [
      { id: 'nha', name: 'Huyện nha', align: 'Trung lập, hơi tham', desc: 'Huyện lệnh bát phẩm cai quản. Bổ đầu, bổ khoái, sư gia.' },
      { id: 'binh', name: 'Binh doanh', align: 'Chính', desc: '30 lính thủ thành do đô đầu Ngô Dũng chỉ huy.' },
      { id: 'vo', name: 'Thiết Quyền Võ quán', align: 'Chính', desc: 'Võ quán duy nhất trong thành, chủ quán cửu phẩm.' },
      { id: 'y', name: 'Hồi Xuân Y quán', align: 'Trung lập', desc: 'Y sư Bạch Hồi Xuân, từng làm quân y.' },
      { id: 'trieu', name: 'Triệu gia', align: 'Xám', desc: 'Nhà giàu nhất thành. Hối lộ quan, nuôi hộ viện.' },
      { id: 'tlh', name: 'Thanh Long Hội', align: 'Ác nhẹ', desc: 'Bang địa đầu xà, thu "phí bảo kê" chợ búa.' },
      { id: 'cai', name: 'Khất cái', align: 'Trung lập', desc: 'Tai mắt của thành. Cửu Chỉ Cái giấu thực lực.' },
      { id: 'thuong', name: 'Vạn An tiêu cục', align: 'Chính', desc: 'Thương đội, thường bị sơn tặc nhòm ngó.' },
      { id: 'tho', name: 'Thợ rèn', align: 'Trung lập', desc: 'Lò rèn Lão Cố, nơi duy nhất nâng cấp vũ khí.' },
      { id: 'cho', name: 'Chợ búa', align: 'Trung lập', desc: 'Tiểu thương, hàng thịt, bà lang và đủ hạng người ở chợ Đông.' },
      { id: 'trai', name: 'Hắc Phong Trại', align: 'Ác', desc: 'Sơn tặc trong núi, 60 lâu la. Trại chủ bát phẩm.' }
    ],

    // ---- BƯỚC 2/3: NPC (rk = cảnh giới; ambition 0-1; just: -1 ác ... 1 thiện)
    npcs: [
      { id: 'huyen_lenh', name: 'Lục Văn Chương', fac: 'nha', rk: 4, skills: ['duong_sinh', 'thiet_bo'], ambition: 0.6, talent: 61, charm: 55, sch: { noi: 1.2, ngoai: 0.9 }, cond: 'khoe', goal: 'quyen', traits: ['tham', 'ai_ky'], path: 'quyen_muu', hates: ['boss'], just: 0.2, greed: 0.7,
        desc: 'Huyện lệnh bát phẩm, người mạnh nhất thành. Tham nhưng sợ mất quan.' },
      { id: 'su_gia', name: 'Tiền Bất Nhị', fac: 'nha', rk: 1, skills: [], ambition: 0.5, talent: 55, charm: 45, sch: {}, cond: 'khoe', goal: 'tien', traits: ['ta_ac', 'tham'], path: 'quyen_muu', hates: [], just: -0.3, greed: 0.9,
        desc: 'Sư gia, giữ sổ sách. Ngầm làm nội gián cho sơn trại.' },
      { id: 'bo_dau', name: 'Tần Thiết Hổ', fac: 'nha', rk: 3, skills: ['tho_quyen', 'truy_phong'], ambition: 0.5, talent: 55, charm: 60, sch: { binh: 1.1 }, cond: 'khoe', goal: 'bao_ve', traits: ['chinh_truc', 'thuong_de_tu'], path: 'vo_dao', hates: ['su_gia', 'boss'], just: 0.8, greed: 0.1,
        desc: 'Bổ đầu cửu phẩm, cương trực, nghi ngờ huyện lệnh.' },
      { id: 'do_dau', name: 'Ngô Dũng', fac: 'binh', rk: 3, skills: ['thiet_bo'], ambition: 0.4, talent: 50, charm: 50, sch: {}, cond: 'khoe', goal: 'bao_ve', traits: ['chinh_truc'], path: 'vo_dao', hates: [], just: 0.4, greed: 0.4,
        desc: 'Đô đầu binh doanh, trung với triều đình hơn là với huyện lệnh.' },
      { id: 'vo_quan_chu', name: 'Lôi Chấn Sơn', fac: 'vo', rk: 3, skills: ['tho_quyen', 'kim_chung'], ambition: 0.5, talent: 55, charm: 65, sch: { quyen: 1.2, ngoai: 1.1 }, cond: 'khoe', goal: 'tu_luyen', traits: ['chinh_truc', 'thuong_de_tu', 'thuong_gia_dinh'], path: 'gia_dinh', hates: [], just: 0.7, greed: 0.2,
        desc: 'Chủ Thiết Quyền Võ quán.' },
      { id: 'de_tu', name: 'Lôi Tiểu Hổ', fac: 'vo', rk: 2, skills: ['tho_quyen'], ambition: 0.7, talent: 66, charm: 55, sch: { quyen: 1.1 }, cond: 'khoe', goal: 'tu_luyen', traits: ['thuong_gia_dinh'], path: 'vo_dao', hates: [], just: 0.5, greed: 0.2, desc: 'Con trai và đệ tử đầu của Lôi Chấn Sơn.' },
      { id: 'y_su', name: 'Bạch Hồi Xuân', fac: 'y', rk: 3, skills: ['duong_sinh'], ambition: 0.2, talent: 38, charm: 70, sch: { noi: 1.3 }, cond: 'khoe', goal: 'bao_ve', traits: ['chinh_truc', 'thuong_gia_dinh'], path: 'gia_dinh', hates: ['su_gia'], just: 0.9, greed: 0.1,
        desc: 'Y sư. Năm xưa là quân y, biết nhiều bí mật về quan trường.' },
      { id: 'y_nu', name: 'Bạch Linh Nhi', fac: 'y', rk: 2, skills: ['duong_sinh'], ambition: 0.5, talent: 75, charm: 85, sch: { noi: 1.3 }, cond: 'khoe', goal: 'tu_luyen', traits: ['chinh_truc'], path: 'vo_dao', hates: [], just: 0.8, greed: 0.1,
        desc: 'Con gái y sư Bạch Hồi Xuân, giỏi dược lý, tính thẳng. Nhiều người trong thành để mắt.' },
      { id: 'hang_thit', name: 'Trương Đồ', fac: 'cho', rk: 2, skills: ['thiet_bo'], ambition: 0.4, talent: 50, charm: 30, sch: { ngoai: 1.1 }, cond: 'khoe', goal: 'tien', traits: ['ai_ky', 'hay_ghet'], path: 'tai_loc', hates: [], just: -0.2, greed: 0.6,
        desc: 'Hàng thịt đầu chợ Đông, to xác, tính nóng, hay gây sự với người lạ mặt.' },
      { id: 'lao_ban_gao', name: 'Mạc Phú', fac: 'cho', rk: 0, skills: [], ambition: 0.6, talent: 55, charm: 50, sch: {}, cond: 'khoe', goal: 'tien', traits: ['tham', 'ai_ky'], path: 'tai_loc', hates: [], just: -0.3, greed: 0.9,
        desc: 'Chủ tiệm gạo, giàu lên nhờ đầu cơ lương thực, thích nhìn người ta túi tiền.' },
      { id: 'chuot', name: 'Thằng Chuột', fac: 'cho', rk: 1, skills: [], ambition: 0.5, talent: 60, charm: 45, sch: {}, cond: 'khoe', goal: 'tien', traits: ['trung_dung'], path: 'tai_loc', hates: [], just: 0.0, greed: 0.5,
        desc: 'Kẻ trộm vặt ở chợ, nghe ngóng đủ chuyện, quý ai đối xử tử tế.' },
      { id: 'ba_lang', name: 'Bà lang Hà', fac: 'cho', rk: 1, skills: ['duong_sinh'], ambition: 0.2, talent: 55, charm: 60, sch: { noi: 1.2 }, cond: 'khoe', goal: 'bao_ve', traits: ['chinh_truc', 'thuong_gia_dinh'], path: 'gia_dinh', hates: [], just: 0.8, greed: 0.1,
        desc: 'Bà lang bán thuốc lá ở góc chợ, biết những bệnh dịch về trước khi quan phủ hay tin.' },
      { id: 'chu_com', name: 'Lưu Bát', fac: 'cho', rk: 0, skills: [], ambition: 0.3, talent: 50, charm: 35, sch: {}, cond: 'khoe', goal: 'tien', traits: ['ai_ky', 'hay_ghet'], path: 'tai_loc', hates: [], just: -0.1, greed: 0.5,
        desc: 'Chủ quán cơm gần miếu Thổ Địa, ghét khất cái đứng trước cửa quán làm mất khách.' },
      { id: 'tuan_dinh', name: 'Ngô Cẩu', fac: 'nha', rk: 2, skills: [], ambition: 0.5, talent: 50, charm: 25, sch: { quyen: 1.0 }, cond: 'khoe', goal: 'bao_ve', traits: ['ta_ac', 'hay_ghet'], path: 'vo_dao', hates: [], just: -0.5, greed: 0.6,
        desc: 'Đinh tuần phố chợ, quen ức hiếp người nghèo và ăn tiền của tiểu thương.' },
      { id: 'trieu_van_kim', name: 'Triệu Vạn Kim', fac: 'trieu', rk: 0, skills: [], ambition: 0.8, talent: 72, charm: 60, sch: {}, cond: 'khoe', goal: 'tien', traits: ['tham', 'ai_ky', 'thuong_gia_dinh'], path: 'tai_loc', hates: ['tlh_bang'], just: -0.2, greed: 0.95, desc: 'Phú hộ số một. Cha của thiếu gia họ Triệu.' },
      { id: 'ho_tam', name: 'Hồ Tam', fac: 'trieu', rk: 3, skills: ['thiet_bo'], ambition: 0.4, talent: 50, charm: 35, sch: { ngoai: 1.1 }, cond: 'khoe', goal: 'bao_ve', traits: ['trung_dung'], path: 'vo_dao', hates: [], just: 0.0, greed: 0.5, desc: 'Hộ viện đầu của Triệu phủ.' },
      { id: 'cai_cai', name: 'Cửu Chỉ Cái', fac: 'cai', rk: 3, skills: ['da_cau'], ambition: 0.3, talent: 44, charm: 50, sch: { quyen: 1.3, noi: 1.1 }, cond: 'khoe', goal: 'tu_luyen', traits: ['trung_dung', 'chinh_truc'], path: 'vo_dao', hates: ['tlh_dau'], just: 0.4, greed: 0.2, desc: 'Khất cái đầu, ẩn dật, thực lực vô phẩm.' },
      { id: 'tho_ren', name: 'Cố Thiết Chùy', fac: 'tho', rk: 2, skills: ['pha_giap'], ambition: 0.3, talent: 44, charm: 45, sch: { binh: 1.3 }, cond: 'khoe', goal: 'tien', traits: ['trung_dung', 'thuong_gia_dinh'], path: 'tai_loc', hates: [], just: 0.5, greed: 0.3, desc: 'Thợ rèn, từng là binh sĩ dùng thương.' },
      { id: 'tuu_lau', name: 'Âu Dương Tú', fac: 'cai', rk: 1, skills: [], ambition: 0.5, talent: 55, charm: 75, sch: {}, cond: 'khoe', goal: 'tien', traits: ['trung_dung', 'tham'], path: 'tai_loc', hates: [], just: 0.0, greed: 0.6, desc: 'Chủ Túy Tiên Lâu, buôn tin tức.' },
      { id: 'tieu_dau', name: 'Mã Trấn Viễn', fac: 'thuong', rk: 3, skills: ['truy_phong'], ambition: 0.4, talent: 50, charm: 55, sch: { binh: 1.2 }, cond: 'khoe', goal: 'bao_ve', traits: ['chinh_truc'], path: 'vo_dao', hates: ['boss'], just: 0.6, greed: 0.3, desc: 'Tiêu đầu Vạn An tiêu cục.' },
      { id: 'tlh_bang', name: 'Giang Bát', fac: 'tlh', rk: 3, skills: ['liet_hoa'], ambition: 0.7, talent: 66, charm: 55, sch: { nhiet: 1.2 }, cond: 'khoe', goal: 'mo_rong', traits: ['ta_ac', 'ai_ky'], path: 'quyen_muu', hates: ['trieu_van_kim'], just: -0.6, greed: 0.8, desc: 'Bang chủ Thanh Long Hội.' },
      { id: 'tlh_dau', name: 'Lý Tam Đao', fac: 'tlh', rk: 2, skills: ['liet_hoa'], ambition: 0.6, talent: 61, charm: 40, sch: { nhiet: 1.1 }, cond: 'khoe', goal: 'mo_rong', traits: ['ta_ac'], path: 'tai_loc', hates: [], just: -0.5, greed: 0.6, desc: 'Đầu mục của Thanh Long Hội.' },
      { id: 'boss', name: 'Quan Cuồng', fac: 'trai', rk: 4, skills: ['kim_chung', 'liet_hoa'], wpn: 3, pf: 0.4, ambition: 0.9, talent: 77, charm: 60, sch: { ngoai: 1.1, nhiet: 1.0 }, cond: 'khoe', goal: 'mo_rong', traits: ['ta_ac', 'ai_ky'], path: 'vo_dao', hates: [], just: -0.9, greed: 0.8,
        desc: 'Đại trại chủ Hắc Phong Trại, bát phẩm. Thân cứng như đồng.' },
      { id: 'nhi_dau', name: 'Quan Nhị (Độc Nhãn)', fac: 'trai', rk: 3, skills: ['truy_phong'], wpn: 3, pf: 0.5, ambition: 0.6, talent: 61, charm: 30, sch: { binh: 1.2 }, cond: 'khoe', goal: 'mo_rong', traits: ['ta_ac', 'thuong_gia_dinh'], path: 'vo_dao', hates: [], just: -0.8, greed: 0.6, desc: 'Nhị đầu lĩnh, anh ruột của trại chủ.' },
      { id: 'quan_su', name: 'Mạc Tiên Sinh', fac: 'trai', rk: 3, skills: ['han_bang'], pf: 0.6, ambition: 0.8, talent: 72, charm: 70, sch: { han: 1.3 }, cond: 'khoe', goal: 'quyen', traits: ['ta_ac', 'ai_ky'], path: 'quyen_muu', hates: [], just: -0.7, greed: 0.5, desc: 'Quân sư, bộ não của sơn trại, giữ liên lạc với sư gia.' },
      // NPC dịch vụ (svc): chỉ để buôn bán với người chơi. shop.sell: món bán mỗi ngày (số lượng tối đa); shop.buy: true thì thu mua đồ của bạn.
      { id: 'ta_tap_hoa', name: 'Ông Tạ (tạp hóa)', fac: 'cho', rk: 0, skills: [], ambition: 0.2, talent: 50, charm: 50, sch: {}, cond: 'khoe', goal: 'tien', traits: ['trung_dung', 'hao_phong'], path: 'tai_loc', hates: [], just: 0.2, greed: 0.4, tags: ['thuong_nhan'], svc: true, shop: { sell: { banh: 20, tra: 6, dao: 2 }, buy: true }, desc: 'Chủ tiệm tạp hóa ở chợ, bán đủ thứ lặt vặt.' },
      { id: 'ba_sau', name: 'Bà Sáu bán rượu', fac: 'cho', rk: 0, skills: [], ambition: 0.2, talent: 50, charm: 55, sch: {}, cond: 'khoe', goal: 'tien', traits: ['trung_dung', 'co_hoi'], path: 'tai_loc', hates: [], just: 0, greed: 0.5, tags: ['thuong_nhan'], svc: true, shop: { sell: { ruou: 10, tra: 5, banh: 8 }, buy: true }, desc: 'Bà bán rượu nấu tại nhà, lúc ở chợ lúc ở Túy Tiên Lâu.' },
      { id: 'lao_phuong', name: 'Lão Phương (thuốc nam)', fac: 'cho', rk: 1, skills: [], ambition: 0.2, talent: 55, charm: 55, sch: {}, cond: 'khoe', goal: 'bao_ve', traits: ['trung_dung', 'nhan_tu'], path: 'gia_dinh', hates: [], just: 0.5, greed: 0.3, tags: ['y_gia'], svc: true, shop: { sell: { thuoc: 8, sach: 3 }, buy: true }, desc: 'Thầy thuốc nam bán dược liệu và sách thuốc cũ.' },
      { id: 'co_lan', name: 'Cô Lan (tiệm ngọc)', fac: 'cho', rk: 0, skills: [], ambition: 0.3, talent: 55, charm: 70, sch: {}, cond: 'khoe', goal: 'tien', traits: ['trung_dung', 'tinh_mat'], path: 'tai_loc', hates: [], just: 0, greed: 0.6, tags: ['thuong_nhan'], svc: true, shop: { sell: { ngoc: 2 }, buy: true }, desc: 'Chủ tiệm ngọc nhỏ, mắt tinh, khó bị lừa.' }
    ],
    // nhân mạch: [a, b, loại, w]  (a là thầy nếu 'thaytro'). w>0 thân thiết, w<0 thù. Luật của từng loại: relTypes.
    relTypes: {
      huyet:    { name: 'Ruột thịt', revenge: 1.0, share: 0.5, skill: 0.3 },
      vochong:  { name: 'Vợ chồng', revenge: 0.8, share: 0.8, skill: 0.1 },
      thaytro:  { name: 'Thầy trò', revenge: 0.6, share: 0.2, skill: 1.0 },
      ketnghia: { name: 'Kết nghĩa', revenge: 0.7, share: 0.6, skill: 0.2 },
      haohuu:   { name: 'Hảo hữu', revenge: 0.25, share: 0.3, skill: 0 },
      daolu:    { name: 'Đạo lữ', revenge: 0.9, share: 0.7, skill: 0.5 },
      cap:      { name: 'Thượng cấp – thuộc hạ', revenge: 0.3, share: 0, skill: 0 },
      thu:      { name: 'Thù địch', revenge: 0, share: 0, skill: 0 }
    },
    rels: [
      ['huyen_lenh', 'su_gia', 'cap', 0.6], ['huyen_lenh', 'bo_dau', 'cap', 0.5], ['huyen_lenh', 'do_dau', 'haohuu', 0.5],
      ['bo_dau', 'do_dau', 'haohuu', 0.4], ['huyen_lenh', 'trieu_van_kim', 'haohuu', 0.4], ['trieu_van_kim', 'ho_tam', 'cap', 0.8],
      ['trieu_van_kim', 'tlh_bang', 'thu', -0.5], ['tlh_bang', 'tlh_dau', 'cap', 0.8], ['su_gia', 'quan_su', 'haohuu', 0.5],
      ['quan_su', 'boss', 'cap', 0.9], ['boss', 'nhi_dau', 'huyet', 0.8], ['boss', 'huyen_lenh', 'thu', -0.4], ['y_su', 'vo_quan_chu', 'haohuu', 0.4],
      ['vo_quan_chu', 'de_tu', 'huyet', 0.9], ['vo_quan_chu', 'de_tu', 'thaytro', 0.2], ['vo_quan_chu', 'bo_dau', 'ketnghia', 0.5],
      ['bo_dau', 'de_tu', 'thaytro', 0.15], ['cai_cai', 'tuu_lau', 'haohuu', 0.5],
      ['tuu_lau', 'su_gia', 'haohuu', 0.3], ['tho_ren', 'vo_quan_chu', 'haohuu', 0.3], ['tieu_dau', 'do_dau', 'haohuu', 0.4],
      ['tieu_dau', 'boss', 'thu', -0.6], ['cai_cai', 'y_su', 'haohuu', 0.3], ['cai_cai', 'tlh_dau', 'thu', -0.3], ['tuu_lau', 'tlh_bang', 'thu', -0.2],
      ['y_su', 'y_nu', 'huyet', 0.9], ['y_su', 'y_nu', 'thaytro', 0.2],
      ['chu_com', 'tuu_lau', 'haohuu', 0.5], ['tuan_dinh', 'bo_dau', 'cap', 0.3], ['hang_thit', 'lao_ban_gao', 'haohuu', 0.3], ['hang_thit', 'tlh_dau', 'haohuu', 0.25], ['chuot', 'tuu_lau', 'haohuu', 0.4], ['ba_lang', 'y_su', 'haohuu', 0.5]
    ],
    goals: { quyen: 'Củng cố quyền lực', tien: 'Làm giàu', bao_ve: 'Giữ gìn thành trì', tu_luyen: 'Tu luyện đột phá', mo_rong: 'Mở rộng thế lực' },
    // công pháp mà mỗi thế lực có thể tiếp cận (NPC chỉ tham ngộ trong danh sách này)
    access: {
      nha: ['tho_quyen', 'thiet_bo', 'duong_sinh'], binh: ['thiet_bo', 'tho_quyen', 'truy_phong'], vo: ['tho_quyen', 'thiet_bo', 'kim_chung'],
      cho: ['thiet_bo', 'duong_sinh'], y: ['duong_sinh'], trieu: ['thiet_bo', 'tho_quyen'], tlh: ['liet_hoa', 'truy_phong', 'tho_quyen'], cai: ['da_cau', 'duong_sinh'],
      thuong: ['truy_phong', 'tho_quyen'], tho: ['pha_giap', 'thiet_bo'], trai: ['kim_chung', 'liet_hoa', 'han_bang', 'pha_giap', 'truy_phong']
    },
    traitNames: { chinh_truc: 'Chính trực', ta_ac: 'Tà ác', trung_dung: 'Trung dung', ai_ky: 'Ái kỷ', thuong_de_tu: 'Thương đệ tử', thuong_gia_dinh: 'Thương gia đình', tham: 'Tham lam', hay_ghet: 'Hay thù vặt',
      nhat_gan: 'Nhút nhát', tinh_mat: 'Tinh tường', mo_cuong: 'Mộ cường', khinh_nguoi: 'Khinh người', trong_nghia: 'Trọng nghĩa', da_nghi: 'Đa nghi', hao_phong: 'Hào phóng',
      co_hoi: 'Cơ hội', hieu_thang: 'Hiếu thắng', nhan_tu: 'Nhân từ', hu_vinh: 'Hư vinh', nong_nay: 'Nóng nảy', am_hiem: 'Âm hiểm' },
    traitDesc: {
      chinh_truc: 'Quý việc nghĩa (báo tin, vạch tội, tuần tra), ghét kẻ bị vạch trần là giả danh.',
      ta_ac: 'Quý việc ác (quy phục, đút lót), ghét việc nghĩa.',
      trung_dung: 'Không thiên lệch.',
      ai_ky: 'Dễ lấy lòng (+30% thiện cảm ban đầu), nhưng ghen với kẻ có cảnh giới cao hơn mình.',
      thuong_de_tu: 'Đệ tử của họ lên cảnh giới nhanh hơn 15%.',
      thuong_gia_dinh: 'Người thân bị hại thì trả thù nặng gấp 1,5 lần.',
      tham: 'Mê bạc, dễ bị mua chuộc.',
      hay_ghet: 'Ghét bạn của kẻ họ ghét; hay kiếm chuyện với người họ không ưa.',
      nhat_gan: 'Thấy bạn mạnh hơn mình thì sợ, nịnh nọt và không dám ra tay hại bạn.',
      tinh_mat: 'Nhìn thấu thực lực thật, không bị phô trương đánh lừa; ghét kẻ giả vờ mạnh.',
      mo_cuong: 'Kính trọng kẻ mạnh: bạn thể hiện thực lực ngang hoặc hơn họ thì hảo cảm tăng dần.',
      khinh_nguoi: 'Khinh kẻ yếu: bạn tỏ ra yếu hơn họ thì họ ghét dần và hay gây sự.',
      trong_nghia: 'Quý việc nghĩa và việc giúp riêng (giúp việc +50% hảo cảm).',
      da_nghi: 'Khó kết thân: hảo cảm tăng chậm (chỉ 60%).',
      hao_phong: 'Dễ kết giao (+15%), tiếp tế bạn nhiều hơn.',
      co_hoi: 'Gió chiều nào che chiều ấy: quý kẻ có vẻ mạnh, lạnh nhạt với kẻ có vẻ yếu.',
      hieu_thang: 'Thích tỉ thí: hay thách đấu kẻ vừa phô trương.',
      nhan_tu: 'Thương người khốn khó: cho bạn miếng ăn khi bạn đói.',
      hu_vinh: 'Thích người phô trương (hảo cảm tăng khi bạn thể hiện thực lực cao).',
      nong_nay: 'Dễ nổi giận: ra tay hại bạn ngay cả khi mới hơi bất hòa.',
      am_hiem: 'Hiểm độc, mưu sâu: không bị phô trương đánh lừa, ra tay chuẩn bị kỹ (mạnh hơn 15%).'
    },
    // Điểm giấu đồ bí mật ngoài bản đồ: NPC chôn của vào ban đêm. Người chơi không thấy ở thực tại; chỉ khi mô phỏng cho biết mới mở khóa hành động tìm kho.
    stashSpots: { mieu_do: { name: 'miếu đổ phía Tây', loc: 'mieu' }, goc_cay: { name: 'gốc cây cổ ngoài bìa rừng', loc: 'rung' }, hoc_da: { name: 'hốc đá cạnh cửa mỏ cũ', loc: 'mo' } },
    // ===== XÃ HỘI NPC (Vòng 38) =====
    // Mỗi NPC có 1 tính cách CHỦ ĐẠO (core): trọng số 1.0 khi tính tương tác; các tính cách phụ chỉ 0.45.
    // traitRel: độ hợp / khắc giữa hai tính cách (-1 khắc, +1 hợp), đối xứng. facRel: độ hợp / khắc giữa hai thế lực (cùng thế lực mặc định +0.5).
    traitRel: {
      'chinh_truc|ta_ac': -0.9, 'chinh_truc|tham': -0.4, 'chinh_truc|am_hiem': -0.6, 'chinh_truc|trong_nghia': 0.6, 'chinh_truc|nhan_tu': 0.4, 'chinh_truc|co_hoi': -0.4, 'chinh_truc|tinh_mat': 0.3, 'chinh_truc|chinh_truc': 0.4,
      'trong_nghia|ta_ac': -0.7, 'trong_nghia|nhan_tu': 0.5, 'trong_nghia|hao_phong': 0.4, 'trong_nghia|trong_nghia': 0.5, 'trong_nghia|tham': -0.3,
      'ta_ac|ta_ac': 0.2, 'ta_ac|am_hiem': 0.4, 'ta_ac|nhan_tu': -0.7, 'ta_ac|hao_phong': -0.2, 'ta_ac|khinh_nguoi': 0.2,
      'tham|tham': -0.3, 'tham|hao_phong': -0.2, 'tham|ai_ky': 0.1, 'tham|co_hoi': 0.2,
      'ai_ky|ai_ky': -0.5, 'ai_ky|hu_vinh': 0.3, 'ai_ky|mo_cuong': -0.2, 'ai_ky|khinh_nguoi': -0.3,
      'hieu_thang|hieu_thang': -0.3, 'hieu_thang|mo_cuong': 0.4, 'hieu_thang|nhat_gan': -0.3, 'hieu_thang|khinh_nguoi': -0.3,
      'nong_nay|nong_nay': -0.4, 'nong_nay|nhan_tu': -0.3, 'nong_nay|hay_ghet': -0.3, 'khinh_nguoi|nhat_gan': -0.3, 'khinh_nguoi|khinh_nguoi': -0.4, 'khinh_nguoi|mo_cuong': -0.2,
      'hay_ghet|hay_ghet': -0.5, 'hay_ghet|trung_dung': -0.2, 'da_nghi|am_hiem': -0.4, 'da_nghi|da_nghi': -0.2, 'da_nghi|hao_phong': -0.2,
      'tinh_mat|am_hiem': -0.4, 'tinh_mat|co_hoi': -0.3, 'hao_phong|nhan_tu': 0.4, 'hao_phong|hao_phong': 0.3, 'co_hoi|co_hoi': -0.2,
      'hu_vinh|mo_cuong': 0.2, 'hu_vinh|hu_vinh': -0.3, 'thuong_gia_dinh|thuong_gia_dinh': 0.3, 'nhan_tu|nhan_tu': 0.4, 'mo_cuong|mo_cuong': 0.2
    },
    facRel: {
      'nha|binh': 0.6, 'nha|vo': 0.3, 'nha|y': 0.2, 'nha|cho': 0.1, 'nha|trieu': 0.4, 'nha|cai': -0.2, 'nha|tho': 0.1, 'nha|thuong': 0.3, 'nha|tlh': -0.6, 'nha|trai': -0.9,
      'binh|vo': 0.4, 'binh|thuong': 0.3, 'binh|tlh': -0.5, 'binh|trai': -0.9, 'binh|y': 0.2, 'vo|y': 0.4, 'vo|tho': 0.3, 'vo|cai': 0.2, 'vo|tlh': -0.3, 'vo|trai': -0.8,
      'y|cai': 0.3, 'y|cho': 0.2, 'y|tlh': -0.2, 'y|trai': -0.5, 'cho|trieu': 0.2, 'cho|cai': 0.1, 'cho|tlh': 0.3, 'cho|thuong': 0.4, 'trieu|thuong': 0.4, 'trieu|tlh': -0.5, 'trieu|cai': -0.1, 'trieu|trai': -0.6,
      'cai|tlh': -0.4, 'cai|trai': -0.5, 'cai|thuong': 0.2, 'tho|thuong': 0.2, 'tho|trai': -0.4, 'tlh|trai': 0.2, 'thuong|trai': -0.7, 'tlh|thuong': -0.3
    },
    // vật phẩm có thể tặng, nhận, trộm, xin (giá gốc tính bằng bạc)
    itemDefs: {
      ruou: { name: 'Rượu ngon', price: 12 }, tra: { name: 'Trà thượng hạng', price: 10 }, thuoc: { name: 'Dược liệu quý', price: 16 }, sach: { name: 'Sách cũ', price: 14 },
      ngoc: { name: 'Ngọc bội', price: 40 }, banh: { name: 'Bánh trái', price: 4 }, dao: { name: 'Đao nhỏ tinh xảo', price: 25 }
    },
    // món NPC thích theo tính cách (cộng với likes riêng ở npcExtra)
    traitLike: { tham: ['ngoc'], hao_phong: ['ruou'], nhan_tu: ['thuoc', 'banh'], chinh_truc: ['sach', 'tra'], hu_vinh: ['ngoc'], mo_cuong: ['dao'], hieu_thang: ['dao', 'ruou'], da_nghi: ['tra'], tinh_mat: ['sach'], thuong_gia_dinh: ['banh'], khinh_nguoi: ['ngoc'], nong_nay: ['ruou'], ai_ky: ['ngoc', 'ruou'], ta_ac: ['ruou'], am_hiem: ['ngoc'], trung_dung: ['tra'], trong_nghia: ['ruou'], nhat_gan: ['banh'] },
    // Hồ sơ riêng: core (tính chủ đạo), likes / dislikes, secret (bí mật, dò được khi thân), need (điều đang cần), chest (rương: bạc + vật phẩm), vital (người quan trọng với cốt truyện, không chết do NPC khác)
    // VAI (role) + GIỚI + TUỔI của từng NPC để chọn hình đứng trên bản đồ tương tác. g: nam | nu; age: tre (khoảng 20) | trung (30-50) | gia (60+). Khoá hình = fac (kiểu thế lực) + role + g + age.
    roleNames: {
      huyen_lenh: 'Huyện lệnh', su_gia: 'Sư gia', bo_dau: 'Bổ đầu', do_dau: 'Đô đầu binh doanh', vo_quan_chu: 'Chủ võ quán', de_tu_vo_quan: 'Đệ tử võ quán', thay_thuoc: 'Thầy thuốc', y_nu: 'Nữ y',
      hang_thit: 'Hàng thịt', chu_tiem_gao: 'Chủ tiệm gạo', chu_quan_com: 'Chủ quán cơm', tuan_dinh: 'Tuần đinh', tho_ren: 'Thợ rèn', chu_tuu_lau: 'Chủ tửu lầu', bang_chu: 'Bang chủ', dau_muc_bang: 'Đầu mục bang',
      nhi_dau_trai: 'Nhị đầu lĩnh sơn trại', quan_su_trai: 'Quân sư sơn trại', trai_chu: 'Trại chủ', chu_tap_hoa: 'Chủ tiệm tạp hóa', ba_ban_ruou: 'Bà bán rượu', thay_thuoc_nam: 'Thầy thuốc nam', chu_tiem_ngoc: 'Chủ tiệm ngọc',
      tre_bui_doi: 'Trẻ bụi đời', ba_lang: 'Bà lang', phu_ho: 'Phú hộ', ho_vien: 'Hộ viện', khat_cai_truong_lao: 'Trưởng lão khất cái', tieu_dau: 'Tiêu đầu'
    },
    npcLook: {
      huyen_lenh: { role: 'huyen_lenh', g: 'nam', age: 'trung' }, su_gia: { role: 'su_gia', g: 'nam', age: 'trung' }, bo_dau: { role: 'bo_dau', g: 'nam', age: 'trung' }, do_dau: { role: 'do_dau', g: 'nam', age: 'trung' },
      vo_quan_chu: { role: 'vo_quan_chu', g: 'nam', age: 'trung' }, de_tu: { role: 'de_tu_vo_quan', g: 'nam', age: 'tre' }, y_su: { role: 'thay_thuoc', g: 'nam', age: 'gia' }, y_nu: { role: 'y_nu', g: 'nu', age: 'tre' },
      hang_thit: { role: 'hang_thit', g: 'nam', age: 'trung' }, lao_ban_gao: { role: 'chu_tiem_gao', g: 'nam', age: 'gia' }, chu_com: { role: 'chu_quan_com', g: 'nam', age: 'trung' }, tuan_dinh: { role: 'tuan_dinh', g: 'nam', age: 'tre' },
      tho_ren: { role: 'tho_ren', g: 'nam', age: 'trung' }, tuu_lau: { role: 'chu_tuu_lau', g: 'nu', age: 'trung' }, tlh_bang: { role: 'bang_chu', g: 'nam', age: 'trung' }, tlh_dau: { role: 'dau_muc_bang', g: 'nam', age: 'trung' },
      nhi_dau: { role: 'nhi_dau_trai', g: 'nam', age: 'trung' }, quan_su: { role: 'quan_su_trai', g: 'nam', age: 'gia' }, boss: { role: 'trai_chu', g: 'nam', age: 'trung' }, ta_tap_hoa: { role: 'chu_tap_hoa', g: 'nam', age: 'gia' },
      ba_sau: { role: 'ba_ban_ruou', g: 'nu', age: 'gia' }, lao_phuong: { role: 'thay_thuoc_nam', g: 'nam', age: 'gia' }, co_lan: { role: 'chu_tiem_ngoc', g: 'nu', age: 'tre' }, chuot: { role: 'tre_bui_doi', g: 'nam', age: 'tre' },
      ba_lang: { role: 'ba_lang', g: 'nu', age: 'gia' }, trieu_van_kim: { role: 'phu_ho', g: 'nam', age: 'gia' }, ho_tam: { role: 'ho_vien', g: 'nam', age: 'trung' }, cai_cai: { role: 'khat_cai_truong_lao', g: 'nam', age: 'gia' },
      tieu_dau: { role: 'tieu_dau', g: 'nam', age: 'trung' }
    },
    npcExtra: {
      huyen_lenh: { core: 'tham', likes: ['ngoc', 'tra'], dislikes: ['dao'], vital: 1, secret: 'Âm thầm nhận bạc của sơn trại để thành yên ổn, sợ mất chức hơn sợ mất mặt.', need: { k: 'ngoc', t: 'Muốn một món ngọc quý để lo lót cấp trên.' }, chest: { gold: 160, items: { ngoc: 1, tra: 2 } } },
      su_gia: { core: 'am_hiem', likes: ['ngoc'], dislikes: ['sach'], vital: 1, secret: 'Sổ sách hai bản: một cho huyện lệnh xem, một để dành khi cần bán đứng cả huyện nha.', need: { k: 'bac', n: 60, t: 'Đang nợ một khoản cờ bạc, cần bạc gấp.' }, chest: { gold: 90, items: { ngoc: 1 } } },
      bo_dau: { knows: ['assault_day'], core: 'chinh_truc', likes: ['ruou', 'sach'], dislikes: ['ngoc'], vital: 1, secret: 'Ngầm điều tra sư gia từ lâu nhưng chưa dám đối đầu vì thiếu bằng chứng.', need: { k: 'ruou', t: 'Thèm một vò rượu ngon sau những ca tuần đêm.' }, chest: { gold: 40, items: { ruou: 1 } } },
      do_dau: { core: 'chinh_truc', likes: ['tra', 'dao'], dislikes: [], secret: 'Lính thủ thành thiếu lương và thiếu quân khí, ông giấu chuyện này không báo lên trên.', need: { k: 'bac', n: 40, t: 'Muốn mua thêm quân khí cho lính.' }, chest: { gold: 35, items: { dao: 1 } } },
      vo_quan_chu: { core: 'chinh_truc', likes: ['ruou', 'dao'], dislikes: ['ngoc'], vital: 1, secret: 'Sợ con trai nóng nảy sẽ rước họa vào thân, âm thầm nhờ người kèm cặp.', need: { k: 'thuoc', t: 'Thuốc bổ cho Tiểu Hổ sau những trận tỉ thí.' }, chest: { gold: 50, items: { ruou: 1, dao: 1 } } },
      de_tu: { core: 'nong_nay', likes: ['dao', 'ruou'], dislikes: ['sach'], secret: 'Ngầm ngưỡng mộ bổ đầu Tần Thiết Hổ hơn cả sư phụ ruột.', need: { k: 'dao', t: 'Muốn một thanh đao nhỏ tinh xảo.' }, chest: { gold: 20, items: { banh: 2 } } },
      y_su: { knows: ['secret_deal'], core: 'nhan_tu', likes: ['thuoc', 'sach'], dislikes: ['ruou'], vital: 1, secret: 'Từng bỏ nghề quân y vì không cứu được người, đến nay còn ám ảnh.', need: { k: 'thuoc', t: 'Thiếu dược liệu quý để chữa cho dân nghèo.' }, chest: { gold: 70, items: { thuoc: 3, sach: 1 } } },
      y_nu: { core: 'chinh_truc', likes: ['sach', 'tra'], dislikes: ['ruou'], vital: 1, secret: 'Mơ ước rời trấn đi học y thuật cao hơn nhưng chưa dám nói với cha.', need: { k: 'sach', t: 'Muốn một cuốn y thư cũ.' }, chest: { gold: 25, items: { sach: 2, thuoc: 1 } } },
      hang_thit: { core: 'hay_ghet', likes: ['ruou'], dislikes: ['sach'], vital: 1, secret: 'Mắc nợ Thanh Long Hội, đang bị đòi nợ nên mới hung dữ với người ngoài.', need: { k: 'bac', n: 50, t: 'Cần trả nợ cho Thanh Long Hội.' }, chest: { gold: 60, items: { ruou: 2 } } },
      lao_ban_gao: { core: 'tham', likes: ['ngoc'], dislikes: [], vital: 1, secret: 'Trộn gạo cũ vào gạo mới bán, sợ bị tố giác.', need: { k: 'ngoc', t: 'Thích sưu tầm ngọc, bán rẻ tới đâu cũng mua.' }, chest: { gold: 140, items: { ngoc: 1 } } },
      chuot: { knows: ['haz_dich', 'haz_tong', 'haz_laula', 'haz_dem', 'haz_chay'], core: 'co_hoi', likes: ['banh'], dislikes: [], secret: 'Là tai mắt của Cái Bang trong chợ, được nhận một ít bạc mỗi tháng.', need: { k: 'banh', t: 'Đói meo, chỉ cần có gì bỏ bụng.' }, chest: { gold: 15, items: {} } },
      ba_lang: { knows: ['haz_dich'], core: 'nhan_tu', likes: ['thuoc', 'tra'], dislikes: ['ruou'], secret: 'Chồng mất sớm vì bệnh dịch, bà thề không để thêm ai chết như vậy.', need: { k: 'thuoc', t: 'Thiếu dược liệu để bào chế thuốc chống dịch.' }, chest: { gold: 45, items: { thuoc: 2 } } },
      chu_com: { core: 'hay_ghet', likes: ['ruou'], dislikes: ['tra'], vital: 1, secret: 'Giấu một ít bạc dưới nền bếp, không tin ai.', need: { k: 'bac', n: 25, t: 'Muốn sửa lại quán cơm xuống cấp.' }, chest: { gold: 55, items: {} } },
      tuan_dinh: { core: 'ta_ac', likes: ['ruou'], dislikes: ['sach'], vital: 1, secret: 'Thu tiền bảo kê của sạp chợ rồi chia cho Thanh Long Hội.', need: { k: 'ruou', t: 'Thích rượu, ai biếu rượu thì dễ nói chuyện.' }, chest: { gold: 45, items: { ruou: 1 } } },
      trieu_van_kim: { core: 'tham', likes: ['ngoc', 'ruou'], dislikes: [], secret: 'Giấu một khoản bạc lớn trong hầm nhà, sợ Thanh Long Hội đánh hơi được.', need: { k: 'ngoc', t: 'Muốn mua ngọc quý làm lễ vật cho huyện lệnh.' }, chest: { gold: 240, items: { ngoc: 2, ruou: 2 } } },
      ho_tam: { core: 'trong_nghia', likes: ['ruou', 'dao'], dislikes: [], secret: 'Từng chịu ơn cứu mạng của Triệu Vạn Kim nên mới ở lại làm hộ viện.', need: { k: 'ruou', t: 'Uống rượu giải sầu sau những đêm canh gác.' }, chest: { gold: 30, items: { dao: 1 } } },
      cai_cai: { core: 'hao_phong', likes: ['ruou', 'banh'], dislikes: ['ngoc'], secret: 'Là bang chủ đời trước của một phân đà Cái Bang đã suy tàn.', need: { k: 'ruou', t: 'Nhờ một vò rượu để kể chuyện giang hồ cũ.' }, chest: { gold: 12, items: { ruou: 1, banh: 3 } } },
      tho_ren: { core: 'thuong_gia_dinh', likes: ['tra', 'dao'], dislikes: [], vital: 1, secret: 'Đang giấu một bản vẽ bí kíp rèn kiếm gia truyền, chưa dám dạy ai.', need: { k: 'bac', n: 35, t: 'Muốn mua thêm sắt tốt cho lò rèn.' }, chest: { gold: 60, items: { dao: 2 } } },
      tuu_lau: { core: 'tham', likes: ['ngoc', 'tra'], dislikes: [], vital: 1, secret: 'Là người môi giới tin tức cho nhiều phe, ai trả cao thì bán cho người đó.', need: { k: 'bac', n: 80, t: 'Cần vốn để mở rộng quán rượu.' }, chest: { gold: 150, items: { ruou: 3, tra: 2 } } },
      tieu_dau: { core: 'trong_nghia', likes: ['ruou', 'dao'], dislikes: [], secret: 'Một chuyến tiêu bị cướp, ông âm thầm đền bù để giữ uy tín.', need: { k: 'bac', n: 60, t: 'Cần đền bù cho khách sau chuyến tiêu thất lạc.' }, chest: { gold: 70, items: { dao: 1 } } },
      tlh_bang: { core: 'am_hiem', likes: ['ngoc'], dislikes: ['sach'], vital: 1, secret: 'Thông đồng ngầm với sơn trại: giúp trại chặn thương đội để chia lợi.', need: { k: 'bac', n: 100, t: 'Cần bạc để mua chuộc thêm huynh đệ.' }, chest: { gold: 180, items: { ngoc: 1 } } },
      tlh_dau: { core: 'nong_nay', likes: ['ruou', 'dao'], dislikes: [], vital: 1, secret: 'Căm ghét Cái Bang vì từng bị bang chủ cũ làm nhục.', need: { k: 'ruou', t: 'Say sưa quên nỗi hận cũ.' }, chest: { gold: 50, items: { ruou: 2 } } },
      boss: { core: 'hieu_thang', likes: ['dao', 'ruou'], dislikes: ['tra'], vital: 1, secret: 'Bị thương cũ chưa lành hẳn, chỉ có quân sư biết.', chest: { gold: 300, items: { dao: 1 } } },
      nhi_dau: { core: 'thuong_gia_dinh', likes: ['ruou'], dislikes: [], vital: 1, secret: 'Chỉ nghe lời đại ca, một lòng báo thù cho gia đình đã mất.', chest: { gold: 80, items: {} } },
      quan_su: { core: 'am_hiem', likes: ['sach', 'ngoc'], dislikes: [], vital: 1, secret: 'Đang chờ thời cơ thay thế trại chủ khi ông yếu đi.', chest: { gold: 120, items: { sach: 2 } } }
    },
    // PHÁT LỰC: mức độ "hổ báo" bạn toát ra, KHÔNG giả cảnh giới. Phát lực càng mạnh càng khiến người ta nể sợ, côn đồ lùi bước, kiếm bạc dễ hơn một chút, nhưng cũng bị chú ý nhiều hơn.
    showNames: { '-1': 'Thu liễm', '0': 'Bình thường', '1': 'Phát lực', '2': 'Uy áp' },
    showDesc: {
      '-1': 'Thu liễm toàn bộ khí tức: người khác chỉ biết cảnh giới bạn đã để lộ, đột phá chỉ có động tĩnh chung rất nhỏ, ít bị chú ý. Làm việc ít tốn tâm lực, thể lực hơn nhưng không hưởng buff bạc từ sức mạnh (chỉ khoảng 30%). Người tinh mắt vẫn có thể nhìn thấu.',
      '0': 'Không phô bày cũng không cố giấu: đột phá chỉ có động tĩnh chung, thực lực không lộ ra ngoài. Buff bạc từ sức mạnh khoảng 60%.',
      '1': 'Phát lực: chủ động để lộ thực lực thật. Cảnh giới thể hiện được cập nhật ngay và không thể giảm lại. Người yếu hơn nể sợ, bạc dễ kiếm nhất, nhưng lan truyền và chú ý tăng mạnh theo mức vượt trội (công pháp, vũ khí) của bạn. Tiêu hao nhiều tâm lực, thể lực hơn một chút.',
      '2': 'Uy áp: như phát lực, khí thế còn mạnh hơn: kẻ yếu hơn gần như không dám gây sự nhưng ai cũng để mắt tới bạn, kẻ hiếu thắng và tham lam dễ tìm đến.'
    },
    // ---- thị trường (đầu cơ): giá thay đổi theo biến cố định sẵn, ai biết trước thì có lời
    market: { lot: 10, hold: 60, spread: 0.04, dailyCap: 400, supply: { gao: 120, thuoc: 60, sat: 90 },   // supply: lượng hàng chợ có thể bán cho bạn mỗi ngày khi giá bình thường (giá cao thì ít hàng hơn, thêm xu hướng tăng hoặc giảm dần theo ngày)
      loanRate: 0.04,
      items: [{ id: 'gao', name: 'Gạo', base: 7 }, { id: 'thuoc', name: 'Dược liệu', base: 13 }, { id: 'sat', name: 'Sắt thô', base: 10 }] },
    infoPrice: { assault_day: 60, secret_deal: 90, informant: 70, boss_skill: 35, boss_cond: 20, haz_dich: 25, haz_tong: 25, haz_laula: 25, haz_dem: 25, haz_chay: 25, mkt_gao: 35, mkt_thuoc: 35, mkt_sat: 35 },
    pathNames: { vo_dao: 'Võ đạo (chuyên tu luyện)', quyen_muu: 'Quyền mưu (thích thế lực)', gia_dinh: 'Gia đình (lo cho người thân)', tai_loc: 'Tài lộc (chăm làm giàu)' },
    schools: { quyen: 'Quyền chưởng', ngoai: 'Ngoại công', binh: 'Binh khí', noi: 'Nội công', nhiet: 'Hỏa dương', han: 'Hàn âm', ma: 'Huyết ma' },
    condNames: { benh: 'Bệnh tật', khoe: 'Khỏe mạnh', sung: 'Sung sức' },

    // ---- Xuất thân (chế độ chơi)
    origins: {
      hao_mon: { name: 'Thiếu gia họ Triệu (Hào môn)', tags: ['cong_tu', 'phu_quy'], diff: 'Dễ', assaultD: 1.0, huntMul: 2.0, huntPad: 1.35, rewinds: 4, rk: 1, sub: 1, gold: 350, luck: 55, danger: 1.0, simMul: 1, fidBonus: 0.08, extort: 120, inc: [16, 16], tal: [30, 70], charm: 55, rel: [['trieu_van_kim', 'huyet'], ['ho_tam', 'cap']], incomeText: 'Tiền tiêu vặt từ cha', potions: { tieu: 4, dai: 1, linh: 0 }, weapon: 2, wt: 'kiem', skills: ['truy_phong'],
        aff: { trieu_van_kim: 50, ho_tam: 30, hang_thit: -20 },
        desc: 'Nhiều tiền, có sẵn vũ khí, quen biết quan lại. Nhưng bị Thanh Long Hội nhòm ngó, ít tự rèn luyện.' },
      dan_thuong: { name: 'Con thợ rèn (Thường dân)', tags: ['thu_cong', 'binh_dan'], diff: 'Vừa', assaultD: 1.0, huntMul: 0.4, rewinds: 3, rk: 1, sub: 1, gold: 150, luck: 60, danger: 1.2, simMul: 1.15, fidBonus: 0, extort: 80, inc: [45, 45], incEvery: 7, tal: [40, 80], charm: 40, rel: [['tho_ren', 'huyet']], schBonus: { binh: 0.2 }, incomeText: 'Công nhật phụ cha đập sắt', potions: { tieu: 2, dai: 0, linh: 0 }, weapon: 0, wt: 'thuong', skills: ['pha_giap'],
        aff: { tho_ren: 40 },
        desc: 'Xuất phát vừa phải. Thân với lò rèn nên dễ lấy công pháp phá giáp và vũ khí.' },
      mo_coi: { name: 'Khất cái mồ côi', tags: ['khat_cai', 'vo_danh'], diff: 'Khó', assaultD: 1.25, huntMul: 0.28, rewinds: 2, rk: 0, sub: 1, gold: 60, luck: 60, danger: 1.15, simMul: 1.5, fidBonus: -0.06, extort: 40, inc: [15, 55], incEvery: 7, tal: [45, 85], charm: 35, rel: [['cai_cai', 'haohuu']], incomeText: 'Xin ăn, nhặt nhạnh', potions: { tieu: 0, dai: 0, linh: 0 }, weapon: 0, wt: 'gay', skills: ['da_cau', 'duong_sinh'],
        aff: { cai_cai: 40, hang_thit: -10, chuot: 15, chu_com: -25, tuan_dinh: -20, tuu_lau: -15, lao_ban_gao: -10 },
        desc: 'Trắng tay. Bù lại thiên tư cao (luyện nhanh, dễ qua bình cảnh), vô danh nên ít bị chú ý, nghe ngóng từ giới khất cái gấp đôi.' }
    },

    // ---- HẬU KỲ NGOÀI TRẤN: chỉ xuất hiện trong mô phỏng, sau khi thực tại (khoảng 30 ngày) kết thúc. Mơ hồ, sẽ dựng chi tiết khi làm bản đồ thật.
    epi: { purge: 40 },   // ngày quan phủ dẹp loạn, diệt cả thành nếu thành nằm dưới tay sơn tặc
    outPaths: { tong_mon: 'Gia nhập tông môn', buon: 'Đi buôn', an_nhan: 'Sống an nhàn', du_dao: 'Dạo du thiên hạ' },
    planList: [
      { id: 'tu_luyen', name: 'Chuyên tâm tu luyện', desc: 'Chỉ luyện công và điều tức, không đi làm kiếm tiền. Đợi sơn tặc kéo đến.' },
      { id: 'vo_quan', name: 'Theo võ quán và bổ đầu', desc: 'Học võ, tỉ thí, vào nha môn tuần tra.' },
      { id: 'hoc_cong_phap', name: 'Chuyên tâm học công pháp', desc: 'Tự học và nhờ người chỉ điểm các công pháp hợp hệ, giữ tâm lực bằng điều tức.' },
      { id: 'tham_do', name: 'Dò la tin tức', desc: 'Nghe ngóng, thám thính trại, lẻn nha môn.' },
      { id: 'dep_trai', name: 'Diệt trại chủ', desc: 'Luyện đủ mạnh rồi đột nhập Hắc Phong Trại.' },
      { id: 'quy_phuc', name: 'Quy phục sơn trại', desc: 'Xin gia nhập Hắc Phong Trại, học công pháp của chúng.' },
      { id: 'vach_tran', name: 'Vạch tội huyện lệnh', desc: 'Thu thập bằng chứng rồi dâng cáo trạng.' },
      { id: 'phu_ho', name: 'Buôn bán làm giàu', desc: 'Làm thuê lấy vốn rồi buôn hàng. Lo kiếm tiền hơn lo đánh nhau.' },
      { id: 'roi_thanh', name: 'Vượt giới hạn, rời thành', desc: 'Luyện đến Bát phẩm rồi rời Thanh Hà Thành.' }
    ],

    endings: {
      chet: { title: 'Vô danh tử', tone: 'bad', desc: 'Bạn chết trước khi kịp làm nên chuyện.' },
      vuot_gioi: { title: 'Bước ra thiên hạ', tone: 'good', desc: 'Bạn đạt giới hạn của vùng đất này và rời thành, bỏ lại số phận của nó cho gió.' },
      hac_dao: { title: 'Hắc đạo xưng vương', tone: 'dark', desc: 'Bạn theo Hắc Phong Trại, và Thanh Hà Thành rơi vào tay chúng.' },
      phan_do: { title: 'Phản đồ bị diệt', tone: 'bad', desc: 'Bạn theo sơn tặc nhưng thành không phá. Cả hai phía đều muốn đầu bạn.' },
      dep_trai: { title: 'Diệt trại, danh chấn một phương', tone: 'good', desc: 'Trại chủ Quan Cuồng chết, Hắc Phong Trại tan rã.' },
      that_thu: { title: 'Thành phá, nhà tan', tone: 'bad', desc: 'Thanh Hà Thành bị phá. Bạn thoát được thân nhưng mất tất cả.' },
      bong_toi: { title: 'Sống dưới bóng sơn tặc', tone: 'bad', desc: 'Huyện lệnh đã bán thành. Thanh Hà Thành sống dưới bóng Hắc Phong Trại.' },
      thanh_quan: { title: 'Thanh trừ nội quỷ', tone: 'good', desc: 'Bạn vạch trần huyện lệnh, giữ được thành.' },
      anh_hung: { title: 'Anh hùng thủ thành', tone: 'good', desc: 'Bạn đứng ở cổng thành đẩy lui sơn tặc.' },
      phu_giap: { title: 'Phú giáp nhất phương', tone: 'neutral', desc: 'Loạn lạc là cơ hội. Bạn giàu lên.' },
      binh_di: { title: 'Sống sót', tone: 'neutral', desc: 'Thành giữ được, bạn vẫn sống. Đôi khi thế là đủ.' },
      mac_dinh: { title: 'Dòng chảy mặc định', tone: 'neutral', desc: 'Lịch sử khi không có main.' }
    },

    // nhãn thông tin trong "Sổ thiên cơ"
    infoLabels: {
      haz_dich: 'Ôn dịch', haz_dem: 'Kẻ lạ mặt đột nhập lúc nửa đêm', haz_chay: 'Hỏa hoạn lớn ở khu phố', haz_tong: 'Côn đồ đến đòi tiền', haz_laula: 'Lâu la lùng sục rừng và mỏ',
      mkt_gao: 'Giá gạo', mkt_thuoc: 'Giá dược liệu', mkt_sat: 'Giá sắt thô',
      boss_cond: 'Tình trạng trại chủ',
      boss_skill: 'Công pháp của trại chủ Quan Cuồng',
      assault_day: 'Ngày Hắc Phong Trại công thành',
      secret_deal: 'Huyện lệnh ngầm thỏa thuận với sơn trại',
      informant: 'Nội gián trong huyện nha'
    }
  };

  // bổ sung tính cách mới (mỗi NPC có 2–4 tính cách)
  const EXTRA = { huyen_lenh: ['tinh_mat'], su_gia: ['am_hiem', 'co_hoi'], bo_dau: ['trong_nghia', 'mo_cuong'], do_dau: ['mo_cuong', 'da_nghi'], vo_quan_chu: ['hieu_thang'], de_tu: ['hieu_thang', 'nong_nay'],
    y_su: ['nhan_tu'], y_nu: ['nhan_tu', 'tinh_mat'], hang_thit: ['khinh_nguoi', 'nong_nay'], lao_ban_gao: ['co_hoi', 'hu_vinh'], chuot: ['nhat_gan', 'co_hoi'], ba_lang: ['nhan_tu', 'da_nghi'],
    chu_com: ['khinh_nguoi'], tuan_dinh: ['khinh_nguoi', 'co_hoi'], trieu_van_kim: ['hu_vinh'], ho_tam: ['mo_cuong', 'trong_nghia'], cai_cai: ['tinh_mat', 'hao_phong'], tho_ren: ['hao_phong', 'da_nghi'],
    tuu_lau: ['hao_phong', 'co_hoi'], tieu_dau: ['trong_nghia', 'hao_phong'], tlh_bang: ['am_hiem', 'hu_vinh'], tlh_dau: ['nong_nay', 'hieu_thang', 'khinh_nguoi'], boss: ['hieu_thang', 'mo_cuong'],
    nhi_dau: ['nong_nay'], quan_su: ['am_hiem', 'tinh_mat'] };
  const WT = { huyen_lenh: 'kiem', bo_dau: 'kiem', do_dau: 'thuong', vo_quan_chu: 'quyen', de_tu: 'quyen', y_nu: 'kiem', hang_thit: 'dao', tuan_dinh: 'gay', ho_tam: 'dao', cai_cai: 'gay', tho_ren: 'thuong', tieu_dau: 'kiem', tlh_bang: 'dao', tlh_dau: 'dao', boss: 'dao', nhi_dau: 'kiem', quan_su: 'quyen' };
  const NTAG = { huyen_lenh: ['quan_lai', 'phu_quy'], su_gia: ['quan_lai', 'tai_mat'], bo_dau: ['quan_lai', 'vo_nhan'], do_dau: ['quan_lai', 'vo_nhan'], vo_quan_chu: ['vo_nhan', 'binh_dan'], de_tu: ['vo_nhan'], y_su: ['y_gia', 'binh_dan'], y_nu: ['y_gia'],
    hang_thit: ['thuong_nhan', 'binh_dan'], lao_ban_gao: ['thuong_nhan', 'phu_quy'], chuot: ['khat_cai', 'tai_mat'], ba_lang: ['y_gia', 'binh_dan'], chu_com: ['thuong_nhan', 'binh_dan'], tuan_dinh: ['quan_lai', 'binh_dan'],
    trieu_van_kim: ['thuong_nhan', 'phu_quy'], ho_tam: ['vo_nhan', 'binh_dan'], cai_cai: ['khat_cai', 'vo_nhan'], tho_ren: ['thu_cong', 'binh_dan'], tuu_lau: ['thuong_nhan', 'tai_mat'], tieu_dau: ['thuong_nhan', 'vo_nhan'],
    tlh_bang: ['giang_ho'], tlh_dau: ['giang_ho'], boss: ['son_tac', 'vo_nhan'], nhi_dau: ['son_tac', 'vo_nhan'], quan_su: ['son_tac', 'tai_mat'] };
  WORLD.npcs.forEach(n => { n.traits = (n.traits || []).concat(EXTRA[n.id] || []); n.wt = WT[n.id] || 'quyen'; n.tags = NTAG[n.id] || []; });

  if (typeof module !== 'undefined' && module.exports) module.exports = WORLD; else root.WORLD = WORLD;
})(typeof globalThis !== 'undefined' ? globalThis : this);
