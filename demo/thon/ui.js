/* Giao diện lát cắt thôn Thanh Hà (luật ở thon.js). */
(function () {
  const G = window, TL = window.TL, D = TL.D, KHOA = 'thon_lc11';
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const el = { tren: $('#tren'), canh: $('#canh'), bang: $('#bang'), hop: $('#hop') };
  let o = null;   // nơi đang đứng (null: bản đồ)
  const anh = id => { const a = D.anh[id]; return a ? (a.startsWith('dd/') ? `anh_nen/${a}.webp` : `thon/${a}.webp`) : ''; };
  // chân dung (lớp See-through, tools/anh/ghep_thu/xuat_thon.py) ; nền trắng xám trơn để mắt tập trung vào người
  const hinh = id => D.nguoi[id] ? `thon/cd/${id}.webp` : '';
  const chanDung = id => `<span class="cd"><img src="${hinh(id)}" alt="" loading="lazy"></span>`;
  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(TL.T)); } catch (e) { } };
  const doc = () => { try { const t = JSON.parse(localStorage.getItem(KHOA)); return t && t.v === 11 ? t : null; } catch (e) { return null; } };
  const nut = (html, fn, opt) => { const b = document.createElement('button'); b.innerHTML = html; b.onclick = fn; Object.assign(b, opt || {}); return b; };

  // ---------- hộp thoại ----------
  function hop(ve) { el.hop.innerHTML = ''; el.hop.classList.remove('an'); const k = document.createElement('div'); k.className = 'khung'; el.hop.appendChild(k); ve(k); const b = k.querySelector('.tiep') || k.querySelector('.nut button:not(:disabled)'); if (b) b.focus(); }
  const dong = () => el.hop.classList.add('an');
  function veLoi(k, ten, line) {
    const [ai, loi] = line || ['', ''], p = D.nguoi[ai], h = ai && hinh(ai);
    k.innerHTML = `<h3>${esc(ten)}</h3><div class="loi">${h ? chanDung(ai) : ''}<div>${p || ai === '_ban' ? `<b>${p ? esc(p.ten) : 'Bạn'}</b>` : ''}<p class="${ai ? '' : 'dan'}">${esc(loi)}</p></div></div>`;
  }
  // chiếu từng câu; câu cuối kèm duoi(k) (lựa chọn / thay đổi), không có duoi thì bấm là xong
  function thoai(ten, lines, duoi, xong) {
    let i = 0; lines = lines.length ? lines : [['', '…']];
    const buoc = () => hop(k => {
      veLoi(k, ten, lines[i]); const cuoi = i === lines.length - 1;
      if (cuoi && duoi) return duoi(k);
      const n = document.createElement('div'); n.className = 'nut';
      n.appendChild(nut(cuoi ? 'Xong' : `Tiếp (${i + 1}/${lines.length})`, () => { if (cuoi) { dong(); xong && xong(); } else { i++; buoc(); } }, { className: 'tiep' }));
      k.appendChild(n);
    });
    buoc();
  }
  const veDoi = (k, doi) => { if (!doi || !doi.length) return; const d = document.createElement('div'); d.className = 'doi'; d.innerHTML = doi.map(x => `<span>${esc(x)}</span>`).join(''); k.appendChild(d); };
  // trận đã tính xong, ở đây phát lại từng nhịp: thanh Thế to, khí huyết nhỏ
  // đấu tay: mở trang trận (cổng 8813) trong khung, chờ nó báo kết quả về
  const TRAN_TAY = 'http://localhost:8813';
  function dauTay(o, v) {
    const s = TL.soTran(v.tran), lop = document.createElement('div'); lop.id = 'tran_tay';
    lop.innerHTML = `<p>Đang tải trận… Nếu trống, cần bật máy chủ «tran3d» (cổng 8813).</p><iframe src="${TRAN_TAY}/tran_vo_hiep.html?dau&a=quyen&tap=${v.tap ? 1 : 0}&mau=${v.tap ? 1 : s.mau}&luc=${s.luc}&giap=${s.giap * (v.tay > 1 ? .55 : 1)}&maud=${v.tay > 1 ? .65 : 1}&ten=${encodeURIComponent(v.tran.ten)}&n=${v.tay}" allow="fullscreen"></iframe>`;
    lop.querySelector('iframe').onload = e => e.target.focus();           // để WASD / Q E R vào trận ngay
    const nghe = e => {
      if (e.origin !== TRAN_TAY || !e.data || e.data.kieu !== 'dau_tay') return;
      dong_(); TL.datKqTay({ thang: !!e.data.thang, mau: Math.max(0, Math.min(1, +e.data.mau || 0)) }); sau(TL.lamViec(o, v.id));
    };
    const dong_ = () => { removeEventListener('message', nghe); lop.remove(); };
    lop.appendChild(nut('Bỏ, không đấu', dong_));
    addEventListener('message', nghe); document.body.appendChild(lop); lop.querySelector('iframe').focus();
  }
  function veTran(kq, xong) {
    if (kq.tay) return hop(k => {
      k.innerHTML = `<h3>${kq.win ? 'Thắng' : 'Thua'} · ${esc(kq.dich.ten)}</h3>${kq.doi && kq.doi.length ? `<p><b>Thực chiến:</b> ${kq.doi.map(esc).join(' · ')}</p>` : ''}`;
      const n = document.createElement('div'); n.className = 'nut'; n.appendChild(nut('Tiếp', () => { dong(); xong(); }, { className: 'tiep' })); k.appendChild(n);
    });
    hop(k => {
      const ds = kq.nhip.filter(n => n.ghi);
      const ben = (id, ten) => `<div class="mot_ben" id="${id}"><b>${esc(ten)}</b><span class="nhan">Thế <i class="so_the"></i></span><span class="thanh the_t"><i></i></span><span class="nhan">Khí huyết <i class="so_hp"></i></span><span class="thanh"><i></i></span></div>`;
      k.innerHTML = `<h3>Đấu với ${esc(kq.dich.ten)}</h3><div class="hai">${ben('b_ta', 'Bạn')}${ben('b_dich', kq.dich.ten)}</div><ul class="tran nhip"></ul><div class="cuoi"></div>`;
      const ul = k.querySelector('.nhip'), cuoi = k.querySelector('.cuoi');
      const dat = (id, the, hp, max, vo) => { const b = k.querySelector('#' + id), [t, h] = b.querySelectorAll('.thanh i'); t.style.width = the + '%'; h.style.width = Math.round(100 * hp / max) + '%'; b.querySelector('.so_the').textContent = vo ? 'VỠ' : the + '%'; b.querySelector('.so_hp').textContent = hp + '/' + max; b.classList.toggle('vo', !!vo); };
      dat('b_ta', kq.theDau, kq.ta.hp0, kq.ta.hpMax); dat('b_dich', kq.theDau, kq.dich.hpMax, kq.dich.hpMax);
      let i = 0, hen = 0;
      const mot = () => {
        const n = ds[i++], li = document.createElement('li'); li.textContent = n.ghi; if (n.vo) li.className = 'vo'; else if (n.dmg && !n.do && kq.theDo) li.className = 'trung'; ul.appendChild(li); ul.scrollTop = ul.scrollHeight;
        dat('b_ta', n.theTa, n.hpTa, kq.ta.hpMax, n.vo === 'ta'); dat('b_dich', n.theDich, n.hpDich, kq.dich.hpMax, n.vo === 'dich');
      };
      const het = () => {
        clearInterval(hen); while (i < ds.length) mot();
        cuoi.innerHTML = `<h3>${kq.win ? 'Thắng' : 'Thua'} · ${String(kq.giay).replace('.', ',')} giây</h3>${kq.doi && kq.doi.length ? `<p><b>Thực chiến:</b> ${kq.doi.map(esc).join(' · ')}</p>` : ''}`;
        const n = document.createElement('div'); n.className = 'nut'; n.appendChild(nut('Tiếp', () => { dong(); xong(); }, { className: 'tiep' })); cuoi.appendChild(n);
      };
      cuoi.appendChild(nut('Tua hết', het));
      hen = setInterval(() => { if (!ul.isConnected) return clearInterval(hen); if (i < ds.length) mot(); else het(); }, 550);
    });
  }
  // kết quả một hành động → trận (nếu có) → lời → thay đổi → sổ sáng → chuyện tự tìm đến
  function sau(r) {
    if (!r) return ve();
    luu();
    const loi = () => {
      const co = r.lines && r.lines.length;
      if (!co && !(r.doi && r.doi.length)) return tiepTheo();
      thoai(r.ten, co ? r.lines : [['', r.ten + '.']], k => { veDoi(k, r.doi); const n = document.createElement('div'); n.className = 'nut'; n.appendChild(nut('Xong', () => { dong(); tiepTheo(); }, { className: 'tiep' })); k.appendChild(n); });
    };
    ve();
    if (!r.tran) return loi();
    // có trận: câu bạn nói hiện trước, rồi mới đánh
    if (r.lines && r.lines[0] && r.lines[0][0] === '_ban') {
      const dau = r.lines[0]; r.lines = r.lines.slice(1);
      thoai(r.ten, [dau], null, () => veTran(r.tran, loi));
    } else veTran(r.tran, loi);
  }
  function tiepTheo() {
    const T = TL.T;
    if (T.mp) return mpTiep();
    if (T.chet || T.het) return ketThuc();
    if (T.so) {
      const s = T.so; T.so = null; luu(); o = null; ve();
      return thoai(`Sáng ngày ${s.ngay}`, [['', `Trong chum còn ${s.gao} đấu gạo.${s.gao < 2 ? ' Phải lo ngay.' : ''}`]].concat(s.tin.map(x => ['', x])), null, tiepTheo);
    }
    ve();
    if (T.cho === 'dem') return dem();
    if (T.cho === 'cong') return cong();
    if (T.cho === 'gay') return gay();
    if (T.cho === 'dot') return dot();
    if (T.cho === 'khach') return khach();
    if (T.cho) return suKien(T.cho);
  }
  function suKien(id) {
    const c = TL.canhSK(id), den = TL.T.cho === id, mp = !!TL.T.mp;
    thoai((mp ? 'Mô phỏng · ' : '') + c.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      c.chon.forEach(x => n.appendChild(nut(`${esc(x.ten)}${!x.mo ? `<small>cần: ${esc(x.can)}</small>` : x.tran ? `<small>${esc(x.tran)}</small>` : x.can ? `<small>${esc(x.can)}</small>` : ''}`, () => { dong(); if (mp) TL.boQua(id); sau(TL.chonSK(id, x.i)); }, { disabled: !x.mo })));
      if (!den) n.appendChild(nut(mp ? 'Bỏ qua chuyện này' : 'Để sau', () => { dong(); if (mp) { TL.boQua(id, true); mpTiep(); } else ve(); }));
      k.appendChild(n);
    });
  }
  function dem() {
    const c = TL.canhDem();
    thoai(D.dem.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      c.chon.forEach(x => n.appendChild(nut(`Giữ: ${esc(x.ten)}<small>${x.nguoi ? (x.nguoi.length ? 'đã có: ' + esc(x.nguoi.join(', ')) : 'chưa có ai') + ' · ' : 'không biết ai sẽ ở đó · '}nếu vào trận: ${esc(x.tran)}</small>`, () => { dong(); sau(TL.chonDem(x.vi)); })));
      k.appendChild(n);
    });
  }
  function gay() {
    const c = TL.canhGay();
    thoai((TL.T.mp ? 'Mô phỏng · ' : '') + c.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      c.chon.forEach(x => n.appendChild(nut(`${esc(x.ten)}<small>${esc(x.ghi)}</small>`, () => { dong(); sau(TL.chonGay(x.k)); }, { disabled: !x.mo })));
      k.appendChild(n);
    });
  }
  // người tự tìm đến
  function khach() {
    const c = G.SONG.canhKhach(), mp = !!TL.T.mp;
    thoai((mp ? 'Mô phỏng · ' : '') + c.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      c.chon.forEach(x => n.appendChild(nut(`${esc(x.ten)}${x.ghi ? `<small>${esc(x.ghi)}</small>` : ''}`, () => { dong(); sau(G.SONG.chonKhach(x.k)); }, { disabled: !x.mo, id: 'kh_' + x.k })));
      k.appendChild(n);
    });
  }
  function trai() {
    const c = TL.canhTrai(), mp = !!TL.T.mp;
    thoai((mp ? 'Mô phỏng · ' : '') + c.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      n.appendChild(nut(`Lên trại ngay<small>${esc(c.tran)}</small>`, () => { dong(); sau(TL.danhTrai()); }, { id: 'nut_trai_di' }));
      n.appendChild(nut(mp ? 'Chưa đi' : 'Để sau', () => { dong(); if (mp) { TL.boQua('trai'); mpTiep(); } else ve(); }));
      k.appendChild(n);
    });
  }
  function dot() {
    const c = TIN.canhDot();
    thoai(c.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      c.chon.forEach(x => n.appendChild(nut(`${esc(x.ten)}${x.ghi ? `<small>${esc(x.ghi)}</small>` : ''}`, () => { dong(); sau(TIN.chonDot(x.k)); }, { disabled: !x.mo, id: 'dn_' + x.k })));
      k.appendChild(n);
    });
  }
  function cong() {
    const c = TL.canhCong();
    thoai((TL.T.mp ? 'Mô phỏng · ' : '') + D.cong.ten, c.lines, k => {
      const n = document.createElement('div'); n.className = 'nut';
      c.chon.forEach(x => n.appendChild(nut(`${esc(x.ten)}<small>${esc(x.ghi)}</small>`, () => { dong(); sau(TL.chonCong(x.vi)); }, { disabled: !x.mo })));
      k.appendChild(n);
    });
  }
  function ketThuc() {
    el.bang.classList.add('an'); dong(); el.tren.innerHTML = '';
    const T = TL.T, chonDi = T.het && !T.het.roi;
    el.canh.innerHTML = `<div class="dau"><div class="khung"><h1>${T.chet ? 'Hết ván' : T.het.ket === 'trai' ? 'Phá trại' : 'Qua đêm công'}</h1>${TL.tongKet().map(s => `<p>${esc(s)}</p>`).join('')}<p class="mo">${chonDi ? 'Ở thôn không còn ai dạy được gì thêm. Muốn đi tiếp phải lên Trấn. Đi thế nào?' : `Ngày ${T.ngay}.`}</p><div class="nut"></div></div></div>`;
    const n = el.canh.querySelector('.nut');
    if (chonDi) { luu(); TL.dsRoi().forEach(x => n.append(nut(`${esc(x.ten)}<small> ${esc(x.ghi)}</small>`, () => { TL.chonRoi(x.k); ketThuc(); }, { disabled: !x.mo }))); }
    else { n.append(nut('Ván mới', batDau)); try { localStorage.removeItem(KHOA); } catch (e) { } }
  }

  // ---------- mô phỏng ----------
  const tinh = () => TL.T.tc.chinh.map(k => window.TCG.ten[k]).join(', ');
  const dongBC = x => `<li><b>N${x.n} ${TL.CF.buoi[x.b]} · ${esc(x.ten)}</b>${x.chon ? ': ' + esc(x.chon) : ''}${x.kq ? ` — ${esc(x.kq)}` : ''}${x.vi ? `<br><i class="ly">vì ${esc(x.vi)}</i>` : ''}${x.doi ? `<br><span class="mo">${esc(x.doi)}</span>` : ''}</li>`;
  const dsBC = ds => ds.length ? `<ul class="tran">${ds.map(dongBC).join('')}</ul>` : '<p class="mo">Không có biến cố nào.</p>';
  function hoiMP() {
    const cu = TL.T.mp_cai || { huong: [], ranh: { yeu: 1, bac: 1, hai: 1 }, dung: 0 };
    let hs = cu.huong.slice(); const ranh = Object.assign({}, cu.ranh); let dung = cu.dung;
    const ve1 = () => hop(k => {
      k.innerHTML = `<h3>Sổ thiên cơ</h3><p>Chạy trước tối đa ${TL.CF.mp_sau[TL.T.nac]} ngày trên một bản sao. Trong đó bạn tự sống, tự quyết theo tính cách (${esc(tinh())}), hướng và lằn ranh đã đặt. Tỉnh lại ở đúng lúc này, giữ những điều đã biết và chọn <b>một</b> phần thưởng. Chết trong đó không mất thưởng. Đi càng xa, vận càng xấu.</p><p class="mo">Giá ${TL.giaMP()} bạc · mỗi ngày một lần.</p><h4>Hướng (tối đa ba, bấm trước là hướng chính)</h4><div class="nut tt h"></div><h4>Lằn ranh</h4><div class="nut tt r"></div>`;
      const h = k.querySelector('.h'), r = k.querySelector('.r');
      Object.entries(TL.HUONG).filter(([id]) => id !== 'tu_luyen' || TL.T.tp).forEach(([id, x]) => { const i = hs.indexOf(id); h.appendChild(nut(`${i < 0 ? '○' : '①②③'[i]} ${esc(x.ten)}`, () => { if (i >= 0) hs.splice(i, 1); else if (hs.length < 3) hs.push(id); ve1(); }, { className: i < 0 ? '' : 'bat', id: 'mp_h_' + id, disabled: i < 0 && hs.length >= 3 })); });
      Object.entries(TL.RANH).forEach(([id, ten]) => r.appendChild(nut(`${ranh[id] ? '☑' : '☐'} ${esc(ten)}`, () => { ranh[id] = ranh[id] ? 0 : 1; ve1(); }, { className: ranh[id] ? 'bat' : '', id: 'mp_r_' + id })));
      r.appendChild(nut(`${dung ? '☑' : '☐'} Dừng ở việc lớn để tôi chọn<small>chuyện riêng, việc mạch chính, đêm lâu la, đêm công, đánh trại</small>`, () => { dung = dung ? 0 : 1; ve1(); }, { className: dung ? 'bat' : '', id: 'mp_dung' }));
      const n = document.createElement('div'); n.className = 'nut';
      n.appendChild(nut(hs.length ? 'Bắt đầu mô phỏng' : 'Chọn ít nhất một hướng', () => { dong(); if (TL.moMP(hs, { ranh, dung })) { luu(); o = null; mpTiep(); } }, { disabled: !hs.length, id: 'mp_go' }));
      if (window.TIN && TIN.coN0 && TIN.coN0()) n.appendChild(nut('Dò trại<small>không chạy cả thế giới: chỉ nhìn Hắc Phong Trại, không để lại dấu, không đánh động</small>', () => { dong(); hoiDo(); }, { id: 'mp_do' }));
      n.appendChild(nut('Thôi', dong)); k.appendChild(n);
    });
    ve1();
  }
  function hoiDo() {
    let hs = [];
    const ve1 = () => hop(k => {
      k.innerHTML = `<h3>Dò trại</h3><p>Một bản sao cách ly của Hắc Phong Trại, nhìn được ${TL.CF.mp_sau[TL.T.nac]} ngày tới. Sai trong đó không sao, không đổi cảnh giác ngoài đời. Chọn tới ba điều cần dò. Mô phỏng không cho tiếng hiệu, người gác hay chỗ cất tâm pháp: phải tới tận nơi.</p><div class="h"></div>`;
      const h = k.querySelector('.h');
      TIN.dsDo().forEach(x => { const i = hs.indexOf(x.k); h.appendChild(nut(`${i < 0 ? '○' : '①②③'[i]} ${esc(x.ten)}<small>${esc(x.ghi)}</small>`, () => { if (i >= 0) hs.splice(i, 1); else if (hs.length < 3) hs.push(x.k); ve1(); }, { className: i < 0 ? '' : 'bat', id: 'do_' + x.k })); });
      const n = document.createElement('div'); n.className = 'nut';
      n.appendChild(nut(hs.length ? `Dò · ${TL.giaMP()} bạc` : 'Chọn ít nhất một điều', () => { dong(); sau(TIN.doTrai(hs)); }, { disabled: !hs.length, id: 'do_go' }));
      n.appendChild(nut('Thôi', dong)); k.appendChild(n);
    });
    ve1();
  }
  function mpTiep() {
    const T0 = TL.T, moc = T0.nhat.length, r = TL.chayMP(); luu();
    const moi = TL.T.nhat.slice(moc);
    veMP();
    const tiep = () => { if (r.loai === 'het') return ketMP(); if (r.id === 'dem') return dem(); if (r.id === 'cong') return cong(); if (r.id === 'gay') return gay(); if (r.id === 'khach') return khach(); if (r.id === 'trai') return trai(); suKien(r.id); };
    if (!moi.length) return tiep();
    hop(k => {
      k.innerHTML = `<h3>Mô phỏng · những ngày trôi qua</h3><ul class="tran">${moi.slice(-14).map(s => `<li>${esc(s)}</li>`).join('')}</ul>${moi.length > 14 ? `<p class="mo">…và ${moi.length - 14} việc trước đó.</p>` : ''}`;
      const n = document.createElement('div'); n.className = 'nut'; n.appendChild(nut('Tiếp', () => { dong(); tiep(); }, { className: 'tiep' })); k.appendChild(n);
    });
  }
  function veMP() {
    const T = TL.T, m = T.mp;
    el.tren.className = 'mp';
    el.tren.innerHTML = `<b>MÔ PHỎNG · ngày ${T.ngay} (xem tới ngày ${m.tu + m.sau})</b><span>${esc(window.CG.ten(T.nac))}</span><span>Khí huyết ${Math.round(T.hp * 100)}%</span><span>${T.bac} bạc · ${T.gao} gạo</span><span class="day"></span>`;
    el.tren.append(nut('Tỉnh lại ngay', () => { dong(); ketMP(); }));
    el.canh.innerHTML = `<div class="nen mo_ao" style="background-image:url(thon/art/ban_do.webp)"></div>`;
  }
  function ketMP() {
    const r = TL.ketMP(); veMP();
    hop(k => {
      k.innerHTML = `<h3>Tỉnh lại</h3><p>${r.chet ? `<b>Bạn đã chết trong đó:</b> ${esc(r.chet)}` : `Bạn đã sống thêm ${r.so_ngay} ngày trong đó.`}</p>${r.dem ? `<p class="mo">Số buổi đã dùng: ${esc(r.dem)}</p>` : ''}<h4>Biến cố</h4>${dsBC(r.bc)}<p class="mo">Tất cả được chép vào Sổ thiên cơ. ${r.thuong.length ? 'Chọn một thứ mang về:' : 'Không mang được gì khác về.'}</p>`;
      const n = document.createElement('div'); n.className = 'nut';
      const nhan = key => { dong(); TL.nhanMP(key); el.tren.className = ''; o = null; luu(); ve(); veSo(); };
      r.thuong.forEach(x => n.appendChild(nut(`${esc(x.ten)}<small>${esc(x.ghi)}</small>`, () => nhan(x.k), { disabled: x.k === 'khong' })));
      if (!r.thuong.some(x => x.k !== 'khong')) n.appendChild(nut('Tỉnh lại', () => nhan(null), { className: 'tiep' }));
      k.appendChild(n);
    });
    el.hop.querySelector('.khung').scrollTop = 0;
  }
  function veSo() {
    const T = TL.T, ds = TL.lich(), cu = TL.lichCu();
    const gap = (ten, than, mo) => `<details${mo ? ' open' : ''}><summary>${ten}</summary>${than}</details>`;
    hop(k => {
      k.innerHTML = `<h3>Sổ thiên cơ</h3>${T.biet.cong ? `<p><b>${TL.ngayCong() > T.ngay ? `Còn ${TL.ngayCong() - T.ngay} đêm nữa trại xuống.` : 'Đêm nay trại xuống.'}</b></p>` : '<p class="mo">Chưa rõ bao giờ trại xuống.</p>'}<h4>Sắp tới</h4><ul class="tran">${ds.map(x => `<li><b>Ngày ${x.n}</b>${x.n === T.ngay ? ' (hôm nay)' : ''} · ${x.chac ? 'biết chắc' : 'nghe đồn'} · ${x.nguy ? '⚠ ' : ''}${esc(x.ten)}${x.moi ? ' <span class="moi">mới</span>' : ''}</li>`).join('') || '<li>Chưa biết gì. Hỏi người quen, ngồi quán, ngồi miếu, hoặc chạy mô phỏng.</li>'}</ul>`
        + (TL.dsThu().length ? `<h4>Kẻ đang nhắm bạn</h4><ul class="tran">${TL.dsThu().map(x => `<li><b>${esc(x.ten)}</b>${x.dot ? ` · đã ra tay ${x.dot} lần` : ''}${x.giam ? ' · đang bị giam' : ''}${x.vi ? `<br><span class="mo">Mầm chuyện: ${esc(x.vi)}</span>` : ''}</li>`).join('')}</ul>` : '')
        + (cu.length ? gap(`Điều đã biết nay đã qua (${cu.length})`, `<ul class="tran">${cu.map(x => `<li>N${x.n} · ${esc(x.ten)}${x.kq ? ` — <span class="mo">${esc(x.kq)}</span>` : ''}</li>`).join('')}</ul>`) : '')
        + (window.TIN ? TIN.html() : '')
        + gap(`Biến cố ngoài đời (${T.bc.length})`, dsBC(T.bc.slice().reverse()))
        + `<h4>Những lần mô phỏng (${T.so_mp.length})</h4>` + (T.so_mp.map((m, i) => gap(`Lúc ngày ${m.ngay} · ${esc(m.huong)} · ${m.so_ngay} ngày${m.chet ? ' · chết trong đó' : ''}`, `${m.chet ? `<p class="vi">${esc(m.chet)}</p>` : ''}${m.dem ? `<p class="mo">Số buổi: ${esc(m.dem)}</p>` : ''}${m.thuong ? `<p class="mo">Mang về: ${esc(m.thuong)}</p>` : ''}${dsBC(m.bc)}`, i === 0)).join('') || '<p class="mo">Chưa lần nào.</p>');
      const n = document.createElement('div'); n.className = 'nut'; n.appendChild(nut('Đóng', dong, { className: 'tiep' })); k.appendChild(n);
    });
    el.hop.querySelector('.khung').scrollTop = 0;
  }

  // ---------- danh sách nhân vật (tạm thay cho hình đứng trong cảnh) ----------
  let caThon = false;
  function theNv(id, noiDang) {
    const p = D.nguoi[id], day = !!o && noiDang === o, mat = TL.T.mat[id];
    const phu = mat === 'chet' ? 'đã chết' : mat === 'di' ? 'không còn ở thôn' : mat === 'troi' ? 'bị trói giam' : noiDang ? `${TL.tenTang(id)}${TL.D.npc.hanh[TL.hanhCua(id)].ten ? ' · ' + TL.D.npc.hanh[TL.hanhCua(id)].ten : ''}${mat ? ' · bị thương' : TL.coSap(id) ? ' · sạp bị lật' : TL.om(id) ? ' · đang nằm nhà' : ''}${TL.T.nk[id] && TL.T.nk[id].doi ? ' · đang đói' : ''}${TL.T.da_noi[id] ? '' : ' · …'}` : 'không rõ đang ở đâu';
    const b = nut(`${chanDung(id)}<b>${esc(p.ten)}</b><small>${esc(phu)}</small><small>${esc(noiDang ? D.noi[noiDang].ten : p.ho)}</small>`, () => { if (day) { el.bang.classList.add('an'); noi(id); } else if (noiDang) { el.bang.classList.add('an'); o = noiDang; ve(); } }, { className: 'the' + (day ? ' day_' : ''), title: p.ta + (day ? '\nBấm để trò chuyện' : noiDang ? '\nBấm để đi tới ' + D.noi[noiDang].ten : ''), disabled: !noiDang });
    b.dataset.ai = id; return b;
  }
  function veDsNv() {
    const T = TL.T, dang = {};
    Object.keys(D.noi).forEach(n => TL.nguoiO(n).forEach(i => { dang[i] = n; }));
    el.bang.classList.remove('an'); el.bang.innerHTML = '<div class="dong"></div><h2>Nhân vật</h2>';
    el.bang.querySelector('.dong').append(nut('← Đóng', () => el.bang.classList.add('an')), nut(caThon ? 'Chỉ người đang thấy' : 'Xem cả thôn (để duyệt chân dung)', () => { caThon = !caThon; veDsNv(); }, { id: 'nv_ca' }));
    const nhom = (ten, ds) => { if (!ds.length) return; el.bang.insertAdjacentHTML('beforeend', `<h3>${esc(ten)} (${ds.length})</h3>`); const l = document.createElement('div'); l.className = 'dsnv'; ds.forEach(i => l.append(theNv(i, dang[i]))); el.bang.append(l); };
    const tat = Object.keys(D.nguoi), day = o ? TL.nguoiO(o) : [];
    if (o) nhom(`Ở đây: ${D.noi[o].ten} · bấm để trò chuyện`, day);
    nhom(o ? 'Nơi khác trong thôn · bấm để đi tới' : 'Đang ở trong thôn · bấm để đi tới', tat.filter(i => dang[i] && !day.includes(i)));
    nhom('Vắng mặt', tat.filter(i => !dang[i] && (caThon || T.hc[i] || T.mat[i])));
    el.bang.scrollTop = 0;
  }

  // ---------- màn chính ----------
  function veTren() {
    const T = TL.T;
    el.tren.innerHTML = `<b>Ngày ${T.ngay} · ${TL.CF.buoi[T.buoi]}</b><span>${TL.TEN_GD[TL.gd()]}</span>${T.biet.cong ? `<b class="dem">${TL.ngayCong() > T.ngay ? `còn ${TL.ngayCong() - T.ngay} đêm` : 'đêm nay'}</b>` : ''}<span>${esc(window.CG.ten(T.nac))}</span><span>Khí huyết <span class="thanh"><i style="width:${Math.round(T.hp * 100)}%"></i></span> ${Math.round(T.hp * 100)}%</span><span>${T.bac} bạc</span><span>${T.gao} đấu gạo</span><span title="Gạo còn bán ở chợ">chợ: ${T.kho} đấu · ${TL.nb.giaGao()} bạc</span><span class="day"></span>`;
    el.tren.className = '';
    const ly = TL.khongMP();
    el.tren.append(nut(`Mô phỏng · ${TL.giaMP()} bạc`, hoiMP, { disabled: !!ly, title: ly, id: 'nut_mp' }), nut(`Sổ thiên cơ (${TL.lich().length})`, veSo, { id: 'nut_lich' }), nut('Nhân vật', veDsNv, { id: 'nut_nv' }), nut('Bản thân', veBang), nut(T.buoi === 4 ? 'Đi ngủ' : 'Đợi hết buổi', () => { if (TL.cho()) { luu(); o = null; tiepTheo(); } }, { id: 'nut_cho' }));
    if (T.buoi === 3) el.tren.append(nut('Đi ngủ sớm', () => { if (TL.ngu()) { luu(); o = null; tiepTheo(); } }, { id: 'nut_ngu' }));
  }
  function veMap() {
    const T = TL.T;
    el.canh.innerHTML = `<div class="nen" style="background-image:url(thon/art/ban_do.webp)"></div><div class="map"></div>`;
    const m = el.canh.querySelector('.map');
    Object.entries(D.o).forEach(([id, [x, y]]) => {
      const sk = TL.dangMo(id).length, ng = TL.nguoiO(id), nguy = (D.noi[id].loai === 'ngoai' && T.lung.some(a => T.ngay >= a && T.ngay < a + D.lung.dai)) || !!TL.canhUC(id);
      const b = nut(`${esc(D.noi[id].ten)}<small>${ng.length ? ng.slice(0, 2).map(i => esc(D.nguoi[i].ten)).join(', ') + (ng.length > 2 ? ` +${ng.length - 2}` : '') : 'vắng'}</small>${sk ? '<span class="moc">!</span>' : nguy ? '<span class="moc vang">⚠</span>' : ''}`, () => { o = id; ve(); }, { className: 'cho' + (D.noi[id].loai === 'ngoai' ? ' ngoai' : '') });
      b.style.left = `clamp(48px, ${x}%, calc(100% - 52px))`; b.style.top = y + '%'; b.dataset.noi = id; m.appendChild(b);
    });
  }
  function veNoi() {
    el.canh.innerHTML = `<div class="nen" style="background-image:url(${anh(o)})"></div><div class="ben"></div>`;
    const ben = el.canh.querySelector('.ben');
    ben.appendChild(nut('← Bản đồ thôn', () => { o = null; ve(); }));
    ben.appendChild(nut(`👥 Người ở đây (${TL.nguoiO(o).length})<small>${esc(TL.nguoiO(o).map(i => D.nguoi[i].ten).join(', ') || 'vắng')}</small>`, veDsNv, { id: 'nut_nguoi' }));
    ben.insertAdjacentHTML('beforeend', `<h2>${esc(D.noi[o].ten)}</h2>${TL.moTaNguy(o) ? `<p class="vi">⚠ ${esc(TL.moTaNguy(o))}</p>` : ''}`);
    if (TL.canhUC(o)) { const m = TL.moTaCanh(); ben.insertAdjacentHTML('beforeend', `<p class="vi"><b>${esc(m.ten)}</b></p>`); ben.append(nut(`Can: nói phải trái<small>${esc(m.noi)} · không tốn buổi</small>`, () => sau(TL.canThiep('noi')), { className: 'sk', id: 'nut_can' }), nut(`Can: ra tay<small>${esc(m.danh)}</small>`, () => sau(TL.canThiep('danh')), { className: 'sk' })); }
    const cg = G.SONG.canhGiao(o);
    if (cg) { ben.insertAdjacentHTML('beforeend', `<p class="giao">${esc(cg.loi)}</p>`); ben.append(nut(`${esc(cg.nut)}<small>không tốn buổi</small>`, () => sau(G.SONG.chenVao(o)), { id: 'nut_giao' })); }
    TL.nguoiO(o).forEach(id => ben.append(nut(`👤 ${esc(D.nguoi[id].ten)}<small>${esc(TL.tenTang(id))}${TL.chuoiCua(id) ? ' · ❖ có chuyện riêng' : ''}</small>`, () => noi(id), { className: 'ng', id: 'ng_' + id })));
    const tr = o === D.trai.noi && TL.canhTrai();
    if (tr) ben.append(nut(`⚔ ${esc(tr.ten)}<small>${tr.ok ? esc(tr.tran) : tr.ds.map(z => (z.ok ? '✔ ' : '✘ ') + esc(z.t)).join(' · ')}</small>`, trai, { className: 'sk', id: 'nut_trai', disabled: !tr.ok }));
    TL.nguoiO(o).filter(TL.coSap).forEach(id => ben.append(nut(`Giúp ${esc(D.nguoi[id].ten)} dựng lại ${esc(D.npc.sap[id])}<small>${TL.CF.npc_dung} bạc · không tốn buổi</small>`, () => sau(TL.dungSap(id)), { disabled: TL.T.bac < TL.CF.npc_dung })));
    TL.dangMo(o).forEach(id => { const b = nut(`❗ ${esc(D.sk[id].ten)}<small>${esc(D.sk[id].the)}</small>`, () => suKien(id), { className: 'sk' }); b.dataset.sk = id; ben.appendChild(b); });
    TL.dsViec(o).forEach(v => {
      const ly = TL.khongLam(o, v), b = nut(`${esc(v.ten)}<small>${esc(TL.moTaViec(v))}${ly ? ` <span class="vi">(${esc(ly)})</span>` : ''}</small>`, () => sau(TL.lamViec(o, v.id)), { disabled: !!ly });
      b.dataset.viec = v.id; ben.appendChild(b);
      if (v.tay) ben.appendChild(nut(`Tự tay đấu<small>điều khiển trận: ${v.tay > 1 ? v.tay + ' ' : ''}${esc(v.tran.ten)}</small>`, () => dauTay(o, v), { disabled: !!ly, className: 'tay' }));
    });
    if (!TL.dsViec(o).length && !TL.dangMo(o).length) ben.insertAdjacentHTML('beforeend', '<p class="mo">Ở đây chỉ có người để chuyện trò.</p>');
  }
  // bảng một người: thân sơ, chuyện riêng, các cách tương tác
  function noi(id) {
    const T = TL.T, p = D.nguoi[id], c = TL.chuoiCua(id), hc = Math.round(T.hc[id] || 0);
    hop(k => {
      k.innerHTML = `<h3>${esc(p.ten)} <small class="mo">${esc(p.ho)}</small></h3><div class="loi nguoi">${chanDung(id)}<div><p class="mo">${esc(p.ta)}<br>Gốc gác: ${esc(TL.anBiet(id) || '… (người ở đây không kể chuyện cũ với người chưa thân)')}<br>Tính nết: ${esc(TL.tagBiet(id) || '… (chưa đủ quen)')}${TL.trucBiet && TL.trucBiet(id) ? '<br>Tính tình (trục): ' + esc(TL.trucBiet(id)) : ''}${TL.quanHe(id) ? '<br>Trong xóm: ' + esc(TL.quanHe(id)) : ''}</p>${G.SONG.tinhCanh(id) ? `<p class="mo">${esc(G.SONG.tinhCanh(id))}</p>` : ''}${(T.dn[id] || []).length && TL.tang(id) >= 1 ? `<p class="mo">Dạo này: ${T.dn[id].slice(0, 3).map(esc).join(' · ')}</p>` : ''}<p><strong>${esc(TL.tenTang(id))}</strong> · hảo cảm ${hc} <span class="thanh"><i style="width:${Math.max(0, Math.min(100, hc))}%"></i></span></p>${c ? `<div class="chuoi"><b>❖ ${esc(c.ten)}</b>${c.ds.map(x => `<p class="${x.xong ? '' : 'mo'}">${x.xong ? '✔ ' + esc(x.ten) : x === c.tiep ? '▸ ' + esc(x.goi) : x.lo ? '✘ đã lỡ' : '· ???'}</p>`).join('')}${c.tran < 100 ? `<p class="mo">Việc thường chỉ đưa hảo cảm tới ${c.tran}.</p>` : ''}</div>` : ''}</div></div>`;
      const n = document.createElement('div'); n.className = 'nut tt';
      n.appendChild(nut(`Trò chuyện<small>${G.SONG.dangNgu(id) ? 'đang ngủ' : T.da_noi[id] ? 'hôm nay đã hỏi thăm' : 'không tốn buổi'}</small>`, () => { const r = TL.noiChuyen(id); if (!r) return; luu(); thoai(p.ho, r.lines, q => { veDoi(q, r.doi); const m = document.createElement('div'); m.className = 'nut'; m.appendChild(nut('Xong', () => noi(id), { className: 'tiep' })); q.appendChild(m); }); }, { id: 'tt_noi' }));
      TL.dsTuongTac(id).forEach(a => n.appendChild(nut(`${esc(a.ten)}<small>${esc(a.mo)}${a.ly ? ` <span class="vi">(${esc(a.ly)})</span>` : ''}</small>`, () => { dong(); sau(TL.tuongTac(id, a.k)); }, { disabled: !!a.ly, id: 'tt_' + a.k })));
      n.appendChild(nut('Đóng', () => { dong(); ve(); }, { className: 'tiep' })); k.appendChild(n);
    });
  }
  function veBang() {
    const T = TL.T, F = TL.F(T.nac), max = 1.15 * F, dp = TL.dotPhaCan();
    el.bang.classList.remove('an');
    el.bang.innerHTML = `<div class="dong"></div><h2>${esc(window.CG.nhan(T.nac))}</h2><p>Tính cách: ${esc(tinh())}.</p>
      <h3>Sáu chỉ số</h3>${TL.BASE.map(b => `<div class="cs"><span>${TL.TEN_CS[b]}</span><span class="thanh"><i style="width:${Math.min(100, 100 * T.cs[b] / max)}%"></i><u style="left:${100 * F / max}%"></u></span><span>${TL.so1(T.cs[b])}</span></div>`).join('')}<p class="mo">Vạch đỏ: ngưỡng đầy của cảnh giới (${TL.so1(F)}).</p>
      ${T.duong ? '<p>Bài thở nhà Bạch: khí huyết dày hơn, đêm hồi nhanh hơn.</p>' : ''}<h3>Tâm pháp</h3><p${T.tp ? '' : ' class="mo"'}>${T.tp ? `${esc(window.KN.get(T.tp).ten)} · đã vận ${Math.min(T.van, TL.CF.van_can)}/${TL.CF.van_can}` : 'Chưa có.'}</p><h3>Võ kĩ</h3><div id="kn">${T.kns.length ? '' : '<p class="mo">Chưa học võ kĩ nào. Đánh nhau tay không rất thiệt.</p>'}</div>
      <h3>Đột phá</h3><div id="dp">${dp ? dp.ds.map(z => `<p>${z.ok ? '✔' : '✘'} ${esc(z.t)}</p>`).join('') : '<p class="mo">Ở thôn này không còn đường đi tiếp.</p>'}</div>
      <h3>Hành trang</h3><p>${T.vat.cao} Cao Bổ Huyết · ${T.vat.thit} thịt rừng</p>
      <h3>Người trong thôn</h3>${Object.keys(D.nguoi).filter(i => T.hc[i] || T.mat[i]).map(i => `<p><b>${esc(D.nguoi[i].ten)}</b> — ${T.mat[i] === 'chet' ? 'đã chết' : T.mat[i] === 'di' ? 'không còn ở thôn' : T.mat[i] === 'troi' ? 'bị trói giam' : TL.tenTang(i)}${T.mat[i] === 'thuong' ? ', bị thương' : ''}${TL.giam(i) ? ', đang bị giam' : ''}${T.an[i] ? ', nợ bạn ân' : ''}</p>`).join('')}
      <h3>Manh mối</h3>${T.manh.length ? T.manh.map(s => `<p>• ${esc(s)}</p>`).join('') : '<p class="mo">Chưa có gì.</p>'}
      <h3>Chuyện đã qua</h3>${T.nhat.slice(-25).reverse().map(s => `<p class="mo">${esc(s)}</p>`).join('')}<h3></h3>`;
    el.bang.querySelector('.dong').appendChild(nut('← Đóng', () => el.bang.classList.add('an')));
    T.kns.forEach(i => el.bang.querySelector('#kn').appendChild(nut(`${T.ky === i ? '● ' : '○ '}${esc(window.KN.get(i).ten)}`, () => { T.ky = i; luu(); veBang(); })));
    if (dp) el.bang.querySelector('#dp').appendChild(nut(`Đột phá lên ${esc(window.CG.ten(dp.toi))} (tốn một buổi, có thể hụt)`, () => { el.bang.classList.add('an'); sau(TL.dotPha()); }, { disabled: !dp.ok || !!T.cho }));
    el.bang.appendChild(nut('Bỏ ván này', () => { try { localStorage.removeItem(KHOA); } catch (e) { } el.bang.classList.add('an'); manDau(); }));
  }
  function ve() { if (!TL.T) return; if (TL.T.mp) return veMP(); if (TL.T.chet || TL.T.het) return; veTren(); if (o) veNoi(); else veMap(); }

  function batDau() {
    el.tren.className = ''; TL.moiVan((Date.now() % 100000) + 1); o = 'nha'; luu(); ve();
    thoai('Thôn Thanh Hà', D.mo_dau, null, () => { o = null; tiepTheo(); });
  }
  function manDau() {
    dong(); el.tren.innerHTML = '';
    el.canh.innerHTML = `<div class="dau"><div class="khung"><h1>Thôn Thanh Hà</h1><p>Chặng đầu: <b>sống tới đêm trại chủ tự xuống</b>, chừng ngày ${D.cong.ngay}, sớm hay muộn tuỳ chuyện trong thôn. Mỗi ngày năm buổi: sáng, trưa, chiều, tối, đêm. Việc nặng tốn hai buổi; thức làm đêm thì hồi sức kém. Tai hoạ tìm đến nhà; ra khỏi luỹ càng về sau càng dễ mất mạng.</p><p>Biết trước thì có đường tránh: nghe điềm, hỏi người quen, ngồi quán, hoặc mở sổ thiên cơ chạy mô phỏng.</p><p class="mo">Ăn mỗi đêm một đấu gạo. Thua trận khó khi đang bị thương nặng là chết. Số liệu và nhịp ngày đều tạm.</p><div class="nut"></div></div></div>`;
    const n = el.canh.querySelector('.nut'), cu = doc();
    if (cu) n.appendChild(nut(`Tiếp tục (ngày ${cu.mp ? JSON.parse(cu.mp.goc).ngay : cu.ngay})`, () => { TL.T = cu; el.tren.className = ''; o = null; tiepTheo(); }, { id: 'st_tiep' }));
    n.appendChild(nut('Vào ván', batDau, { id: 'st_go' }));
  }

  const q = new URLSearchParams(location.search);
  if (q.get('bot')) {
    const d = window.THON_BOT.chay(+q.get('van') || 20, q.get('kieu') || 'khon', +q.get('bot'));
    window.BOT_KQ = d;
    el.canh.innerHTML = `<pre style="padding:12px;white-space:pre-wrap;overflow:auto;height:100%">${esc(JSON.stringify(d, null, 1))}</pre>`;
  } else manDau();
})();
