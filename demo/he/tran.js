/* tran.js — TRAN, bước 6.4 (the_gioi/182 §3.6): bảng «phần cộng thêm» có trần, chung cho cải mệnh (cm), pháp bảo (pb, 184), nhánh võ đạo (vd, D04).
   - Mỗi hệ đăng ký một hàm: TRAN.dangKy('cm', ai => ({ khi_huyet: 0.08, … })). Hàm chỉ đọc, không có thì trả null. ai = S (người chơi) hoặc NPC.
   - Phần của một hệ kẹp ở mức tối đa của hệ, các hệ cộng thẳng với nhau rồi kẹp ở trần chung. Không giữ trạng thái: tính lại từ S / NPC mỗi lần đọc.
   - Nơi dùng chỉ gọi TRAN.cua(khoá, ai). Không tính vào bảng: công pháp, đan một trận, S.pv, binh khí, mở theo cảnh giới, phần có điều kiện trong trận.
   - Linh Giác thêm vào né tránh và hội tâm: phần thêm đó tính vào chính dòng né tránh, hội tâm (182 V10), nên chien.js chỉ cộng phần Linh Giác gốc.
   - NPC (bước 6.9): TRAN.hsNpc(p) = tích hệ số sức của cải mệnh và pháp bảo NPC, đã trừ phần bị trần cắt; nhân MỘT lần vào XH.sm, và ở tranh_doat.js, bi_canh.js (hai chỗ tính sức riêng). TRAN.cuuGuc: Bất khuất, rồi hộ thân, cho NHO.gt và DSAN.danh.
   Dữ liệu: the_gioi/du_lieu/cai_menh.json «tran»: [trần chung, cải mệnh, pháp bảo, nhánh]. Nạp ngay sau nv.js. MỌI SỐ LÀ TẠM. */
