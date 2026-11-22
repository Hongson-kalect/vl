// DỮ LIỆU BẢN ĐỒ TƯƠNG TÁC (point & click). Chỉ là lớp hiển thị: luật chơi vẫn ở engine.js / data.js.
// Toạ độ x, y tính theo % khung cảnh. Mỗi điểm bấm (hs) là công trình (loc = id trong W.locations) hoặc cổng chuyển bản đồ (portal = id bản đồ).
// bg / img: đường dẫn ảnh nền hoặc ảnh công trình (vẽ bằng ComfyUI); để trống thì vẽ hình tạm bằng SVG. Ảnh để trong game/art/.
// unlock: hàm (S, helpers) => true thì điểm hiện trên bản đồ; không có = luôn hiện. Cờ mở khóa lưu ở S.mapFlags.
(function (root) {
  const visited = id => S => !!(S.mapFlags && S.mapFlags['v_' + id]);
  const MAPS = {
    world: {
      name: 'Bản đồ lớn', bg: 'art/bg_world.png', size: [1296, 720], crop: 1, sky: ['#cfd9d0', '#e9dfc6'], ground: '#b9b08f', decor: 'mountains',
      hs: [
        { id: 'thanh', portal: 'town', label: 'Thanh Hà Thành', x: 22, y: 62, kind: 'town', img: 'art/spr_town.png', w: 16 },
        { loc: 'rung', x: 46, y: 82, kind: 'forest', img: 'art/spr_forest.png', w: 13 },
        { loc: 'mo', x: 41.5, y: 39, kind: 'mine', img: 'art/spr_mine.png', w: 11, unlock: visited('rung'), hint: 'Nghe nói có mỏ cũ sâu trong núi...' },
        { loc: 'trai', x: 84, y: 45, kind: 'camp', img: 'art/spr_camp.png', w: 9, unlock: (S, m) => !!(m.joined || (S.mapFlags && S.mapFlags.v_mo)), hint: 'Chưa biết đường tới sơn trại.' }
      ],
      // đường nối: a, b là id điểm bấm (loc hoặc id cổng); pts là các điểm uốn (toạ độ %). Chỉ vẽ khi cả hai đầu đã mở.
      roads: [
        { a: 'thanh', b: 'rung', pts: [[28, 72], [37, 79]] },
        { a: 'thanh', b: 'mo', pts: [[30, 54], [36, 46]], need: 'mo' },
        { a: 'rung', b: 'trai', pts: [[60, 72], [72, 62], [80, 52]], need: 'trai' }
      ]
    },
    town: {
      name: 'Trong thành', bg: 'art/bg_town.png', size: [1296, 720], crop: 1, sky: ['#e6dcc2', '#efe6cf'], ground: '#c9bd9a', decor: 'walls', up: 'world',
      hs: [
        { loc: 'vo_quan', x: 24, y: 25, kind: 'dojo', img: 'art/spr_vo_quan.png', w: 15 },
        { loc: 'nha_mon', x: 55, y: 20, kind: 'office', img: 'art/spr_nha_mon.png', w: 13 },
        { loc: 'lo_ren', x: 83, y: 28, kind: 'forge', img: 'art/spr_lo_ren.png', w: 7 },
        { loc: 'tuu_lau', x: 71, y: 44, kind: 'inn', img: 'art/spr_tuu_lau.png', w: 9 },
        { loc: 'cho', x: 49, y: 51, kind: 'market', img: 'art/spr_cho.png', w: 13 },
        { loc: 'nha', x: 64, y: 74, kind: 'house', img: 'art/spr_nha.png', w: 8 },
        { loc: 'trieu_phu', x: 13, y: 52, kind: 'mansion', img: 'art/spr_trieu_phu.png', w: 14, unlock: (S, m) => S.day >= 3 || visited('cho')(S), hint: 'Phía Tây có một phủ đệ lớn. Chưa biết là của ai.' },
        { loc: 'y_quan', x: 27, y: 74, kind: 'clinic', img: 'art/spr_y_quan.png', w: 9 },
        { loc: 'mieu', x: 9, y: 82, kind: 'temple', img: 'art/spr_mieu.png', w: 8, label: 'Miếu Thổ Địa' },
        { loc: 'cong_thanh', x: 91, y: 62, kind: 'gate', img: 'art/spr_cong_thanh.png', w: 8, note: 'Ra khỏi thành' }
      ],
      // đường nối từ chợ (đầu mối giữa thành) tới các nơi; chỉ vẽ khi hai đầu đã mở
      roads: [
        { a: 'cho', b: 'vo_quan', pts: [[38, 40]] }, { a: 'cho', b: 'nha_mon', pts: [[52, 36]] }, { a: 'cho', b: 'tuu_lau', pts: [[60, 47]] },
        { a: 'tuu_lau', b: 'lo_ren', pts: [[78, 36]] }, { a: 'tuu_lau', b: 'cong_thanh', pts: [[82, 54]] }, { a: 'cho', b: 'nha', pts: [[55, 63]] },
        { a: 'cho', b: 'y_quan', pts: [[38, 62]] }, { a: 'cho', b: 'trieu_phu', pts: [[30, 51]] }, { a: 'y_quan', b: 'mieu', pts: [[17, 78]] }
      ]
    }
  };
  // Ảnh nền đã cắt viền giấy 24px mỗi bên (gốc 1344x768 -> 1296x720): toạ độ viết theo ảnh gốc, đổi sang toạ độ ảnh đã cắt khi nạp.
  const rx = x => Math.round((x * 13.44 - 24) / 12.96 * 10) / 10, ry = y => Math.round((y * 7.68 - 24) / 7.2 * 10) / 10;
  Object.values(MAPS).filter(m => m.crop).forEach(m => {
    m.hs.forEach(h => { h.x = rx(h.x); h.y = ry(h.y); });
    (m.roads || []).forEach(r => { if (r.pts) r.pts = r.pts.map(p => [rx(p[0]), ry(p[1])]); });
  });
  // Phân loại NPC (4 loại). Mặc định suy ra: có npcExtra.vital → quantrong, còn lại vanglai. Liệt kê rõ các ngoại lệ ở đây.
  const TIER_OVERRIDE = {
    ta_tap_hoa: 'giaodich', ba_sau: 'giaodich', lao_phuong: 'giaodich', co_lan: 'giaodich',
    boss: 'boss', huyen_lenh: 'boss'
  };
  const TIERS = {
    giaodich: { name: 'Giao dịch', color: '#3f8a5a', onMap: true },
    boss: { name: 'Boss', color: '#8c2f1f', onMap: true },
    quantrong: { name: 'Thân phận quan trọng', color: '#b8892b', onMap: true },
    vanglai: { name: 'Vãng lai', color: '#8b8579', onMap: false }
  };
  // ảnh nền bên trong từng địa điểm (vẽ bằng ComfyUI, game/art/in_<id>.png); thiếu thì dùng nền chung
  const INNER = {};
  ['nha', 'cho', 'tuu_lau', 'y_quan', 'vo_quan', 'lo_ren', 'nha_mon', 'trieu_phu', 'mieu', 'cong_thanh', 'rung', 'mo', 'trai'].forEach(k => INNER[k] = 'art/in_' + k + '.png');
  // VÙNG SÀN từng cảnh bên trong (toạ độ % khung cảnh): y0 = mép xa (gần đường chân trời của sàn), y1 = mép gần; xa = [x trái, x phải] ở mép xa, xb = ở mép gần (hẹp dần về phía xa theo phối cảnh).
  // NPC đứng trong vùng này; càng xa (y nhỏ) hình càng nhỏ, hình gần che hình xa.
  const FLOOR_DEFAULT = { y0: 72, y1: 95, xa: [22, 78], xb: [8, 92] };
  const FLOOR = {
    nha: { y0: 68, y1: 95, xa: [14, 86], xb: [8, 92] }, cho: { y0: 62, y1: 95, xa: [40, 60], xb: [16, 86] }, tuu_lau: { y0: 68, y1: 95, xa: [34, 66], xb: [10, 90] },
    y_quan: { y0: 70, y1: 95, xa: [10, 58], xb: [6, 66] }, vo_quan: { y0: 64, y1: 95, xa: [24, 76], xb: [6, 94] }, lo_ren: { y0: 74, y1: 95, xa: [22, 60], xb: [10, 88] },
    nha_mon: { y0: 72, y1: 95, xa: [20, 80], xb: [8, 92] }, trieu_phu: { y0: 72, y1: 95, xa: [18, 82], xb: [6, 94] }, mieu: { y0: 78, y1: 96, xa: [16, 84], xb: [8, 92] },
    cong_thanh: { y0: 62, y1: 96, xa: [34, 66], xb: [14, 86] }, rung: { y0: 72, y1: 96, xa: [26, 74], xb: [8, 92] }, mo: { y0: 72, y1: 96, xa: [32, 68], xb: [10, 90] }, trai: { y0: 74, y1: 96, xa: [24, 76], xb: [8, 92] }
  };
  function tierOf(W, id) { return TIER_OVERRIDE[id] || ((W.npcExtra && W.npcExtra[id] && W.npcExtra[id].vital) ? 'quantrong' : 'vanglai'); }
  function unlocked(S, hs) { return !hs.unlock || !!hs.unlock(S, S.main); }
  // Gọi mỗi lần vẽ: ghi nhận nơi người chơi đã tới (cờ v_<id>) để mở khóa điểm khác.
  function touch(S) { if (!S || !S.main) return; S.mapFlags = S.mapFlags || {}; S.mapFlags['v_' + (S.main.loc || 'nha')] = true; }
  root.MAPDATA = { INNER, MAPS, TIERS, tierOf, unlocked, touch, FLOOR, FLOOR_DEFAULT };
})(typeof window !== 'undefined' ? window : globalThis);
