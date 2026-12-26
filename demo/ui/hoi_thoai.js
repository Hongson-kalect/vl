/* Hộp thoại kiểu VN (theo game/vn-dialog.js): chân dung ghép cả người ở trái, khung giấy ở đáy, chữ hiện dần (bấm để hiện hết), lựa chọn xuất hiện sau.
   Dùng cho NPC (S.npc) và sự kiện/cơ duyên (S.dang, nội dung do renderEv() của demo.js dựng trong #ev rồi được chuyển vào đây).
   Esc / ✕: NPC thì đóng; sự kiện thì thu nhỏ thành nút "Sự kiện đang diễn ra" (không mất tiến độ). */
(function () {
  'use strict';
  if (!window.UI) return;
  const U = window.UI, H = U.hoi = { key: '', mode: '' }, esc = U.esc;
  const bdn = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
  let evDong = null, lastDang = null;

  H.dangMo = () => U.el.hoi.classList.contains('mo');
  H.dong = () => { if (S.dang) { U.st.evAn = true; } else if (S.ay && window.AY && S.ay.npc === S.npc) { const o = S.ay.opts.find(x => x.id === 'chay' || x.id === 'tu_choi') || S.ay.opts[S.ay.opts.length - 1]; AY.giai(o.id); return; } else { S.npc = null; U.st.npcAn = true; } H.ve(); };   // đóng khi có kẻ gây sự = bỏ chạy / từ chối
  U.el.pill.textContent = '❖ Sự kiện đang diễn ra — bấm để mở';
  U.el.pill.onclick = () => { U.st.evAn = false; U.ngan.dong(); U.bd.dong(); H.ve(); };

  // gõ chữ dần: chạy trên các text node của el; bấm vào hộp để hiện hết
  function go(el, done) {
    const tn = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) tn.push(n);
    const full = tn.map(t => t.nodeValue); tn.forEach(t => t.nodeValue = ''); let i = 0, j = 0, off = false;
    const hop = U.el.hoi.querySelector('.hop'); U.el.hoi.classList.add('dang-go');
    let tm; const xong = () => { if (off) return; off = true; clearInterval(tm); tn.forEach((t, k) => t.nodeValue = full[k]); U.el.hoi.classList.remove('dang-go'); const t = hop && hop.querySelector('.tiep'); if (t) t.remove(); if (done) done(); };
    const tot = full.reduce((a, b) => a + b.length, 0), per = Math.max(3, Math.ceil(tot / 140));   // đoạn dài (nhật ký trận) vẫn gõ xong trong ~2,2 s
    if (/[?&]bot=/.test(location.search)) { xong(); return; }
    tm = setInterval(() => { for (let s = 0; s < per; s++) { if (i >= tn.length) return xong(); tn[i].nodeValue = full[i].slice(0, ++j); if (j >= full[i].length) { i++; j = 0; } } }, 16);
    H.skip = xong; if (hop && !hop.querySelector('.tiep')) hop.insertAdjacentHTML('beforeend', '<span class="tiep">▼</span>');
  }
  U.el.hoi.addEventListener('click', e => { if (U.el.hoi.classList.contains('dang-go') && H.skip && e.target.closest('.hop')) { e.stopPropagation(); H.skip(); } }, true);

  function chiTiet(p) {
    const td = TD[thaiDo(p)]; let t = '';
    if (p.vo) t = '<span class="tag">không dính nhân quả</span>';
    else t = (window.TCG ? TCG.htmlThay(p, esc) : (p.tinh || []).map(x => `<span class="tag cx">${esc(TINH[x] || x)}</span>`).join('')) + (window.TP ? TP.html(p, esc) : '') + (window.TQ ? TQ.html(p, esc) : '') + `<span class="tag ${td[1]}">${esc(td[0])} (${hcEff(p)})</span>` + (p.bt ? `<span class="tag bad">bị thương ${p.bt}n</span>` : '') + (nhanRaNpc(p) ? '<span class="tag hero">nhận ra bạn</span>' : '<span class="tag">chưa nhận ra bạn</span>') + (window.STY && !p.vo ? '<span style="display:block;width:100%;font-size:13px">' + STY.dongNguoi(p) + '</span>' : '');
    return t;
  }
  function veNpc(p) {
    const hc = p.vo ? '' : `<span class="tt">♥ ${hcEff(p)}</span>`, cost = quaGia();
    const b = (a, t, sub, c) => `<button class="u-btn ${c || ''}" data-na="${a}">${t}${sub ? `<small>${sub}</small>` : ''}</button>`;
    let ch;
    if (S.ay && S.ay.npc === p.id) ch = S.ay.opts.map(o => b('ay:' + o.id, '▸ ' + esc(o.nhan), o.sub ? esc(o.sub) : '', 'son')).join('');   // AY: kẻ tìm tới gây sự
    else if (p.vo) ch = b('mua', 'Mua thuốc cầm máu', `~${Math.round(DATA.gia_base[dai(S.nac)] * 0.01) + 5} bạc`);
    else ch = b('chao', '▸ Chào') + b('chuyen', '▸ Trò chuyện') + b('qua', '▸ Biếu quà', `${cost} bạc · tăng hảo cảm`) + b('nho', '▸ Nhờ giúp', 'cần có thiện cảm') + (window.BIET ? b('do_hoi', '▸ Dò hỏi', 'về người khác · cần đủ thân') : '') + (window.NM ? NM.nut(p, b) : '') + `<details><summary class="u-btn">▾ Khác</summary><div class="xau">${b('xin_loi', 'Xin lỗi', `${cost * 2} bạc · giảm thù hận`)}${b('dau', 'Ra tay', (window.CSN && CSN.chuVo(S.node)) || 'đánh nhau; có hậu quả', 'son')}</div></details>`;
    const rl = p.vo ? '' : NPCS.filter(o => !o.vo && o.id !== p.id && o.node === p.node && !(window.TGO && (DIO.ngoai() ? !TGO.gapDuoc(o) : TGO.vang(o)))).map(o => `${esc(o.ten)}: ${esc(REL_T[relOf(p, o)])}`).join(' · ');
    if (S.ay && S.ay.an && S.ay.npc === p.id) return `<div class="dau"><b>Kẻ bịt mặt</b><span>không rõ lai lịch</span></div><div class="tags"></div><div class="noi" id="u-noi">${S.npcMsg || ''}</div><div class="chon">${ch}</div>`;
    const ktMsg = q => { const a = S.ay; if (!(a && /^ket_tran/.test(a.loai) && a.npc === q.id)) return ''; const t = esc(a.txt); return (S.npcMsg || '').includes(t) ? S.npcMsg : (S.npcMsg ? S.npcMsg + '<br>' : '') + `<b class="warn">${t}</b>`; };   // G5.8: lời kẻ gục luôn hiện cạnh lựa chọn
    return `<div class="dau"><b>${esc(p.ten)}</b><span>${esc(p.cv || '')}${p.k ? ' · ' + esc(FACT(p.k)) : ''}</span>${hc}</div><div class="tags">${chiTiet(p)}</div><div class="noi" id="u-noi">${ktMsg(p) || S.npcMsg || '<span class="m" style="color:#7a6648">(' + esc(p.ten) + ' nhìn bạn.)</span>'}</div><div class="chon">${ch}</div>${rl ? `<div class="rl">Quan hệ với người ở đây: ${rl}</div>` : ''}`;
  }
  function veEv() {
    const d = S.dang, ev = evCua(d); let pk = null;
    try { const st = !d.bat && d.step !== '__lap' ? stepOf(ev, d.step) : null, c = st && st.npc && st.npc.chuc_vu; if (c) pk = NPCS.find(p => p.node === S.node && bdn(p.cv) === bdn(c)); } catch (e) { }
    return { pk };
  }

  H.ve = () => {
    const el = U.el.hoi, pill = U.el.pill, home = document.getElementById('evbox'); evDong = evDong || document.getElementById('ev');
    if (evDong.parentNode !== home) home.appendChild(evDong);
    if (S.dang !== lastDang) { lastDang = S.dang; if (S.dang) { U.st.evAn = false; S.npc = null; if (U.st.bando) U.bd.dong(); if (U.st.ngan) U.ngan.dong(); } }
    // NPC chỉ mở khi còn đứng đúng nơi
    if (S.npc !== null && S.npc !== undefined) { const p = NPCS[S.npc]; if (!p || !(S.ay && S.ay.npc === p.id) && (window.TGO && DIO.ngoai() ? !TGO.gapDuoc(p) : p.node !== S.node || npcLoc(p) !== (S.dd || 'hub') || (window.TGO && TGO.vang(p)))) S.npc = null; }   // G5.5: kẻ tìm tới (S.ay) luôn mở được
    if (S.npc === null || S.npc === undefined) U.st.npcAn = false;
    const evMo = !!S.dang && !U.st.evAn && !U.st.ngan && !U.st.bando, npcMo = !S.dang && S.npc !== null && S.npc !== undefined && !U.st.ngan && !U.st.bando && !U.st.npcAn;
    pill.classList.toggle('mo', !!S.dang && (U.st.evAn || !!U.st.ngan || !!U.st.bando));
    if (!evMo && !npcMo) { el.classList.remove('mo', 'dang-go'); H.who = ''; return; }
    let who, cdh, hop, kind, key;
    if (npcMo) { const p = NPCS[S.npc]; who = 'n' + p.id; kind = 'n'; cdh = window.cdFull && !(S.ay && S.ay.an && S.ay.npc === p.id) ? cdFull(p) : ''; if (window.Ghep2) cdh = cdh.replace('data-k="full"', 'data-k="toan"'); key = who + '|' + (S.npcMsg || ''); }   // G5.5: kẻ bịt mặt được thuê — không lộ chân dung kẻ đứng sau
    else { const d = S.dang, x = veEv(); kind = 'e'; who = 'e' + (x.pk ? x.pk.id : '-'); cdh = x.pk && window.cdFull ? cdFull(x.pk) : ''; key = 'e' + d.id + '|' + (d.step || '') + '|' + (d.bat ? 'b' : ''); el._pk = !!x.pk; }
    if (who !== H.who || !el.querySelector('.hop')) {      // dựng mới (đổi người nói): chân dung chỉ dựng lại khi cần
      el.innerHTML = `<div class="scrim"></div><div class="cd">${cdh}</div><div class="hop u-giay"></div>`; H.who = who;
      el.querySelector('.scrim').onclick = () => { if (!el.classList.contains('dang-go') && kind === 'n') H.dong(); };
    }
    el.classList.toggle('nho', kind === 'e' && !el._pk && S.dang && evDang().loai === 'lap_lai' && !evDang().npc); el.classList.toggle('co-cd', kind === 'n' || !!el._pk); el.classList.toggle('khong-cd', kind === 'e' && !el._pk);
    hop = el.querySelector('.hop');
    if (kind === 'n') {
      const p = NPCS[S.npc]; hop.innerHTML = `<button class="dong u-btn" aria-label="Đóng">✕</button>` + veNpc(p);
      hop.querySelectorAll('[data-na]').forEach(b => b.onclick = () => npcAct(p.id, b.dataset.na));
      const cs = hop.querySelector('details'); if (cs) { if (H.open) cs.open = true; cs.ontoggle = () => H.open = cs.open; }
      if (key !== H.key) { H.key = key; const m = hop.querySelector('#u-noi'); if (m && S.npcMsg) go(m); else el.classList.remove('dang-go'); } else el.classList.remove('dang-go');
    } else {
      hop.innerHTML = '<button class="dong u-btn" title="Thu nhỏ (Esc)" aria-label="Thu nhỏ">▁</button>'; hop.appendChild(evDong);
      if (key !== H.key) { H.key = key; const st = evDong.querySelector('.story'); if (st) go(st); else el.classList.remove('dang-go'); } else el.classList.remove('dang-go');
    }
    el.classList.add('mo'); hop.querySelector('.dong').onclick = H.dong;
  };
  H.khoi = () => { };
})();
