// Màn hình bắt đầu: chọn nhân vật / chế độ. Chế độ 1: Thợ rèn ở một làng ngẫu nhiên, bản đồ chỉ sáng nơi đã đi qua (demo: làm mờ + zoom quanh người chơi).
(function () {
  const FAC = [[/rèn|luyện/i, 'tho'], [/thương|buôn|quán|tiểu nhị|tạp hóa/i, 'thuong'], [/y sư|thầy lang|thầy thuốc|dược/i, 'y'], [/lính|binh|vệ|tuần|bộ đầu|kỳ|quân/i, 'binh'], [/huyện|thủ phủ|quan|thống phán/i, 'nha'], [/đệ tử|võ|chưởng|trưởng lão|giáo/i, 'vo']];
  window.avatarNpc = function (p, size) {
    const f = (FAC.find(x => x[0].test(p.cv || '')) || [0, 'cho'])[1];
    const o = Portrait.fromNpc({ id: 'npc' + p.id, fac: f }, 'npc' + p.id); o.bg = false;
    const nu = /bà|cô|nữ|y nữ/i.test(p.cv || '') || (p.id % 5 === 2); if (nu) { o.woman = true; o.beard = 'none'; o.hairBack = ['xoa', 'bui'][p.id % 2]; o.hairFront = 'rem'; }
    return Portrait.svg(o, size).replace('viewBox="0 0 200 260"', 'viewBox="0 36 200 200"').replace(/ width="\d+" height="\d+"/, '');
  };
  const NV = [
    { id: 'tho_ren', ten: 'Thợ rèn làng', mo: 'Một thợ rèn ở làng nhỏ. Thế giới chỉ sáng nơi bạn từng đặt chân.', cv: 'Thợ rèn', seed: 7, ok: true },
    { id: 'kh1', ten: 'Đệ tử tông môn', mo: 'Sắp có', cv: 'Đệ tử', seed: 11 },
    { id: 'kh2', ten: 'Thương nhân lữ hành', mo: 'Sắp có', cv: 'Thương nhân', seed: 23 },
    { id: 'kh3', ten: 'Thầy lang', mo: 'Sắp có', cv: 'Y sư', seed: 31 }];
  let sel = 'tho_ren';
  const ov = document.createElement('div'); ov.id = 'start'; document.body.appendChild(ov);
  function show() {
    ov.style.display = 'flex';
    ov.innerHTML = `<h1>Thanh Hà Thành</h1><p>Chọn nhân vật để bắt đầu ván mới.</p><div class="cards">${NV.map(c => `<button class="chr${c.ok ? '' : ' lock'}${c.id === sel ? ' on' : ''}" data-c="${c.id}"><div class="pic">${avatarNpc({ id: c.seed + 900, cv: c.cv })}</div><b>${c.ten}</b><small>${c.mo}</small></button>`).join('')}</div><div class="row"><button class="btn pri" id="st_go" style="font-size:16px;padding:9px 26px">Bắt đầu</button><button class="btn" id="st_old">Bản thử cũ (không ẩn bản đồ)</button></div>`;
    ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = NV.find(x => x.id === b.dataset.c); if (!c.ok) return; sel = c.id; show(); });
    ov.querySelector('#st_go').onclick = go; ov.querySelector('#st_old').onclick = () => { ov.style.display = 'none'; };
  }
  function go() {
    const vill = DATA.ban_do.nut.filter(n => n.tier === 'T4' && DATA.dia_diem[n.id] && ADJ[n.id] && Object.keys(ADJ[n.id]).length);
    const n = vill[Math.floor(Math.random() * vill.length)];
    Object.assign(S, { node: n.id, dd: 'hub', ngay: 1, nac: 3, bac: 60, tui: { 'Thuốc cầm máu': 1 }, log: [], tin: [], viec: [], dang: null, npc: null, npcMsg: '', fog: true, seen: {}, mapAll: false, zoomR: 20, vai: 'Thợ rèn' });
    S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tl = mx('the_luc'); S.tam = mx('tam_luc');
    log(`Bạn là thợ rèn ở ${n.ten}. Thế giới ngoài kia còn là một khoảng tối; đi đến đâu, bản đồ sáng đến đó.`, 'a');
    ov.style.display = 'none'; render();
  }
  show();
})();
