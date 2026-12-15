/* DM — DANH MỤC HÀNH ĐỘNG CHUNG người chơi + NPC (the_gioi/118 §18, bước 1). Nạp TRƯỚC npc_hq.js.
   Mỗi việc khai một chỗ: nơi làm, phía người chơi, phía NPC. Bước 1 CHỈ gom chỗ khai, KHÔNG đổi kết quả:
   - NPC: giờ, nơi, điều kiện, hệ quả của 5 việc này nằm ở đây (npc_hq.js / nhu_cau.js gọi sang).
   - Người chơi: logic vẫn ở DD_ACT / sinh_hoat (nhiều module bọc thêm), ở đây chỉ trỏ tới khoá.
   Hai phía còn khác luật (§19) — chốt xong mới gộp hệ quả. Số của NPC vẫn đọc ở NHQ.CF. */
(function () {
  'use strict';
  const DM = window.DM = {};
  const gioCuaViec = p => NHQ.CF.thucGio / CHON.soHd(p);

  DM.ds = {
    chua_thuong: {
      ten: 'Chữa thương', nguoi_choi: 'DD_ACT.chua',
      noi: /^(y_quan|y_duong|vu_y|duoc_vuong|duoc_duong|vu_y_duong|vu_y_vien)/,   // phía người chơi nhận thêm thu_y
      npc: {
        gio: 2,
        can: p => p.bt > 0 && !p.nang && p.bt < 6 && DM.coNoi(p.node, 'chua_thuong') && (p.bac || 0) >= NHQ.giaChua(p),
        ap: p => { p.bac = Math.max(0, p.bac - NHQ.giaChua(p)); p.bt = 0; }
      }
    },
    nghi: {
      ten: 'Nghỉ ngơi', nguoi_choi: 'DD_ACT.nghi',
      npc: {
        gio: 3,
        // giờ nghỉ: tu theo tỉ lệ chuyên tâm (như người chơi để dư tinh lực)
        tuVi: p => window.TH && TH.chuyenTam ? { buoi: TH.chuyenTam(p), hs: 1 } : null
      }
    },
    tu_luyen: {
      ten: 'Tu luyện', nguoi_choi: 'DD_ACT.luyen',
      npc: {
        gio: 6,
        ap: p => { if (p.kn && window.KN) NHQ.luyenTang(p, NHQ.CF.gioLuyen * NHQ.CF.hocNgoai, true); },   // luyện nhẹ tâm pháp chính
        tuVi: (p, g0) => {
          const C = DP.CF, gio = gioCuaViec(p), hs = DP.hsThanh(g0.tam) * DP.hsPhien(p.tphien);
          g0.tam = Math.max(0, g0.tam - C.tamGio * gio); g0.tinh += gio / C.gioBuoi;
          return { buoi: 1, hs };
        }
      }
    },
    hoc_vo: {
      ten: 'Luyện võ', nguoi_choi: 'DD_ACT.tap',
      npc: {
        gio: 4,
        ap: p => { if (p.kn && window.KN) NHQ.luyenTang(p, gioCuaViec(p), false); },   // lên tầng võ kĩ / công pháp
        tuVi: (p, g0) => {
          const hs = DP.hsThanh(g0.tl);
          g0.tl = Math.max(0, g0.tl - DP.CF.tlGio * gioCuaViec(p)); g0.khac++;
          return { buoi: NHQ.CF.hocVo, hs };
        }
      }
    },
    giao_du: {
      ten: 'Giao du', nguoi_choi: 'sinh_hoat.giao_du',
      npc: { gio: 3 }   // quan hệ NPC–NPC do quan_he.js tính theo người cùng nơi
    }
  };

  // nút có địa điểm làm được việc này không
  DM.coNoi = (node, id) => {
    const re = DM.ds[id].noi, k = DATA.dia_diem && DATA.dia_diem[node];
    return !!(k && k.dia_diem && k.dia_diem.some(d => re.test(String(d.id).replace(/^dt:(c2_[^_]+_)?/, ''))));
  };
  DM.gioNpc = () => { const o = {}; for (const id in DM.ds) o[id] = DM.ds[id].npc.gio; return o; };
})();
