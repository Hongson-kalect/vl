/* N4: giá gốc theo đại cảnh giới chỉ tăng gấp đôi mỗi dải (chốt 2026-12-16). Nguồn: the_gioi/du_lieu/gia_tam.json (DATA_HE.gia.BASE); data.js còn thang cũ → chép đè. Nạp ngay sau data_he.js. */
if (window.DATA_HE && DATA_HE.gia && DATA_HE.gia.BASE && typeof DATA !== 'undefined') DATA.gia_base = Object.assign({}, DATA_HE.gia.BASE);
