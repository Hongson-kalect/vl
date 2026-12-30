/* BẢNG TUYỂN gia đinh (2026-12-27, người dùng: thuê là treo bảng, NPC tự cân nhắc đến xin — không ép người ở gần).
   - Chủ (người chơi hoặc NPC) treo: vai + mức công. Sang tháng, người đang rảnh quanh đó TỰ CÂN NHẮC (CN «xin_viec_nha_*») và nộp đơn vào bảng hợp nhất;
     mỗi người chỉ nộp một nơi một tháng. Chủ chọn trong số người nộp: người chơi bấm «Nhận», NPC so lợi với công (hàm sẵn có ở nha_h2.js).
   - NPC treo mà không ai nộp thì tăng công (tới trần), lâu quá thì gỡ. Người chơi cũng nộp đơn vào bảng của NPC được.
   Dữ liệu: S.gd.bang = { 'nha|vai': { nha, k, m, t, don: [id NPC | 'nc'] } }. Tắt (quay lại thuê ngay, để so đo): ?bang=0. Số tạm ở TB.CF. */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || !window.NHA || !NHA.tb || !window.CN || !CN.hd || !CN.hd.xin_lam_hau || /[?&]bang=0(&|$)/.test(location.search)) return;
  const CF = { han: 6, muc: [1, 1.25, 1.5, 2], tran: 1.5, thach: 0.3, xa: 0.3, ruiVien: 0.5, ruiTT: 0.8, cungNghe: 0.5, chenh: 0.6, hien: 5, nhieu: 0.15 };   // tạm
  const VAI = { lam: 'Người làm', vien: 'Hộ viện', hau: 'Người hầu', su: 'Gia sư', tt: 'Tuỳ tùng' };
  const TB = window.TBANG = { CF, VAI };
  const T = NHA.tb, loaiVai = k => (/^hau/.test(k) ? 'hau' : k);
  const ds = () => (S.gd && S.gd.bang) || (S.gd && (S.gd.bang = {})) || {};
  const nhaDs = () => (S.gd && S.gd.nha) || {};
  const song = p => p && !p.chet && !p.vo && !(p.giam > S.ngay);
  const chu = h => h.ds.find(i => i !== 'nc' && song(NPCS[i]));
  const ranh = (p, h) => song(p) && !p.di && p.gdinh == null && !h.ds.includes(p.id) && !(window.HV && Object.values(S.hv || {}).some(c => c.id === p.id));
  const coKhaNang = (p, h, k) => (k === 'vien' ? (p.nac || 1) >= 3 : k === 'su' ? T.chonHoc(h, p).length > 0 : true);   // làm được về mặt cơ học
  const kin = (p, h) => h.ds.some(i => i !== 'nc' && NPCS[i] && window.GD && GD.nguoiNha(NPCS[i], p));
  TB.bang = (nha, k) => ds()[nha + '|' + k];
  TB.co = nha => Object.values(ds()).some(b => b.nha === nha);
  TB.treo = (nha, k, m) => { const v = loaiVai(k); ds()[nha + '|' + v] = { nha, k: v, m: m || 1, t: TH.idx(), don: [] }; T.dem('bang_treo'); };
  TB.go = (nha, k) => { const key = nha + '|' + loaiVai(k), b = ds()[key], h = nhaDs()[nha];
    if (b && b.don.includes('nc') && !S.lamThue) log(`Nhà ${(h && NPCS[chu(h)] || {}).ten || 'đó'} gỡ bảng, không nhận bạn.`, 'm');
    delete ds()[key]; };

  // ---------- người xin việc tự cân nhắc ----------
  const G = () => CN.G(), L = a => CN.L(a), Y = CN.dangKyYT;
  // đi làm mất matDinh tinh lực: người đang tu tính giá bằng đúng giá chủ nhà tính cho phần tinh lực đó (giaTu), người không tu chỉ mất phần việc
  Y('mat_gio_tu', { tinh: c => NHA.CF2.matDinh * L(c.a) * (c.a.k ? NHA.CF2.giaTu : 1), nhay: { tang: ['tham_vo', 'mo_cuong'], giam: ['an_phan', 'tham'] }, ghi: 'mất phần tinh lực khi đi làm' });
  Y('doi_cho_o', { tinh: c => (c.xa ? CF.xa * G() : 0), nhay: { tang: ['thuong_gia_dinh', 'nhat_gan'] }, ghi: 'phải dọn sang nơi khác' });
  Y('rui_ho_ve', { tinh: c => (c.rui || 0) * L(c.a), nhay: { tang: ['nhat_gan', 'da_nghi'], giam: ['dung_cam', 'hieu_thang'] }, ghi: 'việc đỡ đòn, giữ nhà: có thể bị thương' });
  Y('hop_tay_nghe', { tinh: c => (c.hopNghe ? CF.cungNghe * G() : 0), ghi: 'đúng nghề mình biết' });
  // không yếu tố cũ nào nói chuyện vị thế: người đại cảnh giới cao ngại đứng dưới người thấp hơn
  const daiCua = n => (window.GC ? GC.dai(n || 1) : 1);
  Y('ha_minh_duoi', { tinh: c => CF.chenh * Math.max(0, daiCua(c.a.nac) - daiCua(c.chuNac)) * L(c.a), nhay: { tang: ['hu_vinh', 'tu_trong', 'khinh_nguoi'], giam: ['tham'] }, ghi: 'làm thuê cho người thấp hơn mình cả đại cảnh giới' });
  const HAI = { lam: 0.4, hau: 1, vien: 0.3, su: 0, tt: 0.6 };   // đi ở hạ mình tới đâu
  Object.keys(VAI).forEach(k => CN.dangKyHD('xin_viec_nha_' + k, { nhu: 'thieu_tien', loi: ['cong_viec', 'quy_nguoi', 'hop_tay_nghe'],
    hai: [['tu_ai_lam_hau', HAI[k]], 'mat_gio_tu', 'doi_cho_o', 'rui_ho_ve', 'ha_minh_duoi'], nhieu: () => CF.nhieu * G() }));
  const hoi = (p, b, h, m) => {
    const k = b.k, cong = NHA.luong(p, k, m), c = chu(h);
    const a = h.ds.includes('nc') ? (typeof hcEff === 'function' ? hcEff(p) : p.hc || 0) : kin(p, h) ? 40 : 0;
    const r = CN.xet(p, 'xin_viec_nha_' + k, { khoa: TH.idx() + '|' + b.nha, aff: a, chu: c, chuNac: Math.max(1, ...h.ds.map(i => (i === 'nc' ? S.nac : (NPCS[i] || {}).nac) || 1)), than: kin(p, h), cong, xa: p.node !== h.nut,
      rui: k === 'vien' ? CF.ruiVien * 0.1 : k === 'tt' ? CF.ruiTT * 0.1 : 0, hopNghe: k === 'lam' && p.ng && Object.keys(p.ng).length > 0 });
    return r.diem;
  };
  /* Mặc cả: giá sàn = mức công thấp nhất người đó còn muốn đi làm; giá mong = sàn cộng phần thách theo tính cách (người tham còn thách trên cả giá chủ treo).
     Giá mong quá tran × giá treo thì không nộp đơn. */
  const thach = p => Math.max(0, Math.min(CF.thach, CF.thach * CN.tg(p, 'tham', 'co_hoi', 'khinh_nguoi', 'hu_vinh') - CF.thach / 2 * CN.tg(p, 'an_phan', 'nhat_gan')));
  const giaMong = (p, b, h) => {
    const du = m => hoi(p, b, h, m) > CF.nhieu * G(); let lo = 0.5, hi = b.m * CF.tran;
    if (!du(hi)) return null;
    if (du(lo)) hi = lo; else for (let i = 0; i < 6; i++) { const g = (lo + hi) / 2; if (du(g)) hi = g; else lo = g; }
    const t = thach(p), tuc = Math.max(0, Math.min(1, 1 - (p.bac || 0) / (3 * L(p))));
    const m = Math.round(Math.max(hi * (1 + t), b.m * (1 + t / 2 * (1 - tuc))) * 20) / 20;
    return m <= b.m * CF.tran ? m : null;
  };
  // một tháng: gỡ bảng của nhà đã mất, bỏ đơn hết hiệu lực, người rảnh chọn MỘT bảng hợp nhất để nộp
  TB.thang = () => {
    if (!S.gd) return; const bs = ds(), H = nhaDs();
    for (const [key, b] of Object.entries(bs)) { const h = H[b.nha];
      if (!h || !h.ds.length || (b.k !== 'hau' && h[b.k] != null) || (b.k === 'hau' && !NHA.hauTrong(h))) { TB.go(b.nha, b.k); continue; }
      if (TH.idx() > b.t + CF.han) { TB.go(b.nha, b.k); continue; }
      b.don = b.don.filter(i => i === 'nc' && !S.lamThue); b.gia = {}; }   // người xin cân nhắc lại mỗi tháng
    const mo = Object.values(bs).filter(b => TH.idx() > b.t); if (!mo.length) return;
    const gan = new Map(mo.map(b => [b, new Set(T.quanh(H[b.nha].nut))]));
    const daNop = new Set(Object.values(bs).flatMap(b => b.don));
    for (const p of NPCS) {
      if (!song(p) || p.gdinh != null || daNop.has(p.id)) continue;
      let tot = null, diem = -1, mong = 0;
      for (const b of mo) { const h = H[b.nha]; if (!gan.get(b).has(p.node) || !ranh(p, h) || !coKhaNang(p, h, b.k)) continue; const m = giaMong(p, b, h); if (m == null) continue; const d = hoi(p, b, h, m); if (d > diem) { diem = d; tot = b; mong = m; } }
      if (tot) { tot.don.push(p.id); tot.gia[p.id] = mong; T.dem('bang_don'); if (mong > tot.m) T.dem('bang_mac_ca'); }
    }
  };
  // ---------- chủ chọn ----------
  const giaCua = (b, i) => (i !== 'nc' && b.gia && b.gia[i]) || b.m;
  const nhan = (nha, h, b, id) => {
    const k = b.k === 'hau' ? NHA.hauTrong(h) : b.k; if (!k) return null;
    if (id === 'nc') { h.nc = k === 'lam' ? 'lam' : 'hau'; S.lamThue = { nha, k: h.nc, t0: TH.idx() }; (h.cong || (h.cong = {}))[k] = b.m; TB.go(nha, b.k); return S; }
    const p = NPCS[id]; if (!p || !ranh(p, h)) return null;
    NHA.thueTay(nha, h, k, p, giaCua(b, +id)); if (k === 'lam') h.thuKy = 0; TB.go(nha, b.k); return p;
  };
  TB.nhan = nhan;
  // NPC làm chủ (nha_h2.js gọi thay cho thuê ngay): chưa có bảng thì treo; có đơn thì xếp như cũ rồi so lợi với công
  TB.chu = (nha, h, k, dang, xep) => {
    const b = TB.bang(nha, k); if (!b) { TB.treo(nha, k, (h.mCong && h.mCong[loaiVai(k)]) || 1); return null; }
    const o = b.don.map(i => (i === 'nc' ? S : NPCS[i])).filter(p => p === S || ranh(p, h));
    if (!o.length) { if (TH.idx() > b.t + CF.han) TB.go(nha, b.k); else if (TH.idx() > b.t) { b.m = Math.min(NHA.CF2.mTran, b.m + NHA.CF2.mBuoc); T.dem('chao_tang'); } return null; }
    const gia = x => giaCua(b, x === S ? 'nc' : x.id), xepO = xep(o); if (!dang) xepO.sort((x, y) => (gia(x) > b.m) - (gia(y) > b.m));   // không có phép tính lãi (hộ viện, gia sư): người nhận giá treo đứng trước người đòi thêm
    const p = xepO.find(x => !dang || dang(x, giaCua(b, x === S ? 'nc' : x.id)));   // người đầu danh sách mà giá đòi còn có lãi
    if (!p) { if (!dang(xepO[0], b.m)) { if (b.m <= 1) TB.go(nha, b.k); else b.m = Math.max(1, b.m - NHA.CF2.mBuoc); } return null; }   // cả giá treo cũng lỗ thì hạ; chỉ vì đòi cao thì chờ
    const r = nhan(nha, h, b, p === S ? 'nc' : p.id);
    if (r === S) log(`${(NPCS[chu(h)] || {}).ten || 'Chủ nhà'} nhận bạn vào làm (công ${NHA.luong(S, S.lamThue.k)} bạc/tháng).`, 'g');
    return r === S ? null : r;
  };

  // ---------- người chơi: nút trên bảng nhà ----------
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nut = (l, t) => `<button class="u-btn" data-nha="${l}">${t}</button>`;
  const l0 = NHA.lam;
  NHA.lam = lenh => {
    const [c, a, b2] = lenh.split(':'), h = nhaDs()[S.nhaO];
    if (c === 'treo') { if (!h) return; if (S.node !== h.nut) return log('Về tới nhà mới làm được.', 'b'); TB.treo(S.nhaO, a, +b2 || 1); log(`Bạn treo bảng tìm ${VAI[loaiVai(a)].toLowerCase()}. Sang tháng ai muốn làm sẽ đến xin.`, 'm'); }
    else if (c === 'gobang') { if (h) TB.go(S.nhaO, a); }
    else if (c === 'nhan') { const bg = h && TB.bang(S.nhaO, a), p = bg && nhan(S.nhaO, h, bg, +b2); if (p) log(`Bạn nhận ${p.ten} làm ${VAI[bg.k].toLowerCase()}, công ${NHA.luong(p, bg.k)} bạc/tháng.`, 'g'); else log('Người này không còn rảnh.', 'b'); }
    else if (c === 'ung') { const bg = TB.bang(a, b2); if (!bg || S.lamThue) return; if (!bg.don.includes('nc')) bg.don.push('nc'); log('Bạn đã ghi tên vào bảng. Chủ nhà sẽ xem khi sang tháng.', 'm'); }
    else return l0(lenh);
    if (typeof render === 'function') render();
  };
  const m0 = NHA.html;
  NHA.html = () => {
    const d = document.createElement('div'); d.innerHTML = m0();
    // nút «Thuê …» cũ cho biết vai nào đang trống; thay bằng treo bảng
    const trong = [...d.querySelectorAll('[data-nha^="thue:"]')].map(x => { const k = loaiVai(x.dataset.nha.split(':')[1]); x.remove(); return k; });
    d.querySelectorAll('[data-nha^="xin_lam:"],[data-nha^="xin_hau:"]').forEach(x => x.remove());
    d.querySelectorAll('.m').forEach(x => { if (/^Xin làm gia đinh/.test(x.textContent)) x.remove(); });
    let r = d.innerHTML; const h = nhaDs()[S.nhaO];
    if (h) {
      for (const b of Object.values(ds()).filter(b => b.nha === S.nhaO)) {
        const don = b.don.filter(i => NPCS[i]).sort((x, y) => (NPCS[y].nac || 1) - (NPCS[x].nac || 1) || giaCua(b, x) - giaCua(b, y)), hien = don.slice(0, CF.hien);
        r += `<div class="tb-dong" data-bang="${b.k}"><b>Bảng tìm ${VAI[b.k].toLowerCase()}</b><span class="m">công ×${String(b.m).replace('.', ',')} · ${don.length ? don.length + ' người xin' : TH.idx() > b.t ? 'chưa ai xin' : 'chờ sang tháng'}</span>`
          + hien.map(i => `<div class="tb-nguoi"><span class="cdp" data-cd="${i}" data-k="bust"></span><span>${e(NPCS[i].ten)} <small>${window.CG ? e(CG.nhan(NPCS[i].nac || 1).split('· ').pop()) + ' · ' : ''}${giaCua(b, i) > b.m ? 'đòi ' : 'nhận '}${NHA.luong(NPCS[i], b.k, giaCua(b, i))} bạc/tháng${giaCua(b, i) > b.m ? ` (treo ${NHA.luong(NPCS[i], b.k, b.m)})` : ''}</small></span>${nut('nhan:' + b.k + ':' + i, 'Nhận')}</div>`).join('')
          + nut('gobang:' + b.k, 'Gỡ bảng') + '</div>';
      }
      if (S.node === h.nut) for (const k of [...new Set(trong)]) if (!TB.bang(S.nhaO, k))
        r += `<div class="tb-treo"><span>${VAI[k]}</span><small>treo bảng, công</small>${CF.muc.map(m => nut('treo:' + k + ':' + m, `×${String(m).replace('.', ',')}`)).join('')}</div>`;
    }
    if (!S.lamThue) for (const b of Object.values(ds())) {
      const z = nhaDs()[b.nha]; if (!z || z.nut !== S.node || z.ds.includes('nc') || (b.k !== 'lam' && b.k !== 'hau')) continue;
      const ten = (NPCS[chu(z)] || {}).ten || '?';
      r += b.don.includes('nc') ? `<div class="m">Đã ghi tên ở nhà ${e(ten)}, chờ chủ xem.</div>` : nut(`ung:${b.nha}:${b.k}`, `Xin làm ${VAI[b.k].toLowerCase()} nhà ${e(ten)} (${NHA.luong(S, b.k, b.m)}/tháng)`);
    }
    return r;
  };
})();
