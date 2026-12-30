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
    const vao = n => { veGoc(); datNac(n); delete S.dauVan; S.th = { tien: {}, nac: n }; day(); };
    // A2 hết tâm lực (thanh vận công: Nội khí ở Nội Tức)
    vao(5); { TUH.hut(); const t = 'Nội khí', cu = S.th.tien[t] || 0; S.tam = 0; TUH.bam(t); y('A2 hết tâm lực: báo, thanh không đổi', (S.th.tien[t] || 0) === cu && coLog(/Không đủ tâm lực/), t + ' ' + cu + ' → ' + (S.th.tien[t] || 0)); }
    // A3 thanh luyện thân không ngồi vận công mà lên được
    vao(3); { TUH.hut(); const t = 'Da thịt', cu = S.th.tien[t] || 0; TUH.bam(t); y('A3 thanh luyện thân: «Tu luyện» không đẩy được', (S.th.tien[t] || 0) === cu && S.tam === mx('tam_luc') && coLog(/không ngồi vận công/), cu + ' → ' + (S.th.tien[t] || 0)); }
    // A4 sức đi theo thanh: 0 → đầy thanh (0,6) → bán bộ (0,8)
    vao(2); { const tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap'); S.kn[tp.id] = { tang: 1, td: 0 }; const q = TUH.CF.quan[4].thanh, hp = () => NV.gocTa().khi_huyet, g = n => NV.goc(n).khi_huyet;
      const dat = (a, b) => { S.nac = 2; S.th = { dai: 2, tien: {}, moc: 0 }; thanh(2).forEach(x => { S.th.tien[x] = a; }); S.th.tien[q] = b; return (hp() - g(2)) / (g(5) - g(2)); };
      const h0 = dat(0, 0), h1 = dat(50, 0), h2 = dat(100, 0), h3 = dat(100, 100);
      y('A4 sức theo tiến trình: 0 / 0,3 / 0,6 / 0,8 đường tới dải sau', Math.abs(h0) < 0.01 && Math.abs(h1 - 0.3) < 0.02 && Math.abs(h2 - 0.6) < 0.02 && Math.abs(h3 - 0.8) < 0.02, [h0, h1, h2, h3].map(x => x.toFixed(3)).join(' / ')); }
    // A5 đột phá: sang dải sau, ngộ tính +4, thanh về trống
    vao(4); { const n0 = TUH.ngo(); TUH.lenNac(); const n1 = TUH.ngo(), a = S.nac; TUH.lenNac(); y('A5 đột phá sang dải sau (4 → 5 → 8), ngộ tính +4 mỗi lần, thanh mới trống', a === 5 && S.nac === 8 && n1 === n0 + TUH.CF.ngoDai && TUH.ngo() === n1 + TUH.CF.ngoDai && Object.keys(S.th.tien).length === 0, n0 + ' → ' + n1 + ' → ' + TUH.ngo() + ', nấc ' + S.nac); }
    // A6 đẩy thanh: đúng thanh của việc, đánh nhau chia cho mọi thanh thường
    vao(3); { TUH.hut(); thanh(3).forEach(x => { S.th.tien[x] = 10; }); const a = TUH.them(3, ['Gân cốt']), b = TUH.them(3, '*'); y('A6 việc đẩy đúng thanh; đánh nhau chia cho mọi thanh thường', Object.keys(a).join() === 'Gân cốt' && Object.keys(b).length === thanh(3).length, JSON.stringify(a) + ' / ' + JSON.stringify(b)); }
    // A7 Thông Mạch luyện lần lượt
    vao(8); { TUH.hut(); thanh(8).forEach(x => { S.th.tien[x] = 0; }); const a = TUH.them(5, thanh(8).slice(1)); y('A7 Thông Mạch: thanh sau chờ thanh trước', !Object.keys(a).length && TUH.chuaToi(thanh(8)[1]) && !TUH.chuaToi(thanh(8)[0]), JSON.stringify(a)); }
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
    // D7 vật đã quá dải: đẩy các thanh thường
    vao(8); { const v = TUH.CF.vat['Da thịt'][0][0]; S.tui[v] = 1; TUH.hut(); thanh(8).forEach(x => { S.th.tien[x] = 10; }); const q = TUH.vatQuaDai().includes(v); TUH.boiBo(v);
      y('D7 vật quá dải: nằm trong «quá dải», dùng thì thanh thường tiến', q && thanh(8).some(x => S.th.tien[x] > 10) && !(S.tui[v] > 0), v + ': ' + thanh(8).map(x => S.th.tien[x]).join('/')); }
    // E đột phá: cần đầy thanh + tâm pháp + bán bộ đầy
    vao(4); { const q = TUH.CF.quan[4].thanh, tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap'); Object.keys(S.kn).forEach(k => { if ((KN.get(k) || {}).loai === 'tam_phap') delete S.kn[k]; });
      TUH.hut(); thanh(4).forEach(x => { S.th.tien[x] = 100; }); const chua = !TUH.trang().ds.includes(q); S.kn[tp.id] = { tang: 1, td: 0 }; const mo = TUH.trang().ds.includes(q) && !TUH.sanSang();
      y('E1 bán bộ chỉ mở khi đầy thanh và đã học tâm pháp', chua && mo, 'chưa học: ' + chua + ', học rồi: ' + mo);
      S.th.tien[q] = 49; const a = TUH.trang().banBo; S.th.tien[q] = 50; y('E2 bán bộ tính từ 50 %', !a && TUH.trang().banBo, a + ' → ' + TUH.trang().banBo);
      S.th.tien[q] = 100; DP.danCo().forEach(x => { delete S.tui[x.ten]; }); S.thuong = []; let lan = 0; while (!(S.th.hong > 0) && lan++ < 3) TUH.phaQuan(false);
      y('E3 đột phá hỏng, không đan: bị thương, giữ bán bộ', S.th.hong > 0 && TT.cur() && TT.bac() >= 0 && S.nac <= 4 && S.th.tien[q] === 100, 'hỏng ' + (S.th.hong || 0) + ' lần, nấc ' + S.nac);
      day(); S.thuong = []; TUH.phaQuan(true); y('E4 đột phá đạt: lên Nội Tức, thanh mới trống', S.nac === 5 && !Object.keys(S.th.tien).length, 'nấc ' + S.nac);
      const npc = { id: 3, nac: 5 }, d5 = TUH.dtNpc(npc), d1 = TUH.dtNpc({ id: 3, nac: 1 }); y('E5 NPC đã qua dải được đặc tính như người chơi', Object.keys(d1).length === 0 && d5.tan_cong > 1 && d5.phong_ngu > 1 && TUH.heNpc(npc) > 1, JSON.stringify(d5)); }
    veGoc();
  },
  // người chơi với NPC: trò chuyện / tặng / nhờ (G1), kết nghĩa / bái sư / đạo lữ / thỉnh giáo / xin bạc (G2), hộ vệ (G12), góp vốn (F8)
  npc_ng(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    G('(() => { const o = log; globalThis.__ghiLog = []; log = function (t, c) { globalThis.__ghiLog.push(String(t)); return o.apply(this, arguments); }; })()');
    const act = (p, a) => window.npcAct(p.id, a), song = p => p && !p.vo && !p.chet && p.node !== '__chet__';
    y('gắn sau khi nạp: nhân mạch và dịch dung bọc TQ, số lời hẹn của hen_nc vào HEN', /qhR/.test(TQ.phanBoi.toString()) && /che\(\)/.test(TQ.oan.toString()) && HEN.CF.trong.hen === 2 && HEN.CF.trong.hen_gap === 6 && !window.CHO_TQ && !window.CHO_HEN);
    const goc = TG.chup(), veGoc = () => { TG.khoiPhuc(goc); globalThis.__ghiLog.length = 0; S.bac = 5000; S.dang = null; };
    const oDay = () => NPCS.filter(p => song(p) && p.node === S.node);
    // G1 trò chuyện: hảo cảm lên, quen dần lên tầng; tặng tốn bạc; nhờ chữa khi bị thương; ân phai mỗi tháng
    veGoc(); { const p = oDay().find(x => x.th < 10) || oDay()[0]; p.hc = 0; p.tq = null; const t0 = TQ.tq(p); let lan = 0;
      let ngay = 0; while (TQ.tq(p) < 1 && lan < 60) { act(p, lan % 2 ? 'chuyen' : 'chao'); lan++; }
      const hcTran = () => Math.round(p.hc); while (ngay < 40) { p.node = S.node; act(p, 'chuyen'); act(p, 'qua'); lan += 2; if (TQ.tq(p) >= 2) break; ngayQua(1); S.bac = 5000; S.dang = null; ngay++; }
      y('G1 trò chuyện + tặng quà qua nhiều ngày: quen mặt rồi thành bạn', TQ.tq(p) >= 2, `tầng ${t0} → ${TQ.tq(p)} sau ${lan} lần trong ${ngay + 1} ngày, hảo cảm ${hcTran()}, độ quen ${window.TCG ? TCG.doQuen(p) : '-'}`);
      ngayQua(1); S.bac = 5000; S.dang = null; p.node = S.node;
      const b0 = S.bac, h0 = p.hc; act(p, 'qua'); y('G1 tặng quà: trừ bạc, hảo cảm tăng', S.bac < b0 && p.hc > h0, `bạc −${b0 - S.bac}, hảo cảm ${Math.round(h0)} → ${Math.round(p.hc)}`);
      S.thuong = [{ bac: 'bi_thuong', het: S.ngay + 30 }]; p.hc = Math.max(p.hc, 40); act(p, 'nho'); y('G1 nhờ chữa khi bị thương (người thân thiện)', !S.thuong.length, S.npcMsg.replace(/<[^>]+>/g, '').slice(0, 80));
      p.an = 30; TQ.ngay(); y('G1 ân phai mỗi tháng ' + TQ.CF.phai, p.an === 30 - TQ.CF.phai, p.an); }
    // G2 nhân mạch
    veGoc(); { const p = oDay().find(x => x.th < 10) || oDay()[0]; p.hc = 40; p.tq = 1;
      const r1 = NM.ket(p, 'ket_nghia'); y('G2 kết nghĩa chưa đủ hảo cảm / tầng: từ chối, nêu lý do', /Chưa được/.test(r1) && !p.qhR, r1.slice(0, 90));
      p.hc = 75; p.tq = 2; const b0 = S.bac, r2 = NM.ket(p, 'ket_nghia'); y('G2 kết nghĩa đủ điều kiện: thành huynh đệ, tầng 4, trừ lễ', p.qhR === 'ket_nghia' && p.tq === 4 && S.bac < b0, `lễ ${b0 - S.bac} bạc`);
      y('G2 kết nghĩa lần hai cùng người: từ chối', /đã là/.test(NM.ket(p, 'ket_nghia')));
      // xin bạc: đủ → hỏi lại ngay bị từ chối → sau 5 ngày cho ít → sau 15 ngày cho đủ
      p.bac = 100000; const D = NM.dinh(p), x0 = S.bac; NM.xin(p); const lan1 = S.bac - x0; const hc1 = p.hc; NM.xin(p); const lan2 = S.bac - x0 - lan1;
      S.ngay += 5; const x2 = S.bac; NM.xin(p); const lan3 = S.bac - x2; S.ngay += 15; const x3 = S.bac; NM.xin(p); const lan4 = S.bac - x3;
      y('G2 xin bạc: đủ mức định → hỏi lại ngay bị từ chối → 5 ngày sau cho một nửa → 15 ngày sau cho đủ', D > 0 && lan1 === D && lan2 === 0 && p.hc < hc1 && lan3 === Math.max(1, Math.floor(D * 0.5)) && lan4 === D, `mức ${D}: ${lan1} / ${lan2} / ${lan3} / ${lan4}`);
      // phản bội: mất quan hệ
      TQ.phanBoi(p, p.hc, 'thử'); y('G2 phản bội: mất quan hệ kết nghĩa', !p.qhR, JSON.stringify({ tq: p.tq, oan: p.oan })); }
    veGoc(); { const thay = NPCS.find(x => song(x) && KN.laThay(x) && dai(x.nac || 1) > dai(S.nac)); const thay2 = thay && NPCS.find(x => x !== thay && song(x) && KN.laThay(x) && dai(x.nac || 1) > dai(S.nac));
      if (!thay) y('G2 bái sư: tìm thầy', false, 'không có NPC làm thầy được');
      else { thay.node = S.node; thay.hc = 55; const r = NM.ket(thay, 'bai_su'); y('G2 bái sư: hơn một đại cảnh giới, là thầy, hảo cảm ≥ 50 → nhận', thay.qhR === 'su_phu' && S.nm.su === thay.id, r.slice(0, 80));
        if (thay2) { thay2.node = S.node; thay2.hc = 60; y('G2 bái sư người thứ hai: từ chối (đã có sư phụ)', /đã có sư phụ/.test(NM.ket(thay2, 'bai_su'))); }
        const t1 = NM.thinhGiao(thay), t2 = NM.thinhGiao(thay); y('G2 thỉnh giáo: lần đầu được, lần hai trong 30 ngày bị hẹn lại', !/không phải|dặn/.test(t1) && /dặn/.test(t2), t1.slice(0, 60) + ' | ' + t2.slice(0, 50)); } }
    veGoc(); { const ds = oDay().filter(x => x.th < 10); const a = ds[0], b = ds[1]; a.hc = b.hc = 75;
      const lyDL = NM.dk(a, 'dao_lu'); if (lyDL.some(x => /mị lực/.test(x))) y('G2 đạo lữ: cần mị lực', true, lyDL.join('; '));
      else { NM.ket(a, 'dao_lu'); y('G2 đạo lữ: kết được', a.qhR === 'dao_lu', JSON.stringify(NM.dk(b, 'dao_lu'))); } }
    // G12 hộ vệ
    veGoc(); { const ung = NPCS.filter(x => song(x) && HV.duoc(x, 'cong')), an = NPCS.filter(x => song(x) && HV.duoc(x, 'an'));
      const p = ung[0], q = an.find(x => x !== p), r = ung.find(x => x !== p && x !== q);
      if (!p || !q) y('G12 hộ vệ: tìm người nhận', false, ung.length + ' / ' + an.length);
      else { const b0 = S.bac, g = HV.gia(p, 'cong'), pb = p.bac || 0; const m1 = HV.thue(p, 'cong');
        y('G12 thuê hộ vệ đi cùng: trừ tháng đầu, người đó đứng cạnh', S.hv.cong.id === p.id && S.bac === b0 - g && p.bac === pb + g && p.node === S.node, m1.slice(0, 60) + ' · ' + g + ' bạc');
        y('G12 thuê thêm người đi cùng: từ chối (tối đa một)', r ? /đã có/.test(HV.thue(r, 'cong')) && S.hv.cong.id === p.id : true, r ? '' : 'không có người thứ ba');
        HV.thue(q, 'an'); y('G12 thuê hộ vệ ẩn cùng lúc', S.hv.an && S.hv.an.id === q.id);
        // bị gây sự: hộ vệ đi cùng mạnh hơn kẻ gây sự thì đỡ / làm kẻ đó rút
        p.nac = Math.max(p.nac, 12); let doThay = 0; for (let j = 0; j < 20; j++) { R.v = hat(j); S.hp = G('mx')('khi_huyet'); const kq = window.gaySu('vua', 'kẻ gây sự', 3); if (kq.ho_ve) doThay++; }
        y('G12 bị gây sự, hộ vệ mạnh đứng cạnh: hộ vệ đỡ thay phần lớn số lần', doThay >= 15, doThay + '/20 lần');
        const pb2 = p.bac, qb2 = q.bac; S.bac = 100000; const THI = G('THI'), tt = THI.thang; THI.thang = () => {}; sauThang(1); THI.thang = tt; /* không để hộ vệ tiêu lương ngay vào việc 1.4 */ y('G12 mỗi tháng trả lương cả hai', p.bac > pb2 && q.bac > qb2 && S.hv.cong && S.hv.an, `+${p.bac - pb2} / +${q.bac - qb2}`);
        S.bac = 0; globalThis.__ghiLog.length = 0; TH.thangQua(true);
        y('G12 hết bạc trả: hộ vệ thôi việc, báo trong nhật ký', !(S.hv || {}).cong && globalThis.__ghiLog.some(t => /thôi làm hộ vệ: bạn không đủ bạc/.test(t)), JSON.stringify(S.hv)); } }
    // F8 góp vốn
    veGoc(); { const nut = DATA.ban_do.nut.map(n => n.id).find(n => { S.node = n; return VON.keo().length > 0; });
      if (!nut) y('F8 góp vốn: tìm nơi có kèo', false, 'không nút nào có kèo');
      else { S.node = nut; const ks = VON.keo(), x = ks[0], b0 = S.bac, gia = VON.giaMuc(0), tl0 = window.STL ? STL.so(x.k).bac : 0, hc0 = (S.qh[x.k] || {}).hc || 0;
        y('F8 góp vốn: trừ bạc, vào quỹ thế lực, thêm hảo cảm, kèo không hiện lại', VON.gop(x.id, 0) && S.bac === b0 - gia && (!window.STL || STL.so(x.k).bac === tl0 + gia) && S.qh[x.k].hc === hc0 + VON.CF.hc && !VON.keo().some(k => k.id === x.id), `${x.loai} ${gia} bạc, ${ks.length} kèo ở ${nut}`);
        S.bac = 3; y('F8 thiếu bạc: từ chối', ks[1] ? !VON.gop(ks[1].id, 1) : true); S.bac = 5000;
        const dem0 = JSON.stringify(VON.dem); sauThang(14); y('F8 qua 14 tháng: kèo kết thúc (về / bị cướp / chia lời / sập)', !(S.von || []).length && JSON.stringify(VON.dem) !== dem0, JSON.stringify(VON.dem)); } }
    veGoc();
  },
  // người chơi qua cổng (H7): lần đầu khai báo + phí, lần sau qua thẳng, thành viên qua thẳng, thù / truy nã bị chặn, hối lộ, lẻn (cần ẩn thân), chặn ra, tấn công
  cong(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    G('(() => { const o = log; globalThis.__ghiLog = []; log = function (t, c) { globalThis.__ghiLog.push(String(t)); return o.apply(this, arguments); }; })()');
    const goc = TG.chup(), veGoc = () => { TG.khoiPhuc(goc); globalThis.__ghiLog.length = 0; S.bac = 5000; S.dang = null; S.cong = null; S.cc_qua = {}; };
    const nut = DATA.ban_do.nut.map(n => n.id).find(n => { const g = CC.congNut(n); return g && g.k && g.L.phi && Object.keys(ADJ[n] || {}).length; });
    if (!nut) { y('tìm nút có cổng', false); return; }
    const g = CC.congNut(nut), tu = Object.keys(ADJ[nut])[0], toi = () => { S.node = nut; S.dd = 'hub'; return CC.toiNut(tu); }, co = id => CC.cach().find(x => x.t.id === id);
    const thu = v => { S.qh[g.k] = Object.assign(S.qh[g.k] || { hc: 0 }, { th: v }); };
    // lần đầu
    veGoc(); y('lần đầu tới: bị dừng ngoài cổng (lần đầu)', toi() && CC.lyDo(g, 'vao').includes('lan_dau'), nut + ' ' + g.d.ten);
    { const b0 = S.bac, m = co('khai_bao'); CC.lam('khai_bao'); y('khai báo: nộp phí, vào được, ghi sổ', m && !m.off && !S.cong && S.bac < b0 && S.da_qua[g.key], m && m.sub); }
    CC.roi(); S.node = tu; y('rời rồi tới lại: qua thẳng', !toi() && !S.cong);
    veGoc(); S.thanh_vien[g.k] = 1; y('thành viên thế lực chủ cổng: qua thẳng lần đầu', !toi() && !S.cong);
    // thù
    veGoc(); (S.da_qua = S.da_qua || {})[g.key] = 1; thu(CC.CF.thuTh + 1); y('thù hận ≥ ' + CC.CF.thuTh + ': bị chặn', toi() && CC.lyDo(g, 'vao').includes('thu_han'));
    { const kb = co('khai_bao'), hl = co('hoi_lo'), ln = co('lan'); y('bị chặn vì thù: không khai báo được, có hối lộ, lẻn cần ẩn thân', !kb && hl && ln && /ẩn thân/.test(ln.off), [kb ? 'khai báo' : '', hl && hl.sub, ln && ln.off].join(' · '));
      const b0 = S.bac, th0 = S.qh[g.k].th, goiY = /dễ nói chuyện/.test(hl.sub); CC.lam('hoi_lo'); const qua = !S.cong;
      y('hối lộ: gợi ý «dễ nói chuyện» / «cứng» khớp kết quả', goiY === qua, (goiY ? 'dễ' : 'cứng') + ' → ' + (qua ? 'qua' : 'hô hoán'));
      y('hối lộ: hoặc nhận bạc cho qua, hoặc đút túi nửa rồi hô hoán (thù tăng)', qua ? S.bac < b0 : (S.bac === b0 - Math.round((b0 - S.bac) || 0) && S.qh[g.k].th > th0), qua ? 'cho qua, −' + (b0 - S.bac) : 'hô hoán, −' + (b0 - S.bac) + ', thù ' + th0 + ' → ' + S.qh[g.k].th);
      if (S.cong) y('hối lộ lần hai cùng tháng: khoá', /đã thử/.test((co('hoi_lo') || {}).off || ''), (co('hoi_lo') || {}).off); }
    // lẻn khi ẩn thân
    { let qua = 0, bat = 0, tl = ''; for (let j = 0; j < 12; j++) { veGoc(); (S.da_qua = S.da_qua || {})[g.key] = 1; thu(CC.CF.thuTh + 1); S.tag.push('an_than'); R.v = hat(j); S.ngay += j * 3; toi(); const m = co('lan'); if (!m || m.off) { y('lẻn khi ẩn thân: mở', false, m && m.off); break; } tl = m.sub; CC.lam('lan'); if (!S.cong) qua++; else bat++; }
      y('lẻn khi ẩn thân: chạy được 12 lần ở 12 ngày khác nhau (số liệu: qua / lộ so với tỉ lệ hiện)', qua + bat === 12, 'qua ' + qua + ' / lộ ' + bat + ' (tỉ lệ hiện: ' + tl + ')'); }
    // truy nã ở cổng quan: hối lộ hỏng thì có thể bị bắt
    veGoc(); (S.da_qua = S.da_qua || {})[g.key] = 1; thu(CC.CF.truyTh + 5); y('truy nã: bị chặn (lý do truy nã)', toi() && CC.lyDo(g, 'vao').includes('truy_na'));
    // chặn ra
    veGoc(); S.node = nut; S.dd = 'hub'; (S.da_qua = S.da_qua || {})[g.key] = 1; thu(CC.CF.thuTh + 1); y('đang ở trong, có thù: ra khỏi nút bị chặn ở lối ra', CC.chanRa(tu) && S.cong && S.cong.huong === 'ra');
    // tấn công: người mạnh (nấc 12, gác nấc 4 đến 8) thì thắng, qua cổng, thế lực ghi truy
    veGoc(); datNac(12); (S.da_qua = S.da_qua || {})[g.key] = 1; thu(CC.CF.thuTh + 1); toi(); { const ng = CC.gac(g); if (!ng.ao) ng.nac = Math.min(ng.nac, 4);   /* người gác có thể là cán bộ mạnh ngang */ const th0 = S.qh[g.k].th; S.hp = G('mx')('khi_huyet'); const m = co('tan_cong'); CC.lam('tan_cong');
      y('tấn công cổng (nấc 12): thắng, qua cổng, thù tăng, thế lực ghi truy', m && !m.off && !S.cong && !S.chet && S.qh[g.k].th > th0 && (S.cc_truy || {})[g.k], `thù ${th0} → ${S.qh[g.k].th}, truy ${JSON.stringify(S.cc_truy)}`); }
    // thua ở cổng quan (nấc 2): bị bắt giam một tháng (ghi lại chuyện xảy ra trong lúc giam)
    veGoc(); (S.da_qua = S.da_qua || {})[g.key] = 1; thu(CC.CF.thuTh + 1); toi(); { S.hp = G('mx')('khi_huyet'); globalThis.__ghiLog.length = 0; CC.lam('tan_cong');
      const bat = globalThis.__ghiLog.some(t => /bị trói giải/.test(t)), tim = globalThis.__ghiLog.filter(t => /tìm tới bạn/.test(t)).length, tran = globalThis.__ghiLog.filter(t => /^Trận với/.test(t)).length;
      const man = globalThis.__ghiLog.some(t => /Mãn hạn giam/.test(t));
      y('thua ở cổng quan (nấc 2): bị giam một tháng; trong lúc giam không ai tìm tới, không trận nào ngoài trận ở cổng; mãn hạn thì thả', bat && tim === 0 && tran <= 1 && man && !S.chet && S.giam_den == null, `${tim} lần có người tìm tới, ${tran} trận, ${S.chet ? 'CHẾT trong lúc giam' : man ? 'mãn hạn, được thả' : 'chưa thả'}`);
      // ra tù rồi thì người tìm tới như cũ (đợi tối đa 60 ngày)
      globalThis.__ghiLog.length = 0; S.thuong = []; S.hp = G('mx')('khi_huyet'); let ngay = 0; while (ngay < 60 && !globalThis.__ghiLog.some(t => /tìm tới/.test(t))) { ngayQua(1); if (S.ay && window.AY && AY.giai) AY.giai((S.ay.opts || []).some(o => o.id === 'chay') ? 'chay' : 'tu_choi'); ngay++; }
      y('ra tù: lại có người tìm tới như thường', globalThis.__ghiLog.some(t => /tìm tới/.test(t)), 'sau ' + ngay + ' ngày'); }
    veGoc();
  },
  // đợt 0.3 (KE-HOACH-CODE-EA.md): các logic trước đây chưa có ca nào chạm tới
  // Đợt 0.8: nhân vật trong mô phỏng tự lo thân (mp_song.js) + hảo cảm khu vực cộng thật
  // 1.1 (the_gioi/165 C0, 159 D0): bộ cờ, bộ dịch, không còn nút chết
  dot11(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const lay = o => t => (t in o ? o[t] : false), tinh = (bt, o) => CO.dich(bt).f(lay(o));
    y('dịch: ưu tiên ! > so sánh > && > ||, ngoặc', tinh('yen || giau && hon_loan', { yen: true }) === true && tinh('(yen || giau) && hon_loan', { yen: true }) === false && tinh('!yen && giau', { giau: true }) === true);
    y('dịch: số và nhân chia', tinh('bac >= gia_phong / 4', { bac: 5, gia_phong: 20 }) === true && tinh('bac >= gia_phong / 4', { bac: 4, gia_phong: 20 }) === false && tinh('bac < 2 * 3', { bac: 5 }) === true);
    y('dịch: so pha sự kiện, cờ có mã', tinh('su_kien:DH-03 == ghi_danh', { 'su_kien:DH-03': 'ghi_danh' }) === true && tinh('su_kien:DH-03 != ghi_danh', { 'su_kien:DH-03': 'xong' }) === true && tinh('ghet:C3-01', { 'ghet:C3-01': true }) === true);
    const sai = ['co_la', 'ghet:', 'ghet', 'yen &&', '(yen', 'yen giau', 'alert(1)', 'yen; giau', '', 'la:1']; y('dịch: viết sai hoặc cờ lạ thì báo lỗi', sai.every(x => CO.loi(x)), sai.filter(x => !CO.loi(x)).join(' | '));
    const N = Object.keys(NODE), DAN = N.filter(n => DS.xem(n)), truoc = JSON.stringify(S), B = Object.fromEntries(N.map(n => [n, CO.bang(n)]));
    CO.quen(); const B2 = Object.fromEntries(N.map(n => [n, CO.bang(n)]));
    y('tính cờ chỉ đọc, không đổi thế giới; tính lại ra y hệt', JSON.stringify(S) === truoc && JSON.stringify(B) === JSON.stringify(B2));
    const loan = v => ['yen', 'bat_on', 'hon_loan'].filter(t => v.includes(t));
    const dung = n => { const s = DS.xem(n), a = loan(B[n]); return s.an > 65 ? a.join() === 'yen' : s.an < 25 ? a.join() === 'hon_loan' : s.an < 45 ? a.join() === 'bat_on' : !a.length; };
    y('cờ an ninh khớp số thật ở mọi nơi có dân', DAN.length > 0 && DAN.every(dung), DAN.filter(n => !dung(n)).join() || DAN.length + ' nơi');
    y('cờ địa lý khớp dữ liệu nút', N.every(n => ((NODE[n].moi_truong || []).every(m => B[n].includes(CO.DIA[m])) && (NODE[n].dia_hinh || []).every(x => B[n].includes(x.loai)))), N.filter(n => (NODE[n].moi_truong || []).some(m => !CO.DIA[m])).join());
    y('mỗi nơi đúng một mùa', N.every(n => ['xuan', 'ha', 'thu', 'dong'].filter(t => B[n].includes(t)).length === 1));
    if (DAN.length) {
      const n = DAN[0], t = DS.tao(), m = TG.chup(); t[n].an = 10; CO.quen(); const a = CO.xet('hon_loan && !yen', { nut: n }); TG.khoiPhuc(m); const b = DS.xem(n).an;
      y('an ninh tụt thì cờ đổi; khôi phục thế giới thì cờ về theo', a === true && CO.co('hon_loan', { nut: n }) === b < 25, b);
      const s9 = S.lt2; S.lt2 = JSON.parse(JSON.stringify(S.lt2 || { kho: {}, cau: {} })); [...new Set(N.map(x => NODE[x].quoc_gia).filter(q => q && q !== 'vo_chu'))].forEach(q => { LT.kho(q).luong = 0; }); CO.quen(); y('kho lương cạn → đói kém', DAN.every(x => CO.co('doi_kem', { nut: x }))); S.lt2 = s9; CO.quen();
    }
    const b9 = S.bac; S.bac = 0; const tt0 = CO.co('tung_tung'); S.bac = 1e6; y('cờ người: túng thiếu theo bạc, số bạc so được', tt0 === true && CO.co('tung_tung') === false && CO.xet('bac >= 1000 && !tung_tung') === true); S.bac = b9;
    y('cờ chưa có hệ thì tắt; đăng ký nguồn thì bật', CO.co('thue_nang') === false && (CO.nguon('thue_nang', () => true), CO.co('thue_nang')) === true); delete CO._them.thue_nang;
    // dọn nút chết
    const K = new Set(DD_ACT.map(a => a.k)), nc = Object.values(NOI_CANH.mau).flatMap(m => m.co_ban.concat(m.bo_sung)), hd = nc.flatMap(x => x.hanh_dong);
    y('không còn hành động giả', !DD_ACT.some(a => /^x_/.test(a.k) || /Chưa có tác dụng/.test(a.tip || '')) && !(HD_DD.hd || []).length);
    y('mọi việc trong nội cảnh trỏ tới hành động thật; không nơi nào rỗng', hd.every(a => K.has(a.ref)) && nc.every(x => x.hanh_dong.length), hd.filter(a => !K.has(a.ref)).map(a => a.ten + '>' + a.ref).join(', ') || nc.length + ' nơi, ' + hd.length + ' việc');
    // nơi trống với người ngoài; trong đó bao nhiêu nơi người của thế lực đó có việc, và có gì ngoài nút chung «Việc trong môn» (ddTL lùi về thế lực đầu của nút)
    const n0 = S.node, d0 = S.dd, tv0 = S.thanh_vien, loai = {}; let tong = 0, trong = 0, chiTlc = 0, coKhac = 0, han = 0;
    N.filter(n => DATA.dia_diem[n]).forEach(n => { S.node = n; DATA.dia_diem[n].dia_diem.forEach(d => {
      S.dd = d.id; tong++; const ds = () => DD_ACT.filter(a => { try { return a.ok(d); } catch (e) { return false; } }).map(a => a.k);
      if (ds().length) return; trong++; const l = d.id.replace(/:.*/, ':'); loai[l] = (loai[l] || 0) + 1;
      const k = ddTL(d); S.thanh_vien = k ? { [k]: true } : {}; const v = ds(); S.thanh_vien = tv0; if (!v.length) han++; else if (v.every(x => x === 'tlc')) chiTlc++; else coKhac++;
    }); }); S.node = n0; S.dd = d0;
    y('đếm nơi trống (báo số, lấp ở 1.2)', trong === chiTlc + coKhac + han, `${trong}/${tong} trống với người ngoài; người trong môn: ${coKhac} nơi có việc riêng, ${chiTlc} nơi chỉ có nút chung «Việc trong môn», ${han} nơi vẫn trống ${JSON.stringify(loai)}`);
    if (process.env.BANG) DAN.forEach(n => { const s = DS.xem(n); process.stderr.write(`${NODE[n].ten} | an ${Math.round(s.an)} pt ${Math.round(s.pt)} | ${B[n].join(' ')}\n`); });
  },
  // Pháp bảo đợt P0, P1 (the_gioi/184 §5, ca K1): rèn / luyện tất định; 52 công thức món bị động đúng dữ liệu, món chờ hệ trận mới thì ẩn
  // cảnh thử cho người dùng (demo/canh_thu.js, demo/thu.html): cảnh nào cũng dựng được, đúng tình huống, lưu / nạp rồi vẫn đúng, chơi tiếp một tháng không lỗi
  canh_thu(search) {
    napVao(search == null ? '?dd=1' : search, 0); vm.runInThisContext(fs.readFileSync(path.join(__dirname, '../../demo/canh_thu.js'), 'utf8'), { filename: 'canh_thu.js' }); const C = window.CANH;
    y('mã cảnh không trùng, cảnh nào cũng có việc cần làm và mong đợi', new Set(C.DS.map(c => c.ma)).size === C.DS.length && C.DS.every(c => /^\w+$/.test(c.ma) && c.nhom && c.ten && c.lam.length && c.mong.length), C.DS.length + ' cảnh');
    for (const c of C.DS) { const n0 = LOI.length; let a = false, b = false, d = ''; try { a = C.dung(c.ma); LUU.save('auto'); LUU.load('auto'); b = !!c.kiem(); THT.dong(); if (S.tht) delete S.tht.dang; S.dang = null; TH.thangQua(true); } catch (e) { d = String(e.stack || e).slice(0, 300); } y('cảnh ' + c.ma + ': dựng đúng, nạp lại đúng, chơi tiếp được', a && b && !d && LOI.length === n0, [a, b, d].join(' ')); }
  },
  dot65(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const CTC = window.CTC, H = window.DATA_HE, RNG = window.RNG, doc = t => JSON.parse(fs.readFileSync(path.join(__dirname, '../../the_gioi/du_lieu/' + t + '.json'), 'utf8'));
    const CT = H.cong_thuc, moi = CT.filter(c => c.an_toi_p2), NLI = {}; H.nguyen_lieu.forEach(n => NLI[n.id] = n);
    const PB = H.phap_bao, bd = PB.loai.filter(x => x.kieu === 'bi_dong'), kich = PB.loai.filter(x => x.kieu === 'kich');
    y('13 loại bị động, 6 món kích, 52 công thức mới', bd.length === 13 && kich.length === 6 && moi.length === 52, [bd.length, kich.length, moi.length].join(' / '));
    y('mỗi loại bị động đủ bốn dải 2–5', bd.every(x => moi.filter(c => c.pb === x.ma).map(c => c.dai).sort().join() === '2,3,4,5'));
    y('mỗi món kích ứng với bốn công thức đã có', kich.every(x => CT.filter(c => !c.an_toi_p2 && c.loai === 'phap_bao' && c.ten.startsWith(x.ten + ' (')).length === 4));
    const tatCa = CT.map(c => c.id).concat(doc('cong_thuc_them_yeu_thu').cong_thuc.map(c => c.id)), ten = CT.map(c => c.ten).concat(H.nguyen_lieu.map(n => n.ten));
    y('không trùng mã công thức, không trùng tên', new Set(tatCa).size === tatCa.length && new Set(ten).size === ten.length);
    const sai = moi.filter(c => { const L = [c.nguyen_lieu_chinh].concat(c.nguyen_lieu_phu).map(x => NLI[x]); return L.some(n => !n || n.dai !== c.dai) || new Set(L).size !== 3 || L[0].nhom !== 'khoang'; });
    y('nguyên liệu có thật, đúng dải, chính là khoáng, ba món khác nhau', !sai.length, sai.map(c => c.id).join());
    const nguon = new Set(doc('tai_nguyen_phan_bo').diem.flatMap(p => p.tai_nguyen.map(t => t.id)));
    y('nguyên liệu nào cũng có điểm khai trên bản đồ', moi.every(c => [c.nguyen_lieu_chinh].concat(c.nguyen_lieu_phu).every(x => nguon.has(x))));
    y('87 công thức đã duyệt giữ nguyên', JSON.stringify(doc('cong_thuc').cong_thuc) === JSON.stringify(CT.filter(c => !c.an_toi_p2 && doc('cong_thuc').cong_thuc.some(x => x.id === c.id))));
    const pbo = doc('cong_thuc_phan_bo_phap_bao').cong_thuc;
    y('phân bố 52 món mới: món nào không giữ cho sự kiện cũng có nơi chế', pbo.length === 52 && moi.every(c => pbo.some(x => x.id === c.id)) && pbo.every(x => x.lop === 'su_kien' || x.so_nut > 0));
    y('chữ theo khoá khớp tên món', PB.loai.every(x => { const m = x.ma.slice(3).toLowerCase(); return window.LOI.t('pb.' + m + '.ten') === x.ten && window.LOI.t('pb.' + m + '.mo_ta') === x.mo_ta; }));

    // ---- nơi rèn, nơi mua công thức ----
    sauThang(1); S.ay = null; S.dang = null; S.nac = 5; S.bac = 1e7;
    let loRen = null; const banRen = new Set(), tiem = [];
    for (const n of Object.keys(NODE)) { if (!DATA.dia_diem[n]) continue; S.node = n; for (const d of DATA.dia_diem[n].dia_diem) { S.dd = d.id; const l = CTC.lo(d); if (!loRen && l && l.nghe === 'ren' && !(window.KTE && (KTE.chan(d) || KTE.ddCH(d)))) loRen = [n, d.id]; if (CTC.shopNghe(d) === 'ren') { tiem.push([n, d]); CTC.hangCT(d).forEach(c => banRen.add(c.id)); } } }
    y('có lò rèn và tiệm rèn để thử', !!loRen && tiem.length > 0 && banRen.size > 0, tiem.length + ' tiệm'); if (!loRen) return;
    const bay = moi.filter(c => banRen.has(c.id)), cho = PB.loai.filter(x => x.cho_tran).map(x => x.ma);
    y('tiệm rèn bày 11 công thức món mới dải 2, bỏ hai món chờ hệ trận mới; công thức cũ vẫn bán', bay.length === 11 && bay.every(c => c.dai === 2 && !cho.includes(c.pb)) && banRen.has('CT-R036') && !banRen.has('CT-R060'), bay.length);
    S.node = loRen[0]; S.dd = loRen[1];
    const donTui = () => { S.tui = {}; S.tuiMau = {}; };   // túi khởi đầu nhỏ, dọn cho đủ chỗ nguyên liệu
    const TEN = id => NLI[id].ten, sanSang = (c, mau) => { S.ct = S.ct || {}; S.ct[c.id] = true; S.tc.ren_duc = c.tu_chat_nghe_toi_thieu + 5; S.tam = G('mx')('tam_luc'); S.bac = 1e7; const can = (t, n, m) => { const co = m ? (HTR.bk(t)[m] || 0) : (S.tui[t] || 0); if (co < n) G('themVat')(t, n - co, m || 'trang'); }; can(TEN(c.nguyen_lieu_chinh), 500, mau); c.nguyen_lieu_phu.forEach(x => can(TEN(x), 500)); };
    const ren = (c, mau) => { sanSang(c, mau); const a = Object.assign({}, HTR.bk(c.ten)), ok = CTC.lam(c.id, mau), b = HTR.bk(c.ten), ra = HTR.MAUS.find(m => (b[m] || 0) > (a[m] || 0)); if (ra) G('themVat')(c.ten, -(b[ra] - (a[ra] || 0)), ra); return ok ? 'thành ' + ra : 'hỏng'; };
    NV.dam(); donTui(); const moiHt = moi.find(c => c.pb === 'PB-KH' && c.dai === 2);
    { const moiAn = moi.find(c => c.pb === cho[0] && c.dai === 2); sanSang(moiAn, 'xanh'); const lyDo = CTC.chan(moiAn, CTC.lo(DATA.dia_diem[loRen[0]].dia_diem.find(d => d.id === loRen[1])), 'xanh'); y('món chờ hệ trận mới: biết công thức cũng chưa rèn được, báo rõ lý do', lyDo.includes(window.LOI.t('pb.chua_mo')) && ren(moiAn, 'xanh') === 'hỏng' && !(S.ctMe && S.ctMe.c[moiAn.id + '|xanh']), lyDo.join('; ')); delete S.ct[moiAn.id]; y('… và không mua được công thức', !CTC.muaCT(moiAn.id));
      const d = tiem.find(([n, d]) => { S.node = n; S.dd = d.id; return CTC.hangCT(d).some(c => c.id === moiHt.id) && !(window.KTE && (KTE.chan(d) || KTE.ddCH(d))); }); if (d) { S.node = d[0]; S.dd = d[1].id; } const mua = CTC.muaCT(moiHt.id); S.node = loRen[0]; S.dd = loRen[1]; const kq = ren(moiHt, 'xanh'); y('món đeo được: mua công thức, rèn được', mua && /^(thành|hỏng)/.test(kq) && S.ctMe.c[moiHt.id + '|xanh'] === 1, kq); }

    // ---- K1: tất định ----
    const A = CT.find(c => c.id === 'CT-R036'), B = CT.find(c => c.loai === 'vu_khi' && c.dai === 1);
    donTui(); sanSang(A, 'xanh'); sanSang(A, 'trang'); sanSang(B, 'trang'); const m0 = TG.chup(), th0 = TH.idx();
    const dayA = () => { const L = []; for (let k = 0; k < 24; k++) L.push(ren(A, 'xanh')); return L; };
    const d1 = dayA(); TG.khoiPhuc(m0); const d2 = dayA(); TG.khoiPhuc(m0);
    y('nạp lại rồi rèn lại: cùng thành / hỏng, cùng màu', d1.join() === d2.join(), d1.slice(0, 6).join(', '));
    y('rèn nhiều mẻ trong một tháng: mỗi mẻ một kết quả riêng', TH.idx() === th0 && new Set(d1).size >= 2 && new Set(d1.map((x, k) => CTC.gieo(A.id, 'xanh', k + 1)[0])).size > 1 && new Set(Array.from({ length: 24 }, (_, k) => CTC.gieo(A.id, 'xanh', k + 1)[0])).size === 24, [...new Set(d1)].join(', '));
    let lech = 0; for (let k = 0; k < 12; k++) { TG.khoiPhuc(m0); for (let j = 0; j < k; j++) ren(A, 'xanh'); const s = TG.chup(), a1 = ren(A, 'xanh'); TG.khoiPhuc(s); for (let j = 0; j <= k; j++) G('rnd')(); ren(B, 'trang'); ren(A, 'trang'); if (TH.idx() !== th0 || ren(A, 'xanh') !== a1) lech++; }
    y('làm việc khác có số ngẫu nhiên, rèn món khác, rèn giai khác trước: mẻ vẫn ra như cũ', !lech, 'lệch ' + lech + '/12');
    TG.khoiPhuc(m0); ren(A, 'xanh'); LUU.save('1'); const e1 = ren(A, 'xanh'), e2 = ren(A, 'xanh'); const nap = LUU.load('1'); S.node = loRen[0]; S.dd = loRen[1]; const f1 = ren(A, 'xanh'), f2 = ren(A, 'xanh');
    y('lưu ván, nạp lại: bộ đếm mẻ đi theo bản lưu', nap && e1 === f1 && e2 === f2 && S.ctMe.c[A.id + '|xanh'] === 3, [e1, e2, f1, f2].join(', '));
    { let n = 0; const N = 6000; for (let k = 1; k <= N; k++) if (CTC.gieo(A.id, 'xanh', k)[0] < 0.7) n++; y('tỉ lệ thành không đổi (mốc 70 %)', Math.abs(n / N - 0.7) < 0.02, (n / N * 100).toFixed(1) + ' %'); }
    { const u = CTC.gieo(A.id, 'xanh', 1)[0]; RNG.lech = 1; RNG.hatLech = 12345; const v = CTC.gieo(A.id, 'xanh', 1)[0]; RNG.lech = 0; RNG.hatLech = 0; y('mô phỏng (lệch) ra số khác, ván thật giữ nguyên', v !== u && CTC.gieo(A.id, 'xanh', 1)[0] === u); }
  },
  // 1.2 (the_gioi/165 C1, 159 D1): hành động theo dữ liệu, không nơi nào trống, mỗi môn đổi sách được, tiệm rèn bán binh khí
  dot12(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom(); const mx = G('mx'), dd1 = /dd=1/.test(search == null ? '?dd=1' : search);
    const N = Object.keys(NODE).filter(n => DATA.dia_diem[n]), m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.cong = null; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); HDC.f = null; }, loiLog = () => { const x = S.log[0]; return String((x && x.t) || x || ''); }; lai(); SHU.tgx(); STL.so && NODE && Object.keys(DATA.thu_the_luc).slice(0, 1); G('nghi')(1); S.dang = null; S.ay = null; if (window.LAO) { const q = NPCS.filter(p => !p.vo && !p.chet && !p.bcoc && !/^quan/.test(p.tp || '')).slice(0, 3), nl = N.filter(n => LAO.noi(n)); q.forEach((p, j) => { p.node = nl[j]; p.giam = S.ngay + 90; }); } /* việc nhà lao cần có người bị giam */ const m1 = TG.chup(); Object.assign(m0, m1);
    const den = (n, id) => { S.node = n; S.dd = id; return DATA.dia_diem[n].dia_diem.find(d => d.id === id); }, tim = f => { for (const n of N) { const d = DATA.dia_diem[n].dia_diem.find(d => f(d, n)); if (d) return [n, d]; } return null; };
    const trong = [], tenRong = []; let tong = 0, moi = 0; N.forEach(n => DATA.dia_diem[n].dia_diem.forEach(d => { S.node = n; S.dd = d.id; tong++; const v = ddActs(d); if (d.tang == null && !v.some(a => a.k !== 'tlc') && !(window.OCH && DD_ACT.some(a => a.okGoc && a.okGoc(d)))) /* 193: hái, đào, leo núi chỉ làm ở ô ngoài nơi */ trong.push(n + ':' + d.id); if (v.some(a => /^hd_/.test(a.k))) moi++; if (v.some(a => !a.label)) tenRong.push(d.id); }));
    y('không nơi nào trống với người ngoài', !trong.length, trong.slice(0, 8).join(' ') || `${tong} nơi, ${moi} nơi có việc khai báo bằng dữ liệu`); y('mọi việc đều có tên', !tenRong.length, tenRong.slice(0, 5).join());
    // mọi hành động dữ liệu chạy được ở mọi nơi có nó: không ném lỗi, có lời báo hoặc bảng chọn; bảng nào cũng bấm được
    const hong = [], cam = [], bam = {}, k0 = DD_ACT.filter(a => /^hd_/.test(a.k)); let lan = 0;
    k0.forEach(a => { let n1 = 0; N.forEach(n => DATA.dia_diem[n].dia_diem.forEach(d => { S.node = n; S.dd = d.id; if (n1 >= 12 || !a.ok(d)) return; n1++; for (const vao of [false, true]) { lai(); S.node = n; S.dd = d.id; S.bac = 1e5; if (vao) { const k = HDC.chu(d); if (k) { S.thanh_vien = { [k]: true }; S.ch = { [k]: 500 }; } } const l0 = S.log.length; try { a.run(d); lan++; if (!HDC.f && S.log.length === l0) cam.push(a.k + '@' + d.id); if (HDC.f) { const b = HDC.f(); if (!b.ds.length && !b.rong) cam.push(a.k + '@' + d.id + ' bảng rỗng'); const j = b.ds.findIndex(m => m.run && !m.off); if (j >= 0) { HDC.chon(j); bam[a.k] = (bam[a.k] || 0) + 1; } } } catch (e) { hong.push(a.k + '@' + n + ':' + d.id + ' ' + e.message); } } })); if (!n1 && dd1 && !/xuong_ben|nghi_gieng|cai_trang|phuc_vu_dich/.test(a.k) && !HD_DD.moi.find(x => 'hd_' + x.id === a.k).noi.includes('hub') /* việc phố chính, cần truy nã: ca dot14 */) cam.push(a.k + ' không có nơi nào'); });
    y('chạy thử mọi hành động dữ liệu: không lỗi, luôn có phản hồi', !hong.length && !cam.length, hong.concat(cam).slice(0, 5).join(' | ') || `${lan} lượt, bấm trong bảng ${JSON.stringify(bam)}`);
    // khoá có lý do; nhánh tên theo cờ
    lai(); { const [n, d] = tim(d => d.id === 'tran_truyen_tong'), a = DD_ACT.find(a => a.k === 'hd_truyen_tong'); den(n, d.id); const o0 = TH.off(a, d); TT.nang('thử'); const o1 = TH.off(a, d); y('điều kiện sai thì khoá kèm lý do', o0 === '' && /thương thế/.test(o1), o1); }
    lai(); { const [n, d] = tim(d => d.id === 'cong') || tim(d => HDC && DD_ACT.find(a => a.k === 'hd_qua_cong').ok(d)); den(n, d.id); const a = DD_ACT.find(a => a.k === 'hd_qua_cong'), t0 = a.label(d); CO.nguon('truy_na', () => true); const t1 = a.label(d); delete CO._them.truy_na; y('một ý định, nhiều nhánh: tên đổi theo cờ', t0 !== t1 && /truy nã/.test(t1), t0 + ' → ' + t1); }
    // truyền tống
    lai(); { const T = HDC.tt.nut, a = T.find(n => HDC.tt.off({ bac: 1e9, nac: 1 }, n, T.find(x => x !== n)) === ''), b = T.find(n => n !== a), canh = JSON.stringify(ADJ), tay = JSON.stringify(DG.TAY), phi = DG.phi; den(a, 'tran_truyen_tong'); S.bac = 1e6; S.thanh_vien = {}; const g = HDC.tt.gia(S, a, b), c0 = HDC.tt.con(a), k = g.k, kho0 = STL.so(k) && STL.so(k).bac;
      const d1 = HDC.tt.di(b); y('truyền tống: tới nơi, mất một suất, bạc vào ngân khố chủ trận', d1 && S.node === b && HDC.tt.con(a) === c0 - 1 && S.bac <= 1e6 - g.bac && (kho0 == null || STL.so(k).bac === kho0 + g.bac), `${NODE[a].ten} → ${NODE[b].ten}, ${g.bac} bạc`);
      y('… bản đồ đường không bị đổi', JSON.stringify(ADJ) === canh && JSON.stringify(DG.TAY) === tay && DG.phi === phi);
      S.cong = null; S.dang = null; let l = 0; while (l < 20) { S.node = a; S.cong = null; S.dang = null; S.ay = null; if (!HDC.tt.di(b)) break; l++; } y('… hết suất trong tháng thì thôi, sang tháng có lại', l === c0 - 1 && HDC.tt.con(a) === 0 && (S.ngay += 30, HDC.tt.con(a) === HDC.CF.ttSuat), l + ' lượt');
      lai(); S.node = a; S.bac = 0; S.thanh_vien = {}; y('… thiếu bạc thì không đi được', !HDC.tt.di(b) && S.node === a, loiLog()); if (k) { S.thanh_vien = { [k]: true }; S.ch = { [k]: 1e4 }; const x = HDC.tt.gia(S, a, b), ok = HDC.tt.di(b); y('… người trong môn trả cống hiến, không mất bạc', ok && x.diem > 0 && S.ch[k] === 1e4 - x.diem && S.bac === 0, x.diem); }
      // NPC cân nhắc: giàu và đường xa thì dùng, đường gần thì không
      lai(); const p = NPCS.find(p => !p.vo && !p.chet); let dung = 0, xet = 0; p.bac = 1e6; for (const x of T) for (const den1 of N) { xet++; if (HDC.tt.npc(p, x, den1)) dung++; } p.bac = 0; p.diemCH = 0; const ngheo = T.some(x => N.some(z => HDC.tt.npc(p, x, z))); y('NPC đi xa tự cân nhắc trận: có tiền thì có lúc dùng, hết tiền thì không', dung > 0 && dung < xet && !ngheo, `${dung}/${xet}`);
      let thu = null; p.bac = 1e6; for (const x of T) { for (const z of N) { const c = HDC.tt.npc(p, x, z); if (c) { thu = [x, c]; break; } } if (thu) break; } const [x, c] = thu; p.node = x; p.ttDi = c.to; const b0 = p.bac, s0 = HDC.tt.con(x), qua = CC.npcDi(p, c.to); y('… NPC qua trận thì trả tiền, mất suất chung với người chơi', qua && (p.bac < b0 && HDC.tt.con(x) === s0 - 1), `${b0 - p.bac} bạc`); }
    // bái kiến
    lai(); { const p = NPCS.find(q => !q.vo && !q.chet && q.k && TLQY.thuLinh(q.k) === q && HDC.xetTiep), d = p && { id: 'thu', the_luc: p.k }; if (p) { S.node = p.node; p.th = 0; S.nac = 3; p.nac = 9; p.hc = 0; S.qh[p.k] = { hc: 0, th: 0 }; const la = HDC.xetTiep(p, p.k, 10).diem; p.hc = 60; const than = HDC.xetTiep(p, p.k, 10).diem; p.th = 80; const thu = HDC.xetTiep(p, p.k, 10).diem; p.th = 0; p.hc = 60; S.bac = 1e4; y('bái kiến: người đứng đầu nể người thân hơn người lạ, ghét kẻ thù', than > la && than > thu, [la, than, thu].map(x => x.toFixed(1)).join(' / '));
      const h0 = S.qh[p.k].hc, b0 = S.bac; HDC.VIEC.bai_kien(d); y('… được tiếp: mất lễ, hảo cảm tăng, mở trò chuyện', S.bac < b0 && S.qh[p.k].hc === h0 + 1 && S.npc === p.id, loiLog()); p.hc = -80; p.th = 100; const b1 = S.bac; HDC.VIEC.bai_kien(d); y('… bị từ chối: giữ nguyên bạc, có lý do', S.bac === b1 && /không tiếp/.test(loiLog()), loiLog()); } }
    // kho
    lai(); { const k = Object.keys(S.tgx.tl).find(k => S.tgx.tl[k].bac > 0), t = Object.keys(DATA.nguyen_lieu).filter(x => /^khoang\|1/.test(x)).map(x => DATA.nguyen_lieu[x][0])[0]; S.thanh_vien = { [k]: true }; S.ch = { [k]: 0 }; S.tui[t] = 200; const v0 = (S.tgx.tl[k].kho || {})[1] || 0, c = HDC.nop(k, t); y('kho: nộp thì kho tăng đúng giá trị, được cống hiến', c > 0 && S.ch[k] === c && !S.tui[t] && Math.abs(S.tgx.tl[k].kho[1] - v0 - 200 * KTE.giaVat(t)) < 1e-6, `200 ${t} = +${c}`);
      S.ch[k] = 0; S.hdc_le = {}; for (let j = 0; j < 200; j++) { S.tui[t] = 1; HDC.nop(k, t); } y('… nộp lẻ từng món không được nhiều hơn nộp cả đống', Math.abs(S.ch[k] - c) <= 1, `${S.ch[k]} / ${c}`);
      S.ch[k] = 500; S.tgx.tl[k].kho = { 1: 1e5, 2: 1e5, 3: 1e5, 4: 1e5 }; const h = HDC.hangKho(k)[0], n0 = S.tui[h] || 0; y('kho: đổi cống hiến lấy nguyên liệu', HDC.linh(k, h) && S.tui[h] === n0 + 1 && S.ch[k] < 500, h); S.ch[k] = 0; y('… không đủ cống hiến thì không lĩnh được', !HDC.linh(k, h)); S.ch[k] = 0; S.hdc_le = {}; S.tui[t] = 10; const c2 = HDC.nop(k, t), g2 = TLV.diem(S.nac, KTE.giaVat(t) * 10); y('… nộp rồi lĩnh lại chính món đó thì lỗ, không cày được', c2 <= g2, `${c2} / ${g2}`); }
    // nhà dân
    lai(); { const p = NPCS.find(p => !p.vo && !p.chet && TLC.capNpc(p) > TLC.CF.coChuc && (p.nha == null || p.nha === p.node)); S.node = p.node; NPCS.forEach(q => { q.hc = 0; }); p.hc = 90; p.th = 0; const co = HDC.nguoiNha().includes(p), t0 = S.tam; p.hc = 20; p.tq = 3; const a = HDC.tham(p), h1 = p.hc, b = HDC.tham(p); y('nhà dân: thăm người quen tốn tinh lực, mỗi tháng một lần', co && a && !b && h1 > 20 && S.tam < t0, `20 → ${h1}`); const an0 = p.an || 0; HDC.giup(p); y('… giúp việc thì họ mang ơn', p.hc > h1 && (p.an || 0) > an0, `ơn ${an0} → ${p.an}`); lai(); p.hc = 95; S.node = p.node; const ng = S.ngay, d1 = CN.xet(p, 'chu_cho_o', { aff: 95, khoa: 1 }).diem, d2 = CN.xet(p, 'chu_cho_o', { aff: 12, khoa: 1 }).diem; HDC.nguNho(p); y('… ngủ nhờ: chủ nhà tự cân nhắc, thân thì dễ hơn', d1 > d2 && (S.ngay > ng) === (HDC.dem.ngu > 0 && S.ngay > ng), `${d1.toFixed(1)} / ${d2.toFixed(1)}`); }
    // nhà lao
    lai(); { const [n] = tim(d => /nha_lao|chieu_nguc/.test(d.id)) || []; if (n) { const p = NPCS.find(p => !p.vo && !p.chet); p.node = n; p.giam = S.ngay + 90; S.node = n; HDC.VIEC.xem_giam(); y('nhà lao: thấy đúng người đang bị giam', HDC.f().ds.some(m => m.ten === p.ten)); } }
    // đổi sách: thế lực nào có sách và có văn phòng thì trong đó có chỗ xem bí tịch bản môn
    lai(); { const mon = [...new Set(Object.values(KN.BY).map(x => x.the_luc).filter(Boolean))], vp = {}; N.forEach(n => DATA.dia_diem[n].dia_diem.forEach(d => { if (/^vp:/.test(d.id)) (vp[d.the_luc || d.id.slice(3)] = vp[d.the_luc || d.id.slice(3)] || []).push([n, d]); })); const co = mon.filter(k => vp[k]), thieu = co.filter(k => { const m = MAU(k); return !m || !m.co_ban.concat(m.bo_sung).some(x => x.hien !== 'an' && x.hanh_dong.some(a => a.ref === 'cpc')); });
      function MAU(k) { const t = DATA.thu_the_luc[k]; let m = NOI_CANH.linh_vuc[t.linh_vuc]; if (t.linh_vuc === 'kiem_dao_phai' && NOI_CANH.vo_quan_tang.includes(t.tang)) m = 'vo_quan'; return NOI_CANH.mau[m]; }
      y('mỗi môn có sách và có văn phòng đều có chỗ đổi sách', co.length > 10 && !thieu.length, thieu.join() || `${co.length}/${mon.length} môn`);
      const hut = []; let dung = 0; co.forEach(k => { const r = vp[k].map(([n, d]) => { lai(); S.node = n; S.dd = d.id; S.thanh_vien = { [k]: true }; S.nac = 18; S.qh[k] = { hc: 0, th: 0 }; return BT1.chuNoi(d) !== k ? 'không nhận ra chủ' : KN.hang().some(x => x.the_luc === k) ? '' : 'không có sách'; }); if (r.includes('')) dung++; else hut.push(k + ' ' + r[0] + ' (sách từ nấc ' + Math.min(...Object.values(KN.BY).filter(x => x.the_luc === k).map(x => x.nac_bat_dau || 1)) + ', nơi ' + vp[k].map(x => NODE[x[0]].tier).join() + ')'); }); y('… đứng ở văn phòng môn mình thì thấy sách bản môn', !hut.length, hut.length + ' môn: ' + hut.slice(0, 12).join(' | ') + ' · được ' + dung); }
    // binh khí
    lai(); { const ren = []; N.forEach(n => DATA.dia_diem[n].dia_diem.forEach(d => { S.node = n; S.dd = d.id; if (DD_ACT.find(a => a.k === 'mua_vk').ok(d)) ren.push([n, d]); })); const r = ren.find(([n, d]) => { S.node = n; S.dd = d.id; S.nac = 5; return !KTE.chan(d) && !KTE.ddCH(d); }); y('tiệm rèn bán binh khí', ren.length > 0 && !!r, ren.length + ' nơi; người nấc 1 mua được ở ' + (S.nac = 1, ren.filter(([n, d]) => { S.node = n; S.dd = d.id; return !KTE.chan(d) && !KTE.ddCH(d); }).map(([n]) => NODE[n].ten).slice(0, 8).join(', '))); if (r) { den(r[0], r[1].id); S.nac = 5; S.bac = 0; const L = CTC.hangVk(r[1]), t = L.find(c => c.dai === 1).ten; y('… hết bạc thì không mua được', !CTC.muaVk(t, r[1]) && !S.tui[t], loiLog()); S.bac = 1e5; const g = CTC.gia(t, 'trang'); const ok = CTC.muaVk(t, r[1]); y('… mua được, trừ đúng giá, vào túi', ok && S.bac === 1e5 - g && S.tui[t] === 1, `${L.length} món, ${t} ${g} bạc, trừ ${1e5 - S.bac}, túi ${S.tui[t]} ${loiLog()}`); y('… không mua được món tiệm không bán', !CTC.muaVk('Kim Cang Kiếm', r[1])); } }
    if (dd1) y('19 nơi có bản sắc, đúng nơi có dân', Object.keys(HD_DD.ban_sac).length === 19 && Object.keys(HD_DD.ban_sac).every(n => NODE[n] && DS.xem(n)));
    lai(); y('xếp thứ tự: việc nào cũng có ưu tiên và nhóm việc', DD_ACT.every(a => HD_DD.uu[a.k] && HD_DD.viec[a.k]), DD_ACT.filter(a => !HD_DD.uu[a.k]).map(a => a.k).join());
  },
  dot08(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const m0 = TG.chup(), mx = G('mx'), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.mp_ngay = null; S.mp_bao = null; S.khi_van = 80; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); };
    const tile = (hid, id) => { let n = 0; S.x_tag = {}; for (let j = 0; j < 200; j++) if (SH.chonViec({ h: SH.HUONG.find(h => h.id === hid) }).id === id) n++; return n / 200; };
    lai(); S.bac = 0; const t0 = tile('tu_luyen', 'lam_thue'); S.bac = 1e6; const t1 = tile('tu_luyen', 'lam_thue'); y('hết bạc thì phần lớn đi làm; dư bạc thì gần như không', t0 > 0.5 && t1 < 0.1, `${t0} / ${t1}`);
    lai(); S.bac = 40; const b0 = S.bac, r1 = MP.chay('lam_thue', { im: true }); y('hướng làm thuê: có thêm bạc, thực tại chỉ mất phí', r1.sau.bac > r1.truoc.bac && S.bac === b0 - r1.phi.bac, `${r1.truoc.bac} → ${r1.sau.bac}`);
    // kẹt bình cảnh
    const ket = () => { lai(); const t = TUH.trang(); t.ds.forEach(x => t.tien[x] = Math.min(TUH.binhCanh(x), t.nguong - 1)); S.th.mg = true; TUH.trang().ds.forEach(x => S.th.tien[x] = TUH.binhCanh(x)); };
    const D = SH.HUONG.find(h => h.id === 'dot_pha'); ket(); S.bac = 1e6; y('kẹt bình cảnh: nhận ra, và việc phá bình cảnh tự chen vào', MPS.ket().tat && tile('tu_luyen', 'dot_pha') > 0.5, JSON.stringify(MPS.ket()));
    const tong = () => Object.values(S.th.tien).reduce((a, b) => a + b, 0); let s0 = tong(); const c1 = D.ngay(); y('… đủ tiền: mua vật luyện hoá, thanh vượt bình cảnh', /mua .*luyện hoá/.test(c1) && tong() > s0 + 3 && S.bac < 1e6, c1);
    ket(); S.bac = 0; s0 = TUH.binhCanh(MPS.ket().ds[0]); const c2 = D.ngay(); y('… hết tiền: ngồi mài, bình cảnh nới ra', /ngồi mài/.test(c2) && Object.values(S.th.mai || {}).some(v => v > 0) && S.bac === 0, c2);
    // nấc 4: thanh đầy, bài phá quan đòi một tâm pháp
    { const den = () => { lai(); S.nac = 4; S.bac = 1e6; S.cs && Object.keys(S.cs).forEach(k => S.cs[k] = 1e4); S.th = { tien: {}, nac: 4, moc: 0, mg: true }; TUH.trang().ds.forEach(x => S.th.tien[x] = 100); S.kn = {}; S.kn_van = []; };
      den(); const noi = Object.keys(NODE).filter(n => DATA.dia_diem[n]).find(n => { S.node = n; const c = MPS.loCp(); return c && c.loai === 'mua'; }), k0 = MPS.ket().thieuCp, b9 = S.bac, c3 = noi ? D.ngay() : '', gia = b9 - S.bac; let lan = 0; while (noi && !TUH.duDieuKien() && lan < 40) { S.tam = mx('tam_luc'); D.ngay(); lan++; } y('phá quan đòi tâm pháp: tới nơi có bán thì tự mua rồi ngồi lĩnh hội', gia > 0 && lan > 0 && !!k0 && !!noi && TUH.duDieuKien(), `${k0}; ${noi}; ${c3}; ${lan} lượt lĩnh hội`);
      if (noi) { S.bac = 0; S.kn = {}; S.kn_hoc = {}; y('… thiếu bạc thì biết là đang thiếu tiền', MPS.loCp().loai === 'thieu_bac' && !D.coViec()); }
      den(); const trong = Object.keys(NODE).filter(n => DATA.dia_diem[n]).find(n => { S.node = n; return !MPS.loCp(); }); S.mp_nho = null; const n0 = S.log.length; SH.boi('tu_luyen'); SH.boi('tu_luyen'); y('… nơi không bán thì báo cáo nói rõ, một lần', !trong || S.log.filter(x => /không có chỗ học/.test(x.t)).length === 1, trong); }
    lai(); y('… không kẹt thì không có việc phá bình cảnh', tile('tu_luyen', 'dot_pha') === 0);
    // tự quyết theo tính cách
    const T = G('TOAN'), ds = T.filter(e => (e.ket_qua || {}).lua_chon && e.ket_qua.lua_chon.length > 1), all = ds.map(e => [e.id, e.ket_qua.lua_chon]); const di = e => { (e.buoc || []).forEach(b => { const o = (b.yeu_cau || {}).lua_chon; if (o && o.length > 1) all.push([e.id + (b.so || b.id), o]); }); (e.nhanh || []).forEach(di); }; T.forEach(di); let hong = 0, ac = 0, thien = 0, doi = 0; const tan = o => [].concat(o.thuong || []).some(t => t.loai === 'dau_an' && DATA.cuc_tinh[t.ma] === 'tan_nhan');
    for (const [id, o] of all) { const k = w => { S.tag_w = w; return MPS.canOps(o, id); }, a = k({ ta_ac: 1, am_hiem: 0.45 }), n = k({ nhan_tu: 1, chinh_truc: 0.45 }); if (!(a.i >= 0 && a.i < o.length) || a.ban.some(b => !isFinite(b.diem))) hong++; if (a.i !== n.i) doi++; if (o.some(tan)) { if (tan(o[a.i])) ac++; if (tan(o[n.i])) thien++; } }
    y('mọi sự kiện có lựa chọn đều cân được', all.length > 200 && !hong, `${all.length} chỗ chọn, hỏng ${hong}`); y('kẻ ác chọn lối tàn nhẫn nhiều hơn người nhân từ', ac > thien * 1.3, `${ac} so với ${thien}; khác nhau ở ${doi} chỗ`);
    const e = ds[0], dat = tc => { lai(); S.bac = 500; S.mp_tc = tc; S.dang = { id: e.id, step: '__lap', qh_gan: [], tien_do: 0 }; };
    dat(false); const a = MP.chay('su_kien', { im: true }); y('tắt: vẫn dừng hỏi như cũ', a.cho && a.cho.loai === 'lua_chon' && a.so_ngay === 0, a.dung);
    S.mp_tc = true; const tt = MP.tiep(0, { im: true }); y('… chọn rồi bật tự quyết giữa chừng: nghe tiếp, không dừng hỏi nữa', !tt.err && !tt.cho && tt.chon[0] === 0, tt.dung);
    const chay = () => { dat(true); const m = S.mp_dem; const r = MP.chay('su_kien', { im: true }); S.mp_dem = m; return r; }, b = chay(), c = chay(), chu = r => r.ds.flatMap(d => d.dong || []).map(d => d.t).join('\n');
    y('bật: không dừng hỏi, báo cáo ghi lối đã chọn', !b.cho && /tự chọn «/.test(chu(b)), (chu(b).match(/.*tự chọn.*/) || [])[0]); y('bật: chạy lại ra đúng như cũ', chu(b) === chu(c) && b.sau.bac === c.sau.bac);
    // hảo cảm khu vực
    lai(); const p = NPCS.find(x => x && x.id > 0 && !x.vo && !x.chet), q = NPCS.find(x => x && x.id > 0 && !x.vo && !x.chet && x.node !== p.node), cung = NPCS.find(x => x && !x.vo && !x.chet && x.node === p.node && x !== p); S.node = p.node; S.tag = S.tag.filter(x => x !== 'an_than'); p.hc = 0; q.hc = 0; if (cung) cung.hc = 40;
    const kv = () => G('ap')({ loai: 'hao_cam', diem: 3 }, { loai: 'khong_lap_lai' }); kv(); y('hảo cảm khu vực: người ở đó +3, nơi khác không đổi', p.hc === 3 && q.hc === 0, `${p.hc} / ${q.hc}`); for (let j = 0; j < 9; j++) kv(); y('… chỉ tới mức thân thiện, không kéo tụt người đã thân', p.hc === 10 && (!cung || cung.hc === 40), p.hc);
    p.hc = 0; S.tag.push('an_than'); kv(); y('… ẩn thân thì không ai hay', p.hc === 0); TG.khoiPhuc(m0);
  },
  // Kho chung (200, bước T1): hàng thừa vào kho, chia về kệ theo cầu; bậc nơi mở hàng dải cao; vùng = đất thế lực
  muasi(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const K = G('window.KTL'); y('có kho thế lực, mua sỉ', !!K); if (!K) return;
    sauThang(3); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0), NL = TN.nl, ids = Object.keys(NL);
    const re = ids.find(k => NL[k].h === 'pho_thong' && NL[k].d === 1), hi = ids.find(k => NL[k].h === 'hiem'), nut = TN.diem.map(d => d.n).filter((n, i, a) => a.indexOf(n) === i && QT.chu(n).length);
    const n = nut[0], k = QT.chu(n)[0], tl = x => STL.so(x).bac, tongTL = () => Object.keys(S.tgx.tl).reduce((a, x) => a + tl(x), 0);
    lai(); KC.so().cau = { [n]: { [re]: 4 } }; KC.so().muon = {}; S.kho = {}; S.chung = { [re]: 100 }; KC.so().si = {}; K.tinhSi(); const e = K.si(re);
    KC.so().cau = { [n]: { [re]: 20 } }; S.chung = {}; KC.so().si = {}; K.tinhSi(); y('ế thì sỉ rẻ, khan thì sỉ đắt', e < GV.goc(re) && K.si(re) > GV.goc(re), [e, GV.goc(re), K.si(re)]);
    lai(); KC.so().muc[k] = 0.5; y('người đứng đầu đặt giá thấp mấy cũng không dưới 0,9 sỉ', GV.gia(re, n) >= Math.ceil(0.9 * K.si(re)), [GV.gia(re, n), K.si(re)]);
    lai(); nut.forEach(x => { KC.so().muc[QT.chu(x)[0]] = 0.5; }); let ho = 0; for (const x of nut) for (const id of ids) { const g = GV.gia(id, x); if (g < 4) continue; S.node = x; if (Math.min(KTE.thuMua(NL[id].t) || 0, g) >= g || K.CF.thuCho * g >= g || 0.8 * K.si(id) >= g) ho++; }
    y('không nơi nào mua rồi bán ngay mà có lãi', ho === 0, [ho]);
    lai(); QT.gom(); STL.so(k).bac = 1e6; KC.so().dan = {}; KC.so().ngoai = 1; const q0 = S.quyTT, t0 = tongTL(), v = K.muaSi(n, re, 5), gia = 5 * Math.max(1, Math.round(K.si(re)));
    y('mua sỉ: ngân khố trả vào quỹ đúng số', v === 5 && S.quyTT - q0 === gia && t0 - tongTL() === gia, [v, S.quyTT - q0, gia]);
    lai(); QT.chu(n).forEach(x => { STL.so(x).bac = 0; }); y('ngân khố cạn thì không mua được', K.muaSi(n, re, 5) === 0);
    lai(); QT.gom(); const k2 = Object.keys(S.tgx.tl).find(x => x !== k); KC.so().dan = { [k2]: 100 }; KC.so().ngoai = 100; const a2 = tl(k2), q2 = S.quyTT; K.chiaTien(1000);
    y('tiền sỉ ứng với hàng dân trả về thế lực góp hàng', tl(k2) - a2 === 500 && S.quyTT - q2 === 500, [tl(k2) - a2, S.quyTT - q2]);
    lai(); const ds = [[nut[0], 3], [nut[1], 3]], ph = K.chiaVong(hi, ds, 3); y('hàng hiếm thiếu thì chia từng vòng, không ai gom hết', ph && ph[0] + ph[1] === 3 && Math.min(ph[0], ph[1]) >= 1, ph);
    lai(); K.chonMuc(); const m = Object.values(KC.so().muc); y('người đứng đầu tự đặt mức giá trong khoảng cho phép', m.length > 0 && m.every(x => K.CF.muc.includes(x)), [...new Set(m)]);
    lai(); let p = null, id = null; for (let t = 0; t < 18 && !p; t++) { for (const q of NPCS) { if (q.vo || q.chet || !q.k || TLQY.thuLinh(q.k).id === q.id || !BNH.khoa(q)) continue; id = ids.find(x => NTT.can(q, x)); if (id) { p = q; break; } } if (!p) sauThang(1); }
    y('có người trong môn đang kẹt', !!p); if (!p) return;
    S.tgx.tl[p.k] = S.tgx.tl[p.k] || {}; S.tgx.tl[p.k].mon = { [id]: 1 }; p.tui = {}; p.diemCH = 0; y('thiếu cống hiến thì không lấy được', !K.lay(p));
    p.diemCH = 999; const g = K.giaDiem(p, id); y('đủ cống hiến thì đổi được món trong kho', g > 0 && K.lay(p) && p.diemCH === 999 - g && p.tui[NL[id].t] === 1 && !S.tgx.tl[p.k].mon[id], [g, p.diemCH]);
    y('người đứng đầu lấy không mất điểm', K.giaDiem({ id: TLQY.thuLinh(p.k).id, k: p.k, nac: 9 }, id) === 0);
    lai(); delete S.quyTT; QT.gom(); y('quỹ có vốn đầu', S.quyTT === GV.chim + QT.CF.von, [S.quyTT]);
  },
  qtban(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const Q = G('window.QT'), C = G('window.CHD'), K = G('window.KC'); sauThang(3); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0);
    const NL = TN.nl, nut = TN.diem.map(d => d.n).filter((n, i, a) => a.indexOf(n) === i && Q.chu(n).length);
    let n, re; for (const x of nut) { re = Object.keys(NL).find(k => NL[k].h === 'pho_thong' && NL[k].d === 1 && C.max(x, k) > 3); if (re) { n = x; break; } }
    y('có nơi bày được hàng', !!n); const tong = () => Object.values(S.tgx.tl).reduce((a, s) => a + s.bac, 0);
    const het = () => Object.values(S.tgx.tl).forEach(s => { s.bac = 0; });
    lai(); Q.gom(); S.kho = {}; S.chung = {}; S.quyTT = 500; Q.chu(n).forEach(x => { STL.so(x).bac = 1e6; });
    const t0 = tong(), a = Q.ban(n, re, 2, 10); y('nơi đủ tiền: thế lực trả, hàng lên kệ, quỹ không đổi', a === 10 && t0 - tong() === 10 && S.kho[n][re] === 2 && S.quyTT === 500, [a, t0 - tong(), S.quyTT]);
    lai(); Q.gom(); S.kho = {}; S.chung = {}; S.quyTT = 500; het();
    const b = Q.ban(n, re, 2, 1000), tran = Math.floor(Q.CF.mua * KTL.si(re) * 2 * 100) / 100; y('nơi hết tiền: thị trường mua, hàng vào kho chung, không lên kệ', Math.abs(b - tran) < 0.011 && Math.abs(S.quyTT - (500 - b)) < 0.005 && S.chung[re] === 2 && !(S.kho[n] || {})[re] && tong() === 0, [b, tran, S.quyTT]);
    lai(); Q.gom(); S.kho = {}; S.chung = {}; S.quyTT = 0; het(); y('cả hai hết tiền thì không bán được, hàng không đi đâu', Q.ban(n, re, 2, 10) === 0 && !S.chung[re]);
    lai(); Q.gom(); S.quyTT = 500; const v0 = Q.tra(n, 50); het(); y('nơi có chủ hết tiền thì quỹ không trả thay', Q.tra(n, 50) === 0 && S.quyTT === 500, [v0, S.quyTT]);
    lai(); Q.gom(); S.kho = {}; S.quyTT = 1e6; het(); const tr = K.tran(re);
    S.chung = {}; const g0 = Q.cho(re, 1, 1e6); S.chung = { [re]: tr - 1 }; const g1 = Q.cho(re, 1, 1e6); y('kho gần đầy thì thị trường trả giá thấp hơn', g1 > 0 && g1 < g0, [g0, g1, tr]);
    S.chung = { [re]: tr }; const q1 = S.quyTT; y('kho đầy trần thì thị trường không mua', Q.cho(re, 3, 1e6) === 0 && S.quyTT === q1 && S.chung[re] === tr);
    S.chung = { [re]: tr - 2 }; const g2 = Q.cho(re, 5, 1e6); y('còn chỗ bao nhiêu thì mua bấy nhiêu', g2 > 0 && Q.daBan === 2 && S.chung[re] === tr, [Q.daBan]);
    S.chung = { [re]: tr - 2 }; S.node = n; S.tui = { [NL[re].t]: 5 }; SH.ban(); y('người chơi bán quá chỗ trống thì giữ lại phần dư', S.tui[NL[re].t] === 3, [S.tui[NL[re].t]]);
    lai(); const k0 = tong(); C.nhap(n, re, 100, null, true); y('hàng đã trả tiền rồi thì không thế lực nào bị trừ thêm', tong() === k0);
    lai(); Q.gom(); S.node = n; S.tui = { [NL[re].t]: 3 }; S.chung = {}; S.quyTT = 500; het(); KC.so().cau = { [n]: { [re]: 5 } }; const bn = S.bac, r = SH.ban();
    y('người chơi bán khi nơi hết tiền: thị trường trả, hàng vào kho chung', r > 0 && S.bac - bn === r && S.chung[re] === 3 && !S.tui[NL[re].t], [r, S.chung[re]]);
  },
  dancung(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const K = G('window.KC'), NL = TN.nl, ids = Object.keys(NL); sauThang(3);
    const co = (d, h) => ids.find(x => NL[x].d === d && NL[x].h === h && K.sucDan(x) > 0), a = co(1, 'pho_thong'), b = co(2, 'pho_thong'), c = co(1, 'it_gap');
    y('giai càng cao, phẩm càng hiếm thì dân lo càng ít', K.phanDan(a) === 0.4 && (!b || K.phanDan(b) < K.phanDan(a)) && (!c || K.phanDan(c) < K.phanDan(a)), [K.phanDan(a), b && K.phanDan(b), c && K.phanDan(c)]);
    const s = K.so(), cap = K.sucDan(a); s.nhu = { [a]: cap }; y('cầu bằng sức làm thì dân chỉ làm phần của mình', Math.abs(K.heDan(a) - 0.4) < 1e-9, [K.heDan(a)]);
    s.nhu = { [a]: 0 }; y('không ai cần thì dân không làm', K.heDan(a) === 0);
    s.cau = {}; s.muon = {}; y('không ai cần thì kho chỉ giữ rất ít', K.tran(a) === K.CF.tranE, [K.tran(a)]);
    s.cau = { x: { [a]: 2 } }; y('có người cần thì trần theo cầu', K.tran(a) === 12, [K.tran(a)]);
    s.nhu = { [a]: 10 }; s.cau = {}; K.tinhNhu(); y('cầu vắng thì quên dần, không tụt ngay', Math.abs(s.nhu[a] - 10 * K.CF.quen) < 1e-6, [s.nhu[a]]);
  },
  diha(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const V = G('window.VIEC'), K = G('window.KB'), Q = G('window.QT'), B = G('window.BAI'); sauThang(3); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0);
    const khoe = p => !p.vo && !p.chet && !(p.bt > 0) && p.chu == null, can0 = NTT.can, nguy0 = V.CF.nguyHai; NTT.can = () => false;
    let id = null, o; for (const q of NPCS.filter(khoe)) { o = V.diemGan(q, 2).find(z => z.n.g === 'duoc_lieu' && B.co(z.d) && B.ton(z.d) >= 2); if (o) { id = q.id; break; } }
    y('có người trong tầm một bãi dược', id != null); if (id == null) return;
    const mon = B.mon(o.d).map(x => x[0]);
    lai(); let p = NPCS[id]; S.kho = {}; S.chung = {}; const cao = K.uocChuyen(p, o).g; mon.forEach(m => { S.chung[m] = KC.tran(m); (S.kho[p.node] || (S.kho[p.node] = {}))[m] = 99; }); const thap = K.uocChuyen(p, o).g;
    y('còn người mua thì chuyến đi đáng, đầy kệ đầy kho thì không còn đáng', cao > 0 && thap === 0, [Math.round(cao), thap]);
    lai(); p = NPCS[id]; Q.gom(); S.kho = {}; S.chung = {}; S.quyTT = 1e6; p.tui = {}; p.le = {}; p.bac = 0; const tong = () => Object.values(S.tgx.tl).reduce((a, s) => a + s.bac, 0), t0 = (B.ton(o.d), S.bai.d[o.d.id][0] + S.bai.d[o.d.id][1].length), tl0 = tong(), q0 = S.quyTT;
    V.CF.nguyHai = 0; V.di(p, o); V.CF.nguyHai = nguy0; const lay = t0 - S.bai.d[o.d.id][0] - S.bai.d[o.d.id][1].length, giu = Object.values(p.tui).reduce((a, b) => a + b, 0), kho = Object.values(S.kho[p.node] || {}).reduce((a, b) => a + b, 0) + Object.values(S.chung).reduce((a, b) => a + b, 0), tra = tl0 - tong() + q0 - S.quyTT;
    const le = Object.values(p.le || {}).reduce((a, b) => a + b, 0); y('bán tới từng món, chỉ chừa lại món mà chỗ mua đã đầy', Math.abs(kho * 20 - Math.round(kho * 20)) < 1e-6 && kho % 1 !== 0 && Object.keys(p.le || {}).every(t => { const i = GV.idTheoTen(t); return (S.chung[i] || 0) >= KC.tran(i) - 0.05; }), [kho, p.le]); y('đem về bao nhiêu thì bán, giữ hoặc còn lẻ bấy nhiêu', lay > 0 && Math.abs(giu + kho + le / 20 - lay) < 0.06, [lay, giu, kho, le]);
    y('tiền nhận đúng bằng tiền người mua trả, không phải tiền công', p.bac > 0 && Math.abs(p.bac - tra) < 0.02, [p.bac, tra]);
    lai(); p = NPCS[id]; const muc0 = YTO.muc, so = c => { YTO.muc = () => c; return V.tranO(p, o); }; const a0 = so(0), a1 = so(1); YTO.muc = muc0;
    y('nơi nhiều thú thì một chuyến đem về nhiều hơn', a1 > a0 * 2, [a0, a1]);
    const nac0 = p.nac, b0 = V.tranO(p, o); p.nac = 30; const b1 = V.tranO(p, o); p.nac = nac0; y('người cao hơn món thì lấy được nhiều hơn', b1 > b0, [b0, b1]);
    lai(); p = NPCS[id]; p.nac = 1; const h1 = V.hsGiai(p, 3); p.nac = 30; const h2 = V.hsGiai(p, 3); p.nac = nac0;
    y('món quá cao so với người thì không lấy được', h1 === 0 && h2 === 1, [h1, h2]);
    const sm0 = XH.sm; XH.sm = c => (c.id === -1 ? 100 : 1); const yeu = V.tiepCan(p, o.d.n); XH.sm = c => (c.id === -1 ? 1 : 100); const manh = V.tiepCan(p, o.d.n); XH.sm = sm0;
    y('yếu hơn thú quanh đó thì chỉ lấy được phần rìa', manh === 1 && yeu <= manh, [yeu, manh]);
    lai(); p = NPCS[id]; S.kho = {}; S.chung = {}; S.quyTT = 1e6; Q.gom(); const d0 = Object.assign({}, V.dem); V.CF.nguyHai = 0; K.lamThang(p, o); V.CF.nguyHai = nguy0;
    const di = ['hai', 'san', 'dao', 'san_thuong', 'san_khong_gap', 'hai_thuong'].reduce((a, x) => a + (V.dem[x] || 0) - (d0[x] || 0), 0);
    y('còn tâm lực thì một tháng đi nhiều chuyến, nhưng có hạn', di >= 1 && di <= K.CF.maxChuyen && K.phi(p, o) > 0.29, [di, Math.round(K.phi(p, o) * 100)]);
    NTT.can = can0;
  },
  chianho(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const L = G('window.LO'); y('có chia nhỏ', !!L); if (!L) return;
    const ids = Object.keys(TN.nl), thuong = ids.find(x => TN.nl[x].h === 'pho_thong' && TN.nl[x].d === 1 && !/^Cốt /.test(TN.nl[x].t)), quy = ids.find(x => TN.nl[x].h === 'hiem'), ten = TN.nl[thuong].t;
    y('món thường chia 20, món quý giữ nguyên', L.so(ten) === 20 && L.so(quy) === 1, [L.so(ten), L.so(quy)]);
    S.tui = {}; S.le = {}; const bo = L.dong(S, ten, 45); themVat(ten, bo); const mau = Object.keys(HTR.bk(ten))[0];
    y('45 món là 2,25 đơn vị lưu, đếm ra đúng 45', bo === 2.25 && L.co(ten, mau) === 45, [bo, L.co(ten, mau)]);
    L.bot(ten, 38, mau); y('dùng 38 món thì còn đúng 7', L.co(ten, mau) === 7, [S.tui[ten]]);
    { const c = L.le(ten, 2, 'a'), d = L.le(ten, 2, 'b'), e = L.le(ten, 2, 'c'); y('mỗi công thức một con số riêng, không phải bội của 20', [c, d, e].every(x => x * 20 >= 20 && x * 20 <= 60) && [c, d, e].some(x => Math.round(x * 20) % 20 !== 0), [c, d, e].map(x => Math.round(x * 20))); }
    y('tiền hiện theo vàng, bạc, đồng', L.tien(0.5) === '50 đồng' && L.tien(121.2) === '1 vàng 21 bạc 20 đồng', [L.tien(0.5), L.tien(121.2)]);
    { const SH_ = G('window.SH'); S.tui = {}; S.le = {}; S.bac = 1000; const o = SH_.chao('duoc_lieu'), so = L.so(o.ten); if (so > 1 && o.con > 0) { SH_.muaLe('duoc_lieu', 1); y('mua lẻ một món, trả đúng giá một món', S.tui[o.ten] === 0.05 && Math.abs(1000 - S.bac - L.tron(o.gia / so)) < 0.001, [o.ten, o.gia, S.bac]); } }
    { const BM = G('window.BAN_MAN'); y('có màn bán', !!BM); { const d = { id: 'phuong_thi', nhom: 'hd', ten: 'thử' }; S.bac = 1000; S.tui = {}; S.le = {}; S.tuiMau = {}; S.muaNgay = {};
        const h = BM.hang(d), v = h.find(x => x.nhom === 'duoc_lieu');
        y('màn mua có thuốc, dược liệu, khoáng liệu', h.length === 3, h.map(x => [x.nhom, x.max]));
        const k = G('LO').so(v.ten), co = () => Math.round((S.tui[v.ten] || 0) * k), b = S.bac; BM.mua(d, 'duoc_lieu', 27);
        const sau = BM.hang(d).find(x => x.nhom === 'duoc_lieu');
        y('mua 27 món: túi thêm 27, trả đúng giá, hàng chợ bớt 27', co() === 27 && Math.abs(b - S.bac - v.gia * 27) < 0.05 && v.con - sau.con === 27, [co(), b - S.bac, v.gia * 27, v.con, sau.con]);
        BM.mua(d, 'duoc_lieu', 99999); y('mua quá số chợ có thì chỉ được số còn lại', co() === v.con && BM.hang(d).find(x => x.nhom === 'duoc_lieu').max === 0, [co(), v.con]); }
      y('mua, bán đồ không tốn tinh lực', G('DD_ACT').filter(a => /^(ban_nl|mua|mua_duoc|mua_khoang3?|le_duoc_lieu|le_khoang|hd_cai_trang)$/.test(a.k)).every(a => !a.gio)); if (BM) {
      S.tui = {}; S.le = {}; S.tuiMau = {}; S.bac = 0; themVat(ten, 3.25); const m = BM.ds().find(o => o.ten === ten);
      y('ô bán ghi số món gồm cả món lẻ', !!m && m.max === 65, m && m.max);
      S.tgx && Object.values(S.tgx.tl).forEach(s => { s.bac = 1e6; }); S.quyTT = 1e6; S.kho = {}; S.chung = {};
      const tong = () => Math.round((S.tui[ten] || 0) * 20), t0 = tong(); BM.ban([{ ten, mau: m.mau, so: 7 }]);
      y('bán 7 món thì còn đúng 58', t0 - tong() === 7 && S.bac > 0, [tong(), S.bac]);
      y('bán món lẻ được đúng giá tới đồng, không làm tròn lên bạc', (() => { const o = BM.ds().find(z => z.ten === ten), b = S.bac, g = G('LO').tron(G('KTE').thuMua(ten) / 20); BM.ban([{ ten, mau: o.mau, so: 1 }]); return Math.abs(S.bac - b - g) < 0.005; })(), S.bac);
      const o2 = BM.ds().find(o => o.ten === ten); BM.ban([{ ten, mau: o2.mau, so: o2.max }]); y('bán hết ô thì không còn món nào', tong() === 0, tong());
    } }
    const B = G('window.BAI'), d = TN.diem.find(z => B.co(z) && B.ton(z) >= 3 && B.mon(z).some(([x]) => L.so(x) > 1));
    if (!d) return y('có bãi đủ đồ để thử', false); S.nac = 9; const t0 = B.ton(d), ra = B.lay(d, 4, S), so = ra.reduce((a, z) => a + z.n, 0);
    y('một lượt ở bãi ra hàng chục món mà bãi chỉ vơi vài bó', so >= 20 && t0 - B.ton(d) <= so / 20 + 5, [so, t0 - B.ton(d)]);
  },
  sobac(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const Q = G('window.QT'); y('có sổ bạc', !!Q); if (!Q) return;
    sauThang(2); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0);
    const tl = k => STL.so(k).bac, n = TN.diem.map(d => d.n).find(x => Q.chu(x).length), k = Q.chu(n)[0];
    const tong = () => Q.chu(n).reduce((a, x) => a + tl(x), 0), het = () => Q.chu(n).forEach(x => { STL.so(x).bac = 0; });
    lai(); Q.gom(); const a0 = tl(k); Q.thu(n, 500); y('mua ở một nơi: bạc về ngân khố thế lực giữ nơi', tl(k) - a0 === 500, [tl(k) - a0]);
    lai(); Q.gom(); STL.so(k).bac = 1000 + Q.CF.giu * (STL.so(k).m || 0); const q0 = S.quyTT, t0 = tong(), r = Q.tra(n, 300); y('bán hàng: ngân khố trả, không sinh bạc', r === 300 && t0 - tong() === 300 && S.quyTT === q0, [r, t0 - tong()]);
    lai(); Q.gom(); het(); S.quyTT = 100; const r2 = Q.tra(n, 300); y('ngân khố cạn thì không chơi chịu, quỹ không trả thay', r2 === 0 && S.quyTT === 100, [r2, S.quyTT]);
    lai(); Q.gom(); het(); S.quyTT = 0; y('cả hai cạn thì không mua được', Q.tra(n, 300) === 0 && !Q.coBan(n));
    lai(); Q.gom(); het(); S.quyTT = 0; Q.chu(n).forEach(x => { STL.so(x).bac = Math.round((STL.so(x).m || 0) * Q.CF.giu); }); y('ngân khố chỉ còn mức giữ lại thì không mua, không trả việc', Q.tra(n, 50) === 0 && Q.traViec(n, 50) === 0 && !Q.coViec(n, 50));
    lai(); Q.gom(); S.quyTT = 1e6; const v0 = tong(); const r3 = Q.traViec(n, 200); y('việc công trả bằng ngân khố, không lấy quỹ', S.quyTT === 1e6 && v0 - tong() === r3, [r3, v0 - tong()]);
    lai(); het(); const s0 = Q.heSuat(n), h0 = Q.heTra(n); Q.chu(n).forEach(x => { STL.so(x).bac = 1e6; }); y('ngân khố mỏng thì bớt việc, bớt thù lao', s0 === Q.CF.suatMin && h0 === Q.CF.traMin && Q.heSuat(n) === 1 && Q.heTra(n) === 1, [s0, h0]);
    lai(); Q.gom(); S.node = n; const ten = TN.nl[Object.keys(TN.nl).find(x => TN.nl[x].h === 'pho_thong' && TN.nl[x].d === 1)].t; S.tui = { [ten]: 3 }; het(); S.quyTT = 0; const bn = S.bac, r4 = SH.ban(); y('người chơi bán khi nơi hết bạc: không mất hàng, không được tiền', r4 === 0 && S.bac === bn && S.tui[ten] === 3, [r4, S.bac - bn, S.tui[ten]]);
    Q.chu(n).forEach(x => { STL.so(x).bac = 1e6; }); const t2 = tong(), b2 = S.bac, r5 = SH.ban(); y('người chơi bán được thì ngân khố trả đúng số nhận', r5 > 0 && S.bac - b2 === t2 - tong(), [r5, S.bac - b2, t2 - tong()]);
    lai(); Q.gom(); const c0 = S.quyTT; GV.chim += 77; Q.gom(); y('phí lẻ gom vào quỹ', S.quyTT - c0 === 77, [S.quyTT - c0]);
    lai(); const p = NPCS.find(q => q.k && !q.vo && !q.chet); p.chet = true; p.bac = 400; const b0 = tl(p.k); Q.thua(); y('bạc người chết về ngân khố', p.bac === 0 && tl(p.k) - b0 === 400, [p.bac, tl(p.k) - b0]);
    lai(); const q = NPCS.find(z => !z.vo && !z.chet && z.node === n) || NPCS[0]; q.node = n; q.bac = 1e5; const kho = (S.kho[n] || (S.kho[n] = {})), id = Object.keys(TN.nl).find(x => TN.nl[x].h === 'pho_thong' && TN.nl[x].d === 1); kho[id] = 3; const t1 = tong() + q.bac; GV.mua(q, id, 1, n); y('NPC mua lẻ: tổng bạc người và ngân khố không đổi', tong() + q.bac === t1 && q.bac < 1e5, [t1 - tong() - q.bac]);
  },
  khodau(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const K = G('window.KTL'), N = G('window.NTT'); y('có đầu ra của kho', !!(K && K.dauGia && K.thuong && K.doiNc && N)); if (!K) return;
    sauThang(2); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0), NL = TN.nl;
    const id = Object.keys(NL).find(x => NL[x].h === 'hiem'), t = NL[id].t;
    const k = Object.keys(S.tgx.tl).sort().find(z => G('window.TLQY').nguoi(z));
    const can0 = N.can, can = f => { N.can = (p, x) => x === id && f(p); };
    const dat = so => { lai(); S.dg = []; const s = S.tgx.tl[k]; s.mon = { [id]: so }; s.bac = 100000; return s; };
    let s = dat(3); can(p => p.k !== k && !p.chet && !p.vo);
    N.gui(); const lo = (S.dg || []).find(e => e.tl === k && e.vat === id);
    y('kho dư món hiếm, có người cần: người đứng đầu gửi đấu giá, kho bớt một', !!lo && s.mon[id] === 2, lo ? lo.khoi : null);
    s = dat(2); can(() => false); N.gui(); y('không ai cần thì không gửi', !(S.dg || []).some(e => e.tl === k) && s.mon[id] === 2);
    s = dat(1); S.dg = [{ id: 1, chu: -1, tl: k, vat: id, khoi: 1e9, nut: S.node, ng: null }]; const truoc = s.mon[id]; can(() => false); N.chot(G('TH').idx());
    y('ế thì món về lại kho', s.mon[id] === truoc + 1, s.mon[id]);
    can(p => p.k !== k && !p.chet && !p.vo); S.dg = []; s.mon[id] = 3; N.gui(); y('vừa ế thì chưa gửi lại ngay', !(S.dg || []).some(e => e.tl === k), s.dauCho);
    s = dat(1); delete s.mon; s.mon = {}; S.bac = 100000; S.tui = {}; S.dg = [{ id: 1, chu: -1, tl: k, vat: id, khoi: 100, nut: S.node, ng: 500 }]; const b0 = s.bac; can(() => false); N.chot(G('TH').idx());
    y('người chơi trúng: trả tiền, nhận món, ngân khố thế lực thu trừ phí', S.tui[t] === 1 && S.bac === 99900 && s.bac === b0 + 95, [S.bac, s.bac - b0]);
    s = dat(1); S.thanh_vien = { [k]: true }; S.ch = { [k]: 0 }; S.tui = {}; let x = K.dsNc(k)[0];
    y('màn kho hiện món hiếm, thiếu cống hiến thì khoá', !!x && x.gia > 0 && !!x.off && K.doiNc(k, id) === false, x && [x.gia, x.off]);
    S.ch[k] = x.gia + 5; delete S.suatKho; y('đủ cống hiến thì đổi được, trừ điểm, kho bớt', K.doiNc(k, id) === true && S.ch[k] === 5 && S.tui[t] === 1 && !s.mon[id], [S.ch[k]]);
    S.thanh_vien = {}; s.mon = { [id]: 1 }; y('người ngoài môn không thấy kho', K.dsNc(k).length === 0);
    s = dat(2); const id2 = Object.keys(NL).filter(z => NL[z].h === 'it_gap').sort((p, q) => G('GV').goc(p) - G('GV').goc(q))[0], t2 = NL[id2].t; s.mon = { [id2]: 2 }; s.m = 2000; S.tui = {}; const r = K.thuong(k, G('S'));
    y('xong việc cho thế lực, ngân khố khá: được thưởng một món trong kho', r === id2 && S.tui[t2] === 1 && s.mon[id2] === 1, r);
    s = dat(2); s.m = 100; y('món quá quý so với chi tiêu của thế lực thì không thưởng', K.thuong(k, G('S')) === null && s.mon[id] === 2);
    N.can = can0;
  },
  chodo(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const D = G('window.CHODO'); y('có sách, đồ cũ trong chợ', !!D); if (!D) return;
    sauThang(3); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0), KN = G('window.KN'), CTC = G('window.CTC'), PB = G('window.PB'), PBN = G('window.PBN'), HTR = G('window.HTR');
    const k = Object.values(KN.BY).find(x => D.pho(x) && (x.nac_bat_dau || 1) <= 2 && !S.kn[x.id] && !KN.lyDoKhongHoc(x).length);
    lai(); S.bac = 100000; S.sachTui = []; S.sachKho = {}; const g = D.gia(k), tong = () => D.con(k.id) + D.cua().filter(e => e.id === k.id).length;
    y('mua cất: trừ bạc, chợ bớt một bản, chưa học', D.muaSach(k.id) === true && D.con(k.id) === D.CF.sach.ton - 1 && !S.kn[k.id] && !(S.kn_hoc || {})[k.id] && Math.abs(100000 - g - S.bac) < 0.011, [g, D.con(k.id)]);
    y('số bản không đổi khi mua cất', tong() === D.CF.sach.ton);
    const b1 = S.bac; y('bán lại: chợ lại đủ bản, thu ít hơn giá mua', D.banSach(0) === true && D.con(k.id) === D.CF.sach.ton && S.bac - b1 > 0 && S.bac - b1 < g, [S.bac - b1, g]);
    D.muaSach(k.id); const doc = D.doc(0);
    y('đọc: sách mất, vào lĩnh hội hoặc đã biết', doc === true && !D.cua().length && !!(S.kn[k.id] || (S.kn_hoc || {})[k.id]), doc);
    y('đã đọc thì không quay lại chợ', D.con(k.id) === D.CF.sach.ton - 1);
    let n = 0; S.sachTui = []; while (D.muaSach(k.id)) n++; y('hết bản thì không mua được', n === D.CF.sach.ton - 1 && D.con(k.id) === 0, n);
    D.chep(); y('tháng sau chép thêm', D.con(k.id) === D.CF.sach.chep);
    // đồ cũ
    lai(); S.doCu = []; S.bac = 100000; const vk = Object.values(CTC.SP).find(c => c.loai === 'vu_khi' && CTC.gia(c.ten, 'trang') > 0);
    G('themVat')(vk.ten, 1, 'trang'); y('bán vũ khí: nằm lại chợ', CTC.ban(vk.ten, 'trang') === true && D.tai(S.node).length === 1);
    const e = D.tai(S.node)[0], b2 = S.bac; y('mua lại được, chợ hết', D.muaCu(e) === true && S.tui[vk.ten] === 1 && !D.tai(S.node).length && Math.abs(b2 - D.giaCu(e) - S.bac) < 0.011);
    const p = NPCS.find(q => q && !q.chet && !q.vo && PBN.soO(q) && q.pb !== undefined);
    const pb = p && Object.values(CTC.SP).find(c => c.loai === 'phap_bao' && PB.cua(c.ten) && PB.cua(c.ten).nac <= p.nac);
    if (pb) { D.dua(pb.ten, 'trang', p.node); const x = PBN.duong(p).find(z => z.duong === 'cu'); p.bac = 1e6; y('NPC thấy đồ cũ như một đường mua', !!x); if (x) { x.lay(x.e); y('NPC mua: trừ bạc, chợ bớt', p.bac === 1e6 - x.gia && !D.tai(p.node).length); } }
    else y('có NPC, pháp bảo để thử đồ cũ', false);
    D.dua(vk.ten, 'trang', S.node); sauThang(13); y('quá hạn thì đồ cũ hết', !D.doCu().some(z => z.nut === S.node && TH.idx() - z.t >= D.CF.cu.han));
    // sàn đấu giá
    const DG = G('window.DG_MAN'); if (DG) { lai(); let L = DG.ds(); for (let t = 0; t < 6 && !L.length; t++) { sauThang(1); L = DG.ds(); } S.bac = 1e6; const x = L.find(z => !z.ng && !z.minh && !z.chot);
      y('sàn gộp có món để ra giá', !!x, L.map(z => z.loai)); if (x) y('ra giá được từ sàn gộp', DG.raGia(x.loai, x.id, x.khoi + 1) === true && DG.ds().find(z => z.loai === x.loai && z.id === x.id).ng === x.khoi + 1, x); }
    // NPC học sách qua nhiều tháng: số bản không chặn quá nhiều
    lai(); S.sachKho = {}; D.dem = {}; const BT = G('window.BT1'), a0 = BT.dem.npc_sach_pb || 0; sauThang(12);
    const mua = (BT.dem.npc_sach_pb || 0) - a0; y('12 tháng: NPC vẫn học được sách, ít khi hết bản', mua > 0 && (D.dem.het || 0) < 4 * mua, [mua, D.dem.het || 0, Object.keys(S.sachKho).length]);
  },
  thuongmai(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const THM = G('window.THM'); y('có mua lô, đặt hàng, ký gửi', !!THM); if (!THM) return;
    sauThang(3); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0), NL = TN.nl, LO = G('window.LO'), KTL = G('window.KTL'), GV = G('window.GV');
    const id = Object.keys(NL).find(x => NL[x].h === 'pho_thong' && NL[x].d === 1 && !/^Cốt /.test(NL[x].t)), t = NL[id].t, L = LO.so(t), hiem = Object.keys(NL).find(x => NL[x].h === 'hiem');
    const nut = f => Object.keys(NODE).sort().find(n => f((NODE[n] || {}).tier));
    const lon = nut(t => t === 'T1' || t === 'T2'), tran = nut(t => t === 'T3'), thon = nut(t => t === 'T4');
    y('có thành lớn, trấn để mua lô và đặt hàng', !!lon && !!tran, [lon, tran, thon]); if (!lon) return;
    const dat = n => { lai(); S.node = n; S.bac = 1000; S.tui = {}; S.dh = []; S.kg = []; (S.kho || (S.kho = {}))[n] = { [id]: 3 }; S.chung = {}; };
    dat(lon); const le = THM.gia(id, lon), lo = THM.giaLo(id, lon, G('S'));
    y('mua lô rẻ hơn mua lẻ, không dưới 0,85 × sỉ', lo <= le && lo >= Math.min(le, 0.85 * KTL.si(id)) - 0.011, [le, lo, KTL.si(id)]);
    y('mua lô rồi bán ngay tại chỗ không lãi', lo >= 0.7 * le && lo >= 0.8 * KTL.si(id) - 0.011, [lo, 0.7 * le, 0.8 * KTL.si(id)]);
    y('lô ít nhất 10 món', THM.bao(id, lon, 9, true).vi === 'it' && THM.mua(id, 9, true) === false);
    const b = THM.bao(id, lon, 20, true); y('mua lô 20 món: trừ bạc, nhận hàng, kệ bớt', THM.mua(id, 20, true) === true && Math.abs(S.tui[t] - 20 / L) < 1e-6 && Math.abs(1000 - b.tien - S.bac) < 0.011, [b.tien, S.bac]);
    if (thon) { dat(thon); y('thôn không có lô, không đặt được', THM.bao(id, thon, 20, true).vi === 'it' && THM.dat(id, 20) === false); }
    y('hàng hiếm không bán lô', !THM.coLo(hiem));
    dat(tran); y('đặt hàng: đưa trước 20 %', THM.dat(id, 20) === true && THM.don().length === 1 && Math.abs(S.bac - (1000 - THM.don()[0].coc)) < 0.011 && Math.abs(THM.don()[0].coc - 0.2 * THM.don()[0].gia * 20 / L) < 0.011, [THM.don()[0] && THM.don()[0].coc]);
    THM.giao(); y('cùng tháng chưa giao', !THM.don()[0].co);
    THM.don()[0].cho -= 1; THM.giao(); y('tháng sau hàng tới, thương nhân gửi thư', !!THM.don()[0].co);
    const con = THM.conTra(THM.don()[0]), bac = S.bac; y('nhận hàng: trả nốt, hàng vào túi', THM.nhan(0) === true && Math.abs(S.bac - (bac - con)) < 0.011 && Math.abs(S.tui[t] - 20 / L) < 1e-6 && !THM.don().length, [con, S.tui[t]]);
    dat(tran); S.kho = {}; THM.dat(id, 20); THM.don()[0].cho -= 6; const coc = THM.don()[0].coc; THM.giao(); y('quá 6 tháng không có hàng: hoàn cọc', !THM.don().length && Math.abs(S.bac - 1000) < 0.011, [coc, S.bac]);
    dat(tran); THM.dat(id, 20); THM.don()[0].cho -= 1; THM.giao(); THM.don()[0].co -= 2; const b2 = S.bac; THM.giao(); y('hàng tới mà không nhận: mất cọc, hàng ở lại chợ', !THM.don().length && S.bac === b2 && S.kho[tran][id] >= 1, [S.bac, S.kho[tran][id]]);
    dat(tran); S.tui = { [t]: 1 }; S.quyTT = 1e5; const g = THM.gia(id, tran);
    y('ký gửi: hàng rời túi', THM.gui(id, 20, g) === true && !S.tui[t] && THM.kyGui().length === 1);
    THM.banGui(); y('đặt không quá giá chợ thì bán dần, thu sau phí', S.bac > 1000 && (!THM.kyGui().length || THM.kyGui()[0].x < 20 / L), [S.bac - 1000, THM.kyGui()[0] && THM.kyGui()[0].x]);
    dat(tran); S.tui = { [t]: 1 }; THM.gui(id, 20, g * 3); THM.banGui(); y('đặt đắt hơn chợ thì không ai mua', S.bac === 1000 && THM.kyGui()[0].x === 20 / L);
    y('rút hàng gửi về túi', THM.rut(0) === true && Math.abs(S.tui[t] - 20 / L) < 1e-6 && !THM.kyGui().length);
    // người buôn bỏ vốn
    lai(); const KC = G('window.KC'); const ng = NPCS.filter(p => p.tp === 'thuong_nhan' && !p.vo && !p.chet); ng.forEach(p => { p.bac = 0; delete p.kbT; }); const d0 = KC.dem.buon || 0; KC.buon(); y('người buôn không có vốn thì không buôn được', (KC.dem.buon || 0) === d0, ng.length);
    lai(); let lo_ = 0; for (let m = 0; m < 12; m++) sauThang(1); const D = THM.dem; y('12 tháng: người buôn vẫn đi chuyến, NPC có mua lô hoặc đặt hàng', (KC.dem.buon || 0) > 0 && (D.lo_npc || 0) + (D.npc_dat || 0) > 0, { buon: KC.dem.buon, lai: KC.dem.buon_lai, lo: D.lo_npc, dat: D.npc_dat, nhan: D.npc_nhan, hoan: D.hoan, mat: D.mat_coc });
  },
  khaihiem(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const K = G('window.KHH'); y('có khai thác hàng hiếm', !!K); if (!K) return;
    sauThang(2); const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0), NL = TN.nl;
    const d = TN.diem.find(z => (z.nl || []).some(([id]) => NL[id] && NL[id].h === 'hiem') && TNKT.con(z) > 0), id = d.nl.find(([x]) => NL[x].h === 'hiem')[0];
    const co = () => ((S.kho[d.n] || {})[id] || 0) + ((S.chung || {})[id] || 0);
    const dung = () => { lai(); for (const x in S.chuDiem || {}) delete S.chuDiem[x]; const k = NPCS.find(p => p.k && !p.vo && !p.chet).k; S.chuDiem = { [d.id]: { k, t: 0 } };
      NPCS.forEach(p => { if (p.k === k) p.k = null; }); const p = NPCS.find(q => !q.vo && !q.chet && q.chu == null); Object.assign(p, { k, node: d.n, nac: 21, bt: 0, giam: 0 }); S.tgx.tl[k] = S.tgx.tl[k] || {}; Object.assign(S.tgx.tl[k], { bac: 1e6, m: 10 }); return { p, s: S.tgx.tl[k] }; };
    const cu = Object.assign({}, K.CF); Object.assign(K.CF, { moi: 99, nguy: 0 });
    let a = dung(); const n0 = co(), b0 = a.p.bac || 0, q0 = a.s.bac; K.thang();
    y('thế lực giữ điểm cử người đi lấy được món hiếm', co() === n0 + 1, [n0, co()]);
    y('ngân khố trả công đúng bằng số người đi nhận, không sinh bạc', a.p.bac - b0 > 0 && q0 - a.s.bac === a.p.bac - b0, [a.p.bac - b0, q0 - a.s.bac]);
    a = dung(); a.s.bac = 0; const n1 = co(); K.thang(); y('ngân khố không đủ thì không cử', co() === n1, [n1, co()]);
    a = dung(); a.p.k = null; const n2 = co(); K.thang(); y('không có người thì không có hàng', co() === n2, [n2, co()]);
    a = dung(); K.CF.nguy = 99; K.CF.nguyCN = 0; const n3 = co(), q3 = a.s.bac; K.thang(); y('đi hỏng thì bị thương, không hàng, không trả công', co() === n3 && a.p.bt > 0 && a.s.bac === q3, [a.p.bt, q3 - a.s.bac]);
    Object.assign(K.CF, cu); lai();
    let p = null, m = null; for (const q of NPCS) { if (q.vo || q.chet || (window.KB && KB.canTien(q) >= K.CF.doi)) continue; m = Object.keys(NL).find(x => BNH.diem(x, q.nac + 1) > 0); if (m) { p = q; break; } }
    y('tìm được người và món hợp nấc kế', !!p); if (!p) return;
    p.tui = {}; y('món hợp nấc kế thì giữ', K.giu(p, m));
    p.tui = { [NL[m].t]: 1 }; y('món đang giữ không đem bán', !KB.duNpc(p, 0.5).some(o => o.id === m));
    KC.so().cau = { a: { [m]: 2 }, b: { [m]: 3 } }; KC.so().muon = { a: { [m]: 1 } };
    y('đếm cần dùng từng món, cả nơi và cả thế giới', KC.canDung(m) === 6 && KC.canDung(m, 'a') === 3, [KC.canDung(m), KC.canDung(m, 'a')]);
  },
  khochung(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const KC = G('window.KC'); y('có kho chung', !!KC); if (!KC) return;
    const m0 = TG.chup(), lai = () => TG.khoiPhuc(m0), NL = TN.nl, ids = Object.keys(NL), tong = () => Object.values(S.chung || {}).reduce((a, b) => a + b, 0);
    const re = ids.find(k => NL[k].h === 'pho_thong' && NL[k].d === 1), ky = ids.find(k => NL[k].h === 'ky_tran'), cao = ids.find(k => NL[k].h === 'hiem' && NL[k].d === 4);
    const n = TN.diem[0].n, n2 = TN.diem.find(d => d.n !== n).n;
    lai(); S.chung = {}; S.kho = {}; CHD.nhap(n, re, 100); y('hàng quá trần kệ thì vào kho chung, không mất', S.kho[n][re] === CHD.max(n, re) && S.chung[re] === 100 - CHD.max(n, re), [S.kho[n][re], S.chung[re]]);
    KC.vao(ky, 5); y('kỳ trân không vào kho chung', !S.chung[ky]);
    lai(); S.chung = { [re]: 10 }; S.kho = {}; KC.so().cau = { [n]: { [re]: 3 } }; KC.so().ke = {}; KC.chia();
    y('kho chia về kệ nơi đang cần, tổng hàng giữ nguyên', (S.kho[n] || {})[re] > 0 && (S.kho[n][re] || 0) + tong() === 10, [(S.kho[n] || {})[re], tong()]);
    lai(); S.chung = { [re]: 3 }; S.kho = {}; KC.so().cau = { [n]: { [re]: 6 }, [n2]: { [re]: 6 } }; KC.so().ke = {}; KC.chia();
    y('kho thiếu thì chia theo tỉ lệ cầu, không âm', (S.kho[n] || {})[re] >= 1 && (S.kho[n2] || {})[re] >= 1 && tong() === 0, [(S.kho[n] || {})[re], (S.kho[n2] || {})[re], tong()]);
    lai(); S.chung = { [re]: 1e6 }; KC.so().cau = {}; KC.chia(); y('kho có trần, không phình', S.chung[re] <= KC.tran(re) && KC.tran(re) === KC.CF.tranE, [S.chung[re], KC.tran(re)]);
    lai(); KC.tinhBac(); const truoc = CHD.max(n, cao); NPCS.filter(q => q.node === n).forEach(q => { q.node = n2; }); const ba = NPCS.filter(q => !q.vo && !q.chet).slice(0, KC.CF.bacNguoi); ba.forEach(q => { q.nac = 17; }); ba[0].node = n; KC.tinhBac(); y('một cao thủ ghé qua chưa làm cả nơi thành bậc cao', CHD.max(n, cao) === 0, KC.bac(n)); ba.forEach(q => { q.node = n; }); KC.tinhBac();
    y('nơi có võ giả bậc cao thì bày được hàng dải cao', truoc === 0 && CHD.max(n, cao) === KC.CF.caoKe, [truoc, CHD.max(n, cao), KC.bac(n)]);
    lai(); const chu = SHU.chi(n); y('vùng là đất của thế lực giữ nơi đó', !chu || KC.vung(n) === chu, [chu, KC.vung(n)]);
    SHU.doiChi(n, 'THU_VUNG'); y('… đất đổi chủ thì vùng tính lại', KC.vung(n) === 'THU_VUNG', KC.vung(n));
    y('nơi không chủ vẫn thuộc một vùng', Object.keys(NODE).filter(x => NODE[x].tier !== 'VY' && Object.keys(ADJ[x] || {}).length).every(x => !!KC.vung(x)));
    lai();
    // T2: giá theo vùng mỗi tháng, độ thông đường, người buôn
    lai(); KC.so().cau = {}; KC.so().gia = {}; KC.so().thong = {}; S.chung = {}; S.kho = { [n]: { [re]: 3 } }; KC.tinhGia(); const g0 = GV.gia(re, n);
    y('giá theo tháng: trong tháng kệ đổi thì giá chưa đổi', (S.kho[n][re] = 1, GV.gia(re, n) === g0), [g0, GV.gia(re, n)]);
    S.kho[n][re] = 0; KC.tinhGia(); const g1 = GV.gia(re, n); KC.tinhGia(); const g2 = GV.gia(re, n); y('hết hàng thì giá lên dần qua hai tháng', g1 > g0 && g2 >= g1, [g0, g1, g2]);
    lai(); NPCS.filter(q => q.node === n || (ADJ[n] || {})[q.node]).forEach(q => { if (/^(son_tac|hai_tac)$/.test(q.tp)) q.tp = 'binh_dan'; }); KC.tinhThong(); const t0 = KC.thong(n); KC.tinhGia(); const h0 = GV.gia(re, n);
    NPCS.filter(q => !q.vo && !q.chet).slice(0, KC.CF.phi).forEach(q => { q.node = n; q.tp = 'son_tac'; q.giam = 0; }); KC.tinhThong();
    y('thổ phỉ chặn đường thì đường bớt thông và giá lên', KC.thong(n) < t0 && GV.gia(re, n) > h0, [t0, KC.thong(n), h0, GV.gia(re, n)]);
    { const chia = tc => { S.chung = { [re]: 10 }; S.kho = {}; KC.so().cau = { [n]: { [re]: 6 } }; KC.so().muon = {}; KC.so().thong = { [n]: tc }; KC.chia(); return (S.kho[n] || {})[re] || 0; }; lai(); const du = chia(1), it = chia(0.3); y('đường tắc thì hàng từ kho về ít', du > it, [du, it]); }
    { lai(); const n3 = Object.keys(ADJ[n]).find(x => NODE[x] && NODE[x].tier !== 'VY') || n2, b = NPCS.find(q => !q.vo && !q.chet); NPCS.forEach(q => { if (q.tp === 'thuong_nhan') q.tp = 'binh_dan'; });
      b.tp = 'thuong_nhan'; b.node = n; b.bt = 0; b.giam = 0; b.chu = null; b.bac = 1000; delete b.kbT; S.chung = {}; S.kho = { [n]: { [re]: 8 } }; KC.so().cau = { [n3]: { [re]: 9 } }; KC.so().muon = {}; KC.so().thong = {}; KC.so().gia = {}; KC.tinhGia(); KC.CF.cuop = 0; KC.buon();
      y('người buôn chở hàng từ nơi rẻ tới nơi đắt và được lãi', ((S.kho[n3] || {})[re] || 0) > 0 && S.kho[n][re] < 8 && b.bac > 1000 && (S.kho[n][re] + S.kho[n3][re]) === 8, [S.kho[n][re], (S.kho[n3] || {})[re], b.bac]); }
    lai();
  },
  // Kiếm bạc khi túng: làm thuê / săn / hái / đào / bán đồ dư cùng một phép cân nhắc (kiem_bac.js)
  kiembac(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom();
    const mx = G('mx'), dd = Object.keys(DATA.dia_diem).filter(n => NODE[n]);
    // --- NPC ---
    const m0 = TG.chup(), khoe = p => !p.vo && !p.chet && !(p.bt > 0) && p.chu == null, co = NPCS.filter(p => khoe(p) && VIEC.diemGan(p).length);
    y('có người ở gần bãi săn / hái / mỏ', co.length > 5, co.length);
    const p = co.find(p => VIEC.diemGan(p).some(o => o.n.g === 'yeu_thu')) || co[0], id0 = p.id, w0 = p.tag_w, chonV = (tag, nac) => { p.tag_w = tag; if (nac) p.nac = nac; p.bac = 10; const c = KB.chuyen(p); return c; };
    const diem = (tag, id) => { p.tag_w = tag; p.bac = 10; let t = -Infinity; for (const o of VIEC.diemGan(p)) if (({ yeu_thu: 'kb_san', duoc_lieu: 'kb_hai', khoang: 'kb_dao' })[o.n.g] === id) { const u = KB.uocChuyen(p, o); t = Math.max(t, CN.xet(p, id, Object.assign({ do: 0, vui: KB.CF.vui * CN.L(p), vuiTag: ['dung_cam', 'hieu_thang', 'mo_cuong'], khoa: 'x' }, u)).diem); } return t; };
    if (VIEC.diemGan(p).some(o => o.n.g === 'yeu_thu')) { const gan = diem({ dung_cam: 1 }, 'kb_san'), nhat = diem({ nhat_gan: 1 }, 'kb_san'); y('người gan quý chuyến săn hơn người nhát', gan > nhat, `${gan.toFixed(1)} / ${nhat.toFixed(1)}`);
      const n0 = p.nac; p.nac = 1; const yeu = diem({}, 'kb_san'); p.nac = 19; const manh = diem({}, 'kb_san'); p.nac = n0; y('kẻ mạnh thấy đi săn đáng hơn kẻ yếu', manh > yeu, `${manh.toFixed(1)} / ${yeu.toFixed(1)}`); }
    p.tag_w = w0; TG.khoiPhuc(m0);
    // hết tiền cơm: cả thế giới cùng túng → có người làm thuê, có người tự đi kiếm; ai cũng có cách
    { const X = NPCS.filter(khoe); X.forEach(q => { q.bac = 0; delete q.tui; }); const d0 = Object.assign({}, KB.dem); let tu = 0, thue = 0, sai = 0; X.forEach(q => { const b = q.bac, r = KB.tungNpc(q, 150); if (r && q.kbT === TH.idx()) { tu++; if (!(q.bac >= b)) sai++; } else thue++; }); const d = k => (KB.dem[k] || 0) - (d0[k] || 0);
      y('cả thế giới túng: người làm thuê, người đi săn / hái / đào', tu > 0 && thue > 0 && !sai && d('kb_hai') + d('kb_dao') + d('kb_san') === tu, `tự đi ${tu} (săn ${d('kb_san')}, hái ${d('kb_hai')}, đào ${d('kb_dao')}), làm thuê ${thue}`);
      y('… bãi có hạn lượt, không ai lấy quá', TN.diem.every(z => TNKT.con(z) >= 0)); const q = X.find(q => q.kbT === TH.idx()); y('… đã đi một chuyến thì tháng đó không đi nữa', !!q && VIEC.chon(q).roi === 1); }
    TG.khoiPhuc(m0);
    // bán đồ dư, giữ vật cần phá cảnh
    { const q = NPCS.find(khoe), ids = Object.keys(TN.nl).filter(k => TN.nl[k].d <= 2), can0 = NTT.can, a = ids[0], b = ids.find(k => TN.nl[k].t !== TN.nl[a].t); q.tui = { [TN.nl[a].t]: 2, [TN.nl[b].t]: 1 }; q.bau = []; q.bac = 0; q.tag_w = {}; NTT.can = (x, id) => id === b; const v = KB.banNpc(q); NTT.can = can0; y('túng thì bán đồ dư, giữ vật đang cần', v > 0 && q.bac === v && !q.tui[TN.nl[a].t] && q.tui[TN.nl[b].t] === 1, v);
      q.tui = { [TN.nl[a].t]: 2 }; q.bac = 1e6; q.tag_w = { tham: 1 }; y('… giàu thì không bán lỗ', KB.banNpc(q, 0.3) === 0); q.bac = 0; q.bt = 3; y('… người bị thương không bị đẩy đi kiếm ăn', KB.tungNpc(q, 150) === false); }
    TG.khoiPhuc(m0);
    // --- mô phỏng ---
    const lai = n => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.mp_ngay = null; S.mp_bao = null; S.khi_van = 80; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); S.node = n; S.dd = 'hub'; S.tui = {}; S.x_tag = {}; };
    const coDan = dd.filter(n => NODE[n].tier !== 'VY'), kq = {}; let khong = []; coDan.forEach(n => { lai(n); S.bac = 0; const c = KB.canNg()[0]; if (!c) khong.push(n); else kq[c.id] = (kq[c.id] || 0) + 1; });
    y('hết bạc ở nơi có dân nào cũng có cách kiếm sống', !khong.some(n => { lai(n); S.bac = 0; return SH.coAct('viec') || DSAN.conO(n).some(c => !c.du) || (SH.coAct('ngoai') && SH.coAct('ban_nl')); }) && (search == null || !/dd=1/.test(search) || !khong.length), JSON.stringify(kq) + `; ${khong.length} nơi không có việc, bãi hay thú hiền: ${khong.slice(0, 4).map(n => NODE[n].ten).join(', ')}`);
    const nCho = coDan.find(n => { S.node = n; return SH.coAct('ngoai') && SH.coAct('ban_nl') && SH.coAct('viec'); });
    if (nCho) {
      lai(nCho); S.bac = 0; S.tui = { 'Thuốc cầm máu': 1 }; const h = SH.HUONG.find(x => x.id === 'hai_thuoc'), r = h.ngay(); y('hướng hái thuốc lúc túng: hái xong bán luôn, không bán thuốc cầm máu', S.bac > 0 && /bán phần dư/.test(r) && S.tui['Thuốc cầm máu'] === 1, r);
      lai(nCho); S.bac = 1e6; const r2 = h.ngay(); y('… dư tiền thì giữ lại', S.bac === 1e6 && !/bán/.test(r2) && Object.keys(S.tui).length > 0, r2);
      const dem = (id, b) => { lai(nCho); S.bac = b; let c = 0; for (let j = 0; j < 100; j++) if (SH.chonViec({ h }).id === id) c++; return c; }, c1 = dem('hai_thuoc', Math.ceil(MPS.com() * 1.3)), c2 = dem('lam_thue', 0); y('… hơi túng thì vẫn đi hái như đã chọn; sạch túi thì đi kiếm cách khác', c1 > 50 && c2 > 50, `${c1} / ${c2}`);
      lai(nCho); const t = TUH.trang(), v = TUH.dsVat(t.ds[0]).find(v => v.nap > 0 && G('KTE').thuMua(v.it.ten) > 0); if (v) { S.tui = { [v.it.ten]: 1 }; const kh = (DATA.nguyen_lieu['duoc_lieu|1'] || []).find(x => x !== v.it.ten && !KB.du().includes(x)); S.bac = 0; S.tui[kh] = 3; KB.banDu(); y('bán đồ dư: giữ vật còn dùng để phá cảnh', S.tui[v.it.ten] === 1 && S.bac > 0, v.it.ten); }
      const nB = coDan.find(n => { S.node = n; lai(n); return SH.coAct('nv_bang') && SH.coAct('viec') && NVC.conNg().length; }) || nCho; lai(nB); S.bac = 0; const da = []; for (let j = 0; j < 6; j++) { S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); da.push(KB.lamNg()); } y('việc «Kiếm bạc» chạy nhiều lần: ra tiền, không chỉ một cách', S.bac > 0 && new Set(da.map(x => x.split(':')[0])).size > 1, S.bac + ' bạc: ' + da.join(' | '));
      { lai(nCho); const nh = JSON.stringify([S.hp, S.nc, S.tui, S.kn]), z = NVC.tran('san_thu'), P = KB.luongSuc(z), yen = nh === JSON.stringify([S.hp, S.nc, S.tui, S.kn]); let w = 0; for (let j = 0; j < 20; j++) { lai(nCho); S.ngay += 30 * j; const r = G('battle')(z.kho, z.ten, z.lv, { loai: z.loai }); if (r && r.win) w++; }
        const P1 = KB.luongSuc(Object.assign({}, z, { lv: 1 })); y('lượng sức trước khi nhận việc phải đánh: khớp trận thật, không đụng ván', yen && Math.abs(P - w / 20) <= 0.35 && P1 >= P, `lượng ${P}, thật ${w}/20, địch nấc 1: ${P1}`);
        { const cs0 = NV.chiSo, r = []; for (const hs of [1, 4]) { NV.chiSo = function () { const c = Object.assign({}, cs0.apply(this, arguments)); for (const k in c) c[k] *= hs; return c; }; lai(nCho); r.push(KB.luongSuc(z)); } NV.chiSo = cs0; y('… cùng tháng mà mạnh lên thì lượng lại, không dùng số cũ', r[1] > r[0] + 0.5, r.join(' → ')); }
        lai(nCho); S.bac = 0; const c = KB.canNg()[0]; y('… chắc thua thì không nhận', P > 0.3 || !/bang_(san|ho_ve)/.test(c.id), c.id); }
      lai(nCho); S.hp = 1; y('máu thấp thì không nhận việc phải đánh', KB.cachNg().every(c => !/san_du|bang_(san|ho_ve|ap_tieu|loi_dai|bat|giai)/.test(c.id)), KB.cachNg().map(c => c.id).join(' '));
      lai(nCho); S.bac = 60; const t0 = Date.now(), b0 = S.bac, r3 = MP.chay('hai_thuoc', { im: true }); y('nghe mô phỏng hướng hái thuốc: thực tại chỉ mất phí', !r3.err && S.bac === b0 - r3.phi.bac, `${r3.truoc && r3.truoc.bac} → ${r3.sau && r3.sau.bac}, ${Date.now() - t0} ms`);
      lai(nCho); S.bac = 60; const r4 = MP.chay('tu_luyen', { im: true }); y('… hướng tu luyện lúc túng: tự kiếm bạc xen vào', !r4.err && r4.ds.some(d => (d.dong || []).some(x => /bạc/.test(x.t || ''))), `${r4.truoc && r4.truoc.bac} → ${r4.sau && r4.sau.bac}`);
    }
    TG.khoiPhuc(m0);
  },
  // Việc thuê có tên, suất, bảng hái phải nộp dược liệu, khung lời theo mã khoá (viec_thue.js, loi.js)
  viecthue(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const LOI = G('LOI'), THUE = G('THUE'), D = G('DATA_HE').viec_thue, m0 = TG.chup(), dan = Object.keys(DATA.dia_diem).filter(n => NODE[n] && NODE[n].tier !== 'VY');
    const lai = n => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.node = n; S.dd = 'hub'; S.tui = {}; S.bac = 0; S.lamThue = null; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); }, a = DD_ACT.find(x => x.k === 'viec');
    // khung lời
    y('mỗi việc thuê có tên trong kho chữ', D.viec.every(j => LOI.co('thue.' + j.id + '.ten')));
    y('thiếu khoá thì hiện mã khoá và ghi sổ', LOI.t('khong.co') === 'khong.co' && LOI.thieu['khong.co'] === 1); delete LOI.thieu['khong.co'];
    { const M = G('DATA_LOI').muc, p = NPCS.find(p => !p.vo && !p.chet), w = p.tag_w; p.tag_w = { tham: 1 };
      M['thu'] = [{ cau: ['chung {ban}'] }]; M['thu.a'] = [{ cau: ['thường'] }, { khi: 'ta.tham && !nghe.truy_na', cau: ['tham một', 'tham hai', 'cần {gia}'] }];
      const c1 = LOI.noi('thu.a', { p, td: 'trung_lap' }), c2 = LOI.noi('thu.a', { p, td: 'trung_lap' }); y('lời nhân vật: lấy mục khớp nhất, bỏ câu thiếu biến, không lặp liền', /^tham/.test(c1) && /^tham/.test(c2) && c1 !== c2, c1 + ' / ' + c2);
      p.tag_w = {}; y('… không khớp tính cách thì câu thường; không có khoá thì lùi khoá cha', LOI.noi('thu.a', { p }) === 'thường' && /^chung \S/.test(LOI.noi('thu.b.c', { p })), LOI.noi('thu.b.c', { p }));
      y('… xưng hô ra chữ với mọi người', NPCS.filter(q => !q.vo).every(q => ['thu_dich', 'trung_lap', 'tin_can'].every(td => { const z = LOI.xung(q, { td }); return typeof z.toi === 'string' && typeof z.ban === 'string'; }))); y('… thù địch thì gọi «ngươi»', LOI.xung(p, { td: 'thu_dich' }).ban === 'ngươi'); p.tag_w = w; delete M['thu']; delete M['thu.a']; }
    // người chơi
    const kh = dan.filter(n => { lai(n); return !THUE.tot(); }); y('nơi có dân đều có việc nhận được', (search != null && !/dd=1/.test(search)) ? kh.length < dan.length * 0.15 : !kh.length, `${kh.length}/${dan.length}: ${kh.slice(0, 5).map(n => NODE[n].ten).join(', ')}`);
    const n = dan.find(n => { lai(n); const x = THUE.tot(); return x && !x.j.cuu && x.j.suat; }); lai(n); const x = THUE.tot(), com = MPS.com(); S.dd = x.d.id; const t0 = S.tam; G('ddChay')('viec');
    y('làm một việc: được đúng công, tốn khoảng 30% tinh lực, đủ tiền cơm', S.bac === x.bac && S.bac >= com && Math.abs((t0 - S.tam) / mx('tam_luc') - D.tinh_luc) < 0.02, `${a.label(x.d)}; +${S.bac}, tinh lực −${Math.round(t0 - S.tam)}`);
    const b1 = S.bac; S.ay = null; G('ddChay')('viec'); a.run(x.d); y('… mỗi tháng một việc', S.bac === b1 && TH.off(a, x.d) === LOI.t('thue.khoa.da_lam') && !THUE.tot());
    S.ngay += 30; y('… sang tháng nhận lại được', !THUE.daLam() && !!THUE.tot());
    lai(n); S.lamThue = { nha: 'x', k: 'lam', th: TH.idx() }; y('… tháng đã làm công cho nhà NPC thì thôi', !THUE.tot()); S.lamThue = null;
    { lai(n); const mo = THUE.ds(n).filter(z => z.j.suat).reduce((s, z) => s + z.con, 0), ps = NPCS.filter(p => !p.vo && !p.chet).slice(0, 40); let k = 0; const b = ps.map(p => p.bac || 0); ps.forEach(p => { const nn = p.node; p.node = n; if (THUE.npc(p)) k++; p.node = nn; }); const du = THUE.ds(n).filter(z => z.j.suat); y('NPC nhận trước thì hết suất, người sau chỉ còn khuân vác', mo > 0 && k === mo && du.every(z => z.con === 0) && ps.every((p, i) => p.bac > b[i]), `${k} suất / ${ps.length} người`);
      const t = THUE.tot(); y('… người chơi cũng vậy', !t || (t.j.cuu && t.bac >= SK.gia(S, 0)), t ? `${t.j.id} ${t.bac}, cơm ${com}` : 'không còn việc'); const chi = du.find(z => !THUE.ds(n).some(q => q.d.id === z.d.id && q.j.cuu)); if (chi) y('… nơi hết suất thì nút khoá, nói lý do', TH.off(a, chi.d) === LOI.t('thue.khoa.het_suat')); }
    // bảng: hái phải nộp
    const nb = dan.find(n => { lai(n); return SH.coAct('nv_bang') && NVC.conNg().includes('hai_thuoc'); });
    if (nb) { lai(nb); const v = NVC.CF.viec.hai_thuoc, ds = DATA.nguyen_lieu['duoc_lieu|1'], nop = Math.round(v.nop * (0.65 + 0.7 * RNG.bam(['nop', S.node, TH.idx(), v.ten].join('|'))) * 20) / 20; S.tui[ds[0]] = nop - 0.25; const r = NVC.lamNg('hai_thuoc'); y('bảng: chưa đủ dược liệu thì không trả công, không mất món nào', r === false && S.bac === 0 && S.tui[ds[0]] === nop - 0.25 && NVC.conNg().includes('hai_thuoc'));
      S.tui[ds[1]] = 2.25; const r2 = NVC.lamNg('hai_thuoc'); y('… đủ thì nộp đúng số, nhận công', r2 === true && S.bac === NVC.tien(S.nac, 'hai_thuoc') && Math.abs(ds.reduce((s, t) => s + (S.tui[t] || 0), 0) - 2) < 1e-6, `+${S.bac}, còn ${JSON.stringify(S.tui)}`);
      lai(nb); S.bac = 60; S.tui[ds[0]] = 5; y('… mô phỏng để dành dược liệu cho việc ở bảng', !KB.du().includes(ds[0])); S.bac = 0; y('… hết tiền cơm thì bán', KB.canGiu().has(ds[0]) || KB.du().includes(ds[0])); }
    { const p = NPCS.find(p => !p.vo && !p.chet), dg = G('VIEC').diemGan; G('VIEC').diemGan = () => []; TG.khoiPhuc(m0); const c0 = NVC.dem.hai_thuoc || 0; TH.thangQua(true); y('NPC không có bãi dược trong tầm thì không nhận việc hái', (NVC.dem.hai_thuoc || 0) === c0); G('VIEC').diemGan = dg; }
    // giá
    lai(n); y('dược liệu bán lẻ có giá, mua đắt hơn bán', DATA.nguyen_lieu['duoc_lieu|1'].every(t => KTE.thuMua(t) >= 2 && KTE.giaVat(t) > KTE.thuMua(t)) && SH.chao('duoc_lieu').gia >= KTE.giaVat(SH.chao('duoc_lieu').ten) * 0.8, KTE.giaVat(DATA.nguyen_lieu['duoc_lieu|1'][0]) + ' / ' + KTE.thuMua(DATA.nguyen_lieu['duoc_lieu|1'][0]));
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Bước 1.3 (the_gioi/160 T1): cách tu chặng 1–7
  dot13(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const CTU = G('CTU'), LOI = G('LOI'), chay = G('ddChay'), m0 = TG.chup(), dan = Object.keys(DATA.dia_diem).filter(n => NODE[n] && NODE[n].tier !== 'VY'), noiDau = S.node;
    const vao = (n, nac) => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.node = n; S.dd = 'hub'; datNac(nac); S.th = { tien: {}, nac, moc: 0, mg: true }; S.dp.td = 0; S.tui = {}; S.bac = 5000; S.lamThue = null; S.thue = null; S.phongTu = null; S.viecThang = null; S.ct_thang = null; TUH.hut(); TUH.ngo(); S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); };
    const tong = () => TUH.trang().ds.reduce((s, t) => s + (S.th.tien[t] || 0), 0), dv = () => (mx('tam_luc') - S.tam) / (TUH.CF.tam * mx('tam_luc') * G('TH').heGiam()), b = () => TUH.tocBuoc(), gan = (a, c, e) => Math.abs(a - c) <= (e || 0.35);
    y('mọi cách tu có tên trong kho chữ', CTU.DS.every(c => LOI.co(c.ten)));
    y('môi trường đo có chạy phần đăng ký muộn (NPC mua vật, thuê phòng, chọn cách tu)', !!(CN.hd.th_an_vat && CN.hd.tu_phong && CN.hd.tu_cach));
    // tĩnh toạ cơ bản: nơi nào cũng có, ×0,6; từ nấc 8 nút cũ
    vao(noiDau, 6); { const t = 'Nội khí', cu = S.th.tien[t] || 0; TUH.bam(t); y('bấm ở tab: tĩnh toạ ×0,6, tốn 10 % tinh lực', gan(S.th.tien[t] - cu, b() * 0.6, 0.11) && gan(dv(), 1, 0.05), cu + ' → ' + S.th.tien[t] + ' %'); }
    { vao(noiDau, 3); const h = TUH.html(); y('… không có nút «Tu hành» chung, liệt kê cách tu', !/>Tu hành<\/button>/.test(h) && h.includes(LOI.t('tu.o_day'))); vao(noiDau, 8); const t = 'Mạch', cu = S.th.tien[t] || 0, c = b(); TUH.bam(t); y('… nấc 8: vận công đẩy «Mạch» đủ bước (không ×0,6)', gan(S.th.tien[t] - cu, Math.round(c * 10) / 10, 0.11), cu + ' → ' + S.th.tien[t]); }
    // từng cách: tiến = bước × hệ số × phần tinh lực đã tốn
    const thu = (nac, id) => { for (const n of dan) { vao(n, nac); if (id === 'tham_ngo') S.kn = Object.assign({}, S.kn, { [Object.values(G('KN').BY).find(k => k.loai === 'tam_phap').id]: { tang: 1, td: 0 } }); const x = CTU.ds().find(x => x.c.id === id && !x.off); if (!x) continue; S.dd = x.d.id; const bac = S.bac, u = b(), t = tong(); chay(x.a.k); const them = tong() - t; if (S.nac !== nac) continue; return { them, dung: u * x.hs * dv(), dv: dv(), hs: x.hs, bac: S.bac - bac, noi: NODE[n].ten, k: x.a.k }; } return null; };
    for (const [nac, id] of [[1, 'lao_dong'], [1, 'hoc_quyen'], [3, 'viec_nang'], [3, 'moc_nhan'], [3, 'luan_vo'], [3, 'ngam_thuoc'], [6, 'tinh_toa'], [6, 'tham_ngo'], [6, 'nghe_giang']]) {
      const r = thu(nac, id); y(`${LOI.t('tu.' + id + '.ten')}: tiến đúng hệ số`, r && r.them > 0 && r.them >= r.dung - 0.4 && r.them <= r.dung * 1.85, r ? `${r.k} ở ${r.noi}: +${r.them.toFixed(1)} % / ${r.dv.toFixed(1)} phần, ×${r.hs}, bạc ${r.bac}` : 'không nơi nào có');   // tới 1,8 = đúng đạo × hợp nơi chốn
      if (r && /lao_dong|viec_nang/.test(id) && r.k === 'viec') y('… có công', r.bac > 0, r.bac); if (r && id === 'ngam_thuoc') y('… tốn tiền thuốc', r.bac < 0, r.bac);
    }
    { const n = dan.find(n => { vao(n, 3); return CTU.ds().some(x => x.c.id === 'ngam_thuoc'); }); if (n) { vao(n, 3); const t = (DATA.nguyen_lieu['duoc_lieu|1'] || []).find(t => !KB.canGiu().has(t)); S.tui = { [t]: 2 }; const x = CTU.ds().find(x => x.c.id === 'ngam_thuoc'), bac = S.bac; S.dd = x.d.id; chay(x.a.k); y('ngâm thuốc: có dược liệu trong túi thì dùng, không tốn bạc', Math.abs(S.tui[t] - (2 - window.slCan(t, 1, 'tu'))) < 1e-6 && S.bac === bac, JSON.stringify(S.tui)); } }
    { const n = dan.find(n => { vao(n, 6); return CTU.ds().some(x => x.c.id === 'nghe_giang'); }); if (n) { vao(n, 6); const x = CTU.ds().find(x => x.c.id === 'nghe_giang'); S.dd = x.d.id; chay(x.a.k); S.dang = null; S.ay = null; y('nghe giảng: mỗi tháng một lần, lần sau chỉ như tĩnh toạ', CTU.xet('hoc', x.d).hs === CTU.CF.co_ban); S.ngay += 30; y('… sang tháng lại được', CTU.xet('hoc', x.d).hs > 1); } }
    // không tính hai lần, bị từ chối thì không tiến
    { vao(noiDau, 3); const a = DD_ACT.find(a => a.k === 'viec'), x = G('THUE').tot(); if (x) { S.dd = x.d.id; a.run(x.d); const t = tong(); a.run(x.d); y('việc thuê bị từ chối (đã làm tháng này) thì không tiến', tong() === t); } }
    { const n = dan.find(n => { vao(n, 3); return CTU.ds().some(x => x.a.k === 'cs_ngam'); }); if (n) { vao(n, 3); S.bac = 0; const x = SH.coAct('cs_ngam'), t = tong(); DD_ACT.find(a => a.k === 'cs_ngam').run(x); y('ngâm thuốc mà không có bạc lẫn dược liệu thì không tiến', tong() === t && S.bac === 0); } }
    { vao(noiDau, 2); const o = S.th.tien, ds = TUH.trang().ds; TUH.them(5, [ds[1]]); y('việc đẩy đúng thanh của nó', o[ds[1]] === 5 && !o[ds[0]]); o[ds[1]] = TUH.binhCanh(ds[1]) - 1; const r = TUH.them(5, [ds[1]]); y('… không tràn sang thanh khác, không vượt bình cảnh', o[ds[1]] <= TUH.binhCanh(ds[1]) && Object.keys(r).join() === ds[1], JSON.stringify(r)); ds.forEach(t => { o[t] = TUH.binhCanh(t); }); y('… kẹt cả thì không thêm', !Object.keys(TUH.them(5, '*')).length); }
    // tốc độ người chơi: một tháng dồn hết tinh lực, đúng chỗ so với nút cũ (10 lượt × 100 %)
    const cay = nac => { const n = dan.find(n => { vao(n, nac); return CTU.ds().some(x => x.hs >= 1); }); vao(n, nac); let t = 0; const cu = 10 * b(); for (let j = 0; j < 20 && S.tam > 1; j++) { S.th.tien = {}; S.dang = null; S.ay = null; S.hp = mx('khi_huyet'); const x = CTU.ds().find(x => !x.off); if (x) { S.dd = x.d.id; const s = S.tam; chay(x.a.k); t += tong(); if (S.tam >= s) break; } else { if (S.tam < TUH.CF.tam * mx('tam_luc')) break; TUH.bam(TUH.trang().ds[0]); t += tong(); } if (S.nac !== nac) return null; } return { ti: t / cu, noi: NODE[n].ten }; };
    for (const nac of [1, 2, 5]) { const r = cay(nac); y(`nấc ${nac}: tu đúng chỗ cả tháng bằng 0,6–1,5 lần nút cũ`, r && r.ti >= 0.6 && r.ti <= 1.5, r && `×${r.ti.toFixed(2)} ở ${r.noi}`); }
    { vao(noiDau, 3); G('AY').bom(); /* gieo tính cách trước, không thì sang tháng mới gieo và chuyên tâm đổi giữa chừng */ const t0 = tong(); TH.thangQua(true); y('để dư cả tháng không tự tu', S.nac === 3 && Math.abs(tong() - t0) < 0.01, `${t0.toFixed(1)} → ${tong().toFixed(1)} %`); }
    // phòng tu, đói: tính cả vào lượt bấm
    { vao(noiDau, 3); const u = b(); S.phongTu = [TH.idx(), 'tinh_that']; y('thuê phòng tu thì bấm tu nhanh hơn thật', gan(b() / u, G('GC').CF.phong.tinh_that.hs, 0.01), (b() / u).toFixed(2)); S.phongTu = null; }
    // mô phỏng
    { const h = SH.HUONG.find(h => h.id === 'tu_luyen'), loi = []; for (const nac of [1, 3, 6]) for (const n of dan.slice(0, 12)) { vao(n, nac); const t = tong(); const s = h.ngay(); if (!s || !(tong() > t || S.nac > nac || S.dang || S.ay || S.chet || !CTU.ds().some(x => !x.off && !x.c.duoc))) loi.push(NODE[n].ten + ' nấc ' + nac + ': ' + s); } y('mô phỏng: nơi có việc luyện thì hướng tu luyện tiến', !loi.length, loi.slice(0, 3).join(' | ')); vao(noiDau, 3); y('… nói rõ cách tu', !!h.ngay()); }
    // NPC
    TG.khoiPhuc(m0); { const c0 = Object.assign({}, CTU.dem), v0 = TUH.dem.vat; for (let m = 0; m < 6; m++) { S.dang = null; S.ay = null; S.hp = mx('khi_huyet'); S.bac = 500; TH.thangQua(true); } const o = Object.keys(CTU.dem).filter(k => /^npc_/.test(k) && CTU.dem[k] > (c0[k] || 0)); y('NPC tự chọn nhiều cách tu', o.length >= 5, o.map(k => k.slice(4) + ' ' + (CTU.dem[k] - (c0[k] || 0))).join(', ')); y('NPC mua vật phá bình cảnh', TUH.dem.vat > v0, TUH.dem.vat - v0);
      y('… nơi vắng thì tĩnh toạ, nấc 8 không đổi tốc độ', CTU.hsNpc({ nac: 8 }) === 1 && CTU.hsNpc({ nac: 3 }) < 1); y('… không ai âm bạc vì tu', NPCS.every(p => p.vo || p.chet || !(p.bac < -1)) ); }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Bước 1.4 (the_gioi/165 C2): hành động theo tình hình của nơi, NPC dùng chung
  dot14(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const THI = G('THI'), LOI = G('LOI'), CO = G('CO'), DS = G('DS'), NL = G('TN').nl, m0 = TG.chup(), dan = Object.keys(DATA.dia_diem).filter(n => NODE[n] && NODE[n].tier !== 'VY'), T0 = S.ngay;
    const vao = (n, f) => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.node = n; S.dd = 'hub'; datNac(5); S.tui = {}; S.bac = 5000; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); S.viecThang = null; THI.d(); S.kho = S.kho || {}; if (f) f(); CO.quen(); };
    const co = k => CO.co(k, { nut: S.node }), dat = an => { const s = DS.tao()[S.node]; s.an = an; s.x = 0; CO.quen(); }, noi = k => (DATA.dia_diem[S.node].dia_diem || []).find(d => DD_ACT.find(a => a.k === 'hd_' + k).ok(d)), act = k => DD_ACT.find(a => a.k === 'hd_' + k), hub = k => THI.oHub().some(a => a.k === 'hd_' + k);
    const manh = () => { datNac(16); delete S.dauVan; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); };   // đủ sức thắng: ở đây kiểm phần thưởng, không kiểm độ khó
    // tới tháng có cờ (cờ lịch chỉ phụ thuộc tháng)
    const toi = (k, dk) => { for (let m = 0; m < 12; m++) for (const n of dan) { vao(n, () => { S.ngay = T0 + 30 * m; }); if (co(k) && (!dk || dk(n))) return n; } return null; };
    const lam = k => { const x = noi(k); if (!x) return false; S.dd = x.id; const off = TH.off(act(k), x); if (off) return off; act(k).run(x); return true; };
    // lịch
    { const dem = {}, hoi = {}; for (let m = 0; m < 12; m++) { S.ngay = T0 + 30 * m; for (const n of dan) { if (THI.phien(n)) dem[n] = (dem[n] || 0) + 1; if (THI.hoi(n)) hoi[n] = (hoi[n] || 0) + 1; } } y('phiên chợ: mỗi nơi có phiên đều 4 lần một năm, không nơi nào quanh năm', Object.keys(dem).length > 5 && Object.values(dem).every(x => x === 4), Object.keys(dem).length); y('hội: mỗi nơi đúng một lần một năm', Object.keys(hoi).length > 5 && Object.values(hoi).every(x => x === 1), Object.keys(hoi).length); TG.khoiPhuc(m0); }
    // yên và loạn: danh sách khác nhau, cả người chơi lẫn NPC
    { const n = dan.find(n => { vao(n); return DS.xem(n) && noi('bao_ke') === undefined || co('phien_cho'); }) || dan[0], q = dan.find(n => { vao(n); return (DATA.dia_diem[n].dia_diem || []).some(d => ddRe(d, /quan_tro/)) && ADJ[n]; });
      vao(q); dat(80); const p = NPCS.find(p => !p.vo && !p.chet), a = [THI.oHub().map(x => x.k).join(), THI.dsNpc(p, q).join()], quan = DATA.dia_diem[q].dia_diem.find(d => ddRe(d, /quan_tro/)), nghi = DD_ACT.find(x => x.k === 'nghi'); S.thi.khach = {}; const ng0 = nghi.ok(quan) || co('het_cho');
      dat(10); const b = [THI.oHub().map(x => x.k).join(), THI.dsNpc(p, q).join()]; y('cùng một nơi, yên và loạn ra danh sách khác nhau', !/hoi_cua/.test(a[0]) && /hoi_cua/.test(b[0]) && /dep_loan/.test(b[0]) && /lanh_nan/.test(b[0]), b[0]); y('… NPC cũng vậy', !/hoi_cua/.test(a[1]) && /hoi_cua/.test(b[1]) && /lanh_nan/.test(b[1]), b[1]);
      y('… loạn thì quán đóng cửa, thay bằng xin trốn trong hầm', ng0 && !nghi.ok(quan) && act('tim_cho_ngu').ok(quan) && /hầm/.test(act('tim_cho_ngu').label(quan)));
      dat(35); y('… bất ổn: dẹp loạn được, chưa hôi của được', hub('dep_loan') && !hub('hoi_cua')); }
    { let so = 0, hong = ''; for (const n of dan.slice(0, 40)) for (const an of [80, 35, 10]) { vao(n); if (DS.xem(n)) dat(an); for (const x of DATA.dia_diem[n].dia_diem || []) DD_ACT.forEach(a => { try { if (a.ok(x)) { TH.off(a, x); if (typeof a.label === 'function') a.label(x); so++; } } catch (e) { hong = hong || a.k + '@' + x.id + ' ' + e.message; } }); } y('mọi nút ở mọi nơi, lúc yên lẫn lúc loạn, đều tính được khoá và nhãn', so > 100 && !hong, hong || so); }
    // hết chỗ
    { const n = dan.find(n => { vao(n); return (DATA.dia_diem[n].dia_diem || []).some(d => ddRe(d, /quan_tro/)); }); vao(n); dat(80); S.thi.khach = { [n]: 99 }; const x = DATA.dia_diem[n].dia_diem.find(d => ddRe(d, /quan_tro/)); y('quán hết phòng: không còn nút nghỉ trọ, có việc tìm chỗ ngủ', co('het_cho') && !DD_ACT.find(a => a.k === 'nghi').ok(x) && act('tim_cho_ngu').ok(x));
      y('… nơi khác trong nút không bị ảnh hưởng', !CO.co('het_cho', { nut: n, noi: (DATA.dia_diem[n].dia_diem.find(d => !ddRe(d, /(quan_tro|tuu_lau)/)) || {}).id }));
      S.dd = x.id; act('tim_cho_ngu').run(x); const b = S.bac, t = TH.idx(); y('… giành phòng: trả tiền, sang tháng', G('HDC').chon(0) && S.bac < b && TH.idx() === t + 1, b - S.bac);
      vao(n); S.thi.khach = { [n]: 99 }; const p = Object.assign({}, NPCS.find(p => !p.vo && !p.chet), { node: n, bac: 400 }), r = THI.ngu(p, 20); y('… NPC tự chọn giành phòng, chuồng ngựa hay ngủ ngoài', ['diem', 'chuong', 'ngoai'].includes(r), r); S.thi.khach = {}; y('… còn phòng thì như thường', THI.con(n) <= 0 || (THI.ngu(p, 20) === null && S.thi.khach[n] === 1)); }
    // phiên chợ
    { const n = toi('phien_cho'); y('có nơi đang phiên', !!n); const vat = ['khoang|1', 'khoang|2', 'yeu_thu|1', 'yeu_thu|2'].reduce((r, k) => r.concat(DATA.nguyen_lieu[k] || []), []).find(t => { S.tui = { [t]: 3 }; return KTE.giaVat(t) > 5 && G('KB').du().includes(t); }); S.tui = { [vat]: 3 }; const b = S.bac, r = lam('bay_sap'), v = S.bac - b; y('bày sạp: bán gần giá thật, hơn hẳn giá thu mua', r === true && v > KTE.thuMua(vat) * 3 * 1.4 && v <= KTE.giaVat(vat) * 3 && !S.tui[vat], v + ' / ' + KTE.thuMua(vat) * 3); S.tui = { [vat]: 3 }; y('… mỗi tháng một lần', lam('bay_sap') !== true);
    }
    { const n = toi('phien_cho'); const id = Object.keys(NL).find(id => NL[id].d === 1 && NL[id].g === 'duoc_lieu'), m = dan.find(m => m !== n); S.kho = { [m]: { [id]: 5 } }; S.thi.t = null; const KB = G('KB'), bn = KB.banNpc; KB.banNpc = () => 0; THI.thang(); KB.banNpc = bn; y('thương nhân phương xa: hàng lấy thật từ nơi khác', (S.thi.xa[n] || []).includes(id) && S.kho[n][id] >= 1 && (S.kho[m][id] || 0) < 5, JSON.stringify(S.thi.xa[n])); }
    { const n = toi('phien_cho'), id = Object.keys(NL).find(id => NL[id].d === 1 && NL[id].g === 'duoc_lieu'); S.kho[n] = { [id]: 1 }; S.thi.xa = { [n]: [id] }; const b = S.bac; lam('khach_xa'); G('HDC').chon(0); y('… mua được, trừ bạc và kho', S.tui[NL[id].t] === 1 && S.bac < b && !S.kho[n][id]); }
    // chợ thiếu hàng
    { const n = dan.find(n => { vao(n); return (DATA.dia_diem[n].dia_diem || []).some(d => /^phuong_thi/.test(d.id)); }); vao(n); const m = dan.find(m => m !== n), id = Object.keys(NL).find(id => NL[id].d === dai(S.nac) && NL[id].g === 'duoc_lieu'); S.kho = { [m]: { [id]: 1 } }; y('chợ dưới 3 loại hàng thì thiếu', co('can_hang')); lam('dat_hang'); const b = S.bac; G('HDC').chon(0); y('đặt hàng: trả trước, hàng rời kho nơi kia', S.bac < b && S.thi.dat.length === 1 && !(S.kho[m][id] > 0)); y('… chưa tới thì chưa lấy được', !G('HDC').chon(0) && !S.tui[NL[id].t]); S.ngay += 60; S.kho[n] = { a1: 1, a2: 1, a3: 1 }; y('… chợ đủ hàng vẫn thấy việc lấy hàng', !co('can_hang') && !!noi('dat_hang')); lam('dat_hang'); G('HDC').chon(0); y('… tới hẹn thì lấy được', S.tui[NL[id].t] === 1 && !S.thi.dat.length); }
    // loạn
    { const n = dan.find(n => { vao(n); return SHU.hc(n) && DS.xem(n); }); vao(n); dat(10); let b = S.bac, x = DS.xem(n).an; THI.chayHub('hd_hoi_cua'); y('hôi của: được bạc, nơi này loạn thêm', S.bac > b && DS.xem(n).an < x, S.bac - b); y('… một tháng một lần', THI.khoa('hoi_cua') !== '');
      let ok = null; for (let j = 0; j < 12 && !ok; j++) { vao(n); R.v = hat(j); manh(); dat(35); STL.so(SHU.hc(n)).bac = 9000; b = S.bac; x = DS.xem(n).an; const h = (S.qh[SHU.hc(n)] || {}).hc || 0; THI.chayHub('hd_dep_loan'); if (S.bac > b) ok = { bac: S.bac - b, an: DS.xem(n).an > x, hc: S.qh[SHU.hc(n)].hc > h, quy: STL.so(SHU.hc(n)).bac }; } y('dẹp loạn: thắng thì được thưởng từ ngân khố, yên hơn, hảo cảm tăng', ok && ok.an && ok.hc && ok.quy === 9000 - ok.bac, JSON.stringify(ok)); }
    { const n = dan.find(n => { vao(n); dat(35); return !!noi('bao_ke'); }); let thang = null, thua = 0; for (let j = 0; j < 12; j++) { vao(n); manh(); dat(35); R.v = hat(j); const ks = QT.chu(n), tong = () => (ks.length ? ks.reduce((a, k) => a + STL.so(k).bac, 0) : S.quyTT); QT.gom(); ks.forEach(k => { STL.so(k).bac = 1e5; }); if (!ks.length) S.quyTT = 1e5; const q0 = tong(), b = S.bac, r = lam('bao_ke'); if (r === true && S.bac > b) thang = [S.bac - b, Math.round(q0 - tong())]; else if (r === true) thua++; } y('bảo kê: tiền công lấy từ ngân khố nơi đó', thang && thang[1] === thang[0], JSON.stringify([thang, thua])); }
    { const n = dan.find(n => { vao(n); return NPCS.filter(p => !p.vo && !p.chet && p.node === n).length >= 2; }); vao(n); const ds = NPCS.filter(p => !p.vo && !p.chet && p.node === n && !(p.giam > 0)).slice(0, 2); ds.forEach(p => { p.bac = 0; p.nhin = 1; }); act('phat_chan').run(THI.HUB); y('phát chẩn: người đói có tiền cơm', S.bac < 5000 && ds.every(p => p.bac >= SK.gia(p, 0)), 5000 - S.bac); }
    { const n = toi('le_hoi', n => NPCS.some(p => !p.vo && !p.chet && p.node === n)), b = S.bac; y('hội: có việc đi hội ở phố chính', hub('du_hoi')); THI.chayHub('hd_du_hoi'); y('… tốn bạc, một tháng một lần', S.bac < b && THI.khoa('du_hoi') !== ''); }
    { vao(dan[0]); S.tag = S.tag.filter(t => t !== 'an_than'); act('cai_trang').run({}); y('cải trang: có thẻ ẩn thân', S.tag.includes('an_than')); }
    { const n = dan.find(n => { vao(n); return !!noi('ngam_suoi'); }); if (n) { vao(n); S.hp = 10; lam('ngam_suoi'); y('ngâm suối nóng: hồi khí huyết', S.hp > 10, S.hp); } const q = dan.find(n => { vao(n); return THUE.ds(n).some(x => x.j.id === 'phu_mo'); }); y('nơi gần mỏ có việc phu mỏ', !!q, q && NODE[q].ten); y('… nơi không có mỏ thì không', dan.every(n => CO.nut(n).mo || !THUE.ds(n).some(x => x.j.id === 'phu_mo'))); }
    // dấu «mới»
    { const n = dan.find(n => { vao(n); return DS.xem(n); }); vao(n); dat(80); S.thi.moi = {}; THI.moi('hd_du_hoi', 'hub'); y('dấu mới: lần đầu tới không đánh dấu', !THI.moi('hd_hoi_cua', 'hub')); S.thi.moi = {}; THI.moi('hd_du_hoi', 'hub'); S.ngay += 30; y('… tháng sau có việc mới thì đánh dấu, việc cũ thì không', THI.moi('hd_hoi_cua', 'hub') && !THI.moi('hd_du_hoi', 'hub') && !THI.moi('nghi', 'hub')); S.thi.moi = {}; THI.xem('hub'); S.ngay += 30; y('… lần trước chưa có việc nào theo tình hình thì vẫn nhận ra việc mới', THI.moi('hd_hoi_cua', 'hub') && !THI.moi('hd_nghe_khach', 'quan_tro')); }
    // NPC: cho nhiều nơi loạn, xem họ xử sự khác nhau
    TG.khoiPhuc(m0); { const c0 = Object.assign({}, THI.dem), hon = k => (THI.dem[k] || 0) - (c0[k] || 0); const VL = ['npc_hoi_cua', 'npc_dep_loan', 'npc_lanh_nan', 'npc_bao_ke']; for (let m = 0; m < 14 && (m < 4 || !VL.every(k => hon(k) > 0)); m++) { dan.forEach((n, j) => { const s = DS.tao()[n]; if (s) { s.an = j % 2 ? 10 : 80; s.x = j % 2 ? 50 : 0; } }); S.dang = null; S.ay = null; S.hp = mx('khi_huyet'); S.bac = 500; TH.thangQua(true); } y('NPC khi loạn: người hôi của, người dẹp loạn, người lánh đi, người bảo kê', ['npc_hoi_cua', 'npc_dep_loan', 'npc_lanh_nan', 'npc_bao_ke'].every(k => hon(k) > 0), Object.keys(THI.dem).filter(k => hon(k)).map(k => k.replace('npc_', '') + ' ' + hon(k)).join(', ')); y('… không ai âm bạc', NPCS.every(p => p.vo || p.chet || !(p.bac < -1))); }
    TG.khoiPhuc(m0); { const c0 = Object.assign({}, THI.dem); for (let m = 0; m < 6; m++) { S.dang = null; S.ay = null; S.hp = mx('khi_huyet'); S.bac = 500; TH.thangQua(true); } y('NPC lúc bình thường cũng dùng việc theo tình hình', ['npc_chuong', 'hang_xa', 'npc_dat_hang'].filter(k => (THI.dem[k] || 0) > (c0[k] || 0)).length >= 2); }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Đợt 1.5: chính sách nơi chốn, phe, thẻ «Nơi này» (the_gioi/164 P1–P2)
  dot15(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    if (!/dd=1/.test(search == null ? '?dd=1' : search)) { y('ngoài bản thử: không bật', !window.CSN); const c0 = NPCS.length; sauThang(3); y('… mà qua tháng vẫn chạy', NPCS.length >= c0); return; }
    const CSN = G('CSN'), CO = G('CO'), CC = G('CC'), DS = G('DS'), LOI = G('LOI'), T = CSN.THANH, m0 = TG.chup(), D = G('DATA_HE').chinh_sach, dan = DATA.ban_do.nut.map(n => n.id).filter(CSN.co);
    const dat = (n, o) => { Object.assign(CSN.tao(n).v, o); CO.quen(); }, ve = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; CO.quen(); };
    y('đủ 19 nơi, mỗi nơi có dữ liệu riêng', dan.length === 19 && dan.every(n => D.noi[n]), dan.length);
    { const a = JSON.stringify(S); dan.forEach(n => { CSN.v(n, 'thue'); CSN.tom(n); CSN.the(n); CO.nut(n); }); y('đọc chính sách, cờ, thẻ không đổi ván', JSON.stringify(S) === a); }
    dan.forEach(n => CSN.tao(n));
    y('mỗi nơi 7 thanh trong 0–100', dan.every(n => { const o = S.tgx.cs[n]; return ['thue', 'tri', 'cua', 'vo', 'hang', 'noi'].every(k => o.v[k] >= 0 && o.v[k] <= 100) && !!o.ng; }));
    y('mỗi nơi 2–4 phe', dan.every(n => { const l = CSN.phe(n).length; return l >= 2 && l <= 4; }), dan.map(n => CSN.phe(n).length).join(''));
    { const kh = n => T.map(t => CSN.khoang(CSN.v(n, t))).join(''), x = []; dan.forEach(a => Object.keys(ADJ[a]).filter(b => a < b && CSN.co(b)).forEach(b => { if (kh(a) === kh(b)) x.push(NODE[a].ten + '=' + NODE[b].ten); })); y('không hai nơi kề nhau giống hệt (theo chữ người chơi thấy)', !x.length, x.join(', ')); }
    // thuế
    { const n = 'NODE_40'; S.node = n; dat(n, { thue: 100 }); const g1 = G('GV').gia, id = Object.keys(G('TN').nl)[0], c = g1(id, n), h1 = CSN.heThue(n), a1 = CSN.an(n); dat(n, { thue: 0 }); y('thuế nặng: giá chợ cao hơn, thu nhiều hơn, an ninh kém hơn', c > g1(id, n) && h1 === 1.5 && CSN.heThue(n) === 0.5 && a1 < CSN.an(n), c + ' / ' + g1(id, n)); ve(); }
    { const n = 'NODE_02', k = SHU.chi(n), thu = v => { ve(); dan.forEach(CSN.tao); dat(n, { thue: v }); TH.npcThang(); return G('STL').so(k).v; }   /* .v = thu tháng; số dư còn lẫn tiền mua hàng, trả việc (200 T4) */; const a = thu(100), b = thu(0); y('ngân khố của thế lực giữ nơi: thuế nặng thu hơn thuế nhẹ', a > b, Math.round(a) + ' / ' + Math.round(b)); ve(); }
    // cửa: người chơi
    { const n = 'NODE_40', g = CC.congNut(n), ly = (v, f) => { ve(); S.node = n; S.tag = S.tag.filter(t => t !== 'an_than'); if (S.da_qua) delete S.da_qua[g.key]; S.qh[g.k] = { hc: 0, th: 0 }; dat(n, { cua: v }); if (f) f(); return CC.lyDo(g, 'vao'); };
      y('cửa bỏ ngỏ: vào thẳng', !ly(5).length); y('cửa có kiểm: khai báo lần đầu', ly(50).join() === 'lan_dau'); y('cửa đóng: người lạ bị chặn', ly(95).includes('cua_dong'));
      const gan = CC.CF.thuTh - 5; y('thù nhỏ: cửa gắt chặn, cửa thường không', ly(75, () => { S.qh[g.k].th = gan; }).includes('thu_han') && !ly(50, () => { S.qh[g.k].th = gan; }).includes('thu_han'));
      const cu = d => () => { (S.da_qua || (S.da_qua = {}))[g.key] = S.ngay - d; }; S.ngay = Math.max(S.ngay, 1); y('cửa gắt: lâu không tới phải khai lại, mới tới thì không', ly(70, cu(200)).includes('lan_dau') && !ly(70, cu(30)).length); y('cửa đóng: đã được cho qua thì lần sau vào được', !ly(95, cu(30)).length); ve(); }
    // cửa: NPC
    { const n = 'NODE_40', kq = v => { ve(); dat(n, { cua: v }); S.ccn = {}; NPCS.filter(p => !p.vo && !p.chet && p.node !== n && ADJ[n][p.node]).forEach(p => { p.qc = {}; p.bac = 3000; CC.npcDi(p, n); }); return Object.assign({}, S.ccn); }; const a = kq(95), b = kq(5); y('NPC lạ gặp cửa đóng thì phải tìm cách, cửa ngỏ thì qua', a.ly_cua_dong > 0 && !b.ly_cua_dong && !b.nop_phi, JSON.stringify([a, b])); ve(); }
    // trị an, võ
    { const n = 'NODE_40'; const x = (o, l) => { dat(n, o); return CSN.heBat(l, n); }; y('trị an nghiêm: trộm dễ bị bắt; mặc kệ võ: đánh nhau không bị bắt', x({ tri: 90 }, 'trom') > 1 && x({ tri: 10 }, 'trom') < 1 && x({ vo: 90 }, 'thach') === 0 && x({ vo: 5 }, 'thach') > 1); ve(); }
    { const p = NPCS.find(p => !p.vo && !p.chet && !(p.giam > 0) && CSN.co(p.node)), thu = v => { ve(); const q = NPCS[p.id]; S.node = q.node; dat(q.node, { vo: v, thue: 50 }); S.bac = 5000; S.hp = mx('khi_huyet'); const c = CSN.dem.phat_vo || 0, k = CSN.chu(q.node), t0 = (S.qh[k] || {}).th || 0; R.v = hat(1); G('npcAct')(q.id, 'dau'); return { phat: (CSN.dem.phat_vo || 0) - c, bac: 5000 - S.bac, th: ((S.qh[k] || {}).th || 0) - t0 }; }; const a = thu(5), b = thu(30), c = thu(50), d = thu(95); y('gây sự: cấm thì phạt nặng và mang thù, hạn chế thì phạt nhẹ, có chừng thì không phạt', a.phat === 1 && a.th >= CSN.CF.thVo && b.phat === 1 && a.bac > b.bac && !c.phat, JSON.stringify([a, b, c, d])); y('… mặc kệ: nơi đó không để bụng', !d.phat && d.th <= 0); ve(); }
    // cờ, thẻ, tin đã biết
    { const n = 'NODE_40'; dat(n, { thue: 70, tri: 70, cua: 70, vo: 10 }); const c = k => CO.co(k, { nut: n }); y('cờ theo thanh', c('thue_nang') && c('tri_an_nghiem') && c('cua_gat') && c('vo_cam') && !c('vo_tha')); dat(n, { vo: 90 }); y('… đổi thanh thì đổi cờ', c('vo_tha') && !c('vo_cam')); ve(); }
    { const n = 'NODE_40'; S.node = n; const r = CSN.the(n); y('thẻ: người đứng đầu, 4 lệ, phe; không lộ số', r.length >= 6 && r.every(x => x.ten && x.phu && !/\d/.test(x.ten + x.phu)), r.map(x => x.ten).join(' | ')); S.node = 'NODE_02'; delete (SHU.tgx().csT || {})[n]; y('nơi chưa tới: chưa biết lệ', CSN.tom(n) === ''); CSN.ghiTin(n); S.ngay += 90; const a = CSN.tom(n); dat(n, { thue: 0 }); y('nghe rồi: giữ tin cũ, ghi bao lâu', a && CSN.tom(n) === a && /3 tháng/.test(a), a); ve(); }
    // cân nhắc: mỗi quý, có quán tính
    { dan.forEach(CSN.tao); let to = 0, lan = {}, doi = 0, ho = 0; for (let m = 0; m < 12; m++) { const a = {}, l = {}; dan.forEach(n => { a[n] = Object.assign({}, S.tgx.cs[n].v); l[n] = S.tgx.cs[n].dau + '|' + (CO.co('hon_loan', { nut: n }) ? 1 : 0) + (S.tgx.cs[n].lon || ''); }); sauThang(1); dan.forEach(n => { const o = S.tgx.cs[n]; let x = 0; T.forEach(t => { const d = Math.abs(o.v[t] - a[n][t]); if (d) x = 1; if (d > 10 && l[n] === o.dau + '|0') to = Math.max(to, d); if (d > 25) to = d; }); if (x) { lan[n] = (lan[n] || 0) + 1; doi++; } if (['hang', 'noi'].some(t => o.v[t] !== a[n][t])) ho = 1; }); }
      y('mỗi quý đi tối đa 10 điểm (chuyện lớn 25)', !to, to); y('… mỗi nơi nhiều nhất 4 lần một năm, có nơi đổi', doi > 0 && Object.values(lan).every(x => x <= 4), doi); y('hàng, đối nội chưa ai đổi (để P3)', !ho); y('người đứng đầu không đồng thời là phe', dan.every(n => !CSN.phe(n).some(x => x.p != null && x.p === S.tgx.cs[n].dau))); }
    // tính cách người đứng đầu làm đích khác nhau
    { ve(); const n = 'PL-DR-T3-001', o = CSN.tao(n), dich = w => { const a = CSN.nguoi(n); a.tag_w = w; o.v.thue = 50; return CSN.dich(n, 'thue', a); }; const a = dich({ tham: 1, tan_bao: 1 }), b = dich({ nhan_tu: 1, chinh_truc: 1 }); y('kẻ tham tàn thu thuế cao hơn người nhân từ', a > b, a + ' / ' + b); ve(); }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', '));
  },
  // Bước 3.1: dải nền theo vùng (the_gioi/172 B1, dai_nen.js)
  dot31(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const DN = window.DN, TN = window.TN, NVB = window.NVB, DSAN = window.DSAN, KTE = window.KTE, dd = /dd=1/.test(search), nut = DATA.ban_do.nut, NL = TN.nl, dai = n => G('KN').daiNac(n) || 1;
    y('có luật dải nền', !!DN); if (!DN) return;
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; }, nacThu = l => window.DOISAN.nacQuai(Object.values(NL).filter(x => x.g === 'yeu_thu' && x.t.includes(l)).map(x => x.d)[0]);
    const o0 = S.node, tb = f => { const xau = []; f(xau); return xau; };
    if (!dd) {
      y('bản đồ đầy đủ: chưa gán dải, không nơi nào có trần', nut.every(n => DN.cua(n.id) === null && DN.tran(n.id) === Infinity && DN.tranDai(n.id) === 5) && DN.ep(o0, 12, -1, 2) === 12);
      y('… điểm tài nguyên giữ chỗ cũ', TN.diem.find(d => d.id === 'TN-PL-DR-T4-006-vung_duoc').n === 'PL-DR-T4-006');
      sauThang(3); y('… qua tháng không lỗi', true); return;
    }
    y('mọi nơi của bản thử có dải nền, đúng một lớp', nut.every(n => Array.isArray(n.dai) && n.dai[0] < n.dai[1] && n.lop) && Object.values(DATA_HE.dai_nen.lop).reduce((a, l) => a + l.nut.length, 0) === nut.length, nut.filter(n => !n.dai).map(n => n.id).join(' '));
    y('cạnh biên: đúng những cạnh chạm dải biên', DATA.ban_do.canh.every(e => !!e.bien === [e.a, e.b].some(x => NODE[x].lop === 'bien')) && DATA.ban_do.canh.some(e => e.bien) && DATA.ban_do.canh.some(e => !e.bien));
    { const l = TN.diem.filter(d => d.nl.some(([id]) => NL[id].d >= 4)); y('điểm có món dải 4–5: đều ở dải biên và có dấu tam_dd', l.length && l.every(d => NODE[d.n].lop === 'bien' && d.tam_dd), l.map(d => NODE[d.n].ten).join(', ')); }
    y('người có tên và thế lực lớn không bị kẹp', NPCS.some(p => !p.vo && !p.chet && p.nac > DN.tran(p.node)));
    // ổ thú
    const quaTran = () => Object.keys(S.yt || {}).filter(k => { const [n, l] = k.split('|'); return S.yt[k][0] > 0 && !DN.vao(n, DSAN.nacYt(n, l)); });   // nấc thật của con ở nút đó (bước 3.3: yếu dần khi rời ổ)
    sauThang(1); y('ổ gốc không ổ nào vượt trần vùng', !quaTran().length, quaTran().join(' '));
    { const k = Object.keys(S.yt).find(k => nacThu(k.split('|')[1]) === 10), l = k.split('|')[1], g = k.split('|')[0], loi = nut.find(n => n.lop === 'loi' && n.loai === 'Thôn' && window.NHO.hop(g, n.id) > 1).id, td = nut.find(n => window.NHO.hop(g, n.id) === 1 && DN.vao(n.id, window.OT.nac[window.OT.bac(g, n.id, l)])).id;
      S.yt[loi + '|' + l] = [3, k.split('|')[0]]; S.yt[td + '|' + l] = [3, k.split('|')[0]]; sauThang(1); y('ván lưu cũ: đàn dữ nằm sai chỗ ở vùng lõi thì rời đi, ở nơi kề ổ đủ dải thì còn', !S.yt[loi + '|' + l] && !!S.yt[td + '|' + l]); }
    { lai(); let xau = [], lan = 0; for (let t = 0; t < 60; t++) { sauThang(1); Object.keys(S.yt).forEach(k => { if (nacThu(k.split('|')[1]) <= 7) return; S.yt[k][0] = Math.max(S.yt[k][0], 6); }); lan += Object.keys(S.yt).filter(k => S.yt[k][1] !== k.split('|')[0]).length; xau = xau.concat(quaTran()); } y('60 tháng, ép đàn đông: thú có lan, không lần nào vượt trần', lan > 0 && !xau.length, lan + ' / ' + xau.slice(0, 4).join(' ')); }
    // bảng nhiệm vụ
    { lai(); const xau = [], nac = {}; let so = 0;
      nut.filter(n => n.tier !== 'VY').forEach(n => { S.node = n.id; for (let j = 0; j < 12; j++) { S.nv = null; NVB.bang({ id: 'nhiem_vu_duong', nhom: 'dv' }).forEach(m => { if (m.loai === 'yeu_thu') { so++; (nac[n.lop] = nac[n.lop] || new Set()).add(m.lv); if (m.lv < n.dai[0] || m.lv > n.dai[1]) xau.push(n.ten + ':' + m.lv); } else if (m.loai === 'nguyen_lieu' && KTE.vat(m.nl) && KTE.vat(m.nl).d > DN.tranDai(n.id)) xau.push(n.ten + ':' + m.nl); }); } });
      S.node = o0; y('bảng nhiệm vụ: không việc nào ngoài dải vùng', so > 100 && !xau.length, so + ' việc; ' + xau.slice(0, 5).join(' '));
      const c = l => [...nac[l]].sort((a, b) => a - b); y('… ra xa thì việc khó hơn', Math.max(...c('loi')) < Math.max(...c('trung_du')) && Math.max(...c('trung_du')) < Math.max(...c('bien')), ['loi', 'trung_du', 'bien'].map(l => l + ' ' + c(l).join(',')).join(' | '));
      y('… bốn độ khó ra bốn nấc khác nhau ở mọi nơi', nut.every(n => { const a = [-1, 0, 1, 2].map(k => DN.ep(n.id, 12, -1, 2) + k); return new Set(a).size === 4 && a[0] >= n.dai[0] && a[3] <= n.dai[1]; })); }
    { lai(); const d = { id: 'nhiem_vu_duong', nhom: 'dv' }; let m; for (let j = 0; j < 30 && !m; j++) { S.nv = null; m = NVB.bang(d).find(m => m.loai === 'yeu_thu'); } NVB.nhan(m.id); y('nút ổ thú của việc nhận mang dải của vùng', !!NODE[m.vy] && DN.tran(m.vy) === DN.tran(o0)); const dk = Object.values(NODE[m.vy].loai_thu)[0]; y('… con thú không vượt trần', dk.nac <= DN.tran(o0)); NVB.huy(m.id); }
    // hoang dã
    { lai(); S.nac = 14; S.node = o0; S.hp = window.TT.hpMaxHd(); const r = ddTranThu('de', 'thú nhỏ chặn đường'); y('người nấc 14 gặp thú dọc đường ở làng: thú không quá trần vùng', r && r.lv <= 7, r && r.lv);
      S.hp = window.TT.hpMaxHd(); const q = ddTranThu('vua', 'đối thủ luyện tập'); y('… đấu tập là người thật, không kẹp', q && q.lv > 7, q && q.lv);
      const tui = JSON.stringify(S.tui); S.tui = {}; for (let j = 0; j < 12; j++) ddLoot('duoc_lieu', 'Thu hoạch'); const ds = Object.keys(S.tui).filter(t => S.tui[t] > 0).map(t => (KTE.vat(t) || {}).d); y('… đồ hái ở làng không quá dải 2', ds.length && ds.every(x => x <= 2), ds.join(',')); S.tui = {}; ddLoot('tai_dia_bao', 'Thu được trong bí cảnh'); y('… món trong bí cảnh không kẹp', Object.keys(S.tui).every(t => !KTE.vat(t) || KTE.vat(t).d === 4), Object.keys(S.tui).join()); S.tui = JSON.parse(tui); }
    { lai(); S.nac = 2; S.node = o0; S.hp = window.TT.hpMaxHd(); const r = ddTranThu('de', 'thú nhỏ chặn đường'); y('người mới ở làng: vẫn gặp thú vừa sức như cũ', r && r.lv <= 2, r && r.lv); }
    lai(); y('khôi phục ván không lỗi', S.node === o0);
  },
  // Bước 3.5: nếp, mục tiêu, chủ tu, cặp truyền đời của thế lực (the_gioi/156 F1, 176 §15.2, nep_tl.js)
  dot35(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const NTL = window.NTL, DH = window.DATA_HE; y('có dữ liệu nếp', !!NTL); if (!NTL) return;
    const T = DATA.thu_the_luc, ks = Object.keys(T), nho = k => /^DP-/.test(k), DM = NTL.D.danh_muc, tag = new Set(DH.tinh_cach.tags.map(t => t.khoa)), khac = DH.tinh_cach.loai_tru;
    y('mọi thế lực đều có nếp, mục tiêu, chủ tu', ks.length === 238 && ks.every(k => NTL.nep(k).length && NTL.mucTieu(k).length && NTL.chuTu(k).length), ks.filter(k => !NTL.nep(k).length).join());
    y('nếp 2–3 tag có thật, không khắc nhau', ks.every(k => { const n = NTL.nep(k); return n.length >= 2 && n.length <= 3 && n.every(t => tag.has(t)) && !khac.some(([a, b]) => n.includes(a) && n.includes(b)); }));
    y('thế lực gốc có mục tiêu chính và phụ khác nhau, thế lực nhỏ có một', ks.every(k => { const m = NTL.mucTieu(k); return nho(k) ? m.length === 1 : m.length === 2 && m[0].id !== m[1].id; }));
    y('mục tiêu có trong danh mục, đích là thế lực có thật và không phải chính mình', ks.every(k => NTL.mucTieu(k).every(m => DM[m.id] && (!['bao_thu', 'lat_do'].includes(m.id) || (T[m.dich] && m.dich !== k)) && (m.id !== 'doc_chiem' || (m.dai >= 1 && m.dai <= 4)))));
    y('chuẩn bị đại kiếp không lẫn vào mục tiêu thường', ks.every(k => NTL.mucTieu(k).every(m => m.id !== 'dai_kiep')) && ks.some(k => NTL.mucTieuKiep(k)));
    const tran = { C0: 4, C1: 3, C2: 2, C3: 2, C4: 1 }; y('số hệ chủ tu theo độ lớn', ks.every(k => NTL.chuTu(k).length <= (tran[T[k].tang] || 1)) && NTL.chuTu('C0-02').length >= 3);
    const C = NTL.D.truyen_doi, m = DH.quan_he_tl.m, key = c => [c.a, c.b].sort().join('|');
    y('mỗi cặp truyền đời có lý do, không trùng', C.every(c => c.ly_do && T[c.a] && T[c.b]) && new Set(C.map(key)).size === C.length && C.length > 40, C.length);
    y('cặp đã có điểm chốt thì giữ nguyên điểm', C.filter(c => c.da_chot != null).every(c => m[key(c)] === c.da_chot) && C.some(c => c.da_chot != null));
    const xau = C.filter(c => c.loai === 'kinh_dich'), tot = C.filter(c => c.loai === 'dong_minh'); y('kình địch thì điểm âm, đồng minh thì điểm dương', xau.every(c => TLQ.goc(c.a, c.b) < 0) && tot.every(c => TLQ.goc(c.a, c.b) > 0), xau.concat(tot).filter(c => (TLQ.goc(c.a, c.b) < 0) !== (c.loai === 'kinh_dich')).map(c => c.a + '~' + c.b + ' ' + TLQ.goc(c.a, c.b)).join('; '));
    y('tra cặp hai chiều như nhau', NTL.cap('C2-03', 'C3-02') === NTL.cap('C3-02', 'C2-03') && NTL.cap('C2-03', 'C3-02').loai === 'kinh_dich' && NTL.capCua('C3-02').length >= 2 && NTL.cap('C0-01', 'C0-01') === null);
    const P = NTL.D.phu_thuoc, dd = P.filter(p => /^DP-DR/.test(p.id)); y('phụ thuộc: Đại Dực tối đa năm cặp, chủ là thế lực lớn, có lý do', dd.length >= 1 && dd.length <= 5 && P.every(p => T[p.id] && T[p.chu] && !nho(p.chu) && p.ly_do && p.cong > 0 && p.cong < 1) && dd.every(p => /^C[1-3]-/.test(p.chu)), dd.length);
    y('thế lực lạ thì trả rỗng, không lỗi', NTL.nep('x').length === 0 && NTL.chuTu('x').length === 0 && NTL.chu('x') === null && NTL.phuThuoc('x').length === 0);
    sauThang(1); const truoc = JSON.stringify(S); ks.forEach(k => { NTL.nep(k); NTL.mucTieu(k); NTL.chuTu(k); NTL.capCua(k); NTL.chu(k); }); y('chỉ tra, không đổi thế giới', JSON.stringify(S) === truoc);
  },
  // Bước 3.6: thế lực cân nhắc theo nếp + mục tiêu, cống nạp (the_gioi/156 F2, §3.7; tl_quyet.js, so_tl.js)
  dot36(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const Q = window.TLQY, NTL = window.NTL, L0 = () => S.tgx.tl; sauThang(2); const thang = TH.idx(), D = NTL.D.the_luc;
    const k = Object.keys(L0()).filter(x => !/^DP-/.test(x) && L0()[x].m > 0 && !L0()[x].am && NTL.nep(x).length && Q.thuLinh(x)).sort()[0], tl = Q.thuLinh(k), n = Q.nguoi(k), tw = tl.tag_w || {};
    y('người quyết: nếp 60 %, thủ lĩnh 40 %', NTL.nep(k).every(t => Math.abs(n.tag_w[t] - 0.6 - 0.4 * (tw[t] || 0)) < 1e-9) && Object.keys(tw).filter(t => !NTL.nep(k).includes(t)).every(t => Math.abs(n.tag_w[t] - 0.4 * tw[t]) < 1e-9), k);
    y('tính cách riêng của thủ lĩnh không bị sửa', tl.tag_w !== n.tag_w);
    y('mọi việc cấp thế lực có yếu tố mục tiêu là việc có thật', Object.values(Q.MT.day).every(o => Object.keys(o).every(v => CN.hd[v] && CN.hd[v].loi.includes('tl_muc_tieu'))));
    y('mọi mục tiêu thường đều có việc đẩy lên', Object.keys(NTL.D.danh_muc).filter(m => m !== 'dai_kiep').every(m => Q.MT.day[m]), Object.keys(NTL.D.danh_muc).join());
    // cùng tình trạng, chỉ đổi mục tiêu
    const m0 = TG.chup(), goc = D[k].mt, cu = DS.cuDiem().cu, coNguoi = {}; for (const p of G('NPCS')) if (!p.chet && p.k) coNguoi[p.k] = 1;
    const nho = { cu, coNguoi, ks: DS.k || DS.kiemSoat(), km: () => 1 };
    const chon = mt => { TG.khoiPhuc(m0); D[k].mt = mt; const s = L0()[k]; s.bac = Math.round(s.m * 8); s.dk = 70; s.mr = 1; s.pv = 1; delete s.tr; delete s.gi; const v = Q.xet(k, thang, nho, null, false); return v ? v.id : 'khong'; };
    const ra = {}; for (const m of ['giu_dao_thong', 'mo_rong', 'lam_giau', 'bao_ho_dan', 'vo_lam', 'truyen_dao']) ra[m] = chon([{ id: m }]);
    y('cùng tình trạng, khác mục tiêu thì chọn khác nhau', new Set(Object.values(ra)).size >= 2, JSON.stringify(ra));
    y('cùng mục tiêu chạy lại ra y như cũ', chon([{ id: 'lam_giau' }]) === ra.lam_giau);
    // bớt vật tu hành chỉ khi quỹ hụt, và không đổi mức hai lần sát nhau
    { const viec = (bac, pvT) => { TG.khoiPhuc(m0); D[k].mt = [{ id: 'lam_giau' }]; const s = L0()[k]; s.bac = Math.round(s.m * bac); s.pv = 1; if (pvT != null) s.pvT = pvT; const ds = new Set(), x0 = CN.xet; CN.xet = function (a, id) { ds.add(id); return x0.apply(this, arguments); }; Q.xet(k, thang, nho, null, false); CN.xet = x0; return ds; };
      y('quỹ dư thì không tính chuyện bớt vật; quỹ hụt thì có', !viec(20).has('tl_bot_vat') && viec(1).has('tl_bot_vat')); y('vừa đổi mức phát thì chưa đổi nữa', !viec(20, thang - 2).has('tl_phat_vat') && viec(20, thang - 6).has('tl_phat_vat')); }
    // giành điểm: báo thù chỉ nhắm kẻ thù, độc chiếm theo dải
    const kh = Object.keys(D).filter(x => x !== k && !/^DP-/.test(x)).sort(), d = ((window.TN && TN.diem) || [])[0];
    D[k].mt = [{ id: 'bao_thu', dich: kh[0] }]; y('báo thù: giành điểm của kẻ thù thì đẩy, của người khác thì không', Q.dayMT(k, 'tl_gianh', { diem: d, giu: kh[0] }) === 1 && Q.dayMT(k, 'tl_gianh', { diem: d, giu: kh[1] }) === 0 && Q.dayMT(k, 'tl_gianh', { diem: d }) === 0);
    if (d) { const dd = STL.daiDiem(d).slice().sort((a, b) => b[1] - a[1])[0][0], xa = [1, 2, 3, 4, 5].find(x => !STL.daiDiem(d).some(z => z[0] === x)); const f = x => { D[k].mt = [{ id: 'doc_chiem', dai: x }]; return Q.dayMT(k, 'tl_gianh', { diem: d }); }; y('độc chiếm: điểm đúng dải thì đẩy mạnh hơn', f(dd) > f(xa)); }
    D[k].mt = [{ id: 'lam_giau' }, { id: 'truyen_dao' }]; y('mục tiêu phụ tính nửa', Q.dayMT(k, 'tl_mo', {}) === 1.5);
    D[k].mt = goc; TG.khoiPhuc(m0);
    // cống nạp
    const pt = Object.keys(L0()).filter(x => L0()[x].chu).sort(); y('thế lực phụ thuộc có chủ và tỉ lệ cống trong sổ', pt.length >= 1 && pt.every(x => NTL.chu(x) && NTL.chu(x).chu === L0()[x].chu && L0()[x].cong > 0), pt.join());
    const a = pt[0], c = L0()[a].chu, tong = () => Object.values(L0()).reduce((t, s) => t + s.bac, 0), dat = (bac, noC) => { TG.khoiPhuc(m0); for (const x of pt) if (x !== a) delete L0()[x].chu; const s = L0()[a]; s.v = 1000; s.m = 500; s.bac = bac; if (noC) s.noC = noC; else delete s.noC; return s; };
    let s = dat(1200), t0 = tong(), c0 = L0()[c].bac; STL.congNap(); const phai = Math.round(1000 * s.cong);
    y('đủ bạc: nộp đúng phần, bên chủ nhận đúng, không sinh bạc', s.bac === 1200 - phai && L0()[c].bac === c0 + phai && tong() === t0 && !s.noC, phai);
    s = dat(30); t0 = tong(); const q0 = TLQ.diem(a, c); STL.congNap(); y('thiếu bạc: nộp hết phần có, còn lại ghi nợ, chưa mất lòng ngay', s.bac === 0 && s.noC === phai - 30 && tong() === t0 && TLQ.diem(a, c) === q0);
    s = dat(0, phai * 3); STL.congNap(); y('nợ quá ba tháng cống thì hai bên xấu đi', s.noC === phai * 4 && TLQ.diem(a, c) < q0, TLQ.diem(a, c) + ' < ' + q0);
    s = dat(500 * 3 + phai + 60, phai * 2); t0 = tong(); STL.congNap(); y('dư bạc thì trả dần nợ cũ', s.noC === phai * 2 - 60 && s.bac === 1500 && tong() === t0);
    s = dat(1200); s.chu = null; STL.congNap(); y('đã thôi phụ thuộc thì không bị nối lại', s.bac === 1200 && s.chu === null);
    TG.khoiPhuc(m0); const e0 = STL.dem.cong; sauThang(1); y('một tháng chạy đúng một lần', STL.dem.cong > e0 && STL.dem.cong - e0 <= pt.reduce((t, x) => t + Math.round((L0()[x].v || 0) * L0()[x].cong) + (m0 ? 1 : 0), 0));
  },
  dot36tat(search, i) {
    napVao(search == null ? '?dd=1&mt=0&cong=0' : search, +i || 0); sauThang(3); const Q = window.TLQY, L = S.tgx.tl, k = Object.keys(L).find(x => !/^DP-/.test(x) && Q.thuLinh(x));
    y('tắt: người quyết chỉ là thủ lĩnh, không mục tiêu, không cống', Q.nguoi(k).tag_w === Q.thuLinh(k).tag_w && Q.dayMT(k, 'tl_mo', {}) === 0 && !Q.dem.theo_mt && STL.dem.cong === 0 && !Object.values(L).some(s => s.chu !== undefined));
  },
  // Bước 3.7: người đứng đầu, cán bộ cho thế lực đặt trụ sở ở Đại Dực (the_gioi/156 F4; nguoi_dau.js)
  dot37(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); const N = window.ND1, NP = G('NPCS'), song = p => p && !p.vo && !p.chet;
    if (!/dd=1/.test(search)) return y('bản đồ đầy đủ: không sinh thêm', !N);
    y('có mô đun', !!N); if (!N) return; const ds = N.ds(), cua = k => NP.filter(p => song(p) && p.k === k), dau = k => cua(k).find(p => TLQ.dau(p));
    const thieu = ds.filter(k => !dau(k)); y('mọi thế lực có trụ sở ở đây đều có người đứng đầu', ds.length >= 25 && !thieu.length, ds.length + ' ' + thieu.join());
    y('người đứng đầu ở trụ sở hoặc nơi thế lực có mặt', ds.every(k => NODE[dau(k).node]));
    y('nấc người đứng đầu theo dữ liệu gốc', ds.filter(k => DATA_HE.tl_goc[k] && DATA_HE.tl_goc[k].dau).every(k => Math.max(...cua(k).filter(p => TLQ.dau(p)).map(p => p.nac)) >= DATA_HE.tl_goc[k].dau));
    const G1 = ds.filter(k => !/^DP/.test(k)), it = G1.filter(k => cua(k).filter(p => { const c = TLC.capNpc(p); return c > 1 && c <= 4; }).length < Math.min(N.CF.canBo, TLC.ds(k).filter(x => x.cap > 1 && x.cap <= 4).length)); y('thế lực gốc đủ cán bộ', !it.length, it.join());
    y('không sinh cho chi nhánh nước khác', !ds.includes('C1-05') && !NP.some(p => p.moi_ngay != null && p.k === 'C1-05'), '');
    y('chạy lại không sinh thêm', (() => { const n = NP.length; N.vao(); return NP.length === n; })());
    y('người được sinh có tuổi hợp lý, còn sống được', NP.filter(p => song(p) && p.moi_ngay === S.ngay).every(p => { const t = (S.ngay - p.sinh) / 365; return t >= 30 && t <= 58 && VD.tho(p) > t; }));
    y('có cất nhắc người sẵn có, không chỉ sinh thêm', N.dem.cat_nhac > 0 && N.dem.dau > 0, JSON.stringify(N.dem)); y('người sinh thêm có đánh dấu để tính lương thực', NP.filter(p => p.dv).length === (N.dem.dau || 0) + (N.dem.can_bo || 0));
    // khó chết
    sauThang(1); const m0 = TG.chup(), D = G('NPCS').find(p => song(p) && TLQ.dau(p)), T = G('NPCS').find(p => song(p) && p.k && !TLQ.dau(p));
    KT.choChet(D, 'yeu_thu'); y('thú, việc thuê, bí cảnh: người đứng đầu chỉ đại thương', !D.chet && D.bt >= 30); KT.choChet(T, 'yeu_thu'); y('người thường vẫn chết', T.chet);
    const id = D.id, k = D.k; KT.choChet(D); y('có người giết thật thì chết, và có tang', G('NPCS')[id].chet && !!(S.sktg.mat || {})[k]); TG.khoiPhuc(m0);
    const kn = ds.find(x => /^DP/.test(x) && cua(x).length > 1), cu = dau(kn).id; KT.choChet(dau(kn)); sauThang(1); y('thế lực nhỏ mất người đứng đầu thì người khác lên thay', !!dau(kn) && dau(kn).id !== cu, kn);
  },
  // Bước 3.4c: sự kiện viết sẵn đọc tình hình nơi, thế lực (the_gioi/154 §9 câu 1, tinh_hinh_sk.js)
  dot34c(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const THS = window.THS, CO = window.CO, SKT = window.SKT, TOAN = G('TOAN'), dd1 = /dd=1/.test(search);
    y('có đọc tình hình', !!THS); if (!THS) return; sauThang(1); const D = THS.D, m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; CO.quen(); };
    const kieu = new Set(DATA.su_kien.map(e => e.kieu)), id = new Set(TOAN.map(e => e.id)); y('mọi luật trỏ tới sự kiện có thật', (dd1 || Object.keys(D.kieu).every(k => kieu.has(k))) && Object.keys(D.lap).concat(Object.keys(D.chuoi)).every(k => id.has(k)));
    let hong = ''; for (const e of TOAN) try { const h = THS.he(e); if (!(h >= 0)) hong = e.id; } catch (x) { hong = e.id + ' ' + x.message; } y('mọi sự kiện tính được, không lỗi', !hong, hong);
    y('nhóm mềm không bao giờ bị khoá', TOAN.filter(THS.mem).every(e => THS.he(e) > 0) && TOAN.filter(THS.mem).length > 20);
    y('kiểu không có luật thì như cũ', TOAN.filter(e => !THS.luat(e)).every(e => THS.he(e) === 1));
    const tim = f => TOAN.find(f), noi = e => (e.khu_demo || [])[0], mua = t => { lai(); while (TH.idx() % 12 + 1 !== t) sauThang(1); CO.quen(); }, xuan = tim(e => e.id === 'KD-L006'), ran = tim(e => e.id === 'KD-L072');
    mua(2); y('mưa xuân: mùa xuân dễ gặp', THS.xet(xuan, S.node) === 1); mua(11); y('… mùa đông không có mưa xuân, không có rắn', THS.he(xuan) === 0 && THS.he(ran) === 0);
    if (!dd1) { const tt = tim(e => e.kieu === 'thien_tai'), th = tim(e => e.kieu === 'thu_hoang'); lai(); y('bản đồ đầy đủ: hệ thiên tai, ổ thú đang tắt nên không khoá gì', THS.he(tt) === 1 && THS.xet(th, noi(th)) === 0); return; }
    // ---- từng loại cờ ----
    { lai(); const e = tim(x => x.kieu === 'thien_tai'), n = 'NODE_01'; y('yên lành thì cứu thiên tai không ra', THS.xet(e, n) === -1 && !!window.TAI); const t = TAI.gieo('lu', n, [n]); t.pha = 'dien_ra'; CO.quen(); y('… đang thiên tai thì dễ gặp', THS.he(e, n) === THS.CF.hop); y('… xong việc thì tính vào cứu trợ', THS.ghi(e, n, 1) && t.ng[n] === D.kieu.thien_tai.hq.tai); }
    { lai(); const e = tim(x => x.kieu === 'thu_hoang' && DSAN.ytO(noi(x)).length) || tim(x => x.kieu === 'thu_hoang'), n = noi(e); DSAN.dan(); const o = OT.O.find(z => OT.bac(z.nut, n, z.loai) !== null), k = n + '|' + (o && o.loai); for (const q in S.yt) if (q.startsWith(n + '|')) delete S.yt[q]; OT.ver++; y('thú vắng thì không có thú phá ruộng', THS.he(e, n) === 0); if (o) { S.yt[k] = [9, o.nut]; OT.ver++; CO.quen(); y('… thú đông thì dễ gặp', THS.xet(e, n) === 1); THS.ghi(e, n, 0, 0); const a = S.yt[k][0]; THS.ghi(e, n, 0, 1); y('… thắng trận mới bớt một con', a === 9 && S.yt[k][0] === 8, [a, S.yt[k] && S.yt[k][0]]); } }
    { lai(); const e = tim(x => x.kieu === 'thue_mua'), n = noi(e), v0 = CSN.v; const dat = t => { CSN.v = (a, b) => (b === 'thue' ? t : v0(a, b)); CO.quen(); return THS.xet(e, n); }; const a = dat(80), b = dat(20); CSN.v = v0; CO.quen(); y('thuế nặng thì dễ gặp chuyện thuế, thuế nhẹ thì không ra', a === 1 && b === -1, [a, b]); }
    { lai(); const e = tim(x => x.kieu === 'noi_bo' && S.tgx.tl[x.the_luc]), x = S.tgx.tl[e.the_luc]; x.am = 0; x.dk = 60; const a = THS.xet(e, S.node); x.am = 3; const b = THS.xet(e, S.node); y('việc nội bộ: lúc thường như cũ, thế lực khủng hoảng thì dễ gặp', a === 0 && b === 1, [a, b]); const d0 = x.dk; THS.ghi(e, S.node, 2); const d1 = x.dk; THS.ghi(e, S.node, -2); y('… giúp thì đoàn kết tăng, phá thì giảm', d1 > d0 && x.dk === d0, [d0, d1, x.dk]); }
    { lai(); const e = tim(x => x.kieu === 'chia_phe' && S.tgx.tl[x.the_luc]), k = e.the_luc, x = S.tgx.tl[k]; x.am = 0; x.dk = 95; const a = THS.he(e, S.node); SKT.gieo('BD-03', 'tl:' + k, S.node, 1).pha = 'dien_ra'; CO.quen(); y('sự kiện đặc biệt: trái thì chỉ khó gặp hơn, hợp thì dễ', a === THS.CF.mem && THS.he(e, S.node) === THS.CF.hop, [a, THS.he(e, S.node)]); }
    // ---- chạy thật qua game ----
    { lai(); const e = tim(x => x.kieu === 'tranh_ruong'), n = noi(e); S.node = n; S.nac = e.nac[0]; S.dang = null; const x0 = DS.tao()[n].an = 50, chay = (h, t, ok) => { window.startEvent(e); S.dang.qh_gan.push([e.the_luc, h, t]); ok ? window.finish(true) : window.bo(); return DS.tao()[n].an; }; const a = chay(3, 0, true); DS.tao()[n].an = 50; DS.tao()[n].x = 0; const b = chay(0, 3, true); DS.tao()[n].an = 50; const c = chay(3, 0, false); y('xử công bằng thì yên hơn, làm hỏng thì loạn hơn, bỏ dở thì không đổi', a > x0 && b < 50 && c === 50, [a, b, c]); }
    { lai(); const e = tim(x => x.id === 'KD-L006'), w0 = G('rK'); mua(11); S.nac = e.nac[0]; const kh = e.kich_hoat; y('sự kiện trái mùa không lọt vào danh sách rút', !window.eligible(e, kh)); mua(2); S.dang = null; delete S.su_kien[e.id]; S.lastLap = null; S.dd = 'hub'; const n = DATA.ban_do.nut.find(q => G('khuKhop')(e, q.id, kh)); S.node = n.id; S.nac = Math.max(1, e.nac[0]); y('… đúng mùa thì vẫn vào', !!window.eligible(e, kh) && !!w0); }
    { const chay = () => { lai(); sauThang(6); return JSON.stringify([S.tgx.tl, NPCS.map(p => [p.node, p.bac, p.nac])]); }, a = chay(), b = chay(); y('chạy lại ra y hệt', a === b); }
  },
  // Bước 3.4b: thiên tai lũ, hạn, dịch (the_gioi/70 §3, mẫu BD-01, thien_tai.js)
  dot34b(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const TAI = window.TAI, SKT = window.SKT, CSN = window.CSN, CO = window.CO, HDC = window.HDC, LOI = G('LOI'), LT = window.LT, THI = window.THI, DS = window.DS, viec = id => DD_ACT.find(a => a.k === 'hd_' + id);
    if (!/dd=1/.test(search)) { y('bản đồ đầy đủ: không có thiên tai, việc không hiện', !TAI && !viec('cuu_te').ok(THI.HUB)); sauThang(6); y('… không sinh sự kiện thiên tai', !SKT.ds().some(e => e.mau === 'BD-01')); return; }
    y('có thiên tai', !!TAI); if (!TAI) return; sauThang(1);
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; CO.quen(); }, N = 'PL-DR-T3-003', K = 'NODE_02', khoe = () => { S.tam = 1e6; S.bac = 1e6; S.hp = window.TT.hpMaxHd(); S.dang = null; S.ay = null; };
    const mo = (l, g) => { lai(); const e = TAI.gieo(l, N, [N, K]); e.pha = 'dien_ra'; e.tp = TH.idx(); if (g) e.g[N] = g; CO.quen(); return e; }, p0 = Object.fromEntries(Object.entries(TAI.CF.loai).map(([k, v]) => [k, v.p])), datP = v => { for (const k in p0) TAI.CF.loai[k].p = v == null ? p0[k] : v; };
    // ---- gieo ----
    { lai(); datP(1); const thay = {}; for (let j = 0; j < 24; j++) { S.sktg.nghi = {}; S.sktg.nam = [Math.floor(TH.idx() / 12), {}]; SKT.ds().forEach(e => { if (e.mau === 'BD-01') e.pha = 'het'; }); sauThang(1); SKT.ds().filter(e => e.mau === 'BD-01' && e.t0 === TH.idx()).forEach(e => { thay[e.loai] = (thay[e.loai] || []).concat([[e.t0 % 12 + 1, e.node, e.vung]]); }); } datP();
      const C = TAI.CF.loai, L = Object.entries(thay); y('đủ ba thứ, đúng mùa, đúng địa hình', L.length === 3 && L.every(([l, ds]) => ds.every(([m, n]) => C[l].thang.includes(m) && (l === 'dich' || C[l].dia.some(d => CO.dia(n)[d])))), JSON.stringify(L.map(([l, d]) => [l, d.length]))); y('… vùng là tâm và nơi kề', L.every(([, ds]) => ds.every(([, n, v]) => v[0] === n && v.slice(1).every(m => ADJ[n][m]) && v.length <= 1 + TAI.CF.vung))); }
    { lai(); datP(1); const a = []; const goc = new Set(); for (let j = 0; j < 40; j++) { sauThang(1); SKT.ds().forEach(x => { if (x.mau === 'BD-01') goc.add(x.t0); }); a.push(SKT.song().filter(e => e.mau === 'BD-01').length); } datP(); const e = [...goc].sort((x, z) => x - z); y('mỗi nước mỗi lúc một trận, có hồi chờ', Math.max(...a) === 1 && e.length > 1 && e.every((t, j) => !j || t - e[j - 1] >= 18), JSON.stringify(e)); }
    // ---- vòng đời ----
    { lai(); const e = TAI.gieo('lu', N, [N, K]), pha = []; y('lúc mới có dấu hiệu thì chưa hại gì', !CO.co('thien_tai', { nut: N }) && TAI.heThu(N) === 1); for (let j = 0; j < 7 && e.pha !== 'het'; j++) { sauThang(1); pha.push(e.pha); } y('dấu hiệu → cao điểm → lắng → hết', pha.join() === 'dien_ra,dien_ra,dien_ra,lang,het', pha.join()); y('… hết thì trở lại như cũ', TAI.heThu(N) === 1 && TAI.heMua(N) === 1 && !CO.co('thien_tai', { nut: N })); }
    // ---- hậu quả ----
    { lai(); const pt = CSN.pt(N), kh = SKT.kho(N), ng = LT.nguon(NODE[N].quoc_gia).nong; const e = mo('han'); y('hạn: mùa, thu, đời sống giảm; dân khổ hơn', TAI.heMua(N) < 1 && TAI.heThu(K) < 1 && CSN.pt(N) < pt && SKT.kho(N) > kh, [TAI.heMua(N), CSN.pt(N) - pt]); y('… cờ đúng ở mọi nơi trong vùng, không lan ra ngoài', !!CO.co('han', { nut: K }) && !CO.co('lu', { nut: N }) && !CO.co('han', { nut: 'NODE_07' }));
      const nz = Object.keys(S.tgx.nut); e.vung = nz; CO.quen(); y('… cả vùng hạn thì sản lượng lương giảm', LT.nguon(NODE[N].quoc_gia).nong < ng, [LT.nguon(NODE[N].quoc_gia).nong, ng]); e.vung = [N, K]; const a = TAI.heThu(N); e.g[N] = 1; y('có cứu trợ thì đỡ, không hết hẳn', TAI.heThu(N) > a && TAI.heThu(N) < 1, [a, TAI.heThu(N)]); }
    { const e = mo('dich'); e.vung = Object.keys(S.tgx.nut); const om = () => NPCS.filter(p => !p.vo && !p.chet && p.tt === 'benh').length, a = om(); sauThang(1); y('dịch: nhiều người ốm', om() > a + 5, [a, om()]); }
    // ---- chủ nơi, NPC ----
    { const e = mo('lu'), r0 = TAI.can(e, N), s = S.tgx.tl[r0.k]; s.bac = 1e5; const a = TAI.can(e, N); s.bac = 0; const b = TAI.can(e, N); y('chủ nơi có tiền thì cân nhắc cứu tế, hết quỹ thì chịu', Number.isFinite(a.cuu) && b.cuu === null && !b.chon, [a.cuu, a.khong]); s.bac = 1e5; let cuu = 0; for (let j = 0; j < 3; j++) { sauThang(1); if ((e.g[N] || 0) >= TAI.CF.gChu) cuu++; } y('… quỹ đầy thì có cứu ít nhất một tháng', cuu > 0, cuu); }
    { const e = mo('lu'); const L = NPCS.filter(p => !p.vo && !p.chet && p.node === N); L.forEach(p => { p.bac = 1e5; p.tt2 = 0; }); const b0 = L.reduce((a, p) => a + p.bac, 0); sauThang(1); y('NPC tự cân nhắc góp hay không, không ai âm tiền', L.every(p => p.bac >= 0) && b0 > 0, Object.keys(e.tham).length); }
    // ---- người chơi ----
    { const e = mo('lu'); S.node = N; S.dd = 'hub'; khoe(); CO.quen(); y('nơi có thiên tai thì có việc cứu tế', viec('cuu_te').ok(THI.HUB) && viec('cuu_te').run() !== undefined || !!HDC.bang); HDC.VIEC.cuu_te(); y('… bảng hai việc', HDC.bang.ds.length === 2); const b0 = S.bac, k = CSN.chu(N), h0 = (S.qh[k] || {}).hc || 0; HDC.bang.ds[0].run(); y('phát gạo: tốn bạc, chủ nơi quý hơn, được tính vào cứu trợ', S.bac === b0 - SKT.tienGao() && S.qh[k].hc > h0 && e.ng[N] === TAI.CF.gGao); HDC.VIEC.cuu_te(); y('… mỗi tháng một lần', !!HDC.bang.ds[0].off && !HDC.bang.ds[1].off); HDC.bang.ds[1].run(); const g = e.ng[N]; sauThang(1); y('… tháng sau nơi đó đỡ khổ', g > TAI.CF.gGao && e.g[N] >= g && e.ng[N] === 0, [g, e.g[N]]); }
    { const e = mo('dich'); S.node = N; khoe(); const yt = (DATA.dia_diem[N].dia_diem || []).find(d => viec('phuc_vu_dich').ok(d)); y('y quán có việc cứu chữa khi có dịch', !!yt, yt && yt.id); if (yt) S.dd = yt.id; const p = NPCS.find(q => !q.vo && !q.chet); p.node = N; p.tt = 'benh'; HDC.VIEC.phuc_vu_dich(); y('… chữa khỏi người ốm, được tính vào cứu trợ', NPCS[p.id].tt === 'khoe' && e.ng[N] === TAI.CF.gChua && S.hp > 0); e.pha = 'het'; CO.quen(); y('… hết dịch thì việc mất', !yt || !viec('phuc_vu_dich').ok(yt)); }
    y('chữ đủ', ['lu', 'han', 'dich'].every(l => ['mam_', 'tin_', 'lang_', 'lui_', 'viec_', 'tit_', 'mo_', 'cong_', 'cong_xong_'].every(k => LOI.co('tai.' + k + l)) && ['chuan_bi_', 'dien_ra_', 'lang_'].every(k => LOI.co('skt.dong.bd01.' + k + l))) && ['chu_cuu', 'tit', 'rong', 'gao', 'gao_phu', 'gao_nut', 'gao_xong', 'cong_phu', 'cong_nut', 'chua_xong', 'chua_dan', 'lay', 'yeu'].every(k => LOI.co('tai.' + k)));
    { datP(1); const chay = () => { lai(); sauThang(8); return JSON.stringify([S.sktg, S.lt2, NPCS.map(p => [p.node, p.bac, p.nac, p.tt])]); }, a = chay(), b = chay(); datP(); y('chạy lại ra y hệt', a === b && a.includes('BD-01')); }
  },
  // Bước 3.4: thú hoạn, thế lực tiễu thú, treo thưởng (the_gioi/157 Y3, thu_hoan.js)
  dot34(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const THO = window.THO, SKT = window.SKT, D = window.DSAN, CSN = window.CSN, CO = window.CO, HDC = window.HDC, LOI = G('LOI'), OT = window.OT, viec = DD_ACT.find(a => a.k === 'hd_dep_thu');
    if (!/dd=1/.test(search)) { y('bản đồ đầy đủ: không có thú hoạn, việc không hiện', !THO && !!viec && !viec.ok(window.THI.HUB)); sauThang(6); y('… không sinh sự kiện thú hoạn', !SKT.ds().some(e => e.mau === 'BD-05')); return; }
    y('có thú hoạn', !!THO); if (!THO) return; sauThang(1);
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; CO.quen(); D.dan(); }, N = 'PL-DR-T3-003', l = 'Thanh Phong Lang', T = () => TH.idx();
    const khoe = () => { S.tam = 1e6; S.hp = window.TT.hpMaxHd(); S.dang = null; S.ay = null; };
    const datDan = so => { for (const k in S.yt) if (k.startsWith(N + '|')) delete S.yt[k]; if (so) { const o = OT.O.filter(z => OT.bac(z.nut, N, z.loai) !== null)[0]; S.yt[N + '|' + o.loai] = [so, o.nut]; OT.ver++; return o.loai; } };
    const mo = so => { lai(); const loai = datDan(so || 3), e = SKT.gieo('BD-05', 'thu:' + N, N, 1); e.pha = 'dien_ra'; e.tp = T(); CO.quen(); return { e, loai }; }, c0 = THO.can;
    // ---- đồng hồ ----
    { lai(); datDan(0); delete S.thuCong; const a = THO.muc(N); THO.cong(N, l, true); THO.cong(N, l, true); const b = THO.muc(N); S.thuCong[N] = [T() - 3, T() - 9]; y('đếm vụ thú tấn công trong ba tháng, quá hạn thì thôi', a === 0 && b === 2 * THO.CF.vu && THO.vu(N) === 0, [a, b]); datDan(9); y('đàn đông quá sức chứa cũng tính', THO.muc(N) > 0 && THO.day(N) > 1); }
    { lai(); let thay = null; for (let j = 0; j < 12 && !thay; j++) { datDan(9); THO.cong(N, l, true); THO.cong(N, l, true); sauThang(1); thay = SKT.ds().find(e => e.mau === 'BD-05' && e.node === N); } y('áp lực đầy thì có dấu hiệu trước', !!thay && thay.pha === 'chuan_bi' && !THO.o(N)); if (thay) { datDan(9); THO.cong(N, l, true); sauThang(1); y('… tháng sau thành thú hoạn, có cờ', !!THO.o(N) && !!CO.co('thu_hoan', { nut: N })); } }
    // ---- hậu quả ----
    { const { e } = mo(); y('thu giảm, phe dân bất mãn', THO.heThu(N) === THO.CF.thu && THO.dan(N) === -THO.CF.dan); const a = SKT.kho(N); e.pha = 'het'; y('… dân thấy khổ hơn nên dễ bỏ đi', a > SKT.kho(N), [a, SKT.kho(N)]); y('… hết thú hoạn thì hết', THO.heThu(N) === 1 && THO.dan(N) === 0); }
    // ---- chủ nơi cân nhắc ----
    { const { e } = mo(), k = CSN.chu(N), s = S.tgx.tl[k], v0 = CSN.v; s.bac = 5000; e.tp = T() - 3; S.thuCong = { [N]: [T(), T(), T()] };
      const diem = (tri, vo) => { CSN.v = (n, t) => (t === 'tri' ? tri : t === 'vo' ? vo : v0(n, t)); const r = THO.can(e); CSN.v = v0; const f = id => (r.ban.find(b => b.id === id) || {}).diem; return { r, tieu: f('tl_tieu_thu'), treo: f('tl_treo_thu'), khong: f('tl_khong') }; }, a = diem(90, 90), b = diem(10, 10);
      y('đủ ba đường: tiễu, treo thưởng, mặc kệ', [a.tieu, a.treo, a.khong].every(Number.isFinite), JSON.stringify([a.tieu, a.treo, a.khong])); y('… nặng trị an, võ thì muốn tiễu hơn', a.tieu > b.tieu, [a.tieu, b.tieu]); y('… có tiền, lo cho dân thì không mặc kệ', a.r.chon.id !== 'tl_khong', a.r.chon.id);
      s.bac = 0; const c = THO.can(e); y('hết quỹ thì đành chịu', c.chon.id === 'tl_khong' && c.ban.length === 1); }
    // ---- tiễu, thưởng ----
    { const { e, loai } = mo(4), k = CSN.chu(N), dan0 = S.yt[N + '|' + loai][0]; let t = 0; for (; t < 14 && THO.o(N) && !(e.tieu > 0); t++) { S.tgx.tl[k].bac = 5000; S.thuCong = { [N]: [T(), T()] }; sauThang(1); } y('chủ nơi có tiền thì trong một năm có cử người tiễu', e.tieu > 0, t); }
    { const { e, loai } = mo(4), k = CSN.chu(N), p = NPCS.filter(q => !q.vo && !q.chet)[0], q = NPCS.filter(x => !x.vo && !x.chet)[1]; e.treo = { con: 51, quy: 102, k }; const b0 = (p.bac || 0) + (q.bac || 0); THO.sauHa([p, q], N, loai); y('hạ một con: cả đội chia đúng số thưởng, quỹ vơi', (p.bac || 0) + (q.bac || 0) === b0 + 51 && e.treo.quy === 51);
      const n0 = S.bac, h0 = ((S.qh[k] || {}).hc || 0); THO.sauHa([S], N, loai); y('người chơi hạ cũng lĩnh, chủ nơi quý hơn', S.bac === n0 + 51 && S.qh[k].hc > h0 && e.treo.quy === 0 && THO.gia(N) === 0); THO.sauHa([p], N, loai); y('… hết quỹ thì thôi thưởng', e.treo.quy === 0); }
    { const { e } = mo(4), k = CSN.chu(N); datDan(0); delete S.thuCong; e.treo = { con: 50, quy: 150, k }; const thu = window.STL.thu; let hoan = 0; window.STL.thu = (a, b) => { if (a === k && b === 150) hoan++; return thu(a, b); }; sauThang(1); window.STL.thu = thu; y('đàn tan thì xong, tiền thưởng còn dư hoàn lại quỹ', e.pha === 'het' && e.ket === 'dep' && hoan === 1 && e.treo.quy === 0, [e.pha, e.ket, hoan]); }
    // ---- người chơi ----
    { const { e, loai } = mo(4), k = CSN.chu(N); S.node = N; S.dd = 'hub'; khoe(); e.treo = { con: 40, quy: 120, k }; CO.quen(); y('đang thú hoạn thì có việc', viec.ok(window.THI.HUB)); HDC.VIEC.dep_thu(); const bang = HDC.bang; y('bảng liệt kê đàn và việc giúp dân', bang.ds.length >= 2 && bang.ds[0].ten.includes(loai) && bang.ds[0].phu.includes('40'), bang.ds.map(d => d.ten).join(', '));
      const b0 = window.battle, n0 = S.yt[N + '|' + loai][0], t0 = S.bac; window.battle = battle = () => ({ win: true, kq: null }); for (let j = 0; j < 30 && (S.yt[N + '|' + loai] || [0])[0] === n0; j++) { khoe(); HDC.VIEC.dep_thu(); HDC.bang.ds[0].run(); } window.battle = battle = b0; const con = (S.yt[N + '|' + loai] || [0])[0]; y('đánh thắng: đàn bớt một con, lĩnh thưởng', con < n0 && S.bac >= t0 + 40 && e.treo.quy === 80, [n0, con, S.bac - t0]);
      khoe(); HDC.VIEC.dep_thu(); const r = HDC.bang.ds.find(d => d.ten === LOI.t('tho.rao')); r.run(); y('dựng rào: thú khó vào hơn, dựng rồi thì thôi', THO.heCong(N) === THO.CF.rao && !!(HDC.VIEC.dep_thu(), HDC.bang.ds.find(d => d.ten === LOI.t('tho.rao')).off));
      const p = NPCS.find(q => !q.vo && !q.chet && q.node !== N); p.node = N; p.bt = 6; p.bac = 5000; S.tui['Thuốc cầm máu'] = 1; khoe(); HDC.VIEC.dep_thu(); const th = HDC.bang.ds.find(d => d.nut === LOI.t('tho.thuoc_nut')), g0 = S.bac; if (th) th.run(); y('bán thuốc cho người bị thương: đúng tiền, hết thuốc, họ đỡ hơn', !!th && S.bac > g0 && !(S.tui['Thuốc cầm máu'] > 0) && NPCS.some(q => q.node === N && q.bac === 5000 - (S.bac - g0)));
      e.pha = 'het'; CO.quen(); y('hết thú hoạn thì việc mất', !viec.ok(window.THI.HUB)); }
    // ---- sự kiện dấu hiệu ----
    { lai(); const ds = DATA.su_kien.filter(e => /^EVY-VY-.*-dau_hieu$/.test(e.id) && OT.oTai(e.id.slice(4, -9)).length); let sai = 0; for (const ev of ds) { const n = ev.id.slice(4, -9); for (const k in S.yt) if (k.startsWith(n + '|')) S.yt[k][0] = 0; if (window.eligible(ev, 'vao_dia_diem')) sai++; } y('ổ vắng thú thì không có dấu hiệu', ds.length > 0 && sai === 0, ds.length); }
    y('chữ đủ', ['mam', 'thu_hoan', 'yen', 'tieu_thang', 'tieu_thua', 'treo', 'linh', 'viec', 'tit', 'mo', 'mo_thuong', 'rong', 'danh', 'danh_phu', 'danh_phu_thuong', 'danh_nut', 'yeu', 'rao', 'rao_phu', 'rao_nut', 'rao_roi', 'rao_xong', 'thuoc', 'thuoc_phu', 'thuoc_nut', 'thuoc_het', 'thuoc_xong'].every(k => LOI.co('tho.' + k)) && LOI.co('skt.dong.bd05.chuan_bi') && LOI.co('skt.dong.bd05.dien_ra'));
    { const chay = () => { lai(); sauThang(8); return JSON.stringify([S.yt, S.thuCong, S.sktg, NPCS.map(p => [p.node, p.bac, p.nac])]); }, a = chay(), b = chay(); y('chạy lại ra y hệt', a === b); }
    // ---- đạt khi: chủ nơi chịu lo (ít nhất nửa số tháng) thì không quá 12 tháng ----
    { lai(); { const Y = DSAN.dan(); for (const k in Y) Y[k][0] *= 2; }   /* đàn đông: từ bước 3.8 NPC săn nhiều, để tự nhiên thì có hạt năm năm không có vụ nào */ const xem = {}; for (let j = 0; j < 60; j++) { if (j && j % 12 === 0) { const Y = DSAN.dan(); for (const k in Y) Y[k][0] *= 2; } /* 4.4d: người săn cả tinh anh, mỗi năm cho đàn đông lại một lần */ sauThang(1); SKT.ds().forEach(e => { if (e.mau === 'BD-05' && e.pha !== 'chuan_bi') xem[e.id] = { n: e.node, dai: (e.pha === 'het' ? e.tp : T()) - e.t0 - 1, tieu: e.tieu || 0, ke: e.ke || 0 }; }); } const L = Object.values(xem); y('năm năm từ đàn đông: có thú hoạn, chủ chịu lo thì không quá 12 tháng', L.length > 0 && L.filter(e => e.tieu >= e.ke).every(e => e.dai <= 12), JSON.stringify(L)); }
  },
  // Bước 3.3: ổ yêu thú, bậc của đàn, đầu ổ (the_gioi/157 Y1–Y2, 163 §2; dd/o_thu.js, he/dau_o.js)
  dot33(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const OT = window.OT, D = window.DSAN, DAUO = window.DAUO, TN = window.TN, LOI = G('LOI'), NHO = window.NHO, nut = DATA.ban_do.nut, so = (n, l) => S.yt[n + '|' + l], tenM = id => TN.nl[id].t;
    if (window.KHT) OT.O.forEach(o => Object.assign(KHT.so()[o.nut + '|' + o.loai], { k: 0, s: TH.idx() }, o.bac >= 3 ? { v: 1 } : null));   // 4.4e: thử ổ còn con đầu đàn; việc sinh ra thử ở dot44e
    if (!/dd=1/.test(search)) { y('bản đồ đầy đủ: không có ổ, đàn chạy như cũ', !OT && !DAUO && !TN.diemSong); sauThang(3); y('… vẫn có đàn thú', Object.keys(S.yt).length > 10 && !S.ytO); return; }
    y('có ổ và đầu ổ', !!OT && !!DAUO); if (!OT || !DAUO) return;
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; }, khoe = () => { S.tam = 1e6; S.hp = window.TT.hpMaxHd(); S.dang = null; S.ay = null; };
    // ---- dữ liệu ----
    y('mọi ổ: nơi có thật, bậc trong dải loài, không quá trần vùng', OT.O.every(o => NODE[o.nut] && o.bac >= OT.loai[o.loai].dai[0] && o.bac <= OT.loai[o.loai].dai[1] && DN.vao(o.nut, OT.nac[o.bac])));
    y('ổ bậc 3 trở lên có tên thú vương, thú vương hơn ổ một bậc', OT.O.filter(o => o.bac >= 3).length === 4 && OT.O.every(o => (o.bac >= 3) === !!o.vuong && (o.bac < 3 || OT.nacDau(o) === OT.nac[o.bac + 1])));
    D.dan(); const thon = nut.filter(n => n.loai === 'Thôn').map(n => n.id); y('mỗi thôn có thú bậc 0–1 trong một cạnh', thon.length === 4 && thon.every(n => OT.O.some(o => o.bac <= 1 && (o.nut === n || NHO.hop(o.nut, n) === 1))));
    const sai = []; for (const l in OT.loai) for (let b = OT.loai[l].dai[0]; b <= OT.loai[l].dai[1]; b++) { const m = OT.mon(l, b); if (!m.length || m.some(id => !TN.nl[id] || TN.nl[id].d !== Math.max(1, b) || !tenM(id).includes(l) || GV.idTheoTen(tenM(id)) !== id || !(GV.gia(id, S.node) > 0) || !(KTE.gia('nguyen_lieu_it_gap', 1) > 0))) sai.push(l + b); }
    y('món đúng dải theo bậc con, tên không trùng, có giá', !sai.length, sai.join(','));
    y('yếu hơn gốc là «(non)», mạnh hơn là «(lão)»; bậc 0 chỉ cho da', /\(non\)$/.test(tenM(OT.mon('Kim Điêu Liệp Phong', 2)[0])) && /\(lão\)$/.test(tenM(OT.mon('Thiết Bì Hắc Hùng', 2)[0])) && OT.mon('Thanh Phong Lang', 0).length === 1 && OT.mon('Thanh Phong Lang', 1).length === 3);
    y('nội đan không lẫn vào đồ rơi ngẫu nhiên, bán được', OT.O.every(o => TN.nl[o.dan] && !Object.keys(DATA.nguyen_lieu).some(k => k.startsWith('yeu_thu|') && DATA.nguyen_lieu[k].includes(tenM(o.dan))) && GV.gia(o.dan, S.node) > 0));
    y('không còn bãi yêu thú đặt tay', !TN.diem.some(d => d.l === 'bai_thu' && d.nl.some(([id]) => Object.keys(OT.loai).some(l => tenM(id).includes(l)))) && TN.diemSong().filter(d => d.ot).length === OT.O.length);
    // ---- bậc, tầng ----
    const L = 'Kim Điêu Liệp Phong', ke = nut.map(n => n.id).filter(n => NHO.hop('VY-01', n) === 1); y('yếu một bậc mỗi cạnh, quá dải thì hết', OT.bac('VY-01', 'VY-01', L) === 3 && ke.every(n => OT.bac('VY-01', n, L) === 2) && nut.filter(n => NHO.hop('VY-01', n.id) === 2).every(n => OT.bac('VY-01', n.id, L) === null));
    y('tầng trong vùng: ngoài, sâu, ổ', OT.tang('VY-14', 'VY-14', 'Thiết Bì Hắc Hùng', 'vung_ngoai') === 1 && OT.tang('VY-14', 'VY-14', 'Thiết Bì Hắc Hùng', 'vung_sau') === 1 && OT.tang('VY-14', 'VY-14', 'Thiết Bì Hắc Hùng', 'o_thu') === 2 && OT.tang('VY-01', 'VY-01', L, 'vung_ngoai') === 2);
    { khoe(); S.node = 'VY-01'; const b0 = window.battle, thay = []; window.battle = battle = (k, t, lv) => { thay.push([t, lv]); return { win: false, kq: null }; }; S.dd = 'vung_ngoai'; window.ddTranThu('vua', 'x'); S.dd = 'o_thu'; window.ddTranThu('vua', 'x'); window.battle = battle = b0; y('… người chơi gặp đúng loài, trong ổ mạnh hơn vòng ngoài', thay.length === 2 && thay.every(t => t[0] === L) && thay[0][1] === OT.nac[2] && thay[1][1] === OT.nac[3], JSON.stringify(thay)); }
    // ---- lan, mùa, sức chứa ----
    { lai(); const g = 'VY-01', dem = c => { lai(); D.dan(); const o = OT.O.find(z => z.nut === g); if (c) S.dauO = { [g + '|' + o.loai]: [TH.idx(), TH.idx() + 24] }; const p0 = D.CF.pLan; D.CF.pLan = 9; const DA = DAUO.CF.xet; DAUO.CF.xet = 0; let x = 0; for (let j = 0; j < 6; j++) { so(g, L)[0] = c ? 6 : 10; sauThang(1); x += Object.keys(S.yt).filter(k => S.yt[k][1] === g && !k.startsWith(g + '|')).length; } D.CF.pLan = p0; DAUO.CF.xet = DA; return x; };
      const a = dem(false), le = Object.keys(S.yt).every(k => { const [n, l] = k.split('|'), b = OT.bac(S.yt[k][1], n, l); return b !== null && DN.vao(n, OT.nac[b]); }), b = dem(true); y('đàn đông thì lan ra nút kề, đúng bậc, đúng trần vùng', a > 0 && le, a); y('… mất đầu đàn thì không lan', b === 0, b); }
    { lai(); D.dan(); const n = 'NODE_04', l = 'Thiết Bì Hắc Hùng'; S.yt[n + '|' + l] = [3, 'VY-14']; OT.ver++; const d = TN.diemSong().find(z => z.ot === l && z.n === n); y('đàn lan tới đâu thì có điểm săn ở đó, món theo bậc', !!d && TN.nl[d.nl[0][0]].d === 1); D.haYt(n, l, 3); y('… săn hết thì điểm săn mất', !TN.diemSong().some(z => z.ot === l && z.n === n)); }
    // ---- đầu ổ ----
    for (const nutO of ['VY-01', 'VY-14']) { lai(); D.dan(); khoe(); const o = OT.oTai(nutO)[0], p = NPCS.filter(q => !q.vo && !q.chet).sort((a, b) => b.nac - a.nac)[0], T = TH.idx(), k = o.nut + '|' + o.loai, co = () => ((p.tui || {})[tenM(o.dan)] || 0), c0 = co(), t0 = D.tong(p); DAUO.ha(o, p, [p]); const x = S.dauO[k];
      y(`hạ ${OT.ten(o)}: có nội đan, có thịt, 12–24 tháng sau mới có con thay`, co() === c0 + 1 && D.tong(p) > t0 && !DAUO.song(o) && x[1] - T >= 12 && x[1] - T <= 24 && DAUO.chan(o.nut, o.loai)); y('… thú vương thì có tin, đầu đàn thường thì không', Object.keys(S.tin_tg || {}).some(id => id.startsWith('dauo_' + k)) === (o.bac >= 3)); }
    { lai(); D.dan(); khoe(); const o = OT.oTai('VY-14')[0], ev = DATA.su_kien.find(e => e.id === 'EVY-VY-14-chu_o'); S.node = 'VY-14'; S.dd = 'o_thu'; S.nac = ev.nac[0]; const el = () => window.eligible(ev, 'vao_dia_diem'); y('sự kiện săn chủ ổ có khi đầu ổ còn sống', el() === true); if (window.KHT) KHT.ha(o); else S.dauO = { [o.nut + '|' + o.loai]: [TH.idx(), TH.idx() + 12] }; y('… vừa bị hạ thì chưa ra', el() === false);
      delete S.dauO; if (window.KHT) Object.assign(KHT.so()[o.nut + '|' + o.loai], { k: 0, s: TH.idx(), h: null }); S.nac = 19; S.hp = window.TT.hpMaxHd(); const g0 = DAUO.CF.gapNg; DAUO.CF.gapNg = 1; const d0 = S.tui[tenM(o.dan)] || 0, r = DAUO.sanNg(0); DAUO.CF.gapNg = g0; y('người chơi săn đầu ổ: thắng thì có nội đan, ổ mất đầu', r === true && S.tui[tenM(o.dan)] === d0 + 1 && !DAUO.song(o)); y('… săn lại ngay thì không có gì', DAUO.sanNg(0) === false);
      delete S.dauO; khoe(); S.dang = { id: ev.id, step: 'S2' }; const r2 = window.battle('kho', 'hung thú', null, { loai: 'yeu_thu' }); S.dang = null; y('… sự kiện đánh đúng con đầu ổ', !!r2 && (!r2.win || !DAUO.song(o))); }
    y('chữ đủ', ['nut', 'vua_ha', 'yeu', 'het_suc', 'khong_gap', 'ha_ta', 'viec', 'la', 'tin_ha', 'tin_moi', 'nghe_ha'].every(k => LOI.co('dauo.' + k)));
    // ---- ván cũ, tất định ----
    { lai(); delete S.ytO; delete S.dauO; S.yt = { 'VY-01|Kim Điêu Liệp Phong': [2, 'VY-01'], 'NODE_01|Kim Điêu Liệp Phong': [3, 'VY-06'] }; D.dan(); y('ván lưu cũ: giữ số con ở ổ, bỏ đàn đặt sai chỗ, thêm ổ mới', so('VY-01', L)[0] === 2 && !so('NODE_01', L) && Object.keys(S.yt).length === OT.O.length); sauThang(2); y('… chạy tiếp được', Object.keys(S.yt).length >= OT.O.length); }
    { const chay = () => { lai(); sauThang(8); return JSON.stringify([S.yt, S.dauO, NPCS.map(p => [p.node, p.bac, p.nac])]); }, a = chay(), b = chay(); y('chạy lại ra y hệt', a === b); }
    { lai(); sauThang(36); y('ba năm: không ổ nào mất, có đầu ổ bị hạ', OT.O.every(o => so(o.nut, o.loai)) && Object.keys(DAUO.dem).some(k => /^ha/.test(k)), JSON.stringify(DAUO.dem)); }
  },
  // Bước 3.2: khung sự kiện sinh từ áp lực (the_gioi/154 E1, su_kien_tg.js)
  dot32(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const SKT = window.SKT, CO = window.CO, HDC = window.HDC, STL = window.STL, DS = window.DS, LOI = G('LOI'), nut = DATA.ban_do.nut;
    y('có khung sự kiện', !!SKT); if (!SKT) return;
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; CO.quen(); }, nguoi = k => NPCS.filter(p => p.k === k && !p.chet && !p.vo), dau = k => nguoi(k).find(p => TLQ.dau(p)), nha = k => SKT.nha(k), taiNha = k => { const n = nha(k); return nguoi(k).filter(p => p.node === n).length; };
    const chuan = () => { S.tam = 1e6; S.bac = 1e6; S.hp = window.TT.hpMaxHd(); S.dang = null; S.ay = null; }, viec = id => DD_ACT.find(a => a.k === 'hd_' + id), hien = id => viec(id).ok(THI.HUB);
    sauThang(1); lai(); BC.dam();
    y('bí cảnh và sự kiện áp lực chung một lịch, không lẫn nhau', S.sktg.lich.length >= 5 && BC.ds().length === S.sktg.lich.filter(e => e.mau === 'BC-01').length && !SKT.ds().length);
    y('chữ của mọi dòng tình hình đều có', ['bd02.chuan_bi', 'bd02.dien_ra', 'bd02.ke_vi', 'bd03.chuan_bi', 'bd03.dien_ra', 'bd04.chuan_bi', 'bd04.dien_ra'].every(k => LOI.co('skt.dong.' + k)));
    const K = [...new Set(NPCS.filter(p => p.k && !p.chet && !p.vo).map(p => p.k))].filter(k => nguoi(k).filter(p => TLQ.dau(p)).length === 1 && nha(k) && nguoi(k).length >= 5).sort((a, b) => taiNha(b) - taiNha(a))[0];
    y('có thế lực đông người, có người đứng đầu để thử', !!K); if (!K) return;
    // ---- tang lễ, tranh ghế ----
    { lai(); const p = dau(K), n = nha(K); S.node = n; S.dd = 'hub'; STL.so(K).dk = 80; KT.choChet(p, 'gia'); const e = SKT.ds().find(e => e.chu === 'tl:' + K);
      y('người đứng đầu chết: có tang ở nhà thế lực, đoàn kết giảm', e && e.mau === 'BD-02' && e.node === n && STL.so(K).dk === 80 - SKT.CF.dkMat);
      y('… cờ tang, dòng tình hình', CO.co('tang_le', { nut: n }) === true && CO.co('su_kien:BD-02', { nut: n }) === 'chuan_bi' && /tang/.test(SHU.tom(n)) && CO.co('tang_le', { nut: nut.find(x => x.id !== n).id }) === false);
      y('… người trong thế lực và người ở đó biết tin', nguoi(K).every(q => TL.biet('sk_' + e.id + '_tang', q.id)));
      chuan(); y('… người chơi thấy việc viếng', hien('vieng_tang') && !hien('ung_ho_ghe')); const b = S.bac, q0 = STL.so(K).bac, hc = (S.qh[K] || {}).hc || 0; HDC.VIEC.vieng_tang();
      y('… viếng: tốn tiền phúng, tiền vào quỹ thế lực, hảo cảm tăng, chỉ một lần', S.bac === b - SKT.tienPhung() && STL.so(K).bac === q0 + SKT.tienPhung() && S.qh[K].hc > hc && !!THI.khoa('vieng_tang'));
      const ganO = nguoi(K).filter(q => q.id !== p.id && TL.hop(q.node, n, 99) <= 2);   // bản đồ đầy đủ: người của một thế lực ở rải rác, cách 4–9 chặng thì không ai đi viếng là đúng
      sauThang(1); const gan = ganO.some(q => !(q.bt > 0)); y('… tháng sau làm lễ' + (gan ? ', có người đi viếng' : ' (không ai ở gần)'), e.pha === 'dien_ra' && (!gan || Object.keys(e.tham).length > 1), Object.keys(e.tham).length); const di = Object.keys(e.tham).filter(id => id !== 'nc' && NPCS[id].di && NPCS[id].di.ly === 'vieng').length;
      sauThang(1); y('… lễ xong thì tranh ghế, đếm được khách', (e.pha === 'ke_vi' || e.pha === 'het') && (gan ? e.khach > 0 : e.khach >= 0), e.khach + ' khách, ' + di + ' người đi từ xa');
      const uv = SKT.ungVien(K); if (e.pha === 'ke_vi' && uv.length > 1) { chuan(); S.node = n; S.thanh_vien[K] = true; y('… thấy việc ủng hộ', hien('ung_ho_ghe')); HDC.VIEC.ung_ho_ghe(); const u = uv[0].ut || 0; HDC.chon(0); y('… ủng hộ: người đó thêm uy tín, mỗi tháng một lần', uv[0].ut === Math.min(100, u + SKT.CF.utNc) && !!THI.da('ung_ho_ghe'), u + ' → ' + uv[0].ut); }
      sauThang(12); y('… rồi cũng xong', e.pha === 'het', e.ket); if (dau(K)) y('… có người mới thì hết đếm ghế trống', !S.sktg.mat[K]); }
    // ---- nội loạn ----
    const loan = f => { lai(); const p = dau(K); BC.dam(); sauThang(1); const s = STL.so(K); f && f(p); S.sktg.dh['tl:' + K] = 30; s.dk = 20; sauThang(1); return SKT.ds().find(e => e.chu === 'tl:' + K && e.mau === 'BD-03'); };
    { const e = loan(), n = nha(K); y('đoàn kết thấp lâu ngày: có mầm nội loạn', e && e.pha === 'chuan_bi' && !S.sktg.dh['tl:' + K]);
      STL.so(K).dk = 20; sauThang(1); y('… tháng sau chia phe, ai cũng tự chọn', e.pha === 'dien_ra' && e.A != null && Object.keys(e.tham).length === nguoi(K).filter(p => !((p.giam || 0) > S.ngay)).length, JSON.stringify(Object.values(e.tham).reduce((o, v) => (o[v] = (o[v] || 0) + 1, o), {})));
      const chup = TG.chup(), so = nguoi(K).length, x0 = S.tgx.nut[n].x, song = NPCS.filter(p => !p.chet).length, A = e.A;
      const kq = j => { TG.khoiPhuc(chup); const z = SKT.ds().find(x => x.id === e.id); if (z.B == null) { const B = nguoi(K).find(p => p.id !== A); z.B = B.id; z.tham[B.id] = 'B'; } return z; };
      { const z = kq(), B = NPCS[z.B]; sauThang(1); y('… phân thắng thua: kẻ thua rời thế lực, đoàn kết về mức vừa, nơi đó xáo trộn', ['giu', 'lat'].includes(z.ket) && nguoi(K).length < so && STL.so(K).dk >= SKT.CF.dkXong && S.tgx.nut[n].x > x0 && (z.ket === 'giu' ? !B.k : TLQ.dau(B)), z.ket); y('… có ghi sổ sự', S.su.some(s => s.loai === 'noi_loan')); }
      { const z = kq(); chuan(); S.node = n; S.dd = 'hub'; CO.quen(); y('… người chơi thấy việc xen vào', hien('chuyen_noi_loan')); HDC.VIEC.chuyen_noi_loan(); y('… ba lựa chọn: hai phe và hoà giải', HDC.bang.ds.length === 3); const l0 = SKT.lucPhe(z, 'A'); HDC.chon(0); y('… theo phe thì phe đó mạnh lên', SKT.lucPhe(z, 'A') > l0); sauThang(1); const q = S.qh[K]; y('… thắng được quý, thua bị ghét', z.thang === 'A' ? q.hc > 0 : q.th > 0, z.thang); }
      { const z = kq(), h0 = SKT.CF.hoa; SKT.CF.hoa = 5; const pH = SKT.pHoa; SKT.pHoa = () => 1; chuan(); S.node = n; HDC.VIEC.chuyen_noi_loan(); HDC.chon(2); y('… hoà giải được: không ai phải đi', z.ket === 'hoa' && nguoi(K).length === so); SKT.pHoa = pH; SKT.CF.hoa = h0; }
      TG.khoiPhuc(chup); }
    { const e = loan(p => { S.sktg.mat[K] = [TH.idx(), null, 3, null]; NPCS.forEach(q => { if (q.k === K && TLQ.dau(q)) q.cv = DATA.chuc_vu[K][DATA.chuc_vu[K].length - 1]; }); TCHUC.CF.bat = true; }); y('chuỗi đã quá trần độ sâu: không gieo thêm', !e); }
    // ---- dân bỏ đi ----
    { const TG_d = (c, m) => { const g = TG.chup(); TG.khoiPhuc(c); const d = S.tgx.nut[m].d; TG.khoiPhuc(g); return d; }; lai(); sauThang(1); const n = nut.map(x => x.id).find(x => S.tgx.nut[x] && Object.keys(ADJ[x] || {}).some(m => S.tgx.nut[m] && S.tgx.nut[m].an >= 45 && NODE[m].quoc_gia === NODE[x].quoc_gia));
      const kho0 = SKT.kho; SKT.kho = x => (x === n ? 3 : 0); const tong = () => Object.values(S.tgx.nut).reduce((a, s) => a + s.d, 0); S.sktg.dh['nut:' + n] = 10; sauThang(1); const e = SKT.ds().find(e => e.chu === 'nut:' + n); y('nơi khổ lâu ngày: có mầm bỏ đi', e && e.mau === 'BD-04' && e.pha === 'chuan_bi');
      if (e) { sauThang(1); y('… dân đi sang nơi kề', e.pha === 'dien_ra' && e.di > 0 && !!ADJ[n][e.toi], e.di + ' suất → ' + NODE[e.toi].ten); S.node = n; S.dd = 'hub'; chuan(); CO.quen(); y('… người chơi thấy việc giúp', hien('giup_dan_di')); const c1 = TG.chup();
        HDC.VIEC.giup_dan_di(); const b = S.bac; HDC.chon(0); const d = e.di; sauThang(1); y('… phát gạo: dân thôi đi', S.bac < b + 1 && e.ket === 'duoc_giup' && e.di === d);
        for (const lui of [0, 1]) { TG.khoiPhuc(c1); S.node = n; S.dd = 'hub'; chuan(); CO.quen(); const z = SKT.ds().find(x => x.id === e.id), t0 = tong(), phi = DG.phi; let den = ''; DG.phi = (ai, a, b, m) => (ai === S ? [{ k: 'C0-02', nut: b, muc: 1, goc: 5, phi: 5 }] : phi(ai, a, b, m));
          const b0 = S.bac; S.bac = lui ? 0 : b0; HDC.VIEC.giup_dan_di(); const i = HDC.bang.ds.findIndex((x, j) => j > 0 && !x.off); den = HDC.bang.ds[i].ten; HDC.chon(i); const tra = () => { if (S.dgCho) DG.lam('tra'); if (S.sktg.dua) di(S.sktg.dua.to); };   // trả phí xong UI.di chạy hoạt cảnh rồi mới gọi di()
          if (S.dgCho && !lui) tra(); else if (S.dgCho) DG.lam('lui');
          if (lui) { y('… bị trạm giữ lại: chưa mất lượt', S.node === n && !!S.sktg.dua && !THI.da('giup_dan_di')); S.bac = b0; di(S.sktg.dua.to); tra(); }
          DG.phi = phi; y('… đưa dân tới nơi' + (lui ? ' sau khi qua trạm' : ''), S.node !== n && z.tham.nc === 'dua' && !S.sktg.dua && !!THI.ng()['giup_dan_di|' + n] && S.tgx.nut[n].d < TG_d(c1, n) && Math.abs(tong() - t0) < 0.05, JSON.stringify([den, S.node === n, z.tham.nc, S.sktg.dua, S.tgx.nut[n].d, TG_d(c1, n), tong() - t0, S.dang && S.dang.id, S.cong])); }
        TG.khoiPhuc(c1); sauThang(4); const z = SKT.ds().find(x => x.id === e.id); y('… không ai giúp thì đi vài tháng rồi thôi', z.ket === 'xong' && z.di > d, z.di); }
      SKT.kho = kho0; const a = S.tgx.nut[n].d, t0 = tong(), v = DS.diDan(n, Object.keys(ADJ[n]).filter(m => S.tgx.nut[m]), 0.02); y('di dân: đi bao nhiêu thì nơi khác thêm bấy nhiêu', v > 0 && Math.abs(tong() - t0) < 0.05 && Math.abs(a - S.tgx.nut[n].d - v) < 0.05, v); }
    // ---- trần, thế giới yên thì không có chuyện ----
    { lai(); sauThang(1); for (const k of new Set(NPCS.filter(p => p.k && !p.chet).map(p => p.k))) { S.sktg.dh['tl:' + k] = 24; STL.so(k).dk = 10; } sauThang(1); y('mọi thế lực cùng căng: vẫn không quá trần cùng lúc', SKT.song().filter(e => e.mau === 'BD-03').length <= SKT.D.mau['BD-03'].tran.cung && SKT.song().some(e => e.mau === 'BD-03')); }
    { lai(); const nam = {}; for (let t = 0; t < 36; t++) { sauThang(1); } SKT.ds().forEach(e => { const q = Math.floor(e.t0 / 12); nam[q] = (nam[q] || 0) + 1; }); y('36 tháng tự chạy: không năm nào quá trần', Object.values(nam).every(v => v <= SKT.D.tran_nam), JSON.stringify(nam)); y('… thế lực có chuyện đều đang yếu (mất người đứng đầu, thiếu tiền hoặc rời rạc)', SKT.ds().filter(e => e.mau === 'BD-03').every(e => e.sau > 1 || STL.so(e.chu.slice(3)).am > 0 || STL.so(e.chu.slice(3)).dk < 60)); y('… chữ đủ khoá', !Object.keys(LOI.thieu).some(k => /^skt/.test(k)), Object.keys(LOI.thieu).filter(k => /^skt/.test(k)).join(' ')); }
    lai(); y('khôi phục ván không lỗi', !SKT.ds().length);
  },
  // Bước 2.3: người về nhà thế lực (the_gioi/156 §3.10b), chợ bán theo dải (the_gioi/155 §3.2b, cho_dai.js)
  dot23(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    const CHD = window.CHD, TN = window.TN, GV = window.GV, TUH = window.TUH, DP = window.DP, LOI = G('LOI'), DCH = window.DCH, nut = DATA.ban_do.nut, NL = TN.nl;
    y('có luật chợ theo dải', !!CHD); if (!CHD) return;
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; }, dai = n => G('KN').daiNac(n) || 1, mon = d => Object.keys(NL).find(id => NL[id].d === d && NL[id].h === 'pho_thong') || Object.keys(NL).find(id => NL[id].d === d);
    const thanh = nut.find(n => n.loai === 'Thành Trì').id, tran = nut.find(n => n.loai === 'Trấn' && CHD.tran(n.id) === 2).id;
    // dân cư
    if (/dd=1/.test(search)) {
      const song = NPCS.filter(p => !p.vo && !p.chet && !p.dv), o = l => song.filter(p => l.test(NODE[p.node].loai)), MON = /Sơn Môn|Thế Gia/, mon_ = nut.filter(n => MON.test(n.loai)), tb = l => { const k = nut.filter(n => l.test(n.loai)); return o(l).length / k.length; };
      y('sơn môn, thế gia đông hơn thành, thành và trấn đông hơn thôn thường', tb(MON) > tb(/Thành/) && tb(/Thành/) > tb(/^Thôn/) && tb(/Trấn/) > 0, [tb(MON), tb(/Thành/), tb(/Trấn/), tb(/^Thôn/)].map(x => x.toFixed(1)).join(' / '));
      y('gần nửa người có tên ở sơn môn, thế gia', o(MON).length / song.length > 0.4, o(MON).length + ' / ' + song.length);
      const nha = (k, n) => ((DATA_HE.tl_goc[k] || {}).nha || []).includes(n) || SHU.chi(n) === k;
      y('mỗi sơn môn, thế gia: quá nửa là người nhà', mon_.every(n => { const l = song.filter(p => p.node === n.id); return l.filter(p => p.k && nha(p.k, n.id)).length * 2 > l.length; }), mon_.map(n => { const l = song.filter(p => p.node === n.id); return l.filter(p => p.k && nha(p.k, n.id)).length + '/' + l.length; }).join(' '));
      y('người ở thành, trấn chỉ thuộc thế lực có mặt ở đó', o(/Thành|Trấn/).every(p => !p.k || NODE[p.node].the_luc.includes(p.k)));
      const thon = nut.filter(n => n.loai === 'Thôn').map(n => [n.id === S.node, song.filter(p => p.node === n.id).length]), dau = thon.find(x => x[0])[1]; y('thôn đầu của người chơi đông hơn các thôn khác', thon.every(x => x[0] || x[1] < dau) && dau >= 7, thon.map(x => (x[0] ? '*' : '') + x[1]).join(' '));
      y('tổng số người gần như cũ (chưa kể người đứng đầu, cán bộ sinh thêm ở 3.7)', song.length >= 140 && song.length <= 170, song.length);
      const p = song.find(p => p.k && nut.some(n => nha(p.k, n.id) && n.id !== p.node)), n = nut.find(n => nha(p.k, n.id) && n.id !== p.node), k = p.k, a = DCH.loiTai(p, n.id, {}); p.k = null; const b = DCH.loiTai(p, n.id, {}); p.k = k; y('cân nhắc chỗ ở: nhà thế lực mình có lợi thêm', a > b, (a - b).toFixed(2));
    }
    // chợ
    lai(); sauThang(6); { const xau = []; for (const n in S.kho) for (const id in S.kho[n]) if (S.kho[n][id] > CHD.max(n, id)) xau.push(n + ':' + id); y('sau 6 tháng: không chợ nào có hàng vượt trần', !xau.length, xau.slice(0, 5).join(' ')); y('… thôn, trấn vẫn đủ hàng dải 1–2', [1, 2].every(d => Object.keys(S.kho[tran] || {}).some(id => NL[id].d === d)) || Object.keys(S.kho).some(n => NODE[n].loai === 'Trấn' && Object.keys(S.kho[n]).some(id => NL[id].d === 2))); }
    { const nen = n => (window.KC ? KC.bac(n) : 0), goc = n => (/Thành|Hắc Thị/.test(NODE[n].loai) ? 3 : 2); y('trần: theo bậc nơi, thấp nhất trấn 2, thành 3', nut.every(n => CHD.tran(n.id) >= goc(n.id) && CHD.tran(n.id) <= Math.max(3, nen(n.id))) && CHD.max(thanh, mon(3)) < CHD.max(thanh, mon(1)), nut.filter(n => CHD.tran(n.id) > 3).map(n => n.id + ':' + CHD.tran(n.id)).join(' ')); }
    { lai(); S.kho = { [tran]: { [mon(3)]: 5, [mon(1)]: 4 }, [thanh]: { [mon(3)]: 8, [mon(4)]: 2 } }; delete S.chdDon; CHD.don(); y('ván lưu cũ: hàng vượt trần rời chợ, hàng thường giữ nguyên', !S.kho[tran][mon(3)] && S.kho[tran][mon(1)] === 4 && S.kho[thanh][mon(3)] === CHD.max(thanh, mon(3)) && S.kho[thanh][mon(3)] > 0 && !S.kho[thanh][mon(4)]); }
    // bán món vượt trần
    { lai(); sauThang(1); const T = S.tgx.tl, k = Object.keys(T).find(k => window.TLV.tran(k) >= 4 && NPCS.some(p => p.k === k && !p.vo && !p.chet)), p = NPCS.find(p => p.k === k && !p.vo && !p.chet), id = mon(3), g = GV.goc(id); T[k].bac = 1e5; const b = T[k].bac, h = (T[k].kho || {})[3] || 0, tran = nut.find(n => n.loai === 'Trấn' && !CHD.max(n.id, id)).id;   /* trấn có võ giả bậc 3 thì bày được (200 T1), lấy trấn chưa tới bậc */ delete (S.kho[tran] || {})[id];
      y('bán món dải 3 ở trấn: vào kho thế lực của người bán, trả bằng quỹ', CHD.nhap(tran, id, 2, p) === 'kho' && !(S.kho[tran] || {})[id] && T[k].kho[3] === h + g * 2 && T[k].bac < b, T[k].bac - b);
      Object.values(T).forEach(s => { s.bac = 0; }); const c0 = (S.chung || {})[id] || 0; y('… không thế lực nào đủ quỹ thì hàng vào kho chung, quỹ không âm', CHD.nhap(tran, id, 1, p) === (window.KC ? 'chung' : 'di') && (!window.KC || S.chung[id] === c0 + 1) && Object.values(T).every(s => s.bac >= 0)); y('bán món dải 1: ra chợ như cũ', CHD.nhap(tran, mon(1), 1, p) === 'cho' && S.kho[tran][mon(1)] > 0); }
    // tiệm vật tu hành
    { lai(); const n1 = [...Array(19).keys()].map(x => x + 1).filter(n => dai(n) === 3)[0], n4 = [...Array(19).keys()].map(x => x + 1).filter(n => dai(n) === 4)[0], full = /full/.test(search); S.bac = 1e7; S.dd = 'hub';
      datNac(2); S.node = tran; y('dải 1: tiệm ở trấn có hàng', DP.hangThuoc().length > 0);
      datNac(n1); const ds = TUH.dsVat(TUH.thanhNac(n1)[0]); y('dải 3: tiệm ở trấn không bán, nói rõ lý do', !DP.hangThuoc().some(x => /^th:/.test(x.id)) && /thành/.test(CHD.vi(tran, 3)), CHD.vi(tran, 3));
      { const b = S.bac; TUH.layVat(ds[0].it.ten, ds[0].bac); y('… bấm mua cũng không được, không mất bạc', S.bac === b && !(S.tui[ds[0].it.ten] > 0)); y('… ngăn Tu hành ẩn nút mua', !/data-lay="[^"]*" data-bac="[^"]*">Mua/.test(TUH.html())); }
      S.node = thanh; const c = CHD.con(thanh, 3); y('… ở thành thì mua được', c > 0 && /data-lay/.test(TUH.html())); TUH.layVat(ds[0].it.ten, ds[0].bac); y('… mỗi lần mua bớt một suất trong tháng', S.tui[ds[0].it.ten] === 1 && CHD.con(thanh, 3) === c - 1);
      for (let j = 0; j < 20; j++) TUH.layVat(ds[0].it.ten, ds[0].bac); y('… hết suất thì thôi, sang tháng có lại', S.tui[ds[0].it.ten] === c && !!CHD.vi(thanh, 3)); { const t = S.tiemDai[thanh][0]; S.tiemDai[thanh][0] = t - 1; y('… sang tháng', CHD.con(thanh, 3) === c); }
      datNac(n4); y('dải 4: không tiệm nào bán', nut.every(n => CHD.con(n.id, 4) === 0) && /không ra chợ/.test(CHD.vi(thanh, 4)));
      const p = NPCS.find(p => !p.vo && !p.chet); p.node = thanh; const q = CHD.noiMua(p, 3); y('NPC mua dải 3 ở nơi còn hàng, chừa lại cho người khác', q && q.n === thanh && q.phu === 1); S.tiemDai = {}; nut.forEach(n => { while (CHD.con(n.id, 3) > CHD.CF.chua) CHD.tru(n.id, 3); }); y('… hết phần thì không mua được', CHD.noiMua(p, 3) === null && CHD.noiMua(p, 4) === null && !!CHD.noiMua(p, 2)); }
    // chạy dài
    { lai(); sauThang(24); const L = NPCS.filter(p => !p.vo && !p.chet), am = Object.values((S.tgx || {}).tl || {}).filter(s => s.bac < 0).length; y('24 tháng: không quỹ nào âm', !am, am); if (/dd=1/.test(search)) { const m = L.filter(p => /Sơn Môn|Thế Gia/.test((NODE[p.nha || p.node] || {}).loai)).length; y('… sơn môn, thế gia không vắng đi', m / L.length > 0.35, m + ' / ' + L.length); } }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Bước 3.8: NPC tự tìm cách qua bình cảnh công pháp, kho thế lực nghiêng theo chủ tu (the_gioi/177 CP2, 176 §15.2, tim_ngo.js)
  dot38(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); sauThang(2);
    const N = window.TNGO, BCP = window.BCP, KN = G('KN'), TLV = window.TLV, NTL = window.NTL, DSAN = window.DSAN, GC = window.GC, LOI = G('LOI'), DCH = window.DCH, KL = DATA_HE.ky_nang, idx = () => TH.idx();
    y('có phần tự tìm cách', !!N); if (!N) return;
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; }, tim = f => KL.find(k => !k.gioi && k.so_tang >= 4 && f(k));
    const V = tim(k => k.loai === 'vo_ki' && k.pham === 'ha'), C = tim(k => k.loai === 'cong_phap' && ['ha', 'trung'].includes(k.pham) && k.nguyen_to && k.nguyen_to !== 'vo');
    // người thử: khoẻ, rảnh, ở nhà, chỉ có một môn đang kẹt
    const nguoi = (k, tang, bc, o) => { const p = NPCS.find(p => !p.vo && !p.chet && p.kn && p.gdinh == null && p.chu == null && !(p.nhin > 0) && !(window.TRE && window.TRE.giuChan(p))); Object.assign(p, { bt: 0, giam: 0, nac: 9, bac: 0, k: '', diemCH: 0, tui: {}, tag_w: {}, di: null, lanh: null, tu: null, haiDen: null, truy: null }, o); ['nang', 'ngoDi', 'ngoT', 'sanT', 'hoc'].forEach(x => delete p[x]); p.nha = p.node; p.kn = { [k.id]: { tang, td: 99, bc: Object.assign({ t: tang + 1, d0: 9 }, bc) } }; return p; };
    const mot = p => { const gi = NPCS.filter(q => q !== p).map(q => [q, q.kn]); NPCS.forEach(q => { if (q !== p) q.kn = null; }); const d0 = Object.assign({}, N.dem); N.thang(); gi.forEach(([q, kn]) => { q.kn = kn; }); const r = {}; for (const x in N.dem) if (N.dem[x] !== (d0[x] || 0)) r[x] = N.dem[x] - (d0[x] || 0); return r; };
    // không có gì hợp
    { lai(); const p = nguoi(C, 2, { tn: 1 }); S.kho = {}; const n = p.node, xa = BCP.HE_NOI[C.nguyen_to]; BCP.HE_NOI[C.nguyen_to] = []; const hn = BCP.hopNoi; BCP.hopNoi = () => false; const r = mot(p); BCP.hopNoi = hn; BCP.HE_NOI[C.nguyen_to] = xa; y('không cách nào hợp thì mài như cũ, không đi đâu', r.mai === 1 && !p.ngoDi && p.node === n && p.kn[C.id].tang === 2, JSON.stringify(r)); }
    // tới nơi hợp hệ
    { lai(); const p = nguoi(C, 2, { tn: 1 }); S.kho = {}; const den = Object.keys(NODE).find(n => n !== p.node && n !== '__chet__' && NHO.hop(p.node, n) === 1 && DCH.duong(p.node, v => v === n, 8)), hn = BCP.hopNoi; BCP.hopNoi = (k, n) => n === den; mot(p); y('thiếu phần luyện: tính đi tới nơi hợp hệ', p.ngoDi && p.ngoDi.l === 'ngo_noi' && p.ngoDi.den === den, JSON.stringify(p.ngoDi));
      let toi = 0; for (let j = 0; j < 4 && !toi; j++) { sauThang(1); if (p.node === den || (p.di && p.di.den === den && p.di.pha === 'o')) toi = 1; } BCP.hopNoi = hn; y('… lên đường thật và tới nơi', toi === 1, p.node + ' / ' + den); }
    // tìm thầy
    { lai(); const p = nguoi(V, 2, { tn: 1 }), q = NPCS.find(q => q !== p && !q.vo && !q.chet && q.node !== p.node && !q.di && !(q.bt > 0) && !((q.giam || 0) > S.ngay) && NHO.hop(p.node, q.node) >= 1 && NHO.hop(p.node, q.node) <= 2);
      S.kho = {}; p.nac = 19; const dan = () => { const nho = { thu: { [p.node]: [] }, nut: [], song: [q] }; return N.cach(p, N.ket(p), nho); };
      q.kn = { [V.id]: { tang: 3, td: 0 } }; S.bond = {}; const la = dan().filter(x => x.hd === 'ngo_thay').length; S.bond = { [q.id + '>' + p.id]: { a: 70, h: 0 } }; const quen = dan().filter(x => x.hd === 'ngo_thay'); q.kn[V.id].tang = 2; const kem = dan().filter(x => x.hd === 'ngo_thay').length;
      y('tìm thầy: chỉ người quen đã qua tầng đó, người lạ hay người chưa tới thì không', !la && quen.length === 1 && quen[0].den === q.node && !kem, [la, quen.length, kem].join()); }
    // đi săn
    { lai(); const D = DSAN.dan(), key = Object.keys(D).find(k => D[k][0] >= 1), n = key.slice(0, key.indexOf('|')), l = key.slice(key.indexOf('|') + 1), nac = DSAN.nacYt(n, l), nho = { thu: { [n]: [{ n, l, nac, x: null }] }, nut: [], song: [] };
      const p = nguoi(V, 2, { tn: 1 }); p.node = p.nha = n; S.kho = {}; p.nac = nac; const a = N.cach(p, N.ket(p), nho).filter(x => x.hd === 'ngo_san').length; p.nac = nac + 3; const b = N.cach(p, N.ket(p), nho).filter(x => x.hd === 'ngo_san').length; y('đi săn lấy trận thắng: thú kém mình quá một nấc thì không tính', a === 1 && b === 0, a + ' ' + b);
      p.nac = nac; const f = w => { p.tag_w = w; return N.cach(p, N.ket(p), nho)[0].diem; }, gan = f({ dung_cam: 1 }), nhat = f({ nhat_gan: 1 }); y('… người gan muốn đi hơn người nhát', gan > nhat, gan.toFixed(0) + ' > ' + nhat.toFixed(0)); p.sanT = idx(); y('… mỗi tháng một chuyến', !N.cach(p, N.ket(p), nho).filter(x => x.hd === 'ngo_san').length); }
    // chợ xa
    { lai(); const p = nguoi(V, 2, { cd: 0 }), m = BCP.dsMon(V)[0], den = Object.keys(NODE).find(n => n !== p.node && n !== '__chet__' && NHO.hop(p.node, n) === 1), nho = () => ({ thu: { [p.node]: [] }, nut: [], song: [] }); S.kho = { [den]: { [m.id]: 50 } }; const f = () => N.cach(p, N.ket(p), nho()).filter(x => x.hd === 'ngo_mua').length; const a = f(); p.bac = 1e6; const b = f(); y('chợ nơi khác có món ngộ: đủ tiền mới tính tới', a === 0 && b === 1, a + ' ' + b); }
    // kho theo chủ tu
    const L = S.tgx.tl, bk = k => k.binh_khi, c1 = Object.keys(L).filter(k => L[k].m > 0 && TLV.tran(k) >= 2 && NTL.chuTu(k).length).sort().map(k => ({ k, hop: tim(x => x.loai === 'vo_ki' && ['ha', 'trung'].includes(x.pham) && NTL.chuTu(k).includes(bk(x))), lech: tim(x => x.loai === 'vo_ki' && ['ha', 'trung'].includes(x.pham) && !NTL.chuTu(k).includes(bk(x))) })).find(o => o.hop && o.lech); y('có thế lực để thử kho', !!c1); if (!c1) return;
    const ai = { nac: 9, k: c1.k, diemCH: 1e5, cv: '' }, so = o => Object.assign(S.tgx.tl[c1.k], { bac: 0, m: 1000, kho: {}, pv: 1 }, o), K = x => N.kho(ai, c1.k, x);
    { lai(); so({ bac: 1e6 }); const a = K(c1.hop), b = K(c1.lech); y('quỹ đầy, kho trống: món hợp chủ tu đặt mua được, món lệch hệ thì không', a.loai === 'hop' && !a.vi && b.loai === 'lech' && b.vi === 'het', NTL.chuTu(c1.k).join());
      so({ kho: { 1: 1e5, 2: 1e5 } }); const c = K(c1.hop), d = K(c1.lech), g = x => TLV.diem(9, x.g); y('… kho có thật thì cả hai lấy được, cùng cách tính điểm cống hiến', !c.vi && !d.vi && c.diem === g(c) && d.diem === g(d), c.diem + ' ' + d.diem);
      const v = Object.assign({}, S.tgx.tl[c1.k].kho); N.layKho(ai, c); y('… lấy ra thì kho vơi đúng giá món, trừ đúng điểm, bớt một suất', S.tgx.tl[c1.k].kho[c.d] === v[c.d] - c.g && ai.diemCH === 1e5 - c.diem && ai.suatKho[1] === 1); so({ bac: 1e6, kho: {} }); N.layKho(ai, K(c1.hop)); y('… đặt mua thì trừ ngân khố, không sinh vật', S.tgx.tl[c1.k].bac === 1e6 - c.g, S.tgx.tl[c1.k].bac); }
    // người chơi cùng luật
    { lai(); datNac(9); const k = c1.hop, s = { tang: 2, td: 99 }; S.kn = { [k.id]: s }; S.kn_tu = k.id; S.kn_van = []; S.tui = {}; S.thanh_vien = { [c1.k]: true }; S.ch = { [c1.k]: 1e5 }; delete S.suatKho; so({ bac: 1e6 }); const h = BCP.html(k.id); y('người chơi: ngăn Kĩ năng có nút đổi món ngộ ở kho', /data-bck="[^"]+" >/.test(h) && !/undefined|\{/.test(h), h.replace(/<[^>]*>/g, ' ').slice(0, 220));
      const x = N.kho(S, c1.k, k); y('… đổi được, trừ cống hiến, món vào túi, dùng được ngay', N.doiNg(k.id) && S.ch[c1.k] === 1e5 - x.diem && S.tui[x.m.ten] === x.m.so && BCP.dungMon(k.id, x.m.ten)); y('… đã có món ngộ rồi thì không đổi nữa', !N.doiNg(k.id)); S.kn = { [c1.lech.id]: { tang: 2, td: 99 } }; S.kn_tu = c1.lech.id; so({ bac: 1e6 }); y('… món lệch hệ mà kho trống: nút tắt và nói vì sao', /disabled/.test(BCP.htmlKho(BCP.xet(S, c1.lech.id))) && !N.doiNg(c1.lech.id)); y('dòng kho ghi chủ tu', /Món ngộ sẵn nhất cho: /.test(TLV.dong(c1.k)) && !/undefined|\{/.test(TLV.dong(c1.k)), TLV.dong(c1.k)); }
    // thế giới chạy
    lai(); const d0 = Object.assign({}, N.dem); sauThang(24); const them = k => (N.dem[k] || 0) - (d0[k] || 0); y('24 tháng: cả săn, tìm thầy, tới nơi và kho đều có người dùng', them('ngo_san') > 0 && them('ngo_thay') > 0 && them('ngo_noi') > 0 && them('kho_hop') > 0, JSON.stringify(N.dem)); y('… không ai giữ chuyến tính đi quá lâu', !NPCS.some(p => !p.chet && p.ngoDi && idx() - p.ngoDi.t > 12)); y('không khoá chữ nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', '));
    { const a = TG.chup(), b = () => JSON.stringify(NPCS.map(p => [p.id, p.node, p.bac, p.nac, p.kn, p.ngoDi])); sauThang(3); const x = b(); TG.khoiPhuc(a); sauThang(3); y('chụp rồi chạy lại ra y như cũ', b() === x); } TG.khoiPhuc(m0);
  },
  dot38tat(search, i) {
    napVao(search == null ? '?dd=1&cp2=0' : search, +i || 0); sauThang(6); y('tắt: không có phần tự tìm cách, không ai đi vì ngộ, kho như cũ', !window.TNGO && !CN.hd.ngo_san && !window.DCH.dem.ngo && !window.BCP.khoNgo && !window.BCP.htmlKho && window.BCP.dem.npc_qua > 0);
  },
  // Bước 2.2: bình cảnh công pháp 2 trong 3 đường, công pháp theo giới (the_gioi/177 CP1); lớp bình cảnh cũ của NPC (129) chỉ còn tìm vật đúng thanh
  dot22(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const BCP = window.BCP, KN = G('KN'), BNH = window.BNH, TUH = window.TUH, NHQ = G('NHQ'), TN = window.TN, LOI = G('LOI'), SU = window.SU, CO = G('CO'), KL = DATA_HE.ky_nang, T = DATA_HE.thang;
    y('có bình cảnh công pháp', !!BCP); if (!BCP) return;
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.kn = {}; S.kn_van = []; S.kn_tu = null; S.tui = {}; }, len19 = n => { datNac(n || 19); S.tc = S.tc || {}; Object.keys(NV.TEN_TC).forEach(x => { S.tc[x] = 100; }); }, tim = f => KL.find(k => !k.gioi && f(k));
    const dat = (k, tang, td, ai) => { ai = ai || S; ai.kn = ai.kn || {}; ai.kn[k.id] = { tang, td: td == null ? 99 : td }; if (ai === S) S.kn_tu = k.id; return ai.kn[k.id]; };
    // dữ liệu
    { const tr = []; for (let d = 1; d <= 5; d++) for (const h of Object.keys(DATA_HE.ky_nang_khung.nguyen_to).concat('khoang')) if (!((T.ngo_cp[d] || {})[h] || []).length) tr.push(d + h); y('mỗi hệ, mỗi dải đều có món ngộ', !tr.length, tr.join(' ')); const kn = [...new Set(Object.values(T.ngo_cp).flatMap(o => Object.values(o).flat()))].filter(id => !(T.nguon[TN.nl[id].t] || []).length); y('… món nào cũng có nơi lấy', !kn.length, kn.join(' ')); }
    if (search) { const co = new Set(TN.diem.concat(window.OT ? window.OT.diemO() : []).flatMap(d => (d.nl || []).map(x => x[0]))), tr = []; for (const d of [1, 2, 3]) for (const h in T.ngo_cp[d]) if (!BCP.dsMon({ pham: ['', 'ha', 'trung', 'thuong'][d], loai: h === 'khoang' ? 'vo_ki' : 'cong_phap', nguyen_to: h }).some(m => co.has(m.id))) tr.push(d + h); y('bản thử Đại Dực: dải 1–3 hệ nào cũng có món tìm được trên bản đồ', !tr.length, tr.join(' ')); const N = DATA.ban_do.nut.map(n => n.id), th = Object.keys(BCP.HE_NOI).filter(e => !N.some(n => BCP.hopNoi({ nguyen_to: e }, n))); y('… và hệ nào cũng có nơi luyện hợp', !th.length, th.join(' ')); }
    y('mốc: 4 tầng là 3 và 4, 5 tầng là 3 và 5, thần công 4, 8 và tầng cuối', JSON.stringify([4, 5, 12].map(n => BCP.moc({ id: 'thu' + n, so_tang: n }))) === '[[3,4],[3,5],[4,8,12]]');
    // chặn
    const V = tim(k => k.loai === 'vo_ki' && k.pham === 'ha' && k.so_tang >= 4 && k.nac_bat_dau <= 2), C = tim(k => k.loai === 'cong_phap' && ['ha', 'trung'].includes(k.pham) && k.so_tang >= 4 && k.nguyen_to && k.nguyen_to !== 'vo'), M = tim(k => k.loai === 'tam_phap' && ['ha', 'trung'].includes(k.pham) && k.so_tang >= 4), H = tim(k => k.pham === 'thuong' && k.so_tang >= 4 && k.loai === 'tam_phap');
    { lai(); len19(); const s = dat(V, 2, 50); y('chưa đầy thanh thì vẫn luyện được', KN.duTang(V, 3, S)); s.td = 99; y('đầy thanh mà chưa đủ đường thì không lên', !KN.duTang(V, 3, S)); KN.tu(V.id, 30, 'luyen_tap', null); y('… luyện thêm không lên, không mất tiến độ', s.tang === 2 && s.td >= 99, s.tang + '/' + s.td); const u = dat(V, 1, 99); y('… tầng không phải mốc thì không chặn', KN.duTang(V, 2, S) && u.tang === 1); }
    // món
    { lai(); len19(); const s = dat(V, 2), m = BCP.dsMon(V)[0]; S.tui[m.ten] = m.so - 1; y('thiếu món thì không dùng được', m.so < 2 || !BCP.dungMon(V.id, m.ten)); S.tui[m.ten] = m.so; y('dùng món ngộ: trừ đúng số, được 1 đường, chưa qua', BCP.dungMon(V.id, m.ten) && !S.tui[m.ten] && BCP.xet(S, V.id).so === 1 && s.tang === 2, m.ten + ' ×' + m.so); S.tui[m.ten] = 9; y('… không dùng lần hai', !BCP.dungMon(V.id, m.ten) && S.tui[m.ten] === 9);
      BCP.xet(S, V.id); for (let j = 0; j < 5; j++) { const p = NPCS.find(p => !p.vo && !p.chet); const q = { id: -1, nac: p.nac, kn: { [V.id]: s } }; BCP.thangNpc(q, p); } y('… đủ 5 trận thắng là 2 trong 3', BCP.xet(S, V.id) && BCP.xet(S, V.id).du || s.tang === 3); BCP.len(S, V.id); y('… lên tầng, thanh về 0', s.tang === 3 && s.td === 0 && !s.bc, JSON.stringify(s)); }
    { lai(); len19(); dat(V, 1, 10); const m = BCP.dsMon(V)[0]; S.tui[m.ten] = 9; y('món ngộ chỉ dùng khi đang ở ngay trước mốc', !BCP.dungMon(V.id, m.ten) && S.tui[m.ten] === 9); }
    { lai(); S.nac = 5; const s = dat(V, 2), th = (nac) => BCP.thangNpc({ nac: 5, kn: { [V.id]: s } }, { nac, kn: {} }); th(3); y('thắng người kém hai nấc không tính', !(s.bc && s.bc.n)); th(4); y('… kém một nấc thì tính', s.bc && s.bc.n === 1); }
    // công pháp có hệ
    { lai(); len19(); const s = dat(C, 2, 20), N = DATA.ban_do.nut.map(n => n.id), a = N.find(n => BCP.hopNoi(C, n)), b = N.find(n => !BCP.hopNoi(C, n)); if (a && b) { S.node = b; KN.tu(C.id, 8, 'luyen_tap', null); const n0 = (s.bc || {}).n || 0; S.node = a; KN.tu(C.id, 8, 'luyen_tap', null); y('công pháp có hệ: chỉ luyện nơi hợp hệ mới đếm ngày', n0 === 0 && Math.abs(s.bc.n - 10) < 0.2, n0 + ' → ' + (s.bc || {}).n + ' ngày'); } }
    { const k = tim(k => k.loai === 'cong_phap' && k.nguyen_to && k.nguyen_to !== 'vo' && k.so_tang >= 4 && Object.values(BCP.THU).some(x => x.e === k.nguyen_to && x.d >= 4)); if (k) { lai(); len19(); const s = dat(k, k.so_tang - 1, 10), L = Object.keys(BCP.THU), dung = L.find(l => BCP.THU[l].e === k.nguyen_to && BCP.THU[l].d >= 4), KC = DATA_HE.ky_nang_khung.kinh_cua, sai = L.find(l => KC[BCP.THU[l].e] !== KC[k.nguyen_to]); BCP.haThu(S, sai); const a = BCP.xet(S, k.id).tl; BCP.haThu(S, dung); y('viên mãn công pháp có hệ: hạ yêu thú đúng hệ mới tính', !a && BCP.xet(S, k.id).tl, sai + ' / ' + dung); } }
    // tâm pháp, phẩm cao
    { lai(); const n = KN.nacTang(M, 3); S.nac = Math.max(1, n - 1); dat(M, 2); const a = BCP.xet(S, M.id).tl; S.nac = n; y('tâm pháp tiểu thành: đủ cảnh giới là xong phần tích luỹ', (n <= 1 || !a) && BCP.xet(S, M.id).tl, 'nấc ' + n); }
    { lai(); len19(); const s = dat(H, H.so_tang - 1); s.bc = { t: H.so_tang, d0: 9, tn: 1, cd: 1 }; y('viên mãn phẩm thượng cần đủ cả ba', !KN.duTang(H, H.so_tang, S) && BCP.xet(S, H.id).can === 3); s.bc.m = 1; y('… đủ ba thì lên', KN.duTang(H, H.so_tang, S)); }
    { lai(); len19(); const s = dat(M, M.so_tang - 1, 10); s.bc = { t: M.so_tang, d0: 99 }; const ds = NPCS.filter(p => !p.vo && !p.chet); S.nm = Object.assign({}, S.nm, { su: ds[0].id }); SU.hook('chet', null, ds[1]); const a = !!s.bc.m; SU.hook('chet', null, ds[0]); y('mất sư phụ là biến cố tâm cảnh, mất người lạ thì không', !a && s.bc.m === 1); }
    // chỉ điểm
    { lai(); len19(9); const s = dat(V, 2), p = NPCS.find(p => !p.vo && !p.chet && p.node); NHQ.dam(p); p.kn = {}; delete p.cpT; const a = BCP.monCd(p); p.kn = { [V.id]: { tang: 3, td: 0 } }; const b = BCP.monCd(p); y('chỉ người đã qua tầng đó mới chỉ được', !a && b && b.k.id === V.id); y('… xin chỉ điểm: đánh dấu, mỗi người mỗi tháng một lần', !!BCP.chiDiemNg(p) && s.bc.cd === 1 && !BCP.chiDiemNg(p)); }
    // giao diện
    { lai(); len19(); dat(V, 2); const m = BCP.dsMon(V)[0]; S.tui[m.ten] = m.so; const a = JSON.stringify(S.kn), h = BCP.html(V.id); y('ngăn Kĩ năng nói rõ 0 / 2, ba đường, có nút dùng món', /0 \/ 2/.test(h) && (h.match(/[✓○]/g) || []).length === 3 && h.includes('data-bcm'), h.replace(/<[^>]*>/g, ' ').slice(0, 160)); y('… xem không ghi vào ván', JSON.stringify(S.kn) === a); }
    { lai(); len19(); const k = tim(k => k.loai === 'tam_phap' && k.so_tang >= 4 && Object.keys(k.chi_so_bi_dong || {}).length), c = Object.keys(k.chi_so_bi_dong)[0]; dat(k, k.so_tang, 0); S.kn_van = [k.id]; const a = KN.congTho()[c], v0 = BCP.CF.vm; BCP.CF.vm = 0; const b = KN.congTho()[c]; BCP.CF.vm = v0; y('viên mãn: bị động thêm 10 %', a > 0 && Math.abs(a / b - 1.1) < 1e-6, a + ' / ' + b); }
    // trận thật của người chơi
    { lai(); len19(9); const s = dat(V, 2); S.kn_van = [V.id]; let n = 0; for (let j = 0; j < 12 && !(n && s.bc && s.bc.n); j++) { S.hp = G('mx')('khi_huyet'); S.nc = G('mx')('noi_cong'); const r = window.battle('de', 'Đối thủ thử', 9); if (r && r.win) n++; } y('thắng trận thật có dùng chiêu thì sổ đếm tăng', n > 0 && s.bc && s.bc.n >= 1, n + ' trận thắng, sổ ' + JSON.stringify(s.bc)); }
    // giới
    { lai(); const nam = KL.find(k => k.gioi === 'chi:nam'), nu = KL.find(k => k.gioi === 'chi:nu'), ng = KL.find(k => k.gioi === 'nghieng:nu' && k.so_tang >= 4); y('có công pháp chỉ nam, chỉ nữ và nghiêng', nam && nu && ng, [nam, nu, ng].map(k => k && k.ten).join(', '));
      S.hero = Object.assign({}, S.hero, { gioi: 'nam' }); y('nam không học được công pháp chỉ nữ, nói rõ lý do', KN.lyDoKhongHoc(nu).some(x => /chỉ nữ/.test(x)) && !KN.lyDoKhongHoc(nam).some(x => /chỉ n/.test(x)));
      S.nac = 19; dat(ng, ng.so_tang - 1); const r = BCP.xet(S, ng.id); y('công pháp nghiêng khác giới: dừng ở tiểu thành, luyện chậm nửa', r.het && !KN.duTang(ng, ng.so_tang, S) && Math.abs(KN.hsLinh(ng, 1, S) * 2 - KN.hsLinh(ng, 1, { ...S, hero: { ...S.hero, gioi: 'nu' } })) < 1, r.het);
      const p = NPCS.find(p => !p.vo && !p.chet && p.gioi === 'nu'); y('NPC nữ cũng bị cấm công pháp chỉ nam', !!p && BCP.cam(nam, p) && !BCP.cam(nu, p)); }
    // lớp cũ
    { lai(); const p = NPCS.find(p => !p.vo && !p.chet); p.nac = 6; p.thn = null; y('lớp cũ: NPC chưa có thanh kẹt thì không đi tìm vật', !BNH.khoa(p) && !BNH.capTd); const cs = G('CS'), F = cs.F(6); y('… người chơi nấc 4 trở lên không bị chặn tăng chỉ số ở 85 % ngưỡng', cs.heTang(F * 0.9, 6) > 0); }
    // thế giới chạy
    lai(); TG.khoiPhuc(m0); S.ay = null; S.dang = null; let vuot = 0, camM = 0; const truoc = new Map();
    for (let m = 0; m < 18; m++) { S.dang = null; S.ay = null; sauThang(1); for (const p of NPCS) { if (p.vo || p.chet) continue; for (const id in p.kn || {}) { const k = KN.get(id), s = p.kn[id]; if (!k) continue; if (s.tang > (k.so_tang || 1)) vuot++; if (k.gioi && BCP.cam(k, p)) camM++; } } }
    y('18 tháng: NPC qua bình cảnh bằng cả ba đường', BCP.dem.npc_qua > 0 && BCP.dem.npc_tn > 0 && BCP.dem.npc_tl > 0 && BCP.dem.npc_cd > 0, JSON.stringify(BCP.dem)); y('… không ai vượt tầng cuối, không ai học công pháp cấm giới', !vuot && !camM, vuot + ' ' + camM);
    { const p = NPCS.filter(p => !p.vo && !p.chet && TUH.ketNpc(p).length); let ok = true, n = 0; p.slice(0, 20).forEach(p => { const ds = TUH.ketNpc(p), t = ds[0], v = (TUH.CF.vat[t] || [])[0]; if (!v) return; const a = p.thn.tien[t]; n++; if (!(TUH.anNpc(p, v[0]) > 0)) ok = ok && (p.thn.d[t] || 0) > 0; }); y('… vật NPC tự kiếm vào đúng thanh tu hành đang kẹt', ok, n + ' người'); }
    y('không khoá chữ nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Đợt 2.1: bảng tài nguyên dải × công dụng, vật tu hành có thật, kho thế lực theo dải (the_gioi/155 R1 + §3.2c)
  dot21(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const TUH = window.TUH, TLV = window.TLV, GC = window.GC, STL = window.STL, HDC = G('HDC'), KTE = G('KTE'), TN = window.TN, V = DATA_HE.vat_tu_hanh, T = DATA_HE.thang, dai = G('dai'), IT = DATA_HE.vat_pham_tien_trinh, themVat = window.themVat, LOI = G('LOI');
    { const co = new Set(Object.values(TN.nl).map(n => n.t).concat(IT.map(x => x.ten))), la = Object.values(V.vat).flat().map(v => v[0]).filter(t => !co.has(t)); y('mọi vật theo thanh có gốc là món có sẵn trong dữ liệu', !la.length && Object.keys(V.vat).every(k => V.vat[k].every((v, j) => TUH.CF.vat[k][j][0] === TUH.danCua(v[0]) && TUH.CF.vat[k][j][1] === v[1])), la.join(', ')); }
    { const tr = []; for (let d = 1; d <= 5; d++) for (const c of ['tang_tu', 'dot_pha', 'che_tac'].concat(d > 1 ? ['binh_canh'] : [], d > 2 ? ['can_cot'] : [])) { const o = T.o[d][c]; if (!o.length || !o.some(t => (T.nguon[t] || []).length)) tr.push(d + c); } y('mỗi ô dải × công dụng có món có nguồn trên bản đồ', !tr.length, tr.join(' ')); }
    if (search) { const co = new Set(TN.diem.flatMap(d => (d.nl || []).map(x => TN.nl[x[0]] && TN.nl[x[0]].t))), xem = d => Object.keys(V.vat).filter(k => V.dai[k] === d).flatMap(k => V.vat[k]).filter(v => TN.nl[Object.keys(TN.nl).find(i => TN.nl[i].t === v[0])]); y('bản thử Đại Dực: dải 1–4 đều có vật tìm được trên bản đồ', [1, 2, 3, 4].every(d => xem(d).some(v => co.has(v[0]))), [1, 2, 3, 4, 5].map(d => xem(d).filter(v => co.has(v[0])).length + '/' + xem(d).length).join(' · ')); }
    // tên cũ trong ván lưu
    { S.tui['Nhân sâm non'] = 2; S.tui['Kình Sa'] = 1; const a = S.tui['Nhân Sâm Non'] || 0, b = S.tui['Hỏa Tâm Thảo'] || 0; TUH.html(); y('ván lưu cũ: món tên cũ đổi sang món mới, đủ số', !S.tui['Nhân sâm non'] && !S.tui['Kình Sa'] && S.tui['Nhân Sâm Non'] === a + 2 && S.tui['Hỏa Tâm Thảo'] === b + 1); }
    const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; }, nac = n => { S.nac = n; S.th = { tien: {}, nac: n, moc: 0 }; };
    // món tìm được dùng thẳng
    { nac(9); const t = TUH.trang().ds[0]; const DN = TUH.danCua('Đào Nhân'); S.tui['Đào Nhân'] = 3; S.tui[DN] = 3; S.th.tien[t] = 60; S.th.moc = 1; S.th.mg = true; const v = TUH.dsVat(t).find(x => x.it.ten === DN); y('đan luyện từ nguyên liệu tự hái phá được bình cảnh, nguyên liệu thô thì không', DN !== 'Đào Nhân' && v && v.co === 3 && v.nap > 0 && !TUH.dsVat(t).some(x => x.it.ten === 'Đào Nhân'), v && v.nap + ' %'); y('bảng tu hành ghi nơi có món đó', /Có ở: [^"]*vùng dược/.test(TUH.html())); lai(); }
    { nac(3); const L = DP.hangThuoc().filter(x => String(x.id).startsWith('th:')).map(x => x.ten); y('tiệm chỉ bày vật của dải mình, không mua sẵn món dải 5 bằng giá dải 1', L.length > 0 && !L.includes('Kim Cang Tinh') && !L.includes('Hoán Cốt Đan'), L.join(', ')); const n = DP.hangThuoc().filter(x => x.ten === TUH.danCua('Nhân Sâm Non')); y('… món có ở hai bảng chỉ còn một giá', n.length === 1 && DP.giaMua(n[0]) === GC.gia(3, 'pho_thong') && n[0].gia === GC.gia(3, 'pho_thong'), n.map(x => x.gia).join()); lai(); }
    if (!TLV || !GC) return;
    const thang = { C2: null, C3: null, C4: null }; for (const k in (S.tgx || {}).tl || {}) { const t = (DATA.thu_the_luc[k] || {}).tang; if (t in thang && !thang[t]) thang[t] = k; }
    sauThang(1); const m1 = TG.chup(), lai1 = () => { TG.khoiPhuc(m1); S.ay = null; S.dang = null; }; for (const k in S.tgx.tl) { const t = (DATA.thu_the_luc[k] || {}).tang; if (t in thang && !thang[t] && S.tgx.tl[k].m > 0) thang[t] = k; }
    const so = (k, o) => Object.assign(S.tgx.tl[k], { bac: 0, m: 1000, kho: {}, pv: 1 }, o), H = (k, d, b = 'pho_thong') => TLV.coHang(k, Math.round(GC.T(d) * GC.CF.vat[b]), d), A = thang.C2;
    y('kho dải 1–2: còn hơn một tháng chi là đặt mua đủ', (so(A, { bac: 3000 }), H(A, 1) && H(A, 2) && !H(A, 3)) && (so(A, { bac: 900 }), !H(A, 1)));
    { so(A, { bac: 1e6 }); const g = Math.round(GC.T(3) * 4); let n = 0; S.thanh_vien = { [A]: true }; S.ch = { [A]: 1e6 }; while (n < 99 && TLV.coHang(A, g, 3)) { TLV.doi(A, g, 3); n++; } y('kho dải 3: mua có hạn mức, hết thì chờ', n > 0 && n < 99, n + ' món hiếm'); const c0 = TLV.coHang(A, g, 3); S.ngay += 90; y('… vài tháng sau có lại', !c0 && TLV.coHang(A, g, 3)); y('… trả bằng ngân khố thật', S.tgx.tl[A].bac === 1e6 - n * g, String(S.tgx.tl[A].bac)); }
    lai1(); y('kho dải 4: quỹ đầy cũng không mua được, chỉ có khi kho có thật', (so(A, { bac: 1e7 }), !H(A, 4)) && (so(A, { bac: 0, kho: { 4: 5000 } }), H(A, 4, 'hiem')));
    y('kho không có dải 5', (so(A, { bac: 1e7, kho: { 5: 1e6 } }), !H(A, 5)));
    if (thang.C4) y('thế lực nhỏ chỉ có món tới dải 2, thế lực hạng ba tới dải 3', (so(thang.C4, { bac: 1e7 }), H(thang.C4, 2) && !H(thang.C4, 3)) && (!thang.C3 || (so(thang.C3, { bac: 1e7, kho: { 4: 1e6 } }), H(thang.C3, 3) && !H(thang.C3, 4))), thang.C4 + ' ' + thang.C3);
    { const o = STL.daiDiem({ nl: [['NL-D001', 1], ['NL-T003', 1], ['NL-K016', 2]] }); y('điểm tài nguyên góp vào kho đúng dải của món, kỳ trân và dải 5 không vào kho', JSON.stringify(o) === '[[1,0.25],[4,0.25]]', JSON.stringify(o)); }
    { lai1(); const k = Object.keys(S.tgx.tl).find(k => S.tgx.tl[k].m > 0); delete S.tgx.tl[k].kho; S.tgx.tl[k].vat = 300; S.tgx.tlT = null; STL.thang(); const s = S.tgx.tl[k]; y('ván lưu cũ: kho một số được chia sang kho theo dải', s.vat === undefined && [1, 2, 3].every(d => s.kho[d] >= 100), JSON.stringify(s.kho)); }
    // người chơi trong môn
    { lai1(); S.thanh_vien = { [A]: true }; S.ch = { [A]: 1e4 }; nac(3); so(A, { bac: 1e6 }); let n = 0; const b0 = S.bac; while (n < 20 && TLV.cuaToi(GC.gia(3, 'pho_thong'))) { TUH.doiVat('Nhân Sâm Non', 'pho_thong'); n++; } y('đổi vật bằng cống hiến, có suất mỗi tháng', n >= 1 && n <= 4 && S.bac === b0 && S.tui['Nhân Sâm Non'] >= n, n + ' món'); y('… hết suất thì nói rõ lý do', TLV.vi(GC.gia(3, 'pho_thong')) === LOI.t('kho.vi.suat')); const x = Object.assign({}, S.suatKho); S.ngay += 30; y('… sang tháng có suất lại', !!TLV.cuaToi(GC.gia(3, 'pho_thong')) && x[1] === n); const c = S.ch[A]; TUH.doiVat('Minh Tâm Thạch', 'rat_hiem'); y('vật ngộ tính không đổi được ở kho', S.ch[A] === c); y('dòng kho cho người trong môn', /dải 1/.test(TLV.dong(A)) && !/undefined|\{/.test(TLV.dong(A)), TLV.dong(A)); }
    { lai1(); S.thanh_vien = { [A]: true }; S.ch = { [A]: 1e4 }; nac(6); so(A, { bac: 1e6 }); const c = S.ch[A]; y('lĩnh nguyên liệu dùng để tu được: trả giá vật tu hành, không rẻ hơn đổi ở mục Tu hành', HDC.linh(A, 'Liên Tử Hồ') && c - S.ch[A] === TLV.diem(6, GC.gia(6, 'pho_thong')) && S.suatKho[1] === 1, c - S.ch[A] + ' điểm'); }
    // NPC
    { lai1(); const p = NPCS.find(p => !p.vo && !p.chet && p.k === A); p.nac = 6; p.diemCH = 72; delete p.suatKho; so(A, { bac: 1e6 }); let n = 0; while (n < 20 && TLV.co(p, GC.gia(6, 'pho_thong'))) { TLV.lay(p, GC.gia(6, 'pho_thong')); n++; } y('NPC cùng luật: trả cống hiến, có suất', n >= 2 && n <= 4 && p.diemCH === 72 - 3 * n, n + ' món'); p.nac = 17; delete p.suatKho; p.diemCH = 72; y('… nấc 17 không lấy được gì ở kho', !TLV.co(p, GC.gia(17, 'pho_thong'))); }
    { lai1(); const v0 = TUH.dem.vat; let am = 0; for (let m = 0; m < 12; m++) { S.dang = null; S.ay = null; sauThang(1); am += Object.values(S.tgx.tl).filter(s => s.bac < 0 || Object.values(s.kho || {}).some(v => !(v >= 0))).length; } const Q = G('TLQY').dem; y('12 tháng: NPC vẫn có vật mà tu, không quỹ nào, kho nào âm', TUH.dem.vat > v0 && !am && Q.vat_mua > 0 && Q.vat_kho > 0, `vật ${TUH.dem.vat - v0}, mua ${Q.vat_mua}, kho ${Q.vat_kho}`); const c = TG.chup(), f = () => { TG.khoiPhuc(c); S.dang = null; S.ay = null; sauThang(2); return JSON.stringify(S.tgx.tl) + NPCS.map(p => JSON.stringify(p.suatKho)).join(); }; y('chạy lại từ bản chụp ra đúng như cũ', f() === f()); }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // bước 3.9 (the_gioi/158 A1, A2): độ kín của nơi, luật biết nơi cho người chơi và NPC, tin nơi có thể sai, sổ biết chung, ?kin=0
  dot39(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const tat = /kin=0/.test(search), dd = /dd=1/.test(search), NK = DATA_HE.noi_kin;
    const ds = n => ((DATA.dia_diem[n] || {}).dia_diem || []), moi = () => Object.keys(DATA.dia_diem).filter(n => NODE[n]).flatMap(n => ds(n).map(d => [n, d]));
    const song = NPCS.filter(p => !p.vo && !p.chet);
    const [n0, cho] = moi().find(([n, d]) => d.id === 'cho_den_an' && BIET.kin(n, d) === 1) || moi().find(([, d]) => d.id === 'cho_den_an');
    const di1 = n => { S.node = n; S.dd = 'hub'; S.vai = 'x'; S.thanh_vien = {}; S.dd_lo = {}; delete S.biet; };
    if (tat) {
      di1(n0); y('?kin=0: chợ đen ẩn theo luật cũ, NPC không bị chặn', !BIET.co(n0) && !ddLo(cho) && song.every(p => BIET.thayNoi(p, n0, cho)) && !BIET.ngheDon(n0, true) && !BIET.dsNghe(n0).length);
      S.dd_lo[n0 + ':' + cho.id] = true; y('?kin=0: S.dd_lo mở nơi ẩn như cũ', ddLo(cho));
      sauThang(12); y('?kin=0: qua 12 tháng, không NPC nào có sổ nơi', !NPCS.some(p => p.bietKin) && !(window.BIET.NK && Object.keys(BIET.NK.dem).length), JSON.stringify(BIET.NK && BIET.NK.dem)); return;
    }
    // A1
    const nha = moi().filter(([n, d]) => BIET.co(n) && d.id === 'nha_dan');
    y('nhà dân có chủ: độ kín 0, người chơi thấy ngay', nha.length > 0 && nha.every(([n, d]) => BIET.kin(n, d) === 0 && BIET.noi(S, n, d) === 2), nha.length);
    const k2 = moi().filter(([n, d]) => BIET.co(n) && BIET.kin(n, d) === 2), nguoi = k2.map(([n, d]) => [d.id, song.filter(p => BIET.thayNoi(p, n, d)).length]);
    y('mỗi nơi kín 2 có ít nhất một đường biết (người biết để kể, khai)', k2.length >= 4 && nguoi.every(x => x[1] > 0), JSON.stringify(nguoi));
    y('vai 3 khu đặc thù', BIET.vaiKhu('NODE_06') === 'hac_thi' && BIET.vaiKhu('NODE_07') === 'sao_huyet' && BIET.vaiKhu('NODE_38') === 'cam_dia');
    y('mọi khoá trong bảng độ kín trỏ tới nơi có thật', !dd || Object.keys(NK.kin).every(k => { const j = k.indexOf(':'), n = k.slice(0, j); return !NODE[n] || ds(n).some(d => d.id === k.slice(j + 1)); }), Object.keys(NK.kin).filter(k => { const j = k.indexOf(':'); return !ds(k.slice(0, j)).some(d => d.id === k.slice(j + 1)); }).join());
    // người chơi
    di1(n0); const k = n0 + ':' + cho.id, ch = BIET.chuNoi(n0, cho);
    y('người chơi chưa biết chợ đen', BIET.noi(S, n0, cho) === 0 && !ddLo(cho));
    S.thanh_vien = { [ch]: true }; y('thành viên của chủ nơi thì biết nơi kín 1', ddLo(cho), ch); S.thanh_vien = {};
    S.vai = 'Thợ săn'; y('nghề hợp, đang ở nút thì biết', ddLo(cho)); S.vai = 'x';
    const g = BIET.ngheDon(n0, true);
    y('nghe đồn: mức nghe nói, chưa biết rõ, ghi ở sổ chung S.biet.noi', g && BIET.noi(S, n0, g) === 1 && !ddLo(g) && BIET.dsNghe(n0).length === 1 && !!S.biet.noi[n0 + ':' + g.id].n, g && g.id);
    const luu = TG.chup(); delete S.biet; TG.khoiPhuc(luu); y('lưu / nạp giữ tin nghe được', BIET.noi(S, n0, g) === 1);
    BIET.timNoi(g.id); y('tới tìm nơi còn mở: biết rõ, ghi vào S.dd_lo', ddLo(g) && S.dd_lo[n0 + ':' + g.id] === true && !BIET.dsNghe(n0).length);
    // nơi kín đóng cửa được: văn phòng thế lực ngầm (sàn cấp 0); chợ đen sàn cấp 1 nên chưa đóng được
    const vp = moi().find(([n, d]) => /^vp:/.test(d.id) && BIET.co(n) && BIET.kin(n, d) === 1 && window.ND && ND.o(n, d.id));
    if (vp) { const [nv, dv] = vp, kv = nv + ':' + dv.id; di1(nv); const o = ND.tao(nv)[dv.id], c0 = o.c; o.c = 0;
      BIET.loNoi(dv, 'ke'); y('được chỉ tới nơi đã đóng: chỉ là nghe nói', !S.dd_lo[kv] && BIET.noi(S, nv, dv) === 1, dv.id);
      BIET.timNoi(dv.id); y('tới nơi mới biết tin sai', !S.dd_lo[kv] && BIET.noi(S, nv, dv) === 0 && S.biet.noi[kv].sai === true && !BIET.dsNghe(nv).length); o.c = c0;
    } else y('nơi kín đóng được (chỉ có ở bản thử)', !dd, 'không có');
    di1(n0); S.dd_lo = { [k]: true }; y('ván cũ: S.dd_lo vẫn đọc được', ddLo(cho));
    const [n2, d2] = k2[0]; di1(n2); let kin2 = false; for (let j = 0; j < 30; j++) { S.ngay++; const x = BIET.ngheDon(n2, true); if (x && BIET.kin(n2, x) === 2) kin2 = true; }
    y('nơi kín 2 không lan qua tin đồn', !kin2 && !ddLo(d2));
    // NPC
    const o0 = NPCS.filter(p => !p.vo && !p.chet && p.node === n0 && p.k !== ch), ng = o0.find(p => p.tp === 'thuong_nhan') || o0[0], la = o0.find(p => p !== ng) || o0[0];
    const tp0 = [ng.tp, la.tp]; ng.tp = 'thuong_nhan'; la.tp = 'doc_su';
    y('NPC: nghề hợp ở nút thì biết chợ đen (suy bằng luật, không ghi sổ)', BIET.thayNoi(ng, n0, cho) && !ng.bietKin);
    y('NPC: người không liên can thì không biết', !BIET.thayNoi(la, n0, cho));
    y('NPC: việc chỉ làm ở nơi kín bị chặn với người không biết', !BIET.npcDung(la, n0, { noi: ['cho_den_an'] }) && BIET.npcDung(ng, n0, { noi: ['cho_den_an'] }) && BIET.npcDung(la, n0, { noi: ['hub'] }));
    la.node = n0; la.truyNa = 1; const hoi0 = BIET.CF.noi.hoi; BIET.CF.noi.hoi = 1; BIET.NK.thang(); BIET.CF.noi.hoi = hoi0;
    y('kẻ bị truy nã hỏi ra chỗ giấu, ghi vào sổ của hắn', !!la.bietKin && BIET.choGiau(la, n0), JSON.stringify(la.bietKin));
    const thu = () => { const snap = TG.chup(), d0 = S.ngay; let so = 0; for (let j = 0; j < 400; j++) { const p = NPCS[la.id]; p.giam = 0; p.node = n0; p.truyNa = 1; S.ngay = d0 + j; if (XH.bat(p, 'giet', n0)) so++; TG.khoiPhuc(snap); } return so; };
    const bat = thu(); delete NPCS[la.id].bietKin; const bat0 = thu();
    y('có chỗ giấu thì khó bị bắt hơn (400 lần thử)', bat < bat0, `${bat} so với ${bat0}`);
    // sổ hành động (chỉ API)
    di1(n0); y('sổ chung có loại hành động', BIET.hd(S, 'thu') === 0 && (BIET.ghiHd(S, 'thu', 'ke'), BIET.hd(S, 'thu') === 1) && !!S.biet.hd.thu);
    // ngoài Đại Dực (bản đầy đủ): như cũ
    if (!dd) { const x = moi().find(([n, d]) => !BIET.co(n) && d.hien === 'an'); di1(x[0]); y('ngoài Đại Dực: nơi ẩn vẫn ẩn, NPC không bị chặn', !ddLo(x[1]) && BIET.thayNoi(song[0], x[0], x[1]) && !BIET.dsNghe(x[0]).length, x[0]); }
    sauThang(24); y('qua 24 tháng không lỗi', true, JSON.stringify(BIET.NK.dem));
  },
  // Đợt 1.7: cấp nơi, xuống cấp, đóng cửa, sổ nơi (the_gioi/176 ND1)
  dot17(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const ND = window.ND, CSN = window.CSN;
    if (!CSN) { y('ngoài bản thử: không bật cấp nơi, ván chạy bình thường', !ND); sauThang(3); y('… không ghi sổ', !(S.tgx && S.tgx.nd)); return; }
    const CO = G('CO'), THI = G('THI'), LOI = G('LOI'), HDC = G('HDC'), THUE = G('THUE'), KTE = G('KTE'), N = DATA.ban_do.nut.map(n => n.id).filter(CSN.co), dd = n => DATA.dia_diem[n].dia_diem, co = (n, re) => dd(n).find(d => { const k = ND.khuon(d); return k && k.id === re; });
    { const a = JSON.stringify(S), v = N.map(n => ND.dong1(dd(n)[0].id) + dd(n).map(d => ND.cap(n, d.id)).join()).join(); y('xem cấp nơi trước tháng đầu không ghi vào ván', JSON.stringify(S) === a && !!v); const c0 = N.map(n => dd(n).map(d => ND.cap(n, d.id)).join()).join('|'); N.forEach(ND.tao); y('… và đúng bằng cấp lúc ghi sổ', c0 === N.map(n => dd(n).map(d => ND.cap(n, d.id)).join()).join('|')); }
    { const ko = N.flatMap(n => dd(n).filter(d => !ND.khuon(d)).map(d => d.id)); y('nơi không có cấp chỉ gồm ngoài làng, bí cảnh, nhà riêng', ko.every(x => /^(bai_ngoai|vung_|di_tich|o_thu|bc_|nha_rieng|noi_tu_luyen|(tiem_ren|lo_ren_nha)$)/.test(x)), [...new Set(ko)].join(' ')); const c = [0, 0, 0, 0]; N.forEach(n => dd(n).forEach(d => { const v = ND.cap(n, d.id); if (v != null) c[v]++; })); y('lúc đầu có cả sơ sài, khá, danh tiếng; không nơi nào đóng cửa', !c[0] && c[1] && c[2] && c[3], c.join('/')); }
    sauThang(1); const m0 = TG.chup(), vao = (n, d) => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.cong = null; S.node = n; S.dd = d || 'hub'; S.bac = 1e5; S.tam = G('mx')('tam_luc'); CO.quen(); };
    const act = k => DD_ACT.find(a => a.k === k), n = N.find(n => { const d = co(n, 'quan_tro'); return d && ND.khuon(d).san === 0 && dd(n).length > 12 && co(n, 'cho'); }), q = co(n, 'quan_tro');
    // tác dụng của cấp quán
    { const f = c => { vao(n, q.id); ND.o(n, q.id).c = c; CO.quen(); return { con: THI.con(n), gia: THI.giaPhong(), th: act('hd_phong_thuong').ok(q), nk: act('hd_nghe_khach').ok(q), nghi: TH.off(act('nghi'), q) }; }, a = f(1), b = f(2), c = f(3), z = f(0); y('quán: cấp cao thì nhiều phòng hơn, giá cao hơn', a.con < b.con && b.con < c.con && a.gia <= b.gia && b.gia < c.gia, JSON.stringify([a.con, b.con, c.con, a.gia, b.gia, c.gia])); y('… danh tiếng mở phòng thượng và chuyện kể', c.th && c.nk && !b.th); y('… bỏ hoang thì đóng cửa, chỉ còn việc tìm chỗ ngủ', !!z.nghi && !z.th && act('hd_tim_cho_ngu').ok(q) && !TH.off(act('hd_tim_cho_ngu'), q), z.nghi);
      act('hd_tim_cho_ngu').run(q); y('… bảng tìm chỗ ngủ có lựa chọn, bấm được', HDC.f().ds.length > 0 && (HDC.chon(0), true)); vao(n, q.id); ND.o(n, q.id).c = 3; CO.quen(); S.hp = 10; const b0 = S.bac, i0 = TH.idx(); act('hd_phong_thuong').run(q); y('… phòng thượng: tốn bạc, sang tháng, khí huyết đầy', S.bac < b0 && TH.idx() === i0 + 1 && (S.chet || S.hp >= G('mx')('khi_huyet') * 0.95), Math.round(S.hp)); }
    { vao(n); ND.o(n, q.id).c = 0; const p = NPCS.find(p => !p.vo && !p.chet); p.node = n; p.bac = 1e5; const r = THI.ngu(p, 10); y('quán đóng cửa: NPC không thuê phòng ở đó', r && r !== 'diem' && r !== 'chuong', r); }
    { const CTH = window.CTH, w = CTH && CTH.coQuan && N.find(x => dd(x).filter(d => /y_quan|y_duong|vu_y|duoc/.test(d.id)).length === 1 && co(x, 'y')); if (w) { vao(w); const a = CTH.coQuan(w); ND.o(w, co(w, 'y').id).c = 0; y('y quán đóng cửa: NPC bị thương không tới đó chữa', a && !CTH.coQuan(w), NODE[w].ten); } }
    { const m = co(n, 'cho'); vao(n, m.id); const vat = Object.values(G('TN').nl).map(x => x.t).filter(x => KTE.thuMua(x, m) > 0).sort((a, b) => KTE.thuMua(b, m) - KTE.thuMua(a, m))[0], g = c => { ND.o(n, m.id).c = c; return KTE.thuMua(vat, m); }; y('chợ: cấp cao mua lại đắt hơn', g(1) <= g(2) && g(2) <= g(3) && g(1) < g(3), [g(1), g(2), g(3)].join('/')); }
    { let x = null; for (const w of N) { x = THUE.ds(w).find(o => o.j.suat > 1 && ND.khuon(o.d) && ND.khuon(o.d).san === 0); if (x) { x.n = w; break; } } if (x) { vao(x.n); const g = c => { ND.o(x.n, x.d.id).c = c; S.thue = null; return THUE.con(x.n, x.d, x.j); }; y('việc thuê: cấp cao nhiều suất hơn, đóng cửa thì không thuê ai', g(1) < g(3) && g(0) === 0, [g(0), g(1), g(2), g(3)].join('/')); } }
    // thiếu phí thì tụt cấp, sàn; bị phá
    { vao(n); const o = ND.o(n, q.id); o.c = 2; o.so = []; delete o.n; delete o.x; let th = 0; while (o.c === 2 && th < 20) { o.bo = 1; delete o.d; S.dang = null; S.ay = null; sauThang(1); th++; } y('thôi trả phí nhiều tháng thì xuống một cấp, có ghi sổ', o.c === 1 && th === ND.CF.thieu && o.so.some(s => s[1] === 'xuong'), th + ' tháng'); const m = co(n, 'cho'), c = ND.o(n, m.id); c.c = 1; y('nơi thiết yếu không tụt dưới sơ sài', !ND.pha(n, m.id) && c.c === 1); c.c = 3; y('bị phá: tụt ngay một cấp', ND.pha(n, m.id) && c.c === 2 && c.so[c.so.length - 1][1] === 'bi_pha'); for (let j = 0; j < 9; j++) { c.c = 3; ND.pha(n, m.id); } y('… sổ nơi tối đa 5 dòng', c.so.length === ND.CF.so); }
    // chủ cân nhắc
    { const d = dd(n).find(d => { const v = ND.chu(n, d.id); return v && v.k && S.tgx.tl[v.k] && S.tgx.tl[v.k].m && ND.khuon(d).san === 0; }), k = ND.chu(n, d.id).k, s = S.tgx.tl[k]; vao(n); const o = ND.o(n, d.id), s1 = S.tgx.tl[k]; o.c = 1; delete o.len; delete o.x; delete o.d; s1.bac = s1.m * 50; const giau = ND.xetNoi(n, d); s1.bac = s1.m; y('chủ có quỹ mới tính nâng nơi, hết quỹ thì không', !!giau.nang && !ND.xetNoi(n, d).nang, Math.round(giau.nang.diem)); s1.bac = s1.m * 50; o.len = TH.idx(); y('… mỗi năm một nơi nâng nhiều nhất một cấp', !ND.xetNoi(n, d).nang); y('… đông khách đáng nâng hơn vắng khách', (() => { let a = -1e9, b = 1e9; for (const w of N) for (const e of dd(w)) { const x = ND.o(w, e.id); if (!x || x.x || x.d != null || x.tiem || (e.the_luc && e.the_luc !== CSN.chu(w))) continue; const v = ND.chu(w, e.id), t = v && v.k && S.tgx.tl[v.k]; if (!t || !t.m) continue; x.c = 2; delete x.len; const c = t.bac; t.bac = t.m * 50; const r = ND.xetNoi(w, e); t.bac = c; if (!r || !r.nang) continue; const g = r.nang.diem / r.v.u; if (r.q > 1.4) a = Math.max(a, g); if (r.q < 0.95) b = Math.min(b, g); } return a > b; })()); }
    // người trông mất, bỏ đi
    { let w = null, d = null; for (const x of N) { d = dd(x).find(d => d.the_luc && ND.khuon(d) && ND.khuon(d).san === 0 && ND.o(x, d.id).ng != null && NPCS.filter(p => !p.vo && !p.chet && p.node === x && p.k === d.the_luc).length === 1); if (d) { w = x; break; } } vao(w); const o = ND.o(w, d.id), p = NPCS[o.ng]; p.chet = true; S.dang = null; S.ay = null; ND.thangThu(); y('người trông chết, không ai thay: đóng cửa, có ghi sổ', ND.dong(w, d.id) && o.so.some(s => s[1] === 'dong') && !!CO.co('dong_cua', { nut: w, noi: d.id }), p.ten); let th = 0; while (ND.dong(w, d.id) && th < 9) { S.ngay += 30; ND.thangThu(); th++; } y('… vài tháng sau có người khác hoặc mướn người ngoài, mở lại', th > 0 && th <= ND.CF.vang, th + ' tháng, ' + ND.chuSo(o.so[o.so.length - 1])); }
    { let w = null, d = null; for (const x of N) { d = dd(x).find(d => ND.o(x, d.id) && ND.o(x, d.id).tiem); if (d) { w = x; break; } } y('ở thôn có tiệm do dân làng làm chủ', !!w, w && NODE[w].ten + ': ' + d.ten); if (w) { vao(w); const o = ND.o(w, d.id), p = NPCS[o.ng]; NPCS.filter(q => !q.vo && !q.k && q !== p && q.node === w).forEach((q, j) => { if (j) q.node = N[0]; }); p.chet = true; ND.thangThu(); y('… chủ tiệm mất thì dân làng khác thay hoặc đóng cửa', o.ng !== p.id && o.so && o.so.length > 0, ND.chuSo(o.so[0])); } }
    // đổi chủ nút
    { vao(n); const k = SHU.chi(n), k2 = SHU.hien(n)[0]; if (k2) { y('chưa giành nhau thì chưa có cờ bị chiếm', !CO.co('bi_chiem', { nut: n })); SHU.doiChi(n, k2); y('nút đổi chủ: có nơi bị phá, bật cờ bị chiếm', CO.co('bi_chiem', { nut: n }) && dd(n).some(d => { const o = ND.o(n, d.id); return o && o.so && o.so.some(s => s[1] === 'bi_pha'); })); } }
    // người chơi thấy
    { vao(n, q.id); const o = ND.o(n, q.id); o.so = [[TH.idx() - 1, 'mo_rong', 3], [TH.idx(), 'bi_pha', 2]]; y('dòng đầu danh sách: cấp bằng chữ, chủ, chuyện gần nhất', ND.dong1(q.id).split(' · ').length >= 3 && !/undefined|\{/.test(ND.dong1(q.id)), ND.dong1(q.id)); ND.moSo(q.id); y('sổ nơi: mới nhất trước', HDC.f().ds.length === 2 && /bị phá/.test(HDC.f().ds[0].ten)); S.tgx.ndT = { [n]: TH.idx() - 1 }; y('về lại nơi cũ thì nghe chuyện đã đổi từ lần trước', ND.ke(n).length === 1, ND.ke(n)[0]); S.tgx.ndT[n] = TH.idx(); y('… không đổi gì thì không kể', !ND.ke(n).length); }
    // chạy lâu
    vao(n); ND.dem = {}; { let am = 0; const c0 = JSON.stringify(N.map(x => dd(x).map(d => ND.cap(x, d.id)))); for (let m = 0; m < 30; m++) { S.dang = null; S.ay = null; sauThang(1); am += NPCS.filter(p => !p.chet && p.bac < 0).length + Object.values(S.tgx.tl).filter(s => s.bac < 0).length; } y('30 tháng: có nơi lên cấp, có nơi đổi người trông, có nơi đóng rồi mở', c0 !== JSON.stringify(N.map(x => dd(x).map(d => ND.cap(x, d.id)))) && ND.dem.mo_rong > 0 && ND.dem.doi_chu > 0, JSON.stringify(ND.dem)); y('… không ai, không quỹ nào âm bạc', !am, am); y('… cấp luôn trong 0–3, nơi thiết yếu không đóng', N.every(x => dd(x).every(d => { const c = ND.cap(x, d.id), k = ND.khuon(d); return c == null || (c >= k.san && c <= 3); }))); }
    { const s = TG.chup(), f = () => { TG.khoiPhuc(s); S.dang = null; S.ay = null; sauThang(3); return JSON.stringify(S.tgx.nd); }; y('chạy lại từ bản chụp ra đúng như cũ', f() === f()); }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Đợt 1.6: hành động theo chính sách, nhà lao (the_gioi/165 C3)
  dot16(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const LAO = G('LAO'), THI = G('THI'), CO = G('CO'), CC = G('CC'), LOI = G('LOI'), HDC = G('HDC'), CSN = window.CSN, m0 = TG.chup(), dan = Object.keys(DATA.dia_diem).filter(n => NODE[n] && NODE[n].tier !== 'VY' && (!CSN || CSN.co(n)));
    const vao = (n, dd) => { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.node = n; S.dd = dd || 'hub'; datNac(5); S.tui = {}; S.bac = 50000; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); THI.d(); S.tag = S.tag.filter(x => x !== 'an_than'); CO.quen(); };
    const act = k => DD_ACT.find(a => a.k === 'hd_' + k), noi = k => (DATA.dia_diem[S.node].dia_diem || []).find(d => act(k).ok(d)), coViec = k => k === 'kien_nghi' ? THI.oHub().some(a => a.k === 'hd_' + k) : !!noi(k);
    const lam = k => { const x = noi(k); if (!x) return 'không có nơi'; S.dd = x.id; const off = TH.off(act(k), x); if (off) return off; act(k).run(x); return true; }, dat = o => { Object.assign(CSN.tao(S.node).v, o); CO.quen(); };
    const nhot = (n, loai) => { const p = NPCS.find(p => !p.vo && !p.chet && !p.bcoc && p.tp !== 'quan_lai' && p.tp !== 'quan_nhan' && p.nac <= 8 && !(p.giam > S.ngay)); p.node = n; p.giam = S.ngay + 90; p.hc = 0; return p; };
    // nhà lao
    { const n0 = dan.filter(n => !LAO.noi(n)); y('nơi nào có quan, thôn, môn phái cũng có chỗ giam', dan.length - n0.length >= dan.length * 0.6, dan.length - n0.length + '/' + dan.length + ' trống: ' + n0.slice(0, 6).map(n => NODE[n].ten).join(', ')); }
    const n1 = CSN ? 'NODE_40' : dan.find(n => LAO.noi(n));
    vao(n1); NPCS.forEach(p => { if (p.node === n1) p.giam = 0; }); CO.quen(); y('không giam ai thì không có việc nhà lao', !coViec('tham_tu') && !coViec('chuoc_nguoi') && !coViec('cuop_nguc'));
    { const p = nhot(n1), a = JSON.stringify(S); y('có người bị giam: thăm, chuộc, cướp ngục hiện, ở đúng một chỗ', ['tham_tu', 'chuoc_nguoi', 'cuop_nguc'].every(k => DATA.dia_diem[n1].dia_diem.filter(d => act(k).ok(d)).length === 1), noi('tham_tu') && noi('tham_tu').ten); y('… xét cờ không đổi ván', JSON.stringify(S) === a);
      p.bcoc = { ke: 1 }; y('con tin bị bắt cóc không tính là tù', !LAO.tu(n1).includes(p)); delete p.bcoc;
      const j = () => LAO.tu(n1).indexOf(p); let b = S.bac; { const c0 = S.tam; S.dd = noi('tham_tu').id; ddChay('hd_tham_tu'); const c1 = S.tam; HDC.chon(j()); y('mở bảng xem không tốn tinh lực, chọn rồi mới tốn', c1 === c0 && S.tam < c1, [c0, c1, S.tam].map(Math.round).join(' → ')); } y('thăm: tốn bạc, hảo cảm lên, một tháng một lần', S.bac < b && p.hc > 0 && !!HDC.f().ds[j()].off, p.hc);
      b = S.bac; const g = LAO.giaChuoc(p), h = p.hc, q = NPCS.filter(x => x.node === n1).reduce((s, x) => s + (x.bac || 0), 0); lam('chuoc_nguoi'); HDC.chon(j()); y('chuộc: trả đúng giá, được thả, nhớ ơn', S.bac === b - g && !(p.giam > S.ngay) && p.hc > h, g + ' bạc, hảo cảm ' + h + ' → ' + p.hc); y('… bạc vào tay quan hoặc ngân khố, không mất', NPCS.filter(x => x.node === n1).reduce((s, x) => s + (x.bac || 0), 0) === q + g || !NPCS.some(x => x.node === n1 && /^quan/.test(x.tp || ''))); }
    { let thang = null, thua = null, che = null; for (let j = 0; j < 16 && !(thang && thua && che); j++) { const an = j % 2, manh = j % 4 < 2; vao(n1); const p = nhot(n1); datNac(manh ? 18 : 3); S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); if (an) S.tag.push('an_than'); CO.quen(); R.v = hat(j); const k = CSN ? CSN.chu(n1) : SHU.hc(n1) || SHU.chi(n1), t0 = (S.qh[k] || {}).th || 0, d0 = S.ngay; if (lam('cuop_nguc') !== true) break; HDC.chon(LAO.tu(n1).indexOf(p)); if (S.chet) continue; const th = ((S.qh[k] || {}).th || 0) - t0, tha = !(p.giam > S.ngay);
        if (S.ngay === d0 && tha) { if (an) che = { th }; else thang = { th, hc: p.hc }; } else if (S.ngay > d0) thua = { ngay: S.ngay - d0 }; }
      y('cướp ngục thắng: người được thả, chủ nơi thù', thang && thang.th >= LAO.CF.thCuop && thang.hc > 0, JSON.stringify(thang)); y('… che mặt thì không ai thù', che && che.th <= 0, JSON.stringify(che)); y('… thua thì bị giam', thua && thua.ngay >= 30, JSON.stringify(thua)); }
    // NPC với nhà lao
    { vao(n1); const p = nhot(n1); let f = NPCS.find(x => !x.vo && !x.chet && x !== p && !(x.giam > S.ngay) && !/^quan/.test(x.tp || '') && x.nac >= 3); f.node = n1; f.bac = 5000; f.viecThang = f.kbT = null; (S.bond || (S.bond = {}))[f.id + '>' + p.id] = { a: 90, h: 0, f: 0, n: 0 }; const V = THI.npcV; y('NPC: bạn thân bị giam thì biết đi thăm', !!V.tham_tu(f, n1)); f.bac = 0; f.nac = 15; const c = V.cuop_nguc(f, n1); y('NPC: hết tiền chuộc mới tính cướp ngục', !!c && (f.bac = 1e6, !V.cuop_nguc(f, n1))); f.bac = 0;
      const di = w => { f.tag_w = w; return CN.xet(f, 'lao_cuop', Object.assign({ khoa: 'x' }, V.cuop_nguc(f, n1).ctx)).diem; }; const a = di({ dung_cam: 1, trong_nghia: 1 }), b = di({ nhat_gan: 1 }); y('… người gan dạ ưng hơn kẻ nhát', a > b, Math.round(a) + ' / ' + Math.round(b)); f.nac = 1; const w1 = LAO.pCuop(f, n1).p; f.nac = 15; y('… mạnh thì dễ thành hơn', LAO.pCuop(f, n1).p > w1); }
    if (!CSN) { vao(n1); y('ngoài bản thử: không có việc theo chính sách', dan.slice(0, 30).every(n => { vao(n); return !coViec('buon_lau') && !coViec('xin_giay') && !coViec('kien_nghi'); })); y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0); sauThang(3); return; }
    // đổi thanh thì đổi danh sách việc
    { const n = 'NODE_40', ds = () => [...new Set(DATA.dia_diem[n].dia_diem.concat([THI.HUB]).flatMap(d => DD_ACT.filter(a => a.ok(d)).map(a => a.k)))]; vao(n); dat({ thue: 30, cua: 30, tri: 30, vo: 50 }); const a = ds(); dat({ thue: 80, cua: 80 }); const b = ds(); y('cùng một nơi: đổi thanh thuế, cửa thì danh sách việc đổi theo', !a.includes('hd_buon_lau') && !a.includes('hd_xin_giay') && b.includes('hd_buon_lau') && b.includes('hd_xin_giay') && b.includes('hd_cai_trang') && !a.includes('hd_cai_trang'), b.filter(k => !a.includes(k)).join(' ')); }
    // buôn lậu
    { const vat = Object.values(G('TN').nl).find(x => x.d === 1).t; let ban = null, bat = null; for (let j = 0; j < 40 && !(ban && bat); j++) { vao('NODE_40'); S.ngay += 30 * j; dat({ thue: 80, tri: j % 2 ? 100 : 0 }); S.tui = { [vat]: 5 }; const b = S.bac, k = CSN.chu('NODE_40'), t0 = (S.qh[k] || {}).th || 0; if (lam('buon_lau') !== true) break; const o = { bac: S.bac - b, con: S.tui[vat] || 0, th: ((S.qh[k] || {}).th || 0) - t0 }; if (o.bac > 0) ban = ban || o; else bat = bat || o; } y('buôn lậu: trót lọt thì được bạc', ban && !ban.con, JSON.stringify(ban)); y('… bị tóm thì mất hàng, phạt, thù', bat && bat.bac < 0 && !bat.con && bat.th === LAO.CF.thLau, JSON.stringify(bat)); vao('NODE_40'); dat({ tri: 0 }); const q0 = LAO.pLau('NODE_40'); dat({ tri: 100 }); y('… trị an nghiêm dễ bị tóm hơn', LAO.pLau('NODE_40') > q0 * 2, q0.toFixed(2) + ' / ' + LAO.pLau('NODE_40').toFixed(2)); y('… túi rỗng thì khoá', (dat({ thue: 80 }), typeof lam('buon_lau') === 'string')); }
    // NPC buôn lậu: chỉ khi có đồ dư; nơi trị an nghiêm thì ngại hơn; bị tóm thì nộp phạt cho chủ nơi, bạc không tự sinh
    { const n = 'NODE_40', V = THI.npcV, vat = Object.values(G('TN').nl).find(x => x.d === 2).t; vao(n); dat({ thue: 80, tri: 0 }); const p = NPCS.find(p => !p.vo && !p.chet && p.tp !== 'quan_lai' && p.tp !== 'quan_nhan'); p.node = n; p.tui = {}; p.bau = []; p.bac = 500; const k0 = V.buon_lau(p, n); p.tui = { [vat]: 6 }; const x = V.buon_lau(p, n), d0 = x && CN.xet(p, x.hd, Object.assign({ khoa: 'q' }, x.ctx)).diem; dat({ tri: 100 }); const y1 = V.buon_lau(p, n), d1 = y1 && CN.xet(p, y1.hd, Object.assign({ khoa: 'q' }, y1.ctx)).diem; y('NPC có đồ dư mới tính buôn lậu, trị an nghiêm thì ngại hơn', !k0 && x && d0 > d1, x && Math.round(d0) + ' / ' + Math.round(d1)); let lai = 0, bat = 0; for (let j = 0; j < 40; j++) { S.ngay += 30; p.tui = { [vat]: 6 }; p.bac = 500; LAO.dem = {}; S.chung = {}; if (S.kho[n]) delete S.kho[n][GV.idTheoTen(vat)];   /* chợ còn chỗ (200: kho đầy thì không mua) */ const v = V.buon_lau(p, n); if (v) v.lam(); if (LAO.dem.npc_lau_bat) { bat++; if (p.bac >= 500) lai = -99; } else if (p.bac > 500) lai++; } y('… trót lọt thì lời, bị tóm thì lỗ', lai > 0 && bat > 0, lai + ' lần lời, ' + bat + ' lần bị tóm'); }
    // giấy thông hành
    { const n = 'NODE_40'; vao(n); dat({ cua: 90 }); const g = CC.congNut(n); S.qh[g.k] = { hc: 0, th: 0 }; S.da_qua = {}; const b = S.bac, truoc = CC.lyDo(g, 'vao').join(), r = lam('xin_giay'); y('giấy: đang bị chặn vì cửa đóng, có giấy thì vào thẳng', truoc === 'cua_dong' && r === true && S.bac < b && !CC.lyDo(g, 'vao').length, b - S.bac); y('… còn hạn thì không mua thêm', typeof lam('xin_giay') === 'string'); S.qh[g.k].th = 90; y('… đang bị truy nã thì giấy không giúp', CC.lyDo(g, 'vao').includes('truy_na')); S.qh[g.k].th = 0; S.ngay += 400; y('… hết hạn thì lại phải khai', CC.lyDo(g, 'vao').length > 0);
      vao(n); dat({ cua: 70 }); const p = NPCS.find(p => !p.vo && !p.chet && p.tp !== 'quan_lai' && p.tp !== 'quan_nhan' && p.k !== g.k && !p.truyNa); p.bac = 1e5; let mua = 0; for (let j = 0; j < 12 && !mua; j++) { p.node = Object.keys(ADJ[n])[0]; CC.npcDi(p, n); mua = LAO.coGiay(p, g.k) ? j + 1 : 0; } y('NPC qua cổng gắt nhiều lần thì tự mua giấy', mua > 1, 'lần ' + mua); }
    // kiến nghị
    { const n = 'NODE_40'; vao(n); dat({ thue: 100 }); const o = CSN.tao(n); o.phe.forEach((x, j) => { x.hl = j ? 80 : 10; }); CO.quen(); y('phe bất mãn thì có việc kiến nghị', coViec('kien_nghi')); y('… chưa quen ai thì khoá', !!TH.off(act('kien_nghi'), THI.HUB) || G('ddQuen')()); y('… chỉ đúng thanh gây bất mãn', CSN.vi(n, o.phe[0])[0] === 'thue', CSN.vi(n, o.phe[0]).join()); act('kien_nghi').ok(THI.HUB); VIECkn(); function VIECkn() { HDC.VIEC.kien_nghi(); HDC.chon(0); } y('… người đứng đầu để ý phe đó hơn, có hạn', LAO.nangPhe(o, 0) > 0 && !LAO.nangPhe(o, 1) && (S.ngay += 150, !LAO.nangPhe(o, 0))); y('… trong quý không kiến nghị chồng', (o.kn.t = TH.idx(), HDC.VIEC.kien_nghi(), !!HDC.f().ds[0].off));
      o.phe.forEach(x => { x.hl = 80; }); CO.quen(); y('… hết bất mãn thì việc biến mất', !coViec('kien_nghi')); }
    y('nút «Ra tay» ghi luật nơi này', dan.every(n => CSN.chuVo(n).length > 5));
    // thế giới tự chạy
    TG.khoiPhuc(m0); LAO.dem = {}; { let am = 0; for (let m = 0; m < 18; m++) { S.dang = null; S.ay = null; sauThang(1); am += NPCS.filter(p => !p.chet && p.bac < 0).length; } y('NPC tự dùng các việc này trong 18 tháng', ['npc_buon_lau', 'npc_tham_tu', 'npc_kien_nghi', 'npc_cuop_nguc'].filter(k => THI.dem[k] > 0).length >= 2, JSON.stringify(Object.assign({}, Object.fromEntries(Object.entries(THI.dem).filter(x => /lau|tu$|nghi|nguc/.test(x[0]))), LAO.dem))); y('… không ai âm bạc', !am, am); }
    y('không khoá nào thiếu', !Object.keys(LOI.thieu).length, Object.keys(LOI.thieu).join(', ')); TG.khoiPhuc(m0);
  },
  // Đợt 0.6: phản hồi chơi thử của người dùng (user-test-feedback.txt)
  dot06(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const p = NPCS.find(p => p && p.id > 0 && !p.vo && !p.chet), moc = () => TG.chup(), T = G('TOAN'), biet = () => NPCS.filter(x => x && !x.vo && G('nhanRaNpc')(x)).length;
    S.node = p.node; p.hc = 0; p.th = 0;
    const noi = n => { const a = []; for (let j = 0; j < n; j++) { const h = p.hc; S.ay = null; G('npcAct')(p.id, 'chuyen'); a.push(+(p.hc - h).toFixed(2)); } return a; };
    const a = noi(8); y('trò chuyện một người nhiều lần trong tháng: hảo cảm giảm dần', a[0] > 0.5 && a.every((v, j) => !j || v <= a[j - 1] + 1e-9) && a[7] < a[0] * 0.1, a.join(' '));
    y('… và có lời báo', /nói thêm cũng không thân/.test(S.npcMsg)); S.ngay += 30; const b = noi(1); y('… sang tháng thì đặt lại', b[0] > a[1], b[0]);
    // chuyện vặt lặp lại: không thành tiếng đồn; chuyện thường thì vẫn
    const m0 = moc(), xong = loai => { TG.khoiPhuc(m0); const e = T.find(e => loai ? e.loai === loai : e.loai === 'khong_lap_lai'), v0 = S.viec.length, b0 = biet(); S.dang = { id: e.id, step: '__lap', qh_gan: [], tien_do: 0 }; G('finish')(true); return [S.viec.length - v0, biet() - b0]; };
    const l = xong('lap_lai'), t = xong(''); y('chuyện vặt lặp lại không ghi vào tiếng đồn', l[0] === 0 && l[1] === 0, l.join('/')); y('chuyện không lặp vẫn ghi', t[0] === 1, t.join('/'));
    // bị đòi bạc: nhãn không vượt số đang có; không đủ thì không mời xin lỗi (trước: bấm vào là bị đánh)
    TG.khoiPhuc(m0); const q = NPCS[p.id], so = []; let sai = 0, coXin = 0;
    for (const bac of [0, 5, 100000]) for (const loai of ['them', 'chu_y', 'thu']) { S.bac = bac; q.nac = S.nac + 1; q.tinh = ['hieu_thang']; AY.mo({ npc: q.id, loai }); for (const o of S.ay.opts) { const n = (o.nhan.match(/(\d+) bạc/) || [])[1]; if (n && +n > bac) { sai++; so.push(o.nhan); } if (o.id === 'xin_loi') coXin += bac ? 1 : 10; } }
    y('nhãn đòi bạc không vượt số đang có', !sai, so.join(' | ')); y('xin lỗi chỉ hiện khi đủ bạc', coXin === 1, coXin);
    S.bac = 5; AY.mo({ npc: q.id, loai: 'them' }); const hp = S.hp; AY.giai('dua'); y('đưa hết số đang có thì yên chuyện', S.bac === 0 && S.hp === hp && /bỏ đi/.test(S.npcMsg || ''), S.bac);
    // mô phỏng dừng hỏi, chọn xong thì chỉ phát phần chưa nghe (trước: màn «Đang nghe» phát lại từ tháng 1)
    { let thu = 0, sai2 = 0, moi = 0, rong = 0; for (let j = 0; j < 40 && thu < 4; j++) { TG.khoiPhuc(m0); S.ay = null; S.dang = null; S.mp_ngay = null; S.mp_bao = null; S.bac = 500; S.khi_van = 90; S.tam = G("mx('tam_luc')"); S.ngay += 30 * j; const r = MP.chay(['tu_luyen', 'hai_thuoc', 'giao_du'][j % 3], { im: true }); if (r.err || !MP.coTiep()) continue; const cu = S.mp_bao, k = MP.tiep(0, { im: true }); if (k.err) continue; thu++; const d = MP.dsMoi(S.mp_bao, cu), dem2 = x => x.reduce((t, e) => t + e.dong.length, 0); if (d.some(x => x.n < cu.den)) sai2++; if (!d.length) rong++; if (dem2(d) < dem2(MP.dsMoi(S.mp_bao))) moi++; }
      y('mô phỏng nghe tiếp: không phát lại đoạn đã nghe', thu > 0 && !sai2 && moi === thu && rong < thu, `${thu} lần nghe tiếp, sai ${sai2}, bớt ${moi}, trống ${rong}`); TG.khoiPhuc(m0); }
    const cv = DATA.dia_diem[S.node].dia_diem.find(d => DD_ACT.find(x => x.k === 'viec').ok(d)); y('nhãn hảo cảm nói rõ của ai', !cv || (() => { S.ay = null; S.dang = null; S.npc = null; S.dd = cv.id; S.tam = G("mx('tam_luc')"); const n = S.log.length; G('ddChay')('viec'); const L = S.log.map(x => x.t).join(' '); return !/hảo cảm \+1/.test(L); })());
  },
  // Đợt 0.5: hai hệ dùng chung một tên biến trong S (chạn thịt với cờ chặn đường; đội săn với số tháng đói)
  dot05(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const p = NPCS.find(p => p && p.id > 0 && !p.vo && !p.chet), loiCua = f => { try { f(); return ''; } catch (e) { return e.message; } };
    DSAN.them(S, '', 3); S.node = p.node; G('npcAct')(p.id, 'chao'); y('chạn thịt: nói chuyện với NPC không mất thịt', DSAN.tong(S) === 3, DSAN.tong(S) + ' / 3 phần');
    // lính tuần tra chặn đường thật
    p.k = p.k || Object.keys(DATA.thu_the_luc || {})[0] || 'C0-01'; p.hanh = 'tuan_tra'; p.bt = 0; p.hc = -80; const nh = G('nhanRaNpc'); globalThis.nhanRaNpc = () => true; const l1 = loiCua(() => G('chanDuong')()); globalThis.nhanRaNpc = nh;
    const chan = S.npc === p.id && /chặn đường/.test(S.npcMsg || ''); const l2 = loiCua(() => { S.ay = null; SK.thang(); }); y('lính tuần tra chặn đường rồi sang tháng: không văng lỗi, thịt còn', chan && DSAN.tong(S) >= 0 && !l1 && !l2, `chặn ${chan}, lỗi «${l1 || l2}»`);
    // chạn trong bản lưu cũ
    const h = TH.idx() + 2; delete S.chanThit; S.chan = [['', 2, h, 0]]; y('bản lưu cũ: thịt ở S.chan vẫn đọc được', DSAN.tong(S) === 2, DSAN.tong(S)); S.chan = null; y('đọc xong thì không phụ thuộc S.chan nữa', DSAN.tong(S) === 2, DSAN.tong(S));
    // đội săn sống hết tháng
    const q = NPCS.filter(x => x && !x.vo && !x.chet && x !== p).slice(0, 2); q.forEach(x => { x.node = S.node; x.hc = 90; x.th = 0; x.tq = 4; x.bt = 0; }); const kq = q.map(x => DOISAN.moi(x)); const n0 = DOISAN.doiNc().length, t0 = TH.idx();
    ngayQua(1); y('đội săn: qua một ngày trong tháng vẫn còn đội', n0 > 0 && (TH.idx() !== t0 || DOISAN.doiNc().length === n0), `${n0} → ${DOISAN.doiNc().length} người; ${JSON.stringify(kq).slice(0, 120)}`);
  },
  // Bước 6.1 (183 đợt X1): hạt ván mỗi ván mới, xuất thân một nguồn, vào ván lần hai không dính ván trước
  // Bước 6.4: cải mệnh khi qua đại cảnh giới, bảng trần chung (the_gioi/182 đợt Đ1–Đ2)
  dot64(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(1);
    const { CM, TRAN, TUH: T, HT, CTC, MD } = window, mx = G('mx'), sach = () => window.QUEN.forEach(f => f()), gan = (a, b, e) => Math.abs(a - b) < (e || 1e-6), D = DATA_HE.cai_menh, thanh = n => Object.keys((T.CF.chang.find(x => n <= x[0]) || [])[1]);
    S.ay = null; S.dang = null; delete S.cm; const goc = TG.chup(), J = x => JSON.stringify(x);
    const ve = n => { TG.khoiPhuc(goc); sach(); if (n) datNac(n); S.th = { tien: {}, nac: S.nac }; S.dp.td = 0; S.dp.moc = 0; delete S.cm; delete S.hap; S.buff = []; S.thuong = []; S.tac_nghen = null; S.kn_van = []; S.pv = {}; S.ngo = 47; S.bac = 800; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); CM.dong(); };
    const lay = (ma, bac, r) => { const o = S.cm || (S.cm = { ds: [], cho: [], qua: {} }); r = r || 1; o.qua[r] = 1; o.cho.push({ r, can_co: 50, lua: [{ ma, bac, lan: 0 }] }); return CM.chon(r, 0); };
    // dữ liệu
    { const so = l => D.mon.filter(m => m.loai === l && !m.rieng && m.ma[0] !== 'q').length, L = []; D.mon.forEach(m => { for (const k of Object.keys(m.gia || {}).concat(Object.keys(m.cho || {}))) for (const b of [0, 1, 2]) { const v = CM.gia(m, k, b, m.ranh[0]); if (v != null && !(v > 0)) L.push(m.ma + k + b); } if (m.gia) Object.keys(m.gia).forEach(k => { if (!D.tran[k] && !TRAN.NGOAI[k]) L.push(m.ma + ' ' + k + ' không có trần'); }); });
      y('dữ liệu: 9 món A, 8 món B, 8 món C, 15 món riêng của ranh, 5 món Q; mọi giá trị dương, chỉ số nào cũng có trần', so('A') === 9 && so('B') === 8 && so('C') === 8 && D.mon.filter(m => m.rieng).length === 15 && D.mon.filter(m => m.ma[0] === 'q').length === 5 && !L.length, L.join()); }
    // căn cơ
    { ve(4); const d = T.CF.dai[0], tay = 100 * T.CF.mat.reduce((a, k) => a + Math.min(1, T.tuChat(k) / d.chuan), 0) / 4, c = CM.canCo(S, 1); y('căn cơ = trung bình bốn mặt căn cốt so với chuẩn dải', gan(c, tay, 0.06), c + ' / ' + tay.toFixed(2)); T.CF.mat.forEach(k => { S.tc[k] = d.chuan; }); y('… đủ chuẩn cả bốn mặt: 100', CM.canCo(S, 1) === 100); y('… dải 5 tính theo năm hành', CM.canCo(S, 5) >= 0 && gan(CM.canCo(S, 5), 100 * ['kim', 'moc', 'thuy', 'hoa', 'tho'].reduce((a, k) => a + Math.min(1, T.tuChat(k) / 40), 0) / 5, 0.06));
      const p = NPCS.find(x => !x.vo && !x.chet), m = J(p); const a = CM.canCo(p, 1); y('… NPC đọc cùng cách, không ghi gì vào họ', a > 0 && a <= 100 && J(p) === m, a); }
    { ve(4); const h = T.html(); y('Đạo tu, nấc cuối đại cảnh giới: căn cơ dự tính và tỉ lệ bậc', h.includes('Căn cơ dự tính: ' + Math.round(CM.canCo(S, 1))) && /thường \d+ % · hiếm \d+ % · quý \d+ %/.test(h)); ve(3); y('… nấc khác thì không', !/Căn cơ dự tính/.test(T.html()) && !S.cm); }
    // tỉ lệ gieo
    { const L = []; for (const [c, m] of [[0, [80, 17, 3]], [50, [57.5, 31, 11.5]], [100, [35, 45, 20]]]) { const n = [0, 0, 0]; for (let j = 0; j < 60000; j++) n[CM.gieo(S, 2, 'A', j, c, {}).bac]++; L.push(n.map((x, k) => [Math.round(x / 6) / 100, m[k]])); } y('gieo 60 000 lần ở căn cơ 0, 50, 100: tỉ lệ bậc khớp bảng trong ±1 điểm', L.every(l => l.every(([a, b]) => Math.abs(a - b) <= 1)), J(L.map(l => l.map(x => x[0])))); 
      const dem = {}; for (let j = 0; j < 6000; j++) { const g = CM.gieo(S, 1, 'B', j, 100, {}); dem[g.ma + g.bac] = (dem[g.ma + g.bac] || 0) + 1; } y('món riêng của ranh ra gấp đôi món thường cùng loại; món Q chỉ ở bậc quý; Bất khuất không ra ở ranh 1', gan((dem.r1b0 + dem.r1b1) / (dem.b020 + dem.b021), 2, 0.35) && dem.q12 > 0 && !dem.q10 && !dem.q11 && !Object.keys(dem).some(k => k.startsWith('b01')), J(dem)); }
    // mọi đường lên nấc
    const day = n => { ve(n); const q = T.CF.quan[n]; thanh(n).forEach(t => { S.th.tien[t] = 100; }); if (q) { S.th.banBo = true; S.th.mg = true; S.th.tien[q.thanh] = 99; } else { S.th.mg = true; S.th.tien[thanh(n)[0]] = 99; } };
    const dem0 = () => (S.cm ? S.cm.cho.map(x => x.r).join() + '|' + Object.keys(S.cm.qua).join() : '');
    { const L = [], q0 = CM.quaRanh, bc = T.binhCanh; T.binhCanh = () => 100; for (const n of [4, 7, 11, 15, 18]) { day(n); let goi = 0; CM.quaRanh = r => { goi++; return q0(r); }; if (T.CF.quan[n]) { S.th.tien[T.CF.quan[n].thanh] = 100; T.ketPhaQuan(true); } else T.lenNac(); L.push([n, S.nac, goi, dem0()]); } CM.quaRanh = q0; T.binhCanh = bc; y('đường chính: rời nấc 4, 7, 11, 15, 18 thì đúng một mục chờ; lên tiểu nấc thì không', L.every(([n, s, g, d]) => { const r = D.ranh.indexOf(n) + 1; return s === n + 1 && (r ? g === 1 && d === r + '|' + r : g === 0 && !d); }), J(L)); }
    { ve(4); S.hap = { muc: { nac: 5, td: 0 }, kn: {} }; HT.doTv(1e9); const a = [S.nac, dem0()]; ve(4); S.hap = { muc: { nac: 8, td: 0 }, kn: {} }; HT.doTv(1e9); y('hấp thụ qua một ranh: một mục; qua hai ranh (4 → 8): hai mục', a[0] === 5 && a[1] === '1|1' && S.nac === 8 && dem0() === '1,2|1,2', J([a, S.nac, dem0()])); 
      ve(4); S.nac = 9; AY.dotPha(4); y('nhảy thẳng (thưởng mô phỏng cũ): hai mục, gọi lại không thêm', dem0() === '1,2|1,2' && (AY.dotPha(4), CM.lenNac(4), S.cm.cho.length === 2)); ve(4); G('dotPha')(); y('nút đột phá thử: cũng ra mục chờ', S.nac === 5 && dem0() === '1|1'); }
    { ve(4); const dai1 = MK.html(); S.nac = 5; CM.lenNac(4); const e = S.cm.cho[0]; y('sáu thẻ, đủ căn cơ', e.lua.length === 6 && e.can_co === CM.canCo(S, 1), J(e)); e.lua[1] = { ma: 'b02', bac: 0, lan: 1 }; const the = () => (CM.html().match(/class="cm-the"/g) || []).length, an = e.lua.filter(CM.an).length, k = e.lua.findIndex(CM.an); y('… hộp tự mở, có Để sau; thẻ chỉ có tác dụng trong trận mới thì ẩn và không chọn được', CM.ui.mo && /data-c="dong"/.test(CM.html()) && an === 1 && the() === 5 && !/chưa có tác dụng/i.test(CM.html()) && !CM.chon(1, k) && !S.cm.ds.length, an + ' / ' + the()); CM.hienTran = true; y('… bật lại thì hiện đủ sáu thẻ, có chữ chưa có tác dụng', the() === 6 && /chưa có tác dụng/i.test(CM.html())); CM.hienTran = false; 
      const m = J(S.cm); CM.bam('dong'); y('… để sau: không mất gì, thanh trên và Đạo tu có nút mở lại', !CM.ui.mo && J(S.cm) === m && CM.soCho() === 1 && /data-cm="mo"/.test(T.html())); CM.moHop(); CM.bam('chac:0'); y('… bấm thẳng «Chắc chắn» khi chưa bấm Chọn: không nhận', J(S.cm) === m); CM.bam('chon:0'); const hoi = /Cả đời không đổi/.test(CM.html()) && J(S.cm) === m; CM.bam('lai'); const lai = !/data-c="chac/.test(CM.html()); CM.bam('chon:0'); CM.bam('chac:0'); y('Chọn thì hỏi lại một lần; chắc chắn rồi mới nhận, hộp đóng', hoi && lai && S.cm.ds.length === 1 && !S.cm.cho.length && !CM.ui.mo, J(S.cm)); y('… chọn xong không chọn lại được', CM.chon(1, 1) === false && CM.quaRanh(1) === false && S.cm.ds.length === 1); y('Hồ sơ → Cảnh giới: có cải mệnh theo ranh và bảng trần', /chưa tới/.test(MK.html()) && MK.html().includes(CM.ten(S.cm.ds[0].ma)) && /mức trần/.test(MK.html()) && dai1 !== MK.html()); }
    // tất định, lưu
    { ve(4); LUU.save('1'); const L = []; for (let j = 0; j < 4; j++) { LUU.load('1'); for (let k = 0; k < j * 3; k++) G('rnd')(); S.nac = 5; CM.lenNac(4); L.push(J(S.cm.cho)); } y('nạp lại, làm việc khác rồi mới lên: cùng ba thẻ', new Set(L).size === 1); const r0 = G('R').v; ve(4); const r1 = G('R').v; S.nac = 5; CM.lenNac(4); y('… không đụng dãy số ngẫu nhiên chung', G('R').v === r1); CM.chon(1, 2); const m = J(S.cm); LUU.load('auto'); y('chọn xong tự lưu ngay; tải ô tự lưu vẫn giữ', J(S.cm) === m && S.cm.ds.length === 1); 
      window.NPC_SEED++; const a = J(CM.gieo(S, 1, 'A', 0, 50, {})) + J(CM.gieo(S, 1, 'C', 0, 50, {})) + J(CM.gieo(S, 1, 'B', 0, 50, {})); window.NPC_SEED--; y('… hạt ván khác thì thẻ khác', a !== J(CM.gieo(S, 1, 'A', 0, 50, {})) + J(CM.gieo(S, 1, 'C', 0, 50, {})) + J(CM.gieo(S, 1, 'B', 0, 50, {}))); }
    // tác dụng loại A
    { ve(5); const h0 = mx('khi_huyet'), f0 = CHIEN.taNguoiChoi({}); lay('a01', 0); const f1 = CHIEN.taNguoiChoi({}); y('Cường huyết thường: khí huyết tối đa +8 % ở Hồ sơ và trong trận (không +16 %), máu đang đầy vẫn đầy', gan(mx('khi_huyet') / h0, 1.08, 0.002) && gan(f1.hpMax / f0.hpMax, 1.08, 0.002) && S.hp === mx('khi_huyet'), [h0, mx('khi_huyet'), f1.hpMax].join()); 
      lay('a01', 1, 3); y('bản nâng cấp: thay bản cũ, không cộng hai lần; giá trị lớn theo ranh (12 % × 1,2)', S.cm.ds.length === 1 && S.cm.ds[0].thay.join() === '1' && gan(mx('khi_huyet') / h0, 1.144, 0.002), J(S.cm.ds)); }
    { const L = []; for (const [ma, k, s] of [['a02', 'tan_cong', 1.06], ['a03', 'phong_ngu', 1.08], ['a04', 'toc_do', 1.06], ['a05', 'chinh_xac', 1.08], ['a07', 'hoi_tam', 1.1], ['a06', 'ne_tranh', 1.08]]) { ve(5); const a = NV.chiSo()[k], b = CHIEN.taNguoiChoi({}).cs[k]; lay(ma, 0); L.push([ma, NV.chiSo()[k] / a, CHIEN.taNguoiChoi({}).cs[k] / b, s]); } y('A02–A07: Hồ sơ và trận cùng tăng đúng một lần', L.every(x => gan(x[1], x[3], 0.001) && gan(x[2], x[3], 0.001)), J(L.map(x => x.slice(0, 3).map(z => typeof z === 'number' ? +z.toFixed(3) : z)))); }
    { ve(5); const c = NV.chiSo(), f = CHIEN.taNguoiChoi({}); y('né từ tốc độ chỉ cộng một lần, như địch', gan(c.ne_tranh, c.toc_do * 0.8, 1e-6) && gan(f.cs.ne_tranh, f.cs.toc_do * 0.8, 1e-6), [c.ne_tranh, f.cs.ne_tranh].join()); S.buff = [{ chi_so: 'toc_do', ti_le: 0.2, het: S.ngay + 30 }]; const g = CHIEN.taNguoiChoi({}); y('… buff tốc độ vẫn kéo né theo', gan(g.cs.ne_tranh, g.cs.toc_do * 0.8, 1e-6)); }
    { const danh = f => { const d = CHIEN.taDich({ lv: S.nac, kho: 'vua', ten: 'mẫu', seed: 5 }); let h = 1; const r = () => { h = (h * 16807) % 2147483647; return h / 2147483647; }; return CHIEN.danhThuan(f, d, { rnd: r }); }; ve(12); const f = CHIEN.taNguoiChoi({}); lay('a09', 0); lay('r3a', 0, 3); lay('a10', 1, 2); const g = CHIEN.taNguoiChoi({}), a = danh(f), b = danh(g); y('Vững Thế, Kình sâu, Định thần vào trận: Thế tối đa +8 %, kình +25 %, chống hiệu ứng +10 %', gan(g.theHs, 0.08) && gan(g.kinhHs, 0.25) && gan(g.khangThem, 0.1) && !f.theHs && J(a.nhip.map(x => [x.theTa, x.theDich])) !== J(b.nhip.map(x => [x.theTa, x.theDich])), J([g.theHs, g.kinhHs, g.khangThem])); y('… Hồ sơ → Chỉ số có dòng của chúng', ['the_max', 'kinh', 'khang'].every(k => NV.htmlChiSo().includes(TRAN.ten(k)))); }
    { ve(8); const l0 = TM.lg(), f0 = CHIEN.taNguoiChoi({}).cs; lay('r2a', 0, 2); const f1 = CHIEN.taNguoiChoi({}).cs, tm = CHIEN.CF.tm; y('Linh mẫn: Linh Giác +30 %, né và hội tâm tăng đúng phần Linh Giác thêm', gan(TM.lg(), l0 * 1.3, 0.06) && gan(f1.ne_tranh - f0.ne_tranh, l0 * 0.3 * tm.lgNe, 0.01) && gan(f1.hoi_tam - f0.hoi_tam, l0 * 0.3 * tm.lgHoiTam, 0.01), J([l0, TM.lg(), f1.ne_tranh - f0.ne_tranh])); lay('a06', 2, 1); const n = TRAN.tinh('ne_tranh'); y('… phần đó tính vào trần né tránh: cộng Lưu ảnh thì bị cắt ở 17 %', n.tong === 0.17 && n.he.cm.tho > 0.17, J(n)); }
    // tác dụng loại C
    { const L = [], thu = (ma, r, n, doc, s) => { ve(n); const a = doc(); lay(ma, 0, r); L.push([ma, +doc().toFixed(4), +(s(a)).toFixed(4)]); };
      thu('c01', 1, 5, () => T.ngo(), a => a + 3); thu('c04', 1, 5, () => Math.round(TH.chi(24)), a => Math.round(a * 0.94)); thu('c08', 1, 5, () => MD.mi(), a => a + 5); thu('r4c', 4, 16, () => MD.mi(), a => Math.min(100, a + 6)); thu('r5c', 5, 19, () => T.ngo(), a => a + 4);
      const dan = CTC.BY ? Object.values(CTC.BY) : (DATA_HE.cong_thuc || []), cD = dan.find(c => c.nghe === 'dan' && !c.tu_chat_nghe_toi_thieu) || dan.find(c => c.nghe === 'dan'), cR = dan.find(c => c.nghe !== 'dan'); const ep = c => () => { S.tc.dan = S.tc.ren_duc = c.tu_chat_nghe_toi_thieu || 0; return CTC.pThanh(c); }; thu('c02', 1, 5, ep(cD), a => a + 0.08); thu('c03', 1, 5, ep(cR), a => a + 0.08); thu('c02', 1, 5, ep(cR), a => a);
      const kid = Object.values(KN.BY).find(k => k.loai === 'tam_phap').id; thu('c05', 1, 5, () => HT.tocHoc(kid), a => a * 1.15); thu('r1c', 1, 5, () => KN.thucHai().max, a => a * 1.06);
      thu('c07', 1, 5, () => { S.thuong = [{ bac: 'trong_thuong', het: S.ngay + 30 }]; return TT.gioTu(); }, a => a * 0.75); thu('c07', 1, 5, () => { S.thuong = []; TT.nang('thử'); return S.thuong[0].het - S.ngay; }, () => 23);
      thu('c06', 1, 6, () => { const t = thanh(6)[0], b = T.binhCanhGoc(t); if (b >= 100) return 0; S.tam = mx('tam_luc'); delete S.th.mai; S.th.mg = true; S.th.tien[t] = b; T.bam(t); return (S.th.mai || {})[t] || 0; }, a => a * 1.3);
      thu('r3c', 3, 12, () => { S.th.d = { 'Tinh luyện': 10 }; S.th.dT = TH.idx(); return T.dsVat('Tinh luyện')[0].nap; }, a => { const b = T.dsVat('Tinh luyện')[0].bac, C = T.CF; return Math.round(C.nap[b] * (1 - 10 / (C.tran[b] * 1.2)) * 10) / 10; });
      y('món C: ngộ tính, tinh lực, mị lực, đan, rèn, lĩnh hội, thức hải, khỏi thương, mài, dược lực tăng đúng số', L.every(x => Math.abs(x[1] - x[2]) <= Math.max(0.0002, Math.abs(x[2]) * 0.006)), J(L));
      ve(8); const xs = TM.CF.tacXs, u = xs * 0.6, a = TM.tacNghen(9, u); S.tac_nghen = null; lay('r2c', 0, 2); y('Kinh mạch bền: khả năng tắc nghẽn giảm một nửa', a === true && TM.tacNghen(9, u) === false && TM.tacNghen(9, xs * 0.4) === true);
      ve(5); const n0 = mx('noi_cong'); lay('q1', 2); const a1 = mx('noi_cong') / n0; ve(19); const h0 = mx('khi_huyet'); lay('q5', 2, 5); y('phần chỉ số của món Q đi qua NV: Khí hải nội lực +20 %; Thiên nhân hợp nhất khí huyết +10 %, chống hiệu ứng +10 %', gan(a1, 1.2, 0.002) && gan(mx('khi_huyet') / h0, 1.1, 0.002) && gan(TRAN.cua('khang'), 0.1), a1);
      ve(12); const f0 = J(CHIEN.taNguoiChoi({})), c0 = J(NV.chiSo()); CM.hienTran = true; ['b02', 'b03', 'b07', 'b09'].forEach((m, j) => lay(m, 1, j + 1)); lay('q3', 2, 3); CM.hienTran = false; y('món B và phần trong trận của món Q: chưa có tác dụng ở bước này', J(CHIEN.taNguoiChoi({})) === f0 && J(NV.chiSo()) === c0 && S.cm.ds.length === 5); }
    // trần
    { ve(16); lay('a10', 1, 2); lay('r4a', 2, 4); const t = { ma: 'q5', bac: 2, lan: 0 }, c = CM.cat(5, t); y('vượt trần: thẻ báo được thêm bao nhiêu', c.length === 1 && c[0].k === 'khang' && gan(c[0].duoc, 0.06) && /Vượt trần/.test(CM.htmlThe(5, t, 0)), J(c)); lay('q5', 2, 5); y('… và chỉ được đúng chừng ấy (phần cải mệnh dừng ở 30 %)', gan(TRAN.cua('khang'), 0.3), J(TRAN.tinh('khang')));
      TRAN.dangKy('pb', ai => (ai === S ? { khang: 0.5, tan_cong: 0.5 } : null)); TRAN.dangKy('vd', () => ({ khang: 0.5 })); const x = TRAN.tinh('khang'), z = TRAN.tinh('tan_cong'); TRAN.dangKy('pb', () => null); TRAN.dangKy('vd', () => null); y('hệ khác dùng chung: mỗi hệ kẹp phần mình (10 % + 10 %), tổng kẹp trần chung 40 %', x.tong === 0.4 && x.he.pb.duoc === 0.1 && x.he.vd.duoc === 0.1 && z.tong === 0.15 && gan(TRAN.cua('khang'), 0.3), J([x, z])); }
    // nhiều mục chờ, món trùng
    { ve(9); CM.lenNac(4); const [e1, e2] = S.cm.cho; e2.lua[0] = Object.assign({}, e1.lua[0]); const ma = e1.lua[0].ma, giu = J(e2.lua.slice(1)), b = e1.lua[0].bac; CM.chon(1, 0); const z = S.cm.cho[0].lua[0]; y('hai mục chờ có cùng món: chọn ở mục này thì ô đó ở mục kia gieo lại, hai ô còn lại giữ nguyên', z.lan === 1 && (z.ma !== ma || (z.bac > b && z.nangCap === b)) && J(S.cm.cho[0].lua.slice(1)) === giu, J(z)); 
      let sai = 0, nang = 0; for (let j = 0; j < 4000; j++) { const g = CM.gieo(S, 3, 'A', j, 100, { a01: 0, a02: 1, a03: 2 }); if (g.ma === 'a03' || (g.ma === 'a02' && g.bac < 2) || (g.ma === 'a01' && g.bac < 1)) sai++; if (g.nangCap != null) nang++; } y('món đã có: chỉ ra lại ở bậc cao hơn, có ghi nâng cấp; đã quý thì không ra nữa', !sai && nang > 0, nang); }
    // bản lưu cũ
    { ve(9); LUU.save('1'); const mot = () => { LUU.load('1'); return J(S.cm); }; const a = mot(), b = mot(); y('bản lưu cũ ở nấc 9: nạp ra hai mục chờ, chưa chọn gì; nạp hai lần y hệt', a === b && S.cm.cho.length === 2 && !S.cm.ds.length && /thay|chờ/.test(MK.html())); CM.chon(1, 0); LUU.save('1'); LUU.load('1'); y('… đã chọn rồi thì nạp lại không sinh thêm', S.cm.cho.length === 1 && S.cm.ds.length === 1); ve(4); LUU.save('1'); LUU.load('1'); y('… nấc 4 (chưa qua ranh): không có gì', !S.cm); }
    // mô phỏng
    { day(4); S.th.tien[T.CF.quan[4].thanh] = 100; S.kn[Object.values(KN.BY).find(k => k.loai === 'tam_phap').id] = { tang: 1, td: 0 }; S.thuong = []; const bc = T.binhCanh; T.binhCanh = () => 100; const m = J(S.cm || null), mo = CM.ui.mo; let len = 0; const ln = T.lenNac; T.lenNac = function () { const r = ln.apply(this, arguments); if (TG.ngam) len = Math.max(len, S.nac); return r; }; const g0 = window.THT.gieo; window.THT.gieo = () => 0; const bq0 = DP.beQuanPhaQuan; DP.beQuanPhaQuan = () => false; const r = window.MP.chay('tu_luyen', { im: true }); DP.beQuanPhaQuan = bq0; window.THT.gieo = g0; T.lenNac = ln; const sau = J(S.cm || null); T.binhCanh = bc; y('mô phỏng qua ranh: ván thật không có mục chờ, hộp không mở', !r.err && len === 5 && sau === m && CM.ui.mo === mo && S.nac === 4, J([r.err, len, S.nac])); S.nac = 5; CM.lenNac(4); const a = J(S.cm.cho); day(4); S.nac = 5; CM.lenNac(4); y('… rồi ván thật lên: thẻ y như khi không mô phỏng', J(S.cm.cho) === a); }
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => /^(cm|tran)\./.test(k)) && D.mon.every(m => [0, 1, 2].every(b => { const c = CM.gia(m, Object.keys(m.gia || m.cho)[0], b, m.ranh[0]) == null || CM.moTa(m.ma, b, m.ranh[0]); return c === true || !/[{}]|cm\.|null|NaN/.test(c); })), Object.keys(window.LOI.thieu).join());
  },
  // 195 đợt 1: phái, bàn sáu thẻ
  dot195(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(1);
    const { CM, MD, LUU } = window, mx = G('mx'), sach = () => window.QUEN.forEach(f => f()), D = DATA_HE.cai_menh, J = x => JSON.stringify(x);
    S.ay = null; S.dang = null; delete S.cm; const goc = TG.chup();
    const ve = n => { TG.khoiPhuc(goc); sach(); if (n) datNac(n); S.th = { tien: {}, nac: S.nac }; S.dp.td = 0; S.dp.moc = 0; delete S.cm; delete S.hap; S.buff = []; S.thuong = []; S.tac_nghen = null; S.kn_van = []; S.pv = {}; S.tui = {}; S.ngo = 47; S.bac = 800; CM.dong(); };
    const qua = () => { ve(4); S.nac = 5; CM.lenNac(4); return S.cm.cho[0]; };
    { const e = qua(), ma = e.lua.map(x => x.ma);
      y('sáu thẻ, không trùng, không thẻ ẩn', ma.length === 6 && new Set(ma).size === 6 && e.lua.every(x => !CM.an(x)), J(e.lua));
      y('tối đa 4 thẻ phái', e.lua.filter(x => CM.MON[x.ma].phai).length <= 4);
      y('cùng ván cùng thẻ', !!CM.raThe && J(CM.raThe(S, 1, e.can_co, {}, 0)) === J(e.lua)); }
    { CM.hienTran = true; const a = CM.raThe(S, 2, 50, {}, 0); CM.hienTran = false;
      y('hiện thẻ trận thì đủ 4 ô phái', a.filter(x => CM.MON[x.ma].phai).length === 4, J(a)); }
    { const het = {}; D.mon.forEach(m => { if (!['a01', 'a02'].includes(m.ma)) het[m.ma] = 2; }); const a = CM.raThe(S, 3, 50, het, 0);
      y('gần hết món: ít hơn 6, không trùng', a.length === 2 && a[0].ma !== a[1].ma, J(a)); }
    { ve(4); S.cm = { ds: [], qua: { 1: 1 }, cho: [{ r: 1, can_co: 50, lua: [{ ma: 'a01', bac: 0, lan: 0 }, { ma: 'b02', bac: 0, lan: 0 }, { ma: 'c02', bac: 0, lan: 0 }] }] };
      y('mục chờ 3 thẻ kiểu cũ vẫn chọn được', CM.chon(1, 0) && S.cm.ds[0].ma === 'a01'); }
    { ve(9); const c0 = mx('noi_cong'); S.cm = { ds: [{ r: 1, ma: 'r1b', bac: 0 }, { r: 2, ma: 'b01', bac: 1 }], cho: [], qua: { 1: 1, 2: 1 } };
      y('một thẻ mỗi phái: chưa có bộ', !!CM.boCong && J(CM.boCong(S.cm.ds)) === '{}' && CM.demPhai(S.cm.ds).noi === 1);
      CM.MON.c02.phai = 'noi'; S.cm.ds.push({ r: 3, ma: 'c02', bac: 0 });
      y('đủ 2 Nội Tức: nội lực +20 %', !!CM.boCong && CM.boCong(S.cm.ds).noi_cong === 0.2 && mx('noi_cong') > c0, [c0, mx('noi_cong')]);
      y('Hồ sơ ghi bộ', /Nội Tức 2/.test(CM.htmlHoSo())); delete CM.MON.c02.phai; }
    { const L = [{ ma: 'c01', bac: 0, lan: 0 }]; CM.MON.c02.phai = 'ho'; S.cm = { ds: [{ r: 1, ma: 'c02', bac: 0 }], cho: [{ r: 2, can_co: 50, lua: L, lai: 0 }], qua: { 1: 1, 2: 1 } };
      y('thẻ đang xem ghi bộ sẽ thành', /Giang Hồ 2\/3/.test(CM.htmlThe(2, L[0], 0))); delete CM.MON.c02.phai; }
    { qua(); const a = J(S.cm.cho[0].lua); y('không có đan thì không gieo được', !!CM.gieoLai && !CM.gieoLai(1) && J(S.cm.cho[0].lua) === a);
      S.tui['Tẩy Mệnh Đan'] = 3; y('gieo lại: tốn 1 đan, thẻ đổi', CM.gieoLai(1) && S.tui['Tẩy Mệnh Đan'] === 2 && J(S.cm.cho[0].lua) !== a, J(S.cm.cho[0].lua));
      y('tối đa 2 lần', CM.gieoLai(1) && !CM.gieoLai(1) && S.tui['Tẩy Mệnh Đan'] === 1 && /data-c="gieo" disabled/.test(CM.html())); }
    { qua(); S.tui['Tẩy Mệnh Đan'] = 1; LUU.save('1'); const mot = () => { LUU.load('1'); CM.gieoLai(1); return J(S.cm.cho[0].lua); }; const a = mot(), b = mot(); y('nạp lại rồi gieo lại: cùng thẻ', a === b); }
    { qua(); S.tui['Tẩy Mệnh Đan'] = 1; const g = G('TG'); CM.mp = true; g.ngam = true; const ok = CM.gieoLai(1); g.ngam = false; CM.mp = false;
      y('mô phỏng không gieo lại', !ok && S.tui['Tẩy Mệnh Đan'] === 1); }
    { ve(4); const thanh = Object.keys(DATA.dia_diem).find(n => ['thanh', 'trung_tam'].includes(DATA.dia_diem[n].khuon)), thon = Object.keys(DATA.dia_diem).find(n => DATA.dia_diem[n].khuon === 'thon');
      S.node = thon; S.bac = 5000; y('ở thôn không mua được', !CM.muaDan() && S.bac === 5000);
      S.node = thanh; S.bac = 100; y('thiếu bạc không mua được', !CM.muaDan() && !S.tui['Tẩy Mệnh Đan']);
      S.bac = 5000; y('mua ở thành: trừ 600 × ranh', CM.muaDan() && S.bac === 4400 && S.tui['Tẩy Mệnh Đan'] === 1, [S.bac, CM.giaDan()]); }
  },
  dot64tat(search, i) {
    napVao(search == null ? '?dd=1&cm=0' : search, +i || 0); const mx = G('mx'), CM = window.CM; datNac(5); const a = mx('khi_huyet'); CM.lenNac(4); y('?cm=0: qua ranh không có gì', !S.cm && !CM.bat && CM.soCho() === 0); y('?cm=0: không gieo lại, không mua đan', !CM.gieoLai(1) && !CM.muaDan()); S.cm = { ds: [{ r: 1, ma: 'a01', bac: 2 }], cho: [{ r: 2, can_co: 1, lua: [] }], qua: {} };
    y('… cải mệnh có sẵn trong bản lưu cũng không có tác dụng, không có nút', mx('khi_huyet') === a && CM.soCho() === 0 && !/data-cm/.test(TUH.html()) && !/Căn cơ dự tính/.test(TUH.html())); delete S.cm; sauThang(2); y('… chạy 2 tháng', !S.cm);
  },
  // Chân dung (p.cd) và cơ duyên đang làm (p.cdl) là hai ô riêng: người chơi nhìn thấy ai không được đổi việc người ấy làm (sửa 2026-12-24)
  chandung(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); sauThang(2); const c = TG.chup(), sach = () => window.QUEN.forEach(f => f()), chay = ve => { TG.khoiPhuc(c); sach(); for (let t = 0; t < 4; t++) { if (ve) NPCS.forEach(p => window.NpcCD.gan(p)); sauThang(1); } return TG.van(); };
    const a = chay(false), b = chay(true); for (let t = 0; t < 12 && !NPCS.some(p => p.cdl); t++) sauThang(1); NPCS.forEach(p => window.NpcCD.gan(p)); y('vẽ chân dung mọi người mỗi tháng: thế giới chạy y hệt', a === b); y('… có người đang theo cơ duyên, mà vẫn có chân dung', NPCS.some(p => p.cdl && p.cd && p.cd.spec), NPCS.filter(p => p.cdl).length);
    const p = NPCS.find(p => p.cdl), q = JSON.parse(TG.van()).NPCS[p.id]; y('chân dung không vào bản lưu, dựng lại y hệt', q.cd === undefined && q.cdl === p.cdl && JSON.stringify(window.NpcCD.gan(p, true)) === JSON.stringify(window.NpcCD.gan(p, true)));
    { const e = p.cdl; delete p.cd; p.cd = e; delete p.cdl; LUU.save('1'); LUU.load('1'); const r = NPCS[p.id]; y('bản lưu cũ để mã cơ duyên ở ô chân dung: nạp vào thì chuyển sang ô mới', r.cdl === e && typeof r.cd !== 'string'); }
  },
  // Dược đồng chọn làng có mối nguy tháng 6 (người dùng chốt 2026-12-24)
  dot67lang(search, a, b) {
    const M2 = require('./moi_truong'); napVao(search == null ? '?dd=1' : search, 0); const L = [], V = window.VAN.vao;
    for (let h = +a || 2; h < (+b || 8); h++) { window.VAN.vao = o => { window.VAN.ep.mn = true; delete window.VAN.ep.lang; return V(o); }; try { M2.batDau(null, h, 'duoc_dong'); } finally { window.VAN.vao = V; window.VAN.ep = null; } const N = S.nha, hop = window.MNG.hopLang(N); for (let m = 0; m < 6 && !S.mng.m1.xong; m++) { S.bac = Math.max(S.bac, 300); S.ay = null; S.dang = null; TH.thangQua(true); } L.push([h, N, hop, S.mng.m1.ket, S.mng.m1.luc, S.node === N]); }
    y('hạt nào cũng vào làng hợp, dân bỏ đi đúng tháng 6', L.length > 0 && L.every(x => x[2] && x[3] === 'bo_di' && x[4] === 5), JSON.stringify(L));
  },
  // Bước 6.9 (182 Đ4–Đ5, 184 P5a–P5b): NPC có cải mệnh và pháp bảo
  dot69(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom();
    const { CMN, PBN, TRAN, PB, CM, CTC, HTR, XH, NHO, KB, KT, GD, CN } = window, J = JSON.stringify, gan = (a, b, e) => Math.abs(a - b) < (e || 1e-6), sach = () => window.QUEN.forEach(f => f()), song = () => NPCS.filter(p => !p.vo && !p.chet), mx = G('mx');
    const T = (ten, d) => `${ten} (${['', '', 'Sơ', 'Trung', 'Cao', 'Chân'][d]})`, so = p => D.ranh.filter(n => p.nac > n).length, D = CM.CF, ma = ten => Object.values(CTC.BY).find(c => c.ten === ten).id.replace('CT-', '');
    { const L = song(), sai = L.filter(p => CMN.ds(p).length + 0 > so(p) || (so(p) && !p.cm)), kh = L.filter(p => p.pb === undefined), cam = L.filter(p => PBN.ds(p).some(e => /Thiết Thủ|Dược Hương|Ưng Nhãn|Lưu Vân/.test(e.ten))), qua = L.filter(p => PBN.ds(p).length > PBN.soO(p) || PBN.ds(p).filter(e => PB.MON[e.ten].kich).length > 1);
      y('vào ván: ai qua ranh cũng có cải mệnh, ai cũng có trường pháp bảo; không quá ô, không hai món kích, không món nghề, món ẩn', L.length && !sai.length && !kh.length && !cam.length && !qua.length, [L.length, sai.length, kh.length, cam.length, qua.length].join()); }
    sauThang(1); S.ay = null; S.dang = null; const goc = TG.chup(), ve = () => { TG.khoiPhuc(goc); sach(); S.ay = null; S.dang = null; }, thu = (n, o) => { const p = song().find(q => !q.k && !(q.bt > 0) && !XH.vital(q)) || song().find(q => !(q.bt > 0) && !XH.vital(q)); p.nac = n; p.cm = ''; p.pb = ''; p.ht = ''; p.bau = []; p.tui = {}; p.nang = 0; p.giam = 0; Object.assign(p, o || {}); return p; };
    // cải mệnh theo ranh
    { ve(); let p = thu(13, { cm: undefined }); CMN.xet(p); const a = p.cm; y('NPC nấc 13 được gán bù đúng 3 ranh', CMN.ds(p).length >= 1 && /^3/.test(a.split('.').pop()) && a.split('.').length <= 3, a); CMN.xet(p); y('… xét lại không thêm', p.cm === a); p = thu(9, { cm: undefined }); CMN.xet(p); y('nấc 9: 2 ranh', p.cm.split('.').pop()[0] === '2', p.cm); }
    // hệ số: đúng số trong dữ liệu, nhân một lần vào XH.sm
    { ve(); const p = thu(9), s0 = XH.sm(p); p.cm = '1a01t'; const s1 = XH.sm(p); p.pb = ma(T('Huyết Ngọc Bội', 3)) + '.4'; const s2 = XH.sm(p), h = TRAN.hsNpc(p); y('XH.sm nhân đúng một lần: cải mệnh thường ×1,04, thêm Huyết Ngọc Bội đỏ ×1,05', gan(s1 / s0, 1.04, 1e-5) && gan(s2 / s0, 1.04 * 1.05, 1e-5) && gan(h, 1.092, 1e-5), [s1 / s0, s2 / s0, h].join());
      p.nac = 13; y('… lên dải mới: đổi nấc thì tính lại, món thấp dải còn 0,6', gan(TRAN.hsNpc(p), 1.04 * 1.03, 1e-5), TRAN.hsNpc(p)); y('người chơi, quái giả (id −1): hệ số 1', TRAN.hsNpc(S) === 1 && TRAN.hsNpc({ id: -1, nac: 9 }) === 1);
      const kh = [{ he: 'cm', hs: 1.1, v: { khi_huyet: 0.64 } }]; y('vượt trần gấp đôi thì hệ số còn một nửa', gan(TRAN.nhanMuc(kh), 1.05), TRAN.nhanMuc(kh)); p.nac = 9; p.pb = ''; p.cm = '2b01h'; y('trong NHO.gt: bỏ hệ số Bất khuất', gan(TRAN.hsNpc(p), 1.12) && TRAN.hsNpc(p, { trongGt: 1 }) === 1); }
    // cân nhắc
    { ve(); const p = thu(8), x = (k, tag) => { p.tag_w = tag; p.tinh = Object.keys(tag); return CN.xet(p, 'cm_chon', { suc: 5, kieu: k }).loi; }; y('hiếu thắng chuộng món công, nhút nhát chuộng món giữ mình', x('cong', { hieu_thang: 1 }) > 1.5 * x('cong', {}) && x('giu', { nhat_gan: 1 }) > 1.5 * x('giu', {}) && x('cong', { nhan_tu: 1 }) < x('cong', {})); p.cm = '1a01h'; const c = CMN.ctx(p, { r: 2, ma: 'a01', bac: 1 }); y('nâng cấp: chỉ tính phần thêm', gan(c.suc, 0, 1e-6), c.suc); }
    // cứu gục trong giao đấu
    { const chay = (o, loai, b01, ht) => { let chet = 0, day = 0, n = 0; const H = ma('Hộ Mệnh Ngọc Bội'); for (let k = 0; k < 40; k++) { ve(); const L = song().filter(q => !(q.bt > 0) && !XH.vital(q)).slice(0, 2), [X, Y] = L; if (!Y) break; [X, Y].forEach(p => { p.cm = ''; p.pb = ''; p.ht = ''; p.bau = []; }); X.nac = 8; Y.nac = 7; X.tag_w = { tan_bao: 1, ta_ac: 1, dung_cam: 1 }; Y.tag_w = { dung_cam: 1 }; if (b01) Y.cm = '2b01h'; if (ht) Y.ht = H + '.2.1'; const r = NHO.gt(X, Y, { loai, nen: 'k' + k }); n++; if (r.chet === Y) chet++; day += r.log.filter(t => t.startsWith(Y.ten) && /gượng đứng dậy/.test(t)).length; if (r.log.filter(t => t.startsWith(Y.ten) && /gượng đứng dậy/.test(t)).length > (b01 ? 1 : 0) + (ht ? 1 : 0)) day = 1e9; } return { chet, day, n }; };
      const a = chay({}, 'sinh_tu'), b = chay({}, 'sinh_tu', 1), c = chay({}, 'sinh_tu', 1, 1), d = chay({}, 'danh', 1, 1); y('trận sinh tử: Bất khuất, hộ thân kích, mỗi nguồn tối đa một lần; trận dằn mặt thì không kích', a.day === 0 && b.day > 0 && b.day <= b.n && c.day > b.day && c.day <= 2 * c.n && a.chet >= b.chet && b.chet >= c.chet && d.day === 0, J([a, b, c, d]));
      ve(); const p = thu(8, { cm: '2b01h' }); p.ht = ma('Hộ Mệnh Ngọc Bội') + '.2.1'; const da = {}, x = TRAN.cuuGuc(p, da), h1 = p.ht, z = TRAN.cuuGuc(p, da), h2 = p.ht, w = TRAN.cuuGuc(p, da); y('Bất khuất trước (20 %), rồi hộ thân (hết lần thì vỡ), rồi hết', gan(x, 0.2) && h1 !== '' && z > 0 && z < 0.2 && h2 === '' && w === 0, [x, z, w].join()); }
    { let c0 = 0, c1 = 0; for (let k = 0; k < 30; k++) for (const b of [0, 1]) { ve(); const p = thu(5, { cm: b ? '2b01h' : '' }); window.DSAN.danh([p], 1e6, 1, 'k' + k); if (p.chet) b ? c1++ : c0++; } y('săn yêu thú: sắp chết thì Bất khuất cứu, chỉ bị thương', c0 >= 25 && c1 === 0, [c0, c1].join()); }
    // địch có tên
    { ve(); const p = thu(9), d = () => CHIEN.taDich({ lv: 9, kho: 'vua', ten: p.ten, seed: 7, npc: p }), a = d(); p.pb = ma(T('Huyết Ngọc Bội', 3)) + '.4'; const b = d(), c0 = CHIEN.taDich({ lv: 9, kho: 'vua', ten: p.ten, seed: 7 }); p.pb = ''; p.cm = '1a02t.2a09h.3a10t'; const c = d(); y('địch có tên đeo Huyết Ngọc Bội: khí huyết cao hơn; không có gì thì y như cũ', b.hpMax > a.hpMax && b.hpMax / a.hpMax <= 1.1201 && Math.abs(a.hpMax - c0.hpMax * (TUH.dtNpc(p).khi_huyet || 1)) <= 1.5 && Object.keys(c0.cs).every(k => k === 'ne_tranh' || Math.abs(a.cs[k] - c0.cs[k] * (TUH.dtNpc(p)[k] || 1)) < 1e-6),   /* NPC có tên được đặc tính đầy thanh, người vô danh thì không */ [a.hpMax, b.hpMax].join()); y('… cải mệnh: tấn công, Thế tối đa, kháng', c.cs.tan_cong > a.cs.tan_cong && c.theHs > 0.12 && gan(c.khangThem, 0.06), [c.theHs, c.khangThem].join()); }
    // chuyển đồ
    { ve(); const p = thu(9), KH = T('Huyết Ngọc Bội', 3), CO = T('Hổ Phách Hoàn', 3), H = ma('Hộ Mệnh Ngọc Bội'); p.pb = ma(KH) + '.3'; p.ht = H + '.1.2'; p.bau = [{ ten: CO, so: 1, nguon: 't', ngay: 1, mau: 'do' }]; p.bac = 0; S.tui = {}; S.tuiMau = {}; S.bau = []; S.ay = { npc: p.id, ls: 0, plea: 'beg' }; const th0 = S.bac; KT.giai('kt_giet');
      y('kết liễu: lấy cả món đang đeo lẫn món cất, đúng màu; vàng, đỏ vào danh sách bảo vật', p.chet && HTR.bk(KH).vang === 1 && HTR.bk(CO).do === 1 && S.tui['Hộ Mệnh Ngọc Bội'] === 1 && S.bau.length === 2 && p.pb === '' && p.ht === '' && !p.bau.length && S.bac === th0, J([S.tui, S.bau.map(b => b.mau), p.pb, p.ht]));
      sach(); LUU.save('1'); LUU.load('1'); y('… lưu, nạp: người đó vẫn không có đồ', NPCS[p.id].pb === '' && NPCS[p.id].ht === ''); }
    { ve(); const p = thu(9), H4 = Object.values(PB.MON).find(m => m.ht && m.lan >= 2).c.ten; p.ht = ma(H4) + '.2.1'; PBN.coi(p); y('lột đồ: hộ thân đã dùng một lần thì vỡ', p.ht === '' && !p.bau.length); p.ht = ma(H4) + '.2.' + PB.MON[H4].lan; PBN.coi(p); y('… chưa dùng thì còn, giữ màu', p.bau.length === 1 && p.bau[0].mau === 'tim'); }
    { ve(); const KH = T('Huyết Ngọc Bội', 3), c = song().map(p => [p, GD.than(p).filter(z => !z.q.chet && !XH.vital(z.q) && /^(Vợ|Chồng|Con)/.test(z.vai))]).find(x => x[1].length); if (c) { const p = c[0]; p.pb = ma(KH) + '.3'; p.ht = ''; p.bau = []; const nh = c[1].map(z => z.q); nh.forEach(q => { q.bau = []; q.pb = ''; q.nac = 3; }); p.chet = true; GD.thuaKe(p); const b = nh.flatMap(q => q.bau).find(PBN.la); y('thừa kế: món đang đeo sang người nhà, vẫn là vàng', b && b.ten === KH && b.mau === 'vang' && p.pb === '', J(b)); } else y('thừa kế: có người để thử', false); }
    { ve(); const p = thu(9), KH = T('Huyết Ngọc Bội', 3); p.pb = ma(T('Đoạn Cương Thạch', 3)) + '.4,' + ma(T('Thiên Lôi Châu', 3)) + '.4'; p.bau = [{ ten: KH, so: 1, nguon: 't', ngay: 1, mau: 'trang' }]; p.bac = 0; const v = KB.banNpc(p); y('túng thì bán món không đeo, không đụng món đang đeo', v > 0 && !p.bau.length && p.bac === v && PBN.ds(p).length === 2, v); }
    // món vàng bị cướp, giao nộp rồi đoạt lại vẫn là vàng
    { const KH = T('Huyết Ngọc Bội', 4), b0 = window.battle, tran = w => { window.battle = G('battle = () => ({ win: ' + w + ' })'); }, tra = () => { globalThis.__b0 = b0; G('battle = __b0'); window.battle = b0; }, dat = (nguon) => { ve(); const p = thu(9); p.node = S.node; p.tag_w = {}; p.tinh = []; S.tui = {}; S.tuiMau = {}; S.bau = []; G('themVat')(KH, 1, 'vang'); S.bau.push({ ten: KH, so: 1, nguon, ngay: 1, mau: 'vang' }); return p; };
      const tin = chu => { S.tin_tg = { t9: { id: 't9', chu, nc: S.ngay, vat: [KH], biet: {}, doat: 0 } }; }, giu = p => p.bau.find(b => b.ten === KH), L = [];   // món dải 4, NPC nấc 9 chưa đeo được nên còn trong bảo
      try {
        for (const co of [1, 0]) { const p = dat('t'); if (!co) delete S.bau[0].mau; tin('nc'); p._doat = 't9'; tran(false); S.ay = { npc: p.id, loai: 'them', ngay: S.ngay, opts: [{ id: 'danh' }], txt: '' }; AY.giai('danh'); const a = giu(p); L.push(a && a.mau === 'vang' && !S.tui[KH] && !S.bau.length && !p.tui[KH]); tin(p.id); S.ay = null; S.dang = null; p.node = S.node; tran(true); G('npcAct')(p.id, 'doat'); L.push(!giu(p) && HTR.bk(KH).vang === 1 && S.bau.length === 1 && S.bau[0].mau === 'vang'); }
        y('món vàng: NPC cướp rồi đoạt lại vẫn là vàng, kể cả khi mục bảo vật thiếu màu', L.length === 4 && L.every(Boolean), J(L));
        { const p = dat('t'); S.ay = { npc: p.id, loai: 'ket_tran_thua', bac: 1, vat: KH }; KT.giaiThua('ktt_vat'); const a = giu(p), r1 = a && a.mau === 'vang' && !S.tui[KH] && !S.bau.length && !p.tui[KH], v = KT.vatQuy(p); S.ay = { npc: p.id, loai: 'ket_tran', plea: 'pay', gia: 1, ls: 0 }; KT.giai('kt_vat'); y('… giao nộp khi thua, rồi nhận lại khi thắng: vẫn là vàng', r1 && v === KH && !giu(p) && HTR.bk(KH).vang === 1 && S.bau.length === 1, J([a, v, S.tuiMau])); }
        { const p = dat('t'); S.tui = {}; S.tuiMau = {}; S.bau = []; themVat(KH, 1, 'vang'); themVat(KH, 1, 'vang'); const n0 = S.bau.length; S.ay = { npc: p.id, loai: 'ket_tran_thua', bac: 1, vat: KH }; KT.giaiThua('ktt_vat'); y('… hai món vàng cùng tên, nộp một: danh sách bảo vật còn đúng một mục', n0 === 2 && HTR.bk(KH).vang === 1 && S.bau.length === 1, J([n0, S.bau, S.tuiMau])); }
        { const p = dat('t'), A = NPCS[p.id], B = NPCS.find(o => o !== A && !o.vo && !o.chet && !(o.bt > 0)); B.nac = 9; B.tui = {}; B.bau = [{ ten: KH, so: 1, nguon: 't', ngay: 1, mau: 'vang' }]; A.nac = 11; A.node = B.node; A.bau = []; A.pb = ''; S.tin_tg = { t8: { id: 't8', chu: B.id, vat: [KH], biet: { [A.id]: 1 }, doat: 0 } }; const cu = window.GV.cuop; window.GV.cuop = () => ({ ok: true }); let ok = null; try { for (let k = 0; k < 30 && !ok; k++) { A.bt = 0; S.tin_tg.t8.doat = 0; A.node = B.node; NHQ.ap(A, 'tranh_doat', () => 0.5); ok = A.bau.find(b => b.ten === KH); } } finally { window.GV.cuop = cu; } y('NPC đoạt của NPC: vẫn là vàng, không đếm trong túi', ok && ok.mau === 'vang' && !B.bau.length && !A.tui[KH], J([ok, B.bau])); }
        { const p = dat('t'), CD = window.CD, th0 = CD.thuong, ev = G('[...TOAN_ID.keys()][0]'); let b; try { CD.thuong = () => [{ loai: 'vat_pham', id: KH }]; tran(false); S.ay = { npc: p.id, loai: 'sv_cuop', ev, c: 1 }; window.SV.giai('danh'); b = giu(p); } finally { CD.thuong = th0; } y('kẻ chặn cướp sau cơ duyên lấy món vàng: vẫn là vàng', b && b.mau === 'vang' && !S.tui[KH] && !S.bau.length && !p.tui[KH], J(b)); }
      } finally { tra(); } }
    // thợ rèn NPC
    { ve(); const p = thu(8, { tag_w: { hieu_thang: 1 }, tinh: ['hieu_thang'], k: null }), th = song().find(q => q !== p && !(q.bt > 0)); th.node = p.node; const N = window.NGHE, mk = N.muaKhoang; N.them(th, 'ren', N.CF.nguong[5]); N.muaKhoang = () => true; const nho = CN.xet, cf = PBN.CF.xet_thang; let trans = null; try { CN.xet = function (a, id, c) { const r = nho.apply(this, arguments); return id === 'mua_pb' ? Object.assign(r, { diem: r.loi }) : r; }; PBN.CF.xet_thang = 1; NPCS.forEach(q => { if (q !== p) q.giam = S.ngay + 999; }); p.bac = 9000; const b0 = th.bac || 0, c0 = p.bac; PBN.thang(); trans = [p.pb, c0 - p.bac, (th.bac || 0) - b0]; } finally { CN.xet = nho; N.muaKhoang = mk; PBN.CF.xet_thang = cf; } y('đặt thợ rèn bậc 5: thợ nhận đúng công, món tím hoặc vàng', PBN.ds(p).length === 1 && ['tim', 'vang'].includes(PBN.ds(p)[0].mau) && trans[1] > 0 && trans[1] === trans[2], J(trans)); }
    // chọn đeo
    { ve(); const p = thu(9, { tag_w: { hieu_thang: 1 }, tinh: ['hieu_thang'] }), e = (t, m) => ({ ten: T(t, 3), mau: m }), bo = PBN.chonBo(p, [e('Thiên Lôi Châu', 'do'), e('Hộ Thể Chung', 'do'), e('Huyết Ngọc Bội', 'do'), e('Hổ Phách Hoàn', 'do')]).map(x => x.ten); y('hai ô: một món kích, hợp tính trước', bo.length === 2 && bo.includes(T('Thiên Lôi Châu', 3)) && bo.includes(T('Hổ Phách Hoàn', 3)), bo.join()); p.pb = ma(T('Huyết Ngọc Bội', 3)) + '.0'; PBN.nhan(p, T('Huyết Ngọc Bội', 3), 'vang', 't'); PBN.nhan(p, T('Hổ Phách Hoàn', 3), 'do', 't'); y('có món tốt hơn thì thay, món cũ cất vào bảo, túi đếm tên không đổi', PBN.ds(p).every(x => x.mau !== 'trang') && p.bau.length === 1 && p.bau[0].mau === 'trang' && !Object.keys(p.tui).length, J([p.pb, p.bau])); }
    // mua
    { ve(); const p = song().find(q => q.k && window.TLV.tran(q.k) >= 2 && !(q.bt > 0) && S.tgx.tl[q.k]); p.nac = 6; p.pb = ''; p.ht = ''; p.bau = []; p.diemCH = 72; p.suatKho = null; p.giam = 0; const s = S.tgx.tl[p.k]; s.bac = 1e6; s.kho = {}; const b0 = s.bac, c0 = p.diemCH; let n = 0; for (let k = 0; k < 6 && !p.pb; k++) { p.node = p.node; PBN.mua(p); n++; if (!p.pb) { S.ngay += 30; p.suatKho = null; } } y('đổi kho thế lực: có món, trừ điểm cống hiến và ngân khố', !!p.pb && p.diemCH < c0 && s.bac < b0, J([p.pb, p.diemCH, b0 - s.bac, n])); }
    { ve(); const nut = Object.keys(NODE).find(n => NODE[n].tier === 'T1' || NODE[n].tier === 'T2'), p = thu(6, { tag_w: { hieu_thang: 1, nhat_gan: 1 }, tinh: ['hieu_thang'] }); p.node = nut; p.bac = 0; PBN.mua(p); y('không đủ bạc thì không mua', p.pb === ''); let mua = 0; p.bac = 5000; for (let k = 0; k < 12 && !mua; k++) { const b = p.bac; PBN.mua(p); if (p.pb) mua = b - p.bac; S.ngay += 30; } y('mua ở tiệm: trả đúng giá, chỉ trắng hoặc xanh', mua > 0 && PBN.ds(p)[0].mau !== 'tim' && mua === window.KTE.gia('phap_bao', 2, PBN.ds(p)[0].mau), J([p.pb, mua])); }
    // lưu, nạp
    { ve(); const anh = () => J(NPCS.map(p => [p.id, p.cm, p.pb, p.ht, p.ngo])), a = anh(); LUU.save('1'); LUU.load('1'); y('nạp lại: y hệt', anh() === a); const r0 = TG.chup(); sauThang(2); const x = anh(); TG.khoiPhuc(r0); sach(); LUU.save('1'); LUU.load('1'); sauThang(2); y('lưu, nạp rồi chạy 2 tháng = chạy thẳng', anh() === x);
      TG.khoiPhuc(r0); sach(); NPCS.forEach(p => { delete p.cm; delete p.pb; delete p.ht; }); delete S.cmV; delete S.pbV; LUU.save('1'); LUU.load('1'); const b = anh(), du = song().every(p => p.pb !== undefined && (!so(p) || p.cm)); LUU.load('1'); y('bản lưu cũ: gán bù đủ, nạp hai lần y hệt', du && anh() === b); }
    // người mới sinh, mô phỏng, thẻ
    { ve(); const p = thu(9, {}); delete p.cm; delete p.pb; delete p.ht; sauThang(1); y('người mới (chưa có trường) ở nấc 9: cuối tháng có 2 ranh cải mệnh và trường pháp bảo', NPCS[p.id].chet || (NPCS[p.id].cm || '').split('.').pop()[0] === '2' && NPCS[p.id].pb !== undefined, J([NPCS[p.id].cm, NPCS[p.id].pb])); }
    { ve(); datNac(4); S.th = { tien: {}, nac: 4 }; delete S.cm; Object.keys((TUH.CF.chang.find(x => 4 <= x[0]) || [])[1]).forEach(t => { S.th.tien[t] = 100; }); S.th.mg = true; S.kn[Object.values(KN.BY).find(k => k.loai === 'tam_phap').id] = { tang: 1, td: 0 }; S.thuong = []; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.bac = 9999; const bc = TUH.binhCanh; S.th.tien[TUH.CF.quan[4].thanh] = 100; TUH.binhCanh = () => 100; let r, d, d2 = null; const m = J(S.cm || null); const g9 = window.THT.gieo; window.THT.gieo = () => 0; const bq9 = DP.beQuanPhaQuan; DP.beQuanPhaQuan = () => false; try { r = window.MP.chay('tu_luyen', { im: true }); DP.beQuanPhaQuan = bq9; window.THT.gieo = g9; d = S.mp_bao && S.mp_bao.cho; if (d && d.loai === 'cai_menh') { window.MP.tiep(0, { im: true }); d2 = S.mp_bao; } } finally { TUH.binhCanh = bc; } y('mô phỏng tới ranh: dừng hỏi cải mệnh, ván thật không đổi', d && d.loai === 'cai_menh' && d.ops.length >= 1 && J(S.cm || null) === m && S.nac === 4 && !CM.mp, J([r && r.err, d, S.mp_bao && S.mp_bao.dung])); y('… chọn xong thì dòng đời chạy tiếp, ván thật vẫn không đổi', d2 && d2.loai_dung !== 'cai_menh' && d2.loai_dung !== 'loi' && J(S.cm || null) === m, J([d2 && d2.dung, S.cm])); }
    { ve(); const p = thu(9, { cm: '1a01t.2a02h' }); p.pb = ma(T('Huyết Ngọc Bội', 3)) + '.3'; delete p.gdNc; const a = PBN.htmlThe(p); p.gdNc = 1; const b = window.TCG.htmlThay(p, x => x); y('thẻ NPC: chưa quen thì chưa rõ, giao đấu rồi thì thấy', /chưa rõ/.test(a) && b.includes(CM.ten('a02')) && b.includes('Huyết Ngọc Bội'), b.slice(0, 200)); }
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => /^(pb|tran|cm)\./.test(k)), Object.keys(window.LOI.thieu).join());
  },
  dot69tat(search, i) {
    napVao(search == null ? '?dd=1&cm=0&pb=0' : search, +i || 0); sauThang(2); const { TRAN, PBN, CMN } = window, co = NPCS.filter(p => p.cm !== undefined || p.pb !== undefined || p.ht !== undefined || p.gdNc); y('?cm=0&pb=0: không NPC nào có thêm trường, không cờ', !co.length && S.cmV === undefined && S.pbV === undefined, co.length);
    const p = NPCS.find(q => !q.vo && !q.chet && q.nac > 1), s0 = window.XH.sm(p); p.cm = '1a01q.2b01h'; p.pb = 'R103.4'; p.ht = 'R061.2.1'; y('… có sẵn trong bản lưu cũng không có tác dụng', window.XH.sm(p) === s0 && TRAN.cuuGuc(p, {}) === 0 && TRAN.cua('khi_huyet', p) === 0 && PBN.htmlThe(p) === '' && CMN.xet(p) === 0);
  },
  // Bước 6.5 P2 (184 §3.1–3.4, §3.9): ô pháp bảo, đeo / tháo, dòng bị động qua bảng trần, so sánh
  dot65b(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(1);
    const { PB, HTR, CTC, TRAN, HT, CM } = window, mx = G('mx'), gan = (a, b, e) => Math.abs(a - b) < (e || 1e-6), J = JSON.stringify, sach = () => window.QUEN.forEach(f => f());
    S.ay = null; S.dang = null; delete S.cm; const goc = TG.chup();
    const day = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); };
    const ve = n => { TG.khoiPhuc(goc); sach(); datNac(n); delete S.cm; S.buff = []; S.thuong = []; S.tac_nghen = null; S.kn_van = []; S.pv = {}; S.tui = {}; S.tuiMau = {}; S.tb = { thu_cuoi: null, nhan: null, vu_khi: null }; day(); };
    const cho = (ten, mau) => G('themVat')(ten, 1, mau), deo = (ten, mau, o) => { cho(ten, mau); S.tam = mx('tam_luc'); return PB.deo(ten, mau, o); };
    const KH = 'Huyết Ngọc Bội (Trung)', KH2 = 'Huyết Ngọc Bội (Sơ)', KH4 = 'Huyết Ngọc Bội (Cao)', HM4 = 'Ẩm Huyết Hoàn (Cao)', CO4 = 'Hổ Phách Hoàn (Cao)';
    // ô mở theo cảnh giới
    { const L = [1, 4, 5, 7, 8, 11, 12, 16, 19].map(n => { S.nac = n; return PB.soO(); }); ve(4); y('ô pháp bảo: 0 tới nấc 4, 1 từ nấc 5, 2 từ nấc 8, 3 từ nấc 12', L.join() === '0,0,1,1,2,2,3,3,3', L.join()); cho(KH2, 'do'); y('ô chưa mở, chưa đủ nấc: không đeo được, món còn trong túi', !PB.deo(KH2, 'do') && S.tui[KH2] === 1 && !PB.ds().length); y('… mở khoá có ghi ở bảng Cảnh giới', MK.BANG[2].mo_ta.some(x => /Pháp bảo 1 ô/.test(x)) && MK.BANG[3].mo_ta.some(x => /Pháp bảo 2 ô/.test(x))); }
    // K2: một món, đúng một lần, Hồ sơ và trận khớp
    { ve(8); const h0 = mx('khi_huyet'), f0 = CHIEN.taNguoiChoi({}).hpMax, tam0 = mx('tam_luc'); const ok = deo(KH, 'do'), h1 = mx('khi_huyet'), f1 = CHIEN.taNguoiChoi({}).hpMax; y('Huyết Ngọc Bội đỏ đúng dải: khí huyết +12 % ở Hồ sơ và trong trận, máu đầy vẫn đầy', ok && gan(h1 / h0, 1.12, 0.002) && gan(f1 / f0, 1.12, 0.002) && gan(S.hp, h1, 1), [h0, h1, f0, f1, S.hp].join());
      y('… tốn đúng 1 giờ tinh lực, món rời túi', gan(tam0 - S.tam, TH.chi(1), 1e-6) && !S.tui[KH], tam0 - S.tam); S.hp = Math.round(h1 / 2); const t1 = S.tam; PB.thao(0); y('tháo: về như cũ, không tốn tinh lực, món về túi đúng màu', mx('khi_huyet') === h0 && S.tam === t1 && HTR.bk(KH).do === 1); S.tam = mx('tam_luc'); PB.deo(KH, 'do'); PB.thao(0); y('… đeo rồi tháo không hồi máu', Math.abs(S.hp - h0 / 2) <= 2, S.hp + ' / ' + h0); }
    { const L = []; for (const [m, v] of [['trang', 0.072], ['xanh', 0.084], ['tim', 0.096], ['vang', 0.108], ['do', 0.12]]) { ve(8); deo(KH, m); L.push([TRAN.cua('khi_huyet'), v, TRAN.cua('khoi_thuong')]); } y('năm màu: 7,2 / 8,4 / 9,6 / 10,8 / 12 %; dòng phụ chỉ có ở vàng (3 %) và đỏ (6 %)', L.every(x => gan(x[0], x[1])) && L.map(x => x[2]).join() === '0,0,0,0.03,0.06', J(L)); }
    { ve(12); deo(KH2, 'do'); y('món dải 2 đeo ở Hoá Kình: 12 % × 0,36', gan(TRAN.cua('khi_huyet'), 0.0432, 1e-5), TRAN.cua('khi_huyet')); }
    { ve(12); const c0 = NV.chiSo().tan_cong, h0 = mx('khi_huyet'); deo(CO4, 'do'); y('Hổ Phách Hoàn đỏ: tấn công +12 %, khí huyết −5 %', gan(NV.chiSo().tan_cong / c0, 1.12, 0.002) && gan(mx('khi_huyet') / h0, 0.95, 0.002), [NV.chiSo().tan_cong / c0, mx('khi_huyet') / h0].join()); y('… bảng trần và Hồ sơ ghi được dòng trừ', /-5 %/.test(TRAN.html()) && !/\+-/.test(NV.htmlChiSo())); deo(KH4, 'do'); y('… dòng trừ không bị trần cắt, cộng thẳng với món khác', gan(TRAN.cua('khi_huyet'), 0.07), TRAN.cua('khi_huyet')); }
    // K3: nửa, trần
    { ve(12); deo(KH4, 'trang'); deo(KH4, 'do'); const a = TRAN.cua('khi_huyet'); ve(12); deo(KH4, 'do'); deo(KH4, 'trang'); y('hai món cùng dòng chính: món lớn đủ, món nhỏ một nửa, không theo thứ tự ô', gan(a, 0.156) && gan(TRAN.cua('khi_huyet'), a), a);
      ve(12); deo(KH4, 'do'); deo(KH4, 'do'); const b = TRAN.cua('khi_huyet'); cho(HM4, 'do'); const q = PB.soSanh(HM4, 'do').find(x => x.k === 'khi_huyet'), html = PB.htmlSoSanh(HM4, 'do'); PB.deo(HM4, 'do'); y('12 + 6 = 18 %; thêm 3 % thì dừng ở 20 %, bảng so sánh báo «Vượt trần, chỉ thêm 2 %»', gan(b, 0.18) && gan(TRAN.cua('khi_huyet'), 0.2) && gan(q.duoc, 0.02) && gan(q.tho, 0.03) && /Vượt trần, chỉ thêm 2 %/.test(html), J(q));
      ve(19); S.cm = { ds: [{ r: 4, ma: 'a01', bac: 2 }, { r: 5, ma: 'r5a', bac: 1 }], cho: [], qua: {} }; const c = TRAN.tinh('khi_huyet'); deo('Huyết Ngọc Bội (Chân)', 'do'); deo('Huyết Ngọc Bội (Chân)', 'do'); deo('Ẩm Huyết Hoàn (Chân)', 'do'); const d = TRAN.tinh('khi_huyet'); y('cộng với cải mệnh: 32 + 20 = 52 %, dừng ở trần chung 45 %', gan(c.tong, 0.32) && gan(d.tong, 0.45) && gan(d.he.pb.duoc, 0.2), J(d)); delete S.cm; }
    // K4: món kích
    { const A = 'Phản Chấn Kính (Cao)', B = 'Hộ Thể Chung (Cao)'; ve(12); deo(KH4, 'do'); deo(A, 'do'); cho(B, 'do'); const h = PB.htmlSoSanh(B, 'do', 0); S.tam = mx('tam_luc'); PB.deo(B, 'do', 0); y('chỉ một món kích: đeo món kích khác thì thay món cũ dù chọn ô khác, có báo trước', PB.ds().map(e => e.ten).join() === [KH4, B].join() && S.tui[A] === 1 && h.includes('sẽ thay ' + A), PB.ds().map(e => e.ten).join()); y('… dòng chính nhỏ của món kích có tác dụng, phần kích ghi rõ chưa có', gan(TRAN.cua('phong_ngu'), 0.05) && /chưa có tác dụng/.test(h)); }
    { ve(8); cho(KH, 'do'); S.tam = TH.chi(1) - 0.1; y('thiếu tinh lực: không đeo được', !PB.deo(KH, 'do') && S.tui[KH] === 1); }
    { ve(8); S.tb.pb = [null]; deo(KH, 'do'); deo(KH, 'xanh'); cho(KH, 'vang'); S.tam = mx('tam_luc'); PB.deo(KH, 'vang', 1); y('đủ ô thì thay ô đã chọn, món cũ về túi', S.tb.pb.map(e => e.mau).join() === 'do,vang' && HTR.bk(KH).xanh === 1); }
    { ve(8); deo(KH, 'do'); S.nac = 5; y('tụt cảnh giới: ô thừa không làm hỏng gì', PB.soO() === 1 && /mở ở/.test(PB.htmlO())); }
    // chỉ số trong trận
    { const danh = f => { const d = CHIEN.taDich({ lv: S.nac, kho: 'vua', ten: 'mẫu', seed: 5 }); let h = 1; return CHIEN.danhThuan(f, d, { rnd: () => { h = (h * 16807) % 2147483647; return h / 2147483647; } }); }, L = [];
      for (const [ten, k, v] of [['Đoạn Cương Thạch (Cao)', 'chuan', 0.06], ['Định Thế Bội (Cao)', 'theDau', 0.09], ['Tụ Linh Bình (Cao)', 'hoiNcThem', 0.11], ['Tĩnh Tâm Ngọc (Cao)', 'khangThem', 0.04], ['Phản Chấn Kính (Cao)', 'theHs', 0.04]]) { ve(12); const a = CHIEN.taNguoiChoi({})[k] || 0; deo(ten, 'do'); L.push([ten, +(CHIEN.taNguoiChoi({})[k] - a).toFixed(4), v]); } y('sát thương bỏ phòng ngự, Thế đầu trận, hồi nội lực, chống hiệu ứng, Thế tối đa vào đấu thủ đúng số', L.every(x => gan(x[1], x[2])), J(L));
      ve(12); const r0 = J(danh(CHIEN.taNguoiChoi({})).nhip), n0 = danh(CHIEN.taNguoiChoi({})).nhip; deo('Đoạn Cương Thạch (Cao)', 'do'); const n1 = danh(CHIEN.taNguoiChoi({})).nhip, d = n => (n.find(x => x.dmg > 0) || {}).dmg; y('… có tác dụng thật trong trận, không ra số hỏng', J(n1) !== r0 && n1.every(x => x.dmg == null || isFinite(x.dmg)), d(n0) + ' → ' + d(n1));
      ve(12); const e0 = NV.chiSo(); deo(HM4, 'do'); const e1 = NV.chiSo(); y('hút máu +3 điểm', gan(e1.hut_mau - e0.hut_mau, 0.03)); }
    // nhóm Đời
    { const cR = Object.values(CTC.BY).find(c => c.nghe === 'ren' && c.dai === 1), cD = Object.values(CTC.BY).find(c => c.nghe === 'dan' && c.dai === 1), thu = (ten, doc) => { ve(12); S.tc.ren_duc = cR.tu_chat_nghe_toi_thieu; S.tc.dan = cD.tu_chat_nghe_toi_thieu; const a = doc(); deo(ten, 'do'); return doc() - a; }, kid = Object.values(KN.BY).find(k => k.loai === 'tam_phap').id;
      const a = thu('Thiết Thủ Ấn (Cao)', () => CTC.pThanh(cR)), b = thu('Dược Hương Nang (Cao)', () => CTC.pThanh(cD)); ve(12); const h0 = HT.tocHoc(kid); deo('Minh Tâm Châu (Cao)', 'do'); const c = HT.tocHoc(kid) / h0; const g = thu('Hồi Xuân Ngọc (Cao)', () => { S.thuong = [{ bac: 'trong_thuong', het: S.ngay + 30 }]; const v = window.TT.gioTu(); S.thuong = []; return v; }); y('nhóm Đời: rèn +6, luyện đan +6 điểm %, lĩnh hội +9 %, khỏi thương nhanh hơn', gan(a, 0.06) && gan(b, 0.06) && gan(c, 1.09, 0.001) && g < 0, [a, b, c, g].join()); }
    // hộ thân
    { const B = 'Hộ Mệnh Ngọc Bội'; ve(8); y('ô hộ thân không hiện khi chưa có món', !/Hộ thân/.test(PB.htmlO())); deo(B, 'tim'); y('đeo hộ thân: ô riêng, đủ lần dùng, không cộng chỉ số, ghi rõ chưa có tác dụng', S.tb.ht.con === 2 && !PB.ds().length && !TRAN.cua('khi_huyet') && /●●/.test(PB.htmlO()) && /Chưa có tác dụng/.test(PB.htmlTran())); S.tb.ht.con = 1; y('… dùng một lần rồi: không tháo về túi được', !PB.thao('ht') && S.tb.ht && !S.tui[B]); deo(B, 'do'); y('… thay món khác thì món cũ vỡ', S.tb.ht.mau === 'do' && S.tb.ht.con === 2 && !S.tui[B]); }
    // công thức: món chờ hệ trận mới thì ẩn
    { const an = Object.values(CTC.BY).filter(CTC.an).map(c => c.ten.replace(/ \(.*/, '')); y('ẩn công thức: Ưng Nhãn Châu, Lưu Vân Đai và 5 món hộ thân; còn lại đều rèn được', new Set(an).size === 7 && an.includes('Ưng Nhãn Châu') && an.includes('Lưu Vân Đai') && an.length === 13, [...new Set(an)].join()); }
    // giao diện, lưu
    { ve(8); cho(KH, 'vang'); y('túi: món có nút Xem, có hai ô mở và một ô khoá', /data-pb-xem="Huyết Ngọc Bội \(Trung\)"/.test(HTR.htmlTui()) && (HTR.htmlTb().match(/mở ở/g) || []).length === 1); const h = PB.htmlSoSanh(KH, 'vang'); y('bảng so sánh: hai cột, số trước → sau, nút đeo ghi tinh lực', /Đang đeo/.test(h) && /0 % → 10,8 %/.test(h) && /data-pb-deo/.test(h), h.slice(-200)); PB.deo(KH, 'vang'); y('chuẩn bị trận: kê món đang đeo', PB.htmlTran().includes(KH));
      const hp = mx('khi_huyet'); LUU.save('1'); PB.thao(0); LUU.load('1'); y('lưu, nạp: món còn đeo, chỉ số như cũ', S.tb.pb[0].ten === KH && mx('khi_huyet') === hp); delete S.tb.pb; delete S.tb.ht; LUU.save('1'); LUU.load('1'); y('bản lưu cũ chưa có ô: nạp không lỗi, ô trống', !PB.ds().length && /Pháp bảo 1/.test(HTR.htmlTb())); }
    { ve(8); deo(KH, 'do'); const m = J(S.tb); TG.ngam = true; let s; try { s = TG.chup(); PB.thao(0); TG.khoiPhuc(s); } finally { TG.ngam = false; } y('chụp, khôi phục thế giới: ô đeo giữ nguyên', J(S.tb) === m); sauThang(2); y('… chạy 2 tháng với món đang đeo: không lỗi', PB.ds().length === 1); }
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => /^(pb|tran)\./.test(k)), Object.keys(window.LOI.thieu).join());
  },
  dot65tat(search, i) {
    napVao(search == null ? '?dd=1&pb=0' : search, +i || 0); const mx = G('mx'), PB = window.PB; datNac(8); const a = mx('khi_huyet'); S.tb.pb = [{ ten: 'Huyết Ngọc Bội (Trung)', mau: 'do' }]; y('?pb=0: món có sẵn trong bản lưu không có tác dụng, không có ô, không bán công thức món mới', mx('khi_huyet') === a && PB.soO() === 0 && !/Pháp bảo/.test(HTR.htmlTb()) && Object.values(CTC.BY).filter(c => c.pb).every(CTC.an)); sauThang(1); y('… chạy 1 tháng', true);
  },
  // Bước 6.10 (184 §3.8, K11): nguồn pháp bảo cho người chơi
  dot610(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(1);
    const { NPB, PB, HTR, CTC, TLV, TLC, NGHE, BC, TL, KTE } = window, mx = G('mx'), J = JSON.stringify, C = NPB.CF; S.ay = null; S.dang = null;
    const goc = TG.chup(), sach = () => window.QUEN.forEach(f => f()), NL = {}; DATA_HE.nguyen_lieu.forEach(n => { NL[n.id] = n.ten; });
    const ve = n => { TG.khoiPhuc(goc); sach(); datNac(n || 8); S.tui = {}; S.tuiMau = {}; S.bau = []; S.tb = { thu_cuoi: null, nhan: null, vu_khi: null }; S.bac = 1e6; S.tam = mx('tam_luc'); delete S.npb; S.dd = 'hub'; S.ay = null; S.dang = null; };
    const cho = (ten, mau) => G('themVat')(ten, 1, mau), bau = () => (S.bau || []).map(b => b.ten + '/' + b.mau).sort().join(), ngam = L => L.some(x => CTC.an(CTC.SP[x.ten])), HIEM = ['vang', 'do'];
    const KH = 'Huyết Ngọc Bội (Trung)', KC = 'Huyết Ngọc Bội (Cao)', noiRen = []; Object.keys(NODE).forEach(n => ((DATA.dia_diem[n] || {}).dia_diem || []).forEach(d => { S.node = n; S.dd = d.id; if (NPB.hangTiem(d).length) noiRen.push([n, d]); }));
    const r4 = noiRen.find(x => NODE[x[0]].tier === 'T4') || noiRen[0], toi = r => { S.node = r[0]; S.dd = r[1].id; };
    // tiệm rèn
    { ve(); toi(r4); const L = NPB.hangTiem(r4[1]); y('tiệm rèn khu ' + NODE[r4[0]].tier + ': có món bị động và món kích', L.some(x => PB.cua(x.ten).kich) && L.some(x => !PB.cua(x.ten).kich), J(L));
      const xau = []; let so = 0; for (let m = 0; m < 12; m++) { S.ngay += 30; noiRen.forEach(r => { toi(r); const l = NPB.hangTiem(r[1]); so += l.length; if (ngam(l)) xau.push('ẩn'); l.forEach(x => { if (!['trang', 'xanh'].includes(x.mau) || PB.cua(x.ten).dai !== 2 || x.gia !== CTC.gia(x.ten, x.mau)) xau.push(J(x)); }); }); } y('mọi tiệm, 12 tháng: chỉ dải 2, trắng / xanh, giá theo bảng chung, không món ẩn', so > 0 && !xau.length, noiRen.length + ' tiệm, ' + so + ' món ' + xau.slice(0, 3).join());
      const tbc = []; Object.keys(NODE).forEach(n => ((DATA.dia_diem[n] || {}).dia_diem || []).forEach(d => { if (/tran_bao/.test(d.id)) { S.node = n; S.dd = d.id; if (NPB.hangTiem(d).length || HTR.hang().some(x => PB.cua(x.ten))) tbc.push(n); } })); y('Trân Bảo Các không bán pháp bảo', !tbc.length, tbc.join());
      const ct = []; Object.keys(NODE).forEach(n => ((DATA.dia_diem[n] || {}).dia_diem || []).forEach(d => { S.node = n; CTC.hangCT(d).forEach(c => { if (c.dai > 2) ct.push(c.ten); }); })); y('công thức dải 3 trở lên không mua được ở chợ', !ct.length, ct.join()); }
    { const r = noiRen.find(x => { ve(12); toi(x); return !KTE.chan(x[1]) && !KTE.ddCH(x[1]); }); ve(12); toi(r); const L = NPB.hangTiem(r[1]), x = L[0], b0 = S.bac; const v0 = TG.chup(); G('rnd')(); G('rnd')(); const L2 = NPB.hangTiem(r[1]); y('rút số ngẫu nhiên khác trước: hàng không đổi', J(L) === J(L2)); const truoc = R.v; const ok = NPB.muaTiem(x.ten, x.mau); y('mua: trừ đúng giá, món vào túi đúng màu, hết món đó trong tháng, không rút dãy chung', ok && b0 - S.bac === x.gia && HTR.bk(x.ten)[x.mau] === 1 && !NPB.hangTiem(r[1]).some(z => z.ten === x.ten) && !NPB.muaTiem(x.ten, x.mau) && R.v === truoc, J(x)); S.ngay += 30; y('… sang tháng đổi hàng', J(NPB.hangTiem(r[1])) !== J(L)); TG.khoiPhuc(v0); S.bac = 1; const y1 = NPB.hangTiem(r[1])[0]; y('… thiếu bạc: không mua được, không mất gì', !NPB.muaTiem(y1.ten, y1.mau) && S.bac === 1 && !Object.keys(S.tui).length); S.bac = 1e6; for (let k = 0; k < 40 && HTR.cho(KH, 'trang') > 0; k++) cho(KH, 'trang'); const b1 = S.bac; y('… túi đầy: không mua được, không mất bạc', !NPB.muaTiem(y1.ten, y1.mau) && S.bac === b1); }
    // kho thế lực
    { const ks = Object.keys(DATA.thu_the_luc).filter(k => S.tgx.tl[k]), xau = [], mauT = {}; let so = 0; ve(12); for (const k of ks) { S.thanh_vien = { [k]: true }; for (let m = 0; m < 4; m++) { S.ngay += 30; const l = NPB.hangKho(k), tg = DATA.thu_the_luc[k].tang; so += l.length; if (!l.length || ngam(l)) xau.push(k); l.forEach(x => { (mauT[tg] = mauT[tg] || new Set()).add(x.mau); if (x.dai > TLV.tran(k) || x.mau === 'do' || (x.dai >= 4 && x.con > 0 && !(((S.tgx.tl[k].kho || {})[4] || 0) >= x.bac))) xau.push(k + J(x)); }); } } y('kho mọi thế lực: có hàng, đúng dải theo tầng, không màu đỏ, không món ẩn; dải 4 chỉ khi kho có thật', so > 0 && !xau.length, so + ' ' + xau.slice(0, 3).join()); y('… màu theo tầng thế lực', J(Object.keys(mauT).sort().map(k => [k, [...mauT[k]].sort()])).length > 0 && [...(mauT.C4 || [])].every(m => m === 'trang' || m === 'xanh'), J(Object.keys(mauT).sort().map(k => [k, [...mauT[k]]])));
      const k = ks.find(k => ['C3', 'C2'].includes(DATA.thu_the_luc[k].tang)) || ks[0]; ve(12); S.thanh_vien = { [k]: true }; TLC.st(k); S.tgx.tl[k].bac = 1e7; S.ch[k] = 0; let L = NPB.hangKho(); const x = L.find(z => z.con > 0); y('kho: thiếu cống hiến thì không đổi được', !!x && !NPB.doiKho(x.ten, x.mau) && !S.tui[x.ten]); S.ch[k] = 1000; const s0 = TLV.suat(k); const ok = NPB.doiKho(x.ten, x.mau); y('kho: đổi được, trừ đúng cống hiến, tốn một suất, món đó hết', ok && S.ch[k] === 1000 - x.gia && TLV.suat(k) === s0 - 1 && HTR.bk(x.ten)[x.mau] === 1 && !NPB.doiKho(x.ten, x.mau) && NPB.hangKho().find(z => z.ten === x.ten).con === 0, J([x, s0])); let n = 1; NPB.hangKho().forEach(z => { if (NPB.doiKho(z.ten, z.mau)) n++; }); y('… một tháng không quá số suất', n <= s0, n + ' / ' + s0); const c1 = NPB.hangKho().every(z => !z.con) || n < s0; S.ngay += 30; y('… tháng sau có suất mới', c1 && NPB.hangKho().some(z => z.con > 0)); S.thanh_vien = {}; y('… không ở thế lực nào: không có kho', !NPB.hangKho().length && !NPB.doiKho(x.ten, x.mau)); }
    // công thức ở thế lực
    { ve(12); const giu = PB.D.giu, k = Object.keys(DATA.thu_the_luc).find(k => { S.thanh_vien = { [k]: true }; return NPB.hangCT(k).some(x => x.dai === 3) && NPB.hangCT(k).some(x => x.dai === 4); }); S.thanh_vien = { [k]: true }; const st = TLC.st(k); S.ch[k] = 1000; const c3 = NPB.hangCT(k).find(x => x.dai === 3); st.cap = 7; y('công thức dải 3+: thế lực có giữ, chức thấp nhất chưa được học', !!c3 && !c3.du && !NPB.doiCT(c3.id)); st.cap = 6; const ok = NPB.doiCT(c3.id); y('… đủ chức vị: học được, trừ cống hiến, không học hai lần', ok && S.ct[c3.id] && S.ch[k] === 1000 - c3.gia && !NPB.doiCT(c3.id), k + ' ' + J(c3)); y('… dải 4 cần chức cao hơn', NPB.hangCT(k).filter(x => x.dai === 4).every(x => !x.du)); y('… bảng giữ công thức chỉ gồm món dải 3+ có thật', Object.keys(giu).every(id => CTC.BY[id] && CTC.BY[id].dai >= 3), Object.keys(giu).length); }
    // thuê thợ
    { const thu = (bac, ten) => { const p = NPCS.find(q => !q.vo && !q.chet && !(q.bt > 0) && G('thaiDo')(q) !== 'thu_dich'); NPCS.forEach(q => { if (q !== p && q.node === p.node) (q.ng = q.ng || {}).ren = 0; }); (p.ng = p.ng || {}).ren = NGHE.CF.nguong[bac]; S.node = p.node; const c = CTC.SP[ten]; G('themVat')(NL[c.nguyen_lieu_chinh], CTC.canChinh(c), 'xanh'); c.nguyen_lieu_phu.forEach(z => G('themVat')(NL[z], CTC.canPhu(c, z))); return p; };
      ve(); let p = thu(3, KH); const b0 = S.bac, pb0 = p.bac || 0, r0 = R.v, sau = TG.chup(); const ok = NPB.thue(KH), m1 = Object.keys(HTR.bk(KH))[0]; y('thuê thợ bậc 3 rèn món dải 3: ra trắng / xanh, trả công cho thợ, hết nguyên liệu, không rút dãy chung', ok && ['trang', 'xanh'].includes(m1) && b0 - S.bac === (p.bac || 0) - pb0 && b0 > S.bac && Object.keys(S.tui).join() === KH && R.v === r0, m1 + ' ' + (b0 - S.bac)); TG.khoiPhuc(sau); sach(); for (let j = 0; j < 7; j++) G('rnd')(); NPB.thue(KH); y('… nạp lại, làm việc khác rồi thuê: vẫn ra màu ấy', Object.keys(HTR.bk(KH))[0] === m1); y('… thiếu nguyên liệu: không nhận', !NPB.thue(KH));
      ve(); thu(3, KC); y('… thợ bậc 3 không rèn được món dải 4', !NPB.thue(KC) && !S.tui[KC]); ve(); p = thu(5, 'Ưng Nhãn Châu (Trung)'); y('… món chờ hệ trận mới: không ai nhận', !NPB.thue('Ưng Nhãn Châu (Trung)') && !NPB.thue('Hộ Mệnh Ngọc Bội'));
      const d = {}; for (const b of [3, 4, 5]) for (let j = 0; j < 40; j++) { ve(); thu(b, KH); S.ngay += 30 * j; if (NPB.thue(KH)) { const m = Object.keys(HTR.bk(KH))[0]; (d[b] = d[b] || {})[m] = (d[b][m] || 0) + 1; } } y('màu theo bậc thợ: 3 trắng–xanh, 4 xanh–tím, 5 tím–vàng', J([3, 4, 5].map(b => Object.keys(d[b] || {}).sort())) === J([['trang', 'xanh'], ['tim', 'xanh'], ['tim', 'vang']]), J(d)); y('… bán lại cho tiệm không lời', NPB.MON.every(c => [3, 4, 5].every(b => NPB.phiThue(c, b) >= Math.round(CTC.gia(c.ten, NPB.mauTho(b)[1]) * KTE.CF.thuMua)))); ve(); let n = 0; for (let j = 0; j < 4; j++) { thu(4, KH); if (NPB.thue(KH)) n++; } y('… mỗi thợ nhận tối đa hai món một tháng', n === C.tho.don_thang, n); }
    // đấu giá
    { ve(); const mau = new Set(), dai = new Set(), xau = []; let th = 0, tua = 0; for (let m = 0; m < 60; m++) { S.ngay += 30; const L = NPB.daugia(); if (L.length !== C.dau_gia.mon || ngam(L) || new Set(L.map(x => x.ten)).size !== L.length) xau.push(m); L.forEach(x => { mau.add(x.mau); dai.add(x.dai); }); } y('đấu giá: 60 phiên chỉ có vàng, đỏ, không món ẩn', !xau.length && [...mau].sort().join() === 'do,vang', [...mau].join() + ' dải ' + [...dai].sort().join()); const g = NPB.daugia().map(x => [CTC.gia(x.ten, 'vang'), CTC.gia(x.ten, 'do')]); y('… đỏ đắt hơn vàng', g.every(x => x[1] > x[0]), J(g[0]));
      for (let m = 0; m < 12; m++) { ve(); S.ngay += 30 * m; S.bac = 1e6; const x = NPB.daugia()[0], g1 = Math.round(x.gia * (m % 2 ? 1 : 2)); if (!NPB.raGia(0, g1) || S.bac !== 1e6 - g1 || NPB.raGia(0, g1)) xau.push('ra ' + m); S.ngay += 30; NPB.chot(); if (HTR.bk(x.ten)[x.mau]) { th++; if (!(S.bac < 1e6 && S.bac >= 1e6 - g1) || bau() !== x.ten + '/' + x.mau) xau.push('thắng ' + m + bau()); } else { tua++; if (S.bac !== 1e6) xau.push('thua ' + m); } } y('… ra giá giữ bạc; thắng trả không quá giá đã ra và vào S.bau, thua nhận lại đủ', !xau.length && th >= 6 && tua > 0, 'thắng ' + th + ', thua ' + tua + ' ' + xau.join()); ve(); const x = NPB.daugia()[0]; y('… dưới giá khởi thì không nhận', !NPB.raGia(0, x.khoi - 1)); NPB.raGia(0, x.gia * 2); S.bac = 1000; while (HTR.cho(KH, 'trang') > 0) cho(KH, 'trang'); sauThang(1); y('… túi đầy lúc chốt: nhà đấu giá giữ hộ, dọn túi rồi nhận được', S.npb.gui.length === 1 && (delete S.tui[KH], NPB.nhanGui(), HTR.bk(x.ten)[x.mau] === 1)); }
    // bí cảnh, cơ duyên
    { ve(); const kq = { 1: [], 2: [] }; for (const tg of [1, 2]) for (let j = 0; j < 400; j++) { S.tui = {}; S.tuiMau = {}; S.bau = []; const x = NPB.rotBiCanh({ id: 'thu' + j, ten: 'thử' }, tg); if (x) kq[tg].push(x); } const L = kq[1].concat(kq[2]); y('bí cảnh: chỉ rớt vàng, đỏ dải 4–5, không món ẩn; di tích dễ hơn vùng sâu', L.length > 0 && !ngam(L) && L.every(x => HIEM.includes(x.mau) && PB.cua(x.ten).dai >= 4) && kq[2].length > kq[1].length && L.some(x => PB.cua(x.ten).dai === 5) && L.some(x => x.mau === 'do'), kq[1].length + ' / ' + kq[2].length + ' trên 400');
      const thuBc = win => { ve(10); BC.dam(); const b = BC.ds()[0]; b.trong = ['nc']; S.bc_trong = b.id; S.node = b.node; const d = DATA.dia_diem[b.node].dia_diem.find(z => z.bc === b.id && z.tang === 2), p0 = C.bi_canh.p, b0 = window.battle; C.bi_canh.p = [1, 1, 1]; window.battle = () => ({ win }); try { S.dd = d.id; DD_ACT.find(a => a.k === 'bc_tham').run(d); } finally { C.bi_canh.p = p0; window.battle = b0; } return b; };
      let b = thuBc(true); y('thám hiểm thắng thật: món vào túi và vào S.bau', b.npb && HTR.bk(b.npb.ten)[b.npb.mau] === 1 && S.bau.some(z => z.ten === b.npb.ten && z.mau === b.npb.mau), J(b.npb)); { const x = b.npb; S.nac = 19; S.tam = mx('tam_luc'); PB.deo(x.ten, x.mau); const deo = PB.ds().length; b.trong = []; BC.ket(b); y('… kẹt trong bí cảnh: mất món ấy dù đang đeo', deo === 1 && !PB.ds().length && !S.tui[x.ten] && !S.bau.some(z => PB.cua(z.ten))); } b = thuBc(false); y('… thua thì không có', !b.npb);
      ve(); let n = 0; for (let j = 0; j < 300; j++) { S.tui = {}; S.tuiMau = {}; S.bau = []; const x = NPB.rotCoDuyen({ id: 'ev' + j }); if (x) { n++; if (ngam([x]) || PB.cua(x.ten).dai !== 4) n = -999; } } y('cơ duyên quý: khoảng một phần năm có món dải 4', n > 30 && n < 90, n + ' / 300'); }
    // S.bau
    { ve(12); cho(KC, 'tim'); y('món tím trở xuống không vào S.bau', !bau()); cho(KC, 'trang'); const t0 = Object.keys(S.tin_tg || {}).length; cho(KC, 'vang'); const tin = Object.values(S.tin_tg).filter(x => x.chu === 'nc' && (x.vat || []).includes(KC)); y('món vàng: vào S.bau, có tin lan «ai giữ», người chơi đã biết tin của mình', bau() === KC + '/vang' && tin.length === 1 && tin[0].nc != null && Object.keys(S.tin_tg).length === t0 + 1, tin[0] && tin[0].t); PB.deo(KC, 'vang'); y('đeo vào: hết mục S.bau', !bau() && PB.ds().length === 1); PB.thao(0); y('tháo ra: có lại đúng một mục, không ra tin mới', bau() === KC + '/vang' && Object.keys(S.tin_tg).length === t0 + 1); cho(KC, 'do'); PB.deo(KC, 'do'); PB.deo(KC, 'vang', 0); y('thay món: món cũ về túi thì vào lại, món đeo thì ra', bau() === KC + '/do', bau()); const b0 = S.bac; CTC.ban(KC, 'do'); y('bán đi: hết mục; đỏ bán được giá hơn vàng', !bau() && S.bac - b0 > CTC.gia(KC, 'vang') * KTE.CF.thuMua, S.bac - b0); PB.thao(0); G('themVat')(KC, -1); y('bị lấy mà nơi lấy không ghi màu: mất món vàng chứ không phải món trắng', !bau() && HTR.bk(KC).trang === 1 && !HTR.bk(KC).vang, J(HTR.bk(KC))); S.bau.push({ ten: KC, mau: 'vang', so: 1, ngay: S.ngay }); cho(KH, 'do'); delete S.tui[KH]; sauThang(1); y('sang tháng: tự gỡ mục sai do nơi khác để lại', !(S.bau || []).some(z => PB.cua(z.ten)), bau()); }
    // giao diện, lưu
    { ve(12); toi(r4); const a = k => DD_ACT.find(z => z.k === k); y('ba việc mới có tên, tiệm rèn hiện nút mua', ['mua_pb', 'thue_pb', 'dg_pb'].every(k => a(k).label && !/^npb/.test(a(k).label)) && a('mua_pb').ok(r4[1])); const L = [NPB.bangTiem(r4[1]), NPB.bangTho(), NPB.bangDg()]; y('ba bảng dựng được, có chữ', L.every(b => b.tit && b.mo) && L[0].ds.length > 0 && L[2].ds.length > 0, L.map(b => b.ds.length).join()); const k = Object.keys(S.tgx.tl)[0]; S.thanh_vien = { [k]: true }; TLC.st(k); NPB.moKho(k); y('ngăn kho dựng được', window.HDC.bang.ds.length > 0 && window.HDC.bang.tit.includes(FACT(k)), window.HDC.bang.tit);
      cho(KC, 'vang'); NPB.raGia(0, NPB.daugia()[0].khoi); const s0 = J([S.npb, S.bau, NPB.daugia(), NPB.hangTiem(r4[1]), NPB.hangKho(k)]); LUU.save('1'); S.npb = null; S.bau = []; LUU.load('1'); y('lưu, nạp: phiên đấu giá, hàng, S.bau như cũ', J([S.npb, S.bau, NPB.daugia(), NPB.hangTiem(r4[1]), NPB.hangKho(k)]) === s0); sauThang(3); y('… chạy 3 tháng', true); }
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => /^(npb|pb)\./.test(k)), Object.keys(window.LOI.thieu).join());
  },
  dot610tat(search, i) {
    napVao(search == null ? '?dd=1&pb=0' : search, +i || 0); const N = window.NPB; sauThang(1); S.thanh_vien = { [Object.keys(S.tgx.tl)[0]]: true }; const L = []; Object.keys(NODE).forEach(n => ((DATA.dia_diem[n] || {}).dia_diem || []).forEach(d => { S.node = n; S.dd = d.id; L.push(...N.hangTiem(d)); }));
    y('?pb=0: không nơi nào có pháp bảo, không có việc mới', !L.length && !N.hangKho().length && !N.hangCT().length && !N.daugia().length && !N.thue('Huyết Ngọc Bội (Sơ)') && !N.muaTiem('Huyết Ngọc Bội (Sơ)', 'trang') && !N.raGia(0, 9999) && !DD_ACT.some(a => ['mua_pb', 'thue_pb'].includes(a.k)) && !window.DG_MAN.ds().some(x => x.loai === 'pb'));   // dg_pb ở lại: sàn chung còn vật bình cảnh, vật quý (200 §19)
    S.npb = { gui: [{ ten: 'Huyết Ngọc Bội (Sơ)', mau: 'trang' }] }; window.DG_MAN.mo(); y('… bản lưu còn món chờ nhận: sàn không hiện nút nhận', !/data-dg="nhan"/.test(document.body.children[document.body.children.length - 1].innerHTML)); delete S.npb;
    G('themVat')('Huyết Ngọc Bội (Cao)', 1, 'vang'); y('… món vàng không vào S.bau, giá đỏ như trước', !(S.bau || []).length && window.CTC.gia('Huyết Ngọc Bội (Cao)', 'do') === window.CTC.gia('Huyết Ngọc Bội (Cao)', 'trang')); sauThang(1); y('… chạy thêm 1 tháng', !S.npb);
  },
  // Bước 6.3 (185 T0–T1): độ chắc chung, Tự vận, phá quan hai bước
  dot63(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); y('mở Đạo tu trước khi sang tháng đầu: ngộ tính vẫn 47, không bị chia ba', TUH.ngo() === 47, S.ngo); sauThang(1);
    const THT = window.THT, mx = G('mx'), sach = () => window.QUEN.forEach(f => f()), gan = (a, b) => Math.abs(a - b) < 1e-9, thanh = n => Object.keys((TUH.CF.chang.find(x => n <= x[0]) || [])[1]);
    G('(() => { const o = log; globalThis.__ghiLog = []; log = function (t, c) { globalThis.__ghiLog.push(String(t)); return o.apply(this, arguments); }; })()');
    S.ay = null; S.dang = null; const goc = TG.chup(), tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap');
    const vao = (n, pt) => { TG.khoiPhuc(goc); sach(); datNac(n); S.th = { tien: {}, nac: n }; delete S.tht; S.dp.trai = 0; S.thuong = []; S.tac_nghen = null; S.bac = 800; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.ngoTH = true; S.ngo = 47; S.kn[tp.id] = { tang: tp.so_tang || 1, td: 0 }; DP.danCo().forEach(x => { delete S.tui[x.ten]; }); thanh(n).forEach(t => { S.th.tien[t] = pt; }); THT.dong(); globalThis.__ghiLog.length = 0; };
    const dan = () => { const v = (DP.dk().vat_pham_ho_tro || []).map(id => DATA_HE.vat_pham_tien_trinh.find(x => x.id === id)).find(Boolean); S.tui[v.ten] = 2; return v.ten; }, tat0 = DP.loTin; DP.loTin = () => false;
    // độ chắc
    vao(3, 50); { const k0 = THT.k(S, 'ng'); S.thuong = [{ bac: 'bi_thuong', het: S.ngay + 30 }]; const k1 = THT.k(S, 'ng'); S.thuong = []; S.tht = { hong: { ng3: 1 } }; const k2 = THT.k(S, 'ng'); S.tht.hong.ng3 = 4; const k3 = THT.k(S, 'ng'); S.tht = null; const k4 = THT.k(S, 'ng', { dan: true });
      y('độ chắc ngộ 47: thường 0,69; bị thương 0,59; hỏng 1 lần 0,74; hỏng 4 lần 0,84 (trần); dùng đan 0,79', gan(k0, 0.688) && gan(k1, 0.588) && gan(k2, 0.738) && gan(k3, 0.838) && gan(k4, 0.788), [k0, k1, k2, k3, k4].map(x => x.toFixed(3)).join(' '));
      const p = { nac: 3, ngo: 47, bt: 0, thn: {} }, a = THT.k(p, 'ng'); p.bt = 5; const b = THT.k(p, 'ng'); p.bt = 0; THT.ghi(p, 'ng', false); const c = THT.k(p, 'ng'); THT.ghi(p, 'ng', true); y('NPC cùng ngộ, cùng cảnh: đúng những con số ấy; qua thì xoá sổ hỏng', gan(a, k0) && gan(b, k1) && gan(c, k2) && !p.thn.hong); }
    // không còn nút Đạt miễn phí
    { const L = []; for (const n of [2, 4, 7, 11, 15, 18, 19]) { vao(n, 50); const h = TUH.html(); if (/data-mg|data-pq/.test(h) || !/data-tht="ng"/.test(h)) L.push(n); } vao(4, 100); S.th.mg = true; S.th.tien[TUH.CF.quan[4].thanh] = 100; const h = TUH.html(); y('Đạo tu: có nút «Vượt ngưỡng», «Phá quan», không còn nút Đạt / Hỏng', !L.length && !/data-mg|data-pq/.test(h) && /data-tht="pq"/.test(h) && /chắc khoảng 69 %/.test(h), L.join()); }
    window.TRO.bat = false; vao(3, 50); THT.moi(); { const h = THT.html(); y('bảng ngưỡng: độ chắc và từng phần, Tự vận, Để sau; chưa có trò thì không có Vận công', /chắc khoảng 69 %/.test(h) && /ngộ tính 47/.test(h) && /data-v="van"/.test(h) && /data-v="dong"/.test(h) && !/data-v="choi"/.test(h)); window.TRO.bat = true; y('… có trò thì hiện Thử tay, thử rồi thì hiện Vận công (chi tiết ở dot611)', /data-v="thu"/.test(THT.html())); window.TRO.bat = false; const t = S.tam; THT.dong(); y('… để sau: không mất gì', S.tam === t && S.th.tien[thanh(3)[0]] === 50 && !S.th.mg); } window.TRO.bat = true;
    // ngưỡng: hệ quả
    const chi = Math.round(TUH.CF.tam * mx('tam_luc')), g0 = THT.gieo; let u = 0; const ep = v => { u = v; THT.gieo = () => u; };
    ep(0.68); vao(3, 50); { const t = S.tam, c = Math.round(TUH.CF.tam * mx('tam_luc')), r = THT.tuVan(); y('Tự vận, số gieo 0,68 < 0,688: qua, tốn tinh lực đúng một lần', r.dat && S.th.mg === true && t - S.tam === c, `${t - S.tam} / ${chi}`); THT.dong(); }
    ep(0.69); vao(3, 50); { const r = THT.tuVan(); y('… số gieo 0,69: hỏng, thanh đang dừng −10 %, sổ hỏng 1', !r.dat && !S.th.mg && thanh(3).every(t => S.th.tien[t] === 40) && S.tht.hong.ng3 === 1, JSON.stringify(S.th.tien)); THT.dong(); }
    vao(3, 50); { const d = dan(); THT.moi(); const bat = THT.ui.dan, r = THT.tuVan(); y('đan ở ngưỡng: bật sẵn, mất cả khi qua, 0,69 thành qua', bat && r.dat && gan(r.k, 0.788) && S.tui[d] === 1, d); THT.dong(); }
    ep(0.99); vao(3, 50); { const d = dan(); THT.moi(); THT.tuVan(); y('… hỏng khi có đan: mất đan, giữ tiến độ', S.tui[d] === 1 && thanh(3).every(t => S.th.tien[t] === 50)); THT.dong(); }
    vao(4, 50); dan(); THT.moi(); y('nấc phá quan: ô đan tắt sẵn, có dòng nhắc đan dùng chung', !THT.ui.dan && THT.html().includes(window.LOI.t('tht.dan_chung'))); THT.dong();
    vao(3, 50); S.tam = 0; y('hết tinh lực: không thử được, không mất gì', THT.tuVan() === null && S.th.tien[thanh(3)[0]] === 50 && !(S.tht && S.tht.hong && S.tht.hong.ng3));
    THT.gieo = g0;
    // tất định
    { const mot = () => { S.tam = mx('tam_luc'); thanh(3).forEach(t => { S.th.tien[t] = 50; }); return THT.nguong(false).dat; }; vao(3, 50); LUU.save('1'); const L = []; for (let j = 0; j < 5; j++) { LUU.load('1'); for (let k = 0; k < j; k++) G('rnd')(); L.push(mot()); } y('nạp lại 5 lần, dù làm việc khác trước khi bấm: cùng kết quả', new Set(L).size === 1, L.join());
      vao(3, 50); const s = [0, 1, 2, 3, 4].map(n => THT.gieo('ng', n)); y('năm lần thử: năm số khác nhau; khác chỗ khác số', new Set(s.concat(THT.gieo('ngq', 0), THT.gieo('pq', 0))).size === 7, s.map(x => x.toFixed(2)).join(' '));
      let q = 0; const N = 2000; for (let n = 0; n < N; n++) if (THT.gieo('ng', n) < 0.688) q++; y('tỉ lệ qua khi Tự vận xấp xỉ độ chắc 69 %', Math.abs(q / N - 0.688) < 0.04, (100 * q / N).toFixed(1) + ' %'); }
    // tới ngưỡng ở bất kỳ đâu
    { vao(3, 45); const bc = TUH.binhCanh; TUH.binhCanh = () => 100; const m = () => globalThis.__ghiLog.filter(t => /Tới ngưỡng 50 %/.test(t)).length; TUH.them(200, '*'); const a = m(); TUH.them(5, '*'); const b = m(); ep(0.99); THT.tuVan(); THT.dong(); TUH.them(200, '*'); const c = m(); THT.gieo = g0; TUH.binhCanh = bc; y('chạm ngưỡng thì nhật ký báo một lần; hỏng rồi tới lại thì báo lại', a === 1 && b === 1 && c === 2, [a, b, c].join()); }
    // phá quan hai bước
    const pq = () => { vao(4, 100); S.th.mg = true; S.th.tien[TUH.CF.quan[4].thanh] = 100; };
    { pq(); const n0 = TH.idx(); THT.phaQuan(); const d = S.tht.dang; y('Phá quan: bế quan đúng một tháng rồi mới hiện bảng, chưa có kết quả', TH.idx() === n0 + 1 && d && d.pha === 'cho' && gan(d.k, 0.688) && !S.th.banBo, JSON.stringify(d)); y('… bảng không có nút đóng', !/data-v="dong"/.test(THT.html()) && /data-v="van"/.test(THT.html()));
      const m = JSON.stringify(d); THT.phaQuan(); y('… bấm lại không bế quan lần hai', TH.idx() === n0 + 1 && JSON.stringify(S.tht.dang) === m); const o = LUU.key('auto'), giu = localStorage.getItem(o); const r1 = THT.tuVan(), n1 = TH.idx(); THT.dong(); localStorage.setItem(o, giu); LUU.load('auto'); const d2 = !!THT.dang(), r2 = THT.tuVan(); THT.dong(); y('… tải lại lúc bảng đang hiện: bảng còn, không phạt, cùng kết quả', d2 && r1.dat === r2.dat && n1 === n0 + 1 && !S.tht.dang, r1.chu); }
    ep(0); pq(); THT.phaQuan(); THT.tuVan(); THT.dong(); y('đột phá qua: lên Nội Tức', S.nac === 5 && !THT.dang());
    ep(0.99); pq(); THT.phaQuan(); THT.tuVan(); THT.dong(); y('phá quan hỏng, không đan: bị thương, sổ hỏng 1', !S.th.banBo && !!TT.cur() && S.tht.hong.pq4 === 1);
    y('… độ chắc dự kiến không trừ thương sẽ lành trong tháng bế quan', gan(THT.k(S, 'pq', { duKien: true }), 0.738) && gan(THT.k(S, 'pq'), 0.638)); { S.dang = null; S.ay = null; const du = THT.k(S, 'pq', { duKien: true }); THT.phaQuan(); y('… và đúng bằng độ chắc lúc bế quan xong', S.tht.dang && gan(S.tht.dang.k, du), S.tht.dang && S.tht.dang.k); THT.tuVan(); THT.dong(); }
    pq(); { const d = dan(); THT.phaQuan(); THT.tuVan(); THT.dong(); y('… có đan: tự dùng một viên, hỏng không bị thương', S.tui[d] === 1 && !TT.cur() && S.tht.hong.pq4 === 1); }
    pq(); S.dp.trai = 4; THT.phaQuan(); y('trải nghiệm từ mô phỏng: +0,10 một lần rồi mất', gan(S.tht.dang.k, 0.788) && !S.dp.trai); THT.tuVan(); THT.dong(); pq(); S.dp.trai = 7; y('… của bài khác thì không tính', gan(THT.k(S, 'pq'), 0.688));
    { pq(); const d = dan(); DP.loTin = () => true; const n0 = TH.idx(); THT.phaQuan(); DP.loTin = () => false; y('bị quấy: mất một tháng, chưa dùng đan, không ghi hỏng, không hiện bảng', TH.idx() === n0 + 1 && S.tui[d] === 2 && !THT.dang() && !(S.tht && S.tht.hong && S.tht.hong.pq4)); }
    THT.gieo = g0;
    { pq(); const n0 = TH.idx(), r = DP.thu([]); y('đường không bảng (bot, mô phỏng): một lần gọi, một tháng, không treo bảng', TH.idx() === n0 + 1 && r === (S.nac === 5) && !THT.dang()); }
    // mô phỏng
    { const thu = THT.thuPhaQuan, ghi = []; THT.thuPhaQuan = function () { const lech = RNG.lech, d = thu.apply(this, arguments); if (TG.ngam) ghi.push([lech, d]); return d; }; const L = [];
      for (let ngo = 0; ngo < 6; ngo++) { const dat = () => { pq(); S.ngo = [47, 5, 95, 20, 70, 1][ngo]; S.ngay += ngo * 30; S.tht = { hong: { pq4: ngo } }; }; dat(); ghi.length = 0; const r = MP.chay('tu_luyen', { im: true }); const sm = ghi[0]; dat(); const that = DP.thu([]); if (sm) L.push([sm[0], sm[1], that, (r.thuong || []).map(t => t.id).filter(x => /^(cg|trai)$/.test(x)).join('+')]); }
      THT.thuPhaQuan = thu; y('mô phỏng thấy đúng kết quả phá quan của tháng kế', L.length === 6 && L.every(x => x[0] === 0 && x[1] === x[2]), JSON.stringify(L)); y('bản sao qua thì có thưởng trải nghiệm, không có thưởng lên cảnh giới; hỏng thì không có', L.every(x => x[3] === (x[1] ? 'cg' : '')), JSON.stringify(L)); 
      pq(); const l0 = RNG.lech, h0 = RNG.hatLech, a = [0, 1, 2, 3, 4, 5, 6, 7].map(n => THT.gieo('pq', n)); RNG.lech = 1; RNG.hatLech = 99; const b = a.map((x, n) => THT.gieo('pq', n)); RNG.lech = l0; RNG.hatLech = h0; y('… khi đã lệch (từ tháng thứ hai) thì số khác ván thật', a.every((x, n) => x !== b[n])); }
    DP.loTin = tat0;
    // NPC thử ngưỡng mỗi tháng một lần
    { TG.khoiPhuc(goc); sach(); const p = NPCS.find(x => !x.vo && !x.chet && x.nac === 3) || NPCS.find(x => !x.vo && !x.chet); p.nac = 3; p.bt = 0; p.thn = { nac: 3, tien: {}, d: {}, moc: 0, t: TH.idx(), mt: TH.idx() }; thanh(3).forEach(t => { p.thn.tien[t] = 60; }); let n = 0; const r = () => { n++; return 0.999; }; TUH.hutNpc(p, r); const a = n; TUH.hutNpc(p, r); y('NPC: chạy hai lượt trong tháng chỉ thử ngưỡng một lần; hỏng thì ghi sổ', a === 1 && n === 1 && p.thn.hong.ng3 === 1, n + ' lần'); }
    { TG.khoiPhuc(goc); sach(); TUH.dem.thu = {}; sauThang(12); const g = Object.values(TUH.dem.thu).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]); y('NPC sống 12 tháng: có thử, tỉ lệ qua quanh 60–85 %', g[0] + g[1] > 30 && g[0] / (g[0] + g[1]) > 0.6 && g[0] / (g[0] + g[1]) < 0.85, g.join('+')); }
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => k.startsWith('tht.')), Object.keys(window.LOI.thieu).join());
  },
  // M2 «Kéo theo đường», M6 «Vẽ lại nét» (185 §3.3): mọi mẫu giải được, ăn gian không qua, tay run nhẹ vẫn Đạt
  dot611b(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const TRO = window.TRO, D = TRO.D, M2 = TRO.DS.M2, M6 = TRO.DS.M6, TL = D.ti_le;
    const ep = (ma, m, lat, xoay, ts, he) => { const de = ma === 'M2' ? M2.tuMau(m, lat, xoay, ts, he) : M6.tuMau(m, lat, ts, he); de.ma = ma; return de; };
    let h = 1; const r = () => (h = (h * 48271) % 2147483647) / 2147483647;
    // người chơi giả run tay: mỗi mẩu nhập lệch ngẫu nhiên tới «bien» bề rộng khung
    const run = (de, bien) => { const p = TRO.mo(de), L = TRO.DS[de.ma]; while (!p.xong) { (L.mau(p.tt, de) || []).forEach(e => p.nhap(Object.assign({ t: p.tt.t }, e, { x: e.x + (r() - 0.5) * 2 * bien, y: e.y + (r() - 0.5) * 2 * bien * TL }))); p.toi(p.tt.t + D.buoc); } return p.diem(); };
    // kéo thẳng qua các điểm (đơn vị bề rộng khung), mỗi mẩu 10 ms
    const keo = (de, diem, t0, buoc) => { const ds = []; let t = t0; for (let j = 1; j < diem.length; j++) { const [a, b] = [diem[j - 1], diem[j]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (buoc || 0.008))); for (let k = j > 1 ? 1 : 0; k <= n; k++, t += 10) ds.push({ t, kieu: ds.length ? 'keo' : 'cham', x: a[0] + (b[0] - a[0]) * k / n, y: (a[1] + (b[1] - a[1]) * k / n) * TL }); } ds.push(Object.assign({}, ds[ds.length - 1], { t, kieu: 'nha' })); return TRO.choi(de, ds).diem(); };
    for (const ma of ['M2', 'M6']) {
      const xoays = ma === 'M2' ? [0, 1, 2, 3] : [0], nacs = []; for (let n = 2; n <= 19; n++) for (const c of ['ng', 'ngq', 'pq']) if (TRO.gan(n, c) === ma) nacs.push([n, c]);
      const goc = TRO.thong(ma, nacs[0][0], nacs[0][1]); y(ma + ': ít nhất ' + (ma === 'M2' ? 8 : 10) + ' mẫu bài thật, 2 mẫu thử', goc.mau.length >= (ma === 'M2' ? 8 : 10) && goc.mau_thu.length >= 2, goc.mau.length + ' / ' + goc.mau_thu.length);
      const xau = { giai: [], run: [], bua: [], thang: [], cham: [], rong: [] }; let so = 0, thapRun = 100, caoBua = 0;
      for (const [n, c] of nacs) {
        const ts = TRO.thong(ma, n, c), bo = [];
        for (const [ten, kho] of [['mau', ts.mau], ['mau_thu', ts.mau_thu]]) { const ds = kho.filter(m => m.muc === ts.muc); if (ten === 'mau' && !ds.length) xau.giai.push('thiếu mẫu mức ' + ts.muc); (ten === 'mau' ? ds : n === TRO.nacThu(ma, n, c) ? ds : []).forEach((m, j) => bo.push([ten + j, m])); }
        for (const [ten, m] of bo) for (const lat of [false, true]) for (const xoay of xoays) {
          const g = [n, c, ten, +lat, xoay].join('/'), de = k => ep(ma, m, lat, xoay, ts, TRO.he(k)); so++;
          for (const k of [0.1, 0.5, 0.95]) { const d = de(k), p = TRO.choiMau(d); if (p.diem() < D.moc.vien || d.han > D.han) xau.giai.push(g + '/' + k + '=' + p.diem()); }
          const d = de(0.69), dr = run(d, 0.02); thapRun = Math.min(thapRun, dr); if (dr < D.moc.dat) xau.run.push(g + '=' + dr);
          const d9 = de(0.95), ghi = z => { caoBua = Math.max(caoBua, z); return z >= D.moc.dat; };
          if (TRO.choi(d9, []).diem() !== 0) xau.cham.push(g);
          if (ma === 'M2') {
            const a = d9.p[0], z = d9.p[d9.p.length - 1];
            // nhảy thẳng tới đích; kéo thẳng đầu → cuối (chậm và nhanh); vẽ bậy khắp khung
            const nhay = TRO.choi(d9, [{ t: 0, kieu: 'cham', x: a[0], y: a[1] * TL }, { t: 20, kieu: 'keo', x: z[0], y: z[1] * TL }]).diem();
            if (ghi(nhay) || ghi(keo(d9, [a, z], 0)) || ghi(keo(d9, [a, z], 0, 0.05))) xau.thang.push(g);
            const bay = [a]; for (let j = 0; j < 300; j++) bay.push([r(), r()]); const z2 = keo(d9, bay, 0, 0.04); if (ghi(z2)) xau.bua.push(g + '=' + z2);
          } else {
            const t0 = d9.xem, cham = TRO.choi(d9, [{ t: t0, kieu: 'cham', x: 0.5, y: 0.5 }, { t: t0 + 10, kieu: 'nha', x: 0.5, y: 0.5 }]).diem();
            if (ghi(cham)) xau.bua.push(g + ' chấm=' + cham);
            for (let goc2 = 0; goc2 < 180; goc2 += 10) { const u = Math.cos(goc2 * Math.PI / 180) * 0.35, v = Math.sin(goc2 * Math.PI / 180) * 0.35, z = keo(d9, [[0.5 - u, 0.5 - v], [0.5 + u, 0.5 + v]], t0); if (ghi(z)) { xau.thang.push(g + ' góc ' + goc2 + '=' + z); break; } }
            const vong = []; for (let j = 0; j <= 36; j++) vong.push([0.5 + 0.3 * Math.cos(j / 36 * 6.2832), 0.5 + 0.3 * Math.sin(j / 36 * 6.2832)]); if (ghi(keo(d9, vong, t0))) xau.bua.push(g + ' vòng tròn');
            // vẽ ngược chiều và vẽ nhỏ, lệch chỗ vẫn tính
            if (keo(d9, d9.net.slice().reverse(), t0) < D.moc.vien) xau.giai.push(g + ' ngược'); if (keo(d9, d9.net.map(q => [0.1 + q[0] * 0.5, 0.2 + q[1] * 0.5]), t0) < D.moc.vien) xau.giai.push(g + ' nhỏ');
            if (keo(d9, d9.net, 0) !== 0) xau.cham.push(g + ' vẽ lúc nét còn hiện');
          }
          if (ma === 'M2' && d.nua * 2 * 330 < 44 - 1e-9) xau.rong.push(g);
          if (ma === 'M2' && ep(ma, m, lat, xoay, ts, TRO.he(0.1)).nua * 2 * 330 < 44) xau.rong.push(g + ' độ chắc 0,1');
        }
      }
      const kq = (t, L, co) => y(ma + ': ' + t, !L.length, L.length ? L.slice(0, 4).join(' ') : co || so + ' bài');
      kq('mọi mẫu giải được ở mọi nấc dùng nó (độ chắc 0,1 → 0,95)', xau.giai); kq('tay run nhẹ (±0,02) vẫn Đạt', xau.run, 'thấp nhất ' + thapRun); kq('một đường thẳng không qua', xau.thang);
      // vẽ bậy khắp khung: M2 cho phép hiếm khi trúng may (≤ 2 %), M6 không lần nào
      if (ma === 'M2') y('M2: vẽ bậy khắp khung thì Hỏng (trúng may ≤ 2 %)', xau.bua.length <= so * 0.02, xau.bua.length + '/' + so); else kq('chơi bừa (chấm, vòng tròn) thì Hỏng', xau.bua, 'cao nhất ' + caoBua); kq('không chạm thì 0 điểm', xau.cham);
      if (ma === 'M2') kq('hành lang ≥ 44 px ở khung 330 px', xau.rong);
      if (ma === 'M2') {
        const gan = []; for (const m of goc.mau.concat(goc.mau_thu)) { const d = ep(ma, m, false, 0, goc, 1); if (m.diem.some(q => q.some(v => v < 0.06 || v > 0.94))) gan.push('sát mép ' + JSON.stringify(m.diem[0])); for (let a = 0; a < d.dai; a += 0.02) for (let b = a + 0.45; b < d.dai; b += 0.02) { if (b - a < 0.6) continue; const p = M2.diemTai(d, a), q = M2.diemTai(d, b); if (Math.hypot(p.x - q.x, p.y - q.y) < 0.1) { gan.push('mức ' + m.muc + ' ' + a.toFixed(2) + '~' + b.toFixed(2)); a = d.dai; break; } } }
        y('M2: đường không tự chập vào nhau, không sát mép', !gan.length, gan.slice(0, 4).join(' | '));
        const dai = [1, 2, 3].map(mu => { const L = goc.mau.filter(m => m.muc === mu).map(m => ep(ma, m, false, 0, goc, 1).dai); return [Math.min(...L), Math.max(...L)]; });
        y('M2: nấc cao đường dài hơn, nhiều khúc hơn', dai[0][1] < dai[1][0] && dai[1][1] < dai[2][0], JSON.stringify(dai.map(a => a.map(v => +v.toFixed(2)))));
        // đứt: nhấc ngón giữa đường quá 0,4 s; nhấc ngắn hơn thì đi tiếp được
        const d = ep(ma, goc.mau[0], false, 0, goc, 1), nua = nghi => { const p = TRO.mo(d); let t0 = null; while (!p.xong) { if (p.tt.s > d.dai / 2 && t0 == null) { t0 = p.tt.t; p.nhap({ t: t0, kieu: 'nha' }); } if (t0 == null || p.tt.t >= t0 + nghi) M2.mau(p.tt, d).forEach(e => p.nhap(Object.assign({ t: p.tt.t }, e))); p.toi(p.tt.t + D.buoc); } return p; };
        const a = nua(300), b = nua(600); y('M2: rời ngón 0,3 s đi tiếp được, 0,6 s là đứt, điểm = chỗ đã tới', !a.tt.dut && a.diem() >= 90 && b.tt.dut && Math.abs(b.diem() - 50) <= 3, a.diem() + ' / ' + b.diem());
      } else {
        const nham = []; const ms = goc.mau; for (let a = 0; a < ms.length; a++) for (let b = 0; b < ms.length; b++) if (a !== b) { const d = ep(ma, ms[a], false, 0, goc, TRO.he(0.69)), z = keo(d, ep(ma, ms[b], false, 0, goc, 1).net, d.xem); if (z >= D.moc.dat) nham.push(a + '←' + b + '=' + z); }
        y('M6: vẽ nét của mẫu khác thì Hỏng (độ chắc 0,69)', !nham.length, nham.slice(0, 6).join(' ') || ms.length * (ms.length - 1) + ' cặp');
        const d1 = ep(ma, ms[0], false, 0, goc, TRO.he(0.5)), d2 = ep(ma, ms[0], false, 0, goc, TRO.he(0.95)); y('M6: độ chắc lớn thì nét hiện lâu hơn, sai số rộng hơn', d2.xem > d1.xem && d2.ss > d1.ss, d1.xem + ' → ' + d2.xem);
      }
    }
  },
  // Bước 6.11 (the_gioi/185 đợt T2): khung trò nhỏ + mọi trò đã đăng ký, chơi tay, ba bậc, khoá lưu, nạp giữa bài. Phần 1 tự chạy cho trò mới, không phải sửa ca này
  dot611(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(1);
    const THT = window.THT, TRO = window.TRO, UI = window.TROUI, D = TRO.D, mx = G('mx'), sach = () => window.QUEN.forEach(f => f()), gan = (a, b) => Math.abs(a - b) < 1e-9, CHO = ['ng', 'ngq', 'pq'];
    // ---- 1. luật từng trò ----
    y('bảng gán đúng 185 §3.3', D.gan.map(g => g.toi + ':' + CHO.map(c => g[c] || '-').join(' ')).join(' | ') === '4:M1 M1 M1 | 7:M3 M2 M2 | 11:M2 M3 M3 | 15:M3 M4 M4 | 18:M5 M6 M6 | 19:M6 - -');
    y('mốc 60 / 90; vùng đúng = 0,2 + 1,2 × độ chắc', TRO.bac(59) === 'hong' && TRO.bac(60) === 'dat' && TRO.bac(89) === 'dat' && TRO.bac(90) === 'vien' && gan(TRO.he(0.688), 1.0256));
    for (const ma of Object.keys(TRO.DS)) {
      const dung = []; for (let n = 2; n <= 19; n++) for (const c of CHO) if (TRO.gan(n, c) === ma) dung.push([n, c]);
      const de = (n, c, k, h, thu) => TRO.taoDe(ma, 'ca' + h, n, k, c, thu), xau = { vien: [], khong: [], dt: [], lai: [], vung: [], han: [], de: [], thuan: [] }; let so = 0, doi = 0;
      for (const [n, c] of dung) for (let h = 0; h < 12; h++) for (const k of [0.5, 0.69, 0.95]) {
        const d = de(n, c, k, h), g = [n, c, k, h].join('/'), m = TRO.choiMau(d), dm = m.diem(); so++;
        if (dm < D.moc.vien) xau.vien.push(g + '=' + dm); const z = TRO.choi(d, []).diem(); if (z >= D.moc.dat) xau.khong.push(g + '=' + z);
        if (d.han > D.han || !m.xong) xau.han.push(g); if (JSON.stringify(de(n, c, k, h)) !== JSON.stringify(d)) xau.de.push(g); if (JSON.stringify(de(n, c, k, h + 100)) !== JSON.stringify(d)) doi++;
        if (JSON.stringify(JSON.parse(JSON.stringify(d))) !== JSON.stringify(d) || JSON.stringify(JSON.parse(JSON.stringify(m.tt))) !== JSON.stringify(m.tt)) xau.thuan.push(g);
        if (k === 0.5 && !(TRO.DS[ma].vung(de(n, c, 0.95, h)) > TRO.DS[ma].vung(d))) xau.vung.push(g);
        if (TRO.choi(d, m.nhat).diem() !== dm) xau.lai.push(g);
        // cùng chuỗi nhập (lệch tay một chút, để điểm không phải lúc nào cũng 100), khung hình 4, 16,7, 100 ms và giật cục
        const tay = m.nhat.map((e, j) => Object.assign({}, e, { t: e.t + 35 + (j % 2) })), goc = TRO.choi(d, tay);
        for (const buoc of [() => 4, () => 1000 / 60, () => 100, j => [7, 90, 16, 33][j % 4]]) { const p = TRO.mo(d); let t = 0, a = 0, j = 0; while (!p.xong) { t += buoc(j++); while (a < tay.length && tay[a].t < t) p.nhap(tay[a++]); p.toi(t); } if (p.diem() !== goc.diem() || JSON.stringify(p.tt) !== JSON.stringify(goc.tt)) xau.dt.push(g); }
      }
      const kq = (t, L) => y(ma + ': ' + t, dung.length && !L.length, L.length ? L.slice(0, 4).join(' ') : so + ' bài');
      kq('cùng khoá băm ra cùng đề', xau.de); y(ma + ': khác khoá ra đề khác', doi > so * 0.9, doi + '/' + so); kq('đề và trạng thái là đối tượng thuần', xau.thuan); kq('không quá 20 s, chơi hết là xong', xau.han);
      kq('người chơi giả hoàn hảo được Viên (độ chắc từ 0,5)', xau.vien); kq('không chạm thì Hỏng', xau.khong); kq('chơi lại chuỗi nhập đã ghi: cùng điểm', xau.lai); kq('điểm không theo tốc độ khung hình', xau.dt); kq('độ chắc lớn thì vùng đúng rộng hơn', xau.vung);
      const [n, c] = dung[dung.length - 1], n0 = TRO.nacThu(ma, n, c); y(ma + ': có hàm vẽ, đủ chữ tên và hướng dẫn mọi nấc', !!UI.VE[ma] && window.LOI.t('tht.ten.' + ma.toLowerCase()) !== 'tht.ten.' + ma.toLowerCase() && dung.every(([a, b]) => { const v = TRO.thong(ma, a, b).bien, kh = 'tht.hd.' + ma.toLowerCase() + (v ? '_' + v : ''); return window.LOI.t(kh) !== kh; }), 'thử tay ở nấc ' + n0);
      // hàm vẽ chạy được trên bút giả ở đầu, giữa, cuối bài
      { const m = TRO.mo(de(n, c, 0.69, 1)), but = new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() { }, width: 10 })), set: (t, k, v) => { t[k] = v; return true; } }); let e0 = ''; const truoc = () => JSON.stringify([m.tt, m.de]); for (const t of [0, 0.3, 0.6, 1]) { m.toi(m.de.han * t); const a = truoc(); try { UI.VE[ma](but, 344, 459, m); } catch (e) { e0 = String(e); } if (truoc() !== a) e0 = 'hàm vẽ sửa trạng thái'; } y(ma + ': hàm vẽ chạy được, không sửa luật', !e0, e0); }
    }
    { const d = TRO.taoDe('M1', 'x', 3, 0.69, 'ng'), p = TRO.mo(d), a = p.nhap({ t: 0, kieu: 'cham' }), b = p.nhap({ t: 5, kieu: 'cham' }), c = p.nhap({ t: 9, kieu: 'nha' }), e = p.nhap({ t: 9, kieu: 'keo' }); y('một ngón: ngón thứ hai và kéo khi chưa chạm bị bỏ', a && !b && c && !e); }
    { const d = TRO.taoDe('M1', 'x', 3, 0.69, 'ng'), giua = d.nhip.map(n => n.t0 + (1 - n.dich) * n.co), ds = lech => giua.flatMap((t, j) => { const u = t + lech * d.nhip[j].w * d.nhip[j].co; return [{ t: u, kieu: 'cham' }, { t: u, kieu: 'nha' }]; }); y('M1: giữa dải 100, nửa dải 75, mép 50, ngoài dải 0', [0, 0.5, 0.999, 1.05].map(l => TRO.choi(d, ds(l)).diem()).join() === '100,75,50,0', [0, 0.5, 0.999, 1.05].map(l => TRO.choi(d, ds(l)).diem()).join()); }
    { let q = 0; const N = 60; for (let h = 0; h < N; h++) { const d = TRO.taoDe('M3', 's' + h, 6, 0.69, 'ng'), ds = []; for (let t = 0; t < d.han; t += 200) ds.push({ t, kieu: 'cham' }, { t: t + 100, kieu: 'nha' }); if (TRO.choi(d, ds).diem() >= 60 || TRO.choi(d, [{ t: 0, kieu: 'cham' }]).diem() >= 60) q++; } y('M3: giữ mãi hoặc bấm nhả liên tục không qua được', q === 0, q + '/' + N); }
    y('M3: Nội Tức không có xung, Hoá Kình có; thử tay cùng biến thể', !TRO.taoDe('M3', 'x', 6, 0.7, 'ng').xung.length && TRO.taoDe('M3', 'x', 13, 0.7, 'ng').xung.length > 0 && TRO.nacThu('M3', 7, 'ng') === 5 && TRO.nacThu('M3', 15, 'ng') === 12, [TRO.nacThu('M3', 7, 'ng'), TRO.nacThu('M3', 15, 'ng')].join());
    // ---- 2. trong ván ----
    S.ay = null; S.dang = null; const goc = TG.chup(), tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap'), thanh = n => Object.keys((TUH.CF.chang.find(x => n <= x[0]) || [])[1]);
    const vao = (n, pt) => { UI.dong(); TG.khoiPhuc(goc); sach(); datNac(n); S.th = { tien: {}, nac: n }; S.tht = { gap: { M1: 1, M3: 1 } }; S.dp.trai = 0; S.thuong = []; S.tac_nghen = null; S.bac = 800; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.ngoTH = true; S.ngo = 47; S.kn[tp.id] = { tang: tp.so_tang || 1, td: 0 }; DP.danCo().forEach(x => { delete S.tui[x.ten]; }); thanh(n).forEach(t => { S.th.tien[t] = pt; }); THT.dong(); };
    const dan = () => { const v = (DP.dk().vat_pham_ho_tro || []).map(id => DATA_HE.vat_pham_tien_trinh.find(x => x.id === id)).find(Boolean); S.tui[v.ten] = 2; return v.ten; }, tat0 = DP.loTin, bc0 = TUH.binhCanh; DP.loTin = () => false; TUH.binhCanh = () => 100;
    const pq = () => { vao(4, 100); S.th.mg = true; S.th.tien[TUH.CF.quan[4].thanh] = 100; }, tien = n => thanh(n).map(t => S.th.tien[t]).join(), chi = () => Math.round(TUH.CF.tam * mx('tam_luc'));
    // chơi bài đang mở bằng người chơi giả, rồi kết thúc như khung hình làm
    const choiHet = () => { const p = UI.dang.phien; TRO.choiMau(p.de).nhat.forEach(e => p.nhap(e)); p.toi(p.de.han); UI.ketThuc(); }, diemEp = v => { UI.dang.phien.diem = () => v; UI.ketThuc(); };
    vao(3, 50); delete S.tht.gap; THT.moi(); { const h = THT.html(); y('lần đầu gặp trò: có Thử tay, Tự vận, chưa có Vận công; có dòng vùng đúng', /data-v="thu"/.test(h) && /data-v="van"/.test(h) && !/data-v="choi"/.test(h) && /vùng đúng rộng × 1,03 \(như thường\)/.test(h), h.match(/vùng đúng[^<]*/)); }
    { const t = S.tam, g = tien(3); THT.thuTay(); const d1 = JSON.stringify(UI.dang.de), khoa = THT.khoaLuu(); choiHet(); const h = THT.html(); y('thử tay: không tốn gì, không khoá lưu, xong thì có nút Vận công và dòng độ khớp', S.tam === t && tien(3) === g && !S.tht.dang && !khoa && !Object.keys(S.tht.hong || {}).length && /data-v="choi"/.test(h) && /Thử tay: độ khớp \d+/.test(h));
      THT.thuTay(); const d2 = JSON.stringify(UI.dang.de); UI.dong(); THT.vanCong(); const d3 = JSON.stringify(UI.dang.de); UI.dong(); y('bố cục thử tay mỗi lượt một khác và khác bài thật', d1 !== d2 && d2 !== d3 && d1 !== d3); }
    vao(3, 50); THT.moi(); { const t = S.tam, c = chi(); THT.vanCong(); const d = S.tht.dang; y('Vận công: trừ tinh lực một lần, ghi lần thử đang dở, bảng ẩn', t - S.tam === c && d && d.cho === 'ng' && d.nac === 3 && d.lan === 0 && d.pha === 'choi' && gan(d.k, 0.688), JSON.stringify(d));
      const tay = LUU.save('1'), cu = !!localStorage.getItem(LUU.key('1')); y('đang trong bài: lưu tay bị từ chối, tự lưu vẫn được', !tay && !cu && LUU.save('auto') === true); y('… bấm Vận công, Tự vận lần nữa không có tác dụng', THT.vanCong() === false && THT.tuVan() === null && t - S.tam === c);
      choiHet(); y('Viên ở ngưỡng: qua, ba thanh 50 → 55, mở lại lưu tay', S.th.mg && tien(3) === '55,55,55' && !S.tht.dang && LUU.save('1') === true && /Viên mãn \(độ khớp \d+\)/.test(THT.ui.kq), tien(3) + ' ' + THT.ui.kq); }
    vao(3, 50); TUH.binhCanh = () => 52; THT.vanCong(); diemEp(95); y('… chặn ở bình cảnh (52)', tien(3) === '52,52,52', tien(3)); TUH.binhCanh = () => 100;
    vao(3, 50); S.th.tien[thanh(3)[1]] = 30; THT.vanCong(); diemEp(95); y('… thanh chưa tới ngưỡng không được cộng', tien(3) === '55,30,55', tien(3));
    vao(3, 50); THT.vanCong(); diemEp(75); y('Đạt ở ngưỡng: qua, thanh giữ 50', S.th.mg && tien(3) === '50,50,50' && !S.tht.dang);
    vao(3, 50); THT.vanCong(); diemEp(59); y('Hỏng ở ngưỡng: −10 %, sổ hỏng 1, tinh lực không trừ lần hai', !S.th.mg && tien(3) === '40,40,40' && S.tht.hong.ng3 === 1);
    vao(3, 50); { const v = dan(); THT.moi(); THT.vanCong(); const k = S.tht.dang.k; diemEp(10); y('… có đan: đan mất lúc bấm, +0,10, giữ tiến độ', S.tui[v] === 1 && gan(k, 0.788) && tien(3) === '50,50,50'); }
    vao(3, 50); S.tam = 0; y('hết tinh lực: không vào bài, không mất gì', THT.vanCong() === false && !UI.dang && !S.tht.dang && tien(3) === '50,50,50');
    // phá quan
    pq(); THT.phaQuan(); { const t = S.tam, n = TH.idx(), k = S.tht.dang.k; y('bảng phá quan: Vận công, Tự vận, Thử tay, không đóng được, lưu tay đã khoá', /data-v="choi"/.test(THT.html()) && /data-v="thu"/.test(THT.html()) && /data-v="van"/.test(THT.html()) && !/data-v="dong"/.test(THT.html()) && LUU.save('1') === false); THT.thuTay(); choiHet(); y('… thử tay ở bảng phá quan: bảng còn, chưa có kết quả', S.tht.dang && S.tht.dang.pha === 'cho' && !S.th.banBo); THT.vanCong(); const nh = UI.dang.de.nhip.length; choiHet(); y('Viên ở đột phá (7 nhịp): lên Nội Tức, thanh mới được thêm, không tốn thêm tháng hay tinh lực', nh === 7 && S.nac === 5 && Object.values(S.th.tien).some(v => v > 0) && TH.idx() === n && S.tam === t && gan(k, 0.688)); }
    pq(); THT.phaQuan(); THT.vanCong(); diemEp(60); y('Đạt ở đột phá: lên Nội Tức, thanh mới trống', S.nac === 5 && !Object.values(S.th.tien).some(v => v > 0));
    pq(); THT.phaQuan(); THT.vanCong(); diemEp(0); y('Hỏng ở phá quan, không đan: bị thương, sổ hỏng 1', !S.th.banBo && !!TT.cur() && S.tht.hong.pq4 === 1 && !S.tht.dang);
    // nạp lại
    vao(3, 50); THT.moi(); THT.vanCong(); { const t = S.tam, d1 = JSON.stringify(UI.dang.de); choiHet(); vao(3, 50); THT.moi(); THT.vanCong(); y('cùng chỗ, cùng lần thử: đúng bài cũ', JSON.stringify(UI.dang.de) === d1); LUU.load('auto'); y('nạp lại giữa bài: Hỏng, −10 %, không trừ tinh lực nữa, khung đóng, có dòng báo', !UI.dang && !S.th.mg && tien(3) === '40,40,40' && S.tht.hong.ng3 === 1 && !S.tht.dang && S.tam === t && /Bỏ dở/.test(THT.ui.kq), THT.ui.kq);
      LUU.load('auto'); y('… kết quả đã ghi đè ô tự lưu: nạp nữa không bị phạt lần hai', tien(3) === '40,40,40' && S.tht.hong.ng3 === 1); thanh(3).forEach(x => { S.th.tien[x] = 50; }); S.tam = mx('tam_luc'); THT.moi(); THT.vanCong(); y('… lần thử sau: bài khác, độ chắc +0,05', JSON.stringify(UI.dang.de) !== d1 && gan(S.tht.dang.k, 0.738)); UI.dong(); }
    pq(); THT.phaQuan(); { const m = JSON.stringify(S.tht.dang); LUU.load('auto'); y('nạp lại lúc bảng phá quan chưa chọn: bảng còn, không phạt', JSON.stringify(S.tht.dang) === m && !Object.keys(S.tht.hong || {}).length && !THT.ui.kq); THT.vanCong(); LUU.load('auto'); y('… nạp lại giữa bài phá quan: Hỏng, bị thương', !S.th.banBo && !!TT.cur() && S.tht.hong.pq4 === 1 && !THT.dang()); }
    // khung chơi thật (demo/ui/thu_thach_ui.js) với khung hình, ngón tay giả: đếm chuẩn bị, một ngón, khựng máy, Thôi, vẽ lỗi
    { const ce = document.createElement, raf = globalThis.requestAnimationFrame, nghe = {}; let cho = [], now = 1000; globalThis.requestAnimationFrame = f => cho.push(f);
      document.createElement = t => { const e = ce(t); e.addEventListener = (k, f) => { (nghe[k] = nghe[k] || []).push(f); }; return e; };
      const khung = ms => { now += ms; const L = cho; cho = []; L.forEach(f => f(now)); }, ngon = (k, id, t, x) => (nghe[k] || []).forEach(f => f({ pointerId: id, button: 0, timeStamp: t, clientX: x == null ? 400 : x, clientY: 300, preventDefault() { }, stopPropagation() { } })), mo = f => { Object.keys(nghe).forEach(k => delete nghe[k]); cho = []; f(); };
      const choiM1 = (ms, som) => { vao(3, 50); mo(() => THT.vanCong()); const o = UI.dang, p = o.phien; let nh = 0, dem = 0; khung(16); if (som) { ngon('pointerdown', 1, now); ngon('pointerup', 1, now); } while (UI.dang && dem++ < 9000) { const n = p.de.nhip[nh]; khung(ms); if (o.pha === 'choi' && n) { const g = n.t0 + (1 - n.dich) * n.co, tt = o.moc + (g - o.t); if (g < o.t + ms && g >= o.t) { ngon('pointerdown', 7, tt); ngon('pointerdown', 8, tt); ngon('pointerup', 8, tt); ngon('pointerup', 7, tt); nh++; } } } return THT.ui.kq; };
      const a = [16, 50, 8].map(ms => choiM1(ms)), b = choiM1(16, true); y('khung chơi: chơi M1 bằng sự kiện con trỏ ở 60, 20, 125 khung / giây đều Viên, tự đóng và áp kết quả', a.every(x => /Viên mãn/.test(x)) && !UI.dang && tien(3) === '55,55,55', a.map(x => x.slice(0, 40)).join(' | ')); y('… chạm lúc đếm chuẩn bị không mất nhịp', /Viên mãn/.test(b));
      vao(3, 50); mo(() => THT.vanCong()); { const o = UI.dang; khung(16); while (o.pha === 'cho') khung(16); const t = o.t; khung(60000); y('… ẩn tab một phút: bài chỉ trôi 0,1 s', UI.dang === o && gan(o.t - t, 100), o.t - t); let d = 0; while (UI.dang && d++ < 5000) khung(16); y('… không chạm: hết giờ, Hỏng', !S.th.mg && tien(3) === '40,40,40' && S.tht.hong.ng3 === 1); }
      vao(6, 50); mo(() => THT.vanCong()); { const o = UI.dang; khung(16); ngon('pointerdown', 1, now); while (o.pha === 'cho') khung(16); khung(16); khung(16); y('… M3: giữ sẵn từ lúc đếm thì vào bài đã tính là giữ; hệ thống huỷ chạm thì nhả', o.phien.tt.giu === true && (ngon('pointercancel', 1, now), khung(16), khung(16), o.phien.tt.giu === false)); UI.dong(); }
      vao(3, 50); { const v = UI.VE.M1, loi0 = console.error; UI.VE.M1 = () => { throw new Error('thử'); }; console.error = () => { }; mo(() => THT.vanCong()); khung(16); khung(16); console.error = loi0; UI.VE.M1 = v; y('… hàm vẽ ném lỗi: đóng khung, chuyển Tự vận, không kẹt khoá lưu', !UI.dang && !S.tht.dang && /tự vận/.test(THT.ui.kq)); }
      vao(3, 50); delete S.tht.gap; mo(() => THT.thuTay()); { const o = UI.dang; o.thoi(); UI.dong(); y('… thôi thử tay: tính là đã gặp', S.tht.gap.M1 === 1 && !S.tht.dang && tien(3) === '50,50,50'); }
      document.createElement = ce; globalThis.requestAnimationFrame = raf; }
    // phần vẽ hỏng: Tự vận với cùng độ chắc
    vao(3, 50); { const u = THT.gieo('ng') < 0.688; THT.vanCong(); const o = UI.dang; UI.dong(); o.loi(); y('phần vẽ hỏng giữa bài: chuyển sang Tự vận cùng số gieo, không kẹt', !S.tht.dang && !!S.th.mg === u && /tự vận/.test(THT.ui.kq)); }
    // chỗ chưa có trò, bản sao, bot
    { const L = []; for (let n = 2; n <= 19; n++) for (const c of CHO) { S.nac = n; const ma = (D.gan.find(g => n <= g.toi) || {})[c]; if (!!THT.troCua(c) !== !!(ma && TRO.DS[ma] && UI.VE[ma])) L.push(n + c); } y('chỗ nào trò chưa có thì chỉ có Tự vận', !L.length, L.join()); }
    vao(3, 50); { const giu = TRO.DS.M1; delete TRO.DS.M1; THT.moi(); const h = THT.html(); y('… gỡ một trò ra: bảng còn Tự vận, không lỗi', !/data-v="(choi|thu)"/.test(h) && /data-v="van"/.test(h) && THT.vanCong() === false); TRO.DS.M1 = giu; TG.ngam = true; y('trong bản sao mô phỏng: không mở trò', THT.troCua('ng') === null && THT.vanCong() === false); TG.ngam = false; }
    pq(); { const mo0 = UI.mo; let n = 0; UI.mo = function () { n++; return mo0.apply(this, arguments); }; MP.chay('tu_luyen', { im: true }); pq(); DP.thu([]); vao(3, 50); TUH.tuQua(); TG.khoiPhuc(goc); sach(); sauThang(2); y('mô phỏng, đường không bảng, NPC sống 2 tháng: không mở trò lần nào', n === 0); UI.mo = mo0; }
    DP.loTin = tat0; TUH.binhCanh = bc0; UI.dong();
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => k.startsWith('tht.')), Object.keys(window.LOI.thieu).join());
  },
  // Bước 6.11 (the_gioi/185 §3.3): M4 «Nối điểm màu», M5 «Đánh tan hạt» (phần chung: dot611 tự chạy cho mọi trò)
  dot611c(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const TRO = window.TRO, D = TRO.D, L4 = TRO.DS.M4, L5 = TRO.DS.M5, KS = [0.5, 0.69, 0.95];
    let v = 12345; const r = () => { v = (v * 48271) % 2147483647; return v / 2147483647; };
    y('M4, M5 đã đăng ký luật và hàm vẽ', L4 && L5 && window.TROUI.VE.M4 && window.TROUI.VE.M5);
    // ---- M4: bộ mẫu ----
    const M4 = D.tro.M4, bo = [[5, M4.mau[5], 12], [6, M4.mau[6], 8], [5, M4.mau_thu[5], 2]], hong = [], da = new Set(); let so = 0;
    for (const [n, ds, it] of bo) {
      if (ds.length < it) hong.push(n + ': thiếu mẫu ' + ds.length);
      for (const m of ds) {
        const P = L4.doc(m), o = P.flat(); so++; da.add(n + m);
        const ke = (a, b) => Math.abs((a % n) - (b % n)) + Math.abs(Math.floor(a / n) - Math.floor(b / n));
        if (P.length !== 5 || o.length !== n * n || new Set(o).size !== n * n || o.some(x => !(x >= 0 && x < n * n)) || P.some(d => d.length < 3 || ke(d[0], d[d.length - 1]) < 2 || d.some((x, k) => k && ke(x, d[k - 1]) !== 1))) hong.push(n + ': ' + m);
      }
    }
    y('M4: ≥ 12 mẫu 5×5, ≥ 8 mẫu 6×6, 2 mẫu thử; mẫu nào cũng giải được, phủ kín, năm cặp không trùng ô, không lặp mẫu', !hong.length && da.size === so, hong.slice(0, 3).join(' | ') || so + ' mẫu');
    const de4 = (h, k, cho, thu) => TRO.taoDe('M4', 'c' + h, cho === 'pq' ? 15 : 12, k, cho, thu);
    y('M4: ngưỡng 5×5, phá quan 6×6; thử tay lấy bộ mẫu luyện', de4(1, 0.69, 'ngq').n === 5 && de4(1, 0.69, 'pq').n === 6 && [0, 1, 2, 3, 4, 5].every(h => { const d = de4(h, 0.69, 'ng', true), cap = x => x.map(a => [a[0], a[a.length - 1]].sort().join('-')).sort().join(); return d.n === 5 && !M4.mau[5].some(m => cap(L4.doc(m)) === cap(d.duong)); }));
    { const q = KS.map(k => de4(1, k, 'ngq')), he = [0.5, 0.69, 0.95].map(TRO.he); y('M4: gợi ý 0 / 1 / 2 đường theo hệ số vùng, giờ nhân hệ số', q.map(d => d.goi.length).join() === '0,1,2' && q.every((d, j) => Math.abs(d.han - Math.min(D.han, 15000 * he[j])) <= 1), q.map(d => d.goi.length + ':' + d.han).join(' ')); }
    { const o = []; for (const cho of ['ngq', 'pq']) { const d = de4(1, 0.69, cho); o.push(L4.hinh(d).o); } y('M4: ô lưới ≥ 44 px ở khung nhỏ nhất 330 px', o.every(x => x * 330 >= 44 && x >= D.cham_min), o.map(x => Math.round(x * 330)).join(' / ') + ' px'); }
    // nhập tay
    const cham = (d, o) => Object.assign({ kieu: 'cham' }, L4.tamO(d, o)), keo = (d, o) => Object.assign({ kieu: 'keo' }, L4.tamO(d, o)), nha = (d, o) => Object.assign({ kieu: 'nha' }, L4.tamO(d, o));
    const net = (d, c) => [cham(d, c[0])].concat(c.slice(1).map(o => keo(d, o)), [nha(d, c[c.length - 1])]);
    const lam = (p, ev) => { ev.forEach(e => { p.nhap(Object.assign({ t: p.tt.t }, e)); p.toi(p.tt.t + D.buoc); }); };
    const het = p => { while (!p.xong) { (L4.mau(p.tt, p.de) || []).forEach(e => p.nhap(Object.assign({ t: p.tt.t }, e))); p.toi(p.tt.t + D.buoc); } return p.diem(); };
    for (const cho of ['ngq', 'pq']) {
      const d = de4(3, 0.5, cho), a = d.duong[0];
      { const p = TRO.mo(d); lam(p, net(d, a)); const s0 = p.diem(); lam(p, net(d, a)); y('M4 ' + cho + ': một cặp 14 điểm; xoá vẽ lại bị trừ đúng 5', s0 === 14 && p.diem() === 9 && het(p) === 95, [s0, p.diem()].join()); }
      { const p = TRO.mo(d); lam(p, [cham(d, a[0]), keo(d, a[1]), keo(d, a[2]), keo(d, a[1]), nha(d, a[1])]); const n1 = p.tt.d[0].length; lam(p, [cham(d, a[1])].concat(a.slice(2).map(o => keo(d, o)), [nha(d, a[a.length - 1])])); y('M4 ' + cho + ': lùi trong nét, nhấc tay rồi vẽ tiếp từ ô cuối không bị trừ', n1 === 2 && p.tt.xoa === 0 && p.diem() === 14, [n1, p.tt.xoa, p.diem()].join()); }
    }
    { let loi = 0, so = 0; for (let h = 0; h < 40; h++) { const d = de4(h, 0.69, h % 2 ? 'pq' : 'ngq'); d.duong.forEach((a, i) => { let k = 1; const thang = j => a[j] - a[j - 1] === a[1] - a[0]; while (k + 1 < a.length && thang(k + 1)) k++; if (k < 2 || d.goi.includes(i)) return; so++; const p = TRO.mo(d); lam(p, [cham(d, a[0]), keo(d, a[k]), nha(d, a[k])]); if (p.tt.d[i].join() !== a.slice(0, k + 1).join()) loi++; }); } y('M4: kéo nhanh qua nhiều ô thẳng hàng không nhảy ô', so > 0 && !loi, loi + '/' + so); }
    { const d = de4(2, 0.95, 'ngq'), i = d.goi[0], p = TRO.mo(d), s0 = p.diem(), a = d.duong[i]; lam(p, net(d, a)); lam(p, [cham(d, a[1]), nha(d, a[1])]); y('M4: đường gợi ý tính là đã nối, không xoá được', s0 === 28 && p.diem() === 28 && p.tt.d[i].join() === a.join(), [s0, p.diem()].join()); }
    // chơi bừa: quẹt ngẫu nhiên, chạm liên tục
    { let max = 0, chong = 0; for (let h = 0; h < 150; h++) for (const cho of ['ngq', 'pq']) { const d = de4(h, KS[h % 3], cho), p = TRO.mo(d), buoc = [30, 80, 200][h % 3]; let x = r(), yy = r(); for (let t = 0; t < d.han; t += buoc) { const u = r(), kieu = u < 0.12 ? 'nha' : p.tt.ve < 0 ? 'cham' : 'keo'; if (kieu === 'cham') { x = r(); yy = r(); } else { x = TRO.kep(x + (r() - 0.5) * 0.4, 0, 1); yy = TRO.kep(yy + (r() - 0.5) * 0.4, 0, 1); } if (p.tt.ve >= 0 && u > 0.9) p.nhap({ t, kieu: 'nha', x, y: yy }); p.nhap({ t, kieu, x, y: yy }); p.toi(t); } p.toi(d.han); max = Math.max(max, p.diem()); const o = p.tt.d.flat(); if (new Set(o).size !== o.length) chong++; } y('M4: quẹt và chạm bừa thì Hỏng', max < D.moc.dat, 'cao nhất ' + max); y('M4: các đường không bao giờ cắt nhau', !chong, chong); }
    // ---- M5 ----
    const de5 = (h, k, nac) => TRO.taoDe('M5', 'c' + h, nac || 16, k, 'ng');
    { const q = [16, 17, 18].map(n => de5(1, 0.69, n).hat.filter(h => h.tap).length); y('M5: nấc cao nhiều hạt tạp hơn', q[0] < q[1] && q[1] < q[2], q.join()); }
    { const q = KS.map(k => de5(1, k).bay); y('M5: độ chắc lớn thì hạt bay chậm hơn; bài 15 s', q[0] < q[1] && q[1] < q[2] && de5(1, 0.69).han === 15000, q.join()); }
    { let xau = 0; for (let h = 0; h < 100; h++) { const d = de5(h, KS[h % 3], 16 + h % 3); if (d.hat.some(x => x.t0 < 0 || x.t0 + d.bay > d.han || (x.tap ? x.h === d.hanh : x.h !== d.hanh))) xau++; } y('M5: mọi hạt tới giữa trước khi hết giờ; hạt tạp khác hành', !xau, xau); }
    { const d = de5(1, 0.69), h = d.hat.find(x => x.tap), ben = x => (x ? 0.75 : 0.25), p = TRO.mo(d); p.nhap({ t: h.t0 + 10, kieu: 'cham', x: ben(h.ben) }); p.nhap({ t: h.t0 + 11, kieu: 'nha' }); p.nhap({ t: h.t0 + 12, kieu: 'cham', x: ben(1 - h.ben) }); p.toi(h.t0 + 30); const trai = d.hat.some(x => x.tap && x.ben !== h.ben && x.t0 <= h.t0 + 12 && h.t0 + 12 < x.t0 + d.bay); y('M5: chạm đúng nửa thì tan, chạm nửa trống là trượt −5', p.tt.a[d.hat.indexOf(h)] === 1 && p.tt.truot === (trai ? 0 : 1) && p.diem() === 100 - 5 * p.tt.truot, p.tt.truot + ' / ' + p.diem()); }
    // chạm bừa: mọi nhịp đều từ 30 ms tới 3 s (luân hai bên, một bên, ngẫu nhiên), mỗi nấc và độ chắc 40 bài
    { const cao = {}; for (const nac of [16, 17, 18]) for (const k of KS) { const ds = []; for (let h = 0; h < 40; h++) ds.push(de5(h, k, nac)); let max = -999;
        for (const nhip of [30, 60, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900, 1000, 1200, 1500, 2000, 3000]) for (const kieu of ['luan', 'trai', 'phai', 'bua']) { let tong = 0; for (const d of ds) { const ev = []; for (let t = nhip / 2, j = 0; t < d.han; t += nhip, j++) { const x = kieu === 'trai' ? 0.2 : kieu === 'phai' ? 0.8 : kieu === 'luan' ? (j % 2 ? 0.8 : 0.2) : r() < 0.5 ? 0.2 : 0.8; ev.push({ t, kieu: 'cham', x }, { t: t + 1, kieu: 'nha', x }); } const z = TRO.choi(d, ev).diem(); tong += z >= D.moc.dat ? 1 : 0; } max = Math.max(max, tong / ds.length); }
        cao[nac + '/' + k] = max; }
      y('M5: chạm bừa theo nhịp thì Hỏng (nhịp lợi nhất qua không quá 15 % số bài)', Object.values(cao).every(x => x <= 0.15), JSON.stringify(cao)); }
    { let q = 0; for (let h = 0; h < 100; h++) { const d = de5(h, 0.95, 18), ev = []; for (let t = 0; t < d.han; t += 40) ev.push({ t, kieu: 'cham', x: (t / 40) % 2 ? 0.8 : 0.2 }, { t: t + 1, kieu: 'nha' }); if (TRO.choi(d, ev).diem() >= D.moc.dat) q++; } y('M5: chạm liên tục luôn Hỏng', !q, q); }
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => k.startsWith('tht.')), Object.keys(window.LOI.thieu).join());
  },
  // Bước 6.11 đợt T5, T7 (the_gioi/185 §3.4, §3.12, §6 mục 8 + 10): «Luôn tự vận», trò ở luyện hoá vật (M5) và lĩnh ngộ công pháp (M6)
  dot611d(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(1);
    const THT = window.THT, TRO = window.TRO, UI = window.TROUI, P = TRO.D.phu, mx = G('mx'), sach = () => window.QUEN.forEach(f => f()), gan = (a, b) => Math.abs(a - b) < 1e-9;
    S.ay = null; S.dang = null; const goc = TG.chup(), tp = Object.values(KN.BY).find(k => k.loai === 'tam_phap'), thanh = n => Object.keys((TUH.CF.chang.find(x => n <= x[0]) || [])[1]);
    const tat0 = DP.loTin; DP.loTin = () => false;
    const vao = n => { UI.dong(); THT.nguoi = false; TG.khoiPhuc(goc); sach(); n = TUH.bacCua(n).a; datNac(n); S.th = { tien: {}, nac: n }; S.tht = { gap: { M5: 1, M6: 1 } }; S.thuong = []; S.tac_nghen = null; S.bac = 800; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.ngoTH = true; S.ngo = 47; S.kn[tp.id] = { tang: tp.so_tang || 1, td: 0 }; DP.danCo().forEach(x => { delete S.tui[x.ten]; }); thanh(n).forEach(t => { S.th.tien[t] = 0; }); THT.dong(); THT.nguoi = true; };
    const chi = () => Math.round(TUH.CF.tam * mx('tam_luc')), diemEp = v => { UI.dang.phien.diem = () => v; UI.ketThuc(); };
    y('bảng phu: luyện hoá M5, lĩnh ngộ M6, hơn quá một đại cảnh giới thì bỏ; 70 / 120 / 10 / 10', [P.lh, P.ln, P.chenh, P.lh_hong, P.lh_vien, P.ln_hong, P.ln_vien].join() === 'M5,M6,1,70,120,10,10');
    // ---- luyện hoá ----
    let T, V, NAP; const lh = n => { vao(n); T = thanh(n)[0]; const x = TUH.dsVat(T).find(v => v.nap); V = x.it.ten; NAP = x.nap; S.tui[V] = 3; };
    const trang = () => [S.th.tien[T], S.tui[V], S.tam, (S.th.d || {})[T]].join('|'), tron = x => Math.round(x * 10) / 10;
    lh(3); const t0 = S.tam; TUH.luyenHoa(T, V); const chuan = trang();
    y('gọi TUH.luyenHoa thẳng (không qua giao diện): nạp như cũ, không bảng', S.th.tien[T] === tron(NAP) && S.tui[V] === 2 && t0 - S.tam === chi() && !THT.phu() && !UI.dang && !S.tht.dang, chuan);
    lh(3); THT.luyenHoa(T, V); { const p = THT.phu(), h = THT.html(); y('nút Luyện hoá, vật cùng dải: ra bảng M5, chưa trừ gì; có Để sau, ô tuỳ chọn, dòng vùng đúng, không có nút đóng ép', p && p.ma === 'M5' && S.tui[V] === 3 && S.tam === mx('tam_luc') && /data-v="choi"/.test(h) && /data-v="van"/.test(h) && /data-v="dong"/.test(h) && /data-tuy="vat"/.test(h) && /vùng đúng rộng/.test(h) && !/chắc khoảng/.test(h), h.slice(0, 80)); }
    THT.dong(); y('Để sau: không mất gì', !THT.phu() && S.tui[V] === 3 && S.tam === mx('tam_luc'));
    THT.luyenHoa(T, V); THT.tuVan(); y('Tự vận: đúng như nút cũ, không gieo', trang() === chuan && !THT.phu(), trang() + ' / ' + chuan);
    lh(3); delete S.tht.gap; THT.luyenHoa(T, V); y('lần đầu gặp M5: phải thử tay trước', /data-v="thu"/.test(THT.html()) && !/data-v="choi"/.test(THT.html())); THT.thuTay(); { const g = S.tui[V]; diemEp(100); y('… thử tay không tốn vật, tinh lực; xong có Vận công', g === 3 && S.tui[V] === 3 && S.tam === mx('tam_luc') && /data-v="choi"/.test(THT.html())); }
    for (const [diem, he, ten] of [[95, 120, 'Viên 120 %'], [75, 100, 'Đạt nạp đủ'], [10, 70, 'Hỏng 70 %']]) {
      lh(3); THT.luyenHoa(T, V); const ok = THT.vanCong(), d = S.tht.dang, mat = S.tui[V] === 2 && mx('tam_luc') - S.tam === chi(), tay = LUU.save('1'); const hai = THT.vanCong() === false && THT.tuVan() === null; diemEp(diem);
      y('Vận công luyện hoá: ' + ten + '; vật và tinh lực trừ đúng một lần lúc bắt đầu, đang chơi không lưu tay', ok && d && mat && !tay && hai && gan(S.th.tien[T], tron(NAP * he / 100)) && S.tui[V] === 2 && mx('tam_luc') - S.tam === chi() && gan(S.th.d[T], NAP) && !S.tht.dang && LUU.save('1') === true && !THT.phu(), trang());
    }
    lh(3); S.th.tien[T] = TUH.CF.nguong - 1; THT.luyenHoa(T, V); THT.vanCong(); diemEp(100); y('Viên vẫn chặn ở ngưỡng', S.th.tien[T] === TUH.CF.nguong, S.th.tien[T]);
    lh(3); THT.luyenHoa(T, V); THT.vanCong(); { LUU.load('auto'); y('tải lại giữa bài luyện hoá: Hỏng (70 %), vật mất một lần, tinh lực không trừ thêm', gan(S.th.tien[T], tron(NAP * 0.7)) && S.tui[V] === 2 && mx('tam_luc') - S.tam === chi() && !S.tht.dang && !UI.dang && S.tht.hong['lh:' + V + S.nac] === 1 && /Bỏ dở/.test(THT.ui.kq), trang()); const a = trang(); LUU.load('auto'); y('… tải lần nữa không phạt lần hai', trang() === a && S.tht.hong['lh:' + V + S.nac] === 1, trang()); }
    lh(3); THT.luyenHoa(T, V); THT.vanCong(); const de1 = JSON.stringify(UI.dang.de); diemEp(100); THT.dong(); S.tam = mx('tam_luc'); THT.luyenHoa(T, V); THT.vanCong(); y('lần luyện hoá sau: bài khác', JSON.stringify(UI.dang.de) !== de1); UI.dong();
    lh(3); THT.luyenHoa(T, V); THT.vanCong(); { const o = UI.dang; UI.dong(); o.loi(); y('phần vẽ hỏng giữa bài: như Tự vận (nạp đủ)', gan(S.th.tien[T], tron(NAP)) && !S.tht.dang); }
    // điều kiện chênh cảnh giới
    { const L = []; for (const [n, co] of [[8, 1], [12, 1]]) { lh(n); const d = TUH.daiThanh(T), cu = KN.daiNac(S.nac); THT.luyenHoa(T, V); if (!!THT.phu() !== (cu - d <= 1)) L.push(n + ':' + cu + '-' + d); } y('dải thanh lấy đúng thang đại cảnh giới', !L.length && (lh(3), TUH.daiThanh(T) === KN.daiNac(3)), L.join()); }
    { lh(3); const d = TUH.daiThanh; TUH.daiThanh = () => KN.daiNac(S.nac) - 2; THT.luyenHoa(T, V); const a = !THT.phu() && S.tui[V] === 2; TUH.daiThanh = () => KN.daiNac(S.nac) - 1; THT.luyenHoa(T, V); const b = !!THT.phu(); THT.dong(); TUH.daiThanh = () => KN.daiNac(S.nac) + 3; THT.luyenHoa(T, V); const c = !!THT.phu(); TUH.daiThanh = d; y('vật thấp hơn quá một đại cảnh giới: nạp ngay; thấp hơn một, hoặc cao hơn: có trò', a && b && c, [a, b, c].join()); }
    // ---- lĩnh ngộ ----
    let K; const ln = (n, hon) => { vao(n); K = Object.values(KN.BY).find(k => k.loai === 'vo_ki' && KN.dai(k) === KN.daiNac(n) - (hon || 0) && k.so_tang >= 4 && !KN.thieuCs(k, 2).length && !(window.BCP && BCP.moc(k).includes(2)) && KN.duTang(k, 2)); if (!K) return false; S.kn[K.id] = { tang: 1, td: 99 }; S.kn_van = [tp.id]; return true; };
    const s = () => S.kn[K.id], luyen = () => KN.tu(K.id, 1, 'luyen_tap', '');
    y('có võ kĩ cùng dải để thử', ln(3));
    THT.nguoi = false; luyen(); const sau = s().td; y('mã gọi KN.tu khi chưa có người bấm: lên tầng như cũ', s().tang === 2 && !S.tht.ln && !THT.phu(), s().tang + ' ' + sau);
    ln(3); luyen(); { const p = THT.phu(), h = THT.html(); y('thanh đầy: chưa lên tầng, ra bảng M6 (không có Để sau), phần thừa giữ nguyên', s().tang === 1 && gan(s().td, sau + 100) && p && p.ma === 'M6' && /data-v="choi"/.test(h) && /data-v="van"/.test(h) && !/data-v="dong"/.test(h) && !S.tht.dang && LUU.save('1') === true, s().tang + ' ' + s().td); }
    THT.tuVan(); y('Tự vận: lên tầng, thanh đúng như khi không có trò', s().tang === 2 && gan(s().td, sau) && !THT.phu(), s().td);
    for (const [diem, tang, td, ten] of [[95, 2, () => Math.max(sau, 10), 'Viên: tầng sau từ 10 %'], [75, 2, () => sau, 'Đạt: lên tầng như cũ'], [10, 1, () => 90, 'Hỏng: không lên, thanh còn 90 %']]) {
      ln(3); luyen(); const tam = S.tam, ok = THT.vanCong(), khoa = LUU.save('1'); diemEp(diem); y('Vận công lĩnh ngộ. ' + ten + '; không tốn tinh lực', ok && !khoa && s().tang === tang && gan(s().td, td()) && S.tam === tam && !S.tht.dang && !THT.phu(), s().tang + ' ' + s().td);
    }
    ln(3); luyen(); THT.vanCong(); LUU.load('auto'); y('tải lại giữa bài lĩnh ngộ: Hỏng một lần', s().tang === 1 && s().td === 90 && !S.tht.dang && !THT.phu() && S.tht.hong['ln:' + K.id + ':2'] === 1, s().tang + ' ' + s().td);
    LUU.load('auto'); y('… tải lần nữa không phạt thêm', s().td === 90 && S.tht.hong['ln:' + K.id + ':2'] === 1);
    ln(3); luyen(); LUU.save('auto'); LUU.load('auto'); y('tải lại khi bảng lĩnh ngộ đang chờ (chưa bấm): bảng còn, không phạt', s().tang === 1 && s().td >= 100 && !!THT.phu() && !Object.keys(S.tht.hong || {}).length);
    THT.datTu('vat', true); y('bật «Luôn tự vận khi luyện hoá, lĩnh ngộ»: bài đang chờ lên tầng luôn', s().tang === 2 && gan(s().td, sau) && !THT.phu());
    s().td = 99; luyen(); y('… lần sau lên tầng ngay, không bảng', s().tang >= 3 || s().td < 100 && !THT.phu());
    { LUU.save('auto'); LUU.load('auto'); y('… tuỳ chọn lưu cùng ván', S.tht.tu.vat === 1); lh(3); S.tht.tu = { vat: 1 }; THT.luyenHoa(T, V); y('… luyện hoá nạp ngay, không bảng', !THT.phu() && S.tui[V] === 2); THT.datTu('vat'); y('… tắt lại được', !S.tht.tu.vat && (THT.luyenHoa(T, V), !!THT.phu())); THT.dong(); }
    y('có võ kĩ thấp hơn hai đại cảnh giới để thử', ln(8, 2)); luyen(); y('võ kĩ thấp hơn quá một đại cảnh giới: lên tầng ngay, không bảng', s().tang === 2 && !THT.phu() && !(S.tht.ln && S.tht.ln[K.id]), s().tang + ' ' + s().td);
    ln(5, 1); luyen(); y('… thấp hơn đúng một thì vẫn có trò', !!THT.phu() && s().tang === 1); THT.tuVan();
    { ln(3); const m = BCP.moc(K); s().tang = m[0] - 1; s().td = 99; y('tầng bình cảnh: không có trò', (luyen(), !(S.tht.ln && S.tht.ln[K.id]) && !THT.phu()), s().tang + ' ' + s().td); }
    // đường hấp thụ mô phỏng và vận công lâu ngày
    ln(3); S.hap = { muc: null, kn: { [K.id]: { tang: 2, td: 0 } } }; HT.doKn(K.id, 1); y('hấp thụ lĩnh ngộ: cũng chờ trò, giữ kho', !!THT.phu() && s().tang === 1 && !!S.hap.kn[K.id], s().tang + ' ' + s().td); THT.vanCong(); diemEp(0); y('… hỏng: thanh 90 %, phần trong kho còn nguyên để hấp thụ lại', s().td === 90 && gan(HT.conKn(K.id), 10), HT.conKn(K.id));
    THT.dong(); HT.doKn(K.id, 10); THT.tuVan(); y('… hấp thụ lại, Tự vận: đạt mức, kho tự xoá', s().tang === 2 && !S.hap.kn[K.id], s().tang + ' ' + s().td);
    { vao(8); const k2 = Object.values(KN.BY).find(k => k.loai === 'tam_phap' && KN.dai(k) >= KN.daiNac(8) - 1 && k.so_tang >= 4 && KN.duTang(k, 2) && !BCP.moc(k).includes(2)); S.kn = { [k2.id]: { tang: 1, td: 99.9 } }; S.kn_van = [k2.id]; DP.tuTang(S, 5); y('vận công lâu ngày (tâm pháp): người chơi cũng chờ trò', !!(S.tht.ln || {})[k2.id] && S.kn[k2.id].tang === 1, S.kn[k2.id].td); }
    // ---- NPC, mô phỏng ----
    { ln(3); const p = { id: 'x', nac: 3, kn: { [K.id]: { tang: 1, td: 100 } } }; const n = KN.leo(K, p.kn[K.id], p); y('NPC: lên tầng ngay', n === 1 && p.kn[K.id].tang === 2 && !S.tht.ln); TG.ngam = true; luyen(); const a = s().tang === 2 && !S.tht.ln; lh(3); THT.luyenHoa(T, V); const b = S.tui[V] === 2 && !THT.phu(); TG.ngam = false; y('bản sao mô phỏng: lên tầng, nạp như cũ', a && b); }
    { const mo0 = UI.mo; let n = 0; UI.mo = function () { n++; return mo0.apply(this, arguments); }; vao(3); MP.chay('tu_luyen', { im: true }); vao(3); sauThang(2); y('mô phỏng, NPC sống 2 tháng: không mở trò, không treo bài chờ', n === 0 && !S.tht.dang); UI.mo = mo0; }
    // ---- «Luôn tự vận» ở ngưỡng ----
    const toi = n => { vao(n); thanh(n).forEach(t => { S.th.tien[t] = 50; }); }, g0 = THT.gieo, nk = []; const log0 = window.log; window.log = function (t) { nk.push(String(t)); return log0.apply(this, arguments); };
    toi(3); render(); y('mặc định tắt: tới ngưỡng không tự gieo', !S.th.mg && TUH.choNguong() && !(S.tht.tu || {}).ng);
    y('bảng ngưỡng và Đạo tu có ô bật', (THT.moi(), /data-tuy="ng"/.test(THT.html())) && /data-tu="ng"/.test(TUH.html()));
    THT.gieo = () => 0; { const t = S.tam; THT.datTu('ng', true); y('bật: tự gieo ngay, ghi nhật ký, không hiện bảng, tinh lực trừ một lần', S.th.mg === true && t - S.tam === chi() && !S.tht.dang && !UI.dang && !THT.ui.mo && nk.some(x => /Luôn tự vận/.test(x)), t - S.tam); }
    toi(3); S.tht.tu = { ng: 1 }; THT.gieo = () => 0.999; render(); y('gieo trượt: thanh −10 %, sổ hỏng 1, không gieo lại liền', !S.th.mg && S.th.tien[thanh(3)[0]] === 40 && S.tht.hong['ng' + S.nac] === 1, S.th.tien[thanh(3)[0]]);
    THT.gieo = () => 0; toi(3); S.tht.tu = { ng: 1 }; TT.nang('ca kiểm', 1); nk.length = 0; render(); render(); y('đang bị thương: chờ lành, báo một lần', !!TT.cur() && !S.th.mg && S.tam === mx('tam_luc') && nk.filter(x => /đang bị thương, chờ lành/.test(x)).length === 1, nk.length);
    S.thuong = []; render(); y('… lành thì tự gieo', S.th.mg === true);
    toi(3); S.tht.tu = { ng: 1 }; S.tam = 0; nk.length = 0; render(); render(); sauThang(0); y('thiếu tinh lực: chờ, ghi đúng một dòng', !S.th.mg && nk.filter(x => /chưa đủ tinh lực/.test(x)).length === 1); S.tam = mx('tam_luc'); render(); y('… đủ tinh lực thì gieo', S.th.mg === true);
    { const dan = () => { const v = (DP.dk().vat_pham_ho_tro || []).map(id => DATA_HE.vat_pham_tien_trinh.find(x => x.id === id)).find(Boolean); S.tui[v.ten] = 2; return v.ten; }; toi(3); let v = dan(); S.tht.tu = { ng: 1 }; render(); y('đan: mặc định không dùng', S.th.mg && S.tui[v] === 2); toi(3); v = dan(); S.tht.tu = { ng: 1, dan: 1 }; render(); y('… bật tuỳ chọn đan thì dùng một viên', S.th.mg && S.tui[v] === 1, S.tui[v]); }
    { vao(4); thanh(4).forEach(t => { S.th.tien[t] = 100; }); S.th.mg = true; S.tht.tu = { ng: 1 }; const t = TH.idx(); render(); y('phá quan vẫn hỏi: không tự bế quan', !S.tht.dang && !S.th.banBo && TH.idx() === t); }
    toi(3); S.tht.tu = { ng: 1 }; S.dang = {}; THT.tuDong(); const bn = !S.th.mg; S.dang = null; y('đang giữa sự kiện thì chờ', bn);
    THT.gieo = g0; window.log = log0; DP.loTin = tat0; UI.dong(); THT.nguoi = null;
    y('chữ lấy theo mã khoá, không thiếu', !Object.keys(window.LOI.thieu).some(k => k.startsWith('tht.')), Object.keys(window.LOI.thieu).join());
  },
  dot611tat(search, i) {
    napVao(search == null ? '?dd=1&tro=0' : search, +i || 0); AY.bom(); sauThang(1); datNac(3); S.ay = null; S.dang = null; S.tam = G('mx')('tam_luc'); S.th = { tien: {}, nac: 3 }; const T = Object.keys(TUH.CF.chang.find(x => 3 <= x[0])[1]); T.forEach(t => { S.th.tien[t] = 50; });
    THT.moi(); const h = THT.html(); y('?tro=0: bảng chỉ có Tự vận, không nhắc trò', !window.TRO.bat && /data-v="van"/.test(h) && !/data-v="(choi|thu)"/.test(h) && !/Vận công:/.test(h)); y('… Vận công, Thử tay gọi thẳng cũng không mở', !THT.vanCong() && !THT.thuTay() && !window.TROUI.dang && !(S.tht && S.tht.dang));
    const u = THT.gieo('ng') < THT.k(S, 'ng'), r = THT.tuVan(); y('… Tự vận như trước', r && r.dat === u && r.bac !== 'vien' && T.every(t => S.th.tien[t] === (u ? 50 : 40))); y('… không khoá lưu tay', !THT.khoaLuu() && LUU.save('1') === true); THT.dong();
    { THT.nguoi = true; const t = T[0], v = TUH.dsVat(t).find(x => x.nap); S.th.tien[t] = 0; S.tui[v.it.ten] = 2; S.tam = G('mx')('tam_luc'); THT.luyenHoa(t, v.it.ten); y('… luyện hoá từ nút: nạp ngay, không bảng', S.tui[v.it.ten] === 1 && S.th.tien[t] === v.nap && !THT.phu());
      const k = Object.values(KN.BY).find(k => k.loai === 'vo_ki' && KN.dai(k) === KN.daiNac(3) && k.so_tang >= 4 && !KN.thieuCs(k, 2).length && KN.duTang(k, 2) && !BCP.moc(k).includes(2)); S.kn[k.id] = { tang: 1, td: 99 }; KN.tu(k.id, 1, 'luyen_tap', ''); y('… lĩnh ngộ: lên tầng ngay', S.kn[k.id].tang === 2 && !(S.tht && S.tht.ln)); THT.nguoi = null; } sauThang(3); y('… chạy tiếp 3 tháng', true);
  },
  dot63tat(search, i) {
    napVao(search == null ? '?dd=1&dc=0' : search, +i || 0); datNac(3); S.th = { tien: {}, nac: 3 }; Object.keys(TUH.CF.chang.find(x => 3 <= x[0])[1]).forEach(t => { S.th.tien[t] = 50; }); const h = TUH.html();
    y('?dc=0: về hai nút Đạt / Hỏng cũ', !window.THT.bat && /data-mg="1"/.test(h) && !/data-tht/.test(h)); TUH.miniGame(true); y('… Đạt là qua', S.th.mg === true); sauThang(3); y('… chạy 3 tháng, NPC không có sổ hỏng', !NPCS.some(p => p.thn && (p.thn.hong || p.thn.gT != null)) && !S.tht);
  },
  // Bước 6.2: mô phỏng bước theo tháng (the_gioi/183 đợt X9)
  dot62(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0); AY.bom(); sauThang(1);
    const MP = window.MP, mx = G('mx'), dd1 = /dd=1/.test(search == null ? '?dd=1' : search), sach = () => window.QUEN.forEach(f => f());
    const san = n => { if (n) datNac(n); S.ay = null; S.dang = null; S.chet = false; S.mp_ngay = null; S.mp_bao = null; S.bac = 800; S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.thuong = []; };
    san(); if (S.ts) S.ts.w = []; const goc = TG.chup(), ve = n => { TG.khoiPhuc(goc); sach(); san(n); };
    const chu = r => r.ds.flatMap(d => d.dong || []).map(d => d.t).join('\n'), gon = r => { const o = Object.assign({}, r); delete o.ms; return JSON.stringify(o); }, bao = (hid, o) => MP.chay(hid || 'tu_luyen', Object.assign({ im: true }, o));
    // trạng thái ngoài phần mô phỏng được phép đổi (phí, báo cáo, tin vào Sổ thiên cơ và nơi nghe đồn theo tin, hiểu biết đột phá)
    const DUOC = ['bac', 'tam', 'huong', 'mp_dem', 'mp_ngay', 'mp_bao', 'mp_ls', 'tin', 'tin_id', 'dp', 'tin_tg', 'sm', 'log'], khac = (a, b) => { const x = JSON.parse(a), y2 = JSON.parse(b), L = Object.keys(x).filter(k => k !== 'S' && JSON.stringify(x[k]) !== JSON.stringify(y2[k])); [...new Set(Object.keys(x.S).concat(Object.keys(y2.S)))].forEach(k => { if (!DUOC.includes(k) && JSON.stringify(x.S[k]) !== JSON.stringify(y2.S[k])) L.push('S.' + k); }); return L; };
    y('mặc định bước theo tháng; tầm nghe 1, 2, 2, 4, 6 tháng theo đại cảnh giới', MP.CF.thang && [2, 6, 9, 13, 17].map(n => { S.nac = n; return MP.sauThang(); }).join() === '1,2,2,4,6');
    // thực tại
    ve(); const v0 = TG.van(), b0 = S.bac, r1 = bao(), v1 = TG.van();
    y('Ngoại Luyện: nghe đúng một tháng, dừng vì hết tầm', !r1.err && r1.so_thang === 1 && r1.loai_dung === 'tam' && r1.den === goc.S.ngay + 30, r1.dung + ', ' + r1.ms + ' ms');
    y('thực tại không đổi ngoài phí, báo cáo, tin', !khac(v0, v1).length && S.bac === b0 - r1.phi.bac && TH.idx() === TH.idx(goc.S.ngay), khac(v0, v1).join());
    // sổ ngoài S: mô phỏng xong đưa S về như chưa mô phỏng, KHÔNG xoá bộ nhớ tạm, chơi tiếp phải y như ván chưa từng mô phỏng
    { ve(); const c = TG.chup(); sauThang(3); const a = TG.van(); TG.khoiPhuc(c); sach(); bao(); TG.khoiPhuc(c); sauThang(3); y('chơi tiếp 3 tháng sau khi mô phỏng: y hệt ván không mô phỏng (cả bộ nhớ tạm ngoài trạng thái)', TG.van() === a, khac(a, TG.van()).join()); }
    // tất định
    { ve(); const a = gon(bao()); ve(); const b = gon(bao()); y('cùng hạt, cùng lúc: báo cáo y hệt', a === b); }
    // tháng kế: so thế giới trong bản sao ngay sau lượt sang tháng với ván thật
    // NPC tiêu tháng của mình theo nhịp người chơi tiêu tinh lực (nhu_cau.js), nên «không can thiệp» = tháng này người chơi và bản sao cùng không làm thêm gì: tinh lực đã cạn, chỉ còn sang tháng
    { const xem = () => NPCS.filter(p => !p.vo).map(p => [p.id, p.node, p.nac, p.bac, p.chet ? 1 : 0, p.bt || 0, p.giam || 0, p.ngo || 0, p.nha || '']), tq = TH.thangQua, so = (can, k) => { let mau = null, lech = null;
        const dat = () => { ve(); if (can) { S.tam = MP.phi().tam + 1; TH.dongBo(); } }; dat(); TH.thangQua = function () { const r = tq.apply(this, arguments); if (TG.ngam && !mau) { mau = xem(); lech = RNG.lech; } return r; }; let r; try { r = bao('nghi_duong'); } finally { TH.thangQua = tq; }
        dat(); S.tam -= r.phi.tam; S.bac -= r.phi.bac; TH.thangQua(); const that = xem(); return { lech, tong: that.length, khac: that.filter((x, j) => k.some(q => JSON.stringify(x[q]) !== JSON.stringify((mau[j] || [])[q]))).length }; };
      const a = so(true, [0, 1, 2, 3, 4, 5, 6, 7, 8]); y('tháng kế, không can thiệp: mọi NPC trong mô phỏng khớp ván thật (nơi ở, nấc, bạc, sống chết, thương, giam)', a.lech === 0 && a.khac === 0, 'khác ' + a.khac + '/' + a.tong);
      const b = so(false, [1, 2, 4, 5, 6]); y('… mô phỏng đầu tháng (bản sao làm việc của nó) rồi ván thật để trống cả tháng: vẫn khớp hầu hết (trừ bạc)', b.lech === 0 && b.khac <= b.tong * 0.1, 'khác ' + b.khac + '/' + b.tong); }
    // cú ập lúc sang tháng
    { const no = () => { ve(); S.bac = 800; S.vayT = { no: 60, t: TH.idx() - TTR.CF.han }; }; no(); const r = bao(); y('siết nợ quá hạn lúc sang tháng: mô phỏng tháng ngay trước thấy, thực tại chưa bị', /Tiền trang siết nợ quá hạn/.test(chu(r)) && !!S.vayT, r.dung);
      no(); S.log = []; TH.thangQua(true); y('… ván thật sang tháng thì đúng là bị siết', !S.vayT && S.log.some(l => /Tiền trang siết nợ quá hạn/.test(l.t))); }
    { const p = NPCS.find(x => x && !x.vo && !x.chet && x.node === S.node) || NPCS.find(x => x && !x.vo && !x.chet), san2 = () => { ve(); if (S.ts) { S.ts.w = []; } else S.ts = { w: [], n: 0, last: -9, vend: {} }; S.ts.w.push({ id: 'hthu', sp: p.id, loai: 'cuop', tier: 0, lv: S.nac, due: S.ngay + 30, st: 'bao' }); };
      san2(); const r = bao(); y('kẻ tới cướp đúng tháng sau: mô phỏng dừng ở lúc bị tìm tới, hỏi cách đáp', r.loai_dung === 'ay' && r.cho && r.cho.ops.length > 1 && r.cho.npc === p.id && r.so_thang === 1 && !S.ay, r.dung);
      y('… tin vào Sổ thiên cơ', G('tinChuan')().some(x => x.khoa === 'mp_ay:' + p.id && x.nguon === 'mo_phong'));
      const j = r.cho ? r.cho.ops.findIndex(x => /Bỏ chạy/.test(x)) : -1, k = MP.tiep(j, { im: true }); y('… chọn xong nghe tiếp tới hết tầm, không tính phí lần nữa', !k.err && ['tam', 'chet', 'trong_thuong', 'ay', 'lua_chon', 'mau_thap'].includes(k.loai_dung) && k.so_thang === 1 && S.bac === 800 - r.phi.bac, k.dung);
      san2(); TH.thangQua(true); y('… ván thật sang tháng: đúng kẻ đó tìm tới', !!S.ay && S.ay.npc === p.id); }
    { const doi = () => { ve(); S.bac = 0; S.tui = {}; S.nhin = SK.han(S) + 1; S.anThit = null; }, p0 = SK.CF.pChet; SK.CF.pChet = 1; const tq = TH.thangQua, phi0 = MP.phi, lt = MPS.CF.lam;
      MP.phi = () => ({ bac: 0, tam: 0 }); TH.thangQua = function () { if (TG.ngam) { S.bac = 0; S.tui = {}; } return tq.apply(this, arguments); };   // giữ túi rỗng: nhân vật trong bản sao không xoay ra tiền kịp
      doi(); const r = bao(); TH.thangQua = tq; MP.phi = phi0; y('chết đói lúc sang tháng: mô phỏng thấy, nói rõ vì sao chết', r.chet && /chết đói/.test(r.dung) && /chết đói/.test(chu(r)) && !S.chet, r.dung);
      y('… chết trong mô phỏng vẫn có thưởng, thực tại còn sống', r.thuong.length > 0 && !S.chet);
      doi(); TH.thangQua(true); y('… ván thật không xoay được thì chết thật', S.chet === true); S.chet = false; document.body.children.filter(x => x.id === 'chet').forEach(x => x.remove && x.remove()); SK.CF.pChet = p0; }
    // tầm dài hơn: lệch dần từ tháng thứ hai, không quá tầm
    { const L = [], tq = TH.thangQua; let gh = []; TH.thangQua = function () { if (TG.ngam) gh.push([RNG.lech, S.khi_van]); return tq.apply(this, arguments); };
      try { for (const n of dd1 ? [6, 13] : [6]) { ve(n); S.mp_tc = true; gh = []; const r = bao(); S.mp_tc = false; L.push([n, MP.sauThang(), r.so_thang, r.loai_dung, r.td.kv0, gh.map(x => Math.round(x[0] * 1000) / 1000).join('/'), r.ms, gh.slice()]); } } finally { TH.thangQua = tq; }
      y('Nội Kình trở lên: không quá tầm; chưa chết thì nghe đủ tầm', L.every(x => x[2] <= x[1] && (x[3] !== 'tam' || x[2] === x[1])), JSON.stringify(L.map(x => x.slice(0, 7))));
      y('tháng đầu không lệch, từ tháng thứ hai lệch và khí vận trong bản sao tụt dần', L.every(x => x[7][0][0] === 0 && x[7][0][1] === x[4] && x[7].slice(1).every(z => z[0] > 0 && z[1] < x[4])) && L.some(x => x[7].length > 1)); }
    // mỗi tháng một lần
    { ve(); const r = bao(); MP.nhan('bo'); const lan2 = bao(); TH.thangQua(true); S.ay = null; S.dang = null; S.bac = 800; const lan3 = bao(); y('mỗi tháng một lần; sang tháng thì mô phỏng lại được', !r.err && !!lan2.err && !lan3.err, lan2.err); }
    // báo theo tháng
    { ve(); S.log = []; const r = MP.chay('tu_luyen'), khung = MP.html(Object.assign({}, r, { ds: [], tin: [], thuong: [] })).replace(/<[^>]+>/g, ' '), gt = SH.html().replace(/<[^>]+>/g, ' ');
      y('báo cáo gom theo tháng: mỗi tháng một mục, đúng thứ tự', r.ds.length >= 1 && r.ds.every(d => (d.n - 1) % 30 === 0) && r.ds.every((d, j) => !j || d.n > r.ds[j - 1].n), r.ds.map(d => mocThang(d.n)).join(', '));
      y('không nói số ngày lẻ; chữ lấy theo mã khoá', !/\d+ ngày|theo từng giờ|theo ngày/.test(khung + gt + S.log.map(l => l.t).join(' ')) && !Object.keys(window.LOI.thieu).some(k => k.startsWith('mp.')) && /1 tháng tới/.test(khung) && /Bạn nghe được 1 tháng tới/.test(gt), (S.log.find(l => /Mô phỏng \(/.test(l.t)) || {}).t); }
    { ve(); S.dang = null; const ls = [{ ngay: 1, ten: 'cũ', so_ngay: 45, dung: 'x' }], r = bao(); S.mp_ls = ls; const h = MP.html(Object.assign({}, r, { so_thang: undefined })); y('báo cáo trong bản lưu cũ (chỉ có số ngày) vẫn đọc được bằng tháng', /2 tháng tới/.test(h) && /1 tháng tới/.test(h)); }
  },
  dot62tat(search, i) {
    napVao(search == null ? '?dd=1&mpt=0' : search, +i || 0); sauThang(1); S.ay = null; S.dang = null; S.bac = 800; const v = JSON.stringify([NPCS, REL]), r = MP.chay('tu_luyen', { im: true });
    y('?mpt=0: quay lại cách cũ, chạy tới khi gục hoặc phải chọn', !MP.CF.thang && !r.err && r.loai_dung !== 'tam' && r.so_ngay > 0 && r.td.sau === 20, r.dung + ', ' + r.so_ngay + ' ngày'); y('thực tại không đổi', v === JSON.stringify([NPCS, REL]));
    y('lời giới thiệu theo cách cũ', /Chạy tới khi gục/.test(SH.html()));
  },
  dot61(search, i) {
    search = search == null ? '?dd=1' : search; const lang = +i || 0; napVao(search, lang);
    const ch = n => { for (let m = 0; m < n; m++) { S.bac = Math.max(S.bac, 500); S.chet = false; S.dang = null; TH.thangQua(true); } }, vao = (h, l) => { M.batDau(l == null ? null : l, h); return S.node; };
    const nguoi = () => JSON.stringify(NPCS.map(p => [p.ten, p.cv, p.node, p.nac, p.tinh])), tg = () => JSON.stringify([S.node, S.khu_an, S.sktg.lich, REL]) + nguoi();
    y('bộ kiểm mặc định chạy ở hạt 1', S.hat === 1 && NPC_SEED === 1, `hạt ${S.hat}, số trộn ${NPC_SEED}`);
    // thợ rèn: số trước khi gom (mã 294881c)
    const F = S.cs.VIT, tc = { ren_duc: 40, hoa: 30, tho: 25, quyen: 25, dao: 20 };
    y('thợ rèn: bạc, túi, khí vận', S.vai === 'Thợ rèn' && S.bac === 60 && JSON.stringify(S.tui) === '{"Thuốc cầm máu":1,"Sắt Thô":4,"Đá Mài":2}' && S.khi_van === 55);
    y('thợ rèn: tư chất gốc', Object.keys(tc).every(k => S.tc[k] === tc[k]) && Object.keys(S.tc).every(k => tc[k] || (S.tc[k] >= 5 && S.tc[k] <= 20)), JSON.stringify(S.tc));
    y('thợ rèn: chỉ số gốc lệch sức +2, bền +1, tinh −1 trên nền 8', Math.abs(S.cs.STR / F - 1.25) < 0.01 && Math.abs(S.cs.END / F - 1.125) < 0.01 && Math.abs(S.cs.PER / F - 0.875) < 0.01 && S.cs.AGI === F && S.cs.SPR === F, JSON.stringify(S.cs));
    y('thợ rèn: ngộ bốc 22–26', [0, 0.5, 0.999].every(r => { const n = NHQ.ngoNguoiChoi('Thợ rèn', () => r); return n >= 22 && n <= 26; }));
    y('thợ rèn: bị săn 0,4, mị lực 40, thân phận thủ công, có lò rèn ở nhà', CY.huntMul() === 0.4 && MD.mi() === 40 && TP.xuatThan() === 'thu_cong' && DATA.dia_diem[S.nha].dia_diem.some(d => d.id === 'lo_ren_nha'));
    { const h = TCG.nguoiChoi('Thợ rèn', () => 0.5); y('thợ rèn: tính cách cần cù, trọng nghĩa, phụ tinh mắt', h.chinh.join() === 'can_cu,trong_nghia' && h.w.tinh_mat > 0 && h.tp === 'thu_cong'); }
    y('thợ rèn: ngộ tính khi tu hành chạy là 47', TUH.ngo() === 47, S.ngo);
    { const v = S.vai, r = {}; for (const x of ['Công tử', 'Phú thương', 'Khất cái', 'Người lạ']) { S.vai = x; r[x] = [CY.huntMul(), MD.mi(), XT.cua('phi_mp'), TP.xuatThan(), XT.nhaCo('tiem_ren')]; } S.vai = v;
      y('vai khác và vai lạ: đúng bảng cũ, không có thì lấy mặc định', JSON.stringify([r['Công tử'], r['Phú thương'], r['Khất cái'], r['Người lạ']].map(x => x.slice(0, 3))) === '[[2,55,1],[0.4,55,1],[0.28,35,1.5],[0.4,40,1.15]]' && r['Người lạ'][3] === 'binh_dan' && !r['Người lạ'][4], JSON.stringify(r)); }
    y('lời mở đầu lấy theo mã khoá, có tên làng', S.log.some(l => l.t === window.LOI.t('xt.tho_ren.mo_dau', { noi: NODE[S.nha].ten }) && l.t.includes(NODE[S.nha].ten)) && !Object.keys(window.LOI.thieu).some(k => k.startsWith('xt.')));
    // cùng hạt, khác hạt (làng bốc theo hạt)
    const n1 = vao(77), a = tg(), hat1 = S.hat, n2 = vao(78), b = tg(), n3 = vao(77), c = tg();
    y('cùng hạt: cùng làng, NPC, khu ẩn, lịch bí cảnh', hat1 === 77 && n1 === n3 && a === c, n1);
    y('hai hạt liền nhau: hai thế giới khác', a !== b, `${n1} và ${n2}`);
    { vao(77); const p = NPCS.map(x => x.ten); vao(78); const s = NPCS.filter((x, j) => x.ten === p[j]).length; y('… NPC khác hẳn, không chỉ lệch vài người', s < NPCS.length * 0.1, `${s}/${NPCS.length} người trùng tên cùng chỗ`); }
    { const L = VAN.dsLang('tho_ren').map(n => n.id), d = {}; for (let h = 1; h <= 60; h++) { const n = vao(h); d[n] = (d[n] || 0) + 1; } y('60 hạt: làng đầu rải ra, luôn là làng hợp lệ', Object.keys(d).every(n => L.includes(n)) && Object.keys(d).length >= Math.min(L.length, 20), `${Object.keys(d).length}/${L.length} làng`); }
    // nguồn hạt và xuất thân
    { const s0 = location.search, bam = () => document.body.children.find(x => x.id === 'start').querySelector('#st_go').onclick(); bam(); const h1 = S.hat; bam(); const h2 = S.hat; y('bấm Bắt đầu thường: mỗi lần một hạt mới', h1 > 1 && h2 > 1 && h1 !== h2, `${h1}, ${h2}`);
      location.search = (s0 || '?') + '&hatvan=77&xt=tho_ren'; bam(); { const h = S.hat, t1 = tg(); M.batDau(null, 77, 'tho_ren', !/mn=0/.test(s0)); /* vào thật thì có mối nguy đầu ván */ y('URL ?hatvan=77: đúng thế giới hạt 77', h === 77 && t1 === tg()); } location.search = (s0 || '?') + '&hatvan=abc&xt=cong_tu'; bam(); y('hạt sai, xuất thân chưa chơi được: bỏ qua, vẫn vào ván thợ rèn', S.hat > 1 && S.vai === 'Thợ rèn' && S.xt === 'tho_ren'); location.search = s0; }
    // vào ván lần hai sau khi đã chơi: so với ván đầu tiên của chính hạt đó
    vao(77, lang); const dau = TG.van(); ch(3); const sau3 = TG.van();
    vao(5, lang + 1); ch(4); S.vai = 'Công tử'; S.ngoTH = true; S.khi_van = 3; S.la_thu = 1; vao(77, lang);
    y('vào ván lần hai: không còn trạng thái ván trước', TG.van() === dau && S.la_thu === undefined && !S.ngoTH && S.khi_van === 55); ch(3); y('… chơi tiếp 3 tháng vẫn y hệt', TG.van() === sau3); y('… ngộ tính vẫn 47', TUH.ngo() === 47);
    // lưu, nạp
    vao(77, lang); ch(1); const luu = nguoi(), S1 = JSON.stringify([S.hat, S.xt, S.node, S.bac, S.sktg, S.khu_an]); LUU.save('1'); ch(2); const xep = v => (v && typeof v === 'object' ? Array.isArray(v) ? v.map(xep) : Object.fromEntries(Object.keys(v).filter(k => !/^(cd|mt|__l.*)$/.test(k)).sort().map(k => [k, xep(v[k])])) : v), loc = () => JSON.stringify(xep(JSON.parse(TG.van()))), het = loc();   /* nạp bản lưu thì vẽ lại màn, nên chân dung (cd), chỗ đứng trong khu (__loc) và sổ nơi đã qua (mt) được ghi sớm hơn; có từ trước bước này, không phải trạng thái thế giới */ vao(5, lang + 1); ch(1);
    y('nạp lại ván: đúng hạt, đúng thế giới', LUU.load('1') && S.hat === 77 && NPC_SEED === VAN.tron(77) && nguoi() === luu && JSON.stringify([S.hat, S.xt, S.node, S.bac, S.sktg, S.khu_an]) === S1); ch(2);
    y('… chạy tiếp 2 tháng khớp ván chạy thẳng', loc() === het);
  },
  // Bước 6.7: mối nguy đầu ván theo xuất thân, gom phu, thuế nặng, «Sắp có chuyện», khí vận (the_gioi/183 X5–X8, moi_nguy.js)
  dot67(search, i) {
    search = search == null ? '?dd=1' : search; const lang = +i || 0, dd = /dd=1/.test(search), tat = /mn=0/.test(search); napVao(search, lang);
    const MNG = window.MNG, LOI = window.LOI, sach = () => window.QUEN.forEach(f => f()), vao = (xt, h, l, mn) => { M.batDau(l === undefined ? lang : l, h || 1, xt, mn !== false); return S.node; };
    const T = (k, b) => LOI.t('nguy.' + k, b), coLog = s => S.log.some(l => l.t === s), dau = k => LOI.t('nguy.' + k, new Proxy({}, { get: (o, p) => (p === Symbol.toPrimitive ? undefined : '\u0001'), has: () => true })).split('\u0001')[0];
    const co = k => S.log.some(l => l.t.startsWith(dau(k)) && dau(k).length > 3), ch = (n, f) => { for (let m = 0; m < n && !S.chet; m++) { S.dang = null; S.ay = null; if (f) f(); TH.thangQua(true); } };
    if (tat) {
      vao('tho_ren'); y('?mn=0: không gieo gì, lời mở đầu và khí vận như cũ', !MNG && !S.mng && !S.vayT && S.khi_van === 55 && S.log.some(l => l.t === LOI.t('xt.tho_ren.mo_dau', { noi: NODE[S.nha].ten })));
      vao('toi_day'); ch(6, () => { S.bac = 300; }); y('… con nhà tội đày qua tháng 6 không bị bắt phu', !S.phu && !(S.sktg.lich || []).some(e => e.mau === 'BD-06'));
      const a = DD_ACT.find(a => a.k === 'hd_gom_phu'); y('… việc «Chuyện bắt phu» không hiện', a && !a.ok({ id: 'hub' })); return;
    }
    vao('tho_ren', 1, lang, false); y('bộ kiểm không ghi mn: không gieo (số các ca cũ giữ nguyên)', !S.mng && !S.vayT && S.khi_van === 55 && !MNG.sap().length && MNG.cungLang() === '');
    { const v = TG.van(); MNG.sap(); MNG.cungLang(); MNG.moDau(XT.DS.tho_ren); y('bản lưu cũ (không có S.mng): qua 6 tháng không bị ép gì', TG.van() === v); ch(6, () => { S.bac = 300; }); y('… không nợ, không phu, không sự kiện bắt phu', !S.mng && !S.vayT && !S.phu && !((S.sktg || {}).lich || []).some(e => e.mau === 'BD-06')); }

    // --- thợ rèn: không nợ, không mối 1 (bỏ nợ lò 2026-12-30) ---
    vao('tho_ren'); { y('thợ rèn: không có món nợ, không mối 1', !S.vayT && !S.mng.m1, S.vayT && S.vayT.no);
      y('lời mở đầu ba câu, đúng thứ tự, không nhắc nợ', VAN.moDau.length === 3 && !/nợ/.test(VAN.moDau.join(' ')) && S.log.filter(l => VAN.moDau.includes(l.t)).map(l => l.t).join() === VAN.moDau.join(), VAN.moDau.join(' / '));
      y('khí vận 70–90, hồi về mức ấy', S.khi_van >= 70 && S.khi_van <= 90 && S.kv0 === S.khi_van, S.khi_van);
      ch(6, () => { S.bac = 300; }); y('… qua tháng 6 không ai siết nợ, không bị truy nã', !S.vayT && !(S.tx || {}).gian_tham);
    }

    // --- dược đồng: thuế nặng tới sớm (thầy trọng thương không đạt mức đo của 183 §3.4) ---
    vao('duoc_dong');
    if (!dd) y('dược đồng ở bản đồ đầy đủ: chưa có chính sách làng nên không gieo, lời mở đầu bỏ câu ấy', !S.mng.m1 && VAN.moDau.length === 3);
    else {
      const m = S.mng.m1, N = S.nha, de = () => { S.bac = Math.max(S.bac, 200); }; y('dược đồng: mối 1 là thuế nặng, không gieo thêm mối 2', m && m.loai === 'thue' && m.ap === 5 && !S.mng.m2 && CSN.tao(N).v.thue >= 90); y('lời mở đầu gọi tên người cầm sổ thuế', VAN.moDau.length === 4 && VAN.moDau[2].includes(CSN.dau(N).ten), VAN.moDau[2]);
      ch(1, de); y('tháng 2: có tin, mở Tin tức', co('thue.tin') && MNG.coTin() && MNG.sap().length === 1, MNG.sap()[0]); ch(3, de); y('tháng 5: nhà khoá cửa, xe chất đồ', S.log.some(l => l.t === T('thue.dau', { noi: NODE[N].ten, thang: 6 })) && SKT.o(N, 'BD-04') && SKT.o(N, 'BD-04').pha === 'chuan_bi');
      S.mp_ngay = null; S.tam = G("mx('tam_luc')"); S.bac = 500; const r = MP.chay('tu_luyen', { im: true }), chu = r.ds.flatMap(d => d.dong || []).map(d => d.t).join('\n'); y('mô phỏng ở tháng 5 thấy trước dân bỏ đi', chu.includes(T('thue.toi', { noi: NODE[N].ten })) && S.mng.nghe.m1.tu === 'mp' && !S.mng.m1.xong);
      ch(1, de); y('tháng 6: dân bỏ đi', S.mng.m1.ket === 'bo_di' && S.mng.m1.luc === 5 && co('thue.toi')); y('… có việc giúp dân để làm', (CO.quen(), DD_ACT.find(a => a.k === 'hd_giup_dan_di').ok({ id: 'hub' })));
    }

    // --- con nhà tội đày: gom phu ---
    vao('toi_day');
    if (!dd) { y('bản đồ đầy đủ không có bắt phu: không gieo mối 1, lời mở đầu bỏ câu ấy, chơi 6 tháng không lỗi', !S.mng.m1 && VAN.moDau.length === 3); ch(6, () => { S.bac = 200; }); y('… không bị bắt phu', !S.phu); }
    else {
      const m = S.mng.m1, e = () => S.sktg.lich.find(x => x.id === m.eid), N = S.nha, toi = () => NPCS.filter(p => !p.vo && TP.toi(p) && (p.node === N || p.nha === N)), a = DD_ACT.find(a => a.k === 'hd_gom_phu'), hien = () => { CO.quen(); return !!a.ok({ id: 'hub' }); }, mo = () => { HDC.VIEC.gom_phu(); return HDC.bang.ds; };
      y('có sự kiện bắt phu ở làng, lúc đầu chưa ai biết', m.loai === 'gom_phu' && e() && e().node === N && !MNG.sap().length && !hien()); const dan = toi().map(p => p.id);
      ch(1, () => { S.bac = 200; }); y('tháng 2: người làng rỉ tai, có dòng «Sắp có chuyện»', co('gom_phu.tin') && MNG.sap().length && MNG.sap()[0].includes(T('nguon.lang')) && hien(), MNG.sap()[0]);
      ch(3, () => { S.bac = 200; }); y('tháng 5: văn thư dán cổng, dân tội tịch đã chọn', TH.idx() === 4 && e().pha === 'diem_danh' && co('gom_phu.dau') && dan.some(id => e().tham[id]), JSON.stringify(e().tham));
      const g = TG.chup(), lai = () => { TG.khoiPhuc(g); sach(); S.dang = null; S.ay = null; S.dd = 'hub'; };
      { S.mp_ngay = null; S.tam = G("mx('tam_luc')"); S.bac = 500; const r = MP.chay('tu_luyen', { im: true }), chu = r.ds.flatMap(d => d.dong || []).map(d => d.t).join('\n'); y('mô phỏng ở tháng 5 thấy trước bị bắt phu', chu.includes(T('gom_phu.nc_di', { so: 3 })) && S.mng.nghe.m1.tu === 'mp' && !S.phu && !S.mng.m1.xong, r.dung); }
      lai(); S.bac = 200; NPCS.forEach(p => { p.bac = 0; }); /* không ai đủ bạc chuộc người (bao_thu.js) */ const cs = JSON.stringify(S.cs || 0); ch(1); y('tháng 6: không làm gì thì bị giải đi ba tháng', S.phu && S.phu.den === 8 && S.mng.m1.ket === 'di' && S.giam_den > S.ngay); { const n0 = S.node, k = Object.keys(ADJ[n0])[0]; window.di(k); y('… không rời làng được', S.node === n0 && coLog(T('gom_phu.khong_di'))); }
      { const L = Object.keys(e().tham).filter(id => e().tham[id] === 'di' && id !== 'nc').map(id => NPCS[id]); y('… người cùng làng chịu đi cũng bị giữ, nhà lao không liệt kê họ', L.every(p => p.giam > S.ngay && p.node === N) && !LAO.tu(N).some(p => p.phu), L.length); }
      const t0 = S.ngay; ch(2, () => { S.bac = Math.max(S.bac, 5); }); y('… đang đi phu: vẫn sống, không đói', !S.chet && S.phu && !(S.nhin > 0), 'nhịn ' + (S.nhin || 0)); ch(1); y('tháng 9: được thả, đi lại bình thường', TH.idx() === 8 && !S.phu && !S.giam_den && co('gom_phu.nc_ve') && e().pha === 'het'); y('… người làng cũng về', !NPCS.some(p => p.phu)); y('… thân thể rắn thêm', JSON.stringify(S.cs || 0) !== cs || !S.cs);
      lai(); { const v = MNG.giaChuoc(S), k = CSN.chu(N); S.bac = v + 10; const q0 = STL.so(k).bac, d = mo().find(x => x.ten === T('gom_phu.chuoc')); d.run(); y('nộp bạc chuộc: mất đúng số bạc, vào kho người đứng đầu làng', S.bac === 10 && STL.so(k).bac === q0 + v && !hien(), v); ch(1, () => { S.bac = 200; }); y('… tháng 6 không bị bắt', !S.phu && S.mng.m1.ket === 'chuoc'); }
      lai(); S.bac = 0; { const d = mo(); y('không bạc, không quen ai, không giấy: chỉ còn đường trốn', d.filter(x => !x.off).map(x => x.ten).join() === T('gom_phu.tron'), d.map(x => x.off || '-').join('; ')); d.find(x => x.ten === T('gom_phu.tron')).run(); y('trốn: bị truy nã ở cổng quan và cổng trấn kề', Object.values(S.qh).filter(q => q.th >= 40).length >= 1 && (!VAN.tranKe(N) || CC.biTruyO(VAN.tranKe(N)))); ch(1, () => { S.bac = 200; }); y('… không bị giải đi', !S.phu); }
      lai(); S.giay = { x: S.ngay + 400 }; ch(1, () => { S.bac = 200; }); y('có giấy còn hạn thì được gạch tên', !S.phu && S.mng.m1.ket === 'giay' && co('gom_phu.nc_giay'));
      lai(); { const n = Object.keys(ADJ[N])[0]; S.node = n; ch(1, () => { S.bac = 200; }); y('vắng mặt lúc giải đi thì thành trốn phu', !S.phu && S.mng.m1.ket === 'vang' && Object.values(S.qh).some(q => q.th >= 40)); }
      lai(); { const k = CSN.chu(N), q = NPCS.find(p => !p.vo && !p.chet && p.k === k); if (q) { q.node = N; NPCS.forEach(p => { if (p.k === k) p.tq = 0; }); const tim = () => mo().find(x => x.ten === T('gom_phu.gach')), a0 = tim().off; q.tq = 2; const d = tim(); y('nhờ gạch tên: chưa thân thì khoá, tầng «bạn» thì được', a0 === T('gom_phu.gach_chua') && !d.off, a0 + ' / ' + d.phu); if (!d.off) { d.run(); ch(1, () => { S.bac = 200; }); y('… gạch rồi thì không bị giải đi', !S.phu && S.mng.m1.ket === 'gach'); } } else y('có người của thế lực giữ làng để nhờ', false, k); }
      { const p = NPCS.find(p => !p.vo && !p.chet && p.node === N && !p.k), x = { giay: p.giay, bac: p.bac, w: p.tag_w }; p.giay = {}; const chon = (bac, w) => { p.bac = bac; p.tag_w = w; return MNG.canPhu(p, N); }, r = [chon(0, { nhan_nai: 1, chinh_truc: 1 }), chon(1e5, { nhat_gan: 1 }), chon(0, { lieu_linh: 1, mo_cuong: 1, phong_tung: 1 })]; Object.assign(p, { giay: x.giay, bac: x.bac, tag_w: x.w }); y('dân tội tịch tự cân nhắc: túi rỗng không chuộc được, giàu thì có thể chuộc', r[0] !== 'chuoc' && r[2] !== 'chuoc' && ['chuoc', 'tron', 'di', 'gach'].includes(r[1]), r.join()); }
    }

    // --- thuế nặng ---
    if (dd) {
      const thang = [], tre = []; let truoc = 0, no = 0; const H = [1, 5, 9, 14];
      for (const h of H) { vao('tho_ren', h, null); const m2 = S.mng.m2, n = m2.n, v0 = CSN.v ? CSN.tao(n).v.thue : 0; if (h === 1) y('làng đầu đánh thuế cao, người đứng đầu tham', v0 >= 60 && NPCS[CSN.tao(n).dau] && NPCS[CSN.tao(n).dau].tag_w.tham > 0, v0); let luc = null, ket = 0; ch(11, () => { S.bac = 400; if (TH.idx() === m2.ap - 1 && !SKT.noiNhan(n).length) ket = 1; if (TH.idx() < m2.ap && S.mng.nghe.m2 && luc == null) luc = S.mng.nghe.m2.t; }); const x = S.mng.m2; if (x.ket === 'bo_di') { no++; thang.push(x.luc + 1); tre.push(ket); if (luc != null && luc <= x.luc - 1) truoc++; } else thang.push(x.ket || '-'); }
      y('mối 2: dân bỏ đi vì thuế trong tháng 7–9, theo hạt', no >= 3 && thang.filter(t => typeof t === 'number').every((t, j) => t >= 7 && t <= 9 + tre[j]), thang.join() + ' / hết nơi nhận: ' + tre.join()); y('… người ở làng nghe tin trước ít nhất một tháng', truoc === no, truoc + '/' + no);
    }

    // --- người cùng làng ---
    vao('tho_ren'); { S.nac = 1; const a = MNG.cungLang(); S.nac = 19; const b = MNG.cungLang(); S.nac = 2; y('Hồ sơ nêu người cùng lứa hơn mình; hơn hết thì nói đã hơn', a.length > 10 && b.startsWith(dau('lang.ban_hon')) && a !== b && window.MK.html().includes('cùng làng'), a + ' / ' + b); const v = TG.van(); MNG.cungLang(); MNG.sap(); y('đọc không đổi trạng thái', TG.van() === v); }

    // --- tất định, lưu / nạp giữa chừng ---
    for (const xt of ['tho_ren', 'duoc_dong', 'toi_day']) {
      const nuoi = () => { S.bac = Math.max(S.bac, 100); }; vao(xt, 7, null); sach(); ch(3, nuoi); LUU.save('1'); ch(4, nuoi); const a = TG.van(); vao(xt, 7, null); sach(); ch(7, nuoi); y(xt + ': chạy lại y hệt', TG.van() === a); LUU.load('1'); ch(4, nuoi); const kh = (() => { const xep = v => (Array.isArray(v) ? v.map(xep) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).filter(k => !k.startsWith('__') && k !== 'mt').sort().map(k => [k, xep(v[k])])) : v), p = xep(JSON.parse(a)), q = xep(JSON.parse(TG.van())); /* nạp lại thì vẽ màn hình: đổi thứ tự khoá, thêm ô nhớ tạm __*, dấu «đã đến» của Thiên Cơ; ván không có mối nguy cũng vậy */ return Object.keys(p).filter(k => k !== 'S' && JSON.stringify(p[k]) !== JSON.stringify(q[k])).concat(Object.keys(p.S).filter(k => k !== 'log' && JSON.stringify(p.S[k]) !== JSON.stringify(q.S[k]))); })(); y('… lưu ở tháng 4, nạp lại chơi tiếp: giống ván không nạp', !kh.length, kh.join()); }
    y('không thiếu chữ nào', !Object.keys(LOI.thieu).some(k => /nguy\.|xt\./.test(k)), Object.keys(LOI.thieu).join());
  },
  // Bước 6.8 (183 đợt X2): màn đầu ba thẻ xuất thân, mở dần giao diện (he/mo_dan.js)
  dot68(search, i) {
    search = search == null ? '?dd=1' : search; const lang = +i || 0, dd = /dd=1/.test(search), tat = /mo=0/.test(search); napVao(search, lang);
    const ov = document.body.children.find(x => x.id === 'start'), q = k => ov.querySelector(k), U = window.UI;
    const bao = []; U.toast = t => bao.push(t);   /* DOM giả không xếp được chồng thông báo, chỉ ghi lại chữ */
    const vao = (du, h, l) => { VAN.ep = { hat: h || 1, lang: l === undefined ? lang : l, du }; try { q('#st_go').onclick(); } finally { VAN.ep = null; } U.st.ngan = null; return S.node; };
    const MO = ['so', 'mp', 'kn'], CON = ['canh_gioi', 'tu_chat', 'the_hien', 'danh', 'tin'], dong = () => MODAN.MA.filter(k => !MODAN.hien(k)).join();
    const nut = k => U.el.goc.querySelector('[data-u="' + k + '"]').style.display || '', mo = k => { U.st.ngan = null; U.mo(k); const r = U.st.ngan === k; U.st.ngan = null; return r; };
    // --- màn đầu ---
    y('màn đầu: ba thẻ xuất thân, không còn «Sắp có»', (ov.innerHTML.match(/class="chr/g) || []).length === 3 && !ov.innerHTML.includes('Sắp có'));
    y('màn đầu: xuất thân đang chọn đủ ba dòng sống / khổ / bắt đầu', ['song', 'kho', 'noi'].every(k => { const t = window.LOI.t('xt.' + ov.dataset.xt + '.' + k); return ov.innerHTML.includes(t.slice(t.indexOf(':') + 1).trim()); }), ov.dataset.xt);
    y('màn đầu: ô gõ hạt ván; công tắc «Đã chơi rồi» chỉ khi có mở dần', ov.innerHTML.includes('id="st_hat"') && ov.innerHTML.includes('id="st_dachoi"') === !tat);
    y('vào ván kiểu bộ kiểm: coi như đã chơi rồi, mở hết', !S.hd && !dong() && MO.every(k => nut(k) === '' && mo(k)), dong());
    if (tat) { vao(false); y('?mo=0: không ghi trạng thái, mở hết', !S.hd && !dong() && MO.every(mo), dong()); return; }
    // --- người chơi mới ---
    vao(false);
    y('người mới: chỉ Bản đồ, Hồ sơ, Túi', S.hd && !S.hd.du && dong() === MODAN.MA.join() && ['bd', 'hs', 'tui', 'cbt', 'dao_tu'].every(MODAN.hien), dong());
    y('… ba nút góc bị ẩn', MO.every(k => nut(k) === 'none'), MO.map(nut).join());
    y('… phím tắt J, T, K và nhật ký góc vẫn mở được, mở rồi thì nút hiện luôn', MO.every(k => mo(k) && nut(k) === ''), dong()); vao(false);
    y('… Hồ sơ, Túi vẫn mở được', mo('hs') && mo('tui'));
    { U.st.tabHs = 'canh_gioi'; U.mo('hs'); const a = U.st.tabHs; U.ngan.dong(); y('ngăn con chưa mở thì lùi về Chỉ số', a === 'chi_so', a); }
    { const a = JSON.stringify(S.hd); MODAN.xet(); MODAN.xet(); y('xét nhiều lần không đổi gì', JSON.stringify(S.hd) === a); }
    // --- mở Sổ và Mô phỏng: xong cảnh 0a ---
    if (dd) {
      y('Thiên Cơ đang ở bước 0a', DT.buoc() && DT.buoc().id === '0a');
      S.mt.b = 1; render(); y('xong cảnh 0a: hiện Sổ thiên cơ và Mô phỏng, có gợi ý', MODAN.hien('so') && MODAN.hien('mp') && !MODAN.hien('kn') && nut('so') === '' && nut('mp') === '' && S.hd.moi.so === 1 && S.hd.moi.mp === 1, dong());
      y('bấm Sổ: mở được, gợi ý tắt', mo('so') && !S.hd.moi.so && S.hd.moi.mp === 1);
      vao(false);
    }
    { S.bac = 500; TH.thangQua(true); render(); y('bỏ qua cảnh 0a, sang tháng 2: hai nút vẫn hiện', MODAN.hien('so') && MODAN.hien('mp') && mo('so') && mo('mp'), 'tháng ' + TH.idx()); }
    // --- từng điều kiện ---
    vao(false);
    { const id = KN.tanThu()[0]; S.kn_hoc = { [(id || {}).id]: { can: 100, td: 0 } }; render(); y('đang lĩnh hội bộ đầu tiên: hiện Kĩ năng', !!id && MODAN.hien('kn') && mo('kn')); S.kn_hoc = {}; render(); y('… đã mở thì không đóng lại', MODAN.hien('kn')); }
    vao(false); S.tui['Bí tịch Trường Quyền'] = 1; render(); y('có bí tịch trong túi: hiện Kĩ năng', MODAN.hien('kn'));
    vao(false); DP.dam().td = DP.can(S.nac + 1) * 0.4; render(); y('tu vi 40 %: Cảnh giới còn ẩn', !MODAN.hien('canh_gioi'), dong()); DP.dam().td = DP.can(S.nac + 1) * 0.5; render(); y('tu vi 50 %: hiện Cảnh giới', MODAN.hien('canh_gioi'));
    vao(false); S.hap = { muc: { nac: S.nac, td: DP.can(S.nac + 1) * 0.3 }, kn: {} }; render(); y('có thưởng mô phỏng: hiện Cảnh giới', MODAN.hien('canh_gioi'), dong());
    if (dd) { vao(false); S.mt.c = 1; S.mt.b = 1; render(); y('bảng mục tiêu nhắc «Cảnh giới» (bước đạt nấc 3): hiện ngay', DT.buoc().id === '1n' && MODAN.hien('canh_gioi'), dong()); }
    vao(false); S.tin = [{ t: 'thử', ngay: S.ngay, nguon: 'khac', st: 'moi' }]; render(); y('tin đầu tiên: hiện Tin tức', MODAN.hien('tin') && !MODAN.hien('danh'), dong());
    y('ngăn con vừa mở thì có thông báo gợi ý', bao.includes(window.LOI.t('hd.mo.tin')), bao.length);
    vao(false); { const ma = Object.keys(DATA.cuc_tinh).find(k => DATA.cuc_tinh[k] === 'nhan_hau'); S.dau_an.push({ ma, the_luc: 'C0-02', ngay: S.ngay }); render(); y('có danh đầu tiên: hiện Danh tiếng', MODAN.hien('danh'), dong()); }
    vao(false); y('chưa ai để ý: Thể hiện còn ẩn', !MODAN.hien('the_hien')); NPCS.find(p => !p.vo && !p.chet).att = 10; render(); y('có người để ý: hiện Thể hiện', MODAN.hien('the_hien'));
    vao(false); Object.keys(S.tc).forEach(k => { S.tc[k] = 0; }); U.st.cpc = { chi: null }; U.st.ngan = 'cpc'; MODAN.xet(); U.st.ngan = null; y('xem bí tịch mà thiếu tư chất: hiện Tư chất', MODAN.hien('tu_chat'), dong());
    // --- công tắc «Đã chơi rồi» ---
    vao(false); MODAN.datDu(true); render(); y('Menu bật «Đã chơi rồi»: hiện đủ', !dong() && MO.every(k => nut(k) === '' && mo(k)) && !Object.keys(S.hd.moi).length, dong());
    MODAN.datDu(false); render(); y('… tắt lại thì về như cũ', MO.every(k => nut(k) === 'none') && !MODAN.hien('canh_gioi'));
    vao(true); y('tích ở màn đầu: hiện đủ, không gợi ý', S.hd.du && !dong() && !Object.keys(S.hd.moi).length);
    y('mở Menu không lỗi', mo('menu'));
    // --- lưu, nạp ---
    vao(false); S.tin = [{ t: 'thử', ngay: S.ngay, nguon: 'khac', st: 'moi' }]; render(); { const a = JSON.stringify(S.hd); LUU.save('1'); vao(true); y('lưu / nạp giữ đúng phần đã mở', LUU.load('1') && JSON.stringify(S.hd) === a && MODAN.hien('tin') && !MODAN.hien('kn'), dong()); }
    vao(false); delete S.hd; LUU.save('2'); vao(false); y('bản lưu cũ (không có phần mở dần): mở hết', LUU.load('2') && !S.hd && !dong() && MO.every(k => nut(k) === '' && mo(k)), dong());
    // --- không đụng thế giới ---
    const chay = du => { vao(du); render(); for (let m = 0; m < 6; m++) { S.bac = 500; S.chet = false; S.dang = null; TH.thangQua(true); } return JSON.stringify([S.node, S.bac, S.ngay, R.v, NPCS.map(p => [p.node, p.nac, p.bac, p.chet ? 1 : 0, p.att || 0])]); };
    y('người mới và người đã chơi: 6 tháng thế giới y hệt', chay(false) === chay(true));
    { vao(false); S.bac = 500; const ng = TG.ngam; TG.ngam = true; S.tin = [{ t: 'x' }]; MODAN.xet(); TG.ngam = ng; y('chế độ ngầm: không ghi', !MODAN.hien('tin')); }
    // --- bấm thật ở màn đầu: công tắc + hạt gõ tay ---
    { const ih = q('#st_hat'), dc = q('#st_dachoi'); ih.value = '77x'; ih.oninput(); dc.checked = false; dc.onchange(); q('#st_go').onclick(); y('gõ hạt 77, không tích: đúng hạt, giao diện mở dần', ih.value === '77' && S.hat === 77 && S.hd && !S.hd.du, S.hat);
      dc.checked = true; dc.onchange(); ih.value = ''; ih.oninput(); q('#st_go').onclick(); y('tích «Đã chơi rồi», để trống hạt: hạt mới, mở đủ, nhớ lựa chọn', S.hat > 1 && S.hat !== 77 && S.hd.du && !dong() && localStorage.getItem('thanhha_da_choi') === '1', S.hat);
      window.BOT = true; q('#st_go').onclick(); y('bot: coi như đã chơi rồi', !S.hd && !dong()); delete window.BOT; }
  },
  // Bước 6.6 (183 X3–X4): hai xuất thân Dược đồng và Con nhà tội đày
  dot66(search, i) {
    search = search == null ? '?dd=1' : search; const lang = +i || 0, dd = /dd=1/.test(search); napVao(search, lang);
    const vao = (xt, h, l) => { M.batDau(l === undefined ? lang : l, h || 1, xt); return S.node; }, coDd = id => DATA.dia_diem[S.nha].dia_diem.some(d => d.id === id);
    const ngoi = () => S.log.map(l => l.t), nguoi = () => JSON.stringify(NPCS.map(p => [p.ten, p.cv, p.node, p.nac, p.tp, p.bac, p.chet ? 1 : 0]));
    const trang = () => JSON.stringify([S.hat, S.xt, S.vai, S.node, S.bac, S.ng, S.tc, S.ngo, S.tui, TP.xuatThan(), S.tgx && S.tgx.cs]);
    const song12 = () => { const l0 = LOI.length; for (let m = 0; m < 12; m++) { S.bac = Math.max(S.bac, 500); S.chet = false; S.dang = null; TH.thangQua(true); } return LOI.length === l0; };
    const luuNap = ten => { LUU.save('1'); const a = nguoi() + trang(), nha = JSON.stringify(DATA.dia_diem[S.nha].dia_diem.map(d => d.id).sort())   /* thứ tự địa điểm thêm lúc chạy có thể đổi sau khi nạp */; vao('tho_ren', 9); const ok = LUU.load('1');
      const b = nguoi() + trang(), nha2 = JSON.stringify(DATA.dia_diem[S.nha].dia_diem.map(d => d.id).sort())   /* thứ tự địa điểm thêm lúc chạy có thể đổi sau khi nạp */; let k = 0; while (k < b.length && a[k] === b[k]) k++; y(ten + ": lưu, vào ván thợ rèn, nạp lại đúng như cũ", ok && a === b && nha === nha2, a === b ? nha + " | " + nha2 : a.slice(k - 80, k + 80) + " ≠ " + b.slice(k - 80, k + 80)); };
    const lech = () => { const F = S.cs.AGI; return Object.fromEntries(Object.keys(S.cs).filter(k => Math.abs(S.cs[k] / F - 1) > 0.01).map(k => [k, +(S.cs[k] / F).toFixed(3)])); };
    const chung = (id, vai) => {
      y(vai + ': vai, bạc, túi, khí vận, lời mở đầu theo mã khoá', S.vai === vai && S.xt === id && S.bac === 60 && S.tui['Thuốc cầm máu'] === 1 && S.khi_van === 55 && S.hero.cv === vai && ngoi().includes(window.LOI.t('xt.' + id + '.mo_dau', { noi: NODE[S.nha].ten })) && !Object.keys(window.LOI.thieu).some(k => k.startsWith('xt.')), S.bac);
      const n = S.ngo, t = TUH.ngo(); y(vai + ': ngộ 22–28, tu hành chạy không đổi số', n >= 22 && n <= 28 && t === n, `${n} → ${t}`);
    };
    // --- thợ rèn làm mốc ---
    vao('tho_ren'); const ren = { tc: Object.keys(S.tc).sort().join(), ng: S.ng, toi: NPCS.filter(p => p.tp === 'toi_dan').length, cua: JSON.stringify(S.tgx && S.tgx.cs), buoc: window.DT && DT.CHUONG[0].buoc[2].ten };
    y('thợ rèn: không có nghề y, không tội tịch, không tư chất y, không tủ thuốc, ngộ 47', !ren.ng && !ren.toi && !('y' in S.tc) && !coDd('tu_thuoc') && coDd('lo_ren_nha') && TUH.ngo() === 47 && TP.fx('buyMul') === 1 && !TP.toi(S), ren.tc);
    if (dd) y('thợ rèn: Thiên Cơ vẫn là «Thắng 2 trận»', ren.buoc === 'Thắng 2 trận', ren.buoc);
    // --- thẻ chọn ---
    { const h = document.body.children.find(x => x.id === 'start'); location.search = search; vao('duoc_dong'); y('màn đầu: ba thẻ chơi được lấy từ dữ liệu', ['tho_ren', 'duoc_dong', 'toi_day'].every(XT.choiDuoc) && Object.keys(XT.DS).filter(XT.choiDuoc).length === 3, !!h); }
    // --- dược đồng ---
    vao('duoc_dong'); chung('duoc_dong', 'Dược đồng');
    y('dược đồng: làng có y quán, nhà có tủ thuốc, không có lò rèn của ván trước', coDd('y_quan') && coDd('tu_thuoc') && !DATA.dia_diem[S.nha].dia_diem.some(d => d.ten === 'Lò rèn của bạn'), S.node);
    y('dược đồng: nghề y bậc 1', NGHE.bac(S, 'y') === 1 && NGHE.bac(S, 'ren') === 0, JSON.stringify(S.ng));
    y('dược đồng: tư chất', S.tc.y === 38 && S.tc.dan === 30 && S.tc.moc === 30 && S.tc.thuy === 25 && S.tc.doan === 20 && Math.abs(NGHE.tc(S, 'y') - 0.38) < 1e-9);
    y('dược đồng: chỉ số lệch tinh, thần lên, sức xuống', (l => l.PER > 1 && l.SPR > 1 && l.STR < 1 && Object.keys(l).length === 3)(lech()), JSON.stringify(lech()));
    y('dược đồng: tính cách, thân phận y gia', (h => h.chinh.join() === 'nhan_nai,nhan_tu' && h.w.tinh_mat > 0 && h.tp === 'y_gia')(TCG.nguoiChoi(S.vai, () => 0.5)) && TP.xuatThan() === 'y_gia' && !TP.toi(S));
    y('dược đồng: nhà có nút mua dược, bán nguyên liệu', ['mua_duoc', 'ban_nl'].every(k => DD_ACT.find(a => a.k === k).ok(DATA.dia_diem[S.nha].dia_diem.find(d => d.id === 'tu_thuoc'))));
    y('dược đồng: làm thuê ở y quán được ngay', THUE.ds(S.node).some(x => x.j.id === 'boc_thuoc' && x.con > 0));
    { const L = VAN.dsLang('duoc_dong'); let sai = 0; const d = {}; for (let h = 1; h <= 40; h++) { const n = vao('duoc_dong', h, null); d[n] = 1; if (!coDd('y_quan')) sai++; } y('dược đồng, 40 hạt: luôn ở làng có y quán', !sai, `${Object.keys(d).length} làng trong ${L.length}`); }
    if (dd) { vao('duoc_dong'); const b = DT.CHUONG[0].buoc[2]; y('dược đồng: Thiên Cơ đổi bước «thắng trận» đầu thành «làm việc»', b.ten === 'Làm 2 việc kiếm bạc' && b.id === '0c' && b.dk()[1] === 2, b.ten); }
    vao('duoc_dong', 3); y('dược đồng: sống qua 12 tháng ngầm không lỗi', song12() && !S.chet && S.vai === 'Dược đồng', 'tháng ' + TH.idx()); luuNap((vao('duoc_dong', 3), sauThang(2), 'dược đồng'));
    // --- con nhà tội đày ---
    vao('toi_day'); chung('toi_day', 'Con nhà tội đày');
    y('tội đày: tư chất, chỉ số lệch thể, bền lên, thần xuống', S.tc.tho === 30 && S.tc.quyen === 30 && S.tc.thuong === 20 && !('y' in S.tc) && (l => l.VIT > 1 && l.END > 1 && l.SPR < 1 && Object.keys(l).length === 3)(lech()), JSON.stringify(lech()));
    y('tội đày: tính cách, thân phận tội tịch, quan lại khó ưa', (h => h.chinh.join() === 'nhan_nai,da_nghi' && h.w.dung_cam > 0 && h.tp === 'toi_dan')(TCG.nguoiChoi(S.vai, () => 0.5)) && TP.toi(S) && TP.ten('toi_dan') === 'Tội tịch' && TP.rel(TP.ds(), ['quan_lai']) < 0);
    y('tội đày: không lò rèn, không tủ thuốc, không nghề', !coDd('tu_thuoc') && !DATA.dia_diem[S.nha].dia_diem.some(d => d.ten === 'Lò rèn của bạn') && !S.ng);
    const dan = NPCS.filter(p => !p.vo && !p.chet && p.node === S.nha), toi = dan.filter(p => p.tp === 'toi_dan');
    y('tội đày: một phần dân làng đầu cũng mang tội tịch, chỉ làng đó', toi.length > 0 && toi.length <= Math.round(dan.length * 0.25) && NPCS.filter(p => p.tp === 'toi_dan').length === toi.length, `${toi.length}/${dan.length}`);
    if (dd) {   // chính sách của nơi (chinh_sach.js) chỉ chạy ở ?dd=1; bản đồ cũ không có cửa gắt nên không có gì để chặn
      const tr = VAN.tranKe(S.nha); y('tội đày: trấn gần làng đầu đặt cửa gắt', tr && CSN.v(tr, 'cua') === 70, `${tr && NODE[tr].ten}: ${tr && CSN.v(tr, 'cua')}`);
      { const g = CC.congNut(tr); S.node = tr; S.da_qua = { [g.key]: S.ngay }; S.qh[g.k] = { hc: 0, th: 0 }; S.tgx.cs[tr].v.cua = 70;
        y('tội đày: cổng cửa ≥ 60 không giấy thì bị chặn, đã qua cũng không miễn', CC.lyDo(g, 'vao').includes('cua_dong'), CC.lyDo(g, 'vao').join());
        const tp0 = TP.xuatThan; TP.xuatThan = () => 'thu_cong'; const thuong = CC.lyDo(g, 'vao').join(); TP.xuatThan = tp0;
        y('… người thường cùng cổng đó không bị chặn', !thuong.includes('cua_dong'), thuong || 'qua thẳng');
        S.tgx.cs[tr].v.cua = 59; y('… cửa dưới 60 thì tội tịch cũng chỉ như người thường', !CC.lyDo(g, 'vao').includes('cua_dong')); S.tgx.cs[tr].v.cua = 70;
        const nha0 = S.nha; S.nha = tr; y('… nhà mình thì vẫn về được', !CC.lyDo(g, 'vao').includes('cua_dong')); S.nha = nha0;
        const L = NPCS.filter(p => !p.vo && !p.chet && p.k === g.k); L.forEach(p => { p.tq = 0; });
        S.bac = 1e6; const goc = CC.phiCong(g) * LAO.CF.giay, mua = () => { const b0 = S.bac; delete S.giay; HDC.VIEC.xin_giay(); return b0 - S.bac; };
        y('tội đày: không ai bảo lãnh thì giấy đắt gấp 3', L.length > 0 && LAO.baoLanh(S, g.k) === false && mua() === goc * 3, `${L.length} người của ${g.k}, giấy thường ${goc}`);
        L[0].tq = 2; y('tội đày: có người tầng «bạn» trong thế lực bảo lãnh thì giá thường', LAO.baoLanh(S, g.k) === L[0] && mua() === goc && ngoi().includes(window.LOI.t('lao.giay.bao_lanh', { ai: L[0].ten })));
        y('… có giấy thì qua cổng', !CC.lyDo(g, 'vao').includes('cua_dong'), CC.lyDo(g, 'vao').join()); delete S.giay;
        // NPC cùng luật
        const p = toi[0], q = dan.find(x => x.tp !== 'toi_dan' && x.tp !== 'quan_lai' && x.tp !== 'quan_nhan' && x.k !== g.k);
        const thu = a => { S.ccn = {}; a.bac = 0; delete a.giay; delete a.gl; a.qc = { [g.key]: 1 }; a.truyNa = undefined; delete a.truyNa; const k0 = a.k; if (a.k === g.k) a.k = null; CC.npcCua(a, g, 'vao'); a.k = k0; return S.ccn.ly_toi_tich || 0; };
        y('NPC tội tịch cũng bị chặn ở cổng đó, người thường thì không', !!p && !!q && thu(p) === 1 && thu(q) === 0, p && p.ten);
        p.bac = 1e6; const f = 10, m = L[0]; S.bond = S.bond || {}; delete S.bond[m.id + '>' + p.id];
        y('NPC tội tịch: không ai quý thì không có bảo lãnh, có quan hệ ≥ 50 thì có', LAO.baoLanh(p, g.k) === false && (S.bond[m.id + '>' + p.id] = { a: 50, h: 0 }, LAO.baoLanh(p, g.k) === m) && LAO.baoLanh(q, g.k) === null);
        LAO.capGiay(p, g.k); S.ccn = {}; p.qc = {}; CC.npcCua(p, g, 'vao'); y('NPC tội tịch có giấy thì qua', !S.ccn.ly_toi_tich, JSON.stringify(S.ccn)); }
    } else y('tội đày, bản đồ cũ: không có chính sách cửa nên không đặt gì, không lỗi', !window.CSN && !(S.tgx && S.tgx.cs));
    vao('toi_day', 3); { const g = window.CSN && VAN.tranKe(S.nha); y('tội đày: sống qua 12 tháng ngầm không lỗi', song12() && !S.chet && S.vai === 'Con nhà tội đày', `tháng ${TH.idx()}` + (g ? `, cửa ${NODE[g].ten} còn ${CSN.v(g, 'cua')}` : '')); }
    vao('toi_day', 3); sauThang(2); luuNap('tội đày');
    // tất định và không dính giữa các xuất thân
    vao('toi_day', 7); const a = nguoi() + trang(); vao('duoc_dong', 7); vao('toi_day', 7); y('cùng hạt, cùng xuất thân: y hệt, không dính ván xuất thân khác', nguoi() + trang() === a);
    vao('tho_ren'); y('đổi về thợ rèn: sạch', !NPCS.some(p => p.tp === 'toi_dan') && !S.ng && !coDd('tu_thuoc') && JSON.stringify(S.tgx && S.tgx.cs) === ren.cua && Object.keys(S.tc).sort().join() === ren.tc);
  },
  // Đợt 0.4: lỗi gặp khi bấm thử giao diện (2026-12-23)
  dot04(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    const goc = path.join(__dirname, '..', '..', 'demo'), d = {};
    ['he', 'ui', 'dd'].forEach(t => fs.readdirSync(path.join(goc, t)).filter(f => f.endsWith('.js')).forEach(f => { for (const dong of fs.readFileSync(path.join(goc, t, f), 'utf8').split(/\r?\n/)) if (/\.on[a-z]+\s*=|addEventListener|\{\s*$/.test(dong)) for (const m of dong.matchAll(/(?:gan|on|querySelectorAll)\(\s*['"`]\[data-([\w-]+)\]/g)) (d[m[1]] = d[m[1]] || new Set()).add(t + '/' + f); }));
    const trung = Object.keys(d).filter(k => d[k].size > 1); y('nút trong ngăn: không có hai file cùng gắn một data-* (từng làm chết 7 thẻ Hồ sơ)', Object.keys(d).length > 20 && !trung.length, trung.map(k => k + ': ' + [...d[k]].join(', ')).join('; ') || Object.keys(d).length + ' thuộc tính');
    S.tk = { tnp: 3 }; S.bac = 1000; const g = TTR.gui(S, 400), b1 = S.bac, r = TTR.rut(S, 1e12); y('tiền trang: gửi rồi rút khi S.tk đã có mốc tháng', g === 400 && b1 === 600 && r === 400 && S.bac === 1000 && S.tk.tnp === 3, `gửi ${g}, rút ${r}, còn ${S.bac}`);
    S.tk = { tnp: 3 }; S.bac = 1000; y('tiền trang: chưa gửi mà rút thì không đổi bạc', TTR.rut(S, 1e12) === 0 && S.bac === 1000);
    S.node = S.nha; const ng = Object.keys(NODE).find(n => n !== S.nha), a = SK.gia(S, 0); S.node = ng; const b = SK.gia(S, 0); y('ăn cơm nhà ở nhà riêng rẻ hơn ăn ở nơi khác', S.nha && a < b, `${a} so với ${b}`);
  },
  dot03(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    G('(() => { const o = log; globalThis.__ghiLog = []; log = function (t, c) { globalThis.__ghiLog.push(String(t)); return o.apply(this, arguments); }; })()');
    const mx = G('mx'), T = G('TOAN'), goc = TG.chup(), coLog = re => globalThis.__ghiLog.some(t => re.test(t));
    const veGoc = () => { TG.khoiPhuc(goc); globalThis.__ghiLog.length = 0; S.bac = 5000; S.dang = null; S.ay = null; S.cong = null; S.cc_qua = {}; S._pk = null; };
    const day = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); S.thuong = []; };
    const song = p => p && !p.vo && !p.chet && p.node !== '__chet__';
    const vao = n => { veGoc(); datNac(n); S.th = { tien: {}, nac: n }; day(); };
    // --- thù với người chơi phai (chốt 2026-12-23) ---
    veGoc(); { const L = NPCS.filter(song).slice(0, 3), [a, b, c] = L; S.qh_hcT = TH.idx(); const thang = n => { for (let m = 0; m < n; m++) { S.qh_hcT = TH.idx() - 1; QH.hangNgay ? QH.hangNgay() : null; } };
      L.forEach(p => { p.oan = 0; p.an = 0; delete p.huyet; }); a.th = 40; b.th = 10; TQ.oan(b, 40, 'thử'); c.th = 10; TQ.huyetThu(c, 45); const oB = b.th;
      if (!QH.hangNgay) y('thù phai: gọi được bước tháng', false); else { thang(5);
        y('thù thường phai ' + QH.CF.thuPhai + ' mỗi tháng', a.th === 40 - 5 * QH.CF.thuPhai, '40 → ' + a.th + ' sau 5 tháng'); y('thù có oán: không xuống dưới sàn oán, sàn hạ dần', b.th < oB && b.th >= TQ.sanTh(b), oB + ' → ' + b.th + ', sàn ' + TQ.sanTh(b));
        thang(120); y('huyết thù (giết người thân): 10 năm vẫn nguyên; thù thường đã hết', c.th === 45 && a.th === 0, `huyết thù ${c.th}, thù thường ${a.th}`);
        TQ.an(c, 15, 'thử'); y('huyết thù: hoá giải thì giảm', c.huyet === 15 && c.th === 15, `còn ${c.th}`); } }
    veGoc(); { const p = NPCS.find(q => song(q) && G('banCua')(q).length), o = p && G('banCua')(p)[0]; p.node = S.node; KT.thang ? KT.thang(p) : 0; if (S.ay && S.ay.loai === 'ket_tran') { KT.giai('kt_giet'); y('giết một người: người thân của họ mang huyết thù', p.chet && o.huyet === KT.CF.hanBan && o.th >= o.huyet, `${o.ten}: thù ${o.th}, huyết thù ${o.huyet}`); } else y('giết một người: vào được màn kết trận', false, JSON.stringify(S.ay)); }
    // --- áp giải ở cổng ---
    veGoc(); { const cong = DATA.ban_do.nut.map(n => CC.congNut(n.id)).filter(g => g && g.k && Object.keys(ADJ[g.node] || {}).length); const g = cong.find(z => NPCS.some(p => song(p) && p.k === z.k)), tu = g && Object.keys(ADJ[g.node])[0];
      if (!g) y('áp giải: tìm cổng', false); else {
        const p = NPCS.find(q => song(q) && q.k === g.k), la = NPCS.find(q => song(q) && q.k !== g.k); S.node = g.node; S.dd = 'hub'; (S.da_qua = {})[g.key] = 1; S.qh[g.k] = { hc: 0, th: 0 };
        NVB.dang(); S.nv = S.nv || {}; Object.assign(S.nv, { m: { 1: { id: 1, loai: 'bat', tt: 'nhan', muc: p.id, ten: 'bắt thử', node: g.node, k: null, bac: 100, han: S.ngay + 90 } } });
        p.node = S.node; KT.thang(p); const coTroi = S.ay && S.ay.opts.some(x => x.id === 'kt_bat'); if (S.ay) KT.giai('kt_bat'); y('thắng mục tiêu: có lựa chọn trói, trói xong thì đang áp giải', coTroi && S.nv.giu && S.nv.giu.pid === p.id);
        y('áp giải người của chủ cổng: bị giữ ở lối ra', CC.chanRa(tu) && S.cong && S.cong.huong === 'ra' && CC.lyDo(g, 'ra').join() === 'tu_nhan', CC.lyDo(g, 'ra').join());
        const cach = CC.cach().map(x => x.t.id); y('áp giải: hối lộ / lẻn / tấn công được, không có khai báo', cach.includes('hoi_lo') && cach.includes('tan_cong') && !cach.includes('khai_bao'), cach.join(', '));
        S.cong = null; const giu = S.nv.giu.pid; S.nv.giu.pid = la.id; y('áp giải người của thế lực khác: ra thẳng', !CC.chanRa(tu)); S.nv.giu.pid = giu;
        const b0 = S.bac; y('giao người ở bảng: nhận thưởng, người đó bị giam, hết áp giải', NVB.tra(1) && S.bac > b0 && p.giam > S.ngay && !S.nv.giu, `+${S.bac - b0} bạc`); y('giao xong: ra cổng bình thường', !CC.chanRa(tu)); } }
    // --- góp vốn: chuyến hàng ---
    veGoc(); { let x = null; for (let m = 0; m < 3 && !x; m++) { for (const n of DATA.ban_do.nut) { S.node = n.id; x = VON.keo().find(k => k.loai === 'hang'); if (x) break; } if (!x) sauThang(1); }
      if (!x) y('chuyến hàng: tìm kèo', false, 'không nơi nào rao'); else { const nut = S.node, lai = VON.uocLai(x), giu0 = VON.CF.cuop, giu1 = VON.CF.cuopBuoc, chayChuyen = cuop => { S.von = []; S.bac = 5000; STL.thu(x.k, 1e6); VON.CF.cuop = cuop; VON.CF.cuopBuoc = 0; S.node = nut; globalThis.__ghiLog.length = 0; const ok = VON.gop(x.id, 1), v = S.von[0]; if (!ok) return null; let m = 0; while ((S.von || []).length && m++ < 12) TH.thangQua(true); return { v, m, l: globalThis.__ghiLog.find(t => /^Chuyến hàng/.test(t)) || '' }; };
        const moc = TG.chup(), a = chayChuyen(0); TG.khoiPhuc(moc); const b = chayChuyen(1); VON.CF.cuop = giu0; VON.CF.cuopBuoc = giu1;
        const ve = a && +((a.l.match(/nhận (-?\d+) bạc/) || [])[1]);
        y('chuyến hàng về: đúng tháng, nhận vốn + lời đã báo', a && ve === Math.round(a.v.von * (1 + a.v.lai)) && a.m === a.v.den - a.v.t && Math.abs(a.v.lai - lai) < 1e-9, a && `${a.l} (ước ${Math.round(lai * 100)} %, ${a.m} tháng)`);
        y('chuyến hàng bị cướp: mất hết vốn góp, kèo đóng', b && /bị cướp: mất/.test(b.l) && !S.von.length, b && b.l); } }
    // --- tổ đội săn: bắt buộc phát sinh nợ chia ---
    { const nut = DATA.ban_do.nut.map(n => n.id).find(n => DOISAN.quaiO(n).length);
      const san = () => { for (let j = 0; j < 60; j++) { veGoc(); datNac(12); day(); const cho = S.node, ds = NPCS.filter(q => song(q) && q.node === cho && !q.bt).slice(0, 2); ds.forEach(q => { q.hc = 60; q.th = 0; q.tui = {}; }); ds.forEach(q => DOISAN.moi(q)); S.node = nut; S.dd = 'hub'; R.v = hat(j); S.ngay += j % 25; S.doi && (S.doi.t = TH.idx()); DOISAN.san(DOISAN.quaiO(nut)[0]); if (S.doiChia && DOISAN.tongNo() > 0) return Object.keys(S.doiChia.no).filter(k => S.doiChia.no[k] > 0).map(k => NPCS[k]); } return null; };
      let q = nut && san(); y('đội săn thắng: phát sinh phần phải chia', !!q, q && `${DOISAN.tongNo()} bạc cho ${q.length} người`);
      if (q) { const no = Object.assign({}, S.doiChia.no), tong = DOISAN.tongNo(); S.bac = tong - 1; DOISAN.chiaNc(); y('chia khi thiếu bạc: không chia được, nợ còn', !!S.doiChia && S.bac === tong - 1);
        S.bac = 5000 + tong; const t0 = q.map(p => [p.bac || 0, p.hc || 0]); DOISAN.chiaNc(); y('chia phần: từng người nhận đúng phần, hảo cảm +8', !S.doiChia && S.bac === 5000 && q.every((p, k) => p.bac === t0[k][0] + no[p.id] && p.hc === t0[k][1] + 8), tong + ' bạc');
        q = san(); if (q) { const th0 = q.map(p => p.th || 0); S.doiChia.t = TH.idx() - 1; S.bac = 5000; DOISAN.nuot(); const gian = TNP.muc(q[0], { id: 'nc' }, 'gian_tham'); y('nuốt riêng: đồng đội thù +' + DOISAN.CF.anChan + ', mang tiếng', !S.doiChia && q.every((p, k) => p.th === th0[k] + DOISAN.CF.anChan) && DOISAN.dem.nc_an_chan >= 1, 'tiếng gian tham tới tai: ' + gian); q[0].hc = 60; q[0].th = 0; }
        q = san(); if (q) { TH.thangQua(true); y('để sang tháng mà không chia: thành nuốt riêng', !S.doiChia && coLog(/ghi hận trong lòng/)); } } }
    // --- thế lực đòi nợ: đấu ---
    /* thế lực đông nhất: nơi nhỏ có thể cả nhà đang bị giam, bị thương, chỉ gửi lời cảnh cáo */ { const dong = k => NPCS.filter(z => song(z) && z.k === k).length, dau = nac => { veGoc(); const p = NPCS.filter(q => song(q) && q.k && q.k !== S.k).sort((a, b) => dong(b.k) - dong(a.k) || a.id - b.id)[0]; TLT.ghiNc(p, 3); let m = 0; while (!(S.ay && S.ay.loai === 'tld') && m++ < 8) { S.ay = null; S.dang = null; TH.thangQua(true); }   /* chuyện khác xảy ra trước thì bỏ qua, chờ tới lượt người đòi nợ */ if (!S.ay || S.ay.loai !== 'tld') return null; const a = S.ay, k = a.k, tay = NPCS[a.npc]; if (nac) { datNac(nac); tay.nac = Math.min(tay.nac, 6); } else { tay.nac = 12; } day(); S.bac = 5000; const d0 = S.noNc[k].d, b0 = S.bac, tb = tay.bac || 0; AY.giai('tld_dau'); return { k, d0, b0, tb, tay, d: (S.noNc[k] || {}).d }; };
      const t = dau(12); y('đòi nợ, đấu và thắng: nợ vơi 1,5, được chọn xử trí kẻ thua', t && Math.abs(t.d - Math.max(0, t.d0 - 1.5)) < 0.02 && S.ay && S.ay.loai === 'ket_tran', t && `nợ ${t.d0} → ${t.d}, màn ${S.ay && S.ay.loai}`); if (S.ay) KT.giai('kt_tha');
      const u = dau(0); y('đòi nợ, đấu và thua: mất 30 % bạc, nợ xoá, không chết', u && S.bac === u.b0 - Math.round(u.b0 * 0.3) && u.d === undefined && !S.chet, u && `bạc ${u.b0} → ${S.bac}, kẻ đòi ${u.tb} → ${u.tay.bac}, còn chờ: ${S.ay && S.ay.loai}`); }
    // --- sự kiện: kích hoạt tự nhiên, bỏ giữa chừng, tua nhanh ---
    { let ds = {}, kich = {}; for (let j = 0; j < 40; j++) { veGoc(); R.v = hat(j); S.ngay += j; day(); const k = ['duong_di', 'vao_khu', 'moi_ngay', 'dang_bi_thuong'][j % 4]; for (const n of DATA.ban_do.nut.slice(0, 30)) { S.node = n.id; S.dd = 'hub'; if (G('thuTrigger')(k)) { ds[S.dang.id] = 1; kich[k] = (kich[k] || 0) + 1; S.dang = null; } } } y('sự kiện tự kích hoạt khi đi / vào khu / sang tháng', kich.vao_khu > 0 && kich.moi_ngay > 0, JSON.stringify(kich) + ', ' + Object.keys(ds).length + ' sự kiện khác nhau');
      veGoc(); const ap = G('ap'), ev = T.find(e => !e.ket_qua && e.the_luc && (e.buoc || []).length > 2); S.tag.push('co_san'); const qh0 = JSON.stringify(S.qh[ev.the_luc] || { hc: 0, th: 0 }); G('startEvent')(ev); ap({ loai: 'doi_quan_he', the_luc: ev.the_luc, hao_cam: 7, thu_han: 2 }, ev); ap({ loai: 'tag', tag: 'thu_tag' }, ev); ap({ loai: 'tag', tag: 'co_san' }, ev); const coTag = S.tag.includes('thu_tag'); G('bo')();
      y('bỏ giữa chừng: hoàn quan hệ, gỡ tag của sự kiện, giữ tag có sẵn, giữ dấu ấn', coTag && !S.dang && JSON.stringify(S.qh[ev.the_luc]) === qh0 && !S.tag.includes('thu_tag') && S.tag.includes('co_san') && S.dau_an.some(d => d.ma === 'bo_giua_chung') && S.su_kien[ev.id].trang_thai === 'bo' && !(ev.nhom_loai_tru || []).some(g => S.khoa[g] === ev.id), ev.id + ' ' + JSON.stringify(S.qh[ev.the_luc]));
      let xong = 0, dung = {}, sai = [], pk = 0; for (const e of T) { veGoc(); datNac(12); day(); try { G('startEvent')(e); let g = 0; while (S.dang && g++ < 60) { const n0 = globalThis.__ghiLog.length; G('tuaNhanh')(); if (S._pk) sai.push(e.id + ': phục kích treo lại'); if (globalThis.__ghiLog.slice(n0).some(t => /Phục kích kết thúc/.test(t))) pk++; const d = S.dang; if (!d) break; const s = d.step === '__lap' ? { loai: 'lap' } : G('stepOf')(e, d.step); const l = d.bat ? 'tran' : s ? s.loai : '?'; dung[l] = (dung[l] || 0) + 1; if (!['lap', 'lua_chon', 'nop_vat', 'tran'].includes(l)) sai.push(e.id + ' dừng ở ' + l);
          if (d.bat) { const nx = d.bat.next; d.bat = null; G('tiep')(nx); } else if (l === 'lap') { G('finish')(true); } else if (l === 'nop_vat') { themVat(G('vatTen')(s.yeu_cau.vat_pham), s.yeu_cau.so); } else if (l === 'lua_chon') { const o = s.yeu_cau.lua_chon[0]; G('tiep')(o.tiep !== undefined ? o.tiep : s.tiep); } day(); } if (S.dang) sai.push(e.id + ' không hết'); else xong++; } catch (er) { sai.push(e.id + ': ' + String(er.message).slice(0, 80)); } }
      y('tua nhanh mọi sự kiện: chỉ dừng ở lựa chọn / nộp vật / trận thua, phục kích được đánh ngay', !sai.length && xong === T.length, `${xong}/${T.length}, dừng ${JSON.stringify(dung)}, phục kích ${pk}${sai.length ? ' · ' + sai.slice(0, 5).join(' ; ') : ''}`); // dữ liệu hiện chưa đặt phục kích ở phần thưởng của bước (chỉ ở lựa chọn), nên cấy thử vào một bước
      { const e = T.find(x => !x.ket_qua && (() => { const b = G('stepOf')(x, G('batDau')(x)); return b && b.loai !== 'lua_chon' && b.loai !== 'nop_vat' && b.loai !== 'chien_dau'; })()), b = G('stepOf')(e, G('batDau')(e)), cu = b.thuong_buoc; b.thuong_buoc = (cu || []).concat([{ loai: 'phuc_kich', do_kho: 'de' }]); veGoc(); datNac(12); day(); G('startEvent')(e); G('tuaNhanh')(); b.thuong_buoc = cu; y('tua nhanh qua bước có phục kích: đánh ngay, không treo lại', !S._pk && coLog(/Phục kích kết thúc/), e.id); } }
    // --- mô phỏng: nhận từng loại thưởng ---
    { const gap = {}, hong = []; for (let j = 0; j < 10; j++) { for (const h of ['tu_luyen', 'hoc_vo']) { veGoc(); datNac(2 + j % 4); day(); if (!SH.HUONG.some(x => x.id === h)) continue; S.ngay += j * 30; const kv = Object.values(KN.BY).filter(k => (k.nac_bat_dau || 1) <= S.nac && (k.so_tang || 1) > 2 && k.loai !== 'tam_phap')[j]; if (kv && KN.hocNgay(kv.id, 'thử', true)) S.kn_van = [kv.id]; if (j % 3 === 2) { DP.dam().td = DP.can(S.nac + 1) * 0.97; } const r = MP.chay(h, { im: true }); if (!r || r.err) { hong.push(h + ': ' + (r && r.err)); continue; }
          const moc = TG.chup(); for (const t of r.thuong) { TG.khoiPhuc(moc); const loai = t.id.split(':')[0], tr = JSON.stringify([S.hap, S.cs, S.dp && S.dp.trai, S.kn, S.kn_hoc]); const ok = MP.nhan(t.id), doi = tr !== JSON.stringify([S.hap, S.cs, S.dp && S.dp.trai, S.kn, S.kn_hoc]); gap[loai] = (gap[loai] || 0) + 1; if (!ok || !doi || MP.nhan(t.id) !== false) hong.push(`${h} ${t.id}: nhận ${ok}, có đổi ${doi}`); } } }
      y('mô phỏng: nhận thưởng nào cũng có tác dụng, chỉ nhận được một lần', gap.td > 0 && gap.kn > 0 && gap.cs > 0 && !hong.length, JSON.stringify(gap) + (hong.length ? ' · ' + [...new Set(hong)].slice(0, 4).join(' ; ') : '')); }
    // ba loại thưởng hiếm gặp trong lượt chạy ngắn: dựng báo cáo tay rồi nhận qua đúng đường MP.nhan
    { const kq = {}; const nhan = (t, doi) => { veGoc(); datNac(3); day(); S.mp_bao = { id: 1, truoc: { nac: 3, td: 0 }, sau: {}, thuong: [t], nhan: null }; const c = doi(); kq[t.id.split(':')[0]] = MP.nhan(t.id) === true && doi() !== c && MP.nhan(t.id) === false; }; const k = Object.values(KN.BY).find(x => (x.nac_bat_dau || 1) <= 3 && !S.kn[x.id] && !KN.lyDoKhongHoc(x, false).length);
      nhan({ id: 'cg', ten: 'cg', mo: '', den: 4 }, () => JSON.stringify(S.hap && S.hap.muc)); nhan({ id: 'trai', ten: 'trai', mo: '' }, () => String(S.dp && S.dp.trai)); if (k) nhan({ id: 'hoc:' + k.id, ten: 'hoc', mo: '', kid: k.id }, () => JSON.stringify([S.kn, S.kn_hoc])); else kq.hoc = 'không có võ học được ở nấc 3';
      veGoc(); datNac(4); S.mp_bao = { truoc: { nac: 3, td: 0 }, thuong: [{ id: 'cg', ten: 'cg', mo: '', den: 4 }], nhan: null }; kq.het_han = MP.nhan('cg') === false && !S.mp_bao.nhan;
      y('mô phỏng: thưởng cảnh giới / trải nghiệm / học võ nhận được; cảnh giới đã đổi thì hết hiệu lực', Object.values(kq).every(v => v === true), JSON.stringify(kq)); }
    // --- tu hành C6, D3, D4 ---
    { const q = TUH.CF.quan[4], bc = () => TUH.binhCanh(q.thanh); vao(4); Object.keys((TUH.CF.chang.find(x => 4 <= x[0]) || [])[1]).forEach(t => { S.th.tien[t] = 100; }); S.th.banBo = true; S.th.mg = true; const b0 = bc(); S.th.tien[q.thanh] = b0; if (b0 >= 100) y('C6 thanh phá quan có bình cảnh', false, b0); else { let n = 0; while (n < 200 && S.nac === 4 && bc() < b0 + 1) { S.tam = mx('tam_luc'); TUH.bam(q.thanh); n++; } y('C6 kẹt ở thanh phá quan: mài được', S.nac > 4 || S.th.tien[q.thanh] > b0, `${q.thanh}: bình cảnh ${b0} → ${bc()}, thanh ${S.th.tien[q.thanh]} sau ${n} lần`); } }
    { const loi = []; let so = 0; for (const n of [3, 6, 10, 14, 17]) { vao(n); const t = Object.keys((TUH.CF.chang.find(x => n <= x[0]) || [])[1])[0]; S.th.mg = true; S.th.tien[t] = 0; const v = TUH.dsVat(t).filter(x => x.nap).pop(); if (!v) { loi.push('nấc ' + n + ': không có vật'); continue; } let k = 0; while (S.nac === n && (S.th.tien[t] || 0) < 100 && k < 60) { S.tui[v.it.ten] = 1; S.tam = mx('tam_luc'); const cu = S.th.tien[t]; TUH.luyenHoa(t, v.it.ten); k++; if (S.nac === n && S.th.tien[t] === cu) break; } so++; if (S.nac === n && S.th.tien[t] < 100) loi.push(`nấc ${n} ${t}: ${v.it.ten} dừng ở ${S.th.tien[t]} sau ${k} lần`); } y('D3 ăn vật bậc hiếm nhiều lần: luôn lấp đầy thanh', !loi.length && so === 5, loi.join(' ; ') || so + ' đại cảnh giới'); }
    { const loi = [], ghi = []; for (const d of TUH.CF.dai) { vao(d.tu); const m = (d.mat || TUH.CF.mat)[0], tc0 = TUH.tuChat(m); let k = 0; while (TUH.conHanMuc(m) > 0 && k++ < 20) { S.tui[d.vat] = 1; TUH.tayCot(m); } const duoc = S.can_tang[d.tu + '|' + m] || 0, muc = d.hanMuc || TUH.CF.hanMuc; S.tui[d.vat] = 1; const tc1 = TUH.tuChat(m); TUH.tayCot(m); ghi.push(`${d.ten} +${duoc}/${muc}`); if (duoc > muc || tc1 !== tc0 + duoc || TUH.tuChat(m) !== tc1 || S.tui[d.vat] !== 1 || (duoc < muc && tc1 < NV.tran())) loi.push(d.ten); } y('D4 hạn mức căn cốt mỗi dải: dừng đúng mức (hoặc chạm trần tư chất), không tốn vật', !loi.length, ghi.join(', ') + (loi.length ? ' · sai: ' + loi.join(', ') : '')); }
    // --- đạo lữ ---
    { const vai = S.vai; veGoc(); const L = NPCS.filter(p => song(p) && p.node === S.node && p.dl == null && p.dlCua == null && !p.vc); const [a, b] = L; L.forEach(p => { p.hc = 75; p.th = 0; }); y('đạo lữ khi mị lực thiếu: từ chối, nêu lý do', MD.mi() >= NM.CF.miDL || /mị lực/.test(NM.ket(a, 'dao_lu')), 'mị lực ' + MD.mi() + '/' + NM.CF.miDL);
      S.vai = 'Công tử'; const b0 = S.bac, r = NM.ket(a, 'dao_lu'); y('đạo lữ đủ điều kiện: kết được, trừ sính lễ, tầng 4', a.qhR === 'dao_lu' && S.nm.dl === a.id && S.bac < b0 && a.tq === 4, r.slice(0, 90)); y('đạo lữ: người đó không nhận người khác nữa', NM.dk(a, 'ket_nghia').length > 0);
      TQ.phanBoi(a, a.hc, 'thử'); y('phụ đạo lữ: dứt tình, kết lại phải từ đầu', !a.qhR && S.nm.dl == null && a.dlCua == null); S.vai = vai; }
    veGoc();
  },
  // truy sát người chơi (G15): kiểu ra tay theo tính cách kẻ chủ mưu, đợt sau mạnh hơn, xử đợt; thế lực đòi nợ người chơi (F3); tổ đội săn (F7)
  ts_tl(search, i) {
    napVao(search == null ? '?dd=1' : search, +i || 0);
    G('(() => { const o = log; globalThis.__ghiLog = []; log = function (t, c) { globalThis.__ghiLog.push(String(t)); return o.apply(this, arguments); }; })()');
    const goc = TG.chup(), veGoc = () => { TG.khoiPhuc(goc); globalThis.__ghiLog.length = 0; S.bac = 5000; S.dang = null; S.ay = null; };
    const song = p => p && !p.vo && !p.chet && p.node !== '__chet__', tw = (p, t) => (p.tag_w || {})[t] || 0;
    // G15: ba nhóm tính cách × ba mức leo thang, mỗi ô 15 ngày khác nhau
    const nhom = { 'tà ác': p => tw(p, 'ta_ac') + tw(p, 'tan_bao') - tw(p, 'am_hiem'), 'âm hiểm': p => tw(p, 'am_hiem') - tw(p, 'ta_ac'), 'tham': p => tw(p, 'tham') - tw(p, 'chinh_truc') - tw(p, 'nhat_gan') - tw(p, 'am_hiem') /* kẻ tham mà nhát thì bỏ độc, không cướp */, 'hiếu thắng / nóng nảy': p => tw(p, 'hieu_thang') + tw(p, 'nong_nay') + tw(p, 'khinh_nguoi') };
    const ket = {}; let tong = 0;
    for (const [ten, f] of Object.entries(nhom)) {
      const pid = NPCS.filter(song).sort((a, b) => f(b) - f(a))[0].id;   // TG.khoiPhuc thay đối tượng NPC bằng bản sao: lấy lại theo id sau mỗi lần về gốc
      for (const [vn, bl] of [[0, 0], [1, 0], [2, 2]]) { const d = {};
        for (let j = 0; j < 15; j++) { veGoc(); const p = NPCS[pid]; S.ngay = 10 + j * 7; p.hc = -60; p.th = 80; if (p.bac == null) NHQ.dam(p); p.bac = 1e6; TS.ds(); if (vn) S.ts.vend[p.id] = { n: vn, next: 0, bl };
          const w = TS._ke(p.id, !!vn); const k = w ? w.loai : 'không ra tay'; d[k] = (d[k] || 0) + 1; tong++; }
        ket[ten + ' · đợt ' + (vn + 1)] = Object.entries(d).map(([k, v]) => k + ' ' + v).join(', '); } }
    y('G15 kiểu ra tay theo tính cách × đợt (số liệu, 15 lần mỗi ô)', tong === 180, Object.entries(ket).map(([k, v]) => k + ': ' + v).join(' | '));
    { const can = { 'tà ác': 'sat_thu', 'âm hiểm': 'doc', 'tham': 'cuop', 'hiếu thắng / nóng nảy': 'chan_duong' }, kq = {};
      for (const [ten, f] of Object.entries(nhom)) { const pid = NPCS.filter(song).sort((a, b) => f(b) - f(a))[0].id; veGoc(); const p = NPCS[pid]; S.bac = 20000; S.ngay = 10; p.hc = 0; p.th = 100; NHQ.dam(p); p.bac = 1e6; TS.ds(); const cov = CY.cov(p), w = TS._ke(p.id, false); kq[ten] = (w ? w.loai : '-') + (cov > 0 ? '' : ' (không thèm của)'); }
      y('G15 thù sâu, người chơi giàu: tà ác thuê thích khách, âm hiểm bỏ độc, tham cướp (khi đang thèm của), hiếu thắng chặn đường', Object.entries(can).every(([k, v]) => kq[k].startsWith(v) || (v === 'cuop' && /không thèm/.test(kq[k]))), JSON.stringify(kq)); }
    // xử một đợt: mở đợt, chọn bỏ chạy / hoà giải, đợt sau mạnh hơn
    { const pid = NPCS.filter(song).sort((a, b) => nhom['hiếu thắng / nóng nảy'](b) - nhom['hiếu thắng / nóng nảy'](a))[0].id, xu = {}, leo = []; let lv = [], p = null;
      for (const cach of ['chay', 'hoa_giai', 'danh']) { let w = null; for (let j = 0; j < 15 && !w; j++) { veGoc(); p = NPCS[pid]; S.hp = G('mx')('khi_huyet'); S.ngay = 10 + j * 7; p.hc = -60; p.th = 80; NHQ.dam(p); p.bac = 1e6; TS.ds(); w = TS._ke(p.id, false); if (w && !['chan_duong', 'cuop', 'sat_thu'].includes(w.loai)) w = null; } if (!w) { xu[cach] = 'không ra tay'; continue; } TS._mo(w); const co = (S.ay && S.ay.opts || []).map(o => o.id);
        if (!co.includes(cach)) { xu[cach] = 'không có lựa chọn (có: ' + co.join(',') + ')'; continue; }
        globalThis.__ghiLog.length = 0; if (window.AY && AY.giai) AY.giai(cach); else TS.giai(cach);
        const v = (S.ts.vend || {})[p.id]; if (v && TS.CF.baoLuc[w.loai]) leo.push(v.bl || 0); xu[cach] = (S.ay ? 'còn mở · ' : '') + (v ? 'quay lại đợt ' + (v.n + 1) : 'kết thúc') + ' · ' + globalThis.__ghiLog.filter(t => !/^Trận với|THƯƠNG/.test(t)).slice(0, 2).join(' / ').slice(0, 90);
        if (v) { S.ngay = v.next; const w2 = TS._ke(p.id, true); if (w2) lv.push(w.lv + ' → ' + w2.lv); } }
      y('G15 xử đợt (chạy / hoà giải / đánh) không lỗi; né thì đợt sau quay lại', Object.values(xu).every(x => !/không có lựa chọn/.test(x)), Object.entries(xu).map(([k, v]) => k + ': ' + v).join(' | ') + (lv.length ? ' · nấc kẻ tới ' + lv.join(', ') : ''));
      y('G15 né đợt bạo lực: bậc leo thang tăng', leo.length > 0 && leo.every(x => x >= 1), leo.join(', ')); }
    // (đoạn trên) né đợt bạo lực phải cộng bậc leo thang v.bl: dòng này từng bị nuốt vào chú thích 2026-11-27 → 12-23
    // F3: người chơi gây nợ máu với thế lực → sau vài tháng họ cử người chặn đường đòi đền
    veGoc(); { const p = NPCS.find(q => song(q) && q.k && q.k !== S.k && NPCS.filter(z => song(z) && z.k === q.k).length >= 3);
      TLT.ghiNc(p, 3); const no = (S.noNc || {})[p.k]; let thang = 0; while (!(S.ay && S.ay.loai === 'tld') && thang < 8) { S.bac = Math.max(S.bac, 5000); TH.thangQua(true); thang++; }
      const a = S.ay; y('F3 nợ máu với thế lực: vài tháng sau có người chặn đường đòi đền', a && a.loai === 'tld' && a.k === p.k, a ? `sau ${thang} tháng: ${a.txt.slice(0, 80)}` : 'không ai tới sau 8 tháng; ' + JSON.stringify(TLT.dem));
      if (a) { const b0 = S.bac, th0 = S.qh[p.k].th; TLT.giaiNc('tld_tra'); y('F3 đền bạc: xoá nợ, bớt thù', S.bac === b0 - a.gia && !(S.noNc || {})[p.k] && S.qh[p.k].th < th0 + 0.01, `−${a.gia} bạc, thù ${th0} → ${S.qh[p.k].th}`); } }
    veGoc(); { const p = NPCS.find(q => song(q) && q.k && q.k !== S.k && NPCS.filter(z => song(z) && z.k === q.k).length >= 3); TLT.ghiNc(p, 3); let thang = 0; while (!(S.ay && S.ay.loai === 'tld') && thang < 8) { TH.thangQua(true); thang++; }
      if (S.ay) { const d0 = S.noNc[p.k].d, th0 = S.qh[p.k].th; TLT.giaiNc('chay'); y('F3 lánh đi: nợ nặng thêm, thù +5', S.noNc[p.k].d > d0 && S.qh[p.k].th === th0 + 5, `nợ ${d0} → ${S.noNc[p.k].d}`); } }
    // F7: rủ NPC thân đi săn, săn yêu thú ở nơi có, chia phần hoặc nuốt riêng
    veGoc(); { const nut = DATA.ban_do.nut.map(n => n.id).find(n => DOISAN.quaiO(n).length), cho = S.node;   // yêu thú ở vùng hoang (không ai ở): rủ người ở chỗ mình rồi mới đi
      if (!nut) y('F7 tìm nơi có yêu thú', false);
      else { datNac(8); const ds = NPCS.filter(q => song(q) && q.node === cho && !q.bt && !q.vo).slice(0, 2); ds.forEach(q => { q.hc = 60; q.th = 0; });
        const p0 = ds[0]; p0.hc = -10; p0.th = 30; const r0 = DOISAN.moi(p0); y('F7 rủ người chưa thân: từ chối', /chưa tin/.test(r0) || /không đi/.test(r0), r0); p0.hc = 60; p0.th = 0;
        const r1 = ds.map(q => DOISAN.moi(q)); const doi = DOISAN.doiNc ? DOISAN.doiNc() : [];
        y('F7 rủ người thân: vào đội', doi.length >= 1, r1.join(' · ') + ' · đội ' + doi.length);
        S.node = nut; S.dd = 'hub';
        const id = DOISAN.quaiO(nut)[0], lvMot = DOISAN.nacQuai(TN.nl[id].d), lvDoi = DOISAN.lvQuai(TN.nl[id].d);
        y('F7 có đồng đội thì yêu thú yếu đi', lvDoi <= lvMot, `nấc ${lvMot} → ${lvDoi}`);
        let thang = false; for (let j = 0; j < 6 && !thang; j++) { S.hp = G('mx')('khi_huyet'); S.tam = G('mx')('tam_luc'); R.v = hat(j); S.ngay += 1; thang = DOISAN.san(id) && !!(S.doiChia || globalThis.__ghiLog.some(t => /Hạ được yêu thú/.test(t))); }
        const thua = DOISAN.dem.nc_thua || 0, chay = globalThis.__ghiLog.filter(t => /Cả đội tháo chạy, .* bị thương/.test(t)).length;
        y('F7 đi săn: thắng thì được vật, thua thì cả đội chạy, người yếu nhất bị thương (người đã thương thì không theo nữa; số liệu: thắng / thua)', thang || (thua > 0 && chay >= 1 && chay <= thua), JSON.stringify(DOISAN.dem) + ', ' + chay + ' lần có người bị thương khi chạy');
        if (S.doiChia) { const no = DOISAN.tongNo(), b0 = S.bac = Math.max(S.bac, no); /* món rớt có thể đắt hơn bạc đang có */ DOISAN.chiaNc(); y('F7 chia phần: trả bạc cho đồng đội', S.bac === b0 - no && !S.doiChia, no + ' bạc'); }
        else y('F7 chia phần', true, 'không có nợ chia (đồng đội lấy vật trước)'); } }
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
        if (p.chet || p.dead) { const v = JSON.stringify([p.node, p.nac]), c = chetCu.get(p.id); if (c && (c[0] !== v || (p.bac || 0) > c[1])) ghi('người chết vẫn đổi (nút, nấc) hoặc nhận thêm bạc', p.id + ' ' + c + ' → ' + v + ' ' + p.bac); chetCu.set(p.id, [v, p.bac || 0]); continue; }   // bạc người chết giảm là thừa kế / về quỹ (so_bac.js, gia_dinh.js)
        if (p.bac !== undefined && (!so(p.bac) || p.bac < 0)) ghi('bạc NPC hỏng hoặc âm', p.id + ':' + p.bac);
        if (p.th != null && !so(p.th) || p.hc != null && !so(p.hc)) ghi('thù / hảo cảm với người chơi không phải số', p.id + ':' + JSON.stringify(p.th).slice(0, 40));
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
    const tt = KN.tanThu ? KN.tanThu()[0] : a; const gTT = tt && KN.giaNoi(tt), gCu = tt && MB.gia(Math.max(5, Math.round(BT1.giaCu(tt) * 0.5)), MB.hang(tt));   /* giá theo màu của bản (4.4g) */
    y('nhà trưởng thôn: nửa giá cũ × màu của bản', tt && gTT === gCu, gTT, gCu); y('mua được với 60 bạc', gTT <= 60, gTT);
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
  // K3b trên địa điểm thật, KHÔNG giả KTE.dd / điều kiện học (2026-12-23: ca k3b giả cả hai nên đạt trong khi ở game không đổi được sách nào)
  k3b_that() {
    napVao('?dd=1', 0); NV.dam();
    const UI = G('UI'); UI.st = UI.st || {}; UI.st.cpc = { chi: null };
    const noi = []; const A = DD_ACT.find(a => a.k === 'cpc'), n0 = S.node, d0 = S.dd;
    for (const n in DATA.dia_diem) for (const d of DATA.dia_diem[n].dia_diem || []) { S.node = n; S.dd = d.id; let c = false; try { c = !!A.ok(d); } catch (e) { } if (c) noi.push({ n, d, chu: BT1.chuNoi(KTE.dd()) }); }
    S.node = n0; S.dd = d0;
    const kin = noi.filter(x => !/cong_phap_cac/.test(x.d.id)), hieu = noi.filter(x => /cong_phap_cac/.test(x.d.id));
    y('mọi nơi giữ sách trong sơn môn có chủ', kin.length > 0 && kin.every(x => x.chu), kin.filter(x => x.chu).length + '/' + kin.length);
    y('Công Pháp Các công khai không thuộc môn nào', hieu.length > 0 && hieu.every(x => !x.chu), hieu.filter(x => x.chu).length, 0);
    S.node = 'NODE_04'; S.dd = 'tang_kinh_cac'; S.thanh_vien = {}; S.ch = {}; const tl = 'C2-02';
    y('người ngoài, nấc thấp: vẫn bị cửa cảnh giới, không thấy sách kín', !!KN.chanMua() && !KN.hang().some(x => x.the_luc === tl && !x.ban_cong_khai), KN.chanMua());
    S.thanh_vien[tl] = true; S.ch[tl] = 2000; S.bac = 0;
    y('người trong môn: không bị cửa cảnh giới', KN.chanMua() === '', KN.chanMua());
    const h = KN.hang(), mon = h.filter(x => x.the_luc === tl);
    y('sách bản môn đứng đầu danh sách (ngăn chỉ vẽ 60 cuốn)', mon.length > 0 && h.slice(0, mon.length).every(x => x.the_luc === tl), mon.length + '/' + h.length);
    const html = UI.them.cpc.ve(); y('ngăn Bí tịch ghi giá cống hiến', /Đổi \d+ cống hiến/.test(html) && /Tàng thư của/.test(html));
    for (const t in S.tc) S.tc[t] = 90;   // nhân vật đủ tư chất, chỉ số bằng mức của nấc; điều kiện học vẫn xét thật
    let k = null; for (let nac = S.nac; nac <= 12 && !k; nac++) { S.nac = nac; CS.dam(); for (const b in S.cs) S.cs[b] = Math.max(S.cs[b], CS.F(nac)); k = KN.hang().find(x => x.the_luc === tl && !KN.lyDoKhongHoc(x).length); }
    y('có sách bản môn học được khi đủ tư chất (nấc ≤ 12)', !!k, k ? k.ten + ' nấc ' + S.nac : KN.hang().filter(x => x.the_luc === tl).slice(0, 4).map(x => x.ten + ': ' + KN.lyDoKhongHoc(x).join('; ')).join(' | '));
    if (k) { const gia = TLV.diem(S.nac, BT1.giaTl(k, tl)); KN.mua(k.id); y('đổi: trừ đúng cống hiến, không trừ bạc, có thanh lĩnh hội', S.ch[tl] === 2000 - gia && S.bac === 0 && !!(S.kn_hoc && S.kn_hoc[k.id]), gia + ' điểm, còn ' + S.ch[tl]);
      const c1 = S.ch[tl]; KN.mua(k.id); y('đang lĩnh hội thì không đổi lần nữa', S.ch[tl] === c1); }
    S.qh[tl] = Object.assign({ hc: 0, th: 0 }, S.qh[tl], { th: 50 }); y('thù với môn quá cao thì không cho đổi', /thù hận/.test(KN.chanMua()), KN.chanMua());
  },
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
    S.ch = S.ch || {}; const d = TLV.diem(S.nac, BT1.giaTl(k, tl)); S.ch[tl] = d + 5; S.bac = 0;
    KN.mua(k.id); y('đổi bằng cống hiến: trừ đúng điểm', S.ch[tl] === 5, (d + 5) + ' → ' + S.ch[tl]);
    y('đổi xong có thanh lĩnh hội', !!(S.kn_hoc && S.kn_hoc[k.id]) || !!S.kn[k.id]);
    const k2 = KN.hang().find(x => x.the_luc === tl && !S.kn[x.id] && !(S.kn_hoc || {})[x.id] && !KN.lyDoKhongHoc(x).length);
    if (k2) { S.ch[tl] = 0; const g2 = BT1.giaTl(k2, tl); S.bac = g2 + 10; const nk0 = STL.so(tl).bac; KN.mua(k2.id); y('thiếu điểm, đủ bạc: bạc vào ngân khố', STL.so(tl).bac - nk0 === g2 && S.bac === 10, STL.so(tl).bac - nk0, g2); }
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
  // Bước 3.10: sổ tay, điều đã biết về từng người, lọc tin, nếp và mục tiêu thế lực (the_gioi/169 §3.5, 156 F3; so_tay.js)
  dot310(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); const STY = window.STY, NP = G('NPCS'), NTL = window.NTL;
    if (/[?&]st=0/.test(search)) { y('tắt: không có sổ tay', !STY); sauThang(60); return y('… không đổi mục tiêu, không ghi sổ người', !Object.values(S.tgx.tl).some(s => s.mt || s.mtv) && !(S.biet || {}).nguoi && !(S.biet || {}).tl); }
    y('có mô đun', !!STY); if (!STY) return; sauThang(1);
    const ma = s => String(s).replace(/&/g, '&amp;'), TCG = window.TCG, BIET = window.BIET, song = () => NP.filter(p => !p.vo && !p.chet);
    const p = song().filter(p => !p.hc && !p.th && !(S.quen || {})[p.id] && !(S.thanh_vien || {})[p.k] && Object.keys(p.kn || {}).length)[0] || song().filter(p => !(S.quen || {})[p.id])[0];
    const cg = window.CG ? CG.nhan(p.nac) : 'nấc ' + p.nac, dong = () => STY.dongNguoi(p, true), tenCp = Object.keys(p.kn || {}).map(id => (KN.get(id) || {}).ten).filter(Boolean);
    y('chưa tiếp xúc: chỉ ghi «chưa rõ», không lộ cảnh giới, công pháp', (dong().match(/chưa rõ/g) || []).length === 2 && !dong().includes(cg) && !tenCp.some(n => dong().includes(n)), dong());
    y('chưa tiếp xúc: không có trong sổ tay', !STY.html().includes(p.ten), p.ten);
    S.node = p.node; TCG.themQuen(p.id, 'chao'); y('mới chào một lần: vẫn chưa rõ', !STY.ve(p).cg);
    TCG.themQuen(p.id, 'nghe_ngong'); y('nghe đồn về người ta không cho biết cảnh giới', !STY.ve(p).cg);
    TCG.themQuen(p.id, STY.CF.quenCg); y('đủ quen: biết cảnh giới, có nguồn và tháng', STY.ve(p).cg && STY.ve(p).cg.v === p.nac && dong().includes(cg) && /tháng \d+\/năm \d+/.test(dong()), dong());
    y('… công pháp cần quen hơn', !STY.ve(p).cp.length);
    TCG.themQuen(p.id, STY.CF.quenCp); y('quen hơn: biết công pháp chính (nếu người ta có)', !Object.keys(p.kn || {}).length || STY.ve(p).cp.length >= 1, dong());
    { const nac = p.nac; p.nac = nac + 1; y('người ta lên cảnh giới sau đó thì sổ chưa biết', STY.ve(p).cg.v === nac); p.nac = nac; }
    y('sổ tay có người đã biết', STY.html().includes(p.ten));
    // giao thủ
    const q = song().find(x => x !== p && !(S.quen || {})[x.id] && !STY.ve(x).cg); S.node = q.node; const hp = S.hp; battle('vua', q.ten, q.nac, { npc: q.id }); S.hp = hp; y('giao thủ thì biết cảnh giới', STY.ve(q).cg && STY.ve(q).cg.v === q.nac);
    // lời kể sai, bị tận mắt bác
    const x = song().find(x => x !== p && x !== q && !STY.ve(x).cg); STY.ghiCg(x, x.nac + 2, 'Lão Trương kể', 0.6); y('lời kể ghi «nghe nói»', STY.dongNguoi(x, true).includes('nghe nói') && STY.dongNguoi(x, true).includes('Lão Trương kể'));
    STY.ghiCg(x, x.nac, 'đã giao thủ', 1); y('tận mắt bác lời kể: lời cũ hiện gạch', STY.ve(x).cu.length === 1 && STY.dongNguoi(x, true).includes('line-through'));
    STY.ghiCg(x, x.nac + 2, 'ai đó kể', 0.8); y('lời kể sau không đè điều tận mắt', STY.ve(x).cg.v === x.nac);
    // dò hỏi qua hộp thoại
    { let ok = null; for (const A of song()) { if (ok) break; const X = BIET.ungVien(A).find(X => !STY.ve(X).cg); if (!X) continue; S.node = A.node; S.dang = null; (S.quen = S.quen || {})[A.id] = 100; A.hc = 60; window.npcAct(A.id, 'dh:' + X.id); if (STY.ve(X).cg) ok = [A, X]; }
      y('dò hỏi: người kể nói cả cảnh giới, ghi tên người kể', ok && STY.ve(ok[1]).cg.n.includes(ok[0].ten) && STY.ve(ok[1]).cg.c < 1, ok && STY.ve(ok[1]).cg.n); }
    // thế lực
    const tl = Object.keys(S.tgx.tl).filter(k => NTL.mucTieu(k).length && !(S.thanh_vien || {})[k]).sort(), k = tl.find(k => !/^DP-/.test(k));
    const that = NTL.mucTieu(k)[0];
    y('chưa nghe gì: sổ tay không có thế lực này', !STY.theLuc().some(h => h.includes('<b>' + ma(FACT(k)) + '</b>')));
    let sai = null; for (let j = 0; j < 40 && !sai; j++) { const m = STY.ngheTL(k, 'nghe đồn', 0.1, 'thu' + j); if (m.v !== that.id) sai = m; }
    y('nghe đồn có thể sai', !!sai, sai && sai.v + ' / thật ' + that.id);
    y('sổ tay hiện theo điều đã nghe, có nguồn', STY.theLuc().some(h => h.includes(ma(FACT(k))) && h.includes(NTL.D.danh_muc[sai.v].ten) && h.includes('nghe đồn')));
    STY.ngheTL(k, 'Thiên Nhĩ Các', 1, 'tn'); y('nguồn chắc: đúng mục tiêu, lời sai hiện gạch', S.biet.tl[k].mt.v === that.id && STY.theLuc().find(h => h.includes(ma(FACT(k)))).includes('line-through'));
    { const k2 = tl.find(z => z !== k && !/^DP-/.test(z)); S.thanh_vien = { [k2]: true }; const h = STY.theLuc().find(h => h.includes(ma(FACT(k2)))); y('là người trong: biết đúng nếp và mục tiêu', !!h && NTL.mucTieu(k2).every(m => h.includes(NTL.D.danh_muc[m.id].ten)) && NTL.nep(k2).every(t => h.includes(TCG.ten[t] || t))); S.thanh_vien = {}; }
    { const n0 = Object.keys((S.biet || {}).tl || {}).length, b0 = S.bac; let n = 0; for (let j = 0; j < 30 && !n; j++) { S.node = p.node; S.ngay++; window.TL.do(0, { cach: 'quan' }); n = Object.keys(S.biet.tl).length - n0; } y('dò tin ở quán thì nghe được chuyện thế lực ở đó', n > 0 || Object.values(S.biet.tl).some(r => r.mt && r.mt.n === 'dò ở quán')); S.bac = b0; }
    // nơi kín nghe nói
    { const e = Object.keys(DATA.dia_diem).filter(n => NODE[n] && BIET.co(n)).flatMap(n => DATA.dia_diem[n].dia_diem.map(d => [n, d])).find(([n, d]) => BIET.kin(n, d) === 1 && BIET.noi(S, n, d) === 0);
      if (e) { BIET.ghiNoi(S, e[0], e[1], 'don', 0.4); y('nơi nghe nói có trong sổ tay', STY.html().includes(e[1].ten)); S.biet.noi[e[0] + ':' + e[1].id].sai = true; y('tin nơi đã bị bác hiện gạch', STY.html().includes('tin sai')); } }
    { const id = window.TL.tao({ id: 'sk_AL999_thu_hoan', t: 'Thú hoang tràn ra làm loạn ở bìa rừng (sói).', node: 'khong_o_day', loai: 'su_kien' }); y('chưa nghe thì bãi săn không có', !STY.html().includes('bìa rừng')); window.TL.nghe(id, 'bat_gap'); y('tin thú hoạn đã nghe nằm ở mục bãi săn', STY.html().includes('Bãi săn đã nghe') && STY.html().includes('bìa rừng')); }
    // lọc tin
    themTin({ t: p.ten + ' vừa đi xa.', node: 'khong_o_day' }); themTin({ t: FACT(k) + ' dựng cơ sở.', node: 'khong_o_day' }); themTin({ t: 'Trời mưa to.', node: S.node });
    const L = tinHien(), loc = l => STY.locTin(L, l).map(z => z.t);
    y('lọc người quen', loc('quen').some(t => t.startsWith(p.ten)) && !loc('quen').includes('Trời mưa to.'));
    y('lọc thế lực', loc('tl').some(t => t.startsWith(FACT(k))) && !loc('tl').includes('Trời mưa to.'));
    y('lọc nơi mình ở', loc('noi').includes('Trời mưa to.') && !loc('noi').includes(p.ten + ' vừa đi xa.'));
    y('lọc tất cả giữ nguyên', STY.locTin(L, 'all').length === L.length);
    // chỉ đọc
    { const bam = () => RNG.bam(JSON.stringify([S, NPCS, G('REL')])) + ':' + R.v, a = bam(); for (let j = 0; j < 2; j++) { STY.html(); STY.theLuc(); NP.filter(z => !z.vo).forEach(z => STY.dongNguoi(z, true)); STY.locTin(tinHien(), 'quen'); STY.locTin(tinHien(), 'tl'); if (window.UI && UI.ngan) { UI.st.tabSo = 'st'; UI.ngan.mo('so'); } } y('đọc sổ không đổi trạng thái', bam() === a); }
    // lưu / nạp
    { const h0 = STY.html(), b0 = JSON.stringify(S.biet); LUU.save('1'); delete S.biet; y('tải lại: điều đã biết còn nguyên', LUU.load('1') && JSON.stringify(S.biet) === b0 && STY.html() === h0); }
    // đổi mục tiêu qua thời gian: 30 năm thật mất vài phút nên rút hạn xét (đạt sau 12, bỏ sau 24 tháng) và chạy 36 tháng ngầm
    { const m0 = TG.chup(), goc = {}; for (const z in S.tgx.tl) goc[z] = JSON.stringify(NTL.mucTieu(z)); const giu = [STY.CF.toiThieu, STY.CF.han]; STY.CF.toiThieu = 12; STY.CF.han = 24; const t0 = Date.now(); sauThang(36); const giay = (Date.now() - t0) / 1000;
      const doi = Object.keys(goc).filter(z => S.tgx.tl[z] && JSON.stringify(NTL.mucTieu(z)) !== goc[z]);
      y('có thế lực đổi mục tiêu, không phải tất cả', doi.length > 0 && doi.length < Object.keys(goc).length, `${doi.length}/${Object.keys(goc).length} (lượt: ${JSON.stringify(STY.dem)}) ${giay} s`);
      y('mục tiêu mới hợp lệ, thế lực nhỏ một, gốc không quá hai', doi.every(z => { const m = NTL.mucTieu(z); return m.length >= 1 && m.length <= (/^DP-/.test(z) ? 1 : 2) && m.every(a => NTL.D.danh_muc[a.id] && a.id !== 'dai_kiep' && a.dich !== z); }));
      const mau = JSON.stringify(Object.keys(S.tgx.tl).sort().map(z => S.tgx.tl[z].mt || 0));
      TG.khoiPhuc(m0); sauThang(36); STY.CF.toiThieu = giu[0]; STY.CF.han = giu[1]; y('chạy lại: đổi y như cũ', JSON.stringify(Object.keys(S.tgx.tl).sort().map(z => S.tgx.tl[z].mt || 0)) === mau);
      TG.khoiPhuc(m0); }
  },
  // Bước 4.1 (the_gioi/173 O1): lưới ô, chuỗi ô của cạnh, thời gian cạnh = tổng ô, một chỗ dùng chung (o_ban_do.js, DG.hs)
  dot41(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); const OBD = window.OBD, NUT = DATA.ban_do.nut, CANH = DATA.ban_do.canh, gan = (a, b) => Math.abs(a - b) < 1e-9, cu = (a, b) => DG.CF.hs[DG.loai(a, b)] || 1;
    if (!/[?&]dd=1/.test(search) || /[?&]o=0/.test(search)) { y('tắt / bản đồ đầy đủ: không có OBD', !OBD); return y('… thời gian cạnh như luật cũ', CANH.length > 0 && CANH.every(e => DG.hs(e.a, e.b) === cu(e.a, e.b) && gan(DG.kmDi(e.a, e.b), e.km * cu(e.a, e.b)))); }
    y('có mô đun', !!OBD); if (!OBD) return; if (window.GCH) GCH.im = true;   // gặp chuyện là việc của dot43
    // lưới
    const o = NUT.map(n => OBD.nut(n.id)); y('mọi nút có ô, không trùng', o.every(x => x != null) && new Set(o).size === NUT.length, new Set(o).size, NUT.length);
    y('ô nút khớp hai chiều, cách chỗ đứng không quá 1,5 ô', NUT.every(n => { const t = OBD.td(OBD.nut(n.id)); return OBD.nutO(OBD.nut(n.id)) === n.id && Math.hypot(t.x - n.x, t.y - n.y) * 30 <= 1.5 * OBD.o; }));
    { let gn = [1e9]; o.forEach((a, k) => o.slice(0, k).forEach((b, j) => { const d = OBD.xa(a, b); if (d < gn[0]) gn = [d, NUT[k].ten, NUT[j].ten]; })); y('mọi cặp nút cách nhau ít nhất 4 ô và 50 km', gn[0] >= 4 * OBD.o && gn[0] >= 50, gn[0].toFixed(0) + ' km: ' + gn[1] + ' – ' + gn[2]); }
    y('nút dời vẫn trên đúng loại đất', [['VY-01', 'hoang_mac'], ['VY-DD3', 'dam_lay'], ['VY-DD4', 'nui']].every(([id, t]) => DD.CF.doi[id] && NODE[id].x === DD.CF.doi[id][0] && OBD.dia(OBD.nut(id)).id === t));
    const ds = Array.from({ length: OBD.w * OBD.h }, (_, k) => k); y('mọi ô có địa hình; ngoài lưới là null', ds.every(k => OBD.dia(k) && OBD.dia(k).id) && OBD.dia(-1) === null && OBD.dia(ds.length) === null, OBD.w + ' × ' + OBD.h);
    y('ô kề đối xứng, tâm ô đổi ngược đúng ô', ds.every(k => OBD.ke(k).every(j => OBD.ke(j).includes(k)) && OBD.tai(OBD.td(k).x, OBD.td(k).y) === k) && OBD.ke(0).length === 3);
    // chuỗi
    const loi = CANH.filter(e => { const c = OBD.chuoi(e.a, e.b); return !c || c[0] !== OBD.nut(e.a) || c[c.length - 1] !== OBD.nut(e.b) || new Set(c).size !== c.length || c.some((x, k) => k && !OBD.ke(c[k - 1]).includes(x)); });
    y('mỗi cạnh một chuỗi liền mạch, đúng hai đầu', !loi.length, CANH.length - loi.length, CANH.length);
    y('chuỗi không xuyên ô nút khác', CANH.every(e => OBD.chuoi(e.a, e.b).slice(1, -1).every(x => !OBD.nutO(x))));
    y('đường bộ, đèo không qua biển', CANH.every(e => DG.loai(e.a, e.b) === 'thuy' || OBD.chuoi(e.a, e.b).every(x => !['hai', 'san_ho'].includes(OBD.dia(x).id))));
    const nhap = new Set((OBD.nhap || []).map(x => DG.id(x[0], x[1]))); y('cạnh nhập vào lối nhanh hơn (4.4b): mọi bước đều trên đường có sẵn', !OBD.dh ? !nhap.size : nhap.size > 0 && nhap.size <= 6 && CANH.filter(e => nhap.has(DG.id(e.a, e.b))).every(e => { const c = OBD.chuoi(e.a, e.b); return c.every((x, k) => !k || OBD.loaiB(c[k - 1], x)); }), nhap.size);
    const KENH = 'NODE_01|NODE_02', kho = CANH.filter(e => DG.loai(e.a, e.b) === 'thuy' && DG.id(e.a, e.b) !== KENH && !nhap.has(DG.id(e.a, e.b))).map(e => OBD.chuoi(e.a, e.b).filter(x => !OBD.dia(x).nuoc && !['hai', 'dam_lay'].includes(OBD.dia(x).id)).map(x => Math.min(OBD.xa(x, OBD.nut(e.a)), OBD.xa(x, OBD.nut(e.b))))); y('đường thuỷ theo sông, đầm (ô khô chỉ ở bến, trong 50 km quanh nút)', kho.length > 0 && kho.every(k => k.every(d => d <= 50)), 'xa nhất ' + Math.max(...kho.flat()).toFixed(0) + ' km');
    { const c = OBD.chuoi('NODE_01', 'NODE_02'), k = c.slice(1, -1).filter(x => !OBD.dia(x).nuoc && OBD.dia(x).id !== 'ho').length; y('Dực Kinh – Lạc Nhạn (4.4c): kênh đào, ô khô không quá 19, đường ô không dài hơn đường thẳng quá 15 %', k <= 19 && c.slice(1).reduce((s, x, i) => s + OBD.xa(c[i], x), 0) <= 1.15 * OBD.xa(c[0], c[c.length - 1]), k + ' ô khô'); if (OBD.dh) y('… gần 6,7 giờ như trước hơn là 11,4', Math.abs(OBD.gio('NODE_01', 'NODE_02') - 6.7) <= 1, OBD.gio('NODE_01', 'NODE_02').toFixed(2)); }
    y('chiều ngược là chuỗi đảo, cùng giờ', CANH.every(e => OBD.chuoi(e.b, e.a).slice().reverse().join() === OBD.chuoi(e.a, e.b).join() && gan(OBD.gio(e.a, e.b), OBD.gio(e.b, e.a))));
    y('ô trên đường biết cạnh của mình', CANH.every(e => OBD.chuoi(e.a, e.b).every((x, k) => OBD.duong(x).some(d => d.a === e.a && d.b === e.b && d.vt === k) && OBD.loai(x))));
    { const k = ds.find(k => !OBD.duong(k).length); y('ô ngoài đường: không cạnh, không loại', OBD.loai(k) === null); }
    // thời gian
    if (OBD.dh) {   // 4.4b: bỏ điều kiện lệch 20 % và hệ số riêng (173 §4.9); thay bằng: tính lại độc lập từ ô phải ra đúng giờ cạnh
      const V = GCH.v(), C = OBD.CF, vy = NUT.filter(n => n.tier === 'VY').map(n => OBD.nut(n.id)), dai = NUT.filter(n => DN.cua(n.id)), mot = i => { let d0 = 1e9, g = null; dai.forEach(n => { const d = OBD.xa(i, OBD.nut(n.id)); if (d < d0) { d0 = d; g = n.id; } }); return [1 + Math.min(C.thu.max, C.thu.hs * V[g][0]), vy.some(v => OBD.xa(i, v) <= C.khu.xa * OBD.o + 1e-6) ? C.khu.hs : 1]; };
      const sai = CANH.filter(e => { const c = OBD.chuoi(e.a, e.b); let t = 0; for (let k = 1; k < c.length; k++) { const l = OBD.loaiB(c[k - 1], c[k]), h = i => { const [m, u] = mot(i); return l === 'thuy' ? C.duong.thuy : C.duong[l] * u * m; }; t += OBD.xa(c[k - 1], c[k]) * (h(c[k - 1]) + h(c[k])) / 2; } return Math.abs(t / TH.CF.kmGio - OBD.gio(e.a, e.b)) > 1e-6; });
      y('giờ mọi cạnh = Σ quãng đường × hệ số đường × mức thú, không có hệ số riêng', !sai.length, sai.length);
      const san = ['VY-DD1', 'VY-DD2', 'VY-DD3', 'VY-DD4'].map(v => { const g = Object.keys(ADJ[v]).filter(n => /^PL-DR/.test(n)).map(n => OBD.gio(v, n)); return [Math.min(...g), Math.max(...g)]; }); y('vùng săn đầu game: làng gần nhất không quá 3 giờ, làng xa nhất có đường không quá 6,5 giờ (tháng 24 giờ)', san.every(x => x[0] <= 3 && x[1] <= 6.5), san.map(x => x.map(z => z.toFixed(1)).join('–')).join(', ')); }
    else { const lech = CANH.map(e => [DG.id(e.a, e.b), OBD.gio(e.a, e.b) * TH.CF.kmGio / (e.km * cu(e.a, e.b)) - 1]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])); y('mọi cạnh lệch không quá 20 % so với luật cũ', lech.every(x => Math.abs(x[1]) <= 0.2), lech[0][0] + ' ' + (lech[0][1] * 100).toFixed(1) + ' %'); }
    y('tổng giờ các bước = giờ cạnh = km × DG.hs', CANH.every(e => { const g = OBD.gioO(e.a, e.b); return g.length === OBD.chuoi(e.a, e.b).length - 1 && gan(g.reduce((s, x) => s + x, 0), OBD.gio(e.a, e.b)) && gan(DG.kmDi(e.a, e.b) / TH.CF.kmGio, OBD.gio(e.a, e.b)); }));
    y('nhanh gấp đôi thì nửa giờ', CANH.every(e => gan(OBD.gio(e.a, e.b, 2) * 2, OBD.gio(e.a, e.b))));
    // bước của người chơi (4.2): theo cạnh = giờ cạnh; tự do không nhanh hơn
    y('bước theo cạnh đúng bằng giờ cạnh, cả hai chiều; bước tự do không nhanh hơn', CANH.every(e => { const c = OBD.chuoi(e.a, e.b); return OBD.gioO(e.a, e.b).every((g, k) => gan(OBD.buoc(c[k], c[k + 1], 1, [e.a, e.b]), g) && gan(OBD.buoc(c[k + 1], c[k], 1, [e.b, e.a]), g) && OBD.buoc(c[k], c[k + 1]) >= g - 1e-9); }));
    y('bỏ dở giữa cạnh: tính lại thành bước tự do; tới nút cuối thì không bù', CANH.every(e => { const c = OBD.chuoi(e.a, e.b), g = OBD.gioO(e.a, e.b), k = Math.floor(g.length / 2); let t = 0, d = 0; for (let n = 0; n < k; n++) { t += g[n]; d += OBD.buoc(c[n], c[n + 1]); } return gan(t + OBD.boDo(e.a, e.b, k), d) && OBD.boDo(e.a, e.b, g.length) === 0; }));
    y('bước tự do đối xứng trên đất; nước sâu không vào được ngoài đường', ds.every(k => OBD.ke(k).every(j => { const s = z => ['hai', 'san_ho', 'ho'].includes(OBD.dia(z).id), v = OBD.buoc(k, j), duong = OBD.duong(k).length && OBD.duong(j).length; return s(j) && !duong ? v === null : s(k) || s(j) || v === OBD.buoc(j, k); })) && OBD.buoc(0, 5) === null && OBD.buoc(0, 0) === null);
    { // Dijkstra trên ô: bước tự do + đi trọn cạnh giữa hai nút, so với NPC đi trên đồ thị cạnh
      const dj = (ke, a) => { const d = new Map([[a, 0]]), xong = new Set(), h = [[0, a]]; while (h.length) { const [v, u] = h[0], l = h.pop(); if (h.length) { h[0] = l; for (let i = 0; ;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++; if (h[c][0] >= h[i][0]) break; [h[c], h[i]] = [h[i], h[c]]; i = c; } } if (xong.has(u)) continue; xong.add(u); for (const [w, g] of ke(u)) if (!(d.get(w) <= v + g)) { d.set(w, v + g); let i = h.push([v + g, w]) - 1; while (i && h[(i - 1) >> 1][0] > h[i][0]) { const p = (i - 1) >> 1; [h[p], h[i]] = [h[i], h[p]]; i = p; } } } return d; };
      const K = ds.map(k => OBD.ke(k).map(j => [j, OBD.buoc(k, j)]).filter(z => z[1] != null)), canhTu = u => Object.keys(ADJ[u]).filter(v => OBD.chuoi(u, v)).map(v => [v, OBD.gio(u, v)]), vuot = []; let te = [9], cap = 0, xa = 0, teXa = 9;
      NUT.forEach(n => { const A = dj(k => { const u = OBD.nutO(k); return u ? K[k].concat(canhTu(u).map(([v, g]) => [OBD.nut(v), g])) : K[k]; }, OBD.nut(n.id)), B = dj(canhTu, n.id); NUT.forEach(m => { if (n.id >= m.id) return; const r = A.get(OBD.nut(m.id)) / B.get(m.id); if (!ADJ[n.id][m.id]) { cap++; if (r < 0.98) xa++; teXa = Math.min(teXa, r); return; } if (r < te[0]) te = [r, n.ten, m.ten]; if (r < 0.98) vuot.push([n.id, m.id, r]); }); });
      if (OBD.dh) {   // 4.4b: bước nào cũng một giờ dù đi cạnh hay tự do, nên không còn phụ phí 1,35; lối nhanh hơn chỉ còn là rẽ tắt giữa hai con đường, không qua nơi khác
        const N2 = new Set(NUT.map(n => OBD.nut(n.id))), xet = nac => { const ai = { nac, chuan: 1 }, L = [], K2 = ds.map(k => OBD.ke(k).map(j => [j, OBD.buoc(k, j, ai)]).filter(z => z[1] != null)); NUT.forEach(n => { const s = OBD.nut(n.id), A = dj(k => (k !== s && N2.has(k) ? [] : K2[k]), s); Object.keys(ADJ[n.id]).forEach(m => { if (n.id < m && OBD.chuoi(n.id, m)) L.push([A.get(OBD.nut(m)) / OBD.gio(n.id, m, ai), n.ten + ' – ' + NODE[m].ten]); }); }); return L.sort((x, y) => x[0] - y[0]); };
        // 4.4c: vẽ lại ba đường rồi thì siết: nấc 2 không cạnh nào quá 3 % (mức cũ của 4.1: 2 %, thực đo 2,1), nấc 9 một cạnh, 5 %; nấc 18 hai cạnh, 11 %: Hạo Nhạc – Thạch Hành, chỉ nhanh hơn khi băng đồng ở nấc cao, vì người nấc cao gần như không chậm vì địa hình
        for (const [nac, so, muc] of [[2, 0, 0.03], [9, 1, 0.05], [18, 3, 0.11] /* 4.4d: đàn thưa hơn thì băng đồng nhanh hơn chút, thêm một cạnh nhích qua 3 % */]) { const L = xet(nac), n = L.filter(x => x[0] < 0.97).length; y(`nấc ${nac}: nhiều nhất ${so} cạnh có lối rẽ tắt nhanh hơn 3 %, không cạnh nào quá ${muc * 100} %`, n <= so && L[0][0] >= 1 - muc, n + ' cạnh, nhanh nhất ' + L[0][0].toFixed(3) + ' ' + L[0][1]); } }
      else y('không lối theo ô nào nhanh hơn cạnh trực tiếp quá 2 % (trừ lối NPC cũng đi được qua các cạnh)', !vuot.length, `nhanh nhất ${te[0].toFixed(3)} (${te[1]} – ${te[2]})` + (vuot.length ? ' ' + JSON.stringify(vuot.slice(0, 3)) : ''));
      y('hai nút không liền cạnh: lối theo ô nhanh hơn NPC (chỉ ghi số)', true, `${xa}/${cap} cặp, nhanh nhất ${teXa.toFixed(2)}`); }
    y('hệ số riêng chỉ đặt cho cạnh có thật', Object.keys(OBD.CF.rieng).every(k => CANH.some(e => DG.id(e.a, e.b) === k)));
    y('vị trí: 0 ở đầu, 1 ở cuối, đi tới không lùi', CANH.every(e => { const c = OBD.chuoi(e.a, e.b), v = Array.from({ length: 51 }, (_, k) => OBD.viTri(e.a, e.b, k / 50)); return v[0].o === c[0] && v[50].o === c[c.length - 1] && v.every((x, k) => c.includes(x.o) && x.le >= 0 && x.le <= 1 && (!k || x.k + x.le >= v[k - 1].k + v[k - 1].le - 1e-9)); }));
    y('cạnh không có: null', OBD.chuoi('NODE_01', 'NODE_01') === null && OBD.gio('NODE_01', 'x') === null && OBD.viTri('x', 'y', 0.5) === null);
    // người chơi đi thật: giờ trừ đúng bằng tổng ô
    { const m0 = TG.chup(), g0 = window.ddTroiGio, sai = [], xet = []; let g = null; window.ddTroiGio = x => { if (g == null) g = x; };
      for (const e of CANH) { S.node = e.a; S.dang = null; S.cong = null; S.bac = 1e6; S.dgCho = null; if (DG.tac(e.a, e.b)) continue; const p0 = DG.phi, c0 = window.CC && CC.chanRa; DG.phi = () => []; if (c0) CC.chanRa = () => false; g = null; di(e.b); DG.phi = p0; if (c0) CC.chanRa = c0; const can = Math.max(0.25, OBD.gio(e.a, e.b, OBD.dh ? S : window.HTR ? HTR.toc() : 1)); xet.push(1); if (g == null || !gan(g, can)) sai.push([DG.id(e.a, e.b), g, can]); }
      window.ddTroiGio = g0; TG.khoiPhuc(m0); y('người chơi đi cạnh nào cũng tốn đúng tổng ô', xet.length > 30 && !sai.length, xet.length + ' cạnh' + (sai.length ? ', sai ' + JSON.stringify(sai.slice(0, 3)) : '')); }
    // NPC: đoạn đi lại trong kế hoạch tháng
    { const h0 = NKH.hao; NKH.hao = () => 1;   // bỏ phần hầu / gánh nhà đổi giờ mọi việc
      let n = 0, bang = 0, qua = []; for (let m = 0; m < 6; m++) { const toc0 = new Map(OBD.dh ? G('NPCS').filter(p => !p.vo && !p.chet).map(p => [p, OBD.toc(p)]) : []); sauThang(1); G('NPCS').forEach(p => { if (p.vo || p.chet || !p.kh) return; const f = toc0.has(p) ? OBD.toc(p) / toc0.get(p) : 1;   /* thân pháp tăng trong tháng, sau khi đã xếp đường: đúng với tốc độ đầu tháng cũng là đúng */ p.kh.seg.forEach(s => { if (s[0] !== 'di_lai' || !OBD.chuoi(s[1], s[2])) return; n++; const can = Math.max(0.5, OBD.gio(s[1], s[2], OBD.dh ? p : 1)), d = s[4] - s[3]; if (Math.abs(d - can) < 0.02 || Math.abs(d - can * f) < 0.02) bang++; else if (d > Math.max(can, can * f)) qua.push([p.id, s[1], s[2], d, can]); }); }); } NKH.hao = h0;
      y('NPC đi cạnh tốn đúng tổng ô (đoạn cuối tháng có thể bị cắt)', n > 20 && bang / n > 0.8 && !qua.length, `${bang}/${n}` + (qua.length ? ' quá ' + JSON.stringify(qua.slice(0, 3)) : '')); }
    // cạnh lạ: cạnh tạm của trận truyền tống, km khác lúc sinh lưới → luật cũ
    { const e = CANH[0], km = ADJ[e.a][e.b]; ADJ[e.a][e.b] = 1; y('km cạnh bị đổi tạm: không dùng chuỗi ô', DG.hs(e.a, e.b) === cu(e.a, e.b)); ADJ[e.a][e.b] = km; }
    { const bam = () => RNG.bam(JSON.stringify([S, G('NPCS')])) + ':' + R.v, a = bam(); CANH.forEach(e => { OBD.viTri(e.a, e.b, 0.3); OBD.gioO(e.a, e.b); OBD.duong(OBD.nut(e.a)); }); y('chỉ đọc: không đổi trạng thái', bam() === a); }
  },
  // Bước 4.2 (the_gioi/173 O2): người chơi đi từng ô, tự đi, vào nút, trạm, tắc, sương mù ô (di_theo_o.js)
  // Bước 4.4b (the_gioi/173 §4.9): một công thức giờ đi, địa hình hiểm đòi nấc, đường nhanh / an toàn (o_ban_do.js, dia_hinh.js)
  // 4.4d (the_gioi/173 §4.11): tinh anh trên ô, chạm chán theo thú thật, chênh nấc, hiếu chiến, tìm yêu thú
  dot44d(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    if (!/[?&]dd=1/.test(search) || /[?&](yto|dio|o)=0/.test(search)) {
      y('tắt: không có YTO', !window.YTO); if (window.OCH) { y('… không có dấu tinh anh', OCH.ds().every(x => x.loai !== 'ta')); y('… ổ vẫn có nút săn con thường', OCH.ds().some(x => x.loai === 'o' && OCH.viec(x).some(v => v.k === 'dan'))); }
      if (window.GCH) { GCH.tinh(); y('… thú vẫn có phần nền như 4.3', Object.values(S.gch.v).every(v => v[0] > 0 && v.length === 2)); } sauThang(3); return y('… qua tháng không lỗi, không ghi sổ tinh anh', !S.tinhAnh); }
    y('có mô đun', !!window.YTO); if (!window.YTO) return; const coO = !!window.OCH, coG = !!window.GCH;
    const m0 = TG.chup(), R0 = CC.chanRa, L0 = CC.toiNut, P0 = DG.phi, T0 = DG.tac, tt0 = window.thuTrigger, b0 = window.battle, CT = YTO.CF; DG.phi = () => []; DG.tac = () => null; CC.chanRa = () => false; CC.toiNut = () => false; window.thuTrigger = () => false; if (coG) GCH.im = true;
    const sach = n => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; S.cong = null; S.dgCho = null; S.gchCho = null; S.bac = 5000; S.thuong = []; if (n) datNac(n); S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); if (coG) GCH.tinh(); };
    const thang = v => { window.battle = v == null ? b0 : (k, ten, lv, o) => { thang.goi = { k, ten, lv, o }; return { win: v, ten }; }; }, dan = (n, l) => DSAN.dan()[n + '|' + l][0], tong = () => Object.values(DSAN.dan()).reduce((a, x) => a + x[0], 0);
    const ra = o => { S.o = { o, tu: S.node, c: null }; S.dd = 'hub'; };
    if (coO) {
      const toi = x => { S.node = x.n; S.dd = 'hub'; let n = 0; DIO.dat(x.o); while (S.o_den != null && n++ < 60) if (!DIO.nhip().ok) break; return DIO.ngoai() && DIO.o() === x.o; };
      sach(); const ds = YTO.ds(), dauCua = x => OT.O.find(o => o.nut === DSAN.dan()[x.n + '|' + x.l][1] && o.loai === x.l), khac = OCH.ds().filter(x => x.loai !== 'ta');
      y('có tinh anh, mỗi con thuộc một đàn thật còn từ hai con', ds.length > 3 && ds.every(x => dan(x.n, x.l) >= CT.ta.dan), ds.length);
      y('không thua con thường, kém đầu ổ (nấc và sức)', ds.every(x => { const n = YTO.nac(x.n, x.l), d = OT.nacDau(dauCua(x)); return n >= DSAN.nacYt(x.n, x.l) && n < d && YTO.suc(x.n, x.l) > DSAN.quai(DSAN.nacYt(x.n, x.l)) && YTO.suc(x.n, x.l) < DSAN.quai(d) * DAUO.CF.suc; }));
      y('mỗi con một ô riêng, không trùng thứ khác, không ở nơi, gần nơi đàn ở', new Set(ds.map(x => x.o)).size === ds.length && ds.every(x => !khac.some(z => z.o === x.o) && !OBD.nutO(x.o) && OBD.xa(OBD.nut(x.n), x.o) <= 5.4 * OBD.o));
      { const a = JSON.stringify(ds.map(x => [x.id, x.o])), t0 = tong(); QUEN.forEach(f => f()); YTO.ds().forEach(x => { OCH.moTa(x); OCH.ten(x); OCH.viec(x); }); y('tính lại ra đúng chỗ cũ, xem không đổi đàn', a === JSON.stringify(YTO.ds().map(x => [x.id, x.o])) && t0 === tong()); const x = ds[0], i0 = TH.idx; TH.idx = () => i0() + 3; const b = YTO.ds(); TH.idx = i0; y('sang mùa thì đổi chỗ', b.some(z => ds.some(q => q.n === z.n && q.l === z.l && q.o !== z.o))); }
      { sach(); const x = YTO.ds().find(z => !DIO.lop()[z.o]); y('chưa thấy, chưa nghe thì không hiện', !!x && !OCH.thay(x)); OCH.nghe(x.id); y('nghe tin thì hiện', OCH.thay(x)); LUU.save('1'); delete S.och; LUU.load('1'); y('… lưu, nạp vẫn nhớ', OCH.thay(OCH.lay(x.id))); sach(); y('… chưa tới ô thì không đánh được', !OCH.lam(OCH.lay(x.id), 'ta').ok); }
      for (const x0 of [ds.find(z => z.n === 'VY-DD1') || ds[0]]) {
        sach(9); y('tới được ô', toi(x0)); y('đứng ở ô thì thấy, có nút đánh', OCH.thay(x0) && OCH.viec(x0).length === 1, OCH.viec(x0)); const d0 = dan(x0.n, x0.l), t0 = S.tam, th0 = DSAN.tong(S), T = TH.idx();
        thang(false); S.tam = mx('tam_luc'); OCH.lam(x0, 'ta'); y('thua: con đó vẫn còn, đàn không vơi, vẫn mất tinh lực', YTO.co(x0.n, x0.l) && dan(x0.n, x0.l) === d0 && S.tam < mx('tam_luc'));
        thang(true); S.tam = mx('tam_luc'); const tui = JSON.stringify(S.tui), r = OCH.lam(x0, 'ta'); y('thắng: đàn vơi đúng một con, có thịt và món, vẫn đứng ở ô', r.ok && Math.abs(d0 - 1 - dan(x0.n, x0.l)) < 1e-6 && DSAN.tong(S) > th0 && tui !== JSON.stringify(S.tui) && DIO.o() === x0.o, r.t);
        y('… trận khó hơn con thường', thang.goi.k === 'kho' && thang.goi.o.san === 1); y('… hết tinh anh ở đàn đó, ô trống', !YTO.co(x0.n, x0.l, x0.j || 0) && !OCH.tai1(x0.o)); const h = S.tinhAnh[x0.n + '|' + x0.l + (x0.j ? '#' + x0.j : '')]; y('… vài tháng sau mới có con khác', h[1] - T >= CT.ta.lai[0] && h[1] - T <= CT.ta.lai[1], h.join()); const i0 = TH.idx; DSAN.dan()[x0.n + '|' + x0.l][0] = 4; y('… chưa tới hạn thì chưa có, tới hạn thì có', !YTO.co(x0.n, x0.l, x0.j || 0) && ((TH.idx = () => h[1]), YTO.co(x0.n, x0.l, x0.j || 0))); TH.idx = i0; thang(null); }
      { sach(); const x = YTO.ds()[0]; DSAN.dan()[x.n + '|' + x.l][0] = 1; y('đàn còn một con thì không có tinh anh', !YTO.co(x.n, x.l) && !YTO.ds().some(z => z.id === x.id)); sach(); const c = YTO.cho(); y('hàm cho 4.5: mọi tinh anh và đầu ổ đều có ô', c.length === YTO.ds().length + OT.O.filter(o => DAUO.song(o)).length && c.every(z => z.o != null) && YTO.oCua(x.n, x.l) === x.o); }
      // NPC
      { sach(); const x = YTO.ds().slice().sort((a, b) => YTO.nac(a.n, a.l) - YTO.nac(b.n, b.l))[0], k = x.n + '|' + x.l, sg = NPCS.filter(p => p && !p.vo && !p.chet).sort((a, b) => a.nac - b.nac), manh = sg[sg.length - 1], yeu = sg[0], ty = p => { let ha = 0, ne = 0; for (let j = 0; j < 60; j++) { sach(); const q = NPCS[p.id]; DSAN.dan()[k][0] = 2; q.id === p.id && (S.ngay += 0); const i0 = TH.idx; TH.idx = () => i0() + j; delete S.tinhAnh; const e0 = Object.assign({}, YTO.dem), r = YTO.npcGap([q], x.n, x.l); TH.idx = i0; if (r === true) ha++; if ((YTO.dem.npc_ne || 0) > (e0.npc_ne || 0)) ne++; } return [ha, ne]; }, a = ty(manh), b = ty(yeu); y('NPC mạnh gặp thì đánh và hạ được, NPC yếu thì né', a[0] > 5 && b[0] === 0 && b[1] > 5, `mạnh nấc ${manh.nac}: ${a} · yếu nấc ${yeu.nac}: ${b}`); }
    }
    if (coG) {
      sach(2); const V = GCH.v(), E = DATA.ban_do.canh.filter(e => OBD.gio(e.a, e.b) > 0 && ADJ[e.a][e.b] !== 1), dan0 = n => { Object.keys(DSAN.dan()).forEach(k => { if (k.startsWith(n + '|')) DSAN.dan()[k][0] = 0; }); };
      // vùng không có thú
      { const n = Object.keys(V).find(k => DSAN.conO(k).filter(c => c.du).length === 0); y('có nơi không có thú dữ thường', !!n, n); dan0(n); GCH.tinh(); const v = GCH.v()[n], z = { r: [0, v[1]], vung: n }; let thu = 0, cuop = 0; for (let j = 0; j < 400; j++) { const c = GCH.doan(z, 20, j); if (c) c.loai === 'thu' ? thu++ : cuop++; } y('vùng không có thú: không bao giờ gặp thú, cướp vẫn còn', v[0] === 0 && YTO.xet(z, 10).L === 0 && !thu && cuop > 0, [thu, cuop].join(' / ')); }
      // thú gặp là thú có thật ở đó
      { sach(2); let ok = true, n = 0; E.slice(0, 20).forEach(e => { for (let j = 0; j < 80; j++) { const c = GCH.doan({ r: GCH.canh(e.a, e.b), vung: e.a, a: e.a, b: e.b, ca: 1 }, 30, j); if (!c || c.loai !== 'thu') continue; n++; if (![e.a, e.b].includes(c.n) || (c.l ? !DSAN.ytO(c.n).includes(c.l) : !DSAN.conO(c.n).some(x => x.ten === c.da)) || c.nac < DN.cua(c.n)[0] - 1) ok = false; } }); y('gặp đúng con có thật ở hai đầu đường, không yếu hơn sàn của vùng quá một nấc', ok && n > 50, n); }
      // chênh nấc
      { const c = [-9, -3, -1, 0, 1, 4, 9].map(YTO.chenh); y('thấp hơn từ một nấc: tỉ lệ trần; bằng trở lên giảm dần', c[0] === 1 && c[1] === 1 && c[2] === 1 && c.slice(3).every((v, j) => v < c[j + 2]), c.map(v => v.toFixed(2)).join(' ')); const e = E[0], L = n => { S.nac = n; return YTO.xet({ r: GCH.canh(e.a, e.b), a: e.a, b: e.b, vung: e.a, ca: 1 }, 5).L; }, a = L(1), b = L(2), d = L(18); S.nac = 2; y('… áp vào đường thật', a === b && d < 0.5 * b, [a, b, d].map(v => v.toFixed(3)).join(' ')); }
      // hiếu chiến
      { const M = YTO.tichHung, H = CT.hung; y('tăng dần tới trần', M(1) < M(3) - M(2) && Math.abs(M(41) - M(40) - H.tran) < 1e-9 && M(0.01) / 0.01 < 1); const n = Object.keys(V).find(k => DSAN.ytO(k).some(l => OT.loai[l].hung)), z = { r: GCH.canh(n, n), vung: n }; sach(2); const mot = YTO.xet(z, 6).L; let nhieu = 0; for (let j = 0; j < 12; j++) { nhieu += YTO.xet(z, 0.5).L; YTO.daQua(z, 0.5, false); } y('chia nhỏ quãng đường, tổng không đổi', Math.abs(mot - nhieu) < 1e-3, mot.toFixed(4) + ' / ' + nhieu.toFixed(4)); const sau = YTO.xet(z, 0.5).L; LUU.save('1'); LUU.load('1'); y('đi lâu chưa gặp thì cao hơn; lưu, nạp không mất', YTO.xet(z, 0.5).L === sau && S.gch.k.h === 6); const kh = Object.keys(V).find(k => k !== n); YTO.daQua({ vung: kh }, 0.5, false); const g0 = YTO.xet(z, 0.5).L; y('ra khỏi khu thì về gốc', g0 < sau); YTO.daQua(z, 9, false); YTO.daQua(z, 0.5, true); y('gặp rồi thì về gốc', YTO.xet(z, 0.5).L === g0); YTO.daQua(z, 9, false); DIO.moc.forEach(f => f({ tu: 0, o: 0, gio: 0, nut: n })); y('vào nơi thì về gốc', YTO.xet(z, 0.5).L === g0);
        let A = 0, B = 0; sach(2); E.forEach(e => { const g = OBD.gio(e.a, e.b); A += 2 * M(g / 2); B += g; }); y('trung bình trên mọi con đường không cao hơn mức không hiếu chiến', A / B <= 1.02, (A / B).toFixed(3)); }
      // đi từng ô và bấm nút: cùng tổng
      { sach(2); const le = E.filter(e => DIO.nut(e.a) != null).slice(0, 25).map(e => { const c = OBD.chuoi(e.a, e.b), g = OBD.gioO(e.a, e.b, OBD.dh ? S : 1); delete S.gch.k; let t = 0; for (let k = 1; k < c.length; k++) { const z = GCH.buoc(c[k - 1], c[k], { canh: [e.a, e.b], c: [e.b, k] }); t += YTO.xet(z, g[k - 1]).L; YTO.daQua(z, g[k - 1], false); } delete S.gch.k; const G = g.reduce((a, v) => a + v, 0); return [t, YTO.xet({ a: e.a, b: e.b, ca: 1, vung: e.a, r: [0, 0] }, G).L]; }), a = le.reduce((s, v) => s + v[0], 0), b = le.reduce((s, v) => s + v[1], 0); y('đi từng ô và bấm nút kề: tổng khả năng gần bằng nhau', Math.abs(a / b - 1) < 0.06, a.toFixed(3) + ' / ' + b.toFixed(3)); }
      // thắng con gặp giữa đường thì đàn vơi
      { sach(9); const n = Object.keys(V).find(k => DSAN.ytO(k).length), l = DSAN.ytO(n)[0], d = dan(n, l), t0 = DSAN.tong(S); thang(true); const r = GCH.lam({ loai: 'thu', n, l, ten: l, nac: 4, vung: n, khoa: 'x' }, 'danh'); thang(null); y('hạ con gặp giữa đường: đàn vơi một con, có thịt', r === 'qua' && Math.abs(d - 1 - dan(n, l)) < 1e-6 && DSAN.tong(S) > t0); }
    }
    // tìm yêu thú
    { sach(5); const n = Object.keys(DSAN.dan()).map(k => k.split('|')[0]).find(k => k.startsWith('VY-DD')), o = OBD.ke(OBD.nut(n)).find(j => !OBD.nutO(j) && OBD.buoc(OBD.nut(n), j) != null && !(coO && OCH.tai1(j))); S.node = n; ra(o); const p = k => { datNac(k); S.tam = mx('tam_luc'); return YTO.coTim(o).p; }, a = p(2), b = p(5), c = p(9); y('nấc càng cao càng dễ đuổi kịp', a < b && b < c, [a, b, c].map(v => v.toFixed(2)).join(' ')); datNac(5); y('khả năng hiện trước khi bấm', YTO.chuTim(o).nut.includes(Math.round(100 * b) + '%'), YTO.chuTim(o).nut);
      thang(false); let kip = 0, dung = true; const N = 400; for (let j = 0; j < N; j++) { S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); thang.goi = null; const t0 = S.tam; YTO.tim(); if (Math.abs(t0 - S.tam - CT.tim.tam) > 1e-6) dung = false; if (thang.goi) kip++; } y('hụt hay kịp đều mất đúng số tinh lực đã báo', dung); y('số lần kịp khớp tỉ lệ đã báo', Math.abs(kip / N - b) < 0.08, (kip / N).toFixed(2) + ' / ' + b.toFixed(2));
      thang(true); const t0 = tong(); let g = 0; while (tong() === t0 && g++ < 60) { S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); YTO.tim(); } y('hạ được thì đàn vơi một con', Math.abs(t0 - 1 - tong()) < 1e-6); thang(null); S.tam = 5; const s0 = S.tam; y('thiếu tinh lực thì không làm, không mất gì', !YTO.tim().ok && S.tam === s0); Object.keys(DSAN.dan()).forEach(k => { DSAN.dan()[k][0] = 0; }); y('không có đàn thì không có nút', YTO.chuTim(o) === null); }
    // thế giới chạy
    sach(); if (coG) GCH.im = false; DG.phi = P0; DG.tac = T0; CC.chanRa = R0; CC.toiNut = L0; window.thuTrigger = tt0; const l0 = LOI.length; YTO.dem = {}; sauThang(24); y('24 tháng không lỗi', LOI.length === l0, JSON.stringify(YTO.dem));
  },
  dot44b(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); const OBD = window.OBD, CANH = DATA.ban_do.canh, gan = (a, b, e) => Math.abs(a - b) < (e || 1e-6);
    if (!/[?&]dd=1/.test(search) || /[?&](dhn|o)=0/.test(search)) {
      y('tắt: không có DHN, OBD.dh', !window.DHN && !(OBD && OBD.dh)); if (OBD) { y('… giờ cạnh như 4.4: vẫn có hệ số riêng, không theo nấc', CANH.every(e => { const l = DG.loai(e.a, e.b), k = OBD.CF.rieng[DG.id(e.a, e.b)] || 1, c = OBD.chuoi(e.a, e.b); let t = 0; for (let z = 1; z < c.length; z++) t += OBD.xa(c[z - 1], c[z]); return gan(OBD.gio(e.a, e.b), t * DG.CF.hs[l] * OBD.CF.bu[l] * k / TH.CF.kmGio); })); y('… bước tự do trên đường vẫn đắt hơn 1,35', (() => { const e = CANH[0], c = OBD.chuoi(e.a, e.b); return OBD.buoc(c[1], c[2], 1) > OBD.buoc(c[1], c[2], 1, [e.a, e.b]) * 1.3; })()); }
      const g = gioDi(80); datNac(12); y('… nấc cao không đi nhanh hơn', gan(gioDi(80), g)); const p = NPCS.find(q => !q.vo && !q.chet), e = CANH[0]; y('… NPC cùng một tốc độ', gan(DG.gio(Object.assign({}, p, { nac: 2 }), e.a, e.b), DG.gio(Object.assign({}, p, { nac: 18 }), e.a, e.b))); sauThang(2); return y('… qua tháng không lỗi', true); }
    y('có mô đun', !!window.DHN && OBD.dh); if (!window.DHN) return; GCH.im = true; GCH.canh(CANH[0].a, CANH[0].b);
    const m0 = TG.chup(), P0 = DG.phi, T0 = DG.tac, R0 = CC.chanRa, L0 = CC.toiNut, tt0 = window.thuTrigger, dia0 = OBD.dia, H = OBD.CF.hiem, CF = OBD.CF;
    const thoang = b => { DG.phi = b ? () => [] : P0; DG.tac = b ? () => null : T0; CC.chanRa = b ? () => false : R0; CC.toiNut = b ? () => false : L0; window.thuTrigger = b ? () => false : tt0; };
    const quen = () => QUEN.forEach(f => f()), sach = nac => { OBD.dia = dia0; TG.khoiPhuc(m0); quen(); S.dang = null; S.ay = null; S.cong = null; S.dgCho = null; S.gchCho = null; S.bac = 5000; S.thuong = []; delete S.dhn; if (nac) datNac(nac); day(); }, day = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); }; thoang(1);
    // tốc độ người đi
    { sach(); y('người vừa vào ván: tốc độ gần như trước', S.nac === 2 && Math.abs(OBD.toc(S) - 1) <= 0.1, OBD.toc(S)); const g = [2, 5, 9, 12, 16, 18].map(n => { sach(n); return [OBD.toc(S), OBD.gio('NODE_40', 'NODE_42', S), OBD.gio('NODE_01', 'NODE_40', S)]; }); y('nấc cao nhanh hơn rõ, bậc nào cũng tăng', g.every((x, k) => !k || (x[0] > g[k - 1][0] && x[1] < g[k - 1][1])) && g[5][1] < g[0][1] * 0.5, g.map(x => x[1].toFixed(1)).join(' → ')); y('… đường khó được bớt nhiều hơn đường dễ', g[5][1] / g[0][1] < g[5][2] / g[0][2] - 0.05, (g[5][1] / g[0][1]).toFixed(2) + ' so với ' + (g[5][2] / g[0][2]).toFixed(2));
      sach(9); const t0 = OBD.toc(S); S.pv.toc_do = (S.pv.toc_do || 0) + 0.3; y('thân pháp cao hơn thì nhanh hơn', OBD.toc(S) > t0, [t0, OBD.toc(S)]); sach(9); const c = HTR.THU.find(x => x.he_so_toc_do === 2); HTR.tb().thu_cuoi = c.ten; y('cưỡi thú ×2: giờ còn một nửa, cả bấm nút lẫn từng ô', gan(OBD.toc(S), t0 * 2) && gan(gioDi(DG.kmDi('NODE_01', 'NODE_40')), OBD.gio('NODE_01', 'NODE_40', S)));
      sach(9); const p = Object.assign({}, NPCS.find(q => !q.vo && !q.chet), { nac: 9, cs: { AGI: S.cs.AGI } }); y('NPC cùng nấc, cùng thân pháp: cùng giờ với người chơi trên mọi cạnh', CANH.every(e => gan((DG.gio0 || DG.gio)(p, e.a, e.b), OBD.gio(e.a, e.b, S), 1e-6)), [OBD.toc(p), OBD.toc(S)]);
        y('… chỉ cạnh có lối tắt (4.5) là đi nhanh hơn, và nhanh đúng bằng lối đó', CANH.every(e => { const T = window.TGO && TGO.tatCua ? TGO.tatCua(p, e.a, e.b) : null, g = DG.gio(p, e.a, e.b), d = OBD.gio(e.a, e.b, S); return T ? gan(g, TGO.gioTat(T, p), 1e-6) && g < d : gan(g, d, 1e-6); })); }
    // mức thú: cùng nguồn với gặp chuyện, đổi theo tháng
    { sach(); const e = CANH.find(x => x.bien && DG.loai(x.a, x.b) !== 'thuy' && [x.a, x.b].every(n => DSAN.ytO(n).length)), g0 = OBD.gio(e.a, e.b), r0 = GCH.canh(e.a, e.b)[0], yt = JSON.stringify(S.yt); Object.keys(S.yt).forEach(k => { S.yt[k] = [0, S.yt[k][1]]; }); y('săn trong tháng chưa đổi ngay', gan(OBD.gio(e.a, e.b), g0)); GCH.tinh(); const g1 = OBD.gio(e.a, e.b); y('dọn hết thú: tháng sau đi nhanh hơn', g1 < g0 && GCH.canh(e.a, e.b)[0] < r0, [g0.toFixed(2), g1.toFixed(2)]); const z = JSON.parse(yt); Object.keys(z).forEach(k => { z[k][0] *= 5; }); S.yt = z; GCH.tinh(); y('thú tràn ra: chậm hơn, có trần', OBD.gio(e.a, e.b) > g0 && OBD.gio(e.a, e.b) < g1 * 1.7, OBD.gio(e.a, e.b).toFixed(2)); }
    { sach(9); LUU.save('1'); const a = CANH.map(e => OBD.gio(e.a, e.b, S)).join(); LUU.load('1'); quen(); y('lưu / nạp: giờ mọi cạnh không đổi', CANH.map(e => OBD.gio(e.a, e.b, S)).join() === a); }
    // bấm nút = từng ô, cả giờ lẫn hao. Dựng đèo xuyên núi lửa, núi tuyết vì bản đồ hiện không có
    { const xau = []; let n = 0; for (const nac of [2, 7]) for (const gia of [null, 'nui_lua', 'nui_tuyet']) for (const e of CANH.filter(x => (gia ? DG.loai(x.a, x.b) === 'deo' : true)).slice(0, gia ? 5 : 46)) {
        const dat = () => { sach(nac); S.node = e.a; S.dd = 'hub'; if (gia) { const c = new Set(OBD.chuoi(e.a, e.b)); OBD.dia = o => (c.has(o) ? { id: gia, nuoc: false } : dia0(o)); quen(); } }, T = window.ddTroiGio; let g = 0; const dem = f => { g = 0; window.ddTroiGio = x => { g += x; }; try { f(); } finally { window.ddTroiGio = T; } return [g, S.hp, S.nc, S.chet ? 1 : 0]; };
        dat(); const u = gia ? DHN.canh(e.a, e.b, S) : null, A = dem(() => di(e.b)), ok = S.node === e.b; S.chet = false; dat(); const c = OBD.chuoi(e.a, e.b); const B = dem(() => { for (let k = 1; k < c.length && !S.chet; k++) { S.tam = mx('tam_luc'); DIO.buoc(c[k], [e.a, e.b]); } }); const chet = S.chet; S.chet = false; n++;
        if (!ok || (!chet && !gan(A[0], Math.max(0.25, B[0]))) || A[1] !== B[1] || A[2] !== B[2] || A[3] !== B[3] || (gia && !(u && (A[1] < mx('khi_huyet') || A[2] < mx('noi_cong'))))) xau.push([e.a, e.b, nac, gia, A, B].join(' ')); }
      y('bấm nút kề và đi từng ô: cùng giờ, cùng máu, cùng nội lực', n > 90 && !xau.length, n + ' lượt', xau.slice(0, 3)); }
    { sach(); const l = []; for (const nac of [2, 5]) for (const e of CANH) { const x = DHN.canh(e.a, e.b, { nac, chuan: 1 }); if (x) l.push(e.a + e.b); } y('bản đồ hiện nay: đi theo đường thì không cạnh nào mất máu vì địa hình, kể cả nấc 2', !l.length, l.length); }
    // địa hình đòi nấc
    const giua = id => { for (let o = 0; o < OBD.w * OBD.h; o++) if (OBD.dia(o).id === id && !OBD.dia(o).nuoc && !OBD.duong(o).length && !DIO.nutO(o) && OBD.ke(o).length === 8 && OBD.ke(o).every(j => OBD.dia(j).id === id && !OBD.duong(j).length)) return o; return null; };
    const dung = (o, nac) => { sach(nac); S.o = { o, tu: S.node, c: null }; S.dd = 'hub'; DIO.nhin([o]); return OBD.ke(o)[0]; };
    const lam = (id, gia) => { OBD.dia = dia0; quen(); const o = giua(gia ? 'nui' : id), ra = {}; for (const nac of [H[id].can - 1, H[id].can]) { sach(nac); if (gia) { OBD.dia = q => (dia0(q).id === 'nui' ? { id, nuoc: false } : dia0(q)); quen(); } S.o = { o, tu: S.node, c: null }; S.dd = 'hub'; const j = OBD.ke(o)[0], r = DIO.buoc(j); ra[nac < H[id].can ? 'thieu' : 'du'] = { ok: r.ok, gio: r.gio * OBD.toc(S), hp: mx('khi_huyet') - S.hp, nc: mx('noi_cong') - S.nc }; } return ra; };
    for (const [id, hp, nc, gia] of [['nui_lua', 1, 1], ['sa_mac', 1, 0], ['nui_tuyet', 0, 1, 1], ['bang_nguyen', 0, 1, 1]]) { const r = lam(id, gia); y(`${id}: thiếu nấc vẫn vào được, chậm hơn, mất ${hp ? 'máu ' : ''}${nc ? 'nội lực' : ''}; đủ nấc thì không`, r.thieu.ok && r.du.ok && r.thieu.gio > r.du.gio * 1.1 && (r.thieu.hp > 0) === !!hp && (r.thieu.nc > 0) === !!nc && r.du.hp === 0 && r.du.nc === 0, JSON.stringify(r)); }
    { const o = giua('nui_lua'), j = dung(o, 9); DIO.buoc(j); const a = mx('khi_huyet') - S.hp; dung(o, 9); S.nc = 0; DIO.buoc(j); const b = mx('khi_huyet') - S.hp; dung(o, 2); const n0 = S.nc; DIO.buoc(j); y('cạn nội lực thì mất máu nặng hơn; chưa mở nội lực cũng vậy, không trừ thanh ẩn', b > a * 2 && S.nc === n0 && mx('khi_huyet') - S.hp > 0, [a, b]);
      dung(o, 9); S.hp = 1; S.nc = 0; const r = DIO.buoc(j); y('máu về 0: chết qua đường chết có sẵn, chuyến đi dừng', S.chet && S.hp === 0 && !!r.dung && /chết/.test(r.dung), r.dung); S.chet = false; }
    { const o = giua('dam_lay') || Array.from({ length: OBD.w * OBD.h }, (_, k) => k).find(k => OBD.dia(k).id === 'dam_lay' && OBD.ke(k).some(j => OBD.dia(j).id === 'dam_lay' && !OBD.duong(j).length && !DIO.nutO(j))), j = OBD.ke(o).find(q => OBD.dia(q).id === 'dam_lay' && !DIO.nutO(q) && !(OBD.loaiB(o, q))); let doc = 0, thuong = 0, thap = 1e9; const N = 200; for (let k = 0; k < N; k++) { S.hp = mx('khi_huyet'); S.thuong = []; if (!k) dung(o, 3); else { S.o = { o, tu: S.node, c: null }; S.tam = mx('tam_luc'); } S.hp = mx('khi_huyet'); DIO.buoc(j); if (S.hp < mx('khi_huyet')) doc++; if (S.thuong.length) thuong++; thap = Math.min(thap, S.hp); }
      const x = DHN.o(o, j, false, null, OBD.buoc(o, j, S), S); y('đầm lầy: trúng độc đúng khả năng, dính thương, độc không tự giết', x && Math.abs(doc / N - x.doc) < 0.09 && thuong === doc && thap >= 1, `${doc}/${N}, dự tính ${(100 * x.doc).toFixed(0)}%`); dung(o, 5); y('… đủ nấc thì không độc', DHN.o(o, j, false, null, 1, S) === null); }
    { let a = null, b = null; for (let o = 0; o < OBD.w * OBD.h && a == null; o++) if (OBD.dia(o).nuoc && OBD.dia(o).id !== 'ho' && !DIO.nutO(o)) for (const j of OBD.ke(o)) if (!OBD.loaiB(j, o) && !OBD.dia(j).nuoc && OBD.dia(j).id !== 'ho' && !DIO.nutO(j)) { a = j; b = o; break; }
      let troi = 0; const N = 200; sach(3); const nl = DATA_HE.nguyen_lieu[0].ten; for (let k = 0; k < N; k++) { S.o = { o: a, tu: S.node, c: null }; S.dd = 'hub'; S.tam = mx('tam_luc'); Object.keys(S.tui).forEach(v => { if (HTR.laNL(v)) delete S.tui[v]; }); S.tui[nl] = 5; DIO.buoc(b); const mat = 5 - (S.tui[nl] || 0); if (mat >= 0.65 - 1e-6 && mat <= 1.35 + 1e-6) troi++; }
      const x = DHN.o(a, b, false, null, OBD.buoc(a, b, S), S); y('lội sông: chậm, có khi trôi mất một món nguyên liệu', x.troi > 0 && Math.abs(troi / N - x.troi) < 0.09, `${troi}/${N}, dự tính ${(100 * x.troi).toFixed(0)}%`); const e = CANH.find(z => DG.loai(z.a, z.b) !== 'thuy' && OBD.chuoi(z.a, z.b).slice(1, -1).some(q => OBD.dia(q).nuoc)); y('đường cắt sông coi như có cầu: không trôi', !!e && !DHN.canh(e.a, e.b, { nac: 2 }), e && e.a + e.b); }
    { let a = null, b = null; for (let o = 0; o < OBD.w * OBD.h && a == null; o++) if (OBD.dia(o).id === 'ho' && !OBD.duong(o).length) for (const j of OBD.ke(o)) if (OBD.dia(j).id !== 'ho' && !OBD.duong(j).length && !DIO.nutO(j)) { a = j; b = o; break; }
      dung(a, 15); const r = DIO.buoc(b); dung(a, 16); const q = DIO.buoc(b); y('nước sâu: dưới Đại Tông Sư không qua được, tới rồi thì lướt qua', r.ly === 'sau' && q.ok, [r.ly, q.gio]); }
    // báo trước, đường nhanh / an toàn
    { const lua = Array.from({ length: OBD.w * OBD.h }, (_, k) => k).filter(k => OBD.dia(k).id === 'nui_lua'); let tim = null; sach(9); S.os = '_'.repeat(Math.ceil(OBD.w * OBD.h / 6)); quen(); const os = S.os;
      const hg = lua.map(OBD.hang), h0 = Math.min(...hg) - 2, h1 = Math.max(...hg) + 2; for (let c = 1; c <= 12 && !tim; c++) { for (const d of [0, 1]) { const a = OBD.so(c, h0 - d), b = OBD.so(c, h1 + d); if (a < 0 || b < 0 || [a, b].some(z => ['nui_lua', 'ho'].includes(OBD.dia(z).id) || DIO.nutO(z))) continue; S.o = { o: a, tu: S.node, c: null }; S.dd = 'hub'; const p = DIO.tim(b); if (p && p.buoc && p.hao.hp > 0) { const q = DIO.timAn(b, p); if (q) { tim = [a, b, p, q]; break; } } } }
      y('có chỗ đường nhanh mất máu, đường an toàn khác', !!tim); if (tim) { const [a, b, p, q] = tim; y('đường an toàn lâu hơn, mất ít máu hơn, không qua núi lửa', q.gio >= p.gio && q.hao.hp < p.hao.hp && q.buoc.every(z => OBD.dia(z.o).id !== 'nui_lua'), `${p.gio.toFixed(1)} giờ −${p.hao.hp} máu; ${q.gio.toFixed(1)} giờ −${q.hao.hp}`);
        const chay = an => { sach(9); S.os = os; S.o = { o: a, tu: S.node, c: null }; S.dd = 'hub'; DIO.dat(b, an); let g = 0, n = 0; const f = z => { g += z.gio; }; DIO.moc.push(f); while (S.o_den != null && n++ < 80) { S.tam = mx('tam_luc'); if (!DIO.nhip().ok) break; } DIO.moc.splice(DIO.moc.indexOf(f), 1); return [g, mx('khi_huyet') - S.hp, mx('noi_cong') - S.nc, DIO.o() === b, !!S.o_an]; };
        const A = chay(false), B = chay(true); y('đi thật đúng bằng số đã báo: giờ, máu, nội lực', A[3] && gan(A[0], p.gio, 1e-6) && Math.abs(A[1] - p.hao.hp) <= 1 && Math.abs(A[2] - p.hao.nc) <= 1, [A, p.hao.hp, p.hao.nc]); y('… đường an toàn cũng vậy, giữ đúng lối đã chọn', B[3] && gan(B[0], q.gio, 1e-6) && B[1] === q.hao.hp, B);
        sach(9); S.o = { o: a, tu: S.node, c: null }; S.dd = 'hub'; delete S.os; quen(); const kin = DIO.tim(b); if (kin && kin.mo) { const i0 = kin.buoc.filter(z => z.mo && OBD.dia(z.o).id === 'nui_lua').length, u = DHN.dongUoc(kin.hao); y('ô chưa biết: ghi chưa rõ, không lộ địa hình', kin.hao.mo && u.some(z => /chưa rõ/.test(z)) && (i0 === 0 || kin.hao.hp < p.hao.hp), u.join(' ')); } else y('ô chưa biết: ghi chưa rõ, không lộ địa hình', false, 'không dựng được'); } }
    // NPC
    { sach(); const e = CANH.find(x => DG.loai(x.a, x.b) === 'deo'), c = new Set(OBD.chuoi(e.a, e.b)); OBD.dia = o => (c.has(o) ? { id: 'nui_lua', nuoc: false } : dia0(o)); quen(); const ds = NPCS.filter(q => !q.vo && !q.chet).slice(0, 150), yeu = Object.assign({}, ds[0], { nac: 3 }), manh = Object.assign({}, ds[0], { nac: 14 }); y('NPC cân nhắc: đèo qua núi lửa thêm nguy cho người yếu, không cho người mạnh', DHN.haiNpc(yeu, e.a, e.b) > 0 && DHN.haiNpc(manh, e.a, e.b) === 0, DHN.haiNpc(yeu, e.a, e.b).toFixed(2)); let bt = 0; ds.forEach(q => { q.nac = 3; q.bt = 0; }); quen(); ds.forEach(q => { DHN.npcQua([q], e.a, e.b); if (q.bt > 0) bt++; }); y('… đi thật thì có người bị thương nhẹ, không ai chết', bt > 0 && bt < ds.length * 0.4 && ds.every(q => !q.chet), bt + '/' + ds.length); }
    { sach(9); const t0 = Date.now(); for (let k = 0; k < 20; k++) { GCH.tinh(); OBD.bangGio(S); } y('bảng giờ cả lưới một tháng dưới 60 ms', (Date.now() - t0) / 20 < 60, ((Date.now() - t0) / 20).toFixed(1) + ' ms'); }
    sach(); thoang(0); GCH.im = false; const c0 = NPCS.filter(p => p.chet).length; sauThang(12); y('qua 12 tháng: không lỗi, NPC không chết hàng loạt', NPCS.filter(p => p.chet).length - c0 < 45, NPCS.filter(p => p.chet).length - c0);
    { y('chữ có đủ trong kho', Object.keys(H).every(k => ['can.', 'du.'].every(z => !/^dh\./.test(window.LOI.t('dh.' + z + k, { cg: 'x', nac: 1 }))))); }
  },
  // Bước 4.4c: chỗ hái lẻ theo địa hình, việc ở điểm 7a (he/hai_le.js)
  dot44c(search, i) {
    search = search == null ? '?dd=1' : search; if (!/bai=/.test(search)) search += '&bai=0';   // phần hái lẻ đã bỏ khỏi game (193): giữ bài này cho bản ?bai=0
    napVao(search, +i || 0); const OBD = window.OBD, HL = window.HL;
    if (!/[?&]dd=1/.test(search) || /[?&](hl|o|dio)=0/.test(search)) {
      y('tắt: không có HL', !HL); if (window.OCH) y('… điểm 7a không có việc, trừ suối nóng', OCH.ds().filter(x => x.loai === '7a' && x.v.loai !== 'suoi_nong').every(x => !OCH.viec(x).length && OCH.moTa(x).length === 1)); sauThang(2); return y('… qua tháng không lỗi, không ghi S.hl', !S.hl); }
    y('có mô đun', !!HL); if (!HL) return; GCH.im = true; window.thuTrigger = () => false; const N = OBD.w * OBD.h, ds = Array.from({ length: N }, (_, k) => k), CF = HL.CF, NL = TN.nl, m0 = TG.chup();
    const quen = () => QUEN.forEach(f => f()), day = () => { S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); };
    const toi = o => { S.dd = 'hub'; S.cong = null; S.dang = null; S.o = { o, tu: S.node, c: null }; DIO.nhin([o]); quen(); day(); }, sach = n => { TG.khoiPhuc(m0); quen(); delete S.hl; delete S.o; datNac(n || 5); day(); };
    // đặt chỗ
    const cho = ds.filter(o => HL.tai(o)); y('có chỗ hái, thưa (3–8 % số ô)', cho.length > N * 0.03 && cho.length < N * 0.08, cho.length + '/' + N);
    y('chỉ ở ô ngoài đường, không trùng nơi, hồ, thứ khác', cho.every(o => !OBD.duong(o).length && !OBD.nutO(o) && !(window.OCH && OCH.tai1(o)) && !['ho', 'hai'].includes(OBD.dia(o).id)));
    const vung = new Set(TN.diem.filter(p => OBD.nut(p.n) != null).flatMap(p => p.nl.map(z => z[0]))), daiGan = o => { let d0 = 1e9, d = null; DATA.ban_do.nut.forEach(n => { const v = DN.cua(n.id); if (!v) return; const x = OBD.xa(o, OBD.nut(n.id)); if (x < d0) { d0 = x; d = v; } }); return dai(d[1]); };
    y('chỉ món phổ thông sẵn có của Đại Dực, không quá bậc của vùng', cho.every(o => { const x = HL.tai(o); return vung.has(x.id) && NL[x.id].h === 'pho_thong' && x.d <= daiGan(o) && x.n >= 1 && x.n <= 2; }));
    const ti = d => { const a = ds.filter(o => OBD.dia(o).id === d); return a.filter(o => HL.tai(o)).length / a.length; }; y('rừng, núi nhiều hơn đồng bằng rõ', ti('rung') > 2 * ti('dong_bang') && ti('nui') > 2 * ti('dong_bang'), [ti('rung'), ti('nui'), ti('dong_bang')].map(x => x.toFixed(3)).join(' ')); y('rừng ra cây thuốc, hoang mạc ra khoáng', cho.every(o => { const d = OBD.dia(o); return (d.id !== 'rung' || HL.tai(o).kieu === 'duoc_lieu') && (d.id !== 'hoang_mac' || d.nuoc || HL.tai(o).kieu === 'khoang'); }));
    const chu = () => ds.map(o => { const x = HL.tai(o); return x ? o + x.id + x.n : ''; }).join(), a0 = chu(); quen(); y('tất định: quên bộ nhớ rồi tính lại y hệt', chu() === a0); { const g = window.NPC_SEED; window.NPC_SEED = g + 1; const b = chu(); window.NPC_SEED = g; y('ván khác thì chỗ khác', b !== a0 && chu() === a0); } y('chỉ xem thì không ghi gì vào ván', !S.hl);
    // hái
    sach(5); const o1 = cho.find(o => HL.tai(o).d === 1), x1 = HL.tai(o1), ten = NL[x1.id].t; y('ở trong nơi thì không hái được', !HL.hai().ok); toi(o1); y('đứng tại chỗ: thấy', HL.thay(o1)); { const xa = cho.find(o => OBD.xa(o, o1) > 300); y('ngoài tầm nhìn: không thấy', !HL.thay(xa)); }
    { const t0 = S.tam, c0 = S.tui[ten] || 0; S.tam = TH.chi(CF.gio) * 0.5; y('thiếu tinh lực: không hái, không mất gì', !HL.hai().ok && !S.hl && S.tam === TH.chi(CF.gio) * 0.5); S.tam = t0; const r = HL.hai(); y('hái: trừ đúng tinh lực, nhận đúng món', r.ok && Math.abs(t0 - S.tam - TH.chi(CF.gio)) < 1e-6 && S.tui[ten] === c0 + x1.n, r.t); y('hái rồi thì hết, vẫn đứng ở ô đó', !HL.thay(o1) && !HL.hai().ok && DIO.o() === o1 && HL.cho(o1) === CF.moc); y('bản lưu chỉ có số ô và tháng', JSON.stringify(S.hl.o) === JSON.stringify({ [o1]: TH.idx() })); }
    { LUU.save('1'); delete S.hl; LUU.load('1'); quen(); y('lưu / nạp: vẫn nhớ đã hái', HL.cho(o1) === CF.moc && DIO.o() === o1); }
    { const t0 = S.ngay; S.ngay = t0 + 30 * (CF.moc - 1); y('chưa đủ tháng: chưa mọc lại', HL.cho(o1) === 1); S.ngay = t0 + 30 * CF.moc; y('đủ tháng thì mọc lại', HL.thay(o1)); const o2 = cho.find(o => o !== o1 && HL.tai(o).d === 1); toi(o2); HL.hai(); y('hái chỗ khác thì dọn mục cũ', Object.keys(S.hl.o).join() === String(o2)); }
    { const c = cho.find(o => HL.tai(o).d > 1); sach(2); S.nac = 1; toi(c); y('món quá bậc: có lý do, không hái', !HL.hai().ok && !!HL.off(HL.tai(c)), HL.off(HL.tai(c))); }
    // so tiền: chuyên đi nhặt 24 giờ (luôn chọn chỗ lời nhất) so với hái ở điểm và làm thuê
    { const gia = x => (KTE.thuMua(NL[x.id].t) || 0) * x.n, dj = (s, m) => { const d = new Map([[s, 0]]), x = new Set(); for (;;) { let u = null; for (const [k, g] of d) if (!x.has(k) && (u == null || g < d.get(u))) u = k; if (u == null || d.get(u) > m) return d; x.add(u); for (const w of OBD.ke(u)) { const g = OBD.buoc(u, w, OBD.dh ? S : window.HTR ? HTR.toc() : 1); if (g != null && !(d.get(w) <= d.get(u) + g)) d.set(w, d.get(u) + g); } } };
      const nhat = s => { const da = new Set(); let o = s, h = 0, v = 0; for (;;) { let b = null; for (const [k, g] of dj(o, 4)) { const x = HL.tai(k); if (!x || da.has(k) || x.d > dai(S.nac) || h + g + CF.gio > 24) continue; const q = gia(x) / (g + CF.gio); if (!b || q > b[0]) b = [q, k, g, x]; } if (!b) return h ? v / h : 0; o = b[1]; da.add(o); h += b[2] + CF.gio; v += gia(b[3]); } };
      for (const nac of [2, 9]) { sach(nac); const L = DATA.ban_do.nut.filter((n, k) => k % 4 === 0).map(n => nhat(OBD.nut(n.id))).sort((a, b) => a - b), giua = L[L.length >> 1]; let hv = 0, hg = 0, thue = [];
        for (const r of (window.OCH ? OCH.ds() : []).filter(x => x.loai === 'duoc').slice(0, 10)) for (let k = 0; k < 8; k++) { day(); S.tui = {}; S.node = r.n; S.ngay += 30; S.dang = null; toi(r.o); (S.och = S.och || {})[r.id] = 1; delete S.oDi; const t0 = S.tam; OCH.lam(r, 'ngoai'); hg += (t0 - S.tam) / TH.chi(1); hv += Object.keys(S.tui).reduce((t, k) => t + (KTE.thuMua(k) || 0) * S.tui[k], 0); }
        delete S.o; const a = DD_ACT.find(z => z.k === 'viec'); DATA.ban_do.nut.forEach(n => ((DATA.dia_diem[n.id] || {}).dia_diem || []).forEach(d => { S.node = n.id; S.dd = d.id; if (!a.ok(d)) return; S.ngay += 30; day(); const b = S.bac; a.run(d); if (S.bac > b) thue.push((S.bac - b) / a.gio); })); thue.sort((a, b) => a - b); const th = thue[thue.length >> 1];
        y(`nấc ${nac}: chuyên nhặt lẻ kém xa làm thuê`, giua > 0 && giua < th * 0.6, `nhặt ${giua.toFixed(2)}, điểm ${hg ? (hv / hg).toFixed(2) : '–'}, thuê ${th.toFixed(2)} bạc/giờ`); } }
    // điểm 7a
    if (!window.OCH) return y('không có OCH: chỉ có hái lẻ', true);
    const mon = f => Object.values(KN.BY).find(k => f(k) && !k.gioi && (k.so_tang || 1) > 2 && !KN.thieuCs(k, 2).length && KN.duTang(k, 2, S)), dat = (x, ks) => { sach(9); toi(x.o); S.kn = {}; S.kn_van = []; S.kn_hoc = {}; S.kn_tu = null; S.tui = {}; ks.forEach(k => { S.kn[k.id] = { tang: 1, td: 0 }; }); };
    sach(9); const am = mon(k => k.loai !== 'vo_ki' && KN.kinh(k) === 'am'), duong = mon(k => k.loai !== 'vo_ki' && KN.kinh(k) === 'duong'), vk = mon(k => k.loai === 'vo_ki'), bay = OCH.ds().filter(x => x.loai === '7a');
    y('đủ 10 điểm 7a, điểm nào cũng có đúng một việc', bay.length === 10 && bay.filter(x => x.v.loai !== 'suoi_nong').every(x => { dat(x, [am, duong, vk]); const v = OCH.viec(x); return v.length === 1 && v[0].k === 'hl_' + x.v.loai && !v[0].off && v[0].tl > 0 && OCH.moTa(x).length === 2; }));
    let luong = null; const t9 = KN.tu; KN.tu = function () { const g = t9.apply(this, arguments); luong = g; return g; };
    const P = l => bay.find(x => x.v.loai === l), lan = (x, ks) => { dat(x, ks); const v = OCH.viec(x)[0], t0 = S.tam; luong = null; const r = OCH.lam(x, v.k); return { r, tl: t0 - S.tam, g: luong, cho: DIO.o() === x.o }; }, thuong = (k, cach) => { dat(P('mo'), [k]); return KN.tu(k.id, 3, cach, 'nha'); }, cach = k => ['tinh_toa', 'luyen_tap'].find(c => (k.hinh_thuc_tu_luyen || []).includes(c)) || 'tinh_toa';
    for (const [l, k, c, he] of [['han_dam', am, cach(am), 1.65], ['dia_hoa', duong, cach(duong), 1.65], ['thac', vk, 'luyen_tap', 1.25], ['linh_moc', duong, cach(duong), 1.25]]) { const a = lan(P(l), [k]), b = thuong(k, c); y(`${l}: luyện nhanh hơn chỗ thường ×${he}, tốn đúng 3 giờ`, a.r.ok && Math.abs(a.g / b - he) < 0.02 && Math.abs(a.tl - TH.chi(3)) < 1e-6 && a.cho, (a.g / b).toFixed(3)); }
    KN.tu = t9; dat(P('han_dam'), [duong]); y('hàn đàm: không có công pháp hợp thì có lý do, không mất gì', (() => { const v = OCH.viec(P('han_dam'))[0], t0 = S.tam; return !!v.off && !OCH.lam(P('han_dam'), v.k).ok && S.tam === t0 && !S.hl; })());
    { dat(P('linh_moc'), []); const k = mon(z => z.loai !== 'vo_ki' && !S.kn[z.id]); S.kn_hoc[k.id] = { can: 1e6, td: 0, nguon: 'thử' }; const h0 = HT.tocHoc(k.id), r = OCH.lam(P('linh_moc'), 'hl_linh_moc'); y('cổ thụ: đang lĩnh hội thì lĩnh hội', r.ok && S.kn_hoc[k.id].td > 0 && HT.tocHoc(k.id) === h0, Math.round(S.kn_hoc[k.id].td)); }
    { const x = P('han_dam'); dat(x, [am]); let n = 0; for (let k = 0; k < 5; k++) { S.kn[am.id] = { tang: 1, td: 0 }; day(); if (OCH.lam(x, 'hl_han_dam').ok) n++; } y('mỗi tháng có hạn lượt, tháng sau lại được', n === CF.viec.han_dam.luot && !!OCH.viec(x)[0].off && (S.ngay += 30, S.kn[am.id] = { tang: 1, td: 0 }, day(), !OCH.viec(x)[0].off), n); }
    { const x = P('linh_tho'); dat(x, []); const r = OCH.lam(x, 'hl_linh_tho'), n = Object.values(S.tui).reduce((a, b) => a + b, 0); y('vách đá: 2–3 dược liệu', r.ok && n >= 2 && n <= 3, JSON.stringify(S.tui)); const m = bay.find(z => z.v.ten === 'Mỏ sắt Thạch Hành'); dat(m, []); S.oDi = { n: m.n, g: 3 }; const t0 = S.tam, q = OCH.lam(m, 'hl_mo'); y('mỏ: 3–5 món, không trừ giờ đi vào công, mỗi tháng một lần', q.ok && S.tui['Sắt Thô'] >= 3 && S.tui['Sắt Thô'] <= 5 && Math.abs(t0 - S.tam - TH.chi(4)) < 1e-6 && !OCH.lam(m, 'hl_mo').ok, JSON.stringify(S.tui)); }
    { sach(9); const k = am; y('ở chỗ khác: hợp nơi, tốc độ không đổi', !KN.hopNoi(k, 'nha') && !KN.hopNoi(k, '7a_han_dam')); sauThang(3); y('qua tháng không lỗi', true); }
  },
  // Bước 4.4: tài nguyên, ổ thú, nơi kín, cửa bí cảnh, điểm 7a trên ô (he/o_chua.js); khu ẩn có ô (o_ban_do.js)
  dot44(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); if (window.KHT) OT.O.forEach(o => Object.assign(KHT.so()[o.nut + '|' + o.loai], { k: 0, s: TH.idx() }, o.bac >= 3 ? { v: 1 } : null));   // ca này thử ổ còn con đầu đàn; việc sinh ra thử ở dot44e
    if (!/[?&]dd=1/.test(search) || /[?&](och|dio|o)=0/.test(search)) {
      y('tắt: không có OCH', !window.OCH); const n0 = S.node; const d = TN.diem.find(z => NODE[z.n] && DATA.dia_diem[z.n] && DATA.dia_diem[z.n].dia_diem.some(x => DD_ACT.find(a => a.k === 'ngoai').ok(x))); S.node = d.n; S.dang = null; S.ay = null; S.cong = null; S.tam = mx('tam_luc');
      const a = DD_ACT.find(z => z.k === 'ngoai'); S.dd = DATA.dia_diem[d.n].dia_diem.find(x => a.ok(x)).id; const m = S.tam; ddChay('ngoai'); y('… hái ở nút vẫn như cũ', S.tam < m || S.chet, n0); sauThang(1); return y('… qua tháng không lỗi', true); }
    y('có mô đun', !!window.OCH); if (!window.OCH) return; GCH.im = true;
    const m0 = TG.chup(), P0 = DG.phi, T0 = DG.tac, R0 = CC.chanRa, L0 = CC.toiNut, tt0 = window.thuTrigger, b0 = window.battle, MXT = mx('tam_luc'), gan = (a, b) => Math.abs(a - b) < 1e-6;
    const thoang = b => { DG.phi = b ? () => [] : P0; DG.tac = b ? () => null : T0; CC.chanRa = b ? () => false : R0; CC.toiNut = b ? () => false : L0; window.thuTrigger = b ? () => false : tt0; };
    const sach = () => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; S.cong = null; S.dgCho = null; S.gchCho = null; S.bac = 5000; S.thuong = []; S.hp = mx('khi_huyet'); S.tam = mx('tam_luc'); };
    const thang = b => { window.battle = b ? (k, ten) => ({ win: true, ten }) : b0; };
    // đứng ở ô của x, vừa đi từ nút chủ ra
    const toi = x => { sach(); S.node = x.n; S.dd = 'hub'; let n = 0; DIO.dat(x.o); while (S.o_den != null && n++ < 60) { const r = DIO.nhip(); if (!r.ok) break; } return DIO.ngoai() && DIO.o() === x.o; };
    // đặt chỗ
    const DS0 = OCH.ds(), ma = JSON.stringify(DS0.map(x => [x.id, x.o])), hop = x => OBD.CF.ngoai[OBD.dia(x.o).id] != null;
    y('đủ mọi điểm tài nguyên, ổ, nơi kín ngoài thành, điểm 7a', !OCH.hut && TN.diem.every(d => OCH.lay('tn:' + d.id)) && OT.O.every(o => OCH.lay('o:' + o.nut + '|' + o.loai)) && DS0.filter(x => x.loai === 'kin').length === 6 && DS0.filter(x => x.loai === '7a').length === 10, DS0.length, OCH.hut);
    y('mỗi thứ một ô riêng, ngoài khổ đất mọi nơi, không ở nước sâu', new Set(DS0.map(x => x.o)).size === DS0.length && DS0.every(x => !OBD.vung(x.o) && hop(x)));
    const cachMep = x => { const [w, h] = OBD.kho(NODE[x.n]), N = OBD.nut(x.n); return Math.hypot(Math.max(0, Math.abs(OBD.cot(x.o) - OBD.cot(N)) - (w >> 1)), Math.max(0, Math.abs(OBD.hang(x.o) - OBD.hang(N)) - (h >> 1))); };
    y('gần nút chủ (tối đa 5 ô từ mép)', DS0.every(x => x.loai === '7a' || cachMep(x) <= 5.4), Math.max(...DS0.filter(x => x.loai !== '7a').map(cachMep)).toFixed(1) + ' ô');
    { const lac = DS0.filter(x => OCH.CF.dia[x.loai] && !OCH.CF.dia[x.loai].includes(OBD.dia(x.o).id)), ban = new Set(DS0.map(x => x.o)), con = lac.filter(x => { for (let o = 0; o < OBD.w * OBD.h; o++) if (OBD.xa(o, OBD.nut(x.n)) <= 3 * OBD.o && !ban.has(o) && !OBD.vung(o) && !OBD.duong(o).length && OCH.CF.dia[x.loai].includes(OBD.dia(o).id)) return true; return false; }); y('đúng địa hình; lạc chỉ khi quanh nút không có ô hợp', !con.length, `lạc ${lac.length}: ` + lac.map(x => x.id).join(' '), con.map(x => x.id)); }
    { QUEN.forEach(f => f()); y('tính lại ra đúng chỗ cũ', ma === JSON.stringify(OCH.ds().map(x => [x.id, x.o]))); }
    // chỉ là chỗ đứng: hỏi, vẽ không đổi thế giới
    { sach(); const v = () => { const s = TG.van(); return typeof s === 'string' ? s : JSON.stringify(s); }, xem = () => OCH.ds().forEach(x => { OCH.thay(x); OCH.ten(x); OCH.moTa(x); OCH.viec(x); OCH.dat(x.o); }); SM.moHet(true); xem(); /* lượt đầu: các hệ khác tạo sổ rỗng */ const a = v(); xem(); SM.moHet(false); y('xem mọi thứ không đổi thế giới', a === v()); }
    thoang(1);
    // biết mới thấy
    { sach(); const L = DIO.lop(), xa = OCH.ds().filter(x => !L[x.o] && x.loai !== 'bc'), g = OCH.ds().filter(x => L[x.o] && NHOMTN(x)); function NHOMTN(x) { return ['duoc', 'mo', 'bao', 'bai', 'o', '7a'].includes(x.loai); }
      y('chưa biết ô thì không thấy; đang nhìn thì thấy', xa.length > 20 && xa.filter(NHOMTN).every(x => !OCH.thay(x)) && g.every(x => OCH.thay(x)), xa.length + ' khuất, ' + g.length + ' thấy');
      const x = xa.find(z => z.loai === 'duoc'); OCH.nghe(x.id); y('nghe nói thì hiện, lưu / nạp vẫn nhớ', OCH.thay(x)); LUU.save('1'); delete S.och; LUU.load('1'); y('… nạp lại vẫn thấy', OCH.thay(OCH.lay(x.id)));
      sach(); const k = DS0.find(z => z.loai === 'kin' && z.n === 'VY-01'); DIO.nhin([k.o]); S.sm[k.n] = 3; y('nơi kín: thấy ô cũng chưa thấy cửa', !OCH.thay(k)); BIET.ghiNoi(S, k.n, k.dd, 'don', 0.5); y('… nghe nói rồi thì hiện', OCH.thay(k) && OCH.viec(k)[0].k === 'tim');
      sach(); const a = DD_ACT.find(z => z.k === 'tn_hoi_san_vat'); S.node = 'NODE_02'; S.dd = DATA.dia_diem.NODE_02.dia_diem.find(d => a.ok(d)).id; a.run(); y('hỏi sản vật ở quán: chỗ được chỉ hiện lên bản đồ ô', Object.keys(S.och || {}).length > 0, Object.keys(S.och || {}).length); }
    // khớp giờ: ra ô, làm, về = đúng công làm ở nút (khi đường đi không dài hơn công)
    { const xau = [], day = []; let xa = 0, bo = 0; const mc = z => { bo += z.gio; }; DIO.moc.push(mc); for (const x of DS0.filter(z => ['duoc', 'mo', 'bao', 'bai'].includes(z.loai))) { bo = 0; if (!toi(x)) { xau.push(x.id + ' không tới'); continue; } thang(1); const v = OCH.viec(x).find(z => z.k !== 'hai'); if (!v || (window.BAI && BAI.co(x.v) && !BAI.ton(x.v))) { thang(0); continue; } const bai = window.BAI && BAI.co(x.v), X = bai ? BAI.CF.gio : DD_ACT.find(a => a.k === v.k).gio, r = OCH.lam(x, v.k); thang(0); if (!r.ok) { xau.push(x.id + ' ' + r.t); continue; }
        DIO.dat(OBD.nut(x.n)); let n = 0; while (S.o_den != null && n++ < 60 && DIO.nhip().ok); const ton = (MXT - S.tam) / TH.chi(1), di = OCH.gioDi(x.n, x.o); day.push(ton - X); if (2 * di > X - 1) xa++; if (S.node !== x.n || DIO.ngoai() || (window.BAI ? ton < X - 1e-6 : ton < X - 1e-6 || (ton > Math.max(X, bo + 1) + 1e-6 && ton - Math.max(X, bo + 1) > bo - 2 * di * 1.25))) xau.push([x.id, ton.toFixed(2), X, di.toFixed(2)].join(' ')); }
      y('đi ra, làm, về: công làm tính riêng, không trừ vào giờ đi (193)', day.length > 30 && !xau.length, `${day.length} điểm, ${day.filter(v => v < 1e-6).length} khớp hẳn, ${xa} điểm xa hơn công, dư nhiều nhất ${Math.max(...day).toFixed(1)} giờ`, xau.slice(0, 5)); DIO.moc.splice(DIO.moc.indexOf(mc), 1); }
    { const x = DS0.find(z => z.loai === 'duoc' && OCH.gioDi(z.n, z.o) > 0.5); toi(x); thang(1); const m = S.tam; OCH.lam(x, 'ngoai'); const c1 = m - S.tam, m2 = S.tam; OCH.lam(x, 'ngoai'); thang(0); const G = TH.chi(window.BAI && BAI.co(x.v) ? BAI.CF.gio : 4); y('mỗi lượt tốn đủ công thu hoạch', window.BAI ? gan(c1, G) : c1 < G - 1e-6 && gan(m2 - S.tam, G), c1.toFixed(1) + ' rồi ' + (m2 - S.tam).toFixed(1)); y('… vẫn đứng ở ô, còn S.o', DIO.ngoai() && DIO.o() === x.o && S.dd === 'hub'); }
    // dùng chung suất, trữ lượng, chủ
    { const x = DS0.find(z => z.loai === 'duoc' && TNKT.con(z.v) >= 1 && z.v.nl.some(([n]) => TN.nl[n].d <= 1)); toi(x); const c = TNKT.con(x.v), khac = TN.diem.filter(d => d.n === x.n && d.id !== x.v.id).map(d => TNKT.con(d)).join(), m = S.tam; const bai = window.BAI, t0 = bai ? bai.ton(x.v) : 0, tu = () => Object.values(S.tui || {}).reduce((a, v) => a + (+v || 0), 0), u0 = tu(); const r = OCH.lam(x, 'hai'); y('lùng kỹ: chỉ trừ điểm đó, đúng bằng số đem về', r.ok && (bai && bai.co(x.v) ? t0 - bai.ton(x.v) === tu() - u0 && tu() >= u0 : TNKT.con(x.v) === c - 1) && khac === TN.diem.filter(d => d.n === x.n && d.id !== x.v.id).map(d => TNKT.con(d)).join() && S.tam < m, r.t);
      if (window.BAI) S.bai.d[x.v.id] = [0, []]; else S.khai.da[x.v.id] = 99; y('… hết lượt thì nút khoá, không trừ tinh lực', (() => { const t = S.tam, q = OCH.lam(x, 'hai'); return !q.ok && !!q.t && S.tam === t; })());
      const k = Object.keys(DATA.thu_the_luc).find(z => z !== S.k); toi(x); (S.chuDiem = S.chuDiem || {})[x.v.id] = { k, t: 0, t0: 0 }; thang(1); const b = S.bac; OCH.lam(x, 'ngoai'); thang(0); y('điểm có chủ: nộp phần như ở nút', !TLT.CF || S.bac < b, b - S.bac); y('… bảng ghi đúng chủ', OCH.moTa(x).some(d => d.t.includes(FACT(k)))); }
    { const x = DS0.find(z => z.loai === 'mo' && z.n === 'PL-DR-T3-001'); toi(x); thang(1); let k = 0; for (; k < 6 && !((S.tn || {}).mo || {})[x.v.id]; k++) { S.tam = MXT; OCH.lam(x, 'tn_tim_khoang'); } for (let z = 0; z < 6; z++) { S.tam = MXT; OCH.lam(x, 'tn_tim_khoang'); } thang(0); const mo = Object.keys((S.tn || {}).mo || {}); y('đào ở ô: chỉ vơi đúng mỏ đó', mo.length === 1 && mo[0] === x.v.id && THUTHAP.con(x.v) < 1, mo.join() + ' ' + THUTHAP.con(x.v).toFixed(3)); }
    // ổ thú
    { const x = DS0.find(z => z.loai === 'o' && z.n === 'VY-DD1'); y('tới được ổ', toi(x)); y('ổ mạnh hơn mình thì có cảnh báo', S.nac >= OT.nacDau(x.v) || OCH.moTa(x).some(d => d.canh)); const v = OCH.viec(x); y('ổ: săn đầu đàn, săn thường, săn dã thú', v.some(z => z.k === 'dau') && (window.YTO ? !!YTO.chuTim(x.o) : v.some(z => z.k === 'dan')) && v.some(z => /^san_/.test(z.k)), v.map(z => z.k).join());
      datNac(16); let ha = 0; for (let k = 0; k < 12 && !ha; k++) { S.tam = MXT; S.hp = mx('khi_huyet'); OCH.lam(x, 'dau'); if (!DAUO.song(x.v)) ha = 1; if (!ha) S.ngay += 30; } thang(0); y('hạ đầu đàn ở ô: ghi vào đúng ổ của nút', ha === 1 && !OCH.viec(x).some(z => z.k === 'dau')); S.hp = 1; const t0 = S.tam = MXT, r = OCH.lam(x, 'dan'); y('… không đủ tinh lực, sức yếu thì báo, không treo', typeof r.t === 'string' && DIO.o() === x.o && S.tam <= t0); }
    // nơi kín
    { const x = DS0.find(z => z.loai === 'kin' && z.n === 'VY-01'); toi(x); BIET.ghiNoi(S, x.n, x.dd, 'don', 0.5); const r = OCH.lam(x, 'tim'); y('nghe nói thì phải tìm lối vào', r.ok && BIET.noi(S, x.n, x.dd) === 2 && DIO.ngoai(), r.t); S.sm[x.n] = 2; const v = OCH.lam(x, 'vao'); y('vào nơi kín từ ô', v.ok && S.node === x.n && S.dd === x.dd && !DIO.ngoai() && OCH.dangVao(), v.t); SM.cap(); y('… không tính là đã đặt chân tới nơi', S.sm[x.n] === 2);
      const a = DD_ACT.filter(z => { try { return z.ok(DATA.dia_diem[x.n].dia_diem.find(d => d.id === x.dd)); } catch (e) { return false; } }).length; y('… có việc của nơi đó', a > 0, a); LUU.save('1'); ddDi('hub'); y('ra thì về lại ô, không lọt vào nơi', DIO.ngoai() && DIO.o() === x.o && !S.oVao && S.dd === 'hub'); LUU.load('1'); y('nạp lại giữa lúc ở trong: vẫn ở trong', OCH.dangVao() && S.dd === x.dd); const khac = DATA.dia_diem[x.n].dia_diem.find(d => d.id !== x.dd).id; ddDi(khac); y('… không đi sang chỗ khác trong nơi được', S.dd === x.dd); sauThang(1); S.dang = null; S.ay = null; const j = OBD.ke(x.o).find(z => !OBD.nutO(z) && OBD.buoc(x.o, z) != null); if (OCH.dangVao()) { S.tam = MXT; const z = DIO.buoc(j); y('… bước đi thì ra ngoài rồi đi từ ô', z.ok && DIO.o() === j, JSON.stringify(z)); }
      const c = DS0.find(z => z.dd === 'dt:dia_dao_hoang_thanh'); toi(c); (S.dd_lo = S.dd_lo || {})[c.n + ':' + c.dd] = true; const q = OCH.lam(c, 'vao'), tr = S.node === c.n && S.dd === c.dd; if (tr) { ddDi('hub'); } y('địa đạo hoàng thành: vào được thì ra cũng về ô, hoặc bị từ chối có lý do', DIO.ngoai() && DIO.o() === c.o && (tr || !!q.t), q.t); }
    // cửa bí cảnh
    { sach(); BC.dam && BC.dam(); const b = BC.ds()[0]; S.ngay = b.ngayXH + 1; S.node = DATA.ban_do.nut.slice().sort((p, q) => OBD.xa(OBD.nut(q.id), OBD.nut(b.node)) - OBD.xa(OBD.nut(p.id), OBD.nut(b.node)))[0].id; const x = OCH.ds().find(z => z.id === 'bc:' + b.id); y('bí cảnh hiện cửa thì có ô riêng', !!x && !DS0.some(z => z.o === x.o) && !OBD.nutO(x.o) && BC.pha(b) !== 'du_tru', BC.pha(b)); y('… chưa nghe, chưa thấy thì không hiện', BC.biet(b) || !OCH.thay(x));
      if (x) { S.node = x.n; S.dd = 'hub'; DIO.dat(x.o); let n = 0; while (S.o_den != null && n++ < 60) { S.tam = MXT; if (!DIO.nhip().ok) break; } y('… tới tận nơi thì thấy', DIO.o() === x.o && OCH.thay(x)); const v = OCH.lam(x, 'vao'); y('… vào khu cửa bằng luật sẵn có', v.ok && S.dd === x.dd, v.t); S.ngay = b.ngayDong + 40; S.dd = 'hub'; OCH.don(); y('… cửa tan, bị đẩy ra thì về ô', DIO.ngoai() && DIO.o() === x.o && !OCH.ds().some(z => z.id === x.id)); } }
    // cách cũ và NPC
    { sach(); const d = TN.diem.find(z => z.n === S.node) || TN.diem[0]; S.node = d.n; const a = DD_ACT.find(z => z.k === 'ngoai'), dd = DATA.dia_diem[d.n].dia_diem.find(z => a.ok(z)); if (dd) { S.dd = dd.id; thang(1); const m = S.tam; ddChay('ngoai'); thang(0); y('hái ở nút vẫn như cũ, đủ công', gan(m - S.tam, TH.chi(4)), (m - S.tam).toFixed(2)); } }
    // khu ẩn
    { sach(); const kid = Object.keys(S.khu_an || {}).find(k => !S.khu_an[k].mo); if (kid) { const n = S.khu_an[kid], tr = OBD.choNut(n); moKhu(kid); const o = OBD.nut(kid); y('khu ẩn mở ra: có ô riêng, không đè thứ nào', o === tr && !OCH.tai1(o) && OBD.nutO(o) === kid && ma === JSON.stringify(DS0.map(x => [x.id, x.o])), o);
      for (const b of Object.keys(ADJ[kid])) { sach(); moKhu(kid); const c = OBD.chuoi(kid, b); S.node = b; S.sm[kid] = 2; let m = S.tam = MXT; di(kid); const g1 = m - S.tam; let g2 = 0, ok = S.node === kid; S.node = b; delete S.o; const r = c.slice().reverse(); for (let k = 1; k < r.length && ok; k++) { S.dang = null; m = S.tam = MXT; ok = !!DIO.buoc(r[k], [b, kid]).ok; g2 += m - S.tam; } y(`… ${NODE[b].ten}: đi bằng ô tốn đúng bằng bấm nút, chuỗi không qua nơi khác`, ok && S.node === kid && gan(g1, g2) && c.slice(1, -1).every(z => !OBD.nutO(z)), g1.toFixed(3) + ' / ' + g2.toFixed(3)); }
      const v = OBD.ver; sach(); y('trở về trước khi mở: ô, đường biến mất theo', OBD.nut(kid) === null && OBD.ver !== v && OBD.nutO(o) === null); } else y('khu ẩn để thử', false); }
    thoang(0); { sach(); sauThang(3); y('ba tháng thế giới chạy bình thường', NPCS.filter(p => p && !p.chet).length > 100); }
  },
  dot43(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0);
    if (!/[?&]dd=1/.test(search) || /[?&](gch|dio|o)=0/.test(search)) { y('tắt: không có GCH', !window.GCH); S.gchCho = { loai: 'thu', nac: 5, ten: 'x', o: 5, j: 6 }; S.dang = null; S.ay = null; const a = S.node, b = Object.keys(ADJ[a]).find(x => !DG.tac(a, x)); S.bac = 1e6; di(b); y('… đi theo nút như cũ, bản lưu có S.gchCho không hỏng', S.node === b || !!S.cong || !!S.dgCho, S.node); sauThang(2); return; }
    y('có mô đun', !!window.GCH); if (!window.GCH) return;
    const CANH = DATA.ban_do.canh, m0 = TG.chup(), P0 = DG.phi, T0 = DG.tac, R0 = CC.chanRa, L0 = CC.toiNut, tt0 = window.thuTrigger, F = GCH.CF, goc0 = F.goc;
    const thoang = b => { DG.phi = b ? () => [] : P0; DG.tac = b ? () => null : T0; CC.chanRa = b ? () => false : R0; CC.toiNut = b ? () => false : L0; window.thuTrigger = b ? () => false : tt0; };
    const sach = n => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; S.cong = null; S.dgCho = null; S.gchCho = null; S.bac = 200; S.thuong = []; if (n) { S.nac = n; CS.BASE.forEach(b => { S.cs[b] = CS.F(n); }); } S.hp = mx('khi_huyet'); S.nc = mx('noi_cong'); S.tam = mx('tam_luc'); GCH.tinh(); };
    // an ninh cạnh
    sach(); const tong = e => { const r = GCH.canh(e.a, e.b); return r[0] + r[1]; }, tb = ds => ds.reduce((s, e) => s + tong(e), 0) / ds.length, loi = CANH.filter(e => NODE[e.a].lop === 'loi' && NODE[e.b].lop === 'loi'), bien = CANH.filter(e => e.bien);
    y('cạnh nào cũng có khả năng gặp, thú và cướp tách riêng', CANH.every(e => { const r = GCH.canh(e.a, e.b); return r[0] > 0 && r[1] > 0 && tong(e) < 0.5; }));
    y('biên nguy hơn lõi ít nhất 3 lần', tb(bien) > 3 * tb(loi), tb(loi).toFixed(3) + ' / ' + tb(bien).toFixed(3));
    { const e = loi[0], x = tong(e), D0 = DS.xem; DS.xem = n => { const r = D0(n); return r && Object.assign({}, r, { an: 5 }); }; GCH.tinh(); const z = tong(e); DS.xem = D0; const p = NPCS.find(q => q && !q.vo && !q.chet), tp0 = p.tp, nd = p.node; GCH.tinh(); p.tp = 'son_tac'; p.node = e.a; GCH.tinh(); const w = tong(e); p.tp = tp0; p.node = nd; y('an ninh nơi tụt hoặc có thổ phỉ gần thì cạnh nguy hơn', z > x && w > x, [x, z, w].map(v => v.toFixed(4)).join(' ')); }
    { sach(); const a = JSON.stringify(S.gch.c); GCH.tinh(); y('tính lại cho cùng kết quả', a === JSON.stringify(S.gch.c)); }
    // chia ô không đổi tổng
    { const e = bien[0], r = GCH.canh(e.a, e.b), g = OBD.gio(e.a, e.b); let k = 1; for (let n = 0; n < 7; n++) k *= 1 - GCH.p(r, g / 7); y('chia nhỏ quãng đường thì tổng khả năng không đổi', Math.abs(1 - k - GCH.p(r, g)) < 1e-9); }
    { const ds = bien.map(e => { const c = OBD.chuoi(e.a, e.b); const s = OBD.gioO(e.a, e.b).reduce((x, v) => x + v, 0); return c.length < 2 ? 1 : Math.abs(s - OBD.gio(e.a, e.b)); }); y('… giờ cộng theo ô bằng giờ cả chặng', Math.max(...ds) < 1e-6, Math.max(...ds)); }
    { let ok = true; for (const n in NODE) { const d = DN.cua(n); if (!d) continue; for (let k = 0; k < 20; k++) { const v = GCH.nac(n, k / 20 + 0.02); if (v < d[0] || v > d[1]) ok = false; } } y('sức thứ gặp nằm trong dải nền, cả sàn lẫn trần', ok); }
    // chọn cách xử: nút kề
    F.goc = 100; thoang(1);
    const e0 = bien.find(e => ADJ[e.a][e.b] !== 1), vao = n => { sach(n); S.node = e0.a; S.dd = 'hub'; S.gch.n = 0; };
    vao(12); GCH.tu = false; const ui0 = window.UI && UI.ve; const U0 = window.UI, udi = U0 && U0.di; if (U0) U0.di = x => di(x);   // UI.di có hoạt cảnh chờ, ở đây đi thẳng
     if (!U0) window.UI = { ve() {} }; else if (!ui0) UI.ve = () => {};
    di(e0.b); y('bấm nút kề: gặp chuyện thì chưa đi, có bảng chọn', !!S.gchCho && S.node === e0.a && !!DIO.chan(), S.gchCho && S.gchCho.loai + ' ' + S.gchCho.nac);
    if (S.gchCho) { S.gchCho.loai = 'cuop'; const b0 = S.bac; y('… cướp có thêm lựa chọn đưa bạc', GCH.chon(S.gchCho).map(o => o.id).join() === 'danh,chay,an,nop'); GCH.giai('nop'); y('… đưa bạc thì đi tiếp tới nơi, không gặp lại cùng bước', S.node === e0.b && S.bac < b0 && !S.gchCho, S.node + ' ' + b0 + '→' + S.bac); }
    { let lai = 0, qua = 0, hut = 0; for (let k = 0; k < 60; k++) { vao(12); S.gch.n = k * 7; di(e0.b); if (!S.gchCho) continue; const h0 = S.hp; GCH.giai(k % 2 ? 'chay' : 'an'); if (S.node === e0.b) k % 2 ? hut++ : qua++; else if (S.node === e0.a && k % 2) lai++; } y('chạy thoát thì ở lại chỗ cũ, ẩn được thì qua', lai > 5 && qua > 5, [lai, qua, hut].join(' / ')); }
    { const mot = () => { vao(5); di(e0.b); const c = S.gchCho; return c && [c.loai, c.nac, c.ten, c.khoa].join(); }; const a = mot(); y('tất định: khôi phục rồi đi lại thì gặp đúng như cũ', !!a && a === mot(), a); }
    // đi từng ô
    { vao(12); const c = OBD.chuoi(e0.a, e0.b), r = DIO.buoc(c[1], [e0.a, e0.b]); y('đi ô: gặp chuyện thì không bước, tự đi dừng', r.ly === 'gap' && !!S.gchCho && DIO.o() === c[0], JSON.stringify(r)); LUU.save('auto'); LUU.load('auto'); y('… lưu rồi nạp vẫn còn bảng chọn', !!S.gchCho); if (S.gchCho) { S.gchCho.loai = 'cuop'; S.bac = 500; GCH.giai('nop'); y('… xong thì bước tiếp đúng ô đó', DIO.o() === c[1], DIO.o() + ' / ' + c[1]); } }
    F.goc = 0; { vao(5); di(e0.b); y('không có nguy thì đi thẳng', S.node === e0.b && !S.gchCho); } F.goc = goc0;
    // báo trước
    { sach(2); const e = bien.find(x => x.a !== S.node && x.b !== S.node); S.gch.nghe = {}; [e.a, e.b].forEach(n => { S.sm[n] = 1; }); y('chưa nghe, chưa tới thì không báo', GCH.cau(e.a, e.b) === ''); GCH.ngheVe(e.a, e.b, 'cuop'); y('nghe rồi thì báo, vùng quá sức có câu riêng', GCH.cau(e.a, e.b).length > 10 && GCH.biet(e.a, e.b).vuot, GCH.cau(e.a, e.b)); S.nac = 18; y('… đủ sức thì chỉ nói chuyện đường', !GCH.biet(e.a, e.b).vuot && /cướp/.test(GCH.cau(e.a, e.b)), GCH.cau(e.a, e.b)); }
    y('biên cụt: có đường sang nước khác ghi «chưa mở», không nối cạnh thật', DD.cut.length > 0 && DD.cut.every(c => NODE[c.a] && /chưa mở/.test(GCH.cut(c.a)[0])) && CANH.every(e => ['dai_duc', 'vo_chu'].includes(NODE[e.a].quoc_gia) && ['dai_duc', 'vo_chu'].includes(NODE[e.b].quoc_gia)), DD.cut.map(c => NODE[c.a].ten + '→' + c.ten).join(', '));
    // qua tháng ở ngoài đường
    { let toi = 0, trong = 0; const N = 40; for (let k = 0; k < N; k++) { sach(5); const a = DIO.o(), j = OBD.ke(a).find(x => !DIO.nutO(x) && OBD.buoc(a, x) != null); S.o = { o: j, tu: S.node, c: null }; S.ngay += k * 30; S.o.gd = 1; S.giam_den = S.ngay + 1; if (!DIO.khoaNguoi('ts')) toi++; delete S.o.gd; if (DIO.khoaNguoi('ts')) trong++; } y('sang tháng ngoài đường: kẻ lần theo tìm ra được, không phải lần nào cũng ra; bị giam thật thì không', toi > N * 0.3 && toi < N * 0.9 && trong === N, toi + '/' + N); }
    { sach(5); thoang(0); const a = DIO.o(), j = OBD.ke(a).find(x => !DIO.nutO(x) && OBD.buoc(a, x) != null); S.o = { o: j, tu: S.node, c: null }; S.dd = 'hub'; const n0 = LOI.length; for (let k = 0; k < 6; k++) { S.dang = null; S.ay = null; S.bac = 3000; TH.thangQua(true); if (S.chet) break; } y('sáu tháng ngoài đường: không lỗi, vẫn ở đó, tính là ngủ ngoài', LOI.length === n0 && (S.chet || DIO.o() === j && NHA.choNC() === 'ngoai' && !S.o.gd), NHA.choNC()); }
    // sống chết theo nấc
    thoang(1); GCH.tu = true; const di1 = (n, ds, L) => { let ch = 0, k = 0, gap = 0; for (; k < L; k++) { const e = ds[k % ds.length]; sach(n); S.node = e.a; S.gch.n = 50 + k * 13; const g0 = (GCH.dem.nc_gap_thu || 0) + (GCH.dem.nc_gap_cuop || 0); GCH.chanDi(e.b); gap += (GCH.dem.nc_gap_thu || 0) + (GCH.dem.nc_gap_cuop || 0) - g0; if (S.chet) { ch++; S.chet = false; } } return [ch, gap, k]; };
    // một chuyến qua biên = 6 chặng biên liền
    { const chuyen = (n, L) => { let ch = 0; for (let k = 0; k < L; k++) { for (let h = 0; h < 6; h++) { const e = bien[(k * 5 + h) % bien.length]; sach(n); S.node = e.a; S.gch.n = 9000 + k * 100 + h * 13; GCH.chanDi(e.b); if (S.chet) { S.chet = false; ch++; break; } } } return ch; };
      const L = 60, a = chuyen(5, L), b = chuyen(12, L), g = di1(2, loi, 240); y('nấc 5 qua dải biên: chết nhiều nhưng có lượt sống', a >= L * 0.15 && a < L * 0.9, a + '/' + L); y('nấc 12 qua dải biên: bình thường', b <= L * 0.05, b + '/' + L); y('người mới đi vùng lõi: gặp chuyện vừa phải, hiếm chết', g[1] > 0 && g[1] < 240 * 0.12 && g[0] <= 3, g.join(' / ')); }
    GCH.tu = false; thoang(0); if (!U0) delete window.UI; else { UI.di = udi; if (!ui0) delete UI.ve; }
    // NPC
    { sach(); const s = NPCS.filter(p => p && !p.vo && !p.chet), e = bien.slice().sort((x, z) => GCH.haiNpc(s[0], z.a, z.b) - GCH.haiNpc(s[0], x.a, x.b))[0], yeu = s.slice().sort((x, z) => x.nac - z.nac)[0], manh = s.slice().sort((x, z) => z.nac - x.nac)[0]; y('NPC: cùng cạnh, kẻ yếu thấy nguy hơn kẻ mạnh', GCH.haiNpc(yeu, e.a, e.b) > 2 * GCH.haiNpc(manh, e.a, e.b), GCH.haiNpc(yeu, e.a, e.b).toFixed(2) + ' / ' + GCH.haiNpc(manh, e.a, e.b).toFixed(2)); }
    { sach(); GCH.dem = {}; const n0 = NPCS.filter(p => p.chet).length; sauThang(24); const d = GCH.dem, n1 = NPCS.filter(p => p.chet).length; y('NPC hai năm: có gặp chuyện, có kẻ thôi không đi, chết trên đường ít', d.npc_di > 500 && (d.npc_gap_thu || 0) + (d.npc_gap_cuop || 0) > 50 && (d.npc_chet || 0) <= 12, JSON.stringify(d) + ' chết chung ' + (n1 - n0)); }
  },
  dot42(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); const gan = (a, b, e) => Math.abs(a - b) < (e || 1e-9), CANH = DATA.ban_do.canh;
    if (!/[?&]dd=1/.test(search) || /[?&](o|dio)=0/.test(search)) { y('tắt: không có DIO', !window.DIO); const a = S.node, b = Object.keys(ADJ[a]).find(x => !DG.tac(a, x)); S.bac = 1e6; S.dang = null; const m = S.tam; S.o = { o: 5, tu: a, c: null }; di(b); y('… đi theo nút như cũ, bản lưu có S.o không hỏng', S.node === b || !!S.cong || !!S.dgCho, S.node + ' ' + m + '→' + S.tam); sauThang(2); return; }
    y('có mô đun', !!window.DIO); if (!window.DIO) return; if (window.GCH) GCH.im = true;   // gặp chuyện là việc của dot43
    const m0 = TG.chup(), P0 = DG.phi, T0 = DG.tac, R0 = window.CC && CC.chanRa, L0 = window.CC && CC.toiNut, tt0 = window.thuTrigger;
    const ve = () => TG.khoiPhuc(m0), sach = () => { ve(); QUEN.forEach(f => f()); S.dang = null; S.ay = null; S.cong = null; S.dgCho = null; S.bac = 1e6; S.tam = mx('tam_luc'); };
    const thoang = b => { DG.phi = b ? () => [] : P0; DG.tac = b ? () => null : T0; if (R0) { CC.chanRa = b ? () => false : R0; CC.toiNut = b ? () => false : L0; } window.thuTrigger = b ? () => false : tt0; };
    // giờ: mỗi cạnh, cả hai chiều, đi theo chuỗi ô bằng đúng cách cũ
    { thoang(1); const g0 = window.ddTroiGio; let g = 0; window.ddTroiGio = x => { g += x; }; const sai = [], dl = []; let n = 0;
      for (const e of CANH) for (const [a, b] of [[e.a, e.b], [e.b, e.a]]) { sach(); S.node = a; g = 0; di(b); const cu = g; const tn = S.node; S.node = a; delete S.o; g = 0; const ch = OBD.chuoi(a, b); let loi = tn === b ? '' : 'cũ không tới'; for (let k = 1; k < ch.length && !loi; k++) { S.tam = mx('tam_luc'); const r = DIO.buoc(ch[k]); if (!r.ok) loi = k + ':' + r.ly; } n++; if (loi || S.node !== b || S.o || !gan(g, cu, 1e-7)) sai.push([a, b, loi, g, cu]); }
      y('đi hết cạnh bằng ô (tự bấm từng ô) tốn đúng bằng cách cũ', n === CANH.length * 2 && !sai.length, n + ' lượt' + (sai.length ? ' sai ' + sai.length + ': ' + JSON.stringify(sai.slice(0, 4)) : ''));
      // rẽ giữa chừng: tổng = đi tự do từ đầu
      const xau = []; let m = 0; for (const e of CANH) { sach(); S.node = e.a; g = 0; const ch = OBD.chuoi(e.a, e.b), k = Math.floor(ch.length / 2); let td = 0, ok = 1; for (let z = 1; z <= k; z++) { S.tam = mx('tam_luc'); ok = ok && DIO.buoc(ch[z], [e.a, e.b]).ok; td += OBD.buoc(ch[z - 1], ch[z], HTR.toc()); } const j = OBD.ke(ch[k]).find(x => !OBD.duong(x).length && !DIO.nutO(x) && OBD.buoc(ch[k], x) != null); if (!ok || j == null) continue; m++; td += OBD.buoc(ch[k], j, HTR.toc()); S.tam = mx('tam_luc'); if (!DIO.buoc(j).ok || !gan(g, td, 1e-7) || S.o.c) xau.push([e.a, e.b, g, td]); }
      y('rẽ khỏi đường giữa chừng: tổng giờ bằng đi tự do từ đầu', m > 30 && !xau.length, m + ' cạnh' + (xau.length ? ' ' + JSON.stringify(xau.slice(0, 3)) : '')); window.ddTroiGio = g0; thoang(0); }
    // tự đi: giờ báo trước = giờ thật; mọi nơi tới được
    { thoang(1); const g0 = window.ddTroiGio; let g = 0; window.ddTroiGio = x => { g += x; }; const goc = m0.S.node, khong = [], lech = []; let mu = 0;
      for (const n of DATA.ban_do.nut) { if (n.id === goc) continue; sach(); DATA.ban_do.nut.forEach(z => { S.sm[z.id] = 3; }); S.node = goc; g = 0; DIO.dat(DIO.nut(n.id)); const p = DIO.tim(S.o_den); let k = 0; while (S.o_den != null && k++ < 400) { S.tam = mx('tam_luc'); S.dang = null; if (!DIO.nhip().ok) break; } if (S.node !== n.id || S.o) khong.push(n.id); else if (!p.mo && !gan(g, p.gio, 1e-6)) lech.push([n.id, g, p.gio]); if (p && p.mo) mu++; }
      y('biết bản đồ: mọi nơi của bản thử tới được bằng ô', !khong.length, (DATA.ban_do.nut.length - 1 - khong.length) + '/' + (DATA.ban_do.nut.length - 1) + (khong.length ? ' ' + khong.join() : ''));
      y('… giờ báo trước đúng bằng giờ tốn', !lech.length, `${mu} chuyến có đoạn chưa biết` + (lech.length ? ' lệch ' + JSON.stringify(lech.slice(0, 3)) : ''));
      // chưa biết gì: vẫn tới, không lộ địa hình
      const kt = []; let nuocSau = 0; for (const id of DATA.ban_do.nut.map(n => n.id).filter(x => x !== goc)) { sach(); g = 0; DIO.dat(DIO.nut(id)); const L = DIO.lop(), p = DIO.tim(S.o_den); if (p) { let i0 = DIO.o(); p.buoc.forEach(b => { if (b.mo && !OBD.duong(i0).length /* rời đường thì cộng phần bù */ && !gan(b.gio, OBD.xa(i0, b.o) * DIO.CF.cho / TH.CF.kmGio / HTR.toc(), 1e-9)) nuocSau++; if (L[b.o] === 0 && !b.mo && !b.canh && !OBD.duong(b.o).length) nuocSau++; i0 = b.o; }); } let k = 0; while (S.o_den != null && k++ < 600) { S.tam = mx('tam_luc'); S.dang = null; if (!DIO.nhip().ok) break; } if (S.node !== id) kt.push(id); }
      y('chưa biết bản đồ: vẫn mò tới được mọi nơi', !kt.length, kt.join()); y('… ô chưa biết chỉ tính giờ đoán chung, không lộ địa hình', nuocSau === 0, nuocSau);
      window.ddTroiGio = g0; thoang(0); }
    // vào nút chạy đúng một lần
    { thoang(1); const e = CANH.find(z => m0.S.node === z.a || m0.S.node === z.b), b = e.a === m0.S.node ? e.b : e.a; const dem = {}, tl = TL.den, nh = window.nhanRa, tk = CC.roi, sk = []; TL.den = () => { dem.tin = (dem.tin || 0) + 1; }; CC.roi = function () { dem.roi = (dem.roi || 0) + 1; return tk.apply(this, arguments); }; window.thuTrigger = k => { sk.push(k); return false; }; CC.toiNut = () => { dem.cong = (dem.cong || 0) + 1; return false; };
      sach(); DIO.dat(DIO.nut(b)); let k = 0; while (S.o_den != null && k++ < 99) { S.tam = mx('tam_luc'); if (!DIO.nhip().ok) break; }
      y('vào nút bằng ô: báo tin, cổng, rời nút, sự kiện đường, sự kiện khu đúng một lần', S.node === b && dem.tin === 1 && dem.roi === 1 && dem.cong === 1 && sk.join() === 'duong_di,vao_khu', JSON.stringify(dem) + ' ' + sk.join()); SM.cap(); y('… nút thành «đã đến», nút kề «đã biết»', S.sm[b] === 3 && Object.keys(ADJ[b]).every(x => S.sm[x] >= 2));
      dem.tin = 0; sk.length = 0; const j = OBD.ke(DIO.o()).find(x => !DIO.nutO(x) && OBD.buoc(DIO.o(), x) != null), o = DIO.o(); S.tam = mx('tam_luc'); DIO.buoc(j); const ng = DIO.ngoai(); DIO.buoc(o); y('đi ra một ô rồi quay lại: về đúng nút, không gieo sự kiện lần nữa', ng && S.node === b && !S.o && !sk.length && !dem.tin, sk.join());
      TL.den = tl; CC.roi = tk; thoang(0); }
    // ở ô hoang: khoá việc ở nơi, không gặp ai, qua tháng an toàn
    { sach(); thoang(1); const j = OBD.ke(DIO.o()).find(x => !DIO.nutO(x) && OBD.buoc(DIO.o(), x) != null), a = S.node; DIO.buoc(j); y('ra một ô: S.node giữ nút vừa rời, S.dd = hub, có cờ', DIO.ngoai() && S.node === a && S.dd === 'hub' && DIO.o() === j);
      const b0 = JSON.stringify([S.dd, S.bac, S.tam]); ddChay('nghi'); ddDi((DATA.dia_diem[a].dia_diem[0] || {}).id); y('việc ở nơi, vào địa điểm bị khoá', JSON.stringify([S.dd, S.bac, S.tam]) === b0); y('mô phỏng bị khoá, có lý do', MP.kiem('tu_luyen') === window.LOI.t('o.khoa.mo_phong')); y('sổ chỗ: không cùng nơi với ai', !G('NPCS').some(p => SC.cung(p)) && !(SC.gapNC() || []).some(([, ov]) => ov > 24));
      thoang(0); const ng0 = S.ngay; for (let k = 0; k < 6; k++) { S.bac = 5000; TH.thangQua(true); } y('sáu tháng ở ô hoang: vẫn ở đó, không ai tìm tới, không sự kiện, không sót cờ giam', DIO.o() === j && DIO.ngoai() && !S.ay && !S.dang && S.giam_den == null && !S.o.gd && S.ngay > ng0 + 150, S.ngay - ng0); }
    // hết tinh lực, lưu / nạp giữa chuyến, mô phỏng trên bản sao
    { sach(); thoang(1); const xa = DATA.ban_do.nut.filter(n => n.id !== S.node).sort((a, b) => OBD.xa(DIO.nut(b.id), DIO.o()) - OBD.xa(DIO.nut(a.id), DIO.o()))[0]; DATA.ban_do.nut.forEach(z => { S.sm[z.id] = 3; }); DIO.dat(DIO.nut(xa.id)); let r, k = 0; while ((r = DIO.nhip()).ok && k++ < 400); const th = TH.idx();
      y('hết tinh lực thì dừng tại ô, không lấn sang tháng', r.ly === 'het' && DIO.ngoai() && S.tam >= 0 && !TH.du(r.gio) && S.o_den != null, `${k} ô, còn ${S.tam.toFixed(1)}`);
      const van = () => JSON.stringify([S.node, S.dd, S.o, S.o_den, S.o_qua, S.os, S.tam]), v0 = van(); LUU.save('1'); const di2 = () => { TH.thangQua(true); let q, z = 0; while ((q = DIO.nhip()).ok && z++ < 400) S.dang = null; return van() + '#' + JSON.stringify([S.ngay, S.bac, S.hp, R.v, G('NPCS')]); }; const A = di2(); y('sang tháng rồi đi tiếp được', JSON.parse(A.split('#')[0])[2] == null || TH.idx() > th); y('nạp lại đúng ô, đúng chuyến dở', LUU.load('1') && van() === v0, v0.slice(0, 90)); QUEN.forEach(f => f()); const B = di2(); y('… đi tiếp ra y như chạy thẳng', A === B);
      LUU.load('1'); const c0 = TG.van(), c = TG.chup(); TG.batNgam(); QUEN.forEach(f => f()); sauThang(1); DIO.nhip(); const mu = S.os; TG.tatNgam(); TG.khoiPhuc(c); QUEN.forEach(f => f()); y('chạy bản sao rồi khôi phục: không lệch, bản sao không ghi sương mù', TG.van() === c0 && mu === c.S.os); y('sương mù lưu gọn (dưới 2 KB)', S.os.length < 2048, S.os.length); thoang(0); }
    // mô phỏng radio thật lúc ở nút
    { sach(); delete S.mp_ngay; const c0 = [S.node, JSON.stringify(S.o || 0), S.os || ''].join(), L0 = DIO.lop().join(''); const r = MP.chay('tu_luyen', { im: 1 }); y('mô phỏng «radio» không đổi vị trí, sương mù', !(r && r.err) && [S.node, JSON.stringify(S.o || 0), S.os || ''].join() === c0 && DIO.lop().join('') === L0, r && r.err); }
    // tắc
    { sach(); thoang(1); const e = CANH.find(z => { const c = OBD.chuoi(z.a, z.b); return c.length > 12 && c.some((x, k) => k > 1 && OBD.duong(x).length === 1 && OBD.duong(c[k - 1]).length === 1); }), ch = OBD.chuoi(e.a, e.b), id = DG.id(e.a, e.b); DATA.ban_do.nut.forEach(z => { S.sm[z.id] = 3; }); S.node = e.a; DG.tac = (a, b) => (DG.id(a, b) === id ? 'thử' : null); const rieng = ch.findIndex((x, k) => k > 1 && OBD.duong(x).length === 1 && OBD.duong(ch[k - 1]).length === 1); const p = DIO.tim(DIO.nut(e.b)); y('cạnh tắc: đường dự kiến tránh, có báo', p && p.chan.some(c => c.loai === 'tac' && DG.id(c.a, c.b) === id) && !p.buoc.some(b => b.canh && DG.id(...b.canh) === id));
      S.o = { o: ch[rieng - 1], tu: e.a, c: null }; y('… bước lên đường đang tắc không được', DIO.buoc(ch[rieng]).ly === 'tac'); S.o = { o: ch[rieng - 1], tu: e.a, c: [e.b, rieng - 1] }; y('… đã lên đường trước khi tắc thì đi nốt được (như NPC)', DIO.buoc(ch[rieng]).ok === 1); DG.tac = () => 'thử'; sach(); { const o = DIO.o(), kq = Object.keys(ADJ[S.node]).map(x => DIO.buoc(OBD.chuoi(S.node, x)[1]).ly); y('mọi cạnh tắc: không cạnh nào đi được', kq.every(x => x === 'tac') && DIO.o() === o, kq.join()); } thoang(0); }
    // trạm: một lần, đúng chỗ, nộp / lẻn / lui; né ngoài đường là lẻn
    { thoang(1); const e = CANH.find(z => { const c = OBD.chuoi(z.a, z.b); return c.length > 14 && Object.keys(ADJ[z.a]).every(x => x === z.b || OBD.chuoi(z.a, x)[1] !== c[1]); }), ch = OBD.chuoi(e.a, e.b), id = DG.id(e.a, e.b), m = ch.indexOf(DIO.tram(e.a, e.b)), k = window.SHU && SHU.chi(e.a) || 'C0-02'; const phi = () => { DG.phi = (ai, a, b) => (DG.id(a, b) === id ? [{ k, nut: a, muc: 1, goc: 10, phi: 10 }] : []); };
      const dat = () => { sach(); phi(); S.node = e.a; let n = 0, r; while (n < 99) { S.tam = mx('tam_luc'); r = DIO.buoc(ch[ch.indexOf(DIO.o()) + 1], [e.a, e.b]); if (!r.ok) break; n++; if (r.nut) break; } return [r, n]; };
      let [r, n] = dat(); y('trạm hỏi ngay trước ô giữa đường', r.ly === 'tram' && n === m - 1 && S.dgCho && S.dgCho.o === ch[m - 1], n + ' / ' + m); const b0 = S.bac; DG.lam('tra'); y('nộp phí: trừ một lần, bước tiếp vào ô trạm', S.bac === b0 - 10 && DIO.o() === ch[m] && !S.dgCho); while (DIO.ngoai() && n++ < 200) { S.tam = mx('tam_luc'); if (!DIO.buoc(ch[ch.indexOf(DIO.o()) + 1]).ok) break; } y('… tới nơi không hỏi lại', S.node === e.b && S.bac === b0 - 10 && !S.o_qua);
      dat(); DG.lam('lui'); y('thôi: vẫn ở ô trước trạm', DIO.o() === ch[m - 1] && !S.dgCho); dat(); S.bac = 0; const o1 = DIO.o(); DG.lam('lan'); y('lẻn: qua được, hoặc bị đuổi lui khi không đủ bạc', DIO.o() === ch[m] || DIO.o() === o1, DIO.o() === ch[m] ? 'qua' : 'lui');
      const x = OBD.ke(ch[m]).find(q => !OBD.duong(q).length && !DIO.nutO(q) && OBD.ke(q).some(w => OBD.xa(w, ch[m]) > OBD.o * 1.5 && !DIO.nutO(w) && OBD.buoc(w, q) != null)); if (x != null) { const w = OBD.ke(x).find(w => OBD.xa(w, ch[m]) > OBD.o * 1.5 && !DIO.nutO(w) && OBD.buoc(w, x) != null); sach(); phi(); S.node = e.a; S.o = { o: w, tu: e.a, c: null }; S.bac = 1000; const d0 = Object.assign({}, DG.dem); const q = DIO.buoc(x), lan = ['nc_lan', 'nc_lan_phat', 'nc_lan_lui'].reduce((s, z) => s + (DG.dem[z] || 0) - (d0[z] || 0), 0); y('băng ngoài đường sát trạm: tính lẻn một lần', lan === 1 && (q.ok || q.ly === 'lan_lui'), q.ly || 'qua'); } else y('ô né trạm để thử', false); thoang(0); }
    // cổng ra giữ lại một lần rồi cho đi tiếp
    { sach(); const g = CC.congNut(S.node), n = g ? S.node : DATA.ban_do.nut.map(z => z.id).find(z => CC.congNut(z)); S.node = n; const L = CC.lyDo; CC.lyDo = (x, h) => (h === 'ra' ? ['truy_na'] : []); DG.tac = () => null; const j = OBD.chuoi(n, Object.keys(ADJ[n])[0])[1]; const r = DIO.buoc(j), giu = !!S.cong && !DIO.ngoai(); CC.qua(); y('cổng ra: bị giữ, được cho qua thì bước tiếp', r.ly === 'cong' && giu && DIO.o() === j && !S.cong, r.ly); CC.lyDo = L; thoang(0); }
    // sương mù
    { sach(); thoang(1); const L = DIO.lop(), o = DIO.o(); let n = 0; const j = OBD.ke(o).find(x => !DIO.nutO(x) && OBD.buoc(o, x) != null); y('đang thấy quanh chỗ đứng, xa thì chưa biết', L[o] === 2 && L.some(v => v === 0)); let i = j; DIO.buoc(j); const p = new Set([o]); for (let k = 0; k < 12; k++) { p.add(i); S.tam = mx('tam_luc'); const x = OBD.ke(i).filter(z => !p.has(z) && !DIO.nutO(z) && OBD.buoc(i, z) != null).sort((a, b) => OBD.xa(b, o) - OBD.xa(a, o) || a - b)[0]; if (x == null || !DIO.buoc(x).ok) break; i = x; n++; } const M = DIO.lop(); y('đi xa: chỗ cũ thành «nhớ», chỗ mới «đang thấy»; không mất ô nào', n > 6 && M[o] === 1 && M[i] === 2 && [...L].every((v, k) => !v || M[k]), n); const s = S.os; QUEN.forEach(f => f()); y('đọc lại chuỗi bit ra đúng lớp cũ', DIO.lop().join('') === M.join('') && S.os === s); thoang(0); }
    // bản lưu cũ, cách đi cũ, dịch chuyển
    { sach(); thoang(1); delete S.o; delete S.os; y('bản lưu không có S.o: ô của S.node', DIO.o() === OBD.nut(S.node)); const b = Object.keys(ADJ[S.node])[0]; di(b); y('bấm nút kề như cũ: ô khớp, không còn S.o, thấy dọc đường', S.node === b && DIO.o() === OBD.nut(b) && !S.o && OBD.chuoi(m0.S.node, b).every(x => DIO.lop()[x])); const j = OBD.ke(DIO.o()).find(x => !DIO.nutO(x) && OBD.buoc(DIO.o(), x) != null); S.tam = mx('tam_luc'); DIO.buoc(j); di(m0.S.node); y('mã cũ gọi di() lúc ở ngoài: đi bằng ô tới đúng nút', S.node === m0.S.node && !DIO.ngoai()); S.tam = mx('tam_luc'); DIO.buoc(OBD.chuoi(S.node, b)[1]); S.node = 'NODE_01'; y('bị đưa đi nơi khác giữa chừng: vị trí theo nút mới', !DIO.ngoai() && DIO.o() === OBD.nut('NODE_01')); thoang(0); }
    // móc cho 4.3
    { sach(); thoang(1); const f = x => (x.gio > 0 && x.o === DIO.o() && x.tu !== x.o ? { t: 'thử' } : null); DIO.moc.push(f); const r = DIO.buoc(OBD.chuoi(S.node, Object.keys(ADJ[S.node])[0])[1]); y('móc mỗi bước: được gọi, dừng được chuyến', r.ok && r.dung === 'thử'); DIO.moc.splice(DIO.moc.indexOf(f), 1); thoang(0); }
    // nút mở trong ván
    { sach(); thoang(1); const kid = Object.keys(S.khu_an || {}).find(k => !S.khu_an[k].mo); if (kid) { moKhu(kid); const i = DIO.nut(kid); y('nút mở trong ván có ô riêng trên đất, đi tới được', i != null && DIO.nutO(i) === kid && Object.keys(ADJ[kid]).every(b => OBD.chuoi(kid, b))); S.sm[kid] = 2; for (let z = 0; z < 3 && S.node !== kid; z++) { DIO.dat(i); let k = 0; while (S.o_den != null && k++ < 600) { S.tam = mx('tam_luc'); S.dang = null; if (!DIO.nhip().ok) break; } } y('… vào được nút đó', S.node === kid, S.node); } else y('khu ẩn để thử', true, 'không có'); thoang(0); ve(); QUEN.forEach(f => f()); }
    y('không thiếu chữ', !Object.keys(window.LOI.thieu).some(k => /^o\./.test(k)), Object.keys(window.LOI.thieu).filter(k => /^o\./.test(k)).join());
  },
  // Bước 5.0 (181 §3.6, T0 tạm): một hàm chung «ai thắng» cho trận NPC tính nhanh, khớp chien.js
  dot50(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); TUH.ngo(); AY.bom(); sauThang(3); S.ay = null; S.dang = null;
    const { ATG, CHIEN, DSAN, NHO, UL, XH, KN, KT } = window, CF = ATG.CF, J = JSON.stringify, gan = (a, b, e) => Math.abs(a - b) < (e || 1e-9), song = () => NPCS.filter(p => !p.vo && !p.chet && p.kn), pt = x => Math.round(100 * x);
    const goc = TG.chup(), ve = () => { TG.khoiPhuc(goc); window.QUEN.forEach(f => f()); S.ay = null; S.dang = null; };
    const gieo = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    { const m = fs.readFileSync(path.join(__dirname, '../../demo/he/ai_thang.js'), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '').match(/Math\.random|\brnd\(|\brK\(|\bS\.\w+ *=[^=]/g); y('nguồn: không Math.random, không ghi vào S', !m, m && m.join()); }
    // tính chất của xác suất
    { const L = song().slice(0, 40), s0 = J(S).length, r0 = R.v; let sai = 0; for (let k = 0; k + 1 < L.length; k++) { const p = ATG.p(L[k], L[k + 1]), q = ATG.p(L[k + 1], L[k]); if (!gan(p + q, 1) || p !== ATG.p(L[k], L[k + 1]) || !(p >= CF.san && p <= 1 - CF.san)) sai++; } y('P(A) + P(B) = 1, gọi lại ra đúng số cũ, trong sàn trần', !sai, sai); y('thuần: không đụng S, không đụng dãy gieo', J(S).length === s0 && R.v === r0); y('gặp chính mình: 50 %', gan(ATG.p(L[0], L[0]), 0.5)); }
    const thu = o => { const p = song().find(q => q.nac >= 8 && Object.keys(q.kn).length >= 3 && !(q.bt > 0) && !q.nang) || song()[0]; return Object.assign({}, p, { tt: 'khoe', bt: 0, nang: 0, buffT: null, cm: '', pb: '', pv: {}, nhin: 0 }, o); };
    { const p = thu(), c = (a, b) => ATG.p(Object.assign({}, p, a), Object.assign({}, p, b)); const n1 = c({ nac: 9 }, { nac: 10 }), n2 = c({ nac: 7 }, { nac: 8 }), n3 = c({ nac: 8 }, { nac: 10 }); y('cùng bộ chiêu, kém một tiểu nấc: dưới 10 %; kém hơn nữa thì thấp hơn', n1 < 0.1 && n2 <= n1 && n3 <= n1, [n1, n2, n3].map(pt).join(' / '));
      y('bị thương thì yếu đi, trọng thương yếu hơn nữa', ATG.suc(thu({ bt: 3 })) < ATG.suc(thu()) && ATG.suc(thu({ bt: 6 })) < ATG.suc(thu({ bt: 3 })) && ATG.suc(thu({ nang: 2, bt: 7 })) < ATG.suc(thu({ bt: 6 })));
      y('chỉ số vĩnh viễn, đói, đan: có vào sức', ATG.suc(thu({ pv: { tan_cong: 0.05 } })) > ATG.suc(thu()) && ATG.suc(thu({ nhin: 1 })) <= ATG.suc(thu()) && ATG.suc(thu({ buffT: { den: TH.idx(), he: 0.1 } })) > ATG.suc(thu())); }
    { ve(); const p = song().find(q => q.nac >= 8 && Object.keys(q.kn).some(id => KN.get(id).loai === 'cong_phap' && q.kn[id].tang === 1 && KN.get(id).so_tang > 2)) || song().find(q => q.nac >= 8 && Object.keys(q.kn).length), s0 = ATG.suc(p), kn0 = J(p.kn); for (const id in p.kn) p.kn[id].tang = 1; const s1 = ATG.suc(p); p.kn = {}; const s2 = ATG.suc(p); p.kn = JSON.parse(kn0); y('công pháp đổi tầng, bỏ hết: tính lại ngay, trả về thì như cũ', s1 <= s0 && s2 !== s0 && ATG.suc(p) === s0, [s0, s1, s2].map(x => x.toFixed(1)).join(' / ')); }
    // khớp chien.js: mẫu nhỏ, bảng đầy đủ ở do_ai_thang.js
    { ve(); const L = song(), nh = { ngang: [0, 0, 0], hon1: [0, 0, 0], thu: [0, 0, 0] }, G0 = gieo(5); let h = 1; for (let k = 0; k < 400 && Object.values(nh).some(x => x[0] < 24); k++) { const A = L[Math.floor(G0() * L.length)], B = L[Math.floor(G0() * L.length)], loai = k % 3 === 2 ? 'thu' : A.nac === B.nac ? 'ngang' : A.nac === B.nac + 1 ? 'hon1' : null; if (!loai || A === B || nh[loai][0] >= 24) continue;
        const san = q => Object.assign({}, q, { tt: 'khoe', bt: 0, nang: 0, buffT: null, nhin: 0, pv: {} }), a = san(A), b = san(B), fa = ATG.dung(a); let w = 0; h += 100; for (let z = 0; z < 24; z++) { const fb = loai === 'thu' ? CHIEN.taDich({ lv: A.nac, loai: 'yeu_thu', kho: 'vua', ten: 'thú', seed: z }) : ATG.dung(b); w += z % 2 ? !CHIEN.danhThuan(fb, fa, { rnd: gieo(h + z), nacTa: B.nac }).win : CHIEN.danhThuan(fa, fb, { rnd: gieo(h + z), nacTa: A.nac }).win; }
        const hv = q => (window.NGHE ? Math.pow(NGHE.hsVk(q), CF.w.tan_cong) : 1), x = nh[loai]; x[0]++; x[1] += w / 24; x[2] += loai === 'thu' ? ATG.pSo(ATG.suc(a) / hv(a), ATG.sucThu(NV.boi(A.nac))) : ATG.pSo(ATG.suc(a) / hv(a), ATG.suc(b) / hv(b)); }
      for (const t in nh) { const [n, a, b] = nh[t]; y(`khớp chien.js, nhóm «${t}» (mẫu nhỏ, dung sai 12 điểm)`, n >= 12 && Math.abs(a - b) / n <= (t === 'thu' ? 0.14 : 0.12), `${n} cặp: ${pt(a / n)} % / ${pt(b / n)} %`); } }
    // nhóm, thú
    { ve(); const p = thu(), b = NV.boi(p.nac) * TUH.heNpc(p), P1 = ATG.pThu([p], b), P2 = ATG.pThu([p, p], b), P3 = ATG.pThu([p], b, b); y('thêm người, thêm lính thì dễ thắng hơn', P2 > P1 && P3 > P1, [P1, P2, P3].map(pt).join(' / ')); const g = Math.pow(2, 1 / CF.vay); y('một chọi hai ngang cơ khi mạnh hơn khoảng 1,4 lần', gan(ATG.gop([1, 1]), g) && g > 1.3 && g < 1.5 && gan(ATG.pSo(g, ATG.gop([1, 1])), 0.5), g.toFixed(2)); }
    // cân nhắc và kết quả thật cùng số
    { ve(); const d = Object.keys(DSAN.dan()).find(k => DSAN.dan()[k][0] >= 1), [n, l] = d.split('|'), q = song().filter(p => Math.abs(p.nac - DSAN.nacYt(n, l)) <= 1).slice(0, 1), L = q.length ? q : song().slice(0, 1), P = DSAN.pThang(L, DSAN.quai(DSAN.nacYt(n, l))); y('săn thú: ước lượng dùng đúng hàm lúc đánh', P === ATG.pThu(L, DSAN.quai(DSAN.nacYt(n, l))));
      const b = NV.boi(L[0].nac) * Math.exp(Math.log(ATG.suc(L[0]) / NV.boi(L[0].nac)) - CF.thu), P5 = DSAN.pThang(L, b); let w = 0; for (let k = 0; k < 300; k++) { L[0].bt = 0; if (DSAN.danh(L, b, 0, 'ca50' + k)) w++; } L[0].bt = 0; y('… đánh 300 trận ngang sức: thắng đúng P', gan(P5, 0.5, 1e-6) && Math.abs(w / 300 - 0.5) < 0.09, w + '/300'); }
    { ve(); const L = song().filter(p => !(p.bt > 0)); let A, B; for (const a of L) { B = L.find(b => b !== a && b.nac === a.nac && !UL.ro(a, b)); if (B) { A = a; break; } } y('người lạ: coi như bộ chiêu thường', A && gan(ATG.sucNghi(A, B), ATG.sucNguoi(NV.boi(UL.nac(A, B))) * ATG.hsThuong(B))); UL.ghi(A, B); y('… giao thủ rồi thì biết đúng sức', gan(ATG.sucNghi(A, B), ATG.suc(B), 1e-6)); }
    // giao tranh nhiều hiệp đi cùng P
    { const chay = dn => { let w = 0, n = 0; for (let k = 0; k < 120; k++) { ve(); S.ngay += k; const L = song().filter(p => !XH.vital(p)), X = L[k * 5 % L.length], Y = L[(k * 11 + 3) % L.length]; if (X === Y) continue;   /* mỗi trận một cặp khác: tính cách (bỏ chạy, xin tha) không được lấn sức */ ['cm', 'pb'].forEach(z => { X[z] = Y[z] = ''; }); X.kn = J(X.kn) && JSON.parse(J(X.kn)); Y.kn = JSON.parse(J(X.kn)); X.pv = {}; Y.pv = {}; X.tt = Y.tt = 'khoe'; X.nhin = Y.nhin = 0; X.bt = Y.bt = X.nang = Y.nang = 0; X.nac = 10; Y.nac = 10 - dn; const r = NHO.gt(X, Y, { loai: 'danh', node: X.node }); if (r.hoa) continue; n++; if (r.thang === X) w++; } return n ? w / n : 0; }, a = chay(0), b = chay(1), c = chay(-1); y('NHO.gt: ngang sức gần 50 %, hơn một nấc thắng phần lớn, kém một nấc thua phần lớn (bỏ chạy, xin tha làm phẳng bớt)', a > 0.25 && a < 0.75 && b > 0.75 && c < 0.2 && b > a + 0.2 && c < a - 0.2, [a, b, c].map(pt).join(' / ')); }
    // người chơi đứng ngoài
    { ve(); const a0 = ATG.p, a1 = ATG.pSo; let n = 0; ATG.p = (...a) => { n++; return a0(...a); }; ATG.pSo = (...a) => { n++; return a1(...a); }; try { S.hp = G('mx')('khi_huyet'); G('battle')('vua', 'địch thử', S.nac); G('battle')('vua', 'thú thử', S.nac, { loai: 'yeu_thu' }); } finally { ATG.p = a0; ATG.pSo = a1; } y('trận của người chơi không gọi ATG', n === 0, n); S.ay = null; const s = XH.sm(S), b = 2; y('ước lượng săn của người chơi giữ công thức cũ', gan(DSAN.pThang([S], b), Math.max(0.05, Math.min(0.95, s * s / (s * s + b * b))))); }
    { const k = ATG.tran(song()[0], song()[1], 'x', { chet: 1 }), k2 = ATG.tran(song()[0], song()[1], 'x', { chet: 1 }); y('ATG.tran: tất định theo khoá, đủ trường', J(k) === J(k2) && ['A', 'B'].includes(k.thang) && k.con > 0 && k.con <= 1 && k.chet === true, J(k)); y('thắng dễ thì còn nhiều máu hơn thắng chật vật', ATG.conMau(0.97, 0.5) > ATG.conMau(0.5, 0.5)); }
    { const L = song().slice(0, 60), t = process.hrtime.bigint(); let n = 0; for (let z = 0; z < 40; z++) for (let k = 0; k + 1 < L.length; k++) { ATG.p(L[k], L[k + 1]); n++; } const us = Number(process.hrtime.bigint() - t) / 1e3 / n; y('nhanh: dưới 0,1 ms một lần', us < 100, us.toFixed(1) + ' µs'); }
    ve(); sauThang(12); y('chạy thêm 12 tháng không lỗi', true);
  },
  dot50tat(search, i) {
    napVao(search == null ? '?dd=1&atg=0' : search, +i || 0); const { DSAN, XH } = window; y('?atg=0: không có ATG', !window.ATG);
    const p = NPCS.find(q => !q.vo && !q.chet), s = XH.sm(p), b = s * 1.2; y('săn thú về s² / (s² + b²)', Math.abs(DSAN.pThang([p], b) - s * s / (s * s + b * b)) < 1e-9 && Math.abs(DSAN.pThang([p], b, s) - 1 / (1 + 0.36)) < 1e-9); sauThang(12); y('12 tháng không lỗi', true);
  },
  // trận 3D không hình (181 Đ1): tất định, lưu nạp, nhịp khung, hai phe ngang nhau, mức máy
  tran3d() { require('./tran3d').ca(y); },
  // khuôn nội cảnh sau đổi (151 §10 câu 1)
  khuon() {
    napVao('?dd=1', 0);
    const m = id => NOI_CANH.linh_vuc[(DATA.thu_the_luc[id] || {}).linh_vuc];
    y('C1-02 là xưởng', m('C1-02') === 'xuong', m('C1-02'), 'xuong'); y('C1-12 là tiêu cục', m('C1-12') === 'tieu_cuc', m('C1-12'), 'tieu_cuc');
  },
  // Bước 4.4e0 (the_gioi/188 Đ1, Đ2, Đ2b): vật quý là món có thật, đan tu hành phải luyện, biết ai giữ rồi tranh
  dot44e0(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); sauThang(1);
    const VQ = window.VQ, DTU = window.DTU, TRQ = window.TRQ, V = DATA_HE.vat_tu_hanh;
    if (/[?&]vq=0/.test(search)) { y('tắt vật quý: không có VQ, TRQ', !VQ && !TRQ); y('… đan vẫn phải luyện', !!DTU); sauThang(3); return y('… qua tháng không lỗi', true); }
    if (/[?&]dtu=0/.test(search)) { y('tắt luyện đan: không có DTU, VQ', !DTU && !VQ); y('… vật theo thanh là nguyên liệu như cũ', TUH.CF.vat['Kim'][0][0] === V.vat['Kim'][0][0]); sauThang(3); return y('… qua tháng không lỗi', true); }
    y('có đủ mô đun', !!VQ && !!DTU && (!!TRQ || /trq=0/.test(search))); if (!VQ || !DTU) return;
    const m0 = TG.chup(), lai = n => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; if (n) datNac(n); S.bac = 1e6; S.tam = mx('tam_luc'); }, tiem = () => (TN.dd.find(d => NODE[d.n]) || {}).n, song = p => p && !p.vo && !p.chet;
    // ---- luyện đan
    { const nl = new Set(DATA_HE.nguyen_lieu.map(n => n.ten)), dan = new Set(Object.values(V.dan).map(x => x[0]).concat(V.can_cot.map(x => x.ten), V.ngo.map(x => x.ten)));
      y('mọi nguyên liệu tu hành có một đan riêng, phụ liệu có thật', Object.values(V.dan).every(x => !nl.has(x[0]) && nl.has(x[1])) && new Set(Object.values(V.dan).map(x => x[0])).size === Object.keys(V.dan).length && V.can_cot.concat(V.ngo).every(x => x.phu.length && x.phu.every(z => nl.has(z))));
      y('bảng vật theo thanh không còn nguyên liệu thô', Object.values(TUH.CF.vat).flat().every(v => !nl.has(v[0])));
      let ok = true, n = 0; for (const l in VQ.D.thu) for (const nac of [3, 7, 11, 15]) for (let j = 0; j < 12; j++) { const b = VQ.tao({ nguon: 'thu', huong: VQ.D.thu[l][j % VQ.D.thu[l].length], he: VQ.D.he_thu[l], loai: l, dai: GC.dai(nac), mau: [1, 1, 1, 1], khoa: l + nac + '/' + j }); n++; if (dan.has(b.ten) || !(nl.has(b.ten) || PB.MON[b.ten])) ok = false; } for (let j = 0; j < 80; j++) { const b = VQ.tao({ nguon: 'diem', dai: 3 + j % 3, mau: [1, 1, 1, 1], khoa: 'd' + j }); if (dan.has(b.ten)) ok = false; } y('không nguồn nào rơi thẳng viên đan', ok, n + 80);
      lai(9); const t0 = TUH.trang().ds[0]; S.tui['Đào Nhân'] = 1; y('nguyên liệu thô không dùng thẳng để phá bình cảnh', !TUH.dsVat(t0).some(x => x.it.ten === 'Đào Nhân')); }
    { lai(9); S.node = tiem(); S.dd = 'hub'; const hk = 'Hà Thủ Ô Đỏ', D = 'Dịch Cân Đan'; { const o = HTR.bk(hk) || {}; for (const k in Object.assign({}, o)) themVat(hk, -o[k], k); } themVat(hk, 1, 'tim'); const c = DTU.ct(hk).find(x => x.ten === D); y('một món thường không đủ luyện đan căn cốt', !!c && !DTU.canMon(c, 'tim') && !DTU.luyen(hk, 'tim', D, false));
      const can = window.LO && LO.so(c.chinh) > 1 ? LO.le(c.chinh, LO.CF.can[c.dai] / LO.CF.so, c.ten) : DTU.CF.can[c.dai], le = 1 / (window.LO ? LO.so(c.chinh) : 1); themVat(hk, can - 1 - le, 'tim'); y('… thiếu một món thì chưa được', !DTU.canMon(c, 'tim')); themVat(hk, le, 'tim'); y('… gom đủ số món cùng phẩm thì được', (DTU.canMon(c, 'tim') || {}).n === can, can); themVat(hk, -DTU.CF.can[3], 'tim'); S.bau = []; VQ.trao(S, { ten: hk, mau: 'tim', nguon: 'thu' }); y('… món quý thì một món là đủ', (DTU.canMon(c, 'tim') || {}).q === 1); c.phu.forEach(x => themVat(x, 1)); const cach = DTU.cach(c).find(x => x.noi); y('… ở nơi có người luyện thì nhờ được, có phí', !!cach && cach.phi > 0); let ok = 0, hong = 0; const m1 = TG.chup(); const b1 = S.bac, r = DTU.luyen(hk, 'tim', D, false); y('… luyện mất món chính, phụ liệu và phí', !(S.tui[hk] > 0) && !S.bau.some(b => b.q) && S.bac === b1 - cach.phi, [r, S.tui[hk], S.bau.filter(b => b.q).length, b1 - S.bac, cach.phi].join()); for (let j = 0; j < 40; j++) { TG.khoiPhuc(m1); S.bac = 1e6; S.dtN = j * 7; const k = DTU.luyen(hk, 'tim', D, false); if (k) { ok++; if (!((HTR.bk(D) || {}).tim > 0)) ok = -99; } else hong++; } y('… thành thì đan giữ phẩm, có lúc hỏng', ok > 25 && hong > 0, ok + '/' + hong); }
    { lai(); NPCS.forEach(q => { if (song(q) && q.nac >= 2 && q.nac < 17 && !q.thn) q.thn = { nac: q.nac, tien: Object.fromEntries(TUH.thanhNac(q.nac).map(t => [t, 85])), d: {}, moc: 0, t: 0, mg: true }; }); const p = NPCS.find(q => song(q) && TUH.ketNpc(q).length && (TUH.CF.vat[TUH.ketNpc(q)[0]] || []).some(v => TUH.gocCua(v[0]))), t0 = TUH.ketNpc(p)[0], v = TUH.CF.vat[t0].find(v => TUH.gocCua(v[0])), g = TUH.gocCua(v[0]); p.bac = 1e5; const thay = NPCS.find(q => song(q) && q !== p), nb = NGHE.bac; NGHE.bac = (q, k) => (q === thay && k === 'dan' ? 9 : 0); const dd0 = TN.dd; TN.dd = []; p.k = null; QUEN.forEach(f => f()); thay.bt = 0; thay.node = p.node; let r = 0, b0 = p.bac, t1 = thay.bac || 0; for (let j = 0; j < 6 && !(r > 0.01); j++) r = TUH.anNpc(p, g); y('NPC nhờ thầy luyện rồi mới ăn được, thầy nhận phí', r > 0.01 && p.bac < b0 && thay.bac > t1, r); NGHE.bac = () => 0; QUEN.forEach(f => f()); const a = JSON.stringify(p.thn.tien); y('… không ai luyện cho thì không có tác dụng', TUH.anNpc(p, g) === 0 && a === JSON.stringify(p.thn.tien)); NGHE.bac = nb; TN.dd = dd0; }
    // ---- vật quý
    { lai(9); y('dải 3 trở lên không mua thẳng đan căn cốt', !DP.hangThuoc().some(x => x.ten === 'Dịch Cân Đan')); S.tui[TUH.CF.ngoVat[0]] = 0; lai(9); VQ.trao(S, { ten: 'Quang Tinh Thạch', mau: 'vang', nguon: 'thu' }); const n0 = S.dgq ? S.dgq.length : 0; if (window.SH && SH.ban) { SH.ban(); y('nút bán nguyên liệu chừa món quý lại', (HTR.bk('Quang Tinh Thạch') || {}).vang === 1); } VQ.banNg('Quang Tinh Thạch', 'vang'); y('gửi đấu giá: món rời túi, vào sổ', S.dgq.length === n0 + 1 && !S.bau.some(b => b.q) && !(S.tui['Quang Tinh Thạch'] > 0)); }
    { lai(9); const k = Object.keys(S.tgx.tl).sort().find(k => VQ.khoCua(k)); S.thanh_vien = { [k]: true }; S.ch = { [k]: 1 }; VQ.khoCua(k).length = 0; VQ.vaoKho(k, { ten: 'Quang Tinh Thạch', so: 1, mau: 'tim', q: 1, nguon: 'diem' }); y('đổi ở kho: thiếu cống hiến thì không được', !VQ.doiKho(k, 0)); S.ch[k] = 100; y('… đủ thì nhận món, trừ cống hiến, kho bớt', VQ.doiKho(k, 0) && S.ch[k] === 100 - VQ.CF.diem.tim && !VQ.khoCua(k).length && S.bau.some(b => b.q)); LUU.save('1'); S.bau = []; LUU.load('1'); y('… lưu, nạp vẫn còn', S.bau.some(b => b.q && b.ten === 'Quang Tinh Thạch')); }
    // ---- tranh
    if (TRQ) {
      const cap = () => { lai(); NPCS.forEach(p => { (p.bau || []).filter(b => b.q).forEach(b => VQ.bo(p, b)); }); for (const id in S.tin_tg) if (S.tin_tg[id].loai === 'giu_quy') delete S.tin_tg[id]; const L = NPCS.filter(p => song(p) && !(p.bt > 0)).sort((a, b) => a.nac - b.nac), h = L[0], p = L[L.length - 1]; h.k = p.k = null; p.node = h.node; p.bac = 1e5; return { h, p }; }, lo0 = TRQ.CF.lo.tim;
      { const { h, p } = cap(); TRQ.CF.lo.tim = 99; VQ.trao(h, { ten: 'Hà Thủ Ô Đỏ', mau: 'tim', nguon: 'thu' }); const x = Object.values(S.tin_tg).find(x => x.loai === 'giu_quy' && x.chu === h.id); y('món sang tay thì có tin, người cùng chỗ biết', !!x && x.biet[p.id] != null && x.vat[0] === 'Hà Thủ Ô Đỏ'); const xa = NPCS.find(q => song(q) && x.biet[q.id] == null); y('… người ở nơi khác chưa biết', !!xa); TRQ.CF.lo.tim = 0; const n = Object.keys(S.tin_tg).length; VQ.trao(h, { ten: 'Hà Thủ Ô Đỏ', mau: 'tim', nguon: 'thu' }); y('… kín được thì không ai hay', Object.keys(S.tin_tg).length === n); TRQ.CF.lo.tim = lo0; }
      { const { h, p } = cap(), b = { ten: 'Hà Thủ Ô Đỏ', so: 1, mau: 'tim', q: 1, nguon: 'thu', ngay: 1 }; h.bau = [b]; const tag = w => { p.tag_w = w; p.tinh = Object.keys(w); }, diem = () => TRQ.can(p, h, b); tag({ tham: 1, ta_ac: 1, dung_cam: 1 }); p.bac = 0; const xau = diem(); tag({ chinh_truc: 1, trong_nghia: 1, nhan_tu: 1 }); p.bac = 1e5; const tot = diem(); y('kẻ tham ác không tiền thì cướp; người chính trực có tiền thì không', /cuop|ru/.test(xau.id) && !/cuop|ru/.test(tot.id), xau.id + ' / ' + tot.id); h.k = p.k = Object.keys(S.tgx.tl)[0]; tag({ tham: 1, ta_ac: 1 }); p.bac = 0; y('đồng môn không cướp nhau', !/cuop|ru/.test(diem().id)); }
      { let thang = 0, thua = 0, giu = true; for (let j = 0; j < 30; j++) { const { h, p } = cap(), b = { ten: 'Hà Thủ Ô Đỏ', so: 1, mau: 'tim', q: 1, nguon: 'thu', ngay: 1 }; h.bau = [b]; S.ngay += j * 30; const w = TRQ.cuop([p], h, b), n = NPCS.reduce((s, q) => s + (q.bau || []).filter(z => z.q && z.nguon !== undefined && z.ten === b.ten).length, 0); if (n !== 1) giu = false; if (w) { thang++; if (!(h.bt > 0)) giu = false; } else { thua++; if (!(p.bt > 0) || !h.bau.includes(b)) giu = false; } if (!((QH.cap(p, h) || {}).h > 0)) giu = false; } y('cướp: món chỉ đổi chủ, bên thua bị thương, sinh thù', giu && thang > 15, thang + '/' + thua); }
      { const { h } = cap(); datNac(9); S.node = h.node; S.bac = 1e6; TRQ.CF.lo.tim = 99; VQ.trao(h, { ten: 'Hà Thủ Ô Đỏ', mau: 'tim', nguon: 'thu' }); TRQ.CF.lo.tim = lo0; const id = Object.keys(S.tin_tg).find(k => S.tin_tg[k].loai === 'giu_quy' && S.tin_tg[k].chu === h.id); S.tin_tg[id].nc = S.ngay; y('người chơi nghe tin, đứng cùng chỗ thì có nút hỏi mua', VQ.html().includes('trq_mua')); const b0 = S.bac; y('… mua được, trả bạc thật', TRQ.muaNg(id) && S.bac < b0 && S.bau.some(b => b.q) && !(h.bau || []).some(b => b.q)); S.trqMua = [{ p: h.id, ten: 'Hà Thủ Ô Đỏ', mau: 'tim', g: 50, t: TH.idx() }]; h.bac = 1000; const b1 = S.bac; y('NPC hỏi mua: bán thì nhận bạc, món sang người đó', TRQ.banNg(0) && S.bac === b1 + 50 && !S.bau.some(b => b.q) && h.bau.some(b => b.q)); }
    }
    lai(); { const d = () => JSON.stringify(NPCS.map(p => [p.nac, p.bac | 0, (p.bau || []).filter(b => b.q).map(b => b.ten + b.mau)])); const m1 = TG.chup(); sauThang(6); const a = d(); TG.khoiPhuc(m1); QUEN.forEach(f => f()); S.dang = null; S.ay = null; sauThang(6); y('chạy lại từ cùng một chỗ ra đúng như cũ', a === d()); }
    { const l0 = LOI.length; sauThang(18); y('18 tháng không lỗi; món quý không vượt trần', LOI.length === l0 && VQ.tatCa().length <= VQ.CF.tran, VQ.tatCa().length); y('… không thiếu khoá chữ', !Object.keys(G('LOI').thieu).length, Object.keys(G('LOI').thieu).join()); }
    if (window.VQ && /dd=1/.test(search)) { const VQ = window.VQ, C = VQ.CF.doan, T0 = S.tgx.tl, m9 = TG.chup(), ks = Object.keys(T0); let k = null; for (let z = 0; z < 12 && !k; z++) { const t = TH.idx; TH.idx = () => 600 + z; ks.forEach(x => { T0[x].bac = 1e6; delete T0[x].doanXa; T0[x].quy = []; }); VQ.doan(); TH.idx = t; k = ks.find(x => T0[x].doanXa); } y('thế lực đủ người, đủ bạc thì cử đoàn đi xa, tốn bạc', !!k && T0[k].bac < 1e6, k); if (k) { const x = T0[k].doanXa, t = TH.idx; x.p = 1; TH.idx = () => x.t - 1; VQ.doan(); const som = T0[k].quy.length; TH.idx = () => x.t; VQ.doan(); TH.idx = t; y('… chưa tới tháng thì chưa về, về thì món vào kho thế lực', som === 0 && T0[k].quy.length === 1 && T0[k].quy[0].nguon === 'doan' && !T0[k].doanXa); ks.forEach(z => { T0[z].bac = 0; delete T0[z].doanXa; }); for (let z = 0; z < 12; z++) { TH.idx = () => 700 + z; VQ.doan(); } TH.idx = t; y('… hết bạc thì không cử', !ks.some(z => T0[z].doanXa)); } TG.khoiPhuc(m9); }
  },
  // Bước 4.4e (the_gioi/188 §8b, 173 §4.12): thủ lĩnh, thú vương sinh từ đàn, đi về nơi có dân; tinh anh theo tuổi; suy diễn, Sổ thú
  dot44e(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); sauThang(1);
    const KHT = window.KHT, OT = window.OT, D = window.DSAN, DAUO = window.DAUO, YTO = window.YTO, NHO = window.NHO, TL = window.TL;
    if (!/dd=1/.test(search) || /[?&](kht|yto|dauo)=0/.test(search)) { y('tắt hoặc bản đồ đầy đủ: không có KHT', !KHT); if (DAUO && OT) y('… đầu ổ theo lịch cũ', OT.O.every(o => DAUO.song(o) === !(S.dauO && S.dauO[o.nut + '|' + o.loai] && TH.idx() < S.dauO[o.nut + '|' + o.loai][1]))); sauThang(3); return y('… qua tháng không lỗi', true); }
    y('có mô đun', !!KHT); if (!KHT) return; const C = KHT.CF, m0 = TG.chup(), lai = n => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; S.o = null; if (n) datNac(n); S.bac = 1e5; S.tam = mx('tam_luc'); S.hp = mx('khi_huyet'); }, K = o => o.nut + '|' + o.loai, sua = (o, v) => { const x = KHT.so()[K(o)]; Object.keys(x).forEach(k => delete x[k]); Object.assign(x, v); return x; }, dan = (o, n) => { D.dan()[K(o)][0] = n; OT.ver++; }, chua = o => D.dan()[K(o)][0] / Math.max(1e-9, D.tiYt(o.nut, o.loai)), T = () => TH.idx(), o1 = OT.O.find(o => o.nut === 'VY-DD1'), o3 = OT.O.find(o => o.bac >= 3);
    // sinh ra
    { lai(); y('đầu ván: có ổ sẵn thủ lĩnh, có ổ chưa', OT.O.some(KHT.co) && OT.O.some(o => !KHT.co(o)), OT.O.filter(KHT.co).length + '/' + OT.O.length);
      const day = o => { dan(o, 1); const c = chua(o); dan(o, c * 1.2); }; const len = (o, f) => { let n = 0; while (!KHT.co(o) && n < 40) { f(o); KHT.motThang(o); n++; } return n; }, sach = o => { sua(o, { k: 0, s: null }); S.taT = {}; };
      sach(o1); const a = len(o1, day); y('đàn đầy thì khí thế đầy dần rồi sinh thủ lĩnh', KHT.co(o1) && a >= 3 && a <= 8, a + ' tháng'); sach(o1); const b = len(o1, o => { dan(o, 1); dan(o, chua(o) * 0.6); }); y('… đàn thưa hơn thì lâu hơn', b > a, b); sach(o1); const c = len(o1, o => { dan(o, 1); dan(o, chua(o) * 0.2); }); y('… đàn dưới 40 % thì không bao giờ', c === 40 && !KHT.co(o1));
      sach(o1); KHT.so()[K(o1)].k = 0.5; dan(o1, 1); dan(o1, chua(o1) * 0.9); D.haYt(o1.nut, o1.loai, 2); KHT.motThang(o1); const k1 = KHT.so()[K(o1)].k; sach(o1); KHT.so()[K(o1)].k = 0.5; dan(o1, 1); dan(o1, chua(o1) * 0.9 - 2); KHT.motThang(o1); y('đàn bị săn thì khí thế tăng chậm lại', k1 < KHT.so()[K(o1)].k);
      sach(o1); dan(o1, 4); S.tinhAnh = {}; S.taT = { [K(o1)]: T() - C.tienHoa }; KHT.motThang(o1); y('tinh anh sống đủ lâu thì chính nó lên thủ lĩnh, hết tinh anh đó', KHT.co(o1) && !YTO.co(o1.nut, o1.loai, 0)); sua(o1, { k: 1, s: null, h: T() - 1 }); KHT.motThang(o1); y('con sau cách con trước ít nhất ba tháng', !KHT.co(o1)); sua(o1, { k: 1, s: null, h: T() - 3 }); KHT.motThang(o1); y('… đủ ba tháng thì được', KHT.co(o1)); }
    // thú vương
    { lai(); sua(o3, { k: 0, s: T() }); const n0 = OT.nacDau(o3), t0 = OT.ten(o3); sua(o3, { k: 0, s: T() - C.vuong }); KHT.motThang(o3); y('ổ bậc 3: thủ lĩnh sống đủ lâu thì thành thú vương, mạnh hơn, có tên riêng', KHT.vuong(o3) && OT.nacDau(o3) > n0 && OT.ten(o3) === o3.vuong && t0 !== o3.vuong, n0 + ' → ' + OT.nacDau(o3)); sua(o1, { k: 0, s: T() - 99 }); KHT.motThang(o1); y('ổ bậc thấp thì không', !KHT.vuong(o1)); }
    { lai(); OT.O.forEach(o => sua(o, { k: 0, s: T() })); const q = window.DSAN.quai, sai = OT.O.filter(o => { const a = q(D.nacYt(o.nut, o.loai)), b = q(YTO.nac(o.nut, o.loai)) * YTO.CF.ta.suc, c = q(OT.nacDau(o)) * DAUO.CF.suc; KHT.so()[K(o)].v = 1; const v = o.bac >= 3 ? q(OT.nacDau(o)) * DAUO.CF.suc : 9e9; delete KHT.so()[K(o)].v; return !(b > a * 1.3 && c > b * 1.2 && v > c * 1.1); }); y('ba lớp cách nhau rõ: con thường < tinh anh < thủ lĩnh < thú vương', !sai.length, sai.map(K).join()); }
    // đi về nơi có dân
    { let toi = 0, xaDan = null; for (const o of OT.O) { lai(); sua(o, { k: 0, s: T() - C.di }); dan(o, 6); const tong = () => Object.keys(D.dan()).filter(k => k.endsWith('|' + o.loai)).reduce((a, k) => a + D.dan()[k][0], 0), t0 = tong(); let n = 0; while (KHT.so()[K(o)].den == null && n++ < 6) KHT.motThang(o); if (KHT.so()[K(o)].den != null) { toi++; if (KHT.noi(o) !== o.nut && !xaDan) xaDan = o; if (Math.abs(tong() - t0) > 1e-6) toi = -99; } } y('thủ lĩnh kéo đàn tới nơi có dân, tổng số con không đổi', toi >= 6, toi + '/' + OT.O.length);
      if (xaDan) { lai(); const o = xaDan; sua(o, { k: 0, s: T() - C.di }); dan(o, 6); const n = KHT.duong(o).slice(-1)[0], e0 = THO.muc(n); let j = 0; while (KHT.so()[K(o)].den == null && j++ < 6) KHT.motThang(o); y('… tới nơi thì dồn áp lực thú hoạn', THO.muc(n) >= e0 + C.ep); y('… lúc đó ổ trống, con đầu đàn ở nơi mới', !DAUO.song(o) && KHT.co(o) && DAUO.o(n).includes(o)); y('… có tin', Object.values(S.tin_tg).some(z => z.loai === 'thu_linh' && z.ref === K(o)));
        const z = KHT.ds().find(z => z.v === o); y('… có dấu riêng trên bản đồ, chưa thấy thì ẩn', !!z && OCH.tai1(z.o) === z && (!OCH.thay(z) || DIO.lop()[z.o] === 2) && OCH.viec(z).length === 1 && OCH.moTa(z).length > 0); datNac(19); S.hp = mx('khi_huyet'); const b0 = window.battle; window.battle = (k, ten, lv) => ({ win: true, ten }); const g0 = DAUO.CF.gapNg; DAUO.CF.gapNg = 9; S.node = n; const i = DAUO.o(n).indexOf(o), r = DAUO.sanNg(i); window.battle = b0; DAUO.CF.gapNg = g0; y('… người chơi ở đó đánh được, hạ xong thì hết', r === true && !KHT.co(o) && KHT.so()[K(o)].h === T());
        lai(); sua(o, { k: 0, s: T() - 20, at: n, den: T() - C.oDan }); KHT.motThang(o); y('… lâu không ai hạ thì về ổ', KHT.noi(o) === o.nut && KHT.co(o)); } }
    // NPC săn
    { const thu = (biet, them) => { lai(); for (const o of OT.O) sua(o, { k: 0, s: null }); sua(o1, Object.assign({ k: 0, s: T() - 3 }, them)); for (const id in S.tin_tg) if (S.tin_tg[id].loai === 'thu_linh') delete S.tin_tg[id]; const L = NPCS.filter(p => !p.vo && !p.chet).sort((a, b) => b.nac - a.nac).slice(0, 4); L.forEach(p => { p.node = o1.nut; p.bt = 0; p.sanT = null; p.chu = null; p.giam = 0; p.tag_w = { dung_cam: 1, hieu_thang: 1 }; }); if (biet) { TL.tao({ id: 'kht_x', t: 'x', node: o1.nut, nong: 0, loai: 'thu_linh', ref: K(o1) }); } DAUO.dem = {}; const g = DAUO.CF.gap; DAUO.CF.gap = 9; DAUO.thang(); DAUO.CF.gap = g; return DAUO.dem.di || 0; }; y('NPC chưa nghe tin thì không đi săn thủ lĩnh', thu(false) === 0); y('… nghe tin rồi, đủ người thì đi', thu(true) === 1); y('… hụt rồi thì nghỉ đủ tháng mới thử lại', thu(true, { ht: T() - C.lai + 1 }) === 0 && thu(true, { ht: T() - C.lai }) === 1); }
    // tinh anh nhiều con, theo tuổi
    { lai(); S.tinhAnh = {}; const so = (o, n) => { dan(o, n); return YTO.con(o.nut, o.loai).length; }; const gau = OT.O.find(o => /Hùng/.test(o.loai)); y('số tinh anh theo loài và độ đông: sói tới 3, gấu 1', so(o1, 1) === 0 && so(o1, 2) === 1 && so(o1, 2 + YTO.CF.ta.them) === 2 && so(o1, 9) === 3 && so(gau, 9) === 1); dan(o1, 9); QUEN.forEach(f => f()); const z = YTO.ds().filter(z => z.n === o1.nut && z.l === o1.loai); y('… mỗi con một ô riêng', new Set(z.map(v => v.o)).size === z.length && z.length === 3, z.length); { const m = Object.fromEntries(YTO.ds().map(v => [v.id, v.o])); YTO.boTa(o1.nut, o1.loai, 0); y('… một con chết, con khác vẫn đứng nguyên ô', YTO.ds().every(v => m[v.id] === v.o)); S.tinhAnh = {}; S.taT = {}; QUEN.forEach(f => f()); }
      if (window.VQ) { let tre = 0, gia = 0; const tr0 = VQ.trao; VQ.trao = () => true; const id0 = TH.idx; for (let j = 0; j < 400; j++) { TH.idx = () => 1000 + j; tre += VQ.tuThu('tinh_anh', [S], o1.nut, o1.loai, 5, 0).length; gia += VQ.tuThu('tinh_anh', [S], o1.nut, o1.loai, 5, 1).length; } TH.idx = id0; VQ.trao = tr0; y('con mới lên ra món quý khoảng 35 %, con già khoảng 70 %', Math.abs(tre / 400 - 0.35) < 0.08 && Math.abs(gia / 400 - 0.7) < 0.08, tre / 4 + ' / ' + gia / 4); } }
    // suy diễn
    { lai(9); S.node = o1.nut; dan(o1, 6); sua(o1, { k: 0.5, s: null }); S.taT = {}; S.och = {}; QUEN.forEach(f => f()); const g = KHT.giaSuy(), b0 = S.bac, r = KHT.suy(), z = r && r.find(v => v.l === o1.loai); y('suy diễn tốn bạc, cho biết số tinh anh và bao lâu nữa có thủ lĩnh', g > 0 && S.bac === b0 - g && !!z && z.ta === YTO.con(o1.nut, o1.loai).length && z.con > 0, z && z.con); let n = 0; while (!KHT.co(o1) && n < 30) { const m = D.tiYt(o1.nut, o1.loai); KHT.motThang(o1); n++; } y('… đúng số tháng đã báo nếu đàn giữ nguyên', z && n === z.con, n); y('… có hướng, số ô, km và đánh dấu bản đồ', !!z && z.noi.length > 0 && z.noi.every(v => v.km > 0 && v.o > 0 && v.h) && Object.keys(S.och).some(k => k.startsWith('ta:'))); const b1 = S.bac; KHT.suy(); y('… hỏi lại cùng tháng cùng ô không mất bạc', S.bac === b1); y('… ghi vào Sổ thú', KHT.so_().length > 0 && KHT.html().includes(o1.loai)); LUU.save('1'); delete S.soThu; LUU.load('1'); y('… lưu, nạp vẫn còn', !!S.soThu && Object.keys(S.soThu).length > 0); S.suyThu = null; S.bac = 0; y('… không đủ bạc thì không làm', KHT.suy() === null); }
    { lai(); delete S.kht; delete S.taT; S.dauO = { [K(o1)]: [T() - 1, T() + 9] }; y('ván lưu cũ: ổ vừa mất đầu thì chưa có thủ lĩnh', !KHT.co(o1)); const chay = () => { lai(); sauThang(8); return JSON.stringify([S.kht, S.yt, NPCS.map(p => [p.node, p.bac | 0, p.nac])]); }, a = chay(), b = chay(); y('chạy lại ra y hệt', a === b); }
    { lai(); const l0 = LOI.length; KHT.dem = {}; sauThang(30); y('30 tháng không lỗi, có sinh có hạ', LOI.length === l0 && (KHT.dem.sinh_dan || 0) + (KHT.dem.sinh_tinh_anh || 0) > 0 && (KHT.dem.ha_linh || 0) > 0, JSON.stringify(KHT.dem)); y('… không thiếu khoá chữ', !Object.keys(G('LOI').thieu).length, Object.keys(G('LOI').thieu).join()); }
  },
  // Bước 4.4f (the_gioi/188 §4): thần công cần món lõi ở ba mốc, thử thách riêng ở tầng cuối, Mảnh Thần Công
  // 4.5 (173 §4.5, §4.5b): người đi đường, việc ngoài đường, lối tắt trên bản đồ ô
  dot45(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); sauThang(1);
    const { TGO, OBD, DIO, NKH, OCH, DG, GCH, CN, TG, TH } = window;
    if (!/dd=1/.test(search) || /[?&](tgo|o|dio|och|gch)=0/.test(search)) { y('tắt: không có TGO', !TGO); sauThang(3); return y('… không ai đi tắt, không ghi sổ việc', NPCS.every(p => !p.oV && !(p.kh && p.kh.seg.some(s => s[6])))); }
    y('có mô đun', !!TGO); if (!TGO) return; sauThang(1); S.dang = null; S.ay = null; const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; S.gchCho = null; GCH.im = true; }; lai();
    const gio = g => { S.tam = mx('tam_luc') * (1 - g / 24); TH.dongBo(); S.dang = null; S.ay = null; }, chu = () => JSON.stringify(TGO.ds().map(x => [x.p.id, x.o, x.loai, x.b || x.khoa]));
    const NG = () => NPCS.filter(p => !p.vo && !p.chet && !(p.giam > S.ngay) && !(p.bt > 0) && p.chu == null && p.hv == null && p.gdinh == null && p.kh), keHoach = (p, seg) => { Object.assign(p, { bt: 0, di: null, oV: null }); delete p.lg; p.node = seg[0][1]; NKH.lap(p, S.gio); p.kh.i = 0; p.kh.seg = seg; };
    const raO = (o, tu) => { S.node = tu; S.o = { o, tu, c: null }; S.dd = 'hub'; S.npc = null; DIO.nhin([o]); };
    // vị trí theo giờ
    let ca = null; for (const g of [1, 4, 8, 12, 16, 20]) { gio(g); const L = TGO.ds(); y(`giờ ${g}: có người ngoài đường, ai đi đường cũng đúng đoạn đang chạy`, L.length > 0 && L.filter(x => x.loai === 'di').every(x => x.s[3] <= S.gio + 1e-6 && x.s[4] > S.gio - 1e-6 && x.p.node === x.a && ADJ[x.a][x.b] && (x.tat || OBD.chuoi(x.a, x.b).includes(x.o))), L.length); if (!ca && L.some(x => x.loai === 'di' && !x.tat)) ca = L.find(x => x.loai === 'di' && !x.tat); }
    y('không ai có tên trong nơi mà lại đang ở ngoài', NPCS.every(p => !TGO.viTri(p) || TGO.vang(p)));
    y('ô ngoài đường không bao giờ là ô của một nơi', TGO.ds().every(x => !OBD.nutO(x.o)));
    { lai(); const e = DATA.ban_do.canh.find(e => (OBD.chuoi(e.a, e.b) || []).length >= 7 && !DG.tac(e.a, e.b)), p = NG()[0], c = OBD.chuoi(e.a, e.b); keHoach(p, [['di_lai', e.a, e.b, 2, 10], ['nghi', e.b, e.b, 10, 24]]); const k = g => { const x = TGO.viTri(p, g); return x && c.indexOf(x.o); }, L = [2, 3, 5, 7, 9].map(k);
      y('chưa rời nơi thì chưa hiện, rồi tiến dần dọc chuỗi ô', L[0] === null && L.slice(1).every((v, j) => v > 0 && (!j || v >= L[j])) && L[4] > L[1], L.join()); y('… nửa số giờ thì ở đúng ô OBD.viTri', TGO.viTri(p, 6).o === OBD.viTri(e.a, e.b, 0.5).o); y('… quá giờ thì hết ở trên đường', !TGO.viTri(p, 10.5)); const n0 = p.node, s0 = JSON.stringify(p); TGO.ds(); TGO.viTri(p, 6); y('chỉ tính, không đổi gì của NPC', p.node === n0 && JSON.stringify(p) === s0);
      // đuổi kịp, chặn đường
      S.tam = mx('tam_luc'); S.gio = 0; keHoach(p, [['di_lai', e.b, e.a, 0, +DG.gio0(p, e.b, e.a).toFixed(2)], ['nghi', e.a, e.a, +DG.gio0(p, e.b, e.a).toFixed(2), 24]]); raO(c[1], e.a); TH.dongBo(); const d = TGO.theo(p.id); let r = null, n = 0; y('đuổi: đặt đích ở phía trước', d != null && S.o_den === d); while (S.o_den != null && n++ < 40) { r = DIO.nhip(); if (r.ly === 'tram') { (S.o_qua || (S.o_qua = {}))[S.dgCho.k] = 1; S.dgCho = null; continue; } if (!r.ok || r.dung) break; }
      y('… gặp giữa đường thì dừng', !!r && !!r.dung && TGO.gapDuoc(p) && !S.oTheo && S.o_den == null, r && (r.dung || r.ly)); y('… chữ có tên người đó', !!r && String(r.dung).includes(p.ten));
      const o1 = S.o.o; y('gặp: mở hộp thoại', TGO.gap(p.id) && S.npc === p.id); S.npcMsg = ''; window.npcAct(p.id, 'chao'); y('… chào được như ở nơi', !!S.npcMsg); const hc = p.hc, b0 = S.bac = 1e6; window.npcAct(p.id, 'qua'); y('… biếu quà được, có mất bạc', p.hc > hc && S.bac < b0); y('… xong vẫn đứng ở ô cũ, nơi vừa rời không đổi', S.o && S.o.o === o1 && S.node === e.a && S.dd === 'hub');
      { const o2 = TGO.viTri(p).o; p.hc += 60; TH.dongBo(); y('… thân hơn một bậc thì vẫn đi tiếp, không biến về nơi xuất phát', !!TGO.viTri(p) && TGO.viTri(p).o === o2); }
      const q = NG().find(q => q !== p && !TGO.gapDuoc(q)); S.npcMsg = ''; window.npcAct(q.id, 'chao'); y('người không ở đó thì không nói chuyện được', !S.npcMsg); const v = TGO.cung(p.id); y('đi cùng: đích là nơi người đó tới', v === OBD.nut(e.a)); }
    // việc ngoài đường
    { lai(); let co = 0, sai = 0, ngoai = 0, sot = 0; const thay = new Set(); for (let g = 0; g < 24; g += 1.5) { gio(g); for (const x of TGO.ds()) if (x.loai === 'viec') { co++; if (x.p.node !== x.n || !x.p.oV.v.some(v => v[0] === x.v && v[1] === x.n && v[2] === x.khoa)) sai++; if (!(x.a0 <= S.gio + 1e-6 && S.gio < x.b0)) ngoai++; if (Math.max(Math.abs(OBD.cot(x.o) - OBD.cot(OBD.nut(x.n))), Math.abs(OBD.hang(x.o) - OBD.hang(OBD.nut(x.n)))) > 6) sot++; thay.add(x.v); } } y('có người đang săn, hái ngoài đường', co > 0, co + ': ' + [...thay].join()); y('… đúng việc mô phỏng đã làm, đúng nơi, đúng khoảng giờ, gần nơi đó', !sai && !ngoai && !sot, [sai, ngoai, sot]); }
    { lai(); const o = window.OT && window.OT.O.find(o => OCH.lay('o:' + o.nut + '|' + o.loai)); if (o) { const p = NG()[0], z = OCH.lay('o:' + o.nut + '|' + o.loai); keHoach(p, [['tham_hiem', o.nut, o.nut, 2, 9], ['nghi', o.nut, o.nut, 9, 24]]); p.oV = { t: TH.idx(), v: [['yt', o.nut, o.loai, p.id]] }; const mong = window.YTO && window.YTO.oCua(o.nut, o.loai); const x = TGO.viTri(p, 5); y('tổ săn ở đúng ô của đàn', !!x && x.danh && x.o === (mong != null ? mong : z.o)); y('… trước và sau khoảng giờ đó thì không', !TGO.viTri(p, 1) && !TGO.viTri(p, 9.5));
      S.gio = 5; S.tam = mx('tam_luc') * (1 - 5 / 24); raO(x.o, o.nut); y('tới ô săn gặp đúng người', TGO.quanhDay().some(z => z.p === p) && TGO.viec(x.o).some(v => v.k === 'gap' && v.id === p.id) && TGO.viec(x.o).some(v => v.k === 'doi')); p.hc = 95; p.th = 0; S.doi = null; const m = TGO.nhapDoi(p.id); y('nhập đội săn: theo luật rủ đội có sẵn', !!m && (window.DOISAN.doiNc().includes(p) || /^"/.test(m)), m); y('… vẫn ở ô đó', !!S.o && S.o.o === x.o); { const oD = window.TN.diem.find(d => window.DOISAN.quaiO(d.n).length), id = window.DOISAN.quaiO(oD.n)[0], q = NG()[2]; keHoach(q, [['tham_hiem', oD.n, oD.n, 0, 24]]); q.oV = { t: TH.idx(), v: [['vat', oD.n, id, q.id]] }; const z = TGO.viTri(q, S.gio); raO(z.o, oD.n); datNac(18); S.tam = mx('tam_luc') * (1 - 5 / 24); S.doi = { ds: [q.id], t: TH.idx() }; const t0 = S.tam; y('trong đội thì có nút săn cùng đội', TGO.viec(z.o).some(v => v.k === 'san' && v.id === q.id)); const c = TGO.sanDoi(q.id); y('… săn được, tốn tinh lực, vẫn ở ô đó', !!c && S.tam < t0 && !!S.o && S.o.o === z.o, c); S.doi = null; }
      p.oV = null; y('không có việc thì không có dấu', !TGO.viTri(p, 5)); }
      const d = window.TN.diem.find(d => OCH.lay('tn:' + d.id)); { const p = NG()[1]; keHoach(p, [['lam_viec', d.n, d.n, 0, 24]]); p.oV = { t: TH.idx(), v: [['hai', d.n, d.id, p.id]] }; const x = TGO.viTri(p, 5); y('người hái ở đúng ô của điểm', !!x && !x.danh && x.o === OCH.lay('tn:' + d.id).o); p.oV.t--; y('việc của tháng trước thì hết hiện', !TGO.viTri(p, 5)); } }
    // lối tắt: cạnh nào người chơi rẽ tắt được thì NPC cùng nấc cũng có lối đó
    if (!OBD.dh) { lai(); y('tắt luật giờ theo địa hình (?dhn=0): không có lối tắt, NPC đi như cũ', DATA.ban_do.canh.every(e => TGO.tat(e.a, e.b, 9) === null && DG.gio(NG()[0], e.a, e.b) === DG.gio0(NG()[0], e.a, e.b))); }
    else { lai(); const co = []; for (const n of [2, 9, 18]) for (const e of DATA.ban_do.canh) { const T = TGO.tat(e.a, e.b, n); if (!T) continue; co.push([T, n, e]); } y('có lối tắt: Hạo Nhạc – Thạch Hành mọi nấc, nấc cao thêm cặp khác', [2, 9, 18].every(n => co.some(x => x[1] === n && x[0].o[0] === OBD.nut('NODE_04') || x[1] === n && x[0].o.at(-1) === OBD.nut('NODE_04'))) && co.filter(x => x[1] === 18).length >= 2, co.map(x => x[1] + ':' + NODE[x[2].a].ten + '–' + NODE[x[2].b].ten).join('; '));
      y('… nhanh hơn đường ít nhất 2 %, đi ngược cùng giờ, không qua nơi khác', co.every(([T, n, e]) => T.t < T.duong * (1 - TGO.CF.tatIt) + 1e-9 && Math.abs(TGO.tat(e.b, e.a, n).t - T.t) < 1e-9 && T.o.slice(1, -1).every(o => !OBD.nutO(o))));
      const N2 = new Set(DATA.ban_do.nut.map(n => OBD.nut(n.id))), hut = []; for (const n of [2, 9, 18]) { const ai = { nac: n, chuan: 1 }, G = OBD.bangGio(ai), DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1], v = OBD.toc(ai); for (const e of DATA.ban_do.canh) { const s = OBD.nut(e.a), d = OBD.nut(e.b), tran = OBD.gio(e.a, e.b, ai) * v; const g = new Map([[s, 0]]); let H = [s]; while (H.length) { const M = new Set(); for (const u of H) for (let h = 0; h < 8; h++) { const q = G[u * 8 + h]; if (q === Infinity) continue; const w = u + DX[h] + DY[h] * OBD.w; if (w !== d && N2.has(w)) continue; const x = g.get(u) + q; if (x < tran && !(g.get(w) <= x + 1e-12)) { g.set(w, x); M.add(w); } } H = [...M]; } const T = TGO.tat(e.a, e.b, n), toi = g.get(d) || tran; if (toi < tran * (1 - TGO.CF.tatIt) && !(T && Math.abs(T.t - toi) < 1e-6)) hut.push(n + ':' + e.a + '|' + e.b); } } y('không còn cạnh nào người chơi rẽ tắt được mà NPC không', !hut.length, hut.join());
      const [T, n, e] = co.find(x => x[1] === 9), p = NG().find(q => q.nac >= 6) || NG()[0]; p.nac = n; const c0 = CN.xet, hoi = []; CN.xet = function (a, h, c) { hoi.push([h, c]); return c0.apply(this, arguments); }; const chon = TGO.tatCua(p, e.a, e.b); CN.xet = c0; y('NPC cân nhắc qua CN: giờ đỡ được ↔ nguy thêm', hoi.some(h => h[0] === 'di_tat' && h[1].can > 0)); const r0 = T.r; T.r = [0.0001, 0]; const nhe = TGO.can(p, e.a, e.b, T).diem; T.r = [5, 5]; const nang = TGO.can(p, e.a, e.b, T).diem; T.r = r0; y('… lối an toàn thì đi, lối quá nguy thì thôi', nhe > 0 && nang < 0, [nhe, nang]);
      T.r = [0, 0]; y('… chọn thì giờ đi là giờ của lối tắt', DG.gio(p, e.a, e.b) < DG.gio0(p, e.a, e.b) && Math.abs(DG.gio(p, e.a, e.b) - TGO.gioTat(T, p)) < 1e-9); keHoach(p, [['di_lai', e.a, e.b, 0, 10, null, 1], ['nghi', e.b, e.b, 10, 24]]); const x = TGO.viTri(p, 5); y('… hiện trên ô của lối tắt', !!x && x.tat && T.o.includes(x.o)); y('… lúc áp thì đi đúng lối đã chọn', TGO.dangTat(p, e.a, e.b) === T); p.kh.seg[0].length = 5; y('… chọn đường thì đi đường', TGO.dangTat(p, e.a, e.b) === null); T.r = r0; }
    // thú lan, thú hoạn
    { lai(); const Y = window.DSAN.dan(), k = Object.keys(Y).find(k => Y[k][0] >= 1), l = k.split('|')[1], n = Object.keys(ADJ[k.split('|')[0]]).find(v => !Y[v + '|' + l]); const n0 = TGO.dauThu().length; Y[n + '|' + l] = [3, k.split('|')[0]]; if (window.OT) window.OT.ver++; const L = TGO.dauThu().filter(x => x.n === n && x.l === l); y('đàn lan tới đâu thì có dấu chân quanh đó', L.length >= 1 && TGO.dauThu().length > n0, L.length); Y[n + '|' + l][0] = 0; if (window.OT) window.OT.ver++; y('… hết đàn thì hết dấu', !TGO.dauThu().some(x => x.n === n && x.l === l)); NPCS.forEach(p => { if (/^(son_tac|hai_tac)$/.test(p.tp)) p.giam = 0; }); TG.khoiPhuc(TG.chup()); const phi = NPCS.filter(p => !p.chet && !p.vo && /^(son_tac|hai_tac)$/.test(p.tp)), du = (k, v) => phi.filter(p => (k === 'node' ? p.nha || p.node : p[k]) === v).length >= TGO.CF.trai; y('sơn trại là nơi thật có thổ phỉ', DATA.ban_do.nut.some(n => TGO.trai(n.id)) && DATA.ban_do.nut.every(n => TGO.trai(n.id) === du('node', n.id)) && du('nha', 'NODE_07')); }
    // lưu, nạp, chạy ngầm, chạy lại
    lai(); gio(7); { const a = chu(); LUU.save('1'); LUU.load('1'); y('lưu rồi nạp: mọi người ở đúng ô cũ', chu() === a, JSON.parse(a).length); gio(7); y('… nhích đồng hồ cũng vậy', chu() === a); TG.khoiPhuc(TG.chup()); QUEN.forEach(f => f()); y('chụp, khôi phục cũng vậy', chu() === a); }
    { const l0 = LOI.length, chay = () => { lai(); GCH.im = false; sauThang(5); gio(9); return chu() + JSON.stringify(NPCS.map(p => [p.node, p.bac | 0, p.nac])); }, a = chay(); lai(); const ds0 = TGO.ds; for (let z = 0; z < 24; z += 4) { gio(z); TGO.ds(); TGO.dauThu(); } y('năm tháng chạy lại ra y hệt, xem bản đồ hay không cũng vậy', a === chay()); y('không lỗi, không thiếu khoá chữ', LOI.length === l0 && !Object.keys(G('LOI').thieu).length, Object.keys(G('LOI').thieu).join()); y('có người thật sự đi qua đường, có đếm', TGO.dem.qua_duong > 0, JSON.stringify(TGO.dem)); }
  },
  mau189(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); sauThang(1);
    const { KN, MB, BCP, NHQ, BT1, TG } = window, T = () => window.TH.idx(), NP = () => G('NPCS').filter(p => p && !p.vo && !p.chet && p.kn);
    if (/[?&]mb=0/.test(search)) { y('tắt: không có MB', !MB); sauThang(3); return y('… qua tháng không lỗi, không ai có màu bản', !NP().some(p => Object.values(p.kn).some(r => r.m != null))); }
    y('có mô đun', !!MB); if (!MB) return; const m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; };
    const KS = Object.values(KN.BY).filter(k => k.kich_hoat !== false), cp = KS.find(k => k.loai === 'cong_phap' && k.pham === 'trung' && (k.so_tang || 1) >= 4 && !k.gioi && Object.keys(k.chi_so_bi_dong || {}).length), than = KS.find(k => k.pham === 'than');
    // màu của bản
    S.kn = { [cp.id]: { tang: 2, td: 0 }, [than.id]: { tang: 1, td: 0, m: 0 } };
    y('ván cũ thiếu màu: người chơi là tím, uy lực như trước', MB.cua(S, cp.id) === 2 && MB.hs(S, cp.id) === 1); y('thần công luôn là bản đỏ', MB.cua(S, than.id) === 4 && MB.cho(S.node, than) === 4 && MB.thuVien('x', than) === 4 && MB.duyen(than, 1) === 4);
    y('chưa học thì không có màu, hệ số 1', MB.cua(S, 'khong_co') === null && MB.hs(S, 'khong_co') === 1);
    { const d = MB.CF.hs; y('bản đỏ hơn bản trắng 20–25 %', d[4] / d[0] >= 1.2 && d[4] / d[0] <= 1.25, d[4] / d[0]); y('mỗi bậc màu đều hơn bậc dưới: uy lực, giá, số món', [d, MB.CF.gia, MB.CF.mon].every(a => a.every((v, j) => !j || v > a[j - 1]))); }
    { const dem = {}; NP().forEach(p => Object.keys(p.kn).forEach(id => { const c = MB.cua(p, id); dem[c] = (dem[c] || 0) + 1; })); y('NPC có đủ năm màu', [0, 1, 2, 3, 4].every(c => dem[c] > 0), dem); }
    // uy lực
    { const bd = c => { S.kn[cp.id].m = c; return Object.values(KN.congTho()).reduce((a, v) => a + v, 0); }; S.kn_van = [cp.id]; datNac(Math.max(S.nac, KN.nacTang(cp, 2))); S.kn = { [cp.id]: { tang: 2, td: 0 } }; const a = bd(0), b = bd(4); y('bị động của người chơi theo màu', a > 0 && Math.abs(b / a - MB.CF.hs[4] / MB.CF.hs[0]) < 1e-6, [a, b]); }
    { const vk = KS.find(k => k.loai === 'vo_ki' && k.pham === 'ha' && (k.nac_bat_dau || 1) <= 2 && !k.gioi); datNac(9); const mh = c => { S.kn = { [vk.id]: { tang: 1, td: 0, m: c } }; S.kn_van = [vk.id]; S.kn_uu = []; const x = window.CHIEN.taNguoiChoi().ky.find(x => x.id === vk.id); return x && x.mh; }; y('chiêu của người chơi trong trận theo màu', mh(0) === MB.CF.hs[0] && mh(4) === MB.CF.hs[4], [mh(0), mh(4)]); }
    { const p = NP().find(p => Object.keys(p.kn).length > 1 && p.nac >= 5); const so = c => { Object.keys(p.kn).forEach(id => { p.kn[id].m = c; }); return window.ATG ? window.ATG.hsBo(p) : c; }; const a = so(0), b = so(4); y('NPC bản đỏ mạnh hơn bản trắng khi tính ai thắng', b > a, [a, b]); }
    lai();
    // số món ngộ
    { S.kn = { [cp.id]: { tang: 2, td: 99 } }; const so = c => { S.kn[cp.id].m = c; return BCP.dsMon(cp, S).map(m => m.so); }, a = so(0), t = so(2), b = so(4), goc = BCP.dsMon(cp).map(m => m.so); y('bản tím tốn món ngộ như cũ, trắng ít hơn hoặc bằng, đỏ nhiều hơn', t.every((v, j) => v === goc[j] && a[j] <= v && (window.LO ? LO.dem(BCP.dsMon(cp)[j].ten, a[j]) : a[j]) >= 1 && b[j] > v), [a, t, b]); }
    // học: màu theo nguồn, giữ qua lúc lĩnh hội
    lai(); { S.kn = {}; S.kn_hoc = {}; S.kn_van = []; datNac(18); if (S.cs) for (const c in S.cs) S.cs[c] = 1e6; for (const c in S.tc || {}) S.tc[c] = 100; S.hap = { muc: null, kn: {} }; MB.voi(3, () => KN.hoc(cp.id, 'thử', true)); const o = S.kn_hoc[cp.id]; y('đang lĩnh hội đã ghi màu', !!o && o.m === 3, o); if (o) { o.td = o.can; window.HT.chuDong(1); y('lĩnh hội xong giữ màu', !!S.kn[cp.id] && S.kn[cp.id].m === 3, S.kn[cp.id]); } }
    // mua ở chợ rồi đổi bản
    lai(); { window.UI && (window.UI.st.cpc = {}); const pb = KS.filter(k => k.nguon === 'pho_bien' && k.pham !== 'than'), k = pb.find(k => MB.cho(S.node, k) >= 2); y('chợ có bản từ tím', !!k); const g = c => pb.filter(x => MB.cho(S.node, x) === c)[0];
      y('giá theo màu', !!g(0) && KN.giaNoi(g(0)) < KN.gia(g(0)) && KN.giaNoi(k) >= KN.gia(k)); S.kn = { [k.id]: { tang: 3, td: 40, m: 0 } }; S.kn_hoc = {}; S.bac = 1e7; const m = MB.hang(k), b0 = S.bac; y('ngăn Bí tịch có nút đổi bản', MB.nut(k).includes('data-mb')); const ch = KN.chanMua(); if (!ch) { const gia = MB.giaBu(KN.gia(k), m, 0), ok = MB.mua(k.id), s = S.kn[k.id]; y('đổi bản: lên màu, giữ tầng và tiến độ, chỉ trả phần chênh', ok && s.m === m && s.tang === 3 && s.td === 40 && b0 - S.bac === gia && gia < KN.giaNoi(k), [ok, s, b0 - S.bac, gia]); y('đổi rồi thì hết nút, không đổi xuống', MB.nut(k) === '' && !MB.mua(k.id)); S.kn[k.id].m = 0; S.bac = 0; y('hết bạc thì không đổi', !MB.mua(k.id) && S.kn[k.id].m === 0); } else y('nơi thử không bán: ' + ch, false); }
    { const k = KS.find(k => k.nguon === 'pho_bien'), T0 = window.TH.idx, a = []; for (let z = 0; z < 24; z++) { window.TH.idx = () => 600 + z; a.push(MB.cho(S.node, k)); } window.TH.idx = T0; y('bản ở chợ giữ đủ sáu tháng', [0, 6, 12, 18].every(z => a.slice(z, z + 6).every(v => v === a[z])), a.join('')); }
    // tàng thư của môn: trả bằng cống hiến theo màu bản
    lai(); { const tl = Object.keys(S.tgx.tl).find(x => KS.some(k => k.the_luc === x && MB.thuVien(x, k) >= 3 && k.pham !== 'than')), k = KS.find(k => k.the_luc === tl && MB.thuVien(tl, k) >= 3 && k.pham !== 'than'), t0 = BT1.tlNoi; BT1.tlNoi = () => tl; S.ch = Object.assign({}, S.ch, { [tl]: 1e6 }); S.kn = { [k.id]: { tang: 2, td: 0, m: 0 } }; const b0 = S.bac; y('đổi bản ở tàng thư bằng cống hiến, không mất bạc', MB.nut(k).includes('cống hiến') && MB.mua(k.id) && S.kn[k.id].m === MB.thuVien(tl, k) && S.ch[tl] < 1e6 && S.bac === b0, [k.ten, S.ch[tl]]); BT1.tlNoi = t0; y('giá sách trong tàng thư theo màu bản', BT1.giaTl(k, tl) > KN.gia(k)); }
    // thầy
    lai(); { const p = NP().find(p => KN.laThay(p) && Object.keys(p.kn).some(id => !(KN.get(id).do_kin || KN.get(id).ban_mon) && KN.get(id).pham !== 'than')) || NP()[0], id = Object.keys(p.kn).find(id => !(KN.get(id).do_kin || KN.get(id).ban_mon) && KN.get(id).pham !== 'than') || Object.keys(p.kn)[0]; p.node = S.node; p.kn[id].m = 4; S.kn = { [id]: { tang: 1, td: 0, m: 1 } }; S.kn_hoc = {}; const td0 = window.thaiDo; window.thaiDo = global.thaiDo = () => 'nghi_ky'; KN.chiGiao(p); y('thầy chưa thân thì không cho chép', S.kn[id].m === 1); window.thaiDo = global.thaiDo = () => 'tin_can'; const s = KN.chiGiao(p); window.thaiDo = global.thaiDo = td0; y('thầy thân có bản tốt hơn thì cho chép, giữ tầng', S.kn[id].m === 4 && S.kn[id].tang === 1, s); }
    // NPC
    lai(); { const p = NP().find(p => p.k && !(p.bt > 0)), k = KS.find(k => k.nguon === 'pho_bien' && k.pham === 'ha' && !k.gioi); let ds = 0; const x0 = window.CN.xet; window.CN.xet = function (a, h, c) { return h === 'mb_nang' ? { diem: c.suc >= 0 && c.so > 0 ? 1 : -1 } : x0.apply(this, arguments); }; for (let z = 0; z < 60 && !ds; z++) { p.kn = { [k.id]: { tang: 2, td: 5, m: 0 } }; p.bac = 1e6; p.diemCH = 0; const t0 = window.TH.idx; window.TH.idx = () => 600 + z; const b = p.bac; MB.thang(); window.TH.idx = t0; if (p.kn[k.id].m > 0) ds = b - p.bac; } y('NPC dư tiền tự đổi bản tốt hơn, có trả tiền, giữ tầng', ds > 0 && p.kn[k.id].tang === 2, ds);
      window.CN.xet = x0; { const q = NP().find(q => q.nac >= 5 && q.nac <= 9); let i2 = Object.keys(q.kn).find(i => KN.get(i).pham !== 'than' && (q.kn[i].m = 0, MB.themSuc(q, i, 4) > 0)); y('đổi bản làm NPC mạnh thêm vài %, tính xong trả lại màu cũ', !!i2 && MB.themSuc(q, i2, 4) < 25 && q.kn[i2].m === 0, i2 && MB.themSuc(q, i2, 4)); const d = so => window.CN.xet(q, 'mb_nang', { suc: 10, so, khoa: 'z' }).diem; y('NPC cân nhắc: rẻ thì đổi, quá đắt thì thôi', d(1) > 0 && d(1e6) < 0, [d(1), d(1e6)]); }
      let doi = 0; for (let z = 0; z < 60; z++) { p.kn = { [k.id]: { tang: 2, td: 5, m: 0 } }; p.bac = 0; p.diemCH = 0; const t0 = window.TH.idx; window.TH.idx = () => 600 + z; if (!window.NHO || !NHO.thayCua(p)) MB.thang(); window.TH.idx = t0; if (p.kn[k.id].m > 0) doi++; } y('… hết tiền thì không', !doi, doi); }
    // lưu, chạy lại
    lai(); { const chuKy = () => JSON.stringify(NP().map(p => [p.id, p.node, Math.round(p.bac), Object.keys(p.kn).map(id => id + p.kn[id].tang + MB.cua(p, id))])); sauThang(6); const a = chuKy(); lai(); sauThang(6); const b = chuKy(); y('sáu tháng chạy lại ra y hệt', a === b); y('có NPC mang màu ghi thật', NP().some(p => Object.values(p.kn).some(r => r.m != null))); }
  },
  dot44f(search, i) {
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); sauThang(1);
    const BCP = window.BCP, VQ = window.VQ, TCO = window.TCO, KN = window.KN, GC = window.GC, TC = window.DATA_HE.ky_nang.filter(k => k.pham === 'than').map(k => KN.get(k.id));
    if (/[?&](tco|vq|bcp)=0/.test(search)) { y('tắt: không có TCO', !TCO); if (BCP) { y('… thần công theo luật chung, có món ngộ', !BCP.loi(TC[0], 4) && BCP.loai(TC[0], 13) === 'tam_canh' && BCP.dsMon(TC[0]).length > 0); } sauThang(3); return y('… qua tháng không lỗi', true); }
    y('có mô đun, đủ 16 thần công', !!TCO && TC.length === 16, TC.length); if (!TCO) return; const m0 = TG.chup(), lai = n => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; datNac(n || 18); S.kn = {}; }, MAU3 = ['tim', 'vang', 'do'], cuoi = k => BCP.moc(k)[2];
    const dat = (k, tang, bc) => { S.kn = { [k.id]: Object.assign({ tang, td: 99 }, bc ? { bc: Object.assign({ t: tang + 1, d0: 1 }, bc) } : {}) }; S.kn_tu = k.id; return S.kn[k.id]; }, xoa = ten => ['trang', 'xanh', 'tim', 'vang', 'do'].forEach(m => { const c = (window.HTR.bk(ten) || {})[m] || 0; if (c > 0) themVat(ten, -c, m); });
    // mỗi môn ba mốc đều có món lõi
    { const thieu = []; TC.forEach(k => BCP.moc(k).forEach((m, j) => { const l = BCP.loi(k, m); if (!l || l.dai !== 3 + j || l.mau !== MAU3[j] || !TCO.dsTen(l).filter(x => x !== TCO.MANH).length || TCO.dsTen(l).some(x => x !== TCO.MANH && VQ.daiMon(x) !== 3 + j)) thieu.push(k.id + '/' + m); })); y('16 môn, ba mốc: đều có món lõi đúng dải 3, 4, 5, phẩm tím, vàng, đỏ', !thieu.length, thieu.join()); y('… môn binh khí dùng hàng vô hệ, môn lai thêm hệ phụ, môn khác đúng hệ mình', TC.every(k => { const h = TCO.he(k); return k.loai !== 'vo_ki' ? h.join() === (k.nguyen_to || 'vo') : h.includes('vo') && h.length === (k.lai ? 2 : 1); })); y('… mốc giữa không có Mảnh, tầng cuối có', TC.every(k => !BCP.loi(k, 4).manh && !BCP.loi(k, 8).manh && BCP.loi(k, cuoi(k)).manh)); }
    // công pháp thường
    { const cuc = window.DATA_HE.ky_nang.filter(k => k.pham === 'cuc').map(k => KN.get(k.id)), thg = window.DATA_HE.ky_nang.filter(k => ['ha', 'trung', 'thuong'].includes(k.pham)).map(k => KN.get(k.id)); y('viên mãn phẩm cực cần món lõi dải 4 từ tím, tiểu thành thì không', cuc.length > 0 && cuc.every(k => { const L = BCP.moc(k), z = BCP.loi(k, L[L.length - 1]); return !L.length || (z && z.dai === 4 && z.mau === 'tim' && !z.manh && (L.length < 2 || !BCP.loi(k, L[0]))); }), cuc.length); y('… phẩm thượng trở xuống giữ như cũ', thg.every(k => BCP.moc(k).every(m => !BCP.loi(k, m)))); }
    // món hợp
    { const k = KN.get('TC-13'), l = BCP.loi(k, 4), h = (t, m) => TCO.hop(l, t, m); y('món đúng hệ đủ phẩm thì hợp; sai hệ, vô hệ, thiếu phẩm thì không; dải cao hơn vẫn được', h('Hỏa Tinh Thạch', 'tim') && !h('Hỏa Tinh Thạch', 'xanh') && !h('Thủy Tinh Thạch', 'do') && !h('Huyền Thiết', 'do') && h('Hỏa Tinh Phách', 'do') && !h(TCO.MANH, 'do')); }
    // người chơi
    { lai(); const k = KN.get('TC-13'), s = dat(k, 3, { cd: 1, m: 1, n: 999 }); let r = BCP.xet(S, k.id); y('đủ hai đường khác mà thiếu món lõi thì vẫn chưa qua', r.so >= 2 && !r.du && !KN.duTang(k, 4, S), r.so); BCP.len(S, k.id); y('… đứng yên ở tầng cũ', s.tang === 3); S.tui = S.tui || {}; VQ.trao(S, { ten: 'Hỏa Tinh Thạch', mau: 'xanh', nguon: 'thu' }, { im: 1 }); y('… món lam không dùng được', BCP.dungMon(k.id, 'Hỏa Tinh Thạch|xanh') === false && s.tang === 3); VQ.trao(S, { ten: 'Hỏa Tinh Thạch', mau: 'tim', nguon: 'thu' }, { im: 1 }); const c0 = window.HTR.bk('Hỏa Tinh Thạch').tim, h = BCP.html(k.id); y('… ngăn Kĩ năng ghi món lõi, có nút dùng', h.includes('Hỏa Tinh Thạch|tim') && !h.includes('Hỏa Tinh Thạch|xanh')); y('… dùng món tím thì qua, mất đúng một món', BCP.dungMon(k.id, 'Hỏa Tinh Thạch|tim') === true && s.tang === 4 && (window.HTR.bk('Hỏa Tinh Thạch').tim || 0) === c0 - 1 && (window.HTR.bk('Hỏa Tinh Thạch').xanh || 0) >= 1); y('… chưa tới mốc thì không dùng được', (dat(k, 1), VQ.trao(S, { ten: 'Hỏa Tinh Thạch', mau: 'tim', nguon: 'thu' }, { im: 1 }), BCP.dungMon(k.id, 'Hỏa Tinh Thạch|tim') === false)); y('… thế lực không đổi món ngộ thường cho mốc này', !window.TNGO || (dat(k, 3), window.TNGO.doiNg(k.id) === false)); }
    // tầng cuối: cả ba đường, Mảnh
    { lai(); const k = KN.get('TC-13'), n = cuoi(k), s = dat(k, n - 1, { cd: 1 }); VQ.trao(S, { ten: TCO.MANH, mau: 'do', nguon: 'co_duyen' }, { im: 1 }); y('Mảnh Thần Công dùng được ở tầng cuối, mọi hệ', BCP.dungMon(k.id, TCO.MANH + '|do') === true && s.bc.tn === 1); y('… vẫn chưa qua vì còn thử thách riêng', s.tang === n - 1 && !BCP.xet(S, k.id).du); y('Mảnh có giá của dải 5', VQ.daiMon(TCO.MANH) === 5); xoa(TCO.MANH);
      const L = (nac, o) => Object.assign({ nac, bk: ['kiem'], nguoi: true, st: false }, o), ghi = e => { const b = s.bc; return BCP.ttGhi(S, k, b, e); }, nut = Object.keys(NODE).find(z => TCO.hopNoi(TCO.phan(k)[0], z)), xa = Object.keys(NODE).find(z => !TCO.hopNoi(TCO.phan(k)[0], z)); y('luyện sai nơi thì không tính ngày', !!nut && !ghi({ nut: xa, ng: 30 })); ghi({ nut, ng: 30 }); ghi({ nut, ng: 30 }); y('… đủ 60 ngày đúng nơi, chưa đủ trận sinh tử thì chưa xong', s.bc.tt[0] === 60 && !BCP.ttDu(k, s.bc)); ghi({ L: L(18, { st: true }) }); ghi({ L: L(18, { st: false }) }); y('… trận thường không tính', s.bc.tt[1] === 1); ghi({ L: L(18, { st: true }) }); const cs0 = S.cs; if (S.cs) S.cs = Object.fromEntries(Object.keys(S.cs).map(z => [z, 1e6])); y('… đủ cả thì xong, qua tầng cuối (không xét chỉ số nhân vật)', BCP.ttDu(k, s.bc) && BCP.len(S, k.id) && s.tang === n); S.cs = cs0; y('… không còn mốc nào', !BCP.xet(S, k.id)); }
    // 16 thử thách đều làm được
    { lai(); const kho = []; TC.forEach(k => TCO.phan(k).forEach(x => { if (x.l === 'noi') { if (!Object.keys(NODE).some(n => n !== '__chet__' && TCO.hopNoi(x, n))) kho.push(k.id + ' nơi'); if (x.noi.some(c => !window.CO.TU[c])) kho.push(k.id + ' cờ lạ'); } if (x.l === 'bk' && !window.DATA_HE.ky_nang.some(z => z.loai === 'vo_ki' && z.binh_khi === x.bk)) kho.push(k.id + ' binh khí'); if (x.l === 'thu' && !Object.values(BCP.THU).some(z => z.d >= 4) && !(window.OT && window.OT.O.some(o => GC.dai(window.OT.nacDau(o)) >= 4))) kho.push(k.id + ' thú'); })); if (!/dd=1/.test(search)) y('bản đầy đủ: mọi thử thách đều có nơi, thú, đối thủ', !kho.length, kho.join()); else y('bản thử: số thử thách thiếu nơi hoặc thú (chỉ ghi lại)', true, kho.join() || 'không thiếu');
      const lam = []; TC.forEach(k => { const s = dat(k, cuoi(k) - 1, {}); let n = 0; while (!BCP.ttDu(k, s.bc) && n++ < 60) { TCO.phan(k).forEach(x => BCP.ttGhi(S, k, s.bc, x.l === 'noi' ? { nut: Object.keys(NODE).find(z => TCO.hopNoi(x, z)), ng: 30 } : x.l === 'thu' ? { thu: 4 } : { L: { nac: 19, bk: [x.bk], nguoi: true, st: true } })); } if (!BCP.ttDu(k, s.bc) && !kho.some(z => z.startsWith(k.id))) lam.push(k.id); if (!BCP.html(k.id).includes('Thử thách riêng')) lam.push(k.id + ' chữ'); }); y('… làm đủ các phần thì mọi môn đều xong, có chữ mô tả', !lam.length, lam.join()); }
    // NPC
    { lai(); const p = NPCS.filter(q => !q.vo && !q.chet && q.kn).sort((a, b) => b.nac - a.nac)[0], k = KN.get('TC-13'); p.nac = 12; p.kn = { [k.id]: { tang: 3, td: 99, bc: { t: 4, d0: 1, cd: 1, m: 1, n: 999 } } }; p.bau = []; const b = { ten: 'Hỏa Tinh Thạch', so: 1, mau: 'tim', q: 1, nguon: 'thu', ngay: 0 }, x = VQ.loi(p, b); y('NPC kẹt mốc thấy món lõi đúng hệ có giá, món sai hệ thì không', !!x && x.pt > 0 && VQ.dang(p, b) > 0 && !VQ.loi(p, { ten: 'Thủy Tinh Thạch', mau: 'do', q: 1 }), x && x.pt); y('… giữ lại hơn bán', VQ.can(p, b).id === 'vq_giu', VQ.can(p, b).id); p.kn[k.id].tang = 2; delete p.kn[k.id].bc; y('… chưa tới mốc thì để dành', VQ.sau(p, b) > 0 && !VQ.loi(p, b)); p.kn[k.id] = { tang: 3, td: 99, bc: { t: 4, d0: 1, cd: 1, m: 1, n: 999 } }; p.bt = 0; BCP.thang(); y('… chưa có món thì vẫn kẹt', p.kn[k.id].tang === 3); p.bau = [b]; BCP.thang(); y('… có món thì tự dùng, qua mốc, món mất', p.kn[k.id].tang === 4 && !p.bau.length); }
    if (window.TNGO) { lai(); const k = KN.get('TC-15'), x = TCO.phan(k)[0], xa = Object.keys(NODE).find(n => n !== '__chet__' && !TCO.hopNoi(x, n) && Object.keys(ADJ[n] || {}).some(v => TCO.hopNoi(x, v))), p = NPCS.filter(q => !q.vo && !q.chet && q.kn && !q.gdinh)[0]; if (xa) { Object.assign(p, { node: xa, nac: 17, bt: 0, bau: [], ngoT: null }); p.kn = { [k.id]: { tang: cuoi(k) - 1, td: 99, bc: { t: cuoi(k), d0: 1, cd: 1, tn: 1 } } }; const o = window.TNGO.ket(p), nho = { nut: Object.keys(NODE).filter(n => n !== '__chet__'), dan: {}, thu: {}, song: [], daThu: () => [] }; nho.nut.forEach(n => { nho.dan[n] = []; }); const r = window.TNGO.cach(p, o, nho).filter(z => z.hd === 'ngo_noi'); y('NPC kẹt thử thách thì cân nhắc đi tới nơi luyện hợp', o.length === 1 && r.length > 0 && r.every(z => TCO.hopNoi(x, z.den)), r.length); } }
    if (window.CD && CD.quy) { lai(); const e = [...G('TOAN_ID').values()].find(z => z.loai === 'khong_lap_lai' && CD.quy(z)); y('… có cơ duyên lớn trong dữ liệu', !!e, e && e.ten); if (e) { const n0 = (S.bau || []).filter(b => b.q).length, d0 = VQ.dem.ra.bi_canh || 0, g = TCO.CF.manh; TCO.CF.manh = 1; S.dang = { id: e.id, step: e.buoc[e.buoc.length - 1].id, qh_gan: [], log: [] }; window.finish(true); TCO.CF.manh = g; y('người chơi xong cơ duyên lớn được món quý, có thể được Mảnh', (VQ.dem.ra.bi_canh || 0) === d0 + 1 && (S.tui[TCO.MANH] || 0) > 0 && (S.bau || []).filter(b => b.q).length > n0); } }
    { lai(); const p = NPCS.find(q => !q.vo && !q.chet), g = TCO.CF.manh; TCO.CF.manh = 1; const n0 = (p.bau || []).length; TCO.raManh(p, 'x'); TCO.CF.manh = 0; TCO.raManh(p, 'x'); TCO.CF.manh = g; y('cơ duyên lớn có thể ra Mảnh', p.bau.length === n0 + 1 && p.bau[n0].ten === TCO.MANH); const m = JSON.stringify(p.bau); LUU.save('1'); LUU.load('1'); y('… lưu, nạp vẫn còn', JSON.stringify(NPCS[p.id].bau) === m); }
    { lai(); const l0 = LOI.length; sauThang(12); y('12 tháng không lỗi, không thiếu khoá chữ', LOI.length === l0 && !Object.keys(G('LOI').thieu).length, Object.keys(G('LOI').thieu).join()); const chay = () => { lai(); sauThang(4); return JSON.stringify([NPCS.map(p => [p.node, p.bac | 0, p.nac, p.bau]), S.dgq]); }, a = chay(), b = chay(); y('chạy lại ra y hệt', a === b); }
  },
  va44h(search, i) {
    // 4.4h: ba lỗi vá. (1) đọc tầng quan hệ không ghi p.tq = 0; (2) NPC dùng được vật ở thanh «Mạch», «Nội khí», «Rèn gân»…; (3) «nơi hợp kình» so theo từ trọn
    search = search == null ? '?dd=1' : search; napVao(search, +i || 0); sauThang(1);
    const { TQ, TUH, KN, BCP, TG, LUU, CO } = window, m0 = TG.chup(), lai = () => { TG.khoiPhuc(m0); QUEN.forEach(f => f()); S.dang = null; S.ay = null; };
    const NP = () => G('NPCS').filter(p => p && !p.vo && !p.chet);
    // ---- 1. tầng quan hệ ----
    { const p = NP().find(p => p.tq == null && !p.qhR && !(p.k && S.thanh_vien && S.thanh_vien[p.k])); p.hc = 0; const t = TQ.tq(p); y('đọc tầng của người lạ: 0, không ghi vào NPC', t === 0 && !('tq' in p), JSON.stringify([t, p.tq])); }
    lai(); { NP().slice(0, 40).forEach(p => TQ.html(p)); sauThang(12); const xau = G('NPCS').filter(p => p && p.tq !== undefined && ![0, 1, 2, 3, 4].includes(p.tq)); y('xem hộp thoại rồi qua 12 tháng: tầng luôn là 0–4', !xau.length, xau.map(p => p.id + ':' + p.tq).slice(0, 5).join()); const nan = []; G('NPCS').forEach(p => p && Object.entries(p).forEach(([k, v]) => { if (typeof v === 'number' && Number.isNaN(v)) nan.push(p.id + '.' + k); })); y('… không NPC nào có trường số NaN', !nan.length, nan.slice(0, 8).join()); }
    // ---- 2. vật theo thanh của NPC ----
    lai(); if (TUH) {
      const NHOM = { 'Nội khí': 'Thức hải', 'Dẫn khí': 'Thức hải', 'Mạch': 'mach', 'Đoán cốt': 'mach', 'Nhâm Đốc': 'mach', 'Rèn gân': 'Tinh luyện', 'Rèn da': 'Tinh luyện', 'Tâm cảnh': 'dinh', 'Thần trí': 'dinh' };
      const loi = [], xong = [];
      for (const [nac, t] of [[5, 'Nội khí'], [6, 'Dẫn khí'], [8, 'Mạch'], [10, 'Đoán cốt'], [11, 'Nhâm Đốc'], [13, 'Rèn gân'], [14, 'Rèn da']]) {
        const p = NP().find(x => x.nac === nac) || NP()[0]; p.nac = nac; const tien = {}; TUH.thanhNac(nac).forEach(z => { tien[z] = z === t ? 0 : 100; }); p.thn = { nac, tien, d: {}, moc: 0, t: window.TH.idx(), mg: true }; tien[t] = TUH.bcNpc(p, t);
        const mon = TUH.CF.vat[NHOM[t]][0][0], ket = TUH.ketNpc(p), x0 = tien[t], gia = TUH.giaNpc(p, mon), l0 = window.DTU && window.DTU.luyenNpc; if (l0) window.DTU.luyenNpc = () => 'ok'; const nap = TUH.anNpc(p, mon); if (l0) window.DTU.luyenNpc = l0;
        if (x0 >= 100) continue;   // tư chất đủ, thanh không kẹt được
        (ket.includes(t) && nap > 0 && p.thn.tien[t] > x0 && gia > 0 ? xong : loi).push(`${t} nấc ${nac}: ${mon} nạp ${nap}, thanh ${x0} → ${p.thn.tien[t]}, giá ${gia}`);
      }
      y('NPC kẹt ở thanh gộp khoá vật dùng được đúng món (thanh tăng, món có giá)', !loi.length && xong.length >= 6, loi.join(' | ') || xong.length + ' thanh');
    }
    // ---- 3. nơi hợp kình ----
    lai(); {
      const cho = []; for (const n in G('DATA').dia_diem) if (G('NODE')[n]) for (const d of G('DATA').dia_diem[n].dia_diem || []) cho.push([n, d.id]);
      const kinh0 = KN.kinh, so = {}, ds = {}; try { for (const k of ['cuong', 'nhu', 'am', 'duong']) { KN.kinh = () => k; const l = cho.filter(([n, id]) => KN.hopNoi({}, id, n)); so[k] = l.length; ds[k] = new Set(l.map(x => x[1])); } } finally { KN.kinh = kinh0; }
      y('kình nào cũng còn nhiều nơi hợp', Object.values(so).every(v => v >= 30 && v < cho.length / 2), so);
      y('kình âm không còn hợp chợ, quán trọ, võ quán (mảnh «u» của «u_coc»)', ['phuong_thi', 'quan_tro', 'vo_quan', 'dt:hoang_cung'].every(id => !ds.am.has(id)));
      y('không khớp mảnh chữ: «mo» trong «mon», «bao» trong «tran_bao_cac», «lo» trong «loi_thoat»', !ds.cuong.has('son_mon') && !ds.cuong.has('tran_bao_cac') && !ds.duong.has('dt:loi_thoat_bi_mat') && !ds.nhu.has('dt:doanh_bien_phong'));
      y('chỗ đúng nghĩa vẫn hợp: lò đúc, hầm mỏ, miếu, ruộng thuốc, hang sói', ds.duong.has('dt:lo_duc_chinh') && ds.duong.has('mieu') && ds.cuong.has('dt:dia_pha_mo') && ds.nhu.has('ruong_vuon') && ds.am.has('o_thu'), [...ds.cuong].length);
      if (BCP && BCP.hopNoi) { const n = Object.keys(G('NODE')).find(z => { const d = CO.dia(z); return !d.mo && !d.nui && !d.hang; }); y('bình cảnh «luyện ở nơi hợp» hệ thổ: «mo» không khớp «môn»', !!n && !BCP.hopNoi({ nguyen_to: 'tho' }, n, 'dt:mac_mon_truong') && !BCP.hopNoi({ nguyen_to: 'tho' }, n, 'son_mon') && BCP.hopNoi({ nguyen_to: 'tho' }, n, 'dt:dia_pha_mo'), n); }
    }
  },
};
try { if (!CA[ten]) throw new Error('không có ca ' + ten); CA[ten](...thamSo); } catch (e) { LOI.push('NÉM: ' + String(e && e.stack || e).slice(0, 500)); }
process.stdout.write(JSON.stringify({ ca: [ten, ...thamSo].join(' '), dat: !LOI.length && Y.every(x => x.dat), y: Y, loi: LOI }) + '\n');
process.exit(0);
