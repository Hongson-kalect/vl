// Màn hình bắt đầu: chọn nhân vật / chế độ. Dựng ván theo hạt ở he/van_moi.js, dữ liệu xuất thân ở he/xuat_than.js; bản đồ chỉ sáng nơi đã đi qua (demo: làm mờ + zoom quanh người chơi).
(function () {
  const FAC = [[/rèn|luyện/i, 'tho'], [/thương|buôn|quán|tiểu nhị|tạp hóa/i, 'thuong'], [/y sư|thầy lang|thầy thuốc|dược/i, 'y'], [/lính|binh|vệ|tuần|bộ đầu|kỳ|quân/i, 'binh'], [/huyện|thủ phủ|quan|thống phán/i, 'nha'], [/đệ tử|võ|chưởng|trưởng lão|giáo/i, 'vo']];
  window.avatarNpc = function (p, size) {
    const f = (FAC.find(x => x[0].test(p.cv || '')) || [0, 'cho'])[1];
    const o = Portrait.fromNpc({ id: 'npc' + p.id, fac: f }, 'npc' + p.id); o.bg = false;
    const nu = /bà|cô|nữ|y nữ/i.test(p.cv || '') || (p.id % 5 === 2); if (nu) { o.woman = true; o.beard = 'none'; o.hairBack = ['xoa', 'bui'][p.id % 2]; o.hairFront = 'rem'; }
    const svg = Portrait.svg(o, typeof size === 'object' ? undefined : size).replace('viewBox="0 0 200 260"', 'viewBox="0 36 200 200"').replace(/ width="\d+" height="\d+"/, '');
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
  // hai màn: «ten» (tên game, menu dọc) và «moi» (chọn xuất thân, diện mạo); cả hai luôn có trong trang, chỉ ẩn hiện, nên bot và bộ kiểm bấm #st_go như cũ
  let man = 'ten';
  const tach = t => { const k = t.indexOf(':'); return k > 0 && k < 24 ? `<p><b>${t.slice(0, k)}</b>${t.slice(k + 1).trim()}</p>` : `<p>${t}</p>`; };
  function show() {
    dangMoDau = false; ov.style.display = 'flex';
    const i = window.LUU && LUU.info('auto'), dangDoc = !i && window.KLU && KLU.cho, tiep = dangDoc ? '<span class="st-ghi">Đang đọc bản lưu…</span>' : !i ? '' : i.bad ? `<span class="st-ghi">Tự lưu: ${i.bad}</span>` : `<button class="st-muc" id="st_cont">Tiếp tục<small>${window.TH ? TH.tenLich(i.ngay) : 'ngày ' + i.ngay}</small></button>`;
    const da = (hero.cd && hero.cd.spec && hero.cd.spec.da) || 0;
    ov.dataset.man = man; ov.dataset.xt = sel;
    ov.innerHTML = `<section class="st-ten"><div class="st-bien"><h1>Thanh Hà Thành</h1><i class="st-an">清河</i></div><nav>${tiep}<button class="st-muc" id="st_moi">Ván mới</button><button class="st-muc phu" id="st_old">Nạp ván đã lưu</button></nav></section>
<section class="st-moi"><div class="st-trai"><h2>Chọn xuất thân</h2><div class="cards">${NV.map(c => `<button class="chr${c.id === sel ? ' on' : ''}" data-c="${c.id}"><span class="pic"></span><b>${c.ten}</b></button>`).join('')}</div><button class="st-lui" id="st_lui">← Quay lại</button></div>
<div class="st-nguoi">${avatarNpc(hero, { k: 'toan' })}</div>
<div class="st-phai"><div class="st-giay"><h3>${chu(XT.DS[sel].ten_khoa)}</h3>${['song', 'kho', 'noi'].map(k => tach(chu('xt.' + sel + '.' + k))).join('')}
<div class="st-dm"><button class="btn" id="st_re">Đổi diện mạo</button><span>${(window.Ghep ? Ghep.DA : []).map((c, k) => `<button class="da${k === da ? ' on' : ''}" data-da="${k}" title="${Ghep.DA_TEN[k]}" style="background:${c}"></button>`).join('')}</span></div>
<details class="st-them"><summary>Tuỳ chọn ván</summary>${moDan ? `<label title="${chu('hd.da_choi.tip')}"><input type="checkbox" id="st_dachoi"${daChoi ? ' checked' : ''}> ${chu('hd.da_choi')}</label>` : ''}<input id="st_hat" inputmode="numeric" maxlength="10" value="${hatGo}" placeholder="${chu('hd.hat_go')}" title="${chu('hd.hat_go.tip')}"></details></div>
<button class="st-vao" id="st_go">Bắt đầu</button></div></section>`;
    ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sel = b.dataset.c; show(); });
    const dc = ov.querySelector('#st_dachoi'); if (dc) dc.onchange = () => { daChoi = !!dc.checked; try { localStorage.setItem(KHOA_DC, daChoi ? '1' : '0'); } catch (e) { } };
    const ih = ov.querySelector('#st_hat'); if (ih) ih.oninput = () => { hatGo = String(ih.value).replace(/\D/g, ''); ih.value = hatGo; };
    ov.querySelectorAll('[data-da]').forEach(b => b.onclick = () => { if (!hero.cd && window.NpcCD) NpcCD.gan(hero); if (hero.cd) hero.cd.spec.da = +b.dataset.da; show(); });
    ov.querySelector('#st_re').onclick = () => { hero.cdSeed++; delete hero.cd; if (window.NpcCD) NpcCD.gan(hero, true); show(); };
    ov.querySelector('#st_moi').onclick = () => { man = 'moi'; show(); };
    ov.querySelector('#st_lui').onclick = () => { man = 'ten'; show(); };
    const ct = ov.querySelector('#st_cont'); if (ct) ct.onclick = () => { if (!LUU.load('auto')) show(); };
    ov.querySelector('#st_go').onclick = go;
    ov.querySelector('#st_old').onclick = () => { ov.style.display = 'none'; if (window.LUU) LUU.show(); };
  }
  let dangMoDau = false;
  function go() {
    VAN.vao({ xt: sel, hero, du: daChoi, hat: hatGo });
    const vaoVan = nha => { if (nha && (DATA.dia_diem[S.node].dia_diem || []).some(d => d.id === 'nha_rieng')) S.dd = 'nha_rieng'; ov.style.display = 'none'; render(); if (window.LUU) { LUU.show(); LUU.save('auto'); } };
    if (!VAN.moDau || !VAN.moDau.length || VAN.ep || window.BOT) return vaoVan();
    // lời mở đầu theo xuất thân (183 §3.9), đọc xong thì vào cảnh nhà
    dangMoDau = true;
    ov.dataset.man = 'mo'; ov.dataset.xt = S.xt; ov.innerHTML = `<div class="st-giay st-mo"><h3>${chu(XT.DS[S.xt].ten_khoa)}</h3>${VAN.moDau.map(c => `<p>${String(c).replace(/</g, '&lt;')}</p>`).join('')}<button class="st-vao" id="st_vao">${chu('xt.mo_dau.vao')}</button></div>`;
    ov.querySelector('#st_vao').onclick = () => vaoVan(true);
  }
  show(); if (window.KLU && KLU.cho) KLU.san.then(() => { if (ov.style.display !== 'none' && !dangMoDau) show(); });
})();
