// CHÂN DUNG GHÉP BỘ PHẬN (kiểu Quỷ Cốc Bát Hoang): mắt, mày, mũi miệng, dáng mặt, tóc gáy, tóc mai, đội đầu, râu, trang phục được vẽ riêng
// rồi ghép theo tổ hợp. Mọi bộ phận là SVG nét thủy mặc do tự vẽ nên không vướng bản quyền. Dùng: Portrait.svg({ face, eyes, ... }) hoặc Portrait.fromNpc(npc, id).
(function (root) {
  const INK = '#221c18', WASH = '#7a6f64', SKIN = '#f0e4d0', SHADE = '#d9c7ab';
  const PARTS = {
    eyes: ['phuong', 'tron', 'hep', 'hien', 'xech'],            // phượng nhãn, mắt tròn, mắt hẹp, mắt hiền (đuôi xệ), mắt xếch
    brows: ['kiem', 'day', 'cong', 'ngan', 'nhat'],             // mày kiếm, mày dày thẳng, mày cong mảnh, mày ngắn, mày nhạt
    mouth: ['mim', 'cuoi', 'cau', 'nho'],
    hairBack: ['xoa', 'bui', 'ngua', 'ngan', 'troc'],           // xõa, búi cao, đuôi ngựa, tóc ngắn, đầu trọc
    hairFront: ['mai', 'rem', 'deu', 'none'],                   // tóc mai dài hai bên, mái rèm, mái đều, không
    head: ['khan', 'quan', 'non', 'bitran', 'tram', 'none'],    // khăn vấn, mũ quan, nón lá, khăn bịt trán, trâm cài, không
    beard: ['none', 'ria', 'dai', 'de'],                        // không, ria mép, râu dài, râu dê
    cloth: ['dan', 'quan', 'vo', 'dao', 'vai', 'thu', 'lua', 'den', 'thay']   // áo dân, quan phục, võ phục, đạo bào, áo vá, thư sinh, áo lụa phú hộ, áo đen, thầy thuốc
  };
  const CLOTH = {
    dan: ['#b9ad9a', 'ngang'], quan: ['#8e2a22', 'vuong'], vo: ['#4a5560', 'dai'], dao: ['#c9c2b0', 'cheo'], vai: ['#8d7f6c', 'va'],
    thu: ['#3c5568', 'cheo'], lua: ['#9a6a2c', 'hoa'], den: ['#2b2a2d', 'dai'], thay: ['#5d7a62', 'cheo']
  };
  function mul32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];

  function face(o) {
    const w = o.w, len = o.len, jaw = o.jaw, cy = 44 + len;
    return `M100 44 C${100 + w * 0.8} 44 ${100 + w} 68 ${100 + w} 102 C${100 + w} ${102 + len * 0.36} ${100 + jaw} ${cy - 4} 100 ${cy} C${100 - jaw} ${cy - 4} ${100 - w} ${102 + len * 0.36} ${100 - w} 102 C${100 - w} 68 ${100 - w * 0.8} 44 100 44Z`;
  }
  function eye(type, x, y, dir) {   // dir = +1 mắt phải, -1 mắt trái (đối xứng qua x=100)
    const X = d => x + dir * d;
    const ln = (a, b, c, d, e, f) => `M${X(a)} ${y + b} Q${X(c)} ${y + d} ${X(e)} ${y + f}`;
    const P = {
      phuong: [ln(-13, 1, 0, -7, 17, -6), ln(-11, 2, 3, 6, 15, -3)], tron: [ln(-10, 0, 0, -9, 10, 0), ln(-10, 0, 0, 9, 10, 0)],
      hep: [ln(-12, 0, 2, -4, 14, -1), ln(-11, 1, 2, 3, 13, 0)], hien: [ln(-12, -1, 0, -7, 13, 3), ln(-11, 0, 2, 5, 12, 3)], xech: [ln(-12, 4, 0, -4, 14, -6), ln(-10, 4, 3, 5, 12, -2)]
    }[type];
    const pr = type === 'hep' ? 2.1 : 3;
    return `<path d="${P[0]}" /><path d="${P[1]}" stroke-width="1.4" /><circle cx="${X(2)}" cy="${y - 0.5}" r="${pr}" fill="${INK}" stroke="none" />`;
  }
  function brow(type, x, y, dir) {
    const X = d => x + dir * d;
    const P = {
      kiem: [`M${X(-14)} ${y + 4} Q${X(2)} ${y - 6} ${X(20)} ${y - 12}`, 3.4], day: [`M${X(-14)} ${y} Q${X(3)} ${y - 4} ${X(20)} ${y - 2}`, 4.2],
      cong: [`M${X(-12)} ${y + 2} Q${X(5)} ${y - 10} ${X(18)} ${y}`, 1.8], ngan: [`M${X(-8)} ${y} L${X(14)} ${y - 3}`, 4], nhat: [`M${X(-12)} ${y} Q${X(3)} ${y - 5} ${X(17)} ${y - 1}`, 1.2]
    }[type];
    return `<path d="${P[0]}" stroke-width="${P[1]}" />`;
  }
  function mouth(type, beard) {
    const y = 148;
    const P = { mim: `M88 ${y} Q100 ${y + 1} 112 ${y}`, cuoi: `M88 ${y - 1} Q100 ${y + 7} 112 ${y - 1}`, cau: `M89 ${y + 3} Q100 ${y - 4} 111 ${y + 3}`, nho: `M94 ${y} Q100 ${y + 3} 106 ${y}` }[type];
    return `<path d="${P}" stroke-width="2" />`;
  }
  function beardSvg(t, cy) {
    if (t === 'ria') return `<path d="M80 140 Q100 132 120 140 Q114 146 100 144 Q86 146 80 140Z" fill="${INK}" />`;
    if (t === 'dai') return `<path d="M72 138 Q100 130 128 138 Q132 170 100 ${cy + 40} Q68 170 72 138Z" fill="${INK}" opacity=".88" /><path d="M96 ${cy} L96 ${cy + 36} M104 ${cy} L104 ${cy + 36}" stroke="${WASH}" stroke-width="1" />`;
    if (t === 'de') return `<path d="M92 ${cy - 4} Q100 ${cy + 34} 108 ${cy - 4} Q100 ${cy + 2} 92 ${cy - 4}Z" fill="${INK}" />`;
    return '';
  }
  function hairBack(t) {
    if (t === 'xoa') return `<path d="M52 98 C44 30 156 30 148 98 L162 236 L38 236Z" fill="${INK}" />`;
    if (t === 'bui') return `<circle cx="100" cy="27" r="17" fill="${INK}" /><path d="M54 98 C50 34 150 34 146 98 C128 66 72 66 54 98Z" fill="${INK}" />`;
    if (t === 'ngua') return `<path d="M54 98 C50 34 150 34 146 98Z" fill="${INK}" /><path d="M140 60 C176 70 178 150 160 214 C150 170 150 120 138 80Z" fill="${INK}" />`;
    if (t === 'ngan') return `<path d="M52 104 C46 32 154 32 148 104 C140 70 60 70 52 104Z" fill="${INK}" />`;
    return '';   // trọc
  }
  function hairFront(t, trọc) {
    if (t === 'mai') return `<path d="M54 100 C52 56 148 56 146 100 C136 78 118 70 100 70 C82 70 64 78 54 100Z" fill="${INK}" /><path d="M54 100 L50 150 L60 146Z M146 100 L150 150 L140 146Z" fill="${INK}" />`;
    if (t === 'rem') return `<path d="M54 100 C52 54 148 54 146 100 C130 84 112 72 100 70 C88 72 70 84 54 100Z" fill="${INK}" />`;
    if (t === 'deu') return `<path d="M54 96 C52 56 148 56 146 96 C140 84 60 84 54 96Z" fill="${INK}" />`;
    return '';
  }
  function headwear(t) {
    if (t === 'khan') return `<path d="M60 70 C58 26 142 26 140 70 L140 78 L60 78Z" fill="${INK}" /><path d="M60 74 L140 74" stroke="${WASH}" stroke-width="2" /><path d="M140 74 L168 108 M138 78 L160 122" stroke="${INK}" stroke-width="4" />`;
    if (t === 'quan') return `<path d="M66 64 L134 64 L134 36 L66 36Z" fill="${INK}" /><path d="M50 52 L66 52 M134 52 L150 52" stroke="${INK}" stroke-width="5" /><path d="M66 64 L134 64" stroke="${WASH}" stroke-width="3" />`;
    if (t === 'non') return `<path d="M22 68 L178 68 L100 12Z" fill="#a89870" stroke="${INK}" stroke-width="2" /><path d="M42 66 L100 22 L158 66" fill="none" stroke="${INK}" stroke-width="1" opacity=".5" />`;
    if (t === 'bitran') return `<path d="M54 68 L146 68 L146 80 L54 80Z" fill="#8d2b24" /><path d="M146 74 L172 96 M146 78 L168 110" stroke="#8d2b24" stroke-width="5" />`;
    if (t === 'tram') return `<path d="M78 18 L124 40" stroke="#a8802f" stroke-width="3.5" /><circle cx="78" cy="18" r="4.5" fill="#a8802f" />`;
    return '';
  }
  function clothSvg(t) {
    const [col, kind] = CLOTH[t] || CLOTH.dan;
    let s = `<path d="M18 262 C18 206 58 180 100 180 C142 180 182 206 182 262Z" fill="${col}" stroke="${INK}" stroke-width="2.2" />`;
    if (kind === 'cheo' || kind === 'hoa' || kind === 'ngang') s += `<path d="M84 178 L128 262 M116 178 L84 262" stroke="${INK}" stroke-width="2.2" fill="none" /><path d="M84 178 L116 178" stroke="#f1e9d8" stroke-width="5" />`;
    if (kind === 'vuong') s += `<path d="M84 178 L100 214 L116 178" fill="none" stroke="#f1e9d8" stroke-width="5" /><rect x="84" y="222" width="32" height="30" fill="none" stroke="#d9b45a" stroke-width="2" /><path d="M18 262 L182 262" stroke="#d9b45a" stroke-width="5" />`;
    if (kind === 'dai') s += `<path d="M100 180 L100 262 M60 214 L140 214" stroke="${INK}" stroke-width="2" /><path d="M42 236 L158 236" stroke="#b78a3e" stroke-width="7" />`;
    if (kind === 'va') s += `<rect x="52" y="214" width="22" height="20" fill="#6a5d4a" stroke="${INK}" /><rect x="126" y="236" width="24" height="18" fill="#a2927a" stroke="${INK}" /><path d="M86 178 L100 200 L114 178" fill="none" stroke="${INK}" stroke-width="2" />`;
    if (kind === 'hoa') s += `<circle cx="64" cy="232" r="5" fill="#d9b45a" /><circle cx="132" cy="214" r="5" fill="#d9b45a" /><circle cx="100" cy="246" r="5" fill="#d9b45a" />`;
    return s;
  }
  // ghép: opts = { w, len, jaw, eyes, brows, mouth, hairBack, hairFront, head, beard, cloth, hue, old, woman }
  function svg(o, size) {
    o = Object.assign({ w: 46, len: 124, jaw: 20, eyes: 'phuong', brows: 'kiem', mouth: 'mim', hairBack: 'ngan', hairFront: 'rem', head: 'none', beard: 'none', cloth: 'dan', old: false, woman: false }, o);
    const cy = 44 + o.len, trọc = o.hairBack === 'troc';
    const bg = o.bg === false ? '' : `<rect width="200" height="260" fill="#f3ead8" /><circle cx="100" cy="116" r="108" fill="#e8dcc2" opacity=".55" />`;
    const wrinkle = o.old ? `<path d="M70 96 Q76 94 82 96 M118 96 Q124 94 130 96 M84 140 Q80 148 84 156 M116 140 Q120 148 116 156" stroke="${WASH}" stroke-width="1" fill="none" />` : '';
    const rouge = o.woman ? `<circle cx="72" cy="126" r="9" fill="#c9715f" opacity=".28" /><circle cx="128" cy="126" r="9" fill="#c9715f" opacity=".28" />` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" ${size ? `width="${size}" height="${Math.round(size * 1.3)}"` : ''}>
<defs><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter></defs>${bg}
<g filter="url(#ink)" stroke-linecap="round" stroke-linejoin="round">
${hairBack(o.hairBack)}
<path d="M88 150 L88 186 L112 186 L112 150Z" fill="${SKIN}" stroke="${INK}" stroke-width="2" />
${clothSvg(o.cloth)}
<path d="${face(o)}" fill="${SKIN}" stroke="${INK}" stroke-width="2.4" />
<ellipse cx="62" cy="114" rx="4" ry="9" fill="${SKIN}" stroke="${INK}" stroke-width="2" /><ellipse cx="138" cy="114" rx="4" ry="9" fill="${SKIN}" stroke="${INK}" stroke-width="2" />
${rouge}${wrinkle}
<g fill="none" stroke="${INK}" stroke-width="1.8">${eye(o.eyes, 80, 112, -1)}${eye(o.eyes, 120, 112, 1)}${brow(o.brows, 80, 98, -1)}${brow(o.brows, 120, 98, 1)}<path d="M100 114 Q95 132 103 134" stroke-width="1.5" />${mouth(o.mouth)}</g>
${beardSvg(o.beard, cy)}${hairFront(o.hairFront, trọc)}${headwear(o.head)}
</g></svg>`;
  }
  // gán diện mạo từ NPC: tổ hợp tự sinh theo id (cố định), thân phận quyết định trang phục và đội đầu; chỉ gợi ý nhẹ, KHÔNG lộ tính cách.
  const FEMALE = ['y_nu', 'ba_lang', 'ba_sau', 'co_lan'], OLD = ['huyen_lenh', 'y_su', 'cai_cai', 'lao_phuong', 'ba_lang', 'tho_ren', 'lao_ban_gao'];
  const FAC = { nha: ['quan', 'quan'], binh: ['vo', 'khan'], vo: ['vo', 'bitran'], y: ['thay', 'khan'], cho: ['dan', 'khan'], trieu: ['lua', 'quan'], cai: ['vai', 'bitran'], tho: ['dan', 'bitran'], thuong: ['vo', 'khan'], tlh: ['den', 'bitran'], trai: ['den', 'bitran'] };
  function fromNpc(n, id) {
    const r = mul32(hashStr(id || n.id)), woman = FEMALE.includes(n.id), old = OLD.includes(n.id);
    const f = FAC[n.fac] || FAC.cho, cloth = n.id === 'su_gia' ? 'thu' : n.id === 'cai_cai' || n.id === 'chuot' || n.id === 'chu_com' ? 'vai' : f[0];
    const o = { w: 40 + r() * 12, len: 116 + r() * 26, jaw: 8 + r() * 24, eyes: pick(r, PARTS.eyes), brows: pick(r, PARTS.brows), mouth: pick(r, PARTS.mouth), cloth, old, woman };
    o.hairBack = woman ? pick(r, ['xoa', 'bui']) : old && r() < 0.5 ? 'bui' : pick(r, ['ngan', 'ngua', 'bui', 'ngan']);
    o.hairFront = woman ? pick(r, ['rem', 'mai']) : pick(r, ['mai', 'rem', 'deu', 'none']);
    o.head = woman ? pick(r, ['tram', 'tram', 'none']) : r() < 0.7 ? f[1] : 'none';
    if (n.id === 'huyen_lenh' || n.id === 'su_gia') o.head = n.id === 'huyen_lenh' ? 'quan' : 'khan';
    if (n.id === 'chu_com' || n.id === 'chuot') o.head = 'none';
    o.beard = woman ? 'none' : old ? pick(r, ['dai', 'de', 'dai']) : pick(r, ['none', 'none', 'ria', 'de']);
    if (o.head === 'non') o.hairFront = 'none';
    return o;
  }
  root.Portrait = { PARTS, svg, fromNpc, rng: mul32, hashStr, pick };
})(typeof window !== 'undefined' ? window : globalThis);
