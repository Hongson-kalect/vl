/* TCO — thần công theo món lõi, thử thách riêng, Mảnh Thần Công (the_gioi/188 §4; bước 4.4f, Đ4). Nạp sau tranh_quy.js. Cần BCP và VQ. Tắt: ?tco=0 (về luật chung của binh_canh_cp.js). MỌI SỐ TẠM (CF).
   - Thần công: ba mốc (tầng 4, tầng 8, tầng cuối) đều cần một món lõi đúng hệ, dải 3 / 4 / 5, từ phẩm tím / vàng / đỏ. Đây là đường bắt buộc, vẫn tính là một trong ba đường. Không nhận món vô hệ thay cho hệ thiếu.
     Môn binh khí dùng hàng vô hệ; môn lai có hệ phụ thì nhận cả món của hệ phụ.
   - Viên mãn của công pháp phẩm cực: món lõi dải 4 từ phẩm tím. Phẩm thượng trở xuống giữ như cũ.
   - Mảnh Thần Công Trấn Thế: thay món lõi mọi hệ ở tầng cuối của thần công. Chỉ ra ở cơ duyên lớn.
   - Tầng cuối của thần công: phần tích luỹ là thử thách riêng của môn (du_lieu/thu_thach_than_cong.json), đếm ở s.bc.tt.
   - Người kẹt mốc thấy món lõi có giá: VQ.canLoi, VQ.sauLoi (kho, đấu giá, xin, mua, cướp đều hỏi qua VQ.loi). binh_canh_cp.js hỏi BCP.loi / tt* ở đây. */
