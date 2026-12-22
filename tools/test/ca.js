// Một ca kiểm chạy trong một tiến trình node sạch. Gọi: node tools/test/ca.js <tên ca> [tham số]. In một dòng JSON: { ca, dat, y: [{ten, dat, co, can}], loi }.
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const M = require('./moi_truong');
const ten = process.argv[2], thamSo = process.argv.slice(3);
const Y = [], LOI = [];
const y = (t, dat, co, can) => Y.push({ ten: t, dat: !!dat, co, can });
console.error = (...a) => { if (LOI.length < 20) LOI.push(a.map(x => (x && x.stack) || String(x)).join(' ').slice(0, 300)); };
const napVao = (search, i) => { const r = M.nap({ search }); r.loi.forEach(e => LOI.push(e.f + ': ' + e.e)); M.batDau(i || 0); r.xa(2000); return r; };
const napDo = () => vm.runInThisContext(fs.readFileSync(path.join(__dirname, '../../demo/he/do_npc.js'), 'utf8'), { filename: 'do_npc.js' });
const G = t => vm.runInThisContext(t);
const sauThang = n => { for (let m = 0; m < n; m++) { S.bac = Math.max(S.bac, 500); TH.thangQua(true); } };

const CA = {
  // nền: nạp, vào ván, qua ngày, không lỗi
  nen(search) {
    napVao(search || '', 0);
    y('vào ván', !!S.node && NPCS.length > 0, S.node + ' / ' + NPCS.length + ' NPC');
    const n0 = S.ngay; ngayQua(60); y('qua 60 ngày', S.ngay === n0 + 60, S.ngay - n0);
    sauThang(12); y('qua thêm 12 tháng ngầm', true, 'ngày ' + S.ngay);
  },
  // tất định, lưu / nạp, tick đôi, kích thước lưu (DO.kiemTra, như DOL)
  tatdinh(search, i) {
    napVao(search || '', +i || 0); napDo();
    const k = DO.kiemTra(12);
    y('tất định', k.tatDinh); y('lưu / nạp giữa chừng', k.luuNap); y('tick đôi', k.tkMoiMoc); y('hàm', k.ham); y('cỡ lưu (KB)', true, k.kichThuocS && k.kichThuocS.tongKB);
    if (!k.tatDinh) y('chỗ lệch', false, JSON.stringify(k.lech || k.khac || '').slice(0, 300));
  },
  // lưu / nạp giữa chừng: chỉ ra chỗ lệch giữa chạy thẳng và chụp-khôi phục ở giữa
  luunap(search, i, thang) {
    napVao(search || '', +i || 0); napDo(); thang = +thang || 12;
    const mau = () => ({ n: NPCS.map(p => [p.id, p.node, p.bac, p.chet ? 1 : 0, p.bt || 0, p.giam || 0, p.nang || 0]), su: (S.su || []).length, ngay: S.ngay, rel: Object.keys(REL).length });
    const snap = TG.chup();
    TG.khoiPhuc(snap); DO.chay(thang); const A = mau();
    TG.khoiPhuc(snap); DO.chay(thang >> 1); const giua = TG.chup(); TG.khoiPhuc(giua); DO.chay(thang - (thang >> 1)); const C = mau();
    const lech = []; A.n.forEach((a, k) => { const c = C.n[k]; if (JSON.stringify(a) !== JSON.stringify(c)) lech.push([a, c]); });
    y('lưu / nạp khớp', !lech.length && A.su === C.su && A.rel === C.rel, `NPC lệch ${lech.length}/${A.n.length}, sự ${A.su}/${C.su}, quan hệ ${A.rel}/${C.rel}`);
    if (lech.length) y('mẫu lệch [id,nút,bạc,chết,bt,giam,nang]', false, JSON.stringify(lech.slice(0, 4)));
    TG.khoiPhuc(snap);
  },
  // đo nấc TB và số chết sau N năm (cùng cách đo K1/K2 ở test_case/kinh_te_tu_luyen.md), kèm đếm đường W3a
  do(search, i, nam) {
    napVao(search || '', +i || 0); nam = +nam || 5;
    const song = () => NPCS.filter(p => p && !p.chet && !p.dead && !p.vo), chet0 = NPCS.filter(p => p && (p.chet || p.dead)).length, t0 = Date.now();
    sauThang(12 * nam);
    const L = song(), tb = L.reduce((a, p) => a + (p.nac || 0), 0) / L.length, chet = NPCS.filter(p => p && (p.chet || p.dead)).length - chet0;
    y('nấc TB NPC còn sống', true, Math.round(tb * 100) / 100); y('số chết', true, chet); y('giây mỗi năm', true, Math.round((Date.now() - t0) / 100 / nam) / 10);
    if (window.DG) { const d = DG.dem, lui = (d.npc_lui || 0) + (d.npc_lan_lui || 0) + (d.npc_tac || 0), tong = lui + (d.npc_tra || 0) + (d.npc_lan || 0) - (d.npc_lan_lui || 0); y('W3a: phần bị quay lại', true, tong ? Math.round(100 * lui / tong) + ' %' : '-'); y('DG.dem', true, JSON.stringify(d)); }
    if (window.BT1) y('BT1.dem', true, JSON.stringify(BT1.dem));
  },
  // luật bất biến mỗi tháng: số hữu hạn, không âm khi không được âm, id hợp lệ, người chết không đổi, bản lưu không có hàm / NaN
  batbien(search, i, thang, thu) {
    napVao(search || '', +i || 0); thang = +thang || 24;
    const loi = {}, ghi = (k, v) => { if (!loi[k]) loi[k] = { so: 0, mau: [] }; loi[k].so++; if (loi[k].mau.length < 3) loi[k].mau.push(v); };
    const so = v => typeof v === 'number' && isFinite(v);
    const tlCo = k => !!(DATA.thu_the_luc[k] || (SHU.tgx().tl || {})[k]);
    const chetCu = new Map();
    const quet = (o, duong, dem) => { if (dem.n > 200000) return; dem.n++; if (typeof o === 'number') { if (!isFinite(o)) ghi('NaN / vô cực trong S', duong); return; } if (typeof o === 'function') { ghi('hàm trong S', duong); return; } if (o && typeof o === 'object') for (const k in o) quet(o[k], duong + '.' + k, dem); };
    for (let m = 1; m <= thang; m++) {
      S.bac = Math.max(S.bac, 500); TH.thangQua(true);
      if (thu && m === 1) { const q = NPCS.find(x => x && !x.chet && !x.vo); q.bac = NaN; q.nac = 25; SHU.tgx().tl[Object.keys(SHU.tgx().tl)[0]].dk = 140; }   // tự thử: phải bắt được
      if (!so(S.bac) || S.bac < 0) ghi('bạc người chơi', S.bac);
      for (const p of NPCS) {
        if (!p) continue;
        if (p.chet || p.dead) { const v = JSON.stringify([p.node, p.nac, p.bac]); if (chetCu.has(p.id) && chetCu.get(p.id) !== v) ghi('người chết vẫn đổi (nút, nấc, bạc)', p.id + ' ' + chetCu.get(p.id) + ' → ' + v); chetCu.set(p.id, v); continue; }
        if (p.bac !== undefined && (!so(p.bac) || p.bac < 0)) ghi('bạc NPC hỏng hoặc âm', p.id + ':' + p.bac);
        if (!Number.isInteger(p.nac) || p.nac < 1 || p.nac > 19) ghi('nấc NPC ngoài 1–19', p.id + ':' + p.nac);
        if (!p.vo && p.node && !NODE[p.node]) ghi('NPC ở nút không có', p.id + ':' + p.node);
        if (p.k && !tlCo(p.k)) ghi('NPC thuộc thế lực không có', p.id + ':' + p.k);
        if (p.hoc && !KN.BY[p.hoc.id]) ghi('NPC đang học công pháp không có', p.id + ':' + p.hoc.id);
        for (const id in p.kn || {}) if (!KN.BY[id]) { ghi('NPC biết công pháp không có', p.id + ':' + id); break; }
      }
      for (const [k, t] of Object.entries(SHU.tgx().tl || {})) {
        if (!so(t.bac) || t.bac < 0) ghi('ngân khố thế lực hỏng hoặc âm', k + ':' + t.bac);
        if (t.ty !== undefined && !(t.ty >= 0 && t.ty <= 1)) ghi('nhân lực thế lực ngoài 0–1', k + ':' + t.ty);
        if (t.dk !== undefined && !(t.dk >= 0 && t.dk <= 100)) ghi('đoàn kết ngoài 0–100', k + ':' + t.dk);
      }
      for (const [id, n] of Object.entries(SHU.tgx().nut || {})) {
        if (!so(n.d) || n.d < 0) ghi('dân nút hỏng hoặc âm', id + ':' + n.d);
        if (!(n.an >= 0 && n.an <= 100)) ghi('an ninh ngoài 0–100', id + ':' + n.an);
        if (!(n.pt >= 0 && n.pt <= 100)) ghi('phồn thịnh ngoài 0–100', id + ':' + n.pt);
      }
      if (m % 6 === 0) { quet(S, 'S', { n: 0 }); for (const k in REL) { const [a, b] = k.split(/[|:,_-]/); if (a && b && !(NPCS[+a] || a === 'nc' || isNaN(+a)) ) { ghi('quan hệ trỏ NPC không có', k); break; } } }
    }
    const ks = Object.keys(loi);
    y('không vi phạm luật bất biến trong ' + thang + ' tháng', !ks.length, ks.length ? ks.map(k => k + ' ×' + loi[k].so + ' ' + JSON.stringify(loi[k].mau)).join(' | ').slice(0, 1500) : 'sạch');
  },
  // 7a: bản thử 29 nút, 46 cạnh, có nhãn địa hình; không ?dd=1 thì như cũ
  ban_do() {
    napVao('?dd=1', 0);
    const nut = DATA.ban_do.nut.filter(n => n.quoc_gia === 'dai_duc' || /^VY/.test(n.id));
    let canh = 0; for (const a in ADJ) canh += Object.keys(ADJ[a]).length; canh /= 2;
    y('số nút có ADJ', true, Object.keys(ADJ).length);
    y('số cạnh', canh === 46, canh, 46);
    const coDH = DATA.ban_do.nut.filter(n => ADJ[n.id] && n.dia_hinh).length; y('nút có dia_hinh', coDH > 0, coDH);
    const dk = DATA.ban_do.nut.find(n => /Dực Kinh/.test(n.ten)), ln = DATA.ban_do.nut.find(n => /Lạc Nhạn/.test(n.ten));
    y('Dực Kinh – Lạc Nhạn là đường thuỷ', dk && ln && ADJ[dk.id] && ADJ[dk.id][ln.id] ? DG.loai(dk.id, ln.id) === 'thuy' : false, dk && ln && ADJ[dk.id] && ADJ[dk.id][ln.id] ? DG.loai(dk.id, ln.id) : 'không có cạnh trực tiếp');
    const ldem = {}; for (const a in ADJ) for (const b in ADJ[a]) if (a < b) { const l = DG.loai(a, b); ldem[l] = (ldem[l] || 0) + 1; } y('loại đường bản thử', true, JSON.stringify(ldem));
  },
  ban_do_cu() {
    napVao('', 0);
    const coDH = DATA.ban_do.nut.filter(n => n.dia_hinh).length; y('không ?dd=1: không có dia_hinh', coDH === 0, coDH, 0);
    const ldem = {}; for (const a in ADJ) for (const b in ADJ[a]) if (a < b) { const l = DG.loai(a, b); ldem[l] = (ldem[l] || 0) + 1; }
    y('loại đường bản đầy đủ = bộ 211 / thuỷ 33 / đèo 68', ldem.bo === 211 && ldem.thuy === 33 && ldem.deo === 68, JSON.stringify(ldem));
  },
  // K3: giá bí tịch, nửa giá nhà trưởng thôn, sách cho 30 %, thầy 30 % rồi tháng sau +30 %
  k3() {
    napVao('?dd=1', 0);
    const L = Object.values(KN.BY);
    const tim = (pham, d) => L.find(k => k.pham === pham && KN.daiNac(k.nac_bat_dau || 1) === d && k.loai !== 'tam_phap' && k.kich_hoat !== false);
    const a = tim('ha', 1), b = tim('trung', 1), c = tim('thuong', 2);
    y('giá hạ dải 1 = 300', a && KN.gia(a) === 300, a && KN.gia(a), 300);
    y('giá trung dải 1 = 600', b && KN.gia(b) === 600, b && KN.gia(b), 600);
    y('giá thượng dải 2 = 3.240', c && KN.gia(c) === 3240, c && KN.gia(c), 3240);
    const UI = G('UI'); UI.st = UI.st || {}; UI.st.cpc = { chi: 'tan_thu' };
    const tt = KN.tanThu ? KN.tanThu()[0] : a; const gTT = tt && KN.giaNoi(tt), gCu = tt && Math.max(5, Math.round(BT1.giaCu(tt) * 0.5));
    y('nhà trưởng thôn: nửa giá cũ', tt && gTT === gCu, gTT, gCu); y('mua được với 60 bạc', gTT <= 60, gTT);
    UI.st.cpc = { chi: 'pho_bien' };
    // sách: mua một cuốn, thanh lĩnh hội bắt đầu 30 %
    const sach = L.find(k => k.nguon === 'pho_bien' && !KN.lyDoKhongHoc(k).length && !S.kn[k.id]);
    S.bac = 100000; const bac0 = S.bac; KN.mua(sach.id);
    const o = S.kn_hoc && S.kn_hoc[sach.id];
    y('mua sách: trừ bạc', S.bac < bac0, bac0 - S.bac);
    y('mua sách: thanh lĩnh hội ~30 %', o && Math.abs(o.td / o.can - 0.3) < 0.02, o ? (o.td + '/' + o.can) : (S.kn[sach.id] ? 'học xong ngay' : 'không có thanh'));
    // thầy: NPC cùng nút biết một công pháp người chơi chưa có
    const hocDuoc = p => p && !p.chet && !p.vo && p.kn && KN.laThay(p) && Object.keys(p.kn).some(id => KN.BY[id] && !S.kn[id] && !(S.kn_hoc || {})[id] && !KN.lyDoKhongHoc(KN.BY[id]).length);
    const thay = NPCS.find(p => hocDuoc(p) && p.node === S.node) || NPCS.find(hocDuoc);
    y('có thầy để thử', !!thay, thay && (thay.ten + ' · ' + thay.cv + ' ở ' + thay.node));
    if (thay) S.node = thay.node;
    if (thay) {
      thay.hc = 100; thay.th = 0;
      const r1 = KN.chiGiao(thay); const id1 = Object.keys(S.kn_hoc || {}).find(i => S.kn_hoc[i].thay === thay.id);
      y('thầy lần đầu', !!id1, String(r1).replace(/<[^>]+>/g, '').slice(0, 120));
      if (id1) {
        const o1 = S.kn_hoc[id1]; y('thầy lần đầu: ~30 %', Math.abs(o1.td / o1.can - 0.3) < 0.02, o1.td + '/' + o1.can);
        const r2 = KN.chiGiao(thay); y('xin lại cùng tháng: từ chối', /Tháng này ta giảng rồi/.test(r2), String(r2).replace(/<[^>]+>/g, '').slice(0, 80));
        const td0 = o1.td; TH.thangQua(true); thay.node = S.node; const r3 = KN.chiGiao(thay); const o2 = S.kn_hoc[id1];
        y('tháng sau: +30 %', o2 ? Math.abs((o2.td - td0) / o2.can - 0.3) < 0.02 : !!S.kn[id1], o2 ? (o2.td + '/' + o2.can) : 'học xong', String(r3).replace(/<[^>]+>/g, '').slice(0, 80));
      }
    }
  },
  // K3: đếm BT1.dem sau 12 tháng
  k3_dem() {
    napVao('?dd=1', 0); sauThang(12);
    const d = BT1.dem; y('BT1.dem có đủ loại', ['npc_sach_diem', 'npc_sach_pb', 'npc_thay', 'npc_thay_tiep'].every(k => d[k] > 0), JSON.stringify(d));
    const tong = Object.entries(d).filter(([k]) => /^npc_/.test(k) && k !== 'npc_thieu').reduce((s, [, v]) => s + v, 0);
    y('npc_thieu không áp đảo', (d.npc_thieu || 0) <= tong, d.npc_thieu || 0, '≤ ' + tong);
  },
  // K3b: thành viên đổi sách bản môn bằng cống hiến; thiếu điểm thì bạc vào ngân khố
  k3b() {
    napVao('?dd=1', 0);
    // chỉ thử đường mua / đổi: bỏ điều kiện tư chất, cảnh giới (đã có ca riêng của ky_nang.js)
    KN.lyDoKhongHoc = () => [];
    const L = Object.values(KN.BY), tl = Object.keys(DATA.thu_the_luc).find(k => L.some(x => x.the_luc === k && x.pham !== 'than' && (x.nac_bat_dau || 1) <= KN.tranNac()));
    y('có thế lực có sách bản môn (bỏ điều kiện học)', !!tl, tl);
    if (!tl) return;
    const UI = G('UI'); UI.st = UI.st || {}; UI.st.cpc = { chi: null };
    const kte = window.KTE && KTE.dd; KTE.dd = () => ({ id: 'thu', the_luc: tl });
    S.thanh_vien = S.thanh_vien || {}; const hang0 = KN.hang().length;
    S.thanh_vien[tl] = { cap: 7 }; const hang1 = KN.hang();
    y('thành viên thấy thêm sách bản môn', hang1.length > hang0 && hang1.some(x => x.the_luc === tl), hang0 + ' → ' + hang1.length);
    const k = hang1.find(x => x.the_luc === tl && !S.kn[x.id] && !KN.lyDoKhongHoc(x).length);
    S.ch = S.ch || {}; const d = TLV.diem(S.nac, KN.gia(k)); S.ch[tl] = d + 5; S.bac = 0;
    KN.mua(k.id); y('đổi bằng cống hiến: trừ đúng điểm', S.ch[tl] === 5, (d + 5) + ' → ' + S.ch[tl]);
    y('đổi xong có thanh lĩnh hội', !!(S.kn_hoc && S.kn_hoc[k.id]) || !!S.kn[k.id]);
    const k2 = KN.hang().find(x => x.the_luc === tl && !S.kn[x.id] && !(S.kn_hoc || {})[x.id] && !KN.lyDoKhongHoc(x).length);
    if (k2) { S.ch[tl] = 0; S.bac = KN.gia(k2) + 10; const nk0 = STL.so(tl).bac; KN.mua(k2.id); y('thiếu điểm, đủ bạc: bạc vào ngân khố', STL.so(tl).bac - nk0 === KN.gia(k2), STL.so(tl).bac - nk0, KN.gia(k2)); }
    delete S.thanh_vien[tl]; UI.st.cpc = { chi: 'pho_bien' }; KTE.dd = kte;
    y('không là thành viên: không thấy sách kín', !KN.hang().some(x => x.the_luc === tl && x.do_kin), KN.hang().length);
  },
  // W3a: hệ số đường, tắc đúng mùa và tất định, đếm sau 1 năm
  w3a() {
    napVao('?dd=1', 0);
    y('hệ số thuỷ ×0,67 / đèo ×1,6', DG.CF.hs.thuy === 0.67 && DG.CF.hs.deo === 1.6, JSON.stringify(DG.CF.hs));
    let tacMua = 0, tacNgoai = 0, lap = true;
    for (const a in ADJ) for (const b in ADJ[a]) if (a < b) { const l = DG.loai(a, b); for (let m = 0; m < 24; m++) { const t = DG.tac(a, b, m); if (t !== DG.tac(a, b, m)) lap = false; if (t) { const th = m % 12; ((l === 'thuy' && th >= 5 && th <= 7) || (l === 'deo' && (th >= 10 || th === 0))) ? tacMua++ : tacNgoai++; } } }
    y('tắc tất định', lap); y('tắc chỉ trong mùa', tacNgoai === 0, 'trong mùa ' + tacMua + ', ngoài mùa ' + tacNgoai);
    sauThang(12);
    y('DG.dem sau 1 năm', ['npc_tra', 'npc_lui'].some(k => DG.dem[k] > 0), JSON.stringify(DG.dem));
    const phi = Object.values(SHU.tgx().tl).map(s => s.phi || 0); const c = [0, 1, 2].map(v => phi.filter(x => x === v).length);
    y('có thế lực đổi mức phí nhưng không phải tất cả', c[1] + c[2] > 0 && c[0] > 0, 'miễn / ×1 / ×3 = ' + c.join(' / '));
  },
  // khuôn nội cảnh sau đổi (151 §10 câu 1)
  khuon() {
    napVao('?dd=1', 0);
    const m = id => NOI_CANH.linh_vuc[(DATA.thu_the_luc[id] || {}).linh_vuc];
    y('C1-02 là xưởng', m('C1-02') === 'xuong', m('C1-02'), 'xuong'); y('C1-12 là tiêu cục', m('C1-12') === 'tieu_cuc', m('C1-12'), 'tieu_cuc');
  },
};
try { if (!CA[ten]) throw new Error('không có ca ' + ten); CA[ten](...thamSo); } catch (e) { LOI.push('NÉM: ' + String(e && e.stack || e).slice(0, 500)); }
process.stdout.write(JSON.stringify({ ca: [ten, ...thamSo].join(' '), dat: !LOI.length && Y.every(x => x.dat), y: Y, loi: LOI }) + '\n');
process.exit(0);
