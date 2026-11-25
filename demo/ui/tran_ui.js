/* P4 — Màn trận và ngăn "Chuẩn bị trận".
   - veTran(bat): vẽ kết quả trận từ he/chien.js (bat.kq): hai thanh khí huyết, bậc + hệ + kĩ năng của địch, diễn biến theo thời gian thật (mô hình E: mặc định ×2 tốc, nút ×1/×4, ⏭ xem ngay; đồng hồ giây).
   - Ngăn "cbt": thứ tự ưu tiên công pháp (S.kn_uu), thu liễm, 4 ô ngoại vật + ngưỡng tự dùng. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const heTen = h => h ? (((window.DATA_HE || {}).ky_nang_khung || {}).nguyen_to || {})[h]?.ten || h : 'không hệ';
  const pct = (a, b) => Math.max(0, Math.min(100, Math.round(100 * a / Math.max(1, b))));
  const thanh = (ten, phu, hp, max, mau, id) => `<div><b>${esc(ten)}</b> <span class="m">${phu}</span><div class="bar"><i id="${id}" style="width:${pct(hp, max)}%;background:${mau};transition:width .15s"></i></div><span class="m" id="${id}_s">${Math.round(hp)}/${Math.round(max)}</span></div>`;
  const VAT = ['Thuốc cầm máu', 'Rượu Thuốc'];

  const gs = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
  window.veTran = function (bat) {
    const k = bat.kq, ta = k.ta || {}, di = k.dich || {}, n = k.nhip || [];
    const hp0Ta = ta.hp0 || ta.hpMax, hp0Di = di.hpMax, toc = bat.toc || 2;
    const kyTa = (ta.ky || []).filter(x => x !== ta.thuong);
    let h = `<div class="bat">${thanh('Bạn', `đánh thường: ${esc(ta.thuong || 'Tay không')}${kyTa.length ? ' · ' + esc(kyTa.join(', ')) : ''}`, bat.xem ? ta.hp : hp0Ta, ta.hpMax, 'var(--ok)', 'tr_ta')}${thanh(di.ten || bat.ten, `nấc ${bat.lv}${di.bac ? ' · ' + esc(di.bac) : ''} · ${esc(heTen(di.he))}${(di.ky || []).length ? ' · ' + esc(di.ky.join(', ')) : ''}`, bat.xem ? di.hp : hp0Di, di.hpMax, 'var(--bad)', 'tr_di')}</div>`;
    h += `<p class="m" style="margin:2px 0">⏱ <b id="tr_clk">${gs(bat.xem ? k.giay : (bat.clk || 0))}</b> / ${gs(k.giay)} giây${bat.xem ? '' : `<span id="tr_tocw"> · tốc độ <span id="tr_tocs">${toc}</span>×</span>`}</p>`;
    h += `<div class="log" id="tr_log" style="max-height:260px;overflow:auto">${n.map((x, i) => `<p data-i="${i}" class="${x.ai === 'ta' ? (x.crit ? 'g' : '') : 'b'}" style="${bat.xem ? '' : 'display:none'}${x.ai === 'dich' ? ';opacity:.85' : ''}"><span class="m">[${gs(x.t || 0)} s]</span> ${x.crit ? '💥 ' : ''}${esc(x.ghi || '').replace('(khắc hệ)', '<b style="color:#2f7a46">(khắc hệ)</b>').replace('(bị khắc hệ)', '<b style="color:#a02a2a">(bị khắc hệ)</b>')}</p>`).join('')}</div>`;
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
    const capNhat = (a, b) => { const t = document.getElementById('tr_ta'), d = document.getElementById('tr_di'); if (t) { t.style.width = pct(a, k.ta.hpMax) + '%'; document.getElementById('tr_ta_s').textContent = `${Math.round(a)}/${Math.round(k.ta.hpMax)}`; } if (d) { d.style.width = pct(b, k.dich.hpMax) + '%'; document.getElementById('tr_di_s').textContent = `${Math.round(b)}/${Math.round(k.dich.hpMax)}`; } };
    const xong = () => {
      bat.xem = true; clearInterval(bat._iv); ps.forEach(p => p.style.display = ''); const r = document.getElementById('tr_kq'); if (r) r.style.display = ''; capNhat(k.ta.hp, k.dich.hp);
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
      let moi = false; while (i < n.length && n[i].t <= clk) { ps[i].style.display = ''; capNhat(n[i].hpTa, n[i].hpDich); i++; moi = true; }
      if (moi) lg.scrollTop = lg.scrollHeight;
      if (clk >= k.giay && i >= n.length) xong();
    }, 100);
  }

  // ---- ngăn Chuẩn bị trận ----
  if (!window.UI) return;
  const U = window.UI, T = U.them = U.them || {};
  const cb = () => { S.chuan_bi = S.chuan_bi || { thuLiem: false, ngoai: ['Thuốc cầm máu', '', '', ''], nguong: 0.35 }; return S.chuan_bi; };
  const thuTu = () => { const ds = (S.kn_van || []).filter(id => KN.get(id) && KN.get(id).loai === 'cong_phap' && (KN.get(id).hieu_ung_chu_dong || []).length); S.kn_uu = (S.kn_uu || []).filter(id => ds.includes(id)).concat(ds.filter(id => !(S.kn_uu || []).includes(id))); return S.kn_uu; };
  T.cbt = {
    tit: 'Chuẩn bị trận',
    ve() {
      const c = cb(), ds = thuTu();
      const vk = (S.kn_van || []).map(id => KN.get(id)).find(k => k && k.loai === 'vo_ki' && (k.hieu_ung_chu_dong || []).length), cf = window.CHIEN ? CHIEN.CF : null;
      let h = `<p class="m">Trận diễn ra theo thời gian thật: <b>đánh thường</b> mỗi ~1 giây (không bao giờ chặn chiêu); mỗi <b>công pháp</b> đang vận tự ra khi hết hồi chiêu riêng (bắt đầu trận ở nửa hồi chiêu), sau mỗi kĩ năng nghỉ 0,2 giây. Chỉ kĩ năng <b>đang vận</b> mới dùng được trong trận.</p><h3>Đánh thường</h3><p style="margin:2px 0">${vk ? `<b>${esc(vk.hieu_ung_chu_dong[0].ten || vk.ten)}</b> <span class="m">(võ kĩ «${esc(vk.ten)}») · ×${+((vk.hieu_ung_chu_dong[0].he_so_sat_thuong || 1) * (cf ? cf.thuongHs : 0.5)).toFixed(2)}, không tốn tài nguyên</span>` : `<b>Tay không</b> <span class="m">· ×${cf ? cf.tayKhong : 0.4}; vận một võ kĩ để đánh thường mạnh hơn</span>`}</p><h3>Thứ tự ưu tiên công pháp</h3><p class="m" style="margin:0 0 4px">Khi nhiều công pháp cùng sẵn sàng, ra theo thứ tự này. Tâm pháp tự ra buff theo hồi chiêu riêng, không chiếm ô công pháp.</p>`;
      h += ds.length ? ds.map((id, i) => { const k = KN.get(id), e = k.hieu_ung_chu_dong[0]; return `<div class="row" style="align-items:center;gap:6px;margin:3px 0"><b style="min-width:18px">${i + 1}.</b><span style="flex:1">${esc(e.ten || k.ten)} <span class="m">${k.loai === 'tam_phap' || e.muc_tieu === 'ban_than' ? 'tâm pháp tự ra buff' : '×' + e.he_so_sat_thuong} · hồi chiêu ~${window.CHIEN ? CHIEN.cdGiay(e).toFixed(1).replace('.', ',') : '?'} s · ${esc(heTen(k.nguyen_to))}${e.tieu_hao ? ' · ' + Object.entries(e.tieu_hao).map(([a, v]) => v + ' ' + ({ noi_cong: 'NC', the_luc: 'TL', tam_luc: 'TâmL', thuc_hai: 'TâmL', khi_huyet: 'KH' }[a] || a)).join(', ') : ''}</span></span><button class="u-btn" data-up="${i}" ${i ? '' : 'disabled'}>↑</button><button class="u-btn" data-dn="${i}" ${i < ds.length - 1 ? '' : 'disabled'}>↓</button></div>`; }).join('') : '<p class="m">Chưa vận công pháp / tâm pháp nào có chiêu chủ động (phím K).</p>';
      h += `<h3>Thu liễm</h3><label class="row" style="gap:6px;align-items:center"><input type="checkbox" id="cb_tl" ${c.thuLiem ? 'checked' : ''}> Ra tay có chừng mực: không dùng chiêu nặng (hệ số > 1,2), sát thương giảm; địch còn ≤ 15% thì dừng, không lấy mạng.</label>`;
      h += `<h3>Ngoại vật (tự dùng khi khí huyết dưới ngưỡng)</h3><div class="row" style="gap:6px;flex-wrap:wrap">${c.ngoai.slice(0, window.MK ? MK.cur().ngoai_vat : 4).map((v, i) => `<select data-nv="${i}"><option value="">— ô ${i + 1} trống —</option>${VAT.map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select>`).join('')}</div>`;
      h += `<p class="m">Trong túi: ${VAT.map(x => `${x} ×${S.tui[x] || 0}`).join(' · ')}. Mỗi trận dùng tối đa 4 lần, mỗi lần mất 0,5 giây. Số ô ngoại vật theo đại cảnh giới (hiện ${window.MK ? MK.cur().ngoai_vat : 4}).</p><label>Ngưỡng: <select id="cb_ng">${[0.25, 0.35, 0.5].map(x => `<option value="${x}" ${x === c.nguong ? 'selected' : ''}>${x * 100}%</option>`).join('')}</select></label>`;
      h += `<h3>Hộ thân</h3><p class="m">Chưa có vật hộ thân (sẽ có ở cửa hàng, P6).</p>`;
      return h;
    },
    gan(nt) {
      const c = cb(), ds = thuTu(), doi = (i, j) => { [ds[i], ds[j]] = [ds[j], ds[i]]; S.kn_uu = ds; U.ngan.ve(); };
      nt.querySelectorAll('[data-up]').forEach(b => b.onclick = () => doi(+b.dataset.up, +b.dataset.up - 1));
      nt.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => doi(+b.dataset.dn, +b.dataset.dn + 1));
      const t = nt.querySelector('#cb_tl'); if (t) t.onchange = () => { c.thuLiem = t.checked; };
      nt.querySelectorAll('[data-nv]').forEach(s => s.onchange = () => { c.ngoai[+s.dataset.nv] = s.value; });
      const g = nt.querySelector('#cb_ng'); if (g) g.onchange = () => { c.nguong = +g.value; };
    }
  };
  // nút mở từ ngăn Kĩ năng
  if (T.kn) { const ve = T.kn.ve, gan = T.kn.gan; T.kn.ve = function () { return `<div class="row" style="margin-bottom:6px"><button class="u-btn son" id="kn_cbt">⚔ Chuẩn bị trận</button></div>` + ve.apply(this, arguments); }; T.kn.gan = function (nt) { gan.apply(this, arguments); const b = nt.querySelector('#kn_cbt'); if (b) b.onclick = () => U.mo('cbt'); }; }
})();
