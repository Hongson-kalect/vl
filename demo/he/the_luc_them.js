/* N12e–g (the_gioi/128 phụ lục E; chốt 2026-12-16 «làm cả ba»). Nạp sau tra_dua.js. Mọi số: tạm.
   e) Thế lực trả đũa NGƯỜI CHƠI: hạ / cướp người của họ thì ghi nợ; người đứng đầu cảnh cáo, hoặc cử người tới đòi (trả bạc / đánh / lánh). Tắt: ?tdnc=0.
   f) Treo thưởng truy nã: nha môn trích quỹ thuế, thế lực yếu thế trích túi người đứng đầu; NPC và người chơi săn lấy thưởng. Tắt: ?tna=0.
   g) Thế lực giữ điểm tài nguyên: người ngoài tới lấy phải nộp phần, thù sâu thì bị cấm; phe mạnh hơn giành lại. Tắt: ?cd=0. */
(function () {
  'use strict';
  if (!window.TLD || !window.TH || !window.XH || !window.QH || typeof NPCS === 'undefined') return;
  const bat = k => !new RegExp('[?&]' + k + '=0(&|$)').test(location.search);
  const T = window.TLT = { dem: {} };
  const CF = T.CF = {
    nc: bat('tdnc'), tna: bat('tna'), cd: bat('cd'),
    ncNang: { kt_giet: 3, kt_gia: 1, kt_vat: 1, kt_tin: 0.7, kt_tha: 0.5 }, ncCho: 2, ncCach: 6, ncPhai: 0.15, ncGia: 2, ncSuc: 1,
    thuongHs: 6, thuongHan: 24, sanCach: 3,
    chiemXs: 0.2, chiemNguoi: 2, giuVang: 12, gianhHs: 1.2, gianhXs: 0.15, thue: 0.2, camDiem: -1.5,
  };
  const dem = k => { T.dem[k] = (T.dem[k] || 0) + 1; };
  const rb = (...a) => RNG.bam(['tlt', TH.idx()].concat(a).join('|'));
  const w = (p, ...k) => Math.max(0, ...k.map(x => p.tag_w ? (p.tag_w[x] || 0) : ((p.tinh || []).includes(x) ? 1 : 0)));
  const song = p => p && !p.chet && !p.vo && p.node !== '__chet__';
  const ranh = p => song(p) && !(p.bt > 0) && !((p.giam || 0) > S.ngay);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ten = k => (typeof FACT === 'function' && FACT(k)) || k;
  const ngam = () => !!(window.TG && TG.ngam);
  const luong = p => window.SK ? SK.luong(p) : 30;
  const dsTL = () => { const o = {}; NPCS.forEach(p => { if (song(p) && p.k) (o[p.k] || (o[p.k] = [])).push(p); }); return o; };
  const dau = L => L.filter(TLQ.dau).sort((a, b) => (b.nac || 0) - (a.nac || 0))[0] || L.slice().sort((a, b) => (b.nac || 0) - (a.nac || 0))[0];
  const qhNc = k => { const q = S.qh || (S.qh = {}); return q[k] || (q[k] = { hc: 0, th: 0 }); };

  // ===== e) nợ với người chơi =====
  const soNc = () => S.noNc || (S.noNc = {});
  T.ghiNc = (p, n) => { if (!CF.nc || !p || !p.k || p.k === S.k) return; const o = soNc(), x = o[p.k] || (o[p.k] = { d: 0, t: TH.idx(), dap: -99 }); x.d = +Math.min(8, x.d + n * (TLQ.dau(p) ? 2 : 1)).toFixed(2); x.t = TH.idx(); x.nan = p.id; dem('nc_no'); };
  const thangNc = ds => {
    if (!CF.nc) return; const o = soNc(), t = TH.idx();
    for (const k of Object.keys(o).sort()) {
      const x = o[k], L = ds[k], q = qhNc(k); if (!L) { delete o[k]; continue; }
      if (q.th <= q.hc && t > x.t) x.d = +(x.d - CF.ncPhai).toFixed(2);                                     // không còn hiềm khích thì nhạt dần
      if (x.d <= 0.5) { delete o[k]; dem('nc_nguoi'); continue; }
      if (t - x.t < CF.ncCho || t - x.dap < CF.ncCach || S.ay || S.chet || (window.DIO && DIO.khoaNguoi ? DIO.khoaNguoi('no|' + k) : (S.giam_den || 0) > S.ngay)) continue;
      const H = dau(L), gan = x.d * (1 + 0.6 * w(H, 'hay_ghet', 'nong_nay', 'hieu_thang', 'tan_bao') - 0.5 * w(H, 'nhan_tu', 'nhat_gan', 'nhan_nai'));
      x.dap = t;
      if (gan < 0.8) { dem('nc_bo_qua'); x.d = +(x.d * 0.5).toFixed(2); continue; }
      const tay = L.filter(p => ranh(p) && (p.nac || 0) + CF.ncSuc >= S.nac).sort((a, b) => (window.TLQ && TLQ.dau ? TLQ.dau(a) - TLQ.dau(b) : 0) /* người đứng đầu chỉ tự đi khi không còn ai */ || (b.node === S.node) - (a.node === S.node) || (b.nac || 0) - (a.nac || 0))[0];
      if (!tay) { dem('nc_canh_cao'); q.th += 5; if (!ngam()) log(`${ten(k)} gửi lời cảnh cáo: món nợ máu thịt này họ chưa quên.`, 'b'); continue; }
      x.tay = tay.id; dem('nc_cu_nguoi');
      tay.node = S.node; const gia = Math.round(luong(tay) * CF.ncGia * x.d);
      const txt = `${tay.ten} của ${ten(k)} chặn đường: "Người của chúng ta không thể chịu thiệt không công. Đền ${gia} bạc, hoặc đấu."`;
      S.ay = { npc: tay.id, loai: 'tld', ngay: S.ngay, k, gia, txt, opts: [{ id: 'tld_tra', nhan: `Đền ${gia} bạc`, sub: S.bac >= gia ? 'xoá nợ' : 'không đủ bạc' }, { id: 'tld_dau', nhan: 'Đấu', sub: 'thắng thì nợ vơi, thua thì mất bạc' }, { id: 'chay', nhan: 'Lánh đi', sub: 'nợ nặng thêm' }] };
      if (!ngam()) { S.npc = tay.id; S.npcMsg = `<b class="warn">${esc(txt)}</b>`; if (window.UI && UI.st) UI.st.npcAn = false; log(txt, 'b'); }
    }
  };
  T.giaiNc = id => {
    const a = S.ay; S.ay = null; const p = NPCS[a.npc], x = soNc()[a.k], q = qhNc(a.k); let m;
    if (id === 'tld_tra' && S.bac >= a.gia) { S.bac -= a.gia; p.bac = (p.bac || 0) + a.gia; delete soNc()[a.k]; q.th = Math.max(0, q.th - 20); dem('nc_den'); m = `Bạn đền ${a.gia} bạc. ${p.ten} cất bạc: "Chuyện này coi như xong."`; }
    else if (id === 'tld_dau') {
      const r = battle('vua', p.ten, Math.max(1, p.nac), { theLuc: a.k, npc: p.id });
      if (r && r.win) { if (x) x.d = +Math.max(0, x.d - 1.5).toFixed(2); dem('nc_thang'); return true; }   // KT lo phần tha / giết
      const mat = Math.round(S.bac * 0.3); S.bac -= mat; p.bac = (p.bac || 0) + mat; delete soNc()[a.k]; dem('nc_thua'); m = `${p.ten} hạ bạn, lấy ${mat} bạc: "Nợ đã đòi xong."`;
    } else { if (x) x.d = +Math.min(8, x.d + 0.5).toFixed(2); q.th += 5; dem('nc_lanh'); m = `Bạn lánh đi. ${ten(a.k)} càng thêm giận.`; }
    log(m, 'b'); if (!ngam()) { S.npc = p.chet ? null : p.id; S.npcMsg = esc(m); if (typeof render === 'function') render(); }
    return true;
  };
  if (window.AY && AY.giai) { const g0 = AY.giai; AY.giai = function (id) { if (S.ay && S.ay.loai === 'tld') return T.giaiNc(id); return g0.apply(this, arguments); }; }

  // ===== f) treo thưởng =====
  const treo = () => S.treo || (S.treo = {});
  T.treo = (q, boi, bac) => { if (!CF.tna || !song(q) || treo()[q.id] || !(bac > 0)) return false; treo()[q.id] = { bac, boi, t: TH.idx(), thu: -99, node: q.node }; dem(boi === 'quan' ? 'treo_quan' : 'treo_tl'); if (window.TNP && TNP.them) TNP.them('truy', q, q.node); if (q.node === S.node && !ngam()) log(`Bảng treo thưởng ${bac} bạc bắt ${q.ten}.`, 'm'); return true; };
  const xoaToi = q => { q.truyNa = null; delete q.toiNV; delete treo()[q.id]; };
  const thangTna = () => {
    if (!CF.tna) return; const t = TH.idx(), quy = S.quy || (S.quy = {});
    for (const q of NPCS) {
      if (!song(q) || treo()[q.id] || (q.truyNa == null && !q.toiNV) || (q.giam || 0) > S.ngay || !XH.coQuan(q.node)) continue;
      const so = window.STL && SHU.hc(q.node) ? STL.so(SHU.hc(q.node)) : null;   // W1b: nha môn treo bằng ngân khố triều đình
      const bac = Math.min(Math.floor(so ? so.bac : quy[q.node] || 0), Math.round(luong(q) * CF.thuongHs)); if (bac >= luong(q) && T.treo(q, 'quan', bac)) { if (so) so.bac -= bac; else quy[q.node] -= bac; }
    }
    for (const id of Object.keys(treo())) {
      const x = treo()[id], q = NPCS[id];
      if (!song(q) || (q.giam || 0) > S.ngay || t - x.t > CF.thuongHan) {                                   // hết hạn / đích không còn: hoàn thưởng
        const hc = x.boi === 'quan' ? window.SHU && SHU.hc(x.node) : x.boi; if (window.STL && hc) STL.thu(hc, x.bac); else if (x.boi === 'quan') quy[x.node] = (quy[x.node] || 0) + x.bac; else { const L = dsTL()[x.boi]; if (L) { const H = dau(L); H.bac = (H.bac || 0) + x.bac; } }
        delete treo()[id]; dem('treo_huy'); continue; }
      if (t - x.thu < CF.sanCach) continue;
      const tho = NPCS.filter(h => h !== q && ranh(h) && h.node === q.node && (!q.k || h.k !== q.k) && (!window.TNP || TNP.biet(h.id, q.id)) && XH.sm(h) >= XH.sm(q) && (w(h, 'tham', 'chinh_truc', 'dung_cam') > 0 || (h.bac || 0) < luong(h) * 2)).sort((a, b) => XH.sm(b) - XH.sm(a))[0];
      if (!tho) continue; x.thu = t; const s = XH.sm(tho), b = XH.sm(q);
      if (rb('san', id) < (window.ATG ? ATG.p(tho, q) : s * s / (s * s + b * b))) {
        tho.bac = (tho.bac || 0) + x.bac; dem('san_duoc'); if (window.SU) SU.ghi('san_thuong', tho, q, q.node, {});
        if (q.node === S.node && !ngam()) log(`${tho.ten} bắt được ${q.ten}, lĩnh ${x.bac} bạc thưởng.`, 'm');
        if (x.boi !== 'quan' && w(tho, 'tan_bao', 'ta_ac') > 0) XH.chet(q, tho, `bị ${tho.ten} giết lấy thưởng`); else { q.giam = S.ngay + SU.MO(6); q.bt = Math.max(q.bt || 0, 3); }
        xoaToi(q);
      } else { tho.bt = Math.max(tho.bt || 0, 2); dem('san_hut'); if (window.SU) SU.ghi('thach', q, tho, q.node, {}); }
    }
  };

  // ===== g) giữ điểm tài nguyên =====
  const chu = () => S.chuDiem || (S.chuDiem = {});
  const gan = (a, b) => a === b || !!(window.NHO && NHO.hop && NHO.hop(a, b) <= 1);
  T.chu = id => CF.cd ? (chu()[id] || {}).k : undefined;
  T.cam = (p, d) => { const k = T.chu(d.id); return !!k && p.k !== k && !!p.k && TLQ.diem(k, p.k) <= CF.camDiem; };
  // người ngoài lấy ở điểm có chủ: nộp một phần cho người đứng đầu phe giữ
  T.thue = (p, d, v) => { const k = T.chu(d.id); if (!k || p.k === k || !(v > 0)) return 0; const f = Math.min(Math.round(v * CF.thue), Math.max(0, p.bac || 0)); if (!f) return 0; const L = NPCS.filter(q => song(q) && q.k === k); if (!L.length) return 0; const H = dau(L); p.bac -= f; if (window.STL) STL.thu(k, f); else H.bac = (H.bac || 0) + f; dem('thue'); return f; };
  const thangCd = ds => {
    if (!CF.cd || !window.TN || !TN.diem) return; const t = TH.idx(), o = chu();
    for (const d of TN.diem) {
      const mat = Object.entries(ds).map(([k, L]) => { const a = L.filter(p => gan(p.node, d.n)); return { k, a, s: a.reduce((s, p) => s + XH.sm(p) * (ranh(p) ? 1 : 0.3), 0) }; }).filter(x => x.a.length >= CF.chiemNguoi).sort((x, y) => y.s - x.s);
      let c = o[d.id];
      if (c && !ds[c.k]) { delete o[d.id]; c = null; }
      if (!c) { if (mat.length && (window.TLQY ? TLQY.muonGianh(mat[0].k, d, mat[0].s, 0) : rb('chiem', d.id) < CF.chiemXs)) { o[d.id] = { k: mat[0].k, t, t0: t }; dem('chiem'); if (gan(d.n, S.node) && !ngam()) log(`${ten(mat[0].k)} dựng cọc giữ ${d.ten || 'một điểm tài nguyên'} ở ${(NODE[d.n] || {}).ten || d.n}.`, 'm'); } continue; }
      const giu = mat.find(x => x.k === c.k);
      if (giu) c.t = t; else if (t - c.t > CF.giuVang) { delete o[d.id]; dem('bo_diem'); continue; }
      const dich = mat.find(x => x.k !== c.k && x.s > (giu ? giu.s : 0) * CF.gianhHs && (TLD.tranhChap(x.k, c.k, ds) || w(dau(ds[x.k]), 'tham', 'hieu_thang') > 0));
      if (!dich || (window.TLQY ? t - c.t0 < TLQY.CF.choGianh || !TLQY.muonGianh(dich.k, d, dich.s, giu ? giu.s : 0, window.ATG && dich.a.some(ranh) && giu && giu.a.some(ranh) ? ATG.p(ATG.dau(dich.a.filter(ranh)), ATG.dau(giu.a.filter(ranh))) : null) : rb('gianh', d.id) >= CF.gianhXs)) continue;
      const A = window.ATG ? ATG.dau(dich.a.filter(ranh)) : dich.a.filter(ranh).sort((x, y) => XH.sm(y) - XH.sm(x))[0]; if (!A) continue;
      const B = window.ATG ? ATG.dau(giu ? giu.a.filter(ranh) : []) : (giu ? giu.a.filter(ranh) : []).sort((x, y) => XH.sm(y) - XH.sm(x))[0];
      dem('gianh');
      let thang = true;
      if (B) { const a = XH.sm(A), b = XH.sm(B); thang = rb('dau', d.id) < (window.ATG ? ATG.p(A, B) : a * a / (a * a + b * b)); const W = thang ? A : B, L = thang ? B : A; L.bt = Math.max(L.bt || 0, 3); if (window.BCP) BCP.thangNpc(W, L); if (window.SU) SU.ghi('thach', W, L, d.n, { ly: 'gianh_diem' }); }
      if (thang) { o[d.id] = { k: dich.k, t, t0: t }; dem('doi_chu'); if (gan(d.n, S.node) && !ngam()) log(`${ten(dich.k)} giành ${d.ten || 'điểm tài nguyên'} ở ${(NODE[d.n] || {}).ten || d.n} từ tay ${ten(c.k)}.`, 'm'); }
    }
  };
  // người chơi đi hái / săn ở nút có điểm bị giữ: nộp phần, không đủ bạc thì ghi nợ
  if (typeof DD_ACT !== 'undefined') for (const a of DD_ACT) if (a.k === 'ngoai') { const r0 = a.run; a.run = function () {
    const r = r0.apply(this, arguments);
    if (CF.cd && window.TN) { const d = (window.OCH && OCH.tai ? [OCH.tai] : TN.diem).find(z => z.n === S.node && T.chu(z.id) && T.chu(z.id) !== S.k); if (d) { const k = T.chu(d.id), f = Math.round(luong(S) * CF.thue);
      if (S.bac >= f) { S.bac -= f; if (window.STL) STL.thu(k, f); log(`Nộp ${f} bạc cho ${ten(k)} vì lấy đồ ở đất họ giữ.`, 'm'); } else { const x = soNc()[k] || (soNc()[k] = { d: 0, t: TH.idx(), dap: -99 }); x.d += 0.5; x.t = TH.idx(); qhNc(k).th += 3; log(`Không đủ ${f} bạc nộp cho ${ten(k)}; họ ghi sổ.`, 'b'); } } }
    return r; }; }

  // ===== nối =====
  if (window.KT && KT.thang && KT.giai) {
    const t0 = KT.thang; KT.thang = function (p) { const r = t0.apply(this, arguments); if (CF.tna && treo()[p.id] && S.ay && S.ay.loai === 'ket_tran' && !S.ay.opts.some(o => o.id === 'kt_bat')) S.ay.opts.unshift({ id: 'kt_nop', nhan: 'Trói lại nộp lấy thưởng', sub: `${treo()[p.id].bac} bạc` }); return r; };
    const g0 = KT.giai; KT.giai = function (id) {
      const a = S.ay, p = a && NPCS[a.npc]; if (!p) return g0.apply(this, arguments);
      const x = treo()[p.id];
      if (id === 'kt_nop' && x) { S.ay = null; S.bac += x.bac; p.giam = S.ngay + SU.MO(6); xoaToi(p); dem('nc_linh'); const m = `Bạn giải ${p.ten} đi nộp, lĩnh ${x.bac} bạc.`; log(m, 'g'); S.npcMsg = esc(m); if (typeof render === 'function') render(); return; }
      const r = g0.apply(this, arguments);
      if (x && p.chet) { S.bac += x.bac; xoaToi(p); dem('nc_linh'); log(`Lĩnh ${x.bac} bạc treo thưởng ${p.ten}.`, 'g'); }
      const n = CF.ncNang[p.chet ? 'kt_giet' : id]; if (n) T.ghiNc(p, x ? n * 0.3 : n);
      return r;
    };
  }
  // thế lực không đủ sức trả nợ máu thì treo thưởng
  TLD.treo = (ke, H, d) => { const so = window.STL ? STL.so(H.k) : H; const bac = Math.round(Math.min((so.bac || 0) * 0.5, luong(ke) * CF.thuongHs)); if (bac < luong(ke) || !T.treo(ke, H.k, bac)) return false; so.bac -= bac; return true; };

  const thang = () => { const ds = dsTL(); thangCd(ds); thangTna(); thangNc(ds); };
  const n0 = TH.npcThang; TH.npcThang = function () { const r = n0.apply(this, arguments); thang(); return r; };

  // ===== Sổ thiên cơ > Đạo tu =====
  if (window.DP && DP.htmlDaoTu) {
    const h0 = DP.htmlDaoTu; DP.htmlDaoTu = function () {
      const no = Object.entries(CF.nc ? soNc() : {}), th = Object.entries(CF.tna ? treo() : {}).filter(([i]) => song(NPCS[i])), giu = CF.cd && window.TN ? TN.diem.filter(d => T.chu(d.id) && gan(d.n, S.node)) : [];
      let r = '';
      if (no.length) r += `<h3>Thế lực ghi nợ bạn</h3><p>${no.map(([k, x]) => `${esc(ten(k))} <span class="m">(${x.d >= 3 ? 'nợ máu' : x.d >= 1.5 ? 'nặng' : 'nhẹ'})</span>`).join('; ')}</p>`;
      if (th.length) r += `<h3>Treo thưởng</h3><p>${th.slice(0, 8).map(([i, x]) => `${esc(NPCS[i].ten)} · ${x.bac} bạc <span class="m">(${x.boi === 'quan' ? 'nha môn' : esc(ten(x.boi))}, ở ${esc((NODE[NPCS[i].node] || {}).ten || '?')})</span>`).join('<br>')}</p>`;
      if (giu.length) r += `<h3>Điểm tài nguyên quanh đây</h3><p>${giu.slice(0, 8).map(d => `${esc(d.ten || (NODE[d.n] || {}).ten || d.n)}: ${esc(ten(T.chu(d.id)))} giữ`).join('<br>')}</p>`;
      return h0.apply(this, arguments) + r;
    };
  }
})();
