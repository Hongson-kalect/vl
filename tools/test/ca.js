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
// đặt nấc cho người chơi như người đã luyện tới đó: chỉ số gốc (S.cs) đầy ngưỡng của nấc (CS.F), không thì vẫn ở mức nấc khởi đầu
const datNac = n => { S.nac = n; if (window.CS && S.cs) CS.BASE.forEach(b => { S.cs[b] = CS.F(n); }); };
// hạt R.v cho lần thử thứ j: trộn kiểu băm, vì hạt liền nhau (a + b·j) cho số rnd() đầu tiên gần như bằng nhau (LCG)
const hat = j => Number((BigInt(j + 1) * 2654435761n + 0x9e3779b9n) % 4294967296n);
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
  // lưu / nạp thật qua localStorage (LUU, 3 ô): khôi phục đúng ngày, chạy tiếp khớp, bản lưu hỏng / khác phiên bản / thiếu dữ liệu / ô trống không làm hỏng ván
  luu3(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const mau = () => JSON.stringify({ ngay: S.ngay, node: S.node, bac: S.bac, R: R.v, n: NPCS.map(p => [p.id, p.node, p.bac, p.nac, p.chet ? 1 : 0]), rel: Object.keys(REL).length, su: (S.su || []).length });
    ngayQua(5);
    y('ô tự lưu ghi sau qua ngày', !!localStorage.getItem(LUU.key('auto')), LUU.info('auto') && LUU.info('auto').ngay);
    const n1 = S.ngay, m1 = mau(); y('lưu ô 1', LUU.save('1'));
    ngayQua(30); const m2 = mau(); y('lưu ô 2', LUU.save('2'));
    y('info ô 1 / 2', (LUU.info('1') || {}).ngay === n1 && (LUU.info('2') || {}).ngay === n1 + 30, [(LUU.info('1') || {}).ngay, (LUU.info('2') || {}).ngay].join(' / '));
    y('tải ô 1 về đúng trạng thái', LUU.load('1') && mau() === m1, S.ngay, n1);
    ngayQua(30); y('chạy tiếp 30 ngày khớp ô 2', mau() === m2, S.ngay);
    y('tải ô 2 khớp', LUU.load('2') && mau() === m2);
    const giu = mau(), k = LUU.key('1');
    localStorage.setItem(k, '{hỏng'); y('bản lưu hỏng: từ chối, giữ ván', LUU.load('1') === false && mau() === giu && (LUU.info('1') || {}).bad === 'hỏng', JSON.stringify(LUU.info('1')));
    localStorage.setItem(k, JSON.stringify({ v: 2, S: {}, NPCS: [] })); y('khác phiên bản: từ chối, giữ ván', LUU.load('1') === false && mau() === giu, JSON.stringify(LUU.info('1')));
    localStorage.setItem(k, JSON.stringify({ v: 1, S: { ngay: 1 } })); y('thiếu NPCS: từ chối, giữ ván', LUU.load('1') === false && mau() === giu);
    localStorage.removeItem(k); y('ô trống: từ chối', LUU.load('1') === false && LUU.info('1') === null);
    const o = localStorage.setItem; localStorage.setItem = () => { const e = new Error('đầy'); e.name = 'QuotaExceededError'; throw e; };
    y('bộ nhớ đầy: báo, không ném', LUU.save('1') === false); localStorage.setItem = o;
    if (window.TG) { const ng = TG.ngam; TG.ngam = true; y('chế độ ngầm: không ghi', LUU.save('1') === false && !localStorage.getItem(k)); TG.ngam = ng; }
    y('cỡ bản lưu (MB)', true, (localStorage.getItem(LUU.key('2')).length / 1e6).toFixed(2));
    // qua tháng ngầm (TH.thangQua) sau khi tải từ JSON: khớp chạy thẳng
    LUU.save('1'); sauThang(6); const mA = mau(); LUU.load('1'); sauThang(6); y('tải rồi qua 6 tháng ngầm khớp chạy thẳng', mau() === mA, S.ngay);
    LUU.save('1'); sauThang(6); const mB = mau(); LUU.load('1'); sauThang(6); y('lần 2 (đã có địa điểm thêm lúc chạy) khớp', mau() === mB, S.ngay);
    // khu ẩn mở sau lúc lưu: tải ô cũ thì khu biến mất khỏi bản đồ; tải ô mới thì khu về đủ (nút, đường, địa điểm)
    const kid = Object.keys(S.khu_an || {}).find(k => !S.khu_an[k].mo);
    if (kid) {
      LUU.save('1'); const canh0 = DATA.ban_do.canh.length; moKhu(kid); const dd = JSON.stringify(DATA.dia_diem[kid]), ke = Object.keys(ADJ[kid] || {}).sort().join(); LUU.save('2');
      LUU.load('1'); y('tải ô trước khi mở khu: khu không còn trên bản đồ', !NODE[kid] && !ADJ[kid] && !DATA.dia_diem[kid] && DATA.ban_do.canh.length === canh0 && !Object.values(ADJ).some(a => kid in a) && !S.khu_an[kid].mo, kid);
      LUU.load('2'); y('tải ô sau khi mở khu: khu về đủ', NODE[kid] === S.khu_an[kid] && Object.keys(ADJ[kid] || {}).sort().join() === ke && JSON.stringify(DATA.dia_diem[kid]) === dd && ke.split(',').every(m => ADJ[m] && kid in ADJ[m]), ke);
    } else y('khu ẩn để thử', false, 'không có khu chưa mở');
    // mở lại trang rồi tải: tiến trình node mới, chỉ nạp trang (không bấm Bắt đầu), tải ô 1, qua 6 tháng
    LUU.save('1'); const f = path.join(require('os').tmpdir(), 'luu3_' + process.pid + '.json'); fs.writeFileSync(f, localStorage.getItem(LUU.key('1')));
    sauThang(6); const mC = mau();
    const r = require('child_process').spawnSync(process.execPath, [__filename, 'luu3_moi', search == null ? '?dd=1' : search, f], { encoding: 'utf8', maxBuffer: 1e8 }); fs.unlinkSync(f);
    let kq; try { kq = JSON.parse(r.stdout.split('\n').find(l => l.startsWith('{'))); } catch (e) { kq = { loi: ['không đọc được: ' + (r.stdout + r.stderr).slice(0, 200)] }; }
    (kq.loi || []).forEach(e => LOI.push('luu3_moi: ' + e));
    y('mở lại trang, tải ô, qua 6 tháng: khớp chạy thẳng', kq.mau === mC, kq.mau && JSON.parse(kq.mau).ngay);
  },
  luu3_moi(search, f) {
    const r = M.nap({ search }); r.loi.forEach(e => LOI.push(e.f + ': ' + e.e)); r.xa(2000);
    localStorage.setItem(LUU.key('1'), fs.readFileSync(f, 'utf8')); if (!LUU.load('1')) LOI.push('tải ô 1 không được'); sauThang(6);
    Y.push({ ten: 'mau', dat: true, co: '' }); process.stdout.write(JSON.stringify({ mau: JSON.stringify({ ngay: S.ngay, node: S.node, bac: S.bac, R: R.v, n: NPCS.map(p => [p.id, p.node, p.bac, p.nac, p.chet ? 1 : 0]), rel: Object.keys(REL).length, su: (S.su || []).length }), loi: LOI }) + '\n'); process.exit(0);
  },
  // chạy lần lượt mọi sự kiện (TOAN) bằng chính nút của bảng sự kiện: bấm Tiếp tục / lựa chọn / Chiến đấu / Nộp cho tới khi xong; mỗi sự kiện từ cùng một thế giới gốc.
  // chon = 'dau' (luôn lựa chọn đầu) | 'cuoi' (lựa chọn cuối). Báo: sự kiện ném lỗi, kẹt (không có nút), thiếu bước, quá 150 lượt, không kết thúc.
  su_kien(search, i, chon, tu, den, nac) {
    napVao(search == null ? '?dd=1' : search, +i || 0); chon = chon || 'dau'; if (+nac) datNac(+nac);
    const qs = {}, dq = document.querySelector; document.querySelector = k => qs[k] || (qs[k] = M.phanTu('div'));
    const nut = () => { const h = $('#ev').innerHTML || '', n = (h.match(/data-lc="/g) || []).length; return { h, n, co: id => h.includes('id="' + id + '"') }; };
    document.querySelectorAll = k => k === '[data-lc]' ? Array.from({ length: nut().n }, (_, j) => { const b = qs['lc' + j] || (qs['lc' + j] = M.phanTu('button')); b.dataset.lc = String(j); return b; }) : [];
    const bam = id => { const f = qs['#' + id] && qs['#' + id].onclick; if (!f) throw new Error('nút #' + id + ' chưa gắn'); f(); };
    const T = G('TOAN'), goc = TG.chup(), loi = {}, ghi = (k, v) => { if (!loi[k]) loi[k] = []; loi[k].push(v); };
    let xong = 0, bo = 0, chay = 0, ngay = 0, thang = 0, thua = 0, doiBac = 0, doiTag = 0; const loaiNut = {}, qua = new Set();
    T.slice(+tu || 0, den ? +den : T.length).forEach((ev, ei) => {
      TG.khoiPhuc(goc); S.hp = mx('khi_huyet'); S.bac = 5000; chay++;
      const l0 = LOI.length;
      try {
        G('startEvent')(ev); let g = 0;
        const n0 = S.ngay, b0 = S.bac, t0 = S.tag.length;
        while (S.dang && g++ < 150) {
          render(); const d = S.dang, b = nut(); qua.add(ev.id + '|' + d.step);
          if (b.h.includes('Lỗi: không thấy bước')) { ghi('thiếu bước', ev.id + ' → ' + d.step); G('bo')(); break; }
          if (d.bat) { loaiNut.tran = (loaiNut.tran || 0) + 1; if (d.bat.win) thang++; else thua++; bam('bt_tiep'); continue; }
          if (b.n) { const j = chon === 'cuoi' ? b.n - 1 : 0; loaiNut.lua_chon = (loaiNut.lua_chon || 0) + 1; qs['lc' + j].onclick(); continue; }
          const s = d.step !== '__lap' && G('stepOf')(evCua(d), d.step);
          if (s && s.loai === 'nop_vat') { themVat(G('vatTen')(s.yeu_cau.vat_pham), s.yeu_cau.so); render(); bam('st_nop'); loaiNut.nop = (loaiNut.nop || 0) + 1; continue; }
          const id = ['lap_ok', 'st_tiep'].find(b.co); if (!id) { ghi('kẹt (không có nút)', ev.id + ' bước ' + d.step + ': ' + b.h.replace(/<[^>]+>/g, ' ').slice(0, 120)); G('bo')(); break; }
          loaiNut[s ? s.loai : 'lap'] = (loaiNut[s ? s.loai : 'lap'] || 0) + 1; bam(id);
        }
        ngay += S.ngay - n0; if (S.bac !== b0) doiBac++; if (S.tag.length > t0) doiTag++;
        if (S.dang) { ghi('quá 150 lượt', ev.id + ' bước ' + S.dang.step); G('bo')(); }
        const tt = (S.su_kien[ev.id] || {}).trang_thai; if (tt === 'xong') xong++; else if (tt === 'bo') bo++; else ghi('không kết thúc', ev.id + ' trạng thái ' + tt);
      } catch (e) { ghi('ném lỗi', ev.id + ': ' + String(e && e.message || e).slice(0, 160)); }
      if (LOI.length > l0) { ghi('console.error', ev.id + ': ' + LOI.slice(l0).join(' | ').slice(0, 160)); LOI.length = l0; }
    });
    TG.khoiPhuc(goc); document.querySelector = dq;
    y('số sự kiện chạy', chay > 0, chay); y('xong', true, xong); y('bỏ (do kẹt)', bo === 0, bo);
    for (const k in loi) y(k, false, loi[k].length + ': ' + loi[k].slice(0, 6).join(' ; '));
    y('nút đã bấm', true, JSON.stringify(loaiNut));
    const tong = T.slice(+tu || 0, den ? +den : T.length).reduce((a, e) => a + (e.ket_qua ? 1 : (e.buoc || []).length + (e.nhanh || []).reduce((x, n) => x + (n.buoc || []).length, 0)), 0);
    y('bước đã đi qua / tổng bước', qua.size > 0, qua.size + ' / ' + tong); y('trận thắng / thua', thang + thua > 0, thang + ' / ' + thua); y('ngày trôi qua (cộng)', ngay > 0, ngay); y('sự kiện đổi bạc / thêm tag', doiTag > 0, doiBac + ' / ' + doiTag);
  },
  // chiến đấu (CHIEN.danh qua battle): luật mỗi trận, tất định, thắng giảm dần theo nấc địch và độ khó, có võ công thì dùng và mạnh hơn, ngoại vật, thu liễm, yêu thú
  chien(search, i, nac) {
    napVao(search == null ? '?dd=1' : search, +i || 0); nac = +nac || 6; datNac(nac);
    const bt = G('battle'), mx = G('mx'), hoiPhuc = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tl = mx('the_luc'); S.tam = mx('tam_luc'); S.tt = {}; S.bt = 0; };
    const sai = {}, ghi = (k, v) => { (sai[k] = sai[k] || []).push(v); };
    const so = v => typeof v === 'number' && isFinite(v);
    const kiemTran = (b, nhan) => { const k = b.kq, hm = Math.round(TT.hpMaxHd());
      if (!so(k.giay) || k.giay > CHIEN.CF.tMax + 0.5) ghi('thời gian trận', nhan + ' ' + k.giay);
      for (const n of k.nhip || []) { if ((n.dmg != null && !so(n.dmg)) || !so(n.hpTa) || !so(n.hpDich)) { ghi('số hỏng trong nhịp', nhan + ' ' + JSON.stringify(n).slice(0, 120)); break; } if (n.dmg < 0 || n.hpTa < 0 || n.hpDich < 0) { ghi('số âm trong nhịp', nhan + ' ' + JSON.stringify(n).slice(0, 120)); break; } }
      if (!(S.hp >= 1 && S.hp <= hm + 1)) ghi('khí huyết sau trận ngoài [1, tối đa]', nhan + ' ' + S.hp + ' / ' + hm);
      if (!so(S.nc) || S.nc < 0) ghi('nội công sau trận', nhan + ' ' + S.nc);
      if (b.win !== !!k.win) ghi('win lệch kq.win', nhan); };
    let goc = null; const moi = j => { TG.khoiPhuc(goc); R.v = hat(j); hoiPhuc(); };
    const ti = (kho, lv, n, o) => { let w = 0; for (let j = 0; j < n; j++) { moi(j); const b = bt(kho, 'thử', Math.max(1, lv), o); kiemTran(b, kho + lv); if (b.win) w++; } return w / n; };
    // tất định
    hoiPhuc(); goc = TG.chup(); moi(0); const a = JSON.stringify(bt('vua', 'thử', nac).kq.nhip); moi(0); const b2 = JSON.stringify(bt('vua', 'thử', nac).kq.nhip);
    y('tất định (cùng R.v → cùng trận)', a === b2);
    // tay không: theo nấc địch
    const N = 30, tk = [nac - 3, nac - 1, nac, nac + 1, nac + 3].map(lv => [lv, ti('vua', lv, N)]);
    y('tay không, thắng theo nấc địch (vừa)', tk[0][1] >= tk[2][1] && tk[2][1] >= tk[4][1] && tk[0][1] > tk[4][1], tk.map(x => x[0] + ':' + Math.round(x[1] * 100) + '%').join(' '));
    const dk = ['de', 'vua', 'kho', 'rat_kho'].map(k => [k, ti(k, nac, N)]);
    y('tay không, thắng theo độ khó (cùng nấc)', dk[0][1] >= dk[3][1] && dk[0][1] > 0, dk.map(x => x[0] + ':' + Math.round(x[1] * 100) + '%').join(' '));
    // học võ công: 1 võ kĩ + công pháp + tâm pháp hợp nấc, bỏ điều kiện
    const H = window.DATA_HE.ky_nang.filter(k => k.kich_hoat !== false && (k.nac_bat_dau || 1) <= nac && (k.hieu_ung_chu_dong || []).length && k.pham !== 'than');
    const lay = l => H.filter(k => k.loai === l).sort((x, z) => (z.nac_bat_dau || 1) - (x.nac_bat_dau || 1))[0];
    const hoc = ['vo_ki', 'cong_phap', 'tam_phap'].map(lay).filter(Boolean);
    TG.khoiPhuc(goc); hoc.forEach(k => { S.kn[k.id] = { tang: 1, td: 0, ngay: S.ngay, nguon: 'thử' }; KN.van(k.id, true); });   // như đã lĩnh hội tầng 1
    goc = TG.chup(); moi(0); const bv = bt('vua', 'thử', nac), dung = [...new Set((bv.kq.nhip || []).filter(n => n.ai === 'ta').map(n => n.don))];
    y('đã học / đang vận', hoc.every(k => S.kn[k.id]) && hoc.some(k => (S.kn_van || []).includes(k.id)), hoc.map(k => k.loai + ':' + k.ten + (S.kn_van.includes(k.id) ? '' : ' (chưa vận)')).join(', '));
    const trongTran = new Set(bv.kq.ta.ky || []), dKy = new Set(bv.kq.dungKy || []), vao = hoc.filter(k => trongTran.has(k.ten)), ra = vao.filter(k => dKy.has(k.id));
    const banThan = vao.filter(k => (k.hieu_ung_chu_dong[0] || {}).muc_tieu === 'ban_than');
    y('chiêu tự thân (không tốn Thế) đang vận có ra trong trận', !banThan.length || banThan.every(k => dKy.has(k.id)), banThan.map(k => k.ten + (dKy.has(k.id) ? ' ✓' : ' ✗')).join(', ') || 'không có');
    const cps = vao.filter(k => !banThan.includes(k)), demRa = {}; for (let j = 0; j < 20; j++) { moi(j); const kq = bt('vua', 'thử', nac).kq; cps.forEach(k => { if ((kq.dungKy || []).includes(k.id)) demRa[k.id] = (demRa[k.id] || 0) + 1; }); }
    y('công pháp tốn Thế có ra trong trận (số liệu, 20 trận cùng nấc)', true, cps.map(k => k.ten + ' tốn ' + CHIEN.theTonPct(k, 1) + '% Thế: ra ở ' + (demRa[k.id] || 0) + '/20 trận').join(', ') || 'không có');
    const cv = [nac - 1, nac, nac + 1].map(lv => [lv, ti('vua', lv, N)]);
    y('có võ công thắng nhiều hơn tay không (cùng nấc)', cv[1][1] >= tk[2][1], 'có ' + cv.map(x => x[0] + ':' + Math.round(x[1] * 100) + '%').join(' ') + ' · tay không ' + nac + ':' + Math.round(tk[2][1] * 100) + '%');
    // ngoại vật
    moi(1); S.tui['Thuốc cầm máu'] = 10; S.chuan_bi = Object.assign({}, S.chuan_bi, { ngoai: ['Thuốc cầm máu'], nguong: 0.9 });
    const bn = bt('kho', 'thử', nac + 1), dv = bn.kq.dungVat.length;
    y('dùng ngoại vật khi khí huyết dưới ngưỡng, tối đa 4, trừ túi', dv >= 1 && dv <= 4 && S.tui['Thuốc cầm máu'] === 10 - dv, 'dùng ' + dv + ', túi còn ' + S.tui['Thuốc cầm máu']);
    // thu liễm
    let tl = 0, tlw = 0; for (let j = 0; j < 20; j++) { moi(j); const k = CHIEN.danh({ lv: nac - 2, kho: 'de', ten: 'thử', thuLiem: true }); kiemTran({ win: k.win, kq: k }, 'thu liễm'); if (k.win) { tlw++; if (k.thuLiem) tl++; } }
    y('thu liễm: thắng thì không lấy mạng', tlw > 0 && tl === tlw, tl + ' / ' + tlw);
    // yêu thú
    const yt = ti('vua', nac, 10, { loai: 'yeu_thu' }); y('đánh yêu thú chạy được', true, Math.round(yt * 100) + '% thắng');
    TG.khoiPhuc(goc);
    for (const k in sai) y(k, false, sai[k].length + ': ' + sai[k].slice(0, 4).join(' ; '));
    y('số trận đã kiểm', true, N * 12 + 33);
  },
  // tu hành: các mục còn ⬜ ở test_case/tu_hanh.md (A2, A5, B4, B5, C5, D4–D7, E3, E6), gọi thẳng hàm TUH như nút bấm
  tu_hanh(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const L = []; G('(() => { const o = log; globalThis.__ghiLog = []; log = function (t, c) { globalThis.__ghiLog.push(String(t)); return o.apply(this, arguments); }; })()');
    const coLog = re => globalThis.__ghiLog.some(t => re.test(t)), xoaLog = () => { globalThis.__ghiLog.length = 0; };
    const mx = G('mx'), day = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); }, thanh = n => Object.keys((TUH.CF.chang.find(x => n <= x[0]) || [])[1] || {});
    const goc = TG.chup(), veGoc = () => { TG.khoiPhuc(goc); xoaLog(); };
    const vao = n => { veGoc(); datNac(n); S.th = { tien: {}, nac: n }; day(); };
    // A2 hết tâm lực
    vao(3); { const t = thanh(3)[0], cu = S.th.tien[t] || 0; S.tam = 0; TUH.bam(t); y('A2 hết tâm lực: báo, thanh không đổi', (S.th.tien[t] || 0) === cu && coLog(/Không đủ tâm lực/), t + ' ' + cu + ' → ' + (S.th.tien[t] || 0)); }
    // A5 sang đại cảnh giới: ngộ +4; trong cùng đại thì không
    vao(4); { const n0 = TUH.ngo(); TUH.lenNac(); const n1 = TUH.ngo(); TUH.lenNac(); const n2 = TUH.ngo(); y('A5 sang đại cảnh giới: ngộ tính +4 (4 → 5), trong đại không đổi (5 → 6)', S.nac === 6 && n1 === n0 + TUH.CF.ngoDai && n2 === n1, n0 + ' → ' + n1 + ' → ' + n2); }
    // B4 ngưỡng hỏng: có đan thì mất đan, giữ tiến độ; không đan thì mất 10 %
    vao(5); { const ts = thanh(5); ts.forEach(t => { S.th.tien[t] = 60; }); const tenDan = ((DP.hangThuoc() || []).find(x => x.sao) || {}).ten;
      S.tui[tenDan] = 1; const coDan = DP.danCo().length > 0; TUH.miniGame(false);
      y('B4 hỏng có đan: mất đan, không mất tiến độ', coDan && !(S.tui[tenDan] > 0) && ts.every(t => S.th.tien[t] === 60), (coDan ? tenDan : 'không tìm được đan') + ', thanh ' + ts.map(t => S.th.tien[t]).join('/'));
      day(); TUH.miniGame(false); y('B4b hỏng không đan: mất 10 % ở thanh đang dừng', ts.every(t => S.th.tien[t] === 50), ts.map(t => S.th.tien[t]).join('/')); }
    // B5 hỏng ở thanh Mạch: có thể tắc nghẽn; tắc thì bấm Mạch tiến một nửa
    { let tac = false, lan = 0; for (let j = 0; j < 12 && !tac; j++) { vao(8); R.v = hat(j); thanh(8).forEach(t => { S.th.tien[t] = 60; }); TUH.miniGame(false); lan++; tac = !!(S.tac_nghen && S.tac_nghen.ngay > 0); }
      y('B5 hỏng ở thanh Mạch có lúc tắc nghẽn', tac, 'sau ' + lan + ' lần thử');
      const buoc = tacNghen => { vao(8); S.th.tien['Mạch'] = 10; if (tacNghen) S.tac_nghen = { ngay: 30 }; else delete S.tac_nghen; TUH.bam('Mạch'); return S.th.tien['Mạch'] - 10; };
      const b0 = buoc(false), b1 = buoc(true); y('B5b tắc nghẽn: thanh Mạch tiến một nửa', b0 > 0 && Math.abs(b1 - b0 / 2) < 0.6, b0 + ' / ' + b1); }
    // C5 lưu nạp giữa lúc mài: giữ phần đã mài
    vao(5); { const t = thanh(5)[0]; S.th.mai = { [t]: 1.7 }; LUU.save('1'); S.th.mai[t] = 0; LUU.load('1'); y('C5 lưu nạp giữ phần đã mài', S.th.mai && S.th.mai[t] === 1.7, JSON.stringify(S.th.mai)); }
    // D4 / D5 vật tăng căn cốt: đúng dải thì +3, khác dải thì không dùng được
    vao(3); { const d = TUH.CF.dai[0], khac = TUH.CF.dai[1].vat, tc0 = TUH.tuChat('can_bi'); S.tui[khac] = 1; delete S.tui[d.vat]; TUH.tayCot('can_bi');
      y('D5 vật căn cốt của dải khác: không dùng được', TUH.tuChat('can_bi') === tc0 && S.tui[khac] === 1, khac + ' ở nấc 3, căn cốt ' + tc0 + ' → ' + TUH.tuChat('can_bi'));
      S.tui[d.vat] = 1; const them = TUH.conHanMuc('can_bi'); TUH.tayCot('can_bi'); y('D4 vật căn cốt đúng dải: +hạn mức còn lại (≤ 3)', TUH.tuChat('can_bi') === tc0 + them && them > 0 && them <= 3 && !(S.tui[d.vat] > 0), tc0 + ' → ' + TUH.tuChat('can_bi') + ' (còn hạn mức ' + them + ')'); }
    // D6 vật ngộ tính: +5, mỗi loại một lần, trần 100
    vao(3); { const v = TUH.CF.ngoVat, n0 = TUH.ngo(); S.tui[v[0]] = 2; TUH.anNgo(v[0]); const n1 = TUH.ngo(); TUH.anNgo(v[0]); const n2 = TUH.ngo();
      S.ngo = 98; S.tui[v[1]] = 1; TUH.anNgo(v[1]); const n3 = TUH.ngo();
      y('D6 vật ngộ tính: +5, lần hai vô ích (giữ vật), trần 100', n1 === n0 + 5 && n2 === n1 && S.tui[v[0]] === 1 && n3 === 100, n0 + ' → ' + n1 + ' → ' + n2 + '; 98 → ' + n3); }
    // D7 vật đã quá dải: chỉ bồi bổ VIT / END
    vao(8); { const v = TUH.CF.vat['Da thịt'][0]; S.tui[v] = 1; S.cs.VIT = S.cs.END = Math.round(CS.F(8) * 80) / 100; const q = TUH.vatQuaDai().includes(v), vit = S.cs.VIT, end = S.cs.END; TUH.boiBo(v);   // dưới ngưỡng (đầy ngưỡng thì bồi bổ không thêm gì)
      y('D7 vật quá dải: nằm trong «quá dải», dùng thì tăng VIT / END', q && S.cs.VIT > vit + 0.05 && S.cs.END > end + 0.05 && !(S.tui[v] > 0), v + ': VIT ' + vit + ' → ' + S.cs.VIT + ', END ' + end + ' → ' + S.cs.END); }
    // E3 phá quan hỏng không đan: bị thương; E6 đại viên mãn: chỉ số +10 %
    vao(4); { const tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap'); S.kn[tp.id] = { tang: 1, td: 0 };
      const atk0 = NV.chiSo().tan_cong; thanh(4).forEach(t => { S.th.tien[t] = 100; }); const atk1 = NV.chiSo().tan_cong;
      y('E6 đại viên mãn (đầy thanh ở nấc phá quan): chỉ số ×' + TUH.CF.daiVienMan, Math.abs(atk1 / atk0 - TUH.CF.daiVienMan) < 0.01, (atk1 / atk0).toFixed(3));
      DP.danCo().forEach(x => { delete S.tui[x.ten]; }); S.thuong = []; let lan = 0; while (!(S.th.hong > 0) && lan++ < 3) TUH.phaQuan(false);
      y('E3 phá quan hỏng, không đan: bị thương', S.th.hong > 0 && TT.cur() && TT.bac() >= 0, 'hỏng ' + (S.th.hong || 0) + ' lần sau ' + lan + ' lần bấm, thương ' + JSON.stringify(TT.cur()));
      TUH.phaQuan(true); y('E3b phá quan đạt: bán bộ, thanh phá quan 20 %', S.th.banBo && S.th.tien[TUH.CF.quan[4].thanh] === TUH.CF.banBo, JSON.stringify(S.th.tien)); }
    veGoc();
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
