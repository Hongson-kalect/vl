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
  const NV = [
    ...Object.keys(XT.DS).filter(XT.choiDuoc).map(id => ({ id, ten: chu(XT.DS[id].ten_khoa), mo: chu(XT.DS[id].mo_khoa), cv: XT.DS[id].vai, ok: true })),
    { id: 'kh1', ten: 'Đệ tử tông môn', mo: 'Sắp có', cv: 'Đệ tử', seed: 11 },
    { id: 'kh2', ten: 'Thương nhân lữ hành', mo: 'Sắp có', cv: 'Thương nhân', seed: 23 },
    { id: 'kh3', ten: 'Thầy lang', mo: 'Sắp có', cv: 'Y sư', seed: 31 }];
  let sel = 'tho_ren'; const hero = { id: 'hero', cv: 'Thợ rèn', gioi: 'nam', tuoi: 'lon', cdSeed: 0 };
  const ov = document.createElement('div'); ov.id = 'start'; document.body.appendChild(ov);
  function show() {
    ov.style.display = 'flex';
    ov.innerHTML = `<h1>Thanh Hà Thành</h1><p>Chọn nhân vật để bắt đầu ván mới.</p><div class="cards">${NV.map(c => `<button class="chr${c.ok ? '' : ' lock'}${c.id === sel ? ' on' : ''}" data-c="${c.id}"><div class="pic">${avatarNpc(c.ok ? hero : { id: c.seed + 900, cv: c.cv })}</div><b>${c.ten}</b><small>${c.mo}</small></button>`).join('')}</div><div class="row">${(() => { const i = window.LUU && LUU.info('auto'); return !i && window.KLU && KLU.cho ? '<span class="m" style="align-self:center">Đang đọc bản lưu…</span>' : i ? (i.bad ? `<span class="m" style="align-self:center">Tự lưu: ${i.bad}</span>` : `<button class="btn pri" id="st_cont" style="font-size:16px;padding:9px 26px">Tiếp tục (ngày ${i.ngay})</button>`) : ''; })()}<button class="btn pri" id="st_go" style="font-size:16px;padding:9px 26px">Bắt đầu</button><button class="btn" id="st_re">Đổi ngẫu nhiên</button><span class="m" style="align-self:center;margin-left:8px">Màu da:</span>${(window.Ghep ? Ghep.DA : []).map((c, i) => `<button class="da" data-da="${i}" title="${Ghep.DA_TEN[i]}" style="width:26px;height:26px;border-radius:50%;border:${((hero.cd && hero.cd.spec && hero.cd.spec.da) || 0) === i ? '3px solid #a8321f' : '2px solid #6b5a3c'};background:${c};cursor:pointer;align-self:center"></button>`).join('')}<button class="btn" id="st_old">Bản thử cũ (không ẩn bản đồ)</button></div>`;
    ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = NV.find(x => x.id === b.dataset.c); if (!c.ok) return; sel = c.id; show(); });
    ov.querySelectorAll('[data-da]').forEach(b => b.onclick = () => { if (!hero.cd && window.NpcCD) NpcCD.gan(hero); if (hero.cd) hero.cd.spec.da = +b.dataset.da; show(); });
    ov.querySelector('#st_re').onclick = () => { hero.cdSeed++; delete hero.cd; if (window.NpcCD) NpcCD.gan(hero, true); show(); }; const ct = ov.querySelector('#st_cont'); if (ct) ct.onclick = () => { if (!LUU.load('auto')) show(); }; ov.querySelector('#st_go').onclick = go; ov.querySelector('#st_old').onclick = () => { ov.style.display = 'none'; if (window.LUU) LUU.show(); };
  }
  function go() {
    VAN.vao({ xt: sel, hero });
    ov.style.display = 'none'; render(); if (window.LUU) { LUU.show(); LUU.save('auto'); }
  }
  show(); if (window.KLU && KLU.cho) KLU.san.then(() => { if (ov.style.display !== 'none') show(); });
})();
