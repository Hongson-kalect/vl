// Màn hình bắt đầu: chọn nhân vật / chế độ. Dựng ván theo hạt ở he/van_moi.js, dữ liệu xuất thân ở he/xuat_than.js; bản đồ chỉ sáng nơi đã đi qua (demo: làm mờ + zoom quanh người chơi).
(function () {
  const FAC = [[/rèn|luyện/i, 'tho'], [/thương|buôn|quán|tiểu nhị|tạp hóa/i, 'thuong'], [/y sư|thầy lang|thầy thuốc|dược/i, 'y'], [/lính|binh|vệ|tuần|bộ đầu|kỳ|quân/i, 'binh'], [/huyện|thủ phủ|quan|thống phán/i, 'nha'], [/đệ tử|võ|chưởng|trưởng lão|giáo/i, 'vo']];
  window.avatarNpc = function (p, size) {
    const f = (FAC.find(x => x[0].test(p.cv || '')) || [0, 'cho'])[1];
    const o = Portrait.fromNpc({ id: 'npc' + p.id, fac: f }, 'npc' + p.id); o.bg = false;
    const nu = /bà|cô|nữ|y nữ/i.test(p.cv || '') || (p.id % 5 === 2); if (nu) { o.woman = true; o.beard = 'none'; o.hairBack = ['xoa', 'bui'][p.id % 2]; o.hairFront = 'rem'; }
    const svg = Portrait.svg(o, size).replace('viewBox="0 0 200 260"', 'viewBox="0 36 200 200"').replace(/ width="\d+" height="\d+"/, '');
    if (!window.NpcCD || !window.Ghep) return svg;      // gói chân dung chưa tải: giữ SVG cũ làm dự phòng
    const key = (typeof NPCS !== 'undefined' && NPCS[p.id] === p) ? p.id : NpcCD.reg(p);
    return `<span class="cdp" data-cd="${key}" data-k="${(size && size.k) || 'bust'}" style="display:block;width:100%;height:100%">${svg}</span>`;
  };
  window.cdFull = p => window.NpcCD && window.Ghep ? `<span class="cdp" data-cd="${(typeof NPCS !== 'undefined' && NPCS[p.id] === p) ? p.id : NpcCD.reg(p)}" data-k="full" style="display:block;width:100%;height:100%"></span>` : '';
  const chu = k => (window.DATA_LOI || { chu: {} }).chu[k] || k;   // loi.js nạp sau file này
  const NV = Object.keys(XT.DS).filter(XT.choiDuoc).map(id => ({ id, ten: chu(XT.DS[id].ten_khoa) }));
  const moDan = !/[?&]mo=0(&|$)/.test(location.search), KHOA_DC = 'thanhha_da_choi';
  let daChoi = false, hatGo = ''; try { daChoi = localStorage.getItem(KHOA_DC) === '1'; } catch (e) { }
  let sel = 'tho_ren'; const hero = { id: 'hero', cv: 'Thợ rèn', gioi: 'nam', tuoi: 'lon', cdSeed: 0, coDinh: true };   // diện mạo không đổi theo hạt ván: chọn sao, vào game y vậy
  const ov = document.createElement('div'); ov.id = 'start'; document.body.appendChild(ov);
  function show() {
    dangMoDau = false; ov.style.display = 'flex';
    ov.innerHTML = `<h1>Thanh Hà Thành</h1><p>Chọn xuất thân để bắt đầu ván mới.</p><div class="cards">${NV.map(c => `<button class="chr${c.id === sel ? ' on' : ''}" data-c="${c.id}"><div class="pic">${avatarNpc(hero)}</div><b>${c.ten}</b>${['song', 'kho', 'noi'].map(k => `<small>${chu('xt.' + c.id + '.' + k)}</small>`).join('')}</button>`).join('')}</div><div class="row">${moDan ? `<label class="m" style="align-self:center" title="${chu('hd.da_choi.tip')}"><input type="checkbox" id="st_dachoi"${daChoi ? ' checked' : ''}> ${chu('hd.da_choi')}</label>` : ''}<input id="st_hat" inputmode="numeric" maxlength="10" value="${hatGo}" placeholder="${chu('hd.hat_go')}" title="${chu('hd.hat_go.tip')}" style="width:190px;align-self:center"></div><div class="row">${(() => { const i = window.LUU && LUU.info('auto'); return !i && window.KLU && KLU.cho ? '<span class="m" style="align-self:center">Đang đọc bản lưu…</span>' : i ? (i.bad ? `<span class="m" style="align-self:center">Tự lưu: ${i.bad}</span>` : `<button class="btn pri" id="st_cont" style="font-size:16px;padding:9px 26px">Tiếp tục (${window.TH ? TH.tenLich(i.ngay) : 'ngày ' + i.ngay})</button>`) : ''; })()}<button class="btn pri" id="st_go" style="font-size:16px;padding:9px 26px">Bắt đầu</button><button class="btn" id="st_re">Đổi ngẫu nhiên</button><span class="m" style="align-self:center;margin-left:8px">Màu da:</span>${(window.Ghep ? Ghep.DA : []).map((c, i) => `<button class="da" data-da="${i}" title="${Ghep.DA_TEN[i]}" style="width:26px;height:26px;border-radius:50%;border:${((hero.cd && hero.cd.spec && hero.cd.spec.da) || 0) === i ? '3px solid #a8321f' : '2px solid #6b5a3c'};background:${c};cursor:pointer;align-self:center"></button>`).join('')}<button class="btn" id="st_old">Bản thử cũ (không ẩn bản đồ)</button></div>`;
    ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sel = b.dataset.c; show(); });
    const dc = ov.querySelector('#st_dachoi'); if (dc) dc.onchange = () => { daChoi = !!dc.checked; try { localStorage.setItem(KHOA_DC, daChoi ? '1' : '0'); } catch (e) { } };
    const ih = ov.querySelector('#st_hat'); if (ih) ih.oninput = () => { hatGo = String(ih.value).replace(/\D/g, ''); ih.value = hatGo; };
    ov.querySelectorAll('[data-da]').forEach(b => b.onclick = () => { if (!hero.cd && window.NpcCD) NpcCD.gan(hero); if (hero.cd) hero.cd.spec.da = +b.dataset.da; show(); });
    ov.querySelector('#st_re').onclick = () => { hero.cdSeed++; delete hero.cd; if (window.NpcCD) NpcCD.gan(hero, true); show(); }; const ct = ov.querySelector('#st_cont'); if (ct) ct.onclick = () => { if (!LUU.load('auto')) show(); }; ov.querySelector('#st_go').onclick = go; ov.querySelector('#st_old').onclick = () => { ov.style.display = 'none'; if (window.LUU) LUU.show(); };
  }
  let dangMoDau = false;
  function go() {
    VAN.vao({ xt: sel, hero, du: daChoi, hat: hatGo });
    const vaoVan = nha => { if (nha && (DATA.dia_diem[S.node].dia_diem || []).some(d => d.id === 'nha_rieng')) S.dd = 'nha_rieng'; ov.style.display = 'none'; render(); if (window.LUU) { LUU.show(); LUU.save('auto'); } };
    if (!VAN.moDau || !VAN.moDau.length || VAN.ep || window.BOT) return vaoVan();
    // lời mở đầu theo xuất thân (183 §3.9), đọc xong thì vào cảnh nhà
    dangMoDau = true;
    ov.innerHTML = `<h1>${chu(XT.DS[S.xt].ten_khoa)}</h1>${VAN.moDau.map(c => `<p>${String(c).replace(/</g, '&lt;')}</p>`).join('')}<div class="row"><button class="btn pri" id="st_vao">${chu('xt.mo_dau.vao')}</button></div>`;
    ov.querySelector('#st_vao').onclick = () => vaoVan(true);
  }
  show(); if (window.KLU && KLU.cho) KLU.san.then(() => { if (ov.style.display !== 'none' && !dangMoDau) show(); });
})();
