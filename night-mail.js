// Game-only mail. Keep the original delivery flag for returning players.
const nightLetter=(()=>{
 const key='lanting.night.reply.v1';
 let delivered=false;
 function read(){
  try{delivered=delivered||Number(localStorage.getItem(key))>0}catch{}
  return delivered;
 }
 function deliver(){
  if(read())return;
  delivered=true;
  try{localStorage.setItem(key,'1')}catch{}
 }
 function mount(host){
  if(!read()){host.replaceChildren();return}
  host.innerHTML='<article class="nightLetter"><small>兰溪乡邮　/　延迟投递　·　1 月 5 日</small><h3>哥，别坐那趟车</h3><p>陈实　寄给　陈诺</p><hr><p>哥，给你寄这封信的人叫方芹。你要是看到了，说明她把那只蓝袋子送出去了。</p><p>还记得妈那台旧录音机吗？我小时候偷偷录了你叫我的声音，放在柜子里骗她你没出门。今天我在山上听到自己喊“上车”，跟那时候一模一样。</p><p>我查到了那三个人的名字。方姨把车队的底联藏在交班册里。看原件，别看他们后来抄的那份。尤其是那行换班的小字。</p><p>还有，要是我的号突然给你发消息，叫你来兰亭村，千万别信。</p><p class="signChen">陈实　1 月 4 日凌晨</p><button type="button" class="openCase"><span>附</span><b>北坳客运档案<small>方芹移交　·　共两卷</small></b><i>›</i></button></article>';
  host.querySelector('.openCase').onclick=()=>{
   // A same-origin in-game browser hands the scene to the full phone.
   try{
    if(parent!==window&&parent.document.getElementById('localSite')?.contentWindow===window&&parent.lantingChapter){
     parent.lantingChapter.open();return;
    }
   }catch{}
   window.lantingChapter.open();
  };
 }
 return {read,deliver,mount};
})();
