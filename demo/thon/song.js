/* Đời sống trong thôn: sinh tồn từng nhà, chuyện giữa người với người, người tự tìm đến (the_gioi/113 §20).
   Nạp sau thon.js, dùng chung trạng thái qua TL.nb. Số trong D.song và CF: TẠM. */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const TL = G.TL, N = TL.nb, D = N.D, CF = N.CF, S = D.song;
  const T = () => N.T, ten = N.ten, bam = N.bam;
  const NGUOI = Object.keys(S.nha);
  const NGHE_KHUYA = ['cai_cai', 'chuot', 'bo_dau', 'tuan_dinh', 'tuu_lau', 'do_dau'];
  const GIAU = id => S.nha[id][2] >= 11;
  const coMot = (id, ds) => ds.some(k => N.coTag(id, k));
  const khoa = () => `${T().ngay} ${T().buoi}`;

  function moiVan() {
    const t = T();
    t.kho = S.kho_dau;
    NGUOI.forEach(i => { const [gao, bac] = S.nha[i]; t.nk[i] = { gao, bac, doi: 0 }; });
  }
  const ghi = (id, s) => { const t = T(), l = t.dn[id] || (t.dn[id] = []); const x = `N${t.ngay}: ${s}`; if (l.includes(x)) return; l.unshift(x); if (l.length > 4) l.pop(); };
  const tin = (muc, s) => T().tin_npc.push([muc, s]);

  // ---------- mỗi sáng: kiếm ăn, mua gạo, ăn, và xoay xở khi đói ----------
  function quaNgay(so) {
    const t = T(), g = N.gd();
    t.suat = {}; t.mua_thit = 0;
    const lat = (t.lat.lao_ban_gao || 0) > t.ngay || N.vang('lao_ban_gao');
    if (!lat) t.kho = Math.min(S.kho_tran, t.kho + S.ve[g]); else so.push('Tiệm gạo không mở: chợ không có gạo mới.');
    const ds = NGUOI.filter(i => !N.vang(i) && t.nk[i]);
    // người túng đi nhận việc thuê trước bạn
    const tung = ds.filter(i => N.khoe(i) && t.nk[i].bac < N.giaGao() && !GIAU(i) && bam(`vac ${i} ${t.ngay}`) < 0.5);
    if (tung.length) { const i = tung[Math.floor(bam(`vac ${t.ngay}`) * tung.length)]; t.suat.khuan_vac = 1; t.nk[i].bac += 8; ghi(i, 'ra chợ khuân thuê từ tờ mờ sáng'); tin(0, `${ten(i)} ra chợ giành việc khuân vác từ sớm.`); }
    // thứ tự mua gạo: ai nhiều bạc mua trước
    ds.slice().sort((a, b) => t.nk[b].bac - t.nk[a].bac).forEach(i => {
      const x = t.nk[i];
      if (N.khoe(i)) x.bac += Math.round(S.nha[i][2] * S.he_thu[g] * (0.4 + 1.2 * bam(`thu ${i} ${t.ngay}`)));
      const muon = GIAU(i) ? 5 : 2, gia = N.giaGao();
      while (i !== 'lao_ban_gao' && x.gao < muon && x.bac >= gia && t.kho > 0) { x.gao++; x.bac -= gia; t.kho--; }
      if (x.gao > 0) { x.gao--; x.doi = 0; } else x.doi++;
    });
    // đói thì xoay: người thân đem cho, kẻ gian đi lấy, kiệt sức thì nằm
    ds.filter(i => t.nk[i].doi > 0).forEach(i => {
      const x = t.nk[i];
      const cho = ds.filter(j => j !== i && t.nk[j].gao >= 3 && N.qh(i, j) >= 15 && !coMot(j, ['ta_ac', 'ai_ky'])).sort((a, b) => N.qh(i, b) - N.qh(i, a))[0];
      if (cho && bam(`giup ${i} ${t.ngay}`) < 0.7) { t.nk[cho].gao -= 1; x.gao += 1; x.doi = 0; N.doiQH(i, cho, 5); ghi(cho, `đem gạo sang cho ${ten(i)}`); ghi(i, `được ${ten(cho)} cho gạo`); tin(0, `${ten(cho)} đem gạo sang cho ${ten(i)}.`); return; }
      if (coMot(i, ['tay_may', 'ta_ac', 'co_hoi']) && N.khoe(i)) {
        const nan = ds.filter(j => j !== i && t.nk[j].gao >= 2).sort((a, b) => N.qh(i, a) - N.qh(i, b))[0];
        if (nan && bam(`lay ${i} ${t.ngay}`) < 0.6) {
          t.nk[nan].gao -= 1; x.gao += 1; x.doi = 0;
          if (bam(`lo ${i} ${t.ngay}`) < 0.4) { N.doiQH(i, nan, -15); ghi(i, `bị ${ten(nan)} bắt gặp lấy trộm gạo`); ghi(nan, `bắt gặp ${ten(i)} lấy trộm gạo`); tin(2, `${ten(nan)} bắt gặp ${ten(i)} thò tay vào chum gạo nhà mình.`); }
          else { ghi(nan, 'chum gạo vơi mà không rõ vì sao'); tin(0, `Nhà ${ten(nan)} kêu mất gạo.`); }
          return;
        }
      }
      if (x.doi >= 3 && N.khoe(i)) { t.om[i] = t.ngay + 2; x.gao += 1; x.doi = 1; ghi(i, 'đứt bữa, nằm liệt'); tin(2, `Đứt bữa mấy ngày, ${ten(i)} nằm liệt.`); }
      else if (x.doi === 2) ghi(i, 'hai ngày không có hạt gạo');
    });
    if (t.kho < CF.kho_it) so.push(t.kho ? `Chợ chỉ còn ${t.kho} đấu gạo, giá đội lên.` : 'Chợ không còn hạt gạo nào.');
    else if (t.kho < 2 * CF.kho_it) so.push(`Gạo ở chợ vơi dần (còn ${t.kho} đấu). Nhà lo xa đã bắt đầu trữ.`);
  }

  // việc người chơi làm ăn vào bạc, gạo của người trong thôn
  function sauViec(v, bac) {
    const t = T();
    if (v.id === 'mua_gao') t.kho = Math.max(0, t.kho - 1);
    if (v.id === 'ban_thit') { t.mua_thit++; if (t.nk.hang_thit) t.nk.hang_thit.bac = Math.max(0, t.nk.hang_thit.bac - bac); }
    if (v.chu && bac && t.nk[v.chu]) t.nk[v.chu].bac = Math.max(0, t.nk[v.chu].bac - bac);
    if (v.id === 'cho_com') ['cai_cai', 'chuot'].forEach(i => { t.nk[i].gao += 1; t.nk[i].doi = 0; });
  }
  function nhan(id, v) { const x = T().nk[id]; if (!x) return; if (v === 'gao') { x.gao++; x.doi = 0; } else if (v === 'thit') { x.gao++; x.doi = 0; } else x.bac += CF.tt_bac_so; }
  const dangNgu = id => T().buoi === 4 && !NGHE_KHUYA.includes(id) && TL.tang(id) < 2;
  function tinhCanh(id) {
    const x = T().nk[id]; if (!x) return '';
    const t = TL.tang(id);
    if (t >= 1) return `Nhà còn ${x.gao} đấu gạo, ${x.bac} bạc${x.doi ? ` · đã đói ${x.doi} ngày` : ''}`;
    return x.doi ? 'Trông gầy, như người đứt bữa.' : '';
  }

  // ---------- giữa người với người, mỗi khung (trừ đêm) ----------
  const CANH = {
    cai: ['đang cãi nhau', 'cãi nhau với'], chuyen: ['đang rì rầm chuyện trò', 'chuyện trò với'],
    ruou: ['đang ngồi uống với nhau', 'ngồi uống với'], ti: ['đang tỉ thí', 'tỉ thí với']
  };
  function khung() {
    const t = T(); t.giao = {};
    if (t.buoi === 4) return;
    Object.keys(D.noi).forEach(noi => {
      const ds = TL.nguoiO(noi).filter(i => S.nha[i] && N.khoe(i) && !(t.canh && (t.canh.nan === i || t.canh.ke === i)));
      if (ds.length < 2 || bam(`giao ${noi} ${khoa()}`) >= CF.npc_giao) return;
      const a = ds[Math.floor(bam(`a ${noi} ${khoa()}`) * ds.length)], con = ds.filter(i => i !== a), b = con[Math.floor(bam(`b ${noi} ${khoa()}`) * con.length)];
      const q = N.qh(a, b), r = bam(`k ${noi} ${khoa()}`);
      const k = q <= -15 || (q < 0 && r < 0.3) ? 'cai' : S.vo.includes(a) && S.vo.includes(b) && r < 0.4 ? 'ti' : q >= 15 && t.buoi === 3 ? 'ruou' : 'chuyen';
      N.doiQH(a, b, k === 'cai' ? -4 : k === 'ruou' ? 3 : k === 'ti' ? 2 : q >= 0 ? 2 : 1);
      t.giao[noi] = { a, b, k };
      ghi(a, `${CANH[k][1]} ${ten(b)}`); ghi(b, `${CANH[k][1]} ${ten(a)}`);
      if (k === 'cai' && N.qh(a, b) <= -25 && bam(`to ${noi} ${khoa()}`) < 0.3) tin(0, `${ten(a)} và ${ten(b)} to tiếng ở ${D.noi[noi].ten.toLowerCase()}.`);
    });
  }
  // người chơi chen vào: can (đang cãi) hoặc góp chuyện
  function canhGiao(noi) {
    const t = T(), c = t.giao[noi]; if (!c || t.cho || t.het || t.chet) return null;
    return { loi: `${ten(c.a)} và ${ten(c.b)} ${CANH[c.k][0]}.`, nut: c.k === 'cai' ? 'Can hai người' : c.k === 'ti' ? 'Đứng xem, bình một câu' : 'Góp chuyện', k: c.k };
  }
  const pHoa = c => Math.max(0.15, Math.min(0.9, 0.4 + (T().cs.SPR / N.F(T().nac) - 1) + 0.12 * (Math.max(0, TL.tang(c.a)) + Math.max(0, TL.tang(c.b)))));
  function chenVao(noi) {
    const t = T(), c = t.giao[noi]; if (!c || !canhGiao(noi)) return null;
    delete t.giao[noi];
    const doi = [], lines = [];
    if (c.k === 'cai') {
      if (N.rnd() < pHoa(c)) { N.doiQH(c.a, c.b, 8); N.apDung({ hc: { [c.a]: 3, [c.b]: 3 } }, doi); lines.push(['', 'Bạn nói vài câu phải trái. Hai người nguôi dần rồi ai về việc nấy.']); }
      else { const x = bam(`giandu ${khoa()}`) < 0.5 ? c.a : c.b; N.apDung({ hc: { [x]: -3 } }, doi); lines.push([x, 'Chuyện của ta, ai mượn ngươi xen vào!']); }
    } else if (c.k === 'ti') { N.apDung({ cs: { PER: 0.25 }, hc: { [c.a]: 1, [c.b]: 1 } }, doi); lines.push(['', 'Bạn đứng xem hết mấy hiệp, nhận ra một chỗ hở.']); }
    else {
      N.apDung({ hc: { [c.a]: 1, [c.b]: 1 } }, doi); lines.push(['', 'Bạn kéo ghế ngồi cùng, chuyện nắng mưa.']);
      const z = N.rnd() < 0.2 ? N.sapToi(5)[0] : null, s = z && N.hay(z, false); if (s) { lines.push([c.a, 'Nghe người ta nói: ' + s]); doi.push('ghi thêm vào Sổ thiên cơ'); }
    }
    return { ten: D.noi[noi].ten, lines, doi };
  }

  // ---------- người tự tìm đến ----------
  const MO = {
    xin: i => [[i, 'Ta ngại mở miệng... nhưng trong nhà không còn hạt nào. Cho ta đỡ một đấu.']],
    cho: i => [[i, 'Nhà ta dư ít gạo. Cầm lấy, đừng khách sáo.']],
    ru: i => [[i, 'Xong việc chưa? Làm chén cho ấm bụng.']],
    tro: i => [['', `${ten(i)} thấy bạn thì dừng chân.`], [i, 'Dạo này ăn ở ra sao? Ngồi nói chuyện một lát.']],
    nho: i => [[i, 'Đang có việc nặng một mình làm không xuể. Giúp ta một lúc được không?']],
    ti: i => [[i, 'Đứng không mãi ngứa tay. Qua vài chiêu!']],
    gay: i => [['', `${ten(i)} chắn giữa lối, hất hàm nhìn bạn.`], [i, 'Con nhà lò rèn mà đi đứng nghênh ngang nhỉ?']],
    bao: i => [[i, 'Ta tìm ngươi nãy giờ. Có chuyện phải cho ngươi hay trước.']]
  };
  const TEN_K = { xin: 'xin đỡ gạo', cho: 'đem cho gạo', ru: 'rủ uống rượu', tro: 'ghé chuyện trò', nho: 'nhờ một tay', ti: 'đòi tỉ thí', gay: 'kiếm chuyện', bao: 'báo tin' };
  const nguySapToi = () => N.sapToi(4)[0];
  function hopLe(id) {
    const t = T(), tg = TL.tang(id), x = t.nk[id], ds = [];
    if (x.doi > 0 && x.gao < 1 && tg >= 0 && t.gao >= 2) ds.push(['xin', 2]);
    if (tg >= 2 && x.gao >= 4 && t.gao < 3) ds.push(['cho', 3]);
    if (tg >= 1 && (t.buoi === 2 || t.buoi === 3)) ds.push(['ru', 0.8]);
    if (tg >= 1 || (tg === 0 && N.coTag(id, 'nhieu_chuyen'))) ds.push(['tro', 1]);
    if (tg >= 0 && t.buoi < 3 && !GIAU(id)) ds.push(['nho', 0.6]);
    if (tg >= 0 && S.vo.includes(id) && coMot(id, ['hieu_thang', 'mo_cuong']) && t.hp > 0.7) ds.push(['ti', 0.8]);
    if (coMot(id, ['uc_hiep', 'khinh_nguoi']) && tg < 1) ds.push(['gay', 1.4]);
    if (tg >= 2 && nguySapToi()) ds.push(['bao', 2]);
    return ds;
  }
  function timDen() {
    const t = T();
    if (t.cho || t.het || t.chet || t.buoi === 4 || t.khach_ngay === t.ngay || (t.ngay === 1 && t.buoi < 2)) return;
    if (bam(`khach ${khoa()}`) >= CF.khach_ti_le) return;
    const ds = [];
    NGUOI.forEach(i => { if (!TL.oDau(i) || !N.khoe(i) || t.ngay - (t.khach_cu[i] || -99) < CF.khach_cach) return; hopLe(i).forEach(([k, w]) => ds.push([i, k, w])); });
    if (!ds.length) return;
    let r = bam(`ai ${khoa()}`) * ds.reduce((a, x) => a + x[2], 0);
    const [ai, loai] = ds.find(x => (r -= x[2]) <= 0) || ds[ds.length - 1];
    t.khach = { ai, loai }; t.khach_ngay = t.ngay; t.khach_cu[ai] = t.ngay; t.cho = 'khach';
  }
  const dich = id => ({ lv: D.nguoi[id].nac, kho: 'de', ten: ten(id), yeu: 0.9 });
  function luaChon() {
    const t = T(), { ai, loai } = t.khach, ds = [];
    const c = (k, ten2, ghi, mo) => ds.push({ k, ten: ten2, ghi, mo: mo !== false });
    const danhGia = () => { const s = dich(ai); return `đấu ${s.ten} (${G.CG.ten(s.lv)}) · bạn ${TL.danhGia(s)}`; };
    if (loai === 'xin') { c('cho1', 'Sẻ một đấu', '−1 đấu · người ta nhớ ơn', t.gao >= 1); c('cho2', 'Đưa hẳn hai đấu', '−2 đấu · ơn nặng', t.gao >= 2); c('tu', 'Nhà ta cũng thiếu', 'mất lòng'); }
    else if (loai === 'cho') { c('nhan', 'Nhận lấy', '+2 đấu gạo'); c('tu', 'Cảm ơn, xin giữ lại', 'người ta nể'); }
    else if (loai === 'ru') { c('di', 'Đi', 'tốn một buổi · thân hơn, hay nghe chuyện'); c('tu', 'Khất lần khác', ''); }
    else if (loai === 'tro') { c('di', 'Tiếp chuyện', 'không tốn buổi'); c('tu', 'Đang bận', ''); }
    else if (loai === 'nho') { c('di', 'Giúp', 'tốn một buổi · công và ân'); c('tu', 'Để lúc khác', 'mất lòng'); }
    else if (loai === 'ti') { c('di', 'Nhận lời', 'tốn một buổi · ' + danhGia()); c('tu', 'Từ chối', 'bị coi là nhát'); }
    else if (loai === 'gay') { c('nhin', 'Nhịn, đi vòng', 'rèn được tính'); c('cai', 'Đối đáp lại', 'dựa vào Tinh thần'); c('danh', 'Ra tay', danhGia()); c('bac', 'Dúi 5 bạc cho yên', 'mất tiền', t.bac >= 5); }
    else { c('di', 'Nghe', 'thêm điều vào Sổ thiên cơ'); }
    return ds;
  }
  function canhKhach() {
    const { ai, loai } = T().khach;
    return { ten: `${ten(ai)} ${TEN_K[loai]}`, ai, loai, lines: MO[loai](ai), chon: luaChon() };
  }
  // lời người chơi đáp khách; không ghi vai vế vì khách có thể là bất kỳ ai
  const BAN_K = {
    xin: { cho1: 'Còn ít đây, cầm một đấu về đã.', cho2: 'Cầm cả hai đấu đi.', tu: 'Nhà tôi cũng đang đong từng bữa.' },
    cho: { nhan: 'Vậy tôi xin nhận. Đa tạ.', tu: 'Đa tạ, cứ giữ lấy mà ăn.' },
    ru: { di: 'Đi thì đi.', tu: 'Để khi khác nhé.' },
    tro: { di: 'Cũng tạm. Ngồi đây đã.', tu: 'Tôi đang dở tay, hôm khác nhé.' },
    nho: { di: 'Làm gì, chỉ tôi.', tu: 'Giờ chưa được, để lúc khác.' },
    ti: { di: 'Được, qua vài chiêu.', tu: 'Hôm nay thì thôi.' },
    gay: { cai: 'Đường làng chứ đường nhà ai.', danh: 'Tránh ra.', bac: 'Cầm lấy uống nước, cho tôi đi.' },
    bao: { di: 'Chuyện gì thế? Nói đi.' }
  };
  const pCai = ai => Math.max(0.1, Math.min(0.9, 0.4 + (T().cs.SPR / N.F(T().nac) - 1) - 0.1 * (D.nguoi[ai].nac - T().nac)));
  function chonKhach(k) {
    const t = T(); if (t.cho !== 'khach' || !t.khach) return null;
    const { ai, loai } = t.khach, c = luaChon().find(x => x.k === k); if (!c || !c.mo) return null;
    const doi = [], lines = [], x = t.nk[ai], tham = N.coTag(ai, 'tham'), tieu = canhKhach().ten;
    const ap = h => N.apDung(h, doi), tinMoi = p => { const z = N.rnd() < p ? N.sapToi(6)[0] : null, s = z && N.hay(z, false); if (s) { lines.push([ai, 'Tiện nói ngươi hay: ' + s]); doi.push('ghi thêm vào Sổ thiên cơ'); } return s; };
    let kq = null, ton = false;
    const cauBan = (BAN_K[loai] || {})[k]; if (cauBan) lines.push(['_ban', cauBan]);
    if (loai === 'xin') {
      if (k === 'tu') { ap({ hc: { [ai]: tham ? -8 : -4 } }); lines.push([ai, '...Ừ. Ai cũng khó.']); }
      else { const n = k === 'cho2' ? 2 : 1; x.gao += n; x.doi = 0; ap({ gao: -n, hc: { [ai]: n === 2 ? 16 : 10 }, an: { [ai]: n === 2 ? 14 : 8 } }); lines.push([ai, 'Ơn này ta ghi.']); }
    } else if (loai === 'cho') {
      if (k === 'nhan') { x.gao -= 2; ap({ gao: 2, hc: { [ai]: 1 } }); } else { ap({ hc: { [ai]: 3 } }); lines.push([ai, 'Ngươi cũng khái tính.']); }
    } else if (loai === 'ru') {
      if (k === 'di') { ton = true; ap({ bac: t.bac >= 4 ? -4 : 0, hc: { [ai]: 8 } }); lines.push([ai, 'Rượu nhạt, người không nhạt là được.']); tinMoi(0.35); } else ap({ hc: { [ai]: -1 } });
    } else if (loai === 'tro') {
      if (k === 'di') { ap({ hc: { [ai]: 4 } }); if (!tinMoi(0.25)) { const ch = TL.chuoiCua(ai); lines.push([ai, ch && ch.tiep ? 'Có dịp thì ghé chỗ ta. Ta còn chuyện muốn hỏi.' : D.noi_chuyen[ai][Math.min(1, N.gd())][t.ngay % 2]]); } } else ap({ hc: { [ai]: -1 } });
    } else if (loai === 'nho') {
      if (k === 'di') { ton = true; const cong = Math.min(6, x.bac); x.bac -= cong; ap({ bac: cong, hc: { [ai]: 9 }, an: { [ai]: 5 }, cs: { STR: 0.3, END: 0.3 } }); lines.push([ai, 'Không có ngươi thì tới tối cũng chưa xong.']); } else ap({ hc: { [ai]: -3 } });
    } else if (loai === 'ti') {
      if (k === 'di') { ton = true; const truoc = t.hp; kq = N.danh(dich(ai)); t.hp = Math.max(t.hp, truoc - 0.2); ap({ hc: { [ai]: kq.win ? 6 : 4 }, cs: { AGI: 0.4, PER: 0.4 } }); lines.push([ai, kq.win ? 'Được lắm!' : 'Còn phải luyện.']); } else { ap({ hc: { [ai]: -3 } }); lines.push([ai, 'Chán thật.']); }
    } else if (loai === 'gay') {
      if (k === 'nhin') { ap({ cs: { SPR: 0.3 } }); lines.push(['', 'Bạn nuốt cục tức, đi vòng. Sau lưng có tiếng cười.']); }
      else if (k === 'bac') { x.bac += 5; ap({ bac: -5, hc: { [ai]: 3 } }); }
      else if (k === 'cai') { if (N.rnd() < pCai(ai)) { ap({ hc: { [ai]: 5 }, cs: { SPR: 0.2 } }); lines.push([ai, '...Mồm miệng khá đấy.']); } else { ap({ hc: { [ai]: -6 } }); lines.push([ai, 'Nhớ lấy mặt ngươi.']); } }
      else { kq = N.danh(dich(ai)); ap({ hc: { [ai]: kq.win ? -6 : -3 } }); if (kq.win) t.khach_cu[ai] = t.ngay + 8; else ap({ bac_ti_le: -0.3 }); lines.push(['', kq.win ? `${ten(ai)} lồm cồm bò dậy, lủi mất.` : 'Bạn thua, bị lục túi.']); }
    } else { const z = nguySapToi(), s = z && N.hay(z, false); lines.push([ai, s || 'Mà thôi, giữ mình cho kỹ.']); if (s) doi.push('ghi thêm vào Sổ thiên cơ'); ap({ hc: { [ai]: 2 } }); }
    ghi(ai, `${TEN_K[loai]} (bạn: ${c.ten.toLowerCase()})`);
    N.ghiBC(tieu, c.ten, kq, doi);
    t.khach = null; t.cho = null;
    if (!t.chet) { if (ton) N.tiepBuoi(); else N.kiemDen(); }
    return { ten: tieu, lines, doi, tran: kq };
  }
  // cho bộ tự quyết của mô phỏng
  function netKhach() {
    const t = T(), { ai, loai } = t.khach;
    return luaChon().filter(c => c.mo).map(c => {
      const k = c.k, l = { k, ten: c.ten, net: {}, goc: 0, goc_chu: 'lợi rõ', p: null, chi: 0, haiBan: false };
      if (k === 'tu') { l.net = { lui: 0.3, ton: -0.2 }; l.goc = loai === 'xin' && t.gao < 3 ? 1 : -0.2; l.goc_chu = 'giữ được gạo nhà'; l.haiBan = loai === 'xin' && TL.tang(ai) >= 2 && t.gao >= 3; }
      else if (loai === 'xin') { l.net = { giup: k === 'cho2' ? 1.2 : 0.7, ton: k === 'cho2' ? 0.8 : 0.4, an: 0.5 }; l.goc = t.gao - (k === 'cho2' ? 2 : 1) >= 2 ? 0.4 : -1; }
      else if (loai === 'cho') { l.net = { kiem: 0.6 }; l.goc = 0.8; }
      else if (loai === 'ti') { const p = TL.tiLe(dich(ai)); l.net = { danh: 0.6, ren: 0.6, giup: 0.3 }; l.goc = t.hp > 0.7 ? 0.2 : -1; l.p = p < 0.5 ? 0.5 : p; }
      else if (loai === 'gay') {
        l.net = { nhin: { lui: 1 }, cai: { tim: 0.2 }, danh: { danh: 1 }, bac: { ton: 0.5, lui: 0.5 } }[k];
        l.goc = { nhin: 0.5, cai: pCai(ai) - 0.5, danh: 0, bac: -0.5 }[k]; l.goc_chu = k === 'nhin' ? 'êm chuyện' : 'cãi được';
        if (k === 'danh') l.p = TL.tiLe(dich(ai)); if (k === 'bac') l.chi = 5;
      } else { l.net = { giup: 0.5, tim: loai === 'bao' ? 1 : 0.2, kiem: loai === 'nho' ? 0.3 : 0 }; l.goc = loai === 'bao' ? 1.5 : 0.4; l.chi = loai === 'ru' && t.bac >= 4 ? 4 : 0; }
      return l;
    });
  }

  G.SONG = { moiVan, quaNgay, sauViec, nhan, dangNgu, tinhCanh, khung, canhGiao, chenVao, timDen, canhKhach, chonKhach, netKhach, hopLe, NGHE_KHUYA };
})();
