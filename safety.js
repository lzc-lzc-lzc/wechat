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
 '照片背面盖着“末班”二字。班车簿上原定时刻被划去，只留下司机按手印的地方。'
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
 '方师傅白天来开门，在木窗底下找到一截纸票。纸票一角缺了一块，背面写着“翻过来，对着灯”。东岸送来的打孔副联刚好能覆在上面。'
 ],'guide',2],
 bag:['兰溪东岸拾获物品登记','01-04',[
 '05:46　东岸第三块路碑下发现一个透明防水袋。袋中有旧式打孔票的副联和一只空的记者证套。袋口用红布扎紧。',
 '证套内夹着一张画了眼镜小人的小纸片。纸片上只有一行铅笔字。',
 '“哥，要是你先听到了，千万别替我应声。”',
 '移交备注　副联已送至竹灯铺，与窗口下的底票一并查验。'
 ],'archive'],
 guide:['纸质存根查验办法','12-18',[
 '一、先核实旧站当班的实际发车时刻。红布候车的班次另有约定，值班摘录和时刻表要一起看。',
 '二、用当年的接驳顺序复核线路。旧称和现名可以在站内搜索，输入“邮政”就能查到代办点。',
 '三、票根的印字面朝上，缺角应在左上方。将打孔副联翻到同一面，贴在印字面上，迎光逐行抄下孔里的数字。四个数就是报站录音的时分。'
 ],'archive']
};
const shots=[['兰亭北侧柱上的红布条','ribbon','100% 100%'],['新桥头 · 村内班车停靠点','schedule','0 0'],['竹灯铺 · 原邮政代办点','post','100% 0']];
let step=0,flipped=false,lit=false,stack=[],page='',query='';
const saveKey='lanting.oldStop.progress.1';
try{const saved=Number(localStorage.getItem(saveKey));if([1,2,3].includes(saved))step=saved}catch{}
syncSheets();
function progress(){
 document.querySelector('.odd time').textContent=step===3?'03:12':'03:—';
 document.querySelector('.odd small').textContent=step===3?'已复核　›':'待复核　›';
 $('progress').textContent=step===3?'查验完成':step+' / 3 已复核';
 $('recordTitle').textContent=step===3?'查看旧站录音转写稿':'旧站存根清册';
 $('recordDesc').textContent=step===3?'编号 LT-0104 · 转写稿已恢复':'编号 LT-0104 · 客运存档';
}
progress();
const link=(key,label)=>'<button class="line" data-open="'+key+'">'+label+'<span>›</span></button>';
const row=key=>'<button class="entry" data-open="'+key+'"><span>'+docs[key][0]+'</span><time>'+docs[key][1]+'</time></button>';
installGazette();
$('articles').innerHTML=editions.slice(0,5).map(row).join('');
markRead();
document.querySelectorAll('.dots button').forEach((b,i)=>b.onclick=()=>{
 document.querySelectorAll('.dots button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 const [label,id,pos]=shots[i];
 document.querySelector('.shot').dataset.open=id;
 $('caption').textContent=label;
 document.querySelector('.photo').style.backgroundPosition=pos;
});
function show(key,back=false){
 if(!back&&modal.open&&page!==key){
  if(stack.at(-1)?.[0]===key)stack.pop();else stack.push([page,modal.scrollTop]);
 }
 page=key;
 if(!modal.open)modal.showModal();
 $('close').focus({preventScroll:true});
 $('back').style.visibility=stack.length?'visible':'hidden';
 const labels={find:'站内搜索',archive:'旧站资料室',night:'夜邮复核',shelf:'我的资料夹'};
 $('title').textContent=labels[key]||(folios[key]?'补录馆藏':issue(key)?'通知公告':'安全服务站');
 modal.scrollTop=0;
 if(key==='find')stationSearch(back);
 else if(key==='archive')archive();
 else if(key==='night')nightDesk();
 else if(key==='shelf')shelf();
 else if(folios[key])exhibit(key);
 else reader(key);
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
function archive(){
 popup.innerHTML=step<3?'<h3>北坳旧站 · 存根清册</h3>'+desk(oldIds):
  '<div class="stamp">存根查验通过</div><h3>北坳旧站 · 报站录音转写</h3><div class="meta">1 月 4 日　03:12　／　设备 LT-04</div><div class="transcript"><p><time>03:12:04　自动报站</time>北坳到了。请带好随身物品。</p><p><time>03:12:11　男声，近处</time>哥，我是陈实。你听见没有？刚才那三个人，司机每叫一个名字，就有一个人答“到”。</p><p><time>03:12:23　男声，近处</time>我一直盯着前门。一个人都没下来。可那三张座位，全空了。</p><p><time>03:12:31　扩音器</time>下一位，陈诺。</p><p><time>03:12:34　男声，近处</time>哥，别答应。哪怕是我的声音。</p></div><p class="mini">录音末尾有两声敲击。一个男人说，“小陈，这么晚了，怎么还没睡啊？”<br>交班备注　仓库里那台报站器轻得出奇，侧面的固定螺丝也不见了。</p>'+link('night','兰溪夜邮　·　复核退件')+link('bag','查看同日拾获物品')+'<button id="again" class="secondary wide">重新查验</button>';
 if(step===3)$('again').onclick=()=>{
  $('again').textContent='确定清除这三份存根？再点一次确认';
  $('again').onclick=()=>{
   night.filed=night.filed.filter(id=>!oldIds.includes(id));
   oldIds.forEach(id=>delete drafts[id]);flipped=lit=false;
   syncSheets();progress();persist();
   try{localStorage.setItem(saveKey,'0')}catch{}
   show('archive',true);
  };
 };
}
function drawStub(){
 const digits=['6058','1943','1726','4829'],holes=[1,3,0,2];
 $('stub').innerHTML='<div class="stub '+(flipped?'aligned':'')+'"><b>北坳客运　·　存根联</b><div class="cells '+(lit?'lit':'')+'">'+digits.map((row,i)=>Array.from(row,(n,j)=>'<span class="'+((flipped?j:3-j)===holes[i]?'hole':'')+'">'+(lit?n:'·')+'</span>').join('')).join('')+'</div><small>副联缺角在'+(flipped?'左':'右')+'上　／　'+(lit?'透光':'遮光')+'</small></div>';
 $('flip').setAttribute('aria-pressed',String(flipped));$('lamp').setAttribute('aria-pressed',String(lit));
 $('lamp').textContent=lit?'收起灯光':'对光查看';
}
