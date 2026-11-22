"""t190: một lần — (1) sự kiện C2 kích hoạt khi VÀO địa điểm gán (dd_vao), bước sự kiện đưa người chơi tới địa điểm (dd);
(2) hành động tại địa điểm (doc 65). Chạy lại an toàn."""
P = r'D:\Code\Game\demo\demo.js'
s = open(P, encoding='utf8').read()
if 'ddChay' in s:
    print('đã vá'); raise SystemExit

# ---- 1. eligible: sự kiện gắn địa điểm ----
old = "  if (kich === 'vao_khu' && kh !== 'vao_khu') return false;\n  if (kich !== 'vao_khu' && kh !== kich) return false;"
new = ("  if (ev.dd_vao) { if (kich !== 'vao_dia_diem' || S.dd !== ev.dd_vao) return false; }\n"
       "  else { if (kich === 'vao_dia_diem') return false;\n    if (kich === 'vao_khu' && kh !== 'vao_khu') return false;\n    if (kich !== 'vao_khu' && kh !== kich) return false; }")
assert old in s; s = s.replace(old, new, 1)
# trigger khi vào địa điểm
old = "S.dd = id; ddTroiGio(h); render();"
assert old in s; s = s.replace(old, "S.dd = id; ddTroiGio(h); if (!S.dang) thuTrigger('vao_dia_diem'); render();", 1)
# bước sự kiện
old = "h += `<div class=\"story\">${s.mo_ta}</div>`; if (s.npc)"
assert old in s
s = s.replace(old, "ddTheoBuoc(s); h += `<div class=\"story\">${s.mo_ta}</div>`; if (s.dd) h += ddChip(s.dd); if (s.npc)", 1)

