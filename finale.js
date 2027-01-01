'use strict';
window.lantingChapter=(()=>{
 const storeKey='lanting.chapter1.v1';
 const names=['最后一班车','无人应答','归途'];
 let progress={step:0,ends:[]},dialog,screen,scroll,tab=0,selected=[],timer,frame;
 const get=s=>dialog.querySelector(s);
 const button=(action,label,style='')=>'<button type="button" class="'+style+'" data-act="'+action+'">'+label+'</button>';
 const para=arr=>arr.map(s=>'<p>'+s+'</p>').join('');
 const mark='<span class="ltMark">兰溪乡邮</span>';
 function load(){
  try{
   const v=JSON.parse(localStorage.getItem(storeKey));
   if(v&&[0,1,2].includes(v.step)&&Array.isArray(v.ends))progress=v;
  }catch{}
 }
 function save(){try{localStorage.setItem(storeKey,JSON.stringify(progress))}catch{}}
 function stop(){
  clearTimeout(timer);cancelAnimationFrame(frame);
 }
 function close(){
  stop();dialog.close();dialog.remove();dialog=null;
 }
 function open(){
  if(dialog?.open||!nightLetter.read())return;
  load();tab=0;selected=[];
  dialog=document.createElement('dialog');
  dialog.id='ltChapter';dialog.setAttribute('aria-label','兰亭村 · 第一章');
  dialog.innerHTML='<div class="ltScreen"></div>';
  document.body.append(dialog);
  screen=get('.ltScreen');
  dialog.onclick=handle;
  dialog.oncancel=e=>{e.preventDefault();close()};
  dialog.addEventListener('keydown',e=>e.stopPropagation());
  dialog.showModal();
  if(progress.step===2)library();else investigation();
 }
 function page(id,label,content,back='close',aside=''){
  stop();
  screen.className='ltScreen lt-'+id;
  screen.innerHTML='<div class="ltBar">'+button(back,'‹ <span>'+(back==='close'?'返回':'档案')+'</span>','ltBack')+'<strong>'+label+'</strong>'+aside+'</div><div class="ltBody" tabindex="-1">'+content+'</div>';
  scroll=get('.ltBody');scroll.focus({preventScroll:true});
 }
 const record=(sub,head,html,foot='')=>'<section class="ltSheet"><div class="ltSub">'+sub+'</div><h3>'+head+'</h3>'+html+(foot?'<div class="ltFoot">'+foot+'</div>':'')+'</section>';
 function table(rows){
  return '<table>'+rows.map((r,i)=>'<tr>'+r.split('|').map(x=>i?'<td>'+x+'</td>':'<th>'+x+'</th>').join('')+'</tr>').join('')+'</table>';
 }
 const files=[
  record('随车底联　/　01.04','北坳旧站发车簿',
   table(['挂钟|车号|交接签字','02:52|乙 06|何永昌','03:05|乙 17|何永昌','03:12|丙 17|罗文斌'])+
   '<p>方芹在靠窗那页画了个圈。出站压线时，车载机自动报站，发车簿则用值班室挂钟记时。</p><p class="ltPen">签字的是交钥匙的人。开车的人要看排班，别跟我一样认错。</p>','票据与报站录音一并存查'),
  record('机务室　/　LT-04','最后一次对钟',
   '<p>陈实的录音开头只有半句报站。文件写入时，机内显示 03:12:04。</p>'+table(['同一时刻','机内时间　21:05','值班挂钟　20:58'])+
   '<p>拆站时交回的是空壳。方芹认出了原来那台机器，固定在一辆车挡风玻璃下面，表针始终快着相同的分钟数。</p>','记录精确到分，秒数舍去'),
  record('车队联　/　01.04','凌晨班驾驶员排班',
   table(['车号|原排司机','乙 06|孙建国','乙 17|罗文斌','丙 17|何永昌'])+
   '<p class="ltPen">补记　02:55 起，乙组两车司机互换，丙组照旧。04:00 交还钥匙。</p><p>纸的下半截是旧车报废登记。三辆车都盖了同一枚章。</p><div class="ltStamp">已停运</div>','核准人　周德茂')
 ];
 const second=[
  record('林遥　/　未刊调查稿','一条招徕游客的帖子',
   '<p>我是《临雾晚报》的林遥，陈实以前坐我对面。收到退件后，我把失踪者家属留存的行程一张张铺在了他桌上。</p>'+
   '<p>三人都收藏过花语论坛“小桥听雨”的游记。推广款收款人是罗文斌。三张入住单的经手人是桥头农家乐老板何永昌。三趟夜车，都是孙建国开的。</p>'+
   '<p>神秘小驴友终于肯署名了。他叫陆川，是从那辆车上逃出来的幸存者。听到录音里叫陈诺的那一声，他说，车上放的是提前录好的点名声。</p>',
   '随稿附有两份证词和一张交接单'),
  record('方芹、陆川　/　证词节录','桥下的两声敲击',
   '<p>方芹说，2014 年周德茂以发展旅游的名义开通了班车。2017 年第一个游客失踪，2019 年北坳停运，2022 年一名老司机离奇死亡。她开始把底联夹进交班册。2025 年后山被封了。</p>'+
   '<p>“蓝袋子里还装着小陈的录音笔。他说敲两下是跟哥哥约好的。那晚我在桥下等，听见敲了两下，没见他回来。”</p>'+
   '<p class="ltPen">陆川画了条溪。车过桥后一直留在东岸。窗外能看见两根并排的高烟囱，只有靠旧窑的房子才看得见。</p>',
   '东岸有两处仓房，旧窑两岸各有一座'),
  record('复写纸　/　1 月 4 日','“接待费”原始交接单',
   table(['登记姓名|记录','许明远　等三人|前批，待转出','陈实　记者|补入，第四人','接车　孙建国|后山交接','核款　周德茂|四人，按人结算'])+
   '<p>底联上的字比表面那张多了一行。林遥用侧光照了很久，读出了“买方六日清晨来接人”。</p>'+
   '<p>报站器连着外接电源，循环播放点名。陈实在车窗的反光里看见三人被押下另一侧车门。他发现的，是一桩人口贩卖案。村长周德茂是主谋，滑坡通告是他用来封锁后山的借口。</p>',
   '最后一栏　与前三人同一处仓房')
 ];
 const places=['西岸旧窑','东岸木场','西岸木场','东岸旧窑'];
 function siteMap(){
  return '<div class="ltChart"><div class="ltMapLabel">后山地籍图　·　上北下南　↑</div><div class="ltPlots"><svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M90 -8Q212 52 144 106T165 212" stroke="#77979a" fill="none" stroke-width="15"/><path d="M-10 93L310 112M255 -10L24 210" fill="none" stroke="#9a8b68" stroke-width="3" stroke-dasharray="4 3"/><path d="M130 96l37 3v12l-37 -3Z" fill="#a37a55"/></svg>'+places.map((x,i)=>button('place'+i,'<small>0'+(i+1)+'</small>'+x,'ltPlot')).join('')+'</div></div>';
 }
 function investigation(){
  const late=progress.step>0;
  const labels=late?['调查稿','两份证词','交接单']:['发车簿','录音','排班表'];
  const tabs=labels.map((x,i)=>button('tab'+i,x,'ltTab')).join('');
  const quiz=late?'<h3>陈实被带到了哪里？</h3><p>把陆川的两处地标对到地图上，标记唯一符合证词的仓房。</p>'+siteMap():
    '<h3>找出录音里的那趟车</h3><p>选择车号和当时实际开车的人。</p>'+[['乙 06','乙 17','丙 17'],['何永昌','罗文斌','孙建国']].map((options,row)=>'<div class="ltFields">'+options.map((x,i)=>button('pick'+row+i,x,'ltPick')).join('')+'</div>').join('');
  page('case','北坳客运档案','<div class="ltFileHead">'+mark+'<small>第 '+(late?'二':'一')+' 卷　/　共二卷</small></div><div class="ltTabs">'+tabs+'</div><div class="ltDoc"></div><section class="ltQuiz">'+quiz+'<div class="ltError" role="status"></div>'+button('verify',late?'确认地点，合并证据':'核对原始记录','ltGo')+'<details><summary>查看方芹留下的提示</summary><p>'+(late?'先用溪流分出东西岸，再看两根烟囱对应哪一类建筑。':'把报站器的时间拨慢七分钟，再用挂钟查车号。注意换班从哪一分钟生效。')+'</p></details></section>');
  see(tab);paint();
 }
 function see(i){
  tab=i;
  get('.ltDoc').innerHTML=(progress.step?second:files)[tab];
  dialog.querySelectorAll('.ltTab').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
 }
 function paint(){
  dialog.querySelectorAll('.ltPick,.ltPlot').forEach(el=>{
   const key=el.dataset.act;
   el.setAttribute('aria-pressed',String(selected[key.startsWith('pick')?+key[4]:0]===+key.at(-1)));
  });
  get('.ltError').textContent='';
 }
 function verify(){
  const error=get('.ltError'),late=progress.step===1;
  if(selected[0]==null||(!late&&selected[1]==null)){error.textContent=late?'请先在图上标记仓房。':'还需要一个车号和一位驾驶员。';return}
  if(!late){
   if(selected[0]!==1){error.textContent='报站器与挂钟有时差，请核对底联。';return}
   if(selected[1]!==2){error.textContent='签字和驾驶是两回事。请查排班表下方的手写补记。';return}
   progress.step=1;save();selected=[];tab=0;investigation();return;
  }
  if(selected[0]!==3){error.textContent='这处地点无法同时看见证词中提到的景物。请再核对两份证词。';return}
  progress.step=2;save();flood();
 }
 function line(text,mine=false){
  return '<div class="ltLine'+(mine?' mine':'')+'"><span aria-hidden="true">陈</span><div>'+text+'</div></div>';
 }
 const invite='快来兰亭村玩吧';
 function flood(){
  page('wx','陈实','<div class="ltMessages" aria-live="off"><small>1 月 4 日　03:16</small>'+line('你人呢？',true)+'<small>1 月 4 日　07:20</small>'+line('电话怎么打不通？',true)+'<small>1 月 5 日　18:26</small>'+line('怎么手机号码注销了？',true)+'<small>1 月 5 日　18:29</small>'+line('你在哪儿啊？',true)+'<small>该帐号已注销，无法发送消息</small><small>刚刚</small></div>','library',button('skip','跳过','ltSkip'));
  const log=get('.ltMessages');
  let count=0;
  const delays=[1000,1000,1000,850,700,550,400,275,165,85];
  const reds=['#ececec','#f7e4e1','#ffcfcb','#ffb1aa','#ff938c','#ff756c','#ff5c55','#ff504a','#ff403c','#ff3838'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function append(){
   count++;
   log.insertAdjacentHTML('beforeend',line(invite));
   log.dataset.count=count;
   log.style.color=reds[Math.min(count-1,9)];
   if(count>=10)log.classList.add('ltRed');
   scroll.scrollTop=scroll.scrollHeight;
   if(count<10)timer=setTimeout(append,delays[count]);
   else torrent();
  }
  function torrent(){
   // The rows move at sub-row increments so identical messages never appear stationary.
   const row=log.lastElementChild, pitch=row.offsetTop-row.previousElementSibling.offsetTop;
   const start=performance.now();
   let sent=0;
   function stream(now){
    const elapsed=Math.min(2600,Math.max(0,now-start));
    const pos=elapsed*.013+elapsed*elapsed*.000003;
    const total=reduced?Math.floor(pos):Math.ceil(pos);
    if(total>sent){
     count+=total-sent;
     for(let n=0;n<Math.min(total-sent,30);n++){
      log.append(row.cloneNode(true));
      if(log.childElementCount>32)log.firstElementChild.remove();
     }
     log.dataset.count=count;
     sent=total;
     scroll.scrollTop=log.offsetHeight-scroll.clientHeight;
    }
    if(!reduced)log.style.transform='translateY('+((total-pos)*pitch)+'px)';
    if(elapsed<2600)frame=requestAnimationFrame(stream);
    else{
     log.style.transform='';
     screen.classList.add('ltCut');
     timer=setTimeout(choices,440);
    }
   }
   frame=requestAnimationFrame(stream);
  }
  timer=setTimeout(append,delays[0]);
 }
 function choices(){
  page('choice','陈实','<div class="ltChoices"><div class="ltSystem">刚刚的重复消息已消失</div>'+
   '<div class="ltEvidence">证据已合并　·　孙建国　/　东岸旧窑</div>'+
   '<div class="ltPlea">'+['哥？','你还在吗？','他们明天就要把我们带走了。','我不知道还能不能回家。','哥，我好害怕。'].map(x=>line(x)).join('')+'</div>'+
   '<div class="ltAnswers"><small>陈诺，你要怎么做？</small>'+
   ['你等着，我现在就去找你！','对不起，我真的不知道该怎么办。','别害怕，我已经找到证据了。'].map((s,i)=>button('end'+i,s)).join('')+'</div></div>','library');
 }
 function library(){
  page('library','兰亭村','<div class="ltLibrary"><div class="ltNightPic"></div><div class="ltSub">第一章　/　北坳旧站</div><h2>最后一趟车</h2><p>方芹的底联和陆川的证词已归档。手机上，那个灰了很久的头像又亮了起来。</p>'+
   button('replay','重看陈实的消息','ltGo')+button('skip','回到结局选择','ltAlt')+button('review','重读两卷客运档案','ltAlt')+
   '<div class="ltCollection">结局记录　'+progress.ends.length+' / 3</div>'+
   names.map((x,i)=>progress.ends.includes(i)?button('end'+i,'0'+(i+1)+'　'+x+'　›','ltUnlocked'):'<div class="ltLocked">0'+(i+1)+'　尚未解锁</div>').join('')+
   (progress.afterword?button('map','查看陆川的地图　›','ltUnlocked'):'')+
   '</div>');
 }
 function showEnding(i){
  if(!progress.ends.includes(i)){progress.ends.push(i);save()}
  const common='<div class="ltClosing"><small>第一章　/　结局 0'+(i+1)+'</small><h2>'+names[i]+'</h2></div>';
  const actions='<div class="ltEndButtons">'+button('skip','重新选择','ltAlt')+button('library','结局记录','ltAlt')+'</div>';
  const stories=[
   '<div class="ltScene ltBus"><div class="ltSub">1 月 5 日　23:40　/　村口</div><h2>末班车早就开走了。</h2>'+para(['陈诺没告诉任何人，独自赶到兰亭村。雾里亮起两盏车灯。一辆旧客车停在他面前。','“你就是陈实的哥哥吧？他让我来接你。”','司机俯身把车门推开，挡风玻璃下的数字钟快了七分钟。陈诺上了车。'])+
   '<div class="ltNews"><b>临雾晚报</b><small>1 月 9 日　·　民生现场</small><h3>兄弟二人先后在兰亭村失踪</h3>两人最后一次联系家人仅相隔一天。搜寻工作仍在进行。</div><div class="ltSub">同日　/　妈妈的手机</div><div class="ltSMS">您的联系人陈实手机号已注销。</div><div class="ltSMS">您的联系人陈诺手机号已注销。</div>'+common+actions+'</div>',
   '<div class="ltScene ltSilent"><div class="ltSub">1 月 6 日　07:12</div><h2>昨晚，你关了机。</h2><p>陈诺一夜没睡。天快亮的时候，他才敢再打开微信。聊天框里只剩下一条消息。</p>'+line('哥，妈做的红烧牛肉面，其实比这里好吃多了。')+
   '<p>他在输入框里敲了十几个字。按下发送，还是那个红色的感叹号。此后再也没有陈实的消息。</p><div class="ltSub">一年后　/　花语论坛</div><div class="ltForum"><small>✿　花语论坛　 ·　热帖 01</small><div class="ltPostPic"></div><h3>发现了一个超小众的宝藏旅游村庄！兰亭村两日游攻略</h3><p>小桥听雨　·　刚刚</p><hr>远山青　看起来不错，明天就出发！</div>'+common+actions+'</div>',
   '<div class="ltScene ltReturn"><div class="ltSub">1 月 6 日　05:46　/　东岸旧窑</div><h2>第四个人也出来了。</h2>'+para(['陈诺把底联、录音和证词交给警方。天刚亮，搜救队从后山旧窑带出许明远和另外两名游客，随后抬出一副担架。','陈诺听见两声很轻的敲击。他走到担架边，也在扶手上敲了两下。陈实睁开眼，朝他笑了。','周德茂、何永昌、孙建国、罗文斌先后落网。林遥把那篇压了很久的稿子寄到医院，署名一栏给陈实留了个空。'])+
   '<div class="ltHomeChat"><small>三个月后　·　陈实</small>'+['哥。','干嘛？','我的报道终于发表了！','恭喜啊，大记者。','晚上回家吃饭不？','吃什么？','妈说给我们做红烧牛肉面。','好，等我回家。'].map((t,j)=>line(t,j%2===1)).join('')+'</div>'+common+'<div class="ltAfter" role="status"></div>'+actions+'</div>'
  ];
  page('end',names[i],stories[i],'library');
  if(i===2)afterword();
 }
 function afterword(){
  const after=get('.ltAfter');
  const due=Date.now()+10000;
  function tick(){
   const remaining=Math.ceil((due-Date.now())/1000);
   if(remaining>0){
    after.textContent='片尾　·　'+remaining+' 秒';
    timer=setTimeout(tick,Math.min(1000,Math.max(1,due-Date.now())));
    return;
   }
   progress.afterword=true;save();
   after.innerHTML=button('map','花语论坛　·　神秘小驴友发来一张地图　›');
   const alert=document.createElement('button');
   alert.className='ltPush';alert.dataset.act='map';
   alert.innerHTML='<span>✿</span><div><small>花语论坛　·　现在</small><strong>神秘小驴友</strong>你弟弟救出来了吧？</div><i>›</i>';
   screen.append(alert);
  }
  tick();
 }
 function chart(){
  const pins=[[68,56,'白石渡'],[218,48,'榆溪'],[299,119,'镜湖'],[272,231,'雾岭'],[119,253,'下洄'],[49,167,'柳泉'],[159,146,'兰亭村']];
  const contours=[0,1,2,3,4,5,6,7].map(i=>'<path d="M-20 '+(44+i*10)+' Q66 '+(-5+i*8)+' 127 '+(39+i*9)+' T240 '+(26+i*8)+' T380 '+(49+i*9)+' M-10 '+(198+i*10)+' Q93 '+(171+i*11)+' 155 '+(206+i*10)+' T375 '+(177+i*10)+'"/>').join('');
  return '<svg viewBox="0 0 350 308" role="img" aria-label="兰亭村已被划掉，周边还有六处被红笔圈起的村庄">'+
   '<rect width="350" height="308" fill="#e1d7b9"/><g stroke="#a59976" opacity=".53" fill="none">'+contours+'</g>'+
   '<path d="M96 -5Q240 62 134 133T226 313" stroke="#839f9a" stroke-width="9" fill="none"/><path d="M-5 192L68 56 218 48 299 119 272 231 119 253 49 167 159 146 299 119M159 146L68 56M159 146L272 231" fill="none" stroke="#82765f" stroke-dasharray="5 3"/>'+
   pins.map(([x,y,n],i)=>'<g transform="translate('+x+' '+y+')"><rect x="-25" y="-10" width="50" height="20" fill="#e1d7b9"/><text fill="#2b342e" font-size="14" text-anchor="middle" y="5">'+n+'</text><g fill="none" stroke="#9e3022" stroke-width="2.8" transform="rotate('+(i%2?12:-12)+')">'+(i===6?'<path d="M-37 -14L35 14M-31 23L36 -20"/>':'<ellipse rx="32" ry="21"/><path d="M-29 -5Q-23 -26 13 -21"/>')+'</g></g>').join('')+
   '<text x="14" y="296" fill="#63593c" font-size="10">临雾县　/　旧客运支线　　示意图</text></svg>';
 }
 function epilogue(){
  page('map','神秘小驴友','<div class="ltEpilogue"><small>花语论坛　/　陆川的私信</small>'+para(['你弟弟救出来了吧？','那就好。','不过，你有没有想过一件事情？','周德茂只负责兰亭村。','那些被送走的人，究竟被送去了哪里？'])+
   '<div class="ltAtlas">'+chart()+'</div><div class="ltClosing"><small>兰亭村</small><h2>第一章　完</h2></div>'+button('library','结局记录','ltAlt')+'</div>','library');
 }
 function handle(event){
  const btn=event.target.closest('[data-act]');if(!btn)return;
  const act=btn.dataset.act;
  if(act==='close')close();
  else if(act==='library')library();
  else if(act.startsWith('tab'))see(+act.at(-1));
  else if(act.startsWith('pick')){selected[+act[4]]=+act[5];paint()}
  else if(act.startsWith('place')){selected[0]=+act.at(-1);paint()}
  else if(act==='verify')verify();
  else if(act==='skip')choices();
  else if(act==='review')page('case','北坳客运档案',files.concat(second).join('<br>')+button('library','返回结局记录','ltGo'),'library');
  else if(act==='replay')flood();
  else if(act.startsWith('end'))showEnding(+act.at(-1));
  else if(act==='map')epilogue();
 }
 return {open};
})();