(function () {
  'use strict';
  const BCP = window.BCP, VQ = window.VQ, TT = (window.DATA_HE || {}).tt_than_cong;
  if (!BCP || !VQ || !TT || typeof S === 'undefined' || /[?&]tco=0(&|$)/.test(location.search)) return;
  const TCO = window.TCO = { dem: {} };
  const CF = TCO.CF = { moc: [[3, 'tim'], [4, 'vang'], [5, 'do']], cuc: [4, 'tim'], pt: { than: 45, cuc: 25 }, sau: 0.6, manh: 0.12, dinh: 18, daiThu: 4 };   // pt: qua được mốc đáng bao nhiêu % tu hành; sau: món để dành cho mốc kế; manh: khả năng cơ duyên lớn ra Mảnh; dinh: nấc cao nhất
  const MANH = TCO.MANH = 'Mảnh Thần Công Trấn Thế', M = ['trang', 'xanh', 'tim', 'vang', 'do'], t = (k, b) => LOI.t('tco.' + k, b), dem = k => { TCO.dem[k] = (TCO.dem[k] || 0) + 1; }, bac = m => M.indexOf(m);
  TCO.he = k => { if (k.loai !== 'vo_ki') return [k.nguyen_to || 'vo']; return k.lai && k.nguyen_to_phu ? [k.nguyen_to_phu, 'vo'] : ['vo']; };
  // món lõi cần ở mốc m: { dai, mau, he, manh } hoặc null (mốc này theo luật món ngộ thường)
  BCP.loi = (k, m) => {
    const L = BCP.moc(k), i = L.indexOf(m); if (i < 0) return null; const cuoi = i === L.length - 1;
    if (k.pham === 'than') { const c = CF.moc[cuoi ? 2 : Math.min(i, 1)]; return { dai: c[0], mau: c[1], he: TCO.he(k), manh: cuoi }; }
    return k.pham === 'cuc' && cuoi ? { dai: CF.cuc[0], mau: CF.cuc[1], he: TCO.he(k), manh: false } : null;
  };
  TCO.hop = (l, ten, mau) => (ten === MANH ? !!l.manh : l.he.includes(VQ.heLoi(ten)) && VQ.daiMon(ten) >= l.dai && bac(mau) >= bac(l.mau));
  TCO.dsTen = l => l.he.flatMap(h => (VQ.D.loi[h] || {})[l.dai] || []).concat(l.manh ? [MANH] : []);

  // ---------- NPC thấy món lõi đáng bao nhiêu ----------
  const cho = (p, b, ke) => { let tot = null; for (const id in p.kn || {}) { const k = KN.get(id); if (!k || (k.pham !== 'than' && k.pham !== 'cuc')) continue; const r = BCP.xet(p, id); if (!r || !r.loi || r.tn || r.het || r.ke !== ke || !TCO.hop(r.loi, b.ten, b.mau)) continue; const v = CF.pt[k.pham]; if (!tot || v > tot.pt) tot = { pt: v, loi: id, tang: p.kn[id].tang, m: null, mocT: r.m }; } return tot; };
  VQ.canLoi = (p, b) => cho(p, b, true);
  VQ.sauLoi = (p, b) => { const x = cho(p, b, false); return x ? Math.max(0.1, CF.sau - 0.15 * (x.mocT - x.tang - 2)) : 0; };
  VQ.themLoi(MANH, 5);

  // ---------- dùng ----------
  BCP.dungLoiNpc = (p, r) => { const b = (p.bau || []).filter(b => b.q && TCO.hop(r.loi, b.ten, b.mau)).sort((x, y) => VQ.gia(x) - VQ.gia(y))[0]; if (!b) return false; VQ.bo(p, b); dem('npc_loi'); return true; };
  const coS = l => TCO.dsTen(l).concat(Object.keys(S.tui || {})).filter((x, i, a) => a.indexOf(x) === i && S.tui[x] > 0).flatMap(ten => M.filter(m => (HTR.bk(ten) || {})[m] > 0 && TCO.hop(l, ten, m)).map(m => [ten, m]));
  TCO.coS = coS;
  BCP.dungLoi = (r, x) => { const [ten, mau] = String(x).split('|'), c = coS(r.loi).find(z => z[0] === ten && (!mau || z[1] === mau)); if (!c) return false; themVat(c[0], -1, c[1]); VQ.goS(c[0], c[1]); dem('nc_loi'); return VQ.ten({ ten: c[0], mau: c[1] }); };
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tenHe = h => (h === 'vo' ? t('vo') : (DATA_HE.ky_nang_khung.nguyen_to[h] || {}).ten || h);
  BCP.htmlLoi = r => {
    const l = r.loi, co = coS(l), ten = TCO.dsTen(l);
    return esc(t('can', { he: l.he.map(tenHe).join(', '), dai: l.dai, mau: HTR.TEN_MAU[l.mau] })) + ' ' + ten.slice(0, 5).map(esc).join(', ') + (ten.length > 5 ? '…' : '') + (co.length ? ' ' + co.slice(0, 3).map(([a, m]) => `<button class="u-btn" data-bcm="${esc(r.k.id + '|' + a + '|' + m)}" ${r.ke ? '' : 'disabled'}>${esc(LOI.t('bccp.nut_mon', { mon: VQ.ten({ ten: a, mau: m }) }))}</button>`).join(' ') : ' · ' + esc(t('chua_co')));
  };

  // ---------- thử thách riêng ----------
  const phan = k => TT[k.id] || null;
  BCP.ttCo = k => k.pham === 'than' && !!phan(k);
  const dem_ = (b, i) => ((b && b.tt) || [])[i] || 0;
  BCP.ttDu = (k, b) => phan(k).every((x, i) => dem_(b, i) >= x.so);
  const hopNoi = (x, nut) => { const d = CO.dia(nut) || {}; return x.noi.some(c => d[c]); };
  // e: { nut, ng } luyện; { L } thắng một trận (L như binh_canh_cp.js); { thu: dải } hạ yêu thú
  BCP.ttGhi = (ai, k, b, e) => {
    let d = false; phan(k).forEach((x, i) => {
      const c = dem_(b, i); if (c >= x.so) return; let v = 0; const L = e.L;
      if (x.l === 'noi') v = e.ng && hopNoi(x, e.nut) ? e.ng : 0; else if (x.l === 'thu') v = e.thu >= CF.daiThu ? 1 : 0;
      else if (L) { const ngang = L.nguoi && L.nac >= ai.nac; v = x.l === 'sinh_tu' ? !!L.st : x.l === 'thang' ? ngang : x.l === 'bk' ? ngang && L.bk.includes(x.bk) : x.l === 'tren' ? ngang && (L.nac > ai.nac || ai.nac >= CF.dinh) : false; v = v ? 1 : 0; }
      if (v) { (b.tt || (b.tt = phan(k).map(() => 0)))[i] = Math.min(x.so, Math.round((c + v) * 10) / 10); d = true; }
    }); return d;
  };
  BCP.ttTim = (k, b) => phan(k).filter((x, i) => dem_(b, i) < x.so).map(x => (x.l === 'noi' || x.l === 'thu' ? x.l : 'nguoi'));   // NPC tự tìm được: nơi luyện, yêu thú (tim_ngo.js)
  BCP.ttHopNoi = (k, nut) => phan(k).some(x => x.l === 'noi' && hopNoi(x, nut));
  BCP.ttDaiThu = () => CF.daiThu;
  BCP.ttChu = (k, b) => t('tt', { ds: phan(k).map((x, i) => t('tt.' + x.l, { so: Math.floor(dem_(b, i)), can: x.so, bk: x.bk ? NV.TEN_TC[x.bk] || x.bk : '', dai: CF.daiThu, noi: (x.noi || []).map(c => (CO.TU[c] || [0, c])[1]).join(', ') })).join('; ') });
  TCO.phan = phan; TCO.hopNoi = hopNoi;

  // ---------- cơ duyên lớn ----------
  const raManh = (ai, id) => { if (RNG.bam(['tco', window.NPC_SEED || 1, id, ai === S ? 'nc' : ai.id].join('|')) >= CF.manh) return; dem('manh'); VQ.trao(ai, { ten: MANH, so: 1, mau: 'do', q: 1, nguon: 'co_duyen', ngay: S.ngay }); };
  TCO.raManh = raManh; 
  if (window.CD && CD.quy && CD.apNpc) {
    const a0 = CD.apNpc; CD.apNpc = function (p, ev) { const r = a0.apply(this, arguments), e = ev; if (e && e.id && CD.quy(e) && p && !p.chet) raManh(p, e.id); return r; };
    if (typeof finish === 'function') { const f0 = window.finish; window.finish = function (ok) { const e = S.dang && typeof evCua === 'function' ? evCua(S.dang) : null, r = f0.apply(this, arguments); try { if (ok && e && e.loai === 'khong_lap_lai' && CD.quy(e) && !S.chet) { VQ.coDuyenS(e.id); raManh(S, e.id); } } catch (x) { if (window.BOT_LOI) BOT_LOI(x); else console.error(x); } return r; }; }
  }
})();
