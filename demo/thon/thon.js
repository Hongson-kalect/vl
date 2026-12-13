/* Lát cắt "thôn Thanh Hà" (the_gioi/113 §12): luật chơi, không đụng DOM (chạy được cả trong node).
   Dùng lại data_he.js, he/tinh_cach.js, he/chon.js, he/canh_gioi.js, he/nv.js, he/ky_nang.js, he/chien.js. Dữ liệu: thon/data_thon.js.
   Ba cơ chế mới (người dùng duyệt 2026-12-05): lựa chọn có điều kiện · người chết/đi làm đổi sự kiện · đêm công tính từ người còn sống.
   MỌI SỐ LÀ TẠM; nhịp ngày/buổi là chỗ giữ tạm vì thời gian chưa bàn. */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const D = G.THON, C = D.cf;
  const CF = Object.assign({ doi_chet: 3, chet_duoi: 0.35, phong_do: 0.12, ngay_g3: 17, ngay_g4: 23, hoi_dem: 0.15, doi_mat: 0.2, noi_ngay: 3, noi_hc: 3, lap: 0.6, doan_tran: 60 }, C);
  const BASE = ['STR', 'AGI', 'VIT', 'END', 'PER', 'SPR'], TEN_CS = { STR: 'Sức mạnh', AGI: 'Thân pháp', VIT: 'Thể chất', END: 'Bền bỉ', PER: 'Cảm giác', SPR: 'Tinh thần' };
  const TANG = ['lạ', 'quen mặt', 'bạn', 'hảo hữu'];
  // công thức 105: ngưỡng F(n), trần, trộn chỉ số ra dẫn xuất (chép từ he/chi_so.js)
  const daiCG = n => ((G.DATA_HE.canh_gioi || [])[n - 1] || {}).dai_canh_gioi;
  const F = n => { let f = 10; for (let i = 2; i <= n; i++) f *= daiCG(i) !== daiCG(i - 1) ? 1.25 : 1.10; return f; };
  const tran = n => F(n) + 0.3 * (F(n + 1) - F(n));
  const BK = { quyen: ['STR', 'VIT'], thuong: ['PER', 'END'] };
  const TRON = { phong_ngu: { VIT: 0.7, STR: 0.3 }, khi_huyet: { VIT: 0.75, END: 0.25 }, chinh_xac: { PER: 0.7, AGI: 0.3 }, toc_do: { AGI: 1 }, hoi_tam: { PER: 0.6, SPR: 0.4 }, ne_tranh: { AGI: 1 } };

  let T = null;
  const hatRnd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function rnd() { T.r = (T.r + 0x6D2B79F5) | 0; let a = T.r, t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  const so1 = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
  const ten = id => (D.nguoi[id] || {}).ten || id;
  const gd = () => T.ngay < CF.ngay_g2 ? 0 : T.ngay < CF.ngay_g3 ? 1 : T.ngay < CF.ngay_g4 ? 2 : 3;
  const TEN_GD = ['Yên', 'Siết', 'Rạn', 'Trước bão'];
  // ngày trại đánh không cố định: lùi/sớm theo việc bạn làm (người dùng duyệt 2026-12-05; mọi số tạm)
  const ngayCong = () => T.ngay_cong;
  function doiNgayCong(v, doi) {
    if (T.sk.cong || T.het) return;
    const [thap, cao] = D.cong.kep, cu = T.ngay_cong, san = T.ngay + CF_bao();
    let n = v === 'gap' ? Math.min(cu, Math.max(thap, san)) : Math.max(thap, Math.min(cao, cu + v));
    if (n < cu) n = Math.min(cu, Math.max(n, san));
    if (n === cu) return;
    T.ngay_cong = n; T.bao_cong = 0;
    if (T.biet.cong) T.biet.cong = { n, chac: true, moi: T.ngay };
    if (doi) doi.push(T.biet.cong ? `đêm công dời sang ngày ${n}` : n < cu ? 'trại sẽ kéo xuống sớm hơn' : 'trại còn nán lại thêm');
  }
  const CF_bao = () => D.cong.bao_truoc;
  const nhat = s => { T.nhat.push(`N${T.ngay} ${CF.buoi[T.buoi]}: ${s}`); };
  // biến cố vào Sổ thiên cơ: trong mô phỏng ghi riêng cho lần đó, ngoài đời ghi vào sổ thực tại
  const ghiBC = (ten, chon, kq, doi) => (T.mp ? T.mp.bc : T.bc).push({ n: T.ngay, b: T.buoi, ten, chon: chon || '', kq: kq ? (kq.win ? 'thắng ' : 'thua ') + kq.dich.ten : '', doi: (doi || []).join(' · ') });

  function moiVan(hat) {
    hat = (hat || 1) >>> 0;
    T = { v: 11, nk: {}, kho: 0, suat: {}, mua_thit: 0, khach: null, khach_ngay: 0, khach_cu: {}, dn: {}, giao: {}, dang_ngu: 0, duong: 0, vk: 0, tt: {}, tt_ngay: {}, hen: {}, ngay_cong: D.cong.ngay, bao_cong: 0, tp: null, van: 0, va: {}, qh: {}, om: {}, lat: {}, uc_sau: 0, nx: {}, onpc: {}, hanh: {}, canh: null, tin_npc: [], uc: {}, don_giau: 0, xm: { vend: {}, xong: {}, cur: null, nghi: 0 }, lo: {}, giam: {}, san: 0, ban: 0, bc: [], so_mp: [], x: {}, hat, r: hat * 7919 | 0, ngay: 1, buoi: 0, nac: CF.nac_dau, cs: {}, hp: 1, bac: CF.bac_dau, gao: CF.gao_dau, vat: { thit: 0, cao: 0 }, kns: [], ky: null, hc: Object.fromEntries(Object.entries(D.npc.nguoi).map(([i, x]) => [i, x.hc0])), an: {}, mat: {}, co: {}, sk: {}, manh: [], noi_n: 0, da_noi: {}, lap: {}, cho: null, so: null, nhat: [], chet: null, het: null, gio_gia: 0 };
    G.SONG.moiVan();
    const k = F(CF.nac_dau) / 10, lech = { STR: 2, END: 1, PER: -1 };   // con thợ rèn (105)
    BASE.forEach(b => T.cs[b] = Math.round((CF.cs_dau + (lech[b] || 0)) * k * 100) / 100);
    T.tc = G.TCG.nguoiChoi('Thợ rèn', rnd);   // người chơi theo xuất thân (the_gioi/75 §7)
    const trong = ([a, b]) => a + Math.floor(rnd() * (b - a + 1));
    T.haz = {}; Object.entries(D.sk).forEach(([id, e]) => { if (e.haz) T.haz[id] = trong(e.khoang); });
    T.lung = D.lung.khoang.map(trong); T.biet = {}; T.mp = null; T.mp_ngay = 0;
    npcBuoi();
    kiemDen();
    return T;
  }

  // ---------- người ----------
  const vang = id => T.mat[id] === 'chet' || T.mat[id] === 'di' || T.mat[id] === 'troi';
  const giam = id => (T.giam[id] || 0) > T.ngay;
  const om = id => (T.om[id] || 0) > T.ngay;   // nằm nhà ít ngày: bị đánh, bị lật sạp
  const khoe = id => !T.mat[id] && !giam(id) && !om(id);
  function tang(id) {
    const v = T.hc[id] || 0; if (v <= -20) return -1;
    let t = v >= 70 ? 3 : v >= 40 ? 2 : v >= 15 ? 1 : 0;
    if (t < 2 && v >= 15 && (T.an[id] || 0) >= 20) t = 2;   // 80 §A: ân đẩy tầng
    return t;
  }
  const tenTang = id => tang(id) < 0 ? 'ghét' : TANG[tang(id)];
  // gốc gác ở thôn đày (121 §3): chỉ biết khi đủ thân; dân sinh tại đây / dân ngoài biết sớm hơn người mang án
  const anBiet = id => { const x = D.an[id]; return x && tang(id) >= (x.tang == null ? CF.an_tang[x.loai] : x.tang) ? x.loi : ''; };
  const oDau = id => { if (vang(id) || giam(id)) return null; if (D.nguoi[id].noi === 'trai') return null; return T.mat[id] === 'thuong' || om(id) || (id === 'huyen_lenh' && T.co.minh_oan && T.buoi === 3) ? D.nguoi[id].noi : T.onpc[id] || D.lich[id][T.buoi]; };
  const nguoiO = noi => Object.keys(D.nguoi).filter(id => oDau(id) === noi);

  // ---------- NPC tự hành động theo tag (the_gioi/113 §13; người dùng duyệt 2026-12-05) ----------
  const coTag = (id, k) => !!(D.npc.nguoi[id] && D.npc.nguoi[id].tag.includes(k));
  const wTag = id => { const w = {}, ds = D.npc.nguoi[id].tag; let i = 0; ds.forEach(k => w[k] = D.ten_tag[k] && ['che_cho', 'nhieu_chuyen', 'uc_hiep', 'so_phien', 'tay_may'].includes(k) ? 0.8 : [1, 0.75, 0.6, 0.45, 0.4][i++] || 0.4); return w; };
  const hanhCua = id => T.hanh[id] || 'theo';
  function npcBuoi() {
    const CH = G.CHON, ct = Object.fromEntries(Object.entries(D.npc.hanh).map(([k, v]) => [k, v.ct]));
    T.onpc = {}; T.hanh = {}; T.canh = null;
    const ds = Object.keys(D.npc.nguoi).filter(id => !vang(id) && khoe(id));
    ds.forEach(id => {
      const lich = D.lich[id][T.buoi];
      if (T.buoi === 4 || (T.buoi < 3 && lich === D.nguoi[id].noi)) return;   // đêm ai ở yên chỗ nấy   // buổi làm nghề giữ theo lịch
      const r = hatRnd((T.hat * 31 + T.ngay * 977 + T.buoi * 131 + id.length * 7 + id.charCodeAt(0) * 53 + id.charCodeAt(id.length - 1)) >>> 0), x = T.nx[id] || (T.nx[id] = {});
      const NTR = G.NPC_TRUC && G.NPC_TRUC.bat ? G.NPC_TRUC : null;   // thôn bước 2: chọn việc theo trục (npc_truc.js)
      const h = (NTR ? NTR.chon(id, r) : CH.chon({ ds: Object.keys(ct), w: CH.wCua(wTag(id)), x, ct, r })) || 'theo', a = D.npc.hanh[h]; if (NTR) NTR.lam(id, h);
      T.hanh[id] = h; T.onpc[id] = h === 'theo' ? lich : h === 'o_nha' ? D.nguoi[id].noi : a.noi[Math.floor(r() * a.noi.length)];
    });
    // hậu quả: kẻ ức hiếp tìm người yếu cùng chỗ; người che chở kéo tới đó
    const o = id => T.onpc[id] || D.lich[id][T.buoi], ke = T.ngay >= T.uc_sau ? ds.find(id => T.hanh[id] === 'uc_hiep') : null;
    if (ke) {
      const noi = o(ke), nan = ds.filter(i => i !== ke && o(i) === noi && D.npc.nguoi[i].loai !== 'xấu' && D.nguoi[i].nac <= D.nguoi[ke].nac && !coTag(i, 'uc_hiep'));
      if (nan.length) {
        T.uc_sau = T.ngay + CF.npc_uc_nghi;
        const n = nan[(T.ngay + T.buoi) % nan.length];
        // ai thân nạn nhân hơn thì đứng ra trước
        const do_ = bam(`do ${T.ngay} ${T.buoi}`) < CF.npc_do_ti_le ? ds.filter(i => i !== ke && i !== n && T.hanh[i] === 'che_cho' && D.nguoi[i].nac >= D.nguoi[ke].nac).sort((x, y) => qh(y, n) - qh(x, n))[0] : null;
        doiQH(n, ke, -10);
        if (do_) {
          T.onpc[do_] = noi; doiQH(do_, ke, -8); doiQH(do_, n, 8);
          const cap = khoaQH(do_, ke); T.va[cap] = (T.va[cap] || 0) + 1;
          if (T.va[cap] >= CF.npc_va && qh(do_, ke) <= CF.npc_qh_danh) { T.va[cap] = 0; T.om[ke] = T.ngay + CF.npc_om_ngay; T.tin_npc.push([2, `${ten(do_)} đánh ${ten(ke)} một trận giữa ${D.noi[noi].ten.toLowerCase()}. ${ten(ke)} nằm nhà ${CF.npc_om_ngay} ngày.`]); }
          else T.tin_npc.push([0, `${ten(do_)} đứng ra can khi ${ten(ke)} kiếm chuyện với ${ten(n)}.`]);
        } else { T.canh = { ke, nan: n, noi }; T.tin_npc.push([1, `${ten(ke)} vòi tiền ${ten(n)} ở ${D.noi[noi].ten.toLowerCase()}.`]); }
      }
    }
    if (T.bac >= CF.xm_giau * CF.npc_don_giau && ds.some(i => T.hanh[i] === 'don_chuyen' && tang(i) < 1 && o(i) === 'quan')) T.don_giau = T.ngay;
  }
  // hảo cảm giữa người trong thôn: gốc theo bảng hợp khắc tính cách, đổi theo chuyện xảy ra
  const khoaQH = (a, b) => a < b ? a + '|' + b : b + '|' + a;
  const gocQH = (a, b) => Math.max(-30, Math.min(30, Math.round(12 * D.npc.nguoi[a].tag.reduce((s, x) => s + D.npc.nguoi[b].tag.reduce((u, y) => u + (D.hop[[x, y].sort().join('|')] || 0), 0), 0))));
  const qh = (a, b) => { const k = khoaQH(a, b); return T.qh[k] != null ? T.qh[k] : gocQH(a, b); };
  const doiQH = (a, b, v) => { T.qh[khoaQH(a, b)] = Math.max(-100, Math.min(100, qh(a, b) + v)); };
  function quanHe(id) {
    if (!D.npc.nguoi[id] || tang(id) < 1) return '';
    const ds = Object.keys(D.npc.nguoi).filter(i => i !== id && !vang(i)).map(i => [i, qh(id, i)]).sort((a, b) => b[1] - a[1]);
    const than = ds.filter(x => x[1] >= 15).slice(0, 2), ghet = ds.filter(x => x[1] <= -15).slice(-2).reverse();
    return [than.length ? 'thân ' + than.map(x => ten(x[0])).join(', ') : '', ghet.length ? 'ghét ' + ghet.map(x => ten(x[0])).join(', ') : ''].filter(Boolean).join(' · ');
  }
  // bị vòi nhiều lần không ai đỡ: sạp bị lật (người không có sạp thì bị đánh), nằm nhà vài ngày
  function biVoi(nan, ke) {
    T.uc[nan] = (T.uc[nan] || 0) + 1;
    if (T.uc[nan] < CF.npc_lat) return null;
    T.uc[nan] = 0; T.om[nan] = T.ngay + CF.npc_lat_ngay; doiQH(nan, ke, -15);
    const sap = D.npc.sap[nan]; if (sap) T.lat[nan] = T.ngay + CF.npc_lat_ngay;
    const s = sap ? `${ten(ke)} lật tung ${sap} của ${ten(nan)}. Nghỉ bán ${CF.npc_lat_ngay} ngày${nan === 'lao_ban_gao' ? ', giá gạo nhảy' : ''}.` : `${ten(ke)} đánh ${ten(nan)} phải nằm nhà ${CF.npc_lat_ngay} ngày.`;
    T.tin_npc.push([3, s]); ghiBC(sap ? 'Lật sạp' : 'Bị đánh', s);
    return s;
  }
  // cảnh không ai can (kể cả bạn lờ đi) thì tính một lần bị vòi
  function boCanh() { const c = T.canh; if (!c) return; T.canh = null; biVoi(c.nan, c.ke); }
  const giaGao = () => CF.gia_gao[gd()] + (T.kho < CF.kho_it ? CF.kho_gia : 0) + ((T.lat.lao_ban_gao || 0) > T.ngay ? CF.npc_lat_gao : 0);
  const coSap = id => (T.lat[id] || 0) > T.ngay && om(id);
  function dungSap(id) {
    if (!coSap(id) || T.bac < CF.npc_dung || T.cho || T.het || T.chet) return null;
    const doi = []; apDung({ bac: -CF.npc_dung, hc: { [id]: 18 } }, doi); delete T.om[id]; delete T.lat[id];
    banCua(id, doi); ghiBC(`Dựng lại ${D.npc.sap[id]}`, `giúp ${ten(id)}`, null, doi);
    return { ten: 'Dựng lại sạp', lines: [['', `Hai người kê lại phản, nhặt từng món. Chiều đó ${ten(id)} bán được hàng.`], [id, 'Ơn này ta không quên.']], doi };
  }
  // người thân của kẻ được giúp cũng có lòng với bạn
  function banCua(id, doi) { Object.keys(D.npc.nguoi).filter(i => i !== id && !vang(i) && qh(i, id) >= 15).forEach(i => apDung({ hc: { [i]: 3 } }, doi)); }

  // trộm đêm: kẻ táy máy không quen thân lẻn vào lúc bạn ngủ
  function tromDem(so) {
    const ke = Object.keys(T.hanh).find(i => T.hanh[i] === 'tay_may' && !vang(i) && tang(i) < 1);
    if (!ke || T.ngay < (T.trom_sau || 0) || T.bac < CF.npc_trom_tu || bam(`trom ${ke} ${T.ngay}`) >= CF.npc_trom) return;
    T.trom_sau = T.ngay + CF.npc_trom_nghi;
    if (khoe('tho_ren') && tang('tho_ren') >= 1 && bam(`bat ${ke} ${T.ngay}`) < CF.npc_bat) {
      T.hc[ke] = Math.max(-100, (T.hc[ke] || 0) - 8); const s = `${ten(ke)} mò vào nhà lúc nửa đêm, bị lão Cố tóm được. Từ nay hắn có thóp trong tay bạn.`; so.push(s); T.thop = T.thop || {}; T.thop[ke] = 1;
    } else { const m = Math.min(T.bac, CF.npc_trom_bac); T.bac -= m; so.push(`Sáng dậy cửa sau hé mở: mất ${m} bạc.${bam(`thay ${ke} ${T.ngay}`) < 0.5 ? ' Có người thấy bóng ' + ten(ke) + ' đêm qua.' : ''}`); }
  }
  // bắt gặp cảnh ức hiếp: nói phải trái, ra tay, hoặc lờ đi (không tốn buổi, mỗi cảnh một lần)
  const canhUC = noi => T.canh && (!noi || T.canh.noi === noi) && !T.cho && !T.het && !T.chet ? T.canh : null;
  const dichUC = ke => ({ lv: D.nguoi[ke].nac, kho: 'de', ten: ten(ke), yeu: 0.86, tay_khong: ['tlh_dau', 'tuan_dinh', 'hang_thit'].includes(ke) ? 0 : 1 });
  const pCan = c => Math.max(0.05, Math.min(0.9, 0.3 + (T.cs.SPR / F(T.nac) - 1) + (tang('bo_dau') >= 1 && khoe('bo_dau') ? 0.15 : 0) + (T.thop && T.thop[c.ke] ? 0.5 : 0)));
  function moTaCanh() {
    const c = canhUC(); if (!c) return null;
    return { ten: `${ten(c.ke)} đang vòi tiền ${ten(c.nan)}`, noi: pCan(c) >= 0.55 ? 'bạn nói thì có người nghe' : 'khó khiến hắn nghe', danh: `đấu ${ten(c.ke)} (${G.CG.ten(D.nguoi[c.ke].nac)}) · bạn ${danhGia(dichUC(c.ke))}` };
  }
  function canThiep(k) {
    const c = canhUC(); if (!c) return null;
    const lines = [], doi = []; let kq = null, ok = false;
    if (k === 'noi') { ok = rnd() < pCan(c); lines.push(['', ok ? `${ten(c.ke)} lầm bầm rồi bỏ đi.` : `${ten(c.ke)} gạt bạn sang một bên, vẫn lấy tiền.`]); }
    else if (k === 'danh') { kq = danh(dichUC(c.ke)); ok = kq.win; lines.push(['', ok ? `${ten(c.ke)} ôm mặt chuồn thẳng.` : 'Bạn bị đạp ngã trước mặt cả chợ.']); }
    else return null;
    const hc = { [c.ke]: k === 'danh' ? -15 : -8 }; hc[c.nan] = ok ? 12 : 5;
    apDung({ hc }, doi); if (ok) { lines.push([c.nan, 'Ơn này ta không quên.']); banCua(c.nan, doi); }
    T.canh = null; if (!ok) { const s = biVoi(c.nan, c.ke); if (s) lines.push(['', s]); } ghiBC(`${ten(c.ke)} vòi tiền ${ten(c.nan)}`, k === 'noi' ? 'nói phải trái' : 'ra tay', kq, doi);
    return { ten: 'Can chuyện', lines, doi, tran: kq };
  }
  const tagBiet = id => !D.npc.nguoi[id] || tang(id) === 0 ? '' : D.npc.nguoi[id].mat_na && !T.co.su_gia_lo ? D.npc.nguoi[id].mat_na : D.npc.nguoi[id].tag.slice(0, tang(id) >= 2 ? 6 : 2).map(k => D.ten_tag[k]).join(', ');

  // ---------- điều kiện ----------
  function dk(c) {
    if (!c) return true;
    return Object.entries(c).every(([k, v]) => {
      if (k === 'bac') return T.bac >= v;
      if (k === 'gao') return T.gao >= v;
      if (k === 'cs') return Object.entries(v).every(([s, x]) => T.cs[s] >= x * F(T.nac) - 0.005);
      if (k === 'tq') return Object.entries(v).every(([i, x]) => !vang(i) && tang(i) >= x);
      if (k === 'nac') return T.nac >= v;
      if (k === 'ngay') return T.ngay >= v;
      if (k === 'hc') return Object.entries(v).every(([i, x]) => !vang(i) && (T.hc[i] || 0) >= x);
      if (k === 'tp') return !!T.tp === !!v;
      if (k === 'biet') return !!T.biet[v];
      if (k === 'tin') return !G.TIN || G.TIN.dk(v);   // kho tin về trại (tin.js, the_gioi/120 §16)
      if (k === 'canh') return !G.TIN || G.TIN.dkCanh(v);
      if (k === 'du') return v[1].filter(f => T.co[f]).length >= v[0];
      if (k === 'co') return v.every(f => f[0] === '!' ? !T.co[f.slice(1)] : !!T.co[f]);
      if (k === 'hoac') return v.some(dk);
      return true;
    });
  }
  function chuDK(c) {
    if (!c) return '';
    return Object.entries(c).map(([k, v]) => k === 'nac' ? G.CG.ten(v) : k === 'biet' ? 'phải biết trước' : k === 'tin' ? 'biết thêm về trại' : k === 'canh' ? '' : k === 'bac' ? `${v} bạc` : k === 'gao' ? `${v} đấu gạo`
      : k === 'cs' ? Object.entries(v).map(([s, x]) => `${TEN_CS[s]} ${so1(x * F(T.nac))}`).join(', ')
        : k === 'tq' ? Object.entries(v).map(([i, x]) => `${ten(i)}: ${TANG[x]}`).join(', ')
          : k === 'du' ? `đủ ${v[0]} chỗ khiến bạn ngờ trang sổ (đang có ${v[1].filter(f => T.co[f]).length})`
          : k === 'hoac' ? v.map(chuDK).filter(Boolean).join(' hoặc ') : '').filter(Boolean).join(' · ');
  }

  // ---------- hệ quả ----------
  // người có chuỗi riêng: việc thường chỉ đưa hảo cảm tới sát nấc kế, qua chuyện riêng mới lên được
  const tranHC = id => { const c = (D.chuoi_nguoi || {})[id], m = c && c.moc.find(m => !T.co[m.co]); return m ? m.hc - 1 : 100; };
  const heTang = (x, n) => x < 0.8 * F(n) ? 1.5 : x < F(n) ? 1 : Math.pow(Math.max(0, (tran(n) - x) / (tran(n) - F(n))), 2);
  function tangCs(s, v, doi) {
    const n = T.nac, o = T.cs[s]; T.cs[s] = Math.min(tran(n), o + v * F(n) / 20 * heTang(o, n));
    if (T.cs[s] - o >= 0.05) doi.push(`${TEN_CS[s]} +${so1(T.cs[s] - o)}`);
  }
  function datCo(ds, doi) { (ds || []).forEach(f => { if (T.co[f]) return; T.co[f] = T.ngay; if (D.cong.doi_ngay[f] != null) doiNgayCong(D.cong.doi_ngay[f], doi); }); }
  function apDung(h, doi, he) {
    h = h || {}; he = he || 1;
    if (h.bac) { const o = T.bac; T.bac = Math.max(0, T.bac + h.bac); doi.push(`${T.bac >= o ? '+' : '−'}${Math.abs(T.bac - o)} bạc`); }
    if (h.bac_ti_le) { const m = Math.round(T.bac * -h.bac_ti_le); T.bac -= m; if (m) doi.push(`−${m} bạc`); }
    if (h.gao) { const o = T.gao; T.gao = Math.max(0, T.gao + h.gao); if (o !== T.gao) doi.push(`${T.gao > o ? '+' : '−'}${Math.abs(T.gao - o)} đấu gạo`); }
    if (h.hp) { T.hp = Math.max(0.08, Math.min(1, T.hp + h.hp)); doi.push(h.hp > 0 ? 'khí huyết hồi' : 'khí huyết hao'); }
    Object.entries(h.cs || {}).forEach(([s, v]) => tangCs(s, v * he, doi));
    Object.entries(h.hc || {}).forEach(([i, v]) => { if (vang(i)) return; const o = tang(i), cu = T.hc[i] || 0, tr = tranHC(i); T.hc[i] = Math.max(-100, v > 0 ? Math.max(cu, Math.min(tr, cu + v)) : cu + v); if (v > 0 && tr < 100 && cu + v > tr) doi.push(`${ten(i)}: muốn thân hơn phải qua chuyện riêng`); const moi = tang(i); if (Math.abs(v) >= 8 || o !== moi) doi.push(`${ten(i)} ${v > 0 ? '▲' : '▼'}${o !== moi ? ' (' + tenTang(i) + ')' : ''}`); });
    // mốc chuyện riêng: nâng thẳng hảo cảm, mở trần
    Object.entries(h.moc || {}).forEach(([i, v]) => { if (vang(i)) return; const o = tang(i); T.hc[i] = Math.max(T.hc[i] || 0, v); doi.push(`${ten(i)} ▲▲${tang(i) !== o ? ' (' + tenTang(i) + ')' : ''}`); });
    if (h.vu_khi && !T.vk) { T.vk = 1; doi.push('Được «Chùy Cố gia»: đòn đánh nặng hơn'); }
    if (h.duong && !T.duong) { T.duong = 1; doi.push('Được «Bài thở nhà Bạch»: khí huyết dày hơn, đêm hồi nhanh hơn'); }
    Object.entries(h.an || {}).forEach(([i, v]) => { if (vang(i)) return; T.an[i] = (T.an[i] || 0) + v; doi.push(`${ten(i)} nợ bạn một ân`); });
    Object.entries(h.mat || {}).forEach(([i, v]) => { if (vang(i)) return; T.mat[i] = v; doi.push(`${ten(i)} ${v === 'chet' ? 'đã chết' : v === 'di' ? 'không còn ở thôn' : v === 'troi' ? 'bị trói giam' : 'bị thương nặng'}`); });
    Object.entries(h.vat || {}).forEach(([i, v]) => { T.vat[i] = (T.vat[i] || 0) + v; doi.push(`+${v} ${i === 'thit' ? 'thịt rừng' : 'Cao Bổ Huyết'}`); });
    if (h.nac && h.nac > T.nac) { T.nac = h.nac; doi.push(`Lên ${G.CG.ten(T.nac)}`); }
    if (h.hoc && !T.kns.includes(h.hoc)) { T.kns.push(h.hoc); T.ky = h.hoc; doi.push(`Học được «${G.KN.get(h.hoc).ten}»`); }
    if (h.tp && !T.tp) { T.tp = h.tp; doi.push(`Được tâm pháp «${G.KN.get(h.tp).ten}»`); }
    if (h.manh && !T.manh.includes(h.manh)) { T.manh.push(h.manh); doi.push('thêm một manh mối'); }
    if ((h.tin || h.canh) && G.TIN) G.TIN.ap(h, doi);
    datCo(h.co, doi);
    // đủ mảnh thì tự xâu thành một kết luận (121 §4)
    const z = D.ket_manh;
    if (z && !T.co[z.co] && dk(z.can)) { datCo([z.co]); T.manh.push(z.manh); doi.push('xâu được các manh mối'); }
  }

  // ---------- trận ----------
  function dauThuTa() {
    const n = T.nac, f = G.CHIEN.taDich({ lv: n, kho: 'vua', ten: 'Bạn', ky: T.ky ? [T.ky] : [], tang: 1, seed: 7 });
    f.ben = 'ta'; ['tan_cong', 'phong_ngu'].forEach(k => f.cs[k] /= 0.9); f.hpMax /= 0.9;
    const r = {}; BASE.forEach(b => r[b] = T.cs[b] / F(n));
    const k = T.ky && G.KN.get(T.ky), [c, p] = BK[(k && k.binh_khi) || 'quyen'] || BK.quyen;
    f.cs.tan_cong *= 0.65 * r[c] + 0.35 * r[p];
    Object.entries(TRON).forEach(([key, w]) => { const m = Object.entries(w).reduce((a, [b, x]) => a + x * r[b], 0); if (key === 'khi_huyet') f.hpMax *= m; else f.cs[key] *= m; });
    if (T.duong) f.hpMax *= CF.duong_hp;
    if (T.vk) f.cs.tan_cong *= CF.vu_khi;
    f.hpMax = Math.round(f.hpMax); f.hp = Math.max(1, Math.round(f.hpMax * T.hp)); f.ti = r; f.nac = n;
    return f;
  }
  // trong mô phỏng khí vận tụt dần theo parabol (thiet-ke Vòng 11): đi càng xa địch càng dữ
  const nghich = () => T.mp ? CF.mp_nghich * Math.pow(Math.min(1, (T.ngay - T.mp.tu) / T.mp.sau), 2) : 0;
  function dauThuDich(s, he, R) {
    const o = { lv: s.lv, kho: s.kho, ten: s.ten, loai: s.loai, seed: s.ten.length * 131 + s.lv }; if (s.tay_khong) o.ky = [];
    const d = G.CHIEN.taDich(o); d.ten = s.ten.charAt(0).toUpperCase() + s.ten.slice(1);
    // phong độ: mỗi trận địch mạnh yếu một chút (engine trận gần như tất định, không có cái này thì chỉ 0% hoặc 100%)
    const y = (s.yeu || 1) * (1 + CF.phong_do * (2 * R() - 1)) * (1 + nghich()); ['tan_cong', 'phong_ngu'].forEach(k => d.cs[k] *= y);
    const m = y * (he || 1); if (m !== 1) { d.hp = Math.max(1, Math.round(d.hp * m)); d.hpMax = d.hp; }
    return d;
  }
  const tiLe = (s, he) => { const ta = dauThuTa(), R = hatRnd(99); let w = 0; for (let i = 0; i < CF.doan_tran; i++) if (G.CHIEN.danhThuan(ta, dauThuDich(s, he, R), { rnd: R, nacTa: T.nac, theDo: CF.the_do }).win) w++; return w / CF.doan_tran; };
  function danhGia(s, he) { const p = tiLe(s, he); return p >= 0.85 ? 'chắc tay' : p >= 0.6 ? 'nhỉnh hơn nó' : p >= 0.35 ? 'ngang ngửa' : p >= 0.1 ? 'yếu thế' : 'gần như không có cửa'; }
  const hiemTu = s => (s.kho !== 'de' || s.hiem) && T.hp < CF.chet_duoi;
  // đấu tay (the_gioi/122): trận chơi ở trang thu_tran_3d, kết quả đưa vào đúng một lần đánh kế tiếp
  let kqTay = null;
  const datKqTay = k => { kqTay = k; };
  // chỉ số gửi sang trận tay: máu còn, công bạn / công địch so với ngang sức
  function soTran(s) {
    const a = dauThuTa(), d = dauThuDich(s, 1, hatRnd(7)), k = (x, y) => Math.round(Math.max(0.6, Math.min(1.6, Math.sqrt(x / Math.max(1, y)))) * 100) / 100;
    return { mau: Math.round(T.hp * 100) / 100, luc: k(a.cs.tan_cong, d.cs.tan_cong), giap: k(d.cs.tan_cong, a.cs.tan_cong), hpMax: a.hpMax };
  }
  // tap = đấu tập: không mất khí huyết, không chết; thua vẫn học được một phần
  function danh(s, he, tap) {
    const hiem = !tap && hiemTu(s), mau = T.hp, tay = kqTay; kqTay = null;
    let kq;
    if (tay) { const m = dauThuTa().hpMax; kq = { tay: true, win: !!tay.thang, lv: s.lv, ten: s.ten, nhip: [], ta: { hp: Math.round(tay.mau * m), hpMax: m }, dich: { ten: s.ten.charAt(0).toUpperCase() + s.ten.slice(1) } }; }
    else kq = G.CHIEN.danhThuan(dauThuTa(), dauThuDich(s, he, rnd), { rnd, nacTa: T.nac, theDo: CF.the_do, tap: !!tap });
    T.hp = Math.max(kq.win ? 0.08 : 0.1, Math.min(1, kq.ta.hp / kq.ta.hpMax));
    if (tap) T.hp = mau;
    nhat(`${kq.win ? 'Thắng' : 'Thua'} ${kq.dich.ten}${tap ? ' (đấu tập)' : ''}.`);
    thucChien(s, kq, tap);
    if (!kq.win && hiem) T.chet = `Bạn bước vào trận khi thương còn nặng, và không bước ra được. (${kq.dich.ten})`;
    return kq;
  }

  // mạnh lên bằng đánh: thay cho luyện một mình (the_gioi/105 §6 «thực chiến»; số tạm ở cf.thuc_chien)
  function thucChien(s, kq, tap) {
    const C = CF.thuc_chien, muc = kq.win ? 1 : tap ? C.thua_tap : 0; if (!muc) return;
    const n = T.lap.thuc_chien || 0; T.lap.thuc_chien = n + 1;
    const chenh = s.lv > T.nac ? C.hon : s.lv < T.nac ? C.kem : 1;
    kq.doi = []; apDung({ cs: C.cs }, kq.doi, muc * chenh * Math.pow(CF.lap, n) * CF.he_buoi);
  }

  // ---------- thoại ----------
  function loc(ds, e) {
    const ra = [];
    (ds || []).forEach(([ai, loi, neu]) => {
      if (neu && !dk({ co: [].concat(neu) })) return;   // dòng chỉ hiện khi đủ cờ ẩn (hoặc '!cờ' = chưa có)
      if (ai && ai !== 'boss' && vang(ai)) { const v = e && e.vang && e.vang[ai]; if (v) ra.push(['', v]); return; }
      ra.push([ai, loi]);
    });
    return ra;
  }

  // lời người chơi khi chọn: 'câu' hoặc [người nghe, 'câu']; người nghe không có mặt thì thôi
  const loiBan = b => !b ? [] : !Array.isArray(b) ? [['_ban', b]] : vang(b[0]) || giam(b[0]) ? [] : [['_ban', b[1]]];

  // ---------- sự kiện ----------
  const chinh = e => e.chinh || e.mo.map(l => l[0]).filter(x => x && x[0] !== '_');
  const coThe = e => dk({ co: e.can }) && chinh(e).every(i => !vang(i) && !giam(i));
  const mo = id => { const e = D.sk[id]; return e.kieu === 'cho' && !T.sk[id] && !T.cho && !T.het && !T.chet && T.ngay >= e.ngay[0] && T.ngay <= e.ngay[1] && (e.buoi == null ? T.buoi < 4 : e.buoi === T.buoi) && coThe(e); };
  const dangMo = noi => Object.keys(D.sk).filter(id => mo(id) && (!noi || D.sk[id].noi === noi));
  function canhSK(id) {
    const e = D.sk[id];
    return { id, ten: e.ten, noi: e.noi, lines: loc(e.mo, e), chon: e.chon.map((c, i) => { const tr = c.hq.tran; return { i, ten: c.ten, mo: dk(c.can), can: chuDK(c.can) || (c.can ? c.req : ''), tran: tr ? `đấu ${tr.ten} (${G.CG.ten(tr.lv)}) · bạn ${danhGia(tr)}${hiemTu(tr) ? ' · ĐANG BỊ THƯƠNG: thua là chết' : ''}` : '' }; }) };
  }
  function chonSK(id, i) {
    const e = D.sk[id]; let c = e.chon[i];
    if (T.sk[id] || !(T.cho === id || mo(id)) || !c || !dk(c.can)) return null;
    if (T.mp) T.mp.thay[id] = T.ngay;
    const doi = [], noiB = loiBan(c.ban); let lines, kq = null;
    T.sk[id] = i + 1; nhat(`${e.ten}: ${c.ten}.`);
    if (c.hq.tran) kq = danh(c.hq.tran);
    const coTp = !!T.tp;   // tin.js: đã có tâm pháp thì lý trưởng cho bạc thay vì tâm pháp
    if (!kq || kq.win) { apDung(c.hq, doi); datCo(c.co, doi); lines = loc(c.sau, e); if (!lines.length) lines = [['', c.kq]]; }
    else {
      const th = c.thua || { sau: [['', 'Bạn thua. Người ta khiêng bạn về, việc dang dở.']] };
      apDung(Object.assign({}, th.hq, { co: th.co, mat: th.mat || (th.hq && th.hq.mat) }), doi); lines = loc(th.sau, e);
    }
    if (c.hq.tp && coTp && G.TIN && G.TIN.lyDaCo) lines = G.TIN.lyDaCo(lines, doi);
    lines = noiB.concat(lines);
    T.cho = null;
    if (c.hq.lai) { delete T.sk[id]; T.hen[id] = T.ngay + c.hq.lai; }
    ghiBC(e.ten, c.ten, kq, doi);
    if (!T.chet) { if (e.kieu === 'chuoi') kiemDen(); else tiepBuoi(); }   // chuyện riêng nằm trong buổi làm vừa xong
    return { ten: e.ten, lines, doi, tran: kq };
  }

  // ---------- điềm báo ----------
  const dangLung = d => T.lung.some(s => d >= s && d < s + D.lung.dai);
  const moiNguy = () => Object.entries(T.haz).map(([id, n]) => ({ id, n, don: D.sk[id].don, diem: D.sk[id].diem, ai: D.sk[id].ai }))
    .concat(T.xm.cur ? [{ id: T.xm.cur.id, n: T.xm.cur.n, don: D.xm.kieu[T.xm.cur.kieu].don, diem: '', ai: 'cai_cai' }] : [])
    .concat(T.lung.map((n, i) => ({ id: 'lung' + (i + 1), n, don: D.lung.don, diem: D.lung.diem, ai: D.lung.ai })), [{ id: 'cong', n: ngayCong(), don: D.tin_cong, diem: '', ai: 'bo_dau' }]);
  function hay(z, chac) {
    const cu = T.biet[z.id]; if (cu && (cu.chac || !chac)) return null;
    const n = chac || z.id === 'cong' ? z.n : Math.max(T.ngay, z.n + (rnd() < 0.5 ? 0 : rnd() < 0.5 ? -1 : 1));
    T.biet[z.id] = { n, chac: !!chac, moi: T.ngay, ten: z.don };
    return `${z.don} ${chac ? 'vào ngày' : 'quanh ngày'} ${n}.`;
  }
  const sapToi = (xa, loc2) => moiNguy().filter(z => z.n >= T.ngay && z.n <= T.ngay + xa && !(T.biet[z.id] && T.biet[z.id].chac) && (!loc2 || loc2(z))).sort((a, b) => a.n - b.n);
  // đã qua ngày thấy trong mô phỏng nhưng sự kiện ngoài đời vẫn còn mở thì coi là hôm nay
  const conMo = id => { const e = D.sk[id]; return !!e && e.kieu === 'cho' && !T.sk[id] && T.ngay <= e.ngay[1]; };
  function lich() {
    return Object.entries(T.biet).map(([id, v]) => {
      const z = moiNguy().find(z => z.id === id), e = D.sk[id];
      return { id, moi: v.moi === T.ngay, n: conMo(id) ? Math.max(v.n, T.ngay) : v.n, chac: v.chac, ten: z ? z.don : e ? `${e.ten} (${D.noi[e.noi].ten})` : v.ten || 'Chỗ bạn đã chết trong mô phỏng', nguy: !!z || !e };
    }).filter(x => x.n >= T.ngay && !T.sk[x.id]).sort((a, b) => a.n - b.n);
  }
  // điều đã biết mà nay đã qua (thiet-ke Vòng 29d: vùng "đã qua / không còn đúng")
  function lichCu() {
    return Object.entries(T.biet).filter(([id, v]) => T.sk[id] || (v.n < T.ngay && !conMo(id))).map(([id, v]) => {
      const e = D.sk[id], z = moiNguy().find(z => z.id === id), k = T.sk[id];
      return { n: v.n, ten: e ? e.ten : z ? z.don : v.ten || 'Chỗ bạn đã chết trong mô phỏng', kq: !e ? '' : typeof k === 'number' ? 'bạn đã xử: ' + e.chon[k - 1].ten : k === 'lo' ? 'đã trôi qua không có bạn' : k ? (k === 'khong' ? 'không xảy ra' : 'đã qua') : 'đã qua' };
    }).sort((a, b) => b.n - a.n);
  }

  // ---------- thời gian ----------
  const ngayDen = id => D.sk[id].haz ? T.haz[id] : D.sk[id].ngay[0];
  const toi = (n, b) => T.ngay > n || (T.ngay === n && T.buoi >= b);
  function kiemDen() {
    if (T.cho || T.het || T.chet) return;
    if (!T.sk.cong && toi(ngayCong(), 3)) { T.cho = 'cong'; return; }
    if (!T.sk.dem && toi(D.dem.ngay, 3)) { T.cho = 'dem'; return; }
    for (const [id, e] of Object.entries(D.sk)) if (e.kieu === 'den' && !T.sk[id] && toi(ngayDen(id), e.buoi)) { if (coThe(e)) { T.cho = id; return; } T.sk[id] = 'khong'; }
    const g = T.xm.cur;
    if (g && toi(g.n, g.buoi)) { if (khoe(g.ai)) T.cho = 'gay'; else T.xm.cur = null; }
  }
  function quaDem() {
    const so = [];
    tromDem(so);
    const nghe = T.tin_npc.slice().sort((a, b) => b[0] - a[0]); T.tin_npc = []; nghe.filter(x => x[0] >= 2).forEach(x => so.push('Tin trong xóm: ' + x[1])); const nhe = nghe.filter(x => x[0] < 2); if (nhe.length && bam(`tin ${T.ngay}`) < 0.5) so.push('Tin trong xóm: ' + nhe[0][1]);
    if (T.gao > 0) { T.gao--; T.doi = 0; T.hp = Math.min(1, T.hp + (CF.hoi_dem + (T.duong ? CF.duong_hoi : 0)) * (T.dang_ngu ? 1 : CF.thuc_hoi)); if (!T.dang_ngu) so.push('Thức tới khuya, người nặng như đeo đá.'); }
    else {
      T.doi = (T.doi || 0) + 1; T.hp -= CF.doi_mat;
      if (T.doi >= CF.doi_chet && T.hp <= 0) { T.chet = 'Đói và thương tích. Người ta phát hiện bạn sau mấy ngày không thấy khói bếp.'; return; }
      T.hp = Math.max(0.05, T.hp); so.push(T.doi >= CF.doi_chet - 1 ? 'Đói đã nhiều ngày. Thêm một đêm nữa có thể không dậy được.' : 'Hết gạo. Bạn đi ngủ với cái bụng rỗng.');
    }
    T.ngay++; T.buoi = 0; T.noi_n = 0; T.da_noi = {}; T.lap = {};
    G.SONG.quaNgay(so);
    for (const [id, e] of Object.entries(D.sk)) {
      if (e.kieu !== 'cho' || T.sk[id] || T.ngay <= e.ngay[1]) continue;
      if (!coThe(e)) { T.sk[id] = 'khong'; continue; }
      T.sk[id] = 'lo'; const b = e.bo_neu && T.co[e.bo_neu.khi] ? e.bo_neu : e.bo; if (!b) continue;
      const doi = [];
      if (b.chon != null) { const c = e.chon[b.chon]; apDung({ hc: c.hq.hc, mat: c.hq.mat }, doi); datCo(c.co, doi); }
      apDung({ co: b.co, mat: b.mat }, doi);
      so.push(b.loi + (doi.length ? ` (${doi.join(' · ')})` : '')); const cu = T.mp && T.mp.bc.find(x => x.ten === e.ten && x.chon === 'bỏ qua'), ke = [b.loi].concat(doi);
      if (cu) cu.doi = `sau đó (N${T.ngay}): ${ke.join(' · ')}`; else ghiBC(e.ten, 'không ai can thiệp', null, ke);
    }
    if (T.ngay === CF.ngay_g2) so.push('Từ hôm nay trong thôn không ai còn cười to. Có tin lý trưởng sắp gọi họp.');
    if (T.ngay === CF.ngay_g3) so.push('Giá gạo lại nhảy. Nhà nào cũng cài then trước khi trời tối.');
    if (T.ngay === D.trai.ngay[0]) so.push(`Từ hôm nay tới trước đêm trại xuống, ai đủ sức và biết đường tắt có thể đánh lên trại trước (xem ở cổng thôn).`);
    if (T.ngay === CF.ngay_g4) so.push('Người già bắt đầu đưa trẻ vào miếu ngủ. Ra khỏi luỹ giờ là đánh cược.');
    // điềm: hai ngày trước một mối nguy luôn có dấu hiệu, nhưng không nói rõ chuyện gì, ngày nào
    moiNguy().forEach(z => { if (z.diem && z.n === T.ngay + 2) so.push('Điềm: ' + z.diem); });
    if (dangLung(T.ngay)) so.push('⚠ Ngoài luỹ có dấu lâu la đi lùng.');
    if (!T.bao_cong && ngayCong() - T.ngay <= CF_bao() && T.ngay < ngayCong()) { T.bao_cong = 1; T.biet.cong = { n: ngayCong(), chac: true, moi: T.ngay }; so.push(`⚠ Trại đang gom người: ${ngayCong() - T.ngay} đêm nữa chúng xuống.`); }
    else if (T.biet.cong && T.ngay < ngayCong()) so.push(`Còn ${ngayCong() - T.ngay} đêm nữa trại xuống.`);
    lenGay(so);
    so.forEach(nhat);
    T.so = { ngay: T.ngay, tin: so, gao: T.gao };
  }
  function tiepBuoi() { boCanh(); T.buoi++; if (T.buoi > 4) quaDem(); if (!T.chet) { npcBuoi(); G.SONG.khung(); } kiemDen(); if (!T.chet) G.SONG.timDen(); }
  // ngủ tới sáng (chỉ từ tối); chuyện đêm tìm tới thì bị đánh thức
  function ngu() {
    if (T.cho || T.het || T.chet || T.buoi < 3) return false;
    const d = T.ngay; T.dang_ngu = 1;
    while (!T.cho && !T.chet && !T.het && T.ngay === d) tiepBuoi();
    T.dang_ngu = 0; return true;
  }
  const cho = () => { if (T.cho || T.het || T.chet) return false; if (T.buoi === 4) return ngu(); tiepBuoi(); return true; };

  // ---------- việc ----------
  const dsViec = noi => (D.viec[noi] || []).filter(v => (!v.van || (T && T.tp)) && (!v.hien || dk(v.hien)));
  // luyện võ cùng người: quan hệ càng sâu càng được chỉ điểm (tầng 0 → ×0,7; tầng 4+ → ×1,8)
  const heLuyen = v => { if (v.hd !== 'hoc_vo' || !(v.cs || v.tap)) return 1; const q = v.can_nguoi ? CF.luyen_he[Math.max(0, Math.min(CF.luyen_he.length - 1, tang(v.can_nguoi)))] : 1; return Math.round(q * (T.co.lc_cuoi ? CF.lc_he[1] : T.co.lc_nhat_ky ? CF.lc_he[0] : 1) * 100) / 100; };
  const giaViec = v => !v.gia ? 0 : v.mien && dk(v.mien) ? 0 : Math.round(CF[v.gia] * (v.id === 'mua_cao' && T.co.bl_cao ? CF.bl_giam : 1));
  const nguyNgoai = () => Math.min(0.95, (dangLung(T.ngay) ? D.lung.ti_le : D.phuc.ti_le[gd()]) + nghich());
  function moTaNguy(noi) {
    if (D.noi[noi].loai !== 'ngoai') return '';
    if (dangLung(T.ngay)) return 'Lâu la đang lùng: ra đây làm việc rất dễ đụng chúng.';
    return ['Đường ngoài luỹ còn tương đối yên.', 'Ngoài luỹ đã có kẻ chặn đường.', 'Ngoài luỹ nguy hiểm: cướp và thám tử trại.', 'Ra khỏi luỹ lúc này là đánh cược mạng.'][gd()];
  }
  function khongLam(noi, v) {
    if (v.id === 'ban_thit' && om('hang_thit')) return 'sạp thịt đang nghỉ';
    if (v.id === 'mua_gao') { const g = giaGao(); return T.bac < g ? `cần ${g} bạc` : ''; }
    if (v.can_nguoi && !khoe(v.can_nguoi)) return `${ten(v.can_nguoi)} ${vang(v.can_nguoi) ? 'không còn đây' : 'đang bị thương'}`;
    if (v.can_nguoi && tang(v.can_nguoi) < 0) return `${ten(v.can_nguoi)} không muốn thấy mặt bạn`;
    if (v.can && !dk(v.can)) return 'cần ' + chuDK(v.can);
    if (v.hoc && T.kns.includes(v.hoc)) return 'đã học';
    if (v.van && !T.tp) return 'chưa có tâm pháp';
    if (v.khung && !v.khung.includes(T.buoi)) return `chỉ làm được lúc ${v.khung.map(b => CF.buoi[b].toLowerCase()).join(', ')}`;
    if (v.suat && (T.suat[v.id] || 0) >= v.suat) return 'hôm nay hết suất';
    if (v.chu && v.bac && T.nk[v.chu] && T.nk[v.chu].bac < v.bac) return `${ten(v.chu)} không còn bạc trả công`;
    if (v.id === 'mua_gao' && T.kho < 1) return 'chợ hết gạo';
    if (v.id === 'ban_thit' && T.mua_thit >= CF.thit_suat) return 'Trương Đồ không mua thêm hôm nay';
    if (v.van && T.van >= CF.van_can) return 'đã vận đủ';
    if (T.bac < giaViec(v)) return `cần ${giaViec(v)} bạc`;
    if (v.gao < 0 && T.gao < -v.gao) return 'không đủ gạo';
    if (v.ban && !T.vat[v.ban]) return 'không có gì để bán';
    if (v.id === 'chua' && T.hp > 0.97) return 'không bị thương';
    if (!v.khong_gio && !v.hp && (v.cs || v.tran) && T.hp < 0.2) return 'thương quá nặng, phải dưỡng';
    return '';
  }
  const tenHD = id => ((G.CHON.HD.find(h => h.id === id) || {}).ten || '').split(/[,(]/)[0].trim();
  function moTaViec(v) { const g = v.id === 'mua_gao' ? giaGao() : giaViec(v); return [v.hd ? `[${tenHD(v.hd)}]` : '', v.mo, v.gio === 2 ? 'tốn hai buổi' : '', v.suat ? `còn ${Math.max(0, v.suat - (T.suat[v.id] || 0))} suất` : '', v.id === 'mua_gao' ? `chợ còn ${T.kho}` : '', g ? `tốn ${g} bạc` : '', heLuyen(v) !== 1 ? `hiệu quả ×${heLuyen(v)} theo quan hệ` : '', v.bac && !v.ban ? `công ${v.gio === 2 ? Math.round(v.bac * CF.he_hai_bac) : v.bac} bạc` : '', v.tran ? `đấu ${v.tran.ten}: bạn ${danhGia(v.tran)}` : '', v.khong_gio ? 'không tốn buổi' : ''].filter(Boolean).join(' · '); }
  function lamViec(noi, vid) {
    const v = dsViec(noi).find(x => x.id === vid); if (!v || T.cho || T.het || T.chet || khongLam(noi, v)) return null;
    if (v.rl && G.TIN) return G.TIN.lam(noi, v);   // việc rò la về trại: tin.js
    const doi = [], lines = []; let kq = null;
    if (D.noi[noi].loai === 'ngoai' && !v.khong_gio && rnd() < nguyNgoai() * (T.buoi === 4 ? CF.dem_nguy : 1)) {
      const lung = dangLung(T.ngay), s = lung ? D.lung.dich : gd() ? D.phuc.dich : D.phuc.dich_som;
      if (T.mp && lung) T.mp.thay['lung' + (T.lung.findIndex(a => T.ngay >= a && T.ngay < a + D.lung.dai) + 1)] = T.ngay;
      const pk = danh(s), l = [['', lung ? 'Toán lùng sục ập ra từ bụi rậm.' : 'Có kẻ chặn đường.']];
      ghiBC(lung ? D.lung.ten : 'Bị chặn đường', `ở ${D.noi[noi].ten}`, pk);
      if (!pk.win) { apDung({ bac_ti_le: -0.5 }, doi); if (!T.chet) tiepBuoi(); return { ten: 'Bị chặn đường', lines: l.concat([['', 'Bạn thua, bị lột sạch những gì mang theo.']]), doi, tran: pk }; }
      if (v.tran) { tiepBuoi(); return { ten: 'Bị chặn đường', lines: l.concat([['', 'Đánh lui được chúng thì cũng hết buổi.']]), doi, tran: pk }; }
      kq = pk; lines.push(...l, ['', 'Đánh lui được, bạn làm tiếp việc dở.']);
    }
    if (v.tran) { kq = danh(v.tran, 0, v.tap); if (!kq.win && !v.tap) { if (!T.chet) tiepBuoi(); return { ten: v.ten, lines: [['', 'Bạn thua và phải bỏ chạy về.']], doi, tran: kq }; } }
    const g = v.id === 'mua_gao' ? giaGao() : giaViec(v); if (v.suat) T.suat[v.id] = (T.suat[v.id] || 0) + 1; if (g) { T.bac -= g; doi.push(`−${g} bạc`); }
    const n = T.lap[vid] || 0, he = Math.pow(CF.lap, n); T.lap[vid] = n + 1;
    if (v.ban) { T.vat[v.ban]--; T.ban++; }
    if (v.id === 'san' && ++T.san === CF.xm_thit && !T.ban && !vang('hang_thit')) { apDung({ hc: { hang_thit: -25 } }, doi); lines.push(['hang_thit', 'Săn được mà không qua hàng ta? Được. Ta nhớ.']); }
    if (v.van) { T.van++; doi.push(`vận tâm pháp ${Math.min(T.van, CF.van_can)}/${CF.van_can}`); }
    const hai = v.gio === 2, bac = v.bac && hai ? Math.round(v.bac * CF.he_hai_bac) : v.bac;
    apDung({ cs: v.cs, hc: v.hc, hp: v.hp, gao: v.gao, bac, vat: v.vat ? { [v.vat]: 1 } : null }, doi, he * CF.he_buoi * (hai ? 2 : 1) * heLuyen(v));
    G.SONG.sauViec(v, bac);
    if (v.hoc) { T.kns.push(v.hoc); T.ky = v.hoc; const k = G.KN.get(v.hoc); lines.push(['', `Bạn học được «${k.ten}».`]); }
    if (v.hiem && rnd() < v.hiem) { T.bac += 10; doi.push('+10 bạc'); lines.push(['', 'Trong gùi có một củ sâm nhỏ, bán được thêm.']); }
    if (v.bao) {
      const z = v.bao === 'chac' ? sapToi(30, z => z.id !== 'cong')[0] : rnd() < 0.55 ? sapToi(8)[0] : null, s = z && hay(z, v.bao === 'chac');
      if (s) { lines.push(['', s]); doi.push('ghi thêm vào Sổ thiên cơ'); }
      else { const o = dangMo().filter(id => D.sk[id].noi !== noi); lines.push(['', o.length ? `Có người bảo ở ${D.noi[D.sk[o[0]].noi].ten.toLowerCase()} đang có chuyện.` : D.tin[Math.floor(rnd() * D.tin.length)]]); }
    }
    if (!v.khong_gio) { nhat(v.ten + '.'); tiepBuoi(); if (hai && !T.cho && !T.chet) tiepBuoi(); chuyenSauViec(vid); }
    return { ten: v.ten, lines, doi, tran: kq };
  }

  // ---------- chuyện riêng: tự tới sau khi làm đúng việc ----------
  const duChuyen = (id, e) => !T.sk[id] && T.ngay >= e.ngay[0] && T.ngay <= e.ngay[1] && (T.hen[id] || 0) <= T.ngay && coThe(e) && e.can.every(f => T.co[f] < T.ngay) && dk(e.dk);
  function chuyenSauViec(vid) {
    if (T.cho || T.het || T.chet) return;
    const x = Object.entries(D.sk).find(([id, e]) => e.kieu === 'chuoi' && e.sau_viec.includes(vid) && duChuyen(id, e));
    if (x) T.cho = x[0];
  }
  function chuoiCua(id) {
    const c = (D.chuoi_nguoi || {})[id]; if (!c) return null;
    const ds = c.buoc.map(([k, goi]) => ({ k, goi, ten: D.sk[k].ten, xong: typeof T.sk[k] === 'number', lo: T.sk[k] === 'lo' || T.sk[k] === 'khong' }));
    return { ten: c.ten, ds, tiep: ds.find(x => !x.xong && !x.lo) || null, tran: tranHC(id) };
  }

  // ---------- tương tác với người ----------
  const VAT = { gao: 'một đấu gạo', thit: 'thịt rừng', bac: 'bạc' };
  const daTT = k => T.tt_ngay[k] === T.ngay;
  function dsTuongTac(id) {
    if (vang(id) || giam(id)) return [];
    const t = tang(id), nam = T.mat[id] === 'thuong' || om(id), ds = [];
    const them = (k, ten2, mo, ly) => ds.push({ k, ten: ten2, mo, ly: T.cho || T.het || T.chet ? 'lúc này không được' : G.SONG.dangNgu(id) ? 'đang ngủ' : T.buoi === 4 && (k === 'giup' || k === 'ti') ? 'khuya rồi' : ly || '' });
    const roi = daTT('bieu ' + id) ? 'hôm nay đã biếu' : '';
    them('bieu_gao', 'Biếu một đấu gạo', 'không tốn buổi', roi || (T.gao < 1 ? 'hết gạo' : ''));
    if (T.vat.thit) them('bieu_thit', 'Biếu thịt rừng', 'không tốn buổi', roi);
    them('bieu_bac', `Biếu ${CF.tt_bac_so} bạc`, 'không tốn buổi · tuỳ người mà nhận', roi || (T.bac < CF.tt_bac_so ? 'không đủ bạc' : ''));
    them('giup', 'Phụ một tay', 'tốn một buổi · thân hơn, hay nghe được chuyện', t < 0 ? 'người ta không muốn' : nam ? 'đang nằm nhà' : daTT('giup ' + id) ? 'hôm nay đã phụ' : '');
    if ((D.ti_thi || []).includes(id)) {
      const s = dichTi(id);
      them('ti', 'Xin tỉ thí', `tốn một buổi · ${G.CG.ten(s.lv)} · bạn ${danhGia(s)}`, t < 1 ? 'phải quen mặt' : nam ? 'đang nằm nhà' : T.hp < 0.5 ? 'đang bị thương' : daTT('ti ' + id) ? 'hôm nay đã đấu' : '');
    }
    them('xin_gao', 'Hỏi đỡ gạo', `+${CF.tt_xin_gao} đấu · mất chút mặt mũi`, t < 2 ? 'phải là bạn' : T.nk[id] && T.nk[id].gao < CF.tt_xin_gao + 1 ? 'nhà người ta cũng thiếu' : T.gao >= 3 ? 'trong chum còn gạo' : T.ngay - (T.tt_ngay.xin || -99) < CF.tt_xin_cach ? 'vừa xin gần đây' : '');
    return ds;
  }
  const dichTi = id => ({ lv: D.nguoi[id].nac, kho: 'de', ten: ten(id), yeu: 0.95 });
  function tuongTac(id, k) {
    const a = dsTuongTac(id).find(x => x.k === k); if (!a || a.ly) return null;
    const doi = [], lines = []; let kq = null, buoi = false;
    if (k.startsWith('bieu_')) {
      const v = k.slice(5), n = T.tt[id] || 0; let he = Math.pow(CF.tt_giam, n), loi = 'Ngươi có lòng.';
      if (v === 'gao') { T.gao--; doi.push('−1 đấu gạo'); }
      else if (v === 'thit') { T.vat.thit--; doi.push('−1 thịt rừng'); }
      if (v === 'bac' && coTag(id, 'chinh_truc') && !coTag(id, 'tham')) { loi = 'Cất đi. Ta không nhận bạc không rõ cớ.'; he = 0; }
      else {
        if (v === 'bac') { T.bac -= CF.tt_bac_so; doi.push(`−${CF.tt_bac_so} bạc`); if (coTag(id, 'tham')) { he *= 1.6; loi = '(cất vội vào tay áo) Biết điều đấy.'; } }
        T.tt[id] = n + 1;
      }
      if (he) G.SONG.nhan(id, v); T.tt_ngay['bieu ' + id] = T.ngay; lines.push([id, loi]);
      if (he) apDung({ hc: { [id]: Math.max(1, Math.round(CF['tt_' + v] * he)) } }, doi);
      nhat(`Biếu ${ten(id)} ${v === 'bac' ? CF.tt_bac_so + ' bạc' : VAT[v]}.`);
    } else if (k === 'giup') {
      T.tt_ngay['giup ' + id] = T.ngay; buoi = true; lines.push(['', `Bạn phụ ${ten(id)} cả buổi, việc vặt không tên.`]);
      apDung({ hc: { [id]: CF.tt_giup } }, doi);
      const z = rnd() < 0.3 ? sapToi(5)[0] : null, s = z && hay(z, false); if (s) { lines.push([id, 'Tiện đây nói ngươi hay: ' + s]); doi.push('ghi thêm vào Sổ thiên cơ'); }
      nhat(`Phụ ${ten(id)} một buổi.`);
    } else if (k === 'ti') {
      T.tt_ngay['ti ' + id] = T.ngay; buoi = true; kq = danh(dichTi(id), 0, 1);
      lines.push([id, kq.win ? 'Khá. Hôm nay ta thua.' : 'Còn hở sườn. Mai lại tới.']);
      apDung({ hc: { [id]: kq.win ? CF.tt_ti : Math.ceil(CF.tt_ti / 2) } }, doi);
    } else if (k === 'xin_gao') {
      T.tt_ngay.xin = T.ngay; lines.push([id, 'Cầm lấy. Nhà nào cũng có lúc.']);
      if (T.nk[id]) T.nk[id].gao -= CF.tt_xin_gao;
      apDung({ gao: CF.tt_xin_gao, hc: { [id]: -CF.tt_xin_tru } }, doi);
    }
    if (buoi && !T.chet) tiepBuoi();
    return { ten: D.nguoi[id].ho, lines, doi, tran: kq };
  }

  // ---------- nói chuyện ----------
  function noiChuyen(id) {
    if (vang(id) || giam(id) || T.cho || T.het || T.chet) return null;
    if (G.SONG.dangNgu(id)) return { lines: [['', 'Cửa đã cài, trong nhà tắt đèn.']], doi: [] };
    if (tang(id) < 0) return { lines: [[id, '(quay mặt đi, không đáp)']], doi: [] };
    const doi = [], lines = [], m = D.manh_nguoi.find(m => m.ai === id && !T.co[m.co] && T.ngay >= m.tu && tang(id) >= m.tang);
    if (m) { datCo([m.co]); lines.push([id, m.loi]); apDung({ manh: m.manh }, doi); }
    else lines.push([id, T.mat[id] === 'thuong' ? '(nằm nghiêng, nói không ra hơi) ... về đi, để ta nằm.' : D.noi_chuyen[id][Math.min(1, gd())][(T.ngay + id.length) % 2]]);
    if (T.uc[id] && tang(id) >= 0) { lines.push([id, D.npc.keu[(T.ngay + id.length) % D.npc.keu.length]]); }
    const le = coTag(id, 'nhieu_chuyen') && bam(`le ${id} ${T.ngay}`) < 0.35;
    if (tang(id) >= 1 || le) { const z = sapToi(4, z => z.ai === id || le)[0], s = z && hay(z, false); if (s) { lines.push([id, 'Này, ta nghe được chuyện này... ' + s]); doi.push('ghi thêm vào Sổ thiên cơ'); } }
    if (!T.da_noi[id] && T.noi_n < CF.noi_ngay) { T.da_noi[id] = 1; T.noi_n++; apDung({ hc: { [id]: CF.noi_hc } }, doi); }
    return { lines, doi };
  }

  // ---------- đột phá ----------
  const DOT = { 2: { cs: ['STR', 'VIT', 'END'], vat: ['cao', 'thit'] }, 3: { cs: ['STR', 'VIT', 'END'], vat: ['cao'], thay: 'vo_quan_chu' }, 4: { cs: ['STR', 'VIT', 'END'], vat: [], tp: 1 } };
  function dotPhaCan() {
    const d = DOT[T.nac]; if (!d || T.nac >= CF.nac_toi_da) return null;
    const x = CF.dot_pha_nguong * F(T.nac), ds = d.cs.map(s => ({ t: `${TEN_CS[s]} ${so1(x)}`, ok: T.cs[s] >= x - 0.005 }));
    if (d.vat.length) ds.push({ t: d.vat.length > 1 ? 'Cao Bổ Huyết hoặc thịt rừng' : 'Cao Bổ Huyết', ok: d.vat.some(v => T.vat[v] > 0) });
    if (d.tp) ds.push({ t: 'Có tâm pháp nhập môn (chưa ai trong thôn chịu dạy bạn)', ok: !!T.tp }, { t: `Được hộ pháp vận tâm pháp ${Math.min(T.van, CF.van_can)}/${CF.van_can}`, ok: T.van >= CF.van_can });
    if (d.thay) ds.push({ t: `${ten(d.thay)} còn khoẻ và chịu nhìn mặt bạn (quen mặt)`, ok: khoe(d.thay) && tang(d.thay) >= 1 });
    return { toi: T.nac + 1, ds, ok: ds.every(z => z.ok) };
  }
  function dotPha() {
    const c = dotPhaCan(); if (!c || !c.ok || T.cho || T.het || T.chet) return null;
    const d = DOT[T.nac], v = d.vat.find(v => T.vat[v] > 0), doi = []; let lines;
    if (v) { T.vat[v]--; doi.push(`−1 ${v === 'cao' ? 'Cao Bổ Huyết' : 'thịt rừng'}`); }
    if (rnd() < CF.dot_pha_ti_le) { T.nac++; T.hp = 1; lines = [['', `Gân cốt kêu một lượt. Bạn bước vào ${G.CG.ten(T.nac)}.`]]; if (T.nac === CF.tp_nac - 1) lines.push(['vo_quan_chu', 'Bước sau ta không dạy được. Phải có tâm pháp mới giữ nổi một hơi, mà ta không có thứ ấy.']); nhat(`Đột phá lên ${G.CG.ten(T.nac)}.`); ghiBC('Đột phá', 'thành ' + G.CG.ten(T.nac)); }
    else { T.hp = Math.max(0.1, T.hp - 0.2); lines = [['', 'Khí huyết xộc ngược. Lần này không qua được.']]; nhat('Đột phá hụt.'); ghiBC('Đột phá', 'hụt'); }
    tiepBuoi();
    return { ten: 'Đột phá', lines, doi };
  }

  // ---------- đêm công ----------
  const giup = (ds) => (ds || []).filter(h => khoe(h.id) && dk(h.can));
  function canhDem() {
    const m = D.dem, biet = dk({ co: m.bao_truoc.co }), gio = dk({ co: m.biet_gio.co });
    const lines = loc(m.mo); if (gio) lines.push(['', m.biet_gio.loi]); if (biet) lines.push(['chuot', m.bao_truoc.loi]);
    const chon = Object.entries(m.cho).map(([vi, c]) => { const co = giup(c.nguoi), s = co.length - giup(c.phan).length, dich = s > 0 ? m.dich_co_nguoi : m.dich; return { vi, ten: c.ten, nguoi: biet ? co.map(h => ten(h.id)) : null, tran: `bạn ${danhGia(dich, gio ? 0.75 : 0)}${hiemTu(dich) ? ' · ĐANG BỊ THƯƠNG: thua là chết' : ''}` }; });
    return { lines, chon };
  }
  function chonDem(vi) {
    if (T.cho !== 'dem' || !D.dem.cho[vi]) return null;
    const m = D.dem, gio = dk({ co: m.biet_gio.co }), lines = [], doi = [], ra = {}; let kq = null;
    const thu = Object.entries(m.cho).sort((a, b) => (b[0] === vi) - (a[0] === vi));
    const giuDs = Object.fromEntries(thu.map(([k, c]) => [k, { co: giup(c.nguoi), phan: giup(c.phan) }]));
    for (const [k, c] of thu) {
      const { co, phan } = giuDs[k], s = co.length - phan.length;
      lines.push(['', `— ${c.ten} —`]);
      co.forEach(h => lines.push(['', h.loi])); phan.forEach(h => lines.push(['', h.loi]));
      let giu = s >= 1;
      if (k === vi) {
        kq = danh(s > 0 ? m.dich_co_nguoi : m.dich, gio ? 0.75 : 0); giu = kq.win;
        lines.push(['', kq.win ? 'Bạn đứng được tới khi chúng rút.' : 'Bạn bị đánh gục giữa ngả này.']);
        if (T.chet) break;
      }
      ra[k] = giu;
      if (giu) { if (k !== vi) lines.push(['', `${c.ten} giữ được.`]); }
      else {
        const h = Object.assign({}, c.hq);
        if (gio) { if (h.gao) h.gao = -1; if (h.bac_ti_le) h.bac_ti_le /= 2; if (h.mat) h.mat = Object.fromEntries(Object.entries(h.mat).filter(([, v]) => v !== 'thuong')); }
        lines.push(['', gio ? `${c.ten} vỡ, nhưng nhờ phòng trước nên thiệt hại nhẹ hơn.` : c.mat]); apDung(h, doi);
      }
    }
    T.cho = null; T.sk.dem = vi; T.dem_giu = ra; if (T.mp) T.mp.thay.dem = T.ngay;
    ghiBC(m.ten, 'giữ ' + m.cho[vi].ten, kq, doi);
    nhat('Đêm lâu la dò thôn.');
    if (!T.chet) { lines.push(...loc(m.sau)); T.biet.cong = { n: ngayCong(), chac: true }; if (T.mp) T.mp.thay.cong = ngayCong(); tiepBuoi(); }
    return { ten: m.ten, lines, doi, tran: kq };
  }

  // ---------- xích mích trong làng (thiet-ke "năm kiểu đợt"; người dùng duyệt 2026-12-05) ----------
  // ai ghét bạn (hoặc dòm túi bạc) thì hẹn một đợt, báo điềm trước một ngày; né được thì đổi cách, mạnh hơn, quay lại sau 2–3 ngày.
  // Dứt khi: hoà giải, bổ đầu bắt, đánh bại lúc hắn ra mặt, hoặc hắn ngã lòng.
  const bam = s => { let h = T.hat * 2654435761 >>> 0; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return hatRnd(h)(); };   // theo hạt ván: mô phỏng và ngoài đời cùng trạng thái thì cùng kết quả
  const cungY = ai => { const x = D.xm.nguoi[ai]; if (ai === 'su_gia' && T.co.sg_hua) return false; return khoe(ai) && !T.xm.xong[ai] && ((T.hc[ai] || 0) <= CF.xm_nguong || (ai === 'su_gia' && (T.co.sg_tu || T.co.sg_lat)) || (x.giau && T.bac >= CF.xm_giau * (T.don_giau && T.ngay - T.don_giau < 3 ? CF.npc_don_giau : 1))); };
  function lenGay(so) {
    const X = T.xm; if (X.cur || T.ngay < 2 || T.ngay >= ngayCong() - 1 || T.ngay < X.nghi) return;
    let ai = Object.keys(X.vend).find(i => khoe(i) && T.ngay >= X.vend[i].next);   // chuỗi đang dở đi trước
    if (!ai) { const ds = Object.keys(D.xm.nguoi).filter(i => !X.vend[i] && cungY(i)).sort((a, b) => (T.hc[a] || 0) - (T.hc[b] || 0)); ai = ds.find(i => bam(`gay ${i} ${T.ngay}`) < CF.xm_ti_le * (T.co.th_ca ? CF.th_ca : 1)); }
    if (!ai) return;
    const v = X.vend[ai] || { n: 0, next: 0, dao: CF.xm_dao }, x = D.xm.nguoi[ai], kieu = x.dot[Math.min(v.n, x.dot.length - 1)], K = D.xm.kieu[kieu];
    X.vend[ai] = v;
    X.cur = { id: `gay_${ai}_${v.n}`, ai, vn: v.n, kieu, n: T.ngay + 1, buoi: K.buoi };
    so.push(`Điềm: ${K.diem}${v.n ? ' Chuyện cũ chưa xong.' : ''}`);
    if (T.mp) T.mp.gay[X.cur.id] = { n: X.cur.n, ten: K.don };
  }
  const giaHoa = vn => CF.xm_pay * (1 + vn), giaNe = vn => CF.xm_ne * (1 + vn), kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const nguoiDo = g => g.kieu === 'chan_duong' || g.kieu === 'cuop' ? Object.keys(D.npc.nguoi).find(i => i !== g.ai && coTag(i, 'che_cho') && khoe(i) && tang(i) >= 1 && (T.hanh[i] === 'che_cho' || tang(i) >= 2)) : null;
  function dichGay(g) {
    const s = dichGoc(g), h = nguoiDo(g);
    return h ? Object.assign({}, s, { yeu: s.yeu * CF.npc_do }) : s;
  }
  function dichGoc(g) {
    const x = D.xm.nguoi[g.ai];
    if (g.kieu === 'chan_duong') return Object.assign({ kho: 'de', ten: ten(g.ai) }, x.dich, { yeu: x.dich.yeu * (1 + 0.04 * g.vn) });
    return { lv: kep(T.nac + (g.vn >= 2 ? 1 : 0), 2, 4), kho: 'de', ten: g.kieu === 'cuop' ? 'bọn cướp thuê' : 'thích khách thuê', yeu: 0.82 + 0.04 * g.vn, hiem: g.kieu === 'thich_khach' ? 1 : 0 };
  }
  const biet_ = g => !!T.biet[g.id];
  const lvDich = g => dichGay(g).lv;
  function pDoa(g) { return kep(0.35 + 0.25 * (T.nac - lvDich(g)) + (T.cs.SPR / F(T.nac) - 1), 0.05, 0.85); }
  function canhGay() {
    const g = T.xm.cur, K = D.xm.kieu[g.kieu], x = D.xm.nguoi[g.ai], raMat = g.kieu === 'chan_duong', lo = raMat || T.lo[g.ai];
    const lines = [['', (g.vn ? `Đợt ${g.vn + 1}. ` : '') + K.mo.replace('{ten}', ten(g.ai))]];
    if (raMat) lines.push([g.ai, x.ly]); else lines.push(['', lo ? `Bạn biết ai đứng sau: ${ten(g.ai)}.` : 'Bạn chưa rõ ai đứng sau.']);
    const h = nguoiDo(g); if (h) lines.push(['', `${ten(h)} chạy tới đứng bên bạn.`]);
    const s = dichGay(g), danhG = () => `đấu ${s.ten} (${G.CG.ten(s.lv)}) · bạn ${danhGia(s)}${hiemTu(s) ? ' · ĐANG BỊ THƯƠNG: thua là chết' : ''}`;
    const c = [], them = (k, t_, ghi, mo) => c.push({ k, ten: t_, ghi, mo: mo !== false });
    const hoa = giaHoa(g.vn), boOk = khoe('bo_dau') && tang('bo_dau') >= 1;
    if (biet_(g)) them('ne', '(Đã biết trước) Nhờ người che hành tung', `${giaNe(g.vn)} bạc · chưa chắc thoát`, T.bac >= giaNe(g.vn));
    if (g.kieu === 'vu_oan') { them('bien', 'Biện hộ trước lý trưởng', 'dựa vào Tinh thần và người quen'); them('phat', `Nộp phạt ${hoa} bạc cho xong`, 'mất tiền, mang tiếng', T.bac >= hoa); }
    else if (g.kieu === 'bo_doc') { them('giai', 'Chạy sang nhà thuốc giải độc', `${CF.xm_giai_doc} bạc`, T.bac >= CF.xm_giai_doc && (khoe('y_su') || khoe('ba_lang'))); them('chiu', 'Gắng chịu', 'thể chất kém thì rất đau'); }
    else {
      them('danh', raMat ? `Nhận đòn với ${ten(g.ai)}` : g.kieu === 'cuop' ? 'Giữ túi bạc, đánh' : 'Đối đầu', danhG() + (raMat ? ' · thắng là dứt chuyện' : g.kieu === 'cuop' ? ' · thua mất nửa bạc' : ''));
      if (g.kieu === 'cuop') them('nop', 'Ném túi bạc cho chúng', 'mất hơn nửa số bạc', T.bac > 0);
      if (!raMat) them('doa', 'Dọa lui', pDoa(g) >= 0.55 ? 'khí thế đủ ép chúng' : 'khó dọa được, hụt thì phải đánh');
      them('chay', 'Bỏ chạy', 'hụt thì phải đánh');
      them('hoa', `Dàn hoà, dâng ${hoa} bạc`, 'chưa chắc người ta nhận', T.bac >= hoa);
    }
    them('bao', 'Báo Tần bổ đầu', boOk ? (lo ? 'đã biết ai đứng sau: dễ bắt hơn' : 'chưa rõ ai đứng sau: khó bắt') : 'cần: bổ đầu còn đây và quen mặt bạn', boOk);
    return { ten: K.ten, ai: raMat ? g.ai : '', lines, chon: c };
  }
  function chonGay(k) {
    if (T.cho !== 'gay') return null;
    const cg = canhGay(), c = cg.chon.find(x => x.k === k); if (!c || !c.mo) return null;
    const X = T.xm, g = X.cur, v = X.vend[g.ai], x = D.xm.nguoi[g.ai], lines = [], doi = [], noi = s => lines.push(['', s]);
    let kq = null;
    const cauBan = { bien: 'Thưa ông, chuyện trong thư không có thật. Xin cho tôi nói.', phat: 'Tôi nộp. Xin dứt chuyện ở đây.', giai: 'Cho tôi thang giải độc, nhanh lên.', danh: g.kieu === 'chan_duong' ? 'Muốn đánh thì đánh.' : g.kieu === 'cuop' ? 'Túi bạc của ta, giỏi thì lấy.' : 'Ra đây.', nop: 'Bạc đây, nhặt lấy.', doa: 'Bước thêm một bước nữa thử xem.', hoa: 'Chuyện cũ bỏ đi. Chút bạc này coi như tạ lỗi.', bao: 'Tần bổ đầu, có người muốn hại tôi.' }[k];
    lines.push(...loiBan(cauBan));
    if (g.kieu === 'chan_duong') T.lo[g.ai] = 1;
    const lai = giamDao => { Object.keys(D.npc.nguoi).filter(i => i !== g.ai && coTag(i, 'so_phien') && !vang(i)).forEach(i => T.hc[i] = Math.max(-19, (T.hc[i] || 0) - CF.npc_phien)); v.n++; v.dao -= giamDao || 4; v.next = T.ngay + 2 + Math.floor(bam(`lai ${g.id}`) * 2); if (v.dao < CF.xm_nga || v.n >= 4) { dut(true); noi('Từ hôm ấy không thấy ai theo bạn nữa. Có lẽ kẻ kia đã nản.'); } };
    const dut = han => { delete X.vend[g.ai]; if (han) X.xong[g.ai] = 1; X.nghi = T.ngay + CF.xm_nghi; };
    const phat = () => { apDung({ bac: -Math.min(T.bac, giaHoa(g.vn)), hc: { huyen_lenh: -8 } }, doi); noi('Bạn bị phạt, và mang tiếng khó gỡ.'); lai(); };
    // kẻ có ý đồ thật (x.giet) có thể giết người chơi: trận thua, thương nặng, đòi lặp lại càng dễ chết; người làng thường không có chỉ số này
    const GIET = { chan_duong: 'bị đánh đến không dậy nổi', cuop: 'bị đâm gục giữa đường, túi bạc bị lột sạch', thich_khach: 'bị đoản đao đâm xuyên', bo_doc: 'bị đầu độc' };
    const pGiet = (hso) => Math.min(0.92, (x.giet || 0) * (CF.xm_giet_kieu[g.kieu] || CF.xm_giet_doc) * (hso || 1) * (1 + CF.xm_giet_thuong * (1 - T.hp)) * (1 + CF.xm_giet_lap * (g.vn || 0)));
    const giet = (hso) => { if (!(x.giet > 0) || !(rnd() < pGiet(hso))) return false; T.chet = `${ten(g.ai)}: ${GIET[g.kieu] || 'bị giết'}. ${x.ly ? '«' + x.ly + '»' : ''}`.trim(); noi(`Lần này ${ten(g.ai)} không dừng tay.`); return true; };
    const dau = (he) => {
      kq = danh(dichGay(g), he);
      if (!kq.win && giet()) return;
      if (kq.win) {
        if (g.kieu === 'chan_duong') { noi(`${ten(g.ai)} nằm dưới đất giữa đường làng. Từ nay không dám ngẩng mặt nhìn bạn.`); apDung({ hc: { [g.ai]: -5 } }, doi); dut(true); }
        else { noi('Chúng bỏ chạy. Kẻ sai chúng tới thì vẫn còn đó.'); lai(10); }
      } else {
        if (g.kieu === 'cuop') { apDung({ bac_ti_le: -0.5 }, doi); noi('Chúng lột bạc rồi biến.'); }
        else if (g.kieu === 'thich_khach') { apDung({ bac_ti_le: -0.3 }, doi); noi('Bạn gục trong vũng máu. Tiếng chó sủa làm hắn bỏ đi.'); }
        else { apDung({ bac_ti_le: -0.2 }, doi); noi('Bạn bị đánh ngã giữa đường, người ta đứng nhìn.'); }
        lai(1);
      }
    };
    if (k === 'ne') {
      T.bac -= giaNe(g.vn); doi.push(`−${giaNe(g.vn)} bạc`);
      if (rnd() < kep(0.8 - 0.12 * g.vn - (g.kieu === 'thich_khach' ? 0.1 : 0), 0.3, 0.9)) { noi('Kẻ kia vồ hụt. Nhưng chuyện chưa kết thúc.'); lai(); }
      else if (g.kieu === 'vu_oan') phat(); else if (g.kieu === 'bo_doc') { if (giet(0.5)) { X.cur = null; T.cho = null; ghiBC(cg.ten, c.ten, null, lines.map(l => l[1])); return { ten: cg.ten, lines, doi, tran: null }; } apDung({ hp: -0.2 }, doi); noi('Vẫn trúng, nhưng nhờ đề phòng nên nhẹ.'); lai(); }
      else { noi('Chúng vẫn lần ra bạn. Ít ra bạn đã sẵn thế.'); dau(0.88); }
    } else if (k === 'bao') {
      if (rnd() < kep(0.3 + (T.co.th_hien ? CF.th_hien : 0) + (T.lo[g.ai] ? 0.25 : 0) + (g.kieu === 'chan_duong' ? 0.3 : 0) + ((T.hc[g.ai] || 0) <= CF.xm_nguong ? 0.1 : 0), 0.2, 0.85)) { T.giam[g.ai] = T.ngay + CF.xm_giam; T.lo[g.ai] = 1; noi(`Tần bổ đầu lôi ${ten(g.ai)} về giam ${CF.xm_giam} ngày.`); apDung({ hc: { bo_dau: 3, [g.ai]: -5 } }, doi); dut(false); X.nghi = T.ngay + CF.xm_giam + CF.xm_nghi; }
      else { noi('Tần bổ đầu nhận lời nhưng không đủ bằng cớ để bắt ai.'); lai(); }
    } else if (k === 'bien') {
      if (rnd() < kep(0.35 + (T.cs.SPR / F(T.nac) - 1) + (khoe('huyen_lenh') && tang('huyen_lenh') >= 1 ? 0.15 : 0) + (khoe('bo_dau') && tang('bo_dau') >= 1 ? 0.25 : 0), 0.1, 0.9)) { noi('Bạn nói đâu ra đấy. Lý trưởng gạt lá thư sang một bên.'); lai(8); }
      else phat();
    } else if (k === 'phat') phat();
    else if (k === 'giai') { apDung({ bac: -CF.xm_giai_doc }, doi); noi(`${khoe('y_su') ? 'Thầy Bạch' : 'Bà lang Hà'} đổ cho bạn một bát thuốc đắng. Nôn xong thì qua.`); lai(); }
    else if (k === 'chiu') { const cung = T.cs.VIT >= F(T.nac); if (!cung && giet(1)) { X.cur = null; T.cho = null; ghiBC(cg.ten, c.ten, null, lines.map(l => l[1])); return { ten: cg.ten, lines, doi, tran: null }; } apDung({ hp: cung ? -0.15 : -0.4 }, doi); noi(cung ? 'Thân thể chịu được, chỉ lả đi nửa ngày.' : 'Bạn nằm co quắp suốt một buổi, nôn ra mật xanh.'); lai(); }
    else if (k === 'nop') { apDung({ bac_ti_le: -0.6 }, doi); noi('Chúng nhặt túi bạc, cười rồi đi.'); lai(); }
    else if (k === 'doa') { if (rnd() < pDoa(g)) { noi('Chúng nhìn thế đứng của bạn, chột dạ rút lui.'); lai(); } else { noi('Chúng không tin, xông vào.'); dau(); } }
    else if (k === 'chay') { if (rnd() < 0.3 + 0.08 * T.nac) { noi('Bạn chạy thoát trong gang tấc.'); lai(); } else { noi('Bạn bị đuổi kịp.'); dau(); } }
    else if (k === 'hoa') {
      if (rnd() < kep(0.55 - 0.1 * g.vn + (x.tham ? 0.2 : 0), 0.15, 0.8)) { apDung({ bac: -giaHoa(g.vn) }, doi); T.hc[g.ai] = Math.max(T.hc[g.ai] || 0, -5); noi(`${ten(g.ai)} nhận bạc qua tay người trung gian. Chuyện coi như bỏ.`); dut(!!x.giau); }
      else { noi('Lời dàn hoà bị gạt đi.'); dau(); }
    } else if (k === 'danh') dau();
    X.cur = null; T.cho = null; if (!X.nghi || X.nghi < T.ngay) X.nghi = T.ngay + 1;
    if (T.mp) { T.mp.thay[g.id] = T.ngay; T.mp.gay[g.id] = { n: T.ngay, ten: `${cg.ten}${T.lo[g.ai] ? ' (' + ten(g.ai) + ')' : ''}` }; }
    nhat(`${cg.ten}: ${c.ten}.`); ghiBC(cg.ten + (T.lo[g.ai] ? ` (${ten(g.ai)})` : ''), c.ten, kq, doi.concat(lines.map(l => l[1])));
    if (!T.chet) tiepBuoi();
    return { ten: cg.ten, lines, doi, tran: kq };
  }
  // cho Sổ thiên cơ: những mối thù đang treo
  const dsThu = () => Object.keys(D.xm.nguoi).filter(i => T.xm.vend[i] || (T.lo[i] && !T.xm.xong[i] && (T.hc[i] || 0) <= CF.xm_nguong)).map(i => ({ ten: T.lo[i] ? ten(i) : 'Chưa rõ ai', dot: T.xm.vend[i] ? T.xm.vend[i].n : 0, giam: giam(i), vi: T.lo[i] ? D.xm.nguoi[i].mo : '' }));

  // ---------- đêm công (C8): tính từ người còn sống và việc đã làm ----------
  const KE = ['su_gia', 'quan_su', 'tuan_dinh'];   // "góp" bằng cách bị lật mặt / bị thay: không cần còn khoẻ
  const CHO_HO = { cong_mo: 'cổng sau mở từ trong', hai_linh_vo: 'hai người lính cũ bỏ vị trí', nop_luong: 'trại no lương nhờ lúa của thôn', cong_som: 'chúng đến sớm, bẫy chưa xong', tin_sai: 'giữ nhầm hướng', dich_lan: 'dịch làm vắng trai tráng', trom_gao: 'thôn thiếu ăn, lòng người rệu', ho_que: 'Tiểu Hổ còn tập tễnh' };
  function lucThon() {
    const co = Object.entries(D.nguoi).filter(([i, p]) => i !== 'boss' && p.dem && T.co[p.dem[0]] && (KE.includes(i) || khoe(i)));
    const tru = Object.entries(D.cong.tru).filter(([f]) => T.co[f]);
    return { co, tru, diem: co.length - tru.reduce((a, [, v]) => a + v, 0) };
  }
  function bossSpec() {
    let hp = 1, cs = 1; const vi = [];
    Object.entries(D.cong.yeu_boss).forEach(([f, [h, c]]) => { if (T.co[f]) { hp -= h; cs -= c; vi.push(f); } });
    Object.entries(D.cong.kem).forEach(([i, [h, c]]) => { if (khoe(i) && (T.co[D.nguoi[i].dem[0]] || tang(i) >= 3)) { hp -= h; cs -= c; vi.push(i); } });
    hp = Math.max(0.35, hp); cs = Math.max(0.65, cs); const m = cs * CF.boss_manh;
    return { s: Object.assign({}, D.cong.boss, { yeu: m }), he: hp / cs, vi };
  }
  // ---------- đánh lên trại trước đêm công (người dùng duyệt 2026-12-05): thắng thì không còn đêm công ----------
  function bossTrai() {
    const b = bossSpec(), l = D.trai.lytruong;
    if (!(T.co[l.co] && khoe(l.ai))) return Object.assign(b, { ly: false });
    return { s: Object.assign({}, b.s, { yeu: b.s.yeu * (1 - l.yeu[1]) }), he: b.he * (1 - l.yeu[0]), vi: b.vi.concat(l.ai), ly: true };
  }
  function dichDau() { const x = D.trai; return khoe(x.nhi.ai) && !T.co[x.nhi.tru] ? x.nhi.dich : khoe(x.quan_su.ai) ? x.quan_su.dich : null; }
  function canhTrai() {
    const x = D.trai; if (T.cho || T.het || T.chet || T.ngay < x.ngay[0] || T.ngay >= ngayCong()) return null;
    const b = bossTrai(), d = dichDau(), yeu = b.vi.some(f => D.cong.yeu_boss[f]);
    const ds = [{ t: 'Biết đường tắt lên trại', ok: !!T.co[x.co] }, { t: `Cảnh giới ${G.CG.ten(x.nac)}`, ok: T.nac >= x.nac }, { t: 'Đã làm trại chủ yếu ít nhất một việc', ok: yeu }];
    const ok = ds.every(z => z.ok), theo = Object.keys(D.cong.kem).concat(x.lytruong.ai).filter(i => b.vi.includes(i)).map(ten);
    return { ten: x.ten, ds, ok, theo, tran: !ok ? '' : `${d ? (b.ly ? `lý trưởng cầm chân ${d.ten} · ` : `chặn đầu: ${d.ten}, bạn ${danhGia(d)} · `) : ''}trại chủ: bạn ${danhGia(b.s, b.he)} · ${d && !b.ly ? 'hai trận liền, ' : ''}thua là chết`, lines: x.mo.concat([['', theo.length ? 'Đi cùng bạn: ' + theo.join(', ') + '.' : 'Không ai đi cùng.']]) };
  }
  function danhTrai() {
    const c = canhTrai(); if (!c || !c.ok) return null;
    const x = D.trai, d = dichDau(), lines = []; let kq = null;
    if (T.mp) T.mp.hoi.trai = 1;
    // lý trưởng đi cùng thì ông cầm chân kẻ chặn đầu, bạn lên thẳng trại chủ (người dùng duyệt 2026-12-05)
    if (d && bossTrai().ly) x.lytruong.cam.forEach(([ai, loi]) => lines.push([ai, loi.replace('{ten}', d.ten.charAt(0).toUpperCase() + d.ten.slice(1))]));
    else if (d) { kq = danh(d); lines.push(['', kq.win ? `${kq.dich.ten} ngã bên cổng trại.` : `${kq.dich.ten} chặn được bạn ngay cổng trại.`]); }
    if (!kq || kq.win) { const b = bossTrai(); kq = danh(b.s, b.he); }
    if (kq.win) { T.co.pha_trai = T.ngay; T.sk.cong = 'trai'; T.het = { ket: 'trai', diem: lucThon().diem, roi: null }; lines.push(...x.thang); if (T.co.minh_oan && !T.co.cuu_con) { datCo(['cuu_con']); lines.push(...loc(x.con)); } }
    else { T.chet = 'Bạn không trở xuống từ Hắc Phong Trại.'; lines.push(...x.thua); }
    nhat(x.ten + '.'); ghiBC(x.ten, kq.win ? 'phá được trại' : 'chết trên trại', kq);
    return { ten: x.ten, lines, doi: [], tran: kq };
  }

  const lanSpec = l => Object.assign({}, D.cong.lan, { yeu: D.cong.lan.yeu * Math.max(0.85, Math.min(1.2, 1 + 0.025 * (D.cong.can_giu - l.diem))) });
  function canhCong() {
    const l = lucThon(), b = bossSpec(), lan = lanSpec(l), lines = loc(D.cong.mo);
    lines.push(['', l.co.length ? 'Đứng cùng thôn: ' + l.co.map(([, p]) => `${p.ten} (${p.dem[1]})`).join('; ') + '.' : 'Không ai đứng ra. Chỉ có tiếng khóc sau những cánh cửa cài.']);
    if (l.tru.length) lines.push(['', 'Những chỗ hở: ' + l.tru.map(([f]) => CHO_HO[f]).join('; ') + '.']);
    const nguy = ' · thua là chết';
    const chon = [
      { vi: 'giu', ten: 'Giữ cổng', mo: true, ghi: `sức thôn ${l.diem}/${D.cong.can_giu}${l.diem < D.cong.can_giu ? ' (chưa đủ: cổng sẽ vỡ dù bạn thắng)' : ''} · bạn trước tiên phong: ${danhGia(lan)}${nguy}` },
      { vi: 'ha', ten: 'Đánh thẳng trại chủ', mo: b.vi.length > 0, ghi: b.vi.length ? `bạn: ${danhGia(b.s, b.he)}${nguy}` : 'cần: trại chủ đã yếu, hoặc có người đủ sức đánh cùng' },
      { vi: 'thuyet', ten: 'Bước ra nói chuyện với Quan Cuồng, đưa bằng chứng', mo: !!(T.co.nhi_quay && T.co.bang_xe), ghi: T.co.nhi_quay && T.co.bang_xe ? 'Quan Nhị đứng sau bạn, bằng chứng về kẻ cung cấp sắt cho trại · không phải đánh · thôn phải nhường mỏ' : 'cần: Quan Nhị đã nghiêng về bạn, và bằng chứng về kẻ ở Trấn cung sắt cho trại (xem dấu xe)' },
      { vi: 'chay', ten: 'Dẫn người chạy ra bến', mo: !!T.co.do_sua, ghi: T.co.do_sua ? 'mất thôn, giữ được người' : 'cần: con đò đã sửa' },
      { vi: 'nop', ten: 'Mở cổng nộp', mo: true, ghi: 'bạn sống; thôn sống dưới trại' }];
    return { lines, chon };
  }
  function chonCong(vi) {
    if (T.cho !== 'cong') return null;
    const c = canhCong().chon.find(x => x.vi === vi); if (!c || !c.mo) return null;
    const l = lucThon(), b = bossSpec(); let kq = null, ket; const lines = [], doi = [];
    lines.push(...loiBan({ giu: 'Cài then lại. Tôi đứng giữa.', ha: 'Quan Cuồng! Bước ra đây.', thuyet: 'Quan Cuồng, đừng ra lệnh vội. Tôi có thứ này cho anh xem.', chay: 'Ra bến! Bỏ đồ lại, dắt người trước!', nop: 'Mở cổng đi. Còn người là còn tất cả.' }[vi]));
    if (vi === 'giu') { kq = danh(lanSpec(l)); if (!kq.win) T.chet = 'Bạn ngã ở cổng đêm trại xuống.'; ket = l.diem >= D.cong.can_giu ? 'giu' : 'vo'; lines.push(['', !kq.win ? 'Cổng đổ sau lưng bạn.' : ket === 'giu' ? 'Trời sáng. Cổng vẫn đứng.' : 'Bạn đứng được, nhưng hai bên không còn ai. Cổng vỡ.']); }
    else if (vi === 'ha') { kq = danh(b.s, b.he); if (!kq.win) T.chet = 'Đại trại chủ bước qua xác bạn mà vào thôn.'; ket = 'ha'; lines.push(['', kq.win ? 'Quan Cuồng đổ xuống như cây bị đốn. Đuốc dưới chân luỹ lần lượt quay lưng.' : 'Bạn không đứng dậy nữa.']); }
    else if (vi === 'thuyet') { ket = 'thuyet'; lines.push(['', 'Bạn đứng giữa cổng, tay không, giơ cao những gì thu được trên đường lên Trấn. Dưới chân luỹ đuốc dừng lại.'], ['nhi_dau', 'Anh. Nghe nó nói. Sắt không phải của nhà ta, và người đưa sắt cũng không định để nhà ta sống sau khi mỏ xong.'], ['boss', '(rất lâu, rồi bật cười khàn) Ta đã nghĩ thằng nào đó ở Trấn quá rộng tay.'], ['', 'Đuốc tắt từng hàng. Hôm ấy chẳng ai ngã xuống, nhưng thôn phải nhường lại nửa mỏ và hứa cái hứa không ai tin hẳn.']); }
    else { ket = vi; lines.push(['', vi === 'chay' ? 'Con đò đi ba chuyến. Từ giữa sông nhìn lại, thôn đỏ rực.' : 'Then cổng rút ra. Từ đêm ấy thôn có chủ mới.']); }
    T.cho = null; T.sk.cong = vi; if (T.mp) T.mp.thay.cong = T.ngay;
    if (!T.chet) T.het = { ket, diem: l.diem, roi: null };
    nhat('Đêm công.'); ghiBC(D.cong.ten, c.ten, kq, doi);
    return { ten: D.cong.ten, lines, doi, tran: kq };
  }
  function dsRoi() {
    const ban = ['de_tu', 'y_nu', 'ho_tam', 'chuot'].filter(i => !vang(i) && tang(i) >= 2);
    return [{ k: 'tieu', ten: 'Đi cùng đoàn tiêu', mo: !vang('tieu_dau') && !!(T.co.tieu_hen || T.co.tieu_toi || tang('tieu_dau') >= 1), ghi: 'lên Trấn có chỗ đứng' },
      { k: 'mot', ten: 'Đi một mình', mo: true, ghi: 'trắng tay hơn, ít ràng buộc' },
      { k: 'ban', ten: 'Đem người theo', mo: ban.length > 0, ghi: ban.length ? ban.map(ten).join(', ') : 'chưa ai đủ thân để đi cùng' }];
  }
  function chonRoi(k) { const x = dsRoi().find(x => x.k === k); if (!T.het || !x || !x.mo) return false; T.het.roi = x.ten + (k === 'ban' ? `: ${x.ghi}` : ''); return true; }

  // ---------- mô phỏng: bản sao độc lập với thực tại (chốt 2026-11-26) ----------
  const giaMP = () => CF.mp_gia + CF.mp_buoc_gia * (T.nac - 2);
  const tenHuong = h => [].concat(h).map(k => HUONG[k].ten).join(' + ');
  const heThuong = n => CF.mp_thuong_cs * Math.pow(CF.mp_giam, n || 0);   // thiet-ke Vòng 4: thưởng cảm ngộ giảm dần khi nhận lặp
  const khongMP = () => T.mp ? 'đang mô phỏng' : T.cho || T.het || T.chet ? 'lúc này không được' : T.mp_ngay === T.ngay ? 'hôm nay đã dùng' : T.bac < giaMP() ? `cần ${giaMP()} bạc` : '';
  // hướng = bộ tag mô phỏng (the_gioi/76 §6), cộng vào tính cách; làm thuê là tag đã có trong kho, lát cắt có việc cho nó
  const HUONG = {
    tu_luyen: { ten: 'Tu luyện', tags: ['mp_tu_luyen'] }, hoc_vo: { ten: 'Luyện võ', tags: ['mp_luyen_vo'] },
    hai_thuoc: { ten: 'Hái thuốc, săn thú', tags: ['mp_hai_thuoc'] }, nghe_ngong: { ten: 'Nghe ngóng', tags: ['mp_nghe_ngong'] },
    giao_du: { ten: 'Giao du', tags: ['mp_ket_giao'] }, lam_thue: { ten: 'Làm thuê', tags: ['mp_lam_thue'] },
    nghi_duong: { ten: 'Dưỡng thương', tags: ['mp_duong_suc'] }
  };
  const RANH = { yeu: 'Không đánh kèo yếu', bac: 'Giữ lại ít nhất 20 bạc', hai: 'Không làm hại người đã là bạn' };
  // huong: một hướng hoặc tới ba hướng (chính trước). opt: { ranh, dung: dừng ở việc lớn, tu: 0 = hỏi mọi chuyện }
  function moMP(huong, opt) {
    const hs = [].concat(huong).filter(h => HUONG[h]).slice(0, 3);
    if (khongMP() || !hs.length) return false;
    const o = Object.assign({ ranh: { yeu: 1, bac: 1, hai: 1 }, dung: 0, tu: 1 }, opt);
    T.bac -= giaMP(); T.mp_ngay = T.ngay; T.mp_cai = { huong: hs, ranh: o.ranh, dung: o.dung };
    const goc = JSON.stringify(T);
    T.mp = { goc, huong: hs, ranh: o.ranh, dung: o.dung, tu_quyet: o.tu, tu: T.ngay, sau: CF.mp_sau[T.nac] || CF.mp_sau[4], thay: {}, hoi: {}, moc: T.nhat.length, bc: [], dem: {}, gay: {} };
    return true;
  }
  const hetMP = () => !!(T.chet || T.het || T.ngay >= T.mp.tu + T.mp.sau);
  // chạy một mạch: gặp chuyện thì tự quyết theo tính cách + hướng + lằn ranh. Chỉ dừng khi người chơi bật "dừng ở việc lớn" (hoặc tắt tự quyết).
  function chayMP() {
    for (let i = 0; i < 500; i++) {
      T.so = null;
      if (hetMP()) return { loai: 'het' };
      const hoi = id => !T.mp.tu_quyet || (T.mp.dung && viecLon(id));
      if (T.cho) { if (hoi(T.cho)) return { loai: 'chon', id: T.cho }; tuQuyet(T.cho); continue; }
      const tr = !T.mp.hoi.trai && canhTrai(); if (tr && tr.ok) { if (hoi('trai')) return { loai: 'chon', id: 'trai', tuy: true }; tuQuyet('trai'); continue; }
      const o = dangMo().find(id => !T.mp.hoi[id]);
      if (o) { T.mp.thay[o] = T.ngay; if (hoi(o)) return { loai: 'chon', id: o, tuy: true }; tuQuyet(o, true); continue; }
      tuLam(T.mp.huong);
    }
    return { loai: 'het' };
  }

  // ---------- tự quyết trong mô phỏng (người dùng duyệt 2026-12-06; trọng số tạm) ----------
  // mỗi lựa chọn quy ra vài nét: danh, giup, hai, kiem, ton, ren, tim, hoc, an, lui, thon; tính cách và hướng đã chọn nhân vào các nét đó
  const NET_TINH = {
    chinh_truc: { hai: -0.8, thon: 0.3 }, ta_ac: { hai: 0.5, kiem: 0.3, giup: -0.2 }, trong_nghia: { giup: 0.7, an: 0.3, hai: -0.4, danh: 0.2 }, nhan_tu: { giup: 0.6, hai: -0.8 },
    tan_bao: { hai: 0.4, danh: 0.3 }, am_hiem: { tim: 0.3, hai: 0.2 }, dung_cam: { danh: 0.7, lui: -0.5 }, nhat_gan: { danh: -0.9, lui: 0.8 }, hieu_thang: { danh: 0.6, lui: -0.4 },
    nong_nay: { danh: 0.5, tim: -0.2 }, nhan_nai: { ren: 0.3, lui: 0.2 }, tham: { kiem: 0.9, ton: -0.8 }, tham_vo: { hoc: 0.6, ren: 0.4 }, hao_phong: { ton: 0.4, giup: 0.4, kiem: -0.2 },
    ai_ky: { giup: -0.4, kiem: 0.3 }, co_hoi: { kiem: 0.4, thon: -0.2 }, da_nghi: { tim: 0.5 }, tinh_mat: { tim: 0.5 }, to_mo: { tim: 0.6 }, can_cu: { ren: 0.5 }, phong_tung: { ton: 0.3 }
  };
  const NET_HUONG = {
    tu_luyen: { ren: 0.8, hoc: 1, ton: -0.2 }, hoc_vo: { danh: 0.6, hoc: 1, ren: 0.6 }, hai_thuoc: { kiem: 0.5, ren: 0.3, danh: 0.2 }, nghe_ngong: { tim: 1.2 },
    giao_du: { giup: 1, an: 0.5, hai: -0.8 }, lam_thue: { kiem: 1.2, ton: -0.8 }, nghi_duong: { danh: -1.2, lui: 0.6 }
  };
  const BAC_HUONG = [1, 0.6, 0.4];
  const NET_CHU = { danh: 'dám đánh', giup: 'được lòng người', hai: 'chịu làm phiền người khác', kiem: 'có lợi', ton: 'không tiếc của', ren: 'rèn được mình', tim: 'biết thêm chuyện', hoc: 'học được thứ mới', an: 'người ta mang ơn', lui: 'tránh nguy', thon: 'thôn thêm sức' };
  const viecLon = id => id === 'dem' || id === 'cong' || id === 'trai' || id === 'H10' || /^C/.test(id) || !!(D.sk[id] && D.sk[id].kieu === 'chuoi');
  // l: { net, goc (giá trị tự thân), goc_chu, p (khả năng thắng) }
  function chamLC(l, khoa) {
    const phan = [];
    Object.entries(l.net).forEach(([k, v]) => {
      if (!v) return;
      Object.entries(T.tc.w).forEach(([t, w]) => { const x = ((NET_TINH[t] || {})[k] || 0) * v * w; if (x) phan.push([x, `tính ${(D.ten_tag[t] || window.TCG.ten[t] || t).toLowerCase()}: ${NET_CHU[k]}`]); });
      T.mp.huong.concat().forEach((h, i) => { const x = ((NET_HUONG[h] || {})[k] || 0) * v * 1.5 * BAC_HUONG[i]; if (x) phan.push([x, `hướng ${HUONG[h].ten.toLowerCase()}: ${NET_CHU[k]}`]); });
    });
    if (l.goc) phan.push([l.goc, l.goc_chu || (l.goc > 0 ? 'lợi rõ' : 'thiệt')]);
    if (l.p != null) phan.push([(l.p - 0.55) * 3, l.p >= 0.55 ? 'cửa thắng khá' : 'cửa thắng thấp']);
    const diem = phan.reduce((a, x) => a + x[0], 0) + bam(`mp ${khoa} ${T.ngay} ${T.buoi}`) * 0.15;
    const ly = phan.filter(x => x[0] > 0.15).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]);
    return { diem, ly: ly.join('; ') || 'ít hại nhất' };
  }
  const phamRanh = l => { const r = T.mp.ranh || {}, v = []; if (r.yeu && l.p != null && l.p < 0.5) v.push('yeu'); if (r.bac && l.chi > 0 && T.bac - l.chi < 20) v.push('bac'); if (r.hai && l.haiBan) v.push('hai'); return v; };
  // chọn trong ds: ưu tiên lối giữ được mọi lằn ranh, rồi tới điểm
  function chonLoi(ds, khoa) {
    const x = ds.map((l, i) => Object.assign({ l, pham: phamRanh(l) }, chamLC(l, khoa + i))).sort((a, b) => a.pham.length - b.pham.length || b.diem - a.diem)[0];
    if (x && x.pham.length) x.ly = `không còn lối nào giữ được lằn ranh «${x.pham.map(k => RANH[k].toLowerCase()).join(', ')}»`;
    return x;
  }
  const tongDuong = o => Object.values(o || {}).reduce((a, v) => a + Math.max(0, v), 0);
  function netSK(id, i) {
    const c = D.sk[id].chon[i], h = c.hq || {}, co = (c.co || []).concat(h.co || []), tr = h.tran, p = tr ? tiLe(tr) : null;
    const demCo = Object.values(D.nguoi).map(n => n.dem && n.dem[0]);
    const am = Object.entries(h.hc || {}).filter(([, v]) => v < 0), mat = Object.values(h.mat || {});
    const net = {
      danh: tr ? 1 : 0, giup: Math.min(2, (tongDuong(h.hc) + tongDuong(h.moc) / 3) / 20), hai: Math.min(2, -am.reduce((a, [, v]) => a + v, 0) / 20 + mat.length),
      kiem: Math.max(0, h.bac || 0) / 20 + tongDuong(h.vat) * 0.4 + Math.max(0, h.gao || 0) * 0.3, ton: Math.max(0, -(h.bac || 0)) / 20 + Math.max(0, -(h.gao || 0)) / 3,
      ren: Math.min(1.5, tongDuong(h.cs)), tim: (h.manh ? 1 : 0) + (co.some(f => /^bt_|biet/.test(f)) ? 0.5 : 0), hoc: h.hoc || h.tp || h.duong || h.moc ? 1 : 0, an: Math.min(1, tongDuong(h.an) / 20),
      lui: h.lai || /Để sau|Để hôm|Thôi|Bỏ qua|[Ll]ánh|[Bb]ỏ chạy|Gắng/.test(c.ten) ? 1 : 0,
      thon: co.filter(f => demCo.includes(f) || D.cong.yeu_boss[f]).length - co.filter(f => D.cong.tru[f]).length
    };
    const goc = 1.2 * net.hoc + 0.5 * net.thon + 0.3 * net.tim + 0.3 * net.ren + 0.3 * net.an + 0.2 * net.giup + 0.2 * net.kiem - 0.15 * net.ton - 0.5 * net.hai - 1.2 * mat.length - (h.lai ? 0.8 : 0) + (/Đã biết trước/.test(c.ten) ? 1.5 : 0);
    const thuaHai = tr && p < 0.85 && c.thua && Object.keys(c.thua.mat || (c.thua.hq || {}).mat || {}).length;
    return { i, ten: c.ten, net, goc, goc_chu: /Đã biết trước/.test(c.ten) ? 'đã biết trước' : net.hoc ? 'học được thứ mới' : net.thon > 0 ? 'thôn thêm sức' : goc > 0 ? 'lợi rõ' : 'thiệt', p: tr ? (hiemTu(tr) && p < 0.85 ? Math.min(p, 0.05) : p) : null,
      chi: Math.max(0, -(h.bac || 0)), haiBan: !!thuaHai || Object.keys(h.mat || {}).concat(am.filter(([, v]) => v <= -10).map(([n]) => n)).some(n => tang(n) >= 2) };
  }
  // ghi lý do vào dòng biến cố vừa chép
  function ghiLy(ly, lam) { const n = T.mp.bc.length, r = lam(); if (T.mp.bc[n]) T.mp.bc[n].vi = ly; return r; }
  function netGay(c) {
    const g = T.xm.cur, k = c.k, hoa = giaHoa(g.vn);
    const net = { danh: { danh: 1 }, doa: { danh: 0.4 }, chay: { lui: 1 }, ne: { lui: 0.8, ton: giaNe(g.vn) / 20 }, hoa: { ton: hoa / 20, giup: 0.3, lui: 0.3 }, nop: { ton: 2, lui: 1 }, phat: { ton: hoa / 20, lui: 0.5 }, bao: { thon: 0.3, tim: 0.2 }, bien: { tim: 0.3 }, giai: { ton: CF.xm_giai_doc / 20 }, chiu: { ren: 0.2 } }[k] || {};
    const goc = { ne: 0.8, giai: 1.2, bao: 0.5, bien: 0.4, nop: -1.2, chiu: -0.6, phat: -0.3 }[k] || 0, s = k === 'danh' ? dichGay(g) : null;
    return { k, ten: c.ten, net, goc, goc_chu: k === 'ne' ? 'đã biết trước' : goc > 0 ? 'đường êm' : 'thiệt', p: s ? (hiemTu(s) ? 0.05 : tiLe(s)) : k === 'doa' ? pDoa(g) : null, chi: k === 'hoa' || k === 'phat' ? hoa : k === 'ne' ? giaNe(g.vn) : k === 'giai' ? CF.xm_giai_doc : 0 };
  }
  function netDem(vi) {
    const m = D.dem, c = m.cho[vi], biet = dk({ co: m.bao_truoc.co }), s = giup(c.nguoi).length - giup(c.phan).length, trong = biet && s <= 0;
    return { vi, ten: c.ten, net: {}, goc: biet ? (trong ? 2 : -0.5) : 0, goc_chu: trong ? 'chỗ đó chưa có ai giữ' : 'đã có người giữ', p: tiLe(!biet || s > 0 ? m.dich_co_nguoi : m.dich, dk({ co: m.biet_gio.co }) ? 0.75 : 0) };
  }
  function netCong(c) {
    const l = lucThon(), b = bossSpec(), vi = c.vi;
    const p = vi === 'ha' ? tiLe(b.s, b.he) : vi === 'giu' ? tiLe(lanSpec(l)) * (l.diem >= D.cong.can_giu ? 1 : 0.6) : null;
    return { vi, ten: c.ten, net: { ha: { danh: 1, thon: 1 }, giu: { danh: 0.8, thon: 1, giup: 0.5 }, chay: { lui: 1, giup: 0.3 }, nop: { lui: 1.2, hai: 0.8 } }[vi], goc: { ha: 1.5, giu: 1.2, chay: 0.8, nop: 0.2 }[vi], goc_chu: { ha: 'dứt được trại', giu: 'giữ được thôn', chay: 'giữ được người', nop: 'giữ được mạng' }[vi], p };
  }
  function tuQuyet(id, tuy) {
    if (id === 'khach') { const x = chonLoi(G.SONG.netKhach(), 'khach'); if (!x || !ghiLy(x.ly, () => G.SONG.chonKhach(x.l.k))) { T.khach = null; T.cho = null; } }
    else if (id === 'dem') { const x = chonLoi(Object.keys(D.dem.cho).map(netDem), 'dem'); ghiLy(x.ly, () => chonDem(x.l.vi)); }
    else if (id === 'cong') { const x = chonLoi(canhCong().chon.filter(c => c.mo).map(netCong), 'cong'); ghiLy(x.ly, () => chonCong(x.l.vi)); }
    else if (id === 'gay') { const x = chonLoi(canhGay().chon.filter(c => c.mo).map(netGay), 'gay'); if (!x || !ghiLy(x.ly, () => chonGay(x.l.k))) { T.xm.cur = null; T.cho = null; } }
    else if (id === 'trai') {
      boQua('trai'); const b = bossTrai(), d = dichDau(), p = tiLe(b.s, b.he) * (d && !b.ly ? tiLe(d) : 1);
      const can = Math.max(0.5, 0.7 - 0.2 * (T.tc.w.dung_cam || 0) + 0.2 * (T.tc.w.nhat_gan || 0));
      if (p >= can && T.hp > 0.7) ghiLy('cửa thắng khá, đang khoẻ', danhTrai); else T.mp.bc.push({ n: T.ngay, b: T.buoi, ten: D.trai.ten, chon: 'chưa đi', kq: '', doi: '', vi: T.hp > 0.7 ? 'cửa thắng thấp' : 'đang bị thương' });
    } else {
      const ds = D.sk[id].chon.map((c, i) => dk(c.can) ? netSK(id, i) : null).filter(Boolean), x = ds.length && chonLoi(ds, id);
      // chuyện không bắt buộc: lối tốt nhất vẫn phạm lằn ranh, thiệt, hoặc chỉ là hoãn thì thôi, không tốn buổi
      if (tuy && (!x || x.pham.length || x.diem <= 0.1 || D.sk[id].chon[x.l.i].hq.lai)) { boQua(id, true); const e = T.mp.bc[T.mp.bc.length - 1]; if (e) e.vi = x && x.pham.length ? `lối nào cũng chạm lằn ranh «${x.pham.map(k => RANH[k].toLowerCase()).join(', ')}»` : 'thấy không đáng một buổi'; return; }
      if (tuy) boQua(id);
      if (!x || !ghiLy(x.ly, () => chonSK(id, x.l.i))) { T.sk[id] = 'khong'; T.cho = null; }
    }
  }
  const boQua = (id, ghi) => { if (!T.mp) return; T.mp.hoi[id] = 1; if (ghi) ghiBC(D.sk[id].ten, 'bỏ qua'); };
  const nhatMP = () => T.nhat.slice(T.mp.moc);
  // cảnh giới từ tp_nac trở lên chỉ mang về được khi ngoài đời đã có tâm pháp (người dùng duyệt 2026-12-05)
  const nacNhan = (g, n) => g.tp ? n : Math.min(n, CF.tp_nac - 1);
  function ketMP() {
    const g = JSON.parse(T.mp.goc), gain = BASE.map(b => [b, (T.cs[b] - g.cs[b]) * heThuong(g.mp_nhan)]).filter(x => x[1] > 0.04), thuong = [];
    const nm = nacNhan(g, T.nac);
    if (nm > g.nac) thuong.push({ k: 'nac', ten: `Cảnh giới: ${G.CG.ten(nm)}`, ghi: nm < T.nac ? 'ngoài đời chưa có tâm pháp nên chỉ giữ được tới đây' : 'nhận thẳng, không cần thuốc' });
    else if (T.nac > g.nac) thuong.push({ k: 'khong', ten: 'Cảnh giới: chưa mang về được', ghi: 'phải có tâm pháp ngoài đời trước' });
    T.kns.filter(k => !g.kns.includes(k)).forEach(k => thuong.push({ k: 'kn:' + k, ten: `Võ kĩ: ${G.KN.get(k).ten}`, ghi: 'nhớ lại đường đi của chiêu' }));
    if (T.duong && !g.duong) thuong.push({ k: 'duong', ten: 'Bài thở nhà Bạch', ghi: 'khí huyết dày hơn, đêm hồi nhanh hơn' });
    if (gain.length) thuong.push({ k: 'than', ten: 'Cảm ngộ thân thể', ghi: gain.map(([b, v]) => `${TEN_CS[b]} +${so1(v)}`).join(', ') });
    return { ngay: T.ngay, so_ngay: T.ngay - g.ngay, chet: T.chet, nhat: nhatMP(), thuong, bc: T.mp.bc, dem: Object.entries(T.mp.dem).sort((a, b) => b[1] - a[1]).map(([h, n]) => `${tenHD(h)} ${n}`).join(' · '), huong: tenHuong(T.mp.huong) };
  }
  function nhanMP(k) {
    const S2 = T, r = ketMP(), g = JSON.parse(S2.mp.goc);
    if (r.thuong.some(x => x.k !== 'khong') ? k === 'khong' || !r.thuong.some(x => x.k === k) : k && k !== 'khong') return false;
    const thay = Object.assign({}, S2.mp.thay), gay = S2.mp.gay; T = g;
    // tin từ mô phỏng luôn đúng (thiet-ke Vòng 13): ghi vào lịch đã biết
    Object.entries(thay).forEach(([id, n]) => {
      const z = moiNguy().find(z => z.id === id);
      if (z) T.biet[id] = { n: z.n, chac: true, moi: T.ngay };
      else if (D.sk[id] && n > T.ngay) T.biet[id] = { n, chac: true, moi: T.ngay };
    });
    moiNguy().forEach(z => { if (z.id.startsWith('lung') && z.n >= T.ngay && z.n <= S2.ngay) T.biet[z.id] = { n: z.n, chac: true, moi: T.ngay }; });
    Object.entries(gay).forEach(([id, x]) => { if (x.n >= T.ngay) T.biet[id] = { n: x.n, chac: true, moi: T.ngay, ten: x.ten }; });
    Object.keys(S2.lo).forEach(i => T.lo[i] = 1);
    S2.manh.forEach(s => { if (!T.manh.includes(s)) T.manh.push(s); });
    if (r.chet) T.biet.chet_mp = { n: S2.ngay, chac: true, moi: T.ngay };
    // log từng lần mô phỏng, tối đa 12 (thiet-ke Vòng 29d)
    T.so_mp = [{ ngay: g.ngay, huong: r.huong, so_ngay: r.so_ngay, chet: r.chet || '', bc: r.bc, dem: r.dem, thuong: (r.thuong.find(x => x.k === k) || {}).ten || '' }].concat(T.so_mp).slice(0, 12);
    if (k === 'nac') T.nac = Math.max(T.nac, nacNhan(g, S2.nac));
    else if (k === 'duong') T.duong = 1;
    else if (k && k.startsWith('kn:')) { const i = k.slice(3); T.kns.push(i); T.ky = i; }
    else if (k === 'than') BASE.forEach(b => { const d = (S2.cs[b] - g.cs[b]) * heThuong(g.mp_nhan); if (d > 0) T.cs[b] = Math.max(T.cs[b], Math.min(tran(T.nac), T.cs[b] + d)); });
    if (k === 'than') T.mp_nhan = (T.mp_nhan || 0) + 1;
    nhat(`Tỉnh lại sau mô phỏng ${r.so_ngay} ngày${r.chet ? ' (đã chết trong đó)' : ''}.`);
    return true;
  }

