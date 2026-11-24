// GIAO DIỆN BẢN ĐỒ TƯƠNG TÁC (point & click). Dùng dữ liệu ở map-data.js; luật chơi vẫn ở engine.js.
// Khởi tạo: MAPUI.init({ E, W, esc, travel(locId), talk(npcId), rerender() }). Vẽ: MAPUI.html(S). Gắn sự kiện: MAPUI.bind(rootEl, S).
(function (root) {
  const D = root.MAPDATA; let C = null, view = null, inside = false, lastLoc = null, lastS = null, big = false;
  const KIND = {   // [màu mái, biểu tượng] — hình tạm cho tới khi có ảnh công trình vẽ riêng
    town: ['#7a5a3a', '🏯'], forest: ['#3d5a3a', '🌲'], mine: ['#5a5550', '⛏'], camp: ['#6a2a22', '🏴'], house: ['#8a6f4a', '🏠'], market: ['#a8741a', '🧺'], inn: ['#8c2f1f', '🍶'],
    clinic: ['#2f6b6b', '⚕'], dojo: ['#4a4a6a', '🥋'], forge: ['#5a3a2a', '🔨'], office: ['#3a3a3a', '⚖'], mansion: ['#7a2f4a', '🏛'], temple: ['#6a6a4a', '⛩'], gate: ['#6a5a45', '🚪']
  };
  const CSS = `
  .mapcard{padding:0;overflow:hidden}
  .mapcard.big{position:fixed;z-index:20;left:50%;top:3vh;transform:translateX(-50%);width:min(96vw,1180px);max-height:94vh;overflow:auto;box-shadow:0 0 0 100vmax rgba(0,0,0,.6)}
  .mapbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line)}
  .mapbar b{margin-right:12px}
  .moreppl{position:absolute;right:8px;bottom:8px;z-index:60;font-size:12px;min-height:0;padding:3px 10px;background:rgba(36,27,17,.88);color:#f1e6cb;border:1px solid #7a5a2a;border-radius:999px}
  .mapscene{position:relative;width:100%;aspect-ratio:var(--ar,16/9);background:#d8cfb4;overflow:hidden;user-select:none}
  .mapdim{position:absolute;inset:0;background:rgba(10,7,4,.58);pointer-events:none}
  .mz{position:absolute;inset:0;transform-origin:0 0;will-change:transform}
  .zbar{position:absolute;right:10px;top:10px;z-index:80;display:flex;flex-direction:column;gap:4px}
  .zbar button{width:34px;height:34px;min-height:0;padding:0;border-radius:8px;border:1px solid #7a5a2a;background:rgba(36,27,17,.88);color:#f1e6cb;font-size:18px;line-height:1;cursor:pointer}
  .mapscene.zoomable{cursor:grab}.mapscene.zoomable.drag{cursor:grabbing}
  .mapscene svg.deco{position:absolute;inset:0;width:100%;height:100%}
  .hs{position:absolute;transform:translate(-50%,-50%);background:none;border:0;padding:0;min-height:0;display:flex;flex-direction:column;align-items:center;cursor:pointer;width:84px;z-index:2}
  .hs:hover:not(:disabled){border:0;z-index:5}
  .hs .spr{width:54px;height:46px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));transition:transform .12s}
  .hs:hover .spr{transform:scale(1.12)}
  .hs img.spr{width:100%;height:auto;object-fit:contain;mix-blend-mode:multiply}
  .hs.big{width:auto}
  .hs .lb{font-size:12px;line-height:1.15;background:rgba(255,253,248,.88);color:#2b2620;border-radius:6px;padding:1px 6px;margin-top:2px;white-space:nowrap;max-width:190px;overflow:hidden;text-overflow:ellipsis}
  .hs.here .lb{background:var(--accent);color:var(--accent-ink)}
  .hs.here .spr{animation:mpulse 1.8s ease-in-out infinite}
  .hs.lock{opacity:.55;cursor:help}
  .hs .bd{position:absolute;top:-4px;right:8px;font-size:11px;background:#fff;color:#2b2620;border:1px solid var(--line);border-radius:999px;padding:0 5px}
  .hs .bd.act{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}
  .hs .bd.pp{right:auto;left:8px}
  @keyframes mpulse{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .tok{position:absolute;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;background:none;border:0;padding:0;min-height:0;cursor:pointer;z-index:3}
  .tok i{display:block;width:38px;height:50px;border-radius:19px 19px 7px 7px;border:2px solid rgba(0,0,0,.35);box-shadow:0 3px 4px rgba(0,0,0,.3);color:#fff;font:600 15px/46px system-ui;text-align:center;font-style:normal}
  .tok span{font-size:12px;background:rgba(255,253,248,.9);color:#2b2620;border-radius:6px;padding:0 6px;margin-top:3px;white-space:nowrap}
  .tok:hover:not(:disabled){border:0}
  .mapscene{container-type:size;isolation:isolate;z-index:0}      /* stacking context riêng: z-index của NPC chỉ có nghĩa trong khung cảnh, không đè lên HUD/ngăn kéo/hộp thoại */
  .tok.fig .fw{position:relative;display:block}
  .tok.fig .fsh{text-decoration:none;position:absolute;left:50%;bottom:-2.5%;width:80%;height:9%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(20,14,8,.6),rgba(20,14,8,.28) 45%,transparent 72%);pointer-events:none}
  .tok.fig .figimg{display:block;height:calc(100cqh * var(--fh,.45));width:auto;max-width:none;position:static;filter:sepia(.1) saturate(calc(.96 - var(--hz,0) * .16)) brightness(calc(.97 + var(--hz,0) * .05)) contrast(calc(.97 - var(--hz,0) * .06)) drop-shadow(0 3px 3px rgba(0,0,0,.28));transition:transform .12s}
  .tok.fig:hover .figimg{transform:translateY(-4px)}
  .tok.fig .fgl{display:flex;flex-direction:column;align-items:center;line-height:1.15;margin-top:2px;padding:1px 8px;background:rgba(255,253,248,.92);color:#2b2620;border-radius:4px;font-size:12px}
  .tok.fig .fgl small{font-size:10px;color:#7a6648}
  .tok:hover i{transform:translateY(-3px)}
  .mapnav{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;border-top:1px solid var(--line)}
  .mapnav .mn{display:flex;flex-direction:column;align-items:flex-start;line-height:1.2;padding:5px 10px;min-height:0}
  .mapnav .mn small{color:var(--mute);font-size:11px}
  .mapleg{display:flex;flex-wrap:wrap;gap:10px;padding:0 12px 8px;font-size:12px;color:var(--mute)}
  .mapleg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:-1px}`;
  function init(ctx) { C = ctx; if (!document.getElementById('mapui-css')) { const s = document.createElement('style'); s.id = 'mapui-css'; s.textContent = CSS; document.head.appendChild(s); } }
  const locOut = id => { const l = C.W.locations.find(x => x.id === id); return !!(l && l.out); };
  // đến một khu vực (không phải lúc mới vào ván) thì mở luôn bên trong khu vực đó
  function curMap(S) { if (S !== lastS) { lastS = S; lastLoc = null; } const loc = S.main.loc || 'nha'; if (loc !== lastLoc) { const first = lastLoc === null; lastLoc = loc; view = null; inside = !first || S.day > 1 || (S.t != null && S.t > 6); } return view || (locOut(loc) ? 'world' : 'town'); }
  function spr(h) {
    const k = KIND[h.kind] || KIND.house;
    if (h.img) return `<img class="spr" src="${C.esc(h.img)}" alt="">`;
    return `<svg class="spr" viewBox="0 0 54 46"><polygon points="3,22 27,3 51,22" fill="${k[0]}" stroke="rgba(0,0,0,.4)"/><rect x="8" y="22" width="38" height="20" rx="1" fill="#efe3c6" stroke="rgba(0,0,0,.4)"/><text x="27" y="38" font-size="16" text-anchor="middle">${k[1]}</text></svg>`;
  }
  function curve(P) {   // Catmull-Rom -> bezier qua các điểm
    let d = `M${P[0][0]} ${P[0][1]}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
    }
    return d;
  }
  function posOf(m, id) { const h = m.hs.find(x => (x.loc || x.id) === id); return h ? [h.x, h.y] : null; }
  function deco(m, S) {
    if (m.bg) {
      const [W_, H_] = m.size, px = p => [p[0] * W_ / 100, p[1] * H_ / 100];
      let s = `<img class="mapbg" src="${C.esc(m.bg)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;opacity:.72">`;
      s += '<div class="mapdim"></div>';
      s += `<svg class="deco" viewBox="0 0 ${W_} ${H_}"><defs><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs><g filter="url(#rough)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
      for (const r of (m.roads || [])) {
        const ha = m.hs.find(x => (x.loc || x.id) === r.a), hb = m.hs.find(x => (x.loc || x.id) === r.b);
        if (!ha || !hb || !D.unlocked(S, ha) || !D.unlocked(S, hb)) continue;
        const P = [[ha.x, ha.y], ...(r.pts || []), [hb.x, hb.y]].map(px), d = curve(P);
        s += `<path d="${d}" stroke="#f1e7c8" stroke-width="13" opacity=".65"/><path d="${d}" stroke="#5a4a32" stroke-width="3.4" stroke-dasharray="2 9" opacity=".9"/>`;
      }
      return s + '</g></svg>';
    }
    let s = `<svg class="deco" viewBox="0 0 160 90" preserveAspectRatio="none"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.sky[0]}"/><stop offset="1" stop-color="${m.sky[1]}"/></linearGradient></defs><rect width="160" height="90" fill="url(#mg)"/><rect y="22" width="160" height="68" fill="${m.ground}" opacity=".75"/>`;
    s += '<rect x="2" y="2" width="156" height="86" rx="3" fill="none" stroke="#6a5a45" stroke-width="1.4" stroke-dasharray="5 2" opacity=".45"/>';
    for (const r of (m.roads || [])) if (Array.isArray(r)) s += `<line x1="${r[0] * 1.6}" y1="${r[1] * 0.9}" x2="${r[2] * 1.6}" y2="${r[3] * 0.9}" stroke="#a89670" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
    return s + '</svg>';
  }
  function interior(S, here) {
    const l = C.W.locations.find(x => x.id === here), E = C.E, ids = E.peopleHere(S), T = D.TIERS;
    // tối đa 5 nhân vật trong cảnh: ưu tiên theo thân phận (boss > thân phận quan trọng > giao dịch) rồi tới |hảo cảm|; còn lại xem ở ngăn "Người ở đây"
    const RANK = { boss: 0, quantrong: 1, giaodich: 2 }, MAXN = 5, byPrio = (a, b) => (RANK[D.tierOf(C.W, a)] ?? 9) - (RANK[D.tierOf(C.W, b)] ?? 9) || Math.abs(S.npcs[b].aff) - Math.abs(S.npcs[a].aff) || (a < b ? -1 : 1);
    const cand = ids.filter(id => T[D.tierOf(C.W, id)].onMap).sort(byPrio), shown = cand.slice(0, MAXN), hidN = cand.length - shown.length, other = ids.filter(id => !shown.includes(id));
    const rowsN = shown.length <= 3 ? 1 : 2, F = (D.FLOOR && D.FLOOR[here]) || D.FLOOR_DEFAULT, sorted = shown.slice().sort(), rowsArr = Array.from({ length: rowsN }, () => []);
    sorted.forEach((id, i) => rowsArr[i % rowsN].push(id));      // hàng 0 = xa; ổn định theo id nên vị trí không nhảy khi vẽ lại
    const spots = {}; rowsArr.forEach((arr, r) => {
      const t = rowsN === 1 ? 0.6 : 0.12 + 0.83 * r / (rowsN - 1), y = F.y0 + (F.y1 - F.y0) * t, xa = F.xa[0] + (F.xb[0] - F.xa[0]) * t, xb = F.xa[1] + (F.xb[1] - F.xa[1]) * t;
      arr.forEach((id, k) => { spots[id] = { x: xa + (xb - xa) * (k + 0.5) / arr.length, y, t }; });
    });
    const toks = shown.map(id => {
      const n = S.npcs[id], t = T[D.tierOf(C.W, id)], sp = spots[id], x = sp.x, y = sp.y;
      const nm = n.name.replace(/\(.*\)/, '').trim(), ini = Array.from(nm.split(' ').pop())[0] || '?';
      const fg = root.FIGURES && root.FIGURES[id], lk = C.W.npcLook && C.W.npcLook[id], role = lk && C.W.roleNames ? C.W.roleNames[lk.role] : '';
      if (fg) {      // hình đứng: cỡ nhỏ dần về phía xa (phối cảnh) x hệ số vai; hình gần đè lên hình xa
        const fh = ((0.2 + 0.14 * sp.t) * (fg.sc || 1) * (fg.h / 0.9)).toFixed(3);
        return `<button class="tok fig" data-mtalk="${id}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--fh:${fh};--hz:${(1 - sp.t).toFixed(2)};z-index:${Math.round(y)}" title="${C.esc(t.name + ' — ' + n.name + (role ? ' (' + role + ')' : ''))}"><div class="fw"><s class="fsh"></s><img class="figimg" src="${C.esc(fg.f)}" alt=""></div><span class="fgl" style="border-bottom:3px solid ${t.color}">${C.esc(nm)}${role ? '<small>' + C.esc(role) + '</small>' : ''}</span></button>`;
      }
      return `<button class="tok" data-mtalk="${id}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;z-index:${Math.round(y)}" title="${C.esc(t.name + ' — ' + n.name)}"><i style="background:${t.color}">${C.esc(ini)}</i><span>${C.esc(nm)}</span></button>`;
    }).join('');
    const img = D.INNER && D.INNER[here], back = img ? `<img src="${C.esc(img)}" alt="" style="position:absolute;inset:0;width:100%;height:100%">` : '<svg class="deco" viewBox="0 0 160 90" preserveAspectRatio="none"><rect width="160" height="90" fill="#d8caa9"/><rect y="62" width="160" height="28" fill="#a8956f"/><rect x="10" y="10" width="140" height="48" fill="#e6dac0" stroke="#7a6a50" stroke-width=".8"/></svg>';
    const scene = `<div class="mapscene" style="${img ? '--ar:16/9' : ''}">${back}${toks}${shown.length ? '' : '<div style="position:absolute;left:0;right:0;top:44%;text-align:center;color:#5a5040;font-size:14px">Không có nhân vật nổi bật ở đây.</div>'}${other.length ? `<button class="moreppl" data-drawer="people">+${other.length} người khác</button>` : ''}</div>`;
    const list = other.length ? `<div class="mapnav"><span class="small mute" style="align-self:center">Người vãng lai:</span>` + other.map(id => `<button class="sm" data-mtalk="${id}">${C.esc(S.npcs[id].name)}</button>`).join('') + '</div>' : '';
    return { bar: `<b>Bên trong: ${C.esc(l.name)}</b><button class="sm" data-minside="0">↩ Ra ngoài</button>`, scene, extra: list };
  }
  function html(S) {
    D.touch(S);
    const E = C.E, W = C.W, here = S.main.loc || 'nha', mid = curMap(S), m = D.MAPS[mid], all = E.listActions(S), people = E.peopleHere(S);
    let bar, scene, extra = '';
    if (inside) { const v = interior(S, here); bar = v.bar; scene = v.scene; extra = v.extra; }
    else {
      const hsHtml = m.hs.map(h => {
        if (!D.unlocked(S, h)) return h.hint ? `<button class="hs lock" style="left:${h.x}%;top:${h.y}%" title="${C.esc(h.hint)}"><svg class="spr" viewBox="0 0 54 46"><text x="27" y="36" font-size="34" text-anchor="middle" fill="#6a5a45">?</text></svg><span class="lb">chưa rõ</span></button>` : '';
        if (h.portal) {
          const sub = D.MAPS[h.portal], hereP = !locOut(here) && h.portal === 'town';
          return `<button class="hs ${hereP ? 'here' : ''} ${h.img ? 'big' : ''}" data-mview="${h.portal}" style="left:${h.x}%;top:${h.y}%${h.img ? ';width:' + h.w + '%' : ''}" title="Xem ${C.esc(sub.name)}">${spr(h)}<span class="lb">${C.esc(h.label)}</span></button>`;
        }
        const loc = W.locations.find(l => l.id === h.loc), isHere = h.loc === here, tr = isHere ? null : E.travelInfo(S, h.loc);
        const na = all.filter(it => !it.rest && it.loc === h.loc && !it.why).length, np = isHere ? people.length : 0;
        const tip = isHere ? 'Bạn đang ở đây. Bấm để vào trong.' : `Đi bộ ${E.fmtH(tr.h)}${na ? ' · ' + na + ' việc' : ''}${h.note ? ' · ' + h.note : ''}`;
        return `<button class="hs ${isHere ? 'here' : ''} ${h.img ? 'big' : ''}" data-mhs="${h.loc}" style="left:${h.x}%;top:${h.y}%${h.img ? ';width:' + h.w + '%' : ''}" title="${C.esc(loc.name + ' — ' + tip)}">${spr(h)}${na ? `<span class="bd act">${na} việc</span>` : ''}${np ? `<span class="bd pp">${np} người</span>` : ''}<span class="lb">${C.esc(h.label || loc.name)}</span></button>`;
      }).join('');
      scene = `<div class="mapscene" style="${m.size ? '--ar:' + m.size[0] + '/' + m.size[1] : ''}">${deco(m, S)}${hsHtml}</div>`;
      const nav = m.hs.filter(h => h.loc && h.loc !== here && D.unlocked(S, h)).map(h => ({ h, tr: E.travelInfo(S, h.loc) })).sort((a, b) => a.tr.h - b.tr.h);
      const navB = nav.map(({ h, tr }) => `<button class="mn" data-mhs="${h.loc}"><b>${C.esc(h.label || W.locations.find(l => l.id === h.loc).name)}</b><small>đi bộ ${E.fmtH(tr.h)}</small></button>`).join('');
      const sw = Object.keys(D.MAPS).filter(k => k !== mid).map(k => `<button class="sm" data-mview="${k}">${k === 'world' ? '🗺' : '🏯'} ${C.esc(D.MAPS[k].name)}</button>`).join('');
      bar = `<b>${C.esc(m.name)}</b>${sw}<button class="sm primary" data-minside="1">Vào trong ${C.esc(W.locations.find(l => l.id === here).name)}</button>`;
      extra = `<div class="mapnav">${navB || '<span class="small mute">Không có nơi nào khác trên bản đồ này.</span>'}</div>`;
    }
    const T = D.TIERS, leg = '<div class="mapleg">' + Object.values(T).filter(t => t.onMap).map(t => `<span><i style="background:${t.color}"></i>${t.name}</span>`).join('') + '<span>Nhân vật vãng lai xem trong danh sách khi vào trong</span></div>';
    const stt = C.status ? C.status(S) : '', bar2 = stt ? bar.replace('</b>', '</b>' + stt + '<span style="margin-left:auto"></span>') : bar;
    return `<div class="card mapcard${big ? ' big' : ''}"><div class="mapbar">${bar2}<button class="sm" data-mbig="1">${big ? '✕ Thu nhỏ' : '⤢ Phóng to'}</button></div>${C.hud ? C.hud(S) : ''}${scene}${extra}${leg}</div>`;
  }
  const ZS = { k: 1, x: 0, y: 0, key: '' };      // trạng thái zoom/kéo bản đồ, giữ qua các lần vẽ lại; đổi bản đồ thì về mặc định
  function zoomify(rootEl, key) {
    const sc = rootEl.querySelector('.mapscene'); if (!sc || sc.querySelector('.mz')) return;
    if (ZS.key !== key) { ZS.k = 1; ZS.x = 0; ZS.y = 0; ZS.key = key; }
    const mz = document.createElement('div'); mz.className = 'mz'; while (sc.firstChild) mz.appendChild(sc.firstChild); sc.appendChild(mz); sc.classList.add('zoomable');
    const apply = () => { const w = sc.clientWidth, h = sc.clientHeight; ZS.k = Math.min(4, Math.max(1, ZS.k)); ZS.x = Math.min(0, Math.max(w - w * ZS.k, ZS.x)); ZS.y = Math.min(0, Math.max(h - h * ZS.k, ZS.y)); mz.style.transform = `translate(${ZS.x}px,${ZS.y}px) scale(${ZS.k})`; sc.style.setProperty('--zk', ZS.k); };
    const zoomAt = (f, cx, cy) => { const k0 = ZS.k; ZS.k = Math.min(4, Math.max(1, ZS.k * f)); const r = ZS.k / k0; ZS.x = cx - (cx - ZS.x) * r; ZS.y = cy - (cy - ZS.y) * r; apply(); };
    const bar = document.createElement('div'); bar.className = 'zbar'; bar.innerHTML = '<button data-z="in" title="Phóng to">+</button><button data-z="out" title="Thu nhỏ">−</button><button data-z="rs" title="Về mặc định">⟲</button>'; sc.appendChild(bar);
    bar.onclick = e => { const z = e.target.dataset.z; if (!z) return; e.stopPropagation(); const w = sc.clientWidth, h = sc.clientHeight; if (z === 'rs') { ZS.k = 1; ZS.x = ZS.y = 0; apply(); } else zoomAt(z === 'in' ? 1.4 : 1 / 1.4, w / 2, h / 2); };
    bar.onpointerdown = e => e.stopPropagation();
    sc.addEventListener('wheel', e => { e.preventDefault(); const r = sc.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    let st = null, moved = false;
    sc.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('.zbar')) return; st = { x: e.clientX, y: e.clientY, ox: ZS.x, oy: ZS.y }; moved = false; });
    sc.addEventListener('pointermove', e => { if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y; if (!moved && Math.hypot(dx, dy) > 5) { moved = true; sc.classList.add('drag'); } if (moved) { ZS.x = st.ox + dx; ZS.y = st.oy + dy; apply(); } });
    const end = () => { st = null; sc.classList.remove('drag'); };
    sc.addEventListener('pointerup', end); sc.addEventListener('pointerleave', end);
    sc.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    apply();
  }
  function bind(rootEl) {
    if (!inside) zoomify(rootEl, (view || '') + '|' + (inside ? 'in' : 'out') + '|' + (lastLoc || ''));
    rootEl.querySelectorAll('[data-mhs]').forEach(b => b.onclick = () => { const to = b.dataset.mhs, S = C.S(); if (to === (S.main.loc || 'nha')) { inside = !inside; C.rerender(); } else C.travel(to); });
    rootEl.querySelectorAll('[data-mview]').forEach(b => b.onclick = () => { view = b.dataset.mview; inside = false; C.rerender(); });
    rootEl.querySelectorAll('[data-minside]').forEach(b => b.onclick = () => { inside = b.dataset.minside === '1'; C.rerender(); });
    rootEl.querySelectorAll('[data-mbig]').forEach(b => b.onclick = () => { big = !big; C.rerender(); });
    rootEl.querySelectorAll('[data-mtalk]').forEach(b => b.onclick = () => C.talk(b.dataset.mtalk));
  }
  root.MAPUI = { init, html, bind, isUnlocked: (S, id) => { for (const m of Object.values(D.MAPS)) for (const h of m.hs) if (h.loc === id) return D.unlocked(S, h); return true; } };
})(typeof window !== 'undefined' ? window : globalThis);
