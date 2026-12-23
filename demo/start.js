// Màn hình bắt đầu: chọn nhân vật / chế độ. Chế độ 1: Thợ rèn ở một làng ngẫu nhiên, bản đồ chỉ sáng nơi đã đi qua (demo: làm mờ + zoom quanh người chơi).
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
  const NV = [
    { id: 'tho_ren', ten: 'Thợ rèn làng', mo: 'Một thợ rèn ở làng nhỏ. Thế giới chỉ sáng nơi bạn từng đặt chân.', cv: 'Thợ rèn', seed: 7, ok: true },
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
    const vill = DATA.ban_do.nut.filter(n => n.tier === 'T4' && DATA.dia_diem[n.id] && ADJ[n.id] && Object.keys(ADJ[n.id]).length);
    const n = vill[Math.floor(Math.random() * vill.length)];
    Object.assign(S, { node: n.id, dd: 'hub', ngay: 1, nac: window.DD && DD.on ? DD.CF.nacMin : 3, bac: 60, tui: { 'Thuốc cầm máu': 1 }, tb: { thu_cuoi: null, nhan: null, vu_khi: null }, tuiMau: {}, ct: {}, log: [], tin: [], viec: [], dang: null, npc: null, npcMsg: '', fog: true, seen: {}, mapAll: false, zoomR: 20, vai: 'Thợ rèn', nha: n.id, doi: 0, vlog: [], cho: {}, huong: 'tu_luyen', hero: JSON.parse(JSON.stringify(hero)) });
    Object.assign(S, { tc: null, kn: {}, kn_van: [], kn_tu: null, kn_thay: {}, kn_uu: [], chuan_bi: null, dp: null, tac_nghen: null, tinh_cach: null, tag_w: null, quen: {}, ngo: null, dp_ngay: null, ay: null, ay_last: null, hang: {}, tt_tin: [], tt_ngay: null, chu_y: 0, them: 0 }); if (window.NV) window.NV.dam();
    S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc');
    log(`Bạn là thợ rèn ở ${n.ten}. Thế giới ngoài kia còn là một khoảng tối; đi đến đâu, bản đồ sáng đến đó.`, 'a');
    if (window.DD && DD.thonDau) DD.thonDau(n.id);
    if (window.SH) SH.bomNha();
    ov.style.display = 'none'; render(); if (window.LUU) { LUU.show(); LUU.save('auto'); }
  }
  show(); if (window.KLU && KLU.cho) KLU.san.then(() => { if (ov.style.display !== 'none') show(); });
})();
