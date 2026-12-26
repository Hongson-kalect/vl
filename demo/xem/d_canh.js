/* Mẫu D: màn chơi là phố có nhà, bấm vào nhà thì vào cảnh có người đứng quầy; hàng chân dung «người ở đây» ở trên.
   Dùng biến của trang (st, ve, pop, POP, Ghep2). Dữ liệu giả. Hình: tools/anh/t318_da_menu.py, xem/npc_quay/. */
(function(){
const D='ui/da/';
const NOI={
 tuu:{ten:'Tửu quán',chu:'tieu_nhi',vai:'Tiểu nhị',chao:'Khách quan dùng gì?',viec:[['Làm thuê chạy bàn',30,62],['Nghe chuyện giang hồ',47,48],['Nghe chuyện phương xa',24,40]],x:14,y:44,h:30},
 tro:{ten:'Khách điếm',chu:'thu_lai',vai:'Chưởng quỹ',chao:'Khách quan nghỉ chân hay ở lại?',viec:[['Nghỉ trọ · 8 bạc',44,60],['Thuê phòng tu · 30 bạc',24,46]],x:31,y:52,h:32},
 y:{ten:'Y quán',chu:'thay_thuoc',vai:'Thầy thuốc',chao:'Đau ở đâu, để lão xem.',viec:[['Chữa thương · 40 bạc',34,56],['Mua thuốc',52,44]],x:50,y:40,h:28},
 cho:{ten:'Chợ',chu:'chu_sap',vai:'Chủ sạp',chao:'Hàng mới về, mời xem.',viec:[['Mua',38,56],['Bán',52,56]],x:68,y:54,h:28},
 sach:{ten:'Tàng thư các',chu:'thu_cac',vai:'Thủ các',chao:'Sách quý, chỉ đổi chứ không tặng.',viec:[],x:85,y:42,h:36,hang:[['Thiết Kiếm phổ','Võ kĩ',62],['Hắc Hổ Quyền phổ','Ngoại công',80],['Lưu Thủy Chưởng','Công pháp',210],['Thiết Bố Sam','Ngoại công',95]]}
};
const HOI=['Căn cốt là gì?','Bình cảnh là gì?','Làm sao để mạnh lên?','Luyện thể thế nào?','Nguyên liệu ở đâu?','Yêu thú quanh đây'];
const DAN=[['Trần Văn Lý','Lý trưởng','nam','gia','',1],['Lâm Tiểu Nhu','Thầy thuốc','nu','tre','',1],['Hứa Đại Ngưu','Thợ săn','nam','lon','',1],['Lại Thúy','Thôn phụ','nu','lon','Phàm',0],['Tống Lão Tam','Chưởng quỹ','nam','gia','',0],['Bạch Nương','Chủ quán','nu','lon','',1],['Triệu Hắc','Du côn','nam','tre','',1],['Khả Hiên','Thư sinh','nam','tre','',0],['Vương Thị','Thợ dệt','nu','gia','',0],['Đỗ Mãnh','Binh lính','nam','lon','',0]];
const MATDAN={};
const the=p=>`<button class="the-nguoi" title="${p[0]}">${MATDAN[p[0]]||''}${p[5]?'':'<em>Lạ</em>'}<span>${p[0]}</span></button>`;
let noi='';
const CSS=`
.so-sanh{top:auto;bottom:6px;left:50%;transform:translateX(-50%)}
.man{width:calc(100vw - 108px);height:calc(100vh - 62px);top:calc(50% - 14px)}
.phong{position:fixed;inset:0;background:#2a2118 center/cover}
.ten-nut{position:fixed;left:18px;top:10px;font:700 24px Alegreya,serif;color:#f7eed6;background:url(${D}vet.webp) center/100% 100% no-repeat;padding:10px 44px}
.nha{position:fixed;transform:translate(-50%,-50%);background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:2px}
.nha img{height:100%;filter:drop-shadow(0 10px 8px #0007);transition:transform .15s,filter .15s}
.nha:hover img{transform:scale(1.06);filter:drop-shadow(0 0 14px #f3d47a)}
.nha b{font:700 16px Alegreya,serif;color:#f7eed6;background:url(${D}vet.webp) center/100% 100% no-repeat;padding:5px 30px;white-space:nowrap}
.hang-nguoi{position:fixed;left:50%;top:6px;transform:translateX(-50%);display:flex;gap:6px;padding:7px 10px;background:url(${D}go.webp);border-radius:0 0 8px 8px;box-shadow:inset 0 0 0 2px #c9a24e,0 8px 16px #0008}
.the-nguoi{position:relative;width:74px;height:94px;border:0;padding:0;overflow:hidden;background:linear-gradient(#efe7d0,#b9a77c);box-shadow:inset 0 0 0 2px #e0d2ac}
.the-nguoi img{position:absolute;width:250%;left:-75%;top:-4%}
.the-nguoi span{position:absolute;left:0;right:0;bottom:0;background:#140e08d9;color:#f4e6bd;font:600 10.5px/1.6 Alegreya,serif;white-space:nowrap;overflow:hidden}
.the-nguoi em{position:absolute;right:3px;top:1px;font:700 13px Alegreya,serif;color:var(--son);font-style:italic;text-shadow:0 0 3px #fff}
.mo-rong{align-self:stretch;width:34px;border:0;background:#140e08;color:var(--vang);writing-mode:vertical-rl;font:700 12.5px Alegreya,serif}
.viec-moi{position:fixed;right:14px;top:14px;width:172px;padding:8px 12px;background:url(${D}giay.webp);box-shadow:inset 0 0 0 2px #6b5128,0 6px 12px #0006;font-size:13px}
.viec-moi b{display:block;font:700 14px Alegreya,serif;color:var(--son)}
.long-den{position:fixed;left:30px;top:74px;width:62px;padding:16px 0;text-align:center;font:700 20px/1.25 Alegreya,serif;border-radius:26px;background:radial-gradient(ellipse at 50% 50%,#fff6da,#f0c36a);border-top:8px solid #3a1a10;border-bottom:8px solid #3a1a10;box-shadow:0 0 40px #f3b44a99}
.ra{position:fixed;left:18px;top:14px;border:0;background:#140e08cc;color:#f4e6bd;font:700 16px Alegreya,serif;padding:8px 20px 8px 16px;clip-path:polygon(14px 0,100% 0,100% 100%,14px 100%,0 50%)}
.chu-quan{position:fixed;right:7vw;bottom:0;width:min(400px,34vw);height:72vh;pointer-events:none}
.chu-quan .nguoi-q{position:absolute;bottom:22vh;left:50%;transform:translateX(-50%);height:48vh;filter:drop-shadow(0 6px 8px #0008)}
.chu-quan .quay{position:absolute;bottom:0;left:0;width:100%;height:28vh;object-fit:fill;filter:drop-shadow(0 -4px 10px #0006)}
.loi-moi{position:fixed;right:7vw;bottom:72vh;width:min(300px,30vw);background:url(${D}giay.webp);border-radius:14px;box-shadow:inset 0 0 0 2px #2a1a10,0 8px 16px #0008;padding:10px 16px;text-align:center;font:600 15px Alegreya,serif}
.loi-moi:after{content:"";position:absolute;left:46%;bottom:-13px;border:9px solid transparent;border-top:13px solid #2a1a10;border-bottom:0}
.loi-moi small{display:block;font:700 12px Alegreya,serif;color:var(--son)}
.hoi-tham{position:fixed;right:calc(7vw + min(200px,17vw));transform:translateX(50%);bottom:9vh}
.bien{position:fixed;transform:translate(-50%,-50%);font-size:16px;padding:11px 24px;white-space:nowrap}
.bien:after{content:"";position:absolute;left:50%;bottom:-11px;transform:translateX(-50%);border:8px solid transparent;border-top:10px solid #6b5128;border-bottom:0}
.ke{position:fixed;left:13vw;top:24vh;width:52vw;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:22px 18px;background:#140e08d4;box-shadow:inset 0 0 0 2px #c9a24e,0 12px 30px #000a;color:#f4e6bd;text-align:center}
.ke div{display:flex;flex-direction:column;align-items:center;gap:6px;font:700 14px Alegreya,serif}.ke .vat{width:84px}.ke small{color:#bfae88;font-weight:400}
body.trong-quan .nut-man,body.trong-quan .tt,body.trong-quan .avt,body.trong-quan .cgn,body.trong-quan:not(.mo-man):before{display:none}
.tui-quan{position:fixed;left:18px;bottom:14px;background:#140e08d9;color:#f4e6bd;padding:8px 20px;font:600 15px Alegreya,serif;box-shadow:inset 0 0 0 1.5px #c9a24e}
.luoi-nguoi{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.luoi-nguoi .the-nguoi{width:96px;height:124px}
@media(max-height:500px){
 .man{width:calc(100vw - 80px);height:calc(100vh - 34px);top:calc(50% - 10px)}.so-sanh{left:auto;right:4px;bottom:2px;transform:none}
 .hang-nguoi{padding:3px 5px;gap:3px}.the-nguoi{width:44px;height:52px}.the-nguoi span{display:none}.viec-moi{display:none}.ten-nut{font-size:15px;padding:5px 20px}
 .nha b{font-size:12px;padding:2px 14px}.long-den{top:52px;width:40px;font-size:13px;padding:8px 0}.ra{font-size:12px;padding:4px 10px 4px 14px}
 .loi-moi{font-size:12px;padding:4px 8px}.bien{font-size:12px;padding:5px 10px}.ke{gap:6px;padding:8px;font-size:11px}.ke .vat{width:44px}
}`;
document.head.insertAdjacentHTML('beforeend',`<style>${CSS}</style>`);

window.canhHtml=()=>{
  const c=st.gd===1, n=NOI[noi];
  document.body.classList.toggle('trong-quan',!!n);
  if(!n){
    const ds=c?DAN:DAN.slice(0,3);
    return `<div class="phong" style="background-image:url(xem/truyen/nen_thon_pho.webp)"></div><div class="ten-nut">Thôn Thanh Hà</div>
     ${Object.entries(NOI).filter(([k])=>c||k==='tuu'||k==='y'||k==='cho').map(([k,v])=>`<button class="nha" data-noi="${k}" style="left:${v.x}%;top:${v.y}%;height:${v.h}vh"><img src="${D}nha_${k}.webp" alt=""><b>${v.ten}</b></button>`).join('')}
     <div class="hang-nguoi">${ds.slice(0,6).map(the).join('')}<button class="mo-rong" data-pop="dan">Xem cả ${ds.length}</button></div>
     <div class="viec-moi"><b>Việc đang chờ</b>${c?'Vượt ngưỡng 50 %<br>Hẹn Lâm Tiểu Nhu tháng sau':'Kiếm cái ăn trong tháng'}</div>`;
  }
  return `<div class="phong" style="background-image:url(${D}canh_${noi}.webp)"></div><button class="ra" data-ra>Quay lại</button>
   <div class="long-den">${n.ten.split(' ').join('<br>')}</div>
   ${n.viec.map(([t,x,y])=>`<button class="nut bien" style="left:${x}%;top:${y}%">${t}</button>`).join('')}
   ${n.hang?`<div class="ke">${n.hang.map(h=>`<div><span class="vat"><img src="xem/truyen/d_sach.webp" alt=""></span>${h[0]}<small>${h[1]} · ${h[2]} bạc</small><button class="nut">Đổi</button></div>`).join('')}</div>`:''}
   <div class="chu-quan"><img class="nguoi-q" src="xem/npc_quay/${n.chu}.webp" alt=""><img class="quay" src="${D}quay.webp" alt=""></div>
   <div class="tui-quan">${c?'Bạc 620 · Tinh lực 74/130':'Bạc 15 · Tinh lực 80/105'}</div>
   <div class="loi-moi"><small>${n.vai}</small>${n.chao}</div><button class="nut son hoi-tham" data-pop="hoi">Hỏi thăm</button>`;
};
POP.dan=['Người ở đây',()=>`<div class="luoi-nguoi">${(st.gd===1?DAN:DAN.slice(0,3)).map(the).join('')}</div>`];
POP.hoi=['Khách quan cần hỏi gì?',()=>`<div class="nutr" style="flex-direction:column">${HOI.map(h=>`<button class="nut">${h}</button>`).join('')}</div>`];
addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return; if(b.dataset.noi){noi=b.dataset.noi; ve();} else if(b.hasAttribute('data-ra')){noi=''; ve();}});
// nạp trước trình nghe của trang: Esc rời quán khi không có menu / bảng đè
addEventListener('keydown',e=>{if(e.key==='Escape'&&noi&&!st.man&&!document.querySelector('.pop.mo')){noi=''; ve();}});
window.canhNoi=k=>{noi=NOI[k]?k:''; ve();};
window.canhMat=async()=>{for(const [ten,cv,gioi,tuoi] of DAN){const x=await Ghep2.ve({id:ten,ten,cv,gioi,tuoi},'toan'); MATDAN[ten]=`<img src="${x.toDataURL('image/webp',.85)}" alt="">`;} ve();};
})();
