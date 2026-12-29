/* NTD — NPC nhờ người chơi (N14b–c, chốt 2026-12-16; thêm loại lời mời vào TIM, xếp hàng ở HEN): đánh dằn mặt hộ · kiếm nguyên liệu · rủ đi săn thú. Số đều tạm (CF).
   • Kiếm đồ: nguyên liệu cùng dải với người nhờ, 2–4 món, giá × 1,2 như việc bảng, cọc 30 %, hạn 4 tháng; giao khi ở cùng nơi (nút «Giao» ở Sổ thiên cơ).
   • Rủ đi săn: người thích mạo hiểm / đang túng; chọn vùng thú thật trong 3 chặng; họ đi theo bạn và tham chiến (o.dongDoi; không giảm thú — chốt 2026-12-16, chờ trận bản đồ nhiều người, nay chiến đấu còn 1 đấu 1); thắng 2 trận là xong; hạn 2 tháng.
   • Ai tới: người đang thù một người (hận ≥ CF.thuH / nhãn thù), đánh không lại hoặc ngang, VÀ quen đủ thân với người chơi HOẶC đã nghe đồn người chơi hiếu thắng / tàn bạo.
   • Thù lao như hợp đồng 'đánh' giữa NPC (NHO): lương × 4 × 0,4, cọc 30 % khi nhận, phần còn lại khi xong; hạn 4 tháng.
   • Xong: thắng đích một trận. Ra tay thì chịu đúng hậu quả của hành hung sẵn có (thù, tiếng tàn nhẫn, thế lực) — không thêm luật riêng.
   • Từ chối: người thân mất chút hảo cảm, người lạ không sao. Quá hạn: mất hảo cảm (không thêm loại tiếng xấu mới).
   • Chữa thương / xin thuốc đã có sẵn ở lời mời 'nho_va' (khi người tới đang bị thương). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || !window.TIM || typeof NPCS === 'undefined') return;
  const CF = { w: 0.3, than: 10, don: 0.3, thuH: 50, hon: 1, gia: 4 * 0.4, coc: 0.3, han: 4, tuChoi: -3, quaHan: -6, xong: 6, anViec: 10, anSan: 8,
    cach: 3, wDo: 0.12, doSo: [2, 4], doHs: 1.2, wSan: 0.12, sanTag: 0.45, sanHop: 3, sanCon: 2, sanHan: 2 };
  const NTD = window.NTD = { CF };
  const ds = () => S.nhotoi || (S.nhotoi = []);
  const aff = p => typeof hcEff === 'function' ? hcEff(p) : (p.hc || 0) - (p.th || 0);
  const bnc = (p, t) => ((p.bnc || {})[t] || 0);
  const luong = p => window.NHQ ? NHQ.luong(p) : 10;
  const hc = (p, d) => { if (!d) return; if (window.TP) TP.tang(p, d, 'giup'); else p.hc = (p.hc || 0) + d; if (window.QH && QH.gapNC) QH.gapNC(p); };
  const noi = p => (NODE[p.node] || {}).ten || p.node;
  const gia = p => Math.max(5, Math.round(luong(p) * CF.gia));
  const dich = p => {
    const b = S.bond || {}; let X = null, h = 0;
    for (const q of NPCS) { if (q === p || q.vo || q.chet || (q.nac || 0) < (p.nac || 0) || (q.nac || 0) > S.nac + CF.hon) continue;
      const v = Math.max((b[p.id + '>' + q.id] || {}).h || 0, REL[relKey(p.id, q.id)] === 'thu' ? CF.thuH : 0);
      if (v >= CF.thuH && v > h) { X = q; h = v; } }
    return X;
  };
  const than = p => aff(p) >= CF.than;
  const nghe = p => bnc(p, 'hieu_thang') + bnc(p, 'tan_bao') >= CF.don;
  const tag = (p, ...t) => t.reduce((a, x) => a + ((p.tag_w || {})[x] || 0), 0);
  const dai0 = n => typeof dai === 'function' ? dai(n) : 1;
  const DO = {};   // nguyên liệu người này cần trong tháng: cố định theo (người, tháng), không tốn số ngẫu nhiên chung
  const monCan = p => {
    const m = window.TH && TH.idx ? TH.idx() : 0, k = p.id + '|' + m + '|' + (window.NPC_SEED || 1); if (DO[k]) return DO[k];
    const ks = Object.keys(DATA.nguyen_lieu).filter(x => /^(duoc_lieu|khoang|yeu_thu)\|/.test(x) && +x.split('|')[1] <= dai0(p.nac || 1)); if (!ks.length) return null;
    const L = DATA.nguyen_lieu[ks[Math.floor(RNG.bam('do|nh|' + k) * ks.length)]], ten = L[Math.floor(RNG.bam('do|t|' + k) * L.length)];
    const so = CF.doSo[0] + Math.floor(RNG.bam('do|so|' + k) * (CF.doSo[1] - CF.doSo[0] + 1));
    const sl = slCan(ten, so, 'do|' + k); return DO[k] = { ten, so: sl, gia: Math.max(1, Math.round((window.KTE ? KTE.giaVat(ten) : 2) * sl * CF.doHs)) };
  };
  const vungThu = () => Object.values(NODE).filter(n => (n.san || n.tier === 'VY') && !/^NVY-/.test(n.id) && window.TL && TL.hop(S.node, n.id, CF.sanHop) <= CF.sanHop)
    .sort((a, b) => TL.hop(S.node, a.id, CF.sanHop) - TL.hop(S.node, b.id, CF.sanHop) || (a.id < b.id ? -1 : 1))[0];
  const quenHoac = (p, ...t) => than(p) || t.reduce((a, x) => a + bnc(p, x), 0) >= CF.don;
  // gọi từ TIM.trongSo: thêm trọng số các lời nhờ
  NTD.them = (p, w) => {
    if (aff(p) < -10 || ds().some(v => v.npc === p.id) || S.ngay - ((S.nhoD || {})[p.id] ?? -1e9) < SU.MO(CF.cach)) return;   // một người không nhờ dồn dập
    /* NHÓM 6: ba loại lời nhờ qua CN (`tf_danh_ho`, `tf_kiem_do`, `tf_ru_san`); giữ điều kiện cơ học (quen đủ / đã nghe đồn, đủ bạc, có kẻ thù / món cần / vùng thú). */
    const ctx = { aff: aff(p), khoa: S.ngay }, dua = (loai, id, ex) => { const v = CN.w(CN.xet(p, 'tf_' + id, Object.assign({ aff: ctx.aff, khoa: ctx.khoa }, ex)).diem); if (v > 0) w[loai] = v; };
    if ((than(p) || nghe(p)) && (p.bac || 0) >= gia(p) * CF.coc) { const X = dich(p); if (X) dua('danh_ho', 'danh_ho', { h: Math.max(((S.bond || {})[p.id + '>' + X.id] || {}).h || 0, REL[relKey(p.id, X.id)] === 'thu' ? CF.thuH : 0), tin: bnc(p, 'hieu_thang') + bnc(p, 'tan_bao'), thue: 10 }); }
    if (quenHoac(p, 'hao_phong', 'nhan_tu', 'trong_nghia')) { const m = monCan(p); if (m && (p.bac || 0) >= m.gia) dua('kiem_do', 'kiem_do', { can: 12, tin: bnc(p, 'hao_phong') + bnc(p, 'nhan_tu'), thue: 5 }); }
    if (quenHoac(p, 'dung_cam', 'hieu_thang') && !p.bt && !ds().some(v => v.loai === 'san') && vungThu()) dua('ru_san', 'ru_san', { vui: 14, vuiTag: ['hieu_thang', 'dung_cam', 'mo_cuong', 'tham', 'to_mo'], tin: bnc(p, 'dung_cam'), can: (p.bac || 0) < luong(p) * 3 ? 10 : 0, ngai: 5 });
  };
  const opt = (id, nhan, sub) => ({ id, nhan, sub });
  TIM.loiThem = Object.assign(TIM.loiThem || {}, {
    danh_ho: (p, o) => {
      const X = dich(p); o.x = X.id; o.gia = gia(p); o.la = !than(p);
      return [`${p.ten} ${o.la ? 'nghe đồn bạn không ngại động tay, tìm tới' : 'kéo bạn ra một góc'}: «${X.ten} ức hiếp ta đã lâu. Dạy hắn một bài học, ta trả ${o.gia} bạc.»`,
        [opt('nhan', 'Nhận lời', `cọc ${Math.round(o.gia * CF.coc)} bạc · ${X.ten} ở ${noi(X)} · hạn ${CF.han} tháng`), opt('tu_choi', 'Từ chối')]];
    },
    kiem_do: (p, o) => {
      const m = monCan(p); Object.assign(o, { mon: m.ten, so: m.so, gia: m.gia, la: !than(p) });
      return [`${p.ten} ${o.la ? 'nghe tiếng bạn hay giúp người, tìm tới' : 'ghé qua'}: «Ta đang cần ${slMon(m.ten, m.so)} ${m.ten}. Kiếm giúp được thì ta trả ${m.gia} bạc.»`,
        [opt('nhan', 'Nhận lời', `cọc ${Math.round(m.gia * CF.coc)} bạc · đang có ${slTui(m.ten)}/${slMon(m.ten, m.so)} · hạn ${CF.han} tháng`), opt('tu_choi', 'Từ chối')]];
    },
    ru_san: (p, o) => {
      const z = vungThu(); o.noi = z.id; o.la = !than(p);
      return [`${p.ten} ${o.la ? 'nghe đồn bạn gan dạ, tìm tới' : 'hào hứng kéo bạn'}: «Ở ${z.ten} có thú, đi săn một chuyến với ta không?»`,
        [opt('nhan', 'Đi cùng', `thắng ${CF.sanCon} trận ở ${z.ten} · hạn ${CF.sanHan} tháng`), opt('tu_choi', 'Từ chối')]];
    }
  });
  const daGap = p => { (S.nhoD || (S.nhoD = {}))[p.id] = S.ngay; };   // chỉ khi gặp được (nhận / từ chối) mới giãn 3 tháng
  const tuChoi = (p, a) => { if (!a.la) hc(p, CF.tuChoi); return `Bạn từ chối. ${p.ten} ${a.la ? 'gật đầu, đi tìm người khác' : 'không giấu được vẻ thất vọng'}.`; };
  const nhanCoc = (p, a) => { const coc = Math.min(Math.floor(p.bac || 0), Math.round(a.gia * CF.coc)); p.bac = (p.bac || 0) - coc; S.bac += coc; return coc; };
  const thich = () => { const t = S.tag_w || {}; return (t.hieu_thang || 0) + (t.dung_cam || 0) > 0.4; };
  TIM.tuChonThem = Object.assign(TIM.tuChonThem || {}, { kiem_do: () => { const t = S.tag_w || {}; return (t.hao_phong || 0) + (t.nhan_tu || 0) > 0.4 ? 'nhan' : 'tu_choi'; }, ru_san: () => thich() ? 'nhan' : 'tu_choi', danh_ho: () => { const t = S.tag_w || {}; return (t.hieu_thang || 0) > 0.4 && !((t.chinh_truc || 0) > 0.4) ? 'nhan' : 'tu_choi'; } });
  TIM.giaiThem = Object.assign(TIM.giaiThem || {}, {
    danh_ho: (id, p, a) => {
      daGap(p);
      const X = NPCS[a.x];
      if (id !== 'nhan') return tuChoi(p, a);
      if (!X || X.chet) return 'Chuyện đã qua.';
      const coc = nhanCoc(p, a);
      ds().push({ loai: 'danh', npc: p.id, x: X.id, gia: a.gia, coc, han: S.ngay + SU.MO(CF.han) });
      return `Bạn nhận lời, cầm ${coc} bạc đặt cọc. ${X.ten} đang ở ${noi(X)}.`;
    },
    kiem_do: (id, p, a) => {
      daGap(p);
      if (id !== 'nhan') return tuChoi(p, a);
      const coc = nhanCoc(p, a); ds().push({ loai: 'do', npc: p.id, mon: a.mon, so: a.so, gia: a.gia, coc, han: S.ngay + SU.MO(CF.han) });
      return `Bạn nhận lời tìm ${slMon(a.mon, a.so)} ${a.mon}, cầm ${coc} bạc đặt cọc.`;
    },
    ru_san: (id, p, a) => {
      daGap(p);
      if (id !== 'nhan') return tuChoi(p, a);
      ds().push({ loai: 'san', npc: p.id, noi: a.noi, con: CF.sanCon, han: S.ngay + SU.MO(CF.sanHan) });
      return `${p.ten} đi theo bạn. Tới ${NODE[a.noi].ten} mà săn.`;
    }
  });
  // giao nguyên liệu (phải ở cùng nơi với người nhờ)
  NTD.duocGiao = v => { const p = NPCS[v.npc]; return v.loai === 'do' && p && !p.chet && p.node === S.node && (S.tui[v.mon] || 0) >= v.so; };
  NTD.giao = i => { const v = ds()[i]; if (!v || !NTD.duocGiao(v)) return false; themVat(v.mon, -v.so); ds().splice(i, 1); xong(v); return true; };
  const xong = v => {
    const p = NPCS[v.npc], X = NPCS[v.x], tra = Math.min(Math.floor(p.bac || 0), v.gia - v.coc);
    p.bac = (p.bac || 0) - tra; S.bac += tra; hc(p, CF.xong); if (window.TQ && TQ.an) TQ.an(p, CF.anViec, 'bạn làm xong việc họ nhờ');   // N14d: ơn để họ đáp lại
    log(`Việc ${p.ten} nhờ đã xong${X ? ` (${X.ten} bị đánh bại)` : ` (giao ${slMon(v.mon, v.so)} ${v.mon})`}: nhận ${tra} bạc${tra < v.gia - v.coc ? ' — họ không đủ trả hết' : ''}.`, 'g');
  };
  const b0 = window.battle;
  // trận với thú khi có bạn săn đi cùng: không giảm thú, chỉ báo cho trận biết ai tham chiến (o.dongDoi); thắng đủ trận ở đúng vùng là xong
  const banSan = o => o && o.loai === 'yeu_thu' && (S.nhotoi || []).find(v => v.loai === 'san' && v.noi === S.node && NPCS[v.npc] && !NPCS[v.npc].chet);
  if (b0) window.battle = function (kho, ten, lv, o) {
    const s = banSan(o), r = b0.apply(this, s ? [kho, ten, lv, Object.assign({}, o, { dongDoi: [s.npc] })] : arguments);
    if (s && r && r.win && --s.con <= 0) { const p = NPCS[s.npc]; ds().splice(ds().indexOf(s), 1); hc(p, CF.xong + 2); if (window.TQ && TQ.an) TQ.an(p, CF.anSan, 'cùng đi săn'); log(`Chuyến săn cùng ${p.ten} xong: hai người chia tay vui vẻ.`, 'g'); }
    if (r && r.win && o && o.npc != null && S.nhotoi) {
      for (const v of S.nhotoi.filter(v => v.x === o.npc)) { const p = NPCS[v.npc]; ds().splice(ds().indexOf(v), 1); if (p && !p.chet) xong(v); }
    }
    return r;
  };
  NTD.ngay = () => {
    if (!S.nhotoi || !S.nhotoi.length) return;
    for (const v of S.nhotoi.slice()) {
      const p = NPCS[v.npc], X = NPCS[v.x], bo = () => ds().splice(ds().indexOf(v), 1);
      if (!p || p.chet || (v.loai === 'danh' && (!X || X.chet))) { bo(); if (p && !p.chet) log(`Việc ${p.ten} nhờ không còn nữa; bạn giữ tiền cọc.`, 'm'); }
      else if (S.ngay > v.han) { bo(); hc(p, CF.quaHan); log(`Quá hạn việc ${p.ten} nhờ. Họ trách bạn thất hứa.`, 'b'); }
      else if (v.loai === 'san') p.node = S.node;   // bạn săn đi theo
    }
  };
  const nq = window.ngayQua; window.ngayQua = ngayQua = function () { const r = nq.apply(this, arguments); NTD.ngay(); return r; };
  NTD.html = () => {
    const L = S.nhotoi || []; if (!L.length) return '';
    const con = v => `còn ${Math.max(0, Math.ceil((v.han - S.ngay) / SU.MO(1)))} tháng`, ten = i => NPCS[i].ten;
    return '<h3>Đã nhận lời</h3>' + L.map((v, i) => v.loai === 'do' ? `<p>Kiếm ${slMon(v.mon, v.so)} ${v.mon} (đang có ${slTui(v.mon)}) cho ${ten(v.npc)} ở ${noi(NPCS[v.npc])} · còn ${v.gia - v.coc} bạc · ${con(v)} ${NTD.duocGiao(v) ? `<button class="u-btn" data-giao="${i}">Giao</button>` : ''}</p>`
      : v.loai === 'san' ? `<p>Đi săn cùng ${ten(v.npc)} ở ${NODE[v.noi].ten} · còn ${v.con} trận · ${con(v)}</p>`
        : `<p>Đánh ${ten(v.x)} (ở ${noi(NPCS[v.x])}) giúp ${ten(v.npc)} · còn ${v.gia - v.coc} bạc · ${con(v)}</p>`).join('');
  };
})();
