/* Phần dùng chung của ba mẫu menu A / B / C (chỉ để so sánh, dữ liệu giả, không đụng game).
   Gồm: nút chuyển mẫu + đầu / cuối game, chấm «việc đang chờ», trục 19 nấc, Esc đóng bảng đè trước rồi mới đóng menu. */
(function(){
  const css=`
.so-sanh{position:fixed;left:8px;top:8px;display:flex;gap:6px;z-index:9}
.so-sanh a,.so-sanh button{font:12.5px/1.4 "Alegreya Sans","Segoe UI",sans-serif;background:#efe4c8;border:1.5px solid #2a2013;padding:2px 10px;color:#2a2013;text-decoration:none;cursor:pointer}
.so-sanh .on{background:#8a2b1c;color:#fbeed0}
.cho{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e0452c;margin-left:6px;flex:none}
.truc{display:flex;gap:5px}.truc div{display:flex;flex-direction:column;gap:2px;min-width:0}
.truc i{display:flex;gap:2px}.truc u{flex:1;height:10px;border:1px solid #6b5836;background:#dccfae}
.truc u.qua{background:#8a7444}.truc u.day{background:#8a2b1c;box-shadow:0 0 0 2px #f0d38a}
.truc small{font-size:10.5px;color:#7a6a4d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}
.truc .o2 small{color:#7a1f12;font-weight:700}
em.cong{font-style:normal;font-size:11.5px;color:#4f7a3a}
.dong-menu .khung{display:none}
.mo-lai{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:#efe4c8;border:2px solid #2a2013;padding:8px 18px;z-index:8;cursor:pointer}
.dong-menu .mo-lai{display:block}
@media(max-height:500px){.khung{top:calc(50% - 9px)!important;height:calc(100vh - 28px)!important}.so-sanh{top:auto;bottom:2px;left:4px}.so-sanh a,.so-sanh button{font-size:10px;padding:0 6px}.truc small{display:none}}`;
  document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);

  const DAI=[['Phàm Phu',1],['Ngoại Luyện',3],['Nội Tức',3],['Thông Mạch',4],['Hóa Kình',4],['Đại Tông Sư',3],['Cực Cảnh',1]];
  window.truc19=nac=>{let n=0; return `<div class="truc">${DAI.map(([ten,so])=>{const o=Array.from({length:so},()=>{n++; return `<u class="${n<nac?'qua':n===nac?'day':''}" title="nấc ${n}"></u>`;}).join(''); const o2=nac>n-so&&nac<=n; return `<div class="${o2?'o2':''}" style="flex:${Math.max(so,2.2)}"><i>${o}</i><small title="${ten}">${ten}</small></div>`;}).join('')}</div>`;};

  const MAU=[['A','xem/menu_nguoi_choi.html'],['B','xem/menu_nguoi_choi_b.html'],['C','xem/menu_nguoi_choi_c.html'],['D','xem/menu_nguoi_choi_d.html']];
  window.thanhSoSanh=(toi)=>{
    document.body.insertAdjacentHTML('beforeend',`<div class="so-sanh">${MAU.map(([m,u])=>`<a class="${m===toi?'on':''}" data-mau="${u}" href="${u}">Mẫu ${m}</a>`).join('')}<button data-gd="0">Đầu game</button><button data-gd="1">Cuối game</button></div><button class="mo-lai">Mở menu (Esc)</button>`);
    // giữ thẻ và đầu / cuối game khi đổi mẫu
    document.querySelectorAll('[data-mau]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); location.href=a.dataset.mau+(window.dauGame&&window.dauGame()?'#dau':'');}));
  };
  const lat=()=>document.body.classList.toggle('dong-menu');
  // script này nạp trước script của trang: còn bảng đè thì để trang tự đóng, hết rồi mới đóng menu
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!window.tuLoEsc&&!document.querySelector('.pop.mo'))lat();});
  addEventListener('click',e=>{if(e.target.closest('.dong,.mo-lai'))lat();});
})();
