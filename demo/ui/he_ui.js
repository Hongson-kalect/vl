/* Giao diện cho hệ kĩ năng (P3): ngăn "Kĩ năng" (phím K), ngăn "Công Pháp Các", nút "Xin chỉ giáo" với NPC có võ. Dùng khung ngăn kéo U.them của ngan_keo.js. */
(function () {
  if (!window.UI || !window.KN) return;
  const U = window.UI, esc = U.esc, T = U.them = U.them || {};
  const mauCss = { trang: '#8a8a8a', xanh: '#2f7a46', tim: '#7a3d9a', vang: '#b8860b', do: '#b0281c' };
  const nhan = (k, m) => `<b>${esc(k.ten)}</b> <span style="color:${mauCss[window.MB && m != null ? MB.M[m] : KN.mau(k)]}">● ${window.MB && m != null ? 'bản ' + MB.ten(m) : KN.tenMau(k)}</span> <span class="m">${window.MB ? '· ' + KN.tenPham(k) + ' · ' : ''}${KN.LOAI_TEN[k.loai]}${KN.kinh(k) ? ' · kình ' + KN.KINH_TEN[KN.kinh(k)] : ''}${k.hanh ? ' · hành ' + KN.HANH_TEN[k.hanh] : ''}${k.binh_khi ? ' · ' + esc(NV.TEN_TC[k.binh_khi] || k.binh_khi) : ''} · nấc ${k.nac_bat_dau}–${k.nac_toi_da}${k.gioi && window.BCP ? ` · <b>${esc(BCP.nhanGioi(k))}</b>` : ''}</span>`;
  const TEN_CS = { khi_huyet: 'Khí huyết', noi_cong: 'Nội lực', the_luc: 'Thể lực', thuc_hai: 'Thức hải', tan_cong: 'Tấn công', phong_ngu: 'Phòng ngự', toc_do: 'Tốc độ', hoi_tam: 'Hội tâm', chinh_xac: 'Chính xác', ne_tranh: 'Né tránh', xuyen_giap: 'Xuyên giáp', hut_mau: 'Hút máu' };
  const bd = k => Object.entries(k.chi_so_bi_dong || {}).map(([c, v]) => `${TEN_CS[c] || (typeof STATN !== 'undefined' && STATN[c]) || c} +${Math.round(v * 100)}%`).join(', ');
  // Mô hình E: võ kĩ = đánh thường (chiêu đầu × hệ số thường); công pháp = kĩ năng tự ra khi hết hồi chiêu; tâm pháp tự ra buff theo hồi chiêu
  const ttTxt = h => (h.trang_thai_xau || []).length ? ' · ' + h.trang_thai_xau.map(t => esc(t.trang_thai.replace(/_/g, ' '))).join(', ') : '';
  const chuDong = k => { const h = (k.hieu_ung_chu_dong || [])[0]; if (!h || !window.CHIEN) return ''; const cf = CHIEN.CF, cd = CHIEN.cdGiay(h).toFixed(1).replace('.', ',');
    if (k.loai === 'vo_ki') return `${esc(h.ten)} · đánh thường ×${+((h.he_so_sat_thuong || 1) * cf.thuongHs).toFixed(2)}${ttTxt(h)}`;
    if (h.muc_tieu === 'ban_than') return `${esc(h.ten)} · tự vận (buff ${h.thoi_gian_nhip || cf.nhipBuff} s) · hồi chiêu ~${cd} s`;
    return `${esc(h.ten)}${h.he_so_sat_thuong ? ' ×' + h.he_so_sat_thuong : ''}${ttTxt(h)} · tốn ~${CHIEN.theTonPct(k, (S.kn[k.id] || {}).tang)}% Thế · hồi chiêu ${cd} s`; };

  T.kn = {
    tit: 'Kĩ năng',
    ve() {
      NV.dam(); const th = KN.thucHai(), ids = Object.keys(S.kn), mk = window.MK, xk = KN.xungKhac ? KN.xungKhac() : [];
      const oHtml = mk ? `<p class="m" style="margin:2px 0 6px">${mk.O.map(k => `${mk.TEN_O[k]} ${mk.cur().o[k] ? mk.dung(k) + '/' + mk.cur().o[k] : '—/0'}`).join(' · ')}</p>` : '';
      const xkHtml = xk.length ? `<p style="color:#a02a2a;margin:2px 0 6px"><b>Cảnh báo:</b> ${xk.map(p => esc(p[0]) + ' ⚔ ' + esc(p[1])).join('; ')} kình nghịch nhau: hấp thụ tu vi giảm, đột phá −${Math.round(KN.CF.kinh.xungDp * KN.phatKinh() * 100)}%, tu luyện có thể tẩu hoả nhập ma.</p>` : KN.congHuong(KN.vanKinh()) ? '<p class="m" style="margin:2px 0 6px">Cộng hưởng kình: mọi công pháp đang vận cùng một kình, hấp thụ tu vi +10%.</p>' : '';
      const gh = window.DP && DP.ghep ? DP.ghep(S, S.kn || {}) : null, QH = { '2': 'rất sinh', '1': 'sinh', '0': 'thường', '-1': 'khắc', '-2': 'rất khắc' };
      const ghepHtml = gh && gh.chinh ? `<p class="m" style="margin:2px 0 6px">Tâm pháp chính: <b>${esc(KN.get(gh.chinh).ten)}</b>${gh.phu.length ? ' · phụ: ' + gh.phu.map(o => esc(KN.get(o.id).ten) + ' (' + QH[o.q] + ')').join(', ') : ''} · tu vi ×${DP.T(S).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}. Bộ phụ giữ chiêu; chỉ số của nó: 100 / 75 / 50 / 25 / 10 % từ rất sinh đến rất khắc.</p>` : '';
      const kinhHtml = ghepHtml + `<p class="m" style="margin:2px 0 6px">Kình trong trận (theo tâm pháp chính): <b>${KN.KINH_TEN[KN.kinhChinh()]}</b>. Khắc: Nhu → Cương → Âm → Dương → Nhu.</p>`;
      let h = oHtml + kinhHtml + xkHtml + `<div class="o3"><span>Thức hải</span><b>${th.dung}/${th.max}</b><span class="m">vận theo thứ tự; bộ sau không vừa thì tự hạ tầng hoặc tắt</span></div>`;
      // đang lĩnh hội thì phải thấy ở đây: trước đây vừa mua sách xong, mở bảng này vẫn báo «Chưa học kĩ năng nào» (bấm thử 2026-12-23)
      const dl = Object.keys(S.kn_hoc || {}).filter(id => KN.get(id));
      if (dl.length) h += '<h3>Đang lĩnh hội</h3>' + dl.map(id => { const x = S.kn_hoc[id]; return `<div style="margin:6px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)">${nhan(KN.get(id), window.MB ? (x.m == null ? 2 : x.m) : null)}<div class="m">${Math.floor(x.td)}/${x.can} · còn ≈ ${HT.uocGio((x.can - x.td) / HT.tocHoc(id))} «Tĩnh toạ hấp thụ / lĩnh hội» ở nhà hoặc nơi tu luyện</div></div>`; }).join('');
      if (!ids.length && dl.length) return h;
      if (!ids.length) return h + '<p class="m">Chưa học kĩ năng nào. Ở làng, hỏi <b>nhà trưởng thôn</b> xin bí kíp nhập môn; lên trấn có <b>võ quán</b>, thành có <b>Công Pháp Các</b>; xin <b>thầy chỉ giáo</b> (NPC võ nhân thân thiện), hoặc gặp cơ duyên.</p>';
      ['tam_phap', 'cong_phap', 'vo_ki'].forEach(lo => {
        const ds = ids.filter(id => KN.get(id) && KN.get(id).loai === lo); if (!ds.length) return;
        h += `<h3>${KN.LOAI_TEN[lo]}${lo === 'vo_ki' ? ' (đánh thường, 1 ô)' : lo === 'cong_phap' ? ' (kĩ năng, tự ra khi hết hồi chiêu)' : ' (bị động + buff tự ra)'}</h3>`;
        ds.forEach(id => {
          const k = KN.get(id), s = S.kn[id], van = S.kn_van.includes(id), tu = S.kn_tu === id, ot = mk && !van ? mk.oTrong(k) : { ok: true }, lyVan = !s.tang ? 'đủ tầng 1 mới vận được' : ot.ok ? '' : (ot.max ? `ô ${mk.TEN_O[ot.nhom]} đầy ${ot.dung}/${ot.max}` : `${mk.TEN_O[ot.nhom]} chưa mở`);
          h += `<div style="margin:6px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5)">${nhan(k, window.MB ? MB.cua(S, id) : null)}<div class="m">Tầng ${s.tang}/${k.so_tang}${s.tang < k.so_tang ? ` · ${Math.round(s.td)}%` : ' · viên mãn'} · nấc của tầng ${KN.nacTang(k, s.tang)} (uy lực ×${(KN.r(k, s.tang) * (window.MB ? MB.hs(S, id) : 1)).toFixed(2)}) · thức hải ${KN.chiPhi(k, s.tang)}${van ? (th.tang[id] === s.tang ? '' : th.tang[id] ? ` · <b style="color:#a02a2a">đang vận hạ tầng ${th.tang[id]}</b>` : ' · <b style="color:#a02a2a">tắt: không đủ thức hải</b>') : ''}${s.tang < k.so_tang && KN.thieuCs(k, s.tang + 1).length ? ` · <b style="color:#a02a2a">lên tầng ${s.tang + 1} cần: ${esc(KN.thieuCs(k, s.tang + 1).join('; '))}</b>` : ''}</div><div class="m">Bị động: ${bd(k) || '—'}</div><div class="m">Chủ động: ${chuDong(k) || '—'}</div>${window.BCP ? BCP.html(id) : ''}` +
            `<div class="row" style="margin-top:4px"><button class="u-btn${van ? ' son' : ''}" data-kv="${id}" ${lyVan ? 'disabled' : ''}>${van ? 'Đang vận · thôi' : 'Vận'}</button>${lyVan ? `<span class="m" style="align-self:center">${lyVan}</span>` : ''}<button class="u-btn${tu ? ' son' : ''}" data-kt="${id}">${tu ? 'Đang chú tâm tu luyện' : 'Chú tâm tu luyện'}</button></div></div>`;
        });
      });
      return h + '<p class="m">Tu luyện ở nơi tu luyện, võ quán (luyện tập) hoặc nghe giảng. Nơi hợp kình (lò rèn cho Dương, sông hồ cho Nhu…) nhanh hơn.</p>';
    },
    gan(nt) {
      nt.querySelectorAll('[data-kv]').forEach(b => b.onclick = () => { KN.van(b.dataset.kv, !S.kn_van.includes(b.dataset.kv)); render(); U.ngan.ve(); });
      if (window.BCP) BCP.gan(nt, () => { render(); U.ngan.ve(); });
      nt.querySelectorAll('[data-kt]').forEach(b => b.onclick = () => { S.kn_tu = b.dataset.kt; U.ngan.ve(); });
    }
  };

  T.cpc = {
    tit: 'Bí tịch',
    ve() {
      NV.dam(); const c = U.st.cpc || {}, ch = KN.chanMua(); let ds = c.chi === 'tan_thu' ? KN.tanThu(c.dd) : KN.hang(); if (c.chi === 'pho_bien') ds = ds.filter(k => k.nguon === 'pho_bien' && ['ha', 'trung'].includes(k.pham));
      let h = `<p class="m">${c.chi === 'pho_bien' ? 'Võ quán: võ học phổ biến.' : c.chi === 'tan_thu' ? 'Trưởng thôn cất mấy cuốn bí kíp nhập môn cho người trẻ trong làng (nửa giá).' : 'Công Pháp Các: kĩ năng công khai của vùng'} · hàng tới nấc ${KN.tranNac()} · bạc ${S.bac}${ch ? ` · <b style="color:#a02a2a">không bán: ${esc(ch)}</b>` : ''}</p>`;
      if (!ds.length) return h + '<p class="m">Không có bí tịch hợp.</p>';
      if (window.MB) { const d = new Set(ds.filter(k => S.kn[k.id] && MB.nut(k))); ds = [...d, ...ds.filter(k => !d.has(k))]; }   // cuốn đã học mà ở đây có bản tốt hơn: lên đầu
      ds.slice(0, 60).forEach(k => {
        const r = KN.lyDoKhongHoc(k), g = KN.giaNoi(k), co = !!S.kn[k.id], doi = co && window.MB ? MB.nut(k) : '';
        h += `<div style="margin:6px 0;padding:6px 8px;border:1px solid #b39a68;border-radius:6px;background:rgba(255,250,235,.5);${co && !doi ? 'opacity:.55' : ''}">${nhan(k, window.MB ? MB.hang(k) : null)}<div class="m">${esc(k.mo_ta || '')}</div><div class="m">Bị động: ${bd(k) || '—'} · thức hải ${KN.chiPhi(k, 1)}${k.tu_chat_can && k.loai !== 'vo_ki' ? ` · tư chất ${esc(NV.TEN_TC[k.tu_chat_can.khoa] || k.tu_chat_can.khoa)} ${NV.MUC[k.tu_chat_can.muc] || 0}+` : ''}</div>` +
          `<div class="row" style="margin-top:4px">` + (doi ? doi + '</div></div>' : `<button class="u-btn son" data-km="${k.id}" ${co || r.length || ch || S.bac < g ? 'disabled' : ''}>Mua ${g} bạc</button><span class="m" style="align-self:center">${co ? 'đã học' : r.length ? esc(r.join('; ')) : S.bac < g ? 'thiếu bạc' : ''}</span></div></div>`);
      });
      return h;
    },
    gan(nt) { nt.querySelectorAll('[data-km]').forEach(b => b.onclick = () => { KN.mua(b.dataset.km); render(); U.ngan.ve(); }); nt.querySelectorAll('[data-mb]').forEach(b => b.onclick = () => { MB.mua(b.dataset.mb); render(); U.ngan.ve(); }); }
  };

  // NPC: "Xin chỉ giáo"
  const goc = window.npcAct;
  window.npcAct = function (id, a) {
    if (a !== 'chi_giao') return goc.apply(this, arguments);
    const p = NPCS[id]; if (!p || p.node !== S.node || S.dang) return; NV.dam();
    S.npcMsg = KN.chiGiao(p); S.chan = null; render();
  };
  // chèn nút vào hộp thoại: hoi_thoai.js dựng chuỗi nút; thêm sau khi vẽ
  const obs = new MutationObserver(() => {
    const p = S.npc !== null && S.npc !== undefined && NPCS[S.npc]; if (!p || !KN.laThay(p)) return;
    document.querySelectorAll('.chon').forEach(c => { if (c.querySelector('[data-na="chi_giao"]') || !c.querySelector('[data-na="chao"]')) return;
      const b = document.createElement('button'); b.className = 'u-btn'; b.dataset.na = 'chi_giao'; b.innerHTML = '▸ Xin chỉ giáo<small>học võ · cần thân thiện</small>'; b.onclick = () => npcAct(p.id, 'chi_giao');
      const nho = c.querySelector('[data-na="nho"]'); nho ? nho.after(b) : c.appendChild(b); });
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();
