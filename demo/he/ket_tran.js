/* G5.8 — KẾT TRẬN KHÔNG LẤY MẠNG (chốt 2026-11-27: hướng 1, KE-HOACH-MO-KHOA §7 "Kết trận không lấy mạng"). MỌI SỐ LÀ TẠM, gom ở KT.CF.
   Nguồn: KE-HOACH-MO-KHOA §7; A#98 (V29/V29b victory: plea defy/pay/beg; giết + lục soát → người thân báo thù, thế lực ghi hận; tha; nhận bồi thường).
   - Bỏ công tắc thu liễm trong trận: trận đánh tới khi một bên GỤC (không chết).
   - Thắng NPC có tên (battle(..., { npc: id })): bên gục chọn trước theo tính cách — kiêu hãnh (hiếu thắng / ái kỷ / hay ghét / nóng nảy) CHỊU CHẾT,
     tham ĐỀ NGHỊ TRẢ GIÁ (bạc, món quý nhất trong túi, hoặc một tin — bước 3 sau G9; thần phục: để sau), còn lại CẦU XIN; rồi bạn chọn KẾT LIỄU / THA / NHẬN GIÁ.
     Kết liễu → NPC chết (p.chet; vòng đời / kế vị: để sau), lục soát phần lớn bạc của hắn, bạn bè / thầy trò căm hận, thế lực của hắn ghi thù, người quanh đó chú ý.
     Tha → cầu xin: ân tình (hảo cảm +); chịu chết: sỉ nhục (thù +), người chính trực / trọng nghĩa thì nể. Nhận giá → bạc, hắn ghi hận nhẹ (kiêu hãnh thì nặng).
   - Thu liễm (the_gioi/78 L5): đối thủ còn sống sau trận thì thực lực lộ; kết liễu thì không lộ qua hắn.
   - Bạn gục trước NPC có tên: hắn chọn theo tính cách — tà ác / tàn bạo mà ghét bạn (hảo cảm < −20) thì RA TAY ĐỘC: đại thương, đang đại thương thì chết
     (cùng luật thích khách G5.6 b); còn lại tha / lấy bạc như nơi gọi trận đã xử. Bắt giam: để sau (chưa có nhà lao). */
