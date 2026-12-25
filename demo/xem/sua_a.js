/* Sửa nhóm A: bản đồ lùi máy quay để địa danh không nằm dưới thanh chỉ số (điện thoại), đánh dấu màn đang xem */
(() => {
  const M = window.CANH; if (!M) return;
  const sua = () => {
    document.body.classList.toggle('man-bando', M.che === 'bando'); document.body.classList.toggle('man-tran', M.che === 'tran');
    if (M.che === 'bando' && innerHeight < 500) { M.nhin.z *= .86; M.nhin.y += .25; M.ve(); }
  };
  const dung = M.dung; M.dung = k => { dung(k); sua(); };
  sua();
})();
