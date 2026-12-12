/* DO TRAI — mô phỏng «Dò trại» (the_gioi/120 §16.1, bước P4). Nạp sau dot_nhap.js, trước ui.js.
   Chạy trên bản sao cách ly: KHÔNG đổi T.canh_gac, không để lại dấu, không ai nhớ mặt; chỉ ghi tin và trừ bạc.
   Cho tin loại «quan sát được» (N1, N3, N4, N5, N6, N9) ở độ 2 (tin từ mô phỏng luôn đúng); không cho N7, N8, N2, đồ nghề, quan hệ.
   Tin lịch (N5, N9) chỉ thấy khi đêm ấy nằm trong tầm nhìn của mô phỏng (CF.mp_sau theo cảnh giới). Dùng chung giá và «mỗi ngày một lần» với mô phỏng thường. */
(function () {
  'use strict';
  const G = window, TL = G.TL, TIN = G.TIN; if (!TL || !TIN || !TIN.CF.dn) return;
  const N = TL.nb, T = () => N.T, K = TIN.K;
  const HUONG = {
    loi: { ten: 'Lối vào và giờ đổi ca', ghi: 'cống, vách, cổng; gác đổi ca canh mấy', tin: ['N3', 'N4'] },
    chu: { ten: 'Chỗ ở trại chủ và đêm hắn vắng', ghi: 'hắn ngủ đâu; đêm nào đi vắng', tin: ['N1', 'N5'] },
    kho: { ten: 'Kho thóc và đêm tiệc', ghi: 'chỗ bắn tên, hướng gió; đêm nào trại có tiệc', tin: ['N6', 'N9'] }
  };
  const TEN = { cong_nuoc: 'cống nước', vach_bep: 'vách sau bếp', cong_chinh: 'cổng chính', gian_da: 'gian đá', nha_go: 'nhà gỗ trên dốc', hang_kho: 'hang cạnh kho thóc', go_dong: 'gò phía đông', khe_tay: 'khe phía tây', bai_nam: 'bãi phía nam' };
  // điều «bạn thử sai» trong mô phỏng: chỉ để thấy hậu quả
  const SAI = {
    N3: v => `Bạn thử ${TEN[v]} trước: ${v === 'cong_nuoc' ? 'lưới sắt gỉ, nước xiết, bạn kẹt giữa dòng.' : v === 'vach_bep' ? 'đá trơn, chỗ gá tay ít, bạn rơi.' : 'gác còn nguyên, giáo chĩa ngay mặt.'} Trong mô phỏng thì chẳng sao.`,
    N4: v => `Bạn thử vào lúc canh ${['một', 'hai', 'ba'][v - 1]}: ca gác không chịu đổi đúng lúc, bị chặn lại.`,
    N1: v => `Bạn thử ${TEN[v]}: không có ai ở đó.`,
    N6: v => `Bạn thử bắn từ ${TEN[v]}: tên cắm trượt, gió thổi lửa ngược lại.`,
  };
  const co0 = () => !!TIN.co('N0', 1);
  TIN.dsDo = () => Object.entries(HUONG).map(([k, h]) => ({ k, ten: h.ten, ghi: h.ghi }));
  TIN.coN0 = co0;
  TIN.doTrai = (hs) => {
    const t = T(); hs = [].concat(hs).filter(h => HUONG[h]).slice(0, 3);
    if (!co0() || !hs.length || TL.khongMP()) return null;
    TIN.ensure(); const sau = TL.CF.mp_sau[t.nac] || TL.CF.mp_sau[4], doi = [], lines = [];
    t.bac -= TL.giaMP(); t.mp_ngay = t.ngay; doi.push(`−${TL.giaMP()} bạc`);
    lines.push(['', `Bạn nhắm mắt: một bản sao đêm tối của Hắc Phong Trại mở ra, chỉ nhìn được ${sau} ngày tới. Ở đây bạn có thể sai mà không mất gì.`]);
    hs.forEach(h => HUONG[h].tin.forEach(id => {
      const d = K.tin[id], truth = t.trai.gt[id], cu = t.tin[id] && !TIN.cu(id) ? t.tin[id] : null;
      if (d.gia_tri === 'ngay') {
        if (truth < t.ngay || truth > t.ngay + sau) { lines.push(['', `${d.ten}: trong ${sau} ngày tới không thấy đêm nào. Phải dò lại lúc gần hơn.`]); return; }
      } else if (cu && cu.gt !== truth && SAI[id]) lines.push(['', SAI[id](cu.gt)]);
      else if (!cu && SAI[id] && N.bam(`dosai ${id} ${t.ngay}`) < 0.6) { const v = (Array.isArray(d.gia_tri) ? d.gia_tri : []).find(x => x !== truth); if (v != null) lines.push(['', SAI[id](v)]); }
      const sai = cu && cu.gt !== truth;
      t.tin[id] = { do: 2, gt: truth, nguon: ['mo_phong'], ngay: t.ngay, ver: t.trai.ver };   // tin từ mô phỏng luôn đúng, thay cả tin sai cũ
      lines.push(['', `${TIN.loi(id, truth)}${sai ? ' (điều bạn nghe trước đây là sai)' : cu && cu.do < 2 ? ' (khớp điều đã nghe)' : ''}`]);
      doi.push(`biết chắc: ${d.ten.toLowerCase()}`);
    }));
    lines.push(['', 'Bạn mở mắt. Trại vẫn yên, không ai biết bạn vừa đi qua.']);
    N.nhat('Dò trại trong mô phỏng.');
    return { ten: 'Mô phỏng · Dò trại', lines, doi };
  };
})();
