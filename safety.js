'use strict';
const $=id=>document.getElementById(id);
const popup=$('content'), modal=document.querySelector('dialog');
const docs={
 closure:['关于封闭兰亭以北山路的通告','01-05',[
 '1月3日傍晚，后山北坡发生山体滑坡，塌方一直延伸到旧站的石阶。木栅以内划为禁区，禁止进入。开放时间另行公告。',
 '游客可沿兰溪东岸到兰亭，抵达亭前请原路返回。沿路新装的白灯用于照明，红布条不属于本次布设的路标。',
 '山路已封闭，近期请勿循报站声寻找车站。村里唯一的客运站点是新桥头。'
 ],'fence',0],
 notice:['旧站报站器异常启动，征集存根','01-04',[
 '1月4日凌晨，值班室收到一段自动上传的报站录音。来电设备编号与北坳旧候车亭相符。该站拆除时，报站器已交回库房。',
 '录音按旧班次归档。值班员在检修簿夹页中找到一张当班照片，照片里，兰亭北柱上系着红布。',
 '需要核听的村民，请查阅旧时刻表和红布候车约定，按当班实际发车时刻调出存根。'
 ],'archive'],
 ribbon:['兰亭北柱上的红布是做什么的？','01-03',[
 '“那布是给司机看的。”竹灯铺的方师傅说，当年山路窄，乘客跑到兰亭就能望见山坳里的车顶，司机却看不见石阶上的人。',
 '大家便商量好，赶末班车的人可以在北柱上系条红布。只要有布，司机一律比时刻表晚五分钟发车，不论还有几个人。',
 '旧站撤掉以后，谁也没再用过这规矩。昨天早上，我又在柱子上看见一条。打的是我以前教徒弟的那种结。'
 ],'schedule',0],
 schedule:['新桥头与北坳旧站班次对照表','12-29',[
 '新桥通车后，客运班车不再开往北坳。现行班次在新桥头上客，早班 07:30，末班 16:30，准点发车。',
 '北坳旧候车亭（已停用）　早班 06:45，末班 16:15。这里抄的是原定时刻，遇有候车信号时，值班簿另记实际发车时间。',
 '旧站来回只有一条路。新桥头的站牌换过两次，末班车也改过点，请不要拿今天的时刻去翻旧账。'
 ],'ribbon',1],
 post:['原邮政代办点旧址说明','12-23',[
 '有人寄来老照片，问那扇带投信口的木窗还在不在。它还在新桥往北的第一道弯。如今木窗后面挂着一排竹灯，门牌上写的是“竹灯铺”。',
 '以前司机每天在这里捎上邮袋，再去兰亭看候车信号。溪畔小院是后来盖的，老照片里那片地方还是晒谷场。'
 ],'light',2],
 fence:['北坡木栅巡查单','01-04',[
 '02:40　两道封条均完好。石阶下方留有一串泥脚印，从亭子一直走到栅栏前。',
 '复查时发现，脚印前掌的花纹朝着兰亭。也就是说，那人是从木栅这边走回来的。',
 '交班补记　没有找到另一串上山的脚印。'
 ],'closure'],
 light:['竹灯铺门外的灯亮了两次','01-04',[
 '03:06　巡查员经过原邮政代办点，门窗都关着，投信口上方的灯却连亮两次。门里传出一声“收件”。',
 '方师傅白天来开门，在木窗底下找到一截纸票。纸票一角缺了一块，背面写着“翻过来，对着灯”。'
 ],'guide',2],
 bag:['兰溪东岸拾获物品登记','01-04',[
 '05:46　东岸第三块路碑下发现一个透明防水袋。袋中有旧式打孔票的副联和一只空的记者证套。袋口用红布扎紧。',
 '证套内夹着一张画了眼镜小人的小纸片。纸片上只有一行铅笔字。',
 '“哥，要是你先听到了，千万别替我应声。”'
 ],'archive'],
 guide:['纸质存根查验办法','12-18',[
 '一、先核实旧站当班的实际发车时刻。红布候车的班次另有约定，值班摘录和时刻表要一起看。',
 '二、用当年的接驳顺序复核线路。旧称和现名可以在站内搜索，输入“邮政”就能查到代办点。',
 '三、票根的印字面朝上，缺角应在左上方。将打孔副联翻到同一面，贴在印字面上，迎光逐行抄下孔里的数字。四个数就是报站录音的时分。'
 ],'archive']
};
const shots=[['兰亭北侧柱上的红布条','ribbon','100% 100%'],['新桥头 · 村内班车停靠点','schedule','0 0'],['竹灯铺 · 原邮政代办点','post','100% 0']];
const steps=['班次','线路','票根'];
let step=0,route=[],flipped=false,lit=false,stack=[],page='',query='',draft='';
const saveKey='lanting.oldStop.progress.1';
try{const saved=Number(localStorage.getItem(saveKey));if([1,2,3].includes(saved))step=saved}catch{}
function progress(){
 document.querySelector('.odd time').textContent=step===3?'03:12':'03:—';
 document.querySelector('.odd small').textContent=step===3?'已复核　›':'待复核　›';
 $('progress').textContent=step===3?'查验完成':step+' / 3 已复核';
 $('recordTitle').textContent=['复核旧站报站记录','复核旧站接驳线路','查验打孔票根','查看旧站录音转写稿'][step];
 $('recordDesc').textContent=step===3?'编号 LT-0104 · 转写稿已恢复':'编号 LT-0104 · 附件 3 份';
}
progress();
const link=(key,label)=>'<button class="line" data-open="'+key+'">'+label+'<span>›</span></button>';
const row=key=>'<button class="entry" data-open="'+key+'"><span>'+docs[key][0]+'</span><time>'+docs[key][1]+'</time></button>';
$('articles').innerHTML=['closure','notice','ribbon','schedule','post'].map(row).join('');
document.querySelectorAll('.dots button').forEach((b,i)=>b.onclick=()=>{
 document.querySelectorAll('.dots button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 const [label,id,pos]=shots[i];
 document.querySelector('.shot').dataset.open=id;
 $('caption').textContent=label;
 document.querySelector('.photo').style.backgroundPosition=pos;
});
function show(key,back=false){
 if(!back&&modal.open&&page!==key){
  if(key==='archive')stack=[];else stack.push([page,modal.scrollTop]);
 }
 page=key;
 if(!modal.open)modal.showModal();
 $('close').focus({preventScroll:true});
 $('back').style.visibility=stack.length?'visible':'hidden';
 $('title').textContent=key==='find'?'站内搜索':key==='archive'?'旧站资料室':'安全服务站';
 modal.scrollTop=0;
 if(key==='find'){
  popup.innerHTML='<form class="form" id="search"><input aria-label="站内关键词" maxlength="40" placeholder="搜公告、地名、巡查记录" type="search"><button class="primary">查找</button></form><div id="matches" aria-live="polite"></div>';
  const input=$('search').querySelector('input');
  input.value=query;
  function search(){
   query=input.value;
   const term=query.trim().replace(/\s/g,'');
   const hits=Object.keys(docs).filter(id=>docs[id].slice(0,3).flat().join('').replace(/\s/g,'').includes(term));
   $('matches').innerHTML=hits.length?hits.map(row).join(''):'<p>查无记录。可以试试“红布”或“旧站”。</p>';
  }
  input.oninput=search;$('search').onsubmit=e=>{e.preventDefault();input.blur();search()};search();input.focus();return;
 }
 if(key==='archive'){archive();return}
 const [title,date,paragraphs,next,photo]=docs[key];
 popup.innerHTML='<h3>'+title+'</h3><div class="meta">兰亭村安全服务站　·　'+date.replace('-','月')+'日</div>'+
 (photo===undefined?'':'<figure role="img" aria-label="'+shots[photo][0]+'" style="background-position:'+shots[photo][2]+'"></figure>')+
 paragraphs.map(p=>'<p>'+p+'</p>').join('')+
 (next!=='archive'?link(next,docs[next][0]):'')+link('archive','进入旧站资料室');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open]');
 if(b)show(b.dataset.open);
});
$('close').onclick=()=>modal.close();
$('back').onclick=()=>{
 if(!stack.length)return modal.close();
 const [key,y]=stack.pop();show(key,true);modal.scrollTop=y;
};
modal.onclose=()=>{stack=[];page=''};
modal.onclick=e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
};
function tips(first,second){
 return '<details class="hint"><summary>查看值班员的提示</summary><div>'+first+'</div><details><summary>再看一条</summary><div>'+second+'</div></details></details>';
}
function form(label){
 return '<form id="verify" class="form"><input aria-label="'+label+'" placeholder="'+label+'" autocomplete="off" inputmode="numeric" enterkeyhint="done" maxlength="7"><button class="primary">查验</button></form><div id="error" class="err" role="status"></div>';
}
function advance(){
 step++;draft='';stack=[];route=[];flipped=lit=false;
 try{localStorage.setItem(saveKey,String(step))}catch{}
 progress();show('archive',true);
}
function archive(){
 const bar='<div class="steps">'+steps.map((s,i)=>'<span class="'+(i<=step?'on':'')+'">'+(i<step?'✓ ':'0'+(i+1)+' ')+s+'</span>').join('')+'</div>';
 popup.innerHTML=bar+[
  '<h3>那天，末班车几点离站？</h3><p>档案袋里只剩半页班次表。边上有一行红字，“北坳末班，北柱有布，按老规矩等了人。”</p><p class="mini">请填写旧站实际发车时刻，使用 24 小时制。</p>'+form('四位时分，例如 0830')+link('schedule','附件一　班次对照表')+link('ribbon','附件二　关于北柱的口述')+tips('找到北坳停用前的末班时间。新桥头是现在的车站。','见到红布，司机要在原定发车时间上加五分钟。'),
  '<h3>复原旧站接驳路线</h3><p>16:20 的存根背面写着，“从桥上发车，带上邮袋，去看柱上的信号，最后到山坳里掉头。”</p><p class="mini">按顺序点选下图中的四个地点。旧地名请查下方附件。</p><div class="route" id="route"></div><div class="selection"><span id="selection" aria-live="polite"></span><button class="choice" id="undo">撤回</button></div><button class="primary wide" id="submitRoute">核对路线</button><div class="err" id="error" role="status"></div>'+link('post','附件三　原邮政代办点旧址')+link('ribbon','重读北柱的口述')+tips('起点在溪上，终点是拆掉的旧候车亭。','代办点的木窗还在竹灯铺，红布系在兰亭北柱。'),
  '<h3>核对夜班票根</h3><p>北坳的票箱里多了一张 1 月 4 日的车票。副联被反贴在票根上，四个孔能对出报站的时间。</p><p class="mini">底票缺角在左上。翻转副联对齐缺角，再对光查看，从上往下读孔里的数字。</p><div id="stub"></div><div class="tools"><button class="choice" id="flip">左右翻面</button><button class="choice" id="lamp">对光查看</button></div>'+form('输入报站时分')+tips('只翻动上层的打孔副联，底票数字保持不动。','缺角在左上时，第一行看第二格。凌晨的小时数别漏掉开头的 0。'),
  '<div class="stamp">存根查验通过</div><h3>北坳旧站 · 报站录音转写</h3><div class="meta">1 月 4 日　03:12　／　设备 LT-04</div><div class="transcript"><p><time>03:12:04　自动报站</time>北坳到了。请带好随身物品。</p><p><time>03:12:11　男声，近处</time>哥，我是陈实。你听见没有？刚才那三个人，司机每叫一个名字，就有一个人答“到”。</p><p><time>03:12:23　男声，近处</time>我一直盯着车门。一个人都没下来。可那三张座位，全空了。</p><p><time>03:12:31　扩音器</time>下一位，陈诺。</p><p><time>03:12:34　男声，近处</time>哥，别答应。哪怕是我的声音。</p></div><p class="mini">交班备注　录音末尾有两声敲击。拆站时带回来的那台报站器，电池仓里一直是空的。</p>'+link('bag','查看同日拾获物品')+'<button id="again" class="secondary wide">重新查验</button>'
 ][step];
 if(step===3){
  $('again').onclick=()=>{
   $('again').textContent='确定清除这三步进度？再点一次确认';
   $('again').onclick=()=>{step=-1;advance()};
  };return;
 }
 if(step===1){drawRoute();return}
 if(step===2){
  drawStub();
  $('flip').onclick=()=>{flipped=!flipped;drawStub();$('error').textContent=''};
  $('lamp').onclick=()=>{lit=!lit;drawStub();$('error').textContent=''};
 }
 const input=$('verify').querySelector('input');
 input.value=draft;input.oninput=()=>{draft=input.value;$('error').textContent=''};
 $('verify').onsubmit=e=>{
  e.preventDefault();
  const val=input.value.normalize('NFKC').replace(/[:\s]/g,'');
  if(!/^\d{4}$/.test(val))return $('error').textContent='请填四位时分，不足两位的小时要补 0。';
  if(step===2&&(!lit||!flipped))return $('error').textContent='请先将缺角对到左上，再对光查看。';
  if(val!==(step===0?'1620':'0312')){
   $('error').textContent=step===2?'录音时间不符，请逐行读出圈中的数字。':val==='1615'?'这是原定时刻。那天司机看到了什么？':val==='1630'?'这是新桥头的班次，请查北坳旧站。':'没有这一班的存根，请核对时刻和候车信号。';return;
  }
  input.blur();advance();
 };
}
const stops=['溪畔小院','兰亭','新桥','北坳','村口','竹灯铺'];
const points=[[80,50],[48,35],[50,82],[78,15],[17,72],[20,38]];
const path=[2,5,1,3];
function drawRoute(){
 $('route').innerHTML='<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 140Q50 110 100 150T197 159T310 182" stroke="#99c9cc" stroke-width="18" fill="none"/><path d="M52 144L150 164 60 76 144 70 234 30M150 164L240 100 144 70M60 76L52 144" stroke="#9b9678" stroke-width="3" fill="none" stroke-dasharray="4 3"/><polyline stroke="#b4512d" fill="none" stroke-width="4" points="'+route.map(n=>[points[n][0]*3,points[n][1]*2].join(',')).join(' ')+'"/></svg>'+
 stops.map((s,i)=>'<button aria-pressed="'+route.includes(i)+'" style="left:'+points[i][0]+'%;top:'+points[i][1]+'%" data-stop="'+i+'">'+s+'</button>').join('');
 $('selection').textContent=route.length?route.map(n=>stops[n]).join(' → '):'尚未选择站点';
 $('undo').disabled=!route.length;
 $('undo').onclick=()=>{route.pop();$('error').textContent='';drawRoute()};
 $('route').onclick=e=>{
  const b=e.target.closest('[data-stop]');if(!b)return;
  const n=Number(b.dataset.stop),i=route.indexOf(n);
  if(i>=0)route.splice(i,1);else if(route.length<4)route.push(n);else return $('error').textContent='已选满四站，点站名可移除。';
  $('error').textContent='';drawRoute();
 };
 $('submitRoute').onclick=()=>{
  if(route.length!==4)return $('error').textContent='需要按顺序选出四个站点。';
  const wrong=route.findIndex((n,i)=>n!==path[i]);
  if(wrong>=0)return $('error').textContent='第 '+(wrong+1)+' 站和存根上的描述不符。';
  advance();
 };
}
function drawStub(){
 const digits=['6058','1943','1726','4829'],holes=[1,3,0,2];
 $('stub').innerHTML='<div class="stub '+(flipped?'aligned':'')+'"><b>北坳客运　·　存根联</b><div class="cells '+(lit?'lit':'')+'">'+digits.map((row,i)=>Array.from(row,(n,j)=>'<span class="'+((flipped?j:3-j)===holes[i]?'hole':'')+'">'+(lit?n:'·')+'</span>').join('')).join('')+'</div><small>副联缺角在'+(flipped?'左':'右')+'上　／　'+(lit?'透光':'遮光')+'</small></div>';
 $('flip').setAttribute('aria-pressed',String(flipped));$('lamp').setAttribute('aria-pressed',String(lit));
 $('lamp').textContent=lit?'收起灯光':'对光查看';
}