// ---------- mô phỏng tự sinh hoạt: tính cách + tag hướng chọn hành động (CHON, the_gioi/75–76) ----------
  const kiemCom = () => ['ren quai_bua', 'trieu lam_thue', 'lytruong chep_so', 'cho khuan_vac'].some(s => !!lamViec(...s.split(' ')));
  function viecCua(hd) {
    const ds = [];
    Object.entries(D.viec).forEach(([n, vs]) => vs.forEach(v => { if (v.hd === hd && !khongLam(n, v) && !(D.noi[n].loai === 'ngoai' && dangLung(T.ngay) && T.hp < 0.6)) ds.push([n, v]); }));
    // trong cùng một hành động: học chiêu trước, rồi việc bù chỉ số yếu nhất, lặp lại thì giảm
    const yeu = ['STR', 'VIT', 'END'].sort((x, y) => T.cs[x] - T.cs[y])[0];
    const diem = v => (v.hoc ? 10 : 0) + (v.van && T.van < CF.van_can ? 10 : 0) - (v.van && T.van >= CF.van_can ? 2 : 0) + ((v.cs || {})[yeu] || 0) + (v.tran && (v.tap || T.hp > 0.7) ? CF.thuc_chien.cs[yeu] || 0 : 0) + (v.bac || 0) / 20 + (v.id === 'chua' && T.hp < 0.6 && T.bac > 20 ? 5 : 0) - (v.id === 'chua' && T.hp >= 0.6 ? 5 : 0) - (T.lap[v.id] || 0) * 0.5 + rnd() * 0.4;
    return ds.map(x => [diem(x[1]), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }
  const troChuyen = () => Object.keys(D.nguoi).filter(i => oDau(i) && !T.da_noi[i]).sort((a, b) => (T.hc[b] || 0) - (T.hc[a] || 0)).slice(0, Math.max(0, CF.noi_ngay - T.noi_n)).forEach(i => noiChuyen(i));
  // trong mô phỏng bạn đi qua cảnh ức hiếp thì xử theo tính cách: nghĩa khí kéo vào, nhát kéo ra
  function tuCan() {
    const c = canhUC(); if (!c) return;
    const w = T.tc.w, hang = (w.trong_nghia || 0) + (w.chinh_truc || 0) + 0.5 * (w.dung_cam || 0) - (w.nhat_gan || 0) - 0.5 * (w.co_doc || 0);
    if (bam(`qua ${T.ngay} ${T.buoi}`) >= 0.5) return;   // không phải lúc nào cũng đi ngang
    if (bam(`can ${T.ngay} ${T.buoi}`) >= hang) { boCanh(); return; }
    const cach = T.hp > 0.7 && tiLe(dichUC(c.ke)) >= 0.85 ? 'danh' : 'noi';
    ghiLy('tính nghĩa khí, không đứng nhìn được' + (cach === 'danh' ? '; chắc thắng' : ''), () => canThiep(cach));
  }
  function tuLam(h) {
    if (T.cho || T.het || T.chet) return false;
    if (T.buoi === 4) return ngu();
    tuCan(); if (T.chet) return true;
    // việc giữ mạng không phải gu: mua gạo, bán thịt, mua thuốc đột phá, đột phá khi đủ (thiet-ke Vòng 29f)
    if (T.gao < 3) lamViec('cho', 'mua_gao');
    if (T.vat.thit > (T.nac === 2 ? 1 : 0)) lamViec('cho', 'ban_thit');
    if (T.cho) return true;
    const dp = dotPhaCan();
    if (dp && dp.ok && T.hp > 0.5) return !!dotPha();
    if (T.tp && T.hp > 0.4 && lamViec('lytruong', 'ho_phap')) return true;
    if (dp && !T.vat.cao && !(T.nac === 2 && T.vat.thit) && T.bac >= CF.gia_cao + 14) lamViec('thuoc', 'mua_cao');
    const dem = id => { if (T.mp) T.mp.dem[id] = (T.mp.dem[id] || 0) + 1; return true; };
    if (T.gao < 2 && T.bac < 2 * giaGao() && kiemCom()) return dem('lam_viec');
    const CH = G.CHON, ct = Object.assign({}, CH.CT, { lam_viec: Object.assign({ mp_lam_thue: 1 }, CH.CT.lam_viec) });
    const them = {}; [].concat(h).forEach((x, i) => ((HUONG[x] || {}).tags || []).forEach(k => them[k] = G.DATA_HE.hanh_dong.tag_mo_phong.tag_manh * BAC_HUONG[i]));
    let ds = ['tu_luyen', 'hoc_vo', 'lam_viec', 'hai_thuoc', 'nghe_ngong', 'giao_du', 'nghi'];
    while (ds.length) {
      const hd = CH.chon({ ds, w: CH.wCua(T.tc.w, them), x: T.x, ct, boi: T.hp < 0.45 ? { nghi: 6 } : {}, r: rnd });
      if (!hd) break;
      if (hd === 'giao_du' || hd === 'nghe_ngong') troChuyen();
      if (hd === 'nghe_ngong' && T.bac > 45) lamViec('quan', 'mua_tin');
      if (T.cho) return true;
      const v = viecCua(hd).find(([n, v]) => !(v.id === 'cho_com' && T.gao < 4));
      if (v && lamViec(v[0], v[1].id)) return dem(hd);
      if (hd === 'giao_du') {
        const ai = Object.keys(D.nguoi).filter(i => oDau(i) && dsTuongTac(i).some(a => a.k === 'giup' && !a.ly)).sort((a, b) => (D.chuoi_nguoi[b] ? 1 : 0) - (D.chuoi_nguoi[a] ? 1 : 0) || (T.hc[b] || 0) - (T.hc[a] || 0))[0];
        if (!ai || !tuongTac(ai, 'giup')) { nhat('Đi quanh thôn chuyện trò.'); tiepBuoi(); }
        return dem(hd);
      }
      ds = ds.filter(x => x !== hd);
    }
    return cho();
  }

    // ---------- lối chơi "hợp lý" viết tay: CHỈ cho bot đo, không phải mô phỏng ----------
  function tuKhon(h) {
    if (T.cho || T.het || T.chet) return false;
    if (T.buoi === 4) return ngu();
    Object.keys(D.nguoi).filter(i => oDau(i) && !T.da_noi[i]).sort((a, b) => (T.hc[b] || 0) - (T.hc[a] || 0)).slice(0, Math.max(0, CF.noi_ngay - T.noi_n)).forEach(i => noiChuyen(i));
    const lam = (n, v) => !!lamViec(n, v);
    const kiem = () => lam('ren', 'quai_bua') || lam('trieu', 'lam_thue') || lam('lytruong', 'chep_so') || lam('cho', 'khuan_vac');
    if (T.gao < 3) lam('cho', 'mua_gao');
    if (T.gao < 2 && kiem()) return true;   // đói là chết: kiếm cơm trước cả dưỡng thương
    if (T.vat.thit > (T.nac === 2 ? 1 : 0)) lam('cho', 'ban_thit');
    const dp = dotPhaCan();
    if (dp && dp.ok && T.hp > 0.5) return !!dotPha();
    if (T.hp < (h === 'giu' ? 0.75 : 0.55)) { if (T.bac > 20 && lam('thuoc', 'chua')) return true; if (lam('nha', 'nghi')) return true; }
    if (dp && !T.vat.cao && !(T.nac === 2 && T.vat.thit) && T.bac >= CF.gia_cao + 14) lam('thuoc', 'mua_cao');
    if (T.tp && lam('lytruong', 'ho_phap')) return true;
    if (h !== 'song' && !T.kns.length && (lam('ren', 'hoc_thuong') || lam('vo', 'hoc_quyen'))) return true;
    if (T.bac < (h === 'song' ? 120 : 45)) { if (kiem()) return true; }
    if (h === 'tin') { if (T.bac > 45) lam('quan', 'mua_tin'); if (T.cho) return true; if (lam('mieu', 'ngoi_nghe')) return true; if (lam('quan', 'nghe_quan')) return true; }
    const thieu = ['STR', 'VIT', 'END'].sort((x, y) => T.cs[x] - T.cs[y])[0];
    const uu = thieu === 'STR' ? [['vo', 'dau_tap'], ['vo', 'trang_dinh'], ['rung', 'san']] : thieu === 'VIT' ? [['vo', 'trang_dinh'], ['vo', 'dau_tap'], ['rung', 'san']] : [['vo', 'trang_dinh'], ['vo', 'dau_tap'], ['cong', 'tuan_dinh_di']];
    if (dp && !T.vat.cao && !T.vat.thit && h === 'luyen' && T.hp > 0.7 && !dangLung(T.ngay) && gd() < 2 && lam('rung', 'san')) return true;
    if (uu.some(([n, v]) => lam(n, v))) return true;
    return cho();
  }

  // ---------- kết ----------
  const KET = { trai: 'Hắc Phong Trại bị phá trước khi chúng kịp xuống. Đêm ấy cả thôn ngủ không cài then.', giu: 'Lưỡng bại câu thương: trại xuống đánh nhưng không nổi, rút về núi để lại vết thương hai bên. Thôn giữ được, mỏ vẫn chưa ai chiếm. Sáng ra người ta gọi tên bạn trước cả tên lý trưởng.', thuyet: 'Không đổ máu. Trại rút, thôn nhường nửa mỏ. Kẻ cung sắt ở Trấn mất hai quân cờ, và chắc chắn sẽ tìm bạn.', vo: 'Cổng vỡ vì thiếu người. Bạn sống, kéo theo được vài nhà.', ha: 'Trại chủ chết. Hắc Phong Trại tan trong một đêm.', chay: 'Thôn mất, người còn. Nửa thôn nợ bạn con đò.', nop: 'Thôn còn nhà, mất chủ. Ngoài chợ có người nhổ nước bọt khi bạn đi qua.' };
  function tongKet() {
    const r = [], mat = Object.entries(T.mat);
    if (T.chet) r.push(T.chet); else if (T.het) r.push(KET[T.het.ket]);
    r.push(mat.length ? 'Người đã mất mát: ' + mat.map(([i, v]) => `${ten(i)} (${v === 'chet' ? 'chết' : v === 'di' ? 'không còn ở thôn' : v === 'troi' ? 'bị giam' : 'trọng thương'})`).join(', ') + '.' : 'Không ai trong thôn phải đổ máu nặng.');
    const than = Object.keys(D.nguoi).filter(i => !vang(i) && tang(i) >= 2);
    r.push(than.length ? 'Người đứng cạnh bạn: ' + than.map(ten).join(', ') + '.' : 'Chưa ai thật sự đứng cạnh bạn.');
    r.push(`Bạn: ${G.CG.ten(T.nac)} · ${T.bac} bạc · ${T.kns.length ? T.kns.map(i => G.KN.get(i).ten).join(', ') : 'chưa học võ kĩ nào'} · ${T.manh.length} manh mối.`);
    if (T.co.ln_hen && !vang('y_nu') && !T.chet) r.push('Bạch Linh Nhi chờ đi cùng bạn lên Trấn.');
    if (T.het && T.het.roi) r.push(`Lên Trấn: ${T.het.roi}. (Hết chặng thôn.)`);
    return r;
  }

  G.TL = {
    ngayCong, CF, D, BASE, TEN_CS, TEN_GD, HUONG, F, tran, so1, ten, gd, lich, moTaNguy, canhCong, chonCong, canhTrai, danhTrai, dsRoi, chonRoi, giaMP, khongMP, moMP, chayMP, boQua, ketMP, nhanMP, nhatMP, tuLam, tuKhon, lichCu, tenHD, lucThon, canhGay, chonGay, dsThu, giam, canhUC, moTaCanh, canThiep, hanhCua, tagBiet, quanHe, qh, om, coSap, dungSap, giaGao, get T() { return T; }, set T(v) { T = v; },
    nb: { get T() { return T; }, CF, D, apDung, ghiBC, bam, rnd: () => rnd(), coTag, qh, doiQH, ten, vang, khoe, tang, om, oDau, giaGao, gd, danh, tiLe, hiemTu, hay, sapToi, nhat, tiepBuoi: () => tiepBuoi(), kiemDen: () => kiemDen(), F, ghiLy: null },
    ngu, moiVan, RANH, viecLon, dsTuongTac, tuongTac, chuoiCua, vang, tang, tenTang, anBiet, oDau, nguoiO, dk, chuDK, dangMo, canhSK, chonSK, cho, dsViec, khongLam, moTaViec, lamViec, datKqTay, soTran, noiChuyen, dotPhaCan, dotPha, canhDem, chonDem, tongKet, tiLe, danhGia
  };
})();
