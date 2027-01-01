'use strict';
const talk=(()=>{
 const lines={"wx:房东六姐":["小陈，有事就说。我刚拖完楼梯，手上还拎着桶呢。","你弟寄来的明信片我记得呀。信封上画着个戴眼镜的小人，一看就是他。"],"wx:妈妈":["诺诺，吃过饭没？饺子给你们分盒装好了。","小实还是没回我。你上回说他到了村口，在吃面呢，后来还跟你说什么了？"],"wx:刘老板":["小陈啊，你那把黑伞还在我收银台后面挂着呢。","你说去兰亭村那趟车？去新桥头等。那天来找弟弟的大姐拿的地图，标的还是老站。"],"wx:贾经理":["在。排期表我看过了，你先说你的事。","明天的假我已经批了。你先顾家里，客户那边我来对接。"],"hu:小桥听雨":["我那篇游记现在连我自己也回不了帖了。","那天雾大，我只拍到亭子就折回了。你想问照片里哪一处？"],"hu:晓青":["我在看那组雾景呢。你也想去拍照吗？","我没去过呀，看到下面说有人失踪，心里就有点打鼓了。"],"hu:神秘小驴友":["哥们，你总算回消息了。你现在在哪儿？","我早就劝过你，别往亭子后面走。你先告诉我，你从山里出来了吗？"],"hu:小新":["那个帖子你也看过啦？","我连票都退了。神秘小驴友好像还知道点什么，你问他试试？"],"hu:拾贝人":["我翻了半天爷爷的相册。","照片右下角那条鱼，尾巴缺了一小块。"],"hu:一勺海盐":["我在白沙湾长大的，你也去过？","我说的第一级，得从跳板下面开始数。"],"hu:阿满修船":["刚收工，手上还有漆。","石阶上的鱼是我爸刻的，他说自己绝不会数错。"],"hu:靠窗坐":["我坐车爱靠窗，你呢？","那把蓝伞每回都在同一个座位，我一次也没敢动。"],"hu:青石阿姨":["小伙子，问老周家的事呀？","如今开车的是小周，他爸以前最爱帮人。"],"hu:熬夜等车":["刚下夜班，差点坐过站。","等到最后下车，你才听得清司机在叫谁。"],"hu:窗边的雨":["我爸还记得老周呢。","那圈黑胶布是我爸缠的，伞柄当时裂了。"],"hu:半杯热茶":["戴着耳机听录音呢，等我一下。","井盖底下是两下敲门声，我来回听了七遍。"],"hu:早班面包":["第一炉面包刚出，你也起这么早？","那人弯腰系鞋带的工夫，我一盘面包都装完了。"],"hu:修表的老胡":["问钟楼，你可找对人了。","钟早拆了，地下的防空洞倒还在。"],"hu:山路慢行":["车停好了，现在能聊。","那段播报就十来秒，我把原声留着了。"],"hu:小北开货车":["我跑这条线好几年了。","进隧道前我一直听的是戏曲，转眼就成了女声报天气。"],"hu:晴转小雨":["等等，我先记一下时间。","念的是零一零二，后面还有四个数。你记得吗？"],"hu:茶水自取":["我店里开水一直有，路过就来歇脚。","那天早上我连对面的灯都没看清。"],"hu:水巷旧事":["我奶奶年轻时住在老街。","她肯说每一家店的名字，偏偏不让我数灯。"],"hu:南埠老许":["外公讲的事我还记得些。","老街尽头是理发铺，河边还有个摆渡人。"],"hu:橘灯":["我又把照片翻出来了。","多的那盏就在脚下，我换了个角度也没躲开。"],"hu:黑白底片":["我在等石榴巷下雨。","我去的时候天已经晴了，红门都找不到。"],"hu:杏仁酥":["你见过那张老照片吗？","我小时候穿红格子裙，手里有只黄气球。"],"hu:过期胶卷":["我刚冲好一卷底片。","红门里挂满了合照，我没敢进去。"],"hu:竹叶青":["你也一个人去过南山吗？","我说的是问句，回来的是一句答话。"],"hu:耳朵借我":["先别急，咱们算算距离。","两边石壁都能反射声音，可隔了好几个小时就解释不通了。"],"hu:走走停停":["我一般天没亮就出发。","拍完日出我就走了，下午在山上的人肯定不是我。"],"hu:纸船":["你也收旧明信片呀？","邮戳只剩半个亭字，那瓣花倒是很清楚。"],"hu:寄给春天":["我有个问题一直没想通。","寄件人没写地址，明信片怎么到了老房子？"],"hu:旧票根":["我这双眼睛认了几十年的邮戳。","亭字边上的花缺了一角，那是兰亭村的老戳。现在窗口改卖竹灯了。"],"hu:晚风吹过":["我晚饭后总去榕树下坐坐。","我在石头底下留了粉笔印，早上回去看就错开了。"],"hu:黑子先行":["先说好，黑子先走啊。","石头会挪窝，这可不是我熟悉的围棋规矩。"],"hu:榕荫下":["我刚又去问了我爸。","他只认自己摆过黑子。以前陪他下棋的爷爷已经不在了。"]};
 const endpoint=window.LANTING_CHAT_ENDPOINT||'';
 const clueURL=new URL('safety.html',location.href).href;
 const key='lanting.dialogue.1';
 const threads=new Map(),busy=new Set(),drafts=new Map();
 try{
  const entries=JSON.parse(sessionStorage.getItem(key)||'[]');
  for(const [id,rows] of entries)if(Object.hasOwn(lines,id)&&Array.isArray(rows))threads.set(id,rows);
 }catch{}
 function store(id,rows){
  threads.delete(id);
  threads.set(id,rows.slice(-40));
  try{sessionStorage.setItem(key,JSON.stringify([...threads]))}catch{}
 }
 function preview(id,fallback){
  const row=threads.get(id)?.at(-1);
  return row?.reply||row?.text||fallback;
 }
 function contacts(){
  return [...new Set([...threads.keys()].reverse().filter(id=>id.startsWith('hu:')).map(id=>id.slice(3)).concat('神秘小驴友'))];
 }
 function safe(text){
  const node=document.createElement('span');node.textContent=text;return node.innerHTML;
 }
 const form='<form class="talkBox" autocomplete="off"><small></small><div><input maxlength="400" aria-label="消息" placeholder="输入消息" enterkeyhint="send"><button type="submit">发送</button></div></form>';
 const hint=endpoint?'AI 角色回复 · 消息将发往 BeatAPI，请勿输入隐私信息':'预设回复 · 模型尚未连接';
 function scripted(id,text,n){
  const [hello,detail]=lines[id];
  if(id==='wx:妈妈'&&/生日|出生/.test(text))return '小实是2001年3月17号出生的。上次整理相册不还问过你吗？';
  if(id==='wx:刘老板'&&/车|几点/.test(text))return '末班车四点半从兰亭村开，记得去新桥头。';
  if(id==='wx:贾经理'&&/排期|会议/.test(text))return '周三那场会改到下午两点了。其他的等你回来再说。';
  if(id==='hu:神秘小驴友'&&/失踪|游客|失联/.test(text))return '我听说好几个去那儿的人都断了联系。你别一个人进山啊。';
  if(/^(你好|在吗|在不在|嗨|您好|哈喽|hi|hello)[？?！!。]*$/i.test(text))return hello;
  if(/谢|再见|拜拜/.test(text))return id==='wx:妈妈'?'和妈还客气，早点回家。':id==='wx:贾经理'?'好，明天的事别操心了。':'好，有消息再联系。';
  if(n&&n%2===0)return hello;
  return detail;
 }
 function bind(root,id,scroller,face){
  const wx=id.startsWith('wx:'),name=id.slice(3);
  const box=root.querySelector('.talkBox'),input=box.querySelector('input'),button=box.querySelector('button'),status=box.querySelector('small');
  const extra=document.createElement('div');
  extra.className='liveLines';extra.setAttribute('aria-live','polite');scroller.append(extra);
  input.value=drafts.get(id)||'';
  input.oninput=()=>{drafts.set(id,input.value);button.disabled=busy.has(id)||!input.value.trim()};
  function bubble(text,own,link){
   const div=document.createElement('div');
   div.className=wx?'wxLine'+(own?' wxOwn':''):'huBubble'+(own?' huMe':'');
   div.innerHTML=face(own?(wx?'陈诺':'陈实'):name);
   const span=document.createElement('span');if(wx)span.className='wxText';
   span.textContent=text;
   if(link){
    const a=document.createElement('a');a.textContent=clueURL;a.href=clueURL;a.target='_blank';a.rel='noopener noreferrer';span.append(' ',a);
   }
   div.append(span);extra.append(div);
  }
  function draw(){
   if(!box.isConnected)return;
   extra.replaceChildren();
   for(const row of threads.get(id)||[]){
    bubble(row.text,true);
    if(row.reply)bubble(row.reply,false,row.clue);
    if(row.local&&endpoint){
     const label=document.createElement('div');
     label.className='talkLocal';label.textContent='预设回复';extra.append(label);
    }
    if(row.error){
     const note=document.createElement('div');note.className='talkError';note.textContent=row.error;
     const retry=document.createElement('button');retry.textContent='重发';retry.type='button';
     retry.onclick=()=>{if(!busy.has(id)){input.value=row.text;input.oninput();input.focus()}};
     note.append(retry);extra.append(note);
    }
   }
   const fallback=endpoint&&threads.get(id)?.at(-1)?.local;
   status.textContent=busy.has(id)?'对方正在输入…':fallback?'实时服务暂不可用 · 下条消息将重试 BeatAPI':hint;
   input.oninput();scroller.scrollTop=scroller.scrollHeight;
  }
  box.addEventListener('refresh',draw);
  box.dataset.thread=id;
  input.onfocus=()=>setTimeout(()=>{if(box.isConnected)scroller.scrollTop=scroller.scrollHeight},250);
  box.onsubmit=async event=>{
   event.preventDefault();
   const text=input.value.trim();
   if(!text||busy.has(id))return;
   if(/sk-[a-z0-9_-]{15,}/i.test(text)){status.textContent='请不要在聊天里发送密钥';return}
   const rows=threads.get(id)||[];
   const history=rows.filter(r=>r.reply&&!r.clue&&!r.local).slice(-5).map(r=>[r.text,r.reply]);
   const row={text};
   rows.push(row);store(id,rows);busy.add(id);input.value='';draw();
   const clue=()=>{row.clue=true;row.reply='哥们，兰亭村安全网的网址是这个：'};
   try{
    if(id==='hu:神秘小驴友'&&text.normalize('NFKC').replace(/[\s\p{P}\p{Cf}]/gu,'').includes('兰亭村安全网')){
     clue();
    }else if(!endpoint){
     await new Promise(r=>setTimeout(r,450));
     row.local=true;row.reply=scripted(id,text,rows.length-1);
    }else{
     const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),26000);
     try{
      const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,text,history}),credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal});
      if(res.status===429)row.error='发得有点快，请稍后再试。';
      if(!res.ok)throw Error();
      const data=await res.json();
      if(data.clue==='safety'&&id==='hu:神秘小驴友')clue();
      else if(typeof data.reply==='string'&&data.reply.trim())row.reply=data.reply.slice(0,400);
      else throw Error();
     }finally{clearTimeout(timer)}
    }
   }catch{
    if(!row.error){
     row.local=true;
     row.reply=scripted(id,text,rows.length-1);
    }
   }
   finally{
    busy.delete(id);store(id,rows);
    const current=root.querySelector('.talkBox');
    if(current?.dataset.thread===id)current.dispatchEvent(new Event('refresh'));
    root.dispatchEvent(new Event('chatupdate'));
   }
  };
  draw();
 }
 return {form,bind,preview,contacts,safe,has:id=>threads.has(id)};
})();
