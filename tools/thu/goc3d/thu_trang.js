// Phần chạy trong trang dau_2nguoi.html, do thu_chieu.mjs nạp vào. Không đưa vào game.
(async () => {
  const { CHIEU, CF } = await import('./goc_dau.js'), { T, ve, cam, R } = DAU, { A, B } = T, F = 1 / 60, $ = id => document.getElementById(id);
  DAU.dung = true; DAU.chay = true; $('bang').hidden = true;
  let hat = 1; const gieo = s => hat = s >>> 0; Math.random = () => { hat = hat + 0x6D2B79F5 | 0; let t = Math.imul(hat ^ hat >>> 15, 1 | hat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const nghi = () => new Promise(r => { const m = new MessageChannel(); m.port1.onmessage = r; m.port2.postMessage(0); });
  const bam = (nhom, chu) => [...document.querySelectorAll(`#${nhom} button`)].find(b => b.textContent === chu)?.click();
  const vkCua = ma => { if (!CHIEU[ma]) throw Error(`không có chiêu «${ma}»; đang có: ${Object.keys(CHIEU).join(', ')}`); return CHIEU[ma].tay ? 'tay' : 'kiem'; };
  // đặt hai người: xa = khoảng cách, z = chỗ đứng của A
  const dat = ({ vk = 'kiem', may = 'yen', xa = 4, z = -xa / 2, ve: v = true }) => { bam('cVk', vk === 'tay' ? 'Tay không' : 'Kiếm'); T.vk = vk; T.may = 'yen'; $('lai').click(); A.neo(0, z, 0); B.neo(0, z + xa, Math.PI); T.buoc(0); if (v) for (let i = 0; i < 60; i++) ve(F); T.may = may; };
  const buoc = v => { if (v) ve(F); else { T.mayNghi(B, F); T.buoc(F); } if (!isFinite(A.hz + A.hy + A.y + B.hz + B.hy + B.y)) throw Error('NaN lúc ' + T.t.toFixed(2)); };
  const ra = (f, k) => CHIEU[k] ? T.raChieu(f, k) : T.lenh(f, k);
  // một lượt ra chiêu; luc = [[khung, 'A'|'B', lệnh]]; moi(i) gọi sau mỗi khung; trả số khung tới lúc chiêu xong
  const luot = async (ma, { luc = [], them = 45, moi, ve: v = false, toi = 420 } = {}) => {
    if (!ra(A, ma)) return { loi: 'không ra được chiêu' }; let i = 0, xong = 0; const ho = CHIEU[ma]?.ho;
    for (; i < toi; i++) { for (const [k, ai, l] of luc) if (k === i) ra(T[ai], l); buoc(v); await moi?.(i); if (!A.chieu && !T.dan.length && !xong) xong = i + 1; if (xong && i >= xong + them) break; if (v && i % 10 === 0) await nghi(); }
    return { xong, A: +A.mau.toFixed(1), B: +B.mau.toFixed(1), theB: Math.round(B.the), zA: A.hz, zB: B.hz };
  };
  const tamRa = (ma, vk) => { for (const xa of [4, 3, 2.4, 1.8]) { dat({ vk, xa, ve: false }); if (ra(A, ma)) return xa; } return 0; };

  // phan: 'toc' đo tốc độ, 'co' các tình huống cơ bản, 'ne' và 'lao' dò mốc thoát; chia ra để chạy song song
  const kiem = async (ma, phan) => {
    const C = CHIEU[ma]; if (!C) return { loi: 'không có mã ' + ma + '; có: ' + Object.keys(CHIEU) }; const vk = vkCua(ma), k = [], ghi = (ten, dat_, co) => k.push([dat_ === null ? '--' : dat_ ? 'OK' : 'HỎNG', ten, co]); gieo(1);
    const xa = tamRa(ma, vk); if (!xa) return { loi: 'đứng từ 1,8 tới 4 m đều không ra được chiêu' };
    const thu = async (ten, f) => { try { await f(); } catch (e) { ghi(ten, false, e.message + ' ' + (e.stack || '').split('\n')[1]?.trim()); } };
    let dai = 0, trung = 0; dat({ vk, xa, ve: false }); { const r = await luot(ma); dai = r.xong; trung = 100 - r.B; }
    if (phan === 'co') { await thu('trúng', async () => { ghi('trúng', trung > 0 && dai > 0, `mất ${trung.toFixed(1)} máu, chiêu dài ${(dai / 60).toFixed(2)} s, đứng cách ${xa} m`); });
    await thu('đỡ', async () => { dat({ vk, xa, may: 'do', ve: false }); const r = await luot(ma, { them: 0 }); ghi('đỡ', 100 - r.B < trung && r.xong > 0, `lọt ${(100 - r.B).toFixed(1)} máu, Thế còn ${r.theB}`); });
    for (const [ten, z] of [['mép sân bên phải', CF.xaSan - xa - .2], ['mép sân bên trái', -CF.xaSan + .2]]) await thu(ten, async () => { dat({ vk, xa, z, ve: false }); let xaNhat = 0; await luot(ma, { moi() { xaNhat = Math.max(xaNhat, Math.abs(A.hz), Math.abs(B.hz)); } }); ghi(ten, xaNhat < CF.xaSan + .7, `ra xa nhất ${xaNhat.toFixed(1)}/${CF.xaSan} m`); });
    await thu('địch nằm', async () => { dat({ vk, xa: 1.6, ve: false }); B.mau = 100; T.an(A, B, { mau: 0, the: 0, diem: 'tay', nga: 'tr_van', nang: 1, bay: [3, 3] }, 'nguc', A.n.B.Spine2.getWorldPosition(A.hz === undefined ? null : A.n.g.position.clone())); let i = 0; while (!(B.nam && B.y < .05) && i++ < 200) buoc(); const nam = B.nam, m = B.mau, r = await luot(ma); ghi('địch đang nằm', null, !nam ? 'không dựng được cảnh nằm' : r.loi ? 'không cho ra chiêu' : `trúng mất ${(m - r.B).toFixed(1)} máu`); });
    await thu('đổi vũ khí', async () => { dat({ vk, xa, ve: false }); ra(A, ma); for (let i = 0; i < 20; i++) buoc(true); bam('cVk', vk === 'tay' ? 'Kiếm' : 'Tay không'); for (let i = 0; i < 60; i++) buoc(true); ghi('đổi vũ khí giữa chiêu', !A.chieu, 'chạy tiếp không lỗi'); });
    for (const m of Object.keys(CHIEU)) if (m !== ma) await thu('chiêu ' + m, async () => { const v = vkCua(m), x = tamRa(m, v); dat({ vk: v, xa: x, ve: false }); const r = await luot(m); ghi(`chiêu khác: ${CHIEU[m].ten}`, r.B < 100, `mất ${(100 - r.B).toFixed(1)} máu`); });
    }
    if (phan === 'toc') await thu('tốc độ', async () => { dat({ vk, xa }); const gl = R.getContext(), p = new Uint8Array(4), t = []; let t0; ra(A, ma); for (let i = 0; i < dai + 20; i++) { t0 = performance.now(); ve(F); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); t.push(performance.now() - t0); if (i % 10 === 0) await nghi(); } t.sort((a, b) => a - b); const q = x => t[Math.floor(t.length * x)].toFixed(1); ghi('tốc độ vẽ', +q(.5) < 16, `giữa ${q(.5)} ms, chậm nhất 5% từ ${q(.95)} ms (Chrome ẩn trên máy này)`); });
    if (phan === 'ne' || phan === 'lao') for (const l of phan === 'ne' ? ['ne', 'nhay'] : ['lao']) await thu('né bằng ' + l, async () => {
      const t = [], p = [], doan = t => `bấm trong khoảng ${(t[0] / 60).toFixed(2)}–${(t.at(-1) / 60).toFixed(2)} s, ${t.length}/${Math.ceil(dai / 4)} mốc`;
      for (let i = 0; i < dai; i += 4) { dat({ vk, xa, ve: false }); let dang = 1, m = 100, vo = 0; const r = await luot(ma, { luc: [[i, 'B', l]], them: 5, moi() { if (dang && A.mau < m) vo = 1; dang = !!A.chieu; m = A.mau; } }); if (r.B === 100) t.push(i); if (vo) p.push(i); await nghi(); }
      ghi(`thoát bằng «${l}»`, l === 'ne' ? t.length > 0 : null, t.length ? doan(t) : 'không mốc nào thoát'); if (l === 'lao') ghi('địch lao tới đánh trúng khi đang ra chiêu', null, p.length ? doan(p) : 'không mốc nào');
    });
    return { ten: C.ten, k };
  };

  // máy đấu máy, không vẽ
  const tran = async (vk, so, dau = 0) => {
    const an = T.an, rc = T.raChieu, d = {}, o = m => d[m] ||= { ra: 0, trung: 0, do: 0, pha: 0 }, maCua = C => Object.keys(CHIEU).find(m => CHIEU[m] === C), dai = []; let loi = '', thang = [0, 0, 0];
    T.raChieu = function (f, m) { const r = rc.call(this, f, m); if (r) o(m).ra++; return r; };
    T.an = function (f, k, D, ...x) { const m = maCua(f.chieu?.C) || Object.keys(CHIEU).find(m => Object.values(CHIEU[m]).includes(D)); if (m) o(m)[k.dangDo ? 'do' : 'trung']++; if (k.chieu) o(maCua(k.chieu.C)).pha++; return an.call(this, f, k, D, ...x); };
    try { for (let n = 0; n < so; n++) { gieo(n + dau + 11); dat({ vk, may: 'danh', xa: 3, ve: false }); let i = 0; for (; i < 5400 && !T.het; i++) { T.mayNghi(A, F); buoc(); if (Math.max(Math.abs(A.hz), Math.abs(B.hz)) > CF.xaSan + 1) throw Error('ra ngoài sân'); if (i % 60 === 0) await nghi(); } dai.push(Math.round(i / 60)); thang[!T.het ? 2 : A.mau > B.mau ? 0 : 1]++; } } catch (e) { loi = e.stack; }
    delete T.an; delete T.raChieu; return { loi, dai, thang, d };
  };

  const co = document.createElement('canvas'), x = co.getContext('2d');
  // ảnh ghép; luc như trên. Trả ảnh jpeg dạng data url
  const anh = async (ma, { vk = CHIEU[ma] ? vkCua(ma) : 'kiem', may = 'yen', xa = 4, z, tu = 0, buoc: b = 0, so = 12, cot = 4, rong = 480, luc = [], chu = '' }) => {
    gieo(1); if (!b) { dat({ vk, may, xa, z, ve: false }); const r = await luot(ma, { luc, them: 40 }); if (r.loi) return r; b = Math.max(1, Math.floor(((r.xong || 90) + 40 - tu) / so)); }
    dat({ vk, may, xa, z }); const h = Math.round(rong * innerHeight / innerWidth); co.width = rong * cot; co.height = h * Math.ceil(so / cot); let n = 0;
    const r = await luot(ma, { luc, ve: true, toi: tu + b * so, them: 999, moi(i) { if (i < tu || (i - tu) % b || n >= so) return; const X = n % cot * rong, Y = Math.floor(n / cot) * h; x.drawImage(R.domElement, X, Y, rong, h); x.font = '600 14px "Segoe UI"'; x.fillStyle = '#fff'; x.fillText(`${chu} ${(i / 60).toFixed(2)}s  máu ${Math.round(A.mau)}/${Math.round(B.mau)}`, X + 6, Y + 18); n++; } });
    return { ...r, anh: co.toDataURL('image/jpeg', .88) };
  };
  // video: các đoạn, mỗi khung gửi về lệnh node
  const video = async (ma, { giay = 6 }) => {
    const C = CHIEU[ma], vk = vkCua(ma), W = 960, H = 540; co.width = W; co.height = H; let n = 0; const moc = [];
    const gui = async chu => { x.drawImage(R.domElement, 0, 0, W, H); x.font = '600 22px "Segoe UI"'; x.fillStyle = '#fbf4e2'; x.shadowColor = '#14181c'; x.shadowBlur = 5; x.fillText(chu, 20, 36); x.shadowBlur = 0; const b = await new Promise(r => co.toBlob(r, 'image/jpeg', .9)); await fetch('/_khung?i=' + n++, { method: 'POST', body: b }); };
    gieo(1); const xa = tamRa(ma, vk); for (const [chu, may] of [[C.ten, 'yen'], ['Đỡ', 'do']]) { dat({ vk, may, xa }); for (let i = 0; i < 12; i++) { ve(F); await gui(chu); } await luot(ma, { ve: true, them: 50, moi: () => gui(chu) }); moc.push(n); }
    // tìm một trận máy đấu máy có dùng chiêu sớm rồi mới quay
    let hay = 11; for (let s = 11; s < 41; s++) { gieo(s); dat({ vk, may: 'danh', xa: 3.5, ve: false }); let co_ = 0; for (let i = 0; i < 150 && !co_; i++) { T.mayNghi(A, F); buoc(); co_ = A.chieu?.C === C || B.chieu?.C === C; } if (co_) { hay = s; break; } await nghi(); }
    gieo(hay); dat({ vk, may: 'danh', xa: 3.5 }); for (let i = 0; i < giay * 60 && !(T.het && T.t > 0 && i % 90 === 0); i++) { T.mayNghi(A, F); ve(F); await gui(i < 100 ? 'Máy đấu máy' : ''); } return { khung: n, moc };
  };
  // nút ở màn hiện tại: có tràn hay đè nhau không
  const nut = () => { const kq = []; for (const vk of ['kiem', 'tay']) { dat({ vk, ve: false }); const o = [...document.querySelectorAll('#nut button')].filter(b => b.offsetWidth).map(b => ({ id: b.id, chu: b.textContent, r: b.getBoundingClientRect() })); const loi = o.flatMap((a, i) => [a.r.left < 0 || a.r.right > innerWidth || a.r.bottom > innerHeight ? a.chu + ' tràn màn' : '', o[i + 1] && a.r.right > o[i + 1].r.left + .5 && a.r.bottom > o[i + 1].r.top ? a.chu + ' đè ' + o[i + 1].chu : '']).filter(Boolean); kq.push({ vk, loi, nut: o.map(a => ({ id: a.id, chu: a.chu, x: a.r.x + a.r.width / 2, y: a.r.y + a.r.height / 2 })) }); } return kq; };
  window.THU = { kiem, tran, anh, video, nut, dat, luot, tamRa, ma: Object.keys(CHIEU), vkCua, dangRa: () => Object.keys(CHIEU).find(m => CHIEU[m] === A.chieu?.C) || null }; return THU.ma;
})()
