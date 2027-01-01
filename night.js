// 通知按发布日期排序。旧站、夜巡与公告共用阅读视图。
const gazette = [
 ['closure','2027-01-05','山路管理组'],
 ['missing','2027-01-05','联络站','关于征集一名来村采访人员行踪的启事',[
 '1 月 4 日凌晨，一名背黑色挎包的青年离开兰溪东岸住处。他在农家乐登记的职业为记者。店主说，青年借了一支铅笔，问一张没有邮编的信封能不能寄出去。',
 '同日清晨拾得的透明防水袋里有一只空证套。袋口另缀一小块蓝布，绣着“青缄四号”。来认领的三户人家都说，失踪的亲人也曾寄过这样的东西。',
 '请知情人查阅本期旧邮路资料。布签不在物品登记表内，需将绣字原样输入本站搜索框，调取实物留影。后山仍在封闭，请勿进山寻找。'],'bag'],
 ['notice','2027-01-04','客运联络点'],
 ['ribbon','2027-01-03','乡土记忆组'],
 ['play','2027-01-01','文化礼堂','元旦露天电影改至村礼堂放映的通知',[
 '雾气太重，原定新桥下的露天电影改在礼堂放映。晚上六点半开门，前两排留给带小孩的家庭。借出去的长凳请归还到西厢。',
 '开场前加映老邮递员方芹拍的八毫米短片。片中只有四扇窗和一段水声。方师傅说那是她最后一次跑夜班时，从车里拍下来的。',
 '有人问怎么没有片尾。放映员把胶片从头摇到尾，最后几格是一张拍得很近的脸，银幕外有人正在替他擦眼镜。'],'portrait'],
 ['locker','2026-12-31','村口合作社','跨年寄存物品延长保管期限的说明',[
 '年末清点柜台，尚有折叠伞两把、竹篮一只、深蓝旅行包一件无人领取。前两项移到新桥头小卖部，旅行包应家属要求留在原处。',
 '包的拉链上系有一截暗红色棉线，外袋里是一卷尚未冲洗的胶片。失主的姐姐已同意将第一张底片的冲印说明转存站内，以物品全称查找。',
 '以后临时寄存，请将取物时间写到卡片正面。遇到改签，保管员会把旧时间划掉，另起一行。'],'missing'],
 ['schedule','2026-12-29','客运联络点'],
 ['post','2026-12-23','邮路整理组'],
 ['clock','2026-12-17','机务室','关于停用设备统一校时的补充说明',[
 '本月整理的三只石英钟已拨回标准时间。北坳报站器 LT-04 缺电池，不能拨针，转写稿沿用机内时间。报站时间只取小时和分钟，秒数舍去。',
 '停用前最后一次对钟由方芹经手。她没有在设备上贴误差条，怕浆糊弄坏漆面，把当时的两个读数一道抄在了个人交班册里。',
 '个人交班册按抄表人的全名建索引。1 月 4 日的第二声铃和北坳录音里的第一句报站同时响起。芦湾收袋只记头一声铃，沿用水尺试验单的间隔。'],'portrait'],
 ['lantern','2026-12-08','竹作社','冬至照水灯试点亮灯及借用登记',[
 '今年的照水灯仍用九格竹框。每户可领一只，散场后交回竹灯铺。请勿把灯架推进溪里，画样的师傅站在原岸，正对灯架。',
 '孩子们跟着方师傅编灯，剪纸的样张留在二楼。灯会结束后，馆员另存了水面那一张，以灯的全名作检索词。',
 '灯架试亮请按春季贴在旧墙上的接线办法操作。往年有人照着水里的样子原样去按，照出来的鱼全都肚皮朝上。'],'wire'],
 ['portrait','2026-11-11','乡土记忆组','乡邮员方芹捐赠二十七本交班册',[
 '方芹在村里送了三十一年信。大伙儿只记得她的绿挎包，很少有人见过那只小蓝袋。她说白天送信，夜里专门退信，袋子不能混用。',
 '交接时她特别交代，蓝袋退回去时须从去程最后一站起，沿原路倒着盖章，一站一印，途中不得跳过。章面有字，章背有号。',
 '交班册按人名归档。另附旧邮路戳记清单一份，地名变动请一并比对。'],'stamps'],
 ['gauge','2026-10-19','水务小组','芦湾水尺更换底座及读数交接安排',[
 '芦湾水尺已移回旧石阶。新底座宽了两寸，刻度零点没动。夜里看不清数字，可以按旧水簿的四种花纹认列。',
 '一月汛前的试记按值班室挂钟记时。查旧站与水边的两声铃响相隔多久，请在本站搜索设施全称，翻看水尺背后的试验单。',
 '抄报员不再挨家挨户收表。每月第一天，把水簿夹在竹灯铺的报架上即可。'],'waterbook'],
 ['harvest','2026-09-22','村口合作社','秋收晒场轮用和空筐归还安排',[
 '今年东岸晒场先晒稻谷，后晒笋干。各家用石灰在地上写好姓氏，夜间收拢竹席，给早班送货车留一条路。',
 '上星期有人把邮袋倒扣在筐底挡雨。里头有一叠还没写收件人的信封，纸面已经洇透。合作社将它们晾干后一并退回。',
 '领筐请带上木牌。牌子找不到的，等周六最后一轮清点完再来。'],'post'],
 ['stamps','2026-08-16','邮路整理组','老地名更正及四枚铜戳移交公示',[
 '新桥架好以前，村民踩石墩过溪，所以新桥旧称跳石。兰亭翻修前柱子刷白，老人还叫它白柱。北坳冬天风大，旧名风口。',
 '有投信口的那间铺子旧称纸窗。它现在的门牌请以《原邮政代办点旧址说明》为准。',
 '旧邮车从新桥出发，先拿邮袋，再看柱子，最后在北坳掉头。铜戳交接清单按库房抽屉排放，盖戳次序另见方芹捐赠记事。'],'post'],
 ['wire','2026-04-27','竹作社','九格竹灯检修后试亮办法',[
 '试灯时，九盏小灯一律从熄灭开始。每按一格，这一格和上、下、左、右紧挨着的灯一同改变明暗。隔着斜角的不动，边上的不绕到另一侧。',
 '每格按两遍相当于没按。抄图时先把水里的倒影还原成岸上的灯，再将灯架调到相同图案。站在原岸看水，左右两端一直对着原来的柱子。',
 '检修合格后，灯座里的白瓷片会显出一行小字。请读完再拆灯。'],'lantern'],
 ['waterbook','2025-11-28','水务小组','四季水簿旧抄法及页码勘误',[
 '旧水簿把字排成方格。读一条水文短信，先按抄表时刻由早到晚排好记录。一笔取一字，每笔的尺数表示行，水面花纹表示列。',
 '行从上往下数，头一行算一。列从左往右看，依次为圆月、三角帆、方窗、菱花。老表上有一处把帆和窗印反了，以本次勘误为准。',
 '复核员请记住，水簿按当天的钟点排，切勿照着抄表人走过的先后誊录。'],'gauge'],
 ['boat','2025-06-01','村小学','白纸船征集展延期至本周六',[
 '一年级收来四十只白纸船，有一只叠得特别小，打开才知道是一张过期的车票。票背写着两个小朋友的名字，第二个名字用铅笔涂掉了。',
 '画船的同学说，船要倒着放，一个人对着船头说话，另一个人在船尾听。隔着一条溪也能听见。',
 '小船已送往乡土室，照片收在“白纸船”名下。周六家长可在操场领回其他作品。'],'play'],
 ['bell','2025-02-12','机务室','北坳拆站物件清点结果公示',[
 '候车亭拆下的木凳四条已送礼堂，搪瓷站牌由学校代管。旧报站器一台，编号 LT-04，卸下电池两节，另袋封装。',
 '从水尺到旧站的传铃线路已于当日下午剪断。清点人员按惯例在表格末尾留了空位，以便日后补报。',
 '第二天来取表时，空位上多了一行淡蓝色铅笔字。库管看了好一会儿才认出来，写的是“少收三人”。'],'notice'],
 ['bridge','2024-09-08','山路管理组','新桥通行后旧渡口名称的保留办法',[
 '新桥启用后，旧渡口候船棚不再售票。保留原有的石阶和水尺，供村民汛期观水。赶集的摊位请靠西摆放。',
 '村史图上桥下原有一间小屋。屋檐很低，雨天水滴敲在邮筒上，住在附近的人给它取名“听雨间”。',
 '后来修桥的人说，图纸上那一格是空的。方芹坚持要把门牌留下来。'],'gauge'],
 ['custom','2023-01-18','乡土记忆组','征集兰溪沿岸旧时寄信习俗的启事',[
 '编村志还缺一页口述。哪户人家留着旧时的退件封，请带到礼堂让我们拓一份。信可以不拆，只需看封口和退回的戳。',
 '本周收录一条旧规矩。水边有人喊名字，不要应声。把信折成空船，从桥墩内侧放出去。收信人要是还在，隔天早上就能捡到一张干纸。',
 '记录人问，要是信上写了两个人的名字呢？全桌只有方芹放下了筷子。'],'boat']
];
const editions=gazette.map(g=>g[0]);
const issue=id=>gazette.find(g=>g[0]===id);
const {norm,folios}=nightIndex;
const nightKey='lanting.night.v1';
let night={stage:0,found:[],read:[],board:0};
try{
 const val=JSON.parse(localStorage.getItem(nightKey));
 if(val&&[0,1,2,3,4].includes(val.stage)&&Array.isArray(val.found)&&Array.isArray(val.read))night=val;
}catch{}
let bulletinPage=1;
function persist(){
 try{localStorage.setItem(nightKey,JSON.stringify(night))}catch{}
 updateNight();
}
function updateNight(){
 $('nightState').textContent=nightLetter.read()?'信件已投递':night.stage===4?'待并档':'复核 '+night.stage+' / 4';
 $('shelfCount').textContent=night.found.length+' 份留存';
}
function installGazette(){
 for(const [id,date,,title,lines,next] of gazette){
  if(title)docs[id]=[title,date.slice(5),lines,next];
 }
 docs.closure[2].push('另有一名来村采访的青年尚未取得联系，详情见同日联络站的征集启事。');
 docs.notice[2].push('报站器尚未校时。抄录的时分不等于村里挂钟的读数，退件人员请另查机务室的补充说明。');
 docs.ribbon[2].push('那位徒弟名叫方芹，后来跑了三十多年乡邮。');
 updateNight();
 $('searchLaunch').onsubmit=e=>{e.preventDefault();query=$('quickQuery').value;show('find')};
 $('searchLaunch').addEventListener('input',()=>query=$('quickQuery').value);
 window.addEventListener('hashchange',routeNotice);
 window.addEventListener('storage',e=>{
  if(e.key===nightKey&&e.newValue){
   const v=JSON.parse(e.newValue);
   if(v&&Array.isArray(v.found)&&Array.isArray(v.read)){
    night=v;syncSheets();progress();markRead();
    if(['shelf','night'].includes(page))show(page,true);
    updateNight();
   }
  }
  if(e.key===saveKey&&!night.filed){step=Number(e.newValue)||0;progress()}
  if(e.key==='lanting.night.reply.v1'&&$('insideMail'))nightLetter.mount($('insideMail'));
 });
 const clue=location.hash.slice(6);
 if(location.hash.startsWith('#find-')&&Object.hasOwn(folios,clue)){
  query=folios[clue][0];
  window.addEventListener('DOMContentLoaded',()=>show('find'),{once:true});
 }
 routeNotice();
}
function routeNotice(){
 const isList=/^#notices(?:-2)?$/.test(location.hash);
 const dir=$('directory');
 dir.hidden=!isList;
 $('front').hidden=isList;
 document.querySelector('.paper').classList.toggle('listing',isList);
 if(modal.open)modal.close();
 if(isList){
  bulletinPage=location.hash==='#notices-2'?2:1;
  const first=(bulletinPage-1)*10;
  dir.innerHTML='<div class="crumb"><a href="#top">首页</a>　/　通知公告</div><div class="heading"><h2>通知公告</h2><span>共 20 篇　·　第 '+bulletinPage+' / 2 页</span></div><div class="colname"><span>公告标题</span><span>发布日期</span></div>'+
   editions.slice(first,first+10).map(id=>'<button class="record" data-open="'+id+'"><i></i><span>'+docs[id][0]+'</span><time>'+issue(id)[1]+'</time></button>').join('')+
   '<div class="pager">'+(first?'<a href="#notices">上页</a>':'<span>上页</span>')+
   [1,2].map(n=>'<a href="#notices'+(n===1?'':'-2')+'" '+(bulletinPage===n?'aria-current="page"':'')+'>'+n+'</a>').join('')+
   (first?'<span>下页</span>':'<a href="#notices-2">下页</a>')+'</div>';
  markRead();
  if(window.scrollY>0)document.querySelector('.lookup').scrollIntoView({block:'start'});
 }
 if(location.hash==='#watch'||location.hash==='#top')$(location.hash.slice(1)).scrollIntoView();
}
function markRead(){
 document.querySelectorAll('.record,.entry').forEach(x=>x.classList.toggle('viewed',night.read.includes(x.dataset.open)));
}
function reader(id){
 const [title,date,paragraphs,next,photo]=docs[id],g=issue(id);
 if(g&&!night.read.includes(id)){night.read.push(id);persist();markRead()}
 const num=g?'兰安〔'+g[1].slice(0,4)+'〕'+String(20-editions.indexOf(id)).padStart(2,'0')+'号':'巡查记录';
 popup.innerHTML='<h3>'+title+'</h3><div class="meta">'+(g?g[2]+'　·　'+g[1]+'<br>'+num:'兰亭村安全服务站　·　'+date.replace('-','月')+'日')+'</div>'+
 (photo===undefined?'':'<figure role="img" aria-label="'+shots[photo][0]+'" style="background-position:'+shots[photo][2]+'"></figure>')+
 paragraphs.map(p=>'<p>'+p+'</p>').join('')+
 (g?'<div class="issued">兰亭村安全服务站　'+g[2]+'<br>'+g[1]+'</div>':'')+
 (id==='portrait'?link('stamps','附件 01　铜戳移交公示'):next!=='archive'?link(next,'相关阅读　'+docs[next][0]):'')+
 (['closure','bag'].includes(id)?link('missing','联络站　采访人员行踪征集'):'')+
 (['notice','closure','schedule','guide','bag','light','fence','post','ribbon'].includes(id)?link('archive','进入旧站资料室'):'')+
 '<div class="pair">'+link('find','站内搜索')+link('night','夜邮复核')+'</div>';
 if(id==='light'){
  popup.querySelector('.line').insertAdjacentHTML('beforebegin','<div id="stub"></div><div class="tools"><button class="choice" id="flip">左右翻面</button><button class="choice" id="lamp">对光查看</button></div>');
  drawStub();
  $('flip').onclick=()=>{flipped=!flipped;drawStub()};
  $('lamp').onclick=()=>{lit=!lit;drawStub()};
 }
 mountSheet(id,popup);
}
function stationSearch(back){
 popup.innerHTML='<form class="form" id="search"><input aria-label="站内关键词" maxlength="40" placeholder="查标题、正文、人物或物件" type="search"><button class="primary">查找</button></form><div class="mini">输入完整名称可查到未编入公告的馆藏。打开后自动存入资料夹。</div><div id="matches" aria-live="polite"></div>';
 const input=$('search').querySelector('input');
 input.value=query;
 function search(){
  query=input.value;$('quickQuery').value=query;
  const term=norm(query);
  const hits=Object.keys(docs).filter(id=>norm([...docs[id].slice(0,3).flat(),...(issue(id)||[]).slice(1,3)].join('')).includes(term));
  const id=nightIndex.match(query);
  const extra=id?[id]:[];
  $('matches').innerHTML=extra.map(k=>'<button class="extra" data-open="'+k+'"><small>补录馆藏　/　'+folios[k][0]+'</small><b>'+folios[k][1]+'　›</b></button>').join('')+
   (hits.length?'<div class="count">公开资料　'+hits.length+' 条</div>'+hits.map(row).join(''):extra.length?'':'<p>没有匹配记录。可缩短关键词查正文，或按布签原文查馆藏。</p>');
  markRead();
 }
 input.oninput=search;$('search').onsubmit=e=>{e.preventDefault();input.blur();search()};search();if(!back){input.focus();input.select()}
}
function table(rows){
 return '<table class="ledger">'+rows.map((r,i)=>'<tr>'+r.split('|').map(td=>i?'<td>'+td+'</td>':'<th>'+td+'</th>').join('')+'</tr>').join('')+'</table>';
}
function exhibit(id){
 if(id==='reply'&&!nightLetter.read()&&!complete()){
  popup.innerHTML='<h3>信件还在分拣中</h3><p>客运与乡邮的留存资料尚未收齐。</p>'+link('night','继续复核');return;
 }
 if(!night.found.includes(id))night.found.push(id);

 persist();
 const items={
  pouch:'<div class="parcel"><div class="wax">退</div>兰溪邮路<br><b>青缄　肆</b><hr>退件人　陈　实<br>收件人　陈　诺</div><button class="primary wide" id="turn">翻看袋背</button><div id="reverse" hidden><p>背面钉着铜戳抽屉的标签，旁边有一行小字，“按退件方向报四枚戳号”。</p>'+table(['抽屉|旧戳面|背号','甲|白柱|2','乙|跳石|4','丙|风口|8','丁|纸窗|6'])+'</div>',
  keeper:'<p>交班册第 27 本，最后一页。方芹在两个钟面上各画了一根分针。</p>'+table(['同时对表|读数','值班室挂钟|20:58','北坳 LT-04|21:05'])+'<p>“机子走得急，日夜总是差这几分钟。别按它说的报时。我回去取袋的时候，第一声铃早响过了。”</p>',
  river:'<p>传铃试验单　／　停运前一日</p>'+table(['次序|挂钟读数|地点','头一声|23:54|水尺','第二声|次日 00:07|旧站'])+'<p>值班室记录，两声间隔固定不变。芦湾先收袋，旧站随后报站。所有钟都核过，唯独拆下的报站器不在此列。</p>',
  lamps:'<p>图纸说明　站在灯架正前方往下看，画面从远岸画到脚边。只描水里的光斑，亮的地方涂金。</p><div class="pool" role="img" aria-label="水里倒影，第一行左灯亮，第二行中右亮，第三行左右亮"><small>远岸　﹏﹏﹏</small><div class="reflection">'+[1,0,0,0,1,1,1,0,1].map(i=>'<i class="'+(i?'gold':'')+'"></i>').join('')+'</div>﹏﹏﹏　脚边</div><p>旧竹灯的九格接线方法，见第二页春季检修公告。</p>',
  room:'<p>最底下一层抽屉里有四张湿透的水位卡。门后钉了一张铅字表，表上没写列名。</p>'+table(['记录|水纹|尺数','03:05|方窗|一','02:44|菱花|二','02:52|圆月|三','02:33|三角帆|四'])+
   '<div class="typecase">'+Array.from('沉舟我回江等岸下等旧灯前过桥雨听',x=>'<i>'+x+'</i>').join('')+'</div><p>邮差在格子下面留了一行字，“四个字抄在水簿末页，连同退件一起交给陈诺。”</p>',
  film:'<div class="negative"><div class="print" id="print"><svg viewBox="0 0 300 200" aria-hidden="true"><defs><g id="grip"><path d="M0 0v51" stroke-width="6"/><path d="M0 50l-18 30h36Z" fill="none" stroke-width="5" stroke-linejoin="round"/></g></defs><g stroke="#33312c"><path d="M0 14h300" stroke-width="9"/><use href="#grip" x="52" y="14"/><use href="#grip" x="161" y="14"/><use href="#grip" x="268" y="14"/></g><text x="-278" y="177" transform="scale(-1 1)" fill="#efbc82" font-size="16">已 上 车</text></svg></div><div id="filmTime">35　／　16:17</div></div><div class="pair"><button class="choice" id="compare">换一帧</button><button class="choice" id="turnFilm">翻看背面</button></div><p>冲印师补记，两次曝光只隔了三分钟。同一处亭角，同一截红布。许先生的姐姐想知道，第二张里吊着的东西，是谁放上去的？</p>',
  paper:'<div class="fold" aria-hidden="true"><svg viewBox="0 0 260 110"><path fill="#fff9dc" d="M13 53 126 9 240 53 200 98H55Z"/><path fill="#b3c6ba" d="M126 9 153 72 78 72Z"/><path fill="#faf1cf" d="M13 53 200 98H55Z"/><path fill="#e3dab9" d="M240 53 55 98H200Z"/></svg></div><p>车票正面，陈诺。背面，陈实。原来第二个名字没有被擦掉，折进去的那一面还有两个小圆点。</p><p>陈实小时候写的字挤成一团，“谁先过桥，谁就在船底敲两下。别喊名字，桥洞学得太像了。”</p>',
  reply:'<p class="delivery">已投递至陈诺的游戏邮箱。信末附有北坳客运档案。</p><div id="insideMail"></div>'
 };
 popup.innerHTML='<div class="accession">兰溪乡土室　/　补录件</div><h3>'+folios[id][1]+'</h3>'+items[id]+link('shelf','查看资料夹')+link('night','夜邮复核');
 mountSheet(id,id==='pouch'?$('reverse'):popup);
 if(id==='film'){
  $('compare').onclick=()=>{
   const second=$('print').classList.toggle('second');
   $('filmTime').textContent=second?'36　／　16:20':'35　／　16:17';
  };
  $('turnFilm').onclick=()=>{
   const reverse=$('print').classList.toggle('turned');
   $('turnFilm').textContent=reverse?'翻回正面':'翻看背面';
  };
 }
 if(id==='pouch')$('turn').onclick=()=>{
  $('reverse').hidden=!$('reverse').hidden;$('turn').textContent=$('reverse').hidden?'翻看袋背':'收起袋背';
  if(!$('reverse').hidden)$('reverse').scrollIntoView({block:'nearest'});
 };
 if(id==='reply')nightLetter.mount($('insideMail'));
}
function shelf(){
 popup.innerHTML='<h3>我的资料夹</h3><p class="mini">只在当前浏览器保存。已读公告 '+night.read.length+' / 20，补录馆藏 '+night.found.length+' / 8。</p>'+
  night.found.map(k=>link(k,folios[k][0]+'　·　'+folios[k][1])).join('')+
  (night.found.length?'':'<p>补录馆藏按原名收存。</p>')+
  link('find','查找其他馆藏')+link('night','继续复核')+
  '<details class="hint"><summary>最近读过的公告</summary>'+night.read.slice().reverse().map(id=>link(id,docs[id][0])).join('')+'</details>';
}
function drawLights(){
 const board=$('lights');
 board.innerHTML=Array.from({length:9},(_,i)=>'<button aria-label="第'+(1+Math.floor(i/3))+'行第'+(i%3+1)+'列" aria-pressed="'+!!(night.board&(1<<i))+'" data-lamp="'+i+'"><i></i></button>').join('');
 board.onclick=e=>{
  const btn=e.target.closest('[data-lamp]');if(!btn)return;
  const n=Number(btn.dataset.lamp);
  for(let i=0;i<9;i++){
   if(Math.abs(i%3-n%3)+Math.abs(Math.floor(i/3)-Math.floor(n/3))<=1)night.board^=1<<i;
  }
  $('error').textContent='';persist();drawLights();board.children[n].focus({preventScroll:true});
 };
 $('clearLights').onclick=()=>{night.board=0;persist();drawLights();$('error').textContent=''};
}
// Documents own the editable sheets. The two desks show only filed records.
const sheets={
 notice:['北坳末班车发车簿','客运联络点','实际发车','1620'],
 schedule:['旧线接驳站序表','班次档案','站名','新桥|竹灯铺|兰亭|北坳'],
 bag:['打孔副联移交单','东岸拾物登记','报站时分','0312'],
 pouch:['退件盖戳存根','蓝布邮袋','铜戳背号','8264'],
 clock:['芦湾收袋登记','机务室','第一声铃','0252'],
 wire:['岸侧灯位图','竹作社','灯位',117],
 room:['水簿抄送联','桥下抄表室','电文','桥下等我']
};
const oldIds=['notice','schedule','bag'],mailIds=['pouch','clock','wire','room'];
const drafts={};
function syncSheets(){
 // Old saves recorded consecutive steps. New ones retain the individual document IDs.
 if(!Array.isArray(night.filed))night.filed=oldIds.slice(0,step).concat(mailIds.slice(0,night.stage));
 step=oldIds.filter(id=>night.filed.includes(id)).length;
 night.stage=mailIds.filter(id=>night.filed.includes(id)).length;
 if(step===3&&night.stage===4){
  if(!night.found.includes('reply'))night.found.push('reply');
  nightLetter.deliver();
 }
}
function complete(){return step===3&&night.stage===4}
function desk(ids){
 return table(['留存资料|经办处|状态',...ids.map(id=>sheets[id][0]+'|'+sheets[id][1]+'|'+(night.filed.includes(id)?'已收':'待补'))])+
  '<p class="mini">各处原件随记录留存，补录后自动归档。</p>'+
  (complete()?link('reply','陈诺收　·　拆开夜邮信件'):'');
}
function nightDesk(){
 popup.innerHTML='<h3>兰溪夜邮 · 退件清册</h3>'+desk(mailIds)+
  (night.filed.includes('wire')?'<p>灯座瓷片拓字　「听雨间」</p>':'')+
  (complete()?'':link('shelf','我的资料夹'));
}
function receipt(id){
 const [title,,label,answer]=sheets[id];
 const value=id==='wire'?'灯位相符　·　瓷片拓字「听雨间」':id==='schedule'?answer.split('|').join(' → '):['notice','bag','clock'].includes(id)?answer.slice(0,2)+':'+answer.slice(2):answer;
 return table([title+'|已归档',label+'|'+value])+
  (complete()?link('reply','来信已投递　·　拆信'):link(oldIds.includes(id)?'archive':'night',oldIds.includes(id)&&step===3?'查阅旧站录音':'查看归档清册'));
}
function mountSheet(id,host){
 if(!sheets[id])return;
 const box=document.createElement('div');
 box.className='filing';
 const footer=host.querySelector(':scope > .line, :scope > .pair');
 host.insertBefore(box,footer);
 if(night.filed.includes(id)){box.innerHTML=receipt(id);return}
 const [title,,label,answer]=sheets[id];
 const route=id==='schedule',lamps=id==='wire',message=id==='room',stamps=id==='pouch';
 const places=['溪畔小院','兰亭','新桥','北坳','村口','竹灯铺'];
 const row=(i)=>{
  const name=route?['始发','经停一','经停二','终点'][i]:label;
  const field=route?'<select aria-label="'+name+'"><option value="">请选择</option>'+places.map(s=>'<option>'+s+'</option>').join('')+'</select>':
   '<input aria-label="'+name+'" autocomplete="off" maxlength="8" '+(message?'':'inputmode="numeric"')+' placeholder="'+(message?'四字原文':stamps?'四位背号':'时分 · 24 小时制')+'">';
  return '<tr><td>'+name+'</td><td>'+field+'</td></tr>';
 };
 box.innerHTML='<form id="filing"><table class="ledger"><caption>'+title+'</caption>'+
  (lamps?'<tr><th>兰溪竹作　／　面向河岸</th></tr><tr><td><div id="lights"></div></td></tr>':
   '<tr><th>'+(route?'站序':'登记项')+'</th><th>'+(route?'现用站名':id==='clock'?'值班室挂钟':'补录栏')+'</th></tr>'+Array.from({length:route?4:1},(_,i)=>row(i)).join(''))+
  '</table><div class="tools">'+(lamps?'<button type="button" class="choice" id="clearLights">全部熄灭</button>':'')+
  '<button class="primary" type="submit">存档</button></div><div id="error" class="err" role="status"></div></form>';
 if(lamps)drawLights();
 const fields=[...box.querySelectorAll('input,select')];
 fields.forEach((f,i)=>f.value=drafts[id]?.[i]||'');
 const values=()=>fields.map(f=>f.value);
 box.oninput=()=>{drafts[id]=values();$('error').textContent=''};
 $('filing').onsubmit=e=>{
  e.preventDefault();
  const value=lamps?night.board:route?values().join('|'):values()[0].normalize('NFKC').replace(/[:\s]/g,'');
  if(value!==answer){$('error').textContent='与存根不符，未归档。';return}
  night.filed.push(id);
  syncSheets();progress();persist();
  try{localStorage.setItem(saveKey,String(step))}catch{}
  box.innerHTML=receipt(id);
  box.scrollIntoView({block:'nearest'});
 };
}
