/* Cảnh nội bộ thế lực (luồng mới bước 4; the_gioi/89): khi đứng trong văn phòng / chi nhánh một thế lực (`vp:<mã>`), hiện TAB NGANG các nơi bên trong
   theo mẫu của lĩnh vực thế lực (tông môn, thế gia, thương hội, tiêu cục, võ quán, quan phủ, bang phái, xưởng; dữ liệu NOI_CANH ở data_noi_canh.js)
   + ngăn "Bổ sung" (thẻ nhỏ). Chọn một nơi → thẻ chức năng + hành động. Chọn một nơi = đang đứng ở đó: hành động có `ref` (khoá DD_ACT) chạy thật; không có `ref` thì chưa có tác dụng.
   Quyền vào: cong_khai / thanh_vien / chuc_vu (cấp chức vụ, TLC.coChuc) / quen (thành viên hoặc có người quen). Nơi hien='an' chưa hiện. Giao diện tạm, chỉnh sau. */
(function () {
  'use strict';
  if (!window.UI) return;
  const U = window.UI, esc = U.esc || (s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')), NC = window.NC = {};
  NC.loai = k => {
    const t = typeof DATA !== 'undefined' && DATA.thu_the_luc && DATA.thu_the_luc[k], NCD = window.NOI_CANH; if (!t || !NCD) return null;
    let m = NCD.linh_vuc[t.linh_vuc]; if (t.linh_vuc === 'kiem_dao_phai' && NCD.vo_quan_tang.indexOf(t.tang) >= 0) m = 'vo_quan';
    return m && NCD.mau[m] ? Object.assign({ id: m }, NCD.mau[m]) : null;
  };
  NC.ct = cc => {
    if (!cc || cc.kind !== 'trong' || !cc.cur || String(S.dd).indexOf('vp:') !== 0) return null;
    const k = cc.cur.the_luc || String(S.dd).slice(3), m = NC.loai(k); return m ? { k, m, cur: cc.cur } : null;
  };
  NC.sig = cc => { const c = NC.ct(cc); return c ? [c.k, U.st.sub || '', U.st.subB ? 1 : 0, S.thanh_vien[c.k] ? 1 : 0, quyen('chuc_vu', c.k).ok ? 1 : 0, quyen('quen', c.k).ok ? 1 : 0].join(':') : ''; };
  const quyen = (q, k) => {
    if (q === 'cong_khai') return { ok: true };
    if (q === 'chuc_vu') return window.TLC && TLC.coChuc(k) ? { ok: true } : { ok: false, ly: 'Cần chức vụ trong thế lực' };
    if (q === 'quen') return S.thanh_vien[k] || (typeof ddQuen === 'function' && ddQuen()) ? { ok: true } : { ok: false, ly: 'Cần người quen / giới thiệu' };
    return S.thanh_vien[k] ? { ok: true } : { ok: false, ly: 'Cần là thành viên' };
  };
  // nơi bên trong đang đứng (tab đang chọn, đủ quyền) khi d là văn phòng hiện tại
  const dangO = d => {
    if (!d || d.id !== S.dd || U.st.subDd !== S.dd || !U.st.sub || String(d.id).indexOf('vp:') !== 0) return null;
    const k = d.the_luc || String(d.id).slice(3), m = NC.loai(k), s = m && m.co_ban.concat(m.bo_sung).find(x => x.id === U.st.sub);
    return s && quyen(s.quyen_vao, k).ok ? { k, s } : null;
  };
  // việc cần lò / tiệm: ok và ngăn chế tác đọc loại địa điểm (ddRe) → khai loại tương ứng; việc khác chỉ cần nơi đó có `ref`
  // dòng phụ dưới nút: tên đầy đủ của việc (bỏ phần trùng tên nút) + tinh lực
  const gon = (x, ten) => { let l = typeof x.label === 'function' ? x.label(S.dd && ddKhu().dia_diem.find(d => d.id === S.dd)) : x.label; if (l.indexOf(ten) === 0) l = l.slice(ten.length).replace(/^\s*\([^)]*giờ\)/, '').replace(/^[\s·]+/, ''); return [l, x.gio && window.TH ? `${Math.round(TH.chi(x.gio))} tinh lực` : ''].filter(Boolean).join(' · '); };
  const CAN_LOAI = { lo: 1, ct_mua: 1, ban_sp: 1 };
  NC.loaiThem = d => {
    const o = dangO(d); if (!o) return [];
    const t = (DATA.thu_the_luc[o.k] || {}).linh_vuc, dan = o.s.id === 'luyen_dan' || (o.s.id !== 'luyen_khi' && t === 'dan_duoc'), out = [];
    o.s.hanh_dong.forEach(a => {
      if (a.ref === 'lo') out.push(dan ? 'dan_phong' : 'lo_ren');
      if (a.ref === 'ct_mua') out.push(dan ? 'duoc_cac' : 'tiem_ren');
      if (a.ref === 'ban_sp') out.push('hac_thi');
    });
    return out;
  };
  NC.co = (d, k) => { if (CAN_LOAI[k]) return false; const o = dangO(d); return !!o && o.s.hanh_dong.some(a => a.ref === k); };
  document.addEventListener('DOMContentLoaded', () => { if (typeof DD_ACT !== 'undefined') DD_ACT.forEach(a => { const ok0 = a.ok; a.ok = d => NC.co(d, a.k) || ok0(d); }); });
  NC.html = cc => {
    const c = NC.ct(cc); if (!c) return '';
    if (U.st.subDd !== S.dd) { U.st.subDd = S.dd; U.st.sub = null; U.st.subB = false; }
    const tabs = c.m.co_ban, ext = c.m.bo_sung.filter(x => x.hien !== 'an'), all = tabs.concat(ext), sel = U.st.sub && all.find(x => x.id === U.st.sub), mem = !!S.thanh_vien[c.k];
    let h = `<div class="u-sub"><div class="u-subtabs"><span class="u-subt"><b>${esc(typeof FACT === 'function' ? FACT(c.k) : c.k)}</b> · ${esc(c.m.ten)}${mem ? ' · <i>thành viên</i>' : ''}</span>` +
      tabs.map(x => { const q = quyen(x.quyen_vao, c.k); return `<button class="u-subtab${sel && sel.id === x.id ? ' on' : ''}${q.ok ? '' : ' lock'}" data-sub="${x.id}">${q.ok ? '' : '🔒 '}${esc(x.ten)}</button>`; }).join('') +
      `<button class="u-subtab more${U.st.subB ? ' on' : ''}" data-subb="1">Bổ sung · ${ext.length}</button></div>`;
    if (U.st.subB) h += `<div class="u-subext">` + ext.map(x => { const q = quyen(x.quyen_vao, c.k); return `<button class="u-subchip${sel && sel.id === x.id ? ' on' : ''}${q.ok ? '' : ' lock'}" data-sub="${x.id}">${q.ok ? '' : '🔒 '}${esc(x.ten)}</button>`; }).join('') + '</div>';
    if (sel) {
      const q = quyen(sel.quyen_vao, c.k), btn = (a, i) => {
        const real = a.ref && DD_ACT.find(x => x.k === a.ref && x.ok(c.cur)), off = real && window.TH ? TH.off(real, c.cur) : '';
        const ghi = !q.ok ? q.ly : !a.ref ? 'Chưa có tác dụng (đang thiết kế)' : !real ? 'Chưa làm được lúc này' : off || gon(real, a.ten);
        return `<button class="u-btn${real && q.ok && !off ? ' son' : ''}" data-sa="${sel.id}|${i}" ${q.ok && !off && (real || !a.ref) ? '' : 'disabled'} title="${esc((real && real.tip) || '')}">${esc(a.ten)}<small>${esc(ghi)}</small></button>`;
      };
      const A = sel.hanh_dong.map((a, i) => [a, i]), co = A.filter(([a]) => a.nhom !== 'dieu_kien'), dk = A.filter(([a]) => a.nhom === 'dieu_kien');
      h += `<div class="u-subcard"><h4>${esc(sel.ten)}${q.ok ? '' : ` <small>🔒 ${esc(q.ly)}</small>`}</h4><p>${esc(sel.chuc_nang)}</p>` + co.map(([a, i]) => btn(a, i)).join('') + (dk.length ? '<div class="u-nhom">Cần điều kiện</div>' + dk.map(([a, i]) => btn(a, i)).join('') : '') + '</div>';
    }
    return h + '</div>';
  };
  NC.gan = (host, cc) => {
    const el = host.querySelector('.u-sub'), c = NC.ct(cc); if (!el || !c) return;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.sub) U.st.sub = U.st.sub === b.dataset.sub ? null : b.dataset.sub;
      else if (b.dataset.subb) { U.st.subB = !U.st.subB; U.st.sub = null; }
      else if (b.dataset.sa) {
        const [sid, i] = b.dataset.sa.split('|'), s = c.m.co_ban.concat(c.m.bo_sung).find(x => x.id === sid), a = s && s.hanh_dong[+i];
        if (a) { const real = a.ref && DD_ACT.find(x => x.k === a.ref && x.ok(c.cur)); if (real) return ddChay(a.ref); log(`«${a.ten}» (${s.ten}): chưa có tác dụng (đang thiết kế).`, 'm'); }
      }
      U.canh.sig = ''; U.ve();
    };
  };
})();
