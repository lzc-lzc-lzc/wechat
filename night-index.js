// Only recognized, fictional search terms get an in-game link.
const nightIndex=(()=>{
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'');
const folios={
 pouch:['青缄四号','实物留影 · 夜邮退件袋','青缄4号|青缄肆号|青缄四号退件袋'],
 keeper:['方芹','乡邮员的交班册','方芹交班册|乡邮员方芹'],
 river:['芦湾水尺','水尺背面的试验单','芦湾|芦湾水尺试验单'],
 lamps:['照水灯','灯会留底 · 水面描图','照水灯会|冬至照水灯'],
 room:['听雨间','桥下抄表室 · 旧水簿','听雨间水簿'],
 film:['深蓝旅行包','未取走的底片','旅行包|深蓝色旅行包|许先生'],
 paper:['白纸船','一张旧车票的两面','纸船|空船'],
 reply:['桥下等我','夜邮回执 · 待投递','']
};

function match(q){
 const term=norm(q);
 return term?Object.keys(folios).find(k=>[folios[k][0],...folios[k][2].split('|')].some(a=>norm(a)===term)):undefined;
}
return {norm,folios,match};
})();
