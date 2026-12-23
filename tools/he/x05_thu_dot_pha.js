// x05 — thử khung mở khoá (MK), luật học/vận, tân thủ trưởng thôn, đột phá thật (DP) bằng sandbox giả S/hàm. Chạy: node tools/he/x05_thu_dot_pha.js (từ D:\Code\Game)
const vm = require('vm'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const sb = { console, Math }; sb.window = sb; vm.createContext(sb);
let seed = 777; sb.rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const nhatKy = []; sb.log = (t, c) => nhatKy.push(`[${c || ''}] ${t}`); sb.render = () => {}; sb.mod = () => 1;
sb.mx = k => sb.NV.max(k); sb.ddTroiGio = h => { sb.S.gio = (sb.S.gio || 0) + h; }; sb.DATA = { gia_base: [0, 100, 400, 1600, 6400, 25600] };
sb.dai = n => n <= 4 ? 1 : n <= 7 ? 2 : n <= 11 ? 3 : n <= 15 ? 4 : 5;
sb.themVat = (t, n) => { sb.S.tui[t] = (sb.S.tui[t] || 0) + (n || 1); if (sb.S.tui[t] <= 0) delete sb.S.tui[t]; };
sb.NPCS = []; sb.NODE = {};
sb.S = { nac: 3, node: 'N1', dd: 'vo_quan_01', ngay: 1, gio: 0, bac: 1000, kn: {}, kn_van: [], kn_thay: {}, tc: { thuy: 40, hoa: 50, kiem: 30, quyen: 20 }, pv: {}, tl: 0, tam: 0, hp: 0, nc: 0, khi_van: 50, thuong: [], buff: [], tag: [], tui: {}, dang: null, vai: '' };
// hàm/đối tượng demo.js giả
const dd = id => ({ id }); let dia = 'vo_quan_01';
sb.ddK = d => d.id; sb.ddRe = (d, re) => re.test(d.id); sb.ddKhu = () => ({ dia_diem: [dd(dia), dd('thac_nuoc_01'), dd('cho_chinh')] });
sb.DD_ACT = [{ k: 'luyen', run: () => { } }, { k: 'tap', run: () => { } }, { k: 'hoc', run: () => { } }, { k: 'viec', run: () => { } }, { k: 'tin', run: () => { } }];
sb.battle = (kho, ten, lv) => ({ win: true, lv });
['data_he.js', 'he/xuat_than.js', 'he/canh_gioi.js', 'he/nv.js', 'he/ky_nang.js', 'he/thuong.js', 'he/chien.js', 'he/mo_khoa.js', 'he/dot_pha.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, 'demo', f), 'utf8'), sb, { filename: f }));
const { MK, KN, DP } = sb, S = sb.S, p = s => console.log(s);
const datNac = n => { S.nac = n; S.kn = {}; S.kn_van = []; S.thuong = []; S.dang = null; S.dp = null; sb.NV.dam(); };
const tom = c => `vo_ki ${c.o.vo_ki}, ngoai_cong ${c.o.ngoai_cong}, cong_phap ${c.o.cong_phap}, tam_phap ${c.o.tam_phap}, ngoai_vat ${c.ngoai_vat}, noi_luc ${c.noi_luc}`;

p('== MK.cur() ==');
[3, 5, 8].forEach(n => { datNac(n); p(`nấc ${n} (đại ${KN.daiNac(n)}): ${tom(MK.cur())}\n   mở ở đại này: ${MK.cur().mo_ta.join('; ')}`); });

p('\n== Lý do không học ==');
const ly = (id, n) => { datNac(n); const k = KN.get(id); p(`${id} @nấc ${n}: ${k ? JSON.stringify(KN.lyDoKhongHoc(k)) : 'KHÔNG CÓ'} (nhóm ${k ? MK.nhom(k) : '-'})`); };
ly('cp_hoa_1', 3); ly('tp_vo_the_chat_1', 1); ly('tp_vo_the_chat_1', 3); ly('tp_hoa_tang_cuong_1', 3); ly('tp_hoa_tang_cuong_1', 4); ly('tp_hoa_tang_cuong_1', 5); ly('tp_vo_phuc_hoi_1', 4);

p('\n== KN.tanThu ở nấc 3 ==');
datNac(3); KN.tanThu('nha_truong_thon').forEach(k => p(`  ${k.id} · ${k.ten} · ${k.loai}${k.binh_khi ? ' · ' + k.binh_khi : ''} · ${k.pham} · nấc ${k.nac_bat_dau} · học được: ${KN.lyDoKhongHoc(k).length ? KN.lyDoKhongHoc(k) : 'có'}`));

p('\n== Ô vận (nấc 3: ngoại công 3, công pháp 0) ==');
datNac(3); const ngoai = ['tp_vo_the_chat_1', 'tp_vo_phong_ngu_1'];
ngoai.forEach(id => { S.kn[id] = { tang: 1, td: 0 }; p(`van ${id}: ${KN.van(id, true)}`); }); S.kn['cp_hoa_1'] = { tang: 1, td: 0 }; p(`van cp_hoa_1 (công pháp, ô 0): ${KN.van('cp_hoa_1', true)}; nhật ký cuối: ${nhatKy[nhatKy.length - 1]}`);

p('\n== DP nấc 3 → 4 ==');
datNac(3);
const ch = (td, dan) => { S.dp.td = td; return `td ${td}: dk.hanh_vi="${DP.dk().hanh_vi}", noi_chon=${JSON.stringify(DP.dk().noi_chon)}, ho_tro=${JSON.stringify(DP.dk().vat_pham_ho_tro)}\n   chan=${JSON.stringify(DP.chan())}\n   tiLe(không đan)=${DP.tiLe([]).toFixed(3)}, ở nơi khớp=${(dia = 'vo_quan_01', S.dd = 'vo_quan_01', DP.tiLe([]).toFixed(3))}, khác nơi=${(S.dd = 'cho_chinh', DP.tiLe([]).toFixed(3))}`; };
p(ch(0)); p(ch(100));
const ho = DP.dk().vat_pham_ho_tro.map(id => sb.DATA_HE.vat_pham_tien_trinh.find(x => x.id === id).ten); ho.forEach(t => S.tui[t] = 1); S.dd = 'cho_chinh';
p(`   có đan ${ho.join(' + ')}: tiLe(1 món)=${DP.tiLe([ho[0]]).toFixed(3)}, tiLe(2 món)=${DP.tiLe(ho).toFixed(3)}; biet=3: ${(S.dp.biet = 3, DP.tiLe([]).toFixed(3))}`);
S.tui = {}; S.dp.biet = 0;

p('\n== 20 lần tu luyện (nấc 3, nấc kế 4, noi_chon vo_quan/thac_nuoc) ==');
datNac(3); S.dd = 'vo_quan_01'; const luyen = sb.DD_ACT.find(a => a.k === 'luyen'); for (let i = 0; i < 20; i++) luyen.run(dd('vo_quan_01'));
p(`  tại nơi khớp (vo_quan): td = ${S.dp.td.toFixed(1)}, hv=${JSON.stringify(S.dp.hv)}`);
datNac(3); for (let i = 0; i < 20; i++) luyen.run(dd('cho_chinh')); p(`  tại nơi khác: td = ${S.dp.td.toFixed(1)}`);
datNac(3); sb.battle = sb.battle; sb.window.battle('vua', 'x', 5); p(`  thắng trận địch nấc 5: td = ${S.dp.td.toFixed(1)}`);

p('\n== Thử đột phá ==');
datNac(3); S.dp.td = 100; S.dd = 'vo_quan_01'; S.hp = 1; nhatKy.length = 0; const kq = DP.thu([]); p(`  thành=${kq}, nấc=${S.nac}, td=${S.dp.td}, giờ=${S.gio}`); nhatKy.slice(-3).forEach(x => p('  ' + x));
datNac(4); S.dp.td = 100; seed = 1; let t = 0, b = 0; for (let i = 0; i < 100; i++) { datNac(4); S.kn['tp_vo_phuc_hoi_1'] = { tang: 1, td: 0 }; S.dp.td = 100; DP.thu([]) ? t++ : b++; } p(`  100 lần nấc 4→5 (không đan, không nơi): thành ${t}, bại ${b}`);
datNac(4); S.dp.td = 100; nhatKy.length = 0; p(`  nấc kế 5, chưa có tâm pháp: chan=${JSON.stringify(DP.chan())}`);
datNac(4); S.kn['tp_vo_phuc_hoi_1'] = { tang: 1, td: 0 }; S.dp.td = 100; p(`  có tâm pháp: chan=${JSON.stringify(DP.chan())}`);