(function () {
  'use strict';
  const D = (window.DATA_HE || {}).cai_menh || { tran: {}, he_tran: [] }, NGUON = [], DEM = new Set(D.dem || []);
  const NGOAI = { tac_nghen: [1, 1, 1, 1] };   // không có dòng trong bảng của 182: chỉ chặn ở 100 %
  const TRAN = window.TRAN = { CF: D.tran, HE: D.he_tran, NGOAI };
  const dong = k => D.tran[k] || NGOAI[k] || null, tron = x => Math.round(x * 1e6) / 1e6;
  TRAN.dangKy = (he, lay) => { const i = NGUON.findIndex(x => x.he === he); if (i >= 0) NGUON[i].lay = lay; else NGUON.push({ he, lay }); };
  TRAN.toiDa = (k, he) => { const d = dong(k), i = D.he_tran.indexOf(he); return d && i >= 0 ? d[i + 1] : 0; };
  // Linh Giác +100 % thì né tránh / hội tâm của người chơi được thêm bao nhiêu phần
  const tiLg = k => {
    if (!window.CHIEN || !window.NV) return 0; const T = CHIEN.CF.tm, lg = CHIEN.lgNac(S.nac); if (!lg) return 0;
    return k === 'ne_tranh' ? lg * T.lgNe / Math.max(1, NV.toc() * NV.NE_TOC) : k === 'hoi_tam' ? lg * T.lgHoiTam / Math.max(1, NV.gocTa().hoi_tam) : 0;
  };
  // { tong, tran, he: { cm: { tho, duoc } } }; am: dòng trừ của món đổi chác, không vào trần, không bị cắt; thay: { he, v } để thử một giá trị khác, { he, o } để thử cả bộ; koLg: bỏ phần Linh Giác thêm vào
  TRAN.tinh = function (k, ai, thay, koLg) {
    ai = ai || S; const d = dong(k), ra = { tong: 0, tran: d ? d[0] : 0, am: 0, he: {} }; if (!d) return ra;
    let ti = null, t = 0;
    for (const n of NGUON) {
      const o = (thay && thay.he === n.he && thay.o) || n.lay(ai) || {}, max = TRAN.toiDa(k, n.he); let tho = thay && thay.he === n.he && !thay.o ? thay.v : o[k] || 0; const am = (o.am || {})[k] || 0; ra.am += am;
      if (!koLg && ai === S && o.linh_giac && (k === 'ne_tranh' || k === 'hoi_tam')) { if (ti == null) ti = tiLg(k); tho += Math.min(o.linh_giac, TRAN.toiDa('linh_giac', n.he)) * ti; }
      if (tho || am) { ra.he[n.he] = { tho: tron(tho), duoc: tron(Math.min(tho, max)) }; if (am) ra.he[n.he].am = tron(am); t += Math.min(tho, max); }
    }
    ra.am = tron(ra.am); ra.tong = tron(Math.min(t, d[0]) + ra.am); return ra;
  };
  TRAN.cua = (k, ai) => (NGUON.length ? TRAN.tinh(k, ai).tong : 0);
  // ---- NPC: hệ số sức gộp (the_gioi/182 §3.8, 184 §3.7) ----
  // Mỗi hệ đăng ký hàm trả các mục { he, hs: hệ số khi chưa kẹp trần, v: { chỉ số: phần cộng } }. Món bị trần cắt còn bao nhiêu phần thì hệ số còn bấy nhiêu phần.
  const NPC_ = {}, CUU = []; let nhoHs = new Map(); if (window.QUEN) QUEN.push(() => { nhoHs = new Map(); });
  TRAN.dangKyNpc = (he, muc) => { NPC_[he] = muc; };
  TRAN.mucCua = (he, p, o) => (NPC_[he] ? NPC_[he](p, o) : []);
  TRAN.nhanMuc = function (ds) {
    if (!ds.length) return 1; const tho = {}; for (const x of ds) for (const k in x.v) if (D.tran[k]) { const t = tho[k] || (tho[k] = {}); t[x.he] = (t[x.he] || 0) + x.v[k]; }
    const con = {}; for (const k in tho) { let t = 0; const c = {}; for (const he in tho[k]) { const v = tho[k][he], d = Math.min(v, TRAN.toiDa(k, he)); c[he] = v > 0 ? d / v : 1; t += d; } const g = t > D.tran[k][0] ? D.tran[k][0] / t : 1; for (const he in c) c[he] *= g; con[k] = c; }
    let r = 1; for (const x of ds) { const ks = Object.keys(x.v).filter(k => con[k]); r *= 1 + (x.hs - 1) * (ks.length ? ks.reduce((a, k) => a + con[k][x.he], 0) / ks.length : 1); } return r;
  };
  // o.trongGt: bỏ hệ số của Bất khuất vì NHO.gt đã tính lần đứng dậy. Nhớ tạm theo người, tính lại khi cải mệnh, đồ đeo hoặc nấc đổi
  TRAN.hsNpc = function (p, o) {
    if (!p || p === S || !(p.id >= 0) || (!p.cm && !p.pb)) return 1; let n = nhoHs.get(p.id);
    if (!n || n.cm !== p.cm || n.pb !== p.pb || n.nac !== p.nac) { const tinh = q => tron(TRAN.nhanMuc(Object.keys(NPC_).flatMap(h => NPC_[h](p, q)))); n = { cm: p.cm, pb: p.pb, nac: p.nac, hs: tinh(), gt: tinh({ trongGt: 1 }) }; nhoHs.set(p.id, n); }
    return o && o.trongGt ? n.gt : n.hs;
  };
  // ---- cứu gục của NPC trong trận có ý giết: mỗi nguồn một lần mỗi trận (da = sổ của trận, của riêng người này), theo thứ tự. Trả phần khí huyết còn lại, 0 = không cứu được ----
  TRAN.dangKyCuu = (he, thu, lay) => { CUU.push({ he, thu, lay }); CUU.sort((a, b) => a.thu - b.thu); };
  TRAN.cuuGuc = function (p, da) { if (!p || p === S || !(p.id >= 0)) return 0; for (const c of CUU) { if (da[c.he]) continue; const x = c.lay(p); if (!x) continue; da[c.he] = 1; if (x.dung) x.dung(); return x.con; } return 0; };
  // số để đọc: phần trăm, hoặc số đếm / điểm
  TRAN.so = (k, v) => { const x = DEM.has(k) ? v : v * 100; return String(Math.round(x * 10) / 10).replace('.', ',') + (DEM.has(k) ? '' : ' %'); };
  TRAN.ten = k => LOI.t('tran.k.' + k);
  // dòng nhỏ «+8 % (cải mệnh)» cho tab Chỉ số
  TRAN.chu = k => { const x = TRAN.tinh(k); return x.tong ? LOI.t('tran.nv', { so: (x.tong > 0 ? '+' : '') + TRAN.so(k, x.tong), he: Object.keys(x.he).map(h => LOI.t('tran.he.' + h)).join(', ') }) : ''; };
  // bảng trần trong Hồ sơ → Cảnh giới
  TRAN.html = function () {
    const co = [], con = [];
    Object.keys(D.tran).forEach(k => {
      const x = TRAN.tinh(k), phan = Object.keys(x.he).map(h => { const p = x.he[h], he = LOI.t('tran.he.' + h); return p.tho > p.duoc ? LOI.t('tran.phan_cat', { he, so: TRAN.so(k, p.duoc), tho: TRAN.so(k, p.tho) }) : LOI.t('tran.phan', { he, so: TRAN.so(k, p.duoc) + (p.am ? ' ' + TRAN.so(k, p.am) : '') }); }).join(' · ');
      (x.tong ? co : con).push(`<div class="o3"><span>${TRAN.ten(k)}</span><b>${LOI.t('tran.dong', { co: TRAN.so(k, x.tong), tran: TRAN.so(k, x.tran) })}</b><span class="m">${phan}</span></div>`);
    });
    return `<h3>${LOI.t('tran.ten')}</h3><p class="m">${LOI.t('tran.y')}</p>${co.join('')}<details><summary class="m">${LOI.t('tran.con_lai')}</summary>${con.join('')}</details>`;
  };
})();
