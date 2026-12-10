// Phát lần lượt mọi động tác của xuong2.html ở 30 khung/giây và gửi khung sang tools/thu/ghi_video.py.
// Chạy trong console của xuong2.html: await import('/xuong2_ghi.js'); theo dõi window.GHI.
dungYen = true; window.GHI = { i: 0, loi: null, xong: false };
O.khop = !window.KHONG_XUONG;                          // video hiện xương (đặt window.KHONG_XUONG = true để tắt)
(async () => { try {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true }), dt = 1 / 30;
  const gui = async (u, body) => { for (let l = 0; ; l++) { try { await fetch(u, { method: 'POST', body }); return; } catch (e) { if (l > 20) throw e; await new Promise(r => setTimeout(r, 500)); } } };
  const chupKhung = async chu => {                     // toDataURL (đồng bộ): toBlob rất chậm khi khung xem bị ẩn
    g.fillStyle = '#e9e2d1'; g.fillRect(0, 0, W, H); for (const l of [cS, cN, cT]) g.drawImage(l, 0, 0);
    g.fillStyle = '#26201a'; g.font = '600 30px system-ui'; g.fillText(chu, 32, 52);
    const s = atob(c.toDataURL('image/jpeg', .93).split(',')[1]), b = Uint8Array.from(s, x => x.charCodeAt(0));
    await gui('http://127.0.0.1:8899/f?i=' + GHI.i, b); GHI.i++;
  };
  const phat = async (k, giay, chu, he = 1) => { chon(k); for (let n = 0; n < Math.round(giay / dt / he); n++) { t += dt * he; khung(dt * he); await chupKhung(chu); } };
  cuoi = null; for (const d of DAI) d.p = null;
  chon('tho'); for (let n = 0; n < 60; n++) { t += dt; khung(dt); }
  if (window.GHI_DS) { for (const [k, giay] of GHI_DS) await phat(k, giay, TEN[k]); await gui('http://127.0.0.1:8899/xong'); GHI.xong = true; return; }     // chỉ ghi danh sách chọn
  await phat('tho', 1.6, TEN.tho); await phat('thu', 1.2, TEN.thu); await phat('di', 2, TEN.di); await phat('chay', 1.9, TEN.chay); await phat('thu', .5, TEN.thu);
  for (const k of Object.keys(DONG).sort((a, b) => (a === 'nga') - (b === 'nga'))) {     // gục ngã để cuối
    const d = k === 'nga' ? 2.4 : dai_dong(k) - .02, ten_ = DONG[k].ten;
    await phat(k, d, ten_);
    if (['chem', 'bo', 'dam_kiem'].includes(k)) { await phat('tho', .25, ten_); await phat(k, d, ten_ + ' — quay chậm', .35); }
    if (k !== 'nga') await phat('tho', .45, ten_);
  }
  await gui('http://127.0.0.1:8899/xong'); GHI.xong = true;
} catch (e) { GHI.loi = String(e); } })();
