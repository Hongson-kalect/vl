/* P4 — Màn trận và ngăn "Chuẩn bị trận".
   - veTran(bat): vẽ kết quả trận từ he/chien.js (bat.kq): hai thanh khí huyết + Thế, bậc + hệ + kĩ năng của địch, diễn biến theo thời gian thật (mặc định ×2 tốc, nút ×1/×4, ⏭ xem ngay; đồng hồ giây).
   - Ngăn "cbt": Slot kĩ năng chủ động theo thứ tự ưu tiên (S.kn_uu), ngưỡng an toàn Thế (S.chuan_bi.the), ô ngoại vật + ngưỡng tự dùng. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const heTen = h => 'kình ' + ((window.KN && KN.KINH_TEN[h]) || 'Trung');
  const pct = (a, b) => Math.max(0, Math.min(100, Math.round(100 * a / Math.max(1, b))));
  const thanh = (ten, phu, hp, max, mau, id, the) => `<div><b>${esc(ten)}</b> <span class="m">${phu}</span><div class="bar"><i id="${id}" style="width:${pct(hp, max)}%;background:${mau};transition:width .15s"></i></div><div class="bar" style="height:5px;margin-top:2px" title="Thế: về 0 là vỡ Thế, khựng"><i id="${id}_the" style="width:${the}%;background:#c9a23f;transition:width .15s"></i></div><span class="m" id="${id}_s">${Math.round(hp)}/${Math.round(max)}</span> <span class="m">· Thế <span id="${id}_thes">${the}</span>%</span></div>`;
  const bkTen = k => k === 'khac' || k === 'thu' ? '' : ((window.NV && NV.TEN_TC[k]) || k);
  const VAT0 = ['Thuốc cầm máu', 'Rượu Thuốc'], vatDs = () => VAT0.concat(window.CTC ? CTC.danTran() : []);   // G10.3: + đan hồi HP chế tác đang có trong túi

  const gs = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
  // giao diện mới: hai hình người đứng đối nhau, vòng dưới chân (mẫu «Trận»). Địch không có trong danh sách NPC thì dựng mặt theo tên; thú thì không có hình.
  const gdSan = k => {
    if (!document.documentElement.classList.contains('gd') || !window.cdFull) return '';
    const di = k.dich || {}, p = typeof NPCS !== 'undefined' && NPCS.find(q => q.ten === di.ten);
    const bam = [...String(di.ten || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const dich = p ? cdFull(p) : di.bk === 'thu' ? '' : cdFull({ id: 'gd_dich_' + bam, ten: di.ten, cv: 'Thổ phỉ', gioi: 'nam', tuoi: 'lon', cdSeed: bam });
    return `<div class="gd-san"><figure class="ta">${S.hero ? cdFull(S.hero) : ''}</figure><figure class="di">${dich}</figure></div>`;
  };
  window.veTran = function (bat) {
    const k = bat.kq, ta = k.ta || {}, di = k.dich || {}, n = k.nhip || [];
    const hp0Ta = ta.hp0 || ta.hpMax, hp0Di = di.hpMax, toc = bat.toc || 2;
    const kyTa = ta.ky || [], cuoi = n[n.length - 1] || {}, the0 = window.CHIEN ? Math.round(CHIEN.CF.the.batDau * 100) : 70;
    let h = gdSan(k) + `<div class="bat">${thanh('Bạn', `đánh thường: ${esc(ta.thuong || 'Tay không')}${ta.huong ? ' · hướng ' + esc(ta.huong) : ''}${kyTa.length ? ' · Slot: ' + esc(kyTa.join(', ')) : ''}`, bat.xem ? ta.hp : hp0Ta, ta.hpMax, 'var(--ok)', 'tr_ta', bat.xem && cuoi.theTa != null ? cuoi.theTa : the0)}${thanh(di.ten || bat.ten, `nấc ${bat.lv}${di.bac ? ' · ' + esc(di.bac) : ''} · ${esc(heTen(di.he))}${bkTen(di.bk) ? ' · ' + esc(bkTen(di.bk)) : ''}${(di.ky || []).length ? ' · ' + esc(di.ky.join(', ')) : ''}`, bat.xem ? di.hp : hp0Di, di.hpMax, 'var(--bad)', 'tr_di', bat.xem && cuoi.theDich != null ? cuoi.theDich : the0)}</div>`;
    h += `<p class="m" style="margin:2px 0">⏱ <b id="tr_clk">${gs(bat.xem ? k.giay : (bat.clk || 0))}</b> / ${gs(k.giay)} giây${bat.xem ? '' : `<span id="tr_tocw"> · tốc độ <span id="tr_tocs">${toc}</span>×</span>`}</p>`;
    h += `<div class="log" id="tr_log" style="max-height:260px;overflow:auto">${n.map((x, i) => `<p data-i="${i}" class="${x.ai === 'ta' ? (x.crit ? 'g' : '') : 'b'}" style="${bat.xem ? '' : 'display:none'}${x.ai === 'dich' ? ';opacity:.85' : ''}"><span class="m">[${gs(x.t || 0)} s]</span> ${x.crit ? '💥 ' : ''}${esc(x.ghi || '').replace('(khắc kình)', '<b style="color:#2f7a46">(khắc kình)</b>').replace('(bị khắc kình)', '<b style="color:#a02a2a">(bị khắc kình)</b>')}</p>`).join('')}</div>`;
    h += `<p id="tr_kq" class="${bat.win ? 'g' : 'b'}" style="${bat.xem ? '' : 'display:none'}">Kết quả: ${bat.win ? (k.thuLiem ? 'thắng, thu liễm không lấy mạng' : 'thắng') : 'thua, bị thương, rút lui'} sau ${gs(k.giay)} giây${k.hetGio ? ' (hết giờ, so khí huyết)' : ''}, ${k.luot} đòn (khí huyết còn ${S.hp}/${mx('khi_huyet')})${(k.dungVat || []).length ? ' · đã dùng ' + esc(k.dungVat.join(', ')) : ''}</p>`;
    h += `<div class="row"><button class="btn pri" id="bt_tiep">Tiếp tục</button>${bat.xem ? '' : '<button class="btn" data-toc="1">×1</button><button class="btn" data-toc="2">×2</button><button class="btn" data-toc="4">×4</button><button class="btn" id="tr_bq">⏭ Xem ngay kết quả</button>'}<button class="btn" id="tr_cb">Chuẩn bị trận</button></div>`;
    h += '<p class="m" style="margin-top:4px">Tạm dừng / đổi công pháp / bỏ chạy giữa trận: sắp có.</p>';
    setTimeout(() => chay(bat), 0);
    return h;
  };
  function chay(bat) {
    const lg = document.getElementById('tr_log'); if (!lg) return;
    const cb = document.getElementById('tr_cb'); if (cb) cb.onclick = () => window.UI && UI.mo('cbt');
    if (bat.xem) return;
    const n = bat.kq.nhip || [], ps = lg.querySelectorAll('p'), k = bat.kq; let i = 0;
    const capNhat = (a, b, tA, tB) => { [['tr_ta', tA], ['tr_di', tB]].forEach(([id, v]) => { const e = document.getElementById(id + '_the'); if (e && v != null) { e.style.width = v + '%'; document.getElementById(id + '_thes').textContent = v; } }); const t = document.getElementById('tr_ta'), d = document.getElementById('tr_di'); if (t) { t.style.width = pct(a, k.ta.hpMax) + '%'; document.getElementById('tr_ta_s').textContent = `${Math.round(a)}/${Math.round(k.ta.hpMax)}`; } if (d) { d.style.width = pct(b, k.dich.hpMax) + '%'; document.getElementById('tr_di_s').textContent = `${Math.round(b)}/${Math.round(k.dich.hpMax)}`; } };
    const xong = () => {
      bat.xem = true; clearInterval(bat._iv); ps.forEach(p => p.style.display = ''); const r = document.getElementById('tr_kq'); if (r) r.style.display = ''; capNhat(k.ta.hp, k.dich.hp, (n[n.length - 1] || {}).theTa, (n[n.length - 1] || {}).theDich);
      const c = document.getElementById('tr_clk'); if (c) c.textContent = gs(k.giay); const w = document.getElementById('tr_tocw'); if (w) w.remove(); document.querySelectorAll('[data-toc],#tr_bq').forEach(e => e.remove()); lg.scrollTop = lg.scrollHeight;
    };
    const b = document.getElementById('tr_bq'); if (b) b.onclick = xong;
    document.querySelectorAll('[data-toc]').forEach(e => e.onclick = () => { bat.toc = +e.dataset.toc; const s = document.getElementById('tr_tocs'); if (s) s.textContent = bat.toc; });
    if (/[?&]bot=/.test(location.search)) return xong();
    clearInterval(bat._iv); let clk = bat.clk || 0; while (i < n.length && n[i].t <= clk) i++;
    for (let j = 0; j < i; j++) ps[j].style.display = '';
    bat._iv = setInterval(() => {
      if (!document.body.contains(lg) || bat.xem) return clearInterval(bat._iv);
      clk += 0.1 * (bat.toc || 2); bat.clk = clk; const c = document.getElementById('tr_clk'); if (c) c.textContent = gs(Math.min(clk, k.giay));
      let moi = false; while (i < n.length && n[i].t <= clk) { ps[i].style.display = ''; capNhat(n[i].hpTa, n[i].hpDich, n[i].theTa, n[i].theDich); i++; moi = true; }
      if (moi) lg.scrollTop = lg.scrollHeight;
      if (clk >= k.giay && i >= n.length) xong();
    }, 100);
  }

  // ---- ngăn Chuẩn bị trận ----
  if (!window.UI) return;
  const U = window.UI, T = U.them = U.them || {};
  const cb = () => { S.chuan_bi = S.chuan_bi || { thuLiem: false, ngoai: ['Thuốc cầm máu', '', '', ''], nguong: 0.35 }; return S.chuan_bi; };
  const chuDongVan = k => k && k.loai !== 'vo_ki' && (k.hieu_ung_chu_dong || []).length && !(window.MK && MK.nhom(k) === 'ngoai_cong');
  const laAk = id => id.slice(0, 3) === 'ak:';
  const thuTu = () => { const ds = (S.kn_van || []).filter(id => chuDongVan(KN.get(id))); S.kn_uu = (S.kn_uu || []).filter(id => laAk(id) || ds.includes(id)).concat(ds.filter(id => !(S.kn_uu || []).includes(id))); return S.kn_uu; };
  const akConLai = ds => window.CTC ? CTC.amKhiDs().filter(t => !ds.includes('ak:' + t)) : [];
  const nutXep = (i, n) => `<button class="u-btn" style="min-width:34px;flex:none;padding:4px 8px" data-up="${i}" ${i ? '' : 'disabled'}>▲</button><button class="u-btn" style="min-width:34px;flex:none;padding:4px 8px" data-dn="${i}" ${i < n - 1 ? '' : 'disabled'}>▼</button>`;
  // ô ám khí trong Slot
  const dongAk = (id, i, n, soO) => { const t = id.slice(3), v = window.CTC && CTC.amKhi(t), con = v ? v.con : 0, thap = v && S.nac < v.nacDung; return `<div class="row" style="align-items:center;gap:6px;margin:3px 0${i >= soO || !con || thap ? ';opacity:.5' : ''}"><b style="min-width:18px">${i < soO ? i + 1 + '.' : '–'}</b><span style="flex:1">${esc(t)} <span class="m">ám khí ×${v ? v.hs : '?'} · còn ${con} · tốn ~${CHIEN.theTonAk()}% Thế${thap ? ' · cần nấc ' + v.nacDung : !con ? ' · hết' : i >= soO ? ' · ngoài Slot, không ra trong trận' : ''}</span></span>${nutXep(i, n)}<button class="u-btn" style="flex:none;padding:4px 8px" data-akbo="${i}">Bỏ</button></div>`; };
  T.cbt = {
    tit: 'Chuẩn bị trận',
    ve() {
      const c = cb(), ds = thuTu();
      const vk = (S.kn_van || []).map(id => KN.get(id)).find(k => k && k.loai === 'vo_ki' && (k.hieu_ung_chu_dong || []).length), cf = window.CHIEN ? CHIEN.CF : null;
      const soO = cf ? CHIEN.soSlot(S.nac) : 0, xep = KN.xep().tang, ng = c.the != null ? c.the : (cf ? cf.nguongThe : 0.3);
      let h = `<p class="m">Mỗi lượt (khoảng 1 giây, tuỳ binh khí và thân pháp) ra <b>một hành động</b>: quét Slot từ trên xuống, ô nào đã hồi chiêu, đủ nội lực và còn đủ <b>Thế</b> thì ra; không ô nào được thì <b>đánh thường</b>. Thế về 0 là <b>vỡ Thế</b>: khựng, chịu đòn không né được.</p><h3>Đánh thường</h3>
      ${vk ? `<p><b>${esc(vk.hieu_ung_chu_dong[0].ten || vk.ten)}</b> <span class="m">${esc(NV.TEN_TC[vk.binh_khi] || '')} · tốn ~${CHIEN.theTonPct(vk, xep[vk.id])}% Thế mỗi đòn</span></p>` : '<p class="m">Tay không (chưa vận võ kĩ nào).</p>'}
      <h3>Slot kĩ năng (${Math.min(ds.length, soO)}/${soO})</h3>`;
      h += ds.length ? ds.map((id, i) => { if (laAk(id)) return dongAk(id, i, ds.length, soO); const k = KN.get(id), e = k.hieu_ung_chu_dong[0], buff = e.muc_tieu === 'ban_than', ta = CHIEN.theTonPct(k, xep[id]); return `<div class="row" style="align-items:center;gap:6px;margin:3px 0${i >= soO || !xep[id] ? ';opacity:.5' : ''}"><b style="min-width:18px">${i < soO ? i + 1 + '.' : '–'}</b><span style="flex:1">${esc(e.ten || k.ten)} <span class="m">${buff ? (CHIEN.laKhien(k) ? 'phòng ngự: giảm Thế nhận' : 'tự cường hoá, ổn định Thế') : '×' + e.he_so_sat_thuong + ' · tốn ~' + ta + '% Thế'} · hồi chiêu ${CHIEN.cdGiay(e).toFixed(1).replace('.', ',')} s${!xep[id] ? ' · không đủ thức hải' : i >= soO ? ' · ngoài Slot, không ra trong trận' : ''}</span></span>${nutXep(i, ds.length)}</div>`; }).join('') : '<p class="m">Chưa vận kĩ năng chủ động nào (công pháp, tâm pháp, ám khí).</p>';
      { const A = akConLai(ds); if (A.length) h += `<label class="m">Đặt ám khí vào Slot: <select id="cb_ak"><option value="">— chọn —</option>${A.map(t => `<option value="${esc(t)}">${esc(t)} ×${S.tui[t]}</option>`).join('')}</select></label>`; }
      h += `<h3>Hướng binh khí</h3><p class="m">Mở khi tư chất loại đó đạt ${cf.huongTc}; đổi tự do ngoài trận, mỗi loại nhớ hướng riêng. Trong trận dùng hướng của loại đánh thường.</p>`;
      { const ds2 = NV.BK.filter(b => CHIEN.moHuong(b)), dang = vk && vk.binh_khi;
        h += ds2.map(b => `<div style="margin:4px 0"><b>${esc(NV.TEN_TC[b] || b)}</b>${b === dang ? ' <span class="m">(đang dùng)</span>' : ''}<div class="row" style="gap:6px;flex-wrap:wrap">${['A', 'B'].map(x => `<button class="u-btn${(S.bk_huong || {})[b] === x ? ' son' : ''}" data-huong="${b}|${x}">${esc(cf.huong[b][x][0])}<small>${esc(cf.huong[b][x][1])}</small></button>`).join('')}</div></div>`).join('') || '<p class="m">Chưa loại nào đủ tư chất.</p>';
        if (dang && !CHIEN.moHuong(dang)) h += `<p class="m">${esc(NV.TEN_TC[dang] || dang)}: tư chất ${Math.floor((S.tc || {})[dang] || 0)}/${cf.huongTc}.</p>`; }
      h += `<h3>Ngưỡng an toàn Thế</h3><p class="m">Chiêu chỉ ra khi sau đó Thế vẫn còn ít nhất mức này.</p><label><select id="cb_the">${[[0, 'Liều lĩnh: dồn chiêu, chấp nhận tự vỡ Thế'], [0.3, 'Cân bằng: giữ 30 % Thế'], [0.5, 'Thận trọng: giữ 50 % Thế']].map(([v, t]) => `<option value="${v}" ${v === ng ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
      // G5.8 (2026-11-27): bỏ công tắc thu liễm trong trận — trận đánh tới khi một bên gục, sau trận mới chọn kết liễu / tha / nhận giá (he/ket_tran.js)
      h += `<h3>Ngoại vật (tự dùng khi khí huyết dưới ngưỡng)</h3><div class="row" style="gap:6px;flex-wrap:wrap">${c.ngoai.slice(0, window.MK ? MK.cur().ngoai_vat : 4).map((v, i) => `<select data-nv="${i}"><option value="">— ô ${i + 1} trống —</option>${vatDs().map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select>`).join('')}</div>`;
      h += `<p class="m">Trong túi: ${vatDs().map(x => `${x} ×${S.tui[x] || 0}`).join(' · ')}. Mỗi trận dùng tối đa 4 lần, mỗi lần mất 0,5 giây. Số ô ngoại vật theo đại cảnh giới (hiện ${window.MK ? MK.cur().ngoai_vat : 4}).</p><label>Ngưỡng: <select id="cb_ng">${[0.25, 0.35, 0.5].map(x => `<option value="${x}" ${x === c.nguong ? 'selected' : ''}>${x * 100}%</option>`).join('')}</select></label>`;
      if (window.PB && PB.bat) h += PB.htmlTran();
      return h;
    },
    gan(nt) {
      const c = cb(), ds = thuTu(), doi = (i, j) => { [ds[i], ds[j]] = [ds[j], ds[i]]; S.kn_uu = ds; U.ngan.ve(); };
      nt.querySelectorAll('[data-up]').forEach(b => b.onclick = () => doi(+b.dataset.up, +b.dataset.up - 1));
      nt.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => doi(+b.dataset.dn, +b.dataset.dn + 1));
      nt.querySelectorAll('[data-huong]').forEach(b => b.onclick = () => { const [k, x] = b.dataset.huong.split('|'); CHIEN.chonHuong(k, x); U.ngan.ve(); });
      nt.querySelectorAll('[data-akbo]').forEach(b => b.onclick = () => { ds.splice(+b.dataset.akbo, 1); S.kn_uu = ds; U.ngan.ve(); });
      const ak = nt.querySelector('#cb_ak'); if (ak) ak.onchange = () => { if (!ak.value) return; const soO = CHIEN.soSlot(S.nac); ds.splice(Math.min(ds.length, soO - 1), 0, 'ak:' + ak.value); S.kn_uu = ds; U.ngan.ve(); };
      const t = nt.querySelector('#cb_tl'); if (t) t.onchange = () => { c.thuLiem = t.checked; };
      nt.querySelectorAll('[data-nv]').forEach(s => s.onchange = () => { c.ngoai[+s.dataset.nv] = s.value; });
      const th = nt.querySelector('#cb_the'); if (th) th.onchange = () => { c.the = +th.value; };
      const g = nt.querySelector('#cb_ng'); if (g) g.onchange = () => { c.nguong = +g.value; };
    }
  };
  // nút mở từ ngăn Kĩ năng
  if (T.kn) { const ve = T.kn.ve, gan = T.kn.gan; T.kn.ve = function () { return `<div class="row" style="margin-bottom:6px"><button class="u-btn son" id="kn_cbt">⚔ Chuẩn bị trận</button></div>` + ve.apply(this, arguments); }; T.kn.gan = function (nt) { gan.apply(this, arguments); const b = nt.querySelector('#kn_cbt'); if (b) b.onclick = () => U.mo('cbt'); }; }
})();