(function () {
  'use strict';
  if (typeof S === 'undefined' || typeof NPCS === 'undefined' || typeof battle !== 'function') return;
  const KT = window.KT = {};
  const CF = KT.CF = {
    kieu: ['hieu_thang', 'ai_ky', 'hay_ghet', 'nong_nay'], tham: ['tham'], nguong: 0.45,
    lucSoat: 0.8, gia: 0.5, giaMin: 3, thuoc: 0.35, vatTh: 4, tinTh: 2, doiBac: 0.5, khongDua: 0.25, khongDuaTh: 6,
    thaBeg: 8, thaDefy: 10, thaNe: 5, ne: ['chinh_truc', 'trong_nghia'], giaTh: 5, giaThKieu: 14,
    hanBan: 45, hanTheLuc: 10, hanQuan: 25, chuY: 8, chuYNgoai: 10,
    docAc: ['ta_ac', 'tan_bao'], docAff: -20
  };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const tr = (p, ...ts) => window.CY ? CY.tr(p, ...ts) : ts.filter(t => (p.tinh || []).includes(t)).length;
  const aff = p => window.CY ? CY.aff(p) : (p.hc || 0) - (p.th || 0);
  const ngam = () => !!(window.TG && TG.ngam);
  KT.chet = p => !!(p && p.chet);

  // ---------- bọc battle: trận với NPC có tên ----------
  const b0 = window.battle;
  window.battle = function (kho, ten, lv, o) {
    const r = b0.apply(this, arguments);
    const id = o && o.npc != null ? o.npc : null, p = id != null ? NPCS[id] : null;
    if (!p || p.vo || p.chet || S.chet) return r;
    if (r && r.win) KT.thang(p); else KT.thua(p);
    return r;
  };

  // ---------- bạn thắng: bên gục chọn trước ----------
  KT.thang = p => {
    const kieu = tr(p, ...CF.kieu) >= CF.nguong, tham = tr(p, ...CF.tham) >= CF.nguong;
    const plea = kieu ? 'defy' : tham ? 'pay' : 'beg';
    if (p.bac == null && window.NHQ && NHQ.dam) NHQ.dam(p);
    const bac = Math.max(0, Math.round(p.bac || 0)), gia = Math.max(CF.giaMin, Math.round(bac * CF.gia)), ls = Math.round(bac * CF.lucSoat);
    const GI = { id: 'kt_giet', nhan: 'Kết liễu rồi lục soát', sub: `~${ls} bạc · người thân, thế lực của hắn sẽ thù` };
    const opts = plea === 'defy' ? [{ id: 'kt_tha', nhan: 'Tha cho hắn', sub: 'hắn coi là sỉ nhục' }, GI]
      : plea === 'pay' ? [{ id: 'kt_gia', nhan: `Nhận ${gia} bạc rồi tha`, sub: 'hắn ghi hận nhẹ' }].concat(KT.vatQuy(p) ? [{ id: 'kt_vat', nhan: `Nhận ${KT.vatQuy(p)} rồi tha`, sub: 'món quý nhất trong người hắn' }] : [], [{ id: 'kt_tin', nhan: 'Bắt hắn khai một tin rồi tha', sub: 'nơi kín hoặc người đáng chú ý quanh đây' }, { id: 'kt_tha', nhan: 'Tha, không nhận gì' }, GI])
      : [{ id: 'kt_tha', nhan: 'Tha mạng cho hắn', sub: 'hắn biết ơn' }, GI];
    const txt = plea === 'defy' ? `${p.ten} gục xuống, nghiến răng: "Muốn giết thì giết, ta không van xin!"` : plea === 'pay' ? `${p.ten} gục xuống, run rẩy: "Tha cho ta! Bạc, đồ trong người, hay tin tức gì ta cũng đưa!"` : `${p.ten} gục xuống, quỳ van xin tha mạng.`;
    S.ay = { npc: p.id, loai: 'ket_tran', ngay: S.ngay, plea, gia, ls, txt, opts };
    p.ay_loc = { loc: S.dd || 'hub', node: S.node, ngay: S.ngay };
    S.npc = p.id; S.chan = null; S.npcMsg = `<b class="warn">${esc(txt)}</b>`;
    if (window.UI && UI.st) UI.st.npcAn = false;
  };
  const banCuaP = p => (typeof banCua === 'function' ? banCua(p) : []).filter(o => o && !o.chet);
  KT.giai = id => {
    const a = S.ay, p = NPCS[a.npc]; S.ay = null; let m;
    if (id === 'kt_giet') {
      const g = Math.min(Math.round(p.bac || 0), a.ls); p.bac = Math.max(0, (p.bac || 0) - g); S.bac += g;
      m = `Bạn kết liễu ${p.ten} và lục soát được ${g} bạc.`;
      if ((typeof rK === 'function' ? rK('kt', p.id) : Math.random()) < CF.thuoc && typeof themVat === 'function') { themVat('Thuốc cầm máu', 1); m += ' Trong người hắn còn một lọ thuốc cầm máu.'; }
      if (window.PBN) { const L = PBN.lucSoat(p); if (L.length) m += ' ' + LOI.t('pb.npc.luc_soat', { ds: L.join(', ') }); }   // cả pháp bảo đang đeo
      banCuaP(p).forEach(o => { o.th = (o.th || 0) + CF.hanBan; });   // slain: người thân / bạn bè thề báo thù
      if (p.k) { const q = S.qh[p.k] = S.qh[p.k] || { hc: 0, th: 0 }; q.th += (p.tp === 'quan_lai' || p.tp === 'quan_nhan') ? CF.hanQuan : CF.hanTheLuc; }
      if (window.SH && SH.chuY) SH.chuY(CF.chuY);
      if (window.CY) NPCS.forEach(o => { if (!o.vo && !o.chet && o !== p && o.node === S.node) o.att = cl((o.att || 0) + CF.chuYNgoai, 0, 100); });
      if (typeof themViec === 'function') themViec({ ma: 'giet_npc', mo_ta: `kết liễu ${p.ten}`, cuc: 'tan_nhan', k: p.k, ten_ev: '' });
      if (window.TL) TL.tao({ t: `${p.ten} (${p.cv || ''}) bị giết ở ${(NODE[S.node] || {}).ten || S.node}.`, node: S.node, nong: 0.1, loai: 'giet', ref: p.id, ncBiet: true });
      KT.choChet(p);
    } else {
      if (id === 'kt_vat') { const v = KT.vatQuy(p); if (v) { const b = bauPb(p).find(x => x.ten === v); if (b) { p.bau = p.bau.filter(x => x !== b); PBN.choToi(b); } else { p.tui[v]--; if (p.tui[v] <= 0) delete p.tui[v]; themVat(v, 1); } } p.th = (p.th || 0) + CF.vatTh; m = v ? `${p.ten} miễn cưỡng trao ${v} rồi lủi đi.` : `${p.ten} chẳng còn gì quý, đành lủi đi.`; }
      else if (id === 'kt_tin') { p.th = (p.th || 0) + CF.tinTh; m = `${p.ten} khai: ${KT.khaiTin(p)}`; }
      else if (id === 'kt_gia') { const g = Math.min(Math.round(p.bac || 0), a.gia); p.bac = Math.max(0, (p.bac || 0) - g); S.bac += g; p.th = (p.th || 0) + (a.plea === 'defy' || tr(p, ...CF.kieu) >= CF.nguong ? CF.giaThKieu : CF.giaTh); m = `${p.ten} nhăn nhó móc ${g} bạc rồi lủi đi.`; }
      else if (a.plea === 'defy') { if (tr(p, ...CF.ne) >= CF.nguong) { p.hc = (p.hc || 0) + CF.thaNe; m = `Bạn tha cho ${p.ten}. Hắn im lặng hồi lâu rồi chắp tay: "Ân này ta nhớ."`; } else { p.th = (p.th || 0) + CF.thaDefy; m = `Bạn tha cho ${p.ten}. Hắn coi đó là sỉ nhục, mối hận càng sâu.`; } }
      else { p.hc = (p.hc || 0) + CF.thaBeg; m = `Bạn tha mạng cho ${p.ten}. Hắn rối rít cảm tạ rồi rời đi.`; }
      if (window.CY && CY.an()) CY.lo('giao thủ với ' + p.ten + ' mà hắn còn sống');   // L5: đối thủ còn sống → lộ
    }
    log(m, 'b'); if (!ngam()) { S.npc = p.chet ? null : p.id; S.npcMsg = esc(m); if (typeof render === 'function') render(); }
  };
  // món quý nhất trong túi NPC (p.tui) / một tin NPC khai ra
  const giaV = t => (window.KTE && KTE.giaVat(t)) || (window.CTC && CTC.gia(t, 'trang')) || 1;
  const bauPb = p => (window.PBN ? (p.bau || []).filter(PBN.la).sort((a, b) => CTC.gia(b.ten, b.mau) - CTC.gia(a.ten, a.mau)) : []);   // pháp bảo không đeo, món đắt trước
  KT.vatQuy = p => { const b = bauPb(p)[0], ks = Object.keys(p.tui || {}).filter(t => p.tui[t] > 0).sort((x, y) => giaV(y) - giaV(x)); return b && (!ks.length || CTC.gia(b.ten, b.mau) >= giaV(ks[0])) ? b.ten : ks[0] || null; };
  KT.khaiTin = p => {
    try { const an = ddKhu().dia_diem.filter(x => !ddLo(x)); if (an.length) { const x = an[Math.floor(rnd() * an.length)]; ddLoNoi(x, 'khai'); return `quanh đây có nơi kín tên ${x.ten}.`; } } catch (e) { }
    const o = NPCS.find(x => !x.vo && !x.chet && x !== p && x.node === S.node && x.k && !(S.tin || []).some(t => t.ref === x.id));
    if (o && typeof themTin === 'function') { themTin({ t: `${p.ten} khai: ${o.ten} (${o.cv}) ở đây đáng để ý.`, nguon: 'khai', ro: true, node: S.node, ref: o.id }); return `${o.ten} (${o.cv}) ở đây đáng để ý.`; }
    return 'chẳng biết gì đáng giá.';
  };
  // bạn gục trước kẻ tham (trận bạn tự gây: npcAct 'dau'): hắn đòi giá, bạn chọn trả bạc / đưa vật / kể tin / không đưa
  KT.doiGia = p => {
    if (ngam() || S.chet || S.vua_bat === S.ngay || tr(p, ...CF.tham) < CF.nguong) return '';
    const bac = Math.max(CF.giaMin, Math.round(S.bac * CF.doiBac)), vs = Object.keys(S.tui || {}).filter(t => S.tui[t] > 0).sort((a, b) => giaV(b) - giaV(a)), v = vs[0];
    const opts = [{ id: 'ktt_bac', nhan: `Trả ${Math.min(bac, S.bac)} bạc`, sub: 'hắn hài lòng bỏ đi' }].concat(v ? [{ id: 'ktt_vat', nhan: `Đưa ${v}`, sub: 'món quý nhất trong túi' }] : [], [{ id: 'ktt_tin', nhan: 'Kể cho hắn một tin', sub: 'bán đứng chút chuyện bạn biết' }, { id: 'ktt_khong', nhan: 'Không đưa gì', sub: `hắn tự lấy ~${Math.round(S.bac * CF.khongDua)} bạc, ghi hận` }]);
    const txt = `${p.ten} đặt chân lên ngực bạn: "Muốn yên thân thì nộp đồ ra!"`;
    S.ay = { npc: p.id, loai: 'ket_tran_thua', ngay: S.ngay, bac, vat: v || null, txt, opts }; S.npc = p.id;
    if (window.UI && UI.st) UI.st.npcAn = false; return ' ' + txt;
  };
  KT.giaiThua = id => {
    const a = S.ay, p = NPCS[a.npc]; S.ay = null; let m;
    if (id === 'ktt_bac') { const g = Math.min(a.bac, S.bac); S.bac -= g; p.bac = (p.bac || 0) + g; p.hc = (p.hc || 0) + 2; m = `Bạn nộp ${g} bạc. ${p.ten} cười khẩy bỏ đi.`; }
    else if (id === 'ktt_vat' && a.vat && S.tui[a.vat] > 0) { const mau = window.HTR ? HTR.mauTot(a.vat) : undefined, pb = window.PBN && PB.cua(a.vat); themVat(a.vat, -1, mau); if (pb) { const i = (S.bau || []).findIndex(b => b.ten === a.vat && b.mau === mau); if (i >= 0) S.bau.splice(i, 1); PBN.nhan(p, a.vat, mau, 'nguoi_choi'); } else { p.tui = p.tui || {}; p.tui[a.vat] = (p.tui[a.vat] || 0) + 1; } p.hc = (p.hc || 0) + 2; m = `Bạn đưa ${a.vat}. ${p.ten} giắt vào người rồi bỏ đi.`; }
    else if (id === 'ktt_tin' && (S.tin || []).length) { p.hc = (p.hc || 0) + 1; const t = S.tin[S.tin.length - 1]; m = `Bạn kể cho ${p.ten} chuyện: "${String(t.t || '').slice(0, 80)}". Hắn gật gù bỏ đi.`; }
    else { const g = Math.round(S.bac * CF.khongDua); S.bac -= g; p.bac = (p.bac || 0) + g; p.th = (p.th || 0) + CF.khongDuaTh; m = `Bạn không chịu đưa gì. ${p.ten} lục lấy ${g} bạc, nhổ nước bọt rồi bỏ đi.`; }
    log(m, 'b'); S.npc = p.id; S.npcMsg = esc(m); if (typeof render === 'function') render();
  };
  // NPC chết: rời khỏi thế giới (kế vị: he/vong_doi.js bọc hàm này)
  KT.choChet = p => { p.chet = true; p.chet_ngay = S.ngay; p.node = '__chet__'; p.bt = 0; p.ay_loc = null; if (S.npc === p.id) S.npc = null; };

  // ---------- bạn gục trước NPC có tên ----------
  KT.thua = p => {
    if (tr(p, ...CF.docAc) >= CF.nguong && aff(p) < CF.docAff) {
      if (window.TT && TT.bac && TT.bac() >= 2) { log(`${p.ten} không dừng tay khi bạn đã gục.`, 'b'); if (TT.chet) TT.chet(`Bạn bị ${p.ten} xuống tay khi đã gục — vết thương cũ chưa lành.`); else S.chet = true; return; }
      if (window.TT) TT.nang(`${p.ten} xuống tay độc`, 2); log(`${p.ten} không dừng tay khi bạn đã gục: bạn bị đại thương.`, 'b');
    } else if (!ngam()) log(`${p.ten} thấy bạn đã gục thì dừng tay.`, 'm');
  };

  // ---------- giải lựa chọn kết trận (bọc AY.giai) ----------
  if (window.AY && AY.giai) { const g0 = AY.giai; AY.giai = function (id) { const a = S.ay; if (a && a.loai === 'ket_tran') return KT.giai(/^kt_/.test(id) ? id : 'kt_tha'); if (a && a.loai === 'ket_tran_thua') return KT.giaiThua(/^ktt_/.test(id) ? id : 'ktt_khong'); return g0.apply(this, arguments); }; }
})();