# ---- 2. hành động ----
JS = r'''
// ---------- Sự kiện gắn địa điểm + hành động tại địa điểm (65) ----------
function ddTheoBuoc(s) { if (!s || !s.dd || S.dd === s.dd) return; if (ddKhu().dia_diem.some(d => d.id === s.dd)) { S.dd = s.dd; log('Bước sự kiện đưa bạn tới ' + ddTen(s.dd) + '.', 'm'); } }
const ddTen = id => { const d = ddKhu().dia_diem.find(x => x.id === id); return d ? d.ten : id; };
const ddChip = id => `<p class="m">📍 ${ddTen(id)}</p>`;
const ddK = d => d.id.replace(/^dt:/, '').replace(/^c2_[^_]+_/, '');
const ddTL = d => d.the_luc || (d.npc && d.npc.the_luc) || NODE[S.node].the_luc[0] || null;
const ddCdK = (k, d) => `dd:${k}:${S.node}:${d.id}`;
const ddHP = () => S.hp >= 0.5 * mx('khi_huyet');
const ddRe = (d, re) => re.test(ddK(d));
function ddLoot(nhom, ghi) { const dd = dai(S.nac); const nm = nlName(nhom, dd); themVat(nm, 1 + (rnd() < 0.4 ? 1 : 0)); log(`${ghi}: nhận ${nm}.`, 'g'); }
function ddTranThu(kho, ten) { if (!ddHP()) { log('Khí huyết dưới 50%: không nên liều (hãy chữa thương hoặc nghỉ).', 'b'); return null; } const r = battle(kho, ten); S.hp = Math.round(S.hp); return r; }
const DD_ACT = [
  { k: 'chua', ok: d => ddRe(d, /^(y_quan|y_duong|vu_y|duoc_vuong|duoc_duong|vu_y_duong|vu_y_vien|thu_y)/), label: 'Chữa thương', tip: 'Y quán: bị thương 1h, trọng thương 4h; mất bạc', gio: 0.5, run: () => yQuan() },
  { k: 'nghi', ok: d => ddRe(d, /quan_tro/), label: 'Nghỉ 1 ngày', tip: 'Hồi sức, có thể gặp cơ duyên', gio: 0, run: () => nghi(1) },
  { k: 'mua', ok: d => ddRe(d, /(phuong_thi|duoc_cac|hac_thi|^cho_|kho_chien_loi|^kho$|kho_khoang|tien_trang|kho_van_bao)/), label: 'Mua Thuốc cầm máu', tip: 'Hàng cơ bản của nơi bán', gio: 0.25,
    run: () => { const c = Math.round(DATA.gia_base[dai(S.nac)] * 0.01) + 5; if (S.bac < c) return log('Không đủ bạc.', 'b'); S.bac -= c; themVat('Thuốc cầm máu', 1); log(`Mua Thuốc cầm máu (${c} bạc).`, 'g'); } },
  { k: 'tin', ok: d => ddRe(d, /(quay_tin|mat_tham_quay|mieu_hoang|tham_tu_vien|luu_tru_kho|bang_hac_nhiem|cung_duong)/), label: 'Mua tin', tip: 'Trả bạc lấy tin: lộ một nơi kín hoặc tin về người trong khu', gio: 0.5, cd: true,
    run: d => { const c = quaGia() * 2; if (S.bac < c) return log(`Mua tin cần ${c} bạc.`, 'b'); S.bac -= c;
      const an = ddKhu().dia_diem.filter(x => x.hien === 'an' && !S.dd_lo[ddKey(x)]);
      if (an.length) { const x = an[Math.floor(rnd() * an.length)]; S.dd_lo[ddKey(x)] = true; log(`Tin mua được (${c} bạc): có nơi kín tên ${x.ten}.`, 'a'); }
      else { const p = pick(NPCS.filter(p => !p.vo && p.node === S.node)); log(`Tin mua được (${c} bạc): ${p ? p.ten + ' (' + p.cv + ')' : 'không có gì mới'}.`, 'a'); if (p) S.tin.unshift(`Ở đây: ${p.ten} (${p.cv}) đáng để ý.`); } } },
  { k: 'hoc', ok: d => d.vai === 'giao_hoc' || ddRe(d, /(truyen_cong|bat_nha|tang_kinh|kiem_duong|mac_mon_truong|truong_lao_truong)/), label: 'Nghe giảng / học (2 giờ)', tip: 'Cộng nhẹ một chỉ số vĩnh viễn (trần 5%), mỗi ngày một lần', gio: 2, cd: true,
    run: () => { const st = pick(['tan_cong', 'phong_ngu', 'toc_do', 'hoi_tam', 'thuc_hai']); ap({ loai: 'tang_vinh_vien', chi_so: st, ti_le: 0.003 }, null); } },
  { k: 'luyen', ok: d => d.nhom === 'tu' && ddRe(d, /(noi_tu_luyen|kiem_trung|hoa_son|ham_bang|da_lang|cu_nham|tinh_xa|dat_ma)/), label: 'Tu luyện (3 giờ)', tip: 'Hồi nội công/tâm lực; có thể cảm ngộ; nơi nguy hiểm có thể thương thân', gio: 3, cd: true,
    run: d => { const nguy = /(hoa_son|ham_bang)/.test(ddK(d)); S.nc = Math.min(mx('noi_cong'), S.nc + Math.round(mx('noi_cong') * 0.3)); S.tam = Math.min(mx('tam_luc'), S.tam + Math.round(mx('tam_luc') * 0.3));
      if (nguy && rnd() < 0.25) { S.hp = Math.max(1, S.hp - Math.round(mx('khi_huyet') * 0.12)); log('Tu luyện nơi hiểm: bị phản phệ, mất 12% khí huyết.', 'b'); }
      if (rnd() < 0.2) { ap({ loai: 'buff', chi_so: 'noi_cong', ti_le: 0.05, ngay: 3 }, null); log('Cảm ngộ: nội công +5% trong 3 ngày.', 'a'); } else log('Tu luyện: hồi nội công và tâm lực.', 'g'); } },
  { k: 'dau', ok: d => (d.nhom === 'tu' || d.nhom === 'tl') && ddRe(d, /(dien_vo|luan_kiem|la_han|dat_ma|bai_tap|vo_duong|vo_quan|vo_si_doanh|tien_phong_doanh|ho_son|ky_ma|ky_binh_doanh|thanh_tuong)/), label: 'Đấu tập / thách đấu (1 giờ)', tip: 'Cần khí huyết trên 50%; thắng được cống hiến và hảo cảm', gio: 1, cd: true,
    run: d => { const r = ddTranThu(rnd() < 0.5 ? 'de' : 'vua', 'đối thủ luyện tập'); if (!r) return; const k = ddTL(d); if (r.win && k) { const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; q.hc += 1; if (S.thanh_vien[k]) S.ch[k] = (S.ch[k] || 0) + 2; log('Thắng đấu tập: hảo cảm +1' + (S.thanh_vien[k] ? ', cống hiến +2' : '') + '.', 'g'); } } },
  { k: 'viec', ok: d => ddRe(d, /(nhiem_vu_duong|diem_nhiem_vu|nha_mon|noi_cac|bo_dau_dai_sanh|thuong_lo_phu|hoi_dong|sanh_chinh|bang_hac_nhiem|nha_truong_thon|tu_truong_hoi|thuong_phap|khuyet_mon_quan|doanh_bien_phong)/), label: 'Làm việc vặt (4 giờ)', tip: 'Nhận một nhiệm vụ nhỏ: bạc, hảo cảm, cống hiến nếu là thành viên; mỗi ngày một lần', gio: 4, cd: true,
    run: d => { const v = Math.round(DATA.gia_base[dai(S.nac)] * 0.04); S.bac += v; const k = ddTL(d); if (k) { const q = S.qh[k] = S.qh[k] || { hc: 0, th: 0 }; q.hc += 1; if (S.thanh_vien[k]) S.ch[k] = (S.ch[k] || 0) + 3; } log(`Làm xong việc vặt: +${v} bạc${k ? ', hảo cảm +1' + (S.thanh_vien[k] ? ', cống hiến +3' : '') : ''}.`, 'g'); } },
  { k: 'phat', ok: d => ddRe(d, /(chap_phap|giam_vien|gioi_luat|chap_phap_su)/), label: 'Nộp phạt xin giảm thù hận', tip: 'Trả bạc để giảm thù hận với thế lực này', gio: 1,
    run: d => { const k = ddTL(d); const q = k && S.qh[k]; if (!q || q.th <= 0) return log('Không có tội nào cần nộp phạt ở đây.', 'm'); const c = quaGia() * 3; if (S.bac < c) return log(`Nộp phạt cần ${c} bạc.`, 'b'); S.bac -= c; q.th = Math.max(0, q.th - 8); log(`Nộp phạt ${c} bạc: thù hận với ${FACT(k)} còn ${q.th}.`, 'g'); } },
  { k: 'gia_nhap', ok: d => { const k = ddTL(d); return k && !S.thanh_vien[k] && DATA.thu_the_luc[k] && (d.id.startsWith('vp:') || ddRe(d, /(tri_khach|ngoai_vu|cung_duong)/)); }, label: d => `Xin gia nhập ${FACT(ddTL(d))}`, tip: 'Cần thù hận thấp và có hảo cảm hoặc người quen giới thiệu', gio: 1,
    run: d => { const k = ddTL(d); const q = S.qh[k] || { hc: 0, th: 0 }; if (q.th >= 10) return log('Họ không nhận người đang có thù với mình.', 'b'); if (!(q.hc >= 2 || ddQuen())) return log('Chưa ai tin bạn: cần hảo cảm với thế lực hoặc một người quen giới thiệu.', 'b'); if (S.nac < 3) return log('Cảnh giới còn thấp (cần nấc 3+).', 'b'); S.thanh_vien[k] = true; log(`Gia nhập ${FACT(k)}. Các nơi dành cho thành viên đã mở.`, 'a'); } },
  { k: 'lo', ok: d => ddRe(d, /(dan_phong|hoa_luyen|lo_duc|lo_dan|xuong_che_tac|xuong_co_quan|khoi_loi|phong_che_tao|lo_dung_nham|duoc_vien|doc_tri|co_trung|xuong$|chuong_thu|chuong_lang|bai_huan)/), label: 'Thuê lò chế Thuốc cầm máu (2 giờ)', tip: 'Dùng cơ sở chế tác: ra 2 Thuốc cầm máu', gio: 2,
    run: () => { const c = Math.round(DATA.gia_base[dai(S.nac)] * 0.004) + 10; if (S.bac < c) return log(`Thuê lò cần ${c} bạc.`, 'b'); S.bac -= c; themVat('Thuốc cầm máu', 2); log(`Thuê lò chế được 2 Thuốc cầm máu (${c} bạc).`, 'g'); } },
  { k: 'ngoai', ok: d => ddRe(d, /(bai_ngoai|diem_thu_thap|vung_ngoai|bai_chien_truong|luong_son_ho|bai_huan)/), label: 'Hái thuốc / săn thú (4 giờ)', tip: 'Thu nguyên liệu; có thể gặp thú nhỏ hoặc thổ phỉ', gio: 4,
    run: () => { if (rnd() < 0.3) { const r = ddTranThu('de', 'thú nhỏ chặn đường'); if (!r || !r.win) return; } ddLoot(pick(['duoc_lieu', 'duoc_lieu', 'yeu_thu']), 'Thu hoạch'); } },
  { k: 'tham_hiem', ok: d => d.nhom === 'hd' && ddRe(d, /(vung_sau|di_tich|huyet_quan|thap_lam|han_nguyen|dam_tam|bang_phong_huyet|dinh_van|o_thu|dia_dao|cot_than|tam)/), label: 'Thám hiểm (4 giờ)', tip: 'Nguy hiểm cao, nguyên liệu quý; cần khí huyết trên 50%', gio: 4,
    run: d => { const kho = /(huyet_quan|dinh_van|dam_tam|han_nguyen|vung_sau|bang_phong_huyet_trong)/.test(ddK(d)) ? 'kho' : 'vua'; const r = ddTranThu(kho, 'hung thú nơi hiểm'); if (r && r.win) { ddLoot(pick(['yeu_thu', 'khoang', 'tai_dia_bao']), 'Chiến lợi'); if (rnd() < 0.25) S.tin.unshift('Dấu vết cơ duyên gần ' + d.ten + '.'); } } },
];
function ddActs(cur) { return DD_ACT.filter(a => a.ok(cur)).map(a => ({ k: a.k, label: typeof a.label === 'function' ? a.label(cur) : a.label, tip: a.tip, gio: a.gio, cd: a.cd })); }
function ddChay(k) {
  if (S.dang) { log('Đang trong sự kiện: hãy hoàn tất hoặc bỏ.', 'b'); return; }
  const cur = ddKhu().dia_diem.find(x => x.id === S.dd); const a = cur && DD_ACT.find(x => x.k === k && x.ok(cur)); if (!a) return;
  if (a.cd && S.cd[ddCdK(k, cur)] >= S.ngay) { log('Hôm nay bạn đã làm việc này ở đây rồi.', 'm'); return; }
  const hp0 = S.hp, bac0 = S.bac, ng0 = S.ngay; a.run(cur);
  if (a.cd && (S.hp !== hp0 || S.bac !== bac0 || true)) S.cd[ddCdK(k, cur)] = ng0;
  if (a.gio) ddTroiGio(a.gio);
  render();
}
'''
a = s.index('function drawHere() {')
s = s[:a] + JS.lstrip('\n') + s[a:]
# thay khối act cũ trong ddHtml
i = s.index("const act = [];")
j = s.index("    h += `<div class=\"m\" style=\"margin-top:6px\"><b style=\"color:var(--acc)\">${cur.ten}</b>")
s = s[:i] + "const act = ddActs(cur).map(x => `<button class=\"btn\" data-da=\"${x.k}\" title=\"${(x.tip || '').replace(/\"/g, '&quot;')}\">${x.label}${x.gio ? ' <span class=\"m\">' + x.gio + 'h</span>' : ''}</button>`);\n" + s[j:]
s = s.replace("f('dd_hoi', ddDoHoi);", "f('dd_hoi', ddDoHoi); document.querySelectorAll('[data-da]').forEach(b => b.onclick = () => ddChay(b.dataset.da));", 1)
open(P, 'w', encoding='utf8').write(s)
print('đã vá demo.js (sự kiện gắn địa điểm + hành động)')
