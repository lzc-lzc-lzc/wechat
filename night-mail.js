// Fictional, local-only message shared between the safety portal and phone.
const nightLetter=(()=>{
 const key='lanting.night.reply.v1';
 let echo=0;
 function read(){try{echo=Number(localStorage.getItem(key))||echo}catch{}return echo}
 function save(n){echo=n;try{localStorage.setItem(key,String(n))}catch{}}
 const ends=[
  ['借声','你轻轻地答了一声。扩音器里，陈实用一模一样的语气答了一声。天亮时桥下多了一双湿鞋，妈妈手机的通讯录里却少了“陈诺”这个人。'],
  ['原址退回','纸船卡在桥墩下，慢慢散开。三张蓝色退件单顺流漂了出来。天亮时，村口的旅行包被人取走了。第四张退件单上，收件人那一栏还是空白。'],
  ['第四个座位','你把没写名字的纸船倒过来，船头朝向桥墩。有人在另一头敲了两下，你也敲了两下。河面上传来一声刹车响。三个陌生人先后走上石阶，最后一个人蹲着系鞋带。','“哥，你怎么才来。”陈实直起身，把一副断了腿的眼镜塞给你。你低头一看，他的鞋里满是干燥的河沙。']
 ];
 function mount(host,notify){
  const n=read();
  if(!n){host.replaceChildren();return}
  host.innerHTML='<article class="nightLetter"><small>兰溪乡邮　/　延迟投递　·　1 月 5 日</small><h3>哥，别用我的声音开门</h3><p>陈实　寄给　陈诺</p><hr><p>信是我在竹灯铺写的。录音笔录下我喊“上车”的时候，我还坐在铺子里，嘴里咬着一截扎口的红线。</p><p>它把人的名字写到车票上，等你开口，再把你的声音留在站里。三张座位已经空了。刚才，第四张翻了下来。</p><p>现在桥底有人喊你。哥，你手里还有那只船吗？</p><div class="lastChoice"></div></article>';
  const actions=host.querySelector('.lastChoice');
  if(n===1){
   ['朝桥下喊“陈实，我在”','把写着名字的信折成船放下去','折一只空船，倒过来敲两下'].forEach((s,i)=>{
    const b=document.createElement('button');b.textContent=s;b.onclick=()=>{save(i+2);mount(host,notify);actionsScroll()};actions.append(b);
   });
  }else{
   const [title,...pars]=ends[n-2]||ends[0];
   actions.innerHTML='<small>夜邮支线　·　回执 '+(n-1)+' / 3</small><h3>'+title+'</h3>'+pars.map(x=>'<p>'+x+'</p>').join('')+'<button>回到来信，重新选择</button>';
   actions.querySelector('button').onclick=()=>{save(1);mount(host,notify);actionsScroll()};
  }
  function actionsScroll(){host.querySelector('.lastChoice').scrollIntoView({block:'nearest'})}
  if(notify)notify();
 }
 return {read,deliver:()=>{if(!read())save(1)},mount};
})();
